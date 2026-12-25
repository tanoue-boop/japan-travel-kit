import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  kyotoCityFushimiArashiyamaTour,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoKimonoAiwafukuGion,
  kyotoKimonoAiwafukuKiyomizu,
  kyotoTeaCeremonyTastingMaking,
  kyotoTeaSameDayCards,
  kyotoTeaTripPrep,
  kyotoTraditionalTeaCeremonyUrl,
  ujiTaihoanWalkingTour,
  ujiTeaCeremonyKyotoDayTourFromOsaka,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Mirrors the English guide (pages/guides/attractions/kyoto-tea-ceremony.tsx) as of 19 December 2026,
// section for section (task jtk-20261219-TR01). Every price, time and source comes from that page
// (operators' sites checked 11 December 2026); none was added for this edition. The title leads with
// 교토 다도 체험 (Naver / Google Korea); 교토 다도 체험 예약 and 기모노 다도 are in the body and FAQ.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/kyoto-tea-ceremony";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "교토 다도 체험" }];

const CHECKED = dateLabel("2026-12-11", LOCALE);

const CAMELLIA_FLOWER_URL = "https://tea-kyoto.com/flower-general-information";
const CAMELLIA_GARDEN_URL = "https://tea-kyoto.com/garden-general-information";
const CAMELLIA_KIMONO_URL = "https://tea-kyoto.com/kimonoplan";
const CAMELLIA_CANCEL_URL = "https://tea-kyoto.com/cancellation-policy";
const MAIKOYA_GION_URL = "https://mai-ko.com/tour/kimono-tea-ceremony-gion-kiyomizu-at-the-registered-cultural-property/";
const MAIKOYA_NISHIKI_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-kyoto/";
const TAIHOAN_URL = "https://kyoto-uji-kankou.or.jp/taihoan-en.html";
const FUKUJUEN_URL = "https://experience.fukujuen.com/en/modelcourse/ujikoubou-make-uji-tea/";
const KOTO_URL = "https://teaceremony-kyoto.com/plan-price";
const JUAN_URL = "https://teaceremonykyoto.com/";

const TITLE = "교토 다도 체험 2026: 가격 ¥3,300~¥7,000, 추천 장소";
const DESC =
  "교토 다도 체험 가격은 45~90분 합석 세션 ¥3,300~¥7,000(금각사, 니넨자카, 기온), 단독 ¥7,700부터, 기모노 +¥3,000~¥6,000. 교토 다도 체험 예약 방법과 기모노 다도까지 비교.";

const gionKimonoTea = klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE);
const gionChairTea = klookFor(kyotoGionChairTeaCeremony.url, LOCALE);
const tastingTea = klookFor(kyotoTeaCeremonyTastingMaking.url, LOCALE);
const kinkakujiTea = klookFor(kyotoTraditionalTeaCeremonyUrl, LOCALE);
const gionKimono = klookFor(kyotoKimonoAiwafukuGion.url, LOCALE);
const kiyomizuKimono = klookFor(kyotoKimonoAiwafukuKiyomizu.url, LOCALE);
const ujiWalk = klookFor(ujiTaihoanWalkingTour.url, LOCALE);
const ujiFromOsaka = klookFor(ujiTeaCeremonyKyotoDayTourFromOsaka.url, LOCALE);
const kyotoDayTour = klookFor(kyotoCityFushimiArashiyamaTour.url, LOCALE);

const K = ({ href, children }: { href: string; children: ReactNode }) => (
  <KlookLink href={href} target="_blank" rel="sponsored nofollow noopener">{children}</KlookLink>
);
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Room = { name: ReactNode; area: string; length: string; price: string; kimono: string; english: string };

