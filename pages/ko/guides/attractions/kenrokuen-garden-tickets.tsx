import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { vasaraKimonoKanazawa, shirakawagoGokayamaKanazawaBusTour } from "../../../../lib/klook-links";
import { kenrokuenGardenTicket, jrHokurikuAreaPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/kenrokuen-garden-tickets) as of 2026-12-01
// (task jtk-20261201-TR03): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// the prefecture's own page (shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html) on
// 28 Nov 2026; nothing is added. Title term: 겐로쿠엔 입장료 — the name and wording on
// visitkanazawa.jp/kr, gltjp.com/ko and the prefecture's own Korean leaflet (kr_kenrokuen.pdf).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/kenrokuen-garden-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const HOURS = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const TICKET_URL = klookFor(kenrokuenGardenTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoKenrokuenGardenTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="겐로쿠엔 입장료"
      title="겐로쿠엔 입장료 2026: 운영 시간, 무료 입장"
      description="겐로쿠엔 입장료는 성인 ¥320, 6~17세 ¥100입니다. 10월 중순부터 2월까지 8:00~17:00에 운영하고, 이른 아침 무료 입장과 무료 개원일이 있습니다."
      h1="겐로쿠엔 입장료 2026: 요금, 운영 시간, 무료 입장"
      subtitle="가나자와의 대표 정원인 겐로쿠엔의 입장료, 겨울 운영 시간, 이른 아침 무료 입장 시간과 무료 개원일을 정리했습니다."
      badges={[`${CHECKED} 확인`, "성인 ¥320", "연중무휴"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>겐로쿠엔 입장료는 성인(18세 이상) ¥320</strong>, 6~17세 ¥100입니다. 65세 이상은 나이를 확인할 수 있는 신분증을 제시하면 무료이고, 12월 31일~1월 3일 등 누구나 무료로 입장할 수 있는 날도 있습니다.
          </p>
          <p className={styles.bodyText}>
            10월 16일부터 2월 말까지는 매일 <strong>8:00~17:00</strong>(입장 마감 16:30)에 운영합니다. 이 기간에는 유료 입장 시간 전인 6:00부터 입구 두 곳을 통해 무료로 입장할 수도 있습니다. 클룩에서 입장권을 판매합니다. 겐로쿠엔 정보는 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "클룩에서 겐로쿠엔 티켓 보기 →" }}
      stats={[
        { label: "성인(18세 이상)", value: "¥320" },
        { label: "6~17세", value: "¥100" },
        { label: "겨울 운영 시간", value: "8:00~17:00" },
        { label: "이른 아침 입장", value: "무료" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 입장료가 저렴하므로 입장권을 미리 사 두는 가장 큰 장점은 매표소에서 줄을 서지 않아도 된다는 점입니다. 아침 일찍 방문하면 7:45 전에 정원을 무료로 관람할 수 있습니다.
        </>
      }
      sections={[
        {
          label: "요금",
          title: "겐로쿠엔 입장료는 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              단체 요금은 성인 ¥250, 어린이 ¥80입니다. 무료 개원일은 벚꽃 시즌 1주일, 햐쿠만고쿠 마쓰리, 8월 14~16일, 11월 3일, 12월 31일~1월 3일입니다. 시구레테이(時雨亭) 다실 이용료는 별도입니다.
            </p>
          ),
          table: {
            head: ["구분", "요금"],
            rows: [
              ["성인(18세 이상)", "¥320"],
              ["어린이(6~17세)", "¥100"],
              ["단체 성인", "¥250"],
              ["단체 어린이", "¥80"],
              ["65세 이상(신분증 제시)", "무료"],
            ],
            note: (
              <>
                공식 요금, {CHECKED} 확인.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 출처</a>.{" "}
                정해진 무료 개원일과 이른 아침 입장 시간에는 누구나 무료입니다. 클룩 입장권에는 클룩의 판매 가격이 적용됩니다.
              </>
            ),
          },
        },
        {
          label: "운영 시간과 입구",
          title: "겐로쿠엔 운영 시간은 어떻게 되나요?",
          body: (
            <p className={styles.bodyText}>
              10월 16일부터 2월 말까지는 8:00~17:00(입장 마감 16:30), 3월 1일부터 10월 15일까지는 7:00~18:00(입장 마감 17:30)이며 매일 운영합니다. 11월 1일부터 2월 말까지는 6:00~7:45(입장 마감 7:30)에 렌치몬(蓮池門) 입구와 즈이신자카(随身坂) 입구로만 무료 입장할 수 있습니다.{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>공식 운영 일정</a>.
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "클룩에서 겐로쿠엔 예매하기 →" }],
        },
      ]}
      sameDay={{
        heading: "함께 가기 좋은 곳: 가나자와와 시라카와고",
        intro: "겐로쿠엔은 가나자와 중심부에 있어서 아래 관광과 함께 즐기기 좋습니다.",
        tours: [
          withKlookLocale(vasaraKimonoKanazawa, LOCALE, {
            title: "VASARA 가나자와 기모노 렌털",
            desc: "가나자와성과 겐로쿠엔 근처에 매장이 있는 1일 기모노·유카타 렌털로, 기모노를 입은 채로 정원과 다실을 둘러볼 수 있습니다",
          }),
          withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
            title: "가나자와 출발 시라카와고, 고카야마, 히다다카야마 버스 투어",
            desc: "시라카와고와 다카야마 옛 거리와 고카야마 마을까지 둘러보는 가나자와 출발 투어입니다",
          }),
          withKlookLocale(jrHokurikuAreaPass, LOCALE, {
            title: "JR 호쿠리쿠 지역 패스(Hokuriku Area Pass, 4일)",
            desc: "4일 동안 쓰루가~구로베우나즈키온센 구간 호쿠리쿠 신칸센 자유석과 후쿠이, 이시카와, 도야마의 JR 노선을 이용할 수 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          여행 일정과 교통편은{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>가나자와 2일 일정(영어)</Link>과{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>도쿄에서 가나자와까지 열차로 가는 법(영어)</Link>을 참고하세요. 겨울 당일치기 여행이라면 버스로 갈 수 있는{" "}
          <Link href="/ko/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>시라카와고 겨울 야간 조명</Link>이 있고, 가나자와 출발{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>시라카와고·다카야마 당일 투어(영어)</Link>는 영어 가이드와 함께 8~10시간 동안 진행됩니다.{" "}
          <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>호쿠리쿠 지역 패스(Hokuriku Area Pass, 영어)</Link>로는 이 지역의 열차를 이용할 수 있습니다. 도쿄에서 가나자와를 거쳐 오사카까지 7일 동안 이동한다면{" "}
          <Link href="/ko/guides/transport/hokuriku-arch-pass" style={linkStyle}>호쿠리쿠 아치패스(JR 호쿠리쿠 아치 패스, ¥35,000)</Link>가 이득인지 비교해 보세요.
        </p>
      }
      faq={[
        {
          q: "겐로쿠엔 입장료는 얼마인가요?",
          a: `성인(18세 이상) ¥320, 6~17세 ¥100입니다. 65세 이상은 신분증을 제시하면 무료입니다. ${CHECKED} 확인.`,
        },
        {
          q: "겨울 운영 시간은 어떻게 되나요?",
          a: "10월 16일부터 2월 말까지 8:00~17:00이고, 입장 마감은 16:30입니다.",
        },
        {
          q: "무료로 들어갈 수 있나요?",
          a: "네. 이른 아침 무료 입장 시간(11월~2월 6:00~7:45, 렌치몬 입구와 즈이신자카 입구)과 12월 31일~1월 3일 같은 무료 개원일에는 입장료가 없습니다.",
        },
        {
          q: "매일 운영하나요?",
          a: "네. 정원은 연중무휴로 운영하며, 연말연시에는 시구레테이 다실만 쉽니다.",
        },
        {
          q: "통합 입장권이 있나요?",
          a: "네. 겐로쿠엔에서는 겐로쿠엔 플러스 원(兼六園プラスワン) 입장권 같은 통합 입장권을 안내하고 있습니다.",
        },
      ]}
      related={[
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "가나자와 2일 일정(영어)" },
        { href: "/guides/transport/tokyo-to-kanazawa", title: "도쿄에서 가나자와 가는 법(영어)" },
        { href: "/ko/guides/attractions/shirakawago-winter-light-up", title: "시라카와고 겨울 야간 조명" },
        { href: "/guides/transport/hokuriku-area-pass", title: "호쿠리쿠 지역 패스(Hokuriku Area Pass, 영어)" },
      ]}
      banner={{
        title: "가나자와의 명원 겐로쿠엔",
        desc: "겐로쿠엔 입장권입니다.",
        label: "겐로쿠엔 티켓 보기 →",
      }}
    />
  );
}
