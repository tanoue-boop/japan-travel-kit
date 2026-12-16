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
import {
  fujiDayTour,
  naritaBusSubwayCombo,
  shinjukuNightFoodWalkingTour,
  subwayCityViewCombo,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  tokyoSubwayTicketSameDayPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/attractions/tokyo-subway-ticket, as of 2026-12-02 (task
// jtk-20261202-TR02). Same sections, tables, FAQ and Klook CTAs as the English page, in the same
// order. Every price, fare, date and source is the English page's (tokyometro.jp travel / 1day /
// regular / age pages, the 30 January 2026 price notice, the sales-location PDF, JR East's
// TOKYO Wide Pass page); nothing added and no first-hand claims.
// Title term: 도쿄 서브웨이 티켓 — Tokyo Metro's own Korean page (tokyometro.jp/kr/ticket/travel),
// trvlogue.com/ko, yanolja and fun-japan.jp/ko write the pass this way; "도쿄 지하철 패스" sits in
// the description and the H1 subtitle.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tokyo-subway-ticket";
const TITLE = "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~";
const DESC =
  "도쿄 서브웨이 티켓은 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000입니다. 몇 회부터 이득인지, 구매처, JR 불가를 정리했습니다.";

const CHECKED = dateLabel("2026-12-09", LOCALE);
const LAST_CHECKED = "2026-12-09";
const PRICE_CHANGE = dateLabel("2026-03-14", LOCALE);
const OFFICIAL = "https://www.tokyometro.jp/en/ticket/travel/index.html";
const OFFICIAL_1DAY = "https://www.tokyometro.jp/en/ticket/1day/index.html";
const OFFICIAL_FARES = "https://www.tokyometro.jp/en/ticket/regular/index.html";
const PRICE_NOTICE = "https://www.tokyometro.jp/news/images_h/metroNews260130_g05.pdf";
const SALES_LIST = "https://www.tokyometro.jp/ticket/value/travel/pdf/info_ticket_en.pdf";
const JR_WIDE = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";

const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const h3Style = { fontSize: "1.1rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.75rem", marginBottom: "0.5rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { pass: "24시간권", adult: "¥1,000", child: "¥500", perDay: "1일 ¥1,000", before: "¥800" },
  { pass: "48시간권", adult: "¥1,500", child: "¥750", perDay: "1일 ¥750", before: "¥1,200" },
  { pass: "72시간권", adult: "¥2,000", child: "¥1,000", perDay: "1일 ¥667", before: "¥1,500" },
];

const perDayRows = [
  { rides: "2회", short: "¥356", mid: "¥418", long: "¥504", verdict: "탈 때마다 결제" },
  { rides: "3회", short: "¥534", mid: "¥627", long: "¥756", verdict: "12km 이상 구간일 때만 72시간권이 더 저렴(¥756 대 ¥667)" },
  { rides: "4회", short: "¥712", mid: "¥836", long: "¥1,008", verdict: "72시간권이 더 저렴. 24시간권은 12km 이상 구간일 때만 더 저렴" },
  { rides: "5회", short: "¥890", mid: "¥1,045", long: "¥1,260", verdict: "72시간권이 더 저렴. 24시간권은 7~11km 구간부터 더 저렴" },
  { rides: "6회", short: "¥1,068", mid: "¥1,254", long: "¥1,512", verdict: "두 티켓 모두 개별 결제보다 저렴" },
];

const tripLengthRows = [
  { days: "2일", pass: "48시간권(¥1,500)", why: "지하철을 타는 이틀을 48시간 안에 소화할 수 있습니다", href: "/guides/attractions/tokyo-2-day-itinerary", label: "도쿄 2일 일정(영어)" },
  { days: "3일", pass: "72시간권(¥2,000)", why: "하루 평균 약 ¥667. 시내 관광 3일에 기본으로 추천", href: "/guides/attractions/tokyo-3-day-itinerary", label: "도쿄 3일 일정(영어)" },
  { days: "4일", pass: "72시간권(¥2,000)", why: "1일째에 시작하면 4일째 같은 시각까지 유효", href: "/guides/attractions/tokyo-4-day-itinerary", label: "도쿄 4일 일정(영어)" },
  { days: "5일", pass: "72시간권 + IC 카드", why: "시내 관광 3일은 패스, 근교 당일치기 날은 IC 카드", href: "/guides/attractions/tokyo-5-day-itinerary", label: "도쿄 5일 일정(영어)" },
  { days: "7일", pass: "지하철을 많이 타는 날에 24시간권 + IC 카드", why: "당일치기 날이 시내 관광 날 사이에 끼어 있고, 72시간권은 그동안에도 유효시간이 계속 흐릅니다", href: "/guides/attractions/tokyo-7-day-itinerary", label: "도쿄 7일 일정(영어)" },
];

const salesRows = [
  { where: "나리타 공항", detail: "제1터미널 1층 도착 로비, 제2터미널 1층 도착 로비(A·B 구역)" },
  { where: "하네다 공항", detail: "제3터미널 2층: 게이큐 투어리스트 인포메이션 센터, 도쿄 투어리스트 인포메이션 센터(하네다 공항)" },
  { where: "도쿄 메트로 역", detail: "우에노, 긴자, 신주쿠, 도쿄, 오모테산도, 이케부쿠로, 이이다바시, 다카다노바바, 오테마치 등의 정기권 발매소와 관광 안내소" },
  { where: "빅카메라 / 소프맵", detail: "빅카메라 12개 매장(이케부쿠로, 유라쿠초, 신주쿠, 시부야, AKIBA, 스카이트리 타운 등)과 아키하바라의 소프맵 3개 매장" },
  { where: "호텔과 관광 안내소", detail: "목록에 있는 도쿄 시내 호텔과 신주쿠, 시부야, 아사쿠사, 긴자, 이케부쿠로의 관광 안내소" },
  { where: "온라인", detail: "도쿄 메트로 공식 페이지(일반 티켓 또는 QR 코드형 승차권) 또는 클룩" },
];

const compareRows = [
  {
    name: "도쿄 서브웨이 티켓",
    price: "¥1,000 / ¥1,500 / ¥2,000(24 / 48 / 72시간)",
    lines: "도쿄 메트로 9개 노선 + 도에이 지하철 4개 노선 전체",
    validity: "처음 사용한 시점부터 24, 48, 72시간",
    who: "해외에서 온 여행자, 도쿄와 인근 7개 현 이외 지역에 사는 일본 거주자",
    where: "나리타·하네다 공항 판매 카운터, 도쿄 메트로 역, 빅카메라, 온라인(공식 또는 클룩)",
  },
  {
    name: "도쿄 메트로 24시간권",
    price: "¥700(어린이 ¥350)",
    lines: "도쿄 메트로만. 오에도선, 아사쿠사선, 미타선, 신주쿠선은 불가",
    validity: "처음 사용한 시점부터 24시간",
    who: "누구나",
    where: "도쿄 메트로 전 역의 발매기(당일), 온라인 스토어(사전 구매)",
  },
  {
    name: "도쿄 메트로·도에이 지하철 공통 1일 승차권",
    price: "¥1,100(어린이 ¥550)",
    lines: "도쿄 메트로와 도에이 지하철 전 노선",
    validity: "하루(당일권은 구매한 날)",
    who: "누구나",
    where: "도쿄 메트로와 도에이 지하철 역의 발매기",
  },
  {
    name: "Suica / PASMO, 탈 때마다 결제",
    price: "도쿄 메트로 1회 ¥178~¥324(성인 IC)",
    lines: "도쿄 메트로, 도에이, JR(야마노테선), 버스",
    validity: "이용 기간 제한 없음. 탈 때마다 요금 결제",
    who: "누구나",
    where: "IC 카드 가이드 참고",
  },
  {
    name: "JR 도쿄 와이드 패스",
    price: "¥16,000(어린이 ¥8,000)",
    lines: "JR 동일본 노선(야마노테선 포함)과 지정된 제휴 노선. 도쿄 메트로와 도에이는 불가",
    validity: "연속 3일",
    who: "JR 동일본 패스 페이지의 조건에 따름",
    where: "JR 동일본 또는 클룩",
  },
];

const breakEvenRows = [
  { pass: "24시간권(¥1,000)", short: "6회", mid: "5회", perDay: "24시간 안에 5~6회" },
  { pass: "48시간권(¥1,500)", short: "9회", mid: "8회", perDay: "하루 약 4~5회" },
  { pass: "72시간권(¥2,000)", short: "12회", mid: "10회", perDay: "하루 약 3~4회" },
];

const fareRows = [
  { band: "1~6km", ic: "¥178", paper: "¥180", child: "¥89" },
  { band: "7~11km", ic: "¥209", paper: "¥210", child: "¥104" },
  { band: "12~19km", ic: "¥252", paper: "¥260", child: "¥126" },
  { band: "20~27km", ic: "¥293", paper: "¥300", child: "¥146" },
  { band: "28~40km", ic: "¥324", paper: "¥330", child: "¥162" },
];

const ageRows = [
  { band: "성인", ages: "12세 이상", fare: "성인 요금" },
  { band: "초등학생(어린이)", ages: "6~11세", fare: "어린이 요금(반값)" },
  { band: "유아", ages: "1~6세, 초등학교 입학 전", fare: "성인 또는 어린이 1명당 유아 2명까지 무료. 세 번째 유아부터 어린이 요금" },
  { band: "영아", ages: "1세 미만", fare: "무료" },
];

const whoFor = [
  {
    title: "72시간권을 추천하는 경우",
    desc: "도쿄 중심부에서 지하철을 많이 타는 날이 3일 있다면 72시간권을 사세요. ¥2,000이면 하루 약 ¥667이고, 도쿄 메트로의 짧은 구간을 4회만 타도 이 금액을 넘습니다. 이동이 아주 많은 날이 아니라 일반적인 관광 일정에서도 본전을 뽑을 수 있는 티켓입니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "사지 않아도 될 때",
    desc: "일정이 JR 야마노테선을 따라 짜여 있다면 사지 않아도 됩니다. 이 패스는 도쿄 메트로와 도에이 지하철에만 적용되고 JR은 포함되지 않습니다. 시부야, 신주쿠, 시나가와, 우에노는 모두 야마노테선 역입니다. 탈 때마다 결제하는 IC 카드라면 계산 없이 두 노선망을 모두 이용할 수 있습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 8l8 8M16 8l-8 8" />
      </svg>
    ),
  },
  {
    title: "24시간권은 승차 횟수에 따라 판단하세요",
    desc: "¥1,000짜리 24시간권은 24시간 안에 7~11km 구간을 5회, 가장 짧은 구간이라면 6회 이상 타야 더 저렴합니다. 일부러 도쿄 시내를 가로질러 다니지 않는 한 하루에 채우기에는 많은 승차 횟수입니다. 이 티켓을 사기 전에 경로를 확인하세요.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "날짜가 아니라 지하철 승차 횟수를 세세요",
    desc: "이용 기간은 날짜가 아니라 처음 사용한 시점부터의 시간으로 계산합니다. 15:00에 처음 개찰구를 통과한 24시간권은 다음 날 15:00까지 유효하므로, 오후에 도착한 날부터 다음 날 오전까지 24시간권 하나로 쓸 수 있습니다. 그 안에서 도쿄 메트로와 도에이를 몇 번 타는지 세어 보세요. 1회 ¥178~¥324이므로 5~6회부터 ¥1,000 티켓이 더 저렴합니다.",
  },
  {
    title: "이동 경로에 지하철 노선이 포함되는지 확인하세요",
    desc: "이 패스로는 야마노테선을 포함한 JR과 사철을 탈 수 없습니다. 아사쿠사, 오시아게, 긴자, 롯폰기, 오모테산도, 쓰키지는 모두 지하철역입니다. 시부야, 신주쿠, 우에노, 아키하바라도 지하철로 갈 수 있지만, 야마노테선 역이기도 해서 결국 JR을 타게 될 수도 있습니다.",
  },
  {
    title: "출발 전에 온라인으로 사세요",
    desc: "도쿄 메트로 공식 페이지에서 일반 티켓이나 스마트폰으로 받는 QR 코드형 승차권을 온라인으로 살 수 있습니다. 클룩에서도 한국어 페이지에서 같은 패스를 결제할 수 있으며, 선택한 날짜의 상품 페이지에 QR 코드로 타는지, 티켓을 받아야 하는지, 어디서 받는지가 나와 있습니다.",
  },
  {
    title: "IC 카드도 함께 준비하세요",
    desc: "패스가 있어도 JR, 버스, 편의점 결제에는 Suica나 PASMO가 필요합니다. 도쿄에서 지하철 패스만으로 다니는 사람은 없으며, 지하철 패스와 IC 카드를 함께 갖고 다니는 것이 일반적입니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026년 도쿄 서브웨이 티켓은 얼마인가요?",
    a: `성인은 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000이고, 6~11세 어린이는 ¥500, ¥750, ¥1,000입니다. 도쿄 메트로와 도에이 지하철이 2026년 3월 14일에 기존 ¥800, ¥1,200, ¥1,500에서 현재 가격으로 인상했으므로, ¥800으로 안내하는 가이드에는 이전 가격 정보가 실려 있습니다. ${CHECKED} tokyometro.jp에서 확인했습니다.`,
  },
  {
    q: "도쿄 서브웨이 티켓 72시간권은 언제부터 계산되나요?",
    a: `구매 시점이나 자정이 아니라 처음 개찰구를 통과한 시점부터입니다. 도쿄 메트로는 첫 개찰구 통과부터 72시간을 계산하므로, 월요일 14:00에 처음 사용한 티켓은 목요일 14:00까지 유효합니다. 24시간권과 48시간권도 같습니다. 예외는 smartEX와 엑스프레스 예약 이용자에게만 판매하는 PASMO 등록형 IC 승차권으로, 구매 시점부터 계산합니다. ${CHECKED} tokyometro.jp에서 확인했습니다.`,
  },
  {
    q: "도쿄 서브웨이 티켓 어린이 요금은 얼마인가요?",
    a: `성인 요금의 절반입니다. 6~11세(12세라도 초등학생이면 어린이)는 24시간 ¥500, 48시간 ¥750, 72시간 ¥1,000입니다. 초등학교 입학 전 1~6세 유아는 요금을 내는 승객 1명당 2명까지 무료이고, 1세 미만은 무료입니다. ${CHECKED} tokyometro.jp에서 확인했습니다.`,
  },
  {
    q: "도쿄 서브웨이 티켓으로 JR을 탈 수 있나요?",
    a: "아니요. 도쿄 메트로와 도에이 지하철 전 노선에서만 쓸 수 있으므로, JR(야마노테선과 나리타 익스프레스 포함), 사철, 버스는 운임을 따로 내야 합니다. 이런 교통수단은 Suica나 PASMO로 결제하세요. JR로 도쿄 근교 당일치기를 간다면 JR 동일본의 JR 도쿄 와이드 패스가 연속 3일 ¥16,000입니다.",
  },
  {
    q: "나리타 공항이나 하네다 공항에서 도쿄 서브웨이 티켓을 살 수 있나요?",
    a: `네. 도쿄 메트로의 판매처 목록에는 나리타 공항 제1·제2터미널 1층 도착 로비와, 하네다 공항 제3터미널 2층의 게이큐 투어리스트 인포메이션 센터, 도쿄 투어리스트 인포메이션 센터가 있습니다. 일본 현지에서 구매할 때는 여권을 확인합니다. 공항에서 시내로 가는 열차나 버스에는 이 패스를 쓸 수 없으므로 스카이라이너나 리무진 버스와 묶은 상품이 따로 있습니다. ${CHECKED} 확인.`,
  },
];

const moreQuestions = [
  {
    q: "도쿄 지하철 1회 요금은 얼마인가요?",
    a: `도쿄 메트로 성인 1회 요금은 거리에 따라 Suica나 PASMO 같은 IC 카드로 ¥178~¥324, 종이 승차권으로 ¥180~¥330이며, 어린이는 약 반값입니다. 도쿄 중심부의 짧은 이동에는 대부분 첫 두 구간인 ¥178이나 ¥209가 적용됩니다. 도에이 지하철은 요금을 따로 정합니다. 도쿄 메트로 운임표 기준, ${CHECKED} 확인.`,
  },
  {
    q: "실물 티켓과 QR 코드형 승차권 중 무엇을 사야 하나요?",
    a: "도쿄 메트로 공식 사이트에서 두 가지를 모두 판매합니다. 일반 도쿄 서브웨이 티켓과, 여러 장을 사면 여러 대의 스마트폰에 나눠 보낼 수 있는 QR 코드형 승차권입니다. 2026년 3월 25일부터 QR 코드형 승차권으로 도쿄 메트로와 도에이 지하철 개찰구를 바로 통과할 수 있어, 구매부터 승차까지 스마트폰 하나로 끝납니다. 두 승차권은 이용 기간과 가격이 같습니다.",
  },
  {
    q: "도쿄 서브웨이 티켓으로 도쿄 스카이트리에 갈 수 있나요?",
    a: "네. 스카이트리는 도쿄 메트로 한조몬선과 도에이 아사쿠사선이 다니는 오시아게역 바로 위에 있으므로 패스로 갈 수 있습니다. 아사쿠사역은 같은 아사쿠사선으로 두 정거장 거리라, 패스 이용일에 센소지와 스카이트리를 함께 둘러보기 좋습니다.",
  },
  {
    q: "더 저렴한 도쿄 지하철 패스가 있나요?",
    a: `도쿄 메트로 24시간권은 성인 ¥700(어린이 ¥350)으로 더 저렴하지만, 도쿄 메트로 9개 노선에만 유효하고 도에이 4개 노선은 탈 수 없습니다. 오에도선, 아사쿠사선, 신주쿠선은 도에이 지하철 노선입니다. 도쿄 메트로·도에이 지하철 공통 1일 승차권은 ¥1,100(2026년 3월 14일 이전 ¥900)이고 24시간이 아니라 하루 단위이므로, 구매 자격이 있다면 ¥1,000인 도쿄 서브웨이 티켓이 더 낫습니다. tokyometro.jp 가격, ${CHECKED} 확인.`,
  },
  {
    q: "도쿄 서브웨이 티켓으로 도에이 오에도선과 아사쿠사선을 탈 수 있나요?",
    a: "네. 공식 페이지에 도쿄 메트로와 도에이 지하철 전 노선에 유효하다고 나와 있으며, 오에도선, 아사쿠사선, 미타선, 신주쿠선이 도에이의 4개 노선입니다. 도쿄 메트로 노선망에서만 쓸 수 있는 도쿄 메트로 24시간권과 가장 크게 다른 점입니다.",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(tokyoSubwayTicketSameDayPrep[0], LOCALE, {
    label: "도쿄 관광버스 1일 투어",
    ctaLabel: "도쿄 1일 투어 보기 →",
    why: "고쿄 정원, 아사쿠사, 스카이트리를 가이드와 함께 둘러보는 투어라 지하철 환승 경로를 직접 짜고 싶지 않은 날에 적합합니다. 날짜별로 판매하므로 패스 사용을 시작하기 전에 원하는 날짜의 예약 가능 여부를 확인하세요.",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[1], LOCALE, {
    label: "게이세이 스카이라이너 티켓",
    ctaLabel: "스카이라이너 티켓 보기 →",
    why: "공항에서 시내로 가는 열차는 패스로 탈 수 없습니다. 스카이라이너는 나리타에서 우에노까지 운행하고, 우에노에서 긴자선이나 히비야선을 타면서 패스 사용을 시작할 수 있습니다.",
  }),
  withKlookLocale(tokyoSubwayTicketSameDayPrep[2], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    why: "QR 코드형 도쿄 서브웨이 티켓은 스마트폰으로 이용하므로, 호텔에 도착하기 전, 공항 도착 로비에서부터 모바일 데이터가 필요합니다.",
  }),
];

const sameTripTours = [
  withKlookLocale(fujiDayTour, LOCALE, {
    title: "도쿄 출발 후지산 1일 투어",
    desc: "후지산 5합목, 가와구치코, 오시노 핫카이를 버스로 둘러보고 그날 저녁 도쿄로 돌아오는 1일 투어",
  }),
  withKlookLocale(shinjukuNightFoodWalkingTour, LOCALE, {
    title: "신주쿠 야간 먹거리 투어: 오모이데요코초, 가부키초, 골든가이",
    desc: "해가 진 뒤 오모이데요코초, 가부키초, 골든가이를 3시간 동안 걸어서 둘러보는 그룹 투어. 현지 음식점 3곳에서 음식을 맛보고 골든가이 이자카야에서 한잔합니다",
  }),
];

const bundleTours = [
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "도쿄 서브웨이 24시간권 + TOKYO CITY VIEW 입장권",
    desc: "24시간 지하철 패스와 롯폰기 힐스 전망대 입장권 세트",
  }),
  withKlookLocale(naritaBusSubwayCombo, LOCALE, {
    title: "나리타 공항 버스 + 하코네 프리패스 또는 도쿄 서브웨이 24시간권",
    desc: "공항 리무진 버스 이용권과 지하철 패스 또는 하코네 프리패스를 묶은 세트",
  }),
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "도쿄 관광버스 1일 투어",
    desc: "고쿄 정원, 아사쿠사, 도쿄 스카이트리를 다국어 음성 안내와 함께 둘러보는 가이드 투어",
  }),
];

