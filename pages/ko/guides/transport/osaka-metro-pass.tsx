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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  osakaAmazingPassUrl,
  osakaMetroDayPass,
  osakaMetroPassChooserPrep,
  osakaMetroPassTripPrep,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/osaka-metro-pass) section by section as of
// 2026-12-02 (task jtk-20261202-TR01): same sections, tables, FAQ and Klook CTAs in the same
// order. Every figure, date and source is the English page's (subway.osakametro.co.jp Enjoy Eco
// Card / digital tickets / fares, kensaku.osakametro.co.jp, osaka-amazing-pass.com); nothing added.
// Title term: 오사카 메트로 1일권 — the name Korean results use for the Enjoy Eco Card
// (fun-japan.jp/ko, waug.com, kr.trip.com "오사카 지하철 패스"), with 엔조이 에코 카드 after it.
// The Amazing Pass is 오사카 주유패스, as on /ko/guides/attractions/osaka-attractions-pass.
// Klook ad id: spare list empty on 2 Dec 2026, publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/osaka-metro-pass";
const TITLE = "오사카 메트로 1일권 2026: ¥820 vs 주유패스";
const H1 = "오사카 메트로 패스 2026: ¥820 엔조이 에코 카드(지하철 1일권) vs 오사카 주유패스";
const DESC =
  "오사카 메트로 패스(1일권·엔조이 에코 카드)는 평일 ¥820, 주말 ¥620, 어린이 ¥310. 평일 4회 타면 이득, 주유패스와 비교.";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const EARLIER_CHECK = dateLabel("2026-10-20", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-20", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-20";
const ECO_CHECKED = dateLabel("2026-12-13", LOCALE);
const ECO_CHECKED_ISO = "2026-12-13";
// Re-checked 13 Dec 2026 with the English page (task R02): 1-day pass ¥820/¥620/¥310, 30h Pass ¥1,200/¥600,
// Amazing Pass ¥3,500/¥5,000, Keihan KYOTO-OSAKA SIGHTSEEING PASS 1day (Osaka Metro) ¥2,160, and Osaka Metro's
// overseas-visitor OSAKA 1-Day / 2-Day Pass listing whose last sales period ended 31 Mar 2020.
const TABLE_CHECKED_ISO = "2026-12-13";
const KEIHAN_PASS = 2160;

const METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const AMAZING_URL = klookFor(osakaAmazingPassUrl, LOCALE);

const OFFICIAL_ECO_URL = "https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php";
const OFFICIAL_AMAZING_URL = "https://osaka-amazing-pass.com/en/";
const OFFICIAL_DIGITAL_URL =
  "https://subway.osakametro.co.jp/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_FARES_URL = "https://subway.osakametro.co.jp/en/guide/fare/fare/price.php";
const OFFICIAL_ROUTE_SEARCH_URL = "https://kensaku.osakametro.co.jp/route/en/web/dia/";
const OFFICIAL_KEIHAN_URL = "https://www.keihan.co.jp/travel/en/tickets/special/osaka-subway";
const OFFICIAL_SPECIAL_TICKETS_URL = "https://subway.osakametro.co.jp/en/guide/page/otoku-joshaken_tsunen.php";
const OFFICIAL_DIGITAL_EN_URL =
  "https://subway.osakametro.co.jp/en/guide/fare/category_digital_tickets/digital_tickets/digital_joshaken.php";
const OFFICIAL_MAP_URL = "https://subway.osakametro.co.jp/en/guide/routemap.php";
const OFFICIAL_DISCOUNTS_URL = "https://subway.osakametro.co.jp/guide/page/waribiki_ichiran.php";
const OFFICIAL_ZONES_URL = "https://subway.osakametro.co.jp/guide/libray/kusuuhyou/kusuuhyou20261001.pdf";

const ECO_WEEKDAY = 820;
const ECO_WEEKEND = 620;
const ECO_CHILD = 310;
const AMAZING_1_DAY = 3500;
const AMAZING_2_DAY = 5000;
const FARE_2KU = 240;

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const ridesToBeat = (pass: number, fare: number) => Math.floor(pass / fare) + 1;

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const priceRows = [
  { pass: "엔조이 에코 카드(1일권)", sub: "역 발매기에서 사는 마그네틱 카드", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "처음 개찰구를 통과할 때 인쇄된 날짜 하루 동안 유효" },
  { pass: "Osaka Metro·오사카 시티버스 1일 승차권", sub: "같은 승차권의 QR 코드형 승차권", weekday: yen(ECO_WEEKDAY), weekend: yen(ECO_WEEKEND), child: yen(ECO_CHILD), valid: "사용을 시작한 날 하루. 구매 후 30일 이내에 시작" },
  { pass: "요오코시 30h 패스(Yoh-okoshi 30h Pass)", sub: "2일권을 대체할 수 있는 승차권. 버스는 이용 불가", weekday: "¥1,200", weekend: "¥1,200", child: "¥600", valid: "사용 시작부터 30시간. 구매 후 30일 이내에 시작" },
];

const fareRows = [
  { zone: "1구", distance: "3km까지", adult: 190, child: 100 },
  { zone: "2구", distance: "3~7km", adult: 240, child: 120 },
  { zone: "3구", distance: "7~13km", adult: 290, child: 150 },
  { zone: "4구", distance: "13~19km", adult: 340, child: 170 },
  { zone: "5구", distance: "19km 초과", adult: 390, child: 200 },
];

const discountRows = [
  { place: "우메다 스카이빌딩 공중정원 전망대", deal: "일반 입장료 10% 할인" },
  { place: "오사카성 천수각", deal: "성인 ¥1,200 → ¥1,080" },
  { place: "오사카 역사박물관", deal: "성인 ¥600 → ¥540(상설전)" },
  { place: "덴포잔 대관람차", deal: "¥1,000 → ¥900" },
  { place: "산타마리아 유람선", deal: "성인 ¥2,000 → ¥1,600" },
  { place: "하루카스 300 전망대", deal: "당일 입장권 10% 할인" },
  { place: "시텐노지 중심 가람", deal: "성인 ¥500 → ¥400" },
];

const comparisonRows = [
  {
    label: "이럴 때 구매",
    eco: "주로 교통만 이용하는 날. 평일은 ¥240 구간을 4회 이상, 주말은 3회 이상 이용하면 더 저렴",
    oneDay: `그날 방문할 유료 시설의 입장료 합계가 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)}(평일 엔조이 에코 카드와의 차액)를 넘을 때`,
    twoDay: `이틀 모두 관광하며, 입장료 합계가 평일 엔조이 에코 카드 2장과의 가격 차이인 ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)}을 넘을 때`,
  },
  { label: "가격", eco: `평일 ${yen(ECO_WEEKDAY)}, 토·일·공휴일 ${yen(ECO_WEEKEND)}`, oneDay: yen(AMAZING_1_DAY), twoDay: yen(AMAZING_2_DAY) },
  { label: "어린이", eco: yen(ECO_CHILD), oneDay: "어린이 요금 없음. 성인과 같은 가격", twoDay: "어린이 요금 없음. 성인과 같은 가격" },
  {
    label: "교통",
    eco: "유메시마역을 제외한 오사카 메트로, 오사카 시티버스(일부 노선 제외)",
    oneDay: "오사카 메트로, 뉴트램, 오사카 시티버스(일부 노선 제외), 한큐, 한신, 게이한, 긴테쓰, 난카이의 오사카 시내 구간 중심",
    twoDay: "1일권과 같은 노선을 연속 2일",
  },
  { label: "관광 시설 입장", eco: "포함 없음. 약 20곳에서 할인", oneDay: "약 40개 시설에 각각 1회 무료 입장", twoDay: "2일 동안 약 40개 시설에 각각 1회 무료 입장" },
  { label: "하루의 기준", eco: "처음 개찰구를 통과할 때 인쇄되는 날짜", oneDay: "오전 3:00부터 다음 날 오전 2:59까지", twoDay: "연속 2일, 각각 오전 3:00부터 다음 날 오전 2:59까지" },
  {
    label: "구매처",
    eco: "오사카 메트로 각 역",
    oneDay: "SURUTTO QRtto 온라인 판매만(공식 FAQ, 2026년 12월 6일). 스마트폰 필요",
    twoDay: "SURUTTO QRtto 온라인 판매만(공식 FAQ, 2026년 12월 6일). 스마트폰 필요",
  },
];

const vsRows = [
  { scenario: "주말이나 공휴일 하루", pick: "엔조이 에코 카드", note: `${yen(ECO_WEEKEND)}이므로 ¥240 구간을 3회 이상 이용하면 더 저렴하고, 누구나 역 발매기에서 살 수 있습니다.` },
  { scenario: "평일 하루", pick: "엔조이 에코 카드", note: `${yen(ECO_WEEKDAY)}이므로 ¥240 구간을 4회 이상 이용하면 더 저렴하고, 디지털 1일 승차권과 같은 할인을 받을 수 있습니다.` },
  { scenario: "아이와 함께하는 여행", pick: "엔조이 에코 카드", note: `어린이 요금은 요일과 관계없이 ${yen(ECO_CHILD)}입니다. 오사카 주유패스에는 어린이 요금이 없습니다.` },
  { scenario: "오후 도착 후 다음 날 하루 종일", pick: "요오코시 30h 패스", note: "처음 개찰구를 통과한 시점부터 30시간이므로, 늦게 시작한 첫날과 다음 날 하루 전체에 사용할 수 있습니다. 날짜 단위 1일권으로는 할 수 없습니다." },
  { scenario: "유료 관광지 위주의 하루", pick: "오사카 주유패스", note: `${yen(AMAZING_1_DAY)}으로 약 40곳에 무료 입장할 수 있습니다. 평일 엔조이 에코 카드보다 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)} 비싸므로 먼저 입장료를 합산하세요.` },
  { scenario: "하루 2~3회만 승차", pick: "ICOCA / Suica", note: "이 정도 이용이라면 탈 때마다 결제하는 쪽이 어떤 1일권보다 저렴합니다." },
];

/** Table 1 (R02, 13 Dec 2026): every Osaka Metro pass a visitor is offered, one row each, the verdict row first. */
const passTableCols = ["승차권", "성인 가격", "구매 대상", "이용 노선(오사카 시티버스?)", "구매처(디지털?)", "이런 사람에게"];
const passTableRows: { pass: string; cells: string[] }[] = [
  {
    pass: "추천: 엔조이 에코 카드(오사카 메트로 1일권)",
    cells: [
      `평일 ${yen(ECO_WEEKDAY)}, 토·일·공휴일 ${yen(ECO_WEEKEND)}(어린이 ${yen(ECO_CHILD)})`,
      "누구나 구매 가능. 여권 불필요",
      "유메시마역을 제외한 오사카 메트로 전 노선. 오사카 시티버스 이용 가능(일부 노선 제외)",
      "각 역의 발매기. 같은 승차권의 QR 코드형은 SURUTTO QRtto / e METRO에서 판매(디지털 있음)",
      `대부분의 여행자. ${yen(FARE_2KU)} 구간이라면 평일 ${ridesToBeat(ECO_WEEKDAY, FARE_2KU)}번째, 주말 ${ridesToBeat(ECO_WEEKEND, FARE_2KU)}번째 승차부터 이득`,
    ],
  },
  {
    pass: "해외 여행자용 \"오사카 메트로 패스\" 1일권 / 2일권",
    cells: [
      "현재 공식 가격 없음. 오사카 메트로 공식의 해외 여행자 전용 OSAKA 1-Day / 2-Day Pass 판매 기간은 2020년 3월 31일에 종료",
      "해외 여행자(여권 필요)",
      "이전 공식 정보로는 오사카 메트로와 오사카 시티버스. 지금 어떤 승차권으로 교환되는지는 바우처에서 확인",
      "클룩 등 판매 대행사의 바우처. 오사카에서 교환하거나 QR 코드로 이용",
      "출발 전에 자국 통화로 결제하고 싶은 사람. 구매 전에 역 판매 가격과 비교",
    ],
  },
  {
    pass: "요오코시 30h 패스(공식 2일 이용 선택지)",
    cells: [
      "¥1,200(어린이 ¥600)",
      "누구나 구매 가능",
      "유메시마역을 포함한 오사카 메트로 전 노선. 오사카 시티버스 이용 불가",
      "SURUTTO QRtto / e METRO 전용(디지털 전용)",
      "오후에 도착해 다음 날 하루 종일 지하철을 타는 사람",
    ],
  },
  {
    pass: "오사카 주유패스 1일권",
    cells: [
      `${yen(AMAZING_1_DAY)}(어린이용 없음)`,
      "누구나 구매 가능",
      "오사카 메트로, 오사카 시티버스 이용 가능, 뉴트램, 한큐, 한신, 게이한, 긴테쓰, 난카이의 오사카 시내 구간 중심",
      "SURUTTO QRtto 온라인 판매만(디지털 전용)",
      `유료 시설 입장료가 평일 카드와의 차액 ${yen(AMAZING_1_DAY - ECO_WEEKDAY)}을 넘는 날. 약 40개 시설 포함`,
    ],
  },
  {
    pass: "오사카 주유패스 2일권",
    cells: [
      `${yen(AMAZING_2_DAY)}(어린이용 없음)`,
      "누구나 구매 가능",
      "1일권과 같은 노선을 연속 2일",
      "SURUTTO QRtto 온라인 판매만(디지털 전용)",
      `이틀간 관광 시설 입장료 합계가 평일 카드 2장보다 ${yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)} 이상 많을 때`,
    ],
  },
  {
    pass: "KYOTO-OSAKA SIGHTSEEING PASS 1day(오사카 메트로판, 게이한)",
    cells: [
      `${yen(KEIHAN_PASS)}`,
      "게이한이 판매하는 방일 여행자용 승차권",
      "게이한 본선(오쓰선 제외), 우지선, 가타노선, 이와시미즈하치만구 참배길 케이블과 오사카 메트로 전 노선. 오사카 시티버스 이용 가능",
      "온라인에서 사는 디지털 QR 코드 승차권. 판매 기간 2026년 4월 1일~2027년 3월 31일(디지털 있음)",
      "게이한으로 교토(기온시조, 후시미이나리)에 가고 오사카에서는 지하철을 타는 날",
    ],
  },
];

/** Table 2 (R02): break-even by number of rides, at the 1-, 2- and 3-ku adult fares. */
const rideCounts = [2, 3, 4, 5, 6];
const breakEvenFares = [190, 240, 290];
const rideCell = (rides: number, fare: number) => {
  const total = rides * fare;
  const wd = total > ECO_WEEKDAY;
  const we = total > ECO_WEEKEND;
  return `${yen(total)}: ${wd ? `평일에도 1일권이 이득(+${yen(total - ECO_WEEKDAY)})` : we ? "주말에만 1일권이 이득" : "탈 때마다 결제가 저렴"}`;
};

const routeRows = [
  {
    route: "난바 → 오사카성 → 우메다 → 덴노지 → 난바",
    legs: "난바~다니마치욘초메 ¥240, 다니마치욘초메~히가시우메다 ¥240, 우메다~덴노지 ¥290, 덴노지~난바 ¥240",
    total: 1010,
  },
  {
    route: "난바 → 오사카성 → 우메다 → 난바",
    legs: "난바~다니마치욘초메 ¥240, 다니마치욘초메~히가시우메다 ¥240, 우메다~난바 ¥240",
    total: 720,
  },
  { route: "난바 → 오사카코(가이유칸) → 난바", legs: "난바~오사카코 편도 ¥290씩", total: 580 },
];

const passVerdict = (total: number, pass: number) =>
  total > pass ? `패스가 ${yen(total - pass)} 저렴` : total === pass ? "차이 없음" : `개별 결제가 ${yen(pass - total)} 저렴`;

const passPoints = [
  {
    title: "26시간권과 48시간권은 판매가 종료되었습니다",
    desc: `¥1,000짜리 1일권이나 ¥1,800짜리 2일권을 "오사카 메트로 패스"로 소개하는 페이지는 대부분 오사카 메트로 26시간권과 48시간권을 설명하고 있습니다. 오사카 메트로는 2026년 9월 30일에 두 승차권의 판매를 끝냈습니다. 2026년 여행 기준으로 이 가격을 안내하는 페이지는 이전 정보를 싣고 있습니다. ${EARLIER_CHECK} 확인.`,
  },
  {
    title: "대신 ¥1,200인 요오코시 30h 패스가 나왔습니다",
    desc: `오사카 메트로는 2026년 10월 1일부터 요오코시 30h 패스를 성인 ¥1,200, 어린이 ¥600에 판매하며, 판매 기간은 2027년 9월 30일까지입니다. 막차 시각이 아니라 처음 개찰구를 통과한 시점부터 30시간 동안 유효하므로, 오후에 도착해도 둘째 날 하루 종일 패스를 이용할 수 있습니다. ${CHECKED} 확인.`,
  },
  {
    title: "유메시마까지 갈 수 있지만 버스는 탈 수 없습니다",
    desc: `30h 패스는 연장된 주오선의 유메시마역을 포함한 오사카 메트로 전 노선에 유효합니다. 다만 오사카 시티버스, 이마자토 라이너, 온디맨드 버스는 모두 이용할 수 없으며, 버스까지 이용할 수 있는 패스는 1일권입니다. ${CHECKED} 확인.`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026년 오사카 메트로 1일권은 얼마인가요?",
    a: "오사카 메트로 1일권인 엔조이 에코 카드는 성인 평일 ¥820, 토요일·일요일·공휴일 ¥620이고, 어린이는 요일과 관계없이 ¥310입니다. 성인 가격에는 역 배리어프리 요금 ¥20이 포함되어 있으며, e METRO 앱의 QR 코드형 승차권도 가격이 같습니다. 역에서는 2일권을 팔지 않습니다. 오사카 메트로는 26시간권(¥1,000)과 48시간권(¥1,800)의 판매를 2026년 9월 30일에 끝냈고, 더 긴 기간을 원할 때 대안이 되는 승차권은 ¥1,200인 요오코시 30h 패스입니다. 해외 여행자용 1일권 / 2일권은 현재 공식 가격이 없습니다(마지막 공식 게재는 2020년 3월 31일에 종료). 가격은 2026년 12월 13일 subway.osakametro.co.jp에서 확인했습니다.",
  },
  {
    q: "오사카 메트로 패스로 JR이나 시내버스를 탈 수 있나요?",
    a: "시내버스는 되고 JR은 안 됩니다. 엔조이 에코 카드로는 이용 당일 하루 동안 유메시마역을 제외한 오사카 메트로 전 노선과, 이케아 쓰루하마행 등 버스 규정에서 정한 노선을 제외한 오사카 시티버스를 무제한으로 탈 수 있습니다. JR(오사카 순환선, 유니버설 스튜디오 재팬으로 가는 열차)과, 지하철로 직통 운행하는 한큐, 기타오사카 급행, 긴테쓰 열차의 오사카 메트로 구간 밖에서는 사용할 수 없습니다. ¥1,200인 30h 패스로는 어떤 버스도 탈 수 없습니다. JR 오사카 순환선까지 함께 타려면 오사카 메트로가 판매하는 ¥1,000짜리 ONE KANSAI 오사카 스마트 액세스 패스(성인 전용, 버스 제외)가 있습니다. 2026년 12월 13일 subway.osakametro.co.jp에서 확인했습니다.",
  },
  {
    q: "오사카 메트로 패스는 살 만한가요?",
    a: "네, 평일에는 ¥240 구간을 4회 이상, 주말에는 3회 이상 이용하면 더 저렴합니다. 운임이 가장 싼 ¥190 구간이라면 평일 5회 이상, 주말 4회 이상입니다. 하루 동안 난바, 오사카성, 우메다, 덴노지를 둘러보면 개별 승차권 요금이 총 ¥1,010이므로 ¥820 카드로 평일 ¥190, 주말 ¥390을 아낄 수 있습니다. 가이유칸 왕복 운임은 ¥580으로 평일·주말 어느 카드보다 저렴합니다. 운임은 2026년 11월 20일 오사카 메트로 경로·운임 검색에서 확인했습니다.",
  },
  {
    q: "오사카 메트로 패스와 주유패스 중 어느 쪽이 더 저렴한가요?",
    a: "교통만 이용한다면 오사카 메트로 1일권이 더 저렴합니다. 엔조이 에코 카드는 평일 ¥820, 오사카 주유패스 1일권은 ¥3,500으로 ¥2,680 차이가 납니다. 오사카 주유패스(1일권 ¥3,500, 2일권 ¥5,000, 어린이 요금 없음)는 방문할 유료 시설의 입장료 합계가 이 차액을 넘을 때만 더 저렴합니다. 주유패스에는 약 40개 시설 입장이 포함되며, 한큐, 한신, 게이한, 긴테쓰, 난카이의 오사카 시내 구간 중심 노선도 탈 수 있습니다. 가격은 2026년 12월 13일 오사카 메트로 디지털 승차권 페이지에서 확인했습니다.",
  },
  {
    q: "오사카 메트로 패스는 어디서 사나요?",
    a: "오사카 메트로 각 역의 발매기에서 당일에 살 수 있으며, 여권을 제시하거나 별도로 승차권을 교환할 필요가 없습니다. 정기권 발매소와 역 매점에서도 판매합니다. QR 코드형 승차권과 요오코시 30h 패스는 e METRO 앱과 SURUTTO QRtto에서 판매하며, 구매 후 30일 이내에 사용을 시작해야 합니다. 클룩 바우처는 오사카 메트로 매표소나 간사이 공항의 간사이 투어리스트 인포메이션 센터에서 여권을 제시하고 교환합니다. 역과 앱 판매 정보는 2026년 11월 20일에, 바우처 교환 정보는 2026년 10월 20일에 확인했습니다.",
  },
];

const chooserPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassChooserPrep[0], LOCALE, {
    label: "오사카 메트로 1일권 / 2일권",
    ctaLabel: "오사카 메트로 패스 보기 →",
    why: "지하철 1일권으로 교환할 수 있는 바우처입니다. 출발 전에 원화로 결제하고 오사카에서 여권을 제시해 교환합니다.",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[1], LOCALE, {
    label: "오사카 주유패스(1일권 / 2일권)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "유료 관광지 위주의 하루에 맞는 패스입니다. QR 코드 하나로 지하철과 시내 사철을 이용하고 약 40개 시설에 입장할 수 있습니다.",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[2], LOCALE, {
    label: "오사카성, 우메다 스카이빌딩, 톤보리 리버크루즈 1일 투어",
    ctaLabel: "오사카 1일 투어 보기 →",
    why: "아래의 1일 일정 예시에 나오는 오사카성, 우메다, 도톤보리를 가이드의 안내에 따라 둘러보는 투어입니다.",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[3], LOCALE, {
    label: "JR 공항 특급 하루카 승차권",
    ctaLabel: "하루카 티켓 보기 →",
    why: "오사카 지하철 패스로는 간사이 공항까지 갈 수 없습니다. 하루카는 덴노지, 오사카, 신오사카까지 환승 없이 운행합니다.",
  }),
  withKlookLocale(osakaMetroPassChooserPrep[4], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    why: "오사카 메트로의 경로·운임 검색은 브라우저에서 이용하므로, 이동 중에 1일권이 이득인지 확인하려면 모바일 데이터가 필요합니다.",
  }),
];

