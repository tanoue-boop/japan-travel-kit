import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KansaiAirportKyotoIntl, {
  BUS_URL,
  ICOCA_PRESS_URL,
  K,
  KIX_BUS_URL,
  L,
  PASS_URL,
  checked,
  ext,
  icocaChecked,
  kixKyotoKlook,
  type KansaiAirportKyotoCopy,
} from "../../../../components/KansaiAirportKyotoIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { kansaiAirportKyotoTripPrep, kyotoStayAreas, type KlookTripPrepItem } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Korean edition of /guides/transport/kansai-airport-to-kyoto (task jtk-20270101-TR02): the same
 * blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the layout is
 * components/KansaiAirportKyotoIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 간사이 공항에서 교토 가는 법 — the phrase Korean guides use for this trip (trvlogue.com/ko,
 * kr.trip.com/blog, triptojapan.com/ko, checked 31 Dec 2026), with 하루카 / 리무진 버스 as those pages
 * and this site's osaka-airport-transfer and haruka-vs-nankai-rapit name them. The ticket keeps the
 * site's "HARUKA 편도 티켓"; ICOCA & HARUKA is written as JR West writes it (it ended 30 Sep 2023,
 * as in ic-cards-japan R02).
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/kansai-airport-to-kyoto";
const CHECKED = checked(LOCALE);
const ICOCA_CHECKED = icocaChecked(LOCALE);
const k = kixKyotoKlook(LOCALE);

const PASS = (
  <Link href="/ko/guides/attractions/kansai-area-pass" style={L}>
    JR 간사이 패스
  </Link>
);

/** kansaiAirportKyotoTripPrep without the Kyoto Station hotel line, as on the English page. */
const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "교토 1일 투어: 후시미 이나리, 아라시야마, 기요미즈데라",
    ctaLabel: "교토 1일 투어 보기 →",
    why: "첫날 별도의 관광 일정을 짜지 않아도 되는 투어입니다. 이 투어는 공항 버스와 같은 교토역 하치조 출구 쪽에서 출발합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "세관을 통과하자마자 열차 승강장 번호와 제1터미널 8번 버스 승차장 위치, 호텔 위치를 확인하려면 모바일 데이터가 필요합니다.",
  },
  {
    label: "오사카·교토 호텔에서 간사이 공항 또는 다른 호텔로 수하물 배송",
    ctaLabel: "교토 호텔 → 간사이 공항 배송 보기 →",
    why: "귀국 항공편을 위한 서비스입니다. 교토에 있는 호텔에서 캐리어를 맡기면 간사이 공항에서 찾을 수 있으므로, 교토에서의 마지막 아침을 짐 없이 보낼 수 있습니다.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = kansaiAirportKyotoTripPrep
  .filter((item) => item.url !== kyotoStayAreas[0].url)
  .map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}));

