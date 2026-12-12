import Head from "next/head";
import Link from "next/link";
import StarRating from "../../../../components/StarRating";
import KlookLink from "../../../../components/KlookLink";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import cardStyles from "../../../../styles/SIMCardCard.module.css";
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
import { cheapestUnlimited, formatUsd, latestCheckedAt } from "../../../../lib/esim-prices";
import { klookFor } from "../../../../lib/klook-locale";
import { pocketWifi, pocketWifis, specsCheckedAt } from "../../../../lib/pocket-wifi";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { JW_REL, jwPocketWifiUrl } from "../../../../lib/japan-wireless";
import JapanWirelessPick from "../../../../components/JapanWirelessPick";

/**
 * Korean edition of /guides/esim/best-pocket-wifi-japan (task jtk-20261208-TR02). Mirrors the
 * English page as committed on 8 Dec 2026 (W22 shape): lead answer, rental price table, totals
 * by trip length, airport pickup counters, airport counter list, devices and battery, what
 * "unlimited" means, the two Klook rentals, the eSIM section, five FAQ, related guides and the
 * banner, in the same order with the same Klook / Sakura Mobile / official-site buttons. Every
 * yen figure, counter, floor and hour is the English page's (official sites read 2026-12-07,
 * Klook listings read 2026-10-19, airport listings 2026-11-06); the Simbye figure comes from
 * data/esim-prices.json exactly as on the English page. Klook rental prices are not shown, as
 * on the English page.
 *
 * Title: "일본 포켓와이파이" — the spelling Korean guides use for the rental (saily.com/ko
 * "일본 포켓와이파이 추천", kr.trip.com/blog/japan-pocket-wifi, holafly ko pocket-wifi-japan;
 * checked 9 Dec 2026). "와이파이 도시락" is one company's product name and returned no
 * general results, so it is not used.
 */

const ROUTE = "/ko/guides/esim/best-pocket-wifi-japan";
const LOCALE = "ko" as const;
const AIRPORT = pocketWifi("ninja-wifi");
const HOTEL = pocketWifi("hotel-delivery");
const AIRPORT_URL = klookFor(AIRPORT.affiliateUrl, LOCALE);
const HOTEL_URL = klookFor(HOTEL.affiliateUrl, LOCALE);
const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "확인 전";
const SIMBYE_WEEK = cheapestUnlimited("simbye", 7);
const SIMBYE_WEEK_PRICE = SIMBYE_WEEK ? formatUsd(SIMBYE_WEEK.discountedUsd ?? SIMBYE_WEEK.priceUsd) : "—";
const SIMBYE_WEEK_DAYS = SIMBYE_WEEK?.days ?? 7;
const SPECS_CHECKED = dateLabel(specsCheckedAt, LOCALE);
const BATTERY = (h: string) => `${parseInt(h, 10)}시간`;

const badgeColorMap: Record<string, string> = {
  "bg-blue-500": cardStyles.badgeBlue,
  "bg-green-500": cardStyles.badgeGreen,
  "bg-orange-500": cardStyles.badgeOrange,
};

const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_REL = "sponsored noopener noreferrer nofollow";

const OFFICIAL_CHECKED = "2026-12-07";
const OFFICIAL_CHECKED_LABEL = dateLabel(OFFICIAL_CHECKED, LOCALE);
const SAKURA_PICKUP_SRC = "https://www.sakuramobile.jp/travel/pickup-return/";
const JW_PICKUP_SRC = "https://www.japan-wireless.com/en/how-to-rent";
const SAKURA_SRC = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_FUP_SRC =
  "https://support.sakuramobile.jp/hc/en-us/articles/29139634752921--Travel-Pocket-WiFi-I-am-confused-about-unlimited-data-What-does-unlimited-data-service-mean";
const JW_RATES_SRC = "https://www.japan-wireless.com/en/pocket-wifi";
const NINJA_CHECKED = "2026-12-07";
const NINJA_PLAN_SRC = "https://ninjawifi.com/en/plan";
const NINJA_HOME_SRC = "https://ninjawifi.com/en";
const NINJA_PICKUP_SRC = "https://ninjawifi.com/en/receive/airport.html";

const SAKURA_PRICES: { days: number; yen: number; regular: number }[] = [
  { days: 5, yen: 7018, regular: 7500 },
  { days: 7, yen: 8558, regular: 9900 },
  { days: 14, yen: 11616, regular: 18300 },
];
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const perDay = (p: { days: number; yen: number }) => yen(Math.round(p.yen / p.days));
const SAKURA_5 = yen(SAKURA_PRICES[0].yen);
const SAKURA_7 = yen(SAKURA_PRICES[1].yen);
const SAKURA_14 = yen(SAKURA_PRICES[2].yen);
const SAKURA_DAY_LOW = perDay(SAKURA_PRICES[2]);
const NINJA_DAY = yen(1980);
// A46 (9 Dec 2026): pocket WiFi page headline re-read; totals unchanged.
const JW_FROM = "US$4.62";
const JW_PRICES: { days: number; yen: number }[] = [
  { days: 5, yen: 8068 },
  { days: 7, yen: 9960 },
  { days: 14, yen: 13623 },
];
const JW_7 = yen(JW_PRICES[1].yen);
const JW_14 = yen(JW_PRICES[2].yen);
const NINJA_7 = yen(1980 * 7);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.8rem", color: "var(--text-muted)" } as const;
const extLink = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;

