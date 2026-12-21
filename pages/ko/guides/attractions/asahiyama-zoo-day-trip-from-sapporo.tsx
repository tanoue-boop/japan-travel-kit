import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { asahiyamaZooWinterDayTour, sapporoTvTowerMoiwaSetTicket } from "../../../../lib/klook-links";
import { asahiyamaBieiHighlightsTour } from "../../../../lib/klook-links-winter-hokkaido";
import { otaruAquariumTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/asahiyama-zoo-day-trip-from-sapporo) as of 2026-12-16 (task
// jtk-20261216-TR01): same answer, stats, two sections, price table, same-day cards, links, five FAQ, related
// cards and banner, in the same order. Every figure is the English page's, read from Asahikawa City's Asahiyama
// Zoo pages on 28 Nov 2026; nothing is added. Title term: 아사히야마 동물원 당일치기 (Naver / Google Korea, from
// the task). Klook keeps aid=119070 (no spare ad id on 16 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html";
const CALENDAR = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/event/event.html";
const TOUR_URL = klookFor(asahiyamaBieiHighlightsTour.url, LOCALE);
const WINTER_URL = klookFor(asahiyamaZooWinterDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoAsahiyamaZooDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="아사히야마 동물원 당일치기"
      title="아사히야마 동물원 당일치기 2026: 삿포로 출발 투어와 겨울 운영 시간"
      description="아사히야마 동물원 당일치기: 입장료는 성인 ¥1,000, 중학생 이하 무료이고 겨울에는 10:30~15:30에 엽니다. 삿포로에서 열차와 버스로 가는 법, 비에이와 함께 도는 삿포로 출발 투어."
      h1={<>아사히야마 동물원 당일치기: <br />삿포로 출발 투어, 입장료, 겨울 운영 시간</>}
      subtitle="겨울의 아사히카와 아사히야마 동물원: 입장료, 짧은 겨울 운영 시간, 열차와 버스로 가는 경로, 삿포로 출발 버스 투어를 정리했습니다."
      badges={[`${CHECKED} 확인`, "성인 ¥1,000", "홋카이도"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            아사히야마 동물원 입장료는 <strong>성인 ¥1,000</strong>이며, 중학생 이하는 무료로 입장할 수 있습니다. 겨울에는 <strong>10:30~15:30</strong>(입장 마감 15:00)에 문을 엽니다. 기간은 2026년 11월 11일~12월 29일과 2027년 1월 2일~4월 7일이고, 2027년 2월 5~7일에는 20:30까지 야간 개장을 합니다.
          </p>
          <p className={styles.bodyText}>
            자유여행이라면 삿포로에서 아사히카와까지 JR(약 1시간 30분)을 타고, 아사히카와역 6번 승차장에서 버스(약 40분)를 타세요. JR 왕복은 JR 홋카이도 요금으로 ¥10,880입니다. 미리 사면 ¥11,000인 4일권{" "}
            <Link href="/ko/guides/transport/sapporo-furano-area-pass" style={linkStyle}>JR 삿포로-후라노 지역 패스</Link>로 이 구간과 공항 열차를 모두 이용할 수 있습니다. 더 간단한 방법은 동물원과 비에이 아오이이케를 함께 도는 클룩의 삿포로 출발 버스 투어입니다. 아사히야마 동물원 공식 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "클룩에서 삿포로 출발 아사히야마 동물원 투어 보기 →" }}
      stats={[
        { label: "성인", value: "¥1,000" },
        { label: "중학생 이하", value: "무료" },
        { label: "겨울 운영 시간", value: "10:30~15:30" },
        { label: "삿포로 → 아사히카와", value: "JR로 약 1시간 30분" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 겨울철 동물원 운영 시간은 5시간뿐입니다. 버스 투어를 이용하면 노선버스로 갈아타지 않아도 됩니다. 고른 투어에 입장료가 포함되는지 클룩에서 확인하세요.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "아사히야마 동물원 입장료는 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              온라인과 편의점에서는 ¥1,000짜리 성인 입장권만 판매합니다. 25명 이상 단체의 입장료는 ¥900입니다.
            </p>
          ),
          table: {
            head: ["입장권", "가격"],
            rows: [
              ["성인", "¥1,000"],
              ["중학생 이하", "무료"],
              ["연간 이용권", "¥1,400"],
            ],
            note: (
              <>
                아사히야마 동물원 요금, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 홈페이지</a>.{" "}
                클룩 투어 가격은 클룩에서 확인하세요.
              </>
            ),
          },
        },
        {
          label: "운영 시간",
          title: "아사히야마 동물원은 겨울에 언제 여나요?",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              2026년: 11월 11일~12월 29일, 10:30~15:30. 2027년: 1월 2일~4월 7일, 10:30~15:30이며 2월 5~7일에는 10:30~20:30입니다. 입장 마감은 폐장 30분 전입니다.{" "}
              <a href={CALENDAR} target="_blank" rel="noopener" style={linkStyle}>운영 일정표</a>.
            </p>
          ),
          ctas: [{ href: WINTER_URL, label: "클룩에서 겨울 아사히야마 투어 보기 →" }],
        },
      ]}
      sameDay={{
        heading: "삿포로에서 떠나는 다른 홋카이도 일정",
        intro: "삿포로 겨울 여행과 함께 즐길 수 있는 클룩 상품입니다.",
        tours: [
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "삿포로 출발 아사히야마 동물원 겨울 당일 투어",
            desc: "겨울철에 삿포로에서 아사히카와의 동물원과 비에이 언덕을 다녀오는 투어로, 시키사이노오카의 스노모빌 체험을 예약할 때 옵션으로 선택할 수 있습니다",
          }),
          withKlookLocale(otaruAquariumTicket, LOCALE, {
            title: "오타루 수족관 입장권",
            desc: "JR 오타루역에서 버스로 가는 슈쿠쓰 해안의 수족관 입장권입니다",
          }),
          withKlookLocale(sapporoTvTowerMoiwaSetTicket, LOCALE, {
            title: "삿포로 TV 타워 전망대 + 모이와야마 로프웨이 세트 입장권",
            desc: "오도리 공원 끝의 전망대와 모이와야마 로프웨이를 함께 이용할 수 있는 세트 입장권입니다. 전망대는 오도리 행사장의 눈 조각 전시 구역 11개 블록이 시작되는 니시 1초메에 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          다른 여행 일정은 <Link href="/ko/guides/attractions/hokkaido-winter-tours" style={linkStyle}>홋카이도 겨울 투어</Link>,{" "}
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>후라노·비에이 투어(영어)</Link>,{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>삿포로 3일 일정(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>홋카이도 7일 여행 일정</Link>을 참고하세요. 삿포로에서 가는 또 다른 당일치기는{" "}
          <Link href="/ko/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>삿포로 오타루 당일치기</Link>에 정리했습니다.
        </p>
      }
      faq={[
        {
          q: "아사히야마 동물원 입장료는 얼마인가요?",
          a: `성인 ¥1,000이며 중학생 이하는 무료로 입장할 수 있습니다. ${CHECKED} 확인.`,
        },
        {
          q: "아사히야마 동물원의 겨울 운영 시간은 어떻게 되나요?",
          a: "2026년 11월 11일~12월 29일과 2027년 1월 2일~4월 7일에 10:30~15:30(입장 마감 15:00)이며, 2027년 2월 5~7일에는 20:30까지 야간 개장을 합니다.",
        },
        {
          q: "삿포로에서 아사히야마 동물원까지 어떻게 가나요?",
          a: "삿포로에서 아사히카와까지 JR로 약 1시간 30분, 아사히카와역 6번 승차장에서 버스로 약 40분입니다. 삿포로 출발 투어 버스는 동물원까지 바로 갑니다.",
        },
        {
          q: "연말연시에도 동물원이 문을 여나요?",
          a: "2026년 12월 29일 이후 휴원하며 2027년 1월 2일에 다시 개원합니다.",
        },
        {
          q: "클룩에서 삿포로 출발 아사히야마 동물원 투어를 예약할 수 있나요?",
          a: "네. 클룩에서는 동물원에 들르는 삿포로 출발 그룹 버스 투어를 판매하며, 일부 투어에는 비에이 아오이이케 방문과 겨울 스노모빌 옵션이 포함됩니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/hokkaido-winter-tours", title: "홋카이도 겨울 투어" },
        { href: "/guides/attractions/furano-biei-tour", title: "후라노·비에이 투어(영어)" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 일정(영어)" },
        { href: "/ko/guides/attractions/hokkaido-7-day-itinerary", title: "홋카이도 7일 여행" },
      ]}
      banner={{
        title: "눈 덮인 아사히야마 동물원",
        desc: "삿포로에서 아사히야마 동물원까지 가는 버스 투어입니다.",
        label: "아사히야마 동물원 투어 보기 →",
      }}
    />
  );
}
