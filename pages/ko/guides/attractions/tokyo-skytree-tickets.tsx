import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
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
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygTokyoSkytree } from "../../../../lib/gyg-links";
import {
  skytreeTicket,
  skytreeFastTicket,
  skytreeAquariumCombo,
  fujiHakoneDayTour,
  tokyoSightseeingBusTour,
  skytreeTripPrep,
  skytreeSameDayCards,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  CROWD_HOURS,
  GALLERIA_ADD_ON,
  DEC_SUNSET,
  HOURS_ON_CHECK,
  LOWEST,
  NAOJ_DEC_SUNSET_URL,
  ON_SITE_FEE,
  PEAK,
  SHOULDER,
  SKYTREE_CONGESTION_URL,
  SKYTREE_FAQ_URL,
  SKYTREE_PRICES_CHECKED,
  SKYTREE_TIMELINE_URL,
  SKYTREE_WEB_TICKET_URL,
  WEEKDAY,
  WEEKDAY_LOW,
  WEEKEND,
  yen,
} from "../../../../lib/skytree-prices";

// Mirrors the English guide (/guides/attractions/tokyo-skytree-tickets) block for block as of
// 2026-11-01, re-synced 2026-11-10 (answer-first opening, question headings, hours and
// cancellation table, three FAQs), again 2026-11-19 (R02: answer paragraph, weekday/weekend
// price table, 350 vs 450 table, Skytree vs Shibuya Sky vs Tokyo Tower table, five-question FAQPage),
// and 2026-11-29 (R05: per-date prices from the official web-ticket calendar, date-band table,
// Fast Skytree Ticket section, crowd forecast table, Skytree vs Tokyo Tower price table, rickshaw
// card). Every figure comes from that page, lib/skytree-prices.ts or lib/attraction-prices.ts.

const ROUTE = "/ko/guides/attractions/tokyo-skytree-tickets";
// H1 renders this same string: Google had replaced the old title with the breadcrumb
// run-on "일본 여행 준비 가이드도쿄 스카이트리 티켓".
// R01 (8 Dec 2026): "which ticket to buy", as on the English page.
const TITLE = "도쿄 스카이트리 티켓 2026｜350 vs 450 가격·구매처";
const DESC =
  "도쿄 스카이트리 티켓 가격: 350m 평일 ¥2,200·주말 ¥2,800, 350+450m ¥3,400·¥4,000, 현장 +¥500. 어떤 티켓을 살지 표로 비교";

const P = PRICES.tokyoSkytree;
const CHECKED = dateLabel(P.checked, "ko");
const ADULT = priceLabel(P.adult, "ko");
const CHILD = priceLabel(P.child, "ko");

// R02 (19 Nov 2026), as on the English page: prices re-read on en.tokyo-skytree.jp/ticket/
// (unchanged). The official site publishes no weekday / weekend table, so both columns carry the
// same "from" figure. Hours and sunset for 19 Nov 2026 from the day-hours page; Tokyo Tower from
// tokyotower.co.jp/fee/ the same day.
const SKYTREE_TICKET_URL = "https://en.tokyo-skytree.jp/ticket/";
const SKYTREE_HOURS_URL = "https://en.tokyo-skytree.jp/open-hours/day_hours/";
const TOKYO_TOWER_FEE_URL = "https://www.tokyotower.co.jp/fee/";
const SHIBUYA_SKY_CHECKED = dateLabel(PRICES.shibuyaSky.checked, "ko");
const SHIBUYA_SKY_ADULT = priceLabel(PRICES.shibuyaSky.adult, "ko");

const TICKET_URL = klookFor(skytreeTicket.url, "ko");
const GYG_SLUG = "ko-tokyo-skytree-tickets";

const tripPrepItems = [
  withKlookLocale(skytreeTripPrep[0], "ko", {
    label: "우에노와 아사쿠사 주변 호텔",
    ctaLabel: "클룩에서 우에노와 아사쿠사 호텔 보기 →",
    why: "타워와 같은 강변 쪽입니다. 우에노에는 야마노테선이 지나고, 거기서 긴자선이 아사쿠사까지 가며, 오시아게는 아사쿠사선으로 두 정거장 더 가면 됩니다. 늦은 시간에 전망대 관람을 마쳐도 시내를 가로질러 호텔로 돌아갈 필요가 없습니다.",
  }),
  withKlookLocale(skytreeTripPrep[1], "ko", {
    label: "기모노 야에 대여(아사쿠사)",
    ctaLabel: "아사쿠사 기모노 대여 보기 →",
    why: "같은 날 낮 일정으로 적합하며, 두 정거장 거리입니다. 가게는 가미나리몬 옆에 있고 상품 페이지는 의상을 17:30까지 반납하도록 안내합니다. 따라서 저녁 스카이트리 입장 시간과 겹치지 않게 일정을 잡을 수 있습니다.",
  }),
  withKlookLocale(skytreeTripPrep[2], "ko", {
    label: "도쿄 자유 승하차 관광버스(홉온 홉오프 버스, 스카이 홉 버스)",
    ctaLabel: "오픈탑 버스 티켓 보기 →",
    why: "코스에 아사쿠사가 들어 있는 오픈탑 자유 승하차 관광버스 티켓입니다. 하루에 센소지와 타워를 모두 넣는다면, 한 곳만 들르면서 구간마다 지하철 요금을 내는 대신 고를 수 있는 상품입니다.",
  }),
  withKlookLocale(skytreeTripPrep[3], "ko", {
    label: "도쿄 서브웨이 티켓(Tokyo Subway Ticket, 24/48/72시간)",
    ctaLabel: "서브웨이 티켓 보기 →",
    why: "오시아게는 한조몬선과 도에이 아사쿠사선의 지하철역이라, 24/48/72시간 도쿄메트로·도에이 티켓이면 타워까지 가는 지하철도 이미 이용 범위에 포함되고, 그 뒤 센소지까지 두 정거장도 마찬가지입니다.",
  }),
];

// P01 (14 Nov 2026): the same-day cards under the main CTA, as on the English page — an Asakusa
// guided walk (6.5%), an Asakusa kimono rental (6.5%) and the Tokyo Subway Ticket (5%). The pass
// reuses the label below; the Around-the-tower block drops it so it is not listed twice.
const sameDayCards: KlookSameDayCard[] = [
  withKlookLocale(skytreeSameDayCards[0], "ko", {"kind":"투어","label":"아사쿠사・센소지 반나절 워킹 투어","ctaLabel":"아사쿠사 워킹 투어 보기 →","why":"영어 가이드와 함께 가미나리몬·나카미세도리·센소지를 둘러봅니다. 타워에서 아사쿠사선을 타면 두 정거장입니다."}),
  withKlookLocale(skytreeSameDayCards[1], "ko", {"kind":"기모노","label":"기모노 대여＋헤어 스타일링(아이와후쿠 아사쿠사 1호점)","ctaLabel":"아사쿠사 기모노 대여 보기 →","why":"헤어 스타일링이 포함된 6시간 대여로, 매장은 타워에서 두 정거장 떨어진 아사쿠사에 있습니다."}),
  { ...withKlookLocale(skytreeSameDayCards[2], "ko"), label: tripPrepItems[3].label, ctaLabel: tripPrepItems[3].ctaLabel, kind: "패스", why: "오시아게역에는 한조몬선과 도에이 아사쿠사선이 지나므로 24/48/72시간 티켓으로 타워와 아사쿠사를 오갈 수 있습니다." },
  withKlookLocale(skytreeSameDayCards[3], "ko", {"kind":"크루즈","label":"아사쿠사–오다이바 크루즈(도쿄 미즈베 라인)","ctaLabel":"스미다강 크루즈 보기 →","why":"타워 건너편 강변에 있는 아사쿠사에서 출발해 스미다강을 따라 오다이바까지 갑니다. 전망대 관람 후 다음 목적지로 이동할 때 이용할 수 있습니다."}),
  withKlookLocale(skytreeSameDayCards[4], "ko", {"kind":"투어","label":"아사쿠사 인력거 투어(에비스야)","ctaLabel":"아사쿠사 인력거 보기 →","why":"가미나리몬에서 센소지 주변을 30분~2시간 동안 인력거로 돕니다. 타워에서 아사쿠사선으로 두 정거장입니다."}),
  withKlookLocale(skytreeSameDayCards[5], "ko", {"kind":"eSIM","label":"일본 eSIM(클룩)","ctaLabel":"클룩 일본 eSIM 보기 →","why":"스카이트리 티켓은 입장 시간이 정해진 전자 티켓입니다. 공항에서부터 데이터가 있으면 QR 코드, 오시아게까지의 지도, 날씨 확인을 휴대폰으로 할 수 있습니다."}),
];
// R01: rendered in the English page's order — kimono, rickshaw, subway pass, walking tour, cruise, eSIM.
const sameDayOrdered = [1, 4, 2, 0, 3, 5].map((i) => sameDayCards[i]);

