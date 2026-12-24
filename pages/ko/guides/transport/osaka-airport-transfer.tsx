import type { ReactNode } from "react";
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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  kansaiAirportLimousineBus,
  klookEsim,
  luggageDeliveryCards,
  nankaiRapitUrl,
  osakaAirportArrivalPrep,
  osakaAirportStayAreas,
  osakaStayAreas,
} from "../../../../lib/klook-links";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { AT_NIGHT, INBOUND_REL, airportTaxiSources, airportTaxiUrls } from "../../../../lib/inbound-partners";

// Korean edition of /guides/transport/osaka-airport-transfer, as of 2026-12-08 (task
// jtk-20261207-TR02). Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the
// same order. Every fare, time, date and source is the English page's (westjr.co.jp, nankai.co.jp,
// kansai-airport.or.jp, kate.co.jp, okkbus.co.jp, greentomato-j.com as carried); nothing added and
// no first-hand claims.
// Title term: 간사이 공항에서 오사카 가는 법 — the phrase Korean guides use for this trip
// (gltjp.com/ko "간사이 국제공항에서 오사카까지 교통 가이드", trvlogue.com/ko, kr.trip.com,
// tsunagujapan.com/ko), with 라피트 / 하루카 / 리무진 버스 as those pages name the services.
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 2026-12-11 (task jtk-20261211-R01): the same airport x destination table, Uber / taxi / Klook
// door-to-door table, question headings and FAQ as the English page; Nankai's ¥970 ordinary fare
// (kensaku.nankai.co.jp), Kansai Airport's taxi table and Uber's route-page average as read there.
// 2026-12-22 (task jtk-20261222-R05): mirrors the English rebuild — every transfer mode x destination
// table, the group-size break-even table, the late-arrival rows for Airport Taxi / MK / ride apps, and
// the renamed H2s and FAQ. MK (mk-group.co.jp/osaka/airport/) and Airport Taxi (airport-taxi.tokyo
// /en/rates) figures as read on the English page. Uber's route-page average is no longer quoted.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/osaka-airport-transfer";
const TITLE = "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스";
const H1 = "간사이 공항에서 오사카 가는 법 2026: 난바, 우메다, 이타미 공항까지";
const DESC =
  "간사이 공항에서 오사카 가는 법: 난바는 라피트 34분 ¥1,410, 우메다는 JR 쾌속 ¥1,210 또는 하루카 ¥1,900, 리무진 버스 ¥1,400, 이타미 공항 ¥650, 심야 도착까지.";

const CHECKED = dateLabel("2026-11-23", LOCALE);
const TAXI_CHECKED = dateLabel("2026-12-11", LOCALE);
const RECHECKED = dateLabel("2026-12-11", LOCALE);
const OLD_CHECKED = dateLabel("2026-11-06", LOCALE);
/** Every mode table, the break-even table and the late-arrival table were re-read on this date. */
const R05_CHECKED = "2026-12-22";
const R05_LABEL = dateLabel(R05_CHECKED, LOCALE);
const MK_URL = "https://www.mk-group.co.jp/osaka/airport/";

const OFFICIAL_SOURCES = [
  { name: "JR 서일본 HARUKA 편도 티켓", url: "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/" },
  { name: "난카이 라피트 디지털 티켓", url: "https://www.nankai.co.jp/en_railway/ticket/rapit" },
  { name: "간사이 공항 열차 안내", url: "https://www.kansai-airport.or.jp/en/access/from-airport/train" },
  { name: "간사이 공항 교통 버스 요금", url: "https://www.kate.co.jp/en/timetable/" },
  { name: "오사카 공항 교통 이타미 공항 버스", url: "https://www.okkbus.co.jp/en/timetable/U/" },
  { name: "간사이 공항 교통 USJ 버스", url: "https://www.kate.co.jp/en/timetable/detail/NU" },
  { name: "그린 토마토 간사이 공항 합승 셔틀", url: "https://www.greentomato-j.com/eng/shuttle/kix.php" },
  { name: "난카이 운임 검색", url: "https://kensaku.nankai.co.jp/pc/U1" },
  { name: "간사이 공항 택시 요금", url: "https://www.kansai-airport.or.jp/en/access/from-airport/taxi" },
];

