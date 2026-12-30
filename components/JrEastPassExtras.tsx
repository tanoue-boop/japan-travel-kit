import KlookLink from "./KlookLink";
import styles from "../styles/BestEsimJapan.module.css";
import {
  ginzanOnsenRyokanMatsumoto,
  jrEastPass,
  karuizawaShinkansenDayTrip,
  klookEsim,
  nikkoWorldHeritageDayTour,
  zaoGinzanDayTourFromSendai,
  zaoTwoDayTourFromTokyo,
} from "../lib/klook-links";
import { sendaiHotelsUrl, zaoOnsenHotelsUrl } from "../lib/klook-links-tohoku";
import { klookFor } from "../lib/klook-locale";
import type { TranslatedLocale } from "../lib/i18n";

/**
 * Three tables for /guides/transport/jr-east-pass and its ko / zh-tw / zh-cn / th editions
 * (task jtk-20261216-R02), kept in one place so every edition prints the same figures.
 *
 * Read by node fetch on 16 December 2026:
 *  - JR East's JR EAST PASS page (jreast.co.jp/en/multi/pass/eastpass.html): ¥35,000 / ¥17,500 (5 days),
 *    ¥50,000 / ¥25,000 (10 days), 5 or 10 consecutive days; JR EAST (incl. BRT), Tokyo Monorail, Aoimori,
 *    IGR, Sendai Airport Transit, Sanriku, Hokuetsu Express, Echigo Tokimeki (Naoetsu–Arai); reserved
 *    ordinary seats on the JR–Tobu through expresses Nikko, Kinugawa and SPACIA Kinugawa; Tobu local trains
 *    Shimo-imaichi–Tōbu-nikkō / Kinugawa-onsen, and only the through expresses between Kurihashi and
 *    Shimo-imaichi; JR buses in the area except highway buses and some route buses; not the Tokaido
 *    Shinkansen, Izu Kyuko or Fujikyu; Green Car / GranClass extra; one pass at a time; GALA Yuzawa station
 *    open in winter and spring; 10% off the JR Rent-A-Car base price with a promo code at select locations.
 *    The page's area map (map_available-area_en.png) ends the shinkansen at Shin-Aomori, Akita, Shinjō,
 *    Niigata and Jōetsumyōkō, and the JR lines at Ōminato, Matsumoto, Itō and Chōshi among others.
 *  - Its travel terms (eastpass_terms.html): ordinary reserved and non-reserved seats; Green Car, GranClass,
 *    sleeper and private-compartment fees extra; refund only unused and within validity, 10% fee.
 *  - JR East's JR East-South Hokkaido Rail Pass page (easthokkaido.html): ¥40,000 / ¥20,000, 6 consecutive
 *    days; JR East, JR Hokkaido (Hakodate, Sapporo, Otaru area), Tokyo Monorail, Aoimori, IGR, Sendai Airport
 *    Transit and the Nikko / Kinugawa through trains — Sanriku, Hokuetsu Express and Echigo Tokimeki are not
 *    on its list; not the South Hokkaido Railway; Tokyo ⇄ Shin-Hakodate-Hokuto round trip "approximately
 *    ¥48,000". JR Hokkaido's 28 Jan 2026 joint-pass PDF gives the same ¥40,000 / 6 days.
 *  - eki-net "新幹線eチケット（通常期）" price tables for purchases from 14 March 2026 (fare + reserved
 *    express charge, adult, one way): pr_tohoku_hokkaido_hayabusa_normal.pdf (Sendai ¥11,430, Shin-Aomori
 *    ¥17,910, Shin-Hakodate-Hokuto ¥24,000), pr_akita_normal.pdf (Akita ¥18,260), pr_joetsu_normal.pdf
 *    (Niigata ¥10,780), pr_hokuriku_normal.pdf (Karuizawa ¥5,930, Nagano ¥8,250, Jōetsumyōkō ¥9,460).
 * No Klook price appears.
 */

export const EAST_EXTRAS_CHECKED_ISO = "2026-12-16";

const PASS_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const TERMS_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass_terms.html";
const HOKKAIDO_URL = "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html";
const EKI_BASE = "https://www.eki-net.com/top/e-ticket/pdf/";
const EKI = {
  tohoku: `${EKI_BASE}pr_tohoku_hokkaido_hayabusa_normal.pdf`,
  akita: `${EKI_BASE}pr_akita_normal.pdf`,
  joetsu: `${EKI_BASE}pr_joetsu_normal.pdf`,
  hokuriku: `${EKI_BASE}pr_hokuriku_normal.pdf`,
};

type Loc = "en" | TranslatedLocale;

const PASS5 = 35000;
const PASS10 = 50000;
const HOKKAIDO_PASS = 40000;
// One way, fare + reserved express charge, adult, regular season (eki-net, from 14 Mar 2026).
const F = {
  sendai: 11430,
  sendaiAomori: 11440,
  aomori: 17910,
  akita: 18260,
  niigata: 10780,
  nagano: 8250,
  joetsumyoko: 9460,
  karuizawa: 5930,
  hakodate: 24000,
};
const LOOP = F.sendai + F.sendaiAomori + F.aomori; // 40,780
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const save = (n: number) => yen(n - PASS5);
const lose = (n: number) => yen(PASS5 - n);

/*
 * Price part (task jtk-20261230-R01), read by node fetch / pdfjs on 30 December 2026:
 *  - eastpass.html: adult (12+) ¥35,000 / child (6–11) ¥17,500 for 5 days, ¥50,000 / ¥25,000 for 10 days;
 *    "Children under 6 years old who do not require seat reservations do not need a pass"; "Youth fares
 *    (including student discount) are not offered for this pass"; one JR EAST PASS at a time.
 *  - The four eki-net tables above, re-read: every one-way figure in F unchanged.
 * Returns needed = the smallest number of Tokyo round trips whose ticket total reaches the pass price.
 */
export const EAST_PRICE_CHECKED_ISO = "2026-12-30";
const PER_DAY5 = PASS5 / 5;
const PER_DAY10 = PASS10 / 10;
const RETURN_LEGS = [
  ["aomori", F.aomori],
  ["akita", F.akita],
  ["sendai", F.sendai],
  ["niigata", F.niigata],
  ["joetsumyoko", F.joetsumyoko],
  ["nagano", F.nagano],
  ["karuizawa", F.karuizawa],
] as const;
const returnsNeeded = (oneWay: number, pass: number) => Math.ceil(pass / (oneWay * 2));

type PriceCopy = {
  label: string;
  h2: string;
  lead: string;
  head: readonly string[];
  rows: readonly (readonly string[])[];
  h3: string;
  retLead: string;
  retHead: readonly string[];
  dest: Record<(typeof RETURN_LEGS)[number][0], string>;
  times: (n: number) => string;
  note: string;
};

