import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  japanWinterStayAreas,
  kiroroLiftPassShuttleFromSapporo,
  klookEsim,
  newChitoseSapporoSharedTransfer,
  nisekoHirafuLiftPassBusTour,
  otaruAsarigawaSkiDayTour,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSkiSnowboardListUrl,
  sapporoTeineDestinationUrl,
  teineAllInclusiveSkiDayTrip,
  teineChineseLessonDayTour,
  teineNightSkiingTour,
  teinePrivateSkiDayWithTransfer,
  teinePrivateSkiLessons,
  teineSharedBusTransfer,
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
import Stay22Map from "../../../../components/Stay22Map";

// Korean edition of /guides/attractions/sapporo-ski-day-trip, as of 2026-12-17 (task
// jtk-20261217-TR03). Same sections, three tables, FAQ (5), trip prep, tour picks and Klook CTAs as the
// English page, in the same order. Every date, price, time and source is the English page's
// (sapporo-teine.com, kiroro.co.jp, rusutsu.com, Klook listings); nothing added. Place names follow the
// site's niseko-ski-tours, hokkaido-winter-tours and otaru-day-trip-from-sapporo (삿포로 데이네, 키로로,
// 루스츠, 삿포로 국제 스키장, 신치토세 공항).
// Title term: 삿포로 스키장 당일치기 (Naver / Google Korea), with 삿포로 출발 스키 투어 in the body and FAQ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 16 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/sapporo-ski-day-trip";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "삿포로 스키장 당일치기" }];

const OWN = dateLabel("2026-11-10", LOCALE);
/** Season dates, access times and 1-day prices re-read on the three resort sites. */
const REREAD = dateLabel("2026-11-15", LOCALE);
/** Teine opening date, access time and regular 1-day price re-read on sapporo-teine.com. */
const TEINE_REREAD = dateLabel("2026-11-22", LOCALE);

const TITLE = "삿포로 스키장 당일치기 2026-27: 데이네 40분, 키로로, 루스츠";
const H1 = "삿포로 스키장 당일치기 2026-27: 데이네 40분, 키로로, 루스츠 투어 비교";
const DESC =
  "삿포로 스키장 당일치기: 데이네는 시내에서 40분이며 2026년 11월 22일에 개장했습니다. 키로로와 루스츠(버스 105분)는 11월 28일 개장. 삿포로 출발 스키 투어는 Klook에서 예약하세요.";

const resortRows = [
  {
    resort: "삿포로 테이네",
    time: "삿포로 시내에서 차로 약 40분, 삿포로역에서 택시로 약 45분",
    opens: "2026년 11월 22일 개장",
    lift: "현장 구매 시 ¥9,800, 온라인 구매 시 ¥8,800(성인, 12월 19일~3월 7일), 어린이(4~12세) ¥6,500 / ¥5,500",
    night: "있음: 올림피아 존, 16:00~20:00, 2026년 12월 5일~2027년 3월 28일",
    source: "sapporo-teine.com",
  },
  {
    resort: "키로로",
    time: "Klook의 6시간 패키지 기준 삿포로역 7:00 → 키로로 8:15",
    opens: "2026년 11월 28일",
    lift: "성인 ¥9,200, 어린이(6~12세) ¥5,500(성수기, 2026년 12월 12일~2027년 4월 11일)",
    night: "센터 익스프레스 리프트는 3월 31일까지 19:00에 운행 종료",
    source: "kiroro.co.jp, Klook 상품 페이지",
  },
  {
    resort: "루스츠",
    time: "RUSUTSU EXPRESS 버스로 105분(편도 ¥3,000)",
    opens: "2026년 11월 28일(예정)",
    lift: "현장 구매 시 ¥16,700, 온라인 구매 시 ¥13,200(성인, 2026년 12월 19일~2027년 3월 14일), 어린이(4~12세) ¥8,300 / ¥6,400",
    night: "있음: 16:00~20:00, 12월 중순~2027년 3월 30일",
    source: "rusutsu.com",
  },
];

