import type { ReactNode } from "react";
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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  fujiPhotographyDayTour,
  fujikawaguchikoHotels,
  kawaguchikoPrivateDayTour,
  kawaguchikoYamanakakoBusTour,
  klookEsim,
  mtFujiPass,
  tokyoMtFujiHighwayBus,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/kawaguchiko-day-trip-from-tokyo) section by
// section as of 2026-11-29 (task-jtk-20261129-TR03): same sections, tables, FAQ (5 in FAQPage +
// 10 more) and Klook CTAs in the same order. Every fare, time and date is the English page's
// (Fujikyu Bus, Keio, Fujikyu Railway, mtfujiropeway.jp, fujigokokisen.jp, vill.oshino.lg.jp,
// en.fujiyoshida.net and NAOJ, read 21 Oct and 17 Nov 2026); nothing is added. Title term:
// 가와구치코 당일치기 — the phrase Korean guides use (kr.trip.com, livejapan.com/ko, gltjp.com/ko).
// The Fuji Excursion is 후지카이유, as Korean guides write it. Station and line names follow the
// Korean fuji-q-highland-tickets page (바스타 신주쿠, 후지큐코선, 가와구치코역, 오쓰키).
// No Klook ad id of its own: the spare list was empty on 29 Nov 2026.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo";
const TITLE = "가와구치코 당일치기 2026: 가는 법, 버스·기차·투어";
const H1 = "도쿄에서 가와구치코 당일치기(2026): 버스, 기차, 투어 중 무엇이 나을까";
const DESC =
  "도쿄에서 가와구치코 당일치기: 신주쿠 버스 ¥2,200·1시간 45분, 후지카이유 특급 ¥4,200·1시간 53분. 투어와 비교해 예약하세요.";

/** Everything on this page except the Mt. Fuji Pass was read off its operator on this date. */
const CHECKED = dateLabel("2026-10-21", LOCALE);
/** The transport, sunset and ropeway figures re-read on 17 Nov 2026. */
const NOW = dateLabel("2026-11-17", LOCALE);
const LAST_CHECKED = "2026-11-17";
const PASS_CHECKED = dateLabel(PRICES.mtFujiPass.checked, LOCALE);

const TOUR_URL = klookFor(fujiPhotographyDayTour.url, LOCALE);
const BUS_URL = klookFor(tokyoMtFujiHighwayBus.url, LOCALE);
const LAKES_TOUR_URL = klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE);
const PASS_URL = klookFor(mtFujiPass.url, LOCALE);

const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const OFFICIAL = [
  { label: "후지큐 버스(신주쿠–가와구치코선, 게이오 버스와 공동 운행)", href: "https://bus.fujikyu.co.jp/en/highway/fujisan/shinjuku-kawaguchiko/" },
  { label: "게이오 고속버스 예매", href: "https://www.highwaybus.com/gp/index" },
  { label: "후지큐 철도 후지카이유 요금과 시간표", href: "https://www.fujikyu-railway.jp/fujikaiyuu/" },
  { label: "JR 동일본 후지산 안내", href: "https://www.jreast.co.jp/en/multi/fuji/about.html" },
];

// Table 1: the three ways from Tokyo to Kawaguchiko, verdict first.
const compareRows = [
  ["결론", "대부분의 당일치기에 가장 좋습니다. 가장 저렴하고 10~30분마다 출발합니다", "추레이토 오층탑이 목적이거나 도로가 막힐 것 같을 때 좋습니다", "하루에 5곳을 시간표 걱정 없이 돌고 싶을 때 좋습니다"],
  ["도쿄 → 가와구치코", "바스타 신주쿠 → 가와구치코역 약 1시간 45분, 환승 없음", "신주쿠 → 가와구치코 최단 1시간 53분, 환승 없음(후지카이유)", "도쿄 집합 장소에서 버스 한 대로 이동하며, 정해진 투어 일정에 따라 이동합니다"],
  ["편도 요금(성인)", "¥2,200, 온라인 결제 시 ¥2,000. 어린이는 반액", "¥4,200(운임 ¥2,580 + 특급 요금 ¥1,620)", "하루 상품으로 판매합니다. 날짜별 요금은 상품 페이지에서 확인하세요"],
  ["운행 횟수", "첫차 06:45, 가와구치코 출발 막차 20:15", "편도 하루 4편, 겨울 지정일에 1편 추가. 도쿄행 막차 17:41", "아침 출발 1회"],
  ["예매가 필요한가요?", "네, 좌석 지정제입니다. 탑승일 1개월 전부터 출발 10분 전까지 예매할 수 있습니다", "네, 전석 지정석입니다. 1개월 전 10:00부터 판매합니다", "네, 취소 조건은 상품 페이지에 나와 있습니다"],
  ["겨울 참고", "눈이나 교통 체증으로 도착이 늦어질 수 있고, 지연에 대한 환불은 없습니다", "도로를 이용하지 않으므로 눈이 오는 날에도 버스보다 영향을 덜 받습니다", "시간이 정해져 있어 후지산이 구름에 가려도 버스는 다음 장소로 이동합니다"],
];

// Table 2: a weekday by the clock, bus out and Fuji Excursion back.
const itineraryRows = [
  ["요약", "07:15 버스로 출발해 오전에는 호수, 점심 후에는 오층탑을 보고, 해가 지기 전 15:12 후지카이유로 돌아옵니다", "갈 때 ¥2,000~¥2,200, 올 때 ¥4,010"],
  ["07:15 → 09:00", "고속버스, 바스타 신주쿠(4층, 남쪽 출구) → 가와구치코역", "지정석이며, 06:45 버스는 08:30에 도착합니다"],
  ["09:10", "레드 라인 관광버스로 로프웨이나 오이시 공원으로 이동합니다. 후지산이 가장 잘 보이는 시간대입니다", "1회 ¥180부터, 1일 패스 ¥1,500"],
  ["12:00", "호숫가에서 점심을 먹고, 시간이 있으면 유람선을 탑니다", "유람선 성인 ¥1,000"],
  ["13:30", "가와구치코역에서 후지큐 열차로 몇 정거장 가서 시모요시다역에서 내립니다", "일반 열차로, 사전 예매가 필요 없습니다"],
  ["14:00", "아라쿠라야마 센겐 공원의 추레이토 오층탑, 계단 398개", "시모요시다역에서 걸어서 약 25분"],
  ["15:12 → 16:59", "후지카이유 36호, 시모요시다 → 신주쿠(주말은 16:58 도착)", "¥4,010이며, 버스와 함께 좌석을 예매하세요"],
  ["대안", "열차를 놓쳤다면 가와구치코역에서 20:15까지 운행하는 신주쿠행 버스를 이용할 수 있습니다", "지정석이므로 휴대폰으로 예매하세요"],
];

