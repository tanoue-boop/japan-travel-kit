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
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { shinkansenTokyoOsaka, type KlookSameDayCard } from "../../../../lib/klook-links";
import {
  disneyAreaOsakaNightBus,
  nightBusArrivalCards,
  nightBusSameDayCards,
  nightBusTripPrep,
  tokyoOsakaBusRoute,
  vipLinerNightBusTokyoOsaka,
} from "../../../../lib/klook-links-p1204";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/transport/tokyo-to-osaka-night-bus) section by section as of
// 2026-12-09 (task jtk-20261209-TR01): same sections, tables, FAQ (5) and Klook CTAs in the same
// order, including the arrival-morning block added on 9 Dec. Every fare, time, date and source is
// the English page's; nothing is added.
// Title term: 도쿄 오사카 야간버스 — the phrase Korean guides and listings use for this trip
// (livejapan.com/ko a2000311, travel.interpark.com tna product titles, loop.day night-bus guide).
// Stop names as Korean guides write them: 바스타 신주쿠 (livejapan.com/ko a0002294).

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-to-osaka-night-bus";
const H1 = "도쿄 오사카 야간버스: 가격과 좌석 비교";
const TITLE = "도쿄 오사카 야간버스 가격과 좌석: 윌러, JR 드림호, VIP 라이너";
const DESC =
  "도쿄 오사카 야간버스는 8~10시간, 12월 밤 가장 싼 좌석 ¥3,000~¥8,900(신칸센 ¥13,870), 오사카 도착 6:00~7:30. 정류장, 짐 규정, 도착 후 아침까지 정리했습니다.";

const CHECKED = dateLabel("2026-12-04", LOCALE);
const CHECKED_MORNING = dateLabel("2026-12-09", LOCALE);

const JRBUS_FARE_URL = "https://timetable.nishinihonjrbus.co.jp/faretable/1-2-N.html";
const JRBUS_TT_URL = "https://www.jrbuskanto.co.jp/wp-content/uploads/e9_1.pdf";
const JRBUS_BAG_URL = "https://www.nishinihonjrbus.co.jp/trans/express/guide/caution/";
const WILLER_SEARCH_URL = "https://travel.willer.co.jp/en/bus_search/tokyo/all/osaka/all/";
const WILLER_BAG_URL = "https://willerexpress.com/st/3/en/pc/guide/departure.php";
const SMARTEX_URL = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const VIP3_URL = "https://vipliner.biz/bus-list/vip3/?lang=ENG";
const VIP_OSAKA_URL = "https://vipliner.biz/lounge/osaka/?lang=ENG";
const VIP_NAMBA_URL = "https://vipliner.biz/lounge/namba/?lang=ENG";
const KUROMON_INFO_URL = "https://kuromon.com/jp/information-center/";
const OSAKA_CASTLE_URL = "https://www.osakacastle.net/guide/";

