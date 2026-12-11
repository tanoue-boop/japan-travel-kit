import Head from "next/head";
import Link from "next/link";
import KlookLink from "../../../../components/KlookLink";
import SimbyeOffer from "../../../../components/SimbyeOffer";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { EsimCtaTop } from "../../../../components/EsimCta";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import { allEsimPlans, formatUsd, getProvider, latestCheckedAt, plansFor, siteCheapestFrom, type EsimPlanRow } from "../../../../lib/esim-prices";
import esimRaw from "../../../../data/esim-prices.json";
import { jrHarukaUrl, keiseiSkylinerUrl, klookAirportPickupSim, klookEsim, nankaiRapitUrl, naritaExpressRoundTripUrl } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import { pocketWifi } from "../../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/esim/japan-airport-sim-cards (task jtk-20261206-TR01). Mirrors the
 * English page as of its 6 Dec 2026 R03 rebuild — the terminal table first, then the same
 * sections, four tables, five FAQ and the same Klook / Simbye / Sakura Mobile buttons in the
 * same order. Every counter, floor, hour and yen figure is the English page's (airport listings,
 * AnyFone JAPAN and Sakura Mobile checked 6 Dec 2026); eSIM prices come from
 * data/esim-prices.json exactly as on the English page. Nothing here the English page does not say.
 *
 * Title: "나리타 공항 유심" and "하네다 공항 유심" as Korean guides write it (Holafly ko
 * "narita-airport-sim-card", tripstore.kr "일본 유심 구매 현지 가이드"; checked 6 Dec 2026).
 */

const ROUTE = "/ko/guides/esim/japan-airport-sim-cards";
const LOCALE = "ko" as const;
const CHECKED_ISO = "2026-12-06";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const ANYFONE_URL = "https://anyfone.jp/en/pages/japan-physical-sim";
const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "확인 전";
const ESIM_FROM = siteCheapestFrom();
const SIMBYE_URL = getProvider("simbye").affiliateUrl;
const SIMBYE_FIXED = plansFor("simbye").filter((p) => !p.unlimited);
const WIFI = pocketWifi("ninja-wifi");

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_PICKUP_SIM_URL = klookFor(klookAirportPickupSim.url, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** "10 GB / 30 days" -> "10 GB / 30일". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "무제한").replace(/(\d+) days?$/, "$1일");
}

const SIMBYE_OFFER = {
  label: "Simbye 할인:",
  text: "코드 {code}을 입력하면 모든 eSIM 요금제가 {percent}% 할인됩니다. {plan} 요금제는 정가 {list}, 코드 적용 시 {price}입니다.",
  cta: "Simbye eSIM 보기 →",
};

const SOURCES = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
];

type AirportRow = { airport: string; terminal: string; vending: string; counters: string; hours: string };

const airportRows: AirportRow[] = [
  {
    airport: "나리타(NRT)",
    terminal: "제1터미널",
    vending: "있음: GPA SIM 자판기, 중앙동 1층과 남쪽 윙 1층(운영 시간 미기재)",
    counters: "AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, XCom Global, Telecomsquare(중앙동 1층), JAL ABC(북쪽 윙과 남쪽 윙 1층), Rakuten Mobile(중앙 4층), XCom Global, J WiFi & Mobile, Telecomsquare, JAL ABC(4층 출발 로비, 북쪽 윙과 남쪽 윙)",
    hours: "대부분 07:00~21:00, Rakuten Mobile 08:00~20:00, JAL ABC 1층은 06:30부터 마지막 국제선 항공편 도착 1시간 뒤까지",
  },
  {
    airport: "나리타(NRT)",
    terminal: "제2터미널",
    vending: "있음: GPA SIM 자판기 6대(본관 1층 2대, 2층 세관 통과 전 구역에 4대)",
    counters: "AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, JAL ABC(1층), XCom Global, Telecomsquare(지하 1층), J WiFi & Mobile, Telecomsquare, JAL ABC(3층 출발 로비)",
    hours: "대부분 07:00~21:00, JAL ABC 1층은 06:30부터 마지막 국제선 항공편 도착 1시간 뒤까지",
  },
  {
    airport: "나리타(NRT)",
    terminal: "제3터미널",
    vending: "있음: GPA SIM 자판기, 1층",
    counters: "J WiFi & Mobile, 1층",
    hours: "07:00~21:00(스마트 수령 06:00~20:30)",
  },
  {
    airport: "하네다(HND)",
    terminal: "제1터미널",
    vending: "있음: AnyFone JAPAN SIM 자판기, 지하 1층 마켓플레이스(북쪽)",
    counters: "SIM 판매 창구는 공식 안내에 없음(WiFiBOX 라우터 대여, 2층)",
    hours: "자판기 05:00~24:00",
  },
  {
    airport: "하네다(HND)",
    terminal: "제2터미널",
    vending: "있음: AnyFone JAPAN SIM 자판기, 지하 1층 터미널 로비(북쪽)",
    counters: "J WiFi & Mobile / GLOBAL WiFi(2층 국제선 도착 로비), Mobile Center(3층 국제선 출발 로비)",
    hours: "자판기 05:00~24:00, GLOBAL WiFi 05:45~23:00, Mobile Center 07:00~22:00",
  },
  {
    airport: "하네다(HND)",
    terminal: "제3터미널(국제선)",
    vending: "eSIM 전용: eSIM GATE 자판기, 2층 도착 로비(SIM 카드 자판기는 공식 안내에 없음)",
    counters: "AnyFone JAPAN(2층 도착 로비, 선불 SIM), Mobile Center(2층 도착 로비, 3층 출발 로비), XCom Global(3층)",
    hours: "eSIM GATE 24시간, AnyFone 선불 SIM 06:00~23:00, Mobile Center 06:30~23:00, XCom 06:30~22:30",
  },
  {
    airport: "간사이(KIX)",
    terminal: "제1터미널",
    vending: "있음: 1층에 SIM 자판기 5대. GLOBAL WiFi 북쪽과 JTB는 24시간, 그 밖에 GLOBAL WiFi 중앙, 남쪽, 수령용 보관함",
    counters: "Sakura Mobile, Telecom Square, GLOBAL WiFi 중앙과 북쪽(1층)",
    hours: "자판기 24시간(북쪽, JTB), Sakura Mobile, Telecom Square, GLOBAL WiFi 중앙 06:00~23:00, GLOBAL WiFi 북쪽 06:30~23:00",
  },
  {
    airport: "간사이(KIX)",
    terminal: "제2터미널",
    vending: "있음: GLOBAL WiFi SIM 자판기, 1층(운영 시간 미기재)",
    counters: "GLOBAL WiFi 출발 게이트 카운터, 1층",
    hours: "07:00~21:30",
  },
];

