import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  asahiyamaWinterBluePondTour,
  japanWinterStayAreas,
  klookEsim,
  lakeShikotsuIceFestivalHalfDayTour,
  newChitoseSapporoSharedTransfer,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
  sapporoSnowFestivalStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import {
  asahiyamaBieiHighlightsTour,
  sapporoKokusaiOtaruDayTour,
  yoichiOtaruWalkingTour,
} from "../../../../lib/klook-links-winter-hokkaido";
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
import OtaruTenguyamaLine from "../../../../components/OtaruTenguyamaLine";

// Korean edition of /guides/attractions/hokkaido-winter-tours, as of 2026-12-10 (task
// jtk-20261209-TR03). Same sections, three tables, FAQ (8), trip prep, stay areas, tour picks and
// Klook CTAs as the English page, in the same order. Every date, fare, time and source is the English
// page's (city.asahikawa.hokkaido.jp, biei-hokkaido.jp, jrhokkaido.co.jp, snowfes.com,
// hyoutou-special.asia, otaru.gr.jp); nothing added. Place names follow the site's
// sapporo-snow-festival-tours, hokkaido-7-day-itinerary and niseko-ski-tours (아사히야마 동물원,
// 아오이이케, 신치토세 공항, 시코쓰호 얼음 축제, 오타루 눈빛거리 축제).
// Title term: 홋카이도 겨울 투어 (livejapan.com/ko winter_tours listings) with 삿포로 출발 당일 투어 and
// 비에이 아사히야마 (myrealtrip "삿포로 비에이 아사히야마 일일 버스투어").
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hokkaido-winter-tours";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "홋카이도 겨울 투어" }];

const OWN = dateLabel("2026-11-16", LOCALE);
const OTARU_LIGHTS = dateLabel("2026-11-06", LOCALE);

const TITLE = "홋카이도 겨울 투어 2026-27: 삿포로 출발 당일 투어 비교(비에이·아사히야마)";
const DESC =
  "홋카이도 겨울 투어 비교: 삿포로 출발 당일 투어로 아사히야마 동물원 펭귄 산책과 비에이 아오이이케 야간 조명, 오타루, 스키. 2027년 겨울 일정과 투어·JR 비교를 정리했습니다.";

type TourRow = { tour: string; where: string; length: string; season: string; who: string };

const tourRows: TourRow[] = [
  {
    tour: "선택이 어렵다면: 겨울 아사히야마 동물원 + 시라히게 폭포 + 아오이이케 야간 조명",
    where: "아사히카와, 비에이(시로가네)",
    length: "하루 종일, 어두워진 뒤 삿포로 도착(상품 페이지 참고)",
    season: "동물원 겨울 운영 2026년 11월 11일~2027년 4월 7일, 펭귄 산책 12월 하순~3월 중순, 아오이이케 야간 조명 2026년 10월 22일~2027년 4월 21일",
    who: "처음 겨울 홋카이도에 가는 여행자, 펭귄 산책과 조명이 켜진 아오이이케를 한 번에 예약하고 싶은 사람",
  },
  {
    tour: "아사히야마 동물원, 비에이 아오이이케, 닝구르 테라스(스노모빌 옵션)",
    where: "아사히카와, 비에이, 후라노(닝구르 테라스)",
    length: "종일 투어, 여러 코스로 운영",
    season: "동물원과 아오이이케 날짜는 위와 같음. 스노모빌은 추가 요금이 드는 겨울 옵션",
    who: "동물원 관람과 함께 눈놀이 체험을 즐기고 싶은 여행자",
  },
  {
    tour: "오타루, 시로이 코이비토 파크, 스노 파크",
    where: "오타루와 삿포로 서쪽",
    length: "하루",
    season: "눈이 있는 시기, 오타루 눈빛거리 축제 2027년 2월 6~13일",
    who: "가족 여행, 삿포로 첫날. 이동 거리가 가장 짧습니다",
  },
  {
    tour: "요이치와 오타루 워킹 투어",
    where: "닛카 요이치 증류소, 사케 양조장, 오타루 운하",
    length: "열차와 버스로 하루, 약 4km 도보",
    season: "연중 운영, 겨울에는 눈길을 걷습니다",
    who: "위스키를 좋아하는 사람, 영어를 하는 어시스턴트가 동행하는 소규모 그룹",
  },
  {
    tour: "삿포로 국제 스키장 스키·눈놀이 + 오타루",
    where: "삿포로 국제 스키장과 오타루",
    length: "약 10시간",
    season: "스키 시즌",
    who: "초급부터 상급까지, 돌아오는 길에 오타루도 들르고 싶은 스키어",
  },
  {
    tour: "시코쓰호 얼음 축제 반나절",
    where: "지토세시 시코쓰호",
    length: "반나절, 저녁까지",
    season: "축제 2027년 1월 30일~2월 23일, 조명 16:30~20:00",
    who: "2월에 삿포로를 여행하며 오후에 여유가 있는 여행자",
  },
];

