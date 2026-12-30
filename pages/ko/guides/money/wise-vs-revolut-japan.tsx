import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WiseVsRevolutIntl, {
  APPLE_TRANSIT_URL,
  L,
  LA,
  PLAIN_REL,
  REVOLUT_JP_CARD_URL,
  REVOLUT_JP_CASH_URL,
  REVOLUT_JP_FX_URL,
  REVOLUT_JP_PLANS_URL,
  REVOLUT_UK_CASH_URL,
  REVOLUT_URL,
  WISE_APPLE_PAY_URL,
  WISE_FEES_URL,
  WISE_REL,
  WISE_SUICA_URL,
  X,
  checked,
  payBeforeLandItems,
  tripPrepItems,
  type WiseVsRevolutCopy,
} from "../../../../components/WiseVsRevolutIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/wise-vs-revolut-japan (task jtk-20261230-TR01). The same
 * sections, tables, figures, check dates, Wise links and Klook products as the English page; the
 * layout and the source URLs are components/WiseVsRevolutIntl.tsx.
 *
 * Title: "와이즈 레볼루트 비교" with "트래블카드" (card-gorilla, tilnote and Korean comparison pages
 * write the two names in Hangul and file them under 트래블카드; checked 29 Dec 2026). No Korean
 * travel card (트래블월렛 and the like) is added: the English page names none.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/wise-vs-revolut-japan";
const CHECKED = checked(LOCALE);
const EN = "(영어)";

const TITLE = "와이즈 레볼루트 비교 2026: 일본 여행 트래블카드";
const H1 = "일본 여행 Wise vs Revolut(2026): 와이즈·레볼루트 중 어느 카드가 나을까?";
const DESC = "와이즈 레볼루트 비교: 결제는 Wise, 현금 인출이 많으면 Revolut. 무료 ATM 한도 초과 시 2.69%와 2%.";

const ATM_OPERATOR_FEE = "별도. 유초은행은 ¥220이 부과될 수 있다고 안내하며, 세븐은행은 금액을 공개하지 않습니다.";

const faq = [
  {
    q: "일본 여행에는 Wise와 Revolut 중 어느 쪽이 더 나은가요?",
    a: `카드 결제와 환전에는 Wise가 더 낫습니다. 매일 매매기준율을 적용하고 환전 수수료는 0.24%부터이며, 월 이용료가 없고 요금 페이지에 주말 추가 수수료가 기재되어 있지 않습니다. 현금을 많이 인출한다면 Revolut이 맞습니다. 무료 ATM 한도를 넘은 금액에 2%를 부과해 영국·유로존 Wise 카드의 2.69%보다 낮고, 유료 플랜은 무료 한도가 더 큽니다. 월요일부터 금요일 사이에 월 한도 안에서 환전한다면 Revolut Standard도 환전 비용에서 Wise보다 유리할 수 있습니다. ${CHECKED} 확인.`,
  },
  {
    q: "일본에서 ATM 수수료가 더 낮은 카드는 어느 쪽인가요?",
    a: `한 달 인출액이 적으면 Wise, 많으면 Revolut입니다. 영국 기준으로 Wise는 월 250 GBP까지 무료이고 초과분에 2.69%가 붙습니다. Revolut Standard는 £200 또는 5회까지 무료이고 이후 2%이며, Premium(£400)과 Metal(£800)은 무료 한도가 더 큽니다. 일본에서 개설한 계좌는 두 카드 모두 무료 인출 한도가 ¥25,000부터이며, 초과분에 Wise는 ¥100 + 1.75%, Revolut은 2%입니다. 미국 Wise 카드는 250 USD를 넘으면 인출 1회당 1.95 USD + 1.95%입니다. ${CHECKED} 확인.`,
  },
  {
    q: "세븐일레븐 ATM에서 Wise나 Revolut 카드를 쓸 수 있나요?",
    a: `네. 세븐일레븐 매장의 ATM을 운영하는 세븐은행은 해외 발급 Visa·Mastercard 카드를 00:00~24:00 이용할 수 있으며, 인출 1회 한도는 ¥100,000(마그네틱 띠로 인식하면 ¥30,000)입니다. 세븐은행 자체 수수료는 두 카드의 무료 한도와 별개입니다. ATM 화면에 결제 통화 선택 안내가 표시되면 엔화를 선택하세요. 환전은 Wise나 Revolut이 합니다. ${CHECKED} 확인.`,
  },
  {
    q: "Revolut은 정말 주말에 수수료를 더 받나요?",
    a: `Standard와 Plus는 그렇습니다. 미국 동부 시간 금요일 오후 5시부터 일요일 오후 6시까지 환전 시 Standard는 1%, Plus는 0.5%의 추가 수수료를 부과하며, 일본 시간으로는 토요일 아침부터 월요일 아침까지입니다. Premium, Metal, Ultra는 추가 수수료가 없습니다. Wise의 요금 페이지에는 주말 수수료가 없습니다. 평일에 엔화로 바꿔 두면 주말 결제 금액은 해당 엔화 잔액에서 차감되므로 환전이 일어나지 않습니다. ${CHECKED} 확인.`,
  },
  {
    q: "Wise나 Revolut 수수료와 별도로 일본 ATM이 수수료를 받나요?",
    a: `받을 수 있으며, 두 카드의 무료 한도로는 이 수수료가 면제되지 않습니다. 유초은행은 일부 해외 발급 카드에 1회 ¥220(세금 포함)의 ATM 이용 수수료가 부과될 수 있다고 안내합니다. 세븐은행은 수수료가 카드 브랜드에 따라 다르다고만 밝히고, 해외 발급 카드 페이지에 금액을 공개하지 않습니다. ${CHECKED} 확인.`,
  },
];

