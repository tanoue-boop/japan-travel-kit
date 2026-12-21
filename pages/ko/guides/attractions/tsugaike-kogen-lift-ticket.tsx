import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, two sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Figures are the English page's: tsugaike.gr.jp/snow/price
// re-read 21 Dec 2026 (prices unchanged; early bird sold 1 Sep-30 Nov) and tsugaike.gr.jp/archives/19361
// (19 Dec 2026: first-ski rate extended from 12 Dec with no end date, adult 8,000 / child 5,600; open runs and
// lifts). Title term: 츠가이케 리프트권 — 츠가이케 as Korean results write the resort, 리프트권 as on the
// niseko-lift-ticket edition.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const NOTICE = "https://www.tsugaike.gr.jp/archives/19361";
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
      description="츠가이케 리프트권 2026-27: 지금은 1일 ¥8,000(시즌 초 요금 연장), 성수기 ¥9,800, 초등학생 ¥7,000. 얼리버드는 11월 30일에 종료."
      h1={<>츠가이케 리프트권 2026-27: <br />하쿠바 츠가이케 고원 스키장 1일권 요금</>}
      subtitle="지금 하쿠바 츠가이케에서 하루 스키를 타는 데 드는 요금, 연장된 시즌 초 요금, 성수기와 봄 시즌 요금, 초보자 리프트권, 지금 열려 있는 슬로프를 정리했습니다."
      badges={[`${CHECKED} 확인`, "지금 1일 ¥8,000", "야간 스키 없음"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="tsugaike" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>지금 츠가이케 1일권은 성인 ¥8,000</strong>(초등학생 ¥5,600)입니다. 산 위쪽만 스키를 탈 수 있어서 츠가이케가 시즌 초 요금을 2026년 12월 12일부터 연장했으며, 종료일은 아직 정해지지 않았습니다. 성수기 요금이 시작되면 <strong>매표소에서 ¥9,800</strong>(초등학생 ¥7,000, 60세 이상 ¥8,000)이며 2027년 3월 22일까지 적용되고, 3월 23일부터 5월 5일까지는 다시 ¥8,000입니다. ¥6,500 얼리버드 1일권은 2026년 11월 30일에 판매가 종료되었습니다.
          </p>
          <p className={styles.bodyText}>
            12월 19일에는 곤돌라 정상에서 내려오는 슬로프(한노키 상부와 츠가노모리)가 열려 있었고, 리프트 3기가 운행했습니다. 2일권은 ¥17,400(하루 ¥8,700)이며, 2026-27 시즌에는 야간 스키를 운영하지 않습니다. 클룩에서는 장비 대여 옵션을 선택할 수 있는 1일권을 판매합니다. 최종 확인: {CHECKED}(츠가이케 공식 요금 페이지와 12월 19일 공지).
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 츠가이케 리프트권 보기 →" }}
      stats={[
        { label: "지금 1일권(시즌 초 요금)", value: "¥8,000" },
        { label: "1일권, 성수기", value: "¥9,800" },
        { label: "2일권(하루당)", value: "¥8,700" },
        { label: "봄 시즌(3월 23일부터)", value: "¥8,000" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 연장된 시즌 초 요금이 적용되는 동안은 하루 ¥8,000입니다. 성수기에는 2일권(하루 ¥8,700)이나 ¥5,900 초보자 구역 리프트권을 사야 ¥9,800보다 싸게 탈 수 있습니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "츠가이케 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              시즌 초 요금이 적용되는 동안 성인 1일권은 ¥8,000이고, 그 후에는 매표소에서 ¥9,800입니다. 2일권은 연속된 이틀 동안만 사용할 수 있습니다. 성인 1명당 미취학 어린이 1명이 무료로 리프트를 탈 수 있습니다. 60세 이상은 이용 당일 나이를 증명할 수 있는 서류를 제시해야 합니다. 온라인으로 구매하는 리프트권은 이전 방문 때 받은 IC 카드에 충전하는 방식이므로, 처음 방문하는 사람은 매표소나 패키지 상품으로 구매합니다.
            </p>
          ),
          table: {
            head: ["리프트권", "성인", "초등학생(어린이)", "60세 이상"],
            rows: [
              ["지금 1일권 — 시즌 초 요금(12월 12일부터 연장, 종료일 미정)", "¥8,000", "¥5,600", "—"],
              ["1일권, 성수기(3월 22일까지)", "¥9,800", "¥7,000", "¥8,000"],
              ["2일권(연속 이틀)", "¥17,400", "¥12,200", "¥14,300"],
              ["오전권 또는 오후권", "¥7,800", "¥5,500", "¥6,400"],
              ["초보자 구역 1일권", "¥5,900", "¥4,100", "—"],
              ["1일권, 봄 시즌(3월 23일~5월 5일)", "¥8,000", "¥5,600", "—"],
              ["얼리버드 1일권(2026년 11월 30일 종료)", "¥6,500", "¥4,600", "—"],
            ],
            note: (
              <>
                최종 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>tsugaike.gr.jp/snow/price</a>{" "}
                및{" "}
                <a href={NOTICE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>12월 19일 공지</a>.{" "}
                하쿠바 밸리 공통권(13세 이상 1일 ¥11,100)으로도 츠가이케를 이용할 수 있습니다. 클룩은 장비 대여 옵션을 선택할 수 있는 리프트권을 자체 판매가로 판매합니다.
              </>
            ),
          },
        },
        {
          label: "운영 시간과 현황",
          title: "요금별 적용 기간은 언제이고, 지금 어디가 열려 있나요?",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              시즌 초 요금은 원래 2026년 12월 1~11일 예정이었지만 12월 12일부터 별도 공지가 있을 때까지 연장되었습니다. 12월 19일에는 곤돌라 정상에서 한노키 상부와 츠가노모리 슬로프가 열려 있었고, 이브 곤돌라, 한노키 고속 페어 리프트, 츠가 제2 페어 리프트가 운행했으며, 아래쪽 슬로프는 눈이 부족해 닫혀 있었습니다. 성수기 매표소 요금은 2027년 3월 22일까지, 봄 시즌 요금은 3월 23일부터 5월 5일까지 적용됩니다. 오전권은 리프트 운행 시작부터 13:00까지, 오후권은 12:00부터 리프트 운행 종료까지 사용할 수 있습니다. 2026-27 시즌에는 야간 스키를 운영하지 않습니다.{" "}
              <a href={NOTICE} target="_blank" rel="noopener" style={linkStyle}>공식 공지</a>.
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
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>을 보세요. 츠가이케나 다른 스키장 근처 숙소는{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>하쿠바 숙소 지역(영어)</Link>을 참고하세요. 나가노현의 다른 스키장은{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>노자와 온천 스키장 가이드(영어)</Link>, 바로 남쪽 스키장은{" "}
          <Link href="/ko/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>하쿠바 이와타케 리프트권 요금</Link>을 보세요. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "츠가이케 리프트권은 얼마인가요?",
          a: `성인 1일권은 지금 ¥8,000(2026년 12월 12일부터 별도 공지가 있을 때까지 연장된 시즌 초 요금)이고, 성수기에는 2027년 3월 22일까지 매표소에서 ¥9,800, 3월 23일부터 5월 5일까지는 다시 ¥8,000입니다. ${CHECKED} 확인.`,
        },
        {
          q: "아직 츠가이케 얼리버드 리프트권이 있나요?",
          a: "아니요. 얼리버드 1일권(성인 ¥6,500, 어린이 ¥4,600)은 2026년 11월 30일에 판매가 종료되었습니다. 지금 스키장 전체를 이용할 수 있는 가장 싼 1일권은 ¥8,000 시즌 초 요금이고, 성수기에는 2일권이 하루 ¥8,700입니다.",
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
