import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { klookEsim, sapporoFuranoAreaPass, furanoBieiBluePondDayTour, furanoBieiIlluminationTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { furanoHotelsUrl } from "../../../../lib/klook-links-hokkaido-winter-2";
import { JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Korean edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task jtk-20261213-TR01).
// Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards, links, five FAQ,
// related cards and banner as the English page, in the same order. Every price, fare, date and source is
// the English page's; nothing added and no first-hand claims.
// Title term: 삿포로-후라노 지역 패스 (the task's Naver / Google Korea term). JR Hokkaido's own Korean pass
// page (jrhokkaido.co.jp/global/korean/ticket/railpass/, read 13 Dec 2026) writes "삿포로-후라노 에리어 패스",
// so the answer names that too.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
// 15 Dec 2026 (task jtk-20261215-R01): body re-synced with the English page of 2026-12-15 (same five sections,
// tables, notes, afterTable CTAs and Stay22 map); title, description, h1 and crumb unchanged.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel("2026-12-15", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/furano.html";
const JRH_COUNTERS_PDF = "https://www.jrhokkaido.co.jp/global/pdf/e-railpass-station.pdf";
const BUS_ASAHIKAWA_URL = "https://www.chuo-bus.co.jp/highway/?t=170&ope=list&o=1";
const BUS_FURANO_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const TOUR_URL = klookFor(furanoBieiIlluminationTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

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
      subtitle="신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노 사이의 JR 홋카이도를 4일 동안 이용하는 패스입니다. 가격, 패스가 더 저렴해지는 일정, 교환 장소, 이용할 수 없는 교통수단을 정리했습니다."
      badges={[`${CHECKED} 확인`, "¥11,000·4일", "외국 여권 소지자"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            삿포로-후라노 지역 패스(JR 홋카이도 한국어 페이지 표기: 삿포로-후라노 에리어 패스)는 <strong>입국 전에 사면 성인 ¥11,000</strong>(일본 국외 여행사의 교환권 또는 JR-EAST Train Reservation), <strong>JR 홋카이도 역에서 사면 ¥12,000</strong>이며, 6~11세 어린이는 ¥5,500과 ¥6,000입니다. <strong>연속 4일</strong> 동안 이용할 수 있고 연중 판매됩니다. 모두 JR 홋카이도가 직접 공개한 가격({CHECKED} 확인)이므로, 다른 사이트에 나오는 ¥10,000 등 더 낮은 금액은 현재 가격이 아닙니다.
          </p>
          <p className={styles.bodyText}>
            아사히카와를 경유하는 삿포로–후라노 왕복은 정규 요금으로 ¥13,520이므로 후라노·비에이 당일치기 왕복 한 번만으로도 패스가 더 저렴하고, 공항 열차 왕복(편도 ¥1,230)까지 더하면 <strong>¥4,980</strong>을 절약합니다. 교환과 구매는 신치토세 공항역, 삿포로역, 아사히카와역에서만 가능하며 여권이 필요합니다. JR 열차 전용이므로 JR 홋카이도 버스, 삿포로 지하철, 노면전차는 이용할 수 없습니다.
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
          <strong>요약:</strong> 4일 일정에 후라노나 비에이 왕복이 포함되면 그 왕복 요금이 패스 가격보다 비싸므로 패스를 사는 것이 좋습니다. 하코다테나 홋카이도 동부까지 간다면 홋카이도 레일패스를, 노보리베쓰와 오타루가 목적지라면 삿포로-노보리베쓰 에리어 패스를 보세요.
        </>
      }
      sections={[
        {
          label: "가격",
          title: "2026년 삿포로-후라노 지역 패스 가격은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>성인은 입국 전 구매 ¥11,000, 역 구매 ¥12,000입니다.</strong> 낮은 가격은 일본 국외 여행사(클룩 등)에서 교환권을 사거나 JR-EAST Train Reservation에서 예매할 때 적용됩니다. 겨울이라고 가격이 바뀌지 않으며, JR 홋카이도는 이 패스를 연중 판매합니다.
            </p>
          ),
          table: {
            head: ["구매처", "성인", "어린이(6~11세)", "이용 기간"],
            rows: [
              ["결론: 입국 전에 사면 ¥11,000", "¥11,000", "¥5,500", "연속 4일"],
              ["입국 전(일본 국외 여행사 또는 JR-EAST Train Reservation)", "¥11,000", "¥5,500", "연속 4일"],
              ["신치토세 공항역, 삿포로역, 아사히카와역", "¥12,000", "¥6,000", "연속 4일"],
            ],
            note: (
              <>
                최종 확인: 2026-12-15. {ext(JRH_PASS_URL, "JR 홋카이도 레일 패스")}. JR 홋카이도는 해외에서 산 교환권 가격이 환율에 따라 달라질 수 있다고 안내합니다. 클룩은 자체 판매가로 패스를 판매하므로 이용 날짜를 선택해 가격을 확인하세요.
              </>
            ),
          },
        },
        {
          label: "살 만할까",
          title: "후라노·비에이 당일치기라면 삿포로-후라노 지역 패스를 살 만한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>네. JR로 후라노·비에이를 당일치기로 한 번 왕복하는 운임만으로도 이미 패스 가격보다 비쌉니다.</strong> 겨울에는 삿포로에서 아사히카와까지 간 뒤 후라노선으로 갈아타 비에이, 후라노 순으로 가며, JR 홋카이도가 안내하는 이 왕복 운임은 ¥13,520입니다. 아사히카와(아사히야마 동물원)만 당일치기로 다녀오면 왕복 ¥10,880으로 패스보다 ¥120 싸므로, 공항 열차를 한 번 더 타야 패스가 이득입니다. 다른 경로와 버스는{" "}
              <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>삿포로에서 후라노 가는 법: 열차와 버스(영어)</Link>에서 비교합니다.
            </p>
          ),
          table: {
            head: ["4일 동안의 이동(성인)", "정규 요금", "패스 이용 시(사전 구매 ¥11,000)"],
            rows: [
              ["결론: 후라노·비에이 왕복 한 번으로 패스가 더 저렴", "¥13,520", "¥2,520 절약"],
              ["후라노·비에이 왕복 + 신치토세 공항 ⇔ 삿포로 왕복", "¥15,980", "¥4,980 절약"],
              ["삿포로 ⇔ 아사히카와 왕복만(라일락 / 카무이)", "¥10,880", "¥120 더 비쌈"],
              ["삿포로 ⇔ 아사히카와 왕복 + 공항 왕복", "¥13,340", "¥2,340 절약"],
              ["JR 홋카이도가 제시한 여름 4일 일정: 공항, 후라노·비에이, 아사히카와, 오타루", "¥29,270", "¥18,270 절약"],
              ["적용 요금(편도): 공항 ⇔ 삿포로 ¥1,230, 삿포로 ⇔ 오타루 ¥800, 아사히카와 ⇔ 비에이 ¥680, 아사히카와 ⇔ 후라노 ¥1,380", "—", "모두 포함"],
            ],
            note: (
              <>
                최종 확인: 2026-12-15. {ext(JRH_FURANO_URL, "JR 홋카이도 후라노·비에이(아사히카와 경유 왕복 ¥13,520)")},{" "}
                {ext(JRH_FARE_URL, "JR 홋카이도 주요 구간 요금표")},{" "}
                {ext(JRH_MODEL_URL, "JR 홋카이도 추천 4일 일정(¥29,270)")}. 공항 요금은 자유석 기준이며, 여름 일정은 후라노 라벤더 익스프레스와 지정석을 이용합니다.
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                  클룩에서 삿포로-후라노 지역 패스 예매하기 →
                </KlookLink>
                <KlookLink href={TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  또는 삿포로 출발 후라노·비에이 당일 투어 →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                JR 노선 근처에 묵으면 아침 일찍 출발하지 않아도 됩니다. 스키장과 닝구르 테라스가 목적이라면 후라노, 동물원 방문과 후라노선을 이용한 비에이 여행이 목적이라면 아사히카와가 편합니다.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
                <KlookLink href={HOTELS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  클룩에서 후라노 호텔 보기 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  열차 시간 확인과 좌석 예약용 일본 eSIM →
                </KlookLink>
              </div>
              <Stay22Map address="Asahikawa Station, Asahikawa, Japan" label="아사히카와역" locale={LOCALE} />
            </>
          ),
        },
        {
          label: "교환",
          title: "삿포로-후라노 지역 패스는 어디에서 교환하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>신치토세 공항역, 삿포로역, 아사히카와역에서만 가능합니다.</strong> 일행 모두의 여권(사본이나 재류 카드는 불가)과 교환권 또는 JR-EAST Train Reservation 예약 번호를 준비하세요. 공항과 삿포로역의 여권 인식 자동발매기는 창구 운영 시간 외에도 이용할 수 있지만, 종이 교환권은 사용할 수 없습니다.
            </p>
          ),
          table: {
            head: ["장소", "운영 시간", "이용 가능한 서비스"],
            rows: [
              ["결론: 신치토세 공항역, 삿포로역, 아사히카와역만 가능", "—", "다른 역에서는 이 패스를 교환하거나 판매하지 않음"],
              ["신치토세 공항역 JR 안내 데스크", "8:30–19:00", "교환권 교환, JR-EAST Train Reservation 수령, 구매"],
              ["신치토세 공항역 여권 인식 자동발매기(1대, JR 안내 데스크 옆)", "7:00–22:00", "구매, JR-EAST Train Reservation 수령, 2026년 10월 20일 이후 발행된 일본여행(Nippon Travel Agency) 전자 티켓 주문"],
              ["삿포로역 JR 안내 데스크", "8:30–19:00", "교환권 교환, JR-EAST Train Reservation 수령, 구매"],
              ["삿포로역 여권 인식 자동발매기(서쪽 콘코스 2대, 동쪽 콘코스 1대)", "5:30–23:50(JR-EAST 수령은 23:30까지)", "공항 자동발매기와 같음"],
              ["아사히카와역 창구", "9:30–17:30", "교환권 교환, 구매"],
            ],
            note: (
              <>
                최종 확인: 2026-12-15. {ext(JRH_COUNTERS_PDF, "JR 홋카이도 레일 패스 교환·구매 창구(PDF)")},{" "}
                {ext(JRH_PASS_URL, "JR 홋카이도 구매 방법")}. 교환권은 발행일로부터 3개월(전자 티켓 주문은 90일) 동안 유효하며, 교환권에 적힌 이름은 여권의 이름과 정확히 같아야 합니다. 자동발매기에서는 종이 교환권과 JTRweb 전자 티켓을 사용할 수 없습니다.
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "클룩에서 교환권 예매하기 →" }],
        },
        {
          label: "이용 범위",
          title: "버스, 지하철, 라벤더 익스프레스도 탈 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>후라노 라벤더 익스프레스는 운행 기간에 탈 수 있고, 버스·지하철·노면전차는 탈 수 없습니다.</strong> 이 패스는 JR 열차 전용입니다. 직통 라벤더 익스프레스는 JR 홋카이도 요금표에 여름에만 운행한다고 나와 있으므로, 12월부터 3월까지는 라일락이나 카무이로 아사히카와까지 간 뒤 후라노선 보통열차를 탑니다.
            </p>
          ),
          table: {
            head: ["교통수단", "패스로 탈 수 있나요?"],
            rows: [
              ["결론: 패스 이용 범위 안의 JR 열차만", "특급, 쾌속, 보통열차의 일반실 지정석과 자유석"],
              ["후라노 라벤더 익스프레스, 삿포로 ⇔ 후라노 직통", "운행 기간에 가능(여름만 운행)"],
              ["특급 라일락 / 카무이, 삿포로 ⇔ 아사히카와(겨울 경로)", "가능. 전석 지정석이므로 탑승 전에 지정석 승차권을 발급받을 것"],
              ["후라노선 보통열차, 아사히카와 ⇔ 비에이 ⇔ 후라노", "가능"],
              ["쾌속 에어포트, 신치토세 공항 ⇔ 삿포로 ⇔ 오타루", "가능"],
              ["JR 홋카이도 버스", "불가(일부 JR 홋카이도 버스는 홋카이도 레일패스로만 이용 가능)"],
              ["삿포로 지하철과 노면전차", "불가"],
              ["노선버스(예: 아사히카와역 ⇔ 아사히야마 동물원)", "불가. 요금을 따로 지불"],
              ["그린차", "불가. 특급 요금과 그린카 요금을 지불"],
              ["도마무역, 로이즈타운역(ROYCE' Town)", "패스 이용 범위 밖. 추가 요금을 지불"],
            ],
            note: (
              <>
                최종 확인: 2026-12-15. {ext(JRH_PASS_URL, "JR 홋카이도 레일 패스")},{" "}
                {ext(JRH_FARE_URL, "JR 홋카이도 요금표(라벤더 익스프레스 “Summer only”)")},{" "}
                {ext(JRH_MODEL_URL, "JR 홋카이도 추천 일정(노선버스 불포함)")}.
              </>
            ),
          },
        },
        {
          label: "다른 선택지",
          title: "고속버스가 삿포로-후라노 지역 패스보다 저렴한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>후라노만 당일치기로 다녀온다면 버스가 더 저렴하고, 후라노와 아사히카와를 모두 간다면 패스가 더 저렴합니다.</strong> 주오버스로 후라노를 왕복하면 ¥5,100이지만, 아사히카와행 버스(왕복 ¥4,700)와 공항 열차 왕복(¥2,460)을 더하면 합계 ¥12,260으로, 비에이와 오타루까지 포함되는 ¥11,000 패스보다 비쌉니다. 두 버스 모두 패스로는 탈 수 없습니다.
            </p>
          ),
          table: {
            head: ["선택지(성인)", "가격", "삿포로에서 소요 시간", "참고"],
            rows: [
              ["결론: JR로 이틀 이상이면 패스, 후라노 하루만이면 버스", "패스 ¥11,000 vs 버스 왕복 ¥5,100", "—", "패스는 공항 열차도 포함"],
              ["삿포로-후라노 지역 패스, 4일", "사전 구매 ¥11,000 / 역 구매 ¥12,000", "JR 아사히카와 경유, 후라노까지 약 2시간 45분", "JR 열차 전용"],
              ["주오버스 고속 후라노호, 삿포로 ⇔ 후라노", "편도 ¥2,700 / 왕복 ¥5,100", "3시간(겨울 시간표, 하루 6편)", "하차 시 현금 또는 IC 카드 결제, 패스 불가"],
              ["주오버스 고속 아사히카와호, 삿포로 ⇔ 아사히카와", "편도 ¥2,500 / 왕복 ¥4,700", "겨울 약 2시간 25분(여름 2시간 5분)", "패스 불가"],
              ["JR 보통 승차권(아사히카와 경유), 삿포로 ⇔ 후라노", "편도 ¥6,760 / 왕복 ¥13,520", "약 2시간 45분", "—"],
              ["홋카이도 레일패스, 5일", "사전 구매 ¥22,000", "—", "JR 홋카이도 전 노선과 일부 JR 홋카이도 버스"],
            ],
            note: (
              <>
                최종 확인: 2026-12-15. {ext(BUS_FURANO_URL, "주오버스 고속 후라노호")},{" "}
                {ext(BUS_ASAHIKAWA_URL, "주오버스 고속 아사히카와호")}, {ext(JRH_FURANO_URL, "JR 홋카이도 후라노·비에이")},{" "}
                {ext(JRH_PASS_URL, "JR 홋카이도 레일 패스")}. JR 홋카이도의 영어 요금·패스 페이지에는 이 구간의 S티켓(S-Kippu) 할인 승차권이 나와 있지 않습니다.
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "클룩에서 삿포로-후라노 지역 패스 보기 →" }],
        },
      ]}
      sameDay={{
        heading: "패스로 갈 수 있는 지역의 투어",
        intro: "삿포로에서 출발해 패스 이용 범위에 있는 후라노, 비에이, 아사히카와, 오타루로 가는 가이드 동행 투어입니다.",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "삿포로 출발 후라노·비에이 아오이이케(청의 호수)·시키사이노오카 당일 투어",
            desc: "시로가네 아오이이케(청의 호수)와 꽃밭 언덕인 시키사이노오카를 둘러보는 내륙 지역 당일 투어. 트랙터 탑승과 라벤더 베개 만들기 체험이 포함됩니다",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "삿포로 출발 아사히야마 동물원 겨울 당일 투어",
            desc: "겨울철에 삿포로에서 아사히카와의 동물원과 비에이 언덕을 다녀오는 투어로, 시키사이노오카의 스노모빌 체험을 예약 시 선택할 수 있습니다",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "오타루 운하 크루즈와 도장 만들기 체험",
            desc: "40분 운하 크루즈와 도장(한코) 만들기 체험을 묶은 상품으로, 오타루 오후 일정 중 실내에서 즐길 수 있는 체험입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>후라노·비에이 투어 가이드(영어)</Link>는 이 패스로 열차를 타고 가는 방법과 버스 투어를 비교하고,{" "}
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>삿포로에서 후라노 가는 법(영어)</Link>은 열차와 패스로 탈 수 없는 ¥2,700 고속버스를 비교합니다.{" "}
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>삿포로 3일 여행 일정(영어)</Link>과{" "}
          <Link href="/ko/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>홋카이도 7일 여행 일정</Link>에서 패스 4일을 일정 중 언제 쓰면 좋은지 확인하세요.{" "}
          <Link href="/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={linkStyle}>아사히야마 동물원</Link>과{" "}
          <Link href="/ko/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>오타루 당일치기</Link>에도 패스를 쓸 수 있고,{" "}
          <Link href="/ko/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>신치토세 공항에서 삿포로 가는 법</Link>의 공항 열차(37분, ¥1,230)도 패스로 탈 수 있습니다. 아사히카와보다 멀리 간다면{" "}
          <Link href="/ko/guides/transport/hokkaido-rail-pass" style={linkStyle}>홋카이도 레일패스 가이드</Link>를 보세요. 후라노에서는{" "}
          <Link href="/ko/guides/attractions/furano-lift-ticket" style={linkStyle}>후라노 스키장</Link>이 2026년 12월 5일부터 2027년 3월 22일까지 성인 1일권을 ¥9,000에 판매합니다.
        </p>
      }
      faq={[
        {
          q: "2026년 삿포로-후라노 지역 패스 가격은 얼마인가요?",
          a: `입국 전에 사면 성인 ¥11,000, 6~11세 어린이 ¥5,500이고, 신치토세 공항역, 삿포로역, 아사히카와역에서 사면 ¥12,000과 ¥6,000입니다. 연속 4일 동안 이용할 수 있고 연중 판매됩니다. JR 홋카이도, ${CHECKED} 확인.`,
        },
        {
          q: "후라노·비에이 당일치기라면 삿포로-후라노 지역 패스를 살 만한가요?",
          a: "네. JR 홋카이도는 아사히카와 경유(비에이 경유) 삿포로–후라노 왕복을 정규 요금 ¥13,520으로 안내하며, 이는 ¥11,000 패스보다 비쌉니다. 공항 열차 왕복까지 더하면 ¥4,980을 절약합니다. 고속버스(왕복 ¥5,100)로 후라노만 하루 다녀온다면 버스가 더 저렴합니다.",
        },
        {
          q: "삿포로-후라노 지역 패스는 어디에서 교환하나요?",
          a: "신치토세 공항역이나 삿포로역(JR 안내 데스크 8:30–19:00, 여권 인식 자동발매기 7:00–22:00 및 5:30–23:50), 아사히카와역(9:30–17:30)에서만 가능합니다. 일행 모두의 여권이 필요합니다.",
        },
        {
          q: "삿포로-후라노 지역 패스로 버스, 지하철, 라벤더 익스프레스를 탈 수 있나요?",
          a: "후라노 라벤더 익스프레스는 운행 기간(여름만)에 탈 수 있고 패스 이용 범위 안의 JR 열차도 탈 수 있지만, JR 홋카이도 버스, 노선버스, 삿포로 지하철, 노면전차는 탈 수 없습니다. 겨울에는 라일락이나 카무이로 아사히카와까지 간 뒤 후라노선 보통열차를 타세요.",
        },
        {
          q: "삿포로-후라노 지역 패스로 좌석을 지정할 수 있나요?",
          a: "네. 일반실 지정석도 이용할 수 있습니다. JR 홋카이도 특급은 모두 전석 지정석이므로 탑승 전에 지정석 승차권을 발급받으세요. 그린차는 추가 요금이 필요합니다.",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR 삿포로-노보리베쓰 에리어 패스 2026: 4일 ¥10,000(영어)" },
        { href: "/ko/guides/transport/hokkaido-rail-pass", title: "JR 홋카이도 레일패스 2026: 가격과 이용 가능한 열차" },
        { href: "/guides/attractions/furano-biei-tour", title: "후라노·비에이 투어(영어)" },
        { href: "/guides/transport/sapporo-to-furano", title: "삿포로에서 후라노 가는 법: 버스, JR, 겨울 투어 2026-27(영어)" },
      ]}
      banner={{
        title: "열차로 가는 후라노와 비에이",
        desc: "미리 예매하면 더 저렴합니다. 공항이나 삿포로역에서 여권을 제시하고 패스를 받으세요.",
        label: "삿포로-후라노 지역 패스 보기 →",
      }}
    />
  );
}
