// 한국어 edition of /guides/attractions/tokyo-observation-decks (task jtk-20261206-TR02).
// Mirrors the English page block for block as of 2026-12-06 (the 5 Dec R01 "vs" rebuild): the
// same H2 sections in the same order, the same nine tables, the same FAQ (five in FAQPage, then
// eleven more on the page) and the same Klook / GetYourGuide buttons. Every figure, date and
// source link is the English page's (official sites read 14 Nov, 21 Nov and 5 Dec 2026); nothing
// was re-checked or added for this edition and there are no first-hand claims.
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygShibuyaSky, gygTokyoEntryTickets, gygTokyoSkytree, gygTokyoTower } from "../../../../lib/gyg-links";
import {
  observationDecksDayExtras,
  observationDecksSameDayCards,
  observationDecksSameDayPrep,
  skytreeAquariumCombo,
  subwayCityViewCombo,
  tokyoSubwayTicket,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tokyo-observation-decks";
const SLUG = "ko-tokyo-observation-decks";

// Title terms checked 6 Dec 2026 (Google Korea / Naver wording): 도쿄 전망대 is the generic term
// Korean guides use, with 추천 and 비교 next to it — livejapan.com/ko article a0005266 ("도쿄 전망대
// 추천 BEST 5"), trvlogue.com/ko tokyo-observatories-guide ("도쿄 전망대 비교"), gotokyo.org/kr best-views
// guide. 시부야 스카이 and 스카이트리 as this edition already writes them. Title kept within 35
// characters; the H1 carries all three names.
const TITLE = "도쿄 전망대 추천 2026: 시부야 스카이 vs 스카이트리";
const H1 = "도쿄 전망대 추천 2026: 시부야 스카이 vs 스카이트리 vs 도쿄 타워";
const DESC = "도쿄 전망대 비교: 시부야 스카이 ¥2,700–¥3,400, 스카이트리 ¥1,800부터, 도쿄 타워 ¥1,500, 도쿄도청 전망실은 무료입니다.";

const CHECKED = dateLabel(PRICES.tochoDeck.checked, LOCALE);
const RECHECKED = dateLabel("2026-11-14", LOCALE);
const TODAY = dateLabel("2026-11-21", LOCALE);
const DEC5 = dateLabel("2026-12-05", LOCALE);
const SHIBUYA_SKY_ON_SALE_CHECKED = dateLabel(PRICES.shibuyaSky.checked, LOCALE);
const SKYTREE_DEC = "¥2,000–¥3,200";

// The English page's three Klook redirects, moved onto Klook's ko path.
const SKYTREE_URL = klookFor("https://www.klook.com/en-US/activity/41352-tokyo-skytree/", LOCALE);
const TOKYO_TOWER_URL = klookFor("https://www.klook.com/en-US/activity/4911-tokyo-tower-main-observatory-ticket-tokyo/", LOCALE);
const SHIBUYA_SKY_URL = klookFor("https://www.klook.com/en-US/activity/70672-shibuya-sky-tokyo/", LOCALE);
const CITY_VIEW_URL = klookFor(subwayCityViewCombo.url, LOCALE);

const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const LINK = { color: "var(--red)", fontWeight: 600 } as const;
const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

const PAGES = {
  skytree: "/ko/guides/attractions/tokyo-skytree-tickets",
  shibuya: "/ko/guides/attractions/shibuya-sky-tickets",
  tower: "/guides/attractions/tokyo-tower-tickets",
  thingsToDo: "/guides/attractions/things-to-do-tokyo",
  bayCruise: "/guides/attractions/tokyo-bay-cruise",
  planets: "/ko/guides/attractions/teamlab-planets-tickets",
  busTour: "/guides/attractions/tokyo-sightseeing-bus-tour",
  threeDay: "/guides/attractions/tokyo-3-day-itinerary",
  whereToStay: "/guides/attractions/where-to-stay-in-tokyo",
};

/** 비교표(2026-12-05). 순서는 위의 추천 순서를 따릅니다. */
const compareRows = [
  {
    deck: "SHIBUYA SKY(시부야 스카이)",
    pick: "일몰, 야외 전망",
    height: "229m, 야외 옥상(SKY STAGE)",
    price: "온라인 15:00 이전 ¥2,700 / 15:00부터 ¥3,400(현장 구매 ¥3,000 / ¥3,700, 온라인에서 매진되지 않은 경우만)",
    hours: "10:00~22:30, 마지막 입장 시간 21:20",
    sunset: "16:28~16:37: 15:30쯤 입장(¥3,400 요금대)",
    open: "예: 강풍, 비, 눈, 천둥이 있으면 옥상 출입이 제한됩니다",
    book: "필요합니다. 입장일 2주 전 일본 시간 00:00에 예매가 시작되며, 온라인에서 매진되면 현장 매표소에서도 살 수 없습니다",
    url: SHIBUYA_SKY_URL,
    cta: "시부야 스카이 티켓 →",
  },
  {
    deck: "도쿄 스카이트리",
    pick: "가장 높은 전망, 비 오는 날",
    height: "350m와 450m, 실내",
    price: `¥1,800부터(플로어 350), 12월 날짜별 ${SKYTREE_DEC}, 두 전망대 세트 입장권 ¥3,000부터. 현장 구매 시 ¥500 추가`,
    hours: "평일 10:00~22:00, 주말 9:00부터, 마지막 입장 시간 21:00",
    sunset: "16:28~16:37: 실내 전망대이므로 흐린 날에도 일몰 시간대에 전망을 볼 수 있습니다",
    open: "아니요: 유리창 너머로 보는 실내 전망대",
    book: "권장: 현장에서 구매하면 ¥500이 추가되고 요금은 날짜에 따라 달라집니다",
    url: SKYTREE_URL,
    cta: "스카이트리 티켓 →",
  },
  {
    deck: "도쿄 타워",
    pick: "가장 저렴한 유료 전망대, 가장 늦게까지 운영",
    height: "메인 데크 150m, 톱 데크 250m",
    price: "메인 데크 ¥1,500(온라인과 현장 동일), 톱 데크 투어 온라인 ¥3,300 / ¥3,500",
    hours: "메인 데크 9:00~23:00, 마지막 입장 시간 22:30",
    sunset: "16:28~16:37: 22:30까지 입장할 수 있어 해가 진 뒤에도 여유 있게 방문할 수 있습니다",
    open: "아니요: 실내 전망대",
    book: "메인 데크는 사전 예매가 필요 없습니다. 톱 데크 투어는 입장 시간을 지정해 예약합니다",
    url: TOKYO_TOWER_URL,
    cta: "도쿄 타워 티켓 →",
  },
  {
    deck: "도쿄도청(도쿄도 청사 전망실)",
    pick: "무료",
    height: "202m, 45층",
    price: "무료",
    hours: "남쪽 전망실 9:30~22:00(마지막 입장 21:30), 북쪽 전망실 9:30~17:30(마지막 입장 17:00)",
    sunset: "16:28~16:37: 남쪽 전망실은 해가 진 뒤에도 운영합니다",
    open: "아니요: 실내",
    book: "예약할 수 없습니다. 입장까지 20~30분 줄을 섭니다",
    url: "",
    cta: "",
  },
  {
    deck: "롯폰기 힐즈 도쿄 시티뷰",
    pick: "도쿄 타워를 가까이에서 감상",
    height: "52층, 실내",
    price: "온라인 ¥2,200 / 현장 ¥2,400(2027년 2월 14일까지)",
    hours: "10:00~22:00, 마지막 입장 시간 21:30",
    sunset: "16:28~16:37",
    open: "아니요: 실내",
    book: "선택: 현장 매표소에서 당일 입장권을 판매합니다",
    url: CITY_VIEW_URL,
    cta: "시티뷰 + 지하철 패스 →",
  },
];

/** 시부야 스카이가 매진됐을 때 갈 수 있는 곳. 무료이거나 더 저렴한 전망대이며, 각 공식 사이트 기준입니다. */
const alternativeRows = [
  ["도쿄도청(신주쿠)", "202m, 45층", "무료", "남쪽 전망실 9:30~22:00, 마지막 입장 21:30, 매월 첫째·셋째 화요일 휴관", "스카이트리, 도쿄만, 맑은 날에는 후지산"],
  ["에비스 가든 플레이스 타워 SKY LOUNGE(TOP of YEBISU)", "38~39층", "무료", "공식 페이지에 기재 없음", "도쿄 타워, 스카이트리, 레인보우 브리지"],
  ["분쿄 시빅센터 전망 라운지", "약 105m, 25층", "무료", "9:00~20:30, 공사를 마치고 2026년 11월 30일 재개장했으며 2026년 12월 20일과 12월 29일~1월 3일은 휴관", "동쪽에는 스카이트리, 서쪽에는 신주쿠와 후지산"],
  ["도쿄 타워 메인 데크", "150m", "¥1,500", "9:00~23:00, 마지막 입장 22:30", "가장 저렴한 유료 전망대이자 가장 늦게까지 입장할 수 있는 곳"],
  ["도쿄 시티뷰(롯폰기 힐즈 52층)", "52층", "온라인 ¥2,200 / 현장 ¥2,400(2026년 11월 13일~2027년 2월 14일)", "10:00~22:00, 마지막 입장 21:30", "실내 전망대이며 도쿄 타워가 가까이 보입니다"],
];

/** 여행 목적별 선택. */
const purposeRows = [
  { who: "도쿄가 처음일 때", pick: "SHIBUYA SKY", why: "시부야 스크램블 교차로 위의 야외 옥상은 많은 여행자가 보러 오는 풍경입니다. 방문 날짜의 예매가 시작되면 바로 예매하세요.", url: SHIBUYA_SKY_URL, cta: "시부야 스카이 →" },
  { who: "일몰", pick: "SHIBUYA SKY", why: "일몰 30~60분 전에 입장하세요(11월 15일 일몰 16:35). 일몰 시간대가 가장 먼저 매진되므로 예매가 시작되는 당일에 예매하세요.", url: SHIBUYA_SKY_URL, cta: "시부야 스카이 →" },
  { who: "비가 오거나 바람이 강한 날", pick: "도쿄 스카이트리", why: "실내라서 전망대가 계속 운영됩니다. 당일 현장에서 구매하면(+¥500) 당일 날씨를 보고 나서 정할 수 있습니다. 시야가 나빠도 환불되지 않습니다.", url: SKYTREE_URL, cta: "스카이트리 →" },
  { who: "아이와 함께", pick: "도쿄 타워 또는 스카이트리", why: "도쿄 타워 메인 데크는 초·중학생 ¥900, 4세 이상 ¥600이며, 스카이트리는 6~14세 ¥900부터, 5세 이하는 무료입니다.", url: TOKYO_TOWER_URL, cta: "도쿄 타워 →" },
  { who: "후지산", pick: "스카이트리 또는 도쿄도청, 12월~2월", why: "공기가 차갑고 맑은 날 후지산이 보일 가능성이 가장 높으며, 도쿄도청은 12월~2월에 후지산이 보이는 날이 가장 많다고 안내합니다. 어느 전망대도 후지산이 보인다고 보장하지는 않습니다.", url: SKYTREE_URL, cta: "스카이트리 →" },
  { who: "예산이 적을 때", pick: "도쿄도청", why: "무료이고 202m 높이에서 스카이트리와 도쿄 타워가 모두 보입니다. 방문하는 날 어느 전망실이 운영되는지 확인하세요.", url: "", cta: "" },
  { who: "밤늦게", pick: "도쿄 타워", why: "메인 데크의 마지막 입장 시간은 22:30으로, 시부야 스카이 21:20, 스카이트리 21:00보다 늦습니다.", url: TOKYO_TOWER_URL, cta: "도쿄 타워 →" },
];

const hoursRows = [
  ["시부야 스카이", "10:00~22:30", "21:20", "1월 1일, 임시 휴관이 있을 수 있음"],
  ["도쿄 스카이트리", "평일 10:00~22:00, 주말과 공휴일은 9:00부터", "21:00", "휴관일 기재 없음, 운영 시간은 날짜에 따라 다름"],
  ["도쿄 타워 메인 데크", "9:00~23:00", "22:30", "기재 없음"],
  ["도쿄 타워 톱 데크 투어", "9:00~22:45", "22:15", "기재 없음"],
  ["도쿄도청 남쪽 전망실", "9:30~22:00", "21:30", "매월 첫째·셋째 화요일, 12월 29~31일, 1월 2~3일, 점검일"],
  ["도쿄도청 북쪽 전망실", "9:30~17:30", "17:00", "매월 둘째·넷째 월요일, 12월 29~31일, 1월 2~3일, 점검일"],
  ["도쿄 시티뷰", "10:00~22:00", "21:30", "2027년 2월 14일까지 기재 없음"],
  ["분쿄 시빅센터 라운지(무료)", "9:00~20:30", "—", "2026년 12월 20일, 12월 29일~1월 3일"],
];

const accessRows = [
  ["시부야 스카이", "보통 약 90분, 시간 제한 없음", "시부야역과 바로 연결"],
  ["도쿄 스카이트리", "플로어 350만 보면 약 1시간, 두 전망대를 모두 보면 1~1.5시간", "도쿄 스카이트리역 또는 오시아게역에서 도보 1분"],
  ["도쿄 타워", "공개되지 않음", "아카바네바시 5분, 오나리몬 6분, 가미야초 7분"],
  ["도쿄도청", "공개되지 않음", "도초마에역 A4 출구에서 도보 약 1분"],
  ["도쿄 시티뷰", "공개되지 않음", "롯폰기역(히비야선) 1C 출구에서 도보 3분"],
];

const versusRows = [
  ["높이", "229m 옥상", "350m와 450m 전망대"],
  ["형태", "야외 옥상", "실내(유리창 너머로 보는 전망)"],
  ["추천", "일몰과 야외 전망", "높이, 비 오는 날, 더 저렴한 평일 요금"],
  ["성인 입장권", "온라인 ¥2,700 / ¥3,400", "¥1,800부터(플로어 350), ¥3,000부터(두 전망대)"],
  ["12월 성인", "15:00 이전 ¥2,700, 일몰 시간대 ¥3,400", "플로어 350 평일 ¥2,000~¥2,200, 주말 ¥2,800, 12월 26일부터 ¥3,200"],
  ["마지막 입장 시간", "21:20", "21:00"],
  ["평균 관람 시간", "약 90분", "1~1.5시간"],
  ["후지산", "맑은 날 서쪽으로 보입니다", "시야에 따라 다르며, 공기가 차갑고 맑은 날이 가장 좋습니다"],
  ["날씨가 나쁠 때", "옥상 출입이 제한될 수 있습니다", "시야가 하얗게 가려질 수 있고, 시야가 나빠도 환불되지 않습니다"],
];

/** 2026년 12월 도쿄, 일본 국립천문대 표, 2026-12-05 확인. */
const decemberSunsetRows = [
  ["12월 1~13일", "16:28", "약 15:30~16:00"],
  ["12월 14~16일", "16:29", "약 15:30~16:00"],
  ["12월 21일", "16:31", "약 15:30~16:00"],
  ["12월 25일", "16:33", "약 15:35~16:05"],
  ["12월 31일", "16:37", "약 15:40~16:10"],
];

const sunsetRows = [
  ["3월 15일", "17:48", "약 16:50~17:20"],
  ["6월 15일", "18:58", "약 18:00~18:30"],
  ["9월 15일", "17:49", "약 16:50~17:20"],
  ["11월 15일", "16:35", "약 15:35~16:05"],
  ["12월 15일", "16:29", "약 15:30~16:00"],
];

const whoFor = [
  {
    title: "시부야 스카이를 고를 때",
    desc: "도쿄를 대표하는 풍경을 보고 싶다면 시부야 스카이입니다. 야외 옥상이 시부야 스크램블 교차로 바로 위에 있어 엽서 같은 도시 풍경과 유명한 교차로 사진을 한곳에서 찍을 수 있습니다. 한 곳만 가서 사진을 남기고 싶을 때 가장 좋으며, 일몰 시간대는 일찍 예매하세요.",
  },
  {
    title: "도쿄 스카이트리를 고를 때",
    desc: "가장 높고 멀리까지 보이는 전망과 유리 바닥을 원한다면 스카이트리입니다. 350m와 450m 전망대에서 도시 너머까지 내다볼 수 있고, 맑은 날에는 후지산도 보입니다. 높이와 가장 넓은 파노라마를 원할 때 고르는 곳이며, 아사쿠사 일정과 함께 묶기 좋습니다.",
  },
  {
    title: "도쿄 타워를 고를 때",
    desc: `레트로한 분위기의 랜드마크를 보고 싶고 메인 데크로 충분하다면 도쿄 타워입니다. 성인 ¥1,500으로 세 곳 중 가장 저렴한 유료 전망대이며, 23:00까지 운영하고 마지막 입장은 22:30으로 가장 늦습니다. 톱 데크는 별도의 가이드 투어로 온라인 ¥3,300, 현장 구매 ¥3,500입니다. 낮 시간 시부야 스카이 입장권보다 비싸고, 15:00 이후 입장권보다는 조금 저렴합니다. 확인 날짜: ${CHECKED}.`,
  },
  {
    title: "도쿄도청(무료)을 고를 때",
    desc: `유료 전망대가 돈을 낼 만한지 먼저 확인하고 싶다면 도쿄도청입니다. 신주쿠 도쿄도청 전망실은 45층, 202m에 있고 무료이며 스카이트리와 도쿄 타워가 모두 보입니다. 남쪽 전망실은 9:30~22:00, 마지막 입장 21:30이고 매월 첫째·셋째 화요일에 휴관합니다. 북쪽 전망실은 9:30~17:30, 마지막 입장 17:00이고 매월 둘째·넷째 월요일에 휴관합니다. 먼저 이곳에 가 보고, 아낀 돈은 다른 여행 체험에 쓰세요. 확인 날짜: ${CHECKED}.`,
  },
];

const steps = [
  {
    title: "어떤 전망을 가장 보고 싶은지 먼저 정하세요",
    desc: "교차로 사진을 찍고 싶다면 시부야 스카이, 가장 높은 곳에서 멀리까지 보고 싶다면(유리 바닥 포함) 스카이트리, 레트로한 분위기의 랜드마크를 원하면 도쿄 타워, 무료 파노라마를 원하면 신주쿠의 도쿄도청입니다. 무엇을 가장 원하는지 정하면 갈 전망대도 자연스럽게 정해집니다.",
  },
  {
    title: "인기 전망대의 시간 지정 입장권은 미리 예매하세요",
    desc: `시부야 스카이는 입장일 2주 전 일본 시간 00:00에 예매가 시작되며(운영사 공지, 확인 날짜: ${SHIBUYA_SKY_ON_SALE_CHECKED}), 온라인에서 매진된 성인 입장권은 현장 매표소에서도 살 수 없습니다. 스카이트리는 온라인으로 사면 당일 구매 시 추가되는 ¥500도 내지 않습니다. 도쿄 타워 메인 데크는 당일에 사도 요금이 같습니다.`,
  },
  {
    title: "해외 발급 카드라면 예약 플랫폼을 이용하세요",
    desc: "일부 공식 예매 사이트는 해외 발급 카드를 받지 않습니다. 클룩은 해외 발급 카드로 결제할 수 있고 한국어로 결제를 진행할 수 있으며, 스캔하는 전자 입장권을 발급합니다. 시부야 스카이, 스카이트리, 도쿄 타워 모두 클룩에서 예매할 수 있습니다.",
  },
  {
    title: "날씨와 햇빛을 고려해 시간을 정하세요",
    desc: "먼 곳까지 보이려면 공기가 맑아야 하며, 스카이트리와 도쿄도청 모두 추운 계절이 좋다고 안내합니다. 시부야 스카이는 일몰에 맞추고, 도쿄 타워와 도쿄도청 남쪽 전망실은 해가 진 뒤의 야경을 보세요.",
  },
];

/** FAQPage에 넣는 5문항. 영어판 FAQPage와 같은 다섯 질문이며 답을 먼저 씁니다. */
const faqItems: FaqItem[] = [
  {
    q: "시부야 스카이와 도쿄 스카이트리, 어디가 더 나은가요?",
    a: `야외 전망과 일몰을 원하면 SHIBUYA SKY가 더 낫습니다. 시부야 스크램블 교차로 위 229m 옥상이며, 온라인 15:00 이전 ¥2,700, 15:00부터 ¥3,400입니다. 높이와 비 오는 날에는 도쿄 스카이트리가 더 낫습니다. 350m와 450m 실내 전망대이며, 플로어 350은 ¥1,800부터(12월 날짜별 ${SKYTREE_DEC}), 두 전망대 세트는 ¥3,000부터이고 타워 현장에서 사면 ¥500이 추가됩니다. SHIBUYA SKY의 일몰 시간대가 가장 먼저 매진되므로, 2주 전 예매가 시작되는 당일에 예매하세요. 확인 날짜: ${DEC5}.`,
  },
  {
    q: "도쿄 타워와 스카이트리 중 어디가 더 저렴한가요?",
    a: `도쿄 타워입니다. 150m 메인 데크는 성인 ¥1,500으로 어느 날이든, 온라인이든 현장이든 같습니다. 도쿄 스카이트리의 350m 플로어 350은 ¥1,800부터이며, 12월 평일 ¥2,000~¥2,200, 주말 ¥2,800, 12월 26일부터 1월 3일까지 ¥3,200이고 현장 매표소에서는 ¥500이 추가됩니다. 더 높은 전망대는 도쿄 타워 톱 데크 투어(250m)가 온라인 ¥3,300, 스카이트리 플로어 350 + 450이 ¥3,000부터입니다. 확인 날짜: ${DEC5}.`,
  },
  {
    q: "도쿄에서 무료로 갈 수 있는 전망대는 어디인가요?",
    a: `신주쿠의 도쿄도청입니다. 45층 202m에 전망실이 두 곳 있으며, 무료이고 예약을 받지 않습니다. 공식 사이트는 입장까지 20~30분 줄을 선다고 안내합니다. 남쪽 전망실은 9:30~21:30에 입장할 수 있고(매월 첫째·셋째 화요일 휴관), 북쪽 전망실은 9:30~17:00에 입장할 수 있습니다(매월 둘째·넷째 월요일 휴관). 분쿄 시빅센터 25층 라운지(약 105m)도 2026년 11월 30일 재개장했으며 무료, 9:00~20:30입니다. 확인 날짜: ${DEC5}.`,
  },
  {
    q: "12월 시부야 스카이의 일몰 시간은 몇 시인가요?",
    a: `도쿄의 일몰 시각은 12월 1~13일 16:28, 12월 21일 16:31, 12월 31일 16:37입니다(일본 국립천문대). 15:30~16:00쯤 SHIBUYA SKY에 입장하면 낮 풍경, 일몰, 불이 켜지는 모습을 모두 볼 수 있습니다. 15:00 이후 입장권은 모두 온라인 ¥3,400이며, 2주 전 예매가 시작되면 이 시간대가 가장 먼저 매진됩니다. 확인 날짜: ${DEC5}.`,
  },
  {
    q: "도쿄 타워 운영 시간은 어떻게 되나요?",
    a: `도쿄 타워 메인 데크(150m)는 9:00~23:00에 운영하며 마지막 입장은 22:30이고, 혼잡할 때는 더 일찍 마감할 수 있습니다. 톱 데크 투어(250m)는 9:00~22:45, 마지막 입장 22:15이며 날씨가 나쁘면 중단될 수 있습니다. 도쿄의 주요 전망대 가운데 가장 늦게까지 운영합니다. tokyotower.co.jp에서 확인한 날짜: ${DEC5}.`,
  },
];

/** 페이지에는 표시하지만 FAQPage에는 넣지 않는 질문. */
const moreFaqItems: FaqItem[] = [
  {
    q: "2026년 도쿄 타워 입장료는 얼마인가요?",
    a: `메인 데크(150m)는 성인 ¥1,500, 고등학생 ¥1,200, 초·중학생 ¥900, 4세 이상 ¥600이며 온라인과 현장 구매 요금이 같습니다. 톱 데크 투어(150m와 250m)는 성인 온라인 ¥3,300, 현장 구매 ¥3,500입니다. 메인 데크는 9:00~23:00에 운영하며 마지막 입장은 22:30입니다. tokyotower.co.jp에서 확인한 날짜: ${TODAY}.`,
  },
  {
    q: "시부야 스카이가 매진되면 어디로 가면 되나요?",
    a: `SHIBUYA SKY 성인 입장권이 온라인에서 매진되면 현장 매표소에서도 살 수 없으므로 다른 전망대로 가세요. 신주쿠 도쿄도청 전망실은 202m 높이에 있고 무료이며 남쪽 전망실은 21:30까지 입장할 수 있습니다. 도쿄 타워의 ¥1,500 메인 데크는 예매가 필요 없고 22:30까지 입장할 수 있습니다. 도쿄 스카이트리는 타워 현장에서 해당 날짜 요금에 ¥500을 더해 당일 입장권을 판매합니다. 확인 날짜: ${TODAY}.`,
  },
  {
    q: "일몰을 보기에 가장 좋은 전망대는 어디인가요?",
    a: `SHIBUYA SKY입니다. 네 곳 중 유일한 야외 옥상 전망대이고, 맑은 날에는 서쪽으로 후지산이 보이며, 도쿄도 관광 사이트도 일몰 직전을 가장 좋은 시간으로 꼽습니다. 일몰은 12월 초 16:30쯤, 6월 하순 19:00쯤이며, 15:00 이후 시간대는 온라인 ¥3,400 요금대입니다. 무료로 보려면 도쿄도청이 있습니다. 공식 페이지는 후지산이 서쪽에 있다고 안내하며 남쪽 전망실은 해가 진 뒤에도 운영합니다. 확인 날짜: ${TODAY}.`,
  },
  {
    q: "도쿄에서 가장 좋은 전망대는 어디인가요?",
    a: `어떤 전망을 원하는지에 따라 다릅니다. 도쿄 스카이트리는 350m와 450m 전망대로 가장 높고 ¥1,800부터입니다. SHIBUYA SKY는 229m 야외 옥상으로 일몰에 가장 좋으며 온라인 15:00 이전 ¥2,700, 15:00부터 ¥3,400입니다. 도쿄 타워 메인 데크는 ¥1,500으로 가장 저렴한 유료 전망대이며 22:30까지 입장할 수 있습니다. 신주쿠 도쿄도청 전망실은 202m 높이에 있고 무료입니다. 확인 날짜: ${TODAY}.`,
  },
  {
    q: "도쿄 타워와 스카이트리 중 어디를 가야 하나요?",
    a: `더 높은 전망을 원하면 스카이트리입니다. 전망대가 350m와 450m에 있으며, 도쿄 타워는 메인 데크 150m, 톱 데크 250m입니다. 더 낮은 요금과 늦은 방문을 원하면 도쿄 타워입니다. 메인 데크는 ¥1,500이고 마지막 입장이 22:30이며, 스카이트리는 ¥1,800부터이고 마지막 입장 시간은 21:00입니다. 확인 날짜: ${TODAY}.`,
  },
  {
    q: "도쿄에서 가장 저렴한 전망대는 어디인가요?",
    a: `무료로 갈 수 있는 신주쿠 도쿄도청 전망실입니다. 45층 202m이며 입장권이 필요 없습니다. 유료 전망대 중에서는 도쿄 타워 메인 데크가 성인 ¥1,500으로 가장 저렴하고, 다음은 도쿄 스카이트리 플로어 350 ¥1,800부터, 그다음은 15:00 이전 입장을 온라인으로 예매한 시부야 스카이 ¥2,700입니다. 현재 가장 비싼 개별 입장권은 15:00 이후 시부야 스카이 입장 ¥3,400으로, 도쿄 타워 톱 데크 투어 ¥3,300보다 조금 비쌉니다. 확인 날짜: ${CHECKED}.`,
  },
  {
    q: "도쿄에서 가장 높은 전망대는 어디인가요?",
    a: "도쿄 스카이트리이며, 다른 전망대와 높이 차이가 큽니다. 타워 높이는 634m이고 전망대는 350m의 덴보 데크(天望デッキ)와 450m의 덴보 회랑(天望回廊)입니다. 시부야 스카이의 약 229m 옥상, 도쿄 타워의 약 150m와 250m 전망대보다 훨씬 높아서 스카이트리에서는 도쿄에서 가장 높고 멀리까지 보이는 전망을 볼 수 있습니다.",
  },
  {
    q: "도쿄의 전망대에서 후지산이 보이나요?",
    a: `맑은 날에는 후지산이 보입니다. 스카이트리 공식 FAQ는 시야에 따라 다르며 공기가 차가운 계절이나 이른 아침에 방문하는 것이 유리하다고 안내합니다. 도쿄도청은 12월~2월에 후지산이 보이는 날이 가장 많다고 하고, 도쿄도의 시부야 스카이 소개는 맑은 날 서쪽으로 후지산이 보인다고 합니다. 어느 날짜에도 후지산이 보인다고 보장되지는 않습니다. 확인 날짜: ${CHECKED}.`,
  },
  {
    q: "도쿄 전망대에서는 보통 얼마나 머무나요?",
    a: `관람 시간은 1~2시간 정도 잡으세요. 시부야 스카이는 시간 제한이 없고 보통 약 90분 머뭅니다. 스카이트리 공식 안내는 플로어 350만 보면 약 1시간, 두 전망대를 모두 보면 1~1.5시간입니다. 도쿄 타워와 도쿄도청은 관람 시간을 따로 안내하지 않습니다. 확인 날짜: ${CHECKED}.`,
  },
  {
    q: "날씨가 나쁘면 환불받을 수 있나요?",
    a: `아니요, 환불은 기대하기 어렵습니다. 시부야 스카이는 입장 후 옥상 출입이 제한되어도 환불하지 않고, 스카이트리 입장권은 발권 후 환불되지 않으며 시야가 나빠도 환불이나 교환을 하지 않습니다. 일기 예보가 불확실하면 스카이트리가 ¥500을 더해 판매하는 당일 입장권으로 당일까지 방문 여부를 정하지 않아도 됩니다. 예약 플랫폼은 자체 조건이 있으므로 결제할 때 확인하세요. 확인 날짜: ${CHECKED}.`,
  },
  {
    q: "도쿄에서 가장 늦게까지 운영하는 전망대는 어디인가요?",
    a: `도쿄 타워입니다. 메인 데크는 23:00까지 운영하며 마지막 입장은 22:30입니다. 시부야 스카이는 22:30까지 운영하며 마지막 입장은 21:20이고, 스카이트리, 도쿄도청 남쪽 전망실, 도쿄 시티뷰는 22:00까지입니다. 운영 시간은 날짜에 따라 달라지므로 방문하는 날의 운영 시간을 확인하세요. 확인 날짜: ${CHECKED}.`,
  },
];

// 비교표 바로 아래 당일 카드: 도쿄 야간 투어, 도쿄 서브웨이 티켓, 클룩 eSIM(영어판과 같은 세 가지).
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    kind: "야간 투어",
    label: "도쿄 야간 투어: 우에노, 아키하바라, 시부야, 노래방",
    ctaLabel: "도쿄 야간 투어 보기 →",
    why: "낮에 전망대를 다녀온 뒤의 저녁 일정입니다. 클룩 상품 설명에 따르면 우에노에서 아키하바라를 거쳐 시부야 스크램블 교차로까지 가이드와 함께 이동하며, 각 구간의 전철 요금이 포함됩니다. 상품 페이지의 시작 시간을 전망대 입장 시간과 비교해 확인하세요.",
  },
  {
    kind: "패스",
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    ctaLabel: "도쿄 서브웨이 티켓 보기 →",
    why: "시부야, 오시아게, 아카바네바시, 도초마에는 모두 지하철역이라서 24, 48, 72시간권으로 하루에 전망대 두 곳을 다닐 수 있습니다. 야마노테선 같은 JR 노선에는 사용할 수 없습니다.",
  },
  {
    kind: "eSIM",
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 일본 eSIM 보기 →",
    why: "클룩 입장권은 휴대폰용 전자 입장권으로 발급되며, 이 페이지에서 소개하는 전망대는 모두 날씨의 영향을 받습니다. 공항에서부터 모바일 데이터를 쓸 수 있으면 당일 입장권, 지도, 일기 예보를 바로 확인할 수 있습니다.",
  },
];
const sameDayCards: KlookSameDayCard[] = observationDecksSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]),
);

