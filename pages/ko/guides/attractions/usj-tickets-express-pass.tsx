import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookDeals from "../../../../components/KlookDeals";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygUsj, gygUsjExpressPass } from "../../../../lib/gyg-links";
import {
  jrHarukaUrl,
  jrKansaiMiniPass,
  klookEsim,
  nankaiRapitUrl,
  parkFrontHotelUsjKlook,
  usjExpressSameDayPrep,
  usjSameDayPrep,
  usjStayAreas,
  usjTripPrep,
  usjHighRateTopPrep,
  osakaSightsHighRatePrep,
  usjAfterParkPrep,
  type KlookSameDayCard,
  type KlookStayArea,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import { koUsjExpressPass, koUsjStudioPass } from "../../../../lib/klook-links-ko";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/usj-tickets-express-pass) section by
// section as of 2026-11-01: same sections, tables, FAQ and Klook/GetYourGuide CTAs in
// the same places. Every fact and figure is the English page's; nothing is added.

const ROUTE = "/ko/guides/attractions/usj-tickets-express-pass";
// 2026-11-14: the exact query leads the title, H1 and meta, in the same order (mirrors English).
// 2026-11-27 (task-jtk-20261127-R11): "가격·종류" ahead of the year, as Korean searches phrase it.
// 2026-12-05 (task-jtk-20261205-R04): "유니버셜" spelling as most of the landing queries use it,
// and "유니버셜 익스프레스 패스" + "가격" in the H1 and meta.
const TITLE = "유니버셜 스튜디오 재팬 익스프레스 패스 2026 가격·종류";
const H1 = "유니버셜 익스프레스 패스 가격·종류 2026: 유니버셜 스튜디오 재팬 4와 7 차이";
const DESC =
  "유니버셜 익스프레스 패스 가격: 공식 최저가 4 ¥6,800~·7 ¥14,100~, 날짜별 가격대, 4와 7 차이, 입장권 별도, 매진 시기.";

const LOCALE = "ko" as const;
const GYG_SLUG = "ko-usj-tickets-express-pass";
const CHECKED = dateLabel("2026-10-26", LOCALE);
const CHECKED_USJ = dateLabel("2026-10-27", LOCALE);
const CHECKED_R11 = dateLabel("2026-11-27", LOCALE);
const CHECKED_R04 = dateLabel("2026-12-05", LOCALE);
const USJ_EXPRESS_URL = "https://www.usj.co.jp/web/en/us/tickets/express-pass";
const USJ_EP_LINEUP_URL = "https://www.usj.co.jp/web/ja/jp/tickets/lineup/expresspass";
const USJ_EP_STORE_URL = "https://store.usj.co.jp/ja/jp/store/c/expresspass";

const ticketRows = [
  { ticket: "1일 스튜디오 패스", what: "하루 동안 파크에 입장할 수 있으며 어트랙션은 일반 대기 줄을 이용합니다", price: "어른 ¥8,400~¥11,900 / 어린이(4~11세) ¥5,500~¥7,400 / 시니어(65세 이상) ¥7,600~¥10,700, 날짜별" },
  { ticket: "1.5일 스튜디오 패스", what: "첫날 15:00부터, 둘째 날은 하루 종일 입장. 도착일에 맞춘 티켓", price: "어른 ¥13,600~¥18,200 / 어린이 ¥8,900~¥11,300, 날짜별" },
  { ticket: "2일 스튜디오 패스", what: "연속 2일 입장. 하루당으로 따지면 더 저렴한 경우가 많음", price: "어른 ¥16,000~¥21,400 / 어린이 ¥10,500~¥13,300, 날짜별" },
  { ticket: "익스프레스 패스(추가 상품)", what: "정해진 어트랙션에서 더 짧은 별도 줄을 이용. 파크 입장권이 아니므로 스튜디오 패스나 연간 패스가 함께 필요", price: "5종류, ¥6,800~(익스프레스 패스 4)부터 ¥27,600~(프리미엄)까지, 날짜·재고별" },
];

// 2026-12-05 (R04): type × rides × price band × Super Nintendo World area entry, answer row first.
// Type minimums: the official ticket line-up (unchanged since 30 Nov). Version ride lists and the
// "from" prices of the pick-up versions: usj.co.jp/web/ja/jp/tickets/lineup/expresspass, rendered
// on 5 Dec. Bands: the WEB Ticket Store calendar API (fetchCalendarDatesWithPriceAndInventory) for
// EXP0009 / EXP0076 / EXP0084 / EXP0049 / EXP0068, visit dates 5 Dec 2026 – 31 Jan 2027, read 5 Dec.
// Each of those five product pages lists a Super Nintendo World area entry ticket. Same figures as
// the English and Thai pages.
const variantRows = [
  {
    pass: "결론: 붐비는 날 첫 방문은 익스프레스 패스 7, 한가한 날·재방문은 익스프레스 패스 4",
    covers: "숫자는 우선 탑승할 수 있는 어트랙션 수입니다. 슈퍼 닌텐도 월드가 여행의 이유라면 에리어 입장 확약권이 포함된 버전을 고르세요.",
    snw: "포함이라고 적힌 버전을 고르세요",
    price: "공식 최저가 4 ¥6,800~ / 7 ¥14,100~ — 입장일·재고에 따라 변동",
    bestFor: "주말·공휴일에 가는 첫 방문객 대부분: 익스프레스 패스 7",
  },
  {
    pass: "익스프레스 패스 4 ～트로코＆쥬라기 공원～",
    covers: "동키콩의 크레이지 트로코, 요시 어드벤처, 미니언 하차메차 라이드, 죠스/쥬라기 공원 더 라이드(둘 중 하나)",
    snw: "포함",
    price: "¥18,800~¥26,800(판매 중인 12월 9~27일, 공식 소개가 ¥14,800~)",
    bestFor: "동키콩 컨트리를 원하는 가족. 일부는 키 107cm 이상",
  },
  {
    pass: "익스프레스 패스 4 ～미니언＆할리우드 드림 더 라이드～",
    covers: "동키콩의 크레이지 트로코, 해리 포터 앤드 더 포비든 저니, 미니언 하차메차 라이드, 할리우드 드림 더 라이드/죠스(둘 중 하나)",
    snw: "포함",
    price: "¥18,800~¥26,800(판매 중인 12월 6~30일, 공식 소개가 ¥16,800~)",
    bestFor: "해리 포터와 롤러코스터. 일부는 키 132cm 이상",
  },
  {
    pass: "익스프레스 패스 4 ～레이스＆시어터～",
    covers: "마리오 카트 ～쿠파의 도전장～, 요시 어드벤처, 해리 포터 앤드 더 포비든 저니, 미니언 하차메차 라이드/명탐정 코난 4-D(둘 중 하나)",
    snw: "포함",
    price: "¥12,800~¥26,800(12월 6일~2027년 1월 31일, 가장 싼 날은 1월 17일)",
    bestFor: "마리오 카트와 해리 포터를 한 장으로. 일부는 키 122cm 이상",
  },
  {
    pass: "익스프레스 패스 5 ～어드벤처 스페셜～",
    covers: "마리오 카트, 요시 어드벤처, 할리우드 드림 더 라이드, 더 플라잉 다이너소어, 미니언 하차메차 라이드",
    snw: "포함",
    price: "¥26,900~¥28,900(판매 중인 12월 5~26일, 공식 소개가 ¥18,900~)",
    bestFor: "롤러코스터 위주. 일부는 키 132cm 이상",
  },
  {
    pass: "익스프레스 패스 7 ～트로코＆셀렉션～",
    covers: "동키콩의 크레이지 트로코, 마리오 카트, 요시 어드벤처, 해리 포터 앤드 더 포비든 저니, 플라이트 오브 더 히포그리프, 더 플라잉 다이너소어/미니언(둘 중 하나), 죠스/쥬라기 공원(둘 중 하나)",
    snw: "포함",
    price: "¥21,800~(공식 소개가). 12월 5일 공식 스토어 캘린더에는 2027년 1월 31일까지 구매 가능한 날짜가 없었습니다",
    bestFor: "하루 일정, 첫 방문, 붐비는 날짜",
  },
  {
    pass: "익스프레스 패스 8",
    covers: "우선 탑승 어트랙션 8개. 목록은 버전과 날짜별로 정해집니다",
    snw: "포함이라고 적힌 버전만",
    price: "¥15,500~(공식 최저가)",
    bestFor: "하루에 인기 어트랙션을 최대한 많이",
  },
  {
    pass: "익스프레스 패스 프리미엄",
    covers: "익스프레스 패스 대상 어트랙션 전체(USJ 티켓 종류 페이지)",
    snw: "입장일의 상품 설명에서 확인",
    price: "¥27,600~(공식 최저가)",
    bestFor: "가장 붐비는 날, 어트랙션을 고르고 싶지 않을 때",
  },
];

const PRICING_RELEASE = "“Pricing for Studio Passes to Change”(스튜디오 패스 가격 변경 안내), 2026년 6월 30일, usj.co.jp";
const EXPRESS_PAGE = "유니버설 익스프레스 패스 페이지, usj.co.jp";
const PERIOD_RELEASE = "구매 기간 안내, 2025년 4월 21일, usj.co.jp";

