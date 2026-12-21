import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hakubaAirportShuttleBus,
  hakubaExpressBusTokyo,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  jrEastPass,
  jrPassWholeJapan,
  klookEsim,
  luggageDeliveryCards,
  naganoHakubaShuttleBus,
  shinkansenTokyoNagano,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/tokyo-to-hakuba) as of 2026-12-22 (task jtk-20261222-TR01): same
// answer, three stats, comparison table with the verdict row first, winter timetables, five question sections,
// same-day booking block, Hakuba hotels, five FAQ, related cards and banner. Every figure is the English page's
// (eki-net, JR East, Alpico, Hakuba Valley, Happo-one and the Nagano Snow Shuttle page, re-read 9 Dec 2026);
// nothing is added. Title term: 도쿄에서 하쿠바 가는 법 (the link text the ko lift-ticket pages already use; Naver
// also writes 가는법). Klook keeps aid=119070 (no spare ad id on 22 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-to-hakuba";
const CHECKED = dateLabel("2026-12-09", LOCALE);

const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const JRE_TIME_URL = "https://media.jreast.co.jp/articles/6416";
const JRE_LUGGAGE_URL = "https://www.jreast.co.jp/en/multi/luggage-area/";
const JRE_AZUSA_URL = "https://www.jreast.co.jp/press/2026/20261022_ho.pdf";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const ALPICO_BAGS_URL = "https://www.alpico.co.jp/traffic/caution/";
const HV_ACCESS_URL = "https://www.hakubavalley.com/en/access_en/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const SNOW_SHUTTLE_URL = "https://naganonow.com/book-nagano-snow-shuttle/";
const ALPICO_WINTER_FARE_URL =
  "https://www.alpico.co.jp/traffic/datas/files/2026/11/12/89b93bedcc9c552023565774d2c5f783fdf495ce.pdf";

