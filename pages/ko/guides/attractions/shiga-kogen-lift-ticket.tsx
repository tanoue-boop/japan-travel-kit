import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "../../../../lib/klook-links-winter-honshu";
import { nozawaOnsenLiftTicket } from "../../../../lib/klook-links-a35";
import { shigaKogenLiftTicket, shigaKogenHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/shiga-kogen-lift-ticket) as of 2026-12-24 (task jtk-20261225-TR03):
// same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ, related cards and banner,
// in the same order. Every figure is the English page's (window and online prices re-read 19 Dec 2026 on
// shigakogen-ski.or.jp; Nagaden winter express timetable read 8 Dec 2026). Title terms: 시가고원 스키장 / 리프트권 /
// 가격 (princehotels.com/ko/ski/shiga_kogen); 야케비타이야마 follows princehotels.com/shiga/ko.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/shiga-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-19", LOCALE);
const OFFICIAL = "https://www.shigakogen-ski.or.jp/english/ticket/";
const ONLINE = "https://www.shigakogen-ski.or.jp/english/ticket/online.html";
const PURCHASE = "https://www.shigakogen-ski.or.jp/purchase/";
const ACCESS = "https://www.shigakogen-ski.or.jp/access/";
const BUS = "http://www.nagadenbus.co.jp/express/winter/shigakogen/";
const TRIPCOM = tripcomHotelListUrl("yamanouchi", "shiga-kogen-lift-ticket");
const TICKET_URL = klookFor(shigaKogenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function KoShigaKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="시가고원 스키장 리프트권"
      title="시가고원 스키장 리프트권 가격 2026-27: 1일 ¥9,500, 온라인 ¥8,500"
      description="시가고원 스키장 리프트권 가격 2026-27: 성인 1일권 현장 ¥9,500, 온라인 ¥8,500, 어린이 ¥4,000. 18개 스키장 공통권이며, 시즌 초와 봄 시즌은 ¥7,500입니다."
      h1={<>시가고원 스키장 리프트권 가격 2026-27: <br />현장 ¥9,500, 온라인 ¥8,500</>}
      subtitle="2026-27 시즌 시가고원에서 하루 스키를 타는 데 드는 현장·온라인 요금, 여러 날 리프트권과 시즌 초 요금, 구매처, 나가노에서 가는 방법을 정리했습니다."
      badges={[`${CHECKED} 확인`, "현장 ¥9,500", "온라인 ¥8,500", "스키장 18곳"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>시가고원(志賀高原, Shiga Kogen) 1일 리프트권은 성인 기준 현장 매표소에서 ¥9,500, 온라인으로 ¥8,500</strong>으로, 온라인이 ¥1,000 쌉니다. 초등학생 이하 어린이는 ¥4,000(온라인 ¥3,500), 13~18세 청소년은 ¥6,500(¥6,000), 60세 이상은 ¥8,000(¥7,500)입니다. 리프트권 한 장으로 시가고원 18개 스키장의 리프트와 곤돌라 45기를 모두 이용할 수 있습니다. 2026-27 시즌은 2026년 12월 5일부터 2027년 5월 5일까지이며, 리프트는 8:30~16:30에 운행합니다.
          </p>
          <p className={styles.bodyText}>
            온라인 리프트권은 asoview!, WAmazing, 공식 LINE 숍(CRAFT), 라쿠텐 트래블에서 제공하며, QR 코드로 SKIOSK 기계나 매표소에서 키 티켓을 받습니다. 12월 5~18일과 2027년 4월 1일~5월 5일에는 성인 1일권이 현장과 온라인 모두 ¥7,500입니다. 2~10일권은 연속된 날짜에 쓰지 않아도 됩니다. 시가고원 로프웨이 협회 공식 정보, {CHECKED} 확인.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 시가고원 리프트권 보기 →" }}
      stats={[
        { label: "1일권, 성인(현장)", value: "¥9,500" },
        { label: "1일권, 성인(온라인)", value: "¥8,500" },
        { label: "1일권, 어린이(현장)", value: "¥4,000" },
        { label: "시즌 초·봄 시즌", value: "¥7,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 온라인으로 예매하면 하루 ¥1,000을 아낄 수 있고, 리프트권 한 장으로 18개 스키장을 모두 이용할 수 있습니다. 일주일 머문다면 5일권(온라인 ¥40,500, 현장 ¥45,500)을 연속되지 않은 날짜에 나눠 쓸 수 있습니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "시가고원 리프트권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              전 스키장 공통권은 온라인이 현장보다 하루 ¥1,000 쌉니다. 청소년은 학생증이 있는 13~18세, 어린이는 12세 이하, 60세 이상은 신분증을 제시해야 합니다. 요금을 내는 성인 1명당 미취학 유아 1명은 무료로 리프트를 탈 수 있습니다. 키 티켓에는 보증금이 없으며, 보관해 두었다가 다음에 온라인으로 충전해 쓸 수 있습니다. 4시간권은 현장 매표소에서만 판매합니다.
            </p>
          ),
          table: {
            head: ["리프트권", "성인", "청소년", "어린이", "60세 이상"],
            rows: [
              ["최저 요금: 1일권, 온라인", "¥8,500", "¥6,000", "¥3,500", "¥7,500"],
              ["2일권, 온라인", "¥16,500", "¥11,500", "¥6,500", "¥14,500"],
              ["5일권, 온라인", "¥40,500", "¥28,000", "¥15,500", "¥35,500"],
              ["1일권, 현장", "¥9,500", "¥6,500", "¥4,000", "¥8,000"],
              ["2일권, 현장", "¥18,500", "¥12,500", "¥7,500", "¥15,500"],
              ["3일권, 현장", "¥27,500", "¥18,500", "¥11,000", "¥23,000"],
              ["5일권, 현장", "¥45,500", "¥30,500", "¥18,000", "¥38,000"],
              ["4시간권, 현장 전용", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
              ["1일권, 시즌 초·봄 시즌(현장 또는 온라인)", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>현장 요금</a>{" · "}
                <a href={ONLINE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>온라인 요금</a>{" · "}
                <a href={PURCHASE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>온라인 구매처</a>.{" "}
                클룩은 전 스키장 공통권을 자체 판매가로 제공합니다.
              </>
            ),
          },
        },
        {
          label: "시즌",
          title: "시가고원 스키 시즌은 언제인가요?",
          body: (
            <p className={styles.bodyText}>
              2026-27 시즌은 2026년 12월 5일부터 2027년 5월 5일까지입니다. 시즌 초 요금은 12월 5~18일, 봄 시즌 요금은 4월 1일~5월 5일에 적용되며, 두 리프트권 모두 연속된 날짜에만 사용할 수 있습니다. 리프트는 8:30~16:30에 운행하며, 날씨와 스키장에 따라 달라집니다. 키즈 스키 데이(12월 20일, 1월 17일, 2월 21일, 3월 21일, 4월 18일)에는 어린이 1일권이 무료입니다.{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>공식 리프트권 페이지</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 시가고원 리프트권 예매하기 →" }],
        },
        {
          label: "가는 방법",
          title: "시가고원까지 어떻게 가나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              호쿠리쿠 신칸센으로 나가노까지 간 뒤, 동쪽 출구에서 나가덴 급행버스를 타면 스키장까지 바로 갑니다. 이 버스는 겨울에 매일 운행하며, 승차 정류장은 나가노역 동쪽 출구 한 곳뿐입니다.{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>나가덴 버스 시간표</a>.
            </p>
          ),
          table: {
            head: ["출발지", "경로", "시간", "요금(성인)"],
            rows: [
              ["도쿄", "호쿠리쿠 신칸센으로 나가노까지", "1시간 19분", "JR 동일본에서 확인"],
              ["나가노역(동쪽 출구)", "나가덴 급행버스로 시가고원 야마노에키(山の駅)까지", "약 1시간 18분(9:10 → 10:28)", "¥3,000"],
              ["나가노역(동쪽 출구)", "같은 버스로 오쿠시가고원 호텔까지", "약 1시간 50분", "¥3,000"],
              ["나가노역", "나가덴 전철로 유다나카까지 간 뒤 노선버스", "유다나카에서 환승", "나가덴에서 확인"],
            ],
            note: (
              <>
                겨울 급행버스 시간표(2026년 12월 5일~2027년 4월 5일): 매일 9:10, 10:30, 11:15, 13:10, 13:20, 14:30, 17:05에 출발하며, 12월 19일부터 토요일에는 8:15 버스가 추가됩니다. 2026년 12월 8일 확인.{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 교통 안내 페이지</a>.
              </>
            ),
          },
        },
        {
          label: "숙소",
          title: "시가고원에 갈 때는 어디에 묵어야 하나요?",
          stay22: "shigaKogen",
          body: (
            <>
              <p className={styles.bodyText}>
                호텔은 야마노우치 마을의 슬로프 옆, 이치노세, 야케비타이야마(프린스 호텔), 오쿠시가고원, 하스이케 주변에 있습니다. 아래쪽의 유다나카와 시부 온천은 원숭이 공원에 더 가깝지만, 매일 버스로 스키장까지 올라가야 합니다.
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(shigaKogenHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  클룩에서 시가고원 호텔 보기 →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  트립닷컴에서 야마노우치 호텔 비교 →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "같은 여행에서: 원숭이 공원과 노자와 온천",
        intro: "지고쿠다니 원숭이 공원은 같은 길을 따라 시가고원 아래쪽에 있고, 노자와 온천은 북쪽에 있는 이웃 스키장입니다.",
        tours: [
          withKlookLocale(snowMonkeysZenkojiSakeNaganoTour, LOCALE, {
            title: "나가노 원숭이 공원, 젠코지, 사케 당일 투어",
            desc: "JR 패스로 신칸센을 타고 올라오는 여행자를 위한 나가노역 출발 가이드 투어입니다. 사철과 버스 환승 없이 원숭이, 젠코지, 사케 양조장을 둘러봅니다",
          }),
          withKlookLocale(snowMonkeySukiyakiTourTokyo, LOCALE, {
            title: "도쿄 출발 원숭이 공원 투어(소고기 스키야키 점심)",
            desc: "신주쿠에서 출발하는 12시간 버스 투어로 공원 입장료와 소고기 스키야키 점심이 포함됩니다. 가마쿠라노사토 눈집 방문은 1월 하순부터 2월 하순경까지만 운영합니다",
          }),
          withKlookLocale(nozawaOnsenLiftTicket, LOCALE, {
            title: "노자와 온천 스키장 1일 리프트권",
            desc: "나가노현 북부 노자와 온천 스키장의 1일 리프트권입니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          일정을 짤 때는 <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>일본 스키 여행 일정(영어)</Link>과{" "}
          <Link href="/guides/attractions/nagano-2-day-itinerary" hrefLang="en" style={linkStyle}>나가노 2일 일정(영어)</Link>을 보세요. 가는 길에 원숭이를 보려면{" "}
          <Link href="/ko/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>지고쿠다니 원숭이 공원 투어</Link>를, 이웃 스키장은{" "}
          <Link href="/guides/attractions/nozawa-onsen-lift-ticket" hrefLang="en" style={linkStyle}>노자와 온천 리프트권 요금(영어)</Link>을 보세요. 출발 전에는{" "}
          <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자보험</Link>도 확인하세요.
        </p>
      }
      faq={[
        {
          q: "2026-27 시가고원 리프트권은 얼마인가요?",
          a: `전 스키장 공통 1일권은 성인 기준 현장 ¥9,500, 온라인 ¥8,500입니다. 어린이는 ¥4,000(온라인 ¥3,500), 13~18세 청소년은 ¥6,500(¥6,000), 60세 이상은 ¥8,000(¥7,500)입니다. ${CHECKED} 확인.`,
        },
        {
          q: "시가고원 리프트권은 온라인으로 사는 게 더 싼가요?",
          a: "네, 성인은 하루 ¥1,000 쌉니다(¥9,500 대신 ¥8,500). asoview!, WAmazing, 공식 LINE 숍, 라쿠텐 트래블에서 제공하며, QR 코드로 SKIOSK나 매표소에서 키 티켓을 받습니다. 시즌 초와 봄 시즌 리프트권은 현장과 온라인 요금이 같습니다.",
        },
        {
          q: "리프트권 한 장으로 시가고원 전체를 이용할 수 있나요?",
          a: "네. 전 스키장 공통권으로 시가고원 18개 스키장의 리프트와 곤돌라 45기를 모두 이용할 수 있습니다.",
        },
        {
          q: "여러 날 리프트권은 연속된 날짜에 써야 하나요?",
          a: "아니요. 2~10일권은 2026-27 시즌 안에서 연속되지 않은 날짜에 사용할 수 있습니다. 다만 시즌 초와 봄 시즌 리프트권은 연속된 날짜에만 사용할 수 있습니다.",
        },
        {
          q: "나가노역에서 시가고원까지 어떻게 가나요?",
          a: "나가노역 동쪽 출구에서 나가덴 급행버스를 타세요. 시가고원 야마노에키까지 약 1시간 18분, 요금은 ¥3,000이며, 겨울에는 2026년 12월 5일부터 2027년 4월 5일까지 매일 운행합니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "노자와 온천 리프트권 요금(영어)" },
        { href: "/ko/guides/attractions/jigokudani-snow-monkey-tour", title: "지고쿠다니 원숭이 공원 투어" },
        { href: "/ko/guides/attractions/hakuba-iwatake-lift-ticket", title: "하쿠바 이와타케 리프트권 요금" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "일본 스키 여행 일정(영어)" },
      ]}
      banner={{
        title: "시가고원 18개 스키장을 모두 타기",
        desc: "전 스키장 공통권을 미리 예매하세요.",
        label: "시가고원 리프트권 보기 →",
      }}
    />
  );
}