const pricingRows = [
  {
    what: "익스프레스 패스 가격",
    usj: "유효한 익스프레스 패스의 종류와 가격은 날짜에 따라 다릅니다.",
    source: EXPRESS_PAGE,
  },
  // 30 Nov 2026 (R03): the official ticket line-up's "from" prices, same figures as the English and zh-tw pages.
  {
    what: "공식 최저가(~부터)",
    usj: "익스프레스 패스 4 ¥6,800~, 5 ¥12,200~, 7 ¥14,100~, 8 ¥15,500~, 프리미엄 ¥27,600~(세금 포함, 전 연령 공통). 재고 상황에 따라 가격이 바뀝니다.",
    source: "티켓 종류 페이지, usj.co.jp (2026년 12월 5일 확인)",
  },
  // 5 Dec 2026 (R04): the WEB Ticket Store calendar, same band as the variant table.
  {
    what: "날짜별 실제 가격(12월~1월)",
    usj: "에리어 입장 확약권이 포함된 익스프레스 패스 4는 ¥12,800~¥26,800, 익스프레스 패스 5 어드벤처 스페셜은 ¥26,900~¥28,900. 최고가 ¥26,800인 날은 12월 19·20일, 25~30일 등 주말과 연말에 많습니다.",
    source: "WEB 티켓 스토어 캘린더, store.usj.co.jp (2026년 12월 5일 확인)",
  },
  {
    what: "이 가격 책정 방식의 시작 시점",
    usj: "익스프레스 패스는 2018년부터 비슷한 수요 기반 가격 체계로 정해져 왔으며, 변경할 계획은 없습니다.",
    source: PRICING_RELEASE,
  },
  {
    what: "스튜디오 패스 가격(함께 필요한 입장권)",
    usj: "2026년 7월 1일 판매분부터, 2026년 9월 1일 이후 입장에 대해 날짜별 가격을 수요에 따라 다시 정합니다. 어린이·시니어 가격도 바뀌며, 연간 패스는 제외됩니다.",
    source: PRICING_RELEASE,
  },
  {
    what: "USJ의 조언",
    usj: "가격이 오를 수 있으니 가능한 한 일찍 구매하세요.",
    source: PRICING_RELEASE,
  },
];

const windowRows = [
  {
    q: "얼마나 미리 살 수 있나요?",
    a: "방문일 약 2개월 전부터, 공식 WEB 티켓 스토어와 로손 티켓(웹사이트, 로손 매장의 Loppi 단말기)에서 살 수 있습니다.",
    source: PERIOD_RELEASE,
  },
  {
    q: "판매 기간이 더 길었던 적이 있나요?",
    a: "있습니다. 오사카 엑스포 기간에는 2025년 10월 13일까지의 방문일에 대해 3개월로 늘었고, USJ는 그 뒤 약 2개월로 되돌린다고 밝혔습니다.",
    source: PERIOD_RELEASE,
  },
  {
    q: "하루에 몇 장 팔리나요?",
    a: "매일 한정 수량입니다. USJ 공식 페이지는 미리 매진되는 경우가 많다고 적고 있습니다.",
    source: EXPRESS_PAGE,
  },
  {
    q: "다른 날짜로 바꿀 수 있나요?",
    a: "안 됩니다. 미리 산 익스프레스 패스는 적힌 날짜에만 유효하고, 시간 지정 어트랙션에 늦게 도착하면 환불도 다른 시간으로의 변경도 되지 않습니다.",
    source: EXPRESS_PAGE,
  },
];

const needRows = [
  // First row is the answer (2026-11-14, mirrors English).
  {
    date: "짧은 답",
    verdict: "주말·공휴일·겨울 방학 날짜엔 구매, 한가한 평일엔 생략",
    why: "USJ는 하루 판매 수량을 한정하며 미리 매진되는 경우가 많다고 밝히고, 가격은 날짜별 수요에 따라 바뀝니다.",
  },
  {
    date: "일본 학교 방학이 아닌 한가한 평일",
    verdict: "대개 생략",
    why: "일반 대기 줄이 가장 짧고, 공식 앱을 통한 무료 정리권도 입장했을 때 아직 남아 있을 가능성이 가장 높습니다.",
  },
  {
    date: "토요일 또는 일요일",
    verdict: "구매",
    why: "날짜별 가격이 반영하는 것이 바로 주말 수요입니다. 익스프레스 패스가 필요한 전형적인 경우이며, 저렴한 버전부터 먼저 팔립니다.",
  },
  {
    date: "일본 공휴일 또는 연휴",
    verdict: "미리 구매",
    why: "방문객 수요 위에 일본 국내 수요가 겹치고, 하루 판매 수량은 정해져 있습니다. 이런 날에는 원하는 버전이 가장 먼저 매진됩니다.",
  },
  {
    date: "25주년 및 겨울 방학 날짜",
    verdict: "날짜가 열리는 즉시 구매",
    why: `2026년은 USJ 25주년이고, USJ 공식 뉴스룸은 2026년 9월 14일 전국 어린이를 이번 겨울 무료로 초대하는 Holiday Kids Free Pass 판매를 시작했습니다. 같은 날짜에 가족 방문객이 더 늘어난다는 뜻입니다. ${CHECKED_USJ} 확인.`,
  },
  {
    date: "슈퍼 닌텐도 월드가 가는 이유인 경우",
    verdict: "입장 확약권이 포함된 버전 구매",
    why: "도착 전에 슈퍼 닌텐도 월드 입장 시간을 확보하는 유일한 방법입니다. 무료 방법도 있지만, 당일 파크 안에서 선착순입니다.",
  },
];

const buyRows = [
  {
    where: "USJ WEB 티켓 스토어(공식)",
    what: "방문 날짜에 판매 중인 모든 버전과 해당 날짜의 가격",
    opens: "방문일 약 2개월 전",
    change: "적힌 날짜에만 유효(USJ)",
    note: "인기 날짜의 판매 개시일에는 대기열 시스템을 각오하세요.",
  },
  {
    where: "로손 티켓 — 웹사이트와 Loppi 단말기",
    what: "USJ가 명시한 또 하나의 공식 판매처",
    opens: "방문일 약 2개월 전",
    change: "적힌 날짜에만 유효(USJ)",
    note: "USJ의 2025년 4월 21일 구매 기간 안내에서 WEB 티켓 스토어와 함께 언급됩니다.",
  },
  {
    where: "클룩",
    what: "익스프레스 패스 단독 상품. 영어 결제 화면, 해외 카드 결제, 전자 티켓",
    opens: "상품 페이지에 표시된 날짜",
    change: "상품 페이지의 취소 규정 참고",
    note: "USJ 공식 시간 지정 입장 페이지는 일부 여행사를 통해서도 슈퍼 닌텐도 월드 입장을 미리 확보할 수 있다고 밝힙니다.",
  },
  {
    where: "GetYourGuide",
    what: "익스프레스 패스 단독 판매, 다른 구매처",
    opens: "상품 페이지에 표시된 날짜",
    change: "상품 페이지의 취소 규정 참고",
    note: "첫 번째 판매처에서 날짜가 매진됐을 때 볼 만합니다. 판매 수량은 날짜별이자 판매처별로 배정됩니다.",
  },
  {
    where: "당일 파크에서",
    what: "현장 판매 없음 — USJ는 현재 입장 게이트에서 당일권을 판매하지 않습니다",
    opens: "—",
    change: "—",
    note: "방문 전에 온라인으로 구매하세요.",
  },
];

