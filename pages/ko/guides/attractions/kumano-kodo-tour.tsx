import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import {
  jrKansaiWideAreaPass,
  klookEsim,
  kumanoKodoPrivateWalk,
  kumanoKoyaTwoDayTour,
  kumanoKuroshioTickets,
  kumanoMultiDayPilgrimage,
  kumanoNachiHayatamaTour,
  kumanoNachiNagoyaTour,
  kumanoSanzanExpressTour,
  kumanoSanzanPilgrimageTour,
  kumanoShirahamaTwoDayTour,
  kumanoWakayamaHotels,
  kumanoYunomineGuesthouse,
  osakaStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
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

// Korean edition of /guides/attractions/kumano-kodo-tour, as of 2026-12-18 (task jtk-20261218-TR01).
// Same sections, five tables, FAQ (10, five of them in FAQPage as on the English page), trip prep,
// tour picks and Klook CTAs as the English page, in the same order. Every distance, time, fare, date
// and source is the English page's (tb-kumano.jp, wakayama-kanko.or.jp, visitwakayama.jp, hongu.jp,
// town.shirahama, westjr.co.jp, Klook search index); nothing added.
// Title term: 구마노 고도 투어 (Naver / Google Korea), with 구마노 고도 순례길 and 구마노 고도 하이킹 in the
// body and FAQ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 18 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/kumano-kodo-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "구마노 고도 투어" }];

const OWN = dateLabel("2026-11-06", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);
const PRICE_DATE = dateLabel("2026-11-27", LOCALE);

const TITLE = "구마노 고도 투어 2026: 오사카 출발 당일 투어와 1박 2일 도보 비교, 가격";
const DESC =
  "구마노 고도 투어: 오사카 출발 가이드 동행 당일 투어는 10~12시간 45분, Klook에서 약 US$75부터. 또는 이틀간 걷는 나카헤치. 가이드는 필수가 아니며 대표적인 반나절 코스는 7km입니다.";

const tourRows = [
  {
    tour: kumanoSanzanExpressTour,
    name: "구마노 산잔 당일 투어(구마노 코스 선택)",
    from: "오사카 신사이바시",
    time: "약 10시간으로 안내",
    stops: "구마노 혼구 다이샤, 하야타마 다이샤, 나치 다이샤, 나치 폭포, 옛길 가벼운 하이킹",
    note: "후기에는 홋신몬오지에서 약 7km, 7:00~20:00 일정이라는 언급이 있습니다. 입장료와 식사는 불포함. 출발 시간은 코스와 계절에 따라 다릅니다",
  },
  {
    tour: kumanoSanzanPilgrimageTour,
    name: "구마노 고도·구마노 산잔 종일 순례 투어",
    from: "오사카",
    time: "약 07:00~19:50 사이",
    stops: "상품 페이지에 나치 폭포와 구마노 고도가 적혀 있음",
    note: "출발 시간이 여러 개이며 결제할 때 선택합니다. 도보 거리는 확인할 수 없음",
  },
  {
    tour: kumanoNachiHayatamaTour,
    name: "나치 다이샤·하야타마 다이샤 가이드 버스 투어",
    from: "오사카",
    time: "12시간 45분, 07:30~20:15",
    stops: "나치 다이샤, 나치 폭포, 하야타마 다이샤",
    note: "일본어로 진행하며 통역 기기를 사용합니다. 버스에서 도시락 점심. 돌계단이 많습니다. 최소 출발 인원이 있습니다",
  },
  {
    tour: kumanoNachiNagoyaTour,
    name: "구마노 고도 걷기와 나치 폭포",
    from: "나고야",
    time: "11시간",
    stops: "구마노 나치 다이샤, 구마노 고도 약 4시간 탐방",
    note: "나고야에 머문다면 이 투어를 추천합니다. 무료 취소 표시 있음",
  },
  {
    tour: kumanoKodoPrivateWalk,
    name: "세계유산 구마노 고도 프라이빗 워킹 투어",
    from: "와카야마(오사카 출발 아님)",
    time: "6시간~2일",
    stops: "홋신몬오지 → 혼구 등의 옵션. 나치 코스에서는 다이몬자카를 걸어 폭포를 둘러봅니다",
    note: "영어 또는 일본어 가이드. 나치 옵션은 기이카쓰우라역에서 11:40 집합. 여행 가방은 가져갈 수 없습니다",
  },
];

const routeRows = [
  {
    section: "홋신몬오지 → 구마노 혼구 다이샤",
    distance: "약 7~7.5km",
    time: "2~3시간",
    climb: "+190m / −460m",
    rating: "2",
    note: "대표적인 반나절 코스. 대부분 내리막",
  },
  {
    section: "다키지리오지 → 다카하라",
    distance: "3.7km",
    time: "약 2시간",
    climb: "기재 없음",
    rating: "2.5",
    note: "짧지만 혼구 반나절 코스보다 난이도가 높게 매겨져 있습니다",
  },
  {
    section: "다키지리오지 → 쓰기자쿠라오지",
    distance: "약 17km",
    time: "7~10시간",
    climb: "+1,260m / −850m",
    rating: "4",
    note: "둘째 날을 짧게 하고 싶다면 첫째 날 코스",
  },
  {
    section: "쓰기자쿠라오지 → 구마노 혼구 다이샤",
    distance: "약 21km",
    time: "8~11시간",
    climb: "+850m / −1,360m",
    rating: "4",
    note: "도중에 식당이 없습니다. 점심을 챙기세요",
  },
  {
    section: "지카쓰유오지 → 구마노 혼구 다이샤",
    distance: "약 24.5km",
    time: "9~12시간",
    climb: "+1,100m / −1,380m",
    rating: "4",
    note: "지카쓰유에서 묵었을 때의 둘째 날. 긴 하루입니다",
  },
  {
    section: "고구모토리고에(혼구 쪽에서 고구치 방향)",
    distance: "약 13km",
    time: "4.5~6시간",
    climb: "+670m / −690m",
    rating: "4",
    note: "이끼 낀 돌계단은 젖으면 매우 미끄럽습니다",
  },
  {
    section: "다이몬자카(나치 다이샤 방향)",
    distance: "약 1km의 비탈길",
    time: "약 30분",
    climb: "돌계단 267단",
    rating: "1.5",
    note: "나치 다이샤까지 오르는 짧은 길",
  },
];

const compareRows = [
  {
    point: "필요한 시간",
    day: "오사카 출발, 10~12시간 45분의 하루",
    stay: "걷는 날 이틀, 여기에 다나베까지 왕복 이동",
  },
  {
    point: "도보",
    day: "짧은 구간. 한 투어의 후기에는 약 7km라는 언급이 있음",
    stay: "다키지리오지 → 구마노 혼구 다이샤 약 38~40km",
  },
  {
    point: "볼 수 있는 곳",
    day: "버스로 3대 신사(구마노 산잔)까지 모두",
    stay: "옛길을 따라 걸어 3대 신사 중 혼구에서 일정 종료",
  },
  {
    point: "준비",
    day: "예약 한 번, 환승 없음",
    stay: "숙소, 버스 시간, 점심, 짐을 직접 준비",
  },
  {
    point: "짐",
    day: "오사카 호텔에 맡김",
    stay: "직접 들고 걷거나, 20일 전까지 짐 운반 서비스를 예약",
  },
  {
    point: "추천 대상",
    day: "간사이 여행 중 처음 둘러보는 사람",
    stay: "걷는 것이 여행의 목적인 사람",
  },
];

const transportRows = [
  {
    route: "특급 구로시오, 신오사카 → 기이타나베",
    time: "약 2시간~2시간 20분",
    detail: "뷰로 페이지는 2시간, 와카야마현 페이지는 약 2시간 20분. 일부 열차는 시라하마까지만 운행합니다",
    source: "tb-kumano.jp, wakayama-kanko.or.jp",
  },
  {
    route: "구로시오, 덴노지 → 기이타나베",
    time: "1시간 45분",
    detail: "오사카 남부에서 더 빨리 탈 수 있는 역",
    source: "tb-kumano.jp",
  },
  {
    route: "구로시오, 교토 → 기이타나베",
    time: "2시간 35분",
    detail: "모든 열차가 교토에서 출발·도착하지는 않습니다",
    source: "tb-kumano.jp",
  },
  {
    route: "구로시오, 신오사카 → 시라하마",
    time: "약 2시간 10분",
    detail: "Klook 열차 페이지에는 가장 빠른 열차로 오사카역에서 약 2시간 23분으로 나와 있습니다",
    source: "town.shirahama.wakayama.jp, klook.com",
  },
  {
    route: "버스, 기이타나베역 → 다키지리",
    time: "약 40분",
    detail: "나카헤치의 출발점. 시라하마에서도 버스가 출발합니다",
    source: "tb-kumano.jp, meikobus.jp",
  },
  {
    route: "버스, 기이타나베역 → 홋신몬오지",
    time: "약 2시간 30분",
    detail: "반나절 코스의 출발점",
    source: "wakayama-kanko.or.jp",
  },
  {
    route: "버스, 혼구 다이샤마에 → 기이타나베",
    time: "약 2시간",
    detail: "류진 버스. 시라하마 온천까지는 메이코 버스 급행으로 90분",
    source: "hongu.jp",
  },
  {
    route: "버스, 혼구 다이샤마에 → 신구역",
    time: "80분",
    detail: "나치와 기이카쓰우라 방향으로 나가는 길",
    source: "hongu.jp",
  },
];

const bagRows = [
  {
    option: "매일 이용할 수 있는 짐 배송 서비스",
    cost: "문의",
    rule: "KUMANO TRAVEL에서 예약한 숙소 사이만 이용 가능. 20일 전까지 예약. 다나베에서 당일 신청은 받지 않습니다",
  },
  {
    option: "야마토 운수 익일 배송",
    cost: "크기에 따라 ¥940~¥2,510(간사이 요금)",
    rule: "예약 불필요. 다음 날 이후 도착하므로 걷는 동안 필요한 물건은 직접 챙기세요. 보낼 때는 대부분 현금",
  },
  {
    option: "TANABE 관광안내소",
    cost: "1개 1일 ¥500",
    rule: "기이타나베역 옆, 매일 9:00~18:00, 최대 1개월, 예약 불필요",
  },
  {
    option: "JR 기이타나베역 물품 보관함",
    cost: "1일 ¥400~¥700",
    rule: "최대 3일, 23개, 5:00~24:00",
  },
];

const faqItems = [
  {
    q: "구마노 고도 순례길은 하루 만에 걸을 수 있나요?",
    a: `일부 구간은 가능하지만 전체는 불가능합니다. 하루에 걷는 대표 코스는 홋신몬오지 → 구마노 혼구 다이샤로 약 7km, 2~3시간입니다. 오사카 출발 버스 투어는 약 10~12시간 45분이며 짧게 걸으면서 신사를 둘러봅니다. 나카헤치 주요 코스는 약 38km로 이틀이 걸립니다(확인일 ${OWN}).`,
  },
  {
    q: "구마노 고도 투어에 가이드가 꼭 필요한가요?",
    a: "아니요. 가이드가 필요하다는 공개된 규정은 없고, 다나베시 구마노 투어리즘 뷰로는 혼자 걷는 사람을 위한 코스 안내와 지도를 공개하고 있습니다. 가이드가 있으면 역사 설명과 길 안내를 받을 수 있습니다. 뷰로는 가이드가 전국 통역안내사 자격 또는 고야산·구마노 지역 가이드 자격을 갖고 있는지 확인하라고 안내합니다.",
  },
  {
    q: "구마노 고도 나카헤치는 얼마나 힘든가요?",
    a: `중급에서 상급입니다. 뷰로는 주요 두 구간을 5점 중 4점으로 평가하며, 첫째 구간은 누적 상승 고도가 약 1,260m이고 하루 7~11시간을 걷습니다. 홋신몬오지 → 혼구는 2점이며 대부분 내리막입니다. 뷰로에 따르면 부상은 대부분 돌과 나무뿌리에서 미끄러지거나 넘어지는 사고입니다(확인일 ${OWN}).`,
  },
  {
    q: "오사카에서 구마노 고도까지 어떻게 가나요?",
    a: `신오사카에서 특급 구로시오로 기이타나베까지 약 2시간~2시간 20분, 이어서 버스로 다키지리까지 약 40분입니다. 홋신몬오지까지는 기이타나베에서 버스로 약 2시간 30분이 걸립니다. 대중교통으로는 이동 시간이 너무 길어 당일 왕복이 어렵기 때문에 1박을 하거나 버스 투어를 예약하세요(확인일 ${OWN}).`,
  },
  {
    q: "구마노 고도 하이킹은 언제가 가장 좋나요?",
    a: "와카야마현 관광 사이트에 따르면 봄과 가을이 걷기에 가장 인기 있는 계절이며, 이 시기에는 작은 마을의 숙소가 먼저 찹니다. 6~9월에는 뷰로가 더위에 주의하라고 안내합니다. 겨울에도 나카헤치는 걸을 수 있지만 해가 짧고, 일부 버스는 운행 횟수가 줄며, 일부 숙소는 문을 닫습니다.",
  },
  {
    q: "교토에서 구마노 고도에 갈 수 있나요?",
    a: "갈 수 있지만, 이 페이지의 Klook 투어 중 교토에서 출발하는 상품은 없습니다. 교토 → 기이타나베는 구로시오로 2시간 35분이며 모든 열차가 교토까지 운행하지는 않습니다. 현실적인 방법은 다나베에서 1박하거나, 아침 일찍 오사카로 이동해 신사이바시에서 출발하는 투어에 참가하는 것입니다.",
  },
  {
    q: "아이와 함께 구마노 고도를 걸을 수 있나요?",
    a: "짧은 구간이라면 가능합니다. 뷰로는 나이 1살당 약 1km를 기준으로, 어른보다 천천히 걸으라고 안내합니다. 가장 쉬운 곳으로 다이몬자카와 홋신몬오지 → 혼구를 꼽으며, 쓰기자쿠라오지 → 혼구 전 구간은 어린아이와 함께 걷기에 권하지 않습니다. 유모차에 관한 공식 안내는 없고 뷰로는 길이 험하다고 설명하므로 유모차는 계획에 넣지 마세요.",
  },
  {
    q: "구마노 고도 하이킹에는 무엇을 입어야 하나요?",
    a: "발에 익숙한 튼튼한 신발을 신고, 빨리 마르는 옷을 겹쳐 입으세요. 뷰로는 면 소재를 피하고, 우비와 접이식 우산을 챙기며, 배낭에 레인 커버를 씌우라고 안내합니다. 여름에는 반바지와 샌들보다 얇은 긴바지와 긴소매를 권하며, 진드기 대책이기도 합니다. 물과 작은 조명은 직접 챙기세요.",
  },
  {
    q: "구마노 고도를 걷는 날 비가 오면 어떻게 되나요?",
    a: "대부분 비를 맞으며 천천히 걷습니다. 기이반도는 일본에서 비가 가장 많이 내리는 지역 중 하나이며, 오래된 돌계단은 젖으면 특히 미끄럽습니다. 뷰로는 악천후에는 걷지 말라고 안내하며, 태풍이 오면 갑작스러운 홍수와 산사태가 일어날 수 있다고 경고합니다. 매일 아침 일기예보를 확인하고, 예약한 투어가 악천후에 어떻게 대응하는지도 확인하세요.",
  },
  {
    q: "구마노 고도에서 짐을 먼저 보낼 수 있나요?",
    a: `네. 매일 이용할 수 있는 짐 배송 서비스는 KUMANO TRAVEL에서 예약한 숙소 사이에서만, 20일 전까지 예약해야 이용할 수 있습니다. 야마토 운수 익일 배송은 예약이 필요 없고 간사이 요금으로 크기에 따라 ¥940~¥2,510입니다. TANABE 관광안내소에 1개 1일 ¥500에 맡길 수도 있습니다(확인일 ${OWN}).`,
  },
];

// The five questions carried into FAQPage, as on the English page; the visible list keeps all ten.
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[9], faqItems[3], faqItems[2]];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "난바 호텔",
    ctaLabel: "난바 호텔 보기 →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "구마노 산잔 투어는 같은 미도스지선의 신사이바시역에서 집합하므로, 난바에 묵으면 이른 아침 출발이 편합니다.",
  },
  {
    label: "와카야마 호텔",
    ctaLabel: "와카야마 호텔 보기 →",
    url: klookFor(kumanoWakayamaHotels.url, LOCALE),
    why: "직접 걷는다면 전날 다나베나 시라하마에 묵어야 첫 버스를 타기 쉽습니다.",
  },
  {
    label: "J-Hoppers 구마노 유노미네 게스트하우스",
    ctaLabel: "유노미네 게스트하우스 보기 →",
    url: klookFor(kumanoYunomineGuesthouse.url, LOCALE),
    why: "유노미네 온천은 1박 2일 코스가 끝나는 혼구 근처의 온천 지역 세 곳 중 하나입니다.",
  },
  {
    label: "특급 구로시오 티켓",
    ctaLabel: "구로시오 티켓 보기 →",
    url: klookFor(kumanoKuroshioTickets.url, LOCALE),
    why: "신오사카 → 기이타나베는 약 2시간~2시간 20분이며, 열차 도착 시간에 따라 연결되는 버스가 달라집니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "버스 시간과 지도는 데이터가 있으면 확인하기 쉽고, 뷰로도 걸을 때 휴대폰을 챙기라고 안내합니다.",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const thStyle = { fontSize: "0.88rem" } as const;
const tdStyle = { fontSize: "0.86rem" } as const;
const smallStyle = { fontSize: "0.82rem" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function KumanoKodoTourKoPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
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
            구마노 고도 투어 2026: <br />당일 투어와 1박 2일 도보, 가격 비교
          </h1>
          <p className={styles.heroSubtitle}>
            기이 산지에 남은 천 년 된 순례길입니다. 오사카에서 출발해 장시간 버스 투어로 짧게 걸어 볼지, 이틀 동안 본격적으로 걸을지를 정하면 됩니다.
          </p>
          <div className={styles.heroBadges}>
            {[`업데이트 ${monthLabel(updated.iso, LOCALE)}`, "공식 거리, 확인일 표기", "투어 5개 비교", "당일 투어 또는 1박"].map((t) => (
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
            오사카 출발 <strong>구마노 고도 투어</strong>는 약 <strong>10~12시간 45분</strong> 동안 버스로 이동하며 가이드와 함께 구마노의 주요 신사들을 둘러보고 옛길을 짧게 걷는 당일 투어로, Klook에서 <strong>약 US$75부터</strong>입니다. 2일 일정으로 진행되는 프라이빗 가이드 워킹 투어는 약 US$138입니다(Klook 상품 페이지, {PRICE_DATE}. 가격은 날짜에 따라 다름). 하루에 걷는 대표 구간인 <strong>홋신몬오지 → 구마노 혼구 다이샤는 약 7km, 2~3시간</strong>이며 대부분 내리막입니다(다나베시 구마노 투어리즘 뷰로, 확인일 {RECHECKED}). 투어를 이용하면 교통편을 따로 알아볼 필요가 없습니다. 직접 간다면 신오사카 → 기이타나베 열차로 약 2시간, 홋신몬오지까지 버스로 2시간 30분이 걸려 당일 왕복은 어렵습니다. 나카헤치 전 구간인 다키지리오지 → 혼구는 <strong>이틀간 약 38km</strong>이며, 짐은 야마토 운수(크기에 따라 ¥940~¥2,510)나 KUMANO TRAVEL에서 예약하는 숙소 간 짐 배송 서비스로 먼저 보낼 수 있습니다. 투어 소요 시간과 교통은 Klook, 뷰로, 와카야마현 관광 사이트 기준이며 확인일은 {OWN}입니다.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>오사카 출발 당일 투어</p>
                <p className={styles.verdictStatValue}>10~12시간 45분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>대표 반나절 코스</p>
                <p className={styles.verdictStatValue}>약 7km, 2~3시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>다키지리오지 → 혼구</p>
                <p className={styles.verdictStatValue}>약 38km, 이틀</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>신오사카 → 기이타나베</p>
                <p className={styles.verdictStatValue}>약 2시간~2시간 20분</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 간사이 여행 중이라면 신사이바시에서 출발하는 구마노 산잔 당일 투어를 예약하세요. 걷는 것이 여행의 목적이라면 다나베에서 출발해 이틀을 잡으세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                구마노 산잔 당일 투어 →
              </KlookLink>
              <KlookLink href={klookFor(kumanoSanzanPilgrimageTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                종일 순례 투어 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>하루 일정</span>
          <h2 className={styles.sectionTitle}>구마노 고도 순례길은 하루 만에 걸을 수 있나요?</h2>
          <p className={styles.bodyText}>
            일부 구간이라면 가능합니다. 뷰로는 홋신몬오지 → 구마노 혼구 다이샤를 반나절에 걷기 좋은 코스로 소개하며, 약 7km를 2~3시간에 걷고 대부분 내리막입니다. 와카야마현 코스 페이지에서는 6.9km, 휴식 없이 약 2시간 30분으로 나와 있습니다. 구마노 산잔 투어 후기에서 언급되는 코스도 이 구간이므로, 걷기가 목적이라면 예약 전에 일정을 읽어 보세요.
          </p>
          <p className={styles.bodyText}>
            투어 없이 오사카에서 당일 왕복은 어렵습니다. 구로시오와 홋신몬오지행 버스로 편도 약 4시간 30분~5시간이 걸리고, 와카야마현이 인용하는 2024년 4월 시간표 기준으로 혼구에서 기이타나베 방향 막차는 16:40에 출발했습니다. 전날 다나베에서 묵으면 다키지리오지 → 지카쓰유오지를 하루에 걷고 버스로 돌아올 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            더 긴 여행 일정에 넣는다면 <Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">일본 14일 여행 일정(영어)</Link>의 오사카 여유일에 맞고, 오사카의 다른 볼거리는 <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en">오사카 가볼 만한 곳 가이드(영어)</Link>에 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어 비교</span>
          <h2 className={styles.sectionTitle}>어떤 구마노 고도 투어를 예약해야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하루에 3대 신사를 모두 보려면 구마노 산잔 투어를 고르세요. 걷기보다 나치 폭포 관람이 더 중요하다면 나치·하야타마 버스 투어를, 이미 구마노 지역에 있고 길에서 가이드의 안내를 받고 싶다면 프라이빗 투어를 고르세요. 이 투어들은 모두 교토나 시라하마에서 출발하지 않습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["투어", "출발지", "소요 시간", "방문지", "참고", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={thStyle}>
                        <KlookLink href={klookFor(row.tour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.name}
                        </KlookLink>
                      </td>
                      <td style={tdStyle}>{row.from}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.stops}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>{OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            이 표는 검색 결과에 표시된 상품 정보를 바탕으로 했기 때문에 모든 항목이 나와 있지는 않습니다. 구마노 산잔 상품은 코스가 3개인 하나의 투어이므로 패키지에서 구마노를 선택하세요. 공개된 09:30 출발은 아와지시마 코스의 예시이며, 운영사는 1년에 두 번 시간을 바꾸므로 여행 날짜의 출발 시간을 확인하세요. 현재 가격, 정확한 집합 장소, 패키지 포함 사항은 각 상품 페이지에서 확인하세요.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            확인일 {PRICE_DATE} · Klook 최저 요금: 구마노 산잔 당일 투어 약 US$75~86, 종일 순례 투어 약 US$113, 프라이빗 워킹 투어(2일 일정, 2~3명) 약 US$138. 가격은 날짜와 통화에 따라 다릅니다 · 출처: 위 표에 링크한 klook.com 상품 페이지.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              구마노 산잔 투어 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              나치·하야타마 버스 투어 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              프라이빗 워킹 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>코스</span>
          <h2 className={styles.sectionTitle}>구마노 고도 나카헤치는 얼마나 힘든가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            중급에서 상급입니다. 다나베시 구마노 투어리즘 뷰로는 주요 두 구간을 5점 중 4점으로 평가합니다. 5점은 경험자를 위한 난이도로, 가파르고 험한 길을 장시간 걷는 코스입니다. 홋신몬오지에서 출발하는 반나절 코스는 2점입니다. 거리보다 오르막과 걷는 시간을 기준으로 고르세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["구간", "거리", "걷는 시간", "누적 오르막 / 내리막 고도", "난이도(1~5)", "참고", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((row) => (
                    <tr key={row.section}>
                      <td className={styles.tdProvider} style={thStyle}>{row.section}</td>
                      <td style={tdStyle}>{row.distance}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.climb}</td>
                      <td style={tdStyle}>{row.rating}</td>
                      <td style={tdStyle}>{row.note}</td>
                      <td style={smallStyle}>tb-kumano.jp, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            공식 수치는 페이지마다 다릅니다. 뷰로는 다키지리오지 → 혼구를 한 페이지에서는 약 38km, 추천 2일 코스에서는 약 40km로 안내하고, 와카야마현 코스 페이지도 약 40km입니다. 난이도 페이지에는 건강한 사람이 짐 없이 좋은 날씨에 휴식 없이 걸었을 때의 더 짧은 시간(예: 쓰기자쿠라오지 → 혼구 6.5시간)이 나와 있습니다. 이 가이드에서는 일정을 세우기에 더 알맞도록 구간 페이지의 더 긴 소요 시간을 기준으로 삼았습니다. 난이도는 뷰로의 주관적인 기준입니다. 와카야마현 코스 페이지에는 이와가미 고개의 우회로와 최근 통행 재개 안내도 있으므로, 걷기 전에 길 상태를 확인하세요.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            확인일 {RECHECKED}(홋신몬오지 → 혼구, 약 7km, 2~3시간) · https://www.tb-kumano.jp/en/kumano-kodo/suggested-walks/
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>1박 2일 코스에서는</strong> 와카야마현이 고비로오지 이후의 가파른 오르내리막과 그 뒤로 화장실이 없는 긴 구간을 주의하라고 안내합니다. 쓰기자쿠라오지와 혼구 사이에는 식당이 없으므로 숙소에 도시락을 부탁하세요. 길에서 접하는 자연수는 수질 검사를 거치지 않았으므로 출발 전에 물병을 채우세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>당일 또는 1박</span>
          <h2 className={styles.sectionTitle}>당일 투어와 1박 2일 트레킹, 어느 쪽이 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            구마노 고도가 간사이 여행 중 한 곳이라면 당일 투어가 좋습니다. 걷는 것이 목적이라면 1박이 좋습니다. 버스 투어로는 걷는 시간이 짧기 때문입니다. 뷰로는 1박 2일 코스에서는 지카쓰유에서 묵고, 출발 전날에는 다나베(오사카나 교토에서 온다면 다카하라)에서 묵기를 권합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "오사카 출발 당일 투어", "1박 2일 도보"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.point}>
                      <td className={styles.tdProvider} style={thStyle}>{row.point}</td>
                      <td style={tdStyle}>{row.day}</td>
                      <td style={tdStyle}>{row.stay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>계획 없이 1박을 하고 싶다면?</strong> Klook에는 호텔 1박이 포함된 버스 투어도 있습니다. 2일 고야산 투어는 고야산과 구마노 고도, 나치 폭포를 함께 둘러보며 도레토레 시장 점심과 호텔 식사가 포함됩니다. 2일 시라하마 투어에서는 산단베키와 센조지키 해안도 둘러보고 다이몬자카를 걷습니다. 둘 다 이틀 동안 걷는 하이킹은 아니므로 상품 페이지에서 걷는 시간을 확인하세요. 세 번째 상품인 혼구·나치 다일 투어는 여행 날짜의 상품 페이지에서 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKoyaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2일 고야산·구마노 투어 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoShirahamaTwoDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              2일 시라하마·나치 투어 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoMultiDayPilgrimage.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              혼구·나치 다일 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가이드</span>
          <h2 className={styles.sectionTitle}>구마노 고도에 가이드가 필요한가요?</h2>
          <p className={styles.bodyText}>
            아니요. 가이드가 필요하다는 공개된 규정은 없고, 뷰로는 혼자 걷는 사람을 위한 코스 안내와 지도를 공개하고 있습니다. 다만 뷰로는 현지 가이드와 함께 걷는 것을 순례길을 가장 잘 즐기는 방법 중 하나로 소개하며, 전국 통역안내사 자격이나 고야산·구마노 지역 가이드 자격을 확인하라고 안내합니다. 걸으면서 역사 설명을 듣고 싶다면 Klook의 프라이빗 가이드 투어가 적합합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKodoPrivateWalk.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              프라이빗 가이드 예약 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 법</span>
          <h2 className={styles.sectionTitle}>오사카에서 구마노 고도까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            특급 구로시오로 기이타나베까지 간 뒤 버스로 갈아타세요. 신오사카 → 기이타나베는 약 2시간~2시간 20분, 다키지리까지 버스로 약 40분입니다. 다키지리와 혼구로 가는 버스는 시라하마에서도 출발하므로 시라하마를 거점으로 삼아도 됩니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["구간", "소요 시간", "참고", "출처와 확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {transportRows.map((row) => (
                    <tr key={row.route}>
                      <td className={styles.tdProvider} style={thStyle}>{row.route}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={tdStyle}>{row.detail}</td>
                      <td style={smallStyle}>{row.source}, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>어떤 승차권을 사야 하나요?</strong> JR 서일본은 구로시오를 <Link href="/ko/guides/transport/kansai-wide-area-pass">간사이 와이드 패스</Link>(성인 ¥12,000, 어린이 ¥6,000, 5일, 지정석은 탑승 전 예약)로 탈 수 있는 특급 열차로 안내하고, 이 패스로 갈 수 있는 여행지로 시라하마를 꼽습니다. 2026년 12월 3일에 확인한 노선도에서도 구로시오 노선은 기이타나베를 지나 신구까지 이어집니다. 일반 <Link href="/ko/guides/attractions/kansai-area-pass">JR 간사이 패스</Link>로는 구로시오를 탈 수 없습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoKuroshioTickets.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              구로시오 티켓 →
            </KlookLink>
            <KlookLink href={klookFor(jrKansaiWideAreaPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              간사이 와이드 패스 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            버스 소요 시간은 어림값이며, 혼구 관련 시간은 혼구 출발 기준입니다. 이 노선에는 JR 버스가 다니지 않습니다. 버스 요금은 여기에 적지 않았으니 운영사 요금표를 확인하세요. 시간표는 2026년 9월 19일에 바뀌었고, 일부 홋신몬오지행 버스는 4~11월에만 운행합니다. 환승 계획을 세우기 전에 뷰로의 버스 페이지에서 최신 시간표를 확인하세요.
          </p>
        </section>

        <BookingEsimCard lead="구마노 고도 코스를 계획하고 있다면, 일본에 도착하기 전에 모바일 데이터를 준비하세요." />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>복장</span>
          <h2 className={styles.sectionTitle}>구마노 고도에서는 무엇을 입어야 하나요?</h2>
          <p className={styles.bodyText}>
            발에 익숙한 튼튼한 신발을 신고, 빨리 마르는 옷을 겹쳐 입으세요. 뷰로는 면 소재를 피하고, 여행 전에 신발을 길들여 두라고 안내합니다. 우비, 접이식 우산, 배낭용 레인 커버를 챙기세요. 여름에는 반바지와 샌들보다 얇은 긴바지와 긴소매 셔츠를 권하며, 진드기 예방에도 도움이 됩니다. 겨울에는 따뜻한 모자와 장갑을, 늦게 끝날 수 있는 날에는 작은 조명을 챙기세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>비</span>
          <h2 className={styles.sectionTitle}>구마노 고도에서 비가 오면 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            비에 대비하고 천천히 걸으세요. 뷰로는 기이반도를 일본에서 비가 가장 많이 내리는 지역 중 하나로 소개하며, 부상은 대부분 돌과 나무뿌리가 있는 길에서 미끄러지거나 넘어지는 사고라고 안내합니다. 오래된 돌계단은 젖으면 특히 미끄러우므로 다이몬자카 같은 돌계단에서는 조심하세요. 악천후에는 걷지 말고, 태풍이 오면 갑작스러운 홍수와 산사태가 일어날 수 있다는 점도 알아 두세요. 여행 날짜의 상품 페이지에서 악천후 시 조건을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>시기</span>
          <h2 className={styles.sectionTitle}>구마노 고도 하이킹은 언제가 가장 좋나요?</h2>
          <p className={styles.bodyText}>
            봄과 가을입니다. 와카야마현 관광 사이트에서 걷기에 가장 인기 있는 계절로 소개하는 시기입니다. 이때는 작은 마을의 숙소가 먼저 만실이 되므로 숙소부터 예약하세요. 나카헤치는 연중 걸을 수 있지만, 고야산과 혼구를 잇는 고헤치 코스는 겨울에 통행이 막힙니다.
          </p>
          <p className={styles.bodyText}>
            <strong>여름:</strong> 뷰로는 6~9월에 더위에 주의하라고 안내하며, 30~40°C라는 예보를 인용합니다. 일찍 출발하고, 물을 넉넉히 챙기고, 노선버스를 이용해 걷는 거리를 줄이세요.{" "}
            <strong>겨울:</strong> 해가 가장 짧은 시기입니다. 혼구 관광 사이트는 10~5월에는 일찍 어두워지고 숲속은 더 빨리 어두워진다고 안내합니다. 뷰로의 안내에는 12월 하순~2월 하순에 영하의 기온과 가끔 내리는 눈에 대한 주의가 있지만, 다른 기사에서는 반도 남부가 온화하다고 설명합니다. 더 추운 쪽을 기준으로 준비하세요. 일부 버스는 운행 횟수가 줄고 일부 숙소는 문을 닫습니다.
          </p>
          <p className={styles.bodyText}>
            계절과 관계없이 뷰로는 일찍 출발해 15:00~17:00 사이에 도착하라고 안내합니다. 대부분의 마을이 계곡에 있어 일찍 어두워지기 때문입니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가족</span>
          <h2 className={styles.sectionTitle}>아이와 함께 구마노 고도를 걸을 수 있나요?</h2>
          <p className={styles.bodyText}>
            짧은 구간이라면 가능합니다. 뷰로는 나이 1살당 약 1km를 기준으로, 어른보다 천천히 걸으라고 안내합니다. 가장 쉬운 곳으로 다이몬자카와 홋신몬오지 → 혼구를 꼽으며, 쓰기자쿠라오지 → 혼구 전 구간은 어린아이와 함께 걷기에 권하지 않습니다. 영유아와 함께라면 훨씬 더 많은 준비가 필요합니다. 유모차에 관한 공식 안내는 없고 뷰로는 길이 험하다고 설명하므로 유모차는 계획에 넣지 마세요. 뷰로의 2022년 기사에 따르면 노선버스는 6세 미만 무료, 6~11세는 반액입니다. 어린이 관련 조건은 여행 날짜의 상품 페이지에서 확인하세요. 10시간 이상의 버스 투어가 아이에게는 더 큰 부담입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>짐</span>
          <h2 className={styles.sectionTitle}>구마노 고도에서 짐을 먼저 보낼 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            네. 다만 당일 운반 서비스는 미리 준비해야 합니다. KUMANO TRAVEL에서 예약한 숙소 사이에서만, 20일 전까지 예약해야 이용할 수 있습니다. 그 밖에는 마지막 숙소로 가방을 보내거나 다나베에 맡기세요. 이 코스의 짐 운반이나 이동 상품은 Klook에 없습니다. 당일 투어라면 오사카 호텔에 짐을 맡기세요. 프라이빗 워킹 투어에는 여행 가방을 가져갈 수 없습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["방법", "요금", "참고", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bagRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider} style={thStyle}>{row.option}</td>
                      <td style={tdStyle}>{row.cost}</td>
                      <td style={tdStyle}>{row.rule}</td>
                      <td style={smallStyle}>tb-kumano.jp, {OWN}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>숙소</span>
          <h2 className={styles.sectionTitle}>구마노 고도를 걸을 때는 어디에 묵어야 하나요?</h2>
          <p className={styles.bodyText}>
            출발 전날에는 다나베에, 혼구에 도착한 뒤에는 와카야마현 코스 페이지가 꼽는 세 지역인 유노미네 온천, 가와유 온천, 와타라세 온천에 묵으세요. 트레킹 도중 숙박할 곳으로는 와카야마현이 지카쓰유·노나카 지역을 안내하며, 쓰기자쿠라오지에 더 가까운 곳에 묵으면 둘째 날의 도보 거리가 짧아진다고 설명합니다. 작은 숙소는 뷰로의 KUMANO TRAVEL 사이트에서 예약할 수 있고, 짐 운반 서비스는 이곳에서 예약한 숙소에서만 이용할 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoWakayamaHotels.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 와카야마 호텔 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoYunomineGuesthouse.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              유노미네 게스트하우스 →
            </KlookLink>
          </div>
          <Stay22Map place="kumanoHongu" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>언제 예약해야 하고, 취소할 수 있나요?</h2>
          <p className={styles.bodyText}>
            당일 투어는 오사카 일정이 정해지면 예약하세요. 투어와 날짜마다 잔여석이 다르기 때문에 정해진 매진 시점은 없습니다. 1박 2일 코스에서 확실한 기한은 20일 전까지인 짐 운반 서비스 예약이며, 봄과 가을에는 작은 마을의 숙소가 실제로 가장 먼저 찹니다.
          </p>
          <p className={styles.bodyText}>
            조건은 상품마다 다릅니다. 나치·하야타마 버스 투어는 24시간 전까지 무료 취소로 표시되어 있고, 최소 인원에 못 미치면 취소될 수 있습니다. 한 페이지에는 출발 14일 전까지 15명, 다른 페이지에는 20명으로 나와 있습니다. 나고야 출발 투어는 무료 취소로 표시되어 있습니다. 그 밖의 상품은 결제 전에 여행 날짜의 조건을 확인하세요. 조건 확인일은 {OWN}입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook에서 날짜 확인 →
            </KlookLink>
            <KlookLink href={klookFor(kumanoNachiNagoyaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              나고야 출발 투어 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="출발 전에"
          heading="구마노 고도와 함께 예약할 것"
          intro="투어나 도보 일정은 준비의 일부일 뿐입니다. 아래는 출발 시간을 정하는 요소들입니다. 여행 날짜의 가격은 상품 페이지에서 확인하세요."
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            투어 없이 간다면 JR 도카이의 <Link href="/guides/transport/ise-kumano-wakayama-area-pass" hrefLang="en" style={redLink}>이세·구마노·와카야마 에어리어 투어리스트 패스(영어)</Link>로 나치와 혼구 버스를 포함해 기이반도를 5일간 돌 수 있고, 난카이의 <Link href="/guides/transport/koyasan-world-heritage-ticket" hrefLang="en" style={redLink}>고야산 세계유산 티켓(영어)</Link>은 오사카에서 고야산까지의 열차와 케이블카 왕복, 고야산 버스 2일 이용을 포함해 난바 출발 ¥3,980입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            구마노로 가는 해안 길에 있는 시라하마에는 동물원, 수족관, 놀이공원을 갖춘 <Link href="/guides/attractions/adventure-world-tickets" hrefLang="en" style={redLink}>어드벤처 월드(영어)</Link>가 있습니다(1일권 ¥5,300).
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 구마노 고도 투어"
          intro="대부분의 여행자가 고르게 될 상품 4개입니다. 여행 날짜의 현재 가격, 집합 장소, 패키지 옵션은 각 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(kumanoSanzanExpressTour, LOCALE, {
              title: "오사카 출발 구마노 산잔 당일 투어(구마노 고도 코스 선택)",
              desc: "신사이바시에서 출발해 혼구, 하야타마, 나치를 돌고 옛길을 가볍게 걷는 약 10시간 일정입니다. 코스가 3개인 하나의 투어이므로 구마노를 선택하세요. 입장료와 식사는 별도입니다",
            }),
            withKlookLocale(kumanoSanzanPilgrimageTour, LOCALE, {
              title: "구마노 고도·구마노 산잔 종일 순례 투어",
              desc: "약 07:00~19:50 사이의 오사카 출발 하루 일정으로, 같은 코스에 출발 시간이 여러 개 있습니다",
            }),
            withKlookLocale(kumanoNachiHayatamaTour, LOCALE, {
              title: "오사카 출발 구마노 나치 다이샤, 나치 폭포, 하야타마 다이샤 당일 투어",
              desc: "07:30~20:15, 12시간 45분 버스 투어로 도시락 점심이 포함됩니다. 돌계단이 많으니 편한 신발을 신으세요. 최소 출발 인원이 있습니다",
            }),
            withKlookLocale(kumanoKodoPrivateWalk, LOCALE, {
              title: "세계유산 구마노 고도 프라이빗 워킹 투어",
              desc: "영어 또는 일본어 프라이빗 가이드와 6시간~2일. 홋신몬오지 → 혼구, 기이카쓰우라역 출발 나치 코스 등의 옵션이 있으며 여행 가방은 가져갈 수 없습니다",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/things-to-do-osaka", title: "오사카 가볼 만한 곳(2026) (영어)" },
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
            { href: "/guides/attractions/arima-onsen-day-trip", title: "아리마 온천 당일치기(2026): 오사카·고베 출발 (영어)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "일본 14일 여행 일정(2026) (영어)" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "일본 10일 여행 일정 2026: 도쿄, 교토, 오사카 (영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>오사카에서 하루에 구마노 3대 신사까지</h2>
            <p className={styles.ctaBannerDesc}>
              가이드 동행 버스 투어로 약 10~12시간 45분 동안 구마노의 신사들을 둘러봅니다. 환승 계획을 세울 필요가 없습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(kumanoSanzanExpressTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                구마노 산잔 투어 보기 →
              </KlookLink>
              <KlookLink href={klookFor(kumanoNachiHayatamaTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                나치 버스 투어 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
