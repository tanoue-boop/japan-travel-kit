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
import KlookStayAreas from "../../../../components/KlookStayAreas";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import {
  kyotoHighlightBusTour,
  kyotoKimonoYumeyakata,
  kyotoTeamlabBiovortexWalkingTour,
  saganoRomanticTrainTicket,
  teamlabBiovortexKyotoTicket,
  teamlabKyotoSameDayCards,
  teamlabKyotoTripPrep,
  whereToStayKyotoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { gygKyotoEntryTickets, gygTeamlabBiovortexKyoto } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Korean edition of /guides/attractions/teamlab-kyoto-tickets, added 2026-12-04 (task
// jtk-20261204-TR02). Mirrors the English page section by section: lead answer, quick answer,
// same-day cards, price (with the online-vs-door H2), where, hours, booking rules, the four-venue
// comparison, trip prep, steps, FAQ (5), tour picks, stay areas, GetYourGuide, related guides and
// the closing banner. Every figure, date and source is the English page's (teamlab.art read on
// 11 and 28 Nov 2026, Klook's listing for the address and the 1-to-2-hour suggestion); nothing
// first-hand. Title term: 팀랩 바이오보텍스 교토 — the name Klook's Korean listing, waug,
// livejapan.com/ko and enjoy-osaka-kyoto-kobe.com/ko use (teamlab.art/ko keeps the English name).
// No Klook ad id: the spare list was empty on 4 Dec 2026, so the page runs on aid=119070.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/teamlab-kyoto-tickets";
const GYG_SLUG = "ko-teamlab-kyoto-tickets";
const TITLE = "팀랩 바이오보텍스 교토 입장권 ¥3,800, 운영 시간";
const H1 = "팀랩 바이오보텍스 교토(팀랩 교토) 입장권: 가격과 운영 시간(2026)";
const DESC =
  "팀랩 바이오보텍스 교토 성인 ¥3,800(변동 요금), 4~12세 ¥1,800. 9:00~21:00, 입장 마감 19:30, 교토역에서 도보 7분.";

const CHECKED_ISO = "2026-11-11";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
// 2026-12-06 (task jtk-20261206-C01): re-read teamlab.art/e/kyoto/ and /faq/kyoto/ — prices unchanged;
// closed days now include 2027-02-09; FAQ "most visits around 2.5 hours" and "on sale around the 1st of
// the month, two months before". Price H2 moved directly under the lead, as on the English page.
const RECHECKED_ISO = "2026-12-06";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/kyoto/";
const OFFICIAL_FAQ_URL = "https://www.teamlab.art/faq/kyoto/";

const TEAMLAB_URL = klookFor(teamlabBiovortexKyotoTicket.url, LOCALE);
const WALKING_TOUR_URL = klookFor(kyotoTeamlabBiovortexWalkingTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "성인(18세 이상)",
    price: "¥3,800",
    note: "공식 페이지에 안내된 금액이며 고정 요금이 아닙니다. teamLab은 성인 입장료에 변동 요금제를 적용한다고 밝히고 있어, 선택한 날짜와 입장 시간에 따라 달라집니다",
  },
  {
    ticket: "13~17세",
    price: "¥2,800",
    note: "이 요금으로 입장하려면 입장 게이트에서 신분증을 제시해야 합니다",
  },
  { ticket: "4~12세", price: "¥1,800", note: "변동 요금이 아닌 고정 요금입니다" },
  { ticket: "3세 이하", price: "무료", note: "입장권이 필요 없습니다" },
  {
    ticket: "장애인 할인",
    price: "¥1,900",
    note: "장애인 수첩 소지자와 동반자 1명에게 적용되며, 입장할 때 수첩을 보여 줘야 합니다",
  },
  {
    ticket: "Flexible Pass",
    price: "¥12,000",
    note: "성인, 어린이 공통입니다. 날짜만 지정하고 운영 시간 중 언제든 입장할 수 있어, 방문 당일의 세부 일정이 정해지지 않았을 때 이용하기 좋은 입장권입니다",
  },
  {
    ticket: "현장 구매",
    price: "+¥200",
    note: "현장에서 입장권을 구매하면 온라인 요금보다 ¥200이 더 비쌉니다. Entrance Pass와 Flexible Pass 모두 같습니다",
  },
];

const hoursRows = [
  { item: "운영 시간", value: "9:00~21:00", note: "teamLab이 공개한 시간이며, 변경될 수 있다고 안내되어 있습니다" },
  { item: "입장 마감", value: "19:30", note: "폐관 1시간 30분 전입니다. 저녁 일정은 이 시간을 기준으로 짜야 합니다" },
  {
    item: "관람 시간 제한",
    value: "없음",
    note: "공식 FAQ에 따르면 입장한 뒤에는 관람 시간에 제한이 없습니다",
  },
  {
    item: "재입장",
    value: "불가",
    note: "퇴장 후에는 재입장할 수 없으므로 식사를 미리 마치고, 관람은 한 번에 이어서 하도록 계획하세요",
  },
  {
    item: "공개된 휴관일",
    value: "2026년 12월 15일(화), 2027년 1월 19일(화), 2027년 2월 9일(화)",
    note: "요일이 아니라 날짜별로 공개되고 변경될 수 있다고 안내되어 있으므로, 정기 휴관 요일이 있다고 단정하지 말고 방문 날짜를 확인하세요",
  },
  {
    item: "Teahouse in a Sea of Light",
    value: "10:30~20:45",
    note: "라스트 오더 20:00. teamLab이 공개한 시간 기준, 관내에서 차를 마실 수 있는 공간입니다",
  },
  {
    item: "Sketch Factory(기념품 숍)",
    value: "11:00~21:00",
    note: "Graffiti Nature와 Sketch Ocean 작품에서 그린 그림을 배지, 자석, 티셔츠, 에코백으로 만들어 주는 곳입니다",
  },
  {
    item: "평균 관람 소요 시간",
    value: "약 2.5시간",
    note: "teamLab 공식 FAQ 기준으로 대부분 약 2.5시간 머뭅니다. 클룩 상품 페이지는 1~2시간을 권장하지만 관람 시간을 더 여유 있게 잡으세요",
  },
];

const bookingRows = [
  {
    q: "입장권은 언제부터 판매하나요?",
    a: "방문하는 달의 2개월 전 달 1일 무렵부터 판매합니다. 예를 들어 2월 방문 입장권은 12월 1일 무렵부터 예매할 수 있습니다. teamLab 공식 FAQ는 주말과 공휴일은 매진될 수 있으니 날짜가 정해지면 바로 사라고 안내합니다.",
  },
  {
    q: "입장 시간이 정해져 있나요?",
    a: "네. 일반 Entrance Pass는 날짜와 입장 시간을 지정해서 사므로, 고른 입장 시간에 따라 안내되는 요금이 달라집니다. 예외는 Flexible Pass로, 날짜만 지정하고 운영 시간 중 원하는 때에 입장할 수 있습니다.",
  },
  {
    q: "날짜를 바꿀 수 있나요?",
    a: "teamLab 공식 티켓 사이트에서 산 입장권은 바꿀 수 있습니다. QR 입장권에 있는 'Modify ticket date'를 눌러 최대 3회, 입장권에 적힌 시간의 2시간 전까지 바꿀 수 있습니다. 다른 판매처에서 구매한 입장권에는 각 판매처의 규정이 적용되므로 결제 전에 예약 화면의 조건을 확인하세요.",
  },
  {
    q: "날짜에 따라 요금이 달라지나요?",
    a: "성인은 그렇습니다. teamLab은 성인 입장료에 변동 요금제를 적용하며 날짜와 시간에 따라 달라진다고 밝힙니다. ¥3,800은 공식 페이지에 안내된 금액이고, 13~17세, 4~12세, 무료 요금은 고정입니다.",
  },
  {
    q: "현장에서 입장권을 살 수 있나요?",
    a: "해당 시간대의 입장권이 매진되지 않았다면 살 수 있습니다. 당일에는 공식 티켓 사이트나 미술관의 발권기에서 살 수 있습니다. 현장에서 사면 온라인 요금보다 ¥200 비싸고, 이미 매진된 날짜는 발권기에서도 살 수 없으므로 주말, 공휴일, 저녁 입장 시간이라면 현장 구매는 대안으로만 생각하세요.",
  },
  {
    q: "무엇을 챙겨 가야 하나요?",
    a: "QR 입장권, 그리고 일행 중 13~17세가 있다면 신분증을 챙기세요. 입장 게이트에서 해당 연령의 신분증을 확인합니다. 유모차는 관내에 가지고 들어갈 수 없고 짐 보관 장소에 맡겨야 합니다.",
  },
];

const venueRows = [
  {
    venue: "팀랩 바이오보텍스 교토",
    where: "미나미구, 교토역에서 도보 7분",
    what: "4개 층, 10,000m² 이상, 작품 50점 이상. 일본에서 가장 큰 teamLab 미술관",
    when: "9:00~21:00, 입장 마감 19:30, 지정 시간 입장 또는 Flexible Pass",
    adult: "¥3,800(변동 요금)",
  },
  {
    venue: "팀랩 플래닛 도쿄",
    where: "도쿄 도요스",
    what: "맨발로 관람하며, 성인 무릎 높이까지 물이 차 있는 구역이 있음",
    when: "낮과 저녁, 30분 단위 지정 시간 입장",
    adult: "¥3,800부터",
  },
  {
    venue: "팀랩 보더리스",
    where: "도쿄 아자부다이 힐스",
    what: "정해진 경로 없이 걸어서 둘러보는 미로 구조",
    when: "낮과 저녁, 지정 시간 입장 또는 Flexible Pass",
    adult: "¥3,400부터",
  },
  {
    venue: "팀랩 보태니컬 가든 오사카",
    where: "오사카 나가이 식물원",
    what: "실제 운영 중인 식물원 안의 야외 전시",
    when: "야간에만 운영, 18:00 이후 개장",
    adult: "¥1,800(변동 요금)",
  },
];

const steps = [
  {
    title: "방문 날짜가 휴관일인지 확인하기",
    desc: "가장 먼저, 가장 쉽게 피할 수 있는 실수부터 확인하세요. teamLab은 2026년 12월 15일, 2027년 1월 19일, 2월 9일을 휴관일로 공개하고 휴관일은 변경될 수 있다고 안내하므로, 매주 쉬는 요일을 짐작하지 말고 공식 일정표에서 방문 날짜를 확인하세요.",
  },
  {
    title: "요금을 비교하기 전에 입장 시간 정하기",
    desc: "성인 입장료는 날짜와 시간에 따라 달라지는 변동 요금이므로, 흔히 보이는 ¥3,800은 최저 요금입니다. 교토 일정에 넣을 수 있는 입장 시간을 하나씩 눌러 보고, 일정표에 표시되는 금액을 비교한 다음 정하세요.",
  },
  {
    title: "Entrance Pass와 ¥12,000 Flexible Pass 중 고르기",
    desc: "Entrance Pass가 더 저렴하지만 입장 시간이 정해집니다. Flexible Pass는 날짜만 지정하고 운영 시간 중 언제든 입장할 수 있어서, 사찰 관람이 길어질 수 있는 날이라면 추가 요금을 낼 만합니다.",
  },
  {
    title: "여행 일정에 맞는 조건의 판매처 고르기",
    desc: "QR 입장권에서 날짜를 최대 3회 바꿀 수 있는 곳은 teamLab 공식 티켓 사이트입니다. 클룩에서는 영어 화면으로 결제할 수 있고 해외 발급 카드도 사용할 수 있으며, GetYourGuide에서도 같은 미술관 입장권을 팝니다. 한 곳에서 원하는 시간대의 입장권이 매진됐을 때 유용합니다.",
  },
  {
    title: "가는 길과 저녁 일정 정하기",
    desc: "teamLab이 공개한 도보 시간은 교토역 하치조히가시구치에서 7분, 게이한선 시치조역에서 11분입니다. 입장 마감 19:30, 폐관 21:00이므로 늦은 시간에 입장해도 시내를 가로지르는 버스가 아니라 걸어서 역으로 돌아올 수 있습니다. 숙소를 교토역 주변에 잡을 이유가 됩니다.",
  },
  {
    title: "유모차는 맡기고 신분증 규정 확인하기",
    desc: "공식 FAQ에 따르면 유모차는 관내에 가지고 들어갈 수 없고 짐 보관 장소에 맡겨야 합니다. 또한 ¥2,800 요금으로 입장하는 13~17세는 입장 게이트에서 신분증을 보여 줘야 합니다. 몇 주 전에 예매했다면 잊기 쉬운 부분입니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "팀랩 교토 입장료는 얼마인가요?",
    a: `${RECHECKED}에 확인한 팀랩 바이오보텍스 교토의 공식 요금은 18세 이상 성인 ¥3,800, 13~17세 ¥2,800, 4~12세 ¥1,800, 3세 이하는 무료이며, 현장에서 입장권을 구매하면 ¥200이 추가됩니다. 성인 요금은 주의해서 봐야 합니다. teamLab은 성인 입장료에 변동 요금제를 적용한다고 밝히고 있어 선택한 날짜와 입장 시간에 따라 달라지며, ¥3,800은 최저 요금입니다. 성인과 어린이 공통으로 ¥12,000인 Flexible Pass도 있으며, 날짜만 지정하고 운영 시간 중 언제든 입장할 수 있습니다. 13~17세는 입장 게이트에서 신분증을 보여 줘야 하므로, 일행 중 해당하는 사람이 있다면 여권을 챙기세요.`,
  },
  {
    q: "팀랩 바이오보텍스 교토 운영 시간은 어떻게 되나요?",
    a: `팀랩 교토는 9:00~21:00에 운영하고 입장 마감은 19:30입니다. ${RECHECKED}에 확인한 teamLab 공식 시간이며 변경될 수 있다고 안내되어 있습니다. 공식 FAQ에 따르면 입장한 뒤에는 관람 시간에 제한이 없고 대부분 약 2.5시간 머무르므로, 모두 둘러보려면 18:30 무렵까지 입장하세요. 공개된 휴관일은 2026년 12월 15일, 2027년 1월 19일, 2027년 2월 9일입니다. 관내의 Teahouse in a Sea of Light는 10:30~20:45(라스트 오더 20:00), Sketch Factory 상점은 11:00~21:00에 운영합니다. 재입장은 할 수 없으므로 관람은 한 번에 이어서 하도록 계획하세요.`,
  },
  {
    q: "온라인과 현장 요금이 같나요?",
    a: `아니요. 온라인이 ¥200 저렴합니다. teamLab은 현장에서 사는 입장권에 온라인 요금보다 ¥200을 더 받으며, Entrance Pass와 ¥12,000 Flexible Pass 모두 같습니다. 원하는 입장 시간을 미리 확보하는 방법도 온라인 예매뿐입니다. 당일에는 공식 티켓 사이트와 미술관 발권기에서 해당 시간대의 입장권이 매진되지 않았을 때만 살 수 있습니다. ${RECHECKED}에 teamLab의 미술관 공식 페이지에서 확인했습니다.`,
  },
  {
    q: "팀랩 바이오보텍스 교토는 미리 예매해야 하나요?",
    a: `네. 입장권은 방문하는 달의 2개월 전 달 1일 무렵부터 판매하며, teamLab 공식 FAQ는 주말과 공휴일은 매진될 수 있다고 안내합니다(${RECHECKED} 확인). 일반 Entrance Pass는 날짜와 입장 시간을 지정해서 사므로, 미리 예매하는 것은 돈을 아끼기 위해서가 아니라 원하는 입장 시간을 고르기 위해서입니다. teamLab은 개관 후 9개월 동안 방문객이 100만 명을 넘었다고 발표했으므로, 주말이나 공휴일 입장 시간은 미리 확보해 두는 것이 좋습니다. 일찍 예매해도 일정 변경 부담이 적습니다. teamLab 공식 티켓 사이트에서 산 입장권은 QR 입장권에서 최대 3회 날짜를 바꿀 수 있습니다. ${CHECKED} 확인.`,
  },
  {
    q: "교토역에서 팀랩 교토까지 어떻게 가나요?",
    a: `교토역 하치조히가시구치에서 걸어서 약 7분입니다. 하치조 출구는 역 남쪽, 신칸센 개찰구가 있는 쪽이며, ${RECHECKED}에 확인한 teamLab 공식 시간입니다. 게이한선을 이용하면 시치조역에서 걸어서 약 11분입니다. 팀랩 바이오보텍스 교토의 주소는 미나미구 히가시쿠조 히가시이와모토초 21-5이므로, 도착하는 날 체크인 전 오후나 떠나는 날 아침에 짐을 역 코인 로커에 맡기고 들를 수 있습니다.`,
  },
];

const SAME_DAY_KO: Partial<KlookSameDayCard>[] = [
  {
    label: "교토와 팀랩 바이오보텍스 워킹 투어",
    kind: "투어",
    ctaLabel: "교토와 팀랩 워킹 투어 보기 →",
    why: "가이드와 함께 니시혼간지와 교토역 라이트 쇼를 감상하고, 팀랩 바이오보텍스 안에서 마칩니다.",
  },
  {
    label: "교토역 주변 호텔",
    kind: "호텔",
    ctaLabel: "교토역 호텔 보기 →",
    why: "입장 마감 19:30, 폐관 21:00이고, 하치조히가시구치까지 걸어서 7분이면 돌아올 수 있습니다.",
  },
  {
    label: "교토 일일 투어: 후시미 이나리, 아라시야마, 기요미즈데라",
    kind: "일일 투어",
    ctaLabel: "교토 일일 투어 보기 →",
    why: "낮 시간대 관광에 적합한 상품입니다. 미술관과 같은 교토역 하치조 쪽에서 출발하는 가이드 투어입니다.",
  },
];
const sameDayCards: KlookSameDayCard[] = teamlabKyotoSameDayCards.map((card, i) =>
  withKlookLocale(card, LOCALE, SAME_DAY_KO[i] ?? {}),
);

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "교토와 팀랩 바이오보텍스 워킹 투어",
    ctaLabel: "교토 워킹 투어 보기 →",
    why: "미술관 관람만으로는 하루 일정이 되지 않으므로, 입장 전 일정으로 이용하기 좋은 상품입니다. 가까운 거리에 있는 니시혼간지와 교토역 라이트 쇼를 감상하고 팀랩 안에서 마칩니다.",
  },
  {
    label: "교토역 주변 호텔",
    ctaLabel: "클룩에서 교토역 호텔 보기 →",
    why: "입장 마감 19:30, 폐관 21:00이므로 늦은 시간에 입장해도 버스가 아니라 걸어서 돌아올 수 있습니다. 미술관은 역 하치조 동쪽 출구(하치조히가시구치)에서 걸어서 7분입니다.",
  },
  {
    label: "교토 주요 관광지 일일 버스 투어",
    ctaLabel: "교토 하이라이트 투어 보기 →",
    why: "해가 진 뒤에 끝나는 하루의 낮 일정입니다. 기요미즈데라, 금각사, 후시미 이나리, 아라시야마를 가이드와 함께 하루에 둘러보고, 저녁 입장 시간에 맞춰 시내로 돌아옵니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "입장은 시간이 지정된 QR 코드로 하고, 날짜 변경도 티켓 사이트에서 합니다. 역 와이파이에 의존하기보다 모바일 데이터를 미리 준비해 두면 편합니다.",
  },
];
const tripPrepItems: KlookTripPrepItem[] = teamlabKyotoTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(kyotoTeamlabBiovortexWalkingTour, LOCALE, {
    title: "교토와 팀랩 바이오보텍스 워킹 투어",
    desc: "니시혼간지와 교토역 라이트 쇼를 감상하고 팀랩 바이오보텍스 안에서 마치는 그룹 워킹 투어로, 가이드와 함께하는 오후 일정 끝에 미술관을 넣을 수 있습니다",
  }),
  withKlookLocale(kyotoHighlightBusTour, LOCALE, {
    title: "교토 일일 하이라이트 버스 투어",
    desc: "기요미즈데라, 금각사, 후시미 이나리, 아라시야마 대나무 숲을 가이드와 함께 하루에 둘러봅니다",
  }),
  withKlookLocale(saganoRomanticTrainTicket, LOCALE, {
    title: "사가노 토롯코 열차 탑승권",
    desc: "토롯코 사가역에서 토롯코 가메오카역까지 가는 토롯코 열차 편도 좌석으로, 결제할 때 호차와 좌석 번호를 고릅니다",
  }),
  withKlookLocale(kyotoKimonoYumeyakata, LOCALE, {
    title: "교토 기모노 대여: 유메야카타",
    desc: "500가지가 넘는 디자인이 있고, 반납 방법 세 가지를 모두 안내합니다. 당일 17:30까지 매장 반납, 다음 날 9:00~17:00 반납(유료), 택배 반납(유료)입니다",
  }),
];