const SKYTREE_CANCEL_URL = "https://en.tokyo-skytree.jp/ticket/cancel/";
const plusFee = (n: number) => yen(n + ON_SITE_FEE);

// R01 (8 Dec 2026): ticket types side by side, the same rows as the English page.
const ticketTypeRows = [
  {
    ticket: "결론: 덴보 데크(350m), 온라인, 평일",
    price: `${yen(WEEKDAY.deck)}(일부 날짜 ${yen(WEEKDAY_LOW.deck)})`,
    slot: "예매할 때 날짜와 입장 시간 지정",
    cancel: "변경 불가. 31일 전까지 무료 취소, 30일 전부터 20%",
    bestFor: "대부분의 첫 방문: 가장 저렴하게 360° 전망",
  },
  {
    ticket: "콤보: 덴보 데크＋덴보 회랑(350m＋450m), 온라인",
    price: `평일 ${yen(WEEKDAY.combo)}／주말 ${yen(WEEKEND.combo)}`,
    slot: "날짜와 입장 시간 지정",
    cancel: "공식 규정 동일",
    bestFor: "높이가 목적일 때. 450m가 +¥1,200(당일 추가는 +¥1,400)",
  },
  {
    ticket: "당일권(4층 매표소·발권기)",
    price: `온라인 가격＋¥500(350m ${plusFee(WEEKDAY.deck)}／${plusFee(WEEKEND.deck)})`,
    slot: "그날 남은 시간대만. 줄이 있을 수 있음",
    cancel: "바로 입장하는 티켓",
    bestFor: "맑은 날 현장에서 정할 때",
  },
  {
    ticket: "패스트 스카이트리 티켓(우선 입장)",
    price: "판매 없음",
    slot: "—",
    cancel: "—",
    bestFor: "판매 종료. 공식 FAQ는 우선 입장이 없다고 안내",
  },
  {
    ticket: "판매처 전자 티켓(클룩 등)",
    price: "상품 페이지에서 확인",
    slot: "결제 시 날짜·시간 선택(공식과 같음)",
    cancel: "공식 31일 규정이 아닌 판매처 규정",
    bestFor: "한국어 결제 화면과 해외 카드",
  },
];
const FAST_TICKET_URL = klookFor(skytreeFastTicket.url, "ko");
const aroundTowerItems = tripPrepItems.filter((item) => !sameDayCards.some((card) => card.url === item.url));

const tourPicks = [
  withKlookLocale(skytreeAquariumCombo, "ko", {
    title: "도쿄 스카이트리＋스미다 수족관 콤보 티켓",
    desc: "전망대와, 타워 아래 도쿄 소라마치 안에 있는 수족관을 묶은 티켓",
  }),
  withKlookLocale(tokyoSightseeingBusTour, "ko", {
    title: "도쿄 관광버스 1일 투어",
    desc: "고쿄 정원, 아사쿠사, 도쿄 스카이트리를 다국어 오디오 가이드로 둘러보는 투어",
  }),
  withKlookLocale(fujiHakoneDayTour, "ko", {
    title: "후지산＋하코네 1일 투어",
    desc: "후지산 5합목과 하코네 화산 지대, 아시노호를 도쿄 출발 당일치기로 묶은 투어",
  }),
];

const NOT_SOLD_ALONE = "단독 판매 없음";
const LOW = (n: number) => `(일부 날짜 ${yen(n)})`;

// R05: real weekday / weekend figures from the official web-ticket calendar, as on the English page.
const priceRows = [
  {
    ticket: "결론: 콤보(350m＋450m) 온라인, 성인",
    weekday: `${yen(WEEKDAY.combo)} ${LOW(WEEKDAY_LOW.combo)}`,
    weekend: yen(WEEKEND.combo),
    sameDay: `평일 ${plusFee(WEEKDAY.combo)}／주말 ${plusFee(WEEKEND.combo)}`,
  },
  {
    ticket: "덴보 데크(350m) — 성인(만 15세 이상)",
    weekday: `${yen(WEEKDAY.deck)} ${LOW(WEEKDAY_LOW.deck)}`,
    weekend: yen(WEEKEND.deck),
    sameDay: `평일 ${plusFee(WEEKDAY.deck)}／주말 ${plusFee(WEEKEND.deck)}`,
  },
  {
    ticket: "덴보 데크(350m) — 어린이(만 6~14세)",
    weekday: `${yen(WEEKDAY.deckChild)} (${yen(WEEKDAY_LOW.deckChild)})`,
    weekend: yen(WEEKEND.deckChild),
    sameDay: `${plusFee(WEEKDAY.deckChild)}／${plusFee(WEEKEND.deckChild)}`,
  },
  {
    ticket: "콤보 350m＋450m — 어린이(만 6~14세)",
    weekday: `${yen(WEEKDAY.comboChild)} (${yen(WEEKDAY_LOW.comboChild)})`,
    weekend: yen(WEEKEND.comboChild),
    sameDay: `${plusFee(WEEKDAY.comboChild)}／${plusFee(WEEKEND.comboChild)}`,
  },
  {
    ticket: "성수기(12월 26일~1월 3일, 1월 9~10일) — 성인",
    weekday: `${yen(PEAK.deck)}(350m)／${yen(PEAK.combo)}(콤보)`,
    weekend: `${yen(PEAK.deck)}／${yen(PEAK.combo)}`,
    sameDay: `${plusFee(PEAK.deck)}／${plusFee(PEAK.combo)}`,
  },
  { ticket: "덴보 회랑(450m) 현장 추가 — 성인", weekday: NOT_SOLD_ALONE, weekend: NOT_SOLD_ALONE, sameDay: `${yen(GALLERIA_ADD_ON.adult)}(수수료 없음)` },
  { ticket: "덴보 회랑(450m) 현장 추가 — 어린이", weekday: NOT_SOLD_ALONE, weekend: NOT_SOLD_ALONE, sameDay: `${yen(GALLERIA_ADD_ON.child)}(수수료 없음)` },
  { ticket: "만 5세 이하", weekday: "무료", weekend: "무료", sameDay: "무료" },
];