// 카드 다음의 숙소(영어판과 같으며, 카드에 있는 세 가지는 반복하지 않습니다).
const HOTEL_COPY: Record<string, Partial<KlookTripPrepItem>> = {
  [observationDecksSameDayPrep[3].url]: {
    label: "도쿄 스카이트리(오시아게) 주변 호텔",
    ctaLabel: "오시아게 호텔 보기 →",
    why: "스카이트리는 오시아게역에서 도보 1분이라서, 오시아게나 이웃한 아사쿠사에 묵으면 저녁에 전망대를 방문한 뒤에도 숙소까지 조금만 걸으면 됩니다.",
  },
  [observationDecksSameDayPrep[4].url]: {
    label: "시부야 주변 호텔",
    ctaLabel: "시부야 호텔 보기 →",
    why: "SHIBUYA SKY는 시부야역 위에 있고 일몰 시간대에 입장하면 해가 진 뒤에 나오게 되므로, 시부야에 묵으면 몇 분 만에 숙소로 돌아갈 수 있습니다.",
  },
  [observationDecksSameDayPrep[5].url]: {
    label: "도쿄 타워(하마마쓰초, 시바코엔) 주변 호텔",
    ctaLabel: "도쿄 타워 주변 호텔 보기 →",
    why: "도쿄 타워 메인 데크는 세 곳 중 가장 늦은 22:30까지 입장할 수 있으며, 하마마쓰초역에서는 하네다 공항으로 가는 모노레일도 탈 수 있습니다.",
  },
};
const hotelItems: KlookTripPrepItem[] = observationDecksSameDayPrep
  .filter((item) => !observationDecksSameDayCards.some((c) => c.url === item.url))
  .map((item) => withKlookLocale(item, LOCALE, HOTEL_COPY[item.url] ?? {}));