const copy: KansaiAirportKyotoCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "간사이 공항에서 교토 가는 법 2026: 하루카·리무진 버스",
  h1: "간사이 공항에서 교토 가는 법: 하루카, 리무진 버스, 셔틀 중 무엇을 탈까?",
  desc: "간사이 공항에서 교토: 하루카 75분 ¥2,700(최단·최저가), 리무진 버스 85~90분 ¥2,800(23:20까지), 셔틀 ¥4,300.",
  trail: [...TRAIL_BASE.ko, { label: "간사이 공항에서 교토 가는 법" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle:
    "간사이 공항에서 교토까지 가는 모든 방법(하루카, 리무진 버스, 합승 셔틀, 전용 차량)을 요금, 소요 시간, 막차 시각, 사전 예약 필요 여부와 함께 표 하나로 정리했습니다.",
  badges: ["JR 서일본, 버스 운영사, 간사이 공항의 공식 요금", "클룩 요금은 이용 날짜별로 확인"],
  quick: {
    label: "결론부터",
    stats: [
      ["가장 빠른 방법", "하루카, 약 75분, ¥2,700"],
      ["짐이 무거울 때", "버스, 약 1시간 25분, ¥2,800"],
      ["막차", "버스 23:20(열차 22:16)"],
    ],
    text: (
      <>
        <strong>간사이 공항에서 교토</strong>까지는 <strong>JR 특급 하루카</strong>가 가장 빠르고 저렴한 직행 교통편입니다. JR
        서일본의 HARUKA 편도 티켓을 이용하면 교토역까지 <strong>약 75분</strong>이 걸리며, 요금은 <strong>¥2,700</strong>입니다. 오전 6:30경부터 막차{" "}
        <strong>22:16</strong>까지 운행합니다. <strong>공항 리무진 버스</strong>는 <strong>약 1시간 25~30분</strong>,{" "}
        <strong>¥2,800</strong>이고, 제1터미널에서 <strong>23:20</strong>까지 하루 48편이 운행되며 캐리어는 짐칸에 싣습니다.
        호텔까지 바로 이동하려면 야사카 합승 셔틀이 1인 <strong>¥4,300</strong>, MK 정액제 택시가 차량 1대당 ¥23,800부터(통행료
        별도)입니다. 예전의 ICOCA &amp; HARUKA 세트는 2023년 9월 이후 판매하지 않습니다. JR 서일본, 간사이 공항, 간사이 공항
        교통 기준이며 최종 확인일은 {CHECKED}입니다.
      </>
    ),
    osaka: (
      <>
        교토가 아니라 오사카로 간다면{" "}
        <Link href="/ko/guides/transport/osaka-airport-transfer" style={L}>간사이 공항에서 오사카 가는 법</Link>을 보세요.{" "}
        <Link href="/ko/guides/transport/osaka-airport-transfer#by-destination" style={L}>간사이 공항에서 오사카</Link>까지
        가는 방법을 목적지별(난바, 우메다, 신오사카, USJ), 교통수단별(열차, 버스, 차량)로 정리했습니다. 두 공항 특급열차의 차이는{" "}
        ‘<Link href="/ko/guides/transport/haruka-vs-nankai-rapit" style={L}>하루카·라피트 비교: 요금과 소요 시간</Link>’에서
        확인하세요. 일행이 여럿이라면{" "}
        <Link href="/ko/guides/transport/osaka-airport-transfer#taxi-worth-it" style={L}>간사이 공항 픽업 요금표</Link>에서
        하루카 티켓 4장(¥10,800)과 교토역까지 가는 MK 정액제 택시(¥23,800부터, 통행료 별도)를 비교했습니다.
      </>
    ),
    ctas: ["하루카 티켓 →", "리무진 버스 →"],
  },
  sameDay: {
    heading: "간사이 공항에서 교토로 이동할 때 함께 예약하기",
    cards: [
      {
        kind: "공항 픽업",
        label: "간사이 공항 출발 교토행 전용 차량",
        why: "도착 로비에서 교토 호텔 앞까지 가는 차량으로, 차량 1대당 요금입니다. 하루카 막차가 떠난 뒤 도착한다면 이 방법을 이용하세요. 적어도 하루 전에 예약해야 합니다.",
        ctaLabel: "교토행 전용 차량 보기 →",
      },
      {
        kind: "호텔",
        label: "교토역 주변 호텔",
        why: "하루카와 공항 리무진 버스 모두 교토역이 종점이므로, 역 근처에 묵으면 교토역에 도착한 뒤 다른 교통수단을 이용할 필요가 없습니다.",
        ctaLabel: "교토역 호텔 보기 →",
      },
      {
        kind: "패스",
        label: "JR 서일본 간사이 패스",
        why: "간사이 공항에서 하루카를 탈 수 있고, 나라, 오사카, 아라시야마까지 JR을 이용할 수 있습니다. 단기 체류 자격으로 입국한 여행자를 위한 패스입니다.",
        ctaLabel: "JR 간사이 패스 보기 →",
      },
    ],
  },
  modes: {
    label: "모든 방법",
    h2: "간사이 공항에서 교토까지 어떻게 가나요?",
    intro:
      "하루카를 이용하면 환승 없이 약 75분이 걸리며 요금은 ¥2,700입니다. 리무진 버스는 약 1시간 25~30분이 걸리며 요금은 ¥2,800입니다. 버스는 열차보다 1시간 더 늦은 시간까지 운행하며, 셔틀과 차량은 숙소 앞까지 갑니다. 교통수단별로 정리했으며 요금은 성인 편도 기준입니다.",
    headers: ["교통편", "성인 요금", "소요 시간", "첫차–막차 / 운행 간격", "짐", "사전 예약"],
    rows: [
      {
        mode: "결론: 가장 빠르고 저렴한 하루카, 22:16 이후나 짐이 무거울 때는 버스",
        fare: "¥2,700(버스 ¥2,800)",
        time: "약 75분(버스 1시간 25~30분)",
        service: "하루카 막차 22:16, 버스 막차 23:20",
        bags: "캐리어를 직접 옮기기 어렵다면 버스",
        book: "하루카 티켓은 일본 도착 전에, 버스 티켓은 당일 구매",
      },
      {
        mode: "JR 특급 하루카",
        fare: "HARUKA 편도 티켓 ¥2,700(초등학생 ¥1,350)",
        time: "약 75분, 교토역까지",
        service: "평일 약 6:30, 주말 6:40부터 운행하며 막차는 22:16(교토역 도착 23:32). 9:00~20:00에는 30~40분 간격, 그 외 시간에는 1시간 간격",
        bags: "열차 내 짐 보관 공간 이용 가능. 승강장까지는 짐을 직접 옮겨야 함",
        book: "외국인 여행자용 티켓은 일본 국외에서만 판매. 자유석 차량은 좌석 예약 불필요",
      },
      {
        mode: "공항 리무진 버스",
        fare: "¥2,800(초등학생 ¥1,400), 14일 이내 이용 가능한 왕복 승차권 ¥5,100",
        time: "약 1시간 25~30분, 교토역 하치조 출구까지",
        service: "제1터미널에서 하루 48편: 첫차 6:45, 막차 23:20(교토역 도착 0:45)",
        bags: "짐은 짐칸에 싣고 전 좌석 착석",
        book: "불필요. 승차장에서 구매하며, 공항으로 가는 버스만 예약 가능",
      },
      {
        mode: "야사카 합승 셔틀",
        fare: "1인 ¥4,300",
        time: "숙소 앞까지, 다른 승객의 하차 순서에 따라 다름",
        service: "예약제",
        bags: "호텔 입구까지",
        book: "예약 필수. 이용일 2일 전 12:00까지",
      },
      {
        mode: "MK 정액제 택시",
        fare: "교토역 하치조 출구까지 차량 1대당 ¥23,800부터, 통행료 별도",
        time: "숙소 앞까지",
        service: "예약제, 단체 이용이 가능한 승합차 있음",
        bags: "숙소 앞까지. 캐리어 개수에 맞춰 차량 크기 선택",
        book: "필요. 사전 예약",
      },
      {
        mode: "미터제 택시",
        fare: "JR 교토역까지 통행료 포함 약 ¥43,150, 22:00~5:00에는 20% 할증",
        time: "약 100분",
        service: "택시 승강장, 24시간",
        bags: "숙소 앞까지",
        book: "불필요",
      },
    ],
    noteLead: `최종 확인: ${CHECKED}.`,
    sources: [
      "HARUKA 편도 티켓(westjr.co.jp)",
      "하루카 시간표(JR 서일본)",
      "간사이 공항 하루카 안내",
      "간사이 공항 열차 안내",
      "간사이 공항 교통 교토 노선",
      "간사이 공항 버스 승차장",
      "간사이 공항 택시, 셔틀, 정액 요금",
    ],
    sourceSep: ", ",
    noteTail:
      ". 소요 시간은 여행 일정을 계획할 때 참고할 수 있는 기준입니다. 버스는 교통 상황에 따라 더 걸릴 수 있고, 제1터미널 출발 시각보다 약 15분 앞서 제2터미널에서 출발합니다.",
    ctas: ["클룩 하루카 티켓 →", "클룩 리무진 버스 →"],
  },
  cheapest: {
    label: "가장 저렴한 방법",
    h2: "간사이 공항에서 교토까지 가장 저렴한 방법은 무엇인가요?",
    text: (
      <>
        ¥2,700인 HARUKA 편도 티켓이 가장 저렴한 직행편으로, ¥2,800인 리무진 버스보다 ¥100 저렴합니다. {PASS} 1일권도
        같은 ¥2,700이고 하루카 자유석을 이용할 수 있으므로, 공항 구간 요금은 같고 같은 날 후시미 이나리, 아라시야마, 나라로
        JR 열차를 한 번 더 이용하면 패스를 이용하는 편이 더 저렴합니다. 귀국할 때도 간사이 공항을 이용한다면 14일 이내 이용 가능한 버스 왕복 승차권은
        ¥5,100으로 편도 2장(¥5,600)보다 저렴합니다. 간사이 공항–교토를 당일 왕복하면 하루카 편도 2장은 ¥5,400, 1일권{" "}
        {PASS}는 ¥2,700이고, 다음 날 귀국한다면 2일권(¥4,700)이 편도 2장보다 ¥700 저렴합니다. 오카야마, 기노사키 온천,
        아마노하시다테까지 이어지는 5일 일정을 시작한다면{" "}
        <Link href="/ko/guides/transport/kansai-wide-area-pass" style={L}>간사이 와이드 패스</Link>(¥12,000)로 하루카
        지정석을 이용할 수 있으므로, 공항에서 하루카를 이용하는 날부터 패스의 유효 기간이 시작됩니다. 패스 가격: {ext(PASS_URL, "westjr.co.jp")},{" "}
        {CHECKED} 확인.
      </>
    ),
    ctas: ["HARUKA 편도 티켓 →", "JR 간사이 패스 →"],
  },
  busOrTrain: {
    label: "열차 또는 버스",
    h2: "간사이 공항에서 교토까지 버스와 하루카 중 무엇이 더 좋나요?",
    text: (
      <>
        짐을 짐 보관대에 직접 올릴 수 있다면 하루카가 더 좋습니다. 하루카는 약 75분이 걸려 버스의 소요 시간인 1시간 25~30분보다 빠르고, ¥100 저렴하며, 교통
        체증의 영향을 받지 않습니다. 교토역 안에서 직접 옮기기 어려울 만큼 짐이 많다면 버스가 더 좋습니다. 운전기사가
        캐리어를 짐칸에 실어 주고, 모든 승객이 좌석에 앉아 이동하며, 신칸센 승강장 쪽에 있는 교토역 하치조 출구에 정차합니다. 하루카 막차가
        떠난 22:16 이후에도 버스가 더 좋습니다. 공항에서는 둘 다 예약이 필요 없습니다. 버스는 선착순이고, 하루카 자유석
        차량은 HARUKA 편도 티켓으로 탈 수 있습니다. {PASS}는 종이 패스 판매가 2026년 9월 30일에 끝난 뒤 WEST QR 방식으로
        판매되며, 하루카 지정석을 2회 이용할 수 있으며 승차 30일 전부터 온라인으로 예약합니다.
      </>
    ),
    ctas: ["하루카 티켓 →", "리무진 버스 티켓 →"],
  },
  busStop: {
    label: "버스 승차장",
    h2: "간사이 공항에서 교토행 리무진 버스는 어디서 타나요?",
    text: (
      <>
        제1터미널 1층 밖의 <strong>8번 승차장</strong> 또는 제2터미널 밖의 <strong>2번 승차장</strong>에서 탑니다.
        티켓(¥2,800, 초등학생 ¥1,400)은 제1터미널 밖 버스·택시 승차장 옆 매표소, 제2터미널의 각 리무진 버스 승차장 앞,
        그 옆의 자동발매기에서 판매합니다. 공항 출발편은 예약을 받지 않으므로 티켓을 사서 바로 탑니다. 교토행 버스는
        제2터미널에 먼저 정차하고 약 15분 뒤 제1터미널에 도착하므로, 제2터미널에 도착했다면 표에 안내된 제1터미널 출발 시각보다
        일찍 승차장에 가야 합니다. 종점은 신칸센 승강장 쪽에 있는 교토역 하치조 출구입니다. 승차장은 {ext(KIX_BUS_URL, "간사이 공항 버스 안내")},
        시각은 {ext(BUS_URL, "간사이 공항 교통")} 기준이며 최종 확인일은 {CHECKED}입니다.
      </>
    ),
    cta: "리무진 버스 티켓 →",
  },
  late: {
    label: "늦은 시간에 도착하는 경우",
    h2: "간사이 공항에서 교토로 가는 막차는 몇 시인가요?",
    text: (
      <>
        하루카 막차는 간사이공항역에서 <strong>22:16</strong>에 출발해 교토에 23:32에 도착합니다. 교토행 리무진 버스 막차는
        1시간 늦은 <strong>23:20</strong>에 제1터미널에서 출발해 교토역에 0:45에 도착합니다. 착륙 후 입국 심사, 수하물
        수령, 세관 통과에는 보통 1시간이 걸리므로, 22:00 이후 도착 예정인 항공편은 버스를, 22:30 이후 도착 예정인 항공편은
        차량 이동이나 공항 근처 숙박을 미리 계획하세요. 미터제 택시는 JR 교토역까지 통행료 포함 약 ¥43,150이며, 간사이 공항 택시는
        22:00~5:00에 20%의 심야 할증이 적용됩니다. 미리 예약하는 차량은 차량 1대당 요금입니다. MK 정액제 택시는 교토역까지
        ¥23,800부터(통행료 별도)이고, <K href={k.privateCar}>클룩 교토행 전용 차량</K>은 하루 전까지 예약해야 합니다. 다음
        날 아침 하루카 첫차는 평일 약 6:30, 주말 6:40입니다. 예전의 ICOCA &amp; HARUKA 할인 상품을 이용할 계획이라면, JR 서일본은
        2023년 9월 30일에 판매를 종료했습니다({ext(ICOCA_PRESS_URL, "JR 서일본 보도자료")}). 이를 대신하는 HARUKA 편도
        티켓은 일본 국외에서만 판매하므로 일본 도착 전에 구매하세요. 교토의 버스와 지하철에 쓰는{" "}
        <Link href="/ko/guides/transport/ic-cards-japan#icoca" style={L}>ICOCA 카드</Link>는 간사이공항역 매표소에서
        ¥2,000에 구매할 수 있으며, 그중 ¥500은 환불 가능한 보증금입니다({ICOCA_CHECKED} 확인).
      </>
    ),
    h3: "도착 시각에 맞는 교통편은?",
    headers: ["이런 경우", "이용할 교통편", "이유"],
    rows: [
      { you: "교토역 근처 호텔, 22:00 전 도착", pick: "하루카", why: "약 75분으로 가장 빠르고 버스보다 ¥100 저렴합니다" },
      { you: "1인당 큰 캐리어 2개, 또는 휠체어나 유모차", pick: "리무진 버스", why: "캐리어는 짐칸에 싣고 교토역까지 앉아서 갑니다" },
      { you: "22:00~23:00 도착", pick: "리무진 버스", why: "제1터미널 버스 막차는 23:20, 하루카 막차는 22:16에 출발합니다" },
      {
        you: "기온이나 아라시야마에 숙박하는 1~2인 여행객",
        pick: "야사카 합승 셔틀",
        why: "1인 ¥4,300에 호텔 입구까지 가므로 역에서 다시 이동할 필요가 없습니다",
      },
      { you: "짐을 가지고 이동하는 3~4인 일행", pick: "MK 정액제 택시 또는 전용 차량", why: "차량 1대당 요금(¥23,800부터, 통행료 별도)이며 숙소 앞까지 갑니다" },
      { you: "버스 막차 이후 도착", pick: "택시 또는 공항 근처 숙박", why: "야간 할증 20%를 더하기 전 기준으로 교토까지 약 ¥43,150입니다" },
    ],
    note: (
      <>
        시각과 요금은 위 표와 같으며 {CHECKED}에 확인했습니다. 입국 절차에 소요되는 1시간은 일정 계획을 위한 기준이며 공항이
        발표한 수치가 아닙니다.
      </>
    ),
    ctas: ["교토행 전용 차량 →", "리무진 버스 →"],
  },
  door: {
    label: "숙소 앞까지",
    h2: "교토 호텔까지는 합승 셔틀과 전용 차량 중 무엇이 더 좋나요?",
    text: (
      <>
        1~2명이라면 합승 셔틀, 3명 이상이라면 전용 차량이 더 좋습니다. 야사카 합승 셔틀은 교토 시내 호텔이나 숙소까지 1인
        ¥4,300이고, 간사이 공항 안내에 따르면 2일 전 12:00까지 예약해야 합니다. 소요 시간은 다른 승객의 하차 순서에 따라
        달라집니다. 전용 차량은 차량 1대당 요금으로, MK 정액제 택시는 교토역까지 ¥23,800부터(통행료 별도)이고 단체용 밴과
        영어가 가능한 운전기사를 요청할 수 있습니다. 4명이 요금을 나눠 부담하면 통행료를 제외하고 1인당 약 ¥6,000으로 셔틀의 ¥4,300보다 비싸지만,
        다른 승객을 기다리지 않습니다. 호텔이 교토역 근처가 아니라 기온, 히가시야마, 아라시야마에 있다면 캐리어를 들고 다시
        이동할 필요가 없으므로 두 방법 모두 열차보다 편합니다. 열차를 탄다면 숙소가 있는 지역과 역에서 이용할 수 있는 버스 노선을{" "}
        <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={L}>교토 숙소 추천 지역(영어)</Link>와{" "}
        <Link href="/ko/guides/transport/kyoto-transportation" style={L}>교토 교통 완벽 정리</Link>에서 확인하세요. 캐리어를
        먼저 보내는 방법은{" "}
        <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={L}>일본 수하물 배송(영어)</Link>에
        정리했습니다. 오후에 도착해 기온에 묵는다면{" "}
        <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={L}>기온 야간 워킹 투어(영어)</Link>로
        별도의 관광 일정을 짜지 않고도 첫날 저녁을 보낼 수 있습니다.
      </>
    ),
    cta: "교토행 전용 차량 →",
  },
  stay: {
    heading: "간사이 공항에 도착한 뒤 교토 어디에 묵어야 하나요?",
    intro:
      "하루카와 공항 버스 모두 교토역이 종점이므로 첫날 밤은 교토역 주변이 편합니다. 예약 가능 여부와 가격은 날짜에 따라 달라지므로 각 지역별로 클룩의 호텔 검색 결과를 확인할 수 있습니다.",
    areas: [
      {
        area: "교토역",
        why: "100번, 101번 관광버스 노선이 출발하고 지하철 가라스마선이 정차하며, 간사이 공항에서 오는 하루카의 종착역입니다.",
      },
      {
        area: "가라스마오이케 / 시조",
        why: "지하철 가라스마선과 도자이선이 만나는 유일한 역이므로 버스 없이 도시의 양쪽 지역으로 갈 수 있습니다.",
      },
      {
        area: "기온 / 히가시야마",
        why: "교토역에서 100번 버스로 갈 수 있고 도자이선 산조케이한역과 히가시야마역이 가까우며, 기요미즈데라까지 걸어갈 수 있습니다.",
      },
    ],
  },
  esimLead: "승강장 번호, 버스 승차장, 호텔 지도를 확인하려면 간사이 공항에 도착하기 전에 모바일 데이터를 준비하세요.",
  esimNote: (
    <>
      eSIM 하나로 간사이 공항, 오사카, 교토에서 모두 쓸 수 있습니다. 간사이 공항에 도착한 뒤 구매할 수 있는 상품과 가장 저렴한
      요금제는{" "}
      <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={{ color: "var(--accent)", fontWeight: 600 }}>
        오사카 eSIM 가이드(영어)
      </Link>
      에 정리했습니다. 가족이나 일행이 하나의 인터넷 연결을 함께 쓰려면 간사이 공항 제1터미널에서 휴대용 와이파이 기기를 대여해 수령할 수도
      있으며,{" "}
      <Link href="/ko/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
        일본 포켓 와이파이
      </Link>
      의 요금과 수령 카운터를 회사별로 비교했습니다.
    </>
  ),
  jw: {
    lead: "일행과 함께 쓰는 포켓 와이파이:",
    body: (n, price, date) =>
      `Japan Wireless는 와이파이 기기 1대에 최대 ${n}대의 기기를 연결할 수 있고, 일일 사용량 제한 없이 데이터를 무제한으로 이용할 수 있으며, 7일 ${price}입니다(공항 수령, 세금, ¥500 배송비 포함, japan-wireless.com, ${date} 확인).`,
    link: "Japan Wireless 보기 →",
    note: "(제휴 링크)",
  },
  faq: [
    {
      q: "간사이 공항에서 교토까지 가장 저렴한 방법은 무엇인가요?",
      a: `HARUKA 편도 티켓으로 타는 JR 하루카입니다. 교토역까지 ¥2,700(초등학생(어린이) ¥1,350)이며, 약 75분으로 가장 빠르기도 합니다. 리무진 버스는 ¥2,800이고, JR 간사이 패스 1일권도 ¥2,700으로 하루카 자유석과 그날의 다른 JR 열차를 이용할 수 있습니다. ${CHECKED} 확인.`,
    },
    {
      q: "간사이 공항에서 교토까지 버스와 하루카 중 무엇이 더 좋나요?",
      a: "짐을 직접 옮길 수 있다면 하루카가 더 좋습니다. 약 75분, ¥2,700입니다. 짐을 직접 옮기기 어렵거나 22:00 이후에 도착한다면 리무진 버스가 더 좋습니다. 교토역 하치조 출구까지 약 1시간 25~30분, ¥2,800이며, 캐리어는 짐칸에 싣고 버스는 제1터미널에서 23:20까지 운행합니다.",
    },
    {
      q: "간사이 공항에서 교토행 리무진 버스는 어디서 타나요?",
      a: "제1터미널 1층 밖의 8번 승차장 또는 제2터미널 밖의 2번 승차장에서 탑니다. ¥2,800인 승차권은 승차장 옆 매표소나 자동발매기에서 사며, 공항에서 출발하는 버스는 예약을 받지 않습니다. 버스는 제2터미널에 먼저 정차하며, 제1터미널 출발 시각보다 약 15분 앞서 제2터미널에서 출발합니다.",
    },
    {
      q: "간사이 공항에서 교토로 가는 막차는 몇 시인가요?",
      a: `하루카 막차는 간사이공항역에서 22:16에 출발해 교토에 23:32에 도착합니다. 그 뒤에는 리무진 버스 막차가 제1터미널에서 23:20에 출발해 교토역에 0:45에 도착하며, 그 이후에는 택시(통행료 포함 약 ¥43,150, 22:00~5:00에는 20% 할증)를 타거나 공항 근처에서 숙박해야 합니다. ${CHECKED} 확인.`,
    },
    {
      q: "ICOCA & HARUKA는 아직 판매하나요?",
      a: "아니요. JR 서일본은 2023년 9월 30일에 ICOCA & HARUKA 판매를 종료했습니다. 외국인 여행자용으로 이를 대신하는 티켓은 교토까지 ¥2,700인 HARUKA 편도 티켓이며, 단기 체류 자격으로 입국하는 여권 소지자를 대상으로 판매하며 일본 국내에서는 판매하지 않습니다. 교토의 버스와 지하철에 ICOCA 카드를 쓰려면 간사이공항역에서 따로 구매하세요.",
    },
  ],
  related: [
    { href: "/ko/guides/transport/haruka-vs-nankai-rapit", title: "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간" },
    { href: "/ko/guides/transport/osaka-airport-transfer", title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
    { href: "/ko/guides/transport/kyoto-transportation", title: "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스" },
    { href: "/ko/guides/transport/osaka-to-kyoto", title: "오사카에서 교토 가는 법 2026: 한큐·JR·게이한 비교" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "교토 숙소 추천 지역(영어)" },
    { href: "/guides/transport/japan-luggage-delivery", title: "일본 수하물 배송(영어)" },
    { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: "교토 3일 일정(영어)" },
    { href: "/guides/transport", title: "교통 가이드 더 보기(영어) →" },
  ],
  banner: {
    title: "간사이 공항에서 교토까지 환승 없이",
    desc: "일본 도착 전에 하루카 티켓을 사거나, 짐이 무겁다면 버스를 타세요. 첫날 숙소는 교토역 근처로 예약하세요.",
    ctas: ["하루카 티켓 →", "교토역 호텔 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoKansaiAirportToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <KansaiAirportKyotoIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="당일"
          heading="교토 도착 당일에는 무엇을 예약해야 하나요?"
          intro="교토 도착 첫날 일정을 위해 미리 예약할 수 있는 상품입니다. 교토역 근처 숙소, 교토 도착 첫날 투어, 모바일 데이터, 귀국 항공편을 위한 수하물 배송을 정리했습니다. 클룩 가격은 날짜에 따라 달라지므로 이용 날짜의 가격은 상품 페이지에서 확인하세요."
          items={tripPrepItems}
        />
      }
    />
  );
}
