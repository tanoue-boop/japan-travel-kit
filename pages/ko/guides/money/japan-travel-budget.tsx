import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import JapanTravelBudgetIntl, {
  B,
  FX_URL,
  ISO,
  JRPASS_URL,
  JR_CENTRAL_URL,
  KYOTO_KOTSU_URL,
  L,
  LT,
  OSAKA_METRO_URL,
  SAPPORO_TAX_URL,
  SMARTEX_URL,
  TOKYO_METRO_URL,
  TOKYO_TAX_URL,
  dataPrepItems,
  dl,
  fareAsOf,
  sightseeingPrepItems,
  stayAreaItems,
  topPrepItems,
  transportPrepItems,
  type JapanTravelBudgetCopy,
} from "../../../../components/JapanTravelBudgetIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { PRICES } from "../../../../lib/attraction-prices";
import { localizePrice } from "../../../../lib/attraction-prices-l10n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/japan-travel-budget (task jtk-20261228-TR01). The same sections,
 * tables, figures and check dates as the English page; the figures come from B in
 * components/JapanTravelBudgetIntl.tsx, which computes them from the English page's constants.
 *
 * Title: "일본 여행 경비 하루 얼마" with "하루 예산" and "일본 여행 비용" (japannook, tripstore,
 * japantripcost ko: "일본 여행 예산", "일본여행 하루 경비"), checked 27 Dec 2026. The cash question
 * stays with how-much-yen-to-bring-japan (일본 여행 엔화 얼마나).
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/japan-travel-budget";
const d = (iso: string) => dl(iso, LOCALE);
const OWN = d(ISO.own);
const PASS = d(ISO.pass);
const FX_DATE = d(ISO.fx);
const FARE_AS_OF = fareAsOf(LOCALE);
const EN = "(영어)";
const ESIM_WEEK = B.esimWeek.replace(" (", "(").replace(/(\d+) days\)$/, "$1일)");
const osakaPass = localizePrice(PRICES.osakaAmazingPass, LOCALE);
const tocho = localizePrice(PRICES.tochoDeck, LOCALE);
const tokyoTower = localizePrice(PRICES.tokyoTower, LOCALE);
const skytree = localizePrice(PRICES.tokyoSkytree, LOCALE);
const shibuya = localizePrice(PRICES.shibuyaSky, LOCALE);
const planets = localizePrice(PRICES.teamlabPlanets, LOCALE);
const todaiji = localizePrice(PRICES.todaiji, LOCALE);

const TITLE = "일본 여행 경비 하루 얼마? 2026 하루 예산·교통비 정리";
const DESC = `일본 여행 경비 하루 얼마일까? 일본 여행 비용은 숙박 포함 1인 하루 예산 절약형 약 ${B.allinSave} 이하, 표준형 ${B.allinMidLow}–${B.allinMidHigh}, 여유형 약 ${B.allinTreat}부터입니다. 교통비·식비·숙박세를 공식 가격으로 계산했습니다.`;

const faq = [
  {
    q: "일본 여행 경비는 하루에 얼마가 필요한가요?",
    a: `표준형 기준 1인 하루 약 ${B.allinMidLow}–${B.allinMidHigh}(${B.usdMidLow}–${B.usdMidHigh})이며, 숙박, 식사, 시내 교통, 유료 관광지 1곳이 포함됩니다. 절약형은 ¥10,000 미만 객실과 체인점 식사로 최대 약 ${B.allinSave}(${B.usdSave}), 여유형은 ¥15,000 이상 객실과 호텔 레스토랑 코스 1회로 약 ${B.allinTreat}(${B.usdTreat})부터입니다. 객실 요금은 도쿄 숙박세 구간별 최저 금액으로 계산했고, 장거리 열차와 항공권은 별도입니다. 달러는 미국 연방준비제도의 ${FX_DATE} 환율 ¥${B.fx} = US$1로 환산했습니다.`,
  },
  {
    q: "일본 여행 교통비는 하루에 얼마로 잡아야 하나요?",
    a: `한 도시 안에서는 ¥356–¥1,100입니다. 도쿄에서 IC 카드로 ¥178인 지하철을 2~3번 타거나, 1일권을 하나 사는 금액입니다. 1일권은 도쿄 메트로 24시간권 ¥700, 오사카 엔조이 에코 카드 평일 ¥820, 삿포로 지하철 평일 1일권 ¥830, 교토 지하철·버스 1일권 ¥1,100입니다. 신칸센을 타는 날은 노조미 지정석 기준 도쿄–교토 ¥13,970 또는 도쿄–히로시마 ¥19,560이 더해집니다. 운임은 2026년 10월 28일~11월 16일에 각 운영사에서 확인했습니다.`,
  },
  {
    q: "2026년 일본 여행은 비싼가요?",
    a: `매일 드는 비용은 많지 않습니다. 도쿄 지하철 1회 ¥178, 체인점 중화소바 ¥420, 요시노야 규동 ¥498이고, 도쿄도청 전망실은 무료입니다. 비싼 항목은 숙박과 장거리 열차입니다. 교토까지 신칸센이 ¥13,970이고, JR 패스 7일권은 2026년 10월 가격 인상 이후 온라인 ¥50,000, 여행사 구매 ¥53,000입니다. ¥${B.fx} = US$1(${FX_DATE}) 환율로 표준형 하루 ${B.allinMidLow}–${B.allinMidHigh}은 ${B.usdMidLow}–${B.usdMidHigh}입니다.`,
  },
  {
    q: "일본 여행 경비를 아끼려면 어떻게 해야 하나요?",
    a: `도쿄 객실을 1인 ¥10,000 미만으로 잡으면 숙박세가 없습니다. 시간 지정 입장권은 온라인으로 사세요(시부야 스카이는 온라인 ${B.shibuyaAdult}, 현장 ${B.shibuyaDoor}). 시내 관광일에는 패스를 쓰세요. ¥2,000인 도쿄 서브웨이 티켓 72시간권은 ¥178 승차 기준 12번째부터 더 저렴합니다. 가격을 공개하는 체인점에서 식사하세요. JR 패스는 실제 이동 구간과 비교하세요. 도쿄–교토–히로시마–도쿄 일주 운임 합계가 7일권 온라인 가격 ¥50,000(여행사 ¥53,000)보다 적습니다. 모바일 데이터는 공항 카운터가 아니라 출국 전에 사세요.`,
  },
  {
    q: "JR 패스를 사면 여행 경비를 절약할 수 있나요?",
    a: `골든 루트보다 이동이 많은 일정에서만 이득입니다. JR 패스 일반실 7일권은 온라인 구매 ¥50,000, 해외 여행사의 교환권(Exchange Order) ¥53,000이며, ${PASS}에 JR 그룹 가격표에서 확인했습니다. 이 페이지의 패스 사용 가능 운임은 도쿄–교토 ¥13,970, 교토–히로시마 ¥11,400, 히로시마–도쿄 ¥19,080으로, 도쿄–교토–히로시마–도쿄 일주 전체가 ¥44,450입니다. 패스가 ¥5,550 더 비쌉니다. 도쿄에 도시 간 이동 1~2번이 더해지는 일정이라면 개별 승차권이 더 저렴하고, 가나자와, 도호쿠, 홋카이도가 더해지면 패스가 더 저렴해지기 시작합니다. 운임은 ${FARE_AS_OF} 기준 자체 데이터의 반올림한 참고 요금입니다.`,
  },
];

