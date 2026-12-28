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
import { kyotoArrivalShinkansenPrep, shinkansenTokyoKyoto, tokyoToKyotoTripPrep } from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ShinkansenWhereToBuy, { JbtButton } from "../../../../components/ShinkansenWhereToBuy";

// Mirrors the English page (/guides/transport/tokyo-to-kyoto) section by section as of
// 2026-12-01 (task jtk-20261201-TR02): same sections, tables, FAQ (8) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 도쿄 교토 신칸센 — the phrase Korean results use for this route (ekitan.com/ko
// "도쿄에서 교토 신칸센 요금 및 티켓 예약 방법", shinkansen-ticket.com/ko, japan-bullettrain.com/ko).

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-to-kyoto";
const TITLE = "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법";
const H1 = "도쿄에서 교토 가는 법 2026: 도쿄 교토 신칸센 가격, 소요 시간, 가장 싼 방법";
const DESC =
  "도쿄 교토 신칸센: 노조미 지정석 ¥13,970, 약 2시간 15분. 야간버스는 ¥2,500부터, JR 패스는 왕복만으로는 이득이 아닙니다.";

const CHECKED = dateLabel("2026-11-07", LOCALE);

const NOZOMI_RESERVED = "¥13,970";
const HIKARI_RESERVED = "¥13,650";
const NON_RESERVED = "¥13,320";
const NOZOMI_GREEN = "¥18,840";
const HIKARI_GREEN = "¥18,520";
const NOZOMI_TICKET = "¥4,960";
const BUS_FROM = "¥2,500";
const ROUND_TRIP_NOZOMI = "¥27,940";
const ROUND_TRIP_HIKARI = "¥27,300";

const SMARTEX_SOURCE = `smartEX 요금표(2025년 4월 1일 기준), ${CHECKED} 확인`;

const SHINKANSEN_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const JR_PASS_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1264855&k_site=https%3A%2F%2Fwww.klook.com%2Factivity%2F1420-7-day-whole-japan-rail-pass-jr-pass%2F",
  LOCALE,
);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const optionsTable = [
  {
    option: "노조미 신칸센",
    time: "약 2시간 15분",
    price: `지정석 ${NOZOMI_RESERVED}`,
    best: "대부분의 여행자. 가장 빠른 열차이고 히카리보다 ¥320밖에 비싸지 않습니다",
    source: `소요 시간: JR 도카이 투어즈. 요금: ${SMARTEX_SOURCE}`,
  },
  {
    option: "히카리 신칸센",
    time: "약 2시간 40분",
    price: `지정석 ${HIKARI_RESERVED}`,
    best: "추가 요금 없이 탈 수 있는 JR 패스 소지자",
    source: `소요 시간: JR 도카이 투어즈. 요금: ${SMARTEX_SOURCE}`,
  },
  {
    option: "고다마 신칸센",
    time: "약 3시간 40분",
    price: `지정석 ${HIKARI_RESERVED}`,
    best: "고를 이유가 거의 없습니다. 요금은 히카리와 같지만 1시간 더 걸립니다",
    source: `소요 시간: JR 도카이 투어즈. 요금: ${SMARTEX_SOURCE}`,
  },
  {
    option: "야간버스, 4열 좌석(세이슌 에코 드림)",
    time: "약 7~8시간",
    price: "¥3,300~¥12,500, 한정 판매 슈퍼 도쿠와리 요금은 ¥2,500~¥2,900",
    best: "가장 저렴하고 호텔 1박 비용도 아낄 수 있습니다",
    source: `요금: 서일본 JR 버스, ${CHECKED} 확인. 소요 시간: JR 버스 간토 시각표(2025년 4월 1일 개정)`,
  },
  {
    option: "야간버스, 3열 좌석(그랜드 드림)",
    time: "약 7~8시간",
    price: "¥5,000~¥14,500, 한정 판매 도쿠와리 요금은 ¥4,400~¥14,000",
    best: "야간 이동 시 더 넓은 좌석을 원하는 여행자",
    source: `요금: 서일본 JR 버스, ${CHECKED} 확인. 소요 시간: JR 버스 간토 시각표(2025년 4월 1일 개정)`,
  },
];

