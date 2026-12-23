import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  capeKamuiOtaruCanalCruiseDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruAsarigawaSkiDayTour,
  otaruCanalCruiseSealCarving,
  otaruShakotanYoichiCoachTour,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  sapporoKokusaiOtaruDayTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";
import Stay22Map from "../../../../components/Stay22Map";

// Added 12 Dec 2026 (task jtk-20261212-TR02). Mirrors the English guide
// (pages/guides/attractions/otaru-day-trip-from-sapporo.tsx) section for section; every figure,
// date and source comes from that page and none was added for this edition. The title leads
// with 삿포로 오타루 당일치기 (Naver / Google Korea), with 오타루 여행 코스 in the H1 and description.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/otaru-day-trip-from-sapporo";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "삿포로 오타루 당일치기" }];

const OWN = dateLabel("2026-11-01", LOCALE);
const SEASON_ISO = "2026-11-06";
const SEASON = dateLabel(SEASON_ISO, LOCALE);
const FESTIVAL_CHECKED = dateLabel("2026-10-30", LOCALE);
const JMA_CHECKED = dateLabel("2026-10-28", LOCALE);
const LAST_CHECKED = dateLabel("2026-11-17", LOCALE);

const JR_FARE = "¥800";
const JR_FAST = "약 35분";
const BUS_FARE = "¥730";
const BUS_RETURN = "¥1,360";
const CRUISE_DAY = "¥1,800";
const CRUISE_NIGHT = "¥2,000";
const CRUISE_CHILD = "¥500";
const AIRPORT_FARE = "¥1,230";
const FEB_MAX = "0.4°C";
const SNOW_LIGHT_PATH = "2027년 2월 6~13일";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const transportRows = [
  {
    leg: "추천: 삿포로 → 오타루, JR 쾌속 에어포트(快速エアポート)",
    time: "약 35분",
    fare: `성인 편도 ${JR_FARE}(자유석), 4호차 U시트 지정석은 ¥1,800`,
    note: `가장 일반적인 방법이며 예약할 것이 없습니다. 1·2·3·5·6호차가 자유석입니다. 신치토세 공항으로 가는 열차와 같은 열차라 1시간에 여러 편이 다니고, Kitaca·Suica·PASMO 모두 개찰구에서 사용할 수 있습니다. 요금과 시간은 ${LAST_CHECKED}에 JR 홋카이도 사이트에서 다시 확인했습니다.`,
  },
  {
    leg: "삿포로 → 오타루, 보통열차(普通)",
    time: "약 46분",
    fare: `성인 ${JR_FARE}, 쾌속과 같은 요금`,
    note: "요금은 같고 10분 정도 더 걸리므로, 승강장에 마침 열차가 정차해 있을 때만 이용할 만합니다. 2026년 10월 30일에 같은 JR 홋카이도 페이지에서 확인한 수치입니다.",
  },
  {
    leg: "삿포로 → 오타루, 고속버스(高速おたる号)",
    time: "마루야마 경유 약 1시간, 홋카이도대학 경유 1시간 3분, 보요다이 경유 1시간 5분",
    fare: `편도 ${BUS_FARE}, 왕복 ${BUS_RETURN}`,
    note: `${JR_FARE}보다 싼 ${BUS_FARE}가 버스를 탈 유일한 이유이고, 대신 편도마다 15분 정도 더 걸립니다. 홋카이도 주오 버스 공식 요금, 확인일 ${OWN}.`,
  },
  {
    leg: "신치토세 공항 → 오타루, 직통",
    time: "최단 73분",
    fare: `${AIRPORT_FARE}은 삿포로까지의 요금입니다. 오타루는 더 멀기 때문에 오타루까지 승차권을 사세요`,
    note: `JR 홋카이도 공식 수치입니다. 쾌속 에어포트는 갈아타지 않고 삿포로를 지나 오타루까지 가므로, 점심 전에 도착하는 항공편이라면 도착 당일 오후를 오타루에서 보낼 수 있습니다. 확인일 ${OWN}.`,
  },
  {
    leg: "오타루 → 요이치(닛카 증류소)",
    time: "JR 하코다테 본선으로 약 30분, 또는 오타루역 버스 터미널에서 버스로 약 40분",
    fare: "승차 전에 역에서 요금을 확인하세요. 확인한 운영사 페이지에는 이 구간 요금이 없습니다",
    note: `닛카의 공식 교통 안내 페이지에 중요한 안내가 있습니다. "오타루역과 요이치역 사이에는 운행하는 열차가 적습니다". 증류소는 요이치역에서 걸어서 5분입니다. 확인일 ${OWN}.`,
  },
  {
    leg: "삿포로 출발 가이드 당일 투어",
    time: "하루 종일, 삿포로에서 픽업",
    fare: "1인당, 이용 날짜별 요금. 클룩 가격은 날짜에 따라 달라지니 상품 페이지에서 확인하세요",
    note: "투어로 사는 것은 간단한 오타루 구간이 아니라, 열차로 가기 불편한 요이치, 가무이곶, 스키장, 스노 파크 같은 나머지 일정입니다.",
  },
];