const sameDayPrep: KlookTripPrepItem[] = [
  withKlookLocale(osakaMetroPassTripPrep[0], LOCALE, {
    label: "도톤보리 주간 먹거리 투어",
    ctaLabel: "음식 투어 보기 →",
    why: "투어 시간은 11:00~14:00이므로 패스 이용일 일정에 넣고, 투어가 끝난 뒤 다시 지하철로 이동할 수 있습니다.",
  }),
  withKlookLocale(osakaMetroPassTripPrep[1], LOCALE, {
    label: "난바 주변 호텔",
    ctaLabel: "클룩에서 난바 호텔 보기 →",
    why: "미도스지선 남쪽의 주요 거점이라 패스를 이용하는 대부분의 날에 환승 없이 지하철로 이동하고 숙소로 돌아올 수 있습니다.",
  }),
  withKlookLocale(osakaMetroPassTripPrep[2], LOCALE, {
    label: "우메다·오사카역 주변 호텔",
    ctaLabel: "클룩에서 오사카역 호텔 보기 →",
    why: "미도스지선 북쪽의 주요 거점으로, 난바에서 2구 운임이 적용되는 거리이며, 신칸센으로 갈아탄다면 더 알맞은 숙박 지역입니다.",
  }),
  withKlookLocale(osakaMetroPassTripPrep[3], LOCALE, {
    label: "JR 공항 특급 하루카 승차권",
    ctaLabel: "하루카 티켓 보기 →",
    why: "어떤 오사카 메트로 패스로도 간사이 공항까지 갈 수 없습니다. 하루카는 덴노지, 오사카, 신오사카까지 환승 없이 운행합니다.",
  }),
  withKlookLocale(osakaMetroPassTripPrep[4], LOCALE, {
    label: "난카이 특급 라피트 티켓",
    ctaLabel: "라피트 티켓 보기 →",
    why: "난바로 가는 다른 방법입니다. 난카이에 따르면 간사이 공항에서 환승 없이 최단 34분이 걸립니다.",
  }),
  withKlookLocale(osakaMetroPassTripPrep[5], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    why: "실시간 경로·운임 검색에는 모바일 데이터가 필요하고, 오사카 메트로의 운임 검색은 브라우저에서 이용합니다.",
  }),
];