const diyRows = [
  {
    trip: "아사히야마 동물원",
    diy: "JR 라일락·카무이로 아사히카와까지 1시간 25분, 편도 ¥5,440(전석 지정석), 이후 버스로 40분",
    changes: "1회 환승(열차 → 버스)",
    risk: "입장 마감 15:00. 눈 때문에 열차가 늦어지면 동물원 관람 시간이 더 짧아집니다",
    verdict: "아침 일찍 출발한다면 동물원만은 열차로 충분합니다",
  },
  {
    trip: "아사히야마 동물원 + 아오이이케 야간 조명",
    diy: "위와 같이 간 뒤 아사히카와로 돌아와 보통열차로 비에이(¥680), 이어서 도호쿠 버스(道北バス)로 약 20분",
    changes: "3회 환승",
    risk: "아오이이케는 해가 진 뒤 조명이 켜지고 비에이역에서 멀리 떨어져 있습니다. 돌아오는 버스의 운행 횟수가 적고 도로가 얼어 있습니다",
    verdict: "투어를 이용하세요",
  },
  {
    trip: "오타루",
    diy: "JR 쾌속 에어포트로 35분, 편도 ¥800. 자유석이라 IC 카드로 탈 수 있습니다",
    changes: "없음",
    risk: "낮음. 운하는 오타루역에서 걸어갈 수 있습니다",
    verdict: "스노 파크에 갈 계획이 없다면 열차로 가세요",
  },
  {
    trip: "시코쓰호 얼음 축제",
    diy: "시즌 셔틀버스, 또는 지토세를 경유하는 노선버스",
    changes: "버스에 따라 다름",
    risk: "행사장 조명은 20:00까지이고 돌아오는 길은 어두운 산길입니다",
    verdict: "투어 또는 셔틀 좌석",
  },
];

const eventRows = [
  {
    event: "2027 삿포로 눈축제",
    dates: "2027년 2월 4~11일(오도리, 스스키노, 쓰도무)",
    note: "무료. 삿포로 숙소를 먼저 예약하세요",
    source: `snowfes.com, ${OWN}`,
  },
  {
    event: "아사히야마 동물원 펭귄 산책",
    dates: "12월 하순~3월 중순 무렵, 11:00와 14:30(3월은 11:00만)",
    note: "눈이 쌓였을 때만 진행. 시작일은 동물원 SNS에서 안내하며 날씨에 따라 중단될 수 있음",
    source: `city.asahikawa.hokkaido.jp, ${OWN}`,
  },
  {
    event: "아사히야마 동물원 겨울 운영",
    dates: "2026년 11월 11일~2027년 4월 7일, 10:30~15:30, 입장 마감 15:00. 12월 30일~1월 1일 휴원",
    note: "성인 ¥1,000, 중학생 이하 무료",
    source: `city.asahikawa.hokkaido.jp, ${OWN}`,
  },
  {
    event: "비에이 아오이이케 야간 조명",
    dates: "2026년 10월 22일~2027년 4월 21일. 시작 16:30(12월), 17:00(1월), 17:30(2월), 18:00(3월), 종료 21:00",
    note: "눈이 수면을 덮습니다. 날씨가 나쁘면 취소될 수 있음",
    source: `biei-hokkaido.jp, ${OWN}`,
  },
  {
    event: "지토세·시코쓰호 얼음 축제",
    dates: "2027년 1월 30일~2월 23일, 10:00~20:00, 조명 16:30~20:00",
    note: "평일 ¥1,000, 주말·공휴일 ¥3,000(중학생 이상)",
    source: `hyoutou-special.asia, ${OWN}`,
  },
  {
    event: "오타루 눈빛거리 축제",
    dates: "2027년 2월 6~13일",
    note: "저녁에 운하를 따라 촛불이 켜집니다",
    source: `otaru.gr.jp, ${OTARU_LIGHTS}`,
  },
];

