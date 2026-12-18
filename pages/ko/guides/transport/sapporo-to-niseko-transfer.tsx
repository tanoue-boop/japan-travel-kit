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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  hokkaidoPrivateCarCharterNiseko,
  japanWinterStayAreas,
  klookEsim,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoTransferTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import EsimQuickLine from "../../../../components/EsimQuickLine";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import Stay22Map from "../../../../components/Stay22Map";

// Mirrors the English page (/guides/transport/sapporo-to-niseko-transfer) section by section as of
// 2026-12-04 (task jtk-20261204-TR01): same sections, three tables, FAQ (5) and Klook CTAs in the
// same order. Every fare, time, date and source is the English page's (checked 3 Dec 2026); nothing
// is added. Title term: 삿포로에서 니세코 가는 법 / 삿포로 니세코 버스 — the phrases Korean results
// use for this trip (livejapan.com/ko "신치토세 공항에서 니세코 스키장까지 가는 방법을 버스, 렌트카,
// 전철, 택시별로 정리"). Place names follow /ko/guides/attractions/niseko-lift-ticket (히라후, 굿찬).
// No Klook ad id: the spare list in data/klook-adids.json was empty on 4 Dec 2026.
// Updated to mirror the English page as of 2026-12-11 (task jtk-20261211-R07): JR fares ¥2,240 /
// ¥2,530 from JR Hokkaido's trunk-line table, the Sapporo ⇔ Kutchan train table, the booking section,
// question-form H2s, the table-side same-day cards and the English page's five FAQ.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/sapporo-to-niseko-transfer";
const TITLE = "삿포로에서 니세코 버스·기차·셔틀 2026-27 요금";
const H1 = "삿포로에서 니세코 버스·기차·셔틀 비교 (2026-27 요금)";
const DESC =
  "삿포로에서 니세코: 스키 버스 ¥6,000(3시간 6분), 주오버스 굿찬 ¥2,320(예약 불필요), JR 오타루 환승 ¥2,240(약 2시간).";

const CHECKED = dateLabel("2026-12-11", LOCALE);

const SKIBUS_URL = "https://www.nisekobus.co.jp/timetable/";
const KOSOKU_URL = "https://www.chuo-bus.co.jp/highway/?t=26&ope=list&o=1";
const LINER_URL = "https://www.access-n.jp/winter2026/skibus/detail/101chitose_rusutsu_niseko.html";
const LINER_SAPPORO_URL = "https://www.access-n.jp/winter2026/skibus/detail/sapporo_rusutsu_niseko.html";
const NU_URL = "https://www.niseko.ne.jp/en/getting-to-niseko/";
const NU_SAPPORO_URL = "https://www.niseko.ne.jp/en/getting-to-niseko2/";
const JR_IC_URL = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/ic_card_202408_en.pdf";
const JR_FARE_URL = "https://www.jrhokkaido.co.jp/fare/pdf/06.pdf";
const JR_DOWN_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2851";
const JR_UP_URL = "https://jrhokkaidonorikae.com/vtime/vtime.php?s=2850";
const SKIBUS_EN_URL = "https://teikan.chuo-bus.co.jp/en/course/7768";

const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);
const CAR_URL = klookFor(hokkaidoPrivateCarCharterNiseko.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const HOTELS_URL = klookFor(japanWinterStayAreas[7].url, LOCALE);
const GEAR_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);

// Same-day cards under the shuttle CTA, as on the English page (task-jtk-20261207-04): lift ticket
// with gear delivery (131157), Niseko hotels, eSIM. Live in Klook's search index on 7 Dec 2026. No price.
const sameDayCards: KlookSameDayCard[] = [
  { kind: "리프트권 + 장비 대여", label: "니세코 리프트권 + 스키 장비 호텔 배송", ctaLabel: "리프트권·장비 대여 확인 →", url: GEAR_URL, why: "버스로 승객과 짐을 운송하는 것과 별도로, 이 상품은 리프트권과 스키·스노보드 세트를 니세코 호텔로 배달합니다. 삿포로에서 스키를 들고 갈 필요가 없습니다." },
  { kind: "호텔", label: "니세코 호텔", ctaLabel: "니세코 호텔 확인 →", url: HOTELS_URL, why: "스키 버스와 리조트 라이너는 히라후와 빌리지의 호텔 앞에 정차하므로, 예약한 숙소에 따라 하차 정류장이 달라집니다." },
  { kind: "eSIM", label: "Klook 일본 eSIM", ctaLabel: "eSIM 확인 →", url: ESIM_URL, why: "버스 예약, 폭설 안내, 호텔 셔틀 전화번호를 신치토세 공항에 도착하자마자 휴대폰으로 확인할 수 있습니다." },
];

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel={KLOOK_REL} style={linkStyle}>{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer nofollow" style={{ color: "var(--accent)" }}>{label}</a>
);

