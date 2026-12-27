import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrHokkaidoRailPass, klookEsim } from "../../../../lib/klook-links";
import { lakeShikotsuTomamuIceVillageDayTour } from "../../../../lib/klook-links-winter-hokkaido";
import { tomamuHotelsUrl, tomamuSkiBusLiftTicket } from "../../../../lib/klook-links-a43";
import { tomamuResortShuttleBus, tomamuTheTowerHotelUrl } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/attractions/tomamu-ice-village) as of 2026-12-21 (task
// jtk-20261221-TR01): same answer, stats, four sections, three tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// snowtomamu.jp, hoshinoresorts.com and jrhokkaido.co.jp on 9 Dec 2026; nothing is added. Title term:
// 도마무 아이스 빌리지 (Naver / Google Korea), with 토마무 once in the description (Korean media and Hoshino
// Resorts' Korean site). 도마무 as on /ko/guides/attractions/hokkaido-winter-tours. Klook keeps aid=119070
// (no spare ad id on 21 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tomamu-ice-village";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const OFFICIAL = "https://www.snowtomamu.jp/winter/en/icevillage/";
const ACCESS = "https://www.snowtomamu.jp/winter/en/access/";
const HOTEL_ACCESS = "https://hoshinoresorts.com/en/hotels/tomamuthetower/access/";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_TOMAMU_PDF = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/tomamu_202504_en.pdf";
const BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const DAY_TOUR_URL = klookFor(lakeShikotsuTomamuIceVillageDayTour.url, LOCALE);
const TOWER_URL = klookFor(tomamuTheTowerHotelUrl, LOCALE);
const HOTELS_URL = klookFor(tomamuHotelsUrl, LOCALE);
const SHUTTLE_URL = klookFor(tomamuResortShuttleBus.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(tomamuSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KoTomamuIceVillagePage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="도마무 아이스 빌리지"
      title="도마무 아이스 빌리지 2026-27: 운영 기간·시간·가는 법"
      description="도마무 아이스 빌리지(토마무) 2026-27: 12월 20일~3월 10일, 17:00~22:00 운영. 당일 방문객 ¥600, 리조트 호텔 투숙객 무료. 삿포로에서 JR로 약 100분."
      h1={<>도마무 아이스 빌리지 2026-27: <br />운영 기간·시간·가는 법</>}
      subtitle="호시노 리조트 도마무에서 겨울밤에만 운영되는 얼음 마을의 운영 기간, 투숙객이 아닌 방문객의 입장료, 마을 안의 시설, 삿포로·신치토세 공항에서 가는 열차와 버스를 정리했습니다."
      badges={[`${CHECKED} 확인`, "12월 20일~3월 10일", "¥600 · 17:00~22:00"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            호시노 리조트 도마무의 <strong>도마무 아이스 빌리지</strong>는 <strong>2026년 12월 20일부터 2027년 3월 10일까지</strong>(예정) 매일 저녁 <strong>17:00~22:00</strong>에 운영하며, 최종 입장은 21:30입니다. 당일 방문객도 입장할 수 있으며 입장료는 <strong>¥600</strong>(7세 이상)입니다. 도마무 더 타워와 리조나레 도마무 투숙객은 일부 플랜을 제외하고 무료로 입장할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            삿포로에서는 특급 도카치 또는 오조라를 타면 도마무역까지 <strong>약 100분</strong>(¥5,880, 전 좌석 지정석)이 걸립니다. 신치토세 공항에서는 미나미치토세역에서 환승해 약 90분(¥4,230)이 걸립니다. 도마무역에서는 모든 열차 시각에 맞춰 무료 셔틀버스가 운행하며, 호텔까지 5분 정도 걸립니다. 호시노 리조트와 JR 홋카이도 정보를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: DAY_TOUR_URL, label: "클룩에서 삿포로 출발 아이스 빌리지 당일 투어 보기 →" }}
      stats={[
        { label: "운영 기간", value: "2026년 12월 20일~2027년 3월 10일" },
        { label: "운영 시간", value: "17:00~22:00(최종 입장 21:30)" },
        { label: "당일 방문객", value: "¥600(7세 이상)" },
        { label: "삿포로에서", value: "JR 약 100분, ¥5,880" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 가능하면 리조트에서 1박하세요. 호텔 투숙객은 무료로 입장할 수 있고, 도마무에서 삿포로로 가는 버스 막차는 아이스 빌리지가 문을 열기 전인 15:50에 출발합니다. 삿포로에서 저녁 시간만 다녀온다면 왕복 모두 열차를 이용하고, 돌아오는 승차권은 출발 전에 미리 사 두세요(도마무역에는 매표소가 없습니다). 아이스 빌리지에서 끝나는 당일 투어를 예약하는 방법도 있습니다.
        </>
      }
      sections={[
        {
          label: "운영 기간·시간",
          title: "도마무 아이스 빌리지는 언제 운영하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>2026년 12월 20일부터 2027년 3월 10일까지 매일 저녁 17:00~22:00에 운영합니다.</strong> 운영 기간은 예정되어 있으며, 얼음 돔이 완성되는 대로 하나씩 개장하므로 얼음 호텔(Ice Hotel)과 얼음 교회(Ice Chapel)는 1월 20일부터 운영합니다. 호시노 리조트는 방문 당일의 운영 여부를 프런트 데스크 또는 도마무 컨시어지에서 확인하도록 안내하고 있습니다.
            </p>
          ),
          table: {
            head: ["항목", "2026-27"],
            rows: [
              ["결론", "2026년 12월 20일~2027년 3월 10일, 17:00~22:00, ¥600(리조트 호텔 투숙객 무료)"],
              ["운영 기간", "2026년 12월 20일~2027년 3월 10일(예정)"],
              ["운영 시간", "17:00~22:00, 최종 입장 21:30"],
              ["입장료", "¥600, 7세 이상, 세금 포함"],
              ["호텔 투숙객", "도마무 더 타워·리조나레 도마무 투숙객 무료(일부 플랜 제외)"],
              ["얼음 호텔 / 얼음 교회", "2027년 1월 20일부터(각각 2월 20일 / 2월 14일까지)"],
            ],
            note: (
              <>
                {CHECKED} 확인. {src(OFFICIAL, "호시노 리조트 도마무, 아이스 빌리지")}.
              </>
            ),
          },
          ctas: [
            { href: DAY_TOUR_URL, label: "시코쓰호·아이스 빌리지 당일 투어 →" },
          ],
        },
        {
          label: "당일 방문",
          title: "호텔 투숙객이 아니어도 도마무 아이스 빌리지에 갈 수 있나요?",
          stay22: "tomamu",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>네, ¥600을 내면 입장할 수 있습니다. 호시노 리조트는 숙박객과 당일 방문객 모두 이용할 수 있다고 안내합니다.</strong> 7세 미만 어린이는 무료입니다. 도마무 더 타워와 리조나레 도마무 투숙객은 입장료가 없으므로(일부 플랜 제외) 리조트에서 1박하는 것이 가장 간단한 방법입니다. 아이스 빌리지는 17:00에 문을 열고, 삿포로로 가는 리조트 라이너 막차는 15:50에 출발합니다. 리조트에서 1박하면 다음 날 아침 도마무 스키장까지 걸어서 갈 수 있고, 호텔 투숙객은 리프트권이 ¥500 저렴합니다(
                <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>도마무 스키장 리프트권(영어)</Link>).
              </p>
            </>
          ),
          ctas: [
            { href: TOWER_URL, label: "클룩에서 도마무 더 타워 예약하기 →" },
            { href: HOTELS_URL, label: "클룩에서 도마무 호텔 전체 보기 →" },
          ],
        },
        {
          label: "교통",
          title: "삿포로나 신치토세 공항에서 도마무까지 어떻게 가나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>특급 도카치 또는 오조라를 타면 삿포로에서 약 100분, 공항에서 약 90분이 걸립니다.</strong> 전 좌석 지정석이고 도마무역에는 매표소가 없으므로, 돌아오는 승차권은 출발 전에 사 두세요(JR-EAST Train Reservation, 역 직원이 근무하는 역, 또는 도마무 더 타워에 있는 현금 결제가 불가능한 자동발매기). 리조트 라이너 버스는 짐과 스키 장비를 싣고 환승 없이 이동할 수 있는 교통편이지만, 전날 18:00까지 예약해야 하며 운행일 9일 전까지 예약자가 없는 편은 운행하지 않습니다.
            </p>
          ),
          table: {
            head: ["출발지", "교통수단", "소요 시간", "요금(성인, 편도)"],
            rows: [
              ["결론: 삿포로", "JR 도카치 / 오조라, 직행", "약 100분", "¥5,880(지정석)"],
              ["신치토세 공항", "JR(미나미치토세역에서 환승)", "약 90분", "¥4,230(지정석)"],
              ["삿포로(뉴오타니 인)", "리조트 라이너 버스, 예약제", "7:50 → 10:50 / 10:55", "¥7,000"],
              ["신치토세 공항", "리조트 라이너 버스, 예약제", "10:00 → 12:05", "¥6,000"],
              ["후라노", "파우더 벨트 라이너 버스, 예약제", "매일, 12월 2일~3월 30일", "¥5,500"],
              ["도마무역 → 호텔", "무료 셔틀, 모든 열차 시각에 맞춰 운행", "약 5분", "무료"],
            ],
            note: (
              <>
                {CHECKED} 확인. {src(HOTEL_ACCESS, "도마무 더 타워, 교통 안내")};{" "}
                {src(ACCESS, "호시노 리조트 도마무, 교통 안내")}; {src(JRH_FARE_URL, "JR 홋카이도, 운임표")}(삿포로
                ¥5,880); {src(JRH_TOMAMU_PDF, "JR 홋카이도, 도마무역 안내")}(공항 ¥4,230);{" "}
                {src(BUS_URL, "2026-27 겨울 리조트 라이너")}.
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "삿포로 ⇔ 도마무 셔틀버스 →" },
            { href: RAIL_PASS_URL, label: "홋카이도 레일패스(도마무 이용 가능) →" },
            { href: ESIM_URL, label: "일본 eSIM →" },
          ],
        },
        {
          label: "시설",
          title: "아이스 빌리지 안에는 무엇이 있나요(얼음 호텔, 얼음 바)?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>얼음 마을 안에는 10여 개의 얼음 돔과 체험 시설이 있습니다. 얼음 바, 실제로 묵을 수 있는 얼음 호텔, 얼음 교회, 아이스링크, 얼음 미끄럼틀 등입니다.</strong> 입장료에는 마을 산책과 얼음 미끄럼틀 이용이 포함되며, 정해진 시간대에 얼음 호텔과 얼음 교회 내부를 관람할 수 있습니다. 음료, 식사, 스케이트 대여, 숙박은 별도 요금입니다.
            </p>
          ),
          table: {
            head: ["시설", "운영 기간(2026-27)", "요금 / 시간"],
            rows: [
              ["결론: 미리 계획할 곳은 얼음 바와 얼음 호텔 두 곳", "바 12월 20일부터, 호텔 1월 20일~2월 20일", "음료 ¥1,500부터, 호텔 1인 1박 ¥28,000"],
              ["얼음 바", "2026년 12월 20일부터", "얼음 잔에 담긴 음료 ¥1,500부터, 17:00~22:00"],
              ["얼음 호텔(숙박)", "2027년 1월 20일~2월 20일", "1인 ¥28,000, 21:40~8:00, 무료 관람 17:00~17:20, 18:20~19:20, 20:20~21:00"],
              ["얼음 호텔 내 애프터눈 티", "2027년 1월 20일~2월 20일", "1인 ¥7,500, 예약제, 17:30 또는 19:30"],
              ["얼음 교회", "2027년 1월 20일~2월 14일", "관람 20:30~21:55, 무료 콘서트 20:00~20:15"],
              ["아이스 레스토랑", "2026년 12월 20일부터", "아이스버그 부야베스, 아이스 치즈 퐁뒤 ¥1,500"],
              ["아이스링크", "운영 기간 중", "스케이트 대여료 ¥1,000"],
              ["얼음 미끄럼틀, 아이스 키즈 돔, 아이스 뮤지엄, 아이스 우체국", "2026년 12월 20일부터", "입장료에 포함 / 엽서는 ¥250부터"],
            ],
            note: (
              <>
                {CHECKED} 확인. {src(OFFICIAL, "호시노 리조트 도마무, 아이스 빌리지")}. 아이스 스위츠 숍, 사진 스튜디오, 의상
                부티크는 12월 30일부터 운영합니다.
              </>
            ),
          },
          ctas: [
            { href: HOTELS_URL, label: "도마무에서 숙박하기(무료 입장) →" },
            { href: SKI_BUS_URL, label: "삿포로-도마무 스키 버스 + 리프트권 →" },
          ],
        },
      ]}
      sameDay={{
        heading: "아이스 빌리지와 함께 예약하기",
        intro: "아이스 빌리지에서 끝나는 당일 투어, 스키 장비를 싣고 갈 수 있는 버스, 열차에 사용할 수 있는 패스입니다.",
        tours: [
          withKlookLocale(lakeShikotsuTomamuIceVillageDayTour, LOCALE, {
            title: "시코쓰호 얼음 축제 & 도마무 아이스 빌리지 당일 투어",
            desc: "삿포로에서 출발해 10시간 동안 얼음 축제와 호시노 리조트 도마무의 아이스 빌리지를 함께 둘러봅니다. 축제 입장료는 요금에 포함되지 않습니다",
          }),
          withKlookLocale(tomamuSkiBusLiftTicket, LOCALE, {
            title: "삿포로-도마무 스키 버스와 리프트권",
            desc: "삿포로와 호시노 리조트 도마무를 왕복하는 스키 버스로, 1일 리프트권은 버스 안에서 받습니다",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR 홋카이도 레일패스",
            desc: "JR 홋카이도 레일패스(Hokkaido Rail Pass, 연속 사용형과 플렉시블형). 신치토세로 입국해 혼슈로 내려가지 않고 홋카이도 안에서 이동하는 여행이라면 가격을 비교해 볼 만한 패스입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          같은 여행에서 스키도 탄다면{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>도마무 리프트권 가격(영어)</Link>(온라인 ¥9,200)을 확인하세요. 다른 겨울 저녁·당일 일정은{" "}
          <Link href="/ko/guides/attractions/hokkaido-winter-tours" style={linkStyle}>홋카이도 겨울 투어</Link>에서 삿포로 출발 버스 투어를 비교했고,{" "}
          <Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en" style={linkStyle}>홋카이도 겨울 5일 일정(영어)</Link>에서는 리조트 1박을 어디에 넣으면 좋은지,{" "}
          <Link href="/ko/guides/attractions/japan-winter-itinerary" style={linkStyle}>일본 겨울 여행 일정</Link>에서는 여행 전체 일정을 다룹니다. 후라노에서 출발한다면{" "}
          <Link href="/ko/guides/transport/sapporo-to-furano" style={linkStyle}>삿포로에서 후라노 가는 법</Link>과 위의 파우더 벨트 라이너를 참고하세요.
        </p>
      }
      faq={[
        {
          q: "도마무 아이스 빌리지는 언제 운영하나요?",
          a: `2026년 12월 20일부터 2027년 3월 10일까지(예정) 매일 저녁 17:00~22:00에 운영하며, 최종 입장은 21:30입니다. 얼음 호텔과 얼음 교회는 2027년 1월 20일부터 운영합니다. ${CHECKED} 확인.`,
        },
        {
          q: "호텔 투숙객이 아니어도 도마무 아이스 빌리지에 갈 수 있나요?",
          a: "네. 당일 방문객의 입장료는 ¥600(7세 이상, 세금 포함)입니다. 도마무 더 타워와 리조나레 도마무 투숙객은 일부 플랜을 제외하고 무료로 입장할 수 있습니다.",
        },
        {
          q: "삿포로에서 도마무까지 어떻게 가나요?",
          a: "특급 도카치 또는 오조라를 타면 약 100분, 지정석 포함 ¥5,880입니다. 전 좌석 지정석이고 도마무역에는 매표소가 없으므로 돌아오는 승차권은 미리 사 두세요. 역에서 호텔까지는 무료 셔틀버스로 약 5분입니다. 예약제 리조트 라이너 버스는 삿포로에서 7:50에 출발합니다(¥7,000).",
        },
        {
          q: "도마무 얼음 호텔에서 숙박할 수 있나요?",
          a: "네. 2027년 1월 20일부터 2월 20일까지 1인 1박 ¥28,000에 숙박할 수 있습니다(21:40~8:00, 방한용 침낭 제공). 정해진 시간에는 얼음 호텔을 무료로 관람할 수 있습니다.",
        },
        {
          q: "삿포로에서 당일치기로 아이스 빌리지에 갈 수 있나요?",
          a: "네. 왕복 열차나 당일 투어로 갈 수 있습니다. 도마무에서 삿포로로 가는 리조트 라이너 막차는 아이스 빌리지가 문을 여는 17:00보다 이른 15:50에 출발하므로, 저녁 방문에는 버스를 이용할 수 없습니다. 클룩에서는 시코쓰호와 아이스 빌리지를 함께 둘러보는 삿포로 출발 당일 투어를 제공합니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/tomamu-lift-ticket", title: "도마무 리프트권 가격 2026-27(영어)" },
        { href: "/ko/guides/attractions/hokkaido-winter-tours", title: "홋카이도 겨울 투어 2026-27: 삿포로 출발 당일 투어 비교(비에이·아사히야마)" },
        { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "홋카이도 겨울 5일 일정(영어)" },
        { href: "/ko/guides/transport/sapporo-to-furano", title: "삿포로 후라노 가는법: 버스·JR·겨울 스키 버스(2026-27)" },
      ]}
      banner={{
        title: "도마무에서 보내는 겨울밤",
        desc: "리조트에 숙박하면 아이스 빌리지에 무료로 입장할 수 있으며, 도보로 금방 이동할 수 있습니다.",
        label: "아이스 빌리지 당일 투어 보기 →",
      }}
    />
  );
}