type CompareRow = { label: string; airport: string; pickup: string; esim: string };

const compareRows: CompareRow[] = [
  {
    label: "추천",
    airport: "카운터 운영 시간 안에 도착하고 휴대폰이 eSIM을 지원하지 않을 때",
    pickup: "실물 SIM이라면 가장 좋은 방법: 주문한 SIM이 준비되어 있음",
    esim: "가장 간편함: 비행기 모드를 끄면 바로 연결",
  },
  {
    label: "공개된 가격",
    airport: "공항 안내 페이지에는 가격이 없음. AnyFone JAPAN 공항 매장 가격표는 ¥3,300(1 GB, 4일)부터",
    pickup: "Sakura Mobile 여행용 SIM ¥3,850부터, 여행용 eSIM ¥1,375부터(세금 포함)",
    esim: `이 사이트의 eSIM 가격 확인 기준 ${ESIM_FROM}부터(${pricesCheckedAt} 확인)`,
  },
  {
    label: "구매·수령 가능 시간",
    airport: "카운터는 가장 길어도 06:00~23:00(나리타 대부분 07:00~21:00). 일부 자판기는 24시간(간사이 제1터미널 SIM, 하네다 제3터미널 eSIM) 또는 05:00~24:00(하네다 제1, 제2터미널)",
    pickup: "Sakura Mobile 카운터: 간사이 제1터미널 06:00~23:00, 하네다 제2터미널 07:00~22:00, 하네다 제3터미널 01:00~04:00 운영 중단, 나리타 제1, 제2터미널 06:30부터 마지막 국제선 항공편 도착 1시간 뒤까지, 후쿠오카 국제선 07:00~21:00",
    esim: "출국 전 언제든지 집 와이파이로 설치",
  },
  {
    label: "도착 후 할 일",
    airport: "카운터나 자판기를 찾아 요금제를 고르고 SIM을 교체",
    pickup: "여권을 보여 주고 SIM(또는 eSIM QR 코드)을 받아 교체하거나 스캔",
    esim: "도착 후 eSIM 회선 켜기",
  },
  {
    label: "일본 전화번호",
    airport: "포장에 따로 적혀 있지 않으면 데이터 전용으로 생각하기",
    pickup: "여행용 SIM은 데이터 전용, 전화번호 없음(Sakura Mobile 공식 페이지)",
    esim: "데이터 전용 요금제는 전화번호 없음. 요금제 확인",
  },
  {
    label: "필요한 휴대폰",
    airport: "SIM 잠금 해제, SIM 슬롯 있음",
    pickup: "SIM 잠금 해제, SIM 슬롯 있음(QR 코드는 eSIM 지원 기기)",
    esim: "SIM 잠금 해제, eSIM 지원",
  },
];

type FiveRow = { airport: string; vending: string; esim: string; sakura: string };

const fiveAirportRows: FiveRow[] = [
  {
    airport: "나리타(NRT)",
    vending: "있음: GPA 자판기, 제1터미널(중앙, 남쪽 윙 1층), 제2터미널(1층, 2층 세관 통과 전 구역에 4대), 제3터미널 1층. 운영 시간 미기재",
    esim: "공항 안내 페이지에 없음",
    sakura: "JAL ABC 카운터, 제1터미널 남쪽 윙 1층과 제2터미널 1층, 06:30부터 마지막 국제선 항공편 도착 1시간 뒤까지(제3터미널은 제2터미널에서 수령)",
  },
  {
    airport: "하네다(HND)",
    vending: "있음: AnyFone JAPAN, 제1터미널 지하 1층과 제2터미널 지하 1층, 05:00~24:00. 제3터미널에는 SIM 카드 자판기가 공식 안내에 없음",
    esim: "있음: eSIM GATE 자판기, 제3터미널 2층 도착 로비, 24시간",
    sakura: "제2터미널 Mobile Center 3층, 07:00~22:00, 제3터미널 JAL ABC 카운터 2층, 01:00~04:00 운영 중단",
  },
  {
    airport: "간사이(KIX)",
    vending: "있음: 제1터미널 1층의 GLOBAL WiFi와 JTB 자판기(북쪽과 JTB는 24시간), 제2터미널 1층의 GLOBAL WiFi 자판기",
    esim: "공항 안내 페이지에 없음",
    sakura: "Sakura Mobile 카운터, 제1터미널 1층, 06:00~23:00(제2터미널은 제1터미널에서 수령)",
  },
  {
    airport: "신치토세(CTS)",
    vending: "있음: 국내선과 국제선 터미널 빌딩의 선불 SIM 자판기",
    esim: "있음: 자판기에서 eSIM 구매 가능(JOURNEY SIM, AnyFone JAPAN, 일본/세계 모바일 데이터 eSIM)",
    sakura: "우체국에서만 수령 가능: 신치토세 공항 우체국, 국내선 터미널 센터 플라자 2층, 09:00~17:00",
  },
  {
    airport: "후쿠오카(FUK)",
    vending: "있음: Global WiFi와 GLOBAL SIM For JAPAN 자판기, 국제선 터미널 1층, 05:00~22:40",
    esim: "있음: JOURNEY SIM / eSIM(실물 SIM과 eSIM), 국제선 터미널 1층, 05:00~22:40",
    sakura: "Sakura Mobile 카운터, 국제선 터미널 도착 로비 1층, 07:00~21:00",
  },
];