/** Same three cards as the English page's osakaMetroPassSameDayCards (P01, 3 Dec 2026), from the localized lists above. */
const sameDayCards: KlookSameDayCard[] = [
  { ...chooserPrep[2], kind: "1일 투어" },
  { ...sameDayPrep[0], kind: "음식 투어" },
  { ...sameDayPrep[1], kind: "호텔" },
];

/** Same two cards as the English page's osakaMetroPassArrivalCards (R02, 13 Dec 2026): HARUKA and the Klook eSIM. */
const arrivalCards: KlookSameDayCard[] = [
  { ...chooserPrep[3], kind: "공항 열차" },
  { ...chooserPrep[4], kind: "eSIM" },
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "오사카 메트로 1일권" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function Table({ head, rows, caption, boldFirstRow = false }: { head: string[]; rows: ReactNode[][]; caption?: ReactNode; boldFirstRow?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption ? (
            <caption style={{ captionSide: "bottom", padding: "0.6rem 0.75rem", fontSize: "0.82rem", color: "var(--text-muted)", textAlign: "left" }}>
              {caption}
            </caption>
          ) : null}
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? undefined : { fontSize: "0.85rem", fontWeight: boldFirstRow && r === 0 ? 700 : undefined }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MetroCta({ className = styles.pickCta, marginTop = "0.5rem" }: { className?: string; marginTop?: string }) {
  return (
    <KlookLink href={METRO_URL} className={className} target="_blank" rel={KLOOK_REL} style={{ marginTop, display: "inline-block" }}>
      클룩에서 오사카 메트로 패스 가격 보기 →
    </KlookLink>
  );
}

export default function KoOsakaMetroPassPage({ updated }: { updated: PageUpdated }) {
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
            흔히 오사카 지하철 패스라고 불리는 오사카 메트로 1일권의 이름은 엔조이 에코 카드입니다. 가격, 이용 범위, 몇 번
            이상 타야 이득인지, 그리고 오사카 주유패스, 30시간권, ICOCA가 더 나은 경우를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`가격 확인 ${PRICE_CHECKED}`, "공식 출처", "몇 번 이상 타야 이득인지 계산"].map((t) => (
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
          오사카 메트로 1일권은 엔조이 에코 카드로,{" "}
          <strong>
            성인 평일 {yen(ECO_WEEKDAY)}, 토요일·일요일·공휴일 {yen(ECO_WEEKEND)}
          </strong>
          (어린이 {yen(ECO_CHILD)})이며, 이용 당일 하루 동안 오사카 메트로(유메시마역 제외)와 오사카 시티버스를 무제한으로 탈 수
          있습니다(오사카 메트로, {ECO_CHECKED} 확인). 해외 여행자용 1일권 / 2일권 &quot;오사카 메트로 패스&quot;는 오사카 메트로
          자체 게재가 2020년 3월 31일에 끝나 현재 공식 가격이 없으며, 공식 2일 이용 선택지는 ¥1,200인 요오코시 30h 패스이고, 약
          40개 시설 입장이 포함된{" "}
          <Link href="/ko/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
            오사카 주유패스
          </Link>
          는 1일권 {yen(AMAZING_1_DAY)}, 2일권 {yen(AMAZING_2_DAY)}입니다. {yen(ECO_WEEKDAY)}인 1일권은 평일에는{" "}
          {yen(FARE_2KU)} 구간 {ridesToBeat(ECO_WEEKDAY, FARE_2KU)}번째 승차부터(최저 운임 ¥190이면{" "}
          {ridesToBeat(ECO_WEEKDAY, 190)}번째), 주말에는 {ridesToBeat(ECO_WEEKEND, FARE_2KU)}번째 승차부터 이득이므로, 하루 동안
          난바, 오사카성, 우메다, 덴노지를 둘러보는 일정(개별 승차권 {yen(routeRows[0].total)})이라면 평일에{" "}
          {yen(routeRows[0].total - ECO_WEEKDAY)}을 아낄 수 있습니다.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.25rem 0 1.5rem" }}>
          <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
            클룩에서 오사카 메트로 패스 가격 보기 →
          </KlookLink>
          <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            클룩에서 오사카 주유패스 보기 →
          </KlookLink>
        </div>

        <BookingEsimCard lead="오사카 메트로의 경로·운임 검색은 브라우저에서 이용하므로, 도착 전에 모바일 데이터를 준비하세요." />

        <KlookSameDayCards heading="패스 이용일에 함께 예약할 상품" cards={sameDayCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1일권 가격</p>
                <p className={styles.verdictStatValue}>¥820 / 주말 ¥620</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2일 이용</p>
                <p className={styles.verdictStatValue}>30h 패스 ¥1,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어린이 가격</p>
                <p className={styles.verdictStatValue}>¥310(1일권)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>추천</strong> 1일용 <strong>오사카 메트로 패스는 엔조이 에코 카드입니다.</strong> 평일 ¥820, 주말
              ¥620의 같은 승차권을 역 발매기에서 실물 카드로 구매하거나 스마트폰에서 QR 코드형 승차권으로 구매할 수
              있으며, 어린이는 ¥310입니다. 2일권은 더 이상 없습니다. 오사카 메트로는 2026년 9월 30일에 26시간권과
              48시간권의 판매를 종료하고 <strong>¥1,200인 요오코시 30h 패스</strong>(어린이 ¥600)를 내놓았습니다. 처음
              개찰구를 통과한 시점부터 30시간 동안 유효하며 유메시마에도 갈 수 있지만 버스는 탈 수 없습니다. 하루라면
              ¥620~820인 1일권을 사고, 이틀에 걸쳐 관광할 때는 ¥1,200인 30시간권을 고르세요. 2~3회만 탄다면 승차할 때마다
              운임이 차감되는 <strong>ICOCA</strong>를 이용하세요.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              몇 번 타게 될지는 숙소 위치에 따라 달라집니다.{" "}
              <Link href="/guides/attractions/where-to-stay-in-osaka">오사카 숙소 위치 가이드(영어)</Link>에서 모두
              미도스지선에 있는 난바, 신사이바시, 우메다를 비교했습니다.
            </p>
            <MetroCta className={styles.verdictBtn} marginTop="1rem" />
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              엔조이 에코 카드, 30h 패스, 오사카 주유패스의 가격은 {PRICE_CHECKED}에 subway.osakametro.co.jp와
              osaka-amazing-pass.com에서, 그 밖의 조건은 {CHECKED}에 확인했습니다. 이 페이지에서는 자신에게 맞는 패스를
              고르는 방법을 안내합니다. 노선, 주요 역, IC 카드에 대한 자세한 정보는{" "}
              <Link href="/guides/transport/osaka-transportation" style={{ fontWeight: 600 }}>
                오사카 교통 가이드(영어)
              </Link>
              를 보세요.
            </p>
          </div>
        </div>

        {/* Which pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>오사카 지하철 패스는 어떤 것을 사야 하나요?</h2>
          <p className={styles.bodyText}>
            대부분의 여행자에게는 {yen(ECO_WEEKDAY)} / {yen(ECO_WEEKEND)}인 엔조이 에코 카드가 알맞습니다. 무제한으로 탈
            수 있는 오사카 지하철 패스 중 가장 저렴하고, 평일에는 {yen(FARE_2KU)} 구간을{" "}
            {ridesToBeat(ECO_WEEKDAY, FARE_2KU)}회 이상 이용하면 더 저렴합니다. 관광 시설을 많이 도는 날은 오사카
            주유패스, 오후에 도착하는 날은 30h 패스, 교토에도 가는 날은 {yen(KEIHAN_PASS)}인 게이한 승차권, 이동이 적거나 JR을
            이용하는 날에는 ICOCA가 적합합니다.
          </p>
          <Table head={passTableCols} rows={passTableRows.map((row) => [row.pass, ...row.cells])} boldFirstRow />
          <SourceNote>
            마지막 확인: {TABLE_CHECKED_ISO}. 출처:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 메트로 엔조이 에코 카드</a>,{" "}
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 메트로 디지털 승차권(30h 패스, 오사카 주유패스)</a>,{" "}
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 메트로 할인 승차권(해외 여행자용 승차권)</a>,{" "}
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 주유패스 공식 사이트</a>,{" "}
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>게이한 KYOTO-OSAKA SIGHTSEEING PASS(오사카 메트로판)</a>.
          </SourceNote>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", margin: "0.5rem 0 0" }}>
            <KlookLink href={METRO_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              클룩에서 오사카 메트로 패스 가격 보기 →
            </KlookLink>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 오사카 주유패스 보기 →
            </KlookLink>
          </div>
        </section>

        {/* R02 (13 Dec 2026): the arrival-day bookings under table 1 — HARUKA and the Klook eSIM. */}
        <KlookSameDayCards heading="도착 당일인가요? 공항 열차와 모바일 데이터를 먼저 예약하세요" cards={arrivalCards} />

        {/* Table 2: break-even by number of rides */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>몇 번 타야 이득일까</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 패스는 몇 번 타야 이득인가요?</h2>
          <p className={styles.bodyText}>
            평일 4회, 주말 3회입니다. {yen(FARE_2KU)} 구간을 4번 타면 {yen(FARE_2KU * 4)}으로 {yen(ECO_WEEKDAY)}인 1일권보다
            비싸고, 3번 타면 {yen(FARE_2KU * 3)}으로 주말 가격 {yen(ECO_WEEKEND)}보다 비쌉니다. 오사카 메트로 운임은 ¥190(1구, 3km까지)부터
            시작하며, 우메다~난바 등 시내 중심부 구간 대부분은 ¥240입니다.
          </p>
          <Table
            head={["하루 승차 횟수", ...breakEvenFares.map((f) => `1회 ${yen(f)}`)]}
            rows={[
              ["이득이 되는 승차", ...breakEvenFares.map((f) => `평일 ${ridesToBeat(ECO_WEEKDAY, f)}번째, 주말 ${ridesToBeat(ECO_WEEKEND, f)}번째`)],
              ...rideCounts.map((n) => [`${n}회`, ...breakEvenFares.map((f) => rideCell(n, f))]),
            ]}
            boldFirstRow
          />
          <SourceNote>
            마지막 확인: {TABLE_CHECKED_ISO}(패스 가격), 구간 운임 {PRICE_CHECKED_ISO}. 출처:{" "}
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 메트로 운임표</a>,{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>엔조이 에코 카드</a>. 성인 운임에는
            배리어프리 요금이 포함되어 있으며, 승차 횟수는 이 운임으로 계산한 결과입니다.
          </SourceNote>
        </section>

        {/* Sample days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>하루 일정 예시</span>
          <h2 className={styles.sectionTitle}>일반적인 오사카 지하철 관광 일정이라면 1일권이 더 저렴한가요?</h2>
          <p className={styles.bodyText}>
            하루 동안 난바, 오사카성, 우메다, 덴노지 네 곳을 둘러보면 개별 승차권 요금이 총 {yen(routeRows[0].total)}이므로,
            1일권으로 평일 {yen(routeRows[0].total - ECO_WEEKDAY)}, 주말 {yen(routeRows[0].total - ECO_WEEKEND)}을 아낄
            수 있습니다. 방문지를 한 곳 줄이거나 관광지 한 곳만 왕복한다면 탈 때마다 결제하는 쪽이 더 저렴할 수 있습니다.
          </p>
          <Table
            head={["하루 일정", "승차 구간(성인 개별 승차권)", "개별 승차권 합계", `평일 패스 ${yen(ECO_WEEKDAY)}과 비교`, `주말 패스 ${yen(ECO_WEEKEND)}과 비교`]}
            rows={routeRows.map((row) => [row.route, row.legs, yen(row.total), passVerdict(row.total, ECO_WEEKDAY), passVerdict(row.total, ECO_WEEKEND)])}
          />
          <SourceNote>
            최종 확인: {PRICE_CHECKED_ISO}. 운임은{" "}
            <a href={OFFICIAL_ROUTE_SEARCH_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 경로·운임 검색
            </a>
            과{" "}
            <a href={OFFICIAL_FARES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              운임표
            </a>{" "}
            기준이며, 오사카성은 다니마치욘초메역에서 내리는 것으로 계산했습니다. 엔조이 에코 카드에 입장료는 포함되지 않습니다. 오사카성의 요금은{" "}
            <Link href="/ko/guides/attractions/osaka-castle-tickets" style={{ fontWeight: 600 }}>
              오사카성 천수각 입장료 가이드
            </Link>
            , 수족관은{" "}
            <Link href="/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={{ fontWeight: 600 }}>
              오사카 가이유칸 입장권 가이드
            </Link>
            에 정리했습니다. 요쓰바시역에서 도보 4분인 매장에서 출발하는{" "}
            <Link href="/ko/guides/attractions/osaka-go-kart" style={{ fontWeight: 600 }}>
              오사카 고카트
            </Link>
            도 지하철로 가기 쉽습니다.
          </SourceNote>
        </section>

        <EsimCtaTop />

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 1일권은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            오사카 메트로 1일권인 엔조이 에코 카드는 성인 평일 ¥820, 토요일·일요일·공휴일 ¥620, 어린이 ¥310입니다. QR
            코드형 승차권도 가격이 같고, 이틀로 늘릴 때 가장 저렴한 선택은 ¥1,200인 요오코시 30h 패스입니다. &quot;오사카 메트로
            패스&quot;는 정식 상품명이 아니라 여행자들 사이에서 쓰이는 이름이므로, 실제로 판매 중인 승차권은 아래와 같습니다. 성인
            가격에는 역 배리어프리 요금 ¥20이 포함되어 있으며, 예전 가격 ¥800이나 ¥600에 산 승차권도 그대로 사용할 수
            있습니다.
          </p>
          <Table
            caption={<>오사카 메트로 공식 가격(엔조이 에코 카드, 디지털 1일 승차권, 30h 패스), {ECO_CHECKED} 확인.</>}
            head={["승차권", "성인 평일", "성인 토·일·공휴일", "초등학생(어린이)", "이용 기간"]}
            rows={priceRows.map((row) => [
              <>
                {row.pass}
                <span style={{ display: "block", fontWeight: 400, fontSize: "0.8rem", color: "var(--text-muted)" }}>{row.sub}</span>
              </>,
              row.weekday,
              row.weekend,
              row.child,
              row.valid,
            ])}
          />
          <SourceNote>
            최종 확인: {ECO_CHECKED_ISO}. 출처:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 엔조이 에코 카드 페이지
            </a>
            ,{" "}
            <a href={OFFICIAL_DIGITAL_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              디지털 승차권 페이지(30h 패스, 일본어)
            </a>
            . 주말 요금은 열차 운행 시간표가 아니라 달력상의 날짜를 기준으로 적용됩니다.
          </SourceNote>
          <MetroCta />
        </section>

        {/* Worth it */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>몇 번 타야 이득일까</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 패스는 어느 운임 구간에서나 이득인가요?</h2>
          <p className={styles.bodyText}>
            네, 평일에는 ¥240 구간을 4회(¥960, 패스 ¥820), 주말에는 3회(¥720, 패스 ¥620) 이상 이용하면 더 저렴합니다.
            운임은 거리에 따라 달라지므로, 아래 표에 몇 번 이상 타야 패스가 더 저렴한지 정리했습니다.
          </p>
          <Table
            caption={<>역 배리어프리 요금을 포함한 공식 일반 운임, {PRICE_CHECKED} 확인. 승차 횟수는 이 사이트에서 계산했습니다.</>}
            head={["구간", "거리", "성인 운임", `${yen(ECO_WEEKDAY)} 패스가 더 저렴해지는 최소 승차 횟수`, `${yen(ECO_WEEKEND)} 패스가 더 저렴해지는 최소 승차 횟수`, "어린이 운임", `${yen(ECO_CHILD)} 패스가 더 저렴해지는 최소 승차 횟수`]}
            rows={fareRows.map((row) => [
              row.zone,
              row.distance,
              yen(row.adult),
              `${ridesToBeat(ECO_WEEKDAY, row.adult)}회`,
              `${ridesToBeat(ECO_WEEKEND, row.adult)}회`,
              yen(row.child),
              `${ridesToBeat(ECO_CHILD, row.child)}회`,
            ])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            미도스지선 우메다~난바는 2구로 ¥240이므로, 두 곳을 오가면서 지하철을 두어 번 더 타면 총운임이 카드 가격을 넘습니다.
            다른 역 사이의 구간은{" "}
            <a href={OFFICIAL_ZONES_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 구간표
            </a>
            (PDF, 일본어)에서 확인하세요. 2~3회만 탄다면 ICOCA로 탈 때마다 결제하세요. ICOCA 구매처와 보증금은{" "}
            <Link href="/ko/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>
              일본 IC 카드 가이드
            </Link>
            에서 확인할 수 있습니다.
          </p>
        </section>

        {/* Tourists */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>여행자용</span>
          <h2 className={styles.sectionTitle}>여행자용 오사카 메트로 패스가 있나요?</h2>
          <p className={styles.bodyText}>
            여행자 전용 1일권을 따로 찾을 필요는 없습니다. 엔조이 에코 카드는 누구에게나 같은 가격으로 판매하며 여권도
            필요 없습니다. 디지털 승차권인 Osaka Metro·오사카 시티버스 1일 승차권도 가격이 같고, 스마트폰에 QR 코드로
            저장됩니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            여행자를 위한 상품은 여권을 제시해 교환하는 클룩 바우처와, 교통 이용과 약 40개 시설 입장이 포함된 오사카 주유패스입니다.
            두 가지 모두 아래에서 다룹니다.
          </p>
        </section>

        {/* Discounts */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>할인</span>
          <h2 className={styles.sectionTitle}>1일권으로 할인받을 수 있는 관광지는 어디인가요?</h2>
          <p className={styles.bodyText}>
            카드 이용 당일에 카드를 제시하면 오사카 시내 관광 시설 약 20곳에서 입장료를 할인받을 수 있습니다. 아래는 그중
            잘 알려진 곳이며, 입장료를 내고 방문할 만한 곳은{" "}
            <Link href="/guides/attractions/things-to-do-osaka" style={{ fontWeight: 600 }}>
              오사카에서 즐길 거리 가이드(영어)
            </Link>
            에 정리했습니다.
          </p>
          <Table
            caption={<>오사카 메트로 할인 시설 목록 기준, {CHECKED} 확인. 할인은 예고 없이 바뀔 수 있습니다.</>}
            head={["관광지", "할인"]}
            rows={discountRows.map((row) => [row.place, row.deal])}
          />
          <SourceNote>
            전체 목록:{" "}
            <a href={OFFICIAL_DISCOUNTS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 할인 시설
            </a>
            (일본어).
          </SourceNote>
        </section>

        {/* Amazing Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 패스와 주유패스 중 어느 쪽이 더 저렴한가요?</h2>
          <p className={styles.bodyText}>
            교통만 이용한다면 오사카 메트로 1일권이 더 저렴합니다. 엔조이 에코 카드는 평일 {yen(ECO_WEEKDAY)}, 오사카 주유패스
            1일권은 {yen(AMAZING_1_DAY)}으로 {yen(AMAZING_1_DAY - ECO_WEEKDAY)} 차이가 납니다. 그날 방문할 유료 시설의 입장료
            합계가 이 차액을 넘을 때만 오사카 주유패스가 더 저렴합니다.
            오사카 주유패스는 현재 1일권 {yen(AMAZING_1_DAY)}, 2일권 {yen(AMAZING_2_DAY)}이며 판매 기간은 2027년 3월
            31일까지입니다. ¥2,500과 ¥3,300으로 안내하는 페이지에는 이전 가격 정보가 실려 있습니다. 시간대별 1일·2일 코스, 2026년
            시설 목록 전체, 각 코스의 계산은{" "}
            <Link href="/ko/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              오사카 주유패스 가이드
            </Link>
            에 있고, 이 표는 각 패스로 이용할 수 있는 범위만 비교합니다.
          </p>
          <Table
            caption={<>subway.osakametro.co.jp와 osaka-amazing-pass.com 기준. 가격은 {PRICE_CHECKED}, 이용 범위와 구매처는 {CHECKED}에 확인했습니다.</>}
            head={["", "엔조이 에코 카드", "오사카 주유패스 1일권", "오사카 주유패스 2일권"]}
            rows={comparisonRows.map((row) => [row.label, row.eco, row.oneDay, row.twoDay])}
          />
          <SourceNote>
            최종 확인: {PRICE_CHECKED_ISO}. 출처:{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 메트로 엔조이 에코 카드</a>,{" "}
            <a href={OFFICIAL_AMAZING_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>오사카 주유패스 공식 사이트</a>.
          </SourceNote>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            계산 방법은 이렇습니다. 주유패스 1일권은 평일 엔조이 에코 카드보다 {yen(AMAZING_1_DAY - ECO_WEEKDAY)}, 주말
            카드보다 {yen(AMAZING_1_DAY - ECO_WEEKEND)} 비쌉니다. 2일권은 평일 카드 2장보다{" "}
            {yen(AMAZING_2_DAY - ECO_WEEKDAY * 2)} 비쌉니다. 방문 예정인 시설의 입장료 합계가 이 차액보다 크면 오사카 주유패스를, 적으면
            엔조이 에코 카드를 고르세요. 조건도 먼저 확인하세요. 오사카 주유패스 공식 목록에 따르면{" "}
            <Link href="/ko/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>우메다 스카이 빌딩 전망대</Link>(입장권 가격 성인 ¥2,000)는
            15:00까지만 무료이고, 그 이후에는 10% 할인입니다. 포함 시설은{" "}
            <Link href="/ko/guides/attractions/osaka-attractions-pass" style={{ fontWeight: 600 }}>
              오사카 주유패스 가이드
            </Link>
            에서 자세히 다룹니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
            <KlookLink href={AMAZING_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 오사카 주유패스 보기 →
            </KlookLink>
            <KlookLink href={METRO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 오사카 메트로 패스 가격 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="함께 예약"
          heading="함께 예약하기"
          intro="패스로 시내 교통을 이용할 수 있습니다. 아래는 이용 당일에 따로 준비할 상품과 서비스입니다. 점심, 미도스지선 근처 숙소, 패스로 탈 수 없는 공항 열차, 스마트폰의 모바일 데이터입니다."
          items={sameDayPrep}
        />
        <p className={styles.bodyText}>
          오사카 메트로 패스로는 간사이 공항에서 시내로 들어오는 열차를 이용할 수 없습니다. 숙소에서 가까운 역에 따라 두
          공항 열차 중 어느 것을 이용할지는{" "}
          <Link href="/ko/guides/transport/haruka-vs-nankai-rapit">하루카와 난카이 라피트 비교</Link>를 보세요.
        </p>

        {/* 2-day */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>2일권</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 2일권이 있나요?</h2>
          <p className={styles.bodyText}>
            역에서 살 수 있는 오사카 메트로 2일권은 없습니다. 오사카 메트로는 2026년 9월 30일에 2일권(48시간권) 판매를
            끝냈고, 이를 대체할 수 있는 승차권은 ¥1,200인 요오코시 30h 패스(어린이 ¥600)입니다. 날짜 기준으로 이틀을 다닌다면
            엔조이 에코 카드 2장의 가격은 평일 ¥1,640, 주말 ¥1,240이며, 관광 시설 입장이 포함된 오사카 주유패스 2일권은{" "}
            {yen(AMAZING_2_DAY)}입니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            해외 여행자에게 판매되는 &quot;오사카 메트로 패스&quot; 2일권은 판매 대행사의 바우처입니다. 오사카 메트로 공식의 해외
            여행자 전용 OSAKA 1-Day Pass와 OSAKA 2-Day Pass 페이지에 나온 판매 기간은 2019년 4월 1일~2020년 3월 31일이고 그 뒤의
            기간은 없으므로, 지금 비교할 공식 가격이 없습니다. 상품 페이지에서 바우처가 어떤 오사카 메트로 승차권으로 교환되는지 확인한
            뒤 ¥1,200(30시간)이나 ¥1,640(평일 카드 2장)과 비교하세요. 마지막 확인: {TABLE_CHECKED_ISO},{" "}
            <a href={OFFICIAL_SPECIAL_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 할인 승차권
            </a>
            .
          </p>
          <div className={styles.stepsList}>
            {passPoints.map((point, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{point.title}</p>
                  <p className={styles.stepDesc}>{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <MetroCta marginTop="1.5rem" />
        </section>

        {/* Validity */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>이용 기간</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 1일권은 언제까지 쓸 수 있나요?</h2>
          <p className={styles.bodyText}>
            24시간이 아니라 이용 당일 하루 동안 유효합니다. 엔조이 에코 카드는 처음 개찰구를 통과할 때 인쇄된 날짜의
            첫차부터 막차까지 유효합니다. 오사카 관광국은 1일권을 <strong>사용하는 날의 첫차부터 막차까지</strong> 유효한
            승차권으로 정의하며, 처음 개찰구를 통과한 시점부터 24시간이 아닙니다. 2일권으로 판매되는 패스는 첫 사용일의 첫차부터 다음
            날 막차까지 유효하며, 이틀은 연속이어야 합니다. {EARLIER_CHECK} 확인.
          </p>
          <p className={styles.bodyText}>
            실물 엔조이 에코 카드를 개찰구에 넣으면 카드에 날짜가 인쇄되고, 그 날짜에만 유효합니다. 사용 전에는 유효기간
            제한이 없습니다. 버스에서는 내릴 때 카드를 투입구에 넣으세요. 디지털 1일 승차권에도 같은 유효기간 기준이
            적용되지만, 구매 후 30일 이내에
            사용을 시작해야 합니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            <strong>요오코시 30h 패스</strong>는 이용 기간을 계산하는 방식이 다르며, 알아 둘 이유도 여기에 있습니다.
            30시간은 처음 개찰구를 통과한 시점부터 계산하므로, 첫날 16:00에 시작해도 둘째 날 22:00까지 사용할 수
            있습니다. 점심 무렵 도착해 바로 관광을 시작하거나, 투어 전후에 오사카 메트로를 이용하는{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={{ fontWeight: 600 }}>
              오사카 출발 교토·나라 당일 투어(영어)
            </Link>
            를 일정에 넣는다면, 평일 1일권보다 ¥380 더 내고 30시간권을 사는 편이 좋습니다.
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>이용 범위</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 1일권으로 무엇을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            오사카 메트로 1일권으로는 이용 당일 하루 동안 유메시마역을 제외한 오사카 메트로 전 노선과, 이케아 쓰루하마행 등
            일부 노선을 제외한 오사카 시티버스를 무제한으로 탈 수 있습니다. JR과 사철은 탈 수 없습니다. {ECO_CHECKED}에{" "}
            <a href={OFFICIAL_ECO_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 엔조이 에코 카드 페이지
            </a>
            에서 확인했습니다. 노선도는 PDF로도 받을 수 있는{" "}
            <a href={OFFICIAL_MAP_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 공식 노선도
            </a>
            를 보세요.
          </p>
          <p className={styles.bodyText}>
            오사카 관광국은 제외되는 버스를{" "}
            <strong>이케아 쓰루하마행과 유니버설 스튜디오 재팬행, 공항버스, 온디맨드 버스</strong>로 안내하고, 오사카
            메트로는 이케아 쓰루하마행 등 오사카 시티버스 규정에서 정한 노선으로 안내합니다. {EARLIER_CHECK} 확인.
          </p>
          <p className={styles.bodyText}>
            한큐, 기타오사카 급행, 긴테쓰에서 지하철로 직통 운행하는 열차를 이용할 경우 오사카 메트로 구간 밖에서는 패스를
            사용할 수 없습니다.
            환승역까지의 승차권을 사고, 이용 구역 밖의 운임은 내리는 역에서 내세요. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            패스를 쓸 수 없어 가장 손해를 보기 쉬운 일정은 유니버설 스튜디오 재팬 방문입니다. 유니버설 스튜디오 재팬에
            가려면 오사카 메트로가 아닌 JR을 타고 유니버설시티역까지 가야 합니다. 어떤 오사카 메트로 패스로도 이 구간은 탈 수 없으므로 ICOCA로 결제하고 따로 예산을 잡으세요. 파크에서
            쓰는 비용(스튜디오 패스와 공식 최저가 ¥6,800~인 익스프레스 패스 4)은{" "}
            <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={{ fontWeight: 600 }}>
              유니버셜 익스프레스 패스 가격 가이드
            </Link>
            에 정리했습니다.
          </p>
          <p className={styles.bodyText}>
            또 하나의 예외는 <strong>유메시마역</strong>입니다. 오사카 메트로는 엔조이 에코 카드와 디지털 1일 승차권에서
            유메시마역을 제외했습니다. 포함하면 주오선 코스모스퀘어~유메시마 구간의 가산 운임 ¥90에 맞춰 승차권 가격을 다시
            정해야 하기 때문입니다. 1일권을 이용할 경우 이 구간의 운임은 따로 내야 하며, 가산 운임을 포함해 성인 2구 ¥330입니다.
            요오코시 30h 패스로는 유메시마역까지 갈 수 있지만, 오사카 시티버스, 이마자토 라이너, 온디맨드 버스는 모두 탈 수 없습니다.{" "}
            {EARLIER_CHECK} 확인.
          </p>
        </section>

        {/* JR */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 노선</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 패스로 JR이나 시내버스를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            시내버스는 되고 JR은 안 됩니다. {yen(ECO_WEEKDAY)}인 엔조이 에코 카드로는 오사카 시티버스(이케아 쓰루하마행 등 지정
            노선 제외)를 탈 수 있지만 JR 노선은 탈 수 없고, ¥1,200인 30h 패스로는 둘 다 탈 수 없습니다. 엔조이 에코 카드와 30h 패스는 오사카 메트로 승차권이며, 오사카 주유패스로도 JR 노선은 이용할 수 없습니다.
            주유패스의 이용 노선은 오사카 메트로, 오사카 시티버스, 뉴트램, 한큐, 한신, 게이한, 긴테쓰, 난카이의 오사카
            시내 구간 중심입니다. {PRICE_CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            따라서 오사카 순환선, 유니버설시티로 가는 JR, 교토·나라·고베로 가는 JR은 ICOCA나 별도 승차권으로 타야 합니다.
            하루 이동의 대부분을 JR로 한다면 JR 서일본 패스가 더 적합할 수 있습니다.{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              JR 간사이 패스 가이드
            </Link>
            를 보세요.
          </p>
          <p className={styles.bodyText}>
            지하철과 JR을 함께 탈 수 있는 1일권은 <strong>ONE KANSAI 오사카 스마트 액세스 패스(¥1,000)</strong>입니다. 성인 전용으로
            KANSAI MaaS 앱에서 2027년 3월 31일까지 판매하며, 유메시마역을 포함한 오사카 메트로 전 노선과 JR 오사카 순환선,
            유니버설시티로 가는 사쿠라지마선, 신오사카역, JR 난바역에서 쓸 수 있지만 버스는 포함되지 않습니다.
          </p>
          <p className={styles.bodyText}>
            교토까지 가는 날에는 게이한이 판매하는{" "}
            <strong>KYOTO-OSAKA SIGHTSEEING PASS 1day(오사카 메트로판) {yen(KEIHAN_PASS)}</strong>이 있습니다. 교토로 가는 게이한
            본선(오쓰선 제외), 우지선, 가타노선, 이와시미즈하치만구 참배길 케이블과 오사카 메트로 전 노선, 오사카 시티버스를 탈 수
            있는 디지털 QR 코드 승차권으로, 2027년 3월 31일까지 판매합니다. 오사카 메트로도 같은 {yen(KEIHAN_PASS)}에 이용 노선이
            같은 게이한·오사카 메트로 1일 승차권을 안내합니다. 교토에 JR이 아니라 게이한(후시미이나리, 기온)으로 간다면 엔조이 에코
            카드 대신 이 승차권을 고르세요. 평일 엔조이 에코 카드보다 {yen(KEIHAN_PASS - ECO_WEEKDAY)} 비싸므로, 게이한 왕복과 교토에서의
            승차 운임 합계가 이 금액을 넘어야 합니다. 마지막 확인: {TABLE_CHECKED_ISO},{" "}
            <a href={OFFICIAL_KEIHAN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              게이한
            </a>
            ,{" "}
            <a href={OFFICIAL_DIGITAL_EN_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>
              오사카 메트로 디지털 승차권
            </a>
            .
          </p>
        </section>

        {/* Which to use */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>어떤 패스를 쓸까</span>
          <h2 className={styles.sectionTitle}>내 여행에는 어떤 패스가 맞을까요?</h2>
          <Table
            head={["여행 형태", "추천", "이유"]}
            rows={vsRows.map((row) => [row.scenario, <strong key="p" style={{ whiteSpace: "nowrap", color: "var(--sumi)" }}>{row.pick}</strong>, row.note])}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            오사카 여행 중 교토, 나라, 고베도 방문할 예정인가요? 오사카 메트로 패스로는 갈 수 없습니다.{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>
              JR 간사이 패스 가이드
            </Link>
            에서 그런 날에 JR 서일본 지역 패스가 이득인지 계산했습니다.
          </p>
        </section>

        {/* Where to buy */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>구매처</span>
          <h2 className={styles.sectionTitle}>오사카 메트로 패스는 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            오사카 메트로 각 역의 발매기에서 평일 {yen(ECO_WEEKDAY)}, 주말 {yen(ECO_WEEKEND)}에 살 수 있고, SURUTTO QRtto와 e
            METRO 앱에서도 같은 가격의 QR 코드형 승차권을 살 수 있습니다. <strong>엔조이 에코 카드</strong>는 오사카 메트로 각 역에서 살 수 있으며, 미리 예매하거나 별도로 승차권을
            교환할 필요가 없습니다. 발매기, 정기권 발매소, 역 매점에서 판매합니다. 그날 얼마나 이동할지 보고 당일에 결정하세요.{" "}
            {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            카드 1장은 1명용이며 다른 사람과 함께 쓸 수 없습니다. 사용하지 않은 카드는 구매한 곳에서 1장당 수수료 ¥220을
            제외한 금액을 환불받을 수 있으며, 개찰구를 한 번 통과한 뒤에는 환불되지 않습니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            <strong>디지털 1일 승차권</strong>과 <strong>요오코시 30h 패스</strong>는 SURUTTO QRtto 웹사이트와 e METRO
            앱에서 판매하며, 개찰구 리더기에 대는 QR 코드로 받습니다. 이 경우에도 받으러 갈 필요가 없습니다. 30h 패스의 판매
            기간은 2026년 10월 1일부터 2027년 9월 30일까지입니다.
          </p>
          <p className={styles.bodyText}>
            출발 전에 원화로 결제하고 싶다면 판매 대행사의 바우처를 이용할 수 있습니다. 클룩에서는 오사카 메트로 1일 / 2일
            여행자 패스를 상품 번호 11515로 판매하며, 오사카 메트로 매표소나 간사이 국제공항 제1터미널의 간사이
            투어리스트 인포메이션 센터에서 여권을 제시하고 교환합니다. 오사카 메트로는 해외 여행자용 승차권의 현재 가격을 공개하지
            않으며(마지막 게재는 2020년 3월 31일에 종료), 2026년 10월 1일에 승차권 종류도 바뀌었으므로, 예매 전에 상품 페이지에서
            실제로 제공되는 승차권의 종류를 확인하고 역 판매 가격 {yen(ECO_WEEKDAY)}과 비교하세요.
          </p>
          <MetroCta />
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="오사카 메트로 패스에 대해 자주 묻는 질문" />

        <Related
          items={[
            { href: "/ko/guides/attractions/osaka-castle-tickets", title: "오사카성 천수각 입장료 2026: 시간, 주유패스" },
            { href: "/ko/guides/attractions/umeda-sky-building-tickets", title: "우메다 스카이 빌딩 전망대 입장권 가격 2026: ¥2,000" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 교통 가이드(2026): 지하철, 열차, IC 카드(영어)" },
            { href: "/ko/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스 2026: 가격, 무료 시설, 살 만할까" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "오사카 2일 일정(2026): 일차별 코스와 예약할 것(영어)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "오사카·교토 3일 일정(2026): 일차별 코스와 예약(영어)" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "오사카 숙소 위치 2026: 난바, 우메다, 신오사카 비교(영어)" },
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
            { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 2026: Suica, PASMO, ICOCA, TOICA 차이와 추천" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>오사카에서 이틀 동안 여행할 예정인가요?</h2>
            <p className={styles.ctaBannerDesc}>
              예매 전에 바우처 가격을 요오코시 30h 패스 가격인 ¥1,200과 비교하고, 상품에 어떤 승차권이 포함되는지 확인하세요.
            </p>
            <KlookLink href={METRO_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
              클룩에서 오사카 메트로 패스 가격 보기 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