// Table 3: winter, December to February.
const winterRows = [
  ["요약", "일찍 출발해 16:30 무렵에는 돌아가는 버스나 열차에 탑승할 수 있도록 계획하세요. 12월 일몰은 16:33~16:43 무렵입니다", "일본 국립천문대(고후)"],
  ["일몰", "11월 15일 16:39, 12월 15일 16:34, 1월 15일 16:55, 2월 15일 17:27", "eco.mtk.nao.ac.jp"],
  ["후지산이 가장 잘 보이는 때", "겨울이 가장 맑은 계절이고, 아지랑이와 구름이 생기기 전인 오전이 오후보다 잘 보입니다", "japan.travel(일본정부관광국)"],
  ["도로", "눈, 빙판, 사고, 교통 체증으로 버스 도착이 늦어질 수 있고 지연에 대한 환불은 없으므로, 눈이 오는 날에는 열차를 이용하는 것이 더 안전합니다", "bus.fujikyu.co.jp"],
  ["로프웨이", "2026년 12월 7~17일 정기 점검으로 운행 중단, 11월 25~26일 단축 운영(상행 막차 15:00). 눈이나 빙판으로 운행 개시가 늦어지거나 하루 종일 운행이 중단될 수 있습니다", "mtfujiropeway.jp"],
  ["후지카이유 임시편", "93/94호는 평일 10월 22일~12월 29일과 1월 12일~2월 26일(1월 4~8일 제외), 81/78호는 주말과 공휴일 10월 24일~2월 28일", "fujikyu-railway.jp"],
];

const routeRows = [
  ["결론: 고속버스, 바스타 신주쿠 → 가와구치코역", "약 1시간 45분으로 안내", "성인 ¥2,200(온라인 예매 시 ¥2,000), 어린이 ¥1,100 / ¥1,000", "가장 무난한 선택입니다. 직행이라 환승이 없고 첫차는 06:45이며, 이 표의 경로 중 운행 편수가 가장 많습니다"],
  ["열차: 후지카이유 특급, 신주쿠 → 가와구치코", "최단 1시간 53분, 환승 없음", "성인 ¥4,200(운임 ¥2,580 + 특급 요금 ¥1,620)", "편도 하루 4편, 전석 지정석입니다. 추레이토 오층탑이 있는 시모요시다역에 정차합니다"],
  ["고속버스, 도쿄역 / 우에노", "약 130분", "성인 ¥2,300부터", "도쿄 서쪽보다 마루노우치나 우에노 쪽에 묵을 때 편리합니다"],
  ["고속버스, 시부야", "약 120분", "성인 ¥2,300부터", "가는 길에 후지큐 하이랜드와 후지산역에도 정차합니다"],
  ["고속버스, 하네다 공항 / 시나가와", "약 180분", "성인 ¥2,300부터", "공항에서 바로 출발할 수 있어 일본에 도착한 날 도쿄 시내를 거치지 않아도 됩니다"],
  ["열차: JR 주오선으로 오쓰키까지 간 뒤 후지큐코선으로 환승", "후지큐코선 구간 오쓰키 → 가와구치코", "성인 ¥1,170, 어린이 ¥590. 특급 요금 성인 ¥400 / 어린이 ¥200", "후지큐코선은 사철이므로 JR 패스는 오쓰키까지만 사용할 수 있고 이 구간은 따로 냅니다"],
];

const stopRows = [
  ["아라쿠라야마 센겐 공원(추레이토 오층탑)", "공식 안내에 입장료가 명시되어 있지 않습니다", "24시간 개방. 계절별 야간 조명은 16:00~21:50 사이", "공원 입구에서 계단 398개를 올라가야 합니다. 후지큐코선 시모요시다역에서 걸어서 약 25분", "en.fujiyoshida.net"],
  ["가와구치코 북쪽 호숫가의 오이시 공원", "무료로 산책할 수 있습니다", "출입구가 따로 없는 개방형 공원", "가와구치코역에서 레드 라인 관광버스", "bus.fujikyu.co.jp(버스 노선)"],
  ["후지산 파노라마 로프웨이", "2026년 11월 1일부터 왕복 성인 ¥1,200, 어린이 ¥600", "2026년 12월 7~17일 정기 점검으로 운행 중단", "하부역은 가와구치코 호숫가에 있으며, 역에서 레드 라인 버스로 한 정류장", "mtfujiropeway.jp"],
  ["가와구치코 유람선", "Appare 성인 ¥1,000 / 어린이 ¥500. Ensoleillé 편도 ¥1,000 / ¥500, 왕복 ¥1,800 / ¥900", "운항 시간은 계절별로 안내됩니다. 방문 날짜의 운항 시간은 운영사 홈페이지에서 확인하세요", "로프웨이역 근처 가와구치코 호숫가에서 승선", "fujigokokisen.jp"],
  ["오시노 핫카이(용천수 연못 8곳)", "무료. 소코나시 연못만 유료 성인(중학생 이상) ¥300, 어린이 ¥150, 1세~미취학 ¥100", "연못은 24시간 볼 수 있습니다. 소코나시 연못은 한노키바야시 자료관 부지 안에 있으며 09:00~17:00", "가와구치코역이나 후지산역에서 버스. 호수에서 떨어진 내륙에 있습니다", "vill.oshino.lg.jp"],
];

const passRows = [
  ["가와구치코 관광버스 1일 패스", "¥1,500", "¥750", "가와구치코, 사이코, 모토스코 주변 레드·그린·블루 라인을 무제한으로 탈 수 있습니다"],
  ["가와구치코 관광버스 2일 패스", "¥2,000", "¥1,000", "같은 세 노선을 연속 이틀 동안 탈 수 있습니다. 하룻밤 묵을 때만 이득입니다"],
  ["관광버스 1회 승차", "¥180부터", "—", "이동 구간에 따라 요금이 달라지며 사전 예약은 필요 없습니다. 레드 라인은 시간표대로 다니는 노선버스입니다"],
  ["Mt. Fuji Pass 1일권", PRICES.mtFujiPass.adult, PRICES.mtFujiPass.child, "후지산 지역 전체의 버스와 열차를 무제한으로 타고 로프웨이와 유람선도 이용할 수 있습니다. 외국 여권 소지자만 살 수 있습니다"],
];

