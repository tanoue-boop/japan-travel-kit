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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  jrKyushuRailPass,
  yufuinBeppuNoMoriTour,
  yufuinHotelsUrl,
  yufuinNoMoriSameDayPrep,
  yufuinNoMoriSeatUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../../lib/agoda-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Korean edition of /guides/transport/yufuin-no-mori-train, as of 2026-12-19 (task jtk-20261219-TR03).
// Same sections, tables, FAQ (5) and CTAs as the English page (reworked 18 Dec 2026, R01), in the
// same order. Every time, fare and date is the English page's (JR Kyushu, checked 18 Dec 2026);
// nothing added and no first-hand claims.
// Title term: 유후인노모리 예약 (Naver / Google Korea); 유후인노모리 시간표 and 유후인노모리 JR패스 in
// the body and FAQ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 19 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/yufuin-no-mori-train";
const SLUG = "ko-yufuin-no-mori-train";
const TITLE = "유후인노모리 예약 2026: 시간표·JR패스·요금";
const DESC =
  "유후인노모리 예약과 2026 시간표: 하카타–유후인 약 2시간 10~20분, 편도 ¥6,130, 전석 지정석. JR패스는 추가 요금 없음.";

const CHECKED_ISO = "2026-12-18";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";
const JRK_EN_URL = "https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html";
const JRK_BOOK_URL = "https://train.yoyaku.jrkyushu.co.jp/inbound/";
const JRK_BOOK_FAQ = "https://www.jrkyushu.co.jp/english/faq/tr.html";
const JRK_PASS_URL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const BUS_URL = "https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin.html";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HOTELS_URL = klookFor(yufuinHotelsUrl, LOCALE);
const SEAT_URL = klookFor(yufuinNoMoriSeatUrl, LOCALE);
const TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const TRIPCOM_YUFUIN = tripcomHotelListUrl("yufu", SLUG);
const TRIPCOM_BEPPU = tripcomHotelListUrl("beppu", SLUG);
const AGODA_YUFUIN = agodaCityUrl("yufu", LOCALE, SLUG);

const FARE = "¥6,130";
const NET_FARE = "¥5,600";
const RETURN = "¥12,260";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;
const pRel = "sponsored nofollow noopener";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Train = { no: string; from: string; dep: string; hita: string; yufuin: string; end: string };

/** JR 큐슈 2026년 3월 14일 시간표(2026년 12월 18일 일본어 열차 페이지에서 확인). */
const down: Train[] = [
  { no: "유후인노모리 1호", from: "하카타", dep: "9:17", hita: "10:37", yufuin: "11:31 도착", end: "유후인 종착" },
  { no: "유후인노모리 3호", from: "하카타", dep: "10:11", hita: "11:33", yufuin: "12:32 출발", end: "오이타 13:20 경유, 벳푸 13:31 도착" },
  { no: "유후인노모리 5호", from: "하카타", dep: "14:38", hita: "15:56", yufuin: "16:50 도착", end: "유후인 종착" },
];
const up: Train[] = [
  { no: "유후인노모리 2호", from: "유후인", dep: "12:01", hita: "13:01", yufuin: "하카타 14:19 도착", end: "유후인 출발" },
  { no: "유후인노모리 4호", from: "벳푸", dep: "14:36", hita: "16:53", yufuin: "하카타 18:10 도착", end: "오이타 14:58, 유후인 15:56 출발" },
  { no: "유후인노모리 6호", from: "유후인", dep: "17:17", hita: "18:12", yufuin: "하카타 19:27 도착", end: "유후인 출발" },
];

type Step = { step: string; what: string; where: string };

