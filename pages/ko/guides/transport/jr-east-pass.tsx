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

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/jr-east-pass";
const TITLE = "JR 동일본 패스 2026: 5일 ¥35,000, 도호쿠·나가노·니가타 이용 범위";
const H1 = "JR 동일본 패스 2026: 가격 ¥35,000, 이용 범위, 살 만할까?";
const DESC =
  "JR 동일본 패스(JR EAST PASS)는 2026년 3월부터 하나로 통합되어 5일 ¥35,000, 10일 ¥50,000입니다. 도호쿠, 니가타, 나가노 신칸센에 유효하고 가나자와는 제외됩니다.";

const CHECKED_ISO = "2026-11-30";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FIRST_READ = dateLabel("2026-11-03", LOCALE);
const WIDE_CHECKED = dateLabel("2026-10-30", LOCALE);
const ARCH_CHECKED = dateLabel("2026-10-26", LOCALE);

const PASS_5 = "¥35,000";
const PASS_10 = "¥50,000";
const MODEL_ROUTE = "¥52,000";

const PASS_URL = klookFor(jrEastPass.url, LOCALE);
const WIDE_URL = klookFor(jrTokyoWidePass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const GALA_URL = klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE);
const KARUIZAWA_URL = klookFor(karuizawaShinkansenDayTrip.url, LOCALE);
const ESIM_LABEL = "클룩 eSIM 가격 보기 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { item: "연속 5일", adult: PASS_5, child: "¥17,500", note: "원하는 날부터 시작합니다." },
  { item: "연속 10일", adult: PASS_10, child: "¥25,000", note: "5일권보다 ¥15,000만 더 비쌉니다." },
  {
    item: "0~5세",
    adult: "—",
    child: "무료",
    note: "클룩 상품 페이지에는 좌석을 차지하지 않는 6세 미만은 무료라고 나와 있습니다.",
  },
  {
    item: "구매 자격",
    adult: "외국 여권 소지자",
    child: "—",
    note: "JR 동일본은 외국 여권 소지자에게만 판매하며, 수령할 때 여권 원본이 필요합니다.",
  },
];

/** 판매가 끝난 지역 패스와 현재 패스. */
const areaRows = [
  {
    pass: "JR 동일본 패스(도호쿠 지역)",
    status: "✗ 2026년 3월 13일 판매 종료",
    covered: "도호쿠, 아키타, 야마가타 신칸센과 JR 동일본 북부 노선",
    now: "통합된 JR 동일본 패스에 포함",
  },
  {
    pass: "JR 동일본 패스(나가노, 니가타 지역)",
    status: "✗ 2026년 3월 13일 판매 종료",
    covered: "조에쓰 신칸센, 조에쓰묘코까지의 호쿠리쿠 신칸센, 나가노와 니가타의 노선",
    now: "통합된 JR 동일본 패스에 포함",
  },
  {
    pass: "JR 동일본 패스(현재)",
    status: "✓ 2026년 3월 14일부터 판매",
    covered: "JR 동일본 전 노선, 두 지역 모두, 아래 제휴 철도",
    now: `연속 5일 ${PASS_5} 또는 10일 ${PASS_10}`,
  },
];