const dateRows = [
  { dates: "결론: 가장 저렴한 날은 평일", deck: `${yen(WEEKDAY_LOW.deck)}~${yen(WEEKDAY.deck)}`, combo: `${yen(WEEKDAY_LOW.combo)}~${yen(WEEKDAY.combo)}` },
  { dates: "대부분의 평일(월~금)", deck: yen(WEEKDAY.deck), combo: yen(WEEKDAY.combo) },
  { dates: "12월 9일·16일, 1월 7일·12일", deck: yen(WEEKDAY_LOW.deck), combo: yen(WEEKDAY_LOW.combo) },
  { dates: "토·일요일, 12월 25일, 1월 11일", deck: yen(WEEKEND.deck), combo: yen(WEEKEND.combo) },
  { dates: "12월 23~24일, 1월 4~6일", deck: yen(SHOULDER.deck), combo: yen(SHOULDER.combo) },
  { dates: "12월 26일~1월 3일, 1월 9~10일", deck: yen(PEAK.deck), combo: yen(PEAK.combo) },
  { dates: "2027년 2월(2월 3일 최저, 금요일·공휴일은 더 비쌈)", deck: `${yen(LOWEST.deck)}~${yen(WEEKEND.deck)}`, combo: `${yen(LOWEST.combo)}~${yen(WEEKEND.combo)}` },
];

const floorRows = [
  { item: "결론", deck: "전망을 감상하기에 충분", galleria: "더 높이 오르는 것이 목적이라면 가치 있음. 콤보로 구매" },
  { item: "높이", deck: "플로어 340, 345, 350", galleria: "플로어 445와 450. 최고 지점 451.2m(소라카라 포인트)" },
  { item: "입장 방법", deck: "모든 입장권에 포함", galleria: "플로어 350에서 덴보 셔틀로 이동. 먼저 덴보 데크 입장권이 필요" },
  {
    item: "성인 요금(온라인)",
    deck: `평일 ${yen(WEEKDAY.deck)}／주말 ${yen(WEEKEND.deck)}`,
    galleria: `콤보로 ${yen(WEEKDAY.combo - WEEKDAY.deck)} 추가(${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}), 당일 추가 시 ${yen(GALLERIA_ADD_ON.adult)}`,
  },
  { item: "전망", deck: "360도 유리창 전망대에서 도쿄 전체를 조망", galleria: "445m에서 450m까지 이어지는 경사진 유리 튜브. 재입장 불가" },
  { item: "혼잡과 매진", deck: "공식 혼잡 예측상 매일 17:00~19:00가 가장 붐빔", galleria: "당일 추가 판매는 혼잡 시 중단될 수 있음. 콤보 티켓은 입장이 보장됨" },
  { item: "당일 수수료", deck: `매표소와 발권기에서 1장당 ${yen(ON_SITE_FEE)} 추가`, galleria: "추가권에는 수수료 없음" },
];

// R05: Skytree vs Tokyo Tower, price for price (Tokyo Tower from tokyotower.co.jp/fee/, 29 Nov 2026).
const vsTowerRows = [
  { item: "결론", skytree: "더 높지만 평일 기준 ¥700 비쌈", tower: "더 저렴하고 늦게까지 열며 예약 불필요" },
  { item: "아래층 전망대, 성인", skytree: `평일 ${yen(WEEKDAY.deck)}／주말 ${yen(WEEKEND.deck)}(350m)`, tower: "메인 데크(150m) ¥1,500, 요일 무관" },
  { item: "두 전망대, 성인", skytree: `${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}(350m＋450m)`, tower: "톱 데크 투어(150m＋250m) 웹 ¥3,300／창구 ¥3,500" },
  { item: "당일 현장 구매", skytree: `1장당 ${yen(ON_SITE_FEE)} 추가`, tower: "메인 데크는 같은 가격, 톱 데크는 창구에서 ¥200 추가" },
  { item: "어린이", skytree: `${yen(WEEKDAY.deckChild)}／${yen(WEEKEND.deckChild)}(만 6~14세), 만 5세 이하 무료`, tower: "고등학생 ¥1,200, 초·중학생 ¥900, 만 4세부터 ¥600" },
  { item: "마지막 입장", skytree: `${HOURS_ON_CHECK.last}(2026년 11월 29일, 날짜별로 다름)`, tower: "메인 데크 22:30, 톱 데크 투어 22:15" },
];

const towerRows = [
  {
    deck: "결론",
    price: "높이를 원하면 스카이트리, 야외 일몰을 원하면 시부야 스카이, 가장 저렴하고 늦게까지 여는 곳은 도쿄 타워",
    hours: "",
    sunset: "",
  },
  {
    deck: "도쿄 스카이트리(350m／450m)",
    price: `평일 ${yen(WEEKDAY.deck)}／주말 ${yen(WEEKEND.deck)}(350m), ${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}(350m＋450m), 당일 ¥500 추가`,
    hours: `${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}, 마지막 입장 ${HOURS_ON_CHECK.last}(2026년 11월 29일, 날짜별로 다름)`,
    sunset: `실내에서 유리창 너머로 감상. 2026년 11월 29일 일몰 ${HOURS_ON_CHECK.sunset}`,
  },
  {
    deck: "시부야 스카이(229m 루프톱)",
    price: `온라인 ${SHIBUYA_SKY_ADULT}(15시 전／15시 이후)`,
    hours: "10:00–22:30, 마지막 입장 21:20",
    sunset: "야외. 일몰 시간대는 높은 가격대에 해당",
  },
  {
    deck: "도쿄 타워(150m／250m)",
    price: "메인 데크 ¥1,500, 톱 데크 투어 웹 ¥3,300／창구 ¥3,500",
    hours: "메인 데크 9:00–23:00, 마지막 입장 22:30",
    sunset: "실내 전망대. 세 곳 중 가장 늦게까지 운영",
  },
];

// Same rows as the English guide's visitRows, read off en.tokyo-skytree.jp on 10 Nov 2026.
const visitRows = [
  { item: "운영 시간(2026년 11월 29일)", detail: "9:00–22:00(연장 운영), 마지막 입장 21:00. 11월 10일·19일은 10:00–22:00. 운영 시간은 날짜별로 정해지며 사전 공지 없이 변경될 수 있고, 마지막 입장은 항상 폐관 1시간 전입니다." },
  { item: "날짜와 시간 변경", detail: "불가합니다. 취소 후 다시 구매해야 하며, 콤보와 덴보 데크 입장권 사이의 변경도 같습니다." },
  { item: "취소 수수료(공식 온라인 입장권)", detail: "방문 31일 전까지 0%, 30일 전부터 입장 시각까지 20%, 입장 시각 이후 100%. 구매 후 59분 이내 취소는 수수료 없음." },
  { item: "당일 현장 구매", detail: "4층 창구와 발권기, 1장당 ¥500 추가. 구매 가능한 시간대는 날마다 다르고 줄이 있을 수 있습니다." },
  { item: "덴보 회랑(450m)", detail: "445–450m, 최고 지점 451.2m(소라카라 포인트). 플로어 350에서 덴보 셔틀로 이동. 당일 추가 판매는 혼잡 시 중단될 수 있습니다." },
  { item: "한산한 시간과 붐비는 시간", detail: "가장 한산한 시간은 21:00와 화~목요일 10:00, 가장 붐비는 시간은 매일 17:00~19:00이고 주말은 11:00부터 붐빕니다(공식 혼잡 예측 페이지, 2026년 11월 29일)." },
  { item: "가까운 역", detail: "도쿄 스카이트리역(도부 스카이트리라인), 오시아게역(한조몬선 등). 아사쿠사에서 약 5분, 도쿄역에서 약 20분." },
];

