import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import { galaNaebaSkiDayTripTokyo, galaYuzawaLiftTicket, yuzawaIwapparaSkiDayTourTokyo } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { Locale } from "../lib/i18n";

/**
 * The Tokyo ⇄ GALA Yuzawa direct-train timetable (task jtk-20261224-R05, 24 Dec 2026), one
 * table for the English page and its ko / zh-tw / zh-cn / th editions so the five carry the
 * same trains, times and counts. Placed directly under each page's opening.
 *
 * Source, read 24 Dec 2026 with node fetch (all HTTP 200):
 *   timetables.jreast.co.jp/2701/timetable/tt1039/1039050.html and 1039051.html — Tokyo
 *     Station, Joetsu Shinkansen, weekday and Sat/Sun/holiday pages; every train marked
 *     ガ (GALA Yuzawa) taken, 7 on the weekday page and 12 on the holiday page.
 *   timetables.jreast.co.jp/2701/timetable/tt0408/0408010.html and 0408011.html — GALA
 *     Yuzawa Station departures, 9 weekday and 14 holiday, all marked ◆ (check the date).
 *   timetables.jreast.co.jp/2701/train/…  — each train's own page: times and the run-day
 *     calendar (class "ok" = runs at these times, "other" = different times or route,
 *     "none" = does not run). The edition is "JR時刻表 2027年1月号" and its calendar spans
 *     21 Dec 2026 – 12 Mar 2027. The 4xx Tanigawa (regular trains extended to GALA) run
 *     through every day 21 Dec – 28 Feb and show "other" from 1 March, where their own page
 *     ends at Echigo-Yuzawa (e.g. 021942.html, Tanigawa 401 東京－越後湯沢). No train in this
 *     edition reaches GALA Yuzawa on 1–12 March; spring trains are not in it yet.
 *   jreast.co.jp/press/2026/niigata_j/20261022_n01.pdf — through trains from 12 Dec 2026
 *     (Tanigawa 86 GALA 17:04 → Tokyo 18:20 from 12 Dec), which covers 12–20 Dec.
 *
 * Fastest: Tanigawa 71 (6:24 → 7:35) and 73 (6:44 → 7:55), 71 minutes. Counts are the
 * station pages' own; on a given date fewer may run (◆), which is why each row says when.
 */

type L = Locale;
type Run = Record<L, string>;

