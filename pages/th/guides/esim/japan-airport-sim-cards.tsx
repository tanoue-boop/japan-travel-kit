import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../../components/KlookLink";
import SimbyeOffer from "../../../../components/SimbyeOffer";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { EsimCtaTop } from "../../../../components/EsimCta";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import { allEsimPlans, formatUsd, getProvider, latestCheckedAt, plansFor, siteCheapestFrom, type EsimPlanRow } from "../../../../lib/esim-prices";
import esimRaw from "../../../../data/esim-prices.json";
import { jrHarukaUrl, keiseiSkylinerUrl, klookAirportPickupSim, klookEsim, nankaiRapitUrl, naritaExpressRoundTripUrl } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Thai edition of /guides/esim/japan-airport-sim-cards (task jtk-20261206-TR01). Mirrors the
 * English page as of its 6 Dec 2026 R03 rebuild — terminal table first, the same sections, four
 * tables, five FAQ and the same Klook / Simbye / Sakura Mobile buttons in the same order.
 * Counters, floors, hours and yen figures are the English page's (airport listings, AnyFone
 * JAPAN and Sakura Mobile checked 6 Dec 2026); eSIM prices come from data/esim-prices.json
 * exactly as on the English page.
 *
 * Title: "ซิมการ์ด สนามบินนาริตะ" and "ฮาเนดะ", as Thai guides write it (fun-japan.jp/th
 * article 13632, haniseoul th "japan-sim-card-buying-guide", JNTO mobiletips/tha; checked
 * 6 Dec 2026).
 */

const ROUTE = "/th/guides/esim/japan-airport-sim-cards";
const LOCALE = "th" as const;
const CHECKED_ISO = "2026-12-06";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "ยังไม่ได้ตรวจสอบ";
const ESIM_FROM = siteCheapestFrom();
const SIMBYE_URL = getProvider("simbye").affiliateUrl;
const SIMBYE_FIXED = plansFor("simbye").filter((p) => !p.unlimited);
const WIFI = pocketWifi("ninja-wifi");

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PICKUP_SIM_URL = klookFor(klookAirportPickupSim.url, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** "10 GB / 30 days" -> "10 GB / 30 วัน". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "ไม่จำกัด").replace(/(\d+) days?$/, "$1 วัน");
}

const SIMBYE_OFFER = {
  label: "ส่วนลด Simbye:",
  text: "โค้ด {code} ลด {percent}% ทุกแพ็กเกจ eSIM: {plan} ราคาปกติ {list} และเหลือ {price} เมื่อใช้โค้ด",
  cta: "ดู eSIM ของ Simbye →",
};

const SOURCES = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
];

type AirportRow = { airport: string; terminal: string; vending: string; counters: string; hours: string };

const airportRows: AirportRow[] = [
  {
    airport: "นาริตะ (NRT)",
    terminal: "อาคารผู้โดยสาร 1",
    vending: "มี: ตู้ขายซิม GPA ชั้น 1 อาคารกลาง และชั้น 1 ปีกใต้ (ไม่ระบุเวลาเปิด)",
    counters: "AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, XCom Global, Telecomsquare (ชั้น 1 อาคารกลาง); JAL ABC (ชั้น 1 ปีกเหนือและปีกใต้); Rakuten Mobile (ชั้น 4 อาคารกลาง); XCom Global, J WiFi & Mobile, Telecomsquare, JAL ABC (ชั้น 4 ขาออก ปีกเหนือและปีกใต้)",
    hours: "ส่วนใหญ่ 07:00–21:00 น.; Rakuten Mobile 08:00–20:00 น.; JAL ABC ชั้น 1 ตั้งแต่ 06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายเดินทางมาถึง",
  },
  {
    airport: "นาริตะ (NRT)",
    terminal: "อาคารผู้โดยสาร 2",
    vending: "มี: ตู้ขายซิม GPA 6 ตู้ ชั้น 1 อาคารหลัก 2 ตู้ และชั้น 2 ก่อนผ่านด่านศุลกากร 4 ตู้",
    counters: "AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, JAL ABC (ชั้น 1); XCom Global, Telecomsquare (ชั้น B1); J WiFi & Mobile, Telecomsquare, JAL ABC (ชั้น 3 ขาออก)",
    hours: "ส่วนใหญ่ 07:00–21:00 น.; JAL ABC ชั้น 1 ตั้งแต่ 06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายเดินทางมาถึง",
  },
  {
    airport: "นาริตะ (NRT)",
    terminal: "อาคารผู้โดยสาร 3",
    vending: "มี: ตู้ขายซิม GPA ชั้น 1",
    counters: "J WiFi & Mobile ชั้น 1",
    hours: "07:00–21:00 น. (รับแบบ smart pickup 06:00–20:30 น.)",
  },
  {
    airport: "ฮาเนดะ (HND)",
    terminal: "อาคารผู้โดยสาร 1",
    vending: "มี: ตู้ขายซิม AnyFone JAPAN ชั้น B1 Marketplace (ฝั่งเหนือ)",
    counters: "ไม่มีข้อมูลเคาน์เตอร์จำหน่ายซิม (มีบริการเช่าเราเตอร์ WiFiBOX ที่ชั้น 2)",
    hours: "ตู้ขายซิม 05:00–24:00 น.",
  },
  {
    airport: "ฮาเนดะ (HND)",
    terminal: "อาคารผู้โดยสาร 2",
    vending: "มี: ตู้ขายซิม AnyFone JAPAN ชั้น B1 ล็อบบี้อาคาร (ฝั่งเหนือ)",
    counters: "J WiFi & Mobile / GLOBAL WiFi (ชั้น 2 ขาเข้าระหว่างประเทศ); Mobile Center (ชั้น 3 ขาออกระหว่างประเทศ)",
    hours: "ตู้ขายซิม 05:00–24:00 น.; GLOBAL WiFi 05:45–23:00 น.; Mobile Center 07:00–22:00 น.",
  },
  {
    airport: "ฮาเนดะ (HND)",
    terminal: "อาคารผู้โดยสาร 3 (ระหว่างประเทศ)",
    vending: "เฉพาะ eSIM: ตู้ขาย eSIM ของ eSIM GATE ชั้น 2 ล็อบบี้ขาเข้า (ไม่มีตู้ขายซิมการ์ดในรายการ)",
    counters: "AnyFone JAPAN (ชั้น 2 ขาเข้า ซิมเติมเงิน); Mobile Center (ชั้น 2 ขาเข้า ชั้น 3 ขาออก); XCom Global (ชั้น 3)",
    hours: "eSIM GATE 24 ชั่วโมง; AnyFone JAPAN (ซิมเติมเงิน) 06:00–23:00 น.; Mobile Center 06:30–23:00 น.; XCom 06:30–22:30 น.",
  },
  {
    airport: "คันไซ (KIX)",
    terminal: "อาคารผู้โดยสาร 1",
    vending: "มี: ตู้ขายซิม 5 ตู้ที่ชั้น 1 ตู้ GLOBAL WiFi ฝั่งเหนือและตู้ JTB เปิด 24 ชั่วโมง และมีตู้ GLOBAL WiFi กลาง ใต้ และข้างล็อกเกอร์รับของ",
    counters: "Sakura Mobile, Telecom Square, GLOBAL WiFi กลางและฝั่งเหนือ (ชั้น 1)",
    hours: "ตู้ขายซิม 24 ชั่วโมง (ฝั่งเหนือ, JTB); Sakura Mobile, Telecom Square, GLOBAL WiFi กลาง 06:00–23:00 น.; GLOBAL WiFi ฝั่งเหนือ 06:30–23:00 น.",
  },
  {
    airport: "คันไซ (KIX)",
    terminal: "อาคารผู้โดยสาร 2",
    vending: "มี: ตู้ขายซิม GLOBAL WiFi ชั้น 1 (ไม่ระบุเวลาเปิด)",
    counters: "เคาน์เตอร์ GLOBAL WiFi ข้างประตูขาออก ชั้น 1",
    hours: "07:00–21:30 น.",
  },
];

