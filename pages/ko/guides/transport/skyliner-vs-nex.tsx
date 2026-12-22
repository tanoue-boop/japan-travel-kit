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
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  keiseiSkylinerUrl,
  luggageDeliveryCards,
  naritaExpressRoundTripUrl,
  skylinerVsNexSameDayCards,
  skylinerVsNexSameDayPrep,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Korean edition of /guides/transport/skyliner-vs-nex, as of 2026-12-14 (task jtk-20261214-TR02).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every fare,
// time, date and source is the English page's (keisei.co.jp, jreast.co.jp, japanrailpass.net,
// limousinebus.co.jp); nothing added. Title terms: 스카이라이너 vs 나리타 익스프레스(N'EX) 비교 and
// 나리타공항 도쿄 시내 가는법, as Naver and Google Korea results write them.
// Klook ad id: data/klook-adids.json had no spare on 14 Dec 2026, so the page publishes on ?aid=119070.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/skyliner-vs-nex";
// 21 Dec 2026 (task jtk-20261221-C01, 1st title change): the landing query 스카이라이너 나리타익스프레스
// 비교 leads the title, H1 and breadcrumb (Google showed the result as "일본 여행 준비 가이드 / …"), with
// both one-way fares in the title. Fares as re-read for the English and zh-tw editions on 21 Dec 2026.
const TITLE = "스카이라이너 나리타익스프레스 비교 2026: ¥2,580 vs ¥3,140";
const H1_LINE = "스카이라이너 나리타익스프레스 비교 2026:";
const H1_REST = "¥2,580 vs ¥3,140";
const DESC =
  "스카이라이너 나리타익스프레스 비교: 우에노·아사쿠사는 스카이라이너 ¥2,580·41분, 도쿄역·신주쿠·시부야는 N'EX ¥3,140~·53분. 왕복은 ¥4,500 vs ¥5,200.";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const SKYLINER_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED = dateLabel(NEX_CHECKED_ISO, LOCALE);
const BUS_CHECKED = dateLabel("2026-10-22", LOCALE);
const KEISEI_TICKET_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php";
const KEISEI_DISCOUNT_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/tickets/coupon.php";
const JR_NEX_TICKETS_URL = "https://www.jreast.co.jp/en/multi/nex/tickets/";

const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;

const compareRows = [
  {
    feature: "숙소가 이 근처라면",
    skyliner: "우에노와 닛포리까지는 환승 없이, 아사쿠사 등 도쿄 동부 지역까지는 간단한 환승 한 번으로",
    nex: "도쿄역, 시나가와, 시부야, 신주쿠, 요코하마는 환승 없이, JR 패스로 추가 요금 없이 탈 수 있음",
  },
  { feature: "운영사", skyliner: "게이세이 전철(민영 철도)", nex: "JR 동일본" },
  {
    feature: "성인 편도 요금",
    skyliner: "¥2,580(운임 ¥1,280 + 스카이라이너 특급 요금 ¥1,300), IC 카드 이용 시 ¥2,567",
    nex: "도쿄 ¥3,140, 시나가와·시부야·신주쿠 ¥3,330, 요코하마 ¥4,480(일반실)",
  },
  {
    feature: "외국인 여행객 대상 할인",
    skyliner: "온라인 스카이라이너 할인 티켓: 편도 ¥2,310, 왕복 ¥4,500",
    nex: "N'EX 도쿄 왕복 티켓: 14일 이내 왕복 2회 이용 ¥5,200(외국 여권 소지자)",
  },
  {
    feature: "공식 안내 기준 최단 소요 시간",
    skyliner: "제2·3터미널 → 닛포리 36분, 우에노까지 41분",
    nex: "나리타공항 → 도쿄역 53분",
  },
  {
    feature: "환승 없이 갈 수 있는 역",
    skyliner: "닛포리역, 게이세이우에노역만",
    nex: "도쿄, 시나가와, 시부야, 신주쿠, 오후나행 열차는 무사시코스기, 요코하마, 도쓰카, 오후나",
  },
  {
    feature: "운행 편수",
    skyliner: "1시간에 3편(게이세이)",
    nex: "확인한 JR 동일본 페이지에는 없음. 예매할 때 시각표를 확인하세요",
  },
  {
    feature: "좌석",
    skyliner: "전석 지정석",
    nex: "지정석 또는 같은 요금으로 일반실의 빈 좌석을 이용할 수 있는 좌석 미지정권",
  },
  {
    feature: "큰 짐",
    skyliner: "모든 차량에 수하물 보관 공간(폭 1.52m)과 카메라 설치",
    nex: "대형 수하물 보관 공간(예약 불가, 선착순 이용) 및 짐 선반",
  },
  { feature: "무료 Wi-Fi", skyliner: "있음(KEISEI FREE Wi-Fi)", nex: "있음" },
  { feature: "전원 콘센트", skyliner: "모든 좌석", nex: "모든 좌석" },
  {
    feature: "JR 패스",
    skyliner: "이용 불가. 사철이므로 요금 전액을 별도로 지불해야 함",
    nex: "이용 가능. 일반실 지정석을 추가 요금 없이 이용",
  },
  { feature: "예매 시작일", skyliner: "승차일 1개월 전부터", nex: "승차일 1개월 전부터" },
];