const stopRows = [
  {
    stop: "오타루 운하(小樽運河)",
    where: "JR 오타루역에서 내리막길로 걸어서 약 10분",
    allow: "걸어서 30~45분",
    cost: "산책은 무료, 크루즈는 별도",
    note: "사진에 나오는 풍경은 운하를 따라 늘어선 창고 건물과 산책로의 가스등입니다. 볼거리는 이 풍경 하나라 오후 내내 머물 곳은 아닙니다. 그래서 운하만 목적지로 삼지 말고 크루즈나 사카이마치와 묶어 일정을 짜는 것이 현실적입니다.",
  },
  {
    stop: "오타루 운하 크루즈",
    where: "주오바시(中央橋)의 매표소와 선착장, 역에서 조금 걸으면 도착",
    allow: "40분, 그리고 운영사가 요청하는 출발 15분 전 도착",
    cost: `성인 주간 ${CRUISE_DAY}, 야간 ${CRUISE_NIGHT}, 초등학생(어린이)은 주야간 모두 ${CRUISE_CHILD}`,
    note: `운영사 공식 요금과 소요 시간, 확인일 ${SEASON}. 성인 요금은 중학생부터입니다. 겨울에는 지붕이 있는 배로 운항하지만 날씨 때문에 결항될 수 있고, 이 해안에서는 실제로 자주 일어나는 일입니다. 운하는 낮 풍경보다 가스등이 켜진 밤 풍경이 볼거리이므로 야간 크루즈를 추천합니다.`,
  },
  {
    stop: "사카이마치 거리(堺町通り)",
    where: "운하에서 이어지는 옛 상인 지구의 중심 거리",
    allow: "1~2시간",
    cost: "무료. 다만 쇼핑을 하게 됩니다",
    note: "옛 은행과 창고를 고친 건물에 유리 공방, 오르골 가게, 과자점, 증기 시계가 있습니다. 오타루에서 실제로 시간을 가장 많이 쓰는 곳이며, 2시간 방문이 짧게 느껴지는 이유입니다.",
  },
  {
    stop: "스시: 스시야 거리와 길거리 노점",
    where: "운하에서 역 쪽으로 몇 블록 들어간 곳",
    allow: "점심 1시간",
    cost: "가게별 가격. 이 페이지에는 싣지 않습니다",
    note: "오타루는 어항이고, 사진보다 먹기 위해 찾아오는 것이 스시입니다. 주말에는 인기 있는 가게를 예약해 두는 것이 좋으며, 이 하루 일정에서 사실상 필요한 예약은 이것뿐입니다.",
  },
  {
    stop: "덴구야마 로프웨이",
    where: "역에서 내륙 쪽으로 버스를 타고 이동",
    allow: "올라가는 시간 포함 1.5~2시간",
    cost: "2026-27 겨울 시즌 왕복 성인 ¥2,000, 어린이 ¥1,000. 2026년 여름 시즌은 성인 ¥1,800",
    note: `로프웨이 공식 페이지, 확인일 ${SEASON}. 이번 겨울 시즌은 2026년 11월 28일~2027년 3월 28일이고, 9:00부터 12분 간격, 일반 운행일 상행 막차 19:48·하행 막차 20:00이며(2026년 12월 11일 재확인), 12월 31일과 1월 1~3일은 일찍 끝납니다. 해가 진 뒤 시내 야경을 보려면 늦게 가세요. 2026년 여름 시즌은 4월 25일~11월 3일이었고, 시즌 사이에는 시설 점검을 위해 운행을 중단합니다.`,
  },
  {
    stop: "닛카 위스키 요이치 증류소",
    where: "서쪽 옆 마을, JR 요이치역에서 걸어서 5분",
    allow: "왕복 이동 포함 2~3시간",
    cost: "견학 무료, 박물관 내 시음 바는 유료",
    note: `닛카 공식 안내, 확인일 ${SEASON}: "증류소 견학은 무료입니다", "사전 예약을 부탁드립니다". 예약은 최대 4주 전부터 받으며 당일 대기 접수는 없습니다. 예약이 없어도 숍, 리타스 키친(Rita's Kitchen), 닛카 뮤지엄은 이용할 수 있지만 생산 구역은 볼 수 없습니다. 12월 23일~1월 7일과 6월 11일은 휴관합니다.`,
  },
];

const shapeRows = [
  {
    shape: "반나절(출발부터 삿포로 복귀까지 약 4시간)",
    covers: "운하, 사카이마치, 증기 시계, 점심",
    verdict: "오타루를 봤다고 말하기에 충분하며, 나머지 시간을 삿포로에서 보낼 때 맞는 선택입니다",
    note: `${JR_FARE} 열차 두 번, 열차 이동 시간은 합계 약 1시간 10분입니다. 9:00에 삿포로를 출발하면 14:00에 돌아와 오후를 그대로 쓸 수 있습니다.`,
  },
  {
    shape: "하루 종일(약 8시간)",
    covers: "위 일정에 운하 크루즈, 그리고 덴구야마 또는 오타루 수족관",
    verdict: "대부분의 여행자에게 추천하는 일정입니다. 바쁜 오전보다 여유 있는 오후가 이 마을에 잘 맞습니다",
    note: "일정을 길게 잡을 이유가 하나 있습니다. 운하는 해가 진 뒤가 더 좋고, 홋카이도는 가을 중반부터 초봄까지 해가 일찍 져서 늦게까지 머물지 않아도 야경을 볼 수 있습니다.",
  },
  {
    shape: "요이치까지 가는 긴 하루(10시간 이상)",
    covers: "오전 오타루, 오후 닛카 증류소",
    verdict: "증류소를 위해서라면 갈 만하며, 이 하루 중 가이드 투어가 혼자 가는 것보다 확실히 나은 유일한 일정입니다",
    note: `닛카는 예약을 요청하고 공식 교통 안내에서 오타루와 요이치 사이에 열차 운행 횟수가 적다고 안내합니다. 열차 운행 횟수가 적은 구간을 지나 정해진 견학 시간에 맞춰 도착해야 한다는 점이 문제이며, 가이드 투어를 이용하면 이 문제가 없어집니다. 확인일 ${OWN}.`,
  },
  {
    shape: "오타루 1박",
    covers: "불 켜진 운하, 스시 저녁, 단체 버스가 오기 전의 아침",
    verdict: "많이 알려지지 않았지만 추천할 만한 선택이며 비용 부담도 거의 없습니다. 오타루에서 삿포로까지는 열차로 ¥800입니다",
    note: "특히 2월 첫 2주에 추천합니다. 오타루에서 눈빛거리 축제가 열리고, 삿포로는 눈축제로 객실을 구하기 가장 어려운 시기입니다.",
  },
];

