import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  TK_FARES_CHECKED,
  TokyoKyotoBuyButtons,
  TokyoKyotoPeakDates,
  TokyoKyotoSeatFares,
} from "../../../../components/TokyoKyotoShinkansenFares";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";

// Mirrors /guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking (task jtk-20261217-TR01):
// same sections, tables, FAQ (5) and Japan Bullet Train buttons in the same order. Every fare,
// time, date and source is the English page's. Title term: 도쿄 교토 신칸센 예매 (Naver / Google Korea).
// The Klook route button in the quick answer is the one addition: check:i18n requires a Klook
// link on each edition, and this is the same Tokyo → Kyoto route page the ko tokyo-to-kyoto uses.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const FARES = dateLabel(TK_FARES_CHECKED, LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "도쿄 교토 신칸센 예매 2026: ¥13,970·예약 방법";
const DESC = `도쿄 교토 신칸센 예매: smartEX 노조미 ¥13,970, Japan Bullet Train ${JBT_TOKYO_KYOTO_FROM}부터. 예매 시작 시점과 QR 탑승.`;

const faq: FaqItem[] = [
  {
    q: "도쿄~교토 신칸센 가격은 얼마인가요?",
    a: `JR의 smartEX에서 편도 노조미 지정석 ¥13,970, 자유석 ¥13,320, 그린카 ¥18,840입니다(성인, 평상시). 히카리·고다마는 지정석 ¥13,650, 그린카 ¥18,520이고, 어린이(6~11세) 노조미 지정석은 ¥6,980입니다. 지정석·그린카는 성수기 ¥200, 최성수기 ¥400 더 비싸고 역 매표소에서 구매하면 ¥200 더 비쌉니다. Japan Bullet Train의 해당 노선 승차권은 ${JBT_TOKYO_KYOTO_FROM}부터이며 JR 요금에 1인당 편도 기준 ${JBT_FEE}의 수수료가 더해집니다. ${FARES} 확인.`,
  },
  {
    q: "도쿄에서 교토로 가는 신칸센은 어떻게 예매하나요?",
    a: `지정석 승차권은 승차일 1개월 전 일본 시간 10:00부터 판매됩니다. JR의 smartEX 사이트·앱에서 직접 예매하거나(가입 무료, 3-D Secure 인증이 가능한 카드 필요, 수수료 없음, 개찰구에서 QR 승차권 이용), Japan Bullet Train에 최대 5개월 전부터 신청하면 1개월 전 10:00에 대신 예매하고 QR 코드를 이메일로 보내 줍니다(1인당 편도 기준 ${JBT_FEE}). JR 패스가 있다면 JR 매표소나 자동발매기에서 히카리 좌석을 지정하세요.`,
  },
  {
    q: "도쿄~교토 신칸센을 더 싸게 타는 방법이 있나요?",
    a: `네. smartEX에서 미리 예매하면 할인받을 수 있습니다. EX하야토쿠 21을 이용해 21일 전까지 예매하면 노조미 요금은 ¥12,430, EX하야토쿠 7을 이용해 7일 전까지 예매하면 히카리·고다마 요금은 ¥11,940입니다. 좌석 수가 한정되어 있고 연말연시 등 혼잡기에는 판매하지 않으며, EX하야토쿠 21로 예매한 승차권은 변경할 수 없습니다. 미리 예매하지 않는다면 자유석 ¥13,320이 가장 저렴합니다. ${FARES} 확인.`,
  },
  {
    q: "연말연시에는 도쿄~교토 신칸센을 미리 예매해야 하나요?",
    a: "네. 2026년 12월 25일부터 2027년 1월 5일까지 노조미는 전 좌석 지정석으로 운행되므로 자유석 승차권으로 탑승하면 객실 사이 통로(데크)에 서서 이동해야 합니다. 지정석은 12월 25~28일·31일·1월 4일에 ¥200, 12월 29~30일·1월 2~3일에 ¥400 더 비쌉니다. JR 도카이의 12월 9일 집계에서는 12월 26·29·30일 오전 도쿄발 열차가 붐볐습니다. 1~2월 평일 대부분은 ¥200 저렴한 비수기이고, 2027년 설 연휴 주말(2월 6~7일)은 평상시 요금이 적용됩니다.",
  },
  {
    q: "도쿄~교토 신칸센을 이용할 때 종이 승차권이 필요한가요?",
    a: "아니요. 도카이도 신칸센은 QR 마크가 있는 개찰구에서 QR 코드를 사용할 수 있으므로, smartEX나 Japan Bullet Train으로 예매 후 받은 QR 코드를 도쿄역이나 시나가와역에서 스캔하고 교토역에서 다시 스캔합니다.",
  },
];

