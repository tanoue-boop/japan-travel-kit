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
import {
  fukuokaStayAreas,
  klookEsim,
  jrKyushuPassTripPrep,
  jrKyushuRailPass,
  jrKyushuSameDayCards,
  yufuinBeppuNoMoriTour,
  nagasakiSmallGroupDayTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { agodaCityUrl } from "../../../../lib/agoda-links";

// Korean edition of /guides/transport/jr-kyushu-rail-pass, as of 2026-12-06 (task
// jtk-20261206-TR03). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Kyushu, checked 1 Dec 2026);
// nothing added and no first-hand claims.
// Title term: JR 큐슈 레일패스. JR Kyushu's own Korean pages write "JR 큐슈 레일 패스" and name the
// areas 전큐슈 / 북큐슈 / 남큐슈 (jrkyushu.co.jp/korean/railpass/railpass.html), pelago.com/ko writes
// "JR 큐슈 레일 패스"; travel blogs (waug, todolist-japan, 12go ko) also use 규슈, which the
// description carries once. Naver itself could not be searched from here.
// Klook ad id: the spare list in data/klook-adids.json was empty on 6 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// Re-synced with the English page on 2026-12-09 (task jtk-20261209-R02): new title/H1, price table by
// 3/5/7 days, area, break-even and exchange-counter tables, "which pass" H2, buying section and FAQ.
// Re-synced on 2026-12-16 (task jtk-20261216-R01): "which pass" table (incl. Fukuoka Wide → Mobile Pass),
// Northern pass worth-it H2, Hakata–Kokura H2, seat reservations and refunds table, FAQ, hotel block.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/jr-kyushu-rail-pass";
const TITLE = "JR 큐슈 레일패스 2026: 전큐슈·북큐슈·남큐슈 가격";
const DESC =
  "JR 큐슈 레일패스 2026: 전큐슈 3/5/7일 ¥22,000~, 북큐슈 ¥15,000/¥17,000, 남큐슈 ¥12,000. 어느 패스가 이득?";

const CHECKED_ISO = "2026-12-16";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const GUIDEBOOK = "https://www.jrkyushu.co.jp/english/pdf/railpass_guidebook.pdf";
const REVISION_2025 = "https://www.jrkyushu.co.jp/english/pdf/price_revision2025.pdf";
const AOU_PASS = "https://www.jrkyushu.co.jp/train/kyushu-de-ao/";
const FARE_SOURCE = "https://www.jrkyushu.co.jp/railway/kaitei/pdf/241217_unchinkaitei_guidebook.pdf";
const JR_PASS_REVISION = "https://www.jrkyushu.co.jp/news/__icsFiles/afieldfile/2026/04/16/20260409_Price_revision_for_the_Japan_Rail_Pass.pdf";
const MOBILE_PASS = "https://www.jrkyushu.co.jp/english/railpass/mobilepass.html";
const NEWS = "https://www.jrkyushu.co.jp/english/news/";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HAKATA_HOTELS_URL = klookFor(fukuokaStayAreas[1].url, LOCALE);
const YUFUIN_TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const NAGASAKI_TOUR_URL = klookFor(nagasakiSmallGroupDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 표 1: 종류 × 3일 / 5일 / 7일 × 성인 / 어린이(JR 큐슈 공식 목록). 첫 줄은 결론. 판매하지 않는 기간은 "—". */
const priceRows = [
  {
    pass: "결론: 하카타 ⇄ 가고시마추오 = 전큐슈, 후쿠오카·벳푸·유후인·나가사키 = 북큐슈 패스",
    d3: "전큐슈 ¥22,000 · 북큐슈 ¥15,000",
    d5: "전큐슈 ¥24,000 · 북큐슈 ¥17,000",
    d7: "전큐슈 ¥26,000",
    online: "JR 큐슈 온라인 예매는 ¥1,000 저렴",
  },
  {
    pass: "전큐슈 레일패스",
    d3: "¥22,000 / ¥11,000",
    d5: "¥24,000 / ¥12,000",
    d7: "¥26,000 / ¥13,000",
    online: "¥21,000 / ¥23,000 / ¥25,000",
  },
  {
    pass: "북큐슈 레일패스",
    d3: "¥15,000 / ¥7,500",
    d5: "¥17,000 / ¥8,500",
    d7: "—",
    online: "¥14,000 / ¥16,000",
  },
  {
    pass: "남큐슈 레일패스",
    d3: "¥12,000 / ¥6,000",
    d5: "—",
    d7: "—",
    online: "¥11,000",
  },
];

/** 표 1b: 패스별 이용 구역. */
const areaRows = [
  { pass: "전큐슈", area: "시모노세키를 포함한 JR 큐슈 전 노선. 큐슈 신칸센 하카타–가고시마추오 전 구간과 나가사키까지 운행하는 니시큐슈 신칸센 포함" },
  { pass: "북큐슈", area: "후쿠오카, 사가, 나가사키, 오이타(유후인, 벳푸), 구마모토. 큐슈 신칸센은 하카타–구마모토 구간만, 니시큐슈 신칸센 포함" },
  { pass: "남큐슈", area: "구마모토와 오이타 남쪽의 구마모토, 오이타, 미야자키, 가고시마. 큐슈 신칸센은 구마모토–가고시마추오 구간만" },
];

/** 표 1c: 정규 편도 요금 × 이용 횟수와 패스 비교. 첫 줄은 결론. */
const breakEvenRows = [
  {
    trip: "결론: 장거리 왕복 1회로 개별 승차권보다 저렴해지는 것은 전큐슈 패스(가고시마)뿐, 북큐슈 패스는 왕복 2회가 필요",
    fare: "—",
    rides: "—",
    total: "—",
    pass: "—",
    result: "나가사키·유후인 각각 왕복: 패스가 ¥10,240 저렴",
  },
  { trip: "하카타 ⇄ 가고시마추오(큐슈 신칸센)", fare: "¥11,950", rides: "× 2", total: "¥23,900", pass: "전큐슈 3일권 ¥22,000", result: "✓ 패스가 ¥1,900 저렴" },
  { trip: "하카타 ⇄ 나가사키(릴레이 가모메 + 니시큐슈 신칸센)", fare: "¥6,490", rides: "× 2", total: "¥12,980", pass: "북큐슈 3일권 ¥15,000", result: "✗ 개별 승차권이 ¥2,020 저렴" },
  { trip: "하카타 ⇄ 유후인(유후인노모리)", fare: "¥6,130", rides: "× 2", total: "¥12,260", pass: "북큐슈 3일권 ¥15,000", result: "✗ 개별 승차권이 ¥2,740 저렴" },
  { trip: "하카타 ⇄ 나가사키와 하카타 ⇄ 유후인", fare: "¥6,490 + ¥6,130", rides: "각 × 2", total: "¥25,240", pass: "북큐슈 3일권 ¥15,000", result: "✓ 패스가 ¥10,240 저렴" },
];

/** 표: 큐슈에서 패스를 교환·구매하는 곳. 첫 줄은 결론. */
const exchangeRows = [
  { place: "결론: 후쿠오카로 입국한다면 공항이나 하카타에서 교환", all: "✓", north: "✓", south: "✗", hours: "후쿠오카 공항 9:00–17:00 · 하카타 7:00–22:00" },
  { place: "하카타(중앙 개찰구 옆 2·3번 창구, 외국어 안내 가능)", all: "✓", north: "✓", south: "✗", hours: "7:00–22:00" },
  { place: "후쿠오카 공항 JR KYUSHU RAIL PASS 교환 카운터(교환 전용)", all: "✓", north: "✓", south: "✗", hours: "9:00–17:00" },
  { place: "고쿠라, 사가, 나가사키", all: "✓", north: "✓", south: "✗", hours: "7:00–21:00" },
  { place: "모지코, 사세보", all: "✓", north: "✓", south: "✗", hours: "7:30–19:00" },
  { place: "벳푸", all: "✓", north: "✓", south: "✗", hours: "7:00–19:00" },
  { place: "오이타, 구마모토", all: "✓", north: "✓", south: "✓", hours: "7:00–21:00" },
  { place: "가고시마추오, 미야자키", all: "✓", north: "✗", south: "✓", hours: "7:00–21:00" },
  { place: "미야자키 공항", all: "✓", north: "✗", south: "✓", hours: "10:00–12:10, 12:50–17:30" },
];

const RECEPTION = "https://www.jrkyushu.co.jp/english/railpass/how_to_purchase/reception_place.html";
const HOW_TO_BUY = "https://www.jrkyushu.co.jp/english/railpass/howtopurchase_index.html";

/** 표: 무엇이 바뀌었나. 첫 줄은 결론. */
const changeRows = [
  { pass: "2026년 10월 1일: JR 큐슈 레일패스는 변동 없음", before: "—", after: "2025년 4월 1일부터 같은 가격", change: "가격이 오른 것은 전국 JR 패스뿐(7일권 ¥50,000 → ¥53,000)" },
  { pass: "북큐슈 3일권", before: "¥12,000", after: "¥15,000", change: "+¥3,000" },
  { pass: "북큐슈 5일권", before: "¥15,000", after: "¥17,000", change: "+¥2,000" },
  { pass: "전큐슈 3일권", before: "¥20,000", after: "¥22,000", change: "+¥2,000" },
  { pass: "전큐슈 5일권", before: "¥22,500", after: "¥24,000", change: "+¥1,500" },
  { pass: "전큐슈 7일권", before: "¥25,000", after: "¥26,000", change: "+¥1,000" },
  { pass: "남큐슈 3일권", before: "¥10,000", after: "¥12,000", change: "+¥2,000" },
];

/** 표: 2026년 10월 1일 패스와 전큐슈 3일권. 첫 줄은 추천. */
const aouRows = [
  {
    item: "추천",
    aou: "어린이를 동반할 때만 더 저렴: 성인 1명 + 어린이 1명 ¥26,000",
    krp: "성인만 여행하면 더 저렴(1인 ¥22,000)하며, 무료 지정석 예약은 이 패스만 가능. 성인 1명 + 어린이 1명 ¥33,000",
  },
  { item: "성인 / 어린이", aou: "¥23,000 / ¥3,000(어린이는 성인과 함께일 때만)", krp: "¥22,000 / ¥11,000(온라인 예매 ¥21,000)" },
  { item: "이용 기간", aou: "연속 3일, 2026년 10월 1일 ~ 12월 24일 이용", krp: "연속 3일, 연중" },
  { item: "열차", aou: "큐슈 신칸센과 니시큐슈 신칸센을 포함한 JR 큐슈 전 노선", krp: "큐슈 신칸센과 니시큐슈 신칸센을 포함한 JR 큐슈 전 노선" },
  { item: "좌석", aou: "일반실 자유석만", krp: "자유석 + 무료 지정석 무제한" },
  { item: "유후인노모리", aou: "✗ 전 좌석 지정석 열차: 별도 지정석 특급권 필요", krp: "✓ 지정석 무료" },
  { item: "판매처", aou: "JR 큐슈 인터넷 열차 예약만, 2026년 12월 21일까지", krp: "해외 여행사, JR 큐슈 레일패스 온라인 예매, JR 큐슈 역" },
];

/** 표: 무료 지정석. 첫 줄은 결론. */
const seatRows = [
  { pass: "전큐슈", free: "무제한", after: "—", yufuin: "✓ 횟수 제한 없이 예약 가능" },
  { pass: "북큐슈", free: "최대 6회", after: "열차마다 특급권 필요", yufuin: "✓ 유후인노모리 1회 예약에 6회 중 1회 사용" },
  { pass: "남큐슈", free: "최대 6회", after: "열차마다 특급권 필요", yufuin: "✗ 이용 불가" },
  { pass: "JR 큐슈 레일패스 온라인 예매에서 미리 예약한 좌석", free: "6회에 포함되지 않음", after: "구간당 ¥1,000(D&S 열차 ¥1,500)", yufuin: "유료 KRP 옵션 티켓" },
];

/** 표 2: 패스와 비교할 JR 큐슈 정규 편도 요금. */
const fareRows = [
  { route: "하카타 → 가고시마추오(큐슈 신칸센)", regular: "¥11,950", ret: "¥23,900", online: "¥11,200(큐슈 넷 하야토쿠 7)" },
  { route: "하카타 → 나가사키(릴레이 가모메 + 가모메)", regular: "¥6,490", ret: "¥12,980", online: "¥3,400(와타시타치모 가모메 하야토쿠 7)" },
  { route: "하카타 → 유후인(유후인노모리)", regular: "¥6,130", ret: "¥12,260", online: "¥5,600(큐슈 넷 킷푸)" },
  { route: "하카타 → 벳푸(소닉)", regular: "¥6,910", ret: "¥13,820", online: "¥3,800(2매 킷푸, 2장 세트 중 1장)" },
  { route: "하카타 → 구마모토(큐슈 신칸센)", regular: "¥5,840", ret: "¥11,680", online: "¥3,900–¥4,800(큐슈 넷 하야토쿠 7)" },
  { route: "구마모토 → 가고시마추오(큐슈 신칸센)", regular: "¥7,970", ret: "¥15,940", online: "¥7,440(큐슈 넷 킷푸)" },
];

/** 표 3: 실제로 많이 짜는 일정의 손익. 첫 줄은 추천. */
const worthRows = [
  {
    plan: "추천: 3일 동안 하카타 → 유후인 → 벳푸 → 하카타 + 나가사키 왕복",
    tickets: "¥26,020",
    pass: "북큐슈 3일권 ¥15,000",
    verdict: "✓ 패스가 ¥11,020 저렴",
  },
  {
    plan: "하카타 → 유후인(유후인노모리), 벳푸 → 하카타(소닉). 유후인–벳푸는 버스",
    tickets: "¥13,040",
    pass: "북큐슈 3일권 ¥15,000",
    verdict: "✗ 개별 승차권이 ¥1,960 저렴",
  },
  {
    plan: "3~5일 안에 하카타 ⇄ 나가사키와 하카타 ⇄ 유후인",
    tickets: "¥25,240",
    pass: "북큐슈 3일권 ¥15,000(5일권 ¥17,000)",
    verdict: "✓ 패스가 ¥8,240 이상 저렴",
  },
  {
    plan: "하카타 ⇄ 가고시마추오 왕복",
    tickets: "¥23,900",
    pass: "전큐슈 3일권 ¥22,000",
    verdict: "✓ 패스가 ¥1,900 저렴",
  },
  {
    plan: "일주일: 하카타에서 나가사키, 유후인, 가고시마 왕복",
    tickets: "¥49,140",
    pass: "전큐슈 7일권 ¥26,000",
    verdict: "✓ 패스가 ¥23,140 저렴",
  },
  {
    plan: "구마모토 ⇄ 가고시마추오 왕복",
    tickets: "¥15,940",
    pass: "남큐슈 3일권 ¥12,000",
    verdict: "✓ 패스가 ¥3,940 저렴",
  },
  {
    plan: "하카타 ⇄ 나가사키 왕복만",
    tickets: "¥12,980",
    pass: "북큐슈 3일권 ¥15,000",
    verdict: "✗ 개별 승차권이 ¥2,020 저렴",
  },
  {
    plan: "하카타 ⇄ 유후인 왕복만",
    tickets: "¥12,260",
    pass: "북큐슈 3일권 ¥15,000",
    verdict: "✗ 개별 승차권이 ¥2,740 저렴",
  },
];

/** 표: 어떤 패스를 살까(영어판 chooseRows와 같은 내용). 첫 줄은 결론. */
const chooseRows = [
  {
    pass: "결론",
    price: "후쿠오카·유후인·벳푸·나가사키는 북큐슈 ¥15,000(3일)",
    days: "3일 또는 5일",
    ends: "가고시마추오나 미야자키가 일정에 있을 때만 전큐슈",
    seats: "무료 지정석 6회면 대부분의 3일 일정에 충분",
    fits: "후쿠오카 와이드는 판매 종료. 후쿠오카 주변 2일은 이제 ¥3,500 모바일 패스",
  },
  {
    pass: "전큐슈 레일패스",
    price: "¥22,000 / ¥24,000 / ¥26,000",
    days: "연속 3 / 5 / 7일",
    ends: "시모노세키, 가고시마추오, 미야자키, 나가사키. 큐슈 신칸센 하카타–가고시마추오",
    seats: "무제한",
    fits: "하카타 ⇄ 가고시마추오, 또는 1주일 큐슈 일주",
  },
  {
    pass: "북큐슈 레일패스",
    price: "¥15,000 / ¥17,000",
    days: "연속 3 / 5일",
    ends: "남쪽은 구마모토 / 미스미, 동쪽은 오이타, 서쪽은 나가사키·사세보. 큐슈 신칸센 하카타–구마모토",
    seats: "최대 6회",
    fits: "후쿠오카와 나가사키·유후인·벳푸·구마모토",
  },
  {
    pass: "남큐슈 레일패스",
    price: "¥12,000",
    days: "연속 3일",
    ends: "북쪽은 구마모토·오이타, 가고시마추오·미야자키. 큐슈 신칸센 구마모토–가고시마추오",
    seats: "최대 6회",
    fits: "하카타 없이 구마모토·가고시마·미야자키",
  },
  {
    pass: "JR 큐슈 레일패스(후쿠오카 와이드) → JR 큐슈 모바일 패스 후쿠오카 와이드 에어리어",
    price: "레일패스는 2024년 3월 31일 판매 종료. 모바일 패스 ¥3,500",
    days: "연속 2일",
    ends: "모지코까지. 특급은 유쿠하시·도스·구루메까지. 신칸센 불가",
    seats: "없음: 자유석만",
    fits: "보통열차나 특급 자유석으로 다니는 후쿠오카 근교(고쿠라, 모지코) 당일치기",
  },
];

/** 표: 지정석 예약과 환불. 첫 줄은 결론. */
const seatRefundRows = [
  {
    item: "결론",
    where: "JR 큐슈 매표소나 지정석 발매기에서 예약",
    cost: "무료",
    limit: "패스 환불은 이용 시작 전에만 가능: 수수료 10%",
  },
  {
    item: "큐슈 현지에서 지정석 예약",
    where: "미도리노마도구치(매표소) 또는 지정석 발매기",
    cost: "무료",
    limit: "전큐슈 무제한, 북큐슈·남큐슈 최대 6회(초과 시 열차마다 특급권 필요)",
  },
  {
    item: "온라인 사전 지정석 예약(KRP Option Ticket)",
    where: "JR KYUSHU RAIL PASS 온라인 예매",
    cost: "구간당 ¥1,000(신칸센, 특급, 쾌속), D&S 관광열차 ¥1,500, 어린이 반액",
    limit: "무료 6회에 포함되지 않음. 열차별 판매 좌석 한정",
  },
  {
    item: "온라인 예매로 산 패스",
    where: "온라인 예매 사이트에서 환불",
    cost: "가격의 10%",
    limit: "이용 첫날 23:00까지",
  },
  {
    item: "JR 큐슈 창구에서 발권한 패스",
    where: "발권한 창구",
    cost: "가격의 10%",
    limit: "이용 시작 전날까지. 첫날부터는 환불 불가",
  },
  {
    item: "해외 여행사 바우처(클룩 등)",
    where: "구매한 여행사",
    cost: "여행사 규정",
    limit: "JR 큐슈는 환불하지 않음",
  },
  {
    item: "아직 발권하지 않은 온라인 지정석",
    where: "온라인 예매 사이트",
    cost: "¥340",
    limit: "열차 출발 전까지",
  },
  {
    item: "이미 발권한 지정석권",
    where: "미도리노마도구치",
    cost: "출발 2일 전까지 ¥340, 전날부터 30%(최소 ¥340)",
    limit: "열차 출발 전까지",
  },
];

/** 표 4: 패스별로 탈 수 있는 열차(JR 큐슈 기재 기준). */
const coverageRows = [
  {
    service: "큐슈 신칸센(미즈호, 사쿠라, 쓰바메)",
    all: "✓ 하카타–가고시마추오",
    north: "△ 하카타–구마모토만",
    south: "△ 구마모토–가고시마추오만",
  },
  { service: "니시큐슈 신칸센(가모메, 나가사키행)", all: "✓", north: "✓", south: "✗" },
  { service: "유후인노모리, 소닉 등 대부분의 특급열차", all: "✓", north: "✓", south: "✗(아소보이!, A열차, 큐슈 횡단 특급 등 일부만)" },
  { service: "무료 지정석", all: "무제한", north: "최대 6회", south: "최대 6회" },
  { service: "산요 신칸센 하카타–고쿠라", all: "✗", north: "✗", south: "✗" },
  { service: "관광열차 36+3", all: "그린카는 추가 요금", north: "그린카는 추가 요금", south: "그린카는 추가 요금" },
  { service: "나나쓰보시(Seven Stars), 아루 레샤, 간파치·이치로쿠", all: "✗", north: "✗", south: "✗" },
  { service: "JR 큐슈 버스, 후쿠오카 시영 지하철, 다른 철도 회사 노선", all: "✗", north: "✗", south: "✗" },
];

const faqItems: FaqItem[] = [
  {
    q: "2026년 JR 큐슈 레일패스 가격은 얼마인가요?",
    a: "전큐슈 패스는 3일권 ¥22,000, 5일권 ¥24,000, 7일권 ¥26,000이고, 북큐슈 패스는 3일권 ¥15,000, 5일권 ¥17,000, 남큐슈 패스는 3일권 ¥12,000입니다(JR 큐슈, 2026년 12월 16일 확인. 만 6~11세 어린이 요금은 성인의 절반이며 이용일은 연속). 2025년 4월 1일부터 적용된 가격으로, 전국 JR 패스만 오른 2026년 10월 1일에도 바뀌지 않았습니다. JR 큐슈 공식 레일패스 온라인 예매에서는 각각 ¥1,000 저렴합니다.",
  },
  {
    q: "JR 북큐슈 패스를 사면 이득인가요?",
    a: "장거리 구간을 2회 왕복한다면 이득입니다. 하카타 ⇄ 나가사키와 하카타 ⇄ 유후인을 합치면 JR 큐슈 정규 요금으로 ¥25,240이고, 북큐슈 패스는 3일권 ¥15,000(5일권 ¥17,000)입니다. 나가사키나 유후인 왕복 한 번(¥12,980 또는 ¥12,260)뿐이라면 개별 승차권이 더 저렴합니다. 북큐슈 패스는 구마모토 / 미스미와 오이타 북쪽 지역, 큐슈 신칸센 하카타–구마모토, 니시큐슈 신칸센을 이용할 수 있고 무료 지정석 예약은 최대 6회입니다.",
  },
  {
    q: "JR 큐슈 레일패스로 하카타–고쿠라를 탈 수 있나요?",
    a: "신칸센으로는 탈 수 없습니다. 하카타–고쿠라 구간은 JR 서일본의 산요 신칸센이라 어떤 JR 큐슈 레일패스로도 이용할 수 없습니다. 하카타–고쿠라 사이의 JR 큐슈 재래선(특급 소닉 포함)은 전큐슈와 북큐슈 패스로 탈 수 있습니다.",
  },
  {
    q: "JR 큐슈 레일패스는 환불할 수 있나요?",
    a: "이용 시작 전에만, 10%를 제하고 환불됩니다. JR KYUSHU RAIL PASS 온라인 예매로 산 패스는 이용 첫날 23:00까지 온라인에서, JR 큐슈 창구에서 발권한 패스는 이용 시작 전날까지 발권한 창구에서 환불합니다. 해외 여행사 바우처는 구매한 여행사가 환불합니다. 이용을 시작한 뒤에는 환불되지 않습니다(JR 큐슈, 2026년 12월 16일 확인).",
  },
  {
    q: "JR 큐슈 패스로 유후인노모리를 탈 수 있나요?",
    a: "네. 전큐슈와 북큐슈 패스로 탈 수 있고 남큐슈 패스로는 탈 수 없습니다. 유후인노모리는 전 좌석 지정석이며, 전큐슈 패스는 지정석을 횟수 제한 없이 무료로 예약할 수 있고, 북큐슈 패스는 무료 지정석 예약 6회 중 1회를 사용합니다. 패스 없이 하카타에서 유후인까지는 JR 큐슈 정규 지정석 요금으로 편도 ¥6,130입니다.",
  },
];

const SAME_DAY_KO: Partial<KlookSameDayCard>[] = [
  {
    label: "하카타역 주변 호텔",
    kind: "호텔",
    ctaLabel: "하카타 호텔 보기 →",
    why: "큐슈 신칸센, 나가사키행 릴레이 가모메, 유후인노모리가 모두 하카타에서 출발합니다.",
  },
  {
    label: "큐슈 당일 투어: 유후인노모리 열차, 유후인, 뇨이린지, 다자이후, 벳푸 지옥 온천 순례",
    kind: "당일 투어",
    ctaLabel: "유후인·벳푸 투어 보기 →",
    why: "후쿠오카에서 다녀올 곳이 유후인과 벳푸뿐이라면 당일 버스 투어가 3일권보다 저렴할 수 있습니다.",
  },
  {
    label: "후쿠오카 출발 나가사키 소규모 당일 투어",
    kind: "당일 투어",
    ctaLabel: "나가사키 당일 투어 보기 →",
    why: "8:00 하카타역 출발, 18:00경 도착. 원폭 자료관, 평화공원, 글로버 정원을 둘러봅니다.",
  },
  {
    label: "클룩 일본 eSIM",
    kind: "eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "JR 큐슈 패스 사이트의 지정석 예약과 교환 창구 운영 시간 확인에 인터넷이 필요하므로, 일본에 도착한 직후부터 모바일 데이터가 필요합니다.",
  },
];
const sameDayCards: KlookSameDayCard[] = jrKyushuSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_KO[i] ?? {}),
);

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR 큐슈 레일패스(북큐슈, 남큐슈, 전큐슈)",
    ctaLabel: "JR 큐슈 패스 보기 →",
    why: "JR 큐슈는 해외 판매처로 클룩을 안내합니다. 일정별 교통비를 계산해 패스가 더 저렴하면 구매하고, 바우처 교환 장소는 상품 페이지에서 확인하세요.",
  },
  {
    label: "하카타역 주변 호텔",
    ctaLabel: "하카타 호텔 보기 →",
    why: "북큐슈 JR 패스 여행은 모두 하카타에서 시작합니다. 큐슈 신칸센, 나가사키행 릴레이 가모메, 유후인노모리가 모두 이 역에서 출발합니다.",
  },
  {
    label: "큐슈 당일 투어: 유후인노모리 열차, 유후인, 뇨이린지, 다자이후, 벳푸 지옥 온천 순례",
    ctaLabel: "유후인·벳푸 투어 보기 →",
    why: "후쿠오카에서 다녀올 곳이 유후인과 벳푸뿐이라면 당일 버스 투어가 3일권보다 저렴할 수 있습니다. 구매 전에 투어와 패스 가격을 비교하세요.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "JR 큐슈 패스 예매 사이트의 지정석 예약과 교환 창구 운영 시간 확인에 인터넷이 필요하므로, 후쿠오카에 도착한 직후부터 모바일 데이터가 필요합니다.",
  },
];
const tripPrepItems: KlookTripPrepItem[] = jrKyushuPassTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}),
);

