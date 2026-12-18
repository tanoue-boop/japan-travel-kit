import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-05 (task
// jtk-20261205-TR02): same answer, stats, two sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from
// tsugaike.gr.jp/snow/price on 28 Nov 2026; nothing is added. Title term: 츠가이케 리프트권 — 츠가이케
// as Korean results write the resort (haveagood-holiday.com/ko "츠가이케 마운틴 리조트",
// matcha-jp.com/ko), 리프트권 as on the niseko-lift-ticket edition.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const HOURS = "https://www.tsugaike.gr.jp/snow/price";
const TICKET_URL = klookFor(tsugaikeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoTsugaikeKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="츠가이케 리프트권"
      title="츠가이케 리프트권 2026-27: 하쿠바 1일권 요금"
      description="하쿠바 츠가이케 고원 스키장 리프트권: 성인 1일 ¥9,800, 초등학생 ¥7,000, 시즌 초·봄 ¥8,000, 얼리버드 ¥6,500."
      h1={<>츠가이케 리프트권 2026-27: <br />하쿠바 츠가이케 고원 스키장 1일권과 얼리버드 요금</>}
      subtitle="2026-27 시즌 하쿠바 츠가이케 고원 스키장의 1일권 요금, 얼리버드와 봄 요금, 초보자 리프트권, 이번 시즌에 바뀐 점을 정리했습니다."
      badges={[`${CHECKED} 확인`, "1일 ¥9,800", "야간 스키 없음"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>츠가이케 1일권은 성인(중학생 이상) ¥9,800</strong>, 초등학생 ¥7,000이고, 60세 이상과 학생증이 있는 중고등학생은 ¥8,000입니다. 이 매표소 요금은 2026년 12월 12일부터 2027년 3월 22일까지 적용됩니다.
          </p>
          <p className={styles.bodyText}>
            시즌 개장일부터 12월 11일까지, 그리고 2027년 3월 23일부터 5월 5일까지는 성인 1일권이 ¥8,000입니다. 얼리버드 1일권(¥6,500)은 2026년 11월 30일까지만 판매합니다. 2026-27 시즌에는 야간 스키를 운영하지 않습니다. 클룩에서는 장비 대여 옵션을 선택할 수 있는 1일권을 판매합니다. 츠가이케 공식 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 츠가이케 리프트권 보기 →" }}
      stats={[
        { label: "1일권, 성인", value: "¥9,800" },
        { label: "1일권, 초등학생(어린이)", value: "¥7,000" },
        { label: "시즌 초·봄 시즌", value: "¥8,000" },
        { label: "얼리버드(11월 30일까지)", value: "¥6,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 11월 30일까지 구매한다면 얼리버드 리프트권이 가장 저렴합니다. 그 이후 성수기 요금은 하루 ¥9,800입니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "츠가이케 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              현장 매표소 요금입니다. 2일권은 연속된 이틀 동안만 사용할 수 있습니다. 성인 1명당 미취학 어린이 1명이 무료로 리프트를 탈 수 있습니다. 60세 이상은 이용 당일 나이를 증명할 수 있는 서류를 제시해야 합니다. 온라인으로 구매하는 리프트권은 이전 방문 때 받은 IC 카드에 충전하는 방식이므로, 처음 방문하는 사람은 매표소나 패키지 상품으로 구매합니다.
            </p>
          ),
          table: {
            head: ["리프트권", "성인", "초등학생(어린이)", "60세 이상"],
            rows: [
              ["1일권", "¥9,800", "¥7,000", "¥8,000"],
              ["2일권(연속 이틀)", "¥17,400", "¥12,200", "¥14,300"],
              ["오전권 또는 오후권", "¥7,800", "¥5,500", "¥6,400"],
              ["초보자 구역 1일권", "¥5,900", "¥4,100", "—"],
              ["시즌 초·봄 시즌 1일권", "¥8,000", "¥5,600", "—"],
            ],
            note: (
              <>
                공식 요금, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 출처</a>.{" "}
                클룩은 장비 대여 옵션을 선택할 수 있는 리프트권을 자체 판매가로 판매합니다.
              </>
            ),
          },
        },
        {
          label: "운영 시간과 기간",
          title: "요금별 적용 기간은 언제인가요?",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              시즌 초·봄 시즌 요금은 시즌 개장일부터 2026년 12월 11일까지, 그리고 2027년 3월 23일부터 5월 5일까지 적용됩니다. 성수기 매표소 판매 기간은 2026년 12월 12일부터 2027년 3월 22일까지입니다. 오전권은 리프트 운행 시작부터 13:00까지, 오후권은 12:00부터 리프트 운행 종료까지 사용할 수 있습니다. 2026-27 시즌에는 야간 스키를 운영하지 않습니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 츠가이케 리프트권 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 이용하면 좋은 서비스: 하쿠바 교통과 다른 스키장",
        intro: "츠가이케는 하쿠바 밸리 북쪽 끝에 있으며, 다른 스키장과 같은 노선버스로 갈 수 있습니다.",
        tours: [
          withKlookLocale(tsugaikeBusLiftRental, LOCALE, {
            title: "하쿠바 츠가이케 고원: 도쿄 왕복 버스, 리프트권, 장비 대여",
            desc: "하쿠바 밸리 북쪽 끝의 츠가이케 고원 리프트권과 스키 또는 스노보드 장비 세트에 도쿄 왕복 버스가 포함됩니다",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "나가노역~하쿠바 셔틀버스",
            desc: "나가노역 동쪽 출구에서 하쿠바 47, 핫포, 이와타케, 츠가이케로 가는 SNOWLINER 버스로, 스키와 스노보드를 실을 수 있습니다",
          }),
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "하쿠바 핫포오네: 도쿄 왕복 버스, 리프트권, 장비 대여",
            desc: "핫포오네 곤돌라·리프트 공통권과 스키 또는 스노보드 장비 세트에 도쿄 왕복 버스가 포함됩니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          도쿄와 다른 스키장에서 츠가이케까지 가는 방법은 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>하쿠바 스키 투어(영어)</Link>와{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>을 보세요. 나가노현의 다른 스키장은{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>노자와 온천 스키장 가이드(영어)</Link>를 참고하세요. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "츠가이케 리프트권은 얼마인가요?",
          a: `성인 1일권은 2026년 12월 12일부터 2027년 3월 22일까지 매표소에서 ¥9,800이고, 시즌 초와 시즌 말에는 ¥8,000입니다. ${CHECKED} 확인.`,
        },
        {
          q: "얼리버드 리프트권이 있나요?",
          a: "네. 얼리버드 1일권은 성인 ¥6,500, 어린이 ¥4,600이며 2026년 11월 30일까지 판매합니다.",
        },
        {
          q: "츠가이케에서 야간 스키를 즐길 수 있나요?",
          a: "아니요. 츠가이케는 2026-27 시즌 야간 스키를 운영하지 않는다고 안내합니다.",
        },
        {
          q: "어린이는 무료인가요?",
          a: "성인 1명당 미취학 어린이 1명이 무료로 리프트를 탈 수 있습니다. 초등학생은 하루 ¥7,000입니다.",
        },
        {
          q: "처음 방문할 때도 온라인으로 리프트권을 살 수 있나요?",
          a: "온라인으로 구매하는 리프트권은 이전 방문 때 받은 IC 카드에 충전하는 방식입니다. 처음 방문하는 사람은 매표소나 클룩 리프트권 같은 패키지 상품으로 구매합니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "하쿠바 스키 투어(영어)" },
        { href: "/ko/guides/attractions/hakuba-happo-one-lift-ticket", title: "핫포오네 리프트권 요금" },
        { href: "/ko/guides/attractions/hakuba-goryu-47-lift-ticket", title: "하쿠바 47·고류 리프트권 요금" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "노자와 온천 스키장 가이드(영어)" },
      ]}
      banner={{
        title: "하쿠바 밸리 북쪽에서 즐기는 스키",
        desc: "장비 대여를 선택할 수 있는 츠가이케 1일권입니다.",
        label: "츠가이케 리프트권 보기 →",
      }}
    />
  );
}
