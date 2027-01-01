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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  jrHarukaUrl,
  jrKansaiAreaPass3276,
  jrKansaiMiniPass,
  kansaiAreaPassSameDayCards,
  kansaiAreaPassSameDayPrep,
  klookEsim,
  kyotoStayAreas,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import Stay22Map from "../../../../components/Stay22Map";

// Mirrors the English page (/guides/attractions/kansai-area-pass) section by section as of
// 2026-11-25 (task-jtk-20261125-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's; nothing is added.
// Title term: JR 간사이 패스 — JR West's own Korean name for the pass ("WEST QR간사이 패스" on
// westjr.co.jp/global/kr/ticket/westqr/kansaiarea/) and the name Korean results use.
// 2026-11-27 (task-jtk-20261127-R18): aligned with the English R18 rewrite — itinerary and
// ordinary-fare tables, coverage H2 (Shinkansen / Haruka / subway), KANSAI ONE PASS FAQ,
// same-day cards under the main CTA, Klook pass listing 1107 → 3276. Same numbers as English.
// 2026-12-04 (task-jtk-20261204-R04): aligned with the English R04 rewrite — new title (price
// 1-4 days, map, worth it), answer-first opening, price table moved under the same-day cards,
// area-map table, "Is the Kansai Thru Pass still sold in 2026?" section (Surutto KANSAI release
// s240222_2.pdf and KANSAI RAILWAY PASS LITE page), renamed WIDE / One Pass H2s, FAQ swapped to
// the Thru Pass question, Next step + BookingEsimCard. Everything re-read on 4 Dec 2026 except
// Kintetsu (13 Nov) and the nationwide JR Pass / OSAKA AMAZING PASS (3 Nov).

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/kansai-area-pass";
const TITLE = "JR 간사이 패스 2026: 1~4일 가격·지도·살 만할까";
const H1 = TITLE;
const DESC =
  "JR 간사이 패스 가격은 1일 ¥2,700~4일 ¥6,700(어린이 반값). 하루카 포함·신칸센 불가, 간사이공항–교토 왕복 본전 계산과 간사이 패스 구매·QR 사용법.";

// 2026-12-19 (task-jtk-20261219-R01, ko only — the English page is frozen until 21 Dec): answer-first
// opening with the KIX–Kyoto HARUKA round-trip maths, question H2s for price / HARUKA·Shinkansen /
// vs WIDE / where to buy, the WIDE section cut to one Area vs WIDE vs Mini table with a "간사이 와이드
// 패스" anchor to the dedicated ko page (same split as the English W21), an Osaka round-trip table
// (Kyoto / Nara / Kobe / KIX) and FAQ reset to five. Prices re-read on the Korean JR West pages and
// the Keihanshin fare PDF on 19 Dec 2026. Title unchanged (one past change; this keeps the last one).
const R19_ISO = "2026-12-19";
const R19_CHECKED = dateLabel(R19_ISO, LOCALE);
const KR_OFFICIAL_URL = "https://www.westjr.co.jp/global/kr/ticket/westqr/kansaiarea/";
const KR_HARUKA_URL = "https://www.westjr.co.jp/global/kr/ticket/westqr/haruka/";
const KR_WIDE_URL = "https://www.westjr.co.jp/global/kr/ticket/pass/kansai_wide/";
const KR_MINI_URL = "https://www.westjr.co.jp/travel-information/kr/tickets-passes/jrwest-rail-pass/kansaimini/";
const WIDE_KO_ROUTE = "/ko/guides/transport/kansai-wide-area-pass";

// R19: round trips from Osaka priced against the passes (JR West specific fares, HARUKA One-way).
const osakaRoundRows = [
  { route: "오사카 ↔ 교토(JR 교토선 신쾌속)", single: "¥580", round: "¥1,160", verdict: "✗ 왕복만으로는 1일권(¥2,700)보다 ¥1,540 쌈" },
  { route: "오사카(덴노지) ↔ 나라(JR 야마토지선)", single: "¥510", round: "¥1,020", verdict: "✗ 왕복만으로는 1일권보다 ¥1,680 쌈" },
  { route: "오사카 ↔ 고베 산노미야(JR 고베선)", single: "¥420", round: "¥840", verdict: "✗ 왕복만으로는 1일권보다 ¥1,860 쌈" },
  { route: "오사카 ↔ 히메지(JR 고베선 신쾌속)", single: "¥1,460", round: "¥2,920", verdict: "✓ 1일권이 ¥220 이득" },
  { route: "오사카 ↔ 간사이 공항(하루카 편도 티켓)", single: "¥1,900", round: "¥3,800(도착일·출국일)", verdict: "도착·출국일이 2일 연속이면 2일권 ¥4,700으로 ¥900 손해. 4일권이면 남은 ¥2,900을 교토·나라 왕복으로 채움" },
  { route: "간사이 공항 ↔ 교토(하루카 편도 티켓)", single: "¥2,700", round: "¥5,400", verdict: "✓ 같은 날 왕복이면 1일권이 ¥2,700 이득, 다음 날 출국이면 2일권이 ¥700 이득" },
];

// 2026-12-14 (task-jtk-20261214-R01): aligned with the English R01 rewrite — "paper pass ended,
// WEST QR on sale" opening, "Is it discontinued?" and "Which Kansai pass in 2026?" H2s with the
// 4-row pass table (Area / WIDE / RAILWAY PASS LITE / ONE PASS), pass + HARUKA CTA and hotel /
// eSIM buttons under it, coverage H2 renamed to "HARUKA and Nara", FAQ matched to the English five.
const R01_ISO = "2026-12-14";
const R01_CHECKED = dateLabel(R01_ISO, LOCALE);
const PASS_LIST_URL = "https://www.westjr.co.jp/global/en/ticket/pass/";
const CHECKED_ISO = "2026-12-04";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const R04_CHECKED = dateLabel("2026-11-13", LOCALE);
const PREV_CHECKED = dateLabel("2026-11-03", LOCALE);
const OFFICIAL_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_OFFICIAL_URL = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";
const FARE_PDF_URL = "https://www.westjr.co.jp/press/article/items/240515_00_press_keihanshin_unchin.pdf";
const HIMEJI_FARE_URL = "https://www.westjr.co.jp/press/article/items/260225_00_press_JRWESTQR2daypass_1.pdf";
const KOP_NOTICE_URL = "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf";
const THRU_END_URL = "https://www.surutto.com/newsrelease/release/s240222_2.pdf";
const KRP_LITE_URL = "https://www.surutto.com/kansai_rwpl/en/krp.html";

// R04 (4 Dec 2026): Kansai Thru Pass status and what replaced it. First row is the verdict.
const thruRows = [
  {
    pass: "결론",
    status: "판매하지 않습니다. KANSAI THRU PASS는 2023 회계연도 판매분(2024년 3월까지)으로 판매가 끝났습니다. JR과 하루카는 JR 간사이 패스, 사철과 오사카 메트로는 KANSAI RAILWAY PASS LITE를 사세요",
    price: "",
    covers: "",
  },
  {
    pass: "KANSAI THRU PASS(스룻토 간사이)",
    status: "2023 회계연도 판매분으로 판매 종료",
    price: "판매 종료",
    covers: "사철, 지하철, 버스(JR 불가)",
  },
  {
    pass: "KANSAI RAILWAY PASS LITE(스룻토 간사이)",
    status: "2026년 10월 1일~2027년 3월 31일 판매, 온라인 전용",
    price: "¥5,200(2일) · ¥6,500(3일), 성인",
    covers: "오사카 메트로와 사철(한큐, 한신, 게이한, 긴테쓰, 난카이 등). JR, 교토 시영 지하철, 게이한 오쓰선, 란덴, 버스는 불가",
  },
  {
    pass: "JR 간사이 패스(WEST QR)",
    status: "판매 중(종이 패스는 2026년 9월 30일 판매 종료)",
    price: "¥2,700(1일)~¥6,700(4일), 성인",
    covers: "JR 서일본 열차와 간사이 공항 하루카. 지하철, 사철 불가",
  },
];

// R04: the pass's area as drawn on JR West's own map image. First row is the verdict.
const areaRows = [
  { edge: "결론", stations: "간사이 공항, 오사카, 교토, 나라, 고베, 히메지, 와카야마는 모두 이용 구역 안이고, 오카야마, 기노사키 온천, 아마노하시다테는 구역 밖입니다", sights: "" },
  { edge: "하루카 노선(간사이 공항 특급)", stations: "간사이 공항 – 덴노지 – 신오사카 – 교토", sights: "공항에서 오사카로, 또는 교토까지 바로 이동" },
  { edge: "서쪽(JR 고베선)", stations: "오사카 – 산노미야 – 효고 – 히메지, 다카라즈카 방면", sights: "고베, 히메지성" },
  { edge: "교토 북서쪽(사가노선)", stations: "교토 – 사가아라시야마 – 가메오카", sights: "아라시야마 대나무 숲, 호즈가와 뱃놀이" },
  { edge: "동쪽(JR 비와코선)", stations: "교토 – 나가하마", sights: "비와호 방면" },
  { edge: "교토 남쪽(JR 나라선)", stations: "교토 – 이나리 – 우지 – 기즈 – 나라", sights: "후시미 이나리, 우지, 나라 공원" },
  { edge: "오사카 순환선과 지선", stations: "오사카 순환선, 니시쿠조 – 유니버설시티 – 사쿠라지마, 덴노지 – JR 난바 – 나라(야마토지선)", sights: "유니버설 스튜디오 재팬, 오사카성" },
  { edge: "남쪽(한와선)", stations: "덴노지 – 히네노 – 와카야마, 간사이 공항 방면", sights: "와카야마" },
];

const KANSAI_PASS_URL = klookFor(jrKansaiAreaPass3276.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);

const QR_1_DAY = "¥2,700";
const QR_4_DAY = "¥6,700";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

