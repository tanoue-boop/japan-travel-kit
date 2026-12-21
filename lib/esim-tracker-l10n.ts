import type { TranslatedLocale } from "./i18n";
import { dateLabel } from "./i18n";

/**
 * The English strings data/esim-prices.json carries (plan names, row notes, tethering,
 * phone number, network, the unpriced providers' reasons and the update policy), in the
 * words of the four translated editions of /guides/esim/japan-esim-price-tracker
 * (task jtk-20261216-TR03).
 *
 * Plan names are built by pattern, so a new plan length or size translates itself. The other
 * strings are matched exactly against the data file's wording of 15 Dec 2026; a note the daily
 * refresh adds later and that is not listed here is left out of the row (notes) or shown as the
 * data file has it (the other columns), so a figure never changes meaning in translation.
 */

type L = TranslatedLocale;
type Dict = Record<string, Record<L, string>>;

const UNLIMITED: Record<L, string> = { ko: "무제한", "zh-tw": "吃到飽", "zh-cn": "无限流量", th: "ไม่จำกัด" };
const DAYS: Record<L, (n: string) => string> = {
  ko: (n) => `${n}일`,
  "zh-tw": (n) => `${n} 天`,
  "zh-cn": (n) => `${n} 天`,
  th: (n) => `${n} วัน`,
};
const PER_DAY_GB: Record<L, (gb: string) => string> = {
  ko: (gb) => `하루 ${gb} GB`,
  "zh-tw": (gb) => `每天 ${gb} GB`,
  "zh-cn": (gb) => `每天 ${gb} GB`,
  th: (gb) => `วันละ ${gb} GB`,
};

export const unlimitedWord = (l: L) => UNLIMITED[l];
export const perDayGb = (l: L, gb: number | string) => PER_DAY_GB[l](String(gb));
export const daysWord = (l: L, n: number | string) => DAYS[l](String(n));

/** "Unlimited / 7 days", "3 GB/day / 7 days", "10 GB / 30 days" in the edition's words. */
export function planName(name: string, l: L): string {
  return name
    .replace(/^Unlimited/, UNLIMITED[l])
    .replace(/^(\d+(?:\.\d+)?) GB\/day/, (_, gb: string) => PER_DAY_GB[l](gb))
    .replace(/(\d+) days?$/, (_, n: string) => DAYS[l](n));
}

const SALE: Record<L, (was: string) => string> = {
  ko: (was) => `할인가(정가 ${was})`,
  "zh-tw": (was) => `特價（原價 ${was}）`,
  "zh-cn": (was) => `特价（原价 ${was}）`,
  th: (was) => `ราคาลด (ราคาเดิม ${was})`,
};
const JOIN: Record<L, string> = { ko: ", ", "zh-tw": "；", "zh-cn": "；", th: " " };

