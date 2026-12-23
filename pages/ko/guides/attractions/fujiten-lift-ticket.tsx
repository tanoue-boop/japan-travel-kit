import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  fujitenSnowFunOishiParkTour,
  kawaguchikoHotel,
  kawaguchikoPrivateDayTour,
  yetiSkiDayTrip,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { fujitenLiftTicket, mtFujiPanoramicRopewayTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/fujiten-lift-ticket) as of 2026-12-23 (task
// jtk-20261224-TR02): same answer, stats, verdict, four sections (price, entrance fee, opening, shuttle bus)
// with their tables, same-day cards, links, five FAQ, related cards and banner, in the same order. Every
// figure is the English page's, read from fujiten.net (and the Fujikyu shuttle page it links) on 16 Dec 2026
// (shuttle 5 Dec 2026); nothing is added. Title terms: 후지텐 스노우 리조트, 후지텐 스키장, 리프트권,
// 가와구치코 (livejapan ko, haveagood-holiday ko). Product names follow /ko/guides/attractions/tokyo-snow-day-trip.
// Klook keeps aid=119070 (no spare ad id on 23 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/fujiten-lift-ticket";
const CHECKED = dateLabel("2026-12-16", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-05", LOCALE);
const OFFICIAL = "https://www.fujiten.net/charges/";
const TOP_URL = "https://www.fujiten.net/";
const KIDS_URL = "https://www.fujiten.net/slopeguide/childrenisland/";
const VIEW_LIFT_URL = "https://www.fujiten.net/slopeguide/observation/";
const HOURS = "https://www.fujiten.net/access/";
const BUS_URL = "https://www.fujikanko-travel.jp/fujiten_bus/";
const TOUR_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const LIFT_URL = klookFor(fujitenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const mutedLink = { color: "var(--text-muted)" } as const;

const fujitenSameDayCards: KlookSameDayCard[] = [
  {
    kind: "투어",
    label: "후지산 경치와 함께하는 후지텐 & 오이시 공원 눈놀이 투어",
    why: "도쿄 출발 버스, 후지텐 눈놀이, 오이시 공원의 후지산 경치를 한 번에 예약합니다. 자동차나 셔틀버스 시간표를 신경 쓰지 않아도 됩니다.",
    ctaLabel: "후지텐 눈놀이 투어 확인 →",
    url: TOUR_URL,
  },
  {
    kind: "투어",
    label: "도쿄 출발 가와구치코 맞춤 프라이빗 당일 투어",
    why: "기사 겸 가이드와 함께 아래쪽 호수 지역을 도는 프라이빗 투어로, 원하는 시간에 후지텐을 일정에 넣을 수 있습니다.",
    ctaLabel: "가와구치코 프라이빗 투어 확인 →",
    url: klookFor(kawaguchikoPrivateDayTour.url, LOCALE),
  },
  {
    kind: "호텔",
    label: "가와구치코 호텔",
    why: "가와구치코 호숫가에 묵으면 아침 일찍 스키장에 갈 수 있습니다. 가와구치코역 셔틀버스는 9:50에 출발합니다.",
    ctaLabel: "가와구치코 호텔 확인 →",
    url: klookFor(kawaguchikoHotel.url, LOCALE),
  },
];

export default function KoFujitenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="후지텐 스노우 리조트 리프트권"
      title="후지텐 스노우 리조트 리프트권 2026-27: 가격·입장료·개장일"
      description="가와구치코 근처 후지텐 스노우 리조트(후지텐 스키장) 리프트권은 성인 1일권 평일 ¥5,800, 주말 ¥6,800입니다. 어린이 눈놀이장 입장료 ¥1,400, 12월 하순 개장 예정."
      h1={<>후지텐 스키장 리프트권 2026-27: <br />가격·입장료·개장일, 가와구치코 셔틀버스</>}
      subtitle="가와구치코 근처 후지산 스키장에서 하루를 보내는 데 드는 2026-27 시즌 요금을 평일, 주말, 야간으로 나누어 정리했습니다."
      badges={[`${CHECKED} 확인`, "평일 ¥5,800", "12월 하순 개장"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            후지텐 스노우 리조트(ふじてんスノーリゾート, Fujiten Snow Resort)의 2026-27 시즌{" "}
            <strong>성인 1일 리프트권은 평일 ¥5,800</strong>, 주말·공휴일과 연말연시 ¥6,800이며, 특정일 7일은 ¥7,300입니다. 여기에 나중에 돌려받는 IC 카드 보증금 ¥500이 더해집니다. 스키장 자체의 입장료는 없고,{" "}
            <strong>입장료</strong>가 있는 곳은 두 곳입니다. 어린이 눈놀이장 치빗코 아이 랜드는 <strong>¥1,400</strong>(1일권이 있으면 무료), 후지산 전망 리프트는 왕복 ¥3,300입니다. 후지텐은 2026년 12월 16일에{" "}
            <strong>2026년 12월 하순 스키장 개장 예정</strong>이라고 발표했으며, 시즌은 2027년 4월 초까지입니다.
          </p>
          <p className={styles.bodyText}>
            어린이(4세~초등학생) 1일권은 ¥4,000, ¥5,500입니다. 야간 스키(16:00~21:00)는 12월 26일부터 ¥3,000입니다. 가와구치코역 출발 셔틀버스는 왕복 ¥4,400입니다. 후지텐 스노우 리조트 정보는 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "클룩에서 도쿄 출발 후지텐 눈놀이 투어 예약하기 →" }}
      stats={[
        { label: "1일권, 평일", value: "¥5,800" },
        { label: "1일권, 주말", value: "¥6,800" },
        { label: "어린이 눈놀이장", value: "¥1,400" },
        { label: "개장", value: "2026년 12월 하순" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 가능하면 평일에 가세요. 1일권이 ¥1,000 저렴하고 주차장도 무료입니다. 주말에는 주차 요금이 차 1대당 ¥1,000입니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "후지텐 스노우 리조트 리프트권은 2026-27 시즌에 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026-27 시즌 현장 매표소 요금입니다. 어린이는 4세~초등학생, 시니어는 60세 이상이며, 3세 이하 유아는 보호자와 함께 무료로 리프트를 탈 수 있습니다. 특정일은 1월 9일, 10일과 2월 11일, 13일, 20일, 21일, 23일입니다.
            </p>
          ),
          table: {
            head: ["리프트권(성인)", "평일", "주말·연말연시", "특정일"],
            rows: [
              ["요약: 성인 1일권", "¥5,800", "¥6,800", "¥7,300"],
              ["1일권(9:00~16:30)", "¥5,800", "¥6,800", "¥7,300"],
              ["4시간권", "¥4,800", "¥5,800", "¥6,300"],
              ["슈퍼 1일권(야간 포함)", "—", "¥7,800", "¥8,300"],
              ["야간권(16:00~21:00)", "—", "¥3,000", "¥3,000"],
              ["1일권, 어린이", "¥4,000", "¥5,500", "¥6,000"],
              ["1일권, 60세 이상", "¥5,000", "¥6,300", "¥6,800"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>.{" "}
                모든 리프트권에 IC 카드 보증금 ¥500이 더해집니다.
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={LIFT_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  클룩에서 후지텐 리프트권 확인하기 →
                </KlookLink>
              </div>
              <KlookSameDayCards heading="후지텐과 같은 날: 투어, 프라이빗 투어, 호숫가 호텔" cards={fujitenSameDayCards} />
            </>
          ),
        },
        {
          label: "입장료",
          title: "후지텐 스노우 리조트 입장료는 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              후지텐 요금 페이지에는 스키장 자체의 입장료가 없습니다. 이용하는 리프트, 눈놀이장, 전망 리프트의 요금만 냅니다. 치빗코 아이 랜드(어린이용 썰매, 눈놀이, 초보자 슬로프)는 1인 ¥1,400이고, 1일권이 있으면 16:30까지 무료입니다. 스키를 타지 않는 방문객은 후지산 전망 리프트를 왕복 ¥3,300에 탈 수 있습니다.
            </p>
          ),
          table: {
            head: ["입장료", "요금", "참고"],
            rows: [
              ["요약: 치빗코 아이 랜드 눈놀이장", "1인 ¥1,400", "성인·어린이 같은 요금, 3세 이하 무료. 1일권, 슈퍼 1일권, 슈퍼 오후권, 시즌권이 있으면 무료"],
              ["후지산 전망 리프트·전망대", "왕복 ¥3,300", "성인·어린이 같은 요금, 3세 이하 무료. 티켓 판매 8:30~15:30, 마지막 상행 15:45. 특정일 7일은 운행하지 않음"],
              ["썰매 대여(치빗코 아이 랜드)", "¥1,000", "개인 썰매 사용 가능. 금속·나무 썰매는 불가"],
              ["주차장", "차 1대당 ¥1,000", "주말·공휴일과 12월 26일~1월 3일. 평일과 15:00 이후는 무료"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={KIDS_URL} target="_blank" rel="noopener" style={mutedLink}>{KIDS_URL}</a>,{" "}
                <a href={VIEW_LIFT_URL} target="_blank" rel="noopener" style={mutedLink}>{VIEW_LIFT_URL}</a>,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>. 4시간권과 1회권에는 치빗코 아이 랜드가 포함되지 않으며, 일반 리프트권으로는 전망 리프트를 왕복으로 탈 수 없습니다.
              </>
            ),
          },
          ctas: [{ href: TOUR_URL, label: "도쿄 출발 후지텐 눈놀이 투어 예약하기 →" }],
        },
        {
          label: "개장일",
          title: "후지텐 스노우 리조트는 2026-27 시즌에 언제 개장하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026년 12월 하순입니다. {CHECKED} 기준 후지텐 메인 페이지에는 2026-27 시즌을 12월 하순에 개장할 예정이라고 나와 있으며, 정확한 날짜는 아직 발표되지 않았습니다. 시즌은 2027년 4월 초에 끝납니다. 그전까지는 후지산 전망 리프트와 전망대만 운영합니다(12월 5일부터, 스키 불가). 리프트는 9:00~16:30에 운행합니다(특정일은 8:30부터).
            </p>
          ),
          table: {
            head: ["2026-27 시즌", "기간", "시간"],
            rows: [
              ["요약: 스키장 개장", "2026년 12월 하순(예정, 날짜 미발표)", "리프트 9:00~16:30"],
              ["전망 리프트·전망대만 운영", "2026년 12월 5일부터", "9:00~16:30"],
              ["야간 스키", "2026년 12월 26일~2027년 3월 7일: 토·일·공휴일, 12월 26~30일, 1월 2~3일(12월 31일, 1월 1일 제외)", "16:00~21:00"],
              ["특정일(8:30 시작)", "2027년 1월 9일, 10일, 2월 11일, 13일, 20일, 21일, 23일", "리프트 8:30~16:30"],
              ["시즌 종료", "2027년 4월 초", "—"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={TOP_URL} target="_blank" rel="noopener" style={mutedLink}>{TOP_URL}</a>,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>. 요금 페이지에는 아직 &quot;12월 중순&quot;으로 나와 있으며, 메인 페이지의 12월 하순 공지가 더 최근 정보입니다.
              </>
            ),
          },
        },
        {
          label: "셔틀버스",
          title: "가와구치코역에서 후지텐까지 가는 버스가 있나요?",
          stay22: "kawaguchikoStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              네. 후지텐{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>교통 안내 페이지</a>에 유료 셔틀버스가 안내되어 있습니다. 4세 이상은 모두 왕복 ¥4,400이고 편도 승차권은 없으며, 2026년 12월 25일부터 2027년 2월 28일까지 운행합니다. 주차장은 평일 무료, 주말·공휴일과 12월 26일~1월 3일에는 차 1대당 ¥1,000입니다. 셔틀버스는 가와구치코역에서 출발하므로 호숫가에 묵으면 첫 버스를 탈 수 있습니다.{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>
                후지산이 보이는 가와구치코 료칸 가이드(영어)
              </Link>
              에서 2인 석식·조식 포함 ¥28,600부터인 료칸 11곳을 비교했습니다.
            </p>
          ),
          table: {
            head: ["가와구치코역 셔틀버스", "요금", "시간"],
            rows: [
              ["요약: 왕복, 4세 이상", "¥4,400", "2026년 12월 25일~2027년 2월 28일"],
              ["가와구치코역 → 후지텐", "포함", "9:50, 11:15"],
              ["후지텐 → 가와구치코역", "포함", "15:45, 16:45"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={mutedLink}>{BUS_URL}</a>. 운행사는 소요 시간을 밝히지 않았습니다.
              </>
            ),
          },
          ctas: [{ href: LIFT_URL, label: "클룩에서 후지텐 리프트권 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "같은 날 둘러볼 후지산 주변",
        intro: "후지텐은 후지고코(후지 5호) 근처에 있어 같은 여행에서 함께 이용하기 좋습니다.",
        tours: [
          withKlookLocale(yetiSkiDayTrip, LOCALE, {
            title: "후지산 2합목 예티 스키 당일 여행",
            desc: "리프트권, 스키 장비, 도쿄 출발 버스를 한 번에 예약하는 상품으로, 그룹 스키 강습이 포함됩니다(스노보드 강습 없음)",
          }),
          withKlookLocale(mtFujiPanoramicRopewayTicket, LOCALE, {
            title: "후지산 파노라마 로프웨이 왕복 탑승권",
            desc: "가와구치코에서 가치가치야마 전망대까지 왕복하는 로프웨이로, 후지산 경치를 볼 수 있습니다",
          }),
          withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
            title: "도쿄 출발 가와구치코 맞춤 프라이빗 당일 투어",
            desc: "원하는 곳을 골라 가와구치코 북쪽 호숫가를 영어 가이드와 도는 프라이빗 당일 투어로, 버스 시간표에 맞추지 않아도 됩니다",
          }),
        ],
      }}
      links={
        <>
          <p className={styles.bodyText}>
            <strong>출발 전 확인:</strong> 일반 여행자 보험은 겨울 스포츠 보장을 추가하지 않으면 스노보드와 스키를 보장하지 않는 경우가 많고, 정해진 코스 밖에서 탄 경우를 제외하는 보험도 있습니다. 후지산 스키장에 가기 전에 가입한 보험을 확인하세요.{" "}
            <Link href="/ko/guides/money/japan-ski-travel-insurance" style={linkStyle}>일본 스키 여행자 보험</Link>을 참고하세요.
          </p>
          <p className={styles.bodyText}>
            아래쪽 호수 지역은 <Link href="/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>도쿄 출발 가와구치코 당일치기</Link>와{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>도쿄 출발 후지산 당일치기(영어)</Link>를 참고하세요. 다른 스키장은{" "}
            <Link href="/ko/guides/attractions/tokyo-snow-day-trip" style={linkStyle}>도쿄 근교 스키장 당일치기</Link>에서, 호수 주변 교통은{" "}
            <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass(영어)</Link>에서 확인하세요.
          </p>
        </>
      }
      faq={[
        {
          q: "후지텐 스노우 리조트 리프트권은 2026-27 시즌에 얼마인가요?",
          a: `2026-27 시즌 성인 1일권은 평일 ¥5,800, 주말·공휴일과 연말연시 ¥6,800, 특정일 7일은 ¥7,300이며, 나중에 돌려받는 IC 카드 보증금 ¥500이 더해집니다. ${CHECKED} 확인.`,
        },
        {
          q: "후지텐 스노우 리조트에 입장료가 있나요?",
          a: `스키장 자체의 입장료는 없습니다. 치빗코 아이 랜드 눈놀이장은 1인 ¥1,400(1일권이 있으면 무료, 3세 이하 무료), 후지산 전망 리프트는 왕복 ¥3,300입니다. ${CHECKED} 확인.`,
        },
        {
          q: "후지텐 스노우 리조트는 2026-27 시즌에 언제 개장하나요?",
          a: "후지텐은 2026년 12월 하순에 스키장을 개장하고 2027년 4월 초에 시즌을 마칠 예정입니다. 2026년 12월 16일 기준 정확한 날짜는 발표되지 않았습니다. 전망 리프트와 전망대는 12월 5일부터 운영하고 있습니다.",
        },
        {
          q: "후지텐 셔틀버스는 무료인가요?",
          a: `아니요. 가와구치코역 출발 셔틀버스는 4세 이상 모두 왕복 ¥4,400이며, 2026년 12월 25일부터 2027년 2월 28일까지 운행합니다. ${BUS_CHECKED} 확인.`,
        },
        {
          q: "야간 스키를 운영하나요?",
          a: "네. 2026년 12월 26일부터 2027년 3월 7일까지 주말과 공휴일, 그리고 12월 26~30일과 1월 2~3일에 16:00~21:00 운영합니다. 야간권은 ¥3,000입니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/tokyo-snow-day-trip", title: "도쿄 근교 스키장 당일치기" },
        { href: "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "가와구치코 당일치기" },
        { href: "/guides/attractions/mt-fuji-panoramic-ropeway-tickets", title: "후지산 파노라마 로프웨이(영어)" },
        { href: "/guides/attractions/karuizawa-prince-ski-lift-ticket", title: "가루이자와 프린스 리프트권(영어)" },
      ]}
      banner={{
        title: "후지산을 바라보며 스키를",
        desc: "도쿄 출발 버스와 오이시 공원의 후지산 경치가 포함된 후지텐 눈놀이 당일 투어입니다.",
        label: "후지텐 눈놀이 투어 보기 →",
      }}
    />
  );
}
