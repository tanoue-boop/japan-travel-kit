import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import JapanTravelInsuranceIntl, {
  EMBASSY_US_URL,
  JNTO_MI_URL,
  JNTO_TRAVEL_INSURANCE_URL,
  JTA_SURVEY_URL,
  JTA_URL,
  MHLW_FEE_PDF_URL,
  MHLW_SURVEY_PDF_URL,
  MHLW_URL,
  MOFA_LIVING_PDF_URL,
  MOFA_LONGSTAY_URL,
  MOFA_NOMAD_URL,
  MOFA_NOVISA_URL,
  PLAIN_REL,
  SAFETYWING_URL,
  SPONSORED_REL,
  SW_FAQ_URL,
  SW_PLAN_URL,
  TMG_INSURANCE_URL,
  insuranceTripPrepItems,
  type JapanTravelInsuranceCopy,
} from "../../../../components/JapanTravelInsuranceIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/japan-travel-insurance (task jtk-20261227-TR01). The same
 * sections, tables, figures, check dates (22 Dec 2026), SafetyWing link and Klook products as the
 * English page; the layout is components/JapanTravelInsuranceIntl.tsx.
 *
 * Title: "일본 여행자보험 꼭 필요할까" with "필수" and "병원비" (brunch, kmoney101: "일본 여행자보험
 * 가입 필수"), checked 26 Dec 2026. "일본 여행자 보험 추천" stays with best-travel-insurance-japan.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/japan-travel-insurance";
const CHK = dateLabel("2026-12-22", LOCALE);
const CALC = dateLabel("2026-12-22", LOCALE);
const LAST = dateLabel("2026-12-22", LOCALE);
const L = { color: "var(--red)", fontWeight: 700 } as const;

const TITLE = "일본 여행자보험 꼭 필요할까? 2026 필수 여부·병원비";
const H1 = "일본 여행자보험 꼭 필요할까? 2026 필수 여부·병원비·보험료";
const DESC =
  "일본 여행자보험 꼭 필요할까? 관광 입국에는 필수가 아니지만 JNTO는 가입을 적극 권장합니다. 보험이 없으면 병원비 전액을 본인이 내며, 공개 사례는 최대 ¥10 million(1,000만 엔)입니다.";

const faq = [
  {
    q: "일본 여행에 여행자보험이 꼭 필요할까요?",
    a: `관광 목적으로 입국하는 경우에는 필요하지 않습니다. 74개 국가·지역에 대한 외무성의 비자 면제에는 보험 조건이 없습니다. 그래도 가입하는 것이 좋습니다. JNTO는 일본을 찾는 모든 여행자에게 여행자 보험 가입을 적극 권장하고, 보험이 없는 여행자는 병원비 전액을 부담해야 할 수 있다고 안내하며, ¥7.5 million(750만 엔)과 ¥10 million(1,000만 엔) 사례를 공개하고 있습니다. ${CHK} 확인.`,
  },
  {
    q: "일본 여행자보험 가입은 필수인가요?",
    a: `비자 면제 관광객에게는 필수가 아닙니다. 일부 비자에만 필수입니다. 외무성은 관광·휴양 목적 장기 체류 비자에 민간 의료보험(여행자 보험) 가입 증명서를, 디지털 노마드 비자에 ¥10 million 이상의 의료 보장을 요구합니다. 그 밖의 비자는 신청하는 대사관의 서류 목록을 따르세요. ${CHK} 확인.`,
  },
  {
    q: "관광객이 일본 병원에 가면 병원비는 얼마인가요?",
    a: `관광객용으로 정해진 가격은 없습니다. 후생노동성의 2025년 조사에서 병원의 84.9%가 일본의 진료수가 점수표 기준 1점당 ¥10 이하로 자비 환자에게 청구했으므로, 초진 진찰료(291점)만 약 ¥2,910이며 검사와 약값은 따로 붙습니다. 외국인 환자 수용 인증 의료기관은 1점당 ¥10을 넘게 받는 경우가 많습니다. JNTO의 입원 사례는 ¥7.5 million과 ¥10 million이었습니다. ${CHK} 확인.`,
  },
  {
    q: "일본 여행자보험 2주 보험료는 얼마인가요?",
    a: `SafetyWing Essential의 14일 견적은 10~39세 US$31.36, 40~49세 US$51.38, 50~59세 US$80.64, 60~69세 US$109.48이었습니다. 2027년 1월 10~23일 고정 날짜, 추가 특약 없음 조건으로 ${CALC}에 받은 견적입니다. 10~39세 기준 1주는 US$15.68, 4주는 US$62.72였습니다.`,
  },
  {
    q: "외국인도 일본에 도착한 뒤 여행자보험에 가입할 수 있나요?",
    a: `네. JNTO는 일본 입국 후 가입한 민간 의료보험으로도 체류 중 충분히 보장받을 수 있고, 의료비를 최대 ¥10 million까지 보장하는 보험이 있다고 안내합니다. SafetyWing은 이미 출국했는지와 관계없이 가입할 수 있습니다. 보험이 시작되기 전에 생긴 질병이나 부상은 보장되지 않습니다. ${CHK} 확인.`,
  },
];

const copy: JapanTravelInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 여행자보험 꼭 필요할까" }],
  updatedPrefix: (label) => `업데이트 ${label}`,
  heroSubtitle: (
    <>
      일본이 여행자 보험 가입을 요구하는지, 보험이 없으면 병원비가 얼마까지 나올 수 있는지, 가입 전에 확인할 보장 내용을 일본 정부
      기관의 페이지를 바탕으로 정리했습니다.
    </>
  ),
  badges: ["외무성·후생노동성·관광청·JNTO 자료", "필수 여부·비용·보장 내용"],
  notAdvice: (
    <>
      <strong>보험·출입국 관련 전문 상담을 제공하는 페이지가 아닙니다.</strong> 일반 정보이므로 보험 약관과 본인의 비자 조건을 직접 확인하세요.{" "}
      <a href={SAFETYWING_URL} target="_blank" rel={SPONSORED_REL} style={{ color: "var(--text)", fontWeight: 600 }}>SafetyWing</a> 링크와
      클룩 링크는 제휴 링크이며, 저희가 수수료를 받을 수 있지만 이용자가 내는 금액은 달라지지 않습니다.{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>전체 고지 사항(영어) →</Link>
    </>
  ),
  quick: {
    label: "핵심 요약",
    answer: (
      <>
        <strong>아니요. 비자 없이 다녀오는 짧은 일본 여행에 여행자 보험은 필수가 아닙니다.</strong> 74개 국가·지역에 대한 외무성의
        비자 면제에는 보험 조건이 없습니다. 하지만 JNTO는 일본을 찾는 모든 여행자에게 여행자 보험 가입을 적극 권장하고, 일본 대사관도
        가입을 강하게 권장합니다. 보험이 없는 여행자는 병원비 전액을 내야 하며, JNTO가 공개한 두 입원 사례는{" "}
        <strong>¥7.5 million(750만 엔)</strong>과 <strong>¥10 million(1,000만 엔)</strong>이었습니다. 2주 보험료는 약{" "}
        <strong>US$31</strong>입니다(SafetyWing Essential, 10~39세 US$31.36, 40~49세 US$51.38, {CALC} 견적).
      </>
    ),
    swCta: "내 여행 날짜로 SafetyWing 확인하기 →",
    next: (
      <>
        <strong>보험을 고를 차례라면</strong> 여행 유형, 가격, 의료비 한도별 비교를{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan" style={L}>일본 여행자 보험 추천 →</Link> 가이드에 정리했습니다.
      </>
    ),
  },
  mandatory: {
    label: "필수 여부",
    h2: "일본 여행자보험 가입은 필수일까?",
    intro: (
      <>
        비자 없이 입국하는 관광객에게는 필수가 아니며, 일본은 입국할 때 보험 가입을 확인하지 않습니다. 가입이 필수인 비자는 두 가지로,
        관광·휴양 목적 장기 체류 비자와 의료 보장 ¥10 million(1,000만 엔) 이상을 요구하는 디지털 노마드 비자입니다. 일본 대사관은 일본의
        치료비가 매우 비쌀 수 있으므로 여행자 보험이 필수는 아니지만 강하게 권장한다고 안내합니다. 관광청이 공항에서 여행자 3,069명을
        조사한 결과(2023년 10월~2024년 2월), 약 73%가 민간 의료보험에 가입했고 약 4%가 여행 중 병에 걸리거나 다쳤습니다.
      </>
    ),
    table: {
      headers: ["내 상황", "필수인가?", "공식 자료의 내용", "출처"],
      rows: [
        ["비자 면제 관광객(대부분 최대 90일)", "입국에는 필요 없음. 가입을 강하게 권장", "외무성의 비자 면제 목록(74개 국가·지역)에는 보험 조건이 없습니다. 후생노동성은 민간 의료보험 가입을 강하게 권장합니다.", "외무성, 후생노동성"],
        ["관광·휴양 목적 장기 체류 비자", "필수", "신청할 때 체류 중 사망, 상해, 질병을 보장하는 민간 의료보험(여행자 보험)의 가입 증명서가 필요하며, 신청자와 동반 배우자 모두 해당합니다.", "외무성"],
        ["디지털 노마드 비자(배우자·자녀 포함)", "필수, 의료 보장 최소 ¥10 million", "사망, 상해, 질병에 대한 보험 가입 증명서가 필요하며, 의료 보장은 JPY 10 million(1,000만 엔) 이상이어야 합니다.", "외무성"],
        ["거주자로 3개월을 넘게 체류", "여행자 보험 대신 일본 건강보험", "3개월을 넘게 체류하는 외국인은 일본 건강보험에 가입해야 하며, 가입자는 창구에서 30%를 냅니다.", "도쿄도"],
        ["신용카드 부가 여행자 보험만 이용", "가능하지만 한도를 확인", "금지하는 규정은 없습니다. 카드 보험의 의료비 보장 한도와 긴급 후송 보장 내용을 JNTO가 소개한 ¥10 million 사례와 비교하고, 여행 비용을 그 카드로 결제해야 하는지 확인하세요.", "JNTO(사례 금액)"],
      ],
    },
    note: (
      <>
        마지막 확인: {LAST}. 출처:{" "}
        <a href={MOFA_NOVISA_URL} target="_blank" rel={PLAIN_REL}>외무성, 비자 면제</a>,{" "}
        <a href={MOFA_LONGSTAY_URL} target="_blank" rel={PLAIN_REL}>외무성, 관광·휴양 목적 장기 체류</a>,{" "}
        <a href={MOFA_NOMAD_URL} target="_blank" rel={PLAIN_REL}>외무성, 디지털 노마드</a>,{" "}
        <a href={EMBASSY_US_URL} target="_blank" rel={PLAIN_REL}>주미 일본대사관, 여행자 보험</a>,{" "}
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>후생노동성</a>,{" "}
        <a href={JTA_URL} target="_blank" rel={PLAIN_REL}>관광청</a>,{" "}
        <a href={JTA_SURVEY_URL} target="_blank" rel={PLAIN_REL}>관광청 방일 여행자 의료 조사(2024)</a>,{" "}
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>도쿄도</a>. 보험 가입이 필요한 비자를 신청한다면, SafetyWing
        FAQ는 자사 플랜이 특정 비자의 요건을 충족한다고 보장할 수 없다고 밝히고 있으므로 약관 문구를 영사관의 서류 목록과 비교해
        확인하세요.
      </>
    ),
    cta: "필수는 아니지만 권장: SafetyWing 확인하기 →",
  },
  visa: {
    label: "비자",
    h2: "일본 비자를 받을 때 여행자보험이 필요할까?",
    paras: [
      <>
        일부 비자만 필요합니다. 외무성은 관광·휴양 목적 장기 체류 비자에 민간 의료보험(여행자 보험) 가입 증명서를, 디지털 노마드 비자에 ¥10
        million 이상의 의료 보장을 요구합니다. 비자 면제 관광객은 필요 없습니다. 그 밖의 비자는 신청하는 대사관의 서류 목록을 따르세요.
      </>,
      <>
        신용카드 부가 보험도 한도가 충분하면 보험으로 인정됩니다. 카드마다 혜택이 다르므로, 카드 보험만 믿기 전에 본인 카드의 의료비
        한도와 긴급 후송 항목, 그리고 항공권을 그 카드로 결제해야 하는지를 확인하세요.
      </>,
    ],
  },
  visit: {
    label: "병원비",
    h2: "관광객의 일본 병원비는 얼마일까?",
    intro: (
      <>
        관광객용으로 정해진 가격은 없습니다. 병원마다 정하며, 대부분의 병원은 보험이 없는 여행자에게 일본의 진료수가 점수표를 기준으로 1점당
        ¥10 이하로 청구합니다. 이 기준이면 초진 진찰료만 약 ¥2,910이고 검사, 영상 촬영, 약값은 따로 붙습니다. 외국인 환자 수용 인증 의료기관은 1점당
        ¥10을 넘게 받는 경우가 많습니다. 입원하면 비용이 훨씬 커지며, JNTO의 두 사례는 ¥7.5 million(750만 엔)과 ¥10 million(1,000만
        엔)이었습니다.
      </>
    ),
    table: {
      headers: ["항목", "비용 또는 기준", "출처"],
      rows: [
        ["요약", "관광객용으로 정해진 가격은 없습니다. 대부분의 병원은 보험이 없는 여행자에게 일본의 진료수가 점수표를 기준으로 1점당 ¥10 이하로 청구하므로 초진 진찰료만 약 ¥2,910이며, 검사, 영상 촬영, 약값이 더해집니다", "후생노동성(2025년 조사, 2026년 진료수가)"],
        ["초진 진찰료", "291점: 1점당 ¥10이면 ¥2,910, 1점당 ¥20이면 ¥5,820", "후생노동성, 2026년도 진료수가 개정"],
        ["병원의 비보험 진료비 산정 방식", "90% 이상이 진료수가 점수표를 \"1점 = X엔\"으로 적용하며, 병원 5,461곳 중 84.9%가 1점당 ¥10 이하로 청구합니다", "후생노동성 조사(2025년 9월 데이터)"],
        ["외국인 환자 수용 의료기관", "더 많이 청구합니다. 도도부현이 선정한 병원의 20% 이상, JMIP/JIH 인증 병원의 약 70%가 1점당 ¥10을 넘게 받습니다", "후생노동성 조사"],
        ["외국인 환자의 미수 진료비", "환자 1인당 중앙값 ¥15,000, 70.9%가 ¥50,000 이하, 최고액은 ¥17,766,433입니다(병원 2,980곳 중 469곳, 2025년 9월)", "후생노동성 조사"],
        ["입원, 수술, 귀국 항공편", "JNTO가 공개한 두 사례에서 ¥7.5 million과 ¥10 million", "JNTO"],
      ],
    },
    note: (
      <>
        마지막 확인: {LAST}. 출처:{" "}
        <a href={MHLW_SURVEY_PDF_URL} target="_blank" rel={PLAIN_REL}>후생노동성, 외국인 환자 수용 의료기관 실태 조사(2025년도, 2026년 3월 공표, 일본어)</a>,{" "}
        <a href={MHLW_FEE_PDF_URL} target="_blank" rel={PLAIN_REL}>후생노동성, 2026년도 진료수가 개정(초진 진찰료 291점, 일본어)</a>,{" "}
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO, 몸이 아플 때 안내</a>. 1회 진료당 엔화 금액은 291점에 1점당
        단가를 곱한 값이며, 미수 진료비 수치는 거주자를 포함한 모든 외국인 환자 기준입니다.
      </>
    ),
  },
  sick: {
    label: "치료비",
    h2: "보험 없이 일본에서 아프면 어떻게 될까?",
    intro: (
      <>
        병원비 전액을 본인이 냅니다. 구급차는 무료지만, 해외여행자 보험이 없는 여행자는 진료를 받을 때마다 전액을 청구받을 수 있고,
        JNTO가 공개한 두 입원 사례는 ¥7.5 million과 ¥10 million이었습니다. 일본 건강보험에 가입한 거주자는 창구에서 30%를 냅니다.
      </>
    ),
    table: {
      headers: ["단계", "여행자 보험이 없을 때", "출처"],
      rows: [
        ["요약", "진료비 전액을 당일 본인이 부담합니다. 병원비 직접 지급 서비스가 있는 여행자 보험이면 창구에서 낼 돈이 없습니다", "JNTO, 도쿄도"],
        ["구급차(119)", "무료입니다. 이송될 병원은 고를 수 없습니다", "외무성, JNTO"],
        ["접수할 때", "진료 전에 예상 진료비를 문의하세요", "JNTO"],
        ["진료소 또는 외래 진료", "진료를 받을 때마다 전액을 청구받을 수 있습니다. 일본 건강보험에 가입한 거주자는 30%를 내고, 건강보험증이 없으면 진료비 전액을 부담합니다", "JNTO, 도쿄도"],
        ["결제 방법", "신용카드는 큰 병원에서만 받고, 의원이나 클리닉은 대체로 현금 결제만 가능합니다. 약값은 약국에서 따로 냅니다", "JNTO"],
        ["입원, 수술, 귀국 항공편", "¥7.5 million(자전거 충돌, 19일 입원)과 ¥10 million(심근경색, 45일)이며, 두 사례 모두 의사 동행과 비즈니스석 귀국 항공편이 포함되어 있습니다", "JNTO(Tokio Marine International Assistance 사례)"],
        ["임신과 출산", "여행자 보험은 임신·출산 관련 진료를 보장하지 않으며, 임신·출산 관련 진료는 비용이 많이 들 수 있습니다", "JNTO"],
        ["진료비 미납", "앞으로 일본 입국이 거부될 수 있고(JNTO), 다음 방문 때 입국 심사가 더 엄격해질 수 있습니다(후생노동성)", "JNTO, 후생노동성"],
      ],
    },
    note: (
      <>
        마지막 확인: {LAST}. 출처:{" "}
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO, 몸이 아플 때 안내</a>,{" "}
        <a href={JNTO_TRAVEL_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>JNTO, 일본 여행자 보험 안내</a>,{" "}
        <a href={MOFA_LIVING_PDF_URL} target="_blank" rel={PLAIN_REL}>외무성, 일본 생활 가이드(구급차)</a>,{" "}
        <a href={TMG_INSURANCE_URL} target="_blank" rel={PLAIN_REL}>도쿄도, 의료보험</a>,{" "}
        <a href={MHLW_URL} target="_blank" rel={PLAIN_REL}>후생노동성</a>. 먼저 결제한 뒤 보험금을 청구해야 할 수도 있다면 엔화 현금(
        <Link href="/ko/guides/money/how-much-yen-to-bring-japan">일본 여행 엔화 환전 얼마</Link>)과 일본 ATM에서 쓸 수 있는 카드(
        <Link href="/guides/money/atms-in-japan" hrefLang="en">일본 ATM 이용법(영어)</Link>)를 챙기세요.
      </>
    ),
    cta: "일본 여행 SafetyWing 견적 받기 →",
  },
  price: {
    label: "보험료",
    h2: "일본 여행자보험 2주 보험료는 얼마일까?",
    intro: (
      <>
        10~39세 기준 2주에 약 US$31입니다. SafetyWing Essential의 14일 견적은 US$31.36이며, 40~49세는 US$51.38, 60~69세는
        US$109.48입니다. 2027년 1월 10~23일 고정 날짜, 미국 달러, 추가 특약 없음, 미국 보장 제외 조건으로 SafetyWing 계산기에서 받은
        견적입니다. 보험료는 하루 단위로 계산되므로 여행 기간이 짧거나 길면 그만큼 줄거나 늘어납니다.
      </>
    ),
    table: {
      headers: ["여행 기간과 나이", "SafetyWing Essential", "기준"],
      rows: [
        ["요약: 2주, 10~39세", "US$31.36", "하루 US$2.24, 일시불"],
        ["2주, 40~49세", "US$51.38", "하루 US$3.67"],
        ["2주, 50~59세", "US$80.64", "하루 US$5.76"],
        ["2주, 60~69세", "US$109.48", "하루 US$7.82, Essential은 69세까지 가입 가능"],
        ["1주, 10~39세", "US$15.68", "고정 날짜, 일시불"],
        ["10일, 10~39세", "US$22.40", "고정 날짜, 일시불"],
        ["3주, 10~39세", "US$47.04", "고정 날짜, 일시불"],
        ["4주, 10~39세", "US$62.72", "공개된 4주 가격과 같음"],
        ["가장 짧은 기간과 가장 긴 기간", "5일~364일", "SafetyWing FAQ"],
      ],
    },
    cta: "SafetyWing에서 내 보험료 확인하기 →",
    note: (
      <>
        마지막 확인: {LAST}(SafetyWing 보험료 계산기, Essential, &quot;특정 날짜 일시불(pay in full for specific dates)&quot;). 출처:{" "}
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>,{" "}
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>. 실제 견적은 여행 날짜와 나이에 따라 다릅니다.
      </>
    ),
    after: (
      <>
        보험료와 함께 보장 내용도 비교해야 합니다. 가족 여행, 장기 체류, 스키 여행, 미리 결제한 예약이 많은 여행에 어떤 보험이 맞는지는{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
          일본 여행자 보험 추천
        </Link>{" "}
        가이드에서 비교했고, 독자들이 가장 많이 고르는 두 보험사는{" "}
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en">일본 여행 SafetyWing vs Heymondo(영어)</Link>에서 나란히
        비교했습니다.
      </>
    ),
  },
  cover: {
    label: "체크리스트",
    h2: "일본 여행자보험은 무엇을 보장해야 할까?",
    intro: (
      <>
        의료비 보장은 최소 ¥10 million(1,000만 엔)이 필요하고, 본국으로의 긴급 후송은 별도 항목으로 있어야 합니다. 외무성이 디지털 노마드
        비자에 요구하는 금액이며, JNTO 심근경색 사례의 금액과 같습니다. 그다음으로 미리 결제한 비용이 많다면 여행 취소 보장을, 스키장에
        간다면 스키 관련 약관을 확인하세요. 금액은 공식 자료가 공개한 경우에만 적었고, 마지막 열에는 비교를 위해 SafetyWing Essential이
        공개한 보장 내용을 적었습니다.
      </>
    ),
    table: {
      headers: ["보장 항목", "권장 금액", "근거(공식 자료)", "SafetyWing Essential"],
      rows: [
        ["치료비와 입원(꼭 필요한 항목)", "¥10 million 이상", "외무성 디지털 노마드 비자의 최소 금액이 ¥10 million이고, JNTO 심근경색 사례가 ¥10 million이었으며, JNTO가 소개하는 입국 후 가입 보험도 의료비를 최대 ¥10 million까지 보장합니다.", "한도 US$250,000(Essential)"],
        ["긴급 후송과 귀국 항공편", "의료비와 별도 항목", "JNTO의 두 사례(¥7.5 million과 ¥10 million) 모두 총액에 의사 동행과 비즈니스석 귀국 항공편이 포함되어 있습니다.", "평생 한도 US$100,000"],
        ["병원비 결제", "병원비 직접 지급 서비스 또는 병원 직접 청구", "JNTO: 신용카드는 큰 병원에서만 받고, 의원이나 클리닉은 대체로 현금 결제만 가능합니다. 병원비 직접 지급 보험이면 그날 낼 돈이 없습니다.", "먼저 결제한 뒤 보험금 청구, 요청하면 병원 직접 청구"],
        ["여행 취소", "미리 결제했고 환불받을 수 없는 금액", "공식 수치는 없습니다. 환불되지 않는 호텔, 투어, 철도 패스 금액에 맞춰 한도를 정하세요.", "Essential에는 명시되어 있지 않음, Complete는 여행당 US$300"],
        ["수하물과 소지품 분실", "가장 비싼 물건보다 높은 품목당 한도", "공식 수치는 없습니다. 총액만 보지 말고 품목당 한도를 휴대폰이나 카메라 가격과 비교하세요.", "품목당 US$500, 플랜당 US$3,000"],
        ["스키와 스노보드", "정설 슬로프와 수색·구조이 약관에 명시되어 있을 것", "공식 수치는 없습니다. 많은 보험이 슬로프 밖(오프피스트)와 헬리스키를 보장하지 않으며, SafetyWing은 슬로프 밖(오프피스트)를 제외합니다.", "정설 슬로프는 보장, 슬로프 밖(오프피스트)는 제외"],
        ["기존 질환 및 임신·출산", "보험사에 서면으로 확인", "JNTO는 여행자 보험이 임신·출산 관련 진료를 보장하지 않으며, 임신·출산 관련 진료는 비용이 많이 들 수 있다고 안내합니다.", "보장하지 않음(기존 질환, 출산 관련 진료)"],
      ],
    },
    note: (
      <>
        마지막 확인: {LAST}. 출처:{" "}
        <a href={MOFA_NOMAD_URL} target="_blank" rel={PLAIN_REL}>외무성, 디지털 노마드</a>,{" "}
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>JNTO, 몸이 아플 때 안내</a>,{" "}
        <a href={JTA_URL} target="_blank" rel={PLAIN_REL}>관광청</a>,{" "}
        <a href={SW_PLAN_URL} target="_blank" rel={PLAIN_REL}>safetywing.com/nomad-insurance</a>,{" "}
        <a href={SW_FAQ_URL} target="_blank" rel={PLAIN_REL}>SafetyWing FAQ</a>. 스키나 스노보드를 탄다면 보험사별 정설 슬로프,
        슬로프 밖(오프피스트), 구조 관련 문구를{" "}
        <Link href="/ko/guides/money/japan-ski-travel-insurance">일본 스키 여행자보험 추천</Link> 가이드에 정리했습니다.
      </>
    ),
    cta: "SafetyWing 의료비 보장 확인하기 →",
  },
  hospitals: {
    label: "병원에서",
    h2: "외국인도 일본 병원에서 여행자보험을 쓸 수 있을까?",
    paras: [
      <>
        네. 일본의 병원과 진료소는 외국인 여행자도 진료하며, 민간 여행자 보험은 보험사가 병원에 진료비를 직접 지급하거나, 여행자가 먼저 결제한 뒤 보험금을 청구하는 방식으로 처리합니다. JNTO는 일부 보험사가 먼저 결제하도록 요구한다고 안내합니다. SafetyWing은 먼저 결제한 뒤 보험금을 청구하는 방식이며, 요청하면 병원 직접 청구로 처리할 수 있습니다.
      </>,
      <>
        JNTO의{" "}
        <a href={JNTO_MI_URL} target="_blank" rel={PLAIN_REL}>의료기관 검색</a> 페이지에서 지원 언어와 사용 가능한 카드를 기준으로 병원을 찾을 수 있으며, Japan
        Visitor Hotline(050-3816-2787)은 연중무휴 24시간 영어, 중국어, 한국어로 안내합니다. 구급차는 119로 부르세요. {CHK} 확인.
      </>,
    ],
  },
  ski: {
    label: "스키 여행",
    h2: "일본 여행자보험으로 스키도 보장될까?",
    paras: [
      <>
        정설 슬로프만 보장하는 경우가 많습니다. SafetyWing FAQ에 따르면 스키와 스노보드는 보장되지만, 슬로프 밖(오프피스트)나 현지 스키 학교 또는
        현지 관할 기관의 안내에 어긋나는 경우는 보장되지 않습니다. 스키 여행 전에는 어느 보험이든 정설 슬로프, 슬로프 밖(오프피스트), 수색·구조 세
        항목을 확인하세요. {CHK} 확인.
      </>,
      <>
        니세코, 하쿠바, 노자와에 간다면{" "}
        <Link href="/ko/guides/money/japan-ski-travel-insurance">일본 스키 여행자보험 추천</Link> 가이드에서 이 문구를 보험사별로
        비교했습니다.
      </>,
    ],
  },
  timing: {
    label: "가입 시기",
    h2: "외국인도 일본에 도착한 뒤 여행자보험에 가입할 수 있을까?",
    paras: [
      <>
        네. JNTO는 일본 입국 후 가입한 민간 의료보험으로도 체류 중 충분히 보장받을 수 있고, 의료비를 최대 ¥10 million까지 보장하는
        보험이 있다고 안내합니다. SafetyWing은 이미 출국했는지와 관계없이 가입할 수 있습니다. 보험이 시작되기 전에 생긴 질병이나 부상은
        보장되지 않습니다. {CHK} 확인.
      </>,
      <>
        여행 취소 보장을 원한다면 호텔이나 투어를 예약할 때 보험에 가입하세요. 보험이 시작된 뒤에 일어난 일만 보장되기 때문입니다. 그렇지
        않다면 출국 전에 가입해 항공편과 도착하는 날까지 보장받으세요.
      </>,
    ],
  },
  data: {
    label: "출국 전에",
    h2: "보험사 고객 지원에 연락하려면 모바일 데이터가 필요할까?",
    para: (
      <>
        네, 있으면 도움이 됩니다. SafetyWing의 고객 지원은 실시간 채팅으로 제공되며, 보험금도 온라인으로 청구할 수 있으며, JNTO의 의료기관
        검색도 웹페이지입니다. 일본에 도착하기 전에 eSIM을 설치해 두면 공항에서부터 둘 다 이용할 수 있습니다.
      </>
    ),
    lead: "여행에 쓸 일본 eSIM:",
  },
  faqHeading: "일본 여행자보험 자주 묻는 질문",
  faq,
  related: [
    { href: "/ko/guides/money/best-travel-insurance-japan", title: "일본 여행자 보험 추천 2026: 가격·보장 비교" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "일본 여행 SafetyWing vs Heymondo(영어)" },
    { href: "/ko/guides/money/japan-ski-travel-insurance", title: "일본 스키 여행자보험 추천 2026: 스노보드, 오프피스트, 가족 여행" },
    { href: "/ko/guides/money/japan-travel-budget", title: "일본 여행 경비 하루 얼마? 2026 하루 예산·교통비 정리" },
    { href: "/guides/money", title: "일본 돈·결제 가이드 전체(영어)" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoJapanTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  return (
    <JapanTravelInsuranceIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="출국 전에"
          heading="출국 전에: 모바일 데이터와 공항 열차"
          intro="보험은 여행 중 문제가 생겼을 때를 위한 것이고, 아래 상품은 일본에 도착하는 날을 위한 것입니다. 보험사 고객 지원 전화와 JNTO 병원 검색에 쓸 모바일 데이터, 그리고 좌석 지정이 가능한 공항 열차입니다."
          items={insuranceTripPrepItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 보기 →",
              why: "보험사 고객 지원 전화, JNTO 병원 검색, 청구용 사진 전송 모두 도착한 순간부터 모바일 데이터가 필요합니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 확인 →",
              why: "나리타 도착 시 도쿄·신주쿠·요코하마까지 지정석으로 이동할 수 있으며, 보험과 함께 출발 전에 결제할 수 있습니다.",
            },
            {
              label: "게이세이 스카이라이너 승차권",
              ctaLabel: "스카이라이너 승차권 확인 →",
              why: "숙소가 우에노나 아사쿠사 쪽이라면 나리타에서 더 빨리 가는 열차입니다.",
            },
            {
              label: "JR 하루카 공항 특급 승차권",
              ctaLabel: "하루카 승차권 확인 →",
              why: "간사이 공항 도착: 교토, 신오사카, 덴노지까지 가는 JR 열차입니다. 클룩 상품 페이지에는 단기 체류 도장을 받은 일본 국적이 아닌 여권 소지자에게만 판매한다고 적혀 있습니다.",
            },
          ])}
        />
      }
    />
  );
}
