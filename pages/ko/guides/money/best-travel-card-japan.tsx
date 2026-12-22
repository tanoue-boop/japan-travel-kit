import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TravelCardIntl, {
  L,
  LA,
  PLAIN_REL,
  REVOLUT_JP_FEES_URL,
  REVOLUT_URL,
  WISE_FEES_URL,
  WISE_REL,
  tripPrepItems,
  type TravelCardCopy,
} from "../../../../components/TravelCardIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/best-travel-card-japan (task jtk-20261217-TR02). The same
 * sections, tables, figures, check dates, Wise links and Klook products as the English page;
 * the layout is components/TravelCardIntl.tsx.
 *
 * Title: "일본 여행 카드 추천" is the Naver / Google Korea phrasing (checked when the task was
 * written), with "트래블카드" and "해외 결제 수수료" in the body and FAQ. No Korean card
 * (트래블월렛 and the like) is added: the English page names none.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/best-travel-card-japan";
const CHK = dateLabel("2026-11-10", LOCALE);
const D7 = dateLabel("2026-12-07", LOCALE);
const N30 = dateLabel("2026-11-30", LOCALE);

const TITLE = "일본 여행 카드 추천 2026: 호주·영국·미국별 정리";
const H1 = "일본 여행 카드 추천(2026): 호주·영국·미국에서 어떤 카드를 가져갈까?";
const DESC =
  "일본 여행 카드 추천 2026: 대부분은 Wise(무료 ATM 인출 월 400 AUD, 250 GBP, 250 USD), 영국은 Starling, 미국은 해외 결제 수수료 없는 신용카드.";

const faq = [
  {
    q: "2026년 일본 여행 카드 추천: 어떤 트래블카드가 좋나요?",
    a: "대부분의 여행자에게는 Wise 카드를 추천합니다. 매매기준율(mid-market rate)로 환전하고, ATM 현금 인출은 호주 계좌 월 400 AUD, 영국 250 GBP, 미국 250 USD까지 무료입니다. 영국의 Starling은 해외 결제와 현금 인출 시 자체 수수료를 부과하지 않으며(현금은 하루 £300까지), 미국에서 출발한다면 호텔 예약과 철도 패스 구매에 사용할 해외 결제 수수료 없는 신용카드도 준비하세요. 모든 단말기에서 엔화로 결제하세요. 일본 ATM 운영사의 자체 수수료(유초은행은 일부 해외 발급 카드에 1회 ¥220)는 별도입니다. 2026년 12월 7일 wise.com, starlingbank.com, jp-bank.japanpost.jp에서 다시 확인.",
  },
  {
    q: "호주에서 가는 일본 여행에는 어떤 카드가 좋나요?",
    a: "Wise입니다. 호주 계좌의 ATM 현금 인출은 월 400 AUD까지 무료이며, Wise가 공개한 무료 한도 중 가장 큽니다. 한도를 넘으면 초과분의 2.69%가 부과되며, 카드 발급비는 10 AUD(최초 1회)입니다. 예비용으로 다른 국제 카드 브랜드의 해외 결제 수수료(international transaction fee) 없는 호주 카드를 챙기고, 모든 단말기에서 AUD가 아니라 엔화로 결제하세요. 2026년 12월 7일 wise.com/au/pricing/card-fees에서 확인.",
  },
  {
    q: "일본에 거주하는 외국인에게 추천할 만한 다중 통화 카드는?",
    a: "Wise와 Revolut은 모두 일본 주소가 있는 거주자를 위한 수수료를 공개하고 있으며, 둘 다 ATM 현금 인출이 월 25,000 JPY까지 무료입니다. 일본에서 발급받는 Wise 카드는 발급비가 1,200 JPY이며 해외 결제 수수료가 없고, 한도를 넘으면 100 JPY + 1.75%입니다. Revolut의 무료 Standard 플랜은 한도를 넘으면 2%, 월 300,000 JPY를 넘는 환전에 0.5%(주말 1%)입니다. 2026년 11월 30일 wise.com/jp와 revolut.com/en-JP에서 확인했고, Revolut의 ¥25,000과 2%는 2026년 12월 7일에 다시 확인.",
  },
  {
    q: "Starling 카드는 일본에서 쓸 수 있나요?",
    a: `네. Starling Bank는 개인 입출금 계좌에 대해 "해외 결제와 인출에 저희 수수료가 없습니다"라고 밝히고 Mastercard 환율을 사용하며, 현금 인출은 현지 통화 기준 하루 £300 상당까지입니다. 일본 ATM은 자체 수수료를 부과할 수 있으며(유초은행은 일부 해외 발급 카드의 이용 수수료를 1회 세금 포함 ¥220으로 안내), 결제 단말기에 통화 선택 화면이 표시되면 파운드가 아닌 엔화를 선택하세요. ${CHK} starlingbank.com에서 확인.`,
  },
  {
    q: "일본 ATM에서 해외 발급 카드를 사용하면 수수료가 얼마나 부과되나요?",
    a: `ATM마다 다르며, 주요 운영사 두 곳 중 금액을 공개한 곳은 한 곳뿐입니다. 유초은행은 "해외에서 발급된 일부 카드를 이용하면 ATM 이용 수수료(1회 ¥220, 세금 포함)가 부과될 수 있습니다"라고 밝히며, 거래 1회 한도는 ¥50,000입니다. 세븐일레븐 매장 안의 세븐은행은 "해외 발급 카드의 수수료는 카드 브랜드에 따라 다릅니다"라고만 밝히고 거래마다 수수료를 부과하며, 인출 1회 한도는 ¥100,000, ATM이 마그네틱 스트라이프를 읽어야 하는 경우 ¥30,000입니다. ATM 운영사가 부과하는 수수료는 카드 발급사의 수수료와 별개입니다. ${CHK} 확인.`,
  },
];

