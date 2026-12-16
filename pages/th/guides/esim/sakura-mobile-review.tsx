import JwCouponNote from "../../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import KlookLink from "../../../../components/KlookLink";
import { EsimCtaTop } from "../../../../components/EsimCta";
import EsimVerdictBox from "../../../../components/EsimVerdictBox";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
import blocks from "../../../../styles/EsimBuyBlocks.module.css";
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
  type RelatedItem,
} from "../../../../components/IntlChrome";
import {
  cheapestAtLeastGb,
  cheapestCovering,
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  type EsimPlan,
} from "../../../../lib/esim-prices";
import { esimLink } from "../../../../lib/esim-specs";
import { ESIM_PLACEMENT, pageTag } from "../../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../../lib/simbye";
import { klookEsim } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import { verdictPrices } from "../../../../lib/esim-verdict";
import { esimProductJsonLd } from "../../../../lib/esim-picks";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { JW_ESIM_PLANS_URL, JW_ESIM_RECHECKED, JW_ESIM_SRC, JW_REL, jwEsim5g } from "../../../../lib/japan-wireless";

/**
 * Thai edition of /guides/esim/sakura-mobile-review (task jtk-20261211-TR01). Mirrors the
 * English page section for section — the four opening answers, the plan table, the five
 * comparison tables, the five-step setup, pros and cons, the Klook / Simbye / Airalo comparison,
 * the verdict and the five FAQ — with the same yen figures, the same Sakura Mobile links and the
 * same check dates (PLANS_CHECKED, TRUSTPILOT_CHECKED, ...). USD figures come from
 * data/esim-prices.json exactly as on the English page. Nothing here the English page does not say.
 *
 * Title: "รีวิว Sakura Mobile". Google TH results on 11 Dec 2026 write the brand in Latin
 * (japan-travel-kit th best-esim-japan, cybernews, tokyocheapo) and the category as "eSIM ญี่ปุ่น".
 */

const ROUTE = "/th/guides/esim/sakura-mobile-review";
const LOCALE = "th" as const;

// The English page's check dates, as ISO, shown in Thai.
const OFFICIAL_CHECKED = dateLabel("2026-10-25", LOCALE);
const YEN_PRICES_CHECKED = dateLabel("2026-11-09", LOCALE);
const TRUSTPILOT_CHECKED = dateLabel("2026-11-11", LOCALE);
const CTR_CHECKED = dateLabel("2026-11-27", LOCALE);
const CTR_CHECKED_ISO = "2026-11-27";
const PLANS_CHECKED = dateLabel("2026-11-18", LOCALE);
const PLANS_CHECKED_ISO = "2026-11-18";
const OPENING_CHECKED = dateLabel("2026-12-04", LOCALE);
const OPENING_CHECKED_ISO = "2026-12-12";
const VERDICT_CHECKED = dateLabel("2026-11-27", LOCALE);
const HOTSPOT_CHECKED_ISO = "2026-11-11";
// Task jtk-20261212-R01: the same figures as the English page, re-read on sakuramobile.jp on this
// date (7 / 14 days tax included, hotspot allowances, midnight reset, /about-us/ company facts).
const R01_CHECKED_ISO = "2026-12-12";
const SAKURA_7 = { cap: "¥4,620", unlimited: "¥5,775", voice: "¥10,340" };
const SAKURA_14 = { cap: "¥6,930", unlimited: "¥9,240", voice: "¥14,575" };
const JW_7 = jwEsim5g(7);
const JW_14 = jwEsim5g(14);
const yen = (n: number | undefined) => (n ? `¥${n.toLocaleString("en-US")}` : "—");

const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
const TRUSTPILOT_URL = "https://www.trustpilot.com/review/sakuramobile.jp";
const SAKURA_AFFILIATE = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_MONTHLY_PRICE_URL = "https://www.sakuramobile.jp/monthly/price/";
const SAKURA_SIM_URL = "https://www.sakuramobile.jp/travel/sim/";
const SAKURA_WIFI_URL = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_VOICE_URL = "https://www.sakuramobile.jp/monthly/voice/";
const SAKURA_ABOUT_URL = "https://www.sakuramobile.jp/about-us/";
const SIM_CARD_FROM = "¥3,850";

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_NAME = "Klook eSIM ญี่ปุ่น";
const KLOOK_PRICE_UNKNOWN = "ดูราคาใน Klook";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "ยังไม่ได้ตรวจสอบ";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_CHECKED = dateLabel(isoOfEnDate(klookEsim.checkedAt), LOCALE);
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

