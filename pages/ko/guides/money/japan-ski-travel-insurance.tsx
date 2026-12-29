import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import SkiInsuranceIntl, { type SkiInsuranceCopy } from "../../../../components/SkiInsuranceIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel, monthLabel } from "../../../../lib/i18n";
import { withKlookLocale } from "../../../../lib/klook-locale";
import {
  galaNaebaSkiDayTripTokyo,
  hakubaHapponeBusLiftRental,
  hakubaSkiResortDayTourTokyo,
  hakubaSkiSnowboardRental,
  karuizawaSkiSnowDayTour,
  nisekoHirafuLiftPassBusTour,
  nisekoSkiSnowboardRental,
  spicyHakubaSkiRental,
  teineAllInclusiveSkiDayTrip,
} from "../../../../lib/klook-links";

/**
 * Korean edition of /guides/money/japan-ski-travel-insurance (task jtk-20261215-TR01). The same
 * sections, tables, figures, check dates, SafetyWing link and Klook products as the English page
 * (rewritten 13 Dec 2026, R05); the layout is components/SkiInsuranceIntl.tsx.
 *
 * Title: "일본 스키 여행자보험" is the Naver / Google Korea phrasing for this search, with "여행자 보험
 * 추천" in the body and FAQ (checked when the task was written, 14 Dec 2026). Insurance terms are the
 * usual Korean ones: 해외 의료비, 구조·수색 비용, 긴급 의료 이송, 특약.
 *
 * R06 (29 Dec 2026): as on the English page — a three-sentence quick answer, a snowboarding section with a by-plan
 * table, a new "buy after departure" section (table, steps, what to carry), the Klook buttons moved into "다음에
 * 예약할 것", and FAQs 1, 2 and 5 rewritten (the cost question gave way to buying after arriving in Japan).
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/japan-ski-travel-insurance";

const SW = dateLabel("2026-12-13", LOCALE);
const R06 = dateLabel("2026-12-29", LOCALE);
const R02 = dateLabel("2026-12-06", LOCALE);
const R05 = dateLabel("2026-12-13", LOCALE);
const LAST = dateLabel("2026-11-28", LOCALE);
const R04 = dateLabel("2026-11-20", LOCALE);
const CHECKED = dateLabel("2026-10-25", LOCALE);
const CAA_URL = "https://www.caa.go.jp/policies/policy/consumer_safety/caution/caution_074";
const JNTO_MEDICAL_URL = "https://www.jnto.go.jp/emergency/eng/mi_guide.html";

const L = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "일본 스키 여행자보험 추천 2026: 스노보드, 오프피스트, 가족 여행";
const H1 = "일본 스키 여행자보험 추천(2026): 스노보드, 오프피스트, 홋카이도 가족 스키 여행";
const DESC =
  "일본 스키 여행자보험 추천: SafetyWing, World Nomads, Heymondo를 스노보드, 오프피스트, 구조·수색 비용, 홋카이도 가족 스키 여행 기준으로 비교합니다.";

const faq = [
  {
    q: "일본 스키 여행에 맞는 여행자 보험 추천은 무엇인가요?",
    a: `일본 스키 여행에 맞는 여행자 보험은 정규 코스(온피스트) 스키와 스노보드를 보장 활동으로 명시하고, 긴급 의료 이송을 US$100,000 이상 보장하는 보험입니다. JNTO가 공개한 치료와 귀국 항공편 사례는 ¥7.5 million(750만 엔)과 ¥10 million(1,000만 엔)이었습니다. SafetyWing Nomad Insurance Essential(4주 US$62.72, 10~39세)은 정규 코스 스키와 스노보드를 기본 보장하고 평생 한도 US$100,000의 긴급 의료 이송을 포함하지만, 오프피스트, 헬리스키, 구조·수색은 보장하지 않습니다. 스키장 경계 안의 오프피스트는 World Nomads의 미국 거주자용 Standard 플랜이, 백컨트리 게이트는 Explorer 플랜이 명시합니다. ${R06} 확인.`,
  },
  {
    q: "일본에서 스노보드를 타다 다치면 여행자 보험이 적용되나요?",
    a: `표시된 코스라면, 스노보드를 명시한 모든 플랜에서 적용됩니다. SafetyWing Essential과 World Nomads는 스노보드를 스키와 같은 조건으로 넣고 있으며, 종목에 필요한 헬멧을 착용해야 합니다. 파크 라이딩에서 둘이 갈립니다. SafetyWing은 스노보드 점프와 트릭에 28일당 US$10의 Adventure Sports Add-On(구독형 플랜만)이 필요하고, World Nomads는 터레인 파크를 Explorer 플랜에 넣고 있습니다. 스키장 경계 안의 오프피스트는 World Nomads Standard와 Explorer만, 백컨트리는 Explorer만 명시합니다. Heymondo의 해외여행 플랜 페이지에는 스노보드가 명시되어 있지 않습니다. 호주, 싱가포르, 영국에서 파는 많은 보험은 스노보드를 가입할 때 고르는 겨울 스포츠 특약으로 팝니다. ${R06} 확인.`,
  },
  {
    q: "일본에서 오프피스트나 백컨트리 스키도 보장되나요?",
    a: `일부 플랜만 보장합니다. World Nomads의 미국 거주자용 Standard 플랜은 스키장 경계 안의 오프피스트 스키와 스노보드를 보장하고, 백컨트리(스키장 경계 밖)와 헬리콥터·설상차 이동은 Explorer와 Epic 플랜만 명시합니다. SafetyWing은 모든 플랜에서 오프피스트를 제외하며, US$10의 Adventure Sports Add-On을 더해도 오프피스트와 헬리스키는 제외 대상으로 남습니다. 니세코의 백컨트리는 스키장 게이트로만 들어갈 수 있고, 닫힌 게이트나 로프 아래로 나가면 니세코 룰 위반이며, 경계 밖 구조 비용은 최소 ¥100,000이 청구됩니다. 보험사 ${SW} 확인, 니세코 룰 ${LAST} 확인.`,
  },
  {
    q: "홋카이도 가족 스키 여행에는 어떤 스키 보험이 좋나요?",
    a: `정규 코스에서 타는 가족이라면 SafetyWing Nomad Insurance Essential입니다. 성인 1명당 생후 14일~9세 어린이 1명(그룹당 최대 2명)이 추가 비용 없이 포함되므로, 성인 2명과 어린 자녀 2명이면 성인 2명분만 내며 10~39세는 1인 4주 US$62.72부터입니다. 정규 코스 스키와 스노보드는 보장되지만 구조·수색과 오프피스트는 보장되지 않고, 그룹 구성원은 가입 시점에만 추가할 수 있습니다. 백컨트리 게이트로 나갈 10대 자녀가 있다면 World Nomads의 미국 거주자용 가족 플랜이 69세 이하 성인 1~2명과 25세 미만 피부양 자녀 최대 7명을 보장하며, 백컨트리는 Explorer 플랜입니다. 보험사 ${SW} 확인.`,
  },
  {
    q: "일본에 도착한 뒤에도 스키 보험에 가입할 수 있나요?",
    a: `네, 여기서 비교한 세 보험사 모두 가능하지만, 보장이 항상 바로 시작되지는 않습니다. SafetyWing은 이미 해외에 있든 없든 언제든 가입할 수 있다고 밝히고 있으며, Essential의 보장은 본국을 떠난 시점부터 시작됩니다. World Nomads의 미국 거주자용 플랜은 가입 다음 날 현지 시각 오전 12시 1분부터 적용되므로, 첫 스키 날 최소 하루 전에 가입하세요. Heymondo는 "Already abroad"에 체크하게 하며, 가입 시점부터 72시간의 대기 기간이 적용됩니다. 특약과 가족 구성원은 모두 가입할 때 추가하세요. SafetyWing은 이미 시작된 보험에 특약을 추가할 수 없습니다. ${R06} 확인.`,
  },
];

const copy: SkiInsuranceCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 스키 여행자보험" }],
  eyebrow: "",
  heroSubtitle: (
    <>
      정규 코스 스키는 거의 모든 보험에서 기본 보장입니다. 하지만 니세코나 하쿠바의 게이트를 하나 지나면 모든 일반 보험의 보장
      범위를 벗어나고, 공개된 기준에 따라 ¥100,000의 구조 비용이 청구됩니다.
    </>
  ),
  badges: [],
  notAdvice: (
    <>
      <strong>보험 상담이 아닙니다.</strong> 이 글은 {CHECKED}에 각 보험사가 직접 공개한 약관과 보장 안내 페이지를 바탕으로
      정리한 일반 정보입니다. 보장 내용과 가격은 나이, 거주 국가, 여행 기간, 플랜에 따라 다르고 약관 문구도 바뀝니다. 가입 전에
      본인 견적에 첨부된 약관을 읽고, 애매한 부분은 서면으로 확인하세요. 이 페이지의{" "}
      SafetyWing 링크와
      클룩 링크를 포함한 일부 링크는 제휴 링크이며, 저희가 소액의 수수료를 받을 수 있지만 이용자가 내는 금액은 달라지지 않습니다.{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>전체 고지 사항(영어) →</Link>
    </>
  ),
  quick: {
    label: "핵심 요약",
    answer: (
      <>
        <strong>일본 스키 여행자보험</strong>은 정규 코스 스키와 스노보드를 명시하고 <strong>긴급 의료 이송을 US$100,000
        이상</strong> 보장하는 것을 고르세요. JNTO가 공개한 치료와 귀국 항공편 사례는 <strong>¥7.5 million(750만 엔)과 ¥10
        million(1,000만 엔)</strong>이었습니다.{" "}
        <strong>SafetyWing Nomad Insurance Essential</strong>(<strong>4주 US$62.72</strong>, 10~39세)은 정규 코스 스키와
        스노보드를 기본 보장하고, 본국을 떠난 뒤에도 가입할 수 있으며, 오프피스트, 헬리스키, 구조·수색은 제외합니다({R06} 확인).{" "}
        스키장 경계 안의 오프피스트는 <strong>World Nomads</strong>의 미국 거주자용 Standard 플랜이 <strong>US$400,000</strong>의
        긴급 이송과 함께 명시하고, 백컨트리 게이트는 Explorer 플랜만 명시하며, 니세코에서 그곳의 구조를 받으면{" "}
        <strong>최소 ¥100,000</strong>이 청구됩니다.
      </>
    ),
    stats: [
      ["정규 코스 스키·스노보드", "보장됨, 헬멧 착용 필요"],
      ["오프피스트·백컨트리", "특약이 아니라 플랜에 따라 다름"],
      ["니세코 백컨트리 구조", "¥100,000부터 본인 부담"],
      ["스키를 명시한 가장 싼 보험", "4주 US$62.72"],
    ],
    swCta: "SafetyWing 견적 보기 →",
  },
  compare: {
    label: "보험사 비교",
    h2: "일본 스키 여행자보험, 어떤 보험이 좋을까?",
    intro: (
      <>
        정규 코스에서 탄다면 SafetyWing Essential이 공개 가격(4주 US$62.72)이 있는 플랜 중 스키와 스노보드를 기본 보장으로 명시한 가장
        싼 플랜입니다. 스키장 경계 안의 오프피스트는 World Nomads Standard, 백컨트리 게이트는 World Nomads Explorer입니다. 표의 모든
        칸은 보험사가 직접 공개한 문구나 수치이며, 보장 안내 페이지에 명시되지 않은 항목은 별도로 표시했습니다.
      </>
    ),
    table: {
      headers: ["플랜", "스키: 기본 보장 또는 특약", "오프피스트·백컨트리·헬리스키", "구조·수색·긴급 이송", "스키 장비(본인 소유·대여)", "리프트권", "나이"],
      rows: [
        ["결론", "SafetyWing과 World Nomads는 스키를 기본적으로 보장합니다. Heymondo의 해외여행 플랜 페이지에는 스키가 명시되어 있지 않습니다.", "World Nomads만 명시합니다. Standard는 스키장 경계 안, Explorer는 백컨트리까지입니다.", "구조·수색 한도를 명시한 곳은 Heymondo뿐이며, SafetyWing Essential에는 없습니다.", "장비 한도를 명시한 곳은 World Nomads뿐입니다(US$1,000~3,000).", "리프트권 환급을 명시한 곳은 World Nomads Explorer와 Epic뿐입니다.", "SafetyWing Essential은 69세까지, Heymondo는 29일 이하 여행 기준 69세까지입니다."],
        ["SafetyWing Nomad Insurance Essential", "기본 보장: 스키와 스노보드가 보장 활동 목록에 있으며, 종목에 필요한 헬멧을 착용해야 합니다. 점프와 트릭는 28일당 US$10의 Adventure Sports Add-On이 필요합니다(구독형 플랜만).", "제외: \"오프피스트 및/또는 현지 스키 학교나 현지 관할 기관의 안내에 어긋나는 경우 보장하지 않음\". 특약을 더해도 오프피스트와 헬리스키는 제외됩니다.", "헬리콥터를 포함한 구조·수색은 보장하지 않습니다. 가장 가까운 적절한 병원까지의 긴급 의료 이송은 평생 한도 US$100,000입니다.", "스키 장비 항목은 따로 없습니다. 위탁 수하물 분실은 기간당 US$3,000, 품목당 US$500까지입니다.", "보장 안내에 없습니다.", "가입 시 생후 14일~69세. 성인 1명당 생후 14일~9세 어린이 1명(그룹당 2명)은 추가 비용이 없습니다."],
        ["SafetyWing Nomad Insurance Complete", "기본 보장: 특약 없이 스포츠가 보장되며, 프로 활동과 고위험 활동은 제외됩니다.", "FAQ에 언급이 없습니다. 스키장 밖에서 하는 겨울 스포츠 중의 구조·수색은 보장되지 않습니다.", "공인 스키장 또는 그에 준하는 겨울 스포츠 리조트에서의 구조·수색이 긴급 이송 보장 안에 포함됩니다. FAQ에 별도 한도는 없습니다.", "수하물 분실은 품목당 US$500, 평생 US$6,000까지이며 스키 장비 항목은 따로 없습니다.", "FAQ에 없습니다.", "64세 미만 가입 가능, 12개월 약정."],
        ["World Nomads Standard(미국 거주자)", "기본 보장: 모든 플랜에서 스키(헬리스키, 스노블레이드 포함)와 스노보드를 보장합니다.", "스키장 경계 안의 정규 코스와 오프피스트. 활동 목록에 \"heli\"도 있습니다. 경계 밖 백컨트리와 그곳까지의 헬리콥터·설상차 이동은 이 플랜에 없습니다.", "긴급 이송 최대 US$400,000, 긴급 의료비 최대 US$125,000.", "가방, 전자기기, 장비 최대 US$1,000. 관리하지 않고 둔 장비와 사용 중 파손은 보장되지 않습니다.", "아니요: 리프트권 환급은 Explorer와 Epic만 해당합니다.", "가족 플랜: 가입 시 69세 이하 성인 1~2명, 25세 미만 피부양 자녀 최대 7명."],
        ["World Nomads Explorer(미국 거주자)", "Standard에 더해 트릭, 프리스타일, 점프, 레이싱, 터레인 파크.", "백컨트리, 스키장 경계 밖, 알파인 스키 투어링, 그리고 헬리콥터·설상차 이동.", "긴급 이송 최대 US$500,000, 긴급 의료비 최대 US$150,000(Epic: US$700,000 / US$250,000).", "최대 US$2,000(Epic: US$3,000).", "예: 스키장 슬로프의 50% 이상이 연속 8시간 이상 폐쇄되면 여행 중단(Trip Interruption) 보장으로 환급됩니다.", "Standard와 같으며, 70세 이상은 별도 상품 Silver Nomads입니다."],
        ["Heymondo 해외여행(단기)", "명시되어 있지 않습니다. 기본 목록에는 스키장 안의 썰매가 있고, Adventure sports 특약 목록에는 다운힐 스키가 없습니다.", "플랜 페이지에 언급이 없으므로 보장 여부가 확인되지 않은 항목으로 보세요.", "여행 중 조난 시 구조·수색 최대 US$10,000, 해외 의료비 최대 US$10,000,000.", "수하물 최대 US$2,500이며 스키 장비 항목은 따로 없습니다.", "플랜 페이지에 없습니다.", "29일 이하 여행은 69세까지, 30일 이상은 49세까지."],
        ["Heymondo 연간(미국 거주자, Gallagher)", "기본 보장: 다운힐 스키, 크로스컨트리 스키, 스노보드가 포함 활동에 명시되어 있습니다.", "플랜 페이지에 언급이 없습니다.", "본인 실력 범위 안의 활동 중 공식 수색·구조 활동 1회 최대 US$5,000, 해외 의료비 최대 US$100,000.", "수하물 도난·파손 최대 US$2,000이며 스키 장비 항목은 따로 없습니다.", "플랜 페이지에 없습니다.", "플랜 페이지에 없습니다."],
      ],
    },
    note: (
      <>
        최종 확인: {R05}(World Nomads 가족 플랜 나이 조건은 {R02}). 출처: SafetyWing FAQ(https://safetywing.com/nomad-insurance/faq)와
        보장 안내(https://safetywing.com/nomad-insurance/policy), World Nomads 스키·스노보드 페이지
        (https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance)와 가족 플랜 페이지
        (https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family), Heymondo 해외여행 플랜
        (https://heymondo.com/travel-insurance-international/)과 미국 연간 플랜(https://heymondo.com/usa/gallagher/annual-travel-insurance/).
        World Nomads 수치는 미국 거주자 기준입니다. 보장 내용은 거주 국가와 약관 버전에 따라 다르므로 본인 견적에 첨부된 약관이
        기준입니다.
      </>
    ),
    swCta: "SafetyWing 스키 보험 견적 보기 →",
    sameDayHeading: "보험을 정했다면, 같은 날짜의 리프트권, 장비 대여, 이동편 예약",
    sameDayCards: [
      { kind: "리프트＋렌털", label: "니세코 리프트권＋스키 장비 대여·배송", ctaLabel: "니세코 리프트＋렌털 보기 →", why: "히라후·하나조노 공통 리프트권과 스키 또는 스노보드 세트입니다. 이용 전날 대여점에 전화하면 니세코 숙소로 장비를 배달해 줍니다." },
      { kind: "버스＋리프트＋렌털", label: "하쿠바 핫포오네: 도쿄 왕복 버스＋리프트권＋렌털", ctaLabel: "핫포오네 패키지 보기 →", why: "도쿄 왕복 버스, 핫포오네 리프트권, 스키 또는 스노보드 세트를 한 번에 결제합니다." },
      { kind: "공항 이동", label: "신치토세 공항–니세코 셔틀버스", ctaLabel: "니세코 셔틀 보기 →", why: "신치토세 공항과 니세코를 잇는 직행 버스로, 스키 스키 장비와 1인당 수하물 1개의 운송이 포함됩니다." },
      { kind: "eSIM", label: "클룩 일본 eSIM", ctaLabel: "클룩 eSIM 보기 →", why: "바람 때문에 리프트 운행이 멈추거나, 열차가 늦어지거나, 픽업 시간이 바뀌는 소식은 모두 당일 아침 휴대폰으로 받게 됩니다." },
    ],
    sameDayFootnote: (
      <>
        스키장별 리프트권 가격은 <Link href="/ko/guides/attractions/niseko-lift-ticket">니세코</Link>,{" "}
        <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en">루스츠(영어)</Link>,{" "}
        <Link href="/ko/guides/attractions/hakuba-happo-one-lift-ticket">하쿠바 핫포오네</Link> 리프트권 가이드에 있습니다.
      </>
    ),
  },
  cover: {
    label: "보장 체크리스트",
    h2: "일본 스키 여행자보험은 무엇을 보장해야 할까?",
    intro: (
      <>
        스키와 스노보드를 타다가 다친 경우의 치료비와 긴급 의료 이송을 보장하고, 오프피스트, 헬리콥터 구조, 장비, 리프트권에 대한 규정을 밝히고
        있어야 합니다. SafetyWing Essential은 정규 코스에서의 치료비와 이송을 보장하고 오프피스트와 구조·수색은 제외합니다. 리프트권
        환급과 날씨로 인한 폐쇄는 보장 안내에 없으므로, 어떤 보험이든 가입 전에 보장 여부를 확인하세요.
      </>
    ),
    table: {
      headers: ["보장 항목", "SafetyWing Essential", "SafetyWing Complete", "어느 보험이든 확인할 점"],
      rows: [
        ["결론", "정규 코스 스키와 스노보드 중의 치료비와 긴급 의료 이송을 보장합니다. 구조·수색과 오프피스트는 보장하지 않습니다.", "공인 스키장에서의 구조·수색이 추가됩니다. 단기 여행용이 아니라 12개월 플랜입니다.", "스키가 명시되어 있는지, 오프피스트의 기준은 어디인지, 구조가 별도 보장인지."],
        ["일본에서의 치료비와 긴급 이송", "표시된 코스에서의 스키와 스노보드에 적용됩니다. 가장 가까운 적절한 병원까지의 이송은 평생 한도 US$100,000입니다.", "보장되며, 공인 스키장에서의 구조·수색이 긴급 이송 보장 안에 추가됩니다.", "캐시리스(병원 직접 청구) 서비스가 있는지. JNTO는 진료소가 대체로 현금만 받으며, 보험이 없으면 전액을 청구받을 수 있다고 안내합니다."],
        ["정규 코스 스키와 스노보드", "보장됩니다. 둘 다 보장 활동 목록에 있으며, 종목에 필요한 헬멧 등 안전 장비를 착용해야 합니다.", "보장됩니다. 특약 없이 스포츠가 포함되며, 프로 활동과 고위험 활동은 제외됩니다.", "기본 보장인지, 유료 겨울 스포츠 특약인지. 본국에서 파는 보험은 특약인 경우가 많습니다(다음 표 참고)."],
        ["스노보드 파크: 점프와 트릭", "28일당 US$10의 Adventure Sports Add-On이 있어야 하며, 이 특약에 스키·스노보드 점프, 스키 플라잉, 스키·스노보드 트릭가 명시되어 있습니다. 구독형 플랜만 가능하고 날짜 지정 플랜은 불가합니다.", "특약 없이 스포츠가 보장되며, 프로 활동과 고위험 활동은 제외됩니다.", "점프, 레일, 터레인 파크가 명시되어 있는지, 아니면 \"레크리에이션\" 수준만인지."],
        ["가입 후 스키 보장 추가", "불가: 이미 시작된 보험에는 특약을 추가하거나 뺄 수 없습니다. 기존 보험을 해지하고 특약을 추가해 새로 가입해야 합니다.", "스포츠에 특약이 필요 없습니다.", "겨울 스포츠를 견적 단계에서 골라야 하는지. 호주와 영국의 여러 보험이 그렇습니다(다음 표 참고)."],
        ["스키장 경계 안의 오프피스트", "제외: \"오프피스트는 보장하지 않음\". US$10의 Adventure Sports Add-On에서도 오프피스트는 제외 목록에 남습니다.", "약관을 확인하세요.", "\"오프피스트\"가 표시된 코스 밖을 뜻하는지, 스키장 경계 밖을 뜻하는지. 둘은 서로 다른 기준입니다."],
        ["백컨트리(스키장 게이트 통과)", "제외: 오프피스트는 표시된 구역 밖이나 스키 학교·관할 기관의 안내에 어긋나는 경우를 뜻합니다.", "약관을 확인하세요. 스키장 밖에서 하는 겨울 스포츠 중의 구조·수색은 보장되지 않습니다.", "가이드 동행이 필요한지, 스키장이 닫은 게이트를 \"현지 안내에 어긋나는 경우\"로 보는지."],
        ["헬리콥터 구조 및 수색·구조", "보장되지 않습니다. 제외 항목에 \"헬리콥터에 의한 항공 이송을 포함한\" 구조·수색이 명시되어 있습니다. 병원까지의 긴급 의료 이송은 평생 US$100,000까지 보장됩니다.", "공인 스키장 또는 그에 준하는 겨울 스포츠 리조트에서 보장됩니다. 바다와 스키장 밖에서 하는 겨울 스포츠 중에는 보장되지 않습니다.", "구조·수색이 긴급 의료 이송과 별도로, 자체 한도가 있는 보장 항목인지."],
        ["스키, 보드, 대여 장비 분실·도난", "스키 장비 항목은 따로 없습니다. 위탁 수하물 분실은 기간당 US$3,000, 품목당 US$500까지입니다.", "약관을 확인하세요.", "스키 장비 한도가 있는지, 대여 장비와 방치한 장비도 보장하는지."],
        ["부상 후 쓰지 못한 리프트권이나 스키 강습", "보장 안내에 없습니다. 약관을 확인하세요.", "약관을 확인하세요.", "쓰지 못한 리프트권, 장비 대여, 강습의 일할 환급이 있는지."],
        ["악천후로 인한 코스·리프트 폐쇄", "보장 안내에 없습니다. 약관을 확인하세요.", "약관을 확인하세요.", "코스 폐쇄(적설 부족이나 날씨)가 보장 항목인지, 언제부터 적용되는지."],
      ],
    },
    note: (
      <>
        최종 확인: {R02}. 출처: SafetyWing Essential 보장 안내(https://safetywing.com/nomad-insurance/policy)와
        FAQ(https://safetywing.com/nomad-insurance/faq). 보장 내용은 거주 국가와 약관 버전에 따라 다르며, 본인 견적에 첨부된 약관이
        기준입니다.
      </>
    ),
    cta: "SafetyWing 스키 보장 확인하기 →",
  },
  injuries: {
    label: "부상과 비용",
    h2: "일본 스키장에서 흔한 부상과 비용은?",
    intro: (
      <>
        소비자청이 공개한 전국스키안전대책협의회의 2022/23 시즌 보고서에 따르면, 일본 스키장 부상의 약 80%는 혼자 넘어지면서 발생합니다. 스키는 다리 염좌, 스노보드는 팔이나 어깨 골절이 가장 많습니다. 큰 비용은 귀국 항공편(JNTO 사례 ¥7.5~10 million,
        즉 750만~1,000만 엔)과 정규 코스 밖 구조(니세코 ¥100,000부터)이며, 이 둘은 서로 다른 보장 항목이 필요합니다.
      </>
    ),
    table: {
      headers: ["상황", "공개된 수치", "보험에 필요한 보장"],
      rows: [
        ["결론", "부상 10건 중 약 8건은 스스로 넘어진 경우이며, JNTO 사례에서 귀국 항공편을 포함한 비용은 ¥7.5~10 million이었습니다", "치료비와 US$100,000 이상의 긴급 의료 이송, 그리고 표시된 코스를 벗어난다면 별도의 구조 보장."],
        ["스키: 혼자 넘어짐", "혼자 넘어져 발생한 부상 중 염좌 58.1%, 다리 부위 74.0%", "무릎과 다리 부상은 치료비 보장 항목에 해당합니다. 귀국 후 통원 치료와 물리치료 보장도 확인하세요."],
        ["스노보드: 혼자 넘어짐", "혼자 넘어져 다친 부상 중 골절 45.8%, 팔·어깨 부위 69.8%", "손목이나 쇄골 골절은 엑스레이, 깁스, 항공편 변경으로 이어지는 경우가 많습니다. 치료비와 함께 여행 중단 보장도 확인하세요."],
        ["넘어질 때의 머리 부상", "스노보드 10.9%, 스키 5.9%", "SafetyWing은 헬멧을 포함한 적절한 안전 장비를 쓰지 않아 생긴 비용을 제외합니다. 보드를 빌릴 때 헬멧도 함께 빌리세요."],
        ["병원 치료와 귀국 항공편(JNTO 사례)", "¥7.5 million(갈비뼈 골절, 19일) / ¥10 million(심근경색, 45일)", "진료소는 대체로 현금만 받습니다. 캐시리스(병원 직접 청구) 서비스가 있으면 현장에서 내지 않아도 됩니다."],
        ["니세코 경계 밖 구조", "최소 ¥100,000", "치료비가 아니므로 구조·수색 보장이 명시되어 있어야 합니다. SafetyWing Essential은 구조·수색을 제외합니다."],
        ["하쿠바 핫포오네 패트롤 구조", "구조 대원 1명당 시간당 ¥20,000, 설상차 1대당 시간당 ¥50,000", "핫포오네 이용 약관 기준이며, 역시 치료비가 아니라 구조 비용입니다."],
        ["현 소속 헬리콥터 구조(사이타마현 산악 지역)", "5분당 ¥8,000. 과거 평균 구조 시간은 약 1시간(약 ¥96,000)", "나가노현(하쿠바, 노자와, 시가코겐)은 현재 소방·경찰 구조 비용을 개인에게 청구하지 않으며, 민간 구조대는 따로 청구합니다."],
      ],
    },
    note: (
      <>
        최종 확인: {R05}(핫포오네 이용 약관과 나가노현 답변은 {R04}). 출처: 소비자청 2023년 12월 26일 공지(전국스키안전대책협의회
        2022/2023 시즌 보고서 인용, {CAA_URL}), JNTO({JNTO_MEDICAL_URL}, 사례 출처는 Tokio Marine International Assistance),
        https://www.niseko.ne.jp/en/niseko-rules/, 핫포오네 이용 약관(happo-one.jp, 2020년 11월 21일 시행),
        https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html,
        https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html. 비율은 참여 스키장이 보고한 부상 중의
        비율이며, 다칠 확률이 아닙니다.
      </>
    ),
  },
  buyChecks: {
    label: "가입 전 확인",
    h2: "일본 스키 보험 가입 전에 무엇을 확인해야 할까?",
    intro: (
      <>
        돈을 내기 전에 제외 조건 다섯 가지를 확인하세요: 오프피스트, 백컨트리 게이트, 헬리스키, 음주, 헬멧. SafetyWing에서는 다섯 가지
        모두 스키 보험금 지급이 거절되는 사유가 될 수 있습니다. 오프피스트와 헬리스키는 US$10 특약을 더해도 제외되고, 음주 상태나
        적절한 안전 장비 없이 다친 경우는 기본 플랜에서 제외됩니다.
      </>
    ),
    table: {
      headers: ["확인 항목", "일본에서 중요한 이유", "SafetyWing Essential 약관 문구"],
      rows: [
        ["결론", "스키·스노보드 명시, 오프피스트 정의, 구조 보장 명시, 특약은 가입 시 선택, 헬멧 착용, 음주 상태가 아닐 것.", "정규 코스 스키와 스노보드는 기본 보장이며, 오프피스트, 헬리스키, 구조·수색은 제외됩니다."],
        ["스키는 기본 보장인가, 특약인가?", "호주, 싱가포르, 영국의 많은 보험은 겨울 스포츠를 가입할 때 골라야 하는 옵션으로 팝니다.", "기본 보장: 스키와 스노보드가 보장 목록에 있습니다. 점프와 트릭는 28일당 US$10 특약이 필요합니다(구독형 플랜만)."],
        ["오프피스트는 어디부터인가?", "일본의 나무 사이 파우더 코스는 스키장 안이지만 표시된 코스 밖인 경우가 많습니다.", "오프피스트는 \"표시된 구역 밖이나 스키 학교·관할 기관의 안내에 어긋나는 경우\"이며, 특약을 더해도 제외됩니다."],
        ["백컨트리 게이트와 폐쇄 구역", "니세코, 하쿠바, 노자와는 게이트로만 백컨트리에 들어갈 수 있습니다. 닫힌 게이트로 나가거나 로프 아래로 나가면 스키장 규칙 위반입니다.", "스키 학교나 현지 관할 기관의 안내에 어긋나는 스키는 제외됩니다."],
        ["헬리스키와 캣스키", "홋카이도와 나가노에서 가이드 동행 당일 투어로 판매됩니다.", "헬리스키는 특약을 더해도 제외됩니다. World Nomads는 Explorer에서 헬리콥터와 설상차 이동을 명시합니다."],
        ["음주", "애프터 스키는 니세코나 하쿠바 저녁 일정의 일부입니다.", "음주 또는 약물의 영향으로 발생한 부상은 제외됩니다."],
        ["헬멧과 안전 장비", "니세코 룰은 백컨트리에 들어가는 모든 사람에게 헬멧 착용과 눈사태 비컨 휴대를 요구합니다.", "종목에 필요한 \"헬멧 등\" 안전 장비를 착용해야 하며, 적절한 안전 장비를 쓰지 않아 생긴 비용은 제외됩니다."],
        ["구조·수색이 보장 항목으로 명시되어 있는가", "니세코는 백컨트리 구조에 ¥100,000부터 청구하고, 사이타마현은 헬리콥터 구조에 5분당 ¥8,000을 청구합니다.", "Essential: 헬리콥터를 포함해 제외. Complete: 공인 스키장에서 보장, 스키장 밖에서 하는 겨울 스포츠 중에는 보장되지 않음."],
        ["거주 국가", "같은 브랜드라도 국가마다 다른 보험을 팝니다. 위의 World Nomads 스키 수치는 미국 거주자 기준입니다.", "전 세계에서 같은 보험을 팝니다. 견적에 첨부된 보장 안내를 읽으세요."],
      ],
    },
    note: (
      <>
        최종 확인: {R05}. 출처: https://safetywing.com/nomad-insurance/policy, https://safetywing.com/nomad-insurance/faq,
        https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance,
        https://www.niseko.ne.jp/en/niseko-rules/, https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html. 호주, 싱가포르,
        영국, 미국 보험이 스키를 어떻게 파는지는 아래 국가별 표에 있습니다.
      </>
    ),
    cta: "SafetyWing 스키 약관 확인하기 →",
  },
  country: {
    label: "국가별",
    h2: "본국에서 가입한 여행자 보험으로 일본 스키가 보장될까?",
    intro: (
      <>
        특약이 없으면 보장되지 않는 경우가 많습니다. 아래 호주, 싱가포르, 영국 보험은 모두 스키와 스노보드를 가입할 때 골라야 하는
        별도의 겨울 스포츠 옵션으로 팔며, 대부분 오프피스트를 스키장 경계 안으로 제한하거나 제외합니다.
      </>
    ),
    table: {
      headers: ["국가", "보험사·옵션", "스키 보장 판매 방식", "오프피스트"],
      rows: [
        ["결론", "호주, 싱가포르, 영국: 유료 특약. 미국: 플랜마다 다름.", "스키와 스노보드는 보통 별도의 겨울 스포츠 옵션이며, 나중이 아니라 가입할 때 추가합니다.", "대개 제외되거나 스키장 경계 안에서만 보장됩니다."],
        ["호주", "Allianz Partners Australia — Snow Pack", "\"일반 플랜은 겨울 스포츠 활동 참여를 보장하지 않는다.\" Snow Pack은 Comprehensive, Multi Trip, Domestic 플랜의 옵션이며, 겨울 스포츠 장비, 부상 후 쓰지 못한 리프트권·대여·강습, 적설 부족으로 24시간 넘게 리프트가 멈춘 경우를 추가합니다.", "제외: \"오프피스트나 백컨트리로 가는\" 활동. 보장은 스키장 경계 안의 표시되고 열려 있는 슬로프에 한합니다."],
        ["호주", "Fast Cover — Snow Sports Plus", "\"견적 단계에서 겨울 스포츠를 선택해야 한다\", 선택하지 않으면 \"보장되지 않는다\". 본인 장비, 부상 후 선불 리프트권, 스키장 전체 리프트가 24시간 넘게 멈춘 경우를 추가합니다.", "오프피스트, 백컨트리, 캣스키, 헬리스키는 전문 겨울 스포츠 강사와 함께할 때만."],
        ["싱가포르", "MSIG TravelEasy Flex — Adventurous Activities Cover", "겨울 스포츠는 선택 사항인 Adventurous Activities Cover(33조)로 보장하지 않으면 제외됩니다. 스키와 스노보드를 포함한 스포츠 장비는 별도 보장 항목이지만, 사용 중에는 제외됩니다.", "제외: 스키와 스노보드는 오프피스트, 정설되지 않은 구역, 순찰하지 않는 구역이 아닐 때만 보장됩니다."],
        ["영국", "Post Office — Winter sports cover", "\"겨울 스포츠 보장은 스키·스노보드 여행의 필수 특약\"이며 추가 요금이 붙고, 본인 장비나 대여 장비, 스키 패스, 코스 폐쇄, 눈사태 보장이 포함됩니다.", "\"스키장 경계 안이고 인정된 구역이라면\" 보장."],
        ["영국", "Staysure — Optional Winter Sports Cover", "추가 보험료를 내는 선택 사항이며, Validation Certificate에 표시된 경우에만 적용됩니다. Basic 연간 플랜에서는 가입할 수 없습니다. 스키 장비, 스키 팩, 대여, 코스 폐쇄, 눈사태 항목을 추가합니다.", "스키장 경계 안에서만, 눈사태 위험 3단계 이상 구역은 제외."],
        ["미국", "World Nomads(미국 거주자)", "Standard 플랜에 스키와 스노보드가 포함됩니다. 리프트권 환급과 슬로프 폐쇄 보장은 Explorer와 Epic 플랜만 해당합니다.", "Standard는 스키장 경계 안의 정규 코스와 오프피스트, Explorer 이상은 백컨트리와 헬리콥터·설상차 이동."],
        ["미국", "Allianz Travel Insurance(미국)", "스키 페이지에는 특약 대신 제외 사항이 나와 있습니다. 스키와 보드는 운송사에 위탁한 동안만 보장되며, 따뜻한 날씨로 눈이 녹은 경우는 보장되지 않습니다.", "제외: 표시된 코스 밖이나 헬리콥터로 접근하는 구역에서의 스키·스노보드."],
      ],
    },
    note: (
      <>
        최종 확인: {R04}. 출처: allianz.com.au/travel-insurance/ski-snow-cover.html,
        fastcover.com.au/travel-insurance-for-skiing-and-snowboarding와 Snow Sports PDS 페이지, MSIG TravelEasy Flex 약관
        (msig.com.sg/sites/msig_sg/files/downloads/traveleasy_flex_policy.pdf), postoffice.co.uk/travel-insurance/ski-winter-sports,
        Staysure Signature 약관(2026년 7월, cms-public.staysure.co.uk),
        worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance,
        allianztravelinsurance.com/travel/planning/travel-insurance-for-ski-vacation.htm. 가격은 여행마다 견적을 내므로 싣지
        않았습니다. 문구는 플랜과 약관 버전에 따라 다릅니다.
      </>
    ),
  },
  core: {
    label: "핵심 구분",
    h2: "여행자 보험으로 일본 스키가 보장될까?",
    paras: [
      <>
        표시된 코스에서 타는 스키라면, 생각보다 자주 보장됩니다. 보통 따로 업그레이드를 사야 하는 종목이 아닙니다. SafetyWing의
        Nomad Insurance는 보장 활동 목록에 <strong>스키</strong>와 <strong>스노보드</strong>를 모두 넣고 있으며, 아이스 스케이트,
        썰매, 해발 4,500 m 미만의 빙벽 등반도 포함합니다. World Nomads는 판매하는 모든 플랜에 스키와 스노보드를 넣고 있습니다. 따라서
        확인할 것은 &quot;스키가 보장되는가&quot;가 아니라 <strong>어떤 스키가 보장되는가</strong>입니다.
      </>,
      <>
        놓치기 쉬운 조건이 세 가지 있으며, 셋 다 리뷰어의 의견이 아니라 보험사가 직접 쓴 문구에 있습니다.{" "}
        <strong>정규 코스</strong>: SafetyWing의 목록은 스키와 스노보드가 &quot;오프피스트에서는 보장되지 않는다&quot;고 적고
        있습니다. <strong>헬멧 착용</strong>: 약관은 종목에 필요한 헬멧 등 적절한 안전 장비를 착용하도록 요구하며, 적절한 안전 장비를
        쓰지 않은 사고는 제외합니다. <strong>현지 안내를 따를 것</strong>: 보장 목록은 &quot;현지 스키 학교나 현지 관할 기관의
        안내에 어긋나는&quot; 스키를 제외하며, 일본에서는 막연한 무모함이 아니라 패트롤과 게이트 제도를 뜻합니다.
      </>,
      <>
        세 번째 조건이 실제로 가장 중요합니다. 일본 스키장은 규칙을 공개하고 게이트를 날마다 열고 닫기 때문입니다. 니세코에서 로프
        아래로 나가는 것은 보험 조사 담당자가 여행자 편을 들어 줄 수 있는 애매한 판단이 아니라, 스키장이 공개한 규칙을 어긴 기록이
        남는 행위이며, 이 제외 조항이 바로 그런 경우를 위해 있습니다. 여행 전체의 보장은{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan" style={L}>일본 여행자 보험 추천 가이드</Link>를,
        일본이 여행자 보험 가입을 요구하는지는{" "}
        <Link href="/ko/guides/money/japan-travel-insurance" style={L}>일본 여행자 보험 가입 조건</Link>을 보세요.
        도쿄에서 하루 다녀온다면{" "}
        <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={L}>도쿄에서 갈라 유자와 가는 법</Link>을,
        스키가 아니라 눈놀이라면{" "}
        <Link href="/ko/guides/attractions/tokyo-snow-day-trip" style={L}>도쿄 출발 눈 당일치기</Link> 가이드를 보세요. 삿포로에
        머문다면{" "}
        <Link href="/ko/guides/attractions/sapporo-ski-day-trip" style={L}>삿포로 스키장 당일치기</Link> 가이드에서
        테이네, 키로로, 루스츠를 비교했습니다.
      </>,
    ],
  },
  offPiste: {
    label: "제외 조건",
    h2: "일본에서 오프피스트나 백컨트리 스키도 보장될까?",
    paras: [
      <>
        스키장 경계 안의 오프피스트는 World Nomads의 미국 거주자용 Standard 플랜이 보장하고, 스키장 게이트 너머의 백컨트리는
        Explorer와 Epic 플랜만 보장합니다. SafetyWing은 특약을 더해도 모든 플랜에서 오프피스트를 제외합니다(둘 다 {SW} 확인).
        스키장 안의 폐쇄 구역도 마찬가지입니다. 닫힌 로프나 게이트를 지나 타는 것은 &quot;현지 스키 학교나 현지 관할 기관의 안내에
        어긋나는&quot; 스키이며, SafetyWing은 이를 제외합니다.
      </>,
      <>
        &quot;온피스트냐 오프피스트냐&quot;보다 <strong>스키장 경계 안이냐 밖이냐</strong>로 생각하는 것이 정확합니다. 스키 관련
        문구를 공개한 두 보험사가 실제로 정한 보장 기준이며, 두 회사의 기준은 서로 다릅니다.
      </>,
      <>
        <strong>SafetyWing은 모든 플랜에서 오프피스트를 제외합니다.</strong> 보장 목록에는 스키와 스노보드가 &quot;오프피스트에서는
        보장되지 않는다&quot;고 적혀 있고, 많은 사람이 이 문제를 해결해 준다고 생각하는 Adventure Sports Add-On도 자체 제외 목록에{" "}
        <strong>헬리스키</strong>와 <strong>오프피스트 스키·스노보드</strong>를 분명히 남겨 두고 있습니다. US$10으로 추가되는 것은
        프리스타일, 점프, 스키 플라잉, 트릭이며, 로프 밖 나무 사이 코스는 추가되지 않습니다.
      </>,
      <>
        <strong>World Nomads는 플랜에 따라 나눕니다.</strong> 공개된 활동 목록에서 Standard를 포함한 모든 플랜은 스키와 스노보드를
        &quot;스키장 경계 안의 정규 코스 또는 오프피스트&quot;에서 보장하고, &quot;백컨트리/스키장 경계 밖/알파인 스키
        투어링&quot;과 &quot;헬리콥터/설상차&quot; 이동은 <strong>Explorer</strong> 플랜만 명시합니다. 따라서 여행자들이 홋카이도를 찾는 이유인 일본의 사이드컨트리, 즉 게이트를 통해 들어가는 사이드컨트리를 탈 계획이라면, 나중에 확인할 일이 아니라 가입할 때 그 활동을 보장하는 플랜을 골라야 합니다.
      </>,
      <>
        <strong>Heymondo</strong>는 어디서 가입하느냐에 따라 다릅니다. 미국 거주자에게 Gallagher와 함께 파는 연간 플랜은 다운힐
        스키와 스노보드를 명시하고, 조직된 구조·수색 1회를 US$5,000까지 보장합니다. 해외여행 플랜 페이지는 공개 문구만으로는 판단할 수
        없습니다. 기본 보장에는 스키장 안의 썰매가 있고, Adventure sports 특약 목록에는 래프팅, 캐니어닝, 수심 20 m 미만 다이빙,
        8 m까지의 볼더링, 5,000 m까지의 트레킹이 있지만, 다운힐 스키는 어느 쪽에도 없습니다. 이는 제외와 같지 않으며 여기서도 제외로
        적지 않았지만, 일본 스키 여행이라면 돈을 내기 전에 확인을 받아야 하는 경우라는 뜻입니다. 두 보험의 나머지 차이는{" "}
        <Link href="/guides/money/safetywing-vs-heymondo-japan" hrefLang="en" style={L}>SafetyWing vs Heymondo 비교(영어)</Link>에
        정리했습니다.
      </>,
    ],
  },
  snowboard: {
    label: "스노보더",
    h2: "여행자 보험으로 일본 스노보드도 보장될까?",
    intro: (
      <>
        보험에 명시되어 있다면 표시된 코스에서는 보장됩니다. 스노보드는 스키와 같은 조건으로 다뤄지며, SafetyWing Essential은
        10~39세 기준 4주 US$62.72부터입니다. 일본에서 스노보더가 실제로 하는 세 가지, 즉 파크(점프와 레일), 스키장 안의 나무 사이
        파우더, 백컨트리 게이트에서 플랜이 갈립니다. 표의 모든 칸은 보험사의 문구이며, {R06}에 확인했습니다.
      </>
    ),
    table: {
      headers: ["플랜", "표시된 코스에서의 스노보드", "파크: 점프, 트릭, 터레인 파크", "스키장 경계 안의 오프피스트", "백컨트리 게이트, 헬리콥터·설상차"],
      rows: [
        ["결론", "아래 플랜 중 스노보드를 명시한 모든 플랜에서 보장됩니다.", "SafetyWing은 US$10 특약이 있을 때만, World Nomads는 Explorer에서만.", "World Nomads Standard와 Explorer만 스키장 경계 안에서 명시합니다.", "World Nomads Explorer만 백컨트리를 명시하며, 헬리콥터나 설상차 이동도 포함합니다."],
        ["SafetyWing Essential", "보장됨: 스노보드가 보장 활동 목록에 있으며, 종목에 필요한 헬멧을 착용해야 합니다.", "기본 플랜에는 없습니다.", "제외: \"오프피스트에서는 보장되지 않음\". 공인된 공식 코스에서만 보장됩니다.", "제외되며, 헬리콥터를 포함한 구조·수색도 제외됩니다."],
        ["SafetyWing Essential＋Adventure Sports Add-On", "보장됨.", "스키·스노보드 점프와 스키·스노보드 트릭이 명시되어 있습니다. 28일당 US$10, 구독형 플랜만.", "계속 제외: 오프피스트는 이 특약의 자체 제외 목록에 있습니다.", "계속 제외되며, 헬리스키도 마찬가지입니다."],
        ["World Nomads Standard(미국 거주자)", "보장됨: \"드라이 슬로프, 헬리, 정규 코스\".", "Standard에는 없습니다. 터레인 파크, 점프, 프리스타일은 Explorer 활동입니다.", "\"스키장 경계 안의 오프피스트\" 보장.", "Standard에는 없습니다."],
        ["World Nomads Explorer(미국 거주자)", "보장됨.", "보장됨: 스키장 안의 트릭, 프리스타일, 점프, 터레인 파크 라이딩.", "보장됨.", "보장됨: 백컨트리, 스키장 경계 밖, 헬리콥터나 설상차 이동."],
        ["Heymondo 해외여행", "명시되어 있지 않음: 기본 목록에는 스키장 안의 썰매만 있습니다. 스노보드 보장은 서면으로 확인받으세요.", "명시되어 있지 않습니다.", "플랜 페이지에 언급이 없습니다.", "언급이 없습니다. 여행 중 조난 시 구조·수색 최대 US$10,000."],
        ["Heymondo 연간(미국 거주자, Gallagher)", "보장됨: 스노보드가 포함 활동에 명시되어 있습니다.", "플랜 페이지에 명시되어 있지 않습니다.", "플랜 페이지에 언급이 없습니다.", "언급이 없습니다. 본인 실력 범위 안의 활동 중 구조·수색 1회 최대 US$5,000."],
      ],
    },
    note: (
      <>
        최종 확인: {R06}. 출처: https://safetywing.com/nomad-insurance/faq,
        https://safetywing.com/nomad-insurance/policy,
        https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance,
        https://heymondo.com/travel-insurance-international/,
        https://heymondo.com/usa/gallagher/annual-travel-insurance/. World Nomads와 Heymondo 연간 플랜 수치는 미국 거주자
        기준입니다.
      </>
    ),
  },
  family: {
    label: "가족",
    h2: "홋카이도 가족 스키 여행에는 어떤 여행자 보험이 좋을까?",
    para: (
      <>
        니세코, 루스츠, 테이네의 표시된 코스에서 타는 가족이라면, 어린 자녀가 무료로 포함되는 SafetyWing Nomad Insurance Essential을
        추천합니다. 성인 1명당 생후 14일~9세 어린이 1명, 그룹당 최대 2명이 추가 비용 없이 포함됩니다. 모든 구성원의 정규 코스 스키와
        스노보드가 보장되며, 구조·수색과 오프피스트는 보장되지 않습니다. 따라서 성인 2명과 10세 미만 자녀 2명인 가족은 성인 2명분만
        내며, 10~39세는 1인 4주 US$62.72부터입니다. 니세코나 하쿠바의 백컨트리 게이트로 나갈 10대 자녀가 있다면, World Nomads의 미국
        거주자용 가족 플랜(백컨트리는 Explorer)이 69세 이하 성인 1~2명과 25세 미만 피부양 자녀 최대 7명을 한 플랜으로 보장합니다.
        {SW} 확인.
      </>
    ),
    table: {
      headers: ["홋카이도 가족 스키 여행", "어린이", "보장되는 스키", "구조"],
      rows: [
        ["결론", "SafetyWing Essential은 10세 미만 어린이를 무료로 추가하고, World Nomads의 미국 가족 플랜은 25세 미만 자녀를 최대 7명까지 받습니다.", "둘 다 정규 코스. 백컨트리는 World Nomads Explorer만.", "SafetyWing Essential은 구조·수색이 없고, 니세코는 백컨트리 구조에 ¥100,000부터 청구합니다."],
        ["SafetyWing Nomad Insurance Essential", "성인 1명당 생후 14일~9세 어린이 1명, 그룹당 2명까지 추가 비용 없음. 그보다 나이가 많은 자녀는 연령별 보험료를 냅니다. 모두 가입 시점에 추가하세요.", "표시된 코스에서의 스키와 스노보드, 헬멧 착용. 오프피스트는 제외.", "보장되지 않음. 병원까지의 긴급 의료 이송은 평생 US$100,000까지."],
        ["World Nomads 가족 플랜(미국 거주자)", "가입 시 69세 이하 성인 1~2명과 함께 여행하는 25세 미만 피부양 자녀 최대 7명.", "Standard: 스키장 경계 안의 정규 코스와 오프피스트. Explorer: 백컨트리와 터레인 파크.", "긴급 이송 최대 US$400,000(Standard) 또는 US$500,000(Explorer)."],
        ["Heymondo 해외여행", "플랜 페이지에 어린이 요금이 없습니다. 29일 이하 여행은 69세까지.", "플랜 페이지에 스키가 명시되어 있지 않으므로, 스키 여행이라면 가입 전에 서면으로 확인하세요.", "여행 중 조난 시 구조·수색 최대 US$10,000."],
      ],
    },
    note: (
      <>
        최종 확인: {R02}. 출처: https://safetywing.com/nomad-insurance/faq,
        https://www.worldnomads.com/usa/help/insurance/buying-travel-insurance/what-is-a-family,
        https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance,
        https://heymondo.com/travel-insurance-international/.
      </>
    ),
    h3: "홋카이도 가족 스키 여행: 확인할 점",
    listIntro: <>자녀와 동행자를 위해 돈을 내기 전에 확인할 다섯 가지:</>,
    list: [
      <>
        <strong>나이.</strong> 세 번째 자녀나 10세 이상 자녀는 해당 연령대의 정상 가격을 냅니다.
      </>,
      <>
        <strong>한 번에 모두 가입.</strong> SafetyWing은 그룹 구성원을 가입 시점에만 추가할 수 있다고 밝히고 있으므로, 나중에 자녀를
        추가하지 말고 가족 전체를 하나의 보험으로 가입하세요.
      </>,
      <>
        <strong>모두 헬멧 착용.</strong> 보험은 종목에 필요한 헬멧 등 안전 장비를 요구합니다. 스키를 빌릴 때 어린이용 헬멧도 함께
        빌리세요.
      </>,
      <>
        <strong>부모가 입원하면.</strong> Essential의 여행 보장에는 본인이 입원했을 때 자녀의 귀국 교통비가 포함됩니다. 니세코 룰은
        초등학생이 연장자와 동행하지 않으면 백컨트리 구역에 들어갈 수 없다고 정하고 있습니다.
      </>,
      <>
        <strong>가장 가까운 병원.</strong> JNTO의 의료기관 검색은 홋카이도, 언어(영어 포함), 정형외과나 소아과 같은 진료과, 24시간
        응급실로 걸러 볼 수 있습니다. 스키를 타기 전에 숙소가 있는 스키장 근처의 검색 결과를 메모해 두세요.
      </>,
    ],
    plan: (
      <>
        여행 계획은 <Link href="/ko/guides/attractions/niseko-ski-tours">니세코 스키 투어</Link>,{" "}
        <Link href="/ko/guides/attractions/sapporo-ski-day-trip">삿포로 스키장 당일치기</Link>,{" "}
        <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary">홋카이도 7일 일정</Link> 가이드를 참고하세요. 출처: SafetyWing
        FAQ(https://safetywing.com/nomad-insurance/faq), 니세코 룰(https://www.niseko.ne.jp/en/niseko-rules/),
        JNTO({JNTO_MEDICAL_URL}). 최종 확인: {LAST}.
      </>
    ),
    cta: "SafetyWing 가족 여행 보험 확인하기 →",
  },
  buy: {
    label: "가입 방법",
    h2: "일본으로 출발한 뒤에도 스키 보험에 가입할 수 있을까?",
    intro: (
      <>
        네, SafetyWing, World Nomads, Heymondo 모두 이미 해외에 있는 여행자에게도 판매하지만, 보장이 시작되는 시점이 다릅니다.
        SafetyWing Essential은 본국을 떠난 시점부터, World Nomads의 미국 거주자용 플랜은 가입 다음 날 오전 12시 1분부터,
        Heymondo는 72시간의 대기 기간 뒤부터입니다. {R06} 확인.
      </>
    ),
    table: {
      headers: ["보험사", "해외에서 가입할 수 있나?", "보장 시작 시점", "나중에 바꿀 수 없는 것"],
      rows: [
        ["결론", "세 곳 모두 이미 본국을 떠난 여행자에게 판매합니다.", "SafetyWing은 본국을 떠날 때, World Nomads는 다음 날, Heymondo는 가입 72시간 뒤.", "특약, 가족 구성원, 플랜 등급은 가입할 때 고르세요."],
        ["SafetyWing Nomad Insurance", "예: \"이미 해외에 있든 없든 언제든 가입할 수 있다\"(Essential과 Complete).", "Essential의 보장은 본국을 떠난 뒤에만 시작됩니다.", "이미 시작된 보험에는 특약을 추가하거나 뺄 수 없으므로, 해지하고 새로 가입해야 합니다. 그룹 구성원은 가입 시점에만 추가할 수 있습니다."],
        ["World Nomads(미국 거주자)", "예: 여행이 시작된 뒤를 포함해 \"전 세계 어디서든 언제든\" 온라인으로 가입.", "가입 다음 날 현지 시각 오전 12시 1분. 따라서 첫 스키 날 최소 하루 전에 가입하세요.", "스키 페이지에 언급이 없습니다. 백컨트리 게이트로 나갈 계획이라면 가입할 때 Explorer를 고르세요."],
        ["Heymondo", "예: 날짜 입력란에서 \"Already abroad\"에 체크합니다.", "가입 시점부터 72시간의 대기 기간이 지나야 보장이 시작됩니다.", "가입 후에는 여행 날짜를 바꿀 수 없습니다."],
      ],
    },
    note: (
      <>
        최종 확인: {R06}. 출처: https://safetywing.com/nomad-insurance/faq,
        https://www.worldnomads.com/usa/travel-insurance/activities/ski-snowboard-travel-insurance, Heymondo 헬프데스크
        &quot;Extending your policy and other FAQs&quot;(helpdesk.heymondo.com). 보험이 시작되기 전에 시작된 증상은 기왕증으로
        보아 보장되지 않습니다.
      </>
    ),
    stepsH3: "일본 스키 보험 가입 방법: 단계별 정리",
    steps: [
      <>
        <strong>어디서 탈지 정하세요.</strong> 정규 코스만인지, 파크인지, 백컨트리 게이트인지. 각각 어떤 플랜이 필요한지는 위의
        스노보드 표에 있습니다.
      </>,
      <>
        <strong>첫 스키 날 전에 가입하세요.</strong> 출국 전에 가입하는 것이 가장 간단하며, 일본에서 가입한다면 World Nomads는
        최소 하루 전, Heymondo는 3일 전입니다.
      </>,
      <>
        <strong>가입할 때 모두 추가하세요.</strong> 가족 구성원, Adventure Sports Add-On, Explorer 플랜까지. SafetyWing은 이미
        시작된 보험에 특약을 추가할 수 없습니다.
      </>,
      <>
        <strong>견적에 첨부된 보장 안내를 읽고</strong> 오프피스트 문구와 구조·수색 보장을 확인하세요.
      </>,
    ],
    carryH3: "스키장에 가져갈 것",
    carry: [
      <>
        <strong>보험 증권 번호와 보험사 긴급 지원 번호</strong>: 휴대폰과 종이에 모두 저장해 두세요.
      </>,
      <>
        <strong>헬멧.</strong> SafetyWing은 종목에 필요한 헬멧 등 안전 장비를 요구하며, 적절한 안전 장비를 쓰지 않아 생긴 부상은
        제외합니다.
      </>,
      <>
        <strong>119와 JNTO Japan Visitor Hotline(050-3816-2787)</strong>: 24시간, 영어, 중국어, 한국어.
      </>,
      <>
        <strong>진료소에서 낼 현금.</strong> JNTO는 보험사가 캐시리스 결제를 마련해 주지 않는 한 대부분의 진료소가 현금만 받는다고
        안내합니다.
      </>,
      <>
        <strong>모바일 데이터가 되는 휴대폰</strong>: 리프트 운행 중지 공지, 스키장 앱, 슬로프에서 보험사에 전화하기 위해 필요합니다.
      </>,
    ],
  },
  medical: {
    label: "다쳤을 때",
    h2: "일본 병원 치료비는 얼마이고, 어디에 전화해야 할까?",
    intro: (
      <>
        구급차는 119입니다. JNTO는 수술, 입원, 귀국 항공편을 포함한 여행자 사례로 ¥7.5 million(750만 엔)과 ¥10 million(1,000만
        엔)을 들고 있습니다. 진료소는 대체로 현금만 받으며, 여행자 보험이 없는 여행자는 전액을 청구받을 수 있습니다. 보험 없이 아프면
        어떤 일이 단계별로 일어나는지, 일본이 여행자 보험 가입을 요구하는지는{" "}
        <Link href="/ko/guides/money/japan-travel-insurance">일본 여행에 여행자 보험이 필요할까</Link>에 정리했습니다.
      </>
    ),
    table: {
      headers: ["항목", "번호 또는 수치", "JNTO 안내"],
      rows: [
        ["결론", "구급차는 119", "구급·소방은 119, 경찰은 110이며, 보험이 없는 여행자는 의료비 전액을 청구받을 수 있습니다."],
        ["구급·소방", "119", "누군가 심하게 아프거나 다쳤을 때. 이송될 병원은 고를 수 없습니다."],
        ["경찰", "110", "교통사고, 강도나 폭행 같은 범죄."],
        ["Japan Visitor Hotline(JNTO)", "050-3816-2787, 연중무휴 24시간", "영어, 중국어, 한국어. 질병 같은 긴급 상황과 외국어로 진료받을 수 있는 의료기관 안내."],
        ["영어가 통하는 병원 찾기", "JNTO 의료기관 검색", "도도부현(홋카이도, 나가노, 니가타 등), 언어, 정형외과 같은 진료과, 24시간 응급실로 걸러 볼 수 있습니다. 가능하면 미리 전화하세요."],
        ["진료비 결제", "대부분의 진료소는 현금", "신용카드는 큰 병원에서만 받습니다. 캐시리스 서비스가 포함된 여행자 보험이 있으면 현장에서 낼 필요가 없습니다."],
        ["사례: 자전거 충돌 후 갈비뼈 골절", "¥7.5 million", "수술, 19일 입원, 담당 의사, 미국까지 비즈니스석 귀국 항공편."],
        ["사례: 심근경색", "¥10 million", "수술, 45일 입원, 담당 의사, 싱가포르까지 비즈니스석 귀국 항공편."],
      ],
    },
    note: (
      <>
        최종 확인: {LAST}. 출처: JNTO &quot;For safe travels in Japan — Guide for when you are feeling ill&quot;
        ({JNTO_MEDICAL_URL}). 두 비용 사례의 출처는 Tokio Marine International Assistance로 표기되어 있습니다. 가격표가 아니라
        사례이며, 실제 비용은 부상과 병원에 따라 다릅니다.
      </>
    ),
  },
  niseko: {
    label: "니세코",
    h2: "니세코에서 스키를 타려면 스키 보험이 필요할까?",
    paras: [
      <>
        표시된 코스에서만 탄다면 스키가 명시된 보험으로 치료비는 보장됩니다. 보험마다 보장 범위의 차이가 뚜렷하게 드러나는 곳이 니세코입니다. 스키장들이
        직접 정한 니세코 룰은 경계 밖 구조에 <strong>최소 ¥100,000</strong>을 청구하고, 로프 아래로 나가면 리프트권을 압수할 수
        있습니다. SafetyWing Essential은 헬리콥터를 포함한 구조·수색을 제외하므로, 백컨트리 게이트로 나간다면 활동 목록에 백컨트리가
        명시된 플랜이 필요합니다. 니세코 룰 {LAST} 확인, SafetyWing 문구 {SW} 확인.
      </>,
      <>
        성수기에 가장 먼저 마감되는 것은 강습, 이동편, 리프트권입니다. 네 개 구역과 이동 방법은{" "}
        <Link href="/ko/guides/attractions/niseko-ski-tours">니세코 스키 투어</Link>를 보세요. 나가노도 마찬가지로{" "}
        <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en">하쿠바 스키 투어(영어)</Link>(밸리의 스키장들과 나가노역에서
        가는 버스)와 <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en">노자와 온천 스키(영어)</Link>(온천 마을 위의 산
        하나) 가이드를 참고하고,{" "}
        <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en">일본 스키 여행 일정(영어)</Link>에서 7일이나 10일
        스키 여행에 곳곳에서 몇 박씩 묵는지 볼 수 있습니다.
      </>,
    ],
  },
  resorts: {
    label: "스키장 규칙",
    h2: "니세코, 하쿠바, 노자와, 유자와의 오프피스트 규칙은?",
    intro: (
      <>
        아래 모든 지역은 지정된 게이트로만 백컨트리를 허용하거나 아예 허용하지 않으며, 로프 아래로 나가는 것을 규칙 위반으로 봅니다.
        보험이 &quot;현지 스키 학교나 현지 관할 기관의 안내에 어긋나는&quot; 스키를 제외하므로 보험에도 중요합니다.
      </>
    ),
    table: {
      headers: ["스키장", "게이트와 경계 밖 규칙", "벌칙", "구조 비용"],
      rows: [
        ["결론", "표시된 구역은 지정 게이트로만 나가고, 로프 아래로는 절대 나가지 마세요.", "리프트권 압수나 정지, 퇴장 요구를 받을 수 있습니다.", "규칙을 밝힌 모든 지역에서 경계 밖 구조 비용은 본인에게 청구됩니다."],
        ["니세코 유나이티드(히라후, 빌리지, 안누푸리, 하나조노)", "\"백컨트리에 들어갈 때는 반드시 게이트를 이용하고, 경계 로프 아래로 나가지 말 것.\" 게이트가 닫혀 있으면 백컨트리는 금지이며, 초등학생은 연장자와 동행할 때만 가능합니다.", "리프트권을 압수하고 재발급을 거부할 수 있습니다.", "백컨트리 구역의 구조·수색에 \"최소 ¥100,000\"."],
        ["하쿠바 밸리", "백컨트리 게이트는 ABLE 하쿠바 고류, 핫포오네, 쓰가이케, 하쿠바 노리쿠라, 하쿠바 코르티나에만 있으며, 지가타케, 가시마야리, 사노사카, 하쿠바47, 이와타케에서는 진입이 금지됩니다. 입산 신고서 제출이 필요합니다.", "리프트권 정지, 스키장 퇴장 요구.", "민간 구조대가 출동하면 비용은 구조된 사람이 부담합니다. 핫포오네 이용 약관은 패트롤 구조를 구조 대원 1명당 시간당 ¥20,000, 설상차 1대당 시간당 ¥50,000으로 정하고 있습니다."],
        ["노자와 온천", "백컨트리는 야마비코 구역 정상의 진입 게이트로만 가능하며, 로프 아래로 나가는 것은 \"엄격히 금지\"입니다.", "리프트권 압수, 스키장 퇴장, 입장 거부가 있을 수 있습니다.", "구조는 마을 협의회와 경찰을 통해 이루어지며 \"구조 비용이 발생\"합니다. 금액은 공개되어 있지 않습니다."],
        ["유자와: 갈라 유자와", "백컨트리 게이트가 없습니다. 출입 금지 구역은 눈사태와 조난 위험 때문에 스키가 금지되며, 경계 표시 기둥이나 네트를 넘지 마세요.", "현재 페이지에 없습니다.", "현재 페이지에 없습니다."],
        ["유자와: 나에바(프린스)", "관리 구역 밖으로는 지정 게이트로만 나가며, 패트롤에 입산 계획서를 내야 합니다.", "리프트권을 회수할 수 있으며, 출입 금지 구역에 들어간 경우 환불되지 않습니다.", "모든 구조·수색 비용은 구조된 사람이 부담합니다. 금액은 공개되어 있지 않습니다."],
      ],
    },
    note: (
      <>
        최종 확인: {R04}(니세코 룰은 {LAST} 재확인). 출처: https://www.niseko.ne.jp/en/niseko-rules/,
        https://www.hakubavalley.com/en/safetytips_en/backcountry/, https://www.hakubavalley.com/info_en/5863/, 핫포오네 이용
        약관(happo-one.jp, 2020년 11월 21일 시행),
        https://en.nozawaski.com/the-mountain/moutain-info/to-all-back-country-skiers-and-snowborders/,
        https://gala.co.jp/winter/course/, https://www.princehotels.co.jp/ski/naeba/winter/coursemap/safety.html.
      </>
    ),
    after: (
      <>
        스키장 방문 일정을 계획한다면 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en">하쿠바 스키 투어(영어)</Link>,{" "}
        <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en">노자와 온천 스키(영어)</Link>,{" "}
        <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo">갈라 유자와 당일치기</Link> 가이드를 보세요.
      </>
    ),
  },
  rescue: {
    label: "일본의 사정",
    h2: "일본에서 산악 구조 비용은 누가 낼까?",
    intro: (
      <>
        해외 여행자 보험 비교에서 거의 다루지 않는 부분이며, 일본에서 오프피스트 제외 조건이 생각보다 중요한 이유입니다. 일본의 구조는
        어디서나 무료가 아니며, 스키장이 청구 금액을 직접 공개하고 있습니다.
      </>
    ),
    table: {
      headers: ["항목", "공개된 규칙", "비용", "중요한 이유"],
      rows: [
        ["니세코 백컨트리 게이트", "반드시 게이트를 이용하고, 경계 로프 아래로 나가지 말고, 출입 금지 구역에 들어가지 말 것", "리프트권 압수, 스키장 이용 금지 가능", "니세코 룰은 조언이 아니라 스키장들이 직접 공개한 규칙입니다. 첫 번째 규칙은 지정 게이트 이용이며, 위험하다고 판단되면 게이트가 닫히고, 닫혀 있을 때 나가는 것은 금지입니다."],
        ["니세코 백컨트리 구조", "경계 밖 구조 비용은 본인이 부담", "최소 ¥100,000", "추정치가 아니라 공개된 최저 금액이며, 바로 일반 보험의 오프피스트 제외 조항이 적용되는 비용입니다."],
        ["백컨트리의 헬멧과 비컨", "백컨트리 구역에 들어가는 모든 사람은 헬멧을 쓰고 눈사태 비컨을 휴대할 것", "—", "SafetyWing 약관은 활동에 맞는 헬멧 등 안전 장비를 요구하고, 적절한 안전 장비를 쓰지 않은 사고를 제외합니다. 스키장 규칙과 보험 규칙이 같은 방향입니다."],
        ["백컨트리의 어린이", "초등학생은 연장자와 동행하지 않으면 백컨트리 구역에 들어갈 수 없음", "—", "부모의 판단이 아니라 스키장 규칙이므로, 히라후로 가족 여행을 가기 전에 알아 두세요."],
        ["나가노현 공공 헬리콥터 구조(하쿠바, 노자와, 시가코겐)", "현은 현재 소방·경찰의 지상·헬리콥터 구조 비용을 개인에게 청구하지 않음", "현 청구 ¥0(현재)", "나가노현이 2026년 1월 20일 공개한 답변에 따르면 국적과 관계없이 적용되며, 현은 비용 분담 검토를 시작했습니다. 민간 구조대와 스키장 패트롤은 따로 청구합니다."],
        ["사이타마현 헬리콥터 구조", "지정된 산악 지역에는 조례에 따른 수수료가 적용됨", "비행 5분당 ¥8,000", "2024년 4월 1일에 ¥5,000에서 인상되었습니다. 현은 과거 평균 구조 시간을 약 1시간으로 밝히고 있어 약 ¥96,000입니다. \"일본에서는 구조가 무료\"라고 생각하면 안 된다는 근거입니다."],
      ],
    },
    para: (
      <>
        두 가지를 합쳐 보면 결론은 분명합니다. 실제로 청구되는 고액 비용 중 유일한 항목, 즉 로프 밖에서의 구조는 SafetyWing
        Essential 플랜이 보장하지 않는다고 분명히 밝힌 비용이고, World Nomads는 가장 비싼 플랜에만 붙여 둔 비용입니다.
        SafetyWing의 <strong>Complete 플랜</strong>은 공인 스키장에서의 구조·수색을 보장하지만, 바다와 &quot;스키장 밖에서 하는 겨울
        스포츠 중&quot;에는 보장하지 않으며 12개월 약정입니다.
      </>
    ),
    note: (
      <>
        니세코 룰과 ¥100,000 최저 구조 비용은 스키장들의 규칙 페이지 niseko.ne.jp 기준입니다. 사이타마현의 5분당 ¥8,000 헬리콥터
        수수료와 평균 1시간은 사이타마현의 조례 안내 페이지 기준이며, 2024년 4월 1일 ¥5,000에서 인상된 내용도 같은 페이지에 있습니다.
        나가노현이 개인에게 청구하지 않는다는 내용은 현이 2026년 1월 20일 공개한 답변 기준입니다. 최종 확인: {LAST}
        (https://www.niseko.ne.jp/en/niseko-rules/, https://www.pref.saitama.lg.jp/a0404/herizyourei/herizyourei.html), {R04}
        (https://www.pref.nagano.lg.jp/koho/kensei/koho/hotline/202601/hot_2601-17.html).
      </>
    ),
    cta: "SafetyWing 플랜 비교하기 →",
  },
  cost: {
    label: "보험료",
    h2: "일본 스키 보험료는 얼마일까?",
    intro: (
      <>
        SafetyWing Essential은 10~39세 기준 4주 US$62.72이며 정규 코스 스키와 스노보드를 보장하고, 성인 1명당 생후 14일~9세 어린이
        1명이 추가 비용 없이 포함됩니다. 점프와 트릭는 28일당 US$10이 추가됩니다. World Nomads와 Heymondo는 정가를 공개하지 않고 나이,
        날짜, 거주 국가로 여행마다 견적을 냅니다. 최종 확인: {R05}, https://safetywing.com/nomad-insurance/faq.
      </>
    ),
    table: {
      headers: ["플랜", "공개 가격", "보장 내용", "이런 경우에 맞음"],
      rows: [
        ["SafetyWing Nomad Insurance Essential", "4주 US$62.72, 10~39세", "보장 목록에 정규 코스 스키와 스노보드, 총 한도 US$250,000, 평생 US$100,000의 긴급 이송, 자기부담금 없음.", "로프 안에서 타는 1~2주 스키 여행. 스키를 명시한 보험 중 가장 저렴합니다."],
        ["Essential＋Adventure Sports Add-On", "28일당 +US$10, 구독형 플랜만", "프리스타일, 점프, 스키 플라잉, 트릭가 추가됩니다. 오프피스트와 헬리스키는 계속 제외됩니다.", "구독형 플랜으로 파크에서 타는 사람. 날짜 지정 플랜에는 넣을 수 없고, 백컨트리 보장은 추가되지 않습니다."],
        ["SafetyWing Nomad Insurance Complete", "월 US$177.50, 18~39세, 12개월 약정", "연간 의료비 한도 US$1,500,000, 특약 없이 스포츠 보장, 공인 스키장에서의 구조·수색.", "어차피 1년 단위 건강 보장이 필요한 사람. 12개월 약정이므로 한 번의 스키 여행에는 맞지 않습니다."],
        ["World Nomads Standard / Explorer", "나이와 날짜로 여행마다 견적", "긴급 의료비 US$125,000 / US$150,000, 장비 US$1,000 / US$2,000, 세 곳 중 유일한 오프피스트 문구.", "날짜가 정해진 짧은 여행. 백컨트리 게이트로 나갈 계획이라면 Explorer 플랜."],
        ["Heymondo", "여행마다 견적, 공개 가격 없음", "해외 의료비 US$10,000,000까지, 구조·수색 US$10,000 명시.", "스키 조항이 공개되어 있는지보다 의료비 한도와 구조 보장이 더 중요하다면. 단, 먼저 스키 보장을 서면으로 확인하세요."],
      ],
    },
    note: null,
    para: (
      <>
        다섯 행 중 두 행에 정가가 없는 것은 누락이 아닙니다. World Nomads와 Heymondo는 둘 다 나이와 날짜로 여행마다 견적을 내므로, 정확한 보험료는 본인이 받은 견적에서만 확인할 수 있습니다. 공개된 두 수치는 10~39세 기준 SafetyWing Essential의{" "}
        <strong>4주 US$62.72</strong>와 18~39세 기준 Complete의 <strong>월 US$177.50</strong>입니다. Complete는 12개월 약정이므로
        스키장 구조·수색 조항을 한 번의 여행만을 위해 따로 가입할 수는 없습니다. 가격 {SW} 확인. 겨울 여행 전체 비용에서 보험료가 차지하는 비중는{" "}
        <Link href="/ko/guides/money/japan-travel-budget" style={L}>일본 여행 경비 가이드</Link>를 보세요.
      </>
    ),
    cta: "SafetyWing 견적 보기 →",
  },
  next: {
    label: "보험 가입 후",
    h2: "다음에 예약할 것: 스키 일정과 장비 대여",
    paras: [
      <>
        보장을 정했다면, 출발 전에 예약해 둘 만한 것은 <strong>장비 대여</strong>와, 스키장이 아니라 도쿄에 머문다면{" "}
        <strong>당일치기 투어</strong>입니다. 장비 대여가 먼저인 이유는 실제 보험 문제를 없애 주기 때문입니다. 스키와 보드를 넉넉히
        보장하는 보험은 없습니다. SafetyWing에는 겨울 스포츠 장비 항목이 아예 없고, World Nomads의 장비 한도는 US$1,000~US$3,000이며
        방치한 장비는 제외됩니다. 본인 장비를 일본까지 가져가면 초과 수하물 요금을 내고 보장이 부족한 짐을 옮기게 됩니다. 하쿠바나
        니세코에서 장비를 미리 예약하면 둘 다 피할 수 있고, 첫날 아침 08:00에 대여점 앞에 줄을 서지 않아도 됩니다.
      </>,
      <>
        당일치기 투어는 가격이 아니라 다음 세 가지를 상품 페이지에서 확인하세요. <strong>날짜가 운영 시즌 안인지</strong>(유자와와
        하쿠바 당일치기는 겨울에만 운영되며, 스키장마다 시즌 시작과 끝이 몇 주씩 다릅니다),{" "}
        <strong>리프트권과 장비 대여가 패키지에 포함인지 별도인지</strong>, 그리고 <strong>취소 가능 기한</strong>입니다. 취소
        기한은 일본에서 예약하는 어떤 것보다 눈 관련 상품에서 중요합니다. 1월에도 기온이 높은 주에는 실제로 슬로프가 폐쇄됩니다.
      </>,
    ],
    ctas: [
      "도쿄 출발 하쿠바 당일치기 →",
      "삿포로 출발 니세코 리프트권＋버스 →",
      "테이네 올인클루시브 스키 당일치기 →",
      "도쿄 출발 스키 당일치기 →",
      "니세코 스키 장비 대여 →",
    ],
  },
  liftLinks: [
    <>
      스키장별 리프트권 가격은{" "}
      <Link href="/ko/guides/attractions/niseko-lift-ticket" style={L}>니세코 리프트권 가격</Link>,{" "}
      <Link href="/ko/guides/attractions/hakuba-goryu-47-lift-ticket" style={L}>하쿠바47과 고류</Link>(현장 매표소 1일 ¥10,000),{" "}
      <Link href="/ko/guides/attractions/tsugaike-kogen-lift-ticket" style={L}>쓰가이케</Link>(1일 ¥9,800)를 보세요.
    </>,
    <>
      리프트권 가격은{" "}
      <Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={L}>이시우치 마루야마(영어)</Link>(현장
      매표소 1일 ¥8,500),{" "}
      <Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={L}>간다쓰(영어)</Link>(평일 ¥5,800),{" "}
      <Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={L}>APPI 고원(영어)</Link>(¥9,500),{" "}
      <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={L}>가루이자와 프린스 호텔 스키장(영어)</Link>
      (성수기 ¥10,000)도 있습니다.
    </>,
  ],
  faq,
  related: [
    { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기 2026-27: 데이네, 키로로, 루스츠 투어" },
    { href: "/ko/guides/attractions/niseko-ski-tours", title: "니세코 스키 투어: 이동편, 강습, 4개 구역" },
    { href: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "도쿄에서 갈라 유자와: 신칸센 직행, 시간과 요금" },
    { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 일정" },
    { href: "/ko/guides/attractions/otaru-day-trip-from-sapporo", title: "삿포로 출발 오타루 당일치기" },
    { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "삿포로 눈축제 2027: 일정, 무료 입장, 투어" },
    { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 12일 일정" },
    { href: "/ko/guides/money/best-travel-insurance-japan", title: "일본 여행자 보험 추천 2026: 가격·보장 비교" },
    { href: "/guides/money/safetywing-vs-heymondo-japan", title: "일본 여행 SafetyWing vs Heymondo(영어)" },
    { href: "/ko/guides/money/japan-travel-budget", title: "일본 여행 경비 하루 얼마? 2026 하루 예산·교통비 정리" },
    { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "도쿄 출발 가루이자와 당일치기(영어)" },
    { href: "/ko/guides/money/best-travel-card-japan", title: "일본 여행 카드 추천 2026: 호주·영국·미국별 정리" },
    { href: "/guides/money", title: "일본 돈·결제 가이드 전체(영어)" },
  ],
  banner: {
    title: "게이트 하나로 필요한 보험이 달라집니다",
    desc: "로프 안에서는 헬멧을 쓰고 정규 코스 보장만 있으면 충분하고, 보험료도 저렴합니다. 백컨트리 게이트를 지나면 모든 일반 보험의 보장 밖이 되고, 공개된 ¥100,000 구조 비용의 청구 대상이 됩니다. 리프트 정상에서가 아니라 가입하기 전에 어떤 여행을 할지 정하세요.",
    swCta: "SafetyWing 견적 보기 →",
    rentalCta: "스키 장비 대여 보기 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoJapanSkiTravelInsurancePage({ updated }: { updated: PageUpdated }) {
  const label = monthLabel(updated.iso, LOCALE);
  return (
    <SkiInsuranceIntl
      copy={{ ...copy, eyebrow: `업데이트 ${label}`, badges: [`업데이트 ${label}`, "보험사 공개 약관 기준", "오프피스트 보장 기준"] }}
      updated={updated}
      tourPicks={
        <KlookTourPicks
          heading="보험을 정했다면 예약할 스키 일정과 장비 대여"
          intro="짧은 겨울 일정에 맞는 도쿄 출발 당일치기, 그리고 08:00에 줄 서는 대신 출발 전에 예약하는 하쿠바와 니세코의 장비 대여입니다. 상품 페이지에서 선택한 날짜의 예약 가능 여부와 현재 가격, 그리고 리프트권이 패키지에 포함되는지 확인하세요."
          tours={[
            withKlookLocale(nisekoHirafuLiftPassBusTour, LOCALE, {
              title: "삿포로 출발 니세코 그랜드 히라후 스키 투어(6시간 리프트권＋버스)",
              desc: "삿포로 시내 왕복 버스와 그랜드 히라후 6시간 리프트권을 한 번에 예약하며, 시내 여러 곳에서 탑승합니다",
            }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "삿포로 테이네 올인클루시브 스키·스노보드 당일 투어",
              desc: "삿포로에서 가는 테이네 당일 투어로, 이동편, 리프트권, 스키나 보드, 부츠, 스키복이 한 번의 예약에 포함되며 초보자용으로 판매됩니다",
            }),
            withKlookLocale(hakubaSkiResortDayTourTokyo, LOCALE, {
              title: "도쿄 출발 나가노 하쿠바 스키장 당일 투어",
              desc: "도쿄에서 하쿠바 밸리로 가는 당일 투어로, 스키장 4곳 중 하나를 고르고 리프트권과 장비 대여가 예약에 포함됩니다",
            }),
            withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
              title: "하쿠바 핫포오네: 도쿄 왕복 버스, 리프트권, 장비 대여",
              desc: "핫포오네 곤돌라·리프트 공통권과 스키 또는 스노보드 장비 세트에 도쿄 왕복 버스가 포함됩니다",
            }),
            withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
              title: "도쿄 출발 갈라유자와 / 나에바 스키장 당일 여행",
              desc: "도쿄에서 유자와 지역 스키장까지 전용 차량으로 가는 겨울 시즌 당일 여행으로, 스키장은 예약할 때 선택합니다",
            }),
            withKlookLocale(karuizawaSkiSnowDayTour, LOCALE, {
              title: "도쿄 출발 가루이자와 스키·눈놀이 당일 투어",
              desc: "가루이자와 스키장까지 왕복 버스로 가서 약 5시간 눈 위에서 보내며, 10월 말부터 개장하는 프린스 호텔 스키장 시즌에 운영됩니다",
            }),
            withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
              title: "니세코 스키·스노보드 장비 대여(Rhythm, 히라후)",
              desc: "스키나 스노보드, 부츠, 스키복을 출발 전에 예약하고 니세코 스키장 기슭에 있는 히라후에서 받습니다",
            }),
            withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
              title: "하쿠바 스키·스노보드 렌털(1~7일)",
              desc: "이용 일수에 따라 요금이 정해지는 하쿠바 마을의 장비 대여 패키지로, 당일 아침 줄을 서지 않고 미리 예약할 수 있습니다",
            }),
            withKlookLocale(spicyHakubaSkiRental, LOCALE, {
              title: "Spicy 스키·스노보드 세트 렌털(나가노 하쿠바)",
              desc: "핫포, 이와타케, 쓰가이케, 에코랜드, 와다노의 Spicy 매장에서 받는 스키·스노보드 세트를 미리 예약합니다",
            }),
          ]}
        />
      }
    />
  );
}