const RUN: Record<string, Run> = {
  daily: { en: "Every day", ko: "매일", "zh-tw": "每天", "zh-cn": "每天", th: "ทุกวัน" },
  r73: { en: "Every day from 4 Jan (and 1 Jan)", ko: "1월 4일부터 매일(1월 1일도 운행)", "zh-tw": "1月4日起每天（1月1日也行駛）", "zh-cn": "1月4日起每天（1月1日也运行）", th: "ทุกวันตั้งแต่ 4 ม.ค. (และ 1 ม.ค.)" },
  r83: { en: "Every day except 25–31 Dec", ko: "12월 25~31일을 제외하고 매일", "zh-tw": "每天（12月25～31日除外）", "zh-cn": "每天（12月25～31日除外）", th: "ทุกวัน ยกเว้น 25–31 ธ.ค." },
  r76: { en: "Every day from 1 Jan", ko: "1월 1일부터 매일", "zh-tw": "1月1日起每天", "zh-cn": "1月1日起每天", th: "ทุกวันตั้งแต่ 1 ม.ค." },
  r92: { en: "Every day except 2–4 Jan", ko: "1월 2~4일을 제외하고 매일", "zh-tw": "每天（1月2～4日除外）", "zh-cn": "每天（1月2～4日除外）", th: "ทุกวัน ยกเว้น 2–4 ม.ค." },
  r414: { en: "Every day except 27 Dec", ko: "12월 27일을 제외하고 매일", "zh-tw": "每天（12月27日除外）", "zh-cn": "每天（12月27日除外）", th: "ทุกวัน ยกเว้น 27 ธ.ค." },
  r71: { en: "21 weekend and holiday dates, 2 Jan – 28 Feb", ko: "1월 2일~2월 28일 중 주말·공휴일 21일", "zh-tw": "1月2日～2月28日的週末及假日，共21天", "zh-cn": "1月2日～2月28日的周末及节假日，共21天", th: "วันหยุดสุดสัปดาห์และวันหยุด 21 วัน ระหว่าง 2 ม.ค.–28 ก.พ." },
  r75: { en: "26 dates from 26 Dec: year end, weekends and holidays", ko: "12월 26일부터 연말·주말·공휴일 26일", "zh-tw": "12月26日起的年底、週末及假日，共26天", "zh-cn": "12月26日起的年末、周末及节假日，共26天", th: "26 วันตั้งแต่ 26 ธ.ค. (ช่วงสิ้นปี วันหยุดสุดสัปดาห์และวันหยุด)" },
  r79: { en: "16, 23 and 30 Jan only", ko: "1월 16·23·30일만", "zh-tw": "僅1月16、23、30日", "zh-cn": "仅1月16、23、30日", th: "เฉพาะ 16, 23 และ 30 ม.ค." },
  r177: { en: "9, 16, 23 and 30 Jan only", ko: "1월 9·16·23·30일만", "zh-tw": "僅1月9、16、23、30日", "zh-cn": "仅1月9、16、23、30日", th: "เฉพาะ 9, 16, 23 และ 30 ม.ค." },
  r85: { en: "9 Jan; 6, 11, 13, 20 and 27 Feb", ko: "1월 9일, 2월 6·11·13·20·27일", "zh-tw": "1月9日；2月6、11、13、20、27日", "zh-cn": "1月9日；2月6、11、13、20、27日", th: "9 ม.ค.; 6, 11, 13, 20 และ 27 ก.พ." },
  r78: { en: "26–31 Dec, then weekends and holidays (25 dates)", ko: "12월 26~31일, 이후 주말·공휴일(총 25일)", "zh-tw": "12月26～31日，之後為週末及假日（共25天）", "zh-cn": "12月26～31日，之后为周末及节假日（共25天）", th: "26–31 ธ.ค. จากนั้นวันหยุดสุดสัปดาห์และวันหยุด (รวม 25 วัน)" },
  r82: { en: "14 weekend and holiday dates, 9 Jan – 28 Feb", ko: "1월 9일~2월 28일 중 주말·공휴일 14일", "zh-tw": "1月9日～2月28日的週末及假日，共14天", "zh-cn": "1月9日～2月28日的周末及节假日，共14天", th: "วันหยุดสุดสัปดาห์และวันหยุด 14 วัน ระหว่าง 9 ม.ค.–28 ก.พ." },
  r182: { en: "11 Jan only", ko: "1월 11일만", "zh-tw": "僅1月11日", "zh-cn": "仅1月11日", th: "เฉพาะ 11 ม.ค." },
  r184: { en: "6, 13, 20 and 27 Feb only", ko: "2월 6·13·20·27일만", "zh-tw": "僅2月6、13、20、27日", "zh-cn": "仅2月6、13、20、27日", th: "เฉพาะ 6, 13, 20 และ 27 ก.พ." },
  r88: { en: "19 holiday and weekend dates, 1 Jan – 28 Feb", ko: "1월 1일~2월 28일 중 주말·공휴일 19일", "zh-tw": "1月1日～2月28日的週末及假日，共19天", "zh-cn": "1月1日～2月28日的周末及节假日，共19天", th: "วันหยุดสุดสัปดาห์และวันหยุด 19 วัน ระหว่าง 1 ม.ค.–28 ก.พ." },
  r198: { en: "16 and 30 Jan, 13 and 27 Feb (night skiing)", ko: "1월 16·30일, 2월 13·27일(야간 스키)", "zh-tw": "1月16、30日，2月13、27日（夜間滑雪）", "zh-cn": "1月16、30日，2月13、27日（夜间滑雪）", th: "16 และ 30 ม.ค., 13 และ 27 ก.พ. (สกีกลางคืน)" },
};

