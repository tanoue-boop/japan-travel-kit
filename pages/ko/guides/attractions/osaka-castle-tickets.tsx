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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  osakaAmazingPass,
  osakaCastleNishinomaruWalkingTour,
  osakaCastleSameDayCards,
  osakaCastleTicket,
  osakaCastleTripPrep,
  osakaCastleUmedaTonboriDayTour,
  osakaSkyVistaHalfDayBusTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-castle-tickets) section by section as of
// 2026-11-26 (task-jtk-20261126-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (osakacastle.net, osaka-info.jp and
// osaka-amazing-pass.com, read 23 Oct 2026); nothing is added. Title term: 오사카성 천수각 — the name
// osaka-info.jp/ko uses for the keep (spot "osaka-castle-main-keep"), and the form Korean guides
// (trvlogue, tripstore) put in front of 입장료. The boat is 고자부네 놀잇배, as on osaka-info.jp's
// Korean Cool Osaka page; the pass is 오사카 주유패스, as on the other Korean Osaka pages.
// Re-aligned to the English page on 2026-12-03 (task-jtk-20261203-03): answer-first hero, the
// December glance table, the booking question, the pass question, the pairing list, the turret's
// December closure, the Gozabune's 28 Dec – 3 Jan break and the lift-to-5F correction.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/osaka-castle-tickets";
const TITLE = "오사카성 천수각 입장료 2026: 시간, 주유패스";
const H1 = "오사카성 천수각 입장료 2026: 요금, 운영 시간, 주유패스로 무료인 시설";
const DESC =
  "오사카성 천수각 입장료 성인 ¥1,200, 대학생·고등학생 ¥600. 9:00~18:00, 입장 마감 17:30. 유료 시설 5곳과 주유패스.";

const CHECKED_ISO = "2026-12-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const LAST_CHECKED_ISO = "2026-12-03";
const OFFICIAL_URL = "https://www.osakacastle.net/guide/";
// The pass price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);

