import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import {
  iseFutamiBusTourOsaka,
  iseShrineOkageGuidedTour,
  jrKansaiAreaPass,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  naraHotels,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/transport/kintetsu-rail-pass, as of 2026-12-05 (task jtk-20261205-TR03).
// Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the same order. Every
// price, fare, date and source is the English page's (kintetsu.co.jp pass pages re-read 4 Dec
// 2026, AONIYOSHI fares 27 Nov 2026, fare tables 4 Nov 2026); nothing added and no first-hand
// claims.
// Title term: 긴테쓰 레일 패스 — Kintetsu's own Korean pass page (kintetsu.co.jp/foreign/korean/
// ticket/, heading "긴테쓰 레일 패스로 가는 나라・미에 여행") and 12go's Korean listing write it this
// way; livejapan.com/ko writes 긴테츠 레일 패스, so the description carries 긴테츠 too.
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/kintetsu-rail-pass";
const TITLE = "긴테쓰 레일 패스 2026: 1일, 2일, 5일권 가격과 살 만할까";
const H1 = "긴테쓰 레일 패스 2026: 1일, 2일, 5일권 가격과 살 만한 일정";
const DESC =
  "긴테쓰 레일 패스(긴테츠 패스)는 1day ¥1,900, 2day ¥3,700, 5day ¥4,900, 5day plus ¥6,700입니다. 특급권은 별도이고 JR 패스로는 탈 수 없습니다. 더 저렴해지는 일정을 계산했습니다.";

const CHECKED = dateLabel("2026-12-04", LOCALE);
const FARES_CHECKED = dateLabel("2026-11-04", LOCALE);
const KANSAI_CHECKED = dateLabel("2026-11-03", LOCALE);
const ISE_PASS_CHECKED = dateLabel("2026-11-28", LOCALE);
const LAST_CHECKED = "2026-12-04";
const AONI_CHECKED = dateLabel("2026-11-27", LOCALE);
const AONI_LAST_CHECKED = "2026-11-27";

const OFFICIAL_PASS_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const OFFICIAL_AONIYOSHI_URL = "https://www.kintetsu.co.jp/senden/aoniyoshi/";
const OFFICIAL_FARES_URL = "https://www.kintetsu.co.jp/gyoumu/kippu/pdf/kirotei_20260314.pdf";
const OFFICIAL_JRP_URL = "https://japanrailpass.net/en/use/conditions-for-use/";

const PASS_URL = klookFor(kintetsuRailPass.url, LOCALE);
const NARA_TOUR_URL = klookFor(kyotoNaraKiyomizuTour.url, LOCALE);
const KANSAI_PASS_URL = klookFor(jrKansaiAreaPass.url, LOCALE);
const ISE_TOUR_URL = klookFor(iseShrineOkageGuidedTour.url, LOCALE);
const ISE_BUS_URL = klookFor(iseFutamiBusTourOsaka.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const NARA_HOTELS_URL = klookFor(naraHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "클룩 eSIM 가격 보기 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 표 1: 패스 4종. 첫 줄이 요약입니다. */
const priceRows = [
  {
    pass: "요약",
    adult: "¥1,900~¥6,700",
    child: "성인의 절반",
    valid: "1일, 2일, 5일",
    zone: "1day/2day는 오사카, 나라, 교토. 5day/plus는 긴테쓰 전 노선이라 나고야와 이세시마도 포함",
    express: "특급권 별도 구매 필수",
    bus: "5day를 뺀 3종은 나라 교통 버스, 이세시마 지역 버스는 plus만",
  },
  {
    pass: "1day",
    adult: "¥1,900",
    child: "¥950",
    valid: "이용 당일 하루",
    zone: "오사카난바–긴테쓰나라, 교토–쓰쓰이, 나가타–이코마, 도리이마에–이코마산조",
    express: "별도: 난바–나라 ¥520, AONIYOSHI ¥520 + ¥210",
    bus: "나라 교통 버스: 나라 공원, 니시노쿄, 호류지",
  },
  {
    pass: "2day",
    adult: "¥3,700",
    child: "¥1,850",
    valid: "연속 2일",
    zone: "오사카부, 나라현, 교토부 내 긴테쓰 전 노선",
    express: "별도: 난바–교토 ¥920, AONIYOSHI ¥920 + ¥210",
    bus: "나라 교통 버스: 위 구간에 아스카, 무로, 야마노베노미치 추가",
  },
  {
    pass: "5day",
    adult: "¥4,900",
    child: "¥2,450",
    valid: "연속 5일",
    zone: "긴테쓰 전 노선과 이가 철도. 나고야, 이세, 시마까지 포함",
    express: "별도: 난바 또는 나고야–이세시 일반 좌석 ¥1,340, HINOTORI와 Shimakaze 프리미엄 좌석은 더 비쌈",
    bus: "없음",
  },
  {
    pass: "5day plus",
    adult: "¥6,700",
    child: "¥3,350",
    valid: "연속 5일",
    zone: "긴테쓰 전 노선과 이가 철도",
    express: "5day와 같이 항상 별도 승차권",
    bus: "나라 교통, 미에 교통, 도바시 가모메 버스(각 지정 구간)",
  },
];

/** 표 2: 이용 범위. */
const coverageRows = [
  {
    service: "요약",
    allowed: "긴테쓰 열차만",
    note: "패스 이용 범위 안의 보통열차와 급행열차는 추가 승차권 없이 탈 수 있습니다. 특급(AONIYOSHI, HINOTORI, Shimakaze 등)은 특급권을 따로 사야 합니다. JR, 오사카 메트로, 공항행 열차는 이용할 수 없습니다.",
  },
  {
    service: "긴테쓰 보통 열차, 급행",
    allowed: "✓ 패스 이용 범위 안",
    note: "긴테쓰는 급행(EXPRESS)과 보통(LOCAL)은 패스나 기본 운임 승차권만으로 탈 수 있다고 안내합니다. 이용 범위는 패스마다 다릅니다.",
  },
  {
    service: "특급 열차",
    allowed: "✗ 특급권 별도 구매",
    note: "긴테쓰는 패스만으로는 특급에 탈 수 없다고 안내합니다. 전 좌석 지정석이며 특급권을 따로 사야 합니다. 패스에는 기본 운임만 포함됩니다.",
  },
  {
    service: "관광 열차의 특별 좌석",
    allowed: "✗ 추가 요금",
    note: "Shimakaze, HINOTORI, Blue Symphony, AONIYOSHI는 모두 특급이라 같은 규칙이 적용되며, 프리미엄 좌석은 요금이 더 듭니다.",
  },
  {
    service: "이가 철도",
    allowed: "✓ 5day와 plus",
    note: "5일권 2종의 안내 페이지에 모두 나와 있습니다. 스캔하지 말고 역무원에게 미니 티켓 화면을 보여 주세요.",
  },
  {
    service: "케이블카",
    allowed: "✓ 명시된 구간",
    note: "긴테쓰의 디지털 티켓 안내에 미니 티켓 화면을 역무원에게 보여 주고 케이블카를 타는 방법이 나와 있습니다. 1day 이용 범위에는 도리이마에–이코마산조가 들어 있습니다.",
  },
  {
    service: "로프웨이",
    allowed: "✗ 이용 불가",
    note: "긴테쓰는 패스로 로프웨이를 탈 수 없다고 안내합니다. 그래서 5day plus로 고자이쇼 로프웨이 방면 버스는 탈 수 있지만, 로프웨이 자체는 탈 수 없습니다.",
  },
  {
    service: "버스",
    allowed: "◐ 패스마다 다름",
    note: "1day와 2day는 나라 교통 버스만 탈 수 있고, 5day는 버스를 탈 수 없습니다. 5day plus는 나라 교통, 미에 교통, 도바시 가모메 버스를 탈 수 있습니다.",
  },
  {
    service: "오사카 메트로, 교토 지하철, 한신 전철",
    allowed: "✗ 이용 불가",
    note: "직통 열차가 긴테쓰 노선을 벗어나면 마지막 긴테쓰 역(나가타, 오사카난바, 다케다)에서 내리거나, 출발역에서 일반 승차권을 사세요.",
  },
  {
    service: "JR 노선, 간사이 공항 열차",
    allowed: "✗ 이용 불가",
    note: "긴테쓰 전용 패스이므로 두 공항행 열차 모두 탈 수 없습니다. 공항까지 가는 교통편은 따로 준비하세요.",
  },
];

/** 표 3: 성인 운임, 긴테쓰 운임표 기준. */
const fareRows = [
  { journey: "요약", basic: "패스에 포함되는 운임", express: "항상 따로 내야 하는 요금", total: "패스가 없을 때" },
  { journey: "오사카난바 → 긴테쓰나라", basic: "¥680", express: "¥520", total: "¥1,200" },
  { journey: "교토 → 긴테쓰나라", basic: "¥760", express: "¥520", total: "¥1,280" },
  { journey: "오사카난바 → 교토", basic: "¥1,140", express: "¥920", total: "¥2,060" },
  { journey: "오사카난바 → 이세시", basic: "¥2,170", express: "¥1,340", total: "¥3,510" },
  { journey: "오사카난바 → 가시코지마", basic: "¥2,770", express: "¥1,640", total: "¥4,410" },
  { journey: "교토 → 이세시", basic: "¥2,430", express: "¥1,640", total: "¥4,070" },
  { journey: "긴테쓰나고야 → 이세시", basic: "¥1,740", express: "¥1,340", total: "¥3,080" },
  { journey: "긴테쓰나고야 → 가시코지마", basic: "¥2,370", express: "¥1,640", total: "¥4,010" },
  { journey: "오사카난바 → 긴테쓰나고야", basic: "¥2,860", express: "¥1,930", total: "¥4,790" },
];

/** 표 4: 기본 운임 기준 비교. 특급 요금은 패스와 상관없이 내므로 넣지 않습니다. */
const worthRows = [
  {
    plan: "요약",
    sum: "단순 왕복 1회는 대부분 개별 승차권이 더 저렴하고, 2개 구간을 연이어 이동하면 대부분 패스가 더 저렴",
    pass: "모든 패스",
    verdict: "기본 운임을 더해 보세요",
  },
  { plan: "오사카 ⇄ 나라 왕복", sum: "¥680 × 2 = ¥1,360", pass: "1day ¥1,900", verdict: "✗ 패스가 ¥540 더 비쌈" },
  { plan: "교토 ⇄ 나라 왕복", sum: "¥760 × 2 = ¥1,520", pass: "1day ¥1,900", verdict: "✗ 패스가 ¥380 더 비쌈" },
  {
    plan: "하루에 오사카 → 나라 → 교토 → 오사카",
    sum: "¥680 + ¥760 + ¥1,140 = ¥2,580",
    pass: "1day ¥1,900",
    verdict: "✓ ¥680 절약",
  },
  {
    plan: "위 순환 일정에 다음 날 오사카–나라 왕복 추가",
    sum: "¥2,580 + ¥1,360 = ¥3,940",
    pass: "2day ¥3,700",
    verdict: "✓ ¥240 절약",
  },
  {
    plan: "교토 → 이세시, 이세시 → 오사카난바",
    sum: "¥2,430 + ¥2,170 = ¥4,600",
    pass: "5day ¥4,900",
    verdict: "✗ 패스가 ¥300 더 비쌈",
  },
  {
    plan: "교토 → 이세시 → 오사카난바에 오사카–나라 왕복 추가",
    sum: "¥4,600 + ¥1,360 = ¥5,960",
    pass: "5day ¥4,900",
    verdict: "✓ ¥1,060 절약",
  },
  { plan: "오사카 ⇄ 이세시 왕복", sum: "¥2,170 × 2 = ¥4,340", pass: "5day ¥4,900", verdict: "✗ 패스가 ¥560 더 비쌈" },
  { plan: "오사카 ⇄ 가시코지마 왕복", sum: "¥2,770 × 2 = ¥5,540", pass: "5day ¥4,900", verdict: "✓ ¥640 절약" },
  { plan: "나고야 ⇄ 이세시 왕복", sum: "¥1,740 × 2 = ¥3,480", pass: "5day ¥4,900", verdict: "✗ 패스가 ¥1,420 더 비쌈" },
  { plan: "나고야 ⇄ 가시코지마 왕복", sum: "¥2,370 × 2 = ¥4,740", pass: "5day ¥4,900", verdict: "✗ 패스가 ¥160 더 비쌈" },
  {
    plan: "오사카 → 이세시 → 나고야에 오사카–나라 왕복 추가",
    sum: "¥2,170 + ¥1,740 + ¥1,360 = ¥5,270",
    pass: "5day ¥4,900",
    verdict: "✓ ¥370 절약",
  },
];

/** 표 5: 나라에 갈 때 긴테쓰와 JR 비교. */
const compareRows = [
  {
    item: "추천",
    kintetsu: "난바 숙소, 나라, 이세, 요시노",
    jr: "간사이 공항 도착, 또는 JR 위주의 여행",
  },
  {
    item: "가격",
    kintetsu: "1일 ¥1,900, 또는 오사카난바 출발 편도 ¥680",
    jr: `1일 ¥2,700~4일 ¥6,700, ${KANSAI_CHECKED} 확인`,
  },
  {
    item: "나라의 역",
    kintetsu: "긴테쓰나라역. 두 역 중 나라 공원까지 걸어서 더 가깝습니다",
    jr: "JR 나라역. 나라 공원에서 조금 더 멉니다",
  },
  {
    item: "교토에서 나라까지",
    kintetsu: "특급으로 약 34분(패스에 포함되지 않는 추가 요금)",
    jr: "JR 쾌속으로 약 41분",
  },
  {
    item: "간사이 공항",
    kintetsu: "이용 불가",
    jr: "하루카를 탈 수 있습니다",
  },
  {
    item: "나라의 버스",
    kintetsu: "1day, 2day, 5day plus는 나라 교통 버스 이용 가능, 5day는 불가",
    jr: "이용 불가",
  },
  {
    item: "이세 신궁",
    kintetsu: "5day(¥4,900)와 5day plus로 이세시, 도바, 가시코지마까지",
    jr: `이용 불가. JR의 이세·구마노·와카야마 지역 관광 패스는 5일 ¥16,500, ${ISE_PASS_CHECKED} 확인`,
  },
  {
    item: "그 밖의 범위",
    kintetsu: "5일권은 이세, 시마, 나고야",
    jr: "고베, 히메지 등 JR 서일본의 간사이 지역",
  },
];

/** 표 6: AONIYOSHI, 성인, 트윈 시트를 2명이 이용할 때 1인당. */
const aoniyoshiRows = [
  { journey: "요약", basic: "패스에 포함", express: "별도 지불", special: "별도 지불", withPass: "¥730~¥1,130" },
  { journey: "오사카난바 ⇄ 긴테쓰나라", basic: "¥680", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "교토 ⇄ 긴테쓰나라", basic: "¥760", express: "¥520", special: "¥210", withPass: "¥730" },
  { journey: "오사카난바 ⇄ 교토", basic: "¥1,140", express: "¥920", special: "¥210", withPass: "¥1,130" },
];

const buySteps = [
  {
    title: "온라인 또는 해외 여행사에서 구매하기",
    desc: `긴테쓰는 이 패스를 디지털 티켓으로 24시간 온라인 판매하며, 클룩 같은 해외 여행사에서도 판매합니다. 예약 1건당 최대 4장까지 살 수 있습니다. ${FARES_CHECKED} 확인.`,
  },
  {
    title: "따로 수령할 필요 없음",
    desc: "패스는 스마트폰에 표시되는 QR 코드형 승차권이라 매표소에서 종이 승차권을 받을 필요가 없습니다. 긴테쓰에서 산 패스는 바우처를 통해 웹 브라우저에서 열고, 클룩 블로그는 앱에서 이용을 시작하는 방법을 안내합니다. 상품 페이지에 다른 안내가 있으면 바우처의 안내를 따르세요.",
  },
  {
    title: "180일 안에 이용 시작, 이용 당일 활성화하기",
    desc: "긴테쓰는 구매 후 180일 안에 이용을 시작해야 한다고 안내합니다. 첫날 Activate Tickets를 누르세요. 활성화는 취소할 수 없고, 미니 티켓 1장을 활성화하면 나머지 티켓도 모두 활성화됩니다.",
  },
  {
    title: "개찰구에서는 실시간 화면을 스캔하기",
    desc: "QR 코드가 5분마다 바뀌므로 캡처한 화면은 쓸 수 없고 인터넷 연결이 필요합니다. 브라우저의 자동 번역 기능과 다크 모드는 꺼 두세요. 일행이 스마트폰 1대를 함께 쓴다면 다른 사람이 먼저 개찰구를 통과하고 스마트폰을 가진 사람이 마지막에 통과합니다.",
  },
  {
    title: "특급 좌석은 따로 예매하기",
    desc: "긴테쓰 웹사이트나 특급권 매표소, 발매기에서 예매합니다. 특급권만 따로 사고 기본 운임은 패스로 낼 수 있습니다. 웹사이트에서 산 특급권은 그 사이트에서 변경합니다.",
  },
  {
    title: "여권 지참하기",
    desc: "패스는 단기 체류 자격으로 입국한 외국인 여행자용이며 양도할 수 없습니다. 긴테쓰는 여권 제시 요청에 대비해 여권을 지참하라고 안내합니다. 클룩 상품 페이지에는 일본 여권 소지자와 일본 거주자는 이용할 수 없다고 나와 있습니다.",
  },
  {
    title: "결제 전에 환불 규정 확인하기",
    desc: "긴테쓰의 이용 조건에 따르면 온라인이나 여행사에서 산 패스는 역 매표소에서 환불할 수 없고, 열차 지연으로도 환불되지 않습니다. 활성화는 취소할 수 없습니다. 클룩에서 샀다면 상품 페이지의 취소 규정이 적용됩니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "긴테쓰 레일 패스는 얼마인가요?",
    a: `12세 이상 성인 기준 1day ¥1,900, 2day ¥3,700, 5day ¥4,900, 5day plus ¥6,700입니다. 6~11세 어린이는 ¥950, ¥1,850, ¥2,450, ¥3,350이고 6세 미만 유아는 무료입니다. 4종 모두 특급권은 별도입니다. ${CHECKED}에 kintetsu.co.jp에서 확인했습니다.`,
  },
  {
    q: "나라와 교토에 갈 때 긴테쓰 레일 패스가 더 저렴한가요?",
    a: "왕복을 두 번 이상 할 때만 그렇습니다. 오사카난바–나라 왕복은 ¥1,360, 교토–나라 왕복은 ¥1,520으로 둘 다 1day ¥1,900보다 쌉니다. 하루에 오사카 → 나라 → 교토 → 오사카 순서로 돌면 기본 운임이 ¥2,580이라 ¥680을 아낄 수 있습니다. 특급 요금은 패스에 포함되지 않으므로 이 계산에는 기본 운임만 넣었습니다.",
  },
  {
    q: "JR 패스로 긴테쓰를 탈 수 있나요?",
    a: "아니요. JAPAN RAIL PASS는 JR 그룹의 패스이고, 이용 조건에는 JR 이외 회사의 노선은 운임을 따로 내야 한다고 나와 있습니다. 예외로 명시된 일부 JR 이외 노선에도 긴테쓰는 포함되지 않습니다. JR 간사이 패스로도 긴테쓰는 탈 수 없습니다. JR 패스가 있다면 교토에서 JR 나라선을 타고 JR 나라역으로 가면 됩니다.",
  },
  {
    q: "긴테쓰 레일 패스에 긴테쓰 특급이 포함되나요?",
    a: "아니요. 4종 모두 기본 운임만 포함하므로 특급권을 따로 사야 합니다. 일반 좌석 기준 오사카난바–나라 ¥520, 오사카난바–교토 ¥920, 이세시까지 ¥1,340입니다. JR 패스로도 탈 수 없습니다. 관광 열차 AONIYOSHI는 특별차량권도 필요하며, 트윈 시트를 2명이 이용할 때 성인 1인당 오사카난바 또는 교토–긴테쓰나라 ¥520 + ¥210 = ¥730, 오사카난바–교토 ¥920 + ¥210 = ¥1,130입니다. 원칙적으로 목요일을 제외하고 매일 운행합니다.",
  },
  {
    q: "나라와 이세에 갈 때 긴테쓰 레일 패스와 JR 간사이 패스 중 무엇이 나은가요?",
    a: "이세에 간다면 긴테쓰 레일 패스 5day나 5day plus입니다. JR 간사이 패스는 이세까지 갈 수 없고, 긴테쓰의 1day와 2day는 오사카, 나라, 교토 지역 안에서만 이용할 수 있습니다. 나고야–이세시 단순 왕복은 기본 운임 ¥3,480, 오사카난바–이세시 왕복은 ¥4,340으로 둘 다 ¥4,900인 패스보다 싸므로, 가시코지마까지 가거나 다른 날 일정을 더할 때만 패스가 더 저렴합니다. 이세시까지 특급을 타면 편도당 ¥1,340이 추가됩니다.",
  },
];

const tours = [
  withKlookLocale(kintetsuRailPass, LOCALE, {
    title: "긴테쓰 레일 패스(1일, 2일, 5일, plus)",
    desc: "클룩에서 판매하는 디지털 패스로 오사카, 나라, 교토, 나고야, 미에의 긴테쓰 열차에 유효합니다. 특급열차를 타려면 특급권을 따로 사야 합니다",
  }),
  withKlookLocale(kyotoNaraKiyomizuTour, LOCALE, {
    title: "교토, 나라 1일 투어: 기요미즈데라, 후시미 이나리, 나라 공원",
    desc: "하루 동안 사찰과 신사를 중심으로 둘러보는 투어로, 오사카나 교토에서 출발합니다",
  }),
  withKlookLocale(iseShrineOkageGuidedTour, LOCALE, {
    title: "이세 신궁, 오카게요코초 가이드 투어",
    desc: "이세에 도착한 뒤 신궁과 오카게요코초를 가이드와 함께 둘러봅니다. 이동은 패스로 하고, 현지 관광은 투어로 즐길 수 있습니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "긴테쓰 레일 패스" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function KoKintetsuRailPassPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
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
            오사카, 나라, 교토, 나고야, 이세시마의 긴테쓰 열차를 이용하는 디지털 패스 4종입니다. 각 패스의 가격과, 어떤 일정이면 개별 승차권보다 저렴한지 운임으로 계산했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED} 가격 확인`, "긴테쓰 공식 수치", "개별 승차권과 비교 계산"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1day / 2day</p>
                <p className={styles.verdictStatValue}>¥1,900 / ¥3,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>5day / 5day plus</p>
                <p className={styles.verdictStatValue}>¥4,900 / ¥6,700</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>초등학생(어린이, 6~11세)</p>
                <p className={styles.verdictStatValue}>성인의 절반</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>특급</p>
                <p className={styles.verdictStatValue}>특급권 별도</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>긴테쓰 레일 패스</strong>는 성인 1인 <strong>1일 ¥1,900</strong>, <strong>2일 ¥3,700</strong>, <strong>5일 ¥4,900</strong>, <strong>5day plus ¥6,700</strong>입니다(어린이 ¥950~¥3,350). {CHECKED}에 kintetsu.co.jp에서 확인했습니다. 특급권은 항상 별도로 사야 하고(오사카난바–나라 ¥520), <strong>JR 패스로는 긴테쓰를 탈 수 없으므로</strong> JR 패스 소지자는 교토–긴테쓰나라 운임 ¥760을 따로 내거나 JR 열차로 JR 나라역까지 이동합니다.
            </p>
            <p className={styles.verdictText}>
              1day와 2day는 오사카, 나라, 교토의 긴테쓰 노선에서 이용할 수 있고, 5일권 2종은 나고야와 이세시마까지 갈 수 있습니다. 하루에 오사카, 나라, 교토를 도는 것처럼(운임 ¥2,580) 2개 구간을 연이어 이동하면 패스가 더 저렴하고, 나라 단순 왕복(¥1,360)이라면 개별 승차권이 더 저렴합니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 긴테쓰 레일 패스 보기 →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                나라 가이드 투어 보기 →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Next step: the localized counterpart of the English page's <NextStepCards set={...} />. */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>QR 코드형 승차권에 쓸 모바일 데이터와 패스 준비</h2>
          <p className={styles.bodyText}>패스를 사용하면 5분마다 바뀌는 QR 코드가 스마트폰 화면에 표시되므로, 개찰구를 통과할 때 스마트폰이 인터넷에 연결되어 있어야 합니다.</p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>eSIM</span>
              <span className={styles.sameDayTitle}>{"클룩 일본 eSIM"}</span>
              <span className={styles.sameDayWhy}>개찰구에서는 캡처한 화면을 쓸 수 없으므로 여행 내내 모바일 데이터를 켜 두세요.</span>
              <span className={styles.sameDayCta}>클룩 eSIM 요금제 보기 →</span>
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>철도 패스</span>
              <span className={styles.sameDayTitle}>{"긴테쓰 레일 패스(1일, 2일, 5일)"}</span>
              <span className={styles.sameDayWhy}>1day와 2day는 오사카, 나라, 교토, 5일권은 나고야와 이세시마까지 이용할 수 있습니다.</span>
              <span className={styles.sameDayCta}>긴테쓰 레일 패스 확인 →</span>
            </KlookLink>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>숙소</span>
              <span className={styles.sameDayTitle}>{"난바 호텔"}</span>
              <span className={styles.sameDayWhy}>나라행 긴테쓰 열차는 오사카난바에서 출발합니다.</span>
              <span className={styles.sameDayCta}>클룩에서 호텔 보기 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            위 링크는 클룩으로 연결되며, 클룩이 저희에게 수수료를 지급하더라도 여행자에게 추가 비용은 발생하지 않습니다. 가격과 예약 가능 여부는 클룩 기준이므로 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스는 얼마인가요?</h2>
          <p className={styles.bodyText}>
            패스는 4종이며, 가장 큰 차이는 이용 범위입니다. 1day와 2day는 오사카, 나라, 교토 주변에서만, 5일권은 나고야, 이세, 시마까지 이용할 수 있습니다. 성인은 12세 이상, 어린이는 6~11세이고 6세 미만 유아는 무료입니다.
          </p>
          <Table head={["패스", "성인", "어린이", "이용 기간", "긴테쓰 이용 범위", "특급, AONIYOSHI", "버스"]}>
            {priceRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.zone}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.bus}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            각 패스에는 약 40곳(1day, 2day) 또는 약 70곳(5일권)의 시설 특전이 있으며, 시설마다 1회 이용할 수 있습니다. 특급 요금은 성인 일반석 기준이며, 긴테쓰 운임표를 참고했습니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}(가격), {AONI_LAST_CHECKED}(AONIYOSHI 요금).{" "}
            <a href={OFFICIAL_PASS_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_PASS_URL}</a>,{" "}
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              긴테쓰 레일 패스 예매하기(1일, 2일, 5일) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 범위</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스로 무엇을 탈 수 있나요?</h2>
          <Table head={["교통수단", "패스 이용", "설명"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            긴테쓰의 패스, 이용 조건, 디지털 티켓, FAQ 페이지에서 {FARES_CHECKED}에 확인했고, 가격과 특급 규칙은 {CHECKED}에 다시 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>특급</span>
          <h2 className={styles.sectionTitle}>긴테쓰 특급도 이용할 수 있나요?</h2>
          <p className={styles.bodyText}>
            아니요. 긴테쓰 레일 패스로도 JR 패스로도 긴테쓰 특급은 탈 수 없으므로 특급권을 삽니다(오사카난바–나라 ¥520, 오사카난바–교토 ¥920, 이세시까지 ¥1,340). 긴테쓰 안내에 따르면 패스만으로는 특급에 탈 수 없으며, 특급은 전 좌석 지정석입니다. 기본 운임은 패스에 포함되고, 아래 표 세 번째 열의 요금을 추가로 내면 됩니다. 급행과 보통 열차는 추가 요금이 없습니다. 그래서 일정마다 따져 볼 것은 패스로 탈 수 있는지가 아니라, 특급 요금을 더 낼 만큼 이동 시간이 줄어드는지입니다.
          </p>
          <p className={styles.bodyText}>
            특급권만 따로 온라인에서 좌석을 골라 사거나, 역 매표소나 발매기에서 살 수 있습니다. 온라인으로 산 특급권은 탑승 열차를 3번까지 무료로 바꿀 수 있습니다. 그 밖의 방법으로 산 특급권은 출발 전에 1번만 변경할 수 있습니다. 환불은 열차 출발 전에만 가능하며 환불 수수료가 차감됩니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>AONIYOSHI</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스로 AONIYOSHI를 탈 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            네, 다만 성인 1인당 ¥730~¥1,130의 추가 요금을 내야 합니다. AONIYOSHI는 오사카난바, 긴테쓰나라, 교토를 잇는 관광 특급이라, 패스가 기본 운임을 대신하고 특급권과 특별차량권을 삽니다. 원칙적으로 목요일을 제외하고 매일 운행하며, 긴테쓰는 이 열차와 다른 특급을 갈아타며 이용하는 특급권을 판매하지 않습니다.
          </p>
          <Table head={["구간", "기본 운임", "특급 요금", "특별차량 요금", "패스 소지 시 추가 금액"]}>
            {aoniyoshiRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.special}</td>
                <td className={styles.tdPrice}>{row.withPass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            성인 1인 기준이며 트윈 시트를 2명이, 살롱 시트를 3~4명이 이용할 때의 금액입니다. 어린이는 절반이며 ¥10 단위로 올림합니다. 트윈 시트를 혼자 이용하면 어린이 특급권과 특별차량권을 1장씩 더 사야 합니다. 긴테쓰 AONIYOSHI 페이지에서 {AONI_CHECKED}에 확인했습니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {AONI_LAST_CHECKED}.{" "}
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 패스</span>
          <h2 className={styles.sectionTitle}>JR 패스로 긴테쓰를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            아니요. JAPAN RAIL PASS는 JR 그룹의 패스이고, 이용 조건에는 JR 이외 회사의 노선은 운임을 따로 내야 한다고 나와 있습니다. 예외로 명시된 일부 JR 이외 노선에도 긴테쓰는 포함되지 않습니다. JR 간사이 패스로도 긴테쓰는 탈 수 없습니다.{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>
              JR 패스(영어)
            </Link>
            가 있다면 교토에서 JR 나라선을 타고 JR 나라역으로 가거나, 교토–긴테쓰나라 긴테쓰 운임 ¥760을 내세요.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}.{" "}
            <a href={OFFICIAL_JRP_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_JRP_URL}</a>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>살 만할까</span>
          <h2 className={styles.sectionTitle}>나라와 교토에 갈 때 긴테쓰 레일 패스는 살 만한가요?</h2>
          <p className={styles.bodyText}>
            2개 이상의 구간을 연이어 이동할 때만 그렇습니다. 오사카–나라 단순 왕복(¥1,360)이나 교토–나라 왕복(¥1,520)은 1day ¥1,900보다 싸고, 하루에 오사카, 나라, 교토를 돌면(¥2,580) ¥680을 아낍니다. 여행하는 날 이용할 구간의 기본 운임을 더해 보세요. 특급 요금은 패스가 있든 없든 내야 하므로 이 계산에서 뺐습니다. 아래 운임은 모두 성인 편도이며 긴테쓰 운임표 기준입니다. 어린이 운임은 성인 운임의 절반을 ¥10 단위로 올림한 금액입니다.
          </p>
          <Table head={["구간(편도)", "기본 운임", "특급 요금", "합계"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.basic}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.express}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.total}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            긴테쓰 특급 운임표 기준이며, {FARES_CHECKED}에 2026년 3월 14일 기준 운임표와 대조했습니다. 오사카난바, 교토, 나라 구간은 {AONI_CHECKED}에 긴테쓰 AONIYOSHI 운임표에서 다시 확인했고 변동이 없었습니다. 특급 요금은 일반 좌석 기준이며 프리미엄 좌석은 더 비쌉니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {AONI_LAST_CHECKED}(오사카, 교토, 나라 운임), 2026-11-04(이세, 나고야 운임).{" "}
            <a href={OFFICIAL_AONIYOSHI_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_AONIYOSHI_URL}</a>,{" "}
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener noreferrer">{OFFICIAL_FARES_URL}</a>
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["여행 일정", "기본 운임 합계", "패스", "판단"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>정리:</strong> 단순 왕복 1회로는 대부분 패스가 더 비싸고, 2개 구간을 연이어 이동하면 대부분 더 저렴합니다. 시설 혜택과 버스 이용으로 차이가 역전될 수도 있지만, 버스 운임은 확인하지 못해 이 계산에서 뺐습니다. 그래서 <strong>5day plus</strong>는 표에 없습니다. 5day보다 ¥1,800 비싸므로 이세, 도바, 시마 지역에서 버스를 여러 번 탈 때만 구매할 만합니다. 버스를 타는 날의 운임을 먼저 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              긴테쓰 레일 패스 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스와 JR 간사이 패스, 나라와 이세에는 무엇이 나은가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            이세에 간다면 긴테쓰 레일 패스 5day(¥4,900)입니다. JR 간사이 패스는 이세까지 갈 수 없고, JR의{" "}
            <Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={linkStyle}>
              이세·구마노·와카야마 지역 관광 패스(영어)
            </Link>
            (¥16,500)는 기이반도를 일주하는 일정에 맞습니다. 나라만 당일치기로 다녀온다면 두 패스 모두 사지 말고 편도 승차권 2장을 사세요. 패스가 필요한 일정이라면 숙소 위치와 도착 공항을 기준으로 고르세요. 난바에 묵는다면 긴테쓰, 간사이 공항에 도착한다면 하루카가 포함된{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>
              JR 간사이 패스
            </Link>
            가 더 낫습니다. 예전에 긴테쓰, 한큐, 게이한을 함께 이용할 수 있었던 사철 패스{" "}
            <Link href="/guides/transport/kansai-thru-pass" hrefLang="en" style={linkStyle}>
              간사이 스루 패스(영어)
            </Link>
            는 판매가 끝났고, 후속 상품은 KANSAI RAILWAY PASS LITE(2일 ¥5,200)입니다.
          </p>
          <Table head={["", "긴테쓰 레일 패스", "JR 간사이 패스"]}>
            {compareRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.kintetsu}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.jr}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            교토–나라 소요 시간은 나라 공식 관광 가이드 기준이며{" "}
            <Link href="/guides/attractions/japan-first-time-itinerary" hrefLang="en" style={textLink}>
              일본 첫 여행 일정(영어)
            </Link>
            에서 쓴 것과 같습니다. 나라에 도착한 뒤의 반나절, 하루 일정은{" "}
            <Link href="/guides/attractions/nara-day-trip" hrefLang="en" style={textLink}>
              교토, 오사카 출발 나라 당일치기(영어)
            </Link>
            를 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              긴테쓰 레일 패스 보기 →
            </KlookLink>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 간사이 패스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>이세시마</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스로 이세에 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 5일권 2종으로 갈 수 있습니다. 1day와 2day로는 갈 수 없습니다. 이세시까지 기본 운임은 오사카난바에서 편도 ¥2,170, 긴테쓰나고야에서 ¥1,740이고, 특급열차를 타려면 특급 요금 ¥1,340을 더 내야 합니다. 단순 왕복으로는 ¥4,900 패스가 더 비싸지만, 가시코지마까지 가거나 이세에서 나고야로 이동하는 일정에 나라 일정을 하루 더하면 패스가 더 저렴합니다.
          </p>
          <p className={styles.bodyText}>
            일정을 직접 짜기 번거롭다면 이세 현지는 가이드 투어로, 이동까지 포함하려면 버스 투어로 대신할 수 있습니다. 아래 버스 투어는 일본어로 진행되며 통역 기기가 제공됩니다. 최소 출발 인원은 20명입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ISE_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              이세 가이드 투어 →
            </KlookLink>
            <KlookLink href={ISE_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              오사카 출발 이세 버스 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>구매</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스는 어디서 받나요?</h2>
          <p className={styles.bodyText}>따로 받을 필요가 없습니다. 구매부터 이용까지의 순서는 다음과 같습니다.</p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              긴테쓰 레일 패스 보기 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            개찰구에서 실시간 QR 코드를 스캔해야 하고 캡처한 화면은 쓸 수 없으므로, 이 패스를 쓸 때는 모바일 데이터가 특히 중요합니다. 다른 선택지는{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={textLink}>
              일본 eSIM 추천
            </Link>
            에서 비교했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>숙소</span>
          <h2 className={styles.sectionTitle}>긴테쓰 레일 패스를 쓰려면 어디에 묵어야 하나요?</h2>
          <p className={styles.bodyText}>
            난바를 추천합니다. 나라행 열차가 출발하는 오사카난바역이 있고, 긴테쓰 노선과 오사카 메트로가 연결되는 곳입니다. 사찰을 아침 일찍 둘러보고 싶다면 나라에서 하룻밤 묵는 것도 좋습니다. 지역별 비교는{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              오사카 숙소 지역 가이드(영어)
            </Link>
            에 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              난바 호텔 →
            </KlookLink>
            <KlookLink href={NARA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              나라 호텔 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            긴테쓰 노선으로 갈 수 있는 미에현의 테마파크 2곳:{" "}
            <Link href="/guides/attractions/shima-spain-village-tickets" hrefLang="en" style={linkStyle}>시마 스페인 마을(영어)</Link>(긴테쓰로 우가타역, 그다음 버스),{" "}
            <Link href="/guides/attractions/nagashima-spa-land-tickets" hrefLang="en" style={linkStyle}>나가시마 스파랜드(영어)</Link>.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            긴테쓰 도바역 근처의{" "}
            <Link href="/guides/attractions/toba-aquarium-tickets" hrefLang="en" style={linkStyle}>도바 수족관(영어)</Link>은 성인 입장료가 ¥2,800이며 매일 9:30~17:00 운영합니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            긴테쓰 노선 주변 명소 입장권 2가지: 도바역 근처의{" "}
            <Link href="/guides/attractions/mikimoto-pearl-island-tickets" hrefLang="en" style={linkStyle}>미키모토 진주섬(영어)</Link>(¥1,650)과 우에노시역 근처의{" "}
            <Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={linkStyle}>이가류 닌자 박물관(영어)</Link>(¥1,000).
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="패스와 함께 예약하면 좋은 상품"
          intro="열차 이동은 패스로 하고, 목적지에서의 일정은 아래 상품으로 준비할 수 있습니다. 여행 날짜에 적용되는 가격은 상품 페이지에서 확인하세요."
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/nara-day-trip", title: "나라 당일치기 2026(영어)" },
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
            { href: "/guides/transport/kansai-thru-pass", title: "간사이 스루 패스 2026: 판매 종료와 대체 패스(영어)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "오사카 2일 여행 일정(영어)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "오사카, 교토 3일 여행 일정(영어)" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 교통 가이드(영어)" },
            { href: "/ko/guides/transport/hokuriku-arch-pass", title: "JR 호쿠리쿠 아치 패스 2026 가격 ¥35,000·살 만할까" },
            { href: "/guides/transport", title: "일본 교통 가이드 더 보기(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>2개 구간을 연이어 이동하면 패스가 더 저렴합니다</h2>
            <p className={styles.ctaBannerDesc}>
              오사카, 나라, 교토는 하루 ¥1,900, 이세와 나고야까지는 5일 ¥4,900입니다. 나라만 한 번 왕복한다면 편도 승차권 2장을 사세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                긴테쓰 레일 패스 보기 →
              </KlookLink>
              <KlookLink href={NARA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                나라 가이드 투어 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
