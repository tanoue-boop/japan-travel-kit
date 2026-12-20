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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujiHakoneDayTour,
  galaNaebaSkiDayTripTokyo,
  jrTokyoWidePass,
  fujikawaguchikoHotels,
  karuizawaShinkansenDayTrip,
  karuizawaShinjukuDayTour,
  kawaguchikoYamanakakoBusTour,
  keiseiSkylinerUrl,
  klookEsim,
  naritaExpressRoundTripUrl,
  nikkoCulturalDayTourUrl,
  nikkoWorldHeritageDayTour,
} from "../../../../lib/klook-links";
import Stay22Map from "../../../../components/Stay22Map";
import { karuizawaPrinceLiftTicket } from "../../../../lib/klook-links-a35";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";

// Korean edition of /guides/transport/tokyo-wide-pass, as of 2026-12-02 (task jtk-20261202-TR03).
// Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the same order. Every
// price, fare, date and source is the English page's (jreast.co.jp pass page and terms, the
// 28 January 2026 press release, eki-net shinkansen tables, the 2026 fare-revision pamphlet,
// Fujikyu, Tokyo Monorail, Tobu as carried); nothing added and no first-hand claims.
// Title term: JR 도쿄 와이드 패스 — JR East's own Korean page (jreast.co.jp/ko/multi/pass/
// tokyowidepass.html), waug.com/ko, livejapan.com/ko and japantrain.net/kr write the pass this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 2 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-wide-pass";
const TITLE = "JR 도쿄 와이드 패스 2026: ¥16,000 가격, 노선도, 살 만할까";
const H1 = "JR 도쿄 와이드 패스 2026: ¥16,000 가격, 이용 범위 노선도, 살 만할까?";
const DESC =
  "JR 도쿄 와이드 패스 가격은 3일 ¥16,000. 이용 범위 노선도와 요금: 가와구치코 ¥8,400 + 가루이자와 ¥11,860 왕복 = ¥20,260이라 당일치기 2회면 이득입니다.";

