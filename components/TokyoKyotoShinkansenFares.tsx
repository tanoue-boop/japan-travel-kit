import type { ReactNode } from "react";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import KlookSameDayCards from "./KlookSameDayCards";
import { INBOUND_REL, JBT_FEE, jbtUrls } from "../lib/inbound-partners";
import { klookEsim, kyotoGionNightWalkingTour, kyotoStayAreas, shinkansenTokyoKyoto, type KlookSameDayCard } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { TranslatedLocale } from "../lib/i18n";

/**
 * Tokyo → Kyoto shinkansen: fares by seat and train, the New Year / January–February dates, and the
 * buy buttons — shared by the en / ko / zh-tw / zh-cn / th editions of
 * tokyo-to-kyoto-shinkansen-ticket-booking so every edition prints the same table (task jtk-20261221-R05).
 *
 * Read on 21 Dec 2026 (node fetch):
 *  - smartEX price lists, smart-ex.jp/en/product/plan/service/pdf/service_fares_{reserved,non_reserved,green}.pdf
 *    ("As of April 1, 2025", regular season): Tokyo–Kyoto Nozomi reserved ¥13,970 / Green ¥18,840; Hikari-Kodama
 *    reserved ¥13,650 / Green ¥18,520; non-reserved ¥13,320 (any train). Child ¥6,980 / ¥6,820, Green ¥12,120 /
 *    ¥11,960, non-reserved ¥6,660.
 *  - EX Hayatoku 21 price list (as of 13 Mar 2026): Tokyo/Shinagawa–Kyoto Nozomi ¥12,430 (child ¥6,210);
 *    EX Hayatoku 7 (as of 27 Feb 2026): Tokyo/Shinagawa–Kyoto Hikari or Kodama ¥11,940 (child ¥5,970). Product pages:
 *    limited seats, on sale from 10:00 one month ahead to 21 / 7 days before (23:30), not sold on busy-period
 *    exclusion days (Golden Week, Obon, New Year); Hayatoku 21 cannot be changed, only refunded and rebooked.
 *  - JR Central train information (traininfo.jr-central.co.jp departure_info_1_2.json + train_info JSON, Mon 21 Dec
 *    2026, every train leaving Tokyo that stops at Kyoto): Nozomi 127–135 min (median 132), Hikari 154–171 min
 *    (median 159), Kodama 208–217 min (217 on all but the last).
 *  - JR Central season calendar (railway.jr-central.co.jp/ticket-rule/rule30.html, calendar image for JR Central /
 *    West / Shikoku / Kyushu): highest peak (+¥400) 29–30 Dec 2026 and 2–3 Jan 2027; peak (+¥200) 25–28 Dec, 31 Dec
 *    and 4 Jan; regular 1 Jan, 5 Jan, 9–11 Jan and weekends; most weekdays from 6 Jan to 26 Feb off-peak (−¥200);
 *    Sat 6 – Sun 7 Feb 2027 (Lunar New Year weekend) regular.
 *  - railway.jr-central.co.jp/nozomi/ (period images): every Nozomi reserved-only 25 Dec 2026 – 5 Jan 2027,
 *    9–11 Jan 2027 and 20–22 Mar 2027.
 * Read on 20 Dec 2026 (jtk-20261220-C01, same values as smartex-guide and tokyo-to-osaka-shinkansen): JR Central
 * release of 10 Dec 2026 (000046246.pdf) — trains leaving Tokyo on the mornings of 26, 29 and 30 Dec and reaching
 * Tokyo on the afternoons of 2 and 3 Jan are the crowded ones, most others had seats on 9 Dec.
 * No Klook price is printed.
 */

export const TK_FARES_CHECKED = "2026-12-21";
export const TK_PRICE = { nozomi: "¥13,970", hikari: "¥13,650", nonReserved: "¥13,320", greenNozomi: "¥18,840", greenHikari: "¥18,520", hayatoku21: "¥12,430", hayatoku7: "¥11,940" } as const;

type Loc = "en" | TranslatedLocale;

const SRC = {
  reserved: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf",
  nonReserved: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf",
  green: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_green.pdf",
  h21: "https://smart-ex.jp/en/product/hayatoku21/",
  h7: "https://smart-ex.jp/en/product/hayatoku7/",
  traininfo: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/",
  season: "https://railway.jr-central.co.jp/ticket-rule/rule30.html",
  nozomi: "https://railway.jr-central.co.jp/nozomi/",
  bookings: "https://jr-central.co.jp/news/release/_pdf/000046246.pdf",
};

type Copy = {
  label: string;
  h2: string;
  lead: ReactNode;
  head: string[];
  verdictLabel: string;
  /** Label for the peak-dates table's first row; defaults to verdictLabel. */
  peakVerdictLabel?: string;
  /** Separator after a label ("Verdict: …", "Last checked: …"); defaults to ": ". */
  colon?: string;
  verdict: string[];
  rows: string[][];
  note: string;
  checked: string;
  srcLabels: [string, string, string, string, string, string, string];
  peakLabel: string;
  peakH2: string;
  peakLead: ReactNode;
  peakHead: string[];
  peakVerdict: string[];
  peakRows: string[][];
  peakSrc: [string, string, string, string];
  buyHeading: string;
  vsSmartex: ReactNode;
  jbtBtn: string;
  klookBtn: string;
  sameDayHeading: string;
  sameDay: { kind: string; label?: string; ctaLabel?: string; why: string }[];
};

const fmtDate: Record<Loc, string> = { en: "21 Dec 2026", ko: "2026년 12월 21일", "zh-tw": "2026 年 12 月 21 日", "zh-cn": "2026 年 12 月 21 日", th: "21 ธ.ค. 2026" };
const fmtDate20: Record<Loc, string> = { en: "20 Dec 2026", ko: "2026년 12월 20일", "zh-tw": "2026 年 12 月 20 日", "zh-cn": "2026 年 12 月 20 日", th: "20 ธ.ค. 2026" };

const P = TK_PRICE;

