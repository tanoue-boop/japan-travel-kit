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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import type { GygListing } from "../../../../lib/gyg-links";
import {
  akibaKartOsakaGoKart,
  akibaKartShinsekaiGoKart,
  dotonboriDaytimeFoodTour,
  futureKartOsakaElectricGoKart,
  japanKartOsakaGoKart,
  monkeyKartOsakaCostumeTour,
  osakaAmazingPass,
  osakaGoKartingListUrl,
  streetKartOsakaGoKart,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/attractions/osaka-go-kart. Added 18 Dec 2026 (task-jtk-20261218-01):
// Korean queries (오사카 아키바 고카트 예약, 오사카 고카트) were landing on the English page.
// Same sections, tables and figures as the English page (rank fix 9 Dec 2026, R04); every figure
// was re-read on 18 Dec 2026 and is unchanged:
//   streetkart.com/en/osaka.html — Minami-Horie shop, Yotsubashi 4 min, Osaka-S about 1 hour;
//     12 monthly tabs: Jan–Mar 10:30–15:00 ¥7,000~ / 16:30–19:30 ¥7,800~; Apr–Jun adds 20:00
//     ¥8,500~; Jul–Dec 10:30–16:00 ¥7,000~ / 17:00–19:30 ¥7,800~ / 20:00 ¥8,500~ / 21:00 ¥9,000~;
//     Standard Regular Price ¥12,000~ every month. akiba-kart.com/en/osaka.html now redirects
//     to osaka-go-kart.com/en/osaka.html with the same tabs.
//   japankart.com/destinations/osaka/ — Osaka (Namba) closed at the end of November 2026.
// Korean licence section (new to this edition):
//   NPA driving_pattern_v3.pdf lists 韓国 among the main Geneva Convention parties (drive on a
//     1949 Geneva IDP for one year from landing); NPA's Korean IDP Q&A (Korean20240112.pdf):
//     only Geneva IDPs are valid, paper original required, a phone/digital IDP is not.
//   Embassy of the Republic of Korea in Japan, notice of 16 Nov 2026 (updated 17 Nov): short-stay
//     visitors need an IDP and a passport; the English-Korean licence or the mobile licence
//     cannot be used, and drivers caught on them are treated as unlicensed.
// GetYourGuide (8%+): Street Kart's own Osaka listing, t690318, confirmed in the search index on
// 18 Dec 2026 (GetYourGuide answers automated reads with 403, so no price is quoted). Kept on
// this page because lib/gyg-links.ts has no go-kart entry in HEAD.
// Klook: no ad ID is assigned to this page (spare list empty), so links carry aid=119070 only.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/osaka-go-kart";
const TITLE = "오사카 고카트 2026: 아키바 예약·가격·국제면허";
const DESC =
  "오사카 고카트는 약 1시간 1인 ¥7,000부터(정가 ¥12,000)입니다. 한국 면허증만으로는 안 되고 국제운전면허증과 여권 원본이 필요합니다.";

const LAST_CHECKED = "2026-12-18";
const CHECKED = dateLabel(LAST_CHECKED, LOCALE);

const STREET_URL = klookFor(streetKartOsakaGoKart.url, LOCALE);
const AKIBA_URL = klookFor(akibaKartOsakaGoKart.url, LOCALE);
const SHINSEKAI_URL = klookFor(akibaKartShinsekaiGoKart.url, LOCALE);
const MONKEY_URL = klookFor(monkeyKartOsakaCostumeTour.url, LOCALE);
const FUTURE_URL = klookFor(futureKartOsakaElectricGoKart.url, LOCALE);
const JAPANKART_URL = klookFor(japanKartOsakaGoKart.url, LOCALE);
const LIST_URL = klookFor(osakaGoKartingListUrl, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const NAMBA_HOTELS_URL = hotelAreaUrl(HOTEL_AREAS.namba, LOCALE);

const GYG_SLUG = "ko-osaka-go-kart";
const gygOsakaGoKart: GygListing = {
  title: "Osaka: Original Street Kart Experience (1 Hr)",
  what: "Street Kart's Osaka go-kart experience on GetYourGuide",
  url: "https://www.getyourguide.com/osaka-l1204/osaka-original-street-go-karting-1-hr-t690318/",
};

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const companyRows = [
  {
    op: "고민된다면: 스트리트 카트 오사카",
    start: "미나미호리에 매장, 요쓰바시역에서 도보 4분(난바와 신사이바시 사이)",
    route: "아메리카무라 → 신사이바시 → 도톤보리 → 난바(Osaka-S 코스)",
    time: "약 1시간, 30분 전 도착",
    licence: "1949년 제네바 협약 국제운전면허증, 일본·SOFA 면허증, 또는 면허증 + 공인 번역문(6개국)",
    price: "출발 시간에 따라 ¥7,000~¥9,000(리뷰 요금), 정가 ¥12,000",
    url: STREET_URL,
    cta: "스트리트 카트 오사카 →",
  },
  {
    op: "아키바 카트 오사카(클룩)",
    start: "바우처에 적힌 매장(상품은 닛폰바시점, 별도의 신세카이 상품은 쓰텐카쿠 근처 출발)",
    route: "도톤보리, 난바, 오사카성",
    time: "1시간부터, 패키지에 따라 더 김",
    licence: "일본 면허증, SOFA 면허증 또는 국제운전면허증(상품 페이지)",
    price: "날짜별 클룩 요금. 아키바 카트 사이트의 오사카 페이지는 스트리트 카트 오사카(¥7,000부터)로 연결",
    url: AKIBA_URL,
    cta: "아키바 카트 →",
  },
  {
    op: "몽키 카트(클룩 전용)",
    start: "상품 페이지 확인",
    route: "도톤보리, 글리코 간판, 신사이바시, 닛폰바시, 쓰텐카쿠",
    time: "1시간, 프라이빗 그룹",
    licence: "1949년 제네바 협약 종이 책자형 국제운전면허증, 일본어 번역문 또는 SOFA 면허증(상품 페이지)",
    price: "운영사 사이트 없음, 날짜별 클룩 요금",
    url: MONKEY_URL,
    cta: "몽키 카트 →",
  },
  {
    op: "퓨처 카트, 전기 카트(클룩 전용)",
    start: "상품 페이지 확인",
    route: "요청에 따라 코스 조정",
    time: "상품 페이지 확인",
    licence: "상품 페이지 확인. 일본 도로 규칙은 똑같이 적용",
    price: "운영사 사이트 없음, 날짜별 클룩 요금",
    url: FUTURE_URL,
    cta: "퓨처 카트 →",
  },
  {
    op: "재팬카트 오사카(난바)",
    start: "2026년 11월 말 폐점(운영사 사이트)",
    route: "쓰텐카쿠, 오사카성, 미도스지, 난바(폐점 전)",
    time: "90분(폐점 전)",
    licence: "—",
    price: "—",
    url: "",
    cta: "",
  },
];

const priceRows = [
  { slot: "가장 저렴: 1시간, 낮 출발", months: "매월(1~6월 10:30~15:00, 7~12월 10:30~16:00)", price: "¥7,000~" },
  { slot: "1시간, 이른 저녁 출발", months: "매월(1~6월 16:30~19:30, 7~12월 17:00~19:30)", price: "¥7,800~" },
  { slot: "1시간, 20:00 출발", months: "4~12월만", price: "¥8,500~" },
  { slot: "1시간, 21:00 출발", months: "7~12월만", price: "¥9,000~" },
  { slot: "1시간, 정가(Standard Regular Price)", months: "매월", price: "¥12,000~" },
];

const koreanLicenceRows = [
  { doc: "결론: 한국 면허증 + 1949년 제네바 협약 국제운전면허증 + 여권(모두 원본)", drive: "가능", note: "국제운전면허증은 출국 전 한국에서 발급받아야 하며, 일본에서는 발급받을 수 없습니다. 일본 입국일로부터 1년 또는 국제운전면허증 유효기간 중 짧은 기간까지 유효합니다" },
  { doc: "한국 운전면허증만(영문 겸용 면허증 포함)", drive: "불가", note: "주일본 대한민국 대사관은 영문 운전면허증(국문 겸용)으로는 운전할 수 없고, 적발되면 무면허로 간주된다고 안내합니다. 한국은 일본어 번역문으로 운전할 수 있는 6개국·지역에도 포함되지 않습니다" },
  { doc: "모바일 운전면허증, 휴대폰에 띄운 국제운전면허증, 사본", drive: "불가", note: "경찰청 Q&A는 종이 원본 국제운전면허증만 인정한다고 밝힙니다. 스트리트 카트도 원본이 없으면 참가할 수 없고 환불도 없다고 안내합니다" },
  { doc: "일본 운전면허증(장기 체류자)", drive: "가능", note: "대사관은 일본에 장기 체류한다면 한국 면허증을 근거로 일본 면허증으로 교환하라고 권고합니다" },
];

const requirementRows = [
  { group: "대부분의 국가(1949년 제네바 협약 국제운전면허증)", need: "자국 운전면허증 + 1949년 제네바 협약 종이 책자형 국제운전면허증 + 여권, 모두 원본", drive: "가능" },
  { group: "스위스, 독일, 프랑스, 대만, 벨기에, 모나코", need: "자국 운전면허증 + 공인 일본어 번역문 + 여권. JAF 요금은 ¥6,000에 인쇄비 1쪽당 ¥20이며, 일본 국내에서만 신청을 받습니다", drive: "가능(일본 입국일로부터 1년)" },
  { group: "1949년 제네바 협약 대상이 아닌 국가(멕시코, 쿠웨이트, 사우디아라비아, 중국, 인도네시아 등)", need: "스트리트 카트의 1949년 제네바 협약 국가 목록에 없으므로 그 나라의 국제운전면허증은 일본에서 유효하지 않습니다", drive: "일본 면허증이 없으면 불가" },
  { group: "주일 미군 관계자", need: "SOFA(USFJ 4EJ) 또는 군 운전면허증 + 미국 주 면허증 + 국방부·군 신분증", drive: "가능(유효한 SOFA 서류가 있을 때)" },
];

const bookingRows = [
  { op: "스트리트 카트 오사카(직접 또는 클룩)", cancel: "직접 예약: 예약 가능 여부에 따라 변경 가능, 이용일 6일 전부터는 운영사 취소 규정 적용. 클룩: 상품별", weather: "보통 날씨와 관계없이 진행", note: "30분 전 도착. 늦으면 참가할 수 없고 환불도 없습니다" },
  { op: "아키바 카트 오사카(클룩)", cancel: "상품 페이지에 무료 취소 표시", weather: "상품 페이지 확인", note: "면허증이나 국제운전면허증이 유효하지 않거나 없으면 투어가 취소되고 환불되지 않습니다" },
  { op: "몽키 카트(클룩)", cancel: "상품 페이지 확인", weather: "상품 페이지 확인", note: "종이 책자형 국제운전면허증 필수" },
  { op: "퓨처 카트(클룩)", cancel: "상품 설명에 취소·변경 불가와 24시간 전 전액 환불이 함께 적혀 있으므로 결제 전에 약관을 확인하세요", weather: "상품 페이지 확인", note: "상품 페이지 기준 상해 보험 포함" },
];

const faqItems: FaqItem[] = [
  {
    q: "한국 운전면허증으로 오사카 고카트를 탈 수 있나요?",
    a: "한국 면허증만으로는 탈 수 없습니다. 한국 운전면허증, 출국 전 한국에서 발급받은 1949년 제네바 협약 종이 책자형 국제운전면허증, 여권을 모두 원본으로 가져가야 합니다. 주일본 대한민국 대사관은 영문 운전면허증(국문 겸용)이나 모바일 운전면허증으로는 일본에서 운전할 수 없다고 안내하며, 국제운전면허증은 일본에서 발급받을 수 없습니다.",
  },
  {
    q: "오사카 고카트는 어느 업체가 좋나요?",
    a: "공개된 요금과 코스를 보고 고르려면 스트리트 카트 오사카입니다. 미나미호리에 매장에서 출발해 아메리카무라, 신사이바시, 도톤보리, 난바를 약 1시간 달리며 ¥7,000부터입니다. 아키바 카트의 클룩 상품은 오사카성을 지나고, 몽키 카트는 글리코 간판과 쓰텐카쿠를 도는 프라이빗 그룹, 퓨처 카트는 전기 카트입니다. 재팬카트 오사카점은 2026년 11월 말에 문을 닫았습니다.",
  },
  {
    q: "오사카 고카트 가격은 얼마인가요?",
    a: `약 1시간에 1인 ¥7,000부터입니다. 스트리트 카트 오사카는 낮 출발 ¥7,000, 이른 저녁 출발 ¥7,800, 20:00 출발 ¥8,500, 21:00 출발 ¥9,000(해당 시간대가 있는 달만), 정가 ¥12,000을 공개합니다. 클룩 상품은 날짜별로 별도 요금입니다. ${CHECKED} 확인.`,
  },
  {
    q: "오사카 고카트는 시간이 얼마나 걸리나요?",
    a: "스트리트 카트 오사카, 아키바 카트, 몽키 카트 모두 운전 시간은 약 1시간입니다. 서류 확인, 코스튬, 안전 교육 때문에 예약 시간 30분 전까지 도착해야 하므로 전체 약 1시간 30분을 잡으세요.",
  },
  {
    q: "겨울에도 오사카 고카트를 탈 수 있나요?",
    a: "탈 수 있습니다. 스트리트 카트 오사카는 12개월 모두 요금표가 있고 보통 날씨와 관계없이 진행합니다. 1~3월은 10:30~15:00(¥7,000)과 16:30~19:30(¥7,800) 출발만 있고 20:00·21:00 출발은 없으며, 12월에는 둘 다 있습니다. 지붕 없는 카트이므로 따뜻한 옷과 장갑을 준비하세요.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "오사카 주유패스(1일권·2일권)",
    ctaLabel: "오사카 주유패스 확인 →",
    url: PASS_URL,
    why: "카트는 1시간이고, 남은 하루는 패스로 보낼 수 있습니다. 오사카성과 톤보리 리버크루즈 모두 면허 없이 패스 하나로 이용합니다.",
  },
  {
    label: "도톤보리 낮 푸드 투어",
    ctaLabel: "푸드 투어 확인 →",
    url: klookFor(dotonboriDaytimeFoodTour.url, LOCALE),
    why: "카트가 달리는 같은 거리에서 11:00~14:00에 진행되는 투어로, 오후나 저녁 카트 출발 전에 넣기 좋습니다.",
  },
  {
    label: "난바 주변 호텔",
    ctaLabel: "클룩에서 난바 호텔 확인 →",
    url: NAMBA_HOTELS_URL,
    why: "오사카 카트 코스는 난바, 도톤보리, 신사이바시를 지나고 저녁 출발은 어두워진 뒤 끝나므로, 난바에 묵으면 걸어서 돌아갈 수 있습니다.",
  },
];

const picks = [
  withKlookLocale(streetKartOsakaGoKart, LOCALE, { title: "스트리트 카트 오사카", desc: "미나미호리에 매장에서 출발해 아메리카무라, 신사이바시, 도톤보리, 난바를 약 1시간 달리는 코스입니다." }),
  withKlookLocale(akibaKartOsakaGoKart, LOCALE, { title: "아키바 카트 오사카", desc: "도톤보리, 난바, 오사카성을 도는 상품으로, 패키지에 따라 1시간보다 길어집니다." }),
  withKlookLocale(monkeyKartOsakaCostumeTour, LOCALE, { title: "몽키 카트 오사카(프라이빗)", desc: "글리코 간판, 신사이바시, 닛폰바시, 쓰텐카쿠를 지나는 1시간 프라이빗 그룹 투어입니다." }),
  withKlookLocale(akibaKartShinsekaiGoKart, LOCALE, { title: "아키바 카트 신세카이", desc: "쓰텐카쿠 근처 신세카이에서 출발하는 상품입니다." }),
  withKlookLocale(futureKartOsakaElectricGoKart, LOCALE, { title: "퓨처 카트(전기 카트)", desc: "요청에 따라 코스를 조정하는 전기 카트 투어입니다. 취소 규정은 결제 전에 확인하세요." }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: TITLE }];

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={c === 0 ? undefined : { fontSize: "0.88rem" }}>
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

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" style={srcStyle}>
      {children}
    </a>
  );
}