const tours = [
  withKlookLocale(jrKyushuRailPass, LOCALE, {
    title: "JR 큐슈 레일패스(북큐슈, 남큐슈, 전큐슈)",
    desc: "이용 지역에 따라 3일권, 5일권, 7일권. 단기 체류 입국 스탬프가 있는 외국 여권 소지자용이며, 클룩 안내에 따르면 하카타, 유후인, 벳푸는 북큐슈 패스 이용 범위입니다",
  }),
  withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
    title: "큐슈 당일 투어: 유후인노모리 열차, 유후인, 뇨이린지, 다자이후, 벳푸 지옥 온천 순례",
    desc: "후쿠오카에서 출발하는 10.5시간 그룹 투어. 한 코스에는 우미지옥과 유후인노모리 열차가, 다른 코스에는 우미지옥과 가마도지옥 입장권이 포함됩니다",
  }),
  withKlookLocale(nagasakiSmallGroupDayTour, LOCALE, {
    title: "후쿠오카 출발 나가사키 소규모 당일 투어",
    desc: "8:00 하카타역 출발, 18:00경 도착. 원폭 자료관, 평화공원, 하마노마치 상점가, 글로버 정원을 둘러봅니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function KoJrKyushuRailPassPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            세 가지 패스의 3일권·5일권·7일권 가격, 일정에 맞는 패스 고르는 법, 가고시마·나가사키·유후인까지의 JR 큐슈 요금과 비교한 절약 금액, 그리고 바우처 교환 장소를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED} 가격 확인`, "JR 큐슈 공식 요금 기준", "실제 노선으로 계산한 절약 금액"].map((t) => (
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
            <span className={styles.verdictLabel}>핵심 요약</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>북큐슈 3일권 / 5일권</p>
                <p className={styles.verdictStatValue}>¥15,000 / ¥17,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>전큐슈 3일권 / 5일권 / 7일권</p>
                <p className={styles.verdictStatValue}>¥22,000–¥26,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>남큐슈 3일권</p>
                <p className={styles.verdictStatValue}>¥12,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>더 저렴해지는 조건</p>
                <p className={styles.verdictStatValue}>장거리 왕복 2회 이상</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 큐슈 레일패스</strong>(JR Kyushu Rail Pass)는 전큐슈 3일권 / 5일권 / 7일권 <strong>¥22,000 / ¥24,000 / ¥26,000</strong>, 북큐슈 패스 3일권 / 5일권 <strong>¥15,000 / ¥17,000</strong>, 남큐슈 3일권 <strong>¥12,000</strong>이며, 이용일은 연속으로 계산되고 만 6~11세 어린이 요금은 성인의 절반입니다(JR 큐슈, {CHECKED} 확인). 하카타–가고시마추오를 왕복한다면(개별 승차권 ¥23,900) <strong>전큐슈 패스</strong>, 후쿠오카, 벳푸, 유후인, 나가사키를 여행한다면 <strong>북큐슈 패스</strong>를 사세요. 가격은 2025년 4월 1일 이후 변동이 없으며(2026년 10월 1일에 가격이 오른 것은 전국 JR 패스뿐), JR 큐슈 공식 온라인 예매에서는 각 패스가 ¥1,000 저렴합니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 JR 큐슈 레일패스 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="패스와 함께 예약할 것: 하카타 숙소, 당일 투어, 모바일 데이터" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>2026년 JR 큐슈 레일패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            성인 기준 이용 지역과 일수에 따라 ¥12,000~¥26,000이며, 만 6~11세 어린이 요금은 성인의 절반입니다. 후쿠오카, 유후인, 벳푸를 여행한다면 <strong>북큐슈 레일패스</strong>(3일권 ¥15,000, 5일권 ¥17,000)를 사세요. 하카타 ⇄ 가고시마추오 신칸센 왕복에는 ¥22,000부터인 <strong>전큐슈 패스</strong>가 필요합니다.
          </p>
          <Table head={["패스", "3일권(성인 / 어린이)", "5일권(성인 / 어린이)", "7일권(성인 / 어린이)", "성인, JR 큐슈 온라인 예매"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.d3}</td>
                <td className={styles.tdPrice}>{row.d5}</td>
                <td className={styles.tdPrice}>{row.d7}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 레일패스 페이지</a>({OFFICIAL})와{" "}
            <a href={GUIDEBOOK} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 레일패스 가이드북</a>(2026년 4월 1일자)의 온라인 예매 가격을 기준으로 했습니다. 어린이는 만 6~11세이며, 이용 기간은 이용 시작일부터 연속된 날짜로 계산됩니다. JR 큐슈는 후쿠오카와 근교에서 쓸 수 있는 2일권 JR KYUSHU MOBILE PASS도 ¥3,500에 판매합니다.
          </p>
          <div style={{ marginTop: "1rem" }}>
            <Table head={["패스", "이용 구역"]}>
              {areaRows.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>{row.pass}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.area}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            패스를 사면 교통비를 아낄 수 있을까요? 정규 편도 요금 × 이용 횟수를, 그 구간에서 쓸 수 있는 가장 저렴한 패스와 비교했습니다.
          </p>
          <Table head={["구간", "정규 편도 요금", "이용 횟수", "개별 승차권 합계", "패스", "결과"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rides}</td>
                <td className={styles.tdPrice}>{row.total}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.result}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}. 성인 정규 요금(승차권 + 지정석, 통상기)은{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈의 2025년 4월 운임 개정 가이드북</a>({FARE_SOURCE}), 패스 가격은 {OFFICIAL} 기준입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 JR 큐슈 레일패스 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>패스와 함께 예약할 것:</strong> 하카타역 주변 숙소, 유후인·벳푸 버스 투어 또는 하카타 출발 나가사키 당일 투어(각각 패스를 쓰는 하루 일정을 대신할 수 있습니다), 그리고 이동 중 열차 앱과 좌석 예약에 쓸 일본 eSIM입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              하카타역 주변 호텔 →
            </KlookLink>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              후쿠오카 출발 유후인·벳푸 당일 투어 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              하카타 출발 나가사키 당일 투어 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩 일본 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="which-pass">
          <span className={styles.sectionLabel}>패스 선택</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 레일패스는 어떤 것을 사야 할까요?</h2>
          <p className={styles.bodyText}>
            후쿠오카, 벳푸, 유후인, 나가사키라면 <strong>북큐슈 패스</strong>(3일권 ¥15,000), 가고시마추오나 미야자키가 일정에 들어가면 <strong>전큐슈 패스</strong>(3일권 ¥22,000)입니다. 하카타 ⇄ 가고시마추오 왕복만으로도 정규 요금이 ¥23,900입니다. 예전의 JR 큐슈 레일패스(후쿠오카 와이드)는 JR 큐슈가 2024년 3월 31일로 판매를 종료했고, 지금 후쿠오카 지역은 자유석 전용 2일권 ¥3,500 모바일 패스로 바뀌었습니다.
          </p>
          <Table head={["패스", "성인 가격", "이용 일수", "이용 구역의 끝", "무료 지정석 예약", "이런 여행에 적합"]}>
            {chooseRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 레일패스 페이지</a>({OFFICIAL}),{" "}
            <a href={MOBILE_PASS} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 모바일 패스</a>({MOBILE_PASS}),{" "}
            <a href={NEWS} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 뉴스</a>({NEWS})의 2024년 3월 1일 판매 종료 안내 기준입니다. 만 6~11세 어린이 요금은 성인의 절반입니다. 모바일 패스는 유인 개찰구에서 스마트폰 화면을 보여 주는 방식이며, 하카타–구루메를 포함해 신칸센은 탈 수 없습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 JR 큐슈 레일패스(전큐슈, 북큐슈, 남큐슈) 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>숙박 위치:</strong> JR 큐슈 레일패스 여행은 보통 하카타에서 묵고, 소닉이나 유후인노모리 노선의 벳푸, 전큐슈 패스라면 신칸센 종점인 가고시마추오에서 묵습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            {(
              [
                ["fukuoka", "아고다 후쿠오카 호텔 →"],
                ["beppu", "아고다 벳푸 호텔 →"],
                ["kagoshima", "아고다 가고시마 호텔 →"],
              ] as const
            ).map(([city, label]) => (
              <a
                key={city}
                href={agodaCityUrl(city, LOCALE, "ko-jr-kyushu-rail-pass")}
                target="_blank"
                rel="sponsored nofollow noopener"
                data-partner="agoda"
                data-product-type="hotel"
                className={styles.pickCta}
              >
                {label}
              </a>
            ))}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩 일본 eSIM →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock
          city="fukuoka"
          areas={["hakata", "beppu", "kagoshima"]}
          heading="JR 큐슈 레일패스 여행 숙소: 하카타, 벳푸, 가고시마"
          intro="정차역마다 아고다와 클룩 호텔 검색, 그리고 같은 도시의 Trip.com 호텔 목록을 함께 실었습니다."
          mapArea="hakata"
        />

        <section className={styles.bodySection} id="northern-kyushu-pass">
          <span className={styles.sectionLabel}>북큐슈 패스</span>
          <h2 className={styles.sectionTitle}>JR 북큐슈 패스를 사면 이득인가요?</h2>
          <p className={styles.bodyText}>
            3~5일 동안 장거리 구간을 2회 왕복한다면 이득입니다. 하카타 ⇄ 나가사키와 하카타 ⇄ 유후인을 합치면 JR 큐슈 정규 요금으로 ¥25,240이고, <strong>북큐슈 패스</strong>는 3일권 ¥15,000(5일권 ¥17,000)입니다. 나가사키나 유후인 왕복 한 번(¥12,980 또는 ¥12,260)뿐이라면 개별 승차권이 더 저렴합니다.
          </p>
          <p className={styles.bodyText}>
            북큐슈 패스는 구마모토 / 미스미와 오이타 북쪽의 JR 큐슈 열차를 이용할 수 있습니다. 큐슈 신칸센 하카타–구마모토, 나가사키행 니시큐슈 신칸센, 벳푸·오이타행 소닉, 유후인노모리가 포함되며 무료 지정석 예약은 최대 6회입니다. 가고시마추오, 미야자키와 니치린, 이부스키노다마테바코, 우미사치야마사치, 기리시마 특급은 범위 밖입니다. 다른 패스와 마찬가지로 하카타–고쿠라 신칸센은 탈 수 없습니다. 북큐슈 패스 여행의 교통비는{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>큐슈 5일 일정(영어)</Link>
            에서 날짜별로 계산했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection} id="oct-2026-pass">
          <span className={styles.sectionLabel}>2025년·2026년 요금 변경</span>
          <h2 className={styles.sectionTitle}>2026년 10월 1일에 JR 큐슈 레일패스 요금이 바뀌었나요?</h2>
          <p className={styles.bodyText}>
            아니요. JR 그룹이 2026년 4월 9일에 발표한 2026년 10월 1일 가격 개정은 <strong>전국 JR 패스</strong>(일반실 7일 / 14일 / 21일 ¥50,000 / ¥80,000 / ¥100,000 → ¥53,000 / ¥84,000 / ¥105,000)에 대한 것입니다. JR 큐슈 레일패스는 JR 큐슈가 <strong>2025년 4월 1일</strong>에 정한 가격 그대로이며, 이때 모든 패스 가격이 ¥1,000~¥3,000 올랐습니다. 2026년 10월 1일에는 별도의 일본 국내용 패스 <strong>「큐슈데 아오우」(九州であおう) 패스</strong>도 새로 출시되었습니다. JR 큐슈 전 노선을 3일간 ¥23,000에 자유석만 이용할 수 있으며, 2026년 12월 21일까지 판매합니다.
          </p>
          <Table head={["패스(성인)", "2025년 4월 1일 이전", "현재", "변동"]}>
            {changeRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td className={styles.tdPrice}>{row.after}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            큐슈데 아오우 패스와 전큐슈 레일패스 3일권 비교:
          </p>
          <Table head={["", "큐슈데 아오우 패스(2026년 10월 1일 ~ 12월 24일)", "전큐슈 레일패스 3일권"]}>
            {aouRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.aou}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.krp}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={REVISION_2025} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈의 2025년 4월 개정 안내</a>({REVISION_2025}), jrkyushu.co.jp에 게재된{" "}
            <a href={JR_PASS_REVISION} target="_blank" rel="noopener" style={sourceLink}>JR 그룹의 재팬 레일 패스 가격 개정 안내</a>(일본어. JAPAN RAIL PASS 예약 사이트에서 파는 패스는 한동안 기존 가격 유지),{" "}
            <a href={AOU_PASS} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈의 큐슈데 아오우 페이지</a>({AOU_PASS}, 일본어)를 기준으로 했습니다. 큐슈데 아오우 패스는 이용 시작일 1개월 전 5:30에 예매가 시작되며, 2026년 12월 22일까지 이용을 시작할 수 있습니다. JR 큐슈는 성인 패스 1장당 ¥1,000을 지진 복구를 위해 구마모토현에 기부합니다. 산요 신칸센 하카타–고쿠라와 하카타미나미선은 이용할 수 없습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금 비교</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 패스를 사면 이득인가요?</h2>
          <p className={styles.bodyText}>
            3~5일 동안 장거리 구간을 2회 왕복한다면 이득이고, 당일치기 한 번이나 유후인·벳푸만 도는 일정이라면 이득이 아닙니다. 아래 표는 많은 여행자가 계획하는 일정을 JR 큐슈 정규 요금(승차권 + 지정석, 통상기)으로 합산한 것입니다. 유후인–벳푸 구간은 보통 버스로 이동하므로 열차 요금에 포함하지 않았습니다.
          </p>
          <Table head={["여행 일정", "개별 승차권", "패스", "결과"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice}>{row.tickets}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1.5rem" }}>
            위 합계 계산에 사용한 편도 요금(따로 적지 않은 경우 하카타 출발):
          </p>
          <Table head={["구간(편도)", "정규 요금", "왕복", "JR 큐슈 온라인 요금"]}>
            {fareRows.map((row) => (
              <tr key={row.route}>
                <td className={styles.tdProvider}>{row.route}</td>
                <td className={styles.tdPrice}>{row.regular}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.online}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}({FARE_SOURCE}). 정규 요금은{" "}
            <a href={FARE_SOURCE} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈의 2025년 4월 운임 개정 가이드북</a>
            에서 계산했습니다. 이 가이드북은 각 온라인 승차권 가격과 함께 통상기 성인 정규 지정석 요금 대비 할인액을 싣고 있습니다. 온라인 승차권은 판매 매수가 한정되어 있고, 일부는 이용일 3일 전 또는 7일 전까지 예매해야 합니다. 어린이 요금은 성인의 절반입니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>결제 전에</strong> 요금 외에 두 가지를 확인하세요. JR 큐슈는 이용을 시작하기 전에만 10%를 제하고 패스를 환불하며(<a href="#refunds" style={sourceLink}>환불 기한은 아래 표</a>), 이용 기간은 시작일부터 연속으로 계산됩니다. 따라서 장거리 이동 날짜부터 정하세요. 그리고 장거리 이동이 당일치기 한 번뿐이라면 JR 큐슈 공식 온라인 승차권(나가사키까지 ¥3,400부터)이 패스보다 확실히 저렴할 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 큐슈 레일패스 확인하기 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="함께 이용하면 좋은 서비스"
          heading="JR 큐슈 레일패스와 함께 예약할 것"
          intro="패스, 하카타 숙소, 패스를 쓰는 하루 일정을 대신할 수 있는 투어, 그리고 모바일 데이터입니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 여행 날짜의 가격을 확인하세요."
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스 이용 범위</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 패스로 어떤 열차를 탈 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            패스 이용 범위 안의 JR 큐슈 열차를 탈 수 있으며, 신칸센과 특급의 일반실도 포함됩니다. 하카타–고쿠라 신칸센, 고급 관광열차, JR이 아닌 노선은 모두 이용할 수 없다는 점에 주의하세요.
          </p>
          <Table head={["열차·서비스", "전큐슈", "북큐슈", "남큐슈"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.south}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>jrkyushu.co.jp</a>
            . JR 큐슈의 2026년 4월 가이드북에는 히사쓰선 야쓰시로–요시마쓰, 요시마쓰–하야토 구간이 호우 피해로 운행이 중단된 상태라고 안내되어 있습니다. 북큐슈 패스로는 니치린, 이부스키노다마테바코, 우미사치야마사치, 기리시마 특급을 탈 수 없습니다. JR 큐슈 레일패스 온라인 예매 사이트에서 한 지정석 예약은 무료 6회에 포함되지 않으며, 추가 지정석 예약은 구간당 ¥1,000(D&S 열차 ¥1,500)입니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>신칸센</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 레일패스로 하카타–고쿠라를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            신칸센으로는 탈 수 없습니다. 하카타–고쿠라 구간은 JR 서일본의 산요 신칸센이라 어떤 JR 큐슈 레일패스로도 이용할 수 없습니다. 두 역 사이의 JR 큐슈 재래선(특급 소닉 포함)은 전큐슈와 북큐슈 패스로 탈 수 있고, 고쿠라역에서 두 패스 모두 교환할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            니시큐슈 신칸센은 전큐슈와 북큐슈 패스로 탈 수 있습니다. 다케오온센–나가사키 구간의 니시큐슈 신칸센 가모메와 하카타–다케오온센 구간의 특급 릴레이 가모메가 모두 포함되며, 릴레이 가모메와 가모메를 환승으로 함께 예약하면 지정석 1회로 계산됩니다. 남큐슈 패스로는 탈 수 없습니다.
          </p>
          <p className={styles.bodyText}>
            큐슈 신칸센은 전큐슈 패스로 하카타–가고시마추오 전 구간, 북큐슈 패스로 하카타–구마모토, 남큐슈 패스로 구마모토–가고시마추오 구간만 이용할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>산요 신칸센 하카타–고쿠라 구간</strong>은 JR 서일본 노선이므로, 오사카나 히로시마에서 신칸센으로 이동해 온다면 하카타까지는 별도 승차권이 필요합니다(이 노선의 요금은{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>오사카–히로시마 신칸센 가이드(영어)</Link>
            참고). 여행 일정 대부분이 혼슈라면 7일권 ¥53,000부터인{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>전국 JR 패스(영어)</Link>
            와 비교해 보세요.
          </p>
        </section>

        <section className={styles.comparisonSection} id="seats">
          <span className={styles.sectionLabel}>유후인노모리와 지정석 예약</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 레일패스로 유후인노모리를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 전큐슈와 북큐슈 패스로 유후인노모리를 탈 수 있고, 남큐슈 패스로는 탈 수 없습니다. 전 좌석 지정석이므로 좌석을 예약해야 하며, 전큐슈 패스는 지정석을 횟수 제한 없이 무료로 예약할 수 있고, 북큐슈 패스는 무료 지정석 예약 6회 중 1회를 사용합니다. 패스 없이 하카타에서 유후인까지 유후인노모리를 타면 정규 지정석 요금으로 편도 ¥6,130, JR 큐슈 온라인 승차권 「큐슈 넷 킷푸」로는 ¥5,600입니다. 2026년 10~12월의 ¥23,000 큐슈데 아오우 패스로는 별도 지정석 특급권 없이 유후인노모리를 탈 수 없습니다. 운행 시간, 운행 일정표, 좌석 예약 방법은{" "}
            <Link href="/guides/transport/yufuin-no-mori-train" hrefLang="en" style={linkStyle}>유후인노모리 열차 가이드(영어)</Link>
            에 정리했습니다.
          </p>
          <Table head={["패스", "무료 지정석", "무료 횟수 초과 시", "유후인노모리"]}>
            {seatRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.free}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.after}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.yufuin}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 레일패스 페이지</a>({OFFICIAL}). 무료 지정석은 큐슈 지역의 JR 큐슈 매표소(미도리노마도구치)나 지정석 발매기에서 예약합니다. 가장 먼저 예약해야 할 열차는 유후인노모리입니다. JR 큐슈 지정석 예매는 이용일 1개월 전 10:00에 시작됩니다(큐슈 일정 가이드 작성을 위해 2026년 11월 7일 JR 큐슈 사이트에서 확인).
          </p>
        </section>

        <section className={styles.comparisonSection} id="refunds">
          <span className={styles.sectionLabel}>지정석과 환불</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 레일패스는 환불할 수 있나요?</h2>
          <p className={styles.bodyText}>
            이용을 시작하기 전에만, 10%를 제하고 환불됩니다. JR KYUSHU RAIL PASS 온라인 예매로 산 패스는 이용 첫날 23:00까지, JR 큐슈 창구에서 발권한 패스는 이용 시작 전날까지입니다. 지정석 예약은 JR 큐슈 매표소나 발매기에서 하면 무료이고, 온라인으로 미리 예약하면 구간당 ¥1,000, 관광열차(D&amp;S)는 ¥1,500입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>
                  지정석 예약과 환불
                </caption>
                <thead>
                  <tr>
                    {["", "장소", "요금·수수료", "횟수·기한"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatRefundRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.where}</td>
                      <td className={styles.tdPrice}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 레일패스 페이지</a>({OFFICIAL})의 「Seat Reservations」와 「Regarding Refunds」 항목 기준입니다. 열차가 만석이라는 이유로는 환불되지 않습니다. 후쿠오카 지역 모바일 패스는 활성화 전에만 ¥440에 환불됩니다({MOBILE_PASS}).
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>구매 방법</span>
          <h2 className={styles.sectionTitle}>JR 큐슈 레일패스는 어디서 사고 어디서 교환하나요?</h2>
          <p className={styles.bodyText}>
            JR 큐슈의 레일패스 온라인 예매 사이트(역 창구 가격보다 ¥1,000 저렴), 해외 여행사의 바우처(JR 큐슈는 JTB, 닛폰 트래블 에이전시(Nippon Travel Agency), JALPAK, KKday, 클룩, Ctrip을 안내), 또는 도착 후 JR 큐슈 창구(현금, 카드, Alipay)에서 살 수 있습니다. 어떤 방법으로 사든 패스는 지정된 JR 큐슈 창구에서 받아야 합니다. 하카타와 후쿠오카 공항 교환 카운터는 전큐슈와 북큐슈 패스, 가고시마추오와 미야자키는 전큐슈와 남큐슈 패스를 취급합니다.
          </p>
          <p className={styles.bodyText}>
            패스 이용자 전원의 여권 원본(사진이나 사본은 불가)을 지참하세요. 입국 시 받은 단기 체류 입국 스탬프나 스티커가 있어야 합니다. 온라인 구매자는 결제한 신용카드와 QR 코드가 있는 교환권도 가져가야 하며, 여행사 바우처는 발행일로부터 3개월간 유효합니다. 일본 외 국가에 거주하는 외국 여권 소지자가 대상이며, 패스는 구매자 본인만 이용할 수 있습니다.
          </p>
          <Table head={["교환 창구", "전큐슈", "북큐슈", "남큐슈", "운영 시간(매일)"]}>
            {exchangeRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.all}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.north}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.south}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED_ISO}.{" "}
            <a href={RECEPTION} target="_blank" rel="noopener" style={sourceLink}>JR 큐슈 패스 교환 장소</a>({RECEPTION})와{" "}
            <a href={HOW_TO_BUY} target="_blank" rel="noopener" style={sourceLink}>구매 방법</a>({HOW_TO_BUY}) 기준입니다. 후쿠오카 공항 카운터에서는 여행사나 온라인에서 산 패스의 교환과 지정석 발권만 합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 큐슈 레일패스 보기 →
            </KlookLink>
            <KlookLink href={HAKATA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하카타역 주변 호텔 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일 투어와 레일패스 비교</span>
          <h2 className={styles.sectionTitle}>유후인·나가사키 여행에는 패스와 당일 투어 중 무엇이 나을까요?</h2>
          <p className={styles.bodyText}>
            후쿠오카에서 다녀올 곳이 유후인과 벳푸뿐이라면 당일 버스 투어로 두 마을과 벳푸 지옥 온천 순례를 패스 없이 한 번에 다녀올 수 있습니다. 이동 경로 비교는{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>후쿠오카 출발 유후인·벳푸 당일치기 가이드(영어)</Link>
            에서 볼 수 있습니다. 더 긴 여행이라면{" "}
            <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>큐슈 5일 일정(영어)</Link>
            에서 북큐슈 패스 이용 시 교통비를 날짜별로 정리했고,{" "}
            <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>후쿠오카 2일 일정(영어)</Link>
            에서는 후쿠오카 시내 2일 일정에 패스가 거의 필요 없는 이유를 설명합니다. 레일패스로는 도진마치까지 가는 후쿠오카 시영 지하철도 탈 수 없으므로, 돔 옆 뮤지엄의 입장료, 운영 시간, 관람 시간은{" "}
            <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en" style={linkStyle}>팀랩 후쿠오카 입장권 가이드(영어)</Link>
            를 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YUFUIN_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              유후인·벳푸 당일 투어 →
            </KlookLink>
            <KlookLink href={NAGASAKI_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              나가사키 당일 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            나가사키현에서 미리 예약해 둘 만한 상품은 <Link href="/guides/attractions/huis-ten-bosch-tickets" hrefLang="en" style={linkStyle}>하우스텐보스(영어)</Link>와 <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>군함도 상륙 투어(영어)</Link> 두 가지입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            버스로 이동한다면 <Link href="/guides/transport/sunq-pass" hrefLang="en" style={linkStyle}>SUNQ 패스(영어)</Link>로 큐슈 전역의 고속버스와 노선버스를 3일 ¥8,500부터 이용할 수 있습니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            하카타에서 JR 가시이선을 타면 <Link href="/guides/attractions/marine-world-uminonakamichi-tickets" hrefLang="en" style={linkStyle}>마린 월드 우미노나카미치(영어)</Link>(성인 ¥2,500)가 있는 우미노나카미치까지 갈 수 있습니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            후쿠오카 시내에서는 <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>후쿠오카 투어리스트 시티 패스(영어)</Link>로 버스, 열차, 지하철, 페리를 하루 동안 이용할 수 있습니다(¥2,500).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            벳푸에서는 <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>벳푸 지옥 온천 순례(영어)</Link> 입장권 한 장(성인 ¥2,400)으로 지옥 온천 7곳을 2일간 둘러볼 수 있습니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            주요 방문지의 입장료는 <Link href="/guides/attractions/kumamoto-castle-tickets" hrefLang="en" style={linkStyle}>구마모토성(영어)</Link>이 성인 ¥800, 나가사키의 <Link href="/guides/attractions/glover-garden-tickets" hrefLang="en" style={linkStyle}>글로버 정원(영어)</Link>이 ¥1,300입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="큐슈 열차 여행과 함께 예약하는 상품"
          intro="열차 이동은 패스로 하고, 도착한 곳에서의 하루는 아래 상품으로 준비할 수 있습니다. 여행 날짜에 적용되는 가격은 상품 페이지에서 확인하세요."
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "큐슈 5일 일정 2026: JR로 후쿠오카, 벳푸, 나가사키(영어)" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "후쿠오카 2일 일정 2026: 다자이후, 야나가와, 유후인(영어)" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "후쿠오카 출발 유후인·벳푸 투어 2026: 투어와 열차 비교(영어)" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "팀랩 포레스트 후쿠오카 입장권 2026: 요금과 소요 시간(영어)" },
            { href: "/guides/transport/jr-pass-guide", title: "JR 패스 가격 2026: 7일, 14일, 21일권과 이득 여부(영어)" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "오사카–히로시마 신칸센(영어)" },
            { href: "/ko/guides/transport/hokkaido-rail-pass", title: "홋카이도 레일패스 2026: 가격과 이득 여부" },
            { href: "/guides/transport", title: "교통 가이드 더 보기(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>장거리 왕복이 2번이면 패스가 더 저렴합니다</h2>
            <p className={styles.ctaBannerDesc}>
              하카타에서 나가사키와 유후인을 각각 왕복하면 개별 승차권 합계가 ¥25,240입니다. 북큐슈 레일패스는 3일권 ¥15,000입니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR 큐슈 레일패스 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
