import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import CurrencyExchangeIntl, {
  CHECKED_ISO,
  GAP_RANGE,
  GPA_RATE_URL,
  HANEDA_EXCHANGE_URL,
  JAPAN_POST_URL,
  L,
  NARITA_EXCHANGE_URL,
  PLAIN_REL,
  R,
  REVOLUT_CHECKED_ISO,
  REVOLUT_URL,
  SEVEN_BANK_URL,
  WCS_RATE_URL,
  WISE_CHECKED_ISO,
  WISE_FEES_URL,
  WISE_FREE_UK,
  WISE_MID_URL,
  WISE_REL,
  WISE_URL,
  WISE_VERIFIED,
  dl,
  prepItems,
  type CurrencyExchangeCopy,
} from "../../../../components/CurrencyExchangeIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/money/currency-exchange-japan (task jtk-20261229-TR01). The same
 * sections, tables, figures, check dates, Wise links and Klook products as the English page; the
 * layout and the figures are components/CurrencyExchangeIntl.tsx.
 *
 * Title: "일본 환전" with "엔화 환전", "공항 환전소" and "ATM 수수료" (japan.travel ko, tsunagujapan ko,
 * JAL ko, tripstore; checked 28 Dec 2026). The amount question stays with how-much-yen-to-bring-japan
 * (일본 여행 엔화 환전 얼마); this page is where and how to get yen.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/money/currency-exchange-japan";
const CHECKED = dl(CHECKED_ISO, LOCALE);
const REV = dl(REVOLUT_CHECKED_ISO, LOCALE);
const WISE_CHK = dl(WISE_CHECKED_ISO, LOCALE);
const DAY = "12월 9일";
const EN = "(영어)";
const X = { target: "_blank", rel: PLAIN_REL } as const;

const TITLE = "일본 환전 어디서? 공항 환전소 vs ATM 수수료 2026";
const H1 = "일본 환전 어디서? 엔화 환전, 공항 환전소 vs ATM 수수료 비교 2026";
const DESC = `일본 환전 2026: ${DAY} $1 공항 환전소 ${R.usd.airport}, 중간 환율 ${R.usd.mid}. 엔화 환전은 ATM과 Wise 카드가 유리합니다.`;

const faq = [
  {
    q: "일본에서 환전하기 가장 좋은 곳은 어디인가요?",
    a: `Wise나 Revolut처럼 시장 중간 환율로 환전하는 카드로 세븐일레븐(세븐은행)이나 우체국은행 ATM을 이용하는 방법입니다. 2026년 12월 9일 환전소는 $1에 ${R.usd.airport}(나리타 공항 GPA) 또는 ${R.usd.city}(도쿄 월드 커런시 숍)을 지급했고, 같은 날 아침 Wise 환율 계산기의 시장 중간 환율은 ${R.usd.mid}이었습니다. 환전소에서 받은 엔화가 2.7~3.0% 적었던 셈입니다. 우체국은행은 해외 발급 카드 출금에 1회 최대 ¥220을 부과하며, 세븐은행은 일률적인 수수료 금액을 공개하지 않습니다.`,
  },
  {
    q: "일본 공항에서 환전하면 더 저렴한가요?",
    a: `시내와 거의 차이가 없고, 둘 다 ATM보다 비쌉니다. 2026년 12월 9일 나리타 GPA 환전소는 $1당 ${R.usd.airport}, 도쿄의 월드 커런시 숍(World Currency Shop)은 ${R.usd.city}을 지급해 차이는 0.3%, $1,000에 약 ¥490이었습니다. 유로는 0.4%, 파운드는 0.1% 차이였고, 두 환전소 모두 통화에 따라 시장 중간 환율보다 2.7~6.4% 낮았습니다.`,
  },
  {
    q: "일본 공항에서 밤에도 환전할 수 있나요?",
    a: "하네다에서는 가능합니다. 하네다 공항 페이지는 제3터미널 도착 로비(2층)의 일본공항빌딩 외화 환전소(Japan Airport Terminal Foreign Currency Exchange)를 24시간 운영으로 안내하지만, 24시간 환전소도 야간에 점검을 위해 잠시 닫습니다. 나리타에서는 제1터미널 북쪽 윙 1층의 GPA 환전소가 07:00~22:00에 운영하고, 제2터미널 본관의 자동 환전기는 00:00~24:00 이용할 수 있습니다(2026년 12월 9일 확인). 세븐은행 ATM은 Visa와 Mastercard를 24시간 사용할 수 있습니다.",
  },
  {
    q: "일본 세븐일레븐 ATM에서 해외 발급 카드로 얼마까지 출금할 수 있나요?",
    a: "세븐은행은 해외 발급 카드의 출금 1회 한도를 ¥100,000, 마그네틱 카드 거래는 ¥30,000으로 안내하며, Visa와 Mastercard는 00:00~24:00 이용할 수 있습니다. 카드에 따라 출금할 때마다 수수료가 부과되며 일률적인 수수료 금액은 공개되어 있지 않습니다. 우체국은행 ATM은 거래 1회 한도가 ¥50,000이고, 1회 ¥220(세금 포함)의 수수료가 부과될 수 있습니다. 두 곳 모두 2026년 12월 9일 확인했으며, 카드 발급사의 한도와 수수료도 따로 적용됩니다.",
  },
  {
    q: "일본에 가기 전에 엔화로 환전해야 하나요?",
    a: "첫 몇 시간에 쓸 예비 현금 ¥10,000~¥20,000만 환전하고, 나머지는 세븐일레븐이나 우체국은행 ATM에서 출금하세요. 환전소는 환전 비용이 환율에 반영되어 있으며 2026년 12월 9일 나리타와 도쿄 모두 시장 중간 환율보다 2.7~6.4% 낮았습니다. 시장 중간 환율 카드로 ATM을 이용하면 카드 수수료와 ATM 수수료만 듭니다. 공항 열차, 패스, 투어, eSIM은 출국 전에 카드로 결제할 수 있으므로 예비 현금을 더 줄일 수 있습니다.",
  },
];