const steps = [
  {
    title: "먼저 방문 날짜를 정하고 스튜디오 패스를 구매합니다",
    desc: "이 페이지의 모든 내용은 날짜에 달려 있습니다. USJ는 이제 당일 게이트에서 티켓을 팔지 않으므로 스튜디오 패스는 온라인으로 사야 하며, 이것이 익스프레스 패스에 포함되지 않는 입장권입니다.",
  },
  {
    title: "그 날짜에 익스프레스 패스가 필요한지 정합니다",
    desc: "위의 살까 말까 표를 참고하세요. 한가한 평일에는 필요 없는 경우가 많고, 주말이나 일본 공휴일, 기념일 날짜에는 필요합니다.",
  },
  {
    title: "그 버전에 슈퍼 닌텐도 월드가 포함되는지 확인합니다",
    desc: "슈퍼 닌텐도 월드 입장 확약권은 모든 익스프레스 패스에 포함되는 것이 아니므로 별도로 확인해야 합니다. 슈퍼 닌텐도 월드가 방문 목적이라면 입장 확약권이 포함된다고 명시된 버전을 사세요.",
  },
  {
    title: "출발 전에 USJ 공식 앱을 설치합니다",
    desc: `USJ 공식 시간 지정 입장 페이지에 따르면 2026년 1월 5일부터 정리권(Area Timed Entry Ticket)과 스탠바이 입장권(Standby Entry Ticket)을 받으려면 공식 앱이 필요하며, 먼저 앱에 입장권을 등록해야 합니다. ${CHECKED_USJ} 확인.`,
  },
  {
    title: "개장 전에 도착합니다",
    desc: "붐비는 날에는 공지된 시간보다 일찍 문을 열 수 있습니다. 입장 확약권이 포함된 버전을 사지 않았다면, 일찍 도착하는 것이 무료 정리권을 현실적으로 받는 방법입니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "USJ 익스프레스 패스는 패스트 패스와 같은 건가요?",
    a: `사실상 같습니다. 유니버설 스튜디오 재팬의 유료 대기 단축 티켓의 이름은 유니버설 익스프레스 패스이고, “USJ 패스트 패스”는 많은 방문객이 이를 검색할 때 쓰는 이름입니다. USJ 공식 티켓 페이지에는 패스트 패스라는 별도 상품이 없습니다. 주로 익스프레스 패스 4와 익스프레스 패스 7로 팔리며, 하나의 날짜에 묶여 있고, 같은 날짜의 스튜디오 패스가 필요합니다. usj.co.jp에서 ${CHECKED_USJ} 확인.`,
  },
  {
    q: "USJ 티켓은 꼭 미리 사야 하나요?",
    a: "그렇습니다. 유니버설 스튜디오 재팬은 게이트에서 당일권 판매를 중단했으므로 가기 전에 온라인으로 사야 합니다. 클룩 같은 판매처를 통해 예약하면 영어 결제 화면을 쓸 수 있고, 해외 카드를 받으며, 입장할 때 스캔하는 전자 티켓을 보내 줍니다.",
  },
  {
    q: "익스프레스 패스는 꼭 필요한가요?",
    a: `붐비는 날이라면 그렇습니다. 2026년은 USJ 25주년이고(파크 공식 뉴스룸에 2026년 9월 14일과 28일 기념 보도자료가 올라왔습니다, ${CHECKED_USJ} 확인), 주말이나 공휴일에는 익스프레스 패스로 일반 대기줄 대신 우선 탑승 전용 대기줄을 이용할 수 있어 몇 시간씩 걸리는 대기 시간을 줄여 주며, 입장 확약권이 포함된 버전이라면 슈퍼 닌텐도 월드 입장도 해결됩니다. 한가한 비수기 평일에는 훨씬 덜 필요합니다. 일반 대기 줄이 가장 짧고, 앱을 통한 무료 정리권도 남아 있을 가능성이 가장 높기 때문입니다.`,
  },
  {
    q: "익스프레스 패스 4와 7의 차이는?",
    a: "숫자는 우선 탑승 혜택을 이용할 수 있는 어트랙션 수, 즉 4개 또는 7개를 뜻하고, USJ 공식 최저가는 익스프레스 패스 4가 ¥6,800~, 7이 ¥14,100~입니다(2026년 12월 5일 확인). USJ는 익스프레스 패스 4를 꼭 타야 할 어트랙션을 위한 패스로 설명하고, 익스프레스 패스 7은 둘 중 범위가 넓은 패스입니다. 실제 어트랙션 목록은 버전과 날짜별로 정해지고, 슈퍼 닌텐도 월드 입장 확약권은 포함된다고 명시된 버전에만 제공되므로 사기 전에 본인 날짜의 포함 내용을 확인하세요.",
  },
  {
    q: "익스프레스 패스는 어디서 사는 게 가장 싼가요?",
    a: `가격은 판매처가 아니라 USJ가 입장일과 종류별로 정하므로, 기준이 되는 가격은 USJ 공식 WEB 티켓 스토어에서 그 날짜를 골랐을 때의 금액입니다. USJ가 공식 판매처로 밝힌 곳은 WEB 티켓 스토어와 로손 티켓이고, 클룩·GetYourGuide 같은 판매처는 같은 날짜 지정 상품을 한국어·영어 결제 화면과 해외 카드로 팝니다. 판매처에서는 같은 날짜를 넣어 공식 가격과 비교하고, 판매 수량은 판매처별로 배정되므로 한 곳에서 매진된 날짜도 다른 곳에 남아 있을 수 있습니다. ${CHECKED_R11} 확인.`,
  },
  {
    q: "USJ 익스프레스 패스는 언제 매진되나요?",
    a: `그날 판매 수량이 다 팔리면 매진되며, 주말·일본 공휴일·연말 날짜가 먼저 팔립니다. USJ 공식 페이지는 하루 수량이 한정되어 미리 매진되는 경우가 많다고 밝히고, 판매는 방문일 약 2개월 전에 시작됩니다. ${CHECKED_R04} 공식 WEB 티켓 스토어 캘린더에서 익스프레스 패스 7 ～트로코＆셀렉션～은 2027년 1월 31일까지 구매 가능한 날짜가 없었고, 익스프레스 패스 4 ～트로코＆쥬라기 공원～은 12월 중 9일만 남아 있었습니다.`,
  },
  {
    q: "익스프레스 패스는 당일 구매가 되나요?",
    a: `파크 입장 게이트에서는 살 수 없습니다. USJ는 현재 게이트에서 당일권을 팔지 않으므로 익스프레스 패스도 온라인으로 사야 하고, 하루 판매 수량이 한정되어 주말·일본 공휴일·겨울 방학 날짜에는 미리 매진되는 경우가 많습니다. 당일 구매를 전제로 하지 말고, 방문일 약 2개월 전 판매가 시작되면 바로 예약하세요. ${CHECKED_R11} 확인.`,
  },
  {
    q: "익스프레스 패스는 입장권과 같이 사야 하나요?",
    a: `그렇습니다. 익스프레스 패스만으로는 입장할 수 없습니다. USJ 공식 익스프레스 패스 페이지는 파크 입장에 스튜디오 패스(또는 연간 패스)가 필요하며, 익스프레스 패스와 별도로 테마파크 입장권이 필요하다고 밝힙니다. 익스프레스 패스는 입장한 뒤 어트랙션 대기 시간을 줄여 줄 뿐입니다. ${CHECKED_USJ} 확인.`,
  },
  {
    q: "유니버설 스튜디오 재팬 익스프레스 패스는 얼마나 미리 살 수 있나요?",
    a: `방문일 약 2개월 전입니다. USJ의 2025년 4월 21일 구매 기간 안내에 따르면 스튜디오 패스, 익스프레스 등의 티켓은 공식 WEB 티켓 스토어와 로손 티켓에서 약 2개월 전에 판매가 시작되고, 오사카 엑스포 기간에는 2025년 10월 13일까지의 방문일에 대해 3개월로 늘었다가 그 뒤 약 2개월로 돌아간다고 했습니다. ${CHECKED_USJ} 확인.`,
  },
  {
    q: "USJ 익스프레스 패스의 날짜를 바꾸거나 환불받을 수 있나요?",
    a: `날짜는 변경할 수 없다고 보세요. USJ 공식 익스프레스 패스 페이지는 미리 산 패스는 적힌 날짜에만 유효하고, 시간 지정 어트랙션에 늦게 도착하면 환불도 다른 시간대로의 변경도 없다고 밝힙니다. ${CHECKED_USJ} 확인.`,
  },
  {
    q: "슈퍼 닌텐도 월드는 어떻게 들어가나요?",
    a: `USJ가 직접 밝힌 방법은 두 가지입니다. 입장 확약권이 포함된 익스프레스 패스 버전으로 미리 확보하거나, 파크에 입장한 뒤 USJ 공식 앱으로 받는 것입니다. USJ 시간 지정 입장 페이지에 따르면 2026년 1월 5일부터 정리권과 스탠바이 입장권을 받으려면 공식 앱이 필요하고, 먼저 앱에 입장권을 등록해야 합니다. ${CHECKED_USJ} 확인. 한가한 날에는 그냥 들어갈 수도 있지만, 그것을 전제로 여행을 짜서는 안 됩니다.`,
  },
  {
    q: "익스프레스 패스 가격은 얼마인가요?",
    a: `USJ 공식 티켓 종류 페이지의 최저가는 익스프레스 패스 4 ¥6,800~, 5 ¥12,200~, 7 ¥14,100~, 8 ¥15,500~, 프리미엄 ¥27,600~(세금 포함, 전 연령 공통)이고, 2026년 12월 5일 공식 WEB 티켓 스토어 캘린더에서 에리어 입장 확약권이 포함된 익스프레스 패스 4는 2027년 1월 31일까지 날짜별 ¥12,800~¥26,800이었습니다. 공식 익스프레스 패스 페이지는 유효한 익스프레스 패스의 종류와 가격이 날짜에 따라 다르다고 하고, 2026년 6월 30일 스튜디오 패스 가격 안내는 익스프레스 패스가 2018년부터 수요 기반 체계로 가격이 정해져 왔으며 변경 계획이 없다고 밝힙니다. 해당 날짜의 실제 가격은 결제 화면에서 확인할 수 있습니다. 가격 체계는 ${CHECKED_USJ} 확인.`,
  },
  {
    q: "유니버설 스튜디오 재팬에 가려면 어디에 묵어야 하나요?",
    a: `개장 시간에 맞춰 입장하려면 유니버설시티, 그렇지 않다면 우메다·오사카역 주변이 좋습니다. 파크 게이트는 JR 유메사키선 유니버설시티역에서 걸어서 약 5분이고, 파크는 오사카역에서 약 20분입니다. 두 수치 모두 오사카 관광국(Osaka Convention & Tourism Bureau)의 것으로 ${CHECKED} 확인했습니다. JR 서일본의 목적지 페이지는 유니버설시티역을 파크의 가장 가까운 역으로 꼽고 파크가 역 ‘바로 옆’에 있다고 설명합니다. 반면 여행의 다른 일정을 생각하면 선택이 달라집니다. 우메다와 오사카역은 JR 주요 노선 위에 있고, 유니버설시티 호텔은 몇 곳이 모여 있을 뿐이라 붐비는 날짜에는 가장 먼저 객실이 찹니다.`,
  },
  {
    q: "간사이 공항이나 오사카역에서 USJ까지 어떻게 가나요?",
    a: `역은 JR 유메사키선(사쿠라지마선) 유니버설시티역이고, 보통 니시쿠조에서 갈아탑니다. 오사카 관광국은 파크까지 오사카역에서 약 20분으로 봅니다. 간사이 공항에서는 직통 열차가 없습니다. JR 서일본의 하루카는 덴노지, 오사카, 신오사카, 교토까지 환승 없이 가며, 단기 체류로 입국한 외국 여권 소지자용 할인 편도는 2026년 10월 31일까지 덴노지 ¥1,300, 오사카·신오사카 ¥1,800이고 2026년 11월 1일부터 각각 ¥1,600과 ¥1,900으로 인상됩니다. 또는 난카이 라피트가 운임과 별도로 어른 ¥700의 특급권으로 난바까지 최소 34분에 갑니다. 어느 쪽이든 환상선으로 니시쿠조까지 간 뒤 유메사키선으로 갈아탑니다. 모든 수치는 ${CHECKED} 확인.`,
  },
  {
    q: "USJ 익스프레스 패스는 당일에 어떻게 사용하나요?",
    a: "익스프레스 패스 입구에서 QR 코드가 포함된 티켓 화면 전체를 크루에게 보여 줍니다. 일부 어트랙션은 이용 시간이 티켓에 지정되어 있고, 나머지는 운영 시간 중 언제든 탈 수 있습니다. 지정 시간에 늦어도 환불이나 시간 변경은 되지 않으며, 티켓은 1인 1매입니다. usj.co.jp의 검색 색인 기준, 2026년 11월 6일 확인.",
  },
  {
    q: "오사카나 간사이 패스로 USJ가 커버되나요?",
    a: `파크 자체는 오사카 주유패스에 포함되지 않고, 유니버설시티까지의 JR 구간을 커버하는 오사카 메트로 패스도 없습니다. 철도 쪽에서는 JR 서일본의 간사이 에어리어 패스 페이지가 WEST QR 간사이 미니 패스를 “Kyoto, Universal Studios Japan, Osaka, Namba, Kobe and Nara 3-Day Unlimited Rides”라고 소개합니다. 연속 3일 동안 보통·쾌속·신쾌속 열차를 탈 수 있고 어른 ¥3,000, 어린이 ¥1,500이며, 하루카를 포함한 특급 열차에는 쓸 수 없습니다. WEST QR 간사이 에어리어 패스는 하루카를 커버하며(자유석 무제한, 지정석 2회), 1일권 ¥2,700부터 4일권 ¥6,700까지입니다. ${CHECKED} 확인. 두 패스 모두 파크 입장권은 포함하지 않습니다. 입장하려면 별도의 스튜디오 패스가 필요합니다.`,
  },
];

