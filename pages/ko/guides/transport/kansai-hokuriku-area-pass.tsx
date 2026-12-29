import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrKansaiHokurikuAreaPass, jrTakayamaHokurikuAreaPass } from "../../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoKanazawaDayTour,
  amanohashidateIneFullDayTour,
  jrHarukaUrl,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Korean edition of /guides/transport/kansai-hokuriku-area-pass, as of 2026-12-12 (task jtk-20261212-TR03).
// Same answer, stats, verdict, seven sections with seven tables, CTAs, Thunderbird line, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare,
// date and source is the English page's (JR West pass and one-way pages re-read 9 Dec 2026; Kanazawa–Toyama
// from JR West's "きっぷのルール" Dec 2026 p.6; Nohi Bus Shirakawa-go fare read 8 Dec 2026); nothing added
// and no first-hand claims.
// Title term: 간사이 호쿠리쿠 패스 — JR West's own Korean pass page (westjr.co.jp/travel-information/kr/
// tickets-passes/jrwest-rail-pass/kansai_hokuriku/, title "간사이 호쿠리쿠 패스", read 12 Dec 2026). The
// train is written 썬더버드 as the task asked (JR West's Korean page keeps the Latin THUNDERBIRD).
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
// R01 17 Dec 2026 (jtk-20261217-R01): synced with the English page — trains / seat reservations / refunds
// tables, Osaka ⇄ Kanazawa break-even rows, the three-pass comparison and four FAQ, same numbers and dates.
// R04 29 Dec 2026 (jtk-20261229-R04): synced with the English page — one price for every purchase route,
// regular Osaka → Kanazawa ¥9,410 break-even rows, official area-map link, the "vs JR Pass" heading, the
// pick-up / exchange section (JR West receive search, railpass=5) and the HARUKA button after it.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-29";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const KIPPU_RULES_P6 = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index6.html";
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const HOKURIKU_OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KANSAI_AREA_OFFICIAL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const TAKAYAMA_OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";
const NOHI_SHIRAKAWAGO = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const AREA_MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_hokuriku_map.jpg";
const RECEIVE_MCO = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&mco=1&area=0";
const RECEIVE_ONLINE = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&online=1&area=0";
const RECEIVE_COUNTER = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&counter=1&area=0";
const PRESS_FARES = "https://www.westjr.co.jp/press/article/items/240123_00_press_hokurikukippu_1.pdf";
const PRESS_TIMES = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";
const TICKETLESS = "https://www.jr-odekake.net/goyoyaku/campaign/hokurikukansai-ticketless/";

