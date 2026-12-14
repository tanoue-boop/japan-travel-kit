// Korean edition of /guides/attractions/teamlab-tokyo-tickets. Mirrors the English comparison
// page. Since 28 Nov 2026 (task jtk-20261128-R01) the same order as English: a three-sentence
// answer with both price floors, the visit length and the booking rule; one comparison table
// with the verdict in row one (where, station, price, time, what to wear, when booking opens,
// tickets on the day); the two Klook buttons and a same-day block (Tokyo day tour, Subway
// Ticket, Klook eSIM) under it; then question H2s — how much, on the day, both in one day —
// and the same five FAQ questions. Official figures were re-read on 28 Nov 2026.
import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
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
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import { fujiDayTour, klookEsim, tokyoSightseeingBusTour, tokyoSubwayTicket, type KlookTour } from "../../../../lib/klook-links";
import { koTeamlabBorderless, koTeamlabPlanets } from "../../../../lib/klook-links-ko";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookAddOnLine from "../../../../components/KlookAddOnLine";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { teamlabSameDayCards } from "../../../../lib/teamlab-same-day-cards";

// Same-day cards under the comparison table (task-jtk-20261115-P01, moved 20 Nov 2026).
const SAME_DAY = teamlabSameDayCards("tokyo", "ko");

// 6 Dec 2026 (task jtk-20261206-R01): same pass as English — title and H1 "Planets vs Borderless,
// which to book", the Planets adult range from the official store calendar (¥3,600–¥5,800,
// 6 Dec 2026–31 Jan 2027), a "full ticket guide" row linking each single-museum page, the four
// question H2s (which is better / how much / both in one day / do they sell out) and no
// Planets-only detail (disability tier) repeated here.
const ROUTE = "/ko/guides/attractions/teamlab-tokyo-tickets";
const TITLE = "팀랩 플래닛 보더리스 비교: 도쿄 팀랩 티켓 어디를 예약할까";
const DESC =
  "도쿄 팀랩 티켓은 두 곳 따로: 성인 플래닛 ¥3,600~¥5,800, 보더리스 ¥3,400~. 물속을 걷는다면 플래닛, 종일 보려면 보더리스.";

const P = PRICES.teamlabPlanets;
const B = PRICES.teamlabBorderless;
const CHECKED_ISO = "2026-12-06";
const CHECKED = dateLabel(CHECKED_ISO, "ko");
const P_RANGE = "¥3,600~¥5,800";
const B_ADULT = priceLabel(B.adult, "ko");
const P_CHILD = priceLabel(P.child, "ko");
const B_CHILD = priceLabel(B.child, "ko");
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const PLANETS_PAGE = "/ko/guides/attractions/teamlab-planets-tickets";
const BORDERLESS_PAGE = "/ko/guides/attractions/teamlab-borderless-tickets";

// 1행이 결론입니다.
const compareRows = [
  { factor: "이런 분께 예약", planets: "맨발로 물속을 걷고 싶은 분(아이와 함께라면 이쪽)", borderless: "정해진 경로·관람 시간 제한 없이 신발을 신은 채 하루 종일 돌아보고 싶은 분" },
  { factor: "위치", planets: "도요스(고토구)", borderless: "아자부다이힐스(미나토구)" },
  { factor: "가까운 역", planets: "신토요스역(유리카모메) 1A 출구 도보 3분", borderless: "가미야초역(히비야선) 5번 출구 도보 2분" },
  { factor: "성인(18세 이상)", planets: `${P_RANGE}, 날짜·시간대별(2026년 12월~2027년 1월)`, borderless: `${B_ADULT}, 붐비는 날짜·시간대는 더 비쌈` },
  { factor: "13~17세 / 4~12세", planets: `¥2,800 / ${P_CHILD}, 3세 이하 무료`, borderless: `¥2,800 / ${B_CHILD}, 3세 이하 무료` },
  { factor: "관람 시간", planets: "공식 안내 없음. 1.5~2시간 잡으세요", borderless: "약 1.5~2시간(공식 FAQ), 관람 시간 제한 없음" },
  { factor: "복장", planets: "맨발, 성인 무릎 높이까지 물, 반바지 무료 대여", borderless: "신발을 신고 관람, 물 없음" },
  { factor: "사전 예약", planets: "필요: 시간 지정권, 온라인으로만 판매", borderless: "시간 지정은 필요: 방문 2개월 전 1일 무렵 판매 시작" },
  { factor: "당일 구매", planets: "현장 판매 없음", borderless: "매진되지 않았다면 온라인, 현장 구매는 ¥200 추가" },
  { factor: "운영 시간", planets: "08:00–22:00(12/31~1/2는 08:00–20:30)", borderless: "08:30–21:00, 날짜에 따라 다름" },
  { factor: "운영 기간", planets: "2027년 말까지", borderless: "상설" },
];