const NOTES: Dict = {
  "Fair-use policy applies": {
    ko: "공정 사용 정책 적용",
    "zh-tw": "適用合理使用政策",
    "zh-cn": "适用合理使用政策",
    th: "มีนโยบายการใช้งานที่เป็นธรรม",
  },
  "Hotspot capped at 1 GB/day": {
    ko: "핫스팟은 하루 1 GB까지",
    "zh-tw": "熱點分享每天上限 1 GB",
    "zh-cn": "热点共享每天上限 1 GB",
    th: "แชร์เน็ตได้วันละไม่เกิน 1 GB",
  },
  "Unlimited Essential — speed reduced after daily high-speed allowance": {
    ko: "Unlimited Essential: 하루 고속 데이터를 다 쓰면 속도 감소",
    "zh-tw": "Unlimited Essential：用完每天的高速流量後降速",
    "zh-cn": "Unlimited Essential：用完每天的高速流量后降速",
    th: "Unlimited Essential: ลดความเร็วเมื่อใช้เน็ตความเร็วสูงครบโควตารายวัน",
  },
  "3 GB/day high-speed, then reduced speed (Docomo)": {
    ko: "하루 3 GB까지 고속, 이후 속도 제한(Docomo)",
    "zh-tw": "每天 3 GB 高速，之後降速（Docomo）",
    "zh-cn": "每天 3 GB 高速，之后降速（Docomo）",
    th: "ความเร็วสูงวันละ 3 GB จากนั้นลดความเร็ว (Docomo)",
  },
  "Unlimited on-device (au/KDDI); hotspot allowance by plan length": {
    ko: "휴대폰 자체 사용은 무제한(au/KDDI), 핫스팟 한도는 요금제 기간별",
    "zh-tw": "手機直接上網為吃到飽（au/KDDI），熱點分享額度依方案天數而定",
    "zh-cn": "手机直接上网为无限流量（au/KDDI），热点共享额度按套餐天数而定",
    th: "ใช้บนตัวเครื่องได้ไม่จำกัด (au/KDDI) โควตาแชร์เน็ตขึ้นกับจำนวนวันของแพ็กเกจ",
  },
  "2 GB/day at full speed, then unlimited at 1 Mbps": {
    ko: "하루 2 GB까지 고속, 이후 1 Mbps로 무제한",
    "zh-tw": "每天 2 GB 全速，之後以 1 Mbps 不限量使用",
    "zh-cn": "每天 2 GB 全速，之后以 1 Mbps 不限量使用",
    th: "ใช้ความเร็วเต็มที่ได้วันละ 2 GB จากนั้นใช้ต่อได้ไม่จำกัดที่ 1 Mbps",
  },
  "5 GB/day at full speed, then 2 Mbps (fair use)": {
    ko: "하루 5 GB까지 고속, 이후 2 Mbps(공정 사용)",
    "zh-tw": "每天 5 GB 全速，之後 2 Mbps（合理使用）",
    "zh-cn": "每天 5 GB 全速，之后 2 Mbps（合理使用）",
    th: "ความเร็วเต็มวันละ 5 GB จากนั้น 2 Mbps (การใช้งานที่เป็นธรรม)",
  },
  "30 GB at full speed, then 2 Mbps (fair use)": {
    ko: "30 GB까지 고속, 이후 2 Mbps(공정 사용)",
    "zh-tw": "30 GB 全速，之後 2 Mbps（合理使用）",
    "zh-cn": "30 GB 全速，之后 2 Mbps（合理使用）",
    th: "ความเร็วเต็ม 30 GB จากนั้น 2 Mbps (การใช้งานที่เป็นธรรม)",
  },
  "60 GB at full speed, then 2 Mbps (fair use)": {
    ko: "60 GB까지 고속, 이후 2 Mbps(공정 사용)",
    "zh-tw": "60 GB 全速，之後 2 Mbps（合理使用）",
    "zh-cn": "60 GB 全速，之后 2 Mbps（合理使用）",
    th: "ความเร็วเต็ม 60 GB จากนั้น 2 Mbps (การใช้งานที่เป็นธรรม)",
  },
  "Speed after fair use not stated on the page": {
    ko: "공정 사용 기준 이후 속도는 페이지에 표시 없음",
    "zh-tw": "頁面未載明超過合理使用量後的速度",
    "zh-cn": "页面未注明超过合理使用量后的速度",
    th: "หน้าเว็บไม่ได้ระบุความเร็วหลังเกินเกณฑ์การใช้งานที่เป็นธรรม",
  },
  "3 GB every 24 hours at standard speed, then up to 1 Mbps": {
    ko: "24시간마다 3 GB까지 표준 속도, 이후 최대 1 Mbps",
    "zh-tw": "每 24 小時 3 GB 標準速度，之後最高 1 Mbps",
    "zh-cn": "每 24 小时 3 GB 标准速度，之后最高 1 Mbps",
    th: "ความเร็วมาตรฐาน 3 GB ทุก 24 ชั่วโมง จากนั้นสูงสุด 1 Mbps",
  },
  'Limitations apply ("*See limitations" on the page)': {
    ko: '제한 조건 있음(페이지의 "*See limitations")',
    "zh-tw": "有使用限制（頁面上的「*See limitations」）",
    "zh-cn": "有使用限制（页面上的“*See limitations”）",
    th: 'มีข้อจำกัด (ดู "*See limitations" ในหน้าเว็บ)',
  },
  "Global plan (165+ countries) sold on Maya's Japan page; acceptable-use policy applies": {
    ko: "Maya 일본 페이지에서 파는 글로벌 요금제(165개국 이상), 허용 사용 정책 적용",
    "zh-tw": "在 Maya 日本頁面販售的全球方案（165 個以上國家），適用可接受使用政策（AUP）",
    "zh-cn": "在 Maya 日本页面销售的全球套餐（165 个以上国家），适用可接受使用政策（AUP）",
    th: "แพ็กเกจทั่วโลก (มากกว่า 165 ประเทศ) ที่ขายในหน้าแพ็กเกจญี่ปุ่นของ Maya มีนโยบายการใช้งานที่ยอมรับได้",
  },
  "Data-only 5G unlimited; prices include tax": {
    ko: "데이터 전용 5G 무제한, 세금 포함 가격",
    "zh-tw": "只提供數據服務的 5G 吃到飽，價格含稅",
    "zh-cn": "纯数据 5G 无限流量，价格含税",
    th: "5G ไม่จำกัด ใช้อินเทอร์เน็ตอย่างเดียว ราคารวมภาษี",
  },
  "Data-only 5G; prices include tax": {
    ko: "데이터 전용 5G, 세금 포함 가격",
    "zh-tw": "只提供數據服務的 5G，價格含稅",
    "zh-cn": "纯数据 5G，价格含税",
    th: "5G ใช้อินเทอร์เน็ตอย่างเดียว ราคารวมภาษี",
  },
  "5G Unlimited on KDDI; no daily cap, fair-use speed management for extremely heavy use; hotspot 1 GB a day at high speed": {
    ko: "KDDI 망 5G 무제한, 하루 제한 없음, 사용량이 지나치게 많으면 공정 사용 정책에 따라 속도 조절, 핫스팟은 하루 1 GB까지 고속",
    "zh-tw": "使用 KDDI 網路的 5G 吃到飽，沒有每日上限，用量極大時依合理使用政策限制速度；熱點分享每天 1 GB 高速",
    "zh-cn": "使用 KDDI 网络的 5G 无限流量，没有每日上限，用量极大时按合理使用政策限制速度；热点共享每天 1 GB 高速",
    th: "5G ไม่จำกัดบนเครือข่าย KDDI ไม่มีเพดานรายวัน แต่อาจจำกัดความเร็วตามนโยบาย FUP เมื่อใช้ปริมาณมากเป็นพิเศษ แชร์เน็ตความเร็วสูงได้วันละ 1 GB",
  },
  "5G fixed data on KDDI": {
    ko: "KDDI 망 5G 고정 용량",
    "zh-tw": "使用 KDDI 網路的 5G 固定流量",
    "zh-cn": "使用 KDDI 网络的 5G 固定流量",
    th: "5G ปริมาณคงที่บนเครือข่าย KDDI",
  },
  "4G LTE Unlimited on NTT Docomo; 3 GB a day at high speed, then 256 kbps until midnight JST": {
    ko: "NTT Docomo 망 4G LTE 무제한, 하루 3 GB까지 고속, 이후 일본 시간 자정까지 256 kbps",
    "zh-tw": "使用 NTT Docomo 網路的 4G LTE 吃到飽；每天 3 GB 高速，之後到日本時間午夜為 256 kbps",
    "zh-cn": "使用 NTT Docomo 网络的 4G LTE 无限流量；每天 3 GB 高速，之后到日本时间午夜为 256 kbps",
    th: "4G LTE ไม่จำกัดบนเครือข่าย NTT Docomo ความเร็วสูงวันละ 3 GB จากนั้น 256 kbps จนถึงเที่ยงคืนเวลาญี่ปุ่น",
  },
  "4G LTE fixed data on NTT Docomo": {
    ko: "NTT Docomo 망 4G LTE 고정 용량",
    "zh-tw": "使用 NTT Docomo 網路的 4G LTE 固定流量",
    "zh-cn": "使用 NTT Docomo 网络的 4G LTE 固定流量",
    th: "4G LTE ปริมาณคงที่บนเครือข่าย NTT Docomo",
  },
};