const PASS_URL = klookFor(jrKansaiHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const SHIRAKAWAGO_TOUR_URL = klookFor(shirakawagoKanazawaDayTour.url, LOCALE);
const GOKAYAMA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function KoKansaiHokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="간사이 호쿠리쿠 패스"
      title="간사이 호쿠리쿠 패스 가격 ¥19,000·썬더버드 노선도"
      description="간사이 호쿠리쿠 패스 가격: 7일 ¥19,000, 어린이 ¥9,500. 썬더버드와 호쿠리쿠 신칸센으로 가나자와까지, 노선도와 더 저렴한 일정."
      h1={<>간사이 호쿠리쿠 패스 2026 가격 ¥19,000: <br />노선도, 썬더버드, 살 만할까?</>}
      subtitle="간사이 공항, 오사카, 교토에서 후쿠이, 가나자와, 도야마까지 이용하는 JR 서일본 7일 패스입니다. 가격, 노선도의 범위, 개별 승차권보다 저렴해지는 일정, 호쿠리쿠 아치 패스와의 차이를 정리했습니다."
      badges={[`${CHECKED} 확인`, "¥19,000·7일", "외국인 여행자 전용"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            간사이 호쿠리쿠 패스는 <strong>성인 ¥19,000, 어린이(6~11세) ¥9,500</strong>으로 <strong>연속 7일</strong> 이용할 수 있으며, JR 서일본은 해외에서 교환권을 사든, JR-WEST ONLINE TRAIN RESERVATION으로 예약하든, 일본 국내 여행사에서 사든 같은 가격 하나만 안내합니다. 간사이 공항, 오사카, 교토에서 후쿠이, 가나자와, 도야마까지 JR 서일본을 탈 수 있고, 하루카, 썬더버드, <strong>쓰루가–조에쓰묘코 구간 호쿠리쿠 신칸센</strong>, <strong>신오사카–오카야마 구간 산요 신칸센</strong>의 지정석이 포함됩니다. 오사카 → 가나자와는 <strong>정규 운임으로 편도 ¥9,410</strong>(썬더버드 + 호쿠리쿠 신칸센, 쓰루가 환승)이므로 왕복은 ¥18,820이고, 간사이 공항에서 타는 하루카처럼 ¥180 이상의 승차를 하나만 더해도 패스가 더 저렴해집니다.
          </p>
          <p className={styles.bodyText}>
            도쿄까지는 갈 수 없고(조에쓰묘코 동쪽의 호쿠리쿠 신칸센과, 교토 ⇄ 신오사카를 포함한 도카이도 신칸센은 제외), 시라카와고행 버스도 포함되지 않습니다. 좌석 예매는 무료이며 발매기에서는 6번까지, 그 뒤로는 JR 매표소에서 합니다. 단기 체류 자격으로 입국한 외국 여권 소지자만 사용할 수 있습니다. JR 서일본 패스 페이지, {CHECKED} 확인(페이지 하단의 정보 기준일은 여전히 2024년 8월 1일).
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "클룩에서 간사이 호쿠리쿠 패스 보기 →" }}
      stats={[
        { label: "성인 / 어린이(6~11세)", value: "¥19,000 / ¥9,500" },
        { label: "이용 기간", value: "연속 7일" },
        { label: "오사카 ⇄ 가나자와 왕복", value: "정규 운임 ¥18,820, HOKURIKU One-way Ticket으로 ¥16,000" },
        { label: "이용 불가", value: "호쿠리쿠 신칸센 조에쓰묘코–도쿄 구간, 도카이도 신칸센, 시라카와고 버스" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 간사이로 입국해 가나자와와 도야마까지 다녀오는 여행에 맞는 패스입니다. 간사이–가나자와 단순 왕복이라면 JR 서일본의 편도 승차권이 더 저렴합니다. 도쿄로 입국해 오사카에서 출국한다면 아래의{" "}
          <Link href="/ko/guides/transport/hokuriku-arch-pass" style={linkStyle}>호쿠리쿠 아치 패스와 간사이 호쿠리쿠 패스 비교</Link>를 보세요. 같은 여행 기간에 히로시마나 하카타까지 간다면{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 서일본 전 지역 패스(영어)</Link>
          (¥26,000, 7일)는 ¥7,000을 더 내면 하카타까지 산요 신칸센을 이용할 수 있습니다.
        </>
      }
      sections={[
        {
          label: "가격",
          title: "간사이 호쿠리쿠 패스 가격은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              성인 ¥19,000, 어린이 ¥9,500이며 연속 7일 동안 이용할 수 있습니다. JR 서일본은 일본 밖에서 사는 경우와 일본 안에서 사는 경우의 가격을 나누지 않고 하나의 가격만 안내하며, 자체 사이트, 해외 여행사, 일본 국내 여행사 모두 같습니다. JR 서일본은 각 현의 관광 패스를 묶은 세트 상품 3종도 판매합니다.
            </p>
          ),
          table: {
            head: ["상품", "성인(12세 이상)", "어린이(6~11세)", "이용 기간"],
            rows: [
              ["추천: 간사이 호쿠리쿠 패스", "¥19,000", "¥9,500", "연속 7일"],
              ["패스 + Have Fun in Fukui Pass", "¥19,800", "요금 안내 없음", "연속 7일"],
              ["패스 + Have Fun in Ishikawa Pass(3개 시설)", "¥21,200", "요금 안내 없음", "연속 7일"],
              ["패스 + Have Fun in Toyama Pass", "¥19,800", "요금 안내 없음", "연속 7일"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 호쿠리쿠 패스")}. 클룩은 자체적으로 정한 가격으로 패스를 판매하므로 이용 날짜를 선택해 가격을 확인하세요.
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "클룩에서 간사이 호쿠리쿠 패스 보기 →" }],
        },
        {
          label: "이용 가능 열차",
          title: "간사이 호쿠리쿠 패스로 탈 수 있는 열차는 무엇인가요?",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                쓰루가–조에쓰묘코 구간 호쿠리쿠 신칸센(후쿠이, 가나자와, 신다카오카, 도야마), 신오사카–오카야마 구간 산요 신칸센, 하루카·썬더버드·고노토리의 지정석을 이용할 수 있지만, 도카이도 신칸센과 도쿄로 들어가는 구간은 이용할 수 없습니다. 오사카나 교토에서는 썬더버드로 쓰루가까지 가서 신칸센으로 갈아타며, 두 열차 모두 패스로 탈 수 있습니다. 노선도는{" "}
                <a href={AREA_MAP} target="_blank" rel="noopener" style={linkStyle}>JR 서일본의 간사이 호쿠리쿠 노선도</a>(westjr.co.jp의 공식 이미지) 또는 그 이미지가 실린{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>패스 페이지</a>에서 확인하세요.
              </p>
              <ThunderbirdLine locale={LOCALE} />
            </>
          ),
          table: {
            head: ["이용 가능", "이용 불가"],
            rows: [
              ["추천: 오사카/교토 → 가나자와 → 도야마(썬더버드 + 호쿠리쿠 신칸센)", "도쿄로 가는 모든 신칸센"],
              ["호쿠리쿠 신칸센 쓰루가 ⇔ 조에쓰묘코, 지정석", "호쿠리쿠 신칸센 조에쓰묘코 ⇔ 도쿄"],
              ["산요 신칸센 신오사카 ⇔ 오카야마, 지정석(노조미·미즈호 포함)", "산요 신칸센 오카야마 ⇔ 하카타"],
              ["하루카, 썬더버드, 고노토리 등 특급 열차, 지정석", "교토 ⇔ 신오사카를 포함한 도카이도 신칸센(JR 교토선 이용)"],
              ["JR 서일본 신쾌속, 쾌속, 보통 열차", "신쾌속 유료 좌석 “A시트(A Seat)”(추가 요금)"],
              ["범위 안의 슈퍼 하쿠토 / 슈퍼 이나바", "가미고리 ⇔ 돗토리 구간(별도 운임)"],
              ["IR 이시카와 철도 가나자와 ⇔ 쓰바타, 아이노카제 도야마 철도 도야마 ⇔ 다카오카(처음부터 끝까지 타는 경우만)", "이 두 노선의 중간역에서 내리는 경우"],
              ["하피라인 후쿠이 에치젠하나도 ⇔ 후쿠이, 보통 열차", "이 두 역을 넘어서는 하피라인 후쿠이"],
              ["교토 단고 철도(후쿠치야마 ⇔ 아마노하시다테 ⇔ 도요오카, 미야즈 ⇔ 니시마이즈루), 노선도에 표시", "노선도 범위 밖의 노선"],
              ["와카야마 전철(와카야마 ⇔ 기시), 노토 철도(나나오 ⇔ 와쿠라온센), 노선도에 표시", "—"],
              ["범위 안의 서일본 JR 버스 일반 노선", "고속버스"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 호쿠리쿠 패스 “Valid trains”, “Trains below cannot be used”와 노선도")}.
              </>
            ),
          },
        },
        {
          label: "좌석 예매",
          title: "좌석 예매는 몇 번까지 할 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              횟수 제한 없이 무료로 할 수 있지만, 발매기에서는 6번까지이고 7번째 예매부터는 JR 매표소에서 해야 합니다. 타기 전에 예매하세요. 전석 지정석 열차에는 자유석이 없습니다.
            </p>
          ),
          table: {
            head: ["예매 장소", "횟수", "참고"],
            rows: [
              ["추천: 발매기, 그다음 JR 매표소", "발매기 6번, 7번째부터 매표소", "무료, 탑승 전에 예매"],
              ["발매기", "6번까지", "여행사에서 교환하거나 구매한 패스는 이용 불가"],
              ["JR 매표소", "제한 없음", "7번째 예매부터는 여기서만 가능"],
              ["온라인(JR-WEST ONLINE TRAIN RESERVATION)", "온라인 좌석 예매", "이 사이트에서 예약한 패스만"],
              ["전석 지정석 열차", "예매 필수", "자유석 없음"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 호쿠리쿠 패스 “Reserving a Reserved Seat Ticket”")}.
              </>
            ),
          },
        },
        {
          label: "살 만할까",
          title: "오사카–가나자와 왕복에는 간사이 호쿠리쿠 패스가 더 저렴한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              정규 운임으로 오사카 → 가나자와는 편도 ¥9,410(쓰루가까지 썬더버드, 이후 호쿠리쿠 신칸센, 최단 2시간 9분)이므로 패스 ¥19,000은 편도 2.02회분입니다. 단순 왕복(¥18,820)은 ¥180 모자라고, 왕복에 ¥180 이상의 승차를 하나 더하면 패스가 더 저렴합니다. 외국인용 JR 서일본 HOKURIKU One-way Ticket을 쓰면 왕복이 ¥16,000으로 내려가므로, 이와 비교하면 간사이 공항 하루카 왕복이나 도야마, 오카야마를 더해야 패스가 저렴해집니다. 같은 여행 기간에 교토 ⇄ 아마노하시다테 당일 여행도 넣을 수 있습니다. JR 서일본의 노선도는 아마노하시다테까지의 교토 단고 철도를 패스 이용 가능 구간으로 표시합니다.
            </p>
          ),
          table: {
            head: ["여행 일정(성인)", "개별 승차권", "패스", "결과"],
            rows: [
              ["추천: 오사카 → 가나자와 편도, 정규 운임 + 지정석 특급요금(썬더버드 + 호쿠리쿠 신칸센, 쓰루가 환승, 평상시)", "¥9,410", "¥19,000", "패스 = 편도 2.02회분"],
              ["오사카 → 가나자와 → 오사카, 정규 운임(¥9,410 ×2)", "¥18,820", "¥19,000", "개별 승차권이 ¥180 저렴"],
              ["간사이 공항 → 오사카(HARUKA One-way ¥1,900) + 오사카 ⇄ 가나자와 정규 운임", "¥20,720", "¥19,000", "패스가 ¥1,720 저렴"],
              ["오사카 → 가나자와 → 오사카(HOKURIKU One-way Ticket ×2, 외국인 전용)", "¥16,000", "¥19,000", "개별 승차권이 ¥3,000 저렴"],
              ["간사이 공항 → 오사카 → 가나자와 → 오사카 → 간사이 공항(+ 하루카 ¥1,900 ×2)", "¥19,800", "¥19,000", "패스가 ¥800 저렴"],
              ["간사이 공항 → 교토 → 가나자와 → 도야마 → 오사카", "¥21,090", "¥19,000", "패스가 ¥2,090 저렴"],
              ["간사이 공항 → 교토, HARUKA One-way Ticket", "¥2,700", "포함", "—"],
              ["교토 → 가나자와, HOKURIKU One-way Ticket(썬더버드 + 호쿠리쿠 신칸센)", "¥6,500", "포함", "—"],
              ["가나자와 → 도야마, 호쿠리쿠 신칸센 지정석(운임 ¥990 + 특급요금 ¥2,400, 평상시)", "¥3,390", "포함", "—"],
              ["도야마 → 오사카, HOKURIKU One-way Ticket", "¥8,500", "포함", "—"],
              ["같은 일정에 하루카로 간사이 공항 복귀 추가(오사카 → 간사이 공항 ¥1,900)", "¥22,990", "¥19,000", "패스가 ¥3,990 저렴"],
              ["간사이 공항 → 교토 → 가나자와 → 교토 → 간사이 공항", "¥18,400", "¥19,000", "개별 승차권이 ¥600 저렴"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 정규 운임: {ext(PRESS_FARES, "JR 서일본 보도자료 2024-01-23(“通常のおねだん” 오사카 시내–가나자와, 성인, 편도, 평상시, 지정석)")}. 이 자료의 오사카–쓰루가 운임(¥2,310)은{" "}
                {ext(TICKETLESS, "JR 서일본 北陸・関西チケットレス 페이지")}에서도 그대로입니다. 소요 시간:{" "}
                {ext(PRESS_TIMES, "JR 서일본 시간표 개정 보도자료 2023-12-15")}. 출처: {ext(HARUKA_OW, "JR 서일본, HARUKA One-way Ticket")},{" "}
                {ext(HOKURIKU_OW, "JR 서일본, HOKURIKU One-way Ticket")},{" "}
                {ext(KIPPU_RULES_P6, "JR 서일본 “きっぷのルール”(2026년 12월호) 호쿠리쿠 신칸센 요금")}(2026-12-09 확인). 편도 승차권은 중간역에서 내릴 수 없으므로, 도야마–오사카 승차권으로 가나자와에 들를 수는 없습니다.
              </>
            ),
          },
          afterTable: (
            <>
              <HotelStayBlock
                city="kanazawa"
                as="h3"
                heading="패스 여행 중 가나자와 숙소"
                intro="썬더버드에서 갈아탄 신칸센이 도착하는 곳은 가나자와역이며, 겐로쿠엔과 히가시차야는 버스로 이동합니다."
              />
              <HotelStayBlock
                city="kyoto"
                as="h3"
                mapArea={false}
                heading="호쿠리쿠 전후의 교토 숙소"
                intro="교토역에서는 간사이 공항행 하루카와 쓰루가행 썬더버드를 모두 탈 수 있습니다."
              />
            </>
          ),
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "클룩에서 시라카와고와 가나자와 당일 투어 보기 →" },
            { href: KANAZAWA_TOUR_URL, label: "클룩에서 가나자와 당일 투어 보기 →" },
          ],
        },
        {
          label: "JR 패스와 비교",
          title: "간사이 호쿠리쿠 패스는 JR 패스와 무엇이 다른가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JAPAN RAIL PASS(온라인 ¥50,000, 판매처 ¥53,000, 7일)는 도카이도 신칸센과 도쿄까지의 호쿠리쿠 신칸센을 포함해 일본 전국의 JR을 탈 수 있습니다. 간사이 호쿠리쿠 패스는 같은 7일에 ¥31,000 저렴하지만 JR 서일본 전용이라 조에쓰묘코, 오카야마, 신오사카에서 끝나므로 교토 ⇄ 신오사카 신칸센과 도쿄행은 이용할 수 없습니다. 하루카, 썬더버드, 쓰루가–가나자와 호쿠리쿠 신칸센은 두 패스 모두 포함됩니다. 도쿄가 여행의 출발지나 도착지라면 JR 서일본 상품으로는 호쿠리쿠 아치 패스(¥35,000)가 있습니다. 호쿠리쿠 패스를 나란히 보려면{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>호쿠리쿠 패스 비교(영어)</Link>를, 다카야마를 거치는 경로는{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>다카야마 호쿠리쿠 패스와 간사이 호쿠리쿠 패스 비교(영어)</Link>를 보세요.
            </p>
          ),
          table: {
            head: ["패스", "성인 / 어린이", "이용 기간(일)", "도쿄 ⇄ 가나자와", "오사카 ⇄ 가나자와", "추천 일정"],
            rows: [
              ["추천: 간사이 호쿠리쿠 패스", "¥19,000 / ¥9,500", "7", "불가", "가능(썬더버드 + 호쿠리쿠 신칸센)", "간사이 ⇔ 가나자와, 도야마 왕복"],
              ["호쿠리쿠 아치 패스", "¥35,000 / ¥17,500", "7", "가능", "가능", "도쿄 ⇔ 가나자와 ⇔ 오사카를 한 방향으로"],
              ["JAPAN RAIL PASS", "온라인 ¥50,000 / 판매처 ¥53,000", "7", "가능", "가능", "도카이도 신칸센으로 도쿄 ⇔ 오사카도 이동하는 1주일"],
              ["호쿠리쿠 지역 패스", "¥7,000 / ¥3,500", "4", "불가", "불가", "후쿠이, 이시카와, 도야마 지역 내 이동(자유석)"],
              ["다카야마 호쿠리쿠 지역 관광 패스", "¥19,800 / ¥9,900", "5", "불가", "가능, 다카야마 경유", "오사카나 나고야에서 출발해 다카야마를 거쳐 버스로 시라카와고로 이동"],
              ["간사이 패스(WEST QR)", "¥2,700(1일)~¥6,700(4일)", "1~4", "불가", "불가", "간사이 지역 내 이동: JR 보통 열차와 하루카, 신칸센 불가"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}(간사이 호쿠리쿠, 아치 패스, JAPAN RAIL PASS, 다카야마 호쿠리쿠), 2026-12-09(호쿠리쿠 지역 패스, 간사이 패스). 출처: {ext(OFFICIAL, "JR 서일본, 간사이 호쿠리쿠 패스")},{" "}
                {ext(ARCH_OFFICIAL, "JR 서일본, 호쿠리쿠 아치 패스")}, {ext(JRP_PRICE, "JAPAN RAIL PASS 가격")},{" "}
                {ext(HOKURIKU_OFFICIAL, "JR 서일본, 호쿠리쿠 지역 패스")}, {ext(TAKAYAMA_OFFICIAL, "다카야마 호쿠리쿠 지역 관광 패스")},{" "}
                {ext(KANSAI_AREA_OFFICIAL, "JR 서일본, 간사이 패스")}.
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "클룩에서 간사이 호쿠리쿠 패스 보기 →" },
            { href: ARCH_URL, label: "클룩에서 호쿠리쿠 아치 패스 보기 →" },
            { href: ESIM_URL, label: "클룩에서 일본 eSIM 보기 →" },
          ],
        },
        {
          label: "환불",
          title: "간사이 호쿠리쿠 패스는 환불할 수 있나요? 교환 기한은 언제까지인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              사용 전에만 가능하며, 판매 가격에서 10%(최소 ¥220)를 뺀 금액이 환불됩니다. 일본 외 국가에서 구매한 교환권은 발행일로부터 3개월 안에 패스로 교환해야 합니다.
            </p>
          ),
          table: {
            head: ["상황", "규정"],
            rows: [
              ["추천: 사용 전 환불", "판매 가격에서 수수료 10%(패스 1장당 최소 ¥220)를 뺀 금액"],
              ["일본 밖 여행사에서 산 교환권(MCO / E-TICKET)", "발행 후 3개월 안에 일본에서 여권을 제시하고 교환"],
              ["교환하지 않은 교환권", "구매처인 해외 여행사에서 환불(여행사 자체 수수료)"],
              ["이미 교환한 패스", "일본 내 패스 교환처 매표소에서만 환불, 여행사에서는 불가"],
              ["사용 시작 후 또는 기간 만료 후", "환불 불가"],
              ["열차 지연이나 운행 중단", "환불 불가, 이용 기간도 연장되지 않음"],
              ["이용 시작일, 기간, 패스 종류", "교환 후에는 변경 불가"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "탑승 1개월 전 일본 시간 10:00부터 예약, 신용카드만(가상 카드 불가), 별도 환불 규정"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 호쿠리쿠 패스 “Refunds”, “Purchasing a Rail Pass”")}.
              </>
            ),
          },
        },
        {
          label: "시라카와고",
          title: "간사이 호쿠리쿠 패스로 시라카와고에 갈 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              패스만으로는 갈 수 없습니다. 패스로 가나자와나 도야마까지는 갈 수 있지만, 시라카와고행 버스는 JR이 아니라 노히 버스와 호쿠테쓰가 운행하므로 가나자와에서 편도 ¥2,900을 따로 내야 합니다. 시간표는{" "}
              <Link href="/ko/guides/transport/shirakawa-go-bus" style={linkStyle}>시라카와고 버스 가이드</Link>에 있습니다.
            </p>
          ),
          table: {
            head: ["시라카와고 가는 방법", "패스 외 추가 비용", "참고"],
            rows: [
              ["추천: 간사이 호쿠리쿠 패스로 가나자와 + 고속버스", "편도 ¥2,900", "가나자와 ⇔ 시라카와고, 75~85분, 모든 버스 지정석제"],
              ["간사이 호쿠리쿠 패스로 가나자와 + 가이드 당일 투어", "투어 요금", "버스, 가이드, 마을 관광을 한 번에 예약"],
              ["대안: 다카야마 호쿠리쿠 지역 관광 패스", "패스 ¥19,800, 버스 포함", "5일, 오사카나 나고야에서 다카야마, 시라카와고, 가나자와 경유"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}(패스 페이지), 2026-12-08(버스 요금). 출처:{" "}
                {ext(NOHI_SHIRAKAWAGO, "노히 버스, 시라카와고선")}, {ext(TAKAYAMA_OFFICIAL, "다카야마 호쿠리쿠 지역 관광 패스")}.
              </>
            ),
          },
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "클룩에서 시라카와고와 가나자와 당일 투어 보기 →" },
            { href: GOKAYAMA_TOUR_URL, label: "가나자와 출발 시라카와고와 고카야마 투어 →" },
            { href: TAKAYAMA_PASS_URL, label: "다카야마 호쿠리쿠 지역 관광 패스(버스 포함) →" },
          ],
        },
        {
          label: "수령·교환",
          title: "간사이 호쿠리쿠 패스는 어디에서 받거나 교환하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              여행 경로에 있는 JR 서일본 역 매표소에서 받습니다. 간사이 공항으로 도착하면 간사이공항역(5:30~23:00), 그 밖에는 신오사카, 오사카, 교토, 가나자와 등입니다. 클룩 등 해외 여행사에서 산 교환권은 발행일로부터 3개월 안에 여권을 제시하고 교환해야 합니다. JR-WEST ONLINE TRAIN RESERVATION으로 예약한 패스는 발매기(IC 칩 여권) 또는 매표소에서 예약 번호, 직접 정한 4자리 식별 번호, 결제한 신용카드로 받습니다. 일본 국내 창구에서 살 때는 JR 서일본이 역 매표소가 아닌 여행사 창구(JTB, NTA)를 안내하며, 이용 첫날 1개월 전부터 판매합니다.
            </p>
          ),
          table: {
            head: ["구매 방법", "JR 서일본이 안내하는 수령 장소", "준비물"],
            rows: [
              ["추천: 교환권(클룩 또는 해외 여행사)", "간사이공항역(5:30~23:00), 간사이 공항 제1터미널 Ticket Exchange Counter(8:00~20:00), 신오사카·오사카·교토·산노미야·나라·와카야마·오카야마·후쿠치야마·쓰루가·후쿠이·고마쓰·가나자와·신다카오카·도야마역, Travel Service Center SHIN-OSAKA, NTA TiS 오사카·교토·산노미야·가나자와 지점", "교환권 + 여권, 발행 후 3개월 이내"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "위와 같은 JR 역(NTA 지점 제외)과 우지·교바시·덴노지·신이마미야·JR난바·니시쿠조·고베·신고베·히메지역", "예약 번호, 4자리 식별 번호, 결제한 신용카드, 여권"],
              ["일본에서 구매(교환권 없음)", "JTB 간사이 투어리스트 인포메이션 센터(간사이 국제공항 9:00~19:00, 교토), NTA TiS 신오사카·오사카·교토 지점, NTA West Japan International Travel Branch", "여권, 이용 첫날 1개월 전부터 판매"],
              ["가나자와·도야마에서 시작", "가나자와역·도야마역, 7:00~20:00(교환권 또는 온라인 예약)", "위와 같음"],
            ],
            note: (
              <>
                최종 확인: {CHECKED_ISO}. 출처: 이 패스의 JR 서일본 수령 장소 검색 {ext(RECEIVE_MCO, "교환권")}, {ext(RECEIVE_ONLINE, "온라인 예약")},{" "}
                {ext(RECEIVE_COUNTER, "일본 국내 구매")}(목록 기준일 2025년 2월 1일), {ext(OFFICIAL, "패스 페이지 “Purchasing a Rail Pass”")}.
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "클룩에서 교환권 예매하기 →" },
            { href: HARUKA_URL, label: "패스 없이 간다면? 클룩에서 간사이 공항 하루카 보기 →" },
          ],
        },
        {
          label: "이용 조건",
          title: "간사이 호쿠리쿠 패스는 누가 사용할 수 있나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              단기 체류(短期滞在) 자격으로 일본에 입국한 외국 여권 소지자만 사용할 수 있습니다. 일본 국적자는 해외 영주권이 있어도 사용할 수 없습니다.
            </p>
          ),
          table: {
            head: ["규정", "JR 서일본 안내"],
            rows: [
              ["이용 자격", "단기 체류(短期滞在) 자격으로 일본에 입국한 외국 여권 소지자. 해외 영주권이 있는 경우를 포함해 일본 국적자는 이용할 수 없음"],
              ["이용 기간", "연속된 날짜, 첫날 0:00부터 마지막 날 24:00까지(일본 시간)"],
              ["좌석 예매", "무료. 타기 전에 발매기나 매표소에서 예매하며, 7번째 예매부터는 JR 매표소에서만 가능"],
              ["유아", "패스 소지자 1명당 1~5세 유아 2명까지 지정석을 쓰지 않으면 무료"],
              ["환불", "사용 전에만 가능. 판매 가격에서 10%(최소 ¥220)를 뺀 금액. 이용 시작 후에는 환불 불가"],
              ["변경", "교환권을 패스로 교환한 뒤에는 이용 시작일, 기간, 패스 종류를 바꿀 수 없음"],
            ],
            note: <>최종 확인: {CHECKED_ISO}. 출처: {ext(OFFICIAL, "JR 서일본, 간사이 호쿠리쿠 패스")}.</>,
          },
        },
      ]}
      sameDay={{
        heading: "패스와 함께 예약할 가나자와 당일 투어",
        intro: "가나자와에서 출발하는 가이드 동행 투어와, 패스로 갈 수 있는 교토 쪽 투어 하나입니다.",
        tours: [
          withKlookLocale(kanazawaKenrokuenHigashiChayaDayTour, LOCALE, {
            title: "가나자와 겐로쿠엔과 히가시차야 당일 투어(테마리즈시 만들기 포함)",
            desc: "겐로쿠엔, 히가시차야 거리, 오미초 시장을 버스로 도는 그룹 투어에 테마리즈시 만들기 체험이 포함되어 있습니다",
          }),
          withKlookLocale(shirakawagoKanazawaDayTour, LOCALE, {
            title: "시라카와고와 가나자와 당일 투어(신칸센 옵션)",
            desc: "호쿠리쿠의 두 곳을 한 번에 예약하는 투어로, 상품 페이지에서 신칸센 구간을 옵션으로 선택할 수 있습니다",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "교토 아마노하시다테와 이네 후나야 당일 투어",
            desc: "지온지, 아마노하시다테 케이블카, 이네 후나야 주변 자유 시간이 포함된 그룹 버스 투어로, 07:30~18:30으로 안내되어 있고 이네만 유람선은 추가 옵션입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          가나자와 현지 일정은{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>가나자와 2일 여행 일정(영어)</Link>, 산간 지역으로 가는 일정은{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>다카야마와 시라카와고 투어 가이드(영어)</Link>를 보세요. 간사이 지역 일정은{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>간사이 5일 여행 일정(영어)</Link>에서 1주일을 교토·오사카 관광과 장거리 여행으로 배분하는 방법을,{" "}
          <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link> 가이드에서 교토, 오사카, 나라 안에서 다니는 날의 패스를 확인할 수 있습니다. 가나자와 대신 기노사키 온천, 오카야마, 시라하마에 간다면{" "}
          <Link href="/ko/guides/transport/kansai-wide-area-pass" style={linkStyle}>간사이 와이드 패스</Link>(5일 ¥12,000)가 더 저렴합니다. 도쿄에서 출발한다면{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>도쿄에서 가나자와 가기(영어)</Link>를 보세요. 호쿠리쿠를 거쳐 도쿄 ⇄ 오사카를 이동한다면{" "}
          <Link href="/ko/guides/transport/hokuriku-arch-pass" style={linkStyle}>호쿠리쿠 아치 패스</Link>(¥35,000, 7일)에 도쿄까지의 호쿠리쿠 신칸센과 나리타, 하네다 공항 열차가 포함됩니다.
        </p>
      }
      faq={[
        {
          q: "간사이 호쿠리쿠 패스 가격은 얼마인가요?",
          a: `연속 7일 성인 ¥19,000, 6~11세 어린이 ¥9,500입니다. 해외에서 교환권을 사든, JR-WEST ONLINE TRAIN RESERVATION으로 예약하든, 일본 국내 여행사에서 사든 JR 서일본이 안내하는 가격은 하나입니다. JR 서일본 패스 페이지, ${CHECKED} 확인.`,
        },
        {
          q: "간사이 호쿠리쿠 패스로 탈 수 있는 열차는 무엇인가요?",
          a: "쓰루가–조에쓰묘코 구간 호쿠리쿠 신칸센(후쿠이, 가나자와, 도야마), 신오사카–오카야마 구간 산요 신칸센, 하루카·썬더버드·고노토리 등 특급 열차의 지정석과 패스 이용 가능 구간 내 JR 서일본 보통·쾌속 열차입니다. 조에쓰묘코–도쿄 구간 호쿠리쿠 신칸센, 교토–신오사카를 포함한 도카이도 신칸센, 오카야마 서쪽의 산요 신칸센은 탈 수 없습니다.",
        },
        {
          q: "오사카–가나자와 왕복에는 간사이 호쿠리쿠 패스가 더 저렴한가요?",
          a: "오사카 → 가나자와는 정규 운임으로 편도 ¥9,410(썬더버드 + 호쿠리쿠 신칸센, 쓰루가 환승, 지정석, 평상시)이므로 왕복은 ¥18,820으로 패스보다 ¥180 저렴합니다. 간사이 공항 하루카처럼 ¥180 이상의 승차를 하나 더하면 패스가 더 저렴합니다. 외국인용 HOKURIKU One-way Ticket으로는 왕복 ¥16,000이므로, 하루카 왕복(승차권 ¥19,800)이나 도야마 구간을 더해야 패스가 저렴해집니다.",
        },
        {
          q: "간사이 호쿠리쿠 패스는 어디에서 교환하나요?",
          a: "간사이공항역(5:30~23:00), 신오사카, 오사카, 교토, 가나자와, 도야마 등 JR 서일본 역 매표소에서 여권을 제시하고 교환권 발행 후 3개월 안에 교환합니다. JR-WEST ONLINE TRAIN RESERVATION으로 예약한 패스는 IC 칩 여권이 있으면 발매기에서도 받을 수 있습니다.",
        },
        {
          q: "간사이 호쿠리쿠 패스와 호쿠리쿠 아치 패스, 어느 쪽을 사야 하나요?",
          a: "간사이에서 시작해 간사이에서 끝나는 여행이라면 간사이 호쿠리쿠 패스(¥19,000)를 사세요. 호쿠리쿠 아치 패스(¥35,000)는 도쿄까지의 호쿠리쿠 신칸센이 포함되므로 도쿄가 여행의 출발지나 도착지일 때만 맞습니다. 두 패스 모두 도카이도 신칸센은 이용할 수 없으며, 도카이도 신칸센까지 타려면 JAPAN RAIL PASS(온라인 ¥50,000)가 필요합니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/transport/hokuriku-arch-pass", title: "호쿠리쿠 아치패스 2026: ¥35,000 인상 후에도 살 만할까" },
        { href: "/guides/transport/hokuriku-area-pass", title: "JR 호쿠리쿠 패스 2026: 아치, 간사이 호쿠리쿠, 지역 패스 비교(영어)" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "다카야마 호쿠리쿠 지역 관광 패스 2026: 가격과 시라카와고 버스(영어)" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR 서일본 전 지역 패스 2026: 7일 ¥26,000, 노선도(영어)" },
      ]}
      banner={{
        title: "간사이에서 가나자와, 도야마까지 7일",
        desc: "출국 전에 교환권을 구매하고, 일본에서 여권을 제시해 JR 서일본 역에서 패스로 교환하세요.",
        label: "간사이 호쿠리쿠 패스 보기 →",
      }}
    />
  );
}