/** "Unlimited / 7 days" -> "ไม่จำกัด / 7 วัน". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "ไม่จำกัด").replace(/(\d+) days?$/, "$1 วัน");
}
const label = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} (${planName(p.name)})` : "—");
const fromLabel = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} / ${planName(p.name)}` : "—");
/** "SoftBank (+2 others)" -> "SoftBank และอีก 2 เครือข่าย". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, " และอีก $1 เครือข่าย");

const SIMBYE_FROM = fromLabel(cheapestPlan("simbye"));
const FROM = fromLabel(cheapestPlan("sakura"));
const AIRALO_FROM = fromLabel(cheapestPlan("airalo"));
// Simbye "Unlimited" (2 GB a day at full speed, then 1 Mbps); Simbye sells 15 days, not 14.
const simbyeUnl7 = plansFor("simbye").find((p) => p.unlimited && p.days === 7) ?? null;
const simbyeUnl14 = cheapestCovering("simbye", 14, simbyeUnl7 ?? undefined);
const simbyeLabel = (p: EsimPlan | null) =>
  p ? `${formatUsd(p.priceUsd)}${p.days !== 7 && p.days !== 14 ? ` (${p.days} วัน)` : ""}` : "—";

const sakuraPlans = plansFor("sakura");
function usdFor(days: number, unlimited: boolean): string {
  const plan = sakuraPlans.find((p) => p.days === days && p.unlimited === unlimited);
  return plan ? formatUsd(plan.priceUsd) : "—";
}

const productRows = [
  { product: "eSIM สำหรับนักท่องเที่ยว วันละ 3 GB (docomo)", length: "1–90 วัน", data: "วันละ 3 GB จากนั้นความเร็ว 200 kbps", price: "7 วัน ¥4,620, 30 วัน ¥9,900", calls: "ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น" },
  { product: "eSIM สำหรับนักท่องเที่ยว ไม่จำกัด (au)", length: "1–31 วัน", data: "ใช้บนมือถือเครื่องนั้นได้ไม่จำกัด", price: "7 วัน ¥5,775, 30 วัน ¥14,575", calls: "ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น" },
  { product: "eSIM สำหรับนักท่องเที่ยวแบบ Voice + Data (au)", length: "สูงสุด 90 วัน", data: "วันละ 3 GB", price: "ดูตารางราคาอย่างเป็นทางการ", calls: "มี เบอร์ญี่ปุ่น โทรในประเทศได้สูงสุด 480 นาที ต้องไปยืนยันตัวตนด้วยตนเอง" },
  { product: "ซิมการ์ดท่องเที่ยว", length: "4–93 วัน", data: "วันละ 3 GB หรือไม่จำกัด", price: "เริ่ม ¥3,850", calls: "ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น" },
  { product: "เช่า Pocket WiFi ท่องเที่ยว", length: "คิดรายวัน", data: "WiFi ที่อุปกรณ์ทุกเครื่องใช้ร่วมกันได้", price: "เริ่มวันละ ¥329", calls: "ไม่มี" },
  { product: "ซิม / eSIM รายเดือนแบบ Voice + Data (docomo)", length: "รายเดือน", data: "เดือนละ 5–100 GB", price: "เดือนละ ¥3,278–¥12,078 + ค่าเปิดใช้ ¥5,500", calls: "มี เบอร์ 070/080/090 ค่าโทร 16.5 เยนต่อ 30 วินาที" },
  { product: "ซิม / eSIM รายเดือนแบบอินเทอร์เน็ตอย่างเดียว (docomo)", length: "รายเดือน", data: "เดือนละ 5–100 GB", price: "เดือนละ ¥2,728–¥11,528 + ค่าเปิดใช้ ¥5,500", calls: "ไม่มี" },
  { product: "Pocket WiFi รายเดือน (SoftBank)", length: "รายเดือน", data: "100 GB หรือ 200 GB", price: "เดือนละ ¥5,478 หรือ ¥7,128 + ค่าเปิดใช้ ¥5,500", calls: "ไม่มี" },
  { product: "WiFi บ้าน / ไฟเบอร์", length: "ไม่มีสัญญารายปี", data: "ไม่จำกัด", price: "เดือนละ ¥7,678 (WiFi บ้าน, ไฟเบอร์ 1 Gbps), ¥10,428 (10 Gbps)", calls: "ไม่มี" },
];

const orderRows = [
  {
    product: "eSIM สำหรับนักท่องเที่ยว (อินเทอร์เน็ต)",
    order: "สั่งซื้อออนไลน์ได้ทุกเมื่อก่อนเดินทาง",
    receive: "ได้อีเมลพร้อมลิงก์ไปยังหน้า eSIM ของคุณ แล้วสร้าง QR Code ที่หน้านั้น ไม่ต้องไปรับ",
    starts: "วันละ 3 GB: วันที่ติดตั้ง ไม่จำกัด: วันที่มือถือเชื่อมต่อเครือข่ายในญี่ปุ่น",
  },
  {
    product: "eSIM สำหรับนักท่องเที่ยวแบบ Voice + Data",
    order: "สั่งซื้อออนไลน์",
    receive: "ไปรับด้วยตัวเองที่เคาน์เตอร์เพื่อยืนยันตัวตน ไม่ส่ง eSIM ทางอีเมล",
    starts: "วันที่สร้าง QR Code หลังยืนยันตัวตน",
  },
  {
    product: "ซิมการ์ดท่องเที่ยว",
    order: "สั่งอย่างน้อย 3 วันก่อนวันรับ",
    receive: "เคาน์เตอร์สนามบินนาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ สำนักงานชินจูกุ โรงแรม ที่ทำการไปรษณีย์ หรือที่อยู่อาศัย",
    starts: "ใส่ซิมแล้วตั้งค่า APN ไม่ต้องคืน ทิ้งซิมได้หลังใช้งาน",
  },
  {
    product: "เช่า Pocket WiFi",
    order: "สั่งซื้อออนไลน์",
    receive: "สนามบินนาริตะ ฮาเนดะ คันไซ ฟุกุโอกะ หรือนิวชิโตเสะ ที่ทำการไปรษณีย์ หรือที่พัก",
    starts: "ส่งคืนโดยใช้ซองที่ชำระค่าไปรษณีย์ไว้ล่วงหน้าแล้ว หย่อนตู้ไปรษณีย์ของ Japan Post ตู้ไหนก็ได้",
  },
  {
    product: "ซิม / eSIM รายเดือน",
    order: "สมัครออนไลน์เป็นภาษาอังกฤษ ไม่ต้องมีบัญชีธนาคารญี่ปุ่น",
    receive: "ถ้ามีบัตรประจำตัวผู้พำนักหรือบัตรมายนัมเบอร์ (My Number Card): ยืนยันตัวตนออนไลน์ แล้วได้ QR ของ eSIM ทางอีเมลหรือซิมทางไปรษณีย์ ถ้ามีแค่พาสปอร์ต: ไปรับที่เคาน์เตอร์สนามบินหรือสำนักงานชินจูกุ",
    starts: "รายเดือน ไม่มีสัญญาผูกมัด",
  },
];

const priceRows = [
  { days: 3, capJpy: "¥2,750", unlimitedJpy: "¥3,245" },
  { days: 5, capJpy: "¥3,850", unlimitedJpy: "¥4,565" },
  { days: 7, capJpy: "¥4,620", unlimitedJpy: "¥5,775" },
  { days: 10, capJpy: "¥5,610", unlimitedJpy: "¥7,370" },
  { days: 15, capJpy: "¥7,165", unlimitedJpy: "¥9,680" },
  { days: 30, capJpy: "¥9,900", unlimitedJpy: "¥14,575" },
];

const planDiffRows = [
  { feature: "ราคา 7 / 14 วัน (รวมภาษี)", unlimited: `${SAKURA_7.unlimited} / ${SAKURA_14.unlimited}`, cap: `${SAKURA_7.cap} / ${SAKURA_14.cap}` },
  { feature: "เครือข่าย", unlimited: "5G ของ au (KDDI)", cap: "5G ของ docomo" },
  { feature: "อินเทอร์เน็ตความเร็วสูง", unlimited: "ใช้บนมือถือเครื่องนั้นได้ไม่จำกัด ไม่มีโควตารายวัน", cap: "สูงสุดวันละ 3 GB" },
  {
    feature: "หลังใช้ครบโควตารายวัน",
    unlimited: "ไม่มีข้อจำกัดด้านปริมาณอินเทอร์เน็ตต่อวัน",
    cap: "ไม่ถูกตัด แต่ความเร็วลดเหลือ 200 kbps บน eSIM หรือ 1 Mbps บนซิมการ์ด",
  },
  {
    feature: "รีเซ็ตเมื่อไร",
    unlimited: "—",
    cap: "ทุกวันตอนเที่ยงคืนตามเวลาญี่ปุ่น",
  },
  {
    feature: "ฮอตสปอต / แชร์อินเทอร์เน็ต",
    unlimited: "แชร์อินเทอร์เน็ตได้ โดยมีโควตารวมตลอดระยะเวลาใช้งาน: แพ็กเกจ 1–3 วัน 2 GB, 7 วัน 6 GB, 14 วัน 13 GB, 27–31 วัน 30 GB",
    cap: "ใช้ได้ ไม่ได้ระบุโควตาฮอตสปอตแยก",
  },
  { feature: "แพ็กเกจยาวที่สุด", unlimited: "31 วัน", cap: "90 วัน" },
  {
    feature: "เบอร์โทรญี่ปุ่น",
    unlimited: "ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น",
    cap: "แพ็กเกจนี้ใช้อินเทอร์เน็ตอย่างเดียว eSIM แบบ Voice + Data ที่แยกขายต่างหากมีเบอร์ให้",
  },
  {
    feature: "ติดตั้งได้เมื่อไร",
    unlimited: "ก่อนเดินทาง ติดตั้งที่ประเทศไทยได้",
    cap: "เฉพาะวันที่ต้องการเริ่มใช้",
  },
  {
    feature: "เริ่มนับวันใช้งานเมื่อไร",
    unlimited: "เมื่อเดินทางถึงญี่ปุ่น",
    cap: "เมื่อติดตั้ง eSIM",
  },
];

const simVsEsimRows = [
  { feature: "วิธีรับ", esim: "QR Code ที่ออกให้คุณ ไม่มีการจัดส่ง", sim: "รับหรือจัดส่งภายในญี่ปุ่น" },
  { feature: "ระยะเวลาใช้งาน", esim: "1 ถึง 90 วัน", sim: "4, 7, 10, 12, 15, 21, 31, 46, 62 และ 93 วัน" },
  { feature: "เครือข่าย", esim: "au (ไม่จำกัด) หรือ docomo (วันละ 3 GB)", sim: "au (ไม่จำกัด) หรือ docomo (วันละ 3 GB)" },
  { feature: "ความเร็วหลังใช้ครบ 3 GB ในวันนั้น", esim: "200 kbps", sim: "1 Mbps" },
  { feature: "เบอร์โทรญี่ปุ่น", esim: "ใช้อินเทอร์เน็ตอย่างเดียว eSIM แบบ Voice + Data เป็นอีกสินค้าหนึ่ง", sim: "ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น" },
  {
    feature: "เงื่อนไขเครื่อง",
    esim: "ไม่ติดล็อกเครือข่ายและรองรับ eSIM iPhone และ Apple Watch รุ่นที่จำหน่ายในจีน ฮ่องกง และมาเก๊าใช้ไม่ได้",
    sim: "ไม่ติดล็อกเครือข่าย",
  },
  { feature: "ระยะเวลาเตรียมการ", esim: "ไม่ต้องสั่งล่วงหน้า รับได้ทันทีโดยไม่ต้องจัดส่งทางไปรษณีย์", sim: "สั่งอย่างน้อย 3 วันก่อนวันรับ" },
  { feature: "การคืนอุปกรณ์", esim: "ไม่ต้องคืนอุปกรณ์", sim: "ไม่ต้องคืน" },
];

const pickupRows = [
  { where: "เคาน์เตอร์สนามบิน", detail: "สนามบินนานาชาตินาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ (เคาน์เตอร์ของ Sakura Mobile เองที่คันไซและฟุกุโอกะ เคาน์เตอร์พันธมิตรที่นาริตะและฮาเนดะ)", note: "วิธีที่นิยมที่สุด เดินทางถึงแล้วรับเลย ใช้อินเทอร์เน็ตได้ก่อนขึ้นรถไฟ" },
  { where: "สำนักงานชินจูกุของ Sakura Mobile", detail: "นิชิชินจูกุ โตเกียว (มีเคาน์เตอร์พันธมิตรที่ฟุสซะ (โยโกตะ) อิวาคุนิ และซาเซโบะด้วย)", note: "เหมาะถ้าพักโรงแรมใจกลางโตเกียว หรือต้องไปยืนยันตัวตนด้วยตนเองสำหรับ Voice + Data" },
  { where: "โรงแรม", detail: "Sakura Mobile ส่งไปโรงแรมไหนในญี่ปุ่นก็ได้", note: "รับตอนเช็กอิน เหมาะถ้าเดินทางถึงดึกหรือลงสนามบินที่ไม่มีเคาน์เตอร์" },
  { where: "ที่ทำการไปรษณีย์ใกล้ที่พัก", detail: "จัดส่งไปยังที่ทำการไปรษณีย์ได้ทั่วประเทศ", note: "Sakura Mobile แนะนำวิธีนี้สำหรับที่พัก Airbnb ที่รับพัสดุยาก" },
  { where: "ที่อยู่อาศัย", detail: "รับได้ทั่วญี่ปุ่น รวมถึงที่อยู่อาศัย", note: "สำหรับพักกับเพื่อน ครอบครัว หรือห้องเช่าระยะยาว" },
];

const pros = [
  "เว็บไซต์ ขั้นตอนชำระเงิน และศูนย์บริการช่วยเหลือลูกค้าเป็นภาษาอังกฤษ",
  "eSIM ซิมการ์ด หรือ Pocket WiFi สามทางเลือกจากบริษัทเดียว",
  "5G ไม่จำกัดบน au หรือวันละ 3 GB บน docomo",
  "มีทางเลือกเบอร์โทรญี่ปุ่นผ่าน eSIM แบบ Voice + Data",
  "รับที่นาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ หรือให้ส่งไปโรงแรม",
];

const cons = [
  "แพงกว่า eSIM สำหรับนักท่องเที่ยวแบบอินเทอร์เน็ตอย่างเดียวหลายเท่า",
  "แพ็กเกจ eSIM และซิมการ์ดหลักไม่มีเบอร์โทร",
  "Voice + Data ต้องไปยืนยันตัวตนด้วยตนเองหลังเดินทางถึง",
  "iPhone รุ่นที่จำหน่ายในจีน ฮ่องกง และมาเก๊าใช้ eSIM ไม่ได้เลย",
  "ฮอตสปอตของแพ็กเกจไม่จำกัดมีโควตาตลอดทริป ต่างจากการใช้บนมือถือเครื่องนั้น",
];

const whoFor = [
  {
    title: "นักเดินทางที่อยู่ยาว",
    desc: "eSIM มีระยะเวลาใช้งานสูงสุด 90 วัน และซิมการ์ดถึง 93 วัน เลือกเป็นรายวัน ทริป 6 สัปดาห์จึงซื้อครั้งเดียวได้ ไม่ต้องต่อแพ็กเกจสั้นหลายรอบ",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "นักเดินทางที่ต้องการเบอร์ญี่ปุ่น",
    desc: "eSIM สำหรับนักท่องเที่ยวญี่ปุ่นแทบทั้งหมดใช้อินเทอร์เน็ตอย่างเดียว eSIM แบบ Voice + Data ของ Sakura Mobile เป็นข้อยกเว้น ได้เบอร์ญี่ปุ่น SMS และโทรในประเทศ โดยต้องไปยืนยันตัวตนด้วยตนเองเมื่อเดินทางถึงญี่ปุ่น",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "นักเดินทางที่ไปพื้นที่นอกเมืองใหญ่และชนบท",
    desc: "docomo มีพื้นที่ให้บริการในชนบทกว้างที่สุดในบรรดาผู้ให้บริการญี่ปุ่น และแพ็กเกจวันละ 3 GB ใช้เครือข่ายนี้ ถ้าจะไปโทโฮคุ ชิโกกุ หรือพื้นที่ชนบทในคิวชู ให้เลือกแพ็กเกจนี้ ส่วนแพ็กเกจไม่จำกัดใช้เครือข่าย au",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "คนที่มือถือใช้ eSIM ไม่ได้",
    desc: "เครื่องที่ติดล็อกเครือข่าย มือถือรุ่นเก่า หรือ iPhone รุ่นที่จำหน่ายในจีน ฮ่องกง หรือมาเก๊า ใช้ eSIM สำหรับนักท่องเที่ยวส่วนใหญ่ไม่ได้ Sakura Mobile ยังมีซิมการ์ดและการเช่า Pocket WiFi ให้ใช้แทน",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

const setupSteps = [
  {
    title: "ปิด eSIM และซิมอื่นทั้งหมดในมือถือ",
    desc: "คู่มือการตั้งค่าของ Sakura Mobile เริ่มด้วยขั้นตอนนี้ ปิด eSIM หรือซิมการ์ดอื่นทั้งหมดที่ไม่ใช่ของ Sakura Mobile ก่อนเริ่ม เพื่อป้องกันการติดตั้งผิดซิม",
  },
  {
    title: "เชื่อมต่อ WiFi ที่เสถียร",
    desc: "โปรไฟล์ดาวน์โหลดผ่านอินเทอร์เน็ต จึงต้องใช้การเชื่อมต่อที่ไม่หลุดกลางคัน ใช้ WiFi ของโรงแรมหรือที่บ้าน แทนการใช้ WiFi ที่สนามบินซึ่งหลุดเมื่อเดินออกนอกพื้นที่ให้บริการ",
  },
  {
    title: "สร้าง QR Code แล้วสแกนหรือแตะค้างไว้",
    desc: "Sakura Mobile ออก eSIM เป็น QR Code เปิดโค้ดขึ้นมาแล้วสแกนด้วยมือถือที่ต้องการติดตั้ง หรือแตะค้างไว้ที่โค้ดถ้าโค้ดอยู่บนหน้าจอเครื่องนั้นอยู่แล้ว คู่มือไม่มีขั้นตอนกรอก SM-DP+ เอง",
  },
  {
    title: "บน Android ให้ตั้งค่า APN ให้เสร็จ",
    desc: "ผู้ใช้ Android มีอีกหนึ่งขั้นตอนที่ผู้ใช้ iPhone ไม่ต้องทำ: ชื่อ sakuramobile, APN vmobile.jp, ชื่อผู้ใช้ sakura@sakuramobile.jp, รหัสผ่าน sakura, ประเภทการยืนยันตัวตน PAP or CHAP ทั้งหมดเป็นตัวพิมพ์เล็ก",
  },
  {
    title: "ติดตั้งให้ตรงจังหวะของแพ็กเกจ",
    desc: "แพ็กเกจไม่จำกัดติดตั้งได้ก่อนเดินทาง ระยะเวลาใช้งานเริ่มเมื่อเดินทางถึงญี่ปุ่น แพ็กเกจวันละ 3 GB เริ่มนับทันทีที่ติดตั้ง จึงควรติดตั้งเมื่อเดินทางถึงแล้วเท่านั้น ส่วน Voice + Data เปิดใช้งานก่อนเดินทางถึงไม่ได้เลย",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Sakura Mobile เชื่อถือได้ไหม?",
    a: `เชื่อถือได้ Sakura Mobile ดำเนินการโดย Og inc. ที่อาคาร Zenken Plaza II เลขที่ 1-3-13 นิชิชินจูกุ เขตชินจูกุ โตเกียว และระบุว่าให้บริการลูกค้ามากกว่า 500,000 รายตั้งแต่ปี 2014 สมัครและรับบริการช่วยเหลือลูกค้าเป็นภาษาอังกฤษได้ มีแพ็กเกจบน docomo และ au มีเคาน์เตอร์ของบริษัทเองที่สนามบินคันไซและฟุกุโอกะ และเคาน์เตอร์พันธมิตรที่นาริตะและฮาเนดะ (sakuramobile.jp/about-us ตรวจสอบเมื่อ ${R01_CHECKED_ISO}) บน Trustpilot มี TrustScore 4.8 จาก 1,586 รีวิว ตรวจสอบเมื่อ ${TRUSTPILOT_CHECKED} สำหรับทริป 1–2 สัปดาห์ที่ใช้อินเทอร์เน็ตอย่างเดียว ตัวเลือกนี้ไม่ใช่ตัวเลือกราคาถูก eSIM สำหรับนักท่องเที่ยว 7 วันราคา ${SAKURA_7.cap} (วันละ 3 GB) หรือ ${SAKURA_7.unlimited} (ไม่จำกัด) รวมภาษีแล้ว`,
  },
  {
    q: "Sakura Mobile วันละ 3GB หรือไม่จำกัด ควรเลือกแบบไหน?",
    a: `เลือกแบบไม่จำกัดถ้าใช้อินเทอร์เน็ตเยอะ ใช้ 5G ของ au (KDDI) ไม่มีโควตารายวัน ราคา ${SAKURA_7.unlimited} สำหรับ 7 วัน หรือ ${SAKURA_14.unlimited} สำหรับ 14 วัน (รวมภาษี) มีแพ็กเกจให้เลือกตั้งแต่ 1–31 วัน และจำกัดเฉพาะการใช้ฮอตสปอต (แพ็กเกจ 7 วัน 6 GB, 14 วัน 13 GB) เลือกวันละ 3 GB ถ้าอยู่นานกว่าหรือไปพื้นที่นอกเมืองใหญ่ ใช้ docomo ราคา ${SAKURA_7.cap} หรือ ${SAKURA_14.cap} มีระยะเวลาใช้งานสูงสุด 90 วัน และเมื่อใช้ครบ 3 GB ในแต่ละวัน ความเร็วจะลดลงเหลือ 200 kbps จนถึงเที่ยงคืนตามเวลาญี่ปุ่น ตรวจสอบจาก sakuramobile.jp/travel/esim/ เมื่อ ${R01_CHECKED_ISO}`,
  },
  {
    q: "Sakura Mobile กับ Japan Wireless แบบไหนดีกว่าสำหรับอินเทอร์เน็ตไม่จำกัด?",
    a: `ทริปสั้น Japan Wireless ถูกกว่า eSIM 5G Unlimited บน KDDI ราคา ${yen(JW_7?.yen)} สำหรับ 7 วัน และ ${yen(JW_14?.yen)} สำหรับ 14 วัน เทียบกับแบบไม่จำกัดของ Sakura Mobile ที่ ${SAKURA_7.unlimited} และ ${SAKURA_14.unlimited} และทั้งสองเจ้าไม่มีโควตาอินเทอร์เน็ตรายวัน Sakura Mobile เหมาะกว่าถ้าอยู่เกินหนึ่งเดือน (แพ็กเกจวันละ 3 GB มีระยะเวลาใช้งานสูงสุด 90 วัน) ต้องการซิมการ์ด หรือต้องการเบอร์ญี่ปุ่นผ่าน eSIM แบบ Voice + Data Japan Wireless ตรวจสอบเมื่อ ${JW_ESIM_RECHECKED} Sakura Mobile ตรวจสอบเมื่อ ${R01_CHECKED_ISO}`,
  },
  {
    q: "eSIM ของ Sakura Mobile มีเบอร์โทรญี่ปุ่นไหม?",
    a: `eSIM แบบอินเทอร์เน็ตไม่มี ทั้งแบบวันละ 3 GB และแบบไม่จำกัดใช้อินเทอร์เน็ตอย่างเดียว eSIM แบบ Voice + Data วันละ 3 GB (au) เพิ่มเบอร์ญี่ปุ่น SMS และโทรในประเทศได้สูงสุด 120 นาทีสำหรับแพ็กเกจ 1–10 วัน (480 นาทีสำหรับ 61–90 วัน) ราคา ${SAKURA_7.voice} สำหรับ 7 วัน หรือ ${SAKURA_14.voice} สำหรับ 14 วัน รวมภาษี แต่ต้องไปยืนยันตัวตนด้วยตนเองที่เคาน์เตอร์สนามบินหรือสำนักงานชินจูกุก่อนเริ่มใช้ ผู้พักอาศัยได้เบอร์ 070/080/090 จากซิมหรือ eSIM รายเดือนแบบ Voice + Data ตรวจสอบจาก sakuramobile.jp เมื่อ ${R01_CHECKED_ISO}`,
  },
  {
    q: "รับซิมการ์ด Sakura Mobile ได้ที่ไหน?",
    a: `ที่สนามบินนานาชาตินาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ ที่สำนักงานชินจูกุของ Sakura Mobile ที่โรงแรม ที่ทำการไปรษณีย์ใกล้ที่พัก หรือที่อยู่อาศัย สั่งอย่างน้อย 3 วันก่อนวันรับ และไม่ต้องคืนซิมการ์ด ส่วน eSIM แบบอินเทอร์เน็ตไม่ต้องไปรับ ได้รับทางอีเมล ตรวจสอบจาก sakuramobile.jp/travel/sim/ เมื่อ ${R01_CHECKED_ISO}`,
  },
];

const related: RelatedItem[] = [
  { href: "/guides/esim/japan-phone-number-for-foreigners", title: "เบอร์โทรญี่ปุ่นสำหรับชาวต่างชาติ: แพ็กเกจ 070/080/090 (ภาษาอังกฤษ)" },
  { href: "/guides/esim/japan-sim-card-for-students", title: "ซิมการ์ดญี่ปุ่นสำหรับนักเรียน: แพ็กเกจและบัตรประจำตัวผู้พำนัก (ภาษาอังกฤษ)" },
  { href: "/guides/esim/japan-sim-card-working-holiday", title: "ซิมการ์ดญี่ปุ่นสำหรับเวิร์กกิ้งฮอลิเดย์: แพ็กเกจและข้อกำหนด (ภาษาอังกฤษ)" },
  { href: "/guides/esim/japan-home-internet-for-foreigners", title: "อินเทอร์เน็ตบ้านในญี่ปุ่นสำหรับชาวต่างชาติ: ราคาและการติดตั้ง (ภาษาอังกฤษ)" },
  { href: "/guides/esim/japan-sim-card-long-term-stay", title: "ซิมการ์ดญี่ปุ่นสำหรับอยู่ระยะยาว: แพ็กเกจ 90 วันขึ้นไป (ภาษาอังกฤษ)" },
  { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น 2026: เทียบแพ็กเกจ และ eSIM ญี่ปุ่นของ Klook" },
  { href: "/guides/esim/airalo-japan-review", title: "รีวิว Airalo ญี่ปุ่น 2026: คุ้มไหม? (ภาษาอังกฤษ)" },
  { href: "/guides/esim/japan-sim-card-vs-esim-2026", title: "ซิมการ์ดญี่ปุ่น vs eSIM 2026: ควรซื้อแบบไหน? (ภาษาอังกฤษ)" },
  { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "Pocket WiFi vs eSIM สำหรับญี่ปุ่น (2026): แบบไหนดีกว่า? (ภาษาอังกฤษ)" },
  { href: "/guides/esim/esim-go-japan-review", title: "รีวิว eSIM Go ญี่ปุ่น 2026: eSIM ราคาประหยัดที่ดีที่สุด? (ภาษาอังกฤษ)" },
];

const TITLE = "รีวิว Sakura Mobile 2026: ราคา eSIM และซิมการ์ดญี่ปุ่น เชื่อถือได้ไหม";
const H1 = "รีวิว Sakura Mobile 2026: ราคา eSIM และซิมการ์ด เชื่อถือได้ไหม";
const DESC = `รีวิว Sakura Mobile: eSIM สำหรับนักท่องเที่ยวญี่ปุ่นเริ่ม ${verdictPrices.sakuraTravelFrom} 7 วัน ${verdictPrices.sakuraTravel7Days3Gb} (วันละ 3 GB) หรือไม่จำกัด ${verdictPrices.sakuraTravel7DaysUnlimited} ซิมการ์ดเริ่ม ${SIM_CARD_FROM} บริษัทในโตเกียวตั้งแต่ปี 2014`;

const trail: Crumb[] = [...TRAIL_BASE.th, { href: "/th/guides/esim/best-esim-japan", label: "eSIM ญี่ปุ่น" }, { label: "รีวิว Sakura Mobile" }];

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's EsimBrandCompare, in Thai: Sakura's cheapest plan per trip against Simbye's. */
function BrandCompare() {
  const tag = pageTag(useRouter().pathname);
  const placement = ESIM_PLACEMENT.brandCompare;
  const rows: { trip: string; plan: EsimPlan; simbye: EsimPlan | null }[] = [];
  const add = (trip: string, days: number, plan: EsimPlan | null) => {
    if (plan) rows.push({ trip, plan, simbye: cheapestCovering("simbye", days, plan) });
  };
  for (const days of [3, 7, 15, 30]) add(`${days} วัน`, days, cheapestCovering("sakura", days));
  if (!rows.every((r) => r.plan.unlimited)) add("7 วัน ไม่จำกัด", 7, cheapestUnlimited("sakura", 7));
  return (
    <section className={blocks.block} data-placement={placement}>
      <h2 className={blocks.heading}>Sakura Mobile vs Simbye vs Klook eSIM: เทียบทริปเดียวกัน</h2>
      <p className={blocks.intro}>
        แต่ละแถวคือแพ็กเกจที่ถูกที่สุดของ Sakura Mobile สำหรับทริปนั้น เทียบกับแพ็กเกจ Simbye ที่ถูกที่สุดซึ่งได้จำนวนวันและปริมาณอินเทอร์เน็ตไม่น้อยกว่า
      </p>
      <table className={blocks.table}>
        <thead>
          <tr>
            <th>ทริป</th>
            <th>Sakura Mobile</th>
            <th>Simbye</th>
            <th>Klook eSIM</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ trip, plan, simbye }) => (
            <tr key={trip}>
              <td className={blocks.seller}>{trip}</td>
              <td data-label="Sakura Mobile">
                <strong>{formatUsd(plan.priceUsd)}</strong>
                <span className={blocks.withCode}>{planName(plan.name)}</span>
              </td>
              <td data-label="Simbye">
                {simbye ? (
                  <>
                    <strong>{formatUsd(simbye.priceUsd)}</strong>
                    {simbye.discountedUsd ? ` (ใช้โค้ดแล้ว ${formatUsd(simbye.discountedUsd)})` : ""}
                    <span className={blocks.withCode}>{planName(simbye.name)}</span>
                  </>
                ) : (
                  "—"
                )}
              </td>
              <td data-label="Klook eSIM">{KLOOK_PRICE_UNKNOWN}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={blocks.buttons}>
        <a href={simbyeTrackedUrl(placement, tag)} className={blocks.buy} target="_blank" rel="sponsored nofollow noopener">
          ดู Simbye →
        </a>
        <KlookLink href={KLOOK_ESIM_URL} adPlacement={placement} className={blocks.buySecondary} target="_blank" rel={KLOOK_REL}>
          ดู Klook eSIM →
        </KlookLink>
        <a href={getProvider("sakura").affiliateUrl} className={blocks.buySecondary} target="_blank" rel="sponsored nofollow noopener">
          ดู Sakura Mobile →
        </a>
      </div>
      <p className={blocks.code}>
        โค้ด <strong className={blocks.codeValue}>{SIMBYE_DISCOUNT_CODE}</strong> ลด {SIMBYE_DISCOUNT_PERCENT}% ทุกแพ็กเกจ eSIM ของ
        Simbye เมื่อกดปุ่ม Simbye ระบบจะใส่โค้ดส่วนลดให้โดยอัตโนมัติ
      </p>
      <p className={blocks.note}>
        ราคาเป็นดอลลาร์สหรัฐ ตรวจสอบเมื่อ {pricesCheckedAt} แพ็กเกจไม่จำกัดแต่ละเจ้ามีเงื่อนไขความเร็วสูงต่างกัน
        จึงควรอ่านเงื่อนไขก่อนเทียบแค่ราคา Klook แสดงว่าเริ่ม US$1.05 ก่อนเลือกจำนวนวันและปริมาณอินเทอร์เน็ต
        และไม่ระบุว่าเป็นแพ็กเกจไหน จึงไม่แสดงราคาต่อแพ็กเกจ เป็นลิงก์พันธมิตร
      </p>
    </section>
  );
}

