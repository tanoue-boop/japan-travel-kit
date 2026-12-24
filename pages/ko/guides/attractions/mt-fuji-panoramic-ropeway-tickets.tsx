import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { fujiQHighlandAdmission, kawaguchikoYamanakakoBusTour, klookEsim } from "../../../../lib/klook-links";
import { mtFujiPanoramicRopewayTicket, kawaguchikoMusicForestTicket, mtFujiMultiAttractionPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/mt-fuji-panoramic-ropeway-tickets) as of 2026-12-24 (task
// jtk-20261225-TR01): same answer, stats, verdict, six sections (closures, hours, price, views, passes, booking)
// with their tables and buttons, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Every figure and date is the English page's, read on mtfujiropeway.jp and the Fujikyu Mt. Fuji Pass page on
// 8 Dec 2026; nothing is added, and the 7–17 Dec 2026 closure is kept as the English page states it.
// Title terms: 후지산 파노라마 로프웨이, 가와구치코, 요금 (gltjp ko, japan.travel ko, livejapan ko). Mountain and
// shop names follow gltjp ko (덴조산, 다누키 찻집); the Kachi Kachi name is 카치카치야마 as the task gives it.
// Klook keeps aid=119070 (no spare ad id on 24 Dec 2026).
const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/mt-fuji-panoramic-ropeway-tickets";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://www.mtfujiropeway.jp/guide/index.html";
const TOP = "https://www.mtfujiropeway.jp/";
const FAQ = "https://www.mtfujiropeway.jp/faq/index.html";
const PASS = "https://bus.fujikyu.co.jp/otoku/mtpass/";
const ROPEWAY_URL = klookFor(mtFujiPanoramicRopewayTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

const bookCtas = [
  { href: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE), label: "클룩에서 도쿄 출발 가와구치코 당일 투어 보기 →" },
  { href: ROPEWAY_URL, label: "클룩에서 로프웨이 왕복 탑승권 보기 →" },
  { href: klookFor(mtFujiMultiAttractionPass.url, LOCALE), label: "클룩에서 Mt. Fuji Pass(버스·열차) 보기 →" },
  { href: klookFor(klookEsim.url, LOCALE), label: "클룩에서 일본 eSIM 보기 →" },
];

export default function KoMtFujiPanoramicRopewayTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="후지산 파노라마 로프웨이"
      title="후지산 파노라마 로프웨이 요금 2026: 가와구치코"
      description="가와구치코 후지산 파노라마 로프웨이 요금은 성인 왕복 ¥1,200, 편도 ¥800입니다. 2026년 12월 7~17일 휴무, 겨울 상행 마지막 운행 16:20."
      h1={<>후지산 파노라마 로프웨이 요금 2026: <br />가와구치코 운영 시간·휴무일</>}
      subtitle="가와구치코의 카치카치야마 로프웨이: 2026년 11월 1일부터 적용된 요금, 12월 점검 휴무, 겨울 마지막 운행 시간, Mt. Fuji Pass 적용 여부를 정리했습니다."
      badges={[`${CHECKED} 확인`, "2026년 12월 7~17일 휴무", "가와구치코"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            후지산 파노라마 로프웨이(富士山パノラマロープウェイ, 카치카치야마) 요금은 2026년 11월 1일부터{" "}
            <strong>성인 왕복 ¥1,200, 편도 ¥800</strong>(어린이 ¥600, ¥400)입니다.{" "}
            <strong>2026년 12월 7일부터 17일까지는 연례 점검으로 휴무</strong>이며, 12월 1일부터 2월 28일까지 상행 마지막 운행은 16:20, 하행 마지막 운행은 16:40입니다.
          </p>
          <p className={styles.bodyText}>
            점검 기간 외에는 연말연시를 포함해 매일 5~10분 간격으로 운행하며, 눈, 결빙, 강풍으로 운행이 늦어지거나 중단될 수 있습니다. 덴조산(카치카치야마)의 해발 1,075m 전망대까지 3분 걸립니다.{" "}
            {CHECKED}에 <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>공식 사이트</a>에서 확인했습니다.
          </p>
        </>
      }
      main={{ href: ROPEWAY_URL, label: "클룩에서 로프웨이 탑승권 확인하기 →" }}
      stats={[
        { label: "왕복(성인)", value: "¥1,200" },
        { label: "편도(성인)", value: "¥800" },
        { label: "휴무", value: "2026년 12월 7~17일" },
        { label: "겨울 상행 마지막 운행", value: "16:20" },
      ]}
      verdict={
        <>
          <strong>요약:</strong> 12월 18일부터는 맑은 날에 가서 16:20까지 상행 로프웨이를 타세요. Mt. Fuji Pass에는 로프웨이가 포함되지 않으므로 왕복 탑승권(¥1,200)이나 세트권을 구입하세요.
        </>
      }
      sections={[
        {
          label: "휴무",
          title: "후지산 파노라마 로프웨이는 12월에 휴무인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              네. 2026년 12월 7일부터 17일까지(예정, 11일간) 연례 점검과 설비 교체로 휴무하며, 정상의 찻집과 그네도 이용할 수 없습니다. 12월 18일에 운행을 재개하고 연말연시에도 운행합니다.
            </p>
          ),
          table: {
            head: ["날짜(2026-27 겨울)", "운행", "참고"],
            rows: [
              ["요약", "2026년 12월 7~17일만 휴무", "그 외에는 연말연시를 포함해 매일 운행"],
              ["2026년 12월 7일(월)~17일(목)", "휴무", "연례 점검과 설비 교체. 다누키 찻집, 고리야쿠 광장, 그네도 휴무"],
              ["2026년 12월 18일~2027년 2월 28일", "운행", "겨울 마지막 운행: 상행 16:20, 하행 16:40"],
              ["12월 31일~1월 3일", "운행", "연말연시 휴무 없음"],
              ["눈이나 결빙이 있는 날", "운행 시작 지연 또는 종일 운행 중단", "제설과 결빙 제거 작업을 먼저 합니다"],
              ["강풍, 낙뢰", "예고 없이 운행 중단", "걸어서 내려와야 할 수도 있습니다"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>공식 공지(mtfujiropeway.jp)</a>,{" "}
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>공식 FAQ</a>. 2026-27 겨울에 다른 휴무는 발표되지 않았습니다.
              </>
            ),
          },
        },
        {
          label: "운영 시간",
          title: "겨울에는 로프웨이가 몇 시까지 운행하나요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              12월 1일부터 2월 28일까지 상행 마지막 운행은 16:20, 하행 마지막 운행은 16:40이며, 그 외 기간에는 17:00, 17:20입니다. 운영사는 첫 운행 시간을 고정해 공개하지 않으며, 날씨가 나쁘면 마지막 운행이 앞당겨질 수 있습니다.
            </p>
          ),
          table: {
            head: ["기간", "상행 마지막 운행", "하행 마지막 운행"],
            rows: [
              ["요약: 12월~2월", "16:20", "16:40"],
              ["12월(2026년 12월 7~17일 제외)", "16:20", "16:40"],
              ["1월~2월", "16:20", "16:40"],
              ["3월~11월", "17:00", "17:20"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>공식 FAQ(mtfujiropeway.jp/faq/)</a>. 곤돌라는 5~10분 간격으로 운행하며 예약은 필요 없습니다. 운행 시작 시간은{" "}
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>공식 메인 페이지</a>에 게시됩니다.
              </>
            ),
          },
        },
        {
          label: "요금",
          title: "후지산 파노라마 로프웨이 요금은 얼마인가요?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026년 11월 1일부터 성인(중학생 이상) 왕복 ¥1,200, 초등학생 ¥600입니다. 유람선, 순환버스, 후지큐 철도와 묶은 세트권은 2일간 유효합니다.
            </p>
          ),
          table: {
            head: ["탑승권", "성인", "어린이"],
            rows: [
              ["요약: 왕복(대부분의 방문객)", "¥1,200", "¥600"],
              ["편도", "¥800", "¥400"],
              ["왕복, 장애인 할인", "¥600", "¥300"],
              ["소형견·중형견, 왕복", "¥600", "—"],
              ["로프웨이 & 크루즈 세트(2일)", "¥1,700", "¥850"],
              ["로프웨이 & 오이시 공원 셔틀 세트(2일, 온라인)", "¥2,500", "¥1,500"],
              ["후지큐 레일 & 로프 쿠폰(2일, 온라인)", "¥2,700", "¥1,350"],
              ["버스 포함 가와구치코 주유 패스(2일)", "¥3,300", "¥1,650"],
            ],
            note: (
              <>
                마지막 확인: {CHECKED}.{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>공식 요금(mtfujiropeway.jp/guide/)</a>. 매표소에서 카드, 교통 IC 카드, 위챗페이(WeChat Pay)를 사용할 수 있습니다. 클룩은 자체 가격으로 왕복 탑승권을 제공합니다.
              </>
            ),
          },
          ctas: bookCtas,
        },
        {
          label: "전망",
          title: "겨울에 정상에서 후지산이 보이나요?",
          body: (
            <p className={styles.bodyText}>
              겨울이 더 좋은 계절입니다. 운영사 FAQ에 따르면 겨울에는 비와 눈이 적어 후지산을 볼 수 있는 확률이 높아집니다. 해발 1,075m 전망대에서는 후지산과 가와구치코 전체가 내려다보이며, 맑은 날에는 미나미알프스도 보입니다. 서리가 내린 뒤에는 전망대와 계단이 얼어 있을 수 있고, 기온은 도쿄보다 2~3°C 정도 낮습니다. 올라가기 전에{" "}
              <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>공식 사이트의 4K 라이브 카메라</a>를 확인하세요.
            </p>
          ),
        },
        {
          label: "패스",
          title: "로프웨이는 Mt. Fuji Pass에 포함되나요?",
          body: (
            <>
              <p className={styles.bodyText}>
                아니요. <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass(영어)</Link>(성인 1일 ¥7,500, 2일 ¥10,200, 3일 ¥12,400)는 후지큐 버스와 열차에 사용할 수 있으며, 후지큐 안내 책자에 실린 20개 시설에 로프웨이는 없습니다. 로프웨이 자체의 세트권은 후지큐 레일 & 로프 쿠폰으로, 로프웨이 왕복과 후지큐 철도 2일 이용을 묶어 ¥2,700이며 온라인으로 구입할 수 있습니다.
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                마지막 확인: {CHECKED}.{" "}
                <a href={PASS} target="_blank" rel="noopener" style={srcStyle}>Mt. Fuji Pass 공식 페이지</a>와 안내 책자,{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>로프웨이 세트권</a>.
              </p>
            </>
          ),
        },
        {
          label: "예약",
          title: "투어, 탑승권, 패스 중 무엇을 예약해야 하나요?",
          body: (
            <p className={styles.bodyText}>
              예약은 필요 없습니다. 산기슭 역에서 줄을 서서 탑승권을 사면 됩니다. 미리 탑승권을 사 두면 매표소에 들르지 않아도 되는 정도입니다. 도쿄 출발 당일 투어는 버스와 호수 주변 명소를 한 번에 예약하고 싶은 사람에게 맞고, Mt. Fuji Pass는 2~3일 동안 후지고코(후지 5호) 주변을 버스로 다니는 사람에게 맞습니다. 가와구치코역에서 산기슭 역까지는 걸어서 또는 가와구치코 주유버스로 약 15분입니다.
            </p>
          ),
          ctas: bookCtas,
        },
      ]}
      sameDay={{
        heading: "같은 날 둘러볼 가와구치코 주변",
        intro: "오르골 미술관은 가와구치코 주유버스 노선에 있고, 후지큐 하이랜드도 같은 후지고코 지역에 있습니다.",
        tours: [
          withKlookLocale(kawaguchikoMusicForestTicket, LOCALE, {
            title: "가와구치코 오르골의 숲 미술관 입장권",
            desc: "가와구치코 호숫가의 오르골 미술관과 정원 입장권으로, 홀에서 오르간 연주를 들을 수 있습니다",
          }),
          withKlookLocale(fujiQHighlandAdmission, LOCALE, {
            title: "후지큐 하이랜드 입장 티켓",
            desc: "자유이용권 없이 입장만 하는 상품으로, 후지산 경치와 테마 구역이 목적일 때 고르세요",
          }),
          withKlookLocale(mtFujiMultiAttractionPass, LOCALE, {
            title: "Mt. Fuji Pass(1일, 2일, 3일)",
            desc: "외국인 전용 후지큐 패스로, 후지산 주변 버스와 열차를 이용하고 호숫가 명소의 입장과 할인을 받을 수 있습니다",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          하루 일정은 <Link href="/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>도쿄 출발 가와구치코 당일치기</Link>,{" "}
          <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>도쿄 출발 후지산 당일치기(영어)</Link>,{" "}
          <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass(영어)</Link>를 참고하세요. 1박을 한다면{" "}
          <Link href="/guides/attractions/mt-fuji-2-day-itinerary" hrefLang="en" style={linkStyle}>후지산 1박 2일 일정(영어)</Link>에서 1일째에 로프웨이와 오이시 공원을 함께 넣었고,{" "}
          <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>후지산이 보이는 가와구치코 료칸(영어)</Link>은 걸어서 또는 버스로 금방 갈 수 있습니다. 근처의 놀이기구는{" "}
          <Link href="/ko/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>후지큐 하이랜드 입장권</Link>을 참고하세요. 다른 곳에서 후지산을 보고 싶다면{" "}
          <Link href="/guides/attractions/mishima-skywalk-tickets" hrefLang="en" style={linkStyle}>미시마 스카이워크(영어)</Link>가 성인 ¥1,100부터이며 매일 문을 엽니다.
        </p>
      }
      faq={[
        {
          q: "후지산 파노라마 로프웨이는 12월에 휴무인가요?",
          a: `2026년 12월 7일부터 17일까지(예정)만 연례 점검과 설비 교체로 휴무합니다. 12월 18일에 운행을 재개하고 연말연시에도 운행하며, 12월 1일부터 2월 28일까지 상행 마지막 운행은 16:20입니다. ${CHECKED} 확인.`,
        },
        {
          q: "후지산 파노라마 로프웨이 요금은 얼마인가요?",
          a: `성인 왕복 ¥1,200, 편도 ¥800이고 어린이는 ¥600, ¥400입니다. 2026년 11월 1일부터 적용된 요금입니다. ${CHECKED} 확인.`,
        },
        {
          q: "로프웨이는 몇 시까지 운행하나요?",
          a: "12월 1일부터 2월 28일까지 상행 마지막 운행은 16:20, 하행 마지막 운행은 16:40이며, 3월부터 11월까지는 17:00, 17:20입니다. 날씨에 따라 마지막 운행이 앞당겨질 수 있습니다.",
        },
        {
          q: "겨울에 정상에서 후지산이 보이나요?",
          a: "겨울에 볼 수 있는 확률이 가장 높습니다. 운영사에 따르면 겨울에는 강수량이 적어 해발 1,075m 전망대에서 후지산이 보이는 날이 많습니다. 공식 사이트에서 전망대 라이브 카메라 영상을 볼 수 있습니다.",
        },
        {
          q: "로프웨이는 Mt. Fuji Pass에 포함되나요?",
          a: "아니요. Mt. Fuji Pass는 후지큐 버스와 열차에 사용할 수 있으며, 대상 시설에 로프웨이는 없습니다. 후지큐 레일 & 로프 쿠폰(¥2,700, 온라인)은 로프웨이 왕복과 후지큐 철도 2일 이용을 묶은 상품입니다.",
        },
      ]}
      related={[
        { href: "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "가와구치코 당일치기" },
        { href: "/guides/attractions/mt-fuji-2-day-itinerary", title: "후지산 1박 2일 일정(영어)" },
        { href: "/ko/guides/attractions/fuji-q-highland-tickets", title: "후지큐 하이랜드 입장권" },
        { href: "/guides/transport/mt-fuji-pass", title: "Mt. Fuji Pass(영어)" },
        { href: "/guides/attractions/kawaguchiko-music-forest-museum-tickets", title: "가와구치코 오르골의 숲 미술관(영어)" },
      ]}
      banner={{
        title: "카치카치야마에서 바라보는 후지산",
        desc: "후지산 파노라마 로프웨이 왕복 탑승권입니다.",
        label: "로프웨이 탑승권 보기 →",
      }}
    />
  );
}