const FIVE_SOURCES: string[] = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
  "https://www.hokkaido-airports.com/en/new-chitose/service/internet-fax-copy/sim-card/",
  "https://www.fukuoka-airport.jp/en/service/journey-sim.html",
  "https://www.fukuoka-airport.jp/en/service/globalwifi-sim-intl.html",
  "https://www.fukuoka-airport.jp/en/service/globalsim-for-japan-intl.html",
  "https://www.sakuramobile.jp/travel/pickup-return/",
];

/** Same size-for-size table as the English page: AnyFone JAPAN airport price vs the cheapest eSIM that fits. */
const JPY_PER_USD = (esimRaw as { tracker: { fx: { perUsd: { JPY: number }; date: string } } }).tracker.fx.perUsd.JPY;
const FX_DATE = (esimRaw as { tracker: { fx: { date: string } } }).tracker.fx.date;
const yen = (n: number) => `¥${Math.round(n).toLocaleString("en-US")}`;

type SizeRow = { label: string; airportYen: number; airportPlan: string; gb: number | null; days: number };

const SIZE_ROWS: SizeRow[] = [
  { label: "3 GB", airportYen: 3960, airportPlan: "실물 SIM, 3 GB, 5일", gb: 3, days: 5 },
  { label: "10 GB", airportYen: 6600, airportPlan: "실물 SIM 또는 eSIM, 10 GB, 20일", gb: 10, days: 20 },
  { label: "15 GB", airportYen: 6930, airportPlan: "실물 SIM 또는 eSIM, 15 GB, 30일", gb: 15, days: 30 },
  { label: "무제한, 7일", airportYen: 7150, airportPlan: "실물 SIM, 무제한(50 GB 사용 후 속도 제한), 7일", gb: null, days: 7 },
  { label: "무제한, 14~15일", airportYen: 7920, airportPlan: "실물 SIM, 무제한(50 GB 사용 후 속도 제한), 14일", gb: null, days: 14 },
];

function cheapestEsimFor(row: SizeRow): EsimPlanRow | null {
  const fits = allEsimPlans.filter((p) =>
    row.gb === null ? p.unlimited && p.days >= row.days : !p.unlimited && !p.dailyCapGb && (p.gb ?? 0) >= row.gb && p.days >= row.days
  );
  return fits.length ? fits.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}

const sizeRows = SIZE_ROWS.map((row) => {
  const esim = cheapestEsimFor(row);
  const esimYen = esim ? esim.priceUsd * JPY_PER_USD : null;
  return { ...row, esim, esimYen, saving: esimYen === null ? null : row.airportYen - esimYen };
});
const ESIM_CHEAPER_ALL = sizeRows.every((r) => r.saving !== null && r.saving > 0);
const SIZE_10 = sizeRows[1];
const SIZE_10_TEXT = SIZE_10.esim
  ? `AnyFone JAPAN 공항 매장은 10 GB / 20일 요금제가 ¥6,600이지만, 이 사이트의 eSIM 가격 확인에서 가장 싼 10 GB eSIM은 ${SIZE_10.esim.provider}의 ${formatUsd(SIZE_10.esim.priceUsd)}(약 ${yen(SIZE_10.esimYen ?? 0)})입니다`
  : "AnyFone JAPAN 공항 매장은 10 GB / 20일 요금제가 ¥6,600입니다";

const FAQ_Q_WHICH = "eSIM을 파는 일본 공항은 어디인가요?";
const FAQ_Q_LATE = "SIM 카운터 운영 시간이 끝난 뒤에 도착하면 어떻게 하나요?";