const faqItems = [
  {
    q: "삿포로에서 오타루까지 어떻게 가나요?",
    a: `삿포로역에서 JR 쾌속 에어포트(快速エアポート)를 타세요. ${JR_FAST}, 성인 편도 ${JR_FARE}이며 JR 홋카이도 공식 요금표와 모델 코스 기준입니다(${LAST_CHECKED} 재확인). 1·2·3·5·6호차가 자유석이고 Kitaca·Suica·PASMO로 개찰구를 통과할 수 있어 미리 살 것이 없습니다. 4호차 U시트 지정석은 합계 ¥1,800이며 캐리어나 스키 가방이 있을 때만 이용할 만합니다. 보통열차도 같은 ${JR_FARE}이고 약 46분이므로(2026년 10월 30일 확인), 승강장에 마침 열차가 정차해 있을 때만 이용하세요.`,
  },
  {
    q: "삿포로에서 오타루까지 열차로 얼마나 걸리고 요금은 얼마인가요?",
    a: `JR 쾌속 에어포트로 약 35분, 편도 ${JR_FARE}, 왕복 ¥1,600입니다. JR 홋카이도 공식 수치이며 ${LAST_CHECKED}에 다시 확인했습니다. U시트 지정석은 편도 ¥1,800입니다. 오타루 당일치기 하루만으로는 어떤 철도 패스도 더 저렴하지 않습니다.`,
  },
  {
    q: "삿포로에서 오타루 당일치기, 갈 만한가요?",
    a: `네. 삿포로에서 가장 저렴하고 가까운 당일치기입니다. 편도 ${JR_FARE}, ${JR_FAST}에 예약할 것이 없고, 운하, 사카이마치 거리, 스시 점심만으로 걸어서 반나절이 채워집니다. 운하만 보면 30분 정도이므로 사카이마치와 식사를 중심으로 계획하세요. 눈빛거리 축제 기간(${SNOW_LIGHT_PATH})에는 저녁까지 머무르세요.`,
  },
  {
    q: "오타루에는 몇 시간이 필요한가요?",
    a: `시내 3~4시간이면 운하와 사카이마치를 둘러보고 점심 식사까지 할 수 있습니다. 5~6시간이면 ${CRUISE_DAY}의 40분 운하 크루즈와 덴구야마 로프웨이 또는 수족관까지 넣은 하루 일정이 됩니다. 10시간 이상은 요이치의 닛카 증류소를 더할 때만 의미가 있습니다.`,
  },
  {
    q: "삿포로 출발 오타루 당일치기, 투어와 열차 중 무엇이 좋나요?",
    a: `오타루만 간다면 열차입니다. 편도 ${JR_FARE}, ${JR_FAST}이고 시내는 모두 걸어서 다닐 수 있습니다. 열차로 가기 어려운 곳을 더할 때만 투어를 예약하세요. 닛카 요이치 증류소(사전 예약 필요, 오타루–요이치 열차가 적음), 스키장, 스노 파크가 그런 곳입니다. 이 페이지의 버튼으로 클룩에서 비교할 수 있습니다.`,
  },
  {
    q: "삿포로에서 오타루까지 가장 저렴한 방법은?",
    a: `홋카이도 주오 버스의 고속 오타루호(高速おたる号)로 편도 ${BUS_FARE}, 왕복 ${BUS_RETURN}입니다(확인일 ${OWN}). 경유 노선에 따라 약 1시간~1시간 5분 걸립니다. ${JR_FARE} 열차보다 ¥70 싸지만 편도마다 약 25~30분 더 걸리므로, 역보다 버스 정류장이 가까운 곳에서 출발하는 경우가 아니라면 열차가 낫습니다.`,
  },
  {
    q: "오타루는 겨울에 가는 것이 더 좋나요?",
    a: `운하를 보려면 그렇습니다. 특히 추천하는 주가 있습니다. 오타루 관광협회 공식 페이지에 따르면 오타루 눈빛거리 축제(小樽雪あかりの路)는 ${SNOW_LIGHT_PATH}에 열립니다(${SEASON} 재확인). 협회는 날짜를 발표하면서 「詳細は決まり次第お知らせいたします」(자세한 내용은 정해지는 대로 알려 드립니다)라고 덧붙였습니다. 2027년 행사에서 확정된 것은 날짜뿐이므로 이 페이지에는 시간이나 행사장을 싣지 않았습니다. 이 날짜는 2027년 삿포로 눈축제(2월 4~11일)와 거의 겹쳐 열차가 붐비는 이유이자, 두 행사를 한 여행에서 볼 수 있는 이유이기도 합니다. 겨울에 알아 둘 점이 두 가지 있습니다. 일본 기상청 1991~2020년 삿포로 평년값으로 2월 일 최고기온 평균은 ${FEB_MAX}이므로(확인일 ${JMA_CHECKED}) 지면의 눈은 젖어 있기보다 단단하게 다져져 있으며, 방수보다 미끄럼 방지가 중요합니다. 또 운영사가 밝히듯 운하 크루즈는 날씨로 결항될 수 있고 겨울에는 실제로 그럴 가능성이 높으므로, 여행 중 단 하루뿐인 저녁 일정을 크루즈에만 맞추지 마세요.`,
  },
  {
    q: "오타루와 요이치를 묶어서 가야 하나요?",
    a: `위스키에 관심이 있다면 그렇습니다. 그리고 이 하루 중 투어가 열차보다 나은 유일한 부분입니다. 닛카 위스키 요이치 증류소는 JR 요이치역에서 걸어서 5분, 오타루에서 JR 하코다테 본선으로 약 30분이지만, 닛카의 공식 교통 안내에는 "오타루역과 요이치역 사이에는 운행하는 열차가 적습니다"라는 안내가 있습니다. 닛카 FAQ의 "증류소 견학은 무료입니다"와 "사전 예약을 부탁드립니다"를 함께 보면, 열차 운행 횟수가 적은 구간을 지나 정해진 견학 시간에 맞춰 도착해야 하므로 버스 투어를 예약하는 것이 맞습니다. 둘 다 확인일 ${OWN}. 예약 없이 가더라도 숍, 리타스 키친, 닛카 뮤지엄은 누구나 이용할 수 있고 박물관 내 시음 바는 유료이지만, 생산 구역은 볼 수 없습니다. 증류소는 12월 23일~1월 7일과 6월 11일에 휴관합니다.`,
  },
  {
    q: "오타루 운하 크루즈 요금은 얼마이고 예약이 필요한가요?",
    a: `성인 주간 ${CRUISE_DAY}, 야간 ${CRUISE_NIGHT}, 초등학생(어린이)은 주야간 모두 ${CRUISE_CHILD}이고 40분 운항합니다. 운영사 공식 수치이며 확인일 ${OWN}입니다. 성인 요금은 중학생부터입니다. 역에서 조금 걸으면 나오는 주오바시 옆 매표소와 선착장에서 타며, 운영사는 출발 15분 전 도착을 요청합니다. 예약은 필수는 아니지만 해 두는 편이 안전합니다. 정해진 시간표로 운항하는 작은 배이고 단체 관광객이 많은 마을이라, 2월이나 8월 오후의 특정 운항편은 미리 잡아 둘 만하고 5월 평일은 대개 현장에서 탈 수 있습니다. 운하는 낮 풍경보다 불 켜진 모습이 볼거리이고 요금 차이는 ¥200이므로 야간 크루즈에 맞춰 계획하세요. 운영사가 직접 밝히는 주의 사항은 날씨에 따라 결항된다는 점입니다.`,
  },
  {
    q: "오타루 당일치기에 철도 패스가 이득인가요?",
    a: `아니요, 차이가 큽니다. 열차는 편도 ${JR_FARE}이므로 하루 왕복 ¥1,600입니다. JR 홋카이도 공식 패스 가격(확인일 ${OWN})은 홋카이도 레일 패스 연속 5일 ¥22,000, 7일 ¥28,000, 10일 ¥37,000(입국 전 구매 기준, 역에서 사면 ¥1,000 추가)입니다. 당일치기 한 번으로는 맞지 않습니다. 패스가 의미 있는 것은 일주일 일정이고, 그때도 먼저 비교할 것은 홋카이도 전역 패스가 아니라 신치토세, 삿포로, 오타루, 노보리베쓰에서 사용할 수 있는 4일권 삿포로–노보리베쓰 에어리어 패스(¥10,000), 또는 신치토세, 삿포로, 오타루, 비에이, 후라노, 아사히카와에서 사용할 수 있는 삿포로–후라노 에어리어 패스(¥11,000)입니다. 홋카이도 7일 일정에서 실제 경로로 계산해 두었습니다. 오타루 하루라면 ${JR_FARE} 승차권을 사거나 IC 카드를 찍고 타세요.`,
  },
  {
    q: "아이와 함께 오타루 당일치기를 해도 괜찮나요?",
    a: `홋카이도의 다른 곳보다 낫습니다. 거의 모든 곳을 걸어서 갈 수 있고 대부분 무료이기 때문입니다. 운하 산책, 증기 시계, 사카이마치의 오르골 가게와 유리 공방은 모두 걸어서 가는 평지에 있고, 운하 크루즈는 초등학생(어린이) ${CRUISE_CHILD}, 성인 ${CRUISE_DAY}입니다. 비가 오거나 아주 추운 오후에는 실내인 오타루 수족관이 좋고, 겨울에 삿포로에서 출발하는 스노 파크 당일 투어는 오타루와 눈놀이를 묶습니다. 주의할 점이 두 가지 있습니다. 역에서 운하까지는 내리막이라 돌아올 때는 지친 다리로 오르막을 걸어야 합니다. 그리고 운하와 사카이마치 주변은 돌길이고 12월~3월에는 눈이 단단히 다져져 있어, 삿포로 시내보다 유모차를 밀기가 힘듭니다.`,
  },
  {
    q: "비 오는 날 오타루에서는 무엇을 하나요?",
    a: `당일치기 여행지로는 드물게, 시내 대부분을 즐길 수 있습니다. 사카이마치 거리에는 실내 가게가 모여 있습니다. 직접 체험하는 유리 공방, 오르골 가게, 옛 은행 건물의 과자점과 카페입니다. 오타루 수족관은 실내라 아이와 함께라면 비 오는 날의 대표적인 선택입니다. 비의 영향을 크게 받는 것은 운하 크루즈로, 운영사가 날씨에 따라 결항합니다. 덴구야마 로프웨이는 전망을 보러 가는 것이라 구름이 낮게 깔리면 의미가 없습니다. 예보가 나쁘면 순서를 바꿔 사카이마치와 느긋한 점심을 먼저 하고, 날이 개면 크루즈나 로프웨이를 타세요. 오타루와 시로이 코이비토 파크 같은 실내 장소를 묶은 가이드 투어가 있는 것도 같은 이유입니다.`,
  },
  {
    q: "신치토세 공항에 도착한 날 오타루에 갈 수 있나요?",
    a: `네, 도착일 오후를 잘 활용하는 방법입니다. JR 홋카이도 공식 공항 페이지에 따르면 신치토세 공항에서 오타루까지 최단 73분이고(확인일 ${OWN}), 쾌속 에어포트는 갈아타지 않고 삿포로를 지나 오타루까지 가므로 짐을 먼저 맡기지 않아도 됩니다. 같은 페이지에 따르면 9:00~16:00에는 공항 열차가 1시간에 6편 다니고, 공항–삿포로 구간 요금은 ${AIRPORT_FARE}입니다. 조건이 두 가지 있습니다. 오후를 제대로 쓰려면 정오 무렵까지 도착해야 하고, 짐 둘 곳이 필요합니다. 오타루역 코인 로커는 축제 기간에 가득 차므로, 그날 오타루에 묵거나 차량 이동을 예약해 삿포로 호텔에 먼저 들르는 방법이 있습니다. 늦게 도착하더라도 불 켜진 운하의 저녁은 즐길 수 있습니다. 산책은 무료이고 야간 크루즈는 해가 진 뒤 운항합니다.`,
  },
];