/** A row note in the edition's words; a note not listed above is left out rather than shown in English. */
export function rowNote(note: string, l: L): string | null {
  if (NOTES[note]) return NOTES[note][l];
  const sale = note.match(/^Sale price \(was (.+)\)$/);
  if (sale) return SALE[l](sale[1]);
  const withSale = note.match(/^(.*); sale price \(was (.+)\)$/);
  if (withSale && NOTES[withSale[1]]) return `${NOTES[withSale[1]][l]}${JOIN[l]}${SALE[l](withSale[2])}`;
  return null;
}

const TETHERING: Dict = {
  "Yes, where the device allows": { ko: "가능(기기가 지원하는 경우)", "zh-tw": "可以（裝置支援時）", "zh-cn": "可以（设备支持时）", th: "ได้ (หากเครื่องรองรับ)" },
  "Capped at 1 GB/day": { ko: "하루 1 GB까지", "zh-tw": "每天上限 1 GB", "zh-cn": "每天上限 1 GB", th: "วันละไม่เกิน 1 GB" },
  "Yes, no extra cost": { ko: "가능, 추가 요금 없음", "zh-tw": "可以，不另收費", "zh-cn": "可以，不另收费", th: "ได้ ไม่มีค่าใช้จ่ายเพิ่ม" },
  "Yes, allowance by plan length": {
    ko: "가능, 한도는 요금제 기간별",
    "zh-tw": "可以，額度依方案天數而定",
    "zh-cn": "可以，额度按套餐天数而定",
    th: "ได้ โควตาขึ้นกับจำนวนวันของแพ็กเกจ",
  },
  "Yes, every Japan plan": { ko: "가능, 모든 일본 요금제", "zh-tw": "可以，所有日本方案", "zh-cn": "可以，所有日本套餐", th: "ได้ ทุกแพ็กเกจญี่ปุ่น" },
  'Yes ("Data sharing allowed")': {
    ko: '가능("Data sharing allowed")',
    "zh-tw": "可以（「Data sharing allowed」）",
    "zh-cn": "可以（“Data sharing allowed”）",
    th: 'ได้ ("Data sharing allowed")',
  },
  Yes: { ko: "가능", "zh-tw": "可以", "zh-cn": "可以", th: "ได้" },
  "Yes, no data cap on tethering": {
    ko: "가능, 테더링 데이터 한도 없음",
    "zh-tw": "可以，熱點分享沒有流量上限",
    "zh-cn": "可以，热点共享没有流量上限",
    th: "ได้ ไม่จำกัดปริมาณเน็ตที่แชร์",
  },
  'Yes ("Hotspot: Available")': {
    ko: '가능("Hotspot: Available")',
    "zh-tw": "可以（「Hotspot: Available」）",
    "zh-cn": "可以（“Hotspot: Available”）",
    th: 'ได้ ("Hotspot: Available")',
  },
  'Yes ("Hotspot included")': {
    ko: '가능("Hotspot included")',
    "zh-tw": "可以（「Hotspot included」）",
    "zh-cn": "可以（“Hotspot included”）",
    th: 'ได้ ("Hotspot included")',
  },
  "Unlimited plan lists 15 GB of hotspot data": {
    ko: "무제한 요금제에 핫스팟 데이터 15 GB 표시",
    "zh-tw": "吃到飽方案標示熱點分享 15 GB",
    "zh-cn": "无限流量套餐标示热点共享 15 GB",
    th: "แพ็กเกจไม่จำกัดระบุเน็ตสำหรับแชร์ 15 GB",
  },
  "Yes on 5G Unlimited (1 GB a day at high speed, e.g. 7 GB on a 7-day plan); 4G Unlimited 3 GB a day shared with the phone; not stated for fixed plans": {
    ko: "5G 무제한은 가능(하루 1 GB까지 고속, 예: 7일 요금제 7 GB), 4G 무제한은 휴대폰 사용량과 핫스팟을 합쳐 하루 3 GB, 고정 용량 요금제는 표시 없음",
    "zh-tw": "5G 吃到飽可以（每天 1 GB 高速，例如 7 天方案 7 GB）；4G 吃到飽與手機共用每天 3 GB；固定流量方案未載明",
    "zh-cn": "5G 无限流量可以（每天 1 GB 高速，例如 7 天套餐 7 GB）；4G 无限流量与手机共用每天 3 GB；固定流量套餐未注明",
    th: "5G ไม่จำกัดแชร์ได้ (ความเร็วสูงวันละ 1 GB เช่น แพ็กเกจ 7 วันได้ 7 GB) 4G ไม่จำกัดใช้โควตาวันละ 3 GB ร่วมกันทั้งในโทรศัพท์และการแชร์เน็ต แพ็กเกจปริมาณคงที่ไม่ได้ระบุ",
  },
  "Yes (listing says supported)": {
    ko: "가능(상품 페이지에 지원 표시)",
    "zh-tw": "可以（商品頁標示支援）",
    "zh-cn": "可以（商品页标示支持）",
    th: "ได้ (หน้า Klook ระบุว่ารองรับ)",
  },
};

