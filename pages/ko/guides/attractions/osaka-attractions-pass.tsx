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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import Stay22Map from "../../../../components/Stay22Map";
import {
  osakaStayAreas,
  kyotoNaraArashiyamaTour,
  kyotoHighlightBusTour,
  osakaAmazingPassUrl,
  osakaAmazingPassTripPrep,
  dotonboriDaytimeFoodTour,
  hotelKintetsuUniversalCityKlook,
  parkFrontHotelUsjKlook,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-attractions-pass) section by section as of
// 2026-11-29 (task-jtk-20261129-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places and order. Every figure, date and source is the English page's (osaka-amazing-pass.com
// info / howto_about_1day / faq / service_free / modelcourse, Osaka Metro); nothing is added.
// Title term: 오사카 주유패스 — the name Korean guides and search results use for the
// OSAKA AMAZING PASS (never "오사카 어메이징 패스"); facility names follow the existing ko pages
// (osaka-castle-tickets, umeda-sky-building-tickets, dotonbori-river-cruise, osaka-aquarium-kaiyukan-tickets).
// Klook ad id: spare list empty on 29 Nov 2026, publishes on the ?aid=119070 fallback.
// 6 Dec 2026 (R04): mirrors the English re-read — Santa Maria day cruise now ¥2,000 (2-day route
// ¥13,840), free-attractions table with time at each stop moved up, Kita / Minami one-day models
// (¥8,020 / ¥6,620), and online-only purchase (official FAQ: not sold at ticket offices).
// 13 Dec 2026 (R03): mirrors the English re-read — top-five ¥10,000 conclusion row, LEGOLAND
// Discovery Center / Dive & Walk / Kinutani museum rows, before-you-buy rules table under the
// "1-day pass expires" H2, break-even H2, 2-day = calendar day (not 48 h), ride-only table removed,
// FAQ reset to the English five.
// 24 Dec 2026 (ko R03, ko only — the English page is not touched): ranked for "오사카 주유패스 혜택".
// Title = H1 = og = JSON-LD = breadcrumb (2nd and last title change). New "혜택은 무엇인가요?" H2 near
// the top: benefits table (transit, 41 free, about 50 special offers, 1-day vs 2-day, e-ticket),
// benefits-in-yen table, digital-only / where-to-buy table, then the pass CTA and the Namba / Umeda
// stay block (Stay22 maps + Klook hotels). info / service_free / service_privilege / howto_whats /
// howto_guide / faq re-read 24 Dec 2026 (prices and fees unchanged). FAQ re-set on the query.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/osaka-attractions-pass";
const TITLE = "오사카 주유패스 혜택 2026: 가격·무료 시설·본전 계산";
const H1 = TITLE;
const DESC =
  "오사카 주유패스 혜택: 1일권 ¥3,500·2일권 ¥5,000, 전철·버스 무제한, 41곳 무료, 약 50곳 할인. 2곳이면 본전.";

const PASS_1_DAY = PRICES.osakaAmazingPass.adult;
const PASS_2_DAY = "¥5,000";
const CHECKED_ISO = "2026-12-13";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
/** info / service_free / service_privilege / howto_whats / howto_guide / faq re-read on this date. */
const BENEFITS_CHECKED_ISO = "2026-12-24";
const BENEFITS_CHECKED = dateLabel(BENEFITS_CHECKED_ISO, LOCALE);
const METRO_CHECKED = dateLabel("2026-11-19", LOCALE);
const FARE_CHECKED = dateLabel("2026-11-04", LOCALE);
const VENUES_CHECKED = dateLabel("2026-11-09", LOCALE);
const HEP_CHECKED = dateLabel("2026-11-19", LOCALE);

const OSAKA_AMAZING_PASS_URL = klookFor(osakaAmazingPassUrl, LOCALE);
const KAIYUKAN_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1304901&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F598-osaka-aquarium-kaiyukan-japan%2F",
  LOCALE,
);