export default function KoOsakaGoKartPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            일반 도로를 달리는 카트로 도톤보리 간판 아래를 지나는 투어입니다. 운전할 수 있는지는 서류가 정하고, 국제운전면허증은
            출국 전 한국에서만 발급받을 수 있습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "1시간 ¥7,000부터", "국제운전면허증 필수", "4개 업체 비교"].map((t) => (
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
            <strong>오사카 고카트</strong>는 스트리트 카트 오사카 기준 약 <strong>1시간</strong>에 1인{" "}
            <strong>¥7,000</strong>부터(이른 저녁 ¥7,800, 20:00 ¥8,500, 21:00 ¥9,000, 정가 ¥12,000)이고, 서류 확인을 위해
            30분 전에 도착하므로 전체 약 1시간 30분이 걸립니다. 한국 운전면허증만으로는 운전할 수 없으며, 출국 전 한국에서 발급받은{" "}
            <strong>1949년 제네바 협약 국제운전면허증</strong>과 한국 면허증, 여권 원본이 모두 필요합니다. 오사카에서 운영 중인
            업체는 스트리트 카트 오사카, 아키바 카트(닛폰바시, 신세카이), 몽키 카트, 전기 카트인 퓨처 카트 네 곳이며, 재팬카트
            난바점은 2026년 11월 말에 문을 닫았습니다. {CHECKED} 운영사 사이트와 클룩에서 확인.
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>핵심 정보</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>운전에 필요한 서류</p>
                <p className={styles.verdictStatValue}>1949년 제네바 협약 국제운전면허증 + 한국 면허증 + 여권</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가격</p>
                <p className={styles.verdictStatValue}>약 1시간 ¥7,000부터</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>업체</p>
                <p className={styles.verdictStatValue}>스트리트 카트, 아키바 카트, 몽키 카트, 퓨처 카트</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>최소 나이</p>
                <p className={styles.verdictStatValue}>18세(클룩 상품 페이지)</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={STREET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 스트리트 카트 오사카 예약 →
              </KlookLink>
              <KlookLink href={AKIBA_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 아키바 카트 오사카 예약 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>오사카 고카트는 어느 업체가 좋나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>공개된 요금과 코스로 고르려면 스트리트 카트 오사카, 오사카성을 지나려면 아키바 카트, 일행끼리만 달리려면 몽키
            카트, 전기 카트를 원하면 퓨처 카트입니다.</strong> 네 곳 모두 일반 도로를 달리므로 면허 규정은 같습니다.
          </p>
          <Table
            head={["업체", "출발 장소", "코스", "시간", "인정 면허", "공식 1인 요금", ""]}
            rows={companyRows.map((row) => [
              row.op,
              row.start,
              row.route,
              row.time,
              row.licence,
              row.price,
              row.url ? (
                <KlookLink key="b" href={row.url} target="_blank" rel={KLOOK_REL} style={linkStyle}>
                  {row.cta}
                </KlookLink>
              ) : (
                "폐점"
              ),
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 스트리트 카트 오사카:{" "}
            <Src href="https://streetkart.com/en/osaka.html">streetkart.com/en/osaka.html</Src>,{" "}
            <Src href="https://akiba-kart.com/en/osaka.html">akiba-kart.com/en/osaka.html</Src>(같은 스트리트 카트 오사카 페이지로
            연결). 재팬카트 폐점: <Src href="https://japankart.com/destinations/osaka/">japankart.com/destinations/osaka</Src>.
            아키바 카트, 몽키 카트, 퓨처 카트는 클룩 상품 페이지 기준이며, 몽키 카트와 퓨처 카트는 자체 운영사 사이트가 없습니다.
            스트리트 카트의 낮은 요금은 &quot;Early Bird Review Price&quot;입니다. 클룩 요금은 날짜와 시간대에 따라 바뀌고, 나이·키·몸무게
            제한은 상품마다 다릅니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={STREET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 스트리트 카트 오사카 보기 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygOsakaGoKart} />
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={AKIBA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              아키바 카트 오사카 →
            </KlookLink>
            <KlookLink href={MONKEY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              몽키 카트 →
            </KlookLink>
            <KlookLink href={FUTURE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              퓨처 카트(전기) →
            </KlookLink>
            <KlookLink href={JAPANKART_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              재팬카트 오사카 상품(지점 폐점, 날짜 확인) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
            숙소: 카트 코스가 난바, 도톤보리, 신사이바시를 지나므로 난바에 묵으면 매장과 코스가 가깝습니다 —{" "}
            <KlookLink href={NAMBA_HOTELS_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              클룩에서 난바 주변 호텔 보기 →
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.25rem", fontSize: "0.9rem" }}>
            남은 하루: 오사카성과 톤보리 리버크루즈가 포함된{" "}
            <Link href="/ko/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              오사카 주유패스
            </Link>{" "}
            —{" "}
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>
              클룩에서 오사카 주유패스 보기 →
            </KlookLink>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.25rem", fontSize: "0.9rem" }}>
            데이터: 골목 안 매장을 찾고 늦지 않으려면 지도 앱이 필요합니다 —{" "}
            <a href={simbyeTrackedUrl("osaka-go-kart-compare", "ko-osaka-go-kart")} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
              Simbye 일본 eSIM 보기(할인 코드 {SIMBYE_DISCOUNT_CODE}, {SIMBYE_DISCOUNT_PERCENT}% 할인) →
            </a>
          </p>
        </section>

        <KlookTripPrep
          label="카트와 함께 예약"
          heading="오사카 고카트와 같은 날 예약할 것"
          intro="남은 하루를 위한 패스, 같은 거리의 푸드 투어, 난바의 숙소입니다. 클룩 요금은 날짜에 따라 바뀌므로 상품 페이지에서 여행 날짜의 금액을 확인하세요."
          items={tripPrepItems}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>한국 면허증</span>
          <h2 className={styles.sectionTitle}>한국 운전면허증으로 오사카 고카트를 탈 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            <strong>한국 면허증만으로는 탈 수 없습니다.</strong> 고카트도 일본 일반 도로를 달리므로 일본에서 자동차를 운전하는 규칙이
            그대로 적용되고, 한국 면허증과 함께 출국 전 한국에서 발급받은 1949년 제네바 협약 국제운전면허증, 여권 원본이 필요합니다.
          </p>
          <Table head={["가지고 있는 서류", "운전할 수 있나요?", "내용"]} rows={koreanLicenceRows.map((r) => [r.doc, r.drive, r.note])} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            <Src href="https://www.mofa.go.kr/jp-ko/brd/m_1083/view.do?seq=1343732">주일본 대한민국 대사관 「국제운전면허증 사용안내 및 유의사항」(2026-11-16)</Src>,{" "}
            <Src href="https://www.npa.go.jp/policies/application/license_renewal/driving_pattern_v3.pdf">일본 경찰청 「일본에서 자동차를 운전하는 방법」(한국은 제네바 협약 가맹국)</Src>,{" "}
            <Src href="https://www.npa.go.jp/english/bureau/traffic/Korean20240112.pdf">일본 경찰청 국제운전면허증 Q&amp;A(한국어)</Src>,{" "}
            <Src href="https://streetkart.com/en/osaka.html">스트리트 카트 오사카</Src>. 경찰청 Q&amp;A에 따르면 국제운전면허증의 차종란(A~E)
            중 하나에 도장이 찍혀 있어야 합니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>서류</span>
          <h2 className={styles.sectionTitle}>오사카 고카트를 타려면 국제운전면허증이 필요한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            <strong>일본 면허증이나 SOFA 면허증이 없다면 필요합니다.</strong> 국제운전면허증은 1949년 제네바 협약에 따라{" "}
            <strong>여행 전 본국에서</strong> 발급받아야 하며, 일본에서는 발급받을 수 없습니다. 다른 나라 일행이 있다면 아래 표를
            확인하세요.
          </p>
          <Table head={["상황", "필요한 것", "운전할 수 있나요?"]} rows={requirementRows.map((r) => [r.group, r.need, r.drive])} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처: <Src href="https://streetkart.com/en/osaka.html">streetkart.com/en/osaka.html</Src>,{" "}
            <Src href="https://streetkart.com/license_osaka.html">streetkart.com/license_osaka.html</Src>,{" "}
            <Src href="https://www.npa.go.jp/policies/application/license_renewal/driving_pattern_v3.pdf">일본 경찰청</Src>.
            국제운전면허증이나 외국 면허증은 일본 입국일로부터 1년과 면허증 만료일 중 더 이른 날까지 유효합니다. 스트리트 카트는
            국제운전면허증 표지에 1968이라고 적혀 있다면 먼저 연락해 달라고 안내합니다. 모든 서류는 원본이어야 하며, 사본과 휴대폰
            사진은 인정되지 않고, 없으면 참가할 수 없으며 환불도 없습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>오사카 고카트 가격은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>스트리트 카트 오사카 기준 약 1시간에 1인 ¥7,000부터입니다.</strong> 출발 시간이 가격을 정합니다. 이른 저녁
            출발 ¥7,800, 20:00 출발 ¥8,500, 21:00 출발 ¥9,000이고, 정가는 ¥12,000입니다.
          </p>
          <Table head={["코스와 출발 시간", "운영 월", "1인 요금"]} rows={priceRows.map((r) => [r.slot, r.months, r.price])} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 스트리트 카트 오사카의 1~12월 요금표(
            <Src href="https://streetkart.com/en/osaka.html">streetkart.com/en/osaka.html</Src>). 낮은 요금은 &quot;Early Bird Review
            Price&quot;입니다. 종합 보장 보험은 추가 요금이며, 클룩은 날짜와 시간대별로 별도 요금을 적용합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={STREET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              스트리트 카트 오사카 날짜별 요금 →
            </KlookLink>
            <KlookLink href={AKIBA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              아키바 카트 오사카 날짜별 요금 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>코스</span>
          <h2 className={styles.sectionTitle}>도톤보리를 지나는 오사카 고카트 코스는 어디인가요?</h2>
          <p className={styles.bodyText}>
            <strong>스트리트 카트 오사카, 아키바 카트, 몽키 카트 모두 도톤보리를 지납니다.</strong> 스트리트 카트 오사카의 Osaka-S
            코스는 미나미호리에 매장에서 아메리카무라, 신사이바시를 거쳐 도톤보리 간판 아래를 지나 난바에서 끝납니다. 아키바 카트의
            클룩 상품은 오사카성을 더하고, 몽키 카트는 글리코 간판, 닛폰바시, 신세카이의 쓰텐카쿠를 지납니다. 처음부터 끝까지
            가이드를 따라가며, 일본은 좌측통행입니다. 같은 강을 배에서 보려면{" "}
            <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              도톤보리 리버크루즈
            </Link>
            (주유패스 포함)를 함께 넣으세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={LIST_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩 오사카 고카트 전체 보기 →
            </KlookLink>
            <KlookLink href={SHINSEKAI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              아키바 카트 신세카이 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>시간</span>
          <h2 className={styles.sectionTitle}>오사카 고카트는 시간이 얼마나 걸리나요?</h2>
          <p className={styles.bodyText}>
            <strong>운전 약 1시간, 체크인을 포함하면 약 1시간 30분입니다.</strong> 스트리트 카트는 서류 확인, 코스튬, 안전 교육을
            위해 예약 시간 30분 전까지 매장에 오라고 안내하며, 늦으면 참가할 수 없습니다. 몽키 카트의 프라이빗 투어도 1시간입니다.
            오사카성이나 우메다를 도는 날이라면{" "}
            <Link href="/ko/guides/attractions/osaka-castle-tickets" style={linkStyle}>
              오사카성 천수각
            </Link>
            을 오전에, 카트를 오후나 저녁에 넣으면 됩니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>겨울</span>
          <h2 className={styles.sectionTitle}>겨울에도 오사카 고카트를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>탈 수 있습니다. 스트리트 카트 오사카는 12개월 모두 예약을 받고 보통 날씨와 관계없이 진행합니다.</strong> 12월
            출발은 10:30~16:00(¥7,000), 17:00~19:30(¥7,800), 20:00(¥8,500), 21:00(¥9,000)이고, 1~3월은 10:30~15:00(¥7,000)과
            16:30~19:30(¥7,800)만 있으며 20:00·21:00 출발은 없습니다. 지붕 없는 카트이므로 따뜻한 옷과 장갑을 준비하되, 하이힐,
            샌들, 긴 치마는 안 됩니다. 기본 보험이 포함되며, 카트가 파손되면 자기부담금 ¥50,000이 있고 종합 보장 옵션을 고를 수
            있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={STREET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              겨울 시간대 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>야간</span>
          <h2 className={styles.sectionTitle}>밤에도 오사카 고카트를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>탈 수 있습니다. 19:30 출발까지는 1년 내내, 21:00 출발은 7~12월에 있습니다.</strong> 불이 켜진 도톤보리 간판
            옆을 달립니다. 클룩에서는 상품 페이지의 달력에서 여행 날짜의 저녁 시간대를 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예약과 날씨</span>
          <h2 className={styles.sectionTitle}>비가 오거나 취소하면 어떻게 되나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>스트리트 카트 오사카는 비가 와도 보통 진행합니다. 클룩의 우천·취소 규정은 상품마다 다르고, 서류가 없으면 어디서도
            환불되지 않습니다.</strong>
          </p>
          <Table head={["업체", "취소", "비", "참고"]} rows={bookingRows.map((r) => [r.op, r.cancel, r.weather, r.note])} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. <Src href="https://streetkart.com/en/osaka.html">streetkart.com/en/osaka.html</Src>과 검색
            엔진에 등록된 클룩 상품 페이지 기준입니다. 규정은 바뀌므로 결제 전에 상품 페이지의 취소 항목을 읽고, 서류를 손에 넣은 뒤
            예약하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>오사카 또는 도쿄</span>
          <h2 className={styles.sectionTitle}>오사카 고카트와 도쿄 고카트, 어디가 더 좋나요?</h2>
          <p className={styles.bodyText}>
            <strong>도심 한가운데를 짧게 1시간 달리려면 오사카, 코스를 고르고 싶다면 도쿄입니다.</strong> 오사카 고카트는 도톤보리,
            난바, 신사이바시를 도는 짧은 코스입니다.{" "}
            <Link href="/ko/guides/attractions/tokyo-go-kart" style={linkStyle}>
              도쿄 고카트
            </Link>
            는 매장과 코스가 더 많아 시부야 스크램블 교차로나 레인보우 브리지를 지나는 코스도 있습니다. 서류는 같으므로 한 도시에서
            운전할 수 있다면 다른 도시에서도 운전할 수 있습니다. 오사카에서 지하철로 이동이 많다면{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 1일권과 주유패스 비교
            </Link>
            를, 다음 날 USJ에 간다면{" "}
            <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              유니버설 스튜디오 재팬 익스프레스 패스
            </Link>
            를 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>참가 대상</span>
          <h2 className={styles.sectionTitle}>아이나 운전하지 않는 사람도 참가할 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>유효한 면허증이 있는 18세 이상 운전자만 참가할 수 있습니다.</strong> 운전자마다 본인 서류가 필요하므로, 아이나
            인정되는 면허증이 없는 사람은 운전할 수 없습니다. 클룩 오사카 고카트 상품의 최소 연령은 18세이고, 키와 몸무게 제한은 각
            상품 페이지에 있습니다. 특정 비디오 게임이나 캐릭터 브랜드와 관계없는 일반 스트리트 고카트 투어이며, 코스튬도 일반
            의상입니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="오사카 고카트 자주 묻는 질문" />

        <KlookTourPicks
          heading="클룩 오사카 고카트 투어"
          intro="오사카 스트리트 카트 상품 다섯 개입니다. 코스, 시간대, 서류 규정은 각 상품 페이지에 있습니다."
          tours={picks}
        />

        <Related
          items={[
            { href: "/ko/guides/attractions/tokyo-go-kart", title: "도쿄 고카트 가격 2026: ¥5,000부터, 국제운전면허 필요" },
            { href: "/ko/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스 혜택 2026: 가격·무료 시설·본전 계산" },
            { href: "/ko/guides/attractions/dotonbori-river-cruise", title: "도톤보리 리버크루즈 가격 2026｜¥2,000・20분" },
            { href: "/ko/guides/attractions/osaka-castle-tickets", title: "오사카성 천수각 입장료 2026: 시간, 주유패스" },
            { href: "/ko", title: "일본 여행 준비 가이드 더 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>오사카를 직접 달려 볼까요?</h2>
            <p className={styles.ctaBannerDesc}>
              국제운전면허증은 출국 전 한국에서 준비하고, 시간대를 예약하세요. 당일에는 한국 면허증, 국제운전면허증, 여권을 가져가세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={STREET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                스트리트 카트 오사카 →
              </KlookLink>
              <KlookLink href={AKIBA_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                아키바 카트 오사카 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