const DAY_EXTRA_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "도쿄 관광버스 1일 투어",
    ctaLabel: "도쿄 1일 투어 보기 →",
    why: "전망대 관람은 하루 중 1~2시간이면 되므로 나머지 시간은 시내를 둘러볼 수 있습니다. 가이드와 함께 고쿄 정원, 아사쿠사, 도쿄 스카이트리를 둘러보며 다국어 오디오 가이드가 제공됩니다.",
  },
  {
    label: "신주쿠 야간 미식 투어: 오모이데요코초, 가부키초, 골든가이",
    ctaLabel: "신주쿠 야간 투어 보기 →",
    why: "전망대에서 일몰을 본 뒤의 저녁 일정입니다. 오모이데요코초, 가부키초, 골든가이를 걷는 3시간 그룹 투어로, 골든가이 이자카야에서 한 잔하며 마무리합니다.",
  },
  {
    label: "프라이빗 차량: 하네다 또는 나리타 ⇄ 도쿄",
    ctaLabel: "공항 픽업 보기 →",
    why: "나리타나 하네다에서 역이 아니라 호텔 앞까지 가도록 예약하며, 기사가 항공편을 확인합니다. 도착 당일 늦은 시간대 입장권을 예매해 두었을 때 편리합니다.",
  },
];
const dayExtras: KlookTripPrepItem[] = observationDecksDayExtras.map((item, i) =>
  withKlookLocale(item, LOCALE, DAY_EXTRA_COPY[i]),
);