const whoFor = [
  {
    title: "고속버스가 적합한 경우",
    desc: `가장 간단하게 다녀오고 싶을 때입니다. 신주쿠에서 가와구치코역까지 환승 없이 약 1시간 45분으로 안내되어 있고, 성인 ¥2,200, 온라인 예매 시 ¥2,000입니다. 도쿄역, 시부야, 아키하바라, 이케부쿠로, 하네다에서도 버스가 출발합니다. 늦게 출발해도 당일치기 여행이 가능한 유일한 교통편입니다. ${CHECKED}에 후지큐 버스 사이트에서 확인한 요금과 시간입니다.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M3 11h18" />
        <circle cx="7.5" cy="19" r="1.5" />
        <circle cx="16.5" cy="19" r="1.5" />
      </svg>
    ),
  },
  {
    title: "열차가 적합한 경우",
    desc: `추레이토 오층탑이 하루의 목적일 때입니다. 오층탑은 가와구치코역보다 몇 정거장 앞인 후지큐코선 시모요시다역 근처에 있어서, 열차로 가면 오층탑을 먼저 둘러본 뒤 왔던 길을 되돌아갈 필요 없이 호수로 이동할 수 있습니다. 오쓰키부터 후지큐코선 구간은 성인 ¥1,170, 어린이 ¥590이고 특급 좌석은 ¥400이 추가되며, JR 패스를 사용할 수 없는 사철입니다. ${CHECKED} 확인.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="16" height="14" rx="3" />
        <line x1="4" y1="10" x2="20" y2="10" />
        <path d="M7 21l2-4M17 21l-2-4" />
      </svg>
    ),
  },
  {
    title: "투어가 적합한 경우",
    desc: "환승을 직접 계획하고 싶지 않거나, 호수와 함께 후지산 5합목에도 가고 싶을 때입니다. 투어 버스를 이용하면 하루 일정을 한 번에 예약할 수 있고, 가장 실수하기 쉬운 두 가지인 레드 라인 버스와 도쿄행 막차를 놓칠 걱정이 없어집니다. 대신 구름이 걷힐 때까지 기다릴 수는 없습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18l6-13 5 8 3-4 4 9z" />
        <line x1="2" y1="21" x2="22" y2="21" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "5곳이 아니라 2~3곳을 고르세요",
    desc: "가와구치코 지역은 생각보다 넓습니다. 추레이토 오층탑은 호수에서 몇 정거장 떨어진 철도역 근처에 있고, 오이시 공원은 북쪽 호숫가를 따라가야 하며, 오시노 핫카이는 다른 버스로 가는 내륙에 있습니다. 이 중 2곳을 둘러보고 로프웨이나 유람선까지 이용하면 하루 일정이 꽉 찹니다. 모두 가려고 하면 하루 대부분을 버스 정류장에서 기다리게 됩니다.",
  },
  {
    title: "가는 편을 먼저 예매하고, 버스 패스는 그다음에 정하세요",
    desc: `고속버스는 지정석이므로 가장 먼저 예매합니다. 도착 시간이 정해지면 버스를 탈 때마다 요금을 낼지, 패스를 구매할지 결정하세요. 가와구치코 관광버스는 구간제로 1회 ¥180부터이고, 레드·그린·블루 라인 1일 패스는 성인 ¥1,500, 어린이 ¥750입니다. 3번 이상 타면 패스가 이득이고, 2번이면 그렇지 않습니다. ${CHECKED}에 후지큐 버스 사이트에서 확인했습니다.`,
  },
  {
    title: "Mt. Fuji Pass는 따로 판단하세요",
    desc: `Mt. Fuji Pass는 1일권 ${PRICES.mtFujiPass.adult}으로 후지산 지역 전체의 버스와 열차, 로프웨이, 유람선을 이용할 수 있지만, 외국 여권 소지자만 살 수 있고 구매 시 여권 확인이 필요합니다. 북쪽 호숫가만 도는 하루라면 ¥1,500 관광버스 패스에 입장권을 따로 사는 편이 대개 더 저렴합니다. 패스 요금은 ${PASS_CHECKED} 확인.`,
  },
  {
    title: "오후 일정을 로프웨이에 맞추기 전에 운행 여부를 확인하세요",
    desc: `후지산 파노라마 로프웨이는 2026년 11월 1일부터 왕복 성인 ¥1,200, 어린이 ¥600이고, 2026년 12월 7일부터 17일까지 정기 점검으로 운행을 완전히 중단합니다. 가끔 있는 점검일에는 상행 마지막 시간이 앞당겨집니다. ${CHECKED}에 운영사 공지에서 확인했습니다.`,
  },
  {
    title: "관광을 시작하기 전에 돌아오는 편을 정하세요",
    desc: "많은 여행자가 이 과정을 생략했다가 후회합니다. 버스와 직행 열차 모두 저녁으로 갈수록 편수가 줄고, 가와구치코 지역에서 도쿄로 돌아가는 늦은 교통편은 거의 없습니다. 가는 편을 예매할 때 돌아오는 편도 함께 예매하고, 돌아가는 교통편의 출발 시간을 기준으로 하루 일정을 마무리하세요.",
  },
  {
    title: "후지산이 구름에 가릴 수 있다는 점을 받아들이세요",
    desc: "후지산은 산 자체의 영향으로 날씨가 달라지며, 1년 중 상당 기간 모습을 감춥니다. 후지산을 볼 수 있다고 누구도 보장할 수 없으니, 흐린 날에도 만족할 수 있는 장소(호숫가, 용천수 연못, 오층탑 자체)를 고르세요. 서늘하고 건조한 달, 그리고 하루 중 이른 시간일수록 볼 가능성이 높습니다.",
  },
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "도쿄에서 가와구치코까지 어떻게 가나요?",
    a: `바스타 신주쿠에서 고속버스를 타면 됩니다. 후지큐와 게이오는 가와구치코역까지 환승 없이 약 1시간 45분으로 안내하며, 성인 ¥2,200, 온라인 결제 시 ¥2,000이고 첫차는 06:45입니다. 열차로는 후지카이유 특급이 신주쿠에서 가와구치코까지 최단 1시간 53분, 편도 ¥4,200으로 하루 4편 운행합니다. 열차로 더 저렴하게 가는 방법은 JR 주오선으로 오쓰키까지 간 뒤 후지큐코선으로 갈아타는 방법이며, 후지큐코선 구간은 ¥1,170입니다. ${NOW} 확인.`,
  },
  {
    q: "가와구치코에 갈 때는 버스와 기차 중 어느 쪽이 더 좋을까요?",
    a: `대부분의 당일치기에는 버스가 낫습니다. 후지카이유 ¥4,200에 비해 ¥2,200이고, 길이 막히지 않으면 표기상 약 8분 빠르며, 06:45부터 10~30분마다 신주쿠를 출발합니다. 열차는 하루 4편입니다. 추레이토 오층탑이 가장 중요하다면 오층탑 아래 시모요시다역에 정차하는 열차를, 눈 오는 날이나 연휴 정체가 예상되는 날에는 도로를 달리지 않는 열차를 타세요. 갈 때는 버스를 이용하고, 돌아올 때는 시모요시다에서 15:12 후지카이유를 타는 것이 좋습니다. ${NOW} 확인.`,
  },
  {
    q: "도쿄에서 가와구치코 당일치기가 가능한가요?",
    a: `네. 신주쿠에서 07:15 버스를 타면 가와구치코역에 09:00에 도착하므로, 오전에는 호수를, 점심 후에는 추레이토 오층탑을 볼 시간이 있고, 신주쿠행 버스는 20:15까지 있습니다. 방문할 명소는 5곳이 아닌 2~3곳으로 계획하세요. 겨울에는 12월 일몰이 16:33~16:43 무렵이므로 그때까지는 돌아가는 교통편에 타도록 하세요. ${NOW} 확인.`,
  },
  {
    q: "가와구치코 버스는 예매가 필요한가요?",
    a: `네, 예매하세요. 신주쿠–가와구치코 고속버스는 전석 지정석이며, 탑승일 1개월 전부터 출발 10분 전까지 판매하고, 온라인으로 결제하면 창구보다 ¥200 저렴합니다. 돌아오는 교통편의 출발 시간에 맞춰 하루 일정을 마무리해야 하므로 가는 편과 함께 예매하세요. 후지카이유 열차도 전석 지정석이며 1개월 전 10:00부터 판매합니다. ${NOW} 확인.`,
  },
  {
    q: "후지산 당일 투어는 이용할 만한가요?",
    a: `2곳보다 많이 가고 싶거나 5합목에도 가고 싶고 버스 시간표와 이동 경로를 직접 확인하고 싶지 않다면 이용할 만합니다. 클룩의 후지산 풍경 사진 당일 투어처럼 가와구치코 지역을 도는 투어는 추레이토 오층탑, 오이시 공원, 오시노 핫카이를 포함해 하루에 5곳을 돌며, 대중교통만으로는 같은 일정을 소화하기 어렵습니다. 직접 가면 버스는 편도 ¥2,200이고 출발 시간을 스스로 정할 수 있습니다. 어떤 투어가 어디에 가는지는 후지산 당일 투어 비교 가이드(영어)를 보세요. ${NOW} 기준 상품 페이지에 나온 방문지입니다.`,
  },
];

