import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  sapporoJozankeiBuddhaDayTour,
  teineAllInclusiveSkiDayTrip,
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

// Mirrors the English guide (pages/guides/attractions/sapporo-snow-festival-itinerary.tsx) as of
// 18 December 2026, section for section (task jtk-20261218-TR02). Every figure, date and source comes
// from that page; none was added for this edition. Proper nouns follow the Korean
// sapporo-snow-festival-tours page (오도리 행사장, 스스키노 행사장, 쓰도무 행사장, 오타루 눈빛거리 축제).
// The title leads with 삿포로 눈축제 여행 코스 so it does not compete with the tours page (기간·일정).

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/sapporo-snow-festival-itinerary";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "삿포로 눈축제 여행 코스" }];

const CHECKED = dateLabel("2026-12-05", LOCALE);
const AIRPORT_FARE = "¥1,230";
const OTARU_FARE = "¥800";
const SUBWAY_FARE = "¥210";

type DayRow = { time: string; place: string; move: string; book: string; klook?: { label: string; url: string } };

const day1: DayRow[] = [
  {
    time: "오전",
    place: "신치토세 공항 → 삿포로역, 호텔에 짐 맡기기",
    move: `JR 쾌속 에어포트로 33분(특별쾌속) 또는 37분, ${AIRPORT_FARE}. 낮 시간대에는 시간당 6편 운행`,
    book: "열차는 예약할 필요가 없습니다. 출국 전에 예약할 것은 호텔 앞까지 가는 공항 이동 차량입니다",
    klook: { label: "신치토세 공항 이동", url: klookFor(newChitoseAirportTransfers.url, LOCALE) },
  },
  {
    time: "13:00–16:00",
    place: "낮의 오도리 행사장, 니시 1초메 → 니시 11초메(대형 눈 조각은 니시 4·5·7·8·10초메, 국제 눈 조각 경연대회는 니시 11초메)",
    move: `지하철로 오도리역까지 ${SUBWAY_FARE}. 삿포로역에서 걸어가도 되며 대부분 지하로 이동할 수 있습니다`,
    book: "없음, 무료",
    klook: { label: "일본 eSIM", url: klookFor(klookEsim.url, LOCALE) },
  },
  {
    time: "16:30–17:30",
    place: "오도리 행사장 니시 1초메 끝에 있는 삿포로 TV 타워 전망대",
    move: "행사장 안에서 도보",
    book: "필요 없음. 3층 현장 매표소에서 성인 ¥1,200, 22:00까지 운영(입장 마감 21:50)",
  },
  {
    time: "17:30–20:00",
    place: "조명이 켜진 오도리 행사장(22:00까지)과 저녁 식사",
    move: "도보",
    book: "없음",
  },
  {
    time: "20:00–22:00",
    place: "스스키노 행사장: 에키마에도리 미나미 4~6조의 얼음 조각",
    move: `난보쿠선으로 한 정거장(${SUBWAY_FARE}) 또는 몇 블록 도보`,
    book: "없음. 조명은 23:00까지(2월 11일은 22:00까지)",
  },
];

const day2: DayRow[] = [
  {
    time: "오전",
    place: "삿포로 → 오타루(눈빛거리 축제를 보려면 2일째가 2월 6~11일 중 하루여야 합니다)",
    move: `JR 쾌속 에어포트로 약 35분, 편도 ${OTARU_FARE}`,
    book: "열차는 예약할 필요가 없습니다. 가이드 투어로 다녀와도 됩니다",
    klook: { label: "오타루·스노 파크 당일 투어", url: klookFor(otaruSnowParkDayTour.url, LOCALE) },
  },
  {
    time: "11:00–16:00",
    place: "오타루 운하, 사카이마치 거리, 점심",
    move: "오타루역에서 도보",
    book: "없음",
  },
  {
    time: "해 질 무렵",
    place: "오타루 눈빛거리 축제: 오타루 운하와 옛 데미야선(오타루 예술촌, 오타루 포트 스퀘어도 행사장)",
    move: "도보. 운하와 옛 데미야선은 역에서 걸어갈 수 있습니다",
    book: "없음. 2027년 조명 시간은 아직 발표되지 않았습니다",
  },
  {
    time: "저녁",
    place: "삿포로로 돌아오기",
    move: `JR로 약 35분, ${OTARU_FARE}`,
    book: "없음",
  },
];