const costRows = [
  { who: "성인(18세 이상)", planets: P_RANGE, borderless: B_ADULT, both: "¥7,000~" },
  { who: "13~17세", planets: "¥2,800", borderless: "¥2,800", both: "¥5,600" },
  { who: "4~12세", planets: P_CHILD, borderless: B_CHILD, both: "¥3,000" },
  { who: "3세 이하", planets: "무료", borderless: "무료", both: "무료" },
  { who: "현장 구매", planets: "판매 없음", borderless: "성인 ¥200 추가", both: "—" },
];

const faqItems: FaqItem[] = [
  {
    q: "팀랩 플래닛 vs 보더리스, 어디가 더 좋나요?",
    a: "어느 한쪽이 더 낫다고 할 수는 없습니다. 플래닛은 성인 무릎 높이까지 오는 물속을 맨발로 걷는 곳이라 아이와 함께 가기에 맞고, 보더리스는 지도도 정해진 경로도 관람 시간 제한도 없이 신발을 신은 채 하루 종일 돌아보는 곳입니다.",
  },
  {
    q: "도쿄 팀랩 티켓은 얼마인가요?",
    a: `성인 티켓은 팀랩 플래닛이 날짜·시간대에 따라 ${P_RANGE}(공식 티켓 스토어, 2026년 12월~2027년 1월), 팀랩 보더리스가 ${B_ADULT}이며 보더리스도 붐비는 날짜에는 더 비쌉니다(${CHECKED} 확인). 13~17세는 ¥2,800, 4~12세는 두 곳 모두 ${P_CHILD}, 3세 이하는 무료입니다. 두 곳 모두 가면 성인 1인 ¥7,000부터입니다.`,
  },
  {
    q: "팀랩 두 곳을 하루에 갈 수 있나요?",
    a: "티켓이 각각 날짜와 시간을 지정하므로 갈 수는 있습니다. 다만 두 곳은 도요스와 아자부다이힐스로 떨어져 있고, 보더리스 관람에 약 1.5~2시간이 걸린다고 teamLab이 안내합니다. 두 입장 시간 사이에 관람 시간과 이동 시간을 충분히 비워 두거나, 반나절씩 나누세요.",
  },
  {
    q: "팀랩 티켓은 매진되나요?",
    a: "매진될 수 있습니다. 2026년 12월 6일 공식 플래닛 스토어는 12월 7일부터 1월 4일까지 모든 날짜를 잔여 티켓이 적다고 표시했고, teamLab은 방문 2개월 전 1일 무렵 판매를 시작하는 보더리스 티켓도 매진될 수 있다고 안내합니다. 플래닛은 현장 판매가 없어 매진된 시간대는 현장에서 살 수 없습니다.",
  },
  {
    q: "팀랩 티켓은 당일에 살 수 있나요?",
    a: "보더리스만 가능합니다. 팀랩 보더리스는 매진되지 않았다면 당일에도 공식 티켓 사이트에서 살 수 있고, 현장 구매는 성인 ¥200이 더 비쌉니다. 팀랩 플래닛은 현장에서 티켓을 팔지 않으므로 가기 전에 온라인으로 구매해야 합니다.",
  },
];