type Row = { no: number; dep: string; arr: string; run: string; ueno?: boolean };
/** Tokyo → GALA Yuzawa, in departure order. */
const DOWN: Row[] = [
  { no: 71, dep: "6:24", arr: "7:35", run: "r71" },
  { no: 401, dep: "6:36", arr: "8:07", run: "daily" },
  { no: 73, dep: "6:44", arr: "7:55", run: "r73" },
  { no: 75, dep: "7:00", arr: "8:23", run: "r75" },
  { no: 471, dep: "7:36", arr: "9:03", run: "daily" },
  { no: 79, dep: "8:00", arr: "9:19", run: "r79" },
  { no: 403, dep: "8:03", arr: "9:38", run: "daily" },
  { no: 81, dep: "8:30", arr: "9:49", run: "daily" },
  { no: 177, dep: "8:56", arr: "10:35", run: "r177" },
  { no: 83, dep: "9:52", arr: "11:16", run: "r83" },
  { no: 85, dep: "10:56", arr: "12:13", run: "r85" },
  { no: 405, dep: "17:12", arr: "18:41", run: "daily" },
];
/** GALA Yuzawa → Tokyo (or Ueno), in departure order. */
const UP: Row[] = [
  { no: 406, dep: "9:23", arr: "11:00", run: "daily" },
  { no: 408, dep: "10:29", arr: "12:00", run: "daily" },
  { no: 410, dep: "11:29", arr: "13:00", run: "daily" },
  { no: 76, dep: "14:27", arr: "15:44", run: "r76" },
  { no: 78, dep: "15:40", arr: "16:56", run: "r78" },
  { no: 412, dep: "15:56", arr: "17:20", run: "daily" },
  { no: 82, dep: "16:28", arr: "17:38", run: "r82", ueno: true },
  { no: 182, dep: "16:29", arr: "17:41", run: "r182", ueno: true },
  { no: 184, dep: "16:40", arr: "18:00", run: "r184" },
  { no: 86, dep: "17:04", arr: "18:20", run: "daily" },
  { no: 88, dep: "17:29", arr: "18:44", run: "r88", ueno: true },
  { no: 92, dep: "18:01", arr: "19:24", run: "r92" },
  { no: 414, dep: "19:11", arr: "20:40", run: "r414" },
  { no: 198, dep: "20:19", arr: "21:40", run: "r198" },
];

type Text = {
  label: string;
  heading: string;
  answer: string;
  cols: [string, string, string, string];
  answerRow: [string, string];
  down: string;
  up: string;
  train: (no: number) => string;
  ueno: (t: string) => string;
  note: string;
  checked: string;
  ctaLift: string;
  ctaCharter: string;
  ctaCoach: string;
};