type ModeRow = { mode: string; time: string; fare: string; runs: string; booking: string; skis: string };

const modeRows: ModeRow[] = [
  {
    mode: "스키 장비를 가져가는 여행객에게 추천: 니세코 스키 버스(주오버스, 삿포로역 북쪽 출구 출발)",
    time: "히라후까지 3시간 6분, 이후 니세코 빌리지와 안누푸리",
    fare: "¥6,000(왕복 ¥10,000)",
    runs: "하루 2편(7:50, 9:20), 2026년 12월 12일~2027년 3월 22일",
    booking: "필수",
    skis: "스키 장비 적재 가능. 호텔 정류장까지 운행",
  },
  {
    mode: "홋카이도 리조트 라이너(삿포로 호텔 출발)",
    time: "호텔 픽업 시각에 따라 다름",
    fare: "¥6,000(어린이 ¥5,000)",
    runs: "매일, 2026년 12월 2일~2027년 3월 31일",
    booking: "필수, 예약한 정류장에만 정차",
    skis: "스키 장비 + 일반 수하물 1개, 스키는 가방이나 케이스에 넣어야 하며 스키 부츠를 신고 탑승할 수 없음",
  },
  {
    mode: "환승 없이 가장 저렴: 주오버스 고속 니세코호(삿포로역 앞 출발)",
    time: "굿찬까지 2시간 39분, 이로하까지 3시간 12분",
    fare: "굿찬까지 ¥2,320, 이로하까지 ¥2,820",
    runs: "하루 3편(8:35, 10:35, 13:35), 연중 운행",
    booking: "예약 불가, 내릴 때 요금을 내며 IC 카드 사용 가능",
    skis: "큰 짐은 짐칸에 싣습니다. 히라후에는 정차하지 않음",
  },
  {
    mode: "최저 요금: JR 열차, 오타루에서 환승해 굿찬역 또는 니세코역까지",
    time: "환승 포함 굿찬까지 약 2~2.5시간, 니세코 라이너는 2시간 2분",
    fare: "굿찬까지 ¥2,240, 니세코역까지 ¥2,530. 홋카이도 레일패스로 이용 가능",
    runs: "오타루 → 굿찬 하루 12편, 연중 운행. 직통 1편(니세코 라이너, 삿포로 17:50)",
    booking: "필요 없음, 종이 승차권 구매(굿찬, 니세코까지 IC 카드 사용 불가)",
    skis: "환승 시 수하물을 직접 들고 이동, 역에서 스키장까지는 버스나 택시",
  },
  {
    mode: "가장 빠름: 전용 차량",
    time: "약 2~2.5시간, 눈길에서는 소요 시간 증가",
    fare: "차량 1대당 ¥25,000부터(공항 출발)",
    runs: "원하는 시간",
    booking: "필수",
    skis: "숙소 입구까지 바로 이동",
  },
  {
    mode: "렌터카",
    time: "약 2~2.5시간(국도 230호선, 히라후까지 약 92km)",
    fare: "하루 ¥8,000부터, 연료비 별도",
    runs: "원하는 시간",
    booking: "필수",
    skis: "차량의 트렁크 용량에 따라 다름",
  },
];

const sapporoBusRows = [
  ["삿포로역 북쪽 출구 → 히라후(스키 버스, 예약제)", "7:50, 9:20(마코마나이 8:30, 10:00)", "10:56, 12:26", "¥6,000"],
  ["히라후 → 삿포로역(스키 버스, 예약제)", "14:39, 15:59", "17:45, 19:05", "¥6,000"],
  ["삿포로역 앞 → 굿찬(고속 니세코호, 예약 불필요)", "8:35, 10:35, 13:35", "11:14, 13:14, 16:14(이로하 11:47, 13:47, 16:47)", "¥2,320(이로하까지 ¥2,820)"],
];

