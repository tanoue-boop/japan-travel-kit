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
  galaNaebaSkiDayTripTokyo,
  jrEastPass,
  jrTokyoWidePass,
  karuizawaShinkansenDayTrip,
  klookEsim,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import JrEastPassExtras from "../../../../components/JrEastPassExtras";
import Stay22Map from "../../../../components/Stay22Map";

// Korean edition of /guides/transport/jr-east-pass, as of 2026-12-03 (task jtk-20261203-TR03).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every
// price, date and source is the English page's (jreast.co.jp eastpass.html and the 28 January
// 2026 press release, read through the jreast.co.jp-restricted search index; the Tokyo Wide Pass,
// N'EX, Hokuriku Arch Pass and JR Pass figures carried from our own pages); nothing added and no
// first-hand claims.
// Title term: JR 동일본 패스 — JR East's own Korean page (jreast.co.jp/ko/multi/pass/eastpass.html,
// "NEW JR 동일본 패스", and the old "JR 동일본 패스 -도호쿠 지역-") writes the pass this way;
// livejapan.com/ko also uses "JR 이스트 패스(도호쿠)".
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// R05 (7 Dec 2026): synced with the English rewrite — new title, old-vs-new table, area map, Hayabusa/N'EX,
// eki-net break-even table with the Klook CTA under it, 5 FAQs; same numbers and sources as the English page.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/jr-east-pass";
const TITLE = "JR 동일본 패스 2026: 새 가격 ¥35,000·노선도·살 만할까";
const H1 = TITLE;
const DESC =
  "JR 동일본 패스 2026: 5일 ¥35,000, 10일 ¥50,000. 도호쿠·나가노 니가타 패스를 통합한 새 패스의 노선도와 본전 계산.";

// R02 (16 Dec 2026): coverage (✓/✗/extra), break-even and JR East-South Hokkaido tables from
// components/JrEastPassExtras.tsx (same figures as the English page), opening answer and FAQ synced.
// R01 (30 Dec 2026): synced with the English page — price section first (JrEastPassExtras part="price"), one
// affiliate button before the first H2, pass comparison with child prices and days, price FAQ; title unchanged.
const CHECKED_ISO = "2026-12-16";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";
const OLD_TOHOKU = "¥30,000";
const OLD_NAGANO = "¥27,000";
const TOKYO_SENDAI = "¥11,430";
const SENDAI_AOMORI = "¥11,440";
const AOMORI_TOKYO = "¥17,910";
const LOOP_TOTAL = "¥40,780";
const LOOP_SAVING = "¥5,780";
const NEX = "¥3,140";
const LOOP_NEX_TOTAL = "¥47,060";
const LOOP_NEX_SAVING = "¥12,060";

const OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/eastpass.html";
const PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const EKI_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_tohoku_hokkaido_hayabusa_normal.pdf";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "클룩 eSIM 가격 보기 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 판매가 끝난 지역 패스와 새 패스 — 결론 행이 먼저. */
const areaRows = [
  {
    pass: "새 JR 동일본 패스(2026년 3월 14일부터)",
    price: `${PASS_5}(5일) / ${PASS_10}(10일)`,
    covered: "JR 동일본 전 노선(예전 두 지역을 패스 하나로), 제휴 철도, JR·도부 닛코 특급, 일부 JR 버스",
    status: "✓ 판매 중",
  },
  {
    pass: "JR 동일본 패스(도호쿠 지역)",
    price: `${OLD_TOHOKU}(5일) / ¥48,000(10일)`,
    covered: "도호쿠, 아키타, 야마가타 신칸센과 JR 동일본 북부 노선",
    status: "✗ 2026년 3월 13일 판매 종료",
  },
  {
    pass: "JR 동일본 패스(나가노, 니가타 지역)",
    price: `${OLD_NAGANO}(5일)`,
    covered: "조에쓰 신칸센, 조에쓰묘코까지의 호쿠리쿠 신칸센, 나가노와 니가타의 노선",
    status: "✗ 2026년 3월 13일 판매 종료",
  },
  {
    pass: "달라진 점",
    price: "예전 도호쿠 5일권보다 +¥5,000, 나가노·니가타 패스보다 +¥8,000",
    covered: "기존에 패스 2장이 필요했던 여행도 이제는 하나의 패스로 가능합니다. 5일 동안 도호쿠와 니가타·나가노를 모두 가면 예전 두 패스 합계(¥57,000)보다 저렴합니다",
    status: "기존 패스와 신규 패스 비교 모두 연속 사용",
  },
];

