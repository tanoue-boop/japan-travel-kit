import Link from "next/link";
import TokyoTransportationIntl, {
  CHECKED,
  SOURCES,
  Src,
  linkStyle,
  strongLink,
  type TokyoTransportationCopy,
} from "../../../../components/TokyoTransportationIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";

/*
 * Korean edition of /guides/transport/tokyo-transportation (task jtk-20261215-TR02). Same sections,
 * tables, FAQ and Klook buttons as the English page, in the same order; every fare, date and source
 * is the English page's (JR East's 1 Aug 2025 fare release, tokyometro.jp, Toei Transportation, the
 * Tokyo Hire-Taxi Association). Nothing added, no first-hand claims. Layout:
 * components/TokyoTransportationIntl.tsx.
 * Title term: 도쿄 교통 총정리 (Naver / Google Korea), with 도쿄 지하철 패스 and 스이카 after it.
 * Line names as the Korean tokyo-subway-ticket page writes them (도쿄 메트로, 도에이 지하철).
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 * C01 (20 Dec 2026): GSC 28 days landed on "도쿄 교통비" (9.8th), "도쿄 교통", "보통 얼마정도 들어?", "도쿄 지하철 요금" with
 * 1 click, so the title leads with 도쿄 교통비 and the "하루 얼마?" question, and the first answer opens with the daily
 * cost, the cheapest subway ticket and the 24-hour pass. Read on tokyometro.jp by node fetch on 20 Dec 2026: ticket
 * 180 yen / IC 178 yen for 1–6 km (/en/ticket/regular/), Tokyo Subway Ticket 24 h 1,000 / 48 h 1,500 / 72 h 2,000
 * yen (/en/ticket/value/travel/). The English page is not touched (19 Dec C01). First title change for this page;
 * the check-i18n term for ko is now 도쿄 교통 (in 도쿄 교통비).
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/tokyo-transportation";
const LAST = dateLabel(CHECKED.last, LOCALE);
const BUS = dateLabel(CHECKED.bus, LOCALE);
const JR = dateLabel(CHECKED.jr, LOCALE);
const METRO = dateLabel(CHECKED.last, LOCALE);

const copy: TokyoTransportationCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교",
  h1: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교(JR, 스이카, 도쿄 서브웨이 티켓)",
  desc:
    "도쿄 교통비는 Suica로 하루 4회 약 ¥620~¥840. 지하철 1회 ¥180부터, 도쿄 서브웨이 티켓 24시간 ¥1,000·72시간 ¥2,000.",
  trail: [...TRAIL_BASE.ko, { label: "도쿄 교통비 2026" }],
  eyebrow: (u) => `${u} 업데이트`,
  heroSubtitle:
    "도쿄 여행 일정에 따라 지하철과 JR, 교통카드와 1일권 중 무엇을 이용하면 좋은지, 1회 요금과 하루 관광 교통비 기준으로 비교했습니다.",
  badges: (u) => [`${u} 업데이트`, "2026년 운임", "1회·하루·여행 전체 비용"],
  quick: {
    label: "결론부터",
    answer: (
      <>
        도쿄 교통비는 Suica나 PASMO 교통카드로 지하철과 JR을 4회 타면 <strong>하루 약 ¥620~¥840</strong>입니다. 지하철(도쿄
        메트로) 1회 요금은 <strong>¥180</strong>(교통카드 ¥178)부터, JR은 <strong>¥155</strong>부터이고, 지하철 무제한 패스인
        도쿄 서브웨이 티켓은 <strong>24시간 ¥1,000</strong>, 48시간 ¥1,500, 72시간 <strong>¥2,000</strong>(하루 ¥667)이지만
        JR은 탈 수 없습니다(tokyometro.jp, 2026년 12월 20일 확인). 지하철을 주로 타는 날에만 패스가 교통카드보다 저렴합니다.
        도에이 버스는 균일 <strong>¥210</strong>, 택시는 <strong>¥500</strong>부터입니다.
      </>
    ),
    stats: [
      ["결제 수단", "Suica / PASMO"],
      ["지하철 1회(최저)", "¥180 · IC ¥178"],
      ["도쿄 서브웨이 티켓", "24시간 ¥1,000 · 72시간 ¥2,000"],
      ["하루 4회 기준", "약 ¥620~¥840"],
    ],
    cta: "클룩에서 Suica 교통카드 보기 →",
    ctaSubway: "클룩에서 도쿄 서브웨이 티켓 보기 →",
  },
  perDay: {
    label: "예산",
    h2: "도쿄 교통비는 하루에 얼마나 드나요?",
    intro: (
      <>
        교통카드로 4회 타는 일반적인 관광 일정은 약 ¥620~¥840, 그런 날이 3일이면 약 ¥1,860~¥2,520입니다. 아래 금액은 다음 표의 1회 운임에 이용 횟수를 곱한 값이며, 패스는 도쿄 메트로와 도에이를 주로 타는 날에만 더 저렴합니다.
      </>
    ),
    table: {
      headers: ["하루 일정", "탈 때마다 결제(IC)", "더 저렴한 방법"],
      rows: [
        ["추천: 일반적인 관광 일정, 4회 이용", "약 ¥620~¥840", "탈 때마다 결제. 4회 모두 지하철이면 72시간 도쿄 서브웨이 티켓(하루 ¥667)"],
        ["이동이 적은 날: 2회", "약 ¥310~¥420", "탈 때마다 결제"],
        ["이동이 많은 날: 6회", "약 ¥930~¥1,250", "도쿄 메트로·도에이를 탄다면 도쿄 서브웨이 티켓"],
        ["4회씩 3일", "약 ¥1,860~¥2,520", "모두 도쿄 메트로·도에이라면 72시간 도쿄 서브웨이 티켓(¥2,000)"],
        ["JR(야마노테선) 위주", "1회 ¥155~¥209", "Suica 또는 PASMO. 서브웨이 티켓으로는 JR을 탈 수 없음"],
      ],
    },
    note: (
      <>
        최종 확인: {LAST}. 도쿄 서브웨이 티켓 가격은 <Src href={SOURCES.metroPasses}>tokyometro.jp</Src> 기준입니다. 공항
        이동은{" "}
        <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={strongLink}>
          도쿄 공항 이동 가이드(영어)
        </Link>
        에서 나리타와 하네다에서 도쿄까지 열차, 버스, 택시를 비교하고,{" "}
        <Link href="/guides/transport/tokyo-airport-limousine-bus" hrefLang="en" style={strongLink}>
          도쿄 공항 리무진버스(영어)
        </Link>
        에 버스 요금과 시간표가 모두 있습니다. 신칸센과 JR 패스는{" "}
        <Link href="/guides/transport" hrefLang="en" style={strongLink}>
          일본 교통 가이드(영어)
        </Link>
        에 전국 운임이 있고, 여행 전체 비용은{" "}
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={strongLink}>
          도쿄 여행 경비(영어)
        </Link>
        에서 정리했습니다.
      </>
    ),
  },
  fares: {
    label: "운임",
    h2: "도쿄 지하철 요금은 1회 얼마인가요?",
    intro: (
      <>
        도쿄 메트로는 1회 ¥180(교통카드 ¥178)부터이고, JR을 포함해 도쿄 중심부 대부분의 구간은 교통카드로 ¥155~¥209입니다. 운임은 거리에 따라 정해지며, 2026년 3월 14일부터 야마노테선
        안쪽의 JR 노선도 JR 동일본의 다른 간선과 같은 운임표를 씁니다.
      </>
    ),
    table: {
      headers: ["운영사", "거리", "성인 IC 운임", "성인 승차권"],
      rows: [
        ["중심부 대부분의 구간(어느 노선이든)", "약 10km까지", "¥155~¥209", "¥160~¥210"],
        ["JR 동일본(야마노테선, 주오선, 소부선)", "1~3km", "¥155", "¥160"],
        ["JR 동일본", "4~6km", "¥199", "¥200"],
        ["JR 동일본", "7~10km", "¥209", "¥210"],
        ["도쿄 메트로", "1~6km", "¥178", "¥180"],
        ["도쿄 메트로", "7~11km", "¥209", "¥210"],
        ["도쿄 메트로", "12~19km", "¥252", "¥260"],
      ],
    },
    note: (
      <>
        최종 확인: {LAST}(JR 동일본은 {JR}). JR 동일본 운임은{" "}
        <Src href={SOURCES.jrFares}>운임 개정 발표 자료</Src>(2026년 3월 14일 시행), 도쿄 메트로 운임은{" "}
        <Src href={SOURCES.metroFares}>tokyometro.jp</Src> 기준입니다. 도에이 지하철은 별도 운임을 적용합니다.
      </>
    ),
  },
  modes: {
    label: "이동 수단",
    h2: "도쿄에서 가장 저렴하게 이동하는 방법은?",
    intro: (
      <>
        교통카드 한 장으로 지하철과 JR 야마노테선을 타는 방법입니다. 이 두 가지로 처음 도쿄를 찾는 여행자가 주로 가는 지역에 모두 갈 수 있고, 1회 ¥155~¥252입니다. 가까운 지역은 걸어서 이동하면 교통비가 들지 않고, 버스는 ¥210, 택시는 ¥500부터라 막차 이후나 여러 명이
        함께 탈 때만 경제적입니다.
      </>
    ),
    table: {
      headers: ["이동 수단", "적합한 경우", "성인 요금"],
      rows: [
        ["추천: 지하철 + JR 야마노테선", "거의 모든 관광 일정", "IC 카드로 1회 ¥155~¥252. 4회 약 ¥620~¥840"],
        ["JR 동일본 열차(야마노테선, 주오선, 소부선)", "신주쿠, 시부야, 하라주쿠, 도쿄, 우에노, 아키하바라, 이케부쿠로 사이 이동", "IC 기준 ¥155(1~3km), ¥199(4~6km), ¥209(7~10km)"],
        ["도쿄 메트로 / 도에이 지하철", "아사쿠사, 긴자, 롯폰기, 오모테산도 등 야마노테선 밖의 지역", "도쿄 메트로 IC 기준 ¥178(1~6km), ¥209(7~11km), ¥252(12~19km)"],
        ["도에이 버스", "철도로 이동하기 어려운 짧은 구간, 앉아서 이동하고 싶을 때", "23구 안에서 균일 ¥210(IC 또는 현금)"],
        ["택시", "막차 이후, 짐이 많을 때, 3~4명이 함께 탈 때", "처음 1.0km ¥500, 이후 232m마다 ¥100. 22:00~05:00는 20% 할증"],
        ["도보", "가까운 지역 사이(예: 시부야~하라주쿠 1.2km)", "무료"],
      ],
    },
    note: (
      <>
        최종 확인: {LAST}. 도쿄 메트로 운임은 <Src href={SOURCES.metroFares}>tokyometro.jp</Src>, 도에이 버스 요금은{" "}
        <Src href={SOURCES.toeiBusFares}>kotsu.metro.tokyo.jp</Src>({BUS} 확인), 택시 요금(23구 상한 요금)은{" "}
        <Src href={SOURCES.taxiFares}>도쿄 하이어·택시 협회</Src>, JR 동일본 운임은{" "}
        <Src href={SOURCES.jrFares}>운임 개정 발표 자료</Src>({JR} 확인) 기준입니다.
      </>
    ),
    airport: (
      <>
        비행기로 도착하거나 출국하는 날의 공항 교통비는 따로 계산해야 합니다.{" "}
        <Link href="/guides/transport/tokyo-airport-transfer" hrefLang="en" style={strongLink}>
          도쿄 공항 이동 가이드(영어)
        </Link>
        에서 나리타와 하네다에서 시내까지 열차, 버스, 택시를 비교하며, 나리타에서 탈 열차는{" "}
        <Link href="/ko/guides/transport/skyliner-vs-nex" style={strongLink}>
          스카이라이너 vs 나리타 익스프레스 비교
        </Link>
        에서 정리했습니다.
      </>
    ),
  },
  lines: {
    label: "노선 개요",
    h2: "도쿄에서는 어떤 노선을 타게 되나요?",
    intro: (
      <>
        JR 동일본, 도쿄 메트로, 도에이 지하철의 세 가지입니다. 교통카드 한 장으로 세 운영사의 노선을 모두 탈 수 있으므로, 운영사가 달라서
        바뀌는 것은 운임뿐입니다.
      </>
    ),
    cards: [
      ["JR 노선(Japan Railways)", "JR 동일본이 야마노테선과 도쿄의 주요 노선 여러 개를 운영합니다. 탈 때마다 운임을 내며, 교통카드는 JR 전 노선에서 사용할 수 있고 도쿄에는 JR만 탈 수 있는 1일권이 없습니다."],
      ["도쿄 메트로(9개 노선)", "도쿄 중심부를 연결하는 주요 지하철로, 색으로 구분된 9개 노선이 있습니다. 시부야, 신주쿠, 아키하바라, 긴자, 롯폰기 등 주요 관광지 대부분에 갈 수 있고 교통카드를 사용할 수 있습니다."],
      ["도에이 지하철(4개 노선)", "도쿄도가 운영합니다. 아사쿠사선, 미타선, 신주쿠선, 오에도선 4개 노선이며 도쿄 메트로와는 운영 주체가 다르므로 서로 갈아타면 운임이 따로 계산됩니다."],
    ],
    after: (
      <>
        이 내용을 모두 외울 필요는 없습니다. 교통카드는 모든 운영사에서 사용할 수 있고 경로는 구글 지도가 자동으로 찾아 줍니다.
        개찰구를 통과하고 지도대로 이동한 뒤 다시 개찰구를 통과하면 됩니다. 지하에서도 지도를 보려면 모바일 데이터가 필요합니다.
        도쿄 메트로와 도에이의 모든 노선은 터널 안에서도 휴대폰 전파가 잡히며, 이를 이용하는 요금제는{" "}
        <Link href="/guides/esim/japan-esim-tokyo" hrefLang="en" style={linkStyle}>
          도쿄 eSIM 가이드(영어)
        </Link>
        에 있습니다. 한국 통신사 로밍과 7일 비용을 비교한 표는{" "}
        <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>
          일본 eSIM 추천
        </Link>
        에 있습니다.
      </>
    ),
  },
  yamanote: {
    label: "필수 노선",
    h2: "야마노테선이 가장 유용한 노선인 이유는?",
    paras: [
      <>
        야마노테선은 도쿄 중심부를 도는 초록색 JR 순환선입니다. 여행자에게 가장 유용한 노선이며, 도쿄 중심부를 순환하며 주요 관광지
        대부분을 연결합니다.
      </>,
      <>
        주요 역은 <strong>신주쿠</strong>(쇼핑, 나이트라이프), <strong>시부야</strong>(스크램블 교차로, 패션),{" "}
        <strong>하라주쿠</strong>(다케시타 거리, 메이지 신궁), <strong>에비스·오사키</strong>(조용한 식당가),{" "}
        <strong>시나가와</strong>(신칸센 환승), <strong>도쿄</strong>(도쿄역, 고쿄), <strong>우에노</strong>(박물관, 동물원,
        센소지 인근), <strong>아키하바라</strong>(전자제품, 애니메이션), <strong>이케부쿠로</strong>(쇼핑, 선샤인시티)입니다.
      </>,
      <>
        순환선이므로 어느 방향으로도 갈 수 있으니 정거장 수가 적은 방향을 고르세요. 낮에는 2~4분, 밤늦게는 5~10분 간격으로
        운행합니다. 막차는 자정 무렵이며, 그 이후에는 택시나 차량 호출 서비스만 이용할 수 있습니다.
      </>,
    ],
  },
  metro: {
    label: "지하철",
    h2: "도쿄 메트로와 도에이 지하철은 무엇이 다른가요?",
    paras: [
      <>
        도쿄 메트로는 도쿄 중심부와 동부를 잇는 9개 노선을 운영하며, 아시아에서 가장 오래된 지하철인 긴자선, 히비야선, 지요다선이
        여기에 속합니다. 도에이 지하철에는 4개 노선이 더 있으며, 그중 오에도선은 롯폰기, 신주쿠, 아사쿠사를 순환 형태로 연결합니다.
      </>,
      <>
        여행자에게 실제로 다른 점은 도쿄 메트로와 도에이가 운임표가 다른 별개의 회사이고, 더 저렴한 도쿄 메트로 24시간권으로는
        도에이 노선을 탈 수 없다는 점입니다. 교통카드는 어느 쪽이든 운임을 자동으로 계산합니다.
      </>,
    ],
  },
  bus: {
    label: "버스",
    h2: "도쿄에서는 언제 버스를 타면 좋을까요?",
    para: (
      <>
        열차 노선이 닿지 않는 구간이 있거나 앉아서 거리를 보며 이동하고 싶을 때입니다. 도에이 버스는 23구 안 어디서나 성인 균일{" "}
        <strong>¥210</strong>이며 교통카드나 현금으로 냅니다. 앞문으로 승차하면서 요금을 내고 뒷문으로 내립니다. 운전기사는
        동전과 ¥1,000 지폐만 받으므로 교통카드가 더 간편합니다. 버스는 도쿄의 도로 정체를 피할 수 없어 대부분의 관광지로 이동할 때는 열차가 더 빠릅니다.
      </>
    ),
    note: (
      <>
        최종 확인: {BUS}. 요금은 도쿄도 교통국의 <Src href={SOURCES.toeiBusFares}>일반 운임 페이지</Src>, 승하차와 결제 방법은{" "}
        <Src href={SOURCES.toeiBusHowto}>도에이 버스 이용 방법</Src> 페이지 기준입니다.
      </>
    ),
  },
  taxi: {
    label: "택시",
    h2: "도쿄 택시 요금은 얼마이고 언제 타면 좋을까요?",
    para: (
      <>
        도쿄 택시는 <strong>처음 1.0km ¥500</strong>부터이며, 이후 232m마다 ¥100, 시속 10km 이하로 달린 1분 25초마다 ¥100이
        추가됩니다. 22:00부터 05:00까지는 20% 할증됩니다. 이는 23구, 무사시노시, 미타카시의 상한 요금입니다. 막차 이후, 짐이 많을
        때, 또는 3~4명이 짧은 구간을 함께 타서 3~4명의 열차 운임 합계와 비슷할 때 택시를 타면 됩니다.
      </>
    ),
    note: (
      <>
        최종 확인: {LAST}. 요금은 <Src href={SOURCES.taxiFares}>도쿄 하이어·택시 협회 요금표</Src> 기준입니다.
      </>
    ),
  },
  ic: {
    label: "교통카드",
    h2: "도쿄에서 교통카드가 꼭 필요한가요?",
    para: (
      <>
        꼭 필요하지는 않지만, 역마다 운임을 계산할 필요가 없어집니다. 도쿄에서는 <strong>Suica</strong>와{" "}
        <strong>PASMO</strong>를 구분 없이 쓸 수 있고 JR, 지하철, 도에이 버스에서 모두 사용할 수 있으며, IC 운임이 더
        저렴합니다(JR 최단 구간 ¥155, 승차권은 ¥160). 어떤 카드를 살지, 보증금과 환불, 휴대폰 등록 여부는{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={linkStyle}>
          일본 교통카드 Suica vs PASMO 가이드
        </Link>
        에서 비교했습니다. 비접촉식 Visa나 Mastercard로도 도쿄 메트로와 도에이 개찰구는 통과할 수 있지만 JR 동일본 개찰구는
        통과할 수 없습니다. 교통수단별 이용 가능 여부는{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={linkStyle}>
          일본에서 비접촉식 카드를 쓸 수 있을까(영어)
        </Link>
        에 있습니다.
      </>
    ),
    cta: "클룩에서 Suica 교통카드 미리 구매하기 →",
  },
  routes: {
    label: "주요 구간",
    h2: "도쿄 주요 구간의 소요 시간과 요금은?",
    intro: (
      <>
        아래 구간은 모두 교통카드로 ¥260 미만입니다. 야마노테선의 짧은 JR 구간은 ¥155~¥199, 긴자선으로 도시를 가로지르는
        아사쿠사~시부야는 ¥252입니다.
      </>
    ),
    table: {
      headers: ["출발", "도착", "노선", "소요 시간", "요금(IC)"],
      rows: [
        ["시부야", "하라주쿠", "JR 야마노테선", "2분", "¥155"],
        ["신주쿠", "시부야", "JR 야마노테선", "5분", "¥199"],
        ["도쿄", "우에노", "JR 야마노테선", "8분", "¥199"],
        ["아사쿠사", "시부야", "도쿄 메트로 긴자선", "약 30분", "¥252"],
      ],
    },
    note: (
      <>
        각 구간 거리대의 성인 IC 운임이며, 종이 승차권은 ¥1~¥8 더 비쌉니다. 소요 시간은 일반적인 승차 시간입니다. 최종 확인:{" "}
        {LAST}. 운임은 위의 JR 동일본과 도쿄 메트로 자료 기준입니다.
      </>
    ),
  },
  stay: {
    heading: "이동이 편한 도쿄 숙소 지역",
    intro:
      "도쿄는 넓어서 호텔 위치에 따라 하루 중 열차에서 보내는 시간이 달라집니다. 야마노테선 역 주변이나 거기서 한두 정거장 떨어진 곳에 숙소를 잡는 것이 기본입니다. 순환선이 지나는 역 주변이면 갈아타지 않고 도시 곳곳에 갈 수 있으며, 그런 조건에 가장 잘 맞는 지역은 세 곳입니다.",
    areas: [
      ["신주쿠", "야마노테선 역이자 주오선, 오다큐선, 게이오선의 기점이어서 도쿄 서부 대부분에 한 번에 갈 수 있습니다."],
      ["도쿄역·마루노우치", "야마노테선 역이자 도카이도 신칸센과 도호쿠 신칸센의 출발역이어서, 도쿄 근교로 당일치기를 간다면 가장 편한 숙소 지역입니다."],
      ["우에노·아사쿠사", "우에노는 야마노테선 역이고 긴자선이 아사쿠사까지 이어지므로 센소지와 아키하바라가 몇 정거장 거리입니다."],
    ],
  },
  pass: {
    label: "1일권",
    h2: "도쿄에서 1일권을 사면 더 저렴할까요?",
    para: (
      <>
        지하철 위주로 다니는 날이 아니라면 대부분 그렇지 않습니다. 더 저렴한 경우가 많은 패스는{" "}
        <strong>72시간 도쿄 서브웨이 티켓 ¥2,000</strong>(하루 ¥667)입니다. 도쿄 메트로와 도에이 지하철을 무제한으로 탈 수
        있지만 야마노테선을 포함한 <strong>JR은 탈 수 없습니다</strong>. 24시간권(¥1,000)과 48시간권(¥1,500)은 하루에 더 많이
        타야 더 저렴하며, 23구 안의 JR도 탈 수 있는 도쿄 프리킷푸(¥1,720)가 교통카드보다 저렴한 경우는 드뭅니다. 패스별로 몇 회를
        타야 더 저렴한지, 구매처와 QR 코드 승차권 사용법은{" "}
        <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
          도쿄 서브웨이 티켓 가이드
        </Link>
        에 있습니다. 해안 지역으로 당일치기를 간다면{" "}
        <Link href="/guides/attractions/enoshima-kamakura-pass" hrefLang="en" style={linkStyle}>
          에노시마·가마쿠라 프리패스(영어)
        </Link>
        (신주쿠 출발 ¥1,640)가 확실히 더 저렴한 1일권입니다. 오다큐선 왕복과 가마쿠라, 에노시마까지의 에노덴을 모두 탈 수
        있습니다.
      </>
    ),
    note: (
      <>
        최종 확인: {LAST}. 성인 가격. 도쿄 서브웨이 티켓은 <Src href={SOURCES.metroPasses}>tokyometro.jp</Src>, 도쿄 프리킷푸는
        JR 동일본의 <Src href={SOURCES.jrPasses}>2026년 가격표</Src>({JR} 확인) 기준입니다.
      </>
    ),
    cta: "클룩에서 도쿄 서브웨이 티켓 예매하기 →",
  },
  tips: {
    label: "이용 팁",
    h2: "출퇴근 시간대와 열차 이용 실수를 피하려면?",
    items: [
      ["출퇴근 시간대 피하기", "도쿄의 열차는 아침 출근 시간(07:30~09:00)과 저녁 퇴근 시간(17:30~19:30)에 매우 붐빕니다. 일정에 여유가 있다면 09:30 이후에 호텔을 나서면 훨씬 편하게 이동할 수 있습니다."],
      ["여성 전용 차량", "도쿄의 열차 노선 대부분은 출퇴근 시간대(보통 평일 07:30~09:30)에 1~2칸을 여성 전용 차량으로 지정합니다. 승강장 바닥에 표시되어 있으므로 남성은 이 시간에 다른 칸에 타야 합니다."],
      ["조용히 이용하기", "도쿄의 열차 안은 조용합니다. 통화는 실례로 여겨지므로 전화를 해야 한다면 승강장에 내려서 하세요. 문 근처의 은회색 우선석에서는 휴대폰을 무음으로 설정해야 합니다."],
      ["경로 검색은 구글 지도로", "복잡한 도쿄 열차 노선에서는 구글 지도가 가장 믿을 만한 길찾기 도구입니다. 실시간 경로, 환승, 운임에 더해 출구까지 가장 빨리 가려면 몇 번째 칸에 타야 하는지도 알려 줍니다. Apple 지도와 Hyperdia도 유용합니다."],
    ],
  },
  faq: {
    heading: "도쿄 교통에 대해 자주 묻는 질문",
    items: [
      {
        q: "도쿄 교통비는 하루에 얼마나 드나요?",
        a: "교통카드로 열차를 4회 타는 일반적인 날은 약 ¥620~¥840, 6회 타는 날은 약 ¥930~¥1,250입니다. 지하철 1회는 ¥180(IC ¥178)부터이고, 도쿄 서브웨이 티켓은 24시간 ¥1,000, 72시간 ¥2,000(하루 ¥667)이지만 JR은 탈 수 없습니다(tokyometro.jp, 2026년 12월 20일 확인).",
      },
      {
        q: "도쿄에서 가장 저렴하게 이동하는 방법은?",
        a: "Suica나 PASMO 교통카드로 지하철과 JR 야마노테선을 타고, 가까운 지역 사이는 걷는 방법입니다. IC 운임이 더 저렴하고(JR 최단 구간 ¥155, 승차권은 ¥160), 같은 카드로 JR 동일본, 도쿄 메트로, 도에이 지하철, 도에이 버스를 모두 탈 수 있습니다. 버스는 균일 ¥210이며, 택시(¥500부터)는 막차 이후나 3~4명이 함께 탈 때만 경제적입니다.",
      },
      {
        q: "도쿄 지하철 요금은 1회 얼마인가요?",
        a: "중심부 대부분의 구간은 교통카드로 ¥155~¥209입니다. JR 동일본은 2026년 3월 14일부터 1~3km ¥155, 4~6km ¥199, 7~10km ¥209(종이 승차권은 ¥160 / ¥200 / ¥210)이고, 도쿄 메트로는 1~6km ¥178, 7~11km ¥209입니다. 운임은 jreast.co.jp와 tokyometro.jp 기준입니다.",
      },
      {
        q: "도쿄 택시 요금은 얼마인가요?",
        a: "처음 1.0km ¥500, 이후 232m마다 ¥100이며, 시속 10km 이하로 달린 1분 25초마다 ¥100이 추가됩니다. 22:00부터 05:00까지는 20% 할증됩니다. 도쿄 하이어·택시 협회 요금표에 있는 23구, 무사시노시, 미타카시의 상한 요금입니다.",
      },
      {
        q: "도쿄 서브웨이 티켓은 살 만한가요?",
        a: `대부분 지하철을 탄다면 보통 72시간권이 더 저렴합니다. 24시간 ¥1,000, 48시간 ¥1,500, 72시간 ¥2,000이고, 도쿄 메트로는 교통카드로 대부분 1회 ¥178~¥209입니다. JR은 탈 수 없으므로 야마노테선을 많이 타는 일정이라면 Suica가 더 저렴합니다. 가격은 tokyometro.jp에서 ${METRO}에 확인했으며, 몇 회부터 더 저렴한지는 도쿄 서브웨이 티켓 가이드에 있습니다.`,
      },
    ],
  },
  related: [
    { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가격 2026: 10월 1일부터 새 가격(7일권 ¥53,000)" },
    { href: "/ko/guides/transport/tokyo-wide-pass", title: "JR 도쿄 와이드 패스 2026: 가격 ¥16,000, 이용 범위, 살 만할까" },
    { href: "/guides/attractions/where-to-stay-in-tokyo", title: "도쿄 숙소 지역 추천(2026): 노선과 공항 기준 비교(영어)" },
    { href: "/guides/attractions/tokyo-5-day-itinerary", title: "도쿄 5일 일정(2026): 일자별 코스(영어)" },
    { href: "/guides/transport/tokyo-airport-limousine-bus", title: "도쿄 공항 리무진버스: 나리타·하네다 요금 2026(영어)" },
    { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
    { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
    { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "도쿄 출발 하코네 당일치기(2026): 시간별 일정, 비용, 투어(영어)" },
    { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
    { href: "/guides/transport/tokyo-airport-transfer", title: "도쿄 공항 이동 가이드(2026): 나리타·하네다에서 시내까지(영어)" },
    { href: "/guides/money/japan-travel-budget", title: "일본 여행 예산 2026: 도쿄 여행 경비와 물가(영어)" },
    { href: "/ko", title: "한국어 가이드 전체 보기 →" },
  ],
  banner: {
    title: "Suica 교통카드 미리 구매하기",
    desc: "도쿄역에서 줄을 서지 않아도 됩니다. 출발 전에 Suica를 준비해 두면 도착 후 바로 개찰구를 통과할 수 있습니다.",
    cta: "클룩에서 Suica 보기 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoTransportationPage({ updated }: { updated: PageUpdated }) {
  return <TokyoTransportationIntl copy={copy} updated={updated} />;
}
