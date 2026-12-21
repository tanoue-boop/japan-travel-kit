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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujitenSnowFunOishiParkTour,
  galaYuzawaLiftTicket,
  hanedaLimousineBus,
  klookEsim,
  tokyoStayAreas,
  yetiBeginnerLessonSnowFunTour,
  yetiDestinationUrl,
  yetiOnsenFullDayTour,
  yetiSkiDayTrip,
  yetiSnowDayTripFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Korean edition of /guides/attractions/tokyo-snow-day-trip, as of 2026-12-13 (task jtk-20261213-TR02).
// Same sections, tables, FAQ and Klook CTAs in the same places as the English page; every date, price
// and source is the English page's (resort sites read 11 and 16 Nov 2026, GALA 1 Nov 2026). Nothing is
// added and there are no first-hand claims.
// Title terms: 도쿄 근교 스키장 당일치기 and 눈 체험 투어 (Naver / Google Korea, from the task). Resort names
// follow the gala-yuzawa Korean edition (갈라유자와) and Klook Korea (후지야마 스노 리조트 예티, 후지텐 스노 리조트),
// with the English name on first use.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tokyo-snow-day-trip";
const TITLE = "도쿄 근교 스키장 당일치기·눈 체험 투어 2026-27";
const H1 = "도쿄 근교 스키장 당일치기·눈 체험 투어 2026-27: 후지텐, 예티, 갈라유자와 비교";
const DESC =
  "도쿄 근교 스키장 당일치기: 예티 운영 중(신주쿠 버스 2시간 30분), 후지텐 12월 하순, 갈라유자와는 개장 연기(눈놀이·썰매만 운영). 눈 체험 투어 비교.";

const OWN = dateLabel("2026-11-11", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);