const moreFaqItems: FaqItem[] = [
  {
    q: "도쿄에서 가와구치코 당일치기는 갈 만한가요?",
    a: "후지산에 오르기보다 후지산을 바라보고 싶다면 갈 만합니다. 가와구치코 북쪽 호숫가는 후지요시다 위의 추레이토 오층탑, 오이시 공원의 호수, 오시노 핫카이의 용천수 연못처럼 후지산 사진이 찍히는 곳이고, 모두 대중교통으로 하루에 갈 수 있습니다. 다만 이 당일치기 일정으로는 후지산 자체에는 가지 않습니다. 후지 스바루 라인 5합목은 역이 없는 유료 도로를 따라 따로 가야 하는 곳이고, 이것이 투어 버스를 이용하는 이유입니다.",
  },
  {
    q: "도쿄역, 시부야, 하네다에서도 버스를 탈 수 있나요?",
    a: `네. 같은 운영사가 도쿄역과 우에노(약 130분, ¥2,300부터), 시부야(약 120분, ¥2,300부터), 아키하바라와 이케부쿠로(¥2,200부터), 시나가와를 거치는 하네다 공항(약 180분, ¥2,300부터)에서도 버스를 운행합니다. 출발 편수는 신주쿠가 가장 많습니다. ${CHECKED}에 후지큐 버스 사이트에서 확인했습니다.`,
  },
  {
    q: "가와구치코 당일치기는 시간이 얼마나 걸리나요?",
    a: "반나절이 아니라 하루 종일 걸립니다. 가장 빠른 직행도 편도 약 1시간 45분이라 관광을 시작하기도 전에 왕복 이동에만 3시간 반이 걸리고, 호수 주변 명소는 서로 떨어져 있어 두 곳 사이를 이동하는 데에도 오후 시간이 꽤 듭니다. 그날 일정은 이것 하나만 넣고, 도쿄를 떠나기 전에 돌아오는 편을 정하세요.",
  },
  {
    q: "가와구치코에서 하루 동안 무엇을 할 수 있나요?",
    a: `대표 명소는 5곳이고, 하루에 2~3곳을 갈 수 있습니다. 아라쿠라야마 센겐 공원의 추레이토 오층탑은 입구에서 계단 398개, 시모요시다역에서 걸어서 약 25분이며, 24시간 개방하고 공식 안내에 입장료가 명시되어 있지 않습니다. 북쪽 호숫가의 오이시 공원은 무료로 산책할 수 있습니다. 후지산 파노라마 로프웨이는 덴조산으로 올라가며, 2026년 11월 1일부터 왕복 성인 ¥1,200, 어린이 ¥600입니다. 유람선은 성인 ¥1,000, 어린이 ¥500입니다. 내륙의 오시노 핫카이는 무료로 둘러볼 수 있지만, 한노키바야시 자료관 부지 안의 소코나시 연못만 성인 ¥300, 어린이 ¥150이고 09:00~17:00에 운영합니다. 모두 ${CHECKED} 확인.`,
  },
  {
    q: "가와구치코에 도착한 뒤에는 어떻게 이동하나요?",
    a: `가와구치코 관광버스를 탑니다. 가와구치코 북쪽 호숫가와 오이시 공원을 도는 레드 라인, 사이코를 도는 그린 라인, 나루사와와 쇼지코, 모토스코까지 가는 블루 라인, 이렇게 색깔로 구분된 세 노선이 있습니다. 정해진 시간표에 따라 운행하는 노선버스이므로 사전 예약이 필요 없습니다. 1회 승차는 구간제로 ¥180부터이고, 세 노선 무제한 패스는 1일 성인 ¥1,500, 어린이 ¥750, 2일 ¥2,000, ¥1,000입니다. ${CHECKED}에 후지큐 버스 사이트에서 확인했습니다.`,
  },
  {
    q: "가와구치코 당일치기에 Mt. Fuji Pass가 필요한가요?",
    a: `대개 필요 없습니다. Mt. Fuji Pass는 후지산 지역 전체의 버스와 열차를 무제한으로 타고 로프웨이와 유람선도 이용할 수 있으며, 성인 1일 ${PRICES.mtFujiPass.adult}, 2일 ¥10,200, 3일 ¥12,400이고 어린이는 반액입니다. 외국 여권 소지자만 살 수 있으며 구매 시 여권 확인이 필요합니다. 북쪽 호숫가만 도는 하루라면 ¥1,500 관광버스 패스에 로프웨이와 유람선 입장권을 따로 사는 편이 더 저렴합니다. 후지산 지역 전체를 이동하거나 하루 넘게 머물 때 패스가 이득입니다. 패스 요금은 ${PASS_CHECKED}, 관광버스 패스 요금은 ${CHECKED} 확인.`,
  },
  {
    q: "언제, 몇 시에 가는 것이 가장 좋은가요?",
    a: "계절도 시간도 이를수록 좋습니다. 후지산은 덥고 습한 달보다 서늘하고 건조한 달에, 오후보다 오전에 더 자주 보입니다. 다만 경향일 뿐 보장은 아니며, 도쿄 일기예보로는 산 정상의 날씨를 거의 알 수 없습니다. 따라서 탈 수 있는 가장 이른 버스를 타고, 전날 밤에는 도쿄가 아니라 가와구치코 지역 일기예보를 확인하세요.",
  },
  {
    q: "아이와 함께 가와구치코에 가도 되나요?",
    a: `방문지를 줄이면 괜찮습니다. 이동 시간이 길어서 아이와 함께라면 두 곳과 점심 정도가 현실적인 하루이고, 추레이토 오층탑까지 올라가는 계단 398개는 모든 여행자에게 적합하지 않을 수 있습니다. 아이들이 좋아하는 곳은 어린이 요금이 있는 두 곳으로, 2026년 11월 1일부터 어린이 ¥600인 로프웨이와 ¥500인 유람선입니다. 오시노 핫카이는 평탄하고 무료이며 짧게 둘러볼 수 있습니다. 놀이공원이 더 낫다면 같은 버스 노선에 후지큐 하이랜드도 있으며, 패스는 후지큐 하이랜드 티켓 가이드에서 정리했습니다. ${CHECKED} 확인.`,
  },
  {
    q: "비가 오면 어떻게 하나요? 무엇을 입고 가야 하나요?",
    a: "비가 오면 후지산을 볼 수 없으므로, 일정을 변경할 수 있다면 비 예보만으로도 여행 날짜를 바꿀 충분한 이유가 됩니다. 이 당일치기는 날씨가 대부분을 좌우하는 몇 안 되는 여행입니다. 그래도 간다면 유람선과 호수 북쪽 기슭의 미술관처럼 실내에서 시간을 보낼 수 있는 곳이 있고, 로프웨이는 날씨가 나쁘면 운행을 중단할 수 있습니다. 도쿄보다 확실히 춥고 바람이 강한 곳이라고 생각하고 옷을 준비하세요. 특히 로프웨이와 오층탑 계단 위가 그렇습니다. 계단 398개를 오르기에 적합한 신발을 신으세요.",
  },
  {
    q: "가와구치코와 후지 스바루 라인 5합목 중 어디가 나은가요?",
    a: "후지산을 보고 싶다면 가와구치코, 후지산에 직접 올라가 보고 싶다면 5합목입니다. 북쪽 호숫가에서는 오층탑, 호수, 연못 같은 대표적인 풍경을 볼 수 있고 모두 대중교통으로 갈 수 있습니다. 5합목은 도로로 산 중턱까지 올라가는 곳으로 철도역이 없고 운행 편수가 적은 버스를 한 번 더 타야 해서, 도쿄 출발 투어 대부분이 5합목을 중심으로 짜여 있습니다. 어떤 투어가 어디에 가는지는 후지산 당일 투어 비교 가이드(영어)에서 정리했습니다.",
  },
];