/** The two Klook rentals' card text, in Korean. Figures and names come from lib/pocket-wifi.ts. */
const WIFI_COPY: Record<string, { name: string; badge: string; collect: string; returnBy: string; pros: string[]; cons: string[]; cta: string }> = {
  "ninja-wifi": {
    name: AIRPORT.name,
    badge: "예약 최다",
    collect: "공항 카운터",
    returnBy: "공항 카운터",
    pros: [
      "모바일 데이터 무제한",
      "일본의 모든 국제공항에서 수령과 반납",
      "보조배터리 포함",
      `클룩 후기 ${AIRPORT.reviews}건, 평점 ${AIRPORT.rating}/5, 예약 ${AIRPORT.bookings}건`,
    ],
    cons: ["연결은 10대가 아니라 최대 5대", "이른 시간이나 늦은 시간 항공편은 카운터 운영 시간을 맞춰야 함", "들고 다니며 충전할 기기가 하나 늘어남"],
    cta: "클룩에서 Ninja WiFi 예약",
  },
  "hotel-delivery": {
    name: "호텔 배송 라우터",
    badge: "연결 기기 최다",
    collect: "호텔로 배송",
    returnBy: "선불 봉투에 담아 일본 우체통에 넣어 반납",
    pros: [
      "최대 10대 연결",
      "모바일 데이터 무제한",
      "호텔에서 받으므로 도착 후 카운터 대기 줄을 서지 않음",
      "카운터가 아니라 선불 봉투로 반납",
    ],
    cons: [
      "호텔 배송은 도쿄, 오사카, 나고야, 후쿠오카, 홋카이도만 가능",
      "착륙부터 체크인까지는 모바일 데이터 없음",
      `클룩 후기 ${HOTEL.reviews}건으로 공항 수령 상품(${AIRPORT.reviews}건)보다 적음`,
    ],
    cta: "클룩에서 호텔 배송 예약",
  },
};

type CompareRow = {
  name: string;
  verdict: string;
  price: string;
  data: string;
  narita: string;
  haneda: string;
  kansai: string;
  hotel: string;
  ret: string;
  href: string;
  kind: "jw" | "sakura" | "official" | "klook";
};

const compareRows: CompareRow[] = [
  {
    name: "Japan Wireless",
    verdict: "가족·그룹: 라우터 1대에 최대 8대 연결, 하루 제한 없음",
    price: `${perDay(JW_PRICES[1])}(7일 ${JW_7}, 배송료 ¥500와 세금 포함)`,
    data: "무제한, 하루 제한·공정 사용 정책 없음, 8대, 보조배터리 무료",
    narita: "제1, 제2터미널",
    haneda: "제3터미널",
    kansai: "제1터미널(n·e·s·t 카운터)",
    hotel: "가능(호텔, 우체국, 자택. 에어비앤비 불가)",
    ret: "대여 종료 다음 날 정오까지 선불 봉투를 우체통에 넣어 반납",
    href: jwPocketWifiUrl(LOCALE),
    kind: "jw",
  },
  {
    name: "Sakura Mobile",
    verdict: "7일 최저가, 무제한, 나리타, 하네다, 간사이 카운터",
    price: `${perDay(SAKURA_PRICES[1])}(7일 ${SAKURA_7}, 세금 포함)`,
    data: "무제한, docomo 4G/LTE, 하루 10GB까지 고속 보장, 15대",
    narita: "제1터미널 남쪽 윙, 제2터미널",
    haneda: "제2, 제3터미널",
    kansai: "제1터미널",
    hotel: "가능(일본 전국)",
    ret: "마지막 날 자정까지 선불 봉투를 일본 우체통에 넣어 반납",
    href: SAKURA_URL,
    kind: "sakura",
  },
  {
    name: `${AIRPORT.name}(클룩 와이파이)`,
    verdict: "공항 카운터 수령, 클룩 예약 최다",
    price: `ninjawifi.com에서 ${NINJA_DAY}(Infinite Unlimited), 클룩 가격은 상품 페이지에서 확인`,
    data: `무제한, ${AIRPORT.network}, ${AIRPORT.maxDevices}대(클룩 상품 페이지)`,
    narita: "제1, 제2터미널",
    haneda: "제3터미널",
    kansai: "제1터미널",
    hotel: "—",
    ret: "공항 카운터(간사이에는 반납함도 있음)",
    href: AIRPORT_URL,
    kind: "klook",
  },
  {
    name: "호텔 배송 라우터(클룩 와이파이)",
    verdict: "호텔에서 받고 우편으로 반납",
    price: "—(클룩 가격은 상품 페이지에서 확인, 날짜에 따라 달라짐)",
    data: `무제한, ${HOTEL.network}, ${HOTEL.maxDevices}대`,
    narita: "불가",
    haneda: "불가",
    kansai: "불가",
    hotel: "도쿄, 오사카, 나고야, 후쿠오카, 홋카이도",
    ret: "선불 봉투에 담아 일본 우체통에 넣어 반납",
    href: HOTEL_URL,
    kind: "klook",
  },
];