const rooms: Room[] = [
  {
    name: <>요약: 교토 시내의 그룹 다도 체험</>,
    area: "금각사, 히가시야마, 기온, 시모교구",
    length: "45~90분",
    price: "성인 1인당 ¥3,300~¥7,000(고토 ¥3,300, 카멜리아 ¥4,000~¥5,000, 주안 ¥4,800, 기모노 포함 마이코야 약 ¥7,000)",
    kimono: "마이코야는 포함, 고토는 +¥3,000, 카멜리아는 +¥6,000",
    english: "네 곳 모두 가능",
  },
  {
    name: <>{ext(KOTO_URL, "티 세리머니 고토(Tea Ceremony Koto)")}: 그룹 체험</>,
    area: "북서쪽: 킨카쿠지미치(金閣寺道) 버스 정류장에서 1분",
    length: "45분",
    price: "성인 ¥3,300, 13세 미만 ¥2,500, 프라이빗 체험 1인 ¥7,700",
    kimono: "선택, +¥3,000",
    english: "가능",
  },
  {
    name: <>{ext(JUAN_URL, "조토쿠지 주안(Ju-An at Jotoku-ji)")}: 그룹 체험</>,
    area: "시모교구, 조토쿠지 사찰 안",
    length: "약 60분(워크숍)",
    price: "성인 ¥4,800, 어린이 ¥3,200, 프라이빗 체험 1팀 ¥55,000(성인 4명 + 어린이 2명까지)",
    kimono: "안내 없음",
    english: "가능, 영어 사이트",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "카멜리아 플라워 티하우스(Camellia Flower Teahouse)")}: 그룹 체험</>,
    area: "히가시야마: 기요미즈데라와 기온 사이의 니넨자카",
    length: "45분, 10:00~17:00 매시 정각",
    price: "성인 ¥4,000(3월, 4월, 10월, 11월, 연말연시 연휴는 ¥5,000), 6~12세 ¥2,500 / ¥3,000",
    kimono: "선택, +¥6,000, 하루 종일",
    english: "가능, 영어로 진행",
  },
  {
    name: <>{ext(CAMELLIA_FLOWER_URL, "카멜리아 플라워 티하우스")}: 프라이빗 체험</>,
    area: "히가시야마: 니넨자카",
    length: "45분",
    price: "1인 ¥8,000(성수기 ¥10,000), 1명만 참가 시 ¥15,000 / ¥17,000",
    kimono: "선택, +¥6,000, 하루 종일",
    english: "가능",
  },
  {
    name: ext(CAMELLIA_GARDEN_URL, "카멜리아 가든 티하우스(Camellia Garden Teahouse)"),
    area: "북서쪽: 료안지에서 1분, 금각사 근처",
    length: "50분, 프라이빗 체험만 가능",
    price: "2명 이상 1인 ¥15,000(성수기 ¥18,000), 1명 ¥25,000 / ¥30,000",
    kimono: "없음",
    english: "가능",
  },
  {
    name: ext(MAIKOYA_GION_URL, "마이코야 기온 기요미즈(Maikoya Gion Kiyomizu)"),
    area: "기온·기요미즈, 등록유형문화재 건물 안",
    length: "기모노 착용 포함 약 90분",
    price: "기모노 포함 약 ¥7,000(홈페이지에 표시된 요금), 예약 캘린더에서 날짜별로 다름",
    kimono: "포함, 18:00까지 입을 수 있음",
    english: "가능, 영어 그룹 체험, 7세 이상",
  },
  {
    name: ext(MAIKOYA_NISHIKI_URL, "마이코야 니시키(Maikoya Nishiki)"),
    area: "교토 중심부, 니시키 시장 옆",
    length: "기모노 착용 포함 약 90분",
    price: "날짜별로 다름, 예약 캘린더에 표시",
    kimono: "포함, 18:00까지 입을 수 있음",
    english: "가능, 영어 그룹 체험, 7세 이상",
  },
  {
    name: ext(TAIHOAN_URL, "다이호안(対鳳庵, 우지시 운영 다실)"),
    area: "우지, 뵤도인 근처 우지강 옆",
    length: "우스차 20~30분, 직접 말차 타기 약 40분",
    price: "우스차 ¥1,500, 말차 타기 ¥3,600(3일 전 예약)",
    kimono: "제공하지 않음",
    english: "영어 예약 페이지 있음, 진행 언어는 안내 없음",
  },
  {
    name: ext(FUKUJUEN_URL, "후쿠주엔 우지 공방(福寿園): 맷돌 체험"),
    area: "우지",
    length: "40분",
    price: "¥2,200, 맷돌로 말차를 갈아 마시는 체험(다도가 아닌 워크숍)",
    kimono: "제공하지 않음",
    english: "영어 페이지 있음, 진행 언어는 안내 없음",
  },
];

type BookRow = { place: string; how: string; cancel: string; fills: string };