const FUJITEN_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const YETI_URL = klookFor(yetiSnowDayTripFromTokyo.url, LOCALE);
const YETI_LESSON_URL = klookFor(yetiBeginnerLessonSnowFunTour.url, LOCALE);
const YETI_ONSEN_URL = klookFor(yetiOnsenFullDayTour.url, LOCALE);
const YETI_SKI_URL = klookFor(yetiSkiDayTrip.url, LOCALE);
const YETI_ALL_URL = klookFor(yetiDestinationUrl, LOCALE);
const GALA_LIFT_URL = klookFor(galaYuzawaLiftTicket.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const placeRows = [
  [
    "후지야마 스노 리조트 예티(Fujiyama Snow Resort Yeti)",
    "시즈오카현 후지산 2합목(표고 1,300~1,450m)",
    "신주쿠에서 예티 라이너 버스로 2시간 30분(12월 5일부터, 요금에 리프트 1일권 포함) 또는 투어",
    "썰매 전용 슬로프(12월 초 예정)와 눈놀이장(12월 하순 예정), 바로 옆에 키즈룸",
    "확인 당시 2026-27 시즌 운영 중. 11월 16일은 9:00~22:00, 15:30부터 야간 스키",
  ],
  [
    "후지텐 스노 리조트(Fujiten Snow Resort)",
    "야마나시현 나루사와, 후지산 북쪽",
    "가와구치코역까지 열차, 이후 택시로 약 20분 또는 시즌 유료 셔틀버스. 또는 투어",
    "어린이 눈놀이장 '치빗코 아이 랜드(Chibikko Ai Land)', 썰매 대여 가능",
    "슬로프는 2026년 12월 하순 개장 예정(2027년 4월 초까지). 현재는 후지산 전망 리프트만 운행(12월 5일부터)",
  ],
  [
    "갈라유자와(GALA Yuzawa)",
    "니가타현 에치고유자와",
    "도쿄역에서 신칸센으로 최단 71분. 역이 스키장 안에 있음",
    "유키아소비 파크(Yukiasobi Park): 썰매 코스와 무료 눈놀이장",
    "12월 19일 예정이던 슬로프 개장은 적설 부족으로 연기(날짜 미정). 현재 눈놀이·썰매 8:10~16:00 (12월 21일)",
  ],
];

const tourRows = [
  { kind: "눈놀이 + 후지산 관광", tour: "후지텐 & 오이시 공원", from: "도쿄", length: "11시간", note: "오이시 공원에서 가와구치코 너머 후지산을 본 뒤 후지텐에서 눈놀이", url: FUJITEN_URL },
  { kind: "눈놀이 또는 스키(패키지 선택)", tour: "예티 당일 여행", from: "도쿄역, 신주쿠", length: "11시간", note: "스키, 스노보드, 썰매 패키지와 왕복 교통만 포함된 패키지 중에서 선택. 비가 와도 취소되지 않음", url: YETI_URL },
  { kind: "초보자 스키 체험", tour: "예티 초보자 강습 & 눈놀이", from: "도쿄(상품 페이지에서 확인)", length: "하루", note: "교통, 스키복 상하의를 포함한 장비 대여, 강습. 초보자 패키지에는 리프트권이 포함되지 않음. 헬멧과 고글은 불포함", url: YETI_LESSON_URL },
  { kind: "눈 + 온천", tour: "예티 & 온천", from: "도쿄", length: "07:30~18:30", note: "눈놀이 또는 스키 후 고노하나노유(Konohana no Yu) 온천. 3~69세. 24시간 전까지 무료 취소", url: YETI_ONSEN_URL },
  { kind: "스키 당일치기", tour: "예티 스키 당일 여행", from: "도쿄", length: "하루", note: "리프트권과 스키 장비 포함. 그룹 스키 강습만 있고 스노보드 강습은 없음", url: YETI_SKI_URL },
];

const gearRows = [
  ["스키복(상의와 하의)", "대여 가능: 어른 S~5L, 어린이 80~160. 붐비는 날에는 원하는 사이즈가 없을 수 있음", "대여 가능: 1일 세트 어른 ¥5,000, 어린이 ¥3,000. 80cm~4L", "예티 초보자 투어의 장비 대여에 포함"],
  ["장갑과 모자", "대여 불가(매점에서 판매)", "대여 불가", "아이마다 방수 장갑을 준비하세요. 털장갑이 젖으면 썰매를 계속 타기 어렵습니다"],
  ["고글 또는 선글라스", "대여 불가(매점에서 판매)", "선글라스 대여 불가", "맑은 날에는 눈에 반사되는 빛이 강합니다"],
  ["썰매", "플라스틱 썰매만, 썰매 전용 슬로프에서. 스키 슬로프에서는 금지", "치빗코 아이 랜드에서 1개 ¥800. 금속·나무 썰매 불가", "예티 당일 여행은 썰매 패키지를 판매합니다"],
  ["신발", "스키·스노보드 세트에 부츠 포함", "스키·스노보드 세트에 부츠 포함", "눈놀이만 한다면 방수 부츠를 신고 가세요"],
  ["신분증", "—", "대여 시 본인 확인 필요(운전면허증 또는 전화번호)", "여권을 지참하세요"],
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "예티, 후지텐, 갈라유자와는 2026-27 시즌에 언제 개장하나요?",
    a: `예티는 이미 운영 중입니다. 2026년 11월 16일에 9:00~22:00(15:30부터 야간 스키)에 운영했지만, 썰매 슬로프는 12월 초, 눈놀이장은 12월 하순 개장 예정입니다. 후지텐은 2026년 12월 하순 개장 예정입니다. 갈라유자와는 12월 19일 예정이던 슬로프 개장을 적설 부족으로 연기했고(새 날짜는 미정), 12월 21일 현재 곤돌라와 눈놀이장·썰매장(8:10~16:00)만 운영합니다. 각 스키장 공식 사이트, 2026년 12월 21일 확인.`,
  },
  {
    q: "도쿄에서 당일치기로 눈을 볼 수 있는 곳은 어디인가요?",
    a: `후지산 기슭입니다. 도쿄 출발 당일 투어로 갈 수 있는 눈놀이 장소는 후지야마 스노 리조트 예티(시즈오카현)와 후지텐 스노 리조트(야마나시현) 두 곳이고, 신주쿠에서 예티 라이너 버스로 2시간 30분입니다. 본격적으로 스키를 타려면 갈라유자와가 좋습니다. 도쿄역에서 신칸센으로 최단 71분입니다. ${OWN} 확인.`,
  },
  {
    q: "스키를 타지 않고 눈놀이만 할 수 있나요?",
    a: "네. 예티에는 썰매 전용 슬로프(12월 초 개장 예정)와 눈놀이장(12월 하순 예정)이 있고, 후지텐에는 썰매를 ¥800에 대여하는 어린이 눈놀이장 치빗코 아이 랜드가 있습니다. 예티의 스키 슬로프에서는 썰매를 탈 수 없습니다. 클룩의 예티 당일 여행은 썰매 패키지를 판매하고, 후지텐 & 오이시 공원 투어는 눈놀이 중심의 일정입니다.",
  },
  {
    q: "처음이라면 예티와 후지텐 중 어디가 좋나요?",
    a: "가장 일찍 개장하고 교통이 가장 간단한 곳을 원한다면 예티입니다. 가을에 개장하고 라이너 버스가 신주쿠에서 출발합니다. 후지산 경치와 관광을 하루에 함께 즐기고 싶다면 후지텐입니다. 클룩 투어가 가와구치코의 오이시 공원도 함께 들릅니다. 후지텐은 2026년 12월 하순 개장 예정입니다.",
  },
  {
    q: "도쿄 출발 눈 체험 당일치기는 아이와 함께 가기 좋나요?",
    a: "네, 준비만 잘하면 아이와 함께 가기 좋습니다. 예티는 눈놀이장 옆에 키즈룸이 있고 3세부터 어린이 요금을 받습니다. 후지텐에는 어린이 눈놀이장 치빗코 아이 랜드가 있습니다. 클룩의 예티 & 온천 투어는 3~69세가 참가할 수 있습니다. 두 스키장 모두 장갑과 모자를 대여하지 않으므로 미리 준비해 가세요.",
  },
  {
    q: "눈 체험 당일치기에는 무엇을 입어야 하나요?",
    a: "방수 상의와 하의(두 스키장 모두 대여), 방수 장갑과 모자(두 스키장 모두 대여하지 않음), 두꺼운 양말, 방수 부츠입니다. 맑은 날에는 선글라스나 고글이 있으면 좋습니다. 예티는 장갑, 모자, 고글을 매점에서 판매합니다.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "도쿄 출발 후지야마 스노 리조트 예티 당일 여행",
    ctaLabel: "예티 당일 여행 확인 →",
    url: YETI_URL,
    why: "도쿄역이나 신주쿠에서 버스로 출발하며 스키, 스노보드, 썰매 패키지와 왕복 교통만 포함된 패키지가 있습니다. 예티는 11월 16일에 이미 운영 중이었으므로, 시즌 초에 예약할 수 있는 눈 체험 당일치기는 예티뿐입니다.",
  },
  {
    label: "신주쿠 주변 호텔",
    ctaLabel: "클룩에서 신주쿠 호텔 확인 →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "눈 체험 투어와 예티 라이너 버스는 아침에 신주쿠에서 출발하므로, 아이와 함께 이른 시간에 출발하기에는 역 근처 숙소가 편합니다.",
  },
  {
    label: "하네다 공항 리무진 버스",
    ctaLabel: "하네다 리무진 버스 확인 →",
    url: klookFor(hanedaLimousineBus.url, LOCALE),
    why: "하네다 공항 리무진 버스로 신주쿠까지 갈 수 있으므로, 도착한 날 눈 체험 투어가 출발하는 역까지 바로 갈 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "눈 때문에 산길이 통제되기도 하고, 투어 지연 연락이나 스키장 운영 시간 변경 안내는 게시판이 아니라 휴대폰으로 받습니다.",
  },
];

