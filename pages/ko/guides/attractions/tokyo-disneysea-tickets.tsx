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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  tokyoDisneyOneDayPassport,
  tokyoDisneySeaSameDayCards,
  tokyoDisneyTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, monthLabel } from "../../../../lib/i18n";

// Korean edition of /guides/attractions/tokyo-disneysea-tickets, as of 2026-12-12 (task jtk-20261212-TR01).
// Same answer, quick answer, five question sections with five tables, CTAs, same-day cards, hotel block,
// trip-prep, eSIM card, five FAQ, related cards and banner as the English page, in the same order. Every
// price, date, closure and source is the English page's (Tokyo Disney Resort's own pages, read 6 Dec 2026);
// nothing added and no first-hand claims. Area, attraction and show names are the resort's own Korean names
// (tokyodisneyresort.jp/kr/tds/attraction.html and /kr/tdr/guide/app_service/disneypremieraccess.html, read
// 12 Dec 2026). Title term: 도쿄 디즈니씨 티켓 (Naver / Google Korea queries 도쿄 디즈니씨 티켓 가격·예매).
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tokyo-disneysea-tickets";
const LAST_CHECKED = "2026-12-06";
const CAL_URL = "https://www.tokyodisneyresort.jp/kr/ticket/index.html";
const CAL_DEC_URL = "https://www.tokyodisneyresort.jp/en/ticket/index/202612/";
const ATTR_URL = "https://www.tokyodisneyresort.jp/kr/tds/attraction.html";
const DPA_URL = "https://www.tokyodisneyresort.jp/kr/tdr/guide/app_service/disneypremieraccess.html";
const FS_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/6838947bb5f9218ff51a969e/";
const VALIDITY_URL = "https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/";
const CHANGE_URL = "https://www.tokyodisneyresort.jp/en/ticket/change/howto.html";
const TICKET_URL = klookFor(tokyoDisneyOneDayPassport.url, LOCALE);

const TITLE = "도쿄 디즈니씨 티켓 2026: 가격·예매 방법·저렴한 날";
const DESC =
  "도쿄 디즈니씨 티켓 가격 어른 ¥8,900~12,400(날짜별). 2개월 전 예매 방법, 판타지 스프링스, 가장 저렴한 날 정리.";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Price by date, adult / junior (12–17) / child (4–11). First row is the answer. */
const priceRows: ReactNode[][] = [
  ["전체 기간: 2026년 12월 6일~2027년 4월 3일", "¥8,900~12,400", "¥7,400~10,200", "¥5,300~5,900", "날짜마다 다름"],
  ["2026년 12월 평일(7~11일, 14~18일, 21~23일)", "¥10,900", "¥9,000", "¥5,600", "판매 중"],
  ["12월 일요일(6일, 13일, 20일), 24일, 27~31일", "¥11,900", "¥9,800", "¥5,900", "판매 중"],
  ["12월 12일, 19일, 25일, 26일(최고가)", "¥12,400", "¥10,200", "¥5,900", "판매 중"],
  ["2027년 1월 1~3일", "¥11,900", "¥9,800", "¥5,900", "판매 중"],
  ["1월 6~8일(최저가)", "¥8,900", "¥7,400", "¥5,300", "판매 중"],
  ["1~3월 평일(1월 4일, 5일, 11일 포함)", "¥9,900", "¥8,200", "¥5,600", "2월 6일 입장권까지 판매 중, 이후 날짜는 매일 일본 시간 14:00에 판매 시작"],
  ["1~3월 주말, 3월 20~26일", "¥10,900", "¥9,000", "¥5,600", "2월 6일 입장권까지 판매 중, 이후 날짜는 매일 일본 시간 14:00에 판매 시작"],
  ["3월 27일~4월 3일(봄방학 시즌)", "¥11,900", "¥9,800", "¥5,900", "아직 판매 전"],
];

