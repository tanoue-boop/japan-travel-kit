import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TravelInsuranceIntl, {
  HEYMONDO_PLAN_URL,
  HEYMONDO_URL,
  IBARAKI_URL,
  JNTO_URL,
  MHLW_PDF_URL,
  MHLW_URL,
  MOFA_URL,
  PLAIN_REL,
  SW_FAQ_URL,
  SW_PLAN_URL,
  TMG_INSURANCE_URL,
  TMG_SYSTEM_URL,
  WN_USA_URL,
  WORLDNOMADS_URL,
  tripPrepItems,
  type TravelInsuranceCopy,
} from "../../../../components/TravelInsuranceIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/best-travel-insurance-japan (task jtk-20261216-TR02). The same
 * sections, tables, figures, check dates, SafetyWing link and Klook products as the English page;
 * the layout is components/TravelInsuranceIntl.tsx.
 *
 * Title: "일본 여행자 보험 추천" is the Naver / Google Korea phrasing (checked when the task was
 * written), with "비교" in the body and FAQ. Insurance terms: 해외 의료비, 구조·수색 비용, 휴대품 손해.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/best-travel-insurance-japan";
const CALC = dateLabel("2026-11-09", LOCALE);
const CHK = dateLabel("2026-12-04", LOCALE);
const L = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "일본 여행자 보험 추천 2026: 가격·보장 비교";
const H1 = "일본 여행자 보험 추천(2026): 보험사별 가격과 보장 비교";
const DESC =
  "일본 여행자 보험 추천: 관광 입국에 필수는 아니지만 병원비는 전액 본인 부담입니다. SafetyWing 7일 US$15.68부터 비교합니다.";

const faq = [
  {
    q: "일본 여행에 여행자 보험이 필요한가요?",
    a: `관광 목적 입국에 필요하지는 않지만 가입하는 편이 좋습니다. 74개 국가·지역에 대한 외무성의 비자 면제에는 보험 조건이 없지만, 일본 후생노동성은 민간 의료보험 가입을 적극 권장하고 있고, 여행자는 일본의 공적 건강보험 대상이 아니며, JNTO는 귀국 항공편을 포함해 ¥7.5 million(750만 엔)과 ¥10 million(1,000만 엔)의 의료비 사례를 공개하고 있습니다. ${CHK} 확인.`,
  },
  {
    q: "일본 여행자 보험료는 얼마인가요?",
    a: `SafetyWing Essential은 10~39세 기준 7일 US$15.68, 14일 US$31.36(60~69세는 14일 US$109.48)이며, 구독형은 10~39세 기준 4주 US$62.72입니다. Heymondo와 World Nomads는 가격을 공개하지 않으므로 여행마다 견적을 받아 비교해야 합니다. 연령대별 가격은 ${CALC}에 SafetyWing 계산기로 확인했고, 4주 가격은 ${CHK}에 다시 확인했습니다.`,
  },
  {
    q: "보험 없이 일본 병원에 가면 얼마가 드나요?",
    a: `정해진 금액이 없습니다. 여행자는 일본의 공적 건강보험 대상이 아니므로 병원마다 가격을 정하며, JNTO는 귀국 항공편을 포함해 ¥7.5 million(자전거 충돌)과 ¥10 million(심근경색) 사례를 공개하고 있습니다. 캐시리스(병원 직접 청구) 보험이 없으면 그 자리에서 전액을 청구받을 수 있습니다. ${CHK} 확인.`,
  },
  {
    q: "외국인도 일본 건강보험을 쓸 수 있나요?",
    a: `관광객은 쓸 수 없습니다. 도쿄도는 외국인 여행자가 일본의 공적 건강보험 대상이 아니라고 밝히고 있으며, 3개월을 넘게 체류하는 외국인은 가입해야 합니다. 여행자는 대신 민간 여행자 보험이 필요합니다. ${CHK} 확인.`,
  },
  {
    q: "비용이 많이 드는 장거리 일본 여행에는 어떤 여행자 보험이 적합한가요?",
    a: `귀국 항공편 비용을 보장하고 미리 결제한 비용을 보장하는 보험입니다. JNTO의 ¥10 million 심근경색 사례에는 의사 동행과 비즈니스석 귀국 항공편이 포함되어 있으므로, 먼저 해외 의료비와 긴급 이송 한도를 확인하세요. SafetyWing Essential은 US$250,000와 US$100,000, Heymondo는 해외 의료비 최대 US$10,000,000입니다. 미리 결제한 항공권과 호텔은 Heymondo가 첫 예약 후 7일 안에 가입하면 최대 US$7,000의 여행 취소를 보장하며, SafetyWing Essential에는 여행 취소 보장이 없습니다. ${CHK} 확인.`,
  },
];

