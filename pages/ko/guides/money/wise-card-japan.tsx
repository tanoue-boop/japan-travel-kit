import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookLink from "../../../../components/KlookLink";
import WiseCardIntl, {
  JAPAN_POST_URL,
  JR_EAST_SUICA_URL,
  KLOOK_REL,
  LA,
  LR,
  LT,
  REVOLUT_ABROAD_URL,
  SEVEN_BANK_EN_URL,
  SEVEN_BANK_URL,
  SEVEN_ELEVEN_PAYMENT_URL,
  WISE_CARD_FEES_GB_URL,
  WISE_CONVERT_GB_JPY_URL,
  WISE_FEES_URL,
  WISE_REL,
  WISE_SUICA_GUIDE_URL,
  X,
  inlineKlook,
  payBeforeLandItems,
  tripPrepItems,
  wiseCardDates,
  type WiseCardCopy,
} from "../../../../components/WiseCardIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/wise-card-japan (task jtk-20261231-TR03). The same sections,
 * tables, figures, check dates, Wise links and Klook products as the English page; the layout and
 * the source URLs are components/WiseCardIntl.tsx.
 *
 * Title: "와이즈 카드 일본" with 세븐일레븐 ATM 수수료 (Korean card guides — card-gorilla, okinawaobaksa,
 * myrealtrip — write the brand in Hangul and file the question under 세븐일레븐 ATM 수수료; checked
 * 30 Dec 2026). No Korean card (트래블월렛 and the like) is added: the English page names none.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/wise-card-japan";
const D = wiseCardDates(LOCALE);
const K = inlineKlook(LOCALE);
const EN = "(영어)";

const TITLE = "와이즈 카드 일본 2026: 세븐일레븐 ATM 수수료·무료 한도";
const H1 = "와이즈(Wise) 카드 일본 사용법 2026: 세븐일레븐 ATM 수수료와 무료 한도";
const DESC =
  "와이즈 카드 일본: 세븐일레븐(세븐은행) ATM에서 1회 ¥100,000까지 출금. 월 250 GBP/EUR/USD까지 무료, 이후 2.69%. 세븐은행 자체 수수료는 별도일 수 있습니다.";

const CARD_PAYMENT_FEE = "엔화 잔액으로 결제하면 무료. 그 외에는 중간 환율에 GBP 약 0.40%(USD 0.36%, EUR 0.51%)";

const faq = [
  {
    q: "일본에서 Wise 카드를 쓸 수 있나요?",
    a: `네. Wise 카드는 Visa를 받는 곳이면 어디서나 쓸 수 있고, 세븐일레븐 매장의 세븐은행 ATM과 일본 우체국은행(유초은행) ATM에서 엔화를 출금할 수 있습니다. 출금은 월 250 GBP, EUR 또는 USD(400 AUD)까지 무료이고, 그 후에는 초과분의 2.69%가 부과됩니다. 카드 결제 시 중간 환율이 적용되며, 환전 수수료는 GBP 기준 약 0.40%, 엔화 잔액으로 결제하면 수수료가 없습니다. 흔히 막히는 곳은 실물 Suica 카드로, JR 동일본은 현금으로만 충전할 수 있다고 안내합니다. ${D.last} 확인.`,
  },
  {
    q: "일본에서 Wise ATM 수수료는 얼마인가요?",
    a: `카드를 발급한 국가가 정하는 월 한도까지는 Wise 수수료가 없습니다. 영국 카드는 250 GBP, 유로존은 250 EUR, 미국 카드는 250 USD, 호주는 400 AUD, 일본에서 발급한 카드는 25,000 JPY입니다. 한도를 넘으면 초과분의 2.69%(영국, 유로존, 호주), 미국 카드는 출금 1회당 1.95 USD + 1.95%, 일본 카드는 100 JPY + 1.75%입니다. ATM 운영사가 자체 수수료를 더할 수 있으며, 유초은행은 1회 ¥220(세금 포함)을 공개하고 있습니다. Wise 카드 수수료 페이지는 ${D.last} 확인.`,
  },
  {
    q: "세븐일레븐(세븐은행) ATM에서 Wise를 쓸 수 있나요?",
    a: `네. 세븐일레븐 매장의 세븐은행 ATM은 Wise를 포함한 해외 발급 Visa·Mastercard 카드를 00:00~24:00 받으며, 1회 최대 ¥100,000(마그네틱 스트라이프로 읽으면 ¥30,000)까지 출금할 수 있습니다. Wise는 월 250 GBP, EUR 또는 USD(400 AUD)까지 수수료가 없고, 영국·유로존·호주 카드는 초과분에 2.69%를 부과합니다. 세븐은행이 1회당 자체 수수료를 부과할 수 있지만 금액은 공개하지 않습니다. 자국 통화로 청구하겠다는 안내가 나오면 거절하고 엔화로 결제하세요. ${D.seven} 확인.`,
  },
  {
    q: "Wise 카드로 Suica를 충전할 수 있나요?",
    a: `실물 Suica는 충전할 수 없습니다. JR 동일본은 Suica 충전이 현금으로만 가능하다고 안내합니다. iPhone의 Welcome Suica 앱은 다릅니다. Wise의 Suica 가이드는 Wise 카드를 Apple 지갑에 추가하고 Apple Pay로 앱을 충전하는 방법을 설명합니다. ${D.last} 확인.`,
  },
  {
    q: "일본에서 Wise와 Revolut 중 어느 쪽이 더 낫나요?",
    a: `짧은 여행이라면 대부분 Wise가 더 낫습니다. Wise는 요일과 관계없이 GBP를 엔화로 환전할 때 약 0.40%의 수수료를 부과하고, ATM 현금 인출이 월 250 GBP까지 무료입니다. Revolut 영국 Standard 플랜은 주말 환전에 1%를 더하고 무료 인출이 £200 또는 5회이지만, 한도를 넘은 금액에는 Wise의 2.69%보다 낮은 2%를 부과하므로 현금을 많이 인출한다면 Revolut이 더 저렴할 수 있습니다. Wise 수치는 ${D.last}, Revolut 수치는 ${D.revolut} 확인했으며, 자세한 비교는 와이즈 레볼루트 비교 페이지에 있습니다.`,
  },
];