/** Where to buy. First row is the recommendation. */
const buyRows: ReactNode[][] = [
  [
    "추천: 공식 웹사이트·앱",
    "매일 일본 시간 14:00부터 2개월 후 해당 날짜의 입장권 판매",
    "유효 기간 안에서 온라인으로 무료 날짜 변경, 고객 사정에 의한 환불 없음",
    "구매일로부터 1년 후 동일한 날짜까지",
  ],
  [
    "공식 판매처로 지정된 해외 온라인 여행사(예: 클룩)",
    "판매처가 판매 중인 날짜. 결제 화면이 한국어이고 해외 발급 카드로 결제 가능",
    "판매처를 통해, 판매처의 조건에 따라",
    "입장일로부터 1개월 후 동일한 날짜까지",
  ],
  ["도쿄 디즈니씨 입장 게이트", "판매하지 않음. 입장권이 없으면 입장할 수 없음", "—", "—"],
];

/** The eight areas and the headline rides in each, from the official attraction list. */
const areaRows: ReactNode[][] = [
  ["판타지 스프링스(가장 최근에 조성된 테마 구역)", "안나와 엘사의 프로즌 저니, 라푼젤의 랜턴 페스티벌, 피터팬의 네버랜드 어드벤처, 페어리 팅커벨의 비지 버기", "파크에 입장한 사람은 누구나 들어갈 수 있고, 줄을 서거나 디즈니 프리미어 액세스로 이용"],
  ["메디테러니언 하버(입구 쪽)", "소링: 판타스틱 플라이트, 베네치안 곤돌라, 항구에서 열리는 공연", "소링 역시 개장 직후 방문객이 몰리는 어트랙션"],
  ["아메리칸 워터프런트", "토이 스토리 마니아!, 타워 오브 테러(2027년 1월 13일~3월 31일은 \"레벨 13\" 버전)", "두 곳 모두 디즈니 프리미어 액세스 대상"],
  ["포트 디스커버리", "니모&프렌즈 씨라이더, 디즈니씨 일렉트릭 레일웨이", "일렉트릭 레일웨이는 2027년 1월 8일~2월 10일 운영 중단"],
  ["로스트 리버 델타", "인디아나 존스 어드벤처: 크리스털 해골의 마궁, 레이징 스피리츠", "레이징 스피리츠는 2027년 3월 17일~4월 10일 운영 중단"],
  ["아라비안 코스트", "신밧드 스토리북 보야지, 매직램프 시어터", "매직램프 시어터는 2026년 12월 8~22일 운영 중단"],
  ["머메이드 라군", "월풀, 블로피시 벌룬 레이스, 에리얼의 플레이그라운드(실내)", "어린이를 위한 테마 구역. 에리얼의 플레이그라운드는 2027년 1월 5일~2월 15일 운영 중단"],
  ["미스테리어스 아일랜드(화산 안)", "센터 오브 디 어스, 해저 2만 마일", "센터 오브 디 어스는 2027년 1월 8일~3월 8일 운영 중단"],
];

/** Disney Premier Access at DisneySea, per person per access. First row is the answer. */
const dpaRows: ReactNode[][] = [
  ["추천: 무료 스탠바이 패스나 일반 대기를 우선 이용하고, 가장 타고 싶은 어트랙션 하나에만 유료 패스 구매하기", "¥0~2,500", "앱에서 구매. 파크 티켓 1장당 한 번에 하나"],
  ["안나와 엘사의 프로즌 저니", "¥2,500", "판타지 스프링스"],
  ["소링: 판타스틱 플라이트", "¥2,500", "메디테러니언 하버"],
  ["라푼젤의 랜턴 페스티벌 / 피터팬의 네버랜드 어드벤처", "각 ¥2,000", "판타지 스프링스"],
  ["토이 스토리 마니아! / 센터 오브 디 어스", "각 ¥2,000", "센터 오브 디 어스는 2027년 1월 8일~3월 8일 운영 중단"],
  ["타워 오브 테러 / 레이징 스피리츠 / 인디아나 존스 어드벤처", "각 ¥1,500", "—"],
  ["쇼: 빌리브! - 씨 오브 드림스, 댄스 더 글로브!, 드림스 테이크 플라이트", "각 ¥2,500", "번호가 매겨진 관람 위치"],
];

