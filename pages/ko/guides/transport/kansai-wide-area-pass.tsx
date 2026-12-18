import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  jrKansaiWideAreaPass,
  jrHarukaUrl,
  klookEsim,
  kinosakiCrabLunchDayTour,
  amanohashidateIneFullDayTour,
  himejiCastleKokoenGuidedTour,
  kobeBeefHarbourKitanoDayTour,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Korean edition of /guides/transport/kansai-wide-area-pass, as of 2026-12-11 (task jtk-20261211-TR03).
// Same answer, stats, verdict, six sections with six tables, CTAs, same-day cards, links, five FAQ,
// related cards and banner as the English page, in the same order. Every price, fare, date and source
// is the English page's (JR West kansai_wide page re-read 7 Dec 2026; fares from JR West's
// "きっぷのルール" Dec 2026, the smartEX reserved-seat PDF and the HARUKA One-way page, read 3 Dec 2026);
// nothing added and no first-hand claims. Station and pass names follow the ko kansai-area-pass and
// amanohashidate-ine-day-trip editions.
// Title term: 간사이 와이드 패스 — JR West's own Korean pass page (westjr.co.jp/travel-information/kr/
// tickets-passes/jrwest-rail-pass/kansai_wide/, title "간사이 와이드 패스") and gltjp.com/ko; LIVE JAPAN ko
// writes "JR 간사이 와이드 에리어 패스", which the description carries.
// Klook ad id: the spare list in data/klook-adids.json was empty on 11 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/kansai-wide-area-pass";
const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FARES_CHECKED_ISO = "2026-12-03";
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_wide/`;
const MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_wide_map.jpg";
const RULES_BOOK = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index15.html";
const SMARTEX = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KANSAI_AREA = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_ONE_WAY = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";

const PASS_URL = klookFor(jrKansaiWideAreaPass.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KINOSAKI_TOUR_URL = klookFor(kinosakiCrabLunchDayTour.url, LOCALE);
const AMANOHASHIDATE_TOUR_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KoKansaiWideAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="간사이 와이드 패스"
      title="JR 간사이 와이드 패스 2026: 가격, 노선도, 살 만할까"
      description="JR 간사이 와이드 패스(간사이 와이드 에리어 패스) 2026: 5일 성인 ¥12,000, 어린이 ¥6,000. 오카야마부터 기노사키 온천, 시라하마, 다카마쓰까지 이용 범위와 더 저렴해지는 일정."
      h1={<>JR 간사이 와이드 패스 2026: <br />가격, 노선도, 살 만할까?</>}
      subtitle="5일 가격, 이용 범위가 어디까지인지, 어떤 열차를 탈 수 있는지, 그리고 개별 승차권 합계가 패스 가격의 두 배를 넘는 일정을 한 페이지에 정리했습니다."
      badges={[`${CHECKED} 확인`, "¥12,000·5일", "외국인 여행자 전용"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            JR 간사이 와이드 패스는 <strong>성인 ¥12,000, 어린이(6~11세) ¥6,000</strong>이며 <strong>연속 5일</strong> 동안 이용할 수 있습니다(JR 서일본, {CHECKED} 확인). 교토, 오사카, 고베, 나라 일대의 JR 노선에 더해 <strong>산요 신칸센으로 오카야마</strong>, <strong>기노사키 온천</strong>, <strong>아마노하시다테</strong>, 돗토리, <strong>시라하마</strong>, <strong>다카마쓰</strong>까지 갈 수 있습니다. 출국 전에 온라인으로 구매하세요. 클룩 등 해외 여행사에서 교환권을 사거나 JR-WEST ONLINE TRAIN RESERVATION으로 예매한 뒤, JR 서일본 역에서 여권을 제시하고 패스를 받습니다.
          </p>
          <p className={styles.bodyText}>
            신칸센은 신오사카–오카야마 구간 지정석만 이용할 수 있으며(노조미 포함), smartEX 가격으로 이 구간을 한 번 왕복하면 ¥12,520으로 패스 가격보다 비쌉니다. 도카이도 신칸센(교토–신오사카)과 오카야마 서쪽의 신칸센은 이용할 수 없고, 단기 체류 자격으로 입국한 여행자만 사용할 수 있습니다.
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "클룩에서 간사이 와이드 패스 보기 →" }}
      stats={[
        { label: "성인 / 어린이(6~11세)", value: "¥12,000 / ¥6,000" },
        { label: "이용 기간", value: "연속 5일" },
        { label: "신칸센", value: "신오사카 ⇔ 오카야마, 지정석(노조미 가능)" },
        { label: "가장 먼 지역", value: "오카야마, 다카마쓰, 기노사키, 돗토리, 시라하마" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 5일 중 하루라도 간사이 중심부를 벗어나 장거리 이동하는 일정이 있으면 와이드 패스를 사세요. 오카야마행 신칸센, 기노사키 온천행 고노토리, 시라하마행 구로시오를 타는 일정이 이에 해당합니다. 교토, 오사카, 나라, 고베만 다닌다면 WEST QR 간사이 패스(1일 ¥2,700~4일 ¥6,700)가 더 적합합니다.
        </>
      }
      sections={[
        {
          label: "가격",
          title: "2026년 간사이 와이드 패스 가격은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              성인 ¥12,000, 6~11세 어린이 ¥6,000이며 연속 5일권 한 종류뿐입니다. 나이는 교환권 발행일 또는 패스 구매일 기준이며, 패스 소지자 1명당 1~5세 유아 2명까지 지정석을 쓰지 않으면 무료로 탈 수 있습니다.
            </p>
          ),
          table: {
            head: ["패스", "성인(12세 이상)", "어린이(6~11세)", "이용 기간", "성인 하루당"],
            rows: [["간사이 와이드 패스", "¥12,000", "¥6,000", "연속 5일", "¥2,400"]],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 와이드 패스")}. 클룩에서는 자체 판매 가격이 적용되므로 이용 날짜를 선택해 가격을 확인하세요.
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "클룩에서 간사이 와이드 패스 예매하기 →" },
            { href: HARUKA_URL, label: "공항 열차만 필요하다면 하루카 승차권 →" },
          ],
        },
        {
          label: "패스 선택",
          title: "간사이 패스와 간사이 와이드 패스, 어느 쪽을 사야 하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              매일 교토, 오사카, 나라, 고베, 히메지 사이만 다닌다면 간사이 패스, 하루라도 오카야마, 기노사키 온천, 아마노하시다테, 시라하마, 다카마쓰에 간다면 간사이 와이드 패스를 사세요. 간사이 패스로는 신칸센을 탈 수 없고, 특급 열차는 하루카만 이용할 수 있습니다.
            </p>
          ),
          table: {
            head: ["", "가격(성인 / 어린이)", "이용 기간", "이용 범위", "신칸센 신오사카–오카야마", "하루카", "추천 일정"],
            rows: [
              ["추천", "간사이 중심부만 → 간사이 패스", "—", "오카야마, 기노사키, 아마노하시다테, 시라하마, 다카마쓰가 일정에 있으면 → 와이드 패스", "—", "—", "—"],
              ["간사이 와이드 패스", "¥12,000 / ¥6,000", "연속 5일", "간사이와 오카야마, 다카마쓰, 기노사키 온천, 아마노하시다테, 돗토리, 시라하마", "이용 가능, 지정석(노조미 포함)", "이용 가능, 지정석. 구로시오, 고노토리, 슈퍼 하쿠토도 이용 가능", "간사이를 벗어나 장거리 이동하는 날이 하루 이상 있는 5일"],
              ["WEST QR 간사이 패스", "¥2,700 / ¥1,350(1일)~¥6,700 / ¥3,350(4일)", "1, 2, 3, 4일", "교토, 오사카, 나라, 고베, 히메지, 와카야마", "이용 불가 — “신칸센은 이용할 수 없습니다”", "자유석 무제한, 지정석 2회. 그 밖의 특급은 이용 불가", "간사이 공항에서 시작해 간사이 안에서만 다니는 1~4일"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 와이드 패스")},{" "}
                {ext(KANSAI_AREA, "JR 서일본, WEST QR 간사이 패스")}. 더 짧은 패스는{" "}
                <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link> 가이드에 정리했습니다. 히로시마와 미야지마는{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" hrefLang="en" style={linkStyle}>간사이 히로시마 패스(영어)</Link>, 마쓰에와 산인 해안은{" "}
                <Link href="/guides/transport/kansai-sanin-area-pass" hrefLang="en" style={linkStyle}>간사이 산인 패스(영어)</Link>를 보세요.
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "클룩에서 간사이 와이드 패스 보기 →" },
            { href: HARUKA_URL, label: "클룩에서 하루카 공항 열차 보기 →" },
          ],
        },
        {
          label: "노선도",
          title: "JR 간사이 와이드 패스 노선도는 어디까지인가요?",
          stay22: "umeda",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              서쪽으로 오카야마, 구라시키, 다카마쓰, 북쪽으로 기노사키 온천, 아마노하시다테, 돗토리, 남쪽으로 시라하마와 신구, 동쪽으로 마이바라와 쓰루가까지입니다. 아래 표는 지역별 주요 역을 정리한 것이며, 모든 노선은 JR 서일본의{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>공식 간사이 와이드 패스 노선도</a>에 나와 있습니다.
            </p>
          ),
          table: {
            head: ["지역", "주요 역", "패스로 탈 수 있는 열차"],
            rows: [
              ["간사이 중심부", "교토, 오사카, 신오사카, 고베(산노미야), 나라, 오쓰, 히메지", "JR 신쾌속, 쾌속, 보통 열차(“A시트(A Seat)”는 추가 요금)"],
              ["간사이 공항", "간사이 공항, 덴노지, 신오사카, 교토", "특급 하루카, 지정석"],
              ["서쪽: 오카야마", "신오사카, 신고베, 히메지, 오카야마", "산요 신칸센(노조미, 미즈호 포함), 지정석"],
              ["서쪽: 구라시키와 시코쿠", "오카야마, 구라시키, 우노, 다카마쓰", "JR 서일본, JR 시코쿠의 쾌속, 보통 열차"],
              ["북쪽: 기노사키", "오사카, 후쿠치야마, 도요오카, 기노사키 온천", "특급 고노토리, 지정석"],
              ["북쪽: 아마노하시다테", "후쿠치야마, 니시마이즈루, 미야즈, 아마노하시다테, 도요오카", "교토 단고 철도(JR 서일본 노선도에 표시)"],
              ["북쪽: 돗토리", "가미고리, 지즈, 돗토리", "지즈 급행을 경유하는 특급 슈퍼 하쿠토, 지정석"],
              ["남쪽: 시라하마", "덴노지, 와카야마, 시라하마, 신구", "특급 구로시오, 지정석"],
              ["동쪽", "마이바라, 오미이마즈, 쓰루가, 오바마", "JR 보통 열차, 서일본 JR 버스 일반 노선 오미이마즈 ⇔ 오바마"],
              ["이용 불가", "교토 ⇔ 신오사카 ⇔ 도쿄, 오카야마 ⇔ 히로시마 ⇔ 하카타", "도카이도 신칸센, 오카야마 서쪽의 산요 신칸센, 고속버스"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}(패스 페이지), 노선도는 {FARES_CHECKED_ISO} 확인. JR 서일본은 특급 열차를 &ldquo;하루카, 구로시오, 고노토리, 슈퍼 하쿠토 등&rdquo;으로 안내합니다. 전 좌석 지정석 열차는 타기 전에 좌석을 예매하세요(무료). 출처: {ext(OFFICIAL, "JR 서일본 패스 페이지")}, {ext(MAP, "JR 서일본 패스 노선도")}.
              </>
            ),
          },
        },
        {
          label: "구매할 만할까",
          title: "간사이 와이드 패스는 구매할 만한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              5일 안에 장거리 이동 일정이 있을 때만 패스가 더 저렴합니다. 기노사키 온천 왕복 하나만으로 패스 가격을 겨우 넘고, 오카야마와 히메지를 하루에 다녀오는 일정만으로는 넘지 않으며, 두 곳을 모두 도는 5일 일정은 개별 승차권 합계가 패스 가격의 두 배를 넘습니다.
            </p>
          ),
          table: {
            head: ["여행 일정(성인, 편도 승차권 합계)", "개별 승차권", "패스 ¥12,000"],
            rows: [
              ["1. 오사카 → 기노사키 온천 → 오사카, 왕복 고노토리", "¥6,140 + ¥6,140 = ¥12,280", "패스가 ¥280 저렴"],
              ["2. 신오사카 → 오카야마(신칸센) → 히메지(신칸센) → 오사카(JR 신쾌속)", "¥6,260 + ¥3,930 + ¥1,460 = ¥11,650", "패스가 ¥350 더 비쌈"],
              ["3. 5일 일주: 간사이 공항 → 교토(하루카) → 기노사키 온천 → 오사카 → 히메지 → 오카야마 → 신오사카", "¥2,700 + ¥5,370 + ¥6,140 + ¥1,460 + ¥3,930 + ¥6,260 = ¥25,860", "패스가 ¥13,860 저렴"],
              ["사용한 요금", "교토 → 기노사키 온천 ¥2,640 + 특급요금 ¥2,730, 오사카 ⇔ 기노사키 온천 ¥3,410 + ¥2,730, 오사카 ⇔ 히메지 ¥1,460", "신칸센은 smartEX 지정석 가격(신오사카 ⇔ 오카야마 ¥6,260, 히메지 ⇔ 오카야마 ¥3,930), 하루카 편도 승차권 ¥2,700"],
            ],
            note: (
              <>
                최종 확인: 요금 {FARES_CHECKED_ISO}, 패스 가격 {CHECKED_ISO}. 평상시, 일반실 지정석 기준이며 성수기 특급요금은 ¥200~¥400 높습니다. 출처:{" "}
                {ext(RULES_BOOK, "JR 서일본 “きっぷのルール” 2026년 12월호 운임표")},{" "}
                {ext(SMARTEX, "smartEX 지정석 가격(PDF)")}, {ext(HARUKA_ONE_WAY, "JR 서일본 하루카 편도 승차권")},{" "}
                {ext(OFFICIAL, "JR 서일본 간사이 와이드 패스")}.
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "클룩에서 간사이 와이드 패스 예매하기 →" },
            { href: KINOSAKI_TOUR_URL, label: "게 요리 점심이 포함된 기노사키 온천 당일 투어 →" },
            { href: AMANOHASHIDATE_TOUR_URL, label: "아마노하시다테와 이네 당일 투어 →" },
            { href: ESIM_URL, label: "클룩 일본 여행용 eSIM →" },
          ],
        },
        {
          label: "구매 방법",
          title: "간사이 와이드 패스는 어떻게 사나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              출국 전에 온라인으로 구매하세요. 클룩 같은 여행사에서 교환권을 받고, 발행일로부터 3개월 안에 JR 서일본 역에서 여권을 제시하고 패스로 교환합니다.
            </p>
          ),
          table: {
            head: ["구매처", "받는 것", "그다음"],
            rows: [
              ["클룩 등 해외 여행사", "교환권(MCO 또는 E-TICKET)", "발행 후 3개월 안에 일본의 JR 서일본 교환 장소에서 여권을 제시하고 교환"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "JR 서일본 사이트에서 신용카드로 결제한 예약", "이용 첫날 1개월 전 일본 시간 10:00부터 예매 시작. 발매기(IC 칩 여권) 또는 매표소에서 수령"],
              ["일본 국내 여행사", "패스", "이용 첫날 1개월 전까지 판매"],
            ],
            note: <>최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본 패스 페이지, “Purchasing a Rail Pass”")}.</>,
          },
          ctas: [{ href: PASS_URL, label: "클룩에서 교환권 예매하기 →" }],
        },
        {
          label: "이용 조건",
          title: "간사이 와이드 패스는 누가 사용할 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              단기 체류 자격으로 일본에 입국한 외국 여권 소지자입니다. 일본 국적자는 해외에 거주하더라도 사용할 수 없습니다.
            </p>
          ),
          table: {
            head: ["규정", "JR 서일본 안내"],
            rows: [
              ["이용 자격", "단기 체류(短期滞在) 자격으로 일본에 입국한 외국 여권 소지자. 해외 영주권이 있는 경우를 포함해 일본 국적자는 이용할 수 없음"],
              ["이용 기간", "연속된 날짜, 첫날 0:00부터 마지막 날 24:00까지(일본 시간)"],
              ["좌석 예매", "무료. 타기 전에 발매기나 매표소에서 예매하며, 7번째 좌석 예약부터는 JR 매표소에서만 가능"],
              ["유아", "패스 소지자 1명당 1~5세 유아 2명까지 지정석을 쓰지 않으면 무료"],
              ["환불", "사용 전에만 환불 가능. 판매 가격에서 수수료 10%(최소 ¥220)를 뺀 금액을 환불. 이용 시작 후에는 환불 불가"],
              ["변경", "교환권을 패스로 교환한 뒤에는 이용 시작일, 기간, 패스 종류를 바꿀 수 없음"],
            ],
            note: <>최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본 간사이 와이드 패스")}.</>,
          },
        },
      ]}
      sameDay={{
        heading: "패스로 갈 수 있는 당일 투어",
        intro: "오사카와 교토에서 와이드 패스로 갈 수 있는 지역의 가이드 동행 투어입니다.",
        tours: [
          withKlookLocale(kinosakiCrabLunchDayTour, LOCALE, {
            title: "오사카 출발 기노사키 온천, 가스미 게 요리 점심 당일 투어",
            desc: "게 요리 코스 점심과 기노사키 온천 마을 자유 시간이 포함된 그룹 버스 투어로, 가이드는 일본어로 안내하고 번역기를 함께 쓰며 온천 입욕료는 별도라고 상품 페이지에 나와 있습니다",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "교토 아마노하시다테와 이네 후나야 당일 투어",
            desc: "지온지, 아마노하시다테 케이블카, 이네 후나야 주변 자유 시간이 포함된 그룹 버스 투어로, 07:30~18:30으로 안내되어 있고 이네만 유람선은 추가 옵션입니다",
          }),
          withKlookLocale(himejiCastleKokoenGuidedTour, LOCALE, {
            title: "히메지성과 고코엔 3.5시간 가이드 투어",
            desc: "히메지에서 시작해 성과 정원을 가이드와 함께 걷는 투어로, 히메지까지 열차로 직접 가는 여행자에게 맞습니다",
          }),
          withKlookLocale(kobeBeefHarbourKitanoDayTour, LOCALE, {
            title: "고베규 식사 포함 고베 당일 투어: 하버랜드 대관람차, 기타노, 아리마 온천, 롯코산",
            desc: "고베규 식사가 투어 가격에 포함되어 있어 식당을 따로 예약할 필요가 없는 고베 일주 투어입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          와이드 패스로 가기 좋은 당일치기 여행지는 각각 가이드가 있습니다.{" "}
          <Link href="/guides/attractions/kinosaki-onsen-day-trip" hrefLang="en" style={linkStyle}>기노사키 온천 당일치기(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>아마노하시다테와 이네 당일치기</Link>,{" "}
          <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>히메지성 당일치기(영어)</Link>를 보세요. 더 짧은 패스는{" "}
          <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link> 가이드를, 이 패스로 다닐 수 있는 5일 일정은{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>간사이 5일 여행 일정(영어)</Link>을 참고하세요. JR 서일본 전체를 하나의 패스로 다니려면{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 서일본 전 지역 패스(영어)</Link>가 있습니다. 시코쿠를 한 바퀴 돈다면{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" hrefLang="en" style={linkStyle}>ALL SHIKOKU Rail Pass(영어)</Link>로 JR 시코쿠와 시코쿠 지역의 사철을 탈 수 있으며, 2026년 12월 1일 판매분부터 가격이 바뀝니다.
          {" "}고베의 <Link href="/guides/attractions/kobe-suma-seaworld-tickets" hrefLang="en" style={linkStyle}>고베 스마 시월드(영어)</Link>는 시기에 따라 성인 ¥2,900~3,700이며 보통 10:00~18:00에 운영합니다.
          {" "}히메지의 <Link href="/guides/attractions/himeji-central-park-tickets" hrefLang="en" style={linkStyle}>히메지 센트럴 파크(영어)</Link>에는 사파리와 놀이기구가 있으며, 입장료는 날짜에 따라 성인 ¥4,200~4,600입니다.
        </p>
      }
      faq={[
        {
          q: "간사이 와이드 패스 가격은 얼마인가요?",
          a: `연속 5일 성인 ¥12,000, 6~11세 어린이 ¥6,000입니다. JR 서일본 패스 페이지, ${CHECKED} 확인.`,
        },
        {
          q: "간사이 와이드 패스는 구매할 만한가요?",
          a: "5일 안에 장거리 이동 일정이 있다면 패스가 더 저렴합니다. 오사카에서 기노사키 온천 왕복은 개별 승차권으로 ¥12,280, 신오사카–오카야마 신칸센 왕복은 smartEX 가격으로 ¥12,520, 간사이 공항–교토–기노사키 온천–오사카–히메지–오카야마–신오사카를 차례로 도는 일정은 개별 승차권으로 ¥25,860입니다. 교토, 오사카, 나라만 다닌다면 간사이 패스(¥2,700~¥6,700)가 더 저렴합니다.",
        },
        {
          q: "간사이 와이드 패스 노선도는 어디서 볼 수 있나요?",
          a: "JR 서일본의 간사이 와이드 패스 페이지에 있으며, 이 페이지의 역 표에도 같은 범위를 노선별로 정리했습니다. 이용 범위는 서쪽으로 오카야마, 구라시키, 다카마쓰, 북쪽으로 기노사키 온천, 아마노하시다테, 돗토리, 남쪽으로 시라하마와 신구, 동쪽으로 쓰루가까지입니다.",
        },
        {
          q: "간사이 와이드 패스로 신칸센을 탈 수 있나요?",
          a: "신오사카와 오카야마 사이의 산요 신칸센 지정석만 탈 수 있으며, 노조미와 미즈호도 포함됩니다. 도카이도 신칸센(신오사카에서 교토, 도쿄)과 오카야마 서쪽의 산요 신칸센은 이용할 수 없으므로, 히로시마에 가려면 간사이 히로시마 패스가 필요합니다.",
        },
        {
          q: "간사이 와이드 패스로 간사이 공항에서 하루카를 탈 수 있나요?",
          a: "네. 특급 하루카 지정석도 패스로 이용할 수 있으므로, 공항 열차를 타는 날을 5일 중 첫날로 할 수 있습니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스" },
        { href: "/guides/transport/kansai-thru-pass", title: "간사이 스루 패스(판매 종료)와 대체 패스(영어)" },
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR 간사이 히로시마 패스(영어)" },
        { href: "/guides/transport/kansai-sanin-area-pass", title: "간사이 산인 패스 2026: 가격, 이용 범위, 구매 방법(영어)" },
        { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "기노사키 온천 당일치기(영어)" },
      ]}
      banner={{
        title: "간사이 중심부 밖까지 5일",
        desc: "출국 전에 교환권을 예매하고, 일본에서 여권을 제시해 JR 서일본 역에서 패스로 교환하세요.",
        label: "간사이 와이드 패스 보기 →",
      }}
    />
  );
}