const moreFaq = [
  {
    q: "일본에서 Wise에 엔화를 보유해야 하나요, 자국 통화를 보유해야 하나요?",
    a: `어느 쪽이든 괜찮습니다. 보유한 엔화 잔액으로 결제하면 무료이고, ${D.last} Wise 계산기 기준으로 계좌에서 파운드를 엔화로 바꾸는 비용은 약 0.40%(USD 0.36%, EUR 0.51%)였습니다. 엔화가 없으면 결제할 때 Wise가 환전합니다. 엔화를 미리 보유하면 여행 전에 환율이 정해질 뿐이며, 환전 수수료는 환전할 때 내므로 피할 수 없습니다.`,
  },
  {
    q: "일본에서 Wise 카드를 쓸 수 있는 ATM은 어디인가요?",
    a: `먼저 세븐일레븐 매장의 세븐은행 ATM을 이용하세요. 세븐은행은 해외 발급 카드로 Visa, Mastercard(Maestro와 Cirrus 포함), UnionPay, American Express, JCB, Discover, Diners Club을 받으며, 1회 ¥100,000(마그네틱 스트라이프로 읽으면 ¥30,000)까지 출금할 수 있고 Visa·Mastercard 출금은 00:00~24:00 가능합니다. 우체국의 유초은행 ATM도 해외 발급 Visa·Mastercard 카드를 받으며 1회 ¥50,000까지 출금할 수 있습니다. ${D.operators} 확인.`,
  },
  {
    q: "일본 ATM이 Wise 수수료와 별도로 자체 수수료를 받나요?",
    a: `받을 수 있으며, Wise가 부과하는 수수료와는 별개입니다. 유초은행은 해외 발급 카드에 1회 ¥220(세금 포함)의 ATM 이용 수수료가 부과될 수 있다고 안내합니다. 세븐은행은 수수료가 있는 경우 거래마다 부과한다고 밝히지만 해외 발급 카드 페이지에 금액을 공개하지 않으므로 이 페이지에도 금액을 적지 않았습니다. Wise의 일본 가이드도 운영사 수수료가 보이면 "Wise가 아니라 ATM 소유자가 부과하는 것"이라고 설명합니다. 운영사 페이지는 ${D.operators} 확인.`,
  },
  {
    q: "일본 ATM에서 Wise 수수료를 줄이려면 어떻게 하나요?",
    a: "두 가지 습관이 중요합니다. 첫째, 자국 통화가 아니라 항상 엔화로 결제하세요. 자국 통화 결제(DCC)를 거절해야 Wise가 중간 환율로 환전합니다. 둘째, 큰 금액을 적은 횟수로 출금하세요. 그러면 월 무료 한도(250 GBP, EUR 또는 USD, 또는 400 AUD) 안에 머물기 쉽고, 일본 운영사의 건당 수수료도 더 많은 현금에 나뉘어 부담됩니다. 세븐은행은 1회 최대 ¥100,000까지 출금할 수 있습니다.",
  },
];