type CompareRow = { label: string; airport: string; pickup: string; esim: string };

const compareRows: CompareRow[] = [
  {
    label: "คำแนะนำ",
    airport: "เหมาะถ้ามาถึงในเวลาที่เคาน์เตอร์เปิด และโทรศัพท์ไม่รองรับ eSIM",
    pickup: "ทางเลือกที่ดีที่สุดสำหรับผู้ที่ต้องใช้ซิมการ์ด: มีซิมที่สั่งไว้พร้อมรับ",
    esim: "สะดวกที่สุด: ปิดโหมดเครื่องบินแล้วใช้งานได้ทันที",
  },
  {
    label: "ราคาที่ประกาศ",
    airport: "หน้าข้อมูลของสนามบินไม่มีราคา; ตารางราคาร้านในสนามบินของ AnyFone JAPAN เริ่มที่ ¥3,300 (1 GB, 4 วัน)",
    pickup: "Sakura Mobile Travel SIM เริ่มที่ ¥3,850; Travel eSIM เริ่มที่ ¥1,375 (รวมภาษี)",
    esim: `เริ่มที่ ${ESIM_FROM} ตามการตรวจสอบราคา eSIM ของเว็บไซต์นี้ (ตรวจสอบเมื่อ ${pricesCheckedAt})`,
  },
  {
    label: "เวลาที่ซื้อหรือรับได้",
    airport: "เคาน์เตอร์เปิดนานสุด 06:00–23:00 น. (นาริตะส่วนใหญ่ 07:00–21:00 น.); ตู้บางตู้เปิด 24 ชั่วโมง (ซิมที่อาคาร 1 คันไซ, eSIM ที่อาคาร 3 ฮาเนดะ) หรือ 05:00–24:00 น. (อาคาร 1, 2 ฮาเนดะ)",
    pickup: "เคาน์เตอร์ Sakura Mobile: อาคาร 1 คันไซ 06:00–23:00 น.; อาคาร 2 ฮาเนดะ 07:00–22:00 น.; อาคาร 3 ฮาเนดะ ปิด 01:00–04:00 น.; อาคาร 1, 2 นาริตะ ตั้งแต่ 06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายเดินทางมาถึง; ฟุกุโอกะ อาคารระหว่างประเทศ 07:00–21:00 น.",
    esim: "ซื้อจากที่บ้านได้ทุกเวลา ติดตั้งผ่าน WiFi ที่บ้าน",
  },
  {
    label: "สิ่งที่ต้องทำเมื่อเดินทางถึง",
    airport: "ไปที่เคาน์เตอร์หรือตู้จำหน่ายซิม เลือกแพ็กเกจ แล้วเปลี่ยนซิมการ์ด",
    pickup: "แสดงพาสปอร์ต รับซิม (หรือ QR code ของ eSIM) แล้วเปลี่ยนซิมหรือสแกน",
    esim: "เปิดใช้งาน eSIM หลังเครื่องบินลงจอด",
  },
  {
    label: "เบอร์โทรญี่ปุ่น",
    airport: "ให้ถือว่าเป็นซิมสำหรับใช้อินเทอร์เน็ตเท่านั้น เว้นแต่รายละเอียดแพ็กเกจจะระบุไว้เป็นอย่างอื่น",
    pickup: "Travel SIM ใช้อินเทอร์เน็ตได้อย่างเดียว ไม่มีเบอร์ (จากหน้าเว็บของ Sakura Mobile)",
    esim: "แพ็กเกจอินเทอร์เน็ตอย่างเดียวไม่มีเบอร์ ตรวจสอบแพ็กเกจก่อน",
  },
  {
    label: "ข้อกำหนดของโทรศัพท์",
    airport: "ไม่ติดล็อกเครือข่าย มีช่องใส่ซิม",
    pickup: "ไม่ติดล็อกเครือข่าย มีช่องใส่ซิม (หรือรองรับ eSIM สำหรับ QR code)",
    esim: "ไม่ติดล็อกเครือข่ายและรองรับ eSIM",
  },
];

type FiveRow = { airport: string; vending: string; esim: string; sakura: string };

const fiveAirportRows: FiveRow[] = [
  {
    airport: "นาริตะ (NRT)",
    vending: "มี: ตู้ GPA ที่อาคาร 1 (อาคารกลาง ชั้น 1 ปีกใต้), อาคาร 2 (ชั้น 1 และ 4 ตู้ที่ชั้น 2 ก่อนผ่านด่านศุลกากร), อาคาร 3 ชั้น 1; ไม่ระบุเวลาเปิด",
    esim: "ไม่มีข้อมูลในเว็บไซต์สนามบิน",
    sakura: "เคาน์เตอร์ JAL ABC อาคาร 1 ปีกใต้ ชั้น 1 และอาคาร 2 ชั้น 1 ตั้งแต่ 06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายเดินทางมาถึง (ผู้โดยสารอาคาร 3: รับซิมที่อาคารผู้โดยสาร 2)",
  },
  {
    airport: "ฮาเนดะ (HND)",
    vending: "มี: AnyFone JAPAN อาคาร 1 ชั้น B1 และอาคาร 2 ชั้น B1 05:00–24:00 น.; อาคาร 3 ไม่มีตู้ขายซิมการ์ดในรายการ",
    esim: "มี: ตู้ขาย eSIM ของ eSIM GATE อาคาร 3 ชั้น 2 ล็อบบี้ขาเข้า 24 ชั่วโมง",
    sakura: "อาคาร 2 Mobile Center ชั้น 3 07:00–22:00 น.; อาคาร 3 เคาน์เตอร์ JAL ABC ชั้น 2 ปิด 01:00–04:00 น.",
  },
  {
    airport: "คันไซ (KIX)",
    vending: "มี: ตู้ GLOBAL WiFi และ JTB ที่อาคาร 1 ชั้น 1 (ฝั่งเหนือและ JTB เปิด 24 ชั่วโมง); ตู้ GLOBAL WiFi ที่อาคาร 2 ชั้น 1",
    esim: "ไม่มีข้อมูลในเว็บไซต์สนามบิน",
    sakura: "เคาน์เตอร์ Sakura Mobile อาคาร 1 ชั้น 1 06:00–23:00 น. (ผู้โดยสารอาคาร 2: รับซิมที่อาคารผู้โดยสาร 1)",
  },
  {
    airport: "นิวชิโตเสะ (CTS)",
    vending: "มี: ตู้ขายซิมเติมเงินในอาคารผู้โดยสารภายในประเทศและระหว่างประเทศ",
    esim: "มี: ตู้มีแพ็กเกจ eSIM (JOURNEY SIM, AnyFone JAPAN และ eSIM อินเทอร์เน็ตมือถือญี่ปุ่น/ทั่วโลก)",
    sakura: "รับได้ที่ไปรษณีย์เท่านั้น: ไปรษณีย์สนามบินนิวชิโตเสะ อาคารภายในประเทศ Center Plaza ชั้น 2 09:00–17:00 น.",
  },
  {
    airport: "ฟุกุโอกะ (FUK)",
    vending: "มี: ตู้ Global WiFi และ GLOBAL SIM For JAPAN อาคารระหว่างประเทศ ชั้น 1 05:00–22:40 น.",
    esim: "มี: JOURNEY SIM / eSIM (ซิมการ์ดและ eSIM) อาคารระหว่างประเทศ ชั้น 1 05:00–22:40 น.",
    sakura: "เคาน์เตอร์ Sakura Mobile ล็อบบี้ขาเข้า อาคารระหว่างประเทศ ชั้น 1 07:00–21:00 น.",
  },
];