const comboTours = [
  withKlookLocale(skytreeAquariumCombo, LOCALE, {
    title: "도쿄 스카이트리 + 스미다 수족관 세트 입장권",
    desc: "전망대와 타워 아래 같은 소라마치 안에 있는 수족관을 묶은 입장권",
  }),
  withKlookLocale(subwayCityViewCombo, LOCALE, {
    title: "도쿄 서브웨이 24시간권 + TOKYO CITY VIEW 입장권",
    desc: "24시간 지하철 패스와 롯폰기 힐즈 전망대를 묶은 상품",
  }),
  withKlookLocale(tokyoSubwayTicket, LOCALE, {
    title: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    desc: "도쿄 메트로와 도에이 지하철 전 노선을 횟수 제한 없이 이용할 수 있으며, 현장에서 줄을 서서 사지 않고 도착 후 수령합니다",
  }),
];

const gygListings = [
  { ...gygShibuyaSky, what: "GetYourGuide의 시부야 스카이 입장권으로, 옥상 입장 시간이 포함된 가이드 투어도 있습니다" },
  { ...gygTokyoSkytree, title: "도쿄 스카이트리", what: "GetYourGuide의 스카이트리 입장권으로, 450m 덴보 회랑(天望回廊) 포함 상품과 미포함 상품이 있습니다" },
  { ...gygTokyoTower, title: "도쿄 타워", what: "도쿄 타워 전용 페이지의 메인 데크 입장권과 톱 데크 투어" },
];