const otaruSameTrip: KlookTripPrepItem[] = [
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "오타루 하루를 바꾸는 것은 티켓이 아니라 안내입니다. 운영사가 밝히듯 운하 크루즈는 날씨에 따라 결항되고, 오타루–요이치 열차는 편수가 적어 한 번 놓치면 오후 일정이 바뀝니다.",
  },
  {
    label: "신치토세 공항 이동(전용차·합승)",
    ctaLabel: "신치토세 이동 보기 →",
    url: klookFor(newChitoseAirportTransfers.url, LOCALE),
    why: "짐을 들고 오타루에서 1박할 때 필요합니다. 쾌속 에어포트는 갈아타지 않고 오타루까지 최단 73분이라 대부분은 열차가 낫고, 예약 차량은 늦게 도착하거나 스키 가방이 있는 일행에게 맞습니다.",
  },
  {
    label: "홋카이도 삿포로–후라노 에어리어 패스(4일)",
    ctaLabel: "에어리어 패스 보기 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "왕복 ¥1,600인 오타루 하루를 위한 패스는 아닙니다. JR 홋카이도 공식 가격 4일 ¥11,000이고 오타루에서도 사용할 수 있으므로, 아사히카와나 후라노까지 가는 일주일 일정 안에 오타루가 들어 있을 때 더 저렴해집니다.",
  },
  {
    label: "삿포로 출발 요이치·오타루 도보 당일 투어",
    ctaLabel: "요이치·오타루 투어 보기 →",
    url: klookFor(yoichiOtaruWalkingTour.url, LOCALE),
    why: "이 하루 중 예약하는 편이 확실히 쉬운 부분입니다. 닛카 증류소 견학은 시간이 정해진 예약이고, 공식 교통 안내는 오타루와 요이치 사이에 열차 운행 횟수가 적다고 안내합니다. 증류소는 12월 23일~1월 7일에 휴관합니다.",
  },
  {
    label: "오타루역 주변 호텔",
    ctaLabel: "클룩에서 오타루 호텔 보기 →",
    url: klookFor(sapporoSnowFestivalStayAreas[2].url, LOCALE),
    why: "낮보다 해가 진 뒤의 운하 풍경을 선호하는 여행자, 그리고 눈빛거리 축제가 열리고 눈축제로 삿포로 객실이 차는 2027년 2월 6~13일에 맞습니다.",
  },
];