const day3: DayRow[] = [
  {
    time: "10:00–13:00",
    place: "A안: 쓰도무 행사장, 눈 미끄럼틀과 눈놀이 체험(10:00~16:00 운영)",
    move: "도호선으로 사카에마치까지 간 뒤 셔틀버스 또는 도보 약 15분",
    book: "입장은 예약할 필요가 없고 일부 체험은 유료입니다",
  },
  {
    time: "14:00–16:45",
    place: "A안: 히쓰지가오카 전망대(羊ヶ丘展望台), 클라크 박사 동상과 눈축제 자료관",
    move: "도호선으로 후쿠즈미까지 간 뒤 버스로 약 10분",
    book: "필요 없음. 현장에서 성인 ¥1,000, 입장 마감 16:45",
  },
  {
    time: "하루 종일",
    place: "B안: 삿포로 테이네에서 스키 하루",
    move: "삿포로 시내에서 투어 버스",
    book: "예약 필요. 장비와 리프트권이 포함된 투어를 예약하세요",
    klook: { label: "테이네 올인클루시브 스키 당일 투어", url: klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE) },
  },
  {
    time: "저녁",
    place: "조명이 켜진 오도리를 한 번 더 보거나 출국",
    move: `JR로 신치토세 공항까지 ${AIRPORT_FARE}`,
    book: "후라노나 노보리베쓰까지 여행을 이어 간다면 에어리어 패스 가격을 확인하세요",
    klook: { label: "삿포로–후라노 에어리어 패스", url: klookFor(sapporoFuranoAreaPass.url, LOCALE) },
  },
];

const siteRows = [
  {
    site: "행사장 3곳 전체",
    dates: "2027년 2월 4일(목)~11일(목·공휴일)",
    hours: "오도리·스스키노는 언제든, 쓰도무는 10:00~16:00",
    where: "삿포로 중심부, 쓰도무는 히가시구",
    entry: "무료",
  },
  {
    site: "오도리 행사장",
    dates: "2027년 2월 4~11일",
    hours: "언제든 관람 가능, 조명 22:00까지",
    where: "오도리 공원 니시 1초메~니시 11초메, 오도리역",
    entry: "무료(니시 3초메 스케이트장은 유료)",
  },
  {
    site: "스스키노 행사장",
    dates: "2027년 2월 4~11일",
    hours: "언제든 관람 가능, 조명 23:00까지(마지막 날 22:00)",
    where: "에키마에도리 미나미 4조~미나미 6조, 스스키노역",
    entry: "무료",
  },
  {
    site: "쓰도무 행사장",
    dates: "2027년 2월 4~11일",
    hours: "10:00~16:00. 혼잡하면 체험 접수가 일찍 마감될 수 있음",
    where: "삿포로 커뮤니티 돔 쓰도무, 사카에마치역에서 셔틀 또는 도보 15분",
    entry: "무료, 일부 체험 유료",
  },
];

const bookRows = [
  {
    when: "지금(12월)",
    what: "축제 기간에 묵을 호텔",
    why: "한 도시에서 날짜가 정해진 8일간 열리므로 오도리, 스스키노, 삿포로역 주변 숙소는 다른 방법으로 대체할 수 없으므로 꼭 예약해야 합니다. 요금은 날짜별로 정해지니 축제 기간의 숙박 요금을 그다음 주와 비교하면 축제 기간에 얼마나 더 드는지 알 수 있습니다.",
  },
  {
    when: "12월 31일 무렵까지",
    what: "당일 투어(오타루, 스키)",
    why: "2월 홋카이도 출발 투어는 눈 때문에 취소될 수 있습니다. 일찍 예약해 두고, 취소 조건을 확인해 아직 바꿀 수 있을 때 활용하세요.",
  },
  {
    when: "출국 전",
    what: "eSIM, 짐이 많거나 늦게 도착한다면 공항 이동 차량",
    why: `열차는 ${AIRPORT_FARE}이고 예약이 필요 없습니다. 도로 이동 차량과 모바일 데이터는 미리 준비해야 합니다.`,
  },
  {
    when: "당일",
    what: "TV 타워, 히쓰지가오카, JR 승차권",
    why: "모두 현장 매표소나 역에서 살 수 있습니다. ¥1,200, ¥1,000, 그리고 운임입니다.",
  },
];

