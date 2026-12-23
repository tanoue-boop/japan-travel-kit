// Mirrors the English page (pages/guides/attractions/tokyo-sightseeing-bus-tour.tsx) as of
// 2026-12-22 (task jtk-20261223-TR01): same sections, tables, FAQ and Klook / GetYourGuide blocks in
// the same order, every figure unchanged (SKY HOP BUS ¥4,800 / ¥7,000, 3 routes and 19 stops from the
// operator's 1 June 2026 brochure timetable; Hato Bus English courses ¥6,300–¥15,000 and the open-top
// drive ¥2,200–¥2,400, read 14 Dec 2026). Title terms: 도쿄 시티투어 버스, 하토버스(Hato Bus),
// 도쿄 버스 투어, 예약 (Naver / Google Korea, checked 22 Dec 2026). SKY HOP BUS is written
// 스카이 홉 버스 after its first mention; the open-top double-decker is 2층 오픈탑 버스.
// No Klook ad id of its own: the spare list in data/klook-adids.json was empty on 22 Dec 2026.
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  TRAIL_BASE,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import type { GygListing } from "../../../../lib/gyg-links";
import {
  hatoBusAfternoonTour,
  hatoBusMorningTour,
  klookEsim,
  skyhopBusDayTicket,
  skyhopHopOnHopOffBus,
  tokyoBusTourTripPrep,
  tokyoOpenTopBusSightseeing,
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tokyo-sightseeing-bus-tour";
const TITLE = "도쿄 시티투어 버스 2026: 하토버스·스카이 홉 버스 예약";
const H1 = "도쿄 시티투어 버스·도쿄 버스 투어 2026: 스카이 홉 버스와 하토버스(Hato Bus) 가격·예약 비교";
const DESC =
  "도쿄 시티투어 버스: 2층 오픈탑 버스 1일권 ¥4,800, 하토버스(Hato Bus) 도쿄 버스 투어 ¥6,300~¥15,000과 예약 방법.";
const GYG_SLUG = "ko-tokyo-sightseeing-bus-tour";

const CHECKED = dateLabel("2026-12-14", LOCALE);
const HATO_EN_URL = "https://www.hatobus.com/v01/en/course";
const HATO_AE301_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE301";
const HATO_AE302_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE302";
const HATO_AE305_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE305";
const HATO_AE308_URL = "https://www.hatobus.co.jp/course/2026/winter-early-spring/AE308";
const HATO_AE301_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE301";
const HATO_AE308_2027_URL = "https://www.hatobus.co.jp/course/2027/winter-early-spring/AE308";
const HATO_OPENTOP_URL = "https://www.hatobus.co.jp/feature/opentopbus";
const SKYHOP_URL = "https://skyhopbus.com/";
const SKYHOP_FAQ_URL = "https://skyhopbus.com/faq/";
const SKYHOP_BUSES_URL = "https://skyhopbus.com/bus_introduction";
const SKYHOP_BROCHURE_URL = "https://skyhopbus.com/other_services/p/digital%20brochure";
const SKYHOP_NEWS_URL = "https://skyhopbus.com/news";
const METRO_URL = "https://www.tokyometro.jp/en/ticket/travel/index.html";

const gygTokyoHopOnHopOff: GygListing = {
  title: "도쿄 홉온 홉오프·버스 투어",
  what: "GetYourGuide의 도쿄 홉온 홉오프 카테고리로, 스카이 홉 버스 티켓과 오픈탑 순환 버스를 한 목록에서 볼 수 있습니다",
  url: "https://www.getyourguide.com/tokyo-l193/hop-on-hop-off-tours-tc9/",
};

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const skyhopDay = withKlookLocale(skyhopBusDayTicket, LOCALE, {
  title: "스카이 홉 버스 1일권 / 2일권(Klook)",
  desc: "레드(아사쿠사, 스카이트리), 블루(도쿄 타워, 오다이바, 긴자), 그린(신주쿠, 시부야) 3개 노선을 모두 탈 수 있는 오픈탑 홉온 홉오프 티켓으로, 마루노우치 미쓰비시 빌딩 매표소나 버스 안에서 교환합니다",
});
const skyhopOther = withKlookLocale(skyhopHopOnHopOffBus, LOCALE, {
  title: "도쿄 홉온 홉오프 버스(스카이 홉 버스)",
  desc: "아사쿠사, 오다이바, 롯폰기·시부야 코스를 오가는 오픈탑 홉온 홉오프 티켓",
});
const hatoMorning = withKlookLocale(hatoBusMorningTour, LOCALE, {
  title: "하토버스 영어 반나절 투어(오전)",
  desc: "하토버스 영어 반나절 코스의 오전 출발로, 도쿄역 또는 신주쿠역에서 출발할 수 있습니다",
});
const hatoAfternoon = withKlookLocale(hatoBusAfternoonTour, LOCALE, {
  title: "하토버스 영어 반나절 투어(오후)",
  desc: "도쿄역에서 출발해 고쿄, 도쿄 타워, 아사쿠사 센소지를 영어 가이드와 함께 도는 하토버스 오후 코스로, 약 18:00에 돌아옵니다",
});
const dayBusTour = withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
  title: "도쿄 관광버스 1일 투어",
  desc: "고쿄 정원, 아사쿠사, 도쿄 스카이트리를 다국어 음성 안내와 함께 도는 가이드 투어",
});
const openTopLoop = withKlookLocale(tokyoOpenTopBusSightseeing, LOCALE, {
  title: "도쿄 오픈탑 관광버스(70분)",
  desc: "도쿄역, 마루노우치, 아카사카, 메이지 신궁 외원, 롯폰기, 도쿄 타워, 긴자를 지나는 70분 오픈탑 순환 버스로, 6개 언어 녹음 안내가 있습니다",
});
const subway = withKlookLocale(tokyoSubwayTicket, LOCALE);
const esim = withKlookLocale(klookEsim, LOCALE);

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "도쿄역·마루노우치 주변 호텔",
    ctaLabel: "Klook에서 호텔 요금 보기 →",
    why: "하토버스 영어 투어와 스카이 홉 버스 모두 도쿄역 마루노우치 쪽에서 출발하므로, 이 주변에 묵으면 08:20 집합 장소까지 걸어서 금방 갈 수 있습니다.",
  },
  {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    ctaLabel: "서브웨이 티켓 보기 →",
    why: "버스 투어는 반나절이고, 지하철 패스는 다른 날과 버스에서 내린 뒤 저녁 이동에 사용할 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "호텔을 나선 뒤에는 집합 장소, 스카이 홉 버스 시간표, QR 코드로 듣는 오디오 가이드를 모두 휴대폰으로 확인하게 됩니다.",
  },
];
const tripPrepItems: KlookTripPrepItem[] = tokyoBusTourTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}),
);

