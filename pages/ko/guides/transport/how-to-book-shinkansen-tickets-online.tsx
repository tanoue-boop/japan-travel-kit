import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import fares from "../../../../data/jr-fares.json";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_OPTION_WINDOW,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import { InboundCta, InboundLink, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/how-to-book-shinkansen-tickets-online (task jtk-20261224-TR03): same sections,
// tables, FAQ (5) and Japan Bullet Train buttons in the same order; every fare, time, date and source is the
// English page's (smartEX price lists as of 1 Apr 2025, JR rules read 17 Dec 2026, Japan Bullet Train terms
// read 11 Dec 2026). Title terms: 신칸센 예약 방법, 신칸센 온라인 예약, 스마트EX. The English page has no Klook
// button (Klook is a table row only), so none is added here.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/how-to-book-shinkansen-tickets-online";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const LAST_CHECKED = dateLabel("2026-12-17", LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SMARTEX_PDF_NR = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";
const JRC_BAGGAGE = "https://global.jr-central.co.jp/en/info/oversized-baggage/";
const JRC_GOLDEN = "https://global.jr-central.co.jp/en/goldenroute/shinkansen/";
const JRW_OVERVIEW = "https://www.westjr.co.jp/global/en/ticket/overview/";
const JRW_RECEIVE = "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/";
const JRK_SERVICE = "https://www.jrkyushu.co.jp/english/train_reservation/service/";
const JRE_GUIDE = "https://www.jreast.co.jp/en/multi/ticket/guide.html";
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const seg = (id: string) => {
  const s = fares.segments.find((x) => x.id === id);
  if (!s) throw new Error(`jr-fares.json: missing segment ${id}`);
  return s;
};
const hm = (m: number) => `${Math.floor(m / 60)}시간 ${String(m % 60).padStart(2, "0")}분`;
/** Korean names for the three jr-fares.json rows the English table prints (same trains). */
const NAMES: Record<string, { route: string; train: string }> = {
  "tokyo-kyoto": { route: "도쿄 → 교토", train: "도카이도 신칸센(노조미)" },
  "tokyo-shin-osaka": { route: "도쿄 → 신오사카", train: "도카이도 신칸센(히카리)" },
  "tokyo-hiroshima": { route: "도쿄 → 히로시마", train: "히카리 + 사쿠라(신오사카에서 환승)" },
};
const TOKYO_KYOTO = seg("tokyo-kyoto");
const FARE_ROWS = [TOKYO_KYOTO, seg("tokyo-shin-osaka"), seg("tokyo-hiroshima")];
const TK = yen(TOKYO_KYOTO.fareYen);

const TITLE = "신칸센 예약 방법 2026: 온라인 예약 6가지·스마트EX·요금";
const DESC = `신칸센 예약 방법: 승차 1개월 전 일본 시간 10:00부터 온라인 예약. 도쿄–교토 지정석 ${TK}. 스마트EX, JR 동일본·서일본·규슈, Japan Bullet Train 비교.`;

const faq: FaqItem[] = [
  {
    q: "일본에 도착하기 전에 신칸센을 온라인으로 예약할 수 있나요?",
    a: `네. smartEX(도카이도·산요·규슈 신칸센), JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION, JR-KYUSHU Train Reservation은 모두 영어로 이용할 수 있고 해외 발급 신용카드로 결제할 수 있으며, 승차 1개월 전 일본 시간 10:00부터 좌석을 판매합니다. 공식 예약 대행사 Japan Bullet Train은 최대 5개월 전부터 신청을 받아 판매 당일에 예약합니다. ${LAST_CHECKED} 확인.`,
  },
  {
    q: "신칸센 요금은 얼마인가요?",
    a: `도쿄에서 교토까지 노조미 일반실 지정석은 평상시 성인 편도 ${TK}, 자유석은 ¥13,320입니다(smartEX 요금표, 2025년 4월 1일 기준). 도쿄–신오사카 히카리는 ${yen(seg("tokyo-shin-osaka").fareYen)}, 도쿄–히로시마는 ${yen(seg("tokyo-hiroshima").fareYen)}입니다. JR 공식 사이트는 예약 수수료를 받지 않습니다.`,
  },
  {
    q: "Japan Bullet Train은 믿을 수 있는 곳인가요?",
    a: `Inbound Platform Corp.가 운영하며, JR 동일본·JR 도카이·JR 서일본·JR 규슈와 직접 계약한 공식 신칸센 승차권 대행사라고 밝히고 있고 JR의 예약 시스템으로 예약합니다. JR과는 별개의 회사이므로 JR 요금에 더해 1인·편도 1회당 ${JBT_FEE}의 발권 수수료를 받습니다. 좌석을 확보하지 못하면 전액 환불합니다.`,
  },
  {
    q: "큰 여행 가방이 있으면 신칸센 좌석을 예약해야 하나요?",
    a: "네. 도카이도·산요·규슈 신칸센에서 세 변의 합이 161~250cm인 짐이 있다면 대형 수하물 공간이 있는 좌석을 예약하세요(추가 요금 없음). 예약하지 않으면 차내에서 수하물 요금 ¥1,000을 내야 하고, 250cm를 넘는 짐은 가지고 탈 수 없습니다. smartEX에서는 이 좌석을 1개월 전 판매 당일부터만 예약할 수 있습니다.",
  },
  {
    q: "Japan Bullet Train에서 예약한 신칸센 승차권을 취소할 수 있나요?",
    a: "QR 코드가 발송되기 전이라면 무료로 취소할 수 있습니다. 그 이후에는 도카이도·산요·규슈 예약은 출발 1시간 전까지, 종이 승차권 구간은 2일 전까지 취소할 수 있고, 승차권 요금과 발권 수수료의 20%가 취소 수수료로 부과됩니다. 좌석 옵션 요금과 해외 결제 수수료는 환불되지 않습니다.",
  },
];

const related: RelatedItem[] = [
  { href: "/ko/guides/transport/smartex-guide", title: "스마트EX 예약 방법 2026: 신칸센 회원가입·해외 카드 결제" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "신칸센 수하물 규정 2026: 160~250cm는 좌석 예약 필요(영어)" },
  { href: "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "도쿄 교토 신칸센 예매 2026: ¥13,970·예약 방법" },
  { href: "/guides/transport/shinkansen-guide", title: "신칸센 가이드 2026: 티켓, 패스, 처음 타는 사람을 위한 팁(영어)" },
  { href: "/ko/guides/transport/tokyo-to-kyoto", title: "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법" },
  { href: "/ko/guides/transport/tokyo-to-osaka-shinkansen", title: "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분" },
  { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 구매 방법 2026: 10월 1일 새 가격과 더 저렴한지" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoHowToBookShinkansenOnlinePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="신칸센 예약 방법"
      h1={<>신칸센 예약 방법 2026: <br />온라인 예약 6가지·스마트EX 비교</>}
      subtitle="신칸센 온라인 예약 방법 6가지, 승차권 요금, 지정석과 자유석의 차이, 큰 여행 가방 규정을 정리했습니다. 출국 전에 예약할 수 있습니다."
      badges={[`${LAST_CHECKED} 확인`, "JR 요금은 smartEX 기준", "규정은 JR 공식 사이트 기준"]}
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
              <p className={styles.verdictStatLabel}>좌석 판매 시작</p>
              <p className={styles.verdictStatValue}>1개월 전, 일본 시간 10:00</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>도쿄 → 교토</p>
              <p className={styles.verdictStatValue}>지정석 {TK}</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>영어로 가장 쉬운 방법</p>
              <p className={styles.verdictStatValue}>예약 대행, +{JBT_FEE}</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>신칸센 승차권</strong>은 승차일 1개월 전 일본 시간 10:00부터 온라인으로 판매되며, 도쿄에서 교토까지
            노조미 지정석은 JR의 스마트EX(smartEX)에서 편도 {TK}입니다(성인, 평상시). 일본에 도착하기 전에 JR 사이트 4곳,
            즉 smartEX, JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION, JR-KYUSHU Train Reservation에서 예약
            수수료 없이 영어로 살 수 있습니다. 공식 예약 대행사 <strong>Japan Bullet Train</strong>을 이용할 수도 있는데, 최대
            5개월 전부터 신청을 받고 1인·편도 1회당 {JBT_FEE}를 더 받습니다. {LAST_CHECKED} 확인.
          </p>
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>비교</span>
        <h2 className={styles.sectionTitle}>신칸센 온라인 예약은 어디서 하나요?</h2>
        <p className={styles.bodyText}>
          <strong>수수료 없이 JR 요금으로 사려면 JR 각 회사의 공식 사이트에서, 영어로 한 번에 주문하려면 예약 대행에서
          예약합니다.</strong> JR 사이트는 각 회사의 노선만 판매하므로 도쿄 → 교토 → 가나자와 일정이라면 사이트 두 곳을
          써야 할 수 있습니다. 예약 대행은 같은 JR 시스템으로 예약하고 그 대가로 수수료를 받습니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["방법", "노선", "영어", "일본 도착 전 예약", "요금 외 수수료", "승차권 받는 방법"]}
          verdict={[
            "도카이도·산요·규슈는 smartEX, 영어로 한 번에 주문하려면 Japan Bullet Train",
            "JR 사이트는 각 회사 지역만 판매",
            "6가지 모두",
            "6가지 모두 가능",
            "JR 사이트 ¥0",
            "도카이도·산요·규슈는 개찰구에서 QR, 그 밖의 노선은 종이 승차권",
          ]}
          rows={[
            ["smartEX (JR 도카이·서일본·규슈)", "도카이도·산요·규슈 신칸센", "가능(일부 국가는 앱, 웹사이트는 모든 국가)", "가능. 무료 회원가입, 해외 발급 카드, 1년 전부터 사전 신청", "없음", "개찰구에서 QR코드. 종이 승차권 수령은 2027년 3월 31일 종료"],
            ["JR-EAST Train Reservation", "JR 동일본 신칸센과 특급열차", "가능", "가능. 일본 국내와 해외에서 예약", "없음", "여권 리더기가 있는 지정석 발매기나 여행 서비스 센터(Travel Service Center)에서 발급"],
            ["JR-WEST ONLINE TRAIN RESERVATION", "산요·호쿠리쿠 신칸센을 포함한 JR 서일본 열차", "가능", "가능. 신용카드 결제", "없음", "JR 서일본·시코쿠·규슈 역과 지정된 JR 도카이·동일본 역에서 발급. 결제한 카드를 가져가야 함"],
            ["JR-KYUSHU Train Reservation", "규슈·니시큐슈·산요·도카이도 신칸센, JR 규슈·서일본 특급열차", "가능", "가능. 일본 시간 05:30~23:00 예약, 일반 요금만", "없음", "JR 규슈(또는 JR 서일본) 역에서 카드와 예약 번호로 발급"],
            ["Japan Bullet Train (예약 대행)", "JR 동일본·도카이·서일본·규슈의 신칸센과 특급열차", "8개 언어", "가능. 최대 5개월 전 신청", `1인·편도 1회당 ${JBT_FEE}`, "개찰구에서 QR(도카이도·산요·규슈) 또는 종이 승차권으로 교환"],
            [<KlookLink key="klook" href={KLOOK_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>{"클룩 (예약 대행)"}</KlookLink>, "일본 철도 페이지의 신칸센 티켓", "가능", "가능", "결제 화면에 표시되는 서비스 수수료", "상품 페이지 안내에 따름"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {LAST_CHECKED}. 출처: {ext(JRC_GOLDEN, "JR 도카이 도카이도 신칸센 안내")}(smartEX),{" "}
          {ext(JRE_GUIDE, "JR 동일본 승차권 구매 안내")}, {ext(JRW_OVERVIEW, "JR-WEST ONLINE TRAIN RESERVATION")}{" "}
          및 {ext(JRW_RECEIVE, "승차권 수령 방법")}, {ext(JRK_SERVICE, "JR-KYUSHU Train Reservation")},{" "}
          {ext(jbtSources.terms, "Japan Bullet Train 약관 제2조")}, {ext(jbtSources.faq, "FAQ")}.
        </p>

        <InboundCta
          placement="a48-jbt-online-top"
          href={jbtUrls.home}
          label="Japan Bullet Train에서 신칸센 티켓 검색 →"
          heading="영어로 예약하고 QR 코드로 탑승"
          more={[
            { href: jbtUrls.tokyoKyoto, label: "도쿄 → 교토" },
            { href: jbtUrls.tokyoOsaka, label: "도쿄 → 오사카" },
            { href: jbtUrls.booking, label: "예약 진행 방식" },
          ]}
        >
          주문 한 번으로 JR 회사가 다른 열차도 최대 4편까지 이어서 예약할 수 있고, 철도 회원 계정은 필요 없습니다. Visa,
          Mastercard, AmEx, JCB, Diners, Apple Pay, Google Pay, Alipay, WeChat Pay로 결제하며, 좌석을 확보하지 못하면 전액
          환불됩니다. 고객 지원은 일본 시간 8:00~23:00에 응대합니다.
        </InboundCta>

        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
          도카이도 신칸센을 직접 예약한다면 회원가입, 카드 확인, QR 탑승 방법은{" "}
          <Link href="/ko/guides/transport/smartex-guide" style={linkStyle}>스마트EX 예약 방법</Link>에 정리했습니다. 도쿄 →
          교토 구간만 필요하다면 열차, 좌석, 후지산이 보이는 쪽은{" "}
          <Link href="/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking" style={linkStyle}>도쿄 교토 신칸센 예매</Link>
          를 보세요.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>요금</span>
        <h2 className={styles.sectionTitle}>신칸센 요금은 얼마인가요?</h2>
        <p className={styles.bodyText}>
          <strong>도쿄에서 교토까지 노조미 지정석은 {TK}</strong>입니다(편도, 성인, 평상시). JR 사이트라면 어디서 사도 JR
          요금은 같습니다. 6~11세 어린이는 약 절반입니다. 요금은 기본 운임 승차권과, 지정석 또는 자유석 신칸센 특급권 두
          가지로 이루어져 있어서 종이 승차권으로 받으면 두 장이 나옵니다({ext(JRE_GUIDE, "JR 동일본 승차권 안내")}).
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["구간(편도)", "열차", "일반실 지정석", "소요 시간"]}
          verdict={[NAMES["tokyo-kyoto"].route, NAMES["tokyo-kyoto"].train, TK, hm(TOKYO_KYOTO.minutes)]}
          rows={FARE_ROWS.map((s) => [NAMES[s.id].route, NAMES[s.id].train, yen(s.fareYen), hm(s.minutes)])}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {LAST_CHECKED}. 평상시 성인 요금이며, 출처는 {ext(SMARTEX_PDF, "smartEX 지정석 요금표")}(2025년 4월 1일
          기준)입니다. 성수기 열차는 조금 더 비싸고 한산기 열차는 조금 더 저렴합니다.
        </p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
          같은 요금으로 영어 예약을 맡기려면:{" "}
          <InboundLink href={jbtUrls.tokyoKyoto}>Japan Bullet Train에서 도쿄 → 교토 보기(요금 + 수수료 {JBT_FEE}) →</InboundLink>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>좌석</span>
        <h2 className={styles.sectionTitle}>지정석과 자유석 중 무엇을 고를까요?</h2>
        <p className={styles.bodyText}>
          <strong>혼잡한 시기에 이동하거나 큰 여행 가방이 있다면 지정석을 예약하세요. 도쿄 → 교토 자유석은 ¥650 저렴하지만
          서서 갈 수도 있습니다.</strong> 자유석은 선착순이고, 자유석이 있는 차량은 몇 량뿐입니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["", "지정석", "자유석"]}
          verdict={["도쿄 → 교토 요금", `${TK}(노조미), ¥13,650(히카리)`, "¥13,320"]}
          rows={[
            ["차량", "예약한 좌석", "노조미 1~2호차, 히카리 1~5호차, 고다마 1~6호차·13~16호차"],
            ["온라인 사전 예약", "가능, 1개월 전부터", "승차권만 구매, 좌석 지정 없음"],
            ["대형 수하물 공간이 있는 좌석", "예약하면 이용 가능", "없음"],
            ["열차를 놓쳤을 때", "같은 날 이후 열차의 자유석", "같은 날 이후 열차 아무거나"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {LAST_CHECKED}. 출처: {ext(SMARTEX_PDF, "smartEX 지정석")} 및{" "}
          {ext(SMARTEX_PDF_NR, "자유석 요금표")}(2025년 4월 1일 기준),{" "}
          {ext(JRC_GOLDEN, "JR 도카이 도카이도 신칸센 안내")}(차량 번호, 열차를 놓쳤을 때).
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>수하물</span>
        <h2 className={styles.sectionTitle}>큰 짐은 공간을 예약해야 하나요?</h2>
        <p className={styles.bodyText}>
          <strong>네. 도카이도·산요·규슈 신칸센에서는 세 변의 합이 160cm를 넘는 짐이 있다면 예약해야 합니다.</strong> 대형
          수하물 공간이 있는 좌석을 예약하면 추가 요금이 없고, 예약하지 않으면 차내에서 ¥1,000을 냅니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["짐 크기(가로 + 세로 + 높이)", "해야 할 일", "요금"]}
          verdict={["161~250cm", "대형 수하물 공간이 있는 좌석 예약", "추가 요금 없음(예약하지 않으면 ¥1,000)"]}
          rows={[
            ["160cm 이하", "머리 위 선반, 발밑 또는 객실 출입구 쪽 수하물 보관 공간", "무료, 예약 불필요"],
            ["161~250cm", "대형 수하물 공간이 있는 좌석(일부 차량의 맨 뒷줄)", "지정석 요금과 같음"],
            ["250cm 초과", "가지고 탈 수 없음", "—"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {LAST_CHECKED}. 출처: {ext(JRC_BAGGAGE, "JR 도카이 대형 수하물 안내")},{" "}
          {ext(SMARTEX_BAGGAGE, "smartEX 수하물 반입 안내")}.
        </p>
        <p className={styles.bodyText}>
          이 좌석은 수가 적고 smartEX에서는 판매일 전에 사전 신청할 수 없으므로, 1개월 전 일본 시간 10:00에 예약하세요.
          Japan Bullet Train은 대형 수하물 공간 옵션을 1인당 {JBT_OPTION_BAGGAGE}에 판매합니다(확보하지 못하면 환불). 좌석
          배치도와 차량별 정보는{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>신칸센 대형 수하물
          좌석 예약(영어)</Link>에 있습니다.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR 공식</span>
        <h2 className={styles.sectionTitle}>JR 공식 사이트가 예약 대행보다 저렴한가요?</h2>
        <p className={styles.bodyText}>
          <strong>네. JR 사이트에서는 JR 요금만 냅니다.</strong> smartEX 요금표에서 도쿄 → 교토 노조미 지정석은 {TK},
          히카리는 ¥13,650입니다. Japan Bullet Train의 도쿄–교토 페이지에는 {JBT_TOKYO_KYOTO_FROM}부터로 표시되어
          있었고({CHECKED} 확인), smartEX 노조미 요금보다 약 ¥2,580 비쌉니다. 약관에 따르면 발권 수수료는 1인·편도 1회당{" "}
          {JBT_FEE}이며, 어느 언어 사이트에서 예약하는지에 따라 달라집니다. 두 명이 왕복하면 이 수수료를 네 번 냅니다.
        </p>
        <p className={styles.bodyText}>
          JR 사이트를 쓰려면 사이트마다 회원가입을 하고, 판매 시작 시각에 직접 예약하고, 어느 회사가 어느 구간을 판매하는지
          확인해야 합니다. 이것이 괜찮다면 직접 예약하세요. 주요 구간의 요금과 열차는{" "}
          <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>신칸센 가이드(영어)</Link>에
          있습니다.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>예약 대행</span>
        <h2 className={styles.sectionTitle}>Japan Bullet Train 수수료를 내면 무엇을 해 주나요?</h2>
        <p className={styles.bodyText}>
          <strong>판매가 시작되는 시각에 담당자가 이용자의 언어로 좌석을 대신 예약합니다.</strong> 최대 5개월 전까지 신청을
          보내면 승차 1개월 전 일본 시간 10:00부터 예약을 진행하고, 좌석을 확보하면 QR 코드를 이메일로 보냅니다(진행 시작
          후 24시간 이내, 대개 더 빠름). 열차가 만석이면 일정 변경을 위해 연락하거나 전액 환불합니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["항목", "Japan Bullet Train", "출처"]}
          rows={[
            ["발권 수수료", `1인·편도 1회당 ${JBT_FEE}(세금 포함)`, "약관 제2조"],
            ["좌석 옵션", `창가 또는 통로 ${JBT_OPTION_WINDOW}, 후지산 쪽 ${JBT_OPTION_FUJI}, 대형 수하물 공간 ${JBT_OPTION_BAGGAGE}(1인당, 확보하지 못하면 환불)`, "약관 제2조"],
            ["해외 결제 수수료", "별도 부과, 금액은 공개하지 않음", "약관 제2조"],
            ["예약 기간", "최대 5개월 전 신청, 1개월 전 일본 시간 10:00부터 예약 진행", "FAQ"],
            ["당일 열차", "일본 시간 00:00~21:00 주문, 좌석이 남아 있을 때", "FAQ"],
            ["주문 1건", "연결 열차 최대 4편, 철도 회원 계정 불필요, 8개 언어", "홈페이지"],
            ["취소", "QR 코드 발송 전 무료, 이후 승차권 요금과 수수료의 20%, 옵션은 환불 불가", "FAQ, 약관"],
            ["JR 패스", "판매하지 않음(개별 승차권만)", "FAQ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}(수수료는 {LAST_CHECKED}에 다시 확인). {ext(jbtSources.terms, "약관")},{" "}
          {ext(jbtSources.faq, "FAQ")}, {ext(jbtSources.cancellation, "취소 규정")}.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.booking}>Japan Bullet Train 예약 진행 방식 보기 →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>예약 시기</span>
        <h2 className={styles.sectionTitle}>신칸센은 언제 예약해야 하나요?</h2>
        <p className={styles.bodyText}>
          <strong>연말연시, 골든위크, 벚꽃 시즌에 이동하거나 큰 여행 가방이 있다면 1개월 전 좌석 판매가 시작되는 날
          예약하세요.</strong> 그 밖의 기간에는 도카이도 신칸센 좌석이 대개 며칠 전에도 남아 있고, Japan Bullet Train은 일본
          시간 00:00~21:00에 당일 열차 주문을 받습니다.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>승차권</span>
        <h2 className={styles.sectionTitle}>온라인으로 산 승차권으로 어떻게 탑승하나요?</h2>
        <p className={styles.bodyText}>
          <strong>도카이도·산요·규슈 신칸센은 개찰구에서 QR코드를 스캔하고, 그 밖의 노선은 종이 승차권을
          발급받습니다.</strong> JR-EAST Train Reservation, JR-WEST ONLINE TRAIN RESERVATION, JR-KYUSHU Train Reservation으로
          예약한 구간(이 노선의 예약 대행 주문 포함)은 탑승 전에 JR 지정석 발매기나 매표소에서 종이 승차권을 발급받아야
          하며, 모든 역에서 발급할 수 있는 것은 아닙니다. 발급할 수 있는 역은 각 사이트에 나와 있습니다. 지정석 열차를
          놓치면 같은 날 이후 열차의 자유석을 이용할 수 있습니다.
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-online-bottom"
        href={jbtUrls.home}
        label="Japan Bullet Train에서 신칸센 티켓 예약 →"
        heading="바로 예약하려면"
      >
        지금 신청을 보내 두면 승차 1개월 전 일본 시간 10:00부터 좌석을 예약하고, 좌석을 확보하지 못하면 전액 환불합니다.
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
