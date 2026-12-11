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
import KlookTourPicks from "../../../../components/KlookTourPicks";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  furanoBieiBluePondDayTour,
  japanWinterStayAreas,
  jrHokkaidoRailPass,
  klookEsim,
  newChitoseAirportTransfers,
  otaruSnowParkDayTour,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/transport/hokkaido-rail-pass, as of 2026-12-08 (task
// jtk-20261207-TR03). Same sections, tables, FAQ (10) and Klook CTAs as the English page, in the
// same order. Every price, date and source is the English page's (JR Hokkaido, checked 3 Nov 2026);
// nothing added and no first-hand claims.
// Title term: JR 홋카이도 레일패스. JR Hokkaido's own Korean pages
// (jrhokkaido.co.jp/global/korean/ticket/railpass/) write "홋카이도 레일 패스" and
// "삿포로-후라노 에리어 패스"; 12go.asia/ko and waug write "JR Hokkaido 레일 패스" /
// "JR 홋카이도 레일패스"; myrealtrip lists "JR홋카이도 삿포로-후라노 에리어패스".
// Klook ad id: the spare list in data/klook-adids.json was empty on 8 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/hokkaido-rail-pass";
const TITLE = "JR 홋카이도 레일패스 2026: 5일 ¥22,000, 가격과 본전 계산";
const H1 = "JR 홋카이도 레일패스(2026): 가격, 탈 수 있는 열차, 이득 여부";
const DESC =
  "JR 홋카이도 레일패스 가격: 사전 구매 시 5일 ¥22,000, 7일 ¥28,000, 10일 ¥37,000. 이용할 수 있는 열차, 신칸센이 제외되는 이유, 패스가 더 저렴해지는 일정을 정리했습니다.";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const PASS_5 = "¥22,000";
const PASS_7 = "¥28,000";
const PASS_10 = "¥37,000";

const PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const AREA_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const TRANSFER_URL = klookFor(newChitoseAirportTransfers.url, LOCALE);
const FURANO_TOUR_URL = klookFor(furanoBieiBluePondDayTour.url, LOCALE);
const SAPPORO_HOTELS_URL = klookFor(japanWinterStayAreas[6].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const sourceLink = { color: "var(--text)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 표 1: JR 홋카이도 공식 가격표. */
const priceRows = [
  { type: "연속 5일", adultPre: PASS_5, adultStation: "¥23,000", childPre: "¥11,000", childStation: "¥11,500" },
  { type: "연속 7일", adultPre: PASS_7, adultStation: "¥29,000", childPre: "¥14,000", childStation: "¥14,500" },
  { type: "연속 10일", adultPre: PASS_10, adultStation: "¥38,000", childPre: "¥18,500", childStation: "¥19,000" },
];

/** 표 2: 패스로 이용할 수 있는 것. */
const coverageRows = [
  {
    service: "JR 홋카이도 특급, 쾌속, 보통열차",
    allowed: "✓ 포함",
    note: "일반실 지정석 또는 자유석. 현재 특급은 모두 전석 지정석이므로 탑승 전에 지정석 승차권을 발급받으세요. 추가 요금은 없습니다.",
  },
  {
    service: "쾌속 에어포트(신치토세 공항 ⇄ 삿포로 ⇄ 오타루)",
    allowed: "✓ 포함",
    note: "공항 구간은 자유석 정규 요금으로 편도 ¥1,230이므로, 공항에 도착하자마자 패스를 이용할 수 있습니다.",
  },
  {
    service: "일부 JR 홋카이도 버스",
    allowed: "△ 일부 노선",
    note: "JR 홋카이도가 이용 가능한 노선을 PDF로 안내합니다. 도시 간 버스와 임시 버스는 제외됩니다.",
  },
  {
    service: "홋카이도 신칸센(신하코다테호쿠토역 이남 구간)",
    allowed: "✗ 이용 불가",
    note: "JR 홋카이도가 명시적으로 제외합니다. 신하코다테호쿠토에서 도쿄까지는 정규 요금으로 ¥23,760인 별도 승차권이 필요합니다.",
  },
  {
    service: "그린카(1등석)",
    allowed: "✗ 추가 요금",
    note: "패스와 별도로 특급 요금과 그린카 요금을 내야 합니다.",
  },
  {
    service: "삿포로 지하철, 노면전차, 도난 이사리비 철도",
    allowed: "✗ 이용 불가",
    note: "패스는 JR 개찰구 안에서만 쓸 수 있습니다. 삿포로 시내에서는 Kitaca/Suica 카드나 지하철 1일권이 필요합니다.",
  },
  {
    service: "SL 겨울 습원호(SL Fuyu-no-Shitsugen, 겨울 증기기관차)",
    allowed: "✗ 지정석 요금 별도",
    note: "JR 홋카이도 안내에 따르면 이 열차는 별도의 지정석 요금이 필요합니다.",
  },
];

/** 표 3: 계산에 쓴 정규 요금. 모두 편도. */
const fareRows = [
  { journey: "신치토세 공항 → 삿포로(쾌속 에어포트, 자유석)", fare: "¥1,230", note: "지정석 u시트 차량은 ¥2,230." },
  { journey: "삿포로 → 오타루(쾌속 에어포트, 자유석)", fare: "¥800", note: "지정석 ¥1,800." },
  { journey: "삿포로 → 아사히카와(특급 라일락(Lilac) / 카무이(Kamui))", fare: "¥5,440", note: "JR 홋카이도 모델 코스 기준 1시간 25분." },
  { journey: "삿포로 → 후라노(후라노 라벤더 익스프레스)", fare: "¥5,440", note: "여름에만 운행, 약 2시간. 아사히카와–후라노 보통열차 ¥1,380, 아사히카와–비에이 ¥680." },
  { journey: "삿포로 → 노보리베쓰(특급 호쿠토(Hokuto) / 스즈란(Suzuran))", fare: "¥4,890", note: "도야는 ¥6,690." },
  { journey: "삿포로 → 하코다테(특급 호쿠토(Hokuto))", fare: "¥9,770", note: "한 구간만으로 패스 가격을 가장 많이 회수할 수 있는 구간입니다." },
  { journey: "삿포로 → 구시로(특급 오조라(Ozora))", fare: "¥10,320", note: "오비히로는 ¥8,120." },
  { journey: "삿포로 → 아바시리(특급 오호츠크(Okhotsk))", fare: "¥10,870", note: "겨울철 유빙을 볼 수 있는 해안으로 가는 노선입니다." },
  { journey: "삿포로 → 왓카나이(특급 소야(Soya))", fare: "¥14,420", note: "홋카이도 최북단. 편도 요금만으로 5일권 가격의 3분의 2에 해당합니다." },
];

/** 표 4: 실제 여행 일정 네 가지의 손익. */
const worthRows = [
  {
    plan: "5일: 공항 왕복, 하코다테 왕복, 아사히카와 왕복",
    normal: "¥32,880",
    pass: `${PASS_5}(5일권)`,
    verdict: "✓ ¥10,880 절약",
    why: "¥1,230 × 2 + ¥9,770 × 2 + ¥5,440 × 2. 하코다테 왕복만 ¥19,540입니다.",
  },
  {
    plan: "7일: 공항 왕복, 하코다테 왕복, 구시로 왕복, 아사히카와 왕복",
    normal: "¥53,520",
    pass: `${PASS_7}(7일권)`,
    verdict: "✓ ¥25,520 절약",
    why: "동쪽과 남쪽 장거리 구간이 들어가면 홋카이도 전역 패스보다 저렴한 방법이 없습니다.",
  },
  {
    plan: "삿포로에서 4일: 공항, 오타루, 후라노와 비에이, 아사히카와",
    normal: "¥29,270",
    pass: "¥11,000(삿포로–후라노 에리어 패스)",
    verdict: "에리어 패스가 더 경제적입니다",
    why: "JR 홋카이도가 제시한 계산 예시입니다. 5일권 전역 패스도 이득이지만, 에리어 패스는 그 절반 가격입니다.",
  },
  {
    plan: "삿포로 숙박, 공항과 오타루 하루",
    normal: "¥4,060",
    pass: `${PASS_5}(5일권)`,
    verdict: "✗ 개별 승차권이 더 저렴",
    why: "¥1,230 × 2 + ¥800 × 2. IC 카드로 그때그때 내는 편이 저렴합니다.",
  },
];

/** 표 5: 헷갈리기 쉬운 패스. */
const passRows = [
  {
    pass: "JR 홋카이도 레일패스",
    price: `${PASS_5} / ${PASS_7} / ${PASS_10}(5일 / 7일 / 10일)`,
    covers: "홋카이도 신칸센을 제외한 JR 홋카이도 전 노선과 일부 JR 홋카이도 버스",
    pick: "삿포로–아사히카와 노선을 넘어 하코다테, 구시로, 아바시리, 왓카나이까지 가는 여행",
  },
  {
    pass: "삿포로–후라노 에리어 패스",
    price: "4일 ¥11,000",
    covers: "신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노. 도마무와 JR 버스는 제외",
    pick: "삿포로에 묵으며 후라노, 비에이, 아사히카와를 다녀오는 여행",
  },
  {
    pass: "삿포로–노보리베쓰 에리어 패스",
    price: "4일 ¥10,000",
    covers: "신치토세 공항, 삿포로, 오타루, 노보리베쓰. 도야와 JR 버스는 제외",
    pick: "삿포로에 묵으며 노보리베쓰 온천에서 1박하는 여행",
  },
  {
    pass: "재팬 레일 패스(JAPAN RAIL PASS, 전국판)",
    price: "¥53,000 / ¥84,000 / ¥105,000(7일 / 14일 / 21일)",
    covers: "홋카이도 신칸센을 포함한 전국 JR 노선",
    pick: "같은 여행에서 혼슈에서 홋카이도까지 육로로 이동할 때만",
  },
];

const buySteps = [
  {
    title: "출국 전에 사거나, 홋카이도의 역에서 삽니다",
    desc: `JR-EAST Train Reservation 사이트, 일본 밖의 여행사, 클룩 같은 판매처에서 미리 사면 역에서 사는 것보다 ¥1,000 저렴합니다(어린이 ¥500). JR 홋카이도는 신치토세 공항역과 삿포로역의 지정 창구와 여권 인식 자동발매기에서도 판매합니다. ${CHECKED} 확인.`,
  },
  {
    title: "여권 원본을 지참해 패스를 수령하세요",
    desc: "JR 홋카이도는 유효한 여권을 요구하며, 재류카드나 여권 사본은 인정하지 않습니다. 미리 산 바우처는 지정 창구나 발매기에서 교환하며, 도착하는 여행자 대부분은 신치토세 공항역을 이용합니다.",
  },
  {
    title: "사용 개시일은 신중하게 정하세요. 변경할 수 없습니다",
    desc: "5일, 7일, 10일은 선택한 사용 개시일부터 연속으로 계산되며, JR 홋카이도는 사용 개시일을 변경할 수 없다고 안내합니다. 이용 날짜를 선택할 수 있는 플렉시블 패스는 없습니다.",
  },
  {
    title: "특급을 탈 때마다 먼저 지정석 승차권을 발급받으세요",
    desc: "특급은 모두 전석 지정석이며, 탑승 전에 지정석 승차권이 필요합니다. 패스 소지자는 추가 요금이 없고, 발매기나 창구에서 받습니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "JR 홋카이도 레일패스 가격은 얼마인가요?",
    a: "성인 사전 구매 기준으로 연속 5일 ¥22,000, 7일 ¥28,000, 10일 ¥37,000입니다. 홋카이도의 역에서 사면 ¥1,000씩 비싸 ¥23,000, ¥29,000, ¥38,000입니다. 만 6~11세 어린이는 사전 구매 시 ¥11,000, ¥14,000, ¥18,500입니다. 2026년 11월 3일에 확인한 JR 홋카이도 공식 가격입니다.",
  },
  {
    q: "JR 홋카이도 레일패스는 이득인가요?",
    a: "삿포로 밖으로 멀리 간다면 이득입니다. 삿포로–하코다테 왕복이 정규 요금으로 ¥19,540이고, 5일 동안 아사히카와 왕복과 공항 구간을 더하면 ¥32,880으로 ¥22,000 패스보다 ¥10,880 비쌉니다. 삿포로–오타루–후라노–아사히카와 노선 안에서만 움직인다면 이득이 아니며, 이때는 ¥11,000 삿포로–후라노 에리어 패스가 더 저렴합니다. JR 홋카이도가 제시한 예시에서 이런 4일 일정은 정규 요금으로 ¥29,270입니다.",
  },
  {
    q: "JR 홋카이도 레일패스로 신칸센을 탈 수 있나요?",
    a: "아니요. JR 홋카이도는 홋카이도 신칸센을 명시적으로 제외하므로, 신하코다테호쿠토에서 신아오모리나 도쿄까지는 별도 승차권이 필요합니다. 도쿄까지 정규 요금은 ¥23,760입니다. 일본 전국에서 이용할 수 있는 재팬 레일 패스는 홋카이도 신칸센에도 사용할 수 있습니다.",
  },
  {
    q: "JR 홋카이도 레일패스는 어디서 사고 어디서 받나요?",
    a: "JR-EAST Train Reservation, 일본 밖의 여행사, 클룩 같은 판매처에서 미리 사거나, 홋카이도의 역에서 ¥1,000 더 내고 삽니다. 지정 창구나 여권 인식 자동발매기에서 받거나 살 수 있으며, JR 홋카이도는 발매기 설치 역으로 신치토세 공항역과 삿포로역을 안내합니다. 여권 원본을 가져가세요. 사본이나 재류카드는 인정되지 않습니다.",
  },
  {
    q: "JR 홋카이도 레일패스와 삿포로–후라노 에리어 패스 중 무엇을 살까요?",
    a: "4일 안에 모든 이동이 신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노를 잇는 노선 안이라면 ¥11,000 삿포로–후라노 에리어 패스를 사세요. 하코다테, 노보리베쓰, 도야, 구시로, 아바시리, 왓카나이가 일정에 있거나 4일보다 길게 필요하다면 JR 홋카이도 레일패스를 사세요.",
  },
  {
    q: "JR 홋카이도 레일패스는 연속 사용인가요, 날짜를 골라 쓰나요?",
    a: "연속으로 사용해야 합니다. JR 홋카이도는 연속 5일, 7일, 10일권만 판매하며, 선택한 날짜부터 시작하고 사용 개시일은 나중에 변경할 수 없습니다.",
  },
  {
    q: "JR 홋카이도 레일패스에 지정석이 포함되나요?",
    a: "네, 일반실 지정석은 추가 요금 없이 이용할 수 있습니다. 홋카이도의 특급은 모두 전석 지정석이므로 탑승 전에 지정석 승차권이 필요합니다. 그린카 좌석은 특급 요금과 그린카 요금을 별도로 내야 합니다.",
  },
  {
    q: "삿포로 지하철이나 버스도 탈 수 있나요?",
    a: "삿포로 지하철, 노면전차, 도난 이사리비 철도는 이용할 수 없습니다. 일부 JR 홋카이도 버스 노선은 이용할 수 있지만 도시 간 버스와 임시 버스는 제외됩니다. 두 에리어 패스로는 JR 홋카이도 버스를 이용할 수 없습니다.",
  },
  {
    q: "누가 살 수 있나요? 어린아이도 패스가 필요한가요?",
    a: "JR 홋카이도는 외국 여권 소지자 모두에게 판매합니다. 클룩 상품 안내에는 일본 영주권자는 클룩에서 구매할 수 없다고 나와 있습니다. 만 6~11세는 어린이 가격이며, 클룩 상품 안내에 따르면 만 0~5세 유아는 좌석을 차지하지 않으면 무료입니다.",
  },
  {
    q: "JR 홋카이도 레일패스가 JR 패스보다 저렴한가요?",
    a: "홋카이도만 여행한다면 훨씬 저렴합니다. 2026년 10월 1일 개정 이후 일본 전국에서 이용할 수 있는 재팬 레일 패스 7일권이 ¥53,000인 데 비해 JR 홋카이도 레일패스 7일권은 ¥28,000입니다. JR 패스는 홋카이도 신칸센에도 사용할 수 있으므로, 혼슈에서 육로로 이동할 때만 의미가 있습니다.",
  },
];

const tours = [
  withKlookLocale(jrHokkaidoRailPass, LOCALE, {
    title: "JR 홋카이도 레일패스",
    desc: "JR 홋카이도의 홋카이도 전역 패스(연속 사용형과 플렉시블형). 신치토세로 입국해 혼슈로 내려가지 않고 홋카이도 안에서 이동하는 여행이라면 가격을 비교해 볼 만한 패스입니다",
  }),
  withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
    title: "삿포로 출발 후라노·비에이 아오이이케(청의 호수)·시키사이노오카 당일 투어",
    desc: "시로가네 아오이이케(청의 호수)와 꽃밭 언덕 시키사이노오카를 둘러보는 내륙 당일 투어. 트랙터 탑승과 라벤더 베개 만들기 체험이 포함됩니다",
  }),
  withKlookLocale(otaruSnowParkDayTour, LOCALE, {
    title: "오타루·시로이 코이비토 파크·스노 파크 당일 투어",
    desc: "오타루 운하와 증기 시계, 시로이 코이비토 파크, 눈놀이 장소를 하루에 둘러보는 홋카이도 당일 투어",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "JR 홋카이도 레일패스" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function KoHokkaidoRailPassPage({ updated }: { updated: PageUpdated }) {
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
            JR 홋카이도의 홋카이도 전역 패스를 대신 내야 할 정규 요금과 비교하고, 삿포로에 묵는 여행이라면 더 저렴한 에리어 패스 두 가지와도 비교했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED} 가격 확인`, "JR 홋카이도 공식 수치", "실제 노선으로 계산한 절약 금액"].map((t) => (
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
                <p className={styles.verdictStatLabel}>5일 / 7일 / 10일</p>
                <p className={styles.verdictStatValue}>{PASS_5} / {PASS_7} / {PASS_10}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>역에서 구매 시</p>
                <p className={styles.verdictStatValue}>¥1,000 추가</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>특급</p>
                <p className={styles.verdictStatValue}>이용 가능, 지정석 포함</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>홋카이도 신칸센</p>
                <p className={styles.verdictStatValue}>이용 불가</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>JR 홋카이도 레일패스</strong>(Hokkaido Rail Pass)는 사전 구매 시 연속 5일 <strong>{PASS_5}</strong>, 7일 <strong>{PASS_7}</strong>, 10일 <strong>{PASS_10}</strong>이며, 홋카이도의 역에서 사면 ¥23,000, ¥29,000, ¥38,000입니다(만 6~11세 어린이는 절반). 신치토세 공항에서 출발하는 쾌속 에어포트를 포함해 JR 홋카이도의 모든 특급, 쾌속, 보통열차를 탈 수 있고 지정석도 추가 요금 없이 이용할 수 있으며, 일부 JR 홋카이도 버스도 이용할 수 있습니다. 다만 신하코다테호쿠토 남쪽의 <strong>홋카이도 신칸센</strong>, 삿포로 지하철, 그린카 좌석은 이용할 수 없습니다. 하코다테나 동부 장거리 구간이 일정에 들어가면 이득입니다. 삿포로–하코다테 왕복만 <strong>¥19,540</strong>이고, 5일 동안 여기에 아사히카와 왕복과 공항 구간을 더하면 정규 요금으로 ¥32,880입니다. 삿포로에 묵으며 오타루, 후라노, 비에이, 아사히카와만 다닌다면 <strong>¥11,000 삿포로–후라노 에리어 패스</strong>가 더 낫습니다. 가격은 {CHECKED}에 jrhokkaido.co.jp에서 확인했습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 JR 홋카이도 레일패스 보기 →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                삿포로–후라노 에리어 패스 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            성인 기준 연속 5일, 7일, 10일에 따라 {PASS_5}, {PASS_7}, {PASS_10}입니다. 도착 전에 사면 성인 1인당 ¥1,000, 어린이 1인당 ¥500 저렴합니다.
          </p>
          <Table head={["패스", "성인, 사전 구매", "성인, 역에서 구매", "어린이(6~11세), 사전 구매", "어린이, 역에서 구매"]}>
            {priceRows.map((row) => (
              <tr key={row.type}>
                <td className={styles.tdProvider}>{row.type}</td>
                <td className={styles.tdPrice}>{row.adultPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.adultStation}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childPre}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.childStation}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            {CHECKED}에 확인한 JR 홋카이도 공식 가격표입니다. 연중 판매합니다. 만 6세 미만 규정은 클룩 상품 안내 기준이며, 만 0~5세 유아는 좌석을 차지하지 않으면 무료입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>패스 이용 범위</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스로 어떤 열차를 탈 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            홋카이도 신칸센을 제외한 JR 홋카이도 전 노선의 특급, 쾌속, 보통열차를 일반실 지정석이나 자유석으로 탈 수 있습니다. 구매 여부는 대개 패스로 이용할 수 없는 교통편을 보고 결정하게 됩니다.
          </p>
          <Table head={["열차·서비스", "패스로 이용", "상세 조건"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            {CHECKED}에 JR 홋카이도 패스 페이지에서 확인한 이용 범위입니다. 패스로 탈 수 없는 지하철과 IC 카드는{" "}
            <Link href="/ko/guides/transport/ic-cards-japan" style={sourceLink}>
              일본 IC 카드 가이드
            </Link>
            를 참고하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>신칸센</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스로 신칸센을 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            아니요. JR 홋카이도는 <strong>홋카이도 신칸센</strong>을 명시적으로 제외하므로, 신하코다테호쿠토에서 세이칸 터널을 지나 신아오모리, 도쿄로 가는 구간은 항상 별도 승차권이 필요합니다. JR 홋카이도 정규 요금으로 신하코다테호쿠토에서 도쿄까지 편도 ¥23,760입니다.
          </p>
          <p className={styles.bodyText}>
            도쿄에서 육로로 온다면 방법은 두 가지입니다. 신칸센 구간의 승차권만 따로 사고 하코다테에서 홋카이도 패스 사용을 시작하거나, 해협을 건너는 패스의 가격을 확인하는 것입니다. 전국판{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={linkStyle}>
              재팬 레일 패스(영어)
            </Link>
            는 홋카이도 신칸센에도 사용할 수 있으며,{" "}
            <Link href="/ko/guides/transport/jr-east-pass" style={linkStyle}>
              JR 동일본 패스 가이드
            </Link>
            에서 JR 동일본 구간을 다룹니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>절약 금액 계산</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스는 이득인가요?</h2>
          <p className={styles.bodyText}>
            이용할 열차의 개별 승차권 요금을 모두 더해 보세요. 아래 요금은 모두 JR 홋카이도의 편도 정규 요금이며, 특급 지정석이 포함되어 있습니다. JR 홋카이도 영어 요금 페이지에 없는 짧은 구간(예: 삿포로–비에이 직통)은 추정 요금을 쓰지 않고 계산에서 제외했으므로, 패스로 절약할 수 있는 금액이 실제보다 조금 적게 계산됩니다.
          </p>
          <Table head={["구간(편도)", "정규 요금", "상세"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice}>{row.fare}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            {CHECKED}에 JR 홋카이도 일반 승차권 페이지에서 확인한 요금입니다. 만 6~11세 어린이는 절반입니다.
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["여행 일정", "정규 요금", "패스", "비교 결과", "계산"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td className={styles.tdPrice}>{row.normal}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.pass}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>패스 구매 기준.</strong> 삿포로–하코다테 왕복 한 번(¥19,540)이면 5일권 가격에 거의 육박합니다. 구시로, 아바시리, 왓카나이 중 한 곳을 다녀와도 마찬가지입니다. 둘 다 없는 일정이라면 사기 전에 아래 에리어 패스와 비교하세요.
          </p>
          <p className={styles.bodyText}>
            결제 전에 상품 페이지에서 요금 외에 두 가지를 확인하세요. <strong>취소 조건</strong>(패스를 발급받은 뒤에는 사용 개시일을 바꿀 수 없습니다)과 <strong>바우처를 교환하는 역</strong>입니다. 신치토세에 늦게 도착하면 다음 날 아침에 패스를 수령해야 할 수도 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 홋카이도 레일패스 확인하기 →
            </KlookLink>
            <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              삿포로–후라노 에리어 패스와 비교하기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스와 삿포로–후라노 에리어 패스 중 무엇이 나을까요?</h2>
          <p className={styles.bodyText}>
            삿포로–후라노 에리어 패스는 4일 ¥11,000이며 신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노에서 사용할 수 있습니다. 모든 이동이 이 노선 안이라면 5일권 전역 패스의 절반 가격입니다. JR 홋카이도가 제시한 예시(공항에서 삿포로, 후라노와 비에이 하루, 아사히카와 하루, 오타루를 거쳐 공항으로)는 정규 요금으로 ¥29,270입니다.
          </p>
          <Table head={["패스", "가격(성인, 사전 구매)", "패스 이용 범위", "추천하는 경우"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            홋카이도 패스 가격은 {CHECKED}에 jrhokkaido.co.jp에서 확인했습니다. 에리어 패스는 역에서 사면 ¥1,000 비싸며, 특정 역(신치토세 공항, 삿포로, 아사히카와 또는 노보리베쓰)에서만 판매·교환합니다. 재팬 레일 패스 가격은 2026년 10월 1일 개정 이후의 해외 판매 가격이며,{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={sourceLink}>
              JR 패스 가이드(영어)
            </Link>
            에서 가져왔습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR 패스</span>
          <h2 className={styles.sectionTitle}>홋카이도에서는 JR 패스를 쓰는 편이 나을까요?</h2>
          <p className={styles.bodyText}>
            홋카이도가 더 긴 철도 여행의 일부일 때만 그렇습니다. 홋카이도 안에서만 이동한다면 JR 홋카이도 레일패스 7일권은 {PASS_7}이고, 일본 전국에서 이용할 수 있는 재팬 레일 패스 7일권은 <strong>¥53,000</strong>입니다. JR 패스는 홋카이도 신칸센 구간(신하코다테호쿠토–도쿄 편도 ¥23,760)이 포함되므로 혼슈에서 육로로 이동할 때만 가격만큼의 가치가 있습니다. 신치토세로 입국한다면 홋카이도 패스를 사세요.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>구매 방법</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스는 어디서 사고 어디서 받나요?</h2>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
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
            구매 자격은 판매처에 따라 조금 다릅니다. <strong>JR 홋카이도</strong>는 외국 여권 소지자 모두에게 판매하지만, <strong>클룩 상품 안내</strong>에는 일본 영주권자는 구매할 수 없다고 나와 있습니다. 외국 여권을 소지한 일본 거주자라면 결제 전에 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 홋카이도 레일패스 보기 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩 일본 eSIM 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            지정석 예약, 열차 지연 정보, 바우처를 모두 휴대폰으로 확인하므로 도착 직후부터 모바일 데이터가 필요합니다.{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={sourceLink}>
              일본 eSIM 추천
            </Link>
            에서 확인한 가격으로 각 상품을 비교했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>좌석 예약</span>
          <h2 className={styles.sectionTitle}>JR 홋카이도 레일패스로 좌석을 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            특급은 예약해야 합니다. JR 홋카이도는 특급이 모두 전석 지정석이며 탑승 전에 지정석 승차권이 필요하다고 안내합니다. 패스 소지자는 무료이며 발매기나 창구에서 받습니다. 쾌속 에어포트를 포함한 쾌속과 보통열차는 예약이 필요 없습니다.
          </p>
          <p className={styles.bodyText}>
            스키 장비가 있거나 철도로 가기 어려운 호텔에 묵는다면, 쾌속 에어포트 대신 신치토세에서 출발하는 픽업 차량을 예약하는 방법도 있습니다. 리조트 버스 비교는{" "}
            <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>
              니세코 스키 가이드
            </Link>
            에 있습니다.
          </p>
          <KlookLink
            href={TRANSFER_URL}
            className={styles.pickCta}
            target="_blank"
            rel={KLOOK_REL}
            style={{ marginTop: "0.5rem", display: "inline-block" }}
          >
            클룩에서 신치토세 공항 픽업 비교하기 →
          </KlookLink>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>당일치기</span>
          <h2 className={styles.sectionTitle}>후라노, 비에이, 오타루는 열차와 투어 중 무엇이 나을까요?</h2>
          <p className={styles.bodyText}>
            패스로 아사히카와역, 비에이역, 후라노역까지는 갈 수 있지만, 아오이이케(청의 호수)와 비에이 주변 꽃밭 언덕은 역에서 차로 가야 합니다. 삿포로 출발 버스 투어 하루면 이 장소들을 하루에 둘러보는 투어를 예약할 수 있습니다.{" "}
            <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>
              삿포로 출발 후라노·비에이 당일 투어 가이드(영어)
            </Link>
            에서 겨울 야간 조명 코스, 여름 라벤더 코스, 열차를 비교했습니다. 반면 오타루는 쾌속 에어포트로 ¥800, 짧은 거리라 투어 없이도 쉽게 다녀올 수 있습니다.{" "}
            <Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en" style={linkStyle}>
              오타루 당일치기 가이드(영어)
            </Link>
            와 날짜별로 패스 계산을 정리한{" "}
            <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>
              홋카이도 7일 여행 일정
            </Link>
            을 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FURANO_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              후라노·비에이 당일 투어 →
            </KlookLink>
            <KlookLink href={SAPPORO_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              삿포로역 주변 호텔 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            이용 범위가 더 좁은 에리어 패스 두 가지는 따로 정리했습니다. 아사히카와, 비에이, 후라노는 <Link href="/guides/transport/sapporo-furano-area-pass" hrefLang="en" style={linkStyle}>삿포로–후라노 에리어 패스(영어)</Link>, 오타루와 노보리베쓰는 <Link href="/guides/transport/sapporo-noboribetsu-area-pass" hrefLang="en" style={linkStyle}>삿포로–노보리베쓰 에리어 패스(영어)</Link>입니다. 먼저 공항에 도착한다면 <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>신치토세 공항에서 삿포로 가는 법</Link>을 보세요. 쾌속 에어포트로 37분 ¥1,230이며, 여기 나온 모든 패스로 탈 수 있습니다.
          </p>
        </section>
        <EsimCtaBottom />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="sapporo" />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="홋카이도 열차 여행과 함께 예약하는 상품"
          intro="열차 이동은 패스로, 도착한 곳에서의 하루는 아래 상품으로 준비할 수 있습니다. 여행 날짜의 현재 가격은 상품 페이지에서 확인하세요."
          tours={tours}
        />

        <Related
          items={[
            { href: "/guides/attractions/furano-biei-tour", title: "삿포로 출발 후라노·비에이 당일 투어(2026): 겨울 야간 조명(영어)" },
            { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 여행(2027): 일자별 일정과 패스 계산" },
            { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "삿포로 출발 오타루 당일치기(영어)" },
            { href: "/ko/guides/attractions/sapporo-snow-festival-tours", title: "삿포로 눈축제(2027): 2월 4~11일, 무료 행사장" },
            { href: "/ko/guides/attractions/niseko-ski-tours", title: "니세코 스키 투어 2026-27: 삿포로 출발, 렌털, 리프트권" },
            { href: "/ko/guides/transport/jr-east-pass", title: "JR 동일본 패스 2026: 5일 ¥35,000, 도호쿠·나가노·니가타 이용 범위" },
            { href: "/guides/transport/jr-pass-guide", title: "JR 패스 가격 2026: 새 가격과 이득 여부(영어)" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정 2026~27: 7일·10일 눈·온천 코스" },
            { href: "/guides/transport", title: "교통 가이드 더 보기(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>하코다테 왕복 한 번이면 패스 가격에 거의 가까워집니다</h2>
            <p className={styles.ctaBannerDesc}>
              5일 동안 JR 홋카이도 열차를 {PASS_5}에, 지정석 포함으로 이용합니다. 삿포로와 후라노 사이에서만 이동한다면 ¥11,000 에리어 패스가 더 저렴합니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR 홋카이도 레일패스 보기 →
              </KlookLink>
              <KlookLink href={AREA_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                삿포로–후라노 에리어 패스 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
