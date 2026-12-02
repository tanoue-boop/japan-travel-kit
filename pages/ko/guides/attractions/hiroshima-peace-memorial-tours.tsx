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
import {
  hiroshimaMiyajimaJoinDayTour,
  hiroshimaPeaceHalfDayTour,
  hiroshimaPeaceMiyajimaBusTour,
  hiroshimaPeaceMuseumTicket,
  hiroshimaPeaceSameDayPrep,
  hiroshimaPeaceToursListUrl,
  hiroshimaPrivateWalkingTour,
  hiroshimaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/hiroshima-peace-memorial-tours) section by section
// as of 2026-11-29 (task-jtk-20261129-TR01): same sections, tables, FAQ and Klook CTAs in the same
// places and order. Every figure, date and source is the English page's (hpmmuseum.jp,
// hiroshimacastle.jp, dive-hiroshima.com, Klook listings read 5 Nov 2026); nothing is added.
// Title terms: 히로시마 평화기념공원 투어 and 평화기념자료관 입장료, the names Korean guides
// (gltjp.com/ko, japan.travel/ko, dive-hiroshima.com/kr) use for the park and the museum; the
// Dome is 원폭 돔. Tone kept factual, as in English.
// Klook ad id: the spare list in data/klook-adids.json was empty on 29 Nov 2026, so this page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hiroshima-peace-memorial-tours";
const TITLE = "히로시마 평화기념공원 투어 2026: 입장료 ¥200";
const H1 = "히로시마 평화기념공원 투어(2026): 평화기념자료관 입장료 ¥200, 사전 예매, 운영 시간";
const DESC =
  "히로시마 평화기념공원 투어는 2~5시간, 평화기념자료관 입장료는 ¥200입니다. 사전 예매는 7:30~8:30과 저녁 시간대만 필요합니다.";

const CHECKED = dateLabel("2026-11-05", LOCALE);
const TODAY = dateLabel("2026-11-29", LOCALE);
const LAST_CHECKED_ISO = "2026-11-29";
const MUSEUM_URL = "https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=47&lang=eng";
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const HALF_DAY_URL = klookFor(hiroshimaPeaceHalfDayTour.url, LOCALE);
const WALK_URL = klookFor(hiroshimaPrivateWalkingTour.url, LOCALE);
const BUS_URL = klookFor(hiroshimaPeaceMiyajimaBusTour.url, LOCALE);
const JOIN_URL = klookFor(hiroshimaMiyajimaJoinDayTour.url, LOCALE);
const MUSEUM_TICKET_URL = klookFor(hiroshimaPeaceMuseumTicket.url, LOCALE);
const LIST_URL = klookFor(hiroshimaPeaceToursListUrl, LOCALE);
const PARK_HOTELS_URL = klookFor(hiroshimaStayAreas[1].url, LOCALE);

const feeRows = [
  { who: "성인(대학생 이상)", fee: "¥200", group: "30명 이상 1인 ¥160" },
  { who: "고등학생", fee: "¥100", group: "20명 이상 무료" },
  { who: "중학생 이하", fee: "무료", group: "무료" },
  { who: "65세 이상(여권 제시)", fee: "¥100", group: "–" },
];

const hoursRows = [
  { season: "3~7월, 9~11월", open: "7:30~19:00", reserved: "7:30~8:30, 17:30~18:30" },
  { season: "8월", open: "7:30~20:00(8월 5일과 6일은 21:00까지)", reserved: "7:30~8:30, 18:30~19:30(8월 5일과 6일은 20:30까지)" },
  { season: "12~2월", open: "7:30~18:00", reserved: "7:30~8:30, 16:30~17:30" },
];

