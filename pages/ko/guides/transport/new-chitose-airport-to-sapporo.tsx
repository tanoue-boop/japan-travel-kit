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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHokkaidoRailPass,
  newChitoseAirportTransfers,
  newChitoseSapporoStayAreas,
  newChitoseSapporoTripPrep,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import EsimQuickLine from "../../../../components/EsimQuickLine";
import ChitoseSkiResortAccess from "../../../../components/ChitoseSkiResortAccess";
import AirportRapidBooking from "../../../../components/AirportRapidBooking";

// Mirrors the English page (/guides/transport/new-chitose-airport-to-sapporo) section by section as
// of 2026-11-28 (task jtk-20261128-TR03): same sections, table, FAQ (5) and Klook CTAs in the same
// order. Every fare, time, date and source is the English page's; nothing is added.
// Title term: 신치토세 공항 삿포로 가는 법 — the phrase Korean results use for this trip
// (sapporo.travel/ko "삿포로에 가기", jeepe.jp/ko, hokkaido-airports.com/ko), with 쾌속 에어포트
// as JR Hokkaido's Korean page and cotaru.co/ko name the train.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/new-chitose-airport-to-sapporo";
// 2026-12-02 (jtk-20261202-C01, CTR): title now leads with "신치토세공항 삿포로 이동" (the phrase
// Korean top results use, e.g. GLTJP's guide) plus the English page's 37 min / ¥1,230. Was
// "신치토세 공항 삿포로 가는 법 2026: 쾌속 에어포트".
// 2026-12-16 (jtk-20261216-C01, CTR): GSC 16 Nov-13 Dec 436 impressions, 5 clicks, position 9.0; on page one
// for "삿포로 쾌속 에어포트 예약" (20, 9.2), "jr 쾌속 에어포트 예약" (20, 9.3), "삿포로 쾌속 에어포트 가격"
// (6, 7.5). Title change 2 of 2 (was "신치토세공항 삿포로 이동 2026: JR 37분 ¥1,230"). Fare ¥1,230 and the
// u-seat ¥1,000 (ticketless ¥800) re-read on JR Hokkaido's pages on 16 Dec 2026 (see AirportRapidBooking).
const TITLE = "신치토세공항 삿포로 쾌속 에어포트 예약·가격 ¥1,230";
const H1 = "신치토세공항 삿포로 쾌속 에어포트 예약·가격 ¥1,230: 37분, U시트 +¥1,000 (2026)";
const DESC =
  "신치토세공항 삿포로 쾌속 에어포트 예약·가격: 자유석 ¥1,230 예약 불필요(IC카드), U시트 +¥1,000(티켓리스 ¥800), 37분.";

const CHECKED = dateLabel("2026-11-28", LOCALE);
const FARE_CHECKED = dateLabel("2026-12-16", LOCALE);
const JRP_CHECKED = dateLabel("2026-11-03", LOCALE);

const JR_AIRPORT_URL = "https://www.jrhokkaido.co.jp/airport/";
const JR_EN_URL = "https://www.jrhokkaido.co.jp/global/english/travel/airport.html";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const BUS_URL = "https://www.chuo-bus.co.jp/feature/airport";
const HOKUTO_URL = "https://www.hokto.co.jp/sapporo-chitose/";
const RENEWAL_URL = "https://www.hokto.co.jp/information/49138/";
const TAXI_URL = "https://www.hokto.co.jp/hire-chitose/";
const CTS_BUS_URL = "https://www.hokkaido-airports.com/en/new-chitose/access/bus/";

