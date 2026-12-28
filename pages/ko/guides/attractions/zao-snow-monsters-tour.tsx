import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrEastPass,
  klookEsim,
  mountZaoDestinationUrl,
  whereToStayTokyoAreas,
  zaoGinzanDayTourFromSendai,
  zaoGinzanTwoDayOnsenTour,
  zaoSnowMonsterIlluminationTour,
  zaoTwoDayTourFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English guide (pages/guides/attractions/zao-snow-monsters-tour.tsx) as of 21 December 2026 (task
// jtk-20261221-TR03), section for section: answer, four stats, season, ropeway table, access table, Stay22 map,
// tour table, Zao + Ginzan, wind, clothing, night light-up, same-trip block, children, links, FAQ, Klook tour
// picks, related cards and banner. Every figure is the English page's (zaoropeway.co.jp, yamagatakanko.com,
// yamagatakotsu.jp and japan.travel, read 9 Nov 2026); nothing is added. Title term: 자오 수빙 투어 (Naver /
// Google Korea), with 스노우 몬스터 as JNTO and LIVE JAPAN's Korean pages write it. Klook keeps aid=119070 (no
// spare ad id on 21 Dec 2026).

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/zao-snow-monsters-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "자오 수빙 투어" }];

const CHECKED = dateLabel("2026-11-09", LOCALE);

