import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour } from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket, shiroiKoibitoParkTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/furano-lift-ticket) as of 2026-12-14 (task
// jtk-20261214-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Furano Ski
// Resort's own page (princehotels.co.jp/ski/furano/winter/lift/) on 28 Nov 2026; nothing is added.
// Title term: 후라노 스키장 리프트권 가격 (Naver / Google Korea, from the task). 후라노 as on
// /ko/guides/transport/sapporo-furano-area-pass. Klook keeps aid=119070 (no spare ad id on 14 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/furano-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const HOURS = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoFuranoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="후라노 스키장 리프트권"
      title="후라노 스키장 리프트권 가격 2026-27: 1일권·야간권·버스"
      description="후라노 스키장 리프트권 가격 2026-27: 성인 1일권은 12월 5일부터 ¥9,000, 시즌 초와 봄 ¥7,500이며 초등학생 이하 어린이는 무료입니다."
      h1={<>후라노 스키장 리프트권 가격 2026-27: <br />1일권·야간권·버스</>}
      subtitle="2026-27 시즌 후라노 스키장의 1일 요금, 어린이 무료 리프트권, 야간 스키, 리프트권이 포함된 삿포로 출발 스키 버스를 정리했습니다."
      badges={[`${CHECKED} 확인`, "1일 ¥9,000", "어린이 무료"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            후라노 스키장의 <strong>성인 1일 리프트권은 ¥9,000</strong>입니다(일반 시즌 2026년 12월 5일~2027년 3월 22일). 시즌 초(11월 28일~12월 4일)와 봄 시즌에는 ¥7,500입니다. 60세 이상은 ¥500 저렴합니다. 초등학생 이하 어린이는 리프트권이 무료이며, 무료 리프트권은 매표소에서 받으세요.
          </p>
          <p className={styles.bodyText}>
            1일권은 8:30부터 일몰 또는 운영 종료 때까지 사용할 수 있습니다. SEIBU PRINCE CLUB 회원(가입 무료)은 일반 시즌에 ¥7,500입니다. 클룩에서는 삿포로 출발 홋카이도 스키 버스를 판매하며, 리프트권은 버스 안에서 나눠 줍니다. 후라노 스키장 공식 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "클룩에서 후라노 스키 버스와 리프트권 보기 →" }}
      stats={[
        { label: "1일권, 일반 시즌", value: "¥9,000" },
        { label: "1일권, 시즌 초·봄", value: "¥7,500" },
        { label: "4시간권", value: "¥8,200" },
        { label: "어린이", value: "무료" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 어린이는 무료로 탈 수 있어 가족 여행일수록 많이 절약됩니다. 스키장에서 성인 리프트권을 산다면 무료로 가입할 수 있는 SEIBU PRINCE CLUB에 먼저 가입하세요.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "후라노 스키장 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              아래는 일반 요금입니다. SEIBU PRINCE CLUB 회원은 시즌 초와 봄 시즌 ¥6,000, 일반 시즌 ¥7,500입니다. 60세 이상 요금은 신분증을 제시해야 합니다. 후라노 로프웨이 왕복은 ¥3,700입니다. 온라인으로 산 리프트권은 변경이나 환불이 되지 않습니다.
            </p>
          ),
          table: {
            head: ["리프트권", "성인", "60세 이상"],
            rows: [
              ["1일권, 일반 시즌(12/5~3/22)", "¥9,000", "¥8,500"],
              ["1일권, 시즌 초(11/28~12/4)", "¥7,500", "¥7,000"],
              ["1일권, 봄 시즌(3/23~5/5)", "¥7,500", "¥7,000"],
              ["4시간권", "¥8,200", "¥7,700"],
              ["야간권, 평일", "¥3,100", "¥2,900"],
              ["야간권, 주말과 12/26~1/3", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                공식 요금, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 출처</a>.{" "}
                클룩은 삿포로 출발 스키 버스와 리프트권을 묶어 자체 가격으로 판매합니다.
              </>
            ),
          },
        },
        {
          label: "운영 시간과 교통",
          title: "운영 기간과 야간 스키 시간은 언제인가요?",
          body: (
            <p className={styles.bodyText}>
              2026-27 시즌은 2026년 11월 28일부터 2027년 5월 5일까지입니다. 1일권은 8:30부터 일몰 또는 운영 종료 때까지, 봄 시즌에는 9:00~16:00에 사용할 수 있습니다. 야간 스키는 평일 16:00~18:00, 주말과 공휴일, 12월 26일~1월 3일에는 16:00~19:30이며, 12월 중순(후라노 존) 또는 12월 하순(기타노미네 존)부터 2027년 3월 21일까지 운영합니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "클룩에서 후라노 스키 버스 예약하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 둘러보기: 겨울의 후라노·비에이·아사히카와",
        intro: "후라노 지역에는 겨울 관광지도 있어, 클룩에서 삿포로 출발 당일 투어를 판매합니다.",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "삿포로 출발 후라노·비에이 아오이이케(청의 호수)·시키사이노오카 당일 투어",
            desc: "시로가네 아오이이케(청의 호수)와 꽃밭 언덕 시키사이노오카를 둘러보는 내륙 당일 투어. 트랙터 탑승과 라벤더 베개 만들기 체험이 포함됩니다",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "삿포로 출발 아사히야마 동물원 겨울 당일 투어",
            desc: "겨울철에 삿포로에서 아사히카와의 동물원과 비에이 언덕을 다녀오는 투어로, 시키사이노오카의 스노모빌 체험을 예약 안에서 선택할 수 있습니다",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "시로이 코이비토 파크 입장권",
            desc: "삿포로에 있는 초콜릿 공장 테마파크의 유료 구역 입장권으로, 공장 생산 라인 견학이 포함됩니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          지역 정보는 <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>후라노·비에이 투어(영어)</Link>와{" "}
          <Link href="/ko/guides/transport/sapporo-furano-area-pass" style={linkStyle}>삿포로-후라노 지역 패스</Link>를 보세요. 삿포로에서 후라노로 가는 버스와 열차는{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>삿포로에서 후라노 가는 법(영어)</Link>에서 모두 비교했습니다. 공항에서 출발하는 예약제 스키 버스(후라노까지 ¥6,000)와 열차는{" "}
          <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>신치토세 공항에서 후라노·니세코·삿포로 가는 법</Link>에서 비교합니다. 더 긴 겨울 여행은{" "}
          <Link href="/ko/guides/attractions/hokkaido-winter-tours" style={linkStyle}>홋카이도 겨울 투어</Link>와{" "}
          <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>홋카이도 7일 여행 일정</Link>을 참고하세요. 같은 노선에서 한 정거장 더 가면 있는 스키장은{" "}
          <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>토마무 리프트권 가격(영어)</Link>에 정리했습니다. 출발 전에는{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>일본 스키 여행자 보험(영어)</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "후라노 스키장 리프트권은 얼마인가요?",
          a: `성인 1일권은 2026년 12월 5일~2027년 3월 22일 ¥9,000, 11월 28일~12월 4일과 2027년 3월 23일~5월 5일 ¥7,500입니다. ${CHECKED} 확인.`,
        },
        {
          q: "후라노에서는 어린이가 무료로 스키를 탈 수 있나요?",
          a: "네. 초등학생 이하 어린이는 리프트권이 무료이며, 무료 리프트권은 매표소에서 받습니다. 미취학 어린이는 보호자와 함께 리프트를 타야 합니다.",
        },
        {
          q: "야간 스키가 있나요?",
          a: "네, 12월 중순부터 2027년 3월 21일까지입니다. 평일은 16:00~18:00(¥3,100), 주말과 공휴일, 연말연시는 16:00~19:30(¥3,900)입니다.",
        },
        {
          q: "시즌은 언제인가요?",
          a: "2026년 11월 28일부터 2027년 5월 5일까지입니다.",
        },
        {
          q: "회원 할인이 있나요?",
          a: "네. SEIBU PRINCE CLUB 회원(가입 무료)은 일반 시즌 1일권이 ¥9,000 대신 ¥7,500입니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "후라노·비에이 투어(영어)" },
        { href: "/ko/guides/transport/sapporo-furano-area-pass", title: "삿포로-후라노 지역 패스" },
        { href: "/ko/guides/attractions/hokkaido-winter-tours", title: "홋카이도 겨울 투어" },
        { href: "/ko/guides/attractions/niseko-lift-ticket", title: "니세코 리프트권 2026-27: 올 마운틴·개별권·야간권 가격" },
      ]}
      banner={{
        title: "삿포로에서 스키 버스로 가는 후라노",
        desc: "왕복 버스와 리프트권이 함께 포함됩니다.",
        label: "후라노 스키 버스 보기 →",
      }}
    />
  );
}