/** The FAQPage markup carries five questions; the visible list keeps all of them. */
// 2026-12-05 (R04): the five question H2s the task names — price, 4 vs 7, need, sell-out, entry ticket.
const FAQ_SCHEMA_QS = new Set([
  "익스프레스 패스 가격은 얼마인가요?",
  "익스프레스 패스 4와 7의 차이는?",
  "익스프레스 패스는 꼭 필요한가요?",
  "USJ 익스프레스 패스는 언제 매진되나요?",
  "익스프레스 패스는 입장권과 같이 사야 하나요?",
]);
const faqSchemaItems = faqItems.filter((item) => FAQ_SCHEMA_QS.has(item.q));

// Klook blocks: the English page's own lists, moved onto Klook's /ko/ path with the
// text translated from the English entries.
const expressSameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(usjExpressSameDayPrep[0], LOCALE, {
    label: "더 파크 프런트 호텔 앳 유니버설 스튜디오 재팬",
    ctaLabel: "더 파크 프런트 호텔 보기 →",
    why: "메인 게이트 바로 앞의 USJ 공식 호텔입니다. 익스프레스 패스를 쓰는 날에는 일찍 개찰구를 통과하는 것이 핵심입니다. 게이트 옆 호텔 객실은 익스프레스 패스가 매진되는 바로 그 붐비는 날짜에 가장 먼저 찹니다.",
  }),
  withKlookLocale(usjExpressSameDayPrep[1], LOCALE, {
    label: "호텔 킨테츠 유니버설 시티",
    ctaLabel: "호텔 킨테츠 유니버설 시티 보기 →",
    why: "유니버설시티역 옆의 또 다른 USJ 공식 호텔로, 원하는 날짜에 더 파크 프런트 호텔의 객실이 없을 때 선택할 수 있는 대안입니다.",
  }),
  withKlookLocale(usjExpressSameDayPrep[2], LOCALE, {
    label: "간사이 공항 리무진 버스(편도)",
    ctaLabel: "공항 리무진 버스 보기 →",
    why: "상품에 간사이 공항 ⇄ 유니버설 스튜디오 재팬 노선이 포함되어 있어, 도착하는 날 짐을 들고 열차를 갈아탈 필요가 없습니다.",
  }),
  withKlookLocale(usjExpressSameDayPrep[3], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "익스프레스 패스와 스튜디오 패스는 QR 전자 티켓이고, 슈퍼 닌텐도 월드 입장은 USJ 공식 앱으로 이뤄집니다. 모두 파크 안에서도 모바일 데이터가 필요합니다.",
  }),
];

// The first three of those as cards under the first Klook button (task-jtk-20261122-04);
// the eSIM is the BookingEsimCard directly below them.
// 27 Nov 2026 (R11): five cards, as on the English page — the two official hotels (6.5%),
// the Osaka food tour (6.5%), the Osaka Amazing Pass (5%) and the Kansai Airport bus (5%).
// The tour and the pass are the translated entries of `sameDayPrep` below.
const KO_SAME_DAY_KINDS = ["공식 호텔", "공식 호텔", "오사카 투어", "오사카 패스", "공항 버스"];
const koUsjSameDayCards = (sameDay: KlookTripPrepItem[]): KlookSameDayCard[] =>
  [expressSameDayPrep[0], expressSameDayPrep[1], sameDay[3], sameDay[1], expressSameDayPrep[2]].map(
    (item, i) => ({ ...item, kind: KO_SAME_DAY_KINDS[i] }),
  );

// 5 Dec 2026 (R04): directly under the 0% Express Pass button — Universal City hotels (6.5%),
// the HARUKA (5%) and the Klook eSIM (20%). None of the three is in the block under the first
// button, so no card appears twice. GA4 placement express-same-day.
const KO_EXPRESS_SAME_DAY_KINDS = ["USJ 호텔", "공항 열차", "eSIM"];
const koExpressSameDayCards = (sameDay: KlookTripPrepItem[]): KlookSameDayCard[] =>
  [sameDay[0], sameDay[2], expressSameDayPrep[3]].map((item, i) => ({ ...item, kind: KO_EXPRESS_SAME_DAY_KINDS[i] }));

// 15 Dec 2026 (task-jtk-20261215-P01): lib/klook-links.ts usjAfterParkPrep in Korean — the Shinsekai
// night food tour and the Absolute Osaka food tour (6.5%) and the Rapi:t (5%).
const koAfterParkCards = (sameDay: KlookTripPrepItem[]): KlookSameDayCard[] => [
  withKlookLocale(usjAfterParkPrep[0], LOCALE, {
    kind: "저녁 투어",
    label: "오사카 신세카이 나이트 푸드 투어(현지 가이드)",
    ctaLabel: "신세카이 나이트 푸드 투어 보기 →",
    why: "상품 기준 17:30~20:30, 신세카이 식당 5곳에서 15가지 음식을 맛보는 3시간 합류형 투어로 영어로 진행됩니다. 도착한 날 저녁이나 파크에 가지 않는 날 저녁에 맞습니다.",
  }),
  { ...sameDay[3], kind: "푸드 투어" },
  withKlookLocale(usjAfterParkPrep[2], LOCALE, {
    kind: "공항 열차",
    label: "난카이 특급 라피트 티켓",
    ctaLabel: "라피트 티켓 보기 →",
    why: "간사이 공항에서 난바까지 최소 34분, 전석 지정석입니다(난카이 기준). 난바에 숙소를 잡은 여행의 도착일·출국일에 맞습니다.",
  }),
];

const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(usjSameDayPrep[0], LOCALE, {
    label: "유니버설 스튜디오 재팬 주변 호텔(유니버설시티)",
    ctaLabel: "클룩에서 유니버설시티 호텔 보기 →",
    why: "오사카 숙소 가이드와 같은 클룩 호텔 검색입니다. 파크 게이트는 유니버설시티역에서 걸어서 약 5분이라, 개장 시간에 맞춰 일찍 방문하려는 여행자에게 편리합니다.",
  }),
  withKlookLocale(usjSameDayPrep[1], LOCALE, {
    label: "오사카 주유패스(1일권/2일권)",
    ctaLabel: "오사카 패스 보기 →",
    why: "파크 당일이 아니라 그 앞뒤의 오사카 일정용입니다. 오사카 메트로와 시내버스, 40곳 이상의 입장이 포함되지만, 유니버설 스튜디오 재팬과 유니버설시티로 가는 JR 노선은 포함되지 않습니다.",
  }),
  withKlookLocale(usjSameDayPrep[2], LOCALE, {
    label: "JR 하루카 공항 특급 티켓",
    ctaLabel: "하루카 티켓 보기 →",
    why: "간사이 공항에서 USJ 여행이 시작되는 덴노지, 오사카, 신오사카까지 바로 갑니다. 클룩 상품 페이지에는 ‘단기 체류(Temporary Visitor)’ 도장이 있는 외국 여권 소지자에게만 판매한다고 적혀 있습니다.",
  }),
  withKlookLocale(usjSameDayPrep[3], LOCALE, {
    label: "Absolute 오사카 푸드 투어",
    ctaLabel: "오사카 푸드 투어 보기 →",
    why: "파크에 가지 않는 날의 저녁입니다. 도톤보리 큰길에서 벗어나 걷는 3시간 그룹 투어로, 쿠시카츠, 타코야키, 현지인이 찾는 이자카야, 현지 디저트가 들어 있습니다.",
  }),
  withKlookLocale(usjSameDayPrep[4], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "USJ는 슈퍼 닌텐도 월드 정리권을 당일 파크 안에서 쓰는 공식 앱으로 배포하고, 스튜디오 패스도 전자 티켓입니다. 둘 다 호텔 와이파이가 아니라 줄을 선 자리에서 데이터가 필요합니다.",
  }),
];