// JR Hokkaido, Hakodate Line, December 2026 timetable (as on the English page).
const trainRows = [
  ["삿포로 → 굿찬 직통(쾌속 니세코 라이너)", "17:50", "19:52", "¥2,240"],
  ["오타루 → 굿찬(오타루에서 환승)", "6:13, 8:06, 9:36, 10:59, 12:24, 13:49, 15:36, 17:46, 18:43, 19:30, 21:35, 22:30", "7:44, 9:23, 10:52, 12:15, 13:51, 15:07, 16:50, 19:02, 19:52, 20:47, 22:49, 23:45", "삿포로에서 ¥2,240"],
  ["굿찬 → 삿포로 직통", "6:19; 니세코 라이너 6:56(니세코역 6:38)", "8:18; 8:50", "¥2,240"],
  ["굿찬 → 오타루(삿포로행 환승)", "5:19, 8:01, 9:34, 11:46, 12:55, 14:09, 16:21, 17:44, 18:32, 19:28, 21:40", "6:34, 9:17, 10:47, 13:01, 14:09, 15:26, 17:36, 19:02, 19:49, 20:44, 22:50", "삿포로까지 ¥2,240"],
];

const airportBusRows = [
  ["신치토세 공항(국내선) → 히라후", "10:00, 13:40, 14:40, 15:30", "13:33, 17:13, 18:13, 19:03", "¥6,000"],
  ["히라후 → 신치토세 공항(국내선)", "8:00, 9:00, 10:00, 15:30", "11:28, 12:28, 13:28, 18:58", "¥6,000"],
];

const faqItems: FaqItem[] = [
  {
    q: "삿포로에서 니세코까지 버스로 어떻게 가나요?",
    a: `두 가지 방법이 있습니다. 예약제 니세코 스키 버스(주오버스)는 삿포로역 북쪽 출구에서 7:50과 9:20에 출발해 3시간 6분 후 히라후에 도착하며, 요금은 ¥6,000이고 2026년 12월 12일부터 2027년 3월 22일까지 운행합니다. 홋카이도 리조트 라이너는 매일 삿포로 호텔에서 승객을 태우며 요금은 ¥6,000입니다. 예약 없이 타려면 하루 3편 운행하는 주오버스 고속 니세코호를 이용하세요. 굿찬까지 2시간 39분, ¥2,320이고 이로하까지는 ¥2,820입니다. ${CHECKED} 확인.`,
  },
  {
    q: "삿포로에서 니세코까지 직통 열차가 있나요?",
    a: `하루 1편 있습니다. 쾌속 니세코 라이너가 삿포로를 17:50에 출발해 굿찬에 19:52에 도착합니다. 그 밖의 삿포로발 니세코 방면 열차는 모두 오타루(삿포로에서 약 32분)에서 환승하며, 오타루에서 굿찬까지 하루 12편이 약 1시간 15분에 운행합니다. 운임은 굿찬까지 ¥2,240, 니세코역까지 ¥2,530이고, IC 카드는 사용할 수 없으며 홋카이도 레일패스로 탈 수 있습니다. 두 역 모두 스키장까지는 버스나 택시로 이동합니다. ${CHECKED} 확인.`,
  },
  {
    q: "삿포로–니세코 버스는 예약해야 하나요?",
    a: "겨울 스키 버스와 홋카이도 리조트 라이너는 예약해야 합니다. 두 버스 모두 예약제이며, Niseko United는 최소 3일 전, 12월 하순~1월 초순에는 더 일찍 예약하라고 안내합니다. 주오버스의 연중 운행 고속 니세코호는 예약을 받지 않으므로 삿포로역 앞에서 타고 내릴 때 요금을 내면 됩니다. 홋카이도 액세스 네트워크의 취소 수수료는 7~2일 전 30%, 전날 40%, 당일 50%입니다.",
  },
  {
    q: "스키 가방이 있다면 삿포로에서 니세코까지 어떻게 가는 게 가장 좋나요?",
    a: "예약제 스키 버스나 리조트 라이너가 가장 좋습니다. 케이스에 넣은 스키나 보드는 1인당 일반 수하물 1개와 함께 짐칸에 실으며, 버스는 히라후와 니세코 빌리지의 호텔 앞에 정차합니다. 스키 부츠를 신고 탑승할 수는 없습니다. 일행이 각자 보드 가방을 가지고 있다면 전용 차량이 편합니다. 열차를 이용하면 오타루 환승 때와 굿찬역에서 내린 뒤에도 모든 짐을 직접 들고 이동해야 합니다.",
  },
  {
    q: "신치토세 공항에서 니세코까지 어떻게 가나요?",
    a: "겨울에만 운행하는 직행 스키 버스를 미리 예약해 타면 됩니다. 홋카이도 리조트 라이너(2026년 12월 1일~2027년 3월 30일 매일, 직행 운행 시 히라후까지 약 2시간 30분) 또는 니세코 스키 버스(2026년 12월 12일~2027년 3월 22일, 국내선 터미널에서 하루 4편)입니다. 두 버스 모두 편도 ¥6,000입니다. 국내선으로 도착하면 45분, 국제선으로 도착하면 90분 이상 여유를 두세요.",
  },
];