const VIP_LINER_URL = klookFor(vipLinerNightBusTokyoOsaka.url, LOCALE);
const BUS_ROUTE_URL = klookFor(tokyoOsakaBusRoute.url, LOCALE);
const DISNEY_BUS_URL = klookFor(disneyAreaOsakaNightBus.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoOsaka.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

/** The first morning after the bus, in the order the places open (English page, read 9 Dec 2026). */
const morningRows: { place: string; open: string; why: string; cost: string }[] = [
  {
    place: "버스 도착",
    open: "5:59 오사카역(JR 드림호), 6:50 신오사카, 7:10 우메다, 7:30 난바(VIP 라이너 3호)",
    why: "도착 시각은 버스마다 다르므로 해당 버스 회사 시간표에서 예약한 버스를 확인하세요",
    cost: "—",
  },
  {
    place: "구로몬 시장(난바·닛폰바시)",
    open: "가장 이른 생선 가게 6:00(일요일·공휴일 휴무), 대부분의 가게 8:30~10:00",
    why: "이른 아침에 해산물 구이와 과일로 아침 식사",
    cost: "가게별 결제",
  },
  {
    place: "오사카 VIP 라운지(우메다)",
    open: "6:30~11:00(13:00~23:30에도 운영)",
    why: "씻고 옷을 갈아입고 캐리어를 맡길 수 있습니다. VIP 라이너 이용객이 아니어도 유료로 이용 가능",
    cost: "라운지 1시간 + 짐 보관 플랜 ¥1,500",
  },
  {
    place: "VIP 빌라 난바",
    open: "7:00~11:00(16:00~23:00에도 운영)",
    why: "난바 정류장에서 같은 방식으로 이용",
    cost: "유료, 라운지 페이지 참고",
  },
  {
    place: "구로몬 인포메이션 센터",
    open: "9:00~18:00, 매일",
    why: "음식을 먹을 수 있는 무료 휴게 공간과 화장실",
    cost: "무료",
  },
  {
    place: "오사카성 천수각",
    open: "9:00~18:00(입장 마감 17:30), 공원은 무료",
    why: "내부에 물품 보관함이 없어 매표소에서 짐을 맡아 줍니다",
    cost: "성인 ¥1,200, 짐 1개당 ¥100(9:00~17:30)",
  },
];

type Row = { company: string; seat: string; time: string; fare: string; stops: ReactNode; booking: string };

const rows: Row[] = [
  {
    company: "JR 버스, 세이슌 에코 드림",
    seat: "4열",
    time: "약 8시간 30분(도쿄역 21:30 → 오사카역 5:59)",
    fare: "날짜별 ¥3,300~¥12,500(초특가 ¥2,500~¥2,900, 좌석 한정)",
    stops: "도쿄역 야에스 남쪽 출구, 바스타 신주쿠 → 오사카역 JR 고속버스 터미널",
    booking: "kousokubus.net, 1개월 1일 전 10:00부터",
  },
  {
    company: "JR 버스, 그랜드림",
    seat: "3열 독립 좌석",
    time: "야간 운행, 소요 시간은 위와 동일",
    fare: "날짜별 ¥5,000~¥14,500",
    stops: "도쿄역, 바스타 신주쿠 등 도쿄 시내 정류장 → 오사카역",
    booking: "kousokubus.net",
  },
  {
    company: "JR 버스, 드림 릴리에(Dream Relier)",
    seat: "Advance(3열) 또는 Precious(반개인실)",
    time: "야간",
    fare: "Advance ¥11,000~¥15,000, Precious ¥15,000~¥19,000",
    stops: "도쿄·신주쿠 → 오사카역",
    booking: "kousokubus.net",
  },
  {
    company: "윌러 익스프레스(WILLER EXPRESS)",
    seat: "4열, 3열, 최상급 3열 좌석",
    time: "약 8~10시간(예: 신주쿠 24:55 → 우메다 08:50)",
    fare: "4열 ¥4,800~¥8,600, 3열 ¥7,000~¥8,400, 최상급 좌석 ¥9,400~¥14,900",
    stops: "신주쿠역, 이케부쿠로, 도쿄 디즈니랜드·디즈니씨 → 윌러 버스터미널 우메다, 교토",
    booking: "WILLER TRAVEL(영어)",
  },
  {
    company: "긴테쓰 버스와 니시도쿄 버스",
    seat: "화장실이 있는 3열 좌석 버스",
    time: "야간(신주쿠 21:10 → 교토 5:00부터)",
    fare: "¥6,900~¥10,900",
    stops: "바스타 신주쿠 4층, 도쿄 → 교토역 하치조 출구를 거쳐 오사카",
    booking: "WILLER TRAVEL에서 판매",
  },
  {
    company: "저가 버스 회사(예: JAM JAM EXPRESS)",
    seat: "4열",
    time: "야간(디즈니 리조트 22:20 → 우메다 6:45부터)",
    fare: "¥3,000부터",
    stops: "버스터미널 도쿄 야에스, 디즈니 리조트 → 우메다, 난바",
    booking: "WILLER TRAVEL, 짐칸 수하물 120cm·10kg 이하",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "도쿄에서 오사카까지 가는 야간버스 요금은 얼마인가요?",
    a: `일반 좌석이나 3열 좌석은 날짜에 따라 편도 약 ¥3,000~¥15,000이며, 반개인실 좌석은 최대 ¥19,000입니다. WILLER TRAVEL 검색 결과, 12월 날짜별 최저가 좌석 요금은 ¥3,000~¥8,900이었고, JR의 4열 세이슌 에코 드림은 날짜별 ¥3,300~¥12,500, 3열 그랜드림은 ¥5,000~¥14,500입니다. 주말과 공휴일 밤이 가장 비쌉니다. ${CHECKED} 확인.`,
  },
  {
    q: "도쿄에서 오사카로 가는 야간버스는 어디에서 출발하나요?",
    a: "대부분 바스타 신주쿠(신주쿠역 신남쪽 출구의 고속버스 터미널)와 도쿄역(JR 버스는 야에스 남쪽 출구, 그 밖의 버스는 버스터미널 도쿄 야에스)에서 출발하며, 일부 버스는 이케부쿠로와 도쿄 디즈니 리조트에서 출발합니다. 오사카에서는 오사카역, 우메다, 난바에서 하차합니다.",
  },
  {
    q: "야간버스에 캐리어를 실을 수 있나요?",
    a: "보통 중형 캐리어 1개를 실을 수 있습니다. JR 버스는 1인당 1개를 짐칸에 실을 수 있고 가로, 세로, 높이의 합이 1.5m 이내여야 하며 대형 여행용 캐리어는 짐칸에 실을 수 없습니다. 윌러 익스프레스는 155cm 이하의 짐을 최대 2개까지 실을 수 있지만 2층 버스에는 짐칸이 없습니다. 일부 저가 버스 회사는 수하물 크기와 무게를 120cm, 10kg 이하로 제한합니다.",
  },
  {
    q: "야간버스는 오사카에 몇 시에 도착하나요?",
    a: "대략 6:00~9:00 사이입니다. 도쿄역에서 21:30에 출발하는 JR의 첫 드림호는 오사카역에 5:59에 도착하고, 바스타 신주쿠에서 21:15에 출발하는 VIP 라이너는 난바에 7:30, 신주쿠를 24:55에 출발하는 윌러 버스는 우메다에 08:50에 도착합니다. 도착 시각은 버스마다 다르므로 해당 버스 회사 시간표에서 예약한 버스를 확인하세요. 2026년 12월 9일 확인.",
  },
  {
    q: "야간버스로 도착한 이른 아침에 오사카에서 무엇을 할 수 있나요?",
    a: "짐을 맡기고 아침을 먹은 뒤 9:00부터 관광을 시작하세요. 우메다의 오사카 VIP 라운지는 6:30에 문을 열고 라운지 1시간과 짐 보관을 묶은 플랜을 ¥1,500에 판매합니다. 구로몬 시장에서 가장 일찍 문을 여는 생선 가게는 6:00에, 대부분의 가게는 10:00까지 문을 엽니다. 오사카성 천수각은 9:00에 문을 열고 매표소에서 짐을 1개당 ¥100에 맡아 줍니다. 2026년 12월 9일 라운지, 시장, 오사카성 사이트에서 확인했습니다.",
  },
];

const arrivalCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusArrivalCards[0], LOCALE, {
    label: "오사카 주유패스",
    kind: "패스 · 첫날",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "버스 정류장에서 바로 지하철과 시내버스를 탈 수 있고, 오사카성 천수각(9:00부터)과 톤보리 리버 크루즈도 이용할 수 있어 도착 당일에는 패스 하나로 다닐 수 있습니다.",
  }),
  withKlookLocale(nightBusArrivalCards[1], LOCALE, {
    label: "구로몬 시장·도톤보리 소규모 먹거리 투어",
    kind: "투어 · 오전",
    ctaLabel: "구로몬·도톤보리 투어 보기 →",
    why: "난바 정류장에서 걸어서 가까운 곳에서 10:00에 시작합니다. 체크인을 기다리는 대신 시장에서 아침을 먹을 수 있습니다.",
  }),
  withKlookLocale(nightBusArrivalCards[2], LOCALE, {
    label: "오사카성·니시노마루 정원 단체 도보 투어",
    kind: "투어 · 오전",
    ctaLabel: "오사카성 도보 투어 보기 →",
    why: "오사카성 공원은 천수각이 9:00에 문을 열기 전에도 들어갈 수 있습니다. 짐을 호텔에 맡기고 가이드와 함께하는 도보 투어로 도착 당일 오전을 보낼 수 있습니다.",
  }),
  withKlookLocale(nightBusArrivalCards[3], LOCALE, {
    label: "난바 주변 호텔",
    kind: "호텔 · 도착일",
    ctaLabel: "난바 호텔 보기 →",
    why: "VIP 라이너와 여러 저가 버스가 난바에 도착합니다. 난바의 호텔에 아침부터 짐을 맡길 수 있으며, 예약할 때 얼리 체크인이 가능한지 문의하세요.",
  }),
  withKlookLocale(nightBusArrivalCards[4], LOCALE, {
    label: "유니버설 스튜디오 재팬 주변 호텔",
    kind: "호텔 · USJ",
    ctaLabel: "USJ 주변 호텔 보기 →",
    why: "버스에서 내려 바로 테마파크로 갑니다. 유니버설 시티의 호텔에 캐리어를 맡기고 오전 중에 입구에 도착할 수 있습니다.",
  }),
  withKlookLocale(nightBusArrivalCards[5], LOCALE, {
    label: "간토 ⇄ 간사이 당일 수하물 배송",
    kind: "수하물 · 5%",
    ctaLabel: "당일 수하물 배송 보기 →",
    why: "버스 짐칸에 캐리어를 1개만 실을 수 있을 때 이용할 수 있습니다. 도쿄의 호텔에 11:00까지 큰 캐리어를 맡기면 같은 날 21:00까지 오사카 호텔에 도착합니다.",
  }),
  withKlookLocale(nightBusArrivalCards[6], LOCALE, {
    label: "클룩 일본 eSIM",
    kind: "모바일 데이터",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "수하물 카운터, 호텔, 아침 6시 첫 열차까지 가는 지도와 전날 밤 버스 회사에서 오는 탑승 안내 이메일을 모두 휴대폰으로 확인합니다.",
  }),
];