// R19: the only WIDE content left on this page — Area vs WIDE vs Mini in one table (detail on the ko WIDE page).
const vsWideRows = [
  {
    option: "JR 간사이 패스(WEST QR)",
    price: "1일 ¥2,700 · 2일 ¥4,700 · 3일 ¥5,500 · 4일 ¥6,700",
    days: "연속 1~4일",
    area: "간사이 공항, 오사카, 교토, 나라, 고베, 히메지, 와카야마",
    haruka: "✓ 자유석 무제한, 지정석 2회",
    shinkansen: "✗",
    who: "간사이 공항으로 오가며 교토·나라·고베를 JR로 도는 1~4일",
  },
  {
    option: "간사이 와이드 패스",
    price: "¥12,000",
    days: "연속 5일",
    area: "간사이 패스 범위 + 오카야마, 기노사키 온천, 아마노하시다테, 시라하마 등",
    haruka: "✓ 지정석",
    shinkansen: "✓ 산요 신칸센 신오사카⇔오카야마만",
    who: "히메지보다 먼 곳으로 당일치기를 하는 5일 일정",
  },
  {
    option: "JR 간사이 미니 패스",
    price: "¥3,000",
    days: "연속 3일",
    area: "오사카, 교토, 고베, 나라 일대의 JR 쾌속·보통 열차",
    haruka: "✗ 별도 특급권 필요(간사이 공항 쾌속은 가능)",
    shinkansen: "✗",
    who: "하루카 대신 간사이 공항 쾌속을 타는 3일",
  },
];

const priceRows = [
  { days: "1일", qrAdult: QR_1_DAY, qrChild: "¥1,350", perDay: "¥2,700", oldAdult: "¥2,800" },
  { days: "2일", qrAdult: "¥4,700", qrChild: "¥2,350", perDay: "¥2,350", oldAdult: "¥4,800" },
  { days: "3일", qrAdult: "¥5,500", qrChild: "¥2,750", perDay: "¥1,833", oldAdult: "¥5,800" },
  { days: "4일", qrAdult: QR_4_DAY, qrChild: "¥3,350", perDay: "¥1,675", oldAdult: "¥7,000" },
];

const breakEvenRows = [
  { trip: "간사이 공항 → 교토, 1일", singles: "¥2,700", pass: `${QR_1_DAY}(1일권)`, result: "같은 가격이며, 당일 다른 JR 열차도 추가 요금 없이 이용 가능" },
  { trip: "간사이 공항 → 고베, 1일", singles: "¥2,300", pass: `${QR_1_DAY}(1일권)`, result: "당일 다른 JR 운임이 ¥400 이상이면 패스 값을 회수할 수 있음" },
  { trip: "간사이 공항 → 나라, 1일", singles: "¥2,200", pass: `${QR_1_DAY}(1일권)`, result: "당일 다른 JR 운임이 ¥500 이상이면 패스 값을 회수할 수 있음" },
  { trip: "간사이 공항 → 오사카 / 신오사카, 1일", singles: "¥1,900", pass: `${QR_1_DAY}(1일권)`, result: "당일 다른 JR 운임이 ¥800 이상이면 패스 값을 회수할 수 있음" },
  { trip: "간사이 공항 → 덴노지만", singles: "¥1,600", pass: `${QR_1_DAY}(1일권)`, result: "편도 티켓이 ¥1,100 저렴하므로 패스는 사지 않음" },
  { trip: "교토 도착, 교토 출발, 2일 체류", singles: "¥2,700 + ¥2,700 = ¥5,400", pass: "¥4,700(2일권)", result: "다른 열차를 타지 않아도 패스가 ¥700 저렴" },
  { trip: "교토 도착, 오사카 출발, 3일", singles: "¥2,700 + ¥1,900 = ¥4,600", pass: "¥5,500(3일권)", result: "3일 동안 다른 JR 운임이 ¥900 이상이면 패스 값을 회수할 수 있음" },
  { trip: "교토 도착, 교토 출발, 4일", singles: "¥2,700 + ¥2,700 = ¥5,400", pass: `${QR_4_DAY}(4일권)`, result: "4일 동안 다른 JR 운임이 ¥1,300 이상이면 패스 값을 회수할 수 있음" },
];

// R18: JR West ordinary adult fares (sources as in the English page header).
const fareRows = [
  { route: "간사이 공항 → 교토(하루카 편도 티켓)", fare: "¥2,700", onPass: "✓ 하루카 자유석 또는 지정석 이용 2회 중 1회" },
  { route: "간사이 공항 → 오사카 / 신오사카(하루카 편도 티켓)", fare: "¥1,900", onPass: "✓ 하루카(신오사카) 또는 간사이 공항 쾌속" },
  { route: "오사카 ↔ 교토(JR 교토선 신쾌속)", fare: "¥580", onPass: "✓ 신쾌속, ✗ 신오사카–교토 신칸센" },
  { route: "교토 ↔ 나라(JR 나라선)", fare: "¥720", onPass: "✓" },
  { route: "덴노지 ↔ 나라(JR 야마토지선)", fare: "¥510", onPass: "✓" },
  { route: "오사카 ↔ 산노미야, 고베(JR 고베선)", fare: "¥420", onPass: "✓" },
  { route: "오사카 ↔ 히메지(JR 고베선 신쾌속)", fare: "¥1,460", onPass: "✓ 신쾌속, ✗ 신오사카–히메지 신칸센" },
];

// R18: itineraries priced as singles vs the pass (lead row = verdict).
const itineraryRows = [
  { plan: "1일차: 간사이 공항 → 교토, 교토 ↔ 나라 왕복", singles: "¥2,700 + ¥720 + ¥720 = ¥4,140", pass: "¥2,700(1일권)", result: "✓ 패스가 ¥1,440 저렴" },
  { plan: "오사카 ↔ 히메지 당일치기", singles: "¥1,460 × 2 = ¥2,920", pass: "¥2,700(1일권)", result: "✓ 패스가 ¥220 저렴" },
  { plan: "오사카 ↔ 교토 당일치기만 하는 경우", singles: "¥580 × 2 = ¥1,160", pass: "¥2,700(1일권)", result: "✗ 개별 승차권이 ¥1,540 저렴" },
  { plan: "덴노지 ↔ 나라 당일치기만", singles: "¥510 × 2 = ¥1,020", pass: "¥2,700(1일권)", result: "✗ 개별 승차권이 ¥1,680 저렴" },
  { plan: "3일: 간사이 공항 → 교토, 교토 ↔ 나라, 교토 → 오사카 → 간사이 공항", singles: "¥2,700 + ¥1,440 + ¥580 + ¥1,900 = ¥6,620", pass: "¥5,500(3일권)", result: "✓ 패스가 ¥1,120 저렴" },
  { plan: "4일: 위 3일 일정 + 3일차에 오사카 ↔ 히메지", singles: "¥6,620 + ¥2,920 = ¥9,540", pass: `${QR_4_DAY}(4일권)`, result: "✓ 패스가 ¥2,840 저렴" },
  { plan: "오사카에서만 보내는 2일 일정: 간사이 공항 → 오사카, 오사카 → 간사이 공항", singles: "¥1,900 × 2 = ¥3,800", pass: "¥4,700(2일권)", result: "✗ 개별 승차권이 ¥900 저렴" },
];

const LINE_LEAD = "JR 서일본 일반 열차와 하루카만 이용 가능. 신칸센, 다른 특급, 지하철, 버스, 사철은 불가.";

const lineRows = [
  {
    service: "JR 교토선 / 고베선 신쾌속",
    allowed: "✓ 무제한",
    note: "교토–오사카–산노미야–히메지를 잇는 빠른 JR 열차의 일반 좌석을 이용할 수 있습니다. 유료 좌석 A-Seat는 추가 요금이 필요합니다.",
  },
  {
    service: "JR 나라선, 야마토지선",
    allowed: "✓ 무제한",
    note: "나라선은 교토–이나리(후시미 이나리)–나라, 야마토지선은 덴노지 / JR 난바–나라 구간입니다.",
  },
  {
    service: "간사이 공항 쾌속",
    allowed: "✓ 무제한",
    note: "덴노지를 거쳐 오사카까지 가며 하루카보다 시간이 더 걸리는 JR 공항 열차입니다. 하루카 운행 시간이 일정과 맞지 않을 때 이용할 수 있습니다.",
  },
  {
    service: "간사이 공항 특급 하루카 자유석",
    allowed: "✓ 무제한",
    note: "간사이 공항에서 덴노지, 신오사카, 교토까지 가는 공항 열차입니다. 이 패스를 사는 가장 큰 이유입니다.",
  },
  {
    service: "간사이 공항 특급 하루카 일반실 지정석",
    allowed: "✓ 2회",
    note: "지정석을 추가 요금 없이 2회 이용할 수 있습니다. 승차 30일 전부터 WEST-QR 웹사이트에서 예약합니다. JR 서일본은 열차 안, 승차권 발매기, 매표소에서는 예약할 수 없다고 안내합니다.",
  },
  {
    service: "하루카 그린카(특실)",
    allowed: "✗ 포함 안 됨",
    note: "별도 티켓이 필요합니다. 패스로는 일반실만 이용할 수 있습니다.",
  },
  {
    service: "JR 서일본 신쾌속, 쾌속, 보통 열차",
    allowed: "✓ 무제한",
    note: "패스 이용 구역 내 일반 JR 노선을 이용할 수 있습니다. 오사카–교토, 오사카–고베, 오사카–나라, 오사카–히메지 등입니다.",
  },
  {
    service: "신칸센(도카이도, 산요)",
    allowed: "✗ 불가",
    note: "구간에 관계없이 이용할 수 없습니다. 신오사카에서 교토까지 신칸센을 타려면 패스 유효일에도 별도 티켓이 필요합니다.",
  },
  {
    service: "그 밖의 특급 열차",
    allowed: "✗ 포함 안 됨",
    note: "패스로 탈 수 있는 특급은 하루카뿐입니다. 선더버드, 구로시오 등은 별도 티켓이 필요합니다.",
  },
  {
    service: "사철: 한큐, 게이한, 긴테쓰, 난카이",
    allowed: "✗ 포함 안 됨",
    note: "JR 서일본의 패스이므로 사철에서는 쓸 수 없습니다. JR 서일본의 구 패스 페이지도 게이한과 한큐 이용권을 별도 바우처로만 판매합니다. 교토와 오사카에서 관광하기 편한 노선은 JR이 아니라 이런 사철인 경우가 많습니다.",
  },
  {
    service: "오사카 메트로, 교토 지하철, 시내버스",
    allowed: "✗ 포함 안 됨",
    note: "지하철과 시내버스는 이용할 수 없습니다. 두 도시 안에서 이동할 때는 교통 IC 카드나 시내 교통 패스가 따로 필요합니다.",
  },
  {
    service: "JR 열차의 유료 좌석(A-Seat), 보통 열차 그린카",
    allowed: "✗ 추가 요금",
    note: "신쾌속, 쾌속, 보통 열차의 일반 좌석은 이용할 수 있지만, 유료 A-Seat와 그린카는 추가 요금이 필요합니다.",
  },
];