const P: Record<Loc, PriceCopy> = {
  en: {
    label: "Price",
    h2: "How Much Does the JR East Pass Cost in 2026?",
    lead: `${yen(PASS5)} for 5 consecutive days (${yen(PER_DAY5)} a day) or ${yen(PASS10)} for 10 (${yen(PER_DAY10)} a day). Children aged 6 to 11 pay half, under-sixes who do not need a reserved seat need no pass, and there is no student or youth price. The pass pays once the shinkansen tickets it replaces cost more than the pass — one Tokyo return to Aomori or Akita, or two to Sendai or Niigata.`,
    head: ["", "Adult (12+)", "Child (6–11)", "Per day (adult)", "Note"],
    rows: [
      ["5 consecutive days", yen(PASS5), "¥17,500", yen(PER_DAY5), "Starts on the day you choose"],
      ["10 consecutive days", yen(PASS10), "¥25,000", yen(PER_DAY10), `${yen(PASS10 - PASS5)} more than the 5-day pass for twice the days`],
      ["Under 6", "—", "Free", "—", "No pass needed if the child does not need a reserved seat"],
      ["Student or youth price", "None", "None", "—", "JR East offers no youth or student discount on this pass"],
      ["Who can buy it", "Non-Japanese passport", "Non-Japanese passport", "—", "Foreign residents included; one JR East Pass per person at a time"],
    ],
    h3: "How many return trips from Tokyo pay for the JR East Pass?",
    retLead: "Count the shinkansen returns from Tokyo on your plan. The table shows how many returns to one destination it takes before single tickets cost more than the pass.",
    retHead: ["Tokyo ⇄", "One way", "Return", "Returns to beat 5-day (¥35,000)", "Returns to beat 10-day (¥50,000)"],
    dest: {
      aomori: "Shin-Aomori (Hayabusa)",
      akita: "Akita (Komachi)",
      sendai: "Sendai (Hayabusa)",
      niigata: "Niigata (Toki)",
      joetsumyoko: "Jōetsumyōkō (Hokuriku)",
      nagano: "Nagano (Hokuriku)",
      karuizawa: "Karuizawa (Hokuriku)",
    },
    times: (n) => (n === 1 ? "1 return" : `${n} returns`),
    note: "One-way fare + reserved express charge, adult, regular season, from JR East's eki-net tables for purchases from 14 March 2026. Mixed trips work the same way: add up the legs and compare with the pass.",
  },
  ko: {
    label: "가격",
    h2: "2026년 JR 동일본 패스는 얼마인가요?",
    lead: `연속 5일 ${yen(PASS5)}(하루 ${yen(PER_DAY5)}), 연속 10일 ${yen(PASS10)}(하루 ${yen(PER_DAY10)})입니다. 6~11세 어린이는 반값, 지정석이 필요 없는 6세 미만은 패스가 필요 없고, 학생·청소년 할인은 없습니다. 패스 대신 살 신칸센 승차권이 패스 가격보다 비싸지면 이득입니다 — 도쿄에서 아오모리·아키타 왕복 1회, 센다이·니가타 왕복 2회가 기준입니다.`,
    head: ["", "성인(12세 이상)", "어린이(6~11세)", "하루당(성인)", "비고"],
    rows: [
      ["연속 5일", yen(PASS5), "¥17,500", yen(PER_DAY5), "원하는 날짜부터 시작"],
      ["연속 10일", yen(PASS10), "¥25,000", yen(PER_DAY10), `5일권보다 ${yen(PASS10 - PASS5)} 더 내면 기간이 2배`],
      ["6세 미만", "—", "무료", "—", "지정석이 필요 없으면 패스 불필요"],
      ["학생·청소년 요금", "없음", "없음", "—", "JR 동일본은 이 패스에 학생·청소년 할인을 두지 않습니다"],
      ["구매 자격", "일본 외 여권", "일본 외 여권", "—", "일본 거주 외국인 포함, 1인당 같은 기간에 1장만"],
    ],
    h3: "도쿄에서 몇 번 왕복하면 JR 동일본 패스 본전을 뽑나요?",
    retLead: "일정에 있는 도쿄발 신칸센 왕복 횟수를 세어 보세요. 한 목적지로 몇 번 왕복해야 개별 승차권이 패스보다 비싸지는지 정리했습니다.",
    retHead: ["도쿄 ⇄", "편도", "왕복", "5일권(¥35,000)을 넘는 왕복 횟수", "10일권(¥50,000)을 넘는 왕복 횟수"],
    dest: {
      aomori: "신아오모리(하야부사)",
      akita: "아키타(고마치)",
      sendai: "센다이(하야부사)",
      niigata: "니가타(도키)",
      joetsumyoko: "조에쓰묘코(호쿠리쿠)",
      nagano: "나가노(호쿠리쿠)",
      karuizawa: "가루이자와(호쿠리쿠)",
    },
    times: (n) => `왕복 ${n}회`,
    note: "편도 운임 + 지정석 특급요금, 성인, 통상기, 2026년 3월 14일 구매분부터의 JR 동일본 eki-net 가격표 기준. 여러 목적지를 섞어도 같은 방식으로 구간 합계를 패스 가격과 비교하면 됩니다.",
  },
  "zh-tw": {
    label: "價格",
    h2: "2026年JR東日本鐵路周遊券多少錢？",
    lead: `連續5日 ${yen(PASS5)}（每天 ${yen(PER_DAY5)}），連續10日 ${yen(PASS10)}（每天 ${yen(PER_DAY10)}）。6～11歲兒童半價，不需要指定席的未滿6歲兒童不用買券，沒有學生・青年優惠。只要原本要買的新幹線車票超過周遊券價格就划算——從東京到青森或秋田來回1次，到仙台或新潟來回2次。`,
    head: ["", "成人（12歲以上）", "兒童（6～11歲）", "每天（成人）", "備註"],
    rows: [
      ["連續5日", yen(PASS5), "¥17,500", yen(PER_DAY5), "從自選日期開始"],
      ["連續10日", yen(PASS10), "¥25,000", yen(PER_DAY10), `比5日券多 ${yen(PASS10 - PASS5)}，天數加倍`],
      ["未滿6歲", "—", "免費", "—", "不需要指定席則不用買券"],
      ["學生・青年價", "無", "無", "—", "JR東日本此券沒有學生・青年優惠"],
      ["購買資格", "非日本護照", "非日本護照", "—", "含在日外國居民；每人同一期間限1張"],
    ],
    h3: "從東京來回幾次，JR東日本鐵路周遊券才回本？",
    retLead: "數一數行程中從東京出發的新幹線來回次數。下表列出往同一目的地要來回幾次，單買車票才會比周遊券貴。",
    retHead: ["東京 ⇄", "單程", "來回", "超過5日券（¥35,000）所需來回次數", "超過10日券（¥50,000）所需來回次數"],
    dest: {
      aomori: "新青森（隼號）",
      akita: "秋田（小町號）",
      sendai: "仙台（隼號）",
      niigata: "新潟（朱鷺號）",
      joetsumyoko: "上越妙高（北陸）",
      nagano: "長野（北陸）",
      karuizawa: "輕井澤（北陸）",
    },
    times: (n) => `來回${n}次`,
    note: "單程運費＋指定席特急費，成人，平常期，依JR東日本eki-net 2026年3月14日起購買的價格表。多個目的地混搭時，同樣把各段相加後和周遊券比較即可。",
  },
  "zh-cn": {
    label: "价格",
    h2: "2026年JR东日本铁路周游券多少钱？",
    lead: `连续5日 ${yen(PASS5)}（每天 ${yen(PER_DAY5)}），连续10日 ${yen(PASS10)}（每天 ${yen(PER_DAY10)}）。6～11岁儿童半价，不需要指定席的未满6岁儿童不用买券，没有学生・青年优惠。只要原本要买的新干线车票超过周游券价格就划算——从东京到青森或秋田往返1次，到仙台或新潟往返2次。`,
    head: ["", "成人（12岁以上）", "儿童（6～11岁）", "每天（成人）", "备注"],
    rows: [
      ["连续5日", yen(PASS5), "¥17,500", yen(PER_DAY5), "从自选日期开始"],
      ["连续10日", yen(PASS10), "¥25,000", yen(PER_DAY10), `比5日券多 ${yen(PASS10 - PASS5)}，天数翻倍`],
      ["未满6岁", "—", "免费", "—", "不需要指定席则不用买券"],
      ["学生・青年价", "无", "无", "—", "JR东日本此券没有学生・青年优惠"],
      ["购买资格", "非日本护照", "非日本护照", "—", "含在日外国居民；每人同一期间限1张"],
    ],
    h3: "从东京往返几次，JR东日本铁路周游券才回本？",
    retLead: "数一数行程中从东京出发的新干线往返次数。下表列出去同一目的地要往返几次，单买车票才会比周游券贵。",
    retHead: ["东京 ⇄", "单程", "往返", "超过5日券（¥35,000）所需往返次数", "超过10日券（¥50,000）所需往返次数"],
    dest: {
      aomori: "新青森（隼号）",
      akita: "秋田（小町号）",
      sendai: "仙台（隼号）",
      niigata: "新潟（朱鹭号）",
      joetsumyoko: "上越妙高（北陆）",
      nagano: "长野（北陆）",
      karuizawa: "轻井泽（北陆）",
    },
    times: (n) => `往返${n}次`,
    note: "单程运费＋指定席特急费，成人，平常期，依据JR东日本eki-net 2026年3月14日起购买的价格表。多个目的地混搭时，同样把各段相加后和周游券比较即可。",
  },
  th: {
    label: "ราคา",
    h2: "JR EAST PASS ปี 2026 ราคาเท่าไร?",
    lead: `ต่อเนื่อง 5 วัน ${yen(PASS5)} (วันละ ${yen(PER_DAY5)}) หรือ 10 วัน ${yen(PASS10)} (วันละ ${yen(PER_DAY10)}) เด็กอายุ 6–11 ปีจ่ายครึ่งราคา เด็กต่ำกว่า 6 ปีที่ไม่ต้องใช้ที่นั่งจองไม่ต้องมีพาส และไม่มีราคานักเรียนหรือเยาวชน พาสคุ้มเมื่อค่าตั๋วชินคันเซ็นที่ต้องซื้อแทนแพงกว่าราคาพาส — จากโตเกียวไป-กลับอาโอโมริหรืออาคิตะ 1 ครั้ง หรือเซ็นไดหรือนีงาตะ 2 ครั้ง`,
    head: ["", "ผู้ใหญ่ (12 ปีขึ้นไป)", "เด็ก (6–11 ปี)", "ต่อวัน (ผู้ใหญ่)", "หมายเหตุ"],
    rows: [
      ["ต่อเนื่อง 5 วัน", yen(PASS5), "¥17,500", yen(PER_DAY5), "เริ่มวันที่เลือกเอง"],
      ["ต่อเนื่อง 10 วัน", yen(PASS10), "¥25,000", yen(PER_DAY10), `แพงกว่าพาส 5 วัน ${yen(PASS10 - PASS5)} แต่ได้จำนวนวันเป็น 2 เท่า`],
      ["ต่ำกว่า 6 ปี", "—", "ฟรี", "—", "ไม่ต้องมีพาสถ้าไม่ต้องใช้ที่นั่งจอง"],
      ["ราคานักเรียน/เยาวชน", "ไม่มี", "ไม่มี", "—", "JR East ไม่มีส่วนลดนักเรียนหรือเยาวชนสำหรับพาสนี้"],
      ["ผู้มีสิทธิ์ซื้อ", "พาสปอร์ตที่ไม่ใช่ญี่ปุ่น", "พาสปอร์ตที่ไม่ใช่ญี่ปุ่น", "—", "รวมชาวต่างชาติที่พำนักในญี่ปุ่น ถือได้คนละ 1 ใบในช่วงเวลาเดียวกัน"],
    ],
    h3: "ต้องนั่งไป-กลับจากโตเกียวกี่ครั้ง JR EAST PASS ถึงคุ้ม?",
    retLead: "นับจำนวนเที่ยวไป-กลับชินคันเซ็นจากโตเกียวในแผนของคุณ ตารางนี้แสดงว่าต้องไป-กลับจุดหมายเดียวกันกี่ครั้ง ตั๋วแยกถึงจะแพงกว่าพาส",
    retHead: ["โตเกียว ⇄", "เที่ยวเดียว", "ไป-กลับ", "ไป-กลับกี่ครั้งจึงเกินพาส 5 วัน (¥35,000)", "ไป-กลับกี่ครั้งจึงเกินพาส 10 วัน (¥50,000)"],
    dest: {
      aomori: "ชินอาโอโมริ (ฮายาบุสะ)",
      akita: "อาคิตะ (โคมาจิ)",
      sendai: "เซ็นได (ฮายาบุสะ)",
      niigata: "นีงาตะ (โทกิ)",
      joetsumyoko: "โจเอ็ตสึเมียวโค (โฮคุริคุ)",
      nagano: "นากาโนะ (โฮคุริคุ)",
      karuizawa: "คารุอิซาวะ (โฮคุริคุ)",
    },
    times: (n) => `ไป-กลับ ${n} ครั้ง`,
    note: "ค่าโดยสารเที่ยวเดียว + ค่าด่วนพิเศษที่นั่งจอง ผู้ใหญ่ ช่วงปกติ จากตารางราคา eki-net ของ JR East สำหรับการซื้อตั้งแต่ 14 มีนาคม 2026 ถ้าไปหลายจุดหมาย ให้รวมค่าตั๋วแต่ละช่วงแล้วเทียบกับราคาพาสแบบเดียวกัน",
  },
};

