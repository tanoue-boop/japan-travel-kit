import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import YufuinBeppuIntl, {
  JRK_TRAIN_URL,
  L,
  T,
  YUFUIN_NET_FARE,
  YUFUIN_NO_MORI_FARE,
  own,
  priceDay,
  today,
  type YufuinBeppuCopy,
} from "../../../../components/YufuinBeppuIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import {
  yufuinBeppuNoMoriTour,
  yufuinBeppuRopewayTour,
  yufuinBeppuTripPrep,
  yufuinHyotanOnsenTour,
  yufuinKinrinNyoirinjiTour,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/attractions/yufuin-beppu-tour-from-fukuoka (task jtk-20270101-TR01).
 * The same sections, tables, figures, check dates, source URL and Klook buttons as the English page;
 * the layout is components/YufuinBeppuIntl.tsx.
 *
 * Title: "후쿠오카 출발 유후인 벳푸 투어" — Korean booking sites (myrealtrip "후쿠오카 출발 … 유후인・벳푸",
 * waug, livejapan.com/ko Klook listings) and blogs write the day tour this way, with 벳푸 지옥 온천 순례,
 * 바다 지옥(우미지고쿠), 가마도 지옥, 긴린코 호수 and 유후인노모리; checked 31 Dec 2026.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/yufuin-beppu-tour-from-fukuoka";
const OWN = own(LOCALE);
const TODAY = today(LOCALE);
const EN = "(영어)";