const pickupRows = [
  { airport: "나리타", terminal: "제1터미널", company: "Sakura Mobile", counter: "JAL ABC 카운터, 남쪽 윙 1층 도착 로비(북쪽 윙 아님)", hours: "06:30부터 마지막 국제선 도착 1시간 뒤까지" },
  { airport: "나리타", terminal: "제1터미널", company: "Japan Wireless", counter: "JAL ABC 카운터, 중앙 빌딩 1층, 남쪽 윙", hours: "06:30부터 마지막 도착편 1시간 뒤까지" },
  { airport: "나리타", terminal: "제1터미널", company: "Ninja WiFi", counter: "Ninja WiFi 수령 카운터", hours: "06:30~21:30" },
  { airport: "나리타", terminal: "제2터미널", company: "Sakura Mobile", counter: "JAL ABC 카운터, 1층 도착 로비", hours: "06:30부터 마지막 국제선 도착 1시간 뒤까지" },
  { airport: "나리타", terminal: "제2터미널", company: "Japan Wireless", counter: "JAL ABC 카운터, 본관 1층", hours: "06:30부터 마지막 도착편 1시간 뒤까지" },
  { airport: "나리타", terminal: "제2터미널", company: "Ninja WiFi", counter: "Ninja WiFi 수령 카운터", hours: "07:00~21:00" },
  { airport: "나리타", terminal: "제3터미널", company: "Sakura Mobile", counter: "카운터 없음. 제2터미널에서 수령(도보 8~10분 또는 무료 셔틀)", hours: "—" },
  { airport: "하네다", terminal: "제2터미널", company: "Sakura Mobile", counter: "Mobile Center, 국제선 출발 로비 3층", hours: "07:00~22:00" },
  { airport: "하네다", terminal: "제3터미널", company: "Sakura Mobile", counter: "JAL ABC 카운터, 도착 로비 2층", hours: "01:00~04:00 외 운영" },
  { airport: "하네다", terminal: "제3터미널", company: "Ninja WiFi(Japan Wireless 주문도 이곳에서 전달)", counter: "Ninja WiFi 카운터, 2층", hours: "06:30~23:00" },
  { airport: "간사이", terminal: "제1터미널", company: "Sakura Mobile", counter: "Sakura Mobile 카운터, 도착 로비 1층", hours: "06:00~23:00" },
  { airport: "간사이", terminal: "제1터미널", company: "Ninja WiFi", counter: "Ninja WiFi 카운터, 반납함 있음", hours: "06:30~22:30" },
  { airport: "간사이", terminal: "제1터미널", company: "Japan Wireless", counter: "n·e·s·t 카운터", hours: "—" },
  { airport: "간사이", terminal: "제2터미널", company: "Sakura Mobile", counter: "카운터 없음. 제1터미널에서 수령(무료 셔틀버스)", hours: "—" },
];

const unlimitedRows = [
  { name: "Japan Wireless", rule: "공정 사용 정책, 하루 제한, 속도 제한이 모두 없으며, 정책에 따른 속도 제한이 생기면 대여 요금을 보상한다고 안내", src: JW_RATES_SRC, srcLabel: "japan-wireless.com/en/pocket-wifi" },
  { name: "Sakura Mobile", rule: "하루 10GB까지 고속 보장, 그 이후에는 속도가 느려질 수 있고 사용량은 자정에 초기화", src: SAKURA_FUP_SRC, srcLabel: "Sakura Mobile 고객 지원" },
  { name: "Ninja WiFi", rule: "무제한 요금제는 하루 15GB를 넘으면 일시적으로 이용이 중단될 수 있고, 하루 10GB 요금제(¥1,320)는 10GB 이후 속도가 느려짐", src: NINJA_HOME_SRC, srcLabel: "ninjawifi.com" },
];

const AIRPORTS_CHECKED = dateLabel("2026-11-06", LOCALE);
const counterRows = [
  { airport: "나리타", who: "J WiFi & Mobile, XCom Global, Telecomsquare, JAL ABC, AnyFone Japan, SoftBank Global Rental", hours: "대부분 07:00~21:00" },
  { airport: "하네다 제3터미널", who: "Mobile Center, AnyFone Japan, Mobile Center 앞 24시간 무인 와이파이 대여", hours: "카운터 06:00~23:00" },
  { airport: "간사이 제1터미널", who: "Global WiFi, Telecom Square, Sakura Mobile", hours: "06:00~23:00" },
];

const faqItems: FaqItem[] = [
  {
    q: "일본 포켓와이파이 대여 비용은 얼마인가요?",
    a: `무제한 모바일 데이터 기준으로 하루 ${SAKURA_DAY_LOW}~${NINJA_DAY}(세금 포함)입니다. 7일 대여는 Sakura Mobile이 ${SAKURA_7}(하루 ${perDay(SAKURA_PRICES[1])}), Japan Wireless가 배송료 ¥500을 포함해 ${JW_7}(하루 ${perDay(JW_PRICES[1])}), Ninja WiFi가 하루 ${NINJA_DAY}으로 일주일에 ${NINJA_7}입니다(각 업체 공식 사이트, ${OFFICIAL_CHECKED_LABEL} 확인). 요금은 1인당이 아니라 라우터 1대당입니다.`,
  },
  {
    q: "나리타, 하네다, 간사이에서 포켓와이파이는 어디서 받나요?",
    a: `출국 전에 예약하고 대여 업체의 공항 카운터에서 받습니다. Sakura Mobile은 나리타 제1터미널(남쪽 윙)과 제2터미널의 JAL ABC 카운터(06:30부터), 하네다의 Mobile Center(제2터미널, 07:00~22:00)와 JAL ABC 카운터(제3터미널), 간사이 제1터미널의 자체 카운터(06:00~23:00)를 이용합니다. Ninja WiFi는 나리타 제1, 제2터미널, 하네다 제3터미널(06:30~23:00), 간사이 제1터미널(06:30~22:30)에 카운터가 있습니다(공식 사이트, ${OFFICIAL_CHECKED_LABEL} 확인).`,
  },
  {
    q: "일본에서 포켓와이파이는 어떻게 반납하나요?",
    a: `Sakura Mobile과 Japan Wireless는 선불 반납 봉투를 보내 줍니다. 공항 출발 로비의 보안 검색대 통과 전 구역에 있는 우체통을 포함해 일본 우체통 어디에나 넣으면 되며, Sakura Mobile은 마지막 날 자정까지, Japan Wireless는 다음 날 정오까지입니다. 클룩의 ${AIRPORT.name}는 공항 카운터에 반납하고, 간사이 제1터미널에는 반납함도 있습니다(공식 사이트와 클룩 상품 페이지).`,
  },
  {
    q: "무제한 포켓와이파이는 정말 무제한인가요?",
    a: `항상 그렇지는 않습니다. Japan Wireless는 공정 사용 정책과 속도 제한이 없다고 밝히고, Sakura Mobile은 하루 10GB까지 고속을 보장하며 그 이후에는 속도를 낮출 수 있다고 안내합니다. Ninja WiFi는 무제한 요금제도 하루 15GB를 넘으면 일시적으로 이용이 중단될 수 있다고 안내합니다(각 업체 공식 사이트, ${OFFICIAL_CHECKED_LABEL} 확인). 여러 명이 라우터 1대로 동영상을 보거나 노트북을 쓸 때 이 제한의 영향이 가장 큽니다.`,
  },
  {
    q: "일본 여행에는 포켓와이파이와 eSIM 중 어느 쪽이 더 낫나요?",
    a: `eSIM을 지원하는 휴대폰으로 혼자 또는 둘이 여행한다면 eSIM이 더 낫습니다. Simbye의 ${SIMBYE_WEEK_DAYS}일 무제한 요금제는 할인 코드 적용 시 ${SIMBYE_WEEK_PRICE}(${pricesCheckedAt} 확인)로, 7일 Sakura Mobile 라우터 ${SAKURA_7}보다 저렴하고 받거나 충전하거나 반납할 것이 없습니다. 3명 이상이 함께 쓰거나 기기 3대 이상을 연결하거나 휴대폰이 eSIM을 지원하지 않는다면 포켓와이파이가 더 낫습니다.`,
  },
];

