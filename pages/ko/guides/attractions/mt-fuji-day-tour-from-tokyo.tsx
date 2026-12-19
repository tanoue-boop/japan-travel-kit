// Mirrors the English page (pages/guides/attractions/mt-fuji-day-tour-from-tokyo.tsx) as of
// 2026-12-14 (task jtk-20261214-TR01): same sections, tables, FAQ, Klook/GetYourGuide blocks in
// the same order. Tour contents and durations are the English page's (Klook listings checked
// 19 Oct 2026); no figure has been added, and no price is quoted because Klook blocks automated
// reads. Title terms: 후지산 투어 and 도쿄 출발 후지산 당일치기 버스투어 (Naver / Google Korea).
// Place names follow the Korean kawaguchiko-day-trip-from-tokyo and hakone-free-pass pages
// (가와구치코, 오시노핫카이, 후지 스바루 라인 5합목, 오와쿠다니, 아시노코).
// No Klook ad id of its own: the spare list was empty on 13 Dec 2026.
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
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import {
  fujiDayTour,
  fujiHakoneDayTour,
  fujiSubaruLineHakoneBusTour,
  fujiHakoneBulletTrainTour,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { gygFujiBusTours, gygFujiFromTokyo } from "../../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/mt-fuji-day-tour-from-tokyo";
const TITLE = "후지산 투어 2026: 도쿄 출발 당일치기 버스투어 비교";
const H1 = "도쿄 출발 후지산 당일치기 버스투어(2026): 어떤 투어를 고르고, 실제로 무엇을 보나";
const DESC =
  "도쿄 출발 후지산 당일치기 버스투어 4가지 비교: 후지산만 도는 투어와 하코네 포함 투어, 후지 스바루 라인 5합목, 가와구치코와 오시노핫카이, 소요 시간(최대 약 11시간), 해외에서 예약하는 법.";
const GYG_SLUG = "ko-mt-fuji-day-tour-from-tokyo";

const CHECKED = dateLabel("2026-10-19", LOCALE);

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const tourFuji = withKlookLocale(fujiDayTour, LOCALE, {
  title: "도쿄 출발 후지산 당일 투어",
  desc: "후지산 5합목, 가와구치코, 오시노핫카이를 도는 하루 버스 투어로, 당일 저녁 도쿄로 돌아옵니다",
});
const tourFujiHakone = withKlookLocale(fujiHakoneDayTour, LOCALE, {
  title: "후지산 + 하코네 당일 투어",
  desc: "후지산 5합목과 하코네의 화산 지대, 아시노코를 하루에 도는 도쿄 출발 투어",
});
const tourSubaruBus = withKlookLocale(fujiSubaruLineHakoneBusTour, LOCALE, {
  title: "후지 스바루 라인 5합목, 아시노코 + 하코네 버스 투어",
  desc: "후지 스바루 라인 5합목과 아시노코 유람선을 하루에 둘러보는 도쿄 출발 그룹 버스 투어",
});
const tourBulletReturn = withKlookLocale(fujiHakoneBulletTrainTour, LOCALE, {
  title: "후지산 + 하코네(신칸센으로 복귀 선택 가능)",
  desc: "같은 5합목과 아시노코 코스이며, 도쿄로 돌아올 때 버스 대신 신칸센을 선택할 수 있습니다",
});

const tourRows = [
  {
    tour: "후지산 5합목, 가와구치코, 오시노핫카이 + 고텐바",
    covers: "5합목에 더해 호수, 샘물이 솟는 마을, 아울렛에 들릅니다",
    length: "종일 투어, 당일 저녁 도쿄 도착",
    url: tourFuji.url,
    best: "하루에 가장 많은 관광지를 보고 싶은 사람",
  },
  {
    tour: "후지산 + 하코네 당일 투어",
    covers: "5합목, 케이블카로 내려오는 오와쿠다니 화산 계곡, 아시노코 유람선",
    length: "상품 페이지 기준 약 11시간",
    best: "하루에 두 지역을 보고 싶은 사람",
    url: tourFujiHakone.url,
  },
  {
    tour: "후지 스바루 라인 5합목, 아시노코 + 하코네 그룹 버스 투어",
    covers: "동일한 후지산 + 하코네 코스를 그룹 버스로 둘러보는 상품",
    length: "도쿄 출발, 하루 종일",
    best: "버스 투어 비용을 절약하고 싶은 여행객",
    url: tourSubaruBus.url,
  },
  {
    tour: "후지산 + 하코네(신칸센으로 복귀)",
    covers: "5합목, 오와쿠다니, 아시노코를 돌고, 돌아올 때 신칸센을 선택할 수 있습니다",
    length: "도쿄 출발, 하루 종일",
    best: "도쿄로 돌아오는 이동 시간을 줄이고 편하게 이동하고 싶은 여행객",
    url: tourBulletReturn.url,
  },
];

const whoFor = [
  {
    title: "이런 경우에는 후지산만 둘러보는 투어를 추천합니다.",
    desc: "후지산이 목적이고 호숫가에서 시간을 보내고 싶은 경우입니다. 5합목, 가와구치코, 오시노핫카이는 산 북쪽에 서로 가까이 모여 있어서, 후지산만 도는 투어는 대부분의 시간을 버스에서 보내는 일정이 아니라 각 관광지에 내려 여유롭게 둘러볼 수 있는 일정입니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18l6-13 5 8 3-4 4 9z" />
        <line x1="2" y1="21" x2="22" y2="21" />
      </svg>
    ),
  },
  {
    title: "이런 경우에는 후지산 + 하코네 투어를 추천합니다.",
    desc: "남는 날이 하루뿐인데 두 지역을 보고 싶은 경우입니다. 후지산 + 하코네 투어에는 오와쿠다니 화산 계곡, 케이블카, 아시노코 유람선이 더해집니다. 표에 실은 상품은 약 11시간이 걸리는 긴 일정이지만 볼거리가 많습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 17s2-3 5-3 4 3 7 3 4-3 4-3" />
        <path d="M5 12l4-7 4 6 2-2 4 5z" />
      </svg>
    ),
  },
  {
    title: "이런 경우에는 투어 대신 자유여행을 추천합니다.",
    desc: "자신의 일정에 맞춰 자유롭게 여행하고 싶고 열차와 버스 환승이 부담되지 않는 경우입니다. 특히 하코네는 하코네 프리패스 한 장으로 순환 코스 전체를 이용할 수 있습니다. 반면 후지산 5합목은 투어나 렌터카 없이 가기가 더 어렵습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "후지산만 볼지, 후지산과 하코네를 함께 볼지 정하세요",
    desc: "투어를 고를 때 가장 중요한 선택이며, 이 선택에 따라 전체 투어 소요 시간이 달라집니다. 후지산만 도는 투어는 산 북쪽에서 시간을 보내고, 후지산 + 하코네 투어는 그중 일부 시간을 하코네의 화산 계곡 관광과 호수 유람선 탑승에 할애합니다. 대신 버스를 타는 시간이 더 길어집니다.",
  },
  {
    title: "방문 예정일의 5합목 상황을 확인하세요",
    desc: `후지 스바루 라인 5합목은 차로 올라갈 수 있는 후지산의 가장 높은 지점으로, 표에 소개된 투어 상품 페이지에는 해발 2,300m로 안내되어 있습니다. 정상이 아니라 전망대와 상점이 모인 곳입니다. 후지산의 공식 등산 기간은 9월 10일에 끝나고, 5합목 위쪽의 등산로는 겨울에 폐쇄됩니다. 확인일 ${CHECKED}.`,
  },
  {
    title: "후지산이 보일지는 날씨에 달려 있다는 점을 알아 두세요",
    desc: "후지산이 보인다고 보장하는 투어는 없습니다. 후지산은 구름에 가려 있는 날이 많고, 기온이 낮고 건조한 시기과 이른 시간대에 더 잘 보이는 편입니다. 투어는 날씨와 관계없이 출발하므로, 후지산 정상 전망뿐만 아니라 다른 관광지도 고려해 투어 날짜를 예약하세요.",
  },
  {
    title: "날짜를 선택하고, 예약과 카드 결제가 편리한 사이트를 이용하세요",
    desc: "버스 투어는 날짜별 좌석 수가 정해져 있어 인기 있는 날짜부터 매진됩니다. Klook은 예약 절차가 간편하고 해외 발급 카드로 결제할 수 있습니다. 일본 투어 회사의 자체 예약 페이지 중에는 언어 지원과 카드 결제에 불편함이 있는 사이트가 여럿 있어 이 점이 중요합니다.",
  },
  {
    title: "집합 장소까지 가는 방법을 정해 두세요",
    desc: "도쿄 출발 투어는 대부분 이른 아침 신주쿠나 도쿄역 근처에서 출발합니다. 어느 쪽인지 확인하고, 집합 시간에 맞춰 당일 지하철이나 JR 열차 이용 일정을 계획하세요. 버스 출발 시간을 놓치면 투어에 참가할 수 없습니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "도쿄 출발 후지산 당일치기 투어, 갈 만한가요?",
    a: "여행 일정 중 하루의 여유가 있는 대부분의 여행객에게는 추천할 만합니다. 가장 큰 이유는 개별적으로 이동하기가 생각보다 어렵기 때문입니다. 후지 스바루 라인 5합목은 열차로 갈 수 없어서 혼자 가려면 버스를 갈아타거나 렌터카를 빌려야 하고, 산 주변의 관광지는 서로 떨어져 있습니다. 버스 투어를 이용하면 한 번의 예약으로 이런 이동 문제를 해결할 수 있습니다. 주의할 점은 날씨입니다. 후지산은 구름에 가려 있는 경우가 많고, 후지산이 보인다고 보장하는 투어는 없습니다.",
  },
  {
    q: "후지 스바루 라인 5합목은 어떤 곳인가요?",
    a: `차로 갈 수 있는 후지산의 가장 높은 지점이며, 도쿄 출발 당일 투어는 거의 모두 이곳에 정차합니다. 표에 실은 Klook 상품 페이지는 해발 2,300m라고 안내합니다. 상점과 식당이 있는 전망 명소로, 후지산 정상은 아닙니다. 후지산의 공식 등산 기간은 9월 10일에 끝나고 5합목 위의 등산로는 겨울에 폐쇄되므로, 당일 투어는 등산이 아니라 산 중턱을 방문하는 일정입니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄 출발 후지산 당일 투어는 몇 시간 걸리나요?",
    a: `하루 종일 걸리는 일정으로 생각하면 됩니다. 이 페이지의 후지산 + 하코네 투어는 약 11시간으로 안내되어 있고, 후지산만 도는 투어도 당일 저녁에 도쿄로 돌아옵니다. 출발은 도쿄 시내에서 이른 아침입니다. 일정이 빠듯하다면 당일 투어는 반나절 일정이 아니라 하루를 온전히 할애해야 하는 일정이라는 점을 고려하세요. 소요 시간은 ${CHECKED} 상품 페이지 기준입니다.`,
  },
  {
    q: "후지산만 도는 투어와 후지산 + 하코네 투어 중 어느 쪽이 좋나요?",
    a: "후지산만 도는 투어는 산 북쪽에 머물며 보통 가와구치코와 샘물이 솟는 마을 오시노핫카이에 들르므로, 일정이 비교적 여유롭고 각 관광지에 머무를 시간도 충분합니다. 후지산 + 하코네 투어는 오와쿠다니 화산 계곡, 케이블카, 아시노코 유람선이 더해지지만, 전체 일정과 이동 시간이 모두 더 길어집니다. 여행 일정 중 하루밖에 여유가 없다면 후지산 + 하코네 투어를, 관광지를 적게 방문하더라도 여유롭게 둘러보고 싶다면 후지산만 도는 투어를 고르세요.",
  },
  {
    q: "흐린 날에도 투어에서 후지산을 볼 수 있나요?",
    a: "기대하기 어렵습니다. 후지산 주변은 날씨가 쉽게 바뀌고 구름에 가려 있는 시간이 많으며, 특히 기온이 높고 습한 시기에 그렇습니다. 일반적으로 시원하고 건조한 시기와 이른 시간대에 더 잘 보입니다. 투어는 날씨와 관계없이 출발하므로, 호수, 화산 계곡, 유람선처럼 다른 관광지만으로도 충분히 즐길 수 있는 투어를 고르는 것이 좋습니다.",
  },
  {
    q: "투어 없이 후지산 당일치기를 할 수 있나요?",
    a: "고속버스나 열차로 가와구치코 지역까지는 개별적으로 이동할 수 있고, 운행 기간에는 그곳에서 후지 스바루 라인을 따라 5합목까지 올라가는 버스가 있습니다. 다만 계획이 필요하고 버스 편수가 많지 않으며, 돌아오는 버스 시간을 잘못 맞추면 도쿄로 돌아오지 못할 수 있습니다. 후지산과 하코네 중에서는 하코네가 자유여행으로 가기 더 쉽습니다. 하코네 프리패스 한 장으로 열차, 케이블카, 로프웨이, 버스, 유람선으로 이어지는 순환 코스 전체를 이용할 수 있기 때문입니다.",
  },
  {
    q: "후지산 당일 투어에 JR 패스가 필요한가요?",
    a: "아니요. 도쿄 출발 당일 투어는 버스로 이동하고 교통비가 투어 요금에 포함되어 있어서, 투어 일정 중에는 철도 패스를 사용할 필요가 없습니다. 예외는 도쿄로 돌아올 때 신칸센을 선택할 수 있는 투어로, 이 구간에는 패스를 사용할 수 있을 수도 있습니다. 전체 여행 일정을 고려해 철도 패스를 구매할지 고민 중이라면 JR 패스 가이드(영어)에서 열차를 몇 번 이용해야 패스가 더 경제적인지 계산했습니다.",
  },
  {
    q: "도쿄에서 후지산 당일 투어는 어디서 출발하나요?",
    a: "대부분 이른 아침 신주쿠나 도쿄역 주변에서 출발하며, 정확한 집합 장소는 예약한 상품 페이지에 나와 있습니다. 예약할 때 확인하고 집합 시간에 맞춰 당일 이동 일정을 계획하세요. 버스는 늦은 사람을 기다리지 않습니다. 집합 장소가 도쿄 메트로나 도에이 지하철 노선에 있다면 도쿄 서브웨이 티켓을 사용할 수 있지만, JR에는 사용할 수 없습니다.",
  },
];

const trail: Crumb[] = [
  { href: "/ko/guides/attractions", label: "일본 관광지 입장권" },
  { label: "도쿄 출발 후지산 투어" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoMtFujiDayTourPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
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
            모든 투어가 후지 스바루 라인 5합목에 들릅니다. 투어마다 다른 점은 나머지 시간을 후지산 주변에서 보내는지 하코네에서 보내는지, 그리고 버스 이동 시간을 어느 정도까지 감수할 수 있는지입니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "후지산만 vs 후지산 + 하코네", "5합목은 어떤 곳인가요?"].map((t) => (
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
            <span className={styles.verdictLabel}>핵심 요약</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>소요 시간</p>
                <p className={styles.verdictStatValue}>최대 약 11시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>주요 방문지</p>
                <p className={styles.verdictStatValue}>후지 스바루 라인 5합목</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>출발</p>
                <p className={styles.verdictStatValue}>이른 아침, 도쿄 시내</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>후지산 전망</p>
                <p className={styles.verdictStatValue}>보장되지 않음</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 여행 일정 중 하루밖에 여유가 없다면 후지산 + 하코네 투어로 두 지역을 보세요. 관광지를 적게 방문하더라도 여유롭게 둘러보고 싶다면 가와구치코와 오시노핫카이가 포함된 후지산 투어를 고르세요. 어느 쪽이든 약 11시간이 걸리고 후지산이 구름에 가려 보이지 않을 수 있으므로, 다른 관광지만으로도 충분히 즐길 수 있는 투어를 선택하세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={tourFujiHakone.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                Klook에서 후지산 당일 투어 보기 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygFujiFromTokyo} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>대부분의 여행자가 투어를 이용하는 이유</h2>
          <p className={styles.bodyText}>
            후지산은 도쿄에서 차로 약 2시간 거리지만, 여행객이 주로 찾는 관광지까지는 사실상 열차로 갈 수 없습니다. 5합목에는 역이 없습니다. 후지 스바루 라인은 유료 도로이고, 개별적으로 올라가려면 가와구치코 지역에서 버스를 갈아타야 하며, 늦게 출발하면 버스 운행 시간에 맞추기 어렵습니다. 호수만 볼 생각이라면 고속버스, 후지카이유 열차, 투어를 비교한{" "}
            <Link href="/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={textLink}>도쿄에서 가와구치코 당일치기</Link> 가이드를 보세요. 5합목보다 후지산 기슭에서 롤러코스터를 타는 것이 목적이라면 투어는 필요 없습니다. 입장은 무료이며, 자유이용권과 놀이기구별 이용권 중 어느 쪽이 더 경제적인지는{" "}
            <Link href="/ko/guides/attractions/fuji-q-highland-tickets" style={textLink}>후지큐 하이랜드 티켓</Link> 가이드에서 비교했습니다.
          </p>
          <p className={styles.bodyText}>
            그래서 후지산 주변의 당일 투어 상품은 종류가 많고, 언뜻 보면 서로 비슷해 보입니다. 모든 투어가 5합목에 들릅니다. 다른 점은 나머지 6시간을 어디서 보내는지이며, 이 차이를 기준으로 투어를 선택하면 됩니다.
          </p>
          <p className={styles.bodyText}>
            가와구치코 일대를 여행하는 경우는 다릅니다. 오층탑, 호숫가, 오시노핫카이는 모두 신주쿠에서 직통 열차로 갈 수 있으며,{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={textLink}>후지산 당일치기 자유여행 가이드(영어)</Link>에서 이 경로와 Mt. Fuji Pass 가격, 버스 투어 없이 당일치기 일정을 짜는 방법을 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>도쿄 출발 후지산 당일 투어 4가지</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["투어", "포함 내용", "소요 시간", "추천 대상"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider}>
                        <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.tdLink}>
                          {row.tour}
                        </KlookLink>
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.covers}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.length}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            포함 내용과 소요 시간은 {CHECKED} Klook 상품 페이지의 설명 기준입니다. Klook 요금은 날짜에 따라 바뀌므로 이 페이지에는 요금을 별도로 기재하지 않았습니다. 방문 예정일에 적용되는 요금은 상품 페이지에서 확인하세요.
          </p>
          <Stay22Map place="shinjuku" />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>일정 선택</span>
          <h2 className={styles.sectionTitle}>어떤 여행 일정이 나에게 맞을까요?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            하코네 여행에 가장 관심이 있다면, 하코네는 자유여행으로 둘러보기에도 가장 좋은 곳입니다. 순환 코스가 어떻게 이어지는지는{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en" style={textLink}>하코네 당일치기 가이드(영어)</Link>를, 신주쿠 출발 패스의 가격과 하루만 이용해도 더 경제적인지는{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass" style={textLink}>하코네 프리패스</Link> 가이드를 보세요.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>후지산 당일 투어 예약 방법</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            철도 패스 구매가 필요한지와 일부 투어의 신칸센으로 복귀 옵션을 어떻게 활용할지는{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={textLink}>JR 패스 가이드</Link>와{" "}
            <Link href="/ko/guides/transport/tokyo-transportation" style={textLink}>도쿄 교통 가이드</Link>를 보세요.
          </p>
        </section>

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="위에서 비교한 투어"
          intro="네 가지 투어 모두 도쿄에서 출발해 후지 스바루 라인 5합목에 들릅니다. 상품 페이지를 열어 방문일의 요금과 출발 장소를 확인하세요."
          tours={[tourFujiHakone, tourFuji, tourSubaruBus, tourBulletReturn]}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="GetYourGuide의 후지산 당일 투어"
          intro="그룹 버스 투어는 정해진 날짜에 좌석 수가 정해져 있으므로, 후지산 당일 투어에서 확인할 것은 어느 투어가 가장 좋은지보다 원하는 날짜에 예약 가능한 투어가 있는지입니다. GetYourGuide에는 다른 투어 회사의 상품이 있으니, 위의 네 가지 투어가 모두 매진되었다면 후지산 여행을 포기하기 전에 여기서 찾아보세요."
          listings={[gygFujiFromTokyo, gygFujiBusTours]}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            가와구치코 일대를 자유여행으로 둘러본다면{" "}
            <Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>가와구치코 음악과 숲의 미술관(영어)</Link>은 평일 ¥1,800이며, 가와구치코역에서 순환 버스로 26분 걸립니다.
          </p>
        </section>

        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "후지산이 보이는 가와구치코 료칸(2026): 6곳 (영어)" },
            { href: "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "가와구치코 당일치기 2026: 가는 법, 버스·기차·투어" },
            { href: "/ko/guides/attractions/tokyo-snow-day-trip", title: "도쿄 근교 스키장 당일치기·눈 체험 투어 2026-27" },
            { href: "/ko/guides/attractions/fuji-q-highland-tickets", title: "후지큐 하이랜드 티켓 2026: 자유이용권 가격, 무료 입장" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "도쿄 출발 하코네 당일치기(2026): 시간대별 일정, 비용, 투어 (영어)" },
            { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "도쿄에서 후지산 자유여행 당일치기(2026): 가는 법 (영어)" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 가격, 살 만한지, 구매 방법" },
            { href: "/ko/guides/attractions/shibuya-sky-tickets", title: "시부야 스카이 예약(2026): 티켓 가격, 추천 시간대, 예약 방법" },
            { href: "/ko/guides/attractions/hakone-free-pass", title: "하코네 프리패스 가격 2026: 신주쿠 2·3일권, 살 만할까?" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통 총정리 2026: 도쿄 지하철 패스·스이카, 하루 교통비" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>하루 일정으로 두 지역 둘러보기</h2>
            <p className={styles.ctaBannerDesc}>
              후지산 + 하코네 투어는 후지 스바루 라인 5합목에 오와쿠다니와 아시노코 유람선을 더한 일정입니다. Klook은 예약 절차가 간편하고 해외 발급 카드로 결제할 수 있습니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={tourFujiHakone.url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Klook에서 후지산 당일 투어 보기 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygFujiFromTokyo} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