const coverageRows = [
  {
    service: "도호쿠, 아키타, 야마가타, 조에쓰 신칸센",
    allowed: "✓ 이용 가능",
    note: "JR 동일본 신칸센의 일반실 지정석과 자유석을 이용할 수 있어 센다이, 모리오카, 아오모리, 아키타, 야마가타, 니가타 모두 패스로 갈 수 있습니다.",
  },
  {
    service: "호쿠리쿠 신칸센, 도쿄–조에쓰묘코",
    allowed: "✓ JR 동일본 구간만",
    note: "가루이자와와 나가노는 이용할 수 있습니다. 조에쓰묘코부터는 JR 서일본이 운행하므로 도야마와 가나자와는 이용할 수 없습니다.",
  },
  {
    service: "JR 동일본 특급, 급행, 쾌속, 보통 열차(BRT 포함)",
    allowed: "✓ 이용 가능",
    note: "나리타 공항에서 출발하는 나리타 익스프레스도 포함됩니다.",
  },
  {
    service: "도쿄 모노레일, 아오이모리 철도, IGR 이와테 은하철도, 센다이 공항 철도, 산리쿠 철도, 호쿠에쓰 급행, 에치고 토키메키 철도(나오에쓰–아라이)",
    allowed: "✓ 이용 가능",
    note: "JR 동일본이 이 패스의 제휴 철도로 안내하는 노선입니다.",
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

const fareRows = [
  {
    journey: "JR 동일본의 예시: 나리타 익스프레스 + 센다이 경유 아오모리까지 도호쿠 신칸센, 지정석",
    fare: `약 ${MODEL_ROUTE}`,
    source: `JR 동일본, ${FIRST_READ} 확인`,
    note: `5일권 ${PASS_5}과 비교하면 약 ¥17,000 절약됩니다.`,
  },
  {
    journey: "나리타 공항 → 도쿄, N'EX 편도",
    fare: "¥3,140",
    source: `JR 동일본, ${WIDE_CHECKED} 확인`,
    note: "공항 이동이 패스 이용 기간 안에 있으면 패스로 탈 수 있습니다.",
  },
  {
    journey: "도쿄 ⇄ 센다이, 나가노, 에치고유자와 개별 승차권",
    fare: "싣지 않음",
    source: "—",
    note: "JR 동일본이 이 구간의 영어 요금표를 확인할 수 있는 형태로 공개하지 않아, 추정하지 않고 뺐습니다. 여행 날짜로 JR 동일본 경로 검색에서 확인하세요.",
  },
];

const worthRows = [
  {
    plan: "5일 동안 도쿄 → 센다이 → 아오모리 왕복",
    verdict: "✓ 패스 구매",
    why: `JR 동일본의 예시로는 북쪽으로 가는 편도만 약 ${MODEL_ROUTE}이고, 패스는 ${PASS_5}입니다.`,
  },
  {
    plan: "10일 동안 도쿄, 도호쿠 일주, 니가타나 나가노",
    verdict: "✓ 10일권 구매",
    why: `${PASS_10}로 예전 두 지역 모두 이용할 수 있습니다. 2026년 3월 전에는 패스 2장이 필요했습니다.`,
  },
  {
    plan: "도쿄에서 닛코, 가루이자와, 갈라유자와 당일치기만",
    verdict: "✗ 다른 패스",
    why: "3일 ¥16,000인 JR 도쿄 와이드 패스로 절반 이하 가격에 이 당일치기를 할 수 있습니다.",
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

const passRows = [
  {
    pass: "JR 동일본 패스",
    price: `${PASS_5}(5일) / ${PASS_10}(10일)`,
    covers: "도호쿠, 조에쓰, 아키타, 야마가타 신칸센과 조에쓰묘코까지의 호쿠리쿠 신칸센을 포함한 JR 동일본 전 노선",
    pick: "도쿄 당일치기 범위를 넘어 도호쿠, 니가타, 나가노까지 갈 때",
  },
  {
    pass: "JR 도쿄 와이드 패스",
    price: "¥16,000(3일)",
    covers: "간토 지역의 JR 동일본과 가와구치코까지의 후지큐, 가루이자와, 갈라유자와",
    pick: "도쿄에 묵으며 당일치기를 2~3회 할 때",
  },
  {
    pass: "호쿠리쿠 아치 패스",
    price: "¥35,000(7일)",
    covers: "호쿠리쿠 신칸센 경유 도쿄–가나자와–오사카",
    pick: "도쿄에서 가나자와를 거쳐 간사이로 갈 때",
  },
  {
    pass: "JAPAN RAIL PASS(전국)",
    price: "¥53,000 / ¥84,000 / ¥105,000(7 / 14 / 21일)",
    covers: "도카이도, 홋카이도 신칸센을 포함한 전국 JR(노조미, 미즈호는 추가 요금 필요)",
    pick: "동일본과 서일본을 모두 다니는 여행",
  },
];

const buySteps = [
  {
    title: "출발 전에 온라인으로 구매",
    desc: `JR 동일본의 JR-EAST Train Reservation 사이트나 클룩 같은 판매처에서 삽니다. 클룩 바우처는 JR 동일본 주요 역에서 패스로 교환합니다. ${FIRST_READ} 확인.`,
  },
  {
    title: "여권 원본으로 수령",
    desc: "JR EAST Travel Service Center나 여권 리더기가 달린 지정석 발매기에서 수령합니다. 사본은 사용할 수 없습니다.",
  },
  {
    title: "연속 일수 선택",
    desc: "5일이나 10일은 시작일부터 연속으로 이어집니다. 예전 지역 패스의 ‘14일 중 원하는 5일’ 방식은 지역 패스와 함께 없어졌습니다.",
  },
  {
    title: "타기 전에 좌석 예매",
    desc: "일반실 지정석이 포함됩니다. 특히 하야부사처럼 전석 지정석인 열차는 타기 전에 발매기나 JR 매표소에서 지정석권을 발권하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR 동일본 패스는 얼마인가요?",
    a: "JR 동일본 패스는 연속 5일 ¥35,000(어린이 ¥17,500), 연속 10일 ¥50,000(어린이 ¥25,000)입니다. 2026년 3월 14일부터 적용된 JR 동일본의 가격이며, 2026년 11월 17일에 확인했습니다.",
  },
  {
    q: "JR 동일본 패스는 도호쿠와 나가노·니가타 중 어느 것을 사야 하나요?",
    a: "둘 다 이제 판매하지 않습니다. JR 동일본은 2026년 3월 13일에 도호쿠 지역 패스와 나가노, 니가타 지역 패스의 판매를 끝내고, JR 동일본 전 노선에 유효한 JR 동일본 패스 하나로 바꿨습니다. 지금은 5일권(¥35,000)과 10일권(¥50,000) 중에서 고르면 됩니다.",
  },
  {
    q: "JR 동일본 패스는 살 만한가요?",
    a: "도쿄 북쪽으로 길게 다닌다면 그렇습니다. JR 동일본의 예시인 나리타 익스프레스 + 센다이 경유 아오모리까지 도호쿠 신칸센 지정석은 따로 사면 약 ¥52,000이고, 5일권은 ¥35,000입니다. 도쿄에서 당일치기만 한다면 ¥16,000인 JR 도쿄 와이드 패스가 더 저렴합니다.",
  },
  {
    q: "JR 동일본 패스로 가나자와까지 호쿠리쿠 신칸센을 탈 수 있나요?",
    a: "아니요. 호쿠리쿠 신칸센은 JR 동일본 구간인 도쿄–조에쓰묘코만 유효해서 가루이자와와 나가노는 갈 수 있지만 도야마와 가나자와는 갈 수 없습니다. 가나자와에 간다면 호쿠리쿠 아치 패스(¥35,000)를 확인하거나 승차권을 따로 사세요.",
  },
  {
    q: "JR 동일본 패스로 좌석을 예매할 수 있나요?",
    a: "네, 일반실 지정석이 추가 요금 없이 포함됩니다. 타기 전에 지정석 발매기나 JR 매표소에서 지정석권을 발권하세요. 그린카와 그란 클래스는 추가 요금이 있습니다.",
  },
  {
    q: "JR 동일본 패스는 연속 사용인가요, 원하는 날 사용인가요?",
    a: "연속 사용입니다. 현재 패스는 선택한 시작일부터 5일 또는 10일 연속으로 유효합니다. ‘14일 중 원하는 5일’ 방식은 예전 지역 패스의 것으로, 2026년 3월에 지역 패스와 함께 끝났습니다.",
  },
  {
    q: "JR 동일본 패스와 도쿄 와이드 패스는 무엇이 다른가요?",
    a: "JR 도쿄 와이드 패스는 3일 ¥16,000으로 가와구치코, 닛코, 가루이자와, 갈라유자와를 포함한 간토 지역에 유효합니다. JR 동일본 패스는 5일 ¥35,000으로 센다이, 아오모리, 아키타, 야마가타, 니가타, 나가노를 포함한 JR 동일본 전 노선에 유효합니다.",
  },
  {
    q: "JR 동일본 패스로 나리타 익스프레스와 도쿄 모노레일을 탈 수 있나요?",
    a: "네. 나리타 익스프레스는 JR 동일본 열차이고, 하네다로 가는 도쿄 모노레일은 이 패스의 제휴 철도입니다.",
  },
  {
    q: "JR 동일본 패스로 홋카이도까지 갈 수 있나요?",
    a: "아니요. 신아오모리부터의 홋카이도 신칸센은 JR 홋카이도가 운행합니다. 이 구간에는 JR 동일본이 판매하는 JR 동일본·미나미홋카이도 레일 패스가 따로 있고, 홋카이도 안에서는 홋카이도 레일 패스를 사용할 수 있습니다.",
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
    desc: "가이드 없이 다니는 상품으로, 호쿠리쿠 신칸센 왕복과 함께 프린스 쇼핑 플라자, 구 가루이자와 긴자, 가루이자와 탈리아센, 구모바 연못이 추천 코스로 나와 있습니다",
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
            2026년 3월부터 동일본 전체에 패스 하나로 통합되었습니다. JR 동일본이 정한 가격, 패스로 갈 수 있는 범위, 도쿄
            와이드 패스나 JR 패스가 더 나은 경우를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED} 가격 확인`, "JR 동일본 공식 수치", "예전 지역 패스 설명"].map((t) => (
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
                <p className={styles.verdictStatLabel}>이용 기간</p>
                <p className={styles.verdictStatValue}>연속 사용</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가나자와</p>
                <p className={styles.verdictStatValue}>이용 불가</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 동일본 패스</strong>(JR EAST PASS)는 도쿄에서 아오모리, 니가타, 나가노까지 JR 동일본 전 노선에
              유효한 패스이며, 연속 5일 <strong>{PASS_5}</strong>, 10일 <strong>{PASS_10}</strong>입니다(어린이 ¥17,500,
              ¥25,000). 2026년 3월 14일부터 하나의 패스로 통합되었고, 예전{" "}
              <strong>도호쿠 지역 패스와 나가노, 니가타 지역 패스는 2026년 3월 13일에 판매가 끝났으며</strong>, 원하는 날
              5일을 고르는 방식도 함께 없어졌습니다. JR 동일본 전 노선의 일반실 지정석과 자유석을 이용할 수 있고,{" "}
              <strong>도호쿠, 아키타, 야마가타, 조에쓰 신칸센</strong>과 <strong>조에쓰묘코까지의 호쿠리쿠 신칸센</strong>
              (가루이자와와 나가노는 가능, 가나자와는 불가)에 더해 나리타 익스프레스, 도쿄 모노레일, 제휴 철도 6곳도 탈 수
              있습니다(패스 없이 나리타와 하네다에서 도쿄까지 가는 요금은{" "}
              <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={textLink}>
                도쿄 공항 이동 가이드(영어)
              </Link>
              참고). 도카이도 신칸센과 홋카이도 신칸센은 탈 수 없습니다. JR 동일본이 든 예시인 N&apos;EX + 센다이 경유
              아오모리까지 도호쿠 신칸센은 따로 사면 약 <strong>{MODEL_ROUTE}</strong>입니다. 도호쿠와 장거리 이동에는 이
              패스가 맞고, 도쿄에서 3일 동안 간토 당일치기를 한다면 ¥16,000인{" "}
              <Link href="/ko/guides/transport/tokyo-wide-pass" style={textLink}>
                JR 도쿄 와이드 패스
              </Link>
              가 더 저렴하며, 일본 전국을 다닌다면 7일 ¥53,000인 JR 패스가 맞습니다. {CHECKED} 확인.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 JR 동일본 패스 보기 →
              </KlookLink>
              <KlookLink href={WIDE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                JR 도쿄 와이드 패스 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스는 얼마인가요?</h2>
          <p className={styles.bodyText}>
            연속 5일 {PASS_5}, 10일 {PASS_10}입니다. 6~11세 어린이는 반값입니다.
          </p>
          <Table head={["패스", "성인", "어린이(6~11세)", "참고"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO}. JR 동일본의 패스 페이지(jreast.co.jp/en/multi/pass/eastpass.html)와 2026년 1월 28일
            보도자료(jreast.co.jp/e/press/pdf/0128_pass_en.pdf) 기준입니다. 6세 미만 규정은 클룩 상품 페이지의 안내입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>도호쿠 또는 나가노·니가타</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스는 도호쿠와 나가노·니가타 중 어느 것을 사야 하나요?</h2>
          <p className={styles.bodyText}>
            둘 다 판매가 끝났습니다. JR 동일본은 2026년 3월 13일에 두 지역 패스의 판매를 끝내고, 다음 날부터 두 지역
            모두에 유효한 JR 동일본 패스 하나로 바꿨습니다. 두 패스를 비교하는 예전 가이드는 이제 살 수 없는 패스를
            설명하고 있습니다.
          </p>
          <Table head={["패스", "판매 상태", "구역", "현재"]}>
            {areaRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.status}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covered}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.now}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            그래서 실제로 고를 것은 <strong>5일이냐 10일이냐</strong>입니다. 한 지역(도호쿠 일주, 또는 니가타와 나가노)만
            간다면 5일권을, 두 지역 모두 가거나 여유 있게 다닌다면 10일권을 고르세요. 차이는 ¥15,000뿐입니다. 짧은
            일정이라면 둘 다 필요 없을 수 있습니다. 4일짜리{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">
              도호쿠 겨울 여행 일정(영어)
            </Link>
            (센다이, 자오, 긴잔 온천)은 JR 승차권이 ¥25,820입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 범위</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스로 무엇을 탈 수 있나요?</h2>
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
            노선과 제휴 철도는 JR 동일본의 안내 기준이며 {FIRST_READ}에 확인했습니다. 여행 경로가 이용 구역의 끝에
            가깝다면 JR 동일본 공식 노선도에서 경계 역을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가나자와</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스로 가나자와까지 호쿠리쿠 신칸센을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            일부 구간만 탈 수 있습니다. JR 동일본은 호쿠리쿠 신칸센의 도쿄–<strong>조에쓰묘코</strong> 구간을 운행하며,
            패스는 이 구간에 유효해서 <strong>가루이자와</strong>와 <strong>나가노</strong>까지 갈 수 있습니다.
            조에쓰묘코에서 도야마, <strong>가나자와</strong>까지는 JR 서일본 노선이라 이용할 수 없습니다. 나가노 너머의
            스키 지역은{" "}
            <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en">
              도쿄에서 하쿠바 가는 법(영어)
            </Link>
            에서 패스로 갈 수 있는 구간(나가노까지 신칸센, 또는 하쿠바역까지 아즈사 특급)과 갈 수 없는 구간(알피코
            버스)을 정리했습니다.
          </p>
          <p className={styles.bodyText}>
            가나자와에 간다면{" "}
            <Link href="/guides/transport/hokuriku-arch-pass" hrefLang="en" style={linkStyle}>
              호쿠리쿠 아치 패스(영어)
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
          <h2 className={styles.sectionTitle}>JR 동일본 패스는 살 만한가요?</h2>
          <p className={styles.bodyText}>
            북쪽으로 길게 다닌다면 확실히 그렇습니다. JR 동일본의 예시인 나리타 익스프레스 + 센다이 경유 아오모리까지
            도호쿠 신칸센 지정석은 따로 사면 약 {MODEL_ROUTE}이고, 5일권은 {PASS_5}입니다. 도쿄–센다이, 도쿄–나가노,
            도쿄–에치고유자와의 개별 승차권 요금은 JR 동일본이 확인할 수 있는 영어 요금표를 공개하지 않아 싣지 않았습니다.
          </p>
          <Table head={["구간", "일반 요금", "출처", "설명"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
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
            결제 전에 상품 페이지에서 <strong>취소 조건</strong>과 <strong>바우처를 교환하는 역</strong> 두 가지를
            확인하세요. 스키 시즌의 신칸센과 도호쿠의 단풍철 주말은 좌석이 일찍 차므로, 패스를 받는 대로 좌석을 예매하세요.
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
          <Table head={["패스", "가격(성인)", "이용 범위", "이럴 때 추천"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            JR 동일본 패스는 {CHECKED} 확인. 도쿄 와이드 패스는{" "}
            <Link href="/ko/guides/transport/tokyo-wide-pass" style={textLink}>
              JR 도쿄 와이드 패스 가이드
            </Link>
            ({WIDE_CHECKED}), 2026년 10월 1일 이후 해외 판매 대리점의 JAPAN RAIL PASS 가격은{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>
              JR 패스 가이드(영어)
            </Link>
            기준입니다.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>구매</span>
          <h2 className={styles.sectionTitle}>JR 동일본 패스는 어디서 사고 어디서 수령하나요?</h2>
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
            좌석 예매와 바우처 모두 스마트폰으로 하므로 도착하자마자 모바일 데이터가 필요합니다.{" "}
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

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일치기</span>
          <h2 className={styles.sectionTitle}>갈라유자와와 가루이자와는 패스와 투어 중 무엇이 나은가요?</h2>
          <p className={styles.bodyText}>
            두 곳 모두 JR 동일본 패스로 갈 수 있지만, 도쿄에서 나가는 일정이 이 두 곳뿐이라면 ¥16,000인{" "}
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
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도호쿠 쪽의{" "}
            <Link href="/guides/attractions/nasu-safari-park-tickets" hrefLang="en" style={linkStyle}>
              나스 사파리 파크(영어)
            </Link>
            는 나스시오바라역이나 구로이소역에서 버스로 갑니다(성인 ¥3,200, 사파리 버스는 별도).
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
            센다이의{" "}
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
            은 전날까지 사면 성인 ¥1,500, 당일에는 ¥1,600입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="JR 동일본 여행에서 함께 예약하는 상품"
          intro="패스는 열차를 포함하고, 아래 상품은 목적지에서 보내는 하루를 포함합니다. 여행 날짜의 현재 가격은 상품 페이지에서 확인하세요."
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "긴잔 온천 투어(2026–27): 당일치기, 겨울, 가스등(영어)" },
            { href: "/guides/attractions/zao-snow-monsters-tour", title: "자오 수빙 투어(2026–27): 시즌, 로프웨이, 투어(영어)" },
            { href: "/guides/transport/hokuriku-arch-pass", title: "JR 호쿠리쿠 아치 패스 2026: 가격, 이용 범위, 살 만할까(영어)" },
            { href: "/ko/guides/transport/tokyo-wide-pass", title: "JR 도쿄 와이드 패스 2026: 가격 ¥16,000, 이용 범위, 살 만할까" },
            { href: "/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 새 가격과 살 만할까(영어)" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "도쿄–가나자와 신칸센(2026): 시간, 가격, 패스(영어)" },
            { href: "/guides/transport/hokkaido-rail-pass", title: "홋카이도 레일 패스(2026): 가격과 살 만할까(영어)" },
            { href: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "갈라유자와 스키장 2026-27: 도쿄 당일치기, JR 패스" },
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
