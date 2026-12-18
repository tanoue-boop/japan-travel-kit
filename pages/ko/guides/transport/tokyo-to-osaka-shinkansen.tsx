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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriDaytimeFoodTour,
  jrPassWholeJapan,
  kantoKansaiLuggageDelivery,
  klookEsim,
  luggageDeliveryCards,
  osakaAmazingPass,
  shinkansenTokyoOsaka,
  tokyoOsakaArrivalPrep,
  tokyoOsakaArrivalStayAreas,
  tokyoOsakaFareTablePrep,
  tokyoOsakaSameDayPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-shinkansen) section by section as of
// 2026-11-27 (task jtk-20261127-TR02): same sections, tables, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 도쿄 오사카 신칸센 — the phrase Korean results use for this route (ekitan.com/ko
// "도쿄에서 오사카 신칸센 요금 및 티켓 예약 방법", shinkansentickets.net/kr "도쿄-오사카 신칸센").
// 2026-11-30 (task jtk-20261130-R05): re-synced with the English page — lead "노조미 2시간 27분,
// ¥14,720", EX Hayatoku row (¥12,490 / ¥12,980), booking table with ticket / change / oversized-bag
// columns, shinkansen vs night bus vs flight table, Mt Fuji as its own H2, same-day block under the
// first Klook button. Sources and dates are the English page's.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-to-osaka-shinkansen";
// 2026-12-03 (task jtk-20261203-C01, CTR): title / H1 / description / lead / price H2 and FAQ wording only, with
// 가격 and 소요 시간 first. Re-read on 3 Dec 2026: smartEX reserved PDF Tokyo–Shin-Osaka Nozomi ¥14,520 (window ¥14,720
// from the 16 Oct 2026 JR Central release), JR Central train info for 3 Dec: 109 Nozomi, 141–150 min, median 147.
// 2026-12-18 (task jtk-20261218-R03, rank for 도쿄 오사카 신칸센 요금 / 오사카 도쿄 신칸센): second and last title change
// (git log: 1 earlier change, 3 Dec). 요금 added beside 가격; H1 adds the reverse direction. Re-read on 18 Dec 2026:
// smartEX reserved / Green PDFs (identical to 30 Nov: ¥14,520 / ¥19,390), JR Central train info for Fri 18 Dec
// (Tokyo→Shin-Osaka Nozomi 140 trains, 141–150 min, median 147, 06:00–21:30; Shin-Osaka→Tokyo Nozomi 140 trains,
// 141–150 min, median 147, 06:00–21:24; Hikari 168–186 / 159–186 min; Kodama 222–234 / 234 min),
// global.jr-central.co.jp/en/nozomi/ ("Reserved seats go on sale from 10:00 AM one month before"), smart-ex.jp plan/service
// (1 year ahead from 5:30, seats confirmed after 8:00 one month before) and Supreme Class (from 1 Oct 2026, sales 10:00
// one month before, not bookable a year ahead), JR Central / JR West release of 17 Jun 2026 (000045683.pdf: Tokyo⇔Shin-Osaka
// Nozomi regular season, smartEX: Car 7 ¥60,790, Car 10 ¥42,390; about 12 trains a day as of Oct 2026).
const TITLE = "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분";
const H1 = "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분, 오사카 → 도쿄도 같은 요금";
const DESC =
  "도쿄 오사카 신칸센 요금은 노조미 지정석 14,720엔, 약 2시간 27분. 오사카 → 도쿄도 같은 요금, 예매는 1개월 전 10시부터.";

const OWN_ISO = "2026-11-30";
const OWN = dateLabel(OWN_ISO, LOCALE);
const RECHECK_ISO = "2026-12-18";
const RECHECK = dateLabel(RECHECK_ISO, LOCALE);
const EARLIER = dateLabel("2026-11-21", LOCALE);
const SUPREME_10 = "¥42,390";
const SUPREME_7 = "¥60,790";

const WINDOW_NOZOMI = "¥14,720";
const WINDOW_HIKARI = "¥14,400";
const SMART_NOZOMI = "¥14,520";
const SMART_HIKARI = "¥14,200";
const NON_RESERVED = "¥13,870";
const NOZOMI_TICKET = "¥4,960";
const JR_PASS_ONLINE = "¥50,000";
const JR_PASS_ORDER = "¥53,000";
const HAYATOKU7 = "¥12,490";
const HAYATOKU21 = "¥12,980";