const faqItems = [
  {
    q: "삿포로 출발 홋카이도 겨울 투어는 어떤 것이 좋나요?",
    a: `세 종류입니다. 아사히야마 동물원과 비에이 아오이이케 야간 조명, 오타루(스노 파크 또는 요이치 증류소와 함께), 그리고 스노모빌 옵션이나 삿포로 국제 스키장 같은 눈 액티비티 일정입니다. 하나만 고른다면 겨울 아사히야마와 아오이이케 일정을 고르세요. 펭귄 산책은 12월 하순~3월 중순 무렵에만 진행되고, 아오이이케 조명은 2026년 10월 22일~2027년 4월 21일에만 켜집니다(공식 사이트, 확인일 ${OWN}).`,
  },
  {
    q: "아사히야마 동물원 펭귄 산책은 언제인가요?",
    a: `눈이 쌓이는 시기인 12월 하순~3월 중순 무렵, 11:00와 14:30이며 3월은 11:00만입니다. 펭귄 산책 시작일은 동물원 SNS에서 안내하며 날씨나 적설 상황에 따라 중단될 수 있습니다. 겨울 운영 기간은 2026년 11월 11일~2027년 4월 7일, 10:30~15:30이고 12월 30일~1월 1일은 휴원입니다(확인일 ${OWN}).`,
  },
  {
    q: "겨울에도 아오이이케에 조명이 켜지나요?",
    a: `네. 비에이정은 2026년 10월 22일~2027년 4월 21일에 아오이이케 조명을 켜며, 점등은 12월 16:30, 1월 17:00, 2월 17:30, 3월 18:00이고 소등은 21:00입니다. 겨울에는 눈이 수면을 덮어 푸른 물 대신 조명을 받은 나무와 눈을 보게 되며, 날씨가 나쁘면 조명이 취소될 수 있습니다(확인일 ${OWN}).`,
  },
  {
    q: "겨울에는 투어와 열차 중 무엇이 좋나요?",
    a: "오타루(35분, ¥800)와 아침 일찍 출발하는 아사히야마 동물원 단독 일정은 열차로 충분합니다. 동물원과 아오이이케 야간 조명을 함께 보려면 투어를 이용하세요. JR과 버스로는 3회 환승이 필요하고, 아오이이케는 비에이역에서 먼 곳에서 해가 진 뒤 조명이 켜지며, 길이 얼어 있습니다.",
  },
  {
    q: "삿포로 겨울 당일 투어는 몇 시간 걸리나요?",
    a: "대부분 하루 종일입니다. 삿포로 국제 스키장과 오타루 일정은 약 10시간으로 안내되어 있고, 시코쓰호 얼음 축제는 저녁까지 이어지는 반나절입니다. 예약 전에 상품 페이지에서 픽업 시간과 돌아오는 시간을 확인하세요.",
  },
  {
    q: "눈 때문에 투어가 늦어지면 어떻게 되나요?",
    a: "Klook의 겨울 홋카이도 상품에는 눈 때문에 버스가 늦어질 수 있고, 방문지가 바뀌거나 관람 시간이 짧아질 수 있으며, 늦게 도착하면 펭귄 산책을 놓칠 수 있다는 안내가 있습니다. 상품 페이지의 취소 조건과 날씨 관련 조건을 읽고, 투어를 마지막 날에 예약하지 말고 일정에 여유를 하루 두세요.",
  },
  {
    q: "2027 삿포로 눈축제는 언제인가요?",
    a: `2027년 2월 4~11일, 오도리 공원, 스스키노, 쓰도무에서 열립니다(snowfes.com, 확인일 ${OWN}). 시코쓰호 얼음 축제(2027년 1월 30일~2월 23일)와 기간이 겹치고, 오타루 눈빛거리 축제는 2027년 2월 6~13일입니다.`,
  },
  {
    q: "홋카이도 겨울 투어에는 무엇을 입어야 하나요?",
    a: "영하의 추위에 맞는 옷과 미끄럼 방지가 되는 신발입니다. 동물원은 눈이 쌓이면 경사진 길이 미끄럽다고 안내하고, 아오이이케와 시코쓰호는 하루 중 가장 추운 시간대인 해가 진 뒤에 방문합니다.",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "겨울 아사히야마 동물원, 시라히게 폭포, 아오이이케 야간 조명 당일 투어",
    ctaLabel: "겨울 아사히야마 투어 보기 →",
    url: klookFor(asahiyamaWinterBluePondTour.url, LOCALE),
    why: "동물원, 시라히게 폭포, 조명이 켜진 아오이이케를 한 번의 투어로 둘러보는 겨울 한정 상품입니다. 동물원 입장 마감 15:00 이후에는 열차와 버스로 이어 가기 어려운 일정입니다.",
  },
  {
    label: "삿포로역 주변 호텔",
    ctaLabel: "삿포로역 호텔 보기 →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "삿포로 출발 버스 투어 대부분은 8:00 전에 삿포로역 근처에서 모입니다. 집합 장소에서 걸어서 갈 수 있는 숙소라면 어둡고 길이 얼어 있는 이른 아침에 멀리 이동할 필요가 없습니다.",
  },
  {
    label: "홋카이도 삿포로–후라노 에어리어 패스(4일)",
    ctaLabel: "삿포로–후라노 패스 보기 →",
    url: klookFor(sapporoFuranoAreaPass.url, LOCALE),
    why: "투어 대신 JR로 아사히카와나 오타루에 갈 때만 필요합니다. 공항, 오타루, 아사히카와 노선을 4일간 이용할 수 있고 개별 승차권 합계보다 저렴합니다.",
  },
  {
    label: "신치토세 공항 합승 이동(삿포로·호시노 리조트)",
    ctaLabel: "공항 이동 보기 →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "겨울 여행 짐을 들고 열차를 탄 뒤 눈이 다져진 길을 걷는 대신, 합승 차량 좌석을 예약하면 신치토세 공항에서 호텔 앞까지 이동할 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "버스 투어 픽업 안내와 눈으로 인한 지연 정보, 동물원 SNS의 펭귄 산책 공지를 모두 휴대폰으로 확인합니다.",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function HokkaidoWinterToursKoPage({ updated }: { updated: PageUpdated }) {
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
            홋카이도 겨울 투어 2026-27: <br />삿포로 출발 당일 투어, 어떤 것을 예약할까
          </h1>
          <p className={styles.heroSubtitle}>
            눈 위를 걷는 펭귄을 볼 수 있는 동물원, 조명이 켜진 아오이이케, 오타루, 요이치, 스키, 얼음 축제까지 삿포로 출발 당일 투어 6가지를 나란히 비교하고, 각 투어와 관련된 겨울 한정 일정도 함께 적었습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`업데이트 ${monthLabel(updated.iso, LOCALE)}`, "공식 겨울 일정, 확인일 표기", "투어와 열차 비교표", "Klook 가격 미기재, 날짜별로 확인"].map((t) => (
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
                <p className={styles.verdictStatLabel}>가장 추천하는 투어</p>
                <p className={styles.verdictStatValue}>아사히야마 동물원 + 아오이이케 야간 조명</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>펭귄 산책</p>
                <p className={styles.verdictStatValue}>12월 하순~3월 중순, 11:00와 14:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>아오이이케 조명</p>
                <p className={styles.verdictStatValue}>2026년 10월 22일~2027년 4월 21일</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2027 삿포로 눈축제</p>
                <p className={styles.verdictStatValue}>2월 4~11일</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              삿포로 출발 <strong>홋카이도 겨울 투어</strong>는 세 종류입니다. <strong>아사히야마 동물원과 비에이 아오이이케 야간 조명</strong>, <strong>오타루 또는 요이치</strong>, 그리고 <strong>눈 액티비티 일정</strong>(스노모빌 옵션이나 삿포로 국제 스키장)입니다. 모두 하루 종일 걸리며, 스키와 오타루 일정은 약 10시간, 시코쓰호 얼음 축제는 반나절로 안내되어 있습니다. 동물원의 펭귄 산책은 <strong>12월 하순~3월 중순</strong> 무렵(11:00와 14:30)에만 진행되고, 아오이이케 조명은 <strong>2026년 10월 22일~2027년 4월 21일</strong>에 켜집니다. 하나만 예약한다면 겨울 아사히야마 동물원과 아오이이케를 함께 방문하는 투어를 고르세요. 날짜는 동물원과 비에이정 공식 사이트 기준이며 확인일은 {OWN}입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                겨울 동물원과 아오이이케 투어 →
              </KlookLink>
              <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                동물원 + 스노모빌 옵션 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>삿포로 출발 홋카이도 겨울 투어, 어떤 것이 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            겨울 아사히야마와 아오이이케 일정입니다. 두 볼거리 모두 겨울에만 볼 수 있기 때문입니다. 오타루는 부담 없이 당일치기로 다녀올 수 있고 열차로도 갈 수 있습니다(<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">삿포로 출발 오타루 당일 여행(영어)</Link> 참고). 눈놀이 체험 일정은 눈을 즐기고 싶은 여행자에게 맞습니다. 아래의 <strong>삿포로 출발 홋카이도 겨울 투어</strong>는 모두 삿포로 시내에서 집합합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["투어", "방문지", "소요 시간", "관련 겨울 일정", "추천 대상"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={thStyle}>{row.tour}</td>
                      <td style={thStyle}>{row.where}</td>
                      <td style={thStyle}>{row.length}</td>
                      <td style={thStyle}>{row.season}</td>
                      <td style={thStyle}>{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            확인일 {OWN}. 출처:{" "}
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/news-blog/news.html" target="_blank" rel="noopener">아사히야마 동물원 겨울 운영 공지</a>,{" "}
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">비에이정 야간 조명 공지</a>,{" "}
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">시코쓰호 얼음 축제</a>. 투어 소요 시간과 내용은 Klook 상품 페이지 기준이며, 오타루 눈빛거리 축제 날짜는 otaru.gr.jp 기준(확인일 {OTARU_LIGHTS})입니다. Klook은 고정 가격을 공개하지 않으니 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              겨울 동물원 + 아오이이케 야간 조명 →
            </KlookLink>
            <KlookLink href={klookFor(otaruSnowParkDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              오타루 + 스노 파크 →
            </KlookLink>
            <KlookLink href={klookFor(yoichiOtaruWalkingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              요이치와 오타루 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>아사히야마 동물원</span>
          <h2 className={styles.sectionTitle}>아사히야마 동물원 펭귄 산책은 언제인가요?</h2>
          <p className={styles.bodyText}>
            눈이 쌓인 뒤인 <strong>12월 하순~3월 중순</strong> 무렵, <strong>11:00와 14:30</strong>이며 3월은 11:00만입니다. 펭귄 산책 시작일은 동물원 SNS에서 안내하며, 날씨에 따라 산책이 중단되거나 경로가 바뀔 수 있습니다. 겨울 운영 기간은 <strong>2026년 11월 11일~2027년 4월 7일</strong>, 10:30~15:30(입장 마감 15:00)이고 12월 30일~1월 1일은 휴원입니다. 입장료는 성인 ¥1,000, 중학생 이하 무료입니다(확인일 {OWN}).
          </p>
          <p className={styles.bodyText}>
            <strong>예약할 때는:</strong> 12월 하순~3월 중순 사이의 투어 날짜를 고르고, 14:30 전에 도착하는 상품을 선택하세요. Klook의 겨울 상품에는 눈 때문에 버스가 늦어질 수 있고 늦게 도착하면 펭귄 산책을 놓칠 수 있다는 안내가 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>비에이</span>
          <h2 className={styles.sectionTitle}>겨울에도 아오이이케에 조명이 켜지나요?</h2>
          <p className={styles.bodyText}>
            네. <strong>2026년 10월 22일~2027년 4월 21일</strong>에 켜지며, 점등은 12월 16:30, 1월 17:00, 2월 17:30, 3월 18:00이고 소등은 21:00입니다. 겨울에는 눈이 수면을 덮어 푸른 물 대신 눈, 낙엽송, 내리는 눈송이에 조명이 비칩니다. 가까운 시라히게 폭포는 연중 해 질 녘부터 21:00까지 조명이 켜집니다. 날씨가 나쁘면 조명이 취소될 수 있습니다(biei-hokkaido.jp, 확인일 {OWN}).
          </p>
          <p className={styles.bodyText}>
            아오이이케는 JR 비에이역에서 차나 도호쿠 버스(道北バス)로 약 20분 거리라, 동물원을 관람한 뒤 아오이이케 야간 조명까지 보려면 버스 투어 없이는 이동하기 어렵습니다. 연중 후라노·비에이 투어는 <Link href="/guides/attractions/furano-biei-tour" hrefLang="en">후라노·비에이 투어 가이드(영어)</Link>에서 비교합니다. 열차로 간다면 <Link href="/ko/guides/transport/sapporo-furano-area-pass">JR 삿포로–후라노 에어리어 패스</Link>(4일 ¥11,000, 연중 판매)로 아사히카와, 비에이, 후라노까지 이용할 수 있고, 공항 이동은 <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo">신치토세 공항에서 삿포로 가는 법</Link>에 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어 또는 열차</span>
          <h2 className={styles.sectionTitle}>겨울에는 투어와 열차 중 무엇이 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            오타루는 열차, 아오이이케는 투어입니다. 동물원만 간다면 아침 일찍 출발해 JR과 버스로 다녀올 수 있지만, 조명이 켜진 아오이이케까지 일정에 넣으면 해가 진 뒤 얼어붙은 길에서 3회 환승해야 합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["목적지", "JR과 버스로 갈 때", "환승", "겨울철 이동 시 주의 사항", "추천"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {diyRows.map((row) => (
                    <tr key={row.trip}>
                      <td className={styles.tdProvider} style={thStyle}>{row.trip}</td>
                      <td style={thStyle}>{row.diy}</td>
                      <td style={thStyle}>{row.changes}</td>
                      <td style={thStyle}>{row.risk}</td>
                      <td style={thStyle}>{row.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            확인일 {OWN}. 출처:{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/ticket/regular/index.html" target="_blank" rel="noopener">JR 홋카이도 운임</a>,{" "}
            <a href="https://www.jrhokkaido.co.jp/global/english/travel/model/winter03.html" target="_blank" rel="noopener">JR 홋카이도 겨울 추천 코스</a>,{" "}
            <a href="https://www.biei-hokkaido.jp/ja/shirogane-blue-pond/" target="_blank" rel="noopener">비에이 아오이이케 가는 법</a>. 성인 편도 운임이며 6~11세 어린이는 성인 요금의 절반입니다. 오타루 하루 일정은 <Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">삿포로 출발 오타루 당일 여행 가이드(영어)</Link>에 자세히 있습니다.
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-otaru. */}
          <OtaruTenguyamaLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>결제 전에</span>
          <h2 className={styles.sectionTitle}>겨울 투어를 예약하기 전에 무엇을 확인해야 하나요?</h2>
          <p className={styles.bodyText}>
            상품 페이지에서 세 가지를 확인하세요. <strong>날씨 관련 조건</strong>(눈 때문에 버스가 늦어지거나 방문지가 바뀔 수 있음), <strong>취소 가능 기한</strong>, <strong>포함 사항</strong>입니다. 겨울 아사히야마 상품은 동물원 입장료가 포함되어 있고, 동물원 내 점심 식사 비용은 개인 부담입니다. 홋카이도 마지막 날에는 예약하지 마세요. 눈으로 투어가 취소되거나 일정이 짧아져도 다른 날짜로 옮길 여유가 없습니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            스노모빌이 포함되어 있나요?
          </h3>
          <p className={styles.bodyText}>
            요금에는 포함되어 있지 않습니다. 아사히야마, 아오이이케, 닝구르 테라스 상품은 일부 코스에서는 추가 요금을 내고 겨울 옵션으로 스노모빌을 체험할 수 있습니다. 여행 날짜에 어떤 코스가 운영되는지 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(asahiyamaBieiHighlightsTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              동물원, 아오이이케, 스노모빌 옵션 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoKokusaiOtaruDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              삿포로 국제 스키장 + 오타루 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="함께 예약하면 좋은 서비스"
          heading="홋카이도 겨울 투어와 함께 예약할 것"
          intro="투어, 집합 장소 근처 숙소, 열차로 이동할 때의 패스, 공항 이동, 모바일 데이터입니다. Klook 가격은 날짜에 따라 달라지므로 상품 페이지에서 여행 날짜를 선택해 확인하세요."
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>겨울 행사</span>
          <h2 className={styles.sectionTitle}>삿포로 출발 투어로 갈 수 있는 겨울 축제는 무엇인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2월 초~중순이 가장 붐빕니다. 삿포로 눈축제, 시코쓰호 얼음 축제, 오타루 눈빛거리 축제의 개최 기간이 모두 겹치고 삿포로 숙소의 객실이 먼저 마감됩니다. 눈축제는 무료로 관람할 수 있고 입장권도 필요 없으므로, <Link href="/ko/guides/attractions/sapporo-snow-festival-tours">2027 삿포로 눈축제</Link> 가이드에서 2027년 2월 4~11일 전후에 예약할 만한 것을 정리했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["행사", "기간(공식)", "참고", "출처와 확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {eventRows.map((row) => (
                    <tr key={row.event}>
                      <td className={styles.tdProvider} style={thStyle}>{row.event}</td>
                      <td style={thStyle}>{row.dates}</td>
                      <td style={thStyle}>{row.note}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            확인일 {OWN}. 출처:{" "}
            <a href="https://www.snowfes.com/news/948.html" target="_blank" rel="noopener">snowfes.com</a>,{" "}
            <a href="https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html" target="_blank" rel="noopener">아사히야마 동물원 입장료</a>,{" "}
            <a href="https://www.biei-hokkaido.jp/ja/27188/" target="_blank" rel="noopener">biei-hokkaido.jp</a>,{" "}
            <a href="https://hyoutou-special.asia/" target="_blank" rel="noopener">hyoutou-special.asia</a>. 축제 기간 여행 일정은 <Link href="/ko/guides/attractions/sapporo-snow-festival-tours">삿포로 눈축제 가이드</Link>에 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(lakeShikotsuIceFestivalHalfDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              시코쓰호 얼음 축제 반나절 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>일정 계획</span>
          <h2 className={styles.sectionTitle}>삿포로 여행에 겨울 투어는 몇 개나 넣을 수 있나요?</h2>
          <p className={styles.bodyText}>
            한두 개입니다. 3박이라면 보통 하루는 시내, 하루는 오타루, 하루는 장시간 버스 투어에 참여합니다. <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en">삿포로 3일 일정(영어)</Link>에 그 구성을 정리했습니다. 다른 지역에서도 숙박하는 일주일 일정은 <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary">홋카이도 7일 여행 일정</Link>, 이 투어들을 알맞은 날 아침에 넣은 5일 일정은 <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en">홋카이도 5일 겨울 일정(영어)</Link>, 2월 삿포로 여행을 포함한 일본 전역 일정은 <Link href="/ko/guides/attractions/japan-winter-itinerary">일본 겨울 여행 일정</Link>에 있습니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            아이와 함께 겨울 투어에 참가해도 되나요?
          </h3>
          <p className={styles.bodyText}>
            네, 따뜻하게 겹쳐 입는다면 괜찮습니다. 동물원은 중학생 이하 입장 무료이고, 오타루와 스노 파크 일정은 이동 거리가 가장 짧습니다. 아사히야마와 아오이이케 일정은 길고 어두워진 뒤에 끝나므로 나이가 조금 더 많은 아이에게 더 맞습니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
            무엇을 입어야 하나요?
          </h3>
          <p className={styles.bodyText}>
            영하의 추위에 맞는 옷과 미끄럼 방지가 되는 신발입니다. 동물원은 경사진 길에 눈이 쌓이면 미끄럽다고 안내하며, 아오이이케와 시코쓰호는 모두 해가 진 뒤에 방문합니다.
          </p>
        </section>

        <KlookStayAreas
          heading="삿포로 겨울 투어를 위한 숙박 지역"
          intro="버스 투어 대부분은 삿포로역이나 오도리 근처에서 모입니다. 숙소 요금은 날짜에 따라 달라지므로 지역별로 Klook 호텔 검색 링크를 안내합니다."
          areas={[sapporoSnowFestivalStayAreas[0], sapporoSnowFestivalStayAreas[1], sapporoSnowFestivalStayAreas[2]].map((item, i) =>
            withKlookLocale(item, LOCALE, ([
              { area: "삿포로역", why: "오도리까지 지하철 한 정거장 또는 지붕 있는 길로 걸을 수 있고 신치토세 공항발 쾌속 에어포트가 정차하는 곳입니다. 8일간의 축제 기간에는 행사장 사이를 오가며 실내에서 쉴 수 있다는 점이 객실 전망보다 더 중요합니다." },
              { area: "스스키노", why: "숙소 앞 거리에서 얼음 조각 전시를 볼 수 있습니다. 스스키노 행사장은 미나미 4조~6조의 에키마에도리를 따라 23:00까지 조명이 켜져 있어 늦은 시간에도 막차 걱정 없이 걸어서 숙소로 돌아올 수 있습니다." },
              { area: "오타루역", why: "삿포로 숙소가 만실일 때의 대안이 될 수 있고, 오타루 자체도 여행지입니다. 오타루는 JR 하코다테 본선 쾌속 에어포트로 33~41분이며 2월에는 오타루 눈빛거리 축제가 열립니다." },
            ] as Partial<typeof item>[])[i]),
          )}
          mapPlace="sapporoStation"
        />
        <p className={styles.bodyText}>
          오도리, 삿포로역, 스스키노 중 어디가 맞는지는 <Link href="/guides/attractions/where-to-stay-in-sapporo" hrefLang="en">삿포로 숙소 가이드(영어)</Link>에서 투어 집합 장소와 눈축제 행사장까지의 접근성을 비교합니다.
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            픽업 안내와 눈으로 인한 지연 정보, 펭귄 산책 공지를 모두 휴대폰으로 확인합니다.{" "}
            <KlookLink href={klookFor(klookEsim.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
              클룩 eSIM 보기 →
            </KlookLink>{" "}
            <Link href="/ko/guides/esim/best-esim-japan">일본 eSIM 추천 가이드</Link>에서 다른 선택지와 비교할 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            동물원의 운영 시간과 입장료는 <Link href="/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={redLink}>삿포로 출발 아사히야마 동물원 당일치기</Link>을 보세요(성인 ¥1,000, 어린이 무료).
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            겨울에 자유여행으로 간다면 <Link href="/guides/attractions/noboribetsu-bear-park-tickets" hrefLang="en" style={redLink}>노보리베쓰 곰 목장(영어)</Link>은 9:30~16:30, <Link href="/guides/attractions/shiroi-koibito-park-tickets" hrefLang="en" style={redLink}>시로이 코이비토 파크(영어)</Link>는 10:00~17:30에 운영합니다. 열차로 간다면 <Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={redLink}>삿포로–노보리베쓰 에어리어 패스(영어)</Link>(사전 구매 시 4일 ¥10,000)로 신치토세 공항, 오타루, 노보리베쓰까지 이용할 수 있습니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            스키를 탄다면 <Link href="/ko/guides/attractions/niseko-lift-ticket" style={redLink}>니세코 리프트권 가격</Link>, <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>키로로 리프트권(영어)</Link>(12월 12일부터 1일 ¥9,200), <Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={redLink}>후라노 스키장(영어)</Link>(1일 ¥9,000, 초등학생까지 무료)을 보세요. 호시노 리조트 도마무는 <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={redLink}>도마무 리프트권 가격(영어)</Link>(온라인 ¥9,200)과 <Link href="/guides/attractions/tomamu-ice-village" hrefLang="en" style={redLink}>도마무 아이스 빌리지(영어)</Link>(12월 20일~3월 10일, 17:00~22:00, ¥600)에 있습니다. 후라노까지 개별적으로 이동한다면 <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={redLink}>삿포로에서 후라노 가는 법(영어)</Link>에서 버스와 JR을 비교합니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="삿포로 출발 겨울 당일 투어"
          intro="아사히야마 일정 2개, 오타루 일정 2개, 스키 일정, 얼음 축제입니다. 소요 시간, 픽업, 포함 사항은 각 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(asahiyamaWinterBluePondTour, LOCALE, {
              title: "겨울 아사히야마 동물원, 시라히게 폭포, 아오이이케 야간 조명 당일 투어",
              desc: "삿포로 출발 겨울 버스 투어로 동물원 입장료와 왕복 버스가 포함되어 있고, 해가 진 뒤 아오이이케를 둘러보는 것으로 관광 일정을 마칩니다. 동물원 점심 식사 비용은 개인 부담입니다",
            }),
            withKlookLocale(asahiyamaBieiHighlightsTour, LOCALE, {
              title: "삿포로 출발 아사히야마 동물원, 비에이 아오이이케, 닝구르 테라스 당일 투어",
              desc: "삿포로에서 출발해 아사히야마 동물원, 비에이 아오이이케, 닝구르 테라스를 둘러보는 당일 버스 투어로, 여러 코스로 운영되며 겨울에는 추가 요금을 내고 스노모빌 옵션을 이용할 수 있습니다",
            }),
            withKlookLocale(otaruSnowParkDayTour, LOCALE, {
              title: "오타루, 시로이 코이비토 파크, 스노 파크 당일 투어",
              desc: "오타루 운하와 증기 시계, 시로이 코이비토 파크, 눈놀이를 묶은 홋카이도 당일 여행",
            }),
            withKlookLocale(yoichiOtaruWalkingTour, LOCALE, {
              title: "삿포로 출발 요이치·오타루 워킹 당일 투어",
              desc: "영어를 하는 어시스턴트가 동행하는 소규모 그룹으로 열차와 버스를 이용합니다. 닛카 요이치 증류소와 사케 양조장, 오타루 운하 크루즈를 둘러보는 일정으로, 도보 이동은 약 4km입니다",
            }),
            withKlookLocale(sapporoKokusaiOtaruDayTour, LOCALE, {
              title: "삿포로 국제 스키장 스키·눈놀이와 오타루 관광",
              desc: "삿포로 왕복 교통이 포함된 10시간 일정으로, 초보자용과 중상급자용 등 여러 패키지로 판매됩니다",
            }),
            withKlookLocale(lakeShikotsuIceFestivalHalfDayTour, LOCALE, {
              title: "삿포로 출발 시코쓰호 얼음 축제 반나절 투어",
              desc: "가이드와 함께 겨울에만 열리는 시코쓰호 얼음 축제를 반나절 동안 둘러봅니다. 홋카이도 이 지역에서 열리는 또 하나의 2월 행사입니다",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 일정(겨울): 눈축제, 오타루, 스키 (영어)" },
            { href: "/guides/attractions/furano-biei-tour", title: "삿포로 출발 후라노·비에이 당일 투어: 겨울 야간 조명 (영어)" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "삿포로 출발 오타루 당일 여행(2027) (영어)" },
            { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "2027 삿포로 눈축제 기간·일정: 2월 4~11일, 입장 무료" },
            { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기 2026-27" },
            { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 여행: 일자별 추천 일정" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정" },
            { href: "/guides/attractions", title: "일본의 다른 볼거리 → (영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>겨울에만 할 수 있는 하루</h2>
            <p className={styles.ctaBannerDesc}>
              12월 하순~3월 중순 사이에서 날짜를 고르고, 동물원과 아오이이케 버스 투어를 예약한 뒤, 눈으로 인한 일정 변경에 대비해 하루 정도 여유를 두세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(asahiyamaWinterBluePondTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                겨울 아사히야마 투어 보기 →
              </KlookLink>
              <KlookLink href={klookFor(sapporoSnowFestivalStayAreas[0].url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                삿포로역 호텔 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