const copy: TravelInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 여행자 보험 추천" }],
  heroSubtitle: (
    <>
      단기 여행, 장기 체류, 스키 여행에 어떤 보험을 고를지, 각각 얼마인지, 일본 병원이 여행자에게 얼마를 청구할 수 있는지를 보험사가
      직접 공개한 페이지와 일본 공공기관 자료로 정리했습니다.
    </>
  ),
  badges: ["공개된 가격만 사용", "JNTO·후생노동성 수치"],
  updatedPrefix: (label) => `업데이트 ${label}`,
  notAdvice: (
    <>
      <strong>이 글은 일반적인 정보이며 보험 상담이 아닙니다.</strong> 보장 내용과 가격은 나이, 여행 기간, 거주 국가, 플랜에 따라
      다르므로 가입 전에 약관을 읽으세요. SafetyWing 링크는 제휴 링크이며, 저희가 수수료를 받을 수 있지만 이용자가 내는 금액은
      달라지지 않습니다. Heymondo와 World Nomads 링크는 제휴 링크가 아닙니다.{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>전체 고지 사항(영어) →</Link>
    </>
  ),
  productDescription: "총 한도 US$250,000의 여행자 의료보험으로 4주마다 결제하며, 공개 가격은 10~39세 기준입니다.",
  quick: {
    label: "핵심 요약",
    answer: (
      <>
        <strong>관광 목적의 일본 입국에 여행자 보험은 필수가 아닙니다</strong>. 하지만 여행자는 일본의 공적 건강보험 대상이 아니며,
        JNTO가 공개한 두 병원비 사례는 ¥7.5 million(750만 엔)과 ¥10 million(1,000만 엔)이었습니다.{" "}
        <strong>7~14일 여행이라면 SafetyWing Essential은 10~39세 기준 7일 US$15.68, 14일 US$31.36</strong>(60~69세는 14일
        US$109.48)이며, 해외 의료비 한도 US$250,000에 자기부담금이 없습니다. Heymondo와 World Nomads는 가격을 공개하지 않고 여행 조건에 따라
        개별 견적을 제공합니다. 가격은 {CALC}에 SafetyWing 계산기로 확인했고, 4주 요금(US$62.72)은 {CHK}에 다시 확인했습니다.
      </>
    ),
    swCta: "내 여행 일정에 맞는 SafetyWing 보험료 확인하기 →",
  },
  need: {
    label: "가입 조건",
    h2: "일본 여행에 여행자 보험이 필요할까?",
    paras: [
      <>
        입국 조건은 아니지만 실제 여행에는 필요합니다. 74개 국가·지역에 대한 외무성의 비자 면제에는 보험 조건이 없지만, 일본 후생노동성은
        민간 의료보험 가입을 적극 권장하고 있고, JNTO는 해외여행자 보험이 없는 여행자에게 의료비 전액이 청구될 수 있다고 안내합니다. {CHK}{" "}
        확인.
      </>,
      <>
        보험 가입이 필요한 비자(관광 목적 장기 체류, 디지털 노마드), 병원비 미납이 입국 심사에 어떤 영향을 미치는지, 해외 의료비를 얼마나
        보장받아야 하는지는{" "}
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>일본 여행에 여행자 보험이 필요할까(영어)</Link>에
        정리했습니다. 출처:{" "}
        <a href={MOFA_URL} target="_blank" rel={PLAIN_REL}>외무성 비자 면제</a>,{" "}
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>후생노동성</a>,{" "}
        <a href={JNTO_URL} target="_blank" rel={PLAIN_REL}>JNTO</a>.
      </>,
    ],
  },
  best: {
    label: "보험사 비교",
    h2: "일본 여행자 보험, 어디가 가장 좋을까?",
    intro: (
      <>
        69세 이하 여행자 대부분에게는 SafetyWing Essential을 추천합니다. 세 보험 중 가격을 공개한 곳은 이곳뿐이고, 자기부담금이
        없으며, 거의 모든 국가의 거주자가 가입할 수 있습니다. Heymondo는 해외 의료비 한도가 더 높고 여행 취소를 보장하며, World
        Nomads Explorer는 백컨트리를 보장합니다.
      </>
    ),
    conclusion: (
      <>
        추천: SafetyWing Essential. 해외 의료비 US$250,000에 자기부담금이 없고, 생후 14일부터 69세까지 가입할 수 있으며, 유일하게 가격을
        공개합니다(10~39세 기준 7일 US$15.68). 미리 결제한 고액의 여행 경비에 취소 보장이 필요하면 Heymondo를 고르세요.
      </>
    ),
    headers: ["보험사", "해외 의료비", "여행 취소", "스키", "가입 나이", "가입 가능한 사람", "1주(참고)", "공식 페이지"],
    rows: [
      ["SafetyWing Essential", "US$250,000, 자기부담금 없음. 긴급 의료 이송 평생 보장 한도 US$100,000", "명시되어 있지 않음(Complete 플랜: 여행당 US$300)", "정규 코스. 오프피스트 제외, 구조·수색 비용 보장 없음", "생후 14일~69세", "거의 모든 국가의 거주자(북한, 시리아, 쿠바, 이란 제외). 본국 내 여행은 보장 제외", "US$15.68(10~39세)"],
      ["Heymondo", "최대 US$10,000,000, 자기부담금 없음", "첫 예약 후 7일 안에 가입하면 최대 US$7,000", "플랜 페이지에 스키 언급 없음. 구조·수색 비용 최대 US$10,000", "플랜 페이지에 없음", "플랜 페이지에 없음", "가격 비공개, 견적만"],
      ["World Nomads", "미국 거주자: US$125,000(Standard), US$150,000(Explorer), US$250,000(Epic)", "미국 거주자: 플랜별 US$2,500, US$10,000, US$15,000", "모든 플랜에서 정규 코스와 스키장 경계 안, 백컨트리는 Explorer(미국 플랜)", "플랜 페이지에 없음", "거주 국가별: 미국, 영국, 호주, 캐나다 사이트", "가격 비공개, 견적만"],
    ],
    urlLabels: ["SafetyWing FAQ", "heymondo.com", "worldnomads.com(미국)"],
    note: (
      <>
        최종 확인: {CHK}.{" "}
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>,{" "}
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>,{" "}
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>Heymondo 플랜 페이지</a>,{" "}
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>World Nomads 미국 플랜 페이지</a>. 1주 가격의 조건: {CALC}{" "}
        SafetyWing 자체 계산기, Essential, 날짜 지정, 10~39세, 미국 달러, 특약 없음, 미국 보장 없음. 개인 견적이 아닙니다. World
        Nomads 한도는 미국 거주자 기준입니다.
      </>
    ),
    cta: "일본 여행 SafetyWing 견적 받기 →",
  },
  byTrip: {
    label: "여행 유형별",
    h2: "내 일본 여행에는 어떤 보험이 맞을까?",
    intro: (
      <>
        짧은 여행, 장기 체류, 가족, 정규 코스 스키에는 SafetyWing Essential이 맞습니다. 여행 취소 보장이 필요한 비싼 선결제 여행에는
        Heymondo, 백컨트리에는 World Nomads Explorer가 맞습니다.
      </>
    ),
    headers: ["여행 유형", "플랜", "주요 보장", "가격(참고)", "공식 페이지", ""],
    rows: [
      ["대부분의 여행에 추천", "SafetyWing Essential", "해외 의료비 US$250,000, 긴급 이송 US$100,000, 자기부담금 없음", "14일 US$31.36(10~39세)"],
      ["1~3주 짧은 여행", "SafetyWing Essential, 날짜 지정", "5~364일 보험료 선결제. 휴대품 손해(수하물 분실) 품목당 US$500", "7일 US$15.68, 14일 US$31.36(10~39세)"],
      ["장기 체류·디지털 노마드", "SafetyWing Essential, 구독형", "28일마다 갱신해 최대 364일. 출국 후에도 시작할 수 있음", "4주 US$62.72(10~39세). Complete 월 US$177.50(18~39세)"],
      ["정규 코스 스키·스노보드", "SafetyWing Essential", "오프피스트를 제외한 스키와 스노보드 보장. Essential에는 구조·수색 비용 보장 없음", "위 여행의 보험료와 같음(10~39세 기준 14일 US$31.36)"],
      ["백컨트리·오프피스트", "World Nomads Explorer", "SafetyWing은 특약을 더해도 모든 플랜에서 오프피스트를 제외", "가격 비공개, 견적만"],
      ["어린 자녀를 동반한 가족 여행", "SafetyWing Essential", "성인 1명당 생후 14일~9세 어린이 1명 무료, 그룹당 최대 2명", "성인은 나이별 가격, 해당 어린이는 무료"],
      ["여행 경비를 미리 많이 결제한 경우(여행 취소 보장)", "Heymondo", "해외 의료비 최대 US$10,000,000. 첫 예약 후 7일 안에 가입하면 여행 취소 최대 US$7,000", "가격 비공개, 견적만"],
      ["70세 이상", "견적을 받고 나이 제한을 확인", "SafetyWing Essential은 69세까지 가입 가능", "견적만"],
      ["기존 질환이 있는 경우", "각 보험사에 서면으로 문의", "SafetyWing과 Heymondo 모두 기존 질환을 보장하지 않음", "견적만"],
    ],
    urlLabels: ["safetywing.com", "safetywing.com", "safetywing.com", "SafetyWing FAQ", "worldnomads.com", "SafetyWing FAQ", "heymondo.com", "SafetyWing FAQ", "SafetyWing FAQ"],
    skiLink: "스키 보험 가이드 →",
    rowCta: "SafetyWing 확인 →",
    note: (
      <>
        최종 확인: {CHK}.{" "}
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>,{" "}
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>,{" "}
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>Heymondo 플랜 페이지</a>. 7일과 14일 가격은 {CALC}{" "}
        SafetyWing 계산기 기준입니다. World Nomads는 {CHK}에{" "}
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>미국 플랜 페이지</a>에서 확인했습니다. 네 가지 경우에 SafetyWing 버튼이 없는
        것은 SafetyWing이 그 조건에 맞지 않기 때문입니다. 견적:{" "}
        <a href={HEYMONDO_URL} target="_blank" rel={PLAIN_REL}>Heymondo</a>,{" "}
        <a href={WORLDNOMADS_URL} target="_blank" rel={PLAIN_REL}>World Nomads</a>.
      </>
    ),
  },
  cost: {
    label: "보험료",
    h2: "일본 여행자 보험료는 얼마일까?",
    intro: (
      <>
        SafetyWing Essential은 날짜를 정해 선결제하면 10~39세 기준 7일 US$15.68, 14일 US$31.36, 60~69세는 14일 US$109.48입니다.
        4주 구독형은 10~39세 기준 US$62.72입니다. 나이가 많을수록 가격이 오르며, Heymondo와 World Nomads는 가격을 공개하지 않습니다.
      </>
    ),
    table: {
      headers: ["플랜", "나이", "기간", "가격"],
      rows: [
        ["SafetyWing Essential, 날짜 지정", "10~39세", "7일", "US$15.68"],
        ["SafetyWing Essential, 날짜 지정", "10~39세", "14일", "US$31.36"],
        ["SafetyWing Essential, 날짜 지정", "40~49세", "14일", "US$51.38"],
        ["SafetyWing Essential, 날짜 지정", "50~59세", "14일", "US$80.64"],
        ["SafetyWing Essential, 날짜 지정", "60~69세", "14일", "US$109.48"],
        ["SafetyWing Essential, 구독형", "10~39세", "4주", "US$62.72"],
        ["SafetyWing Essential, 구독형", "40~49세", "4주", "US$102.76"],
        ["SafetyWing Essential, 구독형", "50~59세", "4주", "US$161.28"],
        ["SafetyWing Essential, 구독형", "60~69세", "4주", "US$218.96"],
        ["SafetyWing Essential", "10세 미만", "4주", "무료: 성인 1명당 1명, 그룹당 최대 2명"],
        ["SafetyWing Complete", "18~39세", "월, 12개월 약정", "US$177.50"],
        ["Adventure Sports Add-On", "전 연령", "4주, 구독형만", "+US$10"],
        ["Heymondo", "전 연령", "전 기간", "가격 비공개, 견적만"],
        ["World Nomads", "전 연령", "전 기간", "가격 비공개, 견적만"],
      ],
    },
    conditions: (
      <>
        조건: SafetyWing 자체 가격 계산기, 미국 달러, {CALC} 확인, 특약과 미국 보장이 없는 Essential 플랜. 날짜 지정 가격은 표시된
        기간 기준이며, 다른 기간과 정확한 견적은 SafetyWing 계산기에서 확인하세요. 개인 견적이 아닙니다.
      </>
    ),
    note: (
      <>
        최종 확인: {CHK}(4주 가격과 Complete 가격. 연령대별 가격과 날짜 지정 가격은 {CALC} 계산기 기준). 출처:{" "}
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>.
      </>
    ),
    cta: "SafetyWing에서 내 보험료 확인하기 →",
  },
  hospital: {
    label: "일본 현지",
    h2: "보험 없이 일본 병원에 가면 얼마가 들까?",
    intro: (
      <>
        정해진 금액이 없고, ¥10 million(1,000만 엔)에 이를 수 있습니다. JNTO는 자전거 충돌 후 ¥7.5 million, 심근경색 후 ¥10
        million 사례를 공개했으며, 둘 다 귀국 항공편을 포함합니다. 여행자는 일본의 공적 건강보험 대상이 아니므로 외래 진료도 병원이
        가격을 정하며, 보험사가 병원에 직접 지급하는(캐시리스) 서비스가 없으면 본인이 냅니다. 해외 의료비를 얼마나 보장받아야 하는지는{" "}
        <Link href="/guides/money/japan-travel-insurance" hrefLang="en" style={L}>일본 여행에 여행자 보험이 필요할까(영어)</Link>에
        정리했습니다.
      </>
    ),
    table: {
      headers: ["상황", "공공기관 안내", "출처"],
      rows: [
        ["기록된 최고액 사례(입원)", "심근경색 ¥10 million: 수술, 45일 입원, 의사 동행, 비즈니스석 귀국 항공편", "JNTO, 도쿄도"],
        ["입원, 부상", "자전거 충돌(기흉, 갈비뼈 골절) 후 ¥7.5 million: 수술, 19일 입원, 의사 동행, 귀국 항공편", "JNTO, 도쿄도"],
        ["외래(진료소나 병원 진료)", "여행자는 일본의 공적 건강보험 대상이 아니므로 모든 진료가 병원이 직접 가격을 정하는 비보험 진료이며, 1회 진료로도 비쌀 수 있음", "도쿄도, 후생노동성 의료기관용 가이드북"],
        ["구급차(119)", "구급차가 이송할 병원은 고를 수 없음", "JNTO"],
        ["긴급하지 않은 구급차 이용(이바라키현)", "구급차 이용 자체는 무료지만, 긴급하지 않은 호출이었다면 대형 병원 23곳이 ¥2,200~¥13,200(19곳은 ¥7,700)을 청구하며, 현 밖에서 온 방문자도 포함", "이바라키현"],
        ["진료비 결제", "신용카드는 큰 병원에서만 받으며, 진료소는 대체로 현금만 받음", "JNTO"],
        ["병원비 직접 지급(캐시리스) 서비스가 있는 보험이면", "보험에 캐시리스 결제 서비스가 포함되어 있으면 병원에 직접 낼 필요가 없음", "JNTO"],
        ["병원비를 먼저 내고 청구하는 보험이면", "병원은 자비 진료 환자로 보고 그 자리에서 전액을 요구함. 신용카드에 부가된 보험의 상당수가 이 방식", "후생노동성 의료기관용 가이드북"],
        ["미납 병원비", "JNTO는 병원비를 내지 않은 방문자가 이후 입국을 거부당할 수 있다고 경고하며, 후생노동성은 더 엄격한 입국 심사를 경고", "JNTO, 후생노동성"],
        ["병원 찾기", "Japan Visitor Hotline, 050-3816-2787, 연중무휴 24시간", "JNTO"],
      ],
    },
    note: (
      <>
        최종 확인: {CHK}. 출처:{" "}
        <a href={JNTO_URL} target="_blank" rel={PLAIN_REL}>JNTO, 아플 때 여행자 안내</a>,{" "}
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>후생노동성</a>,{" "}
        <a href={MHLW_PDF_URL} target="_blank" rel={PLAIN_REL}>후생노동성 지원 외국인 환자 대응 의료기관용 가이드북(일본어, PDF)</a>,{" "}
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>도쿄도, 의료보험</a>,{" "}
        <a href={TMG_SYSTEM_URL} target="_blank" rel={PLAIN_REL}>도쿄도, 일본의 의료 제도</a>,{" "}
        <a href={IBARAKI_URL} target="_blank" rel={PLAIN_REL}>이바라키현, 긴급하지 않은 구급차 호출 후 비용(일본어)</a>. 병원마다
        여행자에게 적용하는 진료비를 따로 정하므로 일률적인 외래 진료비를 제시할 수 없습니다. 병원에 직접 내고 나중에 청구해야 할 수도 있다면{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={L}>일본 여행 카드 추천</Link> 가이드를 보고, 엔화
        현금도 챙기고(<Link href="/guides/money/how-much-yen-to-bring-japan" hrefLang="en" style={L}>엔화는 얼마나 가져갈까(영어)</Link>),
        영수증은 모두 보관하세요.
      </>
    ),
    cta: "SafetyWing 해외 의료비 보장 확인 →",
  },
  publicIns: {
    label: "공적 보험",
    h2: "외국인도 일본 건강보험을 쓸 수 있을까?",
    para: (
      <>
        관광객은 쓸 수 없습니다. 도쿄도는 일본을 방문하는 외국인 여행자가 일본의 공적 건강보험 대상이 아니며, 3개월을 넘게 체류하는
        외국인은 가입해야 한다고 밝히고 있습니다. 여행자가 의지할 수 있는 것은 민간 여행자 보험뿐이며, 반대로 일본이 본국인 사람은
        일본 여행용으로 SafetyWing에 가입할 수 없습니다. 최종 확인: {CHK}.{" "}
        <a href={TMG_SYSTEM_URL} target="_blank" rel={PLAIN_REL}>도쿄도, 일본의 의료 제도</a>,{" "}
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>.
      </>
    ),
  },
  ski: {
    label: "겨울",
    h2: "일본 스키 여행은 어떤 여행자 보험이 보장할까?",
    paras: [
      <>
        SafetyWing Essential은 정규 코스의 스키와 스노보드를 보장하지만 오프피스트와 구조·수색 비용은 보장하지 않습니다. World
        Nomads는 미국의 모든 플랜에서 스키장 경계 안의 스키를, Explorer에서 백컨트리를 보장합니다. Heymondo의 플랜 페이지에는 스키가
        명시되어 있지 않습니다. 오프피스트 규정, 구조, 스키장 게이트 규칙, 홋카이도 가족 여행은{" "}
        <Link href="/ko/guides/money/japan-ski-travel-insurance" style={L}>일본 스키 여행자보험 추천</Link> 가이드에서 비교했습니다.
      </>,
      <>
        여행 계획은 <Link href="/ko/guides/attractions/niseko-ski-tours" style={L}>니세코 스키 투어</Link>,{" "}
        <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={L}>도쿄에서 갈라 유자와 당일치기</Link>,{" "}
        <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={L}>홋카이도 7일 일정</Link> 가이드를 참고하세요.
      </>,
    ],
    cta: "스키 여행 SafetyWing 확인하기 →",
  },
  country: {
    label: "국가별",
    h2: "거주 국가별로 일본 여행자 보험은 어디서 가입할까?",
    intro: (
      <>
        SafetyWing Essential은 미국, 영국, 호주, 캐나다, 싱가포르 거주자 모두 가입할 수 있습니다. World Nomads는 거주 국가별로
        판매하며, 미국, 영국, 호주, 캐나다에는 각각 사이트가 있습니다.
      </>
    ),
    headers: ["거주 국가", "가입할 곳"],
    conclusion: ["다섯 나라 모두", "SafetyWing Essential, 생후 14일~69세, 출발 전이나 여행 중 온라인으로 가입"],
    rows: [
      ["미국", "SafetyWing Essential은 미국 시민도 가입할 수 있습니다(미국 보장 특약은 불가). World Nomads는 해외 의료비 US$125,000~US$250,000의 Standard, Explorer, Epic 플랜을 판매합니다."],
      ["영국", "SafetyWing Essential은 영국 거주자도 가입할 수 있습니다. World Nomads에는 영국 사이트가 있으며, 보장은 거주 국가에 따라 다릅니다."],
      ["호주", "SafetyWing Essential은 호주 거주자도 가입할 수 있습니다. World Nomads에는 호주 사이트가 있습니다."],
      ["캐나다", "SafetyWing Essential은 캐나다 거주자도 가입할 수 있지만 Complete는 불가합니다. World Nomads에는 캐나다 사이트가 있습니다."],
      ["싱가포르", "SafetyWing Essential은 싱가포르 거주자도 가입할 수 있습니다. 싱가포르는 World Nomads의 거주 국가 목록에 있지만 별도 사이트는 없습니다."],
    ],
    note: (
      <>
        최종 확인: {CHK}.{" "}
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>(가입 가능한 사람, 제재 대상국, Complete의 거주 국가
        제한),{" "}
        <a href={WORLDNOMADS_URL + "travel-insurance"} target="_blank" rel={PLAIN_REL}>worldnomads.com</a>(국가 목록),{" "}
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>World Nomads 미국 플랜</a>. Heymondo의 플랜 페이지에는 판매 국가 목록이
        없습니다.
      </>
    ),
    cta: "내 거주 국가에서 SafetyWing 확인하기 →",
  },
  side: {
    label: "항목별 비교",
    h2: "일본 여행자 보험은 무엇을 보장할까?",
    intro: (
      <>
        해외 의료비(치료와 입원), 치료 여건이 더 나은 병원이나 본국으로의 긴급 의료 이송, 휴대품 손해(수하물 분실), 그리고 플랜에 따라 여행 취소와
        구조·수색 비용입니다. 기존 질환은 SafetyWing과 Heymondo 모두 제외합니다. 아래 표는 세 보험사를 항목별로 나란히 비교합니다.
        세 곳 중 가격을 공개한 곳은 SafetyWing뿐이고, 자기부담금도 없습니다. Heymondo는 더 높은 해외 의료비 한도(US$10,000,000)와
        최대 US$7,000의 여행 취소 보장을 명시합니다. 겨울 스포츠는 SafetyWing이 정규 코스를, World Nomads Explorer가 백컨트리를
        보장합니다. SafetyWing과 Heymondo 모두 기존 질환을 보장하지 않습니다.
      </>
    ),
    table: {
      headers: ["", "SafetyWing", "Heymondo", "World Nomads"],
      rows: [
        ["추천 대상", "추천: 69세까지 대부분의 여행", "여행 취소 보장", "백컨트리 스키(Explorer)"],
        ["해외 의료비", "US$250,000(Essential), 자기부담금 없음", "최대 US$10,000,000", "미국 거주자: US$125,000(Standard)~US$250,000(Epic). 그 외 국가는 거주 국가에 따라 다름"],
        ["긴급 이송", "평생 US$100,000", "의료 이송 포함", "플랜별"],
        ["휴대품 손해(수하물 분실)", "품목당 US$500, 플랜당 US$3,000", "최대 US$2,500", "플랜별"],
        ["여행 취소", "Essential에는 명시되어 있지 않음(Complete: 여행당 US$300)", "최대 US$7,000, 첫 여행 예약 후 7일 안에 가입", "미국 거주자: US$2,500(Standard), US$10,000(Explorer), US$15,000(Epic)"],
        ["겨울 스포츠", "정규 코스 스키와 스노보드. 오프피스트 제외", "플랜 페이지에 스키 언급 없음", "미국 플랜: 모든 플랜에서 정규 코스와 스키장 경계 안, 백컨트리는 Explorer"],
        ["구조·수색 비용", "Essential에는 없음", "여행 중 조난 시 최대 US$10,000", "플랜별"],
        ["공개 가격", "4주 US$62.72, 10~39세", "없음", "없음"],
        ["자기부담금", "두 플랜 모두 없음", "\"Heymondo 보험에는 자기부담금이 없습니다\"", "플랜에 따라 다름"],
        ["COVID-19", "치료, 검사, 당국이 명령한 격리를 다른 질병과 같이 보장", "플랜 페이지에 언급 없음", "약관 확인"],
        ["기존 질환", "보장하지 않음(Essential은 가입 전 180일 이력 확인)", "보장하지 않음", "약관 확인"],
        ["병원비 결제", "선결제 후 청구. 요청 시 병원 직접 청구", "24시간 지원 서비스가 보통 병원비를 처리", "약관 확인"],
      ],
    },
    note: (
      <>
        최종 확인: SafetyWing과 Heymondo는 {CHK}(
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>safetywing.com</a>,{" "}
        <a href={HEYMONDO_PLAN_URL} target="_blank" rel={PLAIN_REL}>heymondo.com</a>), World Nomads(미국 거주자)는 {CHK}(
        <a href={WN_USA_URL} target="_blank" rel={PLAIN_REL}>worldnomads.com</a>). 두 보험사를 직접 비교한 내용은{" "}
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en" style={L}>일본 여행 SafetyWing vs Heymondo(영어)</Link>를
        보세요.
      </>
    ),
    cta: "일본 여행 SafetyWing 견적 받기 →",
  },
  more: {
    label: "더 많은 질문",
    h2: "일본 여행자 보험에 대해 자주 묻는 다른 질문",
    items: [
      {
        q: "일본 여행자 보험은 어디가 가장 좋나요?",
        a: `대부분의 여행자에게는 SafetyWing Essential을 추천합니다. 해외 의료비 한도 US$250,000, 긴급 이송 US$100,000, 자기부담금 없음, 10~39세 기준 14일 여행 US$31.36입니다. 여행 취소 보장이 필요하면 Heymondo를, 백컨트리 스키라면 World Nomads Explorer를 고르세요. ${CHK} 확인.`,
      },
      {
        q: "후지산 등반도 여행자 보험으로 보장되나요?",
        a: `SafetyWing Essential은 해발 4,500 m 미만의 하이킹과 트레킹을 보장하며, 후지산 정상은 3,776 m이므로 여름철 등산로를 따라 오르는 등반은 보장 범위에 포함됩니다. 더 높은 고도는 Adventure Sports Add-On이 필요합니다. 다른 보험사는 가입 전에 보장 활동 목록을 확인하세요. ${CHK} 확인.`,
      },
      {
        q: "일본에 도착한 뒤에도 여행자 보험에 가입할 수 있나요?",
        a: `네. JNTO는 일본 입국 후 가입할 수 있는 민간 의료보험으로도 체류 중 충분히 보장받을 수 있다고 안내하며, SafetyWing은 여행 중에도 가입할 수 있습니다. 가입할 때 이미 있는 질병이나 부상은 보장되지 않습니다. ${CHK} 확인.`,
      },
      {
        q: "일본 여행에 가장 좋은 의료 보장 보험은 무엇인가요?",
        a: `먼저 해외 의료비 한도와 긴급 이송 항목을 확인하세요. SafetyWing Essential은 치료와 입원에 US$250,000, 긴급 이송에 평생 US$100,000를 명시합니다. Heymondo는 해외 의료비 최대 US$10,000,000를 명시합니다. 둘 다 JNTO가 공개한 ¥10 million 사례를 넘습니다. ${CHK} 확인.`,
      },
      {
        q: "일본 여행자 보험은 COVID-19도 보장하나요?",
        a: `SafetyWing FAQ에 따르면 의학적으로 필요한 COVID-19 치료와 검사, 보건 당국이 명령한 격리는 다른 질병과 같이 보장되며, 항체 검사는 보장되지 않습니다. Heymondo의 플랜 페이지에는 COVID-19 언급이 없으므로 가입 전에 문의하세요. ${CHK} 확인.`,
      },
      {
        q: "신용카드 여행자 보험만으로 일본 여행에 충분할까요?",
        a: `본인 카드의 한도와 긴급 이송 보장을 JNTO가 공개한 ¥10 million 사례와 비교하고, 여행 비용을 그 카드로 결제해야 하는지 확인하세요. 후생노동성 웹사이트에 있는 일본 의료기관용 가이드북은 신용카드에 부가된 보험의 상당수가 선결제 후 청구형이어서 병원이 먼저 전액을 요구한다고 적고 있습니다. 카드마다 혜택이 달라 일률적으로 답하기 어렵습니다. ${CHK} 확인.`,
      },
      {
        q: "일본에 거주하는 사람도 SafetyWing으로 일본 내에서 보장받을 수 있나요?",
        a: `아니요. SafetyWing FAQ에 따르면 주로 거주하는 본국은 여행지로 인정되지 않습니다. 여행자를 위한 보험입니다. ${CHK} 확인.`,
      },
    ],
    after: (
      <>
        일본 첫 여행을 계획 중이라면{" "}
        <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={L}>일본 첫 여행 일정(영어)</Link>에서 이 보험이
        적용될 일정을 날짜별로 볼 수 있습니다.
      </>
    ),
  },
  faq,
  related: [
    { href: "/ko/guides/money/japan-ski-travel-insurance", title: "일본 스키 여행자보험 추천 2026: 스노보드, 오프피스트, 가족 여행" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "일본 여행 SafetyWing vs Heymondo(영어)" },
    { href: "/ko/guides/money/best-travel-card-japan", title: "일본 여행 카드 추천 2026: 호주·영국·미국별 정리" },
    { href: "/guides/money/japan-travel-budget", title: "일본 여행 경비 2026(영어)" },
    { href: "/guides/money", title: "일본 돈·결제 가이드 전체(영어)" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoBestTravelInsuranceJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <TravelInsuranceIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="다음 단계"
          heading="다음 단계: 출발 전에 결제할 모바일 데이터, 공항 열차, 당일 투어"
          intro="이 세 가지는 보험과 함께 출발 전에 한 번에 결제할 수 있습니다. 보험사 지원 전화와 병원 검색에 쓸 휴대폰 모바일 데이터, 좌석 지정 공항 열차, 그리고 당일 투어입니다."
          items={tripPrepItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 보기 →",
              why: "보험사 어시스턴스 전화, JNTO 병원 검색, 청구용으로 캡처한 화면과 사진 모두 도착한 순간부터 모바일 데이터가 필요합니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 확인 →",
              why: "나리타 도착: 도쿄, 신주쿠, 요코하마까지 지정석이며, 보험과 함께 출발 전에 결제합니다.",
            },
            {
              label: "JR 하루카 공항 특급 승차권",
              ctaLabel: "하루카 승차권 확인 →",
              why: "간사이 공항 도착: 교토, 신오사카, 덴노지까지 가는 JR 열차입니다. 클룩 상품 페이지에는 단기 체류 도장을 받은 일본 외 여권 소지자에게만 판매한다고 적혀 있습니다.",
            },
            {
              label: "도쿄 출발 후지산·하코네 당일 투어",
              ctaLabel: "당일 투어 확인 →",
              why: "도쿄에서 출발하는 선결제 당일 여행입니다. 환불이 안 된다면 여행 취소 보장으로 대비해야 할 비용에도 포함됩니다.",
            },
          ])}
          headingLevel={3}
        />
      }
    />
  );
}
