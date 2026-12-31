import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import SamuraiNinjaIntl, { L, MUSEUM_BASIC, X, checked, reread, teaChecked, type SamuraiNinjaCopy } from "../../../../components/SamuraiNinjaIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { skytreeTicket, tokyoSightseeingBusTour, tokyoSubwayTicket } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/attractions/samurai-ninja-experience-tokyo (task jtk-20261231-TR01). The
 * same sections, tables, figures, check dates, source URLs and Klook / GetYourGuide buttons as the
 * English page; the layout is components/SamuraiNinjaIntl.tsx.
 *
 * Title: "도쿄 사무라이 체험" with "닌자 체험" — the museum's own Korean pages (mai-ko.com ?locale=ko:
 * "사무라이 닌자 박물관 도쿄", "도쿄의 닌자 체험", "수리검 던지기") and Korean booking sites (myrealtrip,
 * triptojapan ko) use these words; checked 30 Dec 2026.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/samurai-ninja-experience-tokyo";
const CHECKED = checked(LOCALE);
const EN = " (영어)";

const TITLE = "도쿄 사무라이 체험 2026: 닌자 체험 가격과 예약";
const DESC =
  "도쿄 사무라이 체험: 아사쿠사 박물관 60분 ¥3,000(3세부터), 닌자 체험 ¥5,700, 검술 레슨 ¥9,000~¥14,000과 예약처.";