const whoFor = [
  {
    title: "플로어 350만으로 충분한 경우",
    desc: `추가 요금 없이 기본 전망만 즐기려는 경우입니다. 플로어 350은 3개 층으로 이루어진 메인 전망대이고, 이곳에서도 간토 평야 전체를 내려다볼 수 있습니다. 온라인 예매 시 성인은 대부분의 평일 ${yen(WEEKDAY.deck)}, 주말 ${yen(WEEKEND.deck)}입니다.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 7h-6l3-7z" />
        <line x1="12" y1="9" x2="12" y2="21" />
        <line x1="6" y1="21" x2="18" y2="21" />
      </svg>
    ),
  },
  {
    title: "플로어 450을 추가할 경우",
    desc: `더 높은 곳에 오르는 것 자체가 여행의 목적인 경우입니다. 플로어 450은 덴보 회랑으로, 타워에서 올라갈 수 있는 가장 높은 지점까지 나선형으로 이어지는 유리 전망 회랑입니다. 온라인 콤보는 평일 ${yen(WEEKDAY.combo)}, 주말 ${yen(WEEKEND.combo)}이고, 당일 추가하면 플로어 350 입장권에 ¥1,400이 더 붙습니다.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20l8-16 8 16" />
        <path d="M7.5 13h9" />
      </svg>
    ),
  },
  {
    title: "늦은 시간대를 고를 경우",
    desc: "멀리 펼쳐진 풍경보다 야경을 보고 싶은 경우입니다. 2026년 11월 29일 전망대는 22:00까지 운영했고 마지막 입장은 21:00이었으며, 공식 혼잡 예측은 평일 21:00대를 하루 중 가장 한산한 시간으로 봅니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "예매 전에 플로어 350 단독 티켓과 콤보 티켓 중 하나를 선택합니다",
    desc: `플로어 450은 온라인 콤보로 사면 ¥1,200만 더 들고(평일 ${yen(WEEKDAY.combo)} vs ${yen(WEEKDAY.deck)}), 당일 플로어 350 입장권에 추가하면 ¥1,400이 듭니다. 유리 회랑에 올라갈 가능성이 조금이라도 있으면 처음부터 콤보로 사세요.`,
  },
  {
    title: "날짜 지정 입장권을 온라인으로 예매합니다",
    desc: `공식 웹 티켓 사이트는 날짜별로 가격을 정합니다. 대부분의 평일 ${yen(WEEKDAY.deck)}／${yen(WEEKDAY.combo)}, 주말 ${yen(WEEKEND.deck)}／${yen(WEEKEND.combo)}, 연말연시 ${yen(PEAK.deck)}／${yen(PEAK.combo)}입니다. 당일 4층 매표소나 발권기에서 사면 1장당 ¥500의 서비스 수수료가 붙습니다. 미리 예매해야 하는 가장 분명한 이유입니다. 확인일 2026년 12월 8일.`,
  },
  {
    title: "해외 발급 카드라면 제휴 판매처를 이용합니다",
    desc: "클룩은 시간 지정 입장권을 한국어 결제 화면과 전자 티켓으로 판매합니다. 일본 명소 공식 사이트에서 많은 방문객이 겪는 카드와 언어 문제를 피할 수 있고, 같은 상품 페이지에 플로어 450 콤보도 있습니다.",
  },
  {
    title: "일반적인 운영 시간이 아닌 방문 날짜의 운영 시간을 확인합니다",
    desc: `스카이트리는 날짜별 달력을 공개하고 '운영 시간은 사전 공지 없이 변경될 수 있다'고 분명히 적고 있으며, 마지막 입장은 폐관 1시간 전입니다. 2026년 11월 29일 전망대는 ${HOURS_ON_CHECK.open}–${HOURS_ON_CHECK.close}(연장 운영), 마지막 입장은 ${HOURS_ON_CHECK.last}이었습니다.`,
  },
];

// The five questions in FAQPage (task-jtk-20261129-R05), as on the English page. The older
// answers stay on the page under "더 많은 질문" but are not in the structured data.
const faqItems: FaqItem[] = [
  {
    q: "2026년 도쿄 스카이트리 티켓은 얼마인가요?",
    a: `온라인 예매 기준 도쿄 스카이트리 성인 티켓은 대부분의 평일 덴보 데크(350m) ${yen(WEEKDAY.deck)}, 덴보 데크＋덴보 회랑(450m) 콤보 ${yen(WEEKDAY.combo)}이고, 주말은 ${yen(WEEKEND.deck)}／${yen(WEEKEND.combo)}입니다(공식 웹 티켓 달력, 2026년 12월~2027년 1월). 일부 평일은 ${yen(WEEKDAY_LOW.deck)}／${yen(WEEKDAY_LOW.combo)}, 12월 26일~1월 3일은 ${yen(PEAK.deck)}／${yen(PEAK.combo)}입니다. 만 6~14세 어린이는 절반, 만 5세 이하는 무료이며, 당일 현장에서 사면 1장당 ¥500이 더 붙습니다. 확인일 2026년 12월 8일.`,
  },
  {
    q: "450m 덴보 회랑은 갈 만한 가치가 있나요?",
    a: `더 높은 곳에 올라가는 것 자체가 목적이라면 가치가 있습니다. 445–450m 높이의 경사진 유리 회랑을 이용할 수 있으며 최고 지점은 451.2m이고, 온라인 콤보 기준 덴보 데크 단독보다 ¥1,200 더 듭니다(성인 평일 ${yen(WEEKDAY.combo)} vs ${yen(WEEKDAY.deck)}). 전망이 목적이라면 350m 전망대로 충분합니다. 망설여진다면 콤보를 사세요. 당일 450m를 추가하면 ¥1,400이고, 공식 사이트는 혼잡 시 이 판매를 중단할 수 있다고 안내합니다. 확인일 2026년 12월 8일.`,
  },
  {
    q: "도쿄 스카이트리 티켓은 온라인과 현장 중 어디서 사야 하나요?",
    a: `온라인입니다. 당일 4층 매표소나 발권기에서 사면 1장당 ¥500의 서비스 수수료가 붙고(4인 가족이면 ¥2,000), 공식 사이트에 따르면 당일 구매 가능한 시간대는 날마다 다릅니다. 날짜·시간 지정 입장권을 온라인으로 예매하면 수수료도 매표소 줄도 피할 수 있습니다. 변경 규정에 주의하세요. 공식 입장권은 변경할 수 없고 취소만 가능하며, 방문 31일 전까지는 무료, 30일 전부터는 20%입니다. 확인일 2026년 12월 8일.`,
  },
  {
    q: "12월 도쿄 스카이트리 일몰은 몇 시에 가야 하나요?",
    a: `평일 15:30~16:00 입장이 좋습니다. 도쿄의 일몰은 12월 1~13일 ${DEC_SUNSET.early}, 20일 ${DEC_SUNSET.mid}, 31일 ${DEC_SUNSET.late}이고(일본 국립천문대), 공식 혼잡 예측은 매일 17:00~19:00를 가장 붐비는 시간으로 보며 금요일과 주말은 16:00대부터 붐빕니다. 가장 한산한 시간은 21:00와 화~목요일 10:00입니다. 2026년 12월 8일 전망대는 10:00–22:00, 마지막 입장 21:00이었고 운영 시간은 날짜별로 정해지므로 방문일을 확인하세요.`,
  },
  {
    q: "패스트 스카이트리 티켓이나 우선 입장이 있나요?",
    a: `없습니다. 공식 FAQ는 "우선 입장은 제공하지 않는다(We do not offer priority admission)"고 답하며, 공식 연혁 페이지는 2015년 2월 19일 외국인 방문객 전용으로 판매를 시작한 Fast Skytree Ticket이 현재 판매되지 않는다고 적고 있습니다. 클룩에는 'Fast Ticket'이라는 이름의 350m＋450m 상품이 남아 있지만 일반 콤보 티켓으로 보면 됩니다. 줄을 줄이는 방법은 온라인 시간 지정 예매로, 4층 매표소 줄과 ¥500 수수료를 피할 수 있습니다. 확인일 2026년 12월 8일.`,
  },
];