// C01 23 Dec 2026 (first title change on this edition): GSC landed on "오타루 당일치기" (8 impressions, 9.0) and
// "삿포로 오타루 당일치기", and Google showed the breadcrumb / update line instead of the H1. Title = H1 = og =
// JSON-LD headline now read the same, leading with 삿포로 오타루 당일치기 2026, then the JR train name
// (쾌속 에어포트) with the JR Hokkaido time and fare already on the page; the update line stays only in the badges.
const TITLE = "삿포로 오타루 당일치기 2026: 쾌속 에어포트 35분·¥800";
const DESC =
  "삿포로 오타루 당일치기는 JR로 약 35분, 편도 ¥800, 예약 불필요. 운하·사카이마치·스시 반나절 오타루 여행 코스와 요이치 투어.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function OtaruDayTripFromSapporoKoPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            1시간에 여러 편 다니는 열차로 {JR_FAST}, {JR_FARE}입니다. 운하는 30분이면 충분하고, 나머지 시간은 사카이마치, 스시 가게, 원한다면 위스키 증류소에 씁니다.
          </p>
          <div className={styles.heroBadges}>
            {[`업데이트 ${monthLabel(updated.iso, LOCALE)}`, "운영사 공식 요금, 확인일 표기", "2027 눈빛거리 축제 날짜", "투어와 열차 비교"].map((t) => (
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
            <strong>삿포로 오타루 당일치기</strong>는 삿포로역에서 JR 쾌속 에어포트로 편도 <strong>약 35분</strong>, 성인 편도 <strong>{JR_FARE}</strong>이며 좌석을 예약할 필요가 없습니다(JR 홋카이도, 확인일 {LAST_CHECKED}). 반나절이면 운하와 사카이마치 거리를 둘러보고 초밥으로 점심 식사를 할 수 있으며, 하루 일정이라면 40분 운하 크루즈를 더할 수 있습니다. 요이치의 닛카 증류소, 스키장, 스노 파크를 더할 때만 투어를 예약하세요.
          </p>
        </section>

        <WinterBookingTop
          heading="이번 겨울, 삿포로 출발 오타루 당일 투어는 무엇을 예약할까요?"
          checkedIso={SEASON_ISO}
          deadline={
            <>
              2027년 2월 6~13일 눈빛거리 축제에 맞춰 간다면 투어나 오타루 숙소를 12월 31일까지 예약하세요. 닛카 증류소는 4주 전부터 예약을 받으므로 눈빛거리 축제 기간 방문은 1월 9일 무렵부터 예약할 수 있습니다. 12월 23일~1월 7일은 휴관입니다.
            </>
          }
          tours={[
            {
              title: "오타루, 시로이 코이비토 파크, 스노 파크 당일 투어",
              url: klookFor(otaruSnowParkDayTour.url, LOCALE),
              price: "약 US$65~76",
              duration: "하루 종일",
              departs: "삿포로",
            },
            {
              title: "삿포로 국제 스키장 스키·눈놀이와 오타루 관광 당일 투어",
              url: klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE),
              price: null,
              duration: "10시간",
              departs: "삿포로",
            },
            {
              title: "삿포로 출발 오타루 아사리가와 온천 스키장 당일 투어",
              url: klookFor(otaruAsarigawaSkiDayTour.url, LOCALE),
              price: null,
              duration: "상품 페이지 참고",
              departs: "삿포로",
            },
          ]}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>열차 소요 시간</p>
                <p className={styles.verdictStatValue}>약 35분(쾌속 에어포트)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>편도 요금</p>
                <p className={styles.verdictStatValue}>성인 {JR_FARE}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>필요한 시간</p>
                <p className={styles.verdictStatValue}>반나절, 하루 일정이라면 더 좋음</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>예약이 필요한가요?</p>
                <p className={styles.verdictStatValue}>아니요. 요이치와 크루즈만 예약</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>삿포로 오타루 당일치기</strong>는 쾌속 에어포트로 편도 <strong>{JR_FARE}, {JR_FAST}</strong>입니다. JR 홋카이도 공식 수치({LAST_CHECKED} 재확인)이며, 열차가 1시간에 여러 편 다니고 IC 카드로 개찰구를 통과할 수 있어 예약할 것이 없습니다. 오타루에서는 역에서 내리막길로 걸어서 약 10분 거리의 가스등이 늘어선 <strong>운하</strong>를 보는 데 <strong>30분</strong> 정도, 유리 공방과 오르골 가게, 옛 은행 건물이 늘어선 옛 상점가 <strong>사카이마치 거리</strong>에서 1~2시간을 보내고, 어항 마을의 <strong>스시</strong>를 먹습니다. 대표적인 유료 일정은 <strong>운하 크루즈</strong>로 성인 주간 <strong>{CRUISE_DAY}</strong>, 야간 <strong>{CRUISE_NIGHT}</strong>, 초등학생(어린이) <strong>{CRUISE_CHILD}</strong>, <strong>40분</strong>입니다. 운하는 낮보다 가스등이 켜진 밤 풍경이 볼거리라 야간 운항을 추천합니다. <strong>반나절</strong>이면 시내를 볼 수 있고, 대부분의 여행자에게는 <strong>하루 종일</strong>을 추천하며, 10시간 일정이 필요한 경우는 <strong>요이치의 닛카 증류소</strong>까지 방문할 때뿐입니다. 크루즈 요금 확인일 {OWN}.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                요이치·오타루 당일 투어 →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                운하 크루즈 상품 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          label="이번 여행에서 예약할 것"
          heading="오타루 하루에 실제로 예약할 것"
          intro="열차는 이 목록에 없습니다. 열차 요금은 ¥800이고 거리 산책은 무료이기 때문입니다. 남는 것은 날씨와 시간표 안내를 받을 모바일 데이터, 오타루에 묵는다면 공항 이동, 이 하루보다 긴 일정일 때만 필요한 패스, 가이드가 있는 요이치 일정, 그리고 해가 진 뒤의 운하를 보려고 왔다면 숙소입니다."
          items={otaruSameTrip}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>삿포로에서 오타루까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            삿포로역에서 <strong>쾌속 에어포트(快速エアポート)</strong>를 타면 <strong>{JR_FAST}</strong>, <strong>{JR_FARE}</strong>입니다. JR 홋카이도 공식 수치이고 거의 모든 여행자에게 맞는 방법입니다. 신치토세 공항으로 가는 열차와 같은 열차라 1시간에 여러 편 다니고, 전체 6칸 중 5칸이 자유석이며, Kitaca·Suica·PASMO 모두 개찰구에서 사용할 수 있습니다. 아래 표에는 다른 방법과, 이 페이지에서 실제로 불편한 유일한 구간인 오타루–요이치를 함께 정리했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["구간", "소요 시간", "요금", "비고"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {LAST_CHECKED} · 출처: <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 홋카이도 요금</a>(삿포로–오타루 {JR_FARE}, 지정석 ¥1,800), <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">JR 홋카이도 겨울 모델 코스</a>(삿포로 → 오타루 35분, 쾌속 에어포트). 신치토세 공항 수치는 JR 홋카이도 공항 페이지, 버스 요금과 경유 노선은 홋카이도 주오 버스 공식 정보이며 둘 다 확인일 {OWN}입니다. 보통열차 46분은 2026년 10월 30일에 <Link href="/ko/guides/attractions/sapporo-snow-festival-tours" style={{ color: "var(--text)", fontWeight: 600 }}>삿포로 눈축제 가이드</Link>를 위해 확인한 수치입니다.
          </p>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>볼거리</span>
          <h2 className={styles.sectionTitle}>오타루에서는 실제로 무엇을 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            거리 하나를 걷고 식사 한 번을 한 뒤, 배나 언덕을 더할지 정하면 됩니다. 오타루는 역에서 바다 쪽으로 내리막을 따라 펼쳐진 항구 마을이고, 계획 전에 알아 둘 점은 돈이 드는 곳이 거의 없다는 것입니다. 아래 6곳 중 요금이 있는 곳은 두 곳이고 나머지는 무료로 들어갈 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["장소", "위치", "필요한 시간", "비용", "알아 둘 점"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {stopRows.map((row) => (
                    <tr key={row.stop}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.stop}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>{row.cost}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>‘필요한 시간’ 열은 이 사이트가 일정을 짜기 위해 정한 기준</strong>이며 운영사 수치가 아닙니다. 비용 열은 식당 행을 제외하면 모두 운영사나 관광협회가 공개한 가격이고(확인일 {OWN}), 식사 가격은 싣지 않았습니다. 붐비는 날 미리 예약할 만한 것은 운하 크루즈이며, 이 목록에서 날씨 때문에 못 하게 될 수 있는 것도 크루즈뿐입니다. 날씨에 따른 결항은 운영사가 직접 밝히는 규정입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              운하 크루즈와 공방 체험 →
            </KlookLink>
            <KlookLink href={klookFor(capeKamuiOtaruCanalCruiseDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              가무이곶과 운하 크루즈 당일 투어(여름) →
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              요이치·오타루 당일 투어 →
            </KlookLink>
          </div>
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>소요 시간</span>
          <h2 className={styles.sectionTitle}>오타루에는 몇 시간이 필요한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>시내는 3~4시간이면 충분하고, 5~6시간이면 알찬 하루가 됩니다.</strong> 열차가 짧고 저렴해서 이 페이지에서 정할 것은 가는 방법이 아니라 하루 중 얼마를 오타루에 쓸지입니다. 요이치나 불 켜진 운하를 일정에 넣으면 답이 완전히 달라집니다. 일정 형태 네 가지와 각각에서 볼 수 있는 것입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["일정 형태", "볼 수 있는 것", "판단", "알아 둘 점"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {shapeRows.map((row) => (
                    <tr key={row.shape}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.shape}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>겨울</span>
          <h2 className={styles.sectionTitle}>오타루는 겨울에 가는 것이 더 좋나요?</h2>
          <p className={styles.bodyText}>
            운하를 보려면 그렇고, 특히 추천하는 주가 있습니다. 오타루 관광협회 공식 페이지에 따르면 <strong>오타루 눈빛거리 축제(小樽雪あかりの路)</strong>는 <strong>{SNOW_LIGHT_PATH}</strong>에 열립니다({SEASON} 재확인). 협회는 날짜를 발표한 뒤 「詳細は決まり次第お知らせいたします」(자세한 내용은 정해지는 대로 알려 드립니다)라고 덧붙였으므로, 2027년 행사에서 발표된 것은 날짜뿐이고 이 페이지에도 날짜만 실었습니다. 시간과 행사장은 추정해서 싣지 않았습니다.
          </p>
          <p className={styles.bodyText}>
            이 날짜는 <strong>2027년 삿포로 눈축제(2월 4~11일)</strong>와 거의 그대로 겹칩니다(실행위원회 발표, 확인일 {FESTIVAL_CHECKED}). 그래서 이 2주 동안 쾌속 에어포트가 붐비고, 삿포로 객실이 없을 때 오타루 호텔이 현실적인 대안이 됩니다. 또 두 행사를 따로 가기보다 한 여행으로 묶을 만한 이유이기도 합니다. 축제 쪽 일정은 <Link href="/ko/guides/attractions/sapporo-snow-festival-tours">삿포로 눈축제 가이드</Link>에 자세히 정리했고, <Link href="/ko/guides/attractions/sapporo-snow-festival-itinerary">삿포로 눈축제 3일 여행 코스</Link>은 오도리와 쓰도무를 보는 날 사이인 2일째 저녁에 오타루를 넣었습니다.
          </p>
          <p className={styles.bodyText}>
            2월에 오타루를 당일치기로 여행할 때 알아 둘 점이 두 가지 있습니다. 일본 기상청 1991~2020년 삿포로 평년값으로 이 지역의 2월 <strong>일 최고기온 평균</strong>은 <strong>{FEB_MAX}</strong>입니다(확인일 {JMA_CHECKED}). 발밑의 눈은 젖어 있기보다 단단히 다져져 있어 방수보다 미끄럼 방지가 중요하고, 운하와 사카이마치 주변 돌길이 여행 중 가장 미끄러운 곳입니다. 또 운영사가 밝히듯 <strong>운하 크루즈는 날씨로 결항</strong>되므로, 야간 운하 크루즈가 여행의 목적이라면 저녁을 하루 더 확보해 두세요. 크루즈가 결항되더라도 산책은 할 수 있습니다. 운하, 가스등, 사카이마치는 배가 다니지 않아도 무료로 걸을 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              오타루와 스노 파크 당일 투어 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              스키 반나절 + 오타루 →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              오타루 아사리가와 스키 당일 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>오타루 + 요이치</span>
          <h2 className={styles.sectionTitle}>오타루와 요이치를 묶어서 가야 하나요?</h2>
          <p className={styles.bodyText}>
            위스키가 홋카이도 여행의 목적 중 하나라면 그렇습니다. 그리고 이 하루 중 직접 승차권을 사는 것보다 가이드 투어가 확실히 나은 유일한 구간입니다. <strong>닛카 위스키 요이치 증류소</strong>는 JR 요이치역에서 <strong>걸어서 5분</strong>, 오타루에서 JR 하코다테 본선으로 약 <strong>30분</strong>, 또는 오타루역 버스 터미널에서 버스로 약 <strong>40분</strong>입니다. 모두 닛카 공식 수치이며(확인일 {OWN}), 결정적인 문장도 같은 페이지에 있습니다. <em>&ldquo;오타루역과 요이치역 사이에는 운행하는 열차가 적습니다&rdquo;</em>.
          </p>
          <p className={styles.bodyText}>
            여기에 닛카 공식 FAQ의 안내 두 가지를 함께 살펴보세요. <em>&ldquo;증류소 견학은 무료입니다&rdquo;</em>, 그러니 입장료는 들지 않습니다. 하지만 <em>&ldquo;사전 예약을 부탁드립니다&rdquo;</em>, 그러니 견학 시간이 정해져 있습니다. 열차 운행 횟수가 적은 구간을 지나 정해진 견학 시간에 맞춰 도착해야 한다면 가이드 투어가 가장 잘 맞으므로, 이 부분에서는 승차권보다 아래 두 상품을 추천합니다. 예약 없이 혼자 가더라도 증류소 숍, 리타스 키친, 닛카 뮤지엄은 누구나 이용할 수 있고 박물관 내 시음 바는 유료이지만, 생산 구역은 견학을 예약해야 볼 수 있습니다. 증류소는 <strong>12월 23일~1월 7일</strong>과 <strong>6월 11일</strong>에 휴관하므로({SEASON} 재확인) 연말연시에는 두 상품 모두 증류소에 갈 수 없습니다. 첫 번째는 영어로 안내하는 어시스턴트가 동행하고 열차와 버스로 이동하는 소규모 당일 투어입니다. 두 번째는 상품명에 해안 도로를 따라가는 가무이곶도 들어 있는 버스 투어이므로, 12월~2월에 예약하기 전에 상품 페이지에서 겨울철 투어 코스를 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              요이치·오타루 도보 당일 투어 →
            </KlookLink>
            <KlookLink href={klookFor(otaruShakotanYoichiCoachTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              가무이곶 + 요이치 버스 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>투어 또는 열차</span>
          <h2 className={styles.sectionTitle}>투어가 나을까요, 열차로 가면 될까요?</h2>
          <p className={styles.bodyText}>
            오타루까지는 열차를 타고, 오타루에 더하는 일정에만 버스 투어를 예약하세요. 취향이 아니라 요금을 보면 나오는 결론입니다.
          </p>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>오타루만 간다면 열차</p>
              <p className={styles.whoForDesc}>
                {JR_FARE}, {JR_FAST}에 1시간에 여러 편, 예약 없이 IC 카드로 개찰구를 통과합니다. 운하, 사카이마치, 스시 점심은 모두 걸어서 갈 수 있는 거리라 가이드가 있어야 갈 수 있는 곳도, 버스로 아낄 시간도 없습니다. 오타루만 도는 투어라면 필요 없는 버스 요금을 내는 셈입니다.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>요이치가 들어가면 가이드 투어</p>
              <p className={styles.whoForDesc}>
                투어가 실제로 필요한 경우입니다. 닛카는 사전 예약을 요청하고, 공식 교통 안내는 오타루와 요이치 사이에 열차 운행 횟수가 적다고 안내합니다. 열차 운행 횟수가 적은 구간을 지나 정해진 견학 시간에 맞춰 도착해야 하는 셈입니다. 가이드 투어를 이용하면 두 문제를 모두 해결할 수 있고, 버스 투어라면 대중교통으로는 더 가기 어려운 곳도 넣을 수 있습니다.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>눈 일정이 들어가면 버스 투어</p>
              <p className={styles.whoForDesc}>
                스키장이나 스노 파크에는 리프트권, 렌털, 이동이 필요하고, 투어 상품은 이 셋을 한 번에 예약할 수 있습니다. 장비가 없는 여행자라면 직접 하나씩 준비하는 것보다 수월하고, 2월에는 야외 위주인 오타루 오후 일정 앞에 실내 또는 액티비티 오전 일정을 넣을 수 있습니다. 테이네, 키로로, 루스츠를 따로 하루 다녀오는 방법은 <Link href="/ko/guides/attractions/sapporo-ski-day-trip">삿포로 스키장 당일치기</Link>에서 비교합니다.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <p className={styles.whoForTitle}>어느 쪽이든 취소 조건을 확인</p>
              <p className={styles.whoForDesc}>
                이 해안의 특징입니다. 운하 크루즈는 운영사 규정에 따라 날씨로 결항되고, 2월 홋카이도의 도로 일정도 마찬가지일 수 있습니다. 버스 투어를 예약하기 전에 운영사가 취소할 때와 내가 취소할 때 각각 어떻게 되는지 확인하세요. 두 조건은 대개 다르고, 상품과 날짜마다 달라서 이 페이지에서는 알려 드릴 수 없습니다.
              </p>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            교통도 투어도 아니지만 준비할 것이 하나 있습니다. 모바일 데이터입니다. 운하 크루즈는 날씨에 따라 운항하고, 오타루–요이치 열차는 편수가 적으며, 2027년 눈빛거리 축제의 자세한 내용은 이 페이지를 쓸 때 아직 발표되지 않았습니다. 세 가지 모두 창구가 아니라 휴대폰으로 확인하게 되는 안내입니다.{" "}
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              클룩 eSIM 보기 →
            </KlookLink>{" "}
            <Link href="/ko/guides/esim/best-esim-japan">일본 eSIM 추천 가이드</Link>에서 다른 선택지와 비교할 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스</span>
          <h2 className={styles.sectionTitle}>오타루 당일치기에 철도 패스가 이득인가요?</h2>
          <p className={styles.bodyText}>
            아니요. 계산기가 필요 없을 만큼 차이가 큽니다. 왕복 요금은 <strong>¥1,600</strong>입니다. JR 홋카이도 공식 패스 가격(확인일 {OWN})은 <strong>홋카이도 레일 패스</strong> 연속 5일 <strong>¥22,000</strong>, 7일 <strong>¥28,000</strong>, 10일 <strong>¥37,000</strong>이며(입국 전 구매 기준), 역에서 사면 ¥1,000이 더 비쌉니다. 세 가지 모두 연속 사용 패스이고 날짜를 골라 쓰는 패스는 없습니다.
          </p>
          <p className={styles.bodyText}>
            패스가 의미 있는 것은 홋카이도 일주일 일정이고, 그때도 대개 홋카이도 전역 패스는 맞지 않습니다. JR 홋카이도의 4일권 에어리어 패스 두 가지 모두 오타루에서 사용할 수 있습니다. <strong>삿포로–노보리베쓰 에어리어 패스</strong>(<strong>¥10,000</strong>)는 신치토세, 삿포로, 오타루, 노보리베쓰에서, <strong>삿포로–후라노 에어리어 패스</strong>(<strong>¥11,000</strong>)는 신치토세, 삿포로, 오타루, 비에이, 후라노, 아사히카와에서 사용할 수 있습니다(내륙 일정은 <Link href="/guides/attractions/furano-biei-tour" hrefLang="en">삿포로 출발 후라노·비에이 당일 투어(영어)</Link>에서 열차와 버스 투어를 비교합니다). 삿포로에 머무는 일주일이라면 이 두 패스를 먼저 비교하세요. 삿포로 기준 일주일 일정에서 실제로 많이 쓰는 구간이기 때문입니다. <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary">홋카이도 7일 일정</Link>에서 실제 7박 경로로 계산했고, <Link href="/ko/guides/transport/jr-pass-guide">JR 패스 가이드</Link>도 전국 패스에 같은 방법을 씁니다. 오타루 하루라면 {JR_FARE} 승차권을 사거나 IC 카드를 찍고 타세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR 홋카이도 패스 가격 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>겨울 여행의 나머지</span>
          <h2 className={styles.sectionTitle}>겨울 오타루 하루와 무엇을 묶으면 좋을까요?</h2>
          <p className={styles.bodyText}>
            오타루는 당일치기로 둘러볼 수 있어 더 긴 여행 일정 중 하루를 할애하기 좋습니다. <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">삿포로 3일 일정(영어)</Link>은 시내를 보는 날과 긴 버스 투어 날 사이의 2일째에 오타루를 넣었고, <Link href="/ko/guides/attractions/hokkaido-winter-tours">홋카이도 겨울 투어</Link> 가이드는 이 하루를 아사히야마 동물원·아오이이케 야간 조명 투어, 눈 액티비티 투어와 비교합니다. 눈이 목적이라면 <Link href="/ko/guides/attractions/niseko-ski-tours">니세코 스키 투어 가이드</Link>에서 홋카이도의 스키 리조트를 소개하며, 오타루는 공항에서 스키장으로 가는 사이에 여유롭게 하루를 보내기 좋은 곳입니다. <Link href="/ko/guides/attractions/japan-winter-itinerary">일본 겨울 여행 일정</Link>에서는 홋카이도 일정을 혼슈 경로와 연결하는 방법을 보여 드립니다. 아사히야마 동물원 입장료와 겨울 운영 시간은 <Link href="/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">아사히야마 동물원 당일치기</Link>에 정리했습니다.
          </p>
          <p className={styles.bodyText}>
            도쿄에서 여행을 시작하고 홋카이도가 멀게 느껴진다면 혼슈에도 눈을 볼 수 있는 하루 일정이 있습니다. <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">다카야마·시라카와고 투어(영어)</Link>에서는 눈 덮인 옛 거리를, <Link href="/ko/guides/attractions/jigokudani-snow-monkey-tour">지고쿠다니 원숭이 공원 투어</Link>에서는 겨울에만 볼 수 있는 풍경을 볼 수 있습니다. <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">도쿄 출발 갈라 유자와 스키 당일 여행</Link>은 위의 삿포로 스키 일정을 대신할 수 있고, 불 켜진 운하가 마음에 들었다면 <Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">도쿄 일루미네이션(영어)</Link> 가이드에서 귀국 전후 도쿄의 겨울 조명을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            오타루까지는 JR 홋카이도의 두 에어리어 패스로 모두 이동할 수 있습니다. <Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>삿포로–노보리베쓰 에어리어 패스(영어)</Link>와 <Link href="/ko/guides/transport/sapporo-furano-area-pass" style={linkStyle}>삿포로–후라노 에어리어 패스</Link>입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/otaru-aquarium-tickets" hrefLang="en" style={linkStyle}>오타루 수족관(영어)</Link>은 2026년 11월 24일~12월 11일 휴관하고, 12월 12일부터 10:00~16:00 운영합니다(겨울 성인 ¥1,300).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            삿포로 쪽에서는 니시구의 <Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={linkStyle}>시로이 코이비토 파크(영어)</Link>가 성인 ¥1,200, 10:00~17:30입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            가까운 스키장으로는 <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>키로로(영어)</Link> 1일 리프트권이 2026년 12월 12일부터 성인 ¥9,200, 그 전에는 ¥5,800입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="오타루와 다른 일정을 묶은 당일 투어"
          intro="삿포로에서 출발하는 네 가지 투어로, 각각 오타루에 ¥800 열차만으로는 가기 어려운 요이치 증류소, 스노 파크, 스키장을 더했습니다. 오타루만 간다면 어느 것도 열차를 대신할 필요는 없습니다."
          tours={[
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, { title: "삿포로 출발 요이치·오타루 도보 당일 투어", desc: "영어로 안내하는 어시스턴트가 동행하는 소규모 그룹으로 열차와 버스를 이용합니다. 닛카 요이치 증류소, 사케 양조장, 오타루 운하 크루즈를 약 4km 걸으며 둘러봅니다" }),
            withKlookLocale(otaruShakotanYoichiCoachTour, LOCALE, { title: "오타루, 가무이곶, 시마무이 해안, 요이치 증류소 버스 당일 투어", desc: "샤코탄반도를 따라 내려가며 요이치 증류소까지 도는 하루 종일 일정으로, 오타루 관광만으로는 하루 일정이 채워지지 않을 때 적합합니다" }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, { title: "삿포로 국제 스키장 스키·눈놀이와 오타루 관광 당일 투어", desc: "삿포로 왕복 이동이 포함된 10시간 일정으로, 초보자용과 중·상급자용 등 여러 패키지로 판매됩니다" }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "오타루, 시로이 코이비토 파크, 스노 파크 당일 투어", desc: "오타루 운하와 증기 시계, 시로이 코이비토 파크, 눈놀이를 묶은 홋카이도 당일 여행" }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 일정(겨울): 눈축제, 오타루, 스키 (영어)" },
            { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기 2026-27: 데이네, 키로로, 루스츠 투어" },
            { href: "/guides/attractions/furano-biei-tour", title: "삿포로 출발 후라노·비에이 당일 투어(2026): 겨울 야간 조명 (영어)" },
            { href: "/ko/guides/transport/hokkaido-rail-pass", title: "JR 홋카이도 레일패스 2026: 5일 ¥22,000, 가격과 이득 여부" },
            { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 여행(2027): 일자별 일정과 패스 계산" },
            { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "삿포로 눈축제(2027): 2월 4~11일, 무료 행사장" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정 2026~27: 7일·10일 눈·온천 코스" },
            { href: "/ko/guides/attractions/niseko-ski-tours", title: "니세코 스키 투어 2026-27: 셔틀·리프트·렌탈" },
            { href: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "도쿄→갈라유자와 2026-27: 신칸센 시간·요금·개장일" },
            { href: "/ko/guides/attractions/jigokudani-snow-monkey-tour", title: "지고쿠다니 원숭이 공원(2027): 도쿄 출발 투어" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "시라카와고·다카야마 당일 투어 2026: 출발지 3곳과 요금 (영어)" },
            { href: "/guides/attractions/tokyo-illumination-tours", title: "도쿄 일루미네이션 2026: 일정, 시간, 무료 명소 (영어)" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드(2026): 가격, 범위, 이득 여부" },
            { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
            { href: "/guides/attractions", title: "일본의 다른 볼거리 → (영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>편도 {JR_FARE}, 정해 둘 것은 하나</h2>
            <p className={styles.ctaBannerDesc}>
              열차는 예약할 것이 없습니다. 예약이 필요한 것은 오타루 밖의 일정인 요이치 증류소나 스키장, 그리고 붐비는 날짜의 운하 크루즈입니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                요이치·오타루 당일 투어 보기 →
              </KlookLink>
              <KlookLink href={klookFor(otaruCanalCruiseSealCarving.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                운하 크루즈 상품 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
