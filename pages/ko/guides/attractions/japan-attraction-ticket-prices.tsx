// 한국어 edition of /guides/attractions/japan-attraction-ticket-prices (task jtk-20261208-TR03).
// Mirrors the English page block for block as of 2026-12-09 (the Dec 8 "03" rebuild): the same H2
// sections in the same order, the same tables (big tickets, advance booking, online vs counter, Tokyo
// day, 2026 increases, four city tables, passes), the same FAQ (five in FAQPage, ten on the page) and
// the same Klook buttons. Every figure, date and source is the English page's: the city tables read
// data/attraction-prices.json through lib/attraction-prices-l10n.ts, which prints the current English
// wording for any record changed since it was translated, so no translated price can go stale.
// Nothing was re-checked or added for this edition and there are no first-hand claims.
// Title term: 일본 관광지 입장료 — the wording Korean news and travel pages use for admission fees
// (v.daum.net 2026-05-07 "日 관광시설 이중 가격제", reportera.co.kr "일본 주요 관광지, 입장료·숙박세 인상").
// Klook ad id: spare list empty on 8 Dec 2026, publishes on the ?aid=119070 fallback.
import { Fragment, type CSSProperties, type ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  attractionPrices,
  priceRows,
  priceSummary,
  PRICE_CSV_PATH,
  PRICE_GROUP_LABELS,
  PRICE_UPDATE_POLICY,
  PRICES,
  unpricedAttractions,
  type AttractionPrice,
  type PriceGroup,
} from "../../../../lib/attraction-prices";
import {
  localGroupLabel,
  localGuide,
  localPageText,
  localUpdatePolicy,
  localizePrice,
  localizeUnpriced,
  type LocalPrice,
} from "../../../../lib/attraction-prices-l10n";
import {
  attractionPricesSameTripPrep,
  attractionsHubSameTripPrep,
  fujiHakoneDayTour,
  ghibliParkTicket,
  hakoneFreepass,
  hakoneLoopBusTour,
  hiroshimaMiyajimaMultiCityDayTour,
  jrKansaiAreaPass,
  klookEsim,
  kyotoNaraKiyomizuTour,
  kyotoStayAreas,
  nikkoCulturalDayTourUrl,
  osakaAmazingPass,
  osakaStayAreas,
  shibuyaSkyTicketUrl,
  skytreeTicket,
  teamlabBorderlessTicketUrl,
  teamlabPlanetsTicketUrl,
  tokyoDisneyOneDayPassport,
  tokyoSharedAirportTransfer,
  tokyoSubwayTicket,
  tokyoTowerTicket,
  usjStudioPassUrl,
  whereToStayTokyoAreas,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { ghibliMuseumTicket } from "../../../../lib/klook-links-a35";
import { A35_TICKET_ROUTES } from "../../../../lib/a35-ticket-pages";
import { attractionArticles } from "../../../../lib/guides-attractions";
import { transportArticles } from "../../../../lib/guides-transport";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { NEXT_STEP_PLACEMENT } from "../../../../lib/next-step";
import { HOTEL_AREAS, hotelAreaUrl } from "../../../../lib/hotel-stay";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/japan-attraction-ticket-prices";
const EN_MARK = "(영어)";

const S = priceSummary;
const GROUP_ORDER: PriceGroup[] = ["views", "museums", "parks", "heritage", "passes"];
const ROW_COUNT = S.count;
const FRESH = attractionPrices.filter((p) => p.checked === S.lastChecked).length;
const REVISED_2026 = S.revisedIn(2026).sort((a, b) => (a.revisedOn! < b.revisedOn! ? -1 : 1));
const WITH_HISTORY = priceRows.filter((r) => r.previousChecked);

const yen = (n: number | null) => (n === null ? "—" : `¥${n.toLocaleString("en-US")}`);
const d = (iso: string | null) => (iso ? dateLabel(iso.length === 7 ? `${iso}-01` : iso, LOCALE) : "—");
const AS_OF = d(S.lastChecked);

/** Every record with its words in Korean (figures are the English record's). */
const LOCAL: Record<string, LocalPrice> = Object.fromEntries(
  attractionPrices.map((p) => [p.id, localizePrice(p, LOCALE, priceRows.find((r) => r.id === p.id)?.previousAdult ?? null)]),
);
const nameOf = (id: string) => LOCAL[id]?.name ?? id;
const names = (list: { id: string }[]) => list.map((p) => nameOf(p.id)).join(", ");
/** 받침이 있으면 withFinal, 없으면 without (뒤쪽 괄호는 건너뛰고 마지막 글자로 판단). */
function josa(word: string, withFinal: string, without: string) {
  const ch = word.replace(/\s*\([^()]*\)\s*$/, "").trim().slice(-1);
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 ? withFinal : without;
  if (/[0-9]/.test(ch)) return "013678".includes(ch) ? withFinal : without;
  return /[lmnLMN]/.test(ch) ? withFinal : without;
}
const POLICY = localUpdatePolicy(PRICE_UPDATE_POLICY, LOCALE);

const TICKET_COUNT_ROUNDED = `${Math.floor(ROW_COUNT / 10) * 10}개 이상`;
const TITLE = `일본 관광지 입장료 2026: 입장권 ${TICKET_COUNT_ROUNDED} 가격 비교`;
const H1 = `일본 관광지 입장료 2026: 도시별 입장권 ${ROW_COUNT}개 가격 비교`;
const DESC =
  "일본 관광지 입장료 2026: 도쿄 타워 ¥1,500, 시부야 스카이 ¥2,700, 팀랩 ¥3,400부터, USJ ¥8,400부터, 디즈니 ¥8,900부터. 미리 예매할 곳까지 정리했습니다.";

const MAJOR_CHECKED = "2026-12-09";
const MAJOR_DATE = d(MAJOR_CHECKED);

const LINK: CSSProperties = { color: "var(--text)", fontWeight: 600 };
const ACCENT: CSSProperties = { color: "var(--accent)", fontWeight: 600 };
const muted: CSSProperties = { display: "block", fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 400 };
const SOURCE_NOTE: CSSProperties = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" };
const BOTTOM_LINE: CSSProperties = { fontSize: "0.9rem", background: "var(--paper-alt, #f6f5f2)" };

/** A link to one of the site's guides: the Korean page when there is one, the English page (marked) otherwise. */
function Guide({ en, children, style, className }: { en: string; children: ReactNode; style?: CSSProperties; className?: string }) {
  const g = localGuide(en, LOCALE);
  return (
    <Link href={g.href} hrefLang={g.english ? "en" : undefined} style={style} className={className}>
      {children}
      {g.english ? EN_MARK : ""}
    </Link>
  );
}

const K = (url: string) => klookFor(url, LOCALE);

type MajorRow = {
  name: string;
  href: string;
  ticket: string;
  adult: string;
  bookAhead: string;
  sellsOut: string;
  sameDay: string;
  klookUrl: string;
  klookLabel: string;
};
const MAJOR_ROWS: MajorRow[] = [
  {
    name: "도쿄 디즈니랜드 / 디즈니씨",
    href: "/guides/attractions/tokyo-disney-tickets",
    ticket: "1데이 패스포트, 한 파크",
    adult: "날짜별 ¥8,900~¥12,400",
    bookAhead: "예: 2개월 전 일본 시간 14:00에 예매가 시작됩니다",
    sellsOut: "매진될 수 있습니다. 인기 날짜가 매진되며, 최고 요금 ¥12,400은 2026년 12월 12일, 19일, 25일, 26일입니다",
    sameDay: "아니요: 입장 게이트에서 팔지 않습니다",
    klookUrl: K(tokyoDisneyOneDayPassport.url),
    klookLabel: "디즈니 1데이 패스포트",
  },
  {
    name: "유니버설 스튜디오 재팬",
    href: "/guides/attractions/usj-tickets-express-pass",
    ticket: "1데이 스튜디오 패스",
    adult: "날짜별 ¥8,400~¥11,900",
    bookAhead: "예: 날짜 지정 입장권만 있으며, 약 2개월 전부터 예매할 수 있습니다",
    sellsOut: "2026년 12월 11~12일, 25~30일은 ¥11,900입니다. 익스프레스 패스가 먼저 매진됩니다",
    sameDay: "아니요: 날짜 지정 입장권만 있습니다",
    klookUrl: K(usjStudioPassUrl),
    klookLabel: "USJ 스튜디오 패스",
  },
  {
    name: "지브리 파크",
    href: "/guides/attractions/ghibli-park-tickets",
    ticket: "오산포 데이 패스 스탠더드",
    adult: "평일 ¥3,300 / 주말 ¥3,800",
    bookAhead: "예: 매월 10일 일본 시간 14:00에 2개월 뒤 한 달 치 예매가 시작됩니다",
    sellsOut: "예: 예매가 시작될 때마다 날짜가 매진됩니다",
    sameDay: "아니요: 파크 안에서 팔지 않습니다",
    klookUrl: K(ghibliParkTicket.url),
    klookLabel: "지브리 파크 티켓",
  },
  {
    name: "지브리 미술관(미타카)",
    href: "/guides/attractions/ghibli-museum-tickets",
    ticket: "날짜와 입장 시간 지정 입장권",
    adult: "¥1,000",
    bookAhead: "예: 로손 티켓에서 매월 10일 일본 시간 10:00에 다음 달 예매가 시작됩니다",
    sellsOut: "예",
    sameDay: "아니요: 미술관에서 팔지 않습니다",
    klookUrl: K(ghibliMuseumTicket.url),
    klookLabel: "지브리 미술관 티켓",
  },
  {
    name: "팀랩 플래닛 TOKYO",
    href: "/guides/attractions/teamlab-planets-tickets",
    ticket: "날짜와 입장 시간 지정",
    adult: "¥3,800부터(날짜에 따라 달라짐)",
    bookAhead: "예: 여행 날짜가 정해지면 바로",
    sellsOut: "매진될 수 있습니다. 팀랩도 입장 시간대가 매진될 수 있다고 안내합니다",
    sameDay: "온라인에서만, 남은 입장 시간대가 있을 때 살 수 있습니다. 현장에서는 팔지 않습니다",
    klookUrl: K(teamlabPlanetsTicketUrl),
    klookLabel: "팀랩 플래닛 티켓",
  },
  {
    name: "팀랩 보더리스",
    href: "/guides/attractions/teamlab-borderless-tickets",
    ticket: "날짜와 입장 시간 지정",
    adult: "¥3,400부터(날짜에 따라 달라짐)",
    bookAhead: "예: 여행 날짜가 정해지면 바로",
    sellsOut: "매진될 수 있습니다. 팀랩도 입장 시간대가 매진될 수 있다고 안내합니다",
    sameDay: "매진되지 않았다면 가능합니다. 현장 구매는 ¥200 더 비쌉니다",
    klookUrl: K(teamlabBorderlessTicketUrl),
    klookLabel: "팀랩 보더리스 티켓",
  },
  {
    name: "시부야 스카이",
    href: "/guides/attractions/shibuya-sky-tickets",
    ticket: "20분 단위 입장 시간",
    adult: "온라인 15:00 이전 ¥2,700 / 15:00부터 ¥3,400",
    bookAhead: "일몰 시간대라면 필요합니다. 입장일 2주 전 일본 시간 00:00에 예매가 시작됩니다",
    sellsOut: "일몰 시간대가 먼저 매진되며, 다른 시간대는 대개 매진되지 않습니다",
    sameDay: "현장 창구 ¥3,000 / ¥3,700. 온라인에서 매진되면 현장에서도 살 수 없습니다",
    klookUrl: K(shibuyaSkyTicketUrl),
    klookLabel: "시부야 스카이 티켓",
  },
  {
    name: "도쿄 스카이트리",
    href: "/guides/attractions/tokyo-skytree-tickets",
    ticket: "플로어 350 전망대",
    adult: "¥1,800부터",
    bookAhead: "선택: 온라인으로 사면 현장 창구의 ¥500 추가 요금이 없습니다",
    sellsOut: "거의 없습니다",
    sameDay: "예: 4층 창구에서는 ¥500이 추가됩니다",
    klookUrl: K(skytreeTicket.url),
    klookLabel: "스카이트리 티켓",
  },
  {
    name: "도쿄 타워",
    href: "/guides/attractions/tokyo-tower-tickets",
    ticket: "메인 데크(150m)",
    adult: "¥1,500(톱 데크 투어 온라인 ¥3,300 / 현장 ¥3,500)",
    bookAhead: "아니요: 바로 입장할 수 있으며 23:00까지 운영합니다",
    sellsOut: "아니요",
    sameDay: "예: 메인 데크는 현장에서도 같은 ¥1,500입니다",
    klookUrl: K(tokyoTowerTicket.url),
    klookLabel: "도쿄 타워 티켓",
  },
];

/** "출발 전에 예매할 것": the English page's four cards, on Klook's ko path. */
const BOOK_BEFORE_CARDS: KlookSameDayCard[] = [
  {
    label: "후지산·하코네 1일 투어",
    kind: "1일 투어 · 도쿄 출발",
    ctaLabel: "후지산·하코네 투어 보기 →",
    url: K(fujiHakoneDayTour.url),
    why: "디즈니나 팀랩처럼 날짜별로 판매하므로, 위의 날짜 지정 입장권과 함께 한 번에 예약할 수 있습니다.",
  },
  {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    kind: "패스 · 도쿄 지하철",
    ctaLabel: "도쿄 서브웨이 티켓 보기 →",
    url: K(tokyoSubwayTicket.url),
    why: "시부야 스카이, 스카이트리, 도쿄 타워, 팀랩 두 곳은 모두 도쿄 메트로나 도에이 지하철로 이동하며, 이 패스는 두 회사의 전 노선에서 사용할 수 있습니다.",
  },
  {
    label: "오사카 주유패스(1일 / 2일)",
    kind: "패스 · 오사카",
    ctaLabel: "오사카 주유패스 보기 →",
    url: K(osakaAmazingPass.url),
    why: "오사카성, 우메다 스카이 빌딩, 리버 크루즈가 지하철과 함께 포함됩니다. USJ는 포함되지 않으므로 오사카의 다른 하루에 사용합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    kind: "모바일 데이터",
    ctaLabel: "클룩 eSIM 보기 →",
    url: K(klookEsim.url),
    why: "디즈니, USJ, 지브리 파크, 팀랩 입장권은 입장 게이트에서 휴대폰의 QR 코드로 보여 주므로, 도착한 날부터 모바일 데이터가 필요합니다.",
  },
];

/** 온라인과 현장 요금. 첫 줄이 결론입니다(2026-12-09 각 공식 사이트). */
const ONLINE_VS_GATE = [
  { name: "시부야 스카이(성인)", online: "¥2,700 / ¥3,400", gate: "¥3,000 / ¥3,700", diff: "온라인이 ¥300 저렴(15:00 이전 / 15:00부터)" },
  { name: "도쿄 스카이트리(플로어 350)", online: "¥1,800부터", gate: "온라인 요금 + ¥500", diff: "온라인이 ¥500 저렴" },
  { name: "팀랩 보더리스", online: "¥3,400부터", gate: "온라인 요금 + ¥200", diff: "온라인이 ¥200 저렴" },
  { name: "도쿄 타워 톱 데크 투어", online: "¥3,300", gate: "¥3,500", diff: "온라인이 ¥200 저렴" },
  { name: "도쿄 타워 메인 데크", online: "¥1,500", gate: "¥1,500", diff: "같은 요금" },
  { name: "도쿄 디즈니, USJ, 지브리 파크, 팀랩 플래닛", online: "날짜 지정 입장권", gate: "입장 게이트에서 팔지 않음", diff: "온라인으로만 구매 가능" },
];

const MAJOR_SOURCES = [
  { label: "tokyodisneyresort.jp", url: "https://www.tokyodisneyresort.jp/en/ticket/index.html" },
  { label: "store.usj.co.jp(가격 캘린더)", url: "https://store.usj.co.jp/ja/jp/c/ticket" },
  { label: "ghibli-park.jp", url: "https://ghibli-park.jp/en/ticket/" },
  { label: "ghibli-museum.jp", url: "https://www.ghibli-museum.jp/en/tickets/" },
  { label: "teamlab.art(플래닛)", url: "https://www.teamlab.art/e/planets/" },
  { label: "teamlab.art(보더리스)", url: "https://www.teamlab.art/e/borderless-azabudai/" },
  { label: "shibuya-scramble-square.com", url: "https://www.shibuya-scramble-square.com/sky/ticket/" },
  { label: "tokyo-skytree.jp", url: "https://en.tokyo-skytree.jp/ticket/" },
  { label: "tokyotower.co.jp", url: "https://www.tokyotower.co.jp/fee/" },
];

/** 미리 예매해야 할까요? 첫 줄이 결론입니다. */
const PREBOOK_ROWS = [
  {
    answer: "예, 출국 전에",
    which: "도쿄 디즈니랜드와 디즈니씨, 유니버설 스튜디오 재팬, 지브리 파크, 지브리 미술관, 팀랩 플래닛",
    why: "입장 게이트에서 팔지 않거나 날짜 지정 입장권만 있습니다. 그날의 입장권이 없으면 들어갈 수 없습니다.",
  },
  {
    answer: "예, 원하는 입장 시간이 있다면",
    which: "일몰 시간대의 시부야 스카이, 팀랩 보더리스, 팀랩 바이오볼텍스 교토",
    why: "운영사가 매진될 수 있다고 안내하는 지정 시간제 입장권입니다. 특히 교토는 주말과 공휴일에 매진되기 쉽습니다. 당일 입장권은 남은 시간대가 있을 때만 살 수 있습니다.",
  },
  {
    answer: "선택: 온라인이 더 저렴",
    which: "도쿄 스카이트리(현장 창구 ¥500 추가), 시부야 스카이(온라인이 ¥300 저렴)",
    why: "당일 입장권이 있지만 현장 창구에서 사면 더 비쌉니다.",
  },
  {
    answer: "아니요: 바로 입장",
    which: "도쿄 타워 메인 데크, 그리고 아래 표에 있는 대부분의 절, 성, 정원, 박물관",
    why: "현장에서도 같은 요금이며 입장 시간 지정이 없습니다.",
  },
];

const ANSWER = `일본 관광지 ${ROW_COUNT}곳의 공식 입장료를 각 운영사의 공식 사이트에서 확인했습니다(그중 ${FRESH}곳은 ${AS_OF}). 유료 ${S.paidCount}곳의 성인 최저 요금 중앙값은 ${yen(S.medianAdultYen)}이며, ${S.mustBook.length}곳은 도착 전에 예매해야 하고 ${S.freeCount}곳은 무료입니다.`;
const CITE = `Japan Travel Kit, "일본 관광지 입장료 2026", https://www.japan-travel-kit.com${ROUTE} (공식 요금 확인 ${d(S.firstChecked)}~${AS_OF}).`;

/** 패스와 개별 입장권 비교. 요금과 확인 날짜는 영어판과 같습니다. */
const PASS_ROWS = [
  {
    pass: "도쿄 서브웨이 티켓",
    href: "/guides/attractions/tokyo-subway-ticket",
    covers: "처음 사용한 시점부터 도쿄 메트로와 도에이 지하철 전 노선을 횟수 제한 없이 탈 수 있습니다. JR에는 사용할 수 없으므로 야마노테선은 포함되지 않습니다.",
    breakEven:
      "도쿄 메트로 성인 운임은 1회 ¥178~¥324이므로, 24시간권은 한 번의 이용 기간 안에 5~6회 이상 타면 더 저렴합니다. 72시간권은 하루 약 ¥667이라 짧은 구간을 4회만 타도 더 저렴합니다.",
    price: "성인 24 / 48 / 72시간 ¥1,000 / ¥1,500 / ¥2,000",
    source: "tokyometro.jp, 2026년 10월 19일 확인",
    url: K(tokyoSubwayTicket.url),
    cta: "서브웨이 티켓 보기 →",
  },
  {
    pass: "오사카 주유패스",
    href: "/guides/attractions/osaka-attractions-pass",
    covers:
      "오사카 메트로, 시영 버스, 오사카 시내 사철을 횟수 제한 없이 타고, 오사카성, 우메다 스카이 빌딩 전망대, 쓰텐카쿠, HEP FIVE 관람차, 리버 크루즈 등 약 40개 시설에 무료로 입장합니다. 유니버설 스튜디오 재팬과 가이유칸은 포함되지 않습니다.",
    breakEven:
      "유료 시설 세 곳이면 더 저렴합니다. 오사카성(¥1,200), 15:00 이전의 우메다 스카이 빌딩(¥2,000), 돈보리 리버 크루즈(¥2,000)는 현장 요금 합계가 ¥5,200으로 ¥3,500 패스보다 비쌉니다. 천수각과 고자부네(¥3,000)처럼 저렴한 시설 두 곳은 지하철 이용분을 더해야 패스 값에 가까워집니다.",
    price: "¥3,500(1일) / ¥5,000(2일), 전 연령 같은 요금",
    source: "osaka-amazing-pass.com/en, 2026년 11월 9일 확인",
    url: K(osakaAmazingPass.url),
    cta: "오사카 주유패스 보기 →",
  },
  {
    pass: "하코네 프리패스",
    href: "/guides/attractions/hakone-free-pass",
    covers:
      "오다큐선 왕복과 하코네를 한 바퀴 도는 8가지 교통수단(등산 열차, 케이블카, 로프웨이, 아시노코 유람선, 지정 버스)을 이용할 수 있습니다. 로망스카 지정석은 ¥1,200 추가이며 1일권은 없습니다.",
    breakEven:
      "하코네를 한 바퀴 모두 돌면 충분히 더 저렴합니다. 로프웨이만 ¥2,000, 유람선은 ¥1,200이며, 오다큐가 공개한 비교에 따르면 같은 하코네 경로가 JR 이용 시 ¥9,200, 패스 이용 시 ¥7,100입니다. 짧은 구간 두 번으로는 패스 값을 넘지 않습니다.",
    price: "신주쿠 출발 ¥7,100(2일) / ¥7,500(3일), 오다와라 출발 ¥6,000 / ¥6,400",
    source: "odakyu-global.com, hakonenavi.jp, 2026년 10월 25일 확인",
    url: K(hakoneFreepass.url),
    cta: "하코네 프리패스 보기 →",
  },
  {
    pass: "WEST QR 간사이 에어리어 패스",
    href: "/guides/attractions/kansai-area-pass",
    covers:
      "오사카, 교토, 고베, 나라, 히메지 주변의 JR 서일본 보통, 쾌속, 신쾌속 열차와 간사이 공항에서 출발하는 하루카 자유석을 횟수 제한 없이 이용하며, 하루카 지정석은 2회 이용할 수 있습니다. 지하철, 시내버스, 사철, 신칸센에는 사용할 수 없습니다.",
    breakEven:
      "공항 구간이 대부분을 차지합니다. 2026년 11월 1일부터 교토까지 가는 하루카 할인 편도 승차권이 ¥2,700으로 1일권과 같은 가격이므로, 그날의 다른 JR 이용분은 모두 추가 혜택입니다.",
    price: "성인 ¥2,700(1일)~¥6,700(4일), 어린이 반액",
    source: "westjr.co.jp, 2026년 10월 25일 확인",
    url: K(jrKansaiAreaPass.url),
    cta: "간사이 패스 보기 →",
  },
];

/** 1일 투어와 직접 입장권 구매 비교. 투어 요금은 적지 않습니다(영어판과 같음). */
const TOUR_ROWS = [
  {
    title: "후지산·하코네 1일 투어",
    covers:
      "후지산 5합목과 하코네의 화산 지대, 아시노코를 도쿄에서 하루에 둘러봅니다. 5합목은 입장료가 없으므로 예약하는 것은 버스이며, 열차와 산악 버스로 가기 가장 어려운 부분이 바로 이 이동입니다.",
    url: K(fujiHakoneDayTour.url),
    cta: "후지산·하코네 투어 보기 →",
  },
  {
    title: "하코네 오와쿠다니, 아시노코, 하코네 신사 버스 투어",
    covers:
      "가이드와 함께 하코네를 한 바퀴 도는 투어로, 로프웨이와 해적선 유람선이 포함됩니다. 따로 사면 ¥2,000과 ¥1,200인 두 구간이며, 하코네 프리패스가 있는 이유이기도 합니다.",
    url: K(hakoneLoopBusTour.url),
    cta: "하코네 투어 보기 →",
  },
  {
    title: "교토·나라 1일 투어: 기요미즈데라, 후시미 이나리, 나라 공원",
    covers:
      "오사카나 교토에서 출발해 기요미즈데라, 후시미 이나리, 나라 공원을 버스로 하루에 둘러봅니다. 나라 공원 입장과 사슴 관람은 투어 여부와 관계없이 무료이며, 도다이지 대불전의 ¥800은 위의 오사카 표에서 투어마다 포함 여부가 다른 요금이므로 예약 전에 포함 사항을 확인하세요.",
    url: K(kyotoNaraKiyomizuTour.url),
    cta: "교토·나라 투어 보기 →",
  },
  {
    title: "히로시마·미야지마 1일 투어(히로시마, 교토, 오사카 출발)",
    covers:
      "이쓰쿠시마 신사와 평화기념공원을 가이드와 함께 하루에 둘러보며, 히로시마, 교토, 오사카에서 출발합니다. 입장료는 신사 ¥300, 자료관 ¥200으로 적기 때문에 실제로 예약하는 것은 긴 열차 구간과 미야지마 페리입니다.",
    url: K(hiroshimaMiyajimaMultiCityDayTour.url),
    cta: "미야지마 투어 보기 →",
  },
  {
    title: "도쿄 출발 닛코 1일 투어",
    covers:
      "도쇼구, 게곤 폭포, 주젠지 호수를 하루에 둘러봅니다. 도쇼구의 성인 입장료 ¥1,600은 위의 도쿄 표에 있으며, 투어를 이용하면 이로하자카를 오르는 버스 이동을 따로 준비하지 않아도 됩니다.",
    url: K(nikkoCulturalDayTourUrl),
    cta: "닛코 투어 보기 →",
  },
];

/** 입장권을 예매하기 전에 정해 둘 세 가지. */
const BEFORE_BOOKING = [
  {
    title: "입장 시간보다 숙박 지역을 먼저 정하세요",
    body:
      "지정 시간제 입장권은 제시간에 도착할 수 있어야 의미가 있습니다. 팀랩은 30분 단위로 입장 시간을 판매하고, 시부야 스카이는 일몰 시간대가 매진됩니다. 숙박 지역 가이드에서 각 지역을 지나는 노선으로 비교해 보세요.",
    links: [
      { href: "/guides/attractions/where-to-stay-in-tokyo", label: "도쿄 숙박 지역" },
      { href: "/guides/attractions/where-to-stay-in-osaka", label: "오사카" },
      { href: "/guides/attractions/where-to-stay-in-kyoto", label: "교토" },
    ],
    klook: [
      { label: "신주쿠 호텔", url: K(whereToStayTokyoAreas[0].url) },
      { label: "난바 호텔", url: K(osakaStayAreas[1].url) },
      { label: "교토역 호텔", url: K(kyotoStayAreas[0].url) },
    ],
  },
  {
    title: "공항에서 시내로 들어가는 방법을 정해 두세요",
    body: "일본에 도착하는 날은 그날 날짜로 예매한 입장권을 쓰지 못하게 될 가능성이 가장 큰 날입니다. 도착 시간에 맞는 열차나 버스는",
    links: [{ href: "/ko/guides/transport/tokyo-airport-transfer", label: "도쿄 공항 교통 가이드" }],
    klook: [{ label: "합승 픽업: 나리타 또는 하네다 → 도쿄", url: K(tokyoSharedAirportTransfer.url) }],
  },
  {
    title: "QR 코드를 보여 주기 전에 모바일 데이터를 준비하세요",
    body:
      "이 페이지의 입장권은 거의 모두 휴대폰으로 QR 코드를 보여 주는 방식이며, 팀랩 두 곳은 현장에서 입장권을 팔지 않습니다. 그래서 모바일 데이터는 단순한 편의가 아니라 입장권을 쓰는 데 꼭 필요합니다.",
    links: [{ href: "/guides/esim/best-esim-japan", label: "일본 eSIM 추천" }],
    klook: [{ label: "클룩 일본 eSIM", url: K(klookEsim.url) }],
  },
];

/** 도시별 표(영어판과 같은 지역 구분). */
type CityKey = "tokyo" | "osaka" | "kyoto" | "other";
const CITY_TABLES: { key: CityKey; label: string; h2: string; areas: string[] | null }[] = [
  {
    key: "tokyo",
    label: "도쿄",
    h2: "도쿄 관광지 입장료(하코네, 가마쿠라, 닛코, 후지산 포함)",
    areas: ["Tokyo", "Chiba", "Kanagawa", "Tochigi", "Yamanashi", "Yamanashi / Shizuoka"],
  },
  { key: "osaka", label: "오사카", h2: "오사카 관광지 입장료(고베, 히메지, 나라 포함)", areas: ["Osaka", "Hyogo", "Nara"] },
  { key: "kyoto", label: "교토", h2: "교토 관광지 입장료", areas: ["Kyoto"] },
  { key: "other", label: "그 밖의 지역", h2: "그 밖의 일본 지역 관광지 입장료", areas: null },
];
const NAMED_AREAS = CITY_TABLES.flatMap((c) => c.areas ?? []);
const BOOKING_ORDER: Record<string, number> = { Required: 0, Advised: 1, "Not needed": 2 };
const BOOKING_LABEL: Record<string, string> = { Required: "사전 예매 필수", Advised: "예매 권장", "Not needed": "필요 없음" };
const SAME_DAY_LABEL: Record<string, string> = { Yes: "예", No: "아니요", Limited: "제한적" };

function cityRows(city: (typeof CITY_TABLES)[number]): AttractionPrice[] {
  return attractionPrices
    .filter((p) => (city.areas ? city.areas.includes(p.area) : !NAMED_AREAS.includes(p.area)))
    .sort(
      (a, b) =>
        (BOOKING_ORDER[a.booking] ?? 3) - (BOOKING_ORDER[b.booking] ?? 3) ||
        GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group),
    );
}