/** Same three cards as the English page's tokyoSubwayTicketSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...tripPrep[0], kind: "1일 투어" },
  {
    label: sameTripTours[0].title,
    kind: "당일치기",
    why: sameTripTours[0].desc,
    ctaLabel: "후지산 1일 투어 보기 →",
    url: sameTripTours[0].url,
  },
  {
    label: sameTripTours[1].title,
    kind: "야간 투어",
    why: sameTripTours[1].desc,
    ctaLabel: "신주쿠 야간 투어 보기 →",
    url: sameTripTours[1].url,
  },
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄 서브웨이 티켓" }];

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

export default function KoTokyoSubwayTicketPage({ updated }: { updated: PageUpdated }) {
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
            {TITLE}
          </h1>
          <p className={styles.heroSubtitle} style={{ fontWeight: 600 }}>2026년 3월 14일부터의 가격, 도쿄 지하철 패스는 살 만한가, 몇 회부터 이득인지, Suica와 JR 도쿄 와이드 패스 비교</p>
          <p className={styles.heroSubtitle}>
            처음 개찰구를 통과한 시점부터 24, 48, 72시간 동안 도쿄 메트로와 도에이 지하철 전 노선을 무제한으로 탈 수 있는
            패스로, 2026년 3월 가격 인상 이후 성인 요금은 각각 ¥1,000, ¥1,500, ¥2,000입니다. 나리타, 하네다, 빅카메라 중 어디서 사는지,
            2, 3, 4, 5, 7일 도쿄 여행에 어떤 티켓이 맞는지 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 가격", "몇 번 이상 타야 이득인지 계산"].map((t) => (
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
            도쿄 메트로와 도에이 지하철이 여행자에게 판매하는 도쿄 지하철 패스인 도쿄 서브웨이 티켓은 2026년 3월 14일부터{" "}
            <strong>24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000</strong>(어린이 ¥500 / ¥750 / ¥1,000)이며, 이전 가격은
            ¥800, ¥1,200, ¥1,500이었습니다. 하루 약 ¥667인 72시간권은 12km 이상 구간(IC 카드 1회 ¥252)이라면{" "}
            <strong>하루 3회 이상</strong>, 짧은 구간(1회 ¥178)이라면 4회 이상 이용하면 더 저렴합니다. 도쿄 메트로 9개
            노선과 도에이 지하철 4개 노선 전체를 이용할 수 있지만 JR, 사철, 버스는 탈 수 없습니다.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {LAST_CHECKED}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 메트로 도쿄 서브웨이 티켓 공식 페이지</a>,{" "}
            <a href={PRICE_NOTICE} target="_blank" rel="noopener">2026년 1월 30일 도쿄 메트로·도에이 가격 변경 공지</a>,{" "}
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">도쿄 메트로 운임표</a> 기준.
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            클룩에서 도쿄 서브웨이 티켓 날짜 확인하기 →
          </KlookLink>
        </section>

        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>24시간</p>
                <p className={styles.verdictStatValue}>성인 ¥1,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>72시간</p>
                <p className={styles.verdictStatValue}>성인 ¥2,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>몇 번 이상 타야 이득</p>
                <p className={styles.verdictStatValue}>72시간권은 하루 3~4회</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR 이용</p>
                <p className={styles.verdictStatValue}>불가</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>추천:</strong> ¥2,000인 72시간권은 하루 약 ¥667로, 도쿄 메트로의 짧은 구간을 하루 4회만 타도 더 저렴하므로
              대부분의 여행자에게 살 만합니다. ¥1,000인 24시간권은 24시간 안에 5~6회를 타야 이득이며, 대부분의 여행자에게는 이동이 많은 하루에 해당합니다.
              유효기간은 구매 시점이 아니라 처음 사용한 시점부터 계산합니다. 두 티켓 모두 JR은 포함되지 않으므로 야마노테선은 탈 수
              없습니다. 가격과 운임은 {CHECKED}에 확인했습니다.
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              클룩에서 도쿄 서브웨이 티켓 보기 →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <KlookSameDayCards heading="도쿄 일정에 함께 예약할 상품" cards={sameDayCards} />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            성인 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000이고 어린이는 반값입니다. 이 패스로는{" "}
            <strong>도쿄 메트로와 도에이 지하철 전 노선</strong>을 이용할 수 있습니다. 도쿄 메트로와 도에이 지하철은 운영 주체가 다르고 운임도 따로
            받기 때문에 이 점이 중요합니다.
          </p>
          <Table head={["티켓", "성인", "초등학생(어린이)", "1일 평균 가격", `${PRICE_CHANGE} 이전`, "노선", "구매처"]}>
            <tr>
              <td colSpan={7} style={{ fontSize: "0.9rem" }}>
                <strong>고민된다면 72시간권을 추천합니다.</strong> ¥2,000으로 하루 약 ¥667이고, 도쿄 메트로의 짧은 구간을 하루 4회 타면
                총운임이 이 금액을 넘습니다. 24시간권은 하루 5~6회 타야 개별 결제보다 저렴합니다.
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.before}</td>
                <td style={{ fontSize: "0.88rem" }}>도쿄 메트로 + 도에이 지하철 전 노선(JR 불가)</td>
                <td style={{ fontSize: "0.88rem" }}>나리타·하네다 공항 판매 카운터, 도쿄 메트로 역, 빅카메라, 온라인(공식 또는 클룩)</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 성인과 어린이 가격은{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 메트로 도쿄 서브웨이 티켓 공식 페이지</a>, 3월 이전 가격은{" "}
            <a href={PRICE_NOTICE} target="_blank" rel="noopener">2026년 1월 30일 도쿄 메트로·도에이 공지</a>
            (2026년 3월 14일부터 새 가격 적용) 기준입니다. 1일 평균 가격은 공식 요금이 아니라 티켓 가격을 이용 일수로 나눈 값입니다.
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            클룩에서 여행 날짜의 도쿄 서브웨이 티켓 가격 보기 →
          </KlookLink>

          <h3 style={h3Style}>어린이 요금은 얼마이며, 적용 연령은 어떻게 되나요?</h3>
          <Table head={["요금 구분", "나이", "요금"]}>
            {ageRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.ages}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.fare}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            연령 구분은 도쿄 메트로의 연령별 운임 페이지 기준, {CHECKED} 확인. 6세라도 초등학교에 입학하기 전이면 유아입니다.
          </p>
        </section>

        {/* 72-hour */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>72시간</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓 72시간권은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            <strong>성인 ¥2,000, 어린이 ¥1,000</strong>이며, 2026년 3월 14일 이전에는 ¥1,500과 ¥750이었습니다. 3일로 나누면
            하루 약 ¥667로, 24시간권 1장 ¥1,000과 비교해 세 가지 중 하루당 가격이 가장 저렴합니다.
          </p>
          <p className={styles.bodyText}>
            72시간은 구매 시점이 아니라 처음 개찰구를 통과한 시점부터 계산하므로, 월요일 14:00에 처음 사용한 티켓은 목요일
            14:00까지 유효합니다. 도쿄 메트로 일본어 페이지에 따르면 구매할 수 있는 매수는 체류 일수를 넘을 수 없고, 일본 현지에서 구매할 때는
            여권을 확인합니다. 가격 출처:{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 서브웨이 티켓 공식 페이지</a>, {CHECKED} 확인.
          </p>
        </section>

        {/* 24-hour destinations (C01, 9 Dec 2026), same table as the English page */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>24시간</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓 24시간권으로 어디까지 갈 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            아사쿠사, 스카이트리, 우에노, 아키하바라, 긴자, 쓰키지, 롯폰기, 시부야, 하라주쿠, 신주쿠 등 처음 가는 도쿄 명소는 대부분 도쿄 메트로나 도에이 지하철역 바로 앞에 있습니다. 24시간권(¥1,000) 한 장으로 동쪽 하루(아사쿠사 → 스카이트리 → 우에노 → 아키하바라)나 서쪽 하루(메이지 신궁 → 시부야 → 신주쿠)를 충분히 돌 수 있습니다. 오다이바의 유리카모메와 JR 야마노테선은 포함되지 않습니다.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            오다이바의 실내 테마파크에 갈 계획이라면 유리카모메 운임은 따로 듭니다. 오다이바카이힌코엔역에서 2분 거리인{" "}
            <Link href="/ko/guides/attractions/tokyo-joypolis-tickets">도쿄 조이폴리스 티켓</Link>은 입장권 ¥1,700, 패스포트 ¥6,000입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["명소","역","노선"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={{ fontSize: "0.9rem" }}>
                      <strong>24시간이면: 동쪽(아사쿠사·스카이트리·우에노·아키하바라) 또는 서쪽(메이지 신궁·시부야·신주쿠), 저녁은 긴자나 롯폰기 — 모두 메트로·도에이로 이동합니다.</strong>
                    </td>
                  </tr>
                  {[
                    ["센소지(아사쿠사)", "Asakusa", "Tokyo Metro Ginza Line, Toei Asakusa Line"],
                    ["도쿄 스카이트리", "Oshiage", "Tokyo Metro Hanzomon Line, Toei Asakusa Line"],
                    ["우에노 공원·박물관", "Ueno", "Tokyo Metro Ginza / Hibiya lines"],
                    ["아키하바라", "Akihabara", "Tokyo Metro Hibiya Line"],
                    ["긴자", "Ginza", "Tokyo Metro Ginza / Marunouchi / Hibiya lines"],
                    ["쓰키지 장외시장", "Tsukiji / Tsukijishijo", "Tokyo Metro Hibiya Line / Toei Oedo Line"],
                    ["롯폰기 힐스", "Roppongi", "Tokyo Metro Hibiya Line, Toei Oedo Line"],
                    ["메이지 신궁·하라주쿠", "Meiji-jingumae", "Tokyo Metro Chiyoda / Fukutoshin lines"],
                    ["시부야 스크램블 교차로", "Shibuya", "Tokyo Metro Ginza / Hanzomon / Fukutoshin lines"],
                    ["신주쿠", "Shinjuku / Shinjuku-sanchome", "Tokyo Metro Marunouchi Line, Toei Shinjuku / Oedo lines"],
                  ].map(([sight, station, lines]) => (
                    <tr key={sight}>
                      <td className={styles.tdProvider}>{sight}</td>
                      <td style={{ fontSize: "0.88rem" }}>{station}</td>
                      <td style={{ fontSize: "0.88rem" }}>{lines}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {LAST_CHECKED}. 유효 노선(도쿄 메트로·도에이 지하철 전 노선)은{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 서브웨이 티켓 공식 페이지</a>, 역과 노선은 도쿄 메트로·도에이 노선도 기준입니다.
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>몇 번 타야 이득일까</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓은 살 만한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            지하철 위주의 여행이라면 72시간권은 대부분 살 만하고, 24시간권은 지하철 이동이 많은 날에만 살 만합니다. 아래 표는 IC 카드로
            몇 번 이상 타야 총운임이 패스 가격을 넘는지 계산한 것입니다.
          </p>
          <Table head={["티켓(성인)", "¥178(1~6km) 기준 횟수", "¥209(7~11km) 기준 횟수", "필요한 이용 빈도"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.pass}</td>
                <td className={styles.tdPrice}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perDay}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            패스 가격과 도쿄 메트로 IC 운임은 {CHECKED}에 tokyometro.jp에서 확인했습니다. 필요한 승차 횟수는 패스 가격을 1회 운임으로
            나눈 뒤 올림한 값입니다. 도에이 지하철은 운임 체계가 따로 있어 이 계산에는 반영하지 않았습니다.
          </p>

          <h3 style={h3Style}>하루 몇 회 타면 도쿄 서브웨이 티켓이 더 저렴한가요?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            긴 구간이라면 3회, 짧은 구간이라면 4회입니다. 아래 표는 하루 승차 횟수에 구간별 성인 IC 운임을 곱해, 72시간권의
            하루 ¥667, 24시간권의 ¥1,000과 비교한 것입니다.
          </p>
          <Table head={["하루 승차 횟수", "¥178(1~6km)", "¥209(7~11km)", "¥252(12~19km)", "더 저렴한 결제 방법"]}>
            <tr>
              <td colSpan={5} style={{ fontSize: "0.9rem" }}>
                <strong>72시간권은 12km 이상 구간 하루 3회 또는 짧은 구간 4회 이상, 24시간권은 4~6회 이상 이용하면 더 저렴합니다.</strong>
              </td>
            </tr>
            {perDayRows.map((row) => (
              <tr key={row.rides}>
                <td className={styles.tdProvider}>{row.rides}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.short}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.mid}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.long}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 운임은 도쿄 메트로{" "}
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">일반 승차권 운임 페이지</a>(IC 카드 1~6km ¥178,
            7~11km ¥209, 12~19km ¥252), 패스 가격은{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 서브웨이 티켓 페이지</a> 기준입니다. 합계는 1회 운임에 승차 횟수를 곱한 값입니다.
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "0.75rem" }}>
            클룩에서 도쿄 서브웨이 티켓 예매하기 →
          </KlookLink>

          <KlookTripPrep
            label="함께 예약"
            heading="도쿄 서브웨이 티켓과 함께 예약할 상품"
            headingLevel={3}
            intro="패스로는 지하철만 탈 수 있습니다. 공항 열차, 가이드 투어, QR 코드형 승차권에 필요한 모바일 데이터는 따로 준비해야 합니다. 투어는 날짜별로 판매하므로 출발 전에 각 상품 페이지에서 예약 가능 여부와 취소 조건을 확인하세요."
            items={tripPrep}
          />

          <h3 style={h3Style}>패스 없이 지하철을 한 번 타면 얼마인가요?</h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도쿄 메트로가 공개한 거리별 1회 운임입니다. IC 카드 운임은 Suica나 PASMO로 결제할 때의 금액이며, 모든 구간에서 종이
            승차권보다 조금 저렴합니다.
          </p>
          <Table head={["거리", "성인 IC 카드", "성인 종이 승차권", "어린이 IC 카드"]}>
            {fareRows.map((row) => (
              <tr key={row.band}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.band}</td>
                <td className={styles.tdPrice}>{row.ic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.paper}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            도쿄 중심부의 지하철 이동에는 대부분 위 표의 첫 두 운임 구간이 적용되므로 1회 ¥178~¥209로 보면 됩니다. 하루 약 ¥667인 ¥2,000의
            72시간권은 하루 4회 짧은 구간만 타도 더 저렴하며, 한 번 외출할 때 두어 번 갈아타다 보면 자연스럽게 채울 수 있는 횟수입니다.
            더 저렴한 도쿄 메트로 24시간권(¥700)은 도쿄 메트로 노선망에서만 쓸 수 있으므로, 도에이 지하철을 타지 않는 날에만 비교해
            볼 만합니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            운임은 {CHECKED}에 도쿄 메트로 운임표에서 확인했으며, 성인 운임에는 배리어프리 요금 ¥10이 포함되어 있습니다.
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            클룩에서 도쿄 서브웨이 티켓 날짜 확인하기 →
          </KlookLink>
        </section>

        {/* Comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓, Suica, JR 도쿄 와이드 패스 중 무엇을 사야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도쿄 안에서 지하철로 다니는 날이라면 도쿄 서브웨이 티켓을 사세요. ¥2,000으로 3일 동안 도쿄 메트로와 도에이를 탈
            수 있습니다. 하루 2~3회만 타거나 JR 야마노테선 위주로 다니는 날은 Suica나 PASMO가 더 낫습니다. ¥16,000인{" "}
            <Link href="/ko/guides/transport/tokyo-wide-pass" style={linkStyle}>
              JR 도쿄 와이드 패스
            </Link>
            는 닛코나 가루이자와 등 JR 당일치기 여행에 쓰는 패스이며, 도쿄 메트로와 도에이에는 전혀 쓸 수 없습니다. 신주쿠에서
            오다큐선으로 가는 하코네는 둘 다 아니고{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass" style={linkStyle}>
              하코네 프리패스
            </Link>
            (신주쿠 출발 2일권 ¥7,100, 1일권 없음)를 씁니다.
          </p>
          <Table head={["티켓", "성인 가격", "노선", "이용 기간", "구매 대상", "구매처"]}>
            <tr>
              <td colSpan={6} style={{ fontSize: "0.9rem" }}>
                <strong>추천</strong> 도쿄 메트로 + 도에이를 2~3일 → 도쿄 서브웨이 티켓, 도쿄 메트로만 타는 하루 → 도쿄 메트로
                24시간권, JR 위주이거나 승차가 적은 날 → Suica / PASMO, 3일 동안 JR 당일치기 2회 이상 → JR 도쿄 와이드 패스.
              </td>
            </tr>
            {compareRows.map((row) => (
              <tr key={row.name}>
                <td className={styles.tdProvider}>{row.name}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lines}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.validity}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 출처(도쿄 메트로):{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 서브웨이 티켓</a>,{" "}
            <a href={OFFICIAL_1DAY} target="_blank" rel="noopener">도쿄 메트로 24시간권과 공통 1일 승차권</a>,{" "}
            <a href={OFFICIAL_FARES} target="_blank" rel="noopener">1회 운임</a>. JR 동일본:{" "}
            <a href={JR_WIDE} target="_blank" rel="noopener">JR 도쿄 와이드 패스</a>. 공통 1일 승차권은 2026년 3월 13일까지
            ¥900이었습니다. 여행자를 위한 Suica와 PASMO 사용법은{" "}
            <Link href="/ko/guides/transport/ic-cards-japan">일본 IC 카드 가이드</Link>, JR 패스를 몇 번 이상 타야 이득인지는{" "}
            <Link href="/ko/guides/transport/tokyo-wide-pass">JR 도쿄 와이드 패스 가이드</Link>에 있습니다.
          </p>
        </section>

        {/* Itinerary length */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>여행 일수별</span>
          <h2 className={styles.sectionTitle}>2, 3, 4, 5, 7일 도쿄 일정에는 어떤 도쿄 서브웨이 티켓이 맞나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            전체 여행 기간이 아니라 실제로 지하철을 타는 날에 맞춰 고르세요. 시내 관광 2일은 48시간권, 3~4일은 72시간권, 근교
            당일치기가 들어가면 72시간권과 IC 카드를 함께 쓰세요. 패스는 지하철 노선망에서만 쓸 수 있고, 도쿄를 벗어난 날에도
            패스의 유효시간이 계속 흐르기 때문입니다.
          </p>
          <Table head={["여행 일수", "티켓", "이유", "날짜별 일정"]}>
            <tr>
              <td colSpan={4} style={{ fontSize: "0.9rem" }}>
                <strong>기준:</strong> 2일 → 48시간권, 3~4일 → 72시간권, 당일치기가 있는 5일 이상 → 시내 관광 날은
                72시간권(또는 24시간권), 나머지 날은 IC 카드.
              </td>
            </tr>
            {tripLengthRows.map((row) => (
              <tr key={row.days}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.days}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                <td style={{ fontSize: "0.88rem" }}>
                  <Link href={row.href}>{row.label}</Link>
                </td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 가격과 첫 개찰구 통과부터의 계산 방식은{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 서브웨이 티켓 공식 페이지</a> 기준이며, 날짜별 일정은 이
            사이트의 일정 가이드를 기준으로 했습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <Link href="/guides/attractions/tokyo-2-day-itinerary">도쿄 2일 일정(영어)</Link>은 48시간권 1장,{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary">도쿄 3일 일정(영어)</Link>은 72시간권 1장으로 짰습니다.{" "}
            <Link href="/guides/attractions/tokyo-4-day-itinerary">도쿄 4일 일정(영어)</Link>은 첫날 72시간권 사용을 시작해 4일째
            오전까지 씁니다.{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">도쿄 5일 일정(영어)</Link>은 시내 관광 날에만 패스를 쓰고,{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary">도쿄 7일 일정(영어)</Link>은 당일치기 날이 사이에 있어
            지하철을 많이 타는 날에 24시간권을 씁니다.
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>구매처</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓은 어디서 사나요? 공항, 빅카메라, 클룩 바우처</h2>
          <p className={styles.bodyText}>
            나리타·하네다 공항 도착 카운터, 도쿄 메트로 정기권 발매소와 관광 안내소, 빅카메라 12개 매장에서 사거나, 출발 전에
            온라인으로 살 수 있습니다. 도쿄 메트로 판매처 목록에 따르면 일본 현지에서 구매할 때는 여권을 확인하며, 공식 페이지에서는
            일반 티켓과 여러 대의 스마트폰에 보낼 수 있는 QR 코드형 승차권을 온라인으로 판매합니다.
          </p>
          <Table head={["장소", "도쿄 메트로 목록의 판매처"]}>
            <tr>
              <td colSpan={2} style={{ fontSize: "0.9rem" }}>
                <strong>가장 간단한 방법:</strong> 출발 전에 온라인으로 사거나, 나리타나 하네다 도착 카운터에서 여권을 보여
                주고 사세요.
              </td>
            </tr>
            {salesRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 도쿄 메트로{" "}
            <a href={SALES_LIST} target="_blank" rel="noopener">판매처 목록(PDF)</a>과{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener">도쿄 서브웨이 티켓 페이지</a> 기준. 운영 시간은 카운터마다
            다르며, 역 카운터의 시간은 목록에 나와 있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            2026년 3월 25일부터 QR 코드형 승차권으로 도쿄 메트로와 도에이 지하철 개찰구를 바로 통과할 수 있어, 구매와 승차를
            스마트폰 하나로 할 수 있습니다. 클룩에서는 상품 페이지에서 선택한 날짜에 QR 코드로 바로 타는지, 바우처를 티켓으로
            교환해야 하는지, 교환 장소가 어디인지 확인할 수 있습니다. 도쿄 메트로 목록에 따르면 빅카메라와 소프맵에서 도쿄 서브웨이
            티켓을 보여 주면 면세 가전제품을 최대 7% 추가 할인받을 수 있으며, 일부 제품은 제외됩니다.
          </p>
          <p className={styles.bodyText}>
            비행기로 도착한다면 공항에서 시내까지는 이 패스를 쓸 수 없습니다. 도쿄 메트로 공항 페이지에는 이 구간을 더한 세트
            상품이 나와 있습니다. 나리타에서는 게이세이 스카이라이너 & 도쿄 서브웨이 티켓과 리무진 & 서브웨이 패스, 하네다에서는
            리무진 & 서브웨이 패스입니다.{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus">도쿄 공항 리무진 버스 가이드(영어)</Link>에 세트에 포함된
            버스의 노선별 요금과 시간표를,{" "}
            <Link href="/guides/transport/skyliner-vs-nex">스카이라이너와 N&apos;EX 비교(영어)</Link>에 숙소에서 가까운 역에 맞는 공항
            열차를,{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">도쿄 공항 이동 가이드(영어)</Link>에 시내로 가는 경로 비교를
            정리했습니다. QR 코드형 승차권을 공항에서 바로 쓰려면 데이터가 필요하며, 한국 통신사 로밍과 eSIM의 7일 비용은{" "}
            <Link href="/ko/guides/esim/best-esim-japan">일본 eSIM 추천</Link>에서 비교했습니다.
          </p>
          <h3 style={h3Style}>도쿄 서브웨이 티켓은 누가 살 수 있나요?</h3>
          <p className={styles.bodyText}>
            해외에서 온 여행자와, 도쿄, 가나가와, 사이타마, 지바, 이바라키, 도치기, 군마, 야마나시 이외 지역에 사는 일본 거주자입니다.
            해외에서 온 여행자가 일본 현지에서 구매할 때는 단기 체류 자격을 확인하기 위해 여권을 보므로, 카운터에 여권을 가져가세요.
          </p>
          <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta} style={{ marginTop: "1rem" }}>
            클룩에서 도쿄 서브웨이 티켓 예매하기 →
          </KlookLink>
        </section>

        <KlookTourPicks
          heading="함께 이용하면 좋은 서비스"
          intro="인기 날짜에는 매진되는 도쿄 여행 상품 두 가지입니다. 도쿄 근교로 떠나는 1일 투어와 신주쿠 저녁 먹거리 투어입니다. 상품 페이지에서 여행 날짜를 선택해 확인하세요."
          tours={sameTripTours}
        />

        <BookingEsimCard lead="QR 코드형 승차권으로 지하철을 탄다면, 도착 전에 모바일 데이터를 준비하세요." />

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>이용할 수 없는 노선</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓으로 JR을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            아니요. 도쿄 메트로와 도에이 지하철에서만 쓸 수 있으므로, 야마노테선을 포함한 JR과 사철은 운임을 따로 내야 합니다. 도쿄에서는
            이 차이가 큽니다. 시부야, 신주쿠, 시나가와, 도쿄, 우에노를 잇는 야마노테선은 JR이고, 주오선과 소부선도 JR입니다.
            세이부 이케부쿠로선도 사철이므로{" "}
            <Link href="/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets">도쿄 해리포터 스튜디오</Link>
            에 갈 예정이라면 이용할 노선에 주의하세요. 이케부쿠로에서 도시마엔까지 세이부선은 탈 수 없지만, 신주쿠에서 같은 역까지 가는 도에이
            오에도선은 탈 수 있습니다. 도요스도 마찬가지입니다. 패스로 유라쿠초선 도요스역까지 갈 수 있고 팀랩 플래닛까지는
            걸어서 10분이지만, 신토요스로 가는 유리카모메는 탈 수 없습니다. 도보 경로와 날짜별 가격은{" "}
            <Link href="/ko/guides/attractions/teamlab-planets-tickets">팀랩 플래닛 예약 가이드</Link>를 보세요.
          </p>
          <p className={styles.bodyText}>
            JR만 타는 구간은 Suica나 PASMO로 1회 운임을 내세요. 어느 카드를 살지는{" "}
            <Link href="/ko/guides/transport/ic-cards-japan">Suica와 PASMO 비교</Link>를 참고하세요. JR 역 가까이에 지하철역이
            있는 경우가 많으므로, JR 요금을 내기 전에 지도 앱에서 지하철 경로를 먼저 확인하세요. 지하철보다 야마노테선을
            중심으로 다닌다면{" "}
            <Link href="/ko/guides/transport/tokyo-transportation">도쿄 교통 가이드</Link>에서 JR, 도쿄 메트로, 도에이 지하철의
            운행 구역과 노선별 특징을 설명합니다.
          </p>
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>이용 기간</span>
          <h2 className={styles.sectionTitle}>24시간권은 구매 시점부터인가요, 처음 사용한 시점부터인가요?</h2>
          <p className={styles.bodyText}>
            처음 사용한 시점부터입니다. 공식 페이지에 따르면 구매 시점이나 날짜 단위가 아니라 이용 시작 시각부터 24, 48, 72시간을
            계산하므로, 15:00에 처음 사용한 24시간권은 다음 날 15:00까지 유효합니다.
          </p>
          <p className={styles.bodyText}>
            그래서 72시간권은 3박 4일 여행에 맞습니다. 예를 들어 도착 후 14:00에 첫 지하철을 타면 4일째 14:00까지 유효해
            마지막 날 오전까지 쓸 수 있습니다.{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary">도쿄 3일 일정(영어)</Link>에서 시내 관광 3일을 어떻게
            짜는지 보여 주고,{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">도쿄 5일 일정(영어)</Link>이라면 지하철을 가장 많이 타는 3일에
            패스를 쓰고 나머지 날에는 IC 카드로 운임을 내세요. 하루 일정을 어떻게 짤지는{" "}
            <Link href="/guides/attractions/things-to-do-tokyo">도쿄에서 즐길 거리(영어)</Link>를 보세요.
          </p>
        </section>

        {/* Who for */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>어떤 티켓</span>
          <h2 className={styles.sectionTitle}>24시간, 48시간, 72시간 중 무엇을 사야 하나요?</h2>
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

        {/* How to decide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별</span>
          <h2 className={styles.sectionTitle}>어떤 티켓을 살지 어떻게 정하나요?</h2>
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
            도쿄 메트로, 도에이 지하철, JR의 운행 구역과 노선별 특징, 어떤 경우에 IC 카드가 패스보다 나은지는{" "}
            <Link href="/ko/guides/transport/tokyo-transportation">도쿄 교통비 가이드</Link>와{" "}
            <Link href="/ko/guides/transport/ic-cards-japan">일본 IC 카드 가이드</Link>를 보세요. 나리타나 하네다로 도착한다면{" "}
            <Link href="/guides/transport/tokyo-airport-transfer">도쿄 공항 이동 가이드(영어)</Link>에서 시내로 가는 경로를
            다루며, 그중 일부 교통편은 이 패스와 세트로 판매됩니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        {/* More questions */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>추가 질문</span>
          <h2 className={styles.sectionTitle}>도쿄 서브웨이 티켓에 대한 추가 질문</h2>
          {moreQuestions.map((item) => (
            <div key={item.q}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--sumi)", marginTop: "1.25rem", marginBottom: "0.4rem" }}>
                {item.q}
              </h3>
              <p className={styles.bodyText}>{item.a}</p>
            </div>
          ))}
        </section>

        <KlookTourPicks
          heading="같은 패스가 포함된 세트 상품"
          intro="클룩은 이 패스를 단독으로도, 공항 교통편이나 전망대 입장권과 묶은 세트로도 판매합니다. 두 상품을 모두 살 예정이라면 세트로 한 번에 결제할 수 있습니다."
          tours={bundleTours}
        />
        <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
          패스와 관광버스 중 무엇이 나을까요? 가이드가 함께하는 반나절 투어는 이 티켓의 72시간권보다 비싸지만 이동 경로를 직접 짤 필요가
          없습니다.{" "}
          <Link href="/guides/attractions/tokyo-sightseeing-bus-tour" style={linkStyle}>
            도쿄 관광버스 투어 가이드(영어)
          </Link>
          에서 하토버스, 스카이 홉 버스, 지하철을 비용과 자유도로 비교했습니다.
        </p>

        <Related
          items={[
            { href: "/guides/attractions/tokyo-sightseeing-bus-tour", title: "도쿄 버스 투어 2026: 홉온 홉오프와 하토버스 가격 비교(영어)" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "도쿄 2일 일정(2026): 일차별 코스와 예약할 것(영어)" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "도쿄 5일 일정(2026): 일차별 코스(영어)" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "도쿄 공항 리무진 버스 2026: 요금, 시간, 예약(영어)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 일정(2026): 무엇을 어떤 순서로 예약할까(영어)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 즐길 거리(2026): 미리 예약할 곳과 바로 갈 수 있는 곳(영어)" },
            { href: "/ko/guides/attractions/tokyo-go-kart", title: "도쿄 고카트 2026: 가격, 국제운전면허증, 코스" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통 총정리 2026: 도쿄 지하철 패스·스이카, 하루 교통비" },
            { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
            { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 2026: Suica, PASMO, ICOCA, TOICA 차이와 추천" },
            { href: "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "도쿄 해리포터 스튜디오 티켓 2026: 가격, 예매 방법, 패키지" },
            { href: "/ko/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "도쿄 출발 후지산 1일 투어(2026): 어떤 투어를 고를까" },
            { href: "/ko/guides/attractions/shibuya-sky-tickets", title: "시부야 스카이 예약(2026): 티켓 가격, 추천 시간대, 예약 방법" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>지하철 3일, ¥2,000</h2>
            <p className={styles.ctaBannerDesc}>
              야마노테선보다 도쿄 메트로와 도에이 지하철 노선 위주로 다니는 일정이라면, 72시간권이 가장 확실하게 이득입니다. 클룩에서는
              한국어 페이지에서 해외 발급 카드로 결제할 수 있습니다.
            </p>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              클룩에서 도쿄 서브웨이 티켓 보기 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