const related: RelatedItem[] = [
  { href: "/ko/guides/transport/tokyo-to-kyoto", title: "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법" },
  { href: "/ko/guides/transport/kyoto-to-tokyo-shinkansen", title: "교토 도쿄 신칸센 요금 2026: 13,970엔·2시간 12분" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "신칸센 온라인 예매: JR 사이트와 Japan Bullet Train 비교(영어)" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "신칸센 대형 수하물 보관 공간이 있는 좌석 예매: 좌석과 ¥1,000 규정(영어)" },
  { href: "/ko/guides/transport/tokyo-to-osaka-shinkansen", title: "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분" },
  { href: "/guides/transport/kyoto-transportation", title: "교토 버스·지하철 요금 2026: 버스 ¥230, 지하철 ¥220~¥360(영어)" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoKyotoTicketBookingPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="도쿄 교토 신칸센 예매"
      h1={<>{TITLE}</>}
      subtitle="좌석 유형 및 열차 종류별 요금과 소요 시간, 구매처, 승차권 예매 시작일, 연말연시 혼잡 기간, 개찰구에서 사용할 승차권을 정리했습니다."
      badges={[`${FARES} 요금 확인`, "smartEX 요금", "QR 코드 탑승"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>결론부터</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>JR 운임(smartEX)</p>
              <p className={styles.verdictStatValue}>노조미 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>자유석 / 그린카</p>
              <p className={styles.verdictStatValue}>¥13,320 / ¥18,840</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>노조미 소요 시간</p>
              <p className={styles.verdictStatValue}>약 2시간 12분</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>도쿄~교토 신칸센 가격</strong>은 노조미 지정석 <strong>¥13,970</strong>, 자유석 <strong>¥13,320</strong>,
            그린카 <strong>¥18,840</strong>이며(JR smartEX, 성인, 편도, 평상시) 노조미로 <strong>약 2시간 12분</strong> 걸립니다. 지정석 승차권은 승차일 <strong>1개월 전 일본 시간 10:00</strong>부터 판매됩니다. 카드의 3-D Secure 인증이 가능하다면 JR의 smartEX에서 <strong>도쿄~교토 신칸센</strong>을 직접 예매하는 것이 가장 간단하고 수수료도 없습니다. smartEX 이용이 어렵다면 <strong>Japan Bullet Train</strong>에서 최대 5개월 전부터 영어로 예매를 신청할 수 있으며, {JBT_FEE}의 수수료로 대신 예매한 뒤 개찰구에서 스캔할 QR 코드를 이메일로 보내 줍니다. {FARES} 요금 확인.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 도쿄 → 교토 신칸센 티켓 보기 →
            </KlookLink>
          </div>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-tokyokyoto-top"
        href={jbtUrls.tokyoKyoto}
        label="Japan Bullet Train에서 도쿄 → 교토 예매 →"
        heading="도쿄 → 교토 신칸센 간편 예매"
        more={[{ href: jbtUrls.home, label: "다른 노선" }, { href: jbtUrls.faq, label: "FAQ" }]}
      >
        도쿄역 또는 시나가와역에서 출발하는 노조미, 히카리, 고다마를 예매할 수 있고, 후지산 방향 좌석({JBT_OPTION_FUJI})이나
        대형 수하물 보관 공간이 있는 좌석({JBT_OPTION_BAGGAGE}) 옵션을 추가할 수 있습니다. 좌석 예매에 실패하면 전액
        환불됩니다.
      </InboundCta>

      <TokyoKyotoSeatFares locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>구매처별</span>
        <h2 className={styles.sectionTitle}>도쿄~교토 신칸센 승차권은 구매처에 따라 가격이 어떻게 다른가요?</h2>
        <p className={styles.bodyText}>
          <strong>JR 요금 기준 노조미 지정석은 ¥13,970입니다.</strong> 히카리는 ¥320 저렴하고 약 27분 더 걸립니다. 예매
          대행을 이용해도 JR 요금은 같고, 1인당 편도 기준 {JBT_FEE}의 발권 수수료가 더해집니다. Japan Bullet Train의 해당 노선 승차권은 {JBT_TOKYO_KYOTO_FROM}부터입니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["티켓(성인, 편도)", "smartEX(JR)", "어린이(6~11세)", "Japan Bullet Train"]}
          verdict={["노조미 지정석 ¥13,970", "¥6,980", `${JBT_TOKYO_KYOTO_FROM}부터`]}
          rows={[
            ["노조미 지정석", "¥13,970", "¥6,980", `JR 요금 + ${JBT_FEE}`],
            ["히카리·고다마 지정석", "¥13,650", "¥6,820", `JR 요금 + ${JBT_FEE}`],
            ["후지산 방향 좌석", "E열 좌석을 직접 선택", "—", `옵션 요금 ${JBT_OPTION_FUJI}`],
            ["대형 수하물 보관 공간이 있는 좌석", "추가 요금 없음", "—", `옵션 요금 ${JBT_OPTION_BAGGAGE}`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SMARTEX_PDF, "smartEX 지정석 요금표")}(2025년 4월 1일 기준, 평상시),{" "}
          {ext(jbtSources.tokyoKyoto, "Japan Bullet Train 도쿄–교토 페이지")},{" "}
          {ext(jbtSources.terms, "Japan Bullet Train 약관 제2조")}. 소요 시간, 야간버스, JR 패스 규정은{" "}
          <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>도쿄에서 교토 가는 법: 가격, 소요 시간, 가장 저렴한 방법</Link>
          에 정리했습니다.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>예매 방법·시기</span>
        <h2 className={styles.sectionTitle}>도쿄~교토 신칸센은 언제, 어떻게 예매하나요?</h2>
        <p className={styles.bodyText}>
          <strong>연말연시, 골든위크, 교토의 벚꽃철과 단풍철에는 1개월 전, 그 밖에는 며칠 전에 예매하세요.</strong> 하루 154편이 운행되므로 보통은 좌석이 남아 있지만, 두 사람이 나란히 앉을 수 있는 좌석, 후지산 방향 좌석, 대형 수하물 보관 공간이 있는 좌석이
          먼저 매진됩니다. Japan Bullet Train도 자사 사이트에서 연말연시에는 일찍 예매하라고 안내합니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["단계", "smartEX(JR)", "Japan Bullet Train"]}
          rows={[
            ["신청", "1년 전 5:30부터 사전 신청, 1개월 전 8:00 이후 확정(예약 확정이 보장되지는 않음)", "최대 5개월 전부터"],
            ["예매", "승차일 1개월 전 일본 시간 10:00부터 직접 예매", "승차일 1개월 전 일본 시간 10:00부터 대행사가 예매"],
            ["확정", "즉시", "예매 처리 후 24시간 이내에 QR 코드 발송(대부분 그보다 빨리 발송)"],
            ["당일 예매", "가능", "일본 시간 00:00~21:00 예매 신청 접수"],
            ["취소", "JR 환불 규정", "QR 코드 발송 전에는 취소 수수료 없음, 이후에는 티켓 요금과 수수료의 20%"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(jbtSources.faq, "Japan Bullet Train FAQ")},{" "}
          {ext(jbtSources.cancellation, "취소 규정")},{" "}
          {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")}(사전 신청, 2026년 12월 12일 확인).
        </p>
        <TokyoKyotoBuyButtons locale={LOCALE} />
        <p className={styles.bodyText}>
          smartEX에서 직접 예매하려면 먼저 3-D Secure 인증이 가능한 카드로 회원 가입해야 합니다. 가입 방법, 이용 가능한 카드와 QR 코드·IC 카드 탑승 방법은{" "}
          <Link href="/ko/guides/transport/smartex-guide" style={linkStyle}>smartEX 예약 방법 가이드</Link>에 정리했습니다.
        </p>
        <HotelStayBlock city="kyoto" as="h3" locale={LOCALE} />
      </section>

      <TokyoKyotoPeakDates locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>탑승</span>
        <h2 className={styles.sectionTitle}>도쿄역에서 QR 코드를 이용해 어떻게 탑승하나요?</h2>
        <p className={styles.bodyText}>
          <strong>QR 마크가 있는 신칸센 개찰구에서 QR 코드를 스캔하고, 교토역에서 다시 스캔합니다.</strong> 도카이도 신칸센은 Japan Bullet Train에서 발급한 QR 코드를 승차권으로 사용할 수 있는 노선이므로 종이 승차권을 발급받을 필요가 없습니다. 도쿄역이나
          시나가와역에서 타면 되며, 두 역 모두 Japan Bullet Train의 노선 목록에 있습니다. 예매한 지정석 열차를 놓치면 당일 이후 열차의 자유석을 이용할 수 있습니다.
        </p>
        <p className={styles.bodyText}>
          반대 방향의 이동 방법은{" "}
          <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>교토~도쿄 신칸센</Link> 가이드에 정리했으며,{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>신칸센 온라인 예매 방법(영어)</Link>
          에서 예매 사이트를 모두 비교합니다. 교토를 지나 신오사카까지 간다면 같은 노조미의 요금과 소요 시간을{" "}
          <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>도쿄~오사카 신칸센</Link> 가이드에서
          확인하세요. 교토에 도착하기 전에 나고야에서 내린다면 같은 방법으로 예매하며, 요금과 소요 시간은{" "}
          <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>도쿄~나고야 신칸센</Link> 가이드에
          있습니다. 신칸센·야간버스·비행기를 비교하려면{" "}
          <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>도쿄에서 교토 가는 법</Link>을 보세요.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>교토 일정</span>
        <h2 className={styles.sectionTitle}>교토 일정에 맞춰 어떤 열차를 예매해야 하나요?</h2>
        <p className={styles.bodyText}>
          <strong>교토에서 1박 이상 머문다면 오전 노조미를, 당일치기라면 첫차를 추천합니다.</strong> JR 도카이의 2026년 12월 21일 시간표에서 08:00
          노조미는 10:15에 교토에 도착해 오후부터{" "}
          <Link href="/guides/attractions/kyoto-2-day-itinerary" style={linkStyle}>교토 2일 일정(영어)</Link>의 첫날 일정을 시작할 수 있습니다.{" "}
          <Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>도쿄에서 교토 당일치기(영어)</Link>라면
          06:00 노조미가 08:08에 도착하며, 왕복 지정석은 ¥27,940입니다.{" "}
          <Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" style={linkStyle}>도쿄·교토·오사카 7일 일정(영어)</Link>
          과{" "}
          <Link href="/guides/attractions/japan-first-time-itinerary" style={linkStyle}>첫 일본 여행을 위한 9일 일정(영어)</Link>에서는
          두 일정 모두 4일째에 이 열차를 이용합니다. 숙소 지역은{" "}
          <Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>교토 숙소 지역 비교(영어)</Link>에서
          먼저 정하세요.
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="Japan Bullet Train에서 도쿄 → 교토 열차 보기 →"
        heading="도쿄 → 교토 좌석 예매"
      >
        열차와 좌석 옵션을 고르면, 좌석이 확보된 뒤 QR 코드가 이메일로 발송됩니다.
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