// 영어판과 같은 상품을 클룩 한국어 경로로 연결합니다. 비교표 바로 아래: 도쿄 1일 투어 · 서브웨이 티켓 · 클룩 eSIM.
const sameDayBookings: KlookTour[] = [
  withKlookLocale(tokyoSightseeingBusTour, "ko", {
    title: "도쿄 관광버스 1일 투어",
    desc: "고쿄 정원, 아사쿠사, 도쿄 스카이트리를 둘러보는 가이드 투어, 다국어 오디오 안내가 포함됩니다",
  }),
  withKlookLocale(tokyoSubwayTicket, "ko", {
    title: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    desc: "도쿄메트로와 도에이 지하철 전 노선 무제한 승차. 현장에서 줄 서서 구매할 필요 없이 도착 후 수령",
  }),
  { title: "클룩 일본 eSIM", desc: "두 미술관 모두 입구에서 휴대폰 티켓을 보여 주므로 방문 전에 데이터를 준비하세요", url: klookFor(klookEsim.url, "ko") },
];
const fujiTour = withKlookLocale(fujiDayTour, "ko", {
  title: "도쿄 출발 후지산 당일 투어",
  desc: "후지산 5합목, 가와구치호, 오시노핫카이를 둘러보는 종일 버스 투어로, 당일 저녁 도쿄로 돌아옵니다",
});

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "팀랩 플래닛 보더리스 비교" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTeamLabTokyoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, "ko");

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG.ko,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>
            팀랩 플래닛 보더리스 비교 2026: <br />도쿄 팀랩 티켓 어디를 예약할까
          </h1>
          <p className={styles.heroSubtitle}>
            도쿄에는 상설 팀랩 미술관이 두 곳 있으며, 티켓은 각각 따로 구매해야 합니다. 두 곳이 어떻게 다른지, 어디를 예약하면 좋은지
            정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 가격", "나란히 비교"].map((t) => (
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
            <p className={styles.verdictText}>
              도쿄의 상설 <strong>팀랩</strong> 두 곳은 성인 기준 도요스의 <strong>팀랩 플래닛 {P_RANGE}</strong>(날짜·시간대별,
              2026년 12월~2027년 1월), 아자부다이힐스의 <strong>팀랩 보더리스 {B_ADULT}</strong>이며, 관람은 각각 약
              1.5~2시간입니다({CHECKED} 공식 가격 확인). 물속을 맨발로 걷고 싶다면 <strong>플래닛</strong>, 관람 시간 제한 없이
              신발을 신은 채 하루 종일 돌아보려면 <strong>보더리스</strong>를 예약하세요.
            </p>
            <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0 }}>
              두 곳 모두 시간 지정 티켓을 온라인으로 팔고, 현장 구매는 보더리스만 가능합니다(¥200 추가). 한 곳의 날짜별 가격과
              예약 방법은{" "}
              <Link href={PLANETS_PAGE} style={LINK}>팀랩 플래닛 티켓</Link>,{" "}
              <Link href={BORDERLESS_PAGE} style={LINK}>팀랩 보더리스 티켓</Link> 가이드에 정리했습니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={koTeamlabPlanets.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                플래닛 티켓 보기 →
              </KlookLink>
              <KlookLink href={koTeamlabBorderless.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                보더리스 티켓 보기 →
              </KlookLink>
            </div>
            {/* A32 (27 Nov 2026): one line of 5% / 20% under the 2% ticket buttons. */}
            <KlookAddOnLine
              lead="같은 날 함께:"
              items={[
                { label: "도쿄 서브웨이 티켓(24·48·72시간)", url: klookFor(tokyoSubwayTicket.url, "ko") },
                { label: "클룩 일본 eSIM", url: klookFor(klookEsim.url, "ko") },
              ]}
            />
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="tokyo" locale="ko" />
          </div>
        </div>

        {/* P01 (4 Dec 2026): Simbye-first eSIM row directly under the ticket CTA, before the first H2. */}
        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>나란히 비교</span>
          <h2 className={styles.sectionTitle}>팀랩 플래닛 vs 보더리스, 어디가 더 좋을까?</h2>
          <p className={styles.bodyText}>
            물속을 걷는 체험은 플래닛(아이와 함께라면 이쪽), 아자부다이힐스 안에서 신발을 신고 하루 종일 돌아보는 관람은
            보더리스가 낫습니다. 나머지는 아래 표에 정리했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "팀랩 플래닛", "팀랩 보더리스"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.factor}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.factor}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>티켓 가이드</td>
                    <td style={{ fontSize: "0.88rem" }}><Link href={PLANETS_PAGE} style={LINK}>팀랩 플래닛 티켓</Link></td>
                    <td style={{ fontSize: "0.88rem" }}><Link href={BORDERLESS_PAGE} style={LINK}>팀랩 보더리스 티켓</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            최종 확인: {CHECKED_ISO}. 출처:{" "}
            <a href="https://www.teamlab.art/e/planets/" target="_blank" rel="noopener noreferrer">teamlab.art/e/planets</a>,{" "}
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>,
            보더리스 FAQ{" "}
            <a href="https://www.teamlab.art/faq/Tokyo/" target="_blank" rel="noopener noreferrer">teamlab.art/faq/Tokyo</a>.
            두 곳 모두 성인 요금이 날짜와 시간대에 따라 달라집니다. 플래닛의 범위는 2026년 12월 6일~2027년 1월 31일 공식 스토어
            달력의 모든 성인 시간대이고, 보더리스는 최저 요금만 공개하므로 본인 날짜의 금액을 확인하세요. 플래닛 관람
            시간은 계획용 기준이며 teamLab의 공식 안내는 없습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={koTeamlabPlanets.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              내 날짜의 플래닛 티켓 보기 →
            </KlookLink>
            <KlookLink href={koTeamlabBorderless.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              내 날짜의 보더리스 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="팀랩 티켓과 같은 날 예약할 것"
          intro="가이드 동반 도쿄 1일 투어, 지하철 패스, 휴대폰 티켓용 데이터입니다. 서브웨이 티켓으로 보더리스의 가미야초역에 갈 수 있고, 플래닛은 유라쿠초선 도요스역(도보 10분)까지 갈 수 있지만 신토요스역의 유리카모메는 포함되지 않습니다. 클룩 가격은 날짜에 따라 달라지니 상품 페이지에서 본인 날짜의 금액을 확인하세요."
          tours={sameDayBookings}
        />

        <KlookSameDayCards heading={SAME_DAY.heading} cards={SAME_DAY.cards} />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo" areas={["ginza", "odaiba", "roppongi", "tokyoStation"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄 팀랩 티켓은 얼마인가요?</h2>          <p className={styles.bodyText}>
            성인은 플래닛 {P_RANGE}, 보더리스 {B_ADULT}이며, 티켓이 따로라 두 곳 모두 가면 성인 ¥7,000부터, 4~12세 ¥3,000입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["티켓", "팀랩 플래닛", "팀랩 보더리스", "두 곳 모두"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.both}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            최종 확인: {CHECKED_ISO},{" "}
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>.
            &quot;두 곳 모두&quot;는 두 성인 최저가를 더한 금액입니다. 날짜별 가격, 프리미엄 패스, 장애인 요금은{" "}
            <Link href={PLANETS_PAGE} style={LINK}>팀랩 플래닛 티켓</Link>,{" "}
            <Link href={BORDERLESS_PAGE} style={LINK}>팀랩 보더리스 티켓</Link> 페이지에 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>매진</span>
          <h2 className={styles.sectionTitle}>팀랩 티켓은 매진되나요?</h2>
          <p className={styles.bodyText}>
            매진될 수 있습니다. {CHECKED} 공식 플래닛 스토어는 12월 7일부터 1월 4일까지 모든 날짜를 잔여 티켓이 적다고
            표시했고, teamLab은 보더리스 티켓도 매진될 수 있다고 안내합니다. 연말연시는 날짜가 정해지는 대로 예약하세요.
          </p>
          <p className={styles.bodyText}>
            보더리스 티켓은 방문 2개월 전 1일 무렵 판매를 시작하며, 당일에도 남은 시간대가 있으면 온라인으로, 현장에서는 성인
            ¥200을 더 내고 살 수 있습니다. 플래닛은 현장 판매가 없어 매진된 시간대는 현장에서 살 수 없으며, {CHECKED} 기준 스토어
            달력에는 2027년 2월 말까지의 날짜가 올라와 있었습니다.
          </p>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            최종 확인: {CHECKED_ISO},{" "}
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>두 곳 모두</span>
          <h2 className={styles.sectionTitle}>팀랩 두 곳을 하루에 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            시간 지정 티켓 두 장과 충분한 간격이 있으면 가능합니다. 미술관마다 1.5~2시간에 도요스와 아자부다이힐스 사이 이동 시간을
            더해 두거나, 반나절씩 나누세요.
          </p>
          <p className={styles.bodyText}>
            두 곳 모두 가면 성인 ¥7,000부터입니다. 보더리스의 가미야초역은 도쿄메트로 히비야선이고, 플래닛은 유라쿠초선 도요스역에서
            도보 10분, 유리카모메 신토요스역에서 도보 3분입니다. 같은 도쿄 일정에 일몰 시간대의 전망대를 넣는다면{" "}
            <Link href="/ko/guides/attractions/shibuya-sky-tickets" style={LINK}>시부야 스카이 예약</Link>도 입장 2주 전 0시에
            열리는 시간 지정권이라 팀랩과 함께 미리 잡아 두는 편이 좋습니다. 디즈니랜드·디즈니씨도 날짜 지정이고 현장 판매가 없으니{" "}
            <Link href="/ko/guides/attractions/tokyo-disney-tickets" style={LINK}>디즈니씨 티켓</Link> 가격(날짜마다 다름)과 예매 방법도 확인하세요.
          </p>
        </section>

        <BookingEsimCard />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="도쿄에서 당일치기 여행"
          intro="두 미술관 모두 관람에 하루를 다 쓰지는 않습니다. 도쿄 밖으로 하루 나간다면 후지산 투어가 있습니다. 클룩 가격은 날짜에 따라 달라지니, 본인 날짜의 금액은 상품 페이지를 열어 확인하세요."
          tours={[fujiTour]}
        />

        <Related
          items={[
            { href: "/ko/guides/attractions/teamlab-planets-tickets", title: "팀랩 플래닛 예약 2026: 티켓 가격, 운영 시간, 가는 법" },
            { href: "/ko/guides/attractions/teamlab-borderless-tickets", title: "팀랩 보더리스 티켓(2026): 가격, 지정 시간 입장, 구매 경로" },
            { href: "/ko/guides/attractions/shibuya-sky-tickets", title: "시부야 스카이 예약 2026: 티켓 가격·오픈 시간·선셋 팁" },
            { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 350m·450m 전망대 선택" },
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법" },
            { href: "/ko/guides/attractions/teamlab-kyoto-tickets", title: "팀랩 바이오보텍스 교토 입장권 ¥3,800, 운영 시간" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab Fukuoka 티켓 2026: 가격, 운영 시간, 예약(영어)" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통 총정리 2026: 도쿄 지하철 패스·스이카, 하루 교통비" },
          ]}
        />
      </div>
    </>
  );
}