const ROW_TICKET_PAGE: Record<string, string> = {
  ghibliMuseum: "/guides/attractions/ghibli-museum-tickets",
  sunshineAquarium: "/guides/attractions/sunshine-aquarium-tickets",
  sumidaAquarium: "/guides/attractions/sumida-aquarium-tickets",
  tokyoNationalMuseum: "/guides/attractions/tokyo-national-museum-tickets",
  hakoneOpenAirMuseum: "/guides/attractions/hakone-open-air-museum-tickets",
  kyotoRailwayMuseum: "/guides/attractions/kyoto-railway-museum-tickets",
  toeiKyotoStudioPark: "/guides/attractions/toei-kyoto-studio-park-tickets",
  shiroiKoibitoPark: "/guides/attractions/shiroi-koibito-park-tickets",
  nijoCastle: "/guides/attractions/nijo-castle-tickets",
  kenrokuen: "/guides/attractions/kenrokuen-garden-tickets",
  kumamotoCastle: "/guides/attractions/kumamoto-castle-tickets",
  asahiyamaZoo: "/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
  mtFujiPass: "/guides/transport/mt-fuji-pass",
};
const rowGuide = (p: AttractionPrice) => ROW_TICKET_PAGE[p.id] ?? p.href;

const A35_ARTICLES = (() => {
  const byHref = new Map([...attractionArticles, ...transportArticles].map((a) => [a.href, a]));
  return A35_TICKET_ROUTES.map((href) => byHref.get(href)).filter((a): a is NonNullable<typeof a> => Boolean(a));
})();
const LINKED_FROM_ROWS = new Set(attractionPrices.map(rowGuide).filter(Boolean));
const shortTitle = (title: string) => title.split(/ 20\d\d|:| \(/)[0].trim();
function a35ForCity(key: CityKey) {
  return A35_ARTICLES.filter((a) => (key === "other" ? !["tokyo", "osaka", "kyoto"].includes(a.city) : a.city === key)).filter(
    (a) => !LINKED_FROM_ROWS.has(a.href),
  );
}
const A35_EXTRA_COUNT = CITY_TABLES.reduce((n, c) => n + a35ForCity(c.key).length, 0);

/** 도쿄 관광 하루 비용(영어판과 같은 금액). */
const TOKYO_DAYS = [
  {
    day: "무료 위주의 하루",
    plan: "도쿄도청 전망실(무료), 신주쿠교엔 ¥500, 도쿄 국립박물관 ¥1,000, 도쿄 서브웨이 티켓 24시간 ¥1,000",
    total: "¥2,500",
  },
  {
    day: "타워와 수족관",
    plan: "도쿄 스카이트리 ¥1,800부터, 스미다 수족관 ¥2,700, 도쿄 타워 ¥1,500, 지하철 24시간 ¥1,000",
    total: "¥7,000부터",
  },
  {
    day: "팀랩과 시부야 스카이",
    plan: "팀랩 플래닛 ¥3,800부터, 시부야 스카이 15:00 이전 ¥2,700(일몰 시간대는 ¥3,400), 지하철 24시간 ¥1,000",
    total: "¥7,500부터(일몰 시간대는 ¥8,200)",
  },
  {
    day: "도쿄 디즈니의 하루",
    plan: "도쿄 디즈니랜드 또는 디즈니씨 1데이 패스포트, 날짜별 요금",
    total: "¥8,900~¥12,400(입장권만)",
  },
];

function groupRange(group: PriceGroup): string {
  const mins = priceRows.filter((r) => r.group === group && r.adultMinYen).map((r) => r.adultMinYen as number);
  if (!mins.length) return "무료";
  const sorted = [...mins].sort((a, b) => a - b);
  const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : Math.round((sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2);
  return `${yen(sorted[0])}~${yen(sorted[sorted.length - 1])}(중앙값 ${yen(mid)})`;
}

const sanrioAdult = LOCAL.sanrioPuroland?.adult ?? PRICES.sanrioPuroland.adult;

const faqItems: FaqItem[] = [
  {
    q: "2026년 일본 관광지 입장료는 얼마인가요?",
    a: `대표적인 입장권은 성인 ¥1,500~¥12,400입니다. 도쿄 타워 ¥1,500, 도쿄 스카이트리 ¥1,800부터, 시부야 스카이 15:00 이전 온라인 ¥2,700, 지브리 파크 평일 ¥3,300, 팀랩 보더리스 ¥3,400부터, 팀랩 플래닛 ¥3,800부터, 유니버설 스튜디오 재팬 1데이 스튜디오 패스는 날짜별 ¥8,400~¥11,900, 도쿄 디즈니랜드 또는 디즈니씨 1데이 패스포트는 날짜별 ¥8,900~¥12,400입니다(공식 사이트, ${MAJOR_DATE} 확인). 이 페이지 전체 표의 유료 ${S.paidCount}곳은 성인 최저 요금 중앙값이 ${yen(S.medianAdultYen)}이며, 각 운영사 공식 사이트에서 확인했습니다(최근 확인 ${AS_OF}). 가장 저렴한 곳은 ${names(S.cheapestPaid)}(${yen(S.minPaidYen)})이고, 최저 요금이 가장 높은 곳은 ${names(S.dearest)}(${yen(S.maxPaidYen)}${S.dearest[0]?.pricing === "variable" ? "부터, 날짜별 요금" : ""})입니다. 유형별로는 ${GROUP_ORDER.map((g) => `${localGroupLabel(g, PRICE_GROUP_LABELS[g].label, LOCALE)} ${groupRange(g)}`).join(", ")}입니다. ${S.freeCount}곳은 입장료가 전혀 없으며, 많은 공립 박물관, 동물원, 정원, 성은 어린이가 무료입니다.`,
  },
  {
    q: "일본 관광지 중 사전 예매가 필요한 곳은 어디인가요?",
    a: "잘 알려진 곳 중 다섯 곳은 도착 전에 입장권을 사야 합니다. 도쿄 디즈니랜드와 디즈니씨(2개월 전 일본 시간 14:00에 예매 시작), 유니버설 스튜디오 재팬, 지브리 파크(매월 10일 일본 시간 14:00에 예매 시작), 지브리 미술관, 팀랩 플래닛은 날짜나 시간 지정 입장권만 팔며 입장 게이트에서는 팔지 않습니다. 팀랩 보더리스는 현장 구매가 ¥200 더 비싸므로 여행 날짜가 정해지면 예매하는 것이 좋고, 시부야 스카이는 일몰 시간대만 2주 전에 예매하면 됩니다. 도쿄 스카이트리는 미리 사면 ¥500 저렴합니다. 도쿄 타워와 대부분의 절, 성, 정원, 박물관은 현장에서 같은 요금으로 바로 입장할 수 있습니다.",
  },
  {
    q: "도쿄 하루 관광 비용은 얼마인가요?",
    a: "입장료와 도쿄 서브웨이 티켓 24시간권(¥1,000)을 합치면, 무료 위주의 하루(도쿄도청 전망실, 신주쿠교엔 ¥500, 도쿄 국립박물관 ¥1,000)는 약 ¥2,500, 팀랩 플래닛(¥3,800부터)과 시부야 스카이(¥2,700, 일몰 시간대는 ¥3,400) 같은 유료 명소를 넣은 하루는 ¥7,000~¥8,200입니다. 도쿄 디즈니의 하루는 1데이 패스포트만 ¥8,900~¥12,400입니다. 식비, 숙박비, 마이하마까지의 교통비는 포함되지 않습니다.",
  },
  {
    q: "일본 관광지 중 매진되는 곳은 어디인가요?",
    a: "세 가지입니다. 시부야 스카이의 일몰 시간대는 2주 전 일본 시간 00:00에 예매가 시작되면 가장 먼저 매진됩니다. 팀랩의 지정 시간제 입장권은 팀랩도 매진될 수 있다고 안내하며, 특히 바이오볼텍스 교토는 주말과 공휴일에 매진되기 쉽습니다. 지브리 파크는 매월 10일 일본 시간 14:00에 2개월 뒤 한 달 치 예매를 시작하고, 지브리 미술관은 현장에서 팔지 않습니다. 도쿄 디즈니와 유니버설 스튜디오 재팬은 날짜 지정 입장권만 팔고 디즈니는 입장 게이트에서도 팔지 않으므로, 방문 날짜의 입장권이 있어야 입장할 수 있습니다. 도쿄 타워와 도쿄 스카이트리는 당일 입장권을 팝니다.",
  },
  {
    q: "일본 관광지 입장권은 미리 예매해야 하나요?",
    a: `대형 시설은 미리 예매해야 합니다. 도쿄 디즈니랜드와 디즈니씨, 유니버설 스튜디오 재팬, 지브리 파크, 지브리 미술관, 팀랩 플래닛은 날짜 지정 입장권만 팔거나 입장 게이트에서 팔지 않으므로 출국 전에 예매하세요. 시부야 스카이는 일몰 시간대만 예매가 필요하고, 도쿄 스카이트리는 미리 사면 ¥500 저렴합니다. 이 페이지의 ${ROW_COUNT}곳 중 ${S.mustBook.length}곳은 도착 전에 사야 하는 날짜나 시간 지정 입장권만 팝니다: ${names(S.mustBook)}. ${S.noSameDay.length ? `${names(S.noSameDay)}${josa(names(S.noSameDay), "은", "는")} 입장 게이트에서 당일 입장권을 전혀 팔지 않습니다. ` : ""}또 ${attractionPrices.filter((p) => p.booking === "Advised").length}곳은 입장 시간대가 매진되거나 온라인이 더 저렴해 예매하는 것이 좋고, 나머지 ${S.noBooking.length}곳은 바로 입장할 수 있습니다. 유니버설 스튜디오 재팬도 날짜 지정 스튜디오 패스만 팔며, 공식 스토어 캘린더의 요금은 날짜별 ¥8,400~¥11,900입니다.`,
  },
  {
    q: "2026년에 입장료를 올린 일본 관광지는 어디인가요?",
    a: `이 표에서 ${REVISED_2026.length}곳이 공식 사이트에 2026년 요금 개정을 발표했습니다: ${REVISED_2026.map((r) => `${nameOf(r.id)}(${LOCAL[r.id]?.revised?.note ?? r.revisionNote}, ${d(r.revisedOn)}부터)`).join("; ")}. 이 표는 운영사가 직접 발표한 개정만 싣습니다.`,
  },
  {
    q: "관광지 입장권은 온라인으로 사는 것이 더 저렴한가요?",
    a: `경우에 따라 입장권 1장에 ¥100~¥500 저렴합니다. 시부야 스카이는 온라인 ${PRICES.shibuyaSky.adult}, 현장 창구 ${PRICES.shibuyaSky.atDoor}(15:00 이전 / 15:00부터)이고, 도쿄 스카이트리는 현장 창구에서 ¥500이 추가되며, 팀랩 보더리스와 도쿄 타워 톱 데크 투어는 현장에서 ¥200 더 비쌉니다. 하코네 조각의 숲 미술관은 온라인이 ¥200 저렴하고, 마쓰모토성의 전자 입장권은 종이 입장권보다 ¥100 저렴합니다. 도쿄 타워 메인 데크는 어느 쪽이든 ${PRICES.tokyoTower.adult}이며, 대부분의 사찰과 박물관은 온라인 요금이 따로 없습니다. 도쿄 디즈니, USJ, 지브리 파크, 팀랩 플래닛은 온라인이 더 저렴한 것이 아니라 온라인으로만 살 수 있습니다.`,
  },
  {
    q: "일본에서는 패스와 개별 입장권 중 어느 쪽이 더 저렴한가요?",
    a: "패스에 따라 다르며, 아래 패스 비교의 네 가지는 몇 번 이상 이용하면 더 저렴한지가 분명합니다. 도쿄 서브웨이 티켓은 교통 전용이며, 도쿄 메트로 운임이 1회 ¥178~¥324이므로 ¥1,000 24시간권은 한 번의 이용 기간 안에 5~6회 이상 타면 더 저렴합니다. ¥3,500 오사카 주유패스는 입장료와 직접 비교됩니다. 오사카성(¥1,200), 우메다 스카이 빌딩(¥2,000), 돈보리 리버 크루즈(¥2,000)는 현장 요금 합계가 ¥5,200이지만, 유니버설 스튜디오 재팬과 가이유칸은 포함되지 않습니다. ¥7,100 하코네 프리패스 2일권은 하코네를 한 바퀴 모두 돌면 더 저렴하며, 로프웨이만 편도 ¥2,000입니다. WEST QR 간사이 에어리어 패스는 공항 구간 이용 여부로 결정됩니다. 이동이나 관광이 적은 날에는 패스를 사도 거의 절약되지 않습니다.",
  },
  {
    q: "같은 일본 입장권인데 왜 가격이 다르게 보이나요?",
    a: `이 페이지의 ${ROW_COUNT}곳 중 ${S.variable.length}곳은 고정 요금이 아니라 날짜나 시간대에 따라 요금이 달라지기 때문입니다. 표에는 이런 곳의 요금 범위나 최저 요금을 적었습니다. 산리오 퓨로랜드 1일 패스포트는 ${sanrioAdult}이고, 레고랜드 재팬과 후지큐 하이랜드는 캘린더에 따라 수천 엔씩 달라지며, 시부야 스카이는 15:00부터 더 비쌉니다. 이런 입장권은 판매처를 비교하는 것보다 방문 날짜를 하루 옮기는 편이 더 절약됩니다.`,
  },
  {
    q: "일본 관광지에는 어린이 요금이 있나요?",
    a: "거의 모든 곳에 있지만 연령 구분은 시설마다 다르며, 표의 어린이 열에 시설별 연령 구분을 적었습니다. 사찰과 박물관은 대개 초등학생과 중학생으로 요금을 나누고, 전망대는 4~6세 무렵부터 요금을 받으며, 테마파크는 10대를 청소년으로 구분합니다. 많은 공공 시설은 중학생 이하가 무료이며(신주쿠교엔, 에도도쿄박물관, 평화기념자료관, 나고야성, 아사히야마 동물원 등), 도쿄 국립박물관과 2026년 3월부터의 히메지성은 18세 미만이 모두 무료입니다. 오사카 주유패스에는 어린이용 패스가 없습니다.",
  },
  {
    q: "이 페이지의 요금은 얼마나 최신이며, 다시 사용할 수 있나요?",
    a: `모든 줄에 요금을 확인한 날짜와 공식 페이지 링크가 있습니다. ${ROW_COUNT}곳 중 ${FRESH}곳은 ${AS_OF}에 확인했고, 나머지는 그날 운영사 페이지를 읽을 수 없어 마지막 공식 확인 값을 유지하며 그 사실을 적어 두었습니다. ${POLICY} 전체 표는 CC BY 4.0의 무료 CSV로 제공되며, 페이지 URL과 확인 날짜를 출처로 밝혀 주세요.`,
  },
];

/** FAQPage에는 이 페이지가 답하려는 다섯 질문을 넣습니다(영어판과 같은 다섯 개). */
const FAQ_SCHEMA = [faqItems[0], faqItems[1], faqItems[6], faqItems[3], faqItems[2]];

const MUST_BOOK_NAMES = names(S.mustBook);

const BOOK_SAME_DAY_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "신주쿠역 주변 호텔",
    ctaLabel: "클룩에서 신주쿠 호텔 보기 →",
    why: "디즈니, 지브리, 팀랩 입장권은 사면 날짜가 정해지므로, 그날 밤 숙소도 같은 날짜에 맞춰 예약해야 합니다.",
  },
  {
    label: "후지산·하코네 1일 투어",
    ctaLabel: "후지산·하코네 투어 보기 →",
    why: "후지산과 하코네 버스 투어는 지정 시간제 입장권처럼 날짜별로 판매하므로 같은 때에 함께 예약할 수 있습니다.",
  },
  {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    ctaLabel: "도쿄 서브웨이 티켓 보기 →",
    why: "도쿄의 시부야 스카이, 스카이트리, 도쿄 타워, 팀랩 두 곳은 지하철로 이동하며, 72시간권은 도쿄 메트로와 도에이 전 노선에서 사용할 수 있습니다.",
  },
  {
    label: "오사카 주유패스(1일 / 2일)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "오사카에서는 오사카성, 우메다 스카이 빌딩, 리버 크루즈와 지하철에 사용할 수 있습니다. 유니버설 스튜디오 재팬은 포함되지 않으며 따로 입장권을 사야 합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 일본 eSIM 보기 →",
    why: "온라인으로 산 디즈니, 지브리 파크, 팀랩, USJ 입장권은 입장 게이트에서 휴대폰에 QR 코드를 띄워 보여 줘야 하므로, 도착한 날부터 모바일 데이터가 필요합니다.",
  },
];
const sameDayItems: KlookTripPrepItem[] = attractionPricesSameTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, BOOK_SAME_DAY_COPY[i]),
);