const bookRows: BookRow[] = [
  {
    place: "카멜리아(플라워·가든)",
    how: "tea-kyoto.com의 온라인 캘린더, 기모노는 다도와 함께 예약",
    cancel: "3일 전까지 전액 환불, 이후 환불 없음. 기모노 대여는 72시간 전까지 취소 가능",
    fills: "그룹 체험은 8명 정원, 3월, 4월, 10월, 11월, 연말연시 연휴가 성수기 요금 기간",
  },
  {
    place: "마이코야 기온 기요미즈 / 니시키",
    how: "mai-ko.com의 예약 캘린더, 날짜별 가격",
    cancel: "마이코야의 취소·일정 변경 규정 페이지 기준",
    fills: "기모노 반납은 시작 시간과 관계없이 18:00이므로, 오전 시간대 체험을 예약하면 기모노 차림으로 낮 시간을 가장 길게 보낼 수 있습니다",
  },
  {
    place: "우지 다이호안",
    how: "우지시 관광협회 사이트의 예약 양식",
    cancel: "영어 페이지에 안내 없음",
    fills: "12월 21일~1월 9일 휴무, 말차 타기 체험은 3일 전 예약 필요",
  },
  {
    place: "클룩 상품(기온·교토)",
    how: "상품 페이지에서 날짜와 시간 선택",
    cancel: "상품마다 다름, 결제 전에 확인",
    fills: "소규모 그룹(기온 기모노 다도 체험은 최대 10명)",
  },
];

const faqItems = [
  {
    q: "교토에서는 어디서 다도 체험을 할 수 있나요?",
    a: `히가시야마에서는 기요미즈데라와 기온 사이 니넨자카의 카멜리아 플라워 티하우스, 기온과 니시키 시장 옆에서는 기모노가 포함된 마이코야, 료안지와 금각사 근처에서는 프라이빗 체험 전용인 카멜리아 가든 티하우스, 그리고 교토역에서 JR로 16분 거리의 우지에서는 시가 운영하는 다실 다이호안입니다. 정보는 각 업체의 공식 홈페이지 기준이며, 확인일은 ${CHECKED}입니다.`,
  },
  {
    q: "교토 다도 체험 가격은 얼마인가요?",
    a: `교토 시내의 그룹 다도 체험은 성인 1인당 ¥3,300~¥7,000입니다. 금각사 근처 티 세리머니 고토 ¥3,300, 니넨자카의 카멜리아 ¥4,000(3월, 4월, 10월, 11월, 연말연시 연휴는 ¥5,000), 조토쿠지의 주안 ¥4,800, 기온의 마이코야는 기모노 포함 약 ¥7,000입니다. 프라이빗 체험은 1인당 ¥7,700부터이고, 우지 다이호안의 우스차 한 잔은 ¥1,500입니다. 확인일은 ${CHECKED}입니다.`,
  },
  {
    q: "말차 체험은 교토와 우지 중 어디가 좋나요?",
    a: "사찰 사이를 걷다가 마치야 다실에서 다도를 하려면 교토, 차 자체에 대해 알아보고 싶다면 우지를 추천합니다. 우지는 교토역에서 JR 나라선 쾌속으로 약 16분이며, 체험 가격이 더 저렴하고 시간도 짧습니다. 다이호안 ¥1,500, 후쿠주엔에서 맷돌로 말차를 가는 체험 ¥2,200입니다. 다만 기모노가 포함된 곳은 없고, 다이호안은 12월 21일부터 1월 9일까지 쉽니다.",
  },
  {
    q: "교토 다도 체험에 기모노를 입어야 하나요? 기모노 다도는 어디서 하나요?",
    a: `입지 않아도 됩니다. 깨끗한 양말과 앉기 편한 옷이면 충분합니다. 기모노 다도를 원한다면 마이코야는 기모노가 포함되고 18:00까지 입을 수 있으며, 카멜리아 플라워 티하우스는 ¥6,000에 하루 종일 기모노를 추가할 수 있고 다도 1시간 전에 착용합니다. 카멜리아 가든 티하우스와 우지의 다실은 기모노를 제공하지 않습니다. 확인일은 ${CHECKED}입니다.`,
  },
  {
    q: "아이도 교토 다도 체험에 참가할 수 있나요?",
    a: "예, 각 체험 시설의 최소 참가 연령을 충족하면 됩니다. 카멜리아의 그룹 다도 체험은 6세부터(¥2,500, 성수기 ¥3,000), 프라이빗 체험은 4세부터, 마이코야는 7세부터입니다. 그보다 어리다면 먼저 운영사에 문의하세요. 카멜리아 플라워 티하우스는 3세 이하 어린이는 참가할 수 없다고 안내합니다.",
  },
  {
    q: "교토 다도 체험은 얼마나 걸리나요?",
    a: "카멜리아는 다도만 45~50분, 마이코야는 기모노를 먼저 입고 예약 시간 약 30분 뒤에 다도를 시작하므로 약 90분, 우지의 다이호안은 20~40분입니다.",
  },
  {
    q: "교토 다도 체험 예약은 얼마나 미리 해야 하나요?",
    a: "바쁜 달이 아니라면 며칠 전이면 됩니다. 카멜리아가 성수기 요금을 받는 3월, 4월, 10월, 11월, 연말연시 연휴에는 더 일찍 예약하세요. 그룹 체험은 규모가 작아서 카멜리아는 8명, 기온 기모노 상품은 10명이 정원이고, 카멜리아는 3일 전까지만 전액 환불됩니다. 다이호안의 말차 타기 체험은 3일 전까지 예약해야 합니다.",
  },
];