const tourRows = [
  { type: "버스 단독 상품", what: "스키 셔틀버스 이용권만 포함되며 리프트권은 직접 구매하고 장비는 가져가거나 대여합니다", fits: "개인 장비가 있는 스키어", url: teineSharedBusTransfer.url, label: "테이네 스키 버스" },
  { type: "리프트권 + 버스", what: "왕복 버스와 6시간 리프트권을 한 번에 예약", fits: "키로로의 파우더 스노를 즐기거나 니세코에서 하루를 보내려는 여행자", url: kiroroLiftPassShuttleFromSapporo.url, label: "키로로 리프트권 + 버스" },
  { type: "올인클루시브(대여 포함)", what: "픽업, 리프트권, 스키 또는 스노보드, 부츠, 스키복", fits: "개인 장비가 없는 여행자, 스키 초보자", url: teineAllInclusiveSkiDayTrip.url, label: "테이네 올인클루시브" },
  { type: "그룹 강습 포함", what: "셔틀, 장비, 리프트권, 중국어로 진행되는 강습", fits: "그룹 강습을 원하는 초보자", url: teineChineseLessonDayTour.url, label: "테이네 강습 포함" },
  { type: "개인 강습", what: "하루 동안 진행되는 개인 강습(픽업 포함 여부는 상품별로 다름)", fits: "가족 여행객, 스키를 처음 타는 여행자", url: teinePrivateSkiDayWithTransfer.url, label: "테이네 1일 개인 강습" },
  { type: "야간 스키", what: "픽업, 장비 대여, 리프트권이 포함된 테이네 야간 스키 일정", fits: "낮에 시내를 먼저 둘러보는 여행자", url: teineNightSkiingTour.url, label: "테이네 야간 투어" },
  { type: "스키 + 관광", what: "반나절은 스키를 타고 나머지 반나절은 오타루를 관광", fits: "스키를 타는 사람과 타지 않는 사람이 함께하는 여행객", url: sapporoKokusaiSkiOtaruAquariumDayTour.url, label: "삿포로 국제 스키장 + 오타루" },
];

const seasonRows = [
  { resort: "삿포로 테이네", open: "2026년 11월 22일(개장)", close: "2027년 5월 5일(3월 29일부터 하이랜드 존만)", note: "정규 시즌 12월 19일~3월 7일" },
  { resort: "키로로", open: "2026년 11월 28일", close: "2027년 5월 5일", note: "성수기 12월 12일~4월 11일" },
  { resort: "루스츠", open: "2026년 11월 28일(예정)", close: "2027년 3월 31일", note: "정규 시즌 12월 19일~3월 14일" },
];