const stayAreas: KlookStayArea[] = [
  withKlookLocale(usjStayAreas[0], LOCALE, {
    area: "유니버설시티",
    why: "오사카 관광국 수치로 파크 게이트는 유니버설시티역에서 걸어서 약 5분입니다. 개장 전에 게이트에 있고 싶은 날이라면 이 지역을 고르는 이유는 그것 하나로 충분합니다.",
  }),
  withKlookLocale(usjStayAreas[1], LOCALE, {
    area: "우메다 / 오사카역",
    why: "유메사키선 직통 열차를 이용할 수 있는 지역입니다. 관광국은 파크까지 오사카역에서 약 20분으로 보며, 여행 내내 JR 주요 노선(교토선·고베선, 환상선, 신오사카의 신칸센)을 쓸 수 있습니다.",
  }),
  withKlookLocale(usjStayAreas[2], LOCALE, {
    area: "덴노지",
    why: "JR을 이용하기 편리하고 숙박비가 비교적 저렴한 지역입니다. 간사이 공항발 하루카가 오사카 시내에서 처음 정차하는 역이기도 합니다. 환상선으로 시내 중심을 지나지 않고 니시쿠조까지 가서 유메사키선으로 갈아탈 수 있습니다.",
  }),
  withKlookLocale(usjStayAreas[3], LOCALE, {
    area: "난바",
    why: "USJ가 오사카 여행 일정 중 하루일 뿐이라면 이곳이 좋습니다. 도톤보리와 구로몬 시장이 걸어서 가깝고, 난카이 종착역이 있어 귀국하는 날 라피트로 간사이 공항까지 최소 34분(난카이 기준)입니다.",
  }),
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(usjTripPrep[0], LOCALE, {
    label: "오사카 주유패스(1일권/2일권)",
    ctaLabel: "오사카 패스 보기 →",
    why: "꼼꼼히 읽어 주세요. 이 패스는 유니버설 스튜디오 재팬을 포함하지 않고, 유니버설시티까지의 JR 구간도 포함하지 않습니다. USJ에 가지 않는 오사카 여행의 다른 날에 쓰는 패스로, 오사카 메트로·시내버스 무제한 이용과 40곳 이상의 시설 입장이 포함됩니다.",
  }),
  withKlookLocale(usjTripPrep[1], LOCALE, {
    label: "교토·나라 당일 투어(기요미즈데라, 후시미이나리 신사, 나라 공원)",
    ctaLabel: "교토·나라 당일 투어 보기 →",
    why: "테마파크 때문에 오사카에 온 사람에게 가장 자연스러운 둘째 날입니다. 기요미즈데라, 후시미 이나리, 나라 공원을 오사카 출발 예약 한 번으로 다녀오며, 동선을 직접 짤 필요가 없습니다.",
  }),
  withKlookLocale(usjTripPrep[2], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "USJ는 날짜 지정 스튜디오 패스를 전자 티켓으로 팔고, 슈퍼 닌텐도 월드 정리권을 당일 파크 안에서 쓰는 자체 앱으로 배포합니다. 대기 줄에 선 뒤 데이터 연결이 안 된다는 것을 알게 되지 않도록 미리 준비하세요.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "USJ 티켓과 익스프레스 패스" }];

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

// P01 (21 Nov 2026, task-jtk-20261121-P01): as on the English page, the 5% / 6.5% blocks under the
// Express Pass block and before the FAQ. Same products and order as lib/klook-links.ts.
const highRateTopPrep: KlookTripPrepItem[] = [
  withKlookLocale(usjHighRateTopPrep[0], LOCALE, {
    label: "교토·나라 당일 투어(기요미즈데라·후시미이나리 신사·나라 공원)",
    ctaLabel: "교토·나라 투어 보기 →",
    why: "USJ 방문 다음 날 일정으로 많이 고르는 코스입니다. 오사카에서 출발해 기요미즈데라, 후시미이나리 신사, 나라 공원을 하루에 돌아봅니다.",
  }),
  withKlookLocale(usjHighRateTopPrep[1], LOCALE, {
    label: "간사이 공항 ⇄ 오사카 호텔 짐 배송(LuggAgent)",
    ctaLabel: "짐 배송 보기 →",
    why: "짐을 간사이 공항과 오사카 호텔 사이에서 따로 보내 주므로, 도착일이나 출국일에도 캐리어 없이 관광할 수 있습니다. 예약 전에 호텔이 대상인지, 맡기는 마감 시간을 확인하세요.",
  }),
  withKlookLocale(usjHighRateTopPrep[2], LOCALE, {
    label: "JR 간사이 레일 패스(1~4일)",
    ctaLabel: "JR 간사이 패스 보기 →",
    why: "클룩 상품 설명 기준으로 오사카·교토·고베·나라 주변 JR 서일본 보통·쾌속 열차와 간사이 공항에서 출발하는 하루카를 무제한 탈 수 있습니다. 교토·나라를 직접 다녀오는 날에 맞는 패스입니다.",
  }),
];
const highRateFaqPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaSightsHighRatePrep[0], LOCALE, {
    label: "오사카성 천수각 입장권",
    ctaLabel: "오사카성 입장권 보기 →",
    why: "천수각 8개 층과 도요토미 석벽관 입장권으로, 입구에서 스캔합니다. 오사카 주유패스(Osaka Amazing Pass)가 있다면 따로 살 필요가 없습니다.",
  }),
  withKlookLocale(osakaSightsHighRatePrep[1], LOCALE, {
    label: "우메다 스카이 빌딩 공중정원 전망대 입장권",
    ctaLabel: "우메다 스카이 입장권 보기 →",
    why: "두 동의 빌딩 꼭대기를 잇는 173m 옥상 전망대로, 오사카역에서 걸어갈 수 있어 저녁에 들르기 좋습니다. 이곳도 오사카 주유패스에 포함됩니다.",
  }),
  withKlookLocale(osakaSightsHighRatePrep[2], LOCALE, {
    label: "오사카성·우메다 스카이 빌딩·톤보리 리버 크루즈 1일 투어",
    ctaLabel: "1일 투어 보기 →",
    why: "가이드와 함께 오사카성, 우메다 전망대, 도톤보리의 톤보리 리버 크루즈를 하루에 돌아봅니다. 동선은 가이드가 맡습니다.",
  }),
];

