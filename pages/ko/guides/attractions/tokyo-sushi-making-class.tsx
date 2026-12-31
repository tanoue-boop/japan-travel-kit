import Link from "next/link";
import SushiClassIntl, { TAMASUSHI_URL, X, checked, termsRead, type SushiClassCopy } from "../../../../components/SushiClassIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/attractions/tokyo-sushi-making-class (task jtk-20261231-TR02). The same
 * sections, tables, figures, check dates, source URL and Klook buttons as the English page; the layout
 * is components/SushiClassIntl.tsx.
 *
 * Title: "도쿄 스시 만들기 체험" — Korean booking sites call these classes 스시 만들기 체험 / 클래스
 * (myrealtrip "아사쿠사 스시 만들기 클래스", triptojapan ko, byfood ko "도쿄 스시 만들기 클래스") and
 * spell the market 츠키지; checked 30 Dec 2026.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tokyo-sushi-making-class";
const CHECKED = checked(LOCALE);
const EN = " (영어)";

const TITLE = "도쿄 스시 만들기 체험 2026: 츠키지·아사쿠사 클래스 예약";
const DESC =
  "도쿄 스시 만들기 체험: 츠키지·아사쿠사·신바시 등 1~3시간 클래스 7곳, 대부분 영어 진행. 다마스시 정가 ¥11,000~¥27,500.";

