import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hirakataParkTicket, kyotoRailwayMuseumTicket, kidsPlazaOsakaTicket, nifrelTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hirakata-park-tickets) as of 2026-12-23
// (task jtk-20261224-TR01): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// hirakatapark.co.jp/information/calendar/ on 28 Nov 2026; nothing is added. Title terms: 히라카타 파크,
// 입장권, 프리패스 (keihan.co.jp/travel/kr, pelago ko, trazy ko). Keihan's Korean pages write
// 히라카타 파크, 게이한 전철 and 히라카타 공원(枚方公園)역, and 무제한 for unlimited use.
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hirakata-park-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.hirakatapark.co.jp/information/calendar/";
const HOURS = "https://www.hirakatapark.co.jp/information/calendar/";
const TICKET_URL = klookFor(hirakataParkTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoHirakataParkTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="히라카타 파크 입장권"
      title="히라카타 파크 입장권 2026: 프리패스 가격, 운영 시간"
      description="히라카타 파크(ひらかたパーク) 입장권은 온라인 ¥1,900, 프리패스 포함 성인 ¥5,300입니다. 12월 운영 시간, 휴원일, 게이한 전철로 가는 법을 정리했습니다."
      h1="히라카타 파크 입장권 2026: 프리패스 가격과 운영 시간"
      subtitle="오사카와 교토 사이 게이한 전철 노선에 있는 유원지입니다. 입장권과 프리패스 요금, 12월 운영 일정, 가는 방법을 정리했습니다."
      badges={[`${CHECKED} 확인`, "놀이기구 포함 ¥5,300", "게이한 전철"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            히라카타 파크(ひらかたパーク)는 입장권과 놀이기구 이용권을 따로 판매합니다. <strong>입장권과 프리패스(놀이기구 무제한 이용) 세트는 성인 ¥5,300</strong>(온라인 구매, 현장 구매 시 ¥5,400)이고, 입장권만 사면 온라인 ¥1,900, 현장 ¥2,000입니다. 초등학생은 프리패스 포함 ¥4,500, 2세 이상 미취학 아동은 ¥3,200입니다.
          </p>
          <p className={styles.bodyText}>
            겨울에는 매일 운영하지 않습니다. 2026년 12월에는 1~4일, 7~11일, 17일이 휴원일이고, 주말과 12월 19일부터는 10:00~20:00에 운영합니다. 파크는 게이한 전철 히라카타 공원(枚方公園)역 바로 옆에 있습니다. 클룩에서 입장권을 판매합니다. 히라카타 파크 정보는 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 히라카타 파크 티켓 보기 →" }}
      stats={[
        { label: "입장권 + 프리패스", value: "온라인 ¥5,300" },
        { label: "입장권만", value: "온라인 ¥1,900" },
        { label: "미취학 아동(2세 이상)", value: "프리패스 포함 ¥3,200" },
        { label: "가까운 역", value: "히라카타 공원역" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 놀이기구를 여러 번 탈 계획이라면 입장권과 프리패스 세트를 사세요. 12월에는 평일 휴원일이 많으므로 먼저 운영 일정을 확인하세요.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "히라카타 파크 입장권은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              온라인 요금은 아소뷰(Asoview)와 KKday에서 살 때의 요금이며, 현장 요금은 ¥100 더 비쌉니다. 성인은 중학생 이상, 미취학 아동은 2세부터 초등학교 입학 전까지입니다. 놀이기구를 타려면 프리패스나 1회 이용권이 필요합니다. 일루미네이션 개최일에는 16:00부터 이용하는 티켓(입장권과 야간 프리패스)이 온라인 ¥3,900, 현장 ¥4,300입니다.
            </p>
          ),
          table: {
            head: ["구분", "성인", "초등학생", "미취학 아동(2세 이상)"],
            rows: [
              ["입장권 + 프리패스(온라인)", "¥5,300", "¥4,500", "¥3,200"],
              ["입장권 + 프리패스(현장)", "¥5,400", "¥4,600", "¥3,300"],
              ["입장권만(온라인)", "¥1,900", "¥1,100", "¥1,100"],
              ["입장권만(현장)", "¥2,000", "¥1,200", "¥1,200"],
              ["입장권 + 윈터 카니발(온라인)", "¥2,600", "¥1,800", "¥1,800"],
            ],
            note: (
              <>
                공식 요금, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 출처</a>.{" "}
                클룩 입장권에는 클룩의 판매 가격이 적용되므로, 선택한 옵션에 프리패스가 포함되어 있는지 확인하세요.
              </>
            ),
          },
        },
        {
          label: "운영 시간과 가는 방법",
          title: "12월에는 언제 운영하고, 어떻게 가나요?",
          body: (
            <p className={styles.bodyText}>
              2026년 12월 휴원일은 1~4일, 7~11일, 17일입니다. 12월 5~6일, 12~13일, 19~23일, 26~30일은 10:00~20:00, 24일과 25일은 10:00~21:00, 14~16일, 18일, 31일은 10:00~17:00에 운영합니다. 2027년 1월 1일은 휴원일입니다. 파크는 오사카와 교토 사이를 달리는 게이한 전철의 히라카타 공원역 바로 옆에 있습니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 히라카타 파크 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 가기 좋은 곳: 게이한 전철 노선의 오사카와 교토",
        intro: "히라카타는 두 도시 사이에 있어서 교토나 오사카의 박물관을 같은 날 함께 둘러볼 수 있습니다.",
        tours: [
          withKlookLocale(kyotoRailwayMuseumTicket, LOCALE, {
            title: "교토 철도 박물관 입장권",
            desc: "교토역에서 한 정거장 떨어진 우메코지 공원 안에 있는 JR 서일본의 철도 박물관 입장권입니다",
          }),
          withKlookLocale(kidsPlazaOsakaTicket, LOCALE, {
            title: "키즈 플라자 오사카 입장권",
            desc: "오사카 오기마치에 있는 체험형 어린이 박물관 입장권입니다",
          }),
          withKlookLocale(nifrelTicket, LOCALE, {
            title: "니프렐(NIFREL) 전자 티켓",
            desc: "엑스포시티에 있는 가이유칸의 '살아 있는 박물관' 입장권으로, 물고기와 새, 포유류를 볼 수 있으며 입장 게이트에서 QR 코드를 스캔합니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          남은 여행 일정은{" "}
          <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>오사카 가볼 만한 곳(영어)</Link>,{" "}
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>오사카와 교토 3일 일정(영어)</Link>,{" "}
          <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>오사카 3일 일정(영어)</Link>을 참고하세요. 아이와 함께라면{" "}
          <Link href="/guides/attractions/kids-plaza-osaka-tickets" hrefLang="en" style={linkStyle}>키즈 플라자 오사카(영어)</Link>도 참고하세요.
        </p>
      }
      faq={[
        {
          q: "히라카타 파크 입장권은 얼마인가요?",
          a: `입장권과 프리패스 세트는 성인 기준 온라인 ¥5,300, 현장 ¥5,400입니다. 입장권만 사면 온라인 ¥1,900, 현장 ¥2,000입니다. ${CHECKED} 확인.`,
        },
        {
          q: "히라카타 파크는 매일 운영하나요?",
          a: "아니요. 2026년 12월에는 1~4일, 7~11일, 17일과 2027년 1월 1일이 휴원일입니다. 방문 전에 공식 운영 일정을 확인하세요.",
        },
        {
          q: "운영 시간은 어떻게 되나요?",
          a: "날짜에 따라 다릅니다. 12월 주말과 공휴일은 대부분 10:00~20:00, 일부 평일은 10:00~17:00, 2026년 12월 24일과 25일은 10:00~21:00입니다.",
        },
        {
          q: "히라카타 파크까지 어떻게 가나요?",
          a: "게이한 본선을 타고 히라카타 공원(枚方公園)역에서 내리면 됩니다. 파크는 역 바로 옆에 있습니다.",
        },
        {
          q: "어린이도 입장권이 필요한가요?",
          a: "네, 2세부터 필요합니다. 2세부터 초등학교 입학 전까지의 아동은 입장권과 프리패스 세트가 온라인 ¥3,200, 초등학생은 ¥4,500입니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/things-to-do-osaka", title: "오사카 가볼 만한 곳(영어)" },
        { href: "/guides/attractions/kids-plaza-osaka-tickets", title: "키즈 플라자 오사카 입장권(영어)" },
        { href: "/guides/attractions/kyoto-railway-museum-tickets", title: "교토 철도 박물관 입장권(영어)" },
        { href: "/guides/attractions/nifrel-osaka-tickets", title: "니프렐 오사카 입장권(영어)" },
      ]}
      banner={{
        title: "오사카와 교토 사이의 유원지",
        desc: "히라카타 파크 입장권입니다.",
        label: "히라카타 파크 티켓 보기 →",
      }}
    />
  );
}