const compareRows = [
  {
    option: "결론",
    price: "—",
    covers: "JR과 하루카를 쓰는 간사이 여행 → 간사이 패스. 긴테쓰로 나라 → 긴테쓰 레일 패스. 같은 여행에 히로시마 → 간사이 히로시마 패스",
    pick: "KANSAI ONE PASS는 IC 카드이며 패스를 대신하지 않습니다",
  },
  {
    option: "WEST QR 간사이 패스",
    price: `${QR_1_DAY}(1일)~${QR_4_DAY}(4일), 성인`,
    covers: "오사카, 교토, 고베, 나라, 히메지, 와카야마, 오쓰, 쓰루가, 이가우에노 일대의 JR 서일본 일반 열차, 하루카 자유석 무제한과 지정석 2회",
    pick: "간사이 공항에서 시작하거나 끝나는 간사이 여행에 기본으로 추천하는 패스",
  },
  {
    option: "간사이 미니 패스",
    price: "연속 3일 ¥3,000, 성인(어린이 ¥1,500)",
    covers: "JR 서일본 쾌속, 보통 열차와 간사이 공항 쾌속. 하루카 이용 시 별도 특급권 필요",
    pick: "공항 이동 시 하루카 대신 시간이 더 걸리는 쾌속을 탄다면 가장 저렴",
  },
  {
    option: "하루카 편도 티켓(HARUKA One-way Ticket)",
    price: "간사이 공항에서 덴노지 ¥1,600, 오사카 / 신오사카 ¥1,900, 고베 ¥2,300, 나라 ¥2,200, 교토 ¥2,700",
    covers: "공항 이동 1회만 이용 가능. 이후 도시 간 이동은 포함되지 않음",
    pick: "전체 일정 중 공항 이동 때만 JR을 탄다면",
  },
  {
    option: "긴테쓰 레일 패스(KINTETSU RAIL PASS)",
    price: "¥1,900(1일), ¥3,700(2일), ¥4,900(5일), ¥6,700(5일 플러스)",
    covers: "긴테쓰 노선만. 오사카난바에서 긴테쓰나라, 교토까지, 5일권은 이세시마와 나고야까지. JR과 하루카는 불가",
    pick: "나라 공원 방문이 주요 당일치기 일정이고 숙소가 난바 근처라면(난바에서 나라까지는 JR이 아니라 긴테쓰가 운행)",
  },
  {
    option: "간사이 히로시마 패스",
    price: "연속 5일 ¥17,000, 성인(어린이 ¥8,500)",
    covers: "간사이의 JR 서일본, 산요 신칸센 지정석 신오사카 ⇄ 히로시마, 하루카를 포함한 특급, JR 미야지마 페리",
    pick: "여행 일정에 히로시마와 미야지마가 포함되어 있다면. 간사이 패스로는 신칸센을 전혀 탈 수 없습니다",
  },
  {
    option: "KANSAI ONE PASS",
    price: "정액 패스가 아니라 탈 때마다 결제하는 충전식 IC 카드",
    covers: "JR, 사철, 지하철, 버스에서 탈 때마다 결제. 2027년 3월까지 판매 종료 예정",
    pick: "철도 패스를 대신할 수 없습니다. 탈 때마다 결제하는 방식이라면 ICOCA 등 다른 교통 IC 카드도 같은 역할을 합니다",
  },
  {
    option: "오사카 주유패스(OSAKA AMAZING PASS)",
    price: `1일권 ¥3,500, 2일권 ¥5,000(${PREV_CHECKED} 확인)`,
    covers: "오사카 주유패스 지정 노선의 버스와 열차 무료 이용, 지정 관광지 입장. 지역 철도 패스가 아니라 시내 교통·관광 패스",
    pick: "오사카 시내에서 하루를 보내는 일정용. 간사이 패스의 공항 구간이나 교토, 나라 이동을 대신하지 않습니다",
  },
  {
    option: "전국 JR 패스(2026년 10월 1일 개정 이후)",
    price: `7일권, 일반실: 공식 웹사이트 ¥50,000, 해외 여행사 교환권 ¥53,000(${PREV_CHECKED} 확인)`,
    covers: "대부분의 신칸센을 포함한 일본 전국 JR 노선. 간사이 패스보다 이용 범위가 훨씬 넓고, 가격은 간사이 패스 4일권의 7배 이상",
    pick: "도쿄가 일정에 들어갈 때만. 패스 값을 회수하는 기준은 JR 패스 가이드에서 확인하세요",
  },
];

const worthRows = [
  {
    plan: "간사이 공항에 도착해 바로 교토로 이동",
    verdict: "✓ 1일권 구매",
    why: "2026년 11월 1일 이후 판매분의 하루카 편도 티켓(교토)은 ¥2,700으로 1일권과 같은 가격입니다. 패스를 사도 추가 비용이 들지 않고, 같은 날 타는 다른 JR도 모두 추가 요금이 없습니다.",
  },
  {
    plan: "오사카, 교토, 나라, 고베를 JR로 오가는 3~4일",
    verdict: "✓ 3일권 또는 4일권 구매",
    why: `4일 동안 ${QR_4_DAY}으로 공항 왕복과 도시 간 이동을 모두 이용할 수 있습니다. 하루카 편도 승차권 기준으로 교토 도착 ¥2,700과 오사카 출발 ¥1,900을 합하면 ¥6,700 중 ¥4,600이므로, 나머지 ¥2,100은 다른 JR 운임으로 채우면 됩니다.`,
  },
  {
    plan: "한 도시에 머물며 도보, 지하철, 버스로 관광",
    verdict: "✗ 구매하지 않음",
    why: "오사카 메트로, 교토 지하철, 시내버스는 모두 이용할 수 없습니다. 한 도시 위주로 관광한다면 IC 카드와 시내 교통 패스를 함께 쓰는 편이 저렴하고, 패스를 쓸 수 있는 구간은 공항 이동뿐입니다.",
  },
  {
    plan: "한큐, 게이한, 긴테쓰를 이용한 교토 사찰 관광",
    verdict: "✗ 맞지 않는 패스",
    why: "후시미 이나리, 아라시야마, 나라는 JR과 사철이 모두 다니며, 패스로 이용할 수 있는 역은 JR역(이나리, 사가아라시야마, JR 나라)뿐입니다. JR 패스를 사기 전에 가려는 역이 어느 회사 노선인지 확인하세요.",
  },
  {
    plan: "여행 일정에 도쿄 방문이나 신칸센 이용이 포함된 경우",
    verdict: "✗ 이 패스는 아님",
    why: "신칸센은 구간에 관계없이 이용할 수 없고, 이용 구역에 도쿄는 포함되지 않습니다. 전국 JR 패스의 가격을 확인하거나, 신칸센 승차권을 따로 사고 간사이에 있는 날에만 간사이 패스를 쓰세요.",
  },
  {
    plan: "일본 여권 소지자 또는 일본 거주자",
    verdict: "✗ 구매 대상 아님",
    why: "JR 서일본은 외국 정부가 발급한 여권을 소지하고 '단기체재' 자격으로 입국한 사람에게만 판매합니다. 일본 국적자는 이용할 수 없고, 일본 영주권이 있는 외국인도 이용할 수 없습니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR 간사이 패스 가격은 얼마인가요?",
    a: `성인 기준 연속 1일 ${QR_1_DAY}, 2일 ¥4,700, 3일 ¥5,500, 4일 ${QR_4_DAY}이며, 6~11세 어린이는 절반(¥1,350 / ¥2,350 / ¥2,750 / ¥3,350)입니다. 현재 판매 중인 JR 서일본 WEST QR 간사이 패스의 가격이며, 종이형 간사이 패스(¥2,800~¥7,000)는 2026년 9월 30일에 판매가 끝났습니다. JR 서일본 한국어 공식 페이지에서 ${R19_CHECKED}에 확인했습니다.`,
  },
  {
    q: "하루카로 간사이 공항–교토를 왕복하면 1일권으로 본전을 뽑나요?",
    a: `네. 하루카 편도 티켓(간사이 공항–교토)이 ¥2,700으로 1일권과 같은 가격이므로, 같은 날 왕복(¥5,400)이면 1일권이 ¥2,700 이득이고 편도만 타도 손해가 없습니다. 도착 다음 날 출국한다면 2일권 ¥4,700이 편도 두 장(¥5,400)보다 ¥700 저렴합니다. 오사카–교토(¥580) 왕복만 하는 날은 1일권보다 개별 승차권이 ¥1,540 저렴합니다. ${R19_CHECKED} 확인.`,
  },
  {
    q: "간사이 패스로 하루카·신칸센을 탈 수 있나요?",
    a: `하루카는 됩니다. 간사이 공항, 덴노지, 신오사카, 교토 사이의 하루카 자유석은 무제한, 일반실 지정석은 2회이며 지정석은 WEST QR 이용 사이트에서 승차 30일 전부터 예약합니다. 신칸센은 추가 요금을 내도 탈 수 없고, 하루카 외 특급, 지하철, 긴테쓰·한큐·게이한·난카이도 이용할 수 없습니다. ${R19_CHECKED} 확인.`,
  },
  {
    q: "간사이 패스와 와이드 패스, 미니 패스는 무엇이 다른가요?",
    a: `간사이 패스는 1~4일 ${QR_1_DAY}~${QR_4_DAY}로 하루카가 포함되고 신칸센은 불가입니다. 간사이 와이드 패스는 연속 5일 ¥12,000으로 신오사카–오카야마 산요 신칸센과 기노사키 온천·아마노하시다테 방면 특급까지 포함합니다. 간사이 미니 패스는 연속 3일 ¥3,000으로 쾌속·보통 열차만 탈 수 있고 하루카는 별도 특급권이 필요합니다. ${R19_CHECKED} 확인.`,
  },
  {
    q: "간사이 패스는 어디서 사나요?",
    a: `해외 여행사에서 WEST QR 바우처를 사고, 바우처에 적힌 WEST QR 이용 사이트에 등록한 뒤 이용 첫날 04:00 이후 '사용 시작'을 누르면 개찰구용 QR 코드가 나옵니다. 종이 티켓으로 바꿀 필요가 없고, 일본 국내 여행사, JR-WEST ONLINE TRAIN RESERVATION, 역에서는 살 수 없습니다. 외국 여권과 단기체재 자격이 필요하며 일본 국적자는 이용할 수 없습니다. ${R19_CHECKED} 확인.`,
  },
];