const SHARED_URL = klookFor("https://www.klook.com/en-US/activity/136895-shared-transfer-kansai-airport-to-osaka/", LOCALE);
const PRIVATE_URL = klookFor("https://www.klook.com/en-US/activity/15418-private-kansai-international-airport-transfers-osaka/", LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NAMBA_HOTELS_URL = klookFor(osakaStayAreas[1].url, LOCALE);
const UMEDA_HOTELS_URL = klookFor(osakaAirportStayAreas[2].url, LOCALE);
const LIMO_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1265375&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F18203-kansai-airport-one-way-transfer-osaka%2F",
  LOCALE,
);
const LIMO_NEXT_URL = klookFor(kansaiAirportLimousineBus.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

/** 표 1: 공항 × 목적지. 가장 빠른 방법, 소요 시간, 요금, 가장 저렴한 방법, 늦게 도착하는 경우. 첫 줄이 결론입니다. */
const answerRows = [
  { route: "결론", fastest: "난바: 라피트 · 우메다, 신오사카, 교토: 하루카 · USJ: 버스 · 이타미 공항에서: 버스", time: "34~75분", fare: "¥1,410~¥2,700", cheapest: "난바: 난카이 공항급행 ¥970 · 우메다: JR 쾌속 ¥1,210 · 이타미 공항: 버스 ¥650", late: "자정 이후 버스는 오사카역행(0:15)뿐. 그 외에는 미리 예약한 차량이나 택시" },
  { route: "간사이 공항 → 난바 / 신사이바시", fastest: "난카이 라피트", time: "최단 34분", fare: "¥1,410(디지털 티켓)", cheapest: "난카이 공항급행, ¥970, 약 43분", late: "OCAT행 막차 21:25, 심야 버스는 운행 중단, 택시 약 ¥23,320" },
  { route: "간사이 공항 → 우메다 / 오사카역", fastest: "JR 하루카", time: "약 45~50분", fare: "¥1,900(HARUKA 편도)", cheapest: "JR 간사이공항 쾌속, ¥1,210, 약 65~70분", late: "가능: 버스 23:45(¥1,800), 0:15(¥2,700, 현금 결제 불가)" },
  { route: "간사이 공항 → 신오사카", fastest: "JR 하루카", time: "약 50분", fare: "¥1,900(HARUKA 편도)", cheapest: "JR 하루카, ¥1,900", late: "하루카 막차 약 22:16, 택시 약 ¥25,480" },
  { route: "간사이 공항 → 유니버설 스튜디오 재팬", fastest: "리무진 버스", time: "약 1시간 10분", fare: "¥1,800", cheapest: "리무진 버스, ¥1,800", late: "제1터미널 막차 17:10, 택시 약 ¥21,970" },
  { route: "간사이 공항 → 교토", fastest: "JR 하루카", time: "약 75분", fare: "¥2,700(HARUKA 편도)", cheapest: "JR 하루카, ¥2,700(버스 ¥2,800)", late: "하루카 막차 약 22:16, 버스 막차 23:20" },
  { route: "이타미 공항 → 우메다", fastest: "리무진 버스", time: "약 25~30분", fare: "¥650", cheapest: "리무진 버스, ¥650", late: "국내선 전용. 막차를 항공편 시각과 맞춰 보세요" },
  { route: "이타미 공항 → 난바", fastest: "리무진 버스", time: "약 30분", fare: "¥650", cheapest: "리무진 버스, ¥650", late: "국내선 전용. 막차를 항공편 시각과 맞춰 보세요" },
  { route: "간사이 공항 → 이타미 공항", fastest: "직행 리무진 버스", time: "약 70~75분", fare: "¥2,200", cheapest: "직행 리무진 버스, ¥2,200", late: "제1터미널 막차 19:10, 택시 약 ¥28,630" },
];

/**
 * 표 2(R05, 2026-12-22): 교통수단 × 목적지. 간사이 공항 → 난바 / 우메다 / 교토, 이타미 공항 → 우메다,
 * 짐과 늦은 도착 열 포함. 첫 줄이 결론입니다. 클룩 가격과 차량 호출 앱 요금은 운영사가 공개하지 않으므로 적지 않습니다.
 */
const transferRows = [
  { mode: "결론", namba: "열차 ¥970~¥1,410", umeda: "열차 ¥1,210~¥1,900", kyoto: "하루카 ¥2,700", itami: "버스 ¥650", bags: "큰 캐리어나 3명 이상: 차량 1대당 요금인 픽업", late: "0:15 이후: 미리 예약한 차량이나 택시" },
  { mode: "열차(난카이 / JR)", namba: "공항급행 ¥970, 43분 · 라피트 ¥1,410, 34분", umeda: "JR 쾌속 ¥1,210, 65~70분 · 하루카 ¥1,900, 47분", kyoto: "하루카 ¥2,700, 75분", itami: "모노레일 ¥200 + 한큐", bags: "직접 운반, 라피트와 하루카에는 짐 보관대", late: "하루카 막차 약 22:16" },
  { mode: "리무진 버스", namba: "OCAT까지 ¥1,400, 50분", umeda: "¥1,800, 60분", kyoto: "¥2,800, 85~90분", itami: "¥650, 25~30분", bags: "짐칸에 싣고 예약 불필요", late: "오사카역행 23:45, 0:15(¥2,700, 현금 결제 불가), 교토행 23:20" },
  { mode: "합승 셔틀", namba: "그린 토마토 1인 ¥8,800", umeda: "그린 토마토 1인 ¥8,800", kyoto: "야사카 1인 ¥4,300", itami: "—", bags: "그린 토마토: 1인 짐 2개", late: "그린 토마토는 5:00~20:30 도착 편, 야사카는 2일 전 12:00까지 예약" },
  { mode: "정액 택시(MK)", namba: "주오구 ¥15,400, 나니와구 ¥14,800", umeda: "기타구 ¥16,400", kyoto: "¥23,800부터(하치조 출구)", itami: "기타구 ¥5,700", bags: "차량 1대당, 알파드(5인승) +¥2,000, 하이에이스(9인승) +¥8,000", late: "예약 필수, 24시간 전화 예약. 통행료와 공항 주차료 별도" },
  { mode: "정액 차량(Airport Taxi)", namba: "¥22,790(오사카시 전 구)", umeda: "¥22,790", kyoto: "¥32,860(중심부 구)", itami: "¥22,790(오사카시)", bags: "알파드: 최대 5명, 캐리어 1~4개, 유아용 카시트 없음", late: "24시간 연중무휴, 22:00~5:59 +¥3,500, 통행료 포함" },
  { mode: "미터기 요금 택시", namba: "통행료 포함 약 ¥23,320, 50분", umeda: "약 ¥24,400, 50분", kyoto: "약 ¥43,150, 100분", itami: "—", bags: "차량 트렁크 크기만큼", late: "택시 승강장은 밤새 운영, 22:00~5:00 20% 할증" },
  { mode: "전용 차량(클룩)", namba: "클룩에서 가격 확인", umeda: "클룩에서 가격 확인", kyoto: "클룩에서 가격 확인", itami: "클룩에서 가격 확인", bags: "예약할 때 차량 크기 선택", late: "24시간 서비스로 안내" },
  { mode: "우버, DiDi, GO(앱)", namba: "앱에 요금 표시", umeda: "앱에 요금 표시", kyoto: "앱에 요금 표시", itami: "—", bags: "배차되는 차량에 따라 다름", late: "제1·제2터미널에 차량 호출 앱 승차장" },
];

/**
 * 표 3(R05): 간사이 공항 → 난바(주오구), 일행 인원별 총액. MK = 정액 ¥15,400 + 통행료 ¥2,260(간사이 공항의
 * 오사카 중심부 추정치) + 간사이 공항 주차료 ¥1,000, 5명은 알파드(+¥2,000). Airport Taxi 알파드는 5인승, 통행료 포함.
 * 미터기 택시의 탑승 인원은 간사이 공항이 안내하지 않으므로 5명 칸은 비워 둡니다.
 */
const groupRows = [
  { mode: "결론", p1: "열차", p2: "열차", p3: "열차", p4: "열차(차량은 1인 +¥3,255)", p5: "열차(차량은 1인 +¥2,722)" },
  { mode: "난카이 공항급행(1인 ¥970)", p1: "¥970", p2: "¥1,940", p3: "¥2,910", p4: "¥3,880", p5: "¥4,850" },
  { mode: "라피트(1인 ¥1,410)", p1: "¥1,410", p2: "¥2,820", p3: "¥4,230", p4: "¥5,640", p5: "¥7,050" },
  { mode: "MK 정액 택시, 통행료 + 주차료", p1: "¥18,660", p2: "¥18,660", p3: "¥18,660", p4: "¥18,660", p5: "¥20,660" },
  { mode: "— MK 1인당", p1: "¥18,660", p2: "¥9,330", p3: "¥6,220", p4: "¥4,665", p5: "¥4,132" },
  { mode: "Airport Taxi(정액, 통행료 포함)", p1: "¥22,790", p2: "¥22,790", p3: "¥22,790", p4: "¥22,790", p5: "¥22,790" },
  { mode: "미터기 요금 택시(약)", p1: "¥23,320", p2: "¥23,320", p3: "¥23,320", p4: "¥23,320", p5: "—" },
];

const kixOptions = [
  { option: "난카이 라피트, 난바행", time: "34~38분", price: "디지털 티켓 ¥1,410", bestFor: "난바, 도톤보리" },
  { option: "난카이 공항급행, 난바행", time: "약 43분", price: "일반 운임 ¥970", bestFor: "지정석 승차권 없이 난바" },
  { option: "JR 하루카, 덴노지행", time: "약 30분", price: "할인 ¥1,600", bestFor: "덴노지, 아베노" },
  { option: "JR 하루카, 오사카역행", time: "약 45~50분", price: "할인 ¥1,900", bestFor: "우메다" },
  { option: "JR 간사이공항 쾌속, 오사카역행", time: "약 65~70분", price: "¥1,210", bestFor: "저렴하게 우메다, ICOCA" },
  { option: "JR 하루카, 신오사카행", time: "약 50분", price: "할인 ¥1,900", bestFor: "신칸센 환승" },
  { option: "리무진 버스, 난바(OCAT)행", time: "약 50분", price: "¥1,400", bestFor: "무거운 짐, 난바" },
  { option: "리무진 버스, 오사카역행", time: "약 60분", price: "¥1,800", bestFor: "무거운 짐, 우메다" },
  { option: "리무진 버스, 우에혼마치행", time: "약 55분", price: "¥1,800", bestFor: "우에혼마치, 신사이바시" },
  { option: "전용 차량(클룩)", time: "호텔 앞까지", price: "차량 1대당, 클룩에서 확인", bestFor: "가족, 단체" },
  { option: "미터기 요금 택시, 오사카 기타구행", time: "약 50분", price: "통행료 포함 약 ¥24,400", bestFor: "단체, 호텔 앞까지" },
];

const fareRows = [
  { route: "간사이 공항 → 난바", service: "난카이 공항급행, 일반 운임 또는 ICOCA", adult: "¥970", child: "—", source: "난카이 운임 검색, 2026-12-11" },
  { route: "간사이 공항 → 난바", service: "라피트 디지털 티켓, 레귤러 시트", adult: "¥1,410", child: "¥710", source: "난카이" },
  { route: "간사이 공항 → 난바", service: "라피트 디지털 티켓, 슈퍼 시트", adult: "¥1,590", child: "¥910", source: "난카이" },
  { route: "간사이 공항 → 오사카역", service: "JR 간사이공항 쾌속, 일반 승차권 또는 ICOCA", adult: "¥1,210", child: "—", source: "간사이 공항" },
  { route: "간사이 공항 → 덴노지", service: "HARUKA 편도 티켓", adult: "¥1,600", child: "¥800", source: "JR 서일본" },
  { route: "간사이 공항 → 오사카, 신오사카", service: "HARUKA 편도 티켓", adult: "¥1,900", child: "¥950", source: "JR 서일본" },
  { route: "간사이 공항 → 교토", service: "HARUKA 편도 티켓", adult: "¥2,700", child: "¥1,350", source: "JR 서일본" },
];

const itamiBusRows = [
  { item: "편도 요금", value: "성인 ¥2,200, 어린이 ¥1,100" },
  { item: "왕복", value: "성인 ¥4,000, 14일간 유효" },
  { item: "소요 시간", value: "이타미 공항에서 제1터미널까지 약 1시간 10분~1시간 15분" },
  { item: "간사이 공항 제1터미널 출발", value: "하루 8편: 7:30, 8:50, 10:00, 11:00, 12:00, 14:50, 17:50, 19:10" },
  { item: "오사카(이타미) 공항 출발", value: "하루 9편: 7:00, 8:10, 10:40, 11:40, 12:40, 14:40, 15:40, 17:40, 20:20" },
  { item: "예약", value: "예약을 받지 않으며 선착순입니다" },
  { item: "이타미 공항 승차장", value: "5번 승차장에서 출발" },
];

const itmOptions = [
  { option: "리무진 버스, 우메다행", time: "약 25~30분", price: "¥650", bestFor: "우메다 호텔, 오사카역" },
  { option: "리무진 버스, 난바행", time: "약 30분", price: "¥650", bestFor: "난바, 도톤보리(10번 승차장)" },
  { option: "리무진 버스, 신오사카행", time: "약 25분", price: "¥510", bestFor: "신칸센 환승" },
  { option: "모노레일로 호타루가이케, 이후 한큐선", time: "모노레일 약 3분", price: "모노레일 ¥200, 한큐 운임 별도", bestFor: "우메다까지 철도로만 이동" },
];

const kyotoRows = [
  { option: "JR 하루카", time: "약 75분", price: "할인 편도 ¥2,700", note: "교토역까지 직행" },
  { option: "리무진 버스", time: "약 1시간 25분~1시간 30분", price: "¥2,800", note: "교토역 하치조 출구까지" },
];

const lateRows = [
  { option: "JR 하루카", last: "간사이 공항 약 22:16", note: "오사카역 약 23:03 도착." },
  { option: "리무진 버스, 난바(OCAT)행", last: "제1터미널 약 21:25", note: "¥1,400." },
  { option: "리무진 버스, 교토행", last: "제1터미널 약 23:20", note: "¥2,800." },
  { option: "리무진 버스, 오사카역행", last: "제1터미널 23:45", note: "¥1,800, 일반 요금이 적용되는 마지막 버스입니다." },
  { option: "심야 버스, 오사카역행", last: "제1터미널 0:15", note: "오사카역 약 1:13 도착. 성인 ¥2,700, 어린이 ¥1,350(11월 23일 확인). 현금은 받지 않으며, 만석이어도 추가 버스는 운행하지 않습니다." },
  { option: "전용 차량(클룩)", last: "사전 예약 시 시간 제한 없음", note: "클룩은 간사이 공항 전용 차량을 24시간 서비스로 안내합니다. 차량 1대당 요금이며 출국 전에 예약합니다." },
  { option: "정액 차량(Airport Taxi)", last: "24시간 연중무휴, 사전 예약", note: "오사카시 모든 구까지 ¥22,790(통행료 포함), 22:00~5:59에는 +¥3,500. 1:00~4:00 예약은 2일 전 18:00까지만 무료로 취소할 수 있습니다." },
  { option: "정액 택시(MK)", last: "사전 예약", note: "주오구(난바) ¥15,400, 기타구(우메다) ¥16,400이며 통행료와 간사이 공항 주차료 ¥1,000은 별도입니다. 예약 전화는 24시간 받습니다." },
  { option: "심야 버스, 난카이 난바행", last: "운행 중단", note: "간사이 공항 교통은 이 노선을 운행하지 않는다고 안내합니다." },
  { option: "택시", last: "심야에도 운행", note: "간사이 공항의 요금 안내 페이지에 따르면 22:00~5:00에는 20%가 할증되므로 난바까지 약 ¥27,530입니다(요금 ¥21,060에 20% 할증, 여기에 통행료 ¥2,260)." },
  { option: "우버, DiDi, GO", last: "주변 차량 상황에 따라", note: "간사이 공항은 제1터미널과 제2터미널에 차량 호출 앱 승차장을 안내하며, 요금은 앱에 표시됩니다." },
];

const harukaVsRapitRows = [
  { feature: "운영사", haruka: "JR 서일본", rapit: "난카이(민영 철도)" },
  { feature: "편도 요금", haruka: "오사카, 신오사카 ¥1,900, 교토 ¥2,700(할인)", rapit: "¥1,410(디지털 티켓)" },
  { feature: "소요 시간", haruka: "덴노지 30분, 오사카 45~50분, 신오사카 50분, 교토 75분", rapit: "난바까지 최단 34분" },
  { feature: "JR 패스 이용", haruka: "가능", rapit: "불가" },
  { feature: "JR 간사이 패스", haruka: "자유석 이용 가능", rapit: "불가" },
  { feature: "직행 목적지", haruka: "덴노지, 오사카, 신오사카, 교토", rapit: "난바" },
  { feature: "할인 티켓", haruka: "HARUKA 편도 티켓", rapit: "라피트 디지털 티켓" },
];

const destinationRows = [
  { dest: "난바(도톤보리, 신사이바시)", pick: "난카이 라피트", note: "환승 없이 최단 34분 만에 도착합니다." },
  { dest: "우메다 / 오사카역", pick: "하루카", note: "환승 없이 약 45분이 걸립니다. 리무진 버스는 약 60분 걸립니다." },
  { dest: "덴노지", pick: "하루카", note: "JR 하루카로 약 30분 직행입니다." },
  { dest: "신오사카", pick: "하루카", note: "약 50분 직행으로, 신칸센으로 갈아탈 때 좋습니다." },
  { dest: "우에혼마치", pick: "리무진 버스", note: "열차 환승 없이 약 55분, ¥1,800입니다." },
  { dest: "교토", pick: "하루카", note: "환승 없이 약 75분이 걸립니다(할인 편도 ¥2,700, 또는 JR 패스로 이용)." },
];

const harukaPoints = [
  {
    title: "JR 패스로 탈 수 있습니다",
    desc: "하루카는 JR 서일본이 운행하는 열차로 재팬 레일 패스로 이용할 수 있습니다. 패스 소지자는 간사이공항역의 JR 매표소에서 좌석을 예약할 수 있으며, JR 서일본은 매표소 운영 시간을 오전 5:30~오후 11:00으로 안내합니다.",
  },
  {
    title: "오사카, 교토, 신오사카까지 직행",
    desc: "하루카는 간사이 공항에서 덴노지(약 30분), 오사카역(약 45~50분), 신오사카(약 50분), 교토(약 75분)까지 직행합니다. 교토까지 가거나 신오사카에서 신칸센을 탄다면 열차를 갈아타지 않고 이동할 수 있습니다.",
  },
  {
    title: "외국인 여행자용 할인 편도 티켓",
    desc: "JR 서일본의 HARUKA 편도 티켓은 외국 여권을 소지하고 단기 체류 자격으로 입국하는 여행자용입니다. JR 서일본은 일본 국내에서는 살 수 없다고 안내하므로 출국 전에 준비하세요. ICOCA 카드는 역 자동발매기에서 따로 사야 합니다.",
  },
  {
    title: "낮에는 30~40분 간격으로 운행",
    desc: "간사이 공항 안내에 따르면 오전 9시~오후 8시에는 30~40분에 1편, 그 외 시간에는 1시간에 1편 운행합니다. 첫차는 평일 약 오전 6:31, 주말과 공휴일 약 오전 6:40이며 막차는 약 오후 10:16입니다.",
  },
];

const rapiTPoints = [
  {
    title: "난바까지 가장 빠른 열차",
    desc: "난카이는 간사이 공항에서 난바까지 최단 34분이라고 안내합니다. 난바는 도톤보리와 신사이바시로 가는 역이며, 우메다와 함께 오사카의 2대 중심지입니다.",
  },
  {
    title: "JR 패스로는 탈 수 없습니다",
    desc: "라피트는 JR이 아닌 난카이 민영 철도가 운행하므로 JR 패스를 사용할 수 없습니다. 난카이는 승차 운임과 특급권을 합친 라피트 디지털 티켓을 판매하며, 선택한 날짜에 한해 유효합니다. 사용하지 않았다면 출발 5분 전까지 앱에서 환불할 수 있습니다.",
  },
  {
    title: "좌석 등급은 2가지, 소요 시간은 같습니다",
    desc: "라피트를 타려면 승차 운임에 더해 특급권이 필요합니다. 성인 레귤러 시트 ¥700, 슈퍼 시트 ¥910이며, 열차 안에서 구매하면 ¥300이 추가되고 난카이 티켓리스 서비스로 사면 ¥150 저렴합니다. 두 등급 모두 같은 열차이므로 슈퍼 시트는 소요 시간이 더 짧은 것이 아니라 좌석 공간이 더 넓을 뿐입니다.",
  },
];

const tips = [
  {
    title: "간사이 공항은 인공섬에 있으므로 시간을 여유 있게 잡으세요",
    desc: "간사이 국제공항은 오사카 앞바다의 매립지에 지어졌고, 도로와 철도 모두 같은 다리를 건넙니다. 귀국 항공편을 타기 위해 공항으로 돌아갈 때는 시간을 여유 있게 잡으세요.",
  },
  {
    title: "도착 터미널을 확인하세요",
    desc: "리무진 버스는 제2터미널에 먼저 정차한 뒤 약 15분 후 제1터미널에 정차합니다. 이 가이드의 시각은 제1터미널 기준이므로 제2터미널에 도착했다면 더 이른 시각에 탑니다.",
  },
  {
    title: "ICOCA는 역에서 구매하세요",
    desc: "ICOCA는 간사이 지역의 교통 IC 카드입니다. JR 서일본은 간사이공항역 자동발매기에서 판매하며 신용카드로는 살 수 없다고 안내하므로 현금을 조금 준비하세요.",
  },
  {
    title: "JR 패스 소지자는 하루카를 타세요",
    desc: "JR 패스가 있고 오사카, 교토, 신오사카로 간다면 하루카를 이용할 수 있습니다. 라피트 티켓은 패스 소지자에게도 별도 비용이므로, 도착하면 역의 JR 매표소에서 좌석을 예약하세요.",
  },
  {
    title: "이타미 공항은 간사이 공항보다 시내와 훨씬 가깝습니다",
    desc: "이타미 공항(ITM)은 국내선 전용 공항으로 오사카 도심 북쪽에 있습니다. 우메다까지 리무진 버스로 약 25~30분이므로 국내선을 타고 와서 시내로 가는 시간이 짧습니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "간사이 공항에서 오사카까지 가장 좋은 방법은 무엇인가요?",
    a: "대부분의 호텔은 열차로 이동하는 것이 편리합니다. 난바까지는 난카이 라피트가 라피트 디지털 티켓으로 최단 34분, ¥1,410이고, 오사카역(우메다)이나 신오사카까지는 JR 하루카가 HARUKA 편도 티켓으로 약 45~50분, ¥1,900입니다. 리무진 버스는 난바(OCAT)까지 ¥1,400, 오사카역과 유니버설 스튜디오 재팬까지 ¥1,800이며 짐은 짐칸에 싣습니다.",
  },
  {
    q: "간사이 공항에서 난바까지 가장 저렴한 방법은 무엇인가요?",
    a: "난카이 공항급행입니다. 일반 운임 ¥970로 약 43분 걸리며 지정석 승차권이 필요 없고 ICOCA로 탈 수 있습니다. 라피트는 디지털 티켓 ¥1,410으로 ¥440 비싸고 약 9분 빠르며, OCAT행 리무진 버스는 약 50분, ¥1,400입니다.",
  },
  {
    q: "오사카 공항 픽업(전용 차량) 요금은 얼마인가요?",
    a: "1인당이 아니라 차량 1대당 요금입니다. 간사이 공항에서 MK 정액 택시는 주오구(난바) ¥15,400, 기타구(우메다) ¥16,400에 통행료와 주차료 ¥1,000이 더해져 난바까지 총 약 ¥18,660이고, Airport Taxi 정액 요금은 통행료 포함 오사카시 모든 구까지 ¥22,790, 미터기 요금 택시는 약 ¥23,320입니다. 4명이면 MK가 1인 약 ¥4,665로 라피트 ¥1,410보다 비싸므로, 차량은 돈을 아끼는 방법이 아니라 호텔 앞까지 편하게 가는 방법입니다.",
  },
  {
    q: "간사이 공항에 밤늦게 도착하면 어떻게 하나요?",
    a: "하루카 막차는 약 22:16(오사카역 약 23:03 도착)입니다. 열차 운행이 종료된 후에는 오사카역행 리무진 버스가 23:45(¥1,800), 현금 결제 불가 심야 버스가 0:15(¥2,700, 약 1:13 도착)에 있고, 교토행 버스 막차는 23:20입니다. 그 이후에는 출국 전에 예약한 차량(Airport Taxi는 22:00~5:59에 ¥3,500 추가)이나 택시를 타야 하며, 택시는 22:00~5:00에 20% 할증됩니다. 그린 토마토 같은 합승 셔틀은 20:30 도착 편까지만 이용할 수 있습니다.",
  },
  {
    q: "간사이 공항에서 이타미 공항까지 어떻게 가나요?",
    a: "직행 리무진 버스를 타세요. 약 1시간 10~15분, 성인 ¥2,200이며 간사이 공항 제1터미널에서 하루 8편(막차 19:10) 출발하고 예약은 받지 않습니다. 택시는 통행료 포함 약 ¥28,630입니다. 이타미 공항에서 시내까지는 우메다나 난바행 버스로 약 30분, ¥650입니다.",
  },
];

const ninjaWifi = pocketWifi("ninja-wifi");

const arrivalPrep = [
  withKlookLocale(osakaAirportArrivalPrep[0], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "버스 승차장, 승강장 이동, 호텔 지도 모두 휴대폰으로 확인하므로, 출국 전에 설치해 두면 입국 심사를 마치자마자 모바일 데이터를 쓸 수 있습니다.",
  }),
  {
    label: "공항에서 수령하는 포켓 와이파이",
    why: "단체 여행이나 오래된 휴대폰이라면 eSIM 대신 쓸 수 있습니다. 공항 카운터에서 수령하고 반납하므로, 항공편이 아주 이르거나 늦다면 카운터 운영 시간을 확인하세요.",
    ctaLabel: "포켓 와이파이 대여 상품 보기 →",
    url: klookFor(ninjaWifi.affiliateUrl, LOCALE),
  },
  withKlookLocale(osakaAirportArrivalPrep[1], LOCALE, {
    label: "오사카 주유패스",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "시내에 들어간 뒤를 위한 패스입니다. 오사카 메트로, 시내버스와 40곳 이상의 시설 입장이 포함되지만, 공항 열차와 유니버설 스튜디오 재팬에는 사용할 수 없습니다.",
  }),
  withKlookLocale(osakaAirportArrivalPrep[2], LOCALE, {
    label: "JR 간사이 패스",
    ctaLabel: "JR 간사이 패스 보기 →",
    why: "교토, 나라, 히메지까지 JR을 탈 예정이라면 가격을 비교해 보세요. JR 서일본의 이 패스로 하루카 자유석을 이용할 수 있습니다.",
  }),
  withKlookLocale(osakaAirportArrivalPrep[3], LOCALE, {
    label: "우메다 호텔",
    ctaLabel: "클룩에서 우메다 호텔 보기 →",
    why: "하루카가 오사카역에 정차하므로 우메다 숙소는 간사이 공항에서 한 번에 갈 수 있고, 이타미 공항 리무진 버스도 같은 지역에 정차합니다.",
  }),
  withKlookLocale(osakaAirportArrivalPrep[4], LOCALE, {
    label: "난바 호텔",
    ctaLabel: "클룩에서 난바 호텔 보기 →",
    why: "라피트의 종착역이므로 난바 숙소라면 긴 비행 후에 열차를 갈아탈 필요가 없습니다.",
  }),
  withKlookLocale(osakaAirportArrivalPrep[5], LOCALE, {
    label: "유니버설 스튜디오 재팬 주변 호텔(유니버설 시티)",
    ctaLabel: "클룩에서 유니버설 시티 호텔 보기 →",
    why: "파크가 여행의 목적이라면 이 지역이 편합니다. 유니버설시티역에서 파크 입구까지 걸어서 약 5분입니다.",
  }),
  withKlookLocale(osakaAirportArrivalPrep[6], LOCALE, {
    label: "오사카 음식 투어",
    ctaLabel: "오사카 음식 투어 보기 →",
    why: "도톤보리 중심가를 벗어나 첫날 저녁을 보내는 방법으로, 직접 경로를 짤 필요가 없습니다.",
  }),
  withKlookLocale(osakaAirportArrivalPrep[7], LOCALE, {
    label: "교토, 나라 1일 투어",
    ctaLabel: "1일 투어 보기 →",
    why: "오사카에서 출발하는 가이드 투어로 기요미즈데라, 후시미 이나리, 나라 공원을 한 번에 둘러보는 투어를 예약할 수 있습니다.",
  }),
  withKlookLocale(luggageDeliveryCards.osakaAirportTransfer, LOCALE, {
    label: "간사이 공항 수하물 배송",
    ctaLabel: "수하물 배송 보기 →",
    why: "귀국하는 날을 위한 서비스입니다. 오사카나 교토 호텔에서 캐리어를 맡기고 간사이 공항에서 찾으면 마지막 날 아침에 캐리어를 들고 열차를 타지 않아도 됩니다. 호텔이 대상인지와 맡기는 마감 시각은 상품 페이지에서 확인하세요.",
  }),
];

