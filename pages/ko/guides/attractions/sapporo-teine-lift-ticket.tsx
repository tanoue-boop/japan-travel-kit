import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { kiroroLiftPassShuttleFromSapporo, teineNightSkiingTour } from "../../../../lib/klook-links";
import { teineBusLiftTicket, sapporoKokusaiLiftTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/sapporo-teine-lift-ticket) as of 2027-01-03 (task
// jtk-20270103-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Sapporo Teine's
// own page (sapporo-teine.com/snow/lift-time) on 28 Nov 2026; nothing is added. Title term: 삿포로 테이네
// 스키장 리프트권 가격 (Naver / Google Korea; 테이네 as on japan.travel/ko and the ko sapporo-ski-day-trip
// body). Klook keeps aid=119070 (no spare ad id on 3 Jan 2027).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/sapporo-teine-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://sapporo-teine.com/snow/lift-time";
const HOURS = "https://sapporo-teine.com/snow/lift-time";
const BUS_URL = klookFor(teineBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoSapporoTeineLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="삿포로 테이네 리프트권"
      title="삿포로 테이네 스키장 리프트권 가격 2026-27: 야간권"
      description="삿포로 테이네 스키장 리프트권 2026-27: 12월 19일부터 성인 1일권 현장 ¥9,800, 온라인 ¥8,800. 야간권·어린이 요금 정리."
      h1={<>삿포로 테이네 스키장 리프트권 가격 2026-27: <br />1일권·야간권</>}
      subtitle="2026-27 시즌 삿포로 테이네에서 하루 또는 저녁에 스키를 타는 비용과 현장 매표소·온라인 요금 차이, 삿포로 시내 출발 버스와 리프트권 패키지를 정리했습니다."
      badges={[`${CHECKED} 확인`, "온라인 ¥8,800", "야간 16:00~20:00"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            정규 시즌(2026년 12월 19일~2027년 3월 7일) <strong>삿포로 테이네 성인 1일권은 현장 매표소에서 ¥9,800, 온라인으로 사면 ¥8,800</strong>입니다. 65세 이상과 13~18세 청소년은 ¥8,500(온라인 ¥7,500), 4~12세 어린이는 ¥6,500(온라인 ¥5,500)입니다. 3세 이하 어린이는 무료로 리프트를 탈 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            1일권은 야간 스키 운영이 끝날 때까지 사용할 수 있고, 16:00~20:00 야간권은 ¥3,900(온라인 ¥2,900)입니다. 테이네는 삿포로시 안의 테이네구에 있습니다. 클룩에서는 삿포로 시내 출발 왕복 버스와 리프트권을 함께 판매합니다. 삿포로 테이네 공식 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "클룩에서 테이네 버스와 리프트권 보기 →" }}
      stats={[
        { label: "1일권 온라인", value: "¥8,800" },
        { label: "1일권 현장 매표소", value: "¥9,800" },
        { label: "야간권 온라인", value: "¥2,900" },
        { label: "어린이(4~12세) 온라인", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 온라인으로 사면 1일권이 ¥1,000 저렴합니다. 차 없이 간다면 삿포로 시내에서 출발하는 버스와 리프트권 패키지가 가장 간편합니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "삿포로 테이네 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              아래는 정규 시즌 요금입니다. 12월 19일 이전 성인 1일권은 ¥9,400(온라인 ¥8,400), 3월 8일~28일에는 ¥7,600(온라인 ¥6,600)입니다. 온라인 구매에는 회원 가입이 필요하며, 받은 QR 코드는 하이랜드 스키 센터 4층 또는 올림피아 스키 센터 3층의 기계에서 IC 카드로 교환합니다.
            </p>
          ),
          table: {
            head: ["리프트권(12/19~3/7)", "현장 매표소", "온라인"],
            rows: [
              ["1일권, 성인", "¥9,800", "¥8,800"],
              ["5시간권, 성인", "¥7,600", "¥6,600"],
              ["야간권, 성인", "¥3,900", "¥2,900"],
              ["1일권, 65세 이상·13~18세", "¥8,500", "¥7,500"],
              ["1일권, 어린이(4~12세)", "¥6,500", "¥5,500"],
              ["25시간권, 성인", "—", "¥28,500"],
            ],
            note: (
              <>
                공식 요금 기준, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 출처 보기</a>.{" "}
                클룩에서는 버스와 리프트권 패키지를 별도의 요금으로 판매합니다.
              </>
            ),
          },
        },
        {
          label: "운영 시간과 교통",
          title: "시즌 기간과 야간 스키 시간은 어떻게 되나요?",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              시즌 초반은 개장일부터 2026년 12월 18일까지, 정규 시즌은 2026년 12월 19일부터 2027년 3월 7일까지, 봄 시즌은 2027년 3월 8일부터 28일까지입니다. 야간권은 16:00~20:00에 사용할 수 있고, 1일권은 야간 스키 운영이 끝날 때까지 사용할 수 있습니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정 보기</a>.
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "클룩에서 테이네 패키지 예약하기 →" }],
        },
      ]}
      sameDay={{
        heading: "같은 여행에서: 삿포로에서 가는 다른 스키장",
        intro: "대형 스키장 중 삿포로 시내에서 가장 가까운 곳이 테이네입니다. 다른 스키장은 이틀째 일정으로 다녀올 수 있습니다.",
        tours: [
          withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
            title: "삿포로 출발 키로로 6시간 리프트권 + 왕복 셔틀",
            desc: "삿포로에서 출발해 키로로의 파우더 스노를 즐기는 당일치기 일정으로, 왕복 스키 셔틀버스와 6시간 리프트권을 한 번에 예약합니다",
          }),
          withKlookLocale(sapporoKokusaiLiftTicket, LOCALE, {
            title: "삿포로 국제 스키장 리프트권",
            desc: "삿포로시 남쪽, 조잔케이 위쪽에 있는 삿포로 국제 스키장의 리프트권입니다",
          }),
          withKlookLocale(teineNightSkiingTour, LOCALE, {
            title: "삿포로 출발 테이네 야간 스키 투어",
            desc: "픽업, 장비 대여, 리프트권이 포함된 테이네 야간 스키 일정으로, 낮에 삿포로 시내를 먼저 관광하려는 여행자에게 적합합니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          삿포로 시내에서 갈 수 있는 다른 스키장은 <Link href="/ko/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>삿포로 스키장 당일치기</Link>를 참고하세요.
          나머지 일정은 <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>삿포로 3일 여행 일정(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/sapporo-snow-festival-tours" style={linkStyle}>삿포로 눈축제 투어</Link>,{" "}
          <Link href="/ko/guides/attractions/hokkaido-winter-tours" style={linkStyle}>홋카이도 겨울 투어</Link>를 참고하세요. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "삿포로 테이네 리프트권은 얼마인가요?",
          a: `2026년 12월 19일부터 2027년 3월 7일까지 성인 1일권은 현장 매표소에서 ¥9,800, 온라인으로 ¥8,800입니다. ${CHECKED} 확인.`,
        },
        {
          q: "테이네에서 야간 스키를 탈 수 있나요?",
          a: "네. 야간권은 16:00~20:00에 사용할 수 있으며, 성인 요금은 현장 매표소 ¥3,900, 온라인 ¥2,900입니다.",
        },
        {
          q: "온라인으로 산 리프트권은 어떻게 사용하나요?",
          a: "받은 QR 코드를 하이랜드 스키 센터(4층) 또는 올림피아 스키 센터(3층)의 기계에서 IC 카드로 교환합니다.",
        },
        {
          q: "어린이는 무료인가요?",
          a: "3세 이하 어린이는 무료로 리프트를 탈 수 있습니다. 4~12세는 정규 시즌 1일권이 현장 매표소 ¥6,500, 온라인 ¥5,500입니다.",
        },
        {
          q: "테이네는 삿포로에 있나요?",
          a: "네. 삿포로 테이네는 삿포로시 안의 테이네구에 있습니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/sapporo-ski-day-trip", title: "삿포로 스키장 당일치기" },
        { href: "/guides/attractions/sapporo-kokusai-lift-ticket", title: "삿포로 국제 스키장 리프트권 가격(영어)" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "키로로 리프트권 가격(영어)" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "삿포로 3일 여행 일정(영어)" },
      ]}
      banner={{
        title: "삿포로 시내에서 테이네까지",
        desc: "왕복 버스와 리프트권이 포함됩니다.",
        label: "테이네 패키지 보기 →",
      }}
    />
  );
}