const gearRows = [
  {
    item: "미끄럼 방지 부츠 또는 신발에 끼우는 아이젠",
    why: "축제 기간 내내 발밑은 다져진 눈과 얼음입니다",
    where: "아이젠은 오도리 행사장의 축제 공식 숍, 편의점, 역 매점에서 약 ¥1,000. 공식 숍에서는 지팡이를 무료로 빌려줍니다",
  },
  {
    item: "모자, 장갑, 넥워머",
    why: "2월 일 최저기온 평균은 −6.2°C이고, 조각은 해가 진 뒤에 조명이 켜집니다",
    where: "집에서 챙겨 가세요. 삿포로 편의점에서도 기본 용품을 팝니다",
  },
  {
    item: "벗을 수 있는 겹옷",
    why: "바깥의 일 최고기온 평균은 0.4°C이지만 지하철, 지하 통로, 상점은 난방이 됩니다",
    where: "집에서 챙겨 가세요",
  },
  {
    item: "방수 겉옷",
    why: "2월의 평년 강설량은 116 cm입니다",
    where: "집에서 챙겨 가세요",
  },
  {
    item: "휴대폰 데이터",
    why: "이동 중에 지도, 열차 시간, 축제 공지를 확인합니다",
    where: "출국 전에 eSIM 준비",
  },
];