const SAME_DAY_KO: Partial<KlookSameDayCard>[] = [
  {
    label: "헤어 스타일링 포함 기온 기모노 대여: 아이와후쿠 기온시조점",
    kind: "기모노",
    ctaLabel: "기온 기모노 대여 보기 →",
    why: "기모노를 제공하지 않는 다도 체험 시설을 이용할 때 좋습니다. 헤어 스타일링이 포함된 하루 대여로, 다도가 끝난 뒤 기모노를 입고 기온을 걸을 수 있습니다.",
  },
  {
    label: "기온·히가시야마 호텔",
    kind: "호텔",
    ctaLabel: "기온 호텔 보기 →",
    why: "기온의 다실까지 걸어갈 수 있고, 다음 날 아침 기요미즈데라도 걸어서 갈 수 있습니다.",
  },
  {
    label: "교토 당일 투어: 후시미 이나리, 아라시야마, 기요미즈데라",
    kind: "당일 투어",
    ctaLabel: "교토 당일 투어 보기 →",
    why: "남은 하루를 위한 투어로, 교토역에서 출발해 가이드와 함께 후시미 이나리, 아라시야마, 기요미즈데라를 둘러봅니다.",
  },
];

const sameDayCards = kyotoTeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_KO[i]));

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "교토: 기온 오리즈루야(Orizuruya) 기모노 다도",
    ctaLabel: "기온 기모노 다도 보기 →",
    why: "기모노, 헤어 스타일링, 다도를 기온에서 한 번에 예약하며 최대 10명 그룹입니다. 같은 오후에 기모노와 다도를 함께하는 가장 간단한 방법입니다.",
  },
  {
    label: "교토: 말차와 화과자를 즐기는 전통 다도",
    ctaLabel: "기온에서 의자에 앉아 즐기는 다도 체험 보기 →",
    why: "기온에서 1시간 동안 의자에 앉아 진행하므로, 다도 시간 내내 다다미에 무릎을 꿇고 앉기 어려운 분에게 맞습니다.",
  },
  {
    label: "헤어 스타일링 포함 기온 기모노 대여: 아이와후쿠 기온시조점",
    ctaLabel: "기온 기모노 대여 보기 →",
    why: "기모노를 제공하지 않는 다도 체험 시설을 이용할 때 좋은 하루 대여입니다. 하나미코지에서 2분 거리이며, 기모노를 입고 다도에 갔다가 끝난 뒤 기온을 걸을 수 있습니다.",
  },
  {
    label: "다이호안 다도가 포함된 우지 반나절 워킹 투어",
    ctaLabel: "다이호안 포함 우지 워킹 투어 보기 →",
    why: "우지시가 운영하는 다실 다이호안이 가이드 반나절 코스에 들어 있어, 시내 다실보다 차의 마을 우지를 보고 싶은 분에게 맞습니다.",
  },
  {
    label: "교토 당일 투어: 후시미 이나리, 아라시야마, 기요미즈데라",
    ctaLabel: "교토 당일 투어 보기 →",
    why: "남은 하루를 위한 투어로, 교토역에서 출발해 가이드와 함께 후시미 이나리, 아라시야마, 기요미즈데라를 둘러봅니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "다실 예약 확인서, 버스 정류장에서 니넨자카 골목을 지나는 길, 우지까지 가는 지도를 모두 휴대폰으로 봅니다.",
  },
];

const tripPrep = kyotoTeaTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_KO[i]));