const DAY_TOUR_URL = klookFor(zaoGinzanDayTourFromSendai.url, LOCALE);
const NIGHT_TOUR_URL = klookFor(zaoSnowMonsterIlluminationTour.url, LOCALE);
const TWO_DAY_ONSEN_URL = klookFor(zaoGinzanTwoDayOnsenTour.url, LOCALE);
const TWO_DAY_TOKYO_URL = klookFor(zaoTwoDayTourFromTokyo.url, LOCALE);
const JR_EAST_URL = klookFor(jrEastPass.url, LOCALE);
const ZAO_ALL_URL = klookFor(mountZaoDestinationUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const ropewayRows = [
  { leg: "자오 산로쿠역 → 지조 산초역(1,661 m), 왕복", adult: "¥4,400", child: "¥2,200", note: "수빙을 볼 수 있는 정상역입니다. 편도 ¥2,200 / ¥1,100" },
  { leg: "자오 산로쿠역 → 주효 고겐역(1,331 m), 왕복", adult: "¥2,200", child: "¥1,100", note: "중간역까지만 이용할 수 있는 승차권입니다. 편도 ¥1,200 / ¥600" },
  { leg: "산로쿠선(하부 구간)", adult: "8:30~17:00", child: "7분", note: "운행 시간은 변경될 수 있음" },
  { leg: "산초선(상부 구간)", adult: "8:45~16:45", child: "10분", note: "운행 시간은 변경될 수 있음" },
  { leg: "정상 왕복을 위한 마지막 상행", adult: "자오 산로쿠역 16:00", child: "—", note: "악천후에는 로프웨이가 운행을 중단할 수 있음" },
];

const accessRows = [
  {
    from: "도쿄",
    route: "야마가타 신칸센으로 야마가타역, 이어서 자오 온천행 버스",
    time: "열차 약 2시간 30분, 이어서 버스 약 40~45분과 도보 10분",
    fare: "버스 성인 ¥1,200, 어린이 ¥600. 신칸센 요금은 별도 기재하지 않음",
    source: "japan.travel; yamagatakotsu.jp; yamagatakanko.com",
  },
  {
    from: "야마가타역",
    route: "야마가타 교통 버스로 자오 온천 버스 터미널까지",
    time: "시간표상 약 36~40분(STAY YAMAGATA 기준 45분), 하루 13편, 6:50~18:55",
    fare: "성인 ¥1,200, 어린이 ¥600, 왕복 할인 없음",
    source: "travel.yamagatakotsu.jp; yamagatakanko.com",
  },
  {
    from: "센다이",
    route: "겨울 고속버스, 센다이역 동쪽 출구 → 자오 온천(좌석 예약제)",
    time: "1시간 25분(2025-26 시간표 기준 8:00 → 9:25)",
    fare: "2025-26 성인 ¥2,500. 2026-27 시즌 시간표는 아직 운영사 홈페이지에 공개되지 않음",
    source: "yamagatakotsu.jp",
  },
  {
    from: "자오 온천 버스 터미널",
    route: "자오 산로쿠역(자오 로프웨이)까지 도보",
    time: "약 10분",
    fare: "—",
    source: "yamagatakanko.com",
  },
];

const tourRows = [
  {
    tour: "긴잔 온천 & 자오 수빙 당일 투어",
    from: "센다이",
    days: "1일",
    includes: "자오 로프웨이로 수빙 관람, 긴잔 온천, 상품명에 명시된 점심 식사",
    night: "아니요",
    url: DAY_TOUR_URL,
  },
  {
    tour: "수빙 야간 조명 투어",
    from: "센다이역",
    days: "저녁, 상품 페이지 기준 6시간",
    includes: "왕복 픽업, 조명이 켜진 수빙 사이를 달리는 난방이 되는 설상차 나이트 크루저(Nightcruiser). 영어 가이드 미제공",
    night: "예",
    url: NIGHT_TOUR_URL,
  },
  {
    tour: "긴잔 온천·자오·여우 마을 1박 2일 투어",
    from: "상품 페이지에서 확인",
    days: "1박 2일",
    includes: "조식과 석식이 포함된 온천 호텔 1박, 수빙, 긴잔 온천, 자오 여우 마을",
    night: "아니요",
    url: TWO_DAY_ONSEN_URL,
  },
  {
    tour: "야마데라를 포함한 도쿄 출발 2일 투어",
    from: "도쿄",
    days: "2일",
    includes: "긴잔 온천, 수빙, 산사 야마데라, 자오 여우 마을",
    night: "아니요",
    url: TWO_DAY_TOKYO_URL,
  },
];

const faqItems = [
  {
    q: "자오 수빙은 언제 볼 수 있나요?",
    a: `12월부터 3월 초까지이며, 2월에 수빙의 규모가 가장 커집니다. 자오 로프웨이 공식 페이지에 따르면 11~12월에 착빙이 시작되고 1월부터 자라며 2월에 절정을 맞고 3월에 녹습니다. 야마가타현 공식 관광 사이트는 12월부터 2월까지, 절정은 2월로 안내합니다. ${CHECKED} 확인.`,
  },
  {
    q: "자오 수빙은 어디에서 보나요?",
    a: "야마가타현 자오 온천의 자오 로프웨이에서 봅니다. 산로쿠선(7분)을 타고 주효 고겐역까지 간 뒤 산초선(10분)으로 갈아타 해발 1,661 m의 지조 산초역까지 올라가면 수빙이 있습니다. 정상 왕복 요금은 성인 ¥4,400, 어린이 ¥2,200입니다.",
  },
  {
    q: "도쿄에서 자오 수빙까지 어떻게 가나요?",
    a: "야마가타 신칸센을 타고 야마가타역까지 이동한 뒤(약 2시간 30분), 야마가타 교통 버스로 자오 온천 버스 터미널까지 간 뒤(¥1,200, 약 40~45분), 로프웨이 승차장까지 도보로 약 10분 이동합니다. 당일치기로는 정상에서 보낼 시간이 짧기 때문에 도쿄에서 오는 방문객 대부분은 1박하거나 2일 투어를 이용합니다.",
  },
  {
    q: "자오와 긴잔 온천을 하루에 볼 수 있나요?",
    a: "센다이에서 출발한다면 가능합니다. 긴잔 온천 & 자오 수빙 당일 투어를 이용하면 두 곳을 하루에 둘러볼 수 있습니다. 도쿄에서 출발하는 경우, 클룩에서 판매하는 두 곳을 함께 둘러보는 투어는 2일 투어입니다.",
  },
  {
    q: "강풍으로 로프웨이 운행이 중단되면 어떻게 되나요?",
    a: "로프웨이 운영사는 악천후 시 운행이 중단될 수 있다고 명시하고 있습니다. 센다이 출발 당일 투어의 상품 페이지에는 이 경우 일정이 자오 온천 족욕으로 바뀌고 로프웨이 요금 ¥3,000을 환불하며, 자오 로프웨이를 예약할 수 없으면 자오 주오 로프웨이를 이용한다고 적혀 있습니다. 조건은 투어마다 다르므로 이용 날짜의 상품 페이지를 확인하세요.",
  },
  {
    q: "수빙을 보러 갈 때 무엇을 입어야 하나요?",
    a: "철저한 방한 복장이 필요합니다. 자오 로프웨이는 1~2월 정상의 평균 기온을 -10~-15°C로 안내하며, 추위에 철저히 대비하고 오라고 당부합니다. 따뜻한 방수 겉옷, 모자, 장갑, 미끄럼 방지 부츠를 준비하세요.",
  },
  {
    q: "야간 조명은 볼 만한가요?",
    a: "낮에 보는 수빙과는 또 다른 풍경입니다. 해가 진 뒤 수빙을 비추는 조명이 켜지고, 설상차 나이트크루저가 수빙 사이로 들어갑니다. 센다이 출발 야간 조명 투어는 왕복 픽업이 포함됩니다. 확인한 공식 자료에는 아직 2026-27 야간 조명 날짜가 없으므로 이용 날짜의 상품 페이지를 확인하세요.",
  },
  {
    q: "자오 수빙 투어는 아이와 함께 가도 괜찮나요?",
    a: "로프웨이는 어린이 요금이 있습니다(정상 왕복 ¥2,200, 초등학생 대상). 계획할 때 가장 고려할 점은 정상의 추위입니다. 연령 기준은 투어마다 다르므로 예약 전에 상품 페이지를 확인하세요.",
  },
];

const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "도쿄 출발 2일 투어: 긴잔 온천, 자오 수빙, 야마데라, 여우 마을",
    ctaLabel: "도쿄 출발 2일 투어 보기 →",
    url: TWO_DAY_TOKYO_URL,
    why: "도쿄에서 당일로 다녀오면 로프웨이에서 보낼 시간이 너무 짧기 때문에, 긴잔 온천과 묶은 2일 투어가 일정에 맞습니다.",
  },
  {
    label: "JR 동일본 패스(JR EAST PASS, 연속 5일 또는 10일)",
    ctaLabel: "JR EAST PASS 보기 →",
    url: JR_EAST_URL,
    why: "자유여행으로 간다면 도쿄에서 타는 야마가타 신칸센과 센다이로 가는 도호쿠 신칸센이 모두 JR 동일본 노선입니다.",
  },
  {
    label: "도쿄역·마루노우치 주변 호텔",
    ctaLabel: "클룩에서 도쿄역 호텔 보기 →",
    url: klookFor(whereToStayTokyoAreas[1].url, LOCALE),
    why: "야마가타와 센다이로 가는 신칸센이 모두 도쿄역에서 출발하므로, 이른 열차를 타기 전날 밤은 이 주변에서 묵는 것이 가장 편합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "로프웨이는 그날의 바람에 따라 운행하거나 멈추고, 투어 운영사의 연락, 로프웨이 운행 현황 페이지, 버스 시간을 모두 휴대폰으로 확인하게 됩니다.",
  },
];