/** Closures that change a 2026–27 visit. First row is the answer. */
const closureRows: ReactNode[][] = [
  ["추천: 인기 어트랙션을 모두 타려면 2027년 1월 8일 전이나 3월 8일 이후에 방문", "이번 겨울 몇 주 동안 운영을 중단하는 인기 어트랙션은 센터 오브 디 어스뿐입니다"],
  ["매직램프 시어터", "2026년 12월 8~22일"],
  ["에리얼의 플레이그라운드", "2027년 1월 5일~2월 15일"],
  ["센터 오브 디 어스", "2027년 1월 8일~3월 8일"],
  ["디즈니씨 일렉트릭 레일웨이(두 역 모두)", "2027년 1월 8일~2월 10일"],
  ["레이징 스피리츠", "2027년 3월 17일~4월 10일"],
  ["신밧드 스토리북 보야지", "2027년 3월 17일~4월 16일"],
  ["안나와 엘사의 프로즌 저니", "2027년 4월 7~30일"],
  ["소링: 판타스틱 플라이트", "2027년 4월 10~11일"],
  ["단축 운영(9:00~18:30)", "2027년 1월 22일, 2월 5일, 2월 19일, 3월 5일(1월 28일은 19:00까지)"],
];

const faqItems: FaqItem[] = [
  {
    q: "도쿄 디즈니씨 티켓 가격은 얼마인가요?",
    a: `도쿄 디즈니 리조트 공식 가격 캘린더(2026년 12월 6일~2027년 4월 3일) 기준으로 도쿄 디즈니씨 어른 1데이 패스포트는 날짜에 따라 ¥8,900~12,400입니다. 2026년 12월은 ¥10,900~12,400, 2027년 1월 6~8일은 ¥8,900, 1~3월 평일 대부분은 ¥9,900입니다. 청소년(12~17세)은 ¥7,400~10,200, 어린이(4~11세)는 ¥5,300~5,900이고 3세 이하는 무료입니다. 최종 확인: ${LAST_CHECKED}.`,
  },
  {
    q: "도쿄 디즈니씨 티켓은 어떻게 예매하나요?",
    a: `도쿄 디즈니 리조트 공식 웹사이트나 앱에서 예매하며, 각 날짜의 입장권은 2개월 전 매일 일본 시간 14:00에 판매가 시작됩니다. 클룩 같은 공식 판매처로 지정된 온라인 여행사에서도 살 수 있습니다. 입장 게이트에서는 입장권을 팔지 않고, 매진된 날짜에는 입장할 수 없습니다. 공식 사이트에서 산 입장권은 구매일로부터 1년 후 동일한 날짜까지 유효하고 온라인에서 무료로 다른 날짜로 바꿀 수 있으며, 해외 온라인 여행사에서 산 입장권은 입장일로부터 1개월 후까지 유효합니다. 최종 확인: ${LAST_CHECKED}.`,
  },
  {
    q: "판타지 스프링스는 별도 티켓이 필요한가요?",
    a: `아니요. 도쿄 디즈니 리조트 FAQ에 따르면 도쿄 디즈니씨에 입장한 사람은 누구나 판타지 스프링스에 들어갈 수 있고, 줄을 서면 누구나 어트랙션을 이용할 수 있습니다. 앱에서 디즈니 프리미어 액세스도 판매하며, 안나와 엘사의 프로즌 저니는 ¥2,500, 라푼젤의 랜턴 페스티벌과 피터팬의 네버랜드 어드벤처는 각 ¥2,000입니다. 최종 확인: ${LAST_CHECKED}.`,
  },
  {
    q: "도쿄 디즈니씨에 가장 저렴하게 갈 수 있는 날은 언제인가요?",
    a: `2027년 1월 6일, 7일, 8일로 어른 ¥8,900이며, 2026년 12월부터 2027년 4월 초까지 공식 캘린더에서 가장 낮은 가격입니다. 1월 4일부터 3월 중순까지 평일 대부분은 ¥9,900, 주말은 ¥10,900이고, 12월 12일, 19일, 25일, 26일이 ¥12,400으로 가장 비쌉니다. 센터 오브 디 어스는 2027년 1월 8일부터 3월 8일까지 운영을 중단합니다. 최종 확인: ${LAST_CHECKED}.`,
  },
  {
    q: "도쿄 디즈니랜드와 디즈니씨를 하루에 둘 다 갈 수 있나요?",
    a: `티켓 한 장으로는 갈 수 없습니다. 1데이 패스포트는 모두 이용할 파크와 입장 날짜가 각각 지정되어 있으며 파크와 티켓 종류는 나중에 바꿀 수 없으므로, 두 파크를 가려면 티켓 두 장이 필요하며 보통 이틀에 나눠 갑니다. 두 파크는 모든 날짜에 가격이 같습니다. 최종 확인: ${LAST_CHECKED}.`,
  },
];