const copy: SamuraiNinjaCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["도쿄 사무라이 체험·닌자 체험 2026:", "가격, 소요 시간, 어떤 체험을 예약할까"],
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "도쿄 사무라이 체험" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle:
    "도쿄의 7가지 체험을 가격, 소요 시간, 최소 나이, 영어 안내 여부로 비교하고, 가족 여행, 검술 레슨, 영화 같은 검술 액션 중 원하는 것에 따라 어떤 체험을 예약할지 정리했습니다.",
  badges: ["공식 가격", "만 3세부터"],
  quick: {
    label: "핵심 요약",
    text: (
      <>
        가장 저렴한 <strong>도쿄 사무라이 체험</strong>은 아사쿠사에 있는 사무라이 닌자 박물관의 60분 일반 입장권으로{" "}
        <strong>¥3,000</strong>입니다. 영어 가이드 투어, 수리검 던지기, 갑옷 사진 촬영이 포함되며 만 3세부터 참여할 수 있습니다.{" "}
        <strong>¥5,700~¥14,000</strong>이면 같은 박물관에서 제공하는 2시간짜리 닌자 체험, 검술 수업, 3시간짜리 사무라이·닌자 패키지를 예약할 수 있습니다.
        예약은 박물관 공식 사이트, 클룩, GetYourGuide에서 할 수 있습니다. 센다가야의 SAMURAI&apos;ve는 60분 무대 검술 액션(다테) 클래스를 성인 1인
        ¥11,000에 운영합니다. 어린이는 박물관은 만 3세부터, 검술 도장은 만 6세부터, 3시간 패키지는 만 10세부터 참여할 수 있습니다. 가격은 각 운영사
        기준이며 {CHECKED}에 확인했습니다.
      </>
    ),
    stats: [
      ["가장 저렴한 체험", "¥3,000 · 약 60분"],
      ["검술 레슨", "¥9,000부터"],
      ["최소 나이", "만 3세(도장은 만 6세)"],
      ["장소", "아사쿠사 · 센다가야"],
    ],
    cta: "클룩에서 사무라이 닌자 박물관 날짜 확인 →",
  },
  compare: {
    label: "비교",
    h2: "도쿄 사무라이·닌자 체험 가격은 얼마일까?",
    intro: (
      <>
        박물관 1시간 ¥3,000부터 검술과 닌자 훈련 3시간 ¥14,000까지입니다. 가격 차이는 대부분 검술 체험에 할애하는 시간에서 비롯됩니다. 저렴한 입장권은
        직접 참여하는 체험이 포함된 투어이고, 고가 상품은 하카마를 입고 진행하는 수업입니다.
      </>
    ),
    headers: ["체험", "종류", "성인 가격", "소요 시간", "최소 나이", "영어", "장소"],
    rows: [
      {
        name: "처음이라면: 사무라이 닌자 박물관 일반 입장권",
        kind: "박물관 + 수리검 + 갑옷 사진",
        price: "¥3,000",
        time: "약 60분(45~60분)",
        age: "체험은 만 3세부터, 3세 미만 무료",
        english: "영어 가이드 그룹 투어",
        where: "니시아사쿠사(다와라마치역에서 2분)",
      },
      {
        name: "닌자 체험(가족·어린이 대상)",
        kind: "닌자 · 수리검 · 후키야(입으로 불어 쏘는 화살)",
        price: "¥5,700",
        time: "투어 포함 약 120분",
        age: "만 3세부터, 12세까지 어린이 요금",
        english: "영어 투어",
        where: "아사쿠사 박물관",
      },
      {
        name: "사무라이 검 체험",
        kind: "사무라이 검 · 하카마를 입고 카타(검술의 기본 동작) 연습",
        price: "¥9,000",
        time: "검술 레슨 약 30분 + 투어",
        age: "6세 미만은 도장 입장 불가",
        english: "영어 투어",
        where: "아사쿠사 박물관",
      },
      {
        name: "어린이·가족 슈퍼 패키지",
        kind: "검 + 검술 액션 + 닌자, 6가지 체험",
        price: "¥12,000",
        time: "약 120분",
        age: "만 3세부터, 12세까지 어린이 요금",
        english: "영어 투어",
        where: "아사쿠사 박물관",
      },
      {
        name: "사무라이·닌자 체험 패키지",
        kind: "거합도(이아이도) 기초 · 검술 액션 · 수리검 · 후키야",
        price: "¥14,000",
        time: "약 180분",
        age: "만 10세부터",
        english: "영어 투어",
        where: "아사쿠사 박물관",
      },
      {
        name: "박물관 + 기모노 다도 패키지",
        kind: "기모노 착용과 사진 촬영 시간 포함",
        price: "¥9,000",
        time: "2.5~3시간(60분 + 90분, 도보 5분)",
        age: "만 7세부터",
        english: "박물관 투어는 영어",
        where: "아사쿠사(2곳)",
      },
      {
        name: "SAMURAI've 무대 검술 액션(다테) 클래스",
        kind: "무대 배우와 함께하는 사무라이 검술 액션",
        price: "성인 ¥11,000 / 12세 미만 ¥8,800",
        time: "60분",
        age: "운영사가 정한 연령 제한 없음",
        english: "영어 예약 페이지",
        where: "센다가야(기타산도역에서 4분)",
      },
    ],
    note: (
      <>
        마지막 확인: {CHECKED}. 가격은 각 운영사가 공개한 성인 가격입니다. 박물관은 예약 캘린더에서 날짜별 가격을 보여 주며, 3월 16일~4월
        30일, 10월 1~31일, 12월 20일~1월 5일에는 쿠폰을 쓸 수 없습니다. 출처:
      </>
    ),
    sourceLabels: ["일반 입장권", "닌자 체험", "검 체험", "어린이·가족 패키지", "사무라이·닌자 패키지", "기모노 다도 패키지", "SAMURAI've"],
    end: ".",
  },
  where: {
    label: "나에게 맞는 체험",
    h2: "도쿄 사무라이 체험은 어디서 예약할까?",
    intro: (
      <>
        <strong>
          아사쿠사의 사무라이 닌자 박물관(¥3,000부터)은 공식 사이트나 클룩, GetYourGuide에서, 센다가야의 SAMURAI&apos;ve(¥11,000)는 영어 예약
          페이지에서 예약합니다.
        </strong>{" "}
        처음 방문한다면 일반 입장권, 검을 직접 다뤄 보고 싶다면 검술 체험, 연출된 검술 액션을 원하는 커플이나 친구라면 SAMURAI&apos;ve를
        추천합니다. 모두 실내에서 진행되므로 비 오는 날에도 이용할 수 있습니다.
      </>
    ),
    cta: "클룩에서 사무라이 닌자 박물관 예약 →",
    cards: [
      {
        title: "일반 입장권을 예약할 때",
        desc: "센소지 근처에서 실내 1시간을 보내고 싶을 때입니다. ¥3,000에 갑옷과 무기를 둘러보는 영어 가이드 투어, 수리검 던지기, 부드러운 소재의 갑옷을 입고 자유롭게 기념사진을 촬영하는 체험이 포함되며, 만 3세부터 모든 체험에 참여할 수 있습니다.",
      },
      {
        title: "검술 체험을 예약할 때",
        desc: "검을 들고 포즈만 취하는 것이 아니라 직접 다뤄 보고 싶을 때입니다. ¥9,000 사무라이 검 체험은 하카마를 입고 약 30분 동안 모조 검 잡는 법, 칼 뽑는 법, 카타(검술의 기본 동작)를 배웁니다. 3시간 ¥14,000 패키지는 통제된 검술 액션이 더해지며 만 10세 이상이 참여할 수 있습니다.",
      },
      {
        title: "SAMURAI've를 예약할 때",
        desc: "박물관보다 영화 같은 무대 검술 액션(다테)을 원할 때입니다. 센다가야의 60분 클래스는 전문 사무라이 배우가 진행하고 마지막에 사진 촬영이 있으며, 아사쿠사보다 하라주쿠에 가깝습니다.",
      },
    ],
  },
  kids: {
    label: "아이와 함께",
    h2: "아이와 함께라면 어떤 사무라이 체험이 좋을까?",
    intro: (
      <>
        자녀의 연령에 맞춰 선택하세요. 박물관의 일반 입장권과 가족용 닌자 체험은 만 3세부터, 검술 도장은 만 6세부터, 3시간 패키지는 만 10세부터 참여할 수 있습니다.
        박물관에서는 12세 이하가 어린이 요금입니다.
      </>
    ),
    headers: ["아이 나이", "예약할 체험", "이유"],
    rows: [
      { age: "3세 미만", pick: "성인 일반 입장권에 동반", why: "입장은 무료지만 3세 미만은 닌자 체험에 참여할 수 없습니다." },
      { age: "3~5세", pick: "일반 입장권 또는 가족용 닌자 체험", why: "두 체험 모두 만 3세부터 참여할 수 있습니다. 검술 도장은 6세 미만이 들어갈 수 없어 맞지 않습니다." },
      { age: "6~9세", pick: "사무라이 검 체험 또는 어린이·가족 패키지", why: "도장에 들어갈 수 있는 나이입니다. 2시간 패키지는 안전한 모조 검으로 하는 검술 액션이 더해집니다." },
      { age: "7세 이상", pick: "박물관 + 기모노 다도 패키지", why: "다실은 만 7세부터 입장할 수 있으며, 기모노 착용이 포함됩니다." },
      { age: "10세 이상", pick: "3시간 사무라이·닌자 패키지", why: "거합도(이아이도) 기초와 통제된 검술 액션이 있는 가장 긴 체험으로, 만 10세부터 참여할 수 있습니다." },
    ],
    note: (
      <>
        마지막 확인: {CHECKED}. 나이 기준은{" "}
        <a href={MUSEUM_BASIC} {...X}>사무라이 닌자 박물관 도쿄</a> 투어 페이지를 따랐습니다.
      </>
    ),
    more: (
      <>
        가족 여행 전체 일정은{" "}
        <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en">아이와 함께하는 도쿄 일정{EN}</Link>에서 날씨에 따라 실내
        일정을 조정하는 방법을 확인할 수 있고,{" "}
        <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en">도쿄 3일 일정{EN}</Link>은 둘째 날에 아사쿠사를 넣어 센소지와
        스카이트리 사이에 박물관을 들를 수 있게 했습니다.
      </>
    ),
  },
  booking: {
    label: "예약",
    h2: "도쿄 사무라이 체험은 언제 예약해야 할까?",
    intro: (
      <>
        일반 입장권은 며칠 전에, 검술 체험이나 패키지는 여행 날짜가 정해지는 대로 예약하세요. 박물관은 일반 입장권의 현장 방문도 받지만 예약을
        권하며, 특히 4월 초와 11월 중순에 그렇습니다. 패키지 상품은 대부분 현장 접수를 받지 않습니다.
      </>
    ),
    items: [
      <><strong>운영 시간:</strong> 투어는 매일 9:00~18:30에 진행됩니다. 예약 시간 최소 5분 전에 도착하세요. 늦으면 체험 시간이 짧아질 수 있습니다.</>,
      <><strong>마감된 시간:</strong> 캘린더에서 선택할 수 없는 시간은 예약이 다 찬 것입니다. 대기 명단은 없고 취소분은 캘린더에 다시 나타납니다. 아사쿠사 지점 예약이 마감되면 박물관은 신주쿠 지점을 추천합니다.</>,
      <><strong>언어:</strong> 투어는 영어로 진행되는 그룹 투어이며, 투어 중 동행인을 위한 통역은 허용되지 않습니다. 통역이 필요한 사람이 있다면 프라이빗 세션을 예약하세요.</>,
      <><strong>짐:</strong> 박물관에는 대형 캐리어를 맡길 수 없으니 미리 역의 코인 로커를 이용하세요.</>,
      <><strong>기모노:</strong> 아사쿠사에서 마이코야(MAIKOYA)의 기모노 다도 체험을 마친 후에는 기모노 차림으로 검술 체험에 참여할 수 있습니다.</>,
    ],
    tea: (
      <>
        검술 체험과 <Link href="/ko/guides/attractions/tea-ceremony-japan">도쿄 다도 체험</Link>을 함께 하려면 아사쿠사에 걸어서 갈 수 있는 곳이
        두 곳 있습니다. 가미나리몬 옆 차젠은 약 45분 ¥3,500, 센소지 근처 마이코야는 기모노 포함 약 90분입니다({teaChecked(LOCALE)} 각 업체
        사이트에서 확인).
      </>
    ),
    access: (
      <>
        박물관은 긴자선 다와라마치역에서 걸어서 2분, 아사쿠사역에서 8분이라{" "}
        <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en">아사쿠사 기모노 대여{EN}</Link>로 보내는 하루 일정에 넣거나, 오후{" "}
        <Link href="/guides/attractions/akihabara-anime-tour" hrefLang="en">아키하바라 애니메이션 투어{EN}</Link> 전에 들르기 좋습니다. 도쿄의
        다른 볼거리는 <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en">도쿄에서 할 일{EN}</Link>을 보세요.
      </>
    ),
    cta: "클룩에서 사무라이 닌자 박물관 날짜 확인 →",
  },
  faq: [
    {
      q: "도쿄에서 사무라이 체험은 어디서 예약할 수 있나요?",
      a: `아사쿠사의 사무라이 닌자 박물관(다와라마치역에서 걸어서 2분)에서 할 수 있으며, 박물관 공식 사이트나 클룩, GetYourGuide에서 예약합니다. 일반 입장권은 약 60분에 ¥3,000입니다. 영화 같은 검술 액션을 원한다면 센다가야의 SAMURAI've가 영어 페이지에서 성인 ¥11,000에 예약을 받습니다. ${CHECKED} 확인, 박물관 가격은 ${reread(LOCALE)}에 다시 확인했습니다.`,
    },
    {
      q: "도쿄 사무라이 체험 가격은 얼마인가요?",
      a: `아사쿠사의 사무라이 닌자 박물관은 성인 기준 일반 입장권 ¥3,000, 가족용 닌자 체험 ¥5,700, 사무라이 검 체험 ¥9,000, 3시간 사무라이·닌자 패키지 ¥14,000입니다. 센다가야의 SAMURAI've는 60분 검술 액션 클래스가 성인 ¥11,000, 12세 미만 ¥8,800입니다. 가격은 각 운영사 페이지 기준이며 ${CHECKED}에 확인했습니다.`,
    },
    {
      q: "사무라이·닌자 체험은 시간이 얼마나 걸리나요?",
      a: "박물관 일반 입장권은 약 60분(혼잡도에 따라 45~60분), 가족용 닌자 체험은 투어 포함 약 120분, 사무라이·닌자 패키지는 약 180분입니다. SAMURAI've 클래스는 60분이며 약 15분 일찍 도착해야 합니다.",
    },
    {
      q: "사무라이·닌자 체험은 몇 살부터 참여할 수 있나요?",
      a: "박물관 일반 입장권과 가족용 닌자 체험은 만 3세부터입니다. 12세까지 어린이 요금이 적용되며, 3세 미만은 무료이지만 체험에는 참여할 수 없습니다. 6세 미만은 사무라이 검술 도장에 들어갈 수 없고, 기모노 다도 패키지는 만 7세부터, 3시간 패키지는 만 10세부터입니다.",
    },
    {
      q: "도쿄 사무라이 체험에서 진짜 검을 쓰나요?",
      a: "아니요. 박물관은 모든 체험에서 모형과 모조 무기를 쓰며, 박물관 FAQ는 진짜 일본도를 오락이나 연습용으로 빌려주는 것은 불법이라고 안내합니다. 진짜 검을 원한다면 박물관 숍에서 감정을 거친 검을 판매하지만, 레슨에는 사용하지 않습니다.",
    },
    {
      q: "사무라이·닌자 체험은 미리 예약해야 하나요?",
      a: "검술 체험과 패키지 상품은 대부분 현장 접수를 받지 않으므로 예약해야 합니다. 일반 입장권은 현장 방문도 받지만 박물관은 예약을 권하며, 특히 4월 초와 11월 중순에 그렇습니다. 캘린더에서 선택할 수 없는 시간은 마감된 것이고 대기 명단은 없습니다.",
    },
  ],
  gyg: {
    heading: "GetYourGuide의 사무라이·닌자 체험",
    intro:
      "가이드가 진행하는 시간 지정 체험이라 비 오는 오후에는 예약이 차서 원하는 시간이 마감될 수 있습니다. GetYourGuide에는 사무라이 닌자 박물관의 아사쿠사점과 신주쿠점이 모두 있고, 어린이용 훈련 상품도 있습니다. 최소 나이는 이 페이지에서처럼 꼼꼼히 확인하세요.",
    title: "도쿄 사무라이·닌자 체험",
    what: "GetYourGuide의 도쿄 사무라이·닌자 상품 목록으로, 박물관 투어와 직접 해 보는 훈련 상품이 모두 있습니다",
  },
  outside: (
    <>
      도쿄 외 지역의 에도 시대 테마파크 두 곳은 별도로 소개합니다. 닛코의{" "}
      <Link href="/guides/attractions/edo-wonderland-tickets" hrefLang="en" style={L}>에도 원더랜드{EN}</Link>와 교토의{" "}
      <Link href="/guides/attractions/toei-kyoto-studio-park-tickets" hrefLang="en" style={L}>도에이 교토 스튜디오 파크{EN}</Link>입니다.
    </>
  ),
  iga: (
    <>
      미에현의 <Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={L}>이가류 닌자 박물관{EN}</Link>에서는 실제 닌자
      저택의 장치를 볼 수 있습니다(성인 ¥1,000, 닌자 쇼 ¥600).
    </>
  ),
  related: [
    { href: "/guides/attractions/akihabara-anime-tour", title: "아키하바라 애니메이션 투어(2026): 가이드 투어, 상점 영업시간, 가는 방법 (영어)" },
    { href: "/guides/attractions/asakusa-kimono-rental", title: "아사쿠사 기모노 대여(2026): 반납 시간, 헤어 세팅, 사진 찍기 좋은 곳 (영어)" },
    { href: "/guides/attractions/tsukiji-market-food-tour", title: "쓰키지 시장 푸드 투어(2026): 영업시간, 먹을거리, 투어 고르기 (영어)" },
    { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 할 일(2026): 미리 예약할 곳과 바로 가도 되는 곳 (영어)" },
    { href: "/ko/guides/attractions/tokyo-go-kart", title: "도쿄 고카트 가격 2026: ¥5,000부터, 국제운전면허 필요" },
    { href: "/guides/attractions/kimono-rental-japan", title: "일본 기모노 대여 2026: 가격, 추천 도시, 예약 시기 (영어)" },
    { href: "/ko/guides/attractions/tea-ceremony-japan", title: "도쿄 다도 체험 2026: 10곳 가격·시간 비교" },
    { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
    { href: "/guides/attractions/sumo-tokyo-tickets", title: "도쿄 스모 관람(2026): 대회 티켓과 아침 연습 견학 (영어)" },
    { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교" },
  ],
  banner: {
    title: "일본 무사의 역사를 직접 체험하기",
    desc: "가족이 함께하는 박물관 체험이든 직접 검을 다루는 레슨이든, 도쿄의 실내 체험은 1년 내내 운영되어 어떤 일정에도 넣기 쉽습니다. 체험을 비교하고 나이 제한을 확인한 뒤 미리 시간을 예약하세요.",
    cta: "사무라이·닌자 체험 보기 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoSamuraiNinjaExperienceTokyoPage({ updated }: { updated: PageUpdated }) {
  return (
    <SamuraiNinjaIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tourPicks={
        <KlookTourPicks
          heading="아사쿠사에서 같은 날 함께 가기 좋은 곳"
          intro="박물관은 센소지에서 몇 분 거리라 근처에서 시작하거나 끝나는 상품과 함께하기 좋습니다. 여행 날짜의 가격은 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(skytreeTicket, LOCALE, {
              title: "도쿄 스카이트리 티켓",
              desc: "플로어 350에 입장 시간을 지정해 들어가는 입장권으로, 같은 상품 페이지에서 플로어 450 세트도 고를 수 있습니다.",
            }),
            withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
              title: "도쿄 관광버스 1일 투어",
              desc: "고쿄(황궁) 정원, 아사쿠사, 도쿄 스카이트리를 도는 가이드 동행 투어로, 다국어 오디오 안내가 있습니다.",
            }),
            withKlookLocale(tokyoSubwayTicket, LOCALE, {
              title: "도쿄 서브웨이 티켓(24/48/72시간)",
              desc: "도쿄 메트로와 도에이 지하철 전 노선을 횟수 제한 없이 탈 수 있으며, 현장에서 줄을 서서 살 필요 없이 도착 후 받을 수 있습니다.",
            }),
          ]}
        />
      }
    />
  );
}
