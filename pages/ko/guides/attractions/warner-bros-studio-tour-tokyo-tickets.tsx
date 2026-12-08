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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import {
  warnerBrosStudioTourTokyo,
  warnerBrosStudioTourSameDayPrep,
  haveFunInTokyoPremiumPass,
  warnerBrosStudioTourKlookTours,
  warnerBrosStudioTourHotels,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { notInCards, studioTourSameDay } from "../../../../lib/same-day-cards-1206";
import { gygWarnerBrosStudioTourTokyo } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/attractions/warner-bros-studio-tour-tokyo-tickets, as of 2026-12-03
// (task jtk-20261203-TR01). Same sections, tables, FAQ and Klook / GetYourGuide CTAs as the English
// page, in the same order. Every price, date, rule and source is the English page's (wbstudiotour.jp
// tickets, price list, FAQs, opening times, location, July 2026 price update, Dinner at Hogwarts
// pages); nothing added and no first-hand claims.
// Title term: 도쿄 해리포터 스튜디오 — trvlogue.com/ko, kr.trip.com/blog and view.nate.com write the
// studio tour this way; the official name 워너 브라더스 스튜디오 투어 도쿄 (gotokyo.org/kr) sits in the
// description and the H1 subtitle. Harry Potter names follow the Korean edition (문학수첩): 호그와트,
// 다이애건 앨리, 9와 4분의 3번 승강장, 마법 정부, 대연회장, 플루 네트워크, 퀴디치, 그리핀도르 휴게실.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets";
const GYG_SLUG = "warner-bros-studio-tour-tokyo-tickets";
const TITLE = "도쿄 해리포터 스튜디오 티켓 2026: 가격, 예매 방법, 패키지";
const DESC =
  "워너 브라더스 스튜디오 투어 도쿄 입장권은 성인 ¥6,600~¥7,300, 어린이 ¥4,000~¥4,400, 날짜·시간 지정제입니다. 공식과 클룩 비교, 패키지, 매진 정보를 정리했습니다.";

const P = PRICES.wbStudioTour;
const CHECKED = dateLabel(P.checked, LOCALE);
const LAST_CHECKED = P.checked;

const OFFICIAL = {
  tickets: "https://www.wbstudiotour.jp/en/tickets/",
  faqTickets: "https://www.wbstudiotour.jp/en/faqs/tickets/",
  priceUpdate: "https://www.wbstudiotour.jp/en/news_20251120/",
  revision2025: "https://www.wbstudiotour.jp/en/notice_20250116/",
  priceList: "https://www.wbstudiotour.jp/en/ticket-information/price/",
  openingTimes: "https://www.wbstudiotour.jp/en/plan-your-visit/opening-times/",
  location: "https://www.wbstudiotour.jp/en/plan-your-visit/location/",
  ticketsInfo: "https://www.wbstudiotour.jp/en/tickets-info/",
  digitalGuide: "https://www.wbstudiotour.jp/en/digital-guide/",
  dinnerWinter: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-winter/",
  dinnerShare: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-feast-share/",
};

const WB_URL = klookFor(warnerBrosStudioTourTokyo.url, LOCALE);
const PREMIUM_URL = klookFor(haveFunInTokyoPremiumPass.url, LOCALE);
const TOURS_URL = klookFor(warnerBrosStudioTourKlookTours.url, LOCALE);
const HOTELS_URL = klookFor(warnerBrosStudioTourHotels.url, LOCALE);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const PREMIUM_NAME = "해브 펀 인 도쿄 프리미엄 패스(Have Fun in Tokyo Premium Pass)";
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "일반 입장권", adult: "¥6,600~¥7,300", junior: "¥5,500~¥6,000", child: "¥4,000~¥4,400", from: "2026년 7월 1일 이후 입장분(날짜에 따라 다름)" },
  { ticket: "패키지 티켓(디지털 가이드 + 기념 가이드북)", adult: "¥10,080~¥10,780", junior: "¥8,980~¥9,480", child: "¥7,480~¥7,880", from: "2026년 7월 1일 이후 입장분" },
  { ticket: "애프터눈 티 패키지", adult: "¥14,000~¥14,700", junior: "¥12,900~¥13,400", child: "¥11,400~¥11,800", from: "2026년 7월 1일 이후 입장분, 2027년 1월 11일 방문분까지 판매" },
  { ticket: "이브닝 하이 티 패키지", adult: "¥16,500~¥16,800", junior: "¥15,300~¥15,500", child: "¥13,700~¥13,900", from: "요금표, 2027년 1월 10일 방문분까지 판매" },
  { ticket: "가이드 투어 베이직 / 어드밴스", adult: "¥10,800 / ¥14,800", junior: "¥9,600 / ¥13,600", child: "¥9,400 / ¥12,000", from: "요금표" },
  { ticket: "단체(20명 이상)", adult: "¥6,000", junior: "¥5,000", child: "¥3,600", from: "2026년 7월 개정에서 변경 없음" },
  { ticket: "네리마구 주민(13:00 이후 투어)", adult: "¥5,000", junior: "¥4,150", child: "¥3,000", from: "요금표" },
  { ticket: "일반 입장권의 종전 요금", adult: "¥7,000", junior: "¥5,800", child: "¥4,200", from: "2025년 4월 1일~2026년 6월 30일(단일 가격)" },
];

const accessRows = [
  { from: "신주쿠역", route: "도에이 오에도선으로 도시마엔역까지 환승 없이", time: "20분", pass: "가능. 도에이 지하철 노선" },
  { from: "이케부쿠로(세이부 이케부쿠로역)", route: "세이부 이케부쿠로선으로 도시마엔역까지 환승 없이", time: "17분", pass: "불가. 세이부 사철 노선" },
  { from: "도쿄역", route: "직통 노선이 없으므로 신주쿠나 이케부쿠로로 간 뒤 위의 두 경로 중 하나를 이용", time: "공식 안내 없음", pass: "오에도선 구간만 가능" },
  { from: "하네다 공항", route: "공항 리무진 버스(하네다 ⇔ 히카리가오카/네리마 노선)로 \"WARNER BROS. STUDIO TOUR TOKYO\" 정류장까지, 2026년 3월 1일부터", time: "위치 안내 페이지에 없음", pass: "불가" },
  { from: "도시마엔역", route: "입구까지 도보", time: "2분", pass: "—" },
];