const copy: TravelCardCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 여행 카드 추천" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle: (
    <>
      일본은 아직 현금을 쓰는 곳이 많으므로, 일본 여행에 맞는 카드는 시장 환율을 적용하고, 여행 중 필요한 현금을 수수료 없이 인출할 수 있는 한도가 충분한 카드입니다. 아래 수수료는 모두 발급사나 은행의 공식 페이지에서 {CHK}에 확인했습니다.
    </>
  ),
  badges: ["미국 · 영국 · 호주 · 캐나다 · 싱가포르 · 말레이시아", "호주·영국·미국 관련 정보 2026년 12월 7일 확인"],
  notAdvice: (
    <>
      <strong>이 글은 금융 자문이 아닌 일반적인 정보 제공을 목적으로 합니다.</strong> 카드 수수료와 ATM 무료 인출 한도 및 환전 한도는 2026년 기준이며 바뀔 수
      있고, 계좌를 개설한 국가에 따라 다릅니다(Wise는 2026년 5월 1일에 ATM 수수료 체계를 바꿨습니다). 이용하기 전에{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>와{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>의 공식 수수료 안내 페이지에서 최신 내용을 확인하세요.
    </>
  ),
  answer: {
    para: (
      <>
        <strong>
          2026년 일본 여행을 준비하는 대부분의 여행자에게는 Wise 카드를 추천합니다. 매매기준율(중간 환율)로 환전하고, ATM 현금 인출은 호주 계좌 월 400 AUD, 영국
          250 GBP, 미국 250 USD까지 무료입니다. 영국의 Starling은 해외 결제와 현금 인출 시 자체 수수료를 부과하지 않으며(현금은 하루 £300까지),
          미국에서는 Wise와 함께 호텔 예약과 철도 패스 구매에 사용할 Chase Sapphire Preferred(연회비 $95) 같은 해외 결제 수수료 없는 신용카드를
          챙기세요.
        </strong>{" "}
        모든 결제 단말기와 ATM에서 엔화(JPY)를 선택하세요. 일본 ATM 운영사의 자체 수수료(유초은행은 일부 해외 발급 카드에 1회 ¥220)는 본인 카드의
        수수료와 별개입니다. Wise, Starling, 유초은행의 수수료 및 한도 정보는 2026년 12월 7일에 다시 확인했습니다. 각 카드에 대한 자세한 내용은{" "}
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>일본에서 Wise 카드(영어)</Link>와{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>일본에서 Revolut(영어)</Link> 가이드(Revolut 가이드는
        플랜별 무료 ATM 한도를 정리)를, 두 카드의 비교 정보는{" "}
        <Link href="/guides/money/wise-vs-revolut-japan" hrefLang="en" style={L}>일본 여행 Wise vs Revolut(영어)</Link>를 보세요. 열차와 버스 요금을 결제할 수 있는 교통카드(Suica, PASMO, ICOCA)는{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={L}>일본 교통카드</Link> 가이드에 정리했습니다. 카드 결제, 현금 사용, ATM 이용, 면세 쇼핑에 관한 정보는{" "}
        <Link href="/guides/money" hrefLang="en" style={L}>일본의 돈과 결제(영어)</Link> 가이드에서 볼 수 있습니다.
      </>
    ),
    headers: ["출발하는 국가", "우선 추천 카드", "ATM 무료 인출 한도", "카드 발급 비용"],
    rows: [
      ["결론: 어느 나라에서든", "Wise를 기본 카드로 사용하고 다른 국제 카드 브랜드의 카드를 추가로 준비(Visa + Mastercard)", "계좌 개설 국가별 무료 인출 한도 내에서 수수료 없음. 일본 ATM 운영사의 자체 수수료는 별도", "모든 단말기에서 엔화(JPY)로 결제"],
      ["호주", "Wise", "월 400 AUD, 이후 초과분의 2.69%", "카드 발급비 10 AUD(최초 1회)"],
      ["영국", "Starling 또는 Monzo(두 번째 카드로 Wise)", "Starling: Starling 수수료 없음, 하루 £300까지. Wise: 월 250 GBP, 이후 2.69%", "Starling: 무료 · Wise: 7 GBP"],
      ["미국", "Wise + 해외 결제 수수료 없는 신용카드", "Wise: 월 250 USD, 이후 인출 1회당 1.95 USD + 1.95%", "Wise: 카드 발급비 9 USD(최초 1회)"],
    ],
    note: (
      <>
        최종 확인: {D7} · https://wise.com/au/pricing/card-fees · https://wise.com/gb/pricing/card-fees ·
        https://wise.com/us/pricing/card-fees · https://www.starlingbank.com/travel/ ·
        https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html. 표에 기재된 모든 카드에서 일본 ATM 운영사의 자체 수수료는 별도입니다.
      </>
    ),
    cta: "출발 전에 Wise 카드 발급받기 →",
  },
  quick: {
    label: "핵심 요약",
    stats: [
      ["대부분의 여행자", "Wise"],
      ["미국 출발 여행자", "Wise + 해외 결제 수수료 없는 신용카드"],
      ["영국 출발 여행자", "Monzo / Starling"],
    ],
    rule: (
      <>
        <strong>기본 원칙:</strong> 단말기에서는 항상 <strong>일본 엔화(JPY)</strong>로 결제하고, 자국 통화 결제(DCC)는 선택하지 마세요. 그리고 현금도 꼭 챙기세요. 아직 현금만 받는 식당, 사찰, 동네 가게가 많습니다.
      </>
    ),
  },
  types: {
    label: "종류별 비교",
    h2: "체크카드, 선불카드, 신용카드: 일본 여행에는 어떤 종류의 카드가 좋을까?",
    intro: (
      <>
        일본 여행에는 다중 통화 체크카드(트래블카드)가 적합합니다. 대부분의 여행자에게는 Wise를, 영국에 계좌가 있다면 Monzo나 Starling을 추천합니다. 이 카드들은 매매기준율과 무료 ATM
        인출 한도를 함께 갖추고 있고, 일본 여행 중에는 현금을 인출할 일이 있기 때문입니다. 해외 결제 수수료 없는 신용카드는
        주로 사용하는 카드보다는 보조 카드로 적합합니다. 신용카드로 현금을 인출하면 현금서비스로 처리됩니다.
      </>
    ),
    headers: ["카드 종류", "카드 비용", "매장 결제", "환율", "일본 ATM에서"],
    rows: [
      ["다중 통화 체크카드", "Wise", "카드 발급비 1회: 9 USD, 7 GBP, 7 EUR, 10 AUD, 캐나다는 무료. 월 이용료와 연회비 없음.", "해외에서 카드를 사용할 때 별도로 부과되는 수수료는 없음. 통화를 바꿀 때 환전 수수료가 부과되며, Wise는 이를 \"0.24%부터\"로 안내.", "매매기준율. Wise: \"Google에서 확인할 수 있는 매매기준율만 사용합니다\".", "계좌 개설 국가별 월간 무료 인출 한도 내에서 수수료 없음, 이후 초과분의 2.69%(미국 카드는 인출 1회당 1.95 USD + 1.95%). 일본 ATM 운영사의 자체 수수료는 별도."],
      ["인터넷 전문은행 체크카드(영국)", "Monzo", "계좌 유지 수수료가 없는 입출금 계좌는 카드 발급비 없음.", "\"Monzo 카드로 어디서든 어떤 통화로든 수수료 없이 결제할 수 있습니다.\"", "\"Mastercard 환율을 그대로 적용합니다\".", "유럽경제지역(EEA) 외 국가: \"30일마다 £200까지 수수료 없음(이후 3%)\". 일본 ATM 운영사의 자체 수수료는 그대로 부과됨."],
      ["인터넷 전문은행 체크카드(영국)", "Starling", "개인 입출금 계좌는 카드 발급비 없음.", "\"해외 결제와 인출에 저희 수수료가 없습니다\".", "\"Mastercard 환율을 사용합니다\".", "Starling 수수료 없음. 하루 인출 한도는 현지 통화 기준 £300 상당. 일본 ATM 운영사의 자체 수수료는 그대로 부과됨."],
      ["선불 여행용 카드", "출발 전에 충전", "카드 발급사에 따라 다름.", "카드 발급사에 따라 다름.", "카드 사용 시점이 아닌 충전 시점의 환율이 적용됨. 이후 엔화 환율이 변동하더라도 충전 당시의 환율이 그대로 적용됨.", "카드 발급사에 따라 다름. 일본 ATM 운영사 수수료 별도."],
      ["해외 결제 수수료 없는 신용카드", "아래에 소개한 미국 발급 신용카드", "아래에 소개한 카드 3장의 연회비는 0~95 USD.", "각 발급사가 직접 해외 결제 수수료가 없다고 명시.", "카드 브랜드 환율. 해외 결제 수수료가 없다고 명시한 발급사는 자체 환전 수수료를 부과하지 않음.", "신용카드로 현금을 인출하면 현금서비스로 처리되며, 일반적으로 현금서비스 수수료가 부과되고 인출일부터 이자가 발생함. 엔화 현금은 체크카드로 인출하세요."],
      ["일반 은행 발급 카드", "평소 쓰는 카드", "보통 없음.", "본인 카드의 약관을 확인하세요. 대부분의 카드는 해외 결제 수수료가 기본적으로 부과되며, 수수료가 면제되는 카드는 예외입니다.", "본인 카드의 약관을 확인하세요.", "본인 카드의 약관과 일본 ATM 운영사 수수료를 확인하세요."],
    ],
    sources: (
      <>
        출처(모두 {CHK} 확인): Wise의 미국, 영국, 유로존, 호주, 캐나다 카드 수수료 페이지와 영국 요금 페이지, Monzo 수수료 안내,
        Starling 입출금 계좌 페이지, 미국 발급사 3곳의 카드 페이지. 이 표에는 Revolut과 Charles Schwab의 수수료 및 한도 정보가 포함되어 있지 않습니다. 이용하기
        전에 revolut.com과 schwab.com에서 확인하세요.
      </>
    ),
    checked: <>최종 확인: {CHK} · https://wise.com/gb/pricing/card-fees · https://www.starlingbank.com/current-account/ · monzo.com</>,
    cta: "Wise 계좌 만들기 →",
  },
  nextStep: {
    label: "다음 단계",
    h2: "도착 전 준비: 모바일 데이터와 공항 열차",
    intro: "카드 앱, 부정 사용 감지 알림, 3-D Secure 인증 코드는 모두 일본에서 휴대폰이 인터넷에 연결되어 있어야 쓸 수 있습니다. 출발 전에 모바일 데이터와 공항 열차를 준비하세요.",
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
        why: "나리타공항에서 닛포리와 우에노까지 가장 빠른 열차입니다. 출발 전에 예약하면 공항에 도착한 뒤 바로 승강장으로 이동할 수 있습니다.",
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
  esimLead: "카드를 골랐다면 도착 전에 모바일 데이터를 준비하세요.",
  criteria: {
    label: "고르는 기준",
    h2: "일본 여행 카드를 고를 때 확인할 것",
    items: [
      {
        title: "해외 결제 수수료 없음",
        desc: "일반 카드는 엔화 결제 시마다 일정 비율의 수수료를 부과할 수 있습니다. 출발 전에 본인 카드 약관에서 \"해외 결제 수수료(foreign transaction fee)\"를 확인하세요. 이 페이지 표에 있는 카드는 수수료가 없다고 밝히거나, 부과하는 환전 수수료를 공개하고 있습니다.",
      },
      {
        title: "매매기준율 또는 카드 브랜드 환율",
        desc: "Wise는 매매기준율로 환전하고, Monzo와 Starling은 Mastercard 환율을 그대로 적용합니다. 카드 브랜드 환율에 자체 환전 마진을 추가하는 카드는 명세서에 수수료 항목이 없어도 엔화로 결제할 때마다 추가 비용이 발생합니다.",
      },
      {
        title: "여행에 맞는 무료 ATM 인출 한도",
        desc: "일본은 작은 식당, 신사, 지방 버스에서 아직 현금을 씁니다. 자국 통화 기준의 월간 ATM 무료 인출 한도를 확인하고, 일본 ATM 운영사가 1회마다 부과하는 자체 수수료도 따로 확인하세요.",
      },
      {
        title: "IC 칩, PIN, 다른 국제 카드 브랜드의 카드",
        desc: "세븐은행은 마그네틱 스트라이프로 인출하면 ¥30,000, IC 칩이면 ¥100,000까지이므로 IC 칩 카드가 중요합니다. 같은 브랜드 카드 두 장이 아니라 Visa 한 장과 Mastercard 한 장을 챙기면, 한 장이 거절되어도 쓸 카드가 남습니다.",
      },
    ],
  },
  six: {
    label: "카드 6장 비교",
    h2: "일본에서 사용할 수 있는 트래블카드와 카드별 추천 대상",
    intro: <>여섯 장 모두 일본에서 쓸 수 있으며, 카드별로 적합한 이용 조건이 다릅니다. 수치는 각 발급사 페이지에서 {CHK}에 확인했습니다.</>,
    suitsLabel: "추천 대상:",
    cards: [
      {
        name: "Wise",
        q: "Wise 카드는 일본에서 쓸 수 있나요?",
        a: "네. 세븐은행과 유초은행 ATM, 카드 결제가 가능한 매장의 결제 단말기에서 쓸 수 있습니다. 매매기준율로 환전하며 환전 수수료는 0.24%부터이고, ATM 현금 인출은 계좌 개설 국가별 한도 내에서 수수료가 없습니다. 월 250 USD, 250 GBP, 250 EUR, 호주는 400 AUD, 캐나다는 100 CAD, 싱가포르는 100 SGD입니다.",
        suits: "대부분의 여행자, 특히 미국, 유로존, 호주에서 오는 여행자.",
        more: (
          <>
            자세히: <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>일본에서 Wise 카드: ATM 수수료와 무료 한도(영어)</Link>.
          </>
        ),
      },
      {
        name: "Revolut",
        q: "Revolut은 일본에서 쓸 수 있나요?",
        a: "네. 해당 카드 브랜드를 지원하는 ATM과 결제 단말기에서 체크카드로 쓸 수 있습니다. ATM 무료 인출 한도와 추가 수수료 없는 환전 한도는 플랜과 계좌 국가에 따라 다르므로 여기에는 수치를 적지 않았습니다. 앱의 플랜 화면이나 revolut.com에서 본인 한도를 확인하세요.",
        suits: "이미 Revolut 요금제를 이용 중이며 해당 한도를 알고 있는 여행자.",
        more: (
          <>
            자세히: <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>일본에서 Revolut 카드: 플랜, 주말, ATM(영어)</Link>.
          </>
        ),
      },
      {
        name: "Monzo",
        q: "Monzo는 일본에서 쓸 수 있나요?",
        a: "네. Monzo는 \"Monzo 카드로 어떤 통화로든 수수료 없이\" 결제할 수 있고 Mastercard 환율을 적용한다고 밝힙니다. 유럽경제지역(EEA) 외 국가에서의 현금 인출은 30일마다 £200까지 무료, 이후 3%입니다.",
        suits: "수수료 없는 카드 결제를 원하는 영국 거주자.",
      },
      {
        name: "Starling",
        q: "일본 여행 시 Starling Bank 카드는 누구에게 적합한가요?",
        a: "Starling은 해외 결제와 인출에 \"저희 수수료가 없다\"고 밝히고 Mastercard 환율을 사용합니다. 현금 인출은 현지 통화 기준 하루 £300 상당까지이며, 일본 ATM 운영사의 자체 수수료는 별도입니다.",
        suits: "카드 결제뿐 아니라 현금 인출도 수수료 없이 하고 싶은 영국 거주자.",
      },
      {
        name: "Charles Schwab Investor Checking",
        q: "Charles Schwab은 일본에서 쓸 수 있나요?",
        a: "미국 체크카드입니다. 카드의 국제 브랜드 로고가 아래 ATM 표의 세븐은행 및 유초은행 지원 브랜드 목록에 있는지 확인하세요. ATM 수수료 조건은 여기에 적지 않았으므로, 해외에서 쓰기 전에 schwab.com에서 확인하세요.",
        suits: "이미 Schwab 계좌가 있는 미국 거주자.",
      },
      {
        name: "해외 결제 수수료 없는 미국 신용카드",
        q: "일본에서는 어떤 미국 신용카드가 좋나요?",
        a: "Capital One VentureOne(연회비 $0), Capital One Venture($95), Chase Sapphire Preferred($95)는 모두 미국 밖에서 결제할 때 해외 결제 수수료가 없다고 밝힙니다. 현금 인출이 아닌 카드 결제에 사용하세요. 신용카드로 ATM에서 인출하면 현금서비스로 처리됩니다.",
        suits: "호텔 예약, 철도 패스 구매 등 결제 금액이 큰 예약을 하는 미국 여행자.",
      },
    ],
  },
  starling: {
    label: "Starling",
    h2: "Starling 카드는 일본에서 쓸 수 있을까?",
    paras: [
      <>
        네. Starling Bank는 개인 입출금 계좌에 대해 &ldquo;해외 결제와 인출에 저희 수수료가 없습니다&rdquo;라고 밝히고 Mastercard 환율을
        사용하며, 현금 인출은 현지 통화 기준 하루 £300 상당까지입니다.
      </>,
      <>
        일본 ATM 운영사는 그래도 자체 수수료를 부과할 수 있으며(유초은행은 일부 해외 발급 카드의 이용 수수료를 1회 세금 포함 ¥220으로 안내), 결제 단말기나 ATM 화면에 두 통화가 표시되면 파운드가 아니라 엔화 버튼을 누르세요. Wise와 비교하면 Starling은 이미 계좌가 있는 영국 거주자에게, Wise는
        엔화를 미리 보유하고 싶거나 월간 ATM 무료 인출 한도가 명시된 카드를 원하는 사람에게 맞습니다. {CHK} starlingbank.com에서 확인.
      </>,
    ],
  },
  resident: {
    label: "일본 거주자",
    expats: {
      h2: "일본에 거주하는 외국인에게 추천할 만한 다중 통화 카드는?",
      intro: (
        <>
          일본 내 주소가 있는 외국인이 쓸 수 있고 일본 거주자용 수수료를 공개한 다중 통화 카드는 Wise와 Revolut이며, 둘 다 ATM 현금 인출이
          월 25,000 JPY까지 무료입니다. 일본에서 발급받는 Wise 카드는 발급비가 1,200 JPY이며 해외 결제 수수료가 없고, 한도를 넘으면 100 JPY + 1.75%입니다.
          Revolut의 무료 Standard 플랜은 한도를 넘으면 2%, 월 300,000 JPY를 넘는 환전에 0.5%(주말 1%)입니다.
        </>
      ),
      headers: ["일본 거주자 계좌", "Wise(일본)", "Revolut Standard(일본)"],
      rows: [
        ["결론: 일본 주소로 발급받을 수 있는 카드", "Wise: 발급 1,200 JPY, 월 이용료 없음", "Revolut Standard: 무료 플랜"],
        ["해외 또는 다른 통화로 결제", "해외 결제 수수료(海外事務手数料) 없음. 환전 수수료는 부과됨", "최근 1개월 환전 금액 300,000 JPY까지 추가 수수료 없음, 초과분은 0.5%, 주말은 1%"],
        ["월간 ATM 무료 인출 한도", "25,000 JPY", "25,000 JPY"],
        ["무료 한도를 넘는 ATM 인출", "100 JPY + 초과분의 1.75%", "인출 금액의 2%"],
        ["ATM 운영사 자체 수수료", "별도로 부과될 수 있음", "별도로 부과될 수 있음"],
      ],
      note: (
        <>
          최종 확인: {N30} · https://wise.com/jp/pricing/card-fees ·{" "}
          <a href={REVOLUT_JP_FEES_URL} target="_blank" rel={PLAIN_REL}>{REVOLUT_JP_FEES_URL}</a> · help.revolut.com/en-JP. 25,000 JPY
          한도는 일본 계좌 기준이며, 다른 국가에서 개설한 계좌의 카드는 아래 국가별 표에 있는 그 나라의 한도가 그대로 적용됩니다. 순위 사이트나
          평점은 쓰지 않았습니다. &ldquo;추천할 만한&rdquo;은 검색어의 표현이고, 답은 일본 수수료를 공개한 카드 두 장입니다.
        </>
      ),
    },
    students: {
      h2: "일본 유학생에게 추천할 만한 다중 통화 카드는?",
      paras: [
        <>
          일본의 학교에 입학해 현지 주소가 있는 학생은 같은 Wise 일본 카드(1,200 JPY, 월 25,000 JPY까지 ATM 무료)나 Revolut의 무료 Standard
          플랜(25,000 JPY까지 무료, 이후 2%)을 만들 수 있습니다. 본국의 은행 계좌를 계속 사용하는 단기 교환학생은 아래 국가별 표의 본국 카드,
          예를 들어 월 250 USD, 250 GBP, 250 EUR의 Wise를 쓰세요.
        </>,
        <>
          일본에서 휴대폰 회선도 필요한 학생은{" "}
          <Link href="/guides/esim/japan-sim-card-for-students" hrefLang="en" style={L}>일본 유학생 SIM 카드(영어)</Link>에서 SIM 이용 정보를 확인하세요.
        </>,
      ],
    },
    freelancers: {
      h2: "일본 프리랜서에게 추천할 만한 다중 통화 카드는?",
      para: (
        <>
          일본에 사는 프리랜서도 외국인 거주자와 같은 Wise 일본 카드 조건(월 25,000 JPY까지 ATM 무료, 이후 100 JPY + 1.75%)이 적용되며,
          Wise는 법인용 비즈니스 계좌를 따로 운영합니다. 계좌를 만들기 전에 wise.com/jp에서 대금 청구 방식에 맞는 계좌 유형을 확인하세요.
        </>
      ),
    },
  },
  country: {
    label: "국가별",
    h2: "호주, 영국, 미국에서 일본으로 여행할 때는 어떤 카드가 좋을까?",
    paras: [
      <>
        호주와 미국에서 출발하는 여행자에게는 Wise를 추천합니다. 무료 ATM 인출이 각각 월 400 AUD와 250 USD이며, 호주 계좌의 무료 인출 한도는 Wise가 공개한 한도 중 가장 높습니다.
        영국에서는 영국의 인터넷 전문은행인 Monzo나 Starling을 주로 사용하고 Wise 카드는 보조 카드로 챙기세요. Monzo는 해외 카드 결제에 수수료가 없다고,
        Starling은 해외 결제와 인출에 자체 수수료가 없다고 밝히기 때문입니다.
      </>,
      <>
        국가에 따라 답이 달라지는 이유는 Wise의 무료 ATM 한도가 현재 체류 중인 국가가 아니라 계좌를 개설한 국가를 기준으로 하기 때문입니다. 캐나다
        계좌는 월 100 CAD, 호주 계좌는 그 네 배입니다. 싱가포르 계좌는 100 SGD이고, 말레이시아 계좌는 금액뿐 아니라 인출 횟수에도 제한이 있습니다.
        월 2회, 1,000 MYR까지 무료입니다.
      </>,
    ],
    wise: {
      headers: ["계좌 개설 국가", "Wise 카드 발급 비용", "ATM 무료 인출 한도", "무료 인출 한도 초과 시"],
      rows: [
        ["미국", "9 USD", "월 250 USD", "250 USD를 넘은 뒤의 인출은 1회당 1.95 USD + 1.95%"],
        ["영국", "7 GBP", "월 250 GBP", "250 GBP 초과분의 2.69%"],
        ["유로존", "7 EUR", "월 250 EUR", "250 EUR 초과분의 2.69%"],
        ["호주", "10 AUD", "월 400 AUD", "400 AUD 초과분의 2.69%"],
        ["캐나다", "무료", "월 100 CAD", "2.69 CAD + 100 CAD 초과분의 2.69%"],
        ["싱가포르", "8.50 SGD", "월 100 SGD", "100 SGD 초과분의 1.75%"],
        ["말레이시아", "13.70 MYR", "월 2회, 1,000 MYR까지", "세 번째 인출부터 1회당 5 MYR, 1,000 MYR 초과분의 1.75%"],
      ],
      note: <>wise.com/us, /gb, /de, /au, /ca, /sg, /my의 pricing/card-fees, {CHK} 확인. 위 수치와 별도로 일본 ATM 운영사 수수료가 있습니다.</>,
    },
    picks: {
      h3: "계좌 개설 국가별 주 사용 카드 추천",
      headers: ["국가", "주 사용 카드", "이유", "함께 준비할 보조 카드"],
      rows: [
        ["미국", "Wise", "카드 발급비는 9 USD(최초 1회)이며, 매매기준율을 적용하고 월 250 USD까지 수수료 없이 현금 인출 가능.", "호텔과 큰 예약에는 해외 결제 수수료 없는 Visa나 Mastercard 신용카드."],
        ["영국", "Monzo 또는 Starling", "Monzo는 해외 카드 결제가 무료이고 유럽경제지역(EEA) 외 국가에서의 현금 인출은 30일마다 £200까지 무료(이후 3%)라고 밝히며, Starling은 해외 결제와 인출에 자체 수수료가 없고 현금은 하루 £300까지라고 밝힘.", "인터넷 전문은행 카드의 무료 인출 한도에 더해 월 250 GBP의 ATM 무료 한도가 있는 Wise."],
        ["호주", "Wise", "다섯 나라 중 가장 큰 무료 한도: 월 400 AUD 무료, 초과분 2.69%, 카드 발급비 10 AUD.", "해외 결제 수수료(international transaction fee) 없는 호주 신용카드. 본인 카드의 약관을 확인하세요."],
        ["캐나다", "Wise(현금 인출 시 한도에 주의)", "카드는 무료지만 캐나다 한도는 다섯 나라 중 가장 적음: 월 100 CAD, 이후 2.69 CAD + 2.69%.", "카드로 낼 수 있는 것은 모두 해외 결제 수수료 없는 캐나다 신용카드로 결제해 무료 현금 인출 한도를 아껴 쓰세요."],
        ["유로존", "Wise", "월 250 EUR 무료, 초과분 2.69%, 카드 발급비 7 EUR.", "다른 국제 카드 브랜드의 보조 카드. 같은 브랜드 두 장이 아니라 Visa 한 장과 Mastercard 한 장."],
        ["싱가포르", "Wise, 현금보다 카드 결제용", "카드 발급비 8.50 SGD. 현금은 월 100 SGD까지만 무료, 이후 초과분의 1.75%.", "고액 결제에는 해외 결제 수수료가 없는 싱가포르 발급 카드. 본인 카드의 약관을 확인하세요."],
        ["말레이시아", "Wise, 한 번에 많은 금액을 2회 인출", "카드 발급비 13.70 MYR. 월 2회 1,000 MYR까지 무료, 이후 1회당 5 MYR이므로 인출 횟수를 줄이고 한 번에 많은 금액을 인출하는 것이 가장 유리함.", "예비용으로 다른 국제 카드 브랜드의 보조 카드."],
      ],
    },
    us: {
      h3: "해외 결제 수수료 없는 미국 신용카드",
      intro: (
        <>
          여기서는 카드 세 장의 연회비와 해외 결제 수수료에 대해 발급사가 직접 공개한 내용만 소개합니다. 신규 가입 혜택과 포인트 가치는 매달 바뀌며,
          엔화로 결제할 카드를 고르는 기준이 아닙니다.
        </>
      ),
      headers: ["카드", "연회비", "해외 결제 수수료에 대한 발급사의 설명"],
      rows: [
        ["Capital One VentureOne Rewards", "$0", "\"미국 밖에서 결제할 때 거래 수수료를 내지 않습니다.\""],
        ["Capital One Venture Rewards", "$95", "\"해외 결제 수수료 없음\"."],
        ["Chase Sapphire Preferred", "연회비 $95", "\"미국 밖에서 카드로 결제할 때 해외 결제 수수료를 내지 않습니다.\""],
      ],
      note: <>capitalone.com과 creditcards.chase.com의 카드 페이지, {CHK} 확인. 연회비와 조건은 바뀌므로 신청 전에 발급사 페이지에서 확인하세요.</>,
    },
  },
  networks: {
    label: "국제 카드 브랜드",
    h2: "일본에서는 Visa와 Mastercard 중 어느 쪽이 좋을까?",
    paras: [
      <>
        뚜렷하게 나은 쪽은 없으며, 여행자들이 주로 이용하는 일본의 두 ATM 운영사 모두 두 카드 브랜드를 지원합니다. 같은 브랜드의 카드 두 장 대신 Visa와 Mastercard를 한 장씩 챙기세요. 여행 중 카드 이용에 차이를 만드는 것은 바로 이 선택입니다.
      </>,
      <>
        세븐은행은 해외 발급 카드 중 Visa(PLUS 포함), Mastercard(Maestro, Cirrus 포함), UnionPay, American Express, JCB, Discover, Diners Club 이용이 가능하다고 안내합니다. 유초은행은 VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China UnionPay, DISCOVER를 안내합니다. JCB는
        일본의 국제 카드 브랜드이므로 두 목록에 모두 있고, 일본 전역의 결제 단말기에서 볼 수 있는 브랜드입니다. American Express는 세븐은행 목록에는 있지만
        유초은행 목록에는 없으므로, American Express 카드 한 장만 준비해서는 안 되는 구체적인 이유입니다. 두 목록 모두 {CHK} 확인.
      </>,
    ],
  },
  debitCredit: {
    label: "체크카드 vs 신용카드",
    h2: "일본에서는 체크카드와 신용카드 중 무엇을 쓸까?",
    paras: [
      <>
        둘 다 쓰되 용도를 나누세요. 현금 인출과 일상 결제에는 다중 통화 체크카드, 호텔 예약, 철도 패스 구매 등 구매자 보호가 필요한 고액 결제에는 해외
        결제 수수료 없는 신용카드입니다. 하지 말아야 할 것은 신용카드로 ATM에서 엔화를 인출하는 것입니다. 현금서비스로 처리됩니다. 일반적으로 현금서비스 수수료가 부과되며 인출일부터 이자가 발생합니다.
      </>,
      <>
        선불 여행용 카드는 체크카드와 신용카드의 중간 형태입니다. 환율이 쓸 때가 아니라 충전할 때 고정되므로, 그날 적용된 환율을 여행 내내
        받아들이게 되고, 엔화 환율이 변동하더라도 이미 적용된 환율은 되돌릴 수 없습니다.
      </>,
      <>
        신용카드에 포함된 여행자 보험에만 의존하고 있나요? 카드에 딸린 보험의 상당수는 의료비를 먼저 지불한 뒤 보험금을 청구하는 방식이며, 일본 병원에서는 진료비 전액을 먼저 지불해야 합니다. 카드의 해외 의료비 한도를 확인하거나, 출발 전에{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan" style={L}>일본 여행자 보험 추천</Link>에서 비교하세요.
      </>,
    ],
  },
  avoid: {
    label: "주의",
    h2: "피해야 할 카드와 결제 방식",
    headers: ["카드 / 방식", "피해야 하는 이유"],
    rows: [
      ["해외 결제 수수료가 부과되는 카드", "엔화 결제마다 수수료가 부과되고, ATM 현금 인출에도 부과되는 경우가 많습니다. 예비 카드로는 괜찮지만 매일 쓰는 카드로는 맞지 않습니다."],
      ["선불 여행용 카드", "환율은 쓸 때가 아니라 충전할 때 고정되고, 수수료는 발급사마다 정합니다. 발급받기 전에 매매기준율을 적용하는 카드와 비교하세요."],
      ["자국 통화로 결제(DCC)", "카드는 아니지만 흔히 발생하지만 피할 수 있는 추가 비용입니다. 카드의 환율 대신 단말기나 ATM 운영사의 환율이 적용됩니다. 항상 엔화를 고르세요."],
    ],
  },
  minimise: {
    label: "수수료 줄이기",
    h2: "일본에서 수수료를 줄이려면 어떤 카드를 쓸까?",
    paras: [
      <>
        매매기준율로 환전하고 월 무료 ATM 인출 한도가 있는 카드, 즉 Wise나 (계좌가 있다면) 영국 인터넷 전문은행의 카드를 이용하면서 다음 두 가지 원칙을 지키세요. 항상 엔화로 결제하고, 현금은 소액으로 여러 번 인출하기보다 한 번에 많은 금액을 인출하는 것입니다.
      </>,
      <>
        두 번째 원칙의 계산은 다음과 같습니다. 현금 인출 시 발생하는 수수료는 두 가지이며 부과 방식이 다릅니다. 본인 카드의 수수료는 월 한도를 넘은
        금액에 대한 비율이므로 인출 횟수와 관계가 없습니다. 일본 ATM 운영사의 수수료는 거래 1회마다 부과됩니다(유초은행은 1회 세금 포함 ¥220을 안내). 세븐은행은 한 번에 ¥100,000까지 인출할 수 있으므로, 일주일 쓸 현금을 가장 적은 비용으로 준비할 수 있습니다.
      </>,
    ],
    list: [
      "해외 결제 수수료 없는 Visa나 Mastercard 카드를 쓰고, 다른 국제 카드 브랜드의 카드를 한 장 더 챙기세요",
      "모든 단말기에서 엔화로 결제하세요(아래 DCC 섹션 참고)",
      "ATM 인출 횟수는 줄이고 한 번에 많은 금액을 인출하되, 월간 총인출액은 무료 한도 이내로 유지하세요",
      "출발 전에 자국 통화로 미리 결제할 수 있는 것은 결제해 두면 엔화로 별도로 환전할 필요가 없습니다",
    ],
    after: (
      <>
        인출 금액을 정하려면{" "}
        <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={L}>일본 여행 엔화 환전 얼마</Link> 가이드에서
        여행 기간별 현금 예산을 계산해, 카드의 무료 한도에 맞춰 ATM 이용 횟수를 계획하세요.
      </>
    ),
  },
  atms: {
    label: "일본 ATM",
    h2: "일본 ATM에서 해외 발급 카드를 사용하면 수수료가 부과될까?",
    intro: (
      <>
        수수료가 부과될 수 있으며, 카드 발급사의 수수료와는 별개입니다. 유초은행은 1회 세금 포함 ¥220의 수수료를 안내하고 있지만, 세븐은행은 카드
        브랜드에 따라 다르다고만 밝히고 해외 발급 카드 페이지에 금액을 적지 않았으므로 아래 표에도 해당 수수료 금액을 기재하지 않았습니다.
      </>
    ),
    headers: ["ATM", "이용 가능한 카드 브랜드", "자체 수수료", "인출 1회 한도", "이용 시간"],
    rows: [
      ["세븐은행: 세븐일레븐 매장 안", "Visa(PLUS 포함), Mastercard(Maestro, Cirrus 포함), UnionPay, American Express, JCB, Discover, Diners Club", "수수료 금액 미공개. 세븐은행은 \"해외 발급 카드의 수수료는 카드 브랜드에 따라 다릅니다\"라고만 밝히며, 거래마다 부과.", "인출 1회 ¥100,000. ATM이 IC 칩 대신 마그네틱 스트라이프를 읽으면 ¥30,000", "Visa와 Mastercard는 00:00~24:00, UnionPay, JCB, Discover는 00:10~23:50, American Express는 00:05~23:50"],
      ["유초은행(Japan Post Bank): 우체국, 지점, 일부 패밀리마트", "VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China UnionPay, DISCOVER", "\"해외에서 발급된 일부 카드를 이용하면 ATM 이용 수수료(1회 ¥220, 세금 포함)가 부과될 수 있습니다.\"", "1회 인출 한도 ¥50,000", "우체국과 지점은 월~토 7:00~23:00, 일요일과 공휴일 7:00~21:00. 패밀리마트 내 ATM은 0:05~23:55"],
    ],
    note: (
      <>
        sevenbank.co.jp와 jp-bank.japanpost.jp의 해외 발급 카드 페이지, {CHK} 확인. 이온몰 안의 이온은행 ATM은 세 번째 네트워크이며 이
        표에는 넣지 않았습니다. ATM 위치는{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>일본 ATM 가이드(영어)</Link>를, ATM 인출과 공항·시내 환전소의
        비교는{" "}
        <Link href="/guides/money/currency-exchange-japan" hrefLang="en" style={L}>일본 환전 가이드(영어)</Link>를 보세요.
      </>
    ),
  },
  yen: {
    label: "엔화로 결제",
    h2: "엔화와 자국 통화 중 무엇으로 결제할까?",
    paras: [
      <>
        항상 엔화입니다. 일본의 결제 단말기나 ATM에 자국 통화 결제 옵션이 표시되면 그것이 자국 통화 결제(DCC)이며, 환율은 카드가 아니라
        가맹점이나 ATM 운영사가 정합니다. 직접 고른 카드의 환율 대신 직접 고르지 않은 환율을 적용받는 셈입니다.
      </>,
      <>
        실제 결제 화면에는 선택 버튼이 두 개 표시됩니다. 하나는 엔화 금액이고, 다른 하나는 달러, 파운드, 유로로 환산한 금액입니다. 엔화 쪽을 고르세요. ATM에서도 현금이 나오기 전에 같은 선택 화면을 보여 줍니다. 환전을 거절하고 엔화를 받으면, 처음 카드를 고를 때 기준으로 삼은 해당 카드의 환율로 환산됩니다.
      </>,
      <>
        <strong>계산 예시(설명용 숫자이며 실제 환율이 아닙니다):</strong> ¥10,000 결제. 엔화 버튼을 누르면 ¥10,000이 청구되고 카드에 적용되는 환율로 결제 금액이 환산됩니다. Wise는 매매기준율, Monzo와 Starling은 Mastercard 환율입니다. 자국 통화 버튼에는 단말기 운영사가 고른 환율로 환산된 고정 금액, 예를 들어 달러나 파운드로 70.00이 표시됩니다. 카드 앱에서 같은 ¥10,000을 환산한 금액이 67.00이라면 그 차이 3.00, 약 4.5%가 자국 통화 결제(DCC)를 선택했을 때의 추가 비용입니다. 계산대에서는 카드 환율로 환산한 금액을 확인할 수 없으므로 규칙은 늘 같습니다. 엔화 버튼을
        누르세요. 비접촉식 결제 단말기에 카드를 댈 때도 마찬가지입니다. 열차를 포함해 비접촉 결제를 이용할 수 있는 곳은{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={L}>일본의 비접촉식 결제(영어)</Link>를 보세요.
      </>,
      <>
        2026년 11월 1일부터는 쇼핑하는 날 엔화 결제가 더 중요합니다.{" "}
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>일본의 면세 제도가 환급 방식(영어)</Link>으로 바뀌어,
        계산대에서 소비세 10%를 먼저 내고 출국할 때 세관 확인을 받은 뒤에야 돌려받기 때문입니다. 매장에서 카드 환급 방식을 지원하는 경우 결제한
        카드로 환급됩니다.
      </>,
    ],
  },
  howTo: {
    label: "실전 팁",
    h2: "일본에서 여행 카드를 쓰는 방법",
    steps: [
      {
        title: "출발 전에 카드를 발급받고 잔액 충전하기",
        desc: "앱으로 신청한 카드는 우편으로 배송되므로 출발 훨씬 전에 신청하고, 출발 전에 잔액을 충전해 두세요. Wise는 계좌에 엔화를 보유할 수 있어 미리 매매기준율로 환전해 둘 수 있습니다.",
      },
      {
        title: "항상 일본 엔화(JPY)로 결제하기",
        desc: "결제 단말기와 ATM에서 엔화와 자국 통화 중 하나를 고르라는 화면(DCC)이 나올 수 있습니다. 항상 엔화를 고르세요. DCC 환율은 카드가 아니라 가맹점이나 ATM 운영사가 정합니다.",
      },
      {
        title: "현금은 세븐일레븐이나 유초은행 ATM에서",
        desc: "세븐일레븐 매장 안의 세븐은행 ATM은 Visa와 Mastercard를 24시간 지원하며, IC 칩 카드는 1회 ¥100,000까지 인출할 수 있습니다. 우체국의 유초은행 ATM은 월~토 7:00~23:00에 운영하며 거래 1회 ¥50,000까지입니다.",
      },
      {
        title: "예비 카드와 비상용 현금 챙기기",
        desc: "Visa와 Mastercard를 각각 한 장씩 챙기고, 카드를 받지 않는 곳을 위해 엔화 현금도 조금 가지고 다니세요.",
      },
    ],
  },
  cash: {
    label: "현금 vs 카드",
    h2: "일본에서는 아직 현금이 필요할까?",
    intro: <>네, 2026년에도 필요합니다. 일본은 현금 없는 결제 환경으로 크게 바뀌었지만, 여전히 현금이 꼭 필요한 상황이 많습니다.</>,
    list: [
      "작은 식당, 라멘집, 이자카야는 대부분 현금만 받습니다",
      "사찰 입장료, 신사 참배 시 내는 새전, 자동판매기에는 동전과 지폐가 필요합니다",
      "지방과 작은 마을에서는 카드를 받는 곳이 적습니다",
      "저렴한 숙소와 게스트하우스 중에는 아직 현금을 선호하는 곳이 있습니다",
    ],
    paras: [
      <>
        실용적인 방법: 도착하면 세븐일레븐이나 유초은행 ATM에서 ¥20,000~¥30,000을 인출해 가지고 다니고, 필요할 때 추가로 인출하세요. 호텔, 프랜차이즈 식당, 편의점에서는 트래블카드로, 나머지는 현금으로 결제합니다.
      </>,
      <>
        카드를 쓸 수 있는 곳과 없는 곳은{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>일본 현금 vs 카드 가이드(영어)</Link>에 자세히 정리했습니다.
      </>,
      <>
        출발 전에는 트래블카드 외에도 준비할 것이 있습니다. 모바일 데이터는{" "}
        <Link href="/ko/guides/esim/best-esim-japan" style={LA}>일본 eSIM 추천</Link> 가이드를 먼저 확인하고, 여러 명이 함께 쓴다면{" "}
        <Link href="/ko/guides/esim/best-pocket-wifi-japan" style={LA}>일본 포켓와이파이 대여</Link>를 보세요. 출발 전에 카드로 결제할 입장권은 도쿄의 <Link href="/ko/guides/attractions/teamlab-planets-tickets" style={LA}>팀랩 플래닛 예약</Link>과 오사카의{" "}
        <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={LA}>USJ 익스프레스 패스</Link>를 참고하세요.
      </>,
    ],
  },
  faq,
  related: [
    { href: "/guides/money/wise-vs-revolut-japan", title: "일본 여행 Wise vs Revolut 2026(영어)" },
    { href: "/ko/guides/money/best-travel-insurance-japan", title: "일본 여행자 보험 추천 2026: 가격·보장 비교" },
    { href: "/guides/money/wise-card-japan", title: "일본에서 Wise 카드 2026: ATM 수수료와 무료 한도(영어)" },
    { href: "/guides/money/cash-vs-card-japan", title: "일본 현금 vs 카드 2026(영어)" },
    { href: "/guides/money/atms-in-japan", title: "일본 ATM: 해외 발급 카드와 수수료 2026(영어)" },
    { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
    { href: "/guides/money", title: "일본 화폐·결제 가이드 전체(영어)" },
    { href: "/guides/money/contactless-payment-japan", title: "일본의 비접촉식 결제: 지하철, JR, 매장(영어)" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoBestTravelCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <TravelCardIntl
      copy={copy}
      updated={updated}
      updatedLabel={dateLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          heading="출발 전에 카드로 예약할 수 있는 것은?"
          intro="엔화로 표시된 가격과 이용 날짜가 정해진 상품은 모두 해당합니다. 모바일 데이터, 교통 패스, 공항 열차, 당일 투어입니다. 자국 통화로 미리 결제해 두면 여행 중 환전 횟수가 줄고, 창구에서 자국 통화 결제(DCC) 화면을 접하는 횟수도 줄어듭니다."
          items={tripPrepItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 보기 →",
              why: "여행용 모바일 데이터는 공항 카운터에서 엔화로 사는 것보다 미리 구매하는 편이 저렴합니다. 휴대폰이 인터넷에 연결되어 있어야 카드로 결제하기 전에 결제 단말기에 표시된 환율을 확인하거나 자국 통화 결제(DCC)를 거부할 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "도쿄 메트로와 도에이 지하철 개찰구에서는 해외 발급 비접촉식 결제 카드를 사용할 수 없으므로, 이 요금은 ATM에서 인출한 현금으로 지불하게 됩니다. 24, 48, 72시간권이 있으면 탈 때마다 계산할 필요가 없습니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 확인 →",
              why: "공항 열차는 도착해서 매표소에서 사는 대신 출발 전에 카드로 구매할 수 있는 몇 안 되는 일본 교통 승차권으로, 여행의 첫 교통비이자 가장 큰 교통비를 미리 결제해 별도로 환전할 필요가 없어집니다.",
            },
            {
              label: "도쿄 출발 후지산·하코네 당일 투어",
              ctaLabel: "당일 투어 확인 →",
              why: "후지산이나 하코네 당일 여행은 소액을 여러 번 결제하는 대신 한 번에 결제할 수 있는 일정입니다. 출발 전에 카드로 결제하면 하루 일정에 필요한 환전을 열 번 넘게 할 필요 없이 한 번으로 끝낼 수 있습니다.",
            },
          ])}
        />
      }
    />
  );
}