// The "Book this trip" cards under the answer, as on the English page.
const answerCards: KlookSameDayCard[] = [
  {
    label: "도쿄 출발 후지산 풍경 사진 당일 투어",
    ctaLabel: "가와구치코 당일 투어 확인 →",
    url: TOUR_URL,
    kind: "투어",
    why: "추레이토 오층탑, 가와구치코의 오이시 공원, 오시노 핫카이를 도쿄 출발 버스로 하루에 도는 투어로, 버스나 열차 시간표를 따로 확인할 필요가 없습니다.",
  },
  {
    label: "후지카와구치코 호텔",
    ctaLabel: "후지카와구치코 호텔 확인 →",
    url: klookFor(fujikawaguchikoHotels.url, LOCALE),
    kind: "호텔",
    why: "겨울에는 해가 16:40 무렵 지고 후지산은 오전에 가장 잘 보이므로, 호숫가에서 하룻밤 묵으면 버스 시간에 맞춰 후지산을 한 번만 보는 데 그치지 않고, 다음 날 아침에도 후지산을 볼 수 있습니다.",
  },
  {
    label: "도쿄–후지산 고속버스",
    ctaLabel: "후지산 고속버스 확인 →",
    url: BUS_URL,
    kind: "버스",
    why: "도쿄에서 가와구치코역까지 가는 직행버스로, 버스 승차권만 예매하는 상품입니다. 가는 편과 함께 돌아오는 편도 예매하세요.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "버스와 후지카이유의 좌석 예매 내역, 관광버스 시간표를 모두 휴대폰에서 확인할 수 있고, 어느 곳부터 갈지 정하는 일기예보도 휴대폰으로 확인합니다.",
  },
];