/** The English page's same-day cards (Maihama hotel, Haneda bus, eSIM), in Korean, on Klook's ko path. */
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    label: "마이하마 주변 호텔",
    ctaLabel: "클룩에서 마이하마 호텔 보기 →",
    kind: "호텔",
    why: "도쿄 디즈니씨는 대부분 9:00~21:00에 운영합니다. 마이하마에 묵으면 개장 직후 소링과 판타지 스프링스로 향하는 시간에 맞춰 입장 게이트에 갈 수 있고, 야간 공연가 끝난 뒤에도 금방 돌아갈 수 있습니다.",
  },
  {
    label: "하네다 공항 리무진 버스",
    ctaLabel: "하네다 버스 보기 →",
    kind: "공항 버스",
    why: "하네다 공항 리무진 버스의 운행 구간에 도쿄 디즈니 리조트가 포함되어 있어, 도착 당일 짐을 버스에 싣고 리조트까지 이동할 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 옵션 보기 →",
    kind: "eSIM",
    why: "디즈니 프리미어 액세스, 스탠바이 패스, 모바일 오더는 모두 파크 안에서 도쿄 디즈니 리조트 앱으로 이용하므로 하루 종일 모바일 데이터가 필요합니다.",
  },
];
const sameDayCards: KlookSameDayCard[] = tokyoDisneySeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]));

