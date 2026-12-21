import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hokurikuArchPass,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoLineBusTicket,
  shirakawagoLightUpTakayamaDayTour,
  takayamaShirakawagoOneDayBusTour,
} from "../../../../lib/klook-links";
import { jrTakayamaHokurikuAreaPass, takayamaShirakawagoHighwayBusTicket } from "../../../../lib/klook-links-a35";

// Korean edition of /guides/transport/shirakawa-go-bus, as of 2026-12-22 (task jtk-20261222-TR02).
// Same answer, stats, verdict, five sections (two tables), CTAs, same-day cards, links, five FAQ, related
// cards and banner as the English page, in the same order. Every fare, time, date and source is the English
// page's (Nohi Bus, Hokutetsu and light-up pages read 8 Dec 2026); nothing added and no first-hand claims.
// Title term: 시라카와고 버스 예약, with 가나자와, 다카야마, 시간표 and 요금 (task search terms). Company names
// as on the Korean shirakawago-winter-light-up page: 노히버스, 호쿠리쿠 철도 (Hokutetsu), 메이테쓰.
// "Non-reserved" runs are 예약 없이 타는 버스(선착순), not JR 자유석; lights are 야간 조명.
// Klook ad id: the spare list in data/klook-adids.json was empty on 22 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/shirakawa-go-bus";
const CHECKED_ISO = "2026-12-08";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const HOKUTETSU = "https://www.hokutetsu.co.jp/highway-bus/takayama/";
const HOKUTETSU_NAGOYA = "https://www.hokutetsu.co.jp/highway-bus/shirakawa/";
const DEC_TIMETABLE = "https://www.nouhibus.co.jp/261020-2/";
const LIGHTUP_NOHI = "https://www.nouhibus.co.jp/shirakawa_lightup_2027en/";
const LIGHTUP_HOKUTETSU = "https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/";
const JRPASS = "https://japanrailpass.net/en/about_jrp/route/";

