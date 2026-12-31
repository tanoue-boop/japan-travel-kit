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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  icCardsPayBeforeLand,
  jrPassWholeJapan,
  klookEsim,
  osakaAmazingPass,
  osakaMetroDayPass,
  tokyoSubwayTicket,
  hanedaLimousineBus,
  naritaExpressRoundTripUrl,
  keiseiSkylinerUrl,
  jrHarukaUrl,
  nankaiRapitUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";

// Mirrors the English page (/guides/transport/ic-cards-japan) section by section as of
// 2026-12-08 (task jtk-20261208-TR01): same sections, tables, FAQ and Klook CTAs in the same
// order. Every figure, date and source is the English page's (JR East, PASMO, JR West, JR
// Central, Tokyo Metro, stera transit); nothing added.
// Title term: 일본 교통카드 — the word Korean guides use for Suica / PASMO / ICOCA
// (haniseoul.com/ko japan-ic-card-guide, kr.trip.com/blog/suica "스이카 카드"), with the
// four card names after it. Card names stay in Latin script with 스이카 / 파스모 / 이코카 / 토이카
// at first mention, as Korean results write them.
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/ic-cards-japan";
// jtk-20261219-C01 (19 Dec 2026): first title change — the landed words 일본 교통카드 / 일본 교통카드 추천 lead, then the
// three card names in Korean (스이카·파스모·이코카). Opening re-read 19 Dec on jreast.co.jp/multi/en/welcomesuica/purchase.html
// (Narita T1 / T2·3 and Haneda T3 monorail stations, ¥1,000–¥10,000, no deposit), pasmo.co.jp/en/tourist-pasmo/ (Keikyu
// Haneda T1·2 / T3 ¥1,000–¥10,000, Keisei Narita T1 / T2 ¥2,000, no deposit, 28 days) and tokyometro.jp news 223896
// (11 Kanto operators, Tap to Ride from 25 Mar 2026, 54 lines, 729 stations).
const TITLE = "일본 교통카드 추천 2026: 스이카·파스모·이코카";
const H1 = "일본 교통카드 추천 2026: 스이카·파스모·이코카·TOICA 차이와 구매처";
const DESC =
  "일본 교통카드 추천: 웰컴 스이카·TOURIST PASMO는 공항역에서 ¥1,000부터, 보증금 없음. 간토 11개사는 신용카드 터치 승차 가능.";
const C01_CHECKED = dateLabel("2026-12-19", LOCALE);

const LAST_CHECKED_ISO = "2026-12-04";
const TODAY = dateLabel(LAST_CHECKED_ISO, LOCALE);
const CHECKED = dateLabel("2026-10-28", LOCALE);
const RECHECKED = dateLabel("2026-11-11", LOCALE);
const PASS_CHECKED = dateLabel("2026-10-26", LOCALE);
const OSAKA_CHECKED = dateLabel("2026-10-20", LOCALE);

const SOURCES = {
  suica: "https://www.jreast.co.jp/multi/en/pass/suica.html",
  welcomeSuica: "https://www.jreast.co.jp/multi/en/welcomesuica/welcomesuica.html",
  welcomeSuicaBuy: "https://www.jreast.co.jp/multi/en/welcomesuica/purchase.html",
  touristPasmo: "https://www.pasmo.co.jp/en/tourist-pasmo/",
  pasmoVisitors: "https://www.pasmo.co.jp/visitors/en/",
  icoca: "https://www.westjr.co.jp/global/en/howto/icoca/",
  icocaApplePay: "https://www.westjr.co.jp/global/en/howto/icoca/applepay/",
  toicaBuy: "https://toica.jr-central.co.jp/purchase/window.html",
  toicaRefund: "https://toica.jr-central.co.jp/howto/various-settings/refund.html",
  toicaIos: "https://toica.jr-central.co.jp/ic/applepay/index.html",
  welcomeSuicaMobile: "https://www.jreast.co.jp/en/multi/welcomesuicamobile/",
  welcomeSuicaMobileApp: "https://apps.apple.com/us/app/id6738336566",
  tokyoMetroTap: "https://www.tokyometro.jp/lang_en/news/223896.html",
  stera: "https://www.smbc-card.com/kamei/stera/transit/index.jsp",
  icocaBuy: "https://www.jr-odekake.net/icoca/purchase/icoca.html",
  icocaRefund: "https://www.jr-odekake.net/icoca/guide/refund.html",
  mobileIcoca: "https://www.jr-odekake.net/icoca/mobileicoca/",
  icocaHarukaEnd: "https://www.westjr.co.jp/global/en/pdf/press_20230726.pdf",
  harukaOneWay: "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/",
  kansaiOnePass: "https://kansaionepass.com/index_en.html",
  kansaiOnePassEnd: "https://www.hanshin.co.jp/press/docs/20241223-toshikotsu-wanpasssyuryo2.pdf",
} as const;

// R02 (31 Dec 2026): the English page's ICOCA section (id="icoca"), same rows and sources, read 31 Dec 2026.
const ICOCA_CHECKED_ISO = "2026-12-31";
const ICOCA_CHECKED = dateLabel(ICOCA_CHECKED_ISO, LOCALE);

const icocaRows: { item: string; value: string; source: string; conclusion?: boolean }[] = [
  {
    item: "결론",
    value:
      "JR 서일본의 충전식 교통카드. 보증금 ¥500 포함 ¥2,000이며 ICOCA 이용 지역의 JR 서일본 역에서 현금으로 구매. 여행자는 간사이 공항역에서 여행자 디자인 카드를 구매. 일본 전국의 열차, 버스, IC 마크가 있는 매장에서 사용 가능",
    source: "JR 서일본",
    conclusion: true,
  },
  {
    item: "가격",
    value: "¥2,000(보증금 ¥500 포함, 사용 가능 금액 ¥1,500). 일부 발매기에서는 보증금 포함 ¥1,000, ¥3,000, ¥5,000, ¥10,000 카드도 판매",
    source: "JR 서일본 ICOCA 구매 안내",
  },
  {
    item: "구매처",
    value: "ICOCA 이용 지역 역의 미도리노마도구치(일부 제외)와 ICOCA 마크가 있는 발매기(성인용만). 일부 다른 철도 회사도 판매. 신용카드로는 구매 불가",
    source: "JR 서일본 ICOCA 구매 안내",
  },
  {
    item: "여행자 디자인 ICOCA",
    value: "간사이 공항역 JR 매표소(미도리노마도구치): 보증금 ¥500 포함 ¥2,000, 1인 1장. 일본 이외의 정부가 발행한 여권과 '단기체재' 체류 자격 필요",
    source: "JR 서일본 ICOCA(영어)",
  },
  {
    item: "충전 한도",
    value: "카드 잔액 ¥20,000까지. 발매기, 정산기, 충전기, 매장에서 현금으로 충전",
    source: "JR 서일본 ICOCA(영어)와 충전 안내",
  },
  {
    item: "환불",
    value: "ICOCA 이용 지역의 JR 서일본 역에서 잔액에서 수수료 ¥220을 뺀 금액과 보증금 ¥500. 잔액이 ¥220 이하이면 ¥500만. 0:50~5:00에는 취급하지 않음",
    source: "JR 서일본 ICOCA 환불 안내",
  },
  {
    item: "아이폰 / Apple Watch",
    value:
      "Apple Pay의 ICOCA: iOS 16.0 이상 아이폰 8 이상, watchOS 8.7.1 이상 Apple Watch Series 3 이상. 지갑 앱에 등록한 Visa, Mastercard, JCB, American Express 카드로 충전, 보증금 없음. 'Apple 지갑으로는 환불할 수 없다'고 안내",
    source: "Apple Pay의 ICOCA",
  },
  {
    item: "안드로이드",
    value: "모바일 ICOCA는 오사이후케이타이 앱으로 이용. JR 서일본 영어 페이지는 아이폰만 안내",
    source: "JR 서일본 모바일 ICOCA(일본어)",
  },
  {
    item: "ICOCA & HARUKA",
    value:
      "판매 종료: JR 서일본은 2023년 9월 30일에 판매 종료. 현재 여행자용 하루카 할인은 WEST QR HARUKA 편도 티켓(성인, 간사이 공항~교토 ¥2,700, 오사카·신오사카 ¥1,900, 덴노지 ¥1,600)으로 일본 밖의 여행사를 통해 판매. ICOCA는 따로 구매",
    source: "JR 서일본 2023년 7월 26일 발표, HARUKA 편도 티켓 페이지",
  },
  {
    item: "KANSAI ONE PASS",
    value:
      "ICOCA 계열 여행자용 카드, 보증금 ¥500 포함 ¥3,000, '단기체재' 여권 소지자만. 신규 발행은 끝났고 재고가 없어지는 곳부터 판매 종료(2027년 3월 말까지 모두 종료), 이때 매장·관광시설 혜택도 종료. 이미 산 카드는 계속 교통카드로 사용 가능",
    source: "kansaionepass.com, 2024년 12월 23일 공동 발표",
  },
];