const tripPrepItems = [
  withKlookLocale(kansaiAreaPassSameDayPrep[0], LOCALE, {
    label: "교토·나라 당일 투어(기요미즈데라, 후시미 이나리, 나라 공원)",
    ctaLabel: "교토·나라 당일 투어 보기 →",
    why: "패스로 교토와 나라까지 JR은 탈 수 있지만, 게이한이나 긴테쓰는 탈 수 없습니다. 버스 투어 하나로 세 곳을 모두 예약할 수 있습니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayPrep[1], LOCALE, {
    label: "오사카 출발 히메지성 단체 버스 투어",
    ctaLabel: "히메지 당일 투어 보기 →",
    why: "히메지는 패스로 JR을 타고 갈 수 있는 구역 안에 있지만, 히메지성 일정을 직접 짜고 싶지 않다면 오사카 출발 단체 버스 투어가 대안입니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayPrep[2], LOCALE, {
    label: "JR 공항 특급 하루카 승차권(간사이 공항)",
    ctaLabel: "하루카 티켓 보기 →",
    why: "공항 이동일이 패스 유효 기간에 포함되지 않거나 JR을 공항 구간에만 탄다면, 패스와 비교해야 할 간사이 공항 승차권은 하루카 편도 승차권입니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayPrep[3], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "WEST QR 패스는 휴대폰에 표시하는 QR 코드입니다. 'Use ticket(티켓 사용)' 버튼을 누르는 것과 하루카 지정석 2회 예약 모두 온라인으로 하므로, 도착한 순간부터 모바일 데이터가 필요합니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayPrep[4], LOCALE, {
    label: "우메다 / 오사카역 주변 호텔",
    ctaLabel: "오사카역 주변 호텔 보기 →",
    why: "오사카역은 JR 서일본 신쾌속으로 교토, 고베, 히메지에 가는 주요 거점입니다. 다일권은 이런 도시 간 이동이 많을수록 이득입니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayPrep[5], LOCALE, {
    label: "교토역 주변 호텔",
    ctaLabel: "교토역 주변 호텔 보기 →",
    why: "교토역은 간사이 공항에서 오는 하루카의 종착역이므로, 이곳에 묵으면 패스로 타는 공항 구간을 갈아타지 않고 이동할 수 있습니다.",
  }),
];

// R18: three same-day cards under the main CTA (6.5% tour, 6.5% hotel, 20% eSIM).
const sameDayCards = [
  withKlookLocale(kansaiAreaPassSameDayCards[0], LOCALE, {
    kind: "당일 투어",
    label: "교토·나라 당일 투어(기요미즈데라, 후시미 이나리, 나라 공원)",
    ctaLabel: "교토·나라 당일 투어 보기 →",
    why: "가이드 동행 버스 투어를 예약하면 교토와 나라 공원을 한 번에 둘러볼 수 있고, JR 패스만으로 이동하기 어려운 관광지 사이의 버스·도보 구간도 포함됩니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayCards[1], LOCALE, {
    kind: "호텔",
    label: "교토역 주변 호텔",
    ctaLabel: "교토역 주변 호텔 보기 →",
    why: "교토역은 하루카의 종착역이자 JR 나라선의 출발역이므로, 패스로 자주 타는 두 노선을 숙소 가까이에서 이용할 수 있습니다.",
  }),
  withKlookLocale(kansaiAreaPassSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "WEST QR 패스는 스마트폰에 표시되는 QR 코드로 이용합니다. 도착 직후 'Use ticket(티켓 사용)'을 누르거나 하루카 지정석 2회를 예약하려면 모바일 데이터가 필요합니다.",
  }),
];
// The lower trip-prep block drops the three cards above so nothing is listed twice.
const lowerPrep = tripPrepItems.filter((p) => !sameDayCards.some((c) => c.url === p.url));