const compareRows = [
  { what: "비용", self: "자료관 ¥200, 오디오 가이드 ¥500", tour: "클룩의 투어 요금. 자료관 입장료 포함 여부를 확인하세요" },
  { what: "해설", self: "오디오 가이드, 약 70분, 15개 언어", tour: "질문할 수 있는 가이드" },
  { what: "소요 시간", self: "원하는 속도로", tour: "상품에 따라 2~5시간" },
  { what: "공원의 기념비", self: "혼자 둘러보거나, 정해진 날짜의 무료 자원봉사 투어", tour: "투어 경로에 포함" },
  { what: "입장 대기 줄", self: "온라인 입장권을 구매하면 매표소에서 줄을 설 필요가 없습니다", tour: "투어 상품의 입장권 제공 방식을 확인하세요" },
  { what: "이런 분께", self: "가이드 없이 조용히 관람하고 싶은 분", tour: "역사 설명을 듣고 질문하고 싶은 분" },
];

const tourRows = [
  { title: "2시간 역사 투어", url: LIST_URL, hours: "2시간", type: "영어 가이드, 후기가 적은 신규 상품" },
  { title: "원폭 돔과 평화기념자료관 투어", url: LIST_URL, hours: "3시간", type: "프라이빗 그룹, 영어 또는 일본어" },
  { title: "히로시마 시내 4시간 프라이빗 워킹 투어", url: WALK_URL, hours: "4시간", type: "프라이빗, 히로시마성과 슛케이엔 포함" },
  { title: "히로시마 시내, 평화기념자료관, 원폭 돔 반일 투어", url: HALF_DAY_URL, hours: "5시간", type: "그룹, 영어와 일본어" },
];

const bookingRows = [
  {
    site: "결론: 평화기념자료관의 연장 운영 시간만",
    booking: "7:30~8:30과 저녁 시간대는 온라인 예매 필수",
    fee: "자료관 성인 ¥200",
    hours: "저녁 시간대 17:30~18:30(9~11월), 16:30~17:30(12~2월)",
  },
  {
    site: "평화기념자료관, 일반 운영 시간",
    booking: "필요 없음. 자료관 또는 온라인에서 구매",
    fee: "성인 ¥200, 고등학생 ¥100, 중학생 이하 무료",
    hours: "7:30~19:00(9~11월), 7:30~18:00(12~2월). 12월 30~31일과 2월 중순 휴관",
  },
  {
    site: "히로시마성 천수각",
    booking: "예매할 것이 없음. 2026년 3월부터 폐쇄",
    fee: "–",
    hours: "외관만 관람 가능",
  },
  {
    site: "히로시마성 니노마루(복원 건물)",
    booking: "필요 없음",
    fee: "무료",
    hours: "9:00~16:30(10~3월), 9:00~17:30(4~9월). 입장 마감은 30분 전. 12월 8일과 12월 29~31일 휴관",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "히로시마의 평화 기념 시설 중 사전 예매가 필요한 곳은 어디인가요?",
    a: `히로시마 평화기념자료관만 사전 예매가 필요하며, 연장 운영 시간대에만 해당합니다. 7:30부터 8:30까지, 그리고 저녁 시간대(9~11월 17:30~18:30, 12~2월 16:30~17:30)에 입장하려면 온라인 예매가 필요합니다. 일반 운영 시간에는 자료관에서 ¥200 입장권을 살 수 있습니다. ${TODAY}에 hpmmuseum.jp에서 확인했습니다.`,
  },
  {
    q: "히로시마성 투어는 얼마나 미리 예약해야 하나요?",
    a: `히로시마성은 별도의 입장권 예매가 필요하지 않습니다. 히로시마성 천수각은 안전상의 이유로 2026년 3월에 폐쇄되어 외관만 볼 수 있고, 복원된 니노마루 건물은 무료이며 10~3월에는 9:00부터 16:30까지 운영합니다. 히로시마성 일대를 둘러보는 가이드 도보 투어는 히로시마 방문 날짜가 정해진 뒤에 예약하면 됩니다. ${TODAY}에 hiroshimacastle.jp에서 확인했습니다.`,
  },
  {
    q: "히로시마 평화기념공원 투어는 몇 시간 걸리나요?",
    a: `평화기념공원, 원폭 돔, 자료관을 둘러보는 클룩의 가이드 투어는 2~5시간 소요됩니다. ${CHECKED} 확인. 포함 사항은 상품 페이지에서 확인하세요.`,
  },
  {
    q: "히로시마 평화기념자료관 입장료는 얼마인가요?",
    a: `성인 ¥200, 고등학생 ¥100이고 중학생 이하는 무료입니다. 65세 이상은 여권 제시 시 ¥100입니다. ${TODAY}에 자료관 공식 사이트에서 확인했습니다.`,
  },
  {
    q: "평화기념자료관은 몇 시에 열고 닫나요?",
    a: `1년 내내 7:30에 문을 엽니다. 3~7월과 9~11월에는 19:00, 12~2월에는 18:00, 8월에는 20:00(8월 5일과 6일은 21:00)에 문을 닫습니다. 입장 마감은 폐관 30분 전입니다. 12월 30일과 31일, 그리고 2월 중순에 휴관합니다. ${TODAY} 확인.`,
  },
];