const FIVE_SOURCES: string[] = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
  "https://www.hokkaido-airports.com/en/new-chitose/service/internet-fax-copy/sim-card/",
  "https://www.fukuoka-airport.jp/en/service/journey-sim.html",
  "https://www.fukuoka-airport.jp/en/service/globalwifi-sim-intl.html",
  "https://www.fukuoka-airport.jp/en/service/globalsim-for-japan-intl.html",
  "https://www.sakuramobile.jp/travel/pickup-return/",
];

const JPY_PER_USD = (esimRaw as { tracker: { fx: { perUsd: { JPY: number }; date: string } } }).tracker.fx.perUsd.JPY;
const FX_DATE = (esimRaw as { tracker: { fx: { date: string } } }).tracker.fx.date;
const yen = (n: number) => `¥${Math.round(n).toLocaleString("en-US")}`;

type SizeRow = { label: string; airportYen: number; airportPlan: string; gb: number | null; days: number };

const SIZE_ROWS: SizeRow[] = [
  { label: "3 GB", airportYen: 3960, airportPlan: "ซิมการ์ด 3 GB 5 วัน", gb: 3, days: 5 },
  { label: "10 GB", airportYen: 6600, airportPlan: "ซิมการ์ดหรือ eSIM 10 GB 20 วัน", gb: 10, days: 20 },
  { label: "15 GB", airportYen: 6930, airportPlan: "ซิมการ์ดหรือ eSIM 15 GB 30 วัน", gb: 15, days: 30 },
  { label: "ไม่จำกัด 7 วัน", airportYen: 7150, airportPlan: "ซิมการ์ด ไม่จำกัดปริมาณ (ลดความเร็วหลังใช้ครบ 50 GB) 7 วัน", gb: null, days: 7 },
  { label: "ไม่จำกัด 14–15 วัน", airportYen: 7920, airportPlan: "ซิมการ์ด ไม่จำกัดปริมาณ (ลดความเร็วหลังใช้ครบ 50 GB) 14 วัน", gb: null, days: 14 },
];

function cheapestEsimFor(row: SizeRow): EsimPlanRow | null {
  const fits = allEsimPlans.filter((p) =>
    row.gb === null ? p.unlimited && p.days >= row.days : !p.unlimited && !p.dailyCapGb && (p.gb ?? 0) >= row.gb && p.days >= row.days
  );
  return fits.length ? fits.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}

const sizeRows = SIZE_ROWS.map((row) => {
  const esim = cheapestEsimFor(row);
  const esimYen = esim ? esim.priceUsd * JPY_PER_USD : null;
  return { ...row, esim, esimYen, saving: esimYen === null ? null : row.airportYen - esimYen };
});
const ESIM_CHEAPER_ALL = sizeRows.every((r) => r.saving !== null && r.saving > 0);
const SIZE_10 = sizeRows[1];
const SIZE_10_TEXT = SIZE_10.esim
  ? `AnyFone JAPAN ที่สนามบินจำหน่ายแพ็กเกจ 10 GB อายุการใช้งาน 20 วัน ในราคา ¥6,600 ขณะที่ eSIM ขนาด 10 GB ที่ราคาถูกที่สุดจากการเปรียบเทียบราคาของเราคือ ${SIZE_10.esim.provider} ราคา ${formatUsd(SIZE_10.esim.priceUsd)} (ประมาณ ${yen(SIZE_10.esimYen ?? 0)})`
  : "AnyFone JAPAN ที่สนามบินจำหน่ายแพ็กเกจ 10 GB อายุการใช้งาน 20 วัน ในราคา ¥6,600";

const FAQ_Q_WHICH = "สนามบินไหนในญี่ปุ่นมี eSIM จำหน่าย?";
const FAQ_Q_LATE = "หากเดินทางถึงสนามบินหลังเคาน์เตอร์จำหน่ายซิมปิดให้บริการแล้ว ต้องทำอย่างไร?";