const sameDayCards: KlookSameDayCard[] = [
  withKlookLocale(nightBusSameDayCards[0], LOCALE, {
    label: "VIP 라이너 도쿄 – 오사카·교토 야간버스",
    kind: "야간버스",
    ctaLabel: "VIP 라이너 야간버스 보기 →",
    why: "영어로 예매할 수 있는 야간버스입니다. 요금은 하나, 짐칸에 캐리어 1개, 호텔 1박 숙박비를 아낄 수 있습니다.",
  }),
  withKlookLocale(nightBusSameDayCards[1], LOCALE, {
    label: "우메다(오사카역) 주변 호텔",
    kind: "호텔 · 도착일",
    ctaLabel: "우메다 호텔 보기 →",
    why: "야간버스는 대략 6:00~9:00에 오사카역과 우메다에 도착합니다. 이곳의 호텔은 체크인 전까지 짐을 맡아 줍니다.",
  }),
  withKlookLocale(nightBusSameDayCards[2], LOCALE, {
    label: "도쿄 → 오사카 신칸센 티켓",
    kind: "신칸센",
    ctaLabel: "도쿄 → 오사카 티켓 보기 →",
    why: "원하는 날짜의 버스가 매진되었다면 노조미로 약 2시간 30분이면 이동할 수 있고 예매 마감 시간도 없습니다.",
  }),
  withKlookLocale(nightBusSameDayCards[3], LOCALE, {
    label: "클룩 일본 eSIM",
    kind: "모바일 데이터",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "바스타 신주쿠의 승차장 번호, 버스의 현재 위치, 아침 6시에 호텔까지 가는 길을 모두 휴대폰으로 확인합니다.",
  }),
];