/** 확인 날짜를 적은 표. 영어판과 같은 틀입니다. */
function DeckTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={`${h}-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "도쿄 전망대 비교" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTokyoObservationDecksPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: H1, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>업데이트: {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            도쿄의 주요 전망대를 한눈에 비교할 수 있도록 정리했습니다. 온라인 예매 요금과 현장 구매 요금, 높이, 야외 여부, 매진되는 속도, 그리고 무료 전망대와 시부야 스카이 매진 시 갈 수 있는 대체 전망대까지 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`업데이트: ${updatedLabel}`, "공식 요금", "무료 대안"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* 첫 단락: 질문에 먼저 답합니다 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>한눈에 보는 추천</span>
          <h2 className={styles.sectionTitle}>시부야 스카이, 스카이트리, 도쿄 타워 중 어디를 골라야 할까요?</h2>
          <p className={styles.bodyText}>
            <strong>성인 온라인 요금은 SHIBUYA SKY 229m 야외 옥상 ¥2,700~¥3,400, 도쿄 스카이트리 350m 전망대 ¥1,800부터(12월 날짜별 {SKYTREE_DEC}), 도쿄 타워 150m 메인 데크 ¥1,500이며, 신주쿠 도쿄도청 202m 전망실은 무료입니다.</strong>{" "}
            <strong>일몰을 보려면 시부야 스카이, 가장 높은 곳에서 전망을 즐기려면 스카이트리(최고 450m), 무료 전망대를 찾는다면 도쿄도청이 좋습니다. 도쿄 타워는 가장 저렴한 유료 전망대이며 22:30까지 입장할 수 있어 입장 마감이 가장 늦습니다.</strong>{" "}
            각 시설 공식 사이트 확인일: {DEC5}.
          </p>
          <p className={styles.bodyText}>
            이 가이드는 전망대별 특징을 비교합니다. 방문할 전망대를 정했다면{" "}
            <Link href={PAGES.skytree} style={LINK}>도쿄 스카이트리 티켓</Link>,{" "}
            <Link href={PAGES.shibuya} style={LINK}>시부야 스카이 예약</Link>(요금대, 일몰 시간대, 공식 사이트와 클룩 비교),{" "}
            <Link href={PAGES.tower} style={LINK}>도쿄 타워 티켓 가이드(영어)</Link>에서 입장권 종류와 예매 방법을 모두 확인할 수 있습니다. 전망대를 도쿄의 다른 명소와 함께 보고 싶다면(꼭 가 볼 다섯 곳, 무료 다섯 곳, 팀랩과 디즈니 요금){" "}
            <Link href={PAGES.thingsToDo} style={LINK}>도쿄에서 즐길 거리(영어)</Link>을 참고하세요.
          </p>
        </section>

        {/* 비교표: 첫 줄이 추천입니다 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>한눈에 비교</span>
          <h2 className={styles.sectionTitle}>시부야 스카이, 스카이트리, 도쿄 타워, 무료 전망대는 어떻게 다를까요?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["전망대", "추천 상황", "높이", "성인 요금", "운영 시간", "12월 일몰", "야외 전망대 여부", "사전 예매 여부", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={9} style={{ fontSize: "0.9rem" }}>
                      <strong>추천:</strong> 일몰은 SHIBUYA SKY(예매가 시작되는 당일에 예매), 가장 높은 전망을 원하거나 비 오는 날이라면 도쿄 스카이트리(실내, 450m), 무료는 도쿄도청(202m), 가장 저렴한 유료 전망대나 늦은 입장을 원한다면 도쿄 타워(¥1,500, 마지막 입장 22:30), 도쿄 타워를 가까이 보려면 도쿄 시티뷰(온라인 ¥2,200)입니다.
                    </td>
                  </tr>
                  {compareRows.map((row) => (
                    <tr key={row.deck}>
                      <td className={styles.tdProvider}>{row.deck}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.height}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sunset}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "무료, 입장권 불필요"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 2026-12-05. 출처:{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>SHIBUYA SKY 입장권(운영사)</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>SHIBUYA SKY(도쿄도 관광 사이트)</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>도쿄 스카이트리 입장권</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/open-hours/day_hours/" {...EXT}>스카이트리 날짜별 운영 시간</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>도쿄 타워 요금과 운영 시간</a>,{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>도쿄도청 전망실</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>도쿄 시티뷰</a>,{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>2026년 12월 도쿄 일몰 시각(일본 국립천문대)</a>.
            스카이트리의 12월 요금은 공식 온라인 예매 캘린더에서 확인했습니다. 요금은 날짜에 따라 달라지므로 예매할 때 확인하세요.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 시부야 스카이 입장 시간대 확인하기 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 스카이트리 보기 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 타워 보기 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="전망대 방문 당일 함께 예약하면 좋은 상품" cards={sameDayCards} />

        <KlookTripPrep
          label="같은 날 예약"
          heading="도쿄 전망대에 가는 날 무엇을 함께 예약하면 좋을까요?"
          intro="전망대는 1~2시간이면 충분합니다. 위의 상품은 그 뒤의 저녁 일정, 전망대 사이를 오가는 지하철, 전자 입장권에 필요한 모바일 데이터이며, 아래는 일몰 후 전망대에서 나와 돌아가기 편한 주변 숙소입니다."
          items={hotelItems}
        />

        <EsimCtaTop />

        {/* 대안 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>대안</span>
          <h2 className={styles.sectionTitle}>시부야 스카이가 매진되면 어디로 가면 될까요?</h2>
          <p className={styles.bodyText}>
            신주쿠 도쿄도청 전망실로 가세요. 202m 높이에 있고 무료이며 예약을 받지 않고, 남쪽 전망실은 21:30까지 입장할 수 있습니다. SHIBUYA SKY 성인 입장권이 온라인에서 매진되면 현장 매표소에서도 팔지 않으므로 시부야 스카이 현장에서 줄을 서도 소용이 없습니다. 도쿄 타워의 ¥1,500 메인 데크는 예매가 필요 없고, 에비스 가든 플레이스 타워의 SKY LOUNGE는 도쿄 타워 방향 전망을 볼 수 있는 또 하나의 무료 전망 공간입니다. 분쿄 시빅센터 25층의 무료 라운지도 2026년 11월 30일 재개장했습니다. 확인 날짜: {DEC5}(에비스: {RECHECKED}).
          </p>
          <DeckTable head={["대안", "높이 / 층", "성인 요금", "운영 시간", "보이는 풍경"]} rows={alternativeRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 도쿄도청, 분쿄 라운지, 도쿄 타워, 도쿄 시티뷰는 2026-12-05, 에비스는 2026-11-14. 출처:{" "}
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" {...EXT}>도쿄도청</a>,{" "}
            <a href="https://www.gotokyo.org/en/spot/74/index.html" {...EXT}>도쿄도 관광 사이트의 도쿄도청 소개</a>,{" "}
            <a href="https://gardenplace.jp/special/sp/top_of_yebisu/" {...EXT}>에비스 가든 플레이스(TOP of YEBISU)</a>,{" "}
            <a href="https://www.city.bunkyo.lg.jp/b014/p003985.html" {...EXT}>분쿄 시빅센터 라운지</a>,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>도쿄 타워</a>,{" "}
            <a href="https://art-view.roppongihills.com/en/info/index.html" {...EXT}>도쿄 시티뷰</a>.
            공식 사이트에서 무료 입장이 확인된 곳만 무료로 표시했습니다.
          </p>
        </section>

        {/* 여행 목적별 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>여행 목적별</span>
          <h2 className={styles.sectionTitle}>이번 도쿄 여행에서는 어느 전망대를 고르면 좋을까요?</h2>
          <p className={styles.bodyText}>
            도쿄가 처음이거나 일몰을 보고 싶다면 SHIBUYA SKY, 비 오는 날이거나 높은 곳에서 후지산까지 보고 싶다면 도쿄 스카이트리, 밤늦게 방문하거나 입장료를 아끼고 싶다면 도쿄 타워, 입장료를 내지 않으려면 도쿄도청입니다. 물 위에서 도시 스카이라인을 보고 싶다면{" "}
            <Link href={PAGES.bayCruise}>도쿄만 크루즈(영어)</Link>에서 소개하는 히노데 부두~오다이바 수상 버스는 ¥600부터, 디너 크루즈는 ¥13,000입니다. 같은 도쿄만 일대에 있는{" "}
            <Link href={PAGES.planets}>팀랩 플래닛 입장권</Link>은 날짜와 입장 시간을 지정해서만 판매하므로, 저녁에 갈 전망대를 정하기 전에 팀랩 플래닛 입장 시간부터 예매하세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["방문 목적", "추천 전망대", "이유", ""].map((h, i) => (
                      <th key={`${h}-${i}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {purposeRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{row.pick}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.url ? (
                          <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                            {row.cta}
                          </KlookLink>
                        ) : (
                          "무료"
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 요금, 운영 시간, 어린이 요금은 2026-11-14(위 공식 사이트). 일몰 시각은 일본 국립천문대의 2026년 자료를 기준으로 했으며, 후지산이 잘 보이는 계절은 도쿄도청과 스카이트리의 안내로 확인했습니다. 확인 날짜: {CHECKED}.
          </p>
        </section>

        {/* 시부야 스카이와 스카이트리 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>시부야 스카이와 스카이트리 비교</span>
          <h2 className={styles.sectionTitle}>시부야 스카이와 도쿄 스카이트리, 어디가 더 나은가요?</h2>
          <p className={styles.bodyText}>
            야외 전망을 즐기고 스크램블 교차로 위에서 일몰 사진을 찍으려면 SHIBUYA SKY가 더 낫습니다. 온라인 15:00 이전 ¥2,700, 15:00부터 ¥3,400입니다. 높이(350m와 450m), 더 저렴한 평일 입장권(12월 평일 플로어 350 ¥2,000~¥2,200), 날씨가 불확실한 날에는 도쿄 스카이트리가 더 낫습니다. 전망대가 실내에 있기 때문입니다. 확인 날짜: {DEC5}.
          </p>
          <DeckTable head={["", "SHIBUYA SKY", "도쿄 스카이트리"]} rows={versusRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 높이, 요금, 운영 시간은 2026-12-05(
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>SHIBUYA SKY</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>도쿄 스카이트리</a>, 스카이트리 12월 요금은 공식 온라인 예매 캘린더). 머무는 시간, 후지산, 환불 규정의 확인 날짜: {CHECKED}.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 시부야 스카이 예약 가능 날짜 보기 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 스카이트리 예약 가능 날짜 보기 →
            </KlookLink>
          </div>
        </section>

        {/* 도쿄 타워와 스카이트리 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도쿄 타워와 스카이트리 비교</span>
          <h2 className={styles.sectionTitle}>도쿄 타워와 스카이트리 중 어디가 더 저렴한가요?</h2>
          <p className={styles.bodyText}>
            도쿄 타워가 더 저렴합니다. 150m 메인 데크는 성인 ¥1,500으로 날짜와 상관없이 같고, 스카이트리 350m 전망대는 ¥1,800부터이며 12월 날짜별로 {SKYTREE_DEC}입니다. 더 높은 전망을 원하면 스카이트리(350m와 450m, 도쿄 타워는 150m와 250m), 입장료를 아끼거나 늦은 저녁에 방문하려면 도쿄 타워를 고르세요. 마지막 입장은 도쿄 타워 22:30, 스카이트리 21:00입니다. 확인 날짜: {DEC5}.
          </p>
          <DeckTable
            head={["성인 입장권", "도쿄 타워", "도쿄 스카이트리"]}
            rows={[
              ["더 저렴한 곳", "도쿄 타워, 낮은 전망대 기준 ¥300~¥1,700 저렴", "—"],
              ["낮은 전망대", "메인 데크(150m) ¥1,500, 매일, 온라인과 현장 동일", "플로어 350 온라인 ¥1,800부터, 현장 구매 +¥500"],
              ["12월 평일", "¥1,500", "¥2,000(수요일) 또는 ¥2,200"],
              ["12월 주말", "¥1,500", "¥2,800"],
              ["12월 26일~1월 3일", "¥1,500", "¥3,200"],
              ["높은 전망대", "톱 데크 투어(150m + 250m) 온라인 ¥3,300 / 현장 구매 ¥3,500", "플로어 350 + 450 온라인 ¥3,000부터"],
              ["마지막 입장 시간", "22:30(메인 데크)", "21:00"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 2026-12-05. 출처:{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" {...EXT}>en.tokyo-skytree.jp/ticket</a>{" "}
            및 12월 날짜별 스카이트리 공식 온라인 예매 캘린더. 스카이트리는 주말과 공휴일 요금이 평일보다 높아서, 차이는 방문 날짜에 따라 달라집니다.
          </p>
          <p className={styles.bodyText}>
            높이 634m인 스카이트리가 더 높은 건축물이며, 도쿄 타워는 333m입니다. 스카이트리 전망대나 도쿄도청에서 보면 도쿄 타워가 눈앞의 랜드마크 중 하나입니다. 스카이트리는 아사쿠사 관광과, 도쿄 타워는 시바 공원, 롯폰기 관광과 함께 일정을 짜기 좋습니다. 두 곳 모두{" "}
            <Link href={PAGES.busTour}>도쿄 시티투어 버스(영어)</Link>(SKY HOP BUS)의 정류장이 있습니다. 스카이트리는 레드 루트, 도쿄 타워는 블루 루트와 그린 루트이며, 버스 승차권에 전망대 입장은 포함되지 않습니다.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 스카이트리 티켓 보기 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 타워 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* 운영 시간 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>운영 시간</span>
          <h2 className={styles.sectionTitle}>도쿄 전망대의 운영 종료 시간과 마지막 입장 시간은 언제인가요?</h2>
          <p className={styles.bodyText}>
            도쿄 타워 메인 데크가 23:00까지 가장 늦게 운영하며 마지막 입장은 22:30입니다. 시부야 스카이는 21:20, 스카이트리는 21:00에 입장을 마감하므로 저녁 일정을 짤 때는 각 전망대의 입장 마감 시간을 감안하세요.
          </p>
          <DeckTable head={["전망대", "운영 시간", "마지막 입장 시간", "휴관일"]} rows={hoursRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            확인 날짜: {CHECKED}. 도쿄도청 휴관일이 공휴일과 겹치면 다음 평일에 휴관합니다. 도쿄도청 전망실은 날씨가 나쁘면 예고 없이 문을 닫을 수도 있습니다. 스카이트리 운영 시간은 날짜에 따라 달라지므로 방문하는 날의 운영 시간을 공식 캘린더에서 확인하세요.
          </p>
        </section>

        {/* 소요 시간과 교통 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>일정 계획</span>
          <h2 className={styles.sectionTitle}>전망대별 관람 시간과 가는 방법은?</h2>
          <p className={styles.bodyText}>
            관람 시간은 1~2시간 정도 잡으세요. 시부야 스카이와 스카이트리는 모두 역에서 1분 이내 거리라서 하루 일정에 넣기 쉽습니다.
          </p>
          <DeckTable head={["전망대", "소요 시간", "가까운 역"]} rows={accessRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            확인 날짜: {CHECKED}. &ldquo;공개되지 않음&rdquo;은 운영사가 관람 시간을 따로 안내하지 않는다는 뜻이며, 이 페이지에서도 추정하지 않았습니다. 전망대를 전체 일정에 넣으려면{" "}
            <Link href={PAGES.threeDay} style={LINK}>도쿄 3일 여행 코스(영어)</Link>을 참고하세요.
          </p>
        </section>

        {/* 시부야 스카이 상세 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>시부야 스카이</span>
          <h2 className={styles.sectionTitle}>시부야 스카이 전망대는 어떤 곳인가요?</h2>
          <p className={styles.bodyText}>
            SHIBUYA SKY는 시부야 스크램블 스퀘어 꼭대기, 지상 229m에 있는 야외 옥상 전망대 SKY STAGE이며 시부야역과 바로 연결됩니다. 성인은 온라인으로 15:00 이전 입장 ¥2,700, 15:00부터 ¥3,400입니다. 10:00~22:30에 운영하며 마지막 입장은 21:20이고, 시간 제한이 없으며 대부분의 방문객이 약 90분 머뭅니다. 확인 날짜: {DEC5}.
          </p>
          <DeckTable
            head={["SHIBUYA SKY 전망대", "공식 사이트 안내"]}
            rows={[
              ["한 줄 요약", "도쿄 주요 전망대 중 유일한 야외 옥상 전망대이며, 일몰 시간대는 예매가 시작되는 당일에 예매하세요"],
              ["층 구성", "매표 창구 14층, 실내 공간 45층과 46층, 옥상에 야외 SKY STAGE"],
              ["풍경", "바로 아래에 스크램블 교차로와 센터가이, 도쿄 스카이트리와 도쿄 타워가 보이며 맑은 날에는 서쪽으로 후지산"],
              ["성인 요금", "온라인 ¥2,700(14:59까지) / ¥3,400(15:00부터), 현장 구매 ¥3,000 / ¥3,700"],
              ["예매", "입장일 2주 전에 예매가 시작되며, 성인 입장권이 온라인에서 매진되면 현장 매표소에서도 살 수 없습니다"],
              ["옥상 반입 가능 물품", "휴대폰, 그리고 목에 거는 스트랩이 있거나 주머니에 들어가는 작은 카메라나 쌍안경"],
              ["46층 보관함에 맡겨야 하는 물품", "가방, 배낭, 파우치, 삼각대, 모노포드, 셀카봉, 이어폰, 모자, 음식과 음료"],
              ["옥상 출입이 제한되는 경우", "강풍, 비, 눈, 뇌운 접근, 광화학 스모그, 폭염. 입장 후에는 환불되지 않습니다"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 2026-12-05. 출처:{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" {...EXT}>shibuya-scramble-square.com/sky/ticket</a>
            (요금, 예매 기간, 옥상 규정),{" "}
            <a href="https://www.gotokyo.org/en/spot/1749/index.html" {...EXT}>gotokyo.org/en/spot/1749</a>
            (높이, 운영 시간, 머무는 시간, 풍경, 환불).
          </p>
          <p className={styles.bodyText}>
            모자도 보관함에 맡겨야 하므로 12월 저녁 야외 옥상에서는 이 점을 기억하세요. 운영사의 이벤트 페이지는 옥상 출입이 제한되면 실내 SKY GALLERY를 이용하도록 안내합니다. 이 가이드는 전망대를 비교합니다. 정확한 예매 시작 시각, 입장 시간대별 정보, 악천후 시 입장권 처리 같은 자세한 예매 규정은{" "}
            <Link href={PAGES.shibuya} style={LINK}>시부야 스카이 예약</Link>에서 확인하세요.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 시부야 스카이 입장 시간대 확인하기 →
            </KlookLink>
            <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              시부야 교차로까지 가는 도쿄 야간 투어 →
            </KlookLink>
          </div>
        </section>

        {/* 스카이트리 상세 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도쿄 스카이트리</span>
          <h2 className={styles.sectionTitle}>도쿄 스카이트리의 매력은 무엇인가요?</h2>
          <p className={styles.bodyText}>
            높이 634m인 도쿄 스카이트리는 일본에서 가장 높은 타워이며, 전망대는 350m의 덴보 데크(天望デッキ)와 450m의 덴보 회랑(天望回廊) 두 곳입니다. 높은 곳에서 멀리까지 펼쳐지는 전망을 보고 싶을 때 고르는 곳으로, 유리 바닥 구간이 있고 맑은 날에는 후지산까지 보입니다. 플로어 350은 성인 ¥1,800부터, 플로어 350 + 450 세트 입장권은 온라인 ¥3,000부터입니다. 플로어 350으로 입장한 뒤 플로어 450 입장권을 추가로 사면 ¥1,400이 더 들기 때문에, 두 전망대를 모두 보려면 처음부터 세트 입장권을 사는 편이 저렴합니다.
          </p>
          <p className={styles.bodyText}>
            스카이트리는 아사쿠사 근처 오시아게에 있어 옛 도쿄의 정취를 둘러보는 하루 일정에 넣기 좋습니다. 보통 시부야 스카이보다 예매가 쉽지만, 당일 현장 매표소에서는 ¥500 수수료가 추가되므로 온라인으로 사면 시간과 비용을 모두 아낄 수 있습니다. 공식 예매 캘린더 기준 2026년 12월과 2027년 1월의 350m 전망대는 대부분의 평일 ¥2,200, 주말 ¥2,800입니다.{" "}
            <Link href={PAGES.skytree} style={LINK}>도쿄 스카이트리 티켓</Link>에서 날짜별 요금대와 플로어 350, 450 비교를 확인하세요.
          </p>
        </section>

        {/* 도쿄 타워 상세 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도쿄 타워</span>
          <h2 className={styles.sectionTitle}>2026년 도쿄 타워 입장료는 얼마인가요?</h2>
          <p className={styles.bodyText}>
            성인은 150m 메인 데크가 온라인이든 현장 구매든 ¥1,500이고, 250m까지 올라가는 톱 데크 투어는 온라인 ¥3,300, 현장 구매 ¥3,500입니다(확인 날짜: {TODAY}). 입장료만큼 가치가 있는지는 두 입장권 중 무엇을 사느냐에 따라 다릅니다.
          </p>
          <p className={styles.bodyText}>
            1958년에 문을 연 도쿄 타워는 운영사 기준 높이 333m로, 옛 정취를 느낄 수 있는 도쿄 스카이라인의 상징입니다. 주황색과 흰색 철골 구조가 밤이면 도쿄 도심을 밝힙니다. 메인 데크는 성인 ¥1,500, 고등학생 ¥1,200, 초·중학생 ¥900, 4세 이상 ¥600이며, 23:00까지 운영하고 마지막 입장은 22:30입니다. 더 높은 전망대는 별도의 가이드 투어인 톱 데크 투어로 올라가며, 온라인 ¥3,300, 현장 구매 ¥3,500입니다.
          </p>
          <p className={styles.bodyText}>
            이 요금 차이는 한 번 따져 볼 만합니다. 톱 데크 투어는 낮 시간 시부야 스카이 입장권보다 비싸지만 높이 차이는 약 20m뿐이므로, 타워 자체를 보러 가는 경우에 가장 알맞습니다. 반면 메인 데크는 시내에서 가장 저렴한 유료 전망대이자 가장 늦게까지 입장할 수 있는 전망대입니다. tokyotower.co.jp에서 확인한 날짜: {RECHECKED}.
          </p>
        </section>

        {/* 도쿄 타워 운영 시간 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>도쿄 타워 운영 시간</span>
          <h2 className={styles.sectionTitle}>도쿄 타워 운영 시간은 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            도쿄 타워 메인 데크는 매일 9:00~23:00에 운영하며 마지막 입장은 22:30(혼잡 시 조기 마감)입니다. 톱 데크 투어는 9:00~22:45, 마지막 입장 22:15입니다. 확인 날짜: {DEC5}.
          </p>
          <DeckTable
            head={["도쿄 타워", "운영 시간", "마지막 입장 시간", "성인"]}
            rows={[
              ["도쿄 주요 전망대 중 가장 늦은 입장", "—", "22:30(메인 데크)", "¥1,500"],
              ["메인 데크(150m)", "9:00~23:00", "22:30, 혼잡 시 조기 마감", "¥1,500"],
              ["톱 데크 투어(150m + 250m)", "9:00~22:45", "22:15, 악천후 시 운영 중단될 수 있음", "온라인 ¥3,300 / 현장 구매 ¥3,500"],
              ["TOKYO DIAMOND TOUR(라운지 포함)", "12:00~18:00 매시 출발", "18:00 출발", "¥7,000"],
            ]}
          />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 2026-12-05. 출처:{" "}
            <a href="https://www.tokyotower.co.jp/fee/" {...EXT}>tokyotower.co.jp/fee</a>.
            입장권 종류와 예매 방법은{" "}
            <Link href={PAGES.tower} style={LINK}>도쿄 타워 티켓 가이드(영어)</Link>를 참고하세요.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 타워 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* 무료 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>무료 전망대</span>
          <h2 className={styles.sectionTitle}>도쿄에서 무료로 갈 수 있는 전망대는 어디인가요?</h2>
          <p className={styles.bodyText}>
            신주쿠 도쿄도청 전망실은 202m 높이에 있고 무료입니다. 2026년 11월 30일 재개장한 분쿄 시빅센터 25층 라운지(약 105m, 9:00~20:30)도 무료이며(두 곳 모두 확인 날짜: {DEC5}), 에비스 가든 플레이스 타워의 SKY LOUNGE도 무료입니다(확인 날짜: {RECHECKED}). 도쿄도청은 예약을 받지 않으며, 공식 페이지는 입장까지 20~30분 기다린다고 안내합니다. 신주쿠 도쿄도청은 45층, 202m에 전망실이 있고 입장료는 무료입니다. 스카이트리와 도쿄 타워를 모두 볼 수 있다는 점이 가장 큰 특징입니다. 유료 전망대가 있는 두 타워까지 포함해 스카이라인 전체를 볼 수 있습니다. 도쿄 서쪽의 파노라마가 좋고, 맑은 날에는 후지산도 보입니다.
          </p>
          <p className={styles.bodyText}>
            주의할 점은 전망실마다 운영 시간과 휴관일이 다르다는 것이며, 이 때문에 헛걸음하는 사람이 적지 않습니다. 남쪽 전망실은 9:30~22:00, 마지막 입장 21:30이고 매월 첫째·셋째 화요일에 휴관합니다. 북쪽 전망실은 9:30~17:30, 마지막 입장 17:00이고 매월 둘째·넷째 월요일에 휴관합니다. 출발하기 전에 방문하는 날 어느 전망실이 운영되는지 확인하세요. 도쿄도 사이트에서 확인한 날짜: {CHECKED}.
          </p>
        </section>

        {/* 기타 전망대 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>다른 전망대</span>
          <h2 className={styles.sectionTitle}>도쿄에 다른 전망대도 있나요?</h2>
          <p className={styles.bodyText}>
            네, 있습니다. <strong>아자부다이 힐스</strong>에는 확인된 유료 전망대가 없습니다. 공식 안내에 나오는 곳은 모리 JP 타워 34층의 Hills House Sky Room Cafe &amp; Bar이며, 9:00~21:00에 운영하며 예약은 받지 않고, 도쿄 타워가 보입니다. 전망대라기보다 전망이 좋은 카페입니다. 가미야초역 5번 출구와 바로 연결됩니다. 확인 날짜: {CHECKED}. 도쿄 시티뷰, 에비스, 분쿄 시빅센터는 위의 대안 표에 있습니다.
          </p>
        </section>

        {/* 누구에게 맞는가 */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>전망대 고르는 법</span>
          <h2 className={styles.sectionTitle}>도쿄 전망대는 각각 어떤 사람에게 맞나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            높이만 보지 말고 어떤 전망을 보고 싶은지를 기준으로 고르세요. 네 곳의 차이는 다음과 같습니다.
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            전망대를 골랐다면 방문 날짜를 확인하세요.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 시부야 스카이 티켓 보기 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 스카이트리 티켓 보기 →
            </KlookLink>
            <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 타워 티켓 보기 →
            </KlookLink>
          </div>
        </section>

        {/* 일몰 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>일몰</span>
          <h2 className={styles.sectionTitle}>12월 시부야 스카이의 일몰 시간은 몇 시인가요?</h2>
          <p className={styles.bodyText}>
            도쿄의 일몰 시각은 12월 1~13일 16:28, 12월 31일 16:37이므로 SHIBUYA SKY에는 15:30~16:00쯤 입장하세요. 15:00 이후 입장권은 모두 온라인 ¥3,400이며, 2주 전 예매가 시작되면 이 시간대가 가장 먼저 매진됩니다. 확인 날짜: {DEC5}.
          </p>
          <DeckTable head={["2026년 12월", "도쿄 일몰 시각", "SHIBUYA SKY 추천 입장 시간"]} rows={decemberSunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            마지막 확인: 2026-12-05. 출처:{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s1312.html" {...EXT}>일본 국립천문대, 도쿄, 2026년 12월</a>.
            표의 입장 시간은 추천 시간이며 운영사 규정이 아닙니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>일몰을 보기에 가장 좋은 전망대는 어디인가요?</h3>
          <p className={styles.bodyText}>
            네 곳 중 유일한 야외 옥상 전망대인 SHIBUYA SKY이며, 맑은 날에는 서쪽으로 후지산이 보입니다. 일몰 30~60분 전에 입장하면 낮 풍경부터 일몰, 도시에 불이 켜지는 모습까지 한 번에 볼 수 있습니다. 도쿄의 일몰 시각은 계절에 따라 최대 약 2시간 30분 차이가 나므로 예매할 입장 시간대는 방문하는 달에 따라 다르지만, 항상 ¥3,400 요금대에 해당합니다.
          </p>
          <DeckTable head={["날짜", "도쿄 일몰 시각", "추천 입장 시간"]} rows={sunsetRows} />
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            일몰 시각은 일본 국립천문대의 2026년 자료를 기준으로 했으며, 확인 날짜는 {CHECKED}입니다. 가장 이른 일몰은 12월 초 약 16:28, 가장 늦은 일몰은 6월 하순 약 19:01입니다. 표의 입장 시간은 이 사이트의 추천 시간이며 운영사 규정이 아닙니다. 입장 시간대별 상세 정보와 방문 날짜별 예매 시작일은{" "}
            <Link href={PAGES.shibuya} style={LINK}>시부야 스카이 예약</Link>에서 확인하세요.
          </p>
        </section>

        {/* 후지산 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>후지산</span>
          <h2 className={styles.sectionTitle}>도쿄의 어느 전망대에서 후지산이 보이나요?</h2>
          <p className={styles.bodyText}>
            스카이트리, 시부야 스카이, 도쿄도청 모두 맑은 날 후지산이 보인다고 안내합니다. 후지산이 보일 가능성이 가장 높은 때는 추운 계절입니다. 도쿄도청은 12월~2월에 후지산이 보이는 날이 가장 많다고 하고, 스카이트리는 공기가 차가운 계절이나 이른 아침에 방문하는 것이 유리하다고 합니다.
          </p>
          <p className={styles.bodyText}>
            도쿄도 공식 관광 사이트는 스카이트리의 두 전망대와 도쿄도청 전망실을 후지산 전망 명소로 소개합니다. 도쿄 타워 사이트에는 이 전망에 대한 언급이 없어 이 페이지에서도 후지산 전망을 언급하지 않았습니다. 어느 전망대도 특정 날짜에 보인다고 보장하지는 않습니다. 확인 날짜: {CHECKED}.
          </p>
        </section>

        {/* 비 */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>날씨가 나쁠 때</span>
          <h2 className={styles.sectionTitle}>비가 오는 날 시부야 스카이는 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            날씨가 나쁘거나 바람이 강하면 옥상 출입이 제한될 수 있으며, 입장 후에는 환불되지 않습니다. 악천후에는 전망 공간 전체를 닫을 수도 있으므로 출발 전에 일기 예보를 확인하세요.
          </p>
          <p className={styles.bodyText}>
            운영사의 이벤트 페이지는 옥상 출입이 제한되면 실내 SKY GALLERY를 이용할 수 있다고 안내합니다. 다른 전망대의 경우, 스카이트리는 발권 후나 시야가 나쁠 때 입장권을 환불하지 않지만 4층 창구에서 ¥500 수수료를 더해 당일 입장권을 판매하므로 일기 예보가 불확실할 때 방문을 결정하기 좋습니다. 도쿄 타워의 야외 계단은 비가 오거나 폭풍이 오면 운영을 멈춥니다. 도쿄도청 전망실은 예고 없이 문을 닫을 수 있습니다. 확인 날짜: {CHECKED}.
          </p>
        </section>

        {/* 예매 */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>도쿄 전망대는 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            시부야 스카이의 일몰 시간대는 미리 예매해야 합니다. 성인 입장권이 온라인에서 매진되면 현장 매표소에서도 살 수 없습니다. 스카이트리는 당일 구매 시 추가되는 ¥500을 피하려면 예매하는 편이 좋습니다. 도쿄 타워 메인 데크와 도쿄도청은 예매가 필요 없습니다.
          </p>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={step.title} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 시부야 스카이 입장 시간 예매 →
            </KlookLink>
            <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄 스카이트리 예매 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="전망대와 함께하는 하루 일정"
          heading="도쿄 전망대 방문 전후로 무엇을 하면 좋을까요?"
          intro="전망대 관람은 하루 중 1~2시간이면 됩니다. 아래 세 가지는 낮 시간, 일몰 시간대 이후의 저녁, 공항에서 시내로 들어오는 이동을 위한 것입니다."
          items={dayExtras}
        />
        <p className={styles.bodyText}>
          아직 숙소 지역을 정하지 못했다면{" "}
          <Link href={PAGES.whereToStay} style={LINK}>도쿄 숙박 지역 가이드(영어)</Link>에서 비교해 보세요.
        </p>

        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="도쿄 전망대 자주 묻는 질문" />

        <KlookTourPicks
          heading="살펴볼 만한 세트 상품과 패스"
          intro="전망대와 다른 관광을 묶은 세트 상품 두 가지와, 관광지 사이를 이동할 때 쓰는 지하철 패스입니다. 방문 날짜의 요금은 상품 페이지에서 확인하세요."
          tours={comboTours}
        />

        <GygCompare
          slug={SLUG}
          heading="주요 전망대 세 곳의 GetYourGuide 상품"
          intro="시부야 스카이는 이 페이지의 전망대 중 원하는 입장 시간이 실제로 매진되는 유일한 곳이고, 스카이트리와 도쿄 타워는 모두 더 높은 전망대까지 가는 입장권이 있어 하나씩 보는 것보다 한눈에 비교하는 편이 쉽습니다. 세 곳 모두 GetYourGuide에 각각의 상품 페이지가 있습니다."
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-illumination-tours", title: "도쿄 일루미네이션 2026: 날짜, 시간, 무료 일루미네이션(영어)" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "도쿄만 크루즈(2026): 야카타부네 vs 심포니, 시간과 요금(영어)" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "도쿄 타워 티켓(2026): 요금, 메인 데크 vs 톱 데크, 예약 방법(영어)" },
            { href: "/ko/guides/attractions/shibuya-sky-tickets", title: "시부야 스카이 예약(2026): 티켓 가격, 추천 시간대, 예약 방법" },
            { href: "/ko/guides/attractions/teamlab-planets-tickets", title: "팀랩 플래닛 예약 2026: 티켓 가격, 운영 시간, 가는 법" },
            { href: "/ko/guides/attractions/teamlab-borderless-tickets", title: "팀랩 보더리스 티켓(2026): 가격, 지정 시간 입장, 구매 경로" },
            { href: "/ko/guides/attractions/tokyo-skytree-tickets", title: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 즐길 거리(2026): 미리 예매할 곳과 바로 갈 수 있는 곳(영어)" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통 총정리 2026: 도쿄 지하철 패스·스이카, 하루 교통비" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>도쿄 전망대 입장권을 예매하세요</h2>
            <p className={styles.ctaBannerDesc}>
              시부야의 상징적인 옥상, 스카이트리의 가장 높은 전망, 레트로한 도쿄 타워 중 어디를 고르든 온라인으로 예매하면 입구에서 시간을 아끼고 원하는 입장 시간대를 미리 확보할 수 있습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={SHIBUYA_SKY_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                시부야 스카이 →
              </KlookLink>
              <KlookLink href={SKYTREE_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                도쿄 스카이트리 →
              </KlookLink>
              <KlookLink href={TOKYO_TOWER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                도쿄 타워 →
              </KlookLink>
              <GygCompareButton slug={SLUG} listing={gygTokyoEntryTickets} label="세 곳 모두 GetYourGuide에서 →" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