/** The English page's Suica listing (Klook 16917), moved onto the /ko/ path. */
const SUICA_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264844&k_site=https%3A%2F%2Fwww.klook.com%2Fen-GB%2Factivity%2F16917-suica-ic-card-tokyo%2F",
  LOCALE,
);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const OSAKA_METRO_URL = klookFor(osakaMetroDayPass.url, LOCALE);
const OSAKA_AMAZING_URL = klookFor(osakaAmazingPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);
const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HANEDA_BUS_URL = klookFor(hanedaLimousineBus.url, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const cell = { fontSize: "0.82rem", color: "var(--text)" } as const;

const vsRows = [
  {
    card: "추천",
    area: "4장 모두 일본의 모든 교통카드 이용 지역에서 사용 가능. 2013년 3월 23일부터 10종의 카드가 상호 이용",
    visitor: "도쿄 도착: Welcome Suica 또는 TOURIST PASMO. 간사이 도착: 여행자 디자인 ICOCA",
    deposit: "일반 카드는 ¥500. 여행자용 카드와 Apple 지갑(Wallet) 앱은 보증금 없음",
    refund: "일반 카드: ¥500과 잔액에서 ¥220을 뺀 금액 환불. 여행자용 카드: 환불 없음",
    phone: "아이폰: 4장 모두 지갑 앱에 등록 가능. 해외에서 산 안드로이드: PASMO는 대체로 지원하지 않는다고 안내",
    conclusion: true,
  },
  {
    card: "Suica",
    area: "도쿄와 동일본, JR 동일본",
    visitor: "있음: Welcome Suica(실물 카드, ¥1,000~¥10,000, 28일)와 Welcome Suica Mobile(아이폰 앱, 180일)",
    deposit: "가격에 ¥500 포함. Welcome Suica는 없음",
    refund: "JR 동일본 역에서 잔액에서 ¥220을 뺀 금액과 ¥500 환불. Welcome Suica는 환불 없음",
    phone: "지갑 앱은 아이폰 7 이상, Welcome Suica Mobile은 iOS 17.2 이상. 안드로이드: JR 동일본은 해외에서 판매된 갤럭시 지원을 2027년 상반기로 계획",
  },
  {
    card: "PASMO",
    area: "도쿄, 도쿄 메트로, 도에이, 사철과 버스",
    visitor: "있음: TOURIST PASMO(나리타 ¥2,000, 하네다 ¥1,000~¥10,000, 28일)",
    deposit: "¥1,000에 ¥500 포함. TOURIST PASMO는 없음",
    refund: "잔액에서 ¥220을 뺀 금액과 ¥500 환불. TOURIST PASMO는 환불 없음",
    phone: "아이폰은 지갑 앱. 안드로이드는 일본에서 산 기기만",
  },
  {
    card: "ICOCA",
    area: "오사카, 교토, 간사이 공항, JR 서일본",
    visitor: "간사이 공항역의 여행자 디자인 ICOCA: 보증금 ¥500 포함 ¥2,000, 외국 여권, 1인 1장",
    deposit: "¥2,000에 ¥500 포함(사용 가능 금액 ¥1,500)",
    refund: "JR 서일본 매표소에서 잔액에서 ¥220을 뺀 금액과 ¥500 환불. 지갑 앱으로는 환불 불가",
    phone: "Apple Pay의 ICOCA: 아이폰 8 이상, iOS 16.0 이상. JR 서일본 영어 페이지는 아이폰만 안내",
  },
  {
    card: "TOICA",
    area: "나고야와 시즈오카, JR 도카이",
    visitor: "여행자용 카드 없음",
    deposit: "¥2,000에 ¥500 포함, 현금만 가능(사용 가능 금액 ¥1,500)",
    refund: "잔액에서 ¥220을 뺀 금액과 ¥500 환불. 잔액이 ¥220 이하이면 ¥500만 환불",
    phone: "2026년 3월 17일부터 지갑 앱에 등록 가능. JR 서일본이 'ICOCA(TOICA 모델)'로 발행",
  },
];

type CardRow = { card: string; sub: string; issuer: string; buy: string; deposit: string; refund: string; valid: string; phone: string; conclusion?: boolean };

const cardRows: CardRow[] = [
  {
    card: "추천",
    sub: "모두 같은 전국 네트워크",
    issuer: "JR 동일본, PASMO, JR 서일본, JR 도카이. 어느 카드든 전국에서 사용 가능",
    buy: "아이폰: 지갑 앱에 Suica, PASMO 또는 ICOCA 추가. 실물 카드로 나리타·하네다에 도착: Welcome Suica 또는 TOURIST PASMO. 간사이 공항에 도착하거나 다시 일본에 올 예정: ICOCA",
    deposit: "Suica, PASMO, ICOCA, TOICA 카드는 ¥500. 여행자용 카드와 지갑 앱은 없음",
    refund: "보증금 카드: ¥500 환불, 잔액은 ¥220을 빼고 환불. 여행자용 카드: 환불 없음",
    valid: "여행자용 카드 28일(앱은 180일). 보증금 카드는 계속 사용하면 기한이 없음",
    phone: "아이폰은 가능. 해외에서 산 안드로이드는 대체로 불가",
    conclusion: true,
  },
  {
    card: "Welcome Suica",
    sub: "여행자 전용 실물 카드",
    issuer: "JR 동일본",
    buy: "나리타 공항 제1터미널역, 나리타 공항 제2·3터미널역, 하네다 공항 제3터미널역(도쿄 모노레일)의 Welcome Suica 발매기, JR EAST Travel Service Center, JAPAN RAIL CAFÉ TOKYO, TAKANAWA GATEWAY Travel Service Center. 1인 1장. ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000, ¥10,000. 2026년 12월 4일 확인",
    deposit: "없음. '카드 구매에 보증금이 필요하지 않다'고 안내",
    refund: "없음. 불량 카드를 제외하면 '유효기간이나 잔액과 관계없이 환불되지 않는다'고 안내",
    valid: "구매일 포함 28일. 29일째부터 사용 불가",
    phone: "실물 카드만. 스마트폰용은 별도 앱인 Welcome Suica Mobile",
  },
  {
    card: "Welcome Suica Mobile",
    sub: "여행자 전용 앱",
    issuer: "JR 동일본",
    buy: "App Store에서 앱을 내려받아 앱 안에서 Suica를 발급하고 앱에서 충전. 발매기는 필요 없음. 2026년 11월 11일 확인",
    deposit: "없음. '보증금과 발급 수수료가 필요하지 않다'고 안내",
    refund: "없음. '환불되지 않는다'고 안내하므로 출국 전에 잔액을 사용",
    valid: "발급일부터 180일. 같은 앱에서 새로 발급 가능",
    phone: "iOS 17.2 이상 아이폰, Apple Watch Series 3 이상. 안드로이드는 아직 없음. JR 동일본의 2026년 4월 21일 발표에 따르면 해외에서 판매된 삼성 갤럭시 지원은 2027년 상반기 계획",
  },
  {
    card: "TOURIST PASMO",
    sub: "여행자 전용, PASMO PASSPORT를 대체",
    issuer: "PASMO(게이세이와 게이큐가 판매)",
    buy: "나리타: 제1터미널역과 제2터미널역의 SKYLINER & KEISEI INFORMATION CENTER에서 ¥2,000. 하네다: 제1·2터미널과 제3터미널의 게이큐 발매기에서 ¥1,000, ¥2,000, ¥3,000, ¥4,000, ¥5,000, ¥10,000, 신용카드 사용 가능. 2026년 12월 4일 확인",
    deposit: "없음. 지불한 금액이 그대로 카드 잔액",
    refund: "없음. 'TOURIST PASMO에 충전한 금액은 환불되지 않는다'고 안내",
    valid: "구매일부터 28일",
    phone: "실물 카드만",
  },
  {
    card: "PASMO PASSPORT",
    sub: "이전 여행자용 PASMO",
    issuer: "PASMO",
    buy: "판매 종료. PASMO는 이용 규정이 2024년 10월 4일에 폐지되었다고 안내하며, 현재 여행자용 카드는 TOURIST PASMO. 2026년 11월 27일 확인",
    deposit: "—",
    refund: "—",
    valid: "—",
    phone: "—",
  },
  {
    card: "ICOCA",
    sub: "오사카, 교토, 간사이 공항",
    issuer: "JR 서일본",
    buy: "ICOCA 표시가 있는 JR 서일본 발매기(현금만)와 미도리노마도구치(JR 매표소). JR 서일본은 도착 여행자에게 간사이 공항역 매표소를 안내하며, 외국 여권 소지자에게 여행자 디자인 ICOCA를 1인 1장, ¥2,000에 판매. 2026년 12월 4일 확인",
    deposit: "¥2,000에 ¥500 포함, 사용 가능 금액 ¥1,500",
    refund: "해당 지역 JR 매표소에서 ¥500과, 잔액에서 수수료 ¥220을 뺀 금액 환불(2026년 10월 28일 확인). 지갑 앱의 ICOCA는 'Apple 지갑으로는 환불할 수 없다'고 안내",
    valid: "확인한 페이지에 유효기간 안내 없음",
    phone: "Apple Pay의 ICOCA: iOS 16.0 이상 아이폰 8 이상, Apple Watch Series 3 이상. 2026년 11월 27일 확인",
  },
  {
    card: "Suica",
    sub: "도쿄와 동일본",
    issuer: "JR 동일본",
    buy: "Suica 이용 지역의 발매기에서 현금으로 구매. 보증금 포함 ¥1,000~¥10,000. 반도체 부족으로 중단되었던 무기명 카드는 2025년 3월 1일부터 다시 판매. 2026년 12월 4일 확인",
    deposit: "¥500, 구매 가격에 포함",
    refund: "JR 동일본 역에서 보증금과, 잔액에서 수수료 ¥220을 뺀 금액 환불. 잔액이 ¥220 미만이어도 ¥500은 환불",
    valid: "유효기간은 없지만 10년 동안 사용하지 않으면 사용 불가",
    phone: "아이폰과 Apple Watch: 지갑 앱에서 새 Suica 추가, 보증금 없음",
  },
  {
    card: "TOICA",
    sub: "나고야, 시즈오카",
    issuer: "JR 도카이",
    buy: "TOICA 표시가 있는 발매기와 TOICA 창구. 1종류만 판매, ¥2,000, 현금만 가능. 2026년 12월 4일 확인",
    deposit: "¥2,000에 ¥500 포함, 사용 가능 금액 ¥1,500",
    refund: "잔액에서 ¥220을 뺀 금액과 보증금 ¥500. 잔액이 ¥220 이하이면 ¥500만 환불",
    valid: "확인한 페이지에 유효기간 안내 없음",
    phone: "2026년 3월 17일부터 지갑 앱의 TOICA나 안드로이드의 모바일 ICOCA 앱에서 JR 서일본이 운영하는 'ICOCA(TOICA 모델)'를 발행",
  },
  {
    card: "PASMO",
    sub: "도쿄 메트로, 도에이, 사철과 버스",
    issuer: "PASMO 사업자(도쿄 메트로, 도에이, 사철)",
    buy: "PASMO 사업자의 발매기와 창구. 보증금 포함 ¥1,000. 2026년 10월 28일 확인",
    deposit: "¥500, 판매 가격 ¥1,000에 포함",
    refund: "수수료 ¥220(잔액이 더 적으면 잔액)을 빼고 보증금 ¥500 환불",
    valid: "확인한 페이지에 유효기간 안내 없음",
    phone: "아이폰과 Apple Watch는 지갑 앱. 안드로이드는 일본에서 산 기기만 가능하며, PASMO는 해외에서 산 기기를 대체로 지원하지 않는다고 안내. 2026년 11월 11일 확인",
  },
];

const passRows = [
  { option: "교통카드, 탈 때마다 결제", price: "도쿄 메트로 성인 IC 운임: ¥178(1~6km)~¥324(28~40km)", breakeven: "이용한 만큼만 결제하므로 비교할 기준이 없음", note: "JR, 사철, 버스, 매장까지 모두 결제할 수 있는 유일한 방법" },
  { option: "도쿄 서브웨이 티켓 24시간", price: "성인 ¥1,000 / 어린이 ¥500", breakeven: "24시간 안에 도쿄 메트로를 약 5~6회 이상 이용하면 더 저렴", note: "도쿄 메트로와 도에이만. JR은 이용할 수 없으므로 야마노테선도 불가. 여행자 전용" },
  { option: "도쿄 서브웨이 티켓 48시간", price: "성인 ¥1,500 / 어린이 ¥750", breakeven: "하루 약 4회 이상 이용하면 더 저렴", note: "이용 범위는 같음. 날짜가 아니라 첫 사용 시점부터 시간 계산" },
  { option: "도쿄 서브웨이 티켓 72시간", price: "성인 ¥2,000 / 어린이 ¥1,000", breakeven: "하루 약 4회 이상 이용하면 더 저렴", note: "3일 동안 여행하는 사람 대부분이 더 저렴하게 이용할 수 있는 종류" },
  { option: "도쿄 메트로 24시간권", price: "성인 ¥700 / 어린이 ¥350", breakeven: "24시간 안에 도쿄 메트로를 약 4회 이상 이용하면 더 저렴", note: "도쿄 메트로 노선만, 도에이는 불가. 누구나 도쿄 메트로 발매기에서 구매 가능" },
  { option: "오사카 엔조이 에코 카드(1일권)", price: "평일 ¥820, 주말 ¥620, 어린이는 요일과 관계없이 ¥310", breakeven: "¥240(2구) 운임으로 3~4회 이상 이용하면 더 저렴", note: `오사카 메트로와 오사카 시티버스. ${OSAKA_CHECKED} 확인` },
  { option: "오사카 주유패스 1일권", price: "¥3,500(2일권 ¥5,000)", breakeven: "승차 횟수만으로는 더 저렴한지 판단할 수 없고 유료 시설 3곳 이상을 방문해야 더 저렴", note: "교통과 약 40개 시설 무료 입장. 가격은 2026년 11월 9일 osaka-amazing-pass.com에서 확인" },
];

const dayRows = [
  { day: "도쿄, 이동이 적은 날: 도쿄 메트로 단거리 3회", ic: "¥178 × 3회 = ¥534(1~6km)", pass: "도쿄 서브웨이 티켓 24시간 ¥1,000", winner: "교통카드가 약 ¥466 저렴" },
  { day: "도쿄, 이동이 많은 날: 도쿄 메트로 6회", ic: "¥178 × 6회 = ¥1,068. 거리가 길면 더 비쌈(최대 ¥324)", pass: "도쿄 서브웨이 티켓 24시간 ¥1,000", winner: "패스가 조금 저렴하며, 장거리일수록 차이가 커짐" },
  { day: "도쿄, 3일 × 도쿄 메트로 4회", ic: "¥178 × 12회 = ¥2,136", pass: "도쿄 서브웨이 티켓 72시간 ¥2,000", winner: "패스가 ¥136 이상 저렴" },
  { day: "오사카 평일: ¥240 운임 4회", ic: "¥960", pass: "엔조이 에코 카드 평일 ¥820(주말 ¥620)", winner: "패스가 ¥140 저렴(주말 ¥340)" },
  { day: "오사카 2회", ic: "¥480", pass: "엔조이 에코 카드 ¥620~¥820", winner: "교통카드" },
  { day: "교토 사찰 관광: 시버스 ¥230 × 5회", ic: "¥1,150", pass: "지하철·버스 1일권 ¥1,100", winner: "패스가 ¥50 저렴. 5회 미만이면 교통카드" },
];

const whereRows = [
  { place: "추천", works: "이동할 때 거의 모든 곳", note: "모든 교통카드 이용 지역의 열차, 지하철, 버스와 IC 마크가 있는 매장, 자동판매기, 코인 로커. 두 이용 지역에 걸친 한 번의 승차, 지정석이나 특급 좌석은 불가" },
  { place: "열차와 지하철", works: "가능", note: "2013년 3월 23일부터 상호 이용하는 10종 카드(Kitaca, PASMO, Suica, TOICA, manaca, ICOCA, PiTaPa, SUGOCA, nimoca, Hayakaken)의 이용 지역에서 JR, 도쿄 메트로, 도에이, 오사카 메트로, 교토 지하철, 사철" },
  { place: "버스", works: "교통카드 이용 지역에서 가능", note: "도쿄, 오사카, 교토의 시내버스. 버스 안에서 충전하면 잔액 한도는 ¥10,001" },
  { place: "편의점", works: "가능", note: "세븐일레븐은 신용카드, 체크카드, QR 코드 결제 앱과 함께 교통카드 전자화폐를 결제 수단으로 안내" },
  { place: "자동판매기", works: "IC 마크가 있는 곳", note: "여러 전자화폐를 받는 코카콜라 자동판매기는 10종 카드를 모두 안내하지만, 실제로 쓸 수 있는 카드는 기기마다 다름" },
  { place: "코인 로커", works: "IC 마크가 있는 곳에서 가능", note: "JR 동일본: 카드로 요금을 내고 카드가 열쇠 역할도 함. 현금과 나누어 낼 수 없음" },
  { place: "택시", works: "대도시에서는 많은 곳", note: "도쿄의 km 택시는 Suica, PASMO, ICOCA 등 10종을 안내" },
  { place: "신칸센과 지정석 특급", works: "운임만", note: "특급권이나 좌석 지정권은 따로 사야 하므로 개찰구를 통과하는 것만으로는 좌석을 살 수 없음" },
];

const tapRows = [
  { where: "추천", ic: "JR을 포함해 모든 교통카드 이용 지역의 사업자에서 사용 가능", visa: "사용 가능한 지하철과 사철이 늘고 있지만 JR 동일본은 불가", note: "교통카드를 가지고 다니고, Visa 터치 결제는 대체 수단이 아니라 보조 수단으로 이용", conclusion: true },
  { where: "도쿄 메트로, 도에이와 간토 사철 9곳", ic: "가능", visa: "가능. 2026년 3월 25일부터 11개 사업자, 54개 노선, 729개 역에서 상호 이용", note: "도쿄 메트로: 이용 가능한 노선과 역은 사업자마다 다르며 앞으로 늘어날 예정" },
  { where: "JR 동일본: 야마노테선, 나리타 익스프레스, 도쿄의 JR 노선", ic: "가능", visa: "도쿄 메트로의 11개 사업자 목록과 stera transit 사업자 목록 어디에도 없음", note: "도쿄에서 교통카드가 여전히 필요한 이유" },
  { where: "오사카 메트로", ic: "가능", visa: "가능. stera transit 목록에 있으며 2024년 10월 29일부터 전 역(오사카 메트로, 2026년 11월 12일 확인)", note: "2025년 3월 4일부터 Mastercard도 사용 가능" },
  { where: "난카이(난바~간사이 공항)", ic: "가능", visa: "가능. stera transit 목록에 있으며 105개 역 중 97개 역(난카이, 2026년 11월 12일 확인)", note: "라피트 좌석은 여전히 별도 승차권" },
  { where: "JR 서일본: 교토, 오사카의 JR 노선, 하루카", ic: "가능(ICOCA 이용 지역)", visa: "stera transit 사업자 목록에 없음", note: "교통카드로 개찰구를 통과하고, 하루카 좌석은 따로 구매" },
  { where: "후쿠오카 시영 지하철", ic: "가능", visa: "가능. stera transit 목록에 있으며 하루 상한 ¥640(후쿠오카 시영 지하철, 2026년 11월 12일 확인)", note: "상한이 있어 Visa 터치 결제가 1일권처럼 작동" },
  { where: "편의점", ic: "가능", visa: "가능", note: "세븐일레븐은 교통카드 전자화폐와 Visa, Mastercard, JCB, Amex를 모두 안내" },
];

const doesNotWork = [
  "한 교통카드 이용 지역에서 다른 지역으로 넘어가는 한 번의 승차. 정기권 예외를 제외하면 상호 이용 규정상 불가",
  "신칸센 좌석. 특급권은 운임과 별도로 사야 하므로 개찰구를 통과하는 것만으로는 탈 수 없음",
  "사찰, 신사와 대부분의 시장 노점. 카드 결제 여부를 공개한 곳이 없음",
  "¥20,000을 넘는 잔액. PASMO와 JR 서일본 모두 한도가 ¥20,000",
  "PiTaPa 지역 매장 결제. PASMO는 PiTaPa가 상호 이용 제도의 전자화폐 부분에 포함되지 않는다고 안내",
];

const steps = [
  {
    title: "먼저 보증금 카드와 여행자용 카드 중에서 고르기",
    desc: `Suica, PASMO, ICOCA에는 돌려받을 수 있는 보증금 ¥500이 들어가고, Welcome Suica와 TOURIST PASMO는 보증금이 없는 대신 28일이 지나면 사용할 수 없고 남은 잔액도 환불되지 않습니다. 잔액에 기한이 없으므로 다시 일본에 올 예정이라면 보증금 카드가 낫습니다. ${CHECKED} 확인.`,
  },
  {
    title: "역 발매기에서 Suica 또는 PASMO 사기",
    desc: `Suica는 Suica 이용 지역의 JR 동일본 발매기에서, PASMO는 PASMO 협의회 사업자(도쿄 메트로, 도에이, 사철, 버스 회사)의 발매기와 창구에서 살 수 있으며, 판매처는 사업자마다 다릅니다. 2023년 반도체 부족으로 판매가 중단되었던 무기명 카드와 기명 카드는 2025년 3월 1일부터 다시 판매하고 있습니다. PASMO의 판매 가격은 보증금 ¥500을 포함해 ¥1,000입니다. ${CHECKED} 확인.`,
  },
  {
    title: "간사이 공항에서는 매표소에서 ICOCA 사기",
    desc: `JR 서일본은 간사이 공항역 미도리노마도구치를 안내하며, 새 ICOCA는 보증금 ¥500을 포함해 ¥2,000이므로 사용할 수 있는 금액은 ¥1,500입니다. 이후 ¥20,000까지 충전할 수 있고, JR 서일본의 설명에 따르면 '일본 전국의 철도와 버스, IC 또는 ICOCA 마크가 있는 매장에서' 사용할 수 있습니다. ${CHECKED} 확인.`,
  },
  {
    title: "아이폰에서는 실물 카드 없이 지갑 앱에서 만들기",
    desc: `Apple의 안내 순서는 추가 → 교통카드 → Suica, PASMO, ICOCA 또는 TOICA 선택 → 새 카드 추가 → 금액 선택입니다. 돌려줄 실물 카드가 없으므로 보증금 ¥500이 없고 발매기 앞에서 줄을 설 필요도 없습니다. 휴대폰 잠금을 풀지 않고 개찰구를 통과할 수 있는 익스프레스 모드는 처음 추가한 교통카드에 자동으로 켜지며, 한 번에 카드 1장에만 설정할 수 있습니다. ${CHECKED} 확인.`,
  },
  {
    title: "발매기나 앱에서 충전하기",
    desc: `チャージ(충전) 표시가 있는 발매기에 현금을 넣으면 바로 잔액에 반영되며, Suica 이용 지역의 JR 동일본 발매기는 시작 전에 화면 언어를 바꿀 수 있습니다. 잔액 한도는 PASMO와 ICOCA 모두 ¥20,000이고, 버스 안에서 충전하면 ¥10,001입니다. ${CHECKED} 확인.`,
  },
];

const mobileSections = [
  {
    title: "아이폰과 Apple Watch",
    desc: "Apple은 지갑 앱에 등록할 수 있는 카드로 Suica, PASMO, ICOCA, TOICA를 안내합니다. 아이폰 8 또는 8 Plus 이상(Suica는 아이폰 7 이상)이나 Apple Watch Series 3 이상(일본에서 산 기기는 Series 2 이상)이 필요하며, 이중 인증을 설정한 Apple 계정과 지갑 앱에 등록된 사용 가능한 결제 카드도 있어야 합니다.",
  },
  {
    title: "안드로이드: 기기를 산 곳 확인하기",
    desc: "모바일 PASMO를 쓰려면 Android 6.0 이상이고 FeliCa를 탑재한 안드로이드 기기와 오사이후케이타이 앱이 필요합니다. PASMO는 일본 밖에서 산 안드로이드 기기는 대체로 지원하지 않으며 서비스는 일본어로만 제공된다고 안내합니다. 해외에서 산 휴대폰이라면 안드로이드 대신 실물 카드나 아이폰 중에서 고르게 됩니다.",
  },
  {
    title: "여행자용 Welcome Suica Mobile",
    desc: "JR 동일본은 2025년 3월 6일 해외 여행자용 iOS 전용 앱을 출시했습니다. 앱에서 Suica를 발급하고 충전하며, 발급일부터 180일 동안 유효하고 보증금과 발급 수수료가 없는 대신 잔액은 환불되지 않습니다. 나리타 익스프레스 등 특급열차의 티켓리스 좌석도 살 수 있습니다. iOS 17.2 이상이 필요하며, JR 동일본의 2026년 4월 21일 발표에 따르면 해외에서 판매된 삼성 갤럭시용 버전을 2027년 상반기에 내놓을 계획입니다. 일부 국가에서는 규정 때문에 일본에 도착한 뒤에야 설정할 수 있습니다.",
  },
];

type KlookPath = { label: string; why: string; cta: string; url: string };

const passPaths: KlookPath[] = [
  {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    why: "위 계산에서 비교한 패스입니다. 여행자에게만 판매하므로 미리 예매하면 도착 후 판매 창구를 찾지 않아도 됩니다.",
    cta: "서브웨이 티켓 보기 →",
    url: SUBWAY_URL,
  },
  {
    label: "오사카 주유패스(1일권 / 2일권)",
    why: "오사카 메트로와 오사카 시티버스에 40곳 이상의 입장이 포함됩니다. 교통카드에는 없는 시설 무료 입장이 이 패스의 장점입니다.",
    cta: "오사카 주유패스 보기 →",
    url: OSAKA_AMAZING_URL,
  },
];

const jrPassPaths: KlookPath[] = [
  {
    label: "재팬 레일 패스(7일, 14일, 21일)",
    why: "JR만 이용할 수 있으므로 사기 전에 자신의 이동 경로와 가격을 비교하세요. 어느 쪽을 고르든 지하철, 사철, 버스는 교통카드로 결제합니다.",
    cta: "JR 패스 보기 →",
    url: JR_PASS_URL,
  },
];

const airportPaths: KlookPath[] = [
  {
    label: "나리타 익스프레스(N'EX) 왕복 승차권",
    why: "운임이 아니라 지정석이므로 개찰구를 통과하는 것만으로는 탈 수 없습니다. Welcome Suica 발매기가 있는 역에서 출발하는 열차입니다.",
    cta: "N'EX 왕복 티켓 보기 →",
    url: NEX_URL,
  },
  {
    label: "게이세이 스카이라이너 승차권",
    why: "게이세이도 마찬가지로 스카이라이너 좌석은 운임과 별도로 사야 합니다. 게이세이우에노역에 내리면 PASMO를 쉽게 충전할 수 있습니다.",
    cta: "스카이라이너 티켓 보기 →",
    url: SKYLINER_URL,
  },
  {
    label: "JR 공항 특급 하루카 승차권",
    why: "간사이 공항에서 출발하는 열차입니다. JR 서일본이 도착 여행자에게 ICOCA 구매처로 안내하는 미도리노마도구치가 있는 역에서 탑니다.",
    cta: "하루카 티켓 보기 →",
    url: HARUKA_URL,
  },
  {
    label: "난카이 특급 라피트 승차권",
    why: "난바로 가는 난카이 열차입니다. 이 열차도 지정석이므로 교통카드로는 좌석을 살 수 없습니다.",
    cta: "라피트 티켓 보기 →",
    url: RAPIT_URL,
  },
  {
    label: "클룩 일본 eSIM",
    why: "교통카드 잔액은 화면에서 확인하고, 어느 노선을 탈지 알려 주는 역 안내 앱은 와이파이를 찾기 전부터 모바일 데이터가 필요합니다.",
    cta: "클룩에서 eSIM 보기 →",
    url: ESIM_URL,
  },
];

const passOrCardButtons = [
  { label: "클룩에서 도쿄 서브웨이 티켓 보기 →", url: SUBWAY_URL },
  { label: "클룩에서 오사카 메트로 패스 보기 →", url: OSAKA_METRO_URL },
  { label: "클룩 일본 eSIM →", url: ESIM_URL },
];

const costButtons = [
  { label: "클룩에서 도쿄 서브웨이 티켓 보기 →", url: SUBWAY_URL },
  { label: "클룩에서 오사카 주유패스 보기 →", url: OSAKA_AMAZING_URL },
  { label: "나리타 익스프레스 왕복 →", url: NEX_URL },
  { label: "간사이 공항 출발 JR 하루카 →", url: HARUKA_URL },
  { label: "클룩 일본 eSIM →", url: ESIM_URL },
];

const payBeforeLand: KlookTripPrepItem[] = [
  withKlookLocale(icCardsPayBeforeLand[0], LOCALE, {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    ctaLabel: "서브웨이 티켓 보기 →",
    why: "도쿄 메트로와 도에이를 24, 48, 72시간 동안 무제한으로 탈 수 있습니다. 교통카드에는 운임 상한이 없고, 이 패스로는 JR을 탈 수 없으므로 야마노테선은 교통카드로 결제합니다.",
  }),
  withKlookLocale(icCardsPayBeforeLand[1], LOCALE, {
    label: "게이세이 스카이라이너 승차권",
    ctaLabel: "스카이라이너 티켓 보기 →",
    why: "나리타에서 우에노나 닛포리까지 가는 지정석으로, 개찰구를 통과하는 것만으로는 살 수 없습니다. 같은 역의 게이세이 창구에서 TOURIST PASMO를 판매합니다.",
  }),
  withKlookLocale(icCardsPayBeforeLand[2], LOCALE, {
    label: "나리타 익스프레스(N'EX) 왕복 승차권",
    ctaLabel: "N'EX 왕복 티켓 보기 →",
    why: "Welcome Suica 발매기가 있는 나리타 공항의 역에서 출발하는 JR 열차입니다. 이 열차도 지정석이므로 운임과 별도로 삽니다.",
  }),
  withKlookLocale(icCardsPayBeforeLand[3], LOCALE, {
    label: "JR 공항 특급 하루카 승차권",
    ctaLabel: "하루카 티켓 보기 →",
    why: "간사이 공항에 도착하는 여행자용입니다. 여행자용 ICOCA를 파는 매표소가 있는 역에서 교토나 오사카로 가는 JR 하루카를 탑니다.",
  }),
  withKlookLocale(icCardsPayBeforeLand[4], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    why: "지갑 앱의 카드나 Welcome Suica Mobile은 모바일 데이터로 충전하며, 경로 검색 앱도 와이파이를 찾기 전부터 모바일 데이터가 필요합니다.",
  }),
];