const TICKET_URL = klookFor(osakaCastleTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const WALK_URL = klookFor(osakaCastleNishinomaruWalkingTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(osakaCastleUmedaTonboriDayTour.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    tier: "성인",
    price: "¥1,200",
    what: "천수각 8개 층 관람과 당일 도요토미 이시가키관 입장이 포함됩니다",
  },
  {
    tier: "대학생·고등학생",
    price: "¥600",
    what: "매표소에서 학생증을 보여 줘야 하며, 외국인 학생은 국제학생증(ISIC)을 제시해야 합니다. 학생증이 없으면 성인 요금입니다",
  },
  {
    tier: "중학생 이하",
    price: "무료",
    what: "나이를 확인할 수 있는 서류가 필요하며, 학생수첩, 건강보험증, 여권 모두 사용할 수 있습니다",
  },
  {
    tier: "단체(유료 입장객 15명 이상)",
    price: "¥1,080 / ¥540",
    what: "각각 성인 요금과 학생 요금이며, 무료 대상은 그대로 무료입니다",
  },
  {
    tier: "오사카 주유패스 소지자",
    price: "무료",
    what: "패스 이용일마다 1회씩 입장할 수 있고, 주유패스로 입장할 수 있는 시간대에 제한은 없습니다",
  },
];

const parkRows = [
  {
    place: "오사카성 천수각(천수각 박물관)",
    fee: "성인 ¥1,200",
    hours: "9:00~18:00(입장 마감 17:30)",
    pass: "패스로 무료",
    note: "도요토미 이시가키관 입장이 포함됩니다. 12월 28일~1월 1일 휴관",
  },
  {
    place: "니시노마루 정원",
    fee: "¥300(벚꽃 시즌 ¥350)",
    hours: "3~10월 9:00~17:00, 11~2월 9:00~16:30(입장 마감은 30분 전)",
    pass: "패스로 무료",
    note: "엽서 같은 천수각 풍경을 볼 수 있는 잔디 정원으로, 벚나무가 약 300그루 있습니다. 월요일과 연말연시 휴무",
  },
  {
    place: "오사카성 고자부네 유람선",
    fee: "성인(16세 이상) ¥1,800, 초·중학생 ¥900, 65세 이상 ¥1,200, 미취학 아동 무료",
    hours: "10:00~16:30(마지막 출항). 12월 28일~1월 3일 운휴",
    pass: "주유패스로 무료지만, 현장에서 승선권을 따로 받아야 합니다",
    note: "안쪽 해자를 따라 약 20분 동안 운항합니다. 중학생 이하 어린이는 혼자 탈 수 없습니다",
  },
  {
    place: "오사카성 망루(야구라)",
    fee: "고등학생 이상 ¥900(니시노마루 정원 입장 포함)",
    hours: "10:00~16:30(입장 마감 16:00), 특별 공개 기간에만 운영하며 2026년 공개는 11월 29일에 끝남",
    pass: "패스로 무료",
    note: "중요문화재인 망루로, 천수각과 달리 성의 방어 시설 내부를 볼 수 있습니다. 12월에는 공개하지 않음",
  },
  {
    place: "카이요도 피규어 뮤지엄(미라이자 오사카성)",
    fee: "성인 ¥1,000 / 어린이 ¥500",
    hours: "9:30~17:30(입장 마감 17:00)",
    pass: "패스로 무료",
    note: "천수각 아래에 있는 옛 육군사령부 건물에 있으며, 미라이자 건물에는 무료로 들어갈 수 있습니다",
  },
];

/** The one-line answers at the top of the page, December 2026 — the English page's glanceRows. */
const glanceRows: ReactNode[][] = [
  [
    <strong key="w">결론: 오사카성 천수각</strong>,
    <strong key="p">성인 ¥1,200 · 학생 ¥600 · 중학생 이하 무료</strong>,
    <strong key="h">9:00~18:00, 입장 마감 17:30. 12월에는 27일까지 매일 운영, 12월 28일~1월 1일 휴관</strong>,
    <strong key="c">9:00 개관 직후가 가장 한산하고, 붐비는 날에는 17:30 전에 매표 줄을 마감할 수 있음</strong>,
    <strong key="b">필요 없음 — 입장 예약과 시간 지정 없음. 웹 티켓은 선택</strong>,
  ],
  [
    "니시노마루 정원",
    "¥300(오사카 관광 사이트에는 ¥200)",
    "11~2월 9:00~16:30, 입장 마감 16:00. 월요일과 연말연시 휴무",
    "가장 붐비는 시기는 겨울이 아니라 벚꽃 시즌",
    "필요 없음 — 입구에서 결제",
  ],
  [
    "오사카성 고자부네 유람선",
    "성인(16세 이상) ¥1,800",
    "10:00~16:30(마지막 출항). 12월 28일~1월 3일 운휴",
    "좌석이 한정되어 있고, 승선권에 적힌 시간에만 탈 수 있음",
    "사전 예약 불가 — 당일 이른 시간에 매표소에서 구매·교환",
  ],
  [
    "카이요도 피규어 뮤지엄(미라이자)",
    "성인 ¥1,000 · 어린이 ¥500",
    "9:30~17:30, 입장 마감 17:00",
    "실내 시설이라 비 오는 날에 좋음",
    "필요 없음",
  ],
  [
    "오사카성 망루(야구라)",
    "고등학생 이상 ¥900",
    "특별 공개 기간에만 운영. 2026년 공개는 11월 29일에 종료",
    "—",
    "12월에는 공개하지 않음",
  ],
];

const accessRows = [
  {
    station: "JR 오사카조코엔역(오사카 순환선)",
    walk: "약 15~20분",
    note: "방문객 대부분이 이용하는 역입니다. 오사카조 홀 쪽으로 들어가며, 가는 길에 공원 안 카페 거리를 지납니다",
  },
  {
    station: "JR·오사카 메트로 모리노미야역",
    walk: "약 15~20분",
    note: "메트로 1번, 3-B번 출구. 남쪽에서 들어가는 길로, 오사카조코엔역 쪽보다 한산합니다",
  },
  {
    station: "오사카 메트로 다니마치욘초메역",
    walk: "약 15~20분",
    note: "다니마치선 1-B번 출구, 주오선 9번 출구. 서쪽에서 오테몬(大手門)을 지나 들어가는 길로, 성의 옛 정문으로 들어가는 경로입니다",
  },
  {
    station: "오사카 메트로·게이한 덴마바시역",
    walk: "약 15~20분",
    note: "메트로 다니마치선 3번 출구. 북쪽에서 들어가는 길로, 고자부네 승선장과 가장 가깝습니다",
  },
  {
    station: "오사카 메트로 오사카 비즈니스파크역",
    walk: "약 15~20분",
    note: "나가호리쓰루미료쿠치선 1번 출구. OBP 지역 고층 빌딩의 호텔에 묵는다면 편리합니다",
  },
];

const whoFor = [
  {
    title: "9:00에 가야 하는 경우",
    desc: `대기 줄을 서지 않고 천수각을 보고 싶다면 9:00에 가세요. 천수각은 9:00에 문을 열고, 박물관 공식 사이트는 붐비는 날에는 입장 마감인 17:30보다 일찍 입장을 제한할 수 있다고 안내합니다. 개관 직후에는 입장 제한이 없고, 오후 시간을 모두 정원과 고자부네에 쓸 수 있습니다. ${CHECKED} 확인.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "오후에 가야 하는 경우",
    desc: "박물관보다 공원 산책을 우선한다면 오후에 가세요. 공원은 무료이고 천수각이 18:00에 문을 닫은 뒤에도 오래 열려 있으며, 해가 지면 천수각의 야간 조명이 켜집니다. 해 질 녘에 오테몬에서 걸어 들어가는 길이 이곳에서 가장 좋은 사진 명소입니다. 다만 성 안에는 천수각보다 일찍 문을 닫는 시설이 있으니 주의하세요. 고자부네는 16:30, 망루도 16:30에 끝납니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="2" y1="22" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    title: "패스를 사야 하는 경우",
    desc: `천수각 말고도 둘러볼 계획이라면 패스를 사세요. 오사카성 공원 안의 유료 시설 5곳을 성인 1명이 현장에서 모두 이용하면 ¥5,200이고, 5곳 모두 ${PASS_1_DAY}짜리 오사카 주유패스 1일권으로 무료이며 지하철도 탈 수 있습니다. 천수각, 고자부네, 카이요도 피규어 뮤지엄(¥4,000)만으로도 패스 가격을 넘습니다. 시설 목록은 ${CHECKED}, 패스 가격은 2026년 12월 3일 확인.`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16v5a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
        <path d="M12 6v12" strokeDasharray="2 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "입장권을 사기 전에 갈 유료 시설이 몇 곳인지 확인하세요",
    desc: `천수각은 ¥1,200이고, 대부분의 관광객은 천수각만 봅니다. 하지만 성벽 안에 유료 시설이 4곳 더 있습니다. 니시노마루 정원, 고자부네, 망루, 미라이자의 카이요도 피규어 뮤지엄으로, 성인 1명이 모두 이용하면 ¥5,200입니다. 어떤 입장권을 살지는 천수각보다 유료 시설 중 2곳을 갈지 5곳을 모두 갈지에 따라 달라집니다. ${CHECKED} 확인.`,
  },
  {
    title: "3곳 이상이면 패스가 더 저렴합니다",
    desc: `5곳 모두 오사카 주유패스로 무료 입장할 수 있고, 주유패스 1일권은 ${PASS_1_DAY}입니다(공식 요금, 2026년 12월 3일 확인). 천수각과 고자부네는 현장 요금 ¥3,000, 천수각, 정원, 고자부네는 ¥3,300으로 두 경우 모두 주유패스 가격보다 조금 저렴하므로, 그날 지하철 요금까지 더해야 이득입니다. 천수각, 고자부네, 카이요도 피규어 뮤지엄은 ¥4,000으로, 성벽 안의 시설만 이용해도 주유패스 가격을 넘습니다.`,
  },
  {
    title: "천수각만 간다면 단일 입장권을 미리 예매하세요",
    desc: "천수각은 입장 예약을 받지 않고 입장 시간 지정도 없으므로 필수인 것은 없습니다. 매표소에서 당일에 살 수 있습니다. 미리 사는 것은 예약이 아니라 결제일 뿐입니다. 박물관은 osakacastle.net에서 자체 웹 티켓 사이트로 연결하고, 클룩에서는 같은 입장권을 영어로 해외 발급 카드로 결제할 수 있습니다. 직원이 17:30 전에 매표 줄을 마감할 수 있는 봄철 주말에는 미리 사 두는 편이 좋습니다. 결제 전에 예약 화면의 취소 규정을 확인하세요.",
  },
  {
    title: "고자부네는 당일 현장에서 구매하세요",
    desc: "고자부네는 이곳에서 유일하게 사전 예약이 안 되는 시설입니다. 승선권은 천수각 북쪽, 고쿠라쿠바시 바로 서쪽의 매표소에서 판매하고, 패스 소지자도 같은 매표소에서 탑승 시간이 적힌 승선권을 받습니다. 좌석이 한정되어 있고 승선권에 적힌 시간에만 탈 수 있으므로, 16:00까지 기다리지 말고 당일 이른 시간에 교환해 두세요.",
  },
  {
    title: "천수각 관람에 1시간, 성벽 주변을 둘러보는 데 1시간을 더 잡으세요",
    desc: `오사카 공식 관광 사이트는 박물관 관람을 약 60분으로 안내하며, 8개 층의 전시를 보고, 엘리베이터는 5층까지만 운행하며 그 위는 계단으로 오르는 것을 생각하면 적절한 시간입니다. 주변 공원을 둘러보는 데는 따로 1~2시간이 걸립니다. 해자, 오테몬으로 들어가는 길, 도요토미 시대의 돌담은 무료이면서도 시간을 들일 가치가 가장 큰 곳입니다. ${CHECKED} 확인.`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "오사카성 천수각 입장료는 얼마인가요?",
    a: `천수각(오사카성 천수각 박물관) 입장료는 성인 ¥1,200입니다. 대학생·고등학생은 학생증을 보여 주면 ¥600이고, 중학생 이하는 나이를 확인할 수 있는 서류가 있으면 무료입니다. 유료 입장객 15명 이상 단체는 ¥1,080과 ¥540입니다. 같은 날 도요토미 이시가키관에도 이 입장권으로 입장할 수 있습니다. 외국인 학생은 국제학생증(ISIC)을 제시해야 하며, 학생증이 없으면 성인 요금입니다. 모두 ${CHECKED}에 osakacastle.net과 오사카 공식 관광 사이트에서 확인했습니다.`,
  },
  {
    q: "오사카성 천수각 운영 시간은 어떻게 되나요?",
    a: `천수각은 9:00부터 18:00까지 운영하고, 입장권 판매와 입장은 폐관 30분 전인 17:30에 마감합니다. 12월 28일부터 1월 1일까지 휴관합니다. 박물관 공식 사이트에 혼잡한 날의 입장에 관한 중요한 안내가 있습니다. 방문객이 많으면 17:30보다 일찍 입장을 제한할 수 있으므로, 벚꽃 시즌에 17:00에 도착하면 입장하지 못할 수 있습니다. 공원 자체에는 출입문이나 폐장 시간이 따로 없습니다. ${CHECKED} 확인.`,
  },
  {
    q: "오사카성 관람에는 시간이 얼마나 걸리나요?",
    a: `오사카 공식 관광 사이트는 박물관 관람을 약 60분으로 안내하며, 실제로도 적절한 시간입니다. 8개 층의 전시를 한 방향으로 봅니다. 엘리베이터는 5층까지 바로 올라가고, 5층에서 8층 전망대까지와 1층으로 내려오는 길은 계단입니다. 공원을 둘러보는 데 적어도 1시간을 더 잡으세요. 바깥쪽과 안쪽 해자, 오테몬으로 들어가는 길, 도요토미 시대의 돌담은 무료이고, 오사카성에서 꼭 봐야 할 부분입니다. 정원과 고자부네까지 간다면 잠깐 들르기보다 반나절 일정으로 잡으세요.`,
  },
  {
    q: "오사카성 공원 안의 다른 유료 시설은 어디인가요?",
    a: `천수각 말고 4곳이 있으며, 이 때문에 오사카성 방문 비용이 ¥1,200이 아니라 ¥5,200까지 늘어날 수 있습니다. 니시노마루 정원은 ¥300(벚꽃 시즌 ¥350)으로 3~10월 9:00~17:00, 11~2월 9:00~16:30에 운영하고 월요일에 휴무입니다. 오사카성 고자부네 유람선(御座船)는 16세 이상 성인 ¥1,800, 초·중학생 ¥900, 65세 이상 ¥1,200, 미취학 아동 무료이며 10:00부터 16:30까지 운항하고 12월 28일부터 1월 3일까지 운휴합니다. 망루는 고등학생 이상 ¥900으로 10:00~16:30, 입장 마감 16:00이지만 특별 공개 기간에만 열리며, 2026년 공개는 11월 29일에 끝나 12월에는 들어갈 수 없습니다. 미라이자 오사카성 안의 카이요도 피규어 뮤지엄은 성인 ¥1,000, 어린이 ¥500으로 9:30~17:30입니다. 해자, 성문, 돌담, 미라이자 건물 자체 등 공원의 나머지는 모두 무료입니다. 요금은 ${CHECKED} 확인.`,
  },
  {
    q: "오사카성은 오사카 주유패스에 포함되나요?",
    a: `네. 천수각은 주유패스의 18번 시설로 패스 이용일마다 1회 무료 입장할 수 있고, 공원 안의 다른 유료 시설 4곳도 무료입니다. 주유패스 이용 가능 시설 목록에는 오사카성 천수각, 니시노마루 정원, 오사카성 망루, 미라이자의 카이요도 피규어 뮤지엄, 고자부네가 들어 있으며, 성인 1명의 현장 요금 합계 ¥5,200에 비해 1일권은 ${PASS_1_DAY}입니다. 15:00 전에만 무료인 우메다 스카이빌딩과 달리 오사카성의 시설에는 시간대 제한이 없습니다. 다만 고자부네는 전용 매표소에서 패스를 탑승 시간이 적힌 승선권으로 교환해야 합니다. 시설 목록은 ${CHECKED} 확인.`,
  },
  {
    q: "오사카성만 보려고 오사카 주유패스를 사도 이득인가요?",
    a: `유료 시설 3곳을 이용하거나, 2곳을 이용하면서 하루 종일 지하철을 탈 때만 이득입니다. 패스는 ${PASS_1_DAY}입니다(공식 요금, 2026년 12월 3일 확인). 천수각(¥1,200)과 고자부네(¥1,800)는 현장 요금 ¥3,000, 정원을 더하면 ¥3,300으로, 둘 다 패스로 탈 수 있는 오사카 메트로 요금을 더하기 전까지는 패스 가격보다 적습니다. 천수각, 고자부네, 카이요도 피규어 뮤지엄(¥1,000)은 ¥4,000으로 패스 가격을 넘습니다. 천수각만 간다면 개별 입장권이 더 저렴합니다. 오사카 시내 전체 일정을 기준으로 같은 방식으로 비교한 내용은 오사카 주유패스 가이드(영어)에 있습니다.`,
  },
  {
    q: "오사카성까지 어떻게 가나요?",
    a: `가까운 역이 5곳 있고, 어느 역에서든 걸어서 약 15~20분입니다. 공원이 넓고 천수각이 그 한가운데 있어서 더 가까운 역은 없습니다. 오사카 순환선 JR 오사카조코엔역이 일반적인 경로이고, 모리노미야역(JR, 메트로)은 남쪽 입구입니다. 오사카 메트로 다니마치욘초메역(다니마치선 1-B번 출구, 주오선 9번 출구)에서는 성의 옛 정문인 오테몬으로 들어갑니다. 메트로와 게이한 덴마바시역은 북쪽 입구로 고자부네와 가장 가깝고, 오사카 비즈니스파크역은 OBP 지역 고층 빌딩의 호텔에 묵는 사람에게 편리합니다. 시내버스는 오사카조 오테마에와 바바초 정류장에 정차하고, 수상버스는 오사카조코 선착장에 정차합니다. 역과 출구는 ${CHECKED}에 osakacastle.net에서 확인했습니다.`,
  },
  {
    q: "오사카성이 가장 한산한 때는 언제인가요?",
    a: `이른 시간, 그리고 4월 첫 2주를 피한 때입니다. 천수각은 9:00에 문을 열고, 박물관 공식 사이트에는 방문객이 많으면 17:30 마감 전에 입장을 제한할 수 있다고 적혀 있습니다. 혼잡이 낮 시간에 몰린다는 뜻입니다. 봄 성수기는 기간이 분명하므로 피하거나 일부러 그 시기에 맞춰 가세요. 2026년 니시노마루 정원의 벚꽃 야간 개장은 3월 20일부터 4월 12일까지였고, 21:00까지 연장 운영, 입장 마감 20:30, 입장료 ¥350이었습니다. 이곳이 가장 아름다운 2주이자 단연 가장 붐비는 2주입니다. 이 기간을 피한 평일 오전은 전혀 다른 분위기입니다.`,
  },
  {
    q: "오사카성 입장권은 미리 예매해야 하나요?",
    a: "아니요. 박물관 공식 사이트는 입장 예약을 받지 않는다고 밝히고 있고, 입장 시간 지정도 없으며, 천수각 매표소에서 17:30까지 당일 입장권을 판매합니다. 다만 붐비는 날에는 직원이 17:30보다 일찍 매표 대기 줄을 마감할 수 있습니다. 미리 사 두면 편리할 뿐입니다. 박물관 공식 사이트에서 웹 티켓 구매 페이지로 연결되고, 클룩에서는 같은 입장권을 해외 발급 카드로 결제하고 스캔용 코드를 받을 수 있습니다. 늦은 시간까지 미루면 안 되는 것은 두 가지입니다. 좌석이 한정되어 있고 탑승 시간이 적힌 승선권이 필요한 고자부네, 그리고 인원과 출발 시간이 정해져 있는 가이드 투어입니다.",
  },
  {
    q: "아이와 함께 오사카성에 가도 괜찮을까요?",
    a: "요금으로 보면 좋습니다. 중학생 이하는 나이를 확인할 수 있는 서류가 있으면 무료이므로, 천수각은 가족에게 오사카에서 가장 저렴한 주요 관광지 중 하나입니다. 실제로 신경 쓸 점은 거리와 계단입니다. 모든 역에서 천수각까지 걸어서 15~20분이고, 박물관은 8개 층에 엘리베이터가 붐비며, 성으로 가는 길에는 한여름에 그늘이 거의 없습니다. 대신 공원은 오사카 중심에서 아이들이 마음껏 뛰어놀 수 있는 몇 안 되는 곳입니다. 아이들이 가장 기억하는 것은 보통 고자부네인데, 중학생 이하 어린이는 어른과 함께 타야 합니다.",
  },
  {
    q: "비 오는 날 오사카성에 가도 괜찮을까요?",
    a: "일부는 괜찮고, 구분이 분명합니다. 천수각은 8개 층의 실내 박물관이라 ¥1,200의 가치는 날씨와 관계없고, 미라이자의 카이요도 피규어 뮤지엄도 실내입니다. 비가 오면 나머지를 즐기기 어렵습니다. 고자부네는 지붕 없는 해자를 운항하고, 니시노마루 정원은 잔디밭이며, 망루는 트인 길을 지나야 하고, 각 역에서 걷는 15~20분 동안 비를 피할 곳이 없습니다. 비 오는 날에는 천수각만 보고, 고자부네와 정원은 다른 날로 미루세요.",
  },
];

/** Korean copy per English card, keyed by the English URL so the list stays in the English order. */
const SAME_DAY_KO: Record<string, Partial<KlookSameDayCard>> = {
  [osakaAmazingPass.url]: {
    kind: "패스",
    label: "오사카 주유패스(1일권 / 2일권)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "천수각, 니시노마루 정원, 고자부네, 망루, 카이요도 피규어 뮤지엄을 모두 주유패스로 이용할 수 있고, 시설 사이를 지하철로 이동할 수 있습니다. 가이유칸(오사카 수족관)은 포함되지 않습니다.",
  },
  [osakaCastleNishinomaruWalkingTour.url]: {
    kind: "투어",
    label: "오사카성과 니시노마루 정원 반일 워킹 투어",
    ctaLabel: "오사카성 워킹 투어 보기 →",
    why: "오사카성 공원과, 천수각 아래에 있는 유료 잔디 정원인 니시노마루 정원을 반나절 동안 도보로 둘러보는 그룹 투어입니다.",
  },
};

const sameDayFallback: Record<string, Partial<KlookSameDayCard>> = {
  "Food tour": {
    kind: "푸드 투어",
    label: "도톤보리 주간 푸드 투어",
    ctaLabel: "푸드 투어 보기 →",
    why: "도톤보리에서 11:00~14:00에 진행되는 투어입니다. 9:00에 천수각을 보고, 걸으면서 점심을 먹는 일정입니다.",
  },
  "Subway pass": {
    kind: "지하철 패스",
    label: "오사카 메트로 1일권 / 2일권",
    ctaLabel: "오사카 메트로 패스 보기 →",
    why: "주유패스 없이 오사카성에 가는 날에 맞습니다. 다니마치욘초메, 모리노미야, 덴마바시, 오사카 비즈니스파크역이 모두 오사카 메트로역이고, 도톤보리도 한 번 더 타면 됩니다.",
  },
  eSIM: {
    kind: "eSIM",
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "입장권 코드와 역 출구, 고자부네 매표소 위치를 모두 휴대폰으로 확인하게 되고, 공원을 가로지르는 데만 15~20분이 걸립니다.",
  },
};

const sameDayCards: KlookSameDayCard[] = osakaCastleSameDayCards.map((card) =>
  withKlookLocale(card, LOCALE, SAME_DAY_KO[card.url] ?? sameDayFallback[card.kind] ?? {}),
);

// The same-day cards under the main CTA leave the lower trip-prep block, as on the English page.
const notInTopCards = (item: { url: string }) => !osakaCastleSameDayCards.some((c) => c.url === item.url);

/** Korean copy keyed by the English URL, so the list survives changes to the cards above it. */
const TRIP_PREP_KO: Record<string, Partial<KlookTripPrepItem>> = {
  [osakaCastleTripPrep[0].url]: {
    label: "우메다·오사카역 주변 호텔",
    ctaLabel: "클룩에서 오사카역 호텔 보기 →",
    why: "우메다는 미도스지선 북쪽의 주요 교통 거점이고 오사카역과 이어져 있어, 오사카성과 우메다 전망대가 가깝고 오사카를 떠나는 열차도 숙소 근처에서 탈 수 있습니다.",
  },
  [osakaCastleTripPrep[1].url]: {
    label: "난바 주변 호텔",
    ctaLabel: "클룩에서 난바 호텔 보기 →",
    why: "같은 날의 남쪽 일정입니다. 난바에서 도톤보리와 구로몬 시장까지 걸어갈 수 있고, 간사이 공항으로 가는 난카이선이 난바에서 출발합니다.",
  },
  [osakaCastleTripPrep[2].url]: {
    label: "도톤보리 시티 크루즈",
    ctaLabel: "도톤보리 크루즈 보기 →",
    why: "다자에몬바시 선착장에서 글리코 간판 앞을 지나는 20분 크루즈로, 오사카성 관광을 마친 뒤 저녁에 즐기기 좋은 일정입니다.",
  },
  [osakaCastleTripPrep[3].url]: {
    label: "오사카 “나니 원더” 2층 오픈탑 버스 야경 투어",
    ctaLabel: "야경 버스 투어 보기 →",
    why: "오사카역 버스 터미널에서 출발해 미도스지를 따라 신세카이까지 달리는 오픈탑 야간 버스로, 천수각이 문을 닫은 뒤에 탈 수 있습니다.",
  },
};

const tripPrepItems: KlookTripPrepItem[] = osakaCastleTripPrep
  .filter(notInTopCards)
  .map((item) => withKlookLocale(item, LOCALE, TRIP_PREP_KO[item.url] ?? {}));

const tourPicks = [
  withKlookLocale(osakaCastleNishinomaruWalkingTour, LOCALE, {
    title: "오사카성과 니시노마루 정원 반일 워킹 투어",
    desc: "오사카성 공원과, 천수각 풍경이 엽서처럼 보이고 벚나무가 약 300그루 있는 유료 잔디밭 니시노마루 정원을 반나절 동안 도보로 둘러보는 그룹 투어입니다",
  }),
  withKlookLocale(osakaCastleUmedaTonboriDayTour, LOCALE, {
    title: "오사카성, 우메다 스카이빌딩, 톤보리 리버크루즈 당일 투어",
    desc: "오사카성, 우메다 전망대, 도톤보리 리버크루즈를 가이드와 함께 하루에 도는 투어로, 경로는 가이드가 정합니다",
  }),
  withKlookLocale(osakaSkyVistaHalfDayBusTour, LOCALE, {
    title: "오사카 스카이 비스타 2층 버스 반일 투어",
    desc: "지붕 없는 2층 버스를 타고 오사카성, 도톤보리, 쓰텐카쿠를 지나는 반일 그룹 투어로, 쇼핑하는 날 앉아서 이동하는 일정입니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "오사카성 천수각 입장료" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.86rem" }}>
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

export default function KoOsakaCastleTicketsPage({ updated }: { updated: PageUpdated }) {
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
            오사카성 천수각 입장료는 <strong>성인 ¥1,200</strong>(대학생·고등학생 ¥600, 중학생 이하 무료)이며, 운영 시간은{" "}
            <strong>9:00~18:00, 입장 마감 17:30</strong>입니다. 2026년 12월에는 27일까지 매일 문을 열고{" "}
            <strong>12월 28일~1월 1일</strong>에 휴관합니다. 입장 예약과 시간 지정은 없습니다. 매표소에서 사거나 웹 티켓을 미리
            사면 되고, 신경 쓸 줄은 매표 줄뿐인데 붐비는 날에는 직원이 17:30 전에 이 줄을 마감할 수 있습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금, 확인일 표시", "공원 안 유료 시설 5곳 요금"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>천수각</p>
                <p className={styles.verdictStatValue}>성인 ¥1,200, 학생 ¥600</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>운영 시간</p>
                <p className={styles.verdictStatValue}>9:00~18:00, 입장 마감 17:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>관람 소요 시간</p>
                <p className={styles.verdictStatValue}>실내 관람 약 60분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가는 방법</p>
                <p className={styles.verdictStatValue}>어느 역에서든 도보 15~20분</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 오사카성 천수각 입장권은 <strong>성인 ¥1,200</strong>, 학생증을 소지한
              대학생·고등학생 <strong>¥600</strong>, 중학생 이하 <strong>무료</strong>이며, 입장권 1장으로 도요토미
              이시가키관에도 입장할 수 있습니다. 천수각은 <strong>9:00부터 18:00까지, 입장 마감 17:30</strong>이고 12월
              28일부터 1월 1일까지 휴관하며, 오사카 공식 관광 사이트는 관람 시간을 <strong>약 60분</strong>으로
              안내합니다. 모든 역에서 <strong>걸어서 15~20분</strong>입니다. 많은 여행자가 예산을 짤 때 놓치는 부분은 공원
              안의 다른 유료 시설 4곳입니다. 니시노마루 정원, 고자부네, 망루, 카이요도 피규어 뮤지엄으로,{" "}
              <strong>5곳을 모두 이용하면 현장 요금은 합계 ¥5,200이며, {PASS_1_DAY}의 오사카 주유패스로는 모두 무료</strong>
              입니다. 12월에는 망루가 닫혀 있어(2026년 특별 공개는 11월 29일에 종료) 이용할 수 있는 4곳의 합계는 ¥4,300입니다. 모두{" "}
              {CHECKED}에 확인했습니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 오사카성 티켓 보기 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                오사카 주유패스 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards
          heading="떠나기 전에 결제: 주유패스, 가이드 워킹·푸드 투어, 지하철 패스, 데이터"
          cards={sameDayCards}
          footnote={
            <>
              오사카 주유패스로 천수각에 입장할 수 있지만(osaka-amazing-pass.com의 18번 시설, 2026년 12월 3일 확인),
              가이유칸(오사카 수족관)은 포함되지 않습니다.{" "}
              <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" hrefLang="en">
                가이유칸 입장권 가이드(영어)
              </Link>
              를 보세요. 도쿄에서 신칸센으로 온다면{" "}
              <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen">도쿄 오사카 신칸센</Link> 가이드에 신오사카까지의
              요금과 소요 시간이 있습니다. 오사카조코엔역(오사카 순환선)과 간사이 공항의 하루카를 같은 날 탄다면{" "}
              <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>(1일 ¥2,700)로
              둘 다 탈 수 있습니다. 간사이 공항에 도착해 난바가 아니라 교토, 신오사카, 덴노지로 간다면{" "}
              <KlookLink href={HARUKA_URL} target="_blank" rel={KLOOK_REL}>
                클룩에서 JR 하루카 티켓 보기 →
              </KlookLink>
            </>
          }
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>한눈에 보기 · 2026년 12월</span>
          <h2 className={styles.sectionTitle}>오사카성 요금, 운영 시간, 혼잡, 예약을 한 표로 보면?</h2>
          <Table head={["", "요금", "운영 시간(12월)", "혼잡", "사전 예약?"]} rows={glanceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: 2026-12-03 —{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
              osakacastle.net/guide/
            </a>
            (천수각 요금, 운영 시간, 휴관일, &ldquo;입장 예약을 받지 않음&rdquo;),{" "}
            <a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">
              osaka-amazing-pass.com
            </a>
            (정원, 고자부네, 망루, 카이요도의 요금·운영 시간·휴무), 오사카 공식 관광 사이트의{" "}
            <a href="https://osaka-info.jp/spot/osaka-castle-nishinomaru-garden/" target="_blank" rel="noopener noreferrer">
              니시노마루 정원
            </a>
            과{" "}
            <a href="https://osaka-info.jp/spot/golden-wasen-osaka-castle-gozabune/" target="_blank" rel="noopener noreferrer">
              고자부네
            </a>{" "}
            페이지. 정원은 패스 운영사 목록에 ¥300, 오사카 관광 사이트에 ¥200으로 나와 있으니 입구에서 확인하세요. 표의 시설은
            모두 오사카 주유패스로 무료입니다.
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>오사카성 입장권으로 무엇을 볼 수 있나요?</h2>
          <p className={styles.bodyText}>
            천수각 건물 하나입니다. ¥1,200 입장권으로 <strong>오사카성 천수각 박물관</strong>에 들어갈 수 있습니다. 복원된
            천수각 안에는 8개 층에 걸쳐 도요토미 히데요시와 도요토미 가문의 몰락을 가져온 전투에 관한 전시가 이어지며, 엘리베이터는 5층까지 운행하고
            8층 전망대까지는 계단으로 올라갑니다. 같은 날 <strong>도요토미 이시가키관</strong>에도 들어갈 수 있습니다. 일반 입장권으로
            볼 수 있는 것은 여기까지입니다.
          </p>
          <p className={styles.bodyText}>
            오사카성의 다른 시설은 무료이거나 요금을 따로 받으며, 이 페이지는 그 구분을 정리합니다. 해자, 성문, 오테몬으로
            들어가는 길, 천수각 아래의 미라이자 건물은 모두 무료로 둘러볼 수 있습니다. 정원, 안쪽 해자를 도는
            고자부네, 망루, 피규어 뮤지엄은 시설마다 요금과 대기 줄이 따로 있고, 마감 시간도 더 이릅니다. 5곳을 모두 이용하면 성인
            1명이 성벽 안에서만 <strong>¥5,200</strong>을 내게 되며, 그래서 오사카성은 오사카에서 주유패스의 혜택이
            가장 분명한 관광지입니다. 요금은 {CHECKED}에 확인했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>오사카성 천수각 입장료는 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            대상별로 요금이 정해져 있고, 날짜에 따라 달라지지 않으며 사전 예매 할인도 없습니다. 매표소와 온라인 요금이
            같습니다. 박물관 공식 사이트에 따르면 현재 요금은 2025년 4월 1일부터 적용되었습니다.
          </p>
          <Table head={["대상", "입장료", "참고"]} rows={priceRows.map((r) => [r.tier, r.price, r.what])} />
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {LAST_CHECKED_ISO} — 출처:{" "}
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
              osakacastle.net/guide/
            </a>{" "}
            (¥1,200 / ¥600 / 무료, 9:00~18:00, 입장 마감 17:30). 학생과 단체 요금은 {CHECKED}에 osakacastle.net과
            오사카 공식 관광 사이트에서 확인했습니다. 요금은 바뀔 수 있으니 구매 전에 확인하세요. 일본 각지의 입장료는
            확인 날짜와 함께{" "}
            <Link href="/ko/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              일본 관광지 입장권 가격표
            </Link>
            에 정리했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>운영 시간</span>
          <h2 className={styles.sectionTitle}>오사카성 천수각 운영 시간은 어떻게 되나요?</h2>
          <p className={styles.bodyText}>
            천수각은 <strong>9:00부터 18:00까지 운영하고, 입장권 판매와 입장은 17:30에 마감</strong>합니다. 입장 마감은 폐관
            30분 전입니다. <strong>12월 28일부터 1월 1일까지</strong> 휴관하고, 그 기간을 제외하면 1년 내내 운영합니다.
          </p>
          <p className={styles.bodyText}>
            박물관 공식 사이트에 꼭 확인해야 할 안내가 하나 있습니다. <strong>방문객이 많으면 17:30보다 일찍 입장을
            제한할 수 있다</strong>는 내용입니다. 벚꽃 시즌에 늦은 오후에 도착하면 입장하지 못할 수 있다는 뜻이고,
            운영사가 혼잡 시간대에 대해 알려 주는 가장 구체적인 정보입니다. 천수각 밖의 공원에는 출입문이나 폐장 시간이 따로
            없어서, 박물관이 문을 닫은 뒤에도 성벽과 야간 조명이 켜진 천수각을 볼 수 있습니다. 운영 시간은{" "}
            {CHECKED}에 확인했습니다.
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>오사카성 입장권은 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText}>
            <strong>아니요.</strong> 박물관 공식 사이트는 입장 예약을 받지 않는다고 밝히고 있고, 입장 시간 지정도 없으며,
            매표소에서 17:30까지 당일 입장권을 판매합니다. 유일한 제한은 매표 대기 줄입니다. 붐비는 날에는 직원이 17:30보다
            일찍 줄을 마감할 수 있으므로, 벚꽃 시즌에 17:00 이후 도착하는 것은 위험합니다. {CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            그래도 미리 결제해 두면 좋은 경우가 두 가지 있습니다. 천수각만 본다면 웹 티켓을 사 두면 매표소에서 결제할 필요가
            없습니다. 박물관은 osakacastle.net에서 자체 웹 티켓 사이트로 연결하고, 클룩에서는 같은 입장권을 영어로 해외 발급
            카드로 살 수 있습니다. 성 안의 유료 시설을 3곳 이상 이용한다면 출발 전에 산 오사카 주유패스로 모두 들어갈 수
            있습니다. 성 안에서 예외는 고자부네입니다. 사전 예약이 안 되며, 고쿠라쿠바시 옆 매표소에서 승선권을 사거나 탑승
            시간이 적힌 승선권으로 교환해야 합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 오사카성 티켓 보기 →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 오사카 주유패스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>성벽 안의 유료 시설</span>
          <h2 className={styles.sectionTitle}>오사카성 공원 안의 다른 유료 시설은 어디인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            오사카성 공원에는 유료 시설이 5곳 있습니다. 대부분이 사는 것은 천수각 입장권이고, 나머지 4곳을 이용하면
            비용이 늘어나며, 그중 3곳은 천수각보다 일찍 문을 닫습니다. 고자부네의 일본어 표기는 御座船입니다.
          </p>
          <Table
            head={["시설", "일반 요금", "운영 시간", "주유패스", "참고"]}
            rows={parkRows.map((r) => [r.place, r.fee, r.hours, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            요금과 운영 시간은 {CHECKED}에 오사카 주유패스 운영사의 이용 시설 목록에서, 고자부네 요금과 정원 휴무일은
            같은 날 오사카 공식 관광 사이트에서 확인했습니다. 요금과 관련해 한 가지 유의할 점이 있습니다. 니시노마루 정원은 패스
            운영사의 현재 목록에는 <strong>¥300</strong>, 오사카 관광 사이트의 오래된 페이지에는 아직{" "}
            <strong>¥200</strong>으로 나와 있으므로, 정원 입장료는 ¥200~300으로 예상하고 입구에서 확인하세요. 해자, 오테몬으로
            들어가는 길, 돌담, 미라이자 건물 자체 등 공원의 나머지는 모두 무료입니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 오사카성 티켓 보기 →
            </KlookLink>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              오사카성·니시노마루 정원 워킹 투어 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>오사카 주유패스 활용</span>
          <h2 className={styles.sectionTitle}>오사카성은 오사카 주유패스에 포함되나요?</h2>
          <p className={styles.bodyText}>
            <strong>네.</strong> 천수각은{" "}
            <Link href="/ko/guides/attractions/osaka-attractions-pass" style={linkStyle}>
              오사카 주유패스
            </Link>
            의 18번 시설로 패스 이용일마다 1회 무료로 입장할 수 있고, 오사카성의 유료 시설 3곳을 이용하면 패스 값이 빠집니다. 주유패스 이용 가능 시설 목록에 오사카성 공원 안의 유료 시설 5곳이 모두
            들어 있습니다. 천수각, 니시노마루 정원, 망루, 카이요도 피규어 뮤지엄, 고자부네입니다. 성인 1명의 현장 요금
            합계 <strong>¥5,200</strong>에 비해 1일권은 <strong>{PASS_1_DAY}</strong>이고, 우메다 스카이빌딩과 달리 어느
            시설에도 시간대 제한이 없습니다.
          </p>
          <p className={styles.bodyText}>
            계산은 간단합니다. 주유패스 1일권은 {PASS_1_DAY}입니다(공식 요금, 2026년 12월 3일 확인). 천수각과 고자부네는{" "}
            <strong>¥3,000</strong>, 천수각, 정원, 고자부네는 <strong>¥3,300</strong>으로 두 경우 모두 주유패스 가격보다 조금
            저렴하므로, 그날 지하철 요금까지 더해야 이득입니다. 천수각, 고자부네, 카이요도 피규어 뮤지엄은{" "}
            <strong>¥4,000</strong>으로, 성 안의 시설만 이용해도 주유패스 가격을 넘습니다. 천수각만 간다면 개별 입장권이 더 저렴합니다.
            정리하면 1곳이면 입장권을, 3곳 이상이면 패스를 사세요.{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              오사카 주유패스 가격과 비용 비교표(영어)
            </Link>
            에서 오사카 시내 전체 일정을 기준으로 같은 방식으로 비교했습니다.
          </p>
          <p className={styles.bodyText}>
            오사카성을 중심으로 주유패스 일정을 짜기 전에 시내 반대편의 조건도 알아 두어야 합니다.{" "}
            <Link href="/ko/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>
              우메다 스카이빌딩 입장권 가이드
            </Link>
            에서 설명한 것처럼 주유패스로 그 전망대에 무료 입장할 수 있는 시간은 <strong>15:00 전</strong>까지이므로, 패스를
            쓰는 날에는 오전에 우메다 전망대, 오후에 오사카성 순서로 다니세요. 반대 순서는 안 됩니다.{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              오사카 주유패스 가이드(영어)
            </Link>
            에서는 이용 가능한 40곳 이상의 시설 전체 목록, 2일권 가격, 주유패스가 적용되지 않는 주요 시설 2곳도 정리했고,{" "}
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              오사카에서 즐길 거리(영어)
            </Link>
            에서는 2~3일 일정을 어떻게 나눌지 정리했습니다. 시설 목록은 {CHECKED}에 확인했습니다. 복원된 천수각이 아닌 옛 모습 그대로의
            천수각을 보고 싶다면{" "}
            <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>
              오사카에서 가는 히메지성 당일치기(영어)
            </Link>
            를 보세요. JR 신쾌속으로 편도 약 1시간입니다. 유니버설 스튜디오 재팬은 주유패스에 포함되지 않아 입장권을
            따로 사야 하며, 혼잡한 날에 필요한 익스프레스 패스 4·7의 차이와 매진되는 시기는{" "}
            <Link href="/ko/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              유니버설 스튜디오 재팬 익스프레스 패스 가격·종류
            </Link>
            에 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 오사카 주유패스 보기 →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              천수각 입장권만 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>오사카성까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            공원 주변에 역이 5곳 있고, <strong>어느 역에서든 천수각까지 걸어서 약 15~20분</strong>입니다. 공원이 넓어서 지름길은
            없습니다. 역마다 천수각까지의 거리는 비슷하고, 공원에 들어가는 방향이 다릅니다.
          </p>
          <Table head={["역", "천수각까지 도보", "가는 길"]} rows={accessRows.map((r) => [r.station, r.walk, r.note])} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            시내버스는 오사카조 오테마에와 바바초 정류장에 정차하고, 수상버스는 북쪽의 오사카조코 선착장에 정차합니다. 역과
            출구는 {CHECKED}에 osakacastle.net에서, 도보 시간은 같은 날 오사카 공식 관광 사이트에서 확인했습니다.{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              오사카 교통 가이드(영어)
            </Link>
            에서 주오선과 다니마치선의 연결과 환승 방법을 설명했고, 주유패스를 사지 않는다면{" "}
            <Link href="/ko/guides/transport/osaka-metro-pass" style={linkStyle}>
              오사카 메트로 패스 가이드
            </Link>
            에서 1일권과 교통카드 중 어느 쪽이 저렴한지 비교했습니다.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별 안내</span>
          <h2 className={styles.sectionTitle}>오사카성 입장권 예매 방법</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 오사카성 티켓 보기 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              우메다 전망대, 리버크루즈와 함께 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="오사카성 입장권을 예매했다면, 출국 전에 모바일 데이터도 준비하세요." />

        <KlookTripPrep
          label="같은 날 함께 예약"
          heading="오사카성과 같은 날 무엇을 함께 하면 좋을까요?"
          intro="천수각과 성벽 주변을 보는 데 반나절이 걸리므로, 오후나 저녁에는 도톤보리와 묶는 것이 가장 잘 맞습니다. 글리코 간판 앞을 지나는 20분 리버크루즈나, 천수각이 18:00에 문을 닫은 뒤 타는 오픈탑 야간 버스가 있습니다. 우메다나 난바에 숙소를 잡으면 그날의 시작과 끝이 모두 가깝습니다."
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            주유패스를 쓰는 날에는{" "}
            <Link href="/ko/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>
              우메다 스카이빌딩
            </Link>
            을 오전에 넣고(주유패스 무료 입장은 15:00 전까지) 오사카성을 그 뒤에 가세요.{" "}
            <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              도톤보리 리버크루즈
            </Link>
            도 주유패스로 탈 수 있어 하루를 마무리하기 좋습니다. 국제운전면허증이 있다면 오후나 저녁에{" "}
            <Link href="/ko/guides/attractions/osaka-go-kart" style={linkStyle}>
              오사카 고카트
            </Link>
            로 도톤보리와 난바를 약 1시간 달릴 수도 있습니다. 가이유칸(오사카 수족관)은 주유패스에 포함되지 않으므로 다른 날에
            가는 편이 맞습니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="오사카성 관련 자주 묻는 질문" />

        <KlookTourPicks
          heading="가이드 투어, 또는 오사카의 나머지"
          intro="천수각에서 1시간, 성벽 주변에서 1시간을 보내면 반나절이고, 오사카성은 우메다와 도톤보리 사이에 애매하게 떨어져 있습니다. 첫 번째는 공원과 정원을 가이드와 함께 도는 투어이고, 두 번째는 오사카성, 우메다 전망대, 리버크루즈를 하루에 도는 투어입니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 현재 요금과 집합 장소를 확인하세요."
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/ko/guides/attractions/dotonbori-river-cruise", title: "도톤보리 리버크루즈(2026): 요금, 운항 시간, 선착장" },
            { href: "/ko/guides/attractions/umeda-sky-building-tickets", title: "우메다 스카이 빌딩 전망대 입장권 가격 2026: ¥2,000" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스 2026: ¥3,500, 살 만할까? 1일 일정(영어)" },
            { href: "/guides/attractions/things-to-do-osaka", title: "오사카에서 즐길 거리(2026): 패스가 이득인 곳과 아닌 곳(영어)" },
            { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "가이유칸 입장권(2026): 요금, 운영 시간, 입장 시간대(영어)" },
            { href: "/ko/guides/attractions/usj-tickets-express-pass", title: "유니버설 스튜디오 재팬 입장권과 익스프레스 패스(2026)" },
            { href: "/guides/transport/osaka-transportation", title: "오사카 교통 가이드(2026): 지하철, 열차, 교통카드(영어)" },
            { href: "/ko/guides/transport/osaka-metro-pass", title: "오사카 메트로 1일권 2026: 엔조이 에코 카드 ¥820, 살 만할까" },
            { href: "/ko/guides/attractions/japan-attraction-ticket-prices", title: "일본 관광지 입장권 가격 2026: 공식 요금과 예약 규칙" },
            { href: "/guides/attractions", title: "일본에서 즐길 거리 더 보기(영어) →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>1곳만 갈까요, 5곳 모두 갈까요?</h2>
            <p className={styles.ctaBannerDesc}>
              이곳에서 비용을 좌우하는 것은 이 질문뿐입니다. 천수각만 간다면 ¥1,200이고 단일 입장권을 사면 됩니다.
              고자부네, 정원, 망루를 더한다면 성벽 안에서만으로도 주유패스가 더 저렴하고, 지하철도 탈 수 있습니다. 결제
              전에 예약 화면의 취소 규정을 확인하세요.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                클룩에서 오사카성 티켓 보기 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                오사카 주유패스 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