const copy: JapanTravelBudgetCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: (
    <>
      일본 여행 경비 하루 얼마? <br />
      2026 하루 예산·숙박·교통비 정리
    </>
  ),
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 여행 경비" }],
  updatedPrefix: (label) => `업데이트 ${label}`,
  heroSubtitle: (
    <>
      이 페이지의 엔화 금액은 모두 공개된 가격(운영사 운임, 공식 입장료, 지자체 숙박세 구간)이거나 그 가격으로 계산한 값이며,
      계산 과정도 함께 적었습니다. 가격은 {OWN}에 확인했습니다.
    </>
  ),
  badges: ["공식 가격만 사용", `${OWN} 확인`],
  answer: [
    <>
      일본 여행은 비쌀까요? 매일 드는 비용은 많지 않습니다.{" "}
      <strong>
        일본 여행 경비는 1인 하루 기준 절약형 최대 약 {B.allinSave}({B.usdSave}), 표준형 {B.allinMidLow}–{B.allinMidHigh}(
        {B.usdMidLow}–{B.usdMidHigh}), 여유형 약 {B.allinTreat}({B.usdTreat})부터이며, 숙박, 세 끼 식사, 시내 교통, 유료 관광지 1곳이
        포함됩니다.
      </strong>{" "}
      절약형은 ¥10,000 미만 객실과 체인점 식사, 여유형은 ¥15,000 이상 객실과 호텔 레스토랑 코스 1회를 기준으로 했습니다. 장거리 열차 요금은
      별도로 계산합니다. 도쿄에서 교토까지 노조미 지정석은 편도 ¥13,970입니다. 달러는 미국 연방준비제도 H.10의 {FX_DATE} 환율 ¥{B.fx} =
      US$1로 환산했습니다.
    </>,
    <>
      이 합계는 직접 확인할 수 있는 공개 가격을 더한 값입니다. IC 카드로 지하철 1회 이용 시 ¥178, 히다카야 중화소바 ¥420, 요시노야 규동 ¥498,
      도쿄 타워 메인 데크 ¥1,500, 시부야 스카이 온라인 예매 시 {B.sightMidHigh}입니다. 실시간 객실 요금은 날짜에 따라 달라지므로, 숙박비는
      도쿄도 숙박세 부과 구간별 최저 금액을 기준으로 계산했습니다. 1인 1박 ¥10,000 미만은 세금이 없고, ¥10,000–¥15,000은 ¥100, 그
      이상은 ¥200입니다.
    </>,
    <>
      두 가지를 합치면 <strong>표준형 기준 7박 총경비는 약 {B.weekMidLow}–{B.weekMidHigh}</strong>이고, 객실을 비과세 구간으로 잡으면
      약 {B.weekSave} 이하입니다. 국제선 항공권과 장거리 열차는 제외한 금액입니다. 장거리 열차는 매일 드는 비용이 아니라 따로 잡는
      항목입니다. 교토까지 신칸센이 {B.tokyoKyoto}이고, JR 패스 7일권은 {B.pass7Online}이며 골든 루트 일주보다 이동이 많은 일정에서만
      패스 값을 회수합니다. 도쿄만 여행한다면{" "}
      <Link href="/guides/money/tokyo-trip-cost" hrefLang="en">도쿄 여행 경비 가이드{EN}</Link>에서 도쿄도의 방문객 조사를 기준으로
      계산했고, 첫 일본 여행이라면{" "}
      <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en">첫 일본 여행 일정{EN}</Link>에 위의 하루 예산을 적용해 총경비를 계산할 수
      있는 9일 일정이 있습니다. 여행 총경비와 비교할 수 있는 공식 통계도 있습니다. 일본 관광청의 일본 방문 외국인 소비 동향 조사에서 2026년 7~9월(1차
      속보) 1인당 여행 지출은 <strong>¥234,000</strong>, 총액은 2조 2,076억 엔이었습니다. mlit.go.jp에서 {OWN}에
      확인했습니다. 카드 결제, 현금 사용, ATM 이용에 관한 내용은{" "}
      <Link href="/guides/money" hrefLang="en" style={LT}>일본 화폐·결제 가이드{EN}</Link>에, 현금은{" "}
      <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={LT}>
        일본 여행 엔화 얼마나 가져갈까
      </Link>
      에, 카드는 계좌를 개설한 국가별로{" "}
      <Link href="/ko/guides/money/best-travel-card-japan" style={LT}>
        일본 여행 카드 추천
      </Link>
      에 정리했습니다.
    </>,
  ],
  perDay: {
    label: "하루 전체 예산",
    h2: "일본 여행 경비는 하루에 얼마가 필요할까?",
    intro: (
      <>
        표준형 기준 숙박 포함 1인 하루 {B.allinMidLow}–{B.allinMidHigh}({B.usdMidLow}–{B.usdMidHigh})입니다. 표에 항목별 금액을 나눠
        적었으므로 어느 항목이든 본인 계획에 맞게 바꿔 계산할 수 있습니다.
      </>
    ),
    headers: ["유형", "숙박비(1인 1박)", "식비", "시내 교통", "관광지 1곳", "하루 합계", "US$ 환산"],
    rows: [
      ["표준형: 일본을 처음 여행하는 분들을 위한 일반적인 예산", "¥10,100–¥15,100(¥10,000–¥15,000 객실 + 도쿄 숙박세 ¥100)", B.foodMid, B.transportMid, B.sightMid, `${B.allinMidLow}–${B.allinMidHigh}`, `${B.usdMidLow}–${B.usdMidHigh}`],
      ["절약형", "¥10,000 미만(도쿄 숙박세 비과세 구간)", B.foodSave, B.transportSave, "¥0", `최대 약 ${B.allinSave}`, `최대 약 ${B.usdSave}`],
      ["여유형", "¥15,200부터(¥15,000 이상 객실 + 도쿄 숙박세 ¥200)", B.foodTreat, B.transportTreat, B.sightTreat, `약 ${B.allinTreat}부터`, `약 ${B.usdTreat}부터`],
    ],
    note: (
      <>
        마지막 확인: {d(ISO.lastChecked)}(환율, 도쿄 메트로 운임). 메뉴 가격, 도쿄 패스, 도쿄 숙박세 구간은 {OWN}에 확인했고, 입장료
        확인일은 아래 관광 표에 있습니다. 1인 기준이며 항공권과 장거리 열차는 제외했습니다. 절약형 식비는 주먹밥 2개, 체인점
        라멘, 규동, 표준형은 주먹밥, 라멘, 회전초밥 8접시, 여유형은 임페리얼 호텔 도쿄의 나다만 코스 1회를 기준으로 계산했습니다. 출처:{" "}
        <a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">tokyometro.jp</a>,{" "}
        <a href={TOKYO_TAX_URL} target="_blank" rel="noopener noreferrer">tax.metro.tokyo.lg.jp</a>,{" "}
        <a href={FX_URL} target="_blank" rel="noopener noreferrer">Federal Reserve H.10</a>(US$1당 ¥{B.fx}, {FX_DATE}). 항목별 세부
        금액은 아래{" "}
        <a href="#per-category" style={{ color: "var(--red)", fontWeight: 600 }}>항목별 하루 예산</a>에 있습니다.
      </>
    ),
  },
  nextStep: {
    label: "다음 단계",
    h2: "도착 전 준비: 모바일 데이터와 공항 열차",
    intro: "출국 전에 자국 통화로 결제해 비용을 확정할 수 있는 두 가지 항목은 모바일 데이터와 공항 철도입니다.",
    cards: [
      {
        kind: `eSIM · 코드 ${SIMBYE_DISCOUNT_CODE}으로 ${SIMBYE_DISCOUNT_PERCENT}% 할인`,
        title: "Simbye 일본 eSIM",
        why: `출발 전에 설치하면 입국 심사를 마치자마자 지도와 열차 앱을 이용하고 호텔 체크인도 할 수 있습니다. 이 링크로 들어가면 모든 요금제에 ${SIMBYE_DISCOUNT_PERCENT}% 할인 코드가 적용됩니다.`,
        cta: "Simbye eSIM 보기 →",
      },
      {
        kind: "eSIM",
        title: "클룩 일본 eSIM",
        why: "SoftBank 5G 또는 IIJ(Docomo) 데이터를 입장권이나 공항 이동 상품과 함께 클룩에서 결제할 수 있습니다.",
        cta: "클룩 eSIM 요금제 보기 →",
      },
      {
        kind: "나리타 공항 → 도쿄",
        title: "게이세이 스카이라이너 승차권",
        why: "나리타 공항에서 닛포리와 우에노까지 가장 빠른 열차입니다. 출발 전에 예약하면 공항에 도착한 뒤 바로 승강장으로 이동할 수 있습니다.",
        cta: "스카이라이너 보기 →",
      },
      {
        kind: "간사이 공항 → 오사카·교토",
        title: "JR 공항 특급 하루카",
        why: "간사이 공항에서 덴노지, 신오사카, 교토까지 한 번에 가는 열차로, 도착 전에 미리 예약할 수 있는 승차권입니다.",
        cta: "하루카 승차권 보기 →",
      },
    ],
    note: "위 링크는 클룩과 Simbye로 연결되며, 두 회사가 저희에게 수수료를 지급해도 여행자에게 추가 비용은 없습니다. 가격과 예약 가능 여부는 각 판매처의 안내를 기준으로 하므로 상품 페이지에서 여행 날짜를 선택해 확인하세요.",
  },
  quick: {
    label: "핵심 요약",
    stats: [
      ["절약형, 숙박 제외 하루", B.daySave],
      ["표준형, 숙박 제외 하루", B.dayMid],
      ["7박 총경비", `${B.weekMidLow}–${B.weekMidHigh}`],
    ],
    text: (
      <>
        <strong>예산을 좌우하는 항목은 두 가지입니다.</strong> 숙박과 장거리 열차입니다. 그 밖의 비용은 일반적으로 알려진 것보다 저렴합니다. 지하철
        1회 ¥178, 체인점 라멘 ¥420이고, 도쿄에서 손꼽히는 전망대 한 곳은 무료입니다.
      </>
    ),
  },
  tokyoOnly: {
    label: "도쿄만 여행하나요?",
    text: (
      <>
        이 페이지는 장거리 열차를 포함한 일본 전체 여행의 경비를 계산합니다. 도쿄에만 머무는 여행은 도쿄도가 2025년에 조사한 외국인
        방문객 지출을 기준으로 하루 금액과 3일, 5일, 7일 합계를 따로 계산했습니다.
      </>
    ),
    cta: `도쿄 여행 경비: 하루 금액과 5일 합계${EN} →`,
  },
  city: {
    label: "도시별",
    h2: "도쿄, 교토, 오사카, 홋카이도에서 하루 예산이 달라질까?",
    intro: (
      <>
        하루 몇백 엔 차이입니다. 도시별로 차이가 나는 항목은 숙박세와 1일권 가격입니다. 교토는 모든 숙박에 세금을 매기고, 오사카는 ¥5,000 미만 객실이
        면세이며, 삿포로는 2026년 4월부터 ¥20,000 미만 객실에 1박 ¥300이 붙습니다.
      </>
    ),
    headers: ["도시", "숙박세(1인 1박)", "1회 승차", "1일권", "도쿄의 표준형 하루 예산과 비교", "확인처"],
    rows: [
      ["도쿄(위 표의 기준)", "¥10,000 미만 ¥0, ¥15,000 미만 ¥100, ¥15,000 이상 ¥200", "도쿄 메트로 1–6km IC ¥178 / 승차권 ¥180", "도쿄 메트로 24시간권 ¥700, 도쿄 서브웨이 티켓 24 / 48 / 72시간 ¥1,000 / ¥1,500 / ¥2,000", `위 표준형 하루: ${B.allinMidLow}–${B.allinMidHigh}.`, `tax.metro.tokyo.lg.jp ${OWN}, tokyometro.jp ${d(ISO.tokyoMetro)}`],
      ["교토", "모든 숙박에 부과: ¥6,000 미만 ¥200, ¥20,000 미만 ¥400, ¥50,000 미만 ¥1,000", "시내버스 ¥230(균일 요금), 지하철 ¥220–¥360", "지하철·버스 1일권 ¥1,100, 지하철 전용 ¥800", "¥10,000–¥15,000 객실은 1박 ¥300 추가(도쿄 ¥100에 비해 세금 ¥400). 도쿄는 비과세인 ¥10,000 미만 객실도 ¥200–¥400 추가. 1일권은 도쿄보다 비쌉니다.", `city.kyoto.lg.jp ${OWN}(세금), ${d(ISO.kyotoKotsu)}(운임)`],
      ["오사카", "¥5,000 미만 ¥0, ¥15,000 미만 ¥200, ¥20,000 미만 ¥400, ¥20,000 이상 ¥500", "3–7km ¥240(예: 우메다–난바)", "엔조이 에코 카드 평일 ¥820, 주말 ¥620", "¥10,000–¥15,000 객실은 1박 ¥100 추가(도쿄 ¥100에 비해 세금 ¥200). 평일 1일권은 도쿄와 비슷하고 주말권은 더 저렴합니다.", `pref.osaka.lg.jp ${OWN}, subway.osakametro.co.jp ${d(ISO.osakaMetro)}`],
      ["삿포로(겨울 홋카이도)", "¥20,000 미만 ¥300, ¥50,000 미만 ¥400, ¥50,000 이상 ¥1,000(2026년 4월 1일부터 삿포로시와 홋카이도가 부과하는 숙박세의 합계)", "지하철 1구간 ¥210", "평일 1일권 ¥830, 주말 도니치카 킷푸 ¥520", "도쿄 ¥100 구간보다 1박 세금 ¥200 추가, 신치토세–삿포로 편도 ¥1,230 추가. 스키 시즌에는 공항 열차 일반 차량이 스키 가방으로 붐비며, 지정석 u시트는 ¥1,000 추가입니다.", `city.sapporo.jp ${d(ISO.sapporoTax)}(세금), ${d(ISO.sapporoSubway)}(지하철), jrhokkaido.co.jp ${d(ISO.jrHokkaido)}`],
    ],
    note: (
      <>
        마지막 확인: {d(ISO.lastChecked)}(삿포로·홋카이도 숙박세, 도쿄 메트로). 공식 페이지:{" "}
        <a href={SAPPORO_TAX_URL} target="_blank" rel="noopener noreferrer">city.sapporo.jp</a>,{" "}
        <a href={KYOTO_KOTSU_URL} target="_blank" rel="noopener noreferrer">Kyoto City Bus &amp; Subway</a>,{" "}
        <a href={OSAKA_METRO_URL} target="_blank" rel="noopener noreferrer">Osaka Metro</a>,{" "}
        <a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">Tokyo Metro</a>. 교토의 상위 구간(¥4,000, ¥10,000)은 아래
        숙박 표에 있습니다. 겨울철 홋카이도를 여행할 때 대중교통으로 이동하기 어려운 날에는{" "}
        <Link href="/ko/guides/attractions/hokkaido-winter-tours" style={L}>홋카이도 겨울 투어 가이드</Link>를, 1일권이 언제 더 저렴한지는{" "}
        <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={L}>교토 지하철·버스 1일권{EN}</Link>과{" "}
        <Link href="/ko/guides/transport/osaka-metro-pass" style={L}>오사카 메트로 패스</Link> 가이드를 보세요.
      </>
    ),
  },
  transport: {
    label: "하루 교통비",
    h2: "일본 여행 교통비는 하루에 얼마로 잡아야 할까?",
    intro: (
      <>
        시내를 관광하는 날에는 교통비로 ¥356–¥1,100이 듭니다. 개별 승차권으로 2~3회 이용하거나 1일권을 구매하는 비용입니다. 신칸센을 타는 날은 노조미 지정석 기준 ¥13,970(도쿄–교토)에서
        ¥19,560(도쿄–히로시마)이 더해집니다. 그래서 장거리 열차는 하루 예산이 아니라 별도 항목으로 잡아야 합니다. 도쿄에서 오사카까지 가장
        저렴한 방법은{" "}
        <Link href="/ko/guides/transport/tokyo-to-osaka-night-bus">도쿄–오사카 야간버스</Link>로, 야간버스 좌석 요금은 약 ¥3,000부터입니다(WILLER
        TRAVEL, 서일본 JR 버스, {d(ISO.nightBus)} 확인).
      </>
    ),
    headers: ["승차권", "성인 운임", "확인처"],
    rows: [
      ["답: 지하철과 버스로 다니는 시내 관광일", "¥356–¥1,100: 개별 승차권으로 2~3회 이용하거나 1일권을 구매하는 비용. 신칸센을 타는 날은 ¥13,970–¥19,560 추가.", "아래 항목을 합산한 금액"],
      ["도쿄 메트로 최단 구간(1–6km)", "IC 카드 ¥178, 승차권 ¥180(어린이 ¥89 / ¥90)", `tokyometro.jp, ${d(ISO.tokyoMetro)}`],
      ["도쿄: 24시간권", "도쿄 메트로 24시간권 ¥700, 도쿄 서브웨이 티켓 ¥1,000(메트로 + 도에이, 여행자용)", `tokyometro.jp, ${OWN}`],
      ["오사카 메트로 우메다–난바(3–7km)", "¥240", `subway.osakametro.co.jp, ${d(ISO.osakaMetro)}`],
      ["오사카: 엔조이 에코 카드(1일권)", "평일 ¥820, 주말·공휴일 ¥620", `subway.osakametro.co.jp, ${d(ISO.osakaMetro)}`],
      ["교토: 시내버스 / 지하철", "버스 균일 ¥230, 지하철 거리별 ¥220–¥360", `city.kyoto.lg.jp/kotsu, ${d(ISO.kyotoKotsu)}`],
      ["교토: 지하철·버스 1일권", "¥1,100(지하철 전용 ¥800)", `city.kyoto.lg.jp/kotsu, ${d(ISO.kyotoKotsu)}`],
      ["삿포로 지하철: 1회 / 1일권", "1구간 ¥210, 평일 1일권 ¥830, 도니치카 ¥520", `city.sapporo.jp, ${d(ISO.sapporoSubway)}`],
      ["신칸센 도쿄–교토, 노조미 지정석", "¥13,970(자유석 ¥13,320)", `smart-ex.jp의 스마트EX 요금표, ${d(ISO.smartex)}`],
      ["신칸센 도쿄–신오사카, 노조미 지정석", "역 매표소 구매 시 ¥14,720", `JR 도카이 2026년 10월 16일 발표, ${d(ISO.jrCentral)} 확인`],
      ["신칸센 도쿄–히로시마, 노조미 지정석", "¥19,560", `JR 서일본 스마트EX 페이지, tickets.jr-odekake.net, ${d(ISO.jrWest)}`],
      ["공항 열차 신치토세–삿포로(쾌속 에어포트)", "¥1,230", `jrhokkaido.co.jp, ${d(ISO.jrHokkaido)}`],
      ["JR 패스(JAPAN RAIL PASS) 일반실 7일권", "온라인 구매 ¥50,000, 교환권(Exchange Order) ¥53,000", `japanrailpass.net, ${d(ISO.jrPass)}`],
    ],
    note: (
      <>
        마지막 확인: {d(ISO.lastChecked)}(도쿄 메트로, JR 패스). 공식 페이지:{" "}
        <a href={TOKYO_METRO_URL} target="_blank" rel="noopener noreferrer">tokyometro.jp</a>,{" "}
        <a href={OSAKA_METRO_URL} target="_blank" rel="noopener noreferrer">subway.osakametro.co.jp</a>,{" "}
        <a href={KYOTO_KOTSU_URL} target="_blank" rel="noopener noreferrer">city.kyoto.lg.jp/kotsu</a>,{" "}
        <a href={SMARTEX_URL} target="_blank" rel="noopener noreferrer">smart-ex.jp</a>,{" "}
        <a href={JR_CENTRAL_URL} target="_blank" rel="noopener noreferrer">JR Central</a>,{" "}
        <a href={JRPASS_URL} target="_blank" rel="noopener noreferrer">japanrailpass.net</a>. 노조미 운임은 2026년 10월 16일 JR 도카이·JR
        서일본 발표에 따라 2027년 7월 1일 이후 구매분부터 오릅니다. 도시별 운임은{" "}
        <Link href="/guides/transport" hrefLang="en" style={L}>일본 교통 가이드{EN}</Link>에, 신칸센 운임표 전체는{" "}
        <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={L}>신칸센 가이드{EN}</Link>에 있습니다.
      </>
    ),
  },
  trip: {
    label: "여행 전체 비용",
    h2: "일본 여행 총경비는 얼마일까?",
    intro: (
      <>
        다음 표의 공개 가격 기준으로 표준형 3박은 숙박 제외 {B.mid3}, 7박은 {B.mid7}입니다. 숙박비는 도쿄 숙박세의 세 가지 부과 구간 중 예약하려는 숙소에 해당하는
        금액을 별도로 더합니다. 일본 여행 예산에서 미리 정확한 금액을 말할 수 없는 부분은 숙박비뿐입니다.
      </>
    ),
    headers: ["여행 기간", "절약형", "표준형", "여유형", "숙박비(도쿄 숙박세 구간별 추가)"],
    rows: B.trips.map((t) => [
      `${t.n}일 / ${t.n}박`,
      t.save,
      t.mid,
      t.treat,
      `비과세 구간: ${t.free} 미만 · ¥100 구간: ${t.midBand} · ¥200 구간: ${t.top}부터`,
    ]),
    note: (
      <>
        1인 기준, 하루에 1박으로 계산했으며 국제선 항공권과 장거리 열차는 제외했습니다. 세 가지 여행 유형별 금액은 아래 항목별 표를 합산한 것이며, 숙박비 열은
        도쿄 숙박세 구간별 최저 금액에 세금을 더한 값입니다. 계산에 사용한 모든 금액은 {OWN}에 확인한 공개 가격이거나 날짜가 적힌 자체 가격
        기록이며, 출처는 각 표에 있습니다. 위 표의 10일 여행 예산을 실제 일정에 적용해 도쿄, 교토, 오사카 9박과 장거리 열차 운임까지 계산한 것은{" "}
        <Link href="/guides/attractions/japan-10-day-itinerary" hrefLang="en">일본 10일 여행 일정{EN}</Link>에 있습니다.
      </>
    ),
  },
  perCategory: {
    label: "항목별 하루 예산",
    h2: "일본 여행 하루 예산은 항목별로 얼마일까?",
    intro: (
      <>
        숙박 제외 절약형 {B.daySave}, 표준형 {B.dayMid}입니다. 각 항목에 세부 비용을 표시했으므로 어느 항목이든 본인 계획에 맞게 바꿀 수
        있습니다.
      </>
    ),
    headers: ["", "절약형", "표준형", "여유형"],
    rows: [
      [
        "식비, 세 끼",
        `sej.co.jp, hidakaya.hiday.co.jp, yoshinoya.com, stores.kourakuen.co.jp, kurasushi.co.jp, imperialhotel.co.jp, 모두 ${OWN} 확인`,
        `${B.foodSave}: 주먹밥 2개(개당 ¥145.80–¥196.56), 히다카야 중화소바 ¥420, 요시노야 규동 ¥498`,
        `${B.foodMid}: 주먹밥 ¥393, 고라쿠엔 중화소바 ¥490, 쿠라스시 8접시(접시당 ¥110–¥145)`,
        `${B.foodTreat}: 같은 아침 식사와 임페리얼 호텔 도쿄의 나다만 코스 요리 1회(점심 ¥9,000, 저녁 ¥28,000)`,
      ],
      [
        "시내 교통(도쿄)",
        `tokyometro.jp, ${OWN} 확인`,
        `${B.transportSave}: IC 최저 운임 ¥178로 2~3회 승차`,
        `${B.transportMid}: ¥2,000인 도쿄 서브웨이 티켓 72시간권의 하루 평균 비용 또는 ¥700 도쿄 메트로 24시간권`,
        `${B.transportTreat}: 도쿄 콤비네이션 티켓(23구 안의 JR, 버스, 노면전차 포함)`,
      ],
      [
        "유료 관광지 1곳",
        `입장권 가격표의 운영사 공식 사이트: metro.tokyo.lg.jp ${d(ISO.tocho)}, tokyotower.co.jp ${d(ISO.tokyoTower)}, Shibuya Sky ${d(ISO.shibuyaSky)}, teamLab Planets ${d(ISO.teamlabPlanets)}`,
        "¥0: 도쿄도청 전망실은 무료이고 입장권도 필요 없습니다",
        `${B.sightMid}: 도쿄 타워 메인 데크 ¥1,500 또는 15:00 이전 입장 시부야 스카이 온라인 예매 시 ${B.sightMidHigh}`,
        `${B.sightTreat}: 팀랩 플래닛 도쿄, 날짜별 ¥3,800부터`,
      ],
      [
        "모바일 데이터",
        `매일 확인하는 eSIM 가격, 최종 확인일: ${d(ISO.esim)}`,
        `하루 ${B.esimDay}: 7일 eSIM ${ESIM_WEEK}, 출국 전에 자국 통화로 구매`,
        `하루 ${B.esimDay}: 같은 요금제. 유형에 따라 달라지지 않는 유일한 항목입니다`,
        `하루 ${B.esimDay}. 도착 후 공항 카운터에서 사면 그 카운터 가격이 듭니다`,
      ],
      [
        "숙박비, 1박",
        `tax.metro.tokyo.lg.jp, ${OWN} 확인. 실제 객실 요금은 실시간 검색으로 확인해야 하므로 별도로 기재하지 않았습니다`,
        `${B.tokyoFreeBand} 미만: 도쿄의 숙박세 비과세 구간`,
        "¥10,000–¥15,000: 이 구간은 도쿄 숙박세 1박 ¥100",
        "¥15,000 이상: 도쿄 숙박세 1박 ¥200",
      ],
      ["하루 합계, 숙박 제외", "위 행의 합계(숙박비 제외)", B.daySave, B.dayMid, B.dayTreat],
      [
        "하루 합계, 구간별 숙박비 포함",
        "위 행에 도쿄 숙박세 구간별 최저 객실 요금(세금 포함)을 더한 값",
        `약 ${B.allinSave} 이하`,
        `약 ${B.allinMidLow}–${B.allinMidHigh}`,
        `약 ${B.allinTreat}부터`,
      ],
    ],
    totalRows: [5, 6],
    esimRow: 3,
    esimCta: "클룩 eSIM 가격 보기 →",
    notes: [
      <>
        장거리 열차는 일부러 이 표에서 뺐습니다. {B.tokyoKyoto}인 도쿄–교토 구간은 매일 드는 비용이 아니라 한 번 드는 비용이며, 이를
        하루 예산에 나누어 반영하면 실제 여행 경비를 과대 또는 과소 계산하게 됩니다. 아래 패스 계산을 보세요. 표의 링크는 클룩의 일본 eSIM 상품 페이지로
        연결됩니다. 클룩 가격은 날짜에 따라 달라지므로 이 페이지에는 클룩 가격을 싣지 않았습니다.
      </>,
      <>
        여행자 보험도 하루 금액에서 뺀 일회성 비용입니다. 가입이 필수인지, 무엇을 보장해야 하는지는{" "}
        <Link href="/ko/guides/money/japan-travel-insurance">일본 여행자 보험 꼭 필요할까</Link>에, 여행 기간과 나이별 보험료와 고르는 법은{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan">일본 여행자 보험 추천</Link>에 있습니다. 예산 항목으로는{" "}
        <Link href="/ko/guides/money/japan-travel-insurance">일본 여행자 보험</Link> SafetyWing Essential 2주가 10~39세 기준 US$31.36(
        {d(ISO.insurance)} 견적)이었습니다.
      </>,
    ],
  },
  things: {
    label: "물가 한눈에 보기",
    h2: "일본 물가는 어느 정도일까?",
    intro: (
      <>
        요약하면 지하철 1회 ¥178, 중화소바 ¥420, 규동 ¥498, 편의점 주먹밥 ¥145.80부터, 전망대 ¥1,500–{B.sightMidHigh}, 교토까지 신칸센{" "}
        {B.tokyoKyoto}입니다. 아래 표에는 항목별로 가격을 확인한 사이트와 날짜를 표시했습니다.
      </>
    ),
    headers: ["항목", "가격", "확인처"],
    rows: [
      ["도쿄 지하철 최단 구간(1–6km)", `승차권 ¥180, IC 카드 ${B.metroIc}(어린이 ¥90 / ¥89)`, `tokyometro.jp, ${OWN}`],
      ["도쿄 메트로 24시간권", B.metro24h, `tokyometro.jp, ${OWN}`],
      ["도쿄 메트로 + 도에이 지하철 1일 승차권", `${B.metroToei1Day}(어린이 ¥550)`, `tokyometro.jp, ${OWN}`],
      ["도쿄 서브웨이 티켓 24 / 48 / 72시간(여행자용)", `${B.subway}, 어린이 요금은 성인 요금의 절반`, `tokyometro.jp, ${OWN}`],
      ["도쿄 콤비네이션 티켓(메트로, 도에이, JR, 버스, 노면전차)", `${B.tokyoCombination}(어린이 ¥860)`, `tokyometro.jp, ${OWN}`],
      ["편의점 주먹밥(세븐일레븐)", "속재료별 세금 포함 ¥145.80–¥378", `sej.co.jp, ${OWN}`],
      ["체인점 라멘: 히다카야 중화소바", `세금 포함 ${B.hidakaya}`, `hidakaya.hiday.co.jp, ${OWN}`],
      ["체인점 라멘: 고라쿠엔 중화소바", `세금 포함 ${B.kourakuen}`, `stores.kourakuen.co.jp, ${OWN}`],
      ["요시노야 규동(보통 사이즈)", `매장 식사 ${B.gyudonIn}, 포장 ${B.gyudonOut}, 세금 포함`, `yoshinoya.com, ${OWN}`],
      ["회전초밥, 쿠라스시", "매장 등급에 따라 접시당 ¥110, ¥115, ¥125, ¥145부터", `kurasushi.co.jp, ${OWN}`],
      ["호텔 레스토랑 코스(임페리얼 호텔 도쿄의 나다만)", `점심 ${B.nadamanLunch}, 저녁 ${B.nadamanDinner}부터, 서비스료와 세금 포함`, `imperialhotel.co.jp, ${OWN}`],
      [`${tocho.name} 전망실`, "무료, 입장권도 필요 없음", `${tocho.localSource}, ${d(ISO.tocho)}`],
      [`${tokyoTower.name}, ${tokyoTower.ticket}`, `${tokyoTower.adult}(어린이 ${tokyoTower.child})`, `${tokyoTower.localSource}, ${d(ISO.tokyoTower)}`],
      [`${skytree.name} 덴보 데크(350m)`, skytree.adult, `${skytree.localSource}, ${d(ISO.tokyoSkytree)}`],
      [shibuya.name, `온라인 ${shibuya.adult}, 현장 ${shibuya.atDoor}`, `${shibuya.localSource}, ${d(ISO.shibuyaSky)}`],
      [planets.name, `${planets.adult}(어린이 ${planets.child})`, `${planets.localSource}, ${d(ISO.teamlabPlanets)}`],
      [`${todaiji.name} ${todaiji.ticket}`, `${todaiji.adult}(어린이 ${todaiji.child})`, `${todaiji.localSource}, ${d(ISO.todaiji)}`],
      ["신칸센 도쿄 → 교토, 일반실 지정석", "노조미 ¥13,970, 히카리·고다마 ¥13,650, 자유석 ¥13,320", `smart-ex.jp의 스마트EX 요금표, ${d(ISO.smartex)}`],
      ["나리타 익스프레스, 나리타 공항 → 도쿄", `${B.naritaTokyo}(반올림한 참고 요금)`, `data/jr-fares.json, ${FARE_AS_OF} 기준`],
      ["도쿄 숙박세(1인 1박)", "¥10,000 미만 ¥0, ¥10,000 이상 ¥15,000 미만 ¥100, ¥15,000 이상 ¥200", `tax.metro.tokyo.lg.jp, ${OWN}`],
    ],
    note: (
      <>
        체인점 가격은 각 회사가 공개하는 전국 메뉴 가격이며 바뀔 수 있습니다. 두 철도 운임은 자체 데이터의 반올림한 참고 요금입니다. JR
        동일본과 JR 도카이 모두 장거리 운임표를 고정 형태로 공개하지 않고, JR 동일본은 2026년 3월 14일에 운임을 개정했기 때문입니다.
        입장료 전체 목록은{" "}
        <Link href="/ko/guides/attractions/japan-attraction-ticket-prices" style={L}>일본 관광지 입장료</Link> 표에서 도시별로 볼 수
        있으며,{" "}
        <Link href="/ko/guides/attractions/japan-attraction-ticket-prices#tokyo-ticket-prices" style={L}>도쿄</Link>,{" "}
        <Link href="/ko/guides/attractions/japan-attraction-ticket-prices#osaka-ticket-prices" style={L}>오사카</Link>,{" "}
        <Link href="/ko/guides/attractions/japan-attraction-ticket-prices#kyoto-ticket-prices" style={L}>교토</Link>별로 당일 판매 여부도
        정리했습니다.
      </>
    ),
  },
  stay: {
    label: "숙박",
    h2: "숙박비: 추정치 대신 숙박세 부과 구간을 기준으로 예산 세우기",
    intro: (
      <>
        객실은 일본 여행 예산에서 가장 큰 항목이며, 다른 가이드는 대개 이 금액을 추정해서 적습니다. 이 페이지는 추정하지 않습니다. 도쿄
        객실 요금은 실시간 검색 결과이고 날짜, 지역, 주에 따라 달라집니다. 달라지지 않는 것은 세 지자체가 정한 숙박세 구간입니다. 이
        구간은 여행자가 실제로 내는 요금을 기준으로 정해져 있으므로, 추정한 평균값보다 계획에 더 쓸모가 있습니다.
      </>
    ),
    headers: ["도시", "비과세", "과세 구간", "확인처"],
    rows: [
      ["도쿄", "¥10,000 미만", "¥10,000 이상 ¥15,000 미만 ¥100, ¥15,000 이상 ¥200. 2027년 4월 1일부터 객실 요금의 3%를 부과하는 정률제로 바뀌며, ¥13,000 미만은 비과세이고 민박도 과세 대상이 됩니다.", `tax.metro.tokyo.lg.jp, ${OWN}`],
      ["교토시", "없음(모든 숙박에 과세)", "¥6,000 미만 ¥200, ¥20,000 미만 ¥400, ¥50,000 미만 ¥1,000, ¥100,000 미만 ¥4,000, 그 이상 ¥10,000. 2026년 3월 1일 시행, 식사와 소비세를 뺀 객실 요금 기준.", `city.kyoto.lg.jp, ${OWN}`],
      ["오사카부", "¥5,000 미만", "¥15,000 미만 ¥200, ¥20,000 미만 ¥400, ¥20,000 이상 ¥500. 2026년 9월 1일 시행이며, 이전 면세 기준은 ¥7,000이었습니다.", `pref.osaka.lg.jp, ${OWN}`],
    ],
    after: (
      <>
        여행 예산을 세울 때 이 표를 참고하세요. 도쿄에서는 1박 ¥10,000 미만의 숙소를 선택하면 숙박세가 부과되지 않고 7박이 ¥70,000 미만입니다. 교토는
        모든 숙박에 숙박세가 부과되므로 어느 요금 구간의 숙소를 선택할지만 정하면 되며, ¥400에서 ¥1,000으로 오르는 기준은 ¥20,000입니다. 오사카의 면세 기준은
        ¥5,000으로 낮아서 여행객이 이용하는 대부분의 숙소에 ¥200 이상의 숙박세가 부과됩니다. 도시별로 비교할 만한 지역은{" "}
        <Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en" style={L}>도쿄 숙소 지역 가이드{EN}</Link>를 보세요.
      </>
    ),
  },
  passes: {
    label: "교통",
    h2: "교통비: 교통 패스로 얼마나 절약할 수 있을까?",
    intro: (
      <>
        일본의 시내 교통은 저렴하고 장거리 교통은 비쌉니다. 그래서 예산에서 서로 다른 항목으로 잡아야 합니다. 도쿄 지하철은 1–6km에
        승차권 ¥180, IC 카드 ¥178부터이고, 교토까지 신칸센은 약 {B.tokyoKyoto}입니다. 따져 볼 것은 언제 패스가 1회 운임보다 저렴한지이며,
        실제 이용 요금을 비교하면 정확히 계산할 수 있습니다.
      </>
    ),
    headers: ["패스", "가격", "패스 없이 같은 이동", "패스가 더 저렴해지는 시점"],
    rows: [
      ["도쿄 서브웨이 티켓 72시간", B.subway72, `IC 최저 운임 1회 ${B.metroIc}, ¥2,000은 11회 이용 요금을 조금 넘는 금액`, "12번째 승차부터 패스가 더 저렴합니다. 해외에서 발급받은 비접촉식 결제 카드로는 도쿄 메트로와 도에이 지하철 개찰구를 통과할 수 없습니다. 도쿄 메트로와 도에이에 적용되며 JR(야마노테선)에는 사용할 수 없습니다."],
      ["도쿄 메트로 24시간권", B.metro24h, `1회 ${B.metroIc}, ¥700은 3회 이용 요금을 조금 넘는 금액`, "4번째 승차부터 더 저렴하지만 도쿄 메트로에만 사용할 수 있습니다. 중간에 도에이 노선을 타면 따로 내야 합니다."],
      ["도쿄 메트로 + 도에이 1일 승차권", B.metroToei1Day, `1회 ${B.metroIc}, ¥1,100은 6회 이용 요금을 조금 넘는 금액`, "7번째 승차부터 더 저렴하고, 어느 회사 노선인지 신경 쓸 필요가 없습니다."],
      ["도쿄 콤비네이션 티켓", B.tokyoCombination, "두 지하철 회사, 23구 안의 JR, 도에이 버스, 도덴 아라카와선을 각각 따로 사는 경우", "네 가지 중 유일하게 JR이 포함되어 야마노테선에도 사용할 수 있습니다."],
      [osakaPass.name, `1일권 ${osakaPass.adult}, 2일권 ¥5,000`, "오사카 메트로와 시내버스 운임, 각 시설 입장료를 따로 내는 경우", osakaPass.bookingNote],
      ["JR 패스(JAPAN RAIL PASS) 일반실 7일권", `온라인 구매 ${B.pass7Online}, 해외 여행사 교환권(Exchange Order) ${B.pass7Agency}`, `도쿄–교토 ${B.tokyoKyoto}, 교토–히로시마 ${B.kyotoHiroshima}, 히로시마–도쿄 ${B.tokyoHiroshima}, 합계 ${B.goldenLoop}`, `도쿄–교토–히로시마–도쿄 일주를 패스 사용 가능 열차로 모두 타도 ${B.goldenLoop}이므로 패스가 ${B.passGap} 더 비쌉니다. 골든 루트가 아니라 이보다 이동이 많은 일정에서 패스 값을 회수합니다.`],
    ],
    note: (
      <>
        도쿄 메트로·도에이 승차권 가격은 tokyometro.jp에서 {OWN}에 확인했습니다. 오사카 주유패스 가격은 {osakaPass.localSource},{" "}
        {d(ISO.osakaPass)} 기준입니다. JR 패스 가격은 japanrailpass.net의 JR 그룹 가격표에서 {PASS}에 확인했고, 신칸센 운임은{" "}
        {FARE_AS_OF} 기준 자체 데이터의 반올림한 참고 요금입니다. 본인 경로는{" "}
        <Link href="/ko/guides/transport/jr-pass-guide" style={L}>JR 패스 가이드</Link>와 계산기로 계산하고, 시내 패스는{" "}
        <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={L}>도쿄 서브웨이 티켓 가이드</Link>에서 자세히 보세요.
      </>
    ),
  },
  food: {
    label: "식비",
    h2: "식비: 일본에서 가장 저렴한 항목",
    intro: (
      <>
        일본 체인점은 전국 가격을 공개하므로, 식비는 일본 여행 예산에서 추정치가 아닌 실제 가격을 기준으로 예산을 세울 수 있는 유일한 항목입니다. 아래
        가격으로 하루 세 끼는 가장 저렴하게 {B.foodSave}, 한 단계 위로 {B.foodMid}입니다. 하루 식비의 상한은 세 끼 모두가 아니라 한 끼에 얼마를 쓰느냐에 따라 정해집니다.
      </>
    ),
    headers: ["가게", "메뉴", "공개 가격", "확인처"],
    rows: [
      ["세븐일레븐", "주먹밥(오니기리, 오무스비), 속재료별", "세금 포함 ¥145.80–¥378", `sej.co.jp, ${OWN}`],
      ["히다카야", "중화소바(기본 라멘)", `세금 포함 ${B.hidakaya}`, `hidakaya.hiday.co.jp, ${OWN}`],
      ["고라쿠엔", "중화소바", `세금 포함 ${B.kourakuen}`, `stores.kourakuen.co.jp, ${OWN}`],
      ["요시노야", "규동 보통 사이즈", `매장 식사 ${B.gyudonIn} / 포장 ${B.gyudonOut}`, `yoshinoya.com, ${OWN}`],
      ["쿠라스시", "회전초밥, 접시당", "매장 등급별 ¥110 / ¥115 / ¥125 / ¥145부터", `kurasushi.co.jp, ${OWN}`],
      ["임페리얼 호텔 도쿄의 나다만", "일식 코스, 서비스료와 세금 포함", `점심 ${B.nadamanLunch}, 저녁 ${B.nadamanDinner}부터`, `imperialhotel.co.jp, ${OWN}`],
    ],
    after: (
      <>
        &ldquo;일본은 식비가 비싼가&rdquo;에 대한 실제 답은 이 표의 구성에 있습니다. 가장 저렴한 라멘과 가장 비싼 라멘의 차이는 약 ¥70입니다.
        체인점 저녁과 호텔 코스 한 번의 차이는 ¥28,000 가까이 됩니다. 일본에서는 잘 먹는 데 돈이 많이 들지 않고, 격식 있는 식사에 돈이
        듭니다. 그러니 여행 중 격식 있는 식사는 한두 번만 예산에 넣고 나머지 식사는 공개된 메뉴 가격을 기준으로 예산을 세우세요.
      </>
    ),
  },
  sights: {
    label: "관광",
    h2: "관광비: 현장 구매 시 드는 추가 비용",
    intro: (
      <>
        유료 관광지는 생각보다 작은 항목입니다. 도쿄에서 가장 가성비 좋은 전망대는 무료이고, 유료 전망대는 ¥1,500–¥3,800입니다. 추가 비용이
        드는 것은 입장권을 미리 예매하지 않고 현장에서 구매하는 경우입니다. 아래 다섯 곳 중 세 곳은 미리 예매하면 더 저렴하거나 예매해야만 입장할 수 있습니다.
      </>
    ),
    headers: ["시설", "성인", "현장 구매", "예매", "확인처"],
    samePrice: "같은 가격",
    booking: { Required: "사전 예매 필수", Advised: "예매 권장", "Not needed": "필요 없음" },
    after: (
      <>
        무료 선택지는 다시 한번 강조할 만합니다. 신주쿠에 있는 도쿄도청 45층 전망실은 {tocho.adult}이고 입장권도 필요 없으며 높이는 202m입니다.
        여행 중 유료 전망대가 한 곳이면 충분하다면 예산에서 최대 {B.sightMidHigh}을 아낄 수 있습니다. 어느 전망대를 고를지는{" "}
        <Link href="/ko/guides/attractions/tokyo-observation-decks" style={L}>도쿄 전망대 가이드</Link>를 보세요.
      </>
    ),
  },
  data: {
    label: "모바일 데이터",
    h2: "모바일 데이터: 미리 사면 가장 저렴한 항목",
    para: (
      <>
        매일 다시 확인하는 가격 기준으로 1주일간 쓸 5GB 데이터 요금은 {ESIM_WEEK}, 하루 약 {B.esimDay}로 이 예산에서 가장 작은 항목입니다. 그런데
        필요 이상으로 많은 비용을 지불하기 쉬운 항목이기도 합니다. 미리 사지 않으면 긴 비행 후 공항 도착층의 판매 카운터에서 같은 상품을 엔화 가격으로 사야 하기
        때문입니다. 요금제는{" "}
        <Link href="/ko/guides/esim/best-esim-japan" style={L}>일본 eSIM 추천 가이드</Link>나{" "}
        <Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={L}>가장 저렴한 일본 eSIM{EN}</Link>에서 비교하세요. 가격 최종
        확인일: {d(ISO.esim)}.
      </>
    ),
    bookingLead: "예산을 정했다면 도착 전에 모바일 데이터를 준비하세요.",
  },
  week: {
    label: "1주일",
    h2: "일본 여행 1주일 비용은 얼마일까?",
    paras: [
      <>
        표준형 기준 도쿄 7박 총경비는 약 <strong>{B.weekMidLow}–{B.weekMidHigh}</strong>이고, 도쿄에서 숙박세가 부과되지 않는 요금대의 숙소에 묵고 체인점에서
        먹으면 약 <strong>{B.weekSave}</strong> 이하입니다. 두 금액 모두 국제선 항공권과 장거리 열차는 제외했습니다.
      </>,
      <>
        열차는 실제로 탈 구간만 더하세요. 도쿄–교토–오사카 1주일이라면 {B.tokyoKyoto} 신칸센 구간 하나와 귀국 또는 공항까지 가는 구간
        하나이며, JR 패스 7일권 {B.pass7Online}보다 훨씬 적습니다. 패스는 이보다 이동 구간이 많은 일주일 여행에 적합합니다. 그런 일정을 짠다면{" "}
        <Link href="/guides/attractions/tokyo-5-day-itinerary" hrefLang="en" style={L}>도쿄 5일 일정{EN}</Link>과{" "}
        <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" hrefLang="en" style={L}>도쿄–교토–오사카 7일 일정{EN}</Link>에
        날짜별로 필요한 예약을 정리했습니다. 여행 예산 계산에 필요한 나머지 정보는 해당 일정에서 확인할 수 있습니다.
      </>,
    ],
  },
  expensive: {
    label: "평판과 실제 가격",
    h2: "2026년 일본 여행은 비쌀까?",
    paras: [
      <>
        숙박과 장거리 열차를 빼면 비싸지 않습니다. 이 페이지의 공개 가격이 근거입니다. 지하철 1회 ¥178, 체인점 라멘 ¥420, 규동 ¥498입니다.
        도쿄에서 손꼽히게 높은 전망대 한 곳은 무료이고 입장권도 발행하지 않습니다. 어디에서도 팁을 줄 필요가 없습니다.
      </>,
      <>
        비싼 곳에서는 금액이 빠르게 커집니다. 격식 있는 호텔 저녁 코스는 ¥28,000, 7일 철도 패스는 {B.pass7Online}이고, 도쿄 중심부 객실은
        숙박세 최상위 구간에서 세금 ¥200 별도로 1박 ¥15,000부터입니다. 그래서 이 페이지에서는 고가의 여행 유형일수록 예산 차이가 크게 벌어집니다. 여행 유형별
        예산 차이는 대부분 숙박비와 식사 한 끼의 가격에서 생깁니다.
      </>,
      <>
        추정이 아닌 수치도 있습니다. 일본 관광청의 일본 방문 외국인 소비 동향 조사에서 2026년 7~9월 1인당 여행 지출은 ¥234,000으로 전년 같은
        분기보다 6.1% 늘었고, 총액은 2조 2,076억 엔이었습니다. 기간과 관계없이 여행 전체의 금액이며 항공권은 제외됩니다.
        위 10일 행의 표준형과 여유형 사이에 있습니다. mlit.go.jp에서 {OWN}에 확인했습니다.
      </>,
    ],
  },
  yen: {
    label: "현금",
    h2: "일본 여행 엔화는 얼마나 가져가야 할까?",
    paras: [
      <>
        생각보다 적은 현금이 필요하며, 인출 횟수도 줄이면 됩니다. 이 페이지의 비용은 깔끔하게 나뉩니다. 교통 패스, 입장권, 모바일 데이터,
        호텔은 모두 출국 전에 자국 통화로 온라인 결제할 수 있습니다. 현금이 필요한 곳은 체인점, 작은 식당, 사찰, 자판기입니다. 즉 식비{" "}
        {B.foodSaveLowToMidHigh}에 여유분을 더한 금액입니다. 여행 유형별 하루 현금과 3일, 7일, 14일 합계는{" "}
        <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={L}>일본 여행 엔화 얼마나 가져갈까</Link>에 있습니다.
      </>,
      <>
        인출 횟수를 줄이고 한 번에 필요한 금액을 인출하는 것이 좋은 이유는 일본 ATM 수수료가 건당 부과되기 때문입니다. 유초은행은 1회 세금 포함 ¥220을
        공개하고, 세븐은행은 금액을 공개하지 않습니다. 어디서 어떤 환율로 환전할 수 있는지는{" "}
        <Link href="/ko/guides/money/currency-exchange-japan" style={L}>일본 환전 가이드</Link>에, 해외에서 발급받은 카드를 사용할 수 있는
        ATM과 수수료는{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>일본 ATM 가이드{EN}</Link>에, 아직 카드 결제를 받지 않는 곳은{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>현금과 카드 비교{EN}</Link>에 있습니다.
      </>,
    ],
  },
  save: {
    label: "절약 방법",
    h2: "일본 여행 경비를 아끼는 방법은?",
    intro: (
      <>
        공개된 가격을 근거로 한 절약 방법 여섯 가지입니다. 시간 지정 입장권 온라인 구매, 실제 이동 구간과 JR 패스 비교, 시내 관광일의 패스,
        객실 숙박세 구간 선택, 체인점 식사, 출국 전 모바일 데이터 구매입니다.
      </>
    ),
    tips: [
      {
        title: "입장권은 현장이 아니라 온라인으로 사기",
        desc: `온라인과 현장 구매 가격이 모두 공개된 유일한 절약 방법입니다. 시부야 스카이는 온라인 ${B.shibuyaAdult}, 현장 ${B.shibuyaDoor}입니다. 도쿄 스카이트리 당일 현장 매표소는 1장당 ¥500의 수수료가 붙고, 팀랩 보더리스는 현장 구매 시 성인 1명당 ¥200 더 비쌉니다. 금액은 운영사 공식 사이트 기준이며 확인일은 아래 표에 있습니다.`,
      },
      {
        title: "철도 패스는 사기 전에 실제 이동 구간과 비교하기",
        desc: `JR 패스 일반실 7일권은 온라인 ${B.pass7Online}, 해외 여행사 교환권(Exchange Order) ${B.pass7Agency}으로, 같은 패스인데 ¥3,000 차이가 납니다. 그다음 실제로 이용할 구간의 운임을 합산해 보세요. 도쿄–교토–히로시마–도쿄를 패스 사용 가능 열차로 타면 ${B.goldenLoop}으로 패스보다 적습니다. 패스 가격은 japanrailpass.net에서 ${PASS}에 확인했습니다.`,
      },
      {
        title: "시내 관광일은 1회 운임이 아니라 패스 하나로",
        desc: `IC 최저 운임 ¥178 기준으로 ¥2,000인 도쿄 서브웨이 티켓 72시간권은 12번째 승차부터 더 저렴하며, 사흘 관광에서 11번만 타고 끝나는 경우는 드뭅니다. 오사카는 계산이 다릅니다. ${B.osakaPassAdult}인 주유패스는 승차 횟수가 아니라 포함된 입장료 덕분에 더 저렴해집니다.`,
      },
      {
        title: "숙소를 고를 때 숙박세 부과 구간도 고려하기",
        desc: "도쿄는 1박 ¥10,000 미만에 숙박세가 전혀 없고, ¥10,000–¥15,000은 ¥100, 그 이상은 ¥200입니다. 2027년 4월 1일부터는 3%를 부과하는 정률제로 바뀌고 ¥13,000 미만은 비과세입니다. 오사카는 ¥5,000 미만이 면세이고, 교토는 모든 숙박에 ¥200부터 부과합니다. 2주 여행이라면 도쿄와 교토 구간의 차이는 꽤 큰 금액이 됩니다.",
      },
      {
        title: "가격을 공개하는 가게에서 먹기",
        desc: `일본 체인점은 가격을 온라인에 공개하므로 이 페이지에서 인용할 수 있습니다. 히다카야 중화소바 ¥420, 요시노야 규동 ¥498, 세븐일레븐 주먹밥 ¥145.80부터, 쿠라스시 접시당 ¥110부터입니다. 이 가격으로 세 끼를 먹으면 하루 ${B.foodSave}입니다. 모두 ${OWN}에 확인했습니다.`,
      },
      {
        title: "모바일 데이터는 공항이 아니라 출국 전에 사기",
        desc: `매일 다시 확인하는 가격 기준으로 1주일간 쓸 5GB 데이터 요금은 ${ESIM_WEEK}, 하루 약 ${B.esimDay}이며, 자국 통화로 도착 전에 결제가 끝납니다. 공항 도착층의 판매 카운터에서는 같은 상품을 자체적으로 정한 엔화 요금으로 판매합니다.`,
      },
    ],
  },
  hidden: {
    label: "주의",
    h2: "일본 여행 예산에서 자주 빠지는 비용",
    headers: ["비용", "실제 내용", "확인처"],
    rows: [
      ["도쿄 숙박세", "1인 1박 ¥10,000 미만 없음, ¥10,000 이상 ¥15,000 미만 ¥100, ¥15,000 이상 ¥200. 2027년 4월 1일부터 객실 요금의 3%를 부과하는 정률제로 바뀌며, ¥13,000 미만은 비과세이고 민박도 과세 대상이 됩니다.", `tax.metro.tokyo.lg.jp, ${OWN}`],
      ["교토시 숙박세", "비과세 구간 없이 모든 숙박에 부과: ¥6,000 미만 ¥200, ¥6,000 이상 ¥20,000 미만 ¥400, ¥20,000 이상 ¥50,000 미만 ¥1,000, ¥50,000 이상 ¥100,000 미만 ¥4,000, 그 이상 ¥10,000. 2026년 3월 1일 시행이며, 시는 객실 요금을 식사와 소비세를 뺀 숙박 요금으로 정의합니다.", `city.kyoto.lg.jp, ${OWN}`],
      ["오사카부 숙박세", "1인 1박 ¥5,000 미만 없음, ¥15,000 미만 ¥200, ¥20,000 미만 ¥400, ¥20,000 이상 ¥500. 2026년 9월 1일 시행이며, 이전 면세 기준은 ¥7,000이었습니다.", `pref.osaka.lg.jp, ${OWN}`],
      ["해외 발급 카드의 ATM 자체 수수료", "본인 카드사가 받는 수수료와는 별도입니다. 유초은행은 해외 발급 카드 일부에 1회 세금 포함 ¥220의 ATM 이용 수수료가 붙을 수 있다고 안내하고, 세븐은행은 금액을 공개하지 않고 카드 브랜드에 따라 다르다고만 안내합니다. 그래서 적은 횟수로 많이 인출하는 편이 저렴합니다.", `jp-bank.japanpost.jp, sevenbank.co.jp, ${d(ISO.atm)} 확인`],
      ["온라인이 아니라 현장에서 입장권 구매", "세금은 아니지만 추가로 부담해야 하는 비용입니다. 시부야 스카이는 현장이 ¥300 더 비싸고, 도쿄 스카이트리 당일 현장 매표소는 1장당 ¥500의 수수료가 붙으며, 팀랩 보더리스는 현장 구매 시 성인 1명당 ¥200 더 비쌉니다.", "운영사 공식 사이트, 확인일은 위 예매 표에 있음"],
      ["팁", "일본에는 팁 문화가 없고 식당, 택시, 호텔 어디에서도 기대하지 않습니다. 예산에 넣을 금액이 없다는 점은 일본이 생각보다 저렴한 몇 안 되는 이유 중 하나입니다. 대신 고급 호텔의 서비스료와 이자카야의 자릿세(오토시)가 붙을 수 있습니다.", `JNTO, ${d(ISO.jnto)} 확인`],
    ],
    paras: [
      <>
        팁은 여행 예산에 넣지 않아도 됩니다.{" "}
        <Link href="/guides/money/tipping-in-japan" hrefLang="en" style={L}>일본 팁 가이드{EN}</Link>에서 식당 서비스료, 이자카야 오토시,
        료칸에서 감사의 뜻으로 건네는 사례금(고코로즈케)까지 JNTO 공식 페이지를 바탕으로 상황별로 정리했습니다.
      </>,
      <>
        어떤 예산으로도 감당할 수 없는 비용은 여행자 보험 없이 부담해야 하는 의료비입니다. JNTO는 여행자 보험이 없는 방문객은 전액을 청구받을 수 있다고 안내하며,
        공개한 두 사례는 750만 엔과 1,000만 엔이었습니다. 일본이 보험 가입을 요구하는지, 보험료는 얼마인지는{" "}
        <Link href="/ko/guides/money/japan-travel-insurance" style={L}>일본 여행자 보험 꼭 필요할까</Link> 가이드에 있습니다.
      </>,
    ],
  },
  wise: (
    <>
      Wise 카드로 현금을 인출한다면{" "}
      <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>세븐일레븐 ATM에서 Wise 카드 쓰기{EN}</Link> 가이드에 월 수수료 무료 인출 한도(250
      GBP, EUR 또는 USD)와 세븐은행의 1회 인출 한도 ¥100,000을 정리했습니다.
    </>
  ),
  faqHeading: "일본 여행 경비에 대해 자주 묻는 질문",
  faq,
  related: [
    { href: "/guides/attractions/japan-5-day-itinerary", title: "일본 5일 여행 일정: 도쿄와 교토(영어)" },
    { href: "/guides/attractions/japan-first-time-itinerary", title: "첫 일본 여행 9일 일정(영어)" },
    { href: "/ko/guides/money/how-much-yen-to-bring-japan", title: "일본 여행 엔화 얼마나 가져갈까" },
    { href: "/ko/guides/money/best-travel-insurance-japan", title: "일본 여행자 보험 추천 2026: 가격·보장 비교" },
    { href: "/ko/guides/money/currency-exchange-japan", title: "일본 환전 어디서? 공항 환전소 vs ATM 수수료 2026" },
    { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드" },
    { href: "/guides/attractions/where-to-stay-in-tokyo", title: "도쿄 숙소 지역 비교(영어)" },
    { href: "/guides/attractions/tokyo-5-day-itinerary", title: "도쿄 5일 여행 일정(영어)" },
    { href: "/guides/attractions/japan-10-day-itinerary", title: "일본 10일 여행 일정: 도쿄, 교토, 오사카(영어)" },
    { href: "/guides/attractions/japan-14-day-itinerary", title: "일본 14일 여행 일정(영어)" },
    { href: "/guides/money/cash-vs-card-japan", title: "일본 현금과 카드, 어디서 무엇을 쓸까(영어)" },
    { href: "/ko/guides/money/best-travel-card-japan", title: "일본 여행 카드 추천" },
    { href: "/guides/money/atms-in-japan", title: "일본 ATM: 해외 발급 카드와 수수료(영어)" },
    { href: "/ko/guides/money/japan-ski-travel-insurance", title: "일본 스키 여행자보험 추천" },
    { href: "/guides/money", title: "일본 화폐·결제 가이드 전체(영어)" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoJapanTravelBudgetPage({ updated }: { updated: PageUpdated }) {
  return (
    <JapanTravelBudgetIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      blocks={{
        top: (
          <KlookTripPrep
            label="도착 전 결제"
            heading="일본에 도착하기 전에 결제할 수 있는 것"
            intro="객실(클룩 호텔), 지하철 패스와 공항 이동(교통 패스), 모바일 데이터(클룩 eSIM)는 모두 출국 전에 자국 통화로 결제할 수 있습니다. 클룩 가격은 날짜에 따라 달라지므로 각 상품 페이지에서 여행 날짜의 가격을 확인하세요."
            headingLevel={3}
            items={topPrepItems(LOCALE, [
              {
                label: "도쿄역·마루노우치 주변 호텔",
                ctaLabel: "클룩에서 호텔 가격 보기 →",
                why: "객실은 예산에서 유일하게 날짜에 따라 달라지는 항목이므로, 먼저 여행 날짜를 기준으로 숙박 요금을 확인하세요. 도쿄역 근처라면 야마노테선과 신칸센을 바로 탈 수 있습니다.",
              },
              {
                label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
                ctaLabel: "서브웨이 티켓 보기 →",
                why: "IC 카드 1회 이용 요금이 ¥178이고 72시간권은 ¥2,000이므로 12번째 승차부터 패스가 더 저렴합니다. 해외에서 발급받은 비접촉식 결제 카드로는 도쿄 메트로와 도에이 지하철 개찰구를 통과할 수 없습니다.",
              },
              {
                label: "나리타 익스프레스(N'EX) 왕복 승차권",
                ctaLabel: "N'EX 왕복 보기 →",
                why: "나리타 공항에 도착하는 경우 공항 철도 요금은 정해져 있으므로, 공항에 도착한 뒤 자동발매기에서 결제할 필요 없이 출국 전에 결제할 수 있습니다.",
              },
              {
                label: "하네다 공항 리무진 버스",
                ctaLabel: "하네다 버스 보기 →",
                why: "하네다 도착이라면 도쿄역이나 신주쿠까지 가는 리무진 버스는 운임이 정해져 있고 호텔이 있는 지역까지 이동할 수 있습니다.",
              },
              {
                label: "클룩 일본 eSIM",
                ctaLabel: "클룩 eSIM 옵션 보기 →",
                why: "예산에서 가장 작은 항목이지만 필요 이상으로 많은 비용을 지불하기 쉬운 항목입니다. 공항 도착층의 판매 카운터에서는 자체적으로 정한 엔화 요금으로 데이터 상품을 판매합니다.",
              },
            ])}
          />
        ),
        stay: (
          <KlookStayAreas
            heading="교통비를 절약할 수 있는 숙소 위치"
            intro="숙박 위치는 객실 요금만큼 교통비에도 영향을 줍니다. 역 주변의 숙소를 잘 선택하면 도보로 이동해 하루 교통비를 절약할 수 있고, 잘못 선택하면 아침마다 대중교통을 두 번 더 이용해야 합니다. 아래는 절약 여행에서 위치의 효과가 큰 지역입니다. 가격은 여행 날짜에 클룩 검색에 나오는 금액이므로 이 페이지에는 싣지 않았습니다."
            areas={stayAreaItems(LOCALE, [
              {
                area: "도쿄역·마루노우치",
                why: "객실 요금보다 교통비를 가장 적게 쓰는 숙박 지역입니다. 야마노테선과 도카이도·도호쿠 신칸센이 모두 이곳에서 출발하므로, 당일치기 여행을 시내 이동 없이 바로 시작할 수 있습니다.",
              },
              {
                area: "도쿄 우에노·아사쿠사",
                why: "야마노테선 이용이 편리하면서도 객실 요금이 대체로 가장 저렴한 지역입니다. 우에노는 야마노테선 역이고, 긴자선이 아사쿠사까지 가며, 나리타에서 오는 게이세이 스카이라이너가 어느 곳보다 빨리 도착합니다.",
              },
              {
                area: "교토역",
                why: "교토는 비과세 구간 없이 모든 숙박에 세금을 매기므로, 숙박비를 쓸 때는 교통이 편리한 위치를 우선해야 합니다. 관광용 100번, 101번 버스가 역 앞 광장에서 출발하고, 공항 특급 하루카도 같은 승강장에서 출발합니다.",
              },
              {
                area: "교토 가라스마오이케·시조",
                why: "가라스마오이케역은 가라스마선과 도자이선이 교차하는 유일한 환승역입니다. 교토에서 패스로 해결되지 않는 유일한 교통비인 버스를 타지 않고 하루를 보낼 수 있는 숙박 지역입니다.",
              },
              {
                area: "오사카 우메다",
                why: "오사카는 1박 ¥5,000 미만 객실에 숙박세를 매기지 않고, 우메다는 JR 노선을 이용하기 편리한 교통 거점입니다. 교토선, 고베선, 오사카 순환선이 있고, 신오사카는 미도스지선으로 두 정거장입니다.",
              },
              {
                area: "오사카 난바",
                why: "도톤보리와 구로몬 시장까지 걸어갈 수 있어 저녁에는 운임이 들지 않고, 간사이 공항으로 가는 난카이선 종착역이 바로 아래에 있습니다.",
              },
            ])}
          />
        ),
        transport: (
          <KlookTripPrep
            label="교통 미리 결제"
            heading="출국 전에 결제할 수 있는 교통 패스"
            intro="이 페이지에서 따져 본 순서대로 놓은 패스 세 가지입니다. 각각 위 표의 운임과 비교하세요. 패스는 본인 경로로 계산해 더 저렴할 때만 절약이 됩니다."
            items={transportPrepItems(LOCALE, [
              {
                label: "JR 패스(JAPAN RAIL PASS, 7일 / 14일 / 21일)",
                ctaLabel: "클룩에서 JR 패스 가격 보기 →",
                why: "사기 전에 실제 이동 구간과 비교하세요. JR 가격표에서 일반실 7일권은 온라인 ¥50,000이고, 이 페이지의 히카리 운임으로 도쿄–교토–히로시마–도쿄를 더하면 ¥44,450입니다. 이보다 이동이 많은 일정에서만 패스가 더 저렴합니다.",
              },
              {
                label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
                ctaLabel: "서브웨이 티켓 보기 →",
                why: "도쿄 예산에서 미리 확정하기 가장 저렴한 항목입니다. IC 카드 1회 이용 요금이 ¥178이고 72시간권은 ¥2,000이므로 12번째 승차부터 개별 승차권보다 저렴해지고, 해외에서 발급받은 비접촉식 결제 카드로는 도쿄 메트로와 도에이 지하철 개찰구를 통과할 수 없습니다.",
              },
              {
                label: "오사카 주유패스(1일권 / 2일권)",
                ctaLabel: "오사카 패스 보기 →",
                why: "오사카에서의 같은 계산이지만, 승차 횟수가 아니라 포함된 40곳 이상의 입장료 덕분에 더 저렴해집니다. 그래서 관광하는 날에는 지하철 전용 패스보다 저렴합니다. 유니버설 스튜디오 재팬과 가이유칸은 포함되지 않습니다.",
              },
            ])}
          />
        ),
        sightseeing: (
          <KlookTripPrep
            label="당일 투어 미리 결제"
            heading="입장료만으로는 비용을 계산할 수 없는 당일 투어"
            intro="가이드 동행 당일 투어는 입장권 가격으로 계산할 수 없는 유일한 관광 비용입니다. 버스, 가이드, 입장료가 하나의 금액이고 현장에서 같은 것을 살 방법이 없기 때문입니다. 아래는 이 사이트의 여행 일정에 자주 포함되는 세 가지 당일 투어입니다."
            items={sightseeingPrepItems(LOCALE, [
              {
                label: "도쿄 출발 후지산·하코네 1일 투어",
                ctaLabel: "1일 투어 보기 →",
                why: "따로 사는 것보다 한 번에 예약하는 편이 저렴한 도쿄 근교 당일 여행입니다. 후지산 5합목과 아시노코에는 고속버스, 로프웨이, 유람선이 들어가며, 투어를 이용하지 않으면 당일 각 교통수단의 승차권을 따로 구매해야 합니다.",
              },
              {
                label: "교토·나라 1일 투어(기요미즈데라, 후시미이나리, 나라 공원)",
                ctaLabel: "교토·나라 1일 투어 보기 →",
                why: "기요미즈데라, 후시미이나리, 나라 공원을 하루에 돌며 오사카나 교토에서 출발합니다. 가이드 없이 다닐 때의 비용인 도다이지 입장료 ¥800과 운임 합계와 비교해 볼 만합니다.",
              },
              {
                label: "교토 하이라이트 1일 버스 투어",
                ctaLabel: "교토 버스 투어 보기 →",
                why: "교토 시내버스 이용의 번거로움을 줄일 수 있는 투어입니다. 금각사, 후시미이나리, 아라시야마 대나무 숲을 가이드와 함께 하루에 둘러볼 수 있어, 시내버스 운임과 각 구간의 시간표를 따로 챙길 필요가 없습니다.",
              },
            ])}
          />
        ),
        data: (
          <KlookTripPrep
            label="모바일 데이터 미리 결제"
            heading="모바일 데이터는 도착 전에"
            intro="이 페이지에서 수수료율이 가장 높은 상품이며, 검증된 가격이 없는 유일한 상품입니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 현재 옵션을 확인하세요."
            items={dataPrepItems(LOCALE, [
              {
                label: "클룩 일본 eSIM",
                ctaLabel: "클룩 eSIM 옵션 보기 →",
                why: "일본 여행 예산에서 여행자가 생각하는 것보다 저렴하지만 도착 후 필요 이상으로 많은 비용을 지불하기 쉬운 항목입니다. 공항 카운터에서는 자체적으로 정한 엔화 요금으로 데이터 상품을 판매하고, eSIM은 출국 전에 자국 통화로 살 수 있습니다.",
              },
            ])}
          />
        ),
      }}
    />
  );
}