const T: Record<L, Text> = {
  en: {
    label: "Direct trains",
    heading: "What Time Are the Direct Trains from Tokyo to GALA Yuzawa?",
    answer:
      "Up to 7 direct Tanigawa trains a day run from Tokyo Station to GALA Yuzawa on weekdays and up to 12 on Saturdays, Sundays and holidays, with up to 9 and 14 back; the first leaves Tokyo at 6:36 every day (6:24 on selected weekends) and the fastest take 71 minutes. JR East's online timetable shows them through 28 February 2027.",
    cols: ["Train", "Departs", "Arrives", "Runs (21 Dec 2026 – 28 Feb 2027)"],
    answerRow: [
      "Answer: up to 7 down / 9 back on weekdays, up to 12 / 14 on weekends and holidays",
      "Fastest 71 min (Tanigawa 71 and 73). Last train home: 19:11 on most days, 20:19 on night-ski Saturdays",
    ],
    down: "Tokyo → GALA Yuzawa",
    up: "GALA Yuzawa → Tokyo",
    train: (no) => `Tanigawa ${no}`,
    ueno: (t) => `${t} (Ueno)`,
    note:
      "All GALA trains carry JR East's 'check the date' mark, so book the seat for your date. From 12 December JR East's 22 October notice runs the through trains (e.g. Tanigawa 86 from 12 Dec); its station timetable starts on 21 December. For 1–12 March the same regular trains are listed as terminating at Echigo-Yuzawa, and spring through trains are not in the timetable yet — the shuttle bus from Echigo-Yuzawa covers that gap. All trains also stop at Ueno and Omiya.",
    checked: "Last checked: 2026-12-24. Source: JR East station timetables (JR Timetable, January 2027 edition)",
    ctaLift: "GALA lift ticket →",
    ctaCharter: "GALA / Naeba day trip from Tokyo →",
    ctaCoach: "Ski bus day tour from Tokyo →",
  },
  ko: {
    label: "직행 열차",
    heading: "도쿄에서 갈라유자와까지 직행 열차는 몇 시에 있나요?",
    answer:
      "도쿄역에서 갈라유자와로 가는 다니가와 직행 열차는 평일 최대 7편, 토·일·공휴일 최대 12편이며, 돌아오는 열차는 최대 9편과 14편입니다. 첫차는 매일 6:36(일부 주말은 6:24)에 도쿄를 출발하고, 가장 빠른 열차는 71분이 걸립니다. JR 동일본 온라인 시각표에는 2027년 2월 28일까지 실려 있습니다.",
    cols: ["열차", "출발", "도착", "운행일(2026년 12월 21일~2027년 2월 28일)"],
    answerRow: [
      "결론: 평일 갈 때 최대 7편·올 때 9편, 주말·공휴일 최대 12편·14편",
      "최단 71분(다니가와 71호·73호). 돌아오는 막차: 대부분의 날 19:11, 야간 스키 토요일은 20:19",
    ],
    down: "도쿄 → 갈라유자와",
    up: "갈라유자와 → 도쿄",
    train: (no) => `다니가와 ${no}호`,
    ueno: (t) => `${t}(우에노)`,
    note:
      "갈라유자와 열차는 모두 JR 동일본 시각표에 '운행일 주의' 표시가 있으므로 이용일 기준으로 좌석을 예약하세요. 12월 12일부터는 JR 동일본의 10월 22일 발표대로 직행 열차가 운행하고(예: 다니가와 86호는 12월 12일부터), 역 시각표는 12월 21일분부터 실려 있습니다. 3월 1~12일에는 같은 정규 열차가 에치고유자와 종착으로 표시되어 있고 봄 직행 열차는 아직 시각표에 없으므로, 그 기간에는 에치고유자와에서 셔틀버스를 이용합니다. 모든 열차가 우에노와 오미야에 정차합니다.",
    checked: "마지막 확인: 2026-12-24. 출처: JR 동일본 역 시각표(JR 시각표 2027년 1월호 기준)",
    ctaLift: "갈라유자와 리프트권 →",
    ctaCharter: "도쿄 출발 갈라·나에바 당일치기 →",
    ctaCoach: "도쿄 출발 스키 버스 투어 →",
  },
  "zh-tw": {
    label: "直達列車",
    heading: "東京到GALA湯澤的直達新幹線幾點發車？",
    answer:
      "從東京站直達GALA湯澤的「谷川號」平日最多7班、週六日及假日最多12班，回程最多9班和14班；首班每天6:36從東京出發（部分週末6:24），最快71分鐘。JR東日本的線上時刻表目前列到2027年2月28日。",
    cols: ["列車", "發車", "抵達", "行駛日（2026年12月21日～2027年2月28日）"],
    answerRow: [
      "結論：平日去程最多7班、回程9班；週末及假日最多12班、14班",
      "最快71分鐘（谷川71號、73號）。回程末班：多數日子19:11，夜間滑雪的週六20:19",
    ],
    down: "東京 → GALA湯澤",
    up: "GALA湯澤 → 東京",
    train: (no) => `谷川${no}號`,
    ueno: (t) => `${t}（上野）`,
    note:
      "GALA湯澤的列車在JR東日本時刻表上全部標示「注意行駛日」，請依搭乘日期預約座位。依JR東日本10月22日的公告，直達列車自12月12日起行駛（例如谷川86號自12月12日起），車站時刻表則從12月21日開始刊載。3月1～12日同一批定期列車標示為終點越後湯澤，春季直達列車尚未列入時刻表，這段期間請在越後湯澤轉乘接駁巴士。所有列車都停靠上野與大宮。",
    checked: "最後確認：2026-12-24。資料來源：JR東日本車站時刻表（JR時刻表2027年1月號）",
    ctaLift: "GALA湯澤纜車券 →",
    ctaCharter: "東京出發GALA・苗場一日遊 →",
    ctaCoach: "東京出發滑雪巴士一日遊 →",
  },
  "zh-cn": {
    label: "直达列车",
    heading: "东京到GALA汤泽的直达新干线几点发车？",
    answer:
      "从东京站直达GALA汤泽的“谷川号”工作日最多7班、周六日及节假日最多12班，回程最多9班和14班；首班每天6:36从东京出发（部分周末6:24），最快71分钟。JR东日本的在线时刻表目前列到2027年2月28日。",
    cols: ["列车", "发车", "到达", "运行日（2026年12月21日～2027年2月28日）"],
    answerRow: [
      "结论：工作日去程最多7班、回程9班；周末及节假日最多12班、14班",
      "最快71分钟（谷川71号、73号）。回程末班：多数日子19:11，夜间滑雪的周六20:19",
    ],
    down: "东京 → GALA汤泽",
    up: "GALA汤泽 → 东京",
    train: (no) => `谷川${no}号`,
    ueno: (t) => `${t}（上野）`,
    note:
      "GALA汤泽的列车在JR东日本时刻表上全部标注“注意运行日”，请按乘车日期预订座位。根据JR东日本10月22日的公告，直达列车自12月12日起运行（例如谷川86号自12月12日起），车站时刻表则从12月21日开始刊载。3月1～12日同一批定期列车标为终点越后汤泽，春季直达列车尚未列入时刻表，这段时间请在越后汤泽换乘接驳巴士。所有列车都停靠上野和大宫。",
    checked: "最后确认：2026-12-24。资料来源：JR东日本车站时刻表（JR时刻表2027年1月号）",
    ctaLift: "GALA汤泽缆车票 →",
    ctaCharter: "东京出发GALA・苗场一日游 →",
    ctaCoach: "东京出发滑雪巴士一日游 →",
  },
  th: {
    label: "รถไฟตรง",
    heading: "ชินคันเซ็นตรงจากโตเกียวไป GALA Yuzawa ออกกี่โมง?",
    answer:
      "ชินคันเซ็น Tanigawa ที่วิ่งตรงจากสถานีโตเกียวไป GALA Yuzawa มีสูงสุด 7 เที่ยวต่อวันในวันธรรมดา และสูงสุด 12 เที่ยวในวันเสาร์ อาทิตย์และวันหยุด ขากลับสูงสุด 9 และ 14 เที่ยว เที่ยวแรกออกจากโตเกียว 6:36 ทุกวัน (บางวันหยุดสุดสัปดาห์ 6:24) และขบวนที่เร็วที่สุดใช้เวลา 71 นาที ตารางเวลาออนไลน์ของ JR East แสดงถึง 28 ก.พ. 2027",
    cols: ["ขบวน", "ออก", "ถึง", "วันที่วิ่ง (21 ธ.ค. 2026 – 28 ก.พ. 2027)"],
    answerRow: [
      "คำตอบ: วันธรรมดาขาไปสูงสุด 7 / ขากลับ 9 เที่ยว, วันหยุดสูงสุด 12 / 14 เที่ยว",
      "เร็วสุด 71 นาที (Tanigawa 71 และ 73) เที่ยวกลับสุดท้าย 19:11 เกือบทุกวัน และ 20:19 ในวันเสาร์ที่มีสกีกลางคืน",
    ],
    down: "โตเกียว → GALA Yuzawa",
    up: "GALA Yuzawa → โตเกียว",
    train: (no) => `Tanigawa ${no}`,
    ueno: (t) => `${t} (อุเอโนะ)`,
    note:
      "ขบวนไป GALA ทุกขบวนมีเครื่องหมาย 'ตรวจสอบวันที่วิ่ง' ในตารางของ JR East จึงควรจองที่นั่งตามวันที่เดินทาง ตามประกาศของ JR East วันที่ 22 ต.ค. รถไฟตรงเริ่มวิ่งตั้งแต่ 12 ธ.ค. (เช่น Tanigawa 86 ตั้งแต่ 12 ธ.ค.) ส่วนตารางเวลาของสถานีเริ่มที่ 21 ธ.ค. ช่วง 1–12 มี.ค. ขบวนประจำชุดเดียวกันแสดงปลายทางที่ Echigo-Yuzawa และยังไม่มีรถไฟตรงฤดูใบไม้ผลิในตาราง ช่วงนั้นให้ต่อรถรับส่งจาก Echigo-Yuzawa ทุกขบวนจอดที่อุเอโนะและโอมิยะ",
    checked: "ตรวจสอบล่าสุด: 2026-12-24 แหล่งที่มา: ตารางเวลาสถานีของ JR East (JR Timetable ฉบับมกราคม 2027)",
    ctaLift: "ตั๋วลิฟต์ GALA →",
    ctaCharter: "ทริป GALA / Naeba จากโตเกียว →",
    ctaCoach: "ทัวร์รถบัสสกีจากโตเกียว →",
  },
};