/** The English page's ProviderPlanTable for Sakura Mobile, in Thai. */
function PlanTable() {
  const provider = getProvider("sakura");
  const note = (n?: string | null) =>
    !n
      ? null
      : n.startsWith("3 GB/day")
        ? "ใช้อินเทอร์เน็ตความเร็วสูงได้วันละ 3 GB หลังจากนั้นความเร็วจะลดลง (docomo)"
        : n.startsWith("Unlimited on-device")
          ? "ใช้บนมือถือได้ไม่จำกัด (au/KDDI) ฮอตสปอตมีโควตาตามระยะเวลาแพ็กเกจ"
          : null;
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["แพ็กเกจ", "อินเทอร์เน็ต", "ระยะเวลา", "ราคา", "ราคาต่อ GB"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sakuraPlans.map((plan) => (
                <tr key={plan.id}>
                  <td className={styles.tdProvider}>{planName(plan.name)}</td>
                  <td style={{ fontWeight: 700, color: plan.unlimited ? "var(--accent)" : "var(--sumi)", whiteSpace: "nowrap" }}>
                    {plan.unlimited ? "ไม่จำกัด" : `${plan.gb} GB`}
                    {note(plan.note) && <span className={tools.tdNote}>{note(plan.note)}</span>}
                  </td>
                  <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>{plan.days} วัน</td>
                  <td className={styles.tdPrice}>{formatUsd(plan.priceUsd)}</td>
                  <td className={plan.perGb === null ? tools.tdMuted : undefined} style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {plan.perGb === null ? "—" : `${formatUsd(plan.perGb)}/GB`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
        <span className={tools.liveBadge}><span className={tools.liveDot} /> ตรวจสอบราคาทุกวัน</span>
        <span>
          ราคาดอลลาร์สหรัฐจากเว็บไซต์อย่างเป็นทางการของ {provider.name} ตรวจสอบเมื่อ{" "}
          {provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "ยังไม่ได้ตรวจสอบ"}{" "}
          <Link href="/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>เทียบทุกเจ้า (ภาษาอังกฤษ) →</Link>
        </span>
      </p>
    </div>
  );
}

export default function ThSakuraMobileReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("sakura", ROUTE, "Sakura Mobile Travel eSIM", "eSIM สำหรับนักท่องเที่ยวจากบริษัทญี่ปุ่น มีแพ็กเกจวันละ 3 GB และแบบไม่จำกัด"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.th }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>ตรวจสอบราคา {pricesCheckedAt} อัปเดต {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            eSIM สำหรับนักท่องเที่ยวของ Sakura Mobile ราคาเริ่มต้น {verdictPrices.sakuraTravelFrom} แบบ 7 วันราคา{" "}
            {verdictPrices.sakuraTravel7Days3Gb} สำหรับวันละ 3 GB (docomo) หรือ {verdictPrices.sakuraTravel7DaysUnlimited}{" "}
            สำหรับแบบไม่จำกัด (au) ซิมการ์ดเริ่ม {SIM_CARD_FROM} รวมภาษีแล้ว เป็นบริษัทญี่ปุ่นที่ให้บริการนักท่องเที่ยว ดำเนินการโดย
            Og inc. ในชินจูกุ โตเกียว ให้บริการนักเดินทางตั้งแต่ปี 2014 และมีเคาน์เตอร์รับซิมที่สนามบินนาริตะ ฮาเนดะ คันไซ และฟุกุโอกะ
            (sakuramobile.jp ตรวจสอบล่าสุด: {OPENING_CHECKED_ISO})
          </p>
          <div className={styles.heroBadges}>
            {["ตรวจสอบราคาทุกวัน", "รีวิวอิสระ", "ซิมการ์ดและ eSIM"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.pickCtaRow} style={{ marginBottom: "0.6rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            สมัคร Sakura Mobile →
          </a>
          <a href={esimLink("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            ทริปสั้น: Simbye eSIM →
          </a>
          <KlookLink href={KLOOK_ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            ทริปสั้น: Klook eSIM →
          </KlookLink>
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", margin: "0 0 1.5rem", lineHeight: 1.6 }}>
          กำลังเปรียบเทียบราคาอยู่ใช่ไหม? eSIM ญี่ปุ่นของ Simbye เริ่ม {SIMBYE_FROM} และโค้ด <strong>{SIMBYE_DISCOUNT_CODE}</strong> ลดอีก{" "}
          {SIMBYE_DISCOUNT_PERCENT}% (ตรวจสอบข้อมูลราคาเมื่อวันที่ {pricesCheckedAt}){" "}
          <a href={esimLink("simbye")} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">
            ดูแพ็กเกจญี่ปุ่นของ Simbye →
          </a>{" "}
          ไม่แสดงราคา Klook เพราะเปลี่ยนตามวันที่
        </p>

        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <h2 className={styles.sectionTitle}>Sakura Mobile เชื่อถือได้ไหม?</h2>
          <p className={styles.bodyText}>
            เชื่อถือได้ Sakura Mobile เป็นบริการของบริษัทในโตเกียว ดำเนินการโดย Og inc. ในนิชิชินจูกุ เขตชินจูกุ และระบุว่าให้บริการลูกค้ามากกว่า 500,000 รายตั้งแต่ปี 2014 สิ่งที่ต้องพิจารณาคือราคา ไม่ใช่ความน่าเชื่อถือ สำหรับทริป 1–2 สัปดาห์ที่ใช้อินเทอร์เน็ตอย่างเดียว Sakura Mobile แพงกว่า eSIM แบบอินเทอร์เน็ตอย่างเดียว
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>สรุป</td>
                    <td className={styles.ftEsim}>
                      <strong>เชื่อถือได้: ผู้ให้บริการที่จดทะเบียนในโตเกียว มีสำนักงาน เคาน์เตอร์สนามบิน และบริการช่วยเหลือลูกค้าเป็นภาษาอังกฤษ</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>บริษัทผู้ดำเนินการ</td>
                    <td className={styles.ftSim}>Og inc., Zenken Plaza II 6F, 1-3-13 Nishishinjuku, Shinjuku-ku, Tokyo 160-0023</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>ให้บริการตั้งแต่</td>
                    <td className={styles.ftSim}>ปี 2014 ลูกค้า &ldquo;มากกว่า 500,000 ราย&rdquo; ตามตัวเลขของบริษัทเอง</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>เครือข่าย</td>
                    <td className={styles.ftSim}>docomo และ au (KDDI) สำหรับแพ็กเกจท่องเที่ยว docomo, au และ SoftBank ในสินค้าทั้งหมด</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>บริการช่วยเหลือลูกค้า</td>
                    <td className={styles.ftSim}>สมัคร เปลี่ยนแพ็กเกจ และช่วยเหลือด้านเทคนิคเป็นภาษาอังกฤษ เคาน์เตอร์ของบริษัทเองที่สนามบินคันไซและฟุกุโอกะ เคาน์เตอร์พันธมิตรที่นาริตะและฮาเนดะ และสำนักงานชินจูกุ รองรับบัตรที่ออกในต่างประเทศ</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>รีวิว</td>
                    <td className={styles.ftSim}>
                      Trustpilot TrustScore 4.8 จาก 1,586 รีวิว (<a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>trustpilot.com</a> ตรวจสอบเมื่อ {TRUSTPILOT_CHECKED})
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {R01_CHECKED_ISO} จาก{" "}
            <a href={SAKURA_ABOUT_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/about-us
            </a>
          </p>
          <h2 className={styles.sectionTitle}>eSIM หรือซิมการ์ดของ Sakura Mobile เลือกแบบไหน?</h2>
          <p className={styles.bodyText}>
            เครือข่ายและแพ็กเกจเหมือนกัน (วันละ 3 GB บน docomo หรือไม่จำกัดบน au) ต่างกันที่วิธีรับ eSIM มาในรูปแบบ QR Code ที่ส่งให้ทางอีเมล
            มีแพ็กเกจให้เลือกตั้งแต่ 1–90 วัน ส่วนซิมการ์ดเป็นซิมการ์ดแบบใส่เครื่อง มีแพ็กเกจ 4–93 วันและรับในญี่ปุ่น เลือกซิมการ์ดถ้ามือถือใช้ eSIM ไม่ได้ รวมถึง iPhone รุ่นที่จำหน่ายในจีน
            ฮ่องกง และมาเก๊า เมื่อใช้ครบ 3 GB ในแต่ละวัน ความเร็วของซิมการ์ดจะลดลงเหลือ 1 Mbps ส่วนความเร็วของ eSIM จะลดลงเหลือ 200 kbps
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile ราคาเท่าไร?</h2>
          <p className={styles.bodyText}>
            eSIM สำหรับนักท่องเที่ยวเริ่ม {verdictPrices.sakuraTravelFrom} แบบ 7 วันราคา {verdictPrices.sakuraTravel7Days3Gb} (วันละ 3 GB) หรือ{" "}
            {verdictPrices.sakuraTravel7DaysUnlimited} (ไม่จำกัด) และซิมการ์ดเริ่ม {SIM_CARD_FROM} รวมภาษีแล้ว แพ็กเกจรายเดือนพร้อมเบอร์ญี่ปุ่น
            ราคาเดือนละ {verdictPrices.sakuraMonthly5Gb} บวกค่าเปิดใช้ {verdictPrices.sakuraActivation}
          </p>
          <h2 className={styles.sectionTitle}>รับซิมการ์ด Sakura Mobile ที่สนามบินได้ไหม?</h2>
          <p className={styles.bodyText}>
            ได้ ที่เคาน์เตอร์ในสนามบิน 4 แห่ง ได้แก่ นาริตะ ฮาเนดะ คันไซ และฟุกุโอกะ ถ้าสั่งอย่างน้อย 3 วันก่อนวันรับ ให้ส่งไปโรงแรมหรือที่ทำการไปรษณีย์
            ก็ได้ ส่วน eSIM แบบอินเทอร์เน็ตไม่ต้องไปรับเลย
          </p>
        </section>

        {/* The English page's one-line Sakura lead and sign-up button, then the translated verdict box. */}
        <p className={styles.bodyText}>
          <strong>สรุป Sakura Mobile แบบสั้น ๆ:</strong> eSIM สำหรับนักท่องเที่ยว<strong>เริ่ม {verdictPrices.sakuraTravelFrom}</strong> (7 วัน
          วันละ 3 GB {verdictPrices.sakuraTravel7Days3Gb} หรือไม่จำกัด {verdictPrices.sakuraTravel7DaysUnlimited}) และ
          <strong>แพ็กเกจรายเดือน Voice + Data พร้อมเบอร์ญี่ปุ่นเริ่มเดือนละ {verdictPrices.sakuraMonthly5Gb}</strong> บวกค่าเปิดใช้{" "}
          {verdictPrices.sakuraActivation} รวมภาษีแล้ว (sakuramobile.jp ตรวจสอบเมื่อ {VERDICT_CHECKED}) สมัครบนเว็บไซต์ของ Sakura Mobile
          เอง ถ้าเป็นทริป 1–2 สัปดาห์ที่ใช้อินเทอร์เน็ตอย่างเดียว ซื้อ Klook eSIM ในตารางด้านล่างจะง่ายกว่า
        </p>
        <p style={{ margin: "0 0 1.1rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
            สมัคร Sakura Mobile →
          </a>
        </p>
        <EsimVerdictBox route={ROUTE} locale="th" />

        <p className={styles.bodyText}>
          <strong>eSIM ของ Sakura Mobile มีแพ็กเกจอินเทอร์เน็ตสองแบบ คือวันละ 3 GB บน docomo ราคา {SAKURA_7.cap} สำหรับ 7 วัน ({SAKURA_14.cap} สำหรับ 14 วัน) และแบบไม่จำกัดบน au ราคา {SAKURA_7.unlimited} สำหรับ 7 วัน ({SAKURA_14.unlimited} สำหรับ 14 วัน) รวมภาษีแล้ว</strong> ถ้าต้องการอินเทอร์เน็ตไม่มีโควตารายวันในราคาถูกที่สุดสำหรับทริปสั้น eSIM 5G Unlimited ของ Japan Wireless ราคา {yen(JW_7?.yen)} สำหรับ 7 วัน ส่วนถ้าต้องการเบอร์โทรญี่ปุ่น (eSIM แบบ Voice + Data) ซิมการ์ด หรืออยู่เกินหนึ่งเดือน (วันละ 3 GB มีระยะเวลาใช้งานสูงสุด 90 วัน) ให้เลือก Sakura Mobile (ตรวจสอบจาก sakuramobile.jp เมื่อ {R01_CHECKED_ISO} และ japan-wireless.com เมื่อ {JW_ESIM_RECHECKED})
        </p>
        <p className={styles.bodyText}>
          <strong>Sakura Mobile</strong> เป็นผู้ให้บริการญี่ปุ่นที่ขายทั้งแพ็กเกจท่องเที่ยวระยะสั้น (<strong>eSIM ของ Sakura Mobile</strong>{" "}
          เริ่ม <strong>¥4,620 สำหรับ 7 วัน</strong> หรือซิมการ์ดเริ่ม ¥3,850) และแพ็กเกจรายเดือนสำหรับผู้พักอาศัย โดย
          <strong>ซิมการ์ด Sakura Mobile</strong> หรือ eSIM พร้อมเบอร์ญี่ปุ่น 070/080/090 ราคาเริ่ม<strong>เดือนละ ¥3,278</strong> บน docomo
          บวกค่าเปิดใช้ ¥5,500 (รวมภาษี sakuramobile.jp {PLANS_CHECKED}) เลือกแพ็กเกจรายเดือนถ้าอยู่ 3 เดือนขึ้นไป เช่น เรียนต่อ
          เวิร์กกิ้งฮอลิเดย์ หรือทำงาน และเลือก eSIM สำหรับนักท่องเที่ยวสำหรับไม่กี่สัปดาห์ถึงหนึ่งเดือน ถ้าใช้อินเทอร์เน็ตอย่างเดียว 1–2 สัปดาห์
          eSIM แบบอินเทอร์เน็ตอย่างเดียวอย่าง Simbye หรือ Klook ถูกกว่า
        </p>

        <BrandCompare />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>แพ็กเกจและราคา</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile ขายอะไรบ้าง และแต่ละแพ็กเกจราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            บริการแบ่งเป็นสองกลุ่ม ได้แก่ แพ็กเกจสำหรับนักท่องเที่ยวที่เลือกตามจำนวนวันใช้งาน และแพ็กเกจรายเดือนสำหรับคนที่อาศัยในญี่ปุ่น ซิมหรือ eSIM รายเดือนแบบ
            Voice + Data เริ่ม<strong>เดือนละ ¥3,278</strong> พร้อมเบอร์ญี่ปุ่น ส่วน eSIM สำหรับนักท่องเที่ยวหนึ่งสัปดาห์ราคา <strong>¥4,620</strong>{" "}
            ทุกราคารวมภาษีแล้ว
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ประเภทบริการ</th>
                    <th>ระยะเวลา</th>
                    <th>อินเทอร์เน็ต</th>
                    <th>ราคา (รวมภาษี)</th>
                    <th>เบอร์โทรและการโทร</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>เลือกแบบไหน?</td>
                    <td className={styles.ftEsim} colSpan={4}>
                      <strong>อยู่ญี่ปุ่นหนึ่งเดือนขึ้นไป เลือกซิมหรือ eSIM รายเดือน อยู่ไม่เกินสองสัปดาห์และใช้อินเทอร์เน็ตอย่างเดียว
                      ให้เทียบ eSIM แบบอินเทอร์เน็ตอย่างเดียวก่อน</strong> ถ้าอยู่ระหว่างนั้น เลือก eSIM สำหรับนักท่องเที่ยว
                    </td>
                  </tr>
                  {productRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.length}</td>
                      <td className={styles.ftSim}>{row.data}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.ftSim}>{row.calls}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {PLANS_CHECKED_ISO} จากหน้า{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>eSIM สำหรับนักท่องเที่ยว</a>{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>ซิมการ์ดท่องเที่ยว</a>{" "}
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>เช่า Pocket WiFi</a>{" "}
            และ{" "}
            <a href={SAKURA_MONTHLY_PRICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>ตารางราคารายเดือน</a>{" "}
            บน sakuramobile.jp ไฟเบอร์มีค่าแรกเข้า ¥3,300–¥25,300 ขึ้นอยู่กับอาคาร ส่วน WiFi บ้านคือ ¥5,500 นักศึกษาได้ส่วนลดค่าเปิดใช้รายเดือน
            ¥1,100 ด้วยโค้ด &ldquo;studentdiscount&rdquo; แพ็กเกจรายเดือนขนาดไหนเหมาะกับการอยู่ยาวอยู่ใน{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>ซิมการ์ดญี่ปุ่นสำหรับอยู่ระยะยาว (ภาษาอังกฤษ)</Link>{" "}
            ลำดับขั้นตอนเรื่องบัตรประจำตัวผู้พำนัก (Residence Card) อยู่ใน{" "}
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={tools.inlineLink}>คู่มือซิมสำหรับเวิร์กกิ้งฮอลิเดย์ (ภาษาอังกฤษ)</Link>{" "}
            และอินเทอร์เน็ตบ้านอยู่ใน{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={tools.inlineLink}>อินเทอร์เน็ตบ้านสำหรับชาวต่างชาติ (ภาษาอังกฤษ)</Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ภาพรวม</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile คืออะไร?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile เป็นผู้ให้บริการซิมและ eSIM ที่เน้นญี่ปุ่นโดยเฉพาะ สร้างมาเพื่อนักท่องเที่ยวต่างชาติ ต่างจากแพลตฟอร์ม eSIM
            ระดับโลกอย่าง Airalo เนื่องจากให้บริการเฉพาะในญี่ปุ่น ทั้งแพ็กเกจ เคาน์เตอร์สนามบิน เครื่องมือตรวจสอบการรองรับเครื่อง และศูนย์บริการช่วยเหลือลูกค้า
            มีไว้สำหรับคนที่เดินทางถึงญี่ปุ่นพร้อมมือถือจากต่างประเทศ และทั้งหมดเป็นภาษาอังกฤษ
          </p>
          <p className={styles.bodyText}>
            มีสินค้าสามแบบ <strong>eSIM สำหรับนักท่องเที่ยว</strong> ออกเป็น QR Code ใช้ได้ 1 ถึง 90 วัน <strong>ซิมการ์ดท่องเที่ยว</strong>{" "}
            เป็นซิมการ์ดแบบใส่เครื่องที่รับที่สนามบินหรือส่งไปโรงแรม มีแพ็กเกจตามระยะเวลาใช้งาน สูงสุด 93 วัน และบริการเช่า <strong>Pocket WiFi</strong>{" "}
            เป็นอีกทางเลือกสำหรับผู้ที่ใช้โทรศัพท์ที่ไม่รองรับซิมทั้งสองประเภท Sakura Mobile ระบุราคาเริ่มวันละ 299 เยน (329 เยนรวมภาษี)
            ตรวจสอบเมื่อ {OFFICIAL_CHECKED} การเทียบกับบริษัทเช่า Pocket WiFi ญี่ปุ่นเจ้าอื่นอยู่ใน{" "}
            <Link href="/th/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>เช่า Pocket WiFi ญี่ปุ่น</Link>
          </p>
          <p className={styles.bodyText}>
            eSIM สำหรับนักท่องเที่ยวแบบไม่จำกัดใช้ 5G ของ au (KDDI) และขายโดยไม่มีการจำกัดความเร็วรายวัน แต่ฮอตสปอตมีโควตาตามระยะเวลาแพ็กเกจ
            ตั้งแต่ 2 GB สำหรับแพ็กเกจ 1–3 วัน ถึง 30 GB สำหรับแพ็กเกจ 27–31 วัน (ตรวจสอบเมื่อ {HOTSPOT_CHECKED_ISO}) การเทียบราคาและ
            เงื่อนไขการใช้งานที่เป็นธรรมกับ Simbye, Airalo, eSIM Go และ Holafly อยู่ใน{" "}
            <Link href="/th/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>เทียบ eSIM ญี่ปุ่นแบบไม่จำกัด</Link>
          </p>
          <p className={styles.bodyText}>
            สิ่งที่ควรรู้ก่อนเทียบกับเจ้าอื่น: แพ็กเกจ eSIM และซิมมาตรฐานใช้อินเทอร์เน็ตอย่างเดียว Sakura Mobile ระบุว่า &ldquo;ไม่มีเบอร์โทร
            ใช้อินเทอร์เน็ตอย่างเดียว&rdquo; เหมือน Airalo หรือ Holafly สิ่งที่มีแต่เจ้าอื่นไม่มีคือ <strong>eSIM แบบ Voice + Data</strong>{" "}
            ที่แยกขายต่างหากและมีเบอร์ญี่ปุ่น โดยต้องไปยืนยันตัวตนด้วยตนเองเมื่อเดินทางถึงญี่ปุ่น
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ประเภทแพ็กเกจ</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile วันละ 3GB หรือไม่จำกัด ควรเลือกแบบไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เลือกแบบไม่จำกัด ({SAKURA_7.unlimited} สำหรับ 7 วัน) ถ้าดูวิดีโอ ใช้แผนที่ และวิดีโอคอลทั้งวัน เลือกวันละ 3 GB ({SAKURA_7.cap}) หากอยู่เกิน 31 วันหรือต้องการใช้เครือข่าย docomo ในพื้นที่นอกเมืองใหญ่ ทั้งสองแบบเป็นสินค้าคนละตัวบนคนละเครือข่าย ไม่ใช่แพ็กเกจเดียวกันที่ต่างกันเพียงปริมาณอินเทอร์เน็ต แบบไม่จำกัดใช้ au (KDDI) ไม่มีโควตารายวันบนมือถือ แบบวันละ 3 GB ใช้ docomo และความเร็วจะลดลงเหลือ 200 kbps หลังใช้ครบ 3 GB จนถึงเที่ยงคืนตามเวลาญี่ปุ่น
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>อินเทอร์เน็ตไม่จำกัด (au)</th>
                    <th>อินเทอร์เน็ตวันละ 3 GB (docomo)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>เลือกเมื่อ</td>
                    <td className={styles.ftEsim}><strong>ใช้หนักทุกวัน ทริปไม่เกิน 31 วัน</strong></td>
                    <td className={styles.ftEsim}><strong>ใช้น้อย ต้องการสัญญาณ docomo ในชนบท หรืออยู่ 32–90 วัน</strong></td>
                  </tr>
                  {planDiffRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.unlimited}</td>
                      <td className={styles.ftSim}>{row.cap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {R01_CHECKED_ISO} จาก{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/travel/esim/
            </a>{" "}
            (ราคารวมภาษี โควตาฮอตสปอตจากรายการแพ็กเกจในหน้าเดียวกัน)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-plan-table">
              สมัคร eSIM ของ Sakura Mobile →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            สรุปการเลือก: เลือก<strong>วันละ 3 GB</strong> ถ้าจะไปพื้นที่นอกเมืองใหญ่ หรือถ้าวันละ 3 GB พอแน่นอนและอยากใช้ docomo เลือก
            <strong>ไม่จำกัด</strong> ถ้าดูวิดีโอ ใช้แผนที่ และวิดีโอคอลทั้งวัน หรือถ้าอยากติดตั้ง eSIM ก่อนเดินทางแทนที่จะไปติดตั้งที่สนามบิน
            แต่ถ้าจะมีคนอื่นใช้อินเทอร์เน็ตร่วมด้วย ให้ตรวจสอบโควตาฮอตสปอตก่อน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ราคา</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile ราคาเท่าไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            หนึ่งสัปดาห์ราคา <strong>¥4,620</strong> สำหรับวันละ 3 GB หรือ <strong>¥5,775</strong> สำหรับแบบไม่จำกัด หนึ่งเดือนราคา{" "}
            <strong>¥9,900</strong> และ <strong>¥14,575</strong> ราคาเยนด้านล่างเป็นของ Sakura Mobile เอง จากตารางเปรียบเทียบที่บริษัทเผยแพร่
            ตรวจสอบอีกครั้งเมื่อ {YEN_PRICES_CHECKED} และตรงกับราคารวมภาษีบนหน้าแพ็กเกจ eSIM สำหรับ 7, 10 และ 30 วัน คอลัมน์ดอลลาร์สหรัฐ
            คือแพ็กเกจเดียวกันในระบบตรวจสอบราคารายวันของเรา อัปเดตล่าสุด {pricesCheckedAt} ถ้าซื้อ eSIM หรือซิมการ์ดตั้งแต่ 2 ชิ้นขึ้นไปในคำสั่งซื้อ
            เดียวจะลด 10% อัตโนมัติ
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ระยะเวลาทริป</th>
                    <th>วันละ 3 GB (docomo)</th>
                    <th>ไม่จำกัด (au)</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.ftFeature}>{row.days} วัน</td>
                      <td className={styles.tdPrice}>
                        {row.capJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, false)}</span>
                      </td>
                      <td className={styles.tdPrice}>
                        {row.unlimitedJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, true)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {R01_CHECKED_ISO} (7, 10 และ 30 วัน และ 14 วันราคา {SAKURA_14.cap} สำหรับวันละ 3 GB และ {SAKURA_14.unlimited} สำหรับแบบไม่จำกัด){" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              หน้า eSIM สำหรับนักท่องเที่ยวของ Sakura Mobile
            </a>{" "}
            แถว 3, 5 และ 15 วันมาจากบทความเปรียบเทียบของ Sakura Mobile ตรวจสอบเมื่อ {YEN_PRICES_CHECKED}
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            เรื่องภาษี: ตารางเปรียบเทียบของ Sakura Mobile แสดงราคาเยนตัวเดียวต่อแพ็กเกจโดยไม่ระบุเรื่องภาษี ขณะที่หน้าสินค้าแสดงราคาหลักทั้งสองแบบ
            eSIM สำหรับนักท่องเที่ยวเป็น &ldquo;from 1,250 JPY (1,375 JPY, tax incl.)&rdquo; และซิมการ์ดท่องเที่ยวเป็น &ldquo;from 3,500 JPY (3,850
            JPY, tax incl.)&rdquo; ราคา 7, 10 และ 30 วันตรงกับราคารวมภาษีบนหน้าแพ็กเกจ eSIM พอดี (ก่อนภาษี ¥4,200, ¥5,100 และ ¥9,000)
            จึงให้ถือราคาในตารางเป็นราคารวม และตรวจสอบราคาที่ต้องชำระอีกครั้งก่อนชำระเงิน ราคา 15 วันแบบวันละ 3 GB ในบทความเปรียบเทียบเมื่อ{" "}
            {YEN_PRICES_CHECKED} พิมพ์ไว้ว่า &ldquo;7,1650&rdquo; ที่นี่แสดงเป็น ¥7,165 แต่ควรตรวจสอบตอนชำระเงิน Sakura Mobile ยังระบุว่า
            ชำระเงินเป็นเงินเยนเท่านั้น และราคาที่แสดงในสกุลเงินอื่นมีไว้เพื่ออ้างอิง
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <PlanTable />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>เงื่อนไขที่ควรรู้</span>
          <h2 className={styles.sectionTitle}>แพ็กเกจไม่จำกัดของ Sakura Mobile ไม่จำกัดจริงไหม?</h2>
          <p className={styles.bodyText}>
            ใช่ หากใช้อินเทอร์เน็ตบนโทรศัพท์มือถือโดยตรง Sakura Mobile อธิบายแพ็กเกจไม่จำกัดว่า &ldquo;High speed: unlimited&rdquo; และไม่ได้ระบุการจำกัดความเร็ว
            ตามนโยบายการใช้งานที่เป็นธรรมสำหรับอินเทอร์เน็ตที่ใช้บนเครื่อง ซึ่งไม่ค่อยพบ เพราะ eSIM ญี่ปุ่นที่เรียกว่า &ldquo;ไม่จำกัด&rdquo;
            ส่วนใหญ่มีโควตารายวันและลดความเร็วหลังจากนั้น
          </p>
          <p className={styles.bodyText}>
            ข้อจำกัดอยู่ที่<strong>ฮอตสปอต</strong> แพ็กเกจไม่จำกัดแชร์อินเทอร์เน็ตได้ แต่ใช้โควตาแยกตามระยะเวลาแพ็กเกจ เป็นโควตารวมตลอดระยะเวลาใช้งาน โดยไม่มีการรีเซ็ตรายวัน: แพ็กเกจ 1–3 วัน 2 GB, 4 วัน 3 GB, 7 วัน 6 GB, 10 วัน 9 GB, 15 วัน 15 GB และแพ็กเกจ 27–31 วัน 30 GB
            ถ้าคุณเป็นคนแชร์อินเทอร์เน็ตให้เพื่อนร่วมทริปหรือโน้ตบุ๊ก ควรเลือกแพ็กเกจโดยพิจารณาจากโควตาฮอตสปอต ไม่ใช่ดูเพียงคำว่า &ldquo;ไม่จำกัด&rdquo;
            ตรวจสอบเมื่อ {OFFICIAL_CHECKED}
          </p>
          <p className={styles.bodyText}>
            แพ็กเกจวันละ 3 GB ระบุข้อจำกัดชัดเจน เมื่อใช้เกิน 3 GB ในวันนั้นจะไม่ถูกตัดสัญญาณ แต่ความเร็วจะลดลงเหลือ 200 kbps บน eSIM หรือ
            1 Mbps บนซิมการ์ด จนกว่าโควตาจะกลับมาในวันถัดไป
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>โทรและ SMS</span>
          <h2 className={styles.sectionTitle}>eSIM ของ Sakura Mobile มีเบอร์โทรญี่ปุ่นไหม?</h2>
          <p className={styles.bodyText}>
            eSIM แบบอินเทอร์เน็ตไม่มี มีเฉพาะ eSIM สำหรับนักท่องเที่ยวแบบ Voice + Data วันละ 3 GB ({SAKURA_7.voice} สำหรับ 7 วัน {SAKURA_14.voice} สำหรับ 14 วัน รวมภาษี และต้องไปยืนยันตัวตนด้วยตนเอง) และแพ็กเกจรายเดือน (ตรวจสอบเมื่อ {R01_CHECKED_ISO})
          </p>
          <p className={styles.bodyText}>
            เบอร์มาพร้อมสินค้าสองแบบ คือ<strong>ซิมหรือ eSIM แบบ Voice + Data</strong> รายเดือนสำหรับผู้พักอาศัย และ{" "}
            <strong>eSIM สำหรับนักท่องเที่ยวแบบ Voice + Data วันละ 3 GB</strong> สำหรับนักท่องเที่ยว แพ็กเกจรายเดือนมาพร้อมเบอร์โทรศัพท์มือถือญี่ปุ่นที่ขึ้นต้นด้วย 070, 080 หรือ 090
            ซึ่ง Sakura Mobile ระบุว่าใช้เปิดบัญชีธนาคารและเช่าที่พักได้ ราคาเริ่มเดือนละ ¥3,278 ค่าโทรในประเทศ 16.5 เยนต่อ 30 วินาที
            และรับสายในญี่ปุ่นฟรี (ตรวจสอบเมื่อ {PLANS_CHECKED}) การเทียบกับวิธีอื่นในการมีเบอร์ญี่ปุ่นอยู่ใน{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={tools.inlineLink}>เบอร์โทรญี่ปุ่นสำหรับชาวต่างชาติ (ภาษาอังกฤษ)</Link>
          </p>
          <p className={styles.bodyText}>
            สำหรับแพ็กเกจนักท่องเที่ยว แพ็กเกจอินเทอร์เน็ตแบบไม่จำกัดและวันละ 3 GB ทั้ง eSIM และซิมการ์ด ระบุว่า &ldquo;ไม่มีเบอร์โทร ใช้อินเทอร์เน็ตอย่างเดียว&rdquo;
            แพ็กเกจท่องเที่ยวที่ให้เบอร์คือ <strong>eSIM แบบ Voice + Data วันละ 3 GB</strong> ซึ่งใช้ 5G ของ au และเพิ่มเบอร์ญี่ปุ่น SMS
            และการโทรในประเทศ บนอินเทอร์เน็ตวันละ 3 GB เท่าเดิม
          </p>
          <p className={styles.bodyText}>
            เวลาโทรจำกัดตามระยะเวลาแพ็กเกจ: โทรในประเทศได้สูงสุด <strong>120 นาที</strong> สำหรับแพ็กเกจไม่เกิน 10 วัน{" "}
            <strong>240 นาที</strong> สำหรับ 11 ถึง 30 วัน <strong>360 นาที</strong> สำหรับ 31 ถึง 60 วัน และ <strong>480 นาที</strong>{" "}
            สำหรับ 61 ถึง 90 วัน
          </p>
          <p className={styles.bodyText}>
            Sakura Mobile ระบุเงื่อนไขไว้สองข้อ ตามกฎหมายญี่ปุ่น eSIM แบบ Voice + Data ต้อง
            <strong>ไปยืนยันตัวตนด้วยตนเอง</strong>ก่อนเริ่มให้บริการ และ<strong>เปิดใช้งานก่อนเดินทางถึงญี่ปุ่นไม่ได้</strong>{" "}
            ระยะเวลาใช้งานเริ่มหลังเดินทางถึงและยืนยันตัวตนเสร็จ จึงเป็นแพ็กเกจที่ต้องสมัครล่วงหน้าแล้วเปิดใช้หลังผ่านด่านตรวจคนเข้าเมือง
            ไม่สามารถตั้งค่าไว้ล่วงหน้าในคืนก่อนเดินทางได้ ตรวจสอบเมื่อ {OFFICIAL_CHECKED}
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>คู่มือการตั้งค่า</span>
          <h2 className={styles.sectionTitle}>ตั้งค่า eSIM ของ Sakura Mobile อย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            สแกน QR Code หลังจากปิดใช้งานซิมอื่นทั้งหมดและเชื่อมต่อ WiFi ที่เสถียร คู่มือของ Sakura Mobile ไม่มีการกรอก SM-DP+ เอง จากนั้นผู้ใช้ Android ต้องตั้งค่า APN ด้วยตนเอง ส่วนผู้ใช้ iPhone ไม่ต้อง ทั้งหมดมีห้าขั้นตอน และขั้นตอนที่คนพลาดบ่อยที่สุดคือ<em>จังหวะ</em>ที่ติดตั้ง
          </p>
          <div className={styles.stepsList}>
            {setupSteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ขั้นตอนและค่า APN ตรวจสอบจากคู่มือตั้งค่า eSIM สำหรับนักท่องเที่ยวของ Sakura Mobile เมื่อ {OFFICIAL_CHECKED}{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              คู่มือตั้งค่า eSIM ญี่ปุ่นแบบทั่วไป (ภาษาอังกฤษ) →
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>การรองรับเครื่อง</span>
          <h2 className={styles.sectionTitle}>มือถือรุ่นไหนใช้ Sakura Mobile ได้?</h2>
          <p className={styles.bodyText}>
            มีเงื่อนไขสองข้อ และข้อยกเว้นหนึ่งข้อที่นักเดินทางพลาดกันบ่อย มือถือต้อง<strong>ไม่ติดล็อกเครือข่าย</strong> ซึ่ง Sakura Mobile
            แนะนำให้ตรวจสอบก่อนซื้อ และถ้าจะใช้ eSIM เครื่องต้องรองรับ eSIM ด้วย
          </p>
          <p className={styles.bodyText}>
            ข้อยกเว้นคืออุปกรณ์ Apple ที่ขายในจีนแผ่นดินใหญ่ ฮ่องกง และมาเก๊า Sakura Mobile ระบุชัดว่า
            <strong> iPhone และ Apple Watch รุ่นที่จำหน่ายในจีน ฮ่องกง และมาเก๊าไม่รองรับ eSIM</strong> อุปกรณ์รุ่นเหล่านี้ผลิตมาโดยไม่รองรับ eSIM ซึ่งผู้ให้บริการเครือข่ายรายใดก็ไม่สามารถแก้ไขได้ ถ้าเป็นมือถือรุ่นนี้ ให้ใช้ซิมการ์ดท่องเที่ยว หรือ Pocket WiFi ถ้าเครื่องติดล็อกเครือข่ายด้วย Sakura Mobile
            มีเครื่องมือตรวจสอบการรองรับเครื่องบนเว็บไซต์ ควรตรวจสอบก่อนชำระเงิน ตรวจสอบเมื่อ {OFFICIAL_CHECKED}
          </p>
          <p className={styles.bodyText}>
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              iPhone รุ่นไหนใช้ eSIM ญี่ปุ่นได้ (ภาษาอังกฤษ) →
            </Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>ซิม vs eSIM</span>
          <h2 className={styles.sectionTitle}>ซิมการ์ดหรือ eSIM ของ Sakura Mobile แบบไหนดีกว่า?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            เกือบทุกคนควรเลือก eSIM ไม่มีการจัดส่ง ไม่ต้องรอ และติดตั้งบนมือถือได้ตั้งแต่ก่อนเดินทาง <strong>ซิมการ์ดของ Sakura Mobile</strong>{" "}
            เหมาะกว่าในสามกรณี คือมือถือใช้ eSIM ไม่ได้ มือถือเป็น iPhone รุ่นที่จำหน่ายในจีน ฮ่องกง หรือมาเก๊า หรือต้องการให้ความเร็วลดลงน้อยกว่า
            เพราะเมื่อใช้ครบ 3 GB ในแต่ละวัน ความเร็วของซิมการ์ดจะลดลงเหลือ 1 Mbps ส่วนความเร็วของ eSIM จะลดลงเหลือ 200 kbps
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>eSIM สำหรับนักท่องเที่ยว</th>
                    <th>ซิมการ์ดท่องเที่ยว</th>
                  </tr>
                </thead>
                <tbody>
                  {simVsEsimRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.esim}</td>
                      <td className={styles.ftSim}>{row.sim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบจากหน้า eSIM และซิมการ์ดของ Sakura Mobile เมื่อ {OFFICIAL_CHECKED}{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              ซิมการ์ด vs eSIM สำหรับญี่ปุ่น เทียบทุกเจ้า (ภาษาอังกฤษ) →
            </Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.6rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            สินค้า Voice + Data เป็นเหตุผลที่ Sakura Mobile ได้รับการแนะนำในคู่มือสามหน้าต่อไปนี้ ซึ่งเบอร์โทรศัพท์ญี่ปุ่นเป็นปัจจัยในการเลือก ได้แก่{" "}
            <Link href="/guides/esim/japan-esim-students" className={tools.inlineLink}>นักเรียนและการเรียนระยะยาว (ภาษาอังกฤษ)</Link>{" "}
            <Link href="/guides/esim/japan-esim-business" className={tools.inlineLink}>เดินทางเพื่อธุรกิจ (ภาษาอังกฤษ)</Link>{" "}
            และ{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>มือถือ Android (ภาษาอังกฤษ)</Link>{" "}
            ซึ่งแพ็กเกจของ Sakura Mobile เป็นแพ็กเกจที่ต้องกรอก APN เองด้วย
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>วิธีสั่งซื้อ</span>
          <h2 className={styles.sectionTitle}>สมัคร Sakura Mobile อย่างไร และได้รับสินค้าอย่างไร?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            สั่งออนไลน์เป็นภาษาอังกฤษได้ทุกสินค้า eSIM แบบอินเทอร์เน็ตได้รับทางอีเมล ไม่ต้องไปรับ ซิมการ์ดต้องสั่งอย่างน้อย 3 วันก่อนวันรับ
            ส่วนสินค้าที่มีเบอร์ญี่ปุ่นต้องยืนยันตัวตน ทำออนไลน์ได้ถ้ามีบัตรประจำตัวผู้พำนักที่ลงทะเบียนที่อยู่แล้ว ถ้ามีแค่พาสปอร์ตต้องไปยืนยันตัวตนด้วยตนเอง
            ที่เคาน์เตอร์
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ประเภทบริการ</th>
                    <th>การสั่งซื้อ</th>
                    <th>วิธีรับ</th>
                    <th>เริ่มใช้ / การคืน</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>วิธีที่เร็วที่สุด</td>
                    <td className={styles.ftEsim} colSpan={3}>
                      <strong>eSIM สำหรับนักท่องเที่ยวแบบอินเทอร์เน็ตอย่างเดียว: สั่งซื้อ เปิดอีเมล แล้วสร้าง QR Code ไม่ต้องไปรับและไม่ต้องยืนยันตัวตน</strong>
                    </td>
                  </tr>
                  {orderRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.order}</td>
                      <td className={styles.ftSim}>{row.receive}</td>
                      <td className={styles.ftSim}>{row.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {PLANS_CHECKED_ISO} จากหน้า{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>eSIM สำหรับนักท่องเที่ยว</a>{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>ซิมการ์ดท่องเที่ยว</a>{" "}
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>เช่า Pocket WiFi</a>{" "}
            และ{" "}
            <a href={SAKURA_VOICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>Voice + Data รายเดือน</a>{" "}
            นักเรียนที่เดินทางด้วยวีซ่านักเรียน คู่มือ{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" className={tools.inlineLink}>ซิมการ์ดญี่ปุ่นสำหรับนักเรียน (ภาษาอังกฤษ)</Link>{" "}
            เทียบช่วงเวลาได้บัตรประจำตัวผู้พำนักกับวันเปิดภาคเรียน
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>การรับซิม</span>
          <h2 className={styles.sectionTitle}>รับซิมการ์ด Sakura Mobile ได้ที่ไหน?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ที่เคาน์เตอร์สนามบิน<strong>นาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ</strong> ที่สำนักงานชินจูกุของ Sakura Mobile ที่โรงแรม ที่ทำการไปรษณีย์ใกล้ที่พัก หรือที่อยู่อาศัย
            Sakura Mobile จัดส่งทั่วญี่ปุ่น สั่งอย่างน้อย<strong> 3 วันก่อนวันรับ</strong> และไม่ต้องส่งอะไรคืนหลังใช้งาน
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>สถานที่</th>
                    <th>บริการของ Sakura Mobile</th>
                    <th>เหมาะเมื่อ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>เลือกแบบไหน?</td>
                    <td className={styles.ftEsim} colSpan={2}>
                      <strong>หากเดินทางถึงสนามบินนาริตะ ฮาเนดะ คันไซ หรือฟุกุโอกะ รับที่เคาน์เตอร์สนามบิน หากเดินทางถึงสนามบินอื่น ให้เลือกจัดส่งไปยังโรงแรม</strong>
                    </td>
                  </tr>
                  {pickupRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.ftFeature}>{row.where}</td>
                      <td className={styles.ftEsim}>{row.detail}</td>
                      <td className={styles.ftSim}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            ตรวจสอบล่าสุด: {R01_CHECKED_ISO} จาก{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/sim/</a>{" "}
            และ /about-us/ Pocket WiFi รับและคืนได้ด้วยวิธีเดียวกัน
          </p>
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>การประเมิน</span>
          <h2 className={styles.sectionTitle}>ข้อดีและข้อเสีย</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>ข้อดี</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>ข้อเสีย</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ชื่อเสียง</span>
          <h2 className={styles.sectionTitle}>รีวิว Sakura Mobile ว่าอย่างไร?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile ได้คะแนน TrustScore 4.8 เต็ม 5 จากรีวิว 1,586 รายการบน Trustpilot ตรวจสอบเมื่อ {TRUSTPILOT_CHECKED} คะแนนนี้ประเมินบริการ
            แต่ไม่ได้เปลี่ยนส่วนต่างราคากับ eSIM แบบอินเทอร์เน็ตอย่างเดียวที่แสดงในตารางเปรียบเทียบด้านล่าง ซึ่งเป็นเหตุผลหลักที่ควรดูเจ้าอื่นด้วย{" "}
            <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              อ่านรีวิวบน Trustpilot →
            </a>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>เหมาะกับใคร</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile คุ้มไหม และใครไม่จำเป็นต้องใช้?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            Sakura Mobile คุ้มสำหรับนักเดินทางสี่แบบด้านล่าง เพราะแต่ละแบบต้องการสิ่งที่แพลตฟอร์ม eSIM แบบอินเทอร์เน็ตอย่างเดียวไม่มีขาย
            ไม่จำเป็นต้องเลือก Sakura Mobile หากเที่ยวในเมืองใหญ่เป็นเวลา 1–2 สัปดาห์ มือถือใช้ eSIM ได้ และต้องการแค่อินเทอร์เน็ต{" "}
            <Link href="/th/guides/esim/best-esim-japan" className={tools.inlineLink}>เทียบ eSIM ญี่ปุ่น</Link>{" "}
            และ{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>ตรวจสอบคำแนะนำ eSIM จาก Reddit (ภาษาอังกฤษ)</Link>{" "}
            มีตัวเลือกที่ถูกกว่าสำหรับทริปแบบนั้น และ{" "}
            <Link href="/guides/esim" className={tools.inlineLink}>คู่มือ eSIM ญี่ปุ่น (ภาษาอังกฤษ)</Link> อธิบายวิธีเตรียม eSIM ญี่ปุ่นก่อนเดินทาง
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* R01 (12 Dec 2026): the English page's Sakura vs Japan Wireless vs Klook vs Simbye table, 7 and 14 days. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>เปรียบเทียบ</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile กับ Japan Wireless แบบไหนดีกว่าสำหรับอินเทอร์เน็ตไม่จำกัด?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            ทริปสั้นเลือก Japan Wireless: eSIM 5G Unlimited ราคา {yen(JW_7?.yen)} สำหรับ 7 วัน และ {yen(JW_14?.yen)} สำหรับ 14 วัน เทียบกับ Sakura Mobile ที่ {SAKURA_7.unlimited} และ {SAKURA_14.unlimited} และทั้งสองเจ้าไม่มีโควตาอินเทอร์เน็ตรายวัน Sakura Mobile เหมาะกับการอยู่เกินหนึ่งเดือน ซิมการ์ด หรือเบอร์ญี่ปุ่น ส่วน Simbye และ Klook ถูกกว่าถ้าโควตาความเร็วสูงรายวันเพียงพอ ราคา Klook เปลี่ยนตามวันที่ จึงไม่แสดงไว้ที่นี่
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>eSIM</th>
                    <th>7 วัน</th>
                    <th>14 วัน</th>
                    <th>โควตาความเร็วสูงรายวัน</th>
                    <th>เครือข่าย</th>
                    <th>เบอร์ญี่ปุ่น</th>
                    <th>วิธีรับ</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>เลือกแบบไหน?</td>
                    <td className={styles.ftEsim} colSpan={7}>
                      <strong>อยู่ยาวหรือต้องการเบอร์โทร = Sakura Mobile / ทริปสั้นแบบไม่จำกัด = Japan Wireless / ราคาถูกที่สุด = Simbye หรือ Klook</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Sakura Mobile ไม่จำกัด</td>
                    <td className={styles.tdPrice}>{SAKURA_7.unlimited}</td>
                    <td className={styles.tdPrice}>{SAKURA_14.unlimited}</td>
                    <td className={styles.ftSim}>ไม่มี (ฮอตสปอต 6 GB / 13 GB ต่อแพ็กเกจ) แพ็กเกจวันละ 3 GB มีระยะเวลาใช้งานสูงสุด 90 วัน</td>
                    <td className={styles.ftSim}>5G ของ au (KDDI) แพ็กเกจวันละ 3 GB ใช้ docomo</td>
                    <td className={styles.ftSim}>มีเฉพาะ eSIM แบบ Voice + Data ({SAKURA_7.voice} / {SAKURA_14.voice})</td>
                    <td className={styles.ftSim}>ลิงก์ในอีเมล หรือซิมการ์ดที่สนามบิน โรงแรม หรือที่ทำการไปรษณีย์</td>
                    <td>
                      <a href={SAKURA_AFFILIATE} className={styles.tdLink} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-compare-sakura">
                        สมัคร Sakura Mobile →
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Japan Wireless 5G Unlimited</td>
                    <td className={styles.tdPrice}>{yen(JW_7?.yen)}</td>
                    <td className={styles.tdPrice}>{yen(JW_14?.yen)}</td>
                    <td className={styles.ftSim}>ไม่มี (มีนโยบายการใช้งานที่เป็นธรรมสำหรับการใช้หนักมาก ฮอตสปอตวันละ 1 GB)</td>
                    <td className={styles.ftSim}>5G ของ KDDI</td>
                    <td className={styles.ftSim}>ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น</td>
                    <td className={styles.ftSim}>QR Code ทันทีหลังซื้อ</td>
                    <td>
                      <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL} data-placement="sakura-review-compare-jw">
                        Japan Wireless eSIM →
                      </a>
                      <JwCouponNote locale="th" product="esim" inline />
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>{KLOOK_NAME}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={styles.ftSim}>ใช้อินเทอร์เน็ตความเร็วสูงได้วันละ 10 GB หลังจากนั้นความเร็วจะลดลงเหลือ 128 kbps</td>
                    <td className={styles.ftSim}>SoftBank 5G (แพ็กเกจรายวัน) / IIJ (docomo) 4G LTE (แพ็กเกจแบบรวม)</td>
                    <td className={styles.ftSim}>ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น</td>
                    <td className={styles.ftSim}>ใบยืนยันการจองพร้อม QR Code</td>
                    <td>
                      <KlookLink href={KLOOK_ESIM_URL} className={styles.tdLink} target="_blank" rel={KLOOK_REL}>
                        Klook eSIM →
                      </KlookLink>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Simbye ไม่จำกัด</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl7)}</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl14)}</td>
                    <td className={styles.ftSim}>ใช้อินเทอร์เน็ตเต็มความเร็วได้วันละ 2 GB หลังจากนั้นความเร็วจะลดลงเหลือ 1 Mbps</td>
                    <td className={styles.ftSim}>{network(getProvider("simbye").network)}</td>
                    <td className={styles.ftSim}>ไม่มีเบอร์โทรศัพท์ ใช้อินเทอร์เน็ตได้เท่านั้น</td>
                    <td className={styles.ftSim}>eSIM เท่านั้น โค้ด {SIMBYE_DISCOUNT_CODE} ลด {SIMBYE_DISCOUNT_PERCENT}%</td>
                    <td>
                      <a href={esimLink("simbye")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
                        Simbye eSIM →
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            ตรวจสอบล่าสุด: {R01_CHECKED_ISO} สำหรับ Sakura Mobile (<a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/esim/</a> รวมภาษี) {JW_ESIM_RECHECKED} สำหรับ Japan Wireless (<a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>japan-wireless.com/esim/choosePlan</a> ราคาเยนตามที่แสดง) ราคาดอลลาร์สหรัฐของ Simbye จากข้อมูลราคา ตรวจสอบเมื่อ {pricesCheckedAt} (Simbye มีแพ็กเกจ 15 วัน แต่ไม่มีแพ็กเกจ 14 วัน) ข้อมูลหน้าจองของ Klook ตรวจสอบเมื่อ {KLOOK_SPECS_CHECKED} อันดับ eSIM ญี่ปุ่นทั้งหมดอยู่ใน{" "}
            <Link href="/th/guides/esim/best-esim-japan" className={tools.inlineLink}>เทียบ eSIM ญี่ปุ่น</Link>{" "}
            และแพ็กเกจของ Japan Wireless อยู่ใน{" "}
            <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>รีวิว Japan Wireless eSIM (ภาษาอังกฤษ)</Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>ทริปสั้น ใช้อินเทอร์เน็ตอย่างเดียว?</strong> เลือก Japan Wireless ถ้าไม่ต้องการโควตารายวัน หรือ Simbye หรือ Klook eSIM ถ้าโควตารายวันเพียงพอ <strong>ต้องการเบอร์ญี่ปุ่น ซิมการ์ด หรืออยู่ญี่ปุ่นหนึ่งเดือนขึ้นไป?</strong> เลือก Sakura Mobile ราคาที่สูงกว่าได้สิ่งที่อีกสามเจ้าไม่มีขาย Airalo เริ่ม {AIRALO_FROM} เทียบกับ Sakura Mobile ที่ {FROM} สำหรับคนที่ใช้แอป Airalo อยู่แล้ว (ตรวจสอบหน้าจอง Klook เมื่อ {KLOOK_CHECKED})
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>สรุป</span>
          <h2 className={styles.sectionTitle}>บทสรุป</h2>
          <p className={styles.verdictText}>
            Sakura Mobile มีบริการที่แพลตฟอร์ม eSIM ไม่มี คือเป็นผู้จำหน่ายบริการเครือข่ายมือถือในญี่ปุ่นที่รองรับการใช้งานเป็นภาษาอังกฤษ มีวิธีเชื่อมต่อสามแบบ
            และเป็นทางเดียวที่ใช้ได้จริงสำหรับนักท่องเที่ยวระยะสั้นที่ต้องการเบอร์ญี่ปุ่น ถ้าอยู่หนึ่งเดือนขึ้นไป ไปไกลจากเมืองใหญ่ หรือมือถือใช้
            eSIM ไม่ได้ ให้ดู Sakura Mobile
          </p>
          <p className={styles.verdictText}>
            ราคาสูงกว่าจริง เริ่ม {FROM} (ตรวจสอบเมื่อ {pricesCheckedAt}) แพงกว่าแพ็กเกจเริ่มต้นของ Airalo ({AIRALO_FROM}) หลายเท่า
            สิ่งที่ได้คือ 5G ของ docomo หรือ au เคาน์เตอร์สนามบิน ศูนย์บริการช่วยเหลือลูกค้าที่ตอบเป็นภาษาอังกฤษ และทางเลือกเรื่องเบอร์โทร
            สำหรับนักเดินทางที่ต้องการบริการเหล่านี้ ก็ถือว่าคุ้มค่าที่จะจ่าย แต่สำหรับการใช้อินเทอร์เน็ตหนึ่งสัปดาห์ในโตเกียว ไม่คุ้มค่า
          </p>
          <p className={styles.verdictText}>
            มีสองเรื่องที่ต้องทำให้ถูกก่อนซื้อ เลือก<strong>แพ็กเกจ</strong>ให้รอบคอบเท่ากับเลือกผู้ให้บริการ แพ็กเกจไม่จำกัดใช้ au และติดตั้งได้
            ก่อนเดินทาง ส่วนวันละ 3 GB ใช้ docomo และเริ่มนับทันทีที่ติดตั้ง และถ้าจะมีคนแชร์อินเทอร์เน็ตจากมือถือคุณ ให้เลือกระยะเวลาตาม
            โควตาฮอตสปอต ไม่ใช่ตามคำว่าไม่จำกัด
          </p>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            สมัคร Sakura Mobile →
          </a>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>เทียบตัวเลือก eSIM ญี่ปุ่นทั้งหมด</h2>
            <p className={styles.ctaBannerDesc}>
              ดูว่า Sakura Mobile เทียบกับ Airalo, Holafly และ eSIM Go อย่างไร ทั้งราคา พื้นที่ให้บริการ และฟีเจอร์
            </p>
            <Link href="/th/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              ดูการเปรียบเทียบ eSIM ทั้งหมด →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