export default function KoUsjTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqSchemaItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG.ko,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            익스프레스 패스 4와 익스프레스 패스 7에 각각 어떤 어트랙션이 포함되는지, 날짜에 따라 가격이 바뀌는 이유,
            그리고 스튜디오 패스만으로도 충분히 즐길 수 있는 날짜를 정리합니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "익스프레스 패스 4 vs 7", "슈퍼 닌텐도 월드", "구매할까 말까"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>
              유니버셜 익스프레스 패스는 우선 탑승 어트랙션 수에 따라 익스프레스 패스 4와 7이 중심이고, USJ 공식
              최저가는 4가 ¥6,800~, 7이 ¥14,100~입니다.
            </strong>{" "}
            가격은 입장일과 재고에 따라 바뀌어, 2026년 12월 5일 공식 WEB 티켓 스토어 캘린더에서 슈퍼 닌텐도 월드
            에리어 입장 확약권이 포함된 익스프레스 패스 4는 2027년 1월 31일까지 ¥12,800~¥26,800, 익스프레스 패스
            7 ～트로코＆셀렉션～은 ¥21,800~였습니다. 익스프레스 패스는 입장권이 아니므로 같은 날짜의 스튜디오
            패스(1일권 어른 ¥8,400~¥11,900)를 따로 사야 합니다.
          </p>
          <p className={styles.bodyText}>
            <strong>유니버설 스튜디오 재팬 익스프레스 패스</strong>(USJ의 유료 &ldquo;패스트 패스&rdquo;)는{" "}
            <strong>5종류</strong>로 팔립니다: 익스프레스 패스 4(¥6,800~), 5(¥12,200~), 7(¥14,100~), 8(¥15,500~),
            프리미엄(¥27,600~). 입장권인 스튜디오 패스는 1일권(어른 ¥8,400~¥11,900), 1.5일권(¥13,600~¥18,200),
            2일권(¥16,000~¥21,400)의 3종류입니다(USJ 공식 가격 캘린더, 2026년 12월 2일~2027년 1월 31일 입장분).
            가격은 고정 금액이 없고 입장일과 종류별로 달라지며, 가장 비싼 날은 2026년 12월 4~5일·11~12일·25~30일,
            가장 싼 날은 2027년 1월 7일입니다. 익스프레스 패스는 입장권이 아니므로 같은 날짜의 스튜디오
            패스(또는 연간 패스)를 따로 사야 합니다. 판매는 방문일 약 2개월 전에 시작되고 하루 판매 수량이 한정되어,
            주말·일본 공휴일·겨울 방학(2026년은 USJ 25주년) 날짜에는 미리 매진되는 경우가 많으니 그런 날짜라면 판매가
            시작되자마자 구매하세요. 한가한 평일이라면 대개 스튜디오 패스만으로 충분합니다. 스튜디오 패스 가격은 usj.co.jp에서
            2026년 12월 2일, 익스프레스 패스 가격은 2026년 12월 5일 확인.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>모두에게 필요한 것</p>
                <p className={styles.verdictStatValue}>스튜디오 패스(온라인)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>익스프레스 패스를 추가로 구매할 때</p>
                <p className={styles.verdictStatValue}>주말 / 공휴일 / 기념일</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가격</p>
                <p className={styles.verdictStatValue}>스튜디오 패스 ¥8,400~¥11,900 / 익스프레스 패스 ¥6,800~</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>판매 시작</p>
                <p className={styles.verdictStatValue}>약 2개월 전, 하루 수량 한정</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 입장권인 스튜디오 패스를 먼저 구매하고, 익스프레스 패스는 방문 날짜에 따라 결정하세요.
              붐비는 날 하루이고 인기 어트랙션을 타고 싶다면 익스프레스 패스 7, 비교적 한가한 날이거나 상위 몇
              개만 원한다면 익스프레스 패스 4, 슈퍼 닌텐도 월드 방문이 주목적이라면 입장 확약권이 포함된 버전을 고르세요.
            </p>
            {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
            <KlookDeals ids={["usj-b1g1", "usj-kr-express1"]} locale="ko" />
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={koUsjStudioPass.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 스튜디오 패스 날짜·가격 확인 →
              </KlookLink>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "0.5rem", marginBottom: 0, fontSize: "0.85rem" }}>
              가격은 입장일마다 다르고, 클룩 상품 페이지에는 붐비는 날짜의 판매가 중단될 수 있다는 안내가 있으니
              방문 날짜를 골라 그날 가격과 판매 여부를 확인하세요.
            </p>
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="osaka" locale="ko" />
          </div>
        </div>

        {/* 22 Nov 2026 (task-jtk-20261122-04): the same-day bookings moved up from under the
            Express Pass box to directly under the first Klook button, as three cards. */}
        <KlookSameDayCards heading="같은 날 예약할 것: USJ 공식 호텔·오사카 투어·패스·공항 버스" cards={koUsjSameDayCards(sameDayPrep)} />

        <BookingEsimCard />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>익스프레스 패스</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              익스프레스 패스는 입장권이 아닌 추가 상품입니다. 같은 날짜의 스튜디오 패스가 필요하고, 하루 판매
              수량이 정해져 있습니다. 아래 내용을 보고 방문 날짜에 맞춰 선택하세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={koUsjExpressPass.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                USJ 익스프레스 패스 →
              </KlookLink>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
              <GygCompareButton slug={GYG_SLUG} listing={gygUsjExpressPass} label="익스프레스 패스를 GetYourGuide에서 비교 →" />
            </div>
          </div>
        </div>

        {/* 15 Dec 2026 (task-jtk-20261215-P01): as on the English page — 6.5% tours and the 5% Rapi:t,
            then the Simbye / Japan Wireless eSIM line. GA4 placements usj-after-park / usj-esim-top. */}
        <KlookSameDayCards
          heading="파크 일정 전후의 오사카 저녁과 공항 열차"
          cards={koAfterParkCards(sameDayPrep)}
          adPlacement="usj-after-park"
        />
        <ArrivalQuickBlock simbye placement="usj-esim-top" lead="파크에서 쓸 데이터 — QR 티켓과 USJ 공식 앱:" />

        <KlookSameDayCards
          heading="익스프레스 패스와 같은 날 예약할 것: 유니버설시티 호텔·하루카·eSIM"
          cards={koExpressSameDayCards(sameDayPrep)}
          adPlacement="express-same-day"
        />

        {/* 21 Nov 2026 (P01): 5% / 6.5% for the days either side of the park, under the 0% Express Pass. GA4 placement usj-highrate-top. */}
        <div data-placement="usj-highrate-top">
          <KlookTripPrep
            label="파크 방문 전후 일정"
            heading="USJ 방문 전후에 예약해 두면 좋은 것"
            intro="익스프레스 패스로 파크 방문 날짜가 정해지면 나머지 오사카 일정도 함께 정해 두기 좋습니다. 교토·나라 당일 투어, 공항과 호텔 사이 짐 배송, JR 간사이 패스입니다."
            items={highRateTopPrep}
            adPlacement="usj-highrate-top"
            headingLevel={3}
          />
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스 자체</span>
          <h2 className={styles.sectionTitle}>유니버설 스튜디오 재팬 익스프레스 패스란?</h2>
          <p className={styles.bodyText}>
            특정 날짜에 쓰는 추가 상품으로, 정해진 어트랙션에서 일반 대기 줄 대신 더 짧은 익스프레스 패스 전용
            줄을 이용하게 해 줍니다. 파크 입장권은 <strong>아닙니다</strong>. USJ 공식 익스프레스 패스 페이지에
            따르면 테마파크 입장권이 별도로 필요하므로, 같은 날짜를 커버하는 스튜디오 패스나 연간 패스가 있어야
            합니다. {CHECKED_USJ} 확인.
          </p>
          <p className={styles.bodyText}>
            버전을 비교하기 전에 알아 둘 점이 두 가지 더 있습니다. 패스에 포함된 어트랙션 중에는 이용 시간이
            지정된 것과 그렇지 않은 것이 있는데, 지정되지 않은 어트랙션은 운영 시간 중 언제든 이용할 수 있다고
            USJ는 설명합니다. 이용할 때는 어트랙션의 익스프레스 패스 입구에서 QR 코드를 보여 줍니다. 그리고
            패스는 거기에 적힌 어트랙션만 커버합니다. 그래서 패스 이름의 숫자보다 어떤 버전을 사느냐가 더
            중요합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["티켓", "내용", "가격 결정 방식"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ticketRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.ticket}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-12-02 — 스튜디오 패스는 USJ 공식 WEB 티켓 스토어 가격 캘린더(2026년 12월 2일~2027년 1월
            31일 입장분, 세금 포함), 익스프레스 패스의 종류와 최저가는 USJ 공식 티켓 종류 페이지. 이 기간 밖의 날짜는
            가격이 다를 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>입장권</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스는 입장권과 같이 사야 하나요?</h2>
          <p className={styles.bodyText}>
            그렇습니다. 익스프레스 패스만으로는 입장할 수 없고, 같은 날짜의 스튜디오 패스(1일권 어른 ¥8,400~¥11,900)가
            함께 필요합니다. USJ 공식 익스프레스 패스 페이지는 테마파크 입장권이 별도로 필요하다고 밝히므로, 일행
            모두 익스프레스 패스와 같은 날짜에 유효한 스튜디오 패스(또는 연간 패스)가 있어야 합니다. 익스프레스
            패스는 입장한 뒤 어트랙션 대기 시간을 줄여 줄 뿐입니다. {CHECKED_USJ} 확인.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={koUsjStudioPass.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              USJ 스튜디오 패스 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스트 패스</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스와 패스트 패스는 무엇이 다른가요?</h2>
          <p className={styles.bodyText}>
            유니버설 스튜디오 재팬에서는 같은 패스를 가리킵니다. USJ의 유료 대기 단축 티켓의 이름은{" "}
            <strong>유니버설 익스프레스 패스</strong>이고, &ldquo;USJ 패스트 패스&rdquo;는 많은 방문객이 이를
            검색할 때 쓰는 이름일 뿐입니다. USJ 공식 티켓 페이지에는 패스트 패스라는 별도 상품이 없습니다. USJ에서
            하루를 줄여 주는 무료 방법 두 가지는 또 다른 것입니다.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>싱글 라이더:</strong> 일행과 떨어져 빈 좌석을 채우는 별도의 줄입니다. 항상 운영하지는 않습니다.</li>
            <li><strong>정리권(Area Timed Entry Ticket, 공식 앱):</strong> 슈퍼 닌텐도 월드에 들어가는 시간으로, 당일 파크 안에서 받습니다. 어트랙션 대기 줄을 줄여 주지는 않습니다.</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            USJ의 익스프레스 패스·FAQ·시간 지정 입장 페이지 기준, {CHECKED_USJ} 및 2026년 11월 6일 확인.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            USJ 공식 최저가는 익스프레스 패스 4 ¥6,800~, 7 ¥14,100~이고, 2026년 12월 5일 공식 WEB 티켓 스토어
            캘린더에서 에리어 입장 확약권이 포함된 익스프레스 패스 4는 2027년 1월 31일까지 날짜별 ¥12,800~¥26,800이었습니다.
            고정 가격은 없고, USJ가 입장일과 종류별로 정하며 그날 금액은 결제 화면에 표시됩니다. 한 가지 답은 없고, 이는 얼버무리는 것이 아니라 USJ 자신의 입장입니다. 익스프레스 패스 페이지는 유효한
            익스프레스 패스의 종류와 가격이 날짜에 따라 다르다고 하고, 2026년 6월 30일 스튜디오 패스 가격
            안내는 익스프레스 패스가 2018년부터 수요 기반 가격 체계로 정해져 왔으며 변경 계획이 없다고 밝힙니다.
            계획에 쓸 수 있는 것은 규칙이므로, 이 표에는 그 규칙을 정리했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["항목", "USJ가 밝힌 내용", `출처(${CHECKED_USJ} 확인)`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricingRows.map((row) => (
                    <tr key={row.what}>
                      <td className={styles.tdProvider}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.usj}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 공식 유니버설 익스프레스 패스 페이지</a>{" "}
            및 <a href="https://www.usj.co.jp/web/ko/kr/tickets/lineup" target="_blank" rel="noopener noreferrer">USJ 공식 티켓 종류 페이지</a>.
            &ldquo;~부터&rdquo; 금액은 최저가입니다. USJ는 재고 상황에 따라 가격이 바뀐다고 적고 있고, WEB 티켓 스토어 목록도 가격이
            입장일에 따라 다르다고 안내하므로, 본인 날짜의 결제 화면 가격을 기준으로 하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스 종류 비교</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스 4와 7의 차이는?</h2>
          <p className={styles.bodyText}>
            차이는 우선 탑승할 수 있는 어트랙션 수(4개 또는 7개)와 가격(공식 최저가 4 ¥6,800~, 7 ¥14,100~)이며, 붐비는 날짜에 첫 방문이라면 익스프레스 패스 7, 비교적 한가한 날짜나 짧은 하루, 또는 인기 어트랙션 몇 개만
            이용하고 싶은 재방문이라면 익스프레스 패스 4입니다. 숫자는 우선 탑승 혜택을 이용할 수 있는 어트랙션 수를 뜻하며,
            어트랙션 목록 자체는 버전과 날짜별로 정해져 있습니다. 패스 이름에 붙은 숫자보다 방문 날짜에 어떤 어트랙션이 포함되는지
            확인하세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["익스프레스 패스 종류", "포함 어트랙션", "닌텐도 월드 에리어 입장 확약(정리권)", "가격대", "어울리는 경우"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {variantRows.map((row, i) => (
                    <tr key={row.pass} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider}>{row.pass}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.snw}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: 2026-12-05 —{" "}
            <a href={USJ_EP_LINEUP_URL} target="_blank" rel="noopener noreferrer">USJ 공식 익스프레스 패스 소개 페이지</a>
            (버전별 어트랙션과 ~부터 가격),{" "}
            <a href="https://www.usj.co.jp/web/ko/kr/tickets/lineup" target="_blank" rel="noopener noreferrer">USJ 공식 티켓 종류 페이지</a>
            (종류별 최저가) 및{" "}
            <a href={USJ_EP_STORE_URL} target="_blank" rel="noopener noreferrer">공식 WEB 티켓 스토어</a>
            (2026년 12월 5일~2027년 1월 31일 입장분 날짜별 가격, 세금 포함, 전 연령 공통). 가격대는 그날 구매할 수 있던 날짜만
            기준이며, 판매 버전과 가격은 재고에 따라 바뀝니다. 위 5개 버전의 상품 설명에는 모두 슈퍼 닌텐도 월드 에리어
            입장 확약권이 적혀 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={koUsjExpressPass.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 익스프레스 패스 날짜 확인 →
            </KlookLink>
            <KlookLink href={klookFor(parkFrontHotelUsjKlook.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              더 파크 프런트 호텔(USJ 공식 호텔) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>구매할까 말까</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스는 꼭 필요한가요?</h2>
          <p className={styles.bodyText}>
            주말, 일본 공휴일, 겨울 방학 날짜라면 사는 것이 좋고, 한가한 평일이라면 대개 아닙니다. 구매 여부는 개인 취향보다 방문 날짜에 거의 전적으로 좌우됩니다. 한가한 평일에는 대개 스튜디오 패스만으로
            충분하고, 주말이나 일본 공휴일, 25주년 기념 날짜에는 익스프레스 패스가 있느냐에 따라 인기 어트랙션을 탈 수 있느냐,
            줄만 서다 끝나느냐가 갈립니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["방문 날짜", "익스프레스 패스?", "이유"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {needRows.map((row) => (
                    <tr key={row.date}>
                      <td className={styles.tdProvider}>{row.date}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-10-27 —{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 공식 유니버설 익스프레스 패스 페이지</a>
            (하루 판매 한도와 매진) 및 USJ 뉴스룸(25주년 시즌, Holiday Kids Free Pass, {CHECKED_USJ} 확인). USJ는
            날짜별 혼잡 예보를 공개하지 않으므로, 표는 하루하루가 아니라 날짜 유형별로 정리했습니다.
          </p>

          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={koUsjExpressPass.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 익스프레스 패스 보기 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygUsjExpressPass} label="익스프레스 패스를 GetYourGuide에서 비교 →" />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            그리고 날짜가 정해지면 세 가지 예약이 뒤따릅니다. 게이트 옆 숙소, 간사이 공항에서 들어오는 교통,
            그리고 당일 파크 공식 앱에 필요한 데이터입니다. 데이터용 eSIM은{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>
              일본 이심 추천 비교
            </Link>
            에서 6곳의 가격과 통신사를 나란히 볼 수 있습니다.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={klookFor(usjStayAreas[0].url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 유니버설시티 호텔 보기 →
            </KlookLink>
            <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 하루카 티켓 보기 →
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiMiniPass.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 간사이 미니 패스 보기 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩 eSIM 옵션 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>매진</span>
          <h2 className={styles.sectionTitle}>USJ 익스프레스 패스는 언제 매진되나요?</h2>
          <p className={styles.bodyText}>
            그날 판매 수량이 다 팔리는 순간입니다. USJ 공식 페이지는 매일 한정 수량이 판매되며 미리 매진되는
            경우가 많다고 하므로, 안전한 시점은 없고 더 이른 시점만 있습니다. 구매할 수 있는 기간은 약 2개월이며,
            이것이 알아 둘 가장 유용한 사실입니다. {CHECKED_R04} 공식 WEB 티켓 스토어 캘린더에서 익스프레스 패스 7
            ～트로코＆셀렉션～은 2027년 1월 31일까지 구매 가능한 날짜가 없었고, 익스프레스 패스 4 ～트로코＆쥬라기 공원～은
            12월 중 9일만 남아 있었습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["질문", "USJ가 공개한 내용", `출처(${CHECKED_USJ} 확인)`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {windowRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            실제로는 익스프레스 패스를 항공권과 숙소 다음으로 가장 먼저 예약해야 한다는 뜻이지, 마지막에 챙길
            것이 아닙니다. 두 번째 판매처도 있으면 좋은 정도가 아니라 확인할 가치가 있습니다. 판매 수량은
            날짜별이자 판매처별로 배정되므로, 한 사이트에서 매진된 날짜가 모든 곳에서 매진된 것은 아닙니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>구매 방법</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스는 어디서 사는 게 가장 싼가요?</h2>
          <p className={styles.bodyText}>
            가격은 판매처가 아니라 USJ가 입장일과 종류별로 정하므로, 기준이 되는 가격은 USJ 공식 WEB 티켓 스토어에서 그
            날짜를 골랐을 때의 금액입니다. 판매처에서는 같은 날짜를 넣어 그 금액과 비교하세요. 방문 날짜를 지정해 온라인으로 구매하며, USJ 공식 사이트나 판매처를 이용합니다. USJ의 구매 기간 안내는 공식 WEB
            티켓 스토어와 로손 티켓을 판매처로 명시하고 판매 기간을 방문일 약 2개월 전부터로 정하고 있으며,
            판매처들은 같은 날짜 지정 상품을 영어 결제 화면으로 팝니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["판매처", "살 수 있는 것", "판매 시작", "날짜 변경 / 환불", "알아 둘 점"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {buyRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.tdProvider}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.opens}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-10-27 —{" "}
            <a href="https://www.usj.co.jp/company/company_e/news/2025/0421/" target="_blank" rel="noopener noreferrer">USJ 구매 기간 안내</a>{" "}
            및{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 익스프레스 패스 페이지</a>.
            판매처와 판매 기간은 USJ의 2025년 4월 21일 구매 기간 안내에서, 여행사를 통한 슈퍼 닌텐도 월드 입장은
            USJ 시간 지정 입장 페이지에서 확인했습니다. 둘 다 {CHECKED_USJ} 확인. 어느 판매처를 쓰든 패스는 날짜
            지정이고 변경과 환불이 제한됩니다. 날짜를 확정하기 전에 아래 FAQ의 취소 관련 항목을 보세요.
          </p>
          <div className={styles.stepsList} style={{ marginTop: "1.5rem" }}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일 구매</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스는 당일 구매가 되나요?</h2>
          <p className={styles.bodyText}>
            파크 입장 게이트에서는 살 수 없습니다. USJ는 현재 게이트에서 당일권을 팔지 않으므로 익스프레스 패스도
            온라인으로 사야 하고, 하루 판매 수량이 한정되어 주말·일본 공휴일·겨울 방학 날짜에는 미리 매진되는 경우가
            많습니다. 당일 구매를 전제로 하지 말고, 방문일 약 2개월 전 판매가 시작되면 바로 예약하세요. 한 판매처에서
            매진됐다면 다른 판매처도 확인해 보세요.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-11-27 —{" "}
            <a href={USJ_EXPRESS_URL} target="_blank" rel="noopener noreferrer">USJ 공식 유니버설 익스프레스 패스 페이지</a>
            (하루 판매 한도·매진) 및{" "}
            <a href="https://www.usj.co.jp/company/company_e/news/2025/0421/" target="_blank" rel="noopener noreferrer">USJ 구매 기간 안내</a>
            (약 2개월 전 판매 시작).
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={koUsjExpressPass.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 남은 날짜 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일 이용</span>
          <h2 className={styles.sectionTitle}>USJ 익스프레스 패스는 당일에 어떻게 쓰나요?</h2>
          <ul className={styles.bodyList}>
            <li><strong>시간 지정 어트랙션:</strong> 일부 어트랙션은 이용 시간이 티켓에 지정되어 있습니다. 그 시간에 가야 하며, 늦어도 환불이나 시간 변경은 되지 않습니다.</li>
            <li><strong>이용 시간 미지정 어트랙션:</strong> 나머지는 운영 시간 중 언제든 탈 수 있습니다.</li>
            <li><strong>탑승 시:</strong> 익스프레스 패스 입구에서 QR 코드가 포함된 티켓 화면 전체를 크루에게 보여 줍니다.</li>
            <li><strong>1회당 어트랙션 1개:</strong> 티켓의 한 항목에 여러 어트랙션이 적혀 있으면 그중 하나에만 쓸 수 있습니다.</li>
            <li><strong>1인 1매:</strong> 티켓은 개인별이므로 일행 모두 각자 필요합니다.</li>
            <li><strong>싱글 라이더:</strong> 익스프레스 패스와는 별개의 제도로, 일행과 떨어져 빈 좌석을 채웁니다. 운영하지 않는 날과 시간이 있으니 각 어트랙션의 크루에게 문의하세요.</li>
          </ul>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            USJ의 익스프레스 패스·FAQ 페이지의 검색 색인 기준, 2026년 11월 6일 확인. 시간은 바뀔 수 있으니 본인 티켓의 시간을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>슈퍼 닌텐도 월드</span>
          <h2 className={styles.sectionTitle}>익스프레스 패스에 슈퍼 닌텐도 월드가 포함되나요?</h2>
          <p className={styles.bodyText}>
            포함된다고 명시된 버전에만 제공됩니다. 슈퍼 닌텐도 월드 입장 확약권(エリア入場確約券)은 모든 익스프레스
            패스에 포함되는 것이 아니므로 별도로 확인해야 합니다. USJ 공식 시간 지정 입장 페이지는 슈퍼 닌텐도 월드에 들어가는 두 가지 방법을 설명합니다. 일부
            유니버설 익스프레스 패스나 일부 여행사를 통해 미리 확보하는 방법, 그리고 파크에 입장한 뒤 USJ 공식
            앱으로 받는 방법입니다.
          </p>
          <p className={styles.bodyText}>
            앱을 쓰는 방법은 무료이지만, 조건이 더 엄격해졌습니다. USJ에 따르면 2026년 1월 5일부터 정리권(整理券,
            Area Timed Entry Ticket)과 스탠바이 입장권을 받으려면 공식 앱이 필요합니다. 앱에 파크 입장권을 등록한 뒤 에리어,
            인원, 시간을 고르고, 에리어 입구에서 QR 코드를 보여 줍니다. {CHECKED_USJ} 확인. 당일 선착순이기
            때문에, 출발 전에 슈퍼 닌텐도 월드 입장 시간을 확보하는 유일한 방법은 입장 확약권이 포함된 익스프레스
            패스 버전입니다. 앱 설치와 티켓 등록은 비행기에 타기 전에 끝내 두세요. 데이터 없는 휴대폰으로 줄에서
            처리하는 것은 충분히 피할 수 있는 문제입니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>어디에 묵을까</span>
          <h2 className={styles.sectionTitle}>유니버설 스튜디오 재팬에 가려면 어디에 묵어야 할까?</h2>
          <p className={styles.bodyText}>
            <strong>개장 시간에 맞춰 입장하려면 유니버설시티, 그렇지 않다면 우메다·오사카역 주변이 좋습니다.</strong>{" "}
            파크 게이트는 JR 유메사키선 유니버설시티역에서 걸어서 약 5분이고, 파크는 오사카역에서 약 20분입니다.
            두 수치 모두 오사카 관광국(Osaka Convention &amp; Tourism Bureau)의 것으로 {CHECKED} 확인했습니다.
            JR 서일본의 파크 목적지 페이지는 유니버설시티역을 가장 가까운 역으로 꼽고 파크가 역 &ldquo;바로
            옆&rdquo;에 있다고 설명합니다(같은 날 확인).
          </p>
          <p className={styles.bodyText}>
            게이트까지 걸어갈 수 있다는 점이 핵심입니다. 익스프레스 패스를 쓰는 날에는 일찍 개찰구를 통과하고 싶고, 이동을 5분
            도보로 바꿔 주는 지역은 유니버설시티뿐입니다. 반대 논리는 여행의 나머지입니다. 우메다와 오사카역은
            JR 주요 노선 위에 있고, 유니버설시티 호텔은 몇 곳이 모여 있을 뿐이라 붐비는 날짜에는 가장 먼저 객실이
            찹니다.{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>
              오사카 숙소 가이드(영어)
            </Link>
            는 네 지역을 노선과 공항 접근으로 비교하고,{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>
              오사카 2일 일정(영어)
            </Link>
            은 파크에 가는 하루가 나머지 시내 일정과 어떻게 맞물리는지 보여 줍니다.
          </p>
        </section>

        <KlookStayAreas
          heading="USJ 호텔 검색, 지역별로"
          intro="어떤 객실이 남아 있고 얼마인지는 날짜별 문제이므로, 각 지역은 클룩의 해당 지역 호텔 검색으로 바로 연결됩니다. 스튜디오 패스의 날짜를 넣고 유니버설시티와 JR 쪽 거점 한 곳을 비교해 보세요. 한가한 평일에는 보통 가격 차이이고, 기념일 주말에는 보통 객실이 있느냐의 차이입니다."
          areas={stayAreas}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>간사이 공항이나 오사카역에서 USJ까지 어떻게 갈까?</h2>
          <p className={styles.bodyText}>
            USJ는 오사카 서쪽 고노하나구에 있고, 역은 JR 유메사키선(사쿠라지마선) 유니버설시티역입니다. 보통
            니시쿠조에서 갈아탑니다. JR 서일본은 유니버설시티역을 파크의 가장 가까운 역으로 꼽고, 오사카 관광국은
            게이트까지 역에서 걸어서 약 5분, 파크까지 오사카역에서 약 20분으로 봅니다. 둘 다 {CHECKED} 확인. JR
            서일본은 영어 사이트에 유메사키선 구간의 전체 소요 시간을 공개하지 않으므로, 여기에도 적지 않습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>간사이 공항</strong>에서 시내로 들어가는 합리적인 방법은 두 가지이고, 둘 다 파크까지 바로
            가지는 않습니다. JR 서일본의 하루카는 공항에서 덴노지, 오사카, 신오사카, 교토까지 환승 없이 갑니다.
            할인 편도 티켓은 단기 체류로 입국한 외국 여권 소지자에게만 판매되며, 2026년 10월 31일까지 덴노지
            ¥1,300, 오사카·신오사카 ¥1,800이고 2026년 11월 1일부터 각각 ¥1,600과 ¥1,900으로 인상되며, 어린이는 반액입니다.
            난카이 라피트는 환승 없이 난바까지 최소 34분이며, 보통 운임에 더해 어른 ¥700, 어린이 ¥350의 특급권이
            필요합니다. 차내에서 사면 ¥300 더 비싸고, 티켓리스로 사면 ¥150 저렴합니다. JR 서일본과 난카이 수치,
            둘 다 {CHECKED} 확인. 어느 쪽이든 그다음 환상선으로 니시쿠조까지 가서 유메사키선으로 갈아탑니다.
          </p>
          <p className={styles.bodyText}>
            알아 둘 만한 패스가 하나 있습니다. JR 서일본의 간사이 에어리어 패스 페이지는{" "}
            <strong>WEST QR 간사이 미니 패스</strong>를 &ldquo;Kyoto, Universal Studios Japan, Osaka, Namba,
            Kobe and Nara 3-Day Unlimited Rides&rdquo;라고 소개하며, 패스 자체는 연속 3일 동안 보통 열차(신쾌속·쾌속
            포함)를 탈 수 있고 어른 ¥3,000, 어린이 ¥1,500입니다. 하루카를 포함한 특급 열차에는 쓸 수 없고, JR
            서일본은 별도 티켓이 필요하다고 밝힙니다. 하루카를 커버하는 것은 <strong>WEST QR 간사이 에어리어
            패스</strong>로(자유석 무제한, 지정석 2회), 1일권 ¥2,700부터 4일권 ¥6,700까지입니다. 모두 {CHECKED}{" "}
            확인. 두 패스 모두 오사카 메트로는 포함하지 않고, 유니버설시티까지 가는 오사카 메트로 패스도 없습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 하루카 티켓 보기 →
            </KlookLink>
            <KlookLink href={klookFor(nankaiRapitUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 난카이 라피트 보기 →
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiMiniPass.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 간사이 미니 패스 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            경로는{" "}
            <Link href="/ko/guides/transport/osaka-airport-transfer" style={linkStyle}>
              오사카 공항 교통 가이드
            </Link>
            (하루카와 난카이 라피트 비교 포함)와 1일권 정보를 다룬{" "}
            <Link href="/guides/transport/osaka-transportation" style={linkStyle}>
              오사카 시내 교통 가이드(영어)
            </Link>
            , 위의 JR 패스를 자세히 다룬{" "}
            <Link href="/guides/attractions/kansai-area-pass" style={linkStyle}>
              간사이 에어리어 패스 가이드(영어)
            </Link>
            에서 확인하세요.
          </p>
          <p className={styles.bodyText}>
            같은 여행에 도쿄의 테마파크도 넣는다면, 도쿄 디즈니랜드·디즈니씨는 USJ와 달리 2데이 패스포트가 없고 날짜마다 가격이
            다른 1데이 패스포트(어른 ¥8,900~12,400)를 파크별로 사야 합니다. 날짜별 가격과 예매 방법은{" "}
            <Link href="/ko/guides/attractions/tokyo-disney-tickets" style={linkStyle}>
              도쿄 디즈니랜드 티켓
            </Link>{" "}
            가이드에 정리했습니다.
          </p>
        </section>

        <KlookTripPrep
          label="파크 방문 전후"
          heading="USJ 스튜디오 패스와 함께 예약할 것"
          intro="스튜디오 패스는 입장권입니다. USJ 방문을 계획할 때는 입장권 외에도 숙소와 교통편, 모바일 데이터 등을 함께 준비하면 편리합니다. 아래 다섯 가지는 티켓과 같은 클룩 계정으로 예약할 수 있습니다."
          items={sameDayPrep}
        />

        <KlookTripPrep
          label="함께 예약할 것"
          heading="오사카 여행에 그 밖에 무엇을 예약할까?"
          intro="USJ에 쓰는 날은 하루입니다. 아래 세 가지는 같은 여행에서 보통 그 앞뒤로 필요한 것들이고, 첫 번째는 잘못된 이유로 사지 않도록 목록에 넣었습니다."
          items={tripPrep}
        />

        {/* 21 Nov 2026 (P01): the 5% Osaka sights and a 6.5% day tour, just before the FAQ. GA4 placement usj-highrate-faq. */}
        <div data-placement="usj-highrate-faq">
          <KlookTripPrep
            label="파크에 가지 않는 날"
            heading="파크에 가지 않는 날 예약할 오사카 명소"
            intro="오사카 주유패스를 사지 않는다면 오사카성과 우메다 스카이 빌딩은 입장권을 따로 사야 합니다. 두 곳을 하루에 도는 가이드 투어도 있습니다."
            items={highRateFaqPrep}
            adPlacement="usj-highrate-faq"
          />
        </div>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "오사카 숙소 추천 지역(2026): 노선과 공항 접근으로 비교(영어)" },
            { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "오사카 해유관 티켓(2026): 가격, 운영 시간, 입장 시간대(영어)" },
            { href: "/guides/attractions/things-to-do-osaka", title: "오사카 가볼 만한 곳(2026): 패스가 이득인 곳과 아닌 곳(영어)" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스(2026): 하루 ¥3,500, 살 만할까(영어)" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "오사카 출발 교토·나라 당일 투어(2026): 어떤 일정을 예약할까(영어)" },
            { href: "/ko/guides/transport/osaka-airport-transfer", title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "오사카 2일 일정(2026): 날짜별 동선과 예약할 것(영어)" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 시내 교통(2026): 지하철, 전철, IC 카드 정리(영어)" },
            { href: "/guides/attractions", title: "일본에서 즐길 거리 더 보기(영어)" },
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드 티켓(2026): 날짜 지정 예매와 랜드·씨 선택" },
            { href: "/ko/guides/transport/osaka-metro-pass", title: "오사카 메트로 1일권 2026: 엔조이 에코 카드 ¥820, 살 만할까" },
          ]}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="GetYourGuide의 USJ 티켓과 익스프레스 패스"
          intro="익스프레스 패스는 하루 수량이 정해져 있고 적힌 날짜에만 사용할 수 있어서, 원하는 패스가 이미 매진된 경우가 많습니다. GetYourGuide는 익스프레스 패스를 단독으로 팔고(다른 곳과 마찬가지로 파크 입장권은 포함되지 않습니다), 스튜디오 패스는 따로 팝니다. 위에서 날짜가 매진됐다면 여행 날짜를 바꾸기 전에 여기를 확인해 보세요."
          listings={[gygUsjExpressPass, gygUsj]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>USJ에서 대기 시간을 줄이세요</h2>
            <p className={styles.ctaBannerDesc}>
              입장용 스튜디오 패스를 온라인으로 사고, 날짜에 필요한 익스프레스 패스 버전을 더하세요. 하루 판매
              수량은 정해져 있고, 슈퍼 닌텐도 월드 입장 확약권이 포함된 버전이 가장 먼저 팔립니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={koUsjExpressPass.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                USJ 티켓과 패스 보기 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygUsjExpressPass} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