const tripPrepItems = [
  withKlookLocale(nisekoTransferTripPrep[0], LOCALE, {
    label: "니세코 호텔",
    ctaLabel: "니세코 호텔 보기 →",
    why: "스키 버스는 니세코 지역의 지정된 호텔과 정류장에서만 하차할 수 있으므로, 숙소에 따라 예약할 버스와 정류장이 정해집니다.",
  }),
  withKlookLocale(nisekoTransferTripPrep[1], LOCALE, {
    label: "히라후 리프트권 + 삿포로 왕복 버스",
    ctaLabel: "히라후 리프트권 + 버스 보기 →",
    why: "니세코에 묵지 않고 삿포로에 머무는 여행이라면, 왕복 버스와 그랜드 히라후 6시간 리프트권을 한 번에 예약할 수 있습니다.",
  }),
  withKlookLocale(nisekoTransferTripPrep[2], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "12월부터 3월까지는 버스 예약 확인, 눈과 도로 상황 안내, 호텔 셔틀 전화번호를 모두 휴대폰으로 확인해야 합니다.",
  }),
  withKlookLocale(nisekoTransferTripPrep[3], LOCALE, {
    label: "니세코 셔틀버스(신치토세 공항, 삿포로)",
    ctaLabel: "니세코 셔틀버스 보기 →",
    why: "신치토세 공항이나 삿포로에서 출발하는 버스 좌석을 예약하며, 1인당 스키 장비와 일반 수하물 1개를 짐칸에 실을 수 있습니다.",
  }),
  withKlookLocale(nisekoTransferTripPrep[4], LOCALE, {
    label: "니세코행 전용 차량",
    ctaLabel: "전용 차량 보기 →",
    why: "7~14인승 차량으로 원하는 시각에 출발합니다. 스노보드 가방을 가진 일행이나 항공편 도착 시간이 버스 운행 시간과 맞지 않을 때 이용하세요.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "삿포로에서 니세코 버스·기차·셔틀" }];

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

export default function KoSapporoToNisekoTransferPage({ updated }: { updated: PageUpdated }) {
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
            삿포로에서 니세코까지 가는 모든 버스, 오타루를 거치는 JR 열차, 전용 차량을 비교합니다. 겨울철 운행 시간표, 편도 요금, 하루 운행 횟수, 예약 규정, 스키 장비 수하물 규정까지 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "운영사가 발표한 2026-27 겨울 시간표", "JR 운임은 JR 홋카이도 운임표 기준"].map((t) => (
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
                <p className={styles.verdictStatValue}>전용 차량 약 2~2.5시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 저렴한 방법</p>
                <p className={styles.verdictStatValue}>JR ¥2,240, 오타루 경유 약 2시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>짐이 많다면</p>
                <p className={styles.verdictStatValue}>스키 버스 ¥6,000, 3시간 6분</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>삿포로 니세코 버스</strong>는 예약제 겨울 스키 버스(주오버스, 2026년 12월 12일~2027년 3월 22일)나 삿포로 호텔에서 출발하는 홋카이도 리조트 라이너로 히라후까지 <strong>3시간 6분</strong>, <strong>¥6,000</strong>이고, 예약 없이 하루 3편 운행하는 주오버스 고속 니세코호로는 굿찬까지 <strong>2시간 39분</strong>, <strong>¥2,320</strong>입니다. <strong>삿포로에서 니세코 기차</strong>는 굿찬까지 <strong>¥2,240</strong>이며 오타루 환승을 포함해 약 <strong>2~2.5시간</strong> 걸립니다(직통 니세코 라이너는 하루 1편, 17:50 출발). 가장 빠른 방법은 숙소 앞까지 약 2~2.5시간 걸리는 전용 차량입니다(Niseko United가 안내하는 신치토세 공항 출발 요금은 차량 1대당 ¥25,000부터). 스키 장비와 캐리어가 있다면 스키 버스를 예약하세요. 주오버스, 니세코 버스, 홋카이도 액세스 네트워크, JR 홋카이도, Niseko United 기준이며 {CHECKED}에 확인했습니다.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              이동보다 스키 투어와 강습을 비교하고 싶다면{" "}
              <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>니세코 스키 투어(셔틀·리프트·렌탈)</Link>, 리프트권 가격은{" "}
              <Link href="/ko/guides/attractions/niseko-lift-ticket" style={linkStyle}>니세코 리프트권</Link>, 어느 지역에 묵을지는{" "}
              <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>니세코 숙박 지역 가이드(영어)</Link>를 보세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                니세코 셔틀버스 →
              </KlookLink>
              <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                니세코행 전용 차량 →
              </KlookLink>
            </div>
          </div>
        </div>

        {/* Ski cards under the main CTA (task jtk-20261208-P01). */}
        <WinterSkiSameDayCards page="nisekoTransfer" />

        <KlookSameDayCards
          heading="니세코 버스와 함께 무엇을 예약할까요?"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={<>어느 지역에 묵을지는 <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>니세코 숙박 지역 가이드(영어)</Link>, 산의 1일·다일권 가격은 <Link href="/ko/guides/attractions/niseko-lift-ticket" style={linkStyle}>니세코 리프트권</Link>에 있습니다.</>}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>모든 방법</span>
          <h2 className={styles.sectionTitle}>삿포로에서 니세코까지 버스, 열차, 셔틀 중 무엇이 가장 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대부분의 스키 여행객에게는 예약제 스키 버스를 추천합니다. 삿포로역에서 히라후 지역 호텔 정류장까지 ¥6,000이며 스키는 짐칸에 싣습니다. 교통수단별 삿포로 출발 성인 편도 요금을 표로 정리했으며, 표의 첫 번째 교통수단을 추천합니다.
          </p>
          {/* jtk-20261216-P01 (16 Dec 2026): Japan Wireless eSIM (JTK10) right after the first answer. */}
          <ArrivalQuickBlock placement="transport-esim-h2" lead="도착 직후 지도와 환승 앱을 쓰려면 데이터가 필요합니다:" />
          <SimpleTable
            head={["교통수단", "소요 시간", "편도 요금", "운행", "예약", "스키와 짐"]}
            rows={modeRows.map((r) => [r.mode, r.time, r.fare, r.runs, r.booking, r.skis])}
          />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-11. 출처: {ext(KOSOKU_URL, "홋카이도 주오버스 고속 니세코호")}, {ext(SKIBUS_EN_URL, "주오버스 지토세·삿포로 ⇔ 니세코 스키 버스(영어)")}, {ext(SKIBUS_URL, "니세코 버스 겨울 시간표")}, {ext(LINER_SAPPORO_URL, "홋카이도 액세스 네트워크 삿포로 ⇔ 루스츠/니세코")}, {ext(NU_SAPPORO_URL, "Niseko United 신치토세 공항/삿포로 출발 안내(영어)")}, {ext(NU_URL, "Niseko United 니세코 가는 법(영어)")}, {ext(JR_FARE_URL, "JR 홋카이도 간선 운임표")}(삿포로–굿찬 93.0km, 91~100km 구간), {ext(JR_DOWN_URL, "JR 홋카이도 시간표 오타루 → 오샤만베")}, {ext(JR_IC_URL, "JR 홋카이도 IC 카드 안내(영어)")}. 어린이 요금은 스키 버스 ¥3,000, 리조트 라이너 ¥5,000, JR은 성인 요금의 절반입니다. 전용 차량과 렌터카 요금은 Niseko United가 안내하는 신치토세 공항 출발 기준 금액입니다.
          </p>
          <WinterSkiSameDayCards page="nisekoTransferTable" />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              니세코행 전용 차량 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            숙소에 따라 내릴 버스 정류장이 정해집니다.{" "}
            <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>니세코 숙박 지역 가이드(영어)</Link>에서 지역을 고른 뒤{" "}
            <Link href="/ko/guides/attractions/niseko-lift-ticket" style={linkStyle}>니세코 리프트권</Link>에서 리프트권 가격을 확인하세요. eSIM이 있으면 공항에 도착한 순간부터 버스 예약, 강설 관련 안내, 호텔 셔틀 전화번호를 휴대폰으로 확인할 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>버스</span>
          <h2 className={styles.sectionTitle}>삿포로에서 니세코까지 버스로 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            호텔 정류장까지 가려면 스키 버스를 예약하고, 예약 없이 타려면 주오버스 고속 니세코호를 이용하세요. <strong>니세코 스키 버스</strong>(주오버스 운행)는 삿포로역 북쪽 출구에서 7:50과 9:20에 출발해 마코마나이에 정차하고, 3시간 6분 후 히라후에 도착한 뒤 힐튼 니세코 빌리지와 안누푸리까지 갑니다. 요금은 편도 ¥6,000, 왕복 ¥10,000이며 2026년 12월 12일부터 2027년 3월 22일까지 운행합니다. <strong>홋카이도 리조트 라이너</strong>는 2026년 12월 2일부터 2027년 3월 31일까지 매일 삿포로 호텔에서 승객을 태우며, 요금은 스키 버스와 동일한 ¥6,000이며 승객의 예약이 있는 정류장에만 정차합니다. <strong>고속 니세코호</strong>는 삿포로역 앞에서 연중 하루 3편 운행하며, 굿찬까지 ¥2,320, 이로하까지 ¥2,820을 내릴 때 냅니다(IC 카드 사용 가능). 히라후에는 정차하지 않으므로 히라후에 묵는다면 굿찬에서 노선버스나 택시로 갈아타야 합니다. 클룩에서는 삿포로 호텔이나 공항에서 출발하는 좌석을 <K href={SHUTTLE_URL}>니세코 셔틀버스</K>로 예약할 수 있습니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>삿포로 ⇔ 니세코 버스 시간표, 2026-27 겨울</h3>
          <SimpleTable head={["노선", "출발", "도착", "성인 편도"]} rows={sapporoBusRows} />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-11. 출처: {ext(SKIBUS_URL, "니세코 버스 2026-27 스키 버스, 고속 니세코호 시간표")}, {ext(SKIBUS_EN_URL, "주오버스 스키 버스 페이지(영어)")}, {ext(NU_SAPPORO_URL, "Niseko United(영어)")}. 스키 버스는 주오버스 삿포로 터미널(0570-200-600)에서 예약하며, 운행 개시일과 종료일은 적설 상황에 따라 달라집니다. 고속 니세코호의 겨울 시간표는 2026년 12월 11일부터 적용되며, 주말에는 삿포로행 첫 버스가 13:18에 도착합니다. Niseko United는 12월부터 3월까지 폭설로 버스가 지연되거나 운행이 중단될 수 있다고 안내합니다.
          </p>
          <Stay22Map place="hirafu" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>삿포로–니세코 버스는 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            겨울 스키 버스와 리조트 라이너는 예약해야 하고, 고속 니세코호는 예약이 필요 없습니다. 스키 버스는 예약제(탑승 후 좌석은 자유석)이며 주오버스 삿포로 터미널에 전화하거나 주오버스의 영어 예약 양식으로 예약합니다. 리조트 라이너는 홋카이도 액세스 네트워크에서 예약하며 좌석이 예약된 정류장에만 정차합니다. Niseko United는 최소 3일 전에 예약하고, 좌석이 가장 빨리 매진되는 12월 하순~1월 초순에는 더 일찍 예약하라고 안내합니다. 리조트 라이너 좌석의 취소 수수료는 7~2일 전 30%, 전날 40%, 당일 50%, 사전 연락 없이 탑승하지 않으면 100%입니다. 스키도 하루 탈 예정이라면 주오버스의{" "}
            <strong>니세코 올 마운틴 스키 버스 패키지</strong>가 있습니다. 삿포로 또는 신치토세 공항 왕복 버스와 올 마운틴 1일권을 합쳐 ¥17,000(성인, 12월 12일~3월 22일)이며, 영어 예약 양식으로는 예약할 수 없으므로 왕복 요금으로 예약한 뒤 결제할 때 패키지를 요청하세요. 고속 니세코호는 아무 준비도 필요 없습니다. 삿포로역 앞에서 타고 내릴 때 IC 카드나 현금으로 요금을 내면 됩니다.
          </p>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-11. 출처: {ext(SKIBUS_EN_URL, "주오버스 지토세·삿포로 ⇔ 니세코 스키 버스와 패키지(영어)")}, {ext(LINER_URL, "홋카이도 액세스 네트워크 취소 규정")}, {ext(NU_SAPPORO_URL, "Niseko United(영어)")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>열차</span>
          <h2 className={styles.sectionTitle}>삿포로에서 니세코까지 직통 열차가 있나요?</h2>
          <p className={styles.bodyText}>
            하루 1편 있습니다. 쾌속 <strong>니세코 라이너</strong>가 삿포로를 17:50에 출발해 굿찬에 19:52에 도착합니다. 그 밖의 <strong>삿포로에서 니세코 기차</strong>는 모두 오타루에서 환승합니다. 삿포로에서 쾌속 에어포트로 약 32분 걸리는 오타루에서 굿찬행 열차가 하루 12편, 약 1시간 15분에 운행하므로 대기 시간을 포함하면 전체 약 2~2.5시간입니다. 성인 운임은 굿찬까지 ¥2,240, 니세코역까지 ¥2,530으로 버스보다 조금 싸지만, 두 역 모두 스키장까지는 노선버스나 택시로 이동해야 합니다. JR 홋카이도는 굿찬과 니세코까지 가는 승차권에 IC 카드를 사용할 수 없다고 안내합니다. 종이 승차권을 사거나{" "}
            <Link href="/ko/guides/transport/hokkaido-rail-pass" style={linkStyle}>홋카이도 레일패스</Link>로 탑승하세요. 폭설이 내리는 날에는 출발 전에 {ext("https://www3.jrhokkaido.co.jp/webunkou/", "JR 홋카이도 운행 정보")}를 확인하세요.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>삿포로 ⇔ 굿찬 열차 시간표, 2026년 12월</h3>
          <SimpleTable head={["열차", "출발", "도착", "성인 운임"]} rows={trainRows} />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-11. 출처: {ext(JR_DOWN_URL, "JR 홋카이도 시간표 오타루 → 오샤만베")}, {ext(JR_UP_URL, "오샤만베 → 오타루")}, {ext(JR_FARE_URL, "JR 홋카이도 간선 운임표")}(91~100km ¥2,240, 101~120km ¥2,530), {ext(JR_IC_URL, "JR 홋카이도 IC 카드 안내(영어)")}. 시간은 2026년 12월 시간표 기준이며 폭설 시 변경될 수 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>공항 출발</span>
          <h2 className={styles.sectionTitle}>신치토세 공항에서 니세코까지 어떻게 가나요?</h2>
          <p className={styles.bodyText}>
            삿포로를 먼저 거치지 말고, 예약한 스키 버스로 공항에서 바로 가세요. <strong>홋카이도 리조트 라이너</strong>는 2026년 12월 1일부터 2027년 3월 30일까지 매일 운행하며, 요금은 ¥6,000(어린이 ¥5,000)이고 직행으로 운행하면 히라후 제1주차장까지 약 2시간 30분, 루스츠를 거치면 약 10분 더 걸립니다. <strong>니세코 스키 버스</strong>는 2026년 12월 12일부터 2027년 3월 22일까지 국내선 터미널(8번 버스 승차장)에서 하루 4편 운행하며, 요금은 ¥6,000이고 도중에 휴게소에 정차합니다. 국내선으로 도착하면 45분, 국제선으로 도착하면 90분 이상 여유를 두세요. 리조트 라이너는 탑승 시간에 늦은 승객을 기다리지 않는다고 안내합니다. 먼저 시내에서 1박한다면 공항에서 시내까지 가는 방법은{" "}
            <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>신치토세공항 삿포로 쾌속 에어포트 예약·가격</Link>에 정리했습니다.
          </p>
          <SimpleTable head={["노선", "출발", "도착", "성인 편도"]} rows={airportBusRows} />
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-11. 출처: {ext(SKIBUS_URL, "니세코 버스 스키 버스 시간표")}, {ext(LINER_URL, "홋카이도 액세스 네트워크 공항 ⇔ 루스츠/니세코")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              니세코 셔틀버스 예약 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="출국 전에 예약"
          heading="니세코 스키 여행 전에 무엇을 예약해야 하나요?"
          intro="숙소에 따라 버스 정류장이 정해지므로 숙소를 먼저 예약하고 버스 좌석을 예약하세요. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 이용 날짜의 가격을 확인하세요."
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>수하물</span>
          <h2 className={styles.sectionTitle}>스키 가방이 있다면 삿포로에서 니세코까지 어떻게 가는 게 가장 좋나요?</h2>
          <p className={styles.bodyText}>
            예약제 스키 버스나 리조트 라이너가 가장 좋습니다. 스키는 가방에 넣어 짐칸에 싣고, 버스가 히라후와 니세코 빌리지의 호텔 앞에 정차하므로 역에서 짐을 들고 다닐 일이 없습니다. 홋카이도 액세스 네트워크의 리조트 라이너는 1인당 스키 장비와 일반 수하물 1개를 실을 수 있으며, 스키와 보드는 스키 가방이나 케이스에 넣어야 하고 스키 부츠를 신고 탑승할 수 없습니다. 클룩의 <K href={SHUTTLE_URL}>니세코 셔틀버스</K> 상품도 스키 또는 스노보드 장비와 일반 수하물 1개를 실을 수 있어 허용 기준이 같습니다. 주오버스 고속 니세코호는 큰 짐을 짐칸에 싣지만 일반 노선버스이므로, 일행이 각자 보드 가방과 캐리어를 가지고 있다면 원하는 시각에 출발하는 <K href={CAR_URL}>전용 차량</K>이 편합니다. Niseko United가 안내하는 공항 출발 전용 차량 요금은 차량 1대당 ¥25,000부터입니다. 열차를 이용하면 오타루에서 환승할 때, 그리고 굿찬역에서 버스나 택시를 탈 때까지 모든 짐을 직접 들고 이동해야 합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={CAR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              니세코행 전용 차량 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>스키장</span>
          <h2 className={styles.sectionTitle}>버스를 타기 전에 무엇을 준비해야 하나요?</h2>
          <p className={styles.bodyText}>
            리프트권, 장비 대여, 여행자 보험입니다. Niseko United의 1일권과 다일권 가격은{" "}
            <Link href="/ko/guides/attractions/niseko-lift-ticket" style={linkStyle}>니세코 리프트권</Link>, 강습, 장비 대여, 삿포로 출발 리프트권 + 버스 당일 투어 비교는{" "}
            <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>니세코 스키 투어(셔틀·리프트·렌탈)</Link>, 정규 슬로프 밖 활주, 구조 비용, 장비 관련 보장 내용은{" "}
            <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>에 정리했습니다. 같은 리조트 라이너 노선으로 루스츠에도 갈 수 있으며{" "}
            <Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={linkStyle}>루스츠 리프트권(영어)</Link>을 참고하세요. 삿포로에서 출발하는 겨울 스키 버스가 따로 있는{" "}
            <Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={linkStyle}>기로로(영어)</Link>도 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              니세코 호텔 보기 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="버스 예약 확인, 강설 관련 안내, 호텔 셔틀까지. 니세코에 가기 전에 모바일 데이터를 준비하세요." />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/ko/guides/attractions/niseko-lift-ticket", title: "니세코 리프트권 2026-27: 올 마운틴·개별권·야간권 가격" },
            { href: "/guides/attractions/where-to-stay-in-niseko", title: "니세코 숙박 지역 가이드(영어)" },
            { href: "/ko/guides/attractions/niseko-ski-tours", title: "니세코 스키 투어" },
            { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기" },
            { href: "/ko/guides/transport/new-chitose-airport-to-sapporo", title: "신치토세공항 삿포로 쾌속 에어포트 예약·가격" },
            { href: "/ko/guides/money/japan-ski-travel-insurance", title: "일본 스키 여행자 보험" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "일본 스키 여행 일정(영어)" },
            { href: "/guides/attractions/rusutsu-lift-ticket", title: "루스츠 리프트권(영어)" },
            { href: "/guides/attractions/kiroro-lift-ticket", title: "기로로 리프트권(영어)" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>삿포로에서 니세코까지, 성수기 전에 예약하세요</h2>
            <p className={styles.ctaBannerDesc}>
              스키 버스 좌석이나 전용 차량을 예약한 뒤 숙소를 예약하세요. 겨울철 버스 좌석은 12월 하순부터 빠르게 매진됩니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHUTTLE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                니세코 셔틀버스 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                니세코 호텔 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
