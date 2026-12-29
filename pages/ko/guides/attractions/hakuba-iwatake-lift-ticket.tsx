import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-21 (task
// jtk-20261221-F01): same answer, stats, verdict, five sections (new "cheapest by date" table first), three
// tables, same-day cards, links, five FAQ, related cards and banner, in the same order. Figures are the English
// page's: iwatake-mountain-resort.com/winter/rates re-read 21 Dec 2026 (prices unchanged; early bird ended
// 13 Dec), /news (opened 18 Dec for sightseeing only; slopes open in stages), /access and the Alpico
// Nagano-Hakuba timetable and fare PDFs. Title term: 하쿠바 이와타케 리프트권 (Naver / Google Korea).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NEWS = "https://iwatake-mountain-resort.com/news";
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
      description="하쿠바 이와타케 리프트권 2026-27: 12월 25일까지 1일 ¥5,500, 이후 온라인 ¥6,800·현장 ¥7,500. 3월 28일까지 영업, 얼리버드는 종료."
      h1={<>하쿠바 이와타케 리프트권 2026-27: <br />1일권과 온라인 예매 요금</>}
      subtitle="지금 하쿠바 이와타케에서 하루 스키를 타는 데 드는 요금, 날짜별로 가장 저렴한 리프트권, 지금 스키를 탈 수 있는지, 나가노에서 가는 버스를 정리했습니다."
      badges={[`${CHECKED} 확인`, "12월 25일까지 ¥5,500", "3월 28일까지 영업"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="iwatake" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>지금 살 수 있는 가장 저렴한 하쿠바 이와타케 1일권은 성인 ¥5,500</strong>으로, 2026년 12월 18~25일에 적용되는 시즌 초반 요금입니다(어린이 ¥2,800). 12월 26일부터는 <strong>온라인 사전 예매 시 ¥6,800</strong>, 현장 구매 시 ¥7,500(어린이 ¥3,900 / ¥4,300)이며, 2027년 3월 15~28일에는 다시 ¥5,500으로 내려갑니다. ¥5,700 얼리버드 1일권은 2026년 12월 13일에 판매가 종료되었습니다.
          </p>
          <p className={styles.bodyText}>
            2026-27 시즌은 2026년 12월 18일부터 2027년 3월 28일까지이지만, 12월 21일 현재는 관광객을 위한 시설(곤돌라, 전망, 액티비티)만 운영하고 있습니다. 눈이 쌓이는 상황에 따라 슬로프를 순차적으로 개방하며, 공식 사이트에서 공지합니다. 리프트권 구매 시 ¥1,000의 보증금이 추가되며, 리프트권을 반납하면 돌려받습니다. 클룩에서는 장비 대여 옵션이 있는 1일권을 제공합니다. 최종 확인: {CHECKED}(하쿠바 이와타케 공식 요금 페이지).
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 이와타케 리프트권 보기 →" }}
      stats={[
        { label: "1일권, 12월 18~25일", value: "¥5,500" },
        { label: "온라인 사전 예매(12월 26일부터)", value: "¥6,800" },
        { label: "현장 매표소", value: "¥7,500" },
        { label: "봄 시즌(3월 15~28일)", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 12월 25일까지는 ¥5,500 시즌 초반 1일권이 가장 저렴합니다. 12월 26일부터는 현장에서 ¥7,500을 내기보다 온라인으로 미리 예매하세요(¥6,800, 2일권이면 하루 ¥6,150).
        </>
      }
      sections={[
        {
          label: "날짜별 최저가",
          title: "내 일정에는 어떤 이와타케 리프트권이 가장 저렴한가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              스키를 타는 날짜에 따라 다릅니다. 시즌 초반과 봄 시즌 요금은 온라인 요금보다 저렴하고, 그 밖의 기간에는 온라인 예매 요금이 현장 구매 요금보다 저렴합니다.
            </p>
          ),
          table: {
            head: ["스키 날짜", "가장 저렴한 성인 1일권", "어린이", "현장 요금"],
            rows: [
              ["2026년 12월 18~25일", "시즌 초반 1일권 ¥5,500", "¥2,800", "현장 ¥7,500"],
              ["2026년 12월 26일~2027년 3월 14일", "온라인 사전 예매 ¥6,800(2일권 ¥12,300)", "¥3,900", "현장 ¥7,500"],
              ["2027년 3월 15~28일", "봄 시즌 1일권 ¥5,500", "¥2,800", "현장 ¥7,500"],
              ["얼리버드(2026년 12월 13일 종료)", "¥5,700 — 판매 종료", "¥3,600", "—"],
            ],
            note: (
              <>
                최종 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>iwatake-mountain-resort.com/winter/rates</a>.
              </>
            ),
          },
        },
        {
          label: "요금",
          title: "하쿠바 이와타케 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              성인 1일권은 현장 매표소에서 ¥7,500, 온라인 사전 예매로 ¥6,800입니다. 어린이 요금은 초등학생에게 적용되며, 60세 이상은 신분증을 제시해야 합니다. 성인 1명당 미취학 아동 1명은 무료로 리프트를 이용할 수 있습니다. 2일권은 연속된 이틀에 사용합니다. 겨울 시즌에는 리프트권 보증금 ¥1,000이 추가되며, 반납하면 돌려받습니다.
            </p>
          ),
          table: {
            head: ["리프트권", "성인", "초등학생(어린이)", "60세 이상"],
            rows: [
              ["1일권, 시즌 초반(12월 18~25일)·봄 시즌(3월 15~28일)", "¥5,500", "¥2,800", "¥5,500"],
              ["1일권, 온라인 사전 예매", "¥6,800", "¥3,900", "—"],
              ["1일권, 현장 매표소", "¥7,500", "¥4,300", "¥7,100"],
              ["반나절권(오전 또는 오후)", "¥7,000", "¥3,700", "¥6,500"],
              ["2일권(연속 이틀)", "¥13,200", "¥7,300", "¥12,100"],
              ["2일권, 온라인 사전 예매", "¥12,300", "¥6,800", "—"],
              ["얼리버드 1일권(2026년 12월 13일 종료)", "¥5,700", "¥3,600", "—"],
            ],
            note: (
              <>
                최종 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 자료 기준</a>.{" "}
                하쿠바 밸리 통합 리프트권(13세 이상 1일 ¥11,100)으로도 이와타케를 이용할 수 있습니다. 클룩에서는 장비 대여 옵션이 있는 1일권을 별도의 판매가로 구매할 수 있습니다.
              </>
            ),
          },
        },
        {
          label: "운영 현황",
          title: "하쿠바 이와타케에서 지금 스키를 탈 수 있나요?",
          body: (
            <p className={styles.bodyText}>
              2026년 12월 21일 현재는 아직 탈 수 없습니다. 겨울 시즌은 12월 18일에 시작했지만 슬로프에 눈이 부족해 관광객을 위한 시설(곤돌라, 전망, 액티비티)만 운영하고 있습니다. 스키장은 눈이 쌓이는 상황에 따라 슬로프를 순차적으로 개방하며, 변경 사항은 공식 뉴스 페이지에 공지합니다. 시즌은 2027년 3월 28일까지 예정되어 있습니다. 오전권은 개장부터 13:00까지, 오후권은 12:00부터 사용할 수 있습니다. 키즈 스키 데이(1월 17일, 2월 21일, 3월 21일)에는 어린이 1일권이 무료입니다.{" "}
              <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 안내</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 이와타케 리프트권 예매하기 →" }],
        },
        {
          label: "가는 방법",
          title: "하쿠바 이와타케까지 어떻게 가나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              나가노역에서 하쿠바로 가는 알피코 특급버스는 이와타케 곤돌라 앞에 정차합니다. 하쿠바 안에서는 12월 18일부터 3월 28일까지 스키장 이용객을 위한 무료 셔틀버스가 곤돌라 탑승장까지 운행합니다.{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>알피코 나가노~하쿠바 버스</a>. 신주쿠에서 출발하는 고속버스는 겨울에는 핫포까지 운행하며 이와타케에는 정차하지 않습니다. 스키장별 정류장과 모든 요금은{" "}
              <Link href="/ko/guides/transport/tokyo-to-hakuba" style={linkStyle}>도쿄에서 하쿠바 가는 법: 버스와 신칸센 비교</Link>에 정리했습니다.
            </p>
          ),
          table: {
            head: ["출발지", "경로", "시간", "요금(성인)"],
            rows: [
              ["나가노역(동쪽 출구)", "하쿠바 이와타케 마운틴 리조트행 알피코 특급버스", "8:05 → 9:40", "¥3,500"],
              ["나가노역(동쪽 출구)", "쓰가이케행 특급버스로 이와타케 신덴(료칸 지역)까지", "예: 8:25 → 9:45", "¥3,500"],
              ["하쿠바역·핫포", "이와타케 곤돌라 탑승장까지 무료 셔틀버스", "셔틀 시간표 참고", "무료"],
              ["바스타 신주쿠", "핫포 버스터미널까지 고속버스(이와타케 정류장은 봄~가을에만 정차)로 이동한 뒤 셔틀버스로 환승", "7:35 → 핫포 12:48", "¥6,400부터(겨울)"],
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
                이와타케 신덴의 료칸은 슬로프 기슭에 있고, 핫포와 하쿠바역 주변은 셔틀버스로 이동해야 하지만 식당이 더 많습니다. 지역별 숙소 정보는{" "}
                <Link href="/ko/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>하쿠바 숙박 지역 가이드</Link>를 참고하세요.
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
        intro: "이와타케는 하쿠바 밸리에서 핫포오네와 쓰가이케 사이에 있습니다.",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "Spicy 스키·스노보드 세트 렌털(나가노 하쿠바)",
            desc: "핫포, 이와타케, 쓰가이케, 에코랜드, 와다노의 Spicy 매장에서 받는 스키·스노보드 세트를 미리 예약합니다",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "나가노역~하쿠바 셔틀버스",
            desc: "나가노역 동쪽 출구에서 하쿠바 47, 핫포, 이와타케, 쓰가이케로 가는 SNOWLINER 버스로, 스키와 스노보드를 실을 수 있습니다",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "쓰가이케 고원 리프트권(장비 대여 선택)",
            desc: "하쿠바 밸리 북쪽 끝 쓰가이케 고원의 1일 리프트권으로, 장비와 스키복 대여를 선택할 수 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          하쿠바 밸리의 다른 스키장은 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>하쿠바 스키 투어(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>하쿠바 핫포오네 리프트권 요금</Link>,{" "}
          <Link href="/ko/guides/transport/tokyo-to-hakuba" style={linkStyle}>도쿄에서 하쿠바 가는 법</Link>을 보세요. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "하쿠바 이와타케 리프트권은 얼마인가요?",
          a: `성인 1일권은 2026년 12월 18~25일에 ¥5,500, 그 후에는 온라인 사전 예매 시 ¥6,800, 현장 구매 시 ¥7,500이며, 2027년 3월 15~28일에는 다시 ¥5,500입니다. 어린이 요금은 ¥2,800, ¥3,900 또는 ¥4,300입니다. ${CHECKED} 확인.`,
        },
        {
          q: "아직 이와타케 얼리버드 리프트권을 구매할 수 있나요?",
          a: "아니요. 얼리버드 1일권(성인 ¥5,700, 어린이 ¥3,600)은 2026년 12월 13일에 판매가 종료되었습니다. 지금 가장 저렴한 것은 12월 25일까지의 ¥5,500 시즌 초반 1일권이고, 그 후에는 온라인 사전 예매 ¥6,800입니다.",
        },
        {
          q: "하쿠바 이와타케에서 지금 스키를 탈 수 있나요?",
          a: "2026년 12월 21일 현재는 아직 탈 수 없습니다. 슬로프에 눈이 부족해 12월 18일부터 관광객을 위한 시설(곤돌라, 전망, 액티비티)만 운영하고 있으며, 눈이 쌓이는 상황에 따라 슬로프를 순차적으로 개방합니다. 시즌은 2027년 3월 28일까지 예정되어 있습니다.",
        },
        {
          q: "리프트권을 구매할 때 보증금을 내야 하나요?",
          a: "네, ¥1,000입니다. 겨울 시즌에 리프트권을 반납하면 돌려받습니다(오염되거나 손상된 리프트권은 제외).",
        },
        {
          q: "나가노역에서 하쿠바 이와타케까지 어떻게 가나요?",
          a: "나가노역 동쪽 출구에서 알피코 특급버스를 타세요. 8:05에 출발하는 버스는 하쿠바 이와타케 마운틴 리조트 정류장까지 운행하며 9:40에 도착하고, 요금은 ¥3,500입니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/hakuba-happo-one-lift-ticket", title: "하쿠바 핫포오네 리프트권 2026-27" },
        { href: "/ko/guides/attractions/tsugaike-kogen-lift-ticket", title: "쓰가이케 리프트권 요금" },
        { href: "/ko/guides/attractions/where-to-stay-in-hakuba", title: "하쿠바 숙소 추천 2026-27: 스키 지역별 위치와 가격" },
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