const PHONE: Dict = {
  "No (data only)": { ko: "없음(데이터 전용)", "zh-tw": "無（只提供數據服務）", "zh-cn": "无（纯数据）", th: "ไม่มี (ใช้อินเทอร์เน็ตอย่างเดียว)" },
  "Only on its separate Voice + Data eSIM": {
    ko: "별도 음성+데이터 eSIM에만",
    "zh-tw": "僅限另售的語音＋數據 eSIM",
    "zh-cn": "仅限另售的语音＋数据 eSIM",
    th: "เฉพาะ eSIM แบบโทร + เน็ตที่ขายแยก",
  },
  "Not stated for the Japan plans": {
    ko: "일본 요금제에 표시 없음",
    "zh-tw": "日本方案未載明",
    "zh-cn": "日本套餐未注明",
    th: "ไม่ได้ระบุสำหรับแพ็กเกจญี่ปุ่น",
  },
  "No (data only; in-app calling sold separately)": {
    ko: "없음(데이터 전용, 앱 통화는 별도 판매)",
    "zh-tw": "無（只提供數據服務，App 通話另售）",
    "zh-cn": "无（纯数据，App 通话另售）",
    th: "ไม่มี (ใช้อินเทอร์เน็ตอย่างเดียว การโทรในแอปขายแยก)",
  },
  "No Japanese number (a free Hushed international number is included)": {
    ko: "일본 번호 없음(무료 Hushed 국제 번호 포함)",
    "zh-tw": "沒有日本門號（附免費的 Hushed 國際電話號碼）",
    "zh-cn": "没有日本手机号码（附免费 Hushed 国际号码）",
    th: "ไม่มีเบอร์ญี่ปุ่น (มีเบอร์ต่างประเทศของ Hushed ให้ฟรี)",
  },
  "Not stated": { ko: "표시 없음", "zh-tw": "未載明", "zh-cn": "未注明", th: "ไม่ได้ระบุ" },
  "Not on data-only eSIMs; its separate monthly Voice + Data eSIM has a 070/080/090 number": {
    ko: "데이터 전용 eSIM에는 없음, 별도 월 단위 음성+데이터 eSIM에 070/080/090 번호",
    "zh-tw": "只提供數據服務的 eSIM 沒有；另售的月繳語音＋數據 eSIM 有 070/080/090 門號",
    "zh-cn": "纯数据 eSIM 没有；另售的按月付费语音＋数据 eSIM 有 070/080/090 号码",
    th: "eSIM แบบเน็ตอย่างเดียวไม่มี ส่วน eSIM แบบโทร + เน็ตรายเดือนที่ขายแยกมีเบอร์ 070/080/090",
  },
  "No (calls via apps only, no SMS)": {
    ko: "없음(앱으로만 통화, SMS 없음)",
    "zh-tw": "無（只能用 App 通話，沒有簡訊）",
    "zh-cn": "无（只能用 App 通话，没有短信）",
    th: "ไม่มี (โทรผ่านแอปเท่านั้น ไม่มี SMS)",
  },
  "No (cannot add voice or SMS)": {
    ko: "없음(음성, SMS 추가 불가)",
    "zh-tw": "無（無法加購語音或簡訊）",
    "zh-cn": "无（无法加购语音或短信）",
    th: "ไม่มี (เพิ่มการโทรหรือ SMS ไม่ได้)",
  },
};

