import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { sapporoFuranoAreaPass, furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { JRH_CHECKED_ISO, JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Korean edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task jtk-20261213-TR01).
// Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards, links, five FAQ,
// related cards and banner as the English page, in the same order. Every price, fare, date and source is
// the English page's (JR Hokkaido rail-pass page 27 Nov 2026, winter re-read and regular-fare page
// 2 Dec 2026); nothing added and no first-hand claims.
// Title term: 삿포로-후라노 지역 패스 (the task's Naver / Google Korea term). JR Hokkaido's own Korean pass
// page (jrhokkaido.co.jp/global/korean/ticket/railpass/, read 13 Dec 2026) writes "삿포로-후라노 에리어 패스",
// so the answer names that too.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel(JRH_CHECKED_ISO, LOCALE);
const WINTER_CHECKED = dateLabel("2026-12-02", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KoSapporoFuranoAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="삿포로-후라노 지역 패스"
      title="JR 삿포로-후라노 지역 패스 가격 ¥11,000·4일, 겨울에도 살 만할까"
      description="JR 삿포로-후라노 지역 패스 가격: 사전 구매 4일 ¥11,000(역 구매 ¥12,000), 연중 판매. 아사히카와 경유 삿포로–후라노 왕복은 ¥13,520입니다."
      h1={<>JR 삿포로-후라노 지역 패스 2026 가격: <br />4일 ¥11,000, 겨울에도 살 만할까?</>}
      subtitle="신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노 사이의 JR 홋카이도를 4일 동안 이용하는 패스입니다. JR 홋카이도가 직접 제시한 요금 예시로 언제 더 저렴한지 정리했습니다."
      badges={[`${CHECKED} 확인`, "¥11,000·4일", "외국 여권 소지자"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            삿포로-후라노 지역 패스(JR 홋카이도 한국어 페이지 표기: 삿포로-후라노 에리어 패스)는 입국 전에 사면 <strong>성인 ¥11,000, 어린이(6~11세) ¥5,500</strong>, JR 홋카이도 역에서 사면 ¥12,000과 ¥6,000이며 <strong>연속 4일</strong> 동안 이용할 수 있습니다. 신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노 사이를 운행하는 JR 홋카이도 특급, 쾌속, 보통열차의 일반실 지정석과 자유석에 적용됩니다. 도마무는 포함되지 않으며, JR 홋카이도 버스, 삿포로 지하철, 노면전차도 이용할 수 없습니다.
          </p>
          <p className={styles.bodyText}>
            JR 홋카이도의 예시에 따르면 아사히카와를 경유하는 삿포로–후라노 왕복은 정규 요금으로 ¥13,520이므로, 이 왕복 한 번만으로도 ¥11,000 패스가 더 저렴합니다. 패스는 <strong>연중 판매되고 연중 사용할 수 있어</strong> 12월부터 3월까지도 이용할 수 있습니다. 공항 열차 왕복(편도 ¥1,230)까지 더하면 4일 동안 <strong>¥4,980</strong>을 절약할 수 있습니다. 일본 이외 국적의 여권 소지자라면 누구나 사용할 수 있습니다. 클룩이나 JR-EAST Train Reservation에서 교환권을 예매하고, 여권을 제시해 패스를 받으세요. JR 홋카이도 패스 페이지, {CHECKED} 확인.
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "클룩에서 삿포로-후라노 지역 패스 보기 →" }}
      stats={[
        { label: "성인, 사전 구매 / 역 구매", value: "¥11,000 / ¥12,000" },
        { label: "어린이(6~11세)", value: "¥5,500 / ¥6,000" },
        { label: "이용 기간", value: "연속 4일" },
        { label: "패스가 더 저렴해지는 일정", value: "삿포로–후라노 왕복 1회(¥13,520)" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 4일 안에 후라노나 비에이 왕복이 들어가면 그 왕복 요금이 패스 가격보다 비싸므로 패스를 사는 것이 좋습니다. 하코다테나 홋카이도 동부까지 간다면 홋카이도 레일패스를, 노보리베쓰와 오타루가 목적지라면 삿포로-노보리베쓰 에리어 패스를 보세요.
        </>
      }
      sections={[
        {
          label: "가격",
          title: "삿포로-후라노 지역 패스 가격은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              입국 전에 사면 성인 1명당 ¥1,000이 저렴합니다. 사전 구매 가격은 일본 밖의 여행사(클룩 등)에서 교환권을 사거나 JR-EAST Train Reservation에서 예매할 때 적용됩니다.
            </p>
          ),
          table: {
            head: ["구매처", "성인", "어린이(6~11세)", "이용 기간"],
            rows: [
              ["입국 전(여행사 또는 JR-EAST Train Reservation)", "¥11,000", "¥5,500", "연속 4일"],
              ["JR 홋카이도 지정 역", "¥12,000", "¥6,000", "연속 4일"],
            ],
            note: (
              <>
                JR 홋카이도 패스 페이지, {CHECKED} 확인. {ext(JRH_PASS_URL, "공식 출처")}. 클룩은 자체 판매가로 패스를 판매하므로 이용 날짜를 선택해 가격을 확인하세요.
              </>
            ),
          },
        },
        {
          label: "살 만할까",
          title: "삿포로-후라노 지역 패스는 살 만한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR 홋카이도가 제시하는 비교 예시 하나로 판단할 수 있습니다. 아사히카와를 경유하는 후라노 왕복은 패스보다 ¥2,520 비쌉니다. 따라서 4일 동안의 나머지 이동(공항 열차, 오타루, 비에이 두 번째 방문 등)은 추가 비용 없이 패스로 탈 수 있습니다.
            </p>
          ),
          table: {
            head: ["구간", "정규 요금", "패스 이용 시"],
            rows: [["삿포로 ⇔ 후라노 왕복(아사히카와 경유)", "¥13,520", "¥11,000(사전 구매), 4일 동안의 다른 이동도 모두 포함"]],
            note: <>JR 홋카이도 패스 페이지의 요금 예시, {CHECKED} 확인.</>,
          },
        },
        {
          label: "겨울",
          title: "겨울에 삿포로에서 후라노까지 요금은 얼마이고, 패스로 갈 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              아사히카와를 경유하는 삿포로–후라노 왕복은 정규 요금으로 ¥13,520이며, 겨울에도 패스로 갈 수 있습니다. JR 홋카이도가 패스를 연중 판매하기 때문입니다. 직통 열차인 후라노 라벤더 익스프레스는 JR 홋카이도 요금표에 여름에만 운행한다고 나와 있으므로, 12월부터 3월까지는 아사히카와를 경유해 갑니다.
            </p>
          ),
          table: {
            head: ["4일 동안의 이동(성인)", "정규 요금", "패스 이용 시(사전 구매)"],
            rows: [
              ["추천: 공항 왕복 + 삿포로–후라노 왕복", "¥15,980", "¥11,000, ¥4,980 절약"],
              ["삿포로 ⇔ 후라노 왕복(아사히카와 경유)", "¥13,520", "¥11,000, ¥2,520 절약"],
              ["신치토세 공항 ⇔ 삿포로, 쾌속 에어포트", "편도 ¥1,230", "포함"],
              ["패스 판매 기간", "—", "연중, 연속 4일"],
            ],
            note: (
              <>
                최종 확인: 2026-12-02.{" "}
                {ext(JRH_PASS_URL, "JR 홋카이도 레일 패스")}, {ext(JRH_FARE_URL, "JR 홋카이도 일반 요금")}.
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "클룩에서 삿포로-후라노 지역 패스 예매하기 →" }],
        },
        {
          label: "이용 범위",
          title: "삿포로-후라노 지역 패스로 무엇을 이용할 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR 홋카이도는 신치토세 공항, 삿포로, 오타루, 후라노, 비에이, 아사히카와를 패스로 오갈 수 있는 곳으로 안내하며, 도마무는 이용 범위 밖입니다.
            </p>
          ),
          table: {
            head: ["규정", "JR 홋카이도 안내"],
            rows: [
              ["이용 자격", "일본 이외 국적의 여권 소지자 누구나. 구매나 교환 때 여권 원본을 확인하며, 재류 카드나 여권 사본은 인정되지 않음"],
              ["이용 기간", "직접 고른 시작일부터 연속 4일"],
              ["좌석", "이용 지역 안의 특급, 쾌속, 보통열차 일반실 지정석과 자유석. JR 홋카이도 특급은 모두 전석 지정석이므로 탑승 전에 지정석 승차권을 발급받아야 하며, 열차 안에서는 좌석을 지정할 수 없음"],
              ["이용 지역 밖", "추가 구간의 정규 운임과 요금을 지불"],
              ["이용 불가", "JR 홋카이도 버스, 삿포로 노면전차, 삿포로 지하철"],
            ],
            note: <>JR 홋카이도 패스 페이지, {CHECKED} 확인.</>,
          },
        },
        {
          label: "구매 방법",
          title: "삿포로-후라노 지역 패스는 어떻게 사나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              구매 방법은 세 가지이며, 처음 두 가지가 더 저렴합니다.
            </p>
          ),
          table: {
            head: ["구매처", "가격", "그다음"],
            rows: [
              ["JR-EAST Train Reservation(온라인)", "사전 구매 가격", "지정 창구에서 여권을 제시하거나, 신치토세 공항역 또는 삿포로역의 여권 판독 자동발매기에서 발급받기"],
              ["일본 밖의 여행사(클룩 등)", "사전 구매 가격", "전자 티켓 또는 종이 교환권을 지정 창구에서 여권을 제시하고 교환"],
              ["JR 홋카이도 지정 역", "역 구매 가격(성인 ¥1,000 더 비쌈)", "역에서 여권을 제시하고 바로 구매"],
            ],
            note: <>JR 홋카이도 패스 페이지, {CHECKED} 확인.</>,
          },
          ctas: [{ href: PASS_URL, label: "클룩에서 교환권 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "같은 패스로 갈 수 있는 곳의 투어",
        intro: "삿포로에서 출발해 패스 노선 위의 후라노와 비에이, 아사히카와, 오타루로 가는 가이드 동행 투어입니다.",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "삿포로 출발 후라노·비에이 아오이이케(청의 호수)·시키사이노오카 당일 투어",
            desc: "시로가네 아오이이케(청의 호수)와 꽃밭 언덕 시키사이노오카를 둘러보는 내륙 당일 투어. 트랙터 탑승과 라벤더 베개 만들기 체험이 포함됩니다",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "삿포로 출발 아사히야마 동물원 겨울 당일 투어",
            desc: "겨울철에 삿포로에서 아사히카와의 동물원과 비에이 언덕을 다녀오는 투어로, 시키사이노오카의 스노모빌 체험을 예약 안에서 선택할 수 있습니다",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "오타루 운하 크루즈와 도장 새기기 체험",
            desc: "40분 운하 크루즈와 도장(한코) 새기기 체험을 묶은 상품으로, 오타루 오후 일정 중 실내에서 보내는 시간입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>후라노·비에이 투어 가이드(영어)</Link>는 이 패스로 열차를 타고 가는 방법과 버스 투어를 비교하고,{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>삿포로에서 후라노 가는 법(영어)</Link>은 열차와 패스로 탈 수 없는 ¥2,700 고속버스를 비교합니다.{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>삿포로 3일 여행 일정(영어)</Link>과{" "}
          <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>홋카이도 7일 여행 일정</Link>에서 패스 4일을 어디에 넣으면 좋은지 확인하세요.{" "}
          <Link href="/ko/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>오타루 당일치기</Link>도 패스로 갈 수 있고,{" "}
          <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>신치토세 공항에서 삿포로 가는 법</Link>의 공항 열차(37분, ¥1,230)도 패스로 탈 수 있습니다. 아사히카와보다 멀리 간다면{" "}
          <Link href="/ko/guides/transport/hokkaido-rail-pass" style={linkStyle}>홋카이도 레일패스 가이드</Link>를 보세요. 후라노에서는{" "}
          <Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={linkStyle}>후라노 스키장(영어)</Link>이 2026년 12월 5일부터 2027년 3월 22일까지 성인 1일권을 ¥9,000에 판매합니다.
        </p>
      }
      faq={[
        {
          q: "삿포로-후라노 지역 패스 가격은 얼마인가요?",
          a: `입국 전에 사면 성인 ¥11,000, 6~11세 어린이 ¥5,500이고, JR 홋카이도 역에서 사면 ¥12,000과 ¥6,000입니다. 연속 4일 동안 이용할 수 있습니다. JR 홋카이도, ${CHECKED} 확인.`,
        },
        {
          q: "삿포로-후라노 지역 패스는 살 만한가요?",
          a: "4일 안에 삿포로–후라노 왕복이 들어가면 그렇습니다. JR 홋카이도는 아사히카와 경유 왕복을 정규 요금 ¥13,520으로 안내하며, 이는 ¥11,000 패스보다 비쌉니다.",
        },
        {
          q: "겨울에도 삿포로-후라노 지역 패스를 사용할 수 있나요?",
          a: `네. JR 홋카이도가 연중 판매합니다. 겨울에는 삿포로–후라노를 아사히카와 경유로 가며(왕복 ¥13,520), 이 왕복 한 번만으로도 ¥11,000 패스가 더 저렴합니다. JR 홋카이도, ${WINTER_CHECKED} 확인.`,
        },
        {
          q: "삿포로-후라노 지역 패스로 신치토세 공항에서 열차를 탈 수 있나요?",
          a: "네. JR 홋카이도는 삿포로, 오타루, 후라노, 비에이, 아사히카와와 함께 신치토세 공항을 패스 이용 지역으로 안내합니다. JR 홋카이도 버스, 삿포로 노면전차, 삿포로 지하철은 이용할 수 없습니다.",
        },
        {
          q: "삿포로-후라노 지역 패스로 좌석을 지정할 수 있나요?",
          a: "네. 일반실 지정석이 포함됩니다. JR 홋카이도 특급은 모두 전석 지정석이므로 탑승 전에 지정석 승차권을 발급받으세요.",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR 삿포로-노보리베쓰 에리어 패스 2026: 가격과 살 만할까(영어)" },
        { href: "/ko/guides/transport/hokkaido-rail-pass", title: "JR 홋카이도 레일패스 2026: 가격과 이용 가능한 열차" },
        { href: "/guides/attractions/furano-biei-tour", title: "후라노·비에이 투어(영어)" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 여행 일정(영어)" },
      ]}
      banner={{
        title: "열차로 가는 후라노와 비에이",
        desc: "미리 예매하면 더 저렴하고, 공항이나 삿포로역에서 여권을 제시해 패스를 받으세요.",
        label: "삿포로-후라노 지역 패스 보기 →",
      }}
    />
  );
}