const buyRows = [
  { item: "성인(18세 이상) / 청소년(12~17세) / 어린이(4~11세)", value: "¥6,600 / ¥5,500 / ¥4,000부터. 날짜에 따라 달라지며 결제 화면에 표시됩니다", source: "티켓 페이지" },
  { item: "3세 이하", value: "무료. 무료 유아 티켓을 선택합니다", source: "요금표" },
  { item: "입장권 종류", value: "날짜와 입장 시간 지정. 지정 시간부터 30분 안에 입장해야 합니다", source: "티켓 FAQ" },
  { item: "현재 판매 중", value: "2027년 3월 31일 방문분까지", source: "운영 시간 페이지" },
  { item: "다음 예매 시작", value: "몇 개월 전에 예매가 시작되는지, 몇 시에 시작되는지 정해진 규칙은 공개되지 않았습니다. 새로운 예매 일정은 공식 X, 인스타그램, 페이스북, 틱톡 및 뉴스레터를 통해 안내합니다", source: "운영 시간 페이지, 티켓 페이지" },
  { item: "당일 입장권", value: "현장 매표소에서 매진되지 않은 시간대만 판매합니다. 현금은 현장 매표소에서만 받습니다", source: "티켓 페이지, 티켓 FAQ" },
  { item: "해외에서 예매", value: "영어 공식 사이트에서 Amex, Mastercard, Visa, JCB, UnionPay, Discover, Diners, Apple Pay, Google Pay로 결제할 수 있습니다. 3D 시큐어 인증이 설정되지 않은 카드는 결제가 실패할 수 있습니다. 중국인 방문객을 위한 위챗 미니 프로그램도 있습니다", source: "티켓 페이지, 티켓 FAQ" },
  { item: "그 밖의 공식 판매처", value: "세븐일레븐 멀티 복합기 또는 7ticket 웹사이트(일본어만), 클룩과 GetYourGuide를 포함한 공식 인증 판매처", source: "티켓 FAQ, 공식 인증 판매처 페이지" },
  { item: "방문 당일 입장 방법", value: "스마트폰으로 예약 확인 이메일을 제시하면 되며, 인쇄할 필요는 없습니다", source: "티켓 FAQ" },
];

const packageCompareRows = [
  {
    option: "공식 일반 입장권(wbstudiotour.jp)",
    price: "성인 ¥6,600~¥7,300, 주니어 ¥5,500~¥6,000, 어린이 ¥4,000~¥4,400",
    includes: "스튜디오 투어 전체를 자유롭게 관람, 날짜와 입장 시간 1회 지정",
    sellOut: "원하는 날짜와 시간이 매진될 수 있습니다(공식 안내)",
    url: null as string | null,
  },
  {
    option: "클룩 일반 입장권(공식 인증 판매처)",
    price: "날짜를 고르면 상품 페이지에 원화 등 선택한 통화로 표시",
    includes: "같은 날짜·시간 지정 입장권, 전자 티켓, 한국어로 결제 가능",
    sellOut: "공식 사이트의 예약 캘린더와 같은 시간대",
    url: WB_URL as string | null,
  },
  {
    option: "공식 패키지 티켓",
    price: "성인 ¥10,080~¥10,780(2026년 7월 공지), 요금표에는 ¥9,780부터",
    includes: "입장권 + 디지털 가이드 + 기념 가이드북",
    sellOut: "일반 입장권과 동일한 입장 시간대 적용",
    url: null,
  },
  {
    option: "디지털 가이드 단독",
    price: "기기 1대당 ¥1,480, 모든 입장권에 추가 가능",
    includes: "일본어, 영어, 중국어(간체·번체), 한국어 음성 가이드",
    sellOut: "안내 없음",
    url: null,
  },
  {
    option: "애프터눈 티 / 이브닝 하이 티 패키지",
    price: "성인 ¥14,000부터 / ¥16,500부터",
    includes: "입장권 + 백롯 카페(Backlot Cafe)에서 90분 애프터눈 티 또는 120분 하이 티",
    sellOut: "2027년 1월 11일 / 10일 방문분까지만 판매",
    url: null,
  },
  {
    option: PREMIUM_NAME,
    price: "클룩 상품 페이지에 표시",
    includes: "프리미엄 A 시설로 스튜디오 투어 + 도쿄 서브웨이 티켓 24시간권(도시마엔까지 오에도선)",
    sellOut: "스튜디오 투어 입장 시간은 따로 예약해야 합니다",
    url: PREMIUM_URL as string | null,
  },
  {
    option: "클룩 입장권 + 도쿄 서브웨이 티켓(동일한 계정으로 상품 2개 예약)",
    price: "각 클룩 상품 페이지에 표시",
    includes: "입장권 + 도쿄 메트로와 도에이 지하철 24, 48, 72시간권",
    sellOut: "공식 사이트의 예약 캘린더와 같은 시간대",
    url: SUBWAY_URL as string | null,
  },
  {
    option: "하네다 공항 출발 공항 리무진 버스",
    price: "스튜디오 투어 사이트에 요금 안내 없음",
    includes: "정문 앞 \"WARNER BROS. STUDIO TOUR TOKYO\" 정류장까지 가는 버스(2026년 3월 1일부터), 승차권은 따로 구매",
    sellOut: "버스는 운행 회사에서 예약",
    url: null,
  },
  {
    option: "버스 이동이 포함된 입장권 투어",
    price: "—",
    includes: "2026년 12월 1일 기준 스튜디오 투어와 버스 이동을 묶은 클룩 상품은 찾지 못했습니다",
    sellOut: "—",
    url: null,
  },
];

const packageRows = [
  {
    option: PREMIUM_NAME,
    ticket: "포함. 프리미엄 A 시설로 스튜디오 투어 선택",
    transport: "포함. 프리미엄 B 항목으로 도쿄 서브웨이 티켓 24시간권을 고르면 도시마엔까지 도에이 오에도선을 이용할 수 있습니다",
    hotel: "없음",
    url: PREMIUM_URL,
  },
  {
    option: "스튜디오 투어 입장권 + 도쿄 서브웨이 티켓(예약 2건, 클룩 계정 1개)",
    ticket: "포함. 날짜·시간 지정 입장권",
    transport: "포함. 도쿄 메트로와 도에이 24, 48, 72시간권, 오에도선 포함",
    hotel: "없음",
    url: SUBWAY_URL,
  },
  {
    option: "스튜디오 투어 관련 클룩 투어",
    ticket: "각 상품 페이지에 기재",
    transport: "각 상품 페이지에 기재. 예약 전에 집합 장소를 확인하세요",
    hotel: "없음",
    url: TOURS_URL,
  },
  {
    option: "스튜디오 투어 주변 클룩 호텔",
    ticket: "없음. 입장권은 따로 예매",
    transport: "없음",
    hotel: "객실만",
    url: HOTELS_URL,
  },
  {
    option: "입장권 + 호텔 + 이동을 한 번에 예약",
    ticket: "—",
    transport: "—",
    hotel: "2026년 11월 23일 클룩 검색 결과에 해당 상품 없음",
    url: null,
  },
];