/** Break-even rows, shared by every edition: [route key, ticket total]. */
const R = {
  loop: LOOP,
  aomori: F.aomori * 2,
  akita: F.akita * 2,
  sendaiNiigata: (F.sendai + F.niigata) * 2,
  niigataNagano: (F.niigata + F.nagano) * 2,
  sendai: F.sendai * 2,
  niigata: F.niigata * 2,
  joetsumyoko: F.joetsumyoko * 2,
  nagano: F.nagano * 2,
  karuizawa: F.karuizawa * 2,
  hakodate: F.hakodate * 2,
};

const T = {
  en: {
    coverLabel: "Coverage",
    coverH2: "What Does the JR East Pass Cover?",
    coverLead: `Every JR East train in ordinary cars, reserved or not: five shinkansen lines out to Shin-Aomori, Akita, Shinjō, Niigata and Jōetsumyōkō, seven partner railways, the JR–Tobu expresses to Nikko and Kinugawa-Onsen, and JR buses in the area. It does not cover the Tokaido or Hokkaido shinkansen, Izu Kyuko, Fujikyu, the subway or highway buses, and Green Car or GranClass seats cost extra.`,
    coverHead: ["", "✓ Covered", "✗ Not covered", "¥ Extra charge"],
    cover: [
      ["The answer", "Every JR East line (incl. BRT) + 7 partner railways + the JR–Tobu Nikko / Kinugawa expresses + JR local buses", "Tokaido and Hokkaido shinkansen, Hokuriku Shinkansen past Jōetsumyōkō, Izu Kyuko, Fujikyu, subways, highway buses", "Green Car, GranClass, sleeper and private compartments"],
      ["Shinkansen", "Tohoku (Tokyo–Shin-Aomori, Hayabusa included), Akita (Komachi, to Akita), Yamagata (Tsubasa, to Shinjō), Joetsu (Toki, to Niigata; GALA Yuzawa in winter and spring), Hokuriku (Tokyo–Karuizawa–Nagano–Jōetsumyōkō)", "Tokaido (JR Central), Hokkaido Shinkansen past Shin-Aomori, Hokuriku Shinkansen past Jōetsumyōkō (Toyama, Kanazawa)", "Green Car, GranClass"],
      ["JR East limited express and local trains", "Narita Express, Hitachi, Tokiwa, Azusa, Kaiji, Odoriko and every rapid and local train, Tokyo's JR lines included", "The Fujikyu section of the Fuji Excursion (Ōtsuki–Kawaguchiko), Izu Kyuko past Itō", "Green Car"],
      ["Nikko and Kinugawa", "Reserved ordinary seats on the Nikko, Kinugawa and SPACIA Kinugawa through trains from JR; Tobu local trains Shimo-imaichi–Tōbu-Nikkō and Kinugawa-Onsen", "Tobu limited expresses that start and end on Tobu (e.g. from Asakusa); Tobu local trains between Kurihashi and Shimo-imaichi", "—"],
      ["Partner railways", "Tokyo Monorail, Aoimori Railway, IGR Iwate Galaxy, Sendai Airport Transit, Sanriku Railway, Hokuetsu Express, Echigo Tokimeki (Naoetsu–Arai only)", "Izu Kyuko, Fujikyu and other private railways", "—"],
      ["Buses and city transport", "JR buses inside the area", "Highway buses and some JR route buses; Tokyo Metro and Toei subway (not on JR East's list)", "—"],
      ["Seats", "Ordinary-car reserved and non-reserved seats; seat reservations at no charge", "Only one JR East Pass at a time (no overlapping passes)", "Green Car, GranClass, sleeper, private compartment"],
      ["Extras", "10% off the JR Rent-A-Car base price with JR East's promo code, at select locations", "Refunds only if unused and still valid, minus a 10% fee", "—"],
    ],
    coverNote: "Edge of the area on JR East's map: Shin-Aomori and Ōminato in the north, Akita, Shinjō, Niigata, Jōetsumyōkō, Matsumoto, Itō and Chōshi.",
    ctaLead: "The pass first, then the trips at the other end of the line:",
    passCta: "Book the JR East Pass on Klook →",
    tourLead: "Tours and stays the pass reaches — Ginzan Onsen and Zao from Sendai, Nikko and Karuizawa from Tokyo:",
    tours: ["Ginzan Onsen & Zao day tour from Sendai →", "Zao & Ginzan 2-day tour from Tokyo →", "Nikko day tour from Tokyo →", "Karuizawa shinkansen day trip →"],
    hotels: ["Sendai hotels →", "Zao Onsen hotels →", "Ginzan Onsen ryokan →"],
    esimCta: "Klook Japan eSIM →",
    worthLabel: "Break-even",
    worthH2: "Is the JR East Pass Worth It for Tokyo to Aomori?",
    worthLead: `Only just on a plain return: Tokyo ⇄ Shin-Aomori is ${yen(R.aomori)} on single tickets, ${save(R.aomori)} more than the ${yen(PASS5)} 5-day pass. Add one stop — Tokyo → Sendai → Shin-Aomori → Tokyo — and tickets reach ${yen(R.loop)}, so the pass saves ${save(R.loop)}. A return to Sendai, Niigata or Nagano alone does not pay.`,
    worthHead: ["Trip (adult, regular season)", "Single tickets", "5-day pass", "Result"],
    worth: [
      ["The answer: Tokyo → Sendai → Shin-Aomori → Tokyo", yen(R.loop), yen(PASS5), `✓ Pass saves ${save(R.loop)}`],
      ["Tokyo ⇄ Shin-Aomori (Hayabusa)", yen(R.aomori), yen(PASS5), `✓ Pass saves ${save(R.aomori)}`],
      ["Tokyo ⇄ Akita (Komachi)", yen(R.akita), yen(PASS5), `✓ Pass saves ${save(R.akita)}`],
      ["Tokyo ⇄ Sendai, then Tokyo ⇄ Niigata", yen(R.sendaiNiigata), yen(PASS5), `✓ Pass saves ${save(R.sendaiNiigata)}`],
      ["Tokyo ⇄ Niigata, then Tokyo ⇄ Nagano", yen(R.niigataNagano), yen(PASS5), `✓ Pass saves ${save(R.niigataNagano)}`],
      ["Tokyo ⇄ Sendai", yen(R.sendai), yen(PASS5), `✗ Tickets ${lose(R.sendai)} cheaper`],
      ["Tokyo ⇄ Niigata (Toki)", yen(R.niigata), yen(PASS5), `✗ Tickets ${lose(R.niigata)} cheaper`],
      ["Tokyo ⇄ Jōetsumyōkō (end of the Hokuriku section)", yen(R.joetsumyoko), yen(PASS5), `✗ Tickets ${lose(R.joetsumyoko)} cheaper`],
      ["Tokyo ⇄ Nagano", yen(R.nagano), yen(PASS5), `✗ Tickets ${lose(R.nagano)} cheaper`],
      ["Tokyo ⇄ Karuizawa", yen(R.karuizawa), yen(PASS5), "✗ Tickets or the ¥16,000 JR Tokyo Wide Pass"],
    ],
    worthNote: `One-way fare + reserved express charge, adult, regular season, from JR East's eki-net tables for purchases from 14 March 2026: Sendai ${yen(F.sendai)}, Sendai–Shin-Aomori ${yen(F.sendaiAomori)}, Shin-Aomori ${yen(F.aomori)}, Akita ${yen(F.akita)}, Niigata ${yen(F.niigata)}, Nagano ${yen(F.nagano)}, Jōetsumyōkō ${yen(F.joetsumyoko)}, Karuizawa ${yen(F.karuizawa)} from Tokyo. Peak-season charges add ¥200–¥400 per leg. The 10-day pass (${yen(PASS10)}) needs ${yen(PASS10)} of tickets.`,
    hkLabel: "Hokkaido",
    hkH2: "Which Is Better, the JR East Pass or the JR East-South Hokkaido Rail Pass?",
    hkLead: `If the trip crosses to Hakodate or Sapporo, the ${yen(HOKKAIDO_PASS)} 6-day JR East-South Hokkaido Rail Pass: Tokyo ⇄ Shin-Hakodate-Hokuto alone is ${yen(R.hakodate)} on tickets, and the JR East Pass stops at Shin-Aomori. If it stays on Honshu, the ${yen(PASS5)} JR East Pass is ${yen(HOKKAIDO_PASS - PASS5)} cheaper and also covers the Sanriku Railway, Hokuetsu Express and Echigo Tokimeki.`,
    hkHead: ["", "JR East Pass", "JR East-South Hokkaido Rail Pass"],
    hk: [
      ["The answer", "Staying on Honshu (Tohoku, Niigata, Nagano)", "Going on to Hakodate, Sapporo or Otaru"],
      ["Price (adult / child)", `${yen(PASS5)} / ¥17,500 (5 days); ${yen(PASS10)} / ¥25,000 (10 days)`, `${yen(HOKKAIDO_PASS)} / ¥20,000 (6 days)`],
      ["Days", "5 or 10 consecutive", "6 consecutive"],
      ["Hokkaido Shinkansen and JR Hokkaido (Hakodate, Sapporo, Otaru area)", "✗", "✓"],
      ["JR East lines, Tokyo Monorail, Aoimori, IGR, Sendai Airport Transit, Nikko / Kinugawa through trains", "✓", "✓"],
      ["Sanriku Railway, Hokuetsu Express, Echigo Tokimeki (Naoetsu–Arai)", "✓", "✗ Not on its list"],
      ["Tokyo ⇄ Shin-Hakodate-Hokuto round trip (tickets ¥48,000)", "✗ Not valid past Shin-Aomori", `✓ Pass saves ${yen(R.hakodate - HOKKAIDO_PASS)}`],
    ],
    hkNote: "Neither pass covers the Tokaido Shinkansen; the South Hokkaido pass also excludes the South Hokkaido Railway. Both are for non-Japanese passport holders.",
    lastChecked: "Last checked",
    srcPass: "JR East, JR EAST PASS",
    srcTerms: "travel terms",
    srcHk: "JR East, JR East-South Hokkaido Rail Pass",
    srcEki: "eki-net price tables",
  },
  ko: {
    coverLabel: "이용 범위",
    coverH2: "JR 동일본 패스로 무엇을 탈 수 있나요?",
    coverLead: `JR 동일본의 모든 열차 보통차(지정석·자유석)를 탈 수 있습니다. 신아오모리·아키타·신조·니가타·조에쓰묘코까지 가는 신칸센 5개 노선, 제휴 철도 7곳, 닛코·기누가와온센행 JR·도부 직통 특급, 구역 내 JR 버스가 포함됩니다. 도카이도·홋카이도 신칸센, 이즈큐, 후지큐, 지하철, 고속버스는 포함되지 않으며 그린차·그랑클래스는 별도 요금입니다.`,
    coverHead: ["", "✓ 이용 가능", "✗ 이용 불가", "¥ 별도 요금"],
    cover: [
      ["결론", "JR 동일본 전 노선(BRT 포함) + 제휴 철도 7곳 + JR·도부 직통 특급(닛코·기누가와) + 구역 내 JR 버스", "도카이도·홋카이도 신칸센, 조에쓰묘코 이후 호쿠리쿠 신칸센, 이즈큐, 후지큐, 지하철, 고속버스", "그린차, 그랑클래스, 침대차·개인실"],
      ["신칸센", "도호쿠(도쿄–신아오모리, 하야부사 포함), 아키타(고마치, 아키타까지), 야마가타(쓰바사, 신조까지), 조에쓰(도키, 니가타까지; 갈라유자와는 겨울·봄), 호쿠리쿠(도쿄–가루이자와–나가노–조에쓰묘코)", "도카이도(JR 도카이), 신아오모리 이후 홋카이도 신칸센, 조에쓰묘코 이후 호쿠리쿠 신칸센(도야마·가나자와)", "그린차, 그랑클래스"],
      ["JR 동일본 특급·보통열차", "나리타 익스프레스, 히타치, 도키와, 아즈사, 가이지, 오도리코와 모든 쾌속·보통열차(도쿄 시내 JR 포함)", "후지 익스커션의 후지큐 구간(오쓰키–가와구치코), 이토 이후 이즈큐", "그린차"],
      ["닛코·기누가와", "JR에서 직통하는 닛코·기누가와·스페이시아 기누가와 보통차 지정석; 도부 보통열차 시모이마이치–도부닛코·기누가와온센", "도부 역에서 출발·도착하는 도부 특급(예: 아사쿠사발); 구리하시–시모이마이치 도부 보통열차", "—"],
      ["제휴 철도", "도쿄 모노레일, 아오이모리 철도, IGR 이와테 은하철도, 센다이 공항 철도, 산리쿠 철도, 호쿠에쓰 급행, 에치고 도키메키(나오에쓰–아라이만)", "이즈큐, 후지큐 등 기타 사철", "—"],
      ["버스·시내 교통", "구역 내 JR 버스", "고속버스와 일부 JR 노선버스; 도쿄 메트로·도에이 지하철(JR 동일본 목록에 없음)", "—"],
      ["좌석", "보통차 지정석·자유석, 좌석 지정 무료", "같은 기간에 패스는 1장만(기간 중복 구매 불가)", "그린차, 그랑클래스, 침대차, 개인실"],
      ["부가 혜택", "지정 영업소에서 JR 동일본 프로모션 코드로 JR 렌터카 기본요금 10% 할인", "환불은 미사용·유효기간 내만, 수수료 10% 공제", "—"],
    ],
    coverNote: "JR 동일본 노선도상 구역 끝: 북쪽 신아오모리·오미나토, 아키타, 신조, 니가타, 조에쓰묘코, 마쓰모토, 이토, 조시.",
    ctaLead: "패스를 먼저, 그다음 노선 끝의 여행을:",
    passCta: "Klook에서 JR 동일본 패스 보기 →",
    tourLead: "패스로 갈 수 있는 투어와 숙소 — 센다이발 긴잔온센·자오, 도쿄발 닛코·가루이자와:",
    tours: ["센다이발 긴잔온센·자오 당일 투어 →", "도쿄발 자오·긴잔 1박 2일 투어 →", "도쿄발 닛코 당일 투어 →", "가루이자와 신칸센 당일 여행 →"],
    hotels: ["센다이 호텔 →", "자오온센 호텔 →", "긴잔온센 료칸 →"],
    esimCta: "Klook 일본 eSIM →",
    worthLabel: "손익분기",
    worthH2: "도쿄–아오모리라면 JR 동일본 패스가 이득인가요?",
    worthLead: `단순 왕복이면 겨우 이득입니다. 도쿄 ⇄ 신아오모리는 개별 승차권으로 ${yen(R.aomori)}로 5일권 ${yen(PASS5)}보다 ${save(R.aomori)} 비쌉니다. 센다이를 한 번 들르면(도쿄 → 센다이 → 신아오모리 → 도쿄) ${yen(R.loop)}가 되어 패스가 ${save(R.loop)} 이득입니다. 센다이·니가타·나가노 왕복만이라면 이득이 아닙니다.`,
    worthHead: ["여정(성인, 통상기)", "개별 승차권", "5일권", "결과"],
    worth: [
      ["결론: 도쿄 → 센다이 → 신아오모리 → 도쿄", yen(R.loop), yen(PASS5), `✓ 패스가 ${save(R.loop)} 이득`],
      ["도쿄 ⇄ 신아오모리(하야부사)", yen(R.aomori), yen(PASS5), `✓ 패스가 ${save(R.aomori)} 이득`],
      ["도쿄 ⇄ 아키타(고마치)", yen(R.akita), yen(PASS5), `✓ 패스가 ${save(R.akita)} 이득`],
      ["도쿄 ⇄ 센다이 + 도쿄 ⇄ 니가타", yen(R.sendaiNiigata), yen(PASS5), `✓ 패스가 ${save(R.sendaiNiigata)} 이득`],
      ["도쿄 ⇄ 니가타 + 도쿄 ⇄ 나가노", yen(R.niigataNagano), yen(PASS5), `✓ 패스가 ${save(R.niigataNagano)} 이득`],
      ["도쿄 ⇄ 센다이", yen(R.sendai), yen(PASS5), `✗ 승차권이 ${lose(R.sendai)} 저렴`],
      ["도쿄 ⇄ 니가타(도키)", yen(R.niigata), yen(PASS5), `✗ 승차권이 ${lose(R.niigata)} 저렴`],
      ["도쿄 ⇄ 조에쓰묘코(호쿠리쿠 구간 끝)", yen(R.joetsumyoko), yen(PASS5), `✗ 승차권이 ${lose(R.joetsumyoko)} 저렴`],
      ["도쿄 ⇄ 나가노", yen(R.nagano), yen(PASS5), `✗ 승차권이 ${lose(R.nagano)} 저렴`],
      ["도쿄 ⇄ 가루이자와", yen(R.karuizawa), yen(PASS5), "✗ 승차권 또는 ¥16,000 JR 도쿄 와이드 패스"],
    ],
    worthNote: `편도 운임 + 지정석 특급요금, 성인, 통상기, 2026년 3월 14일 구매분부터의 JR 동일본 eki-net 가격표 기준(도쿄발): 센다이 ${yen(F.sendai)}, 센다이–신아오모리 ${yen(F.sendaiAomori)}, 신아오모리 ${yen(F.aomori)}, 아키타 ${yen(F.akita)}, 니가타 ${yen(F.niigata)}, 나가노 ${yen(F.nagano)}, 조에쓰묘코 ${yen(F.joetsumyoko)}, 가루이자와 ${yen(F.karuizawa)}. 성수기에는 구간당 ¥200–¥400 비쌉니다. 10일권(${yen(PASS10)})은 승차권 ${yen(PASS10)}어치가 필요합니다.`,
    hkLabel: "홋카이도",
    hkH2: "JR 동일본 패스와 JR 동일본·남홋카이도 레일 패스 중 무엇이 나은가요?",
    hkLead: `하코다테나 삿포로까지 간다면 ${yen(HOKKAIDO_PASS)}(6일) JR 동일본·남홋카이도 레일 패스입니다. 도쿄 ⇄ 신하코다테호쿠토 왕복만으로 승차권 ${yen(R.hakodate)}이고, JR 동일본 패스는 신아오모리까지입니다. 혼슈 안이라면 ${yen(PASS5)} JR 동일본 패스가 ${yen(HOKKAIDO_PASS - PASS5)} 저렴하고 산리쿠 철도·호쿠에쓰 급행·에치고 도키메키도 탈 수 있습니다.`,
    hkHead: ["", "JR 동일본 패스", "JR 동일본·남홋카이도 레일 패스"],
    hk: [
      ["결론", "혼슈 안(도호쿠·니가타·나가노)", "하코다테·삿포로·오타루까지"],
      ["가격(성인/어린이)", `${yen(PASS5)} / ¥17,500(5일); ${yen(PASS10)} / ¥25,000(10일)`, `${yen(HOKKAIDO_PASS)} / ¥20,000(6일)`],
      ["기간", "연속 5일 또는 10일", "연속 6일"],
      ["홋카이도 신칸센·JR 홋카이도(하코다테·삿포로·오타루 지역)", "✗", "✓"],
      ["JR 동일본 노선, 도쿄 모노레일, 아오이모리, IGR, 센다이 공항 철도, 닛코·기누가와 직통 특급", "✓", "✓"],
      ["산리쿠 철도, 호쿠에쓰 급행, 에치고 도키메키(나오에쓰–아라이)", "✓", "✗ 목록에 없음"],
      ["도쿄 ⇄ 신하코다테호쿠토 왕복(승차권 ¥48,000)", "✗ 신아오모리 이후 불가", `✓ 패스가 ${yen(R.hakodate - HOKKAIDO_PASS)} 이득`],
    ],
    hkNote: "두 패스 모두 도카이도 신칸센은 불가하며, 남홋카이도 패스는 도난 이사리비 철도도 불가합니다. 둘 다 일본 외 여권 소지자용입니다.",
    lastChecked: "최종 확인",
    srcPass: "JR 동일본, JR EAST PASS",
    srcTerms: "이용 약관",
    srcHk: "JR 동일본, JR East-South Hokkaido Rail Pass",
    srcEki: "eki-net 가격표",
  },
  "zh-tw": {
    coverLabel: "適用範圍",
    coverH2: "JR東日本鐵路周遊券可以搭什麼？",
    coverLead: `可搭乘JR東日本所有列車的普通車（指定席・自由席）：通往新青森、秋田、新庄、新潟、上越妙高的5條新幹線、7家合作鐵路、往日光・鬼怒川溫泉的JR・東武直通特急，以及區域內的JR巴士。不含東海道・北海道新幹線、伊豆急行、富士急行、地鐵與高速巴士，綠色車廂・GranClass需另付費。`,
    coverHead: ["", "✓ 可搭乘", "✗ 不可搭乘", "¥ 需另付費"],
    cover: [
      ["結論", "JR東日本全線（含BRT）＋7家合作鐵路＋JR・東武直通特急（日光・鬼怒川）＋區域內JR巴士", "東海道・北海道新幹線、上越妙高以西的北陸新幹線、伊豆急行、富士急行、地鐵、高速巴士", "綠色車廂、GranClass、臥鋪・包廂"],
      ["新幹線", "東北（東京–新青森，含隼號）、秋田（小町號，至秋田）、山形（翼號，至新庄）、上越（朱鷺號，至新潟；GALA湯澤限冬春）、北陸（東京–輕井澤–長野–上越妙高）", "東海道（JR東海）、新青森以北的北海道新幹線、上越妙高以西的北陸新幹線（富山・金澤）", "綠色車廂、GranClass"],
      ["JR東日本特急・普通列車", "成田特快、常陸號、常磐號、梓號、甲斐路號、舞孃號及所有快速・普通列車（含東京市區JR）", "富士回遊的富士急行區間（大月–河口湖）、伊東以南的伊豆急行", "綠色車廂"],
      ["日光・鬼怒川", "由JR直通的日光號・鬼怒川號・SPACIA鬼怒川號普通車指定席；東武普通列車下今市–東武日光・鬼怒川溫泉", "起訖皆在東武站的東武特急（如淺草出發）；栗橋–下今市的東武普通列車", "—"],
      ["合作鐵路", "東京單軌電車、青森鐵道、IGR岩手銀河鐵道、仙台機場鐵道、三陸鐵道、北越急行、越後心動鐵道（僅直江津–新井）", "伊豆急行、富士急行等其他私鐵", "—"],
      ["巴士・市區交通", "區域內的JR巴士", "高速巴士與部分JR路線巴士；東京Metro・都營地鐵（不在JR東日本清單內）", "—"],
      ["座位", "普通車指定席・自由席，劃位免費", "同一期間只能持有1張（不可重疊購買）", "綠色車廂、GranClass、臥鋪、包廂"],
      ["附加優惠", "於指定營業所以JR東日本優惠碼享JR租車基本費用9折", "僅未使用且在有效期內可退，扣10%手續費", "—"],
    ],
    coverNote: "JR東日本路線圖上的區域邊界：北至新青森・大湊，秋田、新庄、新潟、上越妙高、松本、伊東、銚子。",
    ctaLead: "先買周遊券，再安排路線終點的行程：",
    passCta: "在Klook查看JR東日本鐵路周遊券 →",
    tourLead: "周遊券到得了的行程與住宿——仙台出發的銀山溫泉・藏王、東京出發的日光・輕井澤：",
    tours: ["仙台出發 銀山溫泉・藏王一日遊 →", "東京出發 藏王・銀山二日遊 →", "東京出發 日光一日遊 →", "輕井澤新幹線一日遊 →"],
    hotels: ["仙台飯店 →", "藏王溫泉飯店 →", "銀山溫泉旅館 →"],
    esimCta: "Klook日本eSIM →",
    worthLabel: "划算點",
    worthH2: "東京到青森用JR東日本鐵路周遊券划算嗎？",
    worthLead: `單純來回勉強划算：東京 ⇄ 新青森單買車票為 ${yen(R.aomori)}，比5日券 ${yen(PASS5)} 多 ${save(R.aomori)}。中途停一站仙台（東京 → 仙台 → 新青森 → 東京）車票達 ${yen(R.loop)}，周遊券省 ${save(R.loop)}。只往返仙台、新潟或長野則不划算。`,
    worthHead: ["行程（成人、平常期）", "單買車票", "5日券", "結果"],
    worth: [
      ["結論：東京 → 仙台 → 新青森 → 東京", yen(R.loop), yen(PASS5), `✓ 周遊券省 ${save(R.loop)}`],
      ["東京 ⇄ 新青森（隼號）", yen(R.aomori), yen(PASS5), `✓ 周遊券省 ${save(R.aomori)}`],
      ["東京 ⇄ 秋田（小町號）", yen(R.akita), yen(PASS5), `✓ 周遊券省 ${save(R.akita)}`],
      ["東京 ⇄ 仙台＋東京 ⇄ 新潟", yen(R.sendaiNiigata), yen(PASS5), `✓ 周遊券省 ${save(R.sendaiNiigata)}`],
      ["東京 ⇄ 新潟＋東京 ⇄ 長野", yen(R.niigataNagano), yen(PASS5), `✓ 周遊券省 ${save(R.niigataNagano)}`],
      ["東京 ⇄ 仙台", yen(R.sendai), yen(PASS5), `✗ 車票便宜 ${lose(R.sendai)}`],
      ["東京 ⇄ 新潟（朱鷺號）", yen(R.niigata), yen(PASS5), `✗ 車票便宜 ${lose(R.niigata)}`],
      ["東京 ⇄ 上越妙高（北陸區間終點）", yen(R.joetsumyoko), yen(PASS5), `✗ 車票便宜 ${lose(R.joetsumyoko)}`],
      ["東京 ⇄ 長野", yen(R.nagano), yen(PASS5), `✗ 車票便宜 ${lose(R.nagano)}`],
      ["東京 ⇄ 輕井澤", yen(R.karuizawa), yen(PASS5), "✗ 單買車票或 ¥16,000 JR東京廣域周遊券"],
    ],
    worthNote: `單程運費＋指定席特急費，成人，平常期，依JR東日本eki-net 2026年3月14日起購買的價格表（東京出發）：仙台 ${yen(F.sendai)}、仙台–新青森 ${yen(F.sendaiAomori)}、新青森 ${yen(F.aomori)}、秋田 ${yen(F.akita)}、新潟 ${yen(F.niigata)}、長野 ${yen(F.nagano)}、上越妙高 ${yen(F.joetsumyoko)}、輕井澤 ${yen(F.karuizawa)}。旺季每段加 ¥200–¥400。10日券（${yen(PASS10)}）需搭滿 ${yen(PASS10)} 的車票才划算。`,
    hkLabel: "北海道",
    hkH2: "JR東日本鐵路周遊券和JR東日本・南北海道鐵路周遊券哪個好？",
    hkLead: `要到函館或札幌，選 ${yen(HOKKAIDO_PASS)}（6日）的JR東日本・南北海道鐵路周遊券：光是東京 ⇄ 新函館北斗來回車票就要 ${yen(R.hakodate)}，而JR東日本鐵路周遊券只到新青森。只在本州旅行的話，${yen(PASS5)} 的JR東日本鐵路周遊券便宜 ${yen(HOKKAIDO_PASS - PASS5)}，還能搭三陸鐵道、北越急行與越後心動鐵道。`,
    hkHead: ["", "JR東日本鐵路周遊券", "JR東日本・南北海道鐵路周遊券"],
    hk: [
      ["結論", "只在本州（東北・新潟・長野）", "要到函館・札幌・小樽"],
      ["價格（成人／兒童）", `${yen(PASS5)} / ¥17,500（5日）；${yen(PASS10)} / ¥25,000（10日）`, `${yen(HOKKAIDO_PASS)} / ¥20,000（6日）`],
      ["天數", "連續5日或10日", "連續6日"],
      ["北海道新幹線・JR北海道（函館・札幌・小樽地區）", "✗", "✓"],
      ["JR東日本線、東京單軌電車、青森鐵道、IGR、仙台機場鐵道、日光・鬼怒川直通特急", "✓", "✓"],
      ["三陸鐵道、北越急行、越後心動鐵道（直江津–新井）", "✓", "✗ 不在清單內"],
      ["東京 ⇄ 新函館北斗來回（車票 ¥48,000）", "✗ 新青森以北不可用", `✓ 周遊券省 ${yen(R.hakodate - HOKKAIDO_PASS)}`],
    ],
    hkNote: "兩者都不能搭東海道新幹線；南北海道周遊券也不能搭道南漁火鐵道。兩者都限持非日本護照者購買。",
    lastChecked: "最後確認",
    srcPass: "JR東日本 JR EAST PASS",
    srcTerms: "使用條款",
    srcHk: "JR東日本 JR East-South Hokkaido Rail Pass",
    srcEki: "eki-net價格表",
  },
  "zh-cn": {
    coverLabel: "适用范围",
    coverH2: "JR东日本铁路周游券可以坐什么？",
    coverLead: `可乘坐JR东日本所有列车的普通车（指定席・自由席）：通往新青森、秋田、新庄、新潟、上越妙高的5条新干线、7家合作铁路、开往日光・鬼怒川温泉的JR・东武直通特急，以及区域内的JR巴士。不含东海道・北海道新干线、伊豆急行、富士急行、地铁和高速巴士，绿色车厢・GranClass需另付费。`,
    coverHead: ["", "✓ 可乘坐", "✗ 不可乘坐", "¥ 需另付费"],
    cover: [
      ["结论", "JR东日本全线（含BRT）＋7家合作铁路＋JR・东武直通特急（日光・鬼怒川）＋区域内JR巴士", "东海道・北海道新干线、上越妙高以西的北陆新干线、伊豆急行、富士急行、地铁、高速巴士", "绿色车厢、GranClass、卧铺・包厢"],
      ["新干线", "东北（东京–新青森，含隼号）、秋田（小町号，至秋田）、山形（翼号，至新庄）、上越（朱鹭号，至新潟；GALA汤泽仅冬春）、北陆（东京–轻井泽–长野–上越妙高）", "东海道（JR东海）、新青森以北的北海道新干线、上越妙高以西的北陆新干线（富山・金泽）", "绿色车厢、GranClass"],
      ["JR东日本特急・普通列车", "成田特快、常陆号、常磐号、梓号、甲斐路号、舞孃号及所有快速・普通列车（含东京市区JR）", "富士回游的富士急行区间（大月–河口湖）、伊东以南的伊豆急行", "绿色车厢"],
      ["日光・鬼怒川", "由JR直通的日光号・鬼怒川号・SPACIA鬼怒川号普通车指定席；东武普通列车下今市–东武日光・鬼怒川温泉", "起讫都在东武站的东武特急（如浅草出发）；栗桥–下今市的东武普通列车", "—"],
      ["合作铁路", "东京单轨电车、青森铁道、IGR岩手银河铁道、仙台机场铁道、三陆铁道、北越急行、越后心动铁道（仅直江津–新井）", "伊豆急行、富士急行等其他私铁", "—"],
      ["巴士・市区交通", "区域内的JR巴士", "高速巴士和部分JR线路巴士；东京Metro・都营地铁（不在JR东日本清单内）", "—"],
      ["座位", "普通车指定席・自由席，订座免费", "同一期间只能持有1张（不可重叠购买）", "绿色车厢、GranClass、卧铺、包厢"],
      ["附加优惠", "在指定营业所用JR东日本优惠码享JR租车基本费用9折", "仅未使用且在有效期内可退，扣10%手续费", "—"],
    ],
    coverNote: "JR东日本线路图上的区域边界：北至新青森・大凑，秋田、新庄、新潟、上越妙高、松本、伊东、铫子。",
    ctaLead: "先买周游券，再安排线路终点的行程：",
    passCta: "在Klook查看JR东日本铁路周游券 →",
    tourLead: "周游券能到的行程和住宿——仙台出发的银山温泉・藏王、东京出发的日光・轻井泽：",
    tours: ["仙台出发 银山温泉・藏王一日游 →", "东京出发 藏王・银山两日游 →", "东京出发 日光一日游 →", "轻井泽新干线一日游 →"],
    hotels: ["仙台酒店 →", "藏王温泉酒店 →", "银山温泉旅馆 →"],
    esimCta: "Klook日本eSIM →",
    worthLabel: "划算点",
    worthH2: "东京到青森用JR东日本铁路周游券划算吗？",
    worthLead: `单纯往返勉强划算：东京 ⇄ 新青森单买车票为 ${yen(R.aomori)}，比5日券 ${yen(PASS5)} 多 ${save(R.aomori)}。中途停一站仙台（东京 → 仙台 → 新青森 → 东京）车票达 ${yen(R.loop)}，周游券省 ${save(R.loop)}。只往返仙台、新潟或长野则不划算。`,
    worthHead: ["行程（成人、平常期）", "单买车票", "5日券", "结果"],
    worth: [
      ["结论：东京 → 仙台 → 新青森 → 东京", yen(R.loop), yen(PASS5), `✓ 周游券省 ${save(R.loop)}`],
      ["东京 ⇄ 新青森（隼号）", yen(R.aomori), yen(PASS5), `✓ 周游券省 ${save(R.aomori)}`],
      ["东京 ⇄ 秋田（小町号）", yen(R.akita), yen(PASS5), `✓ 周游券省 ${save(R.akita)}`],
      ["东京 ⇄ 仙台＋东京 ⇄ 新潟", yen(R.sendaiNiigata), yen(PASS5), `✓ 周游券省 ${save(R.sendaiNiigata)}`],
      ["东京 ⇄ 新潟＋东京 ⇄ 长野", yen(R.niigataNagano), yen(PASS5), `✓ 周游券省 ${save(R.niigataNagano)}`],
      ["东京 ⇄ 仙台", yen(R.sendai), yen(PASS5), `✗ 车票便宜 ${lose(R.sendai)}`],
      ["东京 ⇄ 新潟（朱鹭号）", yen(R.niigata), yen(PASS5), `✗ 车票便宜 ${lose(R.niigata)}`],
      ["东京 ⇄ 上越妙高（北陆区间终点）", yen(R.joetsumyoko), yen(PASS5), `✗ 车票便宜 ${lose(R.joetsumyoko)}`],
      ["东京 ⇄ 长野", yen(R.nagano), yen(PASS5), `✗ 车票便宜 ${lose(R.nagano)}`],
      ["东京 ⇄ 轻井泽", yen(R.karuizawa), yen(PASS5), "✗ 单买车票或 ¥16,000 JR东京广域周游券"],
    ],
    worthNote: `单程运费＋指定席特急费，成人，平常期，依据JR东日本eki-net 2026年3月14日起购买的价格表（东京出发）：仙台 ${yen(F.sendai)}、仙台–新青森 ${yen(F.sendaiAomori)}、新青森 ${yen(F.aomori)}、秋田 ${yen(F.akita)}、新潟 ${yen(F.niigata)}、长野 ${yen(F.nagano)}、上越妙高 ${yen(F.joetsumyoko)}、轻井泽 ${yen(F.karuizawa)}。旺季每段加 ¥200–¥400。10日券（${yen(PASS10)}）需要坐满 ${yen(PASS10)} 的车票才划算。`,
    hkLabel: "北海道",
    hkH2: "JR东日本铁路周游券和JR东日本・南北海道铁路周游券哪个好？",
    hkLead: `要去函馆或札幌，选 ${yen(HOKKAIDO_PASS)}（6日）的JR东日本・南北海道铁路周游券：光是东京 ⇄ 新函馆北斗往返车票就要 ${yen(R.hakodate)}，而JR东日本铁路周游券只到新青森。只在本州旅行的话，${yen(PASS5)} 的JR东日本铁路周游券便宜 ${yen(HOKKAIDO_PASS - PASS5)}，还能坐三陆铁道、北越急行和越后心动铁道。`,
    hkHead: ["", "JR东日本铁路周游券", "JR东日本・南北海道铁路周游券"],
    hk: [
      ["结论", "只在本州（东北・新潟・长野）", "要去函馆・札幌・小樽"],
      ["价格（成人／儿童）", `${yen(PASS5)} / ¥17,500（5日）；${yen(PASS10)} / ¥25,000（10日）`, `${yen(HOKKAIDO_PASS)} / ¥20,000（6日）`],
      ["天数", "连续5日或10日", "连续6日"],
      ["北海道新干线・JR北海道（函馆・札幌・小樽地区）", "✗", "✓"],
      ["JR东日本线、东京单轨电车、青森铁道、IGR、仙台机场铁道、日光・鬼怒川直通特急", "✓", "✓"],
      ["三陆铁道、北越急行、越后心动铁道（直江津–新井）", "✓", "✗ 不在清单内"],
      ["东京 ⇄ 新函馆北斗往返（车票 ¥48,000）", "✗ 新青森以北不可用", `✓ 周游券省 ${yen(R.hakodate - HOKKAIDO_PASS)}`],
    ],
    hkNote: "两者都不能坐东海道新干线；南北海道周游券也不能坐道南渔火铁道。两者都限持非日本护照者购买。",
    lastChecked: "最后确认",
    srcPass: "JR东日本 JR EAST PASS",
    srcTerms: "使用条款",
    srcHk: "JR东日本 JR East-South Hokkaido Rail Pass",
    srcEki: "eki-net价格表",
  },
  th: {
    coverLabel: "ขอบเขตการใช้",
    coverH2: "JR EAST PASS ครอบคลุมอะไรบ้าง?",
    coverLead: `ใช้ได้กับรถไฟ JR East ทุกขบวนในตู้ธรรมดา (ที่นั่งจองและไม่จอง): ชินคันเซ็น 5 สายถึงชินอาโอโมริ อาคิตะ ชินโจ นีงาตะ และโจเอ็ตสึเมียวโค รถไฟพันธมิตร 7 สาย รถด่วนพิเศษ JR–Tobu ไปนิกโกและคินุงาวะออนเซ็น และรถบัส JR ในพื้นที่ ไม่ครอบคลุมชินคันเซ็นโทไกโดและฮอกไกโด อิซุคิวโค ฟูจิคิว รถไฟใต้ดิน และรถบัสทางด่วน ส่วน Green Car และ GranClass ต้องจ่ายเพิ่ม`,
    coverHead: ["", "✓ ใช้ได้", "✗ ใช้ไม่ได้", "¥ จ่ายเพิ่ม"],
    cover: [
      ["สรุป", "JR East ทุกสาย (รวม BRT) + รถไฟพันธมิตร 7 สาย + รถด่วน JR–Tobu (นิกโก คินุงาวะ) + รถบัส JR ในพื้นที่", "ชินคันเซ็นโทไกโดและฮอกไกโด, ชินคันเซ็นโฮคุริคุเลยโจเอ็ตสึเมียวโค, อิซุคิวโค, ฟูจิคิว, รถไฟใต้ดิน, รถบัสทางด่วน", "Green Car, GranClass, ตู้นอนและห้องส่วนตัว"],
      ["ชินคันเซ็น", "โทโฮคุ (โตเกียว–ชินอาโอโมริ รวมฮายาบุสะ), อาคิตะ (โคมาจิ ถึงอาคิตะ), ยามากาตะ (สึบาสะ ถึงชินโจ), โจเอ็ตสึ (โทกิ ถึงนีงาตะ; GALA Yuzawa ช่วงหนาวและใบไม้ผลิ), โฮคุริคุ (โตเกียว–คารุอิซาวะ–นากาโนะ–โจเอ็ตสึเมียวโค)", "โทไกโด (JR Central), ชินคันเซ็นฮอกไกโดเลยชินอาโอโมริ, ชินคันเซ็นโฮคุริคุเลยโจเอ็ตสึเมียวโค (โทยามะ คานาซาวะ)", "Green Car, GranClass"],
      ["รถด่วนพิเศษและรถธรรมดา JR East", "Narita Express, Hitachi, Tokiwa, Azusa, Kaiji, Odoriko และรถเร็ว/รถธรรมดาทุกขบวน รวม JR ในโตเกียว", "ช่วงฟูจิคิวของ Fuji Excursion (โอสึกิ–คาวากุจิโกะ), อิซุคิวโคเลยอิโต", "Green Car"],
      ["นิกโกและคินุงาวะ", "ที่นั่งจองตู้ธรรมดาของ Nikko, Kinugawa และ SPACIA Kinugawa ที่วิ่งตรงจาก JR; รถธรรมดา Tobu ชิโมอิมาอิจิ–โทบุนิกโก/คินุงาวะออนเซ็น", "รถด่วน Tobu ที่ต้นทางและปลายทางอยู่บน Tobu (เช่น จากอาซากุสะ); รถธรรมดา Tobu ช่วงคุริฮาชิ–ชิโมอิมาอิจิ", "—"],
      ["รถไฟพันธมิตร", "Tokyo Monorail, Aoimori Railway, IGR Iwate Galaxy, Sendai Airport Transit, Sanriku Railway, Hokuetsu Express, Echigo Tokimeki (เฉพาะนาโอเอ็ตสึ–อาราอิ)", "อิซุคิวโค ฟูจิคิว และรถไฟเอกชนอื่น", "—"],
      ["รถบัสและขนส่งในเมือง", "รถบัส JR ในพื้นที่", "รถบัสทางด่วนและรถบัส JR บางสาย; Tokyo Metro และ Toei (ไม่อยู่ในรายการของ JR East)", "—"],
      ["ที่นั่ง", "ที่นั่งจองและไม่จองตู้ธรรมดา จองที่นั่งฟรี", "ถือได้ทีละ 1 ใบ (ซื้อซ้อนช่วงเวลาไม่ได้)", "Green Car, GranClass, ตู้นอน, ห้องส่วนตัว"],
      ["สิทธิพิเศษ", "ลด 10% ค่าเช่ารถพื้นฐานของ JR Rent-A-Car ด้วยโค้ดโปรโมชันของ JR East ที่สาขาที่ร่วมรายการ", "คืนเงินได้เฉพาะที่ยังไม่ใช้และยังไม่หมดอายุ หักค่าธรรมเนียม 10%", "—"],
    ],
    coverNote: "ขอบพื้นที่บนแผนที่ของ JR East: ทางเหนือชินอาโอโมริและโอมินาโตะ, อาคิตะ, ชินโจ, นีงาตะ, โจเอ็ตสึเมียวโค, มัตสึโมโตะ, อิโต และโชชิ",
    ctaLead: "ซื้อพาสก่อน แล้วค่อยวางทริปปลายทาง:",
    passCta: "ดู JR EAST PASS บน Klook →",
    tourLead: "ทัวร์และที่พักที่พาสไปถึง — กินซังออนเซ็นและซาโอจากเซ็นได, นิกโกและคารุอิซาวะจากโตเกียว:",
    tours: ["ทัวร์วันเดียวกินซังออนเซ็นและซาโอจากเซ็นได →", "ทัวร์ 2 วันซาโอและกินซังจากโตเกียว →", "ทัวร์วันเดียวนิกโกจากโตเกียว →", "เที่ยวคารุอิซาวะวันเดียวด้วยชินคันเซ็น →"],
    hotels: ["โรงแรมในเซ็นได →", "โรงแรมซาโอออนเซ็น →", "เรียวกังกินซังออนเซ็น →"],
    esimCta: "eSIM ญี่ปุ่นของ Klook →",
    worthLabel: "จุดคุ้มทุน",
    worthH2: "JR EAST PASS คุ้มไหมสำหรับโตเกียว–อาโอโมริ?",
    worthLead: `ไป-กลับตรง ๆ คุ้มแบบเฉียดฉิว: โตเกียว ⇄ ชินอาโอโมริซื้อตั๋วแยก ${yen(R.aomori)} มากกว่าพาส 5 วัน ${yen(PASS5)} อยู่ ${save(R.aomori)} ถ้าแวะเซ็นไดหนึ่งจุด (โตเกียว → เซ็นได → ชินอาโอโมริ → โตเกียว) ตั๋วรวม ${yen(R.loop)} พาสประหยัด ${save(R.loop)} ส่วนไป-กลับเซ็นได นีงาตะ หรือนากาโนะอย่างเดียวไม่คุ้ม`,
    worthHead: ["เส้นทาง (ผู้ใหญ่ ช่วงปกติ)", "ตั๋วแยก", "พาส 5 วัน", "ผลลัพธ์"],
    worth: [
      ["สรุป: โตเกียว → เซ็นได → ชินอาโอโมริ → โตเกียว", yen(R.loop), yen(PASS5), `✓ พาสประหยัด ${save(R.loop)}`],
      ["โตเกียว ⇄ ชินอาโอโมริ (ฮายาบุสะ)", yen(R.aomori), yen(PASS5), `✓ พาสประหยัด ${save(R.aomori)}`],
      ["โตเกียว ⇄ อาคิตะ (โคมาจิ)", yen(R.akita), yen(PASS5), `✓ พาสประหยัด ${save(R.akita)}`],
      ["โตเกียว ⇄ เซ็นได + โตเกียว ⇄ นีงาตะ", yen(R.sendaiNiigata), yen(PASS5), `✓ พาสประหยัด ${save(R.sendaiNiigata)}`],
      ["โตเกียว ⇄ นีงาตะ + โตเกียว ⇄ นากาโนะ", yen(R.niigataNagano), yen(PASS5), `✓ พาสประหยัด ${save(R.niigataNagano)}`],
      ["โตเกียว ⇄ เซ็นได", yen(R.sendai), yen(PASS5), `✗ ตั๋วแยกถูกกว่า ${lose(R.sendai)}`],
      ["โตเกียว ⇄ นีงาตะ (โทกิ)", yen(R.niigata), yen(PASS5), `✗ ตั๋วแยกถูกกว่า ${lose(R.niigata)}`],
      ["โตเกียว ⇄ โจเอ็ตสึเมียวโค (สุดช่วงโฮคุริคุ)", yen(R.joetsumyoko), yen(PASS5), `✗ ตั๋วแยกถูกกว่า ${lose(R.joetsumyoko)}`],
      ["โตเกียว ⇄ นากาโนะ", yen(R.nagano), yen(PASS5), `✗ ตั๋วแยกถูกกว่า ${lose(R.nagano)}`],
      ["โตเกียว ⇄ คารุอิซาวะ", yen(R.karuizawa), yen(PASS5), "✗ ตั๋วแยก หรือ JR TOKYO Wide Pass ¥16,000"],
    ],
    worthNote: `ค่าโดยสารเที่ยวเดียว + ค่าด่วนพิเศษที่นั่งจอง ผู้ใหญ่ ช่วงปกติ จากตารางราคา eki-net ของ JR East สำหรับการซื้อตั้งแต่ 14 มีนาคม 2026 (จากโตเกียว): เซ็นได ${yen(F.sendai)}, เซ็นได–ชินอาโอโมริ ${yen(F.sendaiAomori)}, ชินอาโอโมริ ${yen(F.aomori)}, อาคิตะ ${yen(F.akita)}, นีงาตะ ${yen(F.niigata)}, นากาโนะ ${yen(F.nagano)}, โจเอ็ตสึเมียวโค ${yen(F.joetsumyoko)}, คารุอิซาวะ ${yen(F.karuizawa)} ช่วงพีคแพงขึ้น ¥200–¥400 ต่อช่วง พาส 10 วัน (${yen(PASS10)}) ต้องใช้ตั๋วรวม ${yen(PASS10)} ขึ้นไปจึงคุ้ม`,
    hkLabel: "ฮอกไกโด",
    hkH2: "JR EAST PASS กับ JR East-South Hokkaido Rail Pass อันไหนดีกว่า?",
    hkLead: `ถ้าข้ามไปฮาโกดาเตะหรือซัปโปโร เลือก JR East-South Hokkaido Rail Pass ${yen(HOKKAIDO_PASS)} (6 วัน): แค่โตเกียว ⇄ ชินฮาโกดาเตะโฮคุโตะไป-กลับก็ ${yen(R.hakodate)} และ JR EAST PASS ไปได้แค่ชินอาโอโมริ ถ้าอยู่แต่ในฮนชู JR EAST PASS ${yen(PASS5)} ถูกกว่า ${yen(HOKKAIDO_PASS - PASS5)} และยังใช้กับ Sanriku Railway, Hokuetsu Express และ Echigo Tokimeki ได้`,
    hkHead: ["", "JR EAST PASS", "JR East-South Hokkaido Rail Pass"],
    hk: [
      ["สรุป", "อยู่ในฮนชู (โทโฮคุ นีงาตะ นากาโนะ)", "ไปต่อฮาโกดาเตะ ซัปโปโร โอตารุ"],
      ["ราคา (ผู้ใหญ่/เด็ก)", `${yen(PASS5)} / ¥17,500 (5 วัน); ${yen(PASS10)} / ¥25,000 (10 วัน)`, `${yen(HOKKAIDO_PASS)} / ¥20,000 (6 วัน)`],
      ["จำนวนวัน", "ต่อเนื่อง 5 หรือ 10 วัน", "ต่อเนื่อง 6 วัน"],
      ["ชินคันเซ็นฮอกไกโดและ JR Hokkaido (ฮาโกดาเตะ ซัปโปโร โอตารุ)", "✗", "✓"],
      ["สาย JR East, Tokyo Monorail, Aoimori, IGR, Sendai Airport Transit, รถด่วนนิกโก/คินุงาวะ", "✓", "✓"],
      ["Sanriku Railway, Hokuetsu Express, Echigo Tokimeki (นาโอเอ็ตสึ–อาราอิ)", "✓", "✗ ไม่อยู่ในรายการ"],
      ["โตเกียว ⇄ ชินฮาโกดาเตะโฮคุโตะ ไป-กลับ (ตั๋ว ¥48,000)", "✗ ใช้เลยชินอาโอโมริไม่ได้", `✓ พาสประหยัด ${yen(R.hakodate - HOKKAIDO_PASS)}`],
    ],
    hkNote: "ทั้งสองพาสใช้กับชินคันเซ็นโทไกโดไม่ได้ และพาส South Hokkaido ใช้กับ South Hokkaido Railway ไม่ได้ ทั้งสองขายให้ผู้ถือพาสปอร์ตที่ไม่ใช่ญี่ปุ่นเท่านั้น",
    lastChecked: "ตรวจสอบล่าสุด",
    srcPass: "JR East, JR EAST PASS",
    srcTerms: "เงื่อนไขการใช้",
    srcHk: "JR East, JR East-South Hokkaido Rail Pass",
    srcEki: "ตารางราคา eki-net",
  },
} as const;

