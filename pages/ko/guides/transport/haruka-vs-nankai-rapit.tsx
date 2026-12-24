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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  jrHarukaUrl,
  nankaiRapitUrl,
  jrKansaiAreaPass,
  klookEsim,
  luggageDeliveryCards,
  osakaStayAreas,
  kyotoStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/transport/haruka-vs-nankai-rapit, as of 2026-12-10 (task
// jtk-20261209-TR02). Same sections, table, question sections (6), FAQ (9) and Klook CTAs as the
// English page, in the same order. Every fare, time, date and source is the English page's
// (westjr.co.jp, nankai.co.jp, kansai-airport.or.jp, japanrailpass.net); nothing added.
// Title term: 하루카 라피트 비교 — the comparison as Korean results write it (tripstore.kr
// "간사이 공항 난카이 특급 라피트 공항급행 비교", thejapanode.com/ko and trvlogue.com/ko Kansai
// airport train guides, kr.trip.com/blog/haruka-ticket). Train names follow the site's own
// osaka-airport-transfer / kansai-area-pass: 하루카, 라피트, 간사이 공항, 덴노지, JR 간사이 패스.
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/haruka-vs-nankai-rapit";
const TITLE = "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간";
const H1_LINE = "하루카 라피트 비교 2026:";
const H1_REST = "요금, 소요 시간, 어느 열차를 탈까";
const DESC =
  "하루카 라피트 비교(2026): 간사이 공항에서 교토는 하루카(¥2,700, 약 75분), 난바는 난카이 라피트(¥1,410, 최단 34분). 신오사카, 우메다, JR 패스 규정까지 정리했습니다.";

const CHECKED = dateLabel("2026-11-08", LOCALE);
const FREQ_CHECKED = dateLabel("2026-11-06", LOCALE);
const C01_CHECKED = dateLabel("2026-12-05", LOCALE);
const HARUKA_SRC = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const RAPIT_SRC = "https://www.nankai.co.jp/en_railway/ticket/rapit";

const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const EVERY = "30~40분 간격(9:00~20:00), 그 외 시간은 1시간 간격";
const HARUKA_SEATS = "지정석과 자유석 차량";
const AREA_YES = "자유석 이용 가능, 지정석은 2회까지 이용 가능";

const destinationRows = [
  {
    dest: "추천",
    train: "교토, 신오사카, 우메다, 덴노지는 하루카, 난바는 라피트",
    time: "34~75분",
    fare: "¥1,410~¥2,700",
    freq: "—",
    seats: "—",
    jrPass: "하루카만",
    areaPass: "하루카만",
  },
  { dest: "교토", train: "JR 하루카", time: "약 75분", fare: "¥2,700", freq: EVERY, seats: HARUKA_SEATS, jrPass: "가능", areaPass: AREA_YES },
  { dest: "신오사카", train: "JR 하루카", time: "약 50분", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "가능", areaPass: AREA_YES },
  { dest: "오사카역(우메다)", train: "JR 하루카", time: "약 45분", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "가능", areaPass: AREA_YES },
  { dest: "덴노지", train: "JR 하루카", time: "약 30분", fare: "¥1,600", freq: EVERY, seats: HARUKA_SEATS, jrPass: "가능", areaPass: AREA_YES },
  {
    dest: "난바(도톤보리, 신사이바시)",
    train: "난카이 라피트",
    time: "최단 34분",
    fare: "¥1,410(슈퍼 시트 ¥1,590)",
    freq: "난카이 열차 시간표 참고",
    seats: "전석 지정석",
    jrPass: "불가",
    areaPass: "불가",
  },
];

const questionSections = [
  {
    id: "faster",
    q: "오사카까지 하루카와 라피트 중 어느 쪽이 더 빠른가요?",
    a: "오사카의 어느 지역으로 가는지에 따라 다릅니다. 난바까지는 라피트가 가장 빠르며 최단 34분이 걸립니다(난카이 공항급행은 약 45분). 덴노지, 오사카역(우메다), 신오사카까지는 하루카로 환승 없이 갈 수 있으며 각각 약 30분, 45분, 50분 걸립니다.",
    more: "하루카는 난바에 정차하지 않고 라피트는 우메다나 신오사카까지 가지 않으므로, 중간에 환승하면 시간 절약 효과가 없어집니다. 숙소에서 가장 가까운 역에 정차하는 열차를 고르세요.",
  },
  {
    id: "kyoto",
    q: "간사이 공항에서 교토까지 가장 빠른 열차는 하루카인가요, 라피트인가요?",
    a: "JR 하루카입니다. 간사이 공항에서 교토역까지 환승 없이 약 75분이 걸리며, HARUKA 편도 티켓으로 성인 ¥2,700이고 JR 패스나 JR 간사이 패스로도 탈 수 있습니다. 난카이 라피트는 난바까지만 운행하고 교토에는 가지 않으므로 최소 한 번은 갈아타야 합니다.",
    more: "JR 서일본은 HARUKA 편도 티켓을 일본 국내에서는 살 수 없으며 외국 여권을 소지하고 단기 체류 자격으로 입국하는 여행자용이라고 안내하므로 출국 전에 준비하세요. 이 티켓은 도중 하차가 불가능합니다.",
  },
  {
    id: "airport-express",
    q: "난바까지 난카이 라피트와 공항급행 중 무엇을 타야 하나요?",
    a: "지정석에 앉아 가장 빠르게(최단 34분) 가고 싶다면 라피트를, 특급 요금을 내고 싶지 않다면 난카이 공항급행을 타세요. 공항급행은 일반 승차권만 있으면 되고 약 45분 걸립니다.",
    more: "라피트는 기본 운임 외에 레귤러 시트 ¥700, 슈퍼 시트 ¥910의 특급 요금을 추가로 내야 하며, 난카이의 라피트 디지털 티켓은 이를 합쳐 ¥1,410(슈퍼 시트 ¥1,590)입니다. 두 열차 모두 간사이 공항과 난바 사이를 운행하며 JR 패스로는 탈 수 없습니다.",
  },
  {
    id: "cheaper",
    q: "하루카와 라피트 중 어느 쪽이 더 저렴한가요?",
    a: "외국인 여행자용 할인 티켓 기준으로는 라피트가 더 저렴합니다. 난카이의 라피트 디지털 티켓으로 난바까지 ¥1,410이고, JR 서일본의 HARUKA 편도 티켓은 덴노지까지 ¥1,600, 오사카역이나 신오사카까지 ¥1,900입니다. JR 패스나 JR 간사이 패스가 있다면 하루카 이용 시 별도의 티켓을 구매할 필요가 없습니다.",
    more: "JR 서일본은 HARUKA 편도 티켓 요금이 2026년 11월 1일 이후 판매분부터 바뀌었다고 안내하므로, 이전에 작성된 가이드에는 변경 전 요금이 표시되어 있습니다. 두 티켓은 도착역이 다르므로 안내된 요금만 비교하지 말고 숙소까지 드는 교통비를 기준으로 비교하세요.",
  },
  {
    id: "jr-pass",
    q: "하루카는 JR 패스로 탈 수 있나요?",
    a: "네. 하루카는 JR 서일본의 특급 열차이며, JAPAN RAIL PASS 공식 사이트는 패스로 특급 열차를 탈 수 있다고 안내합니다. 라피트는 민영 철도인 난카이가 운행하므로 JR 패스로는 탈 수 없습니다.",
    more: "JR 서일본의 JR 간사이 패스로도 하루카 자유석을 이용할 수 있으며, 지정석은 2회까지 이용할 수 있습니다. 간사이공항역 매표소는 오전 5:30~오후 11:00에 운영합니다.",
  },
  {
    id: "rapit-seats",
    q: "라피트는 좌석을 예약해야 하나요?",
    a: "네. 라피트는 전석 지정석이므로 승객마다 운임에 더해 특정 열차의 특급권이 필요합니다. 난카이의 라피트 디지털 티켓은 이 둘을 합친 티켓으로, 선택한 날짜 하루에 이용합니다.",
    more: "사용하지 않은 난카이 디지털 티켓은 열차 출발 5분 전까지 온라인 시스템에서 환불할 수 있습니다. 레귤러 시트는 1~4호차, 슈퍼 시트는 5~6호차이며 도착 시각은 같습니다.",
  },
];

const faqItems: FaqItem[] = [
  ...questionSections.map((s) => ({ q: s.q, a: s.a })),
  {
    q: "하루카는 난바에 정차하나요?",
    a: "아니요. 하루카는 간사이 공항에서 덴노지, 오사카역, 신오사카, 교토로 운행합니다. 난바까지는 난카이 라피트가 최단 34분으로 가장 빠른 열차입니다.",
  },
  {
    q: "HARUKA 편도 티켓을 간사이 공항에서 살 수 있나요?",
    a: "아니요. JR 서일본은 HARUKA 편도 티켓을 일본 국내에서 판매하지 않는다고 안내합니다. 출국 전에 구매하고, 일본에서 여권을 제시해 수령하거나 활성화하세요. 난카이 라피트 디지털 티켓은 이용 날짜를 지정해 온라인으로 구매할 수 있습니다.",
  },
  {
    q: "ICOCA & HARUKA 세트는 아직 판매하나요?",
    a: `${CHECKED}에 확인한 JR 서일본의 영어 티켓 페이지는 외국인 여행자용 하루카 할인 티켓으로 HARUKA 편도 티켓을 안내하며, ICOCA & HARUKA 세트는 없습니다. ICOCA 카드는 간사이공항역 자동발매기에서 따로 사야 하며, JR 서일본은 신용카드로는 살 수 없다고 안내합니다.`,
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "JR 하루카 공항 특급 티켓",
    ctaLabel: "하루카 티켓 보기 →",
    url: HARUKA_URL,
    why: "교토, 신오사카, 우메다, 덴노지로 갈 때 필요합니다. JR 서일본의 하루카 할인 티켓은 일본 국내에서 팔지 않으므로 출국 전에 준비해야 합니다.",
  },
  {
    label: "난카이 특급 라피트 티켓",
    ctaLabel: "라피트 티켓 보기 →",
    url: RAPIT_URL,
    why: "난바, 도톤보리, 신사이바시로 갈 때 필요합니다. 라피트는 전석 지정석이므로 열차를 정해 티켓을 사 두면 도착 후 줄을 서지 않아도 됩니다.",
  },
  {
    label: "JR 간사이 패스(1~4일)",
    ctaLabel: "JR 간사이 패스 보기 →",
    url: klookFor(jrKansaiAreaPass.url, LOCALE),
    why: "JR로 교토, 나라, 히메지에도 간다면 가격을 비교해 볼 만합니다. JR 서일본의 이 패스로 공항에서 하루카 자유석을 탈 수 있습니다.",
  },
  {
    label: "난바 호텔",
    ctaLabel: "클룩에서 난바 호텔 보기 →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "라피트가 난바까지 운행하므로 이곳에 묵으면 장거리 비행 뒤 갈아탈 필요가 없습니다.",
  },
  {
    label: "우메다(오사카역) 주변 호텔",
    ctaLabel: "클룩에서 우메다 호텔 보기 →",
    url: klookFor(osakaStayAreas[0].url, LOCALE),
    why: "하루카는 오사카역에 정차하며, 간사이 공항에서 환승 없이 약 45분 걸립니다.",
  },
  {
    label: "교토역 주변 호텔",
    ctaLabel: "클룩에서 교토역 호텔 보기 →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    why: "하루카는 교토역까지 운행하며, 공항에서 환승 없이 약 75분 걸립니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "승강장 번호, 티켓 QR 코드, 호텔 지도를 모두 휴대폰으로 확인합니다. 출국 전에 설치하면 세관을 통과하자마자 사용할 수 있습니다.",
  },
  withKlookLocale(luggageDeliveryCards.harukaVsRapit, LOCALE, {
    label: "수하물 배송(오사카, 교토 호텔 ⇔ 간사이 공항)",
    ctaLabel: "호텔 → 간사이 공항 배송 보기 →",
    why: "하루카나 라피트를 이용하더라도 승강장에서 호텔까지는 직접 짐을 옮겨야 합니다. 오사카나 교토의 호텔에서 캐리어를 보내면 간사이 공항에서 받을 수 있으며, 호텔이 대상인지는 상품 페이지에서 확인하세요.",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "일본 수하물 배송 가이드(영어) →" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "하루카 라피트 비교" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoHarukaVsNankaiRapitPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            라피트는 난바로, 하루카는 덴노지, 우메다, 신오사카, 교토로 갑니다. 숙소 위치에 따라 이용할 열차를 고르면 됩니다.
          </p>
          <div className={styles.heroBadges}>
            {[`요금 ${CHECKED} 확인`, "목적지별 비교", "JR 패스 규정"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>교토는 하루카, 난바는 난카이 라피트를 타세요.</strong> JR 하루카는 간사이 공항에서 교토까지 환승 없이 약 75분이 걸리며 JR
          서일본의 HARUKA 편도 티켓으로 ¥2,700이고, 난카이 라피트는 난카이의 라피트 디지털 티켓으로 ¥1,410에 난바까지 최단 34분이
          걸립니다. <strong>신오사카와 우메다(오사카역)</strong>까지도 하루카로 환승 없이 갈 수 있으며, 각각 약 50분과 45분이 걸리고 요금은 어느 쪽이든
          ¥1,900입니다. JR 패스로 하루카는 탈 수 있지만 라피트는 탈 수 없습니다. 성인 요금은 {C01_CHECKED} JR 서일본과 난카이에서 다시
          확인했고, 소요 시간은 간사이 공항과 난카이 기준입니다({CHECKED} 확인).
        </p>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>난바, 신사이바시</p>
                <p className={styles.verdictStatValue}>라피트(최단 34분, ¥1,410)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>우메다, 신오사카</p>
                <p className={styles.verdictStatValue}>하루카(45~50분, ¥1,900)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>교토</p>
                <p className={styles.verdictStatValue}>하루카(75분, ¥2,700)</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              요금이 ¥1,210인 JR 간사이공항 쾌속, 리무진 버스, 전용 차량, 이타미 공항은{" "}
              <Link href="/ko/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>간사이 공항에서 오사카 가는 법</Link>에서
              비교합니다. 막차 이후 도착, 0:15 심야 버스,{" "}
              <Link href="/ko/guides/transport/osaka-airport-transfer#by-destination" style={{ fontWeight: 600 }}>간사이 공항에서 오사카</Link>까지
              가는 전용 차량도 같은 페이지에 있습니다. 교토로 바로 간다면 하루카, 리무진 버스, 합승 셔틀을{" "}
              <Link href="/guides/transport/kansai-airport-to-kyoto" style={{ fontWeight: 600 }}>간사이 공항에서 교토 가는 법(영어)</Link>에서
              비교하세요.
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>목적지별</span>
          <h2 className={styles.sectionTitle}>하루카와 라피트 목적지별 비교</h2>
          <p className={styles.bodyText}>
            표에 나오는 각 역에는 두 열차 중 하나만 환승 없이 가므로, 숙소에서 가장 가까운 역을 찾으면 어느 열차를 타야 할지 알 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", textAlign: "left", fontSize: "0.8rem", paddingTop: "0.5rem" }}>
                  {CHECKED} 확인. 외국인 여행자용 할인 티켓 기준 성인 편도 요금입니다.
                </caption>
                <thead>
                  <tr>
                    {["간사이 공항에서", "직행 열차", "소요 시간", "성인 편도", "운행 간격", "좌석", "JR 패스", "JR 간사이 패스"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{row.train}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freq}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                      <td>{row.jrPass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.areaPass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            하루카 요금은 JR 서일본의 HARUKA 편도 티켓으로, 외국 여권을 소지하고 단기 체류 자격으로 입국하는 여행자용이며 2026년 11월
            1일 이후 판매분부터 요금이 바뀌었습니다. 라피트 요금은 난카이의 라피트 디지털 티켓(레귤러 시트, 괄호 안의 요금은 슈퍼 시트 기준)입니다.
            하루카 소요 시간과 운행 간격은 간사이 공항(운행 간격은 {FREQ_CHECKED} 확인), 라피트 소요 시간은 난카이, 패스 적용 범위는 JR
            서일본과 JAPAN RAIL PASS 공식 사이트 기준입니다. JR 서일본의 티켓 페이지에는 ICOCA &amp; HARUKA 세트가 없으며, 현재 외국인
            여행자용 하루카 할인 티켓은 HARUKA 편도 티켓이고 ICOCA 카드는 역에서 따로 삽니다. 하루카 정상 요금과 난카이 일반 운임은 확인한 페이지에 공개되어 있지 않아 기재하지 않았습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-12-05 · {HARUKA_SRC} · {RAPIT_SRC} · https://www.nankai.co.jp/en_railway/access-timetable
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 하루카 티켓 보기 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩에서 라피트 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {questionSections.map((s) => (
          <section key={s.id} className={styles.bodySection}>
            <h2 className={styles.sectionTitle}>{s.q}</h2>
            <p className={styles.bodyText}>{s.a}</p>
            <p className={styles.bodyText}>{s.more}</p>
            {s.id === "jr-pass" && (
              <p className={styles.bodyText}>
                같은 기간에 JR로 교토, 나라, 히메지에도 간다면{" "}
                <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>와 개별 승차권 요금을
                비교하세요. 시내에서는 두 공항 열차 모두{" "}
                <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>오사카 메트로 1일권</Link>으로 탈 수 없으며, 이
                승차권은 오사카 메트로로 갈아탄 뒤부터 사용합니다.
              </p>
            )}
            {s.id === "kyoto" && (
              <p className={styles.bodyText}>
                하루카가 교토역까지 운행하기 때문에{" "}
                <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>교토 숙소 지역 가이드(영어)</Link>는 짧은
                일정이라면 교토역 주변부터 소개합니다. 두 도시에 나눠 묵는다면{" "}
                <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" style={linkStyle}>오사카·교토 3일 일정(영어)</Link>에 두 도시를 여행하는 일정을 일차별로 정리했습니다. 교토에 도착하는 날이라면 1일권{" "}
                <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>가 교토까지의 하루카 편도와
                같은 ¥2,700이며 하루카도 탈 수 있습니다. 5일 중 기노사키 온천이나 오카야마까지 간다면 하루카 지정석도 포함된{" "}
                <Link href="/ko/guides/transport/kansai-wide-area-pass" style={linkStyle}>간사이 와이드 패스</Link>(5일 ¥12,000)를 보세요. 교토역에서 주요 관광지까지 가는 열차나 버스, ¥230 버스 요금은{" "}
                <Link href="/guides/transport/kyoto-transportation" style={linkStyle}>교토 교통 가이드(영어)</Link>에 있습니다.
              </p>
            )}
            {s.id === "faster" && (
              <p className={styles.bodyText}>
                아직 숙소를 예약하지 않았다면{" "}
                <Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>오사카 숙소 지역 가이드(영어)</Link>에서 난바,
                우메다, 덴노지와 각 지역으로 가는 공항 열차를 비교할 수 있습니다. 승강장 번호와 QR 티켓을 도착 직후 휴대폰으로 확인하려면,
                한국 통신사 로밍과 eSIM의 7일 비용을 비교한{" "}
                <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 이심 추천</Link>을 보고 출국 전에 준비하세요.
              </p>
            )}
          </section>
        ))}

        <KlookTripPrep
          label="도착 전 예약"
          heading="간사이 공항 도착 전에 무엇을 예약해야 하나요?"
          intro="열차를 정했다면 도착 당일 편하게 이동하려면 다음 상품을 미리 예약하세요. 특히 하루카 할인 티켓은 일본에 도착한 뒤에는 살 수 없습니다."
          items={tripPrep}
        />

        <BookingEsimCard lead="간사이 공항에 도착하나요? 출국 전에 모바일 데이터를 준비하세요." />

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>결론</span>
          <h2 className={styles.sectionTitle}>하루카와 라피트, 어느 쪽을 타야 하나요?</h2>
          <p className={styles.verdictText}>
            두 열차는 오사카의 서로 다른 지역으로 운행하므로 목적지에 맞춰 고르면 됩니다. <strong>난바</strong>와 오사카
            남부라면 <strong>난카이 라피트</strong>가 직행 열차이고 할인 티켓도 더 저렴합니다. 도착 다음 날 시내 관광은 JR이 포함되지 않는 <Link href="/ko/guides/attractions/osaka-attractions-pass" style={linkStyle}>오사카 주유패스</Link>(1일권 ¥3,500, 메트로·사철 무제한 + 41곳 무료 입장)로 다닐 수 있습니다.
          </p>
          <p className={styles.verdictText}>
            <strong>덴노지, 우메다, 신오사카, 교토</strong>로 가거나 JR 패스, JR 간사이 패스가 있다면 <strong>JR 하루카</strong>로
            갈아타지 않고 갈 수 있습니다. 숙소에서 가까운 역에 정차하는 열차를 고르세요.
          </p>
        </section>

        <EsimCtaBottom />

        <HotelStayBlock city="osaka" areas={["namba", "tennoji", "umeda"]} />
        <HotelStayBlock city="kyoto" />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
            { href: "/ko/guides/transport/osaka-airport-transfer", title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 일본 여행에 살 만할까" },
            { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>간사이 공항 열차 예매하기</h2>
            <p className={styles.ctaBannerDesc}>
              출국 전에 하루카나 라피트를 예매하고, 간사이 공항에 도착하면 바로 승강장으로 가세요.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={HARUKA_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                하루카 예매 →
              </KlookLink>
              <KlookLink href={RAPIT_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                라피트 예매 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