const CHECKED = dateLabel("2026-10-30", LOCALE);
const PRICE_CHECKED = dateLabel("2026-11-10", LOCALE);
const PRICE_CHECKED_ISO = "2026-11-10";
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const TOBU_CHECKED = dateLabel("2026-10-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED_ISO = "2026-11-19";
const TODAY = dateLabel("2026-11-28", LOCALE);
const TODAY_ISO = "2026-11-28";
const EAST_PASS_CHECKED = dateLabel("2026-11-17", LOCALE);
/** R06 (6 Dec 2026): pass price, Fuji Excursion fare and JNTO's note on the 2026 changes — same as the English page. */
const R06 = dateLabel("2026-12-06", LOCALE);
const R06_ISO = "2026-12-06";
/** R02 (15 Dec 2026): pass page, terms and the English area map read on jreast.co.jp — same edge stations as the English page. */
const R02 = dateLabel("2026-12-15", LOCALE);
const R02_ISO = "2026-12-15";

/** 공식 노선도를 글로 옮긴 표: 방향별로 이용 범위 끝의 역. */
const edgeRows = [
  {
    dir: "결론",
    line: "도쿄에서 모든 방향",
    edge: "갈라유자와, 사쿠다이라, 오마에, 고부치자와, 가와구치코, 나스시오바라 / 구로이소, 오쓰코, 이즈큐시모다",
    trips: "가와구치코, 가루이자와, 닛코, 갈라유자와, 이즈, 미토, 두 공항은 모두 범위 안. 센다이, 니가타, 나가노, 교토는 범위 밖",
  },
  { dir: "북서쪽", line: "조에쓰 신칸센", edge: "갈라유자와(겨울·봄만 운영), 에치고유자와", trips: "갈라유자와 스키 당일치기. 조모코겐도 범위 안" },
  { dir: "서쪽", line: "호쿠리쿠 신칸센", edge: "사쿠다이라(JR 고우미선은 고모로)", trips: "가루이자와(범위 끝에서 한 정거장 전)" },
  { dir: "서쪽(군마)", line: "JR 아가쓰마선", edge: "오마에", trips: "나가노하라쿠사쓰구치 경유 구사쓰 온천. 마지막 버스 구간은 제외" },
  { dir: "서쪽(후지산)", line: "주오선 + 후지큐 전철", edge: "고부치자와(주오선), 가와구치코(후지큐)", trips: "가와구치코와 후지산 전망, 고후" },
  { dir: "북쪽", line: "도호쿠 신칸센 + 도호쿠선", edge: "나스시오바라(신칸센), 구로이소(재래선)", trips: "나스 고원, 우쓰노미야" },
  { dir: "북쪽(닛코)", line: "JR 닛코선, JR·도부 직통 특급", edge: "닛코(JR), 도부닛코·기누가와온센(도부)", trips: "닛코 도쇼구, 기누가와 온천" },
  { dir: "북동쪽", line: "조반선 + 스이군선", edge: "오쓰코(조반선), 히타치다이고(스이군선)", trips: "미토, 히타치" },
  { dir: "남쪽", line: "도카이도선·이토선 + 이즈 급행", edge: "이즈큐시모다", trips: "요코하마, 아타미, 이토, 이즈 해안" },
  { dir: "공항", line: "N'EX(JR)와 도쿄 모노레일", edge: "나리타 공항, 하네다 공항", trips: "도착일이나 출국일에도 패스 사용 가능" },
];

/** 패스로 탈 수 없는 열차와 서비스. JR 동일본 패스 페이지와 이용 조건, 2026년 12월 15일 확인. */
const notCoveredRows = [
  {
    service: "결론",
    status: "✗ 별도 요금",
    note: "도카이도 신칸센, 하야부사·고마치, JR 버스, 지하철, 시내버스, 제휴 노선이 아닌 사철, 위 표의 끝 역보다 먼 구간.",
  },
  { service: "도카이도 신칸센(도쿄–나고야–교토–오사카)", status: "✗ 불가", note: "다른 회사(JR 도카이)가 운영하므로 JR 동일본의 어떤 패스로도 탈 수 없습니다." },
  { service: "하야부사·고마치(도호쿠 신칸센)", status: "✗ 특급 요금 별도", note: "이용 조건에서 제외됩니다. 나스시오바라까지는 야마비코나 나스노를 이용하세요." },
  { service: "그린카, 그란 클래스", status: "✗ 요금 별도", note: "일반실용 패스이며, 그란 클래스는 이용할 수 없습니다." },
  { service: "JR 버스", status: "✗ 이용 불가", note: "이용 조건에 명시되어 있습니다. 구사쓰 온천까지 마지막 구간이 여기에 해당합니다." },
  { service: "도부 역에서 출발·도착하는 특급(예: 아사쿠사 출발)", status: "✗ 이용 불가", note: "JR 노선에서 도부선으로 직통 운행하는 열차만 해당하며, 출발역이나 도착역 중 하나는 JR 역이어야 합니다." },
  { service: "후지산 특급, 후지산 뷰 특급, 후지 등산 열차의 지정석", status: "✗ 좌석 요금 별도", note: "후지큐 전철 자체는 포함되지만, 이 열차들의 좌석 요금은 따로 냅니다." },
  { service: "도쿄 메트로, 도에이 지하철, 시내버스", status: "✗ 불가", note: "시내 이동에는 IC 카드를 준비하세요." },
  { service: "오다큐(하코네), 게이오, 게이세이(스카이라이너), 세이부", status: "✗ 불가", note: "포함되는 JR 이외 노선은 후지큐, 이즈 급행, 도쿄 모노레일, 린카이선, 조신 전철, 뉴 셔틀, JR·도부 직통 구간뿐입니다." },
];

const ADULT = "¥16,000";
const CHILD = "¥8,000";
const MODEL_ROUTE = "¥21,500";

const OFFICIAL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const OFFICIAL_TERMS = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass_terms.html";
const FUJIKYU_EXCURSION = "https://www.fujikyu-railway.jp/fujikaiyuu/";
const FUJIKYU = "https://www.fujikyu-railway.jp/";
const EKINET_HOKURIKU = "https://www.eki-net.com/top/e-ticket/pdf/hokuriku_normal.pdf";
const EKINET_JOETSU = "https://www.eki-net.com/top/e-ticket/pdf_pr/joetsu_normal.pdf";
const FARE_REVISION = "https://www.jreast.co.jp/2026unchin-kaitei/";
const NEX_TICKETS = "https://www.jreast.co.jp/en/multi/nex/tickets/";
const JR_EAST_PASSES = "https://www.jreast.co.jp/en/multi/pass/";
const JRP = "https://japanrailpass.net/en/";
const PRINCE_LIFT = "https://www.princehotels.co.jp/ski/karuizawa/winter/lift/";

const PASS_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const KAWAGUCHIKO_URL = klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE);
const NIKKO_URL = klookFor(nikkoCulturalDayTourUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const PRINCE_URL = klookFor(karuizawaPrinceLiftTicket.url, LOCALE);
const ESIM_LABEL = "클룩 eSIM 가격 보기 →";
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NIKKO_HERITAGE_URL = klookFor(nikkoWorldHeritageDayTour.url, LOCALE);
const KARUIZAWA_TOUR_URL = klookFor(karuizawaShinjukuDayTour.url, LOCALE);
const KAWAGUCHIKO_HOTELS_URL = klookFor(fujikawaguchikoHotels.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const h3Style = { fontSize: "1.15rem", marginTop: "1.5rem" } as const;

/** 노선도 표: 목적지별 노선과 패스 없이 사는 왕복 요금. */
const destinationRows = [
  {
    dest: "추천",
    line: "가와구치코, 가루이자와, 닛코, 에치고유자와 / 갈라유자와 4곳 중 당일치기 2곳",
    rt: "¥20,260 이상",
    vs: "+¥4,260 이상, ✓ 패스 구매",
    note: "요금이 확인된 가장 저렴한 조합인 가와구치코 ¥8,400 + 가루이자와 ¥11,860의 합계는 3일권 ¥16,000보다 ¥4,260 비쌉니다. 왕복 1회만으로는 ¥16,000을 넘지 않으며, 가장 비싼 갈라유자와도 ¥14,260입니다.",
  },
  {
    dest: "가와구치코(후지산)",
    line: "후지카이유 특급, 신주쿠 ⇄ 가와구치코. JR과 후지큐 모두 패스로 이용 가능",
    rt: "¥8,400",
    vs: "−¥7,600, 승차권 구매",
    note: "후지큐 요금으로 편도 ¥4,200(¥2,580 + ¥1,620), 최단 1시간 53분입니다. 자유석이 없으므로 먼저 지정석을 예매하세요.",
  },
  {
    dest: "가루이자와",
    line: "호쿠리쿠 신칸센, 도쿄 ⇄ 가루이자와",
    rt: "¥11,860",
    vs: "−¥4,140, 승차권 구매",
    note: "편도 ¥5,930: 운임 ¥2,750 + 특급 요금 ¥3,180, 지정석, 평상시 기준.",
  },
  {
    dest: "닛코",
    line: "JR·도부 직통 특급(닛코, 기누가와, 스페이시아 기누가와), JR 신주쿠 ⇄ 도부닛코",
    rt: "공식 요금 미확인",
    vs: `JR 동일본 예시 ${MODEL_ROUTE}에 포함`,
    note: "JR에서 도부선으로 직통 운행하는 열차만 이용할 수 있으며, 아사쿠사에서 출발하는 도부 특급은 패스로 탈 수 없습니다. 공식 편도 요금을 확인할 수 없어, 닛코 요금은 JR 동일본의 갈라유자와 + 닛코 예시에만 반영했습니다.",
  },
  {
    dest: "에치고유자와",
    line: "조에쓰 신칸센, 도쿄 ⇄ 에치고유자와",
    rt: "¥13,400",
    vs: "−¥2,600, 승차권 구매",
    note: "편도 ¥6,700: ¥3,520 + ¥3,180. 연중 운영하는 역으로, 갈라유자와역 바로 앞 정거장입니다.",
  },
  {
    dest: "갈라유자와(스키)",
    line: "조에쓰 신칸센, 도쿄 ⇄ 갈라유자와",
    rt: "¥14,260",
    vs: "−¥1,740, 승차권 구매",
    note: "편도 ¥7,130: ¥3,850 + ¥3,280. 갈라유자와역은 겨울과 봄에만 운영합니다.",
  },
  {
    dest: "2회: 가와구치코 + 가루이자와",
    line: "후지카이유 특급 왕복 + 호쿠리쿠 신칸센 왕복",
    rt: "¥20,260",
    vs: "+¥4,260, 패스 구매",
    note: "¥16,000을 넘는 가장 저렴한 조합입니다.",
  },
  {
    dest: "2회: 가와구치코 + 갈라유자와",
    line: "후지카이유 특급 왕복 + 조에쓰 신칸센 왕복(겨울)",
    rt: "¥22,660",
    vs: "+¥6,660, 패스 구매",
    note: "패스 이용 기간인 3일 안에 후지산과 스키를 하루씩 넣는 일정입니다.",
  },
  {
    dest: "2회: 갈라유자와 + 닛코",
    line: "JR 동일본이 직접 제시한 계산 예시, 지정석",
    rt: `약 ${MODEL_ROUTE}`,
    vs: "약 +¥5,500, 패스 구매",
    note: "JR 동일본이 이 패스에 대해 직접 공개한 비교입니다.",
  },
  {
    dest: "나리타 공항",
    line: "N'EX, 나리타 공항 ⇄ 도쿄",
    rt: "¥5,200",
    vs: "−¥10,800, N'EX 왕복 티켓 구매",
    note: "N'EX 왕복 티켓 기준입니다. 편도 승차권을 따로 사면 도쿄역까지 편도 ¥3,140입니다.",
  },
  {
    dest: "하네다 공항",
    line: "도쿄 모노레일, 하네다 ⇄ 하마마쓰초",
    rt: "¥1,040",
    vs: "−¥14,960",
    note: `편도 ¥520, 13분(도쿄 모노레일, ${MONORAIL_CHECKED} 확인).`,
  },
];

/** 표 1: 가격과 구매 자격. JR 동일본 기준. */
const priceRows = [
  {
    item: "성인(12세 이상)",
    value: ADULT,
    note: `2026년 3월 14일에 ¥15,000에서 인상되었습니다. ¥15,000으로 안내하는 페이지는 예전 정보입니다. ${PRICE_CHECKED} 확인.`,
  },
  {
    item: "초등학생(어린이, 6~11세)",
    value: CHILD,
    note: "같은 날 ¥7,500에서 인상되었으며, 성인 가격의 정확히 절반입니다.",
  },
  {
    item: "유아(0~5세)",
    value: "승차권 불필요",
    note: "클룩 상품 페이지에 따르면 6세 미만은 좌석을 따로 이용하지 않으면 무료이고, 좌석을 따로 이용하면 어린이 패스가 필요합니다.",
  },
  {
    item: "이용 기간",
    value: "연속 3일",
    note: "선택한 시작일부터 3일 연속이며, 패스에 인쇄된 3일 동안 유효합니다. 중간에 패스를 쓰지 않는 날도 이용 기간에 포함됩니다.",
  },
  {
    item: "구매 자격",
    value: "외국 여권 소지자",
    note: "JR 동일본은 외국 여권을 가진 여행자만 이용할 수 있다고 안내하며, 전국용 JAPAN RAIL PASS처럼 ‘단기 체류’ 입국 조건을 두지 않습니다.",
  },
  {
    item: "필요 서류",
    value: "여권 원본",
    note: "구매와 수령 때 모두 필요합니다. JR 동일본은 여권 사본을 사용할 수 없고, 패스를 쓰는 기간 내내 여권이 유효해야 한다고 안내합니다.",
  },
];

/** 표 2: 패스로 탈 수 있는 것과 탈 수 없는 것. JR 동일본 기준. */
const coverageRows = [
  {
    service: "결론",
    allowed: "JR 동일본 + 제휴 노선",
    note: "노선도 안의 JR 동일본 열차(신칸센 포함)와 후지큐, 이즈 급행, 도쿄 모노레일, 린카이선, 조신 전철, 뉴 셔틀, 닛코행 JR·도부 직통 특급. 이용할 수 없는 것은 다음 표에 정리했습니다.",
  },
  {
    service: "패스 이용 범위 안의 JR 동일본 노선",
    allowed: "✓ 지정석과 자유석",
    note: "보통, 쾌속, 급행, 특급 열차의 일반실을 이용할 수 있으며 신칸센도 포함됩니다. 지정석도 추가 요금이 없습니다. 쓰바사, 닛코, 기누가와, 스페이시아 기누가와는 전석 지정석이므로 먼저 지정석 승차권을 받으세요.",
  },
  {
    service: "갈라유자와, 사쿠다이라, 나스시오바라까지의 신칸센",
    allowed: "✓ 포함",
    note: "조에쓰 신칸센은 갈라유자와까지, 호쿠리쿠 신칸센은 사쿠다이라(가루이자와 경유)까지, 도호쿠 신칸센은 나스시오바라까지입니다. 하야부사와 고마치는 제외. 갈라유자와역은 겨울과 봄에만 운영합니다.",
  },
  {
    service: "후지큐 전철 전 노선(가와구치코 포함)",
    allowed: "✓ 포함",
    note: "후지큐 전철 전 노선이 포함되므로 후지카이유 특급으로 신주쿠–가와구치코를 패스로 탈 수 있습니다.",
  },
  {
    service: "이즈 급행, 도쿄 모노레일, 린카이선, 조신 전철",
    allowed: "✓ 포함",
    note: "각 회사 전 노선과 오미야~철도박물관 사이의 뉴 셔틀까지 포함됩니다. 도쿄 모노레일을 이용하면 패스로 하네다 공항을 오갈 수 있습니다.",
  },
  {
    service: "도부닛코행 JR·도부 직통 특급",
    allowed: "✓ 지정석 추가 요금 없음",
    note: "닛코, 기누가와, 스페이시아 기누가와 직통 열차입니다. 구리하시~시모이마이치 구간에서는 이 직통 열차만 이용할 수 있고, 시모이마이치부터는 도부 보통·쾌속 열차로 도부닛코와 기누가와온센까지 갈 수 있습니다.",
  },
];

/** 표 3: 운영사가 공표한 요금으로만 만든 계산. */
const fareRows = [
  {
    journey: "추천",
    fare: "장거리 이동 2회의 가장 저렴한 조합: ¥13,600",
    source: "아래 행의 합계",
    note: "N'EX 왕복과 후지카이유 특급 왕복 1회를 더하면 패스 가격보다 ¥2,400 적습니다. N'EX 왕복 대신 가루이자와나 갈라유자와 왕복 요금을 더하면 ¥16,000을 넘습니다.",
  },
  {
    journey: "나리타 공항 ⇄ 도쿄역, N'EX 왕복 티켓",
    fare: "성인 ¥5,200, 어린이 ¥2,600",
    source: `JR 동일본, ${PRICE_CHECKED} 확인`,
    note: "14일 이내에 일반실 지정석으로 가는 편과 오는 편을 각각 1회 이용할 수 있습니다. 신주쿠까지 편도 승차권 2장을 따로 사면 ¥6,660입니다.",
  },
  {
    journey: "나리타 공항 → 도쿄, N'EX 편도",
    fare: "¥3,140",
    source: `JR 동일본, ${CHECKED} 확인`,
    note: "시나가와, 시부야, 신주쿠까지는 ¥3,330입니다. N'EX 일반실은 모든 좌석을 지정석으로 예매할 수 있습니다.",
  },
  {
    journey: "신주쿠 ⇄ 가와구치코, 후지카이유 특급",
    fare: "편도 ¥4,200, 왕복 ¥8,400",
    source: `후지큐 전철, ${PRICE_CHECKED} 확인`,
    note: "운임 ¥2,580 + 특급 요금 ¥1,620, 최단 1시간 53분입니다. 하루 4왕복 운행하며 자유석이 없습니다.",
  },
  {
    journey: "하네다 공항 ⇄ 하마마쓰초, 도쿄 모노레일",
    fare: "편도 성인 ¥520, 어린이 ¥260",
    source: `도쿄 모노레일, ${MONORAIL_CHECKED} 확인`,
    note: "소요 시간은 13분이며, 약 5분 간격으로 운행합니다. 요금은 저렴하지만 패스로 탈 수 있고, 도쿄 여행에서는 보통 두 번 이용합니다.",
  },
  {
    journey: "JR 동일본의 예시: 도쿄 → 갈라유자와 → 오미야 → 도부닛코 → 신주쿠, 지정석",
    fare: `약 ${MODEL_ROUTE}`,
    source: `JR 동일본, ${PRICE_CHECKED} 확인`,
    note: "조에쓰 신칸센으로 가는 갈라유자와 왕복과 특급으로 가는 닛코 왕복입니다. ¥16,000 패스를 쓰면 이틀 동안의 교통비를 약 ¥5,500 아낄 수 있습니다.",
  },
];

/** 표 4: 여행자가 헷갈리는 세 가지 패스. */
const passRows = [
  {
    pass: "JR 도쿄 와이드 패스",
    price: `성인 ${ADULT}, 어린이 ${CHILD}`,
    valid: "연속 3일",
    covers:
      "도쿄와 간토 지역의 JR 동일본 노선, 후지큐 전철, 이즈 급행, 도쿄 모노레일, 린카이선, 조신 전철 전 노선과 JR·도부 직통 특급. 도카이도 신칸센은 불가.",
    pick: "도쿄에 묵으면서 가와구치코, 닛코, 가루이자와, 이즈, 갈라유자와 중 2~3곳을 당일치기로 다녀올 때",
  },
  {
    pass: "JR EAST PASS",
    price: "5일 ¥35,000, 10일 ¥50,000(어린이 반값)",
    valid: "연속 5일 또는 10일",
    covers:
      "간토뿐 아니라 JR 동일본 전 노선과 도쿄 모노레일, 아오이모리 철도, IGR 이와테 은하철도, 센다이 공항 철도, 산리쿠 철도, 호쿠에쓰 급행.",
    pick: "센다이, 아오모리, 니가타, 나가노를 여행할 예정일 때. 가격은 두 배 이상이지만 이용할 수 있는 지역은 훨씬 넓습니다",
  },
  {
    pass: "JR EAST PASS(나가노, 니가타 지역)",
    price: "판매 종료",
    valid: "—",
    covers:
      "판매가 끝났습니다. JR 동일본은 2026년 3월 13일에 나가노·니가타 지역과 도호쿠 지역 패스 판매를 모두 종료하고, 위의 JR EAST PASS 하나로 통합했습니다.",
    pick: "해당 없음. 2026년 여행에 이 패스를 추천하는 페이지는 예전 정보를 싣고 있습니다",
  },
  {
    pass: "JAPAN RAIL PASS(전국)",
    price: "온라인 ¥50,000, 해외 판매점 ¥53,000(7일, 일반실)",
    valid: "연속 7일, 14일, 21일",
    covers:
      "전국 JR 노선. JR 동일본 패스로는 탈 수 없는 도카이도 신칸센도 포함되지만, 노조미와 미즈호는 추가 요금이 필요합니다.",
    pick: "동일본 밖까지 여행할 때만. 도쿄 근교 3일 여행이라면 이 패스보다 가격이 세 배 넘게 비쌉니다",
  },
];

/** 패스가 이득인 경우와 아닌 경우. */
const worthRows = [
  {
    plan: "가와구치코 하루, 다른 당일치기 하루, 나리타 공항 이동이 있는 3일",
    verdict: "✓ 구매",
    why: "N'EX 왕복 ¥5,200과 후지카이유 특급 왕복 ¥8,400으로, 야마노테선을 한 번도 타지 않아도 이동 2번의 요금만으로 ¥16,000 중 ¥13,600이 됩니다. 당일치기 여행을 한 번 더 하면 패스가 더 저렴합니다.",
  },
  {
    plan: "갈라유자와 스키 하루 + 닛코 하루",
    verdict: "✓ 구매",
    why: `JR 동일본이 직접 제시한 예시가 바로 이 조합으로, 지정석 기준 약 ${MODEL_ROUTE}입니다. 패스는 ${ADULT}입니다.`,
  },
  {
    plan: "일본 여권 소지자",
    verdict: "✗ 구매 대상 아님",
    why: "JR 동일본은 외국 여권 소지자에게만 판매하며, 구매와 수령 때 여권 원본을 제시해야 합니다.",
  },
];

/** 2단계: 3일간 이동을 ¥16,000 패스와 비교. */
const breakEvenRows = [
  {
    combo: "추천: 당일치기 왕복 2회(가와구치코, 가루이자와, 에치고유자와, 갈라유자와 중)",
    total: "¥20,260 이상",
    diff: "+¥4,260 이상",
    verdict: "✓ 패스 구매. 당일치기 왕복 1회만으로는 ¥16,000을 넘지 않습니다",
  },
  { combo: "가와구치코행 후지카이유 특급 왕복 1회", total: "¥8,400", diff: "−¥7,600", verdict: "✗ 개별 승차권 구매" },
  { combo: "N'EX 왕복만(나리타 ⇄ 도쿄)", total: "¥5,200", diff: "−¥10,800", verdict: "✗ N'EX 왕복 티켓 구매" },
  {
    combo: "N'EX 왕복 + 후지카이유 특급 왕복",
    total: "¥13,600",
    diff: "−¥2,400",
    verdict: "패스 가격에 조금 못 미칩니다. 패스 이용 기간인 3일 안에 장거리 이동을 한 번 더 하면 패스가 더 저렴합니다",
  },
  { combo: "후지카이유 특급 왕복 + 가루이자와 신칸센 왕복", total: "¥20,260", diff: "+¥4,260", verdict: "✓ 패스 구매" },
  { combo: "후지카이유 특급 왕복 + 갈라유자와 신칸센 왕복", total: "¥22,660", diff: "+¥6,660", verdict: "✓ 패스 구매" },
  { combo: "JR 동일본 예시: 갈라유자와 + 닛코, 지정석", total: `약 ${MODEL_ROUTE}`, diff: "약 +¥5,500", verdict: "✓ 패스 구매" },
  {
    combo: "JR 동일본 예시 + 후지카이유 특급 왕복(3일 모두 사용)",
    total: "약 ¥29,900",
    diff: "약 +¥13,900",
    verdict: "✓ 패스 구매",
  },
];

/** 3일 일정 예시. 공표 요금이 있는 구간만 금액을 넣었습니다. */
const itineraryRows = [
  {
    pattern: "추천",
    day1: "도쿄에서 장거리 이동 1회",
    day2: "두 번째 장거리 이동",
    day3: "세 번째 이동 또는 공항 이동",
    sum: "요금이 확인된 왕복 2회만으로 ¥20,260부터이며, ¥16,000 패스보다 ¥4,260 비쌉니다",
  },
  {
    pattern: "가루이자와, 후지산, 출국",
    day1: "호쿠리쿠 신칸센으로 가루이자와 왕복(¥11,860)",
    day2: "후지카이유 특급으로 가와구치코 왕복(¥8,400)",
    day3: "N'EX로 도쿄에서 나리타로 이동(¥3,140) 후 출국",
    sum: "개별 승차권 구매 시 ¥23,400. 패스로 ¥7,400 절약",
  },
  {
    pattern: "후지산, 닛코, 공항",
    day1: "나리타 도착, N'EX로 도쿄 이동(¥3,140)",
    day2: "후지카이유 특급으로 가와구치코 왕복(¥8,400)",
    day3: "닛코 특급으로 도부닛코 왕복",
    sum: "요금이 확인된 구간은 ¥11,540. 닛코 왕복 요금이 나머지 ¥4,460을 넘어야 패스가 더 저렴합니다",
  },
  {
    pattern: "설경과 신사(겨울~봄)",
    day1: "조에쓰 신칸센으로 갈라유자와에 가서 스키",
    day2: "닛코 특급으로 도부닛코 왕복",
    day3: "후지카이유 특급으로 가와구치코 왕복(¥8,400)",
    sum: `JR 동일본의 갈라유자와·닛코 예시 ${MODEL_ROUTE}을 더하면 약 ¥29,900, 약 ¥13,900 절약`,
  },
  {
    pattern: "스키 하루, 도쿄 이틀",
    day1: "조에쓰 신칸센으로 갈라유자와 왕복(¥14,260)",
    day2: "지하철로 도쿄 관광",
    day3: "지하철로 도쿄 관광",
    sum: "¥14,260. 패스보다 ¥1,740 저렴하므로 신칸센 승차권을 사세요",
  },
];

/** 겨울: 패스로 가는 스키 일정. */
const skiRows = [
  { plan: "추천: 갈라유자와 하루 + 가루이자와 하루", train: "¥26,120", vs: "✓ +¥10,120, 패스 구매", lift: "각 스키장에서 따로 결제" },
  { plan: "갈라유자와 스키 하루만", train: "¥14,260", vs: "✗ −¥1,740, 신칸센 승차권 구매", lift: "갈라유자와 ¥8,000(온라인 ¥7,000)" },
  {
    plan: "가루이자와 프린스 스키 하루만",
    train: "¥11,860",
    vs: "✗ −¥4,140, 신칸센 승차권 구매",
    lift: "2026년 12월 19일부터 ¥10,000(12월 18일까지 ¥8,000), 온라인은 ¥500 저렴",
  },
  { plan: "갈라유자와 스키 하루 + 가와구치코 하루", train: "¥22,660", vs: "✓ +¥6,660, 패스 구매", lift: "갈라유자와 ¥8,000(온라인 ¥7,000)" },
  { plan: "가루이자와 프린스 스키 하루 + 가와구치코 하루", train: "¥20,260", vs: "✓ +¥4,260, 패스 구매", lift: "가루이자와 프린스 성수기 ¥10,000" },
];

/** 플랜 B: 패스가 손해인 여행과 대신 살 것. */
const planBRows = [
  {
    trip: "가와구치코만 당일치기로 다녀오는 일정",
    instead: "후지카이유 특급 승차권, 편도 ¥4,200",
    why: `왕복 ¥8,400으로 ${ADULT} 패스보다 훨씬 저렴합니다. 후지큐, ${PRICE_CHECKED} 확인. 경치를 보는 것이 목적이라면 버스 투어도 좋은 선택지입니다.`,
  },
  {
    trip: "장거리 이동이 공항 이동뿐인 일정",
    instead: "N'EX 왕복 티켓, ¥5,200",
    why: `14일 안에 갈 때 1회, 올 때 1회, 지정석 포함. JR 동일본, ${PRICE_CHECKED} 확인.`,
  },
  {
    trip: "닛코만 당일치기로 다녀오는 일정",
    instead: "도부 NIKKO PASS ALL AREA, 성인 ¥8,000",
    why: `아사쿠사에서 출발하는 도부 철도의 자체 패스로, 4일 동안 아사쿠사~시모이마이치 왕복 1회와 도부선, 닛코 지역 버스를 이용할 수 있으며 특급 좌석 요금은 별도입니다. 도부, ${TOBU_CHECKED} 확인.`,
  },
  {
    trip: "대부분 도쿄 시내에서 지내는 일정",
    instead: "IC 카드 또는 도쿄 서브웨이 티켓",
    why: "이 패스로는 도쿄 메트로, 도에이 지하철, 시내버스를 이용할 수 없으므로 시부야, 아사쿠사, 긴자 관광에는 도움이 되지 않습니다.",
  },
  {
    trip: "교토나 오사카가 일정에 있는 경우",
    instead: "도카이도 신칸센 승차권 별도 구매, 또는 전국용 JR 패스",
    why: "도카이도 신칸센은 JR 동일본 패스로 탈 수 없고, 패스 이용 범위에 간사이 지역도 포함되지 않습니다.",
  },
  {
    trip: "당일치기 여행 날짜가 연속되지 않는 경우",
    instead: "여행마다 개별 승차권 구매",
    why: "패스는 연속된 3일 동안 유효하며, 이용 날짜가 패스에 인쇄됩니다. 중간에 패스를 쓰지 않는 날도 이용 기간에 포함됩니다.",
  },
];

const buySteps = [
  {
    title: "출발 전에 JR 동일본 사이트나 판매처에서 온라인으로 구매",
    desc: `JR 동일본은 자체 JR-EAST Train Reservation 사이트에서 패스를 판매하고, 클룩 같은 판매처는 바우처 형태로 판매합니다. 어느 쪽에서 사든 패스를 우편으로 받는 것이 아니라 일본에서 직접 수령합니다. ${CHECKED} 확인.`,
  },
  {
    title: "일본에서 여권을 제시하고 수령",
    desc: "JR 동일본이 안내하는 방법은 두 가지입니다. 여권 판독기가 달린 지정석 발매기(여권의 IC 칩이 있는 면을 준비하세요), 또는 직원이 자격을 확인하고 패스를 발급하는 JR EAST Travel Service Center입니다. 클룩 상품 페이지에는 하네다 공항과 나리타 공항이 교환 장소로 나와 있으니, 도착 전에 바우처에 안내된 수령 창구를 확인하세요.",
  },
  {
    title: "지정한 3일 동안 연속 사용",
    desc: "패스는 연속된 3일 동안 유효하며, 이용 날짜가 패스에 인쇄됩니다. 교토 방문 전후로 도쿄 일정이 나뉜다면 이 패스는 일정에 맞지 않습니다. 쓰지 않는 날이 중간에 낀 패스보다 당일치기 개별 승차권 2장이 더 저렴합니다.",
  },
  {
    title: "열차 탑승 전에 좌석 예약",
    desc: "일반실 지정석은 추가 요금 없이 이용할 수 있지만, JR 동일본은 탑승 전에 지정석 승차권을 발급받도록 정하고 있습니다. 지정석 발매기, JR 매표소(미도리노마도구치), 여행 서비스 센터에서 발권할 수 있습니다. 특히 신칸센과 후지카이유 특급의 좌석은 꼭 미리 예약하세요. 후지카이유 특급에는 자유석이 없습니다.",
  },
  {
    title: "지하철 비용은 따로 준비",
    desc: "이 패스로는 도쿄 메트로와 도에이 지하철 개찰구를 통과할 수 없습니다. 시내 이동용으로 IC 카드를 충전해 두고, 호텔 근처에서 이용할 수 있는 노선은 도쿄 교통 가이드에서 확인하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026년 JR 도쿄 와이드 패스 가격은 얼마인가요?",
    a: "연속 3일에 12세 이상 성인 ¥16,000, 6~11세 어린이 ¥8,000입니다. JR 동일본은 2026년 3월 14일에 기존 ¥15,000과 ¥7,500에서 현재 가격으로 인상했으므로, 2026년 여행에 ¥15,000으로 안내하는 페이지는 예전 정보를 싣고 있습니다. 0~5세는 좌석을 따로 이용하지 않으면 티켓이 필요 없습니다. 가격은 2026년 12월 15일에 JR 동일본 패스 페이지에서 다시 확인했습니다.",
  },
  {
    q: "JR 도쿄 와이드 패스는 살 만한가요?",
    a: "3일 연속 기간 안에 장거리 당일치기 여행을 2번 한다면 살 만하고, 1번이라면 그렇지 않습니다. JR 동일본과 후지큐의 요금으로 도쿄 출발 왕복은 후지카이유 특급으로 가와구치코 ¥8,400, 가루이자와 ¥11,860, 에치고유자와 ¥13,400, 갈라유자와 ¥14,260입니다(신칸센 e티켓, 지정석, 평상시). 가장 저렴한 조합인 가와구치코 + 가루이자와 왕복 합계는 ¥20,260으로 ¥16,000 패스보다 ¥4,260 비싸고, 왕복 1회만으로는 ¥16,000을 넘지 않습니다. 도쿄 메트로, 도에이 지하철, 시내버스는 이용할 수 없으므로 도쿄 시내에서 보내는 날에는 도움이 되지 않습니다. 패스 가격과 후지카이유 특급 요금은 2026년 12월 6일, 신칸센 요금은 2026년 11월 28일 확인.",
  },
  {
    q: "JR 도쿄 와이드 패스 노선도는 어디까지인가요?",
    a: "도쿄 주변 JR 동일본 노선과 후지큐, 이즈 급행, 도쿄 모노레일, 린카이선, 조신 전철 전 노선입니다. JR 동일본 공식 노선도의 끝 역은 갈라유자와(조에쓰 신칸센), 가루이자와 다음 역인 사쿠다이라(호쿠리쿠 신칸센), 나스시오바라(도호쿠 신칸센), 오마에(아가쓰마선), 고부치자와(주오선), 가와구치코(후지큐), 닛코·도부닛코·기누가와온센, 오쓰코(조반선), 이즈큐시모다입니다. 도카이도 신칸센, 하야부사·고마치, JR 버스, 지하철, 시내버스는 이용할 수 없습니다. 2026년 12월 15일 JR 동일본 패스 페이지, 노선도, 이용 조건에서 확인.",
  },
  {
    q: "JR 도쿄 와이드 패스로 나리타 공항이나 하네다 공항에 갈 수 있나요?",
    a: "네, 둘 다 갈 수 있습니다. 나리타 공항은 N'EX(지정석 추가 요금 없음)로, 하네다 공항은 제휴 노선인 도쿄 모노레일로 갑니다. 나리타행 게이세이 스카이라이너는 사철이라 포함되지 않습니다. 따로 사면 N'EX 왕복은 ¥5,200, 모노레일은 편도 ¥520이므로 공항 이동만으로는 ¥16,000 패스가 이득이 아닙니다. 이용 범위는 2026년 12월 15일 JR 동일본 노선도에서 확인.",
  },
  {
    q: "JR 도쿄 와이드 패스로 가루이자와에 갈 수 있나요?",
    a: "네. 호쿠리쿠 신칸센은 가루이자와 다음 역인 사쿠다이라까지 포함되며, 일반실 지정석도 추가 요금이 없습니다. 도쿄–가루이자와 왕복은 개별 e티켓으로 ¥11,860(평상시)이므로, 가와구치코(¥8,400) 같은 당일치기를 하나 더하면 ¥20,260으로 ¥16,000 패스보다 비쌉니다. 가루이자와에서 구사쓰 온천 등으로 가는 버스는 포함되지 않습니다. 이용 범위는 2026년 12월 15일, 요금은 2026년 11월 28일 확인.",
  },
];

const dayTripTours = [
  withKlookLocale(jrTokyoWidePass, LOCALE, {
    title: "JR 도쿄 와이드 패스(연속 3일)",
    desc: "클룩에서 판매하는 JR 동일본의 간토 지역 패스. 상품 페이지에 후지산, 가루이자와, 이즈, 갈라유자와가 이용 지역으로 나와 있으며, 하네다 공항이나 나리타 공항에서 여권을 제시하고 패스를 수령합니다",
  }),
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "도쿄 출발 가와구치코·야마나카코 온천 버스 1일 투어",
    desc: "9.5~11시간 일정의 그룹 버스 투어로, 아라쿠라야마 센겐 공원과 오이시 공원을 둘러보고 야마나카코 유람선이나 온천을 즐기는 코스",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "도쿄 출발 신칸센 가루이자와 당일치기",
    desc: "가이드 없이 다니는 상품으로, 호쿠리쿠 신칸센 왕복과 함께 프린스 쇼핑 플라자, 구 가루이자와 긴자, 가루이자와 탈리아센, 구모바 연못이 추천 코스로 나와 있습니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "JR 도쿄 와이드 패스" }];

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

export default function KoTokyoWidePassPage({ updated }: { updated: PageUpdated }) {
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
            가와구치코, 닛코, 가루이자와, 갈라유자와 등 도쿄 근교를 달리는 JR 동일본 열차를 3일 연속 이용할 수 있는 패스입니다. JR
            동일본이 정한 가격, 패스로 갈 수 있는 곳, 개별 왕복 요금이 패스 가격을 넘는 일정을 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${R02} 가격·노선도 확인`, "JR 동일본 공식 요금", "몇 번 이용해야 이득인지 계산"].map((t) => (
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
                <p className={styles.verdictStatLabel}>성인</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어린이(6~11세)</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>이용 기간</p>
                <p className={styles.verdictStatValue}>연속 3일</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>신칸센</p>
                <p className={styles.verdictStatValue}>이용 가능(도카이도 신칸센 제외)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 도쿄 와이드 패스</strong>는 성인 <strong>{ADULT}</strong>(6~11세 어린이 {CHILD})로, 신칸센을 포함한
              도쿄 주변 JR 동일본 열차를 <strong>연속 3일</strong> 동안 탈 수 있습니다. 공식 노선도의 이용 범위는 조에쓰 신칸센{" "}
              <strong>갈라유자와</strong>, 호쿠리쿠 신칸센 <strong>사쿠다이라</strong>(가루이자와 다음 역), <strong>닛코</strong>와
              기누가와온센, 후지큐 전철 <strong>가와구치코</strong>, <strong>이즈큐시모다</strong>까지이며 나리타·하네다 공항도
              포함됩니다(JR 동일본, {R02} 확인). 왕복 1회로는 본전을 뽑을 수 없지만(가장 비싼 도쿄–갈라유자와도{" "}
              <strong>¥14,260</strong>), 두 곳이면 충분합니다. 가와구치코(¥8,400)와 가루이자와(¥11,860)를 합치면{" "}
              <strong>¥20,260</strong>으로 패스보다 ¥4,260 비쌉니다.
            </p>
            <p className={styles.verdictText}>
              도카이도 신칸센, 도쿄 메트로, 시내버스는 이용할 수 없고, 외국 여권 소지자에게만 판매하며, 일본에서 해당 여권을
              제시하고 수령합니다. 이 페이지에서는 간토 지역 3일 패스를 다룹니다. 도호쿠, 니가타, 나가노까지 5일이나 10일 동안
              장거리 여행을 한다면{" "}
              <Link href="/ko/guides/transport/jr-east-pass" style={textLink}>
                JR 동일본 패스
              </Link>
              가 연속 5일 ¥35,000, 10일 ¥50,000입니다(JR 동일본, {EAST_PASS_CHECKED} 확인).
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                도쿄 출발 가와구치코 1일 투어 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 JR 도쿄 와이드 패스 보기 →
              </KlookLink>
              <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                도쿄 출발 닛코 1일 투어 →
              </KlookLink>
              <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                {ESIM_LABEL}
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                N&apos;EX 왕복 티켓만 구매 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        {/* Map + fare vs pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>노선과 요금</span>
          <h2 className={styles.sectionTitle}>어떤 당일치기 여행을 하면 JR 도쿄 와이드 패스가 더 저렴한가요?</h2>
          <p className={styles.bodyText}>
            패스 이용 기간인 3일 안에 가와구치코, 가루이자와, 닛코, 에치고유자와 / 갈라유자와 중 두 곳을 다녀오면 됩니다. 가장
            저렴한 조합인 가와구치코(¥8,400)와 가루이자와(¥11,860) 왕복 승차권을 각각 사면 ¥20,260이고, 3일권은 {ADULT}입니다.
            한 곳만 다녀오면 {ADULT}을 넘지 않습니다.
          </p>
          <p className={styles.bodyText}>
            패스 이용 범위는 도쿄에서 서쪽으로 가와구치코, 북쪽으로 닛코, 북서쪽으로 가루이자와와 갈라유자와, 남쪽으로 이즈와 두
            공항까지입니다. 아래 표는 각 운영사의 요금으로 계산한 도쿄 출발 성인 왕복 개별 승차권 가격입니다.
          </p>
          <Table head={["목적지", "도쿄에서 가는 노선", "일반 왕복 요금", `${ADULT} 패스와의 차액`, "자세히"]}>
            {destinationRows.map((row) => (
              <tr key={row.dest}>
                <td className={styles.tdProvider}>{row.dest}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.line}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.rt}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R06_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a>
            (패스 가격, {R06} 확인),{" "}
            <a href={FUJIKYU_EXCURSION} target="_blank" rel="noopener noreferrer">fujikyu-railway.jp/fujikaiyuu/</a>
            (후지카이유 특급, {R06} 확인),{" "}
            <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">eki-net 호쿠리쿠 신칸센 요금표</a> 기준.
            신칸센 요금은 {TODAY}에 확인한 금액으로, JR 동일본의 신칸센 e티켓 가격으로, 평상시 일반실 지정석 기준입니다(특급 요금은 성수기에 ¥200 비싸고
            비수기에 ¥200 저렴). 운임은 2026년 3월 14일 운임 개정 이후의 금액입니다. 출처:{" "}
            <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">eki-net 조에쓰 신칸센 요금표</a>,{" "}
            <a href={FARE_REVISION} target="_blank" rel="noopener noreferrer">JR 동일본 2026년 운임 개정</a>,{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 동일본 패스 페이지와 노선도</a>. 후지카이유 특급과
            N&apos;EX 요금은 {PRICE_CHECKED} 확인. 후지산, 가루이자와, 스키 당일치기 계획은{" "}
            <Link href="/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>
              가와구치코 당일치기
            </Link>
            ,{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={textLink}>
              가루이자와 당일치기(영어)
            </Link>
            ,{" "}
            <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>
              갈라유자와 스키 당일치기
            </Link>{" "}
            가이드를 참고하세요.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>2026년에 달라진 점.</strong> JR 동일본의 2026년 1월 28일 보도자료(JNTO 요약:{" "}
            <a href="https://www.japan.travel/en/ca/news/certain-jr-passes-are-about-to-get-more-convenient/" target="_blank" rel="noopener noreferrer">
              Certain JR Passes Are About to Get More Convenient!
            </a>
            )에 따라 이 패스는 구매일과 관계없이 2026년 3월 14일 이후 이용분부터 ¥15,000에서 {ADULT}으로, N&apos;EX 왕복
            티켓은 ¥5,000에서 ¥5,200으로 올랐습니다. 2026년 4월 1일부터 시작된 여권 리더기 발권기 수령은 전국용 JAPAN RAIL
            PASS에 관한 것이며, JR 도쿄 와이드 패스는 이전부터 이 발권기에서 받을 수 있었습니다. 이 패스의 좌석 예약 방식이
            바뀐다는 내용은 없습니다. {R06} 확인.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 JR 도쿄 와이드 패스 예매하기 →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>함께 이용하면 좋은 서비스</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                패스에는 열차 이용만 포함됩니다. 3일 중 하루를 가와구치코나 닛코에서 보낸다면, 1일 투어를 이용하면 현지 버스
                이동과 관광 일정을 한 번에 예약할 수 있습니다. 도착하자마자 좌석을 예약하려면 모바일 데이터가 필요합니다.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  도쿄 출발 가와구치코 1일 투어 →
                </KlookLink>
                <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  도쿄 출발 닛코 1일 투어 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
            </div>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>패스, 패스로 탈 수 있는 공항 열차, 숙소 예약</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={klookFor(jrTokyoWidePass.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>철도 패스</span>
              <span className={styles.sameDayTitle}>{"JR 도쿄 와이드 패스(연속 3일)"}</span>
              <span className={styles.sameDayWhy}>간토 지역의 JR 동일본과 제휴 노선을 연속 3일 이용할 수 있습니다. 나리타 공항이나 하네다 공항에서 여권을 제시하고 패스를 수령합니다.</span>
              <span className={styles.sameDayCta}>도쿄 와이드 패스 확인 →</span>
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>나리타 공항 ⇄ 도쿄</span>
              <span className={styles.sameDayTitle}>{"나리타 익스프레스(N'EX) 왕복"}</span>
              <span className={styles.sameDayWhy}>패스 사용 시작일이 도착일과 다르다면, 공항 구간은 N&apos;EX 왕복 티켓을 따로 사면 됩니다.</span>
              <span className={styles.sameDayCta}>N&apos;EX 왕복 티켓 확인 →</span>
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>도쿄 출발 1일 투어</span>
              <span className={styles.sameDayTitle}>{"후지산 5합목, 하코네, 아시노코 1일 투어"}</span>
              <span className={styles.sameDayWhy}>후지산만 하루 다녀온다면 3일 패스보다 버스 투어가 나을 수 있으니 사기 전에 비교하세요.</span>
              <span className={styles.sameDayCta}>1일 투어 확인 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.tokyoStation, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>도쿄 숙소</span>
              <span className={styles.sameDayTitle}>{"도쿄역·마루노우치 주변 호텔"}</span>
              <span className={styles.sameDayWhy}>신칸센과 패스로 타는 대부분의 열차가 도쿄역에서 출발하므로, 이곳에 묵으면 패스를 쓰는 날마다 환승을 한 번씩 줄일 수 있습니다.</span>
              <span className={styles.sameDayCta}>클룩에서 호텔 보기 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            아래 링크는 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 가격과 예약 가능 여부는 클룩 기준이므로 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            연속 3일에 성인 {ADULT}, 6~11세 어린이 {CHILD}입니다(JR 동일본, {R02} 확인). 다른 금액이 보이는 이유는 가격 개정 때문입니다. JR 동일본은
            <strong>2026년 3월 14일</strong> 새 JR EAST PASS를 도입하면서 이 패스 가격도 올렸습니다.
          </p>
          <Table head={["항목", "금액", "조건"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R06_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">jreast.co.jp/en/multi/pass/tokyowidepass.html</a> 기준.
            가격은 {R06}에 JR 동일본 패스 페이지에서 다시 확인했고, 이용 기간과 구매 자격은 {CHECKED}에 확인했습니다.
            ¥15,000에서 {ADULT}으로의 변경은 2026년 1월 28일 신규·개정 패스 보도자료에 따른 것입니다. 6세 미만 규정은 클룩 상품
            페이지의 안내입니다. 전국용 패스, 2026년 10월 가격 인상, 몇 번 이용해야 이득인지는{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={textLink}>
              JR 패스 가격 가이드
            </Link>
            를 참고하세요.
          </p>
        </section>

        {/* Coverage */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 범위</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스 이용 범위는 어디까지인가요? (노선도)</h2>
          <p className={styles.bodyText}>
            신칸센을 포함한 간토 지역의 JR 동일본 열차와 후지큐 전철, 이즈 급행, 도쿄 모노레일, 린카이선, 조신 전철 전 노선입니다.
            JR 동일본 공식 노선도에서 이용 범위는 갈라유자와(조에쓰 신칸센), 사쿠다이라(호쿠리쿠 신칸센), 나스시오바라(도호쿠
            신칸센), 가와구치코(후지큐), 이즈큐시모다(이즈 급행)에서 끝나며, 나리타·하네다 공항도 포함됩니다(JR 동일본, {R02} 확인).
          </p>

          <h3 className={styles.sectionTitle} style={h3Style}>
            JR 도쿄 와이드 패스 노선도는 방향별로 어디까지인가요?
          </h3>
          <p className={styles.bodyText}>
            공식 노선도는 이미지이므로 글로 옮겼습니다. 방향별로 이용 범위 안의 마지막 역과 그 안에 있는 당일치기 여행지입니다.
          </p>
          <Table head={["방향", "노선", "노선도상 끝 역", "범위 안의 당일치기"]}>
            {edgeRows.map((row) => (
              <tr key={row.dir}>
                <td className={styles.tdProvider}>{row.dir}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.line}</td>
                <td style={{ fontSize: "0.85rem", fontWeight: 600 }}>{row.edge}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.trips}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R02_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 동일본 JR 도쿄 와이드 패스 페이지와 노선도</a> 기준.
            끝 역은 영어판 노선도에 표시된 역이며, 갈라유자와역은 겨울과 봄에만 운영합니다.
          </p>

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "2 1 260px" }}>
              클룩에서 JR 도쿄 와이드 패스 예매하기 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              N&apos;EX 왕복(나리타) →
            </KlookLink>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              게이세이 스카이라이너(나리타) →
            </KlookLink>
          </div>
          <div className={styles.verdictBox} style={{ marginTop: "1.25rem" }}>
            <div className={styles.verdictHeader}>
              <span className={styles.verdictLabel}>닛코·가루이자와·가와구치코 투어와 숙소</span>
            </div>
            <div className={styles.verdictBody}>
              <p className={styles.verdictText}>
                패스에는 열차만 포함됩니다. 1일 투어를 이용하면 현지 버스 이동까지 해결되고, 연속 3일이므로 가와구치코나 닛코에서
                1박하면 두 여행지를 한 숙소에서 다녀올 수 있습니다.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
                <KlookLink href={NIKKO_HERITAGE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  도쿄 출발 닛코 1일 투어 →
                </KlookLink>
                <KlookLink href={KARUIZAWA_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  신주쿠 출발 가루이자와 1일 투어 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  도쿄 출발 가와구치코 1일 투어 →
                </KlookLink>
                <KlookLink href={KAWAGUCHIKO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  클룩에서 가와구치코 숙소 보기 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                  {ESIM_LABEL}
                </KlookLink>
              </div>
              <Stay22Map address="Tobu-Nikko Station, Nikko, Japan" label="닛코" locale={LOCALE} />
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={h3Style}>
            이용 범위 안에서 포함되는 것은?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            노선도 안의 JR 동일본 보통, 쾌속, 급행, 특급 열차(신칸센 포함) 일반실의 지정석과 자유석, 그리고 후지큐 전철, 이즈 급행,
            도쿄 임해고속철도(린카이선), 도쿄 모노레일, 조신 전철 <strong>전 노선</strong>과 오미야~철도박물관 사이의 뉴 셔틀입니다.
          </p>
          <Table head={["노선·서비스", "이용 가능 여부", "의미"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R02_ISO}.{" "}
            <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">JR 도쿄 와이드 패스 이용 조건</a>과{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">패스 페이지</a> 기준. 이용 조건은 2026년 3월 기준이라고
            명시되어 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 불가</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스로 탈 수 없는 열차는?</h2>
          <p className={styles.bodyText}>
            도카이도 신칸센, 하야부사·고마치, JR 버스, 도쿄 메트로와 도에이 지하철, 시내버스, 오다큐·게이오·게이세이·세이부 같은
            사철입니다. 도부 특급은 JR 노선에서 직통 운행하는 열차만 이용할 수 있습니다(JR 동일본 이용 조건, {R02} 확인).
          </p>
          <Table head={["열차·서비스", "패스로", "자세히"]}>
            {notCoveredRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R02_ISO}.{" "}
            <a href={OFFICIAL_TERMS} target="_blank" rel="noopener noreferrer">jreast.co.jp/multi/en/pass/tokyowidepass_terms.html</a>{" "}
            기준. 패스로 탈 수 없는 시내 교통은{" "}
            <Link href="/ko/guides/transport/tokyo-transportation" style={textLink}>
              도쿄 교통 가이드
            </Link>
            와{" "}
            <Link href="/ko/guides/transport/ic-cards-japan" style={textLink}>
              일본 IC 카드
            </Link>
            를 참고하세요. 오다큐선과 하코네 안의 등산전차·로프웨이·해적선은 이 패스로 탈 수 없으므로, 하코네는{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass" style={textLink}>
              하코네 프리패스
            </Link>
            (신주쿠 출발 2일권 ¥7,100, 오다와라 출발 ¥6,000)로 따로 갑니다.
          </p>
        </section>

        {/* Break-even */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이득 계산</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스는 살 만한가요?</h2>
          <p className={styles.bodyText}>
            3일 안에 당일치기 여행을 2번 한다면 살 만합니다. 가와구치코와 가루이자와 왕복 승차권을 따로 사면 ¥20,260으로
            패스보다 ¥4,260 비쌉니다. 내 일정으로 계산하려면 예정된 모든 이동 구간의 요금을 더해 보세요. 아래 요금은 모두
            운영사가 공표한 것이며, 가루이자와와 갈라유자와 신칸센 왕복은 위의 노선 표에 있습니다. 도쿄~닛코 구간만 공식 편도
            요금을 확인하지 못해 금액을 넣지 않았고, 대신 마지막 행의 JR 동일본 예시에 포함됩니다. 계산은 두 단계입니다. 이동
            구간별 요금을 확인한 뒤 3일 동안의 교통비를 합산합니다.
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            1단계: 패스 없이 구간별 요금은 얼마인가요?
          </h3>
          <Table head={["구간", "일반 요금", "출처", "자세히"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>구매 여부를 판단하기 위한 계산 예시입니다.</strong> 나리타에 도착해 N&apos;EX 왕복 티켓을 ¥5,200에 사고,
            하루는 후지카이유 특급 왕복 ¥8,400으로 가와구치코에 다녀오면 야마노테선을 한 번도 타지 않아도 이동 2번의 요금만으로{" "}
            <strong>{ADULT} 중 ¥13,600</strong>이 됩니다. 다른 공항에서 출국한다면 하네다 모노레일 편도 ¥520을 더하고, 당일치기
            여행을 한 번 더 하면 패스가 더 저렴합니다. 따라서 당일치기가 2회 있는 3일 일정에서는 패스가 낫고, 지하철을 전혀 탈 수 없는
            도쿄 시내 3일 일정에서는 손해입니다.
          </p>
          <h3 className={styles.sectionTitle} style={h3Style}>
            2단계: 3일 동안의 교통비 합계가 {ADULT}을 넘나요?
          </h3>
          <Table head={["3일 동안의 이동", "개별 승차권 구매 시", `${ADULT} 패스와 비교`, "추천"]}>
            {breakEvenRows.map((row) => (
              <tr key={row.combo}>
                <td className={styles.tdProvider}>{row.combo}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.total}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.diff}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.verdict}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {FARE_CHECKED_ISO}.{" "}
            <a href={NEX_TICKETS} target="_blank" rel="noopener noreferrer">JR 동일본 N&apos;EX 티켓</a>,{" "}
            <a href={FUJIKYU} target="_blank" rel="noopener noreferrer">후지큐 전철</a>, 위의 eki-net 신칸센 요금표 기준. 1단계의
            성인 요금은 JR 동일본과 후지큐에서 {PRICE_CHECKED}에 확인했습니다. 가루이자와와 갈라유자와 왕복은 노선 표의 요금으로{" "}
            {FARE_CHECKED} 확인. JR 동일본 예시 중 갈라유자와 부분은{" "}
            <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>
              도쿄에서 갈라유자와 당일치기
            </Link>{" "}
            가이드의 스키 하루와 같으며, 그 가이드에서도 스키장 방문 일정을 기준으로 같은 패스 계산을 했습니다.
          </p>
          <Table head={["여행 일정", "판단", "이유"]}>
            {worthRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            공식 요금표에 없는 내용이라 상품 페이지에서 확인해야 할 것이 두 가지 있습니다. 하나는{" "}
            <strong>취소와 날짜 변경 조건</strong>입니다. 연속 3일을 지정해야 하고 스키 시즌 날짜의 좌석이 가장 먼저 매진되기 때문입니다.
            다른 하나는 바우처에 적힌 <strong>수령 장소</strong>입니다. 하네다 공항과 나리타 공항의 수령 창구는 발매기와 운영 시간이 다르므로,
            늦게 도착하면 도착 당일이 아니라 다음 날 아침에 패스를 수령해야 할 수도 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 도쿄 와이드 패스 확인하기 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              N&apos;EX 왕복 티켓과 비교하기 →
            </KlookLink>
          </div>
        </section>

        {/* Itinerary patterns */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>일정</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스 3일 일정은 어떻게 짜면 좋을까요?</h2>
          <p className={styles.bodyText}>
            도쿄에 묵으면서 3일 연속 하루에 한 번씩 장거리 이동을 하는 일정입니다. 가루이자와, 후지산, 공항 이동 승차권을 따로
            사면 ¥23,400이므로 패스로 ¥7,400을 아낍니다. 닛코 왕복만 공식 편도 요금을 확인하지 못해 금액을 넣지 않았으니, 여행
            날짜에 맞춰 JR 동일본의 요금 검색에서 확인하세요.
          </p>
          <Table head={["일정", "1일째", "2일째", "3일째", "요금이 확인된 구간과 패스 비교"]}>
            {itineraryRows.map((row) => (
              <tr key={row.pattern}>
                <td className={styles.tdProvider}>{row.pattern}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day1}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day2}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.day3}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {FARE_CHECKED_ISO}.{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 동일본 패스 페이지</a>,{" "}
            <a href={EKINET_HOKURIKU} target="_blank" rel="noopener noreferrer">eki-net 호쿠리쿠 신칸센 요금표</a> 기준. N&apos;EX
            편도, 후지카이유 특급 왕복, JR 동일본의 {MODEL_ROUTE} 예시는 모두 {PRICE_CHECKED} 확인, 가루이자와와 갈라유자와
            왕복은 {FARE_CHECKED} 확인. 이 3일 일정을 넣은 7일 일정은{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={textLink}>
              도쿄 7일 일정(영어)
            </Link>
            을 참고하세요. 갈라유자와역은 겨울과 봄에만 운영하고, 후지카이유 특급에는 자유석이 없으므로 전날까지 좌석을
            예매하세요.
          </p>
        </section>

        {/* Plan B */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>플랜 B</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스가 손해인 경우는 언제인가요?</h2>
          <p className={styles.bodyText}>
            3일 연속 이용 기간 안에 장거리 이동이 2회 미만이면 같은 이동을 더 저렴하게 할 수 있습니다. 해당하는 경우와 대안을
            정리했습니다.
          </p>
          <Table head={["여행 일정", "대안", "이유"]}>
            {planBRows.map((row) => (
              <tr key={row.trip}>
                <td className={styles.tdProvider}>{row.trip}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.instead}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {FARE_CHECKED_ISO}(패스 가격), {PRICE_CHECKED_ISO}(N&apos;EX, 후지큐).{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener noreferrer">JR 동일본 패스 페이지</a> 기준. 도부 요금은{" "}
            {TOBU_CHECKED} 확인. 대안을 자세히 보려면 시내 관광용{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={textLink}>
              도쿄 서브웨이 티켓
            </Link>
            , N&apos;EX와 다른 공항 이동 방법은{" "}
            <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={textLink}>
              도쿄 공항 이동 가이드(영어)
            </Link>
            , 다른 지역 패스는{" "}
            <Link href="/guides/transport" hrefLang="en" style={textLink}>
              일본 교통 가이드(영어)
            </Link>
            를 참고하세요.
          </p>
        </section>

        {/* Mt Fuji / Kawaguchiko */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>후지산</span>
          <h2 className={styles.sectionTitle}>도쿄 와이드 패스로 후지산과 가와구치코에 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 많은 사람이 이 패스를 사는 가장 큰 이유이기도 합니다. 후지큐 전철 <strong>전 노선</strong>이 패스에 포함되므로,
            신주쿠에서 후지큐선으로 직통 운행해 가와구치코까지 가는 <strong>후지카이유 특급</strong>을 추가 요금 없이 탈 수
            있습니다.
            후지큐는 이 구간을 편도 <strong>¥4,200</strong>(운임 ¥2,580 + 특급 요금 ¥1,620), 최단{" "}
            <strong>1시간 53분</strong>으로 안내합니다. {PRICE_CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            주의할 점이 두 가지 있습니다. 후지카이유 특급은 <strong>하루 왕복 4회</strong>(계절에 따라 왕복 1회 추가) 운행하고{" "}
            <strong>자유석이 전혀 없습니다</strong>. 지정석 승차권이 없으면 패스가 있어도 탈 수 없으므로, 승강장에 가기 전에
            발매기나 매표소에서 지정석 승차권을 발급받으세요. 또한 <strong>후지산 특급, 후지산 뷰 특급, 후지 등산 열차</strong>의
            지정석은 패스와 별도로 요금을 내야 합니다.
          </p>
          <p className={styles.bodyText}>
            후지큐 하이랜드역은 같은 후지큐선에서 가와구치코역 바로 앞 정거장이므로, 패스로 놀이공원 입구까지 갈 수 있습니다.
            입장료는 무료이며, 놀이기구 이용 요금은 패스에 포함되지 않습니다. 날짜별 1일 프리패스와 놀이기구별 요금은{" "}
            <Link href="/ko/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>
              후지큐 하이랜드 티켓
            </Link>{" "}
            가이드에 있습니다.
          </p>
          <p className={styles.bodyText}>
            패스로 산 위까지 올라갈 수는 없습니다. 가와구치코에서 스바루 라인 5합목까지 가는 버스와 후지산 지역 관광버스는
            패스로 탈 수 없습니다. 열차를 타는 것보다 경치를 보는 것이 목적이라면, 도쿄에서 출발하는 버스 투어가 패스와 버스
            승차권을 따로 사는 것보다 편리한 경우가 많습니다.{" "}
            <Link href="/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              가와구치코 당일치기 가이드
            </Link>
            와{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>
              후지산 당일치기 가이드(영어)
            </Link>
            에서 두 방법을 비교했습니다.
          </p>
          <KlookLink
            href={KAWAGUCHIKO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            클룩에서 가와구치코 1일 투어 비교하기 →
          </KlookLink>
        </section>

        {/* Shinkansen */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>신칸센</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스로 신칸센을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 패스 이용 범위 안의 JR 동일본 신칸센 일반실을 이용할 수 있고 지정석도 추가 요금이 없습니다. 도카이도 신칸센과
            하야부사, 고마치는 제외됩니다. 신칸센을 이용하면 도쿄 기점 3일 여행의 범위가 넓어집니다. 호쿠리쿠 신칸센으로{" "}
            <strong>가루이자와</strong>, 조에쓰 신칸센으로 <strong>갈라유자와</strong>(JR 동일본에 따르면 겨울과 봄에만 운영하는
            역)까지 가고, 도호쿠 신칸센으로 공식 노선도에 표시된 이용 범위의 북쪽 끝까지 갈 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            이 패스로 절대 탈 수 없는 노선은 <strong>도카이도 신칸센</strong>입니다. JR 동일본이 운영하지 않기 때문입니다. 교토,
            오사카, 나고야가 일정에 있다면 어떤 패스를 갖고 있든 그 구간은 별도 승차권이 필요합니다. 요금은{" "}
            <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>
              도쿄에서 교토 가는 법
            </Link>
            과{" "}
            <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>
              도쿄 나고야 신칸센
            </Link>
            , 승차권 종류는{" "}
            <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>
              신칸센 가이드(영어)
            </Link>
            를 참고하세요. <strong>그린카와 그란 클래스</strong> 이용 요금도 패스에 포함되지 않으며, 패스로 탈 수 있는 열차라도 별도
            요금이 필요합니다.
          </p>
          <p className={styles.bodyText}>
            가루이자와 여행에서는 패스와 1일 투어의 이용 방식이 다릅니다. 패스에는 열차 이용만 포함되므로 일정은 직접 짜야
            하며, 투어는 일정과 교통편을 한 번에 예약할 수 있습니다.{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              가루이자와 당일치기 가이드(영어)
            </Link>
            에서 두 방법을 모두 다뤘고,{" "}
            <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>
              닛코 당일치기 가이드(영어)
            </Link>
            에서는 JR 동일본 예시에 들어간 닛코 노선을 같은 방식으로 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              신칸센 가루이자와 당일치기 →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄 출발 닛코 1일 투어 →
            </KlookLink>
          </div>
        </section>

        {/* Ski */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>스키</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스로 도쿄에서 스키 여행을 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 패스로 이틀 동안 스키를 타러 가면 갈라유자와(왕복 ¥14,260)와 가루이자와(왕복 ¥11,860)의 신칸센 요금이 합계
            ¥26,120으로, {ADULT} 패스보다 ¥10,120 비쌉니다. 스키 하루만으로는 패스 가격을 넘지 않고, 리프트권은 항상
            별도입니다.
          </p>
          <Table head={["3일 동안의 겨울 일정", "열차 개별 승차권", `${ADULT} 패스와 비교`, "리프트권(성인, 1일, 현장)"]}>
            {skiRows.map((row) => (
              <tr key={row.plan}>
                <td className={styles.tdProvider}>{row.plan}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.train}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.vs}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.lift}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {TODAY_ISO}.{" "}
            <a href={EKINET_JOETSU} target="_blank" rel="noopener noreferrer">eki-net 조에쓰 신칸센 요금표</a>,{" "}
            <a href={PRINCE_LIFT} target="_blank" rel="noopener noreferrer">가루이자와 프린스 호텔 스키장 리프트 요금</a> 기준.
            가루이자와 프린스는 가루이자와역 바로 옆에 있습니다. 시즌별 가격은{" "}
            <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={textLink}>
              가루이자와 프린스 리프트권 가이드(영어)
            </Link>
            , 갈라유자와의 2026-27 시즌 가격은{" "}
            <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={textLink}>
              도쿄에서 갈라유자와 당일치기
            </Link>{" "}
            가이드에 있습니다.
          </p>
          <p className={styles.bodyText}>
            갈라유자와의 경우, 도쿄에서 가는 조에쓰 신칸센은 패스로 탈 수 있고 평상시 신칸센 e티켓 기준 왕복 요금은{" "}
            <strong>¥14,260</strong>입니다({FARE_CHECKED} 확인). 이 왕복 요금만으로는 {ADULT} 패스보다 ¥1,740 저렴하므로, 패스
            이용 기간인 3일 안에
            가와구치코, 가루이자와, 닛코 중 한 곳을 더 다녀올 때만 패스가 더 저렴합니다. 갈라유자와역은 겨울과 봄에만 운영하며,
            리프트권, 장비 대여, 강습은 별도입니다. 갈라유자와의 2026-27 가격을 포함한 스키장 하루 일정은{" "}
            <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              갈라유자와 스키 당일치기 가이드
            </Link>
            에 있습니다. 스키 시즌에는 패스를 수령하자마자 신칸센 지정석 승차권을 발급받으세요.
          </p>
          <KlookLink
            href={GALA_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            클룩에서 갈라유자와 스키 당일치기 비교하기 →
          </KlookLink>{" "}
          <KlookLink
            href={PRINCE_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            클룩에서 가루이자와 프린스 리프트권 보기 →
          </KlookLink>
        </section>

        {/* Pass comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스와 JR 패스, 무엇을 사야 할까요?</h2>
          <p className={styles.bodyText}>
            도쿄 주변만 다닌다면 3일 {ADULT}의 JR 도쿄 와이드 패스입니다. 7일권 JAPAN RAIL PASS는 온라인 ¥50,000으로, 도카이도
            신칸센이 JR 동일본 패스에 포함되지 않기 때문에 교토나 오사카가 일정에 있을 때만 이득입니다. 센다이, 아오모리, 니가타,
            나가노를 5일이나 10일 동안 다닌다면 그 중간인 JR EAST PASS(¥35,000 / ¥50,000)가 맞습니다.
          </p>
          <Table head={["패스", "가격(성인)", "이용 기간", "이용 범위", "추천 대상"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.valid}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {FARE_CHECKED_ISO}(도쿄 와이드 패스).{" "}
            <a href={JR_EAST_PASSES} target="_blank" rel="noopener noreferrer">JR 동일본 패스</a>,{" "}
            <a href={JRP} target="_blank" rel="noopener noreferrer">japanrailpass.net</a> 기준. JR 동일본 패스의 가격은 {CHECKED}에
            JR 동일본 패스 페이지와 2026년 1월 28일 보도자료에서 확인했고, JAPAN RAIL PASS 가격은 같은 날 japanrailpass.net에서
            확인했습니다. 7일 일반실 패스는 온라인 ¥50,000, 해외 판매점 ¥53,000입니다(14일 ¥80,000 / ¥84,000, 21일 ¥100,000 /
            ¥105,000). 가장 헷갈리는 것은 표의 세 번째 항목입니다. <strong>JR EAST PASS(나가노, 니가타 지역)</strong>와 도호쿠 지역
            패스는 모두 2026년 3월 13일에 판매가 끝났으므로, 이번 겨울 여행에 이 패스를 추천하는 가이드는 이미 판매가 끝난
            패스를 소개하고 있습니다. 전국용 패스가 이득인지 계산하려면{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={textLink}>
              JR 패스 가이드
            </Link>
            , 가루이자와를 지나 호쿠리쿠 지역까지 가는 노선은{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={textLink}>
              도쿄에서 가나자와 가는 법(영어)
            </Link>
            을 참고하세요.
          </p>
        </section>

        {/* Buying */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>구매</span>
          <h2 className={styles.sectionTitle}>JR 도쿄 와이드 패스는 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            JR 동일본의 JR-EAST Train Reservation 사이트에서 사거나 클룩에서 바우처를 산 뒤, 일본에서 외국 여권 원본을
            제시하고 패스를 수령합니다. 검색 결과만으로는 구매할 바우처의 수령 장소와 날짜 변경 조건을 알 수 없으니, 이용 날짜
            3일을 지정하기 전에 상품 페이지에서 두 가지를 모두 확인하세요.
          </p>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            결제 전에 상품 페이지에서 확인해야 할 구매 자격 조건이 하나 있습니다. 두 판매처의 표현이 다르기 때문입니다.{" "}
            <strong>JR 동일본</strong>은 외국 여권만 요구하고 ‘단기 체류’ 입국 조건은 두지 않습니다.{" "}
            <strong>클룩 상품 페이지</strong>에는 일본 여권 소지자와 일본 영주권자는 대상이 아니라고 나와 있습니다. 외국 여권을
            가지고 일본에 거주한다면 이 조건 차이에 따라 판매처에서 살지 JR 동일본에서 직접 살지 정하게 됩니다. 패스 발급
            창구에서는 각 판매처의 규정을 적용합니다. {CHECKED} 확인.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 도쿄 와이드 패스 보기 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            eSIM을 함께 안내하는 데에는 실용적인 이유가 있습니다. 도착하자마자 좌석을 예약하고 JR-EAST Train Reservation
            사이트에 접속하고 바우처를 제시하려면 스마트폰이 인터넷에 연결되어 있어야 합니다.{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={textLink}>
              일본 eSIM 추천 가이드
            </Link>
            에서 확인한 가격으로 다른 선택지를 비교했습니다.
          </p>
        </section>

        {/* Same-trip bookings */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>함께 예약</span>
          <h2 className={styles.sectionTitle}>함께 이용하기 좋은 상품은 무엇인가요?</h2>
          <p className={styles.bodyText}>
            패스에는 열차 이용만 포함됩니다. 목적지에서의 일정은 따로 예약해야 하며, 패스 3일에 공항 이동이 들어가지 않는다면
            공항 이동도 따로 예약해야 합니다. 가와구치코나 닛코에 가는 날에는 패스와 현지 버스를 따로 이용하는 것보다 투어가
            편리할 때도 있습니다. 가격은 계절에 따라 달라지니 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KAWAGUCHIKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄 출발 가와구치코 1일 투어 →
            </KlookLink>
            <KlookLink href={NIKKO_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄 출발 닛코 1일 투어 →
            </KlookLink>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              갈라유자와 스키 당일치기 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              나리타 익스프레스(N&apos;EX) 왕복 티켓 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="도착하자마자 좌석을 예약하거나 패스 바우처를 확인하려면 모바일 데이터가 필요합니다." />

        {/* Seat reservations */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>좌석 예매</span>
          <h2 className={styles.sectionTitle}>도쿄 와이드 패스로 좌석을 예매할 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 일반실 지정석이 추가 요금 없이 포함됩니다. 다만 절차를 지켜야 합니다. JR 동일본은{" "}
            <strong>열차에 타기 전에 지정석 승차권을 발급</strong>받도록 정하고 있으며, 지정석 발매기, JR 매표소(미도리노마도구치),
            여행 서비스 센터에서 발권할 수 있습니다. 열차 안에서 승무원을 통해 지정석 승차권을 받을 수는 없습니다.
          </p>
          <p className={styles.bodyText}>
            특히 중요한 열차는 자유석이 없는 <strong>후지카이유 특급</strong>과, 스키 장비를 든 당일치기 여행자로 갈라유자와행
            열차가 붐비는 <strong>스키 시즌의 조에쓰 신칸센</strong>입니다. 도부닛코까지 가는 직통 특급인{" "}
            <strong>닛코, 기누가와, 스페이시아 기누가와</strong>도 이 패스로 지정석을 이용할 수 있으며, JR 동일본은 JR 노선에서
            직통 운행하는 열차만 해당한다고 명시합니다. 도부 철도 역에서 출발하는 특급은 패스로 전혀 탈 수 없습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            유자와에서 스키를 탄다면{" "}
            <Link href="/guides/attractions/ishiuchi-maruyama-lift-ticket" hrefLang="en" style={linkStyle}>
              이시우치 마루야마(영어)
            </Link>
            (현장 1일 ¥8,500),{" "}
            <Link href="/guides/attractions/kandatsu-lift-ticket" hrefLang="en" style={linkStyle}>
              간다쓰(영어)
            </Link>
            (평일 ¥5,800),{" "}
            <Link href="/guides/attractions/maiko-lift-ticket" hrefLang="en" style={linkStyle}>
              마이코(영어)
            </Link>
            (¥7,300)를 참고하세요. 모두 2026-27 시즌 성인 요금입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="JR 도쿄 와이드 패스에 대해 자주 묻는 질문" />

        <KlookTourPicks
          heading="이 패스로 다녀오는 당일치기 여행"
          intro="패스에는 열차 이용이 포함되고, 아래 상품에는 목적지에서의 일정이 포함됩니다. 버스 투어가 철도 패스보다 확실히 나은 경우도 있습니다. 여행 날짜의 최신 가격은 상품 페이지에서 확인하세요."
          tours={dayTripTours}
        />

        <Related
          items={[
            { href: "/ko/guides/transport/jr-east-pass", title: "JR 동일본 패스 2026: 5일 ¥35,000, 도호쿠·나가노·니가타 이용 범위" },
            { href: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "도쿄→갈라유자와 2026-27: 신칸센 시간·요금·개장일" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 가격, 살 만할까, 구매 방법" },
            { href: "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "가와구치코 당일치기 2026: 가는 법, 버스, 기차, 투어" },
            { href: "/guides/attractions/nikko-day-trip", title: "도쿄 출발 닛코 당일치기(2026): 가는 법, 비용, 투어 여부(영어)" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "도쿄 출발 가루이자와 당일치기(2026): 신칸센 시간과 투어 비교(영어)" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통 총정리 2026: 도쿄 지하철 패스·스이카, 하루 교통비" },
            { href: "/guides/transport/tokyo-airport-transfer", title: "도쿄 공항 이동 가이드(2026): 나리타, 하네다에서 시내로(영어)" },
            { href: "/ko/guides/attractions/hakone-free-pass", title: "하코네 프리패스(하코네패스) 2026: 가격·구매·예약" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/guides/transport", title: "일본 교통 가이드 더 보기(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>3일 동안 간토 지역 곳곳을 여행하세요</h2>
            <p className={styles.ctaBannerDesc}>
              {ADULT}으로 연속 3일 동안 JR 동일본 열차, 가와구치코행 후지카이유 특급, 가루이자와행 신칸센을 이용할 수 있습니다.
              당일치기 여행이 한 번뿐이라면 그 구간 승차권만 사세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR 도쿄 와이드 패스 보기 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                N&apos;EX 왕복 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