const COPY: Record<Loc, Copy> = {
  en: {
    label: "Price by seat",
    h2: "How Much Is the Tokyo to Kyoto Shinkansen by Seat and Train?",
    lead: (
      <>
        <strong>{P.nozomi} for a reserved Nozomi seat, {P.nonReserved} non-reserved and {P.greenNozomi} in the Green Car</strong>{" "}
        (smartEX, adult, regular season). The Hikari and Kodama are ¥320 cheaper for a reserved or Green seat but take
        about 27 minutes and 1 hour 25 minutes longer; a non-reserved seat costs the same on all three trains, and the
        Green Car is reserved-only.
      </>
    ),
    head: ["Train", "Tokyo → Kyoto time", "Non-reserved", "Reserved", "Green Car", "Booked ahead (smartEX EX Hayatoku)"],
    verdictLabel: "Verdict",
    verdict: ["Nozomi", "About 2h 12m", `${P.nonReserved}, seat not guaranteed`, `${P.nozomi}: the usual pick`, P.greenNozomi, `${P.hayatoku21} if booked 21+ days ahead`],
    rows: [
      ["Nozomi", "2h 7m – 2h 15m (most 2h 12m)", P.nonReserved, P.nozomi, P.greenNozomi, `${P.hayatoku21} (EX Hayatoku 21, 21+ days ahead)`],
      ["Hikari", "2h 34m – 2h 51m (most 2h 39m)", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7} (EX Hayatoku 7, 7+ days ahead)`],
      ["Kodama", "3h 28m – 3h 37m (all stations)", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7} (EX Hayatoku 7)`],
      ["Child (6–11)", "—", "¥6,660", "¥6,980 Nozomi / ¥6,820", "¥12,120 / ¥11,960", "¥6,210 / ¥5,970"],
    ],
    note:
      "Adult, one way, Tokyo or Shinagawa to Kyoto. Reserved and Green seats are ¥200 less on off-peak dates, ¥200 more on peak dates and ¥400 more on the busiest dates; non-reserved is the same all year. A station window charges ¥200 more than smartEX (Nozomi reserved ¥14,170). EX Hayatoku seats are limited, sold from 10:00 one month ahead and not on busy dates such as New Year; EX Hayatoku 21 cannot be changed. Times: every train leaving Tokyo for Kyoto on JR Central's list for Monday 21 December 2026.",
    checked: "Last checked",
    srcLabels: ["smartEX reserved fares", "non-reserved fares", "Green Car fares", "EX Hayatoku 21", "EX Hayatoku 7", "JR Central train information", "JR Central season calendar (Japanese)"],
    peakLabel: "New Year & Lunar New Year",
    peakH2: "Is the Tokyo to Kyoto Shinkansen Busy Over New Year and in January–February?",
    peakLead: (
      <>
        <strong>Yes from 25 December to 5 January: every Nozomi is reserved-only and a reserved seat costs ¥200–¥400 more.</strong>{" "}
        After 4 January the calendar drops back. Most weekdays in January and February are off-peak dates (¥200 less), and
        the Lunar New Year weekend of 6–7 February 2027 is a regular-price weekend with non-reserved cars as usual.
      </>
    ),
    peakHead: ["Dates", "Nozomi seats", "Reserved Nozomi on smartEX", "What to do"],
    peakVerdict: ["25 Dec – 5 Jan", "Reserved-only", "¥14,170–¥14,370", "Book at 10:00 JST one month ahead; EX Hayatoku is not sold"],
    peakRows: [
      ["25–28 Dec, 31 Dec, 4 Jan", "Reserved-only", "¥14,170 (peak, +¥200)", "A non-reserved ticket only gets you standing room in the deck of a Nozomi"],
      ["29–30 Dec, 2–3 Jan", "Reserved-only", "¥14,370 (busiest, +¥400)", "The two busiest days each way; reserve as soon as sales open"],
      ["Mornings of 26, 29, 30 Dec from Tokyo", "Reserved-only", "As above", "JR Central's 9 Dec count showed these as the crowded westbound trains; most others still had seats"],
      ["Afternoons of 2–3 Jan into Tokyo", "Reserved-only", "¥14,370", "The crowded return trains; book the Kyoto → Tokyo leg early too"],
      ["1 Jan, 5 Jan", "Reserved-only", `${P.nozomi} (regular)`, "Quieter days inside the reserved-only period"],
      ["9–11 Jan 2027 (long weekend)", "Reserved-only", `${P.nozomi} (regular)`, "Reserve; Hikari and Kodama keep non-reserved cars"],
      ["Most weekdays, 6 Jan – 26 Feb", "Non-reserved cars as usual", "¥13,770 (off-peak, −¥200)", "The cheapest weeks of the winter; a few days ahead is usually enough"],
      ["6–7 Feb 2027 (Lunar New Year weekend)", "Non-reserved cars as usual", `${P.nozomi} (regular)`, "Not a JR peak; book a few days ahead for seats together"],
    ],
    peakSrc: ["JR Central: all-reserved Nozomi periods (Japanese)", "JR Central season calendar (Japanese)", "JR Central New Year bookings, 10 Dec 2026 (Japanese)", "read"],
    buyHeading: "Book the Tokyo → Kyoto seat",
    vsSmartex: (
      <>
        <strong>Japan Bullet Train vs smartEX:</strong> Japan Bullet Train adds {JBT_FEE} per person per one-way trip. For
        that you skip smartEX&apos;s sign-up and its 3-D Secure card check, order and get support in English, and can
        send the request up to 5 months ahead — it books the seat at 10:00 JST one month before and emails a QR code.
        smartEX charges no fee if your card registers.
      </>
    ),
    jbtBtn: "Book Tokyo → Kyoto on Japan Bullet Train →",
    klookBtn: "Check Tokyo → Kyoto seats on Klook →",
    sameDayHeading: "Book the Kyoto end the same day as your seat",
    sameDay: [
      { kind: "Hotel", why: "The shinkansen stops on the Hachijo side of Kyoto Station; a hotel there means no taxi with the cases." },
      { kind: "Evening tour", why: "Arrive by mid-afternoon on a Nozomi and the 3-hour Gion night walk fits the first evening." },
      { kind: "Data", why: "The QR ticket, the seat number and the city-bus routes from Kyoto Station are all on your phone." },
    ],
  },
  ko: {
    label: "좌석별 가격",
    h2: "도쿄~교토 신칸센 가격은 좌석 유형 및 열차 종류별로 얼마인가요?",
    lead: (
      <>
        <strong>노조미 지정석 {P.nozomi}, 자유석 {P.nonReserved}, 그린카 {P.greenNozomi}</strong>입니다(smartEX, 성인,
        평상시). 히카리와 고다마는 지정석과 그린카 요금이 ¥320 저렴하지만, 소요 시간은 각각 약 27분, 1시간 25분 더 깁니다. 자유석은 세 열차 모두 같은
        가격이며, 그린카는 전석 지정석입니다.
      </>
    ),
    head: ["열차", "도쿄 → 교토 소요 시간", "자유석", "지정석", "그린카", "사전 예약 할인(smartEX EX하야토쿠)"],
    verdictLabel: "결론",
    verdict: ["노조미", "약 2시간 12분", `${P.nonReserved}, 착석 보장 없음`, `${P.nozomi}: 가장 일반적`, P.greenNozomi, `21일 전까지 예약 시 ${P.hayatoku21}`],
    rows: [
      ["노조미", "2시간 7분~2시간 15분(대부분 2시간 12분)", P.nonReserved, P.nozomi, P.greenNozomi, `${P.hayatoku21}(EX하야토쿠 21, 21일 전까지)`],
      ["히카리", "2시간 34분~2시간 51분(대부분 2시간 39분)", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7}(EX하야토쿠 7, 7일 전까지)`],
      ["고다마", "3시간 28분~3시간 37분(모든 역에 정차)", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7}(EX하야토쿠 7)`],
      ["어린이(6~11세)", "—", "¥6,660", "노조미 ¥6,980 / ¥6,820", "¥12,120 / ¥11,960", "¥6,210 / ¥5,970"],
    ],
    note:
      "성인, 편도, 도쿄역 또는 시나가와역 → 교토역. 지정석과 그린카 요금은 비수기에 ¥200 할인되고, 성수기에는 ¥200, 최성수기에는 ¥400 추가되며 자유석은 연중 같은 가격입니다. 역 매표소에서 구매하면 smartEX보다 ¥200 비쌉니다(노조미 지정석 ¥14,170). EX하야토쿠는 좌석 수가 한정되어 있고 1개월 전 10:00부터 판매하며 연말연시 등 혼잡기에는 판매하지 않습니다. EX하야토쿠 21로 예매한 승차권은 변경할 수 없습니다. 소요 시간은 JR 도카이의 2026년 12월 21일(월) 도쿄발 교토역에 정차하는 모든 열차 기준입니다.",
    checked: "최종 확인",
    srcLabels: ["smartEX 지정석 요금표", "자유석 요금표", "그린카 요금표", "EX하야토쿠 21", "EX하야토쿠 7", "JR 도카이 운행 정보", "JR 도카이 운임 적용 기간표(일본어)"],
    peakLabel: "연말연시·설 연휴",
    peakH2: "연말연시와 1~2월에는 도쿄~교토 신칸센이 붐비나요?",
    peakLead: (
      <>
        <strong>12월 25일~1월 5일은 노조미가 전 좌석 지정석으로 운행되고 지정석 가격이 ¥200~¥400 오릅니다.</strong> 1월 4일 이후에는 요금 적용 기간이 평상시로 돌아가, 1~2월 평일 대부분은 비수기(¥200 할인)이고 2027년 설 연휴 주말(2월 6~7일)도 평상시 요금이 적용되며 자유석도 정상적으로 운영됩니다.
      </>
    ),
    peakHead: ["날짜", "노조미 좌석", "smartEX 노조미 지정석", "대처법"],
    peakVerdict: ["12월 25일~1월 5일", "전석 지정석", "¥14,170~¥14,370", "1개월 전 일본 시간 10:00에 예매. EX하야토쿠 판매 없음"],
    peakRows: [
      ["12월 25~28일, 31일, 1월 4일", "전석 지정석", "¥14,170(성수기, +¥200)", "노조미는 자유석 승차권으로 탑승하면 객실 사이 통로(데크)에 서서 이동해야 합니다"],
      ["12월 29~30일, 1월 2~3일", "전석 지정석", "¥14,370(최성수기, +¥400)", "가장 붐비는 날. 판매 시작 즉시 예매"],
      ["12월 26·29·30일 오전 도쿄발", "전석 지정석", "위와 같음", "JR 도카이의 12월 9일 집계 기준 혼잡한 하행 열차. 그 밖의 열차는 대부분 좌석에 여유가 있음"],
      ["1월 2~3일 오후 도쿄행", "전석 지정석", "¥14,370", "혼잡한 도쿄행 열차. 교토 → 도쿄 편도 승차권은 미리 예매"],
      ["1월 1일, 1월 5일", "전석 지정석", `${P.nozomi}(평상시)`, "전석 지정석 기간 중 비교적 한산한 날"],
      ["2027년 1월 9~11일(연휴)", "전석 지정석", `${P.nozomi}(평상시)`, "예매 권장. 히카리·고다마는 자유석 운영"],
      ["1월 6일~2월 26일 평일 대부분", "자유석 정상 운영", "¥13,770(비수기, −¥200)", "겨울 중 가장 저렴한 기간. 며칠 전 예매로 충분"],
      ["2027년 2월 6~7일(설 연휴 주말)", "자유석 정상 운영", `${P.nozomi}(평상시)`, "JR 운임 기준 성수기에 해당하지 않음. 나란히 앉으려면 며칠 전에 예매"],
    ],
    peakSrc: ["JR 도카이: 노조미 전석 지정석 기간(일본어)", "JR 도카이 운임 적용 기간표(일본어)", "JR 도카이 연말연시 예약 현황, 2026년 12월 10일(일본어)", "확인"],
    buyHeading: "도쿄 → 교토 좌석 예매",
    vsSmartex: (
      <>
        <strong>Japan Bullet Train과 smartEX의 차이:</strong> Japan Bullet Train은 1인당 편도 기준 {JBT_FEE}의 수수료가
        붙습니다. 대신 smartEX 회원 가입과 3-D Secure 카드 인증이 필요 없고, 영어로 예매를 신청하고 문의할 수 있으며, 최대 5개월 전부터
        신청해 두면 1개월 전 일본 시간 10:00에 대신 예매하고 QR 코드를 이메일로 보내 줍니다. 카드 등록이 가능하다면 smartEX는
        수수료가 없습니다.
      </>
    ),
    jbtBtn: "Japan Bullet Train에서 도쿄 → 교토 예매 →",
    klookBtn: "클룩에서 도쿄 → 교토 신칸센 좌석 보기 →",
    sameDayHeading: "신칸센 승차권과 함께 예약하면 좋은 교토 여행 상품",
    sameDay: [
      { kind: "호텔", label: "교토역 주변 호텔", ctaLabel: "클룩에서 교토역 호텔 보기 →", why: "신칸센은 교토역 하치조 출구 쪽에 도착하므로, 역 근처 호텔에 묵으면 짐을 들고 택시를 탈 필요가 없습니다." },
      { kind: "야간 투어", label: "교토 기온 야간 가이드 워킹 투어(3시간)", ctaLabel: "기온 야간 투어 보기 →", why: "노조미로 오후 중반까지 교토에 도착하면 첫날 저녁 일정에 3시간짜리 기온 야간 도보 투어를 추가할 수 있습니다." },
      { kind: "데이터", label: "클룩 일본 eSIM", ctaLabel: "클룩에서 eSIM 보기 →", why: "QR 승차권과 좌석 번호, 교토역에서 이용할 시내버스 노선을 모두 휴대폰으로 확인할 수 있습니다." },
    ],
  },
  "zh-tw": {
    label: "各座位價格",
    h2: "東京到京都新幹線各車種、各座位多少錢？",
    lead: (
      <>
        <strong>希望號指定席 {P.nozomi}、自由席 {P.nonReserved}、綠色車廂 {P.greenNozomi}</strong>（smartEX，成人，一般期）。光號與回聲號的指定席和綠色車廂便宜
        ¥320，但分別多花約 27 分鐘與 1 小時 25 分鐘；自由席三種列車同價，綠色車廂全為指定席。
      </>
    ),
    head: ["列車", "東京 → 京都所需時間", "自由席", "指定席", "綠色車廂", "提早預訂（smartEX EX 早特）"],
    verdictLabel: "結論",
    verdict: ["希望號", "約 2 小時 12 分", `${P.nonReserved}，不保證有座位`, `${P.nozomi}：最常見的選擇`, P.greenNozomi, `提前 21 天以上預訂 ${P.hayatoku21}`],
    rows: [
      ["希望號 Nozomi", "2 小時 7 分～2 小時 15 分（多為 2 小時 12 分）", P.nonReserved, P.nozomi, P.greenNozomi, `${P.hayatoku21}（EX 早特 21，21 天前）`],
      ["光號 Hikari", "2 小時 34 分～2 小時 51 分（多為 2 小時 39 分）", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7}（EX 早特 7，7 天前）`],
      ["回聲號 Kodama", "3 小時 28 分～3 小時 37 分（每站皆停靠）", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7}（EX 早特 7）`],
      ["兒童（6～11 歲）", "—", "¥6,660", "希望號 ¥6,980 / ¥6,820", "¥12,120 / ¥11,960", "¥6,210 / ¥5,970"],
    ],
    note:
      "成人、單程、東京或品川 → 京都。指定席與綠色車廂在淡季便宜 ¥200、旺季加 ¥200、最旺季加 ¥400；自由席全年同價。在車站售票櫃檯購票比 smartEX 貴 ¥200（希望號指定席 ¥14,170）。EX 早特座位有限，1 個月前 10:00 開賣，日本年末年始等尖峰日期不販售；EX 早特 21 車票無法變更。車程依據 JR 東海 2026 年 12 月 21 日（一）所有自東京出發並停靠京都的列車時刻表整理。",
    checked: "最後確認",
    srcLabels: ["smartEX 指定席票價表", "自由席票價表", "綠色車廂票價表", "EX 早特 21", "EX 早特 7", "JR 東海列車資訊", "JR 東海季節月曆（日文）"],
    peakLabel: "日本年末年始・農曆新年",
    peakH2: "日本年末年始和 1～2 月東京到京都新幹線會很擠嗎？",
    peakLead: (
      <>
        <strong>12 月 25 日～1 月 5 日希望號全車指定席，指定席價格加 ¥200～¥400。</strong>1 月 4 日之後恢復平常：1～2 月大多數平日是淡季（便宜 ¥200），2027
        年農曆新年週末（2 月 6～7 日）為一般期價格，自由席照常。
      </>
    ),
    peakHead: ["日期", "希望號座位", "smartEX 希望號指定席", "怎麼做"],
    peakVerdict: ["12/25～1/5", "全車指定席", "¥14,170～¥14,370", "1 個月前日本時間 10:00 訂票；EX 早特不販售"],
    peakRows: [
      ["12/25～28、12/31、1/4", "全車指定席", "¥14,170（旺季 +¥200）", "持自由席票搭希望號只能站在車廂連接處"],
      ["12/29～30、1/2～3", "全車指定席", "¥14,370（最旺季 +¥400）", "最擠的日子，一開賣就訂"],
      ["12/26、29、30 上午從東京出發", "全車指定席", "同上", "JR 東海 12/9 的統計顯示，這些往京都方向的列車較為擁擠，其他班次多半還有座位"],
      ["1/2～3 下午往東京", "全車指定席", "¥14,370", "回程列車較為擁擠，京都 → 東京的車票也應提早預訂"],
      ["1/1、1/5", "全車指定席", `${P.nozomi}（一般期）`, "全車指定席期間內乘客較少的日期"],
      ["2027/1/9～11（連假）", "全車指定席", `${P.nozomi}（一般期）`, "建議訂位；光號・回聲號仍有自由席"],
      ["1/6～2/26 大多數平日", "自由席照常", "¥13,770（淡季 −¥200）", "冬季最便宜的時段，幾天前訂即可"],
      ["2027/2/6～7（農曆新年週末）", "自由席照常", `${P.nozomi}（一般期）`, "不是 JR 的旺季；想坐在一起提早幾天訂"],
    ],
    peakSrc: ["JR 東海：希望號全車指定席期間（日文）", "JR 東海季節月曆（日文）", "JR 東海年末年初訂位狀況，2026/12/10（日文）", "確認"],
    buyHeading: "預訂東京 → 京都座位",
    vsSmartex: (
      <>
        <strong>Japan Bullet Train 和 smartEX 的差別：</strong>Japan Bullet Train 每人每趟單程加收 {JBT_FEE}。透過此服務，您不必註冊
        smartEX、不必通過 3-D Secure 信用卡驗證、可用英文下單與詢問，且最早 5 個月前就能送出申請，由對方在 1 個月前日本時間 10:00
        代訂並以電子郵件寄送 QR Code。信用卡能註冊的話，smartEX 沒有手續費。
      </>
    ),
    jbtBtn: "在 Japan Bullet Train 預訂東京 → 京都 →",
    klookBtn: "在 Klook 查看東京 → 京都新幹線座位 →",
    sameDayHeading: "訂好新幹線車票後，也一併預訂京都的住宿及行程",
    sameDay: [
      { kind: "飯店", label: "京都車站周邊飯店", ctaLabel: "在 Klook 看京都車站飯店 →", why: "新幹線停在京都車站八條口一側，住車站附近就不必拖著行李搭計程車。" },
      { kind: "夜間導覽", label: "京都祇園夜間導覽步行團（3 小時）", ctaLabel: "查看祇園夜間導覽 →", why: "搭希望號下午前抵達，第一晚就能排進 3 小時的祇園夜間步行導覽。" },
      { kind: "上網", label: "Klook 日本 eSIM", ctaLabel: "在 Klook 看 eSIM →", why: "可直接用手機查看 QR Code 電子車票、座位號碼及從京都車站出發的市營巴士路線。" },
    ],
  },
  "zh-cn": {
    label: "各座位价格",
    h2: "东京到京都的新干线，不同列车类型和座席类别的票价是多少？",
    lead: (
      <>
        <strong>希望号指定席 {P.nozomi}、自由席 {P.nonReserved}、绿色车厢 {P.greenNozomi}</strong>（smartEX，成人，平常期）。光号和回声号的指定席与绿色车厢便宜
        ¥320，但分别多花约 27 分钟和 1 小时 25 分钟；自由席三种列车同价，绿色车厢全部为指定席。
      </>
    ),
    head: ["列车", "东京 → 京都所需时间", "自由席", "指定席", "绿色车厢", "提前预订（smartEX EX 早特）"],
    verdictLabel: "推荐选择",
    peakVerdictLabel: "重点关注",
    colon: "：",
    verdict: ["希望号", "约 2 小时 12 分", `${P.nonReserved}，不保证有座位`, `${P.nozomi}：最常见的选择`, P.greenNozomi, `提前 21 天以上预订 ${P.hayatoku21}`],
    rows: [
      ["希望号 Nozomi", "2 小时 7 分～2 小时 15 分（多为 2 小时 12 分）", P.nonReserved, P.nozomi, P.greenNozomi, `${P.hayatoku21}（EX 早特 21，21 天前）`],
      ["光号 Hikari", "2 小时 34 分～2 小时 51 分（多为 2 小时 39 分）", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7}（EX 早特 7，7 天前）`],
      ["回声号 Kodama", "3 小时 28 分～3 小时 37 分（每站均停靠）", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7}（EX 早特 7）`],
      ["儿童（6～11 岁）", "—", "¥6,660", "¥6,980（希望号）/ ¥6,820", "¥12,120 / ¥11,960", "¥6,210 / ¥5,970"],
    ],
    note:
      "成人、单程、东京或品川 → 京都。指定席和绿色车厢在淡季便宜 ¥200、旺季加 ¥200、最旺季加 ¥400；自由席全年同价。车站窗口比 smartEX 贵 ¥200（希望号指定席 ¥14,170）。EX 早特座位有限，1 个月前 10:00 开售，日本新年假期等客流高峰日期不发售；EX 早特 21 不能改签。所需时间依据 JR 东海 2026 年 12 月 21 日（周一）从东京出发、停靠京都的全部列车。",
    checked: "最后核实",
    srcLabels: ["smartEX 指定席票价表", "自由席票价表", "绿色车厢票价表", "EX 早特 21", "EX 早特 7", "JR 东海列车信息", "JR 东海季节日历（日文）"],
    peakLabel: "日本新年与春节",
    peakH2: "日本新年和 1～2 月东京到京都新干线会很挤吗？",
    peakLead: (
      <>
        <strong>12 月 25 日～1 月 5 日希望号全车指定席，指定席价格加 ¥200～¥400。</strong>1 月 4 日之后恢复正常：1～2 月大多数工作日是淡季（便宜 ¥200），2027
        年春节周末（2 月 6～7 日）为平常期价格，自由席照常。
      </>
    ),
    peakHead: ["日期", "希望号座位", "smartEX 希望号指定席", "订票建议"],
    peakVerdict: ["12/25～1/5", "全车指定席", "¥14,170～¥14,370", "1 个月前日本时间 10:00 订票；EX 早特不售"],
    peakRows: [
      ["12/25～28、12/31、1/4", "全车指定席", "¥14,170（旺季 +¥200）", "持自由席票乘希望号只能站在车厢连接处"],
      ["12/29～30、1/2～3", "全车指定席", "¥14,370（最旺季 +¥400）", "客流量最大的日期，建议车票一开售就预订"],
      ["12/26、29、30 上午从东京出发", "全车指定席", "同上", "JR 东海 12/9 统计中拥挤的西行列车，其他车次大多还有座位"],
      ["1/2～3 下午开往东京", "全车指定席", "¥14,370", "返程列车客流量大，京都至东京的车票也需提前预订"],
      ["1/1、1/5", "全车指定席", `${P.nozomi}（平常期）`, "全车指定席期间客流量相对较少的日期"],
      ["2027/1/9～11（连续假期）", "全车指定席", `${P.nozomi}（平常期）`, "建议订座；光号和回声号仍有自由席"],
      ["1/6～2/26 大多数工作日", "自由席照常", "¥13,770（淡季 −¥200）", "冬季最便宜的时段，提前几天订即可"],
      ["2027/2/6～7（春节周末）", "自由席照常", `${P.nozomi}（平常期）`, "不是 JR 的旺季；想坐在一起就提前几天订"],
    ],
    peakSrc: ["JR 东海：希望号全车指定席期间（日文）", "JR 东海季节日历（日文）", "JR 东海年末年初订座情况，2026/12/10（日文）", "确认"],
    buyHeading: "预订东京 → 京都座位",
    vsSmartex: (
      <>
        <strong>Japan Bullet Train 和 smartEX 的区别：</strong>Japan Bullet Train 每人每趟单程加收 {JBT_FEE}。使用该服务的好处是无需注册
        smartEX、不用通过 3-D Secure 信用卡验证、可以用英文下单和咨询，而且最早 5 个月前就能提交申请，由平台于乘车日期前 1 个月的日本时间 10:00
        代为订票并通过电子邮件发送乘车二维码。信用卡能注册的话，smartEX 没有手续费。
      </>
    ),
    jbtBtn: "在 Japan Bullet Train 预订东京 → 京都 →",
    klookBtn: "在 Klook 查看东京 → 京都新干线座位 →",
    sameDayHeading: "预订新干线车票时，也可以一并安排京都的住宿和行程",
    sameDay: [
      { kind: "酒店", label: "京都站周边酒店", ctaLabel: "在 Klook 看京都站酒店 →", why: "新干线停在京都站八条口一侧，住车站附近就不用拖着行李打车。" },
      { kind: "夜间导览", label: "京都祇园夜间导览步行团（3 小时）", ctaLabel: "查看祇园夜间导览 →", why: "乘希望号下午前到达，第一晚就能安排 3 小时的祇园夜间步行导览。" },
      { kind: "上网", label: "Klook 日本 eSIM", ctaLabel: "在 Klook 看 eSIM →", why: "二维码车票、座位号和京都站出发的市营巴士路线都在手机上。" },
    ],
  },
  th: {
    label: "ราคาตามที่นั่ง",
    h2: "ชินคันเซ็นโตเกียวไปเกียวโตราคาเท่าไหร่ แยกตามที่นั่งและขบวน?",
    lead: (
      <>
        <strong>ตั๋วแบบระบุที่นั่งขบวน Nozomi {P.nozomi} ตั๋วแบบไม่ระบุที่นั่ง {P.nonReserved} และ Green Car {P.greenNozomi}</strong> (smartEX ผู้ใหญ่
        ช่วงปกติ) ตั๋วแบบระบุที่นั่งและกรีนคาร์ของขบวนฮิคาริ (Hikari) และโคดามะ (Kodama) ถูกกว่า ¥320 แต่ใช้เวลานานกว่าราว 27 นาทีและ 1 ชั่วโมง 25 นาที
        ตั๋วแบบไม่ระบุที่นั่งราคาเท่ากันทั้งสามขบวน และที่นั่งในกรีนคาร์เป็นแบบระบุที่นั่งทั้งหมด
      </>
    ),
    head: ["ขบวน", "เวลาโตเกียว → เกียวโต", "ที่นั่งแบบไม่ระบุที่นั่ง", "ที่นั่งแบบระบุที่นั่ง", "กรีนคาร์ (Green Car)", "จองล่วงหน้า (smartEX EX Hayatoku)"],
    verdictLabel: "สรุป",
    verdict: ["โนโซมิ", "ประมาณ 2 ชม. 12 นาที", `${P.nonReserved} ไม่รับประกันว่าจะมีที่นั่งว่าง`, `${P.nozomi}: ตัวเลือกปกติ`, P.greenNozomi, `${P.hayatoku21} ถ้าจองล่วงหน้า 21 วันขึ้นไป`],
    rows: [
      ["โนโซมิ (Nozomi)", "2 ชม. 7 นาที – 2 ชม. 15 นาที (ส่วนใหญ่ 2 ชม. 12 นาที)", P.nonReserved, P.nozomi, P.greenNozomi, `${P.hayatoku21} (EX Hayatoku 21 จองล่วงหน้าอย่างน้อย 21 วัน)`],
      ["ฮิคาริ (Hikari)", "2 ชม. 34 นาที – 2 ชม. 51 นาที (ส่วนใหญ่ 2 ชม. 39 นาที)", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7} (EX Hayatoku 7 จองล่วงหน้าอย่างน้อย 7 วัน)`],
      ["โคดามะ (Kodama)", "3 ชม. 28 นาที – 3 ชม. 37 นาที (จอดทุกสถานี)", P.nonReserved, P.hikari, P.greenHikari, `${P.hayatoku7} (EX Hayatoku 7)`],
      ["เด็ก (6–11 ปี)", "—", "¥6,660", "Nozomi ¥6,980 / ¥6,820", "¥12,120 / ¥11,960", "¥6,210 / ¥5,970"],
    ],
    note:
      "ผู้ใหญ่ เที่ยวเดียว โตเกียวหรือชินางาวะ → เกียวโต ราคาตั๋วแบบระบุที่นั่งและกรีนคาร์ลดลง ¥200 ในช่วงนอกฤดูท่องเที่ยว เพิ่มขึ้น ¥200 ในช่วงไฮซีซัน และเพิ่มขึ้น ¥400 ในวันที่มีผู้โดยสารหนาแน่นที่สุด ส่วนตั๋วแบบไม่ระบุที่นั่งราคาเท่ากันทั้งปี ตั๋วที่เคาน์เตอร์จำหน่ายตั๋วที่สถานีแพงกว่า smartEX ¥200 (Nozomi ตั๋วแบบระบุที่นั่ง ¥14,170) ตั๋วราคาพิเศษ EX Hayatoku มีจำนวนจำกัด เปิดขายเวลา 10:00 น. ล่วงหน้า 1 เดือนก่อนวันเดินทาง และไม่เปิดจำหน่ายในช่วงที่มีผู้โดยสารหนาแน่น เช่น ช่วงปีใหม่ ตั๋ว EX Hayatoku 21 ไม่สามารถเปลี่ยนแปลงการจองได้ เวลาเดินทางมาจากทุกขบวนที่ออกจากโตเกียวและจอดเกียวโตในข้อมูลของ JR Central วันจันทร์ที่ 21 ธ.ค. 2026",
    checked: "ตรวจสอบล่าสุด",
    srcLabels: ["ตารางราคาตั๋วแบบระบุที่นั่ง smartEX", "ราคาตั๋วแบบไม่ระบุที่นั่ง", "ราคา Green Car", "EX Hayatoku 21", "EX Hayatoku 7", "ข้อมูลเดินรถ JR Central", "ปฏิทินช่วงอัตราค่าโดยสารของ JR Central (ภาษาญี่ปุ่น)"],
    peakLabel: "ปีใหม่และตรุษจีน",
    peakH2: "ช่วงปีใหม่และเดือนมกราคม–กุมภาพันธ์ ชินคันเซ็นโตเกียวไปเกียวโตมีผู้โดยสารหนาแน่นไหม?",
    peakLead: (
      <>
        <strong>มีผู้โดยสารหนาแน่นตั้งแต่ 25 ธ.ค. ถึง 5 ม.ค.: Nozomi ทุกขบวนเป็นที่นั่งแบบระบุที่นั่งทั้งหมด และราคาตั๋วแบบระบุที่นั่งแพงขึ้น ¥200–¥400</strong> หลัง 4 ม.ค.
        ราคากลับเป็นปกติ วันธรรมดาส่วนใหญ่ในเดือนมกราคมและกุมภาพันธ์เป็นช่วงนอกฤดูท่องเที่ยว (ถูกลง ¥200) และช่วงสุดสัปดาห์เทศกาลตรุษจีน วันที่ 6–7 ก.พ. 2027
        ใช้อัตราค่าโดยสารปกติ มีที่นั่งแบบไม่ระบุที่นั่งตามปกติ
      </>
    ),
    peakHead: ["วันที่", "ที่นั่ง Nozomi", "Nozomi ตั๋วแบบระบุที่นั่งบน smartEX", "ควรทำอย่างไร"],
    peakVerdict: ["25 ธ.ค. – 5 ม.ค.", "ที่นั่งแบบระบุที่นั่งทั้งหมด", "¥14,170–¥14,370", "จองเวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง; ไม่มี EX Hayatoku"],
    peakRows: [
      ["25–28 ธ.ค., 31 ธ.ค., 4 ม.ค.", "ที่นั่งแบบระบุที่นั่งทั้งหมด", "¥14,170 (ไฮซีซัน +¥200)", "ผู้ถือตั๋วแบบไม่ระบุที่นั่งขึ้นขบวนโนโซมิได้ แต่ต้องยืนบริเวณโถงทางขึ้นลงระหว่างตู้โดยสาร"],
      ["29–30 ธ.ค., 2–3 ม.ค.", "ที่นั่งแบบระบุที่นั่งทั้งหมด", "¥14,370 (มีผู้โดยสารหนาแน่นที่สุด +¥400)", "วันที่มีผู้โดยสารหนาแน่นที่สุด จองทันทีที่เปิดขาย"],
      ["ช่วงเช้า 26, 29, 30 ธ.ค. ออกจากโตเกียว", "ที่นั่งแบบระบุที่นั่งทั้งหมด", "ตามข้างต้น", "ข้อมูลของ JR Central วันที่ 9 ธ.ค. ระบุว่าขบวนเหล่านี้มีผู้โดยสารหนาแน่น ขบวนอื่นส่วนใหญ่ยังมีที่นั่ง"],
      ["ช่วงบ่าย 2–3 ม.ค. เข้าโตเกียว", "ที่นั่งแบบระบุที่นั่งทั้งหมด", "¥14,370", "ขบวนขากลับที่มีผู้โดยสารหนาแน่น จองขาเกียวโต → โตเกียวไว้ก่อนด้วย"],
      ["1 ม.ค., 5 ม.ค.", "ที่นั่งแบบระบุที่นั่งทั้งหมด", `${P.nozomi} (ปกติ)`, "วันที่มีผู้โดยสารน้อยกว่าในช่วงที่เป็นที่นั่งแบบระบุที่นั่งทั้งหมด"],
      ["9–11 ม.ค. 2027 (วันหยุดยาว)", "ที่นั่งแบบระบุที่นั่งทั้งหมด", `${P.nozomi} (ปกติ)`, "ควรจอง; Hikari และ Kodama ยังมีที่นั่งแบบไม่ระบุที่นั่ง"],
      ["วันธรรมดาส่วนใหญ่ 6 ม.ค. – 26 ก.พ.", "มีที่นั่งแบบไม่ระบุที่นั่งตามปกติ", "¥13,770 (นอกฤดูท่องเที่ยว −¥200)", "ช่วงที่ถูกที่สุดของฤดูหนาว จองล่วงหน้าไม่กี่วันก็พอ"],
      ["6–7 ก.พ. 2027 (สุดสัปดาห์ตรุษจีน)", "มีที่นั่งแบบไม่ระบุที่นั่งตามปกติ", `${P.nozomi} (ปกติ)`, "ไม่ใช่ช่วงไฮซีซันของ JR; จองล่วงหน้าไม่กี่วันถ้าอยากนั่งติดกัน"],
    ],
    peakSrc: ["JR Central: ช่วง Nozomi ที่นั่งแบบระบุที่นั่งทั้งหมด (ภาษาญี่ปุ่น)", "ปฏิทินช่วงอัตราค่าโดยสารของ JR Central (ภาษาญี่ปุ่น)", "JR Central ยอดจองช่วงปีใหม่ 10 ธ.ค. 2026 (ภาษาญี่ปุ่น)", "ตรวจสอบ"],
    buyHeading: "จองที่นั่งโตเกียว → เกียวโต",
    vsSmartex: (
      <>
        <strong>Japan Bullet Train ต่างจาก smartEX อย่างไร:</strong> Japan Bullet Train มีค่าธรรมเนียม {JBT_FEE} ต่อคนต่อเที่ยว
        โดยไม่จำเป็นต้องสมัครสมาชิก smartEX ไม่ต้องผ่านการยืนยันบัตร 3-D Secure จองและติดต่อสอบถามเป็นภาษาอังกฤษได้ และส่งคำขอได้ล่วงหน้าถึง 5
        เดือน Japan Bullet Train จะดำเนินการจองให้เวลา 10:00 น. ตามเวลาญี่ปุ่น ล่วงหน้า 1 เดือนก่อนวันเดินทาง แล้วส่ง QR Code ทางอีเมล ถ้าบัตรลงทะเบียนกับ smartEX ได้ smartEX
        ไม่มีค่าธรรมเนียม
      </>
    ),
    jbtBtn: "จองโตเกียว → เกียวโตกับ Japan Bullet Train →",
    klookBtn: "ดูที่นั่งชินคันเซ็นโตเกียว → เกียวโตบน Klook →",
    sameDayHeading: "จองบริการและกิจกรรมในเกียวโตพร้อมกับการจองตั๋วรถไฟ",
    sameDay: [
      { kind: "โรงแรม", label: "โรงแรมใกล้สถานีเกียวโต", ctaLabel: "ดูโรงแรมใกล้สถานีเกียวโตบน Klook →", why: "ชานชาลาชินคันเซ็นอยู่ทางฝั่งฮาจิโจของสถานีเกียวโต พักใกล้สถานีจะได้ไม่ต้องขนกระเป๋าขึ้นแท็กซี่" },
      { kind: "ทัวร์กลางคืน", label: "ทัวร์เดินกิออนยามค่ำพร้อมไกด์ (3 ชั่วโมง)", ctaLabel: "ดูทัวร์กิออนยามค่ำ →", why: "นั่ง Nozomi ถึงก่อนบ่ายแก่ ๆ ก็สามารถเข้าร่วมทัวร์เดินเที่ยวกิออนยามค่ำคืน 3 ชั่วโมงในคืนแรกได้" },
      { kind: "อินเทอร์เน็ต", label: "Klook Japan eSIM", ctaLabel: "ดู eSIM บน Klook →", why: "สามารถดูตั๋ว QR Code หมายเลขที่นั่ง และเส้นทางรถบัสจากสถานีเกียวโตได้ทั้งหมดผ่านโทรศัพท์มือถือ" },
    ],
  },
};

const lk = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);
const cell = { fontSize: "0.86rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

function Table({ head, verdictLabel, colon = ": ", verdict, rows }: { head: string[]; verdictLabel: string; colon?: string; verdict: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{verdictLabel}{colon}{verdict[0]}</td>
              {verdict.slice(1).map((v, i) => <td key={i} style={cell}><strong>{v}</strong></td>)}
            </tr>
            {rows.map((r) => (
              <tr key={r[0]}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r[0]}</td>
                {r.slice(1).map((c, j) => <td key={j} style={cell}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** H2 + seat × train fare table, conclusion row first, with the dated sources under it. */
export function TokyoKyotoSeatFares({ locale = "en" }: { locale?: Loc }) {
  const t = COPY[locale];
  const s = t.srcLabels;
  return (
    <section className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>{t.label}</span>
      <h2 className={styles.sectionTitle}>{t.h2}</h2>
      <p className={styles.bodyText}>{t.lead}</p>
      <Table head={t.head} verdictLabel={t.verdictLabel} colon={t.colon} verdict={t.verdict} rows={t.rows} />
      <p className={styles.bodyText} style={noteStyle}>{t.note}</p>
      <p className={styles.bodyText} style={noteStyle}>
        {t.checked}{t.colon ?? ": "}{fmtDate[locale]} — {lk(SRC.reserved, s[0])}, {lk(SRC.nonReserved, s[1])}, {lk(SRC.green, s[2])},{" "}
        {lk(SRC.h21, s[3])}, {lk(SRC.h7, s[4])}, {lk(SRC.traininfo, s[5])}, {lk(SRC.season, s[6])}.
      </p>
    </section>
  );
}

/** H2 + New Year / January–February table (all-reserved Nozomi, season surcharges, Lunar New Year). */
export function TokyoKyotoPeakDates({ locale = "en" }: { locale?: Loc }) {
  const t = COPY[locale];
  const s = t.peakSrc;
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>{t.peakLabel}</span>
      <h2 className={styles.sectionTitle}>{t.peakH2}</h2>
      <p className={styles.bodyText}>{t.peakLead}</p>
      <Table head={t.peakHead} verdictLabel={t.peakVerdictLabel ?? t.verdictLabel} colon={t.colon} verdict={t.peakVerdict} rows={t.peakRows} />
      <p className={styles.bodyText} style={noteStyle}>
        {t.checked}{t.colon ?? ": "}{fmtDate[locale]} — {lk(SRC.nozomi, s[0])}, {lk(SRC.season, s[1])}; {lk(SRC.bookings, s[2])} ({s[3]}{" "}
        {fmtDate20[locale]}).
      </p>
    </section>
  );
}

/**
 * Directly under the smartEX vs Japan Bullet Train table: the one-line difference, the Japan Bullet Train
 * button (main CTA, ¥1,000 per booking, ?via=masaru) with the Klook Tokyo → Kyoto rail page (2%) beside it,
 * then the same-day cards required under a 2% product.
 */
export function TokyoKyotoBuyButtons({ locale = "en" }: { locale?: Loc }) {
  const t = COPY[locale];
  const klookUrl = locale === "en" ? shinkansenTokyoKyoto.url : klookFor(shinkansenTokyoKyoto.url, locale);
  const loc = (u: string) => (locale === "en" ? u : klookFor(u, locale));
  const products = [
    { label: "Hotels around Kyoto Station", ctaLabel: "Check Kyoto Station hotels on Klook →", url: kyotoStayAreas[0].url },
    { label: kyotoGionNightWalkingTour.title, ctaLabel: "Check the Gion night walk →", url: kyotoGionNightWalkingTour.url },
    { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url },
  ];
  const cards: KlookSameDayCard[] = products.map((p, i) => ({
    label: t.sameDay[i].label ?? p.label,
    ctaLabel: t.sameDay[i].ctaLabel ?? p.ctaLabel,
    url: loc(p.url),
    kind: t.sameDay[i].kind,
    why: t.sameDay[i].why,
  }));
  return (
    <>
      <div className={styles.verdictBox} data-placement="r05-jbt-tokyokyoto-table" style={{ marginTop: "1.5rem" }}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>{t.buyHeading}</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.pickCtaRow}>
            <a href={jbtUrls.tokyoKyoto} target="_blank" rel={INBOUND_REL} className={styles.verdictBtn}>
              {t.jbtBtn}
            </a>
            <KlookLink href={klookUrl} adPlacement="r05-klook-tokyokyoto-table" target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              {t.klookBtn}
            </KlookLink>
          </div>
          <p className={styles.verdictText} style={{ marginTop: "1rem" }}>{t.vsSmartex}</p>
        </div>
      </div>
      <KlookSameDayCards heading={t.sameDayHeading} cards={cards} adPlacement="r05-same-day-tokyokyoto" locale={locale} />
    </>
  );
}