const OTHERS: Record<L, (n: string) => string> = {
  ko: (n) => ` 외 ${n}개`,
  "zh-tw": (n) => ` 等 ${Number(n) + 1} 家`,
  "zh-cn": (n) => ` 等 ${Number(n) + 1} 家`,
  th: (n) => ` และอีก ${n} เครือข่าย`,
};
const CARRIERS: Dict = {
  "au/KDDI (Unlimited) or Docomo (3 GB/day)": {
    ko: "au/KDDI(무제한) 또는 Docomo(하루 3 GB)",
    "zh-tw": "au/KDDI（吃到飽）或 Docomo（每天 3 GB）",
    "zh-cn": "au/KDDI（无限流量）或 Docomo（每天 3 GB）",
    th: "au/KDDI (ไม่จำกัด) หรือ Docomo (วันละ 3 GB)",
  },
  "Three networks (not named)": {
    ko: "통신망 3개(이름 미공개)",
    "zh-tw": "三家電信網路（未列名稱）",
    "zh-cn": "三家运营商网络（未列名称）",
    th: "3 เครือข่าย (ไม่ระบุชื่อ)",
  },
};

const pick = (dict: Dict, s: string | null, l: L) => (s === null ? null : dict[s]?.[l] ?? s);

export const tetheringText = (s: string | null, l: L) => pick(TETHERING, s, l);
export const phoneText = (s: string | null, l: L) => pick(PHONE, s, l);
export function carriersText(s: string | null, l: L): string | null {
  if (s === null) return null;
  if (CARRIERS[s]) return CARRIERS[s][l];
  return s
    .split("; ")
    .map((part) => CARRIERS[part]?.[l] ?? part.replace(/\s*\(\+(\d+) others?\)/, (_, n: string) => OTHERS[l](n)))
    .join(l === "ko" || l === "th" ? ", " : "；");
}