/** Korean copy per English trip-prep item, in the English order. */
const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "도쿄 → 히로시마 신칸센 티켓",
    ctaLabel: "도쿄 → 히로시마 신칸센 보기 →",
    why: "오전에 도착해야 자료관이 가장 붐비는 시간 전에 공원에 들어갈 수 있습니다.",
  },
  {
    label: "평화기념공원 주변 호텔",
    ctaLabel: "클룩에서 주변 호텔 보기 →",
    why: "걸어갈 수 있는 곳에서 1박하면 7:30부터 시작되는 사전 예매 전용 시간대에 관람할 수 있습니다. 당일 도착으로는 이 시간에 갈 수 없습니다.",
  },
  {
    label: "페리 포함 히로시마·미야지마 당일 투어",
    ctaLabel: "미야지마 당일 투어 보기 →",
    why: "다음 날 일정이나 아침 일찍 출발하는 당일 일정에 적합합니다. 페리 이용이 투어 예약에 포함되어 있습니다.",
  },
  {
    why: "자료관 온라인 입장권의 바코드는 이메일로 발송되며 대기 상황도 실시간 카메라를 통해 온라인으로 확인할 수 있으므로, 입구에 도착하기 전부터 모바일 데이터가 필요합니다.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = hiroshimaPeaceSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(hiroshimaPeaceHalfDayTour, LOCALE, {
    title: "히로시마 시내, 평화기념자료관, 원폭 돔 반일 투어",
    desc: "영어와 일본어로 진행하는 5시간 그룹 투어로, Magical Trip Tour 표지판을 든 가이드와 만납니다",
  }),
  withKlookLocale(hiroshimaPrivateWalkingTour, LOCALE, {
    title: "히로시마 시내 4시간 프라이빗 워킹 투어",
    desc: "원폭 돔, 히로시마성, 슛케이엔을 도보로 둘러보는 프라이빗 투어입니다",
  }),
  withKlookLocale(hiroshimaPeaceMiyajimaBusTour, LOCALE, {
    title: "히로시마 평화기념자료관과 미야지마 1일 버스 투어",
    desc: "버스로 자료관과 이쓰쿠시마 신사를 하루에 둘러보는 투어로, 상품 페이지에 따르면 24시간 전까지 취소 시 전액 환불됩니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "히로시마 평화기념공원 투어" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

export default function KoHiroshimaPeaceMemorialToursPage({ updated }: { updated: PageUpdated }) {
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
            평화기념공원, 원폭 돔, 평화기념자료관을 가이드와 함께 또는 혼자 둘러보는 방법을 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 운영 시간과 입장료", "투어와 개별 관람 비교", "아이와 함께 방문"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>히로시마 평화기념자료관 입장료는 성인 ¥200이고, 7:30에 문을 열며, 사전 온라인 예매는 7:30~8:30과 저녁 시간대(12~2월은 16:30~17:30)에만 필요합니다.</strong> 일반 관람 시간에는 자료관 현장에서 입장권을 구매할 수 있고, 평화기념공원과 원폭 돔은 예약 없이 무료로 볼 수 있으며, 클룩의 히로시마 평화기념공원 가이드 투어는 <strong>2~5시간</strong> 소요됩니다. 히로시마성 천수각은 2026년 3월부터 폐쇄되어 있어 히로시마성 입장권을 별도로 예매할 필요는 없습니다. {TODAY}에 hpmmuseum.jp와 hiroshimacastle.jp에서 확인했습니다.
          </p>
          <h2 className={styles.sectionTitle}>히로시마의 평화 기념 시설 중 사전 예매가 필요한 곳은 어디인가요?</h2>
          <p className={styles.bodyText}>
            평화기념자료관만 사전 예매가 필요하며, 연장 운영 시간대에만 해당합니다. 7:30부터 8:30까지, 그리고 저녁 시간대(9~11월 17:30~18:30, 12~2월 16:30~17:30)에 입장하려면 온라인 예매가 필요합니다. 일반 운영 시간에는 자료관 현장에서 ¥200에 입장권을 구매할 수 있고, 평화기념공원과 원폭 돔은 야외에 있어 예약이 필요 없습니다. {TODAY}에 hpmmuseum.jp에서 확인했습니다.
          </p>
          <h2 className={styles.sectionTitle}>히로시마성 투어는 얼마나 미리 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            히로시마성은 별도의 입장권 예매가 필요하지 않습니다. 공식 사이트에 따르면 천수각은 콘크리트 성능 저하와 시설 노후화 때문에 2026년 3월에 폐쇄되어 외관만 볼 수 있고, 복원된 니노마루 건물은 계속 무료로 관람할 수 있으며 10~3월에는 9:00~16:30(입장 마감은 폐관 30분 전)입니다. 히로시마성 일대를 둘러보는 가이드 도보 투어는 히로시마 방문 날짜가 정해진 뒤에 예약하면 됩니다. 투어 일정에 천수각 내부 관람이 포함되어 있지 않은지 확인하세요.
          </p>
          <Table
            head={["시설", "사전 예매", "입장료", "운영 시간"]}
            rows={bookingRows.map((r) => [r.site, r.booking, r.fee, r.hours])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED_ISO}. 공식 출처:{" "}
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp(운영 시간과 입장료)</a>,{" "}
            <a href="https://hiroshimacastle.jp/" target="_blank" rel="noopener noreferrer" style={LINK}>hiroshimacastle.jp</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              히로시마성 일대를 둘러보는 도보 투어 보기 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가이드 투어</p>
                <p className={styles.verdictStatValue}>2~5시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>자료관, 성인</p>
                <p className={styles.verdictStatValue}>¥200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>개관</p>
                <p className={styles.verdictStatValue}>연중 7:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 붐비는 시간</p>
                <p className={styles.verdictStatValue}>약 11:00~15:00</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 가이드 없이도 관람할 수 있지만, 가이드와 함께하면 전시 설명만으로는 알기 어려운 배경까지 이해할 수 있습니다. 설명을 듣고 질문도 하고 싶다면 가이드 투어를, 조용히 관람하고 싶다면 ¥500짜리 오디오 가이드를 이용하세요.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              1박을 한다면{" "}
              <Link href="/guides/attractions/hiroshima-2-day-itinerary" hrefLang="en">히로시마 2일 일정(영어)</Link>
              에서 첫째 날은 공원과 자료관을, 둘째 날은 미야지마를 둘러보는 일정을 볼 수 있습니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                가이드 투어 보기 →
              </KlookLink>
              <KlookLink href={LIST_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                클룩에서 투어 전체 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가이드</span>
          <h2 className={styles.sectionTitle}>히로시마 평화기념공원을 둘러볼 때 가이드가 필요한가요?</h2>
          <p className={styles.bodyText}>
            아니요. 공원은 자유롭게 걸어 다닐 수 있고 자료관의 전시 설명도 잘 되어 있지만, 가이드가 있으면 기념비와 원폭 돔, 자료관 전시의 연관성을 이해할 수 있습니다. 해설을 듣는 방법은 세 가지입니다.
          </p>
          <ul className={styles.bodyText}>
            <li><strong>유료 가이드:</strong> 클룩에서 예약하며, 2시간부터 5시간까지입니다.</li>
            <li><strong>자료관 오디오 가이드:</strong> 이용료는 ¥500이며, 약 70분 분량의 해설을 15개 언어로 제공합니다. 동관 1층 카운터에서 대여할 수 있습니다.</li>
            <li><strong>무료 자원봉사 가이드:</strong> 공원 투어는 10:45~12:15와 14:00~15:30에 최대 10명까지 선착순으로 진행합니다. 시작 15분 전부터 동관 1층 접수처에서 신청할 수 있으며, 미리 예약할 수 없습니다.</li>
          </ul>
          <p className={styles.bodyText}>
            자원봉사 투어는 7~9월, 열사병 경계 경보가 발령된 날, 1월 1~3일, 8월 6일, 12월 29일에는 진행하지 않으며, 자료관 내부 투어는 현재 운영하지 않습니다. {CHECKED} 기준 일정이므로 방문 전 자료관에 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어</span>
          <h2 className={styles.sectionTitle}>어떤 히로시마 평화기념공원 투어를 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            소요 시간을 기준으로 선택하세요. 2~3시간 투어는 열차 이동 일정 사이에 이용하기 좋고, 5시간 투어라면 자료관 내부도 여유 있게 관람할 수 있습니다. 예약 전에 자료관 입장료가 포함되어 있는지 확인하세요. {CHECKED}에 클룩에서 확인한 상품입니다.
          </p>
          <Table
            head={["투어", "소요 시간", "유형"]}
            rows={tourRows.map((r) => [
              <KlookLink key={r.title} href={r.url} target="_blank" rel={KLOOK_REL} style={LINK}>
                {r.title}
              </KlookLink>,
              r.hours,
              r.type,
            ])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            2시간 및 3시간 투어 링크는 클룩의 자료관 투어 목록으로 연결됩니다. 취소 규정은 상품마다 다르므로 결제 화면에서 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>투어가 개별 관람보다 나은가요?</h2>
          <p className={styles.bodyText}>
            역사적 배경을 깊이 이해하고 싶다면 가이드 투어가, 원하는 속도로 조용히 둘러보고 싶다면 개별 관람이 더 좋습니다. 자료관은 ¥200에 가이드 없이도 쉽게 관람할 수 있습니다.
          </p>
          <Table head={["", "개별 관람", "가이드 투어"]} rows={compareRows.map((r) => [r.what, r.self, r.tour])} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>히로시마 평화기념자료관 입장료는 얼마인가요?</h2>
          <p className={styles.bodyText}>
            성인 ¥200이고, 중학생 이하는 무료입니다.
          </p>
          <Table
            head={["대상", "입장료", `단체 요금(${TODAY} 확인)`]}
            rows={feeRows.map((r) => [r.who, r.fee, r.group])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED_ISO},{" "}
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp(운영 시간과 입장료)</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={MUSEUM_TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 자료관 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="함께 예약하면 좋은 상품"
          heading="히로시마 여행 시 함께 예약하면 좋은 것은 무엇인가요?"
          intro="자료관 입장권은 여행 준비의 일부에 불과합니다. 나머지 일정에 필요한 것은 다음과 같습니다."
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>운영 시간</span>
          <h2 className={styles.sectionTitle}>평화기념자료관 운영 시간은 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            연중 7:30에 개관하며, 계절에 따라 18:00에서 20:00 사이에 문을 닫습니다. 처음 1시간과 마지막 1시간은 온라인 예매가 필요합니다. 입장 마감은 폐관 30분 전입니다.
          </p>
          <Table
            head={["시기", "운영 시간", `온라인 예매 전용(${TODAY} 확인)`]}
            rows={hoursRows.map((r) => [r.season, r.open, r.reserved])}
          />
          <p className={styles.bodyText} style={{ ...noteStyle, marginTop: "1rem" }}>
            12월 30일과 31일, 그리고 전시물 교체로 인해 2027년 2월 15일부터 20일까지 휴관합니다(휴관일은 {CHECKED} 확인). 최종 확인: {LAST_CHECKED_ISO},{" "}
            <a href={MUSEUM_URL} target="_blank" rel="noopener noreferrer" style={LINK}>hpmmuseum.jp(운영 시간과 입장료)</a>.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>평화기념자료관은 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText}>
            예매 전용 이른 시간대와 늦은 시간대에는 예매가 필수입니다. 일반 관람 시간에는 사전 예매가 필수는 아니지만, 자료관은 가장 붐비는 약 11:00~15:00에는 입장권 구매 시 대기 시간이 길어질 수 있다고 안내하며 온라인 구매를 권합니다.
          </p>
          <ul className={styles.bodyText}>
            <li><strong>예매 방법:</strong> 온라인에서 입장 시간대를 고르고 결제한 뒤, 자료관에서 이메일로 발송한 바코드를 제시하면 됩니다.</li>
            <li><strong>예매 가능 기간:</strong> 자료관의 2024년 공지에 따르면 최대 90일 전부터 예매할 수 있습니다.</li>
            <li><strong>예매 시 유의 사항:</strong> 혼잡할 때는 입장이 제한될 수 있고, 온라인 입장권을 구매해도 정확한 입장 시각이 보장되지는 않으며, 온라인 입장권은 입장 마감 전에 매진될 수 있습니다.</li>
            <li><strong>가장 붐비는 날짜:</strong> 2026년 오봉 기간인 8월 8~16일에는 온라인 입장권으로만 입장할 수 있었고, 입장 인원을 1시간당 1,000명으로 제한했습니다. 8월이나 연휴에 간다면 비슷한 공지가 있는지 확인하세요.</li>
            <li><strong>방문 당일:</strong> 자료관의 <a href="https://hpmmuseum.jp/modules/info/index.php?action=PageView&page_id=443&lang=eng" target="_blank" rel="noopener noreferrer" style={LINK}>실시간 카메라</a>로 입구와 대기 줄을 볼 수 있습니다.</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>소요 시간</span>
          <h2 className={styles.sectionTitle}>히로시마 평화기념자료관 관람에는 시간이 얼마나 걸리나요?</h2>
          <p className={styles.bodyText}>
            자료관 관람에 약 2시간, 공원 관람에 추가로 1시간을 잡으세요. 오디오 가이드만 약 70분입니다. 위 소요 시간은 이 사이트의 추천 기준이며, 자료관의 공식 안내 시간은 아닙니다. 관내에서는 조용히 해 주세요. 큰 짐은 가지고 들어갈 수 없고(코인 로커는 동관 1층), 플래시를 사용하지 않는 개인 용도의 사진 촬영은 가능하며, 삼각대와 셀카봉은 사용할 수 없습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>아이와 함께</span>
          <h2 className={styles.sectionTitle}>아이와 함께 자료관을 관람할 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 확인한 공식 안내에는 연령 제한이 명시되어 있지 않으며, 자료관은 어린아이가 있는 가족을 위한 시설을 갖추고 있습니다. 다만 원폭 피해를 직접 보여 주는 전시가 있습니다. 공식 사이트에 공개된 피폭자가 그린 그림에는 다치거나 숨진 사람들이 그려져 있고, 클룩의 한 투어 상품에서는 일부 이미지가 어린아이에게 충격을 줄 수 있다고 안내합니다.
          </p>
          <ul className={styles.bodyText}>
            <li>중학생 이하는 무료로 입장합니다.</li>
            <li>미취학 아동과 함께 방문하면 입구 직원에게 우선 입장을 요청할 수 있습니다.</li>
            <li>유모차를 가지고 들어갈 수 있고, 안내 카운터에는 무료 대여용 유모차 4대가 비치되어 있습니다.</li>
            <li>요청하면 직원이 수유실로 안내하며, 기저귀 교환 시설도 있습니다.</li>
            <li>자료관은 사다코 이야기를 중심으로 한 어린이용 평화 교육 웹사이트도 운영합니다.</li>
          </ul>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>평화기념공원까지 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            히로시마역에서 약 17~25분 소요되며, 자료관의 교통 안내 페이지에 나온 경로는 다음과 같습니다.
          </p>
          <ul className={styles.bodyText}>
            <li><strong>노면전차, 약 25분:</strong> 2호선 또는 6호선을 타고 겐바쿠돔마에(원폭 돔 앞), 또는 1호선을 타고 후쿠로마치에서 내립니다.</li>
            <li><strong>히로시마 버스 24번, 약 20분:</strong> 남쪽 출구에서 버스를 타고 헤이와키넨코엔(평화기념공원)에서 내립니다.</li>
            <li><strong>메이플 루프 순환 버스, 약 17분:</strong> 신칸센 출구에서 타고 헤이와키넨코엔에서 내립니다.</li>
          </ul>
          <p className={styles.bodyText}>
            히로시마까지 가는 방법은{" "}
            <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>도쿄에서 히로시마 신칸센 가이드(영어)</Link>
            (열차와 비행기 비교표 포함)와{" "}
            <Link href="/guides/transport/osaka-to-hiroshima-shinkansen" hrefLang="en" style={LINK}>오사카에서 히로시마 신칸센 가이드(영어)</Link>
            를 보세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>미야지마 연계 관광</span>
          <h2 className={styles.sectionTitle}>히로시마와 미야지마를 하루에 모두 둘러볼 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 일찍 출발하면 됩니다. 먼저 공원과 자료관을 보고, 약 10분 걸리는 페리로 미야지마에 건너가세요.{" "}
            <Link href="/guides/attractions/hiroshima-miyajima-day-trip" hrefLang="en" style={LINK}>히로시마·미야지마 당일치기 가이드(영어)</Link>
            에 일정이 있습니다. 직접 일정을 짜기 어렵다면 아래 두 투어 중 하나를 이용하세요. 두 곳을 모두 둘러볼 수 있습니다.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              자료관과 미야지마 버스 투어 보기 →
            </KlookLink>
            <KlookLink href={JOIN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              그룹 당일 투어 보기 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="히로시마 가이드 투어"
          intro="평화기념공원과 원폭 돔을 둘러보는 투어 상품입니다. 예약 전에 집합 장소와 포함 사항을 확인하세요."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/hiroshima-2-day-itinerary", title: "히로시마 2일 일정(영어)" },
            { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "히로시마·미야지마 당일치기(영어)" },
            { href: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "도쿄에서 히로시마 신칸센(영어)" },
            { href: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "오사카에서 히로시마 신칸센(영어)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "일본 14일 일정(영어)" },
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>공원은 오전에 방문하세요</h2>
            <p className={styles.ctaBannerDesc}>
              자료관은 약 11:00~15:00에 가장 붐비므로, 오전에 방문하거나 인근에서 1박하는 것을 추천합니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={HALF_DAY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                가이드 투어 보기 →
              </KlookLink>
              <KlookLink href={PARK_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                공원 주변 호텔 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