const TITLE = "후쿠오카 출발 유후인 벳푸 투어 2026: 시간·가격·열차";
const DESC =
  "후쿠오카 출발 유후인 벳푸 투어는 10~10.5시간, 클룩 약 US$44부터. 유후인노모리 열차는 2시간 12~21분, 편도 ¥6,130입니다.";

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "하카타역 주변 호텔",
    ctaLabel: "하카타 호텔 보기 →",
    why: "08:30에 출발하는 상품이 있고 투어는 늦게 온 사람을 기다리지 않으므로, 전날 어디서 묵는지가 투어 당일을 좌우합니다.",
  },
  {
    label: "JR 큐슈 레일패스(북큐슈·남큐슈·전큐슈)",
    ctaLabel: "JR 큐슈 패스 보기 →",
    why: "유후인이나 벳푸에서 하룻밤 묵을 생각이라면 구간별 승차권과 가격을 비교해 볼 패스입니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    why: "집합 장소, 유후인 자유 시간, 버스로 돌아가는 길 모두 지도 앱이 있어야 수월합니다.",
  },
  {
    label: "후쿠오카 출발 맞춤 전세 차량",
    ctaLabel: "전세 차량 보기 →",
    why: "가족이나 일행이 함께라면 기사가 운전하는 차량으로 원하는 곳에 들르고 원하는 때에 쉴 수 있습니다.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = yufuinBeppuTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}));

const copy: YufuinBeppuCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["후쿠오카 출발 유후인 벳푸 투어(2026):", "소요 시간, 가격, 투어와 열차 비교"],
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "후쿠오카 출발 유후인 벳푸 투어" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle:
    "후쿠오카에서 긴 하루 동안 온천 마을 두 곳을 다녀옵니다. 버스가 어디에 들르는지, 온천에 몸을 담글 수 있는지에 따라 투어를 고르면 됩니다.",
  badges: ["공식 요금·시간(확인 날짜 표기)", "투어 6개 비교", "투어 또는 열차"],
  lead: (
    <>
      <strong>후쿠오카 출발 유후인 벳푸 당일치기</strong>는 그룹 버스 투어로 <strong>10~10.5시간</strong>이 걸리며, 벳푸의 지옥 온천과 유후인
      자유 시간이 한 번의 예약에 포함됩니다. 클룩에서 1인 <strong>약 US$44부터</strong>입니다({priceDay(LOCALE)} 확인, 날짜에 따라 가격이
      달라집니다). 열차로는 특급 <strong>유후인노모리</strong>가 하카타에서 유후인까지 <strong>2시간 12~21분</strong>, 편도{" "}
      <strong>{YUFUIN_NO_MORI_FARE}</strong>입니다(성인, JR 큐슈, {TODAY} 확인). 하루 3편 중 벳푸까지 가는 열차는 1편뿐입니다. 하루에 두
      마을을 모두 보려면 투어를 예약하고, 유후인만 가거나 그곳에서 하룻밤 묵는다면 열차를 타세요.
    </>
  ),
  quick: {
    label: "핵심 요약",
    stats: [
      ["투어 소요 시간", "10~10.5시간"],
      ["하카타–유후인 열차", `2시간 12~21분, ${YUFUIN_NO_MORI_FARE}`],
      ["벳푸 지옥 온천", "8:00~17:00, 7곳 ¥2,400"],
      ["온천 포함 여부", "대부분 족욕만"],
    ],
    text: (
      <>
        <strong>요약:</strong> 먼저 유후인노모리와 지옥 온천 투어를 살펴보세요. 이동 중에 온천을 원하면 효탄 온천 투어, 하룻밤 묵는다면 열차가
        맞습니다.
      </>
    ),
    ctas: ["유후인·벳푸 지옥 온천 투어 →", "효탄 온천 포함 투어 →"],
  },
  day: {
    label: "당일치기",
    h2: "후쿠오카에서 벳푸와 유후인을 하루에 다녀올 수 있을까?",
    p1: (
      <>
        버스 투어라면 가능합니다. 아래 투어는 모두 10~10.5시간에 두 곳을 다녀옵니다. 이 시간은 한도에 가깝습니다. 한 상품은 일본 법에 따라 차량
        운행이 하루 10시간으로 제한된다고 안내하며, 교통이나 날씨에 따라 가이드가 순서를 바꾸거나 한 곳을 건너뛸 수 있습니다. 여유로운 하루보다는
        짧게 들르는 일정이라고 생각하세요.
      </>
    ),
    p2: (
      <>
        후쿠오카가 긴 여행의 한 곳이라면 남는 하루에 넣기 좋습니다. 시내에서 보낼 저녁은{" "}
        <Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en">팀랩 포레스트 후쿠오카 입장권{EN}</Link>, 이 하루를 다자이후와 야나가와
        뱃놀이와 비교하려면 <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en">후쿠오카 2일 일정{EN}</Link>, 전체 동선은{" "}
        <Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">일본 14일 일정{EN}</Link>을 보세요.
      </>
    ),
  },
  tours: {
    label: "투어 비교",
    h2: "어떤 유후인·벳푸 투어를 예약할까?",
    intro: (
      <>
        열차도 타고 싶다면 유후인노모리 투어, 호수가 우선이라면 긴린코 호수 투어, 온천을 원하면 효탄 온천 투어, 다자이후 대신 옛 거리를 보고 싶다면
        히타 투어를 고르세요.
      </>
    ),
    headers: ["투어", "소요 시간", "벳푸에서", "다른 방문지", "알아 둘 점", "확인 날짜"],
    rows: [
      {
        name: "유후인노모리, 뇨이린지, 다자이후, 지옥 온천",
        time: "10시간 30분",
        beppu: "바다 지옥(우미지고쿠)과 열차가 포함된 코스, 또는 바다 지옥과 가마도 지옥 입장권이 포함된 코스",
        extras: "유후인 마을, 뇨이린지, 다자이후. 중국어·영어 가이드",
        note: "식사와 보험 불포함. 08:30에 출발하는 일정이 있음",
      },
      {
        name: "다자이후, 유후인, 벳푸 로프웨이, 가마도 지옥",
        time: "10시간",
        beppu: "가마도 지옥, 벳푸 로프웨이",
        extras: "유후인 마을, 다자이후. 온천 달걀과 레몬 사이다",
        note: "좌석은 도착 순. 로프웨이 점검 기간에는 바다 지옥으로 바뀌며 입장료는 본인 부담",
      },
      {
        name: "뇨이린지, 유후산, 유후인, 긴린코 호수, 지옥 온천",
        time: "10시간",
        beppu: "바다 지옥, 가마도 지옥",
        extras: "유후인, 긴린코 호수 명시, 유후산 전망, 뇨이린지. 중국어·영어·광둥어",
        note: "최소 4명. 교통 통제가 있으면 유후산은 차창 밖으로만 볼 수 있음",
      },
      {
        name: "효탄 온천, 유후인, 다자이후, 바다 지옥",
        time: "약 10시간",
        beppu: "바다 지옥, 효탄 온천",
        extras: "유후인, 다자이후",
        note: "좌석은 선착순. 온천 방문에 무엇이 포함되는지 확인 필요",
      },
      {
        name: "유후인, 벳푸, 히타 옛 거리",
        time: "10시간",
        beppu: "벳푸(어느 지옥 온천인지는 상품 페이지 확인)",
        extras: "유후인, 히타 옛 거리",
        note: "각 방문지 도착 후 자유 관광",
      },
      {
        name: "다자이후, 분고모리, 벳푸, 유후인 버스 투어",
        time: "10시간 30분",
        beppu: "벳푸(어느 지옥 온천인지는 상품 페이지 확인)",
        extras: "다자이후, 분고모리, 긴린코 호수. 일본어·영어 가이드",
        note: "버스에 화장실 없음. 최소 인원이 모이지 않으면 3일 전에 취소되며 전액 환불",
      },
    ],
    note: (
      <>
        6개 투어 모두 후쿠오카에서 출발합니다. 이 표는 검색 결과에 나오는 상품 정보를 바탕으로 해서 모든 항목이 나와 있지는 않습니다. 현재 가격, 정확한
        집합 장소, 선택한 패키지의 포함 사항은 상품 페이지에서 확인하세요. 상품 페이지에 나온 로프웨이 점검 기간은 2026년 6월 22일~7월 17일이었으니
        이후 공지도 확인하세요.
      </>
    ),
    ctas: ["유후인노모리·지옥 온천 투어 →", "긴린코 호수 포함 투어 →", "로프웨이 포함 투어 →"],
  },
  train: {
    label: "투어 또는 열차",
    h2: "유후인 투어가 열차보다 나을까?",
    intro: (
      <>
        하루에 두 마을을 모두 본다면 투어가 낫습니다. 유후인만 가거나 그곳에서 묵는다면 열차를 타세요. 유후인노모리는 유후인까지 2시간 12~21분에 편도{" "}
        {YUFUIN_NO_MORI_FARE}이고, 벳푸에서 돌아올 때는 소닉으로 약 2시간이 걸려 두 마을 사이 이동을 빼고도 특급열차에서만 4시간 넘게 보내게 됩니다.
      </>
    ),
    headers: ["경로", "소요 시간", "알아 둘 점", "출처와 확인 날짜"],
    rows: [
      {
        route: "결론: 하루에 두 마을 → 버스 투어, 유후인만 또는 1박 → 유후인노모리",
        time: "투어는 출발부터 도착까지 10~10.5시간, 열차는 유후인까지 2시간 12~21분",
        detail: `열차 편도 ${YUFUIN_NO_MORI_FARE}(성인, 운임+지정석 특급요금)이라 벳푸 구간을 빼고도 왕복 약 ¥12,260`,
        source: "클룩 상품 페이지, jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "버스 투어, 후쿠오카 → 유후인·벳푸 → 후쿠오카",
        time: "총 10~10.5시간",
        detail: "한 번 예약하면 환승이 없습니다. 날짜별 가격은 상품 페이지에서 확인",
        source: "클룩 상품 페이지",
        checked: "today",
      },
      {
        route: "특급 유후인노모리, 하카타 → 유후인",
        time: "2시간 12~21분(돌아올 때 2시간 10~18분)",
        detail: `성인 편도 ${YUFUIN_NO_MORI_FARE}, 온라인 큐슈 넷 킷푸는 ${YUFUIN_NET_FARE}. 특급요금은 이용 날짜에 따라 다릅니다. 전 좌석 지정석. JR 큐슈 운행 캘린더의 운행일에 편도 3편(하카타 9:17, 10:11, 14:38)`,
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "유후인노모리 3호, 하카타 → 벳푸",
        time: "3시간 20분(하카타 10:11, 유후인 12:32, 벳푸 13:31)",
        detail: "오이타와 벳푸까지 가는 유일한 열차이며, 4호가 벳푸에서 14:36에 돌아옵니다",
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "특급 소닉, 하카타 ↔ 오이타·벳푸 방면",
        time: "최단 2시간 1분",
        detail: "편도 하루 31편. 3일 전 예약 승차권으로 온라인 요금 ¥2,950부터",
        source: "jrkyushu.co.jp",
        checked: "own",
      },
      {
        route: "오이타 → 유후인, JR 규다이 본선",
        time: "약 1시간",
        detail: "오이타를 거쳐 돌아올 때 이용하는 JR 구간",
        source: "japan.travel",
        checked: "own",
      },
      {
        route: "고속버스, 텐진 → 유후인역",
        time: "약 2시간 20~25분",
        detail: "요금과 좌석은 운행사 페이지에서 확인",
        source: "nishitetsu.jp, kamenoibus.com",
        checked: "own",
      },
      {
        route: "벳푸역 → 간나와 지옥 온천, 가메노이 버스",
        time: "약 20분",
        detail: "2, 5, 24, 41번 버스. 지노이케(피의 연못 지옥)는 버스로 더 가야 하며 벳푸역에서 약 40분, ¥390",
        source: "beppu-jigoku.com",
        checked: "own",
      },
    ],
    sep: ", ",
    lastChecked: (
      <>
        마지막 확인: 하카타–유후인 성인 요금 {YUFUIN_NO_MORI_FARE}(큐슈 넷 킷푸 {YUFUIN_NET_FARE})는{" "}
        <a href={JRK_TRAIN_URL} target="_blank" rel="noopener">JR 큐슈 유후인노모리 페이지</a>, 유후인노모리 투어와 벳푸 로프웨이 투어의 클룩 최저
        가격 약 US$44는 {priceDay(LOCALE)}에 확인했습니다. 2026년 3월 14일 시간표는 {TODAY}에 확인했습니다. 투어 소요 시간은 클룩 상품 페이지
        기준이며, 이용 날짜의 가격은 상품 페이지에서 확인하세요.
      </>
    ),
    going: (
      <>
        <strong>열차로 가나요?</strong> 유후인노모리는 매일 운행하지 않고 전 좌석이 지정석이므로 먼저 운행 캘린더를 확인하세요. 시간표, 2027년
        2월까지의 운행 캘린더, 좌석 예약 방법은{" "}
        <Link href="/ko/guides/transport/yufuin-no-mori-train" style={L}>유후인노모리 열차</Link> 가이드에 있습니다. 유후인을 지나 벳푸 쪽으로 가는
        열차도 있습니다. 며칠 머문다면 클룩 안내에 하카타, 유후인, 벳푸가 북큐슈 패스 이용 범위로 나와 있습니다. 패스가 있어도 유후인노모리 좌석은
        따로 지정석 예약을 해야 하며,{" "}
        <Link href="/ko/guides/transport/jr-kyushu-rail-pass#seats" style={L}>JR 큐슈 패스로 유후인노모리를 탈 수 있는지</Link>에서 북큐슈 패스의 무료
        지정석 예약 6회를 설명합니다.
      </>
    ),
    ctas: ["JR 큐슈 레일패스 →", "후쿠오카 출발 전세 차량 →"],
    note: (
      <>
        유후인노모리 시간은 JR 큐슈의 2026년 3월 14일 시간표 기준입니다. 소닉 소요 시간은 오이타·벳푸 페이지의 최단 시간입니다. 버스 운행사마다 요금
        표기가 달라서 운행사 사이트에서 확인하세요. 패스가 유후인노모리 승차권 2장보다 저렴한지는{" "}
        <Link href="/ko/guides/transport/jr-kyushu-rail-pass" style={T}>JR 큐슈 레일패스 가이드</Link>에서 계산했고,{" "}
        <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={T}>큐슈 5일 일정{EN}</Link>은 이 하루를 구마모토, 다카치호, 나가사키
        일정과 함께 넣었습니다.
      </>
    ),
  },
  esimLead: "유후인과 벳푸 여행을 준비 중인가요? 도착 전에 모바일 데이터를 준비하세요.",
  hells: {
    label: "벳푸",
    h2: "벳푸 지옥 온천은 어디가 가장 좋을까?",
    intro: (
      <>
        짧게 들른다면 대부분 바다 지옥(우미지고쿠)이 가장 좋습니다. 지옥 온천 7곳은 공통 관람권 한 장으로 볼 수 있으며 성인 <strong>¥2,400</strong>,
        초등학생·중학생 <strong>¥1,200</strong>이고 2일간 유효합니다. 운영 시간은 매일 <strong>8:00~17:00</strong>입니다. 투어는 대개 한두 곳에만
        들르므로 예약 전에 어디에 가는지 확인하세요.
      </>
    ),
    headers: ["지옥 온천", "특징", "위치", "고르는 이유"],
    rows: [
      {
        hell: "바다 지옥(우미지고쿠)",
        why: "지옥 온천 중 가장 크며, 약 98°C의 코발트블루 연못과 무료 족욕이 있습니다",
        area: "간나와 지역",
        pick: "기본 선택지입니다. 5월 초~11월 초에 큰 수련이 꽃을 피웁니다",
      },
      {
        hell: "피의 연못 지옥(지노이케지고쿠)",
        why: "약 1,300m², 약 78°C의 붉은 진흙 연못으로, 일본에서 가장 오래된 천연 지옥으로 불립니다",
        area: "간나와 지역에서 약 3km",
        pick: "색이 가장 인상적이지만, 소개한 투어들은 바다 지옥과 가마도 지옥을 방문지로 적고 있습니다",
      },
      {
        hell: "회오리 지옥(다쓰마키지고쿠)",
        why: "약 30m 높이까지 솟을 힘을 가진 간헐천으로, 지붕으로 막혀 있습니다",
        area: "피의 연못 지옥 옆",
        pick: "분출이 가까워지면 안내등이 빨간색으로 바뀝니다",
      },
      {
        hell: "가마도 지옥",
        why: "모래찜 족욕을 포함해 족욕이 3곳 있습니다",
        area: "간나와 지역",
        pick: "짧게 들를 때 즐길 거리가 가장 많습니다",
      },
    ],
    note: (
      <>
        모든 수치는 beppu-jigoku.com 기준이며 {OWN}에 확인했습니다. 공통 관람권 가격은 2025년 2월 1일부터 적용되었습니다. 이 페이지에는 각 지옥 온천의
        개별 입장료가 나와 있지 않습니다. 투어에 입장권이 포함되는지는 상품마다 다르니 예약할 상품의 안내를 확인하세요.
      </>
    ),
  },
  onsen: {
    label: "온천",
    h2: "유후인 투어에 온천이 포함될까?",
    text: (
      <>
        대부분 포함되지 않습니다. 일반 투어는 눈으로 보는 지옥 온천에 들르고, 몸을 담그는 것은 <strong>족욕</strong>뿐입니다. 바다 지옥, 피의 연못
        지옥, 오니이시보즈 지옥, 가마도 지옥 4곳에 족욕이 있으며 입장하면 무료입니다. 온천에 몸을 담그려면 이동 경로에 온천 시설이 들어간 효탄 온천
        투어를 고르거나 온천 마을에서 하룻밤 묵어야 합니다. 지옥 온천 옆 오니이시노유는 별도 요금의 온천으로 성인 ¥620이지만, 버스 투어의 정차 시간으로는
        들를 시간이 없을 수 있습니다.
      </>
    ),
    cta: "효탄 온천 투어 →",
  },
  yufuin: {
    label: "유후인",
    h2: "투어로 유후인에서 무엇을 볼 수 있을까?",
    text: (
      <>
        부지런히 움직이면 유노츠보 거리와 긴린코 호수를 볼 수 있습니다. 유노츠보 상점가는 역과 호수 사이 약 1km에 이어지며, 일본정부관광국 자료로는
        상점이 약 70곳입니다. 유후시 안내로는 역에서 호수까지 걸어서 약 15분입니다. 상품 페이지에는 유후인 체류 시간이 나와 있지 않으며, 한 후기에는 약
        2시간이었다고 적혀 있습니다.
      </>
    ),
  },
  season: {
    label: "여행 시기",
    h2: "유후인·벳푸 투어는 어느 계절이 가장 좋을까?",
    text: (
      <>
        11월 긴린코 호수의 단풍을 볼 수 있는 가을이 가장 좋습니다. 호수의 유명한 물안개는 가을부터 겨울까지 이른 아침에 생기며, 후쿠오카 출발 당일
        투어로는 대개 보기 어려우므로 물안개만 보고 예약하지는 마세요. 바다 지옥의 큰 수련은 5월 초~11월 초에 꽃을 피웁니다. 태풍 시기와 폭설 때는
        관련 상품들이 전날 18:00까지 운행 취소 여부를 알립니다.
      </>
    ),
  },
  kids: {
    label: "가족 여행",
    h2: "아이와 함께 이 투어를 할 수 있을까?",
    text: (
      <>
        대부분을 버스에서 보내는 10시간 이상의 일정을 아이가 견딜 수 있다면 가능합니다. 결제 전에 이용 날짜 상품 페이지에서 나이 구분을 확인하세요. 지옥
        온천 관람권은 초등학생·중학생 ¥1,200입니다. 여러 투어가 도착 순으로 좌석을 정하고, 분고모리 투어 버스에는 화장실이 없습니다. 총비용이 괜찮다면
        가족에게는 전세 차량이 더 편합니다.
      </>
    ),
  },
  booking: {
    label: "예약",
    h2: "언제 예약하고, 취소할 수 있을까?",
    p1: (
      <>
        후쿠오카 일정이 정해지면 예약하세요. 예약 가능 여부는 투어별, 날짜별로 달라 정해진 마감 시점은 없습니다. 최소 인원이 모이지 않으면 며칠 전에
        취소될 수 있는 그룹 투어이므로 일정에 여유를 두세요.
      </>
    ),
    p2: (
      <>
        조건은 상품마다 다릅니다. 클룩의 여행지 페이지에는 로프웨이 투어가 무료 취소로 나와 있습니다. 분고모리 투어는 최소 인원이 모이지 않으면 3일 전에
        취소되며 전액 환불됩니다. 유후인노모리 투어는 늦게 도착하거나 중간에 떠나도 환불되지 않고, 버스는 기다리지 않으며 중간 합류도 할 수 없습니다.
        조건은 상품마다 다르니 결제 전에 확인하세요. 조건은 {OWN}에 확인했습니다.
      </>
    ),
    ctas: ["클룩에서 날짜 확인 →", "히타 옛 거리 포함 투어 →"],
  },
  lines: [
    <>
      고속버스로 직접 가나요? 북큐슈 버스를 횟수 제한 없이 탈 수 있는{" "}
      <Link href="/ko/guides/transport/sunq-pass" style={L}>산큐패스(SUNQ Pass)</Link>를 보세요.
    </>,
    <>
      대신 열차로 당일 여행을 간다면{" "}
      <Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={L}>다자이후·야나가와 관광 티켓{EN}</Link>으로 니시테쓰 전철과
      야나가와 뱃놀이를 이용할 수 있습니다(디지털 ¥3,620).
    </>,
    <>
      같은 오이타현의 <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={L}>산리오 하모니랜드{EN}</Link>는 1일 패스포트
      ¥3,600~4,200인 산리오 테마파크입니다. 먼저 휴무일을 확인하세요.
    </>,
    <>
      지옥 온천을 직접 둘러보려면{" "}
      <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={L}>벳푸 지옥 온천 순례{EN}</Link> 공통 관람권이 성인 ¥2,400이며 2일
      동안 7곳 모두 들어갈 수 있습니다.
    </>,
  ],
  faq: [
    {
      q: "후쿠오카에서 유후인과 벳푸를 당일치기로 다녀올 수 있나요?",
      a: `네. 버스 투어가 바로 그런 상품으로, 10~10.5시간에 벳푸 지옥 온천과 유후인을 한 번의 예약으로 다녀옵니다. 열차로도 가능하지만 일정이 빠듯합니다. 유후인노모리로 유후인까지 2시간 12~21분, 벳푸에서 소닉으로 돌아오는 데 약 2시간이 걸리고 두 마을 사이도 이동해야 합니다. 지옥 온천은 17:00에 문을 닫으니 이에 맞춰 계획하세요. 열차 시간은 ${TODAY}에 확인했습니다.`,
    },
    {
      q: "후쿠오카에서 유후인까지 유후인노모리 요금은 얼마인가요?",
      a: `하카타–유후인 성인 편도 ${YUFUIN_NO_MORI_FARE}(운임+지정석 특급요금)로, JR 큐슈의 유후인노모리 페이지 기준입니다(특급요금은 이용 날짜에 따라 다릅니다). 온라인 큐슈 넷 킷푸는 ${YUFUIN_NET_FARE}입니다. 전 좌석 지정석이며 JR 큐슈 운행 캘린더의 운행일에 편도 3편 운행합니다. ${TODAY} 확인.`,
    },
    {
      q: "유후인·벳푸 투어가 열차보다 나은가요?",
      a: "두 마을을 하루에 본다면 그렇습니다. 투어는 두 마을 사이 이동을 대신해 주고 지옥 온천이 문을 닫기 전에 도착합니다. 유후인이나 벳푸에서 묵거나 유후인노모리를 타는 것 자체가 목적이라면 열차가 더 낫습니다. 다만 전 좌석 지정석이고 운행 캘린더의 날에만 운행합니다.",
    },
    {
      q: "후쿠오카 출발 유후인·벳푸 당일 투어는 시간이 얼마나 걸리고 가격은 얼마인가요?",
      a: `클룩 상품 페이지 기준 10~10.5시간이며(${TODAY} 확인), 유후인노모리 투어와 벳푸 로프웨이 투어는 1인 약 US$44부터입니다(클룩, ${priceDay(LOCALE)}, 날짜에 따라 가격이 달라집니다). 한 상품은 일본 법에 따라 차량 운행이 하루 10시간으로 제한되어 교통이나 날씨에 따라 가이드가 순서를 바꾸거나 한 곳을 건너뛸 수 있다고 안내합니다. 여유로운 하루보다는 짧게 들르는 일정이라고 생각하세요.`,
    },
    {
      q: "후쿠오카에서 유후인까지 얼마나 걸리나요?",
      a: `하카타에서 유후인노모리로 2시간 12~21분(2026년 3월 14일 시간표, ${TODAY} 확인), 텐진에서 유후인역까지 고속버스로 약 2시간 20~25분입니다(${OWN} 확인). 벳푸는 유후인을 지나 계속 가는 유일한 열차인 유후인노모리 3호로 하카타에서 3시간 20분입니다.`,
    },
    {
      q: "벳푸 지옥 온천은 어디가 가장 좋은가요?",
      a: `대부분에게는 바다 지옥(우미지고쿠)입니다. 가장 크고, 약 98°C의 코발트블루 연못과 무료 족욕이 있습니다. 피의 연못 지옥은 붉은 연못이지만 주요 지역에서 약 3km 떨어져 있고, 여기서 소개한 투어들에는 방문지로 나와 있지 않습니다. 7곳 모두 ¥2,400 공통 관람권 한 장으로 2일간 볼 수 있고, 매일 8:00~17:00에 운영합니다. ${OWN} 확인.`,
    },
    {
      q: "유후인 투어에 온천이 포함되나요?",
      a: "대부분 포함되지 않습니다. 일반 투어에는 기껏해야 족욕이 있고, 벳푸 지옥 온천의 족욕은 입장한 사람이면 누구나 무료입니다. 예외는 이동 경로에 온천 시설이 들어간 효탄 온천 투어입니다. 패키지에 무엇이 포함되는지 확인하고, 클룩 효탄 온천 페이지에 수건을 가져오거나 대여하라고 나와 있다는 점도 알아 두세요. 온천에 제대로 몸을 담그는 것이 목적이라면 하룻밤 묵으세요.",
    },
    {
      q: "유후인에서 자유 시간은 얼마나 되나요?",
      a: "상품 페이지에는 나와 있지 않으므로 대략적인 참고로만 보세요. 한 후기에는 유후인 자유 시간이 약 2시간이었다고 적혀 있습니다. 유후인역에서 긴린코 호수까지 걸어서 약 15분이라 2시간이면 점심을 포함해 호수와 유노츠보 거리를 둘러볼 수 있습니다.",
    },
    {
      q: "이 투어는 어느 계절이 가장 좋나요?",
      a: "긴린코 호수는 이른 아침에 물안개가 생기는 가을과 겨울이 좋습니다. 다만 당일 투어는 대개 그보다 늦게 유후인에 도착하므로 물안개만 보고 예약하지는 마세요. 바다 지옥의 큰 수련은 5월 초~11월 초에 꽃을 피웁니다. 겨울에는 폭설 시 취소될 수 있다고 상품 페이지에 안내되어 있습니다.",
    },
    {
      q: "아이와 함께 이 당일 여행을 할 수 있나요?",
      a: "네. 다만 먼저 이용 날짜 상품 페이지에서 어린이 기준과 나이 구분을 확인하세요. 지옥 온천 공통 관람권은 초등학생·중학생 ¥1,200입니다. 실제로 신경 쓸 부분은 대부분을 버스에서 보내는 10시간 이상의 일정이며, 한 투어의 버스에는 화장실이 없습니다. 일행이 비용을 나눌 수 있다면 전세 차량으로 해결할 수 있습니다.",
    },
    {
      q: "이 투어들의 취소 규정은 어떻게 되나요?",
      a: `상품마다 다르므로 이용 날짜의 조건을 확인하세요. 클룩 여행지 페이지에는 다자이후·유후인·벳푸 로프웨이 투어가 무료 취소로 나와 있습니다. 분고모리 버스 투어는 최소 인원이 모이지 않으면 3일 전에 취소되며 전액 환불됩니다. 관련 후쿠오카 상품들은 태풍이나 폭설로 인한 취소를 전날 18:00까지 알립니다. 유후인노모리 투어는 늦게 도착하거나 집합 장소를 바꾸거나 중간에 떠나도 환불되지 않습니다. ${OWN} 기준.`,
    },
    {
      q: "이 투어들은 어디에서 출발하나요?",
      a: "모두 후쿠오카에서 출발하며, 정확한 장소는 투어와 패키지에 따라 다릅니다. 상품마다 하카타나 텐진 집합 장소가 나와 있지는 않으며, 한 일정은 후쿠오카의 호텔에서 08:30에 출발합니다. 특히 호텔도 함께 고르고 있다면 결제 전에 상품 페이지에서 집합 장소를 확인하세요.",
    },
  ],
  related: [
    { href: "/ko/guides/transport/jr-kyushu-rail-pass", title: "JR 큐슈 레일패스 2026: 전큐슈·북큐슈·남큐슈 가격" },
    { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "후쿠오카 2일 일정(2026): 다자이후, 야나가와, 유후인 (영어)" },
    { href: "/guides/attractions/kyushu-5-day-itinerary", title: "큐슈 5일 일정 2026: JR로 후쿠오카, 벳푸, 나가사키 (영어)" },
    { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "팀랩 포레스트 후쿠오카 입장권 2026: 가격과 소요 시간 (영어)" },
    { href: "/guides/attractions/beppu-ryokan-private-onsen", title: "벳푸 개인 온천 료칸: 간나와와 역 주변 비교 (영어)" },
    { href: "/guides/attractions/where-to-stay-in-fukuoka", title: "후쿠오카 숙소 위치 2026: 하카타와 텐진 비교 (영어)" },
    { href: "/guides/attractions/japan-14-day-itinerary", title: "일본 14일 일정(2026): 2주 일정 하루씩 (영어)" },
    { href: "/guides/attractions/japan-10-day-itinerary", title: "일본 10일 일정 2026: 도쿄, 교토, 오사카 (영어)" },
    { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "히로시마·미야지마 당일치기(2026): 하루면 충분할까 (영어)" },
    { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 구매 방법 2026: 10월 1일 새 가격과 더 저렴한지" },
  ],
  banner: {
    title: "버스 한 대로 온천 마을 두 곳",
    desc: "투어는 후쿠오카에서 10~10.5시간에 벳푸와 유후인을 다녀오며, 환승 계획을 세울 필요가 없습니다.",
    ctas: ["지옥 온천 투어 보기 →", "긴린코 호수 투어 보기 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoYufuinBeppuTourFromFukuokaPage({ updated }: { updated: PageUpdated }) {
  return (
    <YufuinBeppuIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="출발 전에"
          heading="후쿠오카 당일 투어와 함께 무엇을 예약할까?"
          intro="10시간 이상의 하루는 호텔에서 시작해 호텔에서 끝나므로 투어만큼 숙소 위치도 중요합니다. 여행 날짜의 가격은 상품 페이지에서 확인하세요."
          items={tripPrepItems}
        />
      }
      tourPicks={
        <KlookTourPicks
          heading="클룩의 유후인·벳푸 투어"
          intro="대부분의 독자가 고르게 될 4개 상품입니다. 이용 날짜의 현재 가격, 집합 장소, 패키지 옵션은 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
              title: "큐슈 당일 투어: 유후인노모리 열차, 유후인, 뇨이린지, 다자이후, 벳푸 지옥 온천",
              desc: "후쿠오카 출발 10.5시간 그룹 투어. 바다 지옥과 유후인노모리 열차가 포함된 코스와, 바다 지옥·가마도 지옥 입장권이 포함된 코스가 있습니다",
            }),
            withKlookLocale(yufuinKinrinNyoirinjiTour, LOCALE, {
              title: "큐슈 당일 투어: 뇨이린지, 유후산, 유후인, 긴린코 호수, 지옥 온천",
              desc: "후쿠오카 출발 10시간, 중국어·영어·광둥어 진행. 상품 페이지에 최소 4명으로 나와 있습니다",
            }),
            withKlookLocale(yufuinHyotanOnsenTour, LOCALE, {
              title: "큐슈 온천 당일 투어: 효탄 온천, 유후인, 다자이후, 바다 지옥",
              desc: "후쿠오카 출발 약 10시간, 이동 경로에 효탄 온천이 있습니다. 패키지 포함 사항을 확인하고 수건은 가져오거나 대여하세요",
            }),
            withKlookLocale(yufuinBeppuRopewayTour, LOCALE, {
              title: "다자이후, 유후인, 벳푸 로프웨이, 가마도 지옥 당일 투어",
              desc: "후쿠오카 출발 10시간 버스 투어로 온천 달걀과 레몬 사이다가 제공되며, 좌석은 도착 순입니다",
            }),
          ]}
        />
      }
    />
  );
}
