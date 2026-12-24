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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriCityCruise,
  osakaAmazingPass,
  osakaPrivateWalkingTour,
  shinsekaiNightFoodTour,
  teamlabBotanicalGardenOsakaTicket,
  teamlabBotanicalTripPrep,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/attractions/teamlab-botanical-garden-osaka-tickets, added 2026-12-01
// (task jtk-20261201-TR01). Mirrors the English page section by section: lead answer, quick answer,
// price, hours, winter, booking rules, rain, trip prep, Osaka vs the two Tokyo venues, access,
// steps, FAQ (5), tour picks, related guides and the closing banner. Every figure, date and source
// is the English page's (teamlab.art exhibition page and FAQ, metronine.osaka, JMA normals, read
// 29 Nov 2026); nothing first-hand. Title term: 팀랩 보태니컬 가든 오사카 — the name osaka-info.jp/ko
// and Korean ticket sellers (waug, interpark) use, with 나가이 식물원 as the venue.
// 7 Dec 2026 (task-jtk-20261207-C01): same change as the English page — question title = H1, price
// and winter-hours tables at the top with a conclusion row, JR Hanwa Line access; teamlab.art re-read
// 7 Dec, figures unchanged.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/teamlab-botanical-garden-osaka-tickets";
const TITLE = "팀랩 보태니컬 가든 오사카 입장료 얼마? 성인 ¥1,800";
const H1 = TITLE;
const DESC =
  "팀랩 보태니컬 가든 오사카 입장료는 성인 ¥1,800, 6~15세 ¥500(현장 +¥200). 겨울 18:00~21:30, 2027/2/1~8 휴원.";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/botanicalgarden/";

const TEAMLAB_URL = klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "결론: 성인 입장권", advance: "¥1,800(변동 요금)", door: "¥2,000, 당일권만, 매진될 수 있음" },
  { ticket: "성인(16세 이상)", advance: "¥1,800", door: "¥2,000(+¥200)" },
  { ticket: "6~15세", advance: "¥500", door: "¥600(+¥100)" },
  { ticket: "장애인 할인", advance: "¥900", door: "¥1,000(+¥100)" },
  { ticket: "미취학 아동", advance: "무료", door: "무료" },
];

const hoursRows = [
  { period: "2026년 11월 9일~2027년 1월 31일(현재)", open: "18:00~21:30", last: "20:30" },
  { period: "2026년 12월 14일, 2027년 1월 18일", open: "휴원", last: "—" },
  { period: "2027년 2월 1~8일", open: "휴원", last: "—" },
  { period: "2027년 2월 9~28일", open: "18:30~21:30", last: "20:30" },
];

const bookingRows = [
  {
    q: "현장에서 입장권을 살 수 있나요?",
    a: "네, 다만 당일 입장권만 팔고 요금이 더 비쌉니다. 현장에서는 성인 ¥200, 어린이와 장애인 할인 입장권은 ¥100이 추가됩니다. 공식 페이지는 현장 입장권이 매진될 수 있다고도 안내하므로, 현장 구매는 대안으로만 생각해 두세요.",
  },
  {
    q: "날짜를 바꿀 수 있나요?",
    a: "공식 사이트에서 산 입장권은 입장권에 적힌 입장일 21:00까지 최대 3회 날짜를 바꿀 수 있습니다. 다른 판매처는 자체 규정을 따르므로 결제 전에 예약 화면의 조건을 확인하세요.",
  },
  {
    q: "취소할 수 있나요?",
    a: "공식 사이트에서 산 입장권은 취소할 수 있고, 예정된 입장일 21:00까지 취소 절차를 완료해야 합니다. 다른 판매처는 역시 자체 규정을 따릅니다.",
  },
  {
    q: "날짜에 따라 요금이 달라지나요?",
    a: "네. teamLab은 변동 요금제를 적용한다고 밝히고 있어 ¥1,800은 고정 요금이 아니라 공식 페이지에 안내된 성인 요금입니다. 방문 날짜의 요금은 결제 화면에서 확인하세요.",
  },
  {
    q: "휴원일은 언제인가요?",
    a: "공식 페이지는 휴원일을 부정기로 안내하며, 2026년 12월 14일, 2027년 1월 18일, 2027년 2월 1~8일에는 휴원합니다. 정기 휴원 요일이 없으므로 요일로 짐작하지 말고 공식 일정표에서 방문 날짜를 확인하세요.",
  },
];

