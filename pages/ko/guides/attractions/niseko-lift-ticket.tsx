import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-R04; first edition jtk-20261203-TR02): same answer, stats, seven sections, five tables,
// booking cards under the price table, links, five FAQ, related cards and banner, in the same order.
// Every figure is the English page's, read from niseko.ne.jp, hanazononiseko.com, grand-hirafu.jp and
// annupuri.info on 11 Dec 2026; nothing is added. Title term: 니세코 리프트권 — the wording of the
// Korean ski-trip blogs in the results (tripstore.kr "니세코 유나이티드 리프트권"). Area names follow
// /ko/guides/attractions/niseko-ski-tours (그랜드 히라후, 하나조노, 니세코 빌리지, 안누푸리, 루스쓰).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const FAST = "https://en.grand-hirafu.jp/news/hirafu_fast_pass/";
const BLACK = "https://hanazononiseko.com/en/winter/resort/lift-tickets-black-pass";
const COLLECTIVE = "https://www.niseko.ne.jp/en/mountain-collective/";
const GUIDE = "https://www.niseko.ne.jp/en/news/your-ultimate-guide-to-getting-lift-passes-at-niseko-united/";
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
      crumb="니세코 리프트권 2026-27"
      title="니세코 리프트권 2026-27: 올 마운틴·개별권·야간권 가격"
      description="니세코 리프트권: 올 마운틴 성수기 1일 ¥13,500, 6일 ¥78,500, 히라후·하나조노 ¥12,500, 야간권 ¥6,900."
      h1={<>니세코 리프트권 2026-27: <br />올 마운틴·개별권·야간권 가격</>}
      subtitle="2026-27 시즌 니세코 리프트권을 가격순으로 정리했습니다. 4개 구역 공통 올 마운틴 패스, 히라후·하나조노와 안누푸리 리프트권, 야간권, 시즌권, 새로 나온 패스트 패스 2종까지 비교합니다."
      badges={[`${CHECKED} 확인`, "성수기 1일 ¥13,500", "서로 연결된 4개 스키장"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            니세코 유나이티드 올 마운틴 패스 1일권은 매표소 기준 <strong>성수기(2026년 12월 24일~2027년 2월 28일) 성인 ¥13,500</strong>, <strong>평상시 ¥12,600</strong>이고, 올 마운틴 6일권은 성수기 ¥78,500입니다. 개별권인 그랜드 히라후·하나조노 리프트권은 성수기 1일 ¥12,500이며, 야간권(16:00~19:00)은 ¥6,900입니다. 올 마운틴 패스를 온라인으로 사면 성수기 1일권이 ¥12,800입니다.
          </p>
          <p className={styles.bodyText}>
            올 마운틴 패스 성수기 1일권은 4~12세 어린이의 경우 ¥8,100이며, 4세 미만은 무료입니다. 얼리 시즌(2026년 11월 28일~12월 11일) 리프트권은 스키장 현장에서만 판매합니다. 클룩에서는 히라후·하나조노 리프트권과 호텔까지 장비를 배송해 주는 렌털 서비스를 함께 판매합니다. 니세코 유나이티드와 각 스키장 공식 페이지를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 니세코 리프트권 보기 →" }}
      stats={[
        { label: "올 마운틴 성수기 1일권", value: "¥13,500" },
        { label: "올 마운틴 성수기 6일권", value: "¥78,500" },
        { label: "히라후·하나조노 성수기 1일권", value: "¥12,500" },
        { label: "히라후·하나조노 야간권", value: "¥6,900" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 올 마운틴 패스는 히라후·하나조노 리프트권보다 하루 ¥1,000 비싸고, 니세코 빌리지와 안누푸리까지 이용할 수 있습니다. 온라인으로 사면 약 5% 저렴합니다. 히라후에 숙소를 잡고 짧게 여행한다면 더 저렴한 리프트권으로 전체 슬로프의 약 60%를 탈 수 있습니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "2026-27 니세코 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              매표소 기준 올 마운틴 패스 성인 1일권은 성수기 ¥13,500, 6일권은 ¥78,500이고, 온라인에서는 각각 ¥12,800, ¥74,500입니다. 그랜드 히라후와 하나조노는 리프트권 하나를 공유하며, 니세코 빌리지는 빌리지 단독 1일권이 없고 안누푸리와 묶은 리프트권이나 올 마운틴 패스로 탑니다. 아래는 성수기(2026년 12월 24일~2027년 2월 28일) 가격입니다.
            </p>
          ),
          table: {
            head: ["리프트권(성수기, 매표소)", "성인 1일", "4~12세 1일", "성인 6일", "4~12세 6일"],
            rows: [
              ["가장 유리: 올 마운틴 온라인 구매", "¥12,800", "¥7,600", "¥74,500", "¥44,700"],
              ["올 마운틴 패스(4개 구역)", "¥13,500", "¥8,100", "¥78,500", "¥47,100"],
              ["그랜드 히라후·하나조노(공통권)", "¥12,500", "¥7,500", "¥72,500", "¥43,500"],
              ["니세코 빌리지(안누푸리·빌리지 공통권)", "¥11,600", "¥7,000", "온라인 전용", "온라인 전용"],
              ["안누푸리 단독", "¥7,800", "¥4,900", "¥41,300", "¥25,900"],
              ["야간권, 히라후·하나조노(16:00~19:00)", "¥6,900", "¥4,100", "—", "—"],
              ["야간권, 안누푸리(16:30~19:30)", "¥3,700", "—", "—", "—"],
              ["올 마운틴 시즌권", "¥184,400(시즌)", "¥110,600(시즌)", "—", "—"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11. 3세 이하는 무료입니다. 안누푸리·빌리지 공통권은 매표소에서 1~2일권, 온라인에서 1~7일권을 판매합니다. 그랜드 히라후 매표소에서는 히라후·하나조노 4~7일권을 판매하지 않고, 하나조노 매표소에서는 판매합니다. 출처: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com 리프트권")}, {ext(ANNUPURI, "annupuri.info/en/lift-tickets/")},{" "}
                {ext(SEASON, "시즌권")}.
              </>
            ),
          },
          afterTable: <WinterSkiSameDayCards page="nisekoLiftTable" />,
        },
        {
          label: "시즌별 요금",
          title: "평상시·얼리·봄 시즌 니세코 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              평상시(2026년 12월 12~23일, 2027년 3월 1~22일) 올 마운틴 1일권은 ¥12,600이고, 얼리 시즌과 봄 시즌에는 ¥8,800, 시즌 막바지(2027년 4월 5일~5월 5일)에는 ¥6,300으로 내려갑니다. 13~15세와 65세 이상은 성수기 ¥11,500입니다.
            </p>
          ),
          table: {
            head: ["리프트권(매표소)", "성수기", "평상시", "얼리·봄", "막바지"],
            rows: [
              ["올 마운틴 1일권, 성인", "¥13,500", "¥12,600", "¥8,800", "¥6,300"],
              ["올 마운틴 1일권, 4~12세", "¥8,100", "¥7,600", "¥5,300", "¥3,800"],
              ["올 마운틴 6일권, 성인", "¥78,500", "¥73,100", "¥51,200", "—"],
              ["올 마운틴 6일권, 4~12세", "¥47,100", "¥43,900", "¥30,700", "—"],
              ["히라후·하나조노 1일권, 성인", "¥12,500", "¥11,600", "¥7,800", "¥5,300"],
              ["히라후·하나조노 1일권, 4~12세", "¥7,500", "¥7,000", "¥4,700", "¥3,600"],
              ["히라후·하나조노 6일권, 성인", "¥72,500", "¥67,100", "¥44,300", "¥31,800"],
              ["히라후·하나조노 오후 4시간권, 성인", "¥8,900", "¥8,300", "¥5,800", "¥5,000"],
              ["히라후·하나조노 야간권, 성인", "¥6,900", "¥6,400", "—", "—"],
              ["올 마운틴 50시간권(온라인 전용)", "¥121,200", "¥121,200", "¥121,200", "¥121,200"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11. 올 마운틴 패스에는 오후권과 야간 전용권이 없습니다. 출처:{" "}
                {ext(OFFICIAL, "niseko.ne.jp/en/lift/")}, {ext(HANAZONO, "hanazononiseko.com 리프트권")}.
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "클룩에서 니세코 리프트권과 장비 대여 보기 →" },
            { href: RENTAL_URL, label: "니세코 스키 장비 대여 예약하기 →" },
          ],
        },
        {
          label: "리프트권 선택",
          title: "니세코 올 마운틴 패스, 살 만한 가치가 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              하루라도 니세코 빌리지나 안누푸리에서 탈 계획이라면 그렇습니다. 올 마운틴 패스는 성수기 기준 히라후·하나조노 리프트권보다 하루 ¥1,000(6일이면 ¥6,000) 비싸지만, 나머지 두 구역과 그 사이를 오가는 무료 니세코 유나이티드 셔틀이 포함됩니다. 하나조노는 공통권으로 전체 스키 구역의 약 60%를 탈 수 있다고 안내하므로, 히라후·하나조노만 타는 짧은 일정이라면 공통권이 더 저렴합니다.
            </p>
          ),
          table: {
            head: ["성인 1일권", "이용 구역", "성수기", "평상시"],
            rows: [
              ["올 마운틴 패스", "히라후, 하나조노, 니세코 빌리지, 안누푸리 + 셔틀", "¥13,500", "¥12,600"],
              ["히라후·하나조노", "그랜드 히라후, 하나조노", "¥12,500", "¥11,600"],
              ["안누푸리·니세코 빌리지", "안누푸리, 니세코 빌리지", "¥11,600", "¥11,100"],
              ["안누푸리 단독", "안누푸리", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11. 매표소 가격입니다. 니세코 유나이티드는 개별 스키장 리프트권으로는 니세코 유나이티드 셔틀을 이용할 수 없다고 안내합니다. 출처: {ext(OFFICIAL, "niseko.ne.jp/en/lift/")},{" "}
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
          label: "구매처",
          title: "니세코 리프트권은 어디서 사야 가장 저렴한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              니세코 유나이티드 공식 온라인 숍입니다. 매표소보다 약 5% 저렴하고(성수기 1일 ¥13,500 → ¥12,800), 당일 구매도 가능하며 결제 15분 후부터 사용할 수 있습니다. 첫 구매 때 환불되지 않는 ¥500 키카드 비용이 추가되고, 결제는 신용카드만 가능하며 온라인 리프트권은 취소할 수 없습니다. 마운틴 컬렉티브 패스 소지자는 니세코에서 올 마운틴 2일을 무료로 이용할 수 있습니다.{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>공식 온라인 리프트권 구매 페이지</a>.
            </p>
          ),
          table: {
            head: ["구매처", "올 마운틴 성인 성수기 1일", "조건"],
            rows: [
              ["가장 저렴: 니세코 유나이티드 온라인 숍", "¥12,800", "12월 12일부터, 첫 구매 시 키카드 ¥500, 카드 결제만, 환불 불가"],
              ["스키장 매표소", "¥13,500", "얼리 시즌권과 4세 미만 무료권은 매표소에서만"],
              ["올 마운틴 8~12일권", "온라인 전용", "성수기 8일 ¥99,200, 매표소 판매 없음"],
              ["마운틴 컬렉티브 패스", "2일 무료", "추가 일수는 50% 할인, 4개 베이스 어디서나 수령"],
              ["이콘 패스", "등급별 일수", "가족·지인은 올 마운틴 1일권 25% 할인"],
              ["클룩(히라후·하나조노＋렌털)", "클룩에서 확인", "니세코 숙소로 장비 배송, 이용 구역 확인 필요"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11. 출처: {ext(ONLINE, "niseko.ne.jp/en/online-liftpass/")},{" "}
                {ext(HANAZONO, "hanazononiseko.com 리프트권")}, {ext(COLLECTIVE, "니세코 마운틴 컬렉티브")},{" "}
                {ext(GUIDE, "니세코 유나이티드 리프트권 안내")}. 온라인 카드를 잃어버리면 매표소에서 ¥3,500에 재발급합니다.
              </>
            ),
          },
          ctas: [{ href: TICKET_URL, label: "클룩에서 니세코 리프트권＋장비 보기 →" }],
        },
        {
          label: "패스트 패스",
          title: "니세코에도 패스트 패스가 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              네, 2026-27 시즌에는 두 가지가 있고 둘 다 올 마운틴 1일권이 포함됩니다. HIRAFU FAST PASS는 최대 4명 한 그룹에 ¥300,000(하루 10그룹, 2026년 12월 18일~2027년 3월 22일)으로 그랜드 히라후의 모든 리프트와 곤돌라에서 우선 탑승 레인을 씁니다. 하나조노 블랙 패스는 성수기 성인 1인 ¥150,000(하루 선착순 20장)이며 하나조노 우선 게이트와 7시 30분부터 1번 리프트 탑승이 가능합니다. 둘 다 취소할 수 없습니다.
            </p>
          ),
          table: {
            head: ["패스트 패스", "가격", "수량·판매", "포함 내용"],
            rows: [
              ["HIRAFU FAST PASS(그랜드 히라후)", "최대 4명 ¥300,000, 추가 1인당 ¥75,000(최대 6명)", "하루 10그룹, 그랜드 히라후 사이트에서 예약", "우선 레인, 올 마운틴 1일권, 고급 렌털, 킹 곤돌라 앞 주차"],
              ["하나조노 블랙 패스, 성인", "성수기 ¥150,000 / 평상시 ¥130,000 / 얼리·봄 ¥100,000", "하루 선착순 20장, 하나조노 308 매표소 7시부터, 온라인 판매 없음", "하나조노 전 리프트 우선 게이트, 1번 리프트 7:30부터, 올 마운틴 1일권"],
              ["하나조노 블랙 패스, 4~12세", "성수기 ¥90,000 / 평상시 ¥70,000 / 얼리·봄 ¥50,000", "위와 같음", "위와 같음"],
            ],
            note: (
              <>
                마지막 확인: 2026-12-11. 출처: {ext(FAST, "en.grand-hirafu.jp HIRAFU FAST PASS")},{" "}
                {ext(BLACK, "hanazononiseko.com 블랙 패스")}. 그랜드 히라후의 스키 스쿨 강습도 전용 레인을 이용합니다.
              </>
            ),
          },
        },
        {
          label: "야간 스키",
          title: "니세코에서 야간 스키를 탈 수 있나요?",
          body: (
            <p className={styles.bodyText}>
              네, 2026년 12월 12일부터 2027년 3월 22일까지입니다. 올 마운틴 1일권은 마지막 날 야간 스키가 끝날 때까지 유효하므로 야간 스키가 포함됩니다. 야간 전용권은 개별 스키장용으로, 히라후·하나조노(16:00~19:00)는 성수기 ¥6,900, 평상시 ¥6,400(온라인 ¥6,200, ¥5,700), 안누푸리(16:30~19:30)는 ¥3,700이며, 니세코 빌리지도 16:00~19:00에 야간 스키를 운영합니다.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>공식 리프트권 안내</a>,{" "}
              <a href={GUIDE} target="_blank" rel="noopener" style={linkStyle}>니세코 유나이티드 리프트권 안내</a>.
            </p>
          ),
        },
        {
          label: "운영 기간",
          title: "2026-27 시즌 니세코 각 구역 운영 기간은 언제인가요?",
          body: (
            <p className={styles.bodyText}>
              4개 구역 모두 2026년 11월 28일에 개장했습니다. 그랜드 히라후와 안누푸리는 2027년 5월 5일까지, 하나조노는 4월 11일까지, 니세코 빌리지는 4월 4일까지 운영할 예정입니다. 여러 날 리프트권은 연속된 날짜에만 사용할 수 있고, 구매자 본인만 사용할 수 있습니다. 적설 상황에 따라 운영 일정이 변경될 수 있습니다.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: SHUTTLE_URL, label: "니세코 셔틀버스 예매하기 →" }],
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
          <Link href="/ko/guides/attractions/hokkaido-winter-tours" style={linkStyle}>홋카이도 겨울 투어</Link>와{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>삿포로 출발 스키 당일치기(영어)</Link>를 참고하세요. 출발 전에는{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>일본 스키 여행자 보험(영어)</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "2026-27 니세코 리프트권은 얼마인가요?",
          a: `매표소 기준 니세코 유나이티드 올 마운틴 패스 성인 1일권은 성수기(2026년 12월 24일~2027년 2월 28일) ¥13,500, 평상시 ¥12,600, 얼리 시즌과 봄 시즌 ¥8,800이고, 성수기 6일권은 ¥78,500입니다. 온라인은 약 5% 저렴합니다. ${CHECKED} 확인.`,
        },
        {
          q: "니세코 올 마운틴 패스, 살 만한 가치가 있나요?",
          a: "니세코 빌리지나 안누푸리에서도 탈 계획이라면 그렇습니다. 성수기 기준 히라후·하나조노 리프트권보다 하루 ¥1,000 비싸고(¥13,500 대 ¥12,500), 4개 구역을 잇는 니세코 유나이티드 셔틀도 탈 수 있습니다. 히라후·하나조노 공통권으로는 전체 슬로프의 약 60%를 탈 수 있습니다.",
        },
        {
          q: "니세코 리프트권은 어디서 사야 가장 저렴한가요?",
          a: "니세코 유나이티드 공식 온라인 숍으로, 매표소보다 약 5% 저렴합니다(올 마운틴 성수기 1일 ¥12,800). 첫 구매 때 ¥500 키카드 비용이 추가됩니다. 얼리 시즌권은 매표소에서만 팔고, 마운틴 컬렉티브 패스 소지자는 올 마운틴 2일이 무료입니다.",
        },
        {
          q: "니세코에도 패스트 패스가 있나요?",
          a: "네. HIRAFU FAST PASS는 최대 4명 ¥300,000으로 2026년 12월 18일~2027년 3월 22일 하루 10그룹 한정이고, 하나조노 블랙 패스는 성수기 성인 ¥150,000으로 하루 선착순 20장입니다. 둘 다 올 마운틴 1일권이 포함됩니다.",
        },
        {
          q: "니세코에서 야간 스키를 탈 수 있나요?",
          a: "네, 2026년 12월 12일부터 2027년 3월 22일까지입니다. 올 마운틴 1일권은 야간 스키가 끝날 때까지 유효하고, 히라후·하나조노 야간권(16:00~19:00)은 성수기 ¥6,900, 안누푸리 야간권(16:30~19:30)은 ¥3,700입니다.",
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