const moreQuestions: FaqItem[] = [
  {
    q: "도쿄 스카이트리와 시부야 스카이 중 어디가 좋나요?",
    a: `높이와 탁 트인 전망을 원한다면 스카이트리입니다. 350m와 450m 전망대가 유리창 너머 실내에 있고, 성인 평일 ${yen(WEEKDAY.deck)}입니다. 스크램블 교차로 위 229m 야외 루프톱에서 보는 일몰은 시부야 스카이로, 입장 시간에 따라 온라인 ${SHIBUYA_SKY_ADULT}입니다. 맑은 날 처음 방문할 전망대 한 곳을 고른다면 더 넓은 전경은 스카이트리, 누구나 장소를 알아볼 만한 사진을 원한다면 시부야 스카이입니다. 스카이트리 요금 확인일 2026년 11월 29일, 시부야 스카이 ${SHIBUYA_SKY_CHECKED}.`,
  },
  {
    q: "도쿄 스카이트리가 도쿄 타워보다 비싼가요?",
    a: `네. 도쿄 타워 메인 데크(150m)는 요일과 관계없이 성인 ¥1,500이고, 스카이트리 덴보 데크(350m)는 온라인 기준 대부분의 평일 ${yen(WEEKDAY.deck)}, 주말 ${yen(WEEKEND.deck)}입니다. 위쪽 전망대까지 포함하면 도쿄 타워 톱 데크 투어가 웹 ¥3,300, 스카이트리 콤보가 ${yen(WEEKDAY.combo)}／${yen(WEEKEND.combo)}입니다. 확인일 2026년 12월 8일.`,
  },
  {
    q: "플로어 350과 플로어 450의 차이는 무엇인가요?",
    a: "플로어 350은 덴보 데크로, 3개 층으로 이루어진 메인 전망 공간이고 모든 입장권에 포함됩니다. 플로어 450은 덴보 회랑으로, 타워에서 올라갈 수 있는 가장 높은 지점까지 나선형으로 이어지는 유리벽 전망 회랑입니다. 플로어 450만 따로 방문할 수는 없습니다. 먼저 플로어 350 입장권이 있어야 하고, 온라인 콤보로 묶거나 현장 발권기에서 추가(성인 ¥1,400)해야 합니다.",
  },
  {
    q: "플로어 450 입장권을 온라인으로 살 수 있나요?",
    a: `단독 입장권으로는 살 수 없습니다. 공식 사이트는 플로어 450을 콤보 티켓으로만 판매합니다. 플로어 350 입장권으로 도착한 뒤 마음이 바뀌면 현장 발권기에서 성인 ¥1,400, 만 6~14세 어린이 ¥700에 플로어 450을 추가합니다. 온라인 콤보 티켓으로 구매하는 편이 더 저렴합니다. 성인 평일 기준 콤보는 ${yen(WEEKDAY.combo)}인 반면, 두 번에 나눠 구매하면 ${yen(WEEKDAY.deck)}에 ¥1,400을 더하게 됩니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄 스카이트리 운영 시간은 어떻게 되나요?",
    a: `스카이트리 운영 시간은 고정되어 있지 않고 날짜별로 정해지며, 공식 사이트는 '운영 시간은 사전 공지 없이 변경될 수 있다'는 점과 마지막 입장이 폐관 1시간 전이라는 점을 적어 두었습니다. 2026년 11월 29일 전망대는 9:00–22:00(연장 운영), 마지막 입장은 21:00이었습니다. 저녁 일정을 여기에 맞춰 짜기 전에 방문 날짜의 운영 시간을 달력에서 확인하세요. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄 스카이트리에서 후지산이 보이나요?",
    a: "맑은 날에는 보입니다. 높이 덕분에 도쿄의 어느 전망대보다 후지산을 볼 확률이 높습니다. 다만 시야는 전적으로 날씨에 달려 있고, 서늘하고 건조한 계절과 이른 시간대가 더 유리한 편입니다. 특정 날짜에 보인다는 보장은 없으니, 후지산 전망만을 위해 콤보 티켓을 살 생각이라면 이 점을 참고하세요.",
  },
  {
    q: "도쿄 스카이트리에 어떻게 가나요?",
    a: "타워는 도부 스카이트리라인의 도쿄 스카이트리역과, 도쿄메트로 한조몬선, 도에이 아사쿠사선, 게이세이 오시아게선이 지나는 오시아게역 위에 있습니다. 오시아게역은 도쿄 서브웨이 티켓 이용 구간에 포함되므로 이미 그 패스를 갖고 있다면 이동에 추가 비용이 없습니다. 아사쿠사는 아사쿠사선으로 두 정거장이라 오후 반나절 일정으로 두 곳을 함께 방문하기 좋습니다.",
  },
  {
    q: "도쿄 스카이트리 입장권의 날짜나 시간을 바꿀 수 있나요?",
    a: `바꿀 수 없습니다. 공식 사이트는 구매한 입장권은 변경할 수 없다고 안내하므로, 날짜, 시간, 입장권 종류를 변경하려면 취소한 뒤 다시 구매해야 합니다. 공식 온라인 입장권은 방문일 31일 전까지 취소 수수료가 없고, 30일 전부터 입장 시각까지는 20%, 입장 시각 이후에는 취소할 수 없습니다. 구매 후 59분 이내 취소는 수수료가 없습니다. 여행사나 판매 파트너에서 산 입장권은 그 판매처의 규정을 따릅니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄 스카이트리는 몇 살까지 어린이 요금인가요?",
    a: `어린이 요금은 만 6~14세(중학생 이하)에 적용됩니다. 만 15세부터는 고등학생을 포함해 성인 요금이고, 만 5세 이하는 무료입니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "덴보 회랑(450m)은 당일 매진될 수 있나요?",
    a: `판매가 중단될 수 있습니다. 덴보 회랑 추가권은 당일 덴보 데크 안의 발권기에서 팔며, 공식 사이트는 수용 인원 제한 때문에 판매를 중단할 수 있다고 안내합니다. 온라인 콤보 티켓은 예매한 입장 시간대에 450m 입장이 포함됩니다. 확인일 ${CHECKED}.`,
  },
];