const copy: CurrencyExchangeCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "일본 환전 어디서" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle: (
    <>
      12월 9일 기준 공항·시내 환전소 환율, 은행이 직접 공개한 ATM 출금 한도와 수수료, 그리고 도착 전에 결제해 두면 필요한 엔화 현금을 줄일 수 있는 항목을
      정리했습니다.
    </>
  ),
  badges: [`${CHECKED} 확인`, "방법별 비교", "수수료 비교 도구"],
  answer: (
    <>
      <strong>
        일본에서 가장 저렴한 환전 방법은 환전소가 아니라, Wise처럼 시장 중간 환율(매매기준율)로 환전하는 카드로 세븐일레븐(세븐은행)이나
        일본 우체국은행(유초은행) ATM에서 출금하는 것입니다. 2026년 12월 9일 기준, 현금 $1을 환전하면 나리타 공항 GPA 환전소에서 {R.usd.airport}, 도쿄의 월드 커런시 숍(World
        Currency Shop)에서 {R.usd.city}로, 시장 중간 환율 {R.usd.mid}보다 각각 {R.usd.airportGap}, {R.usd.cityGap} 낮았습니다. ATM으로 출금할 때
        드는 비용은 카드 자체 수수료와 우체국은행 출금 1회 최대 ¥220입니다.
      </strong>{" "}
      시내 환전소는 공항보다 달러 기준 약 0.3%($1,000에 약 ¥490), 파운드 기준 0.1% 유리할 뿐이며, 파운드는 두 곳 모두 시장 중간 환율보다 6.4%
      낮았습니다. ATM에서는 거래 통화를 엔화로 선택하세요. 자국 통화 결제(DCC)를 선택하면 카드사 환율이 아니라 ATM 운영사의 환율로
      환전됩니다. Wise 카드는 시장 중간 환율({DAY} $1당 {R.usd.mid})으로 환전되며, 아래의 세븐일레븐·우체국은행 ATM에서 출금할 수 있습니다.
    </>
  ),
  answerCta: "Wise 카드 신청하기 →",
  options: {
    label: "방법별 비교",
    h2: "일본에서는 ATM과 환전소 중 어느 쪽이 나을까?",
    intro: (
      <>
        시장 중간 환율로 환전하는 카드를 쓴다면 ATM이 낫습니다. 2026년 {DAY} 환전소의 환전 비용은 환율에 {GAP_RANGE} 반영되어 있었고, ATM 출금 비용은
        카드 발급사가 공개한 수수료와 ATM 자체 수수료입니다. ATM은 한도와 수수료를 공개하고, 환전소는 환전 비용이 환율에 반영되어 있으며 GPA와 World Currency
        Shop은 매일 환율을 게시합니다.
      </>
    ),
    arrivalLead: "현금과 카드를 준비했다면 다음은 모바일 데이터입니다.",
    headers: ["엔화 마련 방법", "비용(수수료와 환율)", "이용 시간", "추천 대상"],
    rows: [
      {
        option: "추천",
        conclusion: true,
        cost: `ATM + 시장 중간 환율 카드: 카드 자체 수수료와 ATM 수수료(해당하는 경우 우체국은행 ¥220). 모든 환전소: 환율에 ${GAP_RANGE} 반영(${DAY}).`,
        hours: "세븐일레븐 ATM은 Visa·Mastercard를 24시간 이용 가능",
        bestFor: "모든 여행자. 대부분은 ATM에서 출금하고, 환전소에서는 소액의 예비 현금만 환전",
      },
      {
        option: "세븐일레븐·우체국은행 ATM에서 Wise 또는 Revolut 카드",
        cost: `시장 중간 환율 적용(${DAY} Wise 기준 $1당 ${R.usd.mid}), 카드 수수료 별도. Wise 영국: 월 250 GBP까지 무료, 이후 2.69%. Revolut 영국 Standard: 월 £200 또는 5회까지, 이후 2%(Revolut 공개 수치, ${REV}).`,
        hours: "아래 ATM과 같음",
        bestFor: "출국 전에 카드를 발급받을 수 있는 여행자. 환전 금액에 관계없이 비용이 가장 낮음",
      },
      {
        option: "세븐은행 ATM(세븐일레븐), 모든 해외 발급 카드",
        cost: "카드에 따라 출금할 때마다 수수료가 부과되며, 세븐은행은 일률적인 수수료 금액을 공개하지 않습니다. 카드는 카드사 자체 환율로 환전되므로 자국 통화(DCC)가 아니라 엔화를 선택하세요. 출금 1회 한도 ¥100,000(마그네틱 카드 거래는 ¥30,000).",
        hours: "Visa·Mastercard 00:00~24:00. 나리타·하네다·간사이 공항을 포함해 28,000대 이상",
        bestFor: "늦게 도착하는 여행자, 우체국 영업시간 외에 출금하는 여행자",
      },
      {
        option: "우체국은행 ATM",
        cost: "해외 발급 카드는 1회 ¥220(세금 포함)이 부과될 수 있습니다. 거래 1회 한도 ¥50,000.",
        hours: "우체국 ATM: 월~토 7:00~23:00, 일요일·공휴일 7:00~21:00(기기마다 다름)",
        bestFor: "세븐일레븐보다 우체국이 가까운 지역",
      },
      {
        option: "시내 환전소(도쿄 월드 커런시 숍)",
        cost: `$1당 ${R.usd.city}, 시장 중간 환율보다 ${R.usd.cityGap} 낮음(${DAY} 11:00). 별도 수수료는 없으며 환전 비용은 환율에 반영되어 있습니다. 주말·공휴일에는 고시 환율이 업데이트되지 않습니다.`,
        hours: "매장마다 다름",
        bestFor: "이미 가지고 있는 자국 통화 지폐를 환전할 때",
      },
      {
        option: "공항 환전소(나리타 GPA, 하네다 제3터미널)",
        cost: `GPA에서 $1당 ${R.usd.airport}, 시장 중간 환율보다 ${R.usd.airportGap} 낮음(${DAY} 10:59). GPA는 수수료를 받지 않는다고 밝히며, 나리타·하네다의 다른 운영사는 환율을 창구에서만 게시합니다.`,
        hours: "나리타공항 제1터미널 1층 GPA 환전소 07:00~22:00, 하네다 제3터미널 2층 도착 로비(일본공항빌딩) 24시간",
        bestFor: "ATM에서 카드를 쓸 수 없을 때를 대비한 도착 시 예비 현금 ¥10,000~¥20,000",
      },
    ],
    note: (
      <>
        마지막 확인: {CHECKED}. 같은 날 다른 통화의 환전소 환율({DAY} 11:00경)은 유로가 GPA 나리타 {R.eur.airport}, World Currency Shop{" "}
        {R.eur.city}, 시장 중간 환율 {R.eur.mid}(각각 {R.eur.airportGap}, {R.eur.cityGap} 낮음)였고, 파운드는 {R.gbp.airport}과 {R.gbp.city}, 시장 중간
        환율 {R.gbp.mid}(각각 {R.gbp.airportGap}, {R.gbp.cityGap} 낮음)였습니다. 두 곳 모두 고시 환율은 참고용이며 창구에서 확인하라고
        안내합니다. 출처:{" "}
        <a href={GPA_RATE_URL} {...X}>GPA 오늘의 환율</a>,{" "}
        <a href={WCS_RATE_URL} {...X}>World Currency Shop 환율</a>,{" "}
        <a href={WISE_MID_URL} {...X}>Wise 시장 중간 환율</a>,{" "}
        <a href={NARITA_EXCHANGE_URL} {...X}>나리타 공항 환전</a>,{" "}
        <a href={HANEDA_EXCHANGE_URL} {...X}>하네다 공항 환전</a>,{" "}
        <a href={SEVEN_BANK_URL} {...X}>세븐은행</a>,{" "}
        <a href={JAPAN_POST_URL} {...X}>우체국은행</a>,{" "}
        <a href={WISE_URL} target="_blank" rel={WISE_REL}>Wise 카드</a>. Revolut 수치는{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>일본에서 Revolut 카드{EN}</Link> 가이드({REV} 확인)의
        수치입니다. 해외 발급 카드를 사용할 수 있는 ATM과 위치는{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>일본 ATM 가이드{EN}</Link>에, 어떤 카드를 가져갈지는{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={L}>일본 여행 카드 추천</Link>에 있습니다.
      </>
    ),
  },
  bookingLead: "환전 계획을 세웠다면, 도착 전에 모바일 데이터도 준비하세요.",
  fee: {
    label: "수수료 비교",
    h2: "엔화 마련 방법별로 실제 비용은 얼마일까?",
    intro: (
      <>
        환전소의 비용은 환전 금액의 2.7~6.4%였습니다. 2026년 12월 9일 GPA와 World Currency Shop의 달러, 유로, 파운드 환율에서 나온 범위이며,
        ATM에서는 카드 발급사가 공개한 자체 수수료가 비용입니다. 아래 도구는 그날의 환율이 아니라 일반적인 공개 수수료(2026년 9월)를 기준으로
        계산합니다. 환전할 금액을 USD, EUR, GBP로 입력하면 방법별로 받는 엔화와, 수수료와 환율 차이로 줄어드는 금액을 볼 수 있습니다.
      </>
    ),
  },
  best: {
    label: "추천 순위",
    h2: "일본에서 환전하기 가장 좋은 곳은?",
    intro: (
      <>
        해외 결제 수수료가 없는 카드로 세븐일레븐이나 우체국은행 ATM에서 출금하는 방법입니다. 여행자가 이용할 수 있는 방법 중 시장 중간 환율에 가장
        가깝고, 2026년 12월 9일 가장 유리했던 환전소도 달러 기준 시장 중간 환율보다 {R.usd.cityGap} 낮았습니다. 그다음은 Wise나 Revolut 카드에
        미리 충전하는 방법이며, 환전소는 종류와 관계없이 마지막 선택지입니다.
      </>
    ),
    ways: [
      {
        title: "ATM 출금(가장 좋은 환율)",
        body: "일본 ATM에서 엔화를 출금하면 카드 발급사를 통해 환전되므로, 시장 중간 환율로 환전하는 카드라면 비용은 2.7~6.4%의 환율 차이가 아니라 카드 발급사가 공개한 수수료와 ATM 자체 수수료입니다. 해외 발급 카드를 쓸 수 있는 두 네트워크는 세븐은행(세븐일레븐 매장 안, 28,000대 이상, Visa·Mastercard 00:00~24:00, 출금 1회 ¥100,000)과 우체국은행(거래 1회 ¥50,000, 1회 ¥220이 부과될 수 있음)입니다.",
      },
      {
        title: "Wise / Revolut(선불 충전식 카드)",
        body: "출국 전에 Wise나 Revolut 계좌에서 엔화로 바꿔 두면 시장 중간 환율에 카드 자체 수수료를 더한 환율이 미리 정해지고, 같은 카드로 상점에서 결제하고 위의 ATM에서 출금할 수 있습니다. 무료 한도는 플랜과 계좌 개설 국가에 따라 다르므로, 자세한 수수료는 Wise와 Revolut 가이드에 정리했습니다.",
      },
      {
        title: "환전소(마지막 선택지)",
        body: `은행, 우체국, 공인 환전소(자국과 일본 모두)에서 현금을 환전할 수 있지만 환전 비용은 환율에 반영되어 있습니다. 2026년 12월 9일 나리타 GPA는 $1에 ${R.usd.airport}, 도쿄의 월드 커런시 숍(World Currency Shop)은 ${R.usd.city}을 지급해 시장 중간 환율 ${R.usd.mid}보다 ${R.usd.airportGap}, ${R.usd.cityGap} 낮았고, 파운드는 두 곳 모두 약 6.4% 낮았습니다. 공항과 시내의 차이는 0.1~0.4%였으므로 환전소는 어디에 있든 비용 구조가 같습니다. 소액의 예비 현금에만 이용하세요.`,
      },
    ],
  },
  airport: {
    label: "피해야 할 곳",
    h2: "일본 공항에서 환전할 수 있을까?",
    paras: [
      <>
        네. 나리타와 하네다에는 직원이 상주하는 환전소와 자동 환전기가 있고, 하네다 제3터미널 도착 로비의 환전소는 24시간 운영합니다. 환전 비용은
        환율에 반영되어 있으며, 2026년 12월 9일 나리타 GPA 매장의 환율은 $1당 {R.usd.airport}로 시장 중간 환율보다 {R.usd.airportGap} 낮았습니다.
      </>,
      <>
        나리타 공항 페이지에는 GPA, 지바은행, 게이요은행, Travelex가 나와 있습니다(제1터미널 북쪽 윙 1층의 GPA 환전소는 07:00~22:00, 제2터미널 본관의
        자동 환전기는 00:00~24:00). 하네다 공항 페이지에는 일본공항빌딩 외화 환전소, Travelex, Shinhan Bank Japan이 나와 있으며, 24시간
        환전소도 야간에 점검을 위해 잠시 닫는다고 안내합니다(두 곳 모두 {CHECKED} 확인). 세븐은행은 나리타, 하네다, 간사이, 신치토세, 주부,
        후쿠오카, 나하 공항의 ATM을 안내하며, 도착 후 처음 엔화 현금을 마련할 때는 이쪽이 더 저렴합니다. 호텔 프런트와 &lsquo;수수료 없음&rsquo; 환전소도
        환전 비용이 제시 환율에 반영되어 있다는 점은 같습니다.
      </>,
    ],
    headers: ["장소", "피해야 하는 이유"],
    rows: [
      ["공항 환전소", "나리타 GPA의 환율은 시장 중간 환율보다 달러 기준 3.0%, 파운드 기준 6.4% 낮음(2026년 12월 9일). 환전 마진이 환율에 반영되어 있음"],
      ["호텔 프런트", "호텔이 자체 환율을 정하므로, 현금을 내기 전에 환율을 묻고 시장 중간 환율과 비교하세요"],
      ["'수수료 없음' 환전소", "수수료 항목이 없다고 비용이 없는 것은 아닙니다. 환전 마진이 환율에 반영되어 있습니다"],
      ["백화점 환전 창구", "환전소와 같은 방식으로, 환전 비용이 고시 환율에 반영되어 있습니다"],
      ["일본 내 외국계 은행 ATM", "국제 네트워크 수수료가 크게 다르므로 세븐일레븐이나 우체국은행을 이용하세요"],
    ],
    note: (
      <>
        2026년 12월 9일 공항과 시내 환전소의 차이는 0.1~0.4%였습니다. 실제 차이는 환전소와, 시장 중간 환율 카드로 이용하는 ATM 사이에
        있습니다.
      </>
    ),
  },
  cheaper: {
    label: "환전소보다 저렴하게",
    h2: "환전소보다 적은 비용으로 엔화를 마련하려면?",
    paras: [
      <>
        환전 비용을 명확하게 확인할 수 있는 방법을 이용하면 됩니다. 적용 환율을 공개하고 수수료를 따로 표시하는 카드를 사용하고, 현금 출금은 카드의 ATM 무료 출금 한도 안에서
        하세요.
      </>,
      <>
        환전소의 환전 비용은 환율에 반영되어 있어서 얼마를 냈는지 알 수 없습니다. Wise는 요금 페이지에서 &ldquo;{WISE_VERIFIED.rateClaim}&rdquo;(실시간
        시장 중간 환율과 미리 표시되는 소액 수수료)를 적용한다고 밝히며, 환율에 반영된 마진이 없습니다({WISE_CHK} 확인).
      </>,
      <>
        그래도 필요한 현금에는 카드의 ATM 무료 출금 한도가 중요하며, 한도는 계좌를 등록한 국가에 따라 다릅니다. Wise 영국 카드 페이지에 따르면 월{" "}
        {WISE_FREE_UK}까지 무료로 출금할 수 있고, 한도를 넘는 금액에는 {WISE_VERIFIED.overAtmFeeUk}가 붙습니다({WISE_CHK} 확인). 출국 전에
        앱에서 계좌를 개설한 국가에 적용되는 한도를 확인하고, 한도 안에서 큰 금액을 한 번에 출금하세요. 국가별 한도, 세븐은행·우체국은행 한도, Suica 충전
        방법 및 조건은{" "}
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>일본에서 Wise 카드{EN}</Link> 가이드에 표로 정리했습니다.
      </>,
    ],
    cta: "Wise 카드 신청하기 →",
    guideCta: "Wise 카드 가이드 보기(영어) →",
    guideHref: "/guides/money/wise-card-japan",
  },
  howMuch: {
    label: "계획",
    h2: "일본 여행에는 현금이 얼마나 필요할까?",
    para: (
      <>
        도착 시 약 ¥10,000~¥20,000, 이후 일반적인 여행의 경우 하루 ¥3,000~¥5,000(절약형 ¥2,000~¥3,000, 외식이 많으면 ¥5,000~¥8,000)이며,
        한 번에 환전하지 말고 ATM에서 보충하세요. 하루 단위 표, 3일·7일·14일 합계, 아직 현금이 필요한 곳은{" "}
        <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={L}>일본 여행 엔화 환전 얼마</Link> 가이드에, 항목별로 계산한 도쿄 여행
        비용은 <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>도쿄 여행 경비{EN}</Link> 가이드에 있습니다.
      </>
    ),
  },
  cards: {
    label: "추천 카드",
    h2: "일본에서 엔화를 출금할 때 가장 유리한 카드는?",
    para: (
      <>
        시장 중간 환율로 환전하고 수수료를 따로 표시하는 카드입니다. Wise 영국 카드는 월 {WISE_FREE_UK}까지 무료로 출금하고 그 이상은{" "}
        {WISE_VERIFIED.overAtmFeeUk}를 부과하며({WISE_CHK} 확인), 일본 ATM 자체 수수료는 별도입니다. 우체국은행은 1회 ¥220(세금 포함)이 부과될
        수 있고, 세븐은행은 일률적인 수수료 금액을 공개하지 않습니다(두 곳 모두 {CHECKED} 확인). 카드별 수수료와 월 한도는{" "}
        <Link href="/ko/guides/money/best-travel-card-japan" style={L}>일본 여행 카드 추천</Link>에서 비교했고, 카드별 자세한 내용은{" "}
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>일본에서 Wise 카드{EN}</Link>와{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>일본에서 Revolut 카드{EN}</Link>에 있습니다.
      </>
    ),
  },
  before: {
    label: "전략",
    h2: "일본에 가기 전에 환전해야 할까?",
    paras: [
      <>
        소액의 예비 현금 ¥10,000~¥20,000만 환전하세요. 도착 후 첫 1시간 동안 ATM을 찾지 않아도 되도록 하기 위해서입니다. 출국 전에
        대부분을 환전하면 전액에 환전소 마진(2026년 12월 9일 일본에서 2.7~6.4%. 자국 환전소의 환율은 시장 중간 환율과 비교해 확인하세요)이
        붙지만, 나리타·하네다·간사이 공항의 세븐일레븐 ATM에서는 도착하자마자 엔화를 출금할 수 있습니다. 여행 기간별 예비 현금 금액은{" "}
        <Link href="/ko/guides/money/how-much-yen-to-bring-japan" style={L}>일본 여행 엔화 환전 얼마</Link> 가이드에 있습니다.
      </>,
      <>
        이 예비 현금은 ATM에 가기 전의 첫 결제에 쓰며, 공항 열차, 지하철 패스, eSIM을{" "}
        <a href="#pay-before-you-land" style={L}>도착 전에 결제</a>해 두면 더 적게 필요합니다. 나머지는 Visa·Mastercard를 00:00~24:00 사용할 수 있는
        28,000대 이상의 세븐일레븐(세븐은행) ATM이나 우체국은행 ATM에서 출금하세요.
      </>,
      <>
        적은 횟수로 큰 금액을 출금하세요. 우체국은행 수수료는 1회 기준(해당하는 경우 ¥220)이므로, ¥50,000을 한 번 출금해도 ¥10,000을 한 번
        출금할 때와 ATM 수수료가 같습니다.
      </>,
    ],
  },
  banks: {
    label: "은행",
    h2: "일본 은행에서 환전할 수 있을까?",
    paras: [
      <>
        일부 은행에서는 가능하지만, 많은 나라와 달리 은행 창구에서 환전하기가 쉽지는 않습니다. 가장 찾기 쉬운 곳은 공항입니다. 나리타 공항
        페이지에는 GPA, Travelex와 함께 지바은행과 게이요은행 환전소가, 하네다 공항 페이지에는 Shinhan Bank Japan이 나와 있습니다({CHECKED}{" "}
        확인). 시내에서는 모든 지점이 외화 현금을 취급하지는 않으므로, 방문 전에 은행의 지점 목록을 확인하세요.
      </>,
      <>
        환전소 대신 ATM을 이용한다면 대표적인 은행은 세븐일레븐 안의 세븐은행과 우체국에 있는 우체국은행입니다. 위 표에서 해외 발급 카드용으로 정리한 두
        네트워크입니다.
      </>,
    ],
  },
  prepay: {
    label: "환전 금액 줄이기",
    h2: "카드로 결제하면 환전하지 않아도 될까?",
    paras: [
      <>
        생각보다 많은 현금을 준비할 필요는 없습니다. 편의점, 체인 레스토랑, 백화점, 호텔, 대부분의 교통 승차권은 카드로 결제할 수 있고, 공항 열차, 패스, 투어,
        eSIM은 <a href="#pay-before-you-land" style={L}>도착 전에 결제</a>할 수 있습니다. 환전한 엔화는 작은 식당, 사찰 입장료, 시장의 노점,
        코인 로커, IC 카드 충전에만 쓰면 됩니다. 장소별 카드 사용 여부는{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>일본 현금 vs 카드{EN}</Link> 가이드에, IC 카드 충전 방법은{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={L}>일본 교통카드</Link> 가이드에 있습니다.
      </>,
      <>
        쇼핑을 많이 할 계획이라면, 2026년 11월 1일부터 상점은 소비세 10%를 포함한 전액을 받고 출국 시 세관 확인을 거친 뒤에만 환급하므로
        세금은 엔화나 카드로 먼저 내야 합니다. 환급 방법, 매장별 최소 구매 금액 ¥5,000 기준, 공항에서 환급받는 곳은{" "}
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>일본 면세 쇼핑{EN}</Link> 가이드에 있습니다.
      </>,
    ],
  },
  notAdvice: (
    <>
      <strong>본 가이드는 금융 자문을 제공하지 않습니다.</strong> 본 가이드는 일반적인 정보 제공을 목적으로 합니다. 카드 수수료와 무료 ATM·환전 한도는 2026년 기준이며 바뀔 수 있고,
      계좌를 등록한 국가에 따라 다릅니다(Wise는 2026년 5월 1일에 ATM 수수료 체계를 바꿨습니다). 이용하기 전에 공식{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>와{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a> 수수료 페이지에서
      최신 내용을 확인하세요.
    </>
  ),
  faqHeading: "자주 묻는 질문",
  faq,
  related: [
    { href: "/ko/guides/money/how-much-yen-to-bring-japan", title: "일본 여행 엔화 환전 얼마? 현금 하루 ¥3,000~¥5,000" },
    { href: "/guides/money/cash-vs-card-japan", title: `일본 현금 vs 카드 2026: 카드를 쓸 수 있는 곳과 현금이 필요한 곳${EN}` },
    { href: "/ko/guides/money/best-travel-card-japan", title: "일본 여행 카드 추천 2026: 호주·영국·미국별 정리" },
    { href: "/guides/money/atms-in-japan", title: `일본 ATM: 해외 발급 카드와 수수료 2026${EN}` },
    { href: "/guides/money/tokyo-trip-cost", title: `도쿄 여행 경비 2026: 하루, 5일, 7일 합계${EN}` },
    { href: "/guides/money", title: `일본 화폐·결제 가이드 전체${EN}` },
  ],
  banner: {
    title: "일본 여행 예산을 세우고 있나요?",
    desc: "숙박, 식비, 교통, 관광까지 예산 수준별로 일본 여행 비용을 정리했습니다.",
    cta: "일본 여행 경비 가이드 보기 →",
    href: "/ko/guides/money/japan-travel-budget",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoCurrencyExchangeJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <CurrencyExchangeIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      prep={
        <KlookTripPrep
          label="도착 전 결제"
          heading="환전하기 전에 결제할 수 있는 것은?"
          intro="아래 항목은 모두 출국 전에 Klook에서 자국 통화로 예약할 수 있으므로, 2.7~6.4%의 환전소 마진이 붙는 환전한 현금을 쓸 필요가 없습니다. 공항 노선은 도착하는 공항에 맞춰 고르세요."
          headingLevel={3}
          items={prepItems(LOCALE, [
            {
              label: "Klook 일본 eSIM",
              ctaLabel: "Klook eSIM 옵션 보기 →",
              why: "가까운 세븐일레븐 ATM 찾기, 고시 환율 확인, Wise나 Revolut 앱 열기에는 모두 공항에 도착하자마자 모바일 데이터가 필요합니다.",
            },
            {
              label: "나리타 익스프레스(N'EX) 왕복 승차권",
              ctaLabel: "N'EX 왕복 보기 →",
              why: "나리타 도착이라면 여행의 첫 운임을 도착 로비 환전소에서 바꾼 엔화가 아니라 자국 통화로 결제할 수 있습니다.",
            },
            {
              label: "게이세이 스카이라이너 승차권",
              ctaLabel: "스카이라이너 승차권 보기 →",
              why: "나리타의 다른 노선으로, 닛포리와 우에노까지 지정석으로 갑니다. 이것도 출국 전에 카드로 결제할 수 있습니다.",
            },
            {
              label: "JR 특급 하루카 승차권",
              ctaLabel: "하루카 승차권 보기 →",
              why: "간사이 공항 도착이라면 교토, 신오사카, 덴노지로 가는 JR 하루카를 환전소에 들른 뒤 JR 창구에서 사지 않고 미리 살 수 있습니다.",
            },
            {
              label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
              ctaLabel: "서브웨이 티켓 보기 →",
              why: "도쿄 메트로와 도에이 지하철을 24, 48, 72시간 동안 무제한으로 탈 수 있고 카드로 한 번 결제하므로, 현금으로 해야 하는 IC 카드 충전이 줄어듭니다.",
            },
            {
              label: "도쿄 출발 후지산·하코네 1일 투어",
              ctaLabel: "1일 투어 보기 →",
              why: "1일 투어는 도쿄 여행에서 한 번에 큰돈이 드는 항목 중 하나입니다. 미리 예약하면 카드로 결제되므로 환전한 현금을 쓸 필요가 없습니다.",
            },
          ])}
        />
      }
    />
  );
}
