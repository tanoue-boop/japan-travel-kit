import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-03 (task
// jtk-20261203-TR02): same answer, stats, five sections, two tables, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// niseko.ne.jp, hanazononiseko.com, grand-hirafu.jp and annupuri.info on 3 Dec 2026; nothing is
// added. Title term: 니세코 리프트권 — the wording of the Korean ski-trip blogs in the results
// (tripstore.kr "니세코 유나이티드 리프트권", "니세코 리프트권 전산권·개별권"). Area names follow
// /ko/guides/attractions/niseko-ski-tours (그랜드 히라후, 하나조노, 니세코 빌리지, 안누푸리, 루스쓰).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-03", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const TICKET_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);
const RENTAL_URL = klookFor(nisekoSkiSnowboardRental.url, LOCALE);
const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KoNisekoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="nisekoLift" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="니세코 리프트권"
      title="니세코 리프트권 2026-27: 올 마운틴 패스 비교"
      description="니세코 리프트권: 올 마운틴 패스는 성수기 1일 ¥13,500, 평상시 ¥12,600, 히라후·하나조노 리프트권은 ¥12,500입니다."
      h1={<>니세코 리프트권 2026-27: <br />올 마운틴 패스와 개별 스키장 리프트권 비교</>}
      subtitle="2026-27 시즌 니세코 리프트권을 1일, 2일, 5일, 오후권, 야간권별로 정리하고, 4개 구역 공통 올 마운틴 패스와 그랜드 히라후·하나조노, 안누푸리 리프트권을 비교했습니다."
      badges={[`${CHECKED} 확인`, "성수기 1일 ¥13,500", "서로 연결된 4개 스키장"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            니세코 유나이티드 올 마운틴 패스(4개 구역 공통 리프트권) 1일권은 매표소 기준 <strong>성수기(2026년 12월 24일~2027년 2월 28일) 성인 ¥13,500</strong>, <strong>평상시(12월 12~23일, 3월 1~22일) ¥12,600</strong>입니다. 그랜드 히라후·하나조노 리프트권은 성수기 ¥12,500으로 ¥1,000 저렴하고, 안누푸리 단독 1일권은 ¥7,800으로 ¥5,700 저렴합니다. 올 마운틴 패스를 온라인으로 예매하면 성수기 1일권이 ¥12,800입니다.
          </p>
          <p className={styles.bodyText}>
            올 마운틴 패스 성수기 1일권은 4~12세 어린이의 경우 ¥8,100이며, 4세 미만은 무료입니다. 얼리 시즌(2026년 11월 28일~12월 11일) 리프트권은 스키장 현장에서만 판매합니다. 클룩에서는 히라후·하나조노 리프트권과 호텔까지 장비를 배송해 주는 렌털 서비스를 함께 판매합니다. 니세코 유나이티드와 각 스키장 공식 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 니세코 리프트권 보기 →" }}
      stats={[
        { label: "올 마운틴 성수기 1일권", value: "¥13,500" },
        { label: "올 마운틴, 평상시 1일", value: "¥12,600" },
        { label: "히라후·하나조노 성수기 1일권", value: "¥12,500" },
        { label: "4~12세 성수기 1일권", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 올 마운틴 패스는 히라후·하나조노 리프트권보다 하루 ¥1,000 비싸고, 니세코 빌리지와 안누푸리까지 이용할 수 있습니다. 히라후에 숙소를 잡고 짧게 여행한다면 더 저렴한 리프트권으로 전체 슬로프의 약 60%를 탈 수 있습니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "2026-27 니세코 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              매표소 기준 올 마운틴 패스 성인 1일권은 성수기 ¥13,500, 평상시 ¥12,600입니다. 13~15세와 65세 이상의 성수기 1일권은 ¥11,500입니다. 얼리 시즌과 봄 시즌에는 1일권이 ¥8,800(올 마운틴), ¥7,800(히라후·하나조노)으로 내려가고, 시즌 막바지(2027년 4월 5일~5월 5일)에는 ¥6,300입니다. 올 마운틴 시즌권은 성인 ¥184,400입니다.{" "}
              <a href={SEASON} target="_blank" rel="noopener" style={linkStyle}>공식 시즌권 안내</a>를 확인하세요.
            </p>
          ),
          table: {
            head: ["리프트권(매표소 가격)", "올 마운틴, 성수기", "올 마운틴, 평상시", "히라후·하나조노, 성수기", "히라후·하나조노, 평상시"],
            rows: [
              ["1일권, 성인", "¥13,500", "¥12,600", "¥12,500", "¥11,600"],
              ["1일권, 4~12세", "¥8,100", "¥7,600", "¥7,500", "¥7,000"],
              ["2일권, 성인", "¥26,500", "¥24,700", "¥24,500", "¥22,700"],
              ["2일권, 4~12세", "¥15,900", "¥14,800", "¥14,700", "¥13,600"],
              ["5일권, 성인", "¥65,500", "¥61,000", "¥60,500", "¥56,000"],
              ["5일권, 4~12세", "¥39,300", "¥36,600", "¥36,300", "¥33,600"],
              ["오후 4시간권, 성인", "판매 안 함", "판매 안 함", "¥8,900", "¥8,300"],
              ["오후 4시간권, 어린이", "판매 안 함", "판매 안 함", "¥5,300", "¥5,000"],
              ["야간권, 성인", "1일권에 포함", "1일권에 포함", "¥6,900", "¥6,400"],
              ["야간권, 어린이", "1일권에 포함", "1일권에 포함", "¥4,100", "¥3,800"],
              ["50시간권, 성인(온라인 전용)", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                {CHECKED} 확인. 온라인으로 구매하면 약 5% 저렴합니다. 그랜드 히라후 매표소에서는 히라후·하나조노 4~7일권을 판매하지 않습니다. 출처: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com 리프트권")}. 클룩은 장비 대여가 포함된 히라후·하나조노 리프트권을 자체 판매 가격으로 판매합니다. 옵션별로 이용할 수 있는 구역을 확인하세요.
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "클룩에서 니세코 리프트권과 장비 대여 보기 →" },
            { href: RENTAL_URL, label: "니세코 스키 장비 대여 예약하기 →" },
            { href: SHUTTLE_URL, label: "니세코 셔틀버스 예매하기 →" },
          ],
        },
        {
          label: "리프트권 선택",
          title: "올 마운틴 패스와 개별 스키장 리프트권 중 무엇을 살까요?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                히라후뿐 아니라 니세코 빌리지나 안누푸리에서도 스키를 타려면 올 마운틴 패스를 사세요. 성수기 기준 히라후·하나조노 리프트권보다 하루 ¥1,000 비쌉니다. 하나조노에서는 해당 리프트권으로 전체 스키 구역의 약 60%를 이용할 수 있다고 안내합니다. 구역 사이를 오가는 니세코 유나이티드 셔틀은 올 마운틴 패스 소지자가 이용할 수 있으며, 니세코 유나이티드는 각 스키장 리프트권으로는 이 셔틀을 이용할 수 없다고 안내합니다.
              </p>
            </>
          ),
          table: {
            head: ["성인 1일권", "이용 구역", "성수기", "평상시"],
            rows: [
              ["올 마운틴 패스", "히라후, 하나조노, 니세코 빌리지, 안누푸리", "¥13,500", "¥12,600"],
              ["히라후·하나조노", "그랜드 히라후, 하나조노", "¥12,500", "¥11,600"],
              ["안누푸리·니세코 빌리지", "안누푸리, 니세코 빌리지", "¥11,600", "¥11,100"],
              ["안누푸리 단독", "안누푸리", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                {CHECKED} 확인. 매표소 가격입니다. 출처: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com 리프트권")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}.{" "}
                교통편은 <Link href="/ko/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>삿포로에서 니세코 가는 법</Link>, 숙박 지역은 <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>니세코 숙박 지역 가이드(영어)</Link>, 강습과 가이드 투어는 <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>니세코 스키 투어</Link>를 보세요.
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "클룩에서 니세코 리프트권 예매하기 →" },
            { href: SHUTTLE_URL, label: "클룩에서 공항~니세코 셔틀 보기 →" },
          ],
        },
        {
          label: "온라인 예매",
          title: "니세코 리프트권을 온라인으로 살 수 있나요?",
          body: (
            <p className={styles.bodyText}>
              네. 12월 12일부터 이용하는 리프트권은 1~12일권, 50시간권, 시즌권을 온라인으로 예매할 수 있고, 당일 구매도 가능하며 매표소보다 약 5% 저렴합니다. 처음 온라인으로 구매할 때는 1인당 ¥500의 IC 카드 발급비가 추가되며, 이 비용은 환불되지 않고, 결제는 신용카드로만 할 수 있습니다. 4개 구역 어디에서나 발권기에서 QR 코드를 스캔해 카드를 받을 수 있고, 결제 15분 후부터 사용할 수 있습니다. 얼리 시즌 리프트권과 4세 미만 어린이의 리프트권은 매표소에서만 판매하며, 온라인으로 구매한 리프트권은 취소할 수 없습니다.{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>공식 온라인 리프트권 구매 페이지</a>.
            </p>
          ),
        },
        {
          label: "야간 스키",
          title: "야간 스키도 포함되나요?",
          body: (
            <p className={styles.bodyText}>
              네, 1일권에 포함됩니다. 2026년 12월 12일부터 2027년 3월 22일까지 올 마운틴 1일권은 마지막 날 야간 스키가 끝날 때까지 유효합니다. 올 마운틴 패스는 별도의 야간권을 판매하지 않습니다. 히라후·하나조노 야간권(16:00~19:00)은 성수기 ¥6,900이고, 안누푸리는 16:30~19:30 야간권을 ¥3,700에 판매합니다.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>공식 리프트권 안내</a>.
            </p>
          ),
        },
        {
          label: "운영 기간",
          title: "2026-27 시즌 각 구역 운영 기간은 언제인가요?",
          body: (
            <p className={styles.bodyText}>
              4개 구역 모두 2026년 11월 28일에 개장했습니다. 그랜드 히라후와 안누푸리는 2027년 5월 5일까지, 하나조노는 4월 11일까지, 니세코 빌리지는 4월 4일까지 운영할 예정입니다. 여러 날 리프트권은 연속된 날짜에만 사용할 수 있고, 구매자 본인만 사용할 수 있습니다. 적설 상황에 따라 운영 일정이 변경될 수 있습니다.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 니세코 리프트권 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 이용하면 좋은 서비스: 니세코 장비 대여와 교통",
        intro: "니세코 여행에서는 장비 대여와 스키장 셔틀버스도 대부분 함께 예약합니다.",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "니세코 스키·스노보드 장비 대여(Rhythm, 히라후)",
            desc: "스키나 스노보드, 부츠, 스키복을 출발 전에 예약하고 니세코 스키장 기슭에 있는 히라후에서 받습니다",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "니세코 셔틀버스(신치토세 공항, 삿포로)",
            desc: "니세코와 신치토세 공항 또는 삿포로를 잇는 직행버스로, 예약 시 1인당 스키 장비와 짐 1개를 실을 수 있습니다",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "루스쓰 1일 리프트권과 삿포로 출발 버스",
            desc: "루스쓰 1일 리프트권과 삿포로 중심부에서 출발하는 왕복 스키 버스가 포함되며, 리프트권은 버스 이용일에만 유효합니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          공항이나 시내에서 니세코로 가는 교통편은 겨울 스키 버스 시간표가 있는 <Link href="/ko/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>삿포로에서 니세코 가는 버스</Link> 가이드에서 확인하세요.{" "}
          리프트 근처 숙소는 히라후, 니세코 빌리지, 안누푸리, 굿찬을 비교한 <Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>니세코 숙박 지역 가이드(영어)</Link>에 정리했습니다.{" "}
          강습과 4개 구역은 <Link href="/ko/guides/attractions/niseko-ski-tours" style={linkStyle}>니세코 스키 투어</Link>와{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>을 보세요. 홋카이도의 다른 겨울 일정은{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" hrefLang="en" style={linkStyle}>홋카이도 겨울 투어(영어)</Link>와{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>삿포로 출발 스키 당일치기(영어)</Link>를 참고하세요. 출발 전에는{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>일본 스키 여행자 보험(영어)</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "2026-27 니세코 리프트권은 얼마인가요?",
          a: `매표소 기준 니세코 유나이티드 올 마운틴 패스 성인 1일권은 성수기(2026년 12월 24일~2027년 2월 28일) ¥13,500, 평상시 ¥12,600, 얼리 시즌과 봄 시즌 ¥8,800입니다. 온라인은 약 5% 저렴합니다. ${CHECKED} 확인.`,
        },
        {
          q: "올 마운틴 패스와 개별 스키장 리프트권 중 무엇을 사야 하나요?",
          a: "올 마운틴 패스는 성수기 하루 ¥13,500으로 그랜드 히라후, 하나조노, 니세코 빌리지, 안누푸리를 모두 이용할 수 있습니다. 히라후·하나조노 리프트권은 ¥12,500, 안누푸리 단독 1일권은 ¥7,800이지만, 개별 스키장 리프트권으로는 니세코 유나이티드 셔틀을 이용할 수 없습니다.",
        },
        {
          q: "니세코 리프트권을 온라인으로 살 수 있나요?",
          a: "네. 얼리 시즌(2026년 11월 28일~12월 11일)을 제외하면 가능합니다. 온라인 리프트권은 약 5% 저렴하고, 처음 구매할 때 ¥500의 IC 카드 요금이 들며, 4개 구역 어디에서나 발권기로 받습니다.",
        },
        {
          q: "니세코 리프트권에 야간 스키가 포함되나요?",
          a: "네. 2026년 12월 12일부터 2027년 3월 22일까지 올 마운틴 1일권은 마지막 날 야간 스키가 끝날 때까지 유효합니다. 히라후·하나조노 야간권은 성수기 ¥6,900입니다.",
        },
        {
          q: "니세코 어린이 리프트권은 얼마인가요?",
          a: "올 마운틴 패스 기준 4~12세는 성수기 하루 ¥8,100, 평상시 ¥7,600이고, 13~15세는 ¥11,500과 ¥10,700입니다. 3세 이하는 매표소에서 무료입니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/niseko-ski-tours", title: "니세코 스키 투어" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "루스쓰 리프트권 요금(영어)" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "키로로 리프트권 요금(영어)" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "일본 스키 여행 일정(영어)" },
      ]}
      banner={{
        title: "장비 배송까지 한 번에, 니세코 스키",
        desc: "호텔까지 스키 장비를 배송해 주는 렌털 서비스가 포함된 니세코 리프트권입니다.",
        label: "니세코 리프트권 보기 →",
      }}
    />
  );
}