const sellOutRows = [
  { item: "현재 판매 중인 날짜", value: "2027년 3월 31일 방문분까지. 이후 날짜는 공식 X, 인스타그램, 페이스북, 틱톡에서 안내합니다", source: "운영 시간 페이지" },
  { item: "주말, 공휴일, 연말", value: "날짜별 매진 현황은 공개되지 않았습니다. 원하는 날짜와 시간이 매진될 수 있고 가격은 날짜에 따라 달라진다고만 안내합니다", source: "티켓 페이지" },
  { item: "매지컬 윈터(Magical Winter) 시즌", value: "2026년 11월 13일~2027년 1월 11일", source: "Dinner at Hogwarts 페이지" },
  { item: "Dinner at Hogwarts ~Magical Winter~(2026년 12월 2, 3, 10, 11일)", value: "뉴스레터 사전 판매 매진, 현재 판매 중인 입장권 없음. 추가 판매가 있을 수 있음", source: "Magical Winter 디너 페이지" },
  { item: "Dinner at Hogwarts ~A Magical Feast to Share~(2026년 12월 5, 12일)", value: "현재 판매 중인 입장권 없음. 추가 판매가 있을 수 있음", source: "티켓 페이지" },
  { item: "현장 매표소", value: "매진되지 않은 시간대만 판매", source: "티켓 페이지" },
];

const ruleRows = [
  { item: "성인(18세 이상)", value: "¥6,600~¥7,300. 날짜에 따라 다름", source: "2026년 7월 가격 개정" },
  { item: "청소년(12~17세)", value: "¥5,500~¥6,000. 날짜에 따라 다름", source: "2026년 7월 가격 개정" },
  { item: "어린이(4~11세)", value: "¥4,000~¥4,400. 날짜에 따라 다름", source: "2026년 7월 가격 개정" },
  { item: "3세 이하", value: "무료. 무료 유아 티켓을 선택합니다", source: "요금표" },
  { item: "환불", value: "환불 불가, 양도 불가", source: "티켓 FAQ" },
  { item: "날짜·시간 변경", value: "1회당 ¥1,500. 기존에 예약한 입장 시간 전에 비지터 서비스에 연락", source: "티켓 페이지" },
  { item: "입장 가능 시간", value: "예매한 시간부터 30분 안에 입장", source: "티켓 FAQ" },
  { item: "관람 시간", value: "3~4시간(시간 제한 없음)", source: "시설 FAQ" },
  { item: "가장 가까운 역", value: "도시마엔역, 도보 2분", source: "위치 안내 페이지" },
];

const whoFor = [
  {
    title: "일반 입장권만으로도 충분합니다",
    desc: "성인 ¥6,600부터인 일반 입장권으로 투어 전체를 볼 수 있습니다. 대연회장, 다이애건 앨리, 9와 4분의 3번 승강장의 호그와트 특급열차, 마법부 아트리움, 세트와 의상, 소품까지 모두 포함되며, 더 비싼 입장권을 사야만 볼 수 있는 구역은 없습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4l-9 9 2 2 9-9z" />
        <path d="M5 19l2-6 4 4-6 2z" />
      </svg>
    ),
  },
  {
    title: "티 패키지는 식사가 더해질 뿐, 관람 범위는 같습니다",
    desc: "애프터눈 티를 고르면 성인 입장권의 최저 요금이 ¥6,600에서 ¥14,000으로, 이브닝 하이 티는 ¥16,500부터로 올라갑니다. 늘어나는 약 ¥7,400~¥9,900은 식사 비용이며 관람할 수 있는 곳이 늘지는 않습니다. 식사 자체가 목적이라면 고르고, 그렇지 않다면 일반 입장권을 고르세요.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
        <path d="M16 9h2a2 2 0 0 1 0 4h-2" />
        <line x1="3" y1="21" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "현장 구매에 의존하지 말고 날짜와 시간을 지정해 미리 예매하세요",
    desc: "입장권은 날짜와 시간 지정제입니다. 공식 사이트에서는 현장 매표소에서도 입장권을 판매한다고 안내하지만, 원하는 날짜와 시간이 매진될 수 있으므로 사전 예매를 권한다고 분명히 안내합니다. 현장 구매는 예매하지 못했을 때의 대안으로만 생각하세요.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
    ),
  },
];

const sellerRows = [
  {
    where: "공식 사이트(wbstudiotour.jp)",
    lang: "일본어와 영어 사이트, 중국 방문객용 위챗 미니 프로그램",
    change: "환불 불가. 날짜·시간 변경은 1회당 ¥1,500, 기존에 예약한 입장 시간 전에 비지터 서비스를 통해",
  },
  {
    where: "클룩(공식 인증 판매처)",
    lang: "한국어로 결제 가능, 스마트폰 전자 티켓",
    change: "클룩의 자체 약관 적용. 날짜를 고르면 상품 페이지에 표시됩니다",
  },
  {
    where: "GetYourGuide(공식 인증 판매처)",
    lang: "GetYourGuide 계정의 언어로 결제",
    change: "GetYourGuide의 자체 약관 적용. 상품 페이지에서 확인하세요",
  },
  {
    where: "현장 매표소",
    lang: "네리마구에 위치한 스튜디오 투어 입구",
    change: "원하는 날짜와 시간이 매진되지 않은 경우에만",
  },
];