const TITLE = "일본 포켓와이파이 대여 2026: 하루 ¥830부터 가격 비교";
const H1 = TITLE;
const DESC =
  "일본 포켓와이파이 대여는 무제한 기준 하루 ¥830~¥1,980입니다. Sakura Mobile, Japan Wireless, Ninja WiFi와 공항 수령, 반납 방법을 비교했습니다.";

const trail: Crumb[] = [...TRAIL_BASE.ko, { href: "/ko/guides/esim/best-esim-japan", label: "일본 이심 추천" }, { label: "일본 포켓와이파이" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoBestPocketWifiJapanPage({ updated }: { updated: PageUpdated }) {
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
              name: "Sakura Mobile Japan pocket WiFi rental (7 days)",
              description: "docomo 4G/LTE 무제한 모바일 데이터, 최대 15대 연결, 배터리 20시간, 공항 수령 또는 호텔 배송, 선불 봉투로 반납. 가격은 sakuramobile.jp에 표시된 7일 대여 요금(세금 포함)입니다.",
              brand: "Sakura Mobile",
              currency: "JPY",
              lowPrice: SAKURA_PRICES[1].yen,
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>업데이트 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Sakura Mobile, Japan Wireless, Ninja WiFi(클룩)의 무제한 모바일 데이터 라우터를 하루 요금, 나리타, 하네다, 간사이
            공항 수령, 반납 방법으로 비교했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`공식 가격 ${OFFICIAL_CHECKED_LABEL} 확인`, `클룩 상품 페이지 ${SPECS_CHECKED} 확인`, "모든 선택지가 무제한 모바일 데이터"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Lead answer: price per day, pickup, return. eSIM is one line after it. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            일본 포켓와이파이 대여 요금은 무제한 모바일 데이터 기준 하루 {SAKURA_DAY_LOW}(Sakura Mobile, 14일 {SAKURA_14})부터 하루{" "}
            {NINJA_DAY}(Ninja WiFi)까지이며 세금이 포함된 금액입니다. 7일 대여는 각 업체 공식 사이트에서 {SAKURA_7}~{NINJA_7}입니다
            ({OFFICIAL_CHECKED_LABEL} 확인). 출국 전에 온라인으로 예약하고 나리타, 하네다, 간사이 공항 카운터에서 라우터를 받거나
            호텔로 배송받습니다. 반납은 선불 봉투를 일본 우체통에 넣으면 되며, 공항에도 보안 검색대 통과 전 구역에 우체통이 있습니다. Ninja
            WiFi는 공항 카운터에 반납합니다.
          </p>
          <p className={styles.bodyText}>
            아이폰 등 eSIM을 지원하는 휴대폰으로 혼자 여행하나요? eSIM이 어떤 라우터보다 저렴합니다.{" "}
            <a href="#esim-instead" style={linkStyle}>eSIM이 더 나은 경우</a>를 확인하세요.
          </p>
        </section>

        {/* Main comparison — routers only; first row is the conclusion */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>일본 포켓와이파이 대여 요금은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            무제한 포켓와이파이를 일주일 빌리면 하루 {perDay(SAKURA_PRICES[1])}~{NINJA_DAY}입니다. 7일 대여가 가장 저렴한 곳은
            Sakura Mobile로 {SAKURA_7}(하루 {perDay(SAKURA_PRICES[1])}, 세금 포함)이며 나리타, 하네다, 간사이에 카운터가 있습니다.
            요금은 함께 쓰는 사람 수와 관계없이 라우터 1대 기준입니다.
          </p>
          <JapanWirelessPick locale={LOCALE} placement="jw-pick-top" />
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["업체", "추천 대상", "하루 요금(7일 대여)", "모바일 데이터", "나리타", "하네다", "간사이", "호텔 배송", "반납", "예약"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.verdict}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.data}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.narita}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.haneda}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kansai}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ret}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.kind === "jw" ? (
                          <a href={row.href} target="_blank" rel={JW_REL} style={linkStyle}>
                            Japan Wireless →
                          </a>
                        ) : row.kind === "klook" ? (
                          <KlookLink href={row.href} target="_blank" rel={KLOOK_REL} style={linkStyle}>
                            클룩 →
                          </KlookLink>
                        ) : row.kind === "official" ? (
                          <a href={row.href} {...extLink} style={linkStyle}>
                            공식 사이트 →
                          </a>
                        ) : (
                          <a href={row.href} target="_blank" rel={SAKURA_REL} style={linkStyle}>
                            Sakura Mobile →
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {OFFICIAL_CHECKED}. 출처: <a href={SAKURA_SRC} {...extLink}>sakuramobile.jp/travel/wifi/</a>(가격
            시뮬레이터, 장기 할인 적용), <a href={SAKURA_PICKUP_SRC} {...extLink}>Sakura Mobile 수령과 반납 페이지</a>,{" "}
            <a href={SAKURA_FUP_SRC} {...extLink}>Sakura Mobile 무제한 모바일 데이터 FAQ</a>,{" "}
            <a href={JW_RATES_SRC} {...extLink}>japan-wireless.com/en/pocket-wifi</a>(공항 수령 기준 주문 페이지의 7일 합계, 배송료
            ¥500 포함. 사이트 표시 요금은 하루 {JW_FROM}부터), <a href={JW_PICKUP_SRC} {...extLink}>Japan Wireless 카운터 목록</a>,{" "}
            <a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a>과{" "}
            <a href={NINJA_PICKUP_SRC} {...extLink}>Ninja WiFi 공항 카운터</a>(검색 결과에 표시된 정보로 확인, {NINJA_CHECKED}). 하루 요금은 7일
            합계를 7로 나눈 금액입니다. 클룩 와이파이 2개 상품의 연결 대수, 모바일 데이터, 반납 방법은 클룩 상품 페이지 기준입니다
            ({SPECS_CHECKED} 확인). 클룩 대여 요금은 날짜와 통화에 따라 달라지므로 여기에 표시하지 않습니다. &ldquo;—&rdquo;는 업체
            공식 페이지에 나와 있지 않다는 뜻입니다.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <a href={jwPocketWifiUrl(LOCALE)} target="_blank" rel={JW_REL} className={styles.pickCta} data-placement="jw-cta-row">
              Japan Wireless 예약: 공항 수령 또는 호텔 배송 →
            </a>
            <KlookLink href={AIRPORT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 와이파이 예약: 공항 수령 →
            </KlookLink>
            <KlookLink href={HOTEL_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              클룩 와이파이 예약: 호텔 배송 →
            </KlookLink>
            <a href={SAKURA_URL} target="_blank" rel={SAKURA_REL} className={styles.pickCta}>
              Sakura Mobile 포켓와이파이 보기 →
            </a>
          </div>
        </section>

        {/* Totals by rental length */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>여행 기간별</span>
          <h2 className={styles.sectionTitle}>포켓와이파이 5일, 7일, 14일 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile 포켓와이파이는 일주일에 {SAKURA_7}, 5일에 {SAKURA_5}, 2주에 {SAKURA_14}입니다(세금 포함). Japan Wireless는
            배송료를 포함해 일주일 {JW_7}, 2주 {JW_14}이고, Ninja WiFi 무제한 요금제는 하루 {NINJA_DAY}로 일주일에 {NINJA_7}입니다.
            요금은 1인당이 아니라 라우터 1대 기준이므로, 휴대폰 1대를 연결하든 기기 15대를 연결하든 합계는 같습니다. 몇 명부터 라우터가 더
            저렴한지는{" "}
            <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>
              가족, 단체 여행 가이드(영어)
            </Link>
            에서 계산했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["대여 기간", "Sakura Mobile(세금 포함)", "하루 요금", "3명이 나눌 때 1인당", "4명이 나눌 때 1인당", "Japan Wireless(배송료 포함)", `Ninja WiFi(하루 ${NINJA_DAY})`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[SAKURA_PRICES[1], SAKURA_PRICES[0], SAKURA_PRICES[2]].map((p) => (
                    <tr key={p.days}>
                      <td className={styles.tdProvider}>{p.days}일{p.days === 7 ? "(가장 흔한 여행 기간)" : ""}</td>
                      <td className={styles.tdPrice}>{yen(p.yen)}</td>
                      <td>{perDay(p)}</td>
                      <td>{yen(Math.round(p.yen / 3))}</td>
                      <td>{yen(Math.round(p.yen / 4))}</td>
                      <td>{yen(JW_PRICES.find((j) => j.days === p.days)?.yen ?? 0)}</td>
                      <td>{yen(1980 * p.days)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {OFFICIAL_CHECKED}. Sakura Mobile은 <a href={SAKURA_SRC} {...extLink}>요금 계산기</a>의 세금 포함 합계이며,
            정가({SAKURA_PRICES.map((p) => `${p.days}일 ${yen(p.regular)}`).join(", ")}, 세금 별도)에 장기 할인을 적용한 금액입니다. 엔화
            결제만 가능하고, 2대 이상 빌리면 10% 할인되며, 수령 3일 전 이후에 호텔이나 자택 배송을 주문하면 배송료가 붙습니다.
            Japan Wireless는 공항 수령 기준으로 주문 페이지가 표시하는 합계이며 세금과 배송료 ¥500을 포함하고 선택 보상 플랜은
            포함하지 않습니다. 보상 플랜 없이 라우터와 SIM을 분실하면 ¥40,000이 청구됩니다(
            <a href={JW_RATES_SRC} {...extLink}>japan-wireless.com</a>). Ninja WiFi는{" "}
            <a href={NINJA_PLAN_SRC} {...extLink}>ninjawifi.com/en/plan</a>(Infinite Unlimited, SoftBank, 하루 {NINJA_DAY} 세금 포함,{" "}
            {NINJA_CHECKED}, 옵션은 별도) 기준입니다. 하루 요금, 1인당 요금, Ninja WiFi 합계는 이 금액으로 이 사이트가 계산한
            값입니다. 보상 플랜을 빼기 전에 업체별 분실, 파손 규정을 확인하세요.
          </p>
        </section>

        {/* Pickup — airport × terminal × counter × hours */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>수령과 반납</span>
          <h2 className={styles.sectionTitle}>나리타, 하네다, 간사이에서 포켓와이파이는 어디서 받나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            출국 전에 예약하고 공항 안의 대여 업체 카운터에서 받습니다. Sakura Mobile, Japan Wireless, Ninja WiFi 모두 나리타
            제1, 제2터미널, 하네다 제3터미널, 간사이에서 라우터를 건네줍니다. 나리타 제3터미널과 간사이 제2터미널에는 Sakura Mobile
            카운터가 없으므로 옆 터미널에서 받습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["공항", "터미널", "업체", "카운터", "운영 시간"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pickupRows.map((row) => (
                    <tr key={`${row.airport}-${row.terminal}-${row.company}`}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.terminal}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.company}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.counter}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, marginBottom: "1.5rem" }}>
            최종 확인: {OFFICIAL_CHECKED}. 출처: <a href={SAKURA_PICKUP_SRC} {...extLink}>Sakura Mobile 수령과 반납</a>,{" "}
            <a href={JW_PICKUP_SRC} {...extLink}>Japan Wireless 카운터</a>(하네다 주문은 Ninja WiFi 카운터에서 전달하며, 간사이 카운터
            운영 시간은 명확히 나와 있지 않음),{" "}
            <a href={NINJA_PICKUP_SRC} {...extLink}>Ninja WiFi 공항 카운터</a>(검색 색인. 페이지마다 운영 시간이 다르게 나와 있는
            곳이 있으므로 이용 날짜의 카운터 페이지를 확인하세요). 반납용 우체통은 출발 로비의 보안 검색대 통과 전 구역에 있습니다.
          </p>
          <div className={styles.stepsList}>
            {[
              {
                title: "도착 후가 아니라 출국 전에 예약",
                desc: "호텔 배송은 여행자보다 먼저 도착해야 하고, 예약 없이 공항 카운터에서 빌리면 남은 기기가 있는지에 따라 달라집니다. Sakura Mobile은 수령 3일 전까지 수령일이나 배송일을 바꿀 수 있습니다. 일본에 도착하기 전에 예약을 마쳐 두세요.",
              },
              {
                title: `공항 카운터: ${AIRPORT.name}`,
                desc: "이 상품은 일본의 모든 국제공항에서 이용할 수 있습니다. 클룩의 카운터 안내에는 나리타 제1, 제2터미널, 하네다, 간사이 제1터미널, 주부 센트레아, 신치토세, 후쿠오카, 나하, 고마쓰, 가고시마, 시즈오카, 아사히카와가 나옵니다. 도착 로비를 나서는 순간부터 인터넷을 쓸 수 있습니다.",
              },
              {
                title: "호텔 배송: 다섯 지역만 가능",
                desc: "배송 상품은 도쿄, 오사카, 나고야, 후쿠오카, 홋카이도의 호텔에만 배송합니다. 그 밖의 지역에서는 이용할 수 없고, 다섯 지역 안에서도 착륙부터 체크인까지는 인터넷을 쓸 수 없습니다. 여행 첫날 공항에서 바로 움직인다면 그사이에 쓸 eSIM을 휴대폰에 따로 준비해 두면 좋습니다.",
              },
              {
                title: "카운터 반납",
                desc: `${AIRPORT.name}는 받은 곳에 반납하므로, 출국할 때 카운터에 들를 시간을 남겨야 합니다. 심야편이나 오전 6시 항공편이라면 예약 전에 카운터 운영 시간을 확인하세요.`,
              },
              {
                title: "우편 반납",
                desc: "배송 상품에는 선불 반납 봉투가 함께 오며, 일본 우체통 어디에나 넣으면 됩니다. 마지막 날 아침에 우체통에 넣고 공항까지 아무것도 반납할 필요 없이 이동할 수 있습니다. 호텔 배송형 상품의 잘 알려지지 않은 장점입니다.",
              },
              {
                title: "휴대폰처럼 매일 충전",
                desc: `두 상품 모두 배터리 시간을 ${BATTERY(AIRPORT.batteryHours)}으로 안내하며, 100% 충전한 상태로 출발해야 하루 관광 동안 쓸 수 있습니다. 두 상품 모두 보조배터리가 포함되어 있으니 꼭 쓰세요. 라우터 배터리가 떨어지면 연결된 모든 기기가 한꺼번에 인터넷이 끊깁니다.`,
              },
            ].map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* The wider market */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>공항</span>
          <h2 className={styles.sectionTitle}>일본 공항에서 포켓와이파이를 빌려주는 곳은?</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["공항", "안내된 카운터", "운영 시간"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {counterRows.map((row) => (
                    <tr key={row.airport}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.airport}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ ...noteStyle, fontSize: "0.82rem" }}>
            최종 확인: 2026-11-06. 각 공항의 공식 서비스 안내(
            <a href="https://www.narita-airport.jp/en/" {...extLink}>나리타</a>,{" "}
            <a href="https://tokyo-haneda.com/en/" {...extLink}>하네다</a>,{" "}
            <a href="https://www.kansai-airport.or.jp/en/" {...extLink}>간사이</a>
            ) 기준이며 {AIRPORTS_CHECKED}에 확인했습니다. 나리타 페이지에는 업데이트 날짜가 없으므로 카운터 운영 시간을 항공편
            시간과 비교해 보세요. 모든 카운터가 보안 검색대 통과 전 구역에 있어, 카운터에 반납한다면 보안 검색 전에 반납해야 합니다. 같은
            공항의 선불 SIM 카드는{" "}
            <Link href="/ko/guides/esim/japan-airport-sim-cards" style={linkStyle}>
              나리타 공항 유심, 하네다 공항 유심
            </Link>
            에 정리했습니다.
          </p>
        </section>

        {/* Choosing on devices, battery, data */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>고르는 법</span>
          <h2 className={styles.sectionTitle}>몇 대까지 연결되고 배터리는 얼마나 가나요?</h2>
          <p className={styles.bodyText}>
            일본 포켓와이파이 대여 상품은 업체에 따라 {AIRPORT.maxDevices}~15대를 연결할 수 있고, 배터리는 8~20시간으로 안내됩니다.
            Sakura Mobile은 15대와 20시간, Japan Wireless는 8대와 8~10시간, 클룩의 두 상품은 {AIRPORT.maxDevices}대와{" "}
            {HOTEL.maxDevices}대에 {BATTERY(AIRPORT.batteryHours)}입니다.
          </p>
          <p className={styles.bodyText}>
            <strong>이용 인원보다 연결할 기기 수를 확인하세요.</strong> 일본 대여 라우터는 &ldquo;최대 10대&rdquo;라는 말이 워낙 자주 나와
            모든 상품이 그런 것처럼 여겨지지만 사실이 아닙니다. 휴대폰 2대, 태블릿, 노트북을 가진 커플은 이미 4대이고, 4인 가족은
            보통 6~7대입니다. 기기 수가 라우터의 최대 연결 대수에 가깝다면 여유 있는 상품을 예약하세요.
          </p>
          <p className={styles.bodyText}>
            <strong>배터리는 일정을 짤 때 고려하세요.</strong> 안내된 배터리 시간은 가장 좋은 조건의 수치이고, 휴대폰 4대가 핫스팟으로
            쓰는 라우터는 그만큼 버티지 못합니다. 클룩의 두 상품과 Japan Wireless에는 보조배터리가 포함되어 있지만, 보조배터리와
            케이블을 들고 다녀야 도움이 됩니다.
          </p>
          <p className={styles.bodyText}>
            <strong>통신망보다 하루 사용량 제한이 더 중요합니다.</strong> 이 페이지의 대여 상품은 모두 무제한 모바일 데이터이며,
            Sakura Mobile은 docomo, 나머지는 {AIRPORT.network} 망을 씁니다. 다만 다음 표처럼 &ldquo;무제한&rdquo;의 뜻은 업체마다
            다릅니다.
          </p>
        </section>

        {/* What "unlimited" means */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>무제한 모바일 데이터</span>
          <h2 className={styles.sectionTitle}>무제한 포켓와이파이는 정말 무제한인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            정말 무제한인 곳은 공정 사용 정책과 속도 제한이 없다고 밝힌 Japan Wireless뿐입니다. Sakura Mobile은 하루 10GB까지 고속을
            보장하고, Ninja WiFi는 무제한 요금제도 하루 15GB를 넘으면 일시적으로 이용이 중단될 수 있다고 안내합니다. 여러 명이
            라우터 1대로 하루 종일 동영상을 보거나 영상 통화를 하거나 노트북을 쓸 때 이 제한의 영향이 가장 큽니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["업체", "“무제한”의 뜻", "출처"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {unlimitedRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <a href={row.src} {...extLink}>{row.srcLabel}</a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {OFFICIAL_CHECKED}(Japan Wireless), 2026-12-04(Sakura Mobile, Ninja WiFi). 출처:{" "}
            <a href={JW_RATES_SRC} {...extLink}>Japan Wireless 포켓와이파이와 FAQ</a>,{" "}
            <a href={SAKURA_FUP_SRC} {...extLink}>Sakura Mobile 무제한 모바일 데이터 FAQ</a>,{" "}
            <a href={NINJA_HOME_SRC} {...extLink}>Ninja WiFi</a>(요금제마다 기준이 다르게 나와 있으므로 예약하는 요금제를
            확인하세요). eSIM별 &ldquo;무제한&rdquo;의 뜻(하루 고속 데이터 한도, 통신망, 핫스팟 제한)은{" "}
            <Link href="/guides/esim/japan-esim-unlimited" style={linkStyle}>일본 무제한 eSIM(영어)</Link> 페이지에서 비교했습니다.
          </p>
        </section>

        {/* The two rentals */}
        <section className={styles.picksSection}>
          <span className={styles.sectionLabel}>대여 상품</span>
          <h2 className={styles.sectionTitle}>클룩 포켓와이파이 2개 상품 자세히 보기</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.5rem" }}>
            아래 평점과 후기 수는 각 카드가 연결된 클룩 상품 페이지에 표시된 값으로, {SPECS_CHECKED}에 확인했습니다. 가격은 날짜와
            통화에 따라 달라지므로 상품 페이지에서 현재 가격을 확인하세요.
          </p>
          <div className={styles.picksList}>
            {pocketWifis.map((item) => {
              const copy = WIFI_COPY[item.id];
              const badgeCls = badgeColorMap[item.badgeColor] ?? cardStyles.badgeBlue;
              return (
                <article key={item.id} id={item.id} className={cardStyles.card}>
                  <div className={cardStyles.header}>
                    <div className={cardStyles.nameBlock}>
                      <div className={cardStyles.badgeRow}>
                        <span className={`${cardStyles.badge} ${badgeCls}`}>{copy.badge}</span>
                      </div>
                      <h3 className={cardStyles.name}>{copy.name}</h3>
                      <StarRating rating={item.rating} />
                      <p className={cardStyles.summary}>
                        클룩 상품명(영어) &ldquo;{item.klookTitle}&rdquo;, 후기 {item.reviews}건, 예약 {item.bookings}건
                      </p>
                    </div>
                  </div>

                  <div className={cardStyles.specs}>
                    <div>
                      <p className={cardStyles.specLabel}>연결 기기</p>
                      <p className={cardStyles.specValue}>최대 {item.maxDevices}대</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>수령</p>
                      <p className={cardStyles.specValue}>{copy.collect}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>반납</p>
                      <p className={cardStyles.specValue}>{copy.returnBy}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>통신망</p>
                      <p className={cardStyles.specValue}>{item.network}</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>모바일 데이터</p>
                      <p className={cardStyles.specValue}>무제한</p>
                    </div>
                    <div>
                      <p className={cardStyles.specLabel}>배터리</p>
                      <p className={cardStyles.specValue}>{BATTERY(item.batteryHours)}</p>
                    </div>
                  </div>

                  <div className={cardStyles.proscons}>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.prosLabel}`}>✓ 장점</p>
                      <ul className={cardStyles.pcList}>
                        {copy.pros.map((p) => (
                          <li key={p} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconPro}>+</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={`${cardStyles.pcLabel} ${cardStyles.consLabel}`}>✗ 단점</p>
                      <ul className={cardStyles.pcList}>
                        {copy.cons.map((c) => (
                          <li key={c} className={cardStyles.pcItem}>
                            <span className={cardStyles.iconCon}>−</span>{c}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className={cardStyles.cta}>
                    <KlookLink href={klookFor(item.affiliateUrl, LOCALE)} target="_blank" rel={KLOOK_REL} className={cardStyles.ctaBtn}>
                      {copy.cta}
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </KlookLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Router or eSIM — short answer; the page's only eSIM CTA lives here. */}
        <section className={styles.bodySection} id="esim-instead">
          <span className={styles.sectionLabel}>다른 선택지</span>
          <h2 className={styles.sectionTitle}>포켓와이파이보다 eSIM이 나은 사람은?</h2>
          <p className={styles.bodyText}>
            eSIM을 지원하는 휴대폰으로 혼자 또는 둘이 여행하는 사람입니다. 휴대폰마다 eSIM을 하나씩 쓰는 편이 라우터보다 저렴하고,
            받거나 충전하거나 반납할 것이 없습니다. Simbye {SIMBYE_WEEK_DAYS}일 무제한 eSIM은 할인 코드 적용 시 {SIMBYE_WEEK_PRICE}
            ({pricesCheckedAt} 확인)로, 7일 Sakura Mobile 라우터 {SAKURA_7}보다 저렴합니다. 3명 이상 또는 기기 3대 이상이 연결 하나를
            함께 쓰거나 휴대폰이 eSIM을 지원하지 않는다면 포켓와이파이가 더 낫습니다. 어느 쪽이든 일본에서는 모바일 데이터가
            필요합니다. 역, 호텔, 편의점의 무료 와이파이는 그 사이를 이동하는 동안에는 쓸 수 없습니다.{" "}
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" style={linkStyle}>
              일본 eSIM vs 포켓와이파이(영어)
            </Link>{" "}
            비교에서는 1~4명의 1인당 비용, 배터리, 일행이 따로 다닐 때를 계산했습니다.
          </p>
          <div style={{ marginTop: "1rem" }}>
            <BookingEsimCard lead="혼자 또는 둘이 여행하나요? 휴대폰마다 eSIM 하나면 됩니다." />
          </div>
          <p className={styles.bodyText}>
            eSIM으로 정했다면{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>
              일본 이심 추천
            </Link>
            에서 살 업체를 고를 수 있고,{" "}
            <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>
              일본 eSIM 요금 비교(영어)
            </Link>
            에서 라우터와 비교할 eSIM의 하루 가격을 볼 수 있습니다. 휴대폰이 eSIM을 지원하는지 모르겠다면{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" style={linkStyle}>
              일본에서 eSIM을 쓸 수 있을까?(영어)
            </Link>
            를 확인하세요. 지원하지 않는다면{" "}
            <Link href="/ko/guides/esim/sakura-mobile-review" style={linkStyle}>
              사쿠라 모바일 후기
            </Link>
            에서 여행용 SIM 카드, eSIM, 포켓와이파이를 함께 파는 업체를 다룹니다. 여행이 아니라 일본에 거주하며 집을 구한다면 홈 라우터나
            광회선의 월 요금은{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" style={linkStyle}>
              외국인을 위한 일본 인터넷(영어)
            </Link>
            에 있습니다. 흔히 듣는 eSIM 조언을 현재 가격으로 확인한{" "}
            <Link href="/guides/esim/best-esim-japan-reddit" style={linkStyle}>
              레딧 추천 일본 eSIM 확인(영어)
            </Link>
            과, 인터넷이 필요한 날을 일정으로 정리한{" "}
            <Link href="/guides/attractions/japan-10-day-itinerary" style={linkStyle}>
              일본 10일 일정(영어)
            </Link>
            도 참고하세요.
          </p>
        </section>

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/esim/japan-sim-card-working-holiday", title: "워킹홀리데이용 일본 SIM 카드: 요금제와 규정(영어)" },
            { href: "/guides/esim/japan-home-internet-for-foreigners", title: "외국인을 위한 일본 인터넷: 가격과 개통(영어)" },
            { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "일본 포켓와이파이 vs eSIM 2026: 어느 쪽이 더 나을까?(영어)" },
            { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천" },
            { href: "/guides/esim/japan-esim-family-group", title: "가족, 단체 여행용 일본 eSIM: 몇 명부터 라우터가 더 저렴할까(영어)" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>라우터와 eSIM 사이에서 아직 고민 중인가요?</h2>
            <p className={styles.ctaBannerDesc}>
              일행이 나눠 내는 포켓와이파이 정액 요금과, 1인당 더 저렴하고 따로 들고 다닐 기기가 없는 eSIM. 비교 페이지에서 두 금액을 모두
              계산했습니다.
            </p>
            <Link href="/guides/esim/pocket-wifi-vs-esim-japan" className={styles.ctaBannerBtn}>
              포켓와이파이 vs eSIM(영어) →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