const steps: Step[] = [
  {
    step: "1. 패스로 탈 수 있는지 확인",
    what: "JAPAN RAIL PASS(전국 JR 패스): 가능(모든 JR 특급). JR 큐슈 레일패스: 전큐슈와 북큐슈는 가능, 남큐슈는 불가.",
    where: "japanrailpass.net, JR 큐슈 레일패스 페이지",
  },
  {
    step: "2. 무료 지정석 예약 횟수 확인",
    what: "전큐슈: 무제한. 북큐슈: 모두 합쳐 최대 6회이며, 유후인노모리 지정석을 편도로 예약할 때마다 1회가 차감됩니다(왕복이면 2회).",
    where: "JR 큐슈 레일패스 페이지",
  },
  {
    step: "3. 열차 선택",
    what: "하카타 출발 1·3·5호(9:17, 10:11, 14:38), 돌아오는 2·4·6호(유후인 12:01, 15:56, 17:17). 모든 좌석이 지정석입니다.",
    where: "위의 시간표",
  },
  {
    step: "4. 승차 전에 좌석 예약",
    what: "큐슈 지역의 JR 큐슈 매표소(미도리노 마도구치)나 지정석 자동발매기에서 무료로 예약합니다. 열차에 탑승한 후에는 지정석을 예약할 수 없습니다.",
    where: "하카타역 또는 JR 큐슈 각 역",
  },
  {
    step: "일본 도착 전 온라인 사전 예약",
    what: "JR KYUSHU RAIL PASS Online Booking에서 이 열차와 같은 D&S(디자인 & 스토리) 열차의 좌석을 구간당 ¥1,500(어린이는 절반)에 예약할 수 있으며, 무료 지정석 예약 6회 한도에는 포함되지 않습니다.",
    where: "JR KYUSHU RAIL PASS Online Booking",
  },
  {
    step: "5. 승차",
    what: "패스로 개찰구를 통과하고 지정석 승차권은 패스와 함께 소지하세요. JR 큐슈는 지정석 승차권만으로는 자동 개찰구를 통과할 수 없다고 안내합니다.",
    where: "하카타, 유후인 또는 벳푸",
  },
];

type Fare = { item: string; price: string; note: string };

const fares: Fare[] = [
  { item: "하카타 → 유후인, 일반 승차권", price: FARE, note: `승차권 + 지정석 특급권, 성인 편도. 왕복 ${RETURN}` },
  { item: "하카타 → 유후인, 큐슈 넷 티켓(온라인 전용)", price: NET_FARE, note: "JR 큐슈의 웹 전용 할인 승차권, 지정석" },
  { item: "하카타 → 히타, 일반 승차권", price: "¥4,160", note: "큐슈 넷 티켓은 ¥3,030" },
  { item: "성수기와 비수기", price: "날짜에 따라 다름", note: "JR 큐슈: 지정석 특급 요금은 승차일에 따라 다르며, 위의 ¥6,130은 JR 큐슈가 안내하는 합산 요금입니다" },
  { item: "패스 소지자의 온라인 사전 좌석 예약", price: "¥1,500", note: "JR KYUSHU RAIL PASS Online Booking에서 구간당. 큐슈 지역 역에서는 무료" },
  { item: "참고: 고속버스 후쿠오카(텐진) → 유후인", price: "¥3,250", note: "약 2시간 25분, 웹 할인 요금 ¥2,880" },
];