const seatTable = [
  { seat: "자유석", nozomi: NON_RESERVED, hikari: NON_RESERVED, note: "좌석이 보장되지 않습니다" },
  { seat: "일반실 지정석", nozomi: NOZOMI_RESERVED, hikari: HIKARI_RESERVED, note: "예매한 열차에 지정된 좌석" },
  { seat: "그린카", nozomi: NOZOMI_GREEN, hikari: HIKARI_GREEN, note: "지정석만 있으며 좌석이 더 넓습니다" },
];

const passTable = [
  { days: "7일", agent: "¥53,000", site: "¥50,000" },
  { days: "14일", agent: "¥84,000", site: "¥80,000" },
  { days: "21일", agent: "¥105,000", site: "¥100,000" },
];

const nozomiAllReservedPeriods = [
  "2026년 11월 21~23일",
  "2026년 12월 25일~2027년 1월 5일",
  "2027년 1월 9~11일",
  "2027년 3월 20~22일",
];

const faqItems: FaqItem[] = [
  {
    q: "도쿄에서 교토까지 가장 싸게 가는 방법은 무엇인가요?",
    a: `야간 고속버스입니다. 서일본 JR 버스는 4열 좌석 세이슌 에코 드림의 한정 판매 슈퍼 도쿠와리 요금을 ¥2,500~¥2,900, 같은 버스의 일반 요금을 날짜에 따라 ¥3,300~¥12,500으로 안내합니다. ${CHECKED}에 확인했습니다. 저렴한 요금은 수량이 한정되어 있고 구매 후에는 변경할 수 없습니다.`,
  },
  {
    q: "교토행 신칸센에 JR 패스를 쓸 수 있나요?",
    a: `네, 히카리와 고다마는 추가 요금 없이 탈 수 있습니다. 패스만으로는 노조미를 탈 수 없습니다. 패스 소지자는 전용 티켓을 사면 노조미를 탈 수 있으며, 도쿄–교토 구간은 ${NOZOMI_TICKET}이고 탈 때마다 1장이 필요하며 일본 안에서만 살 수 있습니다.`,
  },
  {
    q: "도쿄에서 교토까지 신칸센은 얼마나 걸리나요?",
    a: "JR 도카이 투어즈에 따르면 노조미 약 2시간 15분, 히카리 약 2시간 40분, 고다마 약 3시간 40분입니다. 세 열차 모두 같은 도카이도 신칸센을 달리며 환승이 없습니다.",
  },
  {
    q: "노조미가 히카리보다 빠른가요?",
    a: `네, 정차역이 적어 약 25분 빠릅니다. smartEX의 지정석 요금은 노조미 ${NOZOMI_RESERVED}, 히카리 ${HIKARI_RESERVED}으로 ¥320 차이입니다. 노조미는 전용 티켓 없이는 JR 패스로 탈 수 없습니다.`,
  },
  {
    q: "도쿄에서 교토까지 야간버스를 탈 수 있나요?",
    a: "네. JR 버스 간토와 서일본 JR 버스가 운행하는 드림 버스가 밤에 도쿄역을 출발해 다음 날 이른 아침 교토역 가라스마 쪽에 도착합니다. 2025년 4월 1일 개정 시간표에 따르면 도쿄–교토는 약 7~8시간이 걸리고 도착 시각은 05:16~07:02입니다. 운행 시각은 바뀔 수 있으므로 예약 전에 이용 날짜의 시각을 확인하세요.",
  },
  {
    q: "해외 발급 신용카드로 신칸센 티켓을 살 수 있나요?",
    a: "네, smartEX에서 살 수 있으며 일본 안팎에서 모두 예매할 수 있습니다. Visa, Mastercard, JCB, American Express, Diners Club, Discover를 사용할 수 있습니다. 카드가 3-D 시큐어를 지원해야 하고, 체크카드나 선불카드는 카드사가 거절할 수 있습니다. 카드사에서 해외 결제 수수료를 부과할 수 있습니다.",
  },
  {
    q: "도쿄–교토 신칸센은 얼마나 미리 예매할 수 있나요?",
    a: "smartEX는 승차일 1년 전 오전 5:30부터 출발 4분 전까지 좌석을 판매합니다. JR 패스 소지자는 열차 출발 1개월 전 오전 10:00부터 좌석을 지정할 수 있습니다.",
  },
  {
    q: "도쿄–교토 신칸센 요금이 오르나요?",
    a: "노조미 지정석은 오릅니다. JR 도카이와 JR 서일본은 2026년 10월 16일, 2027년 7월 1일 이후 구매분부터 도쿄–교토 지정석 요금을 ¥700 올린다고 발표했습니다. 자유석 요금은 바뀌지 않습니다. 그린카 요금은 2027년 12월 15일 이후 승차하는 열차부터 오릅니다.",
  },
];