const TRIP_COPY: Partial<KlookTripPrepItem>[] = [
  {
    label: "후지산·하코네 1일 투어",
    ctaLabel: "후지산·하코네 투어 보기 →",
    why: "도쿄: 후지산과 하코네 버스 투어는 위의 지정 시간제 입장권처럼 날짜별로 판매하므로 함께 예약할 수 있습니다.",
  },
  {
    label: "교토·나라 1일 투어: 기요미즈데라, 후시미 이나리, 나라 공원",
    ctaLabel: "교토·나라 투어 보기 →",
    why: "교토와 오사카: 기요미즈데라, 후시미 이나리, 나라 공원을 하루에 둘러보는 투어로, USJ 전후의 간사이 일정에 맞습니다.",
  },
  {
    label: "오사카 주유패스(1일 / 2일)",
    ctaLabel: "오사카 주유패스 보기 →",
    why: "오사카: 그날의 오사카 명소와 시내 교통에 사용할 수 있습니다. 유니버설 스튜디오 재팬은 포함되지 않으며 따로 입장권을 사야 합니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 일본 eSIM 보기 →",
    why: "온라인으로 산 지정 시간제 입장권은 전자 입장권이나 QR 코드로 받아 입장 게이트에서 휴대폰으로 보여 줘야 하므로, 도착한 날부터 모바일 데이터가 필요합니다.",
  },
];
const tripItems: KlookTripPrepItem[] = attractionsHubSameTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_COPY[i]));