const TRANSFERS_URL = klookFor(newChitoseAirportTransfers.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

type ModeRow = { mode: string; time: string; fare: string; service: string; snow: string; bags: string };

const modeRows: ModeRow[] = [
  {
    mode: "대부분의 여행객에게 추천: JR 쾌속 에어포트",
    time: "삿포로까지 37분(특별쾌속은 최단 33분)",
    fare: "¥1,230, U시트 지정석 이용 시 ¥2,230",
    service: "9:00~16:00 1시간에 6편, 공항 출발 첫차 6:38, 막차 23:21",
    snow: "도로 교통 정체의 영향을 받지 않습니다. JR 열차 운행이 중단되면 JR 홋카이도 공항 안내 페이지에서 대체 이동 방법을 확인할 수 있습니다",
    bags: "최대 2개, 1개당 세 변의 합 250cm, 30kg까지. 직접 들고 열차에 탑승해야 합니다",
  },
  {
    mode: "공항버스(호쿠토 교통, 홋카이도 주오버스)",
    time: "삿포로역 앞까지 약 70분, 도중에 스스키노와 오도리 정차",
    fare: "¥1,500(어린이 ¥750)",
    service: "국내선 터미널 출발 8:40~22:55, 약 10~20분 간격. 2026년 12월 11일부터 하루 83편",
    snow: "일반 차량과 같은 도로를 이용합니다. 운영사는 소요 시간은 예상 시간이며 교통 체증으로 늦어질 수 있다고 안내합니다",
    bags: "캐리어는 짐칸에 싣습니다. 예약은 받지 않습니다",
  },
  {
    mode: "일반 택시(승차장에서 탑승)",
    time: "목적지 입구까지, 버스처럼 도로로 이동",
    fare: "미터기 요금: 기본 1.4km까지 ¥740, 이후 293m당 ¥100. 동절기 20% 할증, 심야 20% 할증, 통행료 별도",
    service: "두 터미널 모두 승차장이 있고 시간과 관계없이 이용 가능",
    snow: "같은 도로를 달리며, 겨울 할증은 12월 10일~3월 26일에 적용됩니다",
    bags: "트렁크에 싣습니다. 왜건과 9인승 밴은 요청 시 이용",
  },
  {
    mode: "사전 예약 전용 차량(클룩)",
    time: "목적지 입구까지",
    fare: "차량 1대당 요금. 이용 날짜의 가격은 상품 페이지에서 확인",
    service: "출국 전에 예약하면 기사가 항공편에 맞춰 마중",
    snow: "버스와 같은 도로를 달립니다",
    bags: "스키 가방이 있다면 차량 크기를 골라 예약",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "신치토세 공항에서 삿포로까지 어떻게 가나요?",
    a: `국내선 터미널 지하에 있는 역에서 JR 쾌속 에어포트를 타세요. 삿포로역까지 37분, ¥1,230이며 낮 시간대에는 1시간에 6편, 막차는 23:21입니다. 공항버스는 약 70분, ¥1,500이며 스스키노, 오도리, 삿포로역에 정차합니다. ${CHECKED} 확인.`,
  },
  {
    q: "신치토세 공항에서 니세코·루스츠·후라노는 어떻게 가나요?",
    a: "공항에서 예약제 스키 버스를 바로 타면 됩니다. 홋카이도 리조트 라이너는 니세코 ¥6,000(히라후까지 약 2시간 30분), 루스츠 ¥5,500, 후라노 ¥6,000이며 2026년 12월 1일부터 2027년 3월 30일까지 매일 운행합니다. 국내선 도착 후 45분, 국제선 도착 후 90분 여유를 두세요. 예약 없이 가려면 니세코는 JR 오타루 환승과 현지 버스로 약 3시간(약 ¥6,200)입니다. 2026년 12월 9일 확인.",
  },
  {
    q: "신치토세 공항에서 삿포로로 가는 막차는 몇 시인가요?",
    a: `23:21 특별쾌속 에어포트입니다. JR 홋카이도가 늦게 도착하는 항공편의 승객을 위해 운행하는 열차로, 항공편이 지연되더라도 정시에 출발합니다. 국내선 터미널 출발 공항버스 막차는 22:55입니다. 그 이후에는 미터 요금 택시나 미리 예약한 차량을 이용해야 합니다. ${CHECKED} 확인.`,
  },
  {
    q: "삿포로 쾌속 에어포트는 예약해야 하나요?",
    a: `자유석(¥1,230)은 예약이 필요 없고 IC카드를 개찰구에 터치하면 됩니다. 4호차 U시트 지정석(43석)만 예약하며, 운임에 ¥1,000(에키넷 티켓리스 예약 시 ¥800)을 더합니다. 6~11세 어린이는 절반입니다. ${FARE_CHECKED} 확인.`,
  },
  {
    q: "신치토세 공항에서 삿포로까지 택시 요금은 얼마인가요?",
    a: "정액 요금을 공개한 택시 회사는 없습니다. 치토세 지역 택시는 미터기 요금으로 기본 1.4km까지 ¥740, 이후 293m당 ¥100이며, 12월 10일~3월 26일에는 20%의 할증이 적용되고, 22:00~5:00에는 20%의 심야 할증이 추가되며 통행료는 별도입니다. 클룩에서 예약하는 차량은 출국 전에 차량 1대당 요금이 정해집니다.",
  },
];

const tripPrepItems = [
  withKlookLocale(newChitoseSapporoTripPrep[0], LOCALE, {
    label: "삿포로역 주변 호텔",
    ctaLabel: "삿포로역 호텔 보기 →",
    why: "대부분의 쾌속 에어포트가 끝나는 역이자 공항버스 정류장이 있는 곳으로, 어느 쪽을 타도 눈길에서 캐리어를 끌고 걷는 거리가 가장 짧습니다.",
  }),
  withKlookLocale(newChitoseSapporoTripPrep[1], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "열차 시각, 버스 승강장 번호, 호텔까지 가는 길 모두 신치토세 공항 도착 로비를 나서는 순간부터 모바일 데이터가 필요합니다.",
  }),
  withKlookLocale(newChitoseSapporoTripPrep[2], LOCALE, {
    label: "신치토세 공항 픽업(전용 차량, 합승)",
    ctaLabel: "신치토세 공항 픽업 보기 →",
    why: "차량 1대당 요금으로 호텔 입구까지 이동합니다. 스키 가방이 있거나 가족 여행이거나 23:21 막차가 출발한 이후에 도착할 경우 이용하세요.",
  }),
  withKlookLocale(newChitoseSapporoTripPrep[3], LOCALE, {
    label: "JR 홋카이도 레일패스",
    ctaLabel: "JR 홋카이도 패스 가격 보기 →",
    why: "쾌속 에어포트에도 사용할 수 있지만 1회 ¥1,230이므로, 이번 여행에서 오타루, 아사히카와, 하코다테 또는 니세코까지 열차로 이동할 일정이 있을 때만 경제적입니다.",
  }),
];