/** 표 1 — 모든 버스 선택지. 첫 줄이 결론. */
const busRows = [
  {
    name: "결론: 원하는 곳에서 내리고 싶다면 → 스카이 홉 버스 1일권, 영어 가이드의 설명을 듣고 싶다면 → 하토버스 TOKYO MORNING 또는 AFTERNOON",
    price: "¥4,800 / ¥6,300",
    time: "승차일 하루 종일 / 약 4시간",
    route: "3개 노선, 정류장 19곳 / 고정 코스: 고쿄, 도쿄 타워, 아사쿠사",
    lang: "오디오 가이드 7개 언어 / 영어 가이드 동행",
    book: "필요 없음 / 예약 권장",
    verdict: true,
  },
  {
    name: "스카이 홉 버스 1일권(홉온 홉오프)",
    price: "¥4,800(어린이 ¥2,400)",
    time: "승차한 날 당일만 유효, 24시간권 아님",
    route: "레드·블루·그린 3개 노선, 정류장 19곳, 노선을 자유롭게 갈아탈 수 있음",
    lang: "오디오 가이드: 영어, 스페인어, 프랑스어, 독일어, 중국어, 한국어, 일본어",
    book: "필요 없음: 마루노우치 매표소나 버스 안에서 구매 가능, 온라인 구매 권장",
  },
  {
    name: "스카이 홉 버스 2일권",
    price: "¥7,000(어린이 ¥3,500)",
    time: "연속 2일, 48시간권 아님",
    route: "같은 3개 노선",
    lang: "같은 오디오 가이드",
    book: "필요 없음, 온라인 티켓은 구매 후 3개월 이내 사용 가능",
  },
  {
    name: "하토버스 TOKYO MORNING(AE301)",
    price: "¥6,300(어린이 ¥4,300)",
    time: "신주쿠 08:20 또는 도쿄역 09:00 출발, 약 13:00 도착",
    route: "고쿄 앞 광장, 도쿄 타워 메인 데크, 센소지와 나카미세",
    lang: "영어 가이드 동행",
    book: "예약 권장, 남은 좌석이 있을 때만 현장 접수. 12월 1~29일 화·금요일 운행 없음",
  },
  {
    name: "하토버스 TOKYO AFTERNOON(AE302)",
    price: "¥6,300(어린이 ¥4,300)",
    time: "도쿄역 14:00 출발, 약 18:00 도착",
    route: "같은 세 곳",
    lang: "영어 가이드 동행",
    book: "예약 권장. 12월 1~29일 화·금요일 운행 없음",
  },
  {
    name: "하토버스 PANORAMIC TOKYO(AE308), 점심 포함 종일",
    price: "¥13,000(어린이 ¥7,500)",
    time: "도쿄역 08:20 출발, 약 18:00 도착",
    route: "메이지 신궁, 고쿄 앞 광장, 오다이바, 아사쿠사, 스카이트리 덴보 데크",
    lang: "영어 가이드 동행",
    book: "예약 권장, 2026년 12월 28일까지 운행(운행하지 않는 날은 코스 페이지에 안내)",
  },
  {
    name: "하토버스 DYNAMIC TOKYO(AE305), 점심·도쿄만 크루즈 포함 종일",
    price: "¥15,000(어린이 ¥11,000)",
    time: "신주쿠 08:00 또는 도쿄역 08:40 출발, 약 17:20 도착",
    route: "고쿄 앞 광장, 아사쿠사, 말차, 오다이바, 도쿄만 크루즈, 도쿄 타워",
    lang: "영어 가이드 동행",
    book: "예약 권장, 2026년 12월 16일까지 월·수·금 운행, 이후 2027년 3월부터 운행",
  },
  {
    name: "하토버스 TOKYO Panorama Drive(오픈탑, 중간 하차 없음)",
    price: "¥2,200~¥2,400",
    time: "약 1시간, 09:00~16:30 30분 간격",
    route: "도쿄역 출발 순환, 버스에서 내리지 않음",
    lang: "다국어 안내 시스템",
    book: "예약 권장, 2027년 3월 14일까지 운행",
  },
  {
    name: "Klook의 다른 버스 투어: 도쿄 1일 버스 투어(고쿄 정원, 아사쿠사, 스카이트리)",
    price: "상품 페이지에서 확인",
    time: "종일",
    route: "상품 페이지에 안내된 고정 코스",
    lang: "영어 가이드",
    book: "필요, 날짜 지정",
  },
  {
    name: "Klook의 다른 버스 투어: 70분 오픈탑 순환",
    price: "상품 페이지에서 확인",
    time: "70분, 중간 하차 없음",
    route: "도쿄역, 아카사카, 롯폰기, 도쿄 타워, 긴자",
    lang: "녹음된 다국어 안내",
    book: "필요, 날짜 지정",
  },
];