const BUS_URL = klookFor(takayamaShirakawagoHighwayBusTicket.url, LOCALE);
const LINE_URL = klookFor(shirakawagoLineBusTicket.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const TAKAYAMA_TOUR_URL = klookFor(takayamaShirakawagoOneDayBusTour.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const LIGHTUP_TOUR_URL = klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const bookCtas = [
  { href: BUS_URL, label: "클룩에서 다카야마–시라카와고 예약제 버스 보기 →" },
  { href: LINE_URL, label: "클룩에서 예약 없이 타는 시라카와고선 승차권 보기 →" },
  { href: KANAZAWA_TOUR_URL, label: "클룩에서 가나자와 출발 시라카와고 투어 보기 →" },
  { href: TAKAYAMA_TOUR_URL, label: "클룩에서 다카야마 출발 시라카와고 투어 보기 →" },
  { href: TAKAYAMA_PASS_URL, label: "다카야마 호쿠리쿠 지역 관광 패스(버스 포함) →" },
  { href: ARCH_URL, label: "호쿠리쿠 아치 패스(도쿄–가나자와 열차) →" },
  { href: ESIM_URL, label: "클룩에서 일본 eSIM 보기 →" },
];

export default function KoShirakawaGoBusPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="시라카와고 버스"
      title="시라카와고 버스 예약 2026: 가나자와·다카야마 시간표와 요금"
      description="시라카와고 버스 예약: 가나자와에서 ¥2,900, 75~85분, 하루 11편, 전 편 예약제. 다카야마에서 ¥2,900, 약 50분. 예약 방법, JR 패스, 야간 조명 버스."
      h1="시라카와고 버스 예약 2026: 가나자와·다카야마 시간표와 요금"
      subtitle="가나자와와 다카야마에서 시라카와고로 가는 고속버스의 2026년 12월 1일부터 적용되는 요금, 소요 시간, 하루 운행 편수, 예약 방법, 그리고 2027년 1월 야간 조명 행사일 저녁에 달라지는 점을 정리했습니다."
      badges={[`${CHECKED} 확인`, "가나자와·다카야마에서 ¥2,900", "가나자와 버스: 전 편 예약제"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            시라카와고 가는 법 중 가나자와 출발 버스는 <strong>편도 ¥2,900, 75~85분</strong>이며 하루 11편 운행하고, 모든 좌석을 미리 예약해야 합니다. 다카야마 출발 버스도{" "}
            <strong>¥2,900, 약 50분</strong>이며 하루 16왕복 운행합니다. 일부 편은 예약이 필요하고, 나머지는 예약 없이 타는 버스(선착순)입니다.
          </p>
          <p className={styles.bodyText}>
            겨울에는 눈과 마을 주차장에 들어가려는 차량 대기 때문에 버스가 2시간 이상 늦어질 수 있습니다. 야간 조명 행사일(2027년 1월 11, 17, 24, 31일)에는 마을에서 출발하는 막차가 17:30~17:55로 야간 조명이 끝나는 19:30보다 이르므로, 돌아올 때는 야간 조명 버스를 이용하세요.{" "}
            {CHECKED}에 <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>노히버스</a>와{" "}
            <a href={HOKUTETSU} target="_blank" rel="noopener" style={linkStyle}>호쿠리쿠 철도</a> 공식 사이트에서 확인했습니다.
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "클룩에서 다카야마–시라카와고 버스 보기 →" }}
      stats={[
        { label: "가나자와 ⇄ 시라카와고", value: "¥2,900, 75~85분" },
        { label: "다카야마 ⇄ 시라카와고", value: "¥2,900, 약 50분" },
        { label: "버스 편수(가나자와)", value: "하루 11편, 전 편 예약제" },
        { label: "마을에서 출발하는 막차", value: "다카야마행 17:30, 가나자와행 17:55" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 가나자와에서 출발한다면 Japan Bus Online이나 호쿠리쿠 철도에서 최대 1개월 전부터 좌석을 예약하세요. 다카야마에서 출발한다면 예약제 편을 예약하거나, 모바일 승차권으로 예약 없이 타는 편(선착순)을 이용하세요. 야간 조명 행사에 가려면 노선버스 대신 야간 조명 버스나 투어를 예약하세요.
        </>
      }
      sections={[
        {
          label: "시간표·요금",
          title: "가나자와에서 시라카와고까지 버스로 어떻게 가나요?",
          stay22: "takayama",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              가나자와역 서쪽 출구(4번 승차장)에서 고속버스를 타세요. 편도 ¥2,900, 75~85분이며 첫차는 8:00, 마지막 출발은 16:00입니다. 다카야마선은 호쿠리쿠 철도와 노히버스가 하루 9편, 나고야선은 호쿠리쿠 철도와 메이테쓰가 2편을 더 운행하며, 모두 예약제입니다.
            </p>
          ),
          table: {
            head: ["노선(편도)", "성인 요금", "소요 시간", "하루 편수", "예약 방법"],
            rows: [
              ["요약: 가나자와 또는 다카야마 → 시라카와고", "¥2,900", "75~85분 / 약 50분", "11 / 16", "가나자와: 예약 필수, 다카야마: 일부 편 예약제"],
              ["가나자와역 → 시라카와고", "¥2,900", "75~85분", "11편(8:00~16:00)", "예약제: Japan Bus Online, 호쿠리쿠 철도 웹사이트 또는 076-234-0123"],
              ["시라카와고 → 가나자와역", "¥2,900", "75~85분", "11편(막차 17:55)", "예약제, 1개월 전부터"],
              ["다카야마 노히버스센터 → 시라카와고", "¥2,900", "약 50분", "16왕복", "예약제 편은 온라인, 예약 없이 타는 편은 노히버스 모바일 승차권 또는 클룩"],
              ["시라카와고 → 다카야마", "¥2,900", "약 50~70분", "막차 17:30(18:35 도착)", "위와 같음"],
              ["다카야마 → 가나자와(직행, 2026년 12월 1일 신설)", "¥4,400", "2시간(9:10 → 11:10)", "방향별 1편", "예약제, 시라카와고에 정차하지 않음"],
              ["시라카와고 → 도야마 / 다카오카", "¥2,400 / ¥2,200", "시간표 참고", "3 / 5", "대부분 예약제"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "노히버스 시간표와 요금")},{" "}
                {ext(DEC_TIMETABLE, "노히버스 2026년 12월 1일 시간표 변경")},{" "}
                {ext(HOKUTETSU, "호쿠리쿠 철도 시라카와고–다카야마선")},{" "}
                {ext(HOKUTETSU_NAGOYA, "호쿠리쿠 철도 시라카와고–나고야선")}. 노히버스는 2026년 12월 1일부터 가나자와–시라카와고 요금을 ¥2,900으로 올렸으며, 호쿠리쿠 철도의 요금표에는 아직 ¥2,800으로 나와 있습니다. 6세 미만 어린이는 좌석을 쓰지 않으면 무료입니다(성인 1명당 1명).
              </>
            ),
          },
        },
        {
          label: "예약",
          title: "시라카와고 버스는 예약해야 하나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                가나자와에서 출발한다면 예약해야 합니다. 가나자와와 시라카와고 사이의 모든 버스는 좌석 지정제이며, 탑승일 1개월 전 같은 날짜부터 예약을 받습니다.{" "}
                <a href="https://www.japanbusonline.com/" target="_blank" rel="noopener" style={linkStyle}>Japan Bus Online</a>
                (노히버스가 안내하는 영어 예약 사이트이며, 호쿠리쿠 철도는 일본어판인 発車オーライネット(Hassha Orai Net)를 안내)에서 예약하거나 호쿠리쿠 철도에 전화(076-234-0123, 8:00~18:00)로 예약하세요. 결제 기한까지 결제하지 않은 예약은 자동으로 취소됩니다.
              </p>
              <p className={styles.bodyText}>
                다카야마에서 출발한다면 시간표에 R로 표시된 편만 예약이 필요하고, 나머지는 예약 없이 타는 버스(선착순)이며 노히버스가 이 편들의 모바일 승차권을 제공합니다. 클룩에서는 예약제 고속버스 좌석과 예약 없이 타는 시라카와고선 승차권을 모두 구매할 수 있습니다. 다카야마 호쿠리쿠 지역 관광 패스로 이 버스들을 탈 수 있지만, 예약제 편은 따로 좌석을 예약해야 합니다.
              </p>
            </>
          ),
          ctas: bookCtas,
        },
        {
          label: "JR 패스",
          title: "다카야마–시라카와고 버스에 JR 패스를 사용할 수 있나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                아니요. 전국용 JR 패스는 JR 일반 노선버스에만 사용할 수 있고 고속버스에는 사용할 수 없으며, 시라카와고 버스는 노히버스, 호쿠리쿠 철도 등 JR이 아닌 회사가 운행하므로 편도 ¥2,900을 내야 합니다. 호쿠리쿠 아치 패스도 열차에만 사용할 수 있고,{" "}
                <Link href="/ko/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>간사이 호쿠리쿠 패스</Link>도 마찬가지여서 오사카나 교토에서 가나자와까지는 갈 수 있지만 버스는 탈 수 없습니다. 버스가 포함된 패스는{" "}
                <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>다카야마 호쿠리쿠 지역 관광 패스(영어)</Link>
                (5일 ¥19,800)이며, 다카야마, 시라카와고, 가나자와, 도야마 사이의 버스에 사용할 수 있습니다.
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                최종 확인: {CHECKED_ISO}. 출처: {ext(JRPASS, "JAPAN RAIL PASS 이용 범위")}.
              </p>
            </>
          ),
        },
        {
          label: "야간 조명 2027",
          title: "겨울 야간 조명 행사에는 버스와 투어 중 무엇을 이용해야 하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              야간 조명 버스나 투어를 이용하세요. 2027년 1월 11, 17, 24, 31일 야간 조명 행사는 17:30~19:30에 열리며 사전 입장권이 필요합니다. 노선버스 증편은 발표되지 않았고, 노히버스는 행사가 끝난 뒤 다카야마로 돌아가는 노선버스가 없다고 안내합니다.
            </p>
          ),
          table: {
            head: ["방법(야간 조명 행사일)", "가격", "시간", "예약"],
            rows: [
              ["요약: 야간 조명 버스나 투어 예약", "¥13,000부터(다카야마)", "당일 밤 귀가", "온라인, 좌석 한정"],
              ["노히버스 다카야마 출발 야간 조명 버스(A / C / 전망대 포함 B)", "¥13,000 / ¥14,000 / ¥16,000", "14:40~15:40 출발, 20:20~20:45 귀착", "웹사이트에서만, 1회 최대 6명, 취소 대기 접수 없음"],
              ["호쿠리쿠 철도 가나자와 출발 야간 조명 버스(전망대 입장권 포함)", "¥18,500(어린이 ¥16,500)", "14:30 → 21:50, 마을 체류 3시간 20분", "웹 또는 전화, 1회 최대 4명"],
              ["노선버스(낮 방문만)", "¥2,900", "막차 17:30(다카야마행), 17:55(가나자와행)", "야간 조명이 끝나기 전에 출발, 행사 입장 불가"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(LIGHTUP_NOHI, "노히버스 야간 조명 버스 2027")},{" "}
                {ext(LIGHTUP_HOKUTETSU, "호쿠리쿠 철도 야간 조명 버스 2027")}. 2026년 10월 13일~11월 2일에 판매가 시작되었으며, 취소된 좌석은 예약 페이지에 다시 나옵니다.
              </>
            ),
          },
          ctas: [
            { href: LIGHTUP_TOUR_URL, label: "클룩에서 다카야마 출발 야간 조명 버스 투어 보기 →" },
            { href: ESIM_URL, label: "클룩에서 일본 eSIM 보기 →" },
          ],
        },
        {
          label: "겨울",
          title: "시라카와고 버스는 겨울에도 운행하나요?",
          body: (
            <p className={styles.bodyText}>
              네, 겨울 내내 같은 시간표로 운행합니다. 노히버스는 눈, 고속도로 통행 금지, 마을 주차장에 들어가려는 차량 대기 때문에 도착과 출발이 모두 2시간 이상 늦어질 수 있다고 안내하므로, 열차나 다른 버스로 갈아탈 계획이라면 시간 여유를 두세요. 12월 29일부터 1월 3일까지는 주말 시간표로 운행하며, 고카야마 스가누마 정류장에는 4월부터 11월까지만 정차합니다.
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "같은 여행: 다카야마, 시라카와고, 가나자와",
        intro: "가이드 투어는 한 번의 예약으로 이 경로를 모두 다니고, 야간 조명 투어는 당일 밤에 돌아옵니다.",
        tours: [
          withKlookLocale(takayamaShirakawagoOneDayBusTour, LOCALE, {
            title: "다카야마 출발 다카야마·시라카와고 당일 버스 투어",
            desc: "클룩의 또 다른 다카야마 출발 투어로, 고카야마를 거치지 않고 마을과 옛 시가지를 하루에 둘러봅니다",
          }),
          withKlookLocale(shirakawagoLightUpTakayamaDayTour, LOCALE, {
            title: "다카야마 출발 시라카와고 야간 조명 당일 버스 투어",
            desc: "겨울 야간 조명 행사일 투어로, 상품 페이지 기준 5~5.5시간이며 야외 박물관 입장과 오기마치 성터 전망대 중 하나를 고를 수 있습니다",
          }),
          withKlookLocale(jrTakayamaHokurikuAreaPass, LOCALE, {
            title: "JR 다카야마 호쿠리쿠 지역 관광 패스(5일)",
            desc: "오사카나 나고야에서 다카야마, 시라카와고, 가나자와, 도야마까지 5일간 이용하며, 시라카와고를 지나는 노히버스와 세계유산 버스가 포함됩니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          여행의 나머지 일정은{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>다카야마와 시라카와고 투어 가이드(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>시라카와고 야간 조명 2027 가이드</Link>,{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>가나자와 2일 여행 일정(영어)</Link>,{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>다카야마 호쿠리쿠 지역 관광 패스(영어)</Link>를 보세요.
          다카야마 일정에 버스를 넣으려면{" "}
          <Link href="/guides/attractions/takayama-3-day-itinerary" hrefLang="en" style={linkStyle}>다카야마 3일 여행 일정(영어)</Link>에서 2일째 시라카와고, 3일째 가나자와나 나고야로 이동하는 시간별 계획을 보세요. 겨울에 도쿄에서 오사카로 가는 길에 가나자와에서 출발한다면{" "}
          <Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en" style={linkStyle}>가나자와와 시라카와고 겨울 5일 여행 일정(영어)</Link>이 3일째에 이 버스를 넣었습니다.
          다른 날 북알프스에 가려면{" "}
          <Link href="/guides/attractions/shinhotaka-ropeway-tickets" hrefLang="en" style={linkStyle}>신호타카 로프웨이(영어)</Link>가 성인 왕복 ¥3,800이며 30분 간격으로 운행합니다.
        </p>
      }
      faq={[
        {
          q: "가나자와에서 시라카와고까지 버스로 어떻게 가나요?",
          a: `가나자와역 서쪽 출구에서 출발하는 고속버스를 타세요. 편도 ¥2,900(2026년 12월 1일부터 노히버스 요금), 75~85분이며 8:00~16:00에 하루 11편 출발합니다. 모든 좌석이 예약제입니다. ${CHECKED} 확인.`,
        },
        {
          q: "시라카와고 버스는 예약해야 하나요?",
          a: "가나자와에서 출발한다면 예약해야 합니다. 모든 버스가 예약제이며, Japan Bus Online이나 호쿠리쿠 철도 전화로 1개월 전부터 예약할 수 있습니다. 다카야마에서 출발한다면 R로 표시된 편만 예약이 필요하고, 나머지는 예약 없이 타는 버스(선착순)입니다.",
        },
        {
          q: "다카야마에서 시라카와고까지 버스 요금은 얼마인가요?",
          a: "2026년 12월 1일부터 편도 ¥2,900이며 약 50분 걸리고 하루 16왕복 운행합니다. 다카야마–가나자와는 ¥4,400입니다.",
        },
        {
          q: "다카야마–시라카와고 버스에 JR 패스를 사용할 수 있나요?",
          a: "아니요. JR 패스는 JR 일반 노선버스에만 사용할 수 있고, 시라카와고 버스는 노히버스, 호쿠리쿠 철도 등 JR이 아닌 회사가 운행합니다. 다카야마 호쿠리쿠 지역 관광 패스에는 이 버스들이 포함됩니다.",
        },
        {
          q: "시라카와고 야간 조명 행사에 노선버스로 갈 수 있나요?",
          a: "저녁 행사에는 갈 수 없습니다. 마을에서 출발하는 막차는 17:30(다카야마행)과 17:55(가나자와행)로 야간 조명이 끝나는 19:30보다 이르고, 입장에는 사전 입장권이 필요합니다. 다카야마나 가나자와에서 출발하는 야간 조명 버스나 야간 조명 투어를 예약하세요.",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "다카야마와 시라카와고 투어(영어)" },
        { href: "/ko/guides/attractions/shirakawago-winter-light-up", title: "시라카와고 라이트업 2027: 날짜, 예약, 투어" },
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "가나자와 2일 여행 일정(영어)" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "다카야마 호쿠리쿠 지역 관광 패스(영어)" },
      ]}
      banner={{
        title: "다카야마에서 시라카와고까지",
        desc: "고속버스 예약제 좌석, 편도.",
        label: "시라카와고 버스 승차권 보기 →",
      }}
    />
  );
}
