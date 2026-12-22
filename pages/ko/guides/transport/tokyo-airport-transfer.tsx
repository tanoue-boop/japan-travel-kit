import Head from "next/head";
import Link from "next/link";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import JwCouponNote from "../../../../components/JwCouponNote";
import {
  hanedaLimousineBus,
  keiseiSkylinerUrl,
  luggageDeliveryCards,
  naritaBusSubwayCombo,
  naritaExpressRoundTripUrl,
  naritaLimousineBus,
  tokyoAirportStayAreas,
  tokyoAirportTripPrep,
  tokyoPrivateAirportTransfer,
  tokyoSharedAirportTransfer,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { JW_MAX_DEVICES, JW_REL, jwPocketWifiUrl, jwPrice } from "../../../../lib/japan-wireless";

/**
 * Korean edition of /guides/transport/tokyo-airport-transfer (task jtk-20261223-TR03, 23 Dec 2026).
 * Mirrors the English page as committed on 22 Dec 2026: the same 18 question sections, tables, FAQ (17),
 * stay areas, trip-prep cards, SIM / pocket WiFi paragraph and related guides, in the same order, with the
 * same Klook / Airport Taxi / Japan Wireless buttons. Every fare, time and date is the English page's
 * (Keisei, JR East, Keikyu, Tokyo Monorail, Airport Limousine, Narita Airport); nothing was added in
 * translation. The zh-tw edition's R06 tables (Airport Taxi zone fares, first Skyliners from Ueno) are
 * not on the English page and are not carried here.
 * Title terms (WebSearch, 22 Dec 2026): 나리타 공항에서 도쿄 시내 가는 법, 하네다 공항, 스카이라이너,
 * 리무진 버스 (keisei kr, livejapan ko and gotokyo kr lead the Korean results).
 * Klook ad id: data/klook-adids.json had no spare on 23 Dec 2026, so the page publishes on ?aid=119070.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-airport-transfer";
const TITLE = "나리타 공항에서 도쿄 시내 가는 법 2026: 스카이라이너·리무진 버스·하네다 공항";
const H1_LINE = "나리타 공항에서 도쿄 시내 가는 법 2026:";
const H1_REST = "스카이라이너 41분 ¥2,580, 하네다 공항 ¥330";
const DESC =
  "나리타 공항에서 도쿄 시내 가는 법: 가장 빠른 스카이라이너 41분 ¥2,580, 가장 저렴한 게이세이 본선 ¥1,060, N'EX ¥3,140, 리무진 버스 ¥3,100. 하네다 공항은 게이큐선 11분 ¥330.";

/** The day the operators' fares, times and frequencies were read. */
const CHECKED = dateLabel("2026-10-25", LOCALE);
/** The day the taxi flat fares and the Skyliner first/last departures were read. */
const CHECKED_TAXI = dateLabel("2026-10-28", LOCALE);
/** Re-read on 17 Nov 2026 (task-jtk-20261117-C01) — the English page's `fresh` rows. */
const CHECKED_TODAY_ISO = "2026-11-17";
const CHECKED_TODAY = dateLabel(CHECKED_TODAY_ISO, LOCALE);
/** Japan Wireless 7-day total, as read for components/JwPocketWifiLine.tsx. */
const JW_CHECKED = dateLabel("2026-12-14", LOCALE);
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;

// Klook — the same products as the English page, on the Korean locale path.
const skylinerUrl = klookFor(keiseiSkylinerUrl, LOCALE);
const nexRoundTripUrl = klookFor(naritaExpressRoundTripUrl, LOCALE);
const naritaBusUrl = klookFor(naritaLimousineBus.url, LOCALE);
const hanedaBusUrl = klookFor(hanedaLimousineBus.url, LOCALE);
const privateTransferUrl = klookFor(tokyoPrivateAirportTransfer.url, LOCALE);
const sharedTransferUrl = klookFor(tokyoSharedAirportTransfer.url, LOCALE);
const busSubwayComboUrl = klookFor(naritaBusSubwayCombo.url, LOCALE);

const naritaMasterRows = [
  {
    option: "게이세이 스카이라이너",
    time: "게이세이 우에노까지 41분",
    fare: "¥2,580(IC 카드 ¥2,567)",
    often: "1시간에 3편",
    lands: "닛포리, 게이세이 우에노",
    source: "게이세이",
  },
  {
    option: "나리타 익스프레스(N'EX)",
    time: "도쿄역까지 최단 53분",
    fare: "도쿄 ¥3,140, 시나가와·시부야·신주쿠 ¥3,330, 요코하마 ¥4,480",
    often: "30분 간격",
    lands: "도쿄, 시나가와, 시부야, 신주쿠, 요코하마",
    source: "JR 동일본",
  },
  {
    option: "게이세이 액세스 특급",
    time: "아사쿠사까지 50분",
    fare: "닛포리·게이세이 우에노까지 ¥1,280(IC 카드 ¥1,267)",
    often: "공식 수치 없음",
    lands: "닛포리, 우에노, 오시아게, 아사쿠사, 니혼바시, 시나가와",
    source: "게이세이",
  },
  {
    option: "게이세이 본선 특급",
    time: "공식 수치 없음",
    fare: "게이세이 우에노까지 ¥1,060(IC 카드 ¥1,052)",
    often: "공식 수치 없음",
    lands: "후나바시, 닛포리, 게이세이 우에노",
    source: "게이세이",
  },
  {
    option: "공항 리무진 버스",
    time: "도쿄역행 공식 시각표 기준 1시간 50분",
    fare: "도쿄역·T-CAT ¥3,100, 신주쿠·시부야 ¥3,600, 디즈니 리조트 ¥2,900",
    often: "노선별로 다름(버스 가이드 참고)",
    lands: "호텔·역 정류장, 환승 없음",
    source: "공항 리무진",
  },
  {
    option: "정액 택시",
    time: "교통 상황에 따라 다름, 공식 수치 없음",
    fare: "구역별 ¥23,500~¥38,500, 고속도로 통행료 별도",
    often: "수시",
    lands: "숙소 주소",
    source: "나리타공항",
  },
];

const hanedaMasterRows = [
  {
    option: "게이큐 공항선",
    time: "제3터미널에서 시나가와까지 11분(제1·2터미널에서 14분)",
    fare: "시나가와까지 ¥330(IC 카드 ¥327)",
    often: "기다리지 않고 바로 탑승",
    lands: "시나가와, 직통으로 신바시·긴자·아사쿠사 방면",
    source: "게이큐",
  },
  {
    option: "도쿄 모노레일",
    time: "하마마쓰초까지 13분",
    fare: "성인 ¥520, 어린이 ¥260",
    often: "약 5분 간격",
    lands: "하마마쓰초(야마노테선 환승)",
    source: "도쿄 모노레일",
  },
  {
    option: "공항 리무진 버스",
    time: "교통 상황에 따라 다름, 노선별",
    fare: "도쿄역 ¥1,200, 시부야 ¥1,300, 신주쿠·나카노 ¥1,400",
    often: "노선별로 다름(버스 가이드 참고)",
    lands: "호텔·역 정류장, 환승 없음",
    source: "공항 리무진",
  },
  {
    option: "심야·이른 아침 액세스 버스",
    time: "교통 상황에 따라 다름, 노선별",
    fare: "신주쿠·이케부쿠로 ¥2,800, 도쿄·긴자·아사쿠사·아키하바라 ¥1,900",
    often: "공항 출발 00:00~02:00",
    lands: "지정된 시내 정류장 몇 곳만",
    source: "공항 리무진",
  },
  {
    option: "정액 택시",
    time: "교통 상황에 따라 다름, 공식 수치 없음",
    fare: "공항이 정액 제도를 안내하지만 요금은 공개하지 않음",
    often: "수시",
    lands: "숙소 주소",
    source: "하네다공항",
  },
];

/** Keikyu's own estimated travel times from Haneda. */
const keikyuTimeRows = [
  { dest: "시나가와", t3: "11분", t12: "14분" },
  { dest: "도쿄", t3: "20분", t12: "23분" },
  { dest: "신바시", t3: "21분", t12: "24분" },
  { dest: "히가시긴자", t3: "23분", t12: "26분" },
  { dest: "시부야", t3: "23분", t12: "26분" },
  { dest: "요코하마", t3: "23분", t12: "28분" },
  { dest: "신주쿠", t3: "30분", t12: "33분" },
  { dest: "아사쿠사", t3: "34분", t12: "37분" },
  { dest: "이케부쿠로", t3: "38분", t12: "41분" },
];

/** What is actually worth buying before you fly, and what it costs if you do. */
const prebuyRows = [
  {
    item: "스카이라이너 할인 티켓",
    price: "편도 ¥2,310, 왕복 ¥4,500(정가 ¥2,580·¥5,160)",
    collect: "e티켓, 또는 제1터미널과 제2·3터미널의 스카이라이너 카운터에서 교환",
    worth: "예. 같은 열차를 편도마다 ¥270 싸게 탑니다",
  },
  {
    item: "게이세이 스카이라이너 & 도쿄 서브웨이 티켓",
    price: "24·48·72시간 지하철 패스 포함 편도 ¥2,840·¥3,240·¥3,540, 왕복 ¥4,780·¥5,180·¥5,480",
    collect: "나리타공항 카운터 또는 스카이라이너 e티켓 사이트",
    worth: "도쿄에서 주로 지하철로 다닌다면 예",
  },
  {
    item: "N'EX 도쿄 왕복 티켓",
    price: "성인 ¥5,200, 어린이 ¥2,600, 14일 유효",
    collect: "나리타공항 제1터미널역 또는 제2·3터미널역에서만, 여권 제시 후 수령",
    worth: "귀국편도 나리타라면 예. 신주쿠까지 편도 2장은 ¥6,660입니다",
  },
  {
    item: "모노레일 & 야마노테선 할인 티켓",
    price: "성인 ¥590, 어린이 ¥290(정상 요금 ¥680~¥870)",
    collect: "하네다의 모노레일 3개 역 자동발매기",
    worth: "판매일(토요일, 일요일, 공휴일과 지정 기간)에만",
  },
  {
    item: "리무진 버스 + 도쿄 서브웨이 티켓",
    price: "나리타 ¥4,200(1회 + 24시간)~¥8,000(2회 + 72시간), 하네다 ¥2,300~¥4,600",
    collect: "QR 코드 또는 교환권을 버스 카운터에서 교환",
    worth: "부치는 짐이 있고 지하철 위주 일정이라면 예",
  },
  {
    item: "게이큐 하네토쿠 티켓 & 도쿄 서브웨이 티켓",
    price: "24·48·72시간 패스 포함 ¥1,600·¥2,100·¥2,600",
    collect: "하네다공항에서는 판매하지 않음. ANA, JAL MaaS 또는 스카이트리 세트로 구매",
    worth: "출국 전에 살 수 있을 때만. 제1·2터미널~센가쿠지 구간에 적용됩니다",
  },
];

/** The late-arrival and pre-dawn-departure figures. */
const nightRows = [
  {
    item: "게이큐 막차, 하네다 제3터미널 → 시나가와",
    detail: "00:08 출발, 00:20 도착, 평일·주말 동일",
    source: "게이큐",
    checked: CHECKED,
  },
  {
    item: "게이큐 첫차, 하네다 제3터미널 → 시나가와",
    detail: "05:26 출발, 05:46 도착",
    source: "게이큐",
    checked: CHECKED,
  },
  {
    item: "시나가와에서 하네다로 가는 막차",
    detail: "평일 23:59(00:23 도착), 주말은 23:45이며 게이큐 가마타에서 환승",
    source: "게이큐",
    checked: CHECKED,
  },
  {
    item: "하네다 심야 액세스 버스",
    detail: "00:00~02:00에 공항 출발. 신주쿠·이케부쿠로 ¥2,800, 도쿄·긴자·아사쿠사·아키하바라 ¥1,900",
    source: "공항 리무진",
    checked: CHECKED,
  },
  {
    item: "하네다 이른 아침 액세스 버스",
    detail: "약 04:00부터 시내에서 제3터미널로 출발. 이케부쿠로 03:35, 히가시신주쿠 03:50, 바스타 신주쿠 04:00 출발",
    source: "공항 리무진",
    checked: CHECKED,
  },
  {
    item: "나리타발 스카이라이너 막차, 평일",
    detail: "스카이라이너 188호가 나리타공항역 23:00, 제2·3터미널역 23:03에 출발해 닛포리 23:43, 게이세이 우에노 23:48 도착",
    source: "게이세이",
    checked: CHECKED_TAXI,
  },
  {
    item: "나리타발 스카이라이너 막차, 주말·공휴일",
    detail: "스카이라이너 186호가 나리타공항역 22:40, 제2·3터미널역 22:43에 출발해 닛포리 23:23, 게이세이 우에노 23:28 도착",
    source: "게이세이",
    checked: CHECKED_TAXI,
  },
  {
    item: "나리타발 스카이라이너 첫차",
    detail: "스카이라이너 2호가 나리타공항역 07:23, 제2·3터미널역 07:27에 출발해 닛포리 08:23, 게이세이 우에노 08:29 도착",
    source: "게이세이",
    checked: CHECKED_TAXI,
  },
];

/** Every option from both airports in one table, cheapest first within each airport. */
const allOptionRows = [
  { airport: "나리타", option: "게이세이 본선 특급", time: "공식 수치 없음", fare: "게이세이 우에노까지 ¥1,060", source: "게이세이", fresh: true, taxi: false },
  { airport: "나리타", option: "게이세이 액세스 특급", time: "아사쿠사까지 50분", fare: "닛포리·게이세이 우에노까지 ¥1,280", source: "게이세이", fresh: false, taxi: false },
  { airport: "나리타", option: "게이세이 스카이라이너", time: "게이세이 우에노까지 41분", fare: "¥2,580(IC 카드 ¥2,567)", source: "게이세이", fresh: true, taxi: false },
  { airport: "나리타", option: "공항 리무진 버스", time: "도쿄역까지 1시간 40분(제1터미널)~1시간 50분(제3터미널)", fare: "도쿄역 ¥3,100, 신주쿠·시부야 ¥3,600", source: "공항 리무진", fresh: false, taxi: false },
  { airport: "나리타", option: "나리타 익스프레스(N'EX)", time: "도쿄역까지 최단 53분", fare: "도쿄 ¥3,140, 시나가와·시부야·신주쿠 ¥3,330", source: "JR 동일본", fresh: true, taxi: false },
  { airport: "나리타", option: "정액 택시", time: "교통 상황에 따라 다름, 공식 수치 없음", fare: "구역별 ¥23,500~¥38,500, 고속도로 통행료 별도", source: "나리타공항", fresh: false, taxi: true },
  { airport: "하네다", option: "게이큐 공항선", time: "시나가와까지 11분(제3터미널)", fare: "시나가와까지 ¥330(IC 카드 ¥327)", source: "게이큐", fresh: false, taxi: false },
  { airport: "하네다", option: "도쿄 모노레일", time: "하마마쓰초까지 13분", fare: "성인 ¥520, 어린이 ¥260", source: "도쿄 모노레일", fresh: true, taxi: false },
  { airport: "하네다", option: "공항 리무진 버스", time: "시각표 기준 제1터미널에서 도쿄역·신주쿠까지 약 40분", fare: "도쿄역 ¥1,200, 신주쿠 ¥1,400", source: "공항 리무진", fresh: true, taxi: false },
  { airport: "하네다", option: "심야 액세스 버스", time: "공항 출발 00:00~02:00", fare: "도쿄·긴자·아사쿠사 ¥1,900, 신주쿠·이케부쿠로 ¥2,800", source: "공항 리무진", fresh: false, taxi: false },
  { airport: "하네다", option: "정액 택시", time: "교통 상황에 따라 다름, 공식 수치 없음", fare: "정액 제도는 있으나 요금 공개 없음", source: "하네다공항", fresh: false, taxi: true },
];

/** Hotel area against airport — fastest, cheapest, and whether anything arrives without a transfer. */
const areaRows = [
  {
    area: "신주쿠",
    naritaFast: "N'EX 직통, ¥3,330",
    naritaCheap: "액세스 특급으로 닛포리까지 ¥1,280, 이후 야마노테선",
    hanedaFast: "게이큐, 제3터미널에서 30분(제1·2터미널에서 33분), 환승 1회",
    direct: "나리타는 N'EX, 두 공항 모두 리무진 버스(¥3,600·¥1,400)",
  },
  {
    area: "시부야",
    naritaFast: "N'EX 직통, ¥3,330",
    naritaCheap: "액세스 특급으로 닛포리까지 ¥1,280, 이후 야마노테선",
    hanedaFast: "게이큐, 제3터미널에서 23분(제1·2터미널에서 26분)",
    direct: "나리타는 N'EX, 두 공항 모두 리무진 버스(¥3,600·¥1,300)",
  },
  {
    area: "도쿄역·마루노우치",
    naritaFast: "N'EX, 최단 53분, ¥3,140",
    naritaCheap: "액세스 특급으로 닛포리까지 ¥1,280, 이후 야마노테선",
    hanedaFast: "게이큐, 제3터미널에서 20분. 또는 모노레일 ¥520으로 하마마쓰초까지 13분",
    direct: "나리타는 N'EX, 두 공항 모두 리무진 버스(¥3,100·¥1,200)",
  },
  {
    area: "우에노·아사쿠사",
    naritaFast: "스카이라이너, 게이세이 우에노까지 41분, ¥2,580",
    naritaCheap: "게이세이 본선 특급으로 게이세이 우에노까지 ¥1,060",
    hanedaFast: "게이큐, 제3터미널에서 아사쿠사까지 34분, 환승 없음",
    direct: "두 공항 모두 가능. 나리타는 스카이라이너나 액세스 특급, 하네다는 아사쿠사 직통 게이큐",
  },
  {
    area: "긴자",
    naritaFast: "N'EX로 도쿄역까지 ¥3,140, 이후 지하철 한 정거장",
    naritaCheap: "액세스 특급으로 히가시긴자까지 환승 없이",
    hanedaFast: "게이큐, 제3터미널에서 히가시긴자까지 23분",
    direct: "나리타는 액세스 특급, 하네다는 게이큐",
  },
];

/** Narita Airport's own six-zone flat taxi fare. Tolls are charged on top of every figure. */
const naritaTaxiRows = [
  { zone: "A", wards: "에도가와구, 가쓰시카구, 아다치구", keiyo: "¥23,500", bay: "¥26,500" },
  { zone: "B", wards: "고토구, 스미다구, 미나토구(오다이바), 시나가와구(히가시야시오)", keiyo: "¥28,000", bay: "¥28,000" },
  { zone: "C", wards: "주오구, 지요다구, 다이토구, 분쿄구, 아라카와구", keiyo: "¥29,000", bay: "¥31,000" },
  { zone: "D", wards: "신주쿠구, 도시마구, 나카노구, 시부야구, 메구로구, 미나토구, 시나가와구, 오타구", keiyo: "¥31,500", bay: "¥32,500" },
  { zone: "E", wards: "이타바시구, 기타구, 네리마구", keiyo: "¥34,000", bay: "¥36,000" },
  { zone: "F", wards: "세타가야구, 스기나미구, 미타카시, 무사시노시", keiyo: "¥35,500", bay: "¥38,500" },
];

/** The per-person arithmetic — published one-way fares multiplied out, nothing new. */
const familyRows = [
  {
    option: "게이세이 액세스 특급 + 야마노테선",
    route: "나리타 → 닛포리 → 신주쿠",
    four: "¥5,120, 야마노테선 구간 별도",
    each: "¥1,280",
    kids: "이 경로의 어린이 요금은 공개되어 있지 않음",
  },
  {
    option: "게이세이 스카이라이너 + 야마노테선",
    route: "나리타 → 닛포리 → 신주쿠",
    four: "¥10,320, 야마노테선 구간 별도",
    each: "¥2,580",
    kids: "어린이 ¥1,290, 성인 2명과 어린이 2명이면 ¥7,740",
  },
  {
    option: "나리타 익스프레스(N'EX)",
    route: "나리타 → 신주쿠, 직통",
    four: "¥13,320",
    each: "¥3,330",
    kids: "왕복 티켓 어린이 ¥2,600, 성인 ¥5,200",
  },
  {
    option: "공항 리무진 버스",
    route: "나리타 → 신주쿠, 직통, 짐은 짐칸에",
    four: "¥14,400",
    each: "¥3,600",
    kids: "나리타 노선의 어린이 요금은 공개되어 있지 않음",
  },
  {
    option: "정액 택시, D구역",
    route: "나리타 → 신주쿠, 숙소 앞까지",
    four: "¥31,500~¥32,500 + 통행료",
    each: "¥7,875~¥8,125 + 통행료",
    kids: "같은 요금. 좌석이 아니라 차량 단위 요금",
  },
  {
    option: "게이큐 공항선",
    route: "하네다 → 시나가와, 이후 환승 1회",
    four: "공항 구간 ¥1,320",
    each: "¥330",
    kids: "확인한 페이지에 어린이 요금은 없음",
  },
  {
    option: "공항 리무진 버스",
    route: "하네다 → 신주쿠, 직통",
    four: "¥5,600",
    each: "¥1,400",
    kids: "어린이 ¥700, 성인 2명과 어린이 2명이면 ¥4,200",
  },
  {
    option: "도쿄 모노레일",
    route: "하네다 → 하마마쓰초, 이후 야마노테선",
    four: "공항 구간 ¥2,080",
    each: "¥520",
    kids: "어린이 ¥260, 성인 2명과 어린이 2명이면 ¥1,560",
  },
];

const nexGuidePoints = [
  {
    title: "JR 패스로 탈 수 있습니다",
    desc: "N'EX는 JR 열차이므로 JR 패스 소지자는 지정석을 포함해 추가 요금 없이 탑니다. 7일권이나 14일권이 있다면 나리타에 도착한 날 가장 간단한 선택입니다. 좌석은 공항의 JR 매표소(미도리노마도구치)에서 예약하세요.",
  },
  {
    title: "주요 역까지 환승 없이",
    desc: "N'EX는 도쿄, 시나가와, 시부야, 신주쿠, 이케부쿠로, 요코하마까지 갈아타지 않고 갑니다. 도쿄 서쪽에 묵으면서 짐이 많은 여행자에게 가장 편한 방법입니다.",
  },
  {
    title: "외국 여권 소지자용 왕복 티켓",
    desc: `JR 동일본은 N'EX 도쿄 왕복 티켓을 성인 ¥5,200, 어린이 ¥2,600에 판매합니다. 14일 동안 일반실 지정석으로 공항 출발 1회와 공항행 1회를 탈 수 있습니다. 신주쿠까지 편도 2장은 ¥6,660이므로 ¥1,460을 절약합니다. 나리타공항 제1터미널역 또는 제2·3터미널역에서만 일본 외 여권을 제시하고 받을 수 있습니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    title: "30분 간격, 요금은 시즌에 따라 달라집니다",
    desc: `JR 동일본은 도쿄, 신주쿠, 요코하마 방면 열차가 하루 대부분의 시간대에 30분 간격으로 운행하며, 요금 중 지정석 부분이 비수기에는 ¥200 싸고 성수기에는 ¥200 비싸다고 안내합니다. 따라서 ¥3,140과 ¥3,330은 일반 시즌 요금입니다. ${CHECKED}에 확인했습니다.`,
  },
];

const skylinerPoints = [
  {
    title: "게이세이에서 가장 빠른 시내행 열차",
    desc: `게이세이는 스카이라이너의 소요 시간을 나리타공항 제2·3터미널에서 우에노까지 41분으로 안내하며, 도쿄 중심부까지 "최단 36분"이라고 설명합니다. 닛포리에서 JR이나 지하철로 조금만 가면 도쿄 대부분의 지역에 닿습니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    title: "¥2,580은 두 부분으로 나뉩니다",
    desc: `요금은 운임 ¥1,280과 라이너 티켓 ¥1,300을 합한 ¥2,580이며, 운임 부분을 IC 카드로 내면 ¥2,567입니다. 어린이는 ¥1,290입니다. 게이세이의 영어 요금표에는 아직 이전 요금 ¥2,470이 남아 있지만, 일본어 승차권 페이지와 공식 FAQ는 모두 ¥2,580으로 안내하므로 이 페이지는 ¥2,580을 씁니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    title: "JR 패스로는 탈 수 없습니다",
    desc: "스카이라이너는 JR이 아니라 민영 철도인 게이세이 전철의 열차입니다. JR 패스 소지자는 이용할 수 없습니다. 게이세이는 스카이라이너와 도쿄 서브웨이 24·48·72시간권을 묶은 티켓도 판매하며, 도쿄를 지하철로 다닐 계획이라면 이쪽이 더 저렴합니다.",
  },
  {
    title: "1시간에 3편, 미리 사면 더 저렴합니다",
    desc: `게이세이는 스카이라이너가 1시간에 3편 운행한다고 안내합니다. 게이세이의 할인 티켓은 편도 ¥2,310, 왕복 ¥4,500으로 현장 매표소의 ¥2,580·¥5,160보다 저렴하며, e티켓으로 사거나 공항 스카이라이너 카운터에서 교환합니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    title: "도쿄 동쪽이나 북쪽에 묵는 여행자에게 적합",
    desc: "숙소가 아사쿠사, 우에노, 아키하바라이거나 도쿄 메트로·도에이 노선이 닿는 곳이라면, 스카이라이너와 지하철을 함께 이용하는 편이 N'EX보다 빠르고 저렴한 경우가 많습니다.",
  },
];

const skylinerVsNexRows = [
  { feature: "운영사", skyliner: "게이세이(민영 철도)", nex: "JR 동일본" },
  { feature: "편도 요금", skyliner: "¥2,580(IC 카드 ¥2,567)", nex: "도쿄 ¥3,140, 신주쿠 ¥3,330" },
  { feature: "공식 소요 시간", skyliner: "게이세이 우에노까지 41분", nex: "도쿄역까지 최단 53분" },
  { feature: "JR 패스", skyliner: "이용 불가", nex: "이용 가능(지정석 포함, 추가 요금 없음)" },
  { feature: "IC 카드 결제", skyliner: "운임 부분만, 라이너 티켓은 별도", nex: "가능" },
  { feature: "환승 없이 가는 역", skyliner: "닛포리, 게이세이 우에노", nex: "도쿄, 시나가와, 시부야, 신주쿠, 이케부쿠로, 요코하마" },
  { feature: "운행 간격", skyliner: "1시간에 3편", nex: "30분 간격" },
  { feature: "가장 저렴하게 사는 방법", skyliner: "할인 티켓 편도 ¥2,310, 왕복 ¥4,500", nex: "왕복 티켓 14일 ¥5,200" },
];

const destinationRows = [
  { dest: "닛포리", pick: "스카이라이너", note: "도쿄 중심부로 가는 가장 빠른 열차이며, 같은 역에서 야마노테선으로 갈아탑니다." },
  { dest: "게이세이 우에노", pick: "스카이라이너", note: "스카이라이너 종착역으로, 게이세이 기준 제2·3터미널에서 41분입니다." },
  { dest: "아사쿠사·아키하바라", pick: "스카이라이너 또는 액세스 특급", note: "스카이라이너로 우에노나 닛포리까지 간 뒤 조금 더 이동하거나, 액세스 특급으로 아사쿠사까지 환승 없이 50분입니다." },
  { dest: "도쿄역", pick: "N'EX", note: "최단 53분, 환승 없이 ¥3,140입니다." },
  { dest: "시부야", pick: "N'EX", note: "같은 열차로 환승 없이 ¥3,330입니다." },
  { dest: "신주쿠", pick: "N'EX", note: "환승 없이 가므로 짐을 들고 갈아탈 필요가 없습니다. ¥3,330입니다." },
  { dest: "요코하마", pick: "N'EX", note: "환승 없이 ¥4,480입니다. 도쿄 남쪽이라면 N'EX를 고르세요." },
];

const busFareRows = [
  { airport: "나리타(NRT)", time: "도쿄역행 공식 시각표 기준 1시간 50분", price: "¥2,900~3,600", note: "노선별: 디즈니 ¥2,900, 도쿄역 ¥3,100, 신주쿠 ¥3,600" },
  { airport: "하네다(HND)", time: "교통 상황에 따라 다름, 나리타보다 훨씬 짧음", price: "¥1,000~1,400", note: "도쿄역 ¥1,200, 시부야 ¥1,300, 신주쿠 ¥1,400" },
];

const busPoints = [
  {
    title: "무겁거나 큰 짐이 있을 때",
    desc: "공항 리무진 버스는 짐을 짐칸에 싣습니다. 열차 안이나 에스컬레이터에서 짐을 들고 다닐 필요가 없습니다. 가족 여행, 스키 장비, 큰 캐리어가 있는 여행자에게 특히 편합니다.",
  },
  {
    title: "주요 호텔까지 직행",
    desc: "리무진 버스 노선은 신주쿠, 시부야, 도쿄역, 아카사카, 이케부쿠로 등 주요 호텔 지역에 바로 정차하며, 일부 노선은 개별 호텔에도 정차합니다. 노선은 T-CAT(도쿄 시티 에어 터미널) 시각표에서 확인하세요.",
  },
  {
    title: "환승이 없고, 막차가 더 늦습니다",
    desc: "많은 노선이 주요 호텔과 지역까지 바로 가므로 한 번 타면 숙소 근처에서 내립니다. 어린아이나 고령의 동행자, 짐이 많을 때 편합니다. 공항버스는 대부분의 공항 열차보다 저녁 늦게까지 운행하므로, 열차가 끊길 무렵 도착하면 택시 다음으로 가장 저렴한 방법인 경우가 많습니다. 이용할 노선의 막차 시각을 확인하세요.",
  },
  {
    title: "교통 체증의 영향을 받습니다",
    desc: "도쿄의 고속도로는 출퇴근 시간(오전 7~9시, 오후 5~8시)에 심하게 막힐 수 있습니다. 이 시간대에 이동한다면 시간을 넉넉히 잡거나, 열차를 타고 무거운 짐은 택배(다큐빈)로 호텔에 보내는 방법을 고려하세요.",
  },
  {
    title: "성수기에는 미리 예약",
    desc: "성수기에 미리 예약하면 인기 노선의 좌석을 확보하고 요금을 확정할 수 있으며, 장거리 비행 후 공항 카운터에서 줄을 서지 않아도 됩니다.",
  },
];

const transferTips = [
  {
    title: "도착 전에 IC 카드를 준비하세요",
    desc: "Suica 앱으로 충전한 IC 카드(Suica 또는 PASMO)가 있으면 도착하자마자 개찰구를 통과할 수 있고 자동발매기 앞에서 줄을 서지 않아도 됩니다. IC 카드가 없다면 나리타와 하네다의 IC 카드 발매기에서 영어 화면을 쓸 수 있습니다. 게이세이가 안내하는 주의점이 하나 있습니다. IC 카드로는 스카이라이너의 운임 ¥1,280 부분만 낼 수 있고, 라이너 티켓 ¥1,300은 따로 사야 합니다.",
  },
  {
    title: "심야 도착 시 선택지가 적습니다",
    desc: `하네다에서는 시나가와행 게이큐 막차가 제3터미널에서 00:08에 출발하며, 그 이후에는 심야 액세스 버스(00:00~02:00에 공항 출발, 신주쿠·이케부쿠로 ¥2,800, 도쿄·긴자·아사쿠사·아키하바라 ¥1,900)나 차량만 남습니다. 나리타에서는 스카이라이너 막차가 평일 23:00, 주말·공휴일 22:40에 공항을 출발합니다. 하네다는 택시 요금을 전혀 공개하지 않고, 나리타의 정액 요금은 통행료를 빼고도 ¥23,500부터이므로 추측하지 말고 예약 픽업 비용을 예산에 넣으세요. 시각과 버스 요금은 ${CHECKED}, 스카이라이너 출발 시각과 택시 요금은 ${CHECKED_TAXI}에 확인했습니다.`,
  },
  {
    title: "JR 패스 이용자는 탑승 전에 패스를 교환하세요",
    desc: "JR 패스 교환권을 가지고 나리타에 도착했다면, N'EX를 타기 전에 도착 로비의 JR 동일본 트래블 서비스 센터에서 패스로 교환하세요. 교환권만으로는 개찰구를 통과할 수 없습니다.",
  },
  {
    title: "수하물 배송(다큐빈)을 고려하세요",
    desc: "일본의 택배 서비스(가장 흔한 곳은 야마토 운수)는 공항에서 호텔까지 짐을 보내 주며, 보통 다음 날 도착합니다. 열차로 가볍게 이동할 수 있고 무거운 캐리어를 끌고 역을 지나지 않아도 됩니다. 요금은 위의 교통 회사가 아니라 택배 회사가 정하므로, 도착 로비의 카운터에서 짐 크기에 맞는 요금을 확인하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "나리타·하네다 공항에서 도쿄 시내로 가는 가장 좋은 방법은?",
    a: `공항과 숙소 위치에 따라 다릅니다. 나리타에서는 게이세이 스카이라이너가 도쿄 동쪽까지 가장 빠르고(게이세이 우에노까지 41분, ¥2,580), 나리타 익스프레스는 도쿄역과 도쿄 서쪽에 맞습니다(도쿄역까지 최단 53분, ¥3,140, 신주쿠 ¥3,330, JR 패스로 추가 요금 없음). 하네다에서는 게이큐 공항선(시나가와까지 11분, ¥330)이나 도쿄 모노레일(하마마쓰초까지 13분, ¥520)이 시간과 요금 모두 가장 유리합니다. 짐이 무거우면 공항 리무진 버스가 호텔과 역 정류장까지 바로 갑니다. 나리타~도쿄역 ¥3,100, 하네다~도쿄역 ¥1,200입니다. 요금과 소요 시간은 ${CHECKED_TODAY}에 각 회사 사이트에서 확인했습니다.`,
  },
  {
    q: "나리타에서 도쿄까지 가장 저렴한 방법은?",
    a: `가장 저렴한 열차는 게이세이 본선 특급으로 게이세이 우에노까지 ¥1,060(IC 카드 ¥1,052)입니다. 게이세이나리타를 경유하는 일반 열차로, 이름은 특급이지만 특급 요금이 없습니다. 더 빠른 나리타 스카이 액세스선을 달리는 액세스 특급은 닛포리·게이세이 우에노까지 ¥1,280(IC 카드 ¥1,267)이며 아사쿠사까지 50분입니다. 둘 다 예약이 필요 없습니다. JR 패스가 있다면 나리타 익스프레스를 추가 요금 없이 탈 수 있으므로 그쪽이 더 편합니다. 요금은 ${CHECKED}에 게이세이에서 확인했습니다.`,
  },
  {
    q: "나리타에서 도쿄까지 얼마나 걸리나요?",
    a: `열차로 약 40분~1시간, 버스는 더 걸립니다. 게이세이는 스카이라이너를 나리타 제2·3터미널에서 게이세이 우에노까지 41분으로 안내하고, JR 동일본은 가장 빠른 나리타 익스프레스가 도쿄역까지 53분이라고 안내합니다. 공항 리무진 버스 시각표에서는 나리타 제1터미널 7:25 출발 버스가 도쿄역에 9:05 도착(1시간 40분), 제1터미널 10:35 출발 버스가 신주쿠역에 12:20 도착(1시간 45분)이며, 교통 체증은 반영되지 않았습니다. ${CHECKED_TODAY}에 각 회사 사이트에서 확인했습니다.`,
  },
  {
    q: "하네다 공항에서 도쿄 시내까지 어떻게 가나요?",
    a: `열차로 11~13분이면 시내 가장자리에 닿습니다. 게이큐 공항선은 하네다 제3터미널에서 시나가와까지 11분, ¥330이며 신바시, 긴자, 아사쿠사 방면 직통 열차도 있습니다. 도쿄 모노레일은 하네다 급행으로 하마마쓰초까지 13분, ¥520(어린이 ¥260)이며 JR 야마노테선으로 갈아탑니다. 공항 리무진 버스는 도쿄역 ¥1,200, 신주쿠 ¥1,400이며 시각표 기준 제1터미널에서 각각 약 40분이고, 짐은 짐칸에 싣습니다. 시나가와행 게이큐 막차는 제3터미널에서 00:08에 출발합니다. 요금과 소요 시간은 ${CHECKED_TODAY}에 각 회사 사이트에서 확인했습니다.`,
  },
  {
    q: "도쿄 공항 이동편은 미리 예약해야 하나요?",
    a: `열차는 좌석 확보보다 요금 때문에 미리 삽니다. 스카이라이너 할인 티켓은 편도 ¥2,580이 아니라 ¥2,310이고, N'EX 도쿄 왕복 티켓은 신주쿠 편도 2장 ¥6,660 대신 ¥5,200이며, 스카이라이너 + 도쿄 서브웨이 티켓은 ¥2,840부터입니다. 모두 공항에서 수령하므로 카운터에서 걸리는 시간도 생각해야 합니다. 꼭 예약해야 하는 것은 차량이 정해진 서비스입니다. 성수기의 리무진 버스 예약 노선, 그리고 전용·공유 차량 픽업이며, 특히 막차 이후에 도착하는 항공편이라면 예약이 필요합니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "나리타 익스프레스와 스카이라이너 중 어느 쪽이 빠른가요?",
    a: `각 회사의 수치로 보면 도쿄 동쪽은 스카이라이너, 도쿄 서쪽은 N'EX가 빠릅니다. 게이세이는 스카이라이너를 제2·3터미널에서 게이세이 우에노까지 41분으로, JR 동일본은 N'EX를 도쿄역까지 "최단 53분"으로 안내합니다. 다만 스카이라이너는 닛포리와 게이세이 우에노에만 정차하므로, 숙소가 신주쿠, 시부야, 요코하마라면 환승 없이 가는 N'EX가 전체적으로 더 빠른 경우가 많습니다. 요금은 스카이라이너 ¥2,580, N'EX 도쿄 ¥3,140이며, 게이세이의 할인 티켓을 사면 스카이라이너는 ¥2,310입니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "하네다에서 신주쿠까지 어떻게 가나요?",
    a: `세 가지 방법이 있습니다. 게이큐 공항선이 가장 빠르며, 게이큐 자체 추정으로 제3터미널에서 신주쿠까지 30분, 제1·2터미널에서 33분이고 환승이 1회 있습니다. 공항~시나가와 구간만 ¥330입니다. 도쿄 모노레일은 하마마쓰초까지 13분, ¥520이며 이후 야마노테선으로 신주쿠까지 갑니다. 공항 리무진 버스는 신주쿠와 나카노 정류장까지 바로 가며 ¥1,400(어린이 ¥700)이고 짐은 짐칸에 싣습니다. 캐리어가 1인당 하나라면 열차, 세 개라면 버스를 타세요. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "막차 이후에 도착하면 어떻게 하나요?",
    a: `하네다에서는 시나가와행 게이큐 막차가 제3터미널에서 00:08에 출발해 00:20에 도착합니다. 그 이후의 공식 수단은 심야 액세스 버스로, 00:00~02:00에 공항을 출발하며 신주쿠·이케부쿠로 ¥2,800, 도쿄·긴자·아사쿠사·아키하바라 ¥1,900이고 이 정류장들에만 정차합니다. 나리타에서는 스카이라이너 막차가 평일 23:00, 주말 22:40에 공항을 출발해 게이세이 우에노에 각각 23:48, 23:28에 도착합니다. 그 이후에 원하는 주소까지 가는 방법은 예약한 차량뿐이며, 이때는 승차권보다 픽업 비용을 내는 것이 맞습니다. 열차 시각은 ${CHECKED}, 스카이라이너 출발 시각은 ${CHECKED_TAXI}에 확인했습니다.`,
  },
  {
    q: "하네다에서 도쿄 시내까지 얼마나 걸리나요?",
    a: `하네다는 나리타보다 시내에 훨씬 가깝습니다. 게이큐 자체 추정으로 제3터미널에서 시나가와 11분, 도쿄 20분, 시부야 23분, 요코하마 23분, 신주쿠 30분, 아사쿠사 34분, 이케부쿠로 38분이며, 제1·2터미널에서는 약 3분 더 걸립니다. 도쿄 모노레일은 하마마쓰초까지 13분이며 약 5분 간격으로 운행합니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "나리타공항에서 IC 카드를 쓸 수 있나요?",
    a: "네. IC 카드(Suica, PASMO)는 나리타에서 게이세이 열차와 N'EX에 쓸 수 있습니다. 스카이라이너에서는 운임 ¥1,280 부분(IC 카드 ¥1,267)에만 쓸 수 있고, 라이너 티켓 ¥1,300은 따로 삽니다. 하네다에서는 게이큐선과 도쿄 모노레일 모두 IC 카드를 쓸 수 있습니다. IC 카드는 공항 도착 로비의 자동발매기에서 충전하세요.",
  },
  {
    q: "나리타 익스프레스는 탈 만한가요?",
    a: `JR 패스가 있다면 확실히 그렇습니다. 지정석까지 추가 요금 없이 탈 수 있고 가장 편한 방법입니다. 패스가 없으면 도쿄역 ¥3,140, 시나가와·시부야·신주쿠 ¥3,330이며 환승 없이 갑니다. 귀국편도 나리타라면 ¥5,200 왕복 티켓이 더 저렴합니다. 요금 중 지정석 부분은 비수기에 ¥200 싸고 성수기에 ¥200 비쌉니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "나리타에서 신주쿠까지 어떻게 가나요?",
    a: `가장 간단한 방법은 나리타 익스프레스로, 신주쿠까지 환승 없이 ¥3,330(JR 패스로 추가 요금 없음)입니다. 다른 방법은 게이세이 스카이라이너로 닛포리까지 간 뒤(게이세이 기준 게이세이 우에노까지 41분) JR 야마노테선으로 갈아타는 것으로, ¥2,580으로 더 저렴하지만 숙소까지 환승과 계단이 있습니다. 리무진 버스는 신주쿠 정류장까지 ¥3,600이며 짐은 짐칸에 싣습니다. ${CHECKED}에 확인했습니다.`,
  },
  {
    q: "JR 패스로 스카이라이너를 탈 수 있나요?",
    a: "아니요. 스카이라이너는 민영 철도인 게이세이 전철의 열차이며 JR 패스가 적용되지 않습니다. JR 패스 소지자는 JR 동일본의 N'EX를 타세요. 지정석을 포함해 추가 요금 없이 탈 수 있습니다. JR 패스가 없다면 도쿄 동쪽으로 갈 때 스카이라이너가 좋은 선택입니다.",
  },
  {
    q: "도쿄에서 공항 리무진 버스와 열차 중 어느 쪽이 좋나요?",
    a: "무엇을 우선하느냐에 따라 다릅니다. 짐이 무겁거나, 숙소까지 환승 없이 가고 싶거나, 밤늦게 도착하거나, 숙소가 버스 정류장 바로 옆이라면 버스가 유리합니다. 속도와 정시성은 열차가 유리하며, 특히 출퇴근 시간의 정체를 생각하면 더 그렇습니다. 짐이 가볍고 역 근처 호텔로 간다면 대부분 열차가 빠르고, 큰 캐리어를 끌고 간다면 버스가 편합니다.",
  },
  {
    q: "나리타에서 막차는 몇 시인가요?",
    a: `스카이라이너는 게이세이 시각표상 나리타공항역 막차가 평일 23:00(스카이라이너 188호, 제2·3터미널 23:03, 닛포리 23:43, 게이세이 우에노 23:48), 주말·공휴일 22:40(스카이라이너 186호, 닛포리 23:23, 게이세이 우에노 23:28)입니다. 첫차는 스카이라이너 2호로 07:23에 출발해 게이세이 우에노에 08:29에 도착합니다. 게이세이의 일반 열차는 스카이라이너 막차보다 조금 늦게까지 운행하지만, 스카이라이너 시각표에 단일 시각이 나와 있지 않으므로 이용 날짜의 시각표를 확인하세요. ${CHECKED_TAXI}에 확인했습니다.`,
  },
  {
    q: "나리타·하네다에서 도쿄까지 택시 요금은 얼마인가요?",
    a: `나리타는 공항이 정한 6개 구역의 정액 요금이 공개되어 있습니다. 에도가와구·가쓰시카구·아다치구 ¥23,500~¥26,500, 고토구·스미다구·오다이바·히가시야시오 ¥28,000, 주오구·지요다구·다이토구·분쿄구·아라카와구 ¥29,000~¥31,000, 신주쿠구·도시마구·나카노구·시부야구·메구로구·미나토구·시나가와구·오타구 ¥31,500~¥32,500, 이타바시구·기타구·네리마구 ¥34,000~¥36,000, 세타가야구·스기나미구·미타카시·무사시노시 ¥35,500~¥38,500입니다. 범위의 두 금액은 두 가지 고속도로 경로이며, 고속도로 통행료는 별도이고 22:00~05:00에는 할증이 붙습니다. 하네다는 공항이 도쿄와 가나가와를 대상으로 한 정액 제도(통행료 별도)를 안내하지만 금액은 공개하지 않으므로 여기에 적지 않았습니다. ${CHECKED_TAXI}에 확인했습니다.`,
  },
  {
    q: "4명이면 전용 차량 픽업이 이득인가요?",
    a: `요금만 보면 아닙니다. 성인 4명이 나리타에서 신주쿠까지 갈 때 공개 요금으로 계산하면 리무진 버스는 ¥14,400(1인 ¥3,600, 짐은 짐칸), N'EX는 ¥13,320(1인 ¥3,330), 정액 택시는 ¥31,500~¥32,500 + 통행료(1인 ¥7,875~¥8,125)입니다. 하네다는 시나가와까지 게이큐가 1인 ¥330이므로 차이가 더 큽니다. 차량이 맞는 경우는 요금이 아닌 다른 조건이 있을 때입니다. 막차 이후 도착(하네다 00:08, 나리타 23:00 또는 22:40), 버스가 서지 않는 호텔, 손보다 많은 짐, 또는 5명 이상으로 7인승이나 10인승을 좌석이 아닌 차량 단위로 예약하는 경우입니다. 요금은 ${CHECKED}, 택시 구역은 ${CHECKED_TAXI}에 확인했습니다.`,
  },
  {
    q: "나리타·하네다 리무진 버스 요금은 얼마인가요?",
    a: `공항별 단일 요금은 없고 노선마다 요금이 다릅니다. 나리타에서는 디즈니 리조트 ¥2,900, 도쿄역·T-CAT ¥3,100, 신주쿠·시부야 ¥3,600이며, 도쿄역행 공식 시각표의 소요 시간은 약 1시간 50분입니다. 하네다에서는 도쿄역 ¥1,200, 시부야 ¥1,300, 신주쿠·나카노 ¥1,400입니다. ${CHECKED}에 확인했습니다.`,
  },
];

const stayAreas = [
  withKlookLocale(tokyoAirportStayAreas[0], LOCALE, {
    area: "도쿄역·마루노우치",
    why: "나리타에서 N'EX로 약 60분, 환승 없이 도착합니다.",
  }),
  withKlookLocale(tokyoAirportStayAreas[1], LOCALE, {
    area: "신주쿠",
    why: "N'EX 정차역(나리타에서 약 90분)이자 리무진 버스 정류장이 있습니다. 하네다에서는 게이큐선으로 환승 1회, 약 37분입니다.",
  }),
  withKlookLocale(tokyoAirportStayAreas[2], LOCALE, {
    area: "우에노·아사쿠사",
    why: "게이세이 스카이라이너로 닛포리까지 41분, 게이세이 우에노까지 약 44분이라 나리타에서 가장 빨리 도착하는 지역입니다.",
  }),
];

const tripPrep = [
  withKlookLocale(tokyoAirportTripPrep[0], LOCALE, {
    label: "클룩 일본 eSIM",
    why: "세관을 통과할 때 이미 모바일 데이터가 되면 승강장, 버스 정류장, 호텔 체크인을 SIM 카운터 줄을 서지 않고 바로 찾을 수 있습니다.",
    ctaLabel: "클룩에서 eSIM 보기 →",
  }),
  withKlookLocale(tokyoAirportTripPrep[1], LOCALE, {
    label: "도쿄 서브웨이 티켓(24·48·72시간)",
    why: "위의 공항 승차권은 시내에 도착한 뒤의 이동에는 쓸 수 없습니다. 서브웨이 티켓은 24·48·72시간 동안 도쿄 메트로와 도에이 지하철 전 노선에 쓸 수 있습니다.",
    ctaLabel: "서브웨이 티켓 보기 →",
  }),
  withKlookLocale(luggageDeliveryCards.tokyoAirportTransfer, LOCALE, {
    label: "수하물 배송(도쿄 호텔 ⇔ 나리타·하네다)",
    ctaLabel: "호텔 ⇔ 공항 배송 보기 →",
    why: "위의 모든 방법은 캐리어 2개보다 작은 가방 하나로 이동할 때 훨씬 편합니다. 짐 1개 단위로 양방향 예약할 수 있어 출국일에 호텔에서 공항으로 캐리어를 보낼 수 있습니다. 호텔 맡김 마감 시각은 상품 페이지에서 날짜별로 확인하세요.",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "일본 수하물 배송 가이드(영어) →" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "나리타 공항에서 도쿄 시내 가는 법" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoAirportTransferPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            아래 요금과 소요 시간은 모두 {CHECKED}에 각 교통 회사 사이트에서 확인했으며, 택시 정액 요금과 스카이라이너
            첫차·막차는 {CHECKED_TAXI}에 확인했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "나리타·하네다", "N'EX vs 스카이라이너"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>나리타 공항에서 도쿄 시내로 가는 가장 빠른 방법</strong>은 <strong>게이세이 스카이라이너(Keisei Skyliner)</strong>로{" "}
          게이세이 우에노까지 <strong>41분, ¥2,580</strong>입니다. 가장 저렴한 방법은{" "}
          <strong>게이세이 본선 특급 ¥1,060</strong>이고, <strong>나리타 익스프레스(N&apos;EX)</strong>는{" "}
          <strong>도쿄역</strong>까지 <strong>최단 53분, ¥3,140</strong>입니다(JR 패스로 추가 요금 없음). 게이세이는 2027년 3월
          13일부터 스카이라이너 요금이 ¥200 올라 ¥2,780이 된다고 발표했습니다. <strong>하네다 공항에서 도쿄</strong>까지는{" "}
          <strong>게이큐 공항선</strong>으로 <strong>시나가와까지 11분, ¥330</strong>, <strong>도쿄 모노레일</strong>로{" "}
          <strong>하마마쓰초까지 13분, ¥520</strong>이며, <strong>공항 리무진 버스</strong>는 제1터미널에서 도쿄역까지 약 40분,{" "}
          <strong>¥1,200</strong>입니다(정류장별 요금은{" "}
          <Link href="/guides/transport/tokyo-airport-limousine-bus">공항 리무진 버스 나리타·하네다 요금 가이드(영어)</Link>
          에 정리했습니다). 모두 성인 편도 요금이며 {CHECKED_TODAY}에 각 회사 사이트에서 확인했습니다. 나리타에서 정액 택시는
          구역별 <strong>¥23,500~¥38,500</strong>이며 통행료는 별도입니다(나리타공항, {CHECKED_TAXI}).
        </p>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>나리타에서 가장 저렴</p>
                <p className={styles.verdictStatValue}>게이세이 본선 특급(¥1,060)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>나리타에서 가장 빠름</p>
                <p className={styles.verdictStatValue}>게이세이 스카이라이너(41분)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>하네다에서 가장 저렴</p>
                <p className={styles.verdictStatValue}>게이큐 시나가와행(¥330)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>기준:</strong> JR 패스가 있거나 도쿄 서쪽(신주쿠, 시부야, 요코하마)으로 간다면{" "}
              <strong>나리타 익스프레스(N&apos;EX)</strong>를 타세요. 우에노나 도쿄 동쪽으로 간다면{" "}
              <strong>게이세이 스카이라이너</strong>를 타세요. <strong>하네다</strong>에서는 빠르고 저렴하고 이해하기 쉬운 게이큐선을
              타세요.
            </p>
          </div>
        </div>

        <ArrivalQuickBlock simbye airportTaxi />

        <EsimCtaTop />

        {/* Hotel area against airport */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>숙소 지역별</span>
          <h2 className={styles.sectionTitle}>숙소 지역별로 어떤 공항 교통편이 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            숙소 지역을 이미 정했다면 이 표 하나로 충분합니다. 숙소 지역의 행에서 가장 빠른 방법, 가장 저렴한 방법, 캐리어를 들고
            갈아타지 않아도 되는 방법이 있는지를 확인하세요. 나리타에서 도쿄 서쪽은 N&apos;EX, 동쪽은 게이세이가 편하고, 하네다에서는
            게이큐선으로 다섯 지역 모두 갈 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["숙소 지역", "나리타에서 가장 빠름", "나리타에서 가장 저렴", "하네다에서 가장 빠름", "환승 없이 가는 방법"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.area}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.naritaFast}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.naritaCheap}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.hanedaFast}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.direct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            요금과 나리타 소요 시간은 {CHECKED}에 JR 동일본, 게이세이, 공항 리무진에서 확인했습니다. 하네다 소요 시간은 게이큐의
            자체 추정치이며 환승 시간은 포함되지 않습니다. 아직 숙소를 고르는 중이라면{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo">도쿄 숙소 지역 가이드(영어)</Link>에서 같은 지역을 노선과
            공항 기준으로 비교하고,{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary">도쿄 5일 일정(영어)</Link>에서 긴 일정이 야마노테선의 어느 쪽에서
            주로 움직이는지 확인할 수 있습니다.
          </p>
        </section>

        {/* Every option, one table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금과 소요 시간</span>
          <h2 className={styles.sectionTitle}>도쿄 공항 이동 요금과 소요 시간은?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            두 공항의 11가지 방법을 성인 편도 요금과 각 회사가 공개한 소요 시간으로 비교했으며, 공항별로 저렴한 순서입니다. 나리타는{" "}
            <strong>¥1,060부터 ¥38,500까지</strong> 차이가 크고, 하네다에서 시내까지 가장 저렴한 방법은{" "}
            <strong>¥330</strong>입니다. 회사가 수치를 공개하지 않은 칸은 그렇게 적었습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["공항", "교통수단", "공식 소요 시간", "성인 편도 요금", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {allOptionRows.map((row) => (
                    <tr key={`${row.airport}-${row.option}`}>
                      <td style={{ fontSize: "0.85rem" }}>{row.airport}</td>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                        {row.source}, {row.taxi ? CHECKED_TAXI : row.fresh ? CHECKED_TODAY : CHECKED}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>마지막 확인: {CHECKED_TODAY_ISO}</strong>({CHECKED_TODAY}로 표시한 행, 각 회사 공식 페이지):{" "}
            <a href="https://www.jreast.co.jp/en/multi/nex/tickets/" target="_blank" rel="noopener noreferrer">JR 동일본(N&apos;EX)</a>,{" "}
            <a href="https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php" target="_blank" rel="noopener noreferrer">게이세이(스카이라이너)</a>,{" "}
            <a href="https://www.keikyu.co.jp/ride/ticket/" target="_blank" rel="noopener noreferrer">게이큐</a>,{" "}
            <a href="https://www.tokyo-monorail.co.jp/english/guidance/train_info.html" target="_blank" rel="noopener noreferrer">도쿄 모노레일</a>,{" "}
            <a href="https://www.limousinebus.co.jp/en/timetable/list/" target="_blank" rel="noopener noreferrer">공항 리무진</a>.
            다른 행은 출처 칸에 확인 날짜를 적었습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={skylinerUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              클룩에서 스카이라이너 예약 →
            </KlookLink>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 N&apos;EX 왕복 티켓 예약 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            클룩 페이지는 새 탭에서 열립니다. 클룩 가격은 날짜에 따라 달라지므로 이 페이지에는 적지 않았습니다. 이용 날짜의 가격은
            상품 페이지에서 확인하세요. 위의 철도 요금은 현장 매표소 요금이며, 두 회사 모두 더 저렴한 외국인 여행자용 티켓을
            판매합니다. 아래{" "}
            <a href="#prebuy" style={{ color: "var(--text)", fontWeight: 600 }}>사전 구매 표</a>를 참고하세요.
          </p>
        </section>

        {/* Narita master table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>나리타공항(NRT)</span>
          <h2 className={styles.sectionTitle}>나리타 공항에서 도쿄 시내까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            방법은 여섯 가지이며, 속도보다 숙소 위치를 기준으로 고르는 것이 맞습니다. 나리타는 시내에서 동쪽으로 약 60~70km 떨어져
            있어 어떤 방법이든 이동 시간이 깁니다. 가장 빠른 열차는 41분, 가장 저렴한 열차는 ¥1,060입니다. 요금은 성인 편도이며,
            회사가 수치를 공개하지 않은 칸은 추측하지 않고 그렇게 적었습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["교통수단", "공식 소요 시간", "성인 편도 요금", "운행 간격", "하차 지점"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {naritaMasterRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.often}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lands}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {CHECKED}에 확인: 스카이라이너와 게이세이 요금은 게이세이의 일본어 스카이라이너 승차권 페이지와 영어 FAQ(운임 ¥1,280 +
            라이너 티켓 ¥1,300), 소요 시간은 게이세이의 영어 경로 안내 페이지, N&apos;EX 요금과 30분 간격은 JR 동일본, 버스 요금과
            도쿄역 시각표는 공항 리무진에서 확인했습니다. 게이세이의 영어 요금표에는 아직 2025년 이전의 스카이라이너 요금 ¥2,470이
            남아 있으며, 이 페이지는 현재 요금 ¥2,580을 씁니다. 이 회사들은 택시 요금을 공개하지 않으므로 이 표에는 택시 요금을
            적지 않았습니다.
          </p>
        </section>

        {/* Haneda master table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>하네다공항(HND)</span>
          <h2 className={styles.sectionTitle}>하네다 공항에서 도쿄 시내까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하네다는 도쿄 중심부에서 15~20km 거리이며, 시내 이동과 비슷합니다. ¥330, 11분이면 야마노테선의 시나가와에 도착합니다.
            하네다에서는 속도보다 짐의 양과 항공편 도착 시각이 중요합니다. 짐이 문제라면{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={{ color: "var(--red)", fontWeight: 600 }}>
              일본 수하물 배송(영어)
            </Link>
            으로 도착층 카운터에서 호텔까지 보낼 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["교통수단", "공식 소요 시간", "성인 편도 요금", "운행 간격", "하차 지점"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hanedaMasterRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.often}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.lands}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {CHECKED}에 확인: 게이큐 요금과 예상 소요 시간은 게이큐의 공항 교통 사이트, 모노레일 요금과 13분·약 5분 간격은 도쿄
            모노레일, 버스와 액세스 버스 요금은 공항 리무진에서 확인했습니다. 게이큐의 ¥330은 제3터미널~시나가와 요금(IC 카드
            ¥327)이며, 시나가와 이후 요금은 갈아타는 노선에 따라 다릅니다.
          </p>
        </section>

        {/* Cheapest */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가장 저렴한 방법</span>
          <h2 className={styles.sectionTitle}>나리타에서 도쿄까지 가장 저렴한 방법은?</h2>
          <p className={styles.bodyText}>
            게이세이 우에노까지 <strong>게이세이 본선 특급 ¥1,060</strong>(IC 카드 ¥1,052)입니다. 일반 통근용 특급이므로 이름과 달리
            특급 요금도 좌석 예약도 없이 그냥 타면 됩니다. 게이세이가 이 열차의 소요 시간을 하나의 수치로 공개하지 않는다는 점, 그리고
            짐 공간이 적다는 점이 단점입니다.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>¥1,060: 게이세이 본선 특급</strong>. 게이세이나리타와 후나바시를 거쳐 게이세이 우에노까지 갑니다. 공항에서 가장 저렴한 열차입니다.</li>
            <li><strong>¥1,280: 게이세이 액세스 특급</strong>. 더 빠른 나리타 스카이 액세스선으로 닛포리·게이세이 우에노까지 갑니다(IC 카드 ¥1,267). 게이세이 기준 아사쿠사까지 50분이며, 환승 없이 니혼바시, 신바시, 시나가와까지 운행합니다.</li>
            <li><strong>¥2,580: 게이세이 스카이라이너</strong>. 게이세이의 할인 티켓으로는 ¥2,310입니다. 라이너 티켓 ¥1,300을 내고 지정석, 짐 선반, 41분의 소요 시간을 얻습니다.</li>
            <li><strong>¥0: JR 패스 소지자의 N&apos;EX</strong>. 지정석이 포함되어 있어, 패스 소지자에게는 편하면서도 가장 저렴한 방법입니다.</li>
          </ul>
          <p className={styles.bodyText}>
            정리하면 ¥1,060은 가장 느린 열차, ¥2,580은 가장 빠른 열차입니다. 요금을 아끼고 싶고 지정석이 필요 없다면 대부분 ¥1,280
            액세스 특급을 타면 됩니다. 요금은 {CHECKED}에 게이세이에서 확인했으며, 본선 요금은 게이세이 역 요금표에 적힌 금액입니다.
          </p>
        </section>

        {/* Which airport is closer */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>나리타 vs 하네다</span>
          <h2 className={styles.sectionTitle}>도쿄의 두 공항 중 시내에서 더 가까운 곳은?</h2>
          <p className={styles.bodyText}>
            <strong>하네다</strong>가 훨씬 가깝고, 각 회사의 수치로도 확인됩니다. 게이큐는 <strong>하네다 제3터미널에서 시나가와까지
            11분, ¥330</strong>으로 안내합니다. <strong>나리타</strong>에서 가장 빠른 열차는 스카이라이너로{" "}
            <strong>게이세이 우에노까지 41분, ¥2,580</strong>이고, 도쿄역까지 가장 빠른 열차는 N&apos;EX로{" "}
            <strong>&ldquo;최단 53분&rdquo;, ¥3,140</strong>입니다. 하네다에 도착하면 공항을 나서기 전에 이미 약 30분과 1인당 약{" "}
            <strong>¥2,250</strong>을 절약하는 셈입니다. 나리타는 시내에서 동쪽으로 약 60~70km, 하네다는 남쪽으로 15~20km 떨어져
            있어, 나리타는 장거리 이동이고 하네다는 시내 열차 이동입니다.
          </p>
          <p className={styles.bodyText}>
            항공권을 고르는 단계라면 이 차이를 계산에 넣으세요. 나리타 항공권이 하네다보다 1인당 약 ¥2,500 이상 저렴하지 않다면 공항
            이동 비용으로 차액이 사라집니다. 출국일에도 마찬가지입니다. 나리타의 이른 아침 출발편은 스카이라이너 첫차보다 먼저
            출발하기 때문입니다. 수치는 {CHECKED}에 확인했습니다. 환승 대기 시간도 같은 기준으로 판단합니다. 하네다는 항공편 사이 약
            6시간, 나리타는 약 8시간부터 시내에 다녀올 수 있습니다.{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary">도쿄 환승 일정(영어)</Link>에서 대기 시간별로 시내에서 보낼 수
            있는 시간을 계산했고,{" "}
            <Link href="/guides/attractions/tokyo-layover-tour">도쿄 환승 투어 가이드(영어)</Link>에서 공항에서 출발하고 공항으로
            돌아오는 가이드 투어를 정리했습니다.
          </p>
        </section>

        {/* N'EX Guide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>나리타 익스프레스</span>
          <h2 className={styles.sectionTitle}>나리타 익스프레스(N&apos;EX)는 어떻게 이용하나요?</h2>
          <p className={styles.bodyText}>
            JR 동일본의 전석 지정석 특급으로, 나리타의 두 터미널에서 도쿄, 시나가와, 시부야, 신주쿠, 이케부쿠로, 요코하마까지 환승
            없이 가며 하루 대부분의 시간대에 30분 간격으로 운행합니다. 승차권과 특급권이 모두 필요하며, 아래 요금은 두 가지를 합한
            금액입니다.
          </p>
          <div className={styles.stepsList}>
            {nexGuidePoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 N&apos;EX 왕복 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Skyliner Guide */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>게이세이 스카이라이너</span>
          <h2 className={styles.sectionTitle}>게이세이 스카이라이너는 어떻게 이용하나요?</h2>
          <p className={styles.bodyText}>
            게이세이가 나리타 스카이 액세스선으로 닛포리와 게이세이 우에노까지 운행하는 지정석 특급입니다. 나리타에서 가장 빠른 열차이며
            1시간에 3편 운행하고, JR 패스로는 탈 수 없습니다.
          </p>
          <div className={styles.stepsList}>
            {skylinerPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={skylinerUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 스카이라이너 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Skyliner vs N'EX */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>나리타 익스프레스와 스카이라이너 중 어느 쪽이 빠른가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            열차 자체는 <strong>스카이라이너</strong>가 더 빠르고 요금도 저렴합니다. 게이세이 기준 게이세이 우에노까지{" "}
            <strong>41분, ¥2,580</strong>이고, N&apos;EX는 도쿄역까지 <strong>&ldquo;최단 53분&rdquo;, ¥3,140</strong>입니다. 다만
            스카이라이너는 두 역에만 정차합니다. 숙소가 신주쿠, 시부야, 시나가와, 요코하마라면 환승 없이 가는{" "}
            <strong>N&apos;EX</strong>가 <em>숙소까지는</em> 더 빠르며, JR 패스로 추가 요금 없이 탈 수 있으므로 패스 소지자는 N&apos;EX를
            고르면 됩니다.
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
                  {skylinerVsNexRows.map((row) => (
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            <strong>잘 비교하지 않는 세 번째 선택지도 있습니다.</strong> 두 열차는 공항에서 서로 다른 노선을 달리며, 각 노선의 저렴한
            열차도 서로 다릅니다. 나리타 스카이 액세스선에는 스카이라이너와 액세스 특급이, 게이세이 본선에는 일반 특급이 운행합니다.
            같은 회사, 같은 공항이지만 운임은 ¥220 차이로, 액세스 특급은 닛포리까지 ¥1,280, 본선 특급은 게이세이 우에노까지 ¥1,060입니다.
            스카이라이너와 N&apos;EX가 아니라 스카이 액세스선과 본선 중에서 고른다면, 차이는 ¥220을 더 내고 빠른 노선을 타는 것뿐이며
            어느 쪽도 지정석은 없습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            요금과 소요 시간은 {CHECKED}에 JR 동일본과 게이세이에서 확인했습니다. 스카이라이너 소요 시간은 게이세이의 제2·3터미널~게이세이
            우에노 수치, N&apos;EX 소요 시간은 JR 동일본의 도쿄역까지 가장 빠른 열차 수치입니다. 두 회사 모두 요금을 개정하므로 현장
            매표소나 결제 화면에서 확인하세요.
          </p>
        </section>

        {/* By destination */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>목적지별</span>
          <h2 className={styles.sectionTitle}>숙소에 맞는 열차는 어느 것인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            가장 빠른 열차가 아니라 숙소에 맞는 행을 고르세요. 캐리어 두 개를 들고 갈아타는 데 걸리는 시간이 스카이라이너와 N&apos;EX의
            12분 차이보다 깁니다. 두 열차 중에서만 고른다면{" "}
            <Link href="/ko/guides/transport/skyliner-vs-nex">스카이라이너 vs N&apos;EX 비교</Link>에서 요금, 소요 시간, JR 패스
            조건을 역별로 나란히 비교했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["목적지", "추천", "이유"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            아직 호텔을 예약하지 않았다면 이 표를 반대로 보세요. 객실을 예약하기 전에 고르면 도착이 가장 쉬워집니다. 시내에 도착한 뒤
            지하철, JR, 버스, 택시를 어떻게 함께 쓰는지는{" "}
            <Link href="/ko/guides/transport/tokyo-transportation">도쿄 교통 가이드</Link>, 짧은 일정이 야마노테선의 어느 쪽에서 주로
            움직이는지는{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary">도쿄 3일 일정(영어)</Link>에서 확인하세요.
          </p>
        </section>

        {/* Haneda to Shinjuku */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>하네다</span>
          <h2 className={styles.sectionTitle}>하네다에서 신주쿠까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            게이큐 자체 추정으로 <strong>제3터미널에서 30분</strong>, 제1·2터미널에서 33분이며 환승이 1회 있습니다. 그중 공항~시나가와
            구간은 ¥330입니다. 환승 없이 가려면 <strong>신주쿠·나카노 정류장행 리무진 버스 ¥1,400</strong>(어린이 ¥700)을 타고 짐은
            짐칸에 실으세요. 모노레일 경로(하마마쓰초까지 13분, ¥520, 이후 야마노테선)는 신주쿠보다 하마마쓰초, 신바시, 도쿄역으로 갈 때
            맞습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["목적지", "제3터미널에서", "제1·2터미널에서"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {keikyuTimeRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td className={styles.tdPrice}>{row.t3}</td>
                      <td>{row.t12}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            게이큐의 예상 소요 시간이며 {CHECKED}에 확인했습니다. 환승 시간은 포함되지 않았고, 일부 목적지는 환승이 1회 필요합니다.
            ¥330(IC 카드 ¥327)은 제3터미널~시나가와 요금이며 이후 요금은 갈아타는 노선에 따라 다릅니다.{" "}
            <Link href="/ko/guides/transport/ic-cards-japan">IC 카드</Link>가 있으면 자동발매기를 쓰지 않고 모두 결제할 수 있습니다.
          </p>
        </section>

        {/* Limousine Bus */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>공항버스</span>
          <h2 className={styles.sectionTitle}>공항 리무진 버스가 열차보다 나은가요?</h2>
          <p className={styles.bodyText}>
            소요 시간보다 짐이 문제일 때는 버스가 낫습니다. 1인당 부치는 짐 2개를 짐칸에 싣고 내릴 때까지 신경 쓰지 않아도 되며, 많은
            노선이 역 구내가 아니라 호텔 앞에서 끝납니다. 출퇴근 시간에는 버스도 같은 고속도로 정체를 겪으므로 불리합니다. 공항별 단일
            요금은 없고 노선마다 요금이 다릅니다.
          </p>
          <p className={styles.bodyText}>
            면세로 쇼핑했다면 출국할 때 짐 문제가 더 커집니다. 2026년 11월 1일부터{" "}
            <Link href="/guides/money/tax-free-shopping-japan" style={{ color: "var(--red)", fontWeight: 600 }}>
              일본 면세 쇼핑은 환급 방식(영어)
            </Link>
            으로 바뀌어, 체크인 전에 나리타나 하네다에서 세관 확인을 받아야 하고 물품은 기내 수하물로 가지고 있어야 합니다. 항공사
            카운터에 가기 전에 시간을 넉넉히 잡으세요.
          </p>
          <div className={styles.tableWrap} style={{ marginBottom: "1.25rem", marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["공항", "소요 시간", "편도 요금", "비고"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {busFareRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.stepsList}>
            {busPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            노선별 요금, 첫차와 막차, 수하물 허용량, 예약 규정은{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus">도쿄 리무진 버스 요금·시각표 가이드(영어)</Link>에 같은 회사
            페이지를 기준으로 정리했습니다. 위의 버스 요금은 {CHECKED}에 확인했습니다. 도착 공항과 출국 공항이 다르다면{" "}
            <Link href="/guides/transport/narita-to-haneda-transfer">나리타~하네다 이동 가이드(영어)</Link>에서 ¥3,600 직행 버스,
            직통 열차, 필요한 환승 시간을 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={naritaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 나리타 리무진 버스 보기 →
            </KlookLink>
            <KlookLink href={hanedaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 하네다 리무진 버스 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Taxi */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>택시</span>
          <h2 className={styles.sectionTitle}>나리타·하네다에서 도쿄까지 택시 요금은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>나리타</strong>는 미터 요금이 아니라 공개된 정액 요금이 있습니다. 나리타공항이{" "}
            <strong>¥23,500부터 ¥38,500까지 6개 구역</strong>을 정했으며, <strong>고속도로 통행료는 별도</strong>이고{" "}
            <strong>22:00~05:00에는 할증</strong>이 추가됩니다. 도쿄 중심부(주오구, 지요다구, 다이토구, 분쿄구, 아라카와구)는 C구역으로
            운전기사가 어느 고속도로를 타느냐에 따라 <strong>¥29,000 또는 ¥31,000</strong>, 신주쿠와 시부야는 D구역으로{" "}
            <strong>¥31,500 또는 ¥32,500</strong>입니다. <strong>하네다</strong>는 공개된 금액이 없습니다. 공항은 도쿄와 가나가와를
            대상으로 한 정액 제도(통행료 별도)를 안내하지만 금액은 택시 회사에 문의하라고 하며, 확인 당시 도쿄 하이어·택시 협회의 요금
            페이지도 열리지 않아 하네다 금액은 적지 않았습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["구역", "구·시", "게이요 도로 경유", "완간선 경유"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {naritaTaxiRows.map((row) => (
                    <tr key={row.zone}>
                      <td className={styles.tdProvider}>{row.zone}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.wards}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.keiyo}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.bay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            나리타공항이 공개한 택시 정액 요금으로 {CHECKED_TAXI}에 확인했습니다. 두 칸은 공항이 따로 정한 두 가지 고속도로 경로입니다.
            공항은 위의 모든 금액에 더해 <em>&ldquo;고속도로 통행료는 승객이 부담&rdquo;</em>한다고 안내하며, 22:00~05:00에는 심야·이른
            아침 할증이 붙지만 금액은 밝히지 않았습니다. 이 요금은 택시 승강장에서 타는 택시 요금이며, 미리 예약하는 차량은 이 표가
            아니라 운영 회사가 요금을 정합니다.
          </p>
        </section>

        {/* Families */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가족·단체</span>
          <h2 className={styles.sectionTitle}>가족 여행에 가장 좋은 도쿄 공항 교통편은?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            4명이라면 <strong>나리타에서는 리무진 버스</strong>, <strong>하네다에서는 열차</strong>가 맞습니다. 많은 페이지가 차량을
            권하지만, 공개 요금으로 계산하면 4명이 나리타에서 신주쿠까지 정액 택시를 타면{" "}
            <strong>1인 ¥7,875~¥8,125 + 통행료</strong>이고, 버스는 짐을 짐칸에 싣고 <strong>1인 ¥3,600</strong>입니다. 하네다에서는 열차
            구간이 <strong>¥330</strong>입니다. 4명일 때 차량은 1인당 버스보다 저렴해지지 않습니다. 택시보다 저렴해질 뿐입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["교통수단", "계산한 경로", "성인 4명 합계", "1인당", "어린이 동반 시"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {familyRows.map((row) => (
                    <tr key={`${row.option}-${row.route}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.four}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.each}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.kids}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            모든 금액은 위 표의 공개 편도 요금을 인원수로 곱한 것입니다. 게이세이, JR 동일본, 게이큐, 도쿄 모노레일, 공항 리무진 요금은{" "}
            {CHECKED}, D구역 택시 요금은 {CHECKED_TAXI}에 나리타공항에서 확인했으며 통행료는 별도입니다. 회사가 어린이 요금을 공개하지
            않은 경우 성인 요금을 반으로 나누지 않고 그렇게 적었습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            <strong>그럼 숙소 앞까지 가는 차량은 언제 맞을까요?</strong> 공개된 수치로 보면 네 가지 경우이며, 요금보다 숙소 앞까지 간다는
            점이 이유입니다.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>막차 이후에 도착할 때.</strong> 하네다는 00:08 이후, 나리타는 스카이라이너 막차가 평일 23:00, 주말 22:40에 공항을 출발합니다. 그 이후 정류장이 아닌 주소까지 가는 방법은 차량뿐입니다.</li>
            <li><strong>숙소가 버스 노선에 없을 때.</strong> 버스가 1인 ¥3,600인 것은 숙소 근처에 정차할 때뿐입니다. 그렇지 않으면 버스 요금에 택시 요금이 더해집니다.</li>
            <li><strong>짐이 손보다 많을 때.</strong> 성인 2명과 어린이 2명이 캐리어 4개와 유모차를 가지고 닛포리에서 갈아타기는 어렵습니다. 누군가 캐리어를 들고 계단을 한 번 오르면 ¥1,280 액세스 특급으로 아낀 의미가 줄어듭니다.</li>
            <li><strong>5명 이상일 때.</strong> 버스와 열차는 좌석 단위 요금이라 인원수만큼 늘어나지만, 7인승이나 10인승은 차량 단위 요금이라 인원이 늘수록 1인당 금액이 내려갑니다.</li>
          </ul>
          <p className={styles.bodyText}>
            택시 승강장이 아니라 출국 전에 예약하세요. 예약 차량은 운전기사가 항공편 번호를 확인하고 기다리며, 이는 도착 로비에서는 준비할
            수 없습니다. 일행 인원에 맞는 견적을 위 표의 1인당 칸과 비교하고, 버스보다 저렴하지 않다면 버스를 타세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={privateTransferUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              일행 전원 전용 차량 픽업 →
            </KlookLink>
            <KlookLink href={sharedTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              좌석 단위 공유 차량 픽업 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            두 상품 모두 클룩 새 탭에서 열리며 {CHECKED}에 판매 중임을 확인했습니다. 클룩 가격은 적지 않았습니다. 전용 차량 픽업은 지역과
            차량 크기별로 견적이 나오므로 하나의 금액으로는 대부분의 예약과 맞지 않습니다.
          </p>
        </section>

        {/* Booking */}
        <section className={styles.comparisonSection} id="prebuy">
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>공항 교통편은 미리 예약해야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            열차는 미리 사면 좌석이 아니라 더 낮은 요금을 얻습니다. 두 회사 모두 현장 매표소 요금보다 저렴한 외국인 여행자용 티켓을
            판매하며, 둘 다 공항에서 수령합니다. 꼭 예약해야 하는 것은 차량이 정해진 서비스입니다. 성수기의 버스 예약 노선, 그리고 열차가
            끊긴 뒤 도착하는 항공편의 차량입니다. 아래는 각 티켓의 가격과 받는 방법입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["미리 살 만한가?", "가격", "받는 방법", "판단"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {prebuyRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ whiteSpace: "normal", fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.collect}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.worth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            가격은 {CHECKED}에 게이세이(스카이라이너 할인 티켓, 스카이라이너 + 도쿄 서브웨이 티켓), JR 동일본(N&apos;EX 도쿄 왕복 티켓),
            도쿄 모노레일(야마노테선 할인 티켓과 판매일), 공항 리무진(버스 + 지하철 세트), 게이큐(하네토쿠 세트, 회사 안내에 따르면
            하네다공항에서는 판매하지 않음)에서 확인했습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            지하철 패스만 따로 도착 후 살 수도 있습니다. 도쿄 메트로의 판매처 목록(2026년 11월 23일 확인)에는 나리타 제1터미널·제2터미널
            도착 로비와 하네다 제3터미널 2층 관광 안내소 두 곳이 있으며, 여권 확인이 필요합니다.{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket">도쿄 서브웨이 티켓</Link>은 2026년 3월 14일부터 24·48·72시간
            ¥1,000·¥1,500·¥2,000이며, 공항 열차 자체에는 쓸 수 없습니다. 카드로 결제하면 도착 로비의 환전 카운터를 이용하지 않아도
            됩니다. 2026년 11월 27일 GPA 나리타 매장의 환율은 1달러당 ¥154.86, 중간 환율은 ¥159.5였습니다. 공항, 시내, ATM 환전은{" "}
            <Link href="/guides/money/currency-exchange-japan">일본 환전 가이드(영어)</Link>에서 비교했습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            <strong>결제 전에 세 가지를 확인하세요.</strong> 첫째, e티켓인지 교환권인지입니다. 스카이라이너와 버스는 스캔하는 QR 코드일
            수 있지만, N&apos;EX 왕복 티켓은 여권을 가지고 공항역에서 받아야 하므로 장거리 비행 후 줄을 한 번 더 서야 합니다. 둘째,
            취소 기한입니다. 제3자 예약 사이트에서는 철도 회사가 아니라 상품마다 정해지므로 이용 날짜에 표시된 규정을 확인하세요. 셋째,
            도착 시각입니다. 하네다에 23:40에 도착하면 막차까지 28분입니다(제3터미널 00:08 출발, 2026년 11월 1일 게이큐 심야 안내
            페이지 확인). 미리 무엇을 사도 이 점은 바뀌지 않으며, 예외는 차량 예약뿐입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={skylinerUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              클룩에서 스카이라이너 예약 →
            </KlookLink>
            <KlookLink href={nexRoundTripUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 N&apos;EX 왕복 예약 →
            </KlookLink>
            <KlookLink href={naritaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              나리타 리무진 버스 →
            </KlookLink>
            <KlookLink href={hanedaBusUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              하네다 리무진 버스 →
            </KlookLink>
            <KlookLink href={privateTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              공항 전용 차량 픽업 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            클룩 페이지는 새 탭에서 열립니다. 클룩 가격은 날짜에 따라 달라지므로 적지 않았습니다. 결제 화면에서 이용 날짜의 가격과 취소
            규정을 확인하세요. 시내에서 주로 지하철을 탄다면{" "}
            <KlookLink href={busSubwayComboUrl} target="_blank" rel={KLOOK_REL} style={{ color: "var(--text)", fontWeight: 600 }}>
              버스 + 도쿄 서브웨이 티켓 세트
            </KlookLink>
            를 확인하세요. 패스 자체가 이득인지는{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket">도쿄 서브웨이 티켓 가이드</Link>에서 계산했습니다.
          </p>
        </section>

        {/* Late night and pre-dawn */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>심야와 이른 아침</span>
          <h2 className={styles.sectionTitle}>밤늦게 도착하거나 새벽에 출국하면 어떻게 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            막차와 첫차 사이에는 정해진 공백이 있으므로 출국 전에 정해 두어야 합니다. 하네다는 제3터미널에서 막차가 <strong>00:08</strong>,
            첫차가 <strong>05:26</strong>에 출발하며, 그사이 정기 운행하는 대중교통은 지정된 정류장 몇 곳에만 서는 심야 액세스 버스뿐입니다.
            나리타는 스카이라이너 막차가 평일 <strong>23:00</strong>, 주말 <strong>22:40</strong>에 공항을 출발하고 첫차는{" "}
            <strong>07:23</strong>입니다. 06:40 출발편이라면 첫차가 운행하기 전에 터미널에 있어야 합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "회사가 공개한 내용", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {nightRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "normal" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.detail}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>{row.source}, {row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <ul className={styles.bodyList} style={{ marginTop: "1.25rem" }}>
            <li><strong>자정 전에 하네다 도착:</strong> 열차를 타세요. 시나가와까지 ¥330으로 이 페이지의 다른 모든 방법보다 저렴합니다.</li>
            <li><strong>00:10~약 02:00에 하네다 도착:</strong> 숙소 근처에 액세스 버스 정류장이 있다면 버스를 타세요. 도쿄·긴자·아사쿠사·아키하바라 ¥1,900, 신주쿠·이케부쿠로 ¥2,800입니다. 그렇지 않으면 차량을 이용하세요.</li>
            <li><strong>02:00~05:26에 하네다 도착:</strong> 예약한 차량을 타거나 터미널에서 기다리세요. 하네다 터미널은 열려 있지만 열차는 운행하지 않습니다.</li>
            <li><strong>평일 23:00 이후 또는 주말 22:40 이후 나리타 도착:</strong> 그날 스카이라이너는 끝났습니다. 먼저 노선 버스를 확인하고, 숙소가 노선에 없다면 차량을 예약하세요. 정액 택시는 통행료를 빼고 ¥23,500부터입니다.</li>
            <li><strong>07:00 이전 출발편:</strong> 하네다 첫차 05:26, 시내 출발 첫 버스 약 04:00에서 거꾸로 계산하거나 공항 근처에서 숙박하세요. 이른 아침 액세스 버스는 이케부쿠로에서 03:35, 바스타 신주쿠에서 04:00에 출발합니다.</li>
          </ul>
          <p className={styles.bodyText}>
            이 중 정류장이 아닌 주소까지 가는 방법은 차량뿐이므로, 01:00에는 비용을 낼 만하고 14:00에는 그렇지 않습니다. 출국 전에
            예약하세요. 운전기사가 항공편 번호를 확인하고 기다리는 것이 핵심이며, 도착 로비에서는 이를 준비할 수 없습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={privateTransferUrl} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              하네다·나리타 전용 차량 픽업 →
            </KlookLink>
            <KlookLink href={sharedTransferUrl} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              1~2명에게 맞는 공유 차량 픽업 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            두 상품 모두 {CHECKED}에 클룩에서 판매 중임을 확인했습니다. 가격은 지역과 차량 크기에 따라 정해지므로 결제 화면에서 확인하세요.
            취소 기한도 확인하세요. 항공편 번호로 예약한 차량은 이 페이지에서 당일 밤에 다시 예약할 수 없는 유일한 항목입니다.
          </p>
        </section>

        {/* Tips */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>팁</span>
          <h2 className={styles.sectionTitle}>도착 전에 알아 둘 것은?</h2>
          <div className={styles.stepsList}>
            {transferTips.map((tip, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{tip.title}</p>
                  <p className={styles.stepDesc}>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <KlookStayAreas
          heading="공항 이동이 편한 숙소는 어디인가요?"
          intro="어떤 교통편이 좋은지는 공항보다 숙소 위치에 따라 달라집니다. 공항 직통 열차가 닿는 지역은 몇 곳뿐이기 때문입니다. 아직 호텔을 예약하지 않았다면 이 지역 중에서 먼저 고르면 도착과 출국이 간단해지며, 이른 아침 출국편이라면 특히 중요합니다."
          areas={stayAreas}
          mapPlace="tokyoStation"
        />

        <KlookTripPrep
          heading="공항 승차권으로 해결되지 않는 세 가지"
          intro="공항 승차권은 첫 번째 역까지만 해결합니다. 그 전후는 다음 세 가지로 준비하세요."
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            열차를 타기 전에 모바일 데이터가 필요한가요? 나리타는 세 터미널에 SIM과 와이파이를 파는 곳 33곳을 안내하지만 카운터 대부분이
            21:00에 닫습니다. 늦게 도착한다면 밤 9시 이후{" "}
            <Link href="/ko/guides/esim/japan-airport-sim-cards#after-9pm" style={linkStyle}>
              나리타공항 SIM 카드
            </Link>
            를 살 수 있는 곳을 확인하세요. 나리타와 하네다 모두 도착 구역에 SIM 자판기와 카운터가 있으며,{" "}
            <Link href="/ko/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>
              나리타공항 SIM 카드
            </Link>
            와{" "}
            <Link href="/ko/guides/esim/japan-airport-sim-cards#haneda" style={linkStyle}>
              하네다공항 SIM 카드
            </Link>{" "}
            표에 터미널별 위치와 영업시간을 정리했습니다.{" "}
            <Link href="/guides/esim/japan-esim-tokyo" style={linkStyle}>
              도쿄 eSIM 가이드(영어)
            </Link>
            에서는 열차를 타기 전에 하네다나 나리타의 무료 와이파이로 eSIM을 설치하는 방법을 설명합니다. 일행이 여럿이라면{" "}
            <Link href="/ko/guides/esim/best-pocket-wifi-japan" style={linkStyle}>
              일본 포켓와이파이
            </Link>
            의 하루 요금과 나리타·하네다 수령 카운터를 회사별로 비교했습니다.
          </p>
          <p
            data-placement="r05-jw-line-tokyo-airport"
            style={{
              border: "1px solid var(--rule)",
              borderLeft: "3px solid var(--accent)",
              padding: "0.65rem 0.9rem",
              margin: "1rem 0 1.5rem",
              fontSize: "0.86rem",
              lineHeight: 1.6,
              color: "var(--text)",
            }}
          >
            <strong>일행용 포켓와이파이:</strong> Japan Wireless는 라우터 1대로 최대 {JW_MAX_DEVICES}대까지 연결되고, 하루 사용량 제한
            없는 무제한 모바일 데이터이며, 7일 {yen(jwPrice(7))}입니다(공항 수령, 세금, ¥500 배송비 포함, japan-wireless.com,{" "}
            {JW_CHECKED} 확인).{" "}
            <a href={jwPocketWifiUrl(LOCALE)} target="_blank" rel={JW_REL} style={linkStyle}>
              Japan Wireless 보기 →
            </a>{" "}
            <span style={{ color: "var(--text-muted)" }}>(제휴 링크)</span>
            <JwCouponNote locale={LOCALE} product="wifi" inline />
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "나리타공항 택시: 도쿄까지 정액 요금(2026)(영어)" },
            { href: "/guides/transport/haneda-airport-taxi-fixed-fare", title: "하네다공항 택시: 도쿄까지 정액 요금(2026)(영어)" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "도쿄 공항 택시 vs 리무진 버스 vs 열차(영어)" },
            { href: "/guides/transport/japan-luggage-delivery", title: "일본 수하물 배송 2026: 택배 요금과 마감 시각(영어)" },
            { href: "/guides/attractions/tokyo-2-day-itinerary", title: "도쿄 2일 일정(2026): 날짜별 일정과 예약할 것(영어)" },
            { href: "/ko/guides/transport/skyliner-vs-nex", title: "스카이라이너 나리타익스프레스 비교 2026: ¥2,580 vs ¥3,140" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "도쿄 숙소 지역(2026): 노선과 공항 기준 비교(영어)" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "도쿄 공항 리무진 버스: 나리타·하네다 요금 2026(영어)" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 구매 방법 2026: 10월 1일 새 가격과 더 저렴한지" },
            { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 일정(2026): 예약할 것과 순서(영어)" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "도쿄 5일 일정(2026): 5일 일정과 날짜별 예약(영어)" },
            { href: "/ko/guides/transport/osaka-airport-transfer", title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
            { href: "/guides/transport/shinkansen-guide", title: "신칸센 가이드 2026: 승차권, 패스, 처음 타는 사람을 위한 안내(영어)" },
            { href: "/guides/transport", title: "일본 교통 가이드 전체(영어) →" },
          ]}
        />
      </div>
    </>
  );
}