/** 패스로 탈 수 있는 신칸센 노선(표로 정리한 노선도). */
const mapRows = [
  { line: "도호쿠 신칸센(하야부사, 야마비코, 나스노)", ends: "도쿄 – 센다이 – 모리오카 – 신아오모리", on: "✓ JR 동일본 구간 전체" },
  { line: "아키타 신칸센(고마치)", ends: "모리오카 – 가쿠노다테 – 아키타", on: "✓ 전 구간" },
  { line: "야마가타 신칸센(쓰바사)", ends: "후쿠시마 – 야마가타 – 신조", on: "✓ 전 구간" },
  { line: "조에쓰 신칸센(도키, 다니가와)", ends: "도쿄 – 에치고유자와(시즌에는 갈라유자와) – 니가타", on: "✓ 전 구간" },
  { line: "호쿠리쿠 신칸센(가가야키, 하쿠타카, 아사마)", ends: "도쿄 – 가루이자와 – 나가노 – 조에쓰묘코", on: "✓ 조에쓰묘코까지만(도야마, 가나자와 불가)" },
  { line: "홋카이도 신칸센", ends: "신아오모리 – 신하코다테호쿠토", on: "✗ JR 홋카이도" },
  { line: "도카이도 신칸센", ends: "도쿄 – 교토 – 오사카", on: "✗ JR 도카이" },
];

const coverageRows = [
  {
    service: "하야부사, 고마치(도호쿠, 아키타 신칸센)",
    allowed: "✓ 도쿄–신아오모리 이용 가능",
    note: "전 좌석이 지정석이므로 타기 전에 지정석권을 받으세요. 신아오모리부터는 JR 홋카이도 노선이라 이용할 수 없습니다.",
  },
  {
    service: "도호쿠, 아키타, 야마가타, 조에쓰 신칸센",
    allowed: "✓ 이용 가능",
    note: "JR 동일본 신칸센의 일반실 지정석과 자유석을 이용할 수 있어 센다이, 모리오카, 아오모리, 아키타, 야마가타, 니가타 모두 패스로 갈 수 있습니다.",
  },
  {
    service: "JR·도부 특급 닛코, 기누가와, 스페이시아 기누가와",
    allowed: "✓ 이용 가능",
    note: "신주쿠에서 닛코, 기누가와 온천으로 가는 직통 특급의 일반실 지정석으로, JR 동일본 보도자료에 나와 있습니다. 일부 JR 버스 노선도 포함됩니다.",
  },
  {
    service: "호쿠리쿠 신칸센, 도쿄–조에쓰묘코",
    allowed: "✓ JR 동일본 구간만",
    note: "가루이자와와 나가노까지는 이동할 수 있습니다. 조에쓰묘코부터는 JR 서일본이 운행하므로 도야마와 가나자와는 이용할 수 없습니다.",
  },
  {
    service: "JR 동일본 특급, 급행, 쾌속, 보통 열차(BRT 포함)",
    allowed: "✓ 이용 가능",
    note: "나리타 공항에서 출발하는 나리타 익스프레스도 포함됩니다.",
  },
  {
    service: "도쿄 모노레일, 아오이모리 철도, IGR 이와테 은하철도, 센다이 공항 철도, 산리쿠 철도, 호쿠에쓰 급행, 에치고 도키메키 철도(나오에쓰–아라이)",
    allowed: "✓ 이용 가능",
    note: "JR 동일본이 이 패스로 이용할 수 있다고 안내한 제휴 철도 노선입니다.",
  },
  {
    service: "홋카이도 신칸센(신아오모리–신하코다테호쿠토)",
    allowed: "✗ 이용 불가",
    note: "JR 홋카이도가 운행합니다. 이 구간용으로 JR 동일본이 JR 동일본·미나미홋카이도 레일 패스를 따로 판매합니다.",
  },
  {
    service: "도카이도 신칸센(도쿄–교토–오사카)",
    allowed: "✗ 이용 불가",
    note: "JR 도카이가 운행하며, JR 동일본의 어떤 패스로도 탈 수 없습니다.",
  },
  {
    service: "그린카와 그란 클래스",
    allowed: "✗ 추가 요금",
    note: "패스는 일반실에만 유효합니다.",
  },
  {
    service: "도쿄 메트로, 도에이 지하철, 시내버스",
    allowed: "✗ 이용 불가",
    note: "시내 이동에는 IC 카드를 사용하세요.",
  },
];