const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const REL = "sponsored nofollow noopener";

function Grid({ head, rows, priceCols = [] }: { head: readonly string[]; rows: readonly (readonly string[])[]; priceCols?: number[] }) {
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
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) => (
                  <td
                    key={i}
                    className={i === 0 ? styles.tdProvider : priceCols.includes(i) ? styles.tdPrice : undefined}
                    style={i === 0 ? undefined : { fontSize: "0.85rem" }}
                  >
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

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

export default function JrEastPassExtras({
  locale,
  part,
}: {
  locale: Loc;
  part: "price" | "cover" | "worth" | "hokkaido";
}) {
  const t = T[locale];
  const k = (url: string) => (locale === "en" ? url : klookFor(url, locale));
  const checked = `${t.lastChecked}: ${EAST_EXTRAS_CHECKED_ISO}.`;

  if (part === "price") {
    const p = P[locale];
    const retRows = RETURN_LEGS.map(([key, oneWay]) => [
      p.dest[key],
      yen(oneWay),
      yen(oneWay * 2),
      p.times(returnsNeeded(oneWay, PASS5)),
      p.times(returnsNeeded(oneWay, PASS10)),
    ]);
    return (
      <section className={styles.comparisonSection} id="price">
        <span className={styles.sectionLabel}>{p.label}</span>
        <h2 className={styles.sectionTitle}>{p.h2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{p.lead}</p>
        <Grid head={p.head} rows={p.rows} priceCols={[1]} />
        <p className={styles.bodyText} style={noteStyle}>
          {t.lastChecked}: {EAST_PRICE_CHECKED_ISO}. {ext(PASS_URL, t.srcPass)}
        </p>
        <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
          {p.h3}
        </h3>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{p.retLead}</p>
        <Grid head={p.retHead} rows={retRows} priceCols={[2]} />
        <p className={styles.bodyText} style={noteStyle}>
          {t.lastChecked}: {EAST_PRICE_CHECKED_ISO}. {p.note} {ext(EKI.tohoku, `${t.srcEki} (Tohoku)`)} ·{" "}
          {ext(EKI.akita, "Akita")} · {ext(EKI.joetsu, "Joetsu")} · {ext(EKI.hokuriku, "Hokuriku")}
        </p>
      </section>
    );
  }

  if (part === "cover") {
    const tours = [zaoGinzanDayTourFromSendai.url, zaoTwoDayTourFromTokyo.url, nikkoWorldHeritageDayTour.url, karuizawaShinkansenDayTrip.url];
    const hotels = [sendaiHotelsUrl, zaoOnsenHotelsUrl, ginzanOnsenRyokanMatsumoto.url];
    return (
      <section className={styles.comparisonSection} id="coverage">
        <span className={styles.sectionLabel}>{t.coverLabel}</span>
        <h2 className={styles.sectionTitle}>{t.coverH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{t.coverLead}</p>
        <Grid head={t.coverHead} rows={t.cover} />
        <p className={styles.bodyText} style={noteStyle}>
          {checked} {t.coverNote} {ext(PASS_URL, t.srcPass)} · {ext(TERMS_URL, t.srcTerms)}
        </p>
        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{t.ctaLead}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <KlookLink href={k(jrEastPass.url)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.passCta}
          </KlookLink>
        </div>
        <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.9rem" }}>{t.tourLead}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          {tours.map((u, i) => (
            <KlookLink key={u} href={k(u)} target="_blank" rel={REL} className={styles.verdictBtn}>
              {t.tours[i]}
            </KlookLink>
          ))}
        </div>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          {hotels.map((u, i) => (
            <KlookLink key={u} href={k(u)} target="_blank" rel={REL} className={styles.verdictBtn}>
              {t.hotels[i]}
            </KlookLink>
          ))}
          <KlookLink href={k(klookEsim.url)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.esimCta}
          </KlookLink>
        </div>
      </section>
    );
  }

  if (part === "worth") {
    return (
      <section className={styles.comparisonSection} id="worth-it">
        <span className={styles.sectionLabel}>{t.worthLabel}</span>
        <h2 className={styles.sectionTitle}>{t.worthH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{t.worthLead}</p>
        <Grid head={t.worthHead} rows={t.worth} priceCols={[1]} />
        <p className={styles.bodyText} style={noteStyle}>
          {checked} {t.worthNote} {ext(EKI.tohoku, `${t.srcEki} (Tohoku)`)} · {ext(EKI.akita, "Akita")} ·{" "}
          {ext(EKI.joetsu, "Joetsu")} · {ext(EKI.hokuriku, "Hokuriku")} · {ext(PASS_URL, t.srcPass)}
        </p>
      </section>
    );
  }

  return (
    <section className={styles.comparisonSection} id="south-hokkaido">
      <span className={styles.sectionLabel}>{t.hkLabel}</span>
      <h2 className={styles.sectionTitle}>{t.hkH2}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{t.hkLead}</p>
      <Grid head={t.hkHead} rows={t.hk} />
      <p className={styles.bodyText} style={noteStyle}>
        {checked} {t.hkNote} {ext(HOKKAIDO_URL, t.srcHk)} · {ext(PASS_URL, t.srcPass)} · {ext(EKI.tohoku, t.srcEki)}
      </p>
    </section>
  );
}
