import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaSkiSnowboardRental, naganoHakubaShuttleBus } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-happo-one-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-TR02): same answer, stats, two sections, one table, ski cards under the main CTA,
// same-day cards, links, five FAQ, related cards and banner, in the same order. Every figure is the
// English page's, read from happo-one.jp/en/ticket/ and happo-one.jp/ticket/ (checked 3 Dec 2026);
// nothing is added. Title term: 하쿠바 핫포오네 리프트권 — the spelling of the Korean results for the
// query (todolist-japan.com/ko Happo-one ski guide) and of the ko tsugaike-kogen-lift-ticket edition.
// 11 Dec 2026 (task jtk-20261211-C02): follows the English page's CTR edit — ¥9,800 in the title, night-skiing
// section with the lift-hours table, snow status (happo-one.jp/news/40106/), FAQ "지금 운영?" and "야간 스키?".
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hakuba-happo-one-lift-ticket";
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.happo-one.jp/en/ticket/";
const HOURS = "https://www.happo-one.jp/en/ticket/";
const LIFTS = "https://www.happo-one.jp/gelande/lift";
const NEWS = "https://www.happo-one.jp/news/40106/";
const TICKET_URL = klookFor(hakubaHapponeBusLiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoHakubaHappoOneLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="hakuba" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="하쿠바 핫포오네 리프트권"
      title="하쿠바 핫포오네 리프트권 2026-27: 1일 ¥9,800·얼리버드"
      description="하쿠바 핫포오네 리프트권 가격: 성수기 성인 1일 ¥9,800, 시즌 초·봄 ¥6,400. 얼리버드는 11월 30일 판매 종료, 야간 스키는 없습니다."
      h1={<>하쿠바 핫포오네 리프트권 2026-27: <br />1일 ¥9,800·얼리버드</>}
      subtitle="2026-27 시즌 하쿠바 핫포오네 스키장의 시기별 1일권 가격, 어린이·65세 이상 요금, 야간 스키, 하쿠바 밸리 공통권이 더 나은 경우를 정리했습니다."
      badges={[`${CHECKED} 확인`, "성수기 ¥9,800", "얼리버드 11월 30일 판매 종료"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>핫포오네 1일권은 성수기(2026년 12월 19일~2027년 3월 22일) 성인(18~64세) ¥9,800</strong>이고, 시즌 초(12월 1~18일)와 봄 시즌에는 ¥6,400입니다. <strong>얼리버드 온라인 리프트권은 2026년 10월 1일부터 11월 30일까지 판매했으며 지금은 판매가 끝났습니다</strong>. 일본 마이넘버 카드가 없는 여행자가 살 수 있었던 얼리버드 리프트권은 ¥16,600의 2일권뿐이었습니다. 2026-27 시즌 핫포오네에는 야간 스키가 없습니다. 어린이(6~17세)는 절반 요금(성수기 ¥4,900), 65세 이상은 ¥9,500이며, 5세 이하 유아는 무료입니다.
          </p>
          <p className={styles.bodyText}>
            <strong>적설 상황:</strong> 핫포오네는 2026년 12월 11일, 적설량 부족으로 스키장 운영 재개를 연기했으며 재개일은 공식 사이트에서 알립니다. 곤돌라와 알펜 쿼드 리프트는 관광용으로 운행합니다(
            <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>공식 공지</a>). 하쿠바 밸리의 다른 스키장도 이용하려면 하쿠바 밸리 공통권(성인 하루 ¥11,100)을 확인하세요. 10개 스키장과 하쿠바 밸리 셔틀버스를 이용할 수 있습니다. 클룩에서는 도쿄 왕복 버스, 리프트권, 장비 대여가 포함된 핫포오네 패키지를 판매합니다. 하쿠바 핫포오네 공식 리프트권 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 핫포오네 패키지 보기 →" }}
      stats={[
        { label: "1일권, 성수기", value: "¥9,800" },
        { label: "1일권, 시즌 초·봄", value: "¥6,400" },
        { label: "어린이(6~17세), 성수기", value: "¥4,900" },
        { label: "하쿠바 밸리 공통권", value: "¥11,100" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 핫포오네에서만 스키를 탄다면 핫포오네 리프트권으로 충분합니다. 고류, 츠가이케, 이와타케에서 스키를 타는 날에는 ¥1,300을 더 내고 하쿠바 밸리 공통권을 사세요.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "2026-27 핫포오네 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              현장 매표소 요금입니다. 어린이는 6~17세이며, 중고등학생은 학생증을 제시합니다. 2일권은 연속된 날짜가 아니어도 사용할 수 있습니다. 날씨로 리프트 운행이 중단되면 다른 날짜에 리프트권을 사용할 수 있지만 환불은 되지 않습니다. 기존 IC 리프트권에 온라인으로 충전하면 조금 저렴합니다(성수기 하루 ¥9,500).
            </p>
          ),
          table: {
            head: ["리프트권", "성인(18~64세)", "어린이(6~17세)", "65세 이상"],
            rows: [
              ["1일권, 성수기", "¥9,800", "¥4,900", "¥9,500"],
              ["2일권, 성수기", "¥19,600", "¥9,800", "¥19,000"],
              ["반일권, 성수기", "¥8,100", "¥4,050", "—"],
              ["1일권, 시즌 초(12월 1~18일)", "¥6,400", "¥3,200", "¥6,000"],
              ["1일권, 봄 시즌(3월 23일부터)", "¥6,400", "¥3,200", "¥6,000"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/en/ticket/</a>.{" "}
                하쿠바 밸리 공통권은 나이 구분이 다르며, 13세 이상은 하루 ¥11,100, 6~12세는 ¥6,400입니다. 클룩은 패키지를 자체 판매가로 판매합니다.
              </>
            ),
          },
        },
        {
          label: "야간 스키와 리프트 운행 시간",
          title: "핫포오네에서 야간 스키를 탈 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026-27 시즌에는 야간 스키가 없습니다. 핫포오네의 리프트권·리프트 페이지에는 야간권도 저녁 운행 리프트도 없으며, 주요 리프트는 15:10~15:30쯤 운행을 마칩니다. 하쿠바 밸리에서 야간 스키를 타려면 지난 시즌 18:00~21:30에 토미·이이모리 슬로프에서 야간 영업을 한 하쿠바 고류를 확인하세요(
              <Link href="/ko/guides/attractions/hakuba-goryu-47-lift-ticket" style={linkStyle}>하쿠바 고류·47 리프트권</Link>).
            </p>
          ),
          table: {
            head: ["리프트", "첫 운행", "마지막 운행"],
            rows: [
              ["요약: 주간 운행만, 야간 리프트 없음", "8:00부터", "15:10~15:30쯤"],
              ["아담 곤돌라", "8:00", "상행 마지막 운행 14:00, 하행 마지막 운행 16:00"],
              ["파노라마", "8:15", "15:30"],
              ["국제 3", "8:15", "15:20"],
              ["알펜 쿼드", "8:30", "15:10"],
              ["구로비시 쿼드", "8:40", "15:10"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11.{" "}
                <a href={LIFTS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/gelande/lift</a>{" "}
                (2026년 12월 8일 게시된 운행 시간이며, 적설과 날씨에 따라 바뀝니다).
              </>
            ),
          },
        },
        {
          label: "운영 기간과 가는 방법",
          title: "시즌 초·성수기·봄 시즌은 언제인가요?",
          stay22: "hakuba",
          body: (
            <p className={styles.bodyText}>
              시즌 초는 2026년 12월 1일부터 18일까지, 성수기는 2026년 12월 19일부터 2027년 3월 22일까지, 봄 시즌은 2027년 3월 23일부터 5월 5일까지입니다. 얼리버드 온라인 리프트권은 2026년 10월 1일부터 11월 30일까지 판매했으며 지금은 판매가 끝났습니다. 하쿠바 밸리 공통권이 있으면 스키를 타는 날 하쿠바 밸리 셔틀버스도 이용할 수 있습니다. 신주쿠 출발 고속버스와 나가노 출발 버스 모두 핫포오네 정류장인 핫포 버스터미널에 정차합니다. 겨울 요금은{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>도쿄에서 하쿠바 가는 법: 버스와 신칸센 비교(영어)</Link>에 정리했습니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 핫포오네 패키지 예약하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 이용하면 좋은 서비스: 하쿠바 교통과 장비 대여",
        intro: "하쿠바 여행에는 대부분 나가노나 도쿄에서 오는 버스와 장비 대여 세트도 필요합니다.",
        tours: [
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "하쿠바 스키·스노보드 렌털(1~7일)",
            desc: "이용 일수에 따라 요금이 정해지는 하쿠바 마을의 장비 대여 패키지로, 당일 아침 줄을 서지 않고 미리 예약할 수 있습니다",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "나가노역~하쿠바 셔틀버스",
            desc: "나가노역 동쪽 출구에서 하쿠바 47, 핫포, 이와타케, 츠가이케로 가는 SNOWLINER 버스로, 스키와 스노보드를 실을 수 있습니다",
          }),
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "하쿠바 고류·하쿠바 47 리프트권＋장비 대여",
            desc: "서로 연결된 하쿠바 고류와 하쿠바 47 구역의 공통 리프트권에 스키 또는 스노보드 장비 세트가 포함됩니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          도쿄와 다른 스키장에서 가는 방법은 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>하쿠바 스키 투어(영어)</Link>와{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>을 보세요. 5일 일정 중 하루를 핫포오네에서 보내는 방법은{" "}
          <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>하쿠바 스키 일정(영어)</Link>에 있습니다. 리프트와 가까운 숙소는{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>하쿠바 숙소 지역(영어)</Link>(핫포, 와다노, 에코랜드, 고류)을, 도쿄에서 가는 열차와 버스는{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>도쿄에서 하쿠바 가는 법(영어)</Link>을 참고하세요. 주변 여행지는{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>노자와 온천 스키장 가이드(영어)</Link>와{" "}
          <Link href="/ko/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>지고쿠다니 원숭이 공원 투어</Link>를 보세요. 북쪽에 있는 하쿠바 이와타케 스키장의 리프트권 가격은{" "}
          <Link href="/guides/attractions/hakuba-iwatake-lift-ticket" hrefLang="en" style={linkStyle}>해당 가이드(영어)</Link>에서 확인할 수 있습니다. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "핫포오네 리프트권은 얼마인가요?",
          a: `성인 1일권은 2026년 12월 19일부터 2027년 3월 22일까지 ¥9,800이고, 시즌 초(12월 1~18일)와 2027년 3월 23일부터는 ¥6,400입니다. ${CHECKED} 확인.`,
        },
        {
          q: "핫포오네 얼리버드 리프트권이 있나요?",
          a: `아니요. 2026-27 시즌 얼리버드 리프트권은 더 이상 판매하지 않습니다. 핫포오네는 2026년 10월 1일부터 11월 30일까지 얼리버드 온라인 리프트권을 판매했고 판매는 끝났습니다. 대부분 마이넘버 카드 소지자(일본 거주자)용이었으며, 누구나 살 수 있었던 얼리버드 2일권은 ¥16,600이었습니다. 지금 온라인으로 새로 사는 1일권은 매표소와 같은 가격(성수기 ¥9,800)이고, 기존 IC 카드에 충전하면 ¥9,500입니다. ${CHECKED} 확인.`,
        },
        {
          q: "핫포오네는 지금 운영하나요?",
          a: "2026년 12월 11일 기준 스키 영업은 하지 않습니다. 적설량 부족으로 슬로프 운영 재개를 연기했으며 재개일은 공식 사이트에 공지됩니다. 곤돌라와 알펜 쿼드는 관광용으로 운행합니다. 시즌은 시즌 초(12월 1~18일), 성수기(2026년 12월 19일~2027년 3월 22일), 봄 시즌(2027년 5월 5일까지)입니다.",
        },
        {
          q: "핫포오네에서 야간 스키를 탈 수 있나요?",
          a: "2026-27 시즌에는 야간 스키가 없으며, 리프트는 15:10~15:30쯤 운행을 마칩니다. 하쿠바 고류는 2025-26 시즌 18:00~21:30에 토미·이이모리 슬로프에서 야간 스키를 운영했으며, 하쿠바 밸리 공통권으로는 이용할 수 없습니다.",
        },
        {
          q: "하쿠바 밸리 공통권은 무엇인가요?",
          a: "핫포오네, 고류, 하쿠바 47, 이와타케, 츠가이케를 포함한 10개 스키장의 공통 리프트권입니다. 13세 이상은 하루 ¥11,100이며, 스키를 타는 날에는 하쿠바 밸리 셔틀버스도 이용할 수 있습니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "하쿠바 스키 투어(영어)" },
        { href: "/ko/guides/attractions/hakuba-goryu-47-lift-ticket", title: "하쿠바 고류·47 리프트권 2026-27" },
        { href: "/ko/guides/attractions/tsugaike-kogen-lift-ticket", title: "츠가이케 리프트권 요금" },
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "노자와 온천 리프트권 요금(영어)" },
      ]}
      banner={{
        title: "도쿄에서 핫포오네까지 한 번에 예약",
        desc: "버스, 리프트권, 장비 대여를 함께 예약합니다.",
        label: "핫포오네 패키지 보기 →",
      }}
    />
  );
}
