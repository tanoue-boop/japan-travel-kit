import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { yufuinBeppuNoMoriTour, kumamotoCastleTakachihoTour } from "../../../../lib/klook-links";
import { sunqPassKyushu, huisTenBoschTicket, gunkanjimaCruiseTour } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/sunq-pass) as of 2026-12-29 (task jtk-20261229-TR03): same
// answer, stats, two sections, price table, Stay22 map, same-day cards, links, five FAQ, related cards and
// banner, in the same order. Every figure is the English page's, read from sunqpass.jp on 28 Nov 2026;
// nothing is added (the Northern 2-day price stays unprinted, no Klook price). Title terms: 산큐패스 /
// SUNQ Pass / 전큐슈·북큐슈 / 가격 (waug, trvlogue, interpark). Klook keeps aid=119070 (no spare ad id on
// 29 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/sunq-pass";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.sunqpass.jp/en/about/";
const RESERVE = "https://www.sunqpass.jp/en/reserve/";
const PASS_URL = klookFor(sunqPassKyushu.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function KoSunqPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="산큐패스(SUNQ Pass)"
      title="산큐패스(SUNQ Pass) 2026 가격: 전큐슈·북큐슈·남큐슈 비교"
      description="산큐패스(SUNQ 패스) 2026 가격: 전큐슈 3일 ¥12,000, 4일 ¥15,000, 북큐슈 ¥10,000, 남큐슈 ¥8,500(디지털). 사용할 수 있는 노선과 구입 방법을 정리했습니다."
      h1={<>산큐패스(SUNQ Pass) 2026 가격: <br />전큐슈·북큐슈·남큐슈 비교</>}
      subtitle="큐슈와 시모노세키의 버스와 페리를 무제한으로 이용할 수 있는 패스입니다. 5가지 패스 종류, 디지털 패스와 종이 승차권의 가격, 사용할 수 없는 노선을 정리했습니다."
      badges={[`${CHECKED} 확인`, "¥8,500부터", "큐슈"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            산큐패스로는 큐슈 7개 현과 시모노세키 일대의 약 2,400개 노선(<strong>고속버스, 노선버스, 일부 페리</strong>)을 무제한으로 이용할 수 있습니다. 디지털 패스는 <strong>전큐슈 3일권 ¥12,000</strong>, 전큐슈 4일권 ¥15,000, 북큐슈 3일권 ¥10,000, 남큐슈 3일권 ¥8,500입니다. 종이 승차권은 ¥1,500~¥2,000 더 비쌉니다.
          </p>
          <p className={styles.bodyText}>
            디지털 3일권은 <strong>5일 중 원하는 3일</strong>(4일권은 7일 중 원하는 4일)에 사용할 수 있고, 종이 승차권은 연속된 날짜에 사용해야 합니다. 일부 고속버스 노선은 좌석 예약이 필요합니다. Klook에서도 산큐패스를 판매합니다. SUNQ PASS 운영위원회의 공식 안내를 {CHECKED}에 확인했습니다.
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "Klook에서 산큐패스 확인하기 →" }}
      stats={[
        { label: "전큐슈 3일(디지털)", value: "¥12,000" },
        { label: "전큐슈 4일(디지털)", value: "¥15,000" },
        { label: "북큐슈 3일(디지털)", value: "¥10,000" },
        { label: "남큐슈 3일(디지털)", value: "¥8,500" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 북큐슈 패스는 후쿠오카현, 나가사키현, 사가현, 오이타현, 구마모토현에서 사용할 수 있어 후쿠오카, 유후인, 벳푸, 나가사키를 여행하기에 충분합니다. 가고시마나 미야자키에도 간다면 전큐슈 패스를 선택하세요. 산큐패스는 버스용 패스이며 JR 열차에는 사용할 수 없습니다. 하카타에서 출발하는{" "}
          <Link href="/ko/guides/transport/yufuin-no-mori-train" style={linkStyle}>유후인노모리 열차</Link>를 타려면 JR 승차권이나 JR 레일 패스가 필요합니다. 나가사키의{" "}
          <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>군함도 투어(영어)</Link>는 따로 예약해야 합니다.
        </>
      }
      sections={[
        {
          label: "가격",
          title: "산큐패스 가격은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              디지털 패스는 스마트폰으로 구입할 수 있으며, 종이 승차권은 버스 회사 창구와 지정 여행사에서 구입할 수 있습니다. 북큐슈 패스와 전큐슈 패스는 야마구치현 시모노세키에서도 사용할 수 있습니다.
            </p>
          ),
          table: {
            head: ["패스", "디지털", "종이"],
            rows: [
              ["전큐슈+시모노세키 3일권", "¥12,000(5일 중 원하는 3일)", "¥14,000(연속 3일)"],
              ["전큐슈+시모노세키 4일권", "¥15,000(7일 중 원하는 4일)", "¥17,000(연속 4일)"],
              ["북큐슈+시모노세키 3일권", "¥10,000(5일 중 원하는 3일)", "¥12,000(연속 3일)"],
              ["남큐슈 3일권", "¥8,500(5일 중 원하는 3일)", "¥10,000(연속 3일)"],
            ],
            note: (
              <>
                SUNQ PASS{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>공식 사이트</a> 기준 가격(세금 포함). {CHECKED} 확인.
                북큐슈 2일권도 판매하며, 가격은 공식 사이트에서 확인하세요. Klook에서는 자체 판매 가격이 적용됩니다.
              </>
            ),
          },
        },
        {
          label: "이용 범위",
          title: "산큐패스는 어디에서 사용할 수 있나요?",
          stay22: "hakata",
          body: (
            <p className={styles.bodyText}>
              북큐슈 패스는 후쿠오카현, 사가현, 나가사키현, 오이타현, 구마모토현과 시모노세키에서, 남큐슈 패스는 구마모토현, 미야자키현, 가고시마현에서 사용할 수 있습니다. 구마모토현 내 일부 장거리 버스 노선의 정류장(히토요시, 야쓰시로, 야마토초)은 북큐슈 패스로는 이용할 수 없으며, 아소와 구로카와 온천을 경유하는 노선은 남큐슈 패스로 이용할 수 없습니다. 후쿠오카~나가토·하기 고속버스와 후쿠오카~가고시마 야간버스는 어떤 산큐패스로도 탈 수 없습니다. 일부 고속버스 노선은{" "}
              <a href={RESERVE} target="_blank" rel="noopener" style={linkStyle}>좌석 예약</a>이 필요합니다.
            </p>
          ),
          ctas: [{ href: PASS_URL, label: "Klook에서 산큐패스 구입하기 →" }],
        },
      ]}
      sameDay={{
        heading: "큐슈 여행 시 함께 예약하면 좋은 상품",
        intro: "북큐슈를 버스로 여행할 때 함께 예약하기 좋은 상품입니다.",
        tours: [
          withKlookLocale(huisTenBoschTicket, LOCALE, {
            title: "하우스텐보스 입장권(1일 패스포트)",
            desc: "나가사키 하우스텐보스에 입장해 하루 동안 어트랙션을 이용할 수 있으며, 입구에서 스마트폰에 표시된 티켓을 스캔해 입장합니다",
          }),
          withKlookLocale(gunkanjimaCruiseTour, LOCALE, {
            title: "나가사키 군함도 상륙 크루즈",
            desc: "나가사키 도키와 선착장에서 출발하는 상륙 크루즈로, 출항 전에 군함도 디지털 뮤지엄에서 탑승 수속을 합니다",
          }),
          withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
            title: "큐슈 당일 투어: 유후인노모리 열차, 유후인, 뇨이린지, 다자이후, 벳푸 지옥 온천 순례",
            desc: "후쿠오카에서 출발하는 10.5시간 단체 투어. 한 코스에는 우미지옥과 유후인노모리 열차가, 다른 코스에는 우미지옥과 가마도지옥 입장권이 포함됩니다",
          }),
          withKlookLocale(kumamotoCastleTakachihoTour, LOCALE, {
            title: "후쿠오카 출발 구마모토성, 조사이엔, 다카치호 협곡 당일 투어",
            desc: "후쿠오카에서 출발하는 10.5시간 투어로 중국어와 영어로 가이드가 안내합니다. Klook의 다른 언어 페이지에는 다카치호 철도와 아마노이와토 신사도 방문지로 안내되어 있으므로 포함 여부를 확인하세요",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          열차로 이동한다면{" "}
          <Link href="/ko/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR 큐슈 레일패스</Link>와 비교해 보세요. 이동 경로와 일정은{" "}
          <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>큐슈 5일 일정(영어)</Link>,{" "}
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>후쿠오카 2일 일정(영어)</Link>,{" "}
          <Link href="/ko/guides/attractions/yufuin-beppu-tour-from-fukuoka" style={linkStyle}>유후인·벳푸 당일 여행 가이드</Link>를 참고하세요.
          {" "}후쿠오카와 인근 지역을 하루 동안 여행한다면 <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass(영어)</Link>(¥2,500, 다자이후 포함 ¥2,800)와 <Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={linkStyle}>다자이후·야나가와 패스(영어)</Link>(야나가와 뱃놀이 포함 ¥3,620)를 비교해 보세요.
          {" "}오이타의 <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>산리오 하모니랜드(영어)</Link> 1일 패스포트는 ¥3,600 또는 ¥4,200이며, 12월에는 일부 수요일과 목요일에 휴무입니다.
        </p>
      }
      faq={[
        {
          q: "산큐패스 가격은 얼마인가요?",
          a: `디지털 패스는 전큐슈 3일권 ¥12,000 또는 4일권 ¥15,000, 북큐슈 3일권 ¥10,000, 남큐슈 3일권 ¥8,500입니다. 종이 승차권은 ¥1,500~¥2,000 더 비쌉니다. SUNQ PASS, ${CHECKED} 확인.`,
        },
        {
          q: "산큐패스로 열차도 탈 수 있나요?",
          a: "아니요. 고속버스, 노선버스, 일부 페리에 사용할 수 있습니다. JR 열차를 타려면 JR 큐슈 레일패스나 일반 승차권이 필요합니다.",
        },
        {
          q: "디지털 산큐패스와 종이 승차권은 어떤 차이가 있나요?",
          a: "디지털 3일권은 처음 사용한 날부터 5일 중 원하는 3일(4일권은 7일 중 원하는 4일)에 사용할 수 있고 가격도 더 저렴합니다. 종이 승차권은 연속된 날짜에 사용해야 합니다.",
        },
        {
          q: "산큐패스로 버스를 탈 때 좌석을 예약해야 하나요?",
          a: "일부 고속버스 노선에 한해 좌석 예약이 필요합니다. 산큐패스 사이트에서 해당 노선의 온라인 좌석 예약 서비스로 이동할 수 있습니다.",
        },
        {
          q: "산큐패스로 이용할 수 없는 버스 노선은?",
          a: "후쿠오카~나가토·하기 고속버스와 후쿠오카~가고시마 야간버스는 어떤 산큐패스로도 탈 수 없습니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/transport/jr-kyushu-rail-pass", title: "JR 큐슈 레일패스 2026: 전큐슈·북큐슈·남큐슈 가격" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "큐슈 5일 일정(영어)" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "후쿠오카 2일 일정(영어)" },
        { href: "/ko/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "후쿠오카 출발 유후인 벳푸 투어 2026: 시간·가격·열차" },
      ]}
      banner={{
        title: "버스로 떠나는 큐슈 여행",
        desc: "산큐패스로 큐슈 전역의 고속버스와 노선버스를 무제한으로 이용할 수 있습니다.",
        label: "산큐패스 보기 →",
      }}
    />
  );
}
