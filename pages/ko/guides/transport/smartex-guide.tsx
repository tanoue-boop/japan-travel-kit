import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { JBT_FEE, jbtSources, jbtUrls } from "../../../../lib/inbound-partners";
import { klookEsim, kyotoStayAreas, jrHarukaUrl, shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import jrFares from "../../../../data/jr-fares.json";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import ShinkansenWhereToBuy from "../../../../components/ShinkansenWhereToBuy";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/smartex-guide (task jtk-20261222-TR03): same sections, tables, FAQ (5),
// Japan Bullet Train buttons and Klook button in the same order; every fare, time, date and source is the
// English page's. Title term: 스마트EX 예약 방법 (with 신칸센 and 해외 카드). The topic is registering and paying
// with a card issued outside Japan; smartEX's own screens are English / Japanese only, so no Korean screen is
// claimed, and the app countries are the English page's list. Klook on the /ko/ path, aid=119070 (spare empty).

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/smartex-guide";
const CHECKED = dateLabel("2026-12-12", LOCALE);
const CHECKED_C01 = dateLabel("2026-12-18", LOCALE);
const SX = "https://smart-ex.jp/en";
const SX_PDF = `${SX}/product/plan/service/pdf/service_fares_reserved.pdf`;
const SX_REGISTER = `${SX}/beginner/entry/sp/`;
const SX_BEGINNER = `${SX}/beginner/`;
const SX_SERVICE = `${SX}/product/plan/service/`;
const SX_CARDS_FAQ = `${SX}/faq/category/detail/?id=449`;
const SX_WHEN_FAQ = `${SX}/faq/category/detail/?id=459`;
const SX_LINES_FAQ = `${SX}/faq/category/detail/?id=461`;
const SX_VISITOR_IC_FAQ = `${SX}/faq/category/detail/?id=484`;
const SX_QR_FAQ = `${SX}/faq/category/detail/?id=542`;
const SX_PICKUP_END = `${SX}/topics/detail/?id=897`;
const SX_HAYATOKU21 = `${SX}/product/hayatoku21/`;
const SX_JRPASS_FAQ = `${SX}/faq/category/detail/?id=462`;
const JRP_RESERVATION = "https://www.japanrailpass-reservation.net/";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const kyotoMin = jrFares.segments.find((s) => s.id === "tokyo-kyoto")?.minutes ?? 132;
const hm = (m: number) => `${Math.floor(m / 60)}시간 ${String(m % 60).padStart(2, "0")}분`;

const TITLE = "스마트EX 예약 방법 2026: 신칸센 회원가입·해외 카드 결제";
const DESC =
  "스마트EX 예약 방법: 해외 카드로 신칸센 회원가입·예약. 연회비 ¥0, 승차 1개월 전 일본 시간 10:00 판매, QR코드 탑승.";

const faq: FaqItem[] = [
  {
    q: "smartEX는 영어로 이용할 수 있나요?",
    a: "네. smartEX(smart-ex.jp/en)와 smartEX 앱은 영어로 이용할 수 있고, 일본 밖에서 해외 발급 신용카드로 회원가입하고 예약할 수 있습니다. 판매하는 노선은 도카이도·산요·규슈 신칸센뿐이며, 승차일 1개월 전 일본 시간 10:00부터 예약할 수 있습니다.",
  },
  {
    q: "smartEX에서 한국 카드 같은 해외 발급 카드를 쓸 수 있나요?",
    a: "네. smartEX는 Visa, Mastercard, JCB, American Express, Diners Club, Discover를 받으며 일본 밖에서 발급된 카드도 사용할 수 있습니다. 단, 카드가 3-D Secure 인증을 지원하고 카드사가 해외 결제를 허용해야 합니다. 카드에 적힌 이름은 하이픈이나 마침표 없이 로마자로 입력해야 합니다. 체크카드와 선불카드는 카드사가 거절할 수 있습니다.",
  },
  {
    q: "JR 패스로 smartEX를 이용할 수 있나요?",
    a: "아니요. smartEX는 재팬 레일 패스와 함께 사용할 수 없고, smartEX에서 예약한 좌석은 JR 패스의 좌석 지정으로 쓸 수 없습니다. 패스 소지자는 JAPAN RAIL PASS Reservation, JR 매표소 또는 지정석 발매기에서 좌석을 지정합니다.",
  },
  {
    q: "smartEX 회원가입은 무료인가요?",
    a: `네. smartEX는 연회비가 없고, 예약한 승차권 요금만 등록한 신용카드로 엔화 결제됩니다. 만 18세 이상이어야 하며 카드가 3-D Secure 인증을 통과해야 합니다. ${CHECKED_C01} smart-ex.jp에서 확인.`,
  },
  {
    q: "smartEX로 예약한 열차를 놓치면 어떻게 되나요?",
    a: "smartEX 일반 요금이라면 같은 날 같은 구간의 이후 열차 자유석을 이용할 수 있습니다. EX Hayatoku 할인 요금은 예약한 열차에서만 유효합니다. 출발 전 변경은 무료이고 횟수 제한이 없으므로, 늦을 것 같다면 예약을 변경하세요.",
  },
];

const related: RelatedItem[] = [
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "신칸센 온라인 예매: JR 사이트와 Japan Bullet Train 비교(영어)" },
  { href: "/guides/transport/shinkansen-guide", title: "신칸센 가이드 2026: 티켓, 패스, 처음 타는 사람을 위한 팁(영어)" },
  { href: "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "도쿄 교토 신칸센 예매 2026: ¥13,970·예약 방법" },
  { href: "/ko/guides/transport/tokyo-to-osaka-shinkansen", title: "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "신칸센 수하물 규정 2026: 160~250cm는 좌석 예약 필요(영어)" },
  { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
];

const sameDayCards = [
  {
    label: "교토역 주변 호텔",
    ctaLabel: "클룩에서 교토역 호텔 보기 →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    kind: "호텔",
    why: "도카이도 신칸센 노조미는 모두 교토역에 정차하므로, 역 근처 숙소라면 승강장에서 짐을 들고 엘리베이터만 타면 됩니다.",
  },
  {
    label: "JR 하루카 공항 특급 티켓",
    ctaLabel: "하루카 티켓 보기 →",
    url: klookFor(jrHarukaUrl, LOCALE),
    kind: "공항",
    why: "smartEX는 공항 구간을 판매하지 않습니다. 하루카는 간사이 공항에서 신칸센이 출발·도착하는 신오사카와 교토까지 운행합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩에서 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "smartEX QR 티켓, 변경 안내, 일회용 비밀번호가 모두 휴대폰으로 오므로 역에 가기 전에 모바일 데이터가 필요합니다.",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoSmartexGuidePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="스마트EX 예약 방법"
      h1={<>스마트EX 예약 방법 2026: <br />신칸센 회원가입·해외 카드 결제</>}
      subtitle="여행자가 JR 공식 신칸센 예약 서비스에 회원가입하는 방법, 사용할 수 있는 해외 발급 카드, 판매 노선, QR코드나 IC 카드로 개찰구를 통과하는 방법을 정리했습니다."
      badges={[`${CHECKED_C01} 확인`, "smart-ex.jp 규정 기준", "smartEX 요금표 기준"]}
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
              <p className={styles.verdictStatLabel}>회원가입</p>
              <p className={styles.verdictStatValue}>무료, 만 18세 이상, 신용카드</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>도쿄 → 교토 노조미</p>
              <p className={styles.verdictStatValue}>지정석 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>탑승</p>
              <p className={styles.verdictStatValue}>QR코드 또는 IC 카드</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>스마트EX(smartEX)</strong>(smart-ex.jp/en과 smartEX 앱)는 JR 도카이·JR 서일본·JR 규슈의 공식 온라인 예약
            서비스입니다. 연회비는 ¥0이며, 만 18세 이상이면 누구나 해외에서 3-D Secure 인증을 통과하는 Visa, Mastercard,
            JCB, American Express, Diners Club, Discover 카드로 회원가입할 수 있습니다. 도카이도·산요·규슈 신칸센(도쿄~가고시마추오)
            좌석은 승차 <strong>1개월 전 일본 시간 10:00</strong>에 판매가 시작되고, 도쿄에서 교토까지 노조미 지정석은{" "}
            <strong>¥13,970</strong>입니다. 도호쿠·호쿠리쿠 등 JR 동일본 노선은 예약할 수 없고, 재팬 레일 패스와 함께 쓸 수도
            없습니다. 신칸센 개찰구에서 QR 티켓을 스캔하거나 등록한 IC 카드를 터치해 탑승하며(QR코드 탑승), 발권기에서 종이
            승차권을 받는 방법은 2027년 3월 31일까지만 이용할 수 있습니다.
          </p>
        </div>
      </div>

      <section className={styles.bodySection}>
        <ShinkansenWhereToBuy route="general" variant="smartex" locale={LOCALE} />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>비교</span>
        <h2 className={styles.sectionTitle}>smartEX와 다른 방법 중 무엇으로 예약할까요?</h2>
        <p className={styles.bodyText}>
          <strong>도쿄–오사카–히로시마–후쿠오카 노선을 직접 예약한다면 smartEX가 가장 저렴하고, 회원가입이나 카드 때문에
          예약이 안 된다면 영어로 이용하는 예약 대행이 가장 쉽습니다.</strong> 아래 표는 smartEX와, 여행자가 같은 좌석을 살 때
          흔히 쓰는 다른 세 가지 방법을 비교합니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["방법", "언어", "결제", "노선", "좌석 선택", "변경", "탑승 방법"]}
          verdict={[
            "가격은 smartEX, 편의는 예약 대행",
            "네 가지 모두 영어로 이용 가능",
            "smartEX는 3-D Secure 카드 필요",
            "도호쿠·호쿠리쿠는 예약 대행과 역에서만",
            "smartEX는 좌석 배치도 제공",
            "smartEX: 무료, 횟수 제한 없음",
            "smartEX·예약 대행·클룩은 QR코드",
          ]}
          rows={[
            [
              <a key="sx" href={SX_BEGINNER} target="_blank" rel="noopener noreferrer">smartEX (JR 도카이·서일본·규슈)</a>,
              "영어 사이트·앱",
              "Visa, Mastercard, JCB, AmEx, Diners, Discover. 예약할 때 엔화로 결제",
              "도카이도·산요·규슈 신칸센만",
              "좌석 배치도, 일본 시간 5:30~23:30",
              "출발 전이라면 무료·횟수 제한 없음(3개월 이내, EX Hayatoku 제외)",
              "QR 티켓 또는 등록한 IC 카드. 종이 승차권 수령은 2027년 3월 31일까지",
            ],
            [
              "Japan Bullet Train (예약 대행)",
              "8개 언어, 고객 지원 일본 시간 8:00~23:00",
              `카드, Apple Pay, Google Pay, Alipay, WeChat Pay. JR 요금 + 1인·편도 1회당 ${JBT_FEE} 수수료`,
              "JR 동일본·도카이·서일본·규슈의 신칸센과 특급열차",
              "창가/통로 ¥700, 후지산 쪽 ¥1,000 옵션",
              "QR 코드 발송 전 무료 취소, 이후 티켓 요금과 수수료의 20%",
              "개찰구에서 QR(도카이도·산요·규슈) 또는 종이 승차권으로 교환",
            ],
            [
              "JR 매표소·발매기",
              "발매기에 영어 메뉴",
              "역에서 현금 또는 카드",
              "모든 JR 노선",
              "창구에서 요청하거나 발매기에서 선택",
              "출발 전 매표소에서",
              "종이 승차권",
            ],
            [
              "클룩 신칸센 e티켓",
              "영어",
              "출국 전 클룩에서 결제",
              "도카이도 신칸센 노선 상품",
              "상품에 표시된 좌석 등급",
              "상품 약관에 따름",
              "상품에 따라 QR 탑승",
            ],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_BEGINNER, "smartEX 이용 안내")},{" "}
          {ext(SX_CARDS_FAQ, "smartEX FAQ: 사용 가능한 카드")}, {ext(SX_SERVICE, "smartEX 서비스(변경·환불)")},{" "}
          {ext(SX_PICKUP_END, "smartEX 공지(2026년 12월 1일, 승차권 수령은 2027년 3월 31일 종료)")};{" "}
          {ext(jbtSources.terms, "Japan Bullet Train 약관 제2조")}, {ext(jbtSources.faq, "FAQ")}.
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-top"
        href={jbtUrls.home}
        label="Japan Bullet Train에서 영어로 예약 →"
        heading="회원가입이 번거롭다면 예약 대행으로"
        more={[
          { href: jbtUrls.tokyoKyoto, label: "도쿄 → 교토" },
          { href: jbtUrls.tokyoOsaka, label: "도쿄 → 오사카" },
          { href: jbtUrls.booking, label: "예약 진행 방식" },
        ]}
      >
        smartEX의 3-D Secure 인증에서 카드가 거절되거나 도호쿠·호쿠리쿠 열차도 함께 예약해야 한다면, JR 동일본·도카이·서일본·규슈와
        계약한 공식 대행사 Japan Bullet Train이 철도 회원 계정 없이 영어로 좌석을 예약하고 QR 코드를 이메일로 보내 줍니다. JR
        요금에 1인·편도 1회당 {JBT_FEE}가 더해지며, smartEX에서 직접 예약하면 이 수수료가 들지 않습니다. 카드 등록이 된다면{" "}
        <a href={SX_REGISTER} target="_blank" rel="noopener noreferrer">smartEX에 회원가입</a>하세요.
      </InboundCta>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>단계</span>
        <h2 className={styles.sectionTitle}>smartEX 회원가입과 예약은 어떻게 하나요?</h2>
        <p className={styles.bodyText}>
          <strong>모두 5단계이며, 처음 한 번만 하면 되는 것은 1단계입니다. 이메일과 카드로 회원가입한 뒤 검색하고 결제하고
          QR코드로 탑승합니다.</strong> 회원가입에는 신용카드와 @expy.jp 도메인 메일을 받을 수 있는 이메일 주소가 필요합니다.
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["단계", "할 일", "주의할 점"]}
          verdict={["출국 전에 한 번만 회원가입", "1개월 전 일본 시간 10:00부터 예약", "QR 또는 IC 카드로 탑승"]}
          rows={[
            ["1. 회원가입", "smart-ex.jp/en 또는 smartEX 앱에서 Register를 누르고 이메일을 입력한 뒤, 받은 메일의 링크를 엽니다", "@expy.jp 메일 수신을 허용하세요. 앱은 미국, 캐나다, 호주, 싱가포르, 홍콩, 말레이시아, 태국 스토어에 있습니다(대만은 Express Ride App)"],
            ["2. 카드 등록", "이름, 생년월일, 비밀번호를 입력한 뒤 카드 번호, 유효기간, 카드에 적힌 로마자 이름을 입력합니다", "3-D Secure 인증을 통과해야 합니다. 이름은 하이픈이나 마침표 없이 입력하세요. 미니 카드와 가상 카드는 일부 기능을 쓸 수 없습니다"],
            ["3. IC 카드 등록(선택)", "Suica, PASMO, ICOCA 등 전국 호환 IC 카드의 번호를 입력합니다", "Welcome Suica와 PASMO PASSPORT도 쓸 수 있지만 유효기간이 있습니다. 회원 1명당 IC 카드 1장"],
            ["4. 예약", "날짜, 역, 열차, 좌석을 고릅니다. 예약 1건에 최대 6명", "엔화로 즉시 결제됩니다. iCloud 비공개 릴레이를 켠 Safari에서는 결제 화면이 멈출 수 있으니 Chrome이나 앱을 쓰세요"],
            ["5. 탑승", "QR 마크가 있는 신칸센 개찰구에서 QR 티켓을 스캔하거나 IC 카드를 터치하고, 나오는 좌석 안내표(Seat Information)를 받습니다", "Apple Wallet에 넣을 수 없다면 QR을 인쇄하세요. 좌석 안내표는 열차 안에서 승차권을 가지고 있다는 증명이 됩니다"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_REGISTER, "smartEX 회원가입 방법")},{" "}
          {ext(`${SX}/entraining/qr/`, "QR 티켓으로 탑승하기")}, {ext(`${SX}/topics/detail/?id=852`, "카드 명의 입력 공지")},{" "}
          {ext(`${SX}/topics/detail/?id=900`, "Safari 관련 공지(2026년 12월 9일)")}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>요금</span>
        <h2 className={styles.sectionTitle}>smartEX 신칸센 요금은 얼마인가요?</h2>
        <p className={styles.bodyText}>
          <strong>도쿄에서 노조미 지정석은 나고야 ¥11,100, 교토 ¥13,970, 신오사카 ¥14,520, 히로시마 ¥19,560</strong>으로, 역
          가격보다 약 ¥200 저렴합니다. 히카리·고다마·사쿠라만 이용하면 조금 더 저렴합니다. 성인 1명, 평상시 가격이며, smartEX는
          성수기에 ¥200, 최성수기에 ¥400을 더하고 한산기에는 ¥200을 뺍니다(도카이도선에서 산요선으로 이어지는 구간은 그 두 배).
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["도쿄에서", "노조미(지정석)", "히카리·고다마·사쿠라만", "일반적인 노조미 소요 시간"]}
          verdict={["교토: ¥13,970, 가장 많이 예약하는 구간", "가장 빠름", "최대 ¥850 저렴", `교토까지 ${hm(kyotoMin)}`]}
          rows={[
            ["나고야", "¥11,100", "¥10,890", "1시간 35분~1시간 40분"],
            ["교토", "¥13,970", "¥13,650", hm(kyotoMin)],
            ["신오사카", "¥14,520", "¥14,200", "2시간 27분"],
            ["히로시마", "¥19,560", "¥18,710", "3시간 47분(직통)"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_PDF, "smartEX 지정석 요금표(PDF, 2025년 4월 1일 기준)")}. 소요 시간은 이 사이트의{" "}
          <Link href="/ko/guides/transport/tokyo-to-kyoto" style={linkStyle}>도쿄 교토</Link>,{" "}
          <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>도쿄 오사카</Link>,{" "}
          <Link href="/ko/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>도쿄 나고야</Link>,{" "}
          <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>도쿄 히로시마(영어)</Link>{" "}
          페이지 기준입니다. 21일 전까지 예약하는 {ext(SX_HAYATOKU21, "EX Hayatoku 21")}(사전 예약 할인) 노조미 요금은
          도쿄–신오사카 ¥12,980입니다(좌석 한정, 변경 불가, 혼잡기 날짜에는 판매하지 않음).
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            smartEX에서 카드가 거절됐다면? 클룩 도쿄 → 교토 신칸센 티켓 보기 →
          </KlookLink>
        </div>
      </section>

      <KlookSameDayCards
        heading="도착지 쪽도 예약: 교토 호텔, 하루카, eSIM"
        cards={sameDayCards}
        locale={LOCALE}
        footnote={
          <>
            QR 티켓, 변경 안내, 좌석 안내(Seat Information)는 모두 휴대폰으로 확인합니다. 출국 전에{" "}
            <Link href="/ko/guides/esim/best-esim-japan">일본 eSIM 추천</Link>을 확인하세요.
          </>
        }
      />

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>외국인</span>
        <h2 className={styles.sectionTitle}>외국인도 smartEX를 이용할 수 있나요?</h2>
        <p className={styles.bodyText}>
          <strong>네. smartEX는 일본에 도착하기 전에 자기 나라에서 예약할 수 있도록 만들어진 서비스입니다.</strong> 거주지나 여권
          요건은 없고, 만 18세 이상이며 신용카드와 이메일 주소가 있으면 됩니다. 사이트와 앱은 영어로 이용할 수 있고, 회원이 아닌
          동행자 몫도 예약할 수 있습니다(예약 1건에 최대 6명). 다만 도카이도·산요·규슈 신칸센 이외의 노선은 판매하지 않으며, 재팬
          레일 패스와 함께 쓸 수 없습니다.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR 패스</span>
        <h2 className={styles.sectionTitle}>JR 패스와 smartEX를 함께 쓸 수 있나요?</h2>
        <p className={styles.bodyText}>
          <strong>아니요. smartEX는 재팬 레일 패스와 함께 사용할 수 없고, smartEX에서 예약한 좌석을 일본 도착 후 패스의 지정석으로
          쓸 수도 없습니다.</strong> JR 패스가 있다면 JR 그룹의 JAPAN RAIL PASS Reservation 사이트나 JR 매표소, 지정석 발매기에서
          신칸센 좌석을 지정하세요. JR 동일본의 JR-EAST Train Reservation도 JR 패스 좌석 예약은 받지 않습니다. 내 일정에서 패스가
          더 저렴한지 확실하지 않다면{" "}
          <Link href="/ko/guides/transport/jr-pass-guide" style={linkStyle}>JR 패스 가이드</Link>를 보세요.
        </p>
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED_C01}. 출처: {ext(SX_JRPASS_FAQ, "smartEX FAQ: 재팬 레일 패스로 이용할 수 있나요?")},{" "}
          {ext(JRP_RESERVATION, "JAPAN RAIL PASS Reservation")},{" "}
          {ext("https://www.jreast.co.jp/en/multi/faq/", "JR 동일본 FAQ")}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>카드</span>
        <h2 className={styles.sectionTitle}>smartEX에서는 어떤 신용카드를 쓸 수 있나요?</h2>
        <p className={styles.bodyText}>
          <strong>한국 카드를 포함해 발급 국가와 관계없이 Visa, Mastercard, JCB, American Express, Diners Club, Discover 카드를 쓸
          수 있으며, 카드가 3-D Secure 인증을 통과해야 합니다.</strong> 회원가입 때 ¥1 승인이 표시되지만 실제로 청구되지는
          않습니다. 등록이 안 되는 원인은 대개 카드사 쪽에 있습니다. 3-D Secure가 설정되어 있지 않거나, 해외 온라인 결제가 막혀
          있거나, smartEX가 변경 과정에서 두 번 결제할 수 있어서 카드사가 체크카드나 선불카드를 거절하는 경우입니다. 카드가
          거절되면 카드사에 결제 허용을 요청하거나 다른 카드를 써 보세요. 예약을 변경할 때마다 새 요금이 먼저 결제된 뒤 기존
          요금이 환불되므로, 해외 결제 수수료가 붙는 카드는 그 수수료를 여러 번 낼 수 있습니다.
        </p>
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_CARDS_FAQ, "smartEX FAQ: 신용카드를 등록할 수 없는 경우")},{" "}
          {ext(`${SX}/faq/category/detail/?id=456`, "체크카드·선불카드")}.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>탑승</span>
        <h2 className={styles.sectionTitle}>smartEX는 어떻게 탑승하나요(IC 카드·QR코드 탑승)?</h2>
        <p className={styles.bodyText}>
          <strong>QR 마크가 있는 신칸센 개찰구에서 QR 티켓을 스캔하거나 연결한 IC 카드를 터치하고, 개찰구에서 나오는 좌석
          안내표(Seat Information)를 챙기세요.</strong> iPhone에서는 QR 티켓을 Apple Wallet에 넣을 수 있습니다(Mobile Suica가
          설치되어 있으면 불가). 다른 휴대폰은 개찰구가 화면을 읽지 못할 수 있다고 smartEX가 안내하므로 인쇄해 가세요. 이미 Suica,
          PASMO, ICOCA가 있다면 IC 카드가 가장 간단합니다. 한 번 등록해 두고, 예약할 때 동행자마다 다른 카드를 지정하세요(어린이
          예약에는 어린이용 IC 카드가 필요합니다). Welcome Suica와 PASMO PASSPORT도 쓸 수 있지만 구매 후 28일이 지나면 만료되며,
          해외에서 산 카드는 먼저 Suica 또는 PASMO 지역의 개찰구에서 사용해야 합니다. 발권기에서 종이 승차권을 받는 방법은
          2027년 3월 31일에 종료됩니다. 카드 자체에 대한 설명은{" "}
          <Link href="/ko/guides/transport/ic-cards-japan" style={linkStyle}>일본 교통카드 가이드</Link>에 있습니다.
        </p>
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_QR_FAQ, "smartEX FAQ: 인쇄하지 않고 QR 이용")},{" "}
          {ext(SX_VISITOR_IC_FAQ, "외국인 여행자용 IC 카드")}, {ext(SX_PICKUP_END, "승차권 수령 종료")}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>노선</span>
        <h2 className={styles.sectionTitle}>smartEX로 도호쿠·호쿠리쿠 신칸센을 예약할 수 있나요?</h2>
        <p className={styles.bodyText}>
          <strong>아니요. smartEX는 도쿄~가고시마추오 사이의 도카이도·산요·규슈 신칸센만 판매합니다.</strong> 도호쿠·홋카이도·조에쓰·야마가타·아키타·호쿠리쿠
          신칸센(도쿄에서 센다이, 니가타, 가나자와 등)은 JR 동일본 사이트, 역, 또는 JR 동일본 노선을 다루는 예약 대행에서
          예약합니다. 신칸센역까지 오가는 일반 열차도 따로 결제해야 합니다(예: IC 카드). 도쿄에서 가나자와로 간다면{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>도쿄에서 가나자와 가는 법(영어)</Link>을 보세요.
        </p>
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_LINES_FAQ, "smartEX FAQ: 이용 구간")}.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>예약 대행</span>
        <h2 className={styles.sectionTitle}>smartEX와 Japan Bullet Train 중 어느 쪽이 쉬운가요?</h2>
        <p className={styles.bodyText}>
          <strong>Japan Bullet Train이 더 쉽고, smartEX가 더 저렴합니다.</strong> smartEX는 직접 회원가입하고 카드의 3-D Secure
          인증을 통과한 뒤 좌석을 고르며, JR 요금만 냅니다. Japan Bullet Train은 철도 회원 계정이 필요 없고 JR 동일본 열차도
          예약하며, 최대 5개월 전부터 신청을 받아 1개월 전 일본 시간 10:00에 예약한 뒤 QR 코드를 이메일로 보내 줍니다. 대신
          1인·편도 1회당 {JBT_FEE}가 듭니다. 두 명이 왕복하면 이 수수료를 네 번 냅니다. JR 동일본과 JR 서일본 공식 사이트까지
          포함한 비교는{" "}
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" hrefLang="en" style={linkStyle}>신칸센 온라인 예매 방법(영어)</Link>
          에 있습니다.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>예약 시기</span>
        <h2 className={styles.sectionTitle}>smartEX는 얼마나 미리 예약할 수 있나요?</h2>
        <p className={styles.bodyText}>
          <strong>좌석은 승차일 1개월 전 일본 시간 10:00에 판매가 시작되고, 출발 4분 전까지 예약할 수 있습니다.</strong> smartEX는
          1년 전 5:30부터 사전 신청도 받으며, 1개월 전 당일 8:00 이후에 열차와 좌석을 확정해 결과를 이메일로 알려 줍니다. 사전
          신청이 좌석을 보장하지는 않습니다. 좌석 배치도는 일본 시간 5:30~23:30에 이용할 수 있습니다. 연말연시, 골든위크,
          벚꽃철 날짜와 대형 수하물 공간이 있는 좌석은 판매 첫날 예약하세요. 대형 수하물 좌석은{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>신칸센 대형 수하물 좌석 예약(영어)</Link>
          을 보세요.
        </p>
        <p className={styles.bodyText} style={note}>
          최종 확인: {CHECKED}. 출처: {ext(SX_WHEN_FAQ, "smartEX FAQ: 예약 시작 시점")},{" "}
          {ext(SX_SERVICE, "smartEX 서비스")}.
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-bottom"
        href={jbtUrls.home}
        label="Japan Bullet Train에서 열차 검색 →"
        heading="카드가 거절됐거나 JR 동일본 노선이 필요하다면?"
      >
        Japan Bullet Train은 도카이도·산요·규슈·도호쿠·호쿠리쿠 열차를 영어 주문 한 번으로 예약하며, 좌석을 확보하지 못하면
        전액 환불합니다.
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