const tourPicks = [
  withKlookLocale(kyotoGionKimonoTeaCeremony, LOCALE, {
    title: "교토: 기온 오리즈루야 기모노 다도",
    desc: "최대 10명 소규모 그룹으로 1.5~2시간, 다도 전에 기모노 착용과 헤어 스타일링을 합니다",
  }),
  withKlookLocale(kyotoGionChairTeaCeremony, LOCALE, {
    title: "교토: 말차와 화과자를 즐기는 전통 다도",
    desc: "기온에서 의자에 앉아 즐기는 1시간 다도 체험으로, 시연, 직접 타는 말차 한 잔, 교토 화과자가 포함됩니다",
  }),
  withKlookLocale(kyotoTeaCeremonyTastingMaking, LOCALE, {
    title: "교토: 다도, 시음, 말차 타기 체험",
    desc: "직접 말차를 타는 일반 형식에 시음이 더해져, 말차 등급의 차이를 비교할 수 있는 교토 체험입니다",
  }),
  withKlookLocale(ujiTaihoanWalkingTour, LOCALE, {
    title: "다이호안 다도가 포함된 우지 반나절 워킹 투어",
    desc: "우지교, 나카노시마 공원, 우지시가 운영하는 다실 다이호안에서의 다도를 반나절 그룹 투어로 둘러봅니다",
  }),
  withKlookLocale(ujiTeaCeremonyKyotoDayTourFromOsaka, LOCALE, {
    title: "오사카 출발 우지 다도·교토 명소 당일 투어",
    desc: "오사카에서 출발해 우지 다도와 함께 아라시야마 대나무 숲, 마루야마 공원, 야사카 신사, 니시키 시장을 둘러봅니다",
  }),
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SimpleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((c, j) => (
                  <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {c}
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

const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export default function KyotoTeaCeremonyKoPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        {/* As on the English page, FAQPage carries the first five questions; the rest stay visible only. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>업데이트 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>
            교토 다도 체험 2026: <br />가격 ¥3,300~¥7,000, 추천 장소
          </h1>
          <p className={styles.heroSubtitle}>
            가격을 공개한 교토의 다실을 히가시야마, 기온, 북서쪽 사찰 지역, 우지로 나누어 소요 시간, 기모노 포함 여부, 영어 진행 여부와 함께 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`업데이트 ${monthLabel(updated.iso, LOCALE)}`, "각 운영사 공식 가격", "다실 9곳 비교"].map((t) => (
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
            <span className={styles.verdictLabel}>한눈에 보기</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>그룹 체험</p>
                <p className={styles.verdictStatValue}>¥3,300~¥7,000</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>소요 시간</p>
                <p className={styles.verdictStatValue}>45분, 기모노 포함 시 90분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>처음이라면</p>
                <p className={styles.verdictStatValue}>히가시야마 또는 기온</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>교토 다도 체험은 성인 1인당 ¥3,300~¥7,000</strong>이며, 그룹 체험은 45~90분입니다. 금각사 근처 티 세리머니 고토 ¥3,300, 니넨자카의 카멜리아 플라워 티하우스 <strong>¥4,000</strong>(3월, 4월, 10월, 11월, 연말연시 연휴는 ¥5,000), 조토쿠지의 주안 ¥4,800, 기온의 마이코야는 기모노 포함 약 ¥7,000입니다. 프라이빗 체험은 1인당 ¥7,700부터입니다. 기요미즈데라 관광과 저녁 기온 관광 사이에 다도 체험을 넣으려면 <strong>히가시야마나 기온</strong>, 가장 저렴한 그룹 체험이나 프라이빗 체험을 원한다면 <strong>금각사</strong> 근처, ¥1,500에 우스차 한 잔을 마시려면 교토역에서 16분 거리의 <strong>우지</strong>를 고르세요. 요금은 각 업체의 공식 홈페이지 기준이며, 확인일은 {CHECKED}입니다.
            </p>
            <p className={styles.verdictText} style={{ marginTop: "0.75rem" }}>
              도쿄에서 한다면 아사쿠사, 긴자, 신주쿠, 하라주쿠에서 45~90분에 ¥3,500~¥5,720이며,{" "}
              <Link href="/ko/guides/attractions/tea-ceremony-japan">도쿄 다도 체험</Link> 가이드에서 비교했습니다. 이 페이지는 교토만 다룹니다. 우지의 차밭과 맷돌 체험은{" "}
              <Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en">일본 말차 체험 가이드(영어)</Link>를 보세요.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                기온 기모노 다도 보기 →
              </KlookLink>
              <KlookLink href={gionChairTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                기온에서 의자에 앉아 즐기는 다도 체험 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards heading="다도 체험과 함께 준비할 것: 기모노, 기온 숙소, 교토 관광 일정" cards={sameDayCards} />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격표</span>
          <h2 className={styles.sectionTitle}>교토에서는 어디서 다도 체험을 할 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            크게 네 지역이며, 가격보다 지역이 선택을 더 크게 좌우합니다. 히가시야마(기요미즈데라 아래 니넨자카), 기온과 교토 중심부, 료안지와 금각사가 있는 북서쪽, 그리고 우지입니다. 아래는 운영사가 공식 홈페이지에 소요 시간과 가격을 밝힌 다실입니다. 마이코야는 예약 날짜에 따라 요금이 달라지므로 날짜별 요금으로 표기했습니다.
          </p>
          <SimpleTable
            head={["다실", "지역", "소요 시간", "1인당 요금(세금 포함)", "기모노", "영어"]}
            rows={rooms.map((r) => [r.name, r.area, r.length, r.price, r.kimono, r.english])}
          />
          <p className={styles.bodyText} style={note}>
            확인일: {CHECKED}. {ext(KOTO_URL, "티 세리머니 고토")}, {ext(JUAN_URL, "주안")},{" "}
            {ext(CAMELLIA_FLOWER_URL, "카멜리아 플라워 티하우스")},{" "}
            {ext(CAMELLIA_GARDEN_URL, "카멜리아 가든 티하우스")}, {ext(CAMELLIA_KIMONO_URL, "카멜리아 기모노 플랜")}(tea-kyoto.com),{" "}
            {ext(MAIKOYA_GION_URL, "마이코야 기온 기요미즈")}와 {ext(MAIKOYA_NISHIKI_URL, "마이코야 니시키")}(mai-ko.com),{" "}
            {ext(TAIHOAN_URL, "다이호안")}(우지시 관광협회), {ext(FUKUJUEN_URL, "후쿠주엔 우지 공방")}. 카멜리아의 성수기 요금은 3월, 4월, 10월, 11월, 연말연시 연휴에 적용됩니다. 요금은 바뀔 수 있으니 이용 날짜의 요금은 각 업체의 공식 홈페이지에서 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>교토 다도 체험 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            교토 시내의 그룹 다도 체험은 성인 1인당 ¥3,300~¥7,000, 프라이빗 체험은 ¥7,700부터입니다. 가장 저렴한 그룹 체험은 금각사 근처의 티 세리머니 고토로 45분 ¥3,300이며(기모노 +¥3,000), 조토쿠지의 주안은 약 1시간 ¥4,800입니다. 시외로 나가면 우지 다이호안의 우스차와 화과자 한 세트가 ¥1,500, 직접 말차를 타는 체험이 ¥3,600입니다. 그 중간인 카멜리아 플라워 티하우스의 그룹 다도 체험은 비수기 ¥4,000, 3월, 4월, 10월, 11월, 연말연시 연휴 ¥5,000이고, 6~12세 어린이는 ¥2,500 또는 ¥3,000입니다. 시연, 화과자, 직접 타는 말차 한 잔이 포함됩니다. 프라이빗 체험은 플라워 티하우스 1인 ¥8,000~¥10,000, 료안지 근처 가든 티하우스 ¥15,000~¥18,000입니다. 기모노는 카멜리아에서 ¥6,000이 추가되고, 마이코야는 날짜별 가격에 포함되어 있습니다.
          </p>
          <p className={styles.bodyText}>
            클룩의 기온 다도 체험도 날짜별 가격입니다. <K href={gionKimonoTea}>기온 오리즈루야 기모노 다도</K>는 최대 10명이 1.5~2시간 동안 참가하고,{" "}
            <K href={gionChairTea}>기온에서 의자에 앉아 즐기는 다도 체험(1시간)</K>은 무릎을 꿇기 어려운 분에게 맞으며,{" "}
            <K href={kinkakujiTea}>금각사 근처 다도 체험</K>은 우라센케 강사와 함께 45분~1시간 진행됩니다.
          </p>
        </section>

        <KlookTripPrep
          label="같은 날 함께 예약"
          heading="교토 다도 체험과 함께 무엇을 예약하면 좋을까요?"
          intro="다도 체험을 예약하고, 기모노가 포함되지 않았다면 기모노 대여도 예약하세요. 남은 관광 일정도 함께 준비하면 됩니다. 클룩 가격은 날짜에 따라 달라지니 상품 페이지에서 이용 날짜의 가격을 확인하세요."
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>교토 또는 우지</span>
          <h2 className={styles.sectionTitle}>교토와 우지, 어느 말차 체험이 좋을까요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            사찰 사이를 걷다가 마치야에서 다도를 하려면 교토, 차 자체에 대해 알아보고 싶다면 우지를 추천합니다. 우지는 교토역에서 JR 나라선 쾌속으로 약 16분이며, 그곳의 가게는 차를 재배하고 블렌딩하는 회사들입니다. 우지행 JR
            나라선은{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass">JR 간사이 패스</Link> 이용 구역 안이라, 같은 날 나라까지
            JR로 간다면 패스로 함께 다닐 수 있습니다.
          </p>
          <SimpleTable
            head={["", "교토 시내(히가시야마, 기온, 북서쪽)", "우지"]}
            rows={[
              ["가는 방법", "사찰 사이를 버스나 도보로 이동", "JR 나라선 쾌속, 교토역에서 약 16분"],
              ["하는 것", "다도 시연을 본 뒤 직접 말차 타기", "다이호안에서 차 한 잔, 말차 타기, 또는 맷돌로 말차 갈기"],
              ["가격", "카멜리아 그룹 체험 ¥4,000~¥5,000, 마이코야는 날짜별", "¥1,500(다이호안 우스차), ¥2,200(후쿠주엔 맷돌 체험), ¥3,600(다이호안 말차 타기)"],
              ["기모노", "마이코야는 포함, 카멜리아 플라워는 +¥6,000", "제공하지 않음"],
              ["함께 가기 좋은 곳", "기요미즈데라, 기온, 금각사", "뵤도인과 우지강"],
              ["휴무", "매일 운영(캘린더 확인)", "다이호안: 12월 21일~1월 9일"],
            ]}
          />
          <p className={styles.bodyText} style={note}>
            우지 가격은 {ext(TAIHOAN_URL, "kyoto-uji-kankou.or.jp")}와 {ext(FUKUJUEN_URL, "experience.fukujuen.com")} 기준이며, 확인일은 {CHECKED}입니다. 가이드와 함께 우지에 간다면{" "}
            <K href={ujiWalk}>다이호안 다도가 포함된 우지 워킹 투어</K>나{" "}
            <K href={ujiFromOsaka}>우지 다도가 포함된 오사카 출발 당일 투어</K>가 있습니다. 우지에서 보내는 하루 전체는{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en">교토 3일 일정(영어)</Link>에 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>기모노</span>
          <h2 className={styles.sectionTitle}>기모노를 입어야 하나요?</h2>
          <p className={styles.bodyText}>
            입지 않아도 됩니다. 다다미에서는 신발을 벗으므로 양말을 신고 앉기 편한 옷을 입으면 되며, 다도 체험에 필요한 복장 조건은 이것뿐입니다. 기모노 다도를 원한다면 기모노를 기준으로 다실을 고르세요. 마이코야는 기모노가 포함되고 18:00까지 입을 수 있으므로, 오전 시간대 체험을 예약하면 오후에 기모노를 입고 기온과 기요미즈데라를 걸을 수 있습니다. 카멜리아 플라워 티하우스는 ¥6,000에 하루 종일 기모노를 추가할 수 있으며, 다도 1시간 전에 옆 스튜디오에서 착용합니다. 임산부에게는 기모노 착용 서비스를 제공하지 않아 하오리 세트를 대신 제공합니다. 가든 티하우스와 우지의 다실은 기모노를 제공하지 않으니 먼저 대여하세요.{" "}
            <Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en">교토 기모노 대여(영어)</Link> 가이드에서 가게와 반납 시간을 비교했고,{" "}
            <Link href="/guides/attractions/kimono-rental-japan" hrefLang="en">일본 기모노 대여(영어)</Link> 가이드에서는 다도를 다른 도시에서 한다면 교토와 도쿄, 가마쿠라, 오사카, 가나자와를 비교했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              기온 기모노 대여 →
            </KlookLink>
            <KlookLink href={kiyomizuKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              기요미즈 기모노 대여 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>아이</span>
          <h2 className={styles.sectionTitle}>아이도 교토 다도 체험에 참가할 수 있나요?</h2>
          <p className={styles.bodyText}>
            예, 각 체험 시설의 최소 참가 연령을 충족하면 됩니다. 카멜리아의 그룹 다도 체험은 6세부터(¥2,500, 성수기 ¥3,000), 프라이빗 체험은 4세부터이며, 마이코야의 기모노 다도 체험은 7세 이상입니다. 카멜리아 플라워 티하우스는 3세 이하 어린이는 참가할 수 없으며, 영유아를 동반한 가족은 먼저 연락해 달라고 안내합니다. 어린아이와 함께라면 다른 참가자의 다도를 방해할 일이 없는 프라이빗 체험이 편합니다. 45분짜리 체험이 짧은 편이고, 90분 기모노 다도 체험은 어린아이에게 긴 시간입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>교토 다도 체험은 언제 예약이 마감되며, 취소가 가능한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            다실은 작고, 바쁜 달은 카멜리아가 더 높은 요금을 받는 3월, 4월, 10월, 11월, 연말연시 연휴입니다. 그 밖의 달에는 며칠 전, 이 기간에는 더 일찍 예약하세요. 이곳들은 예약 없이 바로 참가할 수 있는 다도가 없고, 환불이 가능한 기간은 체험일 며칠 전까지입니다.
          </p>
          <SimpleTable
            head={["장소", "예약 방법", "취소", "예약 시 참고 사항"]}
            rows={bookRows.map((r) => [r.place, r.how, r.cancel, r.fills])}
          />
          <p className={styles.bodyText} style={note}>
            카멜리아의 규정은 {ext(CAMELLIA_CANCEL_URL, "tea-kyoto.com/cancellation-policy")}, 마이코야는 위에 링크한 예약 페이지, 다이호안의 휴무일은 공식 홈페이지 기준이며, 확인일은 모두 {CHECKED}입니다. 일정을 급하게 바꿀 수 있는 예약을 원한다면 결제 전에 클룩 상품 페이지의 취소 규정을 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              기온 기모노 다도 →
            </KlookLink>
            <KlookLink href={tastingTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              교토 시음·말차 타기 체험 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>남은 하루</span>
          <h2 className={styles.sectionTitle}>교토 다도 체험과 함께하기 좋은 일정은?</h2>
          <p className={styles.bodyText}>
            니넨자카나 기온의 다도 체험은 오전의 기요미즈데라와 해 질 녘 기온 사이에 들어가며,{" "}
            <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en">교토 2일 일정(영어)</Link>의 1일 차 코스입니다. 같은 거리의 저녁에는{" "}
            <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en">기온 야간 워킹 투어(영어)</Link>나{" "}
            <Link href="/guides/attractions/kyoto-maiko-dinner" hrefLang="en">마이코 디너(영어)</Link>가 있습니다. 가든 티하우스는 료안지에서 1분 거리이므로 금각사를 방문하는 날 일정에 추가하세요. 가이드와 함께 하루를 보내려면{" "}
            <K href={kyotoDayTour}>교토 당일 투어</K>가 교토역에서 출발해 후시미 이나리, 아라시야마, 기요미즈데라를 둘러봅니다.
          </p>
        </section>

        <BookingEsimCard lead="다실 예약 확인서, 니넨자카 골목, 우지행 열차까지, 출발 전에 모바일 데이터를 준비하세요." />

        <KlookTourPicks
          heading="클룩의 교토·우지 다도 체험"
          intro="기모노를 입거나 의자에 앉는 기온 다도 체험, 시음과 말차 타기 체험, 우지의 다이호안, 다도가 포함된 오사카 출발 당일 투어입니다. 클룩 가격은 날짜에 따라 달라지니 상품 페이지에서 이용 날짜의 가격을 확인하세요."
          tours={tourPicks}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/ko/guides/attractions/tea-ceremony-japan", title: "도쿄 다도 체험 2026: 10곳 가격·시간 비교" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "일본 말차 체험: 우지, 교토, 도쿄 (영어)" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "교토 기모노 대여 2026: 8곳 가격과 교토역 (영어)" },
            { href: "/guides/attractions/gion-night-walking-tour", title: "기온 야간 워킹 투어 (영어)" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "교토 마이코 디너 (영어)" },
            { href: "/guides/attractions/kyoto-2-day-itinerary", title: "교토 2일 일정 (영어)" },
            { href: "/guides/attractions/kyoto-cooking-class", title: "교토 요리 교실 (영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>기온에서 다도, 그다음 교토의 남은 일정</h2>
            <p className={styles.ctaBannerDesc}>
              먼저 이용 날짜의 다실을 예약하고, 다실에 기모노가 없다면 기모노를 예약하세요.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={gionKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                기온 기모노 다도 보기 →
              </KlookLink>
              <KlookLink href={gionKimono} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                기온 기모노 대여 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