const alternativeRows = [
  {
    option: "게이세이 스카이라이너",
    time: "닛포리 36분, 우에노 41분",
    fare: "¥2,580(온라인 할인 ¥2,310)",
    note: "도쿄 동부 지역까지 가장 빠르게 이동할 수 있으며 좌석이 보장됨",
    checked: CHECKED,
  },
  {
    option: "나리타 익스프레스(N'EX)",
    time: "도쿄역까지 최단 53분",
    fare: "도쿄 ¥3,140, 신주쿠·시부야 ¥3,330, 왕복 ¥5,200",
    note: "도쿄 서쪽과 요코하마까지 환승 없이 가는 유일한 열차",
    checked: CHECKED,
  },
  {
    option: "게이세이 액세스 특급",
    time: "아사쿠사까지 50분",
    fare: "운임만 필요하고 ¥1,300 스카이라이너 특급 요금은 없음",
    note: "스카이라이너와 같은 나리타 스카이 액세스선, 일반 통근형 열차 좌석",
    checked: CHECKED,
  },
  {
    option: "공항 리무진 버스",
    time: "운행 시간표 기준 도쿄역까지 1시간 40분",
    fare: "도쿄역 ¥3,100, 신주쿠·시부야 ¥3,600",
    note: "짐칸에 수하물 2개 적재 가능, 호텔 앞 정차, 소요 시간은 교통 상황에 따라 달라짐",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "우에노", pick: "스카이라이너", note: "스카이라이너의 종착역입니다. 제2·3터미널에서 41분, 환승 없이 갑니다." },
  {
    dest: "아사쿠사",
    pick: "액세스 특급(또는 스카이라이너 + 지하철)",
    note: "게이세이 액세스 특급은 환승 없이 50분에 아사쿠사까지 가며 별도의 스카이라이너 특급 요금도 없습니다.",
  },
  {
    dest: "도쿄역",
    pick: "N'EX",
    note: "환승 없이 53분입니다. 게이세이는 스카이라이너 + JR 이용 시 소요 시간을 47분으로 안내하지만 닛포리 환승 시간은 빠져 있습니다.",
  },
  { dest: "신주쿠", pick: "N'EX", note: "¥3,330에 환승 없이 이동할 수 있습니다. 스카이라이너는 닛포리에서 JR로 갈아타야 합니다." },
  {
    dest: "시부야",
    pick: "N'EX",
    note: "¥3,330에 환승 없이 이동할 수 있습니다. 스카이라이너 + JR은 게이세이 기준 64분이며 환승 시간은 포함되지 않습니다.",
  },
  {
    dest: "이케부쿠로",
    pick: "스카이라이너 + JR",
    note: "N'EX는 이케부쿠로에 정차하지 않습니다. 게이세이는 스카이라이너 + JR을 48분으로 안내하며 환승 시간은 빠져 있습니다.",
  },
  {
    dest: "요코하마",
    pick: "N'EX",
    note: "오후나행 N'EX가 요코하마에 정차하며 ¥4,480입니다. 스카이라이너는 요코하마까지 환승 없이 갈 수 없습니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "스카이라이너와 나리타 익스프레스 차이는?",
    a: `스카이라이너는 게이세이 전철의 특급으로 나리타공항 제2·3터미널에서 게이세이 우에노까지 41분, ¥2,580입니다. 나리타 익스프레스(N'EX)는 JR 동일본의 특급으로 도쿄역까지 53분, ¥3,140이며 신주쿠·시부야(¥3,330)와 요코하마(¥4,480)까지 환승 없이 갑니다. JR 패스로는 N'EX만 탈 수 있습니다. 외국 여권 소지자용 왕복은 스카이라이너 ¥4,500, N'EX ¥5,200입니다. 요금은 ${NEX_CHECKED}에 keisei.co.jp와 jreast.co.jp에서 확인했습니다.`,
  },
  {
    q: "스카이라이너와 N'EX 중 어느 쪽이 더 빠른가요?",
    a: `스카이라이너의 정차역까지 이동하는 경우에는 스카이라이너가 더 빠릅니다. 게이세이는 나리타공항 제2·3터미널에서 닛포리까지 최단 36분, 게이세이 우에노까지 41분으로 안내하며 1시간에 3편 운행합니다. JR 동일본의 가장 빠른 나리타 익스프레스(N'EX)는 나리타공항에서 도쿄역까지 53분입니다. N'EX를 이용하면 도쿄역, 신주쿠, 시부야, 요코하마까지 환승 없이 갈 수 있지만 스카이라이너는 닛포리에서 JR로 갈아타야 하므로, 절약한 시간이 환승 과정에서 다시 소요될 수 있습니다. ${NEX_CHECKED}에 keisei.co.jp와 jreast.co.jp에서 확인했습니다.`,
  },
  {
    q: "나리타공항에서 N'EX와 스카이라이너 중 어느 쪽이 좋나요?",
    a: `가는 역에 따라 다릅니다. 우에노와 닛포리는 스카이라이너, 도쿄역, 신주쿠, 시부야, 요코하마는 N'EX입니다. 스카이라이너는 정차하는 두 역까지는 더 빠릅니다. 게이세이는 나리타공항 제2·3터미널에서 닛포리까지 36분, 게이세이 우에노까지 41분으로 안내하고, JR 동일본은 나리타 익스프레스(N'EX, 흔히 NEX로 표기)로 나리타공항에서 도쿄역까지 53분으로 안내합니다. N'EX를 이용하면 도쿄역, 신주쿠, 시부야, 요코하마까지 환승 없이 갈 수 있지만 스카이라이너는 닛포리에서 JR로 갈아타야 합니다. 게이세이가 안내하는 스카이라이너 + JR 도쿄역 소요 시간은 47분이며 환승 시간은 포함되지 않습니다. JR 동일본은 신주쿠나 시부야까지의 N'EX 소요 시간을 단일 기준으로 안내하지 않습니다. 36분, 41분, 53분은 ${NEX_CHECKED}에 keisei.co.jp와 jreast.co.jp에서, 스카이라이너 + JR 소요 시간은 ${CHECKED}에 게이세이의 경로 안내 페이지에서 확인했습니다.`,
  },
  {
    q: "스카이라이너와 N'EX 중 어느 쪽이 더 저렴한가요?",
    a: `편도는 스카이라이너가 더 저렴합니다. 우에노나 닛포리까지 ¥2,580, 게이세이의 온라인 할인으로는 ¥2,310이고, N'EX는 도쿄역까지 ¥3,140, 신주쿠나 시부야까지 ¥3,330입니다. 외국 여권 소지자용 왕복 요금을 비교하면 가격 차이가 줄어듭니다. 게이세이의 온라인 왕복은 ¥4,500이고, JR 동일본의 N'EX 도쿄 왕복 티켓은 14일 이내에 도쿄 방면 1회와 공항 방면 1회를 ¥5,200에 탈 수 있으며 지정된 도쿄 지역 내 모든 JR역을 승차역 또는 하차역으로 이용할 수 있습니다. 숙소가 도쿄 서쪽이라면 스카이라이너에 더해 닛포리에서 JR이나 지하철 요금이 추가되며, 해당 JR 구간의 운임은 N'EX 티켓에 이미 포함되어 있습니다. 요금은 ${NEX_CHECKED}에 keisei.co.jp와 jreast.co.jp에서 확인했습니다.`,
  },
  {
    q: "N'EX는 JR 패스로 탈 수 있나요?",
    a: `네. JAPAN RAIL PASS의 공식 이용 범위 안내에 따르면 JR 그룹의 모든 특급 열차가 이용 대상이며, 나리타 익스프레스는 예외에 포함되지 않은 JR 동일본의 특급 열차입니다. JR 동일본은 패스 소지자가 일반실 지정석을 추가 요금 없이 이용할 수 있다고 안내하며, 그린카는 포함되지 않습니다. 스카이라이너는 민영 철도인 게이세이의 열차이므로 JR 패스로 탈 수 없습니다. 2026년 10월 1일부터 일반실용 7일권 패스는 공식 사이트에서 ¥50,000, 해외 판매 대리점에서 ¥53,000입니다. ${CHECKED}에 japanrailpass.net과 jreast.co.jp에서 확인했습니다.`,
  },
  {
    q: "스카이라이너는 미리 예매해야 하나요?",
    a: `게이세이가 스카이라이너를 전석 지정석으로 운행하므로 탑승 전에 지정석 승차권을 발급받아야 하지만, 출국 전에 살 필요는 없습니다. 지정석 승차권은 승차일 1개월 전부터 판매되며, 게이세이는 당일에도 공항역의 스카이라이너 매표소에서 구매할 수 있습니다. 미리 예매하면 ¥2,580 대신 온라인 요금 ¥2,310으로 살 수 있고 승차권을 구매하기 위해 매표소에 줄을 서지 않아도 됩니다. 스카이라이너는 1시간에 3편 운행하므로 매진되면 대개 다음 열차를 기다리면 됩니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "신주쿠까지는 스카이라이너와 N'EX 중 무엇을 타야 하나요?",
    a: `N'EX입니다. 신주쿠는 N'EX의 정차역이며 일반실 이용 시 환승 없이 이동할 수 있으며, 요금은 ¥3,330입니다. 스카이라이너는 우에노가 종착역이므로 신주쿠까지 가려면 짐을 들고 닛포리에서 JR로 갈아타야 합니다. N'EX 도쿄 왕복 티켓(¥5,200)이 있다면 나리타로 돌아가는 열차는 신주쿠가 아닌 도쿄역 등 다른 역에서 타도 됩니다. JR 동일본의 N'EX 페이지에는 나리타공항에서 신주쿠까지의 소요 시간이 단일 기준으로 안내되어 있지 않으므로 이용할 열차의 운행 시간표를 확인하세요. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "나리타공항에서 도쿄 시내로 가장 저렴하게 가는 방법은?",
    a: `열차로는 게이세이 액세스 특급입니다. 스카이라이너와 같은 나리타 스카이 액세스선을 달리지만 ¥1,300의 스카이라이너 특급 요금이 필요 없고, 환승 없이 50분에 아사쿠사까지 갑니다. 대신 좌석은 일반 통근형 열차와 같은 형태이며 좌석이나 전용 짐 보관 공간이 보장되지 않습니다. 좌석이 보장되는 열차 중 가장 저렴한 것은 게이세이 온라인 할인으로 ¥2,310인 스카이라이너입니다. 공항 리무진 버스는 도쿄역까지 ¥3,100, 신주쿠까지 ¥3,600(${BUS_CHECKED} 확인)으로 두 열차보다 비싸지만 가방을 짐칸에 실을 수 있습니다.`,
  },
  {
    q: "N'EX 도쿄 왕복 티켓으로 도쿄 → 나리타 구간을 먼저 이용할 수 있나요?",
    a: `아니요. JR 동일본은 첫 번째 이용 구간은 나리타공항 → 지정된 도쿄 지역, 두 번째 이용 구간은 지정된 도쿄 지역 → 나리타공항이어야 하며 14일 이내에 이용해야 한다고 안내합니다. 반대 순서로는 이용할 수 없습니다. 도쿄 지역 내 도착역과 출발역이 같을 필요는 없으므로 신주쿠역에 도착한 후 돌아갈 때는 도쿄역에서 출발할 수 있으며, 구역 안에서는 개찰구를 나가지 않고 다른 JR 열차로 갈아탈 수 있습니다. 티켓은 나리타공항 제1터미널역 또는 제2·3터미널역에서만 여권을 제시하고 발급받을 수 있습니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "항공편이 늦어져 예약한 열차를 놓치면 어떻게 되나요?",
    a: `N'EX는 JR 동일본이 출발 전까지 온라인으로 취소하고 다시 예약할 수 있다고 안내하며, 예약한 열차를 놓쳐도 같은 날 그 이후에 출발하는 N'EX의 빈 좌석을 이용할 수 있습니다. 해당 좌석을 예약한 승객이 탑승하면 자리를 비켜 주어야 합니다. 스카이라이너는 확인한 게이세이 페이지에 열차를 놓쳤을 때의 규정이 없으므로, 타기 전에 공항역의 스카이라이너 카운터에 문의하세요. 두 열차 모두 지정석은 예약한 열차에 한해 유효합니다. 항공편 도착이 늦어질 수 있으므로 열차 예약 시 충분한 시간적 여유를 두어야 합니다. ${CHECKED}에 확인했습니다.`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "호텔",
    label: "우에노·아사쿠사 주변 호텔",
    ctaLabel: "우에노 호텔 요금 보기 →",
    why: "스카이라이너를 이용한다면 이 지역으로 이동하기 편리합니다. 게이세이는 나리타공항 제2·3터미널에서 우에노까지 41분으로 안내합니다.",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[1], LOCALE, {
    kind: "패스",
    label: "도쿄 서브웨이 티켓(24·48·72시간)",
    ctaLabel: "서브웨이 티켓 보기 →",
    why: "두 공항철도 승차권 모두 도쿄 메트로와 도에이 지하철에는 사용할 수 없습니다. 이 티켓은 24, 48, 72시간 동안 사용할 수 있습니다.",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "항공편이 늦어지면 예약한 좌석을 도착 로비에서 변경해야 하며, 온라인으로 변경하려면 열차를 타기 전에 모바일 데이터가 필요합니다.",
  }),
];

const tripPrep = [
  withKlookLocale(skylinerVsNexSameDayPrep[0], LOCALE, {
    label: "도쿄역·마루노우치 주변 호텔",
    ctaLabel: "클룩에서 호텔 요금 보기 →",
    why: "N'EX를 탄다면 가장 먼저 정차하는 곳입니다. JR 동일본은 나리타공항에서 도쿄역까지 환승 없이 최단 53분이 걸린다고 안내합니다.",
  }),
  withKlookLocale(luggageDeliveryCards.skylinerVsNex, LOCALE, {
    label: "수하물 배송(도쿄 호텔 ⇔ 나리타·하네다)",
    ctaLabel: "호텔 ⇔ 공항 배송 보기 →",
    why: "두 열차 모두 짐 보관 공간이 있지만, 출발역과 도착역에서 계단을 이용하거나 환승할 때는 직접 짐을 들고 이동해야 합니다. 호텔에서 캐리어를 보내면 나리타공항이나 하네다공항에서 수령할 수 있으며, 호텔에서의 수하물 접수 마감 시간은 상품 페이지에서 확인하세요.",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "일본 수하물 배송 가이드(영어) →" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "스카이라이너 나리타익스프레스 비교" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoSkylinerVsNexPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            스카이라이너는 우에노로, N&apos;EX는 도쿄역, 신주쿠, 시부야, 요코하마로 갑니다. 숙소와 가장 가까운 역을 기준으로 고르면 되며, 요금, 소요 시간, 티켓 규정은 두 철도 회사의 공식 웹사이트에서 확인했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금 및 확인일 명시", "목적지별 비교"].map((t) => (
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
            <strong>우에노·아사쿠사라면 스카이라이너, 신주쿠·시부야·도쿄역이라면 나리타 익스프레스(N&apos;EX)입니다.</strong>{" "}
            <strong>게이세이 스카이라이너는 정차역까지 이동할 때 더 빠르고 저렴합니다. 나리타공항 제2·3터미널에서 우에노까지 41분, ¥2,580(온라인 구매 시 ¥2,310)이고, 나리타 익스프레스(N&apos;EX)는 도쿄역까지 53분, ¥3,140입니다.</strong> 도쿄역, 신주쿠, 시부야(환승 없이 ¥3,330, 스카이라이너는 닛포리에서 JR로 환승 필요), 요코하마(¥4,480)로 가거나 JR 패스가 있다면 N&apos;EX를 타세요. JR 패스로 N&apos;EX는 탈 수 있지만 스카이라이너는 탈 수 없습니다. 외국 여권 소지자가 왕복으로 이용한다면 스카이라이너 온라인 왕복은 ¥4,500, N&apos;EX 도쿄 왕복 티켓은 ¥5,200입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["나리타 → 도쿄", "성인 편도 요금", "최단 소요 시간", "환승 없이 갈 수 있는 역", "JR 패스"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["결론", "스카이라이너가 도쿄역행 N'EX보다 ¥560 저렴", "각 열차의 정차역까지는 스카이라이너가 더 빠름(41분 vs 53분)", "우에노 쪽: 스카이라이너 · 도쿄역, 신주쿠, 시부야, 요코하마: N'EX", "N'EX만 가능"],
                    ["게이세이 스카이라이너", "¥2,580(온라인 ¥2,310)", "우에노 41분, 닛포리 36분", "닛포리역, 게이세이우에노역", "불가"],
                    ["나리타 익스프레스(N'EX)", "도쿄 ¥3,140, 신주쿠·시부야 ¥3,330, 요코하마 ¥4,480", "도쿄역 53분", "도쿄역, 시나가와역, 시부야역, 신주쿠역, 요코하마역", "가능, 지정석 추가 요금 없음"],
                  ].map((r, i) => (
                    <tr key={r[0]} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      {r.map((c, j) => (
                        <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={j === 0 ? undefined : { fontSize: "0.86rem" }}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            최종 확인: {NEX_CHECKED_ISO} ·{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener">{KEISEI_DISCOUNT_URL}</a> ·{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener">{JR_NEX_TICKETS_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "0.5rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 스카이라이너 티켓 보기 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 N&apos;EX 왕복 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="도착일에 함께 예약할 것" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>핵심 요약</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>게이세이 스카이라이너는 ¥2,580(온라인 구매 시 ¥2,310)이고 나리타공항 제2·3터미널에서 우에노까지 최단 41분이며, JR 나리타 익스프레스(N&apos;EX, 흔히 NEX로 표기)는 도쿄역까지 ¥3,140, 53분입니다.</strong> N&apos;EX를 이용하면 신주쿠와 시부야까지 환승 없이 이동할 수 있으며, 요금은 ¥3,330입니다.{" "}
              <strong>우에노·닛포리 방면은 스카이라이너, 도쿄역·신주쿠·시부야 방면은 N&apos;EX를 추천</strong>하며, JR 패스로 N&apos;EX는 탈 수 있지만 스카이라이너는 탈 수 없습니다. 스카이라이너의 요금과 소요 시간은 keisei.co.jp, N&apos;EX의 요금과 소요 시간은 jreast.co.jp에서 {NEX_CHECKED}에 확인했습니다.
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>도쿄 동쪽(우에노, 아사쿠사)</p>
                <p className={styles.verdictStatValue}>스카이라이너, ¥2,580</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>도쿄 서쪽, 요코하마</p>
                <p className={styles.verdictStatValue}>N&apos;EX, ¥3,140~4,480</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>외국 여권 소지자 왕복 요금</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200 / 스카이라이너 ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR 패스 소지자</p>
                <p className={styles.verdictStatValue}>N&apos;EX, 지정석 추가 요금 없음</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              목적지 역에 따라 이용할 열차를 선택하면 됩니다. 두 열차 모두 승차할 열차의 좌석을 지정해 예약하므로, 미리 산다면 그 역에 맞는 티켓을 고르세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                우에노 쪽: 클룩에서 스카이라이너 티켓 보기 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                서쪽: N&apos;EX 왕복 티켓 보기 →
              </KlookLink>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.82rem", marginTop: "0.75rem", color: "var(--text-muted)" }}>
              이 페이지에는 클룩 가격을 싣지 않았습니다. 이용 예정일에 적용되는 가격과 취소 규정은 상품 페이지에서 확인하세요. 버스와 택시도 비교한다면{" "}
              <Link href="/ko/guides/transport/tokyo-airport-transfer" style={linkStyle}>도쿄 공항 이동 가이드</Link>에서 나리타와 하네다의 모든 교통수단을 비교합니다. 하네다공항에서 출국할 예정인가요? 두 열차 모두 하네다공항까지 운행하지 않으므로{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>나리타에서 하네다 가는 법(영어)</Link>에서 직행 버스와 직통 열차를 확인하세요.
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            열차를 타기 전에 데이터가 필요하다면, 나리타의 모든 터미널에 SIM 자동판매기가 있고 대부분의 SIM 판매 카운터는 07:00~21:00에 운영합니다.{" "}
            <Link href="/ko/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>나리타공항 SIM 판매처 비교표</Link>에서 터미널별 카운터, 층, 운영 시간을 확인하세요.
            공항에서 줄을 서지 않으려면 출국 전에 eSIM을 설치해 두면 되며, 한국 통신사의 로밍 요금과 비교한 7일 이용 비용은{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 eSIM 추천</Link>에 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>선택 기준</span>
          <h2 className={styles.sectionTitle}>나리타공항에서는 스카이라이너와 N&apos;EX 중 어느 쪽이 좋나요?</h2>
          <p className={styles.bodyText}>
            <strong>도쿄 동쪽은 스카이라이너, 서쪽과 요코하마는 N&apos;EX가 좋으며, 모든 목적지에 공통으로 더 유리한 열차는 없습니다.</strong> 두 노선은 거의 겹치지 않습니다. 스카이라이너는 게이세이 전철 노선을 이용해 도쿄 시내에서는 닛포리역과 게이세이우에노역에만 정차하고, N&apos;EX는 JR 노선으로 도쿄, 시나가와, 시부야, 신주쿠까지 운행하며 오후나행 열차는 무사시코스기, 요코하마, 도쓰카, 오후나까지 갑니다.
          </p>
          <p className={styles.bodyText}>
            따라서 &quot;어느 열차가 더 빠른가&quot;보다 &quot;어느 열차가 환승 없이 목적지 역까지 갈 수 있는가&quot;를 따져야 합니다. 신주쿠에 묵는데 스카이라이너를 타면 요금은 저렴하지만 큰 캐리어를 들고 닛포리에서 갈아타야 합니다. 우에노에 숙소를 잡았는데 N&apos;EX를 이용하면 도쿄역까지 ¥560을 더 내야 합니다. JR 패스가 있다면 N&apos;EX는 추가 요금이 없고 스카이라이너는 요금 전액을 내야 하므로, 대개 N&apos;EX를 고르게 됩니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교표</span>
          <h2 className={styles.sectionTitle}>스카이라이너와 나리타 익스프레스 차이는?</h2>
          <p className={styles.bodyText}>
            <strong>스카이라이너는 게이세이의 우에노·닛포리행(¥2,580, 41분), 나리타 익스프레스는 JR의 도쿄역·신주쿠·시부야·요코하마행(¥3,140~, 53분~)이며 JR 패스는 N&apos;EX에만 쓸 수 있습니다.</strong>{" "}
            우에노까지는 스카이라이너가 시간과 요금 모두 유리합니다. 41분, ¥2,580이고 N&apos;EX는 도쿄역까지 53분, ¥3,140입니다. N&apos;EX가 유리한 목적지는 스카이라이너로 환승 없이 갈 수 없는 도쿄역, 신주쿠, 시부야, 요코하마뿐입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "게이세이 스카이라이너", "나리타 익스프레스(N'EX)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.tdProvider}>{row.feature}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skyliner}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.nex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            최종 확인: {SKYLINER_CHECKED_ISO}(스카이라이너), {NEX_CHECKED_ISO}(N&apos;EX 요금과 소요 시간). 출처:{" "}
            <a href={KEISEI_TICKET_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>게이세이 스카이라이너 요금</a>,{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>스카이라이너 할인 티켓</a>,{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>JR 동일본 N&apos;EX 티켓</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {CHECKED}에 확인하고 두 열차의 요금과 소요 시간은 {NEX_CHECKED}에 다시 확인했습니다. 스카이라이너의 요금, 좌석, 예매 시작일은 게이세이의 일본어 티켓 페이지와 영어 FAQ, 할인과 36분은 스카이라이너 할인 티켓 페이지, 운행 편수와 우에노 41분은 스카이라이너 개요 페이지, Wi-Fi는 KEISEI FREE Wi-Fi 페이지 기준입니다. N&apos;EX 요금은 연중 동일한 요금이 적용된다고 명시한 JR 동일본의 N&apos;EX 티켓 페이지를 기준으로 했으며, 어린이 운임과 지정석 요금은 성인 요금의 절반입니다. 53분, 정차역, 짐 보관 공간, 콘센트는 N&apos;EX 페이지, 왕복 티켓과 Wi-Fi는 N&apos;EX 도쿄 왕복 티켓 페이지, JR 패스 적용 여부는 japanrailpass.net 기준입니다. 요금은 바뀔 수 있으니 예매할 때 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 스카이라이너 티켓 확인 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 N&apos;EX 왕복 티켓 확인 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="도착일에 함께 이용할 서비스"
          heading="공항 열차와 함께 무엇을 예약해야 하나요?"
          intro="열차로 이동할 수 있는 곳은 역까지입니다. 도착일에는 역 근처 숙소와 수하물 배송 방법도 고려해야 합니다. 우에노 호텔, 서브웨이 티켓, eSIM은 페이지 상단에 소개되어 있습니다. 모두 열차 티켓과 같은 클룩 계정으로 예약할 수 있습니다. 가격은 싣지 않았으니 각 상품 페이지에서 현재 금액을 확인하세요."
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>목적지별</span>
          <h2 className={styles.sectionTitle}>숙소 위치별로 어느 열차를 타야 하나요?</h2>
          <p className={styles.bodyText}>
            우에노와 닛포리는 스카이라이너, 도쿄역, 신주쿠, 시부야, 요코하마는 N&apos;EX입니다. 이케부쿠로와 아사쿠사에는 두 열차 모두 정차하지 않지만 요금이 더 저렴한 게이세이 전철을 이용하는 편이 유리합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["숙소 근처", "탈 열차", "이유"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, color: "var(--sumi)" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            스카이라이너 + JR 소요 시간과 액세스 특급 소요 시간은 게이세이의 경로 안내 페이지에서 나리타공항 제2·3터미널 기준으로 {CHECKED}에 확인했으며, 게이세이는 환승 시간이 포함되지 않는다고 안내합니다. JR 동일본의 N&apos;EX 페이지는 도쿄역 53분만 공개하므로 신주쿠, 시부야, 요코하마의 N&apos;EX 소요 시간은 별도로 기재하지 않았습니다. 어느 지역에 묵을지 정하지 않았다면{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>도쿄 숙소 지역 가이드(영어)</Link>에서 지역을 비교하세요.
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>다른 교통수단</span>
          <h2 className={styles.sectionTitle}>나리타공항의 다른 교통수단: 액세스 특급과 리무진 버스</h2>
          <p className={styles.bodyText}>
            가장 저렴한 열차는 액세스 특급(¥1,300 스카이라이너 특급 요금 없음, 아사쿠사까지 50분)이고, 캐리어를 짐칸에 실을 수 있는 것은 리무진 버스(도쿄역 ¥3,100)뿐입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["나리타공항 출발 교통수단", "소요 시간", "성인 요금", "알아 둘 점", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {alternativeRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            열차는 keisei.co.jp와 jreast.co.jp 기준입니다. 버스는 운영사 limousinebus.co.jp의 노선 페이지를{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>나리타·하네다 공항 리무진 버스 요금 가이드(영어)</Link>를 위해 {BUS_CHECKED}에 확인한 수치이며, 이 가이드에 모든 노선과 수하물 2개 관련 규정이 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>스카이라이너와 N&apos;EX 중 어느 쪽이 더 저렴한가요?</h2>
          <p className={styles.bodyText}>
            <strong>편도 요금은 스카이라이너가 더 저렴하며, ¥2,580(온라인 구매 시 ¥2,310)이고 N&apos;EX는 도쿄역까지 ¥3,140입니다.</strong> 스카이라이너 요금은 운임 ¥1,280과 스카이라이너 특급 요금 ¥1,300을 합친 금액이며(운임을 IC 카드로 내면 ¥2,567), 어린이는 ¥1,290입니다. N&apos;EX는 일반실 기준 도쿄 ¥3,140, 시나가와·시부야·신주쿠 ¥3,330, 요코하마 ¥4,480입니다.
          </p>
          <p className={styles.bodyText}>
            왕복 요금으로 비교하면 가격 차이가 줄어듭니다. 게이세이의 온라인 왕복은 ¥4,500(어린이 ¥2,240)이며 나리타공항의 두 철도역에서만 교환할 수 있습니다. JR 동일본의 N&apos;EX 도쿄 왕복 티켓은 외국 여권 소지자용으로 ¥5,200(어린이 ¥2,600)이며, 14일 이내에 도쿄 방면 1회와 공항 방면 1회를 탈 수 있습니다. 일반 왕복 요금은 도쿄 ¥6,280, 신주쿠·시부야 ¥6,660, 요코하마 ¥8,960입니다. 이 티켓은 지정된 도쿄 지역 내에서는 개찰구를 나가지 않고 해당 지역 내 어느 JR역까지든 이동할 수 있으므로, 숙소가 서쪽이라면 스카이라이너 요금에 닛포리역부터의 교통비를 더하면 ¥5,200인 N&apos;EX 티켓이 숙소까지의 총 교통비를 기준으로 더 저렴할 수 있습니다. {CHECKED}에 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 패스</span>
          <h2 className={styles.sectionTitle}>N&apos;EX는 JR 패스로 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>네. N&apos;EX는 JR 동일본의 특급 열차이며 JAPAN RAIL PASS로 JR 그룹의 모든 특급 열차를 탈 수 있습니다. 스카이라이너는 탈 수 없습니다.</strong> 패스의 이용 범위 페이지는 예외(노조미와 미즈호, 그란클래스, 직통 운행 열차의 JR 노선 외 구간)를 명시하며, 나리타 익스프레스는 여기에 포함되지 않습니다. JR 동일본은 패스 소지자가 일반실 지정석을 매표소, 지정석 자동발매기 또는 온라인을 통해 추가 요금 없이 예약할 수 있다고 안내하며, 그린카는 포함되지 않습니다.
          </p>
          <p className={styles.bodyText}>
            2026년 10월 1일에 판매 대리점에서 구매할 때 적용되는 가격이 인상되어, 일반실용 7일권 패스는 공식 사이트에서 ¥50,000, 해외 판매 대리점에서 ¥53,000입니다. 패스가 경제적인지는 공항 이동 비용만이 아니라 전체 여행의 교통비를 기준으로 판단해야 하며,{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={linkStyle}>JR 패스 가이드</Link>에 계산기가 있습니다. {CHECKED}에 japanrailpass.net과 jreast.co.jp에서 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>스카이라이너는 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>탑승 전에 지정석 승차권을 발급받아야 하지만 출국 전에 살 필요는 없습니다.</strong> 게이세이는 스카이라이너를 전석 지정석으로 운행하며, 승차일 1개월 전부터 지정석 승차권을 판매하고 당일에도 공항역의 스카이라이너 매표소에서 구매할 수 있습니다. 1시간에 3편 운행하므로 매진되더라도 대개 다음 열차를 기다리면 되고 스카이라이너를 포기할 필요는 없습니다.
          </p>
          <p className={styles.bodyText}>
            미리 예매하면 요금을 절약하고 현장 구매를 위한 대기 시간을 줄일 수 있습니다. 현장 구매 시 ¥2,580인 승차권을 온라인에서는 ¥2,310에 구매할 수 있고, 공항역에서 줄을 서서 승차권을 구매하는 대신 전자 티켓을 이용할 수 있습니다. N&apos;EX도 마찬가지로 좌석은 1개월 전부터 판매하며, 이용할 열차를 미리 정하고 싶지 않다면 같은 요금의 좌석 미지정권도 있습니다. 두 열차의 왕복 티켓은 모두 나리타공항역에서 발급받아야 합니다. {CHECKED}에 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>신주쿠</span>
          <h2 className={styles.sectionTitle}>신주쿠까지는 스카이라이너와 N&apos;EX 중 무엇을 타야 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX입니다. 신주쿠는 N&apos;EX의 정차역이며 환승 없이 ¥3,330입니다.</strong>{" "}
            스카이라이너는 우에노가 종착역이므로 신주쿠까지 가려면 닛포리에서 JR로 갈아타야 합니다. 티켓은 더 저렴하지만 열차를 한 번 더 타고 짐을 들고 환승해야 합니다. N&apos;EX가 직행으로 정차하는 시부야(¥3,330)도 마찬가지입니다. 외국 여권 소지자가 14일 이내에 나리타공항으로 돌아올 예정이라면 우선 ¥5,200인 왕복 티켓을 확인하세요. {CHECKED}에 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>저렴하게</span>
          <h2 className={styles.sectionTitle}>나리타공항에서 도쿄 시내로 가장 저렴하게 가는 방법은?</h2>
          <p className={styles.bodyText}>
            <strong>열차로는 게이세이 액세스 특급입니다. 스카이라이너와 같은 노선을 ¥1,300 스카이라이너 특급 요금 없이 달리며, 환승 없이 50분에 아사쿠사까지 갑니다.</strong> 대신 좌석과 짐 보관 공간이 보장되지 않으며, 출퇴근 시간대에 큰 캐리어를 가지고 통근 열차를 이용하면 불편합니다. 좌석이 보장되는 열차 중 가장 저렴한 것은 온라인 구매 시 ¥2,310인 스카이라이너입니다. 공항 리무진 버스는 도쿄역까지 ¥3,100, 신주쿠까지 ¥3,600으로 두 열차보다 비싸지만 수하물을 차량 짐칸에 실을 수 있는 유일한 교통수단이며,{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>리무진 버스 가이드(영어)</Link>에 모든 노선이 있습니다. 열차는 {CHECKED}, 버스는 {BUS_CHECKED}에 확인했습니다.
          </p>
          <p className={styles.bodyText}>
            시내에 도착한 뒤에는 두 공항 티켓 모두 도쿄 메트로와 도에이 지하철에 사용할 수 없습니다.{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={linkStyle}>도쿄 서브웨이 티켓 가이드</Link>에서 24·48·72시간권이 어떤 경우에 더 경제적인지 비교했으며,{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>도쿄 3일 일정(영어)</Link>은 도쿄 동부와 서부 중 어느 지역에서 출발하더라도 참고할 수 있습니다. 시내에서 지하철, JR, 교통카드 중 무엇을 쓸지와 하루 교통비는{" "}
            <Link href="/ko/guides/transport/tokyo-transportation" style={linkStyle}>도쿄 교통 총정리</Link>에서 비교했습니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "나리타공항 택시: 도쿄까지 정액 요금(영어)" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "도쿄 공항 택시 vs 리무진 버스 vs 열차(영어)" },
            { href: "/ko/guides/transport/tokyo-airport-transfer", title: "나리타 공항에서 도쿄 시내 가는 법 2026: 스카이라이너·리무진 버스·하네다 공항" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "도쿄 공항 리무진 버스: 나리타·하네다 요금 2026(영어)" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 일본 여행에 살 만할까" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "도쿄 숙소 지역 비교 2026(영어)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 일정 2026: 무엇을 어떤 순서로 예약할까(영어)" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>내릴 역에 맞는 열차를 예매하세요</h2>
            <p className={styles.ctaBannerDesc}>
              우에노, 닛포리, 아사쿠사는 스카이라이너, 도쿄역, 신주쿠, 시부야, 요코하마는 N&apos;EX입니다. 두 열차 모두 지정석 예약은 특정 열차에 한해 유효하므로, 결제 전에 이용 날짜의 취소 규정을 확인하세요.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                클룩에서 스카이라이너 티켓 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                N&apos;EX 왕복 티켓 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