const PROVIDER_NAMES: Dict = {
  "Klook Japan eSIM": { ko: "클룩 일본 eSIM", "zh-tw": "Klook 日本 eSIM", "zh-cn": "Klook 日本 eSIM", th: "Klook eSIM ญี่ปุ่น" },
};
export const providerName = (s: string, l: L) => PROVIDER_NAMES[s]?.[l] ?? s;

/** Why each unpriced provider has no price, matched on the data file's own reason text. */
const REASONS: Record<string, { en: string; t: (l: L) => string }> = {
  klook: {
    en: "The listing shows only a from-price before days and data are chosen, with no plan named, so no per-plan price is recorded here; Klook prices change by date, so open the listing for yours.",
    t: (l) =>
      ({
        ko: "클룩 상품 페이지는 일수와 데이터를 고르기 전에는 요금제 이름 없이 최저 가격만 보여 주므로, 여기에는 요금제별 가격을 기록하지 않았습니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 여행 날짜의 가격을 확인하세요.",
        "zh-tw": "Klook 商品頁在選擇天數與流量前只顯示最低價格，也沒有標示是哪個方案，因此這裡沒有記錄各方案價格。Klook 的價格依日期變動，請到商品頁查看出發日期的價格。",
        "zh-cn": "Klook 商品页在选择天数和流量前只显示最低价格，也没有标明是哪个套餐，所以这里没有记录各套餐价格。Klook 的价格随日期变化，请打开商品页查看你出行日期的价格。",
        th: "หน้า Klook แสดงเพียงราคาเริ่มต้นก่อนเลือกจำนวนวันและปริมาณเน็ต โดยไม่ระบุแพ็กเกจ จึงไม่ได้บันทึกราคาแยกตามแพ็กเกจไว้ที่นี่ ราคา Klook เปลี่ยนตามวันที่ จึงควรเปิดหน้า Klook เพื่อดูราคาของวันที่คุณเดินทาง",
      })[l],
  },
  saily: {
    en: "saily.com/esim-japan/ returned a bot challenge (HTTP 403) on 11 Nov 2026, so no price could be read from the official page.",
    t: (l) => {
      const d = dateLabel("2026-11-11", l);
      return {
        ko: `saily.com/esim-japan/은 ${d}에 봇 확인 화면(HTTP 403)이 표시되어 공식 페이지에서 가격을 확인할 수 없었습니다.`,
        "zh-tw": `saily.com/esim-japan/ 在 ${d} 顯示機器人驗證畫面（HTTP 403），因此無法從官方頁面讀取價格。`,
        "zh-cn": `saily.com/esim-japan/ 在 ${d} 显示机器人验证页面（HTTP 403），所以无法从官方页面读取价格。`,
        th: `saily.com/esim-japan/ แสดงหน้าตรวจสอบบอต (HTTP 403) เมื่อ ${d} จึงอ่านราคาจากหน้าเว็บทางการไม่ได้`,
      }[l];
    },
  },
  gigsky: {
    en: "The Japan page loads its plan list with JavaScript; no plan prices were present in the page HTML as of 11 Nov 2026.",
    t: (l) => {
      const d = dateLabel("2026-11-11", l);
      return {
        ko: `일본 페이지가 요금제 목록을 JavaScript로 불러오며, ${d} 기준 페이지 HTML에 요금제 가격이 없었습니다.`,
        "zh-tw": `日本頁面以 JavaScript 載入方案清單；截至 ${d}，頁面 HTML 中沒有方案價格。`,
        "zh-cn": `日本页面用 JavaScript 加载套餐列表；截至 ${d}，页面 HTML 中没有套餐价格。`,
        th: `หน้าญี่ปุ่นโหลดรายการแพ็กเกจด้วย JavaScript และ ณ ${d} ไม่มีราคาแพ็กเกจใน HTML ของหน้า`,
      }[l];
    },
  },
  iij: {
    en: "IIJ's product page lists the eSIM's 3–55 GB / 30-day tiers but gives the price as an open price set by the retailer, so there is no official price to record.",
    t: (l) =>
      ({
        ko: "IIJ 상품 페이지에는 eSIM의 3~55 GB / 30일 요금 단계가 있지만 가격은 판매처가 자율적으로 정한다고 표시되어, 기록할 공식 가격이 없습니다.",
        "zh-tw": "IIJ 商品頁列出 eSIM 的 3–55 GB／30 天方案級距，但價格標示為由各販售通路自行定價，因此沒有可記錄的官方價格。",
        "zh-cn": "IIJ 商品页列出 eSIM 的 3–55 GB／30 天套餐档位，但价格标示为由各销售渠道自行定价，所以没有可记录的官方价格。",
        th: "หน้า IIJ ระบุระดับแพ็กเกจ eSIM 3–55 GB / 30 วัน แต่ราคาขึ้นอยู่กับที่ช่องทางซื้อแต่ละแห่งกำหนดเอง จึงไม่มีราคาทางการให้บันทึก",
      })[l],
  },
};
export function unpricedReason(id: string, reason: string, l: L): string {
  const r = REASONS[id];
  return r && r.en === reason ? r.t(l) : reason;
}

const POLICY: Record<string, Record<L, string>> = {
  "Manual rows are re-checked on the 1st of every month; the five automated rows are re-read daily.": {
    ko: "직접 확인하는 행은 매월 1일에 다시 확인하고, 자동으로 확인하는 5개 업체의 행은 매일 다시 읽습니다.",
    "zh-tw": "人工確認的資料每月 1 日重新確認；自動讀取的 5 家業者每天重新讀取。",
    "zh-cn": "人工核对的数据每月 1 日重新核对；自动读取的 5 家服务商每天重新读取。",
    th: "แถวที่ตรวจสอบด้วยตนเองจะตรวจซ้ำทุกวันที่ 1 ของเดือน ส่วนผู้ให้บริการ 5 รายที่ตรวจสอบอัตโนมัติจะตรวจสอบใหม่ทุกวัน",
  },
};
export const updatePolicyText = (s: string, l: L) => POLICY[s]?.[l] ?? s;