/** 공식 개별 요금(일반실 지정석, 통상기)으로 본 본전 계산 — 결론 행이 먼저. */
const fareRows = [
  { journey: "5일 동안 도쿄 → 센다이 → 신아오모리 → 도쿄", fare: LOOP_TOTAL, pass: PASS_5, note: `✓ 5일권이 ${LOOP_SAVING} 이득` },
  { journey: "도쿄 → 센다이(하야부사)", fare: TOKYO_SENDAI, pass: "—", note: "운임 ¥6,270 + 지정석 특급요금 ¥5,160" },
  { journey: "센다이 → 신아오모리(하야부사)", fare: SENDAI_AOMORI, pass: "—", note: "운임 ¥6,600 + 특급요금 ¥4,840" },
  { journey: "신아오모리 → 도쿄(하야부사)", fare: AOMORI_TOKYO, pass: "—", note: "운임 ¥10,780 + 특급요금 ¥7,130" },
  {
    journey: "같은 일정 + 나리타 익스프레스 왕복",
    fare: LOOP_NEX_TOTAL,
    pass: PASS_5,
    note: `✓ ${LOOP_NEX_SAVING} 이득(N'EX 편도 ${NEX}, ${WIDE_CHECKED} 확인)`,
  },
  { journey: "도쿄 ⇄ 센다이 왕복만", fare: "¥22,860", pass: PASS_5, note: "✗ 패스를 이용하면 ¥12,140이 더 듭니다 — 개별 승차권 구매" },
  {
    journey: "JR 동일본의 예시: N'EX + 센다이 경유 아오모리까지 도호쿠 신칸센",
    fare: `약 ${MODEL_ROUTE}`,
    pass: PASS_5,
    note: `JR 동일본이 제시한 금액, ${FIRST_READ} 확인`,
  },
];

const worthRows = [
  {
    plan: "5일 동안 도쿄 → 센다이 → 아오모리 왕복",
    verdict: "✓ 패스 구매",
    why: `하야부사 3개 구간의 승차권을 따로 구매하면 ${LOOP_TOTAL}, 패스는 ${PASS_5}입니다. N'EX 왕복을 더하면 ${LOOP_NEX_TOTAL}입니다.`,
  },
  {
    plan: "도쿄 ⇄ 센다이만",
    verdict: "✗ 개별 승차권",
    why: `왕복 ${TOKYO_SENDAI} × 2 = ¥22,860으로 ${PASS_5}보다 훨씬 저렴합니다.`,
  },
  {
    plan: "10일 동안 도쿄, 도호쿠 일주, 니가타나 나가노",
    verdict: "✓ 10일권 구매",
    why: `${PASS_10}으로 기존 두 지역의 노선을 모두 이용할 수 있습니다. 2026년 3월 전에는 패스 2장이 필요했습니다.`,
  },
  {
    plan: "도쿄에서 닛코, 가루이자와, 갈라유자와 당일치기만",
    verdict: "✗ 다른 패스",
    why: "3일 ¥16,000인 JR 도쿄 와이드 패스로 절반 이하의 가격으로 이 지역들을 당일치기로 여행할 수 있습니다.",
  },
  {
    plan: "도쿄에서 가나자와",
    verdict: "✗ 다른 패스",
    why: "패스는 조에쓰묘코까지만 유효합니다. 호쿠리쿠 아치 패스(¥35,000)는 도쿄–가나자와–오사카에 유효합니다.",
  },
  {
    plan: "도쿄와 교토, 오사카",
    verdict: "✗ 다른 패스",
    why: "도카이도 신칸센은 탈 수 없습니다. 전국 JR 패스 가격을 확인하거나 그 구간만 따로 사세요.",
  },
];

// R01 (30 Dec 2026): same columns and official sources as the English page (price adult / child, days, area).
const COMPARE_CHECKED_ISO = "2026-12-30";
const WIDE_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/tokyowidepass.html";
const HOKKAIDO_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html";
const ARCH_OFFICIAL_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const JRP_OFFICIAL_URL = "https://japanrailpass.net/en/purchase/price/";

const passRows = [
  {
    pass: "JR 동일본 패스",
    price: `${PASS_5} / ${PASS_10}(어린이 ¥17,500 / ¥25,000)`,
    days: "연속 5일 또는 10일",
    covers: "도호쿠, 조에쓰, 아키타, 야마가타 신칸센과 조에쓰묘코까지의 호쿠리쿠 신칸센을 포함한 JR 동일본 전 노선",
    pick: "도쿄 당일치기 범위를 넘어 도호쿠, 니가타, 나가노까지 갈 때",
  },
  {
    pass: "JR 도쿄 와이드 패스",
    price: "¥16,000(어린이 ¥8,000)",
    days: "연속 3일",
    covers: "간토 지역의 JR 동일본과 가와구치코까지의 후지큐, 가루이자와, 갈라유자와",
    pick: "도쿄에 묵으며 당일치기를 2~3회 할 때",
  },
  {
    pass: "JR 동일본·남홋카이도 레일 패스",
    price: "¥40,000(어린이 ¥20,000)",
    days: "연속 6일",
    covers: "JR 동일본과 홋카이도 신칸센, 하코다테·삿포로·오타루까지의 JR 홋카이도",
    pick: "도호쿠에서 하코다테·삿포로까지 갈 때",
  },
  {
    pass: "호쿠리쿠 아치 패스",
    price: "¥35,000(어린이 ¥17,500)",
    days: "연속 7일",
    covers: "호쿠리쿠 신칸센 경유 도쿄–가나자와–오사카",
    pick: "도쿄에서 가나자와를 거쳐 간사이로 갈 때",
  },
  {
    pass: "JAPAN RAIL PASS(전국)",
    price: "온라인 ¥50,000 / ¥80,000 / ¥100,000(어린이 ¥25,000 / ¥40,000 / ¥50,000)",
    days: "연속 7일, 14일, 21일",
    covers: "도카이도, 홋카이도 신칸센을 포함한 전국 JR(노조미, 미즈호는 추가 요금 필요)",
    pick: "동일본과 서일본을 모두 다니는 여행",
  },
];