/** 표 2 — 스카이 홉 버스 노선(운영사 시간표, 2026년 6월 1일판). */
const routeRows = [
  {
    route: "레드 — 아사쿠사·도쿄 스카이트리(R1~R10)",
    stops:
      "고덴마초, 료고쿠(에도도쿄 박물관), 도쿄 스카이트리역, 아사쿠사 하나카와도, 아사쿠사 다와라마치, 우에노역, 우에노 마쓰자카야, 아키하바라(스에히로초), 신니혼바시",
    loop: "1시간 30분",
    deps: "하루 12회: 첫차 09:15, 막차 16:30",
    gap: "25~65분",
    last: "18:00 복귀, 아사쿠사 하나카와도 막차 17:08, 스카이트리 17:00",
  },
  {
    route: "블루 — 도쿄 타워·오다이바·쓰키지·긴자(B1~B6)",
    stops:
      "도쿄 타워, 도쿄 프린스 호텔(조조지), 후지TV(오다이바, 첫차와 막차는 정차하지 않음), 도쿄 텔레포트역, 쓰키지/긴자",
    loop: "1시간 16분~1시간 22분",
    deps: "하루 8회: 첫차 09:15, 막차 18:10",
    gap: "35~95분",
    last: "19:26 복귀(해가 진 뒤 도는 회차), 도쿄 타워 막차 18:30",
  },
  {
    route: "그린 — 신주쿠·시부야(G1~G6)",
    stops:
      "신주쿠교엔마에역, 신주쿠역 남쪽 출구, 신주쿠 미쓰이 빌딩(니시신주쿠), 시부야 구청(하라주쿠 방면), 도쿄 타워(7회 중 4회)",
    loop: "1시간 30분~1시간 48분, 도쿄 타워 경유 시 1시간 52분~1시간 58분",
    deps: "하루 7회: 첫차 09:15, 막차 16:45",
    gap: "30분~2시간 10분(09:45~11:55 사이 출발 없음)",
    last: "18:33 복귀, 신주쿠역 남쪽 출구 막차 17:22, 시부야 17:50",
  },
];

/** 표 3 — 1일권과 2일권의 1바퀴당 비용. */
const ticketRows = [
  {
    ticket: "결론: 하루에 2바퀴 이상 타거나 둘째 날에도 탈 계획이라면",
    price: "¥4,800 / ¥7,000",
    valid: "승차일 / 연속 2일",
    perLoop: "2바퀴 = 1바퀴당 ¥2,400, 3바퀴 = 1바퀴당 ¥1,600",
    pays: "2일권은 1일권 2장보다 ¥2,600 저렴",
    verdict: true,
  },
  {
    ticket: "스카이 홉 버스 1일권",
    price: "¥4,800(어린이 ¥2,400)",
    valid: "승차한 날 하루(24시간 아님), 마루노우치 마지막 복귀 19:26",
    perLoop: "1바퀴 ¥4,800 · 2바퀴 ¥2,400 · 3바퀴 ¥1,600",
    pays: "2바퀴를 타면 1바퀴당 ¥2,400으로, 하토버스의 중간 하차 없는 오픈탑 드라이브(¥2,200~¥2,400) 최고 요금과 같으면서 중간 하차도 가능",
  },
  {
    ticket: "스카이 홉 버스 2일권",
    price: "¥7,000(어린이 ¥3,500)",
    valid: "첫 승차일부터 연속 2일, 48시간권 아님",
    perLoop: "하루 ¥3,500, 2일 동안 4바퀴 = 1바퀴당 ¥1,750",
    pays: "1일권보다 ¥2,200 비싸고, 1일권 2장은 ¥9,600",
  },
  {
    ticket: "비교 기준: 하토버스 TOKYO Panorama Drive(A1301, 오픈탑)",
    price: "¥2,200~¥2,400(어린이 ¥1,100~¥1,200)",
    valid: "도쿄역 출발 1시간 드라이브 1회, 중간 하차 없음",
    perLoop: "1바퀴 ¥2,200~¥2,400",
    pays: "도쿄 타워, 레인보우 브리지, 긴자를 한 번만 지나가 보고 싶다면 더 저렴",
  },
];

/** 표 4 — 하토버스 영어 반나절·종일 코스와 12월~2월 운행일. */
const hatoRows = [
  {
    course: "결론: 도쿄 첫날 오전 → TOKYO MORNING, 점심 포함 하루 → PANORAMIC TOKYO",
    length: "약 4시간 / 약 9시간 40분",
    price: "¥6,300 / ¥13,000",
    times: "도쿄역 09:00 → 약 13:00 / 08:20 → 약 18:00",
    winter: "운행하지 않는 날은 코스 캘린더에서 확인",
    verdict: true,
  },
  {
    course: "TOKYO MORNING(AE301), 반나절",
    length: "약 4시간(신주쿠 출발 시 4시간 40분)",
    price: "¥6,300(어린이 ¥4,300)",
    times: "신주쿠 08:20 또는 도쿄역 09:00 → 도쿄역 약 13:00",
    winter:
      "12월 30일까지, 12월 1~29일 화·금요일 제외. 2027년은 1월 3일부터, 1월 4, 7, 11, 14, 19, 22, 26, 28, 31일과 2월 1~25일 월·목요일 운행 없음",
  },
  {
    course: "TOKYO AFTERNOON(AE302), 반나절",
    length: "약 4시간",
    price: "¥6,300(어린이 ¥4,300)",
    times: "도쿄역 14:00 → 약 18:00",
    winter: "TOKYO MORNING과 같은 날 운행",
  },
  {
    course: "PANORAMIC TOKYO(AE308), 점심 포함 종일",
    length: "약 9시간 40분",
    price: "¥13,000(어린이 ¥7,500)",
    times: "도쿄역 08:20 또는 신주쿠 08:50 → 도쿄역 약 18:00",
    winter: "12월 28일까지. 2027년은 1월 5일부터, 1월 12일과 31일 운행 없음",
  },
  {
    course: "DYNAMIC TOKYO(AE305), 점심·도쿄만 크루즈 포함 종일",
    length: "약 8시간 40분",
    price: "¥15,000(어린이 ¥11,000)",
    times: "신주쿠 08:00 또는 도쿄역 08:40 → 약 17:20",
    winter: "12월 16일까지 월·수·금, 다음 운행은 3월 2일부터",
  },
  {
    course: "TOKYO Panorama Drive(A1301), 오픈탑, 중간 하차 없음",
    length: "약 1시간",
    price: "¥2,200~¥2,400",
    times: "도쿄역에서 09:00~16:30 30분 간격(13:00 출발 없음)",
    winter: "2027년 3월 14일까지 매일(3월 7일 제외), 일부 날짜·시간은 운행 취소되며 예약 시 표시",
  },
];