// Last crumb kept short and unlike the title (see TITLE above).
const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "스카이트리" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoSkytreePage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, "ko");

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG.ko,
            }),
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
            공식 날짜별 달력의 평일·주말 요금, 350m 덴보 데크(天望デッキ)와 450m 덴보 회랑(天望回廊) 비교, 패스트
            스카이트리 티켓의 현재 상황, 공식 혼잡 예측에서 가장 붐비는 시간대를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {["공식 날짜별 요금", "350m와 450m 비교", "혼잡 예측"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* R01 (8 Dec 2026): the answer in the first body paragraph, ahead of the boxes */}
        <p className={styles.bodyText}>
          도쿄 스카이트리 티켓을 날짜·시간 지정으로 온라인 예매하면 성인(만 15세 이상, 고등학생 포함)은 덴보 데크(350m)가 평일{" "}
          {yen(WEEKDAY.deck)}, 주말 {yen(WEEKEND.deck)}, 덴보 데크＋덴보 회랑(450m) 콤보가 {yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}이고,
          만 6~14세(초·중학생)는 절반인 {yen(WEEKDAY.deckChild)}／{yen(WEEKEND.deckChild)}, 콤보 {yen(WEEKDAY.comboChild)}／
          {yen(WEEKEND.comboChild)}입니다(공식 웹 티켓 달력, 2026년 12월 8일 확인). 당일 현장에서 사면 1장당 ¥500이 더
          붙고, 패스트 스카이트리 티켓은 더 이상 판매하지 않습니다. 대부분의 방문객에게 맞는 티켓은 평일 350m 덴보 데크
          온라인 예매이며, 450m에 서는 것 자체가 목적일 때만 콤보를 고르세요.
        </p>

        {/* R01: the ticket-type comparison, bottom line first */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>티켓 선택</span>
          <h2 className={styles.sectionTitle}>도쿄 스카이트리 티켓은 어떤 것을 사야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            평일 덴보 데크(350m) 온라인 예매, 성인 {yen(WEEKDAY.deck)}가 대부분의 사람에게 맞습니다. 다른 선택지는 더
            비싸거나, 공식 온라인 티켓에 없는 것을 더해 주지 않습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["티켓", "성인 요금(공식)", "날짜·시간", "변경／취소", "추천 대상"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketTypeRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.slot}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.cancel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">공식 웹 티켓 달력</a>,{" "}
            <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>,{" "}
            <a href={SKYTREE_CANCEL_URL} target="_blank" rel="noopener">{SKYTREE_CANCEL_URL}</a>,{" "}
            <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>. 티켓 안내 페이지의
            &lsquo;¥1,800부터／¥3,000부터&rsquo;는 달력에서 가장 싼 날짜(2027년 2월 3일만)이고, 12월 평일은{" "}
            {yen(WEEKDAY_LOW.deck)}~{yen(WEEKDAY.deck)}입니다.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>핵심 요약</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350m 성인, 평일／주말</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.deck)}／{yen(WEEKEND.deck)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>350+450m 콤보</p>
                <p className={styles.verdictStatValue}>{yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>당일 현장 구매</p>
                <p className={styles.verdictStatValue}>1장당 ¥500 추가</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>우선 입장／패스트 티켓</p>
                <p className={styles.verdictStatValue}>없음</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 날짜와 시간을 지정하는 입장권을 온라인으로 예매하세요. 스카이트리는 당일 매표소에서
              1장당 ¥500의 서비스 수수료를 받으므로, 미리 예매하면 해당 수수료만큼 확실히 저렴합니다.
              플로어 450의 유리 회랑까지 올라갈 계획이라면 처음부터 콤보로 사세요. 당일 현장에서 추가하면 ¥1,200이
              아니라 ¥1,400이 듭니다. 가격은 공식 날짜별 달력 기준이며 확인일은 2026년 12월 8일입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 도쿄 스카이트리 티켓 확인 →
              </KlookLink>
              <KlookLink href={FAST_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩 350m＋450m &lsquo;Fast Ticket&rsquo; 상품 보기 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>

        {/* R05: the 6.5% / 5% bookings of the same day, directly under the 2% ticket CTAs; eSIM (20%) follows. */}
        <KlookSameDayCards heading="스카이트리와 같은 날 예약해 두면 좋은 것" cards={sameDayOrdered} />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>도쿄 스카이트리 입장권에는 무엇이 포함되나요?</h2>
          <p className={styles.bodyText}>
            이 페이지에서는 도쿄 스카이트리 입장권의 종류와 요금, 예매 방법을 안내합니다. 어느 전망대에 오를지
            아직 정하지 못했다면{" "}
            <Link href="/ko/guides/attractions/tokyo-observation-decks">도쿄 전망대 비교</Link>에서 시부야
            스카이, 도쿄 타워, 무료 도청 전망대와 나란히 비교합니다. 도쿄 스카이트리는 전망대 높이에 따라 두 가지 입장권을 판매합니다. <strong>플로어 350</strong>은 덴보
            데크(天望デッキ)로, 3개 층으로 이루어진 전망 공간이며 모든 입장권에 포함됩니다. <strong>플로어 450</strong>은 덴보
            회랑(天望回廊)으로, 타워에서 올라갈 수 있는 가장 높은 지점까지 나선형으로 이어지는 유리벽 전망
            회랑이며, 단독으로는 방문할 수 없습니다.
          </p>
          <p className={styles.bodyText}>
            헷갈리는 경우는 대부분 전망 공간이 두 곳으로 나뉘어 있기 때문입니다. 두 전망대 입장권을 온라인에서 함께 구매하는지, 당일 따로 구매하는지에 따라 가격이 달라집니다. 아래에서 두 가지 구매 방법을 비교합니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>2026년 도쿄 스카이트리 입장권 가격은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            성인은 덴보 데크(350m)가 대부분의 평일 {yen(WEEKDAY.deck)}, 주말 {yen(WEEKEND.deck)}이고, 덴보 회랑(450m)을
            더한 콤보는 {yen(WEEKDAY.combo)}／{yen(WEEKEND.combo)}입니다. 만 6~14세 어린이는 절반이며, 현장에서 사면
            1장당 ¥500이 더 붙습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["티켓", "온라인 평일", "온라인 주말·공휴일", "당일 현장 구매"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.weekday}</td>
                      <td className={styles.tdPrice}>{row.weekend}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">공식 웹 티켓 사이트(날짜별 달력)</a>,{" "}
            <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>. 2026년 12월~2027년
            1월 요금입니다. 티켓 안내 페이지의 &lsquo;¥1,800부터／¥3,000부터&rsquo;는 12월 8일에 확인한 달력에서 2027년 2월
            3일에만 해당합니다. ¥500 현장 서비스 수수료는 4층 매표소와 발권기에서 1장마다 붙고, 덴보 회랑 추가권에는 붙지 않습니다.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            방문 날짜별 스카이트리 티켓 가격은 얼마인가요(2026년 12월~2027년 2월)?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            평일이 가장 저렴합니다. 350m 전망대는 대부분의 평일 {yen(WEEKDAY.deck)}, 4일은 {yen(WEEKDAY_LOW.deck)}이고,
            12월 26일~1월 3일은 {yen(PEAK.deck)}입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["날짜", "덴보 데크(350m), 성인", "콤보 350m＋450m, 성인"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dateRows.map((row, i) => (
                    <tr key={row.dates} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.dates}</td>
                      <td className={styles.tdPrice}>{row.deck}</td>
                      <td className={styles.tdPrice}>{row.combo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_WEB_TICKET_URL}</a>.
            온라인 날짜·시간 지정 기준, 어린이(만 6~14세)는 성인의 절반입니다. 2027년 2월은 11월 29일 이후 판매가
            시작되었고, 12월 8일 기준 2월 3일 {yen(LOWEST.deck)}부터 주말과 2월 11일·23일 {yen(WEEKEND.deck)}까지입니다.
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>입장권 선택</span>
          <h2 className={styles.sectionTitle}>450m 덴보 회랑은 갈 만한 가치가 있나요?(350 vs 450)</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            더 높은 곳에 올라가는 것 자체가 목적일 때만 가치가 있습니다. 콤보는 어느 날짜든 성인 기준 덴보 데크 단독보다 ¥1,200 비싸고(평일{" "}
            {yen(WEEKDAY.combo)} vs {yen(WEEKDAY.deck)}), 350m에서 445–450m의 유리 회랑으로 올라가며 최고 지점은 451.2m입니다. 고민된다면 온라인 콤보 티켓을 구매하세요. 당일 450m를 추가하면 ¥1,400이고, 공식 사이트는 혼잡 시 판매를 중단할 수
            있다고 안내합니다.
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "덴보 데크(350m)", "덴보 회랑(450m)"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {floorRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.galleria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginBottom: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_TICKET_URL} target="_blank" rel="noopener">{SKYTREE_TICKET_URL}</a>{" "}
            (추가권, 혼잡 시 안내), 공식 웹 티켓 달력(요금), 공식 덴보 회랑 층 안내 페이지(높이, 재입장),{" "}
            <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>(혼잡). 공식 사이트는
            두 전망대의 관람 소요 시간을 공개하지 않습니다.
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

        <div className={styles.verdictBox}>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>입장권을 정했다면</strong> 클룩의 TOKYO SKYTREE 상품에서 시간 지정 입장권과 350m＋450m 콤보를
              함께 볼 수 있습니다. 한국어 결제 화면과 전자 티켓입니다. 날짜별 금액과 입장 시간대는 상품 페이지에서
              확인하세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 TOKYO SKYTREE 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="타워 주변"
          heading="오시아게 주변에서 같은 날 함께 예약할 것들"
          intro="전망대 관람에는 한두 시간 정도 걸리고, 입장 시간을 미리 정해야 하는 것은 위의 입장권뿐입니다. 아래는 그날 남은 오후 일정에 필요한 예약으로, 모두 타워와 같은 강변 쪽에 있고 입장권과 같은 계정에서 예약할 수 있습니다."
          items={aroundTowerItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일</span>
          <h2 className={styles.sectionTitle}>스카이트리 티켓은 온라인과 현장 중 어디서 사야 하나요?</h2>
          <p className={styles.bodyText}>
            온라인입니다. 같은 티켓도 현장에서는 ¥500 비싸고(평일 350m 기준 {yen(WEEKDAY.deck)} 대신 {plusFee(WEEKDAY.deck)}), 공식
            사이트에 따르면 당일 살 수 있는 시간대는 날마다 다르며 4층 매표소와 발권기에 줄이 있을 수 있습니다. 덴보
            회랑 추가권은 덴보 데크 안의 발권기에서 수수료 없이 팔지만, 혼잡 시 판매가 중단될 수 있습니다.
          </p>
        </section>

        {/* R05: Fast Skytree Ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스트 티켓</span>
          <h2 className={styles.sectionTitle}>패스트 스카이트리 티켓(우선 입장)이 필요한가요?</h2>
          <p className={styles.bodyText}>
            필요 없고, 살 수도 없습니다. 공식 FAQ는 &ldquo;우선 입장 옵션이 있나요?&rdquo;라는 질문에 &ldquo;우선 입장은
            제공하지 않는다(We do not offer priority admission)&rdquo;고 답하고, 공식 연혁 페이지는 2015년 2월 19일부터
            외국인 방문객에게 판매한 Fast Skytree Ticket이 현재 판매되지 않는다고 적고 있습니다. 클룩에는 예전 이름인
            &lsquo;Fast Ticket&rsquo;으로 350m＋450m 티켓이 남아 있으니, 콤보 티켓으로 보고 포함 내용은 상품 페이지에서 확인하세요.
          </p>
          <p className={styles.bodyText}>
            시간을 줄여 주는 것은 시간 지정 티켓 자체입니다. 온라인으로 예매하면 4층 매표소 줄과 ¥500 수수료를 피할 수
            있습니다. 다만 전망대 위의 혼잡은 피할 수 없고, 공식 예측은 매일 17:00~19:00, 주말은 15:00부터를 가장
            붐비는 시간으로 봅니다. 티켓 종류보다 입장 시간대 선택이 더 중요합니다.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_FAQ_URL} target="_blank" rel="noopener">{SKYTREE_FAQ_URL}</a>,{" "}
            <a href={SKYTREE_TIMELINE_URL} target="_blank" rel="noopener">{SKYTREE_TIMELINE_URL}</a>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>시간대</span>
          <h2 className={styles.sectionTitle}>12월 도쿄 스카이트리 일몰은 몇 시에 가야 하나요?</h2>
          <p className={styles.bodyText}>
            평일 15:30~16:00 입장을 예약하세요. 도쿄의 일몰은 12월 1~13일 {DEC_SUNSET.early}, 20일 {DEC_SUNSET.mid}, 31일{" "}
            {DEC_SUNSET.late}이고(일본 국립천문대), 공식 혼잡 예측은 17:00부터 가장 붐빕니다. 금요일과 주말은 16:00대가 이미
            두 번째로 높은 단계이므로 더 이른 시간대를 고르거나, 야경을 원하면 20:00 이후에 가세요.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={NAOJ_DEC_SUNSET_URL} target="_blank" rel="noopener">{NAOJ_DEC_SUNSET_URL}</a>(도쿄
            일몰), <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>. 2026년 12월
            8일 전망대 운영 시간은 10:00–22:00, 마지막 입장 21:00(
            <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">공식 일별 운영 시간</a>).
          </p>
          <p className={styles.bodyText}>
            공식 혼잡 예측에서 가장 한산한 시간은 21:00와 화~목요일 10:00이고, 가장 붐비는 시간은 해 질 녘과 이른 저녁
            시간대가 차는 매일 17:00~19:00입니다. 평일 16:00 시간대는 혼잡이 정점에 이르기 전에 해 질 녘 풍경을 볼 수
            있고(공식 일별 운영 시간 페이지 기준 2026년 11월 29일 일몰 {HOURS_ON_CHECK.sunset}), 주말은 11:00부터
            붐빕니다. 짧은 일정이라면{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary">도쿄 2일 일정(영어)</Link>이 같은 날 아사쿠사와
            묶는 동선을 보여 줍니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", fontSize: "0.8rem", color: "var(--text-muted)", paddingTop: "0.5rem" }}>
                  도쿄 스카이트리 공식 사이트(운영 시간, 취소, 혼잡도 예측, 교통, 층 안내 페이지), 확인일 {CHECKED}.
                </caption>
                <thead>
                  <tr>
                    {["항목", "공식 안내"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {visitRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            도쿄 스카이트리는 언제 가장 붐비나요?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            매일 17:00~19:00입니다. 공식 예측은 이 시간대를 금~일요일에는 최고 단계, 월~목요일에는 그 아래 단계로 봅니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["시간", "월", "화", "수", "목", "금", "토", "일·공휴일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700 }}>
                    <td className={styles.tdProvider}>결론</td>
                    <td colSpan={7} style={{ fontSize: "0.88rem" }}>
                      가장 한산: 21:00, 10:00(화~목). 가장 붐빔: 17:00~19:00. 주말은 11:00부터 붐빔
                    </td>
                  </tr>
                  {CROWD_HOURS.map((row) => (
                    <tr key={row.hour}>
                      <td className={styles.tdProvider}>{row.hour}</td>
                      {row.levels.map((lv, i) => (
                        <td key={i} style={{ fontSize: "0.88rem", fontWeight: lv >= 5 ? 700 : undefined }}>{lv}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_CONGESTION_URL} target="_blank" rel="noopener">{SKYTREE_CONGESTION_URL}</a>.
            공식 단계는 1(추천), 2, 3, 5, 7(혼잡)이며 과거 혼잡 데이터를 바탕으로 합니다. 연말연시, 골든위크, 봄방학은
            더 붐빈다고 안내합니다.
          </p>
        </section>

        {/* R05: Skytree vs Tokyo Tower, price only */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격 비교</span>
          <h2 className={styles.sectionTitle}>도쿄 타워 vs 스카이트리 가격: 어디가 더 저렴한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도쿄 타워입니다. 메인 데크 ¥1,500은 스카이트리 350m 전망대보다 평일 {yen(WEEKDAY.deck - 1500)}(
            {yen(WEEKDAY.deck)}), 주말 {yen(WEEKEND.deck - 1500)}({yen(WEEKEND.deck)}) 저렴합니다. 높이는 스카이트리가
            350m로 150m의 두 배가 넘습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "도쿄 스카이트리", "도쿄 타워"].map((h) => (
                      <th key={h || "item"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {vsTowerRows.map((row, i) => (
                    <tr key={row.item} style={i === 0 ? { fontWeight: 700 } : undefined}>
                      <td className={styles.tdProvider}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skytree}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.tower}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {SKYTREE_PRICES_CHECKED} — <a href={SKYTREE_WEB_TICKET_URL} target="_blank" rel="noopener">스카이트리 공식 웹 티켓 달력</a>,{" "}
            <a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>. 무료 도청 전망대와
            시부야 스카이까지 비교하려면{" "}
            <Link href="/ko/guides/attractions/tokyo-observation-decks">도쿄 전망대 비교</Link>, 도쿄 타워 티켓은{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets">도쿄 타워 티켓(영어)</Link>을 참고하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>시부야 스카이 vs 스카이트리: 어느 전망대 티켓을 살까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            높이를 원한다면 스카이트리로, 350m 전망대가 평일 {yen(WEEKDAY.deck)}입니다. 스크램블 교차로가 내려다보이는 야외 전망대에서 일몰을 보고 싶다면{" "}
            시부야 스카이가 더 나은 선택이고(<Link href="/ko/guides/attractions/shibuya-sky-tickets">시부야 스카이 예약</Link>은 입장 2주 전 0시에 열리며 일몰 시간대가 먼저 매진됩니다),
            가장 저렴한 유료 전망대와 가장 늦은 시간까지 입장하고 싶다면{" "}
            <Link href="/guides/attractions/tokyo-tower-tickets">도쿄 타워 티켓(영어)</Link>이 ¥1,500부터입니다.
            배를 타고 스카이트리를 감상하고 싶다면{" "}
            <Link href="/guides/attractions/tokyo-bay-cruise">도쿄만 크루즈(영어)</Link>로 아사쿠사에서 히노데
            부두까지 도쿄 크루즈 수상버스가 ¥1,000입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["전망대", "성인 요금", "운영 시간", "일몰과 야경"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {towerRows.map((row, i) =>
                    i === 0 ? (
                      <tr key={row.deck} style={{ fontWeight: 700 }}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td colSpan={3} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      </tr>
                    ) : (
                      <tr key={row.deck}>
                        <td className={styles.tdProvider}>{row.deck}</td>
                        <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 스카이트리 {P.checked} — <a href={SKYTREE_HOURS_URL} target="_blank" rel="noopener">{SKYTREE_HOURS_URL}</a>;
            도쿄 타워 {SKYTREE_PRICES_CHECKED} —<a href={TOKYO_TOWER_FEE_URL} target="_blank" rel="noopener">{TOKYO_TOWER_FEE_URL}</a>;
            시부야 스카이 요금 {PRICES.shibuyaSky.checked} —{" "}
            <a href={PRICES.shibuyaSky.sourceUrl} target="_blank" rel="noopener">{PRICES.shibuyaSky.sourceUrl}</a>{" "}
            (운영 시간은 gotokyo.org 기준, 2026년 11월 14일).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            아직 전망대를 고르는 중이라면{" "}
            <Link href="/ko/guides/attractions/tokyo-observation-decks">도쿄 전망대 비교</Link>에서 무료
            전망대까지 모두 나란히 비교합니다. 이 페이지는 스카이트리 티켓 구매에 집중합니다.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>도쿄 스카이트리 입장권은 어떻게 예매하나요?</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            찾아가는 방법도 간단합니다. 타워는 도쿄 스카이트리역과 오시아게역 바로 위에 있고, 오시아게역은 지하철역이므로{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket">도쿄 서브웨이 티켓</Link>을 갖고 있다면
            그대로 쓸 수 있습니다. 도쿄메트로와 도에이 노선이 어떻게 연결되는지는{" "}
            <Link href="/guides/transport/tokyo-transportation">도쿄 교통 가이드(영어)</Link>에서 다룹니다.
            이동 중 지도 확인과 환승 검색에 필요한 데이터는{" "}
            <Link href="/ko/guides/esim/best-esim-japan">일본 이심 추천</Link>에서 eSIM 6곳의 가격과 통신사를
            비교해 고를 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            겨울에 도쿄에 들른다면 여행 전체 동선도 함께 정하세요. 홋카이도와 스키, 일루미네이션까지 넣은 전체 코스는{" "}
            <Link href="/ko/guides/attractions/japan-winter-itinerary">일본 겨울 여행 일정</Link>에서 12일 기준으로 정리했습니다.
            스카이트리와 같은 여행에 테마파크 하루를 넣는다면{" "}
            <Link href="/ko/guides/attractions/tokyo-disney-tickets">디즈니씨 티켓</Link> 가이드에서 디즈니랜드·디즈니씨의
            날짜별 가격과 2개월 전 예약 시작 시각을 확인하세요. 두 파크 모두 현장 판매가 없습니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        {/* R02: the older questions, on the page but not in FAQPage JSON-LD */}
        <section className={styles.faqSection} style={{ paddingTop: 0 }}>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>더 많은 질문</h3>
          <div className={styles.faqList}>
            {moreQuestions.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{faqItems.length + i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <KlookTourPicks
          heading="남은 일정도 함께 예약하기"
          intro="스카이트리 관람은 한두 시간이면 끝납니다. 아래 상품도 입장권과 같은 클룩 계정에서 예약할 수 있어, 남은 일정도 같은 계정에서 예약할 수 있습니다."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-bay-cruise", title: "도쿄만 크루즈(2026): 야카타부네 vs 심포니, 시간과 요금(영어)" },
            { href: "/guides/attractions/asakusa-kimono-rental", title: "아사쿠사 기모노 대여(2026): 반납 시간, 헤어 세트, 촬영 장소(영어)" },
            { href: "/ko/guides/attractions/tokyo-observation-decks", title: "도쿄 전망대 추천 2026: 시부야 스카이 vs 스카이트리 vs 도쿄 타워" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 일정(2026): 무엇을 어떤 순서로 예약해야 할까(영어)" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "도쿄 타워 티켓(2026): 요금, 메인 데크 vs 톱 데크, 예약 방법(영어)" },
            { href: "/ko/guides/attractions/shibuya-sky-tickets", title: "시부야 스카이 예약 2026: 티켓 가격·오픈 시간·선셋 팁" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000" },
            { href: "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "도쿄 해리포터 스튜디오 티켓 2026: 가격, 예매 방법, 패키지" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "도쿄 출발 후지산 1일 투어(2026): 어떤 투어로, 실제로 무엇을 보나(영어)" },
            { href: "/ko/guides/attractions/teamlab-planets-tickets", title: "팀랩 플래닛 예약 2026: 티켓 가격, 운영 시간, 가는 법" },
            { href: "/ko/guides/attractions/teamlab-tokyo-tickets", title: "팀랩 플래닛 보더리스 비교: 도쿄 팀랩 티켓 어디를 예약할까" },
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법" },
            { href: "/guides/attractions", title: "일본에서 즐길 거리 더 보기(영어) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>현장 구매보다 저렴한 온라인 예매를 이용하세요</h2>
            <p className={styles.ctaBannerDesc}>
              당일 입장권에는 1인당 ¥500의 서비스 수수료가 붙습니다. 온라인으로 예매한 날짜 지정 입장권은
              추가 요금 없이 미리 구매할 수 있고 창구 줄도 설 필요가 없으며, 클룩은 해외 카드로 한국어 화면에서 결제할 수 있습니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                클룩에서 도쿄 스카이트리 티켓 보기 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTokyoSkytree} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