const faqItems: FaqItem[] = [
  {
    q: "유후인노모리는 JR 패스로 탈 수 있나요?",
    a: "네. JAPAN RAIL PASS(전국 JR 패스)는 모든 JR 특급 열차의 지정석에 사용할 수 있고, JR 큐슈 레일패스 중에서는 전큐슈 패스(무료 지정석 예약 무제한)와 북큐슈 패스(최대 6회)로 이용할 수 있습니다. 남큐슈 패스로는 유후인노모리를 이용할 수 없습니다. 모든 좌석이 지정석이므로 승차 전에 좌석을 예약하세요.",
  },
  {
    q: "JR 패스로 유후인노모리를 예약하려면 어떻게 하나요?",
    a: "승차 전에 큐슈 지역의 JR 큐슈 매표소(미도리노 마도구치)나 지정석 자동발매기에서 무료로 좌석을 예약합니다. JR 큐슈 레일패스 소지자는 JR KYUSHU RAIL PASS Online Booking에서 구간당 ¥1,500에 미리 예약할 수도 있습니다. 열차에 탑승한 후에는 지정석을 예약할 수 없습니다.",
  },
  {
    q: "패스 없이 유후인노모리를 타면 요금은 얼마인가요?",
    a: `하카타에서 유후인까지 성인 편도 ${FARE}(승차권 + 지정석 특급권. 특급 요금은 승차일에 따라 다름), 왕복 ${RETURN}이며, JR 큐슈의 온라인 승차권 큐슈 넷 티켓으로는 ${NET_FARE}입니다. 하카타–히타는 ¥4,160입니다. ${CHECKED} JR 큐슈 열차 페이지에서 확인했습니다.`,
  },
  {
    q: "유후인노모리 시간표: 하카타에서 몇 시에 출발하나요?",
    a: "9:17(1호), 10:11(3호, 벳푸 13:31 도착), 14:38(5호)에 출발합니다. 유후인에서 돌아오는 열차는 12:01, 15:56(4호, 벳푸 14:36 출발), 17:17에 출발해 하카타에 14:19, 18:10, 19:27에 도착합니다. JR 큐슈 2026년 3월 14일 시간표 기준입니다.",
  },
  {
    q: "유후인노모리는 매일 운행하나요?",
    a: "JR 큐슈 운행 일정표(2026년 10월 22일 기준)에 따르면 2026년 12월 5일부터 2027년 2월 28일까지 매일 3왕복 운행합니다. 다만 2027년 1월 13~15일과 18~21일에는 3호와 4호는 같은 시각에 특급 유후가 대신 운행합니다. 2027년 3월 이후 운행일은 1월 중순쯤 발표될 예정입니다.",
  },
];

const PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR 큐슈 레일패스(북큐슈, 남큐슈, 전큐슈)",
    ctaLabel: "JR 큐슈 패스 보기 →",
    why: "하카타–유후인 왕복은 개별 승차권으로 ¥12,260이고, 북큐슈 패스는 유후인노모리 지정석을 포함해 3일권 ¥15,000이므로 같은 기간에 벳푸나 나가사키도 간다면 패스가 더 저렴합니다.",
  },
  {
    label: "유후인 호텔",
    ctaLabel: "유후인 호텔 보기 →",
    why: "하카타로 돌아가는 유후인노모리 막차는 유후인에서 17:17에 출발합니다. 유후인에서 하룻밤 묵으면 편도 2시간을 이동해도 마을에서 하루를 온전히 보낼 수 있습니다.",
  },
  {
    label: "큐슈 당일 투어: 유후인노모리 열차, 유후인, 뇨이린지, 다자이후, 벳푸 지옥온천 순례",
    ctaLabel: "유후인·벳푸 투어 보기 →",
    why: "원하는 날짜에 열차가 매진되었다면 후쿠오카 출발 버스 당일 투어 하나로 유후인과 벳푸 지옥온천 순례를 함께 다녀올 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "온라인 좌석 예매는 1개월 전 10:00(일본 시간)에 시작되고 발권 번호는 이메일로 오므로, 일본에 도착한 직후부터 모바일 데이터가 필요합니다.",
  },
];
const prepItems: KlookTripPrepItem[] = yufuinNoMoriSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, PREP_KO[i] ?? {}),
);

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, caption, children }: { head: string[]; caption?: string; children: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption && (
            <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>{caption}</caption>
          )}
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

function TrainTable({ caption, trains, toLabel }: { caption: string; trains: Train[]; toLabel: string }) {
  return (
    <Table caption={caption} head={["열차", "출발", "히타", toLabel, "운행 구간"]}>
      {trains.map((t) => (
        <tr key={t.no}>
          <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{t.no}</td>
          <td style={cell}>{t.from} {t.dep}</td>
          <td style={cell}>{t.hita}</td>
          <td className={styles.tdPrice} style={cell}>{t.yufuin}</td>
          <td style={cell}>{t.end}</td>
        </tr>
      ))}
    </Table>
  );
}