const UMEDA_HOTELS_URL = klookFor(osakaStayAreas[0].url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

/**
 * What the pass gives, in one table (24 Dec 2026): howto_whats.html ("unlimited rides", "about 40
 * sightseeing spots", "approximately 50 attractions and stores on special offers"), service_free.html
 * (41 numbered entries), service_privilege.html (offers quoted below), info.html and howto_guide.html.
 */
const benefitRows = [
  { item: "결론", what: "1일권 ¥3,500 / 2일권 ¥5,000으로 ① 오사카 시내 전철·버스 무제한 ② 41곳 무료 입장(각 1회) ③ 약 50곳 할인·특전", note: "¥2,000 시설 2곳 + 지하철이면 본전. USJ·가이유칸·JR은 제외" },
  { item: "① 전철·버스 무제한", what: "오사카 메트로, 뉴트램, 시내버스(일부 노선 제외), 주로 오사카 시내 구간의 한큐·한신·게이한·긴테쓰·난카이", note: "첫차부터 막차까지. JR, 지정석 특급, 공항 리무진 버스는 제외" },
  { item: "② 무료 입장 41곳", what: "우메다 스카이빌딩 공중정원(15:00까지), 오사카성 천수각, 쓰텐카쿠, 톤보리 리버크루즈, 덴포잔 대관람차, HEP FIVE 대관람차 등", note: "유효 기간 중 각 시설 1회. 휴관·계절 운항 시설 있음" },
  { item: "③ 할인·특전 약 50곳", what: "우메다 스카이빌딩 15:00 이후 10% 할인, 나카노시마 리버크루즈 ¥500 할인, 우메키타 온천 기본 요금 30% 할인, 닌자 트릭 하우스 ¥1,000 → ¥500, 음식점 10% 할인 등", note: "패스 화면의 \"Special offers\" 탭에서 시설 번호를 입력해 직원에게 제시(5분간 유효)" },
  { item: "1일권과 2일권의 차이", what: "1일권: 오전 3:00~다음 날 오전 2:59 / 2일권: 처음 쓴 날과 다음 날(달력 기준)", note: "2일권도 각 시설은 2일 동안 1회만 무료" },
  { item: "형태", what: "스마트폰 QR 코드 전자 티켓 전용(실물 패스 없음)", note: "스크린샷·인쇄물 사용 불가. 어린이용 패스 없음(성인과 같은 가격)" },
];

/**
 * The benefits in yen: five free stops that fit one day (time limits from service_free.html), at
 * the regular adult fees on service_free.html (24 Dec 2026), plus a weekday Enjoy Eco Card.
 */
const benefitValueRows = [
  { item: "결론: 패스 ¥3,500로 정가 ¥8,520어치", fee: "¥8,520", note: "패스가 ¥5,020 저렴(주말 지하철 ¥620이면 ¥4,820)" },
  { item: "우메다 스카이빌딩 공중정원 전망대", fee: "¥2,000", note: "15:00까지 무료" },
  { item: "톤보리 리버크루즈(도톤보리)", fee: "¥2,000", note: "11:00~21:00, 시간 지정 승선권으로 교환" },
  { item: "쓰텐카쿠 전망대", fee: "¥1,500", note: "9:00~21:45, 시설에서 입장 시간대 예약" },
  { item: "오사카성 천수각", fee: "¥1,200", note: "입장 마감 17:30" },
  { item: "HEP FIVE 대관람차", fee: "¥1,000", note: "마지막 탑승 22:45" },
  { item: "입장료 소계", fee: "¥7,700", note: "5곳 모두 패스로 무료" },
  { item: "+ 지하철 1일권(엔조이 에코 카드, 평일)", fee: "¥820", note: "패스에 포함되는 교통의 가치" },
];

/** Digital only and where to buy it: info.html, faq.html and howto_guide.html (24 Dec 2026). */
const buyFormatRows = [
  { item: "요약", rule: "2026년판은 디지털권(전자 티켓)만 있고 종이 패스는 없습니다. 온라인에서만 팔며 매표소·역 창구에서는 살 수 없습니다" },
  { item: "디지털권 쓰는 법", rule: "SURUTTO QRtto에서 \"Start Using\"을 누른 뒤 실시간 QR 코드를 개찰구·버스 하차 시·시설 입장 시 제시. 인터넷 연결과 카메라가 있는 스마트폰·태블릿 필요" },
  { item: "종이·스크린샷", rule: "실물 티켓은 발행하지 않으며, 스크린샷과 인쇄물로는 이용할 수 없음" },
  { item: "구매처", rule: "공식 SURUTTO QRtto 스토어 또는 클룩(모두 온라인). 공식 스토어 밖(경매·재판매)에서 산 패스의 문제는 운영사가 책임지지 않음" },
  { item: "결제", rule: "신용카드만 가능(현금·직불카드 불가). 1회 최대 4장, 단체 할인 없음" },
  { item: "스마트폰이 없는 동행자", rule: "한 사람이 최대 4장을 사서 나눠 줄 수 있으며, 버스와 시설은 QR 코드 하나로 일행이 함께 입장 가능" },
];

const priceRows = [
  { version: "결론", price: "¥3,500 / ¥5,000", valid: "1일권 / 연속 2일권", note: "성인·어린이 같은 가격. 2026년 3월 25일~2027년 3월 31일 판매, 2025년판과 같은 가격" },
  { version: "오사카 주유패스 1일권(OSAKA AMAZING PASS 1day)", price: "¥3,500", valid: "1일, 오전 3:00부터 다음 날 오전 2:59까지", note: "판매 기간 2026년 3월 25일~2027년 3월 31일" },
  { version: "오사카 주유패스 2일권(OSAKA AMAZING PASS 2day)", price: "¥5,000", valid: "연속 2일", note: "판매 기간 2026년 3월 25일~2027년 3월 31일" },
  { version: "이타미 공항(ITM) 주유패스, 1일권 / 2일권", price: "¥3,800 / ¥5,400", valid: "위와 같음", note: "오사카 공항에서 출발하는 오사카 모노레일과 기타오사카 급행 이용 포함. 간사이 공항에서는 사용할 수 없음" },
  { version: "간사이 공항(KIX) 주유패스, 28시간권", price: "¥5,300", valid: "최초 이용 시점부터 28시간", note: "2026년 10월 1일부터 판매. 난카이 전철 간사이 공항 → 난바 방향 1회 승차 포함" },
];

/**
 * Regular adult fees as printed on the pass's own attraction list, re-read 6 Dec 2026. "stay" is the
 * time the stop gets on the official suggested routes (modelcourse.html); "—" = not on them.
 */
const facilityRows = [
  { attraction: "상시 이용 가능한 상위 5곳: 정가 합계 ¥10,000", fee: "5 × ¥2,000 = ¥10,000", stay: "각 30분~1시간", pass: "✓ ¥3,500 패스로 모두 무료", note: "우메다 스카이빌딩(15:00 전), 톤보리 리버크루즈, 아쿠아라이너, 원더 크루즈, 산타마리아호. 전체 41곳(¥250~¥3,300), 각 1회. USJ와 가이유칸은 목록에 없음" },
  { attraction: "레고랜드 디스커버리 센터 오사카", fee: "¥3,300", stay: "—", pass: "✓ 지정일에만 무료", note: "베이 지역. 시설 사이트에서 예약 필요. 그 밖의 날에는 패스로 ¥500 할인. 성인은 어린이 동반 필수" },
  { attraction: "다이브 & 워크(쓰텐카쿠)", fee: "¥3,000", stay: "—", pass: "✓ 무료", note: "미나미(신세카이). 하네스를 착용하고 걷는 체험. 키 130cm 이상, 9~65세" },
  { attraction: "우메다 스카이빌딩 공중정원 전망대", fee: "¥2,000", stay: "1시간", pass: "✓ 15:00까지 무료", note: "키타. 15:00부터는 무료 입장 대신 10% 할인 적용" },
  { attraction: "톤보리 리버크루즈(도톤보리)", fee: "¥2,000", stay: "30분", pass: "✓ 무료", note: "미나미. 11:00~21:00, 30분 간격. 시간 지정 승선권 발급 필요" },
  { attraction: "오사카 수상버스 아쿠아라이너", fee: "¥2,000", stay: "55분", pass: "✓ 무료", note: "요도야바시 → 오사카성 선착장, 매시간 운항. 3월 25일~4월 10일 제외" },
  { attraction: "원더 크루즈(도톤보리)", fee: "¥2,000", stay: "30분", pass: "✓ 무료", note: "미나미. 16:10~21:30. 온라인 예약 우선" },
  { attraction: "산타마리아호 주간 크루즈", fee: "¥2,000", stay: "50분", pass: "✓ 무료", note: "베이 지역. 11:00~16:00 매시 출항. 1월 12일~2월 5일 운항 없음" },
  { attraction: "오사카성 고자부네 유람선(해자 유람선)", fee: "¥1,800", stay: "—", pass: "✓ 무료", note: "10:00~16:30. 매표소에서 승선권 발급" },
  { attraction: "캡틴 라인(가이유칸 방면 ↔ USJ 방면)", fee: "왕복 ¥1,700", stay: "—", pass: "✓ 무료", note: "9:30~20:00. 승선 전 승선권 발급" },
  { attraction: "쓰텐카쿠 전망대", fee: "¥1,500", stay: "1시간 20분", pass: "✓ 무료", note: "미나미(신세카이). 9:00~21:45. 입장 시간대 예약 필요" },
  { attraction: "기누타니 고지 천공 미술관(우메다 스카이빌딩)", fee: "¥1,300", stay: "—", pass: "✓ 무료", note: "키타. 화요일 휴관" },
  { attraction: "오사카성 천수각", fee: "¥1,200", stay: "1시간 15분~1시간 20분", pass: "✓ 무료", note: "도요토미 이시가키관 포함. 입장 마감 17:30" },
  { attraction: "사키시마 코스모타워 전망대", fee: "¥1,200", stay: "1시간 30분", pass: "✓ 무료", note: "베이 지역. 11:00~22:00. 월요일 휴무" },
  { attraction: "HEP FIVE 대관람차", fee: "¥1,000", stay: "—", pass: "✓ 무료", note: "키타. 11:00~23:00, 마지막 탑승 22:45" },
  { attraction: "덴포잔 대관람차", fee: "¥1,000", stay: "20분", pass: "✓ 무료", note: "베이 지역. 바로 옆의 가이유칸은 패스 대상이 아님" },
  { attraction: "카이요도 피규어 뮤지엄(미라이자 오사카성)", fee: "¥1,000", stay: "50분", pass: "✓ 무료", note: "9:30~17:30, 오사카성 공원 안" },
  { attraction: "시텐노지", fee: "¥800", stay: "—", pass: "✓ 무료", note: "미나미(덴노지). 중심 가람 ¥500 + 정원 ¥300. 10~3월 8:30~16:00" },
  { attraction: "덴노지 동물원", fee: "¥800", stay: "—", pass: "✓ 무료", note: "미나미(덴노지). 9:30~17:00. 월요일 휴원" },
  { attraction: "가미가타 우키요에관", fee: "¥700", stay: "1시간", pass: "✓ 무료", note: "미나미(난바). 11:00~18:00. 월요일 휴관" },
  { attraction: "오사카 역사박물관", fee: "¥600", stay: "1시간 25분", pass: "✓ 무료", note: "상설 전시만 관람 가능. 화요일 휴관" },
  { attraction: "오사카성 니시노마루 정원", fee: "¥300", stay: "—", pass: "✓ 무료", note: "11~2월 9:00~16:30, 3~10월 9:00~17:00. 월요일 휴무" },
  { attraction: "오사카 시립 자연사박물관 + 나가이 식물원", fee: "¥300", stay: "1시간", pass: "✓ 무료", note: "입장료를 1회만 내면 두 곳 모두 관람 가능. 11~2월 9:30~16:30. 월요일 휴관" },
  { attraction: "유니버설 스튜디오 재팬", fee: "—", stay: "—", pass: "✗ 포함 안 됨", note: "별도로 판매하는 스튜디오 패스가 필요" },
  { attraction: "오사카 가이유칸", fee: "—", stay: "—", pass: "✗ 포함 안 됨", note: "별도 입장권 필요, 날짜별 가격 상이" },
];

/**
 * Two one-day models, Kita (Umeda and Osaka Castle) and Minami (Tennoji, Shinsekai and Namba):
 * regular adult fees plus a weekday Enjoy Eco Card (¥820), against the ¥3,500 pass.
 */
const modelRows = [
  { route: "결론", stops: "두 코스 모두 패스가 이득이며, 키타 코스가 미나미 코스보다 ¥1,400 더 이득", stay: "—", admissions: "¥7,200 vs ¥5,800", total: "¥8,020 vs ¥6,620", vs: "패스가 ¥4,520 / ¥3,120 저렴" },
  { route: "키타: 우메다와 오사카성", stops: "15:00 전 우메다 스카이빌딩 ¥2,000 → 요도야바시에서 아쿠아라이너 ¥2,000 → 오사카성 천수각 ¥1,200 → 카이요도 피규어 뮤지엄 ¥1,000 → 해 진 뒤 HEP FIVE 대관람차 ¥1,000", stay: "1시간 + 55분 + 1시간 20분 + 50분 + 관람차", admissions: "¥7,200", total: "¥8,020", vs: "패스가 ¥4,520 저렴" },
  { route: "미나미: 덴노지, 신세카이, 난바", stops: "시텐노지 ¥800 → 덴노지 동물원 ¥800 → 쓰텐카쿠 ¥1,500 → 가미가타 우키요에관 ¥700 → 톤보리 리버크루즈 ¥2,000", stay: "사찰 + 동물원 + 1시간 20분 + 1시간 + 30분", admissions: "¥5,800", total: "¥6,620", vs: "패스가 ¥3,120 저렴" },
  { route: "차액", stops: "키타 − 미나미", stay: "—", admissions: "¥1,400", total: "¥1,400", vs: "키타 코스가 ¥1,400 더 절약" },
];

/** What a day costs without the pass: admissions plus a weekday Enjoy Eco Card (¥820). */
const breakEvenRows = [
  { day: "기준", sums: "입장료 ¥2,680 초과", admissions: "¥2,680+", without: "¥3,500+", verdict: "지하철을 타는 날이면 패스가 더 저렴" },
  { day: "오사카성, 우메다 스카이빌딩(15:00 전), 톤보리 크루즈", sums: "¥1,200 + ¥2,000 + ¥2,000", admissions: "¥5,200", without: "¥6,020", verdict: "패스가 ¥2,520 저렴" },
  { day: "우메다 스카이빌딩(15:00 전), 쓰텐카쿠, 오사카성", sums: "¥2,000 + ¥1,500 + ¥1,200", admissions: "¥4,700", without: "¥5,520", verdict: "패스가 ¥2,020 저렴" },
  { day: "오사카성, 우메다 스카이빌딩, HEP FIVE 대관람차", sums: "¥1,200 + ¥2,000 + ¥1,000", admissions: "¥4,200", without: "¥5,020", verdict: "패스가 ¥1,520 저렴" },
  { day: "천수각, 고자부네, 니시노마루 정원", sums: "¥1,200 + ¥1,800 + ¥300", admissions: "¥3,300", without: "¥4,120", verdict: "패스가 ¥620 저렴" },
  { day: "쓰텐카쿠, 시텐노지, 덴노지 동물원", sums: "¥1,500 + ¥800 + ¥800", admissions: "¥3,100", without: "¥3,920", verdict: "패스가 ¥420 저렴" },
  { day: "천수각만 보고 쇼핑", sums: "¥1,200", admissions: "¥1,200", without: "¥2,020", verdict: "패스 구매 비추천: 패스가 ¥1,480 더 비쌈" },
];

/** 1-day vs 2-day, with the verdict as the first row. */
const passVsRows = [
  { item: "결론", one: "입장료 합계가 ¥2,680을 넘는 관광일 하루에 구매", two: "이틀 모두 유료 시설을 방문할 때만 구매. 둘째 날 입장료가 ¥680을 넘으면 1일권 + ¥820 엔조이 에코 카드보다 저렴" },
  { item: "가격", one: "¥3,500", two: "¥5,000(1일당 ¥2,500)" },
  { item: "교통", one: "오사카 메트로, 시내버스(일부 노선 제외), 뉴트램, 주로 오사카 시내 구간의 한큐, 한신, 게이한, 긴테쓰, 난카이", two: "같은 노선을 연속 2일" },
  { item: "관광 시설", one: "약 40곳 무료, 각 1회", two: "약 40곳 무료, 2일 동안 각 1회" },
  { item: "이용 기간", one: "1일, 오전 3:00부터 다음 날 오전 2:59까지", two: "처음 사용한 날과 다음 날(달력 기준, 48시간이 아님)" },
  { item: "이용 개시 기한", one: "구매 후 3개월 이내이면서 2027년 3월 31일까지", two: "구매 후 3개월 이내이면서 2027년 3월 31일까지" },
];

/**
 * A timed 1-day route: the official "Ultimate Osaka Route" (osaka-amazing-pass.com/en/modelcourse.html).
 * Clock times and time at each stop are the site's; fees are the regular adult fees on service_free.html.
 */
const planRows = [
  { time: "하루 합계", stop: "시설 4곳 무료 이용 + 지하철", stay: "9:30~20:00", fee: "¥6,700 + ¥820 엔조이 에코 카드", total: "¥7,520", note: "¥3,500 패스와 비교하면 ¥4,020 절약" },
  { time: "9:30~10:30", stop: "우메다 스카이빌딩 공중정원 전망대", stay: "1시간", fee: "¥2,000", total: "¥2,000", note: "우메다역(M16)에서 출발. 15:00까지만 무료이므로 가장 먼저 방문" },
  { time: "13:00~14:15", stop: "오사카성 천수각", stay: "1시간 15분", fee: "¥1,200", total: "¥3,200", note: "우메다에서 점심을 먹은 뒤 지하철로 다니마치욘초메(C18)까지 이동. 입장 마감 17:30" },
  { time: "15:00~16:20", stop: "쓰텐카쿠 전망대", stay: "1시간 20분", fee: "¥1,500", total: "¥4,700", note: "지하철로 도부쓰엔마에(K19)까지 이동. 전망대에서 입장 시간대를 예약" },
  { time: "17:00~17:30", stop: "도톤보리 톤보리 리버크루즈", stay: "30분", fee: "¥2,000", total: "¥6,700", note: "지하철로 난바(M20)까지 이동. 저녁 크루즈는 매진되므로 낮에 패스로 시간 지정 승선권을 발급받기" },
  { time: "19:00~20:00", stop: "돈키호테 도톤보리 관람차 '에비스 타워'", stay: "1시간", fee: "무료 아님: ¥100 할인", total: "¥6,700", note: "쿠시카츠로 저녁 식사를 한 뒤 방문. 무료 입장이 아니라 특별 할인 혜택" },
];

/**
 * Day 2 of a 2-day pass: the official "Osaka City View Enjoyment Route" (modelcourse.html), with
 * the HEP FIVE wheel added in the evening. None of these repeats a day-1 stop.
 */
const planDay2Rows = [
  { time: "2일 합계", stop: "1일차 ¥7,520 + 2일차 ¥6,320", stay: "연속 2일", fee: "입장료 ¥12,200 + 2 × ¥820", total: "¥13,840", note: "¥5,000 2일권과 비교하면 ¥8,840 절약" },
  { time: "9:50~10:50", stop: "나가이 식물원 & 오사카 시립 자연사박물관", stay: "1시간", fee: "¥300", total: "¥300", note: "우메다에서 나가이역(M26)까지 이동. 입장료를 1회만 내면 두 곳 모두 관람 가능. 월요일 휴관" },
  { time: "13:00~13:50", stop: "산타마리아호 주간 크루즈", stay: "50분", fee: "¥2,000", total: "¥2,300", note: "덴포잔에서 점심을 먹은 뒤 승선. 오사카코역(C11). 승선장에서 QR 코드 제시" },
  { time: "14:10~14:30", stop: "덴포잔 대관람차", stay: "20분", fee: "¥1,000", total: "¥3,300", note: "바로 옆의 가이유칸은 패스 대상이 아님" },
  { time: "15:20~16:50", stop: "사키시마 코스모타워 전망대", stay: "1시간 30분", fee: "¥1,200", total: "¥4,500", note: "오사카코 → 코스모스퀘어(C10). 월요일 휴무" },
  { time: "저녁", stop: "우메다 HEP FIVE 대관람차", stay: "—", fee: "¥1,000", total: "¥5,500", note: "공식 코스에 추가한 곳. 마지막 탑승 시간 22:45" },
  { time: "2일차 합계", stop: "시설 5곳 무료 이용 + 지하철", stay: "9:50~저녁", fee: "¥5,500 + ¥820 엔조이 에코 카드", total: "¥6,320", note: "월요일 제외: 나가이 식물원과 코스모타워 휴관" },
];

/** Before you buy: the rules from info.html and howto_about_1day.html, re-read 13 Dec 2026. */
const beforeBuyRows = [
  { item: "요약", rule: "관광 전날까지 온라인으로 구매하고, 관광 당일 오전 3:00 이후에 \"Start Using\"을 누르세요. 1일권은 다음 날 오전 2:59에 끝납니다" },
  { item: "1일권 만료 시각", rule: "패스의 하루는 오전 3:00부터 다음 날 오전 2:59까지입니다. 자정부터 오전 2:59 사이에 시작하면 오전 3:00에 이용할 수 없게 됩니다. 열차는 첫차부터 막차까지, 관광시설은 각 시설의 입장 마감까지 이용 가능" },
  { item: "2일권", rule: "처음 사용한 날과 다음 날(달력 기준)이며, 사용 시작부터 48시간이 아닙니다. 각 시설은 하루 1회가 아니라 2일 동안 1회만 무료" },
  { item: "형태", rule: "전자 티켓 전용이며 실물 패스는 없습니다. 인터넷에 연결되고 카메라가 있는 스마트폰이나 태블릿에 실시간 QR 코드를 표시해야 하며, 스크린샷과 인쇄물은 사용할 수 없음" },
  { item: "연령별 가격", rule: "성인과 어린이 모두 ¥3,500 / ¥5,000이며, 어린이용 패스는 없음" },
  { item: "구매처", rule: "온라인 전용(공식 SURUTTO QRtto 스토어 또는 클룩). 신용카드만 가능하고 직불카드는 불가. 1회 최대 4장까지 구매 가능하며, 구매 후 양도 가능" },
  { item: "이용 개시 기한", rule: "구매 후 3개월 이내이면서 2027년 3월 31일까지(2026년판, 판매 기간 2026년 3월 25일~2027년 3월 31일)" },
  { item: "환불", rule: "미사용 상태이며 유효 기간이 남은 패스는 수수료 없이 환불. 사용한 뒤에는 유람선 결항이나 시설 휴관이 있어도 환불 불가" },
  { item: "추가 요금", rule: "JR, 지정석 특급 열차, 공항 리무진 버스, 특별 전시, 오사카 시내 구역 밖으로의 이동" },
];

const whoFor = [
  {
    title: "이럴 때 사세요",
    desc: `목록에 있는 시설의 입장료 합계가 ¥2,680을 넘고, 그 사이를 지하철로 이동하는 날입니다. 15:00 이전에 방문하는 우메다 스카이빌딩과 톤보리 리버크루즈(각 ¥2,000)만으로도 이 금액을 넘습니다. ${PASS_1_DAY}인 패스라면 ¥1,200인 오사카성 한 곳으로는 부족합니다.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: "이럴 때는 사지 마세요",
    desc: "오사카 일정이 대부분 USJ와 가이유칸이거나(둘 다 패스 대상이 아닙니다), 하루에 유료 시설이 1~2곳뿐인 경우입니다. ¥820짜리 엔조이 에코 카드가 더 저렴하며, 대중교통을 몇 번만 이용한다면 ICOCA가 더 저렴합니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9l-6 6M9 9l6 6" />
      </svg>
    ),
  },
  {
    title: "1일권과 2일권",
    desc: `2일권은 ${PASS_2_DAY}으로 1일권보다 ¥1,500 비쌉니다. 1일권에 둘째 날 ¥820 엔조이 에코 카드를 더한 금액(¥4,320)과 비교하면, 둘째 날 입장료 합계가 ¥680을 초과하면 2일권이 더 저렴합니다. 쓰텐카쿠 한 곳의 입장료만으로도 이 금액을 초과합니다. 가격은 ${CHECKED}에 확인했습니다.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="16" y1="2" x2="16" y2="6" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "신용카드로 온라인 구매",
    desc: "공식 패스는 SURUTTO QRtto에서 온라인으로만 판매하며, 공식 FAQ는 매표소에서는 살 수 없다고 안내합니다. 결제는 신용카드만 가능하고 직불카드는 사용할 수 없으며, 한 번에 최대 4장까지 살 수 있습니다. 미사용 상태이며 유효 기간이 남아 있는 패스는 수수료 없이 환불되지만, 사용한 뒤에는 환불되지 않습니다. 클룩에서도 판매합니다.",
  },
  {
    title: "스크린샷이 아닌 스마트폰 화면으로 이용",
    desc: "종이 티켓이 없는 전자 티켓입니다. 인터넷에 연결되고 카메라가 있는 스마트폰이나 태블릿이 필요하며, 공식 사이트에서는 스크린샷과 인쇄물로는 이용할 수 없다고 안내합니다. 실시간으로 표시되는 QR 코드를 보여 주세요.",
  },
  {
    title: "관광 당일 오전 3:00 이후 \"Start Using(사용 시작)\" 누르기",
    desc: "패스의 하루는 오전 3:00부터 다음 날 오전 2:59까지입니다. 자정부터 오전 2:59 사이에 사용을 시작하면 오전 3:00에 유효 기간이 종료되므로, 늦은 밤 숙소로 돌아가는 길에 사용을 시작하지 마세요. 구매 후 3개월 이내이면서 2027년 3월 31일까지 사용을 시작해야 합니다.",
  },
  {
    title: "개찰구, 버스 하차, 시설 입장 때 QR 코드 스캔",
    desc: "개찰구를 통과할 때, 버스에서 내릴 때, 각 시설을 이용할 때 QR 코드를 제시하세요. QR 개찰구가 없는 역에서는 역무원에게 보여 주면 됩니다. 지정석 특급 열차는 별도 티켓이 필요합니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "오사카 주유패스 혜택은 무엇인가요?",
    a: `세 가지입니다. ① 오사카 메트로, 뉴트램, 시내버스(일부 노선 제외), 주로 오사카 시내 구간의 한큐·한신·게이한·긴테쓰·난카이를 무제한으로 탈 수 있고, ② 우메다 스카이빌딩(15:00까지), 오사카성 천수각, 쓰텐카쿠, 톤보리 리버크루즈 등 41곳에 각 1회 무료로 입장하며, ③ 약 50곳의 시설과 가게에서 할인·특전(우메다 스카이빌딩 15:00 이후 10% 할인, 우메키타 온천 30% 할인 등)을 받습니다. 1일권 ${PASS_1_DAY}, 2일권 ${PASS_2_DAY}이며 USJ, 가이유칸, JR은 포함되지 않습니다. 공식 사이트에서 ${BENEFITS_CHECKED}에 확인했습니다.`,
  },
  {
    q: "오사카 주유패스 가격은 얼마인가요?",
    a: `1일권 ${PASS_1_DAY}, 연속 2일권 ${PASS_2_DAY}입니다. 성인과 어린이 가격이 같고 어린이용 패스는 없습니다. 판매 기간은 2026년 3월 25일~2027년 3월 31일이며 2025년판과 같은 가격입니다. 이타미 공항판은 ¥3,800 / ¥5,400, 간사이 공항판 28시간권은 ¥5,300입니다. 2일권은 둘째 날 입장료가 ¥680을 넘으면 1일권 + ¥820 엔조이 에코 카드보다 저렴합니다. ${BENEFITS_CHECKED} 공식 사이트 확인.`,
  },
  {
    q: "오사카 주유패스로 무료 입장할 수 있는 시설은 어디인가요?",
    a: `2026년 공식 목록(${CHECKED})의 41곳에 각 1회 무료로 입장할 수 있고, 오사카 메트로, 시내버스, 뉴트램, 오사카 시내의 사철을 무제한으로 탈 수 있습니다. 상시 이용 가능한 상위 5곳인 15:00까지의 우메다 스카이빌딩 전망대, 톤보리 리버크루즈, 아쿠아라이너, 원더 크루즈, 산타마리아호 주간 크루즈는 각 ¥2,000, 합계 ¥10,000입니다. 그다음은 고자부네(¥1,800), 캡틴 라인(¥1,700), 쓰텐카쿠(¥1,500)입니다. 레고랜드 디스커버리 센터(¥3,300)는 지정일에만 무료입니다. 유니버설 스튜디오 재팬, 가이유칸, JR은 포함되지 않습니다.`,
  },
  {
    q: "오사카 주유패스로 시설을 몇 곳 가야 본전인가요?",
    a: `그날 지하철 요금까지 계산하면 ¥2,000짜리 시설 2곳, 또는 ¥1,000~¥1,500짜리 시설 3곳입니다. 평일 ¥820 엔조이 에코 카드와 비교하면 ${PASS_1_DAY} 패스는 입장료 합계가 ¥2,680(주말 ¥2,880)을 넘을 때 이득이며, 오사카성(¥1,200)과 쓰텐카쿠(¥1,500)만으로도 넘습니다. 교통만 이용한다면 오사카 메트로 1일권이 더 저렴합니다. ${CHECKED} 확인.`,
  },
  {
    q: "오사카 주유패스는 종이 티켓이 있나요? 어디서 사나요?",
    a: `종이 티켓은 없고 스마트폰 QR 코드로 쓰는 디지털권(전자 티켓)만 있습니다. 스크린샷과 인쇄물은 쓸 수 없습니다. 공식 SURUTTO QRtto 스토어나 클룩에서 온라인으로만 팔며, 공식 FAQ는 매표소에서는 살 수 없다고 안내합니다. 결제는 신용카드만 가능하고(현금·직불카드 불가) 한 번에 최대 4장까지 살 수 있습니다. 1일권은 오전 3:00부터 다음 날 오전 2:59까지이므로 관광 당일 오전 3:00 이후에 "Start Using"을 누르세요. ${BENEFITS_CHECKED} 확인.`,
  },
];

const topPicks = [
  withKlookLocale(dotonboriDaytimeFoodTour, LOCALE, {
    title: "오사카 도톤보리 낮 음식 투어",
    desc: "11:00~14:00에 진행되는 2~10명 규모의 3시간 그룹 도보 투어로 쿠시카츠, 타코야키, 이자카야의 계절 점심 세트, 현지 디저트가 포함됩니다",
  }),
  withKlookLocale(hotelKintetsuUniversalCityKlook, LOCALE, {
    title: "호텔 킨테츠 유니버설 시티",
    desc: "유니버설시티역 옆의 공식 호텔로, 호텔 앞에 공항버스 정류장이 있다고 안내되어 있습니다",
  }),
  withKlookLocale(parkFrontHotelUsjKlook, LOCALE, {
    title: "더 파크 프런트 호텔 앳 유니버설 스튜디오 재팬",
    desc: "유니버설시티에서 테마파크 입구 광장 맞은편에 위치한 공식 호텔입니다",
  }),
];

const bottomPicks = [
  withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, {
    title: "교토·나라 당일 투어: 사가노 토롯코 열차, 나라 공원, 후시미 이나리 신사",
    desc: "오사카에서 출발해 아라시야마, 사가노 토롯코 열차, 나라 공원, 후시미 이나리의 도리이를 돌아봅니다",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "교토 1일 하이라이트 버스 투어",
    desc: "기요미즈데라, 금각사, 후시미 이나리, 아라시야마 대나무 숲을 가이드와 함께 하루에 돌아봅니다",
  }),
];