const STAY_KO = [
  { area: "교토역", why: "관광객이 주로 이용하는 100번, 101번 버스의 출발 지점이고, 가라스마선 지하철역이 있으며, 간사이 공항에서 오는 하루카의 종착역입니다." },
  { area: "가라스마오이케·시조", why: "가라스마선과 도자이선 두 지하철 노선이 만나는 유일한 곳이라 버스를 이용하지 않고 교토 시내 여러 방향으로 이동할 수 있습니다." },
  { area: "기온·히가시야마", why: "교토역에서 100번 버스, 도자이선 산조케이한역과 히가시야마역을 이용할 수 있고, 기요미즈데라까지 걸어갈 수 있습니다." },
  { area: "아라시야마", why: "시내버스와 두 지하철 노선이 닿지 않는 유일한 숙박 지역입니다. 대신 JR 사가노선과 게이후쿠 란덴이 다니므로, 당일치기 관광객이 오기 전에 대나무 숲과 도게츠교를 걸어서 둘러볼 수 있습니다." },
];
const stayAreas = whereToStayKyotoAreas.map((area, i) => withKlookLocale(area, LOCALE, STAY_KO[i] ?? {}));

const gygListings = [
  {
    ...gygTeamlabBiovortexKyoto,
    title: "팀랩 바이오보텍스 교토",
    what: "일본에서 가장 큰 teamLab 미술관의 GetYourGuide 상품 페이지로, 날짜를 지정하는 입장권을 팝니다",
  },
  {
    ...gygKyotoEntryTickets,
    title: "교토 관광지 입장권",
    what: "교토 상품 중 입장권만 모은 페이지로, 이 미술관과 교토의 다른 유료 관광지 입장권을 함께 확인할 수 있습니다",
  },
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "팀랩 바이오보텍스 교토 입장권" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoTeamlabKyotoTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            공식 입장료, 운영 시간, 휴관일을 2026년 12월 6일에 다시 확인했습니다. 교토역에서 걸어서 7분 거리에 있는 일본 최대 규모의 teamLab 미술관입니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금 확인", "9:00~21:00, 입장 마감 19:30", "플래닛, 보더리스와 비교"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>팀랩 교토 입장료</strong>(공식 명칭 <strong>팀랩 바이오보텍스 교토</strong>, teamLab Biovortex Kyoto)는 18세 이상 성인 <strong>¥3,800</strong>, 13~17세 <strong>¥2,800</strong>, 4~12세 <strong>¥1,800</strong>, 3세 이하 무료이며, 현장에서 사면 <strong>¥200</strong>이 추가됩니다. 성인 요금은 날짜와 입장 시간에 따라 달라지므로 ¥3,800은 최저 요금이고, <strong>¥12,000 Flexible Pass</strong>는 날짜만 지정합니다. 운영 시간은 <strong>9:00~21:00(입장 마감 19:30)</strong>이고, 대부분의 관람객은 <strong>약 2.5시간</strong> 동안 관람합니다. 미술관은 <strong>교토역 하치조히가시구치에서 걸어서 7분</strong>이며, 입장권은 방문하는 달의 2개월 전 달 1일 무렵부터 판매합니다. teamLab 공식 정보 기준, 최종 확인일 {RECHECKED_ISO}.
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              팀랩 교토 입장권 예매하기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText}>
            <strong>팀랩 바이오보텍스 교토</strong>는 <strong>2025년 10월 7일</strong> 미나미구 히가시쿠조 히가시이와모토초 21-5에 문을 열었습니다. 일본에서 가장 큰 teamLab 미술관으로, 4개 층, 10,000m² 이상의 공간에 작품 50점 이상이 전시되어 있으며, 교토역 하치조히가시구치에서 <strong>걸어서 7분</strong> 거리입니다. 관람 시간에 제한은 없지만 재입장은 할 수 없고, 공개된 휴관일은 2026년 12월 15일, 2027년 1월 19일, 2월 9일입니다. 도쿄에 있는 두 팀랩 미술관과는 별개의 미술관이며, 같은 전시를 옮겨 온 것이 아닙니다.
          </p>
        </section>

        {/* Q1 — price, directly under the lead answer (C01, 2026-12-06) */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>팀랩 교토 입장료는 얼마인가요?</h2>
          <p className={styles.bodyText}>
            팀랩 교토 입장료는 성인 ¥3,800(날짜와 시간에 따른 변동 요금), 13~17세 ¥2,800, 4~12세 ¥1,800, 3세 이하 무료이고, 현장 구매는 ¥200이 추가됩니다. teamLab 공식 요금, {RECHECKED_ISO} 확인.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["입장권", "요금", `설명(${RECHECKED} 확인)`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {RECHECKED_ISO}</strong>, 출처:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">팀랩 바이오보텍스 교토 공식 페이지</a>. 이 페이지에는 성인 입장료에 변동 요금제를 적용하며 날짜와 시간에 따라 달라진다고 적혀 있습니다. 표의 금액은 공식 페이지의 입장권 데이터를 기준으로 하며, 실제 결제 금액은 결제 화면에서만 확인할 수 있습니다. 다른 관광지의 공식 요금은{" "}
            <Link href="/ko/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              일본 관광지 입장권 가격표
            </Link>
            에서 볼 수 있습니다.
          </p>

          <h2 className={styles.pickName} style={{ marginTop: "1.75rem", marginBottom: "0.6rem" }}>
            온라인과 현장 요금이 같나요?
          </h2>
          <p className={styles.bodyText}>
            <strong>아니요. ¥200 차이가 납니다.</strong> teamLab은 현장에서 사는 입장권에 온라인 요금보다 ¥200을 더 받으며, Entrance Pass와 Flexible Pass 모두 같습니다. 당일에도 공식 티켓 사이트나 미술관 발권기에서 살 수 있지만 해당 시간대의 입장권이 매진되지 않았을 때만 가능합니다. 그래서 미리 온라인으로 사는 편이 더 저렴하고 확실합니다. {CHECKED} 확인.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              팀랩 교토 온라인 예매 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="팀랩 교토를 예매했다면, 일본에 도착하기 전에 모바일 데이터도 준비하세요." />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>성인 / 4~12세</p>
                <p className={styles.verdictStatValue}>¥3,800 / ¥1,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>운영 시간</p>
                <p className={styles.verdictStatValue}>9:00~21:00, 입장 마감 19:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가는 방법</p>
                <p className={styles.verdictStatValue}>교토역에서 도보 7분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>Flexible Pass</p>
                <p className={styles.verdictStatValue}>¥12,000, 날짜만 지정</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 날짜만이 아니라 입장 시간까지 정해서 예매하세요. 성인 요금은 변동 요금이라 방문 날짜의 일정표에 표시되는 금액이 실제 요금입니다. 교토 일정이 바뀔 수 있다면 teamLab 공식 사이트에서 사세요. 날짜를 3회까지 바꿀 수 있는 입장권입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                팀랩 교토 티켓 예매 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="입장 시간 앞뒤로 함께 예약할 것: 가는 길, 낮 일정, 숙소" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>위치</span>
          <h2 className={styles.sectionTitle}>팀랩 바이오보텍스 교토는 어디에 있나요?</h2>
          <p className={styles.bodyText}>
            주소는 <strong>교토시 미나미구 히가시쿠조 히가시이와모토초 21-5</strong>입니다. 핵심은 <strong>7분</strong>입니다. teamLab이 공개한 교토역 <strong>하치조히가시구치</strong>에서의 도보 시간입니다. 하치조 출구는 교토역 남쪽의 신칸센 개찰구 방면에 있습니다. 게이한선을 이용하면 시치조역에서 걸어서 약 11분입니다. 교토역은 간사이 공항에서 오는 하루카의 종착역이라,{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>(1일 ¥2,700, 하루카
            포함)로 도착한 날 짐을 맡기고 바로 들를 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            그래서 이 미술관은 교토 여행 일정에 넣기가 쉽습니다. 교토의 주요 관광지는 대부분 버스를 타거나 지하철을 갈아타야 하지만, 이곳은 도착하는 날 체크인 전 오후나 떠나는 날 아침에 짐을 역 코인 로커에 맡기고 걸어서 다녀올 수 있습니다. 이 미술관에 갈 때는 <strong>교토역 주변 숙소</strong>가 평소보다 더 편리합니다. 19:00에 입장해도 폐관 후 교통편 때문에 서두를 필요가 없습니다. 그 밖의 관광지로 가는 버스와 지하철 두 노선의 이용 방법은{" "}
            <Link href="/guides/transport/kyoto-transportation" hrefLang="en" style={linkStyle}>
              교토 교통 가이드(영어)
            </Link>
            에서 정리했고,{" "}
            <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={linkStyle}>
              교토 숙소 가이드(영어)
            </Link>
            에서는 같은 기준으로 숙박 지역을 비교했습니다.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            주소와 두 역에서의 도보 시간은 {CHECKED}에 확인했습니다. 역에서의 도보 시간은 teamLab 공식 페이지, 상세 주소는 클룩의 미술관 상품 페이지 기준입니다. 미술관은 2025년 10월 7일에 개관했고, teamLab은 일본 최대 규모라고 밝히고 있습니다. 4개 층, 10,000m² 이상의 공간에 작품 50점 이상이 전시되어 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>운영 시간</span>
          <h2 className={styles.sectionTitle}>팀랩 바이오보텍스 교토 운영 시간은 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            팀랩 바이오보텍스 교토는 9:00~21:00에 운영하고 입장 마감은 19:30이며, 입장한 뒤에는 관람 시간에 제한이 없고 대부분 약 2.5시간 머뭅니다. 공개된 휴관일은 2026년 12월 15일, 2027년 1월 19일, 2월 9일입니다. 저녁 일정은 폐관 시간이 아니라 입장 마감 시간을 기준으로 짜세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["항목", "내용", "참고"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.value}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            <strong>최종 확인: {RECHECKED_ISO}</strong>, 출처:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener">팀랩 바이오보텍스 교토 공식 페이지</a>(운영 시간, 입장 마감, 재입장, 휴관일, Sketch Factory, 모두 변경될 수 있다고 안내)와{" "}
            <a href={OFFICIAL_FAQ_URL} target="_blank" rel="noopener">공식 FAQ</a>(관람 시간 제한 없음, 대부분 약 2.5시간, &ldquo;운영 시간은 계절에 따라 다름&rdquo;). 1~2시간은 클룩 상품 페이지에 적힌 시간입니다. 공개된 휴관일 3일 외의 휴관일은 아직 발표되지 않았으므로 방문 날짜를 일정표에서 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>팀랩 교토는 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText}>
            네. 다만 매진 때문만은 아닙니다. 입장 시간이 정해져 있으므로, 미리 예매하는 것은 돈을 아끼기 위해서가 아니라 원하는 입장 시간을 고르기 위해서입니다. 일정 변경 부담도 생각보다 적습니다. teamLab 공식 사이트에서 산 입장권은 날짜를 최대 3회 바꿀 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["질문", `teamLab 공식 안내(${CHECKED} 확인)`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            판매처는 세 곳이고 조건이 서로 다릅니다. teamLab 공식 티켓 사이트는 QR 입장권에서 날짜를 3회 바꿀 수 있습니다. 클룩에서는 영어 화면으로 결제할 수 있고 해외 발급 카드도 사용할 수 있으며, 관람 시간으로 1~2시간을 권장합니다. GetYourGuide에서도 같은 미술관 입장권을 팔기 때문에, 한 곳에서 원하는 시간대의 입장권이 매진된 날에 도움이 됩니다. 개관 후 9개월 동안 방문객이 100만 명을 넘었다고 발표한 미술관이므로 당일 구매에 의존하지 않는 것이 좋습니다.
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 티켓 보기 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            <KlookLink href={WALKING_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              가이드와 함께하는 교토 투어 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>팀랩 교토와 팀랩 도쿄 중 어디가 더 좋을까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대부분은 숙박하는 도시를 기준으로 정하면 됩니다. 네 곳은 같은 전시를 옮겨 놓은 것이 아니라 서로 다른 미술관입니다. 교토가 확실히 나은 점은 규모와 접근성입니다. 네 곳 중 가장 크고, 신칸센역에서 걸어서 7분 안에 갈 수 있는 곳은 여기뿐입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["시설", "위치", "특징", "운영 시간", "성인 요금"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            교토 정보는 {CHECKED}에 확인했고, 나머지 세 곳은{" "}
            <Link href="/ko/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              팀랩 플래닛 가이드
            </Link>
            ,{" "}
            <Link href="/ko/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              팀랩 보더리스 가이드
            </Link>
            ,{" "}
            <Link href="/ko/guides/attractions/teamlab-botanical-garden-osaka-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              팀랩 보태니컬 가든 오사카 가이드
            </Link>
            에서 각 가이드에 적힌 확인 날짜 기준으로 확인한 금액입니다. 네 곳 모두 성인 요금이 날짜에 따라 달라지므로 각 금액은 최저 요금입니다.
          </p>
        </section>

        <KlookTripPrep
          label="같은 날 함께 예약"
          heading="팀랩 입장 시간 앞뒤로 무엇을 함께 예약하면 좋을까요?"
          intro="미술관 관람은 하루 중 몇 시간이면 끝나고, 역 바로 옆에 있어서 하루의 시작이나 끝에 넣기 좋습니다. 신칸센 개찰구에서 걸어서 7분 거리의 지정 시간 입장과 함께 이용하기 좋은 상품입니다."
          items={tripPrepItems}
        />

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>팀랩 교토는 어떻게 예매하나요?</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              팀랩 교토 티켓 보기 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            교토역 근처의 실내 관광지로는 <Link href="/guides/attractions/kyoto-aquarium-tickets" hrefLang="en" style={linkStyle}>교토 수족관(영어)</Link>과 우메코지 공원의 <Link href="/guides/attractions/kyoto-railway-museum-tickets" hrefLang="en" style={linkStyle}>교토 철도박물관(영어)</Link>도 있습니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="미술관과 함께 보내는 교토의 하루"
          intro="지정 시간 입장 앞뒤에 넣기 좋은 상품입니다. 미술관 안에서 끝나는 워킹 투어, 버스로 하루가 걸릴 주요 관광지 네 곳을 가이드와 함께 둘러보는 투어, 교토의 대표적인 체험 두 가지입니다. 방문 날짜의 예약 가능 여부와 현재 요금은 상품 페이지에서 확인하세요."
          tours={tourPicks}
        />

        <KlookStayAreas
          heading="늦은 입장 시간에 맞는 숙박 지역"
          intro="입장 마감은 19:30, 폐관은 21:00입니다. 그래서 교토역 주변 숙소가 이 미술관에는 가장 편합니다. 숙소까지 걸어서 7분이면 돌아갈 수 있습니다. 나머지 세 지역은 여행의 다른 일정을 위한 선택지입니다."
          areas={stayAreas}
        />

        <GygCompare
          slug={GYG_SLUG}
          heading="GetYourGuide에서도 판매합니다"
          intro="이 미술관의 입장권은 다른 판매처도 알아 두면 편리합니다. teamLab은 이 미술관의 입장권을 날짜와 입장 시간별로 판매하므로, 붐비는 날에는 어디가 더 저렴한지보다 어디에 원하는 입장 시간이 남아 있는지가 중요합니다."
          listings={gygListings}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "팀랩 후쿠오카 입장권 2026: 요금, 운영 시간, 예매(영어)" },
            { href: "/ko/guides/attractions/teamlab-planets-tickets", title: "팀랩 플래닛 예약 2026: 티켓 가격, 운영 시간, 가는 법" },
            { href: "/ko/guides/attractions/teamlab-borderless-tickets", title: "팀랩 보더리스 티켓(2026): 가격, 지정 시간 입장, 구매 경로" },
            { href: "/ko/guides/attractions/teamlab-botanical-garden-osaka-tickets", title: "팀랩 보태니컬 가든 오사카 입장료는 얼마일까? 성인 ¥1,800" },
            { href: "/guides/attractions/things-to-do-kyoto", title: "교토에서 즐길 거리(2026): 사전 예약이 필요한 곳과 예약 없이 방문할 수 있는 곳(영어)" },
            { href: "/guides/attractions/where-to-stay-in-kyoto", title: "교토 숙소(2026): 철도와 버스 접근성으로 비교한 숙박 지역(영어)" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "교토 기모노 대여(2026): 요금, 매장, 포함 사항(영어)" },
            { href: "/guides/transport/kyoto-transportation", title: "교토 교통(2026): 관광지별 이동 방법과 요금(영어)" },
            { href: "/ko/guides/attractions/japan-attraction-ticket-prices", title: "일본 관광지 입장권 가격 2026: 공식 요금과 예약 규정" },
            { href: "/guides/attractions", title: "일본에서 즐길 거리 더 보기(영어) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>날짜만이 아니라 입장 시간까지 정하세요</h2>
            <p className={styles.ctaBannerDesc}>
              성인 입장료는 날짜와 시간에 따라 달라지는 변동 요금이므로, 방문 날짜의 일정표에 표시되는 금액이 실제 요금입니다. 입장 마감은 19:30이고, 미술관은 교토역에서 걸어서 7분이며, 공식 사이트에서 산 입장권은 날짜를 3회까지 바꿀 수 있습니다.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                팀랩 교토 티켓 보기 →
              </KlookLink>
              <GygCompareButton slug={GYG_SLUG} listing={gygTeamlabBiovortexKyoto} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