const faqItems: FaqItem[] = [
  {
    q: "ซื้อซิมการ์ดที่สนามบินนาริตะได้ที่ไหน?",
    a: `ซื้อได้ทั้ง 3 อาคาร ในโซนก่อนผ่านด่านตรวจคนเข้าเมือง นาริตะระบุตู้ขายซิม GPA ที่อาคาร 1 (ชั้น 1 อาคารกลางและปีกใต้), อาคาร 2 (ชั้น 1 สองตู้ และชั้น 2 ก่อนผ่านด่านศุลกากรสี่ตู้) และอาคาร 3 (ชั้น 1) และมีเคาน์เตอร์ เช่น AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile และ Telecomsquare ส่วนใหญ่เปิด 07:00–21:00 น. ตารางราคาร้านในสนามบินของ AnyFone JAPAN เริ่มที่ ¥3,300 สำหรับ 1 GB 4 วัน รวมภาษี ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ซื้อซิมการ์ดที่สนามบินฮาเนดะได้ที่ไหน?",
    a: `ซื้อได้ทั้ง 3 อาคาร ฮาเนดะระบุตู้ขายซิม AnyFone JAPAN ที่ชั้น B1 ของอาคาร 1 (Marketplace ฝั่งเหนือ) และอาคาร 2 (ล็อบบี้อาคารฝั่งเหนือ) เปิด 05:00–24:00 น. ที่อาคาร 3 (ระหว่างประเทศ) เคาน์เตอร์ AnyFone JAPAN ในล็อบบี้ขาเข้าชั้น 2 ขายซิมเติมเงิน 06:00–23:00 น., Mobile Center (ชั้น 2 ขาเข้า) เปิด 06:30–23:00 น. และตู้ขาย eSIM ของ eSIM GATE ในล็อบบี้เดียวกันเปิด 24 ชั่วโมง ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "สนามบินในญี่ปุ่นมีตู้จำหน่ายซิมอัตโนมัติไหม?",
    a: `มี นาริตะมีตู้ขายซิม GPA ทั้ง 3 อาคาร (อาคาร 2 มี 6 ตู้ ในจำนวนนี้ 4 ตู้อยู่ก่อนผ่านด่านศุลกากร) ฮาเนดะมีตู้ AnyFone JAPAN ที่อาคาร 1 และ 2 (05:00–24:00 น.) และตู้ขาย eSIM 24 ชั่วโมงที่อาคาร 3 ส่วนคันไซอาคาร 1 มี 5 ตู้ เปิด 24 ชั่วโมง 2 ตู้ ไม่มีสนามบินไหนประกาศราคาซิมที่จำหน่ายผ่านตู้ ตรวจสอบเมื่อ ${CHECKED}`,
  },
  {
    q: "ซิมสนามบินกับ eSIM แบบไหนถูกกว่า?",
    a: `eSIM ที่ซื้อก่อนเดินทาง ${SIZE_10_TEXT} ตรวจสอบเมื่อ ${CHECKED} และ ${pricesCheckedAt} Sakura Mobile ซึ่งขายทั้งสองแบบ ตั้งราคา Travel eSIM เริ่มที่ ¥1,375 และ Travel SIM เริ่มที่ ¥3,850 รวมภาษี eSIM ที่ติดตั้งไว้ตั้งแต่อยู่ที่บ้านจะเชื่อมต่อได้เมื่อปิดโหมดเครื่องบิน ไม่ต้องรอเวลาเปิดเคาน์เตอร์หรือต่อคิว`,
  },
  {
    q: FAQ_Q_WHICH,
    a: `จากนาริตะ ฮาเนดะ คันไซ นิวชิโตเสะ และฟุกุโอกะ มี 3 แห่งที่ระบุการขาย eSIM ในหน้าข้อมูลของสนามบินเอง และทั้งหมดเป็นตู้: ตู้ eSIM GATE ของฮาเนดะ (อาคาร 3 ชั้น 2 ล็อบบี้ขาเข้า 24 ชั่วโมง), ตู้ขายซิมเติมเงินของนิวชิโตเสะ (JOURNEY SIM, AnyFone JAPAN และ eSIM อินเทอร์เน็ตมือถือญี่ปุ่น/ทั่วโลก) และจุดขาย JOURNEY SIM / eSIM ของฟุกุโอกะ อาคารระหว่างประเทศ ชั้น 1 05:00–22:40 น. ตารางราคาร้านและตู้ในสนามบินของ AnyFone JAPAN เอง (นาริตะ ฮาเนดะ นิวชิโตเสะ ชูบุ) ก็มีแพ็กเกจ eSIM เริ่มที่ ¥5,610 ส่วน Sakura Mobile จะมอบ QR code ของ eSIM ที่เคาน์เตอร์ในสนามบินหากสั่งไว้ล่วงหน้า ตรวจสอบเมื่อ ${CHECKED}`,
  },
];

const TITLE = "ซิมการ์ด สนามบินนาริตะ ฮาเนดะ 2026: จุดซื้อแต่ละอาคารและราคา";
const H1 = "ซิมการ์ด สนามบินนาริตะ ฮาเนดะ 2026: จุดซื้อแยกตามอาคาร";
const DESC =
  "ซิมการ์ดสนามบินนาริตะและฮาเนดะซื้อที่ไหน: เคาน์เตอร์ ตู้ขายซิม และเวลาเปิดแยกตามอาคาร ราคาเริ่ม ¥3,300 และ eSIM ญี่ปุ่นที่ถูกกว่า";