const tripPrep = [
  withKlookLocale(nightBusTripPrep[0], LOCALE, {
    label: "도쿄 → 오사카 버스 티켓(전체 운행 회사)",
    ctaLabel: "도쿄 → 오사카 버스 비교 →",
    why: "여러 운행 회사의 주간·야간 버스를 원하는 날짜로 한 페이지에서 비교할 수 있습니다. 금요일과 공휴일 밤에는 저렴한 좌석부터 매진됩니다.",
  }),
  withKlookLocale(nightBusTripPrep[1], LOCALE, {
    label: "도쿄·디즈니 지역 – 오사카 야간버스",
    ctaLabel: "디즈니 지역 출발 야간버스 보기 →",
    why: "도쿄 디즈니 리조트에서 탈 수 있으므로 도쿄 여행 마지막 날을 테마파크에서 보내고 시내로 돌아가지 않아도 됩니다.",
    guide: { href: "/ko/guides/transport/tokyo-to-osaka-shinkansen", label: "신칸센으로 가는 방법 →" },
  }),
  withKlookLocale(nightBusTripPrep[2], LOCALE, {
    label: "우메다(오사카역) 주변 호텔",
    ctaLabel: "우메다 호텔 보기 →",
    why: "아침 6시에 도착한 뒤 캐리어를 맡기고 샤워할 곳입니다.",
    guide: { href: "/guides/attractions/where-to-stay-in-osaka", label: "오사카 숙소 지역 가이드(영어) →" },
  }),
  withKlookLocale(nightBusTripPrep[3], LOCALE, {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "버스 회사의 전자 승차권과 탑승 안내는 이메일이나 앱으로 오므로 버스를 타기 전에 모바일 데이터가 필요합니다.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄 오사카 야간버스" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoToOsakaNightBusPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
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
            도쿄에서 오사카까지 가장 저렴하게 가는 방법은 야간버스입니다. 날짜별 요금, 좌석 선택 방법, 캐리어 적재 가능 여부를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "JR 버스·윌러 요금 기준", "야간 8~10시간"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>소요 시간</p>
                <p className={styles.verdictStatValue}>약 8~10시간</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>12월 최저가 좌석</p>
                <p className={styles.verdictStatValue}>¥3,000~¥8,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>신칸센을 탄다면</p>
                <p className={styles.verdictStatValue}>¥13,870, 약 2시간 30분</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>도쿄 오사카 야간버스</strong>는 약 8~10시간이 걸리며, 대략 20:30~1:00에 출발해 6:00~9:00에 오사카에 도착합니다.
              WILLER TRAVEL 검색 결과, 12월 날짜별 최저가 좌석 요금은 ¥3,000~¥8,900이었고, JR의 4열 세이슌 에코 드림은 날짜별
              ¥3,300~¥12,500입니다. 신칸센 자유석 ¥13,870과 비교하면 <strong>야간버스</strong>로 약 ¥5,000~¥10,900과 호텔 1박
              숙박비를 아낄 수 있습니다. 운행 회사 요금, {CHECKED} 확인.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.6rem" }}>
              <strong>도착:</strong> JR 드림호는 오사카역에 5:59, 바스타 신주쿠에서 21:15에 출발하는 VIP 라이너는 난바에 7:30에
              도착합니다(예약한 버스의 도착 시각은 해당 버스 회사 시간표에서 확인하세요). 이른 시간에 문을 여는 곳은 우메다의 오사카 VIP 라운지(6:30부터, 유료,
              짐 보관 플랜 있음), 구로몬 시장에서 가장 일찍 문을 여는 생선 가게(6:00부터), 짐을 1개당 ¥100에 맡아 주는 오사카성 매표소(9:00부터)입니다.{" "}
              <a href="#osaka-early-morning">도착 당일 아침에 할 일</a>
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카로 가는 야간버스는 어떤 버스를 예매해야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>잠을 자고 싶다면 3열 좌석, 가격이 가장 중요하다면 4열 좌석을 고르세요.</strong> 대표적인 야간버스는 JR의 드림호와 윌러 익스프레스(WILLER EXPRESS)입니다. 요금은 회사보다 날짜에 따라 훨씬 크게 달라지며, 금요일과 공휴일, 연말에 출발하는 야간버스 요금이 가장 비쌉니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["운행 회사", "좌석 종류", "소요 시간", "요금(성인, 편도)", "출발 → 도착", "예매"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td style={cell}><strong>편안함을 원한다면 3열, 비용을 아끼려면 4열</strong></td>
                    <td style={cell}>야간 8~10시간</td>
                    <td style={cell}>¥3,000부터, 12월 날짜별 최저가 좌석은 ¥3,000~¥8,900</td>
                    <td style={cell}>바스타 신주쿠 또는 도쿄역 → 오사카역·우메다</td>
                    <td style={cell}>주말은 일찍 예매하세요. JR은 1개월 1일 전부터 예매가 시작됩니다</td>
                  </tr>
                  {rows.map((r) => (
                    <tr key={r.company}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.company}</td>
                      <td style={cell}>{r.seat}</td>
                      <td style={cell}>{r.time}</td>
                      <td className={styles.tdPrice} style={cell}>{r.fare}</td>
                      <td style={cell}>{r.stops}</td>
                      <td style={cell}>{r.booking}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-04. 출처: {ext(JRBUS_FARE_URL, "니시니혼 JR 버스 도쿄 ⇔ 오사카 요금")}(좌석 종류별 현재 요금),{" "}
            {ext(JRBUS_TT_URL, "JR 버스 간토 드림호 시각표(PDF)")}(도쿄역 21:30 → 오사카역 5:59, 1개월 1일 전부터 판매),{" "}
            {ext(WILLER_SEARCH_URL, "WILLER TRAVEL 도쿄 → 오사카 검색")}(12월 달력과 12월 4일에 표시된 버스, 운행 회사 요금). 요금은
            날짜에 따라 달라지므로 예매 페이지에서 여행 날짜에 해당하는 요금을 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 VIP 라이너 야간버스 보기 →
            </KlookLink>
            <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              도쿄 → 오사카 버스 비교 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="osaka-early-morning">
          <span className={styles.sectionLabel}>도착 당일 아침</span>
          <h2 className={styles.sectionTitle}>야간버스로 도착한 이른 아침에 오사카에서 무엇을 할 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>먼저 짐을 맡기고, 관광지가 문을 여는 9:00까지 아침을 먹고 주변을 둘러보세요.</strong> 야간버스는 5:59(JR, 오사카역)부터
            7:30쯤(VIP 라이너, 난바) 사이에 도착하므로 오후 체크인까지 몇 시간이 남습니다. 오전에는 호텔이나 라운지에 캐리어를 맡긴 뒤 구로몬 시장에서 아침을 먹고, 무료로 입장할 수 있는 오사카성 공원을 둘러보거나 바로 유니버설 스튜디오 재팬으로 갈 수 있습니다. 천수각(¥1,200)과 우메다 스카이빌딩 전망대(¥2,000, 15:00까지)까지 가는 날이라면 <Link href="/ko/guides/attractions/osaka-attractions-pass" style={linkStyle}>오사카 주유패스</Link>(1일권 ¥3,500) 한 장으로 지하철과 두 곳의 입장이 해결됩니다.
          </p>
        </section>

        <KlookSameDayCards
          heading="오사카에 6~7시에 도착하나요? 전날 예약해 두세요"
          cards={arrivalCards}
          adPlacement="arrival-cards"
          locale={LOCALE}
          footnote={
            <>
              도착 당일 아침 계획:{" "}
              <Link href="/guides/attractions/osaka-kuromon-market-tour" style={linkStyle}>구로몬 시장 음식 투어와 영업시간(영어)</Link>,{" "}
              <Link href="/guides/attractions/usj-hotels" style={linkStyle}>유니버설 스튜디오 재팬 주변 호텔(영어)</Link>, 날짜별{" "}
              <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>오사카 4일 일정(영어)</Link>.
            </>
          }
        />

        <section className={styles.bodySection}>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["장소", "운영 시작", "먼저 가는 이유", "비용"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td style={cell}><strong>6:30~7:00에 짐 맡기기, 9:00부터 관광</strong></td>
                    <td style={cell}>캐리어를 맡기고 아침을 먹은 뒤 오사카성이나 USJ로</td>
                    <td style={cell}>짐을 맡아 줄 호텔은 전날 예약하세요</td>
                  </tr>
                  {morningRows.map((r) => (
                    <tr key={r.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r.place}</td>
                      <td style={cell}>{r.open}</td>
                      <td style={cell}>{r.why}</td>
                      <td style={cell}>{r.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-09. {ext(VIP3_URL, "VIP 라이너 3호 시각표")}(바스타 신주쿠 21:15 → 난바 7:30),{" "}
            {ext(VIP_OSAKA_URL, "오사카 VIP 라운지")}, {ext(VIP_NAMBA_URL, "VIP 빌라 난바")},{" "}
            {ext(KUROMON_INFO_URL, "구로몬 인포메이션 센터")}, {ext(OSAKA_CASTLE_URL, "오사카성 천수각 이용 안내")}(운영 시간과 짐 보관),{" "}
            {ext(JRBUS_TT_URL, "JR 버스 간토 드림호 시각표")}. 연말연시에는 운영 시간이 다르며, 오사카성 천수각은 12월 28일~1월 1일
            휴관합니다.
          </p>
          <p className={styles.bodyText}>
            난바, 우메다, 근교 여행 등 나머지 일정은{" "}
            <Link href="/guides/attractions/osaka-4-day-itinerary" style={linkStyle}>오사카 4일 일정(영어)</Link>에 정리했습니다. 버스로
            도착한 날 테마파크에 간다면 입구까지 걷는 거리를 기준으로{" "}
            <Link href="/guides/attractions/usj-hotels" style={linkStyle}>유니버설 스튜디오 재팬 호텔(영어)</Link>을 비교하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카까지 가는 야간버스 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            <strong>약 ¥3,000~¥15,000(반개인실 ¥19,000)이며, 날짜와 좌석 종류에 따라 달라집니다.</strong> WILLER TRAVEL의 12월 달력에서 가장
            싼 좌석은 평일 야간 ¥3,000, 연말 ¥8,600~¥8,900이었습니다. 윌러 익스프레스 자체 4열 좌석은 ¥4,800~¥8,600, 최상급 3열 좌석은
            최대 ¥14,900이었습니다. JR은 최저 요금과 최고 요금을 공개하고 있으며, 4열 세이슌 에코 드림은 ¥3,300~¥12,500, 3열 그랜드림은
            ¥5,000~¥14,500, 드림 릴리에 반개인실 좌석은 최대 ¥19,000입니다. 따라서 도쿄에서 오사카까지 가장 저렴하게 가려면 주중 밤 4열
            좌석을 일찍 예매하세요. JR의 초특가 요금 ¥2,500~¥2,900은 좌석이 한정되어 있고 변경할 수 없습니다.
          </p>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-04. {ext(WILLER_SEARCH_URL, "WILLER TRAVEL 도쿄 → 오사카")},{" "}
            {ext(JRBUS_FARE_URL, "니시니혼 JR 버스 요금표")}.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>버스 vs 신칸센</span>
          <h2 className={styles.sectionTitle}>야간버스와 신칸센 중 무엇이 더 나은가요?</h2>
          <p className={styles.bodyText}>
            <strong>비용만 보면 야간버스가 더 낫고, 다음 날 컨디션은 좌석에서 얼마나 편하게 잘 수 있는지에 달려 있습니다.</strong> 버스는 ¥13,870의
            신칸센 자유석보다 약 ¥5,000~¥10,900 저렴하고 호텔 1박 숙박비도 아낄 수 있지만, 8~10시간이 걸리고 가게가 문을 열기 전에
            오사카에 도착합니다. 노조미는 약 2시간 30분이 걸리며 미리 예매할 필요가 없습니다. 요금, 소요 시간, JR 패스 규정은{" "}
            <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>도쿄 오사카 신칸센 가이드</Link>에 정리했습니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "야간버스", "신칸센(노조미)"].map((h) => (
                      <th key={h || "row"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td style={cell}><strong>¥5,000~¥10,900과 호텔 1박 숙박비 절약</strong></td>
                    <td style={cell}>5시간 30분~7시간 30분과 하룻밤 수면 시간 절약</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>요금</td>
                    <td style={cell}>12월 날짜별 최저가 좌석 ¥3,000~¥8,900</td>
                    <td style={cell}>자유석 ¥13,870, 지정석 ¥14,720(smartEX ¥14,520)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>소요 시간</td>
                    <td style={cell}>약 8~10시간</td>
                    <td style={cell}>약 2시간 30분(중앙값 2시간 27분)</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>짐</td>
                    <td style={cell}>짐칸에 중간 크기 캐리어 1개(규정은 회사별)</td>
                    <td style={cell}>가로·세로·높이의 합이 160cm를 넘는 짐은 특대 수하물 공간이 있는 지정석 예매 필요</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>예매</td>
                    <td style={cell}>필요, 주말에는 저렴한 좌석이 매진됨</td>
                    <td style={cell}>자유석은 좌석 예약 불필요</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-04. {ext(SMARTEX_URL, "smartEX 자유석 요금")}(도쿄–신오사카 ¥13,870). 지정석 요금, 소요 시간, 수하물
            규정은 신칸센 가이드를 위해 2026년 11월 30일에 확인한 내용이며, 버스 요금은 {ext(WILLER_SEARCH_URL, "WILLER TRAVEL")} 기준입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              도쿄 → 오사카 신칸센 티켓 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="오사카 여행과 함께 예약할 것" cards={sameDayCards} locale={LOCALE} />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>출발</span>
          <h2 className={styles.sectionTitle}>도쿄에서 오사카로 가는 야간버스는 어디에서 출발하나요?</h2>
          <p className={styles.bodyText}>
            <strong>주로 바스타 신주쿠와 도쿄역입니다.</strong> JR 드림호는 도쿄역 야에스 남쪽 출구와 신주쿠역 신남쪽 출구의 고속버스
            터미널인 바스타 신주쿠에서 출발합니다. 윌러 익스프레스는 신주쿠역, 이케부쿠로, 도쿄 디즈니랜드·디즈니씨 정류장에서 탈 수
            있고, 일부 저가 버스는 버스터미널 도쿄 야에스를 이용합니다. 오사카에서 JR 버스는 오사카역 JR 고속버스 터미널, 윌러는 우메다에 있는 전용 버스터미널, 그 밖의 버스는 난바에 도착합니다. 도착지에서 호텔까지 이동하는 방법은{" "}
            <Link href="/ko/guides/transport/osaka-transportation" style={linkStyle}>오사카 교통 가이드</Link>에 있습니다. 교토로 간다면
            오사카행 버스 중 상당수가 교토역에 먼저 정차합니다.{" "}
            <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>도쿄에서 교토 가는 법</Link>을 참고하세요.
          </p>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-04. {ext(JRBUS_TT_URL, "JR 버스 간토 드림호 시각표")},{" "}
            {ext(WILLER_SEARCH_URL, "WILLER TRAVEL 도쿄 → 오사카")}(버스별 승차·하차 장소).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DISNEY_BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              디즈니 지역 출발 야간버스 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>짐</span>
          <h2 className={styles.sectionTitle}>야간버스에 캐리어를 실을 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>보통 중형 캐리어 1개를 실을 수 있습니다. 예매 전에 회사별 규정을 확인하세요.</strong> 짐칸은 승객이 함께 쓰고 회사마다 제한이
            다르며, 너무 큰 캐리어는 탑승 시 적재가 거부될 수 있습니다.
          </p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["운행 회사", "짐칸", "크기 제한", "차내 반입"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td style={cell}><strong>1인당 캐리어 1개</strong></td>
                    <td style={cell}>세 변의 합 150cm 이내</td>
                    <td style={cell}>작은 가방만</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>JR 버스(드림호)</td>
                    <td style={cell}>1개</td>
                    <td style={cell}>세 변의 합 1.5m 이내, 대형 여행용 캐리어는 적재 불가</td>
                    <td style={cell}>세 변의 합 1m 이내</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>윌러 익스프레스</td>
                    <td style={cell}>최대 2개, 2층 버스는 짐칸 없음</td>
                    <td style={cell}>1개당 155cm</td>
                    <td style={cell}>합계 10kg 미만</td>
                  </tr>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>WILLER에서 예매할 수 있는 다른 버스 회사</td>
                    <td style={cell}>1개</td>
                    <td style={cell}>JAM JAM EXPRESS: 120cm, 10kg</td>
                    <td style={cell}>회사별</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={note}>
            최종 확인: 2026-12-04. {ext(JRBUS_BAG_URL, "니시니혼 JR 버스 이용 시 주의사항")},{" "}
            {ext(WILLER_BAG_URL, "윌러 익스프레스 수하물 규정")}. 클룩의 VIP 라이너 상품은 30kg 이하 캐리어 1개를 허용합니다.
          </p>
          <p className={styles.bodyText}>
            큰 캐리어는 야마토 운수의 다큐빈(TA-Q-BIN)으로 미리 보내는 편이 수월합니다. 요금과 접수 마감 시간은{" "}
            <Link href="/guides/transport/japan-luggage-delivery" style={linkStyle}>일본 수하물 배송 가이드(영어)</Link>에 있습니다.
          </p>
        </section>

        <KlookTripPrep
          label="출발 전 예약"
          heading="오사카행 야간버스와 함께 무엇을 예약해야 하나요?"
          intro="금요일과 공휴일, 연말에 출발하는 야간버스 좌석이 가장 먼저 매진됩니다. 그다음은 아침에 짐을 맡길 숙소와 모바일 데이터입니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 내 날짜의 가격을 확인하세요."
          items={tripPrep}
        />

        <HotelStayBlock city="osaka" areas={["umeda", "namba"]} />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/ko/guides/transport/tokyo-to-osaka-shinkansen", title: "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분" },
            { href: "/ko/guides/transport/tokyo-to-kyoto", title: "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법" },
            { href: "/ko/guides/transport/osaka-transportation", title: "오사카 교통 2026: 지하철 요금·1일권·ICOCA 총정리" },
            { href: "/guides/transport/japan-luggage-delivery", title: "일본 수하물 배송 2026: 다큐빈 요금과 마감 시간(영어)" },
            { href: "/guides/transport/shinkansen-guide", title: "신칸센 가이드 2026: 티켓, 패스, 처음 타는 사람을 위한 팁(영어)" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "오사카 숙소 지역 2026: 난바, 우메다, 신오사카 비교(영어)" },
            { href: "/ko", title: "한국어 가이드 전체 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>야간버스로 도쿄에서 오사카까지</h2>
            <p className={styles.ctaBannerDesc}>
              주말에는 저렴한 좌석부터 매진됩니다. 버스를 예매한 뒤 내리는 곳 근처의 호텔을 예약하세요.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={VIP_LINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                클룩에서 야간버스 보기 →
              </KlookLink>
              <KlookLink href={BUS_ROUTE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                도쿄 → 오사카 버스 전체 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