const buySteps = [
  {
    title: "출발 전 온라인 또는 일본에서 구매",
    desc: `JR 동일본은 JR-EAST Train Reservation, 이용 구역 안의 JR EAST TRAVEL SERVICE CENTER, 일부 역, 제휴 해외 여행사에서 판매합니다(보도자료, ${CHECKED} 확인). 클룩 같은 판매처는 바우처를 발행하며, JR 동일본 주요 역에서 패스로 교환합니다.`,
  },
  {
    title: "외국 여권 소지자는 일본 거주자도 구매 가능",
    desc: "외국 여권 소지자라면 누구나 살 수 있고, 호쿠리쿠 아치 패스와 달리 ‘단기 체류’ 자격은 확인하지 않습니다. 여권 원본을 가지고 Travel Service Center나 여권 인식 기능이 있는 지정석 발매기에서 수령합니다. 사본은 사용할 수 없습니다.",
  },
  {
    title: "이용 기간 선택",
    desc: "5일이나 10일은 시작일부터 연속으로 이어집니다. 예전 지역 패스도 연속 사용이었으므로, 이용 기간 중 원하는 날짜만 골라 사용하는 방식은 없습니다.",
  },
  {
    title: "타기 전에 좌석 예매",
    desc: "일반실 지정석이 포함됩니다. 특히 하야부사처럼 전석 지정석인 열차는 타기 전에 발매기나 JR 매표소에서 지정석권을 발권하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR 동일본 패스로 무엇을 탈 수 있나요?",
    a: "JR 동일본 모든 열차의 보통차 지정석·자유석입니다. 도호쿠(신아오모리까지, 하야부사 포함)·아키타·야마가타·조에쓰·호쿠리쿠(조에쓰묘코까지) 신칸센, 나리타 익스프레스와 JR 동일본 특급·보통열차, 도쿄 모노레일, 아오이모리, IGR, 센다이 공항 철도, 산리쿠 철도, 호쿠에쓰 급행, 에치고 도키메키(나오에쓰–아라이), JR·도부 직통 특급 닛코·기누가와·스페이시아 기누가와, 구역 내 JR 버스가 포함됩니다. 도카이도·홋카이도 신칸센, 이즈큐, 후지큐, 지하철, 고속버스는 불가하며 그린차·그랑클래스는 별도 요금입니다. 2026년 12월 16일 확인.",
  },
  {
    q: "2026년 JR 동일본 패스는 얼마인가요?",
    a: "JR 동일본 패스는 연속 5일 ¥35,000(하루 ¥7,000, 6~11세 어린이 ¥17,500), 연속 10일 ¥50,000(하루 ¥5,000, 어린이 ¥25,000)입니다. 지정석이 필요 없는 6세 미만은 패스가 필요 없고 학생 할인은 없습니다. 도쿄 ⇄ 신아오모리·아키타 신칸센 왕복 1회, 또는 센다이·니가타 왕복 2회면 5일권보다 비쌉니다. 판매가 2026년 3월 13일에 끝난 도호쿠 지역 패스(5일 ¥30,000)와 나가노·니가타 지역 패스(¥27,000)를 대신합니다. 2026년 12월 30일 확인.",
  },
  {
    q: "도쿄–아오모리라면 JR 동일본 패스가 이득인가요?",
    a: "겨우 이득입니다. 하야부사로 도쿄 ⇄ 신아오모리 왕복은 개별 승차권 ¥35,820(편도 ¥17,910)으로 5일권 ¥35,000보다 ¥820 비쌉니다. 센다이에 들르면 ¥40,780이 되어 패스가 ¥5,780 이득입니다(나리타 익스프레스 왕복을 더하면 ¥12,060). 도쿄 ⇄ 센다이(¥22,860)·니가타(¥21,560)·나가노(¥16,500) 왕복만으로는 이득이 아닙니다. JR 패스는 교토나 오사카까지 갈 때만 맞습니다.",
  },
  {
    q: "JR 동일본 패스와 JR 동일본·남홋카이도 레일 패스 중 무엇이 나은가요?",
    a: "하코다테나 삿포로까지 간다면 JR 동일본·남홋카이도 레일 패스(¥40,000, 연속 6일)입니다. 도쿄 ⇄ 신하코다테호쿠토 왕복만으로 승차권 ¥48,000이고, JR 동일본 패스는 신아오모리까지입니다. 혼슈 안이라면 JR 동일본 패스가 ¥5,000 저렴하고 산리쿠 철도·호쿠에쓰 급행·에치고 도키메키도 탈 수 있습니다.",
  },
  {
    q: "JR 동일본 패스는 어디서 사나요?",
    a: "JR 동일본의 JR-EAST Train Reservation 사이트, 이용 구역 안의 JR EAST TRAVEL SERVICE CENTER, 일부 역, 제휴 해외 여행사나 클룩 같은 판매처에서 살 수 있습니다. 일본 거주자를 포함해 외국 여권 소지자라면 누구나 살 수 있고, 수령 시 여권 원본을 제시해야 합니다.",
  },
];