const trail: Crumb[] = [...TRAIL_BASE.th, { href: "/th/guides/esim/best-esim-japan", label: "eSIM ญี่ปุ่น" }, { label: "ซิมสนามบิน" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceLinks({ hrefs }: { hrefs: string[] }) {
  return (
    <>
      {hrefs.map((href, i) => (
        <span key={href}>
          {i > 0 && ", "}
          <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{href}</a>
        </span>
      ))}
    </>
  );
}

export default function ThJapanAirportSimCardsPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Simbye Japan eSIM",
              description: "eSIM ญี่ปุ่นแบบอินเทอร์เน็ตอย่างเดียว ติดตั้งก่อนเดินทาง แทนการซื้อซิมที่สนามบิน",
              brand: "Simbye",
              currency: "USD",
              lowPrice: Math.min(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              highPrice: Math.max(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              offerCount: SIMBYE_FIXED.length,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            รวมเคาน์เตอร์และตู้จำหน่ายซิมการ์ดทุกจุดในสนามบินนาริตะ ฮาเนดะ และคันไซ แยกตามอาคารผู้โดยสาร พร้อมระบุชั้นและเวลาให้บริการตามข้อมูลของแต่ละสนามบิน รวมถึงจำนวนเงินที่ประหยัดได้เมื่อซื้อ eSIM ก่อนเดินทาง
          </p>
          <div className={styles.heroBadges}>
            {[`ตรวจสอบเมื่อ ${CHECKED}`, "ข้อมูลจากสนามบินโดยตรง", "นาริตะ ฮาเนดะ คันไซ นิวชิโตเสะ ฟุกุโอกะ"].map((t) => (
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
            <strong>ซิมการ์ดสนามบินนาริตะ</strong>มีขายทั้ง 3 อาคารในโซนก่อนผ่านด่านตรวจคนเข้าเมือง ทั้งจากตู้ GPA และเคาน์เตอร์อย่าง AnyFone JAPAN และ JAL ABC ซึ่งส่วนใหญ่เปิด 07:00–21:00 น. ส่วน<strong>ซิมการ์ดสนามบินฮาเนดะ</strong>ซื้อได้จากตู้ AnyFone JAPAN ที่อาคาร 1 และ 2 (05:00–24:00 น.) หรือเคาน์เตอร์ที่อาคาร 3 (06:00–23:00 น.) และอาคาร 3 ของฮาเนดะยังมีตู้ขาย eSIM 24 ชั่วโมง ขณะที่คันไซอาคาร 1 มีเคาน์เตอร์เปิด 06:00–23:00 น. และตู้ขายซิม 2 ตู้เปิด 24 ชั่วโมง <strong>หากติดตั้ง eSIM ไว้ก่อนเดินทาง ก็ไม่ต้องเสียเวลาต่อคิว</strong> และยังถูกกว่าด้วย: {SIZE_10_TEXT} ข้อมูลสนามบินและราคา AnyFone JAPAN ตรวจสอบเมื่อ {CHECKED} ราคา eSIM ตรวจสอบเมื่อ {pricesCheckedAt}
          </p>
        </section>

        {/* The airport table, straight after the answer. */}
        <section className={styles.comparisonSection} id="by-terminal">
          <span className={styles.sectionLabel}>แยกตามอาคาร</span>
          <h2 className={styles.sectionTitle}>อาคารผู้โดยสารไหนมีเคาน์เตอร์และตู้จำหน่ายซิมการ์ด?</h2>
          <p className={styles.bodyText}>
            สนามบินนาริตะและคันไซมีจุดจำหน่ายซิมในทุกอาคารผู้โดยสาร ส่วนสนามบินฮาเนดะมีจุดจำหน่ายในอาคารผู้โดยสาร 1–3 (อาคาร 3 เป็นเคาน์เตอร์หรือตู้ขาย eSIM) ทั้งหมดอยู่ในพื้นที่สาธารณะก่อนผ่านด่านตรวจคนเข้าเมือง สนามบินนาริตะระบุว่าเคาน์เตอร์จำหน่ายซิมและเคาน์เตอร์ให้เช่าอุปกรณ์ตั้งอยู่ในบริเวณก่อนผ่านด่านตรวจหนังสือเดินทางขาออกเท่านั้น และสนามบินคันไซระบุว่าไม่มีบริการให้เช่าอุปกรณ์ในพื้นที่หลังผ่านจุดตรวจความปลอดภัย
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สนามบิน", "อาคาร", "ตู้ขายซิม", "ร้านค้าและเคาน์เตอร์ (ชั้นที่ตั้ง)", "เวลาเปิด"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>คำแนะนำ</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={4}>
                      <strong>
                        ทุกอาคารผู้โดยสารในตารางด้านล่างมีบริการจำหน่ายซิมผ่านตู้หรือเคาน์เตอร์ แต่เคาน์เตอร์ส่วนใหญ่ปิด 21:00–23:00 น. และมีเพียงอาคารผู้โดยสาร 1 ของสนามบินคันไซ (ซิมการ์ด) และอาคารผู้โดยสาร 3 ของสนามบินฮาเนดะ (eSIM) ที่ระบุว่ามีตู้จำหน่ายเปิดให้บริการ 24 ชั่วโมง หากติดตั้ง eSIM ก่อนเดินทาง ก็ไม่จำเป็นต้องไปที่เคาน์เตอร์หรือตู้จำหน่ายซิม
                      </strong>
                    </td>
                  </tr>
                  {airportRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{row.counters}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "150px" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: <SourceLinks hrefs={SOURCES} />
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            เว็บไซต์สนามบินนาริตะไม่ระบุวันที่อัปเดตข้อมูลหรือเวลาให้บริการของตู้จำหน่ายซิม ไม่ใช่ทุกเคาน์เตอร์ที่ให้เช่าเราเตอร์และโทรศัพท์มือถือจะจำหน่ายซิมการ์ด จึงควรถามก่อนต่อคิว สนามบินฮาเนดะไม่ระบุราคาของ eSIM ที่จำหน่ายผ่านตู้ eSIM GATE
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ไม่ต้องไปเคาน์เตอร์:</strong> ติดตั้ง eSIM ก่อนเดินทาง หรือหากโทรศัพท์ต้องใช้ซิมการ์ด ให้สั่งซื้อล่วงหน้าผ่าน Klook แล้วไปรับที่เคาน์เตอร์ในสนามบิน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              ซื้อ eSIM ของ Simbye ก่อนเดินทาง →
            </a>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ดูราคา eSIM ญี่ปุ่นบน Klook →
            </KlookLink>
            <KlookLink href={KLOOK_PICKUP_SIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              ซิมการ์ด รับที่สนามบิน (Klook) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            การเตรียม eSIM ก่อนเดินทางมี 4 ขั้นตอน ได้แก่ ตรวจสอบว่าโทรศัพท์รองรับ eSIM หรือไม่ ซื้อ eSIM ติดตั้งผ่าน QR Code และเปิดใช้งานเมื่อเดินทางถึง ดูรายละเอียดได้ที่{" "}
            <Link href="/guides/esim" style={linkStyle}>วิธีเตรียม eSIM สำหรับญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>คำตอบสั้น ๆ</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>โทรศัพท์รองรับ eSIM</p>
                <p className={styles.verdictStatValue}>ซื้อก่อนเดินทาง เริ่มที่ {ESIM_FROM}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>โทรศัพท์ที่ไม่รองรับ eSIM</p>
                <p className={styles.verdictStatValue}>สั่งซิมล่วงหน้าแล้วไปรับที่สนามบิน หรือซื้อที่เคาน์เตอร์</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>เดินทางถึงสนามบินช่วงดึก</p>
                <p className={styles.verdictStatValue}>ซื้อซิมจากตู้จำหน่าย หรือใช้ eSIM</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                ซื้อ eSIM ของ Simbye ก่อนเดินทาง →
              </a>
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCtaInternal}>
                ดูราคา eSIM ญี่ปุ่นบน Klook →
              </KlookLink>
            </div>
          </div>
        </div>

        <BookingEsimCard lead="กำลังจะเดินทางไปญี่ปุ่น? ไม่ต้องเสียเวลาต่อคิวซื้อซิมที่สนามบิน" />

        <SimbyeOffer copy={SIMBYE_OFFER} formatPlan={planName} />

        {/* Physical SIM for airport pickup, then the train into the city. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            โทรศัพท์ไม่รองรับ eSIM? สั่ง Sakura Mobile Travel SIM ล่วงหน้าแล้วไปรับที่นาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ (ดูจุดรับซิมและเวลาให้บริการได้ในตารางเปรียบเทียบ 5 สนามบินด้านล่าง) โดยไม่ต้องลุ้นว่าเคาน์เตอร์จะยังเปิดให้บริการอยู่หรือไม่เมื่อเดินทางถึง
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              สั่งซิม Sakura Mobile ล่วงหน้าเพื่อรับที่สนามบิน →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            เมื่อเชื่อมต่ออินเทอร์เน็ตได้แล้ว ขั้นตอนต่อไปคือการเดินทางด้วยรถไฟจากสนามบิน ตั๋วรถไฟสนามบินสายหลักจองล่วงหน้าได้:
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={klookFor(keiseiSkylinerUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              นาริตะ: Keisei Skyliner →
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              นาริตะ: N&apos;EX ไป-กลับ →
            </KlookLink>
            <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              คันไซ: JR HARUKA →
            </KlookLink>
            <KlookLink href={klookFor(nankaiRapitUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              คันไซ: นันไกไปนัมบะ →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            เส้นทาง เวลาเดินทาง และรถไฟที่เหมาะกับโรงแรมของคุณ ดูได้ที่{" "}
            <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>วิธีเดินทางจากสนามบินในโตเกียว (ภาษาอังกฤษ)</Link> และ{" "}
            <Link href="/th/guides/transport/osaka-airport-transfer" style={linkStyle}>เดินทางจากสนามบินโอซาก้า</Link>
          </p>
        </section>

        {/* Can you buy an eSIM at the airport? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>ซื้อ eSIM ที่สนามบินในญี่ปุ่นได้ไหม?</h2>
          <p className={styles.bodyText}>
            ซื้อได้ที่สนามบินบางแห่ง แต่มีราคาแพงกว่าการซื้อออนไลน์ หน้าข้อมูลของนาริตะและคันไซมีแต่ซิมการ์ดและการเช่าเราเตอร์ ส่วนฮาเนดะ (ตู้ eSIM GATE ที่อาคาร 3 เปิด 24 ชั่วโมง) นิวชิโตเสะ และฟุกุโอกะระบุการขาย eSIM ทั้งหมดผ่านตู้ (ดูตาราง 5 สนามบินด้านล่าง) ตารางราคาร้านและตู้ที่นาริตะและฮาเนดะของ AnyFone JAPAN เองมีแพ็กเกจ eSIM เริ่มที่ ¥5,610 (ตรวจสอบเมื่อ {CHECKED}) ยังมีอีก 2 วิธี คือ Sakura Mobile จะมอบ QR code ของ eSIM ที่เคาน์เตอร์รับในสนามบินหากสั่งไว้ล่วงหน้า (แก้ไขคำสั่งซื้อได้จนถึง 3 วันก่อนรับ) และซื้อ eSIM ท่องเที่ยวออนไลน์ในห้องผู้โดยสารขาเข้าผ่าน WiFi ฟรีที่ฮาเนดะและคันไซระบุไว้ ทั้ง 2 วิธีใช้เวลามากกว่าการติดตั้ง eSIM ที่บ้าน ซึ่งใช้เพียง QR Code และ WiFi ที่บ้าน หากต้องการเลือกว่าจะใช้ eSIM ของผู้ให้บริการรายใด ดูข้อมูลเปรียบเทียบผู้ให้บริการทั้ง 6 รายได้ที่{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>eSIM ญี่ปุ่น</Link>{" "}
            ขั้นตอนติดตั้งอยู่ใน{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>คู่มือตั้งค่า eSIM (ภาษาอังกฤษ)</Link>{" "}
            และรุ่นโทรศัพท์ที่รองรับอยู่ใน{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>eSIM ใช้ในญี่ปุ่นได้ไหม? (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <EsimCtaTop />

        {/* Narita and Haneda, one question each */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>นาริตะ</span>
          <h2 className={styles.sectionTitle} id="narita">ซื้อซิมการ์ดที่สนามบินนาริตะได้ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อได้ทั้ง 3 อาคาร ในโซนก่อนผ่านด่านตรวจคนเข้าเมือง เคาน์เตอร์ส่วนใหญ่เปิด 07:00–21:00 น. และทุกอาคารมีตู้ขายซิม GPA ตารางราคาร้านในสนามบินของ AnyFone JAPAN เริ่มที่ ¥3,300 สำหรับ 1 GB 4 วัน (รวมภาษี)
          </p>
          <p className={styles.bodyText}>
            อาคาร 1 มีตัวเลือกมากที่สุด: AnyFone JAPAN, SoftBank Global Rental, J WiFi &amp; Mobile, XCom Global และ Telecomsquare ที่ชั้น 1 อาคารกลาง, JAL ABC ที่ชั้น 1 ทั้งสองปีก (06:30 น. จนถึง 1 ชั่วโมงหลังจากเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายเดินทางมาถึง) และมีเคาน์เตอร์เพิ่มที่ชั้น 4 ขาออก ที่อาคารผู้โดยสาร 2 ตู้จำหน่ายซิม GPA จำนวน 4 จากทั้งหมด 6 ตู้ ตั้งอยู่ที่ชั้น 2 ก่อนผ่านด่านศุลกากร จึงสามารถซื้อซิมได้ระหว่างรอรับกระเป๋า อาคาร 3 มีตู้ GPA 1 ตู้และเคาน์เตอร์ J WiFi &amp; Mobile ที่ชั้น 1 (07:00–21:00 น.) นาริตะไม่ระบุเวลาเปิดและราคาซิมที่จำหน่ายผ่านตู้ ตรวจสอบเมื่อ {CHECKED}
          </p>

          <span className={styles.sectionLabel}>ฮาเนดะ</span>
          <h2 className={styles.sectionTitle} id="haneda">ซื้อซิมการ์ดที่สนามบินฮาเนดะได้ที่ไหน?</h2>
          <p className={styles.bodyText}>
            ซื้อได้ทั้ง 3 อาคาร: ตู้ AnyFone JAPAN ที่ชั้น B1 ของอาคาร 1 และ 2 ขายซิม 05:00–24:00 น. และที่อาคาร 3 (ระหว่างประเทศ) เคาน์เตอร์ AnyFone JAPAN ในล็อบบี้ขาเข้าชั้น 2 ขายซิมเติมเงิน 06:00–23:00 น. อาคาร 3 ไม่มีตู้ขายซิมการ์ด แต่ล็อบบี้ขาเข้าชั้น 2 มีตู้ขาย eSIM ของ eSIM GATE เปิด 24 ชั่วโมง
          </p>
          <p className={styles.bodyText}>
            อาคาร 3 ยังมี Mobile Center ที่ชั้น 2 ขาเข้าและชั้น 3 ขาออก (06:30–23:00 น.) โดยมีจุดให้เช่า WiFi แบบบริการตนเองที่หน้าร้านบนชั้น 2 เปิดให้บริการ 24 ชั่วโมง และ XCom Global ที่ชั้น 3 (06:30–22:30 น.) อาคาร 2 มี J WiFi &amp; Mobile / GLOBAL WiFi ในล็อบบี้ขาเข้าระหว่างประเทศชั้น 2 (05:45–23:00 น.) ตรวจสอบเมื่อ {CHECKED}
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: <SourceLinks hrefs={[SOURCES[0], SOURCES[1], ANYFONE_URL]} />
          </p>
        </section>

        {/* Airport vs before you fly */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>สนามบินหรือออนไลน์</span>
          <h2 className={styles.sectionTitle}>ควรซื้อซิมที่สนามบินหรือซื้อ eSIM ก่อนเดินทาง?</h2>
          <p className={styles.bodyText}>
            หากโทรศัพท์รองรับ eSIM ควรซื้อก่อนเดินทาง เพราะไม่ต้องหาเคาน์เตอร์ ไม่ต้องรีบไปให้ทันก่อนเคาน์เตอร์ปิด และสามารถใช้งาน eSIM ได้ทันทีเมื่อปิดโหมดเครื่องบิน หากโทรศัพท์ไม่รองรับ eSIM ทางเลือกที่ดีที่สุดรองลงมาคือการสั่งซิมล่วงหน้าแล้วไปรับที่สนามบิน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "ซื้อที่สนามบิน", "สั่งล่วงหน้า รับที่สนามบิน", "eSIM ที่ซื้อก่อนเดินทาง"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.airport}</strong> : row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.pickup}</strong> : row.pickup}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.esim}</strong> : row.esim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} เวลาให้บริการของเคาน์เตอร์และตู้จำหน่ายซิมอ้างอิงจากข้อมูลสนามบินด้านบน เคาน์เตอร์และเวลาเปิดของ Sakura Mobile จาก{" "}
            <a href="https://www.sakuramobile.jp/travel/pickup-return/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              https://www.sakuramobile.jp/travel/pickup-return/
            </a>{" "}
            Sakura Mobile ไม่มีเคาน์เตอร์ที่นาริตะอาคาร 3 และคันไซอาคาร 2 จึงให้ไปรับที่อาคาร 2 และอาคาร 1 ตามลำดับ
          </p>

          <BookingEsimCard lead="เลือกใช้ eSIM แล้วใช่ไหม? ติดตั้งไว้ก่อนเดินทาง" />

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>ดู eSIM ของ Simbye →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              สั่งซิม Sakura Mobile ล่วงหน้าเพื่อรับที่สนามบิน →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ถ้าต้องการเทียบผู้ให้บริการ eSIM จากปริมาณอินเทอร์เน็ตมือถือ เครือข่าย และราคา แทนจุดรับ ดูได้ที่{" "}
            <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>eSIM ญี่ปุ่น</Link> หากไม่ต้องการให้อินเทอร์เน็ตถูกตัดเมื่อใช้ครบตามปริมาณที่กำหนด หน้า{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>eSIM ญี่ปุ่นแบบไม่จำกัด (ภาษาอังกฤษ)</Link>{" "}
            เทียบเกณฑ์ลดความเร็วรายวัน เครือข่าย และขีดจำกัดฮอตสปอตของแต่ละแพ็กเกจ
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>ซิมสนามบินกับ eSIM แบบไหนถูกกว่า?</h2>
          <p className={styles.bodyText}>
            {ESIM_CHEAPER_ALL ? "eSIM ที่ซื้อก่อนเดินทางมีราคาถูกกว่าในทุกระดับปริมาณอินเทอร์เน็ตที่เปรียบเทียบในตารางด้านล่าง" : "eSIM ที่ซื้อก่อนเดินทางถูกกว่าในเกือบทุกขนาดด้านล่าง"}: {SIZE_10_TEXT} สนามบินไม่ประกาศราคา คอลัมน์สนามบินจึงใช้ตารางราคาร้านและตู้ที่นาริตะและฮาเนดะของ AnyFone JAPAN ซึ่งระบุว่าซิมเหล่านี้ไม่ได้ขายออนไลน์
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["ปริมาณอินเทอร์เน็ต", "ซื้อที่สนามบิน (AnyFone JAPAN)", "eSIM ที่ซื้อก่อนเดินทาง (ถูกสุดที่ตรวจสอบ)", "จำนวนเงินที่ประหยัดได้"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>คำแนะนำ</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={3}>
                      <strong>
                        {ESIM_CHEAPER_ALL
                          ? "eSIM ที่ซื้อก่อนเดินทางถูกกว่าทุกขนาด และใช้ได้จำนวนวันเท่ากันหรือมากกว่า"
                          : "eSIM ที่ซื้อก่อนเดินทางถูกกว่าในเกือบทุกขนาด ตรวจสอบแต่ละแถว"}
                      </strong>
                    </td>
                  </tr>
                  {sizeRows.map((row) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        <strong>{yen(row.airportYen)}</strong> – {row.airportPlan}
                      </td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        {row.esim ? (
                          <>
                            <strong>{formatUsd(row.esim.priceUsd)}</strong> (ประมาณ {yen(row.esimYen ?? 0)}) – {row.esim.provider} {planName(row.esim.name)}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>{row.saving !== null && row.saving > 0 ? `ประมาณ ${yen(row.saving)}` : "—"}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>ผู้ให้บริการเดียวกัน</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile Travel SIM เริ่มที่ ¥3,850 (รับที่สนามบิน)</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile Travel eSIM เริ่มที่ ¥1,375</td>
                    <td className={styles.tdPrice}>¥2,475</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} (AnyFone JAPAN, Sakura Mobile รวมภาษี) ตรวจสอบราคา eSIM จากเว็บไซต์ของผู้ให้บริการแต่ละรายเมื่อ {pricesCheckedAt} และคำนวณเป็นเงินเยนโดยใช้อัตราแลกเปลี่ยนของ ECB ณ วันที่ {FX_DATE} (1 USD = {JPY_PER_USD} JPY) eSIM ในแต่ละแถวเป็นแพ็กเกจที่ราคาถูกที่สุด โดยมีปริมาณอินเทอร์เน็ตและระยะเวลาใช้งานไม่น้อยกว่าแพ็กเกจที่ซื้อจากสนามบินในแถวเดียวกัน แหล่งข้อมูล: <SourceLinks hrefs={[ANYFONE_URL, "https://www.sakuramobile.jp/travel/"]} /> eSIM ทุกเจ้าเรียงตามราคาอยู่ใน{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>อันดับ eSIM ราคาถูก (ภาษาอังกฤษ)</Link>
          </p>

          {/* Booking order: Klook eSIM first, then airport-pickup SIM. */}
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>ซื้อ eSIM ก่อนเดินทาง:</strong> eSIM ญี่ปุ่นของ Klook ใช้เครือข่าย SoftBank 5G (แพ็กเกจรายวัน) / IIJ (Docomo) 4G LTE (แพ็กเกจแบบปริมาณรวม) และได้รับเป็น QR code สำหรับติดตั้งที่บ้าน
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              ดูราคา eSIM ญี่ปุ่นบน Klook →
            </KlookLink>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>ดู eSIM ของ Simbye →</a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            โทรศัพท์ไม่รองรับ eSIM? สั่งซิมการ์ดล่วงหน้าแล้วไปรับที่เคาน์เตอร์ในสนามบิน แทนการต่อคิวซื้อ
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              สั่งซิม Sakura Mobile ล่วงหน้าเพื่อรับที่สนามบิน →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ถ้าเดินทางเป็นกลุ่ม พ็อกเก็ตไวไฟ {WIFI.name} เริ่มที่วันละ ${WIFI.fromUsdPerDay.toFixed(2)} (รับที่เคาน์เตอร์สนามบิน) อาจถูกกว่าต่อคน ดูที่{" "}
            <Link href="/th/guides/esim/best-pocket-wifi-japan" style={linkStyle}>ราคาเช่า WiFi ในญี่ปุ่นและเคาน์เตอร์ที่นาริตะ ฮาเนดะ คันไซ</Link>
          </p>
        </section>

        {/* Vending machines */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ตู้ขายซิม</span>
          <h2 className={styles.sectionTitle}>สนามบินในญี่ปุ่นมีตู้จำหน่ายซิมอัตโนมัติไหม?</h2>
          <p className={styles.bodyText}>
            มีทั้ง 5 สนามบินในตารางด้านล่าง นาริตะระบุตู้ขายซิม GPA ที่อาคาร 1, 2 และ 3 รวมถึง 4 ตู้ที่ชั้น 2 ของอาคาร 2 ก่อนผ่านด่านศุลกากร จึงซื้อได้ระหว่างรอกระเป๋า คันไซระบุ 5 ตู้ที่อาคาร 1 (ตู้ GLOBAL WiFi ฝั่งเหนือและ JTB เปิด 24 ชั่วโมง) และ 1 ตู้ที่อาคาร 2 ฮาเนดะระบุตู้ AnyFone JAPAN ที่ชั้น B1 ของอาคาร 1 และ 2 (05:00–24:00 น.) และตู้ขาย eSIM ของ eSIM GATE ที่ล็อบบี้ขาเข้าชั้น 2 อาคาร 3 (24 ชั่วโมง) ไม่มีสนามบินไหนประกาศราคาซิมที่จำหน่ายผ่านตู้ เว็บไซต์สนามบินนิวชิโตเสะแนะนำให้ตรวจสอบราคาซิมที่ตู้จำหน่ายโดยตรง และตารางราคาร้านและตู้ของ AnyFone JAPAN เองเริ่มที่ ¥3,300 ตรวจสอบเมื่อ {CHECKED}
          </p>
        </section>

        {/* Five airports */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>5 สนามบิน</span>
          <h2 className={styles.sectionTitle}>{FAQ_Q_WHICH}</h2>
          <p className={styles.bodyText}>
            จาก 5 สนามบินด้านล่าง คือฮาเนดะ นิวชิโตเสะ และฟุกุโอกะ ทั้งสามแห่งระบุตู้ที่ขายแพ็กเกจ eSIM ทั้ง 5 สนามบินมีตู้ขายซิม และมีจุดรับของ Sakura Mobile ทุกแห่ง (นิวชิโตเสะเป็นที่ไปรษณีย์)
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["สนามบิน", "ตู้ขายซิม", "eSIM ที่ขายในสนามบิน", "จุดรับซิมของ Sakura Mobile"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>ทั้ง 5 แห่ง</td>
                    <td style={{ fontSize: "0.85rem" }}><strong>มีทุกแห่ง</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>ฮาเนดะอาคาร 3 นิวชิโตเสะ และฟุกุโอกะระบุไว้</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>มีทั้ง 5 แห่ง ต้องสั่งล่วงหน้า</strong></td>
                  </tr>
                  {fiveAirportRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "170px" }}>{row.esim}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.sakura}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบข้อมูลล่าสุดเมื่อ {CHECKED_ISO} แหล่งข้อมูล: <SourceLinks hrefs={FIVE_SOURCES} /> หน้าของนิวชิโตเสะไม่ระบุชั้นของตู้ จุดรับซิมของ Sakura Mobile ที่นิวชิโตเสะและชูบุเซ็นแทรร์เป็นเคาน์เตอร์ไปรษณีย์ (ที่เซ็นแทรร์เฉพาะวันธรรมดา)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>ซื้อ eSIM ของ Simbye ก่อนเดินทาง →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile รับที่สนามบิน →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>{FAQ_Q_LATE}</h2>
          <p className={styles.bodyText}>
            ทางเลือกในการซื้อซิมที่สนามบินจะเหลือเพียงตู้จำหน่ายอัตโนมัติ ในหน้าข้อมูลเหล่านี้ จุดที่ขายซิมการ์ดตลอด 24 ชั่วโมงมีเพียงตู้ 24 ชั่วโมง 2 ตู้ที่คันไซอาคาร 1 และตู้ eSIM GATE ที่ฮาเนดะอาคาร 3 ขาย eSIM ตลอด 24 ชั่วโมง ตู้ขายซิมที่ฮาเนดะอาคาร 1 และ 2 เปิดถึง 24:00 น. เคาน์เตอร์ที่อาคาร 3 ปิด 23:00 น. และมีจุดให้เช่า WiFi แบบบริการตนเองหน้า Mobile Center ชั้น 2 เปิดให้บริการ 24 ชั่วโมง เคาน์เตอร์ที่นาริตะส่วนใหญ่ปิด 21:00 น. และหน้าข้อมูลไม่ระบุเวลาเปิดของตู้ ถ้าติดตั้ง eSIM ก่อนเดินทางก็ไม่ต้องกังวลเรื่องนี้
          </p>

          <h2 className={styles.sectionTitle}>ถ้าโทรศัพท์ไม่รองรับ eSIMล่ะ?</h2>
          <p className={styles.bodyText}>
            ควรซื้อซิมการ์ดหรือเช่าเราเตอร์ โดยการสั่งจองล่วงหน้าช่วยให้มั่นใจได้มากกว่าการไปลุ้นว่าเคาน์เตอร์จะยังเปิดให้บริการอยู่หรือไม่{" "}
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>
              Sakura Mobile
            </a>{" "}
            ให้รับที่สนามบินได้ที่เคาน์เตอร์ในนาริตะ ฮาเนดะ คันไซ และฟุกุโอกะ และที่ไปรษณีย์ในนิวชิโตเสะและชูบุเซ็นแทรร์ ถ้าหลายคนต้องใช้อินเทอร์เน็ตมือถือ การเช่าพ็อกเก็ตไวไฟอาจถูกกว่าโดยรวม เคาน์เตอร์รับในสนามบินและราคารายวันอยู่ใน{" "}
            <Link href="/th/guides/esim/best-pocket-wifi-japan" style={linkStyle}>เช่าพ็อกเก็ตไวไฟในญี่ปุ่น</Link>{" "}
            และดูข้อมูลเปรียบเทียบเพื่อเลือกระหว่างซิมการ์ดกับ eSIM ได้ที่{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>ซิมการ์ด vs eSIM ในญี่ปุ่น (ภาษาอังกฤษ)</Link>
          </p>
          <p className={styles.bodyText}>
            ซิมแบบอินเทอร์เน็ตอย่างเดียวไม่มีเบอร์โทร ดูข้อมูล eSIM ที่รองรับการโทรและมีจำหน่ายที่เคาน์เตอร์สนามบินได้ในคู่มือ{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" style={linkStyle}>
              เบอร์โทรญี่ปุ่นสำหรับชาวต่างชาติ (ภาษาอังกฤษ)
            </Link>{" "}
            หากเดินทางมาศึกษาต่อในญี่ปุ่น สามารถดูข้อมูลเพิ่มเติมได้ในคู่มือ{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" style={linkStyle}>
              ซิมการ์ดญี่ปุ่นสำหรับนักศึกษาต่างชาติ (ภาษาอังกฤษ)
            </Link>{" "}
            ซึ่งอธิบายสิ่งที่จำเป็นสำหรับการสมัครแพ็กเกจรายเดือน หลังจากลงทะเบียนที่อยู่ในบัตรประจำตัวผู้พำนัก (Residence Card) แล้ว
          </p>
        </section>

        <FaqList items={faqItems} />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>ไม่ต้องเสียเวลาไปที่เคาน์เตอร์ในสนามบิน</h2>
            <p className={styles.ctaBannerDesc}>
              ติดตั้ง eSIM ญี่ปุ่นที่บ้าน แล้วใช้งานได้ทันทีเมื่อเดินทางถึง เริ่มที่ {ESIM_FROM}
            </p>
            <div className={styles.pickCtaRow}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                ดู eSIM ของ Simbye →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