const faqItems: FaqItem[] = [
  {
    q: "Suica, PASMO, ICOCA, TOICA는 차이가 있나요?",
    a: `사용할 수 있는 곳은 같습니다. 4장 모두 2013년 3월 23일부터 상호 이용하는 10종의 교통카드에 속하므로, 일본 전국의 열차, 지하철, 버스와 IC 마크가 있는 매장에서 결제할 수 있습니다. 차이는 발행사와 기본 이용 지역(Suica는 JR 동일본·도쿄, PASMO는 도쿄의 지하철과 사철, ICOCA는 JR 서일본·오사카와 교토, TOICA는 JR 도카이·나고야), 처음 살 때의 가격(PASMO ¥1,000, ICOCA와 TOICA ¥2,000, 모두 보증금 ¥500 포함), 그리고 여행자용 카드입니다. Welcome Suica와 TOURIST PASMO는 보증금이 없고 28일 동안 유효하며 환불되지 않습니다. TOICA에는 여행자용 카드가 없습니다. ${TODAY} 확인.`,
  },
  // R02 (31 Dec 2026): ICOCA price question in place of the Suica-on-iPhone one (body H2 kept), as on the English page.
  {
    q: "ICOCA 카드는 얼마인가요?",
    a: `¥2,000입니다. 보증금 ¥500이 포함되어 있어 사용할 수 있는 금액은 ¥1,500이며, 일부 JR 서일본 발매기에서는 보증금 포함 ¥1,000, ¥3,000, ¥5,000, ¥10,000 카드도 판매합니다. ICOCA 이용 지역의 미도리노마도구치와 ICOCA 마크 발매기에서 현금으로만 살 수 있고, 간사이 공항역 매표소에서는 '단기체재' 여권 소지자에게 여행자 디자인 ICOCA를 1인 1장 ¥2,000에 판매합니다. 충전은 ¥20,000까지 가능하고, 반납하면 잔액에서 ¥220을 뺀 금액과 ¥500을 돌려받습니다. 지갑 앱의 ICOCA는 보증금이 없습니다. ${ICOCA_CHECKED} 확인.`,
  },
  {
    q: "ICOCA를 도쿄에서 쓸 수 있나요?",
    a: `네. ICOCA는 상호 이용하는 10종의 교통카드 중 하나이므로, 간사이 공항에서 산 ICOCA로 JR 동일본, 도쿄 메트로, 도에이, 도쿄의 버스를 탈 수 있고, Suica나 PASMO도 오사카와 교토에서 같은 방식으로 쓸 수 있습니다. 다만 한 번의 승차로 한 교통카드 이용 지역에서 다른 지역으로 넘어갈 수 없으므로 도쿄에서 오사카까지는 신칸센 승차권을 사야 합니다. 또 ICOCA 카드는 JR 서일본 매표소에서 환불하므로 ¥500을 돌려받으려면 간사이를 떠나기 전에 반납하세요. ${CHECKED} 확인, ICOCA는 ${TODAY} 확인.`,
  },
  {
    q: "일본 교통카드 추천: 2026년에 여행자는 어떤 카드를 사야 하나요?",
    a: `아이폰이 있다면 지갑 앱에 Suica, PASMO 또는 ICOCA를 추가하세요. 실물 카드도 보증금도 필요 없습니다. 실물 카드로 4주 미만 여행한다면 Welcome Suica(나리타 공항과 하네다 공항 제3터미널의 역, ¥1,000~¥10,000)나 TOURIST PASMO(나리타 ¥2,000, 하네다 ¥1,000~¥10,000)를 사세요. 보증금이 없고 28일 동안 유효하며 남은 잔액은 환불되지 않습니다. 간사이 공항에 도착하거나 나중에 다시 일본에 올 예정이라면 돌려받을 수 있는 보증금 ¥500을 포함해 ¥2,000인 ICOCA를 사세요. PASMO PASSPORT는 더 이상 판매하지 않습니다. 모든 카드는 같은 전국 네트워크에서 사용할 수 있습니다. ${TODAY} 확인.`,
  },
  {
    q: "교통카드 보증금은 돌려받을 수 있나요?",
    a: `네, Suica, PASMO, ICOCA, TOICA 카드라면 돌려받을 수 있습니다. 발행사의 역에 카드를 반납하면 보증금 ¥500과 잔액을 돌려받으며, 수수료 ¥220은 잔액에서 뺍니다. JR 동일본의 예시에 따르면 잔액 ¥1,000인 카드는 ¥1,280, 잔액이 없는 카드도 ¥500이 환불됩니다. Suica는 JR 동일본 역에서만 반납할 수 있습니다. Welcome Suica, Welcome Suica Mobile, TOURIST PASMO는 보증금이 없고 환불도 되지 않으며, 지갑 앱의 ICOCA는 지갑 앱으로 환불할 수 없습니다. ${TODAY} 확인, PASMO의 수수료는 ${CHECKED} 확인.`,
  },
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "일본 교통카드 추천" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
      {children}
    </p>
  );
}

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function KlookPicks({ items }: { items: KlookPath[] }) {
  return (
    <ul className={styles.pickList} style={{ marginTop: "1rem" }}>
      {items.map((item) => (
        <li key={item.url}>
          <span className={styles.proIcon}>▸</span>
          <span>
            <strong>{item.label}</strong> — {item.why}{" "}
            <KlookLink href={item.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600, whiteSpace: "nowrap" }}>
              {item.cta}
            </KlookLink>
          </span>
        </li>
      ))}
    </ul>
  );
}