const faqItems = [
  {
    q: "2027 삿포로 눈축제는 언제인가요?",
    a: `2027년 2월 4일(목)부터 11일(목·공휴일)까지 8일간이며, 제77회 축제에 대한 실행위원회 공지와 삿포로 관광협회 행사 페이지에 따르면 오도리·스스키노·쓰도무 행사장 3곳 모두 같은 기간입니다. 입장은 무료입니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "삿포로 눈축제는 며칠이 필요한가요? 삿포로 3박 4일이면 충분한가요?",
    a: "3일이면 충분합니다. 첫날은 낮의 오도리와 TV 타워, 밤에는 조명이 켜진 스스키노, 둘째 날은 오타루와 눈빛거리 축제(2027년 2월 6~13일), 셋째 날은 쓰도무 행사장과 히쓰지가오카 또는 스키입니다. 오도리는 22:00까지, 스스키노는 23:00까지 조명이 켜져 있어 시내 행사장은 오후와 저녁에 다 볼 수 있습니다. 삿포로 3박 4일처럼 4~5일이 있다면 아사히야마 동물원이나 니세코를 더하세요.",
  },
  {
    q: "눈축제 기간에는 어디에 묵어야 하나요?",
    a: "오도리, 스스키노, 삿포로역 주변입니다. 오도리에는 메인 행사장이 있으며, 스스키노는 23:00까지 조명이 켜진 얼음 조각이 숙소 바로 앞에 있으며, 삿포로역은 공항 열차가 도착하는 곳으로 오도리까지 지하철 한 정거장이고 대부분 지하로 걸어갈 수 있습니다. 날짜가 정해지면 바로 예약하세요. 축제 기간 객실은 다른 방법으로 대체할 수 없는 유일한 예약입니다.",
  },
  {
    q: "오타루 눈빛거리 축제와 묶을 만한가요?",
    a: "두 행사가 겹치는 2027년 2월 6~11일 중 하루가 일정에 들어 있다면 묶을 만합니다. 오타루는 삿포로에서 JR 쾌속 에어포트로 약 35분, 편도 ¥800이며, 눈빛거리 축제는 오타루 운하와 옛 데미야선을 밝힙니다. 2027년 조명 시간은 아직 발표되지 않았습니다.",
  },
  {
    q: "신치토세 공항에서 눈축제 행사장까지 어떻게 가나요?",
    a: "JR 쾌속 에어포트로 삿포로역까지 갑니다. 가장 빠른 특별쾌속은 33분, 쾌속은 37분이고 ¥1,230이며 낮 시간대에는 시간당 6편이 있습니다. 삿포로역에서 오도리는 지하철로 한 정거장(¥210), 스스키노는 두 정거장입니다.",
  },
];

const TITLE = "삿포로 눈축제 여행 코스 2027: 3일 일정과 오타루";
const DESC =
  "2027년 2월 4~11일 삿포로 눈축제 여행 코스: 오도리·TV 타워·스스키노 얼음 조각, 오타루 눈빛거리 축제, 쓰도무 또는 스키까지 3일 일정. 입장 무료.";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

function DayTable({ rows }: { rows: DayRow[] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {["시간", "장소", "이동 방법", "사전 예약 필요 여부", "Klook"].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.time + row.place}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.move}</td>
                <td style={{ fontSize: "0.86rem" }}>{row.book}</td>
                <td style={{ fontSize: "0.86rem" }}>
                  {row.klook ? (
                    <KlookLink href={row.klook.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                      {row.klook.label} →
                    </KlookLink>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const sourceNote = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function SapporoSnowFestivalItineraryPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>업데이트 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            삿포로 눈축제 여행 코스 2027: <br />삿포로·오타루 3일 일정
          </h1>
          <p className={styles.heroSubtitle}>
            축제 기간 안의 3일입니다. 낮과 밤의 시내 행사장, 두 행사가 겹치는 저녁의 오타루 눈빛거리 축제, 그리고 마지막 날은 쓰도무 또는 스키장에서 보냅니다.
          </p>
          <div className={styles.heroBadges}>
            {["실행위원회가 발표한 2027년 일정", "시간·요금·운영 시간에 확인일 표기", "무엇을 언제 예약할지"].map((t) => (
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
            <strong>2027 삿포로 눈축제</strong>는 <strong>2027년 2월 4일부터 11일까지</strong>(8일간) 행사장 3곳에서 열립니다. <strong>오도리</strong>(조명 22:00까지), <strong>스스키노</strong>(조명 23:00까지), <strong>쓰도무</strong>(10:00~16:00)이며 <strong>세 곳 모두 입장 무료</strong>입니다. 이 <strong>삿포로 눈축제 여행 코스</strong>는 3일 일정입니다. <strong>1일째</strong>는 오도리, TV 타워(¥1,200), 밤의 스스키노 얼음 조각, <strong>2일째</strong>는 JR로 35분, 운임 {OTARU_FARE}이면 갈 수 있는 오타루 운하와 오타루 눈빛거리 축제(2027년 2월 6~13일), <strong>3일째</strong>는 쓰도무 행사장과 히쓰지가오카(¥1,000) 또는 삿포로 근교 스키장입니다.
          </p>
          <p className={styles.bodyText}>
            호텔은 지금, 당일 투어는 12월 31일 무렵까지 예약하세요. 축제 자체는 입장권이 필요 없습니다. 2일째는 두 축제가 겹치는 6일간인 2월 6~11일 중 하루로 잡으세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2월 4~11일 삿포로 호텔 →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              오타루 당일 투어 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              일본 eSIM →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>1일째</span>
          <h2 className={styles.sectionTitle}>1일째에는 무엇을 하나요? 오도리, TV 타워, 밤의 스스키노</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도착하면 운임 {AIRPORT_FARE}의 열차로 삿포로 시내에 들어가 오후와 저녁을 시내 행사장 두 곳에서 보냅니다. 오도리의 11개 구역을 낮에 보고, 조명이 켜질 무렵 니시 1초메의 TV 타워에 올라간 뒤, 오도리보다 1시간 늦게까지 조명이 켜지는 스스키노로 걸어가세요.
          </p>
          <DayTable rows={day1} />
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com(2027 개최 개요)</a>,{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">JR 홋카이도(쾌속 에어포트)</a>,{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">삿포로 TV 타워</a>.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>2일째</span>
          <h2 className={styles.sectionTitle}>2일째에는 무엇을 하나요? 오타루 운하와 눈빛거리 축제</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            오타루는 JR 쾌속 에어포트로 서쪽으로 35분, 편도 {OTARU_FARE}입니다. 늦은 오전에 출발해 운하와 사카이마치 거리를 걷고, 눈빛거리 축제의 조명이 운하와 옛 데미야선을 밝히는 해 질 무렵까지 머무르세요. 걷는 코스 전체는{" "}
            <Link href="/ko/guides/attractions/otaru-day-trip-from-sapporo">삿포로 오타루 당일치기</Link> 가이드에 정리했습니다.
          </p>
          <DayTable rows={day2} />
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp(2027 오타루 눈빛거리 축제)</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR 홋카이도 운임</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener noreferrer">JR 홋카이도 겨울 추천 코스</a>.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>3일째</span>
          <h2 className={styles.sectionTitle}>3일째에는 무엇을 하나요? 쓰도무와 히쓰지가오카, 또는 스키</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            A안은 지하철 도호선을 이용해 이동하는 일정입니다. 북쪽 끝에서 눈 미끄럼틀이 있는 가족용 행사장 쓰도무를 보고, 남쪽 끝에서 히쓰지가오카 전망대와 눈축제 자료관을 봅니다. 히쓰지가오카는 2027년 4월 1일부터 리뉴얼 공사로 휴업합니다. B안은 스키장에서 하루를 보내는 일정이며,{" "}
            <Link href="/ko/guides/attractions/sapporo-ski-day-trip">삿포로 스키장 당일치기</Link> 가이드에서 테이네, 키로로, 루스츠를 비교했습니다.
          </p>
          <DayTable rows={day3} />
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ(쓰도무)</a>,{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/railpass/" target="_blank" rel="noopener noreferrer">JR 홋카이도 레일패스</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>철도 패스가 필요한가요?</strong> 이 3일 일정에는 필요 없습니다. JR 구간인 공항 왕복과 오타루 왕복의 운임은 합계 ¥4,060이고, 4일권 삿포로–후라노 에어리어 패스는 사전 구매 ¥11,000입니다. 아사히카와, 비에이, 후라노를 일정에 넣으면 패스를 이용하는 편이 더 저렴합니다.{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">홋카이도 겨울 5일 일정(영어)</Link>이 그런 예입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              삿포로 출발 테이네 스키 당일 투어 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoFuranoAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              삿포로–후라노 에어리어 패스 →
            </KlookLink>
            <KlookLink href={klookFor(jrHokkaidoRailPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR 홋카이도 레일패스 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>날짜와 행사장</span>
          <h2 className={styles.sectionTitle}>2027 삿포로 눈축제는 언제 열리나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            제77회 축제에 대한 실행위원회 공지에 따르면 <strong>2027년 2월 4일부터 11일까지</strong> 8일간, 행사장 3곳 모두 같은 기간이며 삿포로 관광협회도 같은 날짜를 안내합니다. 모든 행사장의 입장은 무료이며, 오도리 스케이트장과 쓰도무의 일부 체험만 유료입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["행사장", "2027년 기간", "시간·조명", "위치", "입장료"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {siteRows.map((row) => (
                    <tr key={row.site}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.site}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dates}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.entry}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com(2027 개최 개요)</a>,{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ</a>,{" "}
            <a href="https://www.sapporo.travel/en/event/event-list/sapporo-snow-festival/" target="_blank" rel="noopener noreferrer">sapporo.travel</a>.
            축제 자체와 축제 전후의 투어는{" "}
            <Link href="/ko/guides/attractions/sapporo-snow-festival-tours">2027 삿포로 눈축제 기간·일정</Link> 가이드에 정리했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>여행 기간</span>
          <h2 className={styles.sectionTitle}>삿포로 눈축제는 며칠이 필요한가요?</h2>
          <p className={styles.bodyText}>
            3일입니다. 시내 행사장 두 곳은 오후와 저녁 한 번, 오타루가 이틀째, 사흘째는 10:00~16:00에만 운영하는 쓰도무 또는 스키입니다. 2일이라면 3일째를 빼고, 삿포로 3박 4일처럼 4~5일이라면 아사히야마 동물원이나 니세코를 더하세요.{" "}
            <Link href="/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo">아사히야마 동물원 당일치기</Link>와{" "}
            <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">홋카이도 겨울 여행 일정(영어)</Link>을 참고하세요. 축제 기간이 아닌 겨울에 간다면{" "}
            <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">삿포로 3일 일정(영어)</Link>이 축제 행사장 대신 니조 시장과 아사히야마 동물원을 넣습니다. 일본 전체 여행에 축제를 넣으려면, 도쿄를 먼저 보고 7일 안에 삿포로와 오타루까지 가거나 대신 가나자와와 교토를 넣는 방법을{" "}
            <Link href="/ko/guides/attractions/japan-winter-itinerary">일본 겨울 여행 일정</Link>에 정리했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>숙소</span>
          <h2 className={styles.sectionTitle}>눈축제 기간에는 어디에 묵어야 하나요?</h2>
          <p className={styles.bodyText}>
            오도리, 스스키노, 삿포로역 주변이며 날짜가 정해지는 대로 예약하세요. 오도리에는 메인 행사장이 있으며, 스스키노는 23:00까지 조명이 켜진 얼음 조각이 숙소 바로 앞에 있으며, 삿포로역은 공항 열차가 정차하는 역으로 오도리까지 지하철 한 정거장이고 대부분 지하로 걸어갈 수 있습니다. 지역별 비교는{" "}
            <Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">삿포로 숙소 위치 가이드(영어)</Link>에 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["언제", "예약할 것", "이유"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookRows.map((row) => (
                    <tr key={row.when}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener noreferrer">snowfes.com(2027 일정)</a>,{" "}
            <a href="https://www.tv-tower.co.jp/pricetime.html" target="_blank" rel="noopener noreferrer">삿포로 TV 타워</a>,{" "}
            <a href="https://www.hitsujigaoka.jp/" target="_blank" rel="noopener noreferrer">hitsujigaoka.jp</a>. 호텔 요금은 날짜에 따라 달라서 이 페이지에는 싣지 않습니다.
          </p>
        </section>

        <KlookStayAreas
          heading={"축제 기간 지역별 호텔"}
          intro={"객실 요금과 남은 객실은 날짜별로 다르므로 지역마다 클룩 호텔 검색으로 연결했습니다."}
          areas={sapporoSnowFestivalStayAreas.map((item, i) =>
            withKlookLocale(
              item,
              LOCALE,
              ([
                { area: "삿포로역", why: "오도리까지 지하철 한 정거장 또는 지붕이 있는 통로로 걸어갈 수 있고, 신치토세에서 오는 쾌속 에어포트가 내리는 곳입니다. 2월의 8일 동안은 행사장 사이에 실내로 돌아올 수 있다는 점이 전망보다 중요합니다." },
                { area: "스스키노", why: "숙소 앞 거리가 얼음 조각 행사장입니다. 스스키노 행사장은 에키마에도리 미나미 4조~6조에 있고 23:00까지 조명이 켜져 있어, 늦은 시간에도 막차를 타지 않고 걸어서 돌아올 수 있습니다." },
                { area: "오타루역", why: "삿포로의 숙소가 만실일 때의 대안이자 그 자체로 여행지입니다. 오타루는 JR 하코다테 본선 쾌속 에어포트로 33~41분이고, 같은 2월에 눈빛거리 축제가 열립니다." },
              ] as Partial<typeof item>[])[i],
            ),
          )}
          mapPlace="odori"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>오타루</span>
          <h2 className={styles.sectionTitle}>오타루 눈빛거리 축제와 묶을 만한가요?</h2>
          <p className={styles.bodyText}>
            두 행사가 겹치는 <strong>2027년 2월 6~11일</strong> 중 하루가 일정에 들어 있다면 묶을 만합니다. 오타루 관광협회 공지에 따르면 오타루 눈빛거리 축제는 2027년 2월 6~13일에 열려 오타루 운하와 옛 데미야선을 밝히고, 오타루 포트 스퀘어에는 대형 미끄럼틀과 수프 푸드 페어가 마련됩니다. 삿포로에서 JR로 35분, {OTARU_FARE}입니다. 2027년 조명 시간은 아직 발표되지 않았습니다.
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://otaru.gr.jp/event/yukiakari2027" target="_blank" rel="noopener noreferrer">otaru.gr.jp</a>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도착</span>
          <h2 className={styles.sectionTitle}>신치토세 공항에서 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            JR 쾌속 에어포트로 삿포로역까지 갑니다. 가장 빠른 특별쾌속은 <strong>33분</strong>, 쾌속은 37분이고 <strong>{AIRPORT_FARE}</strong>이며, 9:00~16:00에는 시간당 6편이 있습니다. 4호차 지정석은 합계 ¥2,230입니다. 삿포로역에서 오도리는 지하철로 한 정거장({SUBWAY_FARE})입니다. 스키 가방이 있거나 늦게 도착한다면 호텔 앞까지 가는 예약 차량을 이용할 수 있습니다. 공항버스와 택시까지 비교하려면{" "}
            <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo">신치토세 공항에서 삿포로 가는 법</Link>을 보세요.
          </p>
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://www.jrhokkaido.co.jp/airport/" target="_blank" rel="noopener noreferrer">jrhokkaido.co.jp/airport</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/" target="_blank" rel="noopener noreferrer">JR 홋카이도 운임</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(newChitoseAirportTransfers.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              신치토세 공항 이동 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              일본 eSIM →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>옷차림</span>
          <h2 className={styles.sectionTitle}>눈축제에는 무엇을 입어야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            미끄럼 방지가 먼저이고 보온이 그다음입니다. 일본 기상청 1991~2020년 평년값에 따르면 삿포로 2월의 일 최고기온 평균은 0.4°C, 일 최저기온 평균은 −6.2°C이며, 거리는 다져진 눈과 얼음으로 덮여 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["준비물", "이유", "구하는 곳"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {gearRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={sourceNote}>
            확인일: {CHECKED}. 공식 출처:{" "}
            <a href="https://www.snowfes.com/faq/" target="_blank" rel="noopener noreferrer">snowfes.com FAQ(아이젠, 지팡이 대여)</a>,{" "}
            <a href="https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=14&block_no=47412" target="_blank" rel="noopener noreferrer">기상청 삿포로 평년값</a>.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading={"축제 기간 당일 투어"}
          intro={"2일째나 3일째에 맞는 삿포로 출발 가이드 투어입니다. 가격은 날짜에 따라 달라지니 상품 페이지에서 여행 날짜를 선택해 확인하세요."}
          tours={[
            withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "오타루, 시로이 코이비토 파크, 스노 파크 당일 투어", desc: "오타루 운하와 증기 시계, 시로이 코이비토 파크, 눈놀이를 묶은 홋카이도 당일 여행" }),
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, { title: "삿포로 테이네 올인클루시브 스키·스노보드 당일 투어", desc: "삿포로에서 장비 없이 다녀오는 테이네 하루 일정으로, 픽업, 리프트권, 스키 또는 보드, 부츠, 스키복을 한 번에 예약하며 초보자용으로 판매됩니다" }),
            withKlookLocale(sapporoJozankeiBuddhaDayTour, LOCALE, { title: "삿포로, 조잔케이, 부처의 언덕 당일 투어", desc: "조잔케이 계곡, 안도 다다오가 설계한 부처의 언덕, 시로이 코이비토 파크, 맥주 박물관을 묶은 가이드 투어로, 축제 행사장이 아닌 삿포로의 하루입니다" }),
          ]}
        />

        <Related
          items={[
            { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "2027 삿포로 눈축제 기간·일정: 2월 4~11일, 입장 무료" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 일정(2027): 겨울, 오타루, 아사히야마 (영어)" },
            { href: "/ko/guides/attractions/otaru-day-trip-from-sapporo", title: "삿포로 오타루 당일치기 2026: 쾌속 에어포트 35분·¥800" },
            { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "홋카이도 겨울 5일 일정(2026-27): 코스 2가지와 비용 (영어)" },
            { href: "/guides/attractions/where-to-stay-in-sapporo", title: "삿포로 숙소 위치: 오도리, 삿포로역, 스스키노 비교 (영어)" },
            { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기 2026-27: 데이네 40분, 키로로, 루스츠" },
            { href: "/ko/guides/attractions/hokkaido-winter-tours", title: "홋카이도 겨울 투어 2026-27: 삿포로 출발 당일 투어 비교(비에이·아사히야마)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>2027년 2월 4~11일 중 3일</h2>
            <p className={styles.ctaBannerDesc}>
              축제는 무료입니다. 지금 예약할 것은 축제 기간의 객실과 당일 투어입니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                삿포로 호텔 보기 →
              </KlookLink>
              <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                오타루 당일 투어 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