const NEXT_STEP = [
  {
    kind: "도쿄 출발 1일 투어",
    title: "후지산·하코네 1일 투어",
    why: "후지산 5합목, 하코네, 아시노코를 버스로 하루에 둘러봅니다. 날짜별로 판매하므로 먼저 여행 날짜를 확인하세요.",
    cta: "1일 투어 보기 →",
    href: K(fujiHakoneDayTour.url),
  },
  {
    kind: "도쿄 입장권",
    title: "도쿄 스카이트리 입장권",
    why: "덴보 데크(플로어 350)의 입장 시간 지정 티켓이며, 같은 상품 페이지에서 덴보 회랑(플로어 450) 세트도 고를 수 있습니다.",
    cta: "스카이트리 티켓 보기 →",
    href: K(skytreeTicket.url),
  },
  {
    kind: "도쿄 숙소",
    title: `${HOTEL_AREAS.shinjuku.name.ko} 주변 호텔`,
    why: HOTEL_AREAS.shinjuku.feature.ko,
    cta: "클룩에서 호텔 보기 →",
    href: hotelAreaUrl(HOTEL_AREAS.shinjuku, LOCALE),
  },
  {
    kind: "오사카 숙소",
    title: `${HOTEL_AREAS.namba.name.ko} 주변 호텔`,
    why: "USJ와 오사카 패스를 쓰는 날의 숙소로, 미도스지선 거점이며 간사이 공항에서 오는 라피트의 종착역입니다.",
    cta: "클룩에서 호텔 보기 →",
    href: hotelAreaUrl(HOTEL_AREAS.namba, LOCALE),
  },
];