export default function KoYufuinNoMoriTrainPage({ updated }: { updated: PageUpdated }) {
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
            하카타와 유후인을 잇는 JR 큐슈의 관광 특급 유후인노모리 2026년 정보: 모든 열차의 시각, JR 패스나 JR 큐슈 레일패스로 지정석을 예약하는 방법, 패스가 없을 때의 요금을 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "JR 큐슈 공식 시각과 요금", "2027년 2월까지 운행 일정"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>하카타 → 유후인</p>
                <p className={styles.verdictStatValue}>약 2시간 10~20분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>JR 패스 또는 북큐슈·전큐슈 패스</p>
                <p className={styles.verdictStatValue}>추가 요금 없이 지정석</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>패스 없이, 성인 편도</p>
                <p className={styles.verdictStatValue}>{FARE}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>유후인노모리</strong>는 모든 좌석이 지정석이며, 하카타에서 유후인까지 약 2시간 10~20분 걸리고 하루 3왕복 운행합니다. <strong>JAPAN RAIL PASS</strong>(전국 JR 패스)와 <strong>전큐슈·북큐슈 레일패스</strong>로 탈 수 있고, 승차 전에 JR 큐슈 매표소나 자동발매기에서 무료로 좌석을 예약합니다(북큐슈 패스는 무료 지정석 예약 6회, 전큐슈 패스는 무제한). 패스 없이 타면 승차권과 지정석 특급권을 합쳐 성인 <strong>편도 {FARE}</strong>입니다(JR 큐슈의 온라인 승차권 큐슈 넷 티켓(九州ネットきっぷ)은 {NET_FARE}). JR 큐슈의 공식 요금 및 운행 정보이며 {CHECKED}에 확인했습니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                JR 큐슈 레일패스 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                유후인 호텔 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="좌석 예약과 함께 준비할 것"
          heading="좌석을 예약하는 날 함께 예약할 것"
          intro="유후인노모리 지정석은 JR 큐슈에서 예약합니다. 좌석이 포함되는 패스, 유후인 숙소, 열차가 매진되었을 때의 대안, 승차권 발급에 필요한 모바일 데이터도 좌석을 예약할 때 함께 준비하세요."
          items={prepItems}
        />

        <section className={styles.comparisonSection} id="timetable">
          <span className={styles.sectionLabel}>시간표</span>
          <h2 className={styles.sectionTitle}>2026년 유후인노모리 시간표는?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>하루 3왕복: 하카타 출발 9:17, 10:11, 14:38, 유후인 출발 12:01, 15:56, 17:17입니다.</strong> 3호는 유후인과 오이타를 거쳐 벳푸(13:31 도착)까지 운행하고, 4호는 벳푸에서 출발합니다(14:36). 나머지 4편은 하카타–유후인 구간만 운행합니다. JR 큐슈의 2026년 3월 14일 시간표이며, {CHECKED}에 확인했을 때도 변경 사항은 없었습니다.
          </p>
          <TrainTable caption="하카타 → 유후인·벳푸" trains={down} toLabel="유후인" />
          <TrainTable caption="유후인·벳푸 → 하카타" trains={up} toLabel="도착" />
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED}. 출처: {ext(JRK_TRAIN_URL, "JR 큐슈 유후인노모리 시간표(일본어)")} ({JRK_TRAIN_URL}). 모든 열차가 도스, 구루메, 아마가세, 분고모리에도 정차합니다. 3호는 JR 큐슈가 유후인 도착 시각이 아니라 출발 시각(12:32)을 안내하고 있습니다. JR 큐슈 영어 페이지에는 아직 2026년 3월 13일까지의 시간표가 게시되어 있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>운행일:</strong> JR 큐슈 운행 일정표(2026년 10월 22일 기준)에 따르면 2026년 12월 5일부터 2027년 2월 28일까지 6편 모두 매일 운행합니다. 다만 2027년 1월 13~15일과 18~21일에는 3호와 4호는 같은 시각·정차역으로 <em>특급 유후</em>가 대신 운행하며(객실 승무원 서비스 및 차내 판매 없음), 1·2·5·6호는 1세대 차량으로 운행합니다. 2027년 3월 이후 운행일은 2027년 1월 중순쯤 발표될 예정입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SEAT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 유후인노모리 예약 상품 보기 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection} id="jr-pass">
          <span className={styles.sectionLabel}>JR 패스로 예약</span>
          <h2 className={styles.sectionTitle}>유후인노모리 JR 패스 예약은 어떻게 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>승차 전에 JR 큐슈 매표소나 지정석 자동발매기에서 무료로 좌석을 예약하세요.</strong> JAPAN RAIL PASS와 전큐슈·북큐슈 레일패스로 유후인노모리 지정석을 이용할 수 있으며, 남큐슈 패스로는 이 노선을 이용할 수 없습니다.
          </p>
          <Table head={["단계", "할 일", "장소"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>요약</td>
              <td style={cell}>
                <strong>JR 패스나 북큐슈·전큐슈 패스 → 큐슈에서 무료 예약, 남큐슈 패스 → 승차권 구매</strong>
              </td>
              <td style={cell}>예매 시작일에 맞춰 지정석을 예약하세요. JR 큐슈는 이 열차의 좌석이 연일 매진된다고 안내합니다</td>
            </tr>
            {steps.map((s) => (
              <tr key={s.step}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{s.step}</td>
                <td style={cell}>{s.what}</td>
                <td style={cell}>{s.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED}. 출처: {ext(JRK_PASS_URL, "JR 큐슈 레일패스")} ({JRK_PASS_URL}), {ext(JRP_ROUTE_URL, "JAPAN RAIL PASS 이용 범위")}, {ext(JRK_TRAIN_URL, "JR 큐슈 유후인노모리")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 큐슈 레일패스(북큐슈 또는 전큐슈) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>패스가 없다면</strong> JR-KYUSHU Train Reservation(영어)에서 승차일 1개월 전 10:00(일본 시간)부터 출발 6분 전까지, 5:30~23:30(일본 시간)에 예약하고 JR 큐슈나 JR 서일본의 매표소 또는 지정석 자동발매기에서 승차권을 발급받으세요. 이 승차권은 JR 큐슈 레일패스와 함께 사용할 수 없습니다. 일정에 따라 어떤 패스가 더 경제적인지는{" "}
            <Link href="/ko/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR 큐슈 레일패스</Link> 가이드에서 비교했습니다. 하카타–유후인 왕복만으로 {RETURN}이고, 북큐슈 패스 3일권은 ¥15,000입니다.
          </p>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED}. {ext(JRK_BOOK_FAQ, "JR-KYUSHU Train Reservation FAQ")}, {ext(JRK_EN_URL, "JR 큐슈 유후인노모리(영어)")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={JRK_BOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
              JR-KYUSHU Train Reservation(공식) →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection} id="price">
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>패스 없이 유후인노모리를 타면 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>하카타에서 유후인까지 성인 편도 {FARE}, 왕복 {RETURN}입니다.</strong> JR 큐슈는 승차권과 지정석 특급권을 합산한 요금을 안내하며, 특급 요금은 승차일에 따라 다르다고 안내합니다. 온라인 승차권 큐슈 넷 티켓은 {NET_FARE}입니다.
          </p>
          <Table head={["승차권", "요금(성인 편도)", "비고"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>요금 요약</td>
              <td className={styles.tdPrice} style={cell}><strong>{FARE}</strong></td>
              <td style={cell}><strong>온라인 {NET_FARE}, JR 패스나 북큐슈·전큐슈 패스가 있으면 추가 요금 없음</strong></td>
            </tr>
            {fares.map((f) => (
              <tr key={f.item}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{f.item}</td>
                <td className={styles.tdPrice} style={cell}>{f.price}</td>
                <td style={cell}>{f.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED}. 출처: {ext(JRK_TRAIN_URL, "JR 큐슈 유후인노모리 요금")} ({JRK_TRAIN_URL}), {ext(JRK_PASS_URL, "JR 큐슈 레일패스 지정석 예약")}, {ext(BUS_URL, "니시테쓰 후쿠오카–유후인 고속버스")}.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>열차와 버스</span>
          <h2 className={styles.sectionTitle}>후쿠오카에서 유후인까지 버스가 유후인노모리보다 저렴한가요?</h2>
          <p className={styles.bodyText}>
            <strong>네. {FARE} 대신 ¥3,250이고, 시간은 5~15분 더 걸립니다.</strong> 텐진에서 유후인역까지 가는 고속버스는 약 2시간 25분 걸리며(웹 할인 요금 ¥2,880) 모든 좌석이 지정석입니다. 유후인노모리는 하루 3편 운행하며 뷔페 칸(차내 판매 코너)과 넓은 차창이 있습니다. JR 패스나 JR 큐슈 레일패스가 있다면 열차는 추가 요금이 없으므로 열차를 타세요. 유후인과 벳푸 지옥온천 순례를 하루에 둘러보고 싶다면 버스 투어로 두 곳을 모두 다녀올 수 있습니다. 투어 비교는{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>
              후쿠오카 출발 유후인·벳푸 투어(영어)
            </Link>
            , 지옥온천 입장권은{" "}
            <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>벳푸 지옥온천 순례 입장권(영어)</Link>
            에 정리했습니다.
          </p>
          <p className={styles.bodyText} style={muted}>
            최종 확인: {CHECKED}. {ext(BUS_URL, "니시테쓰 후쿠오카–유후인 고속버스")}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              후쿠오카 출발 유후인·벳푸 당일 투어 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>숙박:</strong> 유후인에서 돌아가는 막차가 17:17에 출발하므로, 하룻밤 묵으면 하루를 온전히 보낼 수 있습니다.{" "}
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>클룩 유후인 호텔</KlookLink>,{" "}
            <a href={TRIPCOM_YUFUIN} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>Trip.com 유후인</a>,{" "}
            <a href={AGODA_YUFUIN} target="_blank" rel={pRel} data-partner="agoda" style={linkStyle}>아고다 유후인</a> 또는{" "}
            <a href={TRIPCOM_BEPPU} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>Trip.com 벳푸</a>(4호는 벳푸에서 14:36 출발)에서 찾아보세요.
          </p>
        </section>

        <HotelStayBlock city="beppu-yufuin" />

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <Related
          items={[
            { href: "/ko/guides/transport/jr-kyushu-rail-pass", title: "JR 큐슈 레일패스 2026: 전큐슈·북큐슈·남큐슈 가격" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "후쿠오카 출발 유후인·벳푸 투어 2026: 투어, 열차, 온천 시간(영어)" },
            { href: "/guides/attractions/beppu-hells-tickets", title: "벳푸 지옥온천 순례 입장권 2026: 요금, 운영 시간, 7곳 통합 입장권(영어)" },
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "큐슈 5일 일정 2026: 후쿠오카, 벳푸, 구마모토, 다카치호(영어)" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "후쿠오카 2일 일정 2026: 다자이후, 야나가와, 유후인(영어)" },
            { href: "/ko/guides/transport/sunq-pass", title: "산큐패스(SUNQ Pass) 2026 가격: 전큐슈·북큐슈·남큐슈 비교" },
            { href: "/guides/attractions/harmonyland-tickets", title: "하모니랜드 입장권 2026: 요금, 운영 시간, 휴원일(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>예매 시작일에 맞춰 지정석을 예약하세요</h2>
            <p className={styles.ctaBannerDesc}>
              JR 큐슈는 유후인노모리의 좌석이 연일 매진된다고 안내합니다. 패스와 유후인 숙소를 먼저 정해 두세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR 큐슈 레일패스 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                유후인 호텔 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