const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const LUGGAGE_URL = klookFor(kantoKansaiLuggageDelivery.url, LOCALE);
const AMAZING_PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const FOOD_TOUR_URL = klookFor(dotonboriDaytimeFoodTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

/** Only the periods still ahead on the date this page was checked. */
const nozomiAllReservedPeriods = [
  "2026년 12월 25일~2027년 1월 5일",
  "2027년 1월 9~11일",
  "2027년 3월 20~22일",
];

const fareRows = [
  {
    train: "결론: 노조미 지정석(오사카 → 도쿄도 같은 요금)",
    time: "약 2시간 27분(2시간 21분~2시간 30분)",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_NOZOMI}(smartEX ${SMART_NOZOMI})`,
    green: "¥19,590(smartEX ¥19,390)",
    pass: `패스만으로는 이용 불가(${NOZOMI_TICKET} 티켓 필요)`,
  },
  {
    train: "노조미: 가장 빠른 추천 열차",
    time: "보통 2시간 27분, 최단 2시간 21분",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_NOZOMI}(smartEX ${SMART_NOZOMI})`,
    green: "¥19,590(smartEX ¥19,390)",
    pass: `패스만으로는 이용 불가, ${NOZOMI_TICKET} 티켓 필요`,
  },
  {
    train: "smartEX 조기 예매: 가장 저렴한 요금",
    time: "위와 같은 열차",
    nonReserved: "—",
    reserved: `히카리·고다마 ${HAYATOKU7}(EX 하야토쿠 7, 7일 전까지) · 노조미 ${HAYATOKU21}(EX 하야토쿠 21, 21일 전까지)`,
    green: "—",
    pass: "불가(별도 티켓)",
  },
  {
    train: "히카리: JR 패스 추천 열차",
    time: "2시간 48분~3시간 6분",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI}(smartEX ${SMART_HIKARI})`,
    green: "¥19,270(smartEX ¥19,070)",
    pass: "가능",
  },
  {
    train: "고다마(모든 역 정차)",
    time: "3시간 42분~3시간 54분",
    nonReserved: NON_RESERVED,
    reserved: `${WINDOW_HIKARI}(smartEX ${SMART_HIKARI})`,
    green: "¥19,270(smartEX ¥19,070)",
    pass: "가능",
  },
];

/** JR Central train info, Friday 18 December 2026 (both directions, every train in the departure lists). */
const speedRows = [
  {
    train: "결론: 노조미가 가장 빠름(양방향 같은 시간)",
    west: "약 2시간 27분(2시간 21분~2시간 30분)",
    east: "약 2시간 27분(2시간 21분~2시간 30분)",
    count: "140편 / 140편",
    fare: `지정석 ${WINDOW_NOZOMI}, 자유석 ${NON_RESERVED}, 그린석 ¥19,590`,
  },
  {
    train: "노조미",
    west: "2시간 21분~2시간 30분, 첫차 06:00·막차 21:30",
    east: "2시간 21분~2시간 30분, 첫차 06:00·막차 21:24",
    count: "140편 / 140편",
    fare: `지정석 ${WINDOW_NOZOMI}(smartEX ${SMART_NOZOMI}), JR 패스는 ${NOZOMI_TICKET} 티켓 추가`,
  },
  {
    train: "히카리(JR 패스로 탑승 가능)",
    west: "2시간 48분~3시간 6분",
    east: "2시간 39분~3시간 6분",
    count: "28편 / 30편",
    fare: `지정석 ${WINDOW_HIKARI}(smartEX ${SMART_HIKARI}), 자유석 ${NON_RESERVED}, 그린석 ¥19,270`,
  },
  {
    train: "고다마(모든 역 정차, JR 패스로 탑승 가능)",
    west: "3시간 42분~3시간 54분",
    east: "3시간 54분",
    count: "11편 / 12편",
    fare: `지정석 ${WINDOW_HIKARI}(smartEX ${SMART_HIKARI}), 자유석 ${NON_RESERVED}, 그린석 ¥19,270`,
  },
];

const frequencyRows = [
  {
    item: "노조미, 도쿄 ⇄ 신오사카",
    value: "하루 140편씩, 2시간 21분~2시간 30분",
    detail: "2026년 12월 18일(금) 도쿄역 출발 신오사카행과 신오사카역 출발 도쿄행의 모든 노조미를 기준으로 합니다. 중앙값은 양방향 모두 2시간 27분이며 환승은 없습니다. 2026년 11월 30일(월)에는 도쿄 출발 103편이었으므로 금요일·주말에 더 많이 운행합니다",
    source: "JR 도카이 시각표 데이터",
  },
  {
    item: "노선 전체 운행 편수",
    value: "1시간에 최대 18편",
    detail: "열차를 놓쳐도 오래 기다리는 경우는 드뭅니다",
    source: "global.jr-central.co.jp",
  },
];

const passRows = [
  {
    item: "도쿄–오사카 왕복 1회",
    answer: "패스보다 개별 승차권을 구매하세요",
    cost: `smartEX 노조미 지정석 2장 ¥29,040, 가장 저렴한 7일 패스는 ${JR_PASS_ONLINE}`,
  },
  {
    item: "7일 보통차 JR 패스",
    answer: "2026년 10월 1일부터 적용되는 가격",
    cost: `공식 사이트 ${JR_PASS_ONLINE}, 해외 여행사의 교환권 ${JR_PASS_ORDER}`,
  },
  {
    item: "히카리와 고다마",
    answer: "패스로 이용 가능",
    cost: "보통차 지정석과 자유석 모두 추가 요금 없음",
  },
  {
    item: "노조미",
    answer: "패스만으로는 이용 불가",
    cost: `도쿄–신오사카 1회 탈 때마다 ${NOZOMI_TICKET}, 지정석, 자유석, 그린카 모두 같은 가격(그린카는 그린카용 JR 패스 소지자만)`,
  },
  {
    item: "패스가 이득이 되는 경우",
    answer: "7일 이내에 장거리 이동 4회 이상",
    cost: "smartEX 요금 기준으로 노조미를 편도로 4회 이용해야 합계가 ¥50,000을 넘으므로 히로시마, 가나자와, 도호쿠 일정을 더해야 합니다",
  },
];

const bookingRows = [
  {
    route: "smartEX(JR 공식 사이트와 앱): 가장 일반적인 추천 방법",
    price: `노조미 지정석 ${SMART_NOZOMI}(모든 지정석 ¥200 할인), EX 하야토쿠는 ${HAYATOKU7}부터`,
    ticket: "별도 승차권 수령 불필요: 휴대폰의 QR 티켓이나 등록한 IC 카드로 개찰구 통과",
    cancel: "구매 후 3개월 이내, 출발 4분 전까지 몇 번이든 무료 변경. 환불 수수료 ¥320. EX 하야토쿠 21은 변경 불가(환불 후 재예약)",
    bag: "가능: 예약할 때 \"Seat with oversized baggage area\" 선택",
  },
  {
    route: "역 승차권 발매기 또는 매표소",
    price: `역 가격: 노조미 ${WINDOW_NOZOMI}, 히카리 지정석 ${WINDOW_HIKARI}`,
    ticket: "도쿄역이나 JR 역에서 그 자리에서 종이 티켓 발권",
    cancel: `JR 매표소에서. JR 패스 소지자가 ${NOZOMI_TICKET}의 노조미 티켓을 사는 곳도 여기입니다`,
    bag: "가능: 직원에게 요청하거나 지정석 발매기에서 선택",
  },
  {
    route: "클룩 전자 티켓(도쿄 → 오사카 철도 페이지)",
    price: "결제 화면에 날짜별로 표시",
    ticket: "이메일로 QR 코드 발송. 클룩 노선 페이지는 도쿄–오사카 구간에서 티켓 수령 없이 바로 탑승한다고 안내",
    cancel: "결제 전에 표시되는 클룩 자체 규정",
    bag: "클룩 노선 페이지에는 이 좌석의 예약 방법 안내가 없습니다. 이 좌석은 smartEX나 역에서 예약",
  },
  {
    route: "JR 패스(7일 보통차)",
    price: `온라인 ${JR_PASS_ONLINE}, 해외 여행사 ${JR_PASS_ORDER}. 노조미는 탈 때마다 ${NOZOMI_TICKET} 추가`,
    ticket: "JR 패스를 승차권으로 이용. 히카리와 고다마 좌석은 역이나 온라인에서 무료로 지정",
    cancel: "같은 7일 안에 히로시마, 가나자와, 도호쿠 일정이 있을 때만 이득입니다. 위의 JR 패스 표를 참고하세요",
    bag: "가능: 매표소나 JAPAN RAIL PASS Reservation에서",
  },
];

const altRows = [
  {
    option: "신칸센(노조미): 도심 간 이동 시간이 가장 짧음",
    time: "보통 2시간 27분, 최단 2시간 21분",
    cost: `지정석 ${WINDOW_NOZOMI}, 자유석 ${NON_RESERVED}, 7일 전 조기 예매 ${HAYATOKU7}부터(히카리·고다마)`,
    centre: "도쿄역 → 신오사카 직통, 이후 미도스지선으로 두 정거장 이동하면 우메다",
    source: `smart-ex.jp, JR 도카이, ${OWN}`,
  },
  {
    option: "JR 야간 고속버스(드림호)",
    time: "야간 약 8시간 30분(도쿄역 21:30 → 오사카역 5:59)",
    cost: "4열 ¥3,300~¥12,500(세이슌 에코 드림), 3열 ¥5,000~¥14,500(그랜드림), 날짜별",
    centre: "도쿄역 야에스 남쪽 출구 또는 바스타 신주쿠 → 오사카역 JR 고속버스 터미널. 호텔 1박 숙박비 절약",
    source: `니시니혼 JR 버스 요금표, ${OWN}. JR 버스 간토 시각표(2025년 4월 개정)`,
  },
  {
    option: "비행기, 하네다 → 이타미 또는 간사이",
    time: "ANA 노선 페이지에 비행시간 안내 없음",
    cost: "ANA 요금 페이지에 왕복 ¥18,824부터(2027년 1월 출발 기준), 날짜에 따라 다름",
    centre: "하네다까지의 열차, 공항 탑승 수속, 이타미나 간사이에서 오사카 시내까지의 버스나 열차를 더해야 함",
    source: `ana.co.jp, ${OWN}`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "도쿄 오사카 신칸센 요금은 얼마인가요?",
    a: `노조미 보통차 지정석은 역에서 편도 ${WINDOW_NOZOMI}, JR의 smartEX에서는 ${SMART_NOZOMI}입니다. 히카리와 고다마 지정석은 ${WINDOW_HIKARI}(smartEX ${SMART_HIKARI})이고, 세 열차의 자유석 요금은 모두 ${NON_RESERVED}입니다. 공식 승차권 중 가장 저렴한 상품은 smartEX의 EX 하야토쿠 7이며, 승차일 7일 전까지 히카리·고다마를 예약하면 ${HAYATOKU7}입니다(노조미는 EX 하야토쿠 21로 ${HAYATOKU21}). 좌석 수가 한정되어 있고 성수기 제외일에는 판매하지 않습니다. 일반 지정석 요금은 평상시 기준이며 성수기에 ¥200, 최성수기에 ¥400 비싸고 비수기에는 ¥200 저렴합니다. smartEX와 JR 도카이 공식 페이지에서 ${OWN}에 확인했습니다.`,
  },
  {
    q: "오사카에서 도쿄 신칸센은 요금이 같나요?",
    a: `네. 신오사카 → 도쿄도 노조미 지정석 ${WINDOW_NOZOMI}(smartEX ${SMART_NOZOMI}), 자유석 ${NON_RESERVED}, 그린석 ¥19,590으로 도쿄 → 신오사카와 같습니다. 소요 시간도 노조미 2시간 21분~2시간 30분(중앙값 2시간 27분)으로 같고, 2026년 12월 18일(금)에는 신오사카에서 06:00부터 21:24까지 노조미 140편이 도쿄로 출발했습니다. smartEX 요금표와 JR 도카이 열차 운행 정보에서 ${RECHECK}에 확인했습니다.`,
  },
  {
    q: "노조미·히카리·고다마는 시간이 얼마나 다른가요?",
    a: `도쿄–신오사카는 노조미 2시간 21분~2시간 30분, 히카리 2시간 39분~3시간 6분, 모든 역에 정차하는 고다마 3시간 42분~3시간 54분입니다(2026년 12월 18일 양방향 기준). 자유석 요금은 세 열차 모두 ${NON_RESERVED}, 지정석은 노조미 ${WINDOW_NOZOMI}, 히카리·고다마 ${WINDOW_HIKARI}입니다. JR 패스로는 히카리·고다마를 추가 요금 없이 탈 수 있고 노조미는 ${NOZOMI_TICKET} 티켓이 필요합니다. ${RECHECK} 확인.`,
  },
  {
    q: "도쿄 오사카 신칸센은 언제부터 예매할 수 있나요?",
    a: `지정석은 승차일 1개월 전(전월 같은 날) 오전 10:00부터 역과 온라인에서 판매합니다. smartEX는 1년 전 5:30부터 신청할 수 있지만 1년 전 예약 좌석 수는 한정되어 있고, 좌석은 1개월 전 8:00 이후에 확정됩니다. 평소에는 1시간에 최대 18편이 운행해 당일 자유석(${NON_RESERVED})으로도 탈 수 있지만, ${nozomiAllReservedPeriods.join(", ")}에는 노조미가 전 좌석 지정석입니다. JR 도카이 노조미 안내와 smart-ex.jp에서 ${RECHECK}에 확인했습니다.`,
  },
  {
    q: "도쿄에서 오사카로 이동할 때 JR 패스가 더 저렴한가요?",
    a: `도쿄–오사카만이라면 아닙니다. smartEX 노조미 지정석 2장은 ¥29,040이고, 7일 보통차 패스는 온라인 ${JR_PASS_ONLINE}, 해외 여행사 ${JR_PASS_ORDER}입니다(2026년 10월 1일부터 적용되는 가격). 또 패스로 노조미를 타려면 탈 때마다 ${NOZOMI_TICKET}의 티켓이 필요하며, 이 티켓은 일본의 JR 역에서만 판매합니다. 같은 주에 히로시마, 가나자와, 도호쿠까지 방문한다면 JR 패스가 더 경제적이기 시작합니다. japanrailpass.net에서 ${OWN}에 확인했습니다.`,
  },
];

const topPrep = [
  withKlookLocale(tokyoOsakaSameDayPrep[0], LOCALE, {
    label: "우메다·오사카역 주변 호텔",
    ctaLabel: "클룩에서 오사카역 주변 호텔 보기 →",
    why: "우메다는 신오사카에서 미도스지선으로 두 정거장이라 승강장에서 호텔까지 빠르게 이동할 수 있습니다. 신칸센 도착일 밤으로 예약하세요.",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[1], LOCALE, {
    label: "오사카 주유패스(1일 / 2일)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "신오사카를 나서는 순간부터 오사카 메트로와 시내버스를 탈 수 있고, 같은 날 오사카성 관람과 리버 크루즈 이용에도 사용할 수 있습니다.",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[2], LOCALE, {
    label: "당일 수하물 배송(도쿄 권역 호텔 → 오사카 권역 호텔)",
    ctaLabel: "당일 수하물 배송 보기 →",
    why: "도카이도 신칸센에서 세 변의 합이 161~250cm인 짐은 대형 수하물 공간이 있는 좌석이 필요합니다. 호텔에서 캐리어를 보내면 오사카에서 받을 수 있습니다. 두 호텔 모두 배송 가능 대상인지 상품 페이지에서 확인하세요.",
  }),
  withKlookLocale(tokyoOsakaSameDayPrep[3], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "smartEX QR 티켓과 예약 변경, 지연 안내는 모두 휴대폰으로 확인하므로 도쿄역에 도착하기 전에 모바일 데이터가 필요합니다.",
  }),
];

/** jtk-20261204-04: Umeda hotels (6.5%), Osaka Amazing Pass (5%), eSIM (20%) as same-day cards. */
const sameDayCards: KlookSameDayCard[] = [
  { ...topPrep[0], kind: "호텔" },
  { ...topPrep[1], kind: "패스" },
  { ...topPrep[3], kind: "eSIM" },
];

const fareTablePrep = [
  withKlookLocale(tokyoOsakaFareTablePrep[0], LOCALE, {
    label: "오사카성, 우메다 스카이 빌딩, 톤보리 리버 크루즈 일일 투어",
    ctaLabel: "오사카 일일 투어 보기 →",
    why: "오사카성, 우메다 전망대, 톤보리 리버 크루즈를 하나의 가이드 투어로 둘러봅니다. 도착 다음 날 아침이나 도쿄에서 이른 시간대의 노조미를 타고 도착한 날에 이용하기 좋습니다.",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[1], LOCALE, {
    label: "오사카 주유패스(1일 / 2일)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "신오사카를 나서는 순간부터 오사카 메트로와 시내버스를 탈 수 있고, 같은 날 오사카성 관람과 리버 크루즈 이용에도 사용할 수 있습니다.",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[2], LOCALE, {
    label: "유니버설 스튜디오 재팬 주변 호텔(유니버설 시티)",
    ctaLabel: "클룩에서 유니버설 시티 호텔 보기 →",
    why: "오사카에 가는 이유가 USJ라면 테마파크 입구까지는 유니버설시티역에서 걸어서 약 5분입니다. 신칸센 좌석을 예매할 때 도착일 밤의 객실도 함께 예약하세요.",
  }),
  withKlookLocale(tokyoOsakaFareTablePrep[3], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "smartEX QR 티켓과 예약 변경, 지연 안내는 모두 휴대폰으로 확인하므로 도쿄역에 도착하기 전에 모바일 데이터가 필요합니다.",
  }),
];

const arrivalPrep = [
  withKlookLocale(tokyoOsakaArrivalPrep[0], LOCALE, {
    label: "도톤보리 낮 맛집 투어",
    ctaLabel: "음식 투어 보기 →",
    why: "투어 시간은 11:00~14:00이며, 도쿄에서 08:00쯤까지 출발하는 열차를 타면 투어에 맞춰 도착하고 오후 시간도 남습니다.",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[1], LOCALE, {
    label: "오사카 주유패스(1일 / 2일)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "신오사카를 나서는 순간부터 오사카 메트로와 시내버스를 탈 수 있고, 같은 날 오사카성 관람과 리버 크루즈 이용에도 사용할 수 있습니다.",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[2], LOCALE, {
    label: "우메다·오사카역 주변 호텔",
    ctaLabel: "클룩에서 오사카역 주변 호텔 보기 →",
    why: "좌석과 함께 객실을 예약하면 탈 열차와 도착하는 날 밤의 숙소가 한 번에 정해집니다.",
  }),
  withKlookLocale(tokyoOsakaArrivalPrep[3], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "smartEX 좌석 변경이나 지연 안내 확인은 휴대폰으로 하므로 도쿄역에 도착하기 전에 모바일 데이터가 필요합니다.",
  }),
  withKlookLocale(luggageDeliveryCards.tokyoToOsakaFlyHome, LOCALE, {
    label: "수하물 배송(오사카·교토 호텔 ⇔ 간사이 공항)",
    ctaLabel: "호텔 → 간사이 공항 배송 보기 →",
    why: "간사이 공항에서 귀국한다면 출국일 아침에도 같은 방식으로 짐을 먼저 보낼 수 있습니다. 오사카나 교토의 호텔에서 캐리어를 미리 보내고 간사이 공항에서 받을 수 있습니다.",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "수하물 배송 이용 방법(영어)" },
  }),
];

const stayAreas = [
  withKlookLocale(tokyoOsakaArrivalStayAreas[0], LOCALE, {
    area: "오사카 우메다",
    why: "신오사카에서 미도스지선으로 두 정거장이고 오사카역과 이어져 있어, 돌아갈 때도 열차를 이용한다면 편리한 숙박 지역입니다.",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[1], LOCALE, {
    area: "오사카 난바",
    why: "신오사카에서 미도스지선을 타고 환승 없이 갈 수 있으며, 도톤보리는 걸어서 갈 수 있고 간사이 공항행 난카이선의 출발역이 있습니다.",
  }),
  withKlookLocale(tokyoOsakaArrivalStayAreas[2], LOCALE, {
    area: "오사카 덴노지",
    why: "미도스지선에서 관광객이 주로 이용하는 구간의 남쪽 끝이며, 간사이 공항에서 출국한다면 JR 특급 하루카가 정차하는 역입니다.",
  }),
];

const tourPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "오사카 도톤보리 낮 맛집 투어",
    desc: "11:00~14:00에 진행되는 2~10명 규모의 3시간 도보 그룹 투어로, 쿠시카쓰, 다코야키, 이자카야의 제철 점심 세트, 현지 디저트가 포함됩니다",
  }),
  withKlookLocale(osakaAmazingPass, LOCALE, {
    title: "오사카 주유패스(1일 / 2일)",
    desc: "오사카 메트로와 시내버스를 무제한으로 타고 40곳 이상의 시설에 무료로 입장하는 디지털 패스입니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄 오사카 신칸센" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function LastChecked({ date, sources }: { date: string; sources: { label: string; href?: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      <strong>최종 확인: {date}</strong>.{" "}
      {sources.map((s, i) => (
        <span key={s.label}>
          {i > 0 ? ", " : ""}
          {s.href ? (
            <a href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ) : (
            s.label
          )}
        </span>
      ))}
    </p>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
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
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : c === 1 ? styles.tdPrice : undefined}
                    style={{ fontSize: c === 0 ? "0.88rem" : "0.85rem" }}
                  >
                    {cell}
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

export default function KoTokyoToOsakaShinkansenPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            노조미, 히카리, 고다마의 좌석별 가격, 신칸센 소요 시간, JR 패스가 이득인지, 그리고 어디서 예매할지를 정리합니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "JR 공식 요금(확인일 표기)", "JR 패스 손익분기점", "예매 방법 비교"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>도쿄 오사카 신칸센 요금</strong>은 도쿄–신오사카 노조미 보통차 지정석 편도 <strong>{WINDOW_NOZOMI}</strong>(JR의 smartEX에서는{" "}
            {SMART_NOZOMI})이고, 소요 시간은 <strong>약 2시간 27분</strong>(2시간 21분~2시간 30분)입니다. <strong>오사카 → 도쿄도 요금과
            소요 시간이 같고</strong>, 지정석은 <strong>승차 1개월 전 오전 10:00</strong>부터 예매할 수 있습니다. 공식
            승차권 중 가장 저렴한 상품은 smartEX의 EX 하야토쿠 7이며, 승차일 7일 전까지 히카리·고다마를 예약하면 <strong>{HAYATOKU7}</strong>입니다(노조미는
            EX 하야토쿠 21로 {HAYATOKU21}). 세 열차의 자유석 요금은 모두 {NON_RESERVED}입니다. JR 패스로는 히카리를 탈 수 있지만 노조미는{" "}
            {NOZOMI_TICKET} 티켓 없이 탈 수 없으므로, 왕복 1회라면 편도 승차권을 각각 구매하는 것이 더 저렴합니다.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-12-18(smartEX 지정석 요금표, JR 도카이 보도자료, JR 도카이 열차 운행 정보 양방향,{" "}
            <a href="https://global.jr-central.co.jp/en/nozomi/" target="_blank" rel="noopener noreferrer">
              JR 도카이 노조미 안내(판매 개시 10:00)
            </a>
            ).
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>노조미 지정석 가격</p>
                <p className={styles.verdictStatValue}>{WINDOW_NOZOMI}, smartEX {SMART_NOZOMI}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>노조미 소요 시간</p>
                <p className={styles.verdictStatValue}>보통 2시간 27분, 최단 2시간 21분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 저렴한 좌석</p>
                <p className={styles.verdictStatValue}>7일 전 예약 {HAYATOKU7}, 자유석 {NON_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR 패스로 노조미 탑승</p>
                <p className={styles.verdictStatValue}>{NOZOMI_TICKET} 티켓 필요</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 같은 주에 히로시마, 가나자와, 도호쿠 일정이 없다면 가는 편과 오는 편의 노조미 지정석을 각각 예매하세요.
              smartEX 편도 승차권 2장은 ¥29,040이고, 가장 저렴한 7일 패스는 {JR_PASS_ONLINE}입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 도쿄 → 오사카 티켓 보기 →
              </KlookLink>
              <JbtButton route="tokyoOsaka" locale="ko" />
            </div>
          </div>
        </div>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄 오사카 신칸센 요금은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            노조미 지정석은 편도 {WINDOW_NOZOMI}, smartEX에서는 {SMART_NOZOMI}이고(성인 1명, 평상시), smartEX 조기 예매 요금은
            최저 {HAYATOKU7}입니다. 자유석은 세 열차 모두 {NON_RESERVED}이며 이용 시즌에 관계없이 같습니다. 일반 지정석 요금은 성수기에
            ¥200, 최성수기에 ¥400 비싸고 비수기에는 ¥200 저렴하며, EX 하야토쿠는 판매일이면 언제나 요금이 같습니다. 아래 요금은
            오사카 → 도쿄 방향에도 그대로 적용됩니다.
          </p>
          <Table
            head={["열차", "도쿄 → 신오사카", "자유석", "지정석(역 / smartEX)", "그린석", "JR 패스 이용"]}
            rows={fareRows.map((r) => [r.train, r.time, r.nonReserved, r.reserved, r.green, r.pass])}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "JR 도카이 도카이도 신칸센", href: "https://global.jr-central.co.jp/en/" },
              { label: "JR 도카이·JR 서일본 보도자료, 2026년 10월 16일(역 요금)", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "smartEX 지정석 요금(PDF)", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "smartEX 서비스", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "EX 하야토쿠 7", href: "https://smart-ex.jp/en/product/hayatoku7/" },
              { label: "EX 하야토쿠 21", href: "https://smart-ex.jp/en/product/hayatoku21/" },
              { label: "JR 도카이 열차 운행 정보", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            소요 시간은 JR 도카이 시각표 데이터에서 2026년 11월 30일 도쿄발 신오사카행 열차의 최단 및 최장 소요 시간입니다. 히카리 및
            그린카 승차권의 역 구매 요금은 JR 도카이 보도자료의 요금표로 계산했으며, 각각 smartEX 가격보다 ¥200 비쌉니다. EX 하야토쿠는
            열차마다 좌석 수가 한정되어 있고 1개월 전부터 판매하며, 성수기 제외일(골든위크, 오봉, 연말연시)에는 판매하지
            않습니다. 클룩 가격은 날짜에 따라 달라지므로 여기에 적지 않았습니다.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            2026년의 새 좌석: 2026년 10월 1일부터 도카이도·산요 신칸센 일부 열차(2026년 10월 기준 하루 12편 정도, 상하행 합계)에 그린카보다
            위 등급인 개인실 <strong>Supreme Class Cabin</strong>(7호차 1~2인, 10호차 1인)이 도입되었고, 도쿄–신오사카 노조미 평상시 smartEX
            가격은 10호차 {SUPREME_10}, 7호차 {SUPREME_7}입니다. 1년 전 예약은 안 되며 승차 1개월 전 10:00부터 판매합니다(
            <a href="https://jr-central.co.jp/news/release/_pdf/000045683.pdf" target="_blank" rel="noopener noreferrer">
              JR 도카이·JR 서일본 2026년 6월 17일 보도자료
            </a>
            ,{" "}
            <a href="https://smart-ex.jp/en/reservation/reserve_smart/supremeclass/" target="_blank" rel="noopener noreferrer">
              smartEX Supreme Class
            </a>
            , {RECHECK} 확인).
          </p>
          <ShinkansenWhereToBuy route="tokyoOsaka" locale="ko" />
          {/* jtk-20261218-R03: Japan Bullet Train (¥1,000 per booking) as the main button beside Klook, same-day cards under it. */}
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <JbtButton route="tokyoOsaka" locale="ko" />
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩 도쿄 → 오사카 티켓 →
            </KlookLink>
          </div>
          {/* jtk-20261204-04 (moved here 18 Dec): Umeda hotels 6.5%, Osaka Amazing Pass 5%, eSIM 20%. */}
          <KlookSameDayCards heading="신칸센 좌석과 함께 예약해 두면 좋은 것" cards={sameDayCards} locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>오사카 → 도쿄</span>
          <h2 className={styles.sectionTitle}>오사카에서 도쿄 신칸센은 요금이 같나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            네, 같습니다. 신오사카 → 도쿄 노조미 지정석도 {WINDOW_NOZOMI}(smartEX {SMART_NOZOMI}), 자유석 {NON_RESERVED}이고, 소요 시간도
            2시간 21분~2시간 30분(중앙값 2시간 27분)으로 도쿄 → 신오사카와 같습니다. 오사카 쪽 출발역은 오사카역이 아니라 신오사카역이며,
            우메다에서 미도스지선으로 두 정거장입니다.
          </p>
          <Table
            head={["방향", "노조미 지정석(역 / smartEX)", "자유석", "노조미 소요 시간", "노조미 첫차·막차(12월 18일)"]}
            rows={[
              ["결론: 양방향 같은 요금·같은 시간", `${WINDOW_NOZOMI} / ${SMART_NOZOMI}`, NON_RESERVED, "약 2시간 27분", "06:00부터 밤 9시대까지"],
              ["도쿄 → 신오사카", `${WINDOW_NOZOMI} / ${SMART_NOZOMI}`, NON_RESERVED, "2시간 21분~2시간 30분", "06:00, 21:30"],
              ["신오사카 → 도쿄", `${WINDOW_NOZOMI} / ${SMART_NOZOMI}`, NON_RESERVED, "2시간 21분~2시간 30분", "06:00, 21:24"],
            ]}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "smartEX 지정석 요금(PDF)", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "JR 도카이 열차 운행 정보(2026년 12월 18일 시각표, 양방향)", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            막차 시각은 요일에 따라 달라지므로 이용 날짜의 시각표를 확인하세요. 오사카에서 출발해 교토에 들른다면{" "}
            <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              교토 도쿄 신칸센 가이드
            </Link>
            에 교토 출발 요금이 있습니다.
          </p>
        </section>

        <KlookTripPrep
          headingLevel={3}
          label="오사카 도착일"
          heading="오사카 도착일에 이용할 상품"
          intro="신칸센 이동은 하루 중 2시간을 차지할 뿐입니다. 도쿄를 출발하기 전에 남은 일정을 위해 준비할 네 가지입니다. 첫날 가이드 투어, 오사카 시내 교통 패스, 테마파크가 목적이라면 USJ 입구 근처 호텔, 그리고 휴대폰의 모바일 데이터입니다."
          items={fareTablePrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>소요 시간</span>
          <h2 className={styles.sectionTitle}>노조미·히카리·고다마는 시간이 얼마나 다른가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            노조미가 약 2시간 27분으로 가장 빠르고, 히카리는 2시간 39분~3시간 6분, 모든 역에 정차하는 고다마는 3시간 42분~3시간 54분이
            걸립니다. 자유석 요금은 세 열차 모두 {NON_RESERVED}로 같고, 지정석은 노조미가 ¥320 비쌉니다. 세 열차 모두 환승 없이 도쿄와
            신오사카를 잇습니다.
          </p>
          <Table
            head={["열차", "도쿄 → 신오사카", "신오사카 → 도쿄", "하루 편수(하행 / 상행)", "요금(역 기준)"]}
            rows={speedRows.map((r) => [r.train, r.west, r.east, r.count, r.fare])}
          />
          <LastChecked
            date={RECHECK_ISO}
            sources={[
              { label: "JR 도카이 열차 운행 정보(2026년 12월 18일 시각표, 양방향)", href: "https://traininfo.jr-central.co.jp/shinkansen/sp/en/" },
              { label: "smartEX 지정석 요금(PDF)", href: "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf" },
              { label: "JR 도카이·JR 서일본 보도자료(역 요금)", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
            ]}
          />
          <Table
            head={["항목", "내용", "의미", "출처"]}
            rows={frequencyRows.map((r) => [r.item, r.value, r.detail, r.source])}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            편수와 소요 시간은 2026년 12월 18일(금) JR 도카이 시각표 데이터의 도쿄역·신오사카역 출발 열차 전체를 집계했습니다. 같은 데이터에서 2026년
            11월 21일(토)에는 노조미가 160편이었으므로 주말과 휴일에는 더 많이 운행합니다. 수하물 규정과 신칸센 전반은{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              처음 타는 사람을 위한 신칸센 가이드(영어)
            </Link>
            에 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>JR 패스</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카로 이동할 때 JR 패스가 더 저렴한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            왕복 1회라면 이득이 아닙니다. smartEX 노조미 지정석 2장은 ¥29,040이고, 가장 저렴한 7일 패스는 {JR_PASS_ONLINE}입니다.
            패스로 히카리와 고다마는 탈 수 있지만, 노조미는 탈 때마다 {NOZOMI_TICKET}의 별도 티켓이 필요하며 이 티켓은 승차 1개월
            전부터 일본의 JR 역에서만 판매합니다.
          </p>
          <Table
            head={["질문", "답", "비용"]}
            rows={passRows.map((r) => [r.item, r.answer, r.cost])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "japanrailpass.net 가격", href: "https://japanrailpass.net/en/purchase/price/" },
              { label: "japanrailpass.net 노조미·미즈호 티켓", href: "https://japanrailpass.net/en/use/special-ticket/" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            14일, 21일 보통차 패스는 온라인 ¥80,000, ¥100,000, 여행사 ¥84,000, ¥105,000입니다.{" "}
            <Link href="/guides/transport/jr-pass-guide" style={linkStyle}>
              JR 패스 가격 가이드(영어)
            </Link>
            에서 2026년 10월 가격 인상과 내 일정 구간별 손익분기점을 확인할 수 있습니다. 가나자와를 경유해 이동한다면{" "}
            <Link href="/ko/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              호쿠리쿠 아치 패스
            </Link>
            로 7일 동안 호쿠리쿠 신칸센과 선더버드를 이용해 도쿄에서 오사카까지 갈 수 있지만, 도카이도 신칸센에는 사용할 수
            없습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JAPAN RAIL PASS(7/14/21일) →
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 편도 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>신칸센 vs 비행기 vs 야간버스</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카까지 신칸센, 비행기, 야간버스 중 무엇이 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대부분의 여행객에게는 신칸센을 추천합니다. 도쿄역에서 신오사카까지 2시간 27분이고 출발지와 도착지에서 공항까지 따로 이동할 필요가 없습니다. 가장 저렴한 방법은
            요금이 ¥3,300부터이고 약 8시간 30분이 걸리는 JR 야간버스이며, 비행기를 이용하면 하네다 공항까지의 이동과 이타미 또는 간사이 공항에서 시내까지의 이동이 추가됩니다.
          </p>
          <Table
            head={["선택지", "소요 시간", "비용(성인 1명, 편도)", "도심에서 도심까지", "출처와 확인일"]}
            rows={altRows.map((r) => [r.option, r.time, r.cost, r.centre, r.source])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "smartEX 서비스", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "니시니혼 JR 버스 도쿄 ⇔ 오사카 요금", href: "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html" },
              { label: "JR 버스 간토 드림호 시각표(PDF)", href: "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf" },
              { label: "ANA 도쿄 → 오사카 항공편", href: "https://www.ana.co.jp/en-jp/flights-from-tokyo-to-osaka" },
            ]}
          />
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            버스 요금은 운행 회사가 날짜별로 정합니다. 버스 시각은 JR 버스 간토 시각표의 도쿄역 → 오사카역 노선에서 가장 이른 시간대의 운행편입니다.
            ANA 페이지에 표시된 금액은 최근 48시간 이내에 확인된 왕복 요금이며, 보장된 가격이 아닙니다.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            가는 길에 교토에 들른다면{" "}
            <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              도쿄에서 교토 가는 법
            </Link>
            에서 그 구간의 버스와 열차를 비교하고,{" "}
            <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              교토 도쿄 신칸센 가이드
            </Link>
            에서 돌아오는 길을 다룹니다. 다른 구간은{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              신칸센 티켓 구매 방법(영어)
            </Link>
            표에서 smartEX, 역, 클룩, JR 패스를 큰 짐 좌석 규정과 함께 비교합니다.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            도쿄에서 오사카로 가는 길에 나고야에 들를 수 있나요?
          </h3>
          <p className={styles.bodyText}>
            이동 거리가 100km를 넘는 기본 운임 승차권이라면 가능합니다. JR 도카이는 출발역과 도착역 사이의 역에서 도중하차(개찰구를 나갔다가
            다시 들어오는 것)를 허용하며, 되돌아가는 것은 안 됩니다. 신칸센 특급권으로는 도중하차할 수 없으므로 도쿄 → 나고야와
            나고야 → 신오사카 구간의 특급권을 각각 구매하세요. smartEX에서는 도중하차가 불가능하며, 도중하차하면 이용하지 않은 나머지 구간의 승차권은 무효가 됩니다. JR
            도카이의{" "}
            <a href="https://global.jr-central.co.jp/en/tickets/type/stopovers.html" target="_blank" rel="noopener">
              도중하차 안내 페이지
            </a>
            와 smart-ex.jp에서 2026년 11월 13일에 확인한 규정입니다. 나고야에서 보낼 하루는{" "}
            <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>
              도쿄 나고야 신칸센 가이드
            </Link>
            에 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>티켓</span>
          <h2 className={styles.sectionTitle}>도쿄 오사카 신칸센은 어떻게 예매하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            가장 저렴한 지정석 가격, 무료 변경, 별도의 승차권 수령이 필요 없는 QR 티켓을 원하면 smartEX, 이미 일본에 있으며 당일 이동한다면 역 승차권 발매기나 매표소,
            여행의 다른 예약과 한 번에 결제하고 싶다면 클룩을 이용하세요. smartEX에서는 승차일 1년 전 5:30부터 출발 4분 전까지 승차권을 예매할 수 있으며,
            좌석은 1개월 전 8:00 이후에 확정됩니다.
          </p>
          <Table
            head={["구매처", "가격", "승차권 종류 및 수령 방법", "변경과 환불", "대형 수하물 공간이 있는 좌석"]}
            rows={bookingRows.map((r) => [r.route, r.price, r.ticket, r.cancel, r.bag])}
          />
          <LastChecked
            date={OWN_ISO}
            sources={[
              { label: "smartEX 서비스", href: "https://smart-ex.jp/en/product/plan/service/" },
              { label: "smartEX 특대 수하물", href: "https://smart-ex.jp/en/entraining/oversized-baggage/" },
              { label: "JR 도카이 특대 수하물", href: "https://global.jr-central.co.jp/en/info/oversized-baggage/" },
              { label: "JR 도카이·JR 서일본 보도자료(역 요금)", href: "https://jr-central.co.jp/news/release/_pdf/000046069.pdf" },
              { label: "japanrailpass.net 노조미·미즈호 티켓", href: "https://japanrailpass.net/en/use/special-ticket/" },
              { label: "클룩 도쿄 → 오사카 철도 페이지(규정은 결제 화면에 표시)" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 열차와 좌석 등급 고르기 →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            도쿄 오사카 신칸센은 언제부터 예매할 수 있나요?
          </h3>
          <p className={styles.bodyText}>
            승차일 1개월 전(전월 같은 날) 오전 10:00부터입니다. 역 매표소·발매기와 온라인 모두 같은 시각에 지정석 판매가 시작됩니다.
            smartEX는 1년 전 5:30부터 신청할 수 있지만 1년 전 예약 좌석 수는 열차마다 한정되어 있고, 열차와 좌석은 1개월 전 8:00 이후에
            확정되어 이메일로 안내됩니다. Supreme Class는 1년 전 예약 대상이 아니며 1개월 전 10:00부터 판매합니다.{" "}
            <a href="https://global.jr-central.co.jp/en/nozomi/" target="_blank" rel="noopener noreferrer">
              JR 도카이 노조미 안내
            </a>
            와{" "}
            <a href="https://smart-ex.jp/en/product/plan/service/" target="_blank" rel="noopener noreferrer">
              smartEX 서비스
            </a>
            에서 {RECHECK}에 확인했습니다.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            도쿄 오사카 신칸센은 미리 예매해야 하나요?
          </h3>
          <p className={styles.bodyText}>
            평소에는 미리 예매할 필요가 없지만 다음 기간에는 사전 예매가 필요합니다. 이 기간에는 노조미가 전 좌석 지정석으로 운영되므로 당일에는 노조미 자유석을
            이용할 수 없으며, 아침 시간대 열차의 좌석부터 매진됩니다. 히카리와 고다마에는 자유석 차량이 있지만, JR은 매우 혼잡할 수 있다고
            안내합니다. JR 도카이 사이트에서 {EARLIER}에 확인했습니다.
          </p>
          <ul className={styles.pickList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}>
                <span className={styles.proIcon}>▸</span>
                <span><strong>{period}</strong></span>
              </li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            그 밖의 기간에 미리 예매해야 하는 경우는 세 가지뿐입니다. 세 변의 합이 161~250cm인 짐은 대형 수하물 공간이 있는 지정석이
            필요하며(해당 좌석을 예약하지 않고 타면 ¥1,000, 250cm를 넘는 짐은 반입 불가), 정해진 환승 일정이 있을 때, 그리고 후지산을 보고 싶을
            때입니다. 자유석 차량에서는 두 좌석 모두 지정할 수 없습니다. JR 도카이의{" "}
            <a href="https://global.jr-central.co.jp/en/info/oversized-baggage/" target="_blank" rel="noopener noreferrer">
              특대 수하물 안내 페이지
            </a>
            에서 {OWN}에 확인한 규정입니다.
          </p>
          <p className={styles.bodyText}>
            좌석보다 캐리어가 문제라면 짐을 따로 보낼 수 있습니다. 클룩의 LuggAgent 당일 배송은 도쿄 권역 호텔에서 오사카 권역
            호텔로 짐을 옮깁니다. 예약 전에 두 호텔이 모두 대상인지, 오전 수하물 접수 마감 시간이 언제인지 상품 페이지에서
            확인하세요. 더 느리고 저렴한 방법은 야마토 운수의 다큐빈(TA-Q-BIN)이며, 크기별 요금은{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>
              일본 수하물 배송 가이드(영어)
            </Link>
            에 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={LUGGAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              도쿄 → 오사카 당일 수하물 배송 →
            </KlookLink>
          </div>

        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>후지산 전망 좌석</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카로 갈 때 후지산은 어느 쪽 좌석에서 보이나요?</h2>
          <p className={styles.bodyText}>
            서쪽으로 갈 때 진행 방향 오른쪽입니다. 보통차는 <strong>E석</strong>, 그린카는 <strong>D석</strong>으로, JR 도카이
            공식 안내서에서 추천하는 좌석입니다. smartEX 좌석 배치도에서 고르거나 매표소에서 요청하세요. 후지산을 볼 수 있는지는 날씨에 따라
            달라지며, JR 도카이는 후지산이 보이지 않을 수 있다고 안내합니다.{" "}
            <a href="https://global.jr-central.co.jp/en/goldenroute/shinkansen/" target="_blank" rel="noopener noreferrer">
              JR 도카이 Shinkansen Perfect Guide
            </a>
            에서 {EARLIER}에 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>요금 인상</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카까지 신칸센 요금이 오르나요?</h2>
          <p className={styles.bodyText}>
            2027년부터 오릅니다. JR 도카이와 JR 서일본은 2026년 10월 16일, <strong>2027년 7월 1일 이후 구매하는 티켓</strong>부터
            노조미 지정석 요금을 인상해 도쿄–신오사카 구간 요금이 {WINDOW_NOZOMI}에서 <strong>¥15,420</strong>이 된다고 발표했습니다. 그린카 요금은
            2027년 12월 15일 이후 탑승분부터 ¥19,590에서 <strong>¥23,290</strong>이 됩니다. 자유석 요금은 바뀌지 않으며, 그 전에
            예매한 승차권에는 인상 요금이 적용되지 않습니다. 보도자료에는 역 구매 요금만 있고 smartEX 요금은 없습니다. {EARLIER} 확인.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도착</span>
          <h2 className={styles.sectionTitle}>신칸센으로 도착한 뒤 오사카 어디에 묵어야 하나요?</h2>
          <p className={styles.bodyText}>
            신오사카에서 미도스지선으로 가는 우메다나 난바입니다. 신칸센은 오사카역까지 가지 않으므로 어느 곳에 묵든 마지막에는
            지하철로 이동해야 합니다. 우메다는 두 정거장, 난바까지는 같은 노선으로 몇 정거장 더 가면 됩니다. 지역 비교는{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>
              오사카 숙소 지역 가이드(영어)
            </Link>
            에 자세히 정리했습니다. 오전 중에 도착한다면 1일 {PRICES.osakaAmazingPass.adult}의 오사카 주유패스로 지하철과 관광지를
            이용할 수 있습니다(운영사 가격, {dateLabel(PRICES.osakaAmazingPass.checked, LOCALE)} 확인).{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              오사카 주유패스 손익분기점 표(영어)
            </Link>
            에서 계산을 확인하고,{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>
              오사카 2일 일정(영어)
            </Link>
            으로 그다음 일정을 짤 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              오사카 주유패스 →
            </KlookLink>
            <KlookLink href={FOOD_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              도톤보리 음식 투어 →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="미도스지선 근처 오사카 호텔"
          intro="세 지역 모두 신오사카에서 미도스지선으로 이어지므로, 교통편보다는 도착 후 일정에 맞춰 숙소를 고르면 됩니다."
          areas={stayAreas}
          mapPlace="umeda"
        />

        <KlookTripPrep
          label="신칸센과 함께 예약"
          heading="도착하는 날 예약할 것"
          intro="이날의 열차 이동은 JR 신칸센으로 해결됩니다. 도착 후 준비할 것은 점심, 시내 이동 수단, 숙소, 휴대폰의 모바일 데이터, 그리고 간사이에서 귀국한다면 출국일 아침의 수하물 배송입니다."
          items={arrivalPrep}
        />

        <KlookTourPicks
          heading="도착일 오후에 이용할 추천 상품"
          intro="점심때쯤 도착한다면 이 두 가지 상품으로 남은 하루 일정을 즐길 수 있습니다. 날짜별 예약 가능 여부와 현재 가격은 상품 페이지에서 확인하세요."
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>탑승 전</span>
          <h2 className={styles.sectionTitle}>탑승 전에 미리 준비할 것</h2>
          <p className={styles.bodyText}>
            모바일 데이터입니다. smartEX QR 티켓과 예약 변경, 지연 안내는 모두 휴대폰으로 확인하고, 신오사카역에서 내리면 바로 지도가
            필요합니다.{" "}
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
              클룩 eSIM 보기 →
            </KlookLink>{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>
              일본 eSIM 추천 가이드
            </Link>
            에서 다른 선택지와 비교했습니다.
          </p>
        </section>

        <Related
          items={[
            { href: "/guides/attractions/japan-first-time-itinerary", title: "일본 첫 여행 일정(2026): 9일 일정(영어)" },
            { href: "/guides/transport/shinkansen-guide", title: "신칸센 가이드 2026: 티켓, 패스, 처음 타는 사람을 위한 팁(영어)" },
            { href: "/ko/guides/transport/tokyo-to-kyoto", title: "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법" },
            { href: "/ko/guides/transport/kyoto-to-tokyo-shinkansen", title: "교토 도쿄 신칸센 2026: 가격, 소요 시간, 예매 방법" },
            { href: "/ko/guides/transport/tokyo-to-nagoya-shinkansen", title: "도쿄 나고야 신칸센 가격 2026: 11,100엔·1시간 33분" },
            { href: "/guides/transport/jr-pass-guide", title: "JR 패스 가격 2026: 10월 1일 새 가격과 이득인 경우(영어)" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>신칸센 좌석을 예매하고 오사카 일정을 준비하세요</h2>
            <p className={styles.ctaBannerDesc}>
              후지산을 보려면 E석, 큰 짐이 있다면 대형 수하물 공간이 있는 지정석, JR 패스가 있다면 히카리를 고르세요.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                도쿄 → 오사카 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