const tripPrepItems: KlookTripPrepItem[] = [
  withKlookLocale(osakaAmazingPassTripPrep[0], LOCALE, {
    label: "오사카 도톤보리 낮 음식 투어",
    ctaLabel: "음식 투어 보기 →",
    why: "도톤보리에서 11:00~14:00으로 안내된 투어이고 톤보리 리버크루즈 선착장에서 걸어서 금방이므로, 오사카성을 보는 오전과 크루즈 사이에 넣을 수 있습니다.",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[1], LOCALE, {
    label: "교토·나라 당일 투어: 사가노 토롯코 열차, 나라 공원, 후시미 이나리 신사",
    ctaLabel: "교토·나라 투어 보기 →",
    why: "패스는 오사카 시내에서만 이용할 수 있으므로 교토와 나라에 가는 날은 따로 예약해야 합니다. 이 투어는 오사카에서 출발합니다.",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[2], LOCALE, {
    label: "난바 주변 호텔",
    ctaLabel: "클룩에서 난바 호텔 보기 →",
    why: "미도스지선이 지나고 도톤보리까지 걸어갈 수 있으며, 간사이 공항으로 가는 난카이의 종착역입니다. 패스를 이용하는 날 숙소 바로 앞에서 일정을 시작하고 마칠 수 있습니다.",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[3], LOCALE, {
    label: "난카이 특급 라피트 티켓",
    ctaLabel: "라피트 티켓 보기 →",
    why: "일반 주유패스로는 간사이 공항까지 갈 수 없습니다. 라피트는 공항에서 난바까지 운행하며, 공항용 주유패스로도 지정석은 추가 요금이 필요합니다.",
  }),
  withKlookLocale(osakaAmazingPassTripPrep[4], LOCALE, {
    label: "JR 공항 특급 하루카 승차권",
    ctaLabel: "하루카 티켓 보기 →",
    why: "간사이 공항에서 덴노지, 오사카, 신오사카로 가는 JR 노선입니다. JR 노선은 주유패스 이용 대상에 포함되지 않습니다.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: H1 }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function PassCta() {
  return (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
      <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 220px" }}>
        클룩에서 오사카 주유패스 보기 →
      </KlookLink>
    </div>
  );
}

function Table({ head, rows, nowrap = [] }: { head: string[]; rows: ReactNode[][]; nowrap?: number[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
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
                    style={c === 0 ? undefined : { fontSize: "0.88rem", ...(nowrap.includes(c) ? { whiteSpace: "nowrap" as const } : {}) }}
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

const PLAN_HEAD = ["시간", "관광지", "머무는 시간", "성인 정가", "누적 합계", "이동 방법과 참고 사항"];

export default function KoOsakaAttractionsPassPage({ updated }: { updated: PageUpdated }) {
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
            1일권 {PASS_1_DAY}, 2일권 {PASS_2_DAY}으로 시내 전철과 버스를 무제한으로 이용하고 41곳에 무료로 입장할 수
            있습니다. 하루 입장료 합계가 ¥2,680을 넘으면 이득이며, USJ와 가이유칸은 포함되지 않습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금", "혜택 한눈에 보기"].map((t) => (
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
            <p className={styles.verdictText} style={{ marginTop: 0 }}>
              <strong>오사카 주유패스 혜택은 1일권 {PASS_1_DAY}, 연속 2일권 {PASS_2_DAY}으로 오사카 시내 전철·버스 무제한, 41곳 무료 입장(각 1회), 약 50곳 할인·특전입니다</strong>(공식 사이트,{" "}
              {BENEFITS_CHECKED} 확인. 성인과 어린이 동일 가격). 전철은 오사카 메트로·뉴트램·시내버스와 주로 오사카 시내 구간의 한큐·한신·게이한·긴테쓰·난카이이며, JR은 포함되지 않습니다.{" "}
              <strong>지하철 요금까지 계산하면 ¥2,000짜리 시설 2곳, 또는 ¥1,000 이상인 시설 3곳이면 본전입니다</strong>. 우메다 스카이빌딩·톤보리 크루즈·쓰텐카쿠·오사카성·HEP FIVE를
              하루에 돌면 정가 ¥8,520어치(지하철 포함)이고, 유니버설 스튜디오 재팬과 가이유칸은 포함되지 않습니다.
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1일권</p>
                <p className={styles.verdictStatValue}>{PASS_1_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2일권</p>
                <p className={styles.verdictStatValue}>{PASS_2_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>포함 안 됨</p>
                <p className={styles.verdictStatValue}>USJ, 가이유칸</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>형태</p>
                <p className={styles.verdictStatValue}>전자 티켓 전용</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                오사카 주유패스 →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                가이유칸 입장권 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (5 Dec 2026): EsimCtaTop (Simbye first) moved here directly under the main CTA, before the first H2. */}
        <EsimCtaTop />

        {/* Benefits (ko R03, 24 Dec 2026) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>혜택</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스 혜택은 무엇인가요?</h2>
          <p className={styles.bodyText}>
            <strong>
              오사카 시내 전철·버스 무제한, 41곳 무료 입장, 약 50곳 할인·특전의 세 가지이며, 1일권 {PASS_1_DAY}·2일권{" "}
              {PASS_2_DAY}에 모두 포함됩니다.
            </strong>{" "}
            무료 입장은 유효 기간 중 시설마다 1회이고, 할인·특전은 패스 화면을 보여 주면 받을 수 있습니다. 아래 표의 첫 줄이 요약입니다.
          </p>
          <Table head={["혜택", "내용", "조건"]} rows={benefitRows.map((r) => [r.item, r.what, r.note])} />
          <SourceNote>
            최종 확인: {BENEFITS_CHECKED_ISO} — 공식 출처:{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_whats.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/howto_whats.html
            </a>
            (전철·버스 무제한, 약 40곳 무료, 약 50곳 특전),{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              service_free.html
            </a>
            (무료 시설 41곳 목록),{" "}
            <a href="https://osaka-amazing-pass.com/en/service_privilege.html" target="_blank" rel="noopener noreferrer">
              service_privilege.html
            </a>
            (할인·특전),{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              info.html
            </a>
            . 할인·특전 내용은 시설과 가게 사정에 따라 바뀝니다.
          </SourceNote>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            오사카 주유패스 혜택을 금액으로 보면 얼마인가요?
          </h3>
          <p className={styles.bodyText}>
            <strong>하루에 대표 무료 시설 5곳을 돌면 정가 ¥8,520어치(입장료 ¥7,700 + 평일 지하철 1일권 ¥820)이고, 패스는 {PASS_1_DAY}입니다.</strong>{" "}
            우메다 스카이빌딩은 15:00까지만 무료이므로 오전에, HEP FIVE 대관람차(22:45 마지막 탑승)는 밤에 넣으면 하루에 다섯 곳을 모두 돌 수
            있습니다.
          </p>
          <Table head={["시설", "성인 정가", "패스 조건"]} rows={benefitValueRows.map((r) => [r.item, <strong key="f">{r.fee}</strong>, r.note])} nowrap={[1]} />
          <SourceNote>
            최종 확인: {BENEFITS_CHECKED_ISO} — 성인 정가와 이용 시간은{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            , 엔조이 에코 카드 ¥820(평일, 주말 ¥620)은{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              오사카 메트로
            </a>
            ({METRO_CHECKED}) 기준입니다.
          </SourceNote>
          <PassCta />

          <div style={{ marginTop: "1.5rem" }}>
            <p className={styles.bodyText}>
              <strong>패스를 쓰는 날 묵을 곳: 난바와 우메다.</strong> 두 곳 모두 미도스지선 역이라 패스로 바로 이동할 수 있습니다. 난바는
              톤보리 리버크루즈 선착장까지 걸어갈 수 있고 간사이 공항으로 가는 난카이의 종착역이며, 우메다는 오사카역과 이어져 있고 15:00까지
              무료인 우메다 스카이빌딩에 아침 일찍 갈 수 있습니다. 지도에는 숙소의 실시간 요금이 표시됩니다.
            </p>
            <Stay22Map place="namba" locale={LOCALE} />
            <Stay22Map place="umeda" locale={LOCALE} />
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 난바 호텔 보기 →
              </KlookLink>
              <KlookLink href={UMEDA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 우메다 호텔 보기 →
              </KlookLink>
            </div>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            오사카 주유패스는 디지털권만 있나요? 어디서 사나요?
          </h3>
          <p className={styles.bodyText}>
            <strong>2026년판은 스마트폰 QR 코드로 쓰는 디지털권만 있고 종이 패스는 없으며, 온라인(공식 SURUTTO QRtto 또는 클룩)에서만 살 수 있습니다.</strong>{" "}
            공식 FAQ는 매표소에서는 팔지 않는다고 안내합니다.
          </p>
          <Table head={["항목", "공식 규정(2026년판)"]} rows={buyFormatRows.map((r) => [r.item, r.rule])} />
          <SourceNote>
            최종 확인: {BENEFITS_CHECKED_ISO} — 공식 출처:{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>
            ,{" "}
            <a href="https://osaka-amazing-pass.com/en/faq.html" target="_blank" rel="noopener noreferrer">
              faq.html
            </a>
            ,{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_guide.html" target="_blank" rel="noopener noreferrer">
              howto_guide.html
            </a>
            .
          </SourceNote>
        </section>

        <KlookTourPicks
          heading="패스에 포함되지 않는 것: 식사와 USJ 인근 숙소"
          intro="패스에는 교통편과 관광시설 입장이 포함되지만, 식사와 USJ 이용은 포함되지 않습니다. 도톤보리 먹거리 투어를 이용하면 톤보리 선착장 인근에서 식사를 즐길 수 있고, 유니버설시티의 호텔에 묵으면 주유패스와 별도로 USJ를 방문하는 날에는 입장 게이트 바로 앞에서 일정을 시작할 수 있습니다. 여행 예정일의 요금은 각 상품 페이지에서 확인하세요."
          tours={topPicks}
        />
        {/* task-jtk-20261207-04: the USJ same-day guide, directly under the tour and USJ-hotel cards. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>USJ 방문일은 패스에 포함되지 않습니다. 입구 앞 공식 호텔 비교는 <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>USJ 호텔 가이드(영어)</Link>, 난바·우메다 등 숙박 지역은 <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>오사카 숙박 지역 가이드(영어)</Link>에 있습니다. 도쿄에서 신칸센으로 오는 날은 패스를 신오사카에서부터 쓸 수 있으며, 열차 요금은 <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>도쿄 오사카 신칸센</Link> 가이드에 있습니다.</p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            <strong>1일권 {PASS_1_DAY}, 연속 2일권 {PASS_2_DAY}입니다.</strong> 판매 기간은 2026년 3월 25일부터 2027년 3월 31일까지이고,
            연령에 관계없이 가격은 동일하며 어린이용 패스는 판매하지 않습니다. 2일권은 1일당 ¥2,500이지만 각 시설은 2일 동안 1회만 무료입니다.
          </p>
          <Table head={["종류", "가격", "이용 기간", "비고"]} rows={priceRows.map((r) => [r.version, <strong key="p">{r.price}</strong>, r.valid, r.note])} nowrap={[1]} />
          <SourceNote>
            최종 확인: {BENEFITS_CHECKED_ISO} — 공식 출처:{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>
            ({BENEFITS_CHECKED}). 2024년판(판매 기간 2024년 6월 17일~2025년 3월 31일)은 ¥3,300 / ¥5,500이었으며,
            같은 공식 페이지의{" "}
            <a href="https://web.archive.org/web/20241101000000/https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              2024년 11월 1일 보관본
            </a>
            에서 확인할 수 있습니다. ¥2,500으로 안내하는 기존 가이드는 그보다 더 오래된 정보를 담고 있습니다.
          </SourceNote>
        </section>

        {/* Worth it after the price increase */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>살 만할까?</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스는 2026년에도 살 만한가요?</h2>
          <p className={styles.bodyText}>
            입장료 합계가 ¥2,680을 넘는 날(유료 주요 시설 두 곳)이라면 살 만하고, ¥1,200인 오사카성 한 곳만 가는 날이라면 그렇지 않습니다.
            가격 인상은 2025년판부터 적용되었습니다. 1일권은 ¥3,300에서 ¥3,500으로 올랐고 2일권은 ¥5,500에서 ¥5,000으로
            내렸으며, 2026년판도 두 가격을 그대로 유지했습니다. 따라서 {PASS_1_DAY}인 1일권은 하루 입장료 합계가 2024년보다 ¥200 더 많아야 이득입니다.
          </p>
        </section>

        {/* Break-even (R03, 13 Dec 2026) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>본전 계산</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스로 시설을 몇 곳 가야 본전인가요?</h2>
          <p className={styles.bodyText}>
            <strong>지하철도 타는 날이라면 ¥2,000짜리 시설 2곳, 또는 ¥1,000 이상인 시설 3곳입니다.</strong>{" "}
            평일 ¥820 지하철 1일권과 비교하면 {PASS_1_DAY} 패스는 입장료 합계가 ¥2,680(주말 ¥2,880)을 넘을 때 이득입니다.
            지하철을 타지 않고 걸어서만 다니는 날이라면 입장료만으로 {PASS_1_DAY}을 넘어야 합니다.
          </p>
          <p className={styles.bodyText}>
            아래 표는 패스 없이 하루를 보낼 때의 비용입니다. 각 시설의 정상 입장료에 평일 지하철 1일권인 엔조이 에코 카드(¥820)를
            더했습니다. 이 금액이 {PASS_1_DAY}을 초과하면 패스가 더 저렴합니다.
          </p>
          <Table
            head={["하루 일정", "정상 요금 내역", "입장료 합계", "패스 미사용 시(+ ¥820)", `${PASS_1_DAY}과 비교`]}
            rows={breakEvenRows.map((r) => [r.day, r.sums, r.admissions, r.without, <strong key="v">{r.verdict}</strong>])}
          />
          <SourceNote>
            최종 확인: {BENEFITS_CHECKED_ISO} — 입장료는 패스 공식 시설 목록의 성인 정가입니다(
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            , {BENEFITS_CHECKED} 확인). 우메다 스카이빌딩, 쓰텐카쿠, HEP FIVE의 금액은 {VENUES_CHECKED}에 각 시설의 공식 사이트와
            일치했고, HEP FIVE의 ¥1,000은 {HEP_CHECKED}에 다시 확인했습니다. 엔조이 에코 카드 가격은 오사카 메트로 기준,{" "}
            {METRO_CHECKED} 확인. 주말에는 카드가 ¥620이므로 각 차액이 ¥200씩 줄어듭니다.
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            비용을 비교할 때 고려해야 할 조건이 두 가지 있습니다. 우메다 스카이빌딩은 15:00까지만 무료이고 그 이후에는 패스로 10% 할인만
            받을 수 있으므로 오전에 가세요. 운영 시간은{" "}
            <Link href="/ko/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>
              우메다 스카이빌딩 입장료 가이드
            </Link>
            에 정리했습니다. 그리고 오사카성 입장료만으로는 패스 가격에 미치지 못합니다. 천수각, 고자부네, 니시노마루 정원을 합하면
            ¥3,300이라 지하철 요금까지 더해야 패스가 이득입니다. 각 시설의 요금은{" "}
            <Link href="/ko/guides/attractions/osaka-castle-tickets" style={linkStyle}>
              오사카성 천수각 입장료 가이드
            </Link>
            에 있습니다.
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Free attractions + Kita / Minami day models */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>무료 시설</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스로 무료 입장할 수 있는 시설은 어디인가요?</h2>
          <p className={styles.bodyText}>
            2026년 공식 목록({CHECKED} 확인)의 41곳에 각 1회 무료로 입장할 수 있고, 오사카 메트로, 시내버스(일부 노선 제외),
            뉴트램, 주로 오사카 시내 구간의 한큐, 한신, 게이한, 긴테쓰, 난카이 열차를 무제한으로 탈 수 있습니다. 상시 이용 가능한
            시설 중 가장 비싼 5곳은 각 ¥2,000으로, {PASS_1_DAY} 패스 한 장으로 정가 ¥10,000어치를 이용할 수 있습니다. 아래 표는
            대부분의 일정에 들어가는 유료 시설을 정가가 비싼 순으로 정리했습니다. JR, USJ, 가이유칸은 포함되지 않습니다.
          </p>
          <Table
            head={["시설", "성인 정가", "머무는 시간", "패스 이용 시", "지역과 조건"]}
            rows={facilityRows.map((r) => [r.attraction, r.fee, r.stay, r.pass, r.note])}
            nowrap={[1]}
          />
          <SourceNote>
            최종 확인: {CHECKED_ISO} — 요금, 운영 시간, 조건은 공식 시설 목록(
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            ), 머무는 시간은 공식 추천 코스(
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>
            ) 기준이며, 추천 코스에 없는 곳은 &ldquo;—&rdquo;로 표시했습니다. 산타마리아호 주간 크루즈는 현재 ¥2,000으로
            안내되어 있습니다. 이용 대상 시설 목록은 연중 변경되므로 여행 예정일에 맞춰 확인하세요.
          </SourceNote>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            키타와 미나미: 패스를 쓰는 하루에 얼마나 절약하나요?
          </h3>
          <p className={styles.bodyText}>
            <strong>{PASS_1_DAY} 패스로 키타 하루는 ¥8,020, 미나미 하루는 ¥6,620 상당입니다</strong>(정상 입장료 + 평일
            ¥820 지하철 1일권). 키타 코스는 유람선과 전망대가 각 ¥2,000이라 ¥1,400 더 절약됩니다. 미나미 코스는 덴노지·도톤보리에
            묵는 일정에 맞지만, 동물원과 가미가타 우키요에관이 휴관하는 월요일은 피하세요.
          </p>
          <Table
            head={["하루 코스", "시설과 성인 정가", "머무는 시간", "입장료 합계", "+ ¥820 지하철 1일권", `${PASS_1_DAY}과 비교`]}
            rows={modelRows.map((r) => [r.route, r.stops, r.stay, r.admissions, r.total, <strong key="v">{r.vs}</strong>])}
            nowrap={[3, 4]}
          />
          <SourceNote>
            최종 확인: {CHECKED_ISO} — 성인 정가는{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            , 머무는 시간은{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              공식 추천 코스
            </a>
            , 엔조이 에코 카드 ¥820(평일)은{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              오사카 메트로
            </a>
            ({METRO_CHECKED}) 기준입니다. 우메다 스카이빌딩은 15:00까지만 무료이고, 아쿠아라이너는 3월 25일부터 4월 10일까지 패스를
            쓸 수 없습니다.
          </SourceNote>
          <PassCta />
        </section>

        {/* 1-day plan */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>1일 코스</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스 1일·2일 코스는 어떻게 짜나요?</h2>
          <p className={styles.bodyText}>
            <strong>1일 코스는 정가 ¥7,520, 패스 {PASS_1_DAY}이고 2일 코스는 정가 ¥13,840, 패스 {PASS_2_DAY}입니다.</strong>{" "}
            아래 두 코스 모두 공식 사이트의 추천 코스를 따랐고, 각 시설의 성인 정가에 평일 지하철 1일권인 엔조이 에코 카드를 더해
            계산했습니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            오사카 주유패스 1일 코스: {PASS_1_DAY}으로 ¥7,520 상당의 관광 및 교통 혜택
          </h3>
          <p className={styles.bodyText}>
            9:30에 우메다 스카이빌딩, 점심 후 오사카성, 15:00에 쓰텐카쿠, 17:00에 톤보리 크루즈, 저녁 식사 후 에비스 타워 관람차를 타는 코스입니다. 다섯 곳 중 네 곳은 패스로 무료 이용이 가능하며 정가로는 ¥6,700, 하루 지하철 요금을 더하면
            ¥7,520이고 패스는 {PASS_1_DAY}입니다. 시간과 각 장소에 머무는 시간은 공식 사이트의 추천 코스를 그대로 따랐고,
            순서는 15:00까지만 무료인 우메다 스카이빌딩 등 패스의 조건에 맞췄습니다. 같은 방식으로 계산하고 간사이 공항 도착
            시간에 맞춘 더 짧은 1일 코스 두 가지는{" "}
            <Link href="/guides/attractions/osaka-1-day-itinerary" style={linkStyle}>
              오사카 1일 코스 가이드(영어)
            </Link>
            에 있습니다.
          </p>
          <Table head={PLAN_HEAD} rows={planRows.map((r) => [r.time, r.stop, r.stay, r.fee, <strong key="t">{r.total}</strong>, r.note])} nowrap={[2, 4]} />
          <SourceNote>
            최종 확인: {CHECKED_ISO} — 시간은 공식 추천 코스(
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>
            , &ldquo;See, Ride, and Eat!! The Ultimate Osaka Route&rdquo;) 기준이며, 이 코스는 에비스 타워 관람차를 무료
            입장이 아닌 ¥100 할인 혜택으로 안내합니다. 요금은 공식 시설 목록(
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            ), 엔조이 에코 카드 ¥820(평일)은{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              오사카 메트로
            </a>{" "}
            기준입니다. 선착장과 시간 지정 승선권 교환은{" "}
            <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              도톤보리 리버크루즈 가이드
            </Link>
            에 정리했습니다.
          </SourceNote>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
            오사카 주유패스 2일 코스: {PASS_2_DAY}으로 ¥13,840 상당의 관광 및 교통 혜택
          </h3>
          <p className={styles.bodyText}>
            1일차에는 위 코스를 이용하고, 2일차에는 오사카만 일대를 둘러봅니다. 각 시설은 2일 동안 1회만 무료이므로 2일차에는 다른 시설을
            넣었습니다. 오전에 나가이 식물원, 점심 후 산타마리아호와 덴포잔 대관람차, 15:20에 사키시마 코스모타워, 해가 진
            뒤 우메다의 HEP FIVE 대관람차입니다. 입장료는 ¥5,500, 지하철을 더하면 ¥6,320입니다. 나가이 식물원과 코스모타워가 휴관하는 월요일은 피하세요.
          </p>
          <Table head={PLAN_HEAD} rows={planDay2Rows.map((r) => [r.time, r.stop, r.stay, r.fee, <strong key="t">{r.total}</strong>, r.note])} nowrap={[2, 4]} />
          <SourceNote>
            최종 확인: {CHECKED_ISO} — 2일차 시간은{" "}
            <a href="https://osaka-amazing-pass.com/en/modelcourse.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/modelcourse.html
            </a>
            의 공식 &ldquo;Osaka City View Enjoyment Route&rdquo; 기준이며, 이 코스의 우메키타 온천(무료 입장이 아닌 특별 할인
            혜택) 대신 HEP FIVE 대관람차를 넣었습니다. 요금, 운영 시간, 휴무일은{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/service_free.html
            </a>
            기준입니다. 산타마리아호는 1월 12일부터 2월 5일까지 운항하지 않습니다.
          </SourceNote>
          <PassCta />
        </section>

        <KlookTripPrep
          label="같은 날"
          heading="패스를 쓰는 날 함께 예약할 것"
          intro="패스로 시내 전철을 이용하고 약 40곳의 관광시설에 입장할 수 있습니다. 아래는 주유패스에 포함되지 않아 별도로 예약해야 하는 상품입니다. 음식 투어, 교토·나라 당일 일정, 난바 호텔, 공항 열차입니다."
          items={tripPrepItems}
        />

        <BookingEsimCard lead="하루 종일 패스의 QR 코드를 쓴다면, 도착 전에 모바일 데이터를 준비하세요." />

        {/* 1-day vs 2-day vs no pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스 2일권은 살 만한가요?</h2>
          <p className={styles.bodyText}>
            이틀 모두 유료 시설을 방문할 때만 살 만합니다. 둘째 날 유료 입장료가 ¥680을 넘으면 2일권이 1일권 + ¥820 엔조이
            에코 카드보다 저렴합니다. 2일권은 48시간이 아니라 처음 사용한 날과 그다음 날(달력 기준)에 이용할 수 있고, 각 시설은
            2일 동안 1회만 무료이므로 둘째 날에는 다른 시설을 넣어야 합니다(위의 2일 코스는 정가 ¥13,840, 2일권은 {PASS_2_DAY}).
          </p>
          <Table head={["", "주유패스 1일권", "주유패스 2일권"]} rows={passVsRows.map((r) => [r.item, r.one, r.two])} />
          <SourceNote>
            최종 확인: {CHECKED_ISO} —{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>
            과{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_about_1day.html" target="_blank" rel="noopener noreferrer">
              1일권/2일권 안내 페이지
            </a>
            .
          </SourceNote>
        </section>

        {/* vs Osaka Metro day pass */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>지하철 1일권과 비교</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스와 오사카 메트로 1일권 중 어느 쪽이 저렴한가요?</h2>
          <p className={styles.bodyText}>
            교통만 이용한다면 오사카 메트로 1일권(엔조이 에코 카드)이 저렴합니다. 평일 ¥820(주말 ¥620)으로, 1회 운임이 ¥240인 지하철을 네 번째 이용할 때부터 이득입니다. 그날 입장료 합계가 평일 ¥2,680(주말 ¥2,880)을 넘으면 {PASS_1_DAY}인 주유패스가 더
            저렴하고, 시내 사철도 탈 수 있습니다. 하루 1~3회만 이용한다면 ICOCA로 승차할 때마다 요금을 결제하세요. 지하철
            무제한 승차만 필요하다면{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 1일권 가이드
            </Link>
            에서 엔조이 에코 카드, 요오코시 30h 패스, ICOCA를 자세히 비교합니다.
          </p>
          <SourceNote>
            최종 확인: {CHECKED_ISO} — 주유패스는{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com
            </a>
            , 엔조이 에코 카드는{" "}
            <a href="https://subway.osakametro.co.jp/en/guide/page/enjoy-eco.php" target="_blank" rel="noopener noreferrer">
              오사카 메트로
            </a>{" "}
            ({METRO_CHECKED}), ¥240 운임은 오사카 메트로({FARE_CHECKED}) 기준입니다. 자세한 비교는{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 패스와 엔조이 에코 카드 가이드
            </Link>
            에 있습니다.
          </SourceNote>
        </section>

        {/* Airport versions */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>공항용 패스</span>
          <h2 className={styles.sectionTitle}>공항에 도착할 때는 어떤 오사카 주유패스를 사야 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>이타미(ITM) 주유패스, ¥3,800 / ¥5,400:</strong> 일반 패스에 오사카 공항에서 반파쿠기넨코엔까지의 오사카
            모노레일과 기타오사카 급행, 엑스포 &apos;70 기념공원이 추가됩니다. 국내선을 이용해 이타미 공항에 도착하는 일정에 적합하며,
            간사이 공항에서는 사용할 수 없습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>간사이 공항(KIX) 28시간권, ¥5,300:</strong> 2026년 10월 1일부터 판매하며 최초 이용 시점부터 28시간 동안
            유효하며, 간사이공항역에서 난바까지 난카이 전철을 1회 이용할 수 있습니다. 공항으로 돌아가는 구간은 포함되지 않습니다. 라피트 같은
            지정석 특급은 별도 티켓이 필요합니다. 오후에 도착해 다음 날 하루 종일 시내를 관광하는 일정에 맞고, 밤늦게 도착하면 28시간의 유효 시간을 모두 활용하기 어렵습니다. 공항 열차 비교는{" "}
            <Link href="/ko/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              하루카와 난카이 라피트 비교
            </Link>
            에 있습니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            이 패스로는 JR을 탈 수 없습니다. 교토, 나라, 히메지로 JR을 타고 당일치기를 하거나 공항에서 하루카를 탄다면 JR
            서일본의{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>
              간사이 패스
            </Link>
            를 함께 쓸 수 있습니다.
          </p>
        </section>

        {/* Activation */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>구매 전 확인</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스 1일권은 언제 만료되나요?</h2>
          <p className={styles.bodyText}>
            <strong>다음 날 오전 2:59입니다. 공식 사이트는 패스의 하루를 오전 3:00부터 오전 2:59까지로 계산합니다.</strong>{" "}
            자정부터 오전 2:59 사이에 시작한 패스는 오전 3:00에 이용할 수 없게 되므로, 관광 당일 오전 3:00 이후에
            &ldquo;Start Using&rdquo;을 누르세요. 늦은 밤 숙소로 돌아가는 길에는 절대 시작하지 마세요. 구매 전에 알아 둘 다른
            규정은 아래 표에 정리했습니다.
          </p>
          <Table head={["구매 전 확인 사항", "공식 규정(2026년판)"]} rows={beforeBuyRows.map((r) => [r.item, r.rule])} />
          <SourceNote>
            최종 확인: {CHECKED_ISO} — 공식 출처:{" "}
            <a href="https://osaka-amazing-pass.com/en/info.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/info.html
            </a>
            과{" "}
            <a href="https://osaka-amazing-pass.com/en/howto_about_1day.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com/en/howto_about_1day.html
            </a>
            .
          </SourceNote>
          <PassCta />
          <p className={styles.bodyText}>
            늦은 시간에 이용을 시작하면 손해입니다. 고자부네는 16:30, 니시노마루 정원은 11~2월 16:30(3월부터 17:00)에 끝나고, 우메다
            스카이빌딩은 15:00까지만 무료이므로, 점심 무렵부터 패스를 이용하면 비용을 절약할 수 있는 관광시설을 놓치게 됩니다. 저녁에 갈 수 있는
            곳은{" "}
            <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              다자에몬바시 선착장의 톤보리 리버크루즈
            </Link>
            (21:00까지), 쓰텐카쿠(21:45까지), HEP FIVE 대관람차(22:45까지)이며, 이러한 시설은 관광 일정의 마지막에 배치하세요. 시간은 공식
            시설 목록과 각 시설 기준이며 {CHECKED}에 확인했습니다. 같은 날 도톤보리와 난바를 직접 운전해 보려면{" "}
            <Link href="/ko/guides/attractions/osaka-go-kart" style={linkStyle}>
              오사카 고카트
            </Link>
            (약 1시간, 주유패스 미포함, 국제운전면허증 필요)를 패스 시설 사이에 넣을 수 있습니다.{" "}
            <Link href="/guides/attractions/osaka-2-day-itinerary" style={linkStyle}>
              오사카 2일 일정(영어)
            </Link>
            도 이 순서로 시설을 배치했습니다.
          </p>
        </section>

        {/* How to buy */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>오사카 주유패스는 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            공식 SURUTTO QRtto 스토어나 클룩에서 신용카드로 온라인 구매만 가능합니다. 공식 FAQ({CHECKED} 확인)는 매표소에서는
            살 수 없다고 안내하며, 스마트폰으로 쓰는 전자 티켓이므로 미리 사 두고 사용하는 날 아침에 시작하세요.
          </p>
          <div className={styles.stepsList}>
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
          <SourceNote>
            구매와 이용 규정은 공식 사이트와 FAQ 기준이며 {CHECKED}에 확인했습니다. 클룩의 가격은 날짜에 따라 달라지므로 여행
            날짜의 상품 페이지에서 확인하세요.
          </SourceNote>
          <PassCta />
        </section>

        {/* Not included */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스 제외 시설</span>
          <h2 className={styles.sectionTitle}>포함되지 않는 관광지는 어디인가요?</h2>
          <p className={styles.bodyText}>
            주유패스에 포함되지 않는 대표적인 시설은 유니버설 스튜디오 재팬과 오사카 가이유칸 두 곳입니다. 두 곳은 입장권을 별도로 구매해 다른 날에 방문하세요.
            가이유칸은 날짜별 요금에 따라 별도의 입장권을 판매합니다. 바로 옆의 덴포잔 대관람차와, 가이유칸 쪽과 USJ 쪽을
            잇는 캡틴 라인은 패스로 이용할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            이용 대상 목록에 포함되어 있어도 휴관 중이거나 특정 계절에만 운영되는 시설이 있습니다. {CHECKED} 공식 목록에 따르면 오사카 주택박물관은 2026년
            9월 1일부터 2027년 1월 5일까지 휴관, 국립국제미술관은 2026년 11월 4일부터 2027년 3월 31일까지 이용 불가, OSAKA
            WHEEL(이타미 주유패스 전용)은 운영 재개일이 정해지지 않은 상태로 점검에 따른 휴업 중이며, 오카와 벚꽃 크루즈는 3월 24일부터 4월 12일까지만
            운항합니다. 특별 전시, 지정석 특급 열차, 공항 리무진 버스, 이용 구역 밖의 이동은 모두 추가 요금이 듭니다.
          </p>
          <p className={styles.bodyText}>
            테마파크는{" "}
            <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              유니버셜 익스프레스 패스 가격·종류 가이드
            </Link>
            , 수족관은{" "}
            <Link href="/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets" style={linkStyle}>
              오사카 가이유칸 입장권 가이드
            </Link>
            를 보세요.{" "}
            <Link href="/guides/attractions/things-to-do-osaka" style={linkStyle}>
              오사카에서 즐길 거리 가이드(영어)
            </Link>
            는 여행을 패스를 쓰는 날과 USJ·가이유칸에 가는 날로 나누고,{" "}
            <Link href="/guides/attractions" style={linkStyle}>
              일본에서 즐길 거리(영어)
            </Link>
            에서는 다른 도시의 관광 정보도 확인할 수 있습니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="오사카 주유패스 자주 묻는 질문" />

        <KlookTourPicks
          heading="같은 숙소에서 떠나는 당일치기"
          intro="오사카는 간사이에서 숙박비가 가장 저렴한 곳이라 교토와 나라 당일치기의 출발지로 알맞습니다. 여행 예정일의 요금은 각 상품 페이지에서 확인하세요."
          tours={bottomPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/osaka-3-day-itinerary", title: "오사카 3일 일정(2026): 일차별 추천 코스 및 예약 안내(영어)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "오사카 2일 일정(2026): 일차별 추천 코스 및 예약 안내(영어)" },
            { href: "/ko/guides/attractions/dotonbori-river-cruise", title: "도톤보리 리버크루즈 2026: 톤보리 ¥2,000, 20분" },
            { href: "/ko/guides/attractions/osaka-castle-tickets", title: "오사카성 천수각 입장료 2026: 시간, 주유패스" },
            { href: "/ko/guides/attractions/umeda-sky-building-tickets", title: "우메다 스카이 빌딩 전망대 입장권 가격 2026: ¥2,000" },
            { href: "/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "가이유칸 입장권: 성인 ¥2,700~3,500" },
            { href: "/ko/guides/attractions/usj-tickets-express-pass", title: "유니버셜 스튜디오 재팬 익스프레스 패스 2026 가격·종류" },
            { href: "/ko/guides/transport/haruka-vs-nankai-rapit", title: "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간" },
            { href: "/ko/guides/transport/osaka-metro-pass", title: "오사카 메트로 1일권 2026: 엔조이 에코 카드 ¥820, 살 만할까" },
            { href: "/guides/attractions/things-to-do-osaka", title: "오사카에서 즐길 거리(2026): 주유패스가 이득인 곳과 아닌 곳(영어)" },
            { href: "/guides/attractions/nara-day-trip", title: "나라 당일치기(2026): 오사카, 교토 출발과 도다이지 입장료(영어)" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 교통 가이드(2026): 지하철, IC 카드, 패스(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>오사카 주유패스를 이용한 관광 일정을 계획 중인가요?</h2>
            <p className={styles.ctaBannerDesc}>
              오사카 주유패스로 시내 전철과 약 40곳의 관광시설을 이용할 수 있습니다. 가이유칸은 주유패스 이용 대상이 아니므로 입장권을 별도로 예매하세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={OSAKA_AMAZING_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                오사카 주유패스 보기 →
              </KlookLink>
              <KlookLink href={KAIYUKAN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                가이유칸 입장권 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