const tours = [
  withKlookLocale(jrEastPass, LOCALE, {
    title: "JR 동일본 패스(연속 5일 또는 10일)",
    desc: "클룩에서 판매하는 JR 동일본의 통합 지역 패스. 도호쿠, 조에쓰, 아키타, 야마가타, 호쿠리쿠(조에쓰묘코까지) 신칸센을 포함한 JR 동일본 전 노선에 유효하며, JR 동일본 주요 역에서 수령합니다",
  }),
  withKlookLocale(galaNaebaSkiDayTripTokyo, LOCALE, {
    title: "도쿄 출발 갈라유자와 / 나에바 스키장 당일치기",
    desc: "겨울 시즌에 전세 차량으로 도쿄에서 유자와의 스키장까지 다녀오는 당일치기로, 스키장은 예약할 때 고릅니다",
  }),
  withKlookLocale(karuizawaShinkansenDayTrip, LOCALE, {
    title: "도쿄 출발 신칸센 가루이자와 당일치기",
    desc: "가이드 없이 다니는 상품으로, 호쿠리쿠 신칸센 왕복과 함께 프린스 쇼핑 플라자, 규카루이자와 긴자 거리, 가루이자와 탈리아센, 구모바이케 연못이 추천 코스로 나와 있습니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "JR 동일본 패스" }];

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

export default function KoJrEastPassPage({ updated }: { updated: PageUpdated }) {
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
            2026년 3월부터 동일본 전역을 하나의 패스로 여행할 수 있게 되었습니다. JR 동일본의 공식 판매 가격, 패스로 갈 수 있는 범위, 도쿄
            와이드 패스나 JR 패스가 더 나은 경우를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${dateLabel(COMPARE_CHECKED_ISO, LOCALE)} 가격 확인`, "JR 동일본 공식 요금", "기존 패스와 신규 패스 비교"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5일(성인)</p>
                <p className={styles.verdictStatValue}>{PASS_5}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>10일(성인)</p>
                <p className={styles.verdictStatValue}>{PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>이용 방식</p>
                <p className={styles.verdictStatValue}>연속 사용</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가나자와</p>
                <p className={styles.verdictStatValue}>이용 불가</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 동일본 패스</strong>는 연속 5일 <strong>{PASS_5}</strong>(하루 ¥7,000), 10일{" "}
              <strong>{PASS_10}</strong>(하루 ¥5,000)이며, 6~11세 어린이는 ¥17,500 / ¥25,000, 지정석이 필요 없는 6세
              미만은 무료입니다. 도쿄 ⇄ 신아오모리 왕복(승차권 ¥35,820)이나 도쿄 → 센다이 → 신아오모리 일주(
              {LOOP_TOTAL})만으로 5일권보다 비싸지고, 도쿄 ⇄ 센다이(¥22,860)나 도쿄 ⇄ 나가노(¥16,500) 왕복 1회로는
              그렇지 않습니다. JR 동일본 모든 열차의 보통차를 이용해 신칸센으로{" "}
              <strong>신아오모리, 아키타, 신조, 니가타, 조에쓰묘코</strong>까지(가루이자와·나가노 포함), JR·도부 직통
              특급으로 닛코·기누가와온센까지, 노선도 끝의 마쓰모토·이토·조시까지 갈 수 있습니다. 도카이도·홋카이도
              신칸센, 이즈큐, 후지큐, 지하철, 고속버스는 <strong>포함되지 않고</strong> 그린차는 별도 요금입니다.{" "}
              {dateLabel(COMPARE_CHECKED_ISO, LOCALE)} 확인.
            </p>
            <p className={styles.verdictText}>
              2026년 3월 14일부터 JR 동일본 구역 전체를 하나로 묶은 패스로,{" "}
              <strong>도호쿠 지역 패스({OLD_TOHOKU})와 나가노·니가타 지역 패스({OLD_NAGANO})</strong>를 대신합니다(두
              패스는 2026년 3월 13일 판매 종료). 나리타 익스프레스와 도쿄 모노레일도 포함됩니다(패스 없이 나리타와 하네다에서
              도쿄까지 가는 요금은{" "}
              <Link href="/ko/guides/transport/tokyo-airport-transfer" style={textLink}>
                도쿄 공항 이동 가이드
              </Link>
              참고). 도호쿠 여행이나 장거리 이동에는 이 패스가 적합하고, 도쿄를 거점으로 3일 동안 간토 지역을 당일치기로 여행한다면 ¥16,000인{" "}
              <Link href="/ko/guides/transport/tokyo-wide-pass" style={textLink}>
                JR 도쿄 와이드 패스
              </Link>
              가 더 저렴하며, 일본 전국을 여행한다면 7일 ¥53,000인 JR 패스가 적합합니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 JR 동일본 패스 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* R01 (30 Dec 2026): price first, shared with the English page. */}
        <JrEastPassExtras locale="ko" part="price" />
        <JrEastPassExtras locale="ko" part="cover" />
        <JrEastPassExtras locale="ko" part="worth" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>기존 패스와 신규 패스 비교</span>
          <h2 className={styles.sectionTitle}>2026년에 무엇이 바뀌었나요? 도호쿠·나가노 니가타 패스와 새 패스 비교</h2>
          <p className={styles.bodyText}>
            기존 두 지역 패스는 판매가 종료되었습니다. JR 동일본은 2026년 3월 13일에 판매를 끝내고, 다음 날부터 두 지역에서 모두 이용할 수 있는 JR 동일본 패스로 통합했습니다. 새 패스는 5일 {PASS_5}이고, 예전 5일 지역 패스는 {OLD_TOHOKU}과{" "}
            {OLD_NAGANO}이었습니다. 3월 13일까지 산 패스는 유효기간이 끝날 때까지 이용할 수 있습니다.
          </p>
          <Table head={["패스", "가격(성인)", "구역", "판매 상태"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인일: {CHECKED_ISO} — 새 패스와 판매 종료는 JR 동일본의{" "}
            <a href={PRESS_URL} target="_blank" rel="noopener noreferrer">2026년 1월 28일 보도자료</a>, 예전 가격은
            JR 동일본의 예전 패스 페이지(jreast.co.jp/en/multi/pass/eastpass_t.html, eastpass_n.html, 2026년 1~2월
            보관본) 기준입니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            JR 동일본 패스는 도호쿠와 나가노·니가타 중 어느 것을 사야 하나요?
          </h3>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            두 패스 모두 판매가 종료되었습니다. 이제는 <strong>5일권과 10일권</strong> 중에서 선택하면 됩니다. 한 지역(도호쿠 일주, 또는 니가타와 나가노)만
            간다면 5일권을, 두 지역 모두 가거나 여유 있게 다닌다면 10일권을 고르세요. 차이는 ¥15,000뿐입니다. 짧은
            일정이라면 둘 다 필요 없을 수 있습니다. 4일간의{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">
              도호쿠 겨울 여행 일정(영어)
            </Link>
            (센다이, 자오, 긴잔 온천)에 필요한 JR 승차권은 총 ¥25,820입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>노선도</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스 노선도: 어느 신칸센을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            JR 동일본의 신칸센은 모두 전 구간을 이용할 수 있으며, 호쿠리쿠 신칸센만 조에쓰묘코까지입니다. 아래 표에서 노선별 이용 가능 구간을 확인할 수 있으며, 이용할 수 없는 두 노선은 다른 JR 회사가 운영합니다.
          </p>
          <Table head={["신칸센 노선", "운행 구간", "패스 이용"]}>
            {mapRows.map((row) => (
              <tr key={row.line}>
                <td className={styles.tdProvider}>{row.line}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.ends}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.on}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인일: {CHECKED_ISO} — 이용 범위는 JR 동일본의{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS 페이지</a>(공식 노선도 있음)와{" "}
            <a href={PRESS_URL} target="_blank" rel="noopener noreferrer">2026년 1월 28일 보도자료</a> 기준입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>열차</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스로 하야부사와 나리타 익스프레스를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            둘 다 탈 수 있습니다. 하야부사와 고마치는 도쿄–신아오모리에서 일반실 지정석으로 이용할 수 있고, 나리타
            공항에서 출발하는 나리타 익스프레스는 이 패스로 이용할 수 있는 JR 동일본의 특급열차입니다. 신아오모리 이후의 홋카이도 신칸센 구간,
            그린카와 그란 클래스, 도카이도 신칸센은 이용할 수 없습니다.
          </p>
          <Table head={["노선", "패스 이용", "설명"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인일: {CHECKED_ISO} — 노선, 제휴 철도, 닛코 특급은 JR 동일본{" "}
            <a href={PRESS_URL} target="_blank" rel="noopener noreferrer">보도자료</a> 기준입니다. 여행 경로가 이용
            구역의 끝에 가깝다면 JR 동일본 공식 노선도에서 패스로 이용할 수 있는 마지막 역을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가나자와</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스로 가나자와까지 호쿠리쿠 신칸센을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            일부 구간만 탈 수 있습니다. JR 동일본은 호쿠리쿠 신칸센의 도쿄–<strong>조에쓰묘코</strong> 구간을 운행하며,
            패스로 이 구간을 이용할 수 있어 <strong>가루이자와</strong>와 <strong>나가노</strong>까지 갈 수 있습니다.
            조에쓰묘코에서 도야마, <strong>가나자와</strong>까지는 JR 서일본 노선이라 이용할 수 없습니다. 나가노를 지나 더 가는 스키 지역은{" "}
            <Link href="/ko/guides/transport/tokyo-to-hakuba">
              도쿄에서 하쿠바 가는 법
            </Link>
            에서 패스로 갈 수 있는 구간(나가노까지 신칸센, 또는 하쿠바역까지 아즈사 특급)과 갈 수 없는 구간(알피코
            버스)을 정리했습니다.
          </p>
          <p className={styles.bodyText}>
            가나자와에 간다면{" "}
            <Link href="/ko/guides/transport/hokuriku-arch-pass" style={linkStyle}>
              호쿠리쿠 아치 패스
            </Link>
            (¥35,000, {ARCH_CHECKED} 확인)로 도쿄–가나자와–오사카를 이용할 수 있습니다.{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>
              도쿄–가나자와 신칸센 가이드(영어)
            </Link>
            에서 개별 승차권, JR 패스와 비교했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>살 만할까</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스는 JR 패스와 비교해 살 만한가요?</h2>
          <p className={styles.bodyText}>
            아오모리까지 여행한다면 JR 동일본 패스가 더 경제적입니다. 도쿄 → 센다이 → 신아오모리 왕복은 개별 승차권으로 {LOOP_TOTAL}, 5일권은{" "}
            {PASS_5}이라 {LOOP_SAVING} 이득입니다. 7일 JR 패스(온라인 ¥50,000, 대리점 ¥53,000)는 JR 동일본 패스로는 도카이도 신칸센을 이용할 수 없기 때문에 교토나 오사카까지 여행할 때만 더 유리합니다.
          </p>
          <Table head={["구간", "개별 승차권", "패스", "결과"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인일: {CHECKED_ISO} — 편도 운임 + 지정석 특급요금, 성인, 평상시. 2026년 3월 14일 이후 구매분 JR
            동일본 에키넷 가격표(
            <a href={EKI_URL} target="_blank" rel="noopener noreferrer">pr_tohoku_hokkaido_hayabusa_normal.pdf</a>)
            기준입니다. 성수기에는 구간마다 ¥200~¥400 비싸져 패스가 조금 더 유리합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 JR 동일본 패스 예약 →
            </KlookLink>
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["여행 일정", "추천", "이유"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            결제 전에 상품 페이지에서 <strong>취소 조건</strong>과 <strong>바우처를 패스로 교환할 수 있는 역</strong> 두 가지를
            확인하세요. 스키 시즌과 도호쿠 단풍철 주말에는 신칸센 좌석이 일찍 매진되므로, 패스를 받는 대로 좌석을 예매하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 동일본 패스 확인 →
            </KlookLink>
            <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄 와이드 패스와 비교 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스, 도쿄 와이드 패스, JR 패스 비교</h2>
          <Table head={["패스", "가격(성인 / 어린이)", "기간", "이용 범위", "이럴 때 추천"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.days}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인일: {COMPARE_CHECKED_ISO} — 공식 페이지:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR EAST PASS</a>,{" "}
            <a href={WIDE_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR TOKYO Wide Pass</a>,{" "}
            <a href={HOKKAIDO_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JR East-South Hokkaido Rail Pass</a>,{" "}
            <a href={ARCH_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">Hokuriku Arch Pass</a>,{" "}
            <a href={JRP_OFFICIAL_URL} target="_blank" rel="noopener noreferrer">JAPAN RAIL PASS</a>(해외 대리점
            ¥53,000 / ¥84,000 / ¥105,000). 노선도와 당일치기는{" "}
            <Link href="/ko/guides/transport/tokyo-wide-pass" style={textLink}>
              JR 도쿄 와이드 패스 가이드
            </Link>
            와{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={textLink}>
              JR 패스 가이드
            </Link>
            에서 다룹니다.
          </p>
        </section>

        <JrEastPassExtras locale="ko" part="hokkaido" />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>구매</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스는 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            출발 전에 JR-EAST Train Reservation이나 판매처에서 온라인으로 사거나, 일본에서 이용 구역 안의 JR EAST
            TRAVEL SERVICE CENTER와 일부 역에서 삽니다. 외국 여권이 필요하며(일본 거주자도 가능), 수령할 때 여권 원본이
            필요합니다.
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 동일본 패스 보기 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            스마트폰으로 좌석을 예약하고 바우처를 확인하므로 도착하자마자 모바일 데이터가 필요합니다.{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={textLink}>
              일본 eSIM 추천
            </Link>
            에서 비교했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>좌석 예매</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스로 좌석을 예매할 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 일반실 지정석이 추가 요금 없이 포함됩니다. 타기 전에 지정석 발매기나 JR 매표소에서 지정석권을 발권하세요.
            그린카와 그란 클래스는 요금을 따로 내야 합니다.
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일치기</span>
          <h2 className={styles.sectionTitle}>갈라유자와와 가루이자와는 패스와 투어 중 무엇이 나은가요?</h2>
          <p className={styles.bodyText}>
            두 곳 모두 JR 동일본 패스로 갈 수 있지만, 도쿄에서 다녀올 곳이 이 두 곳뿐이라면 ¥16,000인{" "}
            <Link href="/ko/guides/transport/tokyo-wide-pass" style={linkStyle}>
              JR 도쿄 와이드 패스
            </Link>
            (3일, 패스 없이 가루이자와 왕복 ¥11,860, 갈라유자와 왕복 ¥14,260)나 예약형 1일 투어가 더 저렴합니다.{" "}
            <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              도쿄에서 갈라유자와 가는 법
            </Link>
            ,{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              가루이자와 당일치기(영어)
            </Link>
            ,{" "}
            <Link href="/guides/attractions/nikko-day-trip" hrefLang="en" style={linkStyle}>
              닛코 당일치기(영어)
            </Link>{" "}
            가이드에서 방법을 비교했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              갈라유자와 스키 당일치기 →
            </KlookLink>
            <KlookLink href={KARUIZAWA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              신칸센 가루이자와 당일치기 →
            </KlookLink>
          </div>
          <Stay22Map place="yuzawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도호쿠 쪽의{" "}
            <Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>
              나스 사파리 파크(영어)
            </Link>
            는 나스시오바라역이나 구로이소역에서 버스로 갑니다(성인 ¥3,200, 사파리 버스 요금 별도).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            이와테의{" "}
            <Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>
              앗피 고원(영어)
            </Link>
            스키장 1일 리프트권은 12월 19일부터 성인 ¥9,500,{" "}
            <Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>
              시즈쿠이시(영어)
            </Link>
            는 ¥6,800입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>
              센다이 우미노모리 수족관(영어)
            </Link>
            은 성인 ¥2,400이며, 3월 19일까지 10:00~17:00에 운영합니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            오미야의{" "}
            <Link href="/guides/attractions/railway-museum-saitama-tickets" hrefLang="en" style={linkStyle}>
              사이타마 철도박물관(영어)
            </Link>
            은 전날까지 예매하면 성인 ¥1,500, 당일 구매 시에는 ¥1,600입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="JR 동일본 여행에서 함께 예약하는 상품"
          intro="패스로 열차를 이용하고, 아래 상품으로 여행지에서의 일정을 준비할 수 있습니다. 여행 예정일의 요금은 상품 페이지에서 확인하세요."
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "긴잔 온천 투어(2026–27): 당일치기, 겨울, 가스등(영어)" },
            { href: "/ko/guides/attractions/zao-snow-monsters-tour", title: "자오 수빙 투어(스노우 몬스터) 2026-27: 시즌·로프웨이·당일 투어" },
            { href: "/ko/guides/transport/hokuriku-arch-pass", title: "호쿠리쿠 아치패스 2026: ¥35,000 인상 후에도 살 만할까" },
            { href: "/ko/guides/transport/tokyo-wide-pass", title: "JR 도쿄 와이드 패스 2026: 가격 ¥16,000, 이용 범위, 살 만할까" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 새 가격과 살 만할까" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "도쿄–가나자와 신칸센(2026): 시간, 가격, 패스(영어)" },
            { href: "/ko/guides/transport/hokkaido-rail-pass", title: "홋카이도 레일 패스(2026): 가격과 살 만할까" },
            { href: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "도쿄→갈라유자와 2026-27: 신칸센 시간·요금·개장일" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "도쿄 출발 가루이자와 당일치기(영어)" },
            { href: "/ko/guides/attractions/jigokudani-snow-monkey-tour", title: "지고쿠다니 원숭이 공원(2027): 도쿄 출발 투어" },
            { href: "/guides/attractions/nikko-day-trip", title: "도쿄 출발 닛코 당일치기(영어)" },
            { href: "/guides/transport", title: "일본 교통 가이드 더 보기(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>도호쿠, 니가타, 나가노를 패스 하나로</h2>
            <p className={styles.ctaBannerDesc}>
              5일 {PASS_5}, 10일 {PASS_10}이며 신칸센 지정석이 포함됩니다. 도쿄에서 당일치기만 한다면{" "}
              <Link href="/ko/guides/transport/tokyo-wide-pass" style={{ color: "inherit", fontWeight: 700 }}>
                JR 도쿄 와이드 패스
              </Link>
              가 절반 이하 가격입니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR 동일본 패스 보기 →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                도쿄 와이드 패스 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