const stayAreas = [
  withKlookLocale(osakaAirportStayAreas[0], LOCALE, {
    area: "난바",
    why: "난카이 라피트가 간사이 공항에서 약 40분, 환승 없이 도착합니다.",
  }),
  withKlookLocale(osakaAirportStayAreas[1], LOCALE, {
    area: "덴노지",
    why: "JR 하루카가 시내에서 처음 정차하는 역으로, 간사이 공항에서 30분이며 JR 패스로 탈 수 있습니다.",
  }),
  withKlookLocale(osakaAirportStayAreas[2], LOCALE, {
    area: "우메다 / 오사카역",
    why: "하루카(덴노지 또는 신오사카 경유)나 두 공항의 리무진 버스로 갈 수 있으며, 신칸센으로 갈아탈 예정이라면 숙소를 잡기에 더 편리한 지역입니다.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "간사이 공항에서 오사카 가는 법" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows, boldFirst = false }: { head: string[]; rows: ReactNode[][]; boldFirst?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={`${h}-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i} style={boldFirst && i === 0 ? { fontWeight: 700 } : undefined}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

function Points({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className={styles.stepsList}>
      {items.map((point, i) => (
        <div key={i} className={styles.stepCard}>
          <span className={styles.stepNum}>{i + 1}</span>
          <div className={styles.stepBody}>
            <p className={styles.stepTitle}>{point.title}</p>
            <p className={styles.stepDesc}>{point.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function KoOsakaAirportTransferPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            간사이 공항(KIX)과 이타미 공항에서 난바, 우메다, 신오사카, USJ, 교토까지 가장 빠른 방법을 표 하나로 정리하고, 전용 차량, 정액 택시, 합승 셔틀, 차량 호출 앱을 1~5명 기준 비용과 함께 비교했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공항 × 목적지 표", "전용 차량, 택시, 열차 비교"].map((t) => (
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
          <strong>간사이 공항에서 난바까지는 난카이 공항급행이 ¥970, 약 43분으로 가장 저렴하고, 라피트가 최단 34분, ¥1,410으로 가장 빠릅니다</strong>. 우메다는 JR 하루카로 ¥1,900, 약 47분이며, 이타미 공항에서 우메다까지는 버스로 ¥650입니다. <strong>미리 예약하는 차량은 차량 1대당 요금입니다</strong>. MK 정액 택시는 난바까지 통행료와 공항 주차료를 더해 약 ¥18,660이고, Airport Taxi 정액 요금은 오사카시 모든 구까지 ¥22,790입니다. <strong>그래서 4명이라도(1인 약 ¥4,665, 라피트는 ¥1,410) 열차가 더 저렴합니다. 3명 이상에 큰 캐리어가 있거나, 어린아이와 함께이거나, 22:00 이후에 도착한다면 차량을 예약하세요.</strong>
        </p>
        <p className={styles.bodyText}>
          늦게 도착한다면 하루카 막차는 약 22:16, 오사카역행 버스 막차는 0:15(현금 결제 불가)이며, 그 이후에는 미리 예약한 차량이나 20% 할증이 붙는 택시를 타야 합니다. 난카이, JR 서일본, 간사이 공항, 간사이 공항 교통, MK, Airport Taxi의 요금은 {R05_LABEL}에 다시 확인했고, 이타미 공항 버스는 {CHECKED}에 확인했습니다.
        </p>

        {/* P01 (13 Dec 2026): arrival block (eSIM + airport transfer) before the first heading. */}
        <ArrivalQuickBlock simbye />

        <section className={styles.comparisonSection} id="by-destination">
          <span className={styles.sectionLabel}>공항 × 목적지</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 오사카까지 가장 좋은 방법은 무엇인가요?</h2>
          <p className={styles.bodyText}>
            난바는 라피트, 우메다, 신오사카, 교토는 하루카를 타세요. USJ로 가거나 대형 캐리어를 가지고 있다면 리무진 버스를, 짐이 많은 일행이거나 자정 이후에 도착한다면 미리 예약한 차량을 이용하세요. 아래 표에서 도착 공항과 호텔 지역을 찾으면 되고, 첫 줄은 결론, 마지막 열은 늦게 도착했을 때 탈 수 있는 교통편입니다.
          </p>
          <SimpleTable
            head={["공항 → 지역", "가장 빠른 방법", "소요 시간", "성인 요금", "가장 저렴한 방법", "늦게 도착하는 경우"]}
            rows={answerRows.map((r) => [r.route, r.fastest, r.time, r.fare, r.cheapest, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-11(라피트, 난카이 일반 운임, 하루카, 간사이 공항 리무진 버스, 간사이 공항 택시 요금표. JR 쾌속과 이타미 공항 버스는 2026-11-23). 성인 편도 요금입니다. 하루카 요금은 외국 여권을 소지한 단기 체류 자격 여행자용 JR 서일본 HARUKA 편도 티켓 기준이며, 일본 국내에서는 살 수 없습니다. 버스 시각은 제1터미널 기준이며, 교통 상황에 따라 소요 시간이 늘어날 수 있습니다. 택시 요금은 간사이 공항이 안내하는 통행료를 포함한 예상 요금입니다. 출처:{" "}
            {OFFICIAL_SOURCES.map((s, i) => (
              <span key={s.url}>
                {ext(s.url, s.name)}
                {i < OFFICIAL_SOURCES.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 간사이 공항 합승 픽업(오사카행) →
            </KlookLink>
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 간사이 공항 전용 차량(24시간) →
            </KlookLink>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 하루카 티켓 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 라피트 티켓 →
            </KlookLink>
            <KlookLink href={ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              공항에서 바로 쓰는 일본 eSIM →
            </KlookLink>
          </div>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
            도착하기 전에 무엇을 예약해야 하나요?
          </h3>
          <p className={styles.bodyText}>
            출국 전에 준비할 것은 지정석 승차권과 모바일 데이터 두 가지입니다. HARUKA 편도 티켓은 일본 국내에서 판매하지 않고, 출국 전에 eSIM을 설치하면 버스 승차장에서 바로 쓸 수 있습니다. 일행이 많거나 늦게 도착한다면 전용 차량을 고려하세요. 아직 호텔을 정하지 않았다면 열차 기준으로 고르세요.{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>오사카 숙소 위치(영어)</Link>에서 난바(라피트)와 우메다, 신오사카(하루카)를 비교했습니다. 오사카 다음에 도쿄로 간다면 신오사카에서 타는{" "}
            <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>도쿄 오사카 신칸센</Link> 요금(오사카 → 도쿄도 같은 요금)을 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={NAMBA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 난바 호텔 →
            </KlookLink>
            <KlookLink href={UMEDA_HOTELS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 우메다 호텔 →
            </KlookLink>
          </div>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>공항 교통편과 도착 후 묵을 숙소 예약</h2>
          <div className={styles.sameDayGrid}>
            <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>간사이 공항 → 오사카 / 교토</span>
              <span className={styles.sameDayTitle}>{"JR 공항 특급 하루카"}</span>
              <span className={styles.sameDayWhy}>간사이 공항에서 덴노지, 신오사카, 교토까지 갑니다. 우메다, 신오사카, 교토에 묵는다면 이 열차를 타세요.</span>
              <span className={styles.sameDayCta}>하루카 티켓 확인 →</span>
            </KlookLink>
            <KlookLink href={RAPIT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>간사이 공항 → 난바</span>
              <span className={styles.sameDayTitle}>{"난카이 라피트 티켓"}</span>
              <span className={styles.sameDayWhy}>간사이 공항에서 난바까지 한 번에 갑니다. 난바나 신사이바시 호텔에 묵는다면 이 열차를 타세요.</span>
              <span className={styles.sameDayCta}>라피트 티켓 확인 →</span>
            </KlookLink>
            <KlookLink href={LIMO_NEXT_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>간사이 공항 → 호텔 근처 정류장</span>
              <span className={styles.sameDayTitle}>{"간사이 공항 리무진 버스(편도)"}</span>
              <span className={styles.sameDayWhy}>오사카역, 난바, 교토, 유니버설 스튜디오 재팬까지 버스로 이동하므로 짐을 들고 열차를 갈아탈 필요가 없습니다.</span>
              <span className={styles.sameDayCta}>리무진 버스 확인 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.namba, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>오사카 숙소</span>
              <span className={styles.sameDayTitle}>{`${HOTEL_AREAS.namba.name.ko} 호텔`}</span>
              <span className={styles.sameDayWhy}>{HOTEL_AREAS.namba.feature.ko}</span>
              <span className={styles.sameDayCta}>클룩에서 호텔 보기 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            위 링크는 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 가격과 예약 가능 여부는 클룩 기준이므로 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가장 저렴한 방법</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 난바까지 가장 저렴한 방법은 무엇인가요?</h2>
          <p className={styles.bodyText}>
            난카이 공항급행이 가장 저렴합니다. 일반 운임 ¥970, 약 43분이며 지정석 승차권이 필요 없고 ICOCA로 탈 수 있습니다. 라피트는 디지털 티켓 ¥1,410으로 ¥440 비싸지만 지정석이고 약 9분 빠르며, OCAT행 리무진 버스는 약 50분, ¥1,400입니다. 우메다까지는 JR 간사이공항 쾌속이 ¥1,210, 약 65~70분으로 가장 저렴하고, JR 패스 소지자는 하루카를 추가 요금 없이 탈 수 있습니다. 최종 확인: 2026-12-11,{" "}
            {ext(OFFICIAL_SOURCES[7].url, "난카이 운임 검색")}(간사이 공항–난바, 42.8km), {ext(OFFICIAL_SOURCES[2].url, "간사이 공항 열차 안내")}.
          </p>
          <p className={styles.bodyText}>
            JR 쾌속은 정차역이 많고 히네노와 덴노지부터 혼잡해지므로, 큰 캐리어가 있다면 하루카나 버스가 편합니다. 시내에 도착한 뒤에는{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>오사카 교통 가이드(영어)</Link>에서 지하철과 1일권을 확인하세요.
          </p>
        </section>

        {/* R05 (22 Dec 2026): every transfer mode in one table, then the group-size break-even */}
        <section className={styles.comparisonSection} id="door-to-door">
          <span className={styles.sectionLabel}>전용 차량, 셔틀, 택시, 열차</span>
          <h2 className={styles.sectionTitle}>오사카 공항 픽업(전용 차량) 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            전용 차량은 차량 1대당 요금입니다. 간사이 공항에서 MK 정액 택시는 주오구(난바) ¥15,400, 기타구(우메다) ¥16,400에 통행료가 별도이고, Airport Taxi 정액 요금은 통행료 포함 오사카시 모든 구까지 ¥22,790입니다. 합승 셔틀은 1인당 요금(오사카 호텔 ¥8,800, 교토 ¥4,300)이며, 열차나 버스는 1인 ¥650~¥2,800입니다.
          </p>
          <SimpleTable
            head={["교통수단", "간사이 공항 → 난바", "간사이 공항 → 우메다", "간사이 공항 → 교토", "이타미 공항 → 우메다", "짐", "늦게 도착하는 경우"]}
            rows={transferRows.map((r) => [r.mode, r.namba, r.umeda, r.kyoto, r.itami, r.bags, r.late])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: {R05_CHECKED}. {ext(OFFICIAL_SOURCES[8].url, "간사이 공항 택시 페이지")}(통행료 포함 미터 요금, 20% 심야 할증, MK 교토 예시, 야사카 합승 셔틀, 차량 호출 앱 승차장),{" "}
            {ext(MK_URL, "MK 공항 정액 요금표")}(차량 1대당 편도, 통행료 별도, 간사이 공항 픽업 시 주차료 ¥1,000, 이타미 공항 ¥300),{" "}
            {ext(airportTaxiSources.rates, "Airport Taxi 요금")}(차량 1대당, 통행료 포함),{" "}
            {ext(OFFICIAL_SOURCES[6].url, "그린 토마토")}, {ext(OFFICIAL_SOURCES[3].url, "간사이 공항 교통")}, {ext(OFFICIAL_SOURCES[1].url, "난카이")}, {ext(OFFICIAL_SOURCES[0].url, "JR 서일본")}. 클룩 가격은 날짜와 차량 크기에 따라 달라지고 차량 호출 앱 요금은 앱에서 정해지므로 여기에 적지 않았습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-transfer-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 간사이 공항 전용 차량 예약 →
            </KlookLink>
            <KlookLink href={SHARED_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 간사이 공항 합승 픽업 →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi: 간사이 공항 → 오사카 차량 1대 ¥22,790 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.86rem", color: "var(--text-muted)" }}>
            Airport Taxi의 알파드는 최대 5명, 캐리어 1~4개까지 탈 수 있습니다. 공항에서는 기사가 30분까지 무료로 기다리고, 전날 18:00(일본 시간)까지 무료로 취소할 수 있으며, 22:00~5:59에는 {AT_NIGHT}이 추가됩니다. 유아용 카시트가 없으므로 어린아이와 함께라면 클룩 상품 페이지나 MK에 문의하세요. (제휴 링크)
          </p>
          <p className={styles.bodyText}>
            USJ 근처에 숙소를 잡으셨나요?{" "}
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>USJ 호텔 가이드(영어)</Link>에 간사이 공항에서 유니버설 시티까지 가는 직행 버스를 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection} id="taxi-worth-it">
          <span className={styles.sectionLabel}>일행 인원별</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 난바까지 택시를 탈 만한가요?</h2>
          <p className={styles.bodyText}>
            요금만 보면 아닙니다. 몇 명이든 열차가 더 저렴합니다. 4명이면 난바까지 MK 정액 택시가 1인 약 ¥4,665(통행료와 주차료 포함 ¥18,660)로 라피트 ¥1,410보다 1인 약 ¥3,255 비쌉니다. 큰 캐리어가 있거나, 어린아이와 함께이거나, 호텔이 역에서 멀거나, 승강장 택시에 20%가 할증되는 22:00 이후에 도착한다면 그만한 값을 합니다.
          </p>
          <SimpleTable
            head={["간사이 공항 → 난바, 일행 총액", "1명", "2명", "3명", "4명", "5명"]}
            rows={groupRows.map((r) => [r.mode, r.p1, r.p2, r.p3, r.p4, r.p5])}
            boldFirst
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: {R05_CHECKED}. 성인 요금입니다. MK = 주오구까지 정액 ¥15,400 + 통행료 ¥2,260(간사이 공항의 오사카 중심부 추정치) + 간사이 공항 주차료 ¥1,000, 5명은 MK 알파드(+¥2,000). 미터기 요금 택시는 간사이 공항이 안내하는 통행료 포함 주간 예상 요금입니다. 출처:{" "}
            {ext(MK_URL, "MK")}, {ext(airportTaxiSources.rates, "Airport Taxi")}, {ext(OFFICIAL_SOURCES[8].url, "간사이 공항")}, {ext(OFFICIAL_SOURCES[7].url, "난카이 운임 검색")}, {ext(OFFICIAL_SOURCES[1].url, "난카이 라피트")}.
          </p>
          <p className={styles.bodyText}>
            교토까지는 차이가 줄어듭니다. HARUKA 편도 티켓 4장은 ¥10,800, 야사카 합승 셔틀 4명은 ¥17,200, MK 정액 택시는 교토역(하치조 출구)까지 ¥23,800부터에 통행료 ¥4,360과 주차료 ¥1,000이 더해져 1인 약 ¥7,290입니다. 차량과 버스의 차이가 가장 작은 곳은 이타미 공항으로, MK가 기타구(우메다)까지 ¥5,700에 통행료와 주차료 ¥300이 별도이고 버스는 1인 ¥650입니다. 캐리어를 먼저 보내는 방법도 있습니다.{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>일본 수하물 배송(영어)</Link>을 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-group-table">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              가족 여행용 간사이 공항 전용 차량(클룩) →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 라피트 티켓 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>간사이 공항 → 난바</p>
                <p className={styles.verdictStatValue}>라피트(최단 34분)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>간사이 공항 → 오사카역</p>
                <p className={styles.verdictStatValue}>하루카(약 45분)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>이타미 공항 → 우메다</p>
                <p className={styles.verdictStatValue}>리무진 버스(¥650)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>간사이 공항 → 이타미 공항</p>
                <p className={styles.verdictStatValue}>직행 버스(¥2,200)</p>
              </div>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>간사이 국제공항(KIX)</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 오사카까지 갈 수 있는 방법은 무엇이 있나요?</h2>
          <p className={styles.bodyText}>
            난바에 묵는다면 난카이 라피트, 우메다, 덴노지, 신오사카에 묵는다면 JR 하루카를 타세요. 짐이 무겁다면 리무진 버스가 좋고, 택시는 호텔 앞까지 가지만 요금이 비쌉니다. 하루카를 타고 오사카역에 도착한 날 저녁에는 역에서 도보 7분인{" "}
            <Link href="/ko/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>우메다 스카이 빌딩 전망대 입장권 가격과 야경 시간</Link>(성인 ¥2,000, 입장 마감 22:00)도 확인해 두세요.
          </p>
          <SimpleTable
            head={["교통수단", "소요 시간", "성인 요금", "추천 대상"]}
            rows={kixOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-11-23(난카이, JR 서일본, 간사이 공항, 간사이 공항 교통의 성인 편도 요금. 간사이 공항 택시 요금표는 {TAXI_CHECKED}). 하루카 할인 요금은 대상 외국인 여행자용 JR 서일본 HARUKA 편도 티켓 기준입니다. 도로가 막히면 시간이 더 걸릴 수 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>목적지별</span>
          <h2 className={styles.sectionTitle}>숙소 위치에 따라 어떤 공항 열차를 타면 좋을까요?</h2>
          <p className={styles.bodyText}>
            호텔과 가까운 역에 정차하는 열차를 고르세요. 짐을 들고 열차를 갈아타는 것이 몇 분 더 걸리는 것보다 힘듭니다. 아직 숙소를 정하지 않았다면{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>오사카 숙소 위치(영어)</Link>에서 지역별로 정차하는 공항 열차를 비교해 보세요.
          </p>
          <SimpleTable
            head={["목적지", "추천", "이유"]}
            rows={destinationRows.map((r) => [r.dest, r.pick, r.note])}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 하루카 티켓 보기 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 라피트 티켓 보기 →
            </KlookLink>
            <KlookLink href={LIMO_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 리무진 버스 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="도착 전에 예약"
          heading="오사카에 도착하기 전에 무엇을 예약해야 하나요?"
          intro="공항 교통편을 정했다면 다음 항목도 미리 준비해 두세요. 아래의 숙소 위치 가이드에서 노선과 공항별로 호텔 지역을 비교했습니다."
          items={arrivalPrep}
        />
        <p className={styles.bodyText}>
          숙소 지역을 아직 고르는 중이라면{" "}
          <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>오사카 숙소 위치(영어)</Link>를 보고,{" "}
          <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>오사카 2일 일정(영어)</Link>이나{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>오사카, 교토 3일 일정(영어)</Link>으로 일정을 짜세요. 간사이 공항으로 들어오고 나가며 돌아가는 길에 고베를 들르는 5일 일정은{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>간사이 5일 일정(영어)</Link>을 참고하세요.
        </p>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 난바까지 열차 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            간사이 공항에서 난바까지 라피트는 난카이 라피트 디지털 티켓으로 성인 ¥1,410(어린이 ¥710)이며, 승차 운임과 레귤러 시트 요금이 포함됩니다. 슈퍼 시트는 ¥1,590입니다. 오사카역까지는 JR 간사이공항 쾌속이 ¥1,210, 하루카가 HARUKA 편도 티켓으로 ¥1,900입니다. 간사이 공항판 <Link href="/ko/guides/attractions/osaka-attractions-pass" style={linkStyle}>오사카 주유패스</Link>(28시간권 ¥5,300)는 간사이공항역 → 난바 난카이 1회 승차에 시내 전철·버스 무제한과 약 40곳 무료 입장이 붙지만, 라피트 지정석은 추가 요금입니다.
          </p>
          <SimpleTable
            head={["구간", "티켓", "성인", "어린이", "출처"]}
            rows={fareRows.map((r) => [r.route, r.service, r.adult, r.child, r.source.includes("2026-") ? r.source : `${r.source}, ${CHECKED}`])}
          />
          <p className={styles.bodyText} style={note}>
            JR 서일본 페이지에는 2026년 11월 1일 이후 판매분부터 요금이 변경되었다고 안내하고 있습니다. 디지털 티켓이 아니라면 라피트는 일반 승차 운임에 성인 특급권 ¥700을 더해야 하고, 난카이 공항급행은 일반 운임(2026-12-11 난카이 운임 검색 기준 ¥970)만 내면 되므로, 종이 승차권으로 라피트를 타면 ¥1,670입니다. 하루카 일반 요금은 확인 당일 JR 서일본에서 확인할 수 없어 표에서 제외했습니다. 최종 확인: 2026-12-11,{" "}
            {ext(OFFICIAL_SOURCES[1].url, "난카이")}, {ext(OFFICIAL_SOURCES[0].url, "JR 서일본")}, {ext(OFFICIAL_SOURCES[2].url, "간사이 공항")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 라피트 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>하루카와 라피트 중 어떤 열차를 타야 하나요?</h2>
          <p className={styles.bodyText}>
            난바로 간다면 라피트, 표의 나머지 목적지로 간다면 하루카를 타세요. 두 열차는 시내에서 같은 역에 정차하지 않으므로 요금보다 호텔 위치를 기준으로 고르면 됩니다. 자세한 내용은{" "}
            <Link href="/ko/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>하루카와 난카이 라피트 비교</Link>를 참고하세요.
          </p>
          <SimpleTable
            head={["", "JR 하루카", "난카이 라피트"]}
            rows={harukaVsRapitRows.map((r) => [r.feature, r.haruka, r.rapit])}
          />
          <p className={styles.bodyText} style={note}>
            JR 서일본과 난카이의 성인 편도 요금, {CHECKED} 확인. 하루카 소요 시간은 간사이 공항 안내 기준입니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>하루카 할인</span>
          <h2 className={styles.sectionTitle}>하루카 할인 티켓은 살 만한가요?</h2>
          <p className={styles.bodyText}>
            대상자이고 하루카를 탈 예정이라면 살 만합니다. JR 서일본의 HARUKA 편도 티켓은 오사카, 신오사카까지 ¥1,900, 교토까지 ¥2,700이며, 일반실 지정석 또는 자유석이 포함되어 특급권을 따로 살 필요가 없습니다({CHECKED} 확인).
          </p>
          <p className={styles.bodyText}>
            조건이 세 가지 있습니다. 외국 여권과 단기 체류 자격이 필요합니다. JR 서일본은 일본 국내에서는 살 수 없다고 안내하므로 공항에 도착한 후에는 구매할 수 없습니다. 또한 중간에 하차하면 티켓이 무효가 되므로 도중 하차는 할 수 없습니다. 같은 날 다른 JR 열차도 탈 예정이라면{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>(1일 ¥2,700, 3일 ¥5,500)의 가격도 비교해 보세요. 이 패스로 하루카 자유석과 지정석 2회를 이용할 수 있습니다. 기노사키 온천, 오카야마, 시라하마까지 가는 5일 일정이라면 하루카 지정석과 산요 신칸센(신오사카–오카야마)이 포함된{" "}
            <Link href="/ko/guides/transport/kansai-wide-area-pass" style={linkStyle}>간사이 와이드 패스</Link>(5일 ¥12,000)가 맞습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 하루카 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>간사이 공항에서 교토</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 교토까지 바로 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. JR 하루카가 교토역까지 약 75분 직행하며, 리무진 버스도 약 1시간 25~30분 직행합니다.
          </p>
          <SimpleTable
            head={["교통수단", "소요 시간", "성인 요금", "도착"]}
            rows={kyotoRows.map((r) => [r.option, r.time, r.price, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            JR 서일본, 간사이 공항, 간사이 공항 교통 기준, {CHECKED} 확인. 예약이 필요한 버스는 공항행 버스뿐입니다. 첫차와 막차, 교토 시내 호텔까지 운행하는 합승 셔틀, 늦게 도착했을 때의 방법은{" "}
            <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={linkStyle}>간사이 공항에서 교토 가는 법(영어)</Link>에 정리했습니다.
          </p>
          <p className={styles.bodyText}>
            교토로 가나요? JR 서일본의 1일권{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>는 교토행 HARUKA 편도 티켓과 같은 ¥2,700이며, 그날 다른 JR 열차도 모두 탈 수 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>두 공항 사이</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 이타미 공항까지 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            직행 리무진 버스를 이용하세요. 제1터미널에서 약 1시간 10~15분, 성인 ¥2,200입니다(막차 19:10, {R05_LABEL} 재확인). 제1터미널 출발 편이 하루 8편뿐이므로 먼저 항공편 시각과 버스 시각이 맞는지 확인하세요. 두 공항 사이를 미터기 요금 택시로 가면 통행료 포함 약 ¥28,630입니다(간사이 공항 택시 페이지).
          </p>
          <SimpleTable
            head={["간사이 공항 → 이타미 공항 버스", `${CHECKED} 확인`]}
            rows={itamiBusRows.map((r) => [r.item, r.value])}
          />
          <p className={styles.bodyText} style={note}>
            간사이 공항 교통 시간표 기준입니다. 일부 편은 한큐 관광버스가 운행합니다. 제1터미널에서는 12:00~14:50 사이에 출발하는 버스가 없으므로 버스가 운행하지 않는 시간대를 고려하세요. 출발 전에 운영사 시간표에서 시각을 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이타미 공항(ITM)</span>
          <h2 className={styles.sectionTitle}>이타미 공항에서 오사카까지 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            리무진 버스를 타세요. 우메다까지 약 25~30분 ¥650, 난바까지 약 30분 ¥650, 신오사카까지 약 25분 ¥510입니다.
          </p>
          <SimpleTable
            head={["교통수단", "소요 시간", "성인 요금", "추천 대상"]}
            rows={itmOptions.map((r) => [r.option, r.time, r.price, r.bestFor])}
          />
          <p className={styles.bodyText} style={note}>
            우메다와 난바행 버스는 2026-11-23에 {ext(OFFICIAL_SOURCES[4].url, "오사카 공항 교통")}에서 확인했고, 신오사카행 버스와 오사카 모노레일은 {OLD_CHECKED}에 확인했습니다. 이타미 공항은 국내선 전용이므로 해외에서 오는 여행자 대부분은 간사이 공항에 도착합니다. 우메다행 버스는 9번, 난바행 버스는 10번 승차장에서 출발합니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>IC 카드</span>
          <h2 className={styles.sectionTitle}>공항에서 ICOCA를 쓸 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. ICOCA로 JR 간사이공항 쾌속과 공항에서 출발하는 난카이 열차의 운임을 낼 수 있으며, JR 서일본은 일본 전국의 철도와 버스에서 쓸 수 있다고 안내합니다. 다만 하루카와 라피트는 운임과 별도로 지정석 승차권이 필요합니다.
          </p>
          <p className={styles.bodyText}>
            JR 서일본은 간사이공항역 JR 매표소에서 외국인 여행자용 특별 디자인 ICOCA를 보증금 ¥500 포함 ¥2,000에 판매합니다. 외국 여권과 단기 체류 자격이 필요하며 1인당 1장만 구매할 수 있습니다. 최종 확인: 2026-11-23,{" "}
            {ext("https://www.westjr.co.jp/global/en/howto/icoca/", "JR 서일본 ICOCA 페이지")}. 충전 방법과 사용할 수 있는 곳은{" "}
            <Link href="/ko/guides/transport/ic-cards-japan" style={linkStyle}>일본 IC 카드 가이드</Link>에 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>늦게 도착하는 경우</span>
          <h2 className={styles.sectionTitle} id="late-night">간사이 공항에 밤늦게 도착하면 어떻게 하나요?</h2>
          <p className={styles.bodyText}>
            하루카 막차는 간사이 공항에서 약 22:16(오사카역 약 23:03 도착)입니다. 그 뒤에는 오사카역행 버스가 23:45, 현금 결제 불가 심야 버스가 제1터미널에서 0:15(오사카역 약 1:13 도착)에 출발합니다. 0:15 이후에는 출국 전에 예약한 차량(Airport Taxi ¥22,790, 심야에는 {AT_NIGHT} 추가, 또는 MK 정액 택시)이나 20%가 할증되는 승강장 택시로 가야 하며, 그린 토마토 같은 합승 셔틀은 20:30 도착 편까지만 이용할 수 있습니다.
          </p>
          <SimpleTable
            head={["교통수단", "막차 시간", "참고"]}
            rows={lateRows.map((r) => [r.option, r.last, r.note])}
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: {R05_CHECKED}. 오사카역과 OCAT행 버스는 {ext("https://www.kate.co.jp/en/timetable/detail/UM", "간사이 공항 교통")}, 택시 할증과 차량 호출 앱 승차장은 {ext(OFFICIAL_SOURCES[8].url, "간사이 공항 택시 페이지")}, {ext(MK_URL, "MK")}, {ext(airportTaxiSources.home, "Airport Taxi")}에서 확인했고, 하루카 시각은 {CHECKED}에 확인했습니다. 난카이 막차는 운영사 페이지에서 확인하지 못했으므로 난카이 시간표 검색에서 이용 날짜를 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }} data-placement="r05-late-night">
            <KlookLink href={PRIVATE_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 심야 간사이 공항 전용 차량 예약 →
            </KlookLink>
            <a href={airportTaxiUrls.rates} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
              Airport Taxi: 정액 요금, 24시간 →
            </a>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>하루카 특급</span>
          <h2 className={styles.sectionTitle}>하루카에 대해 알아 둘 점은 무엇인가요?</h2>
          <Points items={harukaPoints} />
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 하루카 티켓 예매 →
            </KlookLink>
            <KlookLink href={JR_PASS_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 JR 패스 예매(하루카 포함) →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>난카이 라피트</span>
          <h2 className={styles.sectionTitle}>라피트에 대해 알아 둘 점은 무엇인가요?</h2>
          <Points items={rapiTPoints} />
          <KlookLink
            href={RAPIT_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            클룩에서 난카이 라피트 티켓 예매 →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>공항 리무진 버스</span>
          <h2 className={styles.sectionTitle}>간사이 공항에서 리무진 버스를 타는 것이 좋을까요?</h2>
          <p className={styles.bodyText}>
            짐이 무겁거나 호텔 근처에 정류장이 있다면 타세요. 공항 리무진 버스는 간사이 공항과 이타미 공항에서 모두 운행하며 오사카역, 난바(OCAT), 우에혼마치, 교토까지 직행 노선이 있습니다. 공항에서 시내로 가는 버스는 예약을 받지 않으므로 선착순으로 탑승합니다.
          </p>
          <p className={styles.bodyText}>
            캐리어를 들고 이동하지 않는 방법도 있습니다. 오사카나 교토 호텔에서 항공편 전에 간사이 공항으로 캐리어를 보내고, 제1터미널 출발층에서 찾으면 됩니다. 마감 시각, 야마토 운수 요금, 카운터 위치는{" "}
            <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>일본 수하물 배송(영어)</Link>에 있습니다.
          </p>
          <p className={styles.bodyText}>
            면세품을 구매했다면 귀국 시 시간을 여유 있게 잡으세요. 2026년 11월 1일부터{" "}
            <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={linkStyle}>일본 면세는 환급 방식(영어)</Link>으로 바뀌어, 짐을 부치기 전에 간사이 공항 출발 로비의 단말기에서 세관 확인을 받아야 하며, 구매한 물건은 기내 수하물에 넣어 두어야 합니다.
          </p>
          <KlookLink
            href={LIMO_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "1.5rem", display: "inline-block" }}
          >
            클룩에서 간사이 공항 리무진 버스 예매 →
          </KlookLink>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>팁</span>
          <h2 className={styles.sectionTitle}>간사이 공항에 도착하기 전에 알아 둘 점은 무엇인가요?</h2>
          <Points items={tips} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            열차를 타기 전에 공항에서 SIM 카드가 필요한가요? 간사이 공항 제1터미널 1층에는 SIM 카드 자동판매기가 있으며 그중 2대는 24시간 운영하고, SIM 카운터는 06:00~23:00에 운영합니다.{" "}
            <Link href="/ko/guides/esim/japan-airport-sim-cards" style={linkStyle}>공항 SIM 카드 가이드</Link>에 터미널별 카운터와 자동판매기를 모두 정리했습니다(2026년 11월 20일 확인). 어떤 요금제를 살지, KDDI의 povo 오사카 eSIM, 간사이 공항과 이타미 공항의 무료 와이파이는{" "}
            <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={linkStyle}>오사카 eSIM 가이드(영어)</Link>에 있습니다.
            SKT·KT·LG U+ 로밍과 eSIM의 7일 비용, docomo·SoftBank·KDDI 중 어느 망을 쓰는지는{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 이심 추천</Link>에서 비교했습니다.
          </p>
        </section>

        <BookingEsimCard lead="간사이 공항에 도착하나요? 출국 전에 모바일 데이터를 준비하세요." />

        <KlookStayAreas
          heading="공항 이동이 편한 숙소는 어디인가요?"
          intro="숙소 위치에 따라 간사이 공항에서 이용할 열차가 달라집니다. 라피트와 하루카는 오사카 시내의 서로 다른 지역으로 운행하므로 호텔 근처에 정차하는 열차를 타면 됩니다. 아직 예약 전이라면 아래 지역 중 하나를 고르면 도착할 때와 귀국할 때의 이동이 모두 정해집니다."
          areas={stayAreas}
          mapPlace="namba"
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "오사카 숙소 위치 2026: 난바, 우메다, 신오사카 비교(영어)" },
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 가격과 이용 범위" },
            { href: "/ko/guides/transport/haruka-vs-nankai-rapit", title: "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "오사카 2일 일정(영어)" },
            { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "오사카, 교토 3일 일정(영어)" },
            { href: "/ko/guides/transport/tokyo-airport-transfer", title: "나리타 공항에서 도쿄 시내 가는 법 2026: 스카이라이너·리무진 버스·하네다 공항" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 살 만할까" },
            { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>일본 여러 지역을 열차로 여행하나요?</h2>
            <p className={styles.ctaBannerDesc}>
              JR 패스로 간사이 공항에서 출발하는 하루카와 오사카, 교토, 도쿄 사이의 모든 신칸센을 탈 수 있습니다. 내 여행 일정에 JR 패스를 구매하는 것이 유리한지 확인해 보세요.
            </p>
            <Link href="/ko/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              JR 패스 가이드 보기 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
