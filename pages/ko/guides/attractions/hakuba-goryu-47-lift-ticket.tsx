import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaExpressBusTokyo } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental, tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-goryu-47-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, three sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Figures are the English page's: hakuba47.co.jp/en/ and
// /ja/lift-tickets/ re-read 21 Dec 2026 (prices unchanged; online early bird and window early rate ended 15 Dec),
// hakuba47.co.jp/ja/news/news-3493/ (Hakuba47 reopens almost fully on 22 Dec) and the 2025-26 night-skiing notice
// hakubavalley.com/info_en/5844/. Title term: 하쿠바 고류 리프트권 (Naver / Google Korea), Hakuba47 as 하쿠바 47.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hakuba-goryu-47-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NIGHT = "https://www.hakubavalley.com/info_en/5844/";
const OFFICIAL = "https://hakuba47.co.jp/en/lift-tickets/";
const HOURS = "https://hakuba47.co.jp/en/lift-tickets/";
const TICKET_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoHakubaGoryu47LiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="하쿠바 고류·하쿠바 47 리프트권"
      title="하쿠바 고류 리프트권 가격 2026-27: 하쿠바 47 공통 1일 ¥10,000"
      description="하쿠바 고류 리프트권 가격: 하쿠바 47 공통 1일권은 매표소 ¥10,000, 온라인 ¥9,500, 온라인 3일권 ¥25,000. 얼리버드는 종료."
      h1={<>하쿠바 고류 리프트권 가격 2026-27: <br />하쿠바 47 공통 1일 ¥10,000</>}
      subtitle="지금 하쿠바 47·고류 공통 리프트권의 매표소와 온라인 가격을 나이별로 정리하고, 다일권·봄 시즌 요금과 야간 스키도 확인했습니다."
      badges={[`${CHECKED} 확인`, "온라인 ¥9,500", "13~22세 ¥6,500"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="goryu" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>하쿠바 고류·하쿠바 47 공통 1일 리프트권은 성인(23~64세) 기준 매표소 ¥10,000, 온라인 ¥9,500</strong>이며, 리프트권 한 장으로 서로 연결된 두 구역을 모두 이용할 수 있습니다. 지금 가장 싸게 사는 방법은 온라인 구매입니다. 3일권은 ¥25,000(하루 약 ¥8,330, 연속되지 않은 날에도 사용 가능)이고, 2027년 3월 10일 이후 봄 시즌 1일권은 온라인 ¥8,500입니다. 13~22세 청소년은 ¥6,500(매표소에서만 판매, 신분증 필요), 6~12세 어린이는 ¥4,500, 65~79세는 ¥9,500입니다. ¥7,500 온라인 얼리버드 1일권은 2026년 12월 15일에 판매가 종료되었습니다.
          </p>
          <p className={styles.bodyText}>
            모든 가격에는 리프트 카드 보증금 ¥500이 포함되어 있으며, 스키장에 있는 보증금 환급기에서 돌려받을 수 있습니다. 눈 부족으로 휴업했던 하쿠바 47은 2026년 12월 22일에 거의 전면 재개장합니다. 하쿠바에서 야간 스키를 운영하는 곳은 고류입니다(지난 시즌 18:00~21:30, 하쿠바 밸리 공통권으로는 이용 불가). 클룩에서는 공통 리프트권에 스키 또는 스노보드 장비 대여가 포함된 세트를 판매합니다. 최종 확인: {CHECKED}(하쿠바 47 공식 리프트권 페이지와 공지).
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 하쿠바 47·고류 리프트권 보기 →" }}
      stats={[
        { label: "1일권, 온라인", value: "¥9,500" },
        { label: "1일권, 매표소", value: "¥10,000" },
        { label: "청소년(13~22세)", value: "¥6,500" },
        { label: "어린이(6~12세)", value: "¥4,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 22세까지 적용되는 청소년 요금을 꼭 확인하세요. 23세 미만이라면 온라인으로 사지 말고 매표소에서 여권을 제시하고 구매하세요.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "하쿠바 고류·하쿠바 47 1일권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              성인 1일권은 매표소 ¥10,000, 온라인 ¥9,500입니다. 2일권과 3일권은 시즌 중 연속되지 않은 날에도 사용할 수 있습니다. 보증금 환급기는 하쿠바 47, 고류 에스칼 플라자, 이이모리에 있습니다.
            </p>
          ),
          table: {
            head: ["리프트권", "어린이(6~12세)", "청소년(13~22세)", "성인(23~64세)", "65~79세"],
            rows: [
              ["1일권, 온라인(첫 구매)", "¥4,300", "매표소에서만 판매", "¥9,500", "¥9,000"],
              ["1일권, 매표소", "¥4,500", "¥6,500", "¥10,000", "¥9,500"],
              ["2일권, 온라인", "¥7,800", "매표소에서만 판매", "¥17,500", "¥17,000"],
              ["3일권, 온라인", "¥11,300", "매표소에서만 판매", "¥25,000", "¥24,500"],
              ["1일권, 온라인, 봄 시즌(3월 10일 이후)", "¥3,800", "매표소에서만 판매", "¥8,500", "—"],
              ["1일권, 매표소, 봄 시즌", "¥4,000", "¥6,500", "¥9,000", "—"],
              ["2일권, 매표소", "¥8,000", "¥11,500", "¥18,500", "¥17,500"],
              ["3일권, 매표소", "¥11,500", "¥16,500", "¥26,000", "¥25,000"],
              ["1일권, 온라인 얼리버드(2026년 12월 15일 종료)", "¥3,800", "—", "¥7,500", "—"],
            ],
            note: (
              <>
                최종 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>hakuba47.co.jp/en/lift-tickets/</a>.{" "}
                매표소 시즌 초 요금(¥9,000)도 12월 15일까지만 적용되었습니다. 가격에는 환급 가능한 리프트 카드 보증금 ¥500이 포함되어 있습니다. 클룩은 장비 대여가 포함된 리프트권을 자체 가격으로 판매합니다.
              </>
            ),
          },
        },
        {
          label: "야간 스키",
          title: "하쿠바 고류에서 야간 스키를 탈 수 있나요?",
          body: (
            <p className={styles.bodyText}>
              네. 하쿠바 밸리에서 야간 스키를 운영하는 곳은 고류입니다. 2025-26 시즌에는 3월 하순까지 도오미·이이모리 슬로프에서 18:00~21:30에 운영했으며, 하쿠바 밸리 공통권으로는 야간 스키를 이용할 수 없었습니다. 2026년 12월 11일 기준 2026-27 시즌 야간 스키 일정과 가격은 아직 발표되지 않았습니다.{" "}
              <a href={NIGHT} target="_blank" rel="noopener" style={linkStyle}>하쿠바 밸리 공지(2025-26)</a>. 핫포오네는 야간 스키를 운영하지 않습니다.{" "}
              <Link href="/ko/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>하쿠바 핫포오네 리프트권 가격</Link>을 참고하세요.
            </p>
          ),
        },
        {
          label: "운영 기간과 가는 방법",
          title: "더 싼 봄 시즌 요금은 언제부터인가요?",
          stay22: "goryu",
          body: (
            <p className={styles.bodyText}>
              봄 시즌 요금은 온라인 기준 2027년 3월 10일 이후에 적용됩니다(일본어 매표소 공지에는 매표소 요금이 3월 15일부터라고 나와 있습니다). 시즌 초 요금과 온라인 얼리버드는 모두 2026년 12월 15일에 종료되었습니다. 반일권은 리프트 운행 시작부터 13:00까지, 또는 12:00부터 운행 종료까지 사용할 수 있습니다. 리프트 카드에 온라인으로 리프트권을 충전해 다른 날이나 하쿠바 밸리의 다른 스키장에서도 사용할 수 있습니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 하쿠바 47·고류 리프트권 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 보면 좋은 하쿠바 밸리의 다른 스키장",
        intro: "하쿠바의 다른 큰 스키장 리프트권과 도쿄 출발 버스도 같은 방법으로 예약할 수 있습니다.",
        tours: [
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "하쿠바 핫포오네: 도쿄 왕복 버스, 리프트권, 장비 대여",
            desc: "핫포오네 곤돌라·리프트 공통권, 스키 또는 스노보드 장비 대여, 도쿄 왕복 버스가 포함된 상품입니다",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "츠가이케 고원 리프트권(장비 대여 선택)",
            desc: "하쿠바 밸리 최북단 츠가이케 고원의 1일 리프트권으로, 장비와 스키복 대여를 선택할 수 있습니다",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "하쿠바 고속버스(도쿄·요코하마⇔하쿠바)",
            desc: "도쿄역(가지바시 주차장) 또는 요코하마와 하쿠바 스키장 정류장을 잇는 직행버스로, 야간버스도 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          도쿄나 다른 스키장에서 하쿠바로 가는 방법은 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>하쿠바 스키 투어(영어)</Link>와{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>을 보세요. 고류 또는 핫포 지역의 숙소는{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>하쿠바 숙소 지역 가이드(영어)</Link>를 참고하세요. 나가노 출발 버스는 하쿠바 고류에 가장 먼저 정차하며, 자세한 내용은{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>도쿄에서 하쿠바 가는 법(영어)</Link>에 있습니다. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "하쿠바 고류나 하쿠바 47 리프트권은 얼마인가요?",
          a: `하쿠바 47·고류 공통 1일권은 성인 기준 매표소 ¥10,000, 온라인 ¥9,500입니다. 온라인 3일권은 ¥25,000이고, 봄 시즌(2027년 3월 10일 이후)에는 1일 온라인 ¥8,500, 매표소 ¥9,000입니다. ${CHECKED} 확인.`,
        },
        {
          q: "아직 고류 얼리버드 리프트권이 있나요?",
          a: `아니요. 온라인 얼리버드 1일권(성인 ¥7,500, 어린이 ¥3,800)은 2026년 12월 15일에 판매가 종료되었습니다. 지금 가장 싼 것은 온라인 구매로, 1일 ¥9,500 또는 3일 ¥25,000입니다. ${CHECKED} 확인.`,
        },
        {
          q: "하쿠바 고류에서 야간 스키를 탈 수 있나요?",
          a: "고류는 2025-26 시즌 도오미·이이모리 슬로프에서 18:00~21:30에 야간 스키를 운영했으며, 하쿠바 밸리 공통권으로는 야간 스키를 이용할 수 없었습니다. 2026년 12월 11일 기준 2026-27 시즌 야간 스키 일정은 아직 발표되지 않았습니다.",
        },
        {
          q: "고류와 하쿠바 47을 함께 쓸 수 있는 리프트권이 있나요?",
          a: "네. 하쿠바 47과 하쿠바 고류는 서로 연결된 두 구역에서 모두 사용할 수 있는 공통 리프트권 하나를 판매합니다. 2일권과 3일권은 시즌 중 연속되지 않은 날에도 사용할 수 있습니다. 하쿠바의 다른 스키장도 이용하려면 하쿠바 밸리 공통권이 필요합니다.",
        },
        {
          q: "청소년 할인이 있나요?",
          a: "네. 13~22세는 하루 ¥6,500이며, 생년월일이 적힌 신분증을 제시해야 하며 티켓 센터에서만 구매할 수 있습니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "하쿠바 스키 투어(영어)" },
        { href: "/ko/guides/attractions/hakuba-happo-one-lift-ticket", title: "하쿠바 핫포오네 리프트권 2026-27" },
        { href: "/ko/guides/attractions/tsugaike-kogen-lift-ticket", title: "츠가이케 리프트권 요금" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "일본 스키 여행 일정(영어)" },
      ]}
      banner={{
        title: "장비 대여와 함께 하쿠바 47·고류 리프트권",
        desc: "공통 리프트권과 장비 대여 세트.",
        label: "하쿠바 47·고류 리프트권 보기 →",
      }}
    />
  );
}