const copy: WiseCardCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "와이즈 카드 일본 사용법" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle: (
    <>
      출금은 월 250 USD, GBP 또는 EUR까지 무료이고 그 후에는 2.69%이며, 일본 ATM의 수수료는 별도입니다. 아래 수치는 모두 Wise와 ATM
      운영사가 직접 공개한 것입니다.
    </>
  ),
  badges: [`${D.last} 수수료 확인`, "월 250까지 무료", "세븐일레븐 ATM"],
  notAdvice: (
    <>
      <strong>금융 자문이 아닙니다.</strong> 이 가이드는 일반 정보입니다. 수수료와 한도는 바뀔 수 있고, Wise 계좌를 등록한 국가에 따라
      다릅니다. 이용하기 전에 공식{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LT}>Wise 수수료 페이지</a>에서 최신 내용을 확인하세요. 이 페이지의 일부
      링크는 제휴 링크이며, 여행자에게 추가 비용 없이 저희가 수수료를 받을 수 있습니다.{" "}
      <Link href="/disclaimer" hrefLang="en" style={LT}>면책 조항 전문{EN} →</Link>
    </>
  ),
  answer: {
    h2: "일본에서 Wise 카드를 쓸 수 있을까?",
    body: (
      <>
        <strong>
          네, Wise 카드는 일본에서 쓸 수 있습니다. ATM 출금은 월 250 GBP, EUR 또는 USD(호주 카드는 400 AUD)까지 무료이고, 그 후에는 초과분의
          2.69%(미국 카드는 출금 1회당 1.95 USD + 1.95%)가 부과됩니다. 카드 결제 시 중간 환율이 적용되며, 환전 수수료는 GBP 기준 약 0.40%(USD 0.36%,
          EUR 0.51%)이고, 엔화를 이미 보유하고 있다면 수수료가 없습니다.
        </strong>{" "}
        Wise 카드는 모든 세븐일레븐의 세븐은행 ATM에서 1회 ¥100,000까지 출금할 수 있으며, Visa 카드는 24시간 이용할 수 있습니다. 세븐은행이 건당 자체
        수수료를 더할 수 있지만 금액은 공개하지 않으며, Wise의 무료 한도는 어느 ATM을 이용하든 월 250으로 같습니다({D.seven} 확인). 일본
        우체국은행(유초은행) ATM에서도 쓸 수 있으며(1회 ¥50,000까지), 이 경우 유초은행이 출금 1회당 ¥220(세금 포함)을 따로 부과합니다. 이
        내용은 {D.last} Wise와 각 운영사의 공식 페이지에서 확인했습니다. JR 동일본에 따르면 실물 Suica 카드는 현금으로만 충전할 수 있지만,
        Wise의 Suica 가이드는 Wise 카드를 Apple Pay에 등록해 Welcome Suica 앱에 충전하는 방법을 안내합니다.
      </>
    ),
    cta: "Wise 카드 주문하기 →",
    arrivalLead: "현금과 카드를 준비했다면 다음은 모바일 데이터입니다:",
  },
  seven: {
    label: "세븐일레븐",
    h2: "세븐일레븐(세븐은행) ATM에서 Wise를 쓸 수 있을까?",
    intro: (
      <>
        네. 모든 세븐일레븐 매장에 있는 세븐은행 ATM은 Wise 같은 해외 발급 Visa·Mastercard 카드를 24시간 받으며, 1회 최대 ¥100,000까지
        출금할 수 있습니다. Wise는 월 250 GBP, EUR 또는 USD까지 수수료가 없고 초과분에 2.69%를 부과합니다(영국·유로존 카드). ATM이 자국
        통화로 청구하겠다고 안내하면 엔화 청구를 선택하세요.
      </>
    ),
    headers: ["세븐일레븐 ATM에서", "Wise 카드로", "출처"],
    rows: [
      ["결론", "사용 가능. 큰 금액을 적은 횟수로 출금하고 엔화로 결제", "세븐은행 · Wise"],
      ["1회 출금 한도", "최대 ¥100,000(칩 대신 마그네틱 스트라이프로 읽으면 ¥30,000)", "세븐은행"],
      ["이용 시간", "Visa·Mastercard 00:00~24:00", "세븐은행"],
      ["세븐은행 자체 수수료", "부과되는 경우 거래마다 부과, 금액은 공개하지 않음", "세븐은행"],
      ["Wise 무료 한도", "월 250 GBP / EUR / USD(400 AUD, 25,000 JPY), 이후 2.69%(영국, EU, 호주)", "Wise 카드 수수료 페이지"],
      ["화면의 통화 선택", "세븐은행은 Visa·Mastercard를 자국 통화로 청구하겠다고 제안합니다. 거절하고 엔화로 결제하세요", "세븐은행"],
    ],
    sources: (
      <>
        마지막 확인: {D.seven} ·{" "}
        <a href={SEVEN_BANK_EN_URL} {...X} style={LA}>세븐은행: 해외 발급 카드로 현금 인출</a> ·{" "}
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>Wise 카드 수수료(영국)</a>. 다른 ATM과 한도는{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LA}>해외 발급 카드를 쓸 수 있는 일본 ATM{EN}</Link>에서 비교했습니다.
      </>
    ),
    cta: "세븐일레븐 ATM용 Wise 카드 만들기 →",
  },
  where: {
    label: "사용할 수 있는 곳",
    h2: "일본에서 Wise 카드를 어디서 쓸 수 있고, 각각 비용은 얼마일까?",
    intro: (
      <>
        세븐일레븐과 호텔을 포함해 Visa를 받는 곳이면 어디서나 쓸 수 있고, 세븐은행과 유초은행 ATM에서도 출금할 수 있습니다. 일상적인 이용에서
        예외는 실물 Suica 카드 하나로, JR 동일본은 현금으로만 충전할 수 있다고 안내합니다.
      </>
    ),
    headers: ["장소", "Wise 카드 사용 여부", "수수료", "상세"],
    rows: [
      [
        "결론",
        "Visa를 받는 곳 어디서나 가능하며, 세븐은행과 유초은행 ATM도 가능",
        "카드 결제: 약 0.4%, 엔화 잔액이면 무료. ATM: 월 250 GBP/EUR/USD까지 무료, 이후 2.69%",
        "흔히 막히는 곳은 실물 Suica 충전 하나입니다. JR 동일본은 현금만 받습니다",
      ],
      ["편의점(세븐일레븐)", "가능", CARD_PAYMENT_FEE, "세븐일레븐은 결제 수단으로 Visa와 Mastercard(그리고 Apple Pay, Google Pay)를 안내합니다"],
      [
        "Suica 충전",
        "실물 Suica: 불가(현금만). iPhone의 Welcome Suica 앱: Apple Pay로 가능",
        `앱 충전: ${CARD_PAYMENT_FEE}`,
        "JR 동일본: 충전은 \"현금으로만 가능\". Wise의 Suica 가이드는 Apple 지갑에 등록한 Wise 카드로 앱을 충전하는 과정을 설명합니다",
      ],
      [
        "ATM: 세븐은행(세븐일레븐)",
        "가능, 1회 ¥100,000까지(마그네틱 스트라이프로 읽으면 ¥30,000)",
        "Wise: 월 250 GBP/EUR/USD(400 AUD)까지 무료, 이후 2.69%(미국 카드: 1.95 USD + 1.95%)",
        "세븐은행은 수수료가 있는 경우 거래마다 부과하지만 금액은 공개하지 않습니다. Visa·Mastercard 00:00~24:00",
      ],
      [
        "ATM: 일본 우체국은행(유초은행)",
        "가능, 1회 ¥50,000까지",
        "같은 Wise 무료 한도에 더해 유초은행이 1회 ¥220(세금 포함) 부과",
        "우체국 ATM은 월~토 07:00~23:00, 일요일·공휴일 07:00~21:00",
      ],
      [
        "열차와 지하철",
        "Welcome Suica 앱(Apple Pay 충전)이나 온라인으로 미리 결제한 패스로 가능",
        CARD_PAYMENT_FEE,
        "실물 Suica는 여전히 발권기에서 현금이 필요합니다. Suica 행을 참고하세요",
      ],
      ["호텔", "Visa를 받는 호텔이면 가능", CARD_PAYMENT_FEE, "단말기가 자국 통화 결제를 제안하면 엔화를 선택하세요. 그 환율은 Wise가 아니라 가맹점이 정합니다"],
    ],
    sources: (
      <>
        <strong>마지막 확인: {D.last}.</strong> 출처:{" "}
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>wise.com/gb/pricing/card-fees</a>(/us, /de, /au 버전 포함),{" "}
        <a href={WISE_CONVERT_GB_JPY_URL} {...X} style={LA}>Wise GBP→JPY 계산기</a>,{" "}
        <a href={SEVEN_ELEVEN_PAYMENT_URL} {...X} style={LA}>세븐일레븐 매장 결제 수단</a>,{" "}
        <a href={JR_EAST_SUICA_URL} {...X} style={LA}>JR 동일본 Suica</a>,{" "}
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Wise의 Suica 가이드</a>,{" "}
        <a href={SEVEN_BANK_URL} {...X} style={LA}>세븐은행</a>,{" "}
        <a href={JAPAN_POST_URL} {...X} style={LA}>유초은행</a>. 단말기나 ATM이 자국 통화 결제를 제안하면 엔화를 선택하세요. 다른 선택지의
        환율은 Wise가 아니라 가맹점이 정합니다. 도시별 승차권, 패스, 교통카드는{" "}
        <Link href="/ko/guides/transport/tokyo-transportation" style={LA}>도쿄 교통 가이드</Link>를 보세요.
      </>
    ),
  },
  bridge: {
    para: (
      <>
        따라서 카드 결제 시 중간 환율을 적용받고 현금은 큰 금액으로 두세 번 인출하려는 여행자에게 적합하며, 한 번에 ¥10,000씩 인출하려는
        여행자에게는 적합하지 않습니다. 인출 금액을 정하려면{" "}
        <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={LA}>일본 여행 엔화 환전 얼마</Link>를, 다른 카드와 비교하려면{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={LA}>일본 여행 카드 추천</Link>이나{" "}
        <Link href="/guides/money" hrefLang="en" style={LA}>일본의 돈과 결제 가이드{EN}</Link>를 보세요.
      </>
    ),
    note: (
      <>
        ATM 무료 한도와 일본 ATM의 한도·수수료, 환전 수수료와 Suica 충전 규칙은 {D.last}에 Wise와 각 운영사의 공식 페이지에서 다시
        확인했으며, 휴대폰 결제 지원 국가 목록은 {D.wallets}에 확인했습니다. 운영사가 금액을 공개하지 않은 경우에는 추측하지 않고 공개하지
        않았다고 적었습니다.{" "}
        <a href="#wise-fees-japan" style={LA}>수수료 표로 이동 ↓</a>
      </>
    ),
  },
  quick: {
    label: "핵심 요약",
    stats: [
      ["일본에서 사용 가능?", "가능"],
      ["월 무료 ATM 한도", "250 USD/GBP/EUR"],
      ["한도 초과 시", "2.69%"],
    ],
    text: (
      <>
        <strong>요약:</strong> Wise는 일본에서 결제하기에 비용 대비 가장 유리한 방법 중 하나입니다. 중간 환율이 적용되고, 월 이용료가 없으며,
        매달 무료 ATM 한도가 있습니다. 두 가지 원칙을 지키세요. 항상 <strong>엔화로 결제</strong>하고(DCC 거절), 일본 운영사 수수료는 거래마다
        부과되므로 <strong>큰 금액을 적은 횟수로</strong> 인출하세요.
      </>
    ),
    more: (
      <>
        Revolut과 비교하고 싶다면 <Link href="/ko/guides/money/wise-vs-revolut-japan" style={{ fontWeight: 600 }}>와이즈 레볼루트 비교</Link>를
        보세요.
      </>
    ),
  },
  bookingLead: "카드를 준비했다면 도착 전에 모바일 데이터도 준비하세요.",
  fees: {
    label: "수수료",
    h2: "일본에서 Wise 카드 수수료는 얼마일까?",
    intro: (
      <>
        엔화 환전 수수료는 약 0.4%이며, ATM 출금은 월 250 GBP, EUR 또는 USD까지 무료이고, 카드 발급비는 한 번만 냅니다. 월 이용료는 없으며, 일본에서
        드는 비용은 ATM 운영사의 자체 수수료뿐입니다.
      </>
    ),
    headers: ["수수료", "Wise", "상세"],
    rows: [
      ["결론", "카드 결제는 저렴하고, ATM 현금은 월 250 GBP / EUR / USD(400 AUD)까지 무료", "일본 ATM 운영사가 출금 1회당 자체 수수료를 더할 수 있음"],
      ["엔화로 환전", "GBP 약 0.40%, USD 0.36%, EUR 0.51%, AUD 0.38%", "중간 환율. Wise는 통화별로 환전 수수료가 다름(영국 요금 페이지: \"0.24%부터\")"],
      ["엔화 잔액으로 결제", "무료", "Wise: 이미 보유한 통화로 결제하면 무료"],
      ["월 무료 ATM 현금", "250 GBP · 250 EUR · 250 USD · 400 AUD · 25,000 JPY", "출금하는 국가가 아니라 카드를 발급한 국가가 정함"],
      ["한도 초과 시", "초과분의 2.69%(영국, 유로존, 호주)", "미국 카드: 출금 1회당 1.95 USD + 1.95%, 일본 카드: 100 JPY + 1.75%"],
      ["일본 ATM 운영사 수수료", "Wise 수수료가 아님", "유초은행: 1회 ¥220(세금 포함), 세븐은행은 금액을 공개하지 않음"],
      ["카드 발급비", "7 GBP · 7 EUR · 9 USD · 10 AUD · 1,200 JPY, 1회", "월 이용료 없음, 디지털 카드는 무료"],
    ],
    sources: (
      <>
        <strong>마지막 확인: {D.last}.</strong> 출처:{" "}
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>wise.com/gb/pricing/card-fees</a>(/us, /de, /au, /jp 버전 포함)와 계좌 간 1,000단위
        환전 기준 Wise의{" "}
        <a href={WISE_CONVERT_GB_JPY_URL} {...X} style={LA}>GBP→JPY 계산기</a>. Wise는 통화별로 환전 수수료가 다르고 큰 금액에는 할인이
        적용되며, 확정하기 전에 앱에 정확한 수수료가 표시됩니다. 운영사 수수료:{" "}
        <a href={JAPAN_POST_URL} {...X} style={LA}>유초은행</a>. 공항 환전소에서 현금을 바꾸는 것과 비교하려면{" "}
        <Link href="/ko/guides/money/currency-exchange-japan" style={LA}>일본 환전 어디서</Link> 가이드를 보세요.
      </>
    ),
  },
  allowance: {
    label: "국가별",
    h2: "일본에서 Wise ATM 수수료는 얼마일까?",
    intro: (
      <>
        월 무료 한도(250 GBP, EUR 또는 USD, 또는 400 AUD)까지는 수수료가 없고, 그 후에는 초과분의 2.69%(미국 카드는 출금 1회당 1.95 USD +
        1.95%)이며, 일본 운영사 수수료가 있으면 따로 붙습니다. 주의할 점은 이 한도가 일본에서 정해지는 것이 아니라는 점입니다. Wise는 가장 최근
        카드를 발급한 국가에 따라 한도를 정하므로, 같은 세븐일레븐 ATM을 이용하더라도 여행자마다 조건이 다를 수 있습니다. 국가별로 먼저 챙길 카드는
        Starling과 Monzo를 포함해{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={LA}>일본 여행 카드 추천</Link>에 정리했습니다.
      </>
    ),
    headers: ["카드 발급 국가", "월 무료 ATM 출금", "한도 초과 시 수수료", "카드 발급비(1회)"],
    rows: [
      ["영국", "월 250 GBP", "250 GBP 초과분의 2.69%", "7 GBP"],
      ["유로존", "월 250 EUR", "250 EUR 초과분의 2.69%", "7 EUR"],
      ["미국", "월 250 USD", "그달 250 USD를 넘은 뒤 출금 1회당 1.95 USD + 1.95%", "9 USD"],
      ["호주", "월 400 AUD", "400 AUD 초과분의 2.69%", "10 AUD"],
      ["일본", "월 25,000 JPY", "25,000 JPY 초과분에 100 JPY + 1.75%", "1,200 JPY"],
    ],
    sources: (
      <>
        <strong>마지막 확인: {D.last}.</strong> 출처: 국가별 Wise 카드 수수료 페이지(wise.com/gb, /de, /us, /au, /jp의 pricing/card-fees).
        Wise는 2026년 5월 1일에 이 체계를 바꿨고, 한도는 가장 최근 카드를 발급한 국가(보통 계좌에 등록한 주소)에 따라 정해집니다. 따라서 일률
        1.75%나 ¥30,000 한도를 소개하는 예전 가이드는 이전 체계를 설명한 것입니다. 한도는 여행 단위가 아니라 매달 초기화됩니다.{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LA}>Wise에서 최신 수치 확인하기 →</a>
      </>
    ),
  },
  atms: {
    label: "ATM별",
    h2: "일본에서 Wise 카드로 출금할 수 있는 ATM은?",
    intro: (
      <>
        세븐은행과 유초은행입니다. Wise도 일본 가이드에서 이 두 곳을 꼽습니다. 둘 중 세븐은행이 찾기 쉽고(거의 모든 세븐일레븐에 있음), 1회
        출금 한도도 두 배입니다.
      </>
    ),
    headers: ["ATM", "해외 발급 카드 사용 가능?", "1회 최대 출금액", "운영사 자체 수수료"],
    rows: [
      [
        "세븐은행: 세븐일레븐 매장 안(추천)",
        "가능: Visa, Mastercard(Maestro, Cirrus 포함), UnionPay, American Express, JCB, Discover, Diners Club",
        "1회 ¥100,000. ATM이 칩이 아니라 마그네틱 스트라이프를 읽으면 ¥30,000",
        "금액은 공개하지 않음. 세븐은행은 수수료가 카드 브랜드에 따라 다르고 거래마다 부과된다고만 안내",
      ],
      [
        "유초은행: 우체국과 일부 패밀리마트 매장",
        "가능: Visa, PLUS, Mastercard, Maestro, Cirrus, JCB, China UnionPay, DISCOVER",
        "1회 ¥50,000",
        "유초은행 안내 기준 1회 ¥220(세금 포함)",
      ],
      ["이온은행, 로손, E-net 등 다른 편의점 ATM", "이 페이지에서는 확인하지 않음", "—", "확인한 공식 자료에 공개되어 있지 않음"],
    ],
    sources: (
      <>
        <strong>마지막 확인: {D.last}.</strong> 출처:{" "}
        <a href={SEVEN_BANK_URL} {...X} style={LA}>세븐은행 해외 발급 카드</a>,{" "}
        <a href={JAPAN_POST_URL} {...X} style={LA}>유초은행 해외 발급 카드</a>. 이용 시간도 다릅니다. 세븐은행의 Visa·Mastercard 서비스는
        00:00~24:00입니다. 유초은행 ATM은 월~토 07:00~23:00, 일요일·공휴일 07:00~21:00이며, 패밀리마트 매장의 유초은행 ATM은
        00:05~23:55입니다. 어느 ATM이 어디에 있는지, 카드가 거절되면 어떻게 하는지는 이온은행과 로손은행까지 함께 다룬{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LA}>해외 발급 카드를 쓸 수 있는 일본 ATM{EN}</Link>을 보세요.
      </>
    ),
  },
  operator: {
    label: "또 다른 수수료",
    h2: "일본 ATM은 자체 수수료를 받을까?",
    paras: [
      <>
        네. 이 수수료는 Wise가 아니라 ATM 운영사가 부과하므로 Wise 무료 한도 안에서 출금해도 이 수수료는 별도로 부과됩니다. 유초은행은 해외 발급 카드에{" "}
        <strong>1회 ¥220(세금 포함)</strong>의 ATM 이용 수수료를 안내합니다. 세븐은행은 수수료가 카드 브랜드에 따라 다르고 거래마다 부과된다고
        밝히지만 해외 발급 카드 페이지에 금액을 공개하지 않으므로 이 페이지에도 금액을 적지 않았습니다. Wise도 일본 가이드에서 운영사 수수료가
        보이면 &ldquo;Wise가 아니라 ATM 소유자가 부과하는 것&rdquo;이라고 분명히 설명합니다.
      </>,
      <>
        이 수수료는 금액이 아니라 거래 횟수에 따라 붙으므로 큰 금액을 적은 횟수로 출금하는 편이 유리합니다. 세븐은행 ATM에서 ¥100,000를 한 번
        출금하면 운영사 수수료가 한 번 붙고, ¥20,000을 다섯 번 출금하면 다섯 번 붙습니다.
      </>,
      <>
        애초에 현금이 덜 필요하게 만드는 것도 방법입니다. 공항 도착 로비의 ATM에 줄을 서는 이유 중 두 가지는 엔화가 필요 없습니다. 출발 전에
        카드로 결제할 수 있기 때문입니다.{" "}
        <KlookLink href={K.esim} target="_blank" rel={KLOOK_REL} style={LA}>일본 eSIM</KlookLink>이 있으면 도착하자마자 모바일 데이터를 쓸 수
        있어 공항 매장에서 따로 SIM을 살 필요가 없고,{" "}
        <KlookLink href={K.subway} target="_blank" rel={KLOOK_REL} style={LA}>도쿄 서브웨이 티켓</KlookLink>을 쓰면 교통카드 잔액을 현금으로
        충전하지 않고 도쿄 메트로와 도에이 지하철을 탈 수 있습니다. 두 링크 모두 클룩으로 연결되며, 클룩이 저희에게 수수료를 지급해도 여행자에게
        추가 비용은 없습니다. 클룩 가격은 날짜에 따라 바뀌므로 여기에 적지 않았습니다.
      </>,
    ],
    cta: "Wise 보기 →",
  },
  wallets: {
    label: "휴대폰 결제",
    h2: "일본에서 Wise 카드를 Apple Pay나 Google Pay로 쓸 수 있을까?",
    para: (
      <>
        대부분의 카드는 가능합니다. Suica는 별개의 문제로, 아래에서 설명합니다. Wise 고객센터에 따르면 호주, 브라질, 캐나다, 지원되는 EEA 국가,
        이스라엘, 일본, 말레이시아, 뉴질랜드, 싱가포르, 미국, 영국에서 발급한 카드는 <strong>Apple Pay</strong>에 추가할 수 있습니다.{" "}
        <strong>Google Pay</strong>도 영국, 미국, 호주, 캐나다, 브라질, 이스라엘, 싱가포르, EEA 대부분 등 비슷한 국가에서 쓸 수 있지만, Wise는
        한 가지 예외를 밝힙니다. 일본에서 발급한 카드는 &ldquo;현재 이용할 수 없다&rdquo;는 것입니다. Wise 영국 카드 페이지는 Apple Pay, Google
        Pay와 함께 QR 코드 결제도 안내합니다.
      </>
    ),
  },
  suica: {
    label: "Suica",
    h2: "Wise 카드로 Suica를 충전할 수 있을까?",
    para: (
      <>
        실물 Suica 카드는 충전할 수 없습니다. JR 동일본은 Suica 충전이 &ldquo;현금으로만 가능하다&rdquo;고, Suica는 &ldquo;신용카드로 충전할 수
        없다&rdquo;고 안내합니다. 예외는 iPhone의 Welcome Suica 앱입니다. Wise의{" "}
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Suica 가이드</a>는 Wise 카드를 Apple 지갑에 추가한 뒤 앱에서 &ldquo;Apple Pay로
        충전&rdquo;을 누르는 과정을 설명합니다. {D.last} 확인. 보증금, 환불, 충전 방법은{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={LA}>일본 교통카드</Link> 가이드에, 일반 카드를 갖다 대면 열리는 개찰구는{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={LA}>일본 비접촉식 결제 가이드{EN}</Link>에 정리했습니다.
      </>
    ),
  },
  revolut: {
    label: "직접 비교",
    h2: "일본에서 Wise와 Revolut 중 어느 쪽이 나을까?",
    paras: [
      <>
        카드 결제와 주말 지출에는 Wise, 유료 플랜으로 ATM을 많이 쓴다면 Revolut입니다. 두 카드의 수수료 표를 플랜별로 나란히 비교한 내용은{" "}
        <Link href="/ko/guides/money/wise-vs-revolut-japan" style={LA}>와이즈 레볼루트 비교</Link> 페이지에 있습니다.
      </>,
      <>
        복잡한 관리 없이 단일 환율과 공개된 수수료 체계를 원한다면 Wise, 더 큰 무료 ATM 한도를 위해 플랜 체계를 활용할 생각이 있다면
        Revolut입니다. 두 카드의 가장 큰 차이는 수수료 조건의 구성 방식입니다. Wise는 요일과 관계없이 같은 환전 수수료를 받지만, Revolut의 한도와 주말
        환율은 이용하는 플랜에 따라 달라집니다. Revolut 플랜별 무료 ATM 현금과 주말 추가 수수료는{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={LA}>일본에서 Revolut 카드{EN}</Link> 가이드에 표로 정리했습니다.
      </>,
    ],
    headers: ["", "Wise(영국 카드)", "Revolut Standard(영국)", "현금"],
    rows: [
      ["추천 대상", "대부분의 여행자: 공개된 수수료 하나, 주말 추가 수수료 없음", "유료 플랜으로 현금을 많이 쓰는 사람", "작은 식당, 사찰 등 카드를 받지 않는 곳"],
      ["월 무료 ATM 현금", "250 GBP", "£200 또는 5회 중 먼저 도달하는 쪽", "—"],
      ["한도 초과 시", "초과분의 2.69%", "2%(최소 £1)", "—"],
      ["엔화로 환전", "GBP 약 0.40%, 요일 무관", "월~금 월 £1,000까지 추가 수수료 없음, 주말 1%", "환전소의 자체 환율"],
      ["실물 Suica 충전", "불가(현금만)", "불가(현금만)", "가능"],
    ],
    sources: (
      <>
        <strong>마지막 확인: {D.last}.</strong> 출처:{" "}
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>Wise 영국 카드 수수료</a>,{" "}
        <a href={REVOLUT_ABROAD_URL} {...X} style={LA}>Revolut: 해외에서 Revolut 사용하기</a>,{" "}
        <a href={JR_EAST_SUICA_URL} {...X} style={LA}>JR 동일본 Suica</a>. 평일에 바꿔 둔 엔화로 결제하면 Revolut의 주말 수수료는 붙지 않습니다.
      </>
    ),
    more: (
      <>
        이 비교는 따로 페이지를 만들 만큼 내용이 많아 두 수수료 표를 나란히 정리했습니다:{" "}
        <Link href="/ko/guides/money/wise-vs-revolut-japan" style={LA}>와이즈 레볼루트 비교</Link>. 해외에서 수수료가 전혀 없는 카드를 포함해 더
        많은 카드와 비교하고 싶다면{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={LA}>일본 여행 카드 추천</Link>부터 보세요.
      </>
    ),
  },
  what: {
    label: "개요",
    h2: "Wise 카드란?",
    paras: [
      <>
        Wise(구 TransferWise)는 직불카드와 연동되는 다중 통화 계좌입니다. 일반 은행처럼 환율에 마진을 붙이지 않고 중간 환율(매매기준율)로
        환전하며, Wise의 표현으로는 &ldquo;Google에서 확인할 수 있는 환율&rdquo;에 명시된 수수료를 더합니다. 공항과 시내 환전소의 엔화 환율이
        중간 환율과 얼마나 차이 나는지는{" "}
        <Link href="/ko/guides/money/currency-exchange-japan" style={LA}>일본 환전 어디서</Link> 가이드에 정리했습니다.
      </>,
      <>
        한 계좌에 엔화를 포함한 수십 개 통화를 보유할 수 있습니다. 여행 전에 엔화로 바꿔 두고 엔화 잔액으로 결제해도 되고, 자국 통화를 보유한 채
        결제할 때마다 Wise가 환전하게 해도 됩니다. 신용카드가 아니라 직불카드이므로 충전해 둔 금액만 쓸 수 있습니다.
      </>,
    ],
  },
  how: {
    label: "사용 방법",
    h2: "일본에서 Wise 카드 사용하는 방법",
    steps: [
      {
        title: "출발 전에 카드를 주문하고 충전하기",
        desc: "Wise 카드는 우편으로 배송되므로 여행을 떠나기 충분히 전에 주문하세요. 계좌에 돈을 넣고, 원한다면 미리 엔화로 바꿔 여행 전에 중간 환율로 미리 확정해 둘 수 있습니다.",
      },
      {
        title: "엔화를 보유하거나 자동 환전 사용하기",
        desc: "엔화로 바꿔 Wise 계좌에 보유해도 되고, 다른 통화로 그대로 결제하면서 결제 시점에 Wise가 환전하게 해도 됩니다. Wise 영국 카드 페이지는 해당 통화를 보유하지 않은 경우 \"가장 좋은 환율로 자동 환전한다\"고 안내합니다. 엔화를 보유하면 환율을 미리 정할 수 있을 뿐입니다.",
      },
      {
        title: "항상 엔화(JPY)로 결제하기",
        desc: "단말기와 ATM에서 엔화 대신 자국 통화 결제를 제안받을 수 있습니다. 이것이 자국 통화 결제(DCC)이며, 환율은 Wise가 아니라 가맹점이 정합니다. 거절하고 JPY로 결제해야 Wise가 중간 환율로 환전합니다.",
      },
      {
        title: "소액을 여러 번 인출하지 말고 한 번에 큰 금액 인출하기",
        desc: "세븐은행은 해외 발급 카드로 1회 ¥100,000(ATM이 마그네틱 스트라이프를 읽으면 ¥30,000), 유초은행은 ¥50,000까지 출금할 수 있다고 안내합니다. 일본 운영사 수수료는 거래마다 부과되므로 큰 금액을 한 번 출금하는 편이 소액을 세 번 출금하는 것보다 저렴합니다. 또 Wise 무료 한도는 월 단위라 여행 기간과 관계없이 같은 월 무료 한도가 적용됩니다.",
      },
    ],
    cta: "Wise 보기 →",
  },
  prosCons: {
    label: "평가",
    h2: "일본 여행에서 Wise의 장단점",
    prosLabel: "장점",
    consLabel: "단점",
    pros: [
      "중간 환율: Wise의 표현으로는 \"Google에서 확인할 수 있는 환율\"",
      "월 이용료나 연회비 없이 카드 발급비만 1회(9 USD / 7 GBP / 7 EUR / 10 AUD)",
      "매달 250 USD, GBP 또는 EUR, 또는 400 AUD까지 ATM 출금 무료",
      "이미 보유한 엔화 잔액으로 결제하면 무료로 안내됨",
      "세븐은행과 유초은행 ATM에서 사용 가능: Wise가 일본에서 직접 꼽는 두 곳",
      "미국, 영국, EEA, 호주 등 지원 국가의 카드는 Apple Pay와 Google Pay에 추가 가능",
    ],
    cons: [
      "일본 ATM이 자체 수수료를 더함: 유초은행은 1회 ¥220(세금 포함)을 공개",
      "월 한도를 넘으면 2.69%, 미국 카드는 출금 1회당 1.95 USD + 1.95%",
      "한도는 여행 단위가 아니라 월 단위: 2주 여행도 주말 여행과 같은 250",
      "신용카드가 아니므로 구매 보호와 포인트 적립이 없음",
      "일본에서 발급한 Wise 카드는 Google Pay를 이용할 수 없음",
      "설정과 관리에 스마트폰 앱이 필요",
    ],
  },
  cash: {
    label: "현금도 챙기기",
    h2: "현금은 여전히 어느 정도 필요합니다",
    paras: [
      <>
        좋은 카드가 있어도 일본에는 현금만 받는 곳이 많습니다. 작은 식당, 이자카야, 사찰, 신사, 시장 노점은 현금만 받는 경우가 많습니다(장소별
        정리:{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>일본에서 현금 대신 카드만 써도 될까{EN}</Link>). 도착했을 때 한
        번에 넉넉히 인출해 비상용 현금으로 보유하면, 이틀에 한 번씩 출금하는 것보다 운영사 수수료가 적게 듭니다.
      </>,
      <>
        비상용 현금이 필요해지기 전에 미리 결제해 둘 만한 항목은 공항에서 시내로 가는 교통편입니다. 일본 교통 요금 중 미리 카드로 결제할 수 있는 몇 안 되는
        항목이기 때문입니다.{" "}
        <KlookLink href={K.nex} target="_blank" rel={KLOOK_REL} style={LA}>나리타 익스프레스 왕복 승차권</KlookLink>은 출발 전에 클룩에서 예약할
        수 있으므로, 도착 로비의 ATM은 꼭 써야 하는 곳이 아니라 필요할 때만 이용하면 되는 곳이 됩니다. 이 링크는 제휴 링크이며 가격은 클룩의
        가격입니다.
      </>,
      <>
        해외 발급 카드를 받는 ATM과 카드가 거절됐을 때 대처법은{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LR}>일본 ATM 가이드{EN}</Link>를, 카드를 쓸 수 있는 곳은{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>현금 vs 카드 가이드{EN}</Link>를 보세요.
      </>,
      <>
        엔화로 가격이 정해진 패스에서 카드의 환율 차이가 가장 먼저 드러납니다. 신주쿠 출발{" "}
        <Link href="/ko/guides/attractions/hakone-free-pass" style={LA}>하코네 프리패스</Link>와{" "}
        <Link href="/ko/guides/attractions/kansai-area-pass" style={LA}>JR 간사이 에어리어 패스</Link>는 모두 엔화로 가격이 정해져 있습니다.
        해외에서 Wise 앱을 쓰려면 휴대폰에 모바일 데이터도 필요하며,{" "}
        <Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={LA}>일본 최저가 eSIM{EN}</Link> 순위에 용량별 최저가를 정리했습니다.
        의료비 보장은 따로 준비해야 합니다.{" "}
        <Link href="/ko/guides/money/best-travel-insurance-japan" style={LA}>일본 여행자 보험 추천</Link>을 보세요.
      </>,
    ],
  },
  faqHeading: "일본에서 Wise 카드: 자주 묻는 질문",
  faq,
  moreFaq,
  related: [
    { href: "/ko/guides/money/how-much-yen-to-bring-japan", title: "일본 여행 엔화 환전 얼마? 현금 하루 ¥3,000~¥5,000" },
    { href: "/ko/guides/money/wise-vs-revolut-japan", title: "와이즈 레볼루트 비교 2026: 일본 여행 트래블카드" },
    { href: "/ko/guides/money/best-travel-card-japan", title: "일본 여행 카드 추천 2026: 호주·영국·미국별 정리" },
    { href: "/guides/money/atms-in-japan", title: `일본 ATM: 해외 발급 카드와 수수료 2026${EN}` },
    { href: "/guides/money/cash-vs-card-japan", title: `일본 현금 vs 카드 2026: 카드를 쓸 수 있는 곳과 현금이 필요한 곳${EN}` },
    { href: "/guides/money/revolut-card-japan", title: `일본에서 Revolut을 쓸 수 있을까? 수수료와 ATM 2026${EN}` },
  ],
  banner: {
    title: "출발 전에 Wise 카드를 준비하세요",
    desc: "카드는 우편으로 배송되므로 미리 주문하세요. 일본에 도착하자마자 중간 환율로 결제할 수 있어 공항 환전소를 이용하지 않아도 됩니다.",
    cta: "Wise 보기 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoWiseCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <WiseCardIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      payBeforeLand={
        <KlookTripPrep
          label="도착 전 결제"
          heading="도착 전에 카드로 결제할 수 있는 것은?"
          intro="출발 전에 미리 결제해 두는 항목이 늘어날수록, 도착 후 ATM 무료 한도를 사용하거나 일본 ATM의 건당 수수료를 부담할 일이 줄어듭니다. 아래 여섯 가지는 모두 출발 전에 클룩에서 예약할 수 있으며, 공항 노선은 도착하는 공항에 맞춰 고르세요."
          items={payBeforeLandItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 옵션 보기 →",
              why: "카드 잠금, 환전 내역, ATM 무료 한도 확인은 모두 Wise 앱에서 하므로, 다른 카드보다 도착 게이트에서부터 모바일 데이터가 더 중요합니다.",
            },
            {
              label: "게이세이 스카이라이너 승차권",
              ctaLabel: "스카이라이너 승차권 보기 →",
              why: "나리타에서 우에노나 닛포리까지, 도착 후 발권기에서 엔화로 내는 대신 미리 카드로 결제할 수 있습니다.",
            },
            {
              label: "나리타 공항 리무진 버스",
              ctaLabel: "리무진 버스 보기 →",
              why: "나리타에서 도쿄 시내의 정류장과 호텔까지 가는 버스로, 운임을 출발 전에 결제할 수 있습니다.",
            },
            {
              label: "JR 하루카 공항 특급 승차권",
              ctaLabel: "하루카 승차권 보기 →",
              why: "간사이 공항 도착이라면 교토나 오사카로 가는 JR 하루카를 JR 창구가 아니라 출발 전에 구매할 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "도쿄 메트로와 도에이 지하철을 24, 48, 72시간 동안 무제한으로 탈 수 있어 교통카드 잔액을 현금으로 계속 충전할 필요가 없습니다.",
            },
            {
              label: "도쿄 출발 후지산·하코네 1일 투어",
              ctaLabel: "1일 투어 보기 →",
              why: "출발 시간이 정해진 버스 투어로 어차피 사전 예약이 필요하며, 도쿄 여행에서 한 번에 큰 비용이 드는 항목 중 하나이므로 환율을 확인한 뒤 미리 결제해 두는 편이 낫습니다.",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="나머지 출발 전 준비"
          intro="카드를 주문했다면 도착 로비가 아니라 출발 전에 해 두면 좋은 예약이 세 가지 더 있습니다."
          items={tripPrepItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 옵션 보기 →",
              why: "Wise 카드는 모두 앱으로 관리하므로, 출발 전에 일본 eSIM을 개통해 두면 도착하자마자 잔액 확인과 카드 잠금을 할 수 있습니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 보기 →",
              why: "나리타–도쿄 왕복을 미리 예약하면 도착 후 매표소가 아니라 출발 전에 카드로 운임 하나를 결제해 둘 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "해외 발급 비접촉식 결제 카드로는 도쿄 메트로와 도에이 지하철 개찰구를 통과할 수 없으므로, 미리 결제한 지하철 티켓이 교통카드 잔액 없이 타는 가장 간단한 방법입니다.",
            },
          ])}
        />
      }
    />
  );
}