const copy: WiseVsRevolutCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "와이즈 레볼루트 비교" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle: <>둘 다 일본 여행에 추천하는 트래블카드이지만, 더 유리한 상황이 서로 다릅니다. 고르는 기준을 정리했습니다.</>,
  badges: [`${CHECKED} 수수료 확인`, "ATM 한도 비교", "주말 수수료 설명"],
  answer: (
    <>
      <strong>일본에서 결제할 때는 Wise가 더 낫습니다.</strong> 요일과 관계없이 매매기준율로 환전하며 환전 수수료는 0.24%부터인 반면, Revolut
      Standard는 주말 환전 시 1%의 추가 수수료를 부과합니다.{" "}
      <strong>현금을 많이 인출한다면 Revolut이 더 저렴합니다.</strong> Wise는 ATM에서 월 250 GBP, 250 USD 또는 250 EUR까지 수수료 없이 인출할 수 있으며 이후
      2.69%(영국·유로존 카드)를 부과하며, Revolut Standard는 £200 또는 5회까지 무료이고 이후 2%입니다. 일본에서 개설한 계좌라면 두 카드
      모두 ¥25,000까지 무료입니다. 두 카드 모두 일본 현지 ATM 이용 수수료는 별도로 부과되며, 수치는 {CHECKED} Wise와 Revolut의 공식 수수료
      페이지에서 확인했습니다.
    </>
  ),
  notAdvice: (
    <>
      <strong>이 가이드는 일반적인 정보 제공을 목적으로 하며, 금융 자문에 해당하지 않습니다.</strong> 수수료, 한도, 플랜은 {CHECKED}에 확인했으며 바뀔 수 있고, 계좌를
      개설한 국가에 따라 다릅니다. 이용하기 전에 공식{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>와{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a> 수수료 페이지에서
      최신 내용을 확인하세요. 이 페이지의 일부 링크는 제휴 링크이며, 이용자에게 추가 비용이 발생하지 않으며, 저희는 제휴 수수료를 받을 수 있습니다.{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>면책 조항 전문{EN} →</Link>
    </>
  ),
  quick: {
    label: "핵심 요약",
    stats: [
      ["카드 결제와 환전", "Wise"],
      ["ATM에서 현금을 많이 인출할 때", "Revolut"],
      ["주말 결제", "Wise"],
    ],
    bottomLine: (
      <>
        <strong>결론:</strong> 요일에 따라 조건이 바뀌지 않으므로 간편함과 주말 결제에는 <strong>Wise</strong>가 더 낫습니다. 현금을 많이
        인출하거나 한도 안에서 평일에 환전한다면(일본 계좌 월 ¥300,000, 영국 £1,000) <strong>Revolut</strong>이 더 낫습니다.
      </>
    ),
    cta: "Wise 계좌 만들기 →",
    more: (
      <>
        두 카드 외에도 비교하고 싶다면 Charles Schwab, Starling, Monzo까지 다룬{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={L}>일본 여행 카드 추천</Link>을 보세요. Revolut만 궁금하다면{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>일본에서 Revolut 카드{EN}</Link>에 요금제별 ATM 무료 인출 한도와
        주말 수수료를 정리했습니다.
      </>
    ),
  },
  bookingLead: "두 카드 모두 앱으로 관리합니다. 도착 전에 모바일 데이터를 준비하세요.",
  lastChecked: "마지막 확인",
  compare: {
    label: "한눈에 비교",
    h2: "일본 여행에는 Wise와 Revolut 중 어느 쪽이 더 나을까?",
    intro: (
      <>
        대부분의 카드 결제에는 일주일 내내 같은 조건이 적용되는 Wise가, 평일에 환전할 수 있거나 ATM에서 현금을 많이 인출한다면 Revolut이
        낫습니다. 아래 표는 Wise와 Revolut의 무료 Standard 플랜을 비교하며, 수수료와 한도는 여행지가 아닌 계좌 개설 국가에 따라
        달라집니다.
      </>
    ),
    caption: <>수수료는 {CHECKED} 확인. 본인에게 적용되는 무료 이용 한도와 기타 한도는 앱에서 확인할 수 있습니다.</>,
    headers: ["", "Wise", "Revolut(Standard)"],
    rows: [
      {
        feature: "일본 여행 기준 결론",
        wise: "카드 결제와 주말 지출에 유리: 매일 같은 환율과 수수료",
        revolut: "ATM에서 현금을 많이 인출할 때(한도 초과분 2%)와 한도 안의 평일 환전에 유리",
      },
      { feature: "월 이용료", wise: "없음", revolut: "Standard는 없음" },
      {
        feature: "환전 수수료",
        wise: "매매기준율에 통화별로 다른 수수료: Wise 영국 페이지 기준 0.24%부터, 미국 페이지 기준 0.23%부터. 보유한 엔화 잔액으로 결제하면 환전 수수료 없음.",
        revolut: "월~금, 월 £1,000(영국)까지 추가 수수료 없음, 이후 1%. 일본 계좌는 월 ¥300,000까지, 이후 0.5%. 엔화 잔액으로 결제하면 Revolut 수수료 없음.",
      },
      { feature: "주말 추가 수수료", wise: "Wise 요금 페이지에 기재 없음", revolut: "+1%(미국 동부 시간 금요일 오후 5시~일요일 오후 6시)" },
      {
        feature: "월 ATM 무료 인출 한도",
        wise: "250 GBP, 250 USD 또는 250 EUR. 일본에서 발급한 카드는 25,000 JPY. 금액 기준이며 횟수 제한은 기재되어 있지 않음.",
        revolut: "£200 또는 5회 중 먼저 도달하는 기준 적용(영국). 일본 계좌는 ¥25,000",
      },
      {
        feature: "ATM 무료 인출 한도 초과 시",
        wise: "초과분의 2.69%(영국, 유로존). 인출 1회당 1.95 USD + 1.95%(미국). 초과분에 ¥100 + 1.75%(일본)",
        revolut: "2%(영국 기준 최소 £1)",
      },
      {
        feature: "카드 발급 비용",
        wise: "1회 7 GBP, 9 USD, 7 EUR 또는 1,200 JPY",
        revolut: "첫 Standard 카드는 발급비가 없지만 배송비가 듭니다. 일본 계좌는 일반 배송 ¥500, 특급 배송 ¥2,000. 주문 전에 앱에 표시됩니다.",
      },
      { feature: "일본 ATM 자체 수수료", wise: ATM_OPERATOR_FEE, revolut: ATM_OPERATOR_FEE },
    ],
    sources: (
      <>
        Wise 수수료 및 한도:{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={L}>Wise 요금 페이지</a>를 직접 확인. Revolut 수수료 및 한도:{" "}
        <a href={REVOLUT_JP_PLANS_URL} {...X} style={L}>일본 플랜</a>,{" "}
        <a href={REVOLUT_JP_FX_URL} {...X} style={L}>환전 수수료</a>,{" "}
        <a href={REVOLUT_JP_CARD_URL} {...X} style={L}>카드 주문 수수료</a>. Revolut 수수료 및 한도는 실제 페이지가 아니라 {CHECKED} 해당 페이지가 검색
        결과에 표시된 내용으로 확인했으므로 Revolut 사이트에서 확인하세요. Plus는 주말 환전 시 0.5%의 추가 수수료를 부과하며, Premium, Metal, Ultra는 추가 수수료가 없습니다.
      </>
    ),
  },
  nextStep: {
    label: "다음 단계",
    h2: "도착 전 준비: 모바일 데이터와 공항 열차",
    intro: "두 카드 모두 앱으로 관리하므로 도착했을 때 휴대폰이 인터넷에 연결되어 있어야 합니다. 출발 전에 준비할 두 가지입니다.",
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
        why: "SoftBank 5G 또는 IIJ(Docomo) 모바일 데이터를 입장권이나 공항 이동 상품과 함께 클룩에서 결제할 수 있습니다.",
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
  atm: {
    label: "ATM",
    h2: "일본에서 ATM 수수료가 더 낮은 카드는?",
    intro: (
      <>
        무료 플랜 기준으로 한 달 인출액이 적으면 Wise, 많으면 Revolut입니다. 영국 기준으로 Wise는 수수료 없이 £50를 더 인출할 수 있지만, 한도를 넘으면
        Revolut의 2%보다 높은 2.69%를 부과하며, Revolut 유료 플랜은 무료 한도가 Wise보다 훨씬 큽니다.
      </>
    ),
    caption: <>월 ATM 무료 인출 한도, {CHECKED} 확인. 한도를 넘으면 Revolut은 모든 플랜에서 2%를 부과합니다.</>,
    headers: ["계좌 개설 국가", "Wise", "Revolut Standard", "Revolut Premium", "Revolut Metal"],
    rows: [
      { account: "영국", wise: "250 GBP", standard: "£200 또는 5회", premium: "£400", metal: "£800" },
      { account: "일본", wise: "25,000 JPY", standard: "¥25,000", premium: "¥50,000", metal: "¥100,000" },
    ],
    paras: [
      <>
        영국 기준으로 두 무료 플랜은 월 인출액이 약 £395일 때 수수료가 같아집니다. 그보다 적으면 Wise가, 많으면 Revolut Standard가 저렴합니다.
        이 계산은 저희가 직접 한 것으로, Revolut의 2%가 초과분에만 붙는다고 가정하고 Revolut의 최소 수수료 £1과 5회 제한은 반영하지 않았습니다.
        따라서 소액을 5회 넘게 인출한다면 Wise가 유리합니다. 일본에서 개설한 계좌는 두 카드 모두 무료 한도가 ¥25,000이며, 초과분에 Wise는
        ¥100 + 1.75%, Revolut은 2%를 부과합니다.
      </>,
      <>
        ATM 자체 수수료는 두 카드 모두 별도이므로, 어느 카드든 여러 번 나누기보다 한 번에 많은 금액을 인출하는 편이 유리합니다. 인출 1회 한도는 세븐은행이
        ¥100,000(마그네틱 띠로 인식하면 ¥30,000), 유초은행이 ¥50,000입니다. 해외 발급 카드를 이용할 수 있는 ATM 네트워크는{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>일본 ATM 가이드{EN}</Link>에서, 무료 한도에 맞춰 인출 금액을 정하는
        방법은 <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={L}>일본 여행 엔화 환전 얼마</Link> 가이드에서 확인할 수 있습니다. 미국, 호주,
        일본에서 발급한 Wise 카드의 무료 한도는{" "}
        <Link href="/ko/guides/money/wise-card-japan" style={L}>일본에서 Wise 카드</Link> 가이드를 보세요.
      </>,
    ],
    sources: (
      <>
        출처: <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={L}>Wise</a>는 직접 확인, Revolut은{" "}
        <a href={REVOLUT_UK_CASH_URL} {...X} style={L}>영국</a>과{" "}
        <a href={REVOLUT_JP_CASH_URL} {...X} style={L}>일본</a> 현금 인출 페이지를 검색 결과에 표시된 내용으로 확인. 모두 {CHECKED} 기준입니다. 다른
        국가의 계좌는 수수료 체계가 다르며, Wise는 2026년 5월 1일에 ATM 수수료 체계를 바꿨으므로 이전 가이드에는 다른 수치가 나올 수 있습니다.
      </>
    ),
    revolutCashLabel: "help.revolut.com 현금 인출 한도와 수수료",
  },
  seven: {
    label: "세븐일레븐",
    h2: "세븐일레븐 ATM에서 Wise·Revolut 카드를 쓸 수 있을까?",
    paras: [
      <>
        네. 세븐일레븐 매장의 ATM을 운영하는 세븐은행은 해외 발급 Visa·Mastercard 카드를 00:00~24:00 이용할 수 있으므로, 두 브랜드 중 어느 쪽이든
        Wise나 Revolut 카드를 쓸 수 있습니다.
      </>,
      <>
        해외 발급 카드는 세븐은행 ATM에서 1회 최대 ¥100,000, 칩 대신 마그네틱 띠로 인식하면 ¥30,000까지 인출할 수 있습니다. 인출
        과정에서 ATM 화면에 결제 통화 선택 안내가 표시됩니다. ATM에서 환율이 정해지는 자국 통화와, 카드사가 환전하는 엔화 중에서 고르는 것입니다. 엔화를
        선택하면 위 표의 조건대로 Wise나 Revolut이 환전합니다. 세븐은행 자체 수수료는 두 카드의 무료 한도와 별개이고 카드 브랜드에 따라
        다르며, 확인하기 전에 화면에 표시됩니다.
      </>,
    ],
  },
  phone: {
    label: "휴대폰 결제",
    h2: "일본에서 Wise나 Revolut을 Suica나 Apple Pay에 쓸 수 있을까?",
    paras: [
      <>
        두 카드 모두 Apple Pay를 지원합니다. Suica는 확실하지 않으므로 Suica 충전은 두 카드에만 의존하지 마세요.{" "}
        <a href={WISE_APPLE_PAY_URL} {...X} style={L}>Wise 고객센터</a>는 호주, 브라질, 캐나다, 지원되는 EEA 국가, 이스라엘, 일본, 말레이시아,
        뉴질랜드, 싱가포르, 미국, 영국에서 발급한 카드의 Apple Pay를 안내합니다. Revolut은 Apple Pay 지원 국가에 일본을 포함하며, 일본 도움말
        페이지는 단말기에서 iD나 QUICPay가 아니라 Visa를 선택하라고 안내합니다.
      </>,
      <>
        Suica에 대해서는{" "}
        <a href={WISE_SUICA_URL} {...X} style={L}>Wise 호주의 Suica 가이드</a>가 카드를 Apple Pay에 추가해 &ldquo;디지털 Suica를 충전할
        수 있다&rdquo;고 하면서도 &ldquo;호주에서 발급한 결제 카드라고 해서 모두 충전할 수 있는 것은 아니다&rdquo;고 경고합니다. 확인한 자료에서는
        Revolut의 Suica 충전 지원 여부에 관한 안내를 찾을 수 없었습니다.{" "}
        <a href={APPLE_TRANSIT_URL} {...X} style={L}>Apple의 교통카드 페이지</a>는 Apple Pay로 충전하는 방법을 설명하지만 사용할 수 있는
        카드를 밝히지 않습니다. 역의 발권기에서 엔화 현금으로 충전할 수 있도록 준비하세요. 방법은{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={L}>일본 교통카드</Link> 가이드에 있습니다. {CHECKED} 확인. Revolut의 문구는
        검색 결과에 표시된 내용입니다.
      </>,
    ],
  },
  wise: {
    label: "Wise를 고를 때",
    h2: "Wise가 더 나은 경우",
    points: [
      {
        title: "매일 같은 조건을 원할 때",
        desc: "Wise는 일주일 내내 매매기준율에 통화별로 다른 0.24%부터의 수수료로 환전하며, 요금 페이지에 주말 추가 수수료가 없습니다. 카드로 결제할 때 요일을 신경 쓸 필요가 없습니다.",
      },
      {
        title: "주말에 결제할 계획이 있을 때",
        desc: "Revolut Standard는 주말 환전 시 1%, Plus는 0.5%의 추가 수수료를 부과합니다. 주말에 쇼핑, 식사, ATM 인출을 할 예정인데 미리 엔화로 바꿔 두지 않았다면 Wise로 이 추가 수수료를 피할 수 있습니다.",
      },
      {
        title: "기능보다 간편함을 원할 때",
        desc: "Wise는 단순한 다중 통화 계좌와 카드입니다. 엔화를 보유하고 엔화로 결제하면 끝입니다. 여러 요금제를 비교할 필요도 없고 월 이용료도 없습니다.",
      },
    ],
    cta: "Wise 보기 →",
  },
  revolut: {
    label: "Revolut을 고를 때",
    h2: "Revolut이 더 나은 경우",
    points: [
      {
        title: "현금을 많이 인출할 때",
        desc: "Revolut은 무료 한도를 다 쓴 뒤 2%를 부과하며, 영국·유로존 Wise 카드는 2.69%입니다. Premium의 무료 인출 한도는 Standard의 2배, Metal은 4배이며, 영국 기준 Ultra는 월 £2,000까지입니다.",
      },
      {
        title: "평일에 환전할 때",
        desc: "Standard에서 Revolut은 월요일부터 금요일까지 월 한도 안에서 추가 수수료를 받지 않습니다. 일본 계좌는 ¥300,000, 영국은 £1,000입니다. 평일에 엔화로 바꿔 두면 주말 결제 금액은 해당 엔화 잔액에서 차감되므로 주말 환전 수수료가 붙지 않습니다.",
      },
      {
        title: "앱 기능과 예산 관리를 원할 때",
        desc: "Revolut은 앱 기능에 중점을 둡니다. 결제 즉시 알림, 지출 분석, 예산 설정, 간편한 카드 잠금을 제공합니다. 앱으로 돈을 관리하는 것을 좋아한다면 기능이 더 많습니다.",
      },
    ],
    cta: "Revolut 보기 →",
  },
  verdict: {
    label: "결론",
    h2: "일본 여행에 Wise와 Revolut이 둘 다 필요할까?",
    paras: [
      <>
        아니요. 일반적인 일본 여행이라면 <strong>Wise</strong> 하나로 충분합니다. 요일과 관계없이 매매기준율이 적용되고, 월 이용료가 없으며,
        결제 시점을 따질 필요가 없습니다. 현금을 많이 인출하거나, 평일에 환전할 수 있거나, 앱 기능을 중시한다면{" "}
        <strong>Revolut</strong> 하나도 괜찮습니다.
      </>,
      <>
        두 카드를 모두 가져가는 것도 좋은 방법입니다. 예비 카드가 생기고 두 회사의 무료 ATM 한도를 모두 쓸 수 있습니다. 어느 쪽이든 엔화 현금은
        어느 정도 필요하므로, 카드와 현금을 쓸 수 있는 곳은{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>일본 현금 vs 카드{EN}</Link> 가이드를 보세요.
      </>,
      <>
        어느 카드를 고르든 처음 엔화로 결제하는 것은 대개 출발 전 예약입니다.{" "}
        <Link href="/ko/guides/attractions/teamlab-planets-tickets" style={LA}>팀랩 플래닛 입장권</Link>,{" "}
        <Link href="/ko/guides/attractions/shibuya-sky-tickets" style={LA}>시부야 스카이 입장권</Link>,{" "}
        <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={LA}>유니버설 스튜디오 재팬 익스프레스 패스</Link>는 모두 날짜별로
        판매되며 매진되기도 합니다. 카드로 낼 수 있는 병원비는 카드 한도까지이므로{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan" style={LA}>일본 여행자 보험 추천</Link>과 비교해 확인하세요.
      </>,
    ],
  },
  faqHeading: "자주 묻는 질문",
  faq,
  esim: {
    label: "인터넷 연결",
    h2: "도착할 때부터 카드 앱을 쓸 수 있도록 준비하기",
    para: <>잔액, 결제 알림, 카드 잠금은 모두 Wise와 Revolut 앱에서 관리하므로 출발 전에 모바일 데이터를 준비하세요.</>,
    cta: "클룩 eSIM 보기 →",
  },
  related: [
    { href: "/ko/guides/money/wise-card-japan", title: "와이즈 카드 일본 2026: 세븐일레븐 ATM 수수료·무료 한도" },
    { href: "/guides/money/revolut-card-japan", title: `일본에서 Revolut을 쓸 수 있을까? 수수료와 ATM 2026${EN}` },
    { href: "/ko/guides/money/best-travel-card-japan", title: "일본 여행 카드 추천 2026: 호주·영국·미국별 정리" },
    { href: "/guides/money/atms-in-japan", title: `일본 ATM: 해외 발급 카드와 수수료 2026${EN}` },
    { href: "/ko/guides/money/how-much-yen-to-bring-japan", title: "일본 여행 엔화 환전 얼마? 현금 하루 ¥3,000~¥5,000" },
    { href: "/guides/money/cash-vs-card-japan", title: `일본 현금 vs 카드 2026: 카드를 쓸 수 있는 곳과 현금이 필요한 곳${EN}` },
    { href: "/ko/guides/money/currency-exchange-japan", title: "일본 환전 어디서? 공항 환전소 vs ATM 수수료 2026" },
  ],
  banner: {
    title: "출발 전에 카드를 준비하세요",
    desc: "앱 기반 카드는 우편으로 도착하기까지 며칠 걸릴 수 있습니다. 미리 주문해 두면 일본에 도착하자마자 매매기준율로 결제할 수 있습니다.",
    wiseCta: "Wise 보기 →",
    revolutCta: "Revolut 보기 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoWiseVsRevolutJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <WiseVsRevolutIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      payBeforeLand={
        <KlookTripPrep
          label="도착 전 결제"
          heading="어느 카드든 출발 전에 결제할 수 있는 것은?"
          intro="어느 카드를 고르든 아래 항목은 출발 전에 클룩에서 자국 통화로 예약할 수 있습니다. Revolut Standard라면 평일에 예약하세요. 그러면 무료 ATM 한도를 쓰지 않고 Revolut의 주말 추가 수수료도 피할 수 있습니다. 공항 노선은 도착하는 공항에 맞춰 고르세요."
          headingLevel={3}
          items={payBeforeLandItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 옵션 보기 →",
              why: "두 카드 모두 앱으로 관리합니다. Wise 잔액, Revolut의 무료 한도 화면, 카드 잠금 기능을 쓰려면 공항에 도착한 직후부터 모바일 데이터가 필요합니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 보기 →",
              why: "나리타 도착이라면 일본 도착 후 첫 교통비를 공항 ATM에서 인출한 엔화 현금 대신 카드로 미리 결제할 수 있습니다.",
            },
            {
              label: "JR 특급 하루카 승차권",
              ctaLabel: "하루카 승차권 보기 →",
              why: "간사이 공항 도착이라면 교토, 신오사카, 덴노지로 가는 JR 열차를 출발 전에 결제해 두어, 현금 결제만 가능한 곳을 위해 ATM 무료 인출 한도를 아껴 둘 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "도쿄 메트로와 도에이 지하철을 24, 48, 72시간 동안 무제한으로 탈 수 있고 카드로 한 번 결제하므로, Revolut Standard라면 교통비를 결제할 때마다가 아니라 한 번만 환전 시점을 확인하면 됩니다.",
            },
            {
              label: "도쿄 출발 후지산·하코네 1일 투어",
              ctaLabel: "1일 투어 보기 →",
              why: "1일 투어는 도쿄 여행에서 한 번에 큰돈이 드는 항목 중 하나입니다. 평일에 예약하면 Revolut의 주말 추가 수수료가 붙지 않고, Wise는 어느 요일이든 조건이 같습니다.",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="출발 전에 카드로 결제해 둘 것"
          intro="어떤 카드를 고르든 일부 여행 상품은 일본에 도착하기 전에 미리 예약할 수 있습니다. 아래 항목을 출발 전에 결제하면 주말 환전도 피하고 ATM 무료 한도도 쓰지 않습니다."
          items={tripPrepItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 옵션 보기 →",
              why: "두 카드 모두 앱으로 관리합니다. Wise 잔액과 무료 한도가 표시되는 Revolut 플랜 화면은 도착한 순간부터 모바일 데이터가 필요합니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 보기 →",
              why: "토요일에 나리타에 도착해 당일 승차권을 사면 Revolut의 주말 수수료 시간대에 해당합니다. 출발 전 평일에 왕복을 예약하면 어느 카드든 이 문제가 생기지 않습니다.",
            },
            {
              label: "하네다 공항 리무진 버스",
              ctaLabel: "하네다 버스 보기 →",
              why: "하네다 공항에 도착하는 경우에도 같은 방법으로 미리 결제할 수 있습니다. 운임을 미리 결제해 두면 시내로 가는 데 두 카드의 무료 ATM 한도를 쓰지 않습니다.",
            },
            {
              label: "JR 특급 하루카 승차권",
              ctaLabel: "하루카 승차권 보기 →",
              why: "간사이 도착이라면 공항 열차를 미리 결제해 두어, 현금 결제만 가능한 곳을 위해 ATM 무료 인출 한도를 아껴 둘 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "엔화 운임을 여러 번 내는 대신 카드로 한 번 결제하므로, Revolut Standard라면 환전 시점을 한 번만 신경 쓰면 됩니다.",
            },
            {
              label: "JAPAN RAIL PASS(7일, 14일, 21일)",
              ctaLabel: "클룩에서 JR 패스 가격 보기 →",
              why: "한 번에 큰 금액이 결제됩니다. Wise는 환전이 한 번이며, Revolut Standard라면 평일에 구매하고 먼저 플랜의 환전 한도를 확인하세요.",
            },
            {
              label: "도쿄역·마루노우치 주변 호텔",
              ctaLabel: "클룩에서 호텔 가격 보기 →",
              why: "여행에서 가장 큰 지출인 경우가 많으며, Revolut Standard라면 토요일 밤 호텔 프런트보다 평일에 결제하는 편이 낫습니다. Wise는 어느 요일이든 조건이 같습니다.",
            },
          ])}
        />
      }
    />
  );
}