/** 표의 한 줄. 값이 없으면 빈칸으로 두며 추측하지 않습니다. */
function PriceRow({ price }: { price: AttractionPrice }) {
  const row = priceRows.find((r) => r.id === price.id)!;
  const L = LOCAL[price.id];
  const guide = rowGuide(price);
  return (
    <tr>
      <td className={styles.tdProvider}>
        {guide ? (
          <Guide en={guide} style={LINK}>
            {L.name}
          </Guide>
        ) : (
          <strong>{L.name}</strong>
        )}
        <span style={{ ...muted, fontSize: "0.78rem" }}>
          {L.ticket} · {L.area}
        </span>
      </td>
      <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>
        {L.adult}
        {L.atDoor && <span style={muted}>현장 {L.atDoor}</span>}
        {price.pricing === "variable" && <span style={muted}>날짜, 시간대에 따라 달라짐</span>}
      </td>
      <td className={styles.tdPrice} style={{ fontWeight: 500 }}>
        {L.child ?? ""}
        {L.childAges && <span style={muted}>{L.childAges}</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        {price.sameDay ? <strong>{SAME_DAY_LABEL[price.sameDay] ?? price.sameDay}</strong> : <span style={{ color: "var(--text-muted)" }}>공개되지 않음</span>}
      </td>
      <td style={{ fontSize: "0.86rem" }}>
        <strong>{BOOKING_LABEL[price.booking] ?? price.booking}</strong>
        {L.bookingNote && <span style={{ ...muted, fontSize: "0.78rem" }}>{L.bookingNote}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>{L.hours ?? ""}</td>
      <td style={{ fontSize: "0.8rem" }}>
        <span style={{ whiteSpace: "nowrap" }}>{d(price.checked)}</span>
        <a href={price.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" style={{ ...muted, textDecoration: "underline" }}>
          {L.localSource}
        </a>
        {L.revised && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            요금 개정 {d(L.revised.date)}: {L.revised.note}
          </span>
        )}
        {row.changedOn && (
          <span style={{ ...muted, color: "var(--accent)" }}>
            {d(row.previousChecked)} 이후 변경({L.previousAdultLocal})
          </span>
        )}
        {L.note && <span style={muted}>{L.note}</span>}
      </td>
      <td style={{ fontSize: "0.8rem" }}>
        {guide && (
          <Guide en={guide} style={{ ...LINK, display: "block" }}>
            가이드 보기 →
          </Guide>
        )}
        {L.klook && (
          <KlookLink
            href={K(L.klook.url)}
            target="_blank"
            rel={KLOOK_REL}
            style={{ ...ACCENT, display: "block", marginTop: "0.3rem" }}
          >
            {L.klook.label} →
          </KlookLink>
        )}
      </td>
    </tr>
  );
}

function PassComparison() {
  return (
    <section id="pass-or-single-tickets" className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>패스 또는 개별 입장권</span>
      <h2 className={styles.sectionTitle}>개별 입장권 대신 도시 패스를 사는 것이 좋을까요?</h2>
      <p className={styles.bodyText}>
        원래 돈을 내고 이용할 시설이나 교통편을 패스로 이용할 수 있을 때만 그렇습니다. 아래 네 가지 중 세 가지는 하루에 유료 시설 두 곳이나 짧은 지하철 구간 5회를 이용하는지가 기준입니다. 일정이 가벼운 날이나 패스에 포함되지 않는 곳이 중심인 날에 산 패스는 개별 입장권보다 비쌉니다.
      </p>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["패스", "이용 범위", "몇 번 이상 이용하면 더 저렴한가", "공식 요금", "구매"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PASS_ROWS.map((row) => (
                <tr key={row.pass}>
                  <td className={styles.tdProvider}>
                    <Guide en={row.href} style={LINK}>
                      {row.pass}
                    </Guide>
                  </td>
                  <td style={{ fontSize: "0.86rem" }}>{row.covers}</td>
                  <td style={{ fontSize: "0.86rem" }}>{row.breakEven}</td>
                  <td className={styles.tdPrice} style={{ fontSize: "0.86rem" }}>
                    {row.price}
                    <span style={muted}>{row.source}</span>
                  </td>
                  <td style={{ fontSize: "0.82rem" }}>
                    <KlookLink href={row.url} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                      {row.cta}
                    </KlookLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={SOURCE_NOTE}>
        패스 요금과 비교한 운임은 각 운영사의 공식 요금이며, 확인 날짜는 요금 열에 있습니다. 구매 열은 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 클룩 요금은 날짜에 따라 달라지므로 적지 않았습니다.
      </p>
    </section>
  );
}

function DayTours() {
  return (
    <section className={styles.bodySection}>
      <span className={styles.sectionLabel}>투어 또는 입장권</span>
      <h2 className={styles.sectionTitle}>1일 투어가 입장권을 직접 사는 것보다 저렴한가요?</h2>
      <p className={styles.bodyText}>
        입장료만 보면 아니요. 다만 이것은 맞는 비교가 아닙니다. 위 도시별 표의 절, 신사, 성 입장료는 ¥300~¥2,500이므로 어떤 가이드 투어도 이보다 저렴하지 않습니다. 당일 투어 요금에는 입장료 외의 모든 것이 들어 있습니다. 도쿄에서 출발하는 버스 좌석, 페리나 산악 버스, 그리고 투어 없이는 네 번 환승하고 시간표를 확인해야 하는 하루의 순서입니다.
      </p>
      <p className={styles.bodyText}>
        그래서 투어 상품은 가격보다 포함 사항을 확인해야 합니다. 절 입장료가 예약에 포함되는지 당일 따로 내는지는 투어마다 다르며, 도다이지 대불전의 ¥800이 위 도시별 표에서 가장 분명한 예입니다. ¥2,000인 하코네 로프웨이와 ¥1,200인 아시노코 유람선처럼 경로의 유료 구간이 포함되는지도 다릅니다. 이런 요금이 포함된 투어는 단순히 목적지까지 데려다주는 것 이상을 제공합니다.
      </p>
      <ul className={styles.pickList}>
        {TOUR_ROWS.map((tour) => (
          <li key={tour.url}>
            <span className={styles.proIcon}>▸</span>
            <span>
              <strong>{tour.title}</strong>: {tour.covers}{" "}
              <KlookLink href={tour.url} target="_blank" rel={KLOOK_REL} style={{ ...ACCENT, whiteSpace: "nowrap" }}>
                {tour.cta}
              </KlookLink>
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText} style={SOURCE_NOTE}>
        위 링크는 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 각 줄의 내용은 상품 페이지에 적힌 포함 사항이며, 가격과 예약 가능 여부는 클룩 기준이므로 방문 날짜로 확인하세요.
      </p>
    </section>
  );
}

const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "일본 관광지 입장료" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoJapanAttractionTicketPricesPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(FAQ_SCHEMA) }} />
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
          <p className={styles.heroSubtitle}>{ANSWER}</p>
          <div className={styles.heroBadges}>
            {[`관광지 ${ROW_COUNT}곳`, "공식 요금만", `${AS_OF}까지 확인`, "무료 CSV"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <p className={styles.bodyText} style={{ fontSize: "1.02rem" }}>
          2026년 일본의 대표적인 관광지 입장권은 성인 ¥1,500~¥12,400입니다. 도쿄 타워(¥1,500)부터 도쿄 디즈니랜드 또는 디즈니씨 1데이 패스포트(날짜별 ¥8,900~¥12,400)까지이며, {MAJOR_DATE}에 각 운영사의 공식 사이트에서 확인했습니다. 도쿄 스카이트리는 ¥1,800부터, 시부야 스카이는 ¥2,700(15:00부터 ¥3,400), 지브리 파크는 평일 ¥3,300, 팀랩 보더리스는 ¥3,400부터, 팀랩 플래닛은 ¥3,800부터, 유니버설 스튜디오 재팬 1데이 스튜디오 패스는 날짜별 ¥8,400~¥11,900입니다. 도쿄 디즈니, USJ, 지브리 파크, 지브리 미술관, 팀랩 플래닛은 다섯 곳 모두 날짜 지정 입장권만 팔므로 출국 전에 예매해야 합니다. 팀랩 보더리스와 시부야 스카이 일몰 시간대는 여행 날짜가 정해지면 바로 예매하는 것이 좋고, 도쿄 타워와 스카이트리는 당일에 사도 됩니다. 아래에서 공식 요금 {ROW_COUNT}개를 도쿄, 오사카, 교토, 그 밖의 지역으로 나누어 비교하며, 각 도시 아래에 개별 입장권 페이지 {A35_EXTRA_COUNT}개를 더 연결했습니다. 여행 전체의 비용은{" "}
          <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>일본 여행 예산</Guide>과{" "}
          <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>도쿄 여행 비용</Guide> 가이드를 참고하세요.
        </p>

        <Disclosure />

        {/* 대표 입장권 */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>대표 입장권</span>
          <h2 className={styles.sectionTitle}>2026년 일본 관광지 입장료는 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도쿄 타워 ¥1,500부터 USJ 스튜디오 패스 ¥8,400~¥11,900, 도쿄 디즈니 1데이 패스포트 ¥8,900~¥12,400까지이며, 전망대와 팀랩은 그 사이인 ¥1,800~¥3,800입니다. 요금보다 일정에 더 큰 영향을 주는 것은 예매와 관련된 세 가지 항목입니다. 미리 예매해야 하는지, 매진되는지, 당일 입장 게이트에서 파는지를 확인하세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["관광지", "성인(공식)", "미리 예매?", "매진되나요?", "당일 입장권?", "예매"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} style={BOTTOM_LINE}>
                      <strong>
                        추천: 대부분의 여행자가 미리 예매해야 할 곳은 도쿄 디즈니, 유니버설 스튜디오 재팬, 지브리 파크, 지브리 미술관, 팀랩 플래닛입니다.
                      </strong>{" "}
                      다섯 곳 모두 입장 게이트에서 입장권을 팔지 않습니다. 팀랩 보더리스와 시부야 스카이 일몰 시간대는 여행 날짜가 정해지면 예매하고, 도쿄 타워와 스카이트리는 당일에 사세요.
                    </td>
                  </tr>
                  {MAJOR_ROWS.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>
                        <Guide en={row.href} style={LINK}>
                          {row.name}
                        </Guide>
                        <span style={muted}>{row.ticket}</span>
                      </td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.bookAhead}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sellsOut}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.82rem" }}>
                        <KlookLink href={row.klookUrl} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                          클룩에서 {row.klookLabel} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>최근 확인: {MAJOR_DATE}</strong>(지브리 파크와 지브리 미술관의 예매 규칙은 2026년 11월 29일과 2026년 11월 11일 확인). 디즈니는 2026년 12월 9일~2027년 3월 6일, USJ는 2026년 12월 9일~2027년 2월 9일의 요금 범위이며, 각 파크의 공식 가격 캘린더에서 확인했습니다. 공식 페이지:{" "}
            {MAJOR_SOURCES.map((s, i) => (
              <span key={s.url}>
                {i > 0 && ", "}
                <a href={s.url} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                  {s.label}
                </a>
              </span>
            ))}
            . 요금은 운영사의 공식 요금입니다. 예매 열은 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 클룩 요금은 날짜에 따라 달라지므로 적지 않았습니다. 이 입장권들을 어느 판매처에서 살지는{" "}
            <Guide en="/guides/attractions/klook-vs-kkday-japan" className={tools.inlineLink}>클룩 vs KKday</Guide>
            에서 비교했습니다. 다른 관광지는 아래 전체 표와{" "}
            <Guide en="/guides/attractions" className={tools.inlineLink}>미리 예매할 곳 정리</Guide>에 있습니다.
          </p>
        </section>

        <KlookSameDayCards
          heading="출발 전에 예매할 것: 입장권으로 정해진 날의 나머지 일정"
          cards={BOOK_BEFORE_CARDS}
          footnote={
            <>
              패스와 개별 입장권 비교는 아래{" "}
              <a href="#pass-or-single-tickets" className={tools.inlineLink}>개별 입장권 대신 도시 패스를 사는 것이 좋을까요?</a>
              에서, 지하철 패스 자체는{" "}
              <Guide en="/guides/attractions/tokyo-subway-ticket" className={tools.inlineLink}>도쿄 서브웨이 티켓 가이드</Guide>에서 확인하세요.
            </>
          }
        />

        {/* 다음 단계: 영어판 <NextStepCards />(lib/next-step.ts)의 한국어판 */}
        <section className={styles.bodySection} data-placement={NEXT_STEP_PLACEMENT}>
          <span className={styles.sectionLabel}>다음 단계</span>
          <h2 className={styles.sectionTitle}>같은 여행에 함께 예약할 것: 투어, 입장권, 숙소</h2>
          <p className={styles.bodyText}>표는 각 입장권의 요금을 알려 줍니다. 아래는 같은 여행에서 입장권과 함께 예약하는 경우가 많은 상품입니다.</p>
          <div className={styles.sameDayGrid}>
            {NEXT_STEP.map((card) => (
              <KlookLink key={card.href} href={card.href} target="_blank" rel={KLOOK_REL} className={styles.sameDayCard}>
                <span className={styles.sameDayKind}>{card.kind}</span>
                <span className={styles.sameDayTitle}>{card.title}</span>
                <span className={styles.sameDayWhy}>{card.why}</span>
                <span className={styles.sameDayCta}>{card.cta}</span>
              </KlookLink>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
            위 링크는 클룩으로 연결되며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 가격과 예약 가능 여부는 클룩 기준이므로 상품 페이지에서 여행 날짜를 선택해 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>미리 예매할까요</span>
          <h2 className={styles.sectionTitle}>일본 관광지 중 사전 예매가 필요한 곳은 어디인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            도쿄 디즈니, 유니버설 스튜디오 재팬, 지브리 파크, 지브리 미술관, 팀랩 플래닛은 필요하므로 출국 전에 예매하세요. 전망대는 일몰 시간대를 원하거나 현장 창구의 추가 요금을 피하고 싶을 때만 예매하면 되고, 대부분의 절, 성, 박물관은 바로 입장할 수 있습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["미리 예매?", "해당 관광지", "이유"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PREBOOK_ROWS.map((row, i) => (
                    <tr key={row.answer}>
                      <td className={styles.tdProvider}>{i === 0 ? <strong>{row.answer}</strong> : row.answer}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.which}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>최근 확인: {MAJOR_DATE}</strong>, 위 표와 같은 공식 페이지에서 확인했습니다(팀랩 바이오볼텍스 교토:{" "}
            <a href="https://art.team-lab.cn/en/e/kyoto" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              팀랩 교토 페이지
            </a>
            , 2026년 11월 11일). 입장권별 예매 시작일은 각 가이드에 있습니다:{" "}
            <Guide en="/guides/attractions/shibuya-sky-tickets" className={tools.inlineLink}>시부야 스카이</Guide>,{" "}
            <Guide en="/guides/attractions/ghibli-park-tickets" className={tools.inlineLink}>지브리 파크</Guide>,{" "}
            <Guide en="/guides/attractions/tokyo-disney-tickets" className={tools.inlineLink}>도쿄 디즈니랜드 티켓</Guide>,{" "}
            <Guide en="/guides/attractions/usj-tickets-express-pass" className={tools.inlineLink}>USJ</Guide>. 네리마의 워너 브라더스 스튜디오 투어는 공개된 종료일까지만 날짜와 시간 지정 입장권을 팔므로, 그날의 일정을 정하기 전에{" "}
            <Guide en="/guides/attractions/warner-bros-studio-tour-tokyo-tickets" className={tools.inlineLink}>도쿄 해리포터 스튜디오 티켓</Guide>을 확인하세요.
          </p>
        </section>

        <section id="online-vs-gate" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>온라인 또는 현장</span>
          <h2 className={styles.sectionTitle}>관광지 입장권은 온라인으로 사는 것이 더 저렴한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            경우에 따라 입장권 1장에 ¥200~¥500 저렴합니다. 도쿄 스카이트리는 현장 창구에서 ¥500이 추가되고, 시부야 스카이는 현장 창구가 ¥300 더 비싸며, 팀랩 보더리스와 도쿄 타워 톱 데크 투어는 현장에서 ¥200 더 비쌉니다. 도쿄 디즈니, USJ, 지브리 파크, 팀랩 플래닛은 온라인이 더 저렴한 것이 아니라 온라인으로만 살 수 있으며, 도쿄 타워 메인 데크는 어느 쪽이든 ¥1,500입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["입장권", "온라인(공식)", "현장 창구", "차이"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={4} style={BOTTOM_LINE}>
                      <strong>추천: 온라인 구매로 아끼는 금액은 많아야 ¥200~¥500이며, 중요한 것은 입장 시간을 확보하는 것입니다.</strong>
                    </td>
                  </tr>
                  {ONLINE_VS_GATE.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.online}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.gate}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.diff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>최근 확인: {MAJOR_DATE}</strong>,{" "}
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              shibuya-scramble-square.com
            </a>
            ,{" "}
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyo-skytree.jp
            </a>
            ,{" "}
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              teamlab.art
            </a>
            ,{" "}
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              tokyotower.co.jp
            </a>
            에서 확인했습니다. 현장 요금을 공개하는 다른 관광지는 아래 전체 표에 현장 요금을 함께 적었습니다.
          </p>
        </section>

        <KlookTripPrep
          label="같은 날 예약"
          heading="입장권과 같은 날에 예약할 것"
          intro="위 입장권을 예매하면 방문 날짜가 정해집니다. 아래는 같은 날의 다른 일정 중 출국 전에 온라인으로 예약할 수 있는 것입니다."
          items={sameDayItems}
          headingLevel={3}
        />

        <section id="tokyo-sightseeing-day-cost" className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>도쿄에서 하루</span>
          <h2 className={styles.sectionTitle}>도쿄 하루 관광 비용은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            유료 명소를 몇 곳 넣느냐에 따라 입장료와 지하철 24시간권을 합쳐 1인 약 ¥2,500~¥8,200입니다. 도쿄 디즈니의 하루는 1데이 패스포트만 ¥8,900~¥12,400입니다. 식비와 숙박비는 별도이며,{" "}
            <Guide en="/guides/money/tokyo-trip-cost" className={tools.inlineLink}>도쿄 여행 비용</Guide> 가이드에서 합산했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["하루 일정", "입장권(성인, 공식)", "입장료 + 지하철"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={3} style={BOTTOM_LINE}>
                      <strong>추천: 무료 위주의 하루는 ¥2,500, 유료 명소를 넣은 하루는 ¥7,000~¥8,200을 예산으로 잡으세요.</strong>{" "}
                      도쿄 서브웨이 티켓 24시간권(¥1,000)은 그 사이의 도쿄 메트로와 도에이 전 노선에서 사용할 수 있습니다.
                    </td>
                  </tr>
                  {TOKYO_DAYS.map((row) => (
                    <tr key={row.day}>
                      <td className={styles.tdProvider}>{row.day}</td>
                      <td style={{ fontSize: "0.86rem" }}>{row.plan}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.9rem" }}>{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            <strong>최근 확인: {MAJOR_DATE}</strong>(도쿄 타워, 도쿄 스카이트리, 팀랩, 시부야 스카이, 도쿄 디즈니. 공식 페이지는 위 입장권 표 아래에 있습니다). 도쿄도청 전망실, 신주쿠교엔, 도쿄 국립박물관, 스미다 수족관, 도쿄 서브웨이 티켓은 아래 도쿄 표에 각각의 확인 날짜와 공식 링크가 있습니다. 여행 전체는{" "}
            <Guide en="/guides/money/japan-travel-budget" className={tools.inlineLink}>일본 여행 예산</Guide>을 참고하세요.{" "}
            <KlookLink href={K(tokyoSubwayTicket.url)} target="_blank" rel={KLOOK_REL} style={ACCENT}>
              클룩에서 도쿄 서브웨이 티켓 →
            </KlookLink>
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>간단한 답</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>확인한 공식 요금</p>
                <p className={styles.verdictStatValue}>{ROW_COUNT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>성인 요금 중앙값(유료 {S.paidCount}곳)</p>
                <p className={styles.verdictStatValue}>{yen(S.medianAdultYen)}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>사전 예매 필수</p>
                <p className={styles.verdictStatValue}>{S.mustBook.length}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>2026년 공식 요금 인상</p>
                <p className={styles.verdictStatValue}>{REVISED_2026.length}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 일본의 관광지는 대부분 바로 입장할 수 있습니다. 아래 {ROW_COUNT}곳 중 미리 사는 날짜나 시간 지정 입장권만 파는 곳은 {S.mustBook.length}곳({MUST_BOOK_NAMES})뿐입니다. {S.variable.length}곳은 날짜나 시간대에 따라 요금이 달라지므로 표의 금액은 최저 요금이나 요금 범위입니다. 가장 저렴한 유료 입장권은 {names(S.cheapestPaid)}({yen(S.minPaidYen)})이고, 최저 요금이 가장 높은 곳은 {names(S.dearest)}({yen(S.maxPaidYen)})입니다. 각 입장권의 예매 시작 날짜와 시간은{" "}
              <Guide en="/guides/attractions" style={LINK}>
                일본 관광지 입장권: 미리 예매할 곳
              </Guide>
              에 있습니다.
            </p>
          </div>
        </div>

        <KlookTripPrep
          label="같은 여행에 예약"
          heading="입장권과 함께 예약할 투어, 패스, 모바일 데이터"
          intro="위 답에 나온 사전 예매 전용 입장권을 예매한다면, 아래는 같은 여행에서 출국 전에 온라인으로 예약할 수 있는 것입니다."
          items={tripItems}
          headingLevel={3}
        />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금 변경</span>
          <h2 className={styles.sectionTitle}>2026년 일본 관광지 입장료 인상</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            이 표에서 {REVISED_2026.length}곳이 공식 사이트에 2026년 요금 개정을 발표했습니다. 운영사가 발표한 개정만 싣고, 발표에 이전 금액이 없으면 추정하지 않고 그렇게 적었습니다. {AS_OF} 이후 날짜는 발표되었지만 아직 적용되지 않은 개정입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["관광지", "적용일", "변경 내용", "현재 성인 요금", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {REVISED_2026.map((r) => {
                    const L = LOCAL[r.id];
                    return (
                      <tr key={r.id}>
                        <td className={styles.tdProvider}>
                          {r.href ? (
                            <Guide en={r.href} style={LINK}>
                              {L.name}
                            </Guide>
                          ) : (
                            <strong>{L.name}</strong>
                          )}
                          <span style={muted}>{L.area}</span>
                        </td>
                        <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>
                          {d(r.revisedOn)}
                          {r.revisedOn! > S.lastChecked! && <span style={muted}>발표됨, 아직 적용 전</span>}
                        </td>
                        <td style={{ fontSize: "0.85rem" }}>{L.revised?.note ?? r.revisionNote}</td>
                        <td className={styles.tdPrice}>{L.adult}</td>
                        <td style={{ fontSize: "0.8rem" }}>
                          <a href={r.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                            {L.localSource}
                          </a>
                          <span style={muted}>{d(r.checked)} 확인</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
            이전에 확인한 요금과 비교하면 {WITH_HISTORY.length}곳에 이 사이트의 이전 확인 기록이 있으며,{" "}
            {S.changed.length === 0
              ? `${AS_OF} 확인에서 바뀐 곳은 없습니다. 위 인상은 이미 가이드에 반영되었거나 나중에 적용됩니다.`
              : `${S.changed.length}곳(${names(S.changed)})이 바뀌었고, 표에 "이후 변경"으로 표시했습니다.`}{" "}
            운영사 공식 사이트에 남아 있는 이전 연도의 요금 개정(하코네 로프웨이 2025년 10월, 오사카성과 마쓰모토성 2025년 4월, 가스가타이샤 2024년 10월)은 아래 각 줄에 적었습니다.
          </p>
        </section>

        <div className={styles.verdictBox} style={{ marginTop: "1.5rem" }}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>입장권을 예매하기 전에</span>
          </div>
          <div className={styles.verdictBody}>
            <ul className={styles.pickList}>
              {BEFORE_BOOKING.map((item) => (
                <li key={item.title}>
                  <span className={styles.proIcon}>▸</span>
                  <span>
                    <strong>{item.title}</strong>: {item.body}{" "}
                    {item.links.map((link, i) => (
                      <span key={link.href}>
                        {i > 0 && ", "}
                        <Guide en={link.href} style={LINK}>
                          {link.label} →
                        </Guide>
                      </span>
                    ))}
                    {". "}
                    {item.klook.map((product, i) => (
                      <span key={product.url}>
                        {i > 0 && ", "}
                        <KlookLink href={product.url} target="_blank" rel={KLOOK_REL} style={ACCENT}>
                          {product.label} →
                        </KlookLink>
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0.75rem 0 0" }}>
              여기의 클룩 링크는 제휴 링크이며, 클룩이 지급하는 수수료 때문에 여행자에게 추가 비용이 생기지는 않습니다. 클룩 요금은 날짜에 따라 달라지므로 적지 않았으니 상품 페이지에서 여행 날짜로 확인하세요.
            </p>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>표 보는 법</span>
          <h2 className={styles.sectionTitle}>공식 요금과 각 요금을 확인한 날짜</h2>
          <p className={styles.bodyText}>
            모든 금액은 운영사의 공식 사이트(시설, 절이나 신사, 공공 시설을 운영하는 시나 현)에서 확인한 공식 요금이며, 판매처의 요금은 쓰지 않았습니다. 모든 줄에 확인 날짜와 해당 페이지 링크가 있습니다. 운영사가 공개하지 않았거나 페이지를 읽을 수 없었던 칸은 추측하지 않고 빈칸으로 두었습니다. {AS_OF}에 다시 확인하지 못한 {ROW_COUNT - FRESH}곳은 마지막 공식 확인 값을 유지하며 그 사실을 적었습니다.
          </p>
          <p className={styles.bodyText}>
            &quot;성인&quot;은 일반 성인 입장료입니다. 날짜별 요금인 {S.variable.length}곳은 운영사가 공개한 요금 범위나 최저 요금을 적었으며, 위의 중앙값은 유료 관광지별 성인 최저 요금으로 계산했습니다. &quot;사전 예매 필수&quot;는 운영사가 날짜나 시간 지정 입장권만 사전에 판매한다는 뜻이고, &quot;예매 권장&quot;은 입장 시간대가 매진될 수 있거나 온라인 요금이 더 저렴하다는 뜻입니다.
          </p>
        </section>

        {CITY_TABLES.map((city) => {
          const rows = cityRows(city);
          if (!rows.length) return null;
          const paid = rows.filter((r) => r.adultMinYen).map((r) => r.adultMinYen as number);
          const must = rows.filter((r) => r.booking === "Required");
          const free = rows.filter((r) => r.adultMinYen === 0 || r.adult === "Free");
          const more = a35ForCity(city.key);
          const mustList = must.map((p) => nameOf(p.id)).join(", ");
          const cheapest = rows.filter((r) => r.adultMinYen === Math.min(...paid));
          const walkUp = rows.filter((r) => r.sameDay === "Yes").length;
          return (
            <Fragment key={city.key}>
              <section id={`${city.key}-ticket-prices`} className={styles.comparisonSection}>
                <span className={styles.sectionLabel}>{city.label} · 입장권 {rows.length}개</span>
                <h2 className={styles.sectionTitle}>{city.h2}</h2>
                <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
                  공식 요금 {rows.length}개{paid.length ? `, 성인 최저 요금 ${yen(Math.min(...paid))}~${yen(Math.max(...paid))}` : ""}
                  {free.length ? `, 무료 ${free.length}곳` : ""}입니다.{" "}
                  {must.length
                    ? `${mustList}${josa(mustList, "은", "는")} 날짜나 시간 지정 입장권만 팔므로 도착 전에 예매하세요.`
                    : "도착 전에 꼭 예매해야 하는 곳은 없습니다."}
                  {city.key === "osaka" && " 날짜별 요금이며 날짜 지정 입장권만 파는 유니버설 스튜디오 재팬은 이 페이지 맨 위의 입장권 표에 있습니다."}
                </p>
                <div className={styles.tableWrap}>
                  <div className={styles.tableScroll}>
                    <table className={styles.table}>
                      <thead>
                        <tr>
                          {["관광지", "성인(공식)", "어린이", "당일 입장권?", "미리 예매?", "운영 시간", "확인 날짜 / 출처", "링크"].map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td colSpan={8} style={BOTTOM_LINE}>
                            <strong>
                              {city.label} 추천: {must.length ? `사전 예매 필수 ${must.length}곳` : "사전 예매 필수인 곳 없음"}, 당일 입장권 판매 {walkUp}곳
                            </strong>
                            {cheapest.length > 0 && `. 유료 관광지 중 입장료가 가장 저렴한 곳은 ${names(cheapest)}(${yen(cheapest[0].adultMinYen)})입니다`}.
                            사전 예매 필수인 곳을 먼저 적었습니다.
                          </td>
                        </tr>
                        {rows.map((price) => (
                          <PriceRow key={price.id} price={price} />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                {more.length > 0 && (
                  <>
                    <p className={styles.bodyText} style={{ margin: "1.25rem 0 0.5rem", fontWeight: 600 }}>
                      {city.key === "other" ? "일본 각지의 다른 입장권과 패스" : `${city.label}의 다른 입장권과 패스`}(각각 별도 페이지):
                    </p>
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: 0,
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "0.5rem 1.25rem",
                        fontSize: "0.84rem",
                      }}
                    >
                      {more.map((a) => {
                        const t = localPageText(a.href, shortTitle(a.title), a.desc, LOCALE);
                        return (
                          <li key={a.href}>
                            <Guide en={a.href} style={LINK}>
                              {t.title}
                            </Guide>
                            <span style={muted}>{t.desc}</span>
                          </li>
                        );
                      })}
                    </ul>
                    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                      이 페이지들의 요금은 2026년 11월 27~28일에 각 운영사의 공식 사이트에서 확인했으며, 모든 페이지에 공식 출처 링크가 있습니다.
                    </p>
                  </>
                )}
              </section>
            </Fragment>
          );
        })}

        <PassComparison />
        <DayTours />

        <p className={styles.bodyText} style={{ fontSize: "0.85rem" }}>
          <strong>최근 확인: {AS_OF}.</strong> {POLICY} 확인과 확인 사이에 운영사가 요금을 바꾸면 운영사 사이트가 맞고 이 표가 오래된 것입니다. 모든 줄의 날짜와 링크로 이를 확인할 수 있습니다.
        </p>

        <BookingEsimCard lead="입장권 예매를 마쳤다면, 도착 전에 모바일 데이터도 준비하세요." />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>표에 없는 곳</span>
          <h2 className={styles.sectionTitle}>확인했지만 기록할 공식 요금이 없는 곳</h2>
          <p className={styles.bodyText}>
            아래는 {AS_OF}에 공식 사이트에서 확인했지만, 다른 곳의 금액으로 채우지 않고 표에서 뺀 곳입니다.
          </p>
          <div className={styles.stepsList}>
            {unpricedAttractions.map((raw, i) => {
              const item = localizeUnpriced(raw, LOCALE);
              return (
                <div key={item.id} className={styles.stepCard}>
                  <span className={styles.stepNum}>{i + 1}</span>
                  <div className={styles.stepBody}>
                    <p className={styles.stepTitle}>
                      {item.href ? (
                        <Guide en={item.href} style={{ color: "var(--text)" }}>
                          {item.name} →
                        </Guide>
                      ) : (
                        item.name
                      )}{" "}
                      <span style={{ fontWeight: 400, color: "var(--text-muted)", fontSize: "0.85rem" }}>
                        ({item.area}, {item.status === "closed" ? "폐관" : "페이지를 읽을 수 없음"})
                      </span>
                    </p>
                    <p className={styles.stepDesc}>
                      {item.reason}{" "}
                      <a href={item.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
                        공식 페이지
                      </a>
                    </p>
                  </div>
                </div>
              );
            })}
            <div className={styles.stepCard}>
              <span className={styles.stepNum}>{unpricedAttractions.length + 1}</span>
              <div className={styles.stepBody}>
                <p className={styles.stepTitle}>
                  <Guide en="/guides/attractions/sumo-tokyo-tickets" style={{ color: "var(--text)" }}>
                    스모 정규 대회(혼바쇼) 입장권 →
                  </Guide>
                </p>
                <p className={styles.stepDesc}>
                  좌석 요금은 등급과 대회 날짜에 따라 다르고, 공식 판매는 정해진 요금이 아니라 일정에 따라 시작되므로 하나의 입장료로 적을 수 없습니다. 좌석 등급은 가이드에서 설명합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>데이터</span>
          <h2 className={styles.sectionTitle}>데이터 내려받기와 인용</h2>
          <p className={styles.bodyText}>
            전체 표(모든 관광지, 성인과 어린이 요금, 연령 구분, 현장 요금, 요금 유형, 예매 규칙, 당일 판매, 운영 시간, 발표된 개정, 이전에 확인한 요금, 확인 날짜, 출처 URL)는 무료 CSV로 제공합니다:{" "}
            <a href={PRICE_CSV_PATH} className={tools.inlineLink} download>
              japan-attraction-prices.csv
            </a>{" "}
            ({ROW_COUNT}줄, 영어). 이 페이지로 연결되는 링크를 달면{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={tools.inlineLink}>
              CC BY 4.0
            </a>
            에 따라 다시 사용할 수 있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "0.4rem" }}>
            <strong>이 데이터 인용하기</strong>
          </p>
          <pre
            style={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              background: "var(--paper-alt, #f6f5f2)",
              border: "1px solid var(--rule)",
              borderRadius: "var(--radius-sm)",
              padding: "0.8rem 1rem",
              fontSize: "0.85rem",
              userSelect: "all",
            }}
          >
            {CITE}
          </pre>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            짧은 요약: {ANSWER}
          </p>
          <p className={styles.bodyText}>
            <strong>최근 확인: {AS_OF}.</strong> {POLICY} 금액이 바뀐 항목은 이전에 확인한 요금을 기록으로 남기므로, CSV의 previous_adult_price와 changed_since_previous_check 열에서 무엇이 언제 바뀌었는지 볼 수 있습니다. 같은 방식으로 정리한 모바일 데이터 요금은{" "}
            <Guide en="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>일본 eSIM 가격 추적</Guide>을 참고하세요.
          </p>
        </section>

        <p className={styles.bodyText}>
          후지큐 하이랜드는 날짜별 요금이며 입장은 무료입니다. 1일 자유이용권과 대형 롤러코스터를 1회 ¥2,000씩 타는 경우의 비교, 버스 세트인 토쿠Q 팩, 전체 패스 표는{" "}
          <Guide en="/guides/attractions/fuji-q-highland-tickets">후지큐 하이랜드 티켓 가이드</Guide>에 있습니다.
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <Related
          items={[
            { href: "/guides/attractions", title: "일본 관광지 입장권 2026: 미리 예매할 곳과 시기(영어)" },
            { href: "/guides/attractions/himeji-castle-day-trip", title: "히메지성 당일치기(2026): 입장료 ¥2,500, 오사카와 교토에서 가는 시간(영어)" },
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "오키나와 추라우미 수족관 입장권 2026: 요금, 운영 시간, 가는 법(영어)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄 여행 가이드(2026): 미리 예매할 곳과 바로 갈 수 있는 곳(영어)" },
            { href: "/ko/guides/attractions/tokyo-observation-decks", title: "도쿄 전망대 추천 2026: 시부야 스카이 vs 스카이트리 vs 도쿄 타워" },
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법" },
            { href: "/ko/guides/attractions/osaka-attractions-pass", title: "오사카 주유패스 혜택 2026: 가격·무료 시설·본전 계산" },
            { href: "/about", title: "이 사이트의 요금 확인 방법(영어)" },
          ]}
        />
      </div>
    </>
  );
}