const venueRows = [
  {
    venue: "팀랩 보태니컬 가든 오사카",
    where: "오사카 히가시스미요시구 나가이 식물원",
    indoors: "실외, 실제 운영 중인 식물원 안",
    when: "야간만 운영, 2027년 1월 31일까지 18:00~21:30, 2027년 2월 9일부터 18:30~21:30",
    adult: "¥1,800(변동 요금)",
  },
  {
    venue: "팀랩 플래닛 도쿄",
    where: "도쿄 도요스",
    indoors: "실내, 맨발로 걷고 물에 들어가는 구역 있음",
    when: "낮과 저녁, 30분 단위 지정 시간 입장",
    adult: "¥3,800부터",
  },
  {
    venue: "팀랩 보더리스",
    where: "도쿄 아자부다이 힐스",
    indoors: "실내, 여러 방을 걸어서 둘러보는 미로 구조",
    when: "낮과 저녁, 지정 시간 입장 또는 Flexible Pass",
    adult: "¥3,400부터",
  },
];

const steps = [
  {
    title: "방문 날짜가 휴원일인지 확인하기",
    desc: "가장 먼저 할 일입니다. 공식 페이지는 2026년 12월 14일, 2027년 1월 18일, 2027년 2월 1~8일을 휴원일로 하나씩 공개하므로, 문을 연다고 짐작하지 말고 방문 예정일에 운영하는지 확인하세요.",
  },
  {
    title: "‘평소’ 운영 시간이 아니라 방문 기간의 운영 시간 확인하기",
    desc: "일몰에 맞춰 문을 여는 야간 시설이라 운영 시간이 연중 달라집니다. 2026년 11월 9일부터 2027년 1월 31일까지는 18:00~21:30, 입장 마감 20:30이고, 2027년 2월 9~28일에는 18:30에 엽니다. 방문 시간을 정할 때는 폐장 시간이 아니라 입장 마감 시간을 기준으로 하세요.",
  },
  {
    title: "현장 구매 대신 사전 예매하기",
    desc: "사전 예매 성인 입장권은 ¥1,800, 현장은 ¥2,000이고 어린이는 ¥500과 ¥600입니다. 공식 페이지는 당일 입장권이 매진될 수 있다고도 안내하며, 사전 예매하면 이 걱정이 없습니다.",
  },
  {
    title: "결제 카드와 일정에 맞는 판매처 고르기",
    desc: "공식 티켓 사이트에서 산 입장권은 입장일 21:00까지 최대 3회 날짜를 바꿀 수 있어, 오사카 일정이 아직 정해지지 않았다면 가장 유연합니다. 클룩은 해외 발급 카드로 결제할 수 있고, 입장권만 따로 팔거나 간사이 공항에서 출발하는 JR 하루카 편도 승차권과 묶어서 판매합니다.",
  },
  {
    title: "야간 야외 관람에 맞는 옷차림을 하고 일기예보 확인하기",
    desc: "전시 전체가 실외에 있습니다. teamLab은 계절과 날씨에 맞는 옷을 입으라고 안내하고, FAQ에 따르면 비가 와도 문을 엽니다. 다만 폭풍, 호우, 뇌우 경보가 발령되면 개장이 늦어지거나 문을 닫을 수 있으므로 당일 일기예보를 확인하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "팀랩 보태니컬 가든 오사카 입장료는 얼마인가요?",
    a: `teamLab 공식 페이지 기준 16세 이상 성인 ¥1,800, 6~15세 ¥500이고, 장애인 할인 ¥900, 미취학 아동은 무료입니다. teamLab은 변동 요금제를 적용하므로 날짜에 따라 요금이 달라질 수 있고, 현장에서 사면 성인 ¥200, 어린이 ¥100이 더 비쌉니다. 확인일 ${CHECKED_ISO}.`,
  },
  {
    q: "팀랩 보태니컬 가든 오사카 운영 시간은 어떻게 되나요?",
    a: `2026년 11월 9일부터 2027년 1월 31일까지 운영하는 날은 18:00~21:30이고 입장 마감은 20:30입니다(${CHECKED_ISO} 공식 일정 확인). 2027년 2월 9~28일에는 18:30에 열어 21:30에 닫습니다. 입장 마감 시간이 지나면 입장할 수 없습니다.`,
  },
  {
    q: "팀랩 보태니컬 가든 오사카는 겨울에도 운영하나요?",
    a: "네. 12월과 1월 내내 18:00~21:30에 운영하고, 2027년 2월 9일부터는 18:30~21:30입니다. 예외는 공개된 휴원일인 2026년 12월 14일, 2027년 1월 18일, 2027년 2월 1~8일입니다. 전시가 모두 실외에 있고, 일본 기상청의 1991~2020년 평년값에서 오사카 1월 일 최저기온 평균은 3.0°C이므로 야외에서 1시간 넘게 관람할 수 있도록 따뜻한 옷차림을 준비하세요.",
  },
  {
    q: "팀랩 보태니컬 가든 오사카는 비가 와도 운영하나요?",
    a: `네. teamLab 공식 FAQ는 비가 와도 운영한다고 안내하지만, 현장 상황에 따라 휴원하거나 운영을 일시 중단할 수 있습니다. 폭풍 경보, 호우 경보, 뇌우 주의보가 발령되면 개장이 늦어지거나 문을 닫을 수 있습니다. 확인일 ${CHECKED_ISO}.`,
  },
  {
    q: "팀랩 보태니컬 가든 오사카는 미리 예매해야 하나요?",
    a: "꼭 그렇지는 않습니다. 현장에서 당일 입장권을 팝니다. 하지만 미리 예매하면 성인은 ¥200, 어린이는 ¥100 저렴하고, teamLab 공식 페이지는 현장 입장권이 매진될 수 있다고 안내합니다. 공식 사이트에서 산 입장권은 입장일 21:00까지 최대 3회 날짜를 바꿀 수 있어서, 일찍 예매해도 일정 변경에 큰 부담이 없습니다.",
  },
];

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "오사카 주유패스",
    ctaLabel: "클룩에서 오사카 주유패스 보기 →",
    why: "정원은 야간 시설이고 입장권도 따로 사야 하므로, 입장 전 시간을 계획해 두는 것이 좋습니다. 오사카 주유패스로는 시내 40곳 이상의 시설에 입장하고 그 사이를 메트로로 이동할 수 있으며, 나가이까지 가는 미도스지선도 포함됩니다.",
  },
  {
    label: "난바 주변 호텔",
    ctaLabel: "클룩에서 난바 호텔 보기 →",
    why: "나가이는 미도스지선으로 바로 이어지므로, 난바에 숙소를 잡으면 21:00 이후에도 갈아타지 않고 열차 한 번으로 돌아올 수 있습니다. 오후에는 도톤보리와 구로몬 시장까지 걸어서 갈 수 있습니다.",
  },
  {
    label: "오사카 스카이 비스타 2층 버스 반일 투어",
    ctaLabel: "오사카 버스 투어 보기 →",
    why: "지붕 없는 2층 버스로 도는 반일 투어로, 18:00 개장 전에 여유 있게 끝납니다. 저녁 18:00에 입장할 예정이라면 낮 일정으로 적합합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "입장 게이트에서 QR 코드를 보여 줘야 하고, 밤에 역에서 공원까지 10분을 걸어야 합니다. 호텔을 나서기 전에 모바일 데이터를 준비해 두면 편합니다.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = teamlabBotanicalTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(osakaPrivateWalkingTour, LOCALE, {
    title: "오사카 프라이빗 반일·종일 워킹 투어",
    desc: "영어 또는 일본어 가이드와 함께 난바와 신사이바시 쪽을 원하는 경로로 둘러보는 프라이빗 투어입니다",
  }),
  withKlookLocale(dotonboriCityCruise, LOCALE, {
    title: "오사카 도톤보리 시티 크루즈",
    desc: "다자에몬바시 선착장에서 출발해 글리코 간판 앞을 지나는 20분 크루즈로, 라운지형 좌석이 있고 음료 반입과 반려동물 동반이 가능합니다",
  }),
  withKlookLocale(shinsekaiNightFoodTour, LOCALE, {
    title: "현지 가이드와 함께하는 오사카 신세카이 야간 미식 투어",
    desc: "17:30~20:30에 2~9명이 참가하는 3시간 그룹 투어로, 신세카이 음식점 5곳에서 요리 15가지와 음료 3잔을 맛봅니다. 구시카쓰, 도테야키, 다코야키, 오뎅, 야키토리, 교자, 디저트 다이야키가 나오며 영어로 진행합니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "팀랩 보태니컬 가든 오사카 입장료" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTeamlabBotanicalGardenOsakaPage({ updated }: { updated: PageUpdated }) {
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
            사전 예매 입장료는 성인 ¥1,800, 6~15세 ¥500이고, 2026년 11월 9일부터 2027년 1월 31일까지 18:00~21:30(입장 마감 20:30)에 운영합니다. 가장 가까운 역은 오사카 메트로 미도스지선 나가이역이며, 3번 출구에서 걸어서 약 10분입니다(teamLab, {CHECKED} 확인).
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금", "야간 운영 시간", "플래닛, 보더리스와 비교"].map((t) => (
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
            <strong>팀랩 보태니컬 가든 오사카 입장료는 사전 예매 시 성인(16세 이상) ¥1,800, 6~15세 ¥500</strong>이고, 현장에서는 ¥2,000/¥600이며 당일 입장권만 팔고 매진될 수 있습니다. 겨울에는 2026년 11월 9일부터 2027년 1월 31일까지 <strong>18:00~21:30(입장 마감 20:30)</strong>, 2027년 2월 9일부터 18:30~21:30에 운영합니다. 2026년 12월 14일, 2027년 1월 18일, <strong>2027년 2월 1~8일</strong>은 휴원하며, teamLab은 변동 요금제를 적용하므로 방문 날짜의 요금은 결제 화면에서 확인하세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["입장권", "사전 예매", "현장 구매"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.advance}</td>
                      <td className={styles.tdPrice}>{row.door}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["겨울 기간", "운영 시간", "입장 마감"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row, i) => (
                    <tr key={row.period} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.period}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {CHECKED_ISO}, <a href={OFFICIAL_URL} target="_blank" rel="noopener">{OFFICIAL_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 팀랩 보태니컬 가든 티켓 예매 →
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
                <p className={styles.verdictStatLabel}>성인/어린이</p>
                <p className={styles.verdictStatValue}>¥1,800 / ¥500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>운영 시간(2027년 1월 31일까지)</p>
                <p className={styles.verdictStatValue}>18:00~21:30, 입장 마감 20:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가는 방법</p>
                <p className={styles.verdictStatValue}>나가이역(M26)에서 도보 10분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>현장 구매</p>
                <p className={styles.verdictStatValue}>성인 +¥200, 매진될 수 있음</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 사전 예매가 현장 구매보다 저렴하고, 현장 입장권은 매진될 수 있으므로 미리 예매하세요. 운영 시간은 다른 곳에 나온 시간이 아니라 공식 일정표에서 방문 날짜의 시간을 확인하세요. 이곳은 일몰에 맞춰 문을 열기 때문에 몇 주마다 운영 시간이 바뀝니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                팀랩 보태니컬 가든 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카 입장료는 얼마인가요?</h2>
          <p className={styles.bodyText}>
            성인(16세 이상) ¥1,800, 6~15세 ¥500, 장애인 수첩 소지자 ¥900, 미취학 아동은 무료이며, 당일 현장에서 사면 ¥200 또는 ¥100이 추가됩니다. teamLab은 모든 유료 요금을 변동 요금으로 표시하므로 방문 날짜의 요금은 결제 화면에서 확인하세요. 전체 요금표는 이 페이지 맨 위에 있습니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            요금은 {CHECKED}에 teamLab의 전시 공식 페이지에서 확인했습니다. 같은 페이지에 변동 요금제를 적용한다고 적혀 있어 성인 요금은 날짜에 따라 다를 수 있고, 실제 결제 금액은 결제 화면에서만 확인할 수 있습니다. 현장 구매 요금은 같은 페이지에 안내된 추가 요금(성인 +¥200, 어린이와 장애인 할인 +¥100)을 더한 금액이며, 현장에서는 당일 입장권만 팔고 매진될 수 있다고 같은 페이지에 안내되어 있습니다. 확인한 다른 관광지 요금은{" "}
            <Link href="/ko/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              일본 관광지 입장권 가격표
            </Link>
            에서 볼 수 있습니다.
          </p>
        </section>

        <BookingEsimCard lead="정원 입장권을 예매했다면, 일본에 도착하기 전에 모바일 데이터도 준비하세요." />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>운영 시간</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카 운영 시간은 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            2026년 11월 9일부터 2027년 1월 31일까지 18:00~21:30이고 입장 마감은 20:30입니다. 일몰에 맞춰 문을 여는 야간 시설이라 운영 시간은 기간별로 공개되며, 2027년 2월 9~28일에는 18:30에 엽니다. 기간별 표는 이 페이지 맨 위에 있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            공식 페이지에는 휴원일이 비정기적이라고 안내되어 있고 운영 시간은 계절에 따라 달라진다고 밝힙니다. 2027년 2월 28일 이후 일정은 아직 공개되지 않았으므로 방문 날짜를 일정표에서 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>겨울</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카는 겨울에도 운영하나요?</h2>
          <p className={styles.bodyText}>
            네. 12월과 1월에는 공개된 휴원일인 2026년 12월 14일과 2027년 1월 18일을 빼고 매일 저녁 18:00~21:30에 운영합니다. 겨울철 휴원 기간은 <strong>2027년 2월 1~8일</strong>이고, 2월 9일부터 18:30에 다시 엽니다. 전시가 모두 실외에 있으므로 오사카 겨울 저녁에 야외에서 1시간 넘게 관람할 수 있도록 따뜻한 옷차림을 준비하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 겨울 날짜 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카는 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText}>
            꼭 그렇지는 않습니다. 현장에서 당일 입장권을 팝니다. 하지만 미리 예매하면 더 저렴하고 매진 걱정도 없습니다. 공식 사이트에서 산 입장권은 최대 3회 날짜를 바꿀 수 있어서, 다른 관광지보다 일찍 예매해도 일정 변경에 부담이 적습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["질문", `teamLab 공식 안내(${CHECKED} 확인)`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            입장권을 구매할 수 있는 주요 판매처는 두 곳입니다. 공식 티켓 사이트에서 사면 날짜를 3회 바꿀 수 있고 휴원 안내 메일을 받을 수 있습니다. 클룩은 해외 발급 카드로 결제할 수 있고, 입장권만 따로 팔거나 간사이 공항에서 출발하는 JR 하루카 편도 승차권과 묶어서 판매합니다. 일본에 도착하는 날 저녁에 방문한다면 살펴볼 만합니다.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 티켓 보기 →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              오사카 주유패스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>날씨</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카는 비가 와도 운영하나요?</h2>
          <p className={styles.bodyText}>
            네. teamLab 공식 FAQ는 비가 와도 운영한다고 안내하며, 현장 상황에 따라 휴원하거나 운영을 일시 중단할 수 있다고 덧붙입니다. 기준은 경보입니다. 폭풍 경보, 호우 경보, 뇌우 주의보가 발령되면 개장이 늦어지거나 그날 저녁 문을 닫을 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            알아 둘 점은 두 가지입니다. 첫째, 전시 전체가 지붕 없는 실외에 있어서 문을 열더라도 비 오는 저녁에는 관람 환경이 크게 다릅니다. teamLab은 계절과 날씨에 맞는 옷을 입으라고만 안내합니다. 둘째, 공식 티켓 사이트에서 사면 휴원 안내가 구매할 때 입력한 이메일로 오므로, 시내에서 전시장으로 이동하기 전에 휴원 여부를 확인할 수 있습니다. 날짜를 정해 예매했는데 날씨가 좋지 않을 것으로 예보된다면 현장 구매보다 날짜 변경 기능을 이용하세요.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            우천 규정은 {CHECKED}에 teamLab 공식 FAQ에서 확인했습니다. 겨울에 방문한다면 18:00 이후 오사카의 야외에서 1시간 동안 관람한다는 점을 고려하세요. 일본 기상청의 1991~2020년 평년값에서 1월 일 최저기온 평균은 3.0°C, 월평균 기온은 6.2°C입니다.
          </p>
        </section>

        <KlookTripPrep
          label="같은 날 함께 예약"
          heading="나가이 방문 당일에 함께 예약할 만한 여행 상품은 무엇인가요?"
          intro="이곳은 18:00 전에는 열지 않으므로 입장 전 오후 일정과 관람 후 미도스지선으로 돌아오는 길을 미리 계획해 두세요. 시내 남부의 전시장에 18:00에 입장하는 일정과 함께 이용하기 좋은 상품입니다."
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>보태니컬 가든 오사카, 팀랩 플래닛, 보더리스 비교</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            한 곳만 고른다면 숙박하는 도시를 기준으로 정하세요. 세 곳에서 경험할 수 있는 전시는 서로 다릅니다. 오사카의 전시는 야외에서 밤에만 운영하고 요금이 절반도 안 됩니다. 도쿄의 두 곳은 실내에 있고 낮에도 운영하며, 야외 산책로가 아니라 여러 전시실로 이루어져 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["시설", "위치", "실내/실외", "운영 시간", "성인 요금"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.indoors}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            표의 오사카 정보는 {CHECKED}에 확인했으며, 도쿄 두 곳의 요금은{" "}
            <Link href="/ko/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              팀랩 플래닛 가이드
            </Link>
            와{" "}
            <Link href="/ko/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              팀랩 보더리스 가이드
            </Link>
            에서 각 가이드에 적힌 확인 날짜 기준입니다. 세 곳 모두 날짜에 따라 요금이 달라지므로 각 금액은 최저 요금입니다. 교토로 이동한다면{" "}
            <Link href="/ko/guides/attractions/teamlab-kyoto-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              팀랩 바이오보텍스 교토 입장권 가이드
            </Link>
            에서 교토역에서 걸어서 7분 거리에 있고 9:00~21:00에 운영하는 실내 미술관을 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카는 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            미도스지선 나가이역(M26)에서 내려 3번 출구에서 걸어서 약 10분이며, 오사카 메트로가 공개한 도보 시간입니다. teamLab은 JR 한와선 나가이역에서 도보 12분도 안내합니다({CHECKED_ISO} 확인). JR 한와선은{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link> 이용 구역에
            들어가므로, 간사이 공항에서 하루카로 덴노지에 온 날 패스 유효 기간 안에 들를 수 있습니다. 전시는 시내 남쪽 끝 히가시스미요시구 나가이코엔 1-23, 나가이 공원 안의 나가이 식물원에 있습니다.
          </p>
          <p className={styles.bodyText}>
            미도스지선을 이용하면 저녁에도 편하게 이동할 수 있습니다. 난바, 신사이바시, 우메다가 모두 이 노선에 있어서, 오가는 길 모두 갈아타지 않고 열차 한 번으로 이동할 수 있습니다.{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              오사카 교통 가이드(영어)
            </Link>
            에서 노선과 교통카드 요금을,{" "}
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              오사카 숙소 가이드(영어)
            </Link>
            에서 미도스지선 주변 숙소가 좋은 이유를 정리했습니다. 오후를 난바에서 보낸다면 20분짜리{" "}
            <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              도톤보리 리버크루즈
            </Link>
            가 11:00부터 30분마다 다자에몬바시 선착장에서 출발합니다. 같은 날 간사이 공항에 도착한다면{" "}
            <Link href="/ko/guides/transport/osaka-airport-transfer" style={linkStyle}>
              오사카 공항 교통 가이드
            </Link>
            에서 하루카와 라피트를 비교했습니다. 클룩은 이 입장권을 하루카 편도 승차권과 묶어서 판매하며, 도착하는 날에 맞는 조합입니다.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>팀랩 보태니컬 가든 오사카는 어떻게 예매하나요?</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              팀랩 보태니컬 가든 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="입장 전 오후, 그리고 끝난 뒤의 저녁"
          intro="18:00에 입장하면 그 전에 오사카에서 오후 시간이 통째로 남고, 늦게 입장하면 끝난 뒤 저녁 식사도 필요합니다. 세 상품 모두 입장권과 같은 클룩 계정으로 예약할 수 있습니다."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "팀랩 후쿠오카 입장권 2026: 요금, 운영 시간, 예매(영어)" },
            { href: "/ko/guides/attractions/teamlab-planets-tickets", title: "팀랩 플래닛 예약 2026: 티켓 가격, 운영 시간, 가는 법" },
            { href: "/ko/guides/attractions/teamlab-borderless-tickets", title: "팀랩 보더리스 티켓(2026): 가격, 지정 시간 입장, 구매 경로" },
            { href: "/guides/attractions/things-to-do-osaka", title: "오사카에서 즐길 거리(2026): 패스가 이득인 곳과 아닌 곳(영어)" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "오사카 2일 일정(2026): 날짜별 코스와 예약할 것(영어)" },
            { href: "/ko/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스 혜택 2026: 가격·무료 시설·본전 계산" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "오사카 숙소 2026: 난바, 우메다, USJ 지역 비교(영어)" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 교통 가이드(2026): 지하철, 열차, 교통카드(영어)" },
            { href: "/ko/guides/attractions/japan-attraction-ticket-prices", title: "일본 관광지 입장권 가격 2026: 공식 요금과 예약 규칙" },
            { href: "/guides/attractions", title: "일본에서 즐길 거리 더 보기(영어) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>현장 입장권이 매진되기 전에 예매하세요</h2>
            <p className={styles.ctaBannerDesc}>
              사전 예매 성인 입장권은 ¥1,800, 현장은 ¥2,000이고, teamLab 공식 페이지는 당일 입장권이 매진될 수 있다고 안내합니다. 클룩은 해외 발급 카드로 결제할 수 있고, 입장권만 따로 팔거나 간사이 공항에서 출발하는 JR 하루카 편도 승차권과 묶어서 판매합니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                팀랩 보태니컬 가든 티켓 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