const SOURCES = [
  { href: "https://timetables.jreast.co.jp/timetable/list1039.html", text: "timetables.jreast.co.jp (Tokyo)" },
  { href: "https://timetables.jreast.co.jp/timetable/list0408.html", text: "timetables.jreast.co.jp (GALA Yuzawa)" },
  { href: "https://www.jreast.co.jp/press/2026/niigata_j/20261022_n01.pdf", text: "jreast.co.jp, 22 Oct 2026" },
];

export default function GalaDirectTrains({ locale = "en" }: { locale?: Locale }) {
  const t = T[locale];
  const url = (u: string) => (locale === "en" ? u : klookFor(u, locale));
  const rows = (list: Row[], dir: string) =>
    list.map((r) => (
      <tr key={`${dir}-${r.no}`}>
        <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
          {t.train(r.no)}
        </td>
        <td style={{ fontSize: "0.88rem" }}>{r.dep}</td>
        <td style={{ fontSize: "0.88rem" }}>{r.ueno ? t.ueno(r.arr) : r.arr}</td>
        <td style={{ fontSize: "0.86rem" }}>{RUN[r.run][locale]}</td>
      </tr>
    ));
  return (
    <section className={styles.comparisonSection} id="direct-trains">
      <span className={styles.sectionLabel}>{t.label}</span>
      <h2 className={styles.sectionTitle}>{t.heading}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
        <strong>{t.answer}</strong>
      </p>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {t.cols.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }} colSpan={2}>
                  <strong>{t.answerRow[0]}</strong>
                </td>
                <td style={{ fontSize: "0.86rem" }} colSpan={2}>
                  <strong>{t.answerRow[1]}</strong>
                </td>
              </tr>
              <tr>
                <td colSpan={4} style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                  {t.down}
                </td>
              </tr>
              {rows(DOWN, "down")}
              <tr>
                <td colSpan={4} style={{ fontSize: "0.86rem", fontWeight: 700 }}>
                  {t.up}
                </td>
              </tr>
              {rows(UP, "up")}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.86rem" }}>
        {t.note}
      </p>
      <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
        {t.checked}:{" "}
        {SOURCES.map((s, i) => (
          <span key={s.href}>
            {i > 0 ? ", " : ""}
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.text}
            </a>
          </span>
        ))}
        .
      </p>
      <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
        <KlookLink href={url(galaYuzawaLiftTicket.url)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
          {t.ctaLift}
        </KlookLink>
        <KlookLink href={url(galaNaebaSkiDayTripTokyo.url)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
          {t.ctaCharter}
        </KlookLink>
        <KlookLink href={url(yuzawaIwapparaSkiDayTourTokyo.url)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
          {t.ctaCoach}
        </KlookLink>
      </div>
    </section>
  );
}
