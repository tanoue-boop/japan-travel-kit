import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  furanoBieiWinterDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket } from "../../../../lib/klook-links-a35";
import { furanoBieiWinterIlluminationTour } from "../../../../lib/klook-links-winter-hokkaido";
import { furanoHotelsUrl, furanoResortShuttleBus } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/transport/sapporo-to-furano) as of 2026-12-21 (task
// jtk-20261221-TR02): same answer, stats, four sections, four tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's (Chuo Bus
// winter timetable read 15 Dec 2026, JR Hokkaido read 9 Dec 2026); nothing is added. Title term:
// 삿포로 후라노 가는법 (Naver / Google Korea; JR Hokkaido's Korean site writes 후라노). Klook keeps
// aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/sapporo-to-furano";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-15", LOCALE);
const BUS_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_WINTER_ROUTE_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3b.html";
const JRH_FARE_PDF = "https://www.jrhokkaido.co.jp/fare/pdf/02.pdf";
const JRH_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/";
const TOMAMU_BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const SHUTTLE_URL = klookFor(furanoResortShuttleBus.url, LOCALE);
const AREA_PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ILLUMINATION_TOUR_URL = klookFor(furanoBieiWinterIlluminationTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(furanoBieiWinterDayTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KoSapporoToFuranoPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="삿포로에서 후라노까지 가는 법"
      title="삿포로 후라노 가는법: 버스·JR·겨울 스키 버스(2026-27)"
      description="삿포로 후라노 가는법: JR은 다키카와 경유 약 2시간, 주오버스 고속 후라노호는 3시간 ¥2,700(겨울 하루 6편). 겨울 스키 버스와 당일 투어도 비교했습니다."
      h1={<>삿포로 후라노 가는법: <br />버스·JR·겨울 스키 버스(2026-27)</>}
      subtitle="겨울에 삿포로에서 후라노로 가는 모든 방법(다키카와·아사히카와 경유 열차, 고속버스, 스키 버스, 당일 투어)을 운영사가 공개한 시간과 요금으로 정리했습니다."
      badges={[`${CHECKED} 확인`, "버스 ¥2,700 · 3시간", "JR 약 2시간"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>삿포로에서 후라노</strong>까지 JR 열차는 <strong>다키카와를 경유하면 약 2시간</strong>이 걸립니다(특급 라일락 또는 카무이로 다키카와까지 간 뒤 보통열차로 환승, 지정석 요금 포함 약 ¥4,760). 아사히카와를 경유하면 약 2시간 45분이 걸리고 요금은 ¥6,760입니다(JR 홋카이도가 안내하는 왕복 요금 ¥13,520의 절반). 홋카이도 주오버스(Chuo Bus)의 <strong>고속 후라노호</strong>는 겨울 시간표 기준 삿포로역에서 하루 6편 출발하며, 후라노역까지 <strong>3시간</strong>이 걸리며, 요금은 <strong>¥2,700</strong>입니다. 예약은 필요 없고 내릴 때 요금을 냅니다.
          </p>
          <p className={styles.bodyText}>
            겨울에는 여름에만 운행하는 후라노 라벤더 익스프레스(Furano Lavender Express)가 다니지 않습니다. 대신 스키어를 위한 직행버스가 있습니다. 신치토세 공항에서 후라노까지 가는 예약제 홋카이도 리조트 라이너(¥6,000, 2026년 12월 1일~2027년 3월 30일 매일 운행)와 리프트권이 포함된 삿포로 호텔 출발 겨울 스키 버스입니다. 운영사 정보를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: SHUTTLE_URL, label: "클룩에서 삿포로·공항 → 후라노 스키 버스 보기 →" }}
      stats={[
        { label: "가장 저렴한 방법", value: "고속버스, ¥2,700, 3시간" },
        { label: "가장 빠른 방법", value: "JR 다키카와 경유, 약 2시간" },
        { label: "철도 패스", value: "지역 패스 ¥11,000 / 4일" },
        { label: "공항에서 바로 가는 스키어", value: "리조트 라이너 ¥6,000" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> JR 패스가 없다면 고속버스를 타세요. 요금은 JR 열차 요금의 절반도 안 되며, 소요 시간은 1시간 정도 더 깁니다. 삿포로-후라노 지역 패스나 홋카이도 레일패스가 있다면 다키카와를 경유하는 JR 열차를 이용하세요. 스키 장비를 들고 간다면 리조트 호텔에 정차하는 스키 버스를 예약하세요.
        </>
      }
      sections={[
        {
          label: "비교",
          title: "삿포로에서 후라노까지 어떻게 가나요?",
          stay22: "furano",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>요금을 가장 아끼려면 주오버스 고속버스를, 시간을 가장 줄이려면 다키카와를 경유하는 JR 열차를 타세요.</strong>{" "}
              후라노행 버스는 환승 없이 ¥2,700입니다. 후라노행 JR 열차는 한 번 환승해 약 2시간이 걸리며, 철도 패스를 사용하지 않으면 버스보다 비쌉니다. 두 방법 모두 겨울 내내 운행합니다.
            </p>
          ),
          table: {
            head: ["교통수단", "소요 시간", "요금(성인, 편도)", "운행 횟수", "겨울철 운행 여부"],
            rows: [
              ["결론", "가장 빠름 → JR 다키카와 경유(약 2시간)", "가장 저렴 → 고속버스(¥2,700)", "운행 횟수가 가장 많음 → 버스(하루 6편)", "라벤더 익스프레스는 여름에만 운행"],
              ["주오버스 고속 후라노호(삿포로역 → 후라노역)", "3시간(8:50 → 11:50, 12월 11일부터 겨울 시간표)", "¥2,700(왕복 ¥5,100), 하차 시 요금 결제, IC 카드 사용 가능", "하루 6편, 8:50~17:20", "운행, 예약 불필요"],
              ["JR 다키카와 경유: 라일락 / 카무이 + 네무로선 보통열차", "약 2시간(JR의 겨울 추천 경로: 후라노 11:20 → 삿포로 13:25)", "약 ¥4,760(운임 ¥3,080 + 다키카와까지 지정석 ¥1,680)", "보통열차 시각에 따라 다름, JR 시간표 확인", "운행"],
              ["JR 아사히카와 경유: 라일락 / 카무이 + 후라노선 보통열차", "약 2시간 45분(삿포로 10:00 → 아사히카와 11:25 → 보통열차)", "¥6,760(JR 홋카이도: 왕복 ¥13,520)", "보통열차 시각에 따라 다름, JR 시간표 확인", "운행"],
              ["후라노 라벤더 익스프레스(직통)", "약 2시간", "¥5,440", "계절 운행", "운행 안 함: 여름에만 운행"],
              ["홋카이도 리조트 라이너(신치토세 공항 → 후라노)", "리조트 호텔까지 가는 예약제 스키 버스", "¥6,000", "매일, 2026년 12월 1일~2027년 3월 30일", "겨울에만 운행"],
            ],
            note: (
              <>
                {CHECKED} 확인(버스: {BUS_CHECKED}). {src(BUS_URL, "주오버스, 고속 후라노호 시간표와 요금")};{" "}
                {src(JRH_FARE_URL, "JR 홋카이도, 주요 구간 요금표")};{" "}
                {src(JRH_FURANO_URL, "JR 홋카이도, 후라노·비에이(아사히카와 경유 왕복 ¥13,520)")};{" "}
                {src(JRH_WINTER_ROUTE_URL, "JR 홋카이도, 겨울 후라노 추천 경로")};{" "}
                {src(JRH_FARE_PDF, "JR 홋카이도, 운임과 특급 요금(PDF)")}. JR 홋카이도는 다키카와 경유 시 적용되는 전체 요금을 별도로 공개하지 않습니다. ¥3,080은 라벤더 익스프레스 요금(¥5,440)에서 특급 요금 ¥2,360을 뺀 삿포로-후라노 운임이고, ¥1,680은 다키카와까지의 특급 지정석 요금입니다.
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "후라노 스키장 셔틀버스 →" },
            { href: AREA_PASS_URL, label: "삿포로-후라노 지역 패스(4일) →" },
            { href: ESIM_URL, label: "버스·열차 앱 이용을 위한 일본 eSIM →" },
          ],
        },
        {
          label: "버스",
          title: "삿포로에서 후라노까지 직행버스가 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>네. 주오버스 고속 후라노호가 삿포로역에서 하루 6편 출발합니다.</strong> 겨울철 운행 시간표(12월 11일부터)에 따르면 8:50 출발 버스는 아카비라와 아시베쓰를 거쳐 11:50에 후라노역에 도착하며, 막차는 17:20에 출발합니다. 예약할 필요가 없습니다. 삿포로역 버스 정류장에서 탑승하고, 내릴 때 ¥2,700을 내거나 IC 카드를 찍으면 됩니다. 버스에는 화장실과 무료 Wi-Fi가 있고, 큰 짐은 짐칸에 실을 수 있습니다. 시내가 아닌 스키장 호텔로 간다면 예약제 겨울 스키 버스가 리조트에 정차합니다.
            </p>
          ),
          table: {
            head: ["버스", "출발", "도착", "요금", "예약"],
            rows: [
              ["결론: 예약이 필요 없는 버스는 고속 후라노호", "삿포로역, 하루 6편", "후라노역, 3시간", "¥2,700", "예약 불필요, 하차 시 요금 결제"],
              ["홋카이도 리조트 라이너", "신치토세 공항", "후라노 스키장 호텔", "¥6,000", "예약제, 12월 1일~3월 30일 매일 운행"],
              ["파우더 벨트 라이너", "도마무", "신후라노 프린스 호텔 / 후라노", "¥5,500", "예약제, 12월 2일~3월 30일 매일 운행"],
            ],
            note: (
              <>
                {BUS_CHECKED} 확인. {src(BUS_URL, "주오버스, 고속 후라노호")};{" "}
                {src(TOMAMU_BUS_URL, "호시노 리조트 도마무, 2026-27 겨울 리조트 라이너")}. 리조트 라이너의 공항 요금은 같은 날 요금을 재확인한 ‘<Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={{ color: "var(--text-muted)" }}>신치토세 공항에서 삿포로까지 가는 법</Link>’ 가이드를 참고했습니다.
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "후라노 스키 셔틀 예약하기 →" },
            { href: SKI_BUS_URL, label: "삿포로 ⇔ 후라노 스키 버스 + 리프트권 →" },
          ],
        },
        {
          label: "철도 패스",
          title: "JR 홋카이도 패스로 후라노에 갈 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>네. JR 홋카이도의 두 패스 모두 어느 경로로든 후라노행 열차에 사용할 수 있지만, 버스에는 사용할 수 없습니다.</strong>{" "}
              삿포로-후라노 지역 패스 4일권(사전 구매 ¥11,000)은 아사히카와를 경유하는 JR 열차의 왕복 요금(¥13,520)보다 저렴하고, 공항 열차에도 사용할 수 있습니다. 홋카이도 레일패스(5일 ¥22,000)는 같은 여행 기간에 하코다테나 홋카이도 동부까지 이동하는 장거리 일정에서만 더 저렴합니다. 도마무는 지역 패스의 이용 가능 구간에 포함되지 않습니다. 패스와 개별 승차권 비교표, 교환 창구, 버스와의 비교는{" "}
              <Link href="/ko/guides/transport/sapporo-furano-area-pass" style={linkStyle}>삿포로-후라노 지역 패스</Link>{" "}
              페이지와 <Link href="/ko/guides/transport/hokkaido-rail-pass" style={linkStyle}>홋카이도 레일패스 가이드</Link>에 있습니다.
            </p>
          ),
          table: {
            head: ["승차권", "가격(성인)", "삿포로 → 후라노에 사용 가능?"],
            rows: [
              ["결론: 삿포로-후라노 지역 패스, 4일", "사전 구매 ¥11,000 / 역에서 구매 ¥12,000", "JR 열차 두 경로 모두 이용 가능, 버스 이용 불가"],
              ["홋카이도 레일패스, 5일", "¥22,000", "JR 열차 두 경로 모두 이용 가능, 버스 이용 불가"],
              ["아사히카와 경유 JR 개별 승차권", "¥6,760(왕복 ¥13,520)", "—"],
              ["고속버스", "¥2,700", "패스 불필요"],
            ],
            note: (
              <>
                {CHECKED} 확인. {src(JRH_PASS_URL, "JR 홋카이도, 레일패스")};{" "}
                {src(JRH_FURANO_URL, "JR 홋카이도, 후라노·비에이")}.
              </>
            ),
          },
          ctas: [
            { href: AREA_PASS_URL, label: "삿포로-후라노 지역 패스 →" },
            { href: RAIL_PASS_URL, label: "홋카이도 레일패스 →" },
          ],
        },
        {
          label: "당일치기",
          title: "겨울에 삿포로에서 후라노 당일치기, 투어와 자유여행 중 무엇이 좋을까요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>비에이 청의 호수(아오이이케) 야간 조명과 후라노를 하루에 보려면 버스 투어를, 후라노만 본다면 열차를 이용하세요.</strong>{" "}
              <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>후라노·비에이 투어 가이드(영어)</Link>에서 비교한 버스 투어는 약 10~11.6시간이 걸리고 편도 이동 시간은 약 2.5시간이며, 눈길을 직접 운전할 필요가 없습니다. JR 홋카이도가 안내하는 겨울 추천 경로로 열차를 타면 12:34에 나카후라노(팜 토미타), 14:56에 후라노에 도착하고, 이어서 라벤더 버스로 신후라노 프린스 호텔의 닝구르 테라스(17분)까지 갑니다. JR 홋카이도는 이 경로를 후라노에서 1박하는 일정으로 안내합니다. 스키를 탄다면 리프트권이 포함된 스키 버스를 이용하세요. 리프트권만 사면 ¥9,000입니다(
              <Link href="/ko/guides/attractions/furano-lift-ticket" style={linkStyle}>후라노 스키장 리프트권 가격</Link> 참고).
            </p>
          ),
          table: {
            head: ["일정", "시간", "추천 대상"],
            rows: [
              ["결론: 후라노와 비에이를 하루에 둘러보려면 버스 투어", "약 10~11.6시간, 야간 조명 투어는 20:30경 복귀", "청의 호수 야간 조명, 눈길 운전 불필요"],
              ["JR로 자유여행(JR 홋카이도 겨울 추천 경로)", "삿포로 10:00 → 나카후라노 12:34 → 후라노 14:56", "팜 토미타와 닝구르 테라스, 후라노 1박"],
              ["리프트권 포함 스키 버스", "삿포로에서 왕복", "후라노 스키장에서 하루 동안 스키 즐기기"],
            ],
            note: (
              <>
                {CHECKED} 확인. {src(JRH_WINTER_ROUTE_URL, "JR 홋카이도, 겨울 후라노 추천 경로")}. 투어 소요 시간은 후라노·비에이 투어 가이드(영어)에서 비교한 클룩 상품 정보입니다.
              </>
            ),
          },
          ctas: [
            { href: ILLUMINATION_TOUR_URL, label: "후라노·비에이 겨울 야간 조명 투어 →" },
            { href: DAY_TOUR_URL, label: "후라노·비에이 겨울 당일 투어 →" },
            { href: HOTELS_URL, label: "후라노 호텔 →" },
          ],
        },
      ]}
      sameDay={{
        heading: "후라노 교통편과 함께 예약하면 좋은 상품",
        intro: "스키 버스, 겨울 투어, 패스, 숙소는 1월과 2월에 가장 먼저 예약이 마감되는 후라노 여행 상품입니다.",
        tours: [
          withKlookLocale(furanoSkiBusLiftTicket, LOCALE, {
            title: "삿포로 출발 후라노 스키 버스와 리프트권",
            desc: "삿포로와 후라노를 왕복하는 홋카이도 스키 버스로, 리프트권은 버스 안에서 받습니다",
          }),
          withKlookLocale(furanoBieiWinterIlluminationTour, LOCALE, {
            title: "후라노·비에이 당일 투어, 겨울 야간 조명 코스",
            desc: "삿포로에서 출발하는 약 10시간 코스입니다. 겨울에는 야간 조명 장소까지 가며, 상품 페이지에는 기상 상황이나 시설 사정으로 일정이 바뀌거나 취소될 수 있다고 안내되어 있습니다",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR 홋카이도 레일패스",
            desc: "JR 홋카이도의 홋카이도 전역 패스(연속 사용형과 플렉시블형). 신치토세 공항으로 입국한 뒤 혼슈로 이동하지 않고 홋카이도 안에서 이동하는 여행이라면 가격을 비교해 볼 만한 패스입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          홋카이도의 다른 지역도 계획 중이라면{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>삿포로 3일 일정(영어)</Link>에는 같은 노선을 이용해 아사히야마 동물원과 비에이를 하루 동안 둘러보는 일정이 있으며,{" "}
          <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>홋카이도 7일 여행</Link>에서는 홋카이도 내륙을 여행하는 일정에서는 후라노에 숙박합니다. 신치토세 공항에 도착했다면{" "}
          <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>신치토세 공항 삿포로 가는 법</Link>을 보세요. 쾌속 에어포트를 이용하면 37분이 걸립니다. 후라노에서는 파우더 벨트 라이너(¥5,500)로 도마무와{" "}
          <Link href="/ko/guides/attractions/tomamu-ice-village" style={linkStyle}>도마무 아이스 빌리지</Link>에 갈 수 있습니다.
        </p>
      }
      faq={[
        {
          q: "삿포로에서 후라노까지 어떻게 가나요?",
          a: `삿포로역에서 출발하는 주오버스 고속 후라노호(겨울 하루 6편, 3시간, ¥2,700, 예약 불필요)를 타거나 후라노행 JR 열차를 이용합니다. JR 열차는 다키카와를 경유하면 약 2시간(다키카와까지 특급, 이후 보통열차, 약 ¥4,760), 아사히카와 경유로 약 2시간 45분(¥6,760)입니다. ${BUS_CHECKED} 확인.`,
        },
        {
          q: "삿포로에서 후라노까지 직행버스가 있나요?",
          a: "네. 고속 후라노호가 겨울 시간표(12월 11일부터) 기준 8:50~17:20 사이 하루 6편, 삿포로역에서 후라노역까지 운행하며, 3시간이 걸리고 요금은 ¥2,700입니다. 내릴 때 요금을 내거나 IC 카드를 찍으며, 예약할 필요가 없습니다. 겨울에는 신치토세 공항 출발 홋카이도 리조트 라이너(¥6,000)를 포함해 후라노 리조트 호텔로 가는 예약제 겨울 스키 버스도 운행합니다.",
        },
        {
          q: "JR 홋카이도 패스로 후라노에 갈 수 있나요?",
          a: "네. 삿포로-후라노 지역 패스(사전 구매 시 4일 ¥11,000)와 홋카이도 레일패스(5일 ¥22,000) 모두 다키카와 경유와 아사히카와 경유 후라노행 JR 열차에 사용할 수 있습니다. 두 패스 모두 주오버스에는 사용할 수 없습니다. 아사히카와를 경유하는 JR 열차의 왕복 요금이 ¥13,520이므로, 이 왕복만으로도 지역 패스가 더 저렴합니다.",
        },
        {
          q: "후라노 라벤더 익스프레스는 겨울에도 운행하나요?",
          a: "아니요. JR 홋카이도는 직통 후라노 라벤더 익스프레스(¥5,440)를 여름에만 운행한다고 안내합니다. 12월부터 3월까지는 다키카와 또는 아사히카와에서 한 번 환승해 JR로 갑니다.",
        },
        {
          q: "겨울에 삿포로에서 후라노 당일치기를 할 만한가요?",
          a: "버스 투어를 이용하거나 스키를 즐길 목적이라면 당일치기도 할 만합니다. 버스 투어는 약 10~11.6시간이 걸리고 비에이 청의 호수 야간 조명도 볼 수 있으며, 겨울 스키 버스에는 리프트권이 포함됩니다. 열차로 간다면 JR 홋카이도의 겨울 추천 경로는 후라노 1박 일정입니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/transport/sapporo-furano-area-pass", title: "JR 삿포로-후라노 지역 패스 가격 ¥11,000·4일, 겨울에도 살 만할까" },
        { href: "/guides/attractions/furano-biei-tour", title: "후라노·비에이 투어(영어)" },
        { href: "/ko/guides/attractions/furano-lift-ticket", title: "후라노 스키장 리프트권 가격 2026-27: 1일권·야간권·버스" },
        { href: "/ko/guides/transport/hokkaido-rail-pass", title: "JR 홋카이도 레일패스 2026: 5일 ¥22,000, 가격과 패스가 더 저렴한 경우" },
        { href: "/ko/guides/attractions/tomamu-ice-village", title: "도마무 아이스 빌리지 2026-27: 운영 기간·시간·가는 법" },
      ]}
      banner={{
        title: "겨울에 삿포로에서 후라노로",
        desc: "리조트 호텔까지 가는 스키 버스, 또는 예약 없이 타는 시내행 고속버스.",
        label: "후라노 스키 셔틀 보기 →",
      }}
    />
  );
}
