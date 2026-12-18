import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-19 (task
// jtk-20261219-TR02): same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read on 8 Dec 2026 from
// iwatake-mountain-resort.com/winter/rates and /access and the Alpico Nagano-Hakuba timetable and fare PDFs;
// nothing is added. Title term: 하쿠바 이와타케 리프트권 (Naver / Google Korea), in the same form as the ko
// hakuba-happo-one-lift-ticket edition; 하쿠바 이와타케 스키장 / 마운틴 리조트 appear in the body and FAQ.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://iwatake-mountain-resort.com/winter/rates";
const ACCESS = "https://iwatake-mountain-resort.com/access";
const BUS = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "hakuba-iwatake-lift-ticket");
const TICKET_URL = klookFor(iwatakeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function KoHakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="하쿠바 이와타케 리프트권"
      title="하쿠바 이와타케 리프트권 2026-27: 1일 ¥7,500·온라인 예매"
      description="하쿠바 이와타케 리프트권 2026-27: 성인 1일 ¥7,500, 온라인 사전 예매 ¥6,800, 12월 13일까지 얼리버드 ¥5,700, 어린이 ¥4,300. 12월 18일 개장."
      h1={<>하쿠바 이와타케 리프트권 2026-27: <br />1일권과 온라인 예매 요금</>}
      subtitle="2026-27 시즌 하쿠바 이와타케 스키장에서 하루 스키를 타는 데 드는 요금, 온라인·얼리버드 요금, 운영 기간, 나가노에서 가는 버스를 정리했습니다."
      badges={[`${CHECKED} 확인`, "1일 ¥7,500", "12월 18일 개장"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>하쿠바 이와타케 1일권은 현장 매표소에서 성인 ¥7,500</strong>이고, 초등학생(어린이)은 ¥4,300, 60세 이상은 ¥7,100입니다. 온라인으로 미리 예매하면 ¥6,800(어린이 ¥3,900)입니다. 얼리버드 1일권(¥5,700)은 2026년 12월 13일까지만 판매합니다.
          </p>
          <p className={styles.bodyText}>
            2026-27 시즌은 2026년 12월 18일부터 2027년 3월 28일까지입니다. 12월 18~25일과 3월 15~28일에는 1일권이 ¥5,500입니다. 모든 리프트권에는 ¥1,000의 보증금이 붙으며, 리프트권을 반납하면 돌려받습니다. 클룩에서는 장비 대여를 선택할 수 있는 1일권을 제공합니다. 하쿠바 이와타케 마운틴 리조트 공식 요금을 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 이와타케 리프트권 보기 →" }}
      stats={[
        { label: "1일권, 성인", value: "¥7,500" },
        { label: "온라인 사전 예매", value: "¥6,800" },
        { label: "얼리버드(12월 13일까지)", value: "¥5,700" },
        { label: "시즌 초·봄 시즌", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 12월 13일 전에 사면 ¥5,700입니다. 그 이후에는 온라인으로 미리 예매하면 현장 매표소 요금 ¥7,500보다 ¥700 저렴합니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "하쿠바 이와타케 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026-27 시즌 현장 매표소 요금과 온라인 요금입니다. 어린이는 초등학생이며, 60세 이상은 신분증을 제시합니다. 성인 1명당 미취학 유아 1명은 무료로 리프트를 탈 수 있습니다. 2일권은 연속된 이틀에 사용합니다. 겨울 시즌에는 리프트권 보증금 ¥1,000이 추가되며, 반납하면 돌려받습니다.
            </p>
          ),
          table: {
            head: ["리프트권", "성인", "초등학생(어린이)", "60세 이상"],
            rows: [
              ["1일권", "¥7,500", "¥4,300", "¥7,100"],
              ["1일권, 온라인 사전 예매", "¥6,800", "¥3,900", "—"],
              ["반일권(오전 또는 오후)", "¥7,000", "¥3,700", "¥6,500"],
              ["2일권(연속 이틀)", "¥13,200", "¥7,300", "¥12,100"],
              ["2일권, 온라인 사전 예매", "¥12,300", "¥6,800", "—"],
              ["얼리버드 1일권(12월 13일까지 판매)", "¥5,700", "¥3,600", "—"],
              ["시즌 초·봄 시즌 1일권", "¥5,500", "¥2,800", "¥5,500"],
            ],
            note: (
              <>
                공식 요금, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 출처</a>.{" "}
                클룩은 장비 대여를 선택할 수 있는 1일권을 자체 판매가로 제공합니다.
              </>
            ),
          },
        },
        {
          label: "운영 기간",
          title: "하쿠바 이와타케는 언제 개장하나요?",
          body: (
            <p className={styles.bodyText}>
              2026-27 겨울 시즌은 2026년 12월 18일부터 2027년 3월 28일까지입니다. 시즌 초 요금은 12월 18~25일, 봄 시즌 요금은 3월 15~28일에 적용됩니다. 오전권은 개장부터 13:00까지, 오후권은 12:00부터 사용할 수 있습니다. 키즈 스키 데이(12월 20일, 1월 17일, 2월 21일, 3월 21일)에는 어린이 1일권이 무료입니다.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>공식 요금 페이지</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 이와타케 리프트권 예매하기 →" }],
        },
        {
          label: "가는 방법",
          title: "하쿠바 이와타케까지 어떻게 가나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              나가노역에서 하쿠바로 가는 알피코 특급버스는 이와타케 곤돌라 앞에 정차합니다. 하쿠바 안에서는 12월 18일부터 3월 28일까지 스키장 이용객을 위한 무료 마을 셔틀버스가 곤돌라까지 운행합니다.{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>알피코 나가노~하쿠바 버스</a>. 신주쿠에서 출발하는 고속버스는 겨울에는 핫포까지 운행하며 이와타케에는 정차하지 않습니다. 스키장별 정류장과 모든 요금은{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>도쿄에서 하쿠바 가는 법: 버스와 신칸센 비교(영어)</Link>에 정리했습니다.
            </p>
          ),
          table: {
            head: ["출발지", "경로", "시간", "요금(성인)"],
            rows: [
              ["나가노역(동쪽 출구)", "하쿠바 이와타케 마운틴 리조트행 알피코 특급버스", "8:05 → 9:40", "¥3,500"],
              ["나가노역(동쪽 출구)", "츠가이케행 특급버스로 이와타케 신덴(료칸 지역)까지", "예: 8:25 → 9:45", "¥3,500"],
              ["하쿠바역·핫포", "이와타케 곤돌라까지 무료 마을 셔틀버스", "셔틀 시간표 참고", "무료"],
              ["바스타 신주쿠", "핫포 버스터미널까지 고속버스(이와타케 정류장은 봄~가을에만 정차) 후 마을 셔틀버스", "7:35 → 핫포 12:48", "¥6,400부터(겨울)"],
            ],
            note: (
              <>
                겨울 시간표(2026년 12월 12일~2027년 3월 26일), {CHECKED} 확인.{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 교통 안내 페이지</a>.
              </>
            ),
          },
          ctas: [{ href: klookFor(naganoHakubaShuttleBus.url, LOCALE), label: "클룩에서 나가노~하쿠바 셔틀버스 예약하기 →" }],
        },
        {
          label: "숙소",
          title: "하쿠바 이와타케에 갈 때는 어디에 묵어야 하나요?",
          stay22: "iwatake",
          body: (
            <>
              <p className={styles.bodyText}>
                이와타케 신덴의 료칸은 슬로프 기슭에 있고, 핫포와 하쿠바역 주변은 셔틀버스로 이동해야 하지만 식당이 더 많습니다. 지역별 정보는{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>하쿠바 숙소 지역(영어)</Link>을 보세요.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(hakubaHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  클룩에서 하쿠바 호텔 보기 →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  트립닷컴에서 하쿠바 호텔 비교 →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "함께 이용하면 좋은 서비스: 하쿠바 장비 대여와 다른 스키장",
        intro: "이와타케는 하쿠바 밸리에서 핫포오네와 츠가이케 사이에 있습니다.",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "Spicy 스키·스노보드 세트 렌털(나가노 하쿠바)",
            desc: "핫포, 이와타케, 츠가이케, 에코랜드, 와다노의 Spicy 매장에서 받는 스키·스노보드 세트를 미리 예약합니다",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "나가노역~하쿠바 셔틀버스",
            desc: "나가노역 동쪽 출구에서 하쿠바 47, 핫포, 이와타케, 츠가이케로 가는 SNOWLINER 버스로, 스키와 스노보드를 실을 수 있습니다",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "츠가이케 고원 리프트권(장비 대여 선택)",
            desc: "하쿠바 밸리 북쪽 끝 츠가이케 고원의 1일 리프트권으로, 장비와 스키복 대여를 선택할 수 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          하쿠바 밸리의 다른 스키장은 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>하쿠바 스키 투어(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>하쿠바 핫포오네 리프트권 요금</Link>,{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>도쿄에서 하쿠바 가는 법(영어)</Link>을 보세요. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "하쿠바 이와타케 리프트권은 얼마인가요?",
          a: `2026-27 시즌 성인 1일권은 현장 매표소에서 ¥7,500, 온라인 사전 예매로 ¥6,800입니다. 초등학생(어린이)은 ¥4,300입니다. ${CHECKED} 확인.`,
        },
        {
          q: "하쿠바 이와타케 스키장에 얼리버드 리프트권이 있나요?",
          a: "네. 얼리버드 1일권은 성인 ¥5,700, 초등학생(어린이) ¥3,600이며 2026년 12월 13일까지 판매합니다.",
        },
        {
          q: "하쿠바 이와타케 마운틴 리조트는 2026-27 시즌에 언제 개장하나요?",
          a: "2026년 12월 18일에 개장하며 시즌은 2027년 3월 28일까지입니다. 12월 25일까지는 1일권이 ¥5,500입니다.",
        },
        {
          q: "리프트권에 보증금이 있나요?",
          a: "네, ¥1,000입니다. 겨울 시즌에 리프트권을 반납하면 돌려받습니다(더럽거나 손상된 리프트권은 제외).",
        },
        {
          q: "나가노역에서 하쿠바 이와타케까지 어떻게 가나요?",
          a: "나가노역 동쪽 출구에서 알피코 특급버스를 타세요. 8:05 버스는 하쿠바 이와타케 마운틴 리조트 정류장까지 운행하며 9:40에 도착하고, 요금은 ¥3,500입니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/hakuba-happo-one-lift-ticket", title: "하쿠바 핫포오네 리프트권 2026-27" },
        { href: "/ko/guides/attractions/tsugaike-kogen-lift-ticket", title: "츠가이케 리프트권 요금" },
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "하쿠바 숙소 지역(영어)" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "하쿠바 스키 투어(영어)" },
      ]}
      banner={{
        title: "하쿠바 이와타케에서 스키 타기",
        desc: "1일 리프트권에 장비 대여를 선택할 수 있습니다.",
        label: "이와타케 리프트권 보기 →",
      }}
    />
  );
}