const tourPicks = [
  withKlookLocale(kawaguchikoYamanakakoBusTour, LOCALE, {
    title: "가와구치코와 야마나카코 온천 당일 버스 투어(도쿄 출발)",
    desc: "9.5~11시간으로 안내된 그룹 투어로, 아라쿠라야마 센겐 공원과 오이시 공원에 야마나카코 유람선이나 온천을 더한 하루입니다",
  }),
  withKlookLocale(fujiPhotographyDayTour, LOCALE, {
    title: "도쿄 출발 후지산 풍경 사진 당일 투어",
    desc: "추레이토 오층탑, 가와구치코의 오이시 공원, 오시노 핫카이를 도는 투어로, 5합목 대신 후지산 전망 명소를 방문합니다",
  }),
  withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
    title: "도쿄 출발 가와구치코 맞춤 프라이빗 당일 투어",
    desc: "원하는 장소를 골라 북쪽 호숫가를 도는 영어 가이드 프라이빗 투어로, 투어 버스 시간표 없이 가와구치코에 가고 싶은 사람에게 맞습니다",
  }),
  withKlookLocale(tokyoMtFujiHighwayBus, LOCALE, {
    title: "도쿄–후지산 고속버스",
    desc: "도쿄에서 가와구치코, 후지큐 하이랜드, 후지산역까지 가는 직행버스로, 투어 상품이 아닌 버스 승차권으로 예매합니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "도쿄에서 가와구치코 당일치기" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `col-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

export default function KoKawaguchikoDayTripFromTokyoPage({ updated }: { updated: PageUpdated }) {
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
            고속버스, 후지카이유 특급, 투어 버스로 도쿄에서 가와구치코 당일치기를 다녀오는 방법을 정리했습니다. 공식 시간과
            요금, 시간대별 하루 일정, 겨울에 달라지는 점을 함께 담았습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금(확인 날짜 포함)", "버스 vs 기차 vs 투어"].map((t) => (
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
            바스타 신주쿠에서 가와구치코역까지 고속버스는 약 1시간 45분, 편도 ¥2,200(온라인 결제 시 ¥2,000)이며, 첫차는
            06:45, 가와구치코 출발 막차는 20:15입니다. JR과 후지큐가 운행하는 후지카이유 특급은 신주쿠에서 가와구치코까지 최단 1시간 53분이 걸리며, 요금은 ¥4,200입니다. 하루 4편 운행하며 전석 지정석입니다. 도쿄 출발 가와구치코 당일 투어는 추레이토 오층탑, 오이시 공원,
            오시노 핫카이 등 하루에 약 5곳을 돌고, 직접 가면 2~3곳입니다. {NOW}에 후지큐 버스, 게이오, 후지큐 철도에서 확인한
            요금과 시간입니다.
          </p>
        </section>

        <KlookSameDayCards
          heading="여행에 필요한 예약: 투어 또는 버스, 호숫가 숙소, 모바일 데이터"
          cards={answerCards}
          footnote={
            <>
              료칸은{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">
                가와구치코 후지산 전망 료칸 가이드(영어)
              </Link>
              를 보세요.
            </>
          }
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>버스, 신주쿠 → 가와구치코</p>
                <p className={styles.verdictStatValue}>약 1시간 45분, ¥2,200(온라인 ¥2,000)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>후지카이유 특급</p>
                <p className={styles.verdictStatValue}>1시간 53분, ¥4,200</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>당일 투어</p>
                <p className={styles.verdictStatValue}>하루에 약 5곳</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>직접 가는 경우</p>
                <p className={styles.verdictStatValue}>5곳이 아니라 2~3곳</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 도쿄에서 가와구치코 당일치기를 간다면 아침에 신주쿠에서 버스를 타고, 가는 편을 예매할 때 돌아오는 편도 함께 예매하세요. 20:15까지 있는 버스나, 추레이토 오층탑을 본 뒤 시모요시다에서 타는 15:12 후지카이유입니다. 교통편 시간표를 따로 확인하지 않고 5곳을 둘러보고 싶다면 투어를 예약하세요. 버스와 열차 모두 1개월 전부터 지정석을 판매합니다. {NOW} 확인.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 가와구치코 당일 투어 확인 →
              </KlookLink>
              <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                버스 좌석만 예매 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>버스 vs 기차 vs 투어</span>
          <h2 className={styles.sectionTitle}>가와구치코에 갈 때는 버스와 기차 중 어느 쪽이 더 좋을까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대부분의 당일치기 여행에는 버스가 더 좋습니다. 후지카이유보다 ¥2,000 저렴하고 10~30분마다 출발합니다. 추레이토 오층탑이 목적이거나 눈 오는
            날에는 열차가, 버스로 갈 수 있는 곳보다 많이 돌고 싶다면 투어가 더 낫습니다.
          </p>
          <Table head={["", "고속버스(신주쿠)", "열차(후지카이유)", "당일 투어"]} rows={compareRows} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 공식 출처:{" "}
            {OFFICIAL.map((o, i) => (
              <span key={o.href}>
                <a href={o.href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>{o.label}</a>
                {i < OFFICIAL.length - 1 ? "; " : "."}
              </span>
            ))}{" "}
            투어 방문지는 클룩의 후지산 풍경 사진 당일 투어 상품 페이지에 나온 내용입니다. 5합목까지 가는 투어는{" "}
            <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo" hrefLang="en" style={textLink}>
              도쿄 출발 후지산 당일 투어 비교(영어)
            </Link>
            를 보세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄–가와구치코 버스 예매 →
            </KlookLink>
            <KlookLink href={LAKES_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              가와구치코 당일 투어 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>가와구치코 하루 일정에 들어가는 곳</h2>
          <p className={styles.bodyText}>
            가와구치코는 가와구치코 호수 북쪽 호숫가의 마을로, 많은 사람에게 익숙한 후지산 사진의 대부분이 이곳에서 촬영되었습니다. 이곳의
            매력은 후지산에 오르는 것이 아니라 호수 너머나 오층탑 지붕 위로 후지산을 바라보는 데 있습니다. 가 볼 만한 곳은
            아라쿠라야마 센겐 공원의 추레이토 오층탑, 오이시 공원의 호숫가, 덴조산으로 올라가는 후지산 파노라마 로프웨이,
            호수의 유람선, 그리고 내륙에 있는 오시노 핫카이의 용천수 연못, 이렇게 5곳입니다.
          </p>
          <p className={styles.bodyText}>
            이 가이드는 도쿄에서 가와구치코까지 가는 방법과 호수에서 보내는 하루만 다루며, 관련 가이드 세 편보다 다루는 범위를 좁혔습니다. Mt. Fuji Pass로 이용할 수 있는 교통과 개별 여행으로 찾아갈 수 있는 전망 명소 등 후지산 지역 전체를 직접 다니는 방법은{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en">
              후지산 당일치기 가이드(영어)
            </Link>
            에 있습니다. 산 위의 후지 스바루 라인 5합목에 가고 싶다면 열차로는 갈 수 없어 투어 버스가 현실적인 방법이며,{" "}
            <Link href="/guides/attractions/mt-fuji-day-tour-from-tokyo" hrefLang="en">
              후지산 당일 투어 비교(영어)
            </Link>
            에서 어떤 투어가 어디에 가는지 정리했습니다. 하루로 부족하다면{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en">
              가와구치코 료칸 가이드(영어)
            </Link>
            에서 호숫가 숙박을 다룹니다. 이 페이지에서는 당일치기 여행을 다룹니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>도쿄에서 가와구치코까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            가장 직접적인 방법은 바스타 신주쿠에서 출발하는 고속버스나 신주쿠에서 출발하는 후지카이유 열차이며, 둘 다 환승이
            없습니다. 도쿄에서 출발하는 모든 경로의 소요 시간과 편도 요금은 다음과 같습니다.
          </p>
          <Table head={["경로", "소요 시간", "편도 요금", "알아 둘 점"]} rows={routeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            신주쿠 버스와 후지카이유는 {LAST_CHECKED}에 최종 확인했고(후지큐 버스, 후지큐 철도), 다른 버스 터미널과 오쓰키–가와구치코
            요금은 {CHECKED}에 확인했습니다. 변경될 수 있으니 예매할 때 확인하세요. 후지큐코선은 사철이므로 JR 패스(Japan Rail
            Pass)는 오쓰키까지만 사용할 수 있습니다.{" "}
            <Link href="/guides/transport/jr-pass-guide" hrefLang="en" style={textLink}>
              JR 패스 가이드(영어)
            </Link>
            에서 여행 전체로 보았을 때 패스가 이득인지 계산했습니다. 예외는{" "}
            <Link href="/ko/guides/transport/tokyo-wide-pass" style={textLink}>
              JR 도쿄 와이드 패스
            </Link>
            입니다. 후지큐코선 전 구간에 사용할 수 있어 신주쿠에서 가와구치코까지 후지카이유를 이 패스로 탈 수 있으며, 패스의 3일 이용 기간 안에 당일치기 여행을 한 번 더 하면 이득입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 도쿄–가와구치코 버스 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>일정</span>
          <h2 className={styles.sectionTitle}>도쿄에서 가와구치코 당일치기가 가능한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            네, 2~3곳이라면 가능합니다. 아래 일정은 갈 때 버스, 올 때 시모요시다에서 후지카이유를 타므로 오층탑을 마지막에 보고,
            겨울에도 해가 지기 전에 열차에 탈 수 있습니다.
          </p>
          <Table head={["시간(평일)", "일정", "티켓 / 참고"]} rows={itineraryRows} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 버스 시간은 후지큐 버스 신주쿠–가와구치코선 시간표 기준이며(후지큐 하이랜드 휴무일에는 운행하지
            않는 편이 있습니다), 열차 시간과 신주쿠–시모요시다 요금 ¥4,010은{" "}
            <a href="https://www.fujikyu-railway.jp/fujikaiyuu/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>
              후지큐 철도 후지카이유 페이지
            </a>{" "}
            기준입니다(2026년 3월 14일 시간표). 관광버스와 유람선 요금은 {CHECKED} 확인. 하룻밤 묵는다면{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={textLink}>
              가와구치코 료칸 가이드(영어)
            </Link>
            에서 객실에서 후지산이 보이는 료칸을 정리했습니다.
          </p>
        </section>

        <HotelStayBlock city="kawaguchiko" />

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>이동 방법 선택</span>
          <h2 className={styles.sectionTitle}>버스, 기차, 투어 중 무엇을 고를까?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>볼거리</span>
          <h2 className={styles.sectionTitle}>가와구치코에서 하루 동안 무엇을 할 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대표 명소는 5곳이고, 하루에 2~3곳을 갈 수 있습니다. 아래 요금과 운영 시간은 모두 운영사가 직접 공개한 것이며 출처를
            함께 적었습니다.
          </p>
          <Table head={["명소", "입장료", "운영 시간 / 운영 중단", "가는 방법", "출처"]} rows={stopRows} />
          <p className={styles.bodyText} style={noteStyle}>
            5곳 모두 {CHECKED}에 각 운영사 사이트에서 확인했으며 변경될 수 있습니다. 위의 로프웨이 요금은 운영사가 2026년 11월
            1일부터 적용한다고 공개한 금액이니, 가기 전에 현재 요금을 확인하세요. 일본 다른 지역의 입장료는 확인 날짜와 함께{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" hrefLang="en" style={textLink}>
              일본 관광지 입장료 표(영어)
            </Link>
            에 정리했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>겨울</span>
          <h2 className={styles.sectionTitle}>겨울 가와구치코 당일치기는 무엇이 달라지나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            해가 짧고 후지산은 가장 맑게 보입니다. 일찍 출발해 전망 명소를 오전에 넣고, 12월에는 16:30 무렵까지 돌아가는 교통편을
            정해 두세요.
          </p>
          <Table head={["", "알아 둘 점", "출처"]} rows={winterRows} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED}. 일몰 시간은 야마나시현 현청 소재지인 고후 기준이며{" "}
            <a href="https://eco.mtk.nao.ac.jp/koyomi/dni/2026/s2012.html" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>
              일본 국립천문대 표
            </a>
            , 후지산이 보이는 정도는{" "}
            <a href="https://www.japan.travel/en/spot/1329/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>
              일본정부관광국 가와구치코 페이지
            </a>
            , 로프웨이 공지는{" "}
            <a href="https://www.mtfujiropeway.jp/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)" }}>
              mtfujiropeway.jp
            </a>
            기준입니다. 경치 감상보다 눈을 즐기는 것이 목적이라면{" "}
            <Link href="/guides/attractions/tokyo-snow-day-trip" hrefLang="en" style={textLink}>
              도쿄 출발 눈 놀이 당일치기 가이드(영어)
            </Link>
            를 보세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              도쿄 출발 가와구치코 당일 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>현지 이동</span>
          <h2 className={styles.sectionTitle}>관광버스 패스는 살 만한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            3번 이상 이용한다면 패스가 유리하지만, 2번만 이용한다면 그렇지 않습니다. 가와구치코 관광버스는 가와구치코역에서 색깔로 구분된 세 노선을
            운행합니다. 레드 라인은 가와구치코 북쪽 호숫가, 그린 라인은 사이코, 블루 라인은 나루사와와 쇼지코, 모토스코까지 가며,
            정해진 시간표에 따라 운행하는 노선버스이므로 사전 예약이 필요 없습니다.
          </p>
          <Table head={["종류", "성인", "초등학생(어린이)", "이용 범위"]} rows={passRows} />
          <p className={styles.bodyText} style={noteStyle}>
            관광버스 요금은 {CHECKED}에 후지큐 버스 사이트에서, Mt. Fuji Pass 요금은 {PASS_CHECKED}에 후지큐 공식 패스 사이트에서
            확인했습니다. Mt. Fuji Pass는 외국 여권 소지자만 살 수 있으며 구매 시 여권 확인이 필요합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 Mt. Fuji Pass 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별</span>
          <h2 className={styles.sectionTitle}>하루 일정 짜기</h2>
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
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            도쿄 시내 관광 하루를 가와구치코 당일치기 여행으로 바꾼다면, 그만큼 어떤 일정을 포기하게 되는지 알아 두세요.{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en">
              도쿄 3일 일정(영어)
            </Link>
            에서 시내 3일에 무엇을 넣을 수 있는지 정리했고, 3일 중 하루를 후지산에 쓰는 것은 손해라는 것이 결론입니다. 산 경치보다
            온천 순환 코스를 원한다면{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">
              하코네(영어)
            </Link>
            가 직접 다니기 더 쉽습니다. 패스 하나로 순환 코스 전체를 이용할 수 있기 때문이며, 그 패스가 신주쿠 출발 2일 ¥7,100인{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass">하코네 프리패스</Link>입니다. 롤러코스터를 타는 것이 주된 목적이라면 같은 버스
            노선에서 가와구치코 한 정거장 전이 후지큐 하이랜드입니다. 입장은 무료이며,{" "}
            <Link href="/ko/guides/attractions/fuji-q-highland-tickets">후지큐 하이랜드 티켓</Link> 가이드에서 1일 자유이용권과 1회
            결제를 비교했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            하루 넘게 머문다면 후지큐의{" "}
            <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>
              Mt. Fuji Pass(영어)
            </Link>
            , 오다큐의{" "}
            <Link href="/guides/transport/fuji-hakone-pass" hrefLang="en" style={linkStyle}>
              후지 하코네 패스(영어)
            </Link>
            (신주쿠 출발, 하코네와 호수 지역), 시즈오카 쪽의{" "}
            <Link href="/guides/transport/mt-fuji-shizuoka-area-pass" hrefLang="en" style={linkStyle}>
              Mt. Fuji-Shizuoka Area Tourist Pass Mini(영어)
            </Link>
            를 비교해 보세요.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            호숫가의 로프웨이 탑승권과 유람선 승선권은 왕복 ¥1,200인{" "}
            <Link href="/guides/attractions/mt-fuji-panoramic-ropeway-tickets" hrefLang="en" style={linkStyle}>
              후지산 파노라마 로프웨이(영어)
            </Link>
            (2026년 12월 7~17일 운행 중단)와 평일 ¥1,800, 10:00~17:30 운영인{" "}
            <Link href="/guides/attractions/kawaguchiko-music-forest-museum-tickets" hrefLang="en" style={linkStyle}>
              가와구치코 오르골의 숲 미술관(영어)
            </Link>
            입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            겨울에는 후지산 북쪽 기슭의{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>
              후지텐(영어)
            </Link>
            스키장 1일권이 성인 평일 ¥5,800, 주말 ¥6,800입니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="도쿄에서 가와구치코 가는 방법 자주 묻는 질문" />

        <KlookTourPicks
          heading="가이드와 함께하는 가와구치코 하루"
          intro="도쿄 출발 가와구치코 지역 당일 투어 3가지와 승차권만 예매하는 버스입니다. 환승을 직접 챙기고 싶지 않을 때 고르세요. 클룩 요금은 날짜에 따라 달라지므로, 상품 페이지에서 방문 날짜의 요금과 출발 장소를 확인하세요."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "후지산 전망 가와구치코 료칸(2026): 6곳 (영어)" },
            { href: "/ko/guides/transport/tokyo-wide-pass", title: "JR 도쿄 와이드 패스 2026: 가격 ¥16,000, 이용 범위, 살 만할까" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "도쿄 5일 일정(2026): 날짜별 코스 (영어)" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "도쿄 출발 가루이자와 당일치기(2026): 신칸센 1시간, 편도 ¥5,930 (영어)" },
            { href: "/guides/attractions/mt-fuji-day-trip-tokyo", title: "도쿄 출발 후지산 당일치기(2026): 직접 가는 방법 (영어)" },
            { href: "/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "도쿄 출발 후지산 당일 투어(2026): 어떤 투어를 고를까 (영어)" },
            { href: "/guides/attractions/tokyo-snow-day-trip", title: "도쿄 출발 눈놀이 당일치기 여행(2026–27): 예티, 후지텐, 갈라 (영어)" },
            { href: "/ko/guides/attractions/fuji-q-highland-tickets", title: "후지큐 하이랜드 티켓 2026: 자유이용권 가격, 무료 입장" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "도쿄 출발 하코네 당일치기(2026): 시간대별 일정, 비용, 투어 (영어)" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "도쿄 3일 일정(2026): 무엇을 어떤 순서로 예약할까 (영어)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 즐길 거리(2026): 미리 예매할 곳과 바로 방문할 수 있는 곳 (영어)" },
            { href: "/guides/transport/jr-pass-guide", title: "JR 패스 가이드 2026: 가격, 살 만할까, 구매 방법 (영어)" },
            { href: "/guides/transport/tokyo-transportation", title: "도쿄 교통 가이드(2026): 전철, 지하철, IC 카드 (영어)" },
            { href: "/ko", title: "일본 여행 준비 가이드 전체 보기" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>하루 일정을 좌우하는 교통편부터 예매하세요</h2>
            <p className={styles.ctaBannerDesc}>
              고속버스는 지정석이고 도쿄로 돌아가는 마지막 교통편은 저녁에 끊기므로, 가는 편과 돌아오는 편을 가장 먼저 예매하세요.
              클룩에서는 한국어로 결제할 수 있으며 해외 발급 카드를 사용할 수 있습니다.
            </p>
            <KlookLink href={BUS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              클룩에서 도쿄–가와구치코 버스 티켓 보기 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