const faqItems: FaqItem[] = [
  {
    q: "나리타 공항 유심은 어디서 사나요?",
    a: `세 터미널 모두 출입국 심사 밖의 일반 구역에서 살 수 있습니다. 나리타 공항은 제1터미널(중앙동과 남쪽 윙 1층), 제2터미널(1층에 2대, 2층 세관 통과 전 구역에 4대), 제3터미널(1층)에 GPA SIM 자판기를, AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, Telecomsquare 같은 카운터를 안내하며 카운터는 대부분 07:00~21:00에 운영합니다. AnyFone JAPAN 공항 매장 요금은 1 GB / 4일 ¥3,300(세금 포함)부터입니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "하네다 공항 유심은 어디서 사나요?",
    a: `세 터미널 모두에서 살 수 있습니다. 하네다 공항은 제1터미널(마켓플레이스 북쪽)과 제2터미널(터미널 로비 북쪽) 지하 1층에 AnyFone JAPAN SIM 자판기를 안내하며 05:00~24:00에 운영합니다. 국제선 제3터미널에서는 2층 도착 로비의 AnyFone JAPAN 카운터가 06:00~23:00에 선불 SIM을 팔고, Mobile Center(2층 도착 로비)는 06:30~23:00에 운영하며, 같은 로비의 eSIM GATE 자판기는 24시간 운영합니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "공항에 유심 자판기가 있나요?",
    a: `있습니다. 나리타는 세 터미널 모두에 GPA SIM 자판기가 있고(제2터미널 6대, 그중 4대는 세관 통과 전), 하네다는 제1, 제2터미널에 AnyFone JAPAN 자판기(05:00~24:00), 제3터미널에 24시간 eSIM 자판기가 있으며, 간사이 제1터미널에는 자판기 5대가 있고 그중 2대가 24시간 운영합니다. 자판기 가격을 공개한 공항은 없습니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "공항 유심과 eSIM 중 어느 쪽이 더 저렴한가요?",
    a: `출국 전에 구매한 eSIM입니다. ${SIZE_10_TEXT}. 공항 정보 확인일 ${CHECKED}, eSIM 가격 확인일 ${pricesCheckedAt}. 실물 SIM과 eSIM을 모두 파는 Sakura Mobile도 여행용 eSIM은 ¥1,375부터, 여행용 SIM 카드는 ¥3,850부터(세금 포함)입니다. 집에서 설치한 eSIM은 비행기 모드를 끄면 바로 연결되고, 카운터 운영 시간이나 대기 줄을 신경 쓸 필요가 없습니다.`,
  },
  {
    q: FAQ_Q_WHICH,
    a: `나리타, 하네다, 간사이, 신치토세, 후쿠오카 중 공항 공식 안내에 eSIM 판매가 명시된 곳은 세 곳이며, 모두 자판기에서 판매합니다. 하네다의 eSIM GATE 자판기(제3터미널 2층 도착 로비, 24시간), 신치토세의 선불 SIM 자판기(JOURNEY SIM, AnyFone JAPAN, 일본/세계 모바일 데이터 eSIM), 후쿠오카 국제선 터미널 1층의 JOURNEY SIM / eSIM 판매처(05:00~22:40)입니다. AnyFone JAPAN이 공개한 공항 매장과 자판기 가격표(나리타, 하네다, 신치토세, 주부)에도 ¥5,610부터 eSIM 요금제가 있습니다. Sakura Mobile은 미리 주문하면 공항 카운터에서 eSIM 설치용 QR 코드를 제공합니다. 확인일 ${CHECKED}.`,
  },
];

const TITLE = "나리타 공항 유심, 하네다 공항 유심 2026: 터미널별 구매 장소와 가격";
const H1 = "나리타 공항 유심, 하네다 공항 유심 2026: 터미널별 구매 장소";
const DESC =
  "나리타 공항 유심과 하네다 공항 유심을 사는 곳: 터미널별 카운터, 자판기, 운영 시간, ¥3,300부터의 가격, 더 저렴한 일본 이심(eSIM) 비교.";

const trail: Crumb[] = [...TRAIL_BASE.ko, { href: "/ko/guides/esim/best-esim-japan", label: "일본 이심 추천" }, { label: "공항 유심" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceLinks({ hrefs }: { hrefs: string[] }) {
  return (
    <>
      {hrefs.map((href, i) => (
        <span key={href}>
          {i > 0 && ", "}
          <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{href}</a>
        </span>
      ))}
    </>
  );
}

export default function KoJapanAirportSimCardsPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "Simbye Japan eSIM",
              description: "공항에서 SIM을 사는 대신 출국 전에 설치하는 일본 데이터 전용 eSIM.",
              brand: "Simbye",
              currency: "USD",
              lowPrice: Math.min(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              highPrice: Math.max(...SIMBYE_FIXED.map((p) => p.priceUsd)),
              offerCount: SIMBYE_FIXED.length,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            나리타, 하네다, 간사이 공항의 SIM 카운터와 자판기를 터미널별로 정리했습니다. 매장 위치(층)와 운영 시간은 각 공항의 공식 안내 페이지 기준이며, 출국 전에 eSIM을 사면 비용을 얼마나 아낄 수 있는지도 함께 비교합니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${CHECKED} 확인`, "공항 공식 안내 기준", "나리타, 하네다, 간사이, 신치토세, 후쿠오카"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>나리타 공항 유심</strong>은 세 터미널 모두 출입국 심사 밖의 일반 구역에서 팔며, GPA 자판기와 AnyFone JAPAN, JAL ABC 같은 카운터에서 살 수 있으며, 카운터는 대부분 07:00~21:00에 운영합니다. <strong>하네다 공항 유심</strong>은 제1, 제2터미널의
            AnyFone JAPAN 자판기(05:00~24:00)나 제3터미널 카운터(06:00~23:00)에서 살 수 있고, 하네다 제3터미널에는 24시간
            eSIM 자판기도 있습니다. 간사이 제1터미널의 카운터는 06:00~23:00에 운영하고, SIM 자판기 2대는 24시간 이용할 수 있습니다.{" "}
            <strong>출국 전에 eSIM을 설치해 두면 공항에서 줄을 설 필요가 전혀 없고</strong> 가격도 더 저렴합니다. {SIZE_10_TEXT}. 공항 안내와
            AnyFone JAPAN 가격은 {CHECKED}, eSIM 가격은 {pricesCheckedAt}에 확인했습니다.
          </p>
        </section>

        {/* The airport table, straight after the answer. */}
        <section className={styles.comparisonSection} id="by-terminal">
          <span className={styles.sectionLabel}>터미널별</span>
          <h2 className={styles.sectionTitle}>SIM 카운터와 자판기는 어느 터미널에 있나요?</h2>
          <p className={styles.bodyText}>
            나리타와 간사이는 모든 터미널에 있고, 하네다는 제1~3터미널에 있습니다(제3터미널은 카운터 또는 eSIM 자판기). 모두
            출입국 심사 밖의 일반 구역에 있습니다. 나리타는 SIM과 대여 카운터가 출입국 심사 밖의 일반 구역에만 있다고 밝히고, 간사이는 보안 검색을 통과한 뒤에는 대여 서비스를 이용할 수 없다고 안내합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["공항", "터미널", "자판기", "매장과 카운터(층)", "운영 시간"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>추천</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={4}>
                      <strong>
                        아래 모든 터미널에서 자판기나 카운터에서 SIM을 살 수 있지만, 카운터는 대부분 21:00~23:00에 문을 닫고 24시간
                        자판기는 간사이 제1터미널(SIM)과 하네다 제3터미널(eSIM)에만 있습니다. 출국 전에 eSIM을 설치해 두면 자판기도 카운터도 필요 없습니다
                      </strong>
                    </td>
                  </tr>
                  {airportRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "220px" }}>{row.counters}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "150px" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO}. 출처: <SourceLinks hrefs={SOURCES} />.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            나리타 페이지에는 업데이트 날짜가 없고 자판기 운영 시간도 나와 있지 않습니다. 모든 카운터가 와이파이 라우터·휴대폰 대여 외에 SIM까지 파는 것은 아니므로 줄을 서기 전에 확인하세요. 하네다는 eSIM GATE 자판기의 가격을 공개하지 않습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>공항 카운터에서 줄을 서지 않으려면:</strong> 출국 전에 eSIM을 설치하거나, 휴대폰에 실물 SIM이 필요하다면 클룩에서
            예약하고 공항 카운터에서 받으세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
              Simbye eSIM 미리 구매하기 →
            </a>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩 일본 eSIM 가격 보기 →
            </KlookLink>
            <KlookLink href={KLOOK_PICKUP_SIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              실물 SIM, 공항에서 수령(클룩) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            출국 전 구매는 4단계입니다. 휴대폰 eSIM 지원 확인, 구매, QR 코드로 설치, 도착 후 eSIM 켜기. 자세한 순서는{" "}
            <Link href="/guides/esim" style={linkStyle}>일본 eSIM 준비 방법(영어)</Link>에 있습니다.
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>핵심 요약</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>eSIM 지원 휴대폰</p>
                <p className={styles.verdictStatValue}>출국 전에 구매, {ESIM_FROM}부터</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>eSIM 미지원</p>
                <p className={styles.verdictStatValue}>공항에서 받는 SIM을 미리 주문하거나 카운터 이용</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>늦은 시간 도착</p>
                <p className={styles.verdictStatValue}>자판기 또는 eSIM</p>
              </div>
            </div>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                Simbye eSIM 미리 구매하기 →
              </a>
              <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCtaInternal}>
                클룩 일본 eSIM 가격 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <BookingEsimCard lead="일본에 도착해서 공항 SIM 판매 줄을 서지 않아도 됩니다." />

        <SimbyeOffer copy={SIMBYE_OFFER} formatPlan={planName} />

        {/* Physical SIM for airport pickup, then the train into the city. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            휴대폰이 eSIM을 지원하지 않나요? 도착 후 카운터가 열려 있는지에 기대기보다 Sakura Mobile 여행용 SIM을 미리
            주문해 나리타, 하네다, 간사이, 후쿠오카에서 받으세요(공항 5곳의 수령 카운터와 운영 시간은 아래 표에서 확인할 수 있습니다).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile 공항 수령 미리 주문 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            인터넷 준비를 마쳤다면 다음은 공항 열차입니다. 주요 공항 열차는 미리 예매할 수 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={klookFor(keiseiSkylinerUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              나리타: 게이세이 스카이라이너 →
            </KlookLink>
            <KlookLink href={klookFor(naritaExpressRoundTripUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              나리타: N&apos;EX 왕복 →
            </KlookLink>
            <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              간사이: JR 특급 하루카 →
            </KlookLink>
            <KlookLink href={klookFor(nankaiRapitUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              간사이: 난카이 난바행 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            노선, 소요 시간, 호텔 위치에 맞는 열차 고르는 법은{" "}
            <Link href="/guides/transport/tokyo-airport-transfer" style={linkStyle}>도쿄 공항 이동(영어)</Link>과{" "}
            <Link href="/ko/guides/transport/osaka-airport-transfer" style={linkStyle}>오사카 공항 이동</Link>에 있습니다.
          </p>
        </section>

        {/* Can you buy an eSIM at the airport? */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>eSIM</span>
          <h2 className={styles.sectionTitle}>일본 공항에서 eSIM을 살 수 있나요?</h2>
          <p className={styles.bodyText}>
            일부 공항에서는 살 수 있지만 온라인보다 비쌉니다. 나리타와 간사이의 안내 페이지는 실물 SIM 카드 판매와 와이파이 라우터 대여만 안내하고, 하네다(제3터미널 eSIM GATE 자판기, 24시간), 신치토세, 후쿠오카는 eSIM 판매를 안내하며 모두 자판기에서 판매합니다(아래
            다섯 공항 표 참고). AnyFone JAPAN이 공개한 나리타, 하네다 매장과 자판기 가격표에는 ¥5,610부터 eSIM 요금제가
            있습니다({CHECKED} 확인). 다른 방법도 두 가지 있습니다. Sakura Mobile은 미리 주문하면 공항 수령 카운터에서 eSIM 설치용 QR 코드를 제공하며(주문 내용은 수령일 3일 전까지 변경 가능), 하네다와 간사이 공항의 무료 와이파이로 도착 로비에서 여행용
            eSIM을 온라인으로 살 수도 있습니다. 두 방법 모두 출국 전 집에서 와이파이로 QR 코드를 스캔해 설치하는 것보다 시간이 더
            걸립니다. 어떤 eSIM을 고를지는 6개 업체를 비교한{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 이심 추천</Link>을 참고하세요.{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" style={linkStyle}>eSIM 설정 가이드(영어)</Link>에서 설치 순서를,{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>일본에서 eSIM을 쓸 수 있을까?(영어)</Link>에서
            지원 기종을 확인할 수 있습니다.
          </p>
        </section>

        <EsimCtaTop />

        {/* Narita and Haneda, one question each */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>나리타</span>
          <h2 className={styles.sectionTitle} id="narita">나리타 공항 유심은 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            세 터미널 모두 출입국 심사 밖의 일반 구역에서 살 수 있습니다. 카운터는 대부분 07:00~21:00에 운영하고, 모든 터미널에 GPA SIM
            자판기가 있습니다. AnyFone JAPAN 공항 매장 요금은 1 GB / 4일 ¥3,300(세금 포함)부터입니다.
          </p>
          <p className={styles.bodyText}>
            선택지가 가장 많은 곳은 제1터미널입니다. 중앙동 1층에 AnyFone JAPAN, SoftBank Global Rental, J WiFi &amp; Mobile,
            XCom Global, Telecomsquare가, 양쪽 윙 1층에 JAL ABC(06:30부터 마지막 국제선 항공편 도착 1시간 뒤까지)가 있고, 4층 출발 로비에도 카운터가 있습니다. 제2터미널은 GPA 자판기 6대 중 4대가 2층 세관 통과 전 구역에 있어 수하물을 기다리는 동안 살 수 있습니다.
            제3터미널은 1층에 GPA 자판기 1대와 J WiFi &amp; Mobile 카운터(07:00~21:00)가 있습니다. 나리타는 자판기의 운영 시간과
            가격을 공개하지 않습니다. 확인일 {CHECKED}.
          </p>

          <span className={styles.sectionLabel}>하네다</span>
          <h2 className={styles.sectionTitle} id="haneda">하네다 공항 유심은 어디서 사나요?</h2>
          <p className={styles.bodyText}>
            세 터미널 모두에서 살 수 있습니다. 제1, 제2터미널 지하 1층의 AnyFone JAPAN 자판기가 05:00~24:00에 SIM을 팔고, 국제선
            제3터미널에서는 2층 도착 로비의 AnyFone JAPAN 카운터가 06:00~23:00에 선불 SIM을 팝니다. 제3터미널에는 SIM 카드
            자판기가 없지만, 2층 도착 로비에 24시간 운영하는 eSIM GATE 자판기가 있습니다.
          </p>
          <p className={styles.bodyText}>
            제3터미널에는 2층 도착 로비과 3층 출발 로비의 Mobile Center(06:30~23:00)도 있으며, 2층 매장 앞에는 24시간 무인 와이파이 대여 서비스가 있고, 3층에는 XCom Global(06:30~22:30)이 있습니다. 제2터미널에는 2층 국제선 도착 로비에 J WiFi &amp; Mobile /
            GLOBAL WiFi(05:45~23:00)가 있습니다. 확인일 {CHECKED}.
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO}. 출처: <SourceLinks hrefs={[SOURCES[0], SOURCES[1], ANYFONE_URL]} />.
          </p>
        </section>

        {/* Airport vs before you fly */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>공항 구매와 온라인 구매 비교</span>
          <h2 className={styles.sectionTitle}>공항에서 SIM을 살까요, 출국 전에 eSIM을 살까요?</h2>
          <p className={styles.bodyText}>
            휴대폰이 eSIM을 지원한다면 출국 전에 사세요. 카운터를 찾을 필요도, 운영 시간을 맞출 필요도 없고, 비행기 모드를 끄면
            회선이 바로 연결됩니다. eSIM을 쓸 수 없는 휴대폰이라면 공항에서 받는 SIM을 미리 주문하는 것이 차선책입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "공항에서 구매", "미리 주문하고 공항에서 수령", "출국 전에 구매한 eSIM"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.airport}</strong> : row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.pickup}</strong> : row.pickup}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "180px" }}>{i === 0 ? <strong>{row.esim}</strong> : row.esim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO}. 공항 운영 시간은 위의 공항 안내 페이지, Sakura Mobile 카운터와 운영 시간은{" "}
            <a href="https://www.sakuramobile.jp/travel/pickup-return/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>
              https://www.sakuramobile.jp/travel/pickup-return/
            </a>{" "}
            기준입니다. Sakura Mobile은 나리타 제3터미널과 간사이 제2터미널에 카운터가 없어, 각각 제2터미널과 제1터미널에서
            수령합니다.
          </p>

          <BookingEsimCard lead="eSIM으로 정했다면 출국 전에 설치하세요." />

          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>Simbye eSIM 보기 →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile 공항 수령 미리 주문 →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            수령 장소가 아니라 모바일 데이터 용량, 통신망, 가격으로 eSIM 업체를 비교하려면{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 이심 추천</Link>을 보세요. 데이터 용량 제한 없이 쓰고 싶다면{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>일본 무제한 eSIM(영어)</Link> 페이지에서 요금제별 하루 고속 데이터 용량, 통신망, 핫스팟 한도를 비교했습니다.
          </p>
        </section>

        {/* Price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>공항 유심과 eSIM 중 어느 쪽이 더 저렴할까?</h2>
          <p className={styles.bodyText}>
            {ESIM_CHEAPER_ALL ? "아래 모든 데이터 용량에서 출국 전에 구매한 eSIM이 더 저렴합니다" : "아래 대부분의 용량에서 출국 전에 구매한 eSIM이 더 저렴합니다"}. {SIZE_10_TEXT}. 공항은 가격을 공개하지 않으므로, 표의 공항 가격은 AnyFone JAPAN의 나리타, 하네다 매장과 자판기 가격표 기준입니다. AnyFone JAPAN은 이 SIM을 온라인으로 팔지 않는다고 밝힙니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["모바일 데이터", "공항에서 구매(AnyFone JAPAN)", "출국 전에 구매한 eSIM(확인한 최저가)", "절약 금액"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>추천</td>
                    <td style={{ fontSize: "0.85rem" }} colSpan={3}>
                      <strong>
                        {ESIM_CHEAPER_ALL
                          ? "모든 용량에서 출국 전에 구매한 eSIM이 같거나 더 긴 이용 기간을 더 싸게 제공합니다"
                          : "출국 전에 구매한 eSIM이 대부분의 용량에서 더 저렴합니다. 용량별로 확인하세요"}
                      </strong>
                    </td>
                  </tr>
                  {sizeRows.map((row) => (
                    <tr key={row.label}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.label}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        <strong>{yen(row.airportYen)}</strong> · {row.airportPlan}
                      </td>
                      <td style={{ fontSize: "0.85rem", minWidth: "190px" }}>
                        {row.esim ? (
                          <>
                            <strong>{formatUsd(row.esim.priceUsd)}</strong>(약 {yen(row.esimYen ?? 0)}) · {row.esim.provider}, {planName(row.esim.name)}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className={styles.tdPrice}>{row.saving !== null && row.saving > 0 ? `약 ${yen(row.saving)}` : "—"}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>같은 업체</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile 여행용 SIM, ¥3,850부터(공항 수령)</td>
                    <td style={{ fontSize: "0.85rem" }}>Sakura Mobile 여행용 eSIM, ¥1,375부터</td>
                    <td className={styles.tdPrice}>¥2,475</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO}(AnyFone JAPAN, Sakura Mobile, 세금 포함). eSIM 가격은 {pricesCheckedAt}에 각 업체 사이트에서
            확인했고, {FX_DATE} ECB 환율(1 USD = {JPY_PER_USD} JPY)로 환산했습니다. 표의 eSIM 가격은 각 용량 이상을 같거나 더 긴 기간 동안 쓸 수 있는 요금제 중 최저가입니다. 출처: <SourceLinks hrefs={[ANYFONE_URL, "https://www.sakuramobile.jp/travel/"]} />.
            모든 eSIM을 가격순으로 비교한 내용은{" "}
            <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>가장 싼 eSIM 순위(영어)</Link>에서 볼 수 있습니다.
          </p>

          {/* Booking order: Klook eSIM first, then airport-pickup SIM. */}
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>출국 전에 eSIM 구매하기:</strong> 클룩 일본 eSIM은 SoftBank 5G(1일 단위 요금제) / IIJ(Docomo) 4G LTE(총량형
            요금제) 망을 쓰며, 출국 전 집에서 설치할 수 있도록 QR 코드로 받습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={KLOOK_ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩 일본 eSIM 가격 보기 →
            </KlookLink>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>Simbye eSIM 보기 →</a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            휴대폰이 eSIM을 지원하지 않나요? 현장에서 줄을 서서 사는 대신 실물 SIM을 미리 주문하고 공항 카운터에서 받으세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile 공항 수령 미리 주문 →
            </a>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            여러 명이라면 하루 ${WIFI.fromUsdPerDay.toFixed(2)}부터인 {WIFI.name} 포켓 와이파이(공항 카운터 수령)가 1인당 비용으로는 더 저렴할 수 있습니다.{" "}
            <Link href="/ko/guides/esim/best-pocket-wifi-japan" style={linkStyle}>일본 와이파이 대여 가격과 나리타, 하네다, 간사이 카운터</Link>를
            참고하세요.
          </p>
        </section>

        {/* Vending machines */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>자판기</span>
          <h2 className={styles.sectionTitle}>공항에 유심 자판기가 있나요?</h2>
          <p className={styles.bodyText}>
            아래 표의 공항 5곳 모두에 SIM 자판기가 있습니다. 나리타는 제1, 제2, 제3터미널에 GPA SIM 자판기를 안내하며, 그중 4대는 제2터미널
            2층 세관 통과 전 구역에 있어 수하물을 기다리는 동안 살 수 있습니다. 간사이는 제1터미널에 5대(GLOBAL WiFi 북쪽과 JTB 자판기는
            24시간), 제2터미널에 1대를 안내합니다. 하네다는 제1, 제2터미널 지하 1층의 AnyFone JAPAN 자판기(05:00~24:00)와
            제3터미널 2층 도착 로비의 eSIM GATE 자판기(24시간)를 안내합니다. 자판기 가격을 공개한 공항은 없습니다.
            신치토세 페이지는 자판기에서 가격을 확인하라고 안내하고, AnyFone JAPAN의 매장과 자판기 가격표는 ¥3,300부터입니다.
            확인일 {CHECKED}.
          </p>
        </section>

        {/* Five airports */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>공항 5곳 비교</span>
          <h2 className={styles.sectionTitle}>{FAQ_Q_WHICH}</h2>
          <p className={styles.bodyText}>
            아래 다섯 곳 중 하네다, 신치토세, 후쿠오카입니다. 세 곳 모두 eSIM 요금제를 파는 자판기를 안내합니다. 다섯 곳 모두
            SIM 자판기가 있고, 모든 공항에 Sakura Mobile 수령 장소도 있습니다(신치토세는 우체국).
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["공항", "SIM 자판기", "공항 eSIM 판매 여부", "Sakura Mobile 수령"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>공항 5곳 전체</td>
                    <td style={{ fontSize: "0.85rem" }}><strong>모든 공항에 있음</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>하네다 제3터미널, 신치토세, 후쿠오카가 안내</strong></td>
                    <td style={{ fontSize: "0.85rem" }}><strong>다섯 곳 모두, 미리 주문</strong></td>
                  </tr>
                  {fiveAirportRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.vending}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "170px" }}>{row.esim}</td>
                      <td style={{ fontSize: "0.85rem", minWidth: "200px" }}>{row.sakura}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {CHECKED_ISO}. 출처: <SourceLinks hrefs={FIVE_SOURCES} />. 신치토세 페이지에는 자판기의 층이 나와 있지
            않습니다. Sakura Mobile의 신치토세와 주부 센트레아 수령 장소는 우체국 창구입니다(센트레아는 평일에만 수령 가능).
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>도착 전에 Simbye eSIM 구매 →</a>
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" className={styles.pickCta}>
              Sakura Mobile 공항 수령 →
            </a>
          </div>
        </section>

        <section className={styles.bodySection}>
          <h2 className={styles.sectionTitle}>{FAQ_Q_LATE}</h2>
          <p className={styles.bodyText}>
            이때는 자판기를 이용해야 합니다. 이 안내 페이지들에서 24시간 SIM 카드를 파는 곳은 간사이 제1터미널의 24시간 자판기
            2대뿐이고, 하네다 제3터미널의 eSIM GATE 자판기는 eSIM을 24시간 팝니다. 하네다 제1, 제2터미널의 SIM 자판기는
            24:00까지, 제3터미널 카운터는 23:00까지 운영하며, 2층 Mobile Center 앞에는 24시간 무인 와이파이 대여 서비스가 있습니다.
            나리타 카운터는 대부분 21:00에 문을 닫고, 안내 페이지에 자판기 운영 시간은 없습니다. 출국 전에 eSIM을 설치하면 이
            문제를 신경 쓸 필요가 없습니다.
          </p>

          <h2 className={styles.sectionTitle}>휴대폰이 eSIM을 지원하지 않는다면?</h2>
          <p className={styles.bodyText}>
            그렇다면 실물 SIM이나 와이파이 라우터가 필요하며, 카운터가 열려 있는지에 기대기보다 미리 주문하는 편이 확실합니다.{" "}
            <a href={SAKURA_URL} target="_blank" rel="noopener noreferrer nofollow" style={linkStyle}>
              Sakura Mobile
            </a>
            은 나리타, 하네다, 간사이, 후쿠오카 카운터와 신치토세, 주부 센트레아 우체국에서 받을 수 있습니다. 여러 명이
            모바일 데이터를 써야 한다면 포켓 와이파이 대여가 전체적으로 더 저렴할 수 있습니다. 공항 수령 카운터와 하루 가격은{" "}
            <Link href="/ko/guides/esim/best-pocket-wifi-japan" style={linkStyle}>일본 포켓와이파이 대여</Link>에, 두 가지 중 무엇을 고를지는{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" style={linkStyle}>일본 SIM 카드 vs eSIM(영어)</Link>에서 확인할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            데이터 전용 SIM에는 전화번호가 없습니다. 공항 카운터에서 파는 음성 통화 eSIM은{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" style={linkStyle}>
              외국인을 위한 일본 전화번호(영어)
            </Link>{" "}
            가이드에서 다룹니다. 유학 목적으로 입국한다면{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" style={linkStyle}>
              유학생을 위한 일본 SIM 카드(영어)
            </Link>{" "}
            가이드에 재류 카드에 주소가 등록된 뒤 월정액 요금제 가입에 필요한 것이 정리되어 있습니다.
          </p>
        </section>

        <FaqList items={faqItems} />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>공항 카운터에 가지 않아도 됩니다</h2>
            <p className={styles.ctaBannerDesc}>
              일본 eSIM을 출국 전에 집에서 설치해 두면 도착하자마자 쓸 수 있습니다. {ESIM_FROM}부터.
            </p>
            <div className={styles.pickCtaRow}>
              <a href={SIMBYE_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                Simbye eSIM 보기 →
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
