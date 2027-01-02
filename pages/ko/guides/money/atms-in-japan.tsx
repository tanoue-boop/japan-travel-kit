import KlookTripPrep from "../../../../components/KlookTripPrep";
import AtmsIntl, {
  ATM_SOURCES as S,
  LA,
  atmsDates,
  atmsTripPrepItems,
  guideLinker,
  relatedFor,
  type AtmsCopy,
} from "../../../../components/AtmsIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";

/**
 * Korean edition of /guides/money/atms-in-japan (task jtk-20270103-TR02). The same sections, tables,
 * figures, check dates, sources and partner links as the English page; the layout is
 * components/AtmsIntl.tsx.
 *
 * Title: "일본 ATM 출금" — ana.co.jp/ko ("세븐 은행 ATM ... 출금"), livejapan.com/ko and Korean travel
 * communities (myrealtrip "세븐일레븐 편의점 ATM에서 ... 출금"), checked 3 Jan 2027. Bank names as in the
 * Korean wise-card-japan and how-much-yen-to-bring-japan: 세븐은행, 일본 우체국은행(유초은행), 이온은행,
 * 로손은행, E-net; a credit-card withdrawal is 현금서비스.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/atms-in-japan";
const D = atmsDates(LOCALE);
const G = guideLinker(LOCALE);
const X = { target: "_blank", rel: "noopener" } as const;

const TITLE = "일본 ATM 출금 2026: 세븐은행·유초은행 수수료·한도";
const H1 = "일본 ATM 출금 2026: 해외 발급 카드가 되는 ATM, 수수료와 한도";
const DESC =
  "일본 ATM 출금: 세븐은행·유초은행·이온은행·로손은행. 수수료 유초은행 ¥220, 이온은행 ¥880(12월 16일부터). 한도·영어 화면.";

const faq = [
  {
    q: "일본에서 해외 발급 카드를 받는 ATM은 어디인가요?",
    a: `세븐은행(세븐일레븐), 일본 우체국은행(유초은행, 우체국), 이온은행, 로손은행(로손), E-net(패밀리마트)입니다. 대형 시중은행 지점의 ATM이 아니라 편의점과 우체국의 ATM 네트워크입니다. 세븐은행이 가장 많은 브랜드를 받으며(Visa, Mastercard, UnionPay, American Express, JCB, Discover, Diners Club), 1회 출금 한도도 ¥100,000으로 유초은행, 이온은행, 로손은행의 ¥50,000보다 높습니다. 각 운영사 공식 사이트에서 ${D.rechecked}에 확인했습니다.`,
  },
  {
    q: "일본 ATM 수수료는 얼마인가요?",
    a: `ATM 자체 수수료는 유초은행이 ¥220(해외 발급 카드 일부에 “부과될 수 있음”), 이온은행이 2026년 12월 16일부터 Visa, Mastercard, UnionPay에 ¥880(그전까지 UnionPay는 ¥75)입니다. 세븐은행, 로손은행, E-net은 금액을 공개하지 않습니다. 수수료는 카드 브랜드나 발급 은행에 따라 다르며, 확정하기 전에 화면에 표시됩니다. 여기에 카드 발급사의 수수료가 더해집니다. ${D.rechecked} 확인.`,
  },
  {
    q: "일본 ATM에서 Wise나 Revolut 카드를 쓸 수 있나요?",
    a: `네. 둘 다 Visa 또는 Mastercard 체크카드이므로, 이 마크가 있는 다른 카드와 마찬가지로 세븐은행, 유초은행, 이온은행, 로손은행 ATM에서 쓸 수 있습니다. 두 브랜드를 따로 언급하는 운영사는 없습니다. Wise는 월 250 GBP, EUR 또는 USD(400 AUD)까지 무료이고 초과분은 2.69%, Revolut의 영국 Standard 요금제는 월 £200 또는 5회까지 무료이고 초과분은 2%입니다. ATM 자체 수수료는 별도이며, 화면에서 자국 통화가 아니라 엔화를 고르면 환전은 Wise나 Revolut이 합니다. Wise 수치는 ${D.wise}, Revolut 수치는 ${D.revolut} 확인.`,
  },
  {
    q: "현금은 얼마나 출금해야 하나요?",
    a: `도착할 때 ¥10,000~¥20,000을 가지고, 현금은 하루 ¥2,000~¥8,000(중간 예산 여행이면 ¥3,000~¥5,000)으로 잡으세요. 사찰, 시장 노점, 지역 버스, 교통카드(IC 카드) 충전에 쓰는 돈입니다. 한도가 허용하는 범위에서 출금 횟수를 줄이세요. ATM 수수료는 1회마다 붙으므로, 유초은행에서 ¥50,000을 한 번에 출금하면 수수료는 ¥220 한 번이지만 ¥10,000씩 5번 출금하면 5번 붙을 수 있습니다. 엔화를 얼마나 가져갈지와 현금·카드 비교 가이드와 같은 수치입니다.`,
  },
  {
    q: "일본 세븐일레븐 ATM에서 해외 발급 카드를 쓸 수 있나요?",
    a: `네. 세븐일레븐 매장의 ATM은 세븐은행 ATM이며, 세븐은행은 해외 발급 카드로 Visa, PLUS, Mastercard, Maestro, Cirrus, UnionPay, American Express, JCB, Discover, Diners Club을 안내합니다. 다만 이 마크가 있어도 쓸 수 없는 카드가 있다고 덧붙입니다. 한도는 1회 ¥100,000이고 마그네틱 스트라이프로 읽으면 ¥30,000이며, Visa와 Mastercard는 00:00~24:00 이용할 수 있습니다. 세븐은행은 수수료 금액을 공개하지 않고 카드 브랜드에 따라 다르다고만 안내하므로, 확정 전에 화면에 표시되는 금액을 확인하세요. sevenbank.co.jp에서 ${D.rechecked} 확인.`,
  },
  {
    q: "일본 ATM은 24시간 운영하나요?",
    a: `E-net은 연중무휴 24시간, 로손은행은 3:00~4:00 사이 약 15분을 제외한 24시간이라고 안내합니다. 단, 영업 중인 매장 안에서만 쓸 수 있습니다. 세븐은행은 Visa/PLUS와 Mastercard/Maestro/Cirrus가 00:00~24:00이고, 다른 브랜드는 밤에 잠깐 쉽니다(UnionPay, JCB, Discover 00:10~23:50, American Express 00:05~23:50, Diners Club 00:05~23:55). 우체국의 유초은행 ATM은 월~토 7:00~23:00, 일요일·공휴일 7:00~21:00이므로 심야에는 쓸 수 없습니다. 이용 시간은 ${D.rechecked} 확인.`,
  },
  {
    q: "일본 ATM에서 한 번에 얼마까지 출금할 수 있나요?",
    a: `세븐은행은 1회 ¥100,000, E-net은 IC 칩으로 ¥100,000이고, 유초은행, 이온은행, 로손은행은 1회 ¥50,000입니다. 여기에 자국 은행의 1일 한도가 따로 적용되며, 이 한도는 ATM이 알려 주지 않으므로 출발 전에 확인하세요. 한도는 각 운영사 공식 페이지에서 ${D.rechecked}에 확인했습니다(E-net은 자사 공지).`,
  },
  {
    q: "출금 한도가 ¥30,000이나 ¥40,000으로 제한된 이유는 무엇인가요?",
    a: `ATM이 IC 칩이 아니라 마그네틱 스트라이프를 읽었기 때문입니다. 마그네틱 스트라이프 거래의 1회 한도는 세븐은행이 ¥30,000, E-net이 ¥40,000이고, IC 칩으로 읽으면 둘 다 ¥100,000입니다. IC 칩 카드라도 마그네틱 스트라이프로 읽히면 낮은 한도가 적용되므로, 카드가 거절되었다고 생각하지 말고 여러 번에 나누어 출금하세요.`,
  },
  {
    q: "패밀리마트 ATM에서 해외 발급 카드를 쓸 수 있나요?",
    a: `네. 패밀리마트의 ATM은 E-net ATM이며, E-net은 해외 발급 Visa, Mastercard, UnionPay, JCB 카드를 연중무휴 24시간 받습니다. 한도는 IC 칩으로 1회 ¥100,000, 마그네틱 스트라이프로 ¥40,000입니다. E-net은 수수료 금액을 공개하지 않습니다. 수수료는 제휴 은행이 정하며, 카드 발급사가 별도 수수료를 더할 수 있습니다. ${D.checked} 확인.`,
  },
  {
    q: "ATM이 엔화와 자국 통화 중에서 고르라고 하나요?",
    a: `일부 브랜드에서는 그렇습니다. 세븐은행은 자국 통화와 엔화 중 선택하는 기능을 Visa와 Mastercard에서 제공하고, JCB, Discover, UnionPay, American Express, Diners Club에서는 제공하지 않는다고 안내합니다. 엔화를 고르세요. 자국 통화 금액은 자국 은행이 공개하는 환율이 아니라, 그 환전을 제공하는 쪽의 환율로 환산됩니다.`,
  },
  {
    q: "ATM에서 카드가 거절되면 어떻게 해야 하나요?",
    a: `카드가 막혔다고 단정하기 전에 다른 네트워크의 ATM을 써 보세요. 다섯 네트워크는 받는 브랜드와 이용 시간이 서로 달라서, 한 ATM에서 거절되는 원인은 카드가 아니라 브랜드나 시간대인 경우가 많습니다. 금액이 컸다면 줄이세요. 세븐은행은 한도를 넘는 출금에 대해 금액을 줄여 다시 시도하라고 안내합니다. 비밀번호(PIN)가 거절되었다면 카드 발급사에 문의하라는 것이 세븐은행의 안내입니다.`,
  },
];

const copy: AtmsCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 ATM 출금" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle:
    "해외 발급 카드를 받는 ATM 네트워크는 다섯 곳이며, 그중 일부만 수수료를 공개합니다. 브랜드, 수수료, 이용 시간, 한도를 각 운영사의 공식 페이지에서 확인해 정리했습니다.",
  badges: ["5개 네트워크 비교", `${D.rechecked} 수치 확인`],
  answer: {
    bold:
      "세븐은행(세븐일레븐), 일본 우체국은행(유초은행), 이온은행, 로손은행 ATM은 모두 해외 발급 Visa와 Mastercard 카드를 받으며, 1회 출금 한도는 세븐은행이 ¥100,000으로 가장 높고 나머지 세 곳은 ¥50,000입니다.",
    rest: (
      <>
        ATM 자체 수수료는 1회에 유초은행이 <strong>¥220</strong>(“부과될 수 있음”), 이온은행이 2026년 12월 16일부터 Visa, Mastercard,
        UnionPay에 <strong>¥880</strong>입니다. 세븐은행과 로손은행은 금액을 공개하지 않고 확정 전에 화면에 표시합니다. 네 곳 모두{" "}
        {D.rechecked}에 운영사 공식 사이트에서 확인했으며, 여기에 자국 은행의 수수료가 더해집니다.
      </>
    ),
    headers: ["ATM 네트워크", "1회 수수료(해외 발급 카드)", "1회 한도", "24시간 이용", "영어 화면"],
    rows: [
      {
        name: "세븐은행(세븐일레븐): 가장 먼저 쓸 곳",
        fee: "공개하지 않음. 카드 브랜드에 따라 다르며 확정 전 화면에 표시",
        limit: "¥100,000(마그네틱 스트라이프 ¥30,000)",
        hours: "Visa와 Mastercard는 가능(00:00~24:00). 다른 브랜드는 자정 전후 10~20분 중단",
        english: "가능. 카드를 넣은 뒤 영어를 포함한 12개 언어 중 선택",
      },
      {
        name: "일본 우체국은행(유초은행)",
        fee: "일부 카드에 ¥220(세금 포함) “부과될 수 있음”",
        limit: "¥50,000",
        hours: "불가. 우체국은 월~토 7:00~23:00, 일요일·공휴일 7:00~21:00",
        english: "서비스 페이지에 기재 없음",
      },
      {
        name: "이온은행",
        fee: "2026년 12월 16일부터 Visa, Mastercard, UnionPay에 ¥880(그전까지 UnionPay ¥75)",
        limit: "¥50,000",
        hours: "브랜드별 표에는 24시간이지만, 설치된 시설의 영업시간을 따름",
        english: "가능. 7개 언어 중 하나",
      },
      {
        name: "로손은행(로손)",
        fee: "공개하지 않음. 카드와 발급 은행에 따라 다르며 화면에 표시",
        limit: "¥50,000(¥10,000 단위)",
        hours: "가능. 3:00~4:00 사이 15분 제외, 매장 영업시간 적용",
        english: "가능. 일본어, 영어, 중국어, 한국어",
      },
      {
        name: "E-net(패밀리마트)",
        fee: "공개하지 않음. 제휴 은행이 정함",
        limit: "¥100,000(마그네틱 스트라이프 ¥40,000)",
        hours: "가능. 연중무휴 24시간",
        english: "해외 카드 페이지에 기재 없음",
      },
    ],
    sources: (
      <>
        최종 확인: {D.rechecked}. 공식 페이지:{" "}
        <a href={S.sevenBank} {...X}>세븐은행 카드와 이용 시간</a>,{" "}
        <a href={S.sevenBankLang} {...X}>언어와 한도</a>,{" "}
        <a href={S.jpBank} {...X}>유초은행</a>,{" "}
        <a href={S.aeon} {...X}>이온은행</a>과{" "}
        <a href={S.aeonFaq} {...X}>ATM FAQ</a>,{" "}
        <a href={S.lawson} {...X}>로손은행</a>,{" "}
        <a href={S.enet} {...X}>E-net</a>. 카드와 소지 현금 사이에서 ATM을 어떻게 쓰면 되는지는{" "}
        <G to="/guides/money" style={{ color: "var(--text)", fontWeight: 600 }}>일본의 돈과 결제 가이드</G>에 정리했습니다.
      </>
    ),
  },
  quick: {
    label: "간단한 답변",
    stats: [
      ["받는 브랜드가 가장 많은 곳", "세븐은행"],
      ["연중무휴 24시간", "E-net"],
      ["공개된 수수료", "유초은행 ¥220, 이온은행 12월 16일부터 ¥880"],
    ],
    bold: "먼저 세븐일레븐을 찾으세요.",
    rest:
      "세븐은행은 해외 브랜드를 가장 많이 받고, 1회 ¥100,000까지 출금할 수 있어 유초은행, 이온은행, 로손은행의 ¥50,000보다 많으며, Visa와 Mastercard는 24시간 이용할 수 있습니다. 수수료는 확정 전에 화면에 표시되며, 세븐은행, 로손은행, E-net은 금액을 그 화면에서만 알 수 있습니다.",
    cta: "출발 전에 Wise 카드 만들기 →",
    note: "제휴 링크: 가입하시면 저희가 수수료를 받을 수 있으며, 여행자에게 추가 비용은 없습니다.",
  },
  which: {
    label: "비교",
    h2: "일본에서 해외 발급 카드를 받는 ATM은 어디인가요?",
    intro:
      "세븐은행(세븐일레븐), 유초은행, 이온은행, 로손은행, E-net(패밀리마트)입니다. 미즈호, MUFG, SMBC 지점의 ATM이 아니라 편의점과 우체국의 네트워크입니다. 다섯 곳 중 세븐은행이 가장 많은 브랜드를 받고 1회 출금 한도도 ¥100,000으로 가장 높습니다.",
    headers: ["ATM 네트워크", "ATM 위치", "받는 해외 브랜드", "일본 측 수수료", "이용 시간", "1회 한도"],
    rows: [
      {
        name: "세븐은행",
        sub: "세븐일레븐 매장의 ATM",
        where: "세븐일레븐 매장과 공항, 쇼핑센터. 세븐은행 집계로 28,000대 이상입니다.",
        brands: "Visa, PLUS, Mastercard, Maestro, Cirrus, UnionPay, American Express, JCB, DISCOVER, Diners Club. 단, 이 마크가 있어도 쓸 수 없는 카드가 있다고 안내합니다.",
        fee: "금액 공개 없음. 세븐은행은 해외 발급 카드의 브랜드에 따라 수수료가 다르다고만 안내합니다.",
        hours: "Visa/PLUS와 Mastercard/Maestro/Cirrus 00:00~24:00. UnionPay, JCB, Discover 00:10~23:50, American Express 00:05~23:50, Diners Club 00:05~23:55.",
        limit: "1회 ¥100,000. 마그네틱 스트라이프로 읽으면 ¥30,000.",
      },
      {
        name: "유초은행",
        sub: "우체국의 ATM",
        where: "전국의 우체국과 일부 편의점의 유초은행 ATM.",
        brands: "“VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China Unionpay and DISCOVER”.",
        fee: "“해외에서 발급된 일부 카드를 이용하면 ATM 이용 수수료(1회 ¥220, 세금 포함)가 부과될 수 있습니다”.",
        hours: "우체국 ATM: 월~토 7:00~23:00, 일요일·공휴일·1월 1~3일·12월 31일 7:00~21:00. 편의점 안의 ATM: 0:05~23:55(셋째 월요일은 7:00부터).",
        limit: "“1회 출금 한도는 50,000엔”.",
      },
      {
        name: "E-net",
        sub: "패밀리마트, 돈키호테의 ATM",
        where: "패밀리마트, 돈키호테, 데일리 야마자키, 포플러 매장. 모든 지점에 있는 것은 아닙니다.",
        brands: "Visa, Mastercard, UnionPay(銀聯), JCB.",
        fee: "금액 공개 없음. 수수료는 제휴 은행이 정하며, 카드 발급사가 별도 수수료를 더할 수 있습니다.",
        hours: "연중무휴 24시간.",
        limit: "IC 칩 출금은 1회 ¥100,000, 마그네틱 스트라이프 거래는 ¥40,000.",
      },
      {
        name: "로손은행",
        sub: "로손 매장의 ATM",
        where: "로손 매장, 일부 상업 시설, 하네다 3터미널, 나리타 1·3터미널, 간사이, 나하 등의 공항. 단, 해외 발급 카드를 받는 ATM이 없는 로손 매장도 있습니다.",
        brands: "Visa, Plus, JCB, UnionPay, Mastercard, Maestro, Cirrus.",
        fee: "금액 공개 없음. 로손은행은 카드와 발급 은행에 따라 수수료가 다르며, 확정 전에 화면에 표시된다고 안내합니다.",
        hours: "점검을 위한 3:00~4:00 사이 약 15분을 제외한 24시간. 단, ATM이 있는 매장이 영업 중일 때만 이용할 수 있습니다.",
        limit: "1회 ¥50,000, ¥10,000 단위.",
      },
      {
        name: "이온은행",
        sub: "이온몰의 ATM",
        where: "이온몰, 미니스톱 등의 편의점, 공항, 주요 역.",
        brands: "UnionPay, Mastercard, Maestro, Cirrus, Visa, PLUS, JCB, Discover.",
        fee: "현재 UnionPay는 1회 ¥75(세금 포함). 2026년 12월 16일부터 해외 발급 Visa, Mastercard, UnionPay 카드는 1회 ¥880.",
        hours: "브랜드별 표에는 모두 24시간이지만, 이온의 FAQ는 이용 시간이 설치 장소의 영업시간을 따른다고 안내합니다.",
        limit: "1회 ¥50,000.",
      },
    ],
    sources: (
      <>
        최종 확인: {D.rechecked}. 공식 페이지:{" "}
        <a href={S.sevenBank} {...X} style={{ fontWeight: 600 }}>세븐은행 해외 발급 카드</a>,{" "}
        <a href={S.jpBank} {...X} style={{ fontWeight: 600 }}>유초은행 해외 카드 ATM 서비스</a>,{" "}
        <a href={S.aeon} {...X} style={{ fontWeight: 600 }}>이온은행 해외 발급 카드</a>,{" "}
        <a href={S.lawson} {...X} style={{ fontWeight: 600 }}>로손은행 해외 카드 ATM</a>,{" "}
        <a href={S.enet} {...X} style={{ fontWeight: 600 }}>E-net 해외 카드</a>.
      </>
    ),
    note: `E-net의 IC 칩과 마그네틱 스트라이프 한도는 한도 변경에 관한 E-net 자체 공지에서 ${D.checked}에 처음 확인했습니다. 세븐은행, 로손은행, E-net은 해외 발급 카드의 수수료 금액을 공개하지 않으므로, 비교 사이트의 수치를 빌려 오지 않고 비워 두었습니다. 수수료는 바뀔 수 있으며, 출금을 확정하기 전에 ATM 화면에 금액이 표시됩니다.`,
  },
  nextStep: {
    label: "다음 단계",
    h2: "도착 전 준비: 모바일 데이터와 공항 열차",
    intro:
      "첫 이동 운임을 미리 결제하고, 가장 가까운 세븐일레븐까지 지도를 볼 모바일 데이터가 휴대폰에 있으면 공항 ATM 앞에서 줄을 서지 않아도 됩니다.",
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
  fees: {
    label: "수수료",
    h2: "일본 ATM 수수료는 얼마인가요?",
    lead: (
      <>
        <strong>유초은행 ¥220(“부과될 수 있음”), 이온은행은 2026년 12월 16일부터 Visa, Mastercard, UnionPay에 ¥880입니다.</strong>{" "}
        운영사가 공개하는 금액은 이 두 가지입니다. 이온은행은 그때까지 UnionPay 카드에 1회 ¥75를 받습니다. 세븐은행은 해외 발급 카드의
        브랜드에 따라 수수료가 다르다고만, 로손은행은 카드와 발급 은행에 따라 다르다고만, E-net은 제휴 은행이 정하고 발급사가 별도 수수료를
        더할 수 있다고만 안내합니다. 세 곳 모두 금액을 기재하지 않으므로 여기에도 적지 않았습니다. {D.rechecked} 확인. 이 수수료를 환전소
        환율에 포함된 마진과 비교하려면{" "}
        <G to="/guides/money/currency-exchange-japan">일본 환전: ATM과 환전소 비교</G>를 보세요.
      </>
    ),
    headers: ["ATM 네트워크", "1회 ATM 수수료(해외 발급 카드)", "한도"],
    rows: [
      ["유초은행", "일부 카드에 ¥220(세금 포함) “부과될 수 있음”", "¥50,000"],
      ["이온은행", "현재 UnionPay ¥75, 2026년 12월 16일부터 Visa, Mastercard, UnionPay ¥880", "¥50,000"],
      ["세븐은행(세븐일레븐)", "공개하지 않음. 카드 브랜드에 따라 다르며 화면에 표시", "¥100,000(마그네틱 스트라이프 ¥30,000)"],
      ["로손은행(로손)", "공개하지 않음. 카드와 발급 은행에 따라 다르며 화면에 표시", "¥50,000"],
      ["E-net(패밀리마트)", "공개하지 않음. 제휴 은행이 정함", "¥100,000(마그네틱 스트라이프 ¥40,000)"],
    ],
    sources: (
      <>
        최종 확인: {D.rechecked}. 출처: <a href={S.jpBank} {...X}>유초은행</a>, <a href={S.aeon} {...X}>이온은행</a>,{" "}
        <a href={S.sevenBank} {...X}>세븐은행</a>, <a href={S.lawson} {...X}>로손은행</a>, <a href={S.enet} {...X}>E-net</a>.
      </>
    ),
    paras: [
      <>
        일본에서 출금할 때는 수수료가 두 가지이며, 받는 곳이 다릅니다. 하나는 위의 ATM 수수료로, 확정 전에 화면에 표시됩니다. 다른 하나는
        자국 은행의 수수료입니다. 카드에 따라 해외 ATM 수수료, 출금액의 일정 비율, 또는 환율 마진의 형태로 붙습니다. 카드를 고를 때 따져야
        할 것은 이 두 번째 수수료입니다. 여행 내내 출금할 때마다, 결제할 때마다 반복되기 때문입니다.{" "}
        <G to="/guides/money/best-travel-card-japan">여행 카드 비교</G>에서 카드 종류별 수수료를 정리했습니다. Revolut 카드라면 이 두 번째
        수수료는 요금제의 월 무료 한도 안에서는 없고, 초과분은 2%입니다. 요금제별 한도는{" "}
        <G to="/guides/money/revolut-card-japan">일본에서 Revolut</G>에, 두 무료 한도 중 세븐일레븐 ATM에서 어느 쪽이 더 유리한지는{" "}
        <G to="/guides/money/wise-vs-revolut-japan">와이즈 레볼루트 비교</G>에 있습니다. 수치는 {D.checked} 확인.
      </>,
      <>
        출금 횟수가 적을수록 두 번째 수수료가 반복되는 횟수도 줄어듭니다. 또 이제는 같은 카드를 대기만 하면 대부분의 체인점에서 결제할 수 있고,
        도쿄 메트로와 도에이에서는 개찰구에서 운임도 낼 수 있습니다.{" "}
        <G to="/guides/money/contactless-payment-japan">일본에서 터치 결제가 되는 곳</G>에서 여기서 출금한 현금이 아직 필요한 곳을 확인하고,{" "}
        <G to="/guides/money/cash-vs-card-japan">일본 현금 vs 카드</G>에서 하루에 필요한 현금 금액을 함께 보세요.
      </>,
    ],
  },
  hours: {
    label: "이용 시간",
    h2: "일본 ATM은 24시간 운영하나요?",
    paras: [
      "E-net은 24시간입니다. E-net은 받는 해외 카드에 대해 연중무휴 24시간이라고 안내합니다. 세븐은행도 여행자가 가장 많이 가진 두 브랜드에서는 사실상 24시간입니다. Visa/PLUS와 Mastercard/Maestro/Cirrus는 00:00~24:00이고, 나머지 브랜드는 밤에 잠깐 쉽니다. UnionPay, JCB, Discover 00:10~23:50, American Express 00:05~23:50, Diners Club 00:05~23:55입니다. 로손은행도 점검을 위한 3:00~4:00 사이 약 15분을 제외하면 24시간이라고 안내합니다.",
      `많은 사람이 당황하는 예외가 유초은행입니다. 우체국의 ATM은 월~토 7:00~23:00, 일요일·공휴일·1월 1~3일·12월 31일 7:00~21:00이고, 편의점 안의 ATM은 0:05~23:55(매월 셋째 월요일은 7:00부터)입니다. 따라서 일본에서 늦은 밤에 출금하려면 편의점으로 가야 하며, 네트워크의 이용 시간과 함께 매장의 영업시간도 적용됩니다. 24시간 네트워크라도 23:00에 문을 닫는 매장 안에 있으면 23:00에 이용할 수 없습니다. 이용 시간은 ${D.rechecked} 확인.`,
    ],
  },
  limits: {
    label: "한도",
    h2: "일본 ATM에서 현금을 얼마까지 출금할 수 있나요?",
    paras: [
      "1회에 세븐은행과 E-net(IC 칩)은 ¥100,000, 유초은행, 이온은행, 로손은행은 ¥50,000(로손은 ¥10,000 단위)입니다. 마그네틱 스트라이프 거래는 한도가 더 낮습니다. 세븐은행 ¥30,000, E-net ¥40,000이므로, IC 칩 카드라도 마그네틱 스트라이프로 읽히면 표시된 한도까지 출금할 수 없습니다.",
      <>
        실제로 걸리는 한도는 대개 자국 은행의 1일 한도이며, ATM은 그 금액을 알려 주지 않습니다. 출발 전에 이 한도와 함께 카드의 해외 출금이
        설정되어 있는지도 확인하세요. 세븐은행은 출금액이 한도를 넘으면 금액을 줄여 다시 시도하라고만 안내합니다. 화면이 거절처럼 보이므로
        알아 두면 좋습니다. 한도는 {D.rechecked} 확인. 여행 중 몇 번 출금할지는 하루에 쓰는 현금에 달려 있으며,{" "}
        <G to="/guides/money/how-much-yen-to-bring-japan">엔화를 얼마나 가져갈지</G>에서 여행 스타일별로 정리했습니다.
      </>,
    ],
  },
  cards: {
    label: "카드",
    h2: "일본 ATM에서 Wise나 Revolut 카드를 쓸 수 있나요?",
    bold: "네. 둘 다 Visa 또는 Mastercard 체크카드이므로, 이 마크가 있는 다른 카드와 마찬가지로 세븐은행, 유초은행, 이온은행, 로손은행 ATM에서 쓸 수 있습니다.",
    rest: `Wise는 월 250 GBP, EUR 또는 USD(400 AUD)까지 무료이고 초과분은 2.69%, Revolut의 영국 Standard 요금제는 월 £200 또는 5회까지 무료이고 초과분은 2%입니다(Wise는 ${D.wise}, Revolut은 ${D.revolut} 확인). 위 표의 ATM 운영사 수수료는 별도이며, 두 카드를 따로 언급하는 운영사는 없습니다.`,
    second:
      "어느 카드든 비용을 줄이는 습관이 두 가지 있습니다. 화면에 자국 통화가 표시되면 엔화를 고르세요. 세븐은행은 Visa와 Mastercard에서 이 선택지를 보여 주며, 자국 통화 금액은 Wise나 Revolut이 아니라 ATM 쪽의 환율로 환산됩니다. 그리고 적은 횟수로 큰 금액을 출금하세요. ATM 수수료는 1회마다, 무료 한도는 한 달마다 적용되기 때문입니다. 일본 ATM의 수수료는 소액 정액이고 카드 쪽 비용은 출금할 때마다 반복되는 비율이므로, 대부분의 여행자에게는 Wise 카드가 맞습니다.",
    cta: "출발 전에 Wise 카드 만들기 →",
    more: (
      <>
        무료 한도, 초과 시 수수료, 카드 발급 비용은 계좌 국가마다 다르므로, 수치는 여기서 반복하지 않고 확인한 페이지에 두었습니다. 무료 한도와
        쓸 수 있는 ATM은 <G to="/guides/money/wise-card-japan">와이즈 카드 일본 사용법</G>, 요금제별 Revolut 무료 ATM 출금은{" "}
        <G to="/guides/money/revolut-card-japan">일본에서 Revolut을 쓸 수 있을까</G>, 영국 앱 은행, 선불카드, 해외 결제 수수료 없는 신용카드와의
        비교는 <G to="/guides/money/best-travel-card-japan">호주·영국·미국에서 가져갈 일본 여행 카드 추천</G>을 보세요. 어떤 카드를 가져가든
        지켜야 할 규칙이 하나 있습니다. 신용카드로 현금을 출금하면 현금서비스가 되어, 보통 수수료에 더해 첫날부터 이자가 붙습니다. 엔화는
        체크카드로 출금하세요.
      </>
    ),
  },
  howMuch: {
    label: "출금 금액",
    h2: "현금은 얼마나 출금해야 하나요?",
    bold: "도착할 때 ¥10,000~¥20,000을 가지고, 현금은 하루 ¥2,000~¥8,000으로 잡으세요.",
    rest: "중간 예산 여행이면 ¥3,000~¥5,000입니다. 엔화를 얼마나 가져갈지, 현금·카드 비교 가이드와 같은 수치입니다.",
    paras: [
      <>
        여행 전체가 아니라 며칠분씩, ATM이 허용하는 가장 큰 금액으로 출금하세요. 수수료는 금액이 아니라 출금 1회마다 붙으므로, ¥25,000씩 4번
        출금하면 수수료가 4번, ¥100,000을 한 번에 출금하면 1번입니다. 작은 사찰, 시장, 오래된 음식점, 지방 버스는 아직 현금으로 운영되므로, 현금을
        가져갈지 말지가 아니라 여행 중 현금이 꼭 필요한 부분이 얼마인지가 문제입니다.{" "}
        <G to="/guides/money/cash-vs-card-japan">일본에서 아직 현금이 필요한 곳</G>에서 그런 곳과 각각 카드, 교통카드, 현금 중 무엇을 쓰면 되는지
        정리했습니다.
      </>,
      <>
        금액을 제대로 정하는 데 도움이 되는 가이드가 세 가지 있습니다.{" "}
        <G to="/guides/money/how-much-yen-to-bring-japan">일본 여행 엔화 환전 얼마</G>는 하루 소지 현금과 3일, 7일, 14일 합계를,{" "}
        <G to="/guides/money/currency-exchange-japan">일본 환전 가이드</G>는 환율이 가장 나쁜 곳을,{" "}
        <G to="/guides/money/japan-travel-budget">일본 여행 경비 가이드</G>는 출금 기준이 되는 하루 비용을 다룹니다. 출발 전에 여행 대부분을 이미
        결제했다면 필요한 현금은 그날그날 쓸 돈뿐이므로 금액이 훨씬 줄어듭니다.
      </>,
    ],
  },
  seven: {
    label: "추천",
    h2: "세븐은행 ATM(세븐일레븐 매장)",
    paras: [
      "세븐은행의 ATM은 세븐일레븐 매장과 공항, 쇼핑센터에 있으며, 세븐은행 집계로 28,000대 이상입니다. 여기서 다루는 네트워크 중 해외 브랜드를 가장 많이 받습니다. Visa, PLUS, Mastercard, Maestro, Cirrus, UnionPay, American Express, JCB, DISCOVER, Diners Club입니다. 세븐은행은 이 마크가 있어도 쓸 수 없는 카드가 있다고 덧붙이므로, 실제로 되는지는 화면에서 확인하게 됩니다.",
      "출금 금액도 가장 여유롭습니다. 1회 ¥100,000이고, 마그네틱 스트라이프로 읽으면 ¥30,000으로 낮아집니다. 첫 화면에 영어 선택지가 나오고, 지폐보다 카드가 먼저 나옵니다. 세븐은행이 공개하지 않는 것은 수수료입니다. 해외 발급 카드의 브랜드에 따라 금액이 다르다고만 안내하므로, 확정 전에 화면에 표시되는 금액을 확인해야 합니다.",
    ],
  },
  post: {
    label: "예비 선택지",
    h2: "유초은행 ATM",
    paras: [
      "유초은행은 수수료를 미리 알려 줍니다. “해외에서 발급된 일부 카드를 이용하면 ATM 이용 수수료(1회 ¥220, 세금 포함)가 부과될 수 있습니다”. 받는 카드는 “VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China Unionpay and DISCOVER”이며, 1회 출금 한도는 ¥50,000으로 세븐은행의 절반입니다. 더 큰 금액은 두 번에 나누어 출금하게 되므로 수수료도 두 번 붙습니다.",
      "장점은 범위입니다. 우체국은 편의점 네트워크가 드문 마을에도 어디에나 있습니다. 단점은 이용 시간입니다. 우체국에서는 월~토 7:00~23:00, 일요일·공휴일·1월 1~3일·12월 31일 7:00~21:00입니다. 편의점 안의 유초은행 ATM은 더 오래 운영합니다(0:05~23:55, 셋째 월요일은 7:00부터).",
    ],
  },
  steps: {
    label: "단계별 안내",
    h2: "일본 ATM 이용 방법",
    steps: [
      {
        title: "바로 영어 선택지를 찾기",
        desc: "세븐은행과 유초은행 ATM은 첫 화면에 영어 선택지가 나옵니다. 다른 조작보다 먼저 선택하세요. 영어 메뉴가 훨씬 알아보기 쉽고, 실수로 다른 서비스를 고르는 일을 막을 수 있습니다.",
      },
      {
        title: "메인 메뉴에서 ‘출금(Withdrawal)’ 선택하기",
        desc: "‘Withdrawal’(ATM에 따라 ‘Cash advance’)을 선택하세요. 카드를 넣으라는 안내가 나옵니다. ATM에 따라서는 카드를 먼저 넣고 언어를 고릅니다. 화면 안내를 따르세요.",
      },
      {
        title: "비밀번호(PIN) 입력하기",
        desc: "일본 ATM은 숫자 비밀번호를 요구합니다. 비밀번호가 거절되면 카드 발급사에 문의하라는 것이 세븐은행의 안내이므로, 비밀번호에 확신이 없다면 ATM 앞이 아니라 출발 전에 해결하세요.",
      },
      {
        title: "JPY를 고르고 출금 금액 입력하기",
        desc: "엔화로 출금하세요. 세븐은행은 엔화와 자국 통화 중 선택하는 기능을 Visa와 Mastercard에서만 제공하고 JCB, Discover, UnionPay, American Express, Diners Club에서는 제공하지 않습니다. 자국 통화 금액은 자국 은행이 아니라 그 환전을 제공하는 쪽의 환율로 환산됩니다.",
      },
      {
        title: "금액이 거절되면 줄이기",
        desc: "세븐은행은 한도를 넘는 출금에 대해 금액을 줄여 다시 시도하라고 안내합니다. 세븐은행의 한도는 1회 ¥100,000, 마그네틱 스트라이프로 읽으면 ¥30,000입니다. 유초은행과 로손은행은 1회 ¥50,000, E-net은 IC 칩 ¥100,000, 마그네틱 스트라이프 ¥40,000입니다.",
      },
      {
        title: "카드, 현금, 명세표 챙기기",
        desc: "세븐은행 ATM은 지폐보다 카드를 먼저 돌려줍니다. 출금 비용을 기록으로 남기려면 명세표를 보관하세요. 수수료는 확정 전에 화면에 표시되며, 금액이 항상 나오는 곳은 그 화면뿐입니다.",
      },
    ],
  },
  tips: {
    label: "팁",
    h2: "일본에서 현금을 찾을 때의 팁",
    items: [
      "적은 금액을 자주 출금하지 말고 큰 금액을 가끔 출금하세요. ATM 수수료는 1회마다 붙으므로, ¥25,000씩 4번 출금하면 수수료가 4번, ¥100,000을 한 번에 출금하면 1번입니다.",
      "세븐은행은 매장뿐 아니라 공항에도 ATM이 있으므로, 도착한 날 출금하려고 시내의 첫 편의점까지 기다릴 필요가 없습니다.",
      "기록이 필요하면 명세표를 보관하세요. 수수료 자체는 확정 전에 ATM 화면에 표시되며, 세븐은행, 로손은행, E-net은 금액이 나오는 곳이 그 화면뿐입니다.",
      "2026년 12월 16일 이후 이온은행 ATM을 쓸 예정이라면, 해외 발급 Visa, Mastercard, UnionPay 카드에 ¥880의 새 수수료가 붙는다는 점을 기억하세요. 같은 금액이라도 세븐일레븐이나 우체국이 더 저렴할 수 있습니다.",
      "도시에서 멀어질수록 ATM이 줄어듭니다. 이 다섯 네트워크를 쓰기 편한 것은 편의점이 많기 때문인데, 산간 마을이나 작은 섬에서는 편의점이 적습니다. 도시를 떠나기 전에 현금을 출금해 두세요.",
    ],
  },
  faqHeading: "자주 묻는 질문",
  faq,
  related: [
    relatedFor(LOCALE, "/guides/money/wise-vs-revolut-japan", "Wise vs Revolut 일본 2026"),
    relatedFor(LOCALE, "/guides/money/revolut-card-japan", "일본에서 Revolut을 쓸 수 있을까? 수수료와 ATM 2026"),
    relatedFor(LOCALE, "/guides/money/how-much-yen-to-bring-japan", "일본 여행 엔화 환전 얼마"),
    relatedFor(LOCALE, "/guides/money/cash-vs-card-japan", "일본 현금 vs 카드 2026: 카드가 되는 곳과 엔화가 필요한 곳"),
    relatedFor(LOCALE, "/guides/money/best-travel-card-japan", "일본 여행 카드 추천 2026"),
    relatedFor(LOCALE, "/guides/money/wise-card-japan", "와이즈 카드 일본"),
    relatedFor(LOCALE, "/guides/money/currency-exchange-japan", "일본 환전 2026"),
    relatedFor(LOCALE, "/guides/money/japan-travel-budget", "일본 여행 경비 2026"),
    relatedFor(LOCALE, "/guides/transport/ic-cards-japan", "일본 교통카드 2026: Suica·PASMO 사용법"),
    relatedFor(LOCALE, "/guides/money", "일본의 돈과 결제 가이드 전체 →"),
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoAtmsInJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <AtmsIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="도착 전 결제"
          heading="출금하기 전에 미리 결제할 수 있는 것은 무엇인가요?"
          intro="위의 수수료는 모두 출금 1회마다 붙으므로, 가장 저렴한 엔화는 출금하지 않아도 되는 엔화입니다. 모바일 데이터, 공항 열차, 도쿄 지하철, 1일 투어는 출발 전에 클룩에서 자국 통화로 예약할 수 있습니다. 공항 열차는 도착하는 공항에 맞춰 고르세요."
          items={atmsTripPrepItems(LOCALE, [
            {
              label: "클룩 일본 eSIM",
              ctaLabel: "클룩 eSIM 보기 →",
              why: "가장 가까운 세븐일레븐, 로손, 우체국 ATM은 지도로 찾고, 출금마다 든 비용은 Wise나 Revolut 앱에서 확인합니다. 둘 다 공항 와이파이가 아니라 도착 게이트에서부터 모바일 데이터가 필요합니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 확인 →",
              why: "나리타에 도착한다면: 여행의 첫 운임을 터미널 ATM에서 처음 출금한 ¥10,000에서 내지 않고, 출발 전에 카드로 결제해 둘 수 있습니다.",
            },
            {
              label: "게이세이 스카이라이너 승차권",
              ctaLabel: "스카이라이너 보기 →",
              why: "나리타에서 닛포리와 우에노로 가는 또 하나의 노선으로, 지정석입니다. 미리 결제해 두면 시내 ATM은 호텔에 도착한 뒤에 찾아도 됩니다.",
            },
            {
              label: "JR 공항 특급 하루카 승차권",
              ctaLabel: "하루카 승차권 보기 →",
              why: "간사이 공항에 도착한다면: 교토, 신오사카, 덴노지로 가는 JR 하루카를 도착 로비의 발매기 앞에서 줄을 서지 않고 미리 살 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "도쿄 메트로와 도에이를 24, 48, 72시간 동안 무제한으로 타는 승차권으로, 카드로 한 번 결제합니다. 역 발매기에서 현금으로 하는 교통카드 충전이 줄어듭니다.",
            },
            {
              label: "도쿄 출발 후지산·하코네 당일 투어",
              ctaLabel: "당일 투어 확인 →",
              why: "1일 투어는 도쿄 여행에서 한 번에 나가는 큰 지출 중 하나입니다. 미리 예약하면 카드로 결제되므로 출금한 현금에서 나가지 않습니다.",
            },
          ])}
          headingLevel={3}
        />
      }
    />
  );
}