const steps = [
  {
    title: "날짜와 도착 시간을 먼저 정합니다",
    desc: "입장은 시간 지정제이며, 공식 사이트는 원하는 시간대가 매진될 수 있다고 안내합니다. 공식 FAQ는 3~4시간을 잡으라고 권하므로 오후 시간대를 고르면 저녁까지 일정이 이어집니다. 입장권에 적힌 시간부터 30분 안에 입장해야 합니다.",
  },
  {
    title: "방문하는 날짜의 가격을 확인합니다",
    desc: `2026년 7월 1일 이후 입장분부터 공식 사이트는 일반 입장권 가격을 날짜별로 정합니다. 성인(18세 이상) ¥6,600~¥7,300, 청소년(12~17세) ¥5,500~¥6,000, 어린이(4~11세) ¥4,000~¥4,400입니다. 3세 이하는 유아용 무료 입장권을 이용할 수 있습니다. 결제 화면에 표시되는 금액이 그 날짜의 가격입니다. ${CHECKED} 확인.`,
  },
  {
    title: "결제 전에 티 패키지를 정합니다",
    desc: "애프터눈 티와 이브닝 하이 티는 입장권과 함께 구매하며 나중에 추가할 수 없습니다. 성인 가격이 약 2배가 되므로, 현장에 도착한 뒤에는 추가할 수 없으므로 예매할 때 결정하세요.",
  },
  {
    title: "공식 사이트나 공식 인증 판매처에서만 삽니다",
    desc: "공식 사이트에서는 공식 사이트 또는 공식 인증 판매처에서 구매한 입장권만 유효하다고 안내하며, 경매 사이트를 포함한 비공식 제3자에게서 산 입장권으로는 입장할 수 없다고 안내합니다. 클룩과 GetYourGuide는 모두 공식 인증 판매처 목록에 있으며, 클룩은 같은 날짜·시간 지정 입장권을 한국어로 결제할 수 있는 전자 티켓으로 판매합니다.",
  },
  {
    title: "결제 전에 날짜를 확실히 정합니다",
    desc: "입장권은 환불되지 않습니다. 공식 예매의 날짜·시간 변경은 1회당 ¥1,500이며 기존에 예약한 입장 시간 전에 비지터 서비스에 요청해야 합니다. 판매 대리점에서 산 경우에는 상품 페이지에 적힌 해당 판매처의 변경 조건이 적용됩니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "도쿄 해리포터 스튜디오 투어 입장권은 얼마인가요?",
    a: `워너 브라더스 스튜디오 투어 도쿄 일반 입장권은 날짜에 따라 성인(18세 이상) ¥6,600~¥7,300, 청소년(12~17세) ¥5,500~¥6,000, 어린이(4~11세) ¥4,000~¥4,400이며, 3세 이하는 유아용 무료 입장권을 이용할 수 있습니다. 디지털 가이드와 기념 가이드북이 포함된 패키지 티켓은 성인 ¥10,080~¥10,780, 애프터눈 티 패키지는 ¥14,000부터입니다. 공식 가격, ${CHECKED} 확인.`,
  },
  {
    q: "도쿄 해리포터 스튜디오는 어떤 패키지를 사야 하나요?",
    a: "날짜·시간 지정 일반 입장권으로 투어 전체를 볼 수 있으므로 대부분의 방문객에게는 일반 입장권이면 충분합니다. 공식 패키지 티켓은 디지털 가이드(단독 ¥1,480)와 기념 가이드북이 모두 필요할 때만, 티 패키지는 식사가 목적일 때만 고르세요. 그날 지하철을 탄다면 클룩 입장권과 도쿄 서브웨이 티켓을 함께 사면 도시마엔까지 오에도선에 사용할 수 있습니다. 2026년 12월 1일 확인.",
  },
  {
    q: "교통편이 포함된 워너 브라더스 스튜디오 투어 도쿄 패키지가 있나요?",
    a: "클룩의 해브 펀 인 도쿄 프리미엄 패스에서 스튜디오 투어와 도쿄 서브웨이 티켓 24시간권을 고를 수 있으며, 이 티켓으로 신주쿠에서 도시마엔까지 도에이 오에도선(20분)을 이용할 수 있습니다. 스튜디오 투어 입장권과 도쿄 서브웨이 티켓을 클룩 계정 하나에서 상품 2개로 예약할 수도 있습니다. 공식 입장권에는 교통편이 포함되지 않으며, 2026년 12월 1일 기준 입장권과 버스 이동을 묶은 클룩 상품은 찾지 못했습니다.",
  },
  {
    q: "도쿄 해리포터 스튜디오 입장권은 언제 매진되나요?",
    a: "공식 사이트는 어느 날이 먼저 매진되는지 공개하지 않으며, 원하는 날짜와 시간이 매진될 수 있고 가격은 날짜에 따라 달라진다고만 안내합니다. 2026년 12월 1일에는 2027년 3월 31일 방문분까지 판매 중이었고, 티 패키지는 2027년 1월 10~11일 방문분까지만 판매했으며, 2026년 12월 Dinner at Hogwarts 행사 2개는 모두 판매 중인 입장권이 없었습니다. 여행 날짜가 정해지면 바로 예매하세요.",
  },
  {
    q: "도쿄 해리포터 스튜디오 입장권을 현장에서 살 수 있나요?",
    a: "매진되지 않은 시간대만 살 수 있습니다. 공식 사이트는 현장 매표소에서 입장권을 판매하며 현금은 이곳에서만 받지만, 원하는 날짜와 시간이 매진될 수 있으므로 사전 예매를 권합니다. 2026년 12월 1일 확인.",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(warnerBrosStudioTourSameDayPrep[0], LOCALE, {
    label: "신주쿠 주변 호텔",
    ctaLabel: "클룩에서 신주쿠 호텔 보기 →",
    why: "도에이 오에도선이 신주쿠에서 도시마엔까지 환승 없이 20분이므로, 신주쿠에 숙박하면 환승 없이 전철로 스튜디오 투어를 오갈 수 있습니다.",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[1], LOCALE, {
    label: "이케부쿠로 호텔",
    ctaLabel: "클룩에서 이케부쿠로 호텔 보기 →",
    why: "이케부쿠로에서 세이부 이케부쿠로선을 타면 환승 없이 17분 만에 도시마엔에 도착합니다. 공식 안내 기준으로 스튜디오 투어까지 가장 짧은 경로입니다.",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[2], LOCALE, {
    label: "신주쿠 야간 음식 투어: 오모이데요코초, 가부키초, 골든가이",
    ctaLabel: "신주쿠 야간 투어 보기 →",
    why: "오전이나 이른 오후 시간대를 고르면 저녁 시간에 다른 일정을 즐길 수 있고, 도시마엔에서 신주쿠까지 도에이 오에도선으로 바로 돌아올 수 있습니다. 오모이데요코초, 가부키초, 골든가이를 3시간 동안 둘러보는 그룹 도보 투어입니다.",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[3], LOCALE, {
    label: "도쿄 관광버스 1일 투어",
    ctaLabel: "도쿄 1일 투어 보기 →",
    why: "스튜디오 투어 전날이나 다음 날에 맞는 투어로, 고쿄 정원, 아사쿠사, 도쿄 스카이트리를 가이드와 함께 둘러보며 다국어 음성 안내도 이용할 수 있습니다.",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[4], LOCALE, {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    ctaLabel: "지하철 티켓 보기 →",
    why: "신주쿠에서 도시마엔까지는 도에이 지하철 오에도선으로 이동할 수 있으므로, 24, 48, 72시간권으로 왕복할 수 있습니다. 이케부쿠로에서 출발하는 세이부 이케부쿠로선은 사철이라 사용할 수 없습니다.",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[5], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    why: "지정 시간부터 30분 안에 입장해야 하고 클룩에서 구매한 입장권은 스마트폰으로 확인할 수 있는 전자 티켓으로 제공됩니다. 공항에서부터 모바일 데이터를 쓸 수 있으면 바우처와 도시마엔까지의 경로를 바로 확인할 수 있습니다.",
  }),
];

// Same-day cards under the first Klook button (task-jtk-20261206-04).
const SAME_DAY = studioTourSameDay(LOCALE, tripPrep);

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄 해리포터 스튜디오 티켓" }];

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

function OptionCell({ url, children }: { url: string | null; children: ReactNode }) {
  return (
    <td className={styles.tdProvider}>
      {url ? (
        <KlookLink href={url} target="_blank" rel={KLOOK_REL}>
          {children}
        </KlookLink>
      ) : (
        children
      )}
    </td>
  );
}

export default function KoWarnerBrosStudioTourTokyoTicketsPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>
            {TITLE}{" "}
            <span style={{ display: "block", fontSize: "0.55em", fontWeight: 600, marginTop: "0.5rem" }}>
              워너 브라더스 스튜디오 투어 도쿄 예매: 입장권 가격, 공식과 클룩 비교, 매진 정보
            </span>
          </h1>
          <p className={styles.heroSubtitle}>
            워너 브라더스 스튜디오 투어 도쿄 입장권 가격, 공식 입장권과 클룩 비교, 가이드·티·교통 패키지, 매진되는 시기,
            도시마엔역까지 가는 열차를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 가격", "패키지 비교"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Answer first */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            워너 브라더스 스튜디오 투어 도쿄 공식 사이트에서 도쿄 해리포터 스튜디오 입장권은 날짜에 따라 성인(18세 이상){" "}
            <strong>¥6,600~¥7,300</strong>, 청소년(12~17세) ¥5,500~¥6,000, 어린이(4~11세) ¥4,000~¥4,400입니다.
            모든 입장권은 날짜와 입장 시간을 지정해야 하며, 당일 입장권을 구매할 수 있다는 보장은 없습니다. 현장 매표소에서는 잔여 입장권이 있는 시간대의 티켓만 판매하며, 2026년 12월 1일에는 2027년 3월 31일 방문분까지 판매 중이었습니다. 스튜디오는 도시마엔역에서 도보 2분이고,
            신주쿠에서 도에이 오에도선으로 20분, 이케부쿠로에서 세이부 이케부쿠로선으로 17분 걸립니다.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>성인 입장권</p>
                <p className={styles.verdictStatValue}>¥6,600~¥7,300</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어린이 입장권(4~11세)</p>
                <p className={styles.verdictStatValue}>¥4,000~¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>관람 시간</p>
                <p className={styles.verdictStatValue}>3~4시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 가까운 역</p>
                <p className={styles.verdictStatValue}>도시마엔역(2분)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>추천</strong> 공식 사이트나 클룩 같은 공식 인증 판매처에서 날짜와 시간을 지정해 미리 예매하세요. 원하는
              시간대는 매진되고, 입장권은 환불되지 않으며, 날짜 변경은 1회당 ¥1,500입니다. 재판매된 입장권이나 경매를 통해 구매한 입장권은 사용할 수 없습니다. 가격은 {CHECKED}에 확인했습니다.
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              클룩에서 스튜디오 투어 티켓 보기 →
            </KlookLink>
          </div>
        </div>

        <KlookSameDayCards {...SAME_DAY} />

        {/* Package comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패키지</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오는 어떤 패키지를 사야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            날짜와 입장 시간을 지정하는 일반 입장권을 구매하세요. 성인 ¥6,600~¥7,300으로 투어 전체를 볼 수 있고, 더 비싼 패키지는 관람 범위가 넓어지는 것이 아니라 가이드, 가이드북 또는 식사가 추가되는 상품입니다. 버스 이동이 포함된 패키지는 없으므로 신주쿠에서 간다면
            도쿄 서브웨이 티켓을 함께 준비하세요.
          </p>
          <Table head={["패키지", "가격(별도 표기가 없으면 성인)", "포함 내용", "매진 여부"]}>
            <tr>
              <td className={styles.tdProvider}>추천</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>
                  일반 입장권(공식 또는 클룩) + 오에도선에서 사용할 수 있는 도쿄 서브웨이 티켓. 패키지 티켓은 디지털 가이드와 가이드북이 모두
                  필요할 때만 고르세요.
                </strong>
              </td>
            </tr>
            {packageCompareRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.includes}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.sellOut}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: 2026-12-01. 공식 가격과 포함 내용은 wbstudiotour.jp의{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">티켓 페이지</a>,{" "}
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">요금표</a>,{" "}
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">가격 개정 공지</a>,{" "}
            <a href={OFFICIAL.ticketsInfo} target="_blank" rel="noopener">티켓 안내</a>(패키지 티켓 내용),{" "}
            <a href={OFFICIAL.digitalGuide} target="_blank" rel="noopener">디지털 가이드</a>,{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">위치 안내</a> 기준입니다. 클룩 가격은 날짜와 통화에 따라
            달라지며 각 상품 페이지에 표시됩니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 해리포터 스튜디오 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="같은 날, 같은 계정으로 예약"
          heading="스튜디오 투어 날에 함께 예약할 것"
          intro="네리마에서 3~4시간을 보내고도 다른 일정을 즐길 시간이 남으며, 신주쿠와 이케부쿠로는 도시마엔에서 각각 열차 한 번이면 됩니다. 아래 상품은 모두 입장권을 구매한 클룩 계정으로 예약할 수 있습니다."
          items={tripPrep.filter(notInCards(SAME_DAY.cards))}
        />

        {/* How to get tickets */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예매 방법</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오 입장권은 어떻게 예매하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            wbstudiotour.jp에서 날짜와 시간을 지정해 예매하세요. 해외 발급 카드, Apple Pay, Google Pay로 결제할 수 있습니다.
            클룩 같은 공식 인증 판매처에서도 예매할 수 있습니다. 일반 입장권은 성인 ¥6,600부터이며, 현장 매표소는 남은 시간대만
            판매합니다.
          </p>
          <Table head={["항목", "공식 안내(2026년 12월 1일)", "출처"]}>
            <tr>
              <td className={styles.tdProvider}>추천</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>여행 날짜가 정해지면 바로 온라인으로 날짜와 시간을 지정해 예매하세요. 2027년 3월 31일 방문분까지 판매 중입니다.</strong>
              </td>
            </tr>
            {buyRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: 2026-12-01. 출처: wbstudiotour.jp의{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">티켓 페이지</a>,{" "}
            <a href={OFFICIAL.faqTickets} target="_blank" rel="noopener">티켓 FAQ</a>,{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">운영 시간</a>,{" "}
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">요금표</a>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 스튜디오 투어 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Release dates */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예매 시작일</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오 입장권은 언제 예매가 시작되나요?</h2>
          <p className={styles.bodyText}>
            2026년 12월 1일 공식 사이트는 2027년 3월 31일 방문분까지 판매하고 있었습니다. 몇 개월 전에 예매가 시작되는지,
            몇 시에 시작되는지 정해진 규칙은 공개되지 않았으므로, 2027년 3월 이후 날짜는 스튜디오 투어가 공식 X, 인스타그램,
            페이스북, 틱톡 계정과 뉴스레터 구독자에게 안내할 때 예매가 시작됩니다.
          </p>
          <p className={styles.bodyText}>
            특별 행사는 따로 판매합니다. 같은 날 2026년 12월 Dinner at Hogwarts 행사 2개는 모두 남은 입장권이 없었고, 추가 판매가
            있을 수 있다는 공식 안내가 있었습니다. 애프터눈 티 패키지는 2027년 1월 11일 방문분까지, 이브닝 하이 티는 2027년 1월
            10일 방문분까지 판매합니다. 출처: wbstudiotour.jp의{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">운영 시간</a>,{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">티켓 페이지</a>, 최종 확인 2026-12-01.
          </p>
        </section>

        <EsimCtaTop />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오 입장권은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2026년 7월 1일 이후 입장분의 일반 입장권은 날짜에 따라 성인 ¥6,600~¥7,300입니다. 그 전인 2025년 4월 1일부터
            2026년 6월 30일까지는 단일 가격 ¥7,000이었습니다.
          </p>
          <Table head={["입장권", "성인(18세 이상)", "청소년(12~17세)", "어린이(4~11세)", "적용 기간"]}>
            <tr>
              <td className={styles.tdProvider}>추천 구매 방법</td>
              <td colSpan={4} style={{ fontSize: "0.88rem" }}>
                <strong>공식 사이트의 날짜·시간 지정 입장권, 또는 클룩 입장권 + 오에도선에서 사용할 수 있는 도쿄 서브웨이 티켓</strong>. 두 구매처 모두 공식 판매처이며, 입장 날짜와 시간을 지정하는 입장권을 판매합니다.
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.ticket}>
                <td className={styles.tdProvider}>{row.ticket}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.junior}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.from}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {LAST_CHECKED}. 출처: wbstudiotour.jp의{" "}
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">가격 개정 공지</a>(2026년 7월 가격),{" "}
            <a href={OFFICIAL.revision2025} target="_blank" rel="noopener">입장권 가격 개정 안내</a>(2025년 4월 가격),{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">티켓 페이지</a>,{" "}
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">요금표</a>. 요금표 페이지에는 2026년 7월 공지와 티켓
            페이지보다 낮은 일반 입장권 최저 요금(성인 ¥6,300, 주니어 ¥5,200, 어린이 ¥3,800)이 나와 있으며, 결제 화면에 표시되는
            그 날짜의 가격이 적용됩니다. 3세 이하는 무료 유아 티켓이 필요합니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 해리포터 스튜디오 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Rules */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>규정</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오 입장권 규정은 어떻게 되나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            입장권은 날짜와 입장 시간을 지정해야 하며 환불이 불가능합니다. 변경 수수료는 ¥1,500입니다. 아래 내용은 모두 워너 브라더스 스튜디오
            투어 도쿄 공식 사이트에서 {CHECKED}에 확인했습니다.
          </p>
          <Table head={["항목", `공식 규정(${CHECKED} 확인)`, "출처"]}>
            {ruleRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            출처: wbstudiotour.jp의 티켓 페이지, 요금표, 티켓 FAQ, 시설 FAQ, 위치 안내 페이지, 모두 {CHECKED} 확인.
          </p>
        </section>

        {/* Overview */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>워너 브라더스 스튜디오 투어 도쿄는 어떤 곳인가요?</h2>
          <p className={styles.bodyText}>
            워너 브라더스 스튜디오 투어 도쿄 - 메이킹 오브 해리 포터는 네리마구의 옛 도시마엔 유원지 부지에 있는 실내 시설로,
            영화 세트와 의상, 소품을 각자의 관람 속도에 맞춰 자유롭게 둘러볼 수 있습니다. 아시아 최초의 워너 브라더스 스튜디오 투어이며, 방문객 대부분이
            보러 오는 대연회장, 다이애건 앨리, 9와 4분의 3번 승강장의 호그와트 특급열차가 모두 있습니다.
          </p>
          <p className={styles.bodyText}>
            도쿄 스튜디오에는 런던 스튜디오에 없는 구역도 있습니다. 플루 네트워크 벽난로가 있는 마법부 아트리움과 그린 스크린 퀴디치 체험이
            대표적입니다. 테마파크가 아니므로 놀이기구는 없고, 줄을 서기보다 읽고, 보고, 사진을 찍으며 시간을 보냅니다. 미리
            예매해야 하는 몇 안 되는 도쿄 명소 가운데 하나이며,{" "}
            <Link href="/guides/attractions/things-to-do-tokyo">도쿄에서 즐길 거리 가이드(영어)</Link>에서 날짜 지정 입장권이
            필요한 다른 곳을 소개합니다. 놀이기구가 있는 테마파크를 원한다면{" "}
            <Link href="/ko/guides/attractions/tokyo-disney-tickets">도쿄 디즈니랜드·디즈니씨 티켓 가격·예약 방법</Link>
            에서 날짜별 1데이 패스포트 가격(어른 ¥8,900~12,400)과 공식 사이트 예약 방법을 볼 수 있습니다.
          </p>
        </section>

        {/* Sell-out */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>매진 정보</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오 입장권은 언제 매진되나요?</h2>
          <p className={styles.bodyText}>
            공식 사이트는 어느 날이 먼저 매진되는지 밝히지 않으며, 원하는 날짜와 시간이 매진될 수 있다고만 안내합니다. 2026년
            12월 1일 티켓 페이지에서 &quot;현재 판매 중인 입장권 없음&quot; 안내가 있던 것은 12월 Dinner at Hogwarts 행사뿐이었습니다.
            원하는 시간대가 매진되었다면 먼저 같은 날의 다른 입장 시간을 확인하고, 다음으로 공식 인증 판매처를 확인하세요. 클룩은
            같은 날짜·시간 지정 입장권을 판매하며, 프리미엄 패스와 투어 상품은 다음 섹션에서 비교합니다. 현장 매표소는 매진되지
            않은 시간대만 판매하므로 예매 없이 방문하는 것은 차선책일 뿐, 처음부터 현장 구매를 전제로 일정을 짜서는 안 됩니다. 12월 Dinner at Hogwarts 행사는 추가
            판매가 있을 수 있다고 공식 사이트가 안내합니다.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            공식 사이트는 원하는 날짜와 시간이 매진될 수 있다고 안내하지만 어느 날이 먼저 매진되는지는 공개하지 않으므로, 아래
            표에는 공식 사이트에 나온 내용만 적었습니다.
          </p>
          <Table head={["항목", `공식 현황(${CHECKED} 확인)`, "출처"]}>
            <tr>
              <td className={styles.tdProvider}>추천</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>여행 날짜가 정해지면 바로 예매하세요. 2027년 3월 31일 이후 날짜는 아직 예매가 시작되지 않았습니다.</strong>
              </td>
            </tr>
            {sellOutRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {LAST_CHECKED}. 출처: wbstudiotour.jp의{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">운영 시간</a>,{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">티켓 페이지</a>,{" "}
            <a href={OFFICIAL.dinnerWinter} target="_blank" rel="noopener">Dinner at Hogwarts ~Magical Winter~</a>,{" "}
            <a href={OFFICIAL.dinnerShare} target="_blank" rel="noopener">Dinner at Hogwarts ~A Magical Feast to Share~</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            아이와 함께 여행하나요?{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids">아이와 함께하는 도쿄 일정(영어)</Link>에서 디즈니, 레고랜드
            디스커버리 센터, 산리오 퓨로랜드 등 날짜 지정이 필요한 다른 가족 여행 명소의 입장권을 정리했으니, 이 일정에 맞춰 스튜디오
            투어 날짜를 고르세요.
          </p>
        </section>

        {/* Transport and hotel packages */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패키지</span>
          <h2 className={styles.sectionTitle}>교통편이 포함된 워너 브라더스 스튜디오 투어 도쿄 패키지가 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            공식 입장권에는 교통편이 포함되지 않습니다. 클룩의 해브 펀 인 도쿄 프리미엄 패스는 스튜디오 투어와 도쿄 서브웨이
            티켓 24시간권을 함께 고를 수 있는 상품입니다. 그 밖에는 입장권과 지하철 패스를 한 계정에서 상품 2개로 예약하세요.
            스튜디오 주변 호텔 상품에는 숙박만 포함됩니다. 하네다 공항에서는 공항 리무진 버스가 스튜디오 입구에 정차하며(2026년 3월
            1일부터) 따로 예약해야 합니다. 2026년 12월 1일 기준 입장권과 버스 이동을 묶은 클룩 상품은 찾지 못했습니다.
          </p>
          <Table head={["클룩 상품", "스튜디오 투어 입장권", "교통", "호텔"]}>
            <tr>
              <td className={styles.tdProvider}>추천</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>
                  입장권과 교통편을 한 번에 결제하려면 해브 펀 인 도쿄 프리미엄 패스, 스튜디오 투어 방문이 주목적이라면 입장권과 도쿄 서브웨이 티켓을 각각 구매하는 것이 좋습니다.
                </strong>
              </td>
            </tr>
            {packageRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.transport}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: 2026-11-23. 각 클룩 상품은 이날 klook.com에서 판매 중인 것을 확인했습니다. 가격은 날짜와 통화에 따라
            달라지므로 적지 않았으며, 상품 페이지에서 확인하세요. 오에도선이 도에이 지하철 노선이며 신주쿠에서 도시마엔까지 20분이라는
            내용은 wbstudiotour.jp의 공식{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">위치 안내 페이지</a> 기준입니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={TOURS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 스튜디오 투어 관련 투어 비교하기 →
            </KlookLink>
            <KlookLink href={PREMIUM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 프리미엄 패스 보기 →
            </KlookLink>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              스튜디오 투어 주변 호텔 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Dinner at Hogwarts */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>특별 행사</span>
          <h2 className={styles.sectionTitle}>Dinner at Hogwarts는 무엇인가요?</h2>
          <p className={styles.bodyText}>
            Dinner at Hogwarts는 정해진 날짜에만 대연회장에서 열리는 디너로, 스튜디오 투어 입장이 포함된 별도 입장권으로 판매합니다.
            2026년 12월에는 2개 행사가 열리며, {CHECKED} 공식 사이트에는 두 행사 모두 현재 판매 중인 입장권이 없고 추가 판매가 있을
            수 있다고 나와 있었습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>~Magical Winter~</strong>(2026년 12월 2, 3, 10, 11일)는 1인 ¥58,000, 18세 이상만 참가할 수 있습니다. 코스 요리와 맥주, 와인, 무알코올 음료 무제한 제공, 그리핀도르 기숙사 휴게실에서 제공되는 음료, 폐관 후 스튜디오 투어가 포함되며, 16:45에 접수를 시작하며 22:00에 종료됩니다. <strong>~A Magical Feast to Share~</strong>(2026년 12월 5, 12일)는 가족용으로, 20세 이상 ¥29,000,
            초등학생부터 19세까지 ¥15,000입니다. 3~4명 단위로 예약하는 나눠 먹는 형식의 디너이며 17:30~20:00, 폐관 후 투어는
            없습니다. 두 행사 모두 2026년 11월 13일부터 2027년 1월 11일까지인 매지컬 윈터 시즌에 열립니다.
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>입장권 선택</span>
          <h2 className={styles.sectionTitle}>일반 입장권과 티 패키지 중 무엇이 더 나을까요?</h2>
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

        {/* Steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별</span>
          <h2 className={styles.sectionTitle}>예매는 어떤 순서로 하나요?</h2>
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
          <p className={styles.bodyText} style={muted}>
            2026-12-01에 확인한 공식 사이트는 2027년 3월 31일 방문분까지 판매하며, 이후 날짜의 예매 시작일과 어느 날이 먼저
            매진되는지는 공개하지 않고 원하는 날짜와 시간이 매진될 수 있다고만 안내합니다. 방문 날짜가 정해지면 바로 예약 캘린더를 확인하세요.
          </p>
        </section>

        {/* Cancel / change */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>변경</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오 입장권은 취소하거나 변경할 수 있나요?</h2>
          <p className={styles.bodyText}>
            취소하고 환불받을 수는 없습니다. 공식 사이트에 입장권은 환불 불가, 양도 불가라고 나와 있습니다. 기존에 예약한 입장 시간 전에
            비지터 서비스에 연락하면 1회당 ¥1,500으로 날짜나 시간을 바꿀 수 있습니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            공식 인증 판매처에서 산 입장권은 상품 페이지에 적힌 해당 판매처의 변경 조건을 따르므로, 결제 전에 방문 날짜의 조건을
            확인하세요.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 스튜디오 투어 티켓 보기 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygWarnerBrosStudioTourTokyo} />
          </div>
        </section>

        {/* Authorised sellers */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>구매처</span>
          <h2 className={styles.sectionTitle}>클룩은 스튜디오 투어 도쿄의 공식 판매처인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            네. 클룩은 GetYourGuide와 함께 wbstudiotour.jp의 공식 인증 판매처 목록에 있습니다({CHECKED} 확인). 공식 사이트는 직접
            또는 공식 인증 판매처에서 산 입장권만 유효하며, 온라인 경매 사이트 등 비공식 판매처에서 구매한 입장권으로는 입장할 수
            없다고 안내합니다.
          </p>
          <Table head={["구매처", "언어와 입장권", "환불과 변경"]}>
            {sellerRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lang}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            공식 규정과 판매 대리점 목록은 wbstudiotour.jp에서 {CHECKED}에 확인했습니다. 판매 대리점 가격은 날짜와 통화에 따라
            달라지므로 적지 않았으며, 방문 날짜를 골라 상품 페이지에서 확인하세요.
          </p>
        </section>

        {/* Time needed */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>관람 시간</span>
          <h2 className={styles.sectionTitle}>도쿄 해리포터 스튜디오는 몇 시간이 필요한가요?</h2>
          <p className={styles.bodyText}>
            공식 FAQ는 3~4시간을 권하며, 입장한 뒤에는 시간 제한이 없습니다. 입장권에 적힌 시간부터 30분 안에 입장해야 하며,
            늦게 도착하면 당일 상황에 따라 직원이 다음 입장 가능 시간을 안내합니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            따라서 하루 종일 일정을 잡을 필요 없이 반나절 정도면 충분합니다.{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">도쿄 5일 일정(영어)</Link>에서는 비 오는 날의 시내 관광 대신
            넣을 수 있고, 더 짧은 여행이라면{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary">도쿄 3일 일정(영어)</Link>의 오전이나 오후 중 한때를 스튜디오 투어에 할애하세요.
          </p>
        </section>

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>방문 당일</span>
          <h2 className={styles.sectionTitle}>입장권을 현장에서 살 수 있나요?</h2>
          <p className={styles.bodyText}>
            매진되지 않은 시간대만 살 수 있습니다. 공식 사이트는 현장 매표소에서도 입장권을 판매한다고 안내하지만, 원하는 날짜와
            시간이 매진될 수 있으므로 사전 예매를 권합니다. 예매하지 않고 가면 그날 남은 시간대가 있을 때만 입장할 수 있습니다.{" "}
            {CHECKED} 확인.
          </p>
        </section>

        {/* What to bring */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>짐과 유모차</span>
          <h2 className={styles.sectionTitle}>물품 보관함을 이용할 수 있나요? 유모차 반입도 가능한가요?</h2>
          <p className={styles.bodyText}>
            건물 안과 밖에 모두 유료 코인 로커가 있으며, 공식 FAQ는 큰 여행 가방을 실외 로커에 넣어 달라고 안내합니다. 유모차는
            가져갈 수 있고, 인포메이션 데스크에서 수량 한정으로 무료 대여도 합니다. 웨건형 유모차 등 일반 유모차와 형태가 다른 유모차는 반입할
            수 없습니다. 스마트폰과 휴대용 카메라로 대부분의 구역에서 사진과 동영상을 찍을 수 있지만, 프리쇼 상영관과 그린 스크린
            구역에서는 촬영할 수 없습니다. {CHECKED} 확인.
          </p>
        </section>

        {/* Access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>도시마엔역까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            신주쿠에서 도에이 오에도선을 타면 환승 없이 도시마엔역까지 20분이며, 역에서 스튜디오 투어 입구까지 도보 2분입니다.
            이케부쿠로에서는 세이부 이케부쿠로선으로 17분 걸립니다. 주소는 도쿄도 네리마구 가스가초 1-1-7(우편번호 179-0074)로,
            야마노테선 안쪽 지역에서 꽤 떨어진 도쿄 북서부에 있습니다.
          </p>
          <Table head={["출발지", "경로", "소요 시간(공식)", "도쿄 서브웨이 티켓 사용"]}>
            <tr>
              <td className={styles.tdProvider}>추천 경로</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>신주쿠에서 도에이 오에도선. 환승 없이 20분이며 도쿄 서브웨이 티켓을 사용할 수 있습니다.</strong>
              </td>
            </tr>
            {accessRows.map((row) => (
              <tr key={row.from}>
                <td className={styles.tdProvider}>{row.from}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.pass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {LAST_CHECKED}. 소요 시간, 리무진 버스 정류장, 주소는 wbstudiotour.jp의 공식{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">위치 안내 페이지</a> 기준이며, 공식 사이트에는 도쿄역과
            하네다 공항에서의 소요 시간이 없습니다. 편도 운임은 별도로 기재하지 않았습니다. 발매기와 각 운행 회사의 경로 검색에서 사용하는
            카드에 맞는 운임을 확인할 수 있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            신주쿠 경로는 지하철 노선인 도에이 오에도선이므로{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket">도쿄 서브웨이 티켓</Link>을 가지고 있다면 사용할 수 있습니다.
            세이부 이케부쿠로선은 사철이라 사용할 수 없습니다. 어느 회사가 어느 노선을 운행하는지는{" "}
            <Link href="/guides/transport/tokyo-transportation">도쿄 교통 가이드(영어)</Link>에서 설명합니다. 오에도선 역 주변 호텔에 숙박하면 열차 한 번으로 갈 수 있으며,{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo">도쿄 숙박 지역 가이드(영어)</Link>에서 신주쿠를 포함한 주요
            숙박 지역을 비교했습니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <Related
          items={[
            { href: "/ko/guides/attractions/sanrio-puroland-tickets", title: "산리오 퓨로랜드 입장권 2026: 가격, 우선 입장, 온라인과 현장" },
            { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000" },
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법" },
            { href: "/ko/guides/attractions/teamlab-planets-tickets", title: "팀랩 플래닛 예약 2026: 티켓 가격, 운영 시간, 가는 법" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "도쿄 출발 후지산 1일 투어(2026): 어떤 투어를 고를까(영어)" },
            { href: "/ko", title: "일본 여행 준비 가이드 한국어판 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>시간 지정 입장이므로 시간대를 먼저 고르세요</h2>
            <p className={styles.ctaBannerDesc}>
              원하는 날짜와 시간이 매진되므로 공식 사이트는 사전 예매를 권합니다. 클룩은 같은 날짜·시간 지정 입장권을 한국어
              결제와 전자 티켓으로 판매합니다.
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              클룩에서 스튜디오 투어 티켓 보기 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