const SHINKANSEN_URL = klookFor(shinkansenTokyoNagano.url, LOCALE);
const NAGANO_BUS_URL = klookFor(naganoHakubaShuttleBus.url, LOCALE);
const EXPRESS_BUS_URL = klookFor(hakubaExpressBusTokyo.url, LOCALE);
const AIRPORT_BUS_URL = klookFor(hakubaAirportShuttleBus.url, LOCALE);
const LUGGAGE_URL = klookFor(luggageDeliveryCards.hakuba.url, LOCALE);
const GORYU_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);
const RENTAL_URL = klookFor(hakubaSkiSnowboardRental.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const EAST_PASS_URL = klookFor(jrEastPass.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HOTELS_URL = klookFor(hakubaHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "나가노역~하쿠바 셔틀버스",
    ctaLabel: "나가노~하쿠바 버스 예약하기 →",
    url: NAGANO_BUS_URL,
    why: "신칸센은 나가노까지만 갑니다. 하쿠바까지 남은 70분 구간이 이 버스이며, 알피코의 겨울 버스는 예약제로 운행합니다.",
  },
  {
    label: "하쿠바 호텔",
    ctaLabel: "하쿠바 호텔 보기 →",
    url: HOTELS_URL,
    why: "버스는 하쿠바 고류, 하쿠바역, 핫포 버스터미널에 정차합니다. 숙소를 먼저 예약해야 어느 정류장에서 내릴지 정할 수 있습니다.",
  },
  {
    label: "하쿠바 셔틀버스(나리타·하네다·도쿄)",
    ctaLabel: "공항 버스 보기 →",
    url: AIRPORT_BUS_URL,
    why: "일본에 도착한 날 바로 간다면 나리타나 하네다에서 스키장까지 가는 버스로 열차와 버스를 대신할 수 있으며, 스키 가방도 실을 수 있습니다.",
  },
  {
    label: "수하물 배송(도쿄 호텔 ⇔ 나리타·하네다)",
    ctaLabel: "호텔 ⇔ 공항 배송 보기 →",
    url: LUGGAGE_URL,
    why: "하쿠바 전후로 도쿄에 머문다면 도시용 여행 가방은 도쿄 호텔과 공항 사이로 따로 보내고, 신칸센과 셔틀버스에는 스키 가방만 들고 탈 수 있습니다. 크기 제한은 가방 1개 기준이므로 스키 가방은 먼저 상품 페이지에서 확인하세요.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    url: ESIM_URL,
    why: "좌석, 버스 예약, 셔틀버스 시간은 도쿄역에서 스키장까지 가는 동안 모두 휴대폰으로 확인합니다.",
  },
];

export default function KoTokyoToHakubaPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="도쿄에서 하쿠바 가는 법"
      title="도쿄에서 하쿠바 가는 법 2026-27: 신칸센·버스·공항 버스"
      description="도쿄에서 하쿠바 가는 법(가는법): 신칸센+버스 ¥11,750·2시간 50분, 신주쿠 직행버스 5시간 13분 ¥6,400부터, 공항 버스 비교."
      h1={<>도쿄에서 하쿠바 가는 법 2026-27: <br />신칸센·버스·공항 버스</>}
      subtitle="겨울에 도쿄와 공항에서 하쿠바 밸리까지 가는 모든 방법을 운영사가 공개한 시간과 요금, 스키장별 정류장, 스키 가방을 실을 수 있는지와 함께 정리했습니다."
      badges={["JR 동일본·알피코 공식 요금", "겨울 시간표", "스키 가방 규정"]}
      updated={updated}
      quickEsim
      answer={
        <p className={styles.bodyText}>
          <strong>도쿄에서 하쿠바</strong>까지 가장 빠른 방법은 <strong>호쿠리쿠 신칸센으로 나가노역</strong>까지 간 뒤{" "}
          <strong>알피코 특급버스</strong>로 갈아타는 것입니다. 최단 2시간 50분, 편도 ¥11,750(지정석 ¥8,250 + 버스 ¥3,500)이며, 버스는 12월 12일부터 예약제입니다. 가장 저렴한 방법은{" "}
          <strong>바스타 신주쿠에서 출발하는 직행버스</strong>로, 환승 없이 5시간 13분, 월~목요일 ¥6,400(성수기 ¥7,800)입니다. 공항에서는{" "}
          <strong>나가노 스노 셔틀</strong> 버스가 하네다 → 하쿠바 5시간 45분 ¥12,900(세금 별도), 나리타 → 하쿠바 6시간 40분 ¥13,400(세금 별도)에 운행합니다(12월 19일~3월 7일). 운영사 공개 정보, {CHECKED} 확인.
        </p>
      }
      main={{ href: SHINKANSEN_URL, label: "도쿄 → 나가노 신칸센 →" }}
      stats={[
        { label: "가장 빠른 방법", value: "신칸센 + 버스, 2시간 50분, ¥11,750" },
        { label: "가장 저렴한 방법", value: "신주쿠 버스, 5시간 13분, ¥6,400부터" },
        { label: "공항에서", value: "하네다 버스, 5시간 45분, ¥12,900 + 세금" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 예산, JR 패스, 일본 도착 당일 이동 여부 중 해당하는 것이 없다면 나가노까지 신칸센, 이후 알피코 버스를 타세요. 신주쿠 직행버스는 ¥3,950~¥5,350 저렴하지만 약 2시간 20분 더 걸리고, 특급 아즈사는 JR만으로 가는 경로이며, 공항 버스는 도착 후 환승이 없습니다. 신칸센과 버스는 따로 예약합니다.
        </>
      }
      underMainCta={
        <>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
              나가노 → 하쿠바 버스 →
            </KlookLink>
          </div>
          <WinterSkiSameDayCards page="hakuba" />
          <KlookTripPrep
            headingLevel={3}
            label="같은 날 함께 예약"
            heading="좌석을 예약하는 날 함께 예약할 것"
            intro="신칸센은 하쿠바가 아니라 나가노까지 갑니다. 버스, 버스가 내려 주는 숙소, 들고 다니고 싶지 않은 여행 가방, 이 모든 것을 확인할 모바일 데이터는 열차 예약 화면을 연 김에 함께 정해 두세요."
            items={tripPrep}
          />
        </>
      }
      sections={[
        {
          label: "비교",
          title: "도쿄에서 하쿠바까지 어떻게 가나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>나가노까지 신칸센, 이후 알피코 버스를 타세요. 예산, JR 패스, 도착 당일 이동이라면 다른 방법이 맞을 수 있습니다.</strong>{" "}
              신주쿠 직행버스는 ¥3,950~¥5,350 저렴하지만 약 2시간 20분 더 걸립니다. 특급 아즈사는 JR만으로 가는 경로이고, 공항 버스는 비행기에서 내린 뒤 환승이 없는 방법입니다. 신칸센과 버스는 따로 예약해야 합니다.
            </p>
          ),
          table: {
            head: ["교통수단", "소요 시간", "요금(성인, 편도)", "환승", "스키", "하쿠바 정류장"],
            rows: [
              [
                "결론",
                "가장 빠름 → 신칸센 + 버스(2시간 50분)",
                "가장 저렴 → 신주쿠 주간 버스(¥6,400부터)",
                "환승 없음 → 신주쿠 버스 또는 공항 버스",
                "주간 교통편은 모두 스키를 무료로 실을 수 있음",
                "겨울에 이와타케로 간다면 → 나가노 버스만 정차",
              ],
              [
                "호쿠리쿠 신칸센으로 나가노 + 알피코 특급버스",
                "2시간 50분부터: 약 80분(가가야키) + 직행버스 70분",
                "¥8,250 + ¥3,500 = ¥11,750(지정석, 통상기. 츠가이케까지는 버스 ¥3,800)",
                "1회(나가노역 동쪽 출구 버스 정류장). 열차와 버스는 승차권이 따로",
                "가능. 신칸센: 무료 짐 공간, 선착순. 버스: 커버를 씌워 트렁크에",
                "하쿠바 고류, 하쿠바역, 핫포 버스터미널, 하쿠바 이와타케 마운틴 리조트, 츠가이케",
              ],
              [
                "바스타 신주쿠 → 하쿠바 고속버스(직행)",
                "5시간 13분(7:35 → 핫포 12:48). 야간버스 23:05 → 5:50",
                "월~목 ¥6,400, 금·공휴일 전날 ¥6,800, 주말 ¥7,200, 성수기 ¥7,800. 웹 요금은 ¥6,600부터. 야간버스는 +¥2,000",
                "없음",
                "주간 버스: 가능, 커버를 씌워 트렁크에. 야간버스: 스키·스노보드 실을 수 없음",
                "하쿠바 고류, 하쿠바초, 스노피크 랜드 스테이션, 핫포 버스터미널. 겨울에는 이와타케·츠가이케에 정차하지 않음",
              ],
              [
                "특급 아즈사 + JR 오이토선",
                "3시간 40분부터. 겨울 70일 동안 아즈사 83호 신주쿠 10:02 → 하쿠바 14:10",
                "날짜별 요금은 에키넷에서 확인(JR 동일본은 신주쿠~하쿠바 요금을 공개하지 않음). JR 패스와 JR EAST PASS로 이용 가능",
                "아즈사 83호는 환승 없음. 그 외에는 오이토선으로 1회 환승",
                "가능. JR 동일본 수하물 규정: 무료 공간, 선착순",
                "하쿠바역. 핫포오네는 노선버스로 5분",
              ],
              [
                "하네다·나리타 출발 공항 버스(나가노 스노 셔틀)",
                "하네다 10:15 → 16:00(5시간 45분). 나리타 9:30 → 16:10(6시간 40분)",
                "하네다 ¥12,900, 나리타 ¥13,400, 모두 세금 별도(운영사 페이지)",
                "없음",
                "가능: 1인당 스키 장비와 짐 1개(클룩 상품 정보)",
                "예약할 때 정하는 하쿠바 밸리 하차 지점",
              ],
            ],
            note: (
              <>
                최종 확인: {CHECKED}. 출처: {src(EKI_PRICE_URL, "JR 동일본, 신칸센 e-티켓 요금(호쿠리쿠)")}(도쿄~나가노 지정석 ¥8,250, 통상기, 2026년 3월 14일 이후 구매분);{" "}
                {src(JRE_TIME_URL, "JR 동일본, 도쿄에서 나가노")}(가가야키 약 80분); {src(ALPICO_NAGANO_URL, "알피코, 나가노~하쿠바")}와{" "}
                {src(ALPICO_WINTER_FARE_URL, "겨울 요금표")}(고류, 하쿠바역, 핫포, 하쿠바 이와타케 마운틴 리조트 ¥3,500, 츠가이케 ¥3,800);{" "}
                {src(ALPICO_SHINJUKU_URL, "알피코, 신주쿠~하쿠바")}(겨울 정류장과 요금); {src(JRE_AZUSA_URL, "JR 동일본, 겨울 임시열차")}(아즈사 83호);{" "}
                {src(HV_ACCESS_URL, "하쿠바 밸리, 교통 안내")}(2시간 50분, 3시간 40분); {src(SNOW_SHUTTLE_URL, "나가노 스노 셔틀, 시간표와 요금")};{" "}
                {src(JRE_LUGGAGE_URL, "JR 동일본, 대형 수하물")}; {src(ALPICO_BAGS_URL, "알피코, 수하물과 스키")}. 스키장별 리프트권은{" "}
                <Link href="/ko/guides/attractions/hakuba-goryu-47-lift-ticket" style={{ color: "var(--text-muted)" }}>고류 리프트권</Link>,{" "}
                <Link href="/ko/guides/attractions/hakuba-happo-one-lift-ticket" style={{ color: "var(--text-muted)" }}>핫포오네 리프트권</Link>,{" "}
                <Link href="/ko/guides/attractions/hakuba-iwatake-lift-ticket" style={{ color: "var(--text-muted)" }}>이와타케 리프트권</Link>을 보세요.
              </>
            ),
          },
          afterTable: (
            <>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
                겨울 시간표(12월~3월)
              </h3>
              <ul className={styles.bodyText}>
                <li>신주쿠~하쿠바 버스: 겨울 시간표 2026년 12월 5일~2027년 3월 31일. 성수기 요금(¥7,800)은 12월 25일~1월 3일, 2월 11~14일, 2월 20~23일.</li>
                <li>나가노~하쿠바 버스: 2026년 12월 12일~2027년 3월 26일, 모든 버스 예약제, 2개월 전 4:00부터 예약. 버스에 화장실 없음.</li>
                <li>하쿠바까지 직통하는 아즈사 83호: 12월 19~27일·30~31일, 1월 1일·4~31일, 2월 1~28일.</li>
                <li>공항 출발 나가노 스노 셔틀: 12월 19일~3월 7일(일부 편은 12월 26일 또는 1월 9일부터).</li>
              </ul>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                <strong>먼저 매진되는 구간부터 예약하세요:</strong> 버스 좌석, 도착 당일이라면 공항 버스, 그다음 리프트권과 장비 대여, 버스 앱과 셔틀 시간을 확인할 모바일 데이터 순서입니다.
              </p>
            </>
          ),
          ctas: [
            { href: EXPRESS_BUS_URL, label: "도쿄 → 하쿠바 고속버스 →" },
            { href: NAGANO_BUS_URL, label: "나가노 → 하쿠바 버스 →" },
            { href: AIRPORT_BUS_URL, label: "나리타·하네다 → 하쿠바 셔틀 →" },
            { href: LUGGAGE_URL, label: "도시용 여행 가방을 공항으로 보내기 →" },
            { href: GORYU_URL, label: "고류·하쿠바 47 리프트권 + 장비 대여 →" },
            { href: RENTAL_URL, label: "하쿠바 스키 장비 대여 →" },
            { href: ESIM_URL, label: "일본 eSIM →" },
          ],
        },
        {
          label: "직행버스",
          title: "도쿄에서 하쿠바까지 직행버스가 있나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>네. 바스타 신주쿠에서 5시간 13분 걸립니다.</strong> 알피코·게이오 고속버스는 겨울(2026년 12월 5일~2027년 3월 31일)에 하루 최대 6편 운행하며 하쿠바 고류, 하쿠바초, 스노피크 랜드 스테이션, 핫포 버스터미널에 정차합니다. 7:35 버스는 12:48에 핫포에 도착합니다. 겨울 정액 요금은 월~목요일 ¥6,400, 금요일과 공휴일 전날 ¥6,800, 주말 ¥7,200, 성수기(12월 25일~1월 3일, 2월 11~14일, 2월 20~23일) ¥7,800이고, 웹으로 예약하면 ¥6,600부터 날짜에 따라 요금이 달라집니다. 23:05 야간버스(핫포 5:50 도착)는 ¥2,000 더 비싸며 <strong>스키와 스노보드를 실을 수 없습니다</strong>. 알피코는 미리 택배로 보내라고 안내합니다. 좌석은 1개월 전부터, 웹에서는 4:00부터 예약할 수 있습니다. 겨울에는 하쿠바 이와타케와 츠가이케까지 가지 않습니다(이 정류장은 봄~가을 시간표에만 있음). 겨울에{" "}
                <Link href="/ko/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>하쿠바 이와타케</Link>로 간다면 나가노 버스가 하쿠바 이와타케 마운틴 리조트에 정차합니다. 핫포에서 다른 스키장으로 가는 셔틀버스는{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>하쿠바 숙소 지역(영어)</Link>에 정리했습니다.
              </p>
              <p className={styles.bodyText} style={note}>
                최종 확인: {CHECKED}. {src(ALPICO_SHINJUKU_URL, "알피코, 신주쿠~하쿠바 고속버스")}, {src(ALPICO_BAGS_URL, "알피코, 스키와 스노보드")}.
              </p>
            </>
          ),
          ctas: [{ href: EXPRESS_BUS_URL, label: "도쿄·요코하마 → 하쿠바 고속버스 →" }],
        },
        {
          label: "철도 패스",
          title: "신칸센으로 하쿠바까지 갈 수 있나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>나가노까지만 갑니다.</strong> 하쿠바에는 신칸센역이 없습니다. 호쿠리쿠 신칸센으로 도쿄에서 나가노까지 약 80분(지정석 ¥8,250)이 걸리고, 남은 70분은 알피코 버스(¥3,500)로 갑니다. 하쿠바로 들어가는 JR 노선(오이토선)은 나가노가 아니라 마쓰모토에서 출발하기 때문에 신칸센에서는 버스로 갈아탑니다.
              </p>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
                JR 패스로 하쿠바까지 갈 수 있나요?
              </h3>
              <p className={styles.bodyText}>
                <strong>열차는 가능하고, 버스는 불가능합니다.</strong> JAPAN RAIL PASS와{" "}
                <Link href="/ko/guides/transport/jr-east-pass" style={linkStyle}>JR EAST PASS</Link>(연속 5일 ¥35,000) 모두 나가노까지의 호쿠리쿠 신칸센과 하쿠바역까지의 아즈사·JR 오이토선에 사용할 수 있으며, 하쿠바역에서 핫포오네까지는 노선버스로 5분입니다. 나가노 출발 알피코 버스(¥3,500)와 신주쿠 고속버스에는 두 패스 모두 사용할 수 없습니다. 도쿄~나가노 왕복은 e-티켓으로 ¥16,500이므로 이 왕복만으로는 패스가 더 저렴하지 않습니다. 같은 기간에{" "}
                <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>노자와 온천(영어)</Link>, 갈라유자와, 도호쿠 구간이 들어가면 패스가 더 저렴해집니다. 패스가 있으면 JR만으로 가는 아즈사 경로로 버스 요금을 아낄 수 있고, 패스가 없으면 신칸센과 버스가 더 빠릅니다.
              </p>
              <p className={styles.bodyText} style={note}>
                최종 확인: {CHECKED}. {src(EKI_PRICE_URL, "JR 동일본 e-티켓 요금")}; {src(HAPPO_TRAIN_URL, "핫포오네, 열차로 가는 법")}; JR EAST PASS 가격은 같은 날{" "}
                <Link href="/ko/guides/transport/jr-east-pass" style={{ color: "var(--text-muted)" }}>JR 동일본 패스 가이드</Link>에서 다시 확인했습니다.
              </p>
            </>
          ),
          ctas: [
            { href: EAST_PASS_URL, label: "JR EAST PASS(5일 또는 10일) →" },
            { href: JR_PASS_URL, label: "JAPAN RAIL PASS →" },
          ],
        },
        {
          label: "공항에서",
          title: "나리타나 하네다에서 하쿠바까지 어떻게 가나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>환승 없는 공항 버스를 타거나, 도쿄역을 거쳐 열차로 갑니다.</strong> 나가노 스노 셔틀은 하네다 10:15 → 하쿠바 밸리 16:00, ¥12,900(세금 별도)(12월 19일~3월 7일. 12월 26일부터 7:45·8:00 편, 1월 9일부터 21:15 편 추가), 나리타 9:30 → 16:10, ¥13,400(세금 별도)에 운행합니다. 운영사는 소요 시간을 5.5~6.5시간으로 안내하며, 중간 휴게소에 들르고 버스에 화장실은 없습니다. 착륙 후 출발까지 60~85분을 두라고 안내합니다. 열차로 간다면 핫포오네가 안내하는 나리타 출발 경로는 나리타 익스프레스로 도쿄까지(약 1시간), 이어서 나가노까지 신칸센, 그다음 특급버스입니다. 하네다에서는 먼저 모노레일로 하마마쓰초(15분), JR로 도쿄(5분)까지 가야 하므로, 도착한 날 스키 가방을 들고 두 번 환승합니다. 도쿄에서 먼저 1박한다면 도시용 여행 가방은 귀국편에 맞춰 공항으로 보낼 수 있습니다(
                <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>일본 수하물 배송(영어)</Link> 참고).
              </p>
              <p className={styles.bodyText} style={note}>
                최종 확인: {CHECKED}. {src(SNOW_SHUTTLE_URL, "나가노 스노 셔틀, 나리타·하네다 시간표")}; {src(HAPPO_TRAIN_URL, "핫포오네, 열차로 가는 법")}.
              </p>
            </>
          ),
          ctas: [{ href: AIRPORT_BUS_URL, label: "나리타·하네다 → 하쿠바 버스 →" }],
        },
        {
          label: "스키 가방",
          title: "버스에 스키를 실을 수 있나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>주간 버스는 가능하고, 야간버스는 불가능합니다.</strong> 알피코는 노선버스, 특급버스, 주간 고속버스에서 스키와 스노보드를 트렁크에 무료로 실어 줍니다. 나가노~하쿠바 버스와 신주쿠 주간 버스 모두 해당하며, 모든 보드와 스키에 커버를 씌워야 합니다. 야간 고속버스(신주쿠 23:05 편 포함)는 트렁크 공간이 부족해 스키와 스노보드를 실을 수 없으며, 알피코는 택배로 미리 보내라고 안내합니다. 신칸센과 아즈사의 경우 JR 동일본은 대형 수하물 공간을 예약받지 않으며, 선착순이고 스키 시즌에는 공간이 부족합니다.
              </p>
              <p className={styles.bodyText} style={note}>
                최종 확인: {CHECKED}. {src(ALPICO_BAGS_URL, "알피코, 수하물·스키·스노보드")}; {src(JRE_LUGGAGE_URL, "JR 동일본, 대형 수하물")}.
              </p>
            </>
          ),
          ctas: [
            { href: LUGGAGE_URL, label: "수하물 배송(도쿄 호텔 ⇔ 공항) →" },
            { href: RENTAL_URL, label: "하쿠바에서 스키 장비 대여하기 →" },
          ],
        },
        {
          label: "예약",
          title: "나가노~하쿠바 버스는 예약해야 하나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>겨울에는 예약해야 합니다.</strong> 2026년 12월 12일부터 2027년 3월 26일까지 나가노와 하쿠바 사이의 알피코 버스는 모두 예약제이며, 알피코는 예약이 없으면 탑승하지 못할 수 있다고 안내합니다. 예약은 2개월 전 4:00부터 시작해 첫 정류장 출발 30분 전에 마감됩니다. 직행버스는 70분, 다른 버스는 최대 2시간 5분이 걸리고 버스에 화장실은 없습니다. 요금은 하쿠바 고류, 하쿠바역, 핫포 버스터미널, 하쿠바 이와타케 마운틴 리조트까지 ¥3,500, 츠가이케까지 ¥3,800입니다. 어느 정류장을 예약할지는 숙소에 따라 다릅니다.{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>하쿠바 숙소 지역(영어)</Link>을 보세요. 리프트권과 패키지는{" "}
                <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>하쿠바 스키 투어(영어)</Link>에, 도착 후 날짜별 일정은 5일짜리{" "}
                <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>하쿠바 스키 일정(영어)</Link>에 있습니다. 갈라유자와, 나에바처럼 하쿠바보다 도쿄에서 가까운 스키장은{" "}
                <Link href="/guides/attractions/best-ski-resorts-japan" hrefLang="en" style={linkStyle}>일본 스키장 추천(영어)</Link> 비교표에 정리했습니다.
              </p>
              <p className={styles.bodyText} style={note}>
                최종 확인: {CHECKED}. {src(ALPICO_NAGANO_URL, "알피코, 나가노~하쿠바")}(겨울 시간표와 요금 PDF).
              </p>
            </>
          ),
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
                  나가노 → 하쿠바 버스 예약하기 →
                </KlookLink>
                <KlookLink href={HOTELS_URL} {...kBtn} className={styles.pickCta}>
                  하쿠바 호텔 →
                </KlookLink>
              </div>
              <HotelStayBlock city="hakuba" />
              <BookingEsimCard lead="하쿠바행 열차와 버스를 예약했다면, 일본에 도착하기 전에 모바일 데이터도 준비하세요." />
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "하쿠바에 도착한 뒤 필요한 것",
        intro: "버스로 하쿠바에 도착한 다음에는 리프트권과 장비 대여가 필요합니다.",
        tours: [
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "하쿠바 고류·하쿠바 47 리프트권＋장비 대여",
            desc: "서로 연결된 하쿠바 고류와 하쿠바 47 구역의 공통 리프트권에 스키 또는 스노보드 장비 세트가 포함됩니다",
          }),
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "하쿠바 스키·스노보드 렌털(1~7일)",
            desc: "이용 일수에 따라 요금이 정해지는 하쿠바 마을의 장비 대여 패키지로, 당일 아침 줄을 서지 않고 미리 예약할 수 있습니다",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "하쿠바 고속버스(도쿄·요코하마 ⇔ 하쿠바)",
            desc: "도쿄역(가지바시 주차장) 또는 요코하마와 하쿠바 스키장 정류장을 잇는 직행버스로, 야간버스도 선택할 수 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          하쿠바 밖의 스키 여행지는{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>노자와 온천 스키(영어)</Link>와{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>을 보세요. 스키 가방 외의 짐은{" "}
          <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>일본 수하물 배송(영어)</Link>에, JR 패스 가격은{" "}
          <Link href="/ko/guides/transport/jr-east-pass" style={linkStyle}>JR 동일본 패스</Link>에 정리했습니다.
        </p>
      }
      faq={[
        {
          q: "도쿄에서 하쿠바까지 어떻게 가나요?",
          a: `가장 빠른 방법은 호쿠리쿠 신칸센으로 도쿄에서 나가노까지(가가야키 약 80분, 지정석 ¥8,250) 간 뒤 나가노역 동쪽 출구에서 알피코 특급버스(직행 70분, ¥3,500, 겨울에는 예약제)를 타는 것입니다. 합계 ¥11,750, 최단 2시간 50분입니다. 가장 저렴한 방법은 바스타 신주쿠 출발 직행버스로 5시간 13분, ¥6,400부터입니다. 하네다나 나리타에서는 나가노 스노 셔틀 버스가 하쿠바까지 바로 가며 약 5시간 45분~6시간 40분, ¥12,900~¥13,400(세금 별도)입니다. ${CHECKED} 확인.`,
        },
        {
          q: "도쿄에서 하쿠바까지 직행버스가 있나요?",
          a: "네. 알피코·게이오 고속버스가 바스타 신주쿠에서 하쿠바 고류, 하쿠바초, 스노피크 랜드 스테이션, 핫포 버스터미널까지 5시간 13분에 운행하며, 겨울(2026년 12월 5일~2027년 3월 31일)에는 하루 최대 6편입니다. 겨울 요금은 월~목요일 ¥6,400, 금요일 ¥6,800, 주말 ¥7,200, 성수기 ¥7,800이고, 23:05 야간버스는 ¥2,000 더 비싸며 스키와 스노보드를 실을 수 없습니다. 예약제이며 1개월 전부터 예약할 수 있습니다. 겨울에는 하쿠바 이와타케와 츠가이케에 정차하지 않습니다.",
        },
        {
          q: "신칸센으로 하쿠바까지 갈 수 있나요?",
          a: "끝까지는 갈 수 없습니다. 호쿠리쿠 신칸센은 나가노에 정차하며(도쿄에서 약 80분, 지정석 ¥8,250), 하쿠바에는 신칸센역이 없어 마지막 70분은 알피코 버스(¥3,500)로 갑니다. JAPAN RAIL PASS와 JR EAST PASS(5일 ¥35,000)는 신칸센과 하쿠바역까지의 아즈사·오이토선에 사용할 수 있지만 버스에는 사용할 수 없습니다.",
        },
        {
          q: "나리타나 하네다에서 하쿠바까지 어떻게 가나요?",
          a: "나가노 스노 셔틀 버스를 타면 환승 없이 갑니다. 하네다 10:15 → 하쿠바 16:00, ¥12,900(세금 별도), 나리타 9:30 → 16:10, ¥13,400(세금 별도)이며 12월 19일부터 3월 7일까지 운행합니다. 열차로는 나리타 익스프레스로 도쿄까지(약 1시간) 또는 하네다에서 모노레일과 JR로(약 20분) 간 뒤 신칸센과 알피코 버스를 탑니다.",
        },
        {
          q: "하쿠바행 버스에 스키를 실을 수 있나요?",
          a: "주간 버스는 가능하고, 야간버스는 불가능합니다. 알피코는 노선버스, 특급버스, 주간 고속버스에서 스키와 스노보드를 트렁크에 무료로 실어 주며 커버가 필요합니다. 야간 고속버스(신주쿠 23:05 편 포함)에는 실을 수 없으며, 택배로 미리 보내라고 안내합니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "하쿠바 숙소 지역(영어)" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "하쿠바 스키 투어(영어)" },
        { href: "/ko/guides/attractions/hakuba-happo-one-lift-ticket", title: "하쿠바 핫포오네 리프트권 2026-27: 1일 ¥9,800" },
        { href: "/ko/guides/attractions/hakuba-goryu-47-lift-ticket", title: "하쿠바 고류·47 리프트권 2026-27" },
        { href: "/ko/guides/attractions/hakuba-iwatake-lift-ticket", title: "하쿠바 이와타케 리프트권" },
        { href: "/ko/guides/transport/jr-east-pass", title: "JR 동일본 패스" },
        { href: "/guides/transport/japan-luggage-delivery", title: "일본 수하물 배송(영어)" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "노자와 온천 스키(영어)" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "일본 스키 여행 일정(영어)" },
      ]}
      banner={{
        title: "나가노까지 열차, 스키장까지 버스",
        desc: "열차가 정해지면 바로 버스를 예약하세요. 나가노 출발 겨울 버스는 모두 예약제입니다.",
        label: "도쿄 → 나가노 승차권 →",
      }}
    />
  );
}