const tourPicks = [
  withKlookLocale(fujitenSnowFunOishiParkTour, LOCALE, {
    title: "후지산 경치와 함께하는 후지텐 & 오이시 공원 눈놀이 투어",
    desc: "도쿄에서 출발하는 11시간 일정으로, 오이시 공원에서 가와구치코 너머 후지산을 본 뒤 후지텐 스노 리조트에서 눈놀이를 합니다",
  }),
  withKlookLocale(yetiSnowDayTripFromTokyo, LOCALE, {
    title: "도쿄 출발 후지야마 스노 리조트 예티 당일 여행",
    desc: "도쿄역이나 신주쿠에서 버스로 가는 11시간 일정으로, 스키, 스노보드, 썰매 패키지와 왕복 교통만 포함된 패키지 중에서 고릅니다",
  }),
  withKlookLocale(yetiBeginnerLessonSnowFunTour, LOCALE, {
    title: "도쿄 출발 예티 초보자 강습 & 눈놀이",
    desc: "처음 눈을 즐기는 날을 위한 교통편, 스키복 상하의를 포함한 스키·스노보드 대여, 강습 포함 상품으로, 초보자 패키지에는 리프트권이 포함되지 않습니다",
  }),
  withKlookLocale(yetiOnsenFullDayTour, LOCALE, {
    title: "후지 스노 리조트 예티 & 온천 당일 투어",
    desc: "예티에서 눈놀이나 스키를 즐긴 뒤 고노하나노유 온천에 들르는 도쿄 출발 07:30~18:30 일정으로, 3~69세가 참가할 수 있습니다",
  }),
  withKlookLocale(yetiSkiDayTrip, LOCALE, {
    title: "후지산 2합목 예티 스키 당일 여행",
    desc: "리프트권, 스키 장비, 도쿄 출발 버스를 한 번에 예약하는 상품으로, 그룹 스키 강습이 있습니다(스노보드 강습 없음)",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄 근교 눈 체험 당일치기" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.85rem" }}>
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

export default function KoTokyoSnowDayTripPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
            스키보다 눈을 즐기고 싶은 사람을 위한 도쿄 출발 당일치기입니다. 썰매, 처음 타 보는 스키, 어린아이와 함께하는 하루,
            후지산 경치를 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "2026-27 개장일", "스키 없이 즐기는 방법", "아이와 복장"].map((t) => (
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
            <strong>2026-27 시즌 도쿄 근교 스키장 당일치기</strong>의 목적지는 후지산 일대나 니가타입니다.{" "}
            <strong>후지야마 스노 리조트 예티(Fujiyama Snow Resort Yeti)는 이미 운영 중</strong>이고(2026년 11월 16일
            9:00~22:00 운영), 12월 5일부터 운행하는 예티 라이너 버스로 신주쿠에서 2시간 30분 걸립니다.{" "}
            <strong>후지텐 스노 리조트(Fujiten Snow Resort)는 2026년 12월 하순 개장 예정</strong>이고,{" "}
            <strong>갈라유자와(GALA Yuzawa)는 12월 19일 예정이던 슬로프 개장을 적설 부족으로 연기</strong>했습니다(새 날짜 미정, 12월 21일 현재 눈놀이·썰매만 운영). 갈라유자와는 도쿄역에서 신칸센으로 최단 71분입니다(11월 1일에 확인한 갈라유자와 안내 기준이며, 사이트 상단에는 77분으로 적혀 있습니다). 스키 없이
            썰매를 타려면 예티의 썰매 슬로프가 12월 초 개장 예정이고 후지텐에는 치빗코 아이 랜드 눈놀이장이 있으므로, 눈 체험 투어는
            12월 하순부터 가는 것이 가장 좋습니다. 개장일은 각 스키장 공식 사이트, {RECHECKED} 확인.
          </p>
        </section>

        <KlookTripPrep
          label="이 여행 예약하기"
          heading="눈 체험 당일치기 예약하기"
          intro="투어, 신주쿠 출발지 근처 숙소, 공항버스, 모바일 데이터를 함께 예약할 수 있습니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 여행 날짜의 가격을 확인하세요."
          items={tripPrepItems}
          headingLevel={3}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어디로</p>
                <p className={styles.verdictStatValue}>후지산의 예티 또는 후지텐</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>신주쿠에서</p>
                <p className={styles.verdictStatValue}>예티 라이너 버스로 2시간 30분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>스키 없이</p>
                <p className={styles.verdictStatValue}>썰매 슬로프와 눈놀이장</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>눈놀이 시작</p>
                <p className={styles.verdictStatValue}>12월부터(예정일은 아래 참고)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>도쿄 출발 눈 체험 당일치기</strong>는 후지산 일대 눈놀이장으로 가는 버스 투어가 일반적입니다. 목적지는{" "}
              <strong>후지야마 스노 리조트 예티</strong> 또는 <strong>후지텐 스노 리조트</strong>입니다. 신주쿠에서 예티 라이너
              버스로 <strong>2시간 30분</strong>이고, 도쿄 출발 투어는 출발부터 복귀까지 <strong>약 11시간</strong>입니다. 스키를 탈
              필요는 없습니다. 두 곳 모두 썰매와 눈놀이장이 있고, 스키복과 장비 대여가 포함된 투어라면 장비를 따로 준비하지 않아도 됩니다.
              본격적으로 스키를 타려면 신칸센으로 <strong>갈라유자와</strong>에 가세요. 도쿄역에서 신칸센으로 최단 71분입니다. 각
              스키장 공식 사이트, {OWN} 확인.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                후지산 경치와 함께하는 후지텐 눈놀이 →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                도쿄 출발 예티 당일 여행 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>어디로 갈까</span>
          <h2 className={styles.sectionTitle}>도쿄에서 당일치기로 눈을 볼 수 있는 곳은 어디인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>후지산의 예티나 후지텐, 또는 니가타의 갈라유자와입니다.</strong> 예티와 후지텐은 도쿄 출발 당일 투어로 갈 수 있는 눈놀이 장소이고, 두 곳 모두 썰매를 탈 수 있는 공간이 있습니다. 갈라유자와는 스키장 전용 신칸센역이 있는 스키장입니다.
          </p>
          <Table head={["장소", "위치", "도쿄에서 가는 방법", "눈놀이장", "2026-27 시즌"]} rows={placeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            예티는 yeti-resort.com(메인 페이지, 에어리어 가이드, FAQ, 라이너 버스 페이지), 후지텐은 fujiten.net(메인 페이지, 운영
            시간과 요금, FAQ, 교통)에서 모두 {OWN} 확인. 갈라유자와의 시즌 일정과 열차 소요 시간은 gala.co.jp에서 2026년 11월
            1일 확인, 눈놀이 공원은 gala.co.jp에서 {OWN} 확인. 적설과 날씨에 따라 모든 날짜가 바뀔 수 있으므로, 방문하는 주에 스키장 공식 페이지를 확인하세요.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: 2026-11-16 — https://www.yeti-resort.com/ · https://fujiten.net/ · https://gala.co.jp/winter/
          </p>
          <Stay22Map place="tokyoStation" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>스키 없이</span>
          <h2 className={styles.sectionTitle}>스키를 타지 않고 눈놀이만 할 수 있나요?</h2>
          <p className={styles.bodyText}>
            <strong>네, 세 곳 모두 가능합니다.</strong> 예티에는 썰매 전용 슬로프와 별도의 눈놀이장이 있고 바로 옆에 키즈룸이
            있습니다. 이곳에서는 일반 플라스틱 썰매만 탈 수 있고, 스키 슬로프에서는 썰매가 금지됩니다. 후지텐의 어린이 눈놀이장
            치빗코 아이 랜드는 썰매를 1개 ¥800에 대여합니다. 갈라유자와의 중앙 구역 아래쪽에 있는 유키아소비 파크에는 썰매 코스와
            무료 눈놀이장이 있습니다.
          </p>
          <p className={styles.bodyText}>
            투어라면 목적에 맞는 패키지를 고르세요. 예티 당일 여행은 스키와 스노보드 패키지 외에 썰매 패키지도 판매하고, 후지텐 투어는 눈놀이 중심에 관광지도 들르는 일정입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              예티 썰매 패키지 →
            </KlookLink>
            <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              후지텐 눈놀이 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>고르는 법</span>
          <h2 className={styles.sectionTitle}>처음이라면 예티와 후지텐 중 어디가 좋나요?</h2>
          <p className={styles.bodyText}>
            <strong>이동이 가장 간단한 일정을 원하면 예티, 후지산 경치와 관광을 함께 원하면 후지텐입니다.</strong> 예티는 가장 먼저
            개장하고, 후지산 중턱 1,300~1,450m에 있으며, 신주쿠에서 출발하는 자체 라이너 버스와 도쿄역·신주쿠 출발 투어가
            있습니다. 코스 4개(A~D)와 썰매 슬로프로 규모가 작아 처음 방문해도 찾아다니기 쉽습니다. 후지텐은 후지산 북쪽에 있어 후지산을 마주 보며, 전망 리프트도 있고, 클룩 투어는 가와구치코의 오이시 공원도 함께 들릅니다. 오이시 공원은 호수 너머로 후지산을 볼 수 있는 대표적인 전망 명소입니다.
          </p>
          <p className={styles.bodyText}>
            후지산 정상이 맑게 보일지는 알 수 없습니다. 어느 스키장, 어느 날이든 후지산이 구름에 가려질 수 있습니다. 눈보다 스키가 목적이라면{" "}
            <Link href="/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              도쿄에서 갈라유자와 가는 법 가이드
            </Link>
            에서 도쿄역 출발 신칸센 직행, JR 패스 이용 조건, 갈라유자와의 리프트권과 장비 대여 요금을 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>투어</span>
          <h2 className={styles.sectionTitle}>후지텐 당일 투어와 예티 투어 중 어떤 도쿄 출발 눈 체험 투어를 예약할까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>하루 동안 무엇을 하고 싶은지에 따라 고르세요.</strong> 선택지는 눈놀이만 하는 일정, 첫 스키 강습, 눈놀이 후 온천, 가는 길의 후지산 관광입니다.
          </p>
          <Table
            head={["종류", "투어", "출발지", "소요 시간", "상품 페이지 내용", ""]}
            rows={tourRows.map((row) => [
              row.kind,
              row.tour,
              row.from,
              row.length,
              row.note,
              <KlookLink key="cta" href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                날짜 확인 →
              </KlookLink>,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            각 클룩 상품 페이지, {OWN} 확인. 클룩 가격은 날짜와 패키지에 따라 바뀌므로 가격은 적지 않았습니다. 집결 장소, 패키지
            포함 내용, 취소 가능 기간은 상품마다 다릅니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ALL_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩의 예티 투어 전체 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>언제 갈까</span>
          <h2 className={styles.sectionTitle}>도쿄 근교 스키 시즌은 언제 시작하나요?</h2>
          <p className={styles.bodyText}>
            <strong>예티는 가을에 개장하지만, 눈놀이는 12월부터입니다.</strong> 예티는 {OWN}에 확인했을 때 이미 시즌 초 코스를 열고 운영 중이었습니다(그날 9:00~18:00). 썰매 전용 슬로프는 12월 초, 눈놀이장은 12월 하순 개장 예정입니다. 후지텐은 2026년
            12월 하순에 개장해 2027년 4월 초까지 운영할 예정입니다. 갈라유자와는 12월 19일 예정이던 슬로프 개장을 연기했으며, 새 날짜는 정해지는 대로 공지됩니다(2026년 12월 21일 확인).
          </p>
          <p className={styles.bodyText}>
            <strong>가장 좋은 시기:</strong> 썰매를 타려면 모든 눈놀이장이 열릴 예정인 12월 하순~2월입니다. 신주쿠 출발 예티 라이너
            버스는 12월 5일부터 운행합니다. 여행 날짜가 주말이나 연말연시로 정해져 있다면 일기 예보를 기다리지 말고 날짜가 정해지면 투어를 예약하고, 예약할 때 상품의 취소 가능 기간을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>자유여행</span>
          <h2 className={styles.sectionTitle}>투어 없이 가려면 어떻게 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>예티:</strong> 신주쿠역에서 스키장 라이너 버스(2시간 30분, 12월 5일부터, 요금에 리프트 1일권 포함)를 타거나,
            고텐바역, 미시마역, 스소노역에서 노선버스를 탑니다. <strong>후지텐:</strong> 가와구치코역까지 열차로 간 뒤 택시로 약
            20분, 또는 시즌에 운행하는 유료 셔틀버스를 탑니다. 아이와 함께라면 투어가 더 간단합니다. 장비는 스키장에서 빌릴 수 있고 돌아오는 버스도 정해져 있기 때문입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>복장</span>
          <h2 className={styles.sectionTitle}>눈 체험 당일치기에는 무엇을 입어야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>스키복은 대여하고, 장갑과 모자는 가져가세요.</strong> 두 스키장 모두 어른용과 어린이용 상하의를 대여하지만, 장갑과 모자는 두 곳 모두 대여하지 않습니다.
          </p>
          <Table head={["품목", "예티", "후지텐", "팁"]} rows={gearRows} />
          <p className={styles.bodyText} style={noteStyle}>
            yeti-resort.com(FAQ, 에어리어 가이드)과 fujiten.net(대여 페이지), {OWN} 확인. 후지텐의 1일 대여 요금은 후지텐이 정한 요금이고, 예티의 요금은 예티 대여 페이지에 있습니다. 두 곳 모두 붐비는 날에는 대여 수량이 한정됩니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>아이와 함께</span>
          <h2 className={styles.sectionTitle}>눈 체험 당일치기는 아이와 함께 가기 좋나요?</h2>
          <p className={styles.bodyText}>
            <strong>네, 눈놀이장은 아이들을 위해 만들어진 곳입니다.</strong> 예티는 3세부터 어린이 요금을 받고, 눈놀이장 옆에 키즈룸이, 대여 시설에 기저귀 교환대가 있습니다. 무료 어린이 프로그램은 종료되었고, 어린아이용 유료 강습이 예정되어 있습니다.
            후지텐의 치빗코 아이 랜드는 어린이용 눈놀이장입니다. 클룩의 예티 & 온천 투어는 3~69세가 참가할 수 있습니다. 11시간은
            어린아이에게 긴 일정이므로 간식과 갈아입을 옷을 챙기세요. 다른 가족 여행 일정은{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>
              아이와 함께하는 도쿄 여행 일정(영어)
            </Link>
            을 보세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>날씨와 취소</span>
          <h2 className={styles.sectionTitle}>비가 오거나 눈이 많이 오면 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            <strong>투어는 대개 예정대로 진행됩니다.</strong> 예티 당일 여행 상품 페이지에는 비가 와도 취소되지 않으며, 교통 상황과
            날씨에 따라 픽업과 하차 시간이 바뀔 수 있다고 적혀 있습니다. 예티 & 온천 투어는 24시간 전까지 무료 취소입니다. 취소
            가능 기간은 상품마다 다르므로 결제 전에 확인하세요. 눈놀이가 아니라 스키나 스노보드를 탈 계획이라면, 먼저 보험 약관에 그
            활동이 적혀 있는지 확인하세요.{" "}
            <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>
              일본 스키·스노보드 여행자 보험 가이드
            </Link>
            에서 정규 코스 안의 보장, 헬멧, 구조 비용을 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ONSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              예티 & 온천 투어 →
            </KlookLink>
            <KlookLink href={YETI_LESSON_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              초보자 강습 & 눈놀이 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>겨울 여행 계획</span>
          <h2 className={styles.sectionTitle}>눈 체험 당일치기를 겨울 여행에 어떻게 넣을까요?</h2>
          <p className={styles.bodyText}>
            도쿄에 숙소를 두고 하루를 할애하는 일정입니다. 당일치기보다 더 깊은 눈을 찾는다면{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en" style={linkStyle}>
              도호쿠 겨울 여행 일정(영어)
            </Link>
            에서는 센다이, 자오의 수빙(스노 몬스터), 긴잔 온천을 4일 동안 둘러봅니다.{" "}
            <Link href="/ko/guides/attractions/japan-winter-itinerary" style={linkStyle}>
              일본 겨울 여행 일정
            </Link>
            에서는 긴 여행 중에 눈 체험을 하는 날을 넣는 방법을 다루고, 눈이 목적이 아니라면{" "}
            <Link href="/ko/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>
              후지산 당일 투어 가이드
            </Link>
            와{" "}
            <Link href="/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              가와구치코 당일치기 가이드
            </Link>
            에서 호수 주변 관광을 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_LIFT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              갈라유자와 리프트권 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="투어 픽업 연락, 스키장 운영 시간, 도로 통제 소식은 모두 휴대폰으로 받습니다. 일본에 도착하기 전에 모바일 데이터를 준비하세요." />

        <p className={styles.bodyText}>
          후지텐은 놀이공원과 같은 후지큐 노선의 가와구치코역에서 갈 수 있습니다. 후지산 지역 여행에서 놀이기구도 즐기려면{" "}
          <Link href="/ko/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>
            후지큐 하이랜드 티켓 가이드
          </Link>
          를 보세요.
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도쿄에서 출발해 더 긴 일정으로 스키 여행을 간다면, 하쿠바의{" "}
            <Link href="/ko/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>
              핫포오네
            </Link>
            는 어른 1일권이 성수기 ¥9,800, 12월 19일 이전 ¥6,400입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026-27 도쿄 근교 어른 리프트권 요금:{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>
              후지텐 스노 리조트(영어)
            </Link>{" "}
            평일 1일 ¥5,800,{" "}
            <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={linkStyle}>
              가루이자와 프린스 호텔 스키장(영어)
            </Link>{" "}
            현재 ¥8,000, 12월 19일부터 ¥10,000,{" "}
            <Link href="/guides/attractions/naeba-lift-ticket" hrefLang="en" style={linkStyle}>
              나에바 리프트권(영어)
            </Link>{" "}
            ¥9,800입니다. 가루이자와 프린스는 가루이자와역 바로 옆이라{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              도쿄 출발 가루이자와 당일치기(영어)
            </Link>{" "}
            하루에 스키장과 아웃렛을 함께 둘러볼 수 있습니다. 호쿠리쿠 신칸센으로 약 1시간, 편도 ¥5,930입니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="클룩의 도쿄 출발 눈 체험 당일치기"
          intro="눈놀이, 첫 강습, 온천, 후지산 경치. 소요 시간, 집결 장소, 포함 내용은 각 상품 페이지에 있습니다."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "도쿄→갈라유자와 2026-27: 신칸센 시간·요금·개장일" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정" },
            { href: "/ko/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "도쿄 출발 후지산 당일 투어" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "아이와 함께하는 도쿄 여행 일정 (영어)" },
            { href: "/ko", title: "일본 여행 준비 가이드 더 보기 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>후지산에서 눈을 즐기고, 저녁은 도쿄에서</h2>
            <p className={styles.ctaBannerDesc}>후지산 경치와 함께하는 후지텐 눈놀이, 또는 썰매 패키지가 있는 예티 당일 여행.</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                후지텐 눈놀이 →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                예티 당일 여행 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