/** The English page's remaining trip-prep items (Urayasu hotels, Narita bus), in Korean. */
const tripPrepItems = [
  withKlookLocale(tokyoDisneyTripPrep[1], LOCALE, {
    label: "우라야스·신우라야스 호텔",
    ctaLabel: "클룩에서 우라야스 호텔 보기 →",
    why: "한 정거장 더 가야 하지만 리조트 인근 숙소보다 대체로 저렴하며, 이 지역 호텔 다수가 입장 게이트까지 무료 셔틀을 운행합니다. 대신 모노레일이 아니라 셔틀 시간표에 맞춰야 합니다.",
  }),
  withKlookLocale(tokyoDisneyTripPrep[3], LOCALE, {
    label: "나리타 공항 리무진 버스",
    ctaLabel: "리무진 버스 보기 →",
    why: "나리타 공항으로 입국한다면 같은 공항 리무진 버스 회사의 버스를 이용해 짐과 함께 도쿄 도심의 호텔이나 역 정류장까지 이동할 수 있습니다. 노선마다 목적지가 다르니 예약 전에 이용 날짜의 정류장 목록을 확인하세요.",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄 디즈니씨 티켓" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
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
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
                    {cell}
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

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

export default function KoTokyoDisneySeaTicketsPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "도쿄 디즈니씨 1데이 패스포트",
              description: DESC,
              brand: "Tokyo Disney Resort",
              currency: "JPY",
              lowPrice: 5300,
              highPrice: 12400,
              offerCount: 3,
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>
            도쿄 디즈니씨 티켓 2026: <br />가격·예매 방법·저렴한 날
          </h1>
          <p className={styles.heroSubtitle}>
            2027년 4월 초까지 날짜별 도쿄 디즈니씨 1데이 패스포트 가격, 구매처, 판타지 스프링스 이용 방법, 가장 저렴한 날과 그날 운영을 중단하는 시설을 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {["공식 가격 캘린더 기준", "판타지 스프링스 이용 규정", "2026~27년 운영 중단 일정"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>도쿄 디즈니씨 1데이 패스포트는 어른 ¥8,900~12,400</strong>이며, 도쿄 디즈니 리조트 공식 캘린더에서 날짜마다 정해집니다. 2026년 12월은 ¥10,900~12,400, 2027년 1월 6~8일은 ¥8,900, 1~3월 평일 대부분은 ¥9,900입니다(청소년 ¥7,400~10,200, 어린이 ¥5,300~5,900).{" "}
            <strong>입장권은 온라인에서만 판매</strong>합니다. 공식 웹사이트나 앱에서 입장일 2개월 전 일본 시간 14:00부터 사거나 클룩 같은 공식 판매처에서 사며, 입장 게이트에서는 팔지 않습니다. 판타지 스프링스는 별도 티켓이 필요 없습니다. 파크에 입장한 방문객은 누구나 해당 구역에 들어가 어트랙션에 줄을 서서 이용할 수 있으며, ¥2,000~2,500을 내고 디즈니 프리미어 액세스를 이용할 수도 있습니다. 가격, 판매 시작 시간, 이용 규정은 {LAST_CHECKED}에 리조트 공식 페이지에서 확인했습니다.
          </p>
          <p className={styles.bodyText}>
            이 페이지는 도쿄 디즈니씨만 다룹니다. 두 파크에 공통인 규정(티켓 종류, 유효 기간, 날짜 변경, 날짜 지정 티켓과 오픈 티켓의 차이)은{" "}
            <Link href="/ko/guides/attractions/tokyo-disney-tickets" style={linkStyle}>
              도쿄 디즈니랜드·디즈니씨 티켓
            </Link>{" "}
            가이드에, 조기 입장에 유리한 숙소는{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en" style={linkStyle}>
              도쿄 디즈니 호텔(영어)
            </Link>
            에 정리했습니다.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어른 1데이 패스포트</p>
                <p className={styles.verdictStatValue}>날짜별 ¥8,900~12,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>판매 시작</p>
                <p className={styles.verdictStatValue}>2개월 전 일본 시간 14:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>판타지 스프링스</p>
                <p className={styles.verdictStatValue}>입장권에 포함. 일반 대기 또는 프리미어 액세스 ¥2,000~2,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가장 저렴한 날</p>
                <p className={styles.verdictStatValue}>2027년 1월 6~8일, ¥8,900</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 가격과 운영 중단 일정이 모두 날짜에 따라 달라지므로 먼저 날짜를 정하고, 2개월 전 판매가 시작되면 바로 예매한 뒤, 방문 전에 앱을 휴대폰에 설치하세요. 디즈니 프리미어 액세스, 스탠바이 패스, 모바일 오더는 모두 앱에서 이용합니다. 공식 사이트에서 해외 발급 카드로 결제가 되지 않는다면, 클룩은 한국어로 결제할 수 있는 공식 판매처입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 도쿄 디즈니씨 티켓 확인하기 →
              </KlookLink>
            </div>
            <KlookSameDayCards
              heading="디즈니씨 가는 날 함께 예약할 것: 호텔·공항 버스·eSIM"
              cards={sameDayCards}
              locale={LOCALE}
              footnote={
                <>
                  디즈니 호텔, 오피셜 호텔, 도쿄 디즈니씨에 일찍 입장할 수 있는 호텔은{" "}
                  <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en">도쿄 디즈니 호텔(영어)</Link>에서 비교합니다.
                </>
              }
            />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>2026~27년 도쿄 디즈니씨 티켓 가격은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            어른 1데이 패스포트는 날짜에 따라 ¥8,900~12,400입니다. 리조트는 날짜별 변동 요금제를 적용하며, 도쿄 디즈니랜드도 모든 날짜에 같은 가격입니다. 저녁 입장권은 더 저렴해서, 애프터 5 패스포트(평일 17:00부터)는 12월 평일 어른 ¥6,600, 애프터 3 패스포트(주말·공휴일 15:00부터)는 12월 주말 ¥9,500~9,900입니다.
          </p>
          <Table head={["날짜(도쿄 디즈니씨)", "어른(18세 이상)", "청소년(12~17세)", "어린이(4~11세)", "판매 상황"]} rows={priceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {LAST_CHECKED}</strong> · 출처: <Source href={CAL_URL}>tokyodisneyresort.jp/kr/ticket/</Source>{" "}
            및 <Source href={CAL_DEC_URL}>/en/ticket/index/202612/</Source>부터 202703까지의 월별 캘린더(2026년 12월 6일 오후 2시 20분 시점). 3세 이하는 무료입니다. 2027년 2월 7일 이후 날짜는 가격이 표시되어 있지만, 각 입장일의 2개월 전 일본 시간 14:00부터 순차적으로 판매됩니다. 가격은 리조트가 정하며 바뀔 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              공식 판매처에서 사기: 클룩에서 디즈니씨 1데이 패스포트 보기 →
            </KlookLink>
          </div>
        </section>

        {/* Q2 — how to book */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예매 방법</span>
          <h2 className={styles.sectionTitle}>도쿄 디즈니씨 티켓은 어떻게 예매하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            온라인 예매만 가능합니다. 공식 웹사이트나 앱에서는 2개월 전 매일 일본 시간 14:00에 각 날짜의 판매가 시작되고, 클룩 같은 공식 판매처로 지정된 온라인 여행사에서도 살 수 있습니다. 입장 게이트에서는 입장권을 판매하지 않으며, 리조트는 매진된 날짜에는 입장할 수 없다고 안내합니다. 다만 매진된 입장권이 예고 없이 다시 판매될 수 있습니다.
          </p>
          <Table head={["구매처", "판매 시기·방법", "변경·환불", "유효 기간"]} rows={buyRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {LAST_CHECKED}</strong> · 출처: <Source href={CAL_URL}>판매 일정</Source>,{" "}
            <Source href={VALIDITY_URL}>유효 기간 FAQ</Source>, <Source href={CHANGE_URL}>파크 티켓 변경</Source>{" "}
            (tokyodisneyresort.jp). 도쿄의 14:00은 런던 05:00, 로스앤젤레스 전날 13:00입니다. 두 파크 공통 규정은{" "}
            <Link href="/ko/guides/attractions/tokyo-disney-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              도쿄 디즈니랜드·디즈니씨 티켓 가이드
            </Link>
            에 모두 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 디즈니씨 날짜 확인하기 →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" areas={["disneyResort", "maihama", "tokyoStation"]} locale={LOCALE} />

        {/* Q3 — areas and Fantasy Springs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>에어리어</span>
          <h2 className={styles.sectionTitle}>도쿄 디즈니씨에는 무엇이 있고, 판타지 스프링스는 별도 티켓이 필요한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            테마 구역은 8곳이고, 판타지 스프링스도 그중 하나라 별도 티켓이 필요 없습니다. 도쿄 디즈니 리조트 FAQ에 따르면 도쿄 디즈니씨에 입장한 사람은 누구나 판타지 스프링스에 들어갈 수 있고, 줄을 서면 누구나 어트랙션을 이용할 수 있습니다. 어트랙션 4곳 중 3곳은 디즈니 프리미어 액세스도 판매합니다. 도쿄 디즈니씨는 2027년 3월 31일까지 25주년 &ldquo;스파클링 주빌리&rdquo; 기간입니다.
          </p>
          <Table head={["에어리어", "주요 어트랙션", "2026~27년 참고 사항"]} rows={areaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {LAST_CHECKED}</strong> · 출처: <Source href={ATTR_URL}>도쿄 디즈니씨 어트랙션</Source>{" "}
            (에어리어, 운영 시간, 일시 운영 중단), <Source href={FS_FAQ_URL}>판타지 스프링스 FAQ</Source>(2026년 8월 31일 업데이트). 판타지 스프링스의 레스토랑 3곳은 디즈니 모바일 오더로만 주문할 수 있습니다.
          </p>
        </section>

        {/* Q4 — best days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>방문하기 좋은 날</span>
          <h2 className={styles.sectionTitle}>2026~27년 도쿄 디즈니씨에 가기 좋은 날은 언제인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            가격으로 보면 2027년 1월 6~8일(¥8,900), 그다음은 1월부터 3월 중순까지 ¥9,900인 평일입니다. 리조트는 예상 혼잡도를 공개하지 않지만, 공식 캘린더에서는 12월 토요일과 크리스마스(¥12,400), 연말연시와 봄방학 시즌(¥11,900)이 가장 비쌉니다. 겨울철 방문 날짜를 정하기 전에 운영 중단 일정을 확인하세요. 센터 오브 디 어스는 2027년 1월 8일부터 3월 8일까지 운영을 중단합니다.
          </p>
          <Table head={["운영 중단·변경", "날짜"]} rows={closureRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {LAST_CHECKED}</strong> · 출처: <Source href={ATTR_URL}>도쿄 디즈니씨 어트랙션(일시 운영 중단 시설)</Source>,{" "}
            <Source href={CAL_DEC_URL}>공식 티켓 캘린더</Source>의 날짜별 운영 시간. 평소 운영 시간은 9:00~21:00입니다. 운영 중단 일정은 리조트가 정하며 추가되거나 바뀔 수 있습니다.
          </p>
        </section>

        <KlookTripPrep
          label="같은 여행에 함께 예약"
          heading="디즈니씨 가기 전에 함께 예약할 것"
          intro="리조트에서 한 정거장 떨어진 저렴한 숙소와 나리타 공항 도착 시 이용할 수 있는 공항버스입니다. 상품 페이지를 열어 이용 날짜의 가격을 확인하세요."
          items={tripPrepItems}
          locale={LOCALE}
        />

        {/* Q5 — the day itself */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>방문 당일</span>
          <h2 className={styles.sectionTitle}>디즈니씨의 디즈니 프리미어 액세스 가격은 얼마이며, 구매할 가치가 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            파크 티켓과 별도로 1인 1회 ¥1,500~2,500입니다. 안나와 엘사의 프로즌 저니와 소링: 판타스틱 플라이트는 ¥2,500, 라푼젤, 피터팬, 토이 스토리 마니아!, 센터 오브 디 어스는 ¥2,000입니다. 도쿄 디즈니 리조트 앱에서 파크 티켓 1장당 한 번에 하나씩 살 수 있고(다음 구매는 60분이 지난 시점과 지정 이용 시간이 시작된 시점 중 더 빠른 시점부터 가능), 수량이 한정되어 있으며, 결제 후에는 취소하거나 변경할 수 없습니다.
          </p>
          <Table head={["디즈니 프리미어 액세스", "1회 가격", "에어리어·참고"]} rows={dpaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {LAST_CHECKED}</strong> · 출처: <Source href={DPA_URL}>디즈니 프리미어 액세스</Source>{" "}
            (tokyodisneyresort.jp). 3세 이하 어린이는 디즈니 프리미어 액세스를 구매한 성인과 함께 무료로 이용할 수 있습니다. 앱을 이용할 수 없거나 결제 카드가 없는 방문객은 게스트 릴레이션 등 파크 안의 시설에서 살 수 있습니다.
          </p>
        </section>

        <BookingEsimCard lead="디즈니 프리미어 액세스, 스탠바이 패스, 모바일 오더는 모두 파크 안에서 도쿄 디즈니 리조트 앱으로 이용하므로, 입장할 때부터 모바일 데이터가 필요합니다." />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            더 긴 여행에 디즈니씨를 넣는다면{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en" style={linkStyle}>도쿄 3일 여행 일정(영어)</Link>의 하루를 디즈니씨 방문에 할애하고, 가족 여행이라면{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>아이와 함께하는 도쿄(영어)</Link>에서 디즈니랜드와 비교해 보세요.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="도쿄 디즈니씨 티켓 자주 묻는 질문" />

        <Related
          items={[
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법" },
            { href: "/guides/attractions/tokyo-disney-hotels", title: "도쿄 디즈니 호텔 2026: 디즈니·오피셜·파트너 호텔 16곳(영어)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 여행 일정(영어)" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "아이와 함께하는 도쿄 여행 일정(영어)" },
            { href: "/ko/guides/attractions/japan-attraction-ticket-prices", title: "일본 관광지 티켓 가격표" },
            { href: "/guides/attractions/klook-vs-kkday-japan", title: "클룩 vs KKday 일본 2026(영어)" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>날짜를 정하고, 묵을 곳을 예약하세요</h2>
            <p className={styles.ctaBannerDesc}>
              디즈니씨 입장권은 2개월 전 일본 시간 14:00에 판매가 시작됩니다. 마이하마에 묵으면 9:00 개장에 맞춰 걸어서 금방 갈 수 있습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                디즈니씨 티켓 →
              </KlookLink>
              <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                마이하마 호텔 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