const faqItems = [
  {
    q: "삿포로에서 당일치기로 스키를 즐길 수 있나요?",
    a: `네. 삿포로 테이네는 삿포로 시내에서 차로 약 40분, 키로로는 Klook 패키지 일정 기준 약 1시간 15분(삿포로역 7:00, 키로로 8:15), 루스츠는 RUSUTSU EXPRESS 버스로 105분입니다. 테이네는 2026년 11월 22일에 개장했고 키로로와 루스츠는 2026년 11월 28일에 개장합니다(스키장 공식 사이트, 테이네 확인일 ${TEINE_REREAD}, 키로로·루스츠 확인일 ${REREAD}). 삿포로 출발 스키 투어 상품에는 버스와 리프트권이 포함되며, 올인클루시브 상품에는 장비와 스키복 대여도 포함됩니다.`,
  },
  {
    q: "삿포로에서 가장 가까운 스키장은 어디인가요?",
    a: `삿포로 테이네입니다. 스키장 공식 안내에 따르면 삿포로 시내에서 차로 약 40분, JR 삿포로역에서 택시로 약 45분입니다(확인일 ${TEINE_REREAD}). 정규 시즌(2026년 12월 19일~2027년 3월 7일) 성인 1일 리프트권은 현장 구매 시 ¥9,800, 온라인 구매 시 ¥8,800입니다.`,
  },
  {
    q: "2026-27 삿포로 스키 시즌은 언제 시작되나요?",
    a: `삿포로 테이네는 당초 예정보다 하루 늦은 2026년 11월 22일에 개장했고, 키로로와 루스츠는 2026년 11월 28일에 개장합니다(루스츠는 공식 안내에 예정일로 표시됨). 가장 많은 슬로프가 운영되는 정규 시즌은 키로로가 12월 12일부터, 테이네와 루스츠가 12월 19일부터입니다. 스키장 공식 사이트 확인일은 ${REREAD}이며 개장일은 적설량에 따라 달라집니다.`,
  },
  {
    q: "테이네, 키로로, 루스츠 중 당일치기 스키 여행에는 어디가 좋나요?",
    a: "이동 시간을 최소화하면서 야간 스키도 즐기고 싶다면 테이네, 약 1시간 15분 거리의 스키장에서 리프트권과 버스를 한 번에 예약하려면 키로로, 하루 일정을 가장 길게 잡을 수 있다면 루스츠입니다. 다만 루스츠는 리프트권이 더 비싸고(정규 시즌 현장 구매 시 ¥16,700) 편도 105분이 걸립니다.",
  },
  {
    q: "삿포로 출발 스키 투어에는 장비 대여와 강습이 포함되나요?",
    a: "일부 상품에만 장비 대여와 강습이 포함됩니다. 테이네 올인클루시브 투어에는 픽업, 리프트권, 스키 또는 스노보드, 부츠, 스키복이 포함되고, 다른 상품에는 그룹 강습이나 개인 강습이 포함됩니다. 버스만 포함된 상품과 리프트권 + 버스 패키지에는 장비 대여가 포함되지 않으니 상품 페이지에서 포함 사항을 확인하세요.",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "삿포로역 주변 호텔",
    ctaLabel: "Klook에서 삿포로 호텔 보기 →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "이 페이지의 스키 투어와 버스는 모두 이른 아침 삿포로 시내에서 출발합니다. 픽업 장소 가까이에 숙소를 잡으면 7:00 또는 8:00 출발 시간에 맞추기 쉽습니다.",
  },
  {
    label: "신치토세 공항 공용 셔틀(삿포로·호시노 리조트)",
    ctaLabel: "공항 이동 보기 →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "짐과 함께 신치토세 공항에서 시내까지 이동하는 셔틀 좌석을 공항 도착 로비에서 예약하는 대신 출발 전에 미리 예약해 두세요.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "바람이 강하면 리프트가 멈추고 눈이 오면 버스가 늦어집니다. 투어 업체의 메시지와 스키장의 리프트 운행 상황을 현장 게시판 대신 휴대폰으로 확인할 수 있습니다.",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function SapporoSkiDayTripKoPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>{monthLabel(updated.iso, LOCALE)} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            삿포로에 묵으면서 당일치기로 다녀올 수 있는 스키장 세 곳의 이동 시간, 공식 리프트권 가격, 야간 스키, 시즌 운영 일정, 투어 종류를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${monthLabel(updated.iso, LOCALE)} 업데이트`, "공식 리프트권 가격, 확인일 표기", "야간 스키", "투어 비교"].map((t) => (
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
                <p className={styles.verdictStatLabel}>가장 가까운 스키장</p>
                <p className={styles.verdictStatValue}>삿포로 테이네, 약 40분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>테이네 1일 리프트권</p>
                <p className={styles.verdictStatValue}>현장 ¥9,800 / 온라인 ¥8,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>이동 시간이 더 긴 스키장</p>
                <p className={styles.verdictStatValue}>키로로(약 1시간 15분) · 루스츠(105분)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>시즌 개장일</p>
                <p className={styles.verdictStatValue}>테이네 11월 22일 개장 · 키로로, 루스츠 2026년 11월 28일</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>삿포로에서 당일치기로 스키</strong>를 타려면 시내에서 <strong>차로 약 40분</strong> 거리의 <strong>삿포로 테이네</strong>가 좋으며, 2026-27 시즌 운영을 <strong>2026년 11월 22일</strong>에 시작했습니다. <strong>키로로</strong>(스키 패키지의 이동 일정 기준 약 1시간 15분)와 <strong>루스츠</strong>(RUSUTSU EXPRESS 버스로 <strong>105분</strong>)는 <strong>2026년 11월 28일</strong>에 개장합니다. 겨울 정규 시즌의 성인 1일 리프트권 요금은 테이네 현장 구매 시 ¥9,800(온라인 ¥8,800), 키로로 ¥9,200, 루스츠 현장 구매 시 ¥16,700입니다(테이네 확인일 {TEINE_REREAD}, 키로로·루스츠 확인일 {REREAD}). <strong>테이네 올인클루시브 투어</strong>에는 픽업, 리프트권, 장비 대여, 스키복이 포함되어 있어 빈손으로 가도 됩니다. 니세코도 당일치기로 다녀올 수 있지만 이동 시간이 더 길며, 별도 가이드에 정리했습니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                테이네 올인클루시브 당일 투어 →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                키로로 리프트권 + 버스 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>스키장</span>
          <h2 className={styles.sectionTitle}>삿포로에서 가장 가까운 스키장은 어디인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>삿포로 테이네</strong>이며, 삿포로 도심에서 차로 약 40분 거리입니다. 세 곳 중 삿포로 시내에서 출발해 야간 리프트권으로 저녁에 부담 없이 다녀올 수 있는 곳도 테이네뿐입니다. 키로로와 루스츠는 가는 데 시간이 더 걸리고, 루스츠는 세 곳 중 리프트권이 가장 비쌉니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["스키장", "삿포로에서의 이동 시간", "개장일(2026-27)", "1일 리프트권(2026-27)", "야간 스키", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {resortRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.opens}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.lift}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            각 스키장의 리프트권 및 교통 안내 페이지, 확인일 {REREAD}. 테이네의 1일 리프트권은 야간 스키 운영 종료 시각까지 사용할 수 있습니다. 키로로 공식 교통 안내 페이지에는 삿포로에서의 소요 시간이 없어 Klook 패키지 상품 페이지의 일정을 적었습니다. 키로로의 요금표 제목에는 2025-26으로 표시되어 있지만, 표에 기재된 날짜는 2026-27 시즌에 해당합니다. 시즌 초반과 봄 시즌 요금은 더 저렴하며, 아래 시즌별 요금표에서 확인할 수 있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            확인일: 2026-11-22(테이네) · https://sapporo-teine.com/snow/access · https://sapporo-teine.com/snow/lift-time
            · 2026-11-15(키로로, 루스츠) · https://www.kiroro.co.jp/lift_price/ · https://rusutsu.com/en/winter-lift-tickets/ ·
            https://rusutsu.com/en/access-shuttle-bus-sapporo/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>삿포로 출발 스키 당일치기</span>
          <h2 className={styles.sectionTitle}>삿포로에서 당일치기로 스키를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>세 곳 모두 가능합니다.</strong> 테이네가 가장 가깝습니다. 차로 약 40분이 걸리며, 대중교통으로는 JR 열차로 테이네역까지 간 뒤 JR 홋카이도 버스로 16분입니다. 키로로행 Klook 패키지 버스는 삿포로역에서 7:00에 출발해 8:15에 스키장에 도착합니다. 루스츠행 RUSUTSU EXPRESS는 삿포로 시내에서 8:00에 출발해 9:45~10:05에 도착하고, 스키장에서 16:40~17:00에 출발해 18:45에 삿포로에 도착합니다. 2026년 11월 28일부터 2027년 3월 31일까지 운행하며 전날 15:00까지 온라인으로 예약해야 합니다.
          </p>
          <p className={styles.bodyText}>
            삿포로 출발 <strong>니세코</strong> 당일치기 리프트권 + 버스 패키지도 있지만 이동 시간이 더 깁니다. 스키장 숙박과 강습, 니세코의 4개 스키 구역은 <Link href="/ko/guides/attractions/niseko-ski-tours">니세코 스키 투어 가이드</Link>에서 확인하고, 스키 셔틀버스와 홋카이도 주오버스의 겨울 시간표는 <Link href="/ko/guides/transport/sapporo-to-niseko-transfer">삿포로에서 니세코 가는 버스</Link> 가이드를 보세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(nisekoHirafuLiftPassBusTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              삿포로 출발 니세코 리프트권 + 버스 →
            </KlookLink>
          </div>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>삿포로 테이네 스키 투어</span>
          <h2 className={styles.sectionTitle}>삿포로 출발 스키 투어에는 장비 대여와 강습이 포함되나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>장비 대여와 강습의 포함 여부는 상품마다 다릅니다.</strong> 테이네 올인클루시브 투어에는 픽업, 리프트권, 스키 또는 스노보드, 부츠, 스키복이 포함되고, 강습 포함 투어에는 강사의 강습도 포함됩니다. 버스만 포함된 상품과 리프트권 + 버스 패키지는 장비를 직접 대여해야 합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["종류", "상품 포함 사항", "추천 대상", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.type}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fits}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={klookFor(row.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            각 Klook 상품 페이지 기준, 확인일 {OWN}. Klook 가격은 날짜에 따라 달라지므로 가격은 적지 않았습니다. 픽업 장소, 강습 언어, 연령 제한, 강풍으로 리프트 운행이 중단될 경우의 대응 방식은 상품마다 다릅니다. 픽업 서비스가 포함되지 않은 개인 강습 상품(테이네, 모이와산, 반케이)은 장비를 직접 대여하고 강습 전에 상해보험에 가입해야 한다고 안내합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teinePrivateSkiLessons.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              테이네 개인 강습 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoSkiSnowboardListUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 삿포로 스키 투어 전체 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>선택</span>
          <h2 className={styles.sectionTitle}>테이네, 키로로, 루스츠 중 어디가 좋을까요?</h2>
          <p className={styles.bodyText}>
            하루 일정에 여유가 많지 않거나 스키를 처음 타거나, 오후에 시내를 둘러본 뒤 조명이 켜진 슬로프에서 야간 스키를 즐기고 싶다면 <strong>테이네</strong>입니다. 약 1시간 15분 거리의 스키장에서 버스와 6시간 리프트권을 묶은 패키지를 원한다면 <strong>키로로</strong>입니다. 하루 일정을 길게 잡을 수 있다면 <strong>루스츠</strong>가 좋지만 현장 구매 시 리프트권 요금이 가장 비싸고(정규 시즌 성인 ¥16,700, 온라인 ¥13,200) 버스로 편도 105분이 걸립니다. 가족 여행이라면 참고할 테이네의 어린이(4~12세) 리프트권 요금은 정규 시즌 현장 구매 시 ¥6,500이며 3세 이하는 무료입니다.
          </p>
          <p className={styles.bodyText}>
            스키를 타는 사람과 타지 않는 사람이 함께라면, 삿포로 국제 스키장과 오타루 일정으로 하루 동안 스키와 운하 도시 관광을 함께 즐길 수 있습니다. 오타루의 아사리가와 스키장은 오타루 방면에서 가장 짧은 일정으로 스키를 즐길 수 있는 곳입니다. 오타루 관광은 <Link href="/ko/guides/attractions/otaru-day-trip-from-sapporo">삿포로 출발 오타루 당일치기 가이드</Link>에 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              삿포로 국제 스키장 + 오타루 →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              오타루 아사리가와 스키 당일치기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>야간 스키</span>
          <h2 className={styles.sectionTitle}>테이네 야간 스키는 이용할 만한가요?</h2>
          <p className={styles.bodyText}>
            <strong>낮에 삿포로 관광을 먼저 즐길 계획이라면 추천합니다.</strong> 테이네 야간 스키는 2026년 12월 5일~2027년 3월 28일 동안 올림피아 존에서 <strong>16:00~20:00</strong>(리프트 마지막 탑승 19:40)에 운영됩니다. 성인 야간 리프트권은 현장 구매 시 ¥3,900, 온라인 구매 시 ¥2,900이며 어린이는 ¥2,800 / ¥1,800입니다. 하단에 위치한 올림피아 존에서만 사용할 수 있으며, 산 상부에 위치한 하이랜드 존은 야간 운영을 하지 않습니다. 루스츠도 12월 중순부터 16:00~20:00 야간 스키를 운영하지만 편도 105분이라 저녁 일정이 길어집니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineNightSkiingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              테이네 야간 스키 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>시즌</span>
          <h2 className={styles.sectionTitle}>삿포로의 스키 시즌은 언제 시작되나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>11월 하순입니다.</strong> 테이네는 2026년 11월 22일, 키로로와 루스츠는 11월 28일에 개장합니다. 시즌 초반에는 요금이 저렴하지만 운영하는 슬로프가 적고, 정규 시즌은 12월 중순에 시작합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["스키장", "개장", "폐장", "성수기 요금 적용 기간"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.close}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            sapporo-teine.com, kiroro.co.jp, rusutsu.com, 확인일 {REREAD}. 개장일은 적설량에 따라 달라집니다. 시즌 초반 성인 1일 리프트권: 테이네 ¥9,400 / 온라인 ¥8,400(12월 18일까지), 키로로 ¥5,800(12월 11일까지), 루스츠 매표소 ¥7,900(12월 11일까지).
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            확인일: 2026-11-22(테이네) · https://sapporo-teine.com/snow/ · 2026-11-15(키로로, 루스츠) · https://www.kiroro.co.jp/operating_hours/ ·
            https://rusutsu.com/en/winter-lift-tickets/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>언제 예약해야 하며, 강풍이 불면 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            늦어도 전날까지 예약하세요. RUSUTSU EXPRESS는 전날 15:00에 예약을 마감하고, 테이네 리프트권은 온라인으로 구매하면 현장 구매보다 ¥1,000 저렴합니다. 여행 일정이 2월 삿포로 눈축제 기간과 겹친다면 삿포로 숙소를 먼저 예약하세요. 축제 기간은 <Link href="/ko/guides/attractions/sapporo-snow-festival-tours">삿포로 눈축제 가이드</Link>에서 확인할 수 있으며, <Link href="/ko/guides/attractions/sapporo-snow-festival-itinerary">삿포로 눈축제 3일 여행 코스</Link>는 3일째를 스키 타는 날로 비워 둡니다. 바람이 강한 날에는 산 상부의 리프트가 운행하지 않을 수 있고, 테이네는 날씨에 따라 운영 시간이 바뀐다고 안내합니다. 투어의 환불이나 일정 변경 조건은 상품마다 다르므로 이용 날짜를 선택하기 전에 취소 규정을 확인하세요.
          </p>
          <p className={styles.bodyText}>
            <strong>보험:</strong> 일부 강습 상품은 상해보험 가입이 필요하며, 일반 여행자보험은 스키 중 발생한 사고를 보장하지 않을 수 있습니다. <Link href="/ko/guides/money/japan-ski-travel-insurance">일본 스키 여행자보험</Link> 가이드에서 홋카이도 가족 스키 여행에 필요한 보험 조건과 확인 사항을 정리했습니다.
          </p>
        </section>

        <KlookTripPrep
          label="투어와 함께 예약하면 좋은 상품"
          heading="당일치기 스키 투어와 함께 예약하면 좋은 상품"
          intro="픽업 장소 근처 숙소와 공항 이동, 모바일 데이터입니다. Klook 가격은 날짜에 따라 달라지므로 상품 페이지에서 여행 날짜를 선택해 확인하세요."
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>복장</span>
          <h2 className={styles.sectionTitle}>스키 장비가 없다면 어떻게 준비해야 하나요?</h2>
          <p className={styles.bodyText}>
            스키복이 포함된 투어를 예약하세요. 테이네 올인클루시브 당일 투어에는 스키 또는 스노보드, 부츠, 스키복이 포함되어 있습니다. 장갑과 모자, 스키복 안에 입을 따뜻한 옷을 챙기고, 고글이 있다면 함께 가져오세요. 리프트권 + 버스 패키지에는 장비 대여가 포함되지 않으므로 스키장 내 장비 대여점에서 빌리거나 올인클루시브 투어를 고르세요.
          </p>
        </section>

        <BookingEsimCard lead="픽업 안내와 리프트 운행 상황, 버스 시간을 모두 휴대폰으로 확인할 수 있습니다. 일본에 도착하기 전에 모바일 데이터를 준비하세요." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026-27 리프트권 가격: <Link href="/guides/attractions/sapporo-teine-lift-ticket" hrefLang="en" style={redLink}>삿포로 테이네(영어)</Link> 온라인 ¥8,800, <Link href="/guides/attractions/sapporo-kokusai-lift-ticket" hrefLang="en" style={redLink}>삿포로 국제 스키장 리프트권(영어)</Link> 온라인 ¥6,700, <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>키로로 리프트권(영어)</Link> ¥9,200, <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={redLink}>루스츠(영어)</Link> 온라인 ¥13,200이며, 모두 정규 시즌 성인 1일 기준입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 삿포로 스키 당일치기 투어"
          intro="테이네 주간·야간 스키 투어, 1일 개인 강습, 키로로 리프트권 + 버스 패키지입니다. 포함 사항과 픽업 장소는 각 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "삿포로 테이네 올인클루시브 스키·스노보드 당일 투어",
              desc: "별도 장비 준비 없이 삿포로에서 당일치기로 다녀오는 테이네 일정으로, 픽업, 리프트권, 스키 또는 스노보드, 부츠, 스키복을 한 번에 예약하며 초보자를 대상으로 판매되는 상품입니다",
            }),
            withKlookLocale(teineNightSkiingTour, LOCALE, {
              title: "삿포로 출발 테이네 야간 스키 투어",
              desc: "픽업, 장비 대여, 리프트권이 포함된 테이네 야간 스키 일정으로, 낮에 삿포로 시내를 먼저 관광하려는 여행자에게 적합합니다",
            }),
            withKlookLocale(teinePrivateSkiDayWithTransfer, LOCALE, {
              title: "삿포로 테이네 1일 개인 스키 강습(픽업 포함)",
              desc: "삿포로 픽업이 포함된 테이네 1일 개인 스키 강습으로, 스키를 처음 타는 여행자나 가족 여행객에게 적합합니다",
            }),
            withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
              title: "삿포로 출발 키로로 6시간 리프트권 + 왕복 셔틀",
              desc: "삿포로에서 출발해 키로로의 파우더 스노를 즐기는 당일치기 일정으로, 왕복 스키 셔틀버스와 6시간 리프트권을 한 번에 예약합니다",
            }),
          ]}
        />

        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", justifyContent: "center" }}>
          <KlookLink href={klookFor(sapporoTeineDestinationUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Klook 삿포로 테이네 상품 전체 →
          </KlookLink>
        </div>

        <Related
          items={[
            { href: "/ko/guides/attractions/niseko-ski-tours", title: "니세코 스키 투어(2027): 교통편, 강습, 4개 스키 구역" },
            { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "2027 삿포로 눈축제" },
            { href: "/ko/guides/attractions/otaru-day-trip-from-sapporo", title: "삿포로 출발 오타루 당일치기" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 일정 (영어)" },
            { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 여행 일정" },
            { href: "/ko/guides/money/japan-ski-travel-insurance", title: "일본 스키 여행자보험" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "일본 스키 여행 일정 (영어)" },
            { href: "/guides/attractions", title: "일본의 다른 관광 명소 → (영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>삿포로에서 스키장까지 40분</h2>
            <p className={styles.ctaBannerDesc}>
              올인클루시브 테이네 투어, 또는 리프트권과 버스를 묶은 키로로 패키지.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                테이네 올인클루시브 당일 투어 →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                키로로 리프트권 + 버스 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
