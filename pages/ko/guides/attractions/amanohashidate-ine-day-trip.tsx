import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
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
import Stay22Map from "../../../../components/Stay22Map";
import { STAY22_KYOTO_MAPS } from "../../../../lib/stay22";
import {
  amanohashidateAnswerCards,
  amanohashidateIneBayScenicTour,
  amanohashidateIneChionjiTour,
  amanohashidateIneFullDayTour,
  amanohashidateIneMiyamaKyotoTour,
  amanohashidateIneMiyamaTour,
  amanohashidateIneTwoDayPass,
  amanohashidateTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/attractions/amanohashidate-ine-day-trip, added 2026-12-04 (task
// jtk-20261204-TR03). Mirrors the English page section by section: quick answer, same-day cards,
// tour vs DIY table, hour-by-hour plan, worth it, tour comparison, one day, getting there (with
// the Kyoto-or-Osaka table and the 2-day pass), official fares and hours, season, rain and
// children, booking and cancellation, trip prep, FAQ (5 in FAQPage + 7 more), tour picks,
// related guides and the closing banner. Every figure, date and source is the English page's
// (operator pages read on 6 and 17 Nov 2026, rail fare re-read 4 Dec 2026, Klook listings as
// shown in the search index); nothing first-hand. Title terms: 아마노하시다테 / 이네노 후나야
// (JR West Korean page), 이네 후나야 (livejapan.com/ko), 아마노하시다테 당일치기 (Korean tour
// listings). No Klook ad id: the spare list was empty on 4 Dec 2026, so the page runs on aid=119070.
// Re-read 15 Dec 2026 (task jtk-20261215-R05), no fare changed; added the getting-there comparison
// table (Kyoto → Amanohashidate, conclusion first) and the winter table, as on the English page.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/amanohashidate-ine-day-trip";
const TITLE = "아마노하시다테 이네 후나야 당일치기 2026: 교토 출발 투어와 열차";
const H1 = "아마노하시다테 이네 후나야 당일치기(2026): 교토 출발 투어와 자유여행 비교, 열차 요금";
const DESC =
  "교토에서 아마노하시다테까지 특급 하시다테로 2시간 14분(편도 ¥4,790, 왕복 ¥9,580), 고속버스는 ¥3,400~3,900. 이네 후나야를 포함한 투어는 9~11시간입니다.";

const OWN = dateLabel("2026-11-06", LOCALE);
const NOW = dateLabel("2026-12-15", LOCALE);
const LAST_CHECKED = "2026-12-15";

// Rail fare re-read on 4 Dec 2026 (uminokyoto.jp spid=85, tankai.jp/highwaybus/kyotoline).
// R05 (15 Dec 2026): both fares re-read, unchanged.
const RAIL_ONE_WAY = "¥4,790";
const RAIL_RETURN = "¥9,580";

const FULL_DAY_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);
const BAY_SCENIC_URL = klookFor(amanohashidateIneBayScenicTour.url, LOCALE);
const CHIONJI_URL = klookFor(amanohashidateIneChionjiTour.url, LOCALE);
const MIYAMA_URL = klookFor(amanohashidateIneMiyamaTour.url, LOCALE);
const MIYAMA_KYOTO_URL = klookFor(amanohashidateIneMiyamaKyotoTour.url, LOCALE);
const TWO_DAY_PASS_URL = klookFor(amanohashidateIneTwoDayPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** R05 (15 Dec 2026): Kyoto → Amanohashidate, one adult one way, conclusion first. */
const getThereRows = [
  {
    way: "결론: 특급 하시다테(이네까지 가려면 당일 투어)",
    time: "2시간 14분",
    fare: "¥4,790",
    changes: "0",
    ine: "열차는 아마노하시다테까지만 가며, 이네는 버스로 1시간 더",
  },
  {
    way: "특급 하시다테, 교토 → 아마노하시다테",
    time: "2시간 14분",
    fare: "지정석 ¥4,790(어린이 ¥2,400)",
    changes: "없음",
    ine: "노선버스 ¥400(약 1시간) 또는 2026년 12월 20일까지 급행버스 ¥1,200",
  },
  {
    way: "단카이 고속버스, 교토역(C2) → 아마노하시다테역",
    time: "2시간 5분(07:20 → 09:25)",
    fare: "날짜에 따라 ¥3,400~¥3,900(어린이 ¥1,800)",
    changes: "없음",
    ine: "아마노하시다테역에서 같은 버스 이용",
  },
  {
    way: "특급 마이즈루, 니시마이즈루에서 환승",
    time: "3시간 1분",
    fare: "¥3,860(어린이 ¥1,930)",
    changes: "1",
    ine: "아마노하시다테역에서 같은 버스 이용",
  },
  {
    way: "특급 기노사키, 후쿠치야마와 미야즈에서 환승",
    time: "2시간 53분",
    fare: "¥3,840(어린이 ¥1,920)",
    changes: "2",
    ine: "아마노하시다테역에서 같은 버스 이용",
  },
  {
    way: "아마노하시다테와 이네 당일 투어",
    time: "교토 왕복 9~11시간",
    fare: "방문 날짜의 상품 페이지에 표시된 투어 요금",
    changes: "없음",
    ine: "예: 이네 후나야, 대부분의 플랜은 이네만 유람선까지",
  },
];

/** R05: what runs in winter, from the operators' pages. */
const winterRows = [
  {
    place: "결론: 세 곳 모두 겨울 내내 운영",
    hours: "전망대는 16:00 전에, 유람선은 마지막 배 16:00에 맞춰 계획",
    price: "전망대 한 곳 + 유람선, 성인 ¥2,000~¥2,200",
    off: "2026년 12월 15~18일은 피하세요",
  },
  {
    place: "아마노하시다테 뷰랜드(리프트와 모노레일)",
    hours: "11월 16일~2월 15일 9:00~16:30. 올라가는 리프트 마지막 16:30, 모노레일 마지막 16:20",
    price: "성인 ¥1,000, 초등학생 ¥500(올라가는 탑승 포함)",
    off: "2026년 12월 15~17일 휴무. 12월 14일과 18일은 리프트 종일 운휴(모노레일만 운행). 1월 20일 15:00~21일 11:00, 2월 17일 15:00~18일 11:00 리프트 운휴",
  },
  {
    place: "가사마쓰 공원 케이블카와 리프트",
    hours: "케이블카는 12~1월 9:00~17:00, 2월은 17:30까지, 15분 간격. 리프트는 10:00~16:00, 12월 1일~1월 5일 매일, 이후 2월 말까지 주말과 공휴일만",
    price: "왕복 성인 ¥800, 어린이 ¥400(케이블카와 리프트 공통권)",
    off: "2026년 12월 18일 공원 전체 휴무(케이블카, 리프트, 나리아이지 버스)",
  },
  {
    place: "이네만 유람선",
    hours: "9:00~16:00 30분 간격, 약 25분, 매일 운항",
    price: "성인 ¥1,200, 6~12세 ¥600",
    off: "기상이 나쁘면 운항하지 않을 수 있습니다",
  },
];

const tourRows = [
  {
    url: FULL_DAY_URL,
    name: "교토 아마노하시다테와 이네 후나야 투어",
    from: "여러 도시에서 출발하며, 결제할 때 출발 시간을 고릅니다",
    time: "07:30~18:30으로 안내",
    stops: "지온지, 아마노하시다테 케이블카, 이네 후나야",
    tickets: "패키지에 포함되지 않았다면 케이블카 또는 모노레일과 이네만 유람선 요금은 별도입니다",
    lunch: "포함되지 않으며, 자유 시간에 각자 식사합니다",
  },
  {
    url: BAY_SCENIC_URL,
    name: "아마노하시다테, 이네 후나야와 이네만 투어",
    from: "오사카 또는 교토 출발이며, 출발지와 다른 도시에서 하차할 수 있습니다",
    time: "10~11시간",
    stops: "아마노하시다테, 이네 후나야, 이네만 유람선",
    tickets: "한 패키지는 케이블카와 유람선 탑승권이 모두 포함되고, 다른 패키지는 가이드에게서 사야 합니다",
    lunch: "포함 여부가 표시되어 있지 않습니다",
  },
  {
    url: CHIONJI_URL,
    name: "지온지를 포함한 바다의 교토 당일 투어",
    from: "오사카 또는 교토",
    time: "10.5시간",
    stops: "아마노하시다테, 이네 후나야, 이네만 유람선, 지온지(단고 해상열차는 선택 사항)",
    tickets: "플랜에 따라 다르며, 케이블카와 리프트가 모두 운행 중단되면 케이블카 요금을 환불합니다",
    lunch: "일부 플랜에 현지 특선 요리가 포함됩니다",
  },
  {
    url: MIYAMA_URL,
    name: "미야마 초가집 마을 포함 투어",
    from: "오사카 또는 교토",
    time: "9~10시간",
    stops: "아마노하시다테, 이네 후나야, 미야마",
    tickets: "방문 날짜의 상품 페이지에서 확인하세요",
    lunch: "방문 날짜의 상품 페이지에서 확인하세요",
  },
  {
    url: MIYAMA_KYOTO_URL,
    name: "미야마 포함 투어(교토 출발)",
    from: "교토 출발로 안내",
    time: "10시간",
    stops: "아마노하시다테, 이네 후나야, 미야마",
    tickets: "방문 날짜의 상품 페이지에서 확인하세요",
    lunch: "방문 날짜의 상품 페이지에서 확인하세요",
  },
];

const officialRows = [
  {
    stop: "이네만 유람선(이네완메구리 유람선)",
    price: "성인 ¥1,200, 6~12세 ¥600. 성인 1명당 6세 미만 어린이 1명 무료",
    hours: "9:00~16:00 매시 정각과 30분에 출발, 연중 운항. 약 25분",
    note: "히데 선착장에서 탑니다. 풍속 10m/s, 파고 0.8m, 가시거리 300m 미만일 때는 운항이 중단될 수 있습니다",
    source: "tankai.jp",
  },
  {
    stop: "가사마쓰 공원 케이블카와 리프트",
    price: "왕복 성인 ¥800, 초등학생(어린이) ¥400",
    hours: "케이블카는 3~10월 9:00~18:00, 11월과 2월은 17:30까지, 12월과 1월은 17:00까지. 리프트는 3~11월 9:00~16:00",
    note: "1월 6일부터 2월 말까지 리프트는 주말과 공휴일에만 10:00~16:00에 운행합니다. 케이블카는 약 4분 걸립니다",
    source: "tankai.jp",
  },
  {
    stop: "아마노하시다테 뷰랜드",
    price: "성인 ¥1,000, 초등학생 ¥500",
    hours: "10월 1일~11월 15일은 9:00부터, 입장권 판매 마감 17:00, 17:30까지 운영. 11월 16일~2월 15일은 9:00~16:30. 정기 휴무일 없음",
    note: "아마노하시다테역에서 걸어서 약 7분입니다. 2026년 12월 15~17일은 휴무이며, 12월 14일과 18일은 리프트가 운휴하고 모노레일만 운행합니다",
    source: "viewland.jp",
  },
];

const routeRows = [
  {
    route: "추천: 교토역 → 아마노하시다테, 특급 하시다테",
    time: "2시간 14분, 환승 없음",
    fare: "성인 ¥4,790, 초등학생(어린이) ¥2,400, 지정석(참고 예시)",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "교토역 → 아마노하시다테, 단카이 고속버스",
    time: "2시간 5분(07:20 → 09:25), 하루 6회 왕복",
    fare: "날짜에 따라 성인 ¥3,400~¥3,900, 초등학생(어린이) ¥1,800",
    source: "tankai.jp",
    checked: NOW,
  },
  {
    route: "아마노하시다테역 → 이네, 관광 급행버스(2026년 10월 1일~12월 20일)",
    time: "09:50, 10:50, 12:50 출발(히데 선착장 39분 후 도착). 이네에서 12:30, 14:30, 15:50 출발",
    fare: "편도 ¥1,200(어린이 반액), 이 버스 1일 승차권 ¥1,500",
    source: "uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "아마노하시다테역 → 이네, 단카이 노선버스",
    time: "약 1시간. 가마이리 또는 이네 우체국 앞 방면 버스를 탑니다",
    fare: "이네만 / 히데까지 ¥400(요금 구역 2개, 각 ¥200)",
    source: "tankai.jp, uminokyoto.jp",
    checked: NOW,
  },
  {
    route: "교토 → 이네, 열차와 버스로 이동",
    time: "약 3시간(오사카에서는 약 3시간 30분)",
    fare: "위 구간 요금의 합계",
    source: "ine-kankou.jp",
    checked: NOW,
  },
];

/** Table 1: tour against the two do-it-yourself routes, one adult, Kyoto return. */
const tourVsSelfRows = [
  {
    item: "추천",
    tour: "하루 일정이라면 가장 좋습니다. 시간표를 신경 쓰지 않고도 두 곳과 유람선을 모두 둘러봅니다",
    bus: "자유여행 교통편 중 가장 저렴합니다. 급행버스가 운행하는 2026년 12월 20일까지 이용할 수 있습니다",
    train: "자유여행 교통편 중 일정 조정이 가장 자유롭습니다. 현지에서 1박할 때 가장 좋습니다",
  },
  {
    item: "교토 → 이네",
    tour: "버스 한 대로 이동하며, 가는 길에 아마노하시다테에 들릅니다",
    bus: "고속버스 2시간 5분, 이어서 09:50 또는 10:50 급행버스",
    train: "특급 2시간 14분, 이어서 노선버스로 약 1시간. 모두 합쳐 약 3시간",
  },
  {
    item: "전체 소요 시간",
    tour: "상품 페이지 기준 9~11시간(이네만 투어는 07:30부터 약 17:30까지)",
    bus: "07:20 출발, 교토역 도착 18:30 또는 19:20",
    train: "타는 열차에 따라 다르며, 그중 약 6시간이 이동 시간입니다",
  },
  {
    item: "교통비(성인 왕복)",
    tour: "투어 요금에 포함됩니다. 방문 날짜의 상품 페이지에서 확인하세요",
    bus: "¥8,300~¥9,300(버스 편도 ¥3,400~¥3,900 + 급행버스 1일 승차권 ¥1,500)",
    train: "¥10,380: 열차 ¥9,580(편도 ¥4,790) + 이네 왕복 노선버스 ¥800",
  },
  {
    item: "편도 환승 횟수",
    tour: "없음",
    bus: "1회(아마노하시다테역)",
    train: "1회(아마노하시다테역)",
  },
  {
    item: "이네만 유람선(¥1,200)",
    tour: "일부 패키지에 포함, 나머지는 추가 옵션",
    bus: "히데 선착장에서 결제",
    train: "히데 선착장에서 결제",
  },
];

/** Table 2: one day, by the clock. */
const dayPlanRows = [
  {
    time: "하루 전체",
    self: "교토역 07:20~18:30, 고속버스와 급행버스 이용",
    tour: "교토역 07:30~약 17:30(도톤보리는 약 18:30)",
  },
  {
    time: "07:20",
    self: "고속버스 교토역 출발(C2 승차장)",
    tour: "07:30 출발",
  },
  {
    time: "09:25",
    self: "아마노하시다테역 도착. 뷰랜드까지 걸어서 약 7분, 지온지까지 약 5분",
    tour: "버스로 아마노하시다테로 이동",
  },
  {
    time: "10:50",
    self: "이네행 관광 급행버스(09:50, 12:50에도 출발)",
    tour: "아마노하시다테 관광",
  },
  {
    time: "점심 무렵",
    self: "이네에서 후나야를 둘러보고 점심을 먹은 뒤, 히데 선착장에서 이네만 유람선 탑승(약 25분)(30분 간격, 마지막 16:00)",
    tour: "이네 후나야, 13:30 무렵 이네만 유람선",
  },
  {
    time: "14:30",
    self: "이네에서 급행버스로 복귀(막차 15:50)",
    tour: "버스로 돌아옴",
  },
  {
    time: "16:20",
    self: "아마노하시다테역에서 고속버스 출발, 교토역 18:30 도착(다음 버스 17:10 → 19:20)",
    tour: "교토역 약 17:30 도착",
  },
];

/** Table 3: Kyoto or Osaka as the start. */
const fromCityRows = [
  {
    item: "추천",
    kyoto: "출발하기 더 쉽습니다. 직통 열차와 07:20 버스가 있습니다",
    osaka: "열차나 투어를 이용하세요. 첫 버스의 도착 시간이 늦어 이네까지 둘러보기 어렵습니다",
  },
  {
    item: "특급",
    kyoto: "하시다테, 2시간 14분, 환승 없음, ¥4,790",
    osaka: "고노토리에서 하시다테로 환승, 2시간 28분, 후쿠치야마에서 환승, ¥5,680",
  },
  {
    item: "고속버스",
    kyoto: "2시간 5분, 07:20 → 09:25, ¥3,400~¥3,900",
    osaka: "한큐 산반가이 09:30 출발 → 12:18 도착, 돌아오는 마지막 버스 16:45, ¥3,400~¥3,900",
  },
  {
    item: "열차와 버스로 이네까지",
    kyoto: "약 3시간",
    osaka: "약 3시간 30분",
  },
  {
    item: "당일 투어",
    kyoto: "교토 출발 상품이 있습니다",
    osaka: "오사카 출발 상품이 있습니다. 이네만 투어는 출발지와 다른 도시에서 하차할 수 있습니다",
  },
];

const SOURCES = [
  "https://www.uminokyoto.jp/feature/detail.php?spid=85",
  "https://www.tankai.jp/highwaybus/kyotoline/",
  "https://www.tankai.jp/highwaybus/osakaline/",
  "https://www.uminokyoto.jp/news/detail.php?nid=1247",
  "https://www.tankai.jp/routebus/timetable/",
  "https://www.tankai.jp/trip/ineboat/",
  "https://www.ine-kankou.jp/access",
];

/** R05: the winter table's sources. */
const WINTER_SOURCES = [
  "https://www.viewland.jp/lift_mono/",
  "https://www.amanohashidate.jp/spot/viewland/",
  "https://www.tankai.jp/trip/cable/",
  "https://www.amanohashidate.jp/blog/20261201in/",
  "https://www.tankai.jp/trip/ineboat/",
];
const ROUTEBUS_SOURCE = "https://www.tankai.jp/routebus/";
const CRAB_SOURCE = "https://www.uminokyoto.jp/feature/detail.php?spid=29";

/** The five questions in FAQPage. The rest stay on the page under "더 많은 질문". */
const faqItems: FaqItem[] = [
  {
    q: "교토에서 아마노하시다테까지 어떻게 가나요?",
    a: `교토역에서 특급 하시다테를 타면 환승 없이 2시간 14분 걸리며, 지역 관광 사이트의 참고 예시로 지정석 요금은 편도 ¥4,790입니다. 단카이 고속버스는 더 저렴하고 소요 시간도 비슷합니다. 교토역에서 아마노하시다테역까지 2시간 5분, 요금은 날짜에 따라 ¥3,400~¥3,900이며 하루 6회 왕복합니다. 첫 버스는 07:20에 출발해 09:25에 도착합니다. 1~2회 환승하는 더 저렴한 열차는 약 3시간, ¥3,840~¥3,860입니다. 이네까지는 단카이 노선버스(¥400)로 1시간 더 가야 하므로, 하루에 두 곳을 모두 보려면 아마노하시다테와 이네 당일 투어가 더 간단합니다. ${NOW} 확인.`,
  },
  {
    q: "아마노하시다테와 이네를 하루에 둘러볼 수 있나요?",
    a: `네. 당일 투어를 이용하면 교토나 오사카에서 9~11시간 동안 두 곳과 이네만 유람선까지 둘러봅니다. 교토에서 자유여행으로 가면 열차와 버스로 편도 약 3시간 걸립니다. 2026년 12월 20일까지는 관광 급행버스가 아마노하시다테역에서 이네까지 09:50, 10:50, 12:50에 출발하고 이네에서 12:30, 14:30, 15:50에 돌아오므로(편도 ¥1,200), 교토에서 07:20 고속버스를 타고 16:20 버스로 돌아오면 하루 일정을 모두 소화할 수 있습니다. 이네만 유람선 마지막 배는 16:00입니다. ${NOW} 확인.`,
  },
  {
    q: "아마노하시다테 당일 투어는 이용할 만한가요?",
    a: `하루 일정이라면 그렇습니다. 가장 가기 어려운 곳이 이네이기 때문입니다. 이네에는 철도가 없어서 자유여행으로 가면 몇 편 안 되는 버스 출발 시간에 맞춰 하루를 짜야 합니다. 투어는 아마노하시다테, 이네 후나야, 그리고 대부분 이네만 유람선까지 환승 없이 9~11시간에 둘러봅니다. 투어 요금은 날짜에 따라 달라지므로 상품 페이지에서 확인하세요. 자유여행은 버스 교통비가 약 ¥8,300~¥9,300이고 여기에 유람선 ¥1,200이 더해집니다. 두 곳 중 한 곳에서 더 오래 머물고 싶거나 현지에서 1박할 계획이라면 자유여행이 맞습니다.`,
  },
  {
    q: "이네만 유람선은 얼마나 걸리나요?",
    a: `이네만을 도는 데 약 25분 걸립니다. 배는 히데 선착장에서 9:00부터 16:00까지 매시 정각과 30분에 연중 매일 출발하며, 요금은 성인 ¥1,200, 6~12세 ¥600이고 성인 1명당 6세 미만 1명은 무료입니다. 자유여행으로 방문할 때는 사전 예약이 필요 없습니다. 풍속 10m/s, 파고 0.8m, 가시거리 300m 미만일 때는 운항이 중단될 수 있습니다. ${NOW} 확인.`,
  },
  {
    q: "겨울에 아마노하시다테에서는 무엇이 운영하나요?",
    a: `두 전망대와 이네만 유람선 모두 운영 시간을 줄여 계속 운영합니다. 뷰랜드는 11월 16일부터 2월 15일까지 9:00~16:30에 운영합니다(¥1,000). 가사마쓰 공원 케이블카는 12월과 1월에 9:00~17:00에 운행하며(왕복 ¥800), 리프트는 1월 5일까지 10:00~16:00에 운행한 뒤 2월 말까지는 주말과 공휴일에만 운행합니다. 이네만 유람선은 매일 9:00부터 16:00까지 30분 간격으로 운항합니다(¥1,200). 2026년 12월 15~18일은 피하세요. 뷰랜드는 12월 15~17일, 가사마쓰 공원은 12월 18일에 휴무입니다. 이네행 급행버스는 2026년 12월 20일에 운행을 마치며, 그 뒤 자유여행으로 이네에 가려면 노선버스(¥400)를 타야 합니다. ${NOW} 확인.`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "교토에서 아마노하시다테 당일치기는 갈 만한가요?",
    a: `이네를 함께 둘러보고 긴 일정이 부담스럽지 않다면 가볼 만합니다. 아마노하시다테는 소나무로 덮인 길이 3.6km의 모래톱이며, JR 서일본은 이곳의 소나무가 5,000그루가 넘는다고 소개합니다. 이네의 후나야 약 230채와 함께 보면 교토 시내에서는 볼 수 없는 교토부의 다른 모습을 만날 수 있습니다. 다만 이동에 시간이 많이 걸립니다. 특급으로 편도 2시간 14분, 투어라면 하루 9~11시간이 걸립니다. 교토 일정이 이틀뿐이라면 시내에서 보내세요. 사흘 이상이라면 여유 있는 하루에 넣을 만한 방문할 만한 여행지입니다. ${OWN} 확인.`,
  },
  {
    q: "아마노하시다테에서 이네까지 어떻게 가나요?",
    a: `2026년 12월 20일까지는 아마노하시다테역에서 09:50, 10:50, 12:50에 출발하는 관광 급행버스를 탈 수 있습니다(편도 ¥1,200, 또는 이 버스 1일 승차권 ¥1,500). 연중 언제든 가마이리 또는 이네 우체국 앞 방면 단카이 노선버스를 탈 수 있으며, 지역 관광 사이트와 단카이 시간표 기준으로 약 1시간 걸리고, 단카이의 구역 상한 요금으로 이네만 / 히데까지 ¥400입니다. 돌아올 때 급행버스는 이네에서 12:30, 14:30, 15:50에 출발합니다. ${NOW} 확인.`,
  },
  {
    q: "아마노하시다테는 언제 가는 것이 가장 좋나요?",
    a: `가장 좋은 달이 따로 있지는 않습니다. JR 서일본은 봄 벚꽃, 여름의 푸른 소나무, 가을 단풍, 겨울 눈을 소개합니다. 주의해야 할 점은 겨울 운영 시간입니다. 케이블카는 연중 운행하지만 12월과 1월에는 17:00에 운행을 마치고, 뷰랜드는 11월 16일부터 2월 15일까지 16:30에 문을 닫으며, 1월 6일부터 2월 말까지 가사마쓰 리프트는 주말과 공휴일에만 운행합니다. 겨울은 교토 해안의 대게 시즌이기도 하며, 지역 관광 사이트에 따르면 11월 6일부터 3월 20일 무렵까지입니다. 눈이 내릴지는 미리 알 수 없으므로, 설경을 기대하기보다는 한적한 분위기와 대게를 즐기고 싶을 때 겨울을 고르세요. ${NOW} 확인.`,
  },
  {
    q: "비가 오면 어떻게 되나요?",
    a: `전망대에서 보이는 풍경은 제한되지만 일정 대부분은 그대로 진행됩니다. 이네만 유람선이 공개한 운항 중단 조건은 풍속 10m/s, 파고 0.8m, 가시거리 300m 미만이며, 비만으로는 운항이 중단되지 않습니다. 가사마쓰 리프트는 날씨나 점검으로 운행이 중단될 수 있고, 뷰랜드 리프트도 별도로 운행 중단 일정을 공개합니다. 환불 규정은 투어 상품마다 다릅니다. 한 상품은 악천후로 운영사가 취소하면 일정 변경이나 전액 환불을 제공하고, 다른 상품은 일부 일정이 취소된 투어는 환불하지 않는다고 안내합니다. 예약하는 상품 페이지의 문구를 확인하세요.`,
  },
  {
    q: "아이와 함께 이 당일치기를 할 수 있나요?",
    a: `네. 다만 주의해야 할 점은 일정의 길이입니다. 9~11시간이 걸리고 그중 상당 시간을 버스에서 보냅니다. 유람선은 6~12세 ¥600이고 성인 1명당 6세 미만 1명은 무료이며, 케이블카는 초등학생(어린이) 왕복 ¥400입니다. 뷰랜드는 초등학생 ¥500이고 대관람차가 있어 아이와 함께 가기에 더 편한 전망대입니다. 먼저 투어 자체의 규정을 확인하세요. 교토 아마노하시다테와 이네 후나야 투어 상품은 0~2세는 좌석 없이 무료로 탈 수 있고, 2세부터는 성인 요금을 받습니다.`,
  },
  {
    q: "투어 상품의 취소 규정은 어떻게 되나요?",
    a: `상품 페이지에는 투어에 따라 이용일 24시간 전 또는 48시간 전까지 무료로 취소할 수 있다고 안내되어 있습니다. 미야마 경유 상품 일부는 48시간 전까지입니다. 지각하거나 투어에 불참하면 환불되지 않으며, 교토 출발 상품 중 일부 상품은 최소 출발 인원 10명이 모이지 않으면 취소하고 다른 시간대로 변경하거나 환불해 줍니다. ${OWN}에 확인한 각 상품 페이지의 조건이므로, 결제 전에 방문 날짜에 표시되는 조건을 확인하세요.`,
  },
  {
    q: "JR 간사이 와이드 패스로 아마노하시다테에 갈 수 있나요?",
    a: `JR 서일본은 이 패스(5일간 ¥12,000)로 갈 수 있는 목적지로 아마노하시다테를 소개하며, 2026년 12월 3일에 확인한 패스 노선도에는 후쿠치야마와 니시마이즈루에서 아마노하시다테까지 가는 교토 단고 철도가 이용 가능 구역 안에 표시되어 있습니다. 이네행 노선버스는 별도 요금입니다.`,
  },
];

const SAME_DAY_KO: Partial<KlookSameDayCard>[] = [
  {
    label: "교토역 주변 호텔",
    kind: "호텔",
    ctaLabel: "교토역 주변 호텔 보기 →",
    why: "07:20 고속버스와 특급 열차가 교토역에서 출발하고, 이네만 투어도 약 17:30에 교토역으로 돌아오므로 전날 밤에는 역까지 걸어갈 수 있는 숙소에 묵는 것이 가장 좋습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    kind: "eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "자유여행이라면 이네에서 출발하는 버스 3편의 시간을, 투어라면 집합 장소에서 버스를 찾는 방법을 휴대폰으로 확인하게 됩니다.",
  },
];
const sameDayCards: KlookSameDayCard[] = amanohashidateAnswerCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_KO[i] ?? {}),
);

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "교토역 주변 호텔",
    ctaLabel: "교토역 주변 호텔 보기 →",
    why: "안내된 투어는 약 7:30에 출발하고 열차와 고속버스도 교토역에서 출발하므로, 전날 어디에 묵느냐에 따라 일어나야 하는 시간이 달라집니다.",
  },
  {
    label: "도쿄 → 교토 신칸센 승차권",
    ctaLabel: "도쿄 → 교토 티켓 보기 →",
    why: "투어는 이른 아침에 출발해 17:30~18:30 무렵 시내로 돌아오므로, 도쿄에서 온다면 전날 교토에 도착해야 합니다.",
  },
  {
    label: "JR 하루카 공항 특급 티켓",
    ctaLabel: "하루카 티켓 보기 →",
    why: "간사이 공항에서 투어 전날 밤 교토역 주변으로 갈아타지 않고 바로 갈 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "7:30 집합 장소를 찾을 때나, 자유여행이라면 이네행 버스 시간표를 휴대폰으로 계속 확인하게 됩니다.",
  },
];
const tripPrepItems: KlookTripPrepItem[] = amanohashidateTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
    title: "교토 아마노하시다테와 이네 후나야 당일 투어",
    desc: "지온지, 아마노하시다테 케이블카, 이네 후나야 주변 자유 시간이 포함된 그룹 버스 투어로, 07:30~18:30으로 안내되어 있고 이네만 유람선은 추가 옵션입니다",
  }),
  withKlookLocale(amanohashidateIneBayScenicTour, LOCALE, {
    title: "아마노하시다테, 이네 후나야와 이네만 당일 투어",
    desc: "오사카 또는 교토에서 출발하며 출발지와 다른 도시에서 하차할 수 있고, 케이블카와 이네만 유람선 탑승권이 포함된 패키지가 있습니다",
  }),
  withKlookLocale(amanohashidateIneChionjiTour, LOCALE, {
    title: "바다의 교토 당일 투어: 아마노하시다테, 이네, 지온지",
    desc: "오사카 또는 교토에서 출발하는 10.5시간 일정으로, 이네만 유람선과 지온지를 둘러보며 단고 해상열차는 선택 사항이고 일부 플랜에는 지역 특선 식사가 포함됩니다",
  }),
  withKlookLocale(amanohashidateIneMiyamaTour, LOCALE, {
    title: "아마노하시다테, 이네 후나야와 미야마 초가집 마을 당일 투어",
    desc: "모래톱, 후나야, 미야마 초가집 마을 세 곳을 9~10시간에 둘러보며, 오사카 또는 교토에서 출발합니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "아마노하시다테 당일치기" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoAmanohashidateIneDayTripPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            교토 북부 해안의 소나무가 늘어선 모래톱과 후나야가 늘어선 만을 둘러보는 하루입니다. 이동이 가장 까다로운 구간은 여정의 마지막 1시간이므로, 이 가이드에서는 그 구간의 교통편을 중심으로 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {["확인일이 명시된 공식 요금과 운영 시간", "투어와 열차 비교표", "시간대별 하루 일정", "교토 또는 오사카 출발"].map((t) => (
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
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>교토에서 아마노하시다테까지는 교토역에서 특급 하시다테를 타세요. 환승 없이 2시간 14분, 지정석 요금은 편도 {RAIL_ONE_WAY}(왕복 {RAIL_RETURN})입니다.</strong> 단카이 고속버스는 2시간 5분에 <strong>¥3,400~¥3,900</strong>이고, 이네까지는 노선버스로 약 1시간 더 갑니다(<strong>¥400</strong>). 교토에서 아마노하시다테 당일치기로 이네 후나야까지 둘러보려면, 아마노하시다테와 이네 당일 투어가 환승 없이 <strong>9~11시간</strong>에 두 곳을 모두 돌아봅니다(바다의 교토, 단카이 기준, 최종 확인: {LAST_CHECKED}).
            </p>
            <p className={styles.verdictText}>
              자유여행 교통비는 고속버스와 급행버스로 약 ¥8,300~¥9,300, 열차와 노선버스로 ¥10,380이며, 여기에 약 25분간의 이네만 유람선(<strong>¥1,200</strong>)이 더해집니다. 겨울에도 두 전망대와 유람선은 운영 시간을 줄여 운영하며, 이네행 급행버스는 2026년 12월 20일에 운행을 마칩니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                아마노하시다테와 이네 투어 →
              </KlookLink>
              <KlookLink href={BAY_SCENIC_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                유람선 탑승권 포함 투어 →
              </KlookLink>
            </div>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>교토에서 열차</p>
                <p className={styles.verdictStatValue}>아마노하시다테까지 2시간 14분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>투어 소요 시간</p>
                <p className={styles.verdictStatValue}>교토 또는 오사카 출발 9~11시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>이네만 유람선</p>
                <p className={styles.verdictStatValue}>¥1,200, 약 25분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>자유여행, 교토에서 이네까지</p>
                <p className={styles.verdictStatValue}>편도 약 3시간</p>
              </div>
            </div>
          </div>
        </div>

        {/* R05 (15 Dec 2026): "amanohashidate from kyoto" answered first, with every way there in one table. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>교토에서 아마노하시다테까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            교토역에서 특급 하시다테를 타세요. 환승 없이 2시간 14분, 편도 ¥4,790입니다. 단카이 고속버스는 ¥3,400~¥3,900으로 더 저렴하고 2시간 5분 걸리지만, 노선버스로 1시간을 더 가지 않고 이네 후나야까지 가는 방법은 아마노하시다테와 이네 당일 투어뿐입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["교토 → 아마노하시다테", "소요 시간", "성인 편도 요금", "환승", "이네까지 가나요?"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {getThereRows.map((row, i) => (
                    <tr key={row.way}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.way}</strong> : row.way}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.fare}</strong> : row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.changes}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.ine}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            {[SOURCES[0], SOURCES[1], ROUTEBUS_SOURCE, SOURCES[3]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            열차 요금은 지역 관광 사이트의 지정석 참고 예시입니다. 고속버스 요금은 날짜별 요금 달력을 따르며, 가장 높은 요금은 12월 25일부터 1월 5일까지 적용됩니다. 투어 소요 시간은 {OWN}에 확인한 클룩 상품 페이지 기준입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              교토 출발 아마노하시다테와 이네 당일 투어 →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              미야마 초가집 마을 포함 →
            </KlookLink>
          </div>
          <KlookSameDayCards heading="아마노하시다테 당일 일정에 맞춰 함께 예약할 것" cards={sameDayCards} />
          <Stay22Map address={STAY22_KYOTO_MAPS["Kyoto Station"]} label="교토역" locale={LOCALE} />
        </section>

        {/* Table 1: tour vs on your own, conclusion first. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어와 열차</span>
          <h2 className={styles.sectionTitle}>아마노하시다테 당일 투어를 이용할까요, 열차로 갈까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하루 일정이라면 투어를 예약하세요. 환승하거나 버스 시간표를 신경 쓰지 않고 아마노하시다테, 이네 후나야, 이네만 유람선을 모두 둘러볼 수 있는 방법은 투어뿐입니다. 자유여행은 버스 교통비가 약 ¥8,300~¥9,300이며, 여유 있게 다니거나 현지에서 1박할 계획이라면 적합합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "당일 투어", "자유여행: 고속버스 + 급행버스", "자유여행: 특급 + 노선버스"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourVsSelfRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.tour}</strong> : row.tour}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bus}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.train}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            {SOURCES.slice(0, 2).concat(SOURCES[3], SOURCES[5]).map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            투어 소요 시간과 포함 사항은 {OWN}에 확인한 클룩 상품 페이지 기준이며, 방문 날짜의 요금은 상품 페이지에서 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              아마노하시다테 당일 투어 보기 →
            </KlookLink>
            <KlookLink href={BAY_SCENIC_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              이네만 유람선 포함 투어 →
            </KlookLink>
          </div>
        </section>

        {/* Table 2: the day by the clock. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>일정</span>
          <h2 className={styles.sectionTitle}>아마노하시다테와 이네 1일 일정은 어떻게 짜나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            자유여행이라면 교토역에서 07:20 고속버스를 타고 18:30에 돌아옵니다. 투어는 약 07:30부터 17:30까지입니다. 2026년 12월 20일까지는 이네행 급행버스가 있어 차 없이도 자유여행으로 하루 일정을 짤 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["시간", "자유여행(2026년 12월 20일까지)", "이네만 당일 투어(상품 페이지 기준)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dayPlanRows.map((row, i) => (
                    <tr key={row.time}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.time}</strong> : row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.self}</strong> : row.self}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tour}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 버스 시간은{" "}
            <a href={SOURCES[1]} target="_blank" rel="noopener noreferrer">tankai.jp</a>(2026년 10월 1일 시간표 개정)와{" "}
            <a href={SOURCES[3]} target="_blank" rel="noopener noreferrer">바다의 교토 DMO 공지</a>, 유람선은{" "}
            <a href={SOURCES[5]} target="_blank" rel="noopener noreferrer">tankai.jp</a> 기준입니다. 투어 일정은 {OWN}에 확인한 이네만 투어 상품 페이지 기준입니다. 12월 20일 이후에는 노선버스로 이네에 가야 하므로, 평일과 공휴일 시간을 단카이 시간표에서 확인하세요.
          </p>
        </section>

        <EsimCtaTop />

        {/* Worth it */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>교토에서 아마노하시다테 당일치기는 갈 만한가요?</h2>
          <p className={styles.bodyText}>
            하루 정도 여유가 있고 이네도 함께 둘러볼 계획이라면 가볼 만합니다. JR 서일본에 따르면 아마노하시다테는 길이 약 <strong>3.6km</strong>의 모래톱으로 <strong>5,000그루</strong>가 넘는 소나무가 있고, 이네에는 만을 따라 <strong>후나야 약 230채</strong>가 늘어서 있습니다. 두 곳 모두 교토 시내에서는 볼 수 없는 풍경이라 일부러 찾아갈 만합니다.
          </p>
          <p className={styles.bodyText}>
            다만 이동 거리가 깁니다. 교토 일정이 이틀이라면{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">교토 2일 일정(영어)</Link>을 참고해 시내에서 보내세요. 사흘 이상이라면{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">교토 3일 일정(영어)</Link>의 여유 있는 날에 나라나 우지 대신 넣을 수 있습니다.
          </p>
        </section>

        {/* Tours */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어 비교</span>
          <h2 className={styles.sectionTitle}>아마노하시다테와 이네 당일 투어는 어떤 것을 예약할까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            기본 구성을 원한다면 교토 아마노하시다테와 이네 후나야 투어부터 보세요. 탑승권을 미리 준비해 두고 싶거나 출발한 도시와 다른 도시에서 일정을 마쳐야 한다면 이네만 투어를 고르세요. 이네에서 보내는 시간보다 초가집 마을이 더 중요할 때만 미야마 포함 상품을 고르세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["투어", "출발지", "소요 시간", "방문지", "케이블카와 유람선", "점심", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.86rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.stops}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.tickets}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.lunch}</td>
                      <td style={{ fontSize: "0.82rem" }}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            이 표는 검색 결과에 표시된 상품 정보를 바탕으로 정리했으므로 모든 항목이 나와 있지는 않으며, 패키지 구성은 날짜에 따라 다릅니다. 방문 날짜의 상품 페이지에서 현재 요금, 집합 장소, 패키지 포함 사항을 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              교토 아마노하시다테와 이네 투어 →
            </KlookLink>
            <KlookLink href={CHIONJI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              지온지 포함 투어 →
            </KlookLink>
            <KlookLink href={MIYAMA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              미야마 포함 투어 →
            </KlookLink>
          </div>
        </section>

        {/* One day */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>하루 일정</span>
          <h2 className={styles.sectionTitle}>아마노하시다테와 이네를 하루에 둘러볼 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 위에서 소개한 투어가 모두 두 곳을 하루에 둘러보는 일정입니다. 이네만 투어 상품 페이지에는 7:30 출발, 13:30 무렵 유람선, 교토역 약 17:30 또는 도톤보리 약 18:30 도착으로 안내되어 있습니다. 자유여행이라면 교토에서 편도 약 3시간이므로 하루 중 약 6시간을 이동에 쓰게 됩니다. 버스를 어떻게 이어서 타는지는 위의 일정표에서 볼 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            하루 일정은 세 가지 시각을 기준으로 짜야 합니다. 이네만 유람선 마지막 배 <strong>16:00</strong>, 가사마쓰 리프트 운행 종료 <strong>16:00</strong>, 뷰랜드 입장권 판매 마감 <strong>17:00</strong>이며, 뷰랜드는 11월 16일부터 <strong>16:30</strong>에 문을 닫습니다. 투어라면 가이드가 시간을 맞춰 주고, 자유여행이라면 이 시각을 기준으로 역산해 일정을 짜세요.
          </p>
        </section>

        {/* Getting there */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>아마노하시다테에서 이네까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            아마노하시다테역에서 단카이 노선버스를 타면 약 1시간, 이네만 / 히데까지 ¥400입니다. 아마노하시다테까지는 쉽게 갈 수 있지만, 이네까지 이동하기는 까다롭습니다. 이네에는 철도가 없으므로 이네 관광협회 안내대로 관광 급행버스(2026년 12월 20일까지)나 <strong>가마이리</strong> 또는 <strong>이네 우체국 앞</strong> 방면 노선버스를 타야 합니다. 철도 패스 중에서는{" "}
            <Link href="/ko/guides/transport/kansai-wide-area-pass" style={linkStyle}>JR 간사이 와이드 패스</Link>
            (5일간 ¥12,000) 안내에는 아마노하시다테가 패스로 갈 수 있는 여행지로 소개되어 있으며, JR 서일본의 패스 노선도에는 아마노하시다테까지 가는 교토 단고 철도가 이용 가능 구역 안에 표시되어 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["경로", "소요 시간", "요금", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            {[SOURCES[0], SOURCES[1], SOURCES[3], SOURCES[4], ROUTEBUS_SOURCE, SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            교토와 오사카 중 어디에서 출발하는 것이 더 쉬울까요?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            교토에서 출발하는 것이 더 편리합니다. 직통 특급과 07:20 고속버스가 있습니다. 오사카에서는 열차로 후쿠치야마에서 갈아타야 하고, 첫 고속버스가 아마노하시다테에 12:18에 도착하므로 이네까지 둘러보기에는 너무 늦습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "교토 출발", "오사카 출발"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fromCityRows.map((row, i) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.item}</strong> : row.item}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.kyoto}</strong> : row.kyoto}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.osaka}</strong> : row.osaka}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            {[SOURCES[0], SOURCES[1], SOURCES[2], SOURCES[6]].map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            투어 출발 도시는 {OWN}에 확인한 클룩 상품 페이지 기준입니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            투어 버스가 떠난 뒤에도 더 머물고 싶거나 현지에서 1박하려면 자유여행이 맞습니다. 이런 일정이라면 클룩의 2일 패스를 이용하기 좋습니다. 아마노하시다테 관광선, 가사마쓰 공원과 뷰랜드 전망대, 이네만 유람선, 지역 버스를 이용할 수 있습니다. 교토에서 가는 열차는 포함되지 않은 것으로 보입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TWO_DAY_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              아마노하시다테와 이네 2일 패스 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            열차 요금은 지역 관광 사이트의 참고 예시이며, 해당 사이트에서도 참고용으로만 보라고 안내합니다. 아마노하시다테역과 이네 사이 노선버스의 소요 시간은 지역 관광 사이트와 단카이의 현재 시간표에 나온 약 1시간을 기준으로 했습니다.
          </p>
        </section>

        <BookingEsimCard lead="아마노하시다테 여행을 준비하고 있다면, 일본에 도착하기 전에 모바일 데이터를 준비하세요." />

        {/* Official fares */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금과 운영 시간</span>
          <h2 className={styles.sectionTitle}>유람선과 전망대 요금은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            전망대 ¥800 또는 ¥1,000에 유람선 ¥1,200을 더하면, 투어 패키지에 포함되지 않았을 때 성인 1명당 ¥2,000~¥2,200입니다. 전망대는 가사마쓰 공원과 뷰랜드 중 한 곳만 방문하면 됩니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["장소", "공식 요금", "운영 시간", "알아 둘 점", "출처와 확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {officialRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>가사마쓰 공원과 뷰랜드 중 어디로 갈까요?</strong> 보고 싶은 풍경과 이용하는 투어에 따라 고르세요. 뷰랜드는 역에서 걸어갈 수 있는 곳으로, 모래톱 남쪽 몬주산에 있고 대관람차와 모노레일이 있습니다. 가사마쓰 공원은 만 건너편에 있으며 케이블카로 올라갑니다. 투어에 따라 어느 쪽에 갈지 정해져 있기도 하므로 상품 페이지를 확인하세요. 자유여행으로 방문할 때는 유람선이나 전망대를 미리 예매할 필요가 없으며, 두 운영사의 페이지 모두 사전 예매를 요구하지 않습니다.
          </p>
        </section>

        {/* Season */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>방문 시기</span>
          <h2 className={styles.sectionTitle}>겨울에 아마노하시다테에서는 무엇이 운영하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            두 전망대와 이네만 유람선은 겨울 내내 운영 시간을 줄여 운영합니다. 뷰랜드는 16:30까지, 가사마쓰 공원 케이블카는 17:00까지, 유람선은 마지막 배가 16:00입니다. 피해야 할 날짜는 2026년 12월 15~18일로, 뷰랜드에 이어 가사마쓰 공원이 공사로 휴무합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["겨울(12~2월)", "운영 시간", "성인 요금", "휴무 또는 운휴"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winterRows.map((row, i) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{i === 0 ? <strong>{row.place}</strong> : row.place}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.hours}</strong> : row.hours}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.86rem" }}>{i === 0 ? <strong>{row.off}</strong> : row.off}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            {WINTER_SOURCES.map((s, i, a) => (
              <span key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer">{s.replace("https://www.", "")}</a>
                {i < a.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            두 운영사 모두 이 날짜 외에도 날씨나 점검으로 리프트가 멈출 수 있다고 안내합니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>
            겨울(12~2월) 당일치기 전에 무엇을 알아 두어야 하나요?
          </h3>
          <ul className={styles.bodyText}>
            <li>
              <strong>눈:</strong> JR 서일본은 겨울 설경을 소개하지만, 눈이 내릴지는 미리 알 수 없습니다. 교토 시내가 아니라 교토 북부의 일기 예보를 확인하고, 날짜를 조정할 수 있다면 무료 취소가 가능한 투어 상품을 고르세요.
            </li>
            <li>
              <strong>대게 시즌:</strong>{" "}
              <a href={CRAB_SOURCE} target="_blank" rel="noopener noreferrer">지역 관광 사이트</a>에 따르면 교토 해안의 대게 시즌은 11월 6일부터 3월 20일 무렵까지이므로, 겨울에는 이네나 아마노하시다테에서 대게 점심을 즐기기 좋습니다. 일부 투어 플랜에는 현지 해산물 식사가 포함됩니다.
            </li>
            <li>
              <strong>이네만 유람선:</strong> 연중 매일 운항하지만, 단카이는 기상이 나쁘면 운항을 멈출 수 있다고 안내하며 갑판의 바닷바람은 더 차갑습니다.
            </li>
            <li>
              <strong>이네행 버스:</strong> 급행버스는 2026년 12월 20일에 운행을 마칩니다. 그 뒤 자유여행으로 이네에 가려면 노선버스(¥400, 약 1시간)를 타야 하며, 평일과 공휴일 시간표가 다릅니다.
            </li>
            <li>
              <strong>짧은 낮 시간:</strong> 전망대가 16:30~17:00에 문을 닫으므로, 09:25 버스로 도착한다면 아마노하시다테를 먼저 둘러보거나 투어에 순서를 맡기세요.
            </li>
          </ul>
          <p className={styles.bodyText}>
            다른 계절에는 JR 서일본이 봄 벚꽃, 여름의 푸른 소나무, 가을 단풍을 소개하며, 운영 시간도 길어져 한여름에는 뷰랜드와 케이블카 모두 18:00까지 운영합니다.
          </p>
        </section>

        {/* Rain and kids */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>날씨와 가족 여행</span>
          <h2 className={styles.sectionTitle}>비가 오면 어떻게 되고, 아이와 함께 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>비가 와도</strong> 대개 일정은 그대로 진행됩니다. 이네만 유람선이 공개한 운항 중단 조건은 풍속 10m/s, 파고 0.8m, 가시거리 300m 미만이며 비는 포함되지 않습니다. 비가 오면 개방형 리프트보다 케이블카가 낫고, 한 상품은 케이블카와 리프트가 모두 운행 중단되면 케이블카 요금을 환불하고 해당 일정을 산책으로 바꾼다고 안내합니다.
          </p>
          <p className={styles.bodyText}>
            <strong>아이와 함께라면</strong> 요금은 저렴하지만 전체 일정이 깁니다. 유람선은 6~12세 ¥600이고 성인 1명당 6세 미만 1명은 무료이며, 케이블카는 왕복 ¥400, 뷰랜드는 초등학생 ¥500입니다. 투어 규정은 이와 다릅니다. 교토 아마노하시다테와 이네 후나야 투어 상품은 2세부터 성인 요금을 받습니다. 모든 요금은 {OWN}에 확인했습니다.
          </p>
        </section>

        {/* Cancellation */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>언제 예약하고, 취소할 수 있나요?</h2>
          <p className={styles.bodyText}>
            교토 일정이 정해지면 예약하고, 주말이나 성수기라면 더 일찍 예약하세요. 예약 가능 여부는 투어와 날짜마다 달라 매진 시점이 정해져 있지 않으므로, 전날이 아니라 지금 방문 날짜를 확인하세요. 모두 그룹 투어이므로 당일 예약은 기대하지 않는 것이 좋습니다.
          </p>
          <p className={styles.bodyText}>
            상품 페이지에는 투어에 따라 이용일 <strong>24시간 또는 48시간 전</strong>까지 무료로 취소할 수 있다고 안내되어 있습니다. 지각하거나 투어에 불참하면 환불되지 않으며, 교토 출발 상품 중 일부 상품은 최소 출발 인원 10명이 모이지 않으면 취소될 수 있습니다. 기상 상황에 따른 취소 규정도 상품마다 다르므로 결제 전에 확인하세요. {OWN}에 확인한 조건입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 방문 날짜 확인하기 →
            </KlookLink>
            <KlookLink href={MIYAMA_KYOTO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              교토 출발 미야마 포함 투어 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="출발 전 준비"
          heading="아마노하시다테 당일 일정에 맞춰 무엇을 예약하면 좋을까요?"
          intro="7:30에 출발하므로 전날 밤 숙소부터 일정에 포함해 생각해야 합니다. 투어 전후로 필요한 예약을 모았습니다. 방문 날짜의 요금은 상품 페이지에서 확인하세요."
          items={tripPrepItems}
        />

        <EsimCtaBottom />

        {/* FAQ */}
        <section className={styles.faqSection}>
          <span className={styles.sectionLabel}>FAQ</span>
          <h2 className={styles.sectionTitle}>자주 묻는 질문</h2>
          <div className={styles.faqList}>
            {faqItems.map((item, i) => (
              <details key={item.q} className={styles.faqItem}>
                <summary className={styles.faqSummary}>
                  <span>{i + 1}. {item.q}</span>
                  <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className={styles.faqBody}>{item.a}</div>
              </details>
            ))}
          </div>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.2rem", marginTop: "2rem" }}>더 많은 질문</h3>
          <div className={styles.faqList}>
            {moreFaqItems.map((item, i) => (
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
          heading="클룩의 아마노하시다테와 이네 투어"
          intro="대부분 이 네 상품 중에서 고르게 됩니다. 방문 날짜의 현재 요금과 패키지 옵션은 상품 페이지에서 확인하세요."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kyoto-3-day-itinerary", title: "교토 3일 일정(2026): 일차별 코스와 미리 예약할 것(영어)" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "교토에서 즐길 거리(2026): 사찰, 방문 시간, 미리 예약할 곳(영어)" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "교토 숙소(2026): 노선과 이동 시간으로 비교한 숙박 지역(영어)" },
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "히메지성 당일치기(2026): 입장료 ¥2,500, 오사카와 교토에서 가는 시간(영어)" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "아리마 온천 당일치기(2026): 오사카, 고베 출발과 온천 요금(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>버스 시간표 걱정 없이 투어 버스 한 대로 다녀오세요</h2>
            <p className={styles.ctaBannerDesc}>
              모래톱과 후나야 사이는 버스로 약 1시간 걸립니다. 투어를 이용하면 교토나 오사카에서 한 번의 예약으로 두 곳을 모두 다녀올 수 있습니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={FULL_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                아마노하시다테 투어 보기 →
              </KlookLink>
              <KlookLink href={BAY_SCENIC_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                이네만 투어 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