const stayAreas = [
  withKlookLocale(newChitoseSapporoStayAreas[0], LOCALE, {
    area: "삿포로역",
    why: "쾌속 에어포트가 이 역에서 끝나고 공항버스도 삿포로역 앞에 정차하므로, 역 근처 숙소라면 캐리어를 들고 다시 이동할 필요가 없습니다.",
  }),
  withKlookLocale(newChitoseSapporoStayAreas[1], LOCALE, {
    area: "스스키노",
    why: "공항버스는 오도리와 삿포로역보다 먼저 미나미 3조 스스키노에 정차합니다. 2026년 12월 11일부터는 귀국할 때 스스키노에서 공항까지 약 62분 걸리는 직행 버스도 생깁니다.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "신치토세공항 삿포로 쾌속 에어포트 예약·가격" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function KoNewChitoseAirportToSapporoPage({ updated }: { updated: PageUpdated }) {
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
            신치토세 공항에서 삿포로 시내까지 JR 쾌속 에어포트, 공항버스, 택시, 사전 예약 차량을 비교합니다. 요금, 첫차와 막차, 눈이 오는 날에는 어떤 교통수단이 좋은지까지 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "JR 홋카이도와 버스 회사의 공식 요금", "클룩 가격은 날짜별로 확인"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* One Simbye-first eSIM line on the first screen (task jtk-20261208-P01). */}
        <EsimQuickLine />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 빠른 방법</p>
                <p className={styles.verdictStatValue}>JR, 37분, ¥1,230</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>캐리어를 짐칸에 싣고 이동</p>
                <p className={styles.verdictStatValue}>버스, 약 70분, ¥1,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>막차</p>
                <p className={styles.verdictStatValue}>열차 23:21(버스 22:55)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>신치토세공항에서 삿포로</strong>까지 <strong>쾌속 에어포트 가격</strong>은 자유석 <strong>¥1,230</strong>이고, 4호차 <strong>U시트 지정석</strong>은 지정석 요금 <strong>¥1,000</strong>(티켓리스 예약 시 ¥800)을 더해 ¥2,230입니다. 소요 시간은 삿포로역까지 <strong>37분</strong>이며, 자유석은 <strong>예약 없이</strong> Suica 등 IC카드를 개찰구에 터치하면 되고, <strong>예약</strong>이 필요한 것은 U시트(43석)뿐으로 JR-EAST Train Reservation(에키넷)이나 역 지정석 발매기·창구에서 합니다(JR 홋카이도, {FARE_CHECKED} 확인). 낮 시간대에는 1시간에 6편이 운행하고 막차는 <strong>23:21</strong>입니다. <strong>공항버스</strong>는 삿포로역 앞까지 약 <strong>70분</strong>, <strong>¥1,500</strong>이며 스스키노와 오도리에 정차하고 캐리어는 짐칸에 싣습니다. 택시 기본요금은 1.4km까지 ¥740이며 12월 10일~3월 26일에는 20%의 할증이 적용되므로, 호텔 입구까지 정액 요금으로 이동하고 싶다면 출국 전에 전용 차량을 예약하세요. JR 홋카이도, 호쿠토 교통, 홋카이도 주오버스 기준이며 {CHECKED}에 확인했습니다.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              스키장으로 바로 간다면{" "}
              <Link href="/ko/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>
                겨울철 삿포로에서 니세코 가는 법
              </Link>
              에서 공항 출발 스키 버스를 확인하세요. 개장일과 리프트권은{" "}
              <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>
                니세코 스키장
              </Link>{" "}
              안내에 있습니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TRANSFERS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                신치토세 공항 픽업 보기 →
              </KlookLink>
              <KlookLink href={RAIL_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                JR 홋카이도 레일패스 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Niseko / Furano / Rusutsu table + ski cards under the quick answer (task jtk-20261208-04). */}
        {/* Booking and price table: no booking for non-reserved, u-seat ¥1,000 / ¥800 (task jtk-20261216-C01). */}
        <AirportRapidBooking />

        <ChitoseSkiResortAccess />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>모든 방법</span>
          <h2 className={styles.sectionTitle}>신치토세 공항에서 삿포로까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대부분은 JR 쾌속 에어포트를 타면 됩니다. 국내선 터미널 바로 아래 역에서 출발해 37분, ¥1,230입니다. 교통수단별 성인 편도 요금을 표로 정리했으며, 표의 첫 번째 교통수단을 추천합니다.
          </p>
          <SimpleTable
            head={["교통수단", "소요 시간", "성인 요금", "운행", "눈 오는 날", "수하물"]}
            rows={modeRows.map((r) => [r.mode, r.time, r.fare, r.service, r.snow, r.bags])}
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-11-28. 출처: {ext(JR_AIRPORT_URL, "JR 홋카이도 쾌속 에어포트")}, {ext(JR_EN_URL, "JR 홋카이도 공항 이동 안내(영어)")}, {ext(JR_FARE_URL, "JR 홋카이도 운임")}, {ext(BUS_URL, "홋카이도 주오버스 공항버스 시간표")}, {ext(HOKUTO_URL, "호쿠토 교통 삿포로 도심선")}, {ext(TAXI_URL, "호쿠토 교통 치토세 지역 택시 요금")}, {ext(CTS_BUS_URL, "신치토세 공항 버스 승강장")}. 버스 시각은 국내선 터미널(ANA 쪽) 기준이며, 국제선 터미널 정류장에서는 약 6분 뒤에 출발합니다. 6~11세 어린이는 JR 운임의 절반을 지불하면 됩니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>열차와 버스</span>
          <h2 className={styles.sectionTitle}>신치토세 공항에서는 열차와 버스 중 무엇이 더 나은가요?</h2>
          <p className={styles.bodyText}>
            캐리어 때문에 버스를 타야 하는 경우가 아니라면 열차가 낫습니다. 쾌속 에어포트는 버스보다 약 30분 빠르고 ¥270 저렴하며, 철도를 이용하기 때문에 눈 오는 저녁에도 도로 정체의 영향을 받지 않습니다. 6량 중 5량은 티켓 없이 IC 카드로 개찰구를 통과해 탈 수 있고, 4호차는 지정석 U시트(추가 요금 ¥1,000, 티켓리스 예약 시 ¥800)로 큰 캐리어를 둘 공간이 있습니다. JR 홋카이도는 1개당 세 변의 합 250cm, 30kg 이하의 짐을 2개까지 차내에 반입할 수 있다고 안내합니다. 캐리어를 들어 올리기 어렵다면 짐칸에 싣는 버스가 낫고, 호텔이 스스키노나 오도리 공원 근처라면 삿포로역 앞보다 먼저 정차하는 버스가 편합니다. 두 버스 회사 모두 시간표에 표시된 소요 시간은 예상 시간이며 교통 상황에 따라 늘어날 수 있다고 안내하며, 호쿠토 교통은 2026년 11월 22일 차량 정비를 강화하는 기간에는 일부 버스의 운행이 중단될 수 있다고 공지했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TRANSFERS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              전용 차량 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>12월 11일부터</span>
          <h2 className={styles.sectionTitle}>이번 겨울부터 공항버스 운행이 어떻게 달라지나요?</h2>
          <p className={styles.bodyText}>
            운행 편수가 늘고 노선이 단순해지며, 요금은 그대로입니다. 2026년 12월 11일부터 호쿠토 교통과 주오버스는 삿포로 도심선을 두 노선으로 나눕니다. 공항 출발 하루 72편의 <strong>삿포로역 앞·스스키노</strong> 노선과 하루 11편의 <strong>도심 호텔 순환</strong> 노선입니다. 호텔 순환 노선은 공항에서 대략 12:30~19:30에 출발하며 게이오 플라자 호텔, 그랜드 머큐어 호텔 등과 나카지마 공원에 정차합니다. 공항 방면에는 삿포로 미나미 IC를 경유해 약 1시간 2분 걸리는 <strong>스스키노 직행</strong>이 새로 생깁니다. 겨울철 스스키노에서 버스가 만석이 되어 이후 정류장의 승객들이 탑승하지 못하는 문제를 해결하기 위한 노선입니다. 성인 요금은 ¥1,500 그대로이며(기요타 지역 정류장 이용 시 ¥1,400), 현금, 비접촉식 결제 신용카드, PayPay로 낼 수 있습니다. 예약은 받지 않습니다.
          </p>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-11-28. 출처: {ext(RENEWAL_URL, "호쿠토 교통 보도자료(2026년 10월 21일)")}, {ext(BUS_URL, "홋카이도 주오버스 시간표")}.
          </p>
        </section>

        <KlookTripPrep
          label="도착 전에 예약"
          heading="신치토세 공항에 도착하기 전에 무엇을 예약해야 하나요?"
          intro="삿포로역 근처 숙소와 모바일 데이터를 준비하고, 스키 가방이 있거나 늦게 도착한다면 차량도 예약하세요. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 이용 날짜의 가격을 확인하세요."
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>철도 패스</span>
          <h2 className={styles.sectionTitle}>삿포로까지 JR 패스나 홋카이도 레일패스를 쓸 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 쾌속 에어포트는 JR 홋카이도 열차이므로 두 패스 모두 사용할 수 있지만, 민간 회사가 운행하는 공항버스에는 쓸 수 없습니다. 패스가 이득인지는 따로 따져 봐야 합니다.{" "}
            <Link href="/ko/guides/transport/hokkaido-rail-pass" style={linkStyle}>
              홋카이도 레일패스
            </Link>
            는 미리 구매하면 5일 ¥22,000(JR 홋카이도, {CHECKED})이고 공항 구간은 편도 ¥1,230이므로, 오타루, 아사히카와, 하코다테, 또는 오타루를 거쳐 니세코 방면으로 가는 열차처럼 JR 열차로 장거리 이동하는 일정이 있어야 경제적입니다. 전국 JAPAN RAIL PASS는 7일 ¥53,000({JRP_CHECKED})으로, 같은 주에 혼슈에서 신칸센을 이용할 일정이 있을 때만 경제적입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={RAIL_PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              JR 홋카이도 레일패스 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>늦은 도착과 눈 오는 날</span>
          <h2 className={styles.sectionTitle}>늦게 도착하거나 눈이 오면 어떻게 하나요?</h2>
          <p className={styles.bodyText}>
            두 시각을 기준으로 계획하세요. 국내선 터미널 출발 공항버스 막차는 <strong>22:55</strong>, 열차 막차인 특별쾌속 에어포트는 <strong>23:21</strong>에 출발합니다. JR 홋카이도는 늦게 도착하는 항공편의 승객을 위해 이 열차를 운행하지만, 항공편이 지연되어도 시간표대로 출발한다고 안내합니다. 눈이 올 때는 도로를 달리지 않는 열차가 더 안전하며, JR이 운행을 중단하면 공항 페이지에서 다른 이동 방법을 안내합니다. 막차 이후에는 승차장에서 미터 요금 택시를 타거나(12월 10일부터 동절기 할증 20%, 22:00~5:00에는 20%의 심야 할증 추가, 통행료 별도) 미리 예약한 차량을 이용해야 합니다.{" "}
            <Link href="/ko/guides/attractions/sapporo-snow-festival-tours" style={linkStyle}>
              삿포로 눈축제
            </Link>
            로 도시가 붐비는 2월에는 숙소부터 예약하세요. 스키 가방을 들고 스키장까지 바로 간다면{" "}
            <Link href="/ko/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>
              니세코행 교통편
            </Link>
            도 신치토세 공항에서 출발합니다.{" "}
            <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>
              니세코 스키장 개장일
            </Link>
            은 2026년 11월 28일입니다. 운행 중단 공지와 택시 승차장 위치를 도착 로비에서 바로 확인하려면 출국 전에 데이터를 준비하세요. 한국
            통신사 로밍과 eSIM의 7일 비용은{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>
              일본 이심 추천
            </Link>
            에서 비교했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TRANSFERS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              신치토세 공항 차량 예약 →
            </KlookLink>
          </div>
        </section>

        <KlookStayAreas
          heading="삿포로 도착 후 어디에 묵어야 하나요?"
          intro="열차는 삿포로역에서 끝나고 버스는 스스키노, 오도리, 삿포로역에 정차합니다. 예약 가능 여부와 가격은 날짜에 따라 달라지므로 각 지역의 클룩 호텔 검색 결과로 연결되는 링크를 마련했습니다."
          areas={stayAreas}
          mapPlace="sapporoStation"
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>다음 일정</span>
          <h2 className={styles.sectionTitle}>공항 다음 일정은 어떻게 짜나요?</h2>
          <p className={styles.bodyText}>
            도시에서 보내는 3일은{" "}
            <Link href="/guides/attractions/sapporo-3-day-itinerary" style={linkStyle}>
              삿포로 3일 일정(영어)
            </Link>
            , 홋카이도를 둘러보는 1주일간의 여행은{" "}
            <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>
              홋카이도 7일 일정
            </Link>
            에 정리했습니다. 삿포로 호텔에서 출발하는 스키 당일치기는{" "}
            <Link href="/ko/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>
              삿포로 스키장 당일치기
            </Link>
            , 캐리어를 들고 다니지 않고 먼저 보내려면{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>
              일본 수하물 배송(영어)
            </Link>
            을 참고하세요.
          </p>
        </section>

        <BookingEsimCard lead="열차 시각, 버스 승강장, 호텔 지도까지. 신치토세 공항에 도착하기 전에 모바일 데이터를 준비하세요." />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/ko/guides/transport/sapporo-to-niseko-transfer", title: "겨울철 삿포로에서 니세코 가는 법: 스키 버스, 열차, 픽업" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 일정(영어)" },
            { href: "/ko/guides/transport/hokkaido-rail-pass", title: "홋카이도 레일패스(2026): 가격과 이득인 경우" },
            { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "삿포로 눈축제 투어" },
            { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 일정" },
            { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기" },
            { href: "/guides/transport/japan-luggage-delivery", title: "일본 수하물 배송(영어)" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>신치토세 공항에서 삿포로까지 한 번에</h2>
            <p className={styles.ctaBannerDesc}>
              쾌속 에어포트를 타거나, 스키 가방이 있거나 늦게 도착한다면 차량을 예약하세요. 여행 첫날에는 삿포로역 근처에 숙소를 잡아 두세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={TRANSFERS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                신치토세 공항 픽업 보기 →
              </KlookLink>
              <KlookLink href={stayAreas[0].url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                삿포로역 호텔 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
