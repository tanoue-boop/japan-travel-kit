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
import Stay22Map from "../../../../components/Stay22Map";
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
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "도쿄 교토 신칸센 예매 2026: ¥13,970·예약 방법";
const DESC = `도쿄 교토 신칸센 예매: smartEX 노조미 ¥13,970, Japan Bullet Train ${JBT_TOKYO_KYOTO_FROM}부터. 예매 시작 시점과 QR 탑승.`;

const faq: FaqItem[] = [
  {
    q: "도쿄 교토 신칸센 가격은 얼마인가요?",
    a: `JR의 smartEX에서 노조미 지정석은 ¥13,970, 히카리는 ¥13,650입니다(성인, 평상시. 어린이 ¥6,980 / ¥6,820). Japan Bullet Train의 도쿄–교토 페이지에는 ${JBT_TOKYO_KYOTO_FROM}부터로 나와 있으며, 약관에 따라 JR 요금에 1인·편도 1회당 ${JBT_FEE}의 발권 수수료가 더해집니다. ${CHECKED} 확인.`,
  },
  {
    q: "도쿄 교토 신칸센은 얼마나 미리 예매할 수 있나요? 예약 방법은?",
    a: "좌석은 승차일 1개월 전 일본 시간 10:00에 판매가 시작됩니다. Japan Bullet Train은 최대 5개월 전부터 신청을 받고 판매 시작 시점에 예매를 진행하며, JR의 smartEX도 같은 날부터 판매합니다.",
  },
  {
    q: "도쿄 교토 신칸센을 당일에 예매할 수 있나요?",
    a: "네. 도쿄에서 06:00경부터 21:24까지 하루 154편이 운행합니다. Japan Bullet Train은 일본 시간 00:00~21:00에 당일 주문을 받으며, 1시간 이상 뒤에 출발하는 열차가 대상입니다(10:00 전에 주문하면 11:00 이후 열차). 역 자동발매기에서는 막차까지 살 수 있습니다.",
  },
  {
    q: "도쿄 교토 신칸센은 종이 승차권이 필요한가요?",
    a: "아니요. 도카이도 신칸센은 QR 마크가 있는 개찰구에서 QR 코드를 받으므로, Japan Bullet Train으로 예매한 티켓은 도쿄역이나 시나가와역에서 스캔하고 교토역에서 다시 스캔합니다.",
  },
  {
    q: "도쿄에서 교토로 갈 때 후지산은 어느 쪽에 보이나요?",
    a: `서쪽으로 갈 때 진행 방향 오른쪽입니다. 일반실은 E석, 그린카는 D석입니다. Japan Bullet Train은 1인당 ${JBT_OPTION_FUJI}의 후지산 쪽 좌석 옵션을 판매합니다.`,
  },
];