const tourPicks = [
  withKlookLocale(jrKansaiAreaPass3276, LOCALE, {
    title: "JR 서일본 간사이 패스(1~4일)",
    desc: "클룩에서 판매하는 간사이 패스입니다. 오사카, 교토, 고베, 나라, 히메지 일대의 JR 서일본 보통, 쾌속, 신쾌속 열차와 간사이 공항 하루카를 이용할 수 있습니다.",
  }),
  withKlookLocale(jrKansaiMiniPass, LOCALE, {
    title: "JR 간사이 미니 패스(3일)",
    desc: "하루카를 이용하지 않는 여행자를 위한 더 저렴한 3일권입니다. JR 서일본 쾌속, 보통 열차와 간사이 공항 쾌속만 이용할 수 있습니다.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "JR 간사이 패스" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows, lead }: { head: string[]; rows: ReactNode[][]; lead?: { label: string; text: ReactNode } }) {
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
            {lead && (
              <tr>
                <td className={styles.tdProvider} style={{ fontWeight: 700 }}>{lead.label}</td>
                <td className={styles.tdPrice} colSpan={head.length - 1} style={{ fontSize: "0.88rem" }}>{lead.text}</td>
              </tr>
            )}
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? undefined : { fontSize: "0.88rem" }}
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

export default function KoKansaiAreaPassPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  const [cmpLead, ...cmpRest] = compareRows;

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "WEST QR 간사이 패스(Kansai Area Pass)",
              description: DESC,
              brand: "JR West",
              currency: "JPY",
              lowPrice: 2700,
              highPrice: 6700,
              offerCount: 4,
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            JR 간사이 패스 1~4일권 가격, 하루카·신칸센 이용 범위, 간사이 공항–교토 왕복 본전 계산, 간사이 패스 구매와 QR
            사용법을 정리합니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "JR 서일본 공식 요금", "일정별 본전 계산"].map((t) => (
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
            <strong>JR 간사이 패스</strong>는 성인 <strong>1일 {QR_1_DAY}, 2일 ¥4,700, 3일 ¥5,500, 4일 {QR_4_DAY}</strong>
            (6~11세 어린이 반값)입니다(JR 서일본 한국어 공식 페이지, {R19_CHECKED} 확인). 하루카 편도 티켓으로 간사이
            공항–교토가 ¥2,700이므로 <strong>같은 날 왕복(¥5,400)이면 1일권이 ¥2,700 이득</strong>이고, 도착 다음 날 출국하는
            일정이면 2일권 ¥4,700이 편도 두 장보다 ¥700 저렴합니다. 하루카(자유석 무제한, 지정석 2회)와 교토, 오사카, 나라,
            고베의 JR 열차는 탈 수 있지만 <strong>신칸센</strong>, 지하철, 긴테쓰, 한큐, 게이한, 난카이는 탈 수 없고, 지금은
            종이형(2026년 9월 30일 판매 종료) 대신 스마트폰 QR 코드로 쓰는 WEST QR 간사이 패스로 판매됩니다.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>1일권</p>
                <p className={styles.verdictStatValue}>{QR_1_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>4일권</p>
                <p className={styles.verdictStatValue}>{QR_4_DAY}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>하루카</p>
                <p className={styles.verdictStatValue}>포함(지정석 2회)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>신칸센</p>
                <p className={styles.verdictStatValue}>이용 불가</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 서일본 간사이 패스</strong>는 성인 <strong>1일 {QR_1_DAY}</strong>, 2일 ¥4,700, 3일 ¥5,500,{" "}
              <strong>4일 {QR_4_DAY}</strong>입니다(6~11세 어린이는 절반. JR 서일본 WEST QR 간사이 패스, westjr.co.jp에서{" "}
              {CHECKED} 확인). <strong>간사이 공항과 덴노지, 신오사카, 교토 사이의 하루카</strong> 자유석(지정석 2회
              포함)과 오사카, 교토, 고베, 나라, 히메지 일대의 JR 서일본 신쾌속, 쾌속, 보통 열차를 무제한으로 탈 수
              있습니다. 신칸센, 그 밖의 특급, 오사카 메트로와 교토 지하철, 시내버스, 사철(한큐, 게이한, 긴테쓰,
              난카이)은 <strong>이용할 수 없습니다</strong>. <strong>간사이 공항에 도착해 교토로 가는 날</strong>에
              가장 이득입니다. 교토행 하루카 편도도 ¥2,700이므로 1일권 가격이 같고, 당일 다른 JR 열차도 추가 요금 없이
              이용할 수 있습니다. 종이 패스는 2026년 9월 30일에 판매가 끝났습니다. 산노미야까지는 패스로 갈 수 있어{" "}
              <Link href="/guides/attractions/arima-onsen-day-trip" style={linkStyle}>
                아리마 온천 당일치기(영어)
              </Link>
              에도 쓸 수 있지만, 산노미야에서 온천까지 가는 버스나 고베 지하철은 이용할 수 없습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 간사이 패스 보기 →
              </KlookLink>
              <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                대신 하루카 편도 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* P01 (5 Dec 2026): EsimCtaTop (Simbye first) moved here directly under the main CTA, before the first H2. */}
        <EsimCtaTop />

        {/* R01 (14 Dec 2026): "is it discontinued?" */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>판매 여부</span>
          <h2 className={styles.sectionTitle}>JR 간사이 패스는 판매가 끝났나요?</h2>
          <p className={styles.bodyText}>
            아닙니다. 끝난 것은 종이형뿐입니다. JR 서일본은 2026년 9월 30일에 종이형 간사이 패스 판매를 마쳤고, 같은 1~4일
            패스를 지금은 WEST QR 간사이 패스로 {QR_1_DAY}~{QR_4_DAY}에 판매합니다. 종이형보다 ¥100~¥300 저렴합니다.
          </p>
          <p className={styles.bodyText}>
            달라진 점은 사용 방식입니다. 해외 여행사에서 바우처로 사서 스마트폰의 QR 코드를 JR 개찰구에 찍으며, 역에서 교환할
            필요가 없습니다. {R01_CHECKED} 기준{" "}
            <a href={PASS_LIST_URL} target="_blank" rel="noopener noreferrer">JR 서일본 JR-WEST RAIL PASS 목록</a>에는
            종이형 패스가 없고,{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">WEST QR 간사이 패스 페이지</a>에 위 가격이
            나와 있습니다. 9월 30일 전에 산 종이형 패스는 유효 기간 동안 쓸 수 있습니다.
          </p>
        </section>

        {/* R01 (14 Dec 2026): four "Kansai pass" products in one table, CTA directly under it. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스 선택</span>
          <h2 className={styles.sectionTitle}>2026년에는 어떤 간사이 패스를 사야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            간사이 공항과 교토·오사카·나라 사이를 JR로 다닌다면 JR 간사이 패스(1일 {QR_1_DAY}~4일 {QR_4_DAY})입니다.
            나머지 세 상품은 더 넓은 JR 여행, 사철, 후불 결제용입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["패스", "이용 범위", "일수", "가격(성인)", "하루카", "이럴 때 구매"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>결론</td>
                    <td colSpan={5} className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>
                      간사이 공항 + 교토·오사카·나라의 JR만 → 간사이 패스. 하루카 없이 쾌속만 → 미니 패스. 사철 → KANSAI
                      RAILWAY PASS LITE. KANSAI ONE PASS는 패스가 아닙니다
                    </td>
                  </tr>
                  {[
                    ["JR 간사이 패스(WEST QR)", "간사이 공항, 오사카, 교토, 나라, 고베, 히메지, 와카야마 일대의 JR 서일본 일반 열차", "연속 1·2·3·4일", `${QR_1_DAY} · ¥4,700 · ¥5,500 · ${QR_4_DAY}`, "✓ 자유석 무제한, 지정석 2회", "간사이 공항으로 오가는 간사이 JR 여행"],
                    ["JR 간사이 미니 패스", "오사카, 교토, 고베, 나라 일대의 JR 쾌속·보통 열차", "연속 3일", "¥3,000", "✗ 별도 특급권 필요", "간사이 공항 쾌속으로 공항을 오가는 3일"],
                    ["KANSAI RAILWAY PASS LITE(간사이 스루 패스 후속)", "오사카 메트로와 사철(한큐, 한신, 게이한, 긴테쓰, 난카이). JR 불가", "연속 2·3일", "¥5,200 · ¥6,500(2027년 3월 31일까지, 온라인 전용)", "✗ JR 불가", "긴테쓰로 나라, 한큐로 아라시야마, 난카이로 난바"],
                    ["KANSAI ONE PASS", "패스가 아닌 충전식 IC 카드(운임을 그때그때 결제)", "—", "탈 때마다 결제. 2027년 3월까지 판매 종료", "하루카 승차권 아님", "구매 불필요 — ICOCA로 충분"],
                  ].map((r) => (
                    <tr key={r[0]}>
                      <td className={styles.tdProvider}>{r[0]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{r[1]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{r[2]}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{r[3]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{r[4]}</td>
                      <td style={{ fontSize: "0.88rem" }}>{r[5]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R01_ISO} — 공식 출처:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR 간사이 패스</a>,{" "}
            <a href={KR_MINI_URL} target="_blank" rel="noopener noreferrer">JR 서일본, JR간사이 미니 패스</a>,{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener noreferrer">스룻토 간사이, KANSAI RAILWAY PASS LITE</a>,{" "}
            <a href={KOP_NOTICE_URL} target="_blank" rel="noopener noreferrer">KANSAI ONE PASS 판매 종료 공지(2024년 12월 23일)</a>.
            JR 패스의 어린이(6~11세) 요금은 절반입니다. 미니 패스는 {R19_CHECKED}에 확인했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 WEST QR 간사이 패스 보기 →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하루카 편도 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* R18: the 6.5% tour and hotel and the 20% eSIM, directly under the main pass CTA. */}
        <KlookSameDayCards heading="간사이 패스와 함께 예약할 상품" cards={sameDayCards} locale={LOCALE} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>JR 간사이 패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            성인 기준 연속 1일 {QR_1_DAY}, 2일 ¥4,700, 3일 ¥5,500, 4일 {QR_4_DAY}이고, 6~11세 어린이는 정확히
            절반입니다. JR 서일본은 WEST QR 패스의 가격표를 하나만 공개하며, 판매처별 공식 가격은 따로 정하지 않습니다.
          </p>
          <Table
            head={["기간", "성인(WEST QR)", "어린이(6~11세)", "성인 1일 평균", "기존 종이 패스(성인)"]}
            lead={{
              label: "결론",
              text: `1일권(${QR_1_DAY})은 교토행 하루카 편도와 같은 가격이고, 4일권(${QR_4_DAY})은 1일당 ¥1,675로 가장 저렴합니다`,
            }}
            rows={priceRows.map((r) => [r.days, r.qrAdult, r.qrChild, r.perDay, r.oldAdult])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R19_ISO} — 공식 출처:{" "}
            <a href={KR_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR간사이 패스(한국어)</a>. 기존
            패스 가격 항목(JR 서일본: &quot;2026년 9월 30일 판매 종료&quot;)은 기존 가격과 구별할 수 있도록 함께 적었습니다.
            1일 평균 요금은 성인 패스 가격을 이용 일수로 나눈 금액입니다. 패스는 일본 시간으로 시작일 04:00부터 마지막 날 24:00까지,
            연속된 기간 동안 이용할 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 JR 간사이 패스 보기 →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하루카 편도 티켓 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
            구매 전에 운임표에 나오지 않는 두 가지를 상품 페이지에서 확인하세요. 바우처의 교환 가능 기간이 항공편
            날짜와 맞는지, 그리고 판매처의 환불 조건입니다. &quot;Use ticket(티켓 사용)&quot; 버튼을 누른 뒤에는 JR 서일본이 환불하지
            않습니다.
          </p>
          <KlookTripPrep
            label="같은 여행에 함께 예약"
            heading="간사이 패스와 함께 무엇을 예약할까요?"
            intro="패스로 도시 간 이동을 해결할 수 있습니다. 그 밖에는 패스로 탈 수 있는 JR 노선 가까이의 숙소, 나라나 히메지로 가는 가이드 동행 당일 투어, QR 코드 이용에 필요한 모바일 데이터를 준비하면 됩니다. 가격은 적지 않았으니 각 상품 페이지에서 현재 가격을 확인하세요."
            items={lowerPrep}
          />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스와 개별 승차권 비교</span>
          <h2 className={styles.sectionTitle}>내 여행 일정에 간사이 패스를 쓰면 교통비를 아낄 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하루카로 교토에 도착하는 날이나 히메지까지 가는 날은 이득이고, 오사카–교토나 오사카–나라 왕복만 하는 날은
            이득이 아닙니다. JR 서일본 운임으로 간사이 공항 → 교토 → 나라 → 오사카 → 간사이 공항 3일 일정의 개별 승차권
            합계는 ¥6,620, 패스 3일권은 ¥5,500입니다.
          </p>
          <Table
            head={["일정", "개별 승차권 합계(성인)", "패스", "결과"]}
            lead={{
              label: "결론",
              text: "교토 도착, 히메지 당일치기, 도시 간 이동이 많은 3~4일 일정이라면 패스를 사고, 오사카–교토나 오사카–나라 왕복 일정만 있다면 사지 마세요",
            }}
            rows={itineraryRows.map((r) => [r.plan, r.singles, r.pass, r.result])}
          />
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            JR 편도 승차권 요금은 얼마인가요?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            JR 서일본 일반 열차의 성인 운임은 오사카–교토 ¥580, 교토–나라 ¥720, 오사카–히메지 ¥1,460이고, 간사이
            공항–교토 하루카 편도는 ¥2,700입니다.
          </p>
          <Table
            head={["구간", "성인 편도", "간사이 패스 이용"]}
            lead={{ label: "결론", text: "아래 구간은 모두 JR 일반 열차나 하루카로 패스를 쓸 수 있습니다. 신칸센은 이용할 수 없습니다" }}
            rows={fareRows.map((r) => [r.route, r.fare, r.onPass])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO} — 공식 출처:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR 간사이 패스</a>,{" "}
            <a href={HARUKA_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR HARUKA One-way Ticket</a>
            (2026년 11월 1일 이후 판매분),{" "}
            <a href={FARE_PDF_URL} target="_blank" rel="noopener noreferrer">JR 서일본, 게이한신 지역 운임표(특정 운임, 2025년 4월 1일부터)</a>,{" "}
            <a href={HIMEJI_FARE_URL} target="_blank" rel="noopener noreferrer">JR 서일본 보도자료, 2026년 2월 25일(오사카–히메지 ¥1,460)</a>.
            오사카역–나라 구간은 특정 운임 목록에 없어 나라행 운임은 덴노지 출발 기준으로 적었습니다. 운임은 성인 일반 승차권
            기준이며 어린이는 절반입니다.
          </p>
          {/* R19 (19 Dec 2026): round trips from Osaka vs the 1-day pass. */}
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            오사카에서 교토·나라·고베·간사이 공항을 왕복하면 며칠권이 이득인가요?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            오사카에서 교토(¥580), 나라(¥510), 고베(¥420)를 왕복하는 것만으로는 1일권 {QR_1_DAY}을 넘지 않습니다. 1일권은
            히메지 왕복(¥2,920)이나 하루카로 간사이 공항–교토를 오가는 날, 또는 공항 이동과 도시 간 왕복이 겹치는 날에
            이득입니다(예: 간사이 공항 → 오사카 ¥1,900 + 오사카–교토 왕복 ¥1,160 = ¥3,060으로 1일권보다 ¥360 비쌈).
          </p>
          <Table
            head={["구간", "성인 편도", "왕복", "1일권(¥2,700)과 비교"]}
            lead={{
              label: "결론",
              text: "오사카 기점 교토·나라·고베 왕복 하나로는 개별 승차권이 쌉니다. 히메지까지 가거나 하루카 공항 구간이 들어가는 날에 패스를 쓰세요",
            }}
            rows={osakaRoundRows.map((r) => [r.route, r.single, r.round, r.verdict])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R19_ISO} — 공식 출처:{" "}
            <a href={FARE_PDF_URL} target="_blank" rel="noopener noreferrer">JR 서일본, 게이한신 지역 특정 운임표(별지 4)</a>,{" "}
            <a href={HIMEJI_FARE_URL} target="_blank" rel="noopener noreferrer">JR 서일본 보도자료(오사카–히메지 ¥1,460)</a>,{" "}
            <a href={KR_HARUKA_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR HARUKA 편도 티켓(한국어)</a>,{" "}
            <a href={KR_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">WEST QR간사이 패스(한국어)</a>. 같은 날
            오사카 → 교토 → 나라 → 덴노지(¥580 + ¥720 + ¥510 = ¥1,810)처럼 돌아도 1일권보다 ¥890 저렴합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 간사이 패스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>간사이 패스란 무엇인가요?</h2>
          <p className={styles.bodyText}>
            JR 서일본의 지역 패스 중 이용 범위가 가장 좁고 가격이 가장 저렴한 패스이며, 간사이를 처음 여행하는 사람 대부분에게 필요한
            패스입니다. 연속 1~4일 동안 JR 서일본의 일반 열차(보통, 쾌속, 신쾌속)를 무제한으로 탈 수 있고, JR 서일본은
            이용 구역을 <strong>오사카, 교토, 고베, 나라, 히메지, 와카야마, 오쓰, 쓰루가, 이가우에노</strong> 일대로
            안내합니다. 여기에 일반 교통 IC 카드로는 받을 수 없는 혜택이 하나 더 있습니다. 간사이 공항 특급 하루카의
            자유석은 무제한으로, 일반실 지정석은 2회 이용할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            2026년에는 가격보다 중요한 변화가 있습니다. JR 서일본의 페이지에는 간사이 패스의 판매가{" "}
            <strong>2026년 9월 30일로 종료</strong>되었고, 그 전에 산 패스는 유효 기간 동안 계속 쓸 수 있다고
            나와 있습니다. 패스 자체가 없어진 것은 아니며, <strong>WEST QR 간사이 패스</strong>로 바뀌었습니다. 이용 기간은
            기존과 같은 1~4일이며, 온라인으로 등록한 뒤 개찰구에서 QR 코드를 스캔하는 방식으로 바뀌었고 가격은 조금 낮아졌습니다. 예전
            가이드에서 1일 ¥2,800이라고 적혀 있다면 현재는 적용되지 않는 가격입니다.
          </p>
        </section>

        {/* R04 (4 Dec 2026): the area map, as a table of the lines on JR West's own map image. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 구역 지도</span>
          <h2 className={styles.sectionTitle}>JR 간사이 패스로 어디까지 갈 수 있나요? (지도)</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            간사이 공항, 오사카, 교토, 나라, 고베, 히메지, 와카야마는 모두 이용 구역 안에 있고, 아라시야마, 후시미 이나리,
            우지, 유니버설 스튜디오 재팬이 있는 유니버설시티역도 구역 안입니다. JR 서일본의 지도에서 이용 구역은 서쪽으로
            히메지, 북쪽으로 가메오카와 나가하마, 남쪽으로 와카야마까지이며, 오카야마, 기노사키 온천, 아마노하시다테는 구역
            밖입니다.
          </p>
          <Table
            head={["방면 / 노선", "JR 서일본 지도에 표시된 역", "갈 수 있는 관광지"]}
            lead={{ label: areaRows[0].edge, text: areaRows[0].stations }}
            rows={areaRows.slice(1).map((r) => [r.edge, r.stations, r.sights])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO} — 공식 출처:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR 간사이 패스</a>
            (페이지 상단의 이용 구역 지도). 표의 역은 JR 서일본이 간략 지도에 표시한 역입니다. 작은 역은 그 역이 있는
            노선을 공식 지도에서 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>간사이 패스 vs 와이드 패스 vs 미니 패스</span>
          <h2 className={styles.sectionTitle}>간사이 패스와 와이드 패스는 무엇이 다른가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            범위와 신칸센이 다릅니다. 간사이 패스(1~4일 {QR_1_DAY}~{QR_4_DAY})는 간사이 공항·오사카·교토·나라·고베·히메지의
            JR과 하루카만 타고, 와이드 패스(연속 5일 ¥12,000)는 오카야마까지 산요 신칸센과 기노사키 온천·아마노하시다테
            방면 특급까지 탑니다. 와이드 패스의 이용 구역과 본전 계산은{" "}
            <Link href={WIDE_KO_ROUTE} style={linkStyle}>
              간사이 와이드 패스
            </Link>{" "}
            가이드에 따로 정리했습니다.
          </p>
          <Table
            head={["패스", "가격(성인)", "일수", "이용 범위", "하루카", "신칸센", "이럴 때"]}
            lead={{
              label: "결론",
              text: "교토·오사카·나라·고베·히메지와 간사이 공항만 → 간사이 패스. 오카야마·기노사키 온천·아마노하시다테 → 와이드 패스. 하루카를 안 타는 3일 → 미니 패스",
            }}
            rows={vsWideRows.map((r) => [r.option, r.price, r.days, r.area, r.haruka, r.shinkansen, r.who])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R19_ISO} — 공식 출처:{" "}
            <a href={KR_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR간사이 패스</a>,{" "}
            <a href={KR_WIDE_URL} target="_blank" rel="noopener noreferrer">JR 서일본, 간사이 와이드 패스</a>,{" "}
            <a href={KR_MINI_URL} target="_blank" rel="noopener noreferrer">JR 서일본, JR간사이 미니 패스</a>. 어린이(6~11세)는
            모두 반값입니다. 간사이 패스는 QR 코드라 교환이 없고 04:00부터, 와이드·미니 패스는 교환권을 여권과 함께 실물
            패스로 바꾸며 00:00부터 유효합니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            간사이 패스로 고른다면 숙소는 하루카가 서는 역 가까이가 편합니다. 오사카역(교토·고베·히메지행 JR 신쾌속) 또는
            교토역(하루카 종착역, JR 나라선) 주변 호텔, 그리고 도착하자마자 QR 코드를 띄울 eSIM입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={klookFor(osakaStayAreas[0].url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              오사카역 주변 호텔 →
            </KlookLink>
            <KlookLink href={klookFor(kyotoStayAreas[0].url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              교토역 주변 호텔 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩 일본 eSIM →
            </KlookLink>
          </div>
          <Stay22Map place="kyotoStation" />
          <p className={styles.bodyText} style={{ fontSize: "0.88rem" }}>
            <Link href="/guides/attractions/himeji-castle-day-trip" style={linkStyle}>
              히메지성 당일치기(영어)
            </Link>
            의 목적지는 간사이 패스 이용 구역의 끝에 있고,{" "}
            <Link href="/ko/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>
              아마노하시다테 이네 후나야 당일치기
            </Link>
            는 간사이 패스 구역 밖입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 가능 여부</span>
          <h2 className={styles.sectionTitle}>간사이 패스로 하루카·신칸센을 탈 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하루카는 탈 수 있고 신칸센은 탈 수 없습니다. JR 서일본 한국어 페이지는 하루카 자유석 무제한·일반실 지정석 2회를
            안내하면서 &quot;추가 요금을 결제해도 신칸센에 승차할 수 없다&quot;고 적고 있습니다({R19_CHECKED} 확인).
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            나라도 갈 수 있습니다. 간사이 공항의 하루카와, 교토에서 JR 나라선(편도 ¥720) 또는
            덴노지에서 야마토지선(¥510)으로 가는 JR 나라역까지 이용할 수 있습니다. 긴테쓰나라로 가는 긴테쓰, 신칸센,
            지하철은 탈 수 없습니다. 하루카 외에는 JR 교토선,
            고베선, 나라선, 야마토지선, 간사이 공항선의 JR 서일본 일반 열차(신쾌속, 쾌속, 보통)만 이용할 수 있고, 그 밖의
            특급, 버스, 사철은 이용할 수 없습니다. 이 패스의 구매 여부는 이용할 수 있는 것보다 이용할 수 없는 것에 따라
            정해지는 경우가 많습니다.
          </p>
          <Table
            head={["교통수단", "이용 가능 여부", "상세 안내"]}
            lead={{ label: "결론", text: LINE_LEAD }}
            rows={lineRows.map((r) => [r.service, r.allowed, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R19_ISO} — 공식 출처:{" "}
            <a href={KR_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR간사이 패스(한국어)</a>
            (이용 열차/좌석 타입 표). 패스로 이용할 수 없는 시내 교통수단은{" "}
            <Link href="/guides/transport/osaka-transportation" style={linkStyle}>
              오사카 교통 가이드(영어)
            </Link>
            와{" "}
            <Link href="/ko/guides/transport/kyoto-transportation" style={linkStyle}>
              교토 교통 가이드
            </Link>
            를 보세요. 두 가이드 모두 패스와 함께 필요한 지하철, 버스,{" "}
            <Link href="/ko/guides/transport/ic-cards-japan" style={linkStyle}>
              IC 카드
            </Link>{" "}
            선택지를 정리했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>공항에서 패스 이용하기</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 간사이 패스로 하루카를 어떻게 타나요?</h2>
          <p className={styles.bodyText}>
            JR 개찰구에서 QR 코드를 스캔하고 하루카에 타면 됩니다. 간사이 공항과 덴노지, 신오사카, 교토 사이의 하루카
            자유석은 횟수 제한 없이, 일반실 지정석은 2회 이용할 수 있습니다(그린카는 추가 요금).
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem" }}>간사이 패스로 신칸센을 탈 수 있나요?</h3>
          <p className={styles.bodyText}>
            탈 수 없습니다. JR 서일본은 이 패스가 &quot;추가 요금을 내더라도 신칸센에는 이용할 수 없다&quot;고
            안내합니다. 신칸센을 이용할 수 있는 간사이 지역 패스는 간사이 와이드 패스이며, 신오사카와 오카야마 사이의 산요 신칸센
            지정석을 이용할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            도착하는 날 04:00 이후 &quot;Use ticket(티켓 사용)&quot; 버튼을 누르고, 간사이 공항의 JR 개찰구에서 QR 코드를 스캔한
            뒤 <strong>덴노지</strong>, <strong>신오사카</strong>, <strong>교토</strong>행 하루카를 타세요. 패스
            유효일이라도 신오사카에서 교토까지 신칸센을 타려면 별도 티켓이 필요합니다. 히로시마까지 신칸센 구간이
            있다면{" "}
            <Link href="/guides/transport/kansai-hiroshima-area-pass" style={linkStyle}>
              간사이 히로시마 패스(영어)
            </Link>
            가 신칸센을 포함하는 패스입니다. 두 패스 중 어느 것을 고를지는 히로시마까지 가는지에 따라 정해집니다.
          </p>
          <p className={styles.bodyText}>
            지정석 2회는 여행 가방을 들고 이동하는 날에 쓰세요. JR 서일본에 따르면 지정석은 승차 30일 전부터 WEST-QR
            웹사이트에서 예약하며, 열차 안, 승차권 발매기, 매표소에서는 예약할 수 없습니다. 출발 전에 예약해 두세요.{" "}
            {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            난바와 도톤보리 방면으로 간다면 하루카는 맞지 않습니다. 그 방면으로 가는 난카이 노선은 이 패스로 탈 수 없습니다.{" "}
            <Link href="/ko/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              하루카와 난카이 라피트 비교
            </Link>
            는 두 열차를 운임이 아니라 목적지 기준으로 비교하고,{" "}
            <Link href="/ko/guides/transport/osaka-airport-transfer" style={linkStyle}>
              오사카 공항 이동 가이드
            </Link>
            는 이타미 공항까지 다룹니다. 공항 이동에 이 패스가 맞는지는 숙소 위치에 따라 달라집니다. 난바에 묵는다면
            저녁에는{" "}
            <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              도톤보리 리버크루즈
            </Link>
            (성인 ¥2,000, 약 20분)도 걸어서 갈 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하루카가 포함된 간사이 패스 보기 →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하루카 편도 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* R04 (4 Dec 2026): Kansai Thru Pass status, read off Surutto KANSAI. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>간사이 스루 패스</span>
          <h2 className={styles.sectionTitle}>간사이 스루 패스는 2026년에도 판매하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            판매하지 않습니다. 스룻토 간사이(Surutto KANSAI)는 2024년 2월 22일, KANSAI THRU PASS가 2023 회계연도
            판매분으로 판매를 마쳤다고 발표했습니다. 현재 판매 중인 사철 패스는 KANSAI RAILWAY PASS LITE이며, 성인 2일
            ¥5,200, 3일 ¥6,500입니다(온라인 전용, 2026년 10월 1일~2027년 3월 31일 판매). 두 패스 모두 JR은 이용할 수
            없으므로, 간사이 공항에서 하루카를 타려면 JR 간사이 패스를 사야 합니다. JR 간사이 패스는 지금도 판매 중이며,
            판매가 끝난 것은 2026년 9월 30일에 종료된 종이 패스뿐입니다.
          </p>
          <Table
            head={["패스", "판매 상황", "가격(성인)", "이용 범위"]}
            lead={{ label: thruRows[0].pass, text: thruRows[0].status }}
            rows={thruRows.slice(1).map((r) => [r.pass, r.status, r.price, r.covers])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO} — 공식 출처:{" "}
            <a href={THRU_END_URL} target="_blank" rel="noopener noreferrer">
              스룻토 간사이 보도자료, 2024년 2월 22일(KANSAI THRU PASS 판매 종료)
            </a>
            ,{" "}
            <a href={KRP_LITE_URL} target="_blank" rel="noopener noreferrer">
              스룻토 간사이, KANSAI RAILWAY PASS LITE
            </a>
            ,{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
              JR 서일본, WEST QR 간사이 패스
            </a>
            . LITE 패스는 연속된 날짜에 이용하며, 2027년 3월 31일까지 이용을 시작해야 합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 JR 간사이 패스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>간사이 패스 대신 쓸 수 있는 다른 교통 패스가 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            JR과 하루카를 이용하는 간사이 여행이라면 간사이 패스를 사세요. 긴테쓰 레일 패스는 긴테쓰로 가는 나라 여행에 맞고,
            간사이 히로시마 패스는 신칸센으로 서쪽까지 가는 여행에 맞으며, KANSAI ONE PASS는 패스가 아니라 IC
            카드입니다.
          </p>
          <Table
            head={["선택지", "가격(성인)", "이용 범위", "이럴 때 선택"]}
            lead={{ label: cmpLead.option, text: `${cmpLead.covers}. ${cmpLead.pick}` }}
            rows={cmpRest.map((r) => [r.option, r.price, r.covers, r.pick])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: JR 서일본의 간사이 패스, 하루카 편도, 간사이 미니 패스, 간사이 와이드 패스, 간사이 히로시마 패스
            페이지(westjr.co.jp)와 KANSAI ONE PASS 공지는 {CHECKED_ISO}, 긴테쓰(kintetsu.co.jp/foreign/english/ticket/)는{" "}
            {R04_CHECKED}, 전국 JR 패스(japanrailpass.net)와 오사카 주유패스 공식 사이트는 {PREV_CHECKED}. 나라가 주요 일정이라면{" "}
            <Link href="/ko/guides/transport/kintetsu-rail-pass" style={linkStyle}>
              긴테쓰 레일 패스 가이드
            </Link>
            에서 긴테쓰 패스가 개별 승차권보다 나은 경우를 계산했고, 오사카 안에서 보내는 하루라면{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              오사카 주유패스 가이드(영어)
            </Link>
            가 간사이 패스로 대신할 수 없는 시내 교통 패스를 다룹니다. 어떤 JR 패스도 유니버설 스튜디오 재팬 입장권은
            포함하지 않으며, 유니버설 스튜디오 재팬 방문 당일에 필요한 스튜디오 패스와 익스프레스 패스 4·7의 차이는{" "}
            <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              유니버셜 익스프레스 패스 가격·종류 가이드
            </Link>
            에 정리했습니다. 기노사키 온천으로 갈 때 간사이 패스로는 특급 고노토리를 탈 수
            없고, 와이드 패스에는 고노토리 지정석이 포함됩니다.{" "}
            <Link href="/guides/attractions/kinosaki-onsen-day-trip" style={linkStyle}>
              기노사키 온천 당일치기 가이드(영어)
            </Link>
            에 오사카에서 출발하는 특급 고노토리 운행 시간을 정리했습니다. 하루카 편도 티켓은 단기 체재로 입국하는 외국 여권
            소지자를 위한 할인 편도이며, 위 운임은 JR 서일본이 운임을 올린 2026년 11월 1일 이후 판매분에 적용됩니다.
            이제 교토행 편도와 1일권 가격이 같습니다. 전국 패스의 값을 회수하는 기준은{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={linkStyle}>
              JR 패스 가이드
            </Link>
            에서 확인하세요. 도쿄에서 출발해 가나자와를 거쳐 간사이로 오는 여행이라면{" "}
            <Link href="/ko/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              호쿠리쿠 아치 패스
            </Link>
            {" "}7일권으로 호쿠리쿠 신칸센과 선더버드, 하루카를 모두 탈 수 있습니다. 간사이 패스와 간사이 와이드 패스로는 갈 수 없는 히로시마는{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" style={linkStyle}>
              오사카–히로시마 신칸센 가이드(영어)
            </Link>
            에서 JR 서일본 간사이 히로시마 패스와 개별 승차권을 비교합니다. ICOCA &amp; HARUKA는 확인 당시 JR 서일본의
            영문 페이지에 가격이 없어 비교에서 제외했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스를 사면 교통비를 아낄 수 있을까?</span>
          <h2 className={styles.sectionTitle}>교토와 오사카 여행에 간사이 패스를 사는 게 이득인가요?</h2>
          <p className={styles.bodyText}>
            간사이 공항으로 들어와 교토와 오사카 사이를 JR로 이동한다면 이득이고, 한 도시에서 지하철로만 다닌다면
            이득이 없습니다. 1일 일정 예시(간사이 공항에서 교토)에서는 하루카 편도가 ¥2,700으로 1일권과 같습니다. 3일
            일정 예시(교토 도착, 오사카 출발)에서는 편도 두 장이 ¥4,600, 3일권이 ¥5,500이므로 그 사이에 다른 JR 운임이
            ¥900 이상이면 패스 값을 회수할 수 있습니다.
          </p>
          <div style={{ marginBottom: "1rem" }}>
            <Table
              head={["일정", "하루카 편도 합계", "같은 기간의 패스 요금", "결과"]}
              lead={{
                label: "결론",
                text: "교토로 도착하거나 공항 왕복 이동일이 모두 패스 유효 기간에 포함되면 패스를 사고, JR을 덴노지나 오사카까지 공항 구간에만 탄다면 사지 마세요",
              }}
              rows={breakEvenRows.map((r) => [r.trip, r.singles, r.pass, r.result])}
            />
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {CHECKED_ISO} — 공식 출처:{" "}
            <a href={HARUKA_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본, WEST QR HARUKA One-way Ticket</a>
            (2026년 11월 1일 이후 판매분 성인 운임),{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">WEST QR 간사이 패스</a>. 편도 티켓이므로
            왕복은 두 장이고, 공항 왕복 일정이 모두 연속된 유효 기간에 포함될 때만 돌아가는 공항 이동에도 패스를 쓸 수 있습니다. 나머지를
            채울 교토–오사카, 오사카–나라, 오사카–히메지 구간의 운임은 여기에 적지 않았으니, JR 서일본의 운임
            검색에서 실제 이용할 역 기준으로 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem", marginBottom: "1.5rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              패스가 이득이라면 간사이 패스 확인 →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              편도가 더 낫다면 하루카 티켓 확인 →
            </KlookLink>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["일정", "판단", "이유"]} rows={worthRows.map((r) => [r.plan, r.verdict, r.why])} />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            운임표에 나오지 않는 두 가지는 이 페이지가 아니라 상품 페이지에서 확인하세요. 여행 날짜에 판매되는 패스가
            QR 코드인지 일본에서 교환하는 교환권인지, 그리고 취소 조건입니다. 패스는 직접 정한 연속 날짜에만 쓸 수
            있으므로 취소 조건이 중요합니다. 바우처는 특정 날짜가 아니라 교환 가능 기간을 기준으로 판매되는 경우가
            많으니, 그 기간이 항공편과 맞는지 구매 전에 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              간사이 패스 확인 →
            </KlookLink>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              하루카 편도 티켓과 비교 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스 값을 회수하는 기준</span>
          <h2 className={styles.sectionTitle}>어떤 일정이면 패스 값을 회수할 수 있나요?</h2>
          <p className={styles.bodyText}>
            여행자가 비교해야 할 대상은 일반 운임이 아니라 할인된 <strong>하루카 편도 승차권</strong>입니다. JR
            서일본이 외국 여권 소지자에게 판매하는 공식 공항행 편도 승차권 중 가장 저렴한 상품입니다.{" "}
            <strong>2026년 11월 1일</strong> 이후 판매분은 덴노지 ¥1,600, 오사카 / 신오사카 ¥1,900, 교토 ¥2,700,
            고베 ¥2,300, 나라 ¥2,200입니다. 패스는 이 금액보다 저렴해야 합니다.
          </p>
          <p className={styles.bodyText}>
            <strong>교토 도착, 1일권({QR_1_DAY}).</strong> 교토행 편도 승차권이 ¥2,700으로 패스 가격과 같습니다. 공항 이동에
            추가로 내는 금액이 없고, 당일 교토–나라나 교토–오사카 이동을 포함한 JR 열차를 추가 요금 없이 이용할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>간사이 4일, 4일권({QR_4_DAY}).</strong> 간사이 공항으로 입국해 간사이 공항으로 출국하는 일정입니다. 교토 도착
            ¥2,700과 오사카 출발 ¥1,900, 공항 이동만으로 패스 가격 {QR_4_DAY} 중 ¥4,600에 해당합니다. 나머지 ¥2,100은 4일 동안의 도시 간
            이동(교토–나라, 오사카–고베, 오사카–히메지) 운임으로 채워야 하며, 이 구간을 JR로 이동한다면 이 금액을 충분히 넘습니다. 그
            기간에 한 도시 안에서 지하철만 탄다면 <em>채울 수 없습니다</em>. 패스로 탈 수 없기 때문입니다. 오사카 시내만
            관광하는 날에는{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 패스(엔조이 에코 카드)
            </Link>
            로 하루 동안 지하철과 시내버스를 이용할 수 있습니다. 오사카에서 하루를 보내는 5일 여행이라면 마지막 3일에
            3일권을 쓰는 편이 4일권보다 저렴합니다. 일차별 교통비 계산은{" "}
            <Link href="/guides/attractions/kansai-5-day-itinerary" style={linkStyle}>
              간사이 5일 일정(영어)
            </Link>
            에 있습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>패스를 사도 이득이 없는 경우.</strong> 패스 기간 중간에 쓰지 않는 날이 있는 여행, 나라는 긴테쓰로, 아라시야마는
            한큐로 가는 여행, 도쿄까지 신칸센 구간이 있는 여행입니다. 세 경우 모두 패스로 교통비를 아낄 수 없습니다. 도쿄 구간 요금은{" "}
            <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              도쿄 오사카 신칸센
            </Link>{" "}
            가이드에 있습니다.
            운임은 {CHECKED}에 확인했습니다. 하루만 다녀온다면{" "}
            <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" style={linkStyle}>
              오사카 출발 교토·나라 당일 투어(영어)
            </Link>
            에 버스가 포함되어 있어 그날은 철도 패스가 필요 없습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>다른 상품</span>
          <h2 className={styles.sectionTitle}>간사이 패스와 간사이 원 패스는 어떻게 다른가요? 원 패스는 판매가 끝났나요?</h2>
          <p className={styles.bodyText}>
            순차적으로 판매가 종료되고 있으며, 애초에 간사이 패스 같은 JR 철도 패스가 아니었습니다. KANSAI ONE PASS는 외국인 관광객용 충전식 교통 IC
            카드입니다. 2024년 12월 23일 공동 공지에서 JR 서일본, 한큐, 긴테쓰, 게이한, 난카이, 한신, 오사카 메트로,
            오사카 시티 버스, 교토시와 고베시 교통국은 2025년 11월 1일부터 각 회사의 카드 재고가 소진되는 대로 판매를
            종료하고, 2026 회계연도 말(2027년 3월)까지 판매를 모두 종료한다고 밝혔습니다.
          </p>
          <p className={styles.bodyText}>
            같은 공지에 따르면 이미 산 카드는 충전식 IC 카드로 계속 쓸 수 있고, 상점과 관광지 혜택은 2026 회계연도
            말에 종료됩니다. 공지에는 후속 카드에 대한 안내가 없으며, 판매 종료 이유로 외국인 관광객용 KANSAI MaaS 전자 티켓의 보급을
            제시했습니다. 이 카드는 처음부터 간사이 패스를 대신하는 상품이 아니었습니다. IC 카드는 탈 때마다 운임을
            내는 방식이고, 패스는 그 운임을 대신하는 방식입니다. 탈 때마다 결제하는 방식이라면 ICOCA로도 충분합니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO} — 공식 출처:{" "}
            <a href={KOP_NOTICE_URL} target="_blank" rel="noopener noreferrer">
              2024년 12월 23일 공동 공지(JR 서일본, 한큐, 긴테쓰, 게이한, 난카이, 한신, 오사카 메트로 등), hanshin.co.jp
            </a>
            .
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>구매 방법</span>
          <h2 className={styles.sectionTitle}>간사이 패스는 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            출발 전에 해외 여행사에서 WEST QR 바우처를 사며, 종이 티켓으로 교환할 필요는 없습니다. JR 서일본 한국어 페이지는
            일본 국내 여행사와 JR-WEST ONLINE TRAIN RESERVATION에서는 살 수 없다고 안내합니다({R19_CHECKED} 확인). 간사이
            미니 패스와 와이드 패스는 방식이 달라, 해외에서 산 전자 교환권을 일본에서 여권과 함께 제시해 실물 패스로 바꿉니다(미니
            패스는 발행 후 3개월 이내 교환, 와이드 패스는 JR-WEST ONLINE TRAIN RESERVATION 예약 후 역 수령도 가능).
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>클룩 등 해외 여행사에서 바우처를 삽니다.</li>
            <li>바우처에 안내된 WEST-QR 이용 사이트에서 바우처 정보를 등록합니다.</li>
            <li>같은 사이트에서 승차 30일 전부터 하루카 지정석을 2회 예약할 수 있습니다.</li>
            <li>첫날 04:00 이후 &quot;Use ticket(티켓 사용)&quot; 버튼을 누르고 개찰구에서 QR 코드를 스캔합니다.</li>
          </ol>
          <p className={styles.bodyText}>
            &quot;Use ticket&quot;을 누르기 전의 변경과 환불은 패스를 구매한 여행사를 통해 진행하며, 여행사가 별도 수수료를 부과할 수
            있습니다. &quot;Use ticket&quot;을 누른 뒤에는 지연이나 운휴가 있어도 JR 서일본이 환불하지 않습니다.
            인터넷에 연결된 스마트폰이 필요합니다(동행자의 스마트폰에 QR 코드를 표시해도 됩니다). 외국 정부가 발급한 여권과
            단기체재 자격이 있어야 하며, 일본 국적자는 이용할 수 없습니다. 2026년 9월 30일까지 판매된 구 종이 패스는
            JR 서일본 역에서 교환권을 실물 패스로 바꾸는 방식이었습니다.{" "}
            <a href={KR_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR 서일본 한국어 페이지</a>에서 {R19_CHECKED}에
            확인했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              간사이 패스 바우처 구매 →
            </KlookLink>
          </div>
        </section>

        {/* R04 (4 Dec 2026): Next step after where-to-buy — the WEST QR pass needs a phone online at every gate. */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>간사이 패스 다음에는 무엇을 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            도착하기 전에 모바일 데이터를 준비하세요. JR 서일본은 WEST-QR 티켓을 쓰려면 인터넷에 연결된 스마트폰이
            필요하다고 안내하며, 간사이 공항 개찰구에서 &quot;Use ticket(티켓 사용)&quot;을 누르고 QR 코드를 보여 줘야 합니다.
          </p>
        </section>
        <BookingEsimCard lead="WEST QR 패스는 JR 개찰구마다 휴대폰으로 보여 줘야 하므로, 출국 전에 데이터를 준비해 두세요." />

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="JR 간사이 패스 관련 자주 묻는 질문" />

        <KlookTourPicks
          heading="간사이 지역 철도 패스 2종 비교"
          intro="두 상품 모두 위에서 설명한 JR 서일본 패스이며, 클룩의 한국어 결제 페이지에서 구매할 수 있습니다. 간사이 패스에는 하루카가 포함되고, 미니 패스는 더 저렴하지만 하루카가 포함되지 않습니다. 날짜별 현재 가격은 상품 페이지에서 확인하세요."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "기노사키 온천 당일치기(2026): 오사카 출발, 온천 패스, 료칸(영어)" },
            { href: "/guides/attractions/kumano-kodo-tour", title: "구마노 고도 투어(2026): 당일 투어, 나카헤치, 걷는 거리(영어)" },
            { href: "/ko/guides/attractions/amanohashidate-ine-day-trip", title: "아마노하시다테 이네 후나야 당일치기 2026: 교토 출발 투어와 열차" },
            { href: "/guides/attractions/hiroshima-peace-memorial-tours", title: "히로시마 평화기념공원 투어: 가이드, 자료관, 티켓(영어)" },
            { href: "/ko/guides/transport/kintetsu-rail-pass", title: "긴테쓰 레일 패스 2026: 1일, 2일, 5일권 가격과 살 만할까" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "오사카·교토 3일 일정(2026): 일차별 코스와 예약(영어)" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "히메지성 당일치기(2026): 입장료 ¥2,500과 운영 시간(영어)" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "오사카 출발 교토·나라 당일 투어(2026): 어떤 투어를 예약할까(영어)" },
            { href: "/guides/attractions/kobe-day-trip-from-osaka", title: "오사카 출발 고베 당일치기(2026): 경로, 고베 소고기, 하루 일정(영어)" },
            { href: "/ko/guides/transport/haruka-vs-nankai-rapit", title: "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간" },
            { href: "/ko/guides/transport/osaka-airport-transfer", title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
            { href: "/ko/guides/transport/kyoto-transportation", title: "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스" },
            { href: "/ko/guides/transport/osaka-to-kyoto", title: "오사카에서 교토 가는 법 2026: 한큐·JR·게이한 비교" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 교통 가이드(2026): 지하철, 열차, IC 카드(영어)" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 가격, 살 만한지, 구매 방법" },
            { href: "/ko/guides/transport/osaka-metro-pass", title: "오사카 메트로 1일권 2026: 엔조이 에코 카드 ¥820, 살 만할까" },
            { href: "/ko/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스 혜택 2026: 가격·무료 시설·본전 계산" },
            { href: "/guides/attractions/nara-day-trip", title: "나라 당일치기(2026): 오사카, 교토 출발과 도다이지 입장료(영어)" },
            { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "히로시마·미야지마 당일치기(2026): 하루면 충분할까(영어)" },
            { href: "/guides/attractions/things-to-do-osaka", title: "오사카에서 즐길 거리(2026): 주유패스가 이득인 곳과 아닌 곳(영어)" },
            { href: "/guides/attractions", title: "일본에서 즐길 거리 더 보기(영어) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>공항 이동부터 간사이 전역의 JR 이동까지</h2>
            <p className={styles.ctaBannerDesc}>
              오사카, 교토, 고베, 나라, 히메지 일대의 JR 서일본 열차를 1~4일 동안 이용할 수 있고, 간사이 공항 하루카도
              포함됩니다. 공항 이동 때만 JR을 탄다면 편도 승차권을 사세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={KANSAI_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                간사이 패스 보기 →
              </KlookLink>
              <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                하루카 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