/** 표 5 — 버스, 지하철, 가이드. */
const compareRows = [
  {
    way: "가이드 버스 투어(하토버스 영어 반나절)",
    cost: "반나절 ¥6,300",
    freedom: "낮음: 코스와 시간이 정해져 있음",
    best: "도쿄 첫날, 시차 적응 중인 사람, 많이 걷기 어려운 여행자, 영어 설명을 듣고 싶은 사람",
  },
  {
    way: "홉온 홉오프(스카이 홉 버스)",
    cost: "하루 ¥4,800",
    freedom: "중간: 3개 순환 노선, 원하는 곳에서 하차",
    best: "환승 계획 없이 여러 지역을 둘러보고 싶은 사람, 비가 오지 않는 날 추천",
  },
  {
    way: "도쿄 서브웨이 티켓",
    cost: "24 / 48 / 72시간 ¥1,000 / ¥1,500 / ¥2,000",
    freedom: "높음: 도쿄 메트로와 도에이 지하철 전 노선(JR 제외), 원하는 속도로 이동",
    best: "둘째 날 이후, 또는 지하철 노선도를 보는 데 익숙한 사람",
  },
  {
    way: "프라이빗 가이드",
    cost: "가이드마다 다름, 그룹당 요금",
    freedom: "가장 높음: 원하는 코스와 속도",
    best: "비용을 나눌 수 있고 맞춤 일정을 원하는 가족이나 그룹",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "스카이 홉 버스 1일권은 24시간 동안 쓸 수 있나요?",
    a: "아니요. 스카이 홉 버스는 ¥4,800인 1일권은 승차한 당일에만 유효하며 24시간권이 아니고, ¥7,000인 2일권은 첫 승차일부터 연속 2일 동안 유효하며 48시간권이 아니라고 안내합니다. 최대한 활용하려면 오전에 타기 시작하세요.",
  },
  {
    q: "도쿄 버스 투어는 미리 예약해야 하나요?",
    a: "스카이 홉 버스는 예약하지 않아도 됩니다. 마루노우치 매표소와 버스 안에서 티켓을 판매하지만 운영사는 온라인 구매를 권장하며, 온라인 티켓은 3개월 이내에 사용할 수 있습니다. 하토버스는 사실상 예약이 필요합니다. 남은 좌석이 있을 때만 현장 접수를 받고, 2026년 12월에는 영어 반나절 투어가 화요일과 금요일에 운행하지 않습니다.",
  },
  {
    q: "도쿄 홉온 홉오프 버스는 노선별로 얼마나 걸리나요?",
    a: "스카이 홉 버스의 2026년 6월 1일 시간표 기준으로 마루노우치에서 한 바퀴 도는 데 레드 루트(아사쿠사, 스카이트리)는 1시간 30분, 블루 루트(도쿄 타워, 오다이바, 긴자)는 1시간 16분~1시간 22분, 그린 루트(신주쿠, 시부야)는 1시간 30분~2시간 조금 못 되게 걸리며, 도쿄 타워를 경유하는 회차는 더 오래 걸립니다. 첫차는 09:15에 출발하고, 마지막으로 마루노우치에 돌아오는 버스는 19:26 블루 루트입니다. 스카이 홉 버스는 비가 와도 우비를 제공하며 운행하고, 폭우나 강풍 때는 운행을 중단할 수 있습니다.",
  },
  {
    q: "아이도 도쿄 홉온 홉오프 버스를 탈 수 있나요?",
    a: "네. 6세 미만은 보호자 무릎에 앉으면 스카이 홉 버스를 무료로 탈 수 있고, 좌석이 필요한 어린이는 1일권 ¥2,400입니다. 버스에는 화장실이 없고, 운행 중에는 짐칸 외에 짐을 둘 공간이 없습니다. 하토버스 영어 반나절 투어의 6~11세 어린이 요금은 ¥4,300입니다.",
  },
  {
    q: "도쿄 홉온 홉오프 버스 티켓은 어디서 예약하나요?",
    a: "세 곳입니다. skyhopbus.com 온라인(온라인 티켓은 3개월 이내 사용 가능), 도쿄역 옆 마루노우치 미쓰비시 빌딩의 SKYBUS 매표소, 또는 정류장 19곳 어디서든 버스 안에서 살 수 있습니다. Klook, GetYourGuide 같은 판매처에서도 같은 스카이 홉 버스 티켓을 판매합니다. 좌석은 지정되지 않으므로 버스가 만석이면 다음 버스를 기다려야 합니다.",
  },
];

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "도쿄 시티투어 버스" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoSightseeingBusTourPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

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
              inLanguage: JSONLD_LANG[LOCALE],
            }),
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
            2층 오픈탑 홉온 홉오프 버스와 하토버스의 영어 가이드 투어를 가격, 소요 시간, 노선, 언어, 예약 기준으로 비교했습니다. 노선 정보는 표로 정리했고, 겨울에 타도 괜찮은지도 함께 답합니다.
          </p>
          <div className={styles.heroBadges}>
            {[`가격·시간표 확인: ${CHECKED}`, "운영사 공식 수치", "3개 노선, 정류장 19곳"].map((t) => (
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
                <p className={styles.verdictStatLabel}>스카이 홉 버스 1일권 / 2일권</p>
                <p className={styles.verdictStatValue}>¥4,800 / ¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>스카이 홉 버스 노선</p>
                <p className={styles.verdictStatValue}>3개 노선, 정류장 19곳</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>하토버스 영어 투어</p>
                <p className={styles.verdictStatValue}>¥6,300~¥15,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>출발</p>
                <p className={styles.verdictStatValue}>도쿄역 마루노우치</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>도쿄 시티투어 버스</strong> 중 2층 오픈탑 홉온 홉오프 버스인 스카이 홉 버스(SKY HOP BUS)는 성인 기준{" "}
              <strong>1일권 ¥4,800, 2일권 ¥7,000</strong>이며, 도쿄역 옆 마루노우치 미쓰비시 빌딩에서 3개 노선이 출발합니다. 한
              바퀴에 레드 루트(아사쿠사, 스카이트리)는 <strong>1시간 30분</strong>, 블루 루트(도쿄 타워, 오다이바, 긴자)는{" "}
              <strong>약 1시간 20분</strong>, 그린 루트(신주쿠, 시부야)는 <strong>1시간 30분~2시간 조금 못 되게</strong> 걸리고,
              첫차는 09:15에 출발합니다. 또 다른 <strong>도쿄 버스 투어</strong>는 하토버스(Hato Bus) 투어로, 정해진 코스를 영어
              가이드와 함께 돌며 약 4시간짜리 TOKYO MORNING 또는 AFTERNOON이 <strong>¥6,300</strong>, 점심 포함 종일 투어가{" "}
              <strong>¥13,000~¥15,000</strong>입니다. 두 운영사 공식 사이트에서 {CHECKED}에 확인했습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                스카이 홉 버스 1일권 / 2일권 →
              </KlookLink>
              <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                하토버스 영어 반나절 투어 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>어떤 도쿄 버스 투어를 골라야 할까요?</h2>
          <p className={styles.bodyText}>
            정류장을 직접 고르고 싶다면 스카이 홉 버스, 영어 가이드의 설명을 듣고 싶다면 하토버스입니다. 아래 표에서 가격, 소요 시간,
            코스, 언어, 예약 필요 여부를 선택지별로 비교했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["투어", "가격(성인)", "소요 시간", "코스", "언어", "예약 필요?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busRows.map((row) => (
                    <tr key={row.name} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lang}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            마지막 확인: {CHECKED}. 출처:{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>과{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>FAQ</a>, 하토버스{" "}
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>TOKYO MORNING</a>·
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>PANORAMIC TOKYO</a> 코스 페이지와{" "}
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>오픈탑 버스</a> 페이지(hatobus.co.jp, 영어 목록은{" "}
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>). Klook 투어 두 가지는 상품 페이지의
            설명을 옮긴 것이므로, 방문일 요금은 상품 페이지에서 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              스카이 홉 버스 티켓 →
            </KlookLink>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하토버스 오전 투어 →
            </KlookLink>
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄 1일 버스 투어 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            다른 날에는:{" "}
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              도쿄 서브웨이 티켓(24 / 48 / 72시간) →
            </KlookLink>{" "}
            ·{" "}
            <KlookLink href={esim.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              지도와 오디오 가이드에 쓸 일본 eSIM →
            </KlookLink>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄 시티투어 버스(홉온 홉오프) 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            <strong>1일권은 ¥4,800</strong>(어린이 ¥2,400), <strong>2일권은 ¥7,000</strong>(어린이 ¥3,500)이며, 두 티켓 모두 스카이
            홉 버스 3개 노선을 모두 이용할 수 있습니다. 6세 미만은 보호자 무릎에 앉으면 무료입니다. 15명 이상 단체와 장애인 수첩
            소지자(보호자 1명 포함)는 10% 할인됩니다.
          </p>
          <p className={styles.bodyText}>
            1일권은 24시간이 아니라 <strong>승차한 날 하루가 끝날 때까지</strong> 유효하므로 오전에 타기 시작하세요. 2일권은 연속 2일
            동안 쓸 수 있어 ¥7,000을 하루로 나누면 ¥3,500입니다. 좌석은 지정되지 않으며, 버스가 만석이면 다음 버스를 기다려야 합니다.
            버스에는 화장실이 없고(정류장마다 5~45분 정차), 운행 중에는 짐을 짐칸에만 둘 수 있습니다. 한 지역만 둘러본다면 지하철이 더
            저렴합니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            1일권과 2일권: 몇 바퀴를 타야 경제적일까요?
          </h3>
          <p className={styles.bodyText}>
            하루 2바퀴부터입니다. 2바퀴를 타면 1일권은 1바퀴당 ¥2,400으로, 하토버스가 오픈탑 버스로 내리지 않고 1시간 도는 코스의 최고
            요금과 같고, 3바퀴면 ¥1,600입니다. 2일권은 1일권보다 ¥2,200 비싸고 1일권 2장보다 ¥2,600 저렴하므로, 둘째 날에도 탈 것이
            확실할 때 사세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["티켓", "가격(성인)", "유효 기간", "1바퀴당 비용", "경제적인 경우"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.perLoop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.pays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            마지막 확인: {CHECKED}. 출처:{" "}
            <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a>,{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>FAQ</a>,{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>디지털 브로셔(2026년 6월 1일판)</a>, 하토버스{" "}
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>오픈탑 버스</a>. 1바퀴당 비용은 티켓 가격을 탄
            바퀴 수로 나눈 금액입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              스카이 홉 버스 1일권 / 2일권 →
            </KlookLink>
            <KlookLink href={skyhopOther.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              다른 스카이 홉 버스 상품 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>노선</span>
          <h2 className={styles.sectionTitle}>도쿄 홉온 홉오프 버스는 노선별로 얼마나 걸리나요?</h2>
          <p className={styles.bodyText}>
            스카이 홉 버스 공식 시간표 기준으로 한 바퀴에 <strong>레드</strong>(아사쿠사, 스카이트리, 우에노, 아키하바라)는 1시간 30분,{" "}
            <strong>블루</strong>(도쿄 타워, 오다이바, 긴자)는 1시간 16분~1시간 22분, <strong>그린</strong>(신주쿠, 시부야)은 1시간
            30분~2시간 조금 못 되게 걸립니다. 세 노선 모두 마루노우치 미쓰비시 빌딩에서 09:15에 첫차가 출발하며, 하루 운행 횟수는 레드
            12회, 블루 8회, 그린 7회여서 배차 간격은 25분에서 2시간 넘게까지 차이가 납니다. 티켓 한 장으로 세 노선을 모두 탈 수 있고,
            노선은 마루노우치에서 갈아탑니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["노선", "마루노우치 다음 주요 정류장", "한 바퀴", "마루노우치 출발", "배차 간격", "막차"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 600 }}>
                    <td className={styles.tdProvider}>
                      결론: 하루에 모두 타려면 레드 09:15, 블루 11:20, 그린 13:40(내리지 않고 세 노선 모두), 또는 두 노선을 타며 중간에
                      내리기
                    </td>
                    <td style={{ fontSize: "0.85rem" }}>정류장 총 19곳, 세 노선 모두 마루노우치에서 출발·도착</td>
                    <td style={{ fontSize: "0.85rem" }}>약 1시간 16분~2시간</td>
                    <td style={{ fontSize: "0.85rem" }}>하루 27회, 09:15~18:10</td>
                    <td style={{ fontSize: "0.85rem" }}>25분~2시간 10분</td>
                    <td style={{ fontSize: "0.85rem" }}>마지막 복귀 19:26(블루)</td>
                  </tr>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.loop}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.deps}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.gap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            마지막 확인: {CHECKED}. 시간은 스카이 홉 버스{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>디지털 브로셔(2026년 6월 1일판)</a>의 시간표,
            정류장은 <a href={SKYHOP_URL} target="_blank" rel="noopener" style={textLink}>skyhopbus.com</a> 기준입니다. 한 바퀴 시간은
            시간표상 출발부터 복귀까지의 시간이며 교통 상황, 만석, 우회 운행에 따라 달라집니다. 우회 운행은 스카이 홉 버스{" "}
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>공지사항</a>에 올라옵니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              스카이 홉 버스 1일권 / 2일권 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} label="GetYourGuide의 도쿄 버스 투어 →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            시간표보다 가이드가 좋다면{" "}
            <KlookLink href={dayBusTour.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              도쿄 1일 관광버스 투어(고쿄 정원, 아사쿠사, 스카이트리) →
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            버스 티켓에는 전망대 입장이 포함되지 않습니다. 스카이트리, 도쿄 타워, 시부야 스카이(SHIBUYA SKY) 입장료는{" "}
            <Link href="/ko/guides/attractions/tokyo-observation-decks" style={textLink}>도쿄 전망대 비교</Link>에, 스카이트리만 따로 보려면{" "}
            <Link href="/ko/guides/attractions/tokyo-skytree-tickets" style={textLink}>도쿄 스카이트리 티켓</Link>에 정리했습니다. 비 오는
            날 오다이바 정류장에서 한 시간을 보낼 곳은{" "}
            <Link href="/ko/guides/attractions/tokyo-joypolis-tickets" style={textLink}>도쿄 조이폴리스 티켓</Link>을 보세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>하토버스</span>
          <h2 className={styles.sectionTitle}>하토버스(Hato Bus)와 스카이 홉 버스, 어느 쪽이 나을까요?</h2>
          <p className={styles.bodyText}>
            영어 가이드와 함께하는 첫 반나절이라면 하토버스(¥6,300, 약 4시간, 도쿄 타워 메인 데크 입장 포함), 하루 종일 원하는 속도로
            다니려면 스카이 홉 버스(¥4,800, 3개 노선, 녹음된 해설)가 낫습니다. 하토버스는 지붕이 있는 버스로 정해진 코스를 돌고, 스카이
            홉 버스는 내렸다가 다시 탈 수 있는 2층 오픈탑 버스입니다.
          </p>
          <p className={styles.bodyText}>
            하토버스 영어 코스: <strong>TOKYO MORNING(AE301)</strong>은 신주쿠역 동쪽 출구에서 08:20 또는 도쿄역 마루노우치 남쪽
            출구에서 09:00에 출발해 약 13:00에 돌아오고, <strong>TOKYO AFTERNOON(AE302)</strong>은 도쿄역에서 14:00에 출발해 약 18:00에
            돌아옵니다. 두 코스 모두 고쿄 앞 광장(40분), 도쿄 타워 메인 데크(40분), 센소지와 나카미세(60분)에 들릅니다. 종일 코스인{" "}
            <strong>PANORAMIC TOKYO</strong>(¥13,000, 메이지 신궁, 오다이바, 스카이트리 덴보 데크)와 <strong>DYNAMIC TOKYO</strong>
            (¥15,000, 도쿄만 크루즈)에는 점심이 포함됩니다. 2026년 12월에는 반나절 코스가 화요일과 금요일에 운행하지 않으며, 2027년
            코스도 요금은 ¥6,300 그대로입니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            하토버스 반나절 코스와 종일 코스: 가격과 시간 비교
          </h3>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["하토버스 코스(영어)", "소요 시간", "가격(성인)", "출발 → 도착", "12월~2월"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hatoRows.map((row) => (
                    <tr key={row.course} style={row.verdict ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.course}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.length}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.times}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.winter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText}>
            <strong>예약 전 확인:</strong> Klook의 하토버스 상품 페이지에는 늦게 도착하거나 나타나지 않으면 환불되지 않는다고 적혀
            있습니다. 도쿄역은 넓으니 마루노우치 남쪽 출구를 찾을 시간을 넉넉히 잡으세요.
          </p>
          <p className={styles.bodyText} style={muted}>
            마지막 확인: {CHECKED}, 하토버스 코스 페이지(
            <a href={HATO_AE301_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>,{" "}
            <a href={HATO_AE302_URL} target="_blank" rel="noopener" style={textLink}>AE302</a>,{" "}
            <a href={HATO_AE308_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>,{" "}
            <a href={HATO_AE305_URL} target="_blank" rel="noopener" style={textLink}>AE305</a>, 2027년{" "}
            <a href={HATO_AE301_2027_URL} target="_blank" rel="noopener" style={textLink}>AE301</a>·
            <a href={HATO_AE308_2027_URL} target="_blank" rel="noopener" style={textLink}>AE308</a>,{" "}
            <a href={HATO_OPENTOP_URL} target="_blank" rel="noopener" style={textLink}>오픈탑 버스</a>) 기준. 소요 시간은 도쿄역 출발부터
            예정 도착까지입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하토버스 오전 투어 →
            </KlookLink>
            <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하토버스 오후 투어 →
            </KlookLink>
            <KlookLink href={openTopLoop.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              70분 오픈탑 순환 버스 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>겨울</span>
          <h2 className={styles.sectionTitle}>겨울에도 도쿄 홉온 홉오프 버스를 탈 만할까요?</h2>
          <p className={styles.bodyText}>
            비가 오지 않는 맑은 날, 2층 오픈 좌석의 바람에 대비해 옷을 입는다면 탈 만합니다. 춥고 비가 오는 날에는 지붕이 있는 하토버스를
            타세요. 스카이 홉 버스는 겨울에는 따뜻한 옷이 필요하고 1~3월에는 눈이 올 수 있다고 안내합니다.
          </p>
          <p className={styles.bodyText}>
            <strong>12월~2월에도 운행하나요?</strong> 네. 스카이 홉 버스는 겨울 시간표나 겨울철 운행 중단일을 따로 공지하지 않습니다.
            2026년 6월 1일자 브로셔의 시간표가 현재 시간표이고, 공지사항에는 일회성 우회 운행(예: 2026년 1월 17, 18, 29, 30일 레드
            루트)만 올라오며, 폭우, 강풍, 일본 기상청 경보가 있을 때만 운행을 중단합니다. 겨울에는 블루 루트의 18:10 회차(19:26 복귀)가
            해가 진 뒤 도쿄 타워와 레인보우 브리지를 지납니다. 하토버스는 겨울에 운행일이 바뀝니다. 영어 반나절 투어는 12월 29일까지
            화요일과 금요일에 운행하지 않고 12월 30일 이후 운행을 멈췄다가, 2027년 1월 3일부터 안내된 운행 중단일을 제외하고 다시
            운행하며, 2월 1~25일에는 월요일과 목요일에 운행하지 않습니다. 날짜는 위의 하토버스 표에 있습니다.
          </p>
          <p className={styles.bodyText}>
            스카이 홉 버스는 대부분 지붕이 완전히 열린 버스입니다. 일부는 하프 오픈형으로 2층 앞쪽 좌석에 지붕과 난방이 있고, 유리 지붕인
            크리스털 버스에는 에어컨이 있지만, 운영사는 날마다 다른 버스를 운행하며 차량을 지정할 수 없습니다. 비가 와도 우비를 제공하며
            운행하고, 번개나 갑작스러운 폭우 때는 잠시 멈출 수 있습니다. 6세 미만은 무릎에 앉으면 무료입니다. 겨울에 어린아이와 함께라면{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>
              아이와 함께하는 도쿄 일정(영어)
            </Link>
            을, 12월 저녁의 일루미네이션 드라이브는{" "}
            <Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en" style={linkStyle}>
              도쿄 일루미네이션 투어(영어)
            </Link>
            를 보세요.
          </p>
          <p className={styles.bodyText} style={muted}>
            마지막 확인: {CHECKED}.{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>스카이 홉 버스 FAQ</a>(날씨),{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>브로셔</a>,{" "}
            <a href={SKYHOP_NEWS_URL} target="_blank" rel="noopener" style={textLink}>공지사항</a>,{" "}
            <a href={SKYHOP_BUSES_URL} target="_blank" rel="noopener" style={textLink}>차량 소개</a>.
          </p>
        </section>

        <KlookTripPrep
          label="함께 예약하기"
          heading="도쿄 버스 투어와 함께 예약할 것"
          intro="출발지 근처 숙소, 다른 날에 쓸 패스, 모바일 데이터입니다. Klook 요금은 날짜에 따라 달라지니 상품 페이지에서 방문일 요금을 확인하세요."
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>도쿄 홉온 홉오프 버스 티켓은 어디서 예약하나요?</h2>
          <p className={styles.bodyText}>
            skyhopbus.com 온라인, 마루노우치 미쓰비시 빌딩의 SKYBUS 매표소, 또는 정류장 19곳 어디서든 버스 안에서 살 수 있습니다. 스카이
            홉 버스는 온라인 구매를 권장하며, 온라인 티켓은 구매 후 3개월 이내 아무 날에나 사용할 수 있습니다. Klook과
            GetYourGuide에서도 같은 티켓을 판매합니다.
          </p>
          <p className={styles.bodyText}>
            예약해도 좌석이 지정되지는 않습니다. 선착순으로 타며, 만석이면 다음 버스를 기다려야 하는데 블루 루트는 최대 1시간 35분, 그린
            루트의 오전 늦은 시간대는 2시간 넘게 기다릴 수 있습니다. 하토버스는 반대로 남은 좌석이 있을 때만 현장 접수를 받으므로,
            hatobus.com(영어)이나 Klook에서 날짜와 좌석을 예약하세요.
          </p>
          <p className={styles.bodyText} style={muted}>
            마지막 확인: {CHECKED}.{" "}
            <a href={SKYHOP_FAQ_URL} target="_blank" rel="noopener" style={textLink}>스카이 홉 버스 FAQ</a>,{" "}
            <a href={SKYHOP_BROCHURE_URL} target="_blank" rel="noopener" style={textLink}>브로셔 시간표</a>,{" "}
            <a href={HATO_EN_URL} target="_blank" rel="noopener" style={textLink}>hatobus.com</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              Klook에서 스카이 홉 버스 예약 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTokyoHopOnHopOff} />
            <KlookLink href={hatoMorning.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하토버스 오전 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>출발 장소</span>
          <h2 className={styles.sectionTitle}>도쿄 홉온 홉오프 버스는 어디서 출발하나요?</h2>
          <p className={styles.bodyText}>
            세 노선 모두 첫 정류장인 <strong>마루노우치 미쓰비시 빌딩</strong>(지요다구 마루노우치 2-5)에서 출발하며, 도쿄역 마루노우치
            쪽에서 걸어서 약 6분 거리입니다. 이곳의 SKYBUS 마루노우치 매표소에서 티켓을 팔고, 나머지 18곳 정류장에서 타서 버스 안에서
            결제할 수도 있습니다. 신주쿠나 시부야에 묵는다면 그곳에서 그린 루트로 시작하세요.
          </p>
          <p className={styles.bodyText}>
            하토버스 영어 투어는 도쿄역 마루노우치 남쪽 출구에서 출발하므로(오전 코스와 종일 코스는 신주쿠역 동쪽 출구에서도 출발), 두
            운영사의 출발 장소는 서로 걸어서 갈 수 있는 거리에 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>버스 또는 지하철</span>
          <h2 className={styles.sectionTitle}>버스 투어가 지하철이나 프라이빗 가이드보다 나을까요?</h2>
          <p className={styles.bodyText}>
            하루라면 대체로 그렇고, 여행 전체라면 아닙니다. 버스를 타면 영어 설명을 듣거나 미리 짜인 순환 코스를 이용할 수 있습니다.
            지하철은 하루 비용이 훨씬 저렴하고 어디든 갈 수 있으며, 프라이빗 가이드는 그룹당 비용이 더 들지만 원하는 일정과 설명을 모두
            얻을 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["도쿄를 둘러보는 방법", "비용(성인)", "자유도", "추천 대상"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider}>{row.way}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freedom}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            버스는 {CHECKED}에 마지막으로 확인했고, 도쿄 서브웨이 티켓 가격은 2026년 11월 8일{" "}
            <a href={METRO_URL} target="_blank" rel="noopener" style={textLink}>tokyometro.jp</a>에서 확인했습니다. 프라이빗 가이드는
            가이드마다 요금이 달라 여기서는 금액을 적지 않았습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            첫날은 버스, 나머지 날은{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={linkStyle}>도쿄 서브웨이 티켓</Link>으로 나누는 경우가
            많습니다. 그 며칠 동안 무엇을 할지는{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={linkStyle}>도쿄 여행지 추천(영어)</Link>,{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" hrefLang="en" style={linkStyle}>도쿄 1일 일정(영어)</Link>,{" "}
            <Link href="/guides/attractions/tokyo-2-day-itinerary" hrefLang="en" style={linkStyle}>도쿄 2일 일정(영어)</Link>을 보세요.
            고쿄, 아카사카, 시부야를 거리에서 직접 보고 싶다면{" "}
            <Link href="/guides/attractions/tokyo-bike-tour" hrefLang="en" style={linkStyle}>도쿄 자전거 투어(영어)</Link>로 3시간에 돌 수
            있고, 운전면허가 있다면{" "}
            <Link href="/ko/guides/attractions/tokyo-go-kart" style={linkStyle}>도쿄 고카트</Link>의 공도 카트는 국제운전면허증이
            필요합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={subway.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄 서브웨이 티켓 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook의 도쿄 버스 투어"
          intro="홉온 홉오프 티켓, 가이드가 동행하는 반나절 투어, 종일 버스 투어입니다. 방문일의 현재 요금은 상품 페이지에서 확인하세요."
          tours={[skyhopDay, hatoAfternoon, dayBusTour]}
        />

        <Related
          items={[
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄 여행지 추천 2026: 꼭 가볼 명소와 가격(영어)" },
            { href: "/ko/guides/attractions/tokyo-observation-decks", title: "도쿄 전망대 추천 2026: 시부야 스카이 vs 스카이트리 vs 도쿄 타워" },
            { href: "/guides/attractions/tokyo-1-day-itinerary", title: "도쿄 1일 일정(영어)" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "도쿄 2일 일정(영어)" },
            { href: "/guides/attractions/tokyo-christmas-itinerary", title: "도쿄 크리스마스 일정(영어)" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/guides/attractions/tokyo-bike-tour", title: "도쿄 자전거 투어(2026): 전기자전거, 야간 투어, 자전거 규칙(영어)" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "도쿄 숙소 지역 추천(영어)" },
            { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
            { href: "/ko/guides/attractions/tokyo-go-kart", title: "도쿄 고카트 가격 2026: ¥5,000부터, 국제운전면허 필요" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>원하는 정류장에서 내릴지, 가이드의 설명을 들을지</h2>
            <p className={styles.ctaBannerDesc}>
              스카이 홉 버스는 3개 노선을 하루 ¥4,800에 탈 수 있고, 하토버스 영어 반나절 투어는 도쿄역 출발 ¥6,300입니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={skyhopDay.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                스카이 홉 버스 보기 →
              </KlookLink>
              <KlookLink href={hatoAfternoon.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                하토버스 투어 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