const kyotoArrivalItems = [
  withKlookLocale(kyotoArrivalShinkansenPrep[0], LOCALE, {
    label: "교토역 주변 호텔",
    ctaLabel: "클룩에서 교토역 호텔 보기 →",
    why: "신칸센이 이 역에 정차하므로 열차에서 내린 뒤 몇 분 안에 짐을 맡길 수 있습니다.",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[1], LOCALE, {
    label: "시조가와라마치 주변 호텔",
    ctaLabel: "클룩에서 시조가와라마치 호텔 보기 →",
    why: "이른 열차보다 저녁 식사와 기온 산책을 중시한다면 이 지역에 숙소를 잡는 편이 좋습니다.",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[2], LOCALE, {
    label: "교토 주요 명소 일일 버스 투어",
    ctaLabel: "교토 버스 투어 보기 →",
    why: "금각사(킨카쿠지), 후시미이나리, 아라시야마는 시내에서 서로 멀리 떨어져 있으므로 가이드 투어를 이용하면 이동 방법을 하나하나 알아볼 필요가 없습니다.",
  }),
  withKlookLocale(kyotoArrivalShinkansenPrep[3], LOCALE, {
    label: "교토·나라 당일 투어(기요미즈데라, 후시미이나리, 나라 공원)",
    ctaLabel: "교토·나라 투어 보기 →",
    why: "기요미즈데라, 후시미이나리, 나라 공원을 한 번의 가이드 투어 예약으로 둘러봅니다. 교토에 도착한 다음 날의 첫 일정으로 적합합니다.",
  }),
];

const tripPrepItems = [
  withKlookLocale(tokyoToKyotoTripPrep[0], LOCALE, {
    label: "도쿄 → 교토 신칸센 티켓",
    ctaLabel: "도쿄 → 교토 티켓 보기 →",
    why: "날짜와 좌석 등급별로 판매하므로 출발 전에 열차를 고르고 후지산이 보이는 E석도 정해 둘 수 있습니다.",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[1], LOCALE, {
    label: "교토역 주변 호텔",
    ctaLabel: "클룩에서 교토역 호텔 보기 →",
    why: "신칸센과 야간버스가 모두 교토역에 도착하므로 몇 분 안에 짐을 맡길 수 있습니다.",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[2], LOCALE, {
    label: "시조가와라마치 주변 호텔",
    ctaLabel: "클룩에서 시조가와라마치 호텔 보기 →",
    why: "이른 열차보다 저녁 식사와 기온 산책을 중시한다면 이 지역에 숙소를 잡는 편이 좋습니다.",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[3], LOCALE, {
    label: "교토 후시미이나리 신사 소규모 그룹 워킹 투어",
    ctaLabel: "후시미이나리 워킹 투어 보기 →",
    why: "교토역에서 JR로 금방 갈 수 있으므로 도착 시간에 맞춰 넣기 가장 쉬운 반나절 가이드 투어입니다.",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[4], LOCALE, {
    label: "아라시야마 대나무숲 이른 아침 워킹 투어",
    ctaLabel: "아라시야마 워킹 투어 보기 →",
    why: "이른 아침에 시작하므로 교토에 도착하는 날이 아니라 다음 날처럼 하루를 온전히 쓰는 날의 아침으로 예약하세요.",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[5], LOCALE, {
    label: "교토 주요 명소 일일 버스 투어",
    ctaLabel: "교토 버스 투어 보기 →",
    why: "금각사(킨카쿠지), 후시미이나리, 아라시야마는 시내에서 서로 멀리 떨어져 있으므로 가이드 투어를 이용하면 이동 방법을 하나하나 알아볼 필요가 없습니다.",
  }),
  withKlookLocale(tokyoToKyotoTripPrep[6], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "교토역에 내리는 순간부터 실시간 지도와 QR 티켓을 쓰려면 모바일 데이터가 필요합니다.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄에서 교토 가는 법" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoToKyotoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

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
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            어떤 열차와 좌석을 예매할지, 언제 예매할지, 교토에 도착하기 전에 무엇을 준비할지 정리합니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "확인일을 적은 JR·버스 요금", "후지산이 보이는 좌석", "함께 예약할 것"].map((t) => (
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
            <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.55)", fontWeight: 600 }}>도쿄 → 교토</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 빠른 방법</p>
                <p className={styles.verdictStatValue}>노조미, 약 2시간 15분, {NOZOMI_RESERVED}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 싼 방법</p>
                <p className={styles.verdictStatValue}>야간버스, {BUS_FROM}부터</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR 패스</p>
                <p className={styles.verdictStatValue}>7일권 ¥53,000, 왕복만으로는 이득이 아님</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>도쿄에서 교토</strong>까지는 노조미 신칸센으로 <strong>약 2시간 15분</strong>이 걸리고, JR의 smartEX에서
              편도 지정석은 <strong>{NOZOMI_RESERVED}</strong>입니다(성인, 평상시, {CHECKED} 확인). 가장 싼 방법은 야간
              고속버스로, 서일본 JR 버스의 한정 판매 최저 요금 기준 <strong>{BUS_FROM}부터</strong>입니다. 7일권 JR 패스는
              해외 여행사에서 <strong>¥53,000</strong>이므로, smartEX 기준 {ROUND_TRIP_NOZOMI}인 도쿄–교토 왕복만으로는
              이득이 아닙니다. 이 페이지는 도쿄에서 교토로 가는 여정을 다룹니다. 교토역에서 도쿄로 돌아가는 열차는{" "}
              <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
                교토 도쿄 신칸센
              </Link>{" "}
              가이드를 참고하세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                도쿄 → 교토 티켓 보기 →
              </KlookLink>
              <JbtButton route="tokyoKyoto" locale="ko" />
              <KlookLink href={JR_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 JR 패스 가격 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="신칸센과 함께 예약"
          heading="신칸센과 함께 예약하면 좋은 교토 호텔과 투어"
          intro="신칸센은 교토역에 도착합니다. 도착한 뒤 묵을 호텔과 시내 곳곳에 흩어진 명소를 둘러볼 가이드 투어는 신칸센을 예매할 때 함께 정해 두세요."
          items={kyotoArrivalItems}
        />

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>도쿄에서 교토까지 가장 좋은 방법은 무엇인가요?</h2>
          <p className={styles.bodyText}>
            대부분의 여행자에게는 노조미 지정석을 추천합니다. 가장 빠른 열차이고 환승이 없으며 히카리보다 ¥320밖에 비싸지 않습니다.
            JR 패스가 있다면 히카리를, 편한 잠보다 요금 절약이 중요하다면 야간버스를 이용하세요. 모든 가격은 성인 1명 편도
            기준이며 {CHECKED}에 확인했습니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["이동 수단", "소요 시간", "가격", "추천 대상", "출처와 확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {optionsTable.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td className={styles.ftEsim}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.tdBestFor}>{row.best}</td>
                      <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            가격은 바뀔 수 있으므로 구매 전에 확인하세요. 재래선 열차와 렌터카는 이 구간의 운영사 공식 수치를 확인할 수
            없어 표에 넣지 않았습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>신칸센 요금</span>
          <h2 className={styles.sectionTitle}>도쿄 교토 신칸센 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            smartEX 기준 지정석 요금은 노조미 <strong>{NOZOMI_RESERVED}</strong>, 히카리와 고다마{" "}
            <strong>{HIKARI_RESERVED}</strong>입니다. 지정석과 그린카는 비수기에 ¥200 저렴하고, 성수기에는 ¥200, 최성수기에는
            ¥400 비쌉니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["좌석", "노조미", "히카리·고다마", "내용"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seatTable.map((row) => (
                    <tr key={row.seat}>
                      <td className={styles.tdProvider}>{row.seat}</td>
                      <td className={styles.tdPrice}>{row.nozomi}</td>
                      <td className={styles.tdPrice}>{row.hikari}</td>
                      <td className={styles.tdBestFor}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            성인, 편도, 평상시 기준. 출처: {SMARTEX_SOURCE}.
          </p>
          <p className={styles.bodyText}>
            역 매표소에서 사면 조금 더 비쌉니다.{" "}
            <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              도쿄 오사카 신칸센
            </Link>
            의 경우 JR이 안내하는 노조미 지정석 요금은 ¥14,720으로 smartEX의 ¥14,520보다 비싸므로, 교토까지도 약 ¥200 더
            든다고 보면 됩니다. JR은 도쿄–교토 구간의 역 구매 요금을 요금표로 공개하지 않으므로 여기에는 적지 않았습니다.
          </p>
          <p className={styles.bodyText}>
            <strong>2027년에 요금이 바뀝니다.</strong> JR 도카이와 JR 서일본은 2026년 10월 16일, 2027년 7월 1일 이후
            구매분부터 도쿄–교토 노조미 지정석 요금을 ¥700 올린다고 발표했습니다. 자유석은 그대로이고, 그린카 요금은
            2027년 12월 15일 이후 승차하는 열차부터 오릅니다.
          </p>
          <p className={styles.bodyText}>
            <strong>smartEX와 해외 발급 카드.</strong> smartEX에서는 Visa, Mastercard, JCB, American Express, Diners Club,
            Discover를 사용할 수 있고 일본 밖에서도 예매할 수 있습니다. 카드가 3-D 시큐어를 지원해야 하며, 체크카드나
            선불카드로는 결제가 거절될 수 있습니다. 카드 등록이 안 된다면 클룩에서도 같은 구간의 신칸센 티켓을 날짜와 좌석 등급별로 판매합니다.
            신칸센 가이드의{" "}
            <Link href="/guides/transport/shinkansen-guide" style={linkStyle}>
              신칸센 티켓 구매 방법(영어)
            </Link>{" "}
            표에서 smartEX, 역 매표소, 클룩, JR 패스를 결제 수단, 좌석 선택, 환불 기준으로 비교했습니다.
          </p>
          <p className={styles.bodyText}>
            더 멀리 가나요?{" "}
            <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              도쿄 오사카 신칸센 가이드
            </Link>
            에서 오사카까지의 정보를,{" "}
            <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              교토 도쿄 신칸센 가이드
            </Link>
            에서 돌아오는 열차를 다룹니다. 교토보다 가까운 나고야까지라면{" "}
            <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>
              도쿄 나고야 신칸센
            </Link>
            (노조미 최단 1시간 33분)을 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 열차와 좌석 고르기 →
            </KlookLink>
          </div>
          <ShinkansenWhereToBuy route="tokyoKyoto" locale="ko" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>도쿄 교토 신칸센은 좌석을 예매해야 하나요?</h2>
          <p className={styles.bodyText}>
            대부분의 날에는 필수가 아니지만 예매를 권합니다. 2026년 11월 13일 클룩의 노선 페이지에는 06:00부터 21:31까지
            433편이 표시되어 있어 다음 열차를 오래 기다릴 일은 드뭅니다. 지정석은 {NOZOMI_RESERVED}으로 노조미 자유석보다
            ¥650만 비싸고, JR 도카이도 좌석을 확실히 확보하려면 지정석을 예매하라고 안내합니다.
          </p>
          <p className={styles.bodyText}>
            아래 날짜에는 노조미 자유석을 이용할 수 없습니다. 노조미 전 차량이 지정석이 되고, 히카리와 고다마에서만 자유석 차량이 운영되는데
            JR 도카이는 이 자유석이 매우 혼잡할 수 있다고 안내합니다. {CHECKED} 확인:
          </p>
          <ul className={styles.bodyList}>
            {nozomiAllReservedPeriods.map((period) => (
              <li key={period}><strong>{period}</strong></li>
            ))}
          </ul>
          <p className={styles.bodyText}>
            그 밖의 날에는 자유석 차량이 노조미 1~2호차, 히카리 1~5호차, 고다마 1~6호차와 13~16호차이며, JR 도카이는 바뀔
            수 있다고 안내합니다. 큰 짐이 있으면 특대 수하물 공간이 딸린 지정석이 필요하며,{" "}
            <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>
              교토 도쿄 신칸센 가이드
            </Link>
            에서 설명합니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 패스 규정</span>
          <h2 className={styles.sectionTitle}>JR 패스로 노조미를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            패스만으로는 탈 수 없습니다. JR은 노조미와 미즈호는 어떤 좌석도 패스만으로는 이용할 수 없다고 안내하므로, 패스로 탈
            수 있는 히카리나 고다마를 이용하세요. 이 열차들은 좌석 지정에도 추가 요금이 없습니다.
          </p>
          <p className={styles.bodyText}>
            노조미를 타고 싶다면 패스 소지자용 전용 티켓을 사세요. 도쿄 또는 시나가와–교토는{" "}
            <strong>{NOZOMI_TICKET}</strong>으로 그린카, 지정석, 자유석 모두 같은 가격이며 탈 때마다 1장이 필요합니다.
            승차 1개월 전부터 판매하며 일본 안에서만, JR 발매기와 매표소, 일부 여행사에서 살 수 있습니다. {CHECKED} 확인.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>패스 계산</span>
          <h2 className={styles.sectionTitle}>도쿄–교토만 간다면 JR 패스가 이득인가요?</h2>
          <p className={styles.bodyText}>
            아니요, 도쿄–교토 왕복만으로는 이득이 아닙니다. smartEX 지정석 2장은 노조미 {ROUND_TRIP_NOZOMI}, 히카리{" "}
            {ROUND_TRIP_HIKARI}으로 가장 저렴한 패스보다 훨씬 쌉니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["일반실 패스", "해외 여행사", "공식 웹사이트"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {passTable.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.tdProvider}>{row.days}</td>
                      <td className={styles.tdPrice}>{row.agent}</td>
                      <td className={styles.tdPrice}>{row.site}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            성인 가격, japanrailpass.net에서 {CHECKED} 확인. 해외 여행사 가격은 교환권 기준입니다.
          </p>
          <p className={styles.bodyText}>
            같은 주에 히로시마나 가나자와까지 가는 등 열차 이동이 훨씬 많아지면 패스가 더 저렴해지기 시작합니다.{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={linkStyle}>
              JR 패스 가이드
            </Link>
            에서 내 일정으로 몇 회 이상 이용하면 더 저렴한지 계산할 수 있습니다.
          </p>
          <KlookLink
            href={JR_PASS_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-flex" }}
          >
            클룩에서 JR 패스 구매하기 →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>저렴한 방법</span>
          <h2 className={styles.sectionTitle}>도쿄에서 교토까지 가장 싸게 가는 방법은?</h2>
          <p className={styles.bodyText}>
            야간 고속버스로 <strong>{BUS_FROM}부터</strong>입니다. 서일본 JR 버스의 4열 좌석 세이슌 에코 드림의 슈퍼
            도쿠와리 요금입니다. 이 할인 요금 좌석은 한정되어 있고 성인만 이용할 수 있으며 구매 후에는 변경할 수
            없습니다. 같은 버스의 일반 요금은 날짜에 따라 ¥3,300~¥12,500입니다.
          </p>
          <ul className={styles.bodyList}>
            <li><strong>운행사:</strong> JR 버스 간토와 서일본 JR 버스, 고속버스넷에서 판매</li>
            <li><strong>좌석:</strong> 세이슌 에코 드림은 4열, 그랜드 드림은 3열로 ¥5,000부터(한정 판매 요금은 ¥4,400)</li>
            <li><strong>주간 버스:</strong> 서일본 JR 버스 안내 기준 ¥2,700부터</li>
            <li><strong>예매 시작:</strong> 보통 승차 1개월 1일 전 10:00부터</li>
          </ul>
          <p className={styles.bodyText}>
            2025년 4월 1일 개정 JR 버스 간토 시각표에서 버스는 21:50~23:20에 도쿄역을 출발해 약 7~8시간 뒤인 05:16~07:02에
            교토역 가라스마 출구 쪽에 도착합니다. 그렇게 이른 시간에는 호텔 체크인이 어려울 가능성이 높으므로 짐을 맡길 곳을
            미리 정해 두세요. 요금은 {CHECKED}에 서일본 JR 버스에서 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>차창 풍경</span>
          <h2 className={styles.sectionTitle}>신칸센에서 후지산은 어느 쪽에서 보이나요?</h2>
          <p className={styles.bodyText}>
            도쿄에서 교토로 갈 때는 오른쪽입니다. JR 도카이는{" "}
            <strong>일반실은 E석, 그린카는 D석</strong>을 고르라고 안내하며, 후지산 안내 페이지에서도 진행 방향 오른쪽에서 후지산이 보인다고 안내합니다.
            JR 도카이는 날씨에 따라 후지산이 보이지 않을 수 있다고도 안내합니다. {CHECKED} 확인. 좌석 열(A~E)을 직접 고르려면
            지정석이 필요하므로 자유석으로는 후지산이 보이는 쪽 좌석을 확보할 수 있다는 보장이 없습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도착 전</span>
          <h2 className={styles.sectionTitle}>교토에 도착하기 전에 무엇을 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            먼저 열차와 도착 후 묵을 호텔, 그다음 시작 시간이 정해진 투어를 예약하세요. 도쿄에서 노조미를 타면 약 2시간 15분 뒤 교토에
            도착하므로 오전에 출발하면 오후를 자유롭게 쓸 수 있습니다. 야간버스로 도착했다면 첫날 오전 일정은 가볍게
            잡으세요.
          </p>
          <p className={styles.bodyText}>
            숙박 지역은{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>
              교토 숙소 지역 가이드(영어)
            </Link>
            를 참고하세요.{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" style={linkStyle}>
              교토 3일 일정(영어)
            </Link>
            에서 명소를 둘러보는 순서를,{" "}
            <Link href="/ko/guides/transport/kyoto-transportation" style={linkStyle}>
              교토 교통 가이드
            </Link>
            에서 버스와 열차를 다룹니다. 교토에서 하루만 보낼 예정인가요? 이 페이지는 이동 수단을 비교하고,{" "}
            <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>
              도쿄에서 교토 당일치기(영어)
            </Link>
            에서 관광 일정을 안내합니다. 두 도시를 5일 동안 여행한다면{" "}
            <Link href="/guides/attractions/japan-5-day-itinerary" style={linkStyle}>
              일본 5일 일정(영어)
            </Link>
            에서 도쿄 3박 후 4일째에 이 열차를 탑니다.
          </p>
        </section>

        <KlookTripPrep
          label="교토 첫날"
          heading="교토 첫날을 위한 예약"
          intro="대부분의 여행에 필요한 순서대로 정리했습니다. 열차, 호텔, 가이드 투어, 그리고 모바일 데이터입니다."
          items={tripPrepItems}
        />

        <HotelStayBlock city="kyoto" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>여행 팁</span>
          <h2 className={styles.sectionTitle}>도쿄–교토 이동 팁</h2>
          <div className={styles.whoForGrid}>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" /><path d="M9 9v.01M9 12v.01M9 15v.01" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>교토역은 출구가 두 방향으로 나뉩니다</p>
              <p className={styles.whoForDesc}>
                JR 야간버스는 가라스마 쪽에 정차하고, 신칸센 개찰구는 하치조 쪽에 있습니다. 짐을 들고 출발하기 전에 호텔이
                어느 쪽에 있는지 확인하세요.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>짐은 먼저 보내기</p>
              <p className={styles.whoForDesc}>
                택배(다큐빈, 宅急便)를 이용해 큰 짐을 하루 전에 도쿄 호텔에서 교토로 보내세요. 가볍게 이동할 수 있고 붐비는
                역에서 캐리어를 끌고 다니지 않아도 됩니다.
              </p>
            </div>
            <div className={styles.whoForCard}>
              <div className={styles.whoForIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
                </svg>
              </div>
              <p className={styles.whoForTitle}>IC 카드로는 신칸센을 탈 수 없습니다</p>
              <p className={styles.whoForDesc}>
                Suica나 PASMO로는 신칸센 요금을 낼 수 없으므로 별도의 신칸센 티켓이 필요합니다. 발매기, 매표소에서 사거나
                출발 전에 온라인으로 예매하세요.
              </p>
            </div>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "도쿄 교토 신칸센 예매 2026: ¥13,970·예약 방법" },
            { href: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "도쿄에서 교토 당일치기: 열차, 비용, 일정(2026, 영어)" },
            { href: "/guides/attractions/japan-5-day-itinerary", title: "일본 5일 일정: 도쿄와 교토, 날짜별 정리(2026, 영어)" },
            { href: "/ko/guides/transport/tokyo-to-osaka-shinkansen", title: "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분" },
            { href: "/ko/guides/transport/kyoto-to-tokyo-shinkansen", title: "교토 도쿄 신칸센 2026: 가격, 소요 시간, 예매 방법" },
            { href: "/guides/transport/tokyo-to-kanazawa", title: "도쿄에서 가나자와(2026): 가가야키 시간, 좌석, 패스 계산(영어)" },
            { href: "/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary", title: "도쿄·교토·오사카 7일 일정(2026)(영어)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "일본 14일 일정(2026): 2주 날짜별 정리(영어)" },
            { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "오사카 출발 교토·나라 당일 투어(2026)(영어)" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 가격, 이득인 경우, 구매 방법" },
            { href: "/guides/transport/shinkansen-guide", title: "신칸센 가이드 2026: 티켓, 패스, 팁(영어)" },
            { href: "/ko/guides/transport/kyoto-transportation", title: "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스" },
            { href: "/guides/transport", title: "일본 교통수단 비교(영어)" },
            { href: "/guides/transport/kyoto-subway-bus-pass", title: "교토 지하철·버스 1일권, 살 만할까?(2026, 영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>일본 철도 여행을 계획 중인가요?</h2>
            <p className={styles.ctaBannerDesc}>
              JR 패스와 개별 승차권을 비교하고, 2026년 가격과 실제 노선 예시로 내 일정에서 패스가 더 저렴한지 확인하세요.
            </p>
            <Link href="/ko/guides/transport/jr-pass-guide" className={styles.ctaBannerBtn}>
              JR 패스 가이드 읽기 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