const TITLE = "자오 수빙 투어(스노우 몬스터) 2026-27: 시즌·로프웨이·당일 투어";
const DESC =
  "자오 수빙 투어 안내: 야마가타 자오 온천의 수빙 절정 시기, 정상 왕복 ¥4,400 로프웨이, 도쿄·센다이에서 가는 법, 센다이 출발 당일 투어와 도쿄 출발 2일 투어 비교.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function KoZaoSnowMonstersTourPage({ updated }: { updated: PageUpdated }) {
  const month = monthLabel(updated.iso, LOCALE);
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
          <p className={styles.eyebrow}>{month} 업데이트</p>
          <h1 className={styles.heroTitle}>
            자오 수빙 투어(스노우 몬스터) 2026-27: <br />시즌, 로프웨이, 당일 투어와 2일 투어 고르기
          </h1>
          <p className={styles.heroSubtitle}>
            야마가타현 자오의 수빙은 두 구간의 로프웨이를 타고 올라가는 정상에서 볼 수 있습니다. 시즌, 요금, 도쿄와 센다이에서 가는 길, 네 가지 투어를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${month} 업데이트`, "공식 요금·운행 시간, 확인일 표기", "도쿄·센다이 출발 경로", "투어 비교"].map((t) => (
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
            <span className={styles.verdictLabel}>핵심 정보</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>수빙 관람 시기</p>
                <p className={styles.verdictStatValue}>12월~3월 초, 가장 좋은 관람 시기는 2월</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>장소</p>
                <p className={styles.verdictStatValue}>자오 로프웨이 지조 산초역(1,661 m)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>로프웨이</p>
                <p className={styles.verdictStatValue}>성인 왕복 ¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>도쿄에서</p>
                <p className={styles.verdictStatValue}>2일 투어, 또는 신칸센 + 버스</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>자오 수빙 투어</strong>의 목적지는 야마가타현 자오 온천입니다. 이곳의 수빙(<em>주효</em>)은 <strong>12월부터 3월 초까지 볼 수 있고 2월에 수빙의 규모가 가장 커집니다</strong>. 수빙은 <strong>자오 로프웨이</strong>를 타고 올라가는 정상에서 볼 수 있습니다. 하부 구간은 7분, 상부 구간은 10분이 걸리며 해발 1,661 m의 지조 산초역까지 올라가며, 성인 왕복 요금은 <strong>¥4,400</strong>입니다(zaoropeway.co.jp, {CHECKED} 확인). 도쿄에서 신칸센으로 약 2시간 30분 이동한 뒤 버스로 40~45분을 더 가야 하므로 당일치기로는 정상에서 보낼 시간이 짧습니다. 그래서 보통은 <strong>센다이 출발 당일 투어</strong>나 <strong>도쿄 출발 2일 투어</strong>를 고르며, 두 투어 모두 긴잔 온천을 함께 둘러봅니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                센다이 출발 당일 투어 →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                도쿄 출발 2일 투어 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>시즌</span>
          <h2 className={styles.sectionTitle}>자오 수빙은 언제 볼 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>12월부터 3월 초까지이며, 가장 좋은 때는 2월입니다.</strong> 자오 로프웨이 공식 홈페이지는 수빙이 만들어지는 과정을 다음과 같이 설명합니다. 눈구름 속의 과냉각 물방울이 11~12월에 전나무 가지에 얼어붙고, 얼음 사이에 눈이 쌓이며, 1월에는 수빙이 점차 커져 2월에 절정을 맞고, 3월에는 수빙이 녹아 무너지기 시작합니다. 야마가타현 공식 관광 사이트 STAY YAMAGATA는 12월부터 2월까지, 절정은 2월로 안내합니다. 수빙의 크기는 그 전의 기상 조건에 따라 달라지므로, 1월 하순이나 2월이 가장 확실한 시기입니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            로프웨이는 겨울 시즌을 앞두고 2026년 11월 4일부터 13일까지 가을 정기 점검으로 운행을 중단합니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>로프웨이</span>
          <h2 className={styles.sectionTitle}>자오 로프웨이 요금은 얼마이고 언제 운행하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            정상에 있는 지조 산초역까지의 왕복 요금은 <strong>성인 ¥4,400</strong>, 어린이 ¥2,200입니다(어린이 요금은 초등학생, 성인 요금은 중학생 이상에게 적용됩니다). 두 구간의 로프웨이를 이용하며 주효 고겐역에서 환승합니다. 정상까지 왕복하려면 <strong>16:00</strong>에 출발하는 마지막 상행편을 타야 합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["승차권 / 노선", "성인 요금(또는 운행 시간)", "어린이 요금(또는 소요 시간)", "비고"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ropewayRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            zaoropeway.co.jp 요금·운행 시간 페이지, {CHECKED} 확인. 운행 시간은 변경될 수 있다고 표시되어 있습니다. 로프웨이 승차권이 포함된 투어도 있고 당일 현장에서 로프웨이 요금을 따로 결제해야 하는 투어도 있으므로, 예약한 투어에 무엇이 포함되는지 상품 페이지에서 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 법</span>
          <h2 className={styles.sectionTitle}>도쿄에서 자오 수빙까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>야마가타 신칸센을 타고 야마가타역</strong>까지 이동한 뒤(약 2시간 30분), <strong>야마가타 교통 버스로 자오 온천</strong>까지 간 뒤(¥1,200, 약 40~45분), 로프웨이 승차장까지 도보로 약 10분 이동합니다. 센다이에서는 좌석 예약이 필요한 겨울철 고속버스가 자오 온천까지 바로 갑니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["출발지", "경로", "소요 시간", "요금", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.from}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            모두 {CHECKED} 확인. 버스 소요 시간은 운영사가 따로 밝히지 않아 시간표에 표시된 각 버스의 출발·도착 시각을 기준으로 계산했으며, STAY YAMAGATA는 45분으로 안내합니다. 센다이 고속버스는 겨울에만 운행하고, 확인 당시 페이지에는 아직 2025-26 시즌(2025년 12월 20일~2026년 3월 15일)이 표시되어 있었으므로 이용 전에 2026-27 운행 날짜를 확인하세요.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>레일 패스가 더 저렴할까요?</strong> 야마가타 신칸센과 센다이로 가는 도호쿠 신칸센은 모두 JR 동일본 노선이므로, 센다이, 긴잔 온천, 닛코를 함께 도는 여행이라면 JR EAST PASS가 해당 일정에 적합할 수 있습니다. 자세한 계산은 <Link href="/ko/guides/transport/jr-east-pass">JR 동일본 패스 가이드</Link>에 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_EAST_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR EAST PASS →
            </KlookLink>
          </div>
          <Stay22Map place="zao" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어</span>
          <h2 className={styles.sectionTitle}>어떤 자오 수빙 투어를 예약해야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>출발지를 기준으로 선택하세요.</strong> 이미 센다이에 있다면 긴잔 온천을 함께 도는 당일 투어나 저녁 야간 조명 투어를, 도쿄에서 출발한다면 2일 투어를 고르세요. 2일 투어를 이용하면 장거리 이동을 한 번 더 할 필요 없이 온천 숙소에서 1박하고 긴잔 온천까지 둘러볼 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["투어", "출발지", "기간", "포함 내용", "야간 조명", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.tour}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.includes}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          날짜 확인 →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            각 클룩 상품 페이지 기준, {CHECKED} 확인. 클룩 가격은 날짜에 따라 달라지므로 가격은 싣지 않았습니다. 집합 장소, 취소 가능 기간, 로프웨이가 멈췄을 때의 대응은 상품마다 다릅니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ZAO_ALL_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              클룩의 자오산 투어 전체 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>자오 + 긴잔 온천</span>
          <h2 className={styles.sectionTitle}>자오와 긴잔 온천을 하루에 볼 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>센다이에서 출발한다면 투어로 가능합니다.</strong> 긴잔 온천 & 자오 수빙 당일 투어를 이용하면 로프웨이를 타고 수빙을 본 뒤 옛 온천 거리까지 하루에 둘러볼 수 있습니다. 자유여행으로 두 곳을 하루에 둘러보기는 더 어렵습니다. 긴잔 온천과 자오 온천은 서로 멀고, 각각 다른 버스를 타야 하기 때문입니다. <strong>도쿄에서 출발한다면</strong> 클룩에서 판매하는 두 곳을 함께 둘러보는 투어는 온천 호텔 1박이 포함된 2일 투어입니다. 온천 거리 자체와 겨울 셔틀, 숙박은{" "}
            <Link href="/guides/attractions/ginzan-onsen-tour" hrefLang="en">긴잔 온천 투어 가이드(영어)</Link>를 참고하세요. 두 곳을 자유여행으로 돌아보려면 <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">도호쿠 겨울 일정(영어)</Link>에서 자오 온천과 긴잔에서 1박씩 하는 도쿄 출발 4일 일정을 시간대별로 정리했습니다. 스키와 가나자와를 포함한 긴 여행에 자오나 긴잔을 넣으려면{" "}
            <Link href="/ko/guides/attractions/japan-winter-itinerary">일본 겨울 여행 일정</Link>에서 7일·10일 코스와 어떤 레일 패스가 이득인지 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              긴잔 & 자오 당일 투어(센다이) →
            </KlookLink>
            <KlookLink href={TWO_DAY_ONSEN_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              온천 호텔 1박 2일 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>날씨</span>
          <h2 className={styles.sectionTitle}>강풍으로 로프웨이 운행이 중단되면 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            로프웨이 운영사는 악천후 시 운행이 중단될 수 있다고 명시하고 있으며, 한겨울에는 강풍이 운행 중단의 주된 원인입니다. 그다음 일정은 투어에 따라 다릅니다. 센다이 출발 당일 투어의 상품 페이지에는 일정이 자오 온천 족욕으로 바뀌고 <strong>로프웨이 요금 ¥3,000을 환불</strong>하며, 자오 로프웨이를 예약할 수 없으면 같은 마을에서 출발하는 별도 노선인 자오 주오 로프웨이를 이용한다고 적혀 있습니다. 같은 페이지에는 날씨가 나쁘면 수빙이 보이지 않을 수 있고 그래도 투어는 진행된다고 적혀 있습니다. 다른 투어는 조건이 각각 다르므로 이용 날짜의 상품 페이지를 확인하세요. 자유여행이라면 로프웨이 사이트에서 당일 노선별 운행 현황을 볼 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>옷차림</span>
          <h2 className={styles.sectionTitle}>수빙을 보러 갈 때 무엇을 입어야 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>철저한 방한 복장이 필요합니다.</strong> 자오 로프웨이는 1~2월 정상의 평균 기온을 <strong>-10~-15°C</strong>로 안내하며, 더 내려갈 수 있다고 밝히고 추위에 철저히 대비하고 오라고 당부합니다. 보온·방풍·방수 기능을 갖춘 겉옷, 귀까지 덮는 모자, 장갑, 정상역의 눈길에서 미끄러지지 않는 부츠를 준비하세요. 스키와 스노보드를 가지고 올라가 수빙 지역에서 타고 내려올 수는 없습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>야간 조명</span>
          <h2 className={styles.sectionTitle}>야간 조명은 볼 만한가요?</h2>
          <p className={styles.bodyText}>
            낮에 보는 수빙과는 또 다른 풍경입니다. 해가 진 뒤 수빙을 비추는 조명이 켜지고, 낮의 로프웨이로는 갈 수 없는 수빙 사이로 설상차 나이트크루저가 들어갑니다. 상품 페이지 기준 6시간인 센다이 출발 야간 조명 투어는 왕복 픽업이 포함됩니다. 자오 온천에서 돌아오는 막차 버스가 저녁에 출발하기 때문에 이 점이 중요합니다. 로프웨이는 2026년 10월 4일에 야간 조명 공지를 올렸지만, 확인한 공식 자료에는 아직 2026-27 날짜와 시간이 없습니다. 요일과 눈 상태에 따라 달라지므로 정해진 매진 시점은 없습니다. 이용 날짜의 상품 페이지를 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NIGHT_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              센다이 출발 야간 조명 투어 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="투어와 함께 예약하기"
          heading="자오 투어와 같은 날 예약해 두면 좋은 것"
          intro="도쿄 출발 2일 투어, 자유여행용 레일 패스, 도쿄역 근처 숙소, 모바일 데이터입니다. 클룩 가격은 날짜에 따라 달라지므로 이용 날짜의 금액은 상품 페이지에서 확인하세요."
          items={sameTripItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>아이와 함께</span>
          <h2 className={styles.sectionTitle}>자오 수빙 투어는 아이와 함께 가도 괜찮나요?</h2>
          <p className={styles.bodyText}>
            로프웨이는 어린이 요금이 있습니다(정상 왕복 ¥2,200, 초등학생 대상). 계획할 때 가장 고려할 점은 정상의 추위입니다. 연령 기준과 어린이용 좌석 여부는 투어마다 다르므로 예약 전에 상품 페이지를 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            수빙 아래에서 스키를 타려면 <Link href="/guides/attractions/zao-onsen-lift-ticket" hrefLang="en" style={linkStyle}>자오 온천 스키장 리프트권 가격(영어)</Link>을 확인하세요(1일 ¥8,000, 성수기 ¥9,000). 도호쿠의 다른 스키장으로는 <Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>APPI 고원(영어)</Link>이 12월 19일부터 성인 1일 ¥9,500, <Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>시즈쿠이시(영어)</Link>가 ¥6,800입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            센다이에서 하루가 비면 <Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>센다이 우미노모리 수족관(영어)</Link>이 성인 ¥2,400, 겨울에는 10:00~17:00에 운영합니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="클룩의 자오 수빙 투어"
          intro="센다이 출발 2개와 2일 투어 2개입니다. 소요 시간, 집합 장소, 포함 사항은 각 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(zaoGinzanDayTourFromSendai, LOCALE, {
              title: "센다이 출발 긴잔 온천 & 자오 수빙 당일 투어",
              desc: "센다이에서 출발하는 당일 버스 투어로, 자오 로프웨이로 수빙을 본 뒤 옛 온천 거리 긴잔 온천을 둘러봅니다. 상품명에 점심이 포함되어 있습니다",
            }),
            withKlookLocale(zaoSnowMonsterIlluminationTour, LOCALE, {
              title: "센다이역 출발 자오 수빙 야간 조명 투어",
              desc: "센다이역에서 출발하는 저녁 투어로 왕복 픽업이 포함되며, 난방이 되는 설상차 나이트크루저를 타고 조명이 켜진 수빙 사이를 달립니다. 상품 페이지 기준 6시간",
            }),
            withKlookLocale(zaoGinzanTwoDayOnsenTour, LOCALE, {
              title: "긴잔 온천·자오 수빙·여우 마을 1박 2일 투어(온천 호텔)",
              desc: "조식과 석식이 포함된 온천 호텔 1박 2일 일정으로, 수빙, 긴잔 온천, 자오 여우 마을을 둘러봅니다",
            }),
            withKlookLocale(zaoTwoDayTourFromTokyo, LOCALE, {
              title: "도쿄 출발 2일 투어: 긴잔 온천, 자오 수빙, 야마데라, 여우 마을",
              desc: "도쿄에서 출발하는 2일 투어로, 수빙과 긴잔 온천에 산사 야마데라와 자오 여우 마을을 더했습니다",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "긴잔 온천 투어(2026-27): 당일 여행, 겨울, 가스등(영어)" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정 2026~27: 7일·10일 눈·온천 코스" },
            { href: "/ko/guides/attractions/jigokudani-snow-monkey-tour", title: "지고쿠다니 원숭이 공원(2027): 도쿄 출발 투어" },
            { href: "/ko/guides/transport/jr-east-pass", title: "JR 동일본 패스 2026: 5일 ¥35,000, 도호쿠·나가노·니가타 이용 범위" },
            { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 여행(2027): 일자별 일정과 패스 계산" },
            { href: "/ko", title: "일본 여행 준비 가이드 더 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>수빙을 보기 가장 좋은 달은 2월입니다</h2>
            <p className={styles.ctaBannerDesc}>
              센다이에서는 긴잔 온천과 함께 하루, 도쿄에서는 온천 1박을 포함해 이틀이 걸립니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                센다이 출발 당일 투어 →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                도쿄 출발 2일 투어 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