const related: RelatedItem[] = [
  { href: "/ko/guides/transport/tokyo-to-kyoto", title: "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법" },
  { href: "/ko/guides/transport/kyoto-to-tokyo-shinkansen", title: "교토 도쿄 신칸센 요금 2026: 13,970엔·2시간 12분" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "신칸센 온라인 예매: JR 사이트와 Japan Bullet Train 비교(영어)" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "신칸센 대형 수하물 좌석 예매: 좌석과 ¥1,000 규정(영어)" },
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
      h1={<>도쿄 교토 신칸센 예매: <br />가격, 예매 시기, 탑승 방법</>}
      subtitle="어디서 사는지, 구매처별 가격, 좌석 판매가 시작되는 시점, 개찰구에서 보여 줄 것을 정리했습니다."
      badges={[`${CHECKED} 확인`, "smartEX 요금", "QR 코드 탑승"]}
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
              <p className={styles.verdictStatLabel}>JR 요금(smartEX)</p>
              <p className={styles.verdictStatValue}>노조미 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Japan Bullet Train</p>
              <p className={styles.verdictStatValue}>{JBT_TOKYO_KYOTO_FROM}부터</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>하루 열차 수</p>
              <p className={styles.verdictStatValue}>154편, 06:00~21:24</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>도쿄 교토 신칸센 예매</strong>는 JR의 smartEX에서 승차일 1개월 전부터 노조미 지정석을 ¥13,970(히카리
            ¥13,650)에 살 수 있으며, 판매 시작일 일본 시간 10:00에 직접 예매합니다. <strong>Japan Bullet Train</strong>은
            최대 5개월 전부터 영어로 신청을 받아 판매 시작 시점에 예매하고, 도쿄역과 교토역 개찰구에서 스캔하는 QR 코드를
            이메일로 보냅니다. 노선 페이지의 가격은 {JBT_TOKYO_KYOTO_FROM}부터입니다. JR 계정을 만들지 않고 좌석(후지산 쪽,
            대형 수하물 공간)을 대신 확보받고 싶다면 차액을 내고 이용하세요. {CHECKED} 확인.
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
        heading="도쿄 → 교토를 한 번에 예매"
        more={[{ href: jbtUrls.home, label: "다른 노선" }, { href: jbtUrls.faq, label: "FAQ" }]}
      >
        도쿄역 또는 시나가와역에서 출발하는 노조미, 히카리, 고다마를 예매할 수 있고, 후지산 쪽 좌석({JBT_OPTION_FUJI})이나
        대형 수하물 공간이 있는 좌석({JBT_OPTION_BAGGAGE}) 옵션을 추가할 수 있습니다. 좌석을 확보하지 못하면 전액
        환불됩니다.
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>가격</span>
        <h2 className={styles.sectionTitle}>도쿄 교토 신칸센 가격은 얼마인가요?</h2>
        <p className={styles.bodyText}>
          <strong>JR 요금 기준 노조미 지정석은 ¥13,970입니다.</strong> 히카리는 ¥320 저렴하고 약 25분 더 걸립니다. 예매
          대행을 이용해도 JR 요금은 같고, 1인·편도 1회당 {JBT_FEE}의 발권 수수료가 더해집니다. Japan Bullet Train 노선
          페이지의 시작 가격은 {JBT_TOKYO_KYOTO_FROM}입니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["티켓(성인, 편도)", "smartEX(JR)", "어린이(6~11세)", "Japan Bullet Train"]}
          verdict={["노조미 지정석", "¥13,970", "¥6,980", `${JBT_TOKYO_KYOTO_FROM}부터`]}
          rows={[
            ["노조미 지정석", "¥13,970", "¥6,980", `JR 요금 + ${JBT_FEE}`],
            ["히카리·고다마 지정석", "¥13,650", "¥6,820", `JR 요금 + ${JBT_FEE}`],
            ["후지산 쪽 좌석", "E석을 직접 선택", "—", `${JBT_OPTION_FUJI} 옵션`],
            ["대형 수하물 공간이 있는 좌석", "추가 요금 없음", "—", `${JBT_OPTION_BAGGAGE} 옵션`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SMARTEX_PDF, "smartEX 지정석 요금표")}(2025년 4월 1일 기준, 평상시),{" "}
          {ext(jbtSources.tokyoKyoto, "Japan Bullet Train 도쿄–교토 페이지")},{" "}
          {ext(jbtSources.terms, "Japan Bullet Train 약관 제2조")}. 소요 시간, 야간버스, JR 패스 규정은{" "}
          <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>도쿄에서 교토 가는 법: 가격, 소요 시간, 가장 싼 방법</Link>
          에 정리했습니다.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>예매 시기</span>
        <h2 className={styles.sectionTitle}>도쿄 교토 신칸센은 언제 예매해야 하나요?</h2>
        <p className={styles.bodyText}>
          <strong>연말연시, 골든위크, 교토의 벚꽃철과 단풍철에는 1개월 전, 그 밖에는 며칠 전에 예매하세요.</strong> 하루
          154편이 있어 보통은 좌석이 남아 있지만, 두 명이 나란히 앉는 좌석, 후지산 쪽 좌석, 대형 수하물 공간이 있는 좌석이
          먼저 매진됩니다. Japan Bullet Train도 자사 사이트에서 연말연시에는 일찍 예매하라고 안내합니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["단계", "smartEX(JR)", "Japan Bullet Train"]}
          rows={[
            ["신청", "1년 전 5:30부터 사전 신청, 1개월 전 8:00 이후 확정(확정 보장 없음)", "최대 5개월 전부터"],
            ["예매", "본인이 직접, 1개월 전 일본 시간 10:00부터", "예매 대행사가 1개월 전 일본 시간 10:00부터"],
            ["확정", "즉시", "예매 처리 후 24시간 이내에 QR 코드 발송(보통 더 빠름)"],
            ["당일", "가능", "일본 시간 00:00~21:00 주문 접수"],
            ["취소", "JR 환불 규정", "QR 코드 발송 전에는 무료, 이후에는 티켓 요금과 수수료의 20%"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(jbtSources.faq, "Japan Bullet Train FAQ")},{" "}
          {ext(jbtSources.cancellation, "취소 규정")},{" "}
          {ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")}(사전 신청, 2026년 12월 12일 확인).
        </p>
        <p className={styles.bodyText}>
          smartEX에서 직접 예매하려면 먼저 3-D Secure 인증을 통과하는 카드로 회원 가입해야 합니다. 가입 방법, 사용할 수
          있는 카드, QR 코드·IC 카드 탑승은{" "}
          <Link href="/guides/transport/smartex-guide" style={linkStyle}>smartEX 이용 가이드(영어)</Link>에 정리했습니다.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>탑승</span>
        <h2 className={styles.sectionTitle}>도쿄역에서 QR 코드로 어떻게 탑승하나요?</h2>
        <p className={styles.bodyText}>
          <strong>QR 마크가 있는 신칸센 개찰구에서 스캔하고, 교토역에서 다시 스캔합니다.</strong> 도카이도 신칸센은 Japan
          Bullet Train의 QR 코드를 승차권으로 쓸 수 있는 노선이므로 종이 승차권을 발급받을 필요가 없습니다. 도쿄역이나
          시나가와역에서 타면 되며, 두 역 모두 Japan Bullet Train의 노선 목록에 있습니다. 예매한 지정석 열차를 놓치면 같은
          날 이후 열차의 자유석을 이용할 수 있습니다.
        </p>
        <p className={styles.bodyText}>
          반대 방향은{" "}
          <Link href="/ko/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>교토 도쿄 신칸센</Link> 가이드에서
          다루고,{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>신칸센 온라인 예매 방법(영어)</Link>
          에서 예매 사이트를 모두 비교합니다. 교토를 지나 신오사카까지 간다면 같은 노조미의 요금과 소요 시간을{" "}
          <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>도쿄 오사카 신칸센</Link> 가이드에서
          확인하세요. 교토 전에 나고야에서 내린다면 같은 방법으로 예매하며, 요금과 소요 시간은{" "}
          <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>도쿄 나고야 신칸센</Link> 가이드에
          있습니다.
        </p>
        <Stay22Map place="kyotoStation" />
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="Japan Bullet Train에서 도쿄 → 교토 열차 보기 →"
        heading="도쿄 → 교토 좌석 예매"
      >
        열차와 좌석 옵션을 고르면, 좌석이 확보된 뒤 QR 코드가 이메일로 옵니다.
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