function Buttons({ items, marginTop }: { items: { label: string; url: string }[]; marginTop: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop }}>
      {items.map((b) => (
        <KlookLink key={b.url} href={b.url} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
          {b.label}
        </KlookLink>
      ))}
    </div>
  );
}

export default function KoIcCardsJapanPage({ updated }: { updated: PageUpdated }) {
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
            여행자를 위한 교통카드(IC 카드) 정리: Welcome Suica(웰컴 스이카), Welcome Suica Mobile, TOURIST PASMO, ICOCA,
            TOICA와 일반 카드의 구매처, 보증금, 유효기간, 환불을 비교했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${TODAY} 확인`, "운영사 공식 가격만", "카드 7종 비교"].map((t) => (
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
              일본 교통카드 추천은 도쿄 도착이면 웰컴 스이카(Welcome Suica) 또는 TOURIST PASMO입니다. 웰컴 스이카는 나리타
              공항 제1·제2·3터미널역과 하네다 공항 제3터미널(도쿄 모노레일)역에서 ¥1,000~¥10,000에, TOURIST PASMO는
              하네다 게이큐역(¥1,000~¥10,000)과 나리타 게이세이역(¥2,000)에서 팔며, 둘 다 보증금이 없고 28일 동안 씁니다.
            </strong>{" "}
            <strong>
              2026년 3월 25일부터는 간토 11개 철도 사업자(54개 노선, 729개 역)에서 신용카드 터치 승차도 되지만 JR 동일본은
              대상이 아니므로, 교통카드를 기본으로 두세요.
            </strong>{" "}
            JR 동일본·PASMO·도쿄 메트로 공식 페이지에서 {C01_CHECKED}에 확인했습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>
              Suica(스이카), PASMO(파스모), ICOCA(이코카), TOICA(토이카)는 모두 같은 전국 네트워크에서 사용할 수
              있습니다. 상호 이용하는 10종 교통카드의 이용 지역의 열차, 지하철, 버스와 IC 마크가 있는 매장에서 결제할 수
              있으므로, 아이폰이라면 지갑 앱에 1장을 추가하고(보증금 없음), 그렇지 않다면 나리타나 하네다에 도착해 Welcome
              Suica나 TOURIST PASMO를, 간사이 공항에서는 ICOCA를 사면 됩니다.
            </strong>{" "}
            <strong>
              여행자용 카드 2종은 ¥1,000~¥10,000(TOURIST PASMO는 나리타에서 ¥2,000)이며 보증금이 없고 28일 동안
              유효하며 환불되지 않습니다. 일반 Suica, PASMO, ICOCA, TOICA에는 보증금 ¥500이 들어 있고, 반납하면 보증금과
              함께 잔액에서 수수료 ¥220을 뺀 금액을 돌려받습니다(ICOCA와 TOICA는 보증금 포함 ¥2,000).
            </strong>{" "}
            {/* R02 (31 Dec 2026): ICOCA price and sale points in one sentence. */}
            <a href="#icoca" style={linkStyle}>ICOCA 카드</a>는 간사이의 JR 서일본 매표소와 ICOCA 마크 발매기에서 현금
            ¥2,000(사용 가능 금액 ¥1,500)에 살 수 있고, 여행자는 간사이 공항역 매표소에서 여행자 디자인 ICOCA를 삽니다(JR
            서일본 공식 페이지에서 {ICOCA_CHECKED} 확인). JR 동일본의 Welcome Suica Mobile 앱으로 아이폰 사용자는 180일 동안 쓸 수 있는 Suica를 만들 수 있고, 일본
            밖에서 산 안드로이드 기기는 대체로 지원하지 않으며, PASMO PASSPORT는 더 이상 판매하지 않습니다. JR 동일본,
            PASMO, JR 서일본, JR 도카이 공식 페이지에서 {TODAY}에 확인했습니다.
          </p>
          <p className={styles.bodyText}>
            어느 카드든 일본의 모든 교통카드 이용 지역에서 열차, 지하철, 버스를 탈 수 있고, IC 마크가 있는 편의점과
            자동판매기에서도 결제할 수 있습니다. 규칙은 한 번의 승차로 한 이용 지역에서 다른 이용 지역으로 넘어갈 수 없다는
            것 하나입니다. 클룩에서도 일본에서 수령하는 Suica를 판매합니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "0.75rem" }}>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              클룩에서 Suica 교통카드 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            이 페이지는 <strong>교통카드</strong>(Suica, PASMO, ICOCA)를 다룹니다. 매장, 호텔, ATM에서 쓸 신용카드나
            체크카드는{" "}
            <Link href="/ko/guides/money/best-travel-card-japan" style={linkStyle}>
              일본 여행 카드 추천 가이드
            </Link>
            를, 발매기에서 충전할 현금은{" "}
            <Link href="/guides/money/atms-in-japan" style={linkStyle}>
              해외 발급 카드를 쓸 수 있는 일본 ATM 가이드(영어)
            </Link>
            를 보세요.
          </p>
        </section>

        <KlookTripPrep
          label="출발 전에 결제"
          heading="교통카드 외에 도착 전에 예약할 것은 무엇인가요?"
          intro="교통카드는 탈 때마다 운임을 결제할 뿐이고, 지하철 패스, 공항 특급 좌석, 모바일 데이터는 살 수 없습니다. 모두 출발 전에 클룩에서 예약할 수 있으니, 공항 열차는 도착하는 공항에 맞춰 고르세요."
          items={payBeforeLand}
          headingLevel={3}
        />
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어떤 카드</p>
                <p className={styles.verdictStatValue}>Suica, PASMO, ICOCA 모두 같은 네트워크</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>보증금</p>
                <p className={styles.verdictStatValue}>¥500, 환불 가능(잔액에서 수수료 ¥220)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>보증금 없는 여행자용 카드</p>
                <p className={styles.verdictStatValue}>Welcome Suica와 TOURIST PASMO, 28일</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>아이폰</p>
                <p className={styles.verdictStatValue}>지갑 앱에 Suica, PASMO, ICOCA, TOICA</p>
              </div>
            </div>
            <KlookLink href={SUICA_URL} className={styles.verdictBtn} target="_blank" rel={KLOOK_REL}>
              클룩에서 Suica 보기 →
            </KlookLink>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>한눈에 보기</span>
          <h2 className={styles.sectionTitle}>Suica, PASMO, ICOCA, TOICA는 차이가 있나요?</h2>
          <p className={styles.bodyText}>
            열차를 탈 때는 차이가 없습니다. Suica, PASMO, ICOCA, TOICA 모두 같은 전국 네트워크에서 개찰구를 통과할 수 있고,
            일반 카드는 보증금 ¥500과 환불 수수료 ¥220도 같습니다. 다른 점은 발행사와 기본 이용 지역, 처음 살 때의
            가격(PASMO ¥1,000, ICOCA와 TOICA ¥2,000), 그리고 보증금 없는 여행자용 카드가 있는지입니다. Suica와 PASMO에는
            있고, ICOCA에는 보증금이 들어 있는 여행자 디자인 카드가 있으며, TOICA에는 없습니다.
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="도착 직후 지도와 환승 앱을 쓰려면 데이터가 필요합니다:" />
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>카드</th>
                    <th>기본 이용 지역, 발행사</th>
                    <th>여행자용 카드</th>
                    <th>보증금</th>
                    <th>환불</th>
                    <th>아이폰 / 안드로이드</th>
                  </tr>
                </thead>
                <tbody>
                  {vsRows.map((row) => (
                    <tr key={row.card} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "110px" }}>{row.card}</td>
                      <td style={{ ...cell, minWidth: "160px" }}>{row.area}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.visitor}</td>
                      <td style={{ ...cell, minWidth: "140px" }}>{row.deposit}</td>
                      <td style={{ ...cell, minWidth: "180px" }}>{row.refund}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            최종 확인: {LAST_CHECKED_ISO}. <Src href={SOURCES.suica}>JR 동일본 Suica</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaBuy}>Welcome Suica</Src>, <Src href={SOURCES.welcomeSuicaMobile}>Welcome Suica Mobile</Src>,{" "}
            <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>, <Src href={SOURCES.icoca}>JR 서일본 ICOCA</Src>,{" "}
            <Src href={SOURCES.toicaBuy}>JR 도카이 TOICA</Src>, <Src href={SOURCES.toicaRefund}>TOICA 환불</Src>. 아이폰의
            ICOCA는 2026년 11월 27일, 안드로이드의 PASMO는 2026년 11월 11일에 확인했습니다.
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>
            여행자용 카드를 포함한 모든 카드 비교
          </h3>
          <p className={styles.bodyText}>
            아래 8개 상품의 판매처, 처음 살 때의 가격, 유효기간, 스마트폰 등록 여부를 운영사의 안내 문구와 확인 날짜와 함께
            정리했습니다. 공개된 수치가 없는 항목은 그렇게 표시했습니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>카드</th>
                    <th>발행사</th>
                    <th>구매처</th>
                    <th>보증금</th>
                    <th>환불</th>
                    <th>유효기간</th>
                    <th>아이폰 / 안드로이드</th>
                  </tr>
                </thead>
                <tbody>
                  {cardRows.map((row) => (
                    <tr key={row.card + row.sub} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>
                        {row.card}
                        <span className={styles.tdBestFor} style={{ display: "block", fontWeight: 400 }}>{row.sub}</span>
                      </td>
                      <td style={{ ...cell, minWidth: "120px" }}>{row.issuer}</td>
                      <td style={{ ...cell, minWidth: "220px" }}>{row.buy}</td>
                      <td style={cell}>{row.deposit}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.refund}</td>
                      <td style={cell}>{row.valid}</td>
                      <td style={{ ...cell, minWidth: "200px" }}>{row.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            최종 확인: {LAST_CHECKED_ISO}. 출처: <Src href={SOURCES.suica}>JR 동일본 Suica</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaBuy}>JR 동일본 Welcome Suica</Src>, <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>,{" "}
            <Src href={SOURCES.pasmoVisitors}>PASMO 여행자 안내</Src>, <Src href={SOURCES.icoca}>JR 서일본 ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>Apple Pay의 ICOCA</Src>, <Src href={SOURCES.toicaBuy}>JR 도카이 TOICA 구매</Src>,{" "}
            <Src href={SOURCES.toicaRefund}>TOICA 환불</Src>, <Src href={SOURCES.toicaIos}>아이폰의 TOICA</Src>. PASMO의 카드
            가격과 수수료 ¥220, ICOCA 카드 환불은 {CHECKED}에, Welcome Suica Mobile은 East Japan Railway Company의 App
            Store 페이지에서 {RECHECKED}에 확인했습니다. 일반 Suica와 PASMO는 2023년 반도체 부족으로 판매가 중단되었다가
            2025년 3월 1일에 다시 판매되었습니다.
          </SourceNote>
        </section>

        {/* Next step: the localized counterpart of the English page's <NextStepCards /> set (lib/next-step.ts). */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>첫 승차 전에: 공항 구간과 지하철</h2>
          <p className={styles.bodyText}>
            교통카드는 탈 때마다 결제합니다. 아래는 승차권으로 미리 사 두면 좋은 구간과, 교통카드를 가장 많이 쓸 노선
            근처의 숙소입니다.
          </p>
          <div className={styles.sameDayGrid}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>나리타 공항 → 도쿄</span>
              <span className={styles.sameDayTitle}>{"게이세이 스카이라이너 승차권"}</span>
              <span className={styles.sameDayWhy}>출발 전에 예약하는 나리타~우에노 지정석입니다. 시내에서는 교통카드로 이동합니다.</span>
              <span className={styles.sameDayCta}>스카이라이너 보기 →</span>
            </KlookLink>
            <KlookLink href={SUBWAY_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>도쿄 지하철 패스</span>
              <span className={styles.sameDayTitle}>{"도쿄 서브웨이 티켓(24 / 48 / 72시간)"}</span>
              <span className={styles.sameDayWhy}>도쿄 메트로와 도에이를 24, 48, 72시간 동안 무제한으로 탈 수 있습니다. 하루에 여러 번 탄다면 교통카드로 결제하는 것보다 저렴합니다.</span>
              <span className={styles.sameDayCta}>서브웨이 티켓 보기 →</span>
            </KlookLink>
            <KlookLink href={HANEDA_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>하네다 공항 → 도쿄</span>
              <span className={styles.sameDayTitle}>{"하네다 공항 리무진 버스"}</span>
              <span className={styles.sameDayWhy}>하네다의 각 터미널에서 신주쿠, 이케부쿠로, 디즈니 리조트 등 호텔 정류장까지 가는 버스로, 짐을 들고 열차를 갈아타지 않아도 됩니다.</span>
              <span className={styles.sameDayCta}>하네다 버스 보기 →</span>
            </KlookLink>
            <KlookLink href={hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
              <span className={styles.sameDayKind}>도쿄 숙소</span>
              <span className={styles.sameDayTitle}>{"신주쿠 주변 호텔"}</span>
              <span className={styles.sameDayWhy}>JR, 도쿄 메트로, 도에이, 사철이 모이는 역이므로 교통카드를 쓰는 대부분의 날에 환승 없이 이동을 시작할 수 있습니다.</span>
              <span className={styles.sameDayCta}>클룩에서 호텔 보기 →</span>
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            위 링크는 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 가격과 예약
            가능 여부는 클룩 기준이므로 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>간단한 답</span>
          <h2 className={styles.sectionTitle}>일본의 교통카드(IC 카드)란 무엇인가요?</h2>
          <p className={styles.bodyText}>
            교통 운임을 내는 선불식 비접촉 스마트카드로, 전자화폐로도 쓸 수 있습니다. 현금으로 충전한 뒤 들어갈 때와 나올
            때 개찰구 리더기에 대면 운임이 차감되므로, 운임표를 읽거나 승차권을 사거나 동전을 찾을 필요가 없습니다.
          </p>
          <p className={styles.bodyText}>
            무엇보다 이용 지역에 따라 카드를 고를 필요가 사실상 없다는 점이 중요합니다. Kitaca, PASMO, Suica, TOICA, manaca, ICOCA,
            PiTaPa, SUGOCA, nimoca, Hayakaken 10종은 2013년 3월 23일부터 상호 이용되므로, 나리타에서 산 Suica로 후쿠오카의
            개찰구를, 간사이 공항에서 산 ICOCA로 도쿄의 개찰구를 통과할 수 있습니다. 고를 것은 <em>카드의 종류</em>입니다.
            반납할 수 있는 보증금 ¥500 카드, 반납할 수 없는 28일짜리 여행자용 카드, 또는 스마트폰에만 있는 카드입니다.
          </p>
          <p className={styles.bodyText}>
            개찰구 밖에서는 IC 마크가 있는 매장에서 결제할 수 있습니다. 세븐일레븐은 신용카드, QR 코드 결제와 함께 교통카드
            전자화폐를 안내하고, 여러 전자화폐를 받는 코카콜라 자동판매기는 10종 카드를 모두 안내하며, 도쿄의 km 택시도 10종의 IC
            브랜드를 안내합니다. 다만 코카콜라는 받는 카드가 기기마다 다르다고 분명히 밝히고 있습니다. 신용카드로 같은
            결제를 할 수 있는 곳과 없는 곳은{" "}
            <Link href="/guides/money/contactless-payment-japan" style={linkStyle}>
              일본 비접촉식 결제 가이드(영어)
            </Link>
            에서 장소별로 정리했습니다.
          </p>
        </section>

        {/* R02 (31 Dec 2026): the English page's "What Is an ICOCA Card?" section (id="icoca"). */}
        <section id="icoca" className={styles.comparisonSection} style={{ scrollMarginTop: "80px" }}>
          <span className={styles.sectionLabel}>ICOCA</span>
          <h2 className={styles.sectionTitle}>ICOCA(이코카) 카드란 무엇인가요?</h2>
          <p className={styles.bodyText}>
            ICOCA는 오사카, 교토 등 간사이 지역의 JR 서일본이 발행하는 충전식 교통카드입니다. 보증금 ¥500을 포함해
            ¥2,000(사용 가능 금액 ¥1,500)이고, JR 서일본 매표소와 ICOCA 마크가 있는 발매기에서 현금으로 사며, 일본 전국의
            열차, 버스, IC 마크가 있는 매장에서 쓸 수 있습니다. 외국 여권으로 여행하는 사람은 간사이 공항역 매표소에서
            여행자 디자인 ICOCA를 살 수 있고, 아이폰이라면 보증금 없이 지갑 앱에 ICOCA를 추가할 수 있습니다. {ICOCA_CHECKED}{" "}
            확인.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>ICOCA</th>
                    <th>JR 서일본 등의 공식 안내</th>
                    <th>출처</th>
                  </tr>
                </thead>
                <tbody>
                  {icocaRows.map((row) => (
                    <tr key={row.item} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "130px" }}>{row.item}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "280px" }}>{row.value}</td>
                      <td style={{ fontSize: "0.82rem", color: "var(--text-muted)", minWidth: "140px" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            최종 확인: {ICOCA_CHECKED_ISO}. <Src href={SOURCES.icoca}>JR 서일본 ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>Apple Pay의 ICOCA</Src>, <Src href={SOURCES.icocaBuy}>ICOCA 구매</Src>,{" "}
            <Src href={SOURCES.icocaRefund}>ICOCA 환불</Src>, <Src href={SOURCES.mobileIcoca}>모바일 ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaHarukaEnd}>JR 서일본 2023년 7월 26일 발표</Src>,{" "}
            <Src href={SOURCES.harukaOneWay}>WEST QR HARUKA 편도 티켓</Src>,{" "}
            <Src href={SOURCES.kansaiOnePass}>KANSAI ONE PASS</Src>,{" "}
            <Src href={SOURCES.kansaiOnePassEnd}>판매 종료 공지</Src>.
          </SourceNote>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA &amp; HARUKA는 지금도 파나요?</h3>
          <p className={styles.bodyText}>
            아니요. JR 서일본은 ICOCA를 가진 사람이 늘었다며 2023년 9월 30일에 ICOCA &amp; HARUKA 세트 판매를
            끝냈습니다. 지금은 따로 삽니다. ICOCA는 간사이 공항역에서, 하루카는 WEST QR HARUKA 편도 티켓(성인 기준 교토
            ¥2,700, 오사카·신오사카 ¥1,900, 덴노지 ¥1,600)으로 사며, JR 서일본은 이 티켓을 역이 아니라 일본 밖의 여행사를
            통해 판매합니다. ICOCA 계열 여행자용 카드인 KANSAI ONE PASS(¥3,000)도 신규 발행이 끝났고, 혜택은 2027년 3월에
            종료됩니다. {ICOCA_CHECKED} 확인.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>ICOCA는 어떻게 환불하나요?</h3>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
            <li>
              ICOCA 이용 지역의 JR 서일본 역으로 가져갑니다. 미도리노마도구치, 또는 환불액이 ¥10,000 미만인 무기명
              ICOCA라면 분홍색 발매기에서도 됩니다. 0:50~5:00에는 취급하지 않습니다.
            </li>
            <li>
              잔액에서 수수료 ¥220을 뺀 금액과 보증금 ¥500을 돌려받습니다. 잔액 ¥1,000이면 ¥1,280, 잔액이 ¥220 이하이면
              ¥500만 돌려받습니다.
            </li>
            <li>지갑 앱의 ICOCA는 보증금이 없고 Apple 지갑으로 환불할 수 없으므로 잔액을 다 쓰세요.</li>
          </ol>
          <SourceNote>JR 서일본 ICOCA 환불 안내에서 {ICOCA_CHECKED} 확인.</SourceNote>
          <Buttons items={[{ label: "클룩에서 JR 하루카 티켓 보기 →", url: HARUKA_URL }]} marginTop="0.75rem" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>일본 교통카드 추천: 2026년에 여행자는 어떤 카드를 사야 하나요?</h2>
          <p className={styles.bodyText}>
            아이폰이라면 지갑 앱의 Suica, PASMO 또는 ICOCA(보증금 없음)를 쓰세요. 그렇지 않다면 나리타나 하네다로 한 번
            여행할 때는 Welcome Suica나 TOURIST PASMO를, 간사이 공항으로 도착하거나 다시 올 예정이라면 보증금 ¥500을 포함해
            ¥2,000인 ICOCA를 사세요. {TODAY} 확인.
          </p>
          <p className={styles.bodyText}>
            먼저 기한이 있는 카드와 반납하는 카드 중에서 고르세요. 도쿄에서 4주 미만 머물고 다시 올 계획이 없다면 보증금 없는{" "}
            <strong>Welcome Suica</strong>나 <strong>TOURIST PASMO</strong>(28일, 환불 없음)를, 아이폰이라면{" "}
            <strong>Welcome Suica Mobile</strong> 앱(180일)을 쓰세요. 간사이로 도착하거나 오래 머물거나 다시 올 예정이라면
            잔액에 기한이 없는 보증금 ¥500의 <strong>ICOCA</strong>, <strong>Suica</strong>, <strong>PASMO</strong>를
            사세요. Suica와 PASMO 중에서는 눈앞의 발매기에서 파는 카드를 사면 됩니다.
          </p>
          <p className={styles.bodyText}>
            운영사의 조건으로 보면 두 카드는 같은 상품입니다. 구매 가격에 보증금 ¥500이 들어 있고, 환불할 때 잔액에서 수수료
            ¥220을 빼고 ¥500은 그대로 돌려주며, 잔액 한도는 ¥20,000이고, 사용할 수 있는 곳도 전국 같습니다. PASMO의 새 카드
            가격은 보증금 포함 ¥1,000이며, Suica도 JR 동일본 발매기에서 같은 방식으로 판매합니다.
          </p>
          <p className={styles.bodyText}>
            실제 차이는 어디서 파느냐입니다. <strong>Suica</strong>는 Suica 이용 지역의 JR 동일본 발매기에서 팔기 때문에 JR
            노선으로 도착하면 Suica를 사게 됩니다. <strong>PASMO</strong>는 PASMO 협의회 사업자(도쿄 메트로, 도에이, 사철,
            버스 회사)가 판매하며 판매처가 사업자마다 다르므로, PASMO 공식 사이트도 각 사업자의 페이지를 확인하라고
            안내합니다. <strong>ICOCA</strong>는 JR 서일본의 카드로, JR 서일본이 간사이 공항 도착 여행자에게 안내하는
            카드입니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>달라진 점</span>
          <h2 className={styles.sectionTitle}>일본에 새로운 교통카드가 나왔나요?</h2>
          <p className={styles.bodyText}>
            네. PASMO PASSPORT를 대체한 <strong>TOURIST PASMO</strong>입니다. 나리타 제1터미널역과 제2터미널역의
            스카이라이너·게이세이 인포메이션 센터에서 ¥2,000, 하네다의 게이큐 발매기에서 ¥1,000~¥10,000에 판매하며,
            보증금이 없고 28일 동안 유효하며 환불되지 않습니다. PASMO는 PASMO PASSPORT 이용 규정이 2024년 10월 4일에
            폐지되었다고 안내하며, 2026년 4월 17일 공지에서 새 카드를 발표했습니다. {TODAY} 확인.
          </p>
          <p className={styles.bodyText}>
            스마트폰 관련 변화도 두 가지 있습니다. JR 동일본의 <strong>Welcome Suica Mobile</strong> 앱은 보증금 없이
            아이폰에 180일 동안 쓸 수 있는 Suica를 발급하고({RECHECKED} 확인), 2026년 3월 17일부터{" "}
            <strong>TOICA</strong>를 아이폰이나 안드로이드에 등록할 수 있으며 JR 서일본이 &lsquo;ICOCA(TOICA 모델)&rsquo;로
            발행합니다(JR 도카이, {TODAY} 확인). 또 일반 카드 판매도 재개되었습니다. 반도체 부족으로 무기명 Suica와 PASMO는
            2023년 6월, 기명 카드는 2023년 7월에 판매가 중단되었고, 기명 카드는 2024년 9월 1일, 무기명 카드는 2025년 3월
            1일에 판매가 재개되어 지금은 역에서 바로 살 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도쿄 밖에서</span>
          <h2 className={styles.sectionTitle}>ICOCA를 도쿄에서 쓸 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. ICOCA, Suica, PASMO, TOICA는 2013년 3월 23일에 시작된 상호 이용 제도의 10종 카드에 속하므로, 간사이 공항에서
            산 ICOCA로 JR 동일본, 도쿄 메트로, 도에이, 도쿄의 버스를 탈 수 있고, 나리타에서 산 Suica로도 오사카 메트로, 교토
            지하철, 교토 시내버스, JR 서일본을 탈 수 있습니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            제한은 두 가지입니다. 한 번의 승차로 한 교통카드 이용 지역에서 다른 지역으로 넘어갈 수 없으므로 도쿄에서
            오사카까지는 신칸센 승차권을 사야 합니다. 또 보증금 ¥500은 발행사에서만 돌려받을 수 있습니다. ICOCA는 JR 서일본
            매표소, Suica는 JR 동일본 역에서만 반납할 수 있으므로, 보증금을 돌려받으려면 간사이를 떠나기 전에 ICOCA를
            반납하거나 다음 여행을 위해 보관하세요. {TODAY} 확인.
          </p>
          <p className={styles.bodyText}>
            교토에서는 교통카드가 더 저렴한 경우가 많습니다. 시버스 운임은 ¥230, 지하철·버스 1일권은 ¥1,100이므로 5회 이상
            타야 1일권이 더 저렴합니다.{" "}
            <Link href="/guides/transport/kyoto-subway-bus-pass" style={linkStyle}>
              교토 지하철·버스 패스 가이드(영어)
            </Link>
            에서 사찰 관광 하루를 계산했고, 오사카는{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 1일권 가이드
            </Link>
            에서 ¥240 운임 기준으로 같은 계산을 했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>ICOCA vs TOICA</span>
          <h2 className={styles.sectionTitle}>ICOCA와 TOICA는 무엇이 다른가요?</h2>
          <p className={styles.bodyText}>
            발행사와 기본 이용 지역만 다릅니다. ICOCA는 JR 서일본(오사카, 교토, 간사이 공항), TOICA는 JR 도카이(나고야,
            시즈오카)의 카드이며, 둘 다 보증금 ¥500을 포함해 ¥2,000이고 일본의 모든 교통카드 이용 지역에서 쓸 수 있습니다.{" "}
            {TODAY} 확인.
          </p>
          <p className={styles.bodyText}>
            조건도 거의 같습니다. JR 도카이는 TOICA를 1종류만 ¥2,000에 판매하며 그중 ¥500이 보증금이므로 카드 잔액은
            ¥1,500입니다. JR 서일본은 간사이 공항역 매표소에서 여행자 디자인 ICOCA를 ¥500 포함 ¥2,000에, 외국 여권 소지자에게
            1인 1장 판매합니다. TOICA 환불은 잔액에서 ¥220을 뺀 금액과 보증금 ¥500(잔액이 ¥220 이하이면 ¥500만)으로 ICOCA와
            같은 계산입니다. 스마트폰에서는 두 카드가 하나로 통합되었습니다. 2026년 3월 17일부터 지갑 앱에 추가하거나 모바일 ICOCA
            앱에서 발급한 TOICA는 JR 서일본이 운영하는 &lsquo;ICOCA(TOICA 모델)&rsquo;가 되며, 지갑 앱의 ICOCA는 지갑
            앱으로 환불할 수 없습니다. 도착한 공항이나 역에서 파는 카드를 사면 됩니다. 간사이에 도착하면 ICOCA, 나고야에서
            시작하면 TOICA입니다. 도쿄에서 나고야로 가는 신칸센 요금과 예매 방법은{" "}
            <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>
              도쿄 나고야 신칸센
            </Link>
            가이드를 참고하세요.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            최종 확인: {LAST_CHECKED_ISO}. <Src href={SOURCES.icoca}>JR 서일본 ICOCA</Src>,{" "}
            <Src href={SOURCES.icocaApplePay}>Apple Pay의 ICOCA</Src>, <Src href={SOURCES.toicaBuy}>JR 도카이 TOICA 구매</Src>,{" "}
            <Src href={SOURCES.toicaRefund}>TOICA 환불</Src>, <Src href={SOURCES.toicaIos}>아이폰의 TOICA</Src>.
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>스마트폰</span>
          <h2 className={styles.sectionTitle}>해외 발급 카드로 아이폰에 Suica를 추가할 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 아이폰 7 이상에서는 지갑 앱에 보증금 ¥500 없이 새 Suica를 추가하고 Apple Pay의 결제 카드로 충전할 수
            있습니다. JR 동일본의 Welcome Suica Mobile 앱(iOS 17.2 이상, 180일, 환불 없음)도 &lsquo;Apple Pay에 등록한
            신용카드로&rsquo; 충전합니다. JR 동일본과 Apple 모두 어떤 해외 발급 카드 브랜드를 받는지 공개하지 않으므로
            대비용으로 엔화 현금을 조금 준비하세요. 실물 Suica는 현금으로만 충전할 수 있습니다. 일본 밖에서 산 안드로이드
            기기는 대체로 불가능합니다. PASMO는 그런 기기가 모바일 PASMO와 호환되지 않는다고 안내하며, Welcome Suica
            Mobile은 아이폰 전용입니다. {TODAY} 확인.
          </p>
          <p className={styles.bodyText} style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            최종 확인: {LAST_CHECKED_ISO}. <Src href={SOURCES.welcomeSuicaMobile}>JR 동일본 Welcome Suica Mobile</Src>,{" "}
            <Src href={SOURCES.welcomeSuicaMobileApp}>App Store의 Welcome Suica Mobile</Src>,{" "}
            <Src href={SOURCES.suica}>JR 동일본 Suica(현금 충전만 가능)</Src>, <Src href={SOURCES.pasmoVisitors}>PASMO 여행자 안내</Src>.
          </p>
          <p className={styles.bodyText}>
            아이폰에서는 실물 카드가 없어도 지갑 앱에서 새 카드를 만들 수 있습니다. Apple의 안내 순서는 추가 → 교통카드 →{" "}
            <strong>Suica, PASMO, ICOCA 또는 TOICA</strong> 선택 → 새 카드 추가 → 금액 선택입니다. 실물 카드를 받지 않으므로
            보증금 ¥500이 없고, 휴대폰 잠금을 풀지 않고 개찰구를 통과할 수 있는 익스프레스 모드는 처음 추가한 교통카드에
            자동으로 켜지며 한 번에 1장에만 설정됩니다. 안드로이드는 도착 후가 아니라 출발 전에 확인하세요. PASMO는 일본 밖에서
            산 기기는 대체로 호환되지 않는다고 안내하며, Welcome Suica Mobile은 JR 동일본이 2027년 상반기에 계획한 삼성 갤럭시
            버전이 나오기 전까지 아이폰 전용입니다. {RECHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            앱을 쓰면 실물 카드의 현금 충전 규칙을 피할 수 있습니다. 스마트폰의 Suica는 지갑 앱에 등록한 결제 카드로
            충전합니다. 그 카드가 Wise 카드라면{" "}
            <Link href="/ko/guides/money/wise-card-japan" style={linkStyle}>
              일본에서 Wise 카드 쓰기 가이드
            </Link>
            에서 환전 수수료와 무료 ATM 인출 한도를 확인하세요.
          </p>
          <div className={styles.whoForGrid}>
            {mobileSections.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스와 함께</span>
          <h2 className={styles.sectionTitle}>JR 패스가 있어도 교통카드가 필요한가요?</h2>
          <p className={styles.bodyText}>
            네. 재팬 레일 패스는 JR만 이용할 수 있으므로 도쿄 메트로, 도에이 지하철, 모든 사철과 대부분의 시내버스는 패스로 탈
            수 없고, 편의점, 자동판매기, 택시에서도 쓸 수 없습니다. 도쿄에서 관광하는 날에는 이동의 대부분이 여기에 해당하며,
            패스로는 이 비용을 결제할 수 없습니다.
          </p>
          <p className={styles.bodyText}>
            교통카드 비용은 JR 패스 가격에 비하면 매우 작으므로 고민할 필요가 없습니다. 전국용 일반실 7일권은 온라인 구매 시 ¥50,000, 해외 판매처의 교환권은
            ¥53,000이며({PASS_CHECKED} 확인), 함께 쓸 교통카드는 돌려받는 보증금 ¥500이면 됩니다.{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={linkStyle}>
              JR 패스 가이드
            </Link>
            에서 실제로 탈 구간과 패스 가격을 비교했습니다.
          </p>
          <KlookPicks items={jrPassPaths} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>계산</span>
          <h2 className={styles.sectionTitle}>교통카드와 지하철 패스 중 무엇이 더 저렴한가요?</h2>
          <p className={styles.bodyText}>
            대부분의 날은 교통카드가 더 저렴하며, 예외도 분명합니다. 도쿄 메트로의 성인 IC 운임은 1~6km ¥178부터 28~40km
            ¥324까지이므로, 짧은 구간 3~4회는 교통카드로 약 ¥550~¥700입니다. 패스는 ¥1,000짜리 24시간권이라면 하루 약 5~6회,
            ¥2,000짜리 72시간권이라면 하루 약 4회 이상 타야 더 저렴합니다. 지하철을 많이 타는 날은 패스를, JR, 버스와 그 밖의
            결제는 교통카드를 함께 쓰세요.
          </p>
          <Buttons items={passOrCardButtons} marginTop="0.75rem" />
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>교통카드와 패스의 하루 비용 비교</h3>
          <div className={styles.tableWrap} style={{ marginTop: "0.75rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>하루 일정</th>
                    <th>교통카드</th>
                    <th>패스</th>
                    <th>더 저렴한 쪽</th>
                  </tr>
                </thead>
                <tbody>
                  {dayRows.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider} style={{ minWidth: "200px" }}>{row.day}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "160px" }}>{row.ic}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.pass}</td>
                      <td style={{ ...cell, fontSize: "0.84rem" }}>{row.winner}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            도쿄 운임은 {CHECKED}, 오사카는 {OSAKA_CHECKED}에 확인했고, 교토 운임은 이 사이트의 교토 패스 가이드 기준입니다.
            가장 짧은 운임 구간으로 계산했으므로 거리가 길수록 각 일정에서 패스가 더 유리해집니다.
          </p>
          <h3 className={styles.stepTitle} style={{ marginTop: "1.25rem" }}>패스별 교통카드와 비교</h3>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>선택지</th>
                    <th>가격</th>
                    <th>몇 회 이상 타면 더 저렴한지</th>
                    <th>이용 범위</th>
                  </tr>
                </thead>
                <tbody>
                  {passRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.option}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.price}</td>
                      <td style={{ ...cell, fontSize: "0.84rem" }}>{row.breakeven}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "200px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Buttons items={costButtons} marginTop="1rem" />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            가격만으로는 보이지 않는 점이 두 가지 있습니다. 도쿄 서브웨이 티켓은 도쿄 메트로와 도에이에서 쓸 수 있지만{" "}
            <strong>JR은 탈 수 없으므로</strong> 야마노테선에는 교통카드가 필요합니다. 또 해외 여행자와 도쿄 주변 이외 지역에서
            온 일본 국내 여행자에게만 판매하며, 일본에서 살 때는 여권을 확인합니다.{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
              도쿄 서브웨이 티켓 가이드
            </Link>
            와{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 1일권 가이드
            </Link>
            에서 몇 번 타야 이득인지 자세히 계산했고,{" "}
            <Link href="/ko/guides/transport/tokyo-transportation" style={linkStyle}>
              도쿄 교통 가이드
            </Link>
            는 도쿄 메트로, 도에이, JR을 교통카드로 타는 하루 비용과 버스나 택시가 맞는 경우를,{" "}
            <Link href="/guides/transport" style={linkStyle}>
              일본 교통 가이드(영어)
            </Link>
            는 교통카드로 대신할 수 없는 철도 패스와 공항 열차의 가격을 정리했습니다.
          </p>
          <KlookPicks items={passPaths} />
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            도쿄 메트로 운임과 도쿄 서브웨이 티켓 가격은 tokyometro.jp에서 {CHECKED}에, 오사카의 수치는
            subway.osakametro.co.jp와 osp.osaka-info.jp에서 {OSAKA_CHECKED}에 확인했습니다. 클룩 가격은 날짜에 따라 달라지므로
            여기에 적지 않았습니다. 상품 페이지에서 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도착하면</span>
          <h2 className={styles.sectionTitle}>공항에서 교통카드는 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            <strong>나리타와 하네다.</strong> JR 동일본은 나리타 공항 제1터미널역, 나리타 공항 제2·3터미널역, 하네다 공항
            제3터미널역의 전용 발매기에서 Welcome Suica를 판매하며, 이곳과 도쿄, 시부야, 신주쿠, 이케부쿠로, 우에노,
            요코하마, 센다이의 JR EAST Travel Service Center, JAPAN RAIL CAFÉ TOKYO, TAKANAWA GATEWAY Travel Service Center
            창구에서도 판매합니다. PASMO 쪽에서는 TOURIST PASMO를 나리타 제1터미널역과 제2터미널역의 SKYLINER &amp; KEISEI
            INFORMATION CENTER에서 ¥2,000에, 하네다 제1·2터미널과 제3터미널의 게이큐 발매기에서 ¥1,000~¥10,000에
            판매하며, 발매기에서는 신용카드를 쓸 수 있습니다({RECHECKED} 확인). 두 카드 모두 보증금이 없고 남은 잔액은
            환불되지 않습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>간사이.</strong> JR 서일본은 도착 여행자에게 간사이 공항역 미도리노마도구치를 안내하며, 새 ICOCA는 보증금
            ¥500을 포함해 ¥2,000이고 카드 잔액은 ¥1,500입니다. 세 공항 중 이곳에서만 기한이 있는 카드가 아닌 보증금 카드를
            사게 됩니다.
          </p>
          <p className={styles.bodyText}>
            교통카드로 살 수 없는 것이 공항 열차입니다. 아래 특급열차는 모두 운임과 별도로 지정석을 판매하므로 개찰구를
            통과하는 것만으로는 좌석을 살 수 없습니다. 그래서 도착 전에 준비해 두면 좋습니다. 공항별 비교는{" "}
            {/* ko edition of tokyo-airport-transfer since 23 Dec 2026 (jtk-20261223-TR03) */}
            <Link href="/ko/guides/transport/tokyo-airport-transfer" style={linkStyle}>
              도쿄 공항 교통 비교
            </Link>
            와 간사이의{" "}
            <Link href="/ko/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              하루카와 라피트 비교
            </Link>
            를 보세요.
          </p>
          <KlookPicks items={airportPaths} />
        </section>

        <BookingEsimCard lead="이동 중에 지도를 보고 교통카드를 충전하려면 모바일 데이터가 필요합니다." />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>교통카드 구매 순서</h2>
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
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>사용할 수 있는 곳</span>
          <h2 className={styles.sectionTitle}>교통카드는 어디에서 쓸 수 있나요?</h2>
          <p className={styles.bodyText}>
            일본의 모든 교통카드 이용 지역의 열차, 지하철, 버스와, IC 마크가 있는 편의점, 자동판매기, 코인 로커에서 쓸 수
            있습니다. JR 동일본은 Welcome Suica를 상호 이용 로고가 있는 전국의 열차, 버스, 매장, 자동판매기에서 쓸 수 있다고
            안내하며, PiTaPa 지역의 매장은 예외입니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>장소</th>
                    <th>교통카드</th>
                    <th>자세한 내용</th>
                  </tr>
                </thead>
                <tbody>
                  {whereRows.map((row, i) => (
                    <tr key={row.place} style={i === 0 ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "160px" }}>{row.place}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "120px" }}>{row.works}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "260px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.pickGrid} style={{ marginTop: "1rem", gridTemplateColumns: "1fr" }}>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>쓸 수 없는 경우</p>
              <ul className={styles.pickList}>
                {doesNotWork.map((item) => (
                  <li key={item}>
                    <span className={styles.conIcon}>✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <SourceNote>
            네트워크, 버스, 코인 로커, 이용 지역 규정의 최종 확인: {LAST_CHECKED_ISO}.{" "}
            <Src href={SOURCES.welcomeSuica}>JR 동일본 Welcome Suica</Src>, <Src href={SOURCES.suica}>JR 동일본 Suica</Src>,{" "}
            <Src href={SOURCES.pasmoVisitors}>PASMO 여행자 안내</Src>, <Src href={SOURCES.touristPasmo}>TOURIST PASMO</Src>(버스
            충전 한도 ¥10,001). 매장, 자동판매기, 택시 항목은{" "}
            <Link href="/guides/money/cash-vs-card-japan" style={linkStyle}>
              현금과 카드 비교 가이드(영어)
            </Link>
            를 위해 2026년 10월 27일에 확인한 목록입니다.
          </SourceNote>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>교통카드 vs 신용카드</span>
          <h2 className={styles.sectionTitle}>Visa 카드로 터치 결제가 되면 교통카드는 필요 없나요?</h2>
          <p className={styles.bodyText}>
            적어도 도쿄에서는 필요합니다. 비접촉식 Visa 카드로 이제 도쿄 메트로, 도에이와 간토의 다른 철도 9곳(2026년 3월
            25일부터 54개 노선, 729개 역), 오사카 메트로, 난카이, 후쿠오카 시영 지하철의 개찰구를 통과할 수 있습니다. 하지만
            JR 동일본은 두 공식 목록 어디에도 없으므로 야마노테선과 나리타 익스프레스에는 여전히 교통카드나 승차권이
            필요합니다. 매장, 음식점, 호텔 결제는{" "}
            <Link href="/guides/money/contactless-payment-japan" style={linkStyle}>
              비접촉식 결제 가이드(영어)
            </Link>
            를 보세요. 이 표는 개찰구만 다룹니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>장소</th>
                    <th>교통카드(Suica, PASMO, ICOCA)</th>
                    <th>비접촉식 Visa 터치 결제</th>
                    <th>참고</th>
                  </tr>
                </thead>
                <tbody>
                  {tapRows.map((row) => (
                    <tr key={row.where} style={row.conclusion ? { fontWeight: 600 } : undefined}>
                      <td className={styles.tdProvider} style={{ minWidth: "180px" }}>{row.where}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "140px" }}>{row.ic}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "220px" }}>{row.visa}</td>
                      <td style={{ ...cell, fontSize: "0.84rem", minWidth: "180px" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <SourceNote>
            최종 확인: {LAST_CHECKED_ISO}. <Src href={SOURCES.tokyoMetroTap}>도쿄 메트로: 간토 11개 사업자의 터치 결제 승차</Src>와
            미쓰이스미토모카드의 <Src href={SOURCES.stera}>stera transit 사업자 목록</Src>(2026년 10월 말 기준 46개 도도부현,
            237개 도입 발표). 오사카 메트로, 난카이, 후쿠오카의 내용은 이 사이트의 비접촉식 결제 가이드에서 2026년 11월
            12일에 확인한 운영사 수치입니다.
          </SourceNote>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>출국 전에</span>
          <h2 className={styles.sectionTitle}>교통카드 보증금은 돌려받을 수 있나요?</h2>
          <p className={styles.bodyText}>
            Suica, PASMO, ICOCA, TOICA 카드는 반납할 수 있습니다. 보증금 ¥500과, 잔액에서 수수료 ¥220을 뺀 금액이 환불됩니다. 보증금이
            없는 Welcome Suica와 TOURIST PASMO는 환불되지 않습니다. {TODAY} 확인.
          </p>
          <p className={styles.bodyText}>
            Suica는 JR 동일본 매표소에, ICOCA는 ICOCA 이용 지역의 JR 서일본 미도리노마도구치에, PASMO는 PASMO 사업자의 창구에
            반납하세요. 보증금 ¥500과 카드 잔액을 돌려받으며, 수수료 ¥220은 잔액에서 뺍니다. JR 동일본은 잔액으로 수수료를 낼
            수 있는지와 관계없이 ¥500을 돌려준다고 밝히고 있습니다. 잔액 ¥1,000이면 ¥1,280, 잔액 ¥100이면 ¥500, 잔액이
            없어도 ¥500이 환불됩니다. JR 동일본의 Suica는 JR 동일본 역에서만, TOICA는 TOICA 창구에서 같은 조건(잔액에서 ¥220을
            뺀 금액과 ¥500)으로 반납할 수 있습니다. {TODAY} 확인.
          </p>
          <p className={styles.bodyText}>
            Welcome Suica, Welcome Suica Mobile, TOURIST PASMO는 반납할 필요가 없습니다. 보증금을 받지 않았고 어느 카드도 남은
            금액을 환불하지 않습니다. 실물 카드 2종은 구매 후 28일(앱은 180일)이 지나면 사용할 수 없으므로, 27일째에 충전한
            금액은 모두 쓸 생각으로 충전해야 합니다. 대신 마지막 날 아침에 환불 창구에서 줄을 서지 않아도 됩니다.
          </p>
          <p className={styles.bodyText}>
            다시 일본에 올 예정이라면 보증금 카드를 보관하는 편이 대체로 낫습니다. 잔액에 기한이 없기 때문입니다. 다만 JR
            동일본은 10년 동안 사용하지 않은 Suica를 사용할 수 없게 하며, 그때는 잔액을 새 카드로 옮기거나, 잔액에서 수수료를
            뺀 금액과 ¥500을 환불받을 수 있습니다. {CHECKED} 확인.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="일본 교통카드에 대해 자주 묻는 질문" />

        <Related
          items={[
            { href: "/guides/money/contactless-payment-japan", title: "일본에서 비접촉식 결제 카드를 쓸 수 있을까? 지하철, JR, 매장(영어)" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/ko/guides/transport/osaka-metro-pass", title: "오사카 메트로 1일권 2026: ¥820 vs 주유패스" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 내 여행에 맞을까" },
            { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>eSIM도 준비하세요</h2>
            <p className={styles.ctaBannerDesc}>
              교통비는 교통카드로 결제하고, 인터넷 연결은 일본 eSIM으로 준비하세요. 출발 전에 설정해 두면 됩니다.
            </p>
            <Link href="/ko/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              일본 eSIM 추천 보기 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