const copy: SushiClassCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["도쿄 스시 만들기 체험:", "예약처, 가격, 지역, 아이와 함께"],
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "도쿄 스시 만들기 체험" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle:
    "클룩의 스시 클래스 7개를 지역, 소요 시간, 언어, 아이 참여 가능 여부로 비교하고, 스시 전문점이 직접 공개한 가격표도 함께 정리했습니다.",
  badges: ["클룩 상품 페이지 확인", "운영사 공식 가격"],
  quick: {
    label: "핵심 요약",
    stats: [
      ["소요 시간", "1~3시간"],
      ["운영사 가격", "¥11,000~¥27,500"],
      ["지역", "츠키지, 아사쿠사, 신바시"],
    ],
    text: (
      <>
        <strong>도쿄 스시 만들기 체험</strong>은 클룩에서 츠키지, 아사쿠사, 신바시, 도쿄 타워 근처, 메구로, 네리마의 클래스를 예약할 수
        있습니다. 클래스는 1~3시간이며 90분짜리가 가장 많고, 신바시·츠키지·아사쿠사 클래스는 상품 페이지에 영어를 구사하는 직원이나 호스트가
        진행한다고 안내되어 있습니다. 스시 전문점이 직접 공개한 가격표를 보면 츠키지 다마스시(築地玉寿司)는 스탠더드 코스 1인{" "}
        <strong>¥11,000</strong>, 프리미엄 ¥16,500, 럭셔리 ¥27,500(세금 포함)입니다. 클룩 가격은 날짜에 따라 달라지므로 각 상품 페이지에서
        확인하세요. {CHECKED} 확인.
      </>
    ),
    ctaTsukiji: "츠키지 스시 클래스 →",
    ctaAsakusa: "아사쿠사 스시 클래스 →",
  },
  verdict: "결론",
  compare: {
    label: "비교",
    h2: "도쿄 스시 만들기 체험은 어디서 예약할까?",
    intro: (
      <>
        <strong>클룩에서, 적어도 6개 지역의 클래스를 예약할 수 있습니다.</strong> 아래는 {CHECKED}에 클룩에서 확인한 클래스이며, 지역,
        소요 시간, 언어는 각 상품 페이지에 적힌 내용입니다. 그날 머무를 지역에 맞춰 고르세요.
      </>
    ),
    headers: ["클래스", "지역", "소요 시간", "영어", "아이", "구성", "예약"],
    summary: [
      "시장 구경과 함께라면 → 츠키지",
      "가장 짧은 클래스 → 다마스시, 1시간",
      "영어 진행 명시 → 신바시, 츠키지, 아사쿠사",
      "아이와 함께라면 → 츠키지",
      "비건·할랄 → 도쿄 타워 근처",
      "모두 클룩에서 예약",
    ],
    rows: [
      {
        name: "도쿄 스시 만들기 체험(신바시)",
        area: "신바시",
        time: "1시간 30분",
        english: "있음: 영어를 구사하는 직원",
        kids: "상품 페이지 확인",
        format: "그룹 체험, 마키 + 데마리 스시 또는 마키 + 니기리",
      },
      {
        name: "츠키지 스시 만들기 클래스",
        area: "츠키지 장외시장",
        time: "1시간 30분",
        english: "있음: 전문 스시 셰프와 영어를 구사하는 진행자",
        kids: "가능: 아이 참여 환영",
        format: "시장에서 하는 그룹 클래스",
      },
      {
        name: "Sushi Making Tokyo(아사쿠사)",
        area: "아사쿠사(역에서 1분)",
        time: "1시간 40분",
        english: "있음: 영어를 구사하는 직원",
        kids: "상품 페이지 확인",
        format: "그룹 체험 또는 단독 체험, 롤 + 스시",
      },
      {
        name: "다마스시(프라이빗)",
        area: "아사쿠사",
        time: "1시간",
        english: "있음",
        kids: "상품 페이지 확인",
        format: "단독 그룹 체험, 수료증 포함",
      },
      {
        name: "도쿄 타워 근처 스시 만들기 클래스",
        area: "도쿄 타워 근처",
        time: "1시간 30분",
        english: "상품 페이지 확인",
        kids: "상품 페이지 확인",
        format: "니기리 + 캘리포니아 롤, 요청 시 비건·채식·할랄",
      },
      {
        name: "전문 셰프와 함께하는 스시 만들기",
        area: "메구로",
        time: "2시간",
        english: "상품 페이지 확인",
        kids: "상품 페이지 확인",
        format: "그룹 체험, 밥 짓기, 칼 다루기, 생와사비, 다마고야키",
      },
      {
        name: "도쿄 현지 가정의 주방에서 즐기는 스시 만들기",
        area: "네리마(현지 가정집)",
        time: "3시간",
        english: "상품 페이지 확인",
        kids: "상품 페이지 확인",
        format: "현지 가정의 주방, 레시피북 제공",
      },
    ],
    book: "클룩",
    note: (
      <>
        최종 확인일: {CHECKED}. 출처: 클룩 자체 검색 색인에 표시된 각 클래스의 상품 페이지(지역, 소요 시간, 언어, 구성). &ldquo;상품 페이지
        확인&rdquo;은 상품 페이지에 해당 내용이 적혀 있지 않다는 뜻입니다. 클룩 가격은 싣지 않았으니, 여행 날짜의 가격은 상품 페이지에서
        확인하세요.
      </>
    ),
  },
  sameDay: {
    heading: "클래스와 함께 예약하기",
    cards: [
      {
        kind: "클래스 · 츠키지",
        label: "츠키지 스시 만들기 클래스(90분)",
        cta: "츠키지 클래스 보기 →",
        why: "같은 날 아침 장외시장 구경과 함께하기 좋습니다. 상품 페이지에 아이 참여를 환영한다고 적혀 있습니다.",
      },
      {
        kind: "클래스 · 아사쿠사",
        label: "Sushi Making Tokyo(아사쿠사)",
        cta: "아사쿠사 클래스 보기 →",
        why: "아사쿠사역에서 1분 거리라 센소지 방문 전후에 넣기 좋습니다.",
      },
      {
        kind: "시장 투어",
        label: "츠키지 문화·음식 투어",
        cta: "츠키지 푸드 투어 보기 →",
        why: "스시를 만드는 대신 먹고 싶다면, 가이드와 장외시장을 걸으며 스시 가게에 들르는 투어입니다.",
      },
      {
        kind: "모바일 데이터",
        label: "클룩 일본 eSIM",
        cta: "클룩에서 eSIM 보기 →",
        why: "체험 장소는 지도로 안내되며, 예약 확인 바우처도 휴대폰으로 확인할 수 있습니다.",
      },
    ],
  },
  price: {
    label: "가격",
    h2: "도쿄 스시 클래스 가격은 얼마일까?",
    intro: (
      <>
        <strong>츠키지 다마스시의 공식 가격표 기준 1인 ¥11,000~¥27,500입니다.</strong> 1924년에 츠키지에서 창업한 스시 전문점 다마스시는
        체험 코스와 가격을 공개하고 있습니다. 스탠더드 코스는 니기리 스시 6개를 직접 만들고, 프리미엄 코스에는 생선 한 마리를 손질하는 시연과
        스시용 밥을 만드는 과정도 포함됩니다. 럭셔리 코스(2인부터)는 오모테산도 힐즈와 다카나와 게이트웨이의 매장에서 진행됩니다. 클룩
        클래스는 날짜마다 가격이 다르게 상품 페이지에 표시되므로 여기에는 클룩 가격을 싣지 않았습니다.
      </>
    ),
    headers: ["다마스시 코스", "가격(세금 포함)", "장소", "하는 것"],
    summary: [
      "¥11,000부터",
      "저렴한 두 코스는 츠키지 또는 긴자",
      "직접 만들어 보기만 원한다면 스탠더드, 생선 손질 과정도 보고 싶다면 프리미엄",
    ],
    rows: [
      {
        course: "스탠더드",
        price: "¥11,000",
        where: "하루미도리점(츠키지), Tsukiji Sushikuro, Ginza Inz",
        what: "니기리 스시 6개(참치, 연어, 연어알 군함말이 등), 생와사비, 다마고야키 시연",
      },
      {
        course: "프리미엄",
        price: "¥16,500",
        where: "하루미도리점(츠키지), Tsukiji Sushikuro, Ginza Inz",
        what: "스탠더드 + 생선 한 마리 손질 시연과 스시 밥 만들기",
      },
      {
        course: "럭셔리(2인부터)",
        price: "¥27,500",
        where: "Honten Jōru, 오모테산도 힐즈, 다카나와 게이트웨이",
        what: "제철 니기리와 데마키(손말이 초밥), 셰프의 칼 시연, 비교 시식",
      },
      { course: "럭셔리 + 코스 요리", price: "¥38,500", where: "Honten Jōru만", what: "90분, 코스 요리 포함" },
    ],
    note: (
      <>
        최종 확인일: {CHECKED}. <a href={TAMASUSHI_URL} {...X}>츠키지 다마스시 스시 체험</a>(1인, 세금 포함).
      </>
    ),
    cta: "도쿄의 모든 클래스 날짜 비교 →",
  },
  kids: {
    label: "아이·초보자",
    h2: "스시 클래스는 아이나 초보자도 참여할 수 있을까?",
    intro: (
      <>
        <strong>초보자는 참여할 수 있으며, 어린이의 참여 가능 여부는 상품 페이지에서 확인하세요.</strong> 여기의 모든 클래스는 스시를 만들어 본 적 없는 사람을
        대상으로 하며, 마지막에 직접 만든 스시를 먹습니다. 상품 페이지에 어린이 참여를 환영한다고 안내한 곳은 90분짜리 츠키지 장외시장 클래스뿐이고,
        다른 클래스는 연령 기준이 명시되어 있지 않으니 예약 전에 최소 연령을 확인하세요. 비건·채식·할랄 식단이 필요하다면 도쿄 타워 근처
        클래스가 요청을 받습니다. 일행이 스시를 직접 만들기보다 맛보고 싶다면{" "}
        <Link href="/guides/attractions/tsukiji-market-food-tour" hrefLang="en">츠키지 시장 푸드 투어{EN}</Link>로 시장을 걸어서 둘러볼 수 있고,
        라멘, 교자, 화과자를 만들고 싶다면{" "}
        <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en">도쿄 쿠킹 클래스{EN}</Link>를 보세요.
      </>
    ),
    note: <>최종 확인일: {CHECKED}. 클룩 상품 120548(아이 참여 환영), 154406(식단 요청).</>,
    ctaTsukiji: "츠키지 클래스(아이 참여 환영) →",
    ctaTower: "도쿄 타워 근처 클래스 →",
  },
  booking: {
    label: "예약",
    h2: "얼마나 미리 예약해야 할까?",
    intro: (
      <>
        <strong>여행 날짜가 확정되면 바로 예약하세요.</strong> 클래스별 정원은 주방 규모에 따라 제한되며, 예약 조건도
        엄격합니다. 클룩의 신바시 클래스는 예약 즉시 확정되며 취소할 수 없습니다. 츠키지 다마스시는 전날까지 인원
        변경과 취소가 가능하며, 그 이후에는 요금의 50%가 부과됩니다.
      </>
    ),
    headers: ["예약처", "확정", "취소"],
    rows: [
      ["결론", "여행 날짜가 확정되면 예약", "결제 전에 상품 페이지의 조건을 확인"],
      ["신바시 클래스(클룩)", "즉시 확정", `취소 불가(${termsRead(LOCALE)} 확인한 조건)`],
      ["츠키지 다마스시(공식 사이트)", "예약제", "전날까지 무료, 이후 50%"],
      ["기타 클룩 클래스", "각 상품 페이지에 표시", "결제 단계에서 각 상품 페이지에 표시"],
    ],
    note: (
      <>
        최종 확인일: {CHECKED}. <a href={TAMASUSHI_URL} {...X}>츠키지 다마스시 예약</a>. 신바시 클래스의 조건은{" "}
        <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en">도쿄 쿠킹 클래스 가이드{EN}</Link>를 작성할 때 확인한 내용입니다.
      </>
    ),
    ctaShinbashi: "신바시 스시 클래스 →",
    ctaTama: "다마스시 프라이빗 클래스 →",
  },
  faq: [
    {
      q: "도쿄에서 스시 만들기 체험은 어디서 예약할 수 있나요?",
      a: `클룩에서 츠키지, 아사쿠사, 신바시, 도쿄 타워 근처, 메구로, 네리마의 스시 만들기 클래스를 예약할 수 있습니다. 클래스는 1~3시간이며, 신바시·츠키지·아사쿠사 클래스는 상품 페이지에 영어를 구사하는 직원이나 호스트가 진행한다고 안내되어 있습니다. 스시 전문점이 직접 운영하는 체험도 있습니다. 츠키지 다마스시는 공식 사이트에서 스시 체험 예약을 받습니다. ${CHECKED}에 상품 페이지를 확인했습니다.`,
    },
    {
      q: "도쿄 스시 클래스 가격은 얼마인가요?",
      a: "츠키지 다마스시의 공식 가격표는 1인 기준 스탠더드 코스 ¥11,000, 프리미엄 ¥16,500, 럭셔리 ¥27,500(2인부터)이며 세금 포함입니다. 90분 코스 요리가 포함된 코스는 ¥38,500입니다. 클룩 가격은 날짜에 따라 달라지며 각 상품 페이지에 나와 있습니다.",
    },
    {
      q: "스시 클래스는 아이나 초보자도 참여할 수 있나요?",
      a: "초보자는 참여할 수 있습니다. 모든 클래스가 경험이 없는 사람을 대상으로 하며, 마지막에 직접 만든 스시를 먹습니다. 어린이의 참여 가능 여부는 각 상품 페이지에서 확인하세요. 90분짜리 츠키지 클래스는 어린이 참여를 환영한다고 안내되어 있지만, 다른 클래스는 상품 페이지에 연령 기준이 명시되어 있지 않으니 예약 전에 최소 연령을 확인하세요.",
    },
    {
      q: "도쿄 스시 클래스는 얼마나 미리 예약해야 하나요?",
      a: "여행 날짜가 확정되면 바로 예약하세요. 클룩의 신바시 클래스는 예약 즉시 확정되며 취소할 수 없습니다. 츠키지 다마스시는 전날까지 변경과 취소가 가능하며, 그 이후에는 요금의 50%가 부과됩니다.",
    },
    {
      q: "도쿄 스시 만들기 체험은 시간이 얼마나 걸리나요?",
      a: "1~3시간입니다. 아사쿠사 다마스시의 프라이빗 클래스는 1시간, 신바시와 츠키지 클래스는 1시간 30분, 아사쿠사의 Sushi Making Tokyo는 1시간 40분, 메구로의 셰프 클래스는 2시간, 네리마의 현지 가정 주방 클래스는 3시간입니다.",
    },
  ],
  related: [
    { href: "/guides/attractions/tokyo-cooking-class", title: "도쿄 쿠킹 클래스(2026): 스시와 라멘 만들기, 무엇을 하는지 (영어)" },
    { href: "/guides/attractions/tsukiji-market-food-tour", title: "츠키지 시장 푸드 투어(2026): 영업시간, 먹을거리, 투어 고르기 (영어)" },
    { href: "/guides/attractions/tokyo-food-tour", title: "도쿄 푸드·이자카야 투어(2026): 신주쿠 바 호핑과 먹을거리 (영어)" },
    { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 할 일(2026): 꼭 가 볼 곳과 가격 (영어)" },
    { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 일정(2026): 무엇을 어떤 순서로 예약할까 (영어)" },
    { href: "/ko/guides/attractions/tea-ceremony-japan", title: "도쿄 다도 체험 2026: 10곳 가격·시간 비교" },
    { href: "/guides/attractions/kyoto-cooking-class", title: "교토 쿠킹 클래스(2026): 스시, 라멘, 화과자 비교 (영어)" },
  ],
  banner: {
    title: "직접 만든 스시를 바로 먹어 보기",
    desc: "그날 일정이 있는 도쿄 지역의 클래스를 고르고, 여행 날짜가 확정되면 예약하세요.",
    ctaTsukiji: "츠키지 스시 클래스 →",
    ctaAll: "도쿄의 모든 클래스 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoSushiMakingClassPage({ updated }: { updated: PageUpdated }) {
  return <SushiClassIntl copy={copy} updated={updated} updatedLabel={monthLabel(updated.iso, LOCALE)} />;
}
