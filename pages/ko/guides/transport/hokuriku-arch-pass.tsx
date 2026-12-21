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
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  hokurikuArchPass,
  kanazawaHotels,
  klookEsim,
  shinkansenTokyoKanazawa,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoTakayamaKanazawaDayTour,
  toyamaHotels,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HokurikuArchExtras from "../../../../components/HokurikuArchExtras";
import Stay22Map from "../../../../components/Stay22Map";
import Stay22Button from "../../../../components/Stay22Button";

// Korean edition of /guides/transport/hokuriku-arch-pass, as of 2026-12-05 (task jtk-20261205-TR01).
// Same sections, tables, FAQ (5) and Klook CTAs as the English page, in the same order. Every
// price, date and source is the English page's (JR West and JR East pass pages re-read 30 Nov
// 2026, JR East's 28 Jan and 1 Oct 2026 press releases, JR West e5489, HOKURIKU One-way and
// HARUKA One-way pages); nothing added and no first-hand claims.
// Title term: 호쿠리쿠 아치 패스 — JR West's Korean pass page (westjr.co.jp/travel-information/kr/
// tickets-passes/other/hokuriku-arch-pass/, title "호쿠리쿠 아치 패스 안내") and JR East's Korean
// page (jreast.co.jp/ko/multi/pass/hokurikuarch.html) both write the pass this way.
// Klook ad id: the spare list in data/klook-adids.json was empty on 5 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/hokuriku-arch-pass";
// 7 Dec 2026 (Rank R03): title = H1 (one string, as in the English edition), first paragraph and the
// Tokyo → Kanazawa → Kyoto → Osaka ¥21,480 row match the English page; Kurobe Gorge benefit (ended
// 30 Nov) and the eki-net ¥7,200 paragraph (sale window closed) removed; FAQ now price / coverage /
// worth it / vs JR Pass / where to buy. Official pages re-read on 7 Dec 2026.
// 21 Dec 2026 (jtk-20261221-R02): title starts with 호쿠리쿠 아치패스 2026 (the closed-up spelling the
// searches use; 2nd title change, 1st was 7 Dec) and answers "가격 인상 후에도 살 만한가". New, as on the
// zh-tw page: answer-first opening with the 14 Mar 2026 raise, the spellings 호쿠리쿠 아치 패스 / JR
// 호쿠리쿠 아치패스, entry-airport table (Narita / KIX / Komatsu, fares from the break-even table),
// Tsuruga change table (JR West press PDF 별지3 re-read 21 Dec), Stay22 + Klook hotels under the
// break-even table, breadcrumb = 일본 철도 패스 / 호쿠리쿠 아치패스 2026.
const TITLE = "호쿠리쿠 아치패스 2026: ¥35,000 인상 후에도 살 만할까";
const H1 = TITLE;
const DESC =
  "호쿠리쿠 아치패스(JR 호쿠리쿠 아치 패스)는 2026년 3월 14일부터 성인 ¥35,000(종전 ¥30,000), 연속 7일. 도쿄–가나자와–오사카 편도는 개별 ¥21,480이 더 싸고 왕복·장거리 추가 시 이득.";
const TODAY_ISO = "2026-12-21";
const TSURUGA_URL = "https://www.westjr.co.jp/global/kr/howto/tsuruga_change/";
const TSURUGA_PRESS_URL = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";
const WEST_KR_URL = "https://www.westjr.co.jp/travel-information/kr/tickets-passes/other/hokuriku-arch-pass/";
const E5489_URL = "https://tickets.jr-odekake.net/shohindb/view/consumer/tokutoku/detail.html?shnId=125000391";
const HOKURIKU_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const HARUKA_ONEWAY_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const PRESS_CHECKED_ISO = "2026-11-30";

const CHECKED = dateLabel("2026-11-04", LOCALE);
const RECHECKED_ISO = "2026-12-14";
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);
const WEST_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const WEST_ETICKET_URL = "https://www.westjr.co.jp/global/en/howto/guide/emco/";
const EAST_JAN_PRESS_URL = "https://www.jreast.co.jp/e/press/pdf/0128_pass_en.pdf";
const EAST_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const EAST_TERMS_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch_terms.html";
const EAST_PRESS_URL = "https://www.jreast.co.jp/press/2026/20261001_ho02.pdf";
const NEX_CHECKED = dateLabel("2026-10-30", LOCALE);
const MONORAIL_CHECKED = dateLabel("2026-10-25", LOCALE);
const JR_PASS_CHECKED = dateLabel("2026-10-30", LOCALE);
const EAST_CHECKED = dateLabel("2026-11-03", LOCALE);

const ADULT = "¥35,000";
const CHILD = "¥17,500";

const PASS_URL = klookFor(hokurikuArchPass.url, LOCALE);
const SHINKANSEN_URL = klookFor(shinkansenTokyoKanazawa.url, LOCALE);
const DAY_TOUR_URL = klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE);
const KANAZAWA_HOTELS_URL = klookFor(kanazawaHotels.url, LOCALE);
const TOYAMA_HOTELS_URL = klookFor(toyamaHotels.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const ESIM_LABEL = "클룩 eSIM 가격 보기 →";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const textLink = { color: "var(--text)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 표 1: 가격, 구매처, 이용 자격. 첫 줄이 요약입니다. */
const priceRows = [
  {
    item: "요약",
    value: `${ADULT} / ${CHILD}`,
    note: "성인 / 어린이, 7일권. 온라인, 해외 여행사, 일본 국내 등 구매처와 관계없이 가격은 같습니다. 2026년 3월 14일 판매분부터 ¥30,000 / ¥15,000에서 올랐습니다. JR 서일본은 교환일이나 이용일이 아니라 구매일 기준으로 가격을 정합니다.",
  },
  {
    item: "2026년 3월 14일 이전",
    value: "¥30,000 / ¥15,000",
    note: "JR 동일본의 2026년 1월 28일 보도자료에 나온 예전 성인 / 어린이 가격입니다. 같은 보도자료에서 이용 범위를 수도권, 주오선, 오이토선까지 넓힌다고 발표했습니다.",
  },
  {
    item: "해외 여행사(교환권 또는 E-TICKET)",
    value: ADULT,
    note: "JR 서일본과 JR 동일본이 안내하는 구매처입니다. 발행일로부터 3개월 이내에 일본에서 여권을 제시하고 패스로 교환해야 합니다. 클룩은 이 방식으로 판매합니다.",
  },
  {
    item: "JR-WEST Online Train Reservation",
    value: ADULT,
    note: "이용일 1개월 전 일본 시간 10:00부터 예매가 시작됩니다. 신용카드만 사용할 수 있고, 가상 카드와 카드 번호가 표시되지 않은 카드는 사용할 수 없습니다.",
  },
  {
    item: "JR-EAST Train Reservation",
    value: ADULT,
    note: "JR 동일본의 온라인 판매처입니다. 일본에서 여권 원본을 보여 주고 수령하며, 사본은 인정되지 않습니다.",
  },
  {
    item: "일본 국내 여행사",
    value: ADULT,
    note: "JR 서일본이 안내하는 구매처로, 이용 시작일 1개월 전까지 판매합니다.",
  },
  {
    item: "성인(12세 이상)",
    value: ADULT,
    note: `7일권. JR 서일본과 JR 동일본 모두 이 요금을 안내하고 있습니다. ¥30,000이나 ¥25,500으로 안내된 페이지는 이전 요금 정보입니다. ${CHECKED} 확인.`,
  },
  {
    item: "어린이(6~11세)",
    value: CHILD,
    note: "성인 가격의 정확히 절반입니다. 나이는 교환권 발행일 또는 패스 구매일 기준입니다.",
  },
  {
    item: "유아(1~5세)",
    value: "무료, 2명까지",
    note: "성인 또는 어린이 패스 소지자 1명당 2명까지입니다. 3번째 유아, 혼자 지정석을 쓰는 유아, 혼자 여행하는 유아는 어린이 패스가 필요합니다.",
  },
  {
    item: "이용 기간",
    value: "연속 7일",
    note: "일본 시간으로 첫날 00:00부터 마지막 날 24:00까지입니다. 판매되는 패스는 7일권 한 종류뿐이며, 열차가 지연되어도 기간은 늘어나지 않습니다.",
  },
  {
    item: "이용 자격",
    value: "단기 체류",
    note: "외국 정부가 발행한 여권과 ‘단기 체류’ 체류 자격이 필요합니다. 해외 영주권이 있어도 일본 국적자는 이용할 수 없습니다.",
  },
];

/** 표 2: 이용 범위. */
const coverageRows = [
  {
    service: "요약",
    allowed: "도쿄 → 가나자와 → 오사카",
    note: "쓰루가까지 호쿠리쿠 신칸센, 교토와 오사카까지 선더버드, 간사이 공항까지 하루카, 나리타까지 N'EX, 하네다까지 도쿄 모노레일을 이용할 수 있습니다. 도카이도 신칸센(노조미, 히카리, 고다마)과 산요 신칸센은 이용할 수 없습니다.",
  },
  {
    service: "도쿄 지역 JR 동일본 노선, 주오선, 오이토선",
    allowed: "✓ 2026년 3월 14일 추가",
    note: "JR 동일본의 2026년 1월 28일 보도자료에 따라 2026년 3월 14일부터 유효한 패스의 이용 범위에 이 노선들이 추가되었습니다. 정확한 이용 가능 구간은 JR 서일본과 JR 동일본의 노선도에서 확인하세요.",
  },
  {
    service: "호쿠리쿠 신칸센, 도쿄 ⇄ 쓰루가",
    allowed: "✓ 이용 가능",
    note: "가루이자와, 나가노, 도야마, 가나자와를 지나는 이 패스의 중심 노선입니다. 타기 전에 좌석을 예매하세요. 가가야키는 전 좌석 지정석으로 자유석 객차가 없습니다.",
  },
  {
    service: "특급 선더버드",
    allowed: "✓ 이용 가능",
    note: "JR 서일본이 명시한 열차입니다. 쓰루가에서 교토와 오사카까지 운행하며, 지정석은 타기 전에 예매해야 합니다.",
  },
  {
    service: "특급 하루카(간사이 공항)",
    allowed: "✓ 이용 가능",
    note: "JR 서일본이 명시한 열차입니다. 그래서 간사이 공항에서 출국하는 일정과 잘 맞습니다.",
  },
  {
    service: "나리타 익스프레스",
    allowed: "✓ 이용 가능",
    note: "JR 동일본의 이용 조건에 패스 소지자의 N'EX 탑승 규정이 있고, 클룩 상품 페이지에도 나와 있습니다. JR 서일본 페이지에는 언급이 없습니다. 예매하지 않았다면 빈자리에 앉을 수 있습니다.",
  },
  {
    service: "도쿄 모노레일",
    allowed: "✓ 이용 가능",
    note: "JR 서일본이 명시한 노선으로, 하네다와 연결됩니다.",
  },
  {
    service: "JR 서일본, JR 동일본의 신쾌속, 쾌속, 보통 열차",
    allowed: "✓ 노선도 범위 안",
    note: "JR 서일본은 도야마, 이시카와, 후쿠이, 시가, 교토, 나라를 이용 가능한 여행지로 안내하고 있으며, 정확한 이용 가능 구간은 노선도에서 확인할 수 있습니다. 고베와 히메지를 포함해 그 밖의 지역은 노선도로 확인하세요.",
  },
  {
    service: "IR 이시카와 철도, 아이노카제 도야마 철도, 하피라인 후쿠이",
    allowed: "◐ 지정 구간만",
    note: "가나자와–쓰바타(IR 이시카와 철도), 도야마–다카오카(아이노카제 도야마 철도), 에치젠하나도–후쿠이(하피라인 후쿠이)를 처음부터 끝까지 타는 경우만 유효합니다. 중간역에서 하차하면 패스가 적용되지 않습니다.",
  },
  {
    service: "도카이도 신칸센, 도쿄 ⇄ 신오사카",
    allowed: "✗ 이용 불가",
    note: "이 패스를 선택할 때 가장 유의해야 할 이용 불가 노선입니다. 도쿄–오사카 간 이동에 가장 많이 이용되는 열차를 탈 수 없습니다.",
  },
  {
    service: "산요 신칸센, 신오사카 ⇄ 하카타",
    allowed: "✗ 이용 불가",
    note: "그래서 히로시마와 후쿠오카는 갈 수 없습니다. 해당 지역으로 이동하려면 JR 서일본의 다른 패스나 JR 패스를 이용하세요.",
  },
  {
    service: "하야부사, 고마치",
    allowed: "✗ 별도 승차권",
    note: "이용 범위 안의 도호쿠, 야마가타 신칸센 구간이라도 특급권을 따로 사야 합니다.",
  },
  {
    service: "그린카, 그란클래스, 침대차",
    allowed: "✗ 추가 요금",
    note: "그린카와 그란클래스는 별도 승차권이 필요하고, 침대차는 이용할 수 없습니다.",
  },
];

/** 표 3: 운영사가 공개한 요금만. 성인 1명, 평상시. */
const fareRows = [
  {
    journey: "나리타 공항 → 도쿄, N'EX",
    fare: "¥3,140",
    source: `JR 동일본, ${NEX_CHECKED} 확인`,
    note: "N'EX 왕복 승차권은 ¥5,200입니다.",
  },
  {
    journey: "하네다 ⇄ 하마마쓰초, 도쿄 모노레일",
    fare: "¥520",
    source: `도쿄 모노레일, ${MONORAIL_CHECKED} 확인`,
    note: "도쿄에서 출발할 때 더 저렴한 방법입니다.",
  },
  {
    journey: "도쿄 → 가나자와, 일반실 지정석",
    fare: "¥14,400",
    source: `JR 서일본 e5489 신칸센 e티켓, ${RECHECKED} 확인`,
    note: "2026년 3월 14일 이후 구매분의 평상시 요금입니다. JR 서일본은 성수기, 혼잡기, 비수기 요금이 다르다고 안내합니다. 쓰루가까지는 ¥16,380입니다.",
  },
  {
    journey: "가나자와 ⇄ 나가노, 일반실 지정석",
    fare: "¥8,970",
    source: `JR 서일본 e5489 신칸센 e티켓, ${RECHECKED} 확인`,
    note: "평상시 요금. 아래의 왕복 추가 일정에만 사용했습니다.",
  },
  {
    journey: "가나자와 → 교토, HOKURIKU One-way Ticket",
    fare: "¥6,500",
    source: `JR 서일본, ${RECHECKED} 확인`,
    note: "쓰루가까지의 신칸센과 선더버드를 함께 이용하는 외국인 여행자용 할인 승차권입니다. 오사카까지는 ¥8,000입니다. JR 서일본 페이지에는 2025년 2월 기준 가격으로 나와 있습니다. 정규 요금은 싣지 않았습니다.",
  },
  {
    journey: "교토 → 오사카(또는 신오사카), JR",
    fare: "¥580",
    source: `JR 서일본 운임표(보도자료 PDF), ${dateLabel("2026-11-27", LOCALE)} 확인`,
    note: "2025년 4월 1일부터 적용된 JR 서일본의 특정 운임으로, 오사카와 신오사카 모두 같은 요금입니다.",
  },
  {
    journey: "오사카 → 간사이 공항, HARUKA One-way Ticket",
    fare: "¥1,900",
    source: `JR 서일본, ${RECHECKED} 확인`,
    note: "외국인 여행자용 할인 승차권으로, 교토에서는 ¥2,700입니다. JR 서일본 페이지에는 2026년 11월 1일 판매분부터 가격이 바뀌었다고 나와 있으며, 이 금액이 실려 있습니다.",
  },
  {
    journey: "신오사카 → 도쿄, 노조미 지정석",
    fare: "¥14,720",
    source: `JR 도카이 / JR 서일본, ${dateLabel("2026-11-21", LOCALE)} 확인`,
    note: "역 매표소 가격입니다. 도카이도 신칸센은 아치 패스로 탈 수 없으므로, 도쿄로 돌아오는 일정은 패스 구매 비용과 별도로 이 요금을 지불해야 합니다. 도쿄로 돌아오는 일정에만 사용했습니다.",
  },
];

const ARCH = 35000;
const JRP = 50000;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
/** 아치 패스 판정(extra = 패스 외에 따로 사야 하는 승차권). */
const archVerdict = (singles: number, extra = 0) => {
  const cost = ARCH + extra;
  return cost < singles ? `✓ ${yen(singles - cost)} 절약` : cost === singles ? "◐ 같음" : `✗ ${yen(cost - singles)} 더 비쌈`;
};
const jrpVerdict = (singles: number) =>
  JRP < singles ? `✓ ${yen(singles - JRP)} 절약` : `✗ ${yen(JRP - singles)} 더 비쌈`;

/** 표 4: ¥35,000 아치 패스, ¥50,000 JR 패스와 비교. 첫 줄이 요약입니다. */
const scenarioRows = [
  {
    plan: "요약: 일반적인 도쿄 → 가나자와 → 교토 → 오사카 여행",
    sum: "아래 일정 중 긴 왕복 추가 일정이 없는 모든 경우",
    total: "¥21,480~¥36,200",
    arch: "✗ 개별 승차권 구매",
    jrp: "✗ 개별 승차권 구매",
  },
  {
    plan: "도쿄 → 가나자와 → 교토 → 오사카만 이동",
    sum: "¥14,400 + ¥6,500 + ¥580",
    total: yen(21480),
    arch: archVerdict(21480),
    jrp: jrpVerdict(21480),
  },
  {
    plan: "도쿄 → 가나자와 → 교토 → 오사카 → 간사이 공항(도쿄 지역 공항 열차 미이용)",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥1,900",
    total: yen(23380),
    arch: archVerdict(23380),
    jrp: jrpVerdict(23380),
  },
  {
    plan: "같은 경로, 나리타 도착 후 N'EX 이용",
    sum: "¥3,140 + ¥23,380",
    total: yen(26520),
    arch: archVerdict(26520),
    jrp: jrpVerdict(26520),
  },
  {
    plan: "순환: 도쿄 → 가나자와 → 교토 → 신오사카 → 도쿄(노조미로 귀환)",
    sum: "¥14,400 + ¥6,500 + ¥580 + ¥14,720",
    total: yen(36200),
    arch: `${archVerdict(36200, 14720)}(노조미는 별도)`,
    jrp: jrpVerdict(36200),
  },
  {
    plan: "나리타 도착, 도쿄 → 가나자와 왕복, 나리타 출국",
    sum: "¥5,200 + ¥14,400 + ¥14,400",
    total: yen(34000),
    arch: archVerdict(34000),
    jrp: jrpVerdict(34000),
  },
  {
    plan: "JR 동일본의 예시: 나리타 → 가나자와 → 나가노 → 나리타",
    sum: "JR 동일본이 제시한 금액 \"약 38,000엔\"",
    total: "약 ¥38,000",
    arch: "✓ 약 ¥3,000 절약",
    jrp: "✗ 약 ¥12,000 더 비쌈",
  },
  {
    plan: "나리타 도착, 가나자와 → 교토 → 오사카 → 간사이 공항, 가나자와 ⇄ 나가노 왕복 추가",
    sum: "¥26,520 + ¥8,970 + ¥8,970",
    total: yen(44460),
    arch: archVerdict(44460),
    jrp: jrpVerdict(44460),
  },
];

/** 종전 가격 ¥30,000일 때의 판정(인상 전후 비교용). */
const OLD_ARCH = 30000;
const oldVerdict = (singles: number) =>
  OLD_ARCH < singles ? `✓ ${yen(singles - OLD_ARCH)} 절약` : `✗ ${yen(OLD_ARCH - singles)} 더 비쌈`;

/** 입국 공항별: 요금은 모두 아래 손익 표의 값. 첫 줄이 결론. */
const entryRows = [
  {
    entry: "결론",
    route: "\"호쿠리쿠 경유 왕복\"이나 \"장거리 이동 추가\"가 있어야 본전",
    total: "—",
    now: "호쿠리쿠 경유 편도 ✗, 왕복·장거리 추가 ✓",
    old: "종전 가격이면 도쿄 ⇄ 가나자와 왕복만으로 이득",
  },
  {
    entry: "나리타 입국 → 간사이 출국(또는 반대)",
    route: "나리타 → 도쿄 → 가나자와 → 교토 → 오사카 → 간사이 공항",
    total: yen(26520),
    now: archVerdict(26520),
    old: oldVerdict(26520),
  },
  {
    entry: "나리타 입출국",
    route: "나리타 → 도쿄 ⇄ 가나자와 왕복 → 나리타",
    total: yen(34000),
    now: archVerdict(34000),
    old: oldVerdict(34000),
  },
  {
    entry: "나리타 입국 → 간사이 출국 + 가나자와 ⇄ 나가노 왕복",
    route: "위 첫 번째 경로 + 가나자와 ⇄ 나가노 왕복",
    total: yen(44460),
    now: archVerdict(44460),
    old: oldVerdict(44460),
  },
  {
    entry: "고마쓰 공항 입출국",
    route: "가나자와 ⇄ 도쿄 왕복(고마쓰 공항 버스는 패스 범위 밖)",
    total: yen(28800),
    now: archVerdict(28800),
    old: oldVerdict(28800),
  },
];

/** 쓰루가 환승: JR 서일본 보도자료(별지 3)와 시각표. 첫 줄이 결론. */
const tsurugaRows = [
  {
    item: "결론",
    value: "표준 환승 시간 8분",
    note: "호쿠리쿠 신칸센과 선더버드는 쓰루가역 안에서 2층 환승 개찰구를 거쳐 위아래 층으로 갈아탑니다.",
  },
  {
    item: "승강장 위치",
    value: "신칸센 3층 → 선더버드 1층",
    note: "3층 신칸센 승강장과 1층 재래선 특급 승강장 사이에 2층 콘코스와 환승 개찰구(자동 개찰기 19대)가 있습니다. 3층–2층 엘리베이터 2대·에스컬레이터 14대, 2층–1층 엘리베이터 2대·에스컬레이터 8대.",
  },
  {
    item: "환승 개찰구",
    value: "종이 티켓은 모두 겹쳐서 투입",
    note: "JR 서일본 안내에 따르면 종이 티켓은 모두 겹쳐서 자동 개찰기에 넣고, 4장 이상이면 직원이 있는 통로를 이용합니다. 차내에서 승무원에게 산 티켓은 자동 개찰기를 통과할 수 없습니다.",
  },
  {
    item: "가나자와 ⇄ 쓰루가(호쿠리쿠 신칸센)",
    value: "49분",
    note: "가가야키 502호(쓰루가 06:12 → 가나자와 07:03).",
  },
  {
    item: "쓰루가 → 교토(선더버드)",
    value: "59분",
    note: "선더버드 10호(쓰루가 09:07 → 교토 10:06, 평일).",
  },
  {
    item: "쓰루가 → 오사카(선더버드)",
    value: "1시간 26분",
    note: "같은 열차로 신오사카 10:29(1시간 22분), 오사카 10:33.",
  },
  {
    item: "가나자와 → 오사카 합계(참고)",
    value: "약 2시간 23분",
    note: "위 49분 + 환승 8분 + 1시간 26분을 더한 값이며, 실제로는 열차 연결에 따라 달라집니다.",
  },
];

/** 판단 요약. */
const worthRows = [
  {
    plan: "도쿄에서 가나자와를 거쳐 간사이까지 편도로 이동",
    verdict: "✗ 개별 승차권",
    why: "운영사 요금으로 도쿄 → 가나자와 → 교토 → 오사카는 개별 승차권 ¥21,480, 간사이 공항까지 ¥23,380, 나리타에서 출발하면 ¥26,520이고 패스는 ¥35,000입니다. 가나자와–교토 구간의 외국인 할인 승차권 덕분에 개별 승차권 합계가 낮으며, 정규 요금으로 계산해도 ¥8,480 차이를 메우기는 어렵습니다.",
  },
  {
    plan: "위 경로에 호쿠리쿠 신칸센 왕복 일정 추가",
    verdict: "✓ 더 저렴할 수 있음",
    why: "장거리 열차 이동을 일정에 추가해야 차이가 줄어듭니다. 가나자와 ⇄ 나가노 왕복을 한 번 추가하면 패스가 ¥8,480 더 비싼 상황에서 ¥9,460 더 저렴한 상황으로 바뀝니다.",
  },
  {
    plan: "오사카에서 도쿄로 돌아오는 순환 일정",
    verdict: "✗ 개별 승차권",
    why: "도쿄로 돌아오는 도카이도 신칸센은 패스로 탈 수 없어 노조미 요금(¥14,720)을 따로 내야 합니다. 개별 승차권은 ¥36,200, 패스와 노조미를 합치면 ¥49,720입니다.",
  },
  {
    plan: "나리타 도착, 도쿄 ⇄ 가나자와 왕복",
    verdict: "◐ 비슷함",
    why: "평상시 요금으로 ¥34,000입니다. 한 구간만 더 타거나, JR 서일본이 요금을 다르게 정하는 혼잡기에 이용하면 패스가 더 저렴해질 수 있습니다. 성수기 요금은 싣지 않았습니다.",
  },
  {
    plan: "구간마다 승차권을 사고 싶지 않은 경우",
    verdict: "◐ 선택 사항",
    why: "추가 비용을 내면 패스 하나로 일주일 동안 열차를 이용하고 좌석을 예매할 수 있으며, 이용할 열차를 자유롭게 바꿀 수 있습니다. 이러한 편리함을 위해 추가 비용을 낸다는 점을 알고 구매한다면 충분히 타당한 선택입니다.",
  },
  {
    plan: "도쿄에서 오사카까지 빠르게 이동",
    verdict: "✗ 맞지 않는 패스",
    why: "도카이도 신칸센은 이용할 수 없습니다. 노조미 지정석 편도는 역 매표소에서 ¥14,720으로, 패스보다 훨씬 저렴합니다.",
  },
  {
    plan: "히로시마, 하코네, 후쿠오카도 JR로 가는 경우",
    verdict: "✗ 범위가 좁음",
    why: "산요 신칸센은 이용할 수 없으므로 신오사카 서쪽으로 신칸센을 타려면 별도 승차권이나 전국 JR 패스가 필요합니다.",
  },
];

/**
 * 특전: JR 동일본 2026년 10월 1일 보도자료. 아치 패스를 보여 주면 도야마, 이시카와, 후쿠이의
 * 시설에서 받을 수 있으며, 따로 적지 않은 경우 2026년 10월 1일~2027년 5월 5일까지. 일부만 실었습니다.
 */
const benefitRows = [
  {
    place: "특전 내용",
    perk: "패스를 보여 주면 할인과 기념품",
    detail: "도야마, 이시카와, 후쿠이의 박물관, 상점, 관광지 수십 곳, 2026년 10월 1일~2027년 5월 5일. 별도로 승차권을 살 필요는 없습니다. 시설에 따라 기간이 바뀔 수 있습니다.",
  },
  {
    place: "가나자와 유와쿠 에도무라, 유메지관(가나자와)",
    perk: "¥310 → ¥260",
    detail: "각 시설의 일반 입장료.",
  },
  {
    place: "노토지마 수족관(이시카와)",
    perk: "¥1,890 → ¥1,690",
    detail: "일반 입장료.",
  },
  {
    place: "이시카와 동물원",
    perk: "¥840 → ¥740",
    detail: "입장료.",
  },
  {
    place: "쓰루가 붉은 벽돌 창고 디오라마(후쿠이)",
    perk: "20% 할인, ¥400 → ¥320",
    detail: "기념품도 받을 수 있습니다. 패스 1장당 1명. 쓰루가는 선더버드로 갈아타는 역입니다.",
  },
  {
    place: "도진보 타워(후쿠이)",
    perk: "10% 할인",
    detail: "전망대, 할인 전 성인 ¥500.",
  },
  {
    place: "도야마현 미술관",
    perk: "단체 요금",
    detail: "소장품전 입장료. 외부 위원회가 주최하는 전시는 제외됩니다.",
  },
];

/** 표 5: 비슷한 패스와 비교. */
const passRows = [
  {
    pass: "호쿠리쿠 아치 패스",
    price: `${ADULT}(7일)`,
    covers: "호쿠리쿠 신칸센 도쿄–쓰루가, 선더버드, 하루카, N'EX, 도쿄 모노레일, 노선도 범위 안의 JR",
    missing: "도카이도, 산요 신칸센",
    pick: "도쿄에서 간사이까지 돌아서 가면서, 한 번 이동하는 것보다 더 많이 타는 일정",
  },
  {
    pass: "JAPAN RAIL PASS",
    price: "공식 사이트 ¥50,000, 해외 판매처 ¥53,000(7일)",
    covers: "호쿠리쿠, 도카이도 신칸센을 포함한 전국 JR",
    missing: "추가 요금 없이는 노조미, 미즈호 불가",
    pick: "도카이도나 산요 노선도 함께 타는 일주일",
  },
  {
    pass: "JR 동일본 패스",
    price: "¥35,000(5일), ¥50,000(10일)",
    covers: "JR 동일본 노선, 호쿠리쿠 신칸센은 조에쓰묘코까지만",
    missing: "도야마, 가나자와, 간사이 전체",
    pick: "가나자와 대신 도호쿠, 니가타, 나가노에 가는 일정",
  },
];

const buySteps = [
  {
    title: "구매처 고르기",
    desc: `JR 서일본은 해외 여행사(교환권 또는 E-TICKET), JR-WEST Online Train Reservation, 일본 국내 여행사의 세 가지 구매 방법을 안내합니다. JR 동일본은 JR-EAST Train Reservation과 해외 여행사에서 판매합니다. 클룩은 해외 구매자용 패스를 판매합니다. ${CHECKED} 확인.`,
  },
  {
    title: "두 가지 기한 확인하기",
    desc: "교환권은 발행 후 3개월 안에 교환해야 합니다. JR-WEST Online은 이용일 1개월 전, 전월 같은 날 일본 시간 10:00부터 예매가 시작됩니다. 신용카드만 사용할 수 있으며 가상 카드와 카드 번호가 표시되지 않은 카드는 사용할 수 없습니다. 일본 국내 여행사는 이용 시작일 1개월 전까지 판매합니다.",
  },
  {
    title: "도착 후 여권 원본으로 패스 수령하기",
    desc: "교환권과 여권을 교환 장소에 가져가세요. 온라인으로 예매했다면 예약 번호, 4자리 ID, 결제한 카드, 여권을 가지고 발매기나 매표소에서 수령합니다. 발매기에서 수령하려면 IC 칩이 있는 여권이 필요합니다. 나리타, 하네다 제3터미널, 간사이 공항과 도쿄, 호쿠리쿠, 오사카의 주요 역에서 받을 수 있으며(아래 수령 장소 표), JR 동일본은 여권 사본을 인정하지 않습니다.",
  },
  {
    title: "이용 시작일 신중하게 정하기",
    desc: "교환권을 패스로 교환한 뒤에는 이용 시작일, 기간, 패스 종류를 바꿀 수 없습니다. 연속 7일이므로 도착 당일 바로 열차를 타는 경우가 아니라면 첫 장거리 열차를 타는 날을 시작일로 정하세요.",
  },
  {
    title: "열차마다 타기 전에 좌석 예매하기",
    desc: "발매기나 매표소에서, 온라인으로 샀다면 웹사이트에서 예매합니다. JR 서일본은 7번째 예매부터는 매표소를 이용하도록 안내합니다. 자유석 차량이 없는 가가야키를 먼저 예매하세요.",
  },
  {
    title: "결제 전에 환불 규정 확인하기",
    desc: "사용 전이면 JR 서일본은 판매 가격에서 10%(패스 1장당 최소 ¥220)를 뺀 금액을 환불합니다. 패스로 교환하지 않은 교환권은 구매한 여행사에서, 교환한 패스는 일본의 교환 장소에서만 환불받을 수 있습니다. 이용 첫날 이후에는 환불되지 않으며, 열차 지연이나 패스 분실을 이유로 한 환불·재발행도 되지 않습니다. 클룩의 취소 규정은 상품 페이지에서 확인하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026년 호쿠리쿠 아치패스(JR 호쿠리쿠 아치 패스) 가격은 얼마인가요?",
    a: `12세 이상 성인 ${ADULT}, 6~11세 어린이 ${CHILD}이며 연속 7일권 하나만 판매합니다. 2026년 3월 14일 판매분부터 ¥30,000과 ¥15,000에서 올랐고(성인 ¥5,000, 약 17% 인상), 같은 날부터 도쿄 지역의 JR 동일본 노선, 주오선, 오이토선이 이용 범위에 추가됐습니다. 해외 여행사, JR-WEST Online Train Reservation, JR-EAST Train Reservation, 일본 국내 여행사 어디서 사도 가격이 같고, 패스 소지자 1명당 1~5세 유아 2명까지 무료입니다. ${RECHECKED}에 westjr.co.jp와 jreast.co.jp에서 확인했습니다.`,
  },
  {
    q: "호쿠리쿠 아치 패스의 이용 범위는 어디까지인가요?",
    a: "도쿄–쓰루가의 호쿠리쿠 신칸센 지정석, 쓰루가에서 교토, 오사카까지 특급 선더버드, 간사이 공항행 하루카, 나리타 익스프레스, 하네다행 도쿄 모노레일, 노선도 범위 안의 JR 보통, 쾌속 열차를 탈 수 있습니다. 도카이도 신칸센과 산요 신칸센, 그린카와 그란클래스는 이용할 수 없고, 하야부사와 고마치는 별도 승차권이 필요합니다.",
  },
  {
    q: "호쿠리쿠 아치패스는 가격 인상 후에도 살 만한가요?",
    a: `7일 안에 호쿠리쿠를 거쳐 왕복하거나 긴 이동을 더할 때만 그렇습니다. 도쿄 → 가나자와 → 교토 → 오사카 편도는 개별 승차권 ¥21,480으로 ${ADULT} 패스보다 ¥13,520 저렴하고, 7일 안에 같은 길로 도쿄에 돌아오면 ¥42,960이 되어 패스가 ¥7,960 저렴합니다. 나리타 입출국의 도쿄 ⇄ 가나자와 왕복 ¥34,000은 종전 ¥30,000일 때 ¥4,000 이득이었지만 인상 후에는 ¥1,000 손해이고, 나리타 입국·간사이 출국에 가나자와 ⇄ 나가노 왕복을 더한 ¥44,460이면 여전히 ¥9,460 이득입니다. ${RECHECKED}에 JR 서일본 요금으로 확인했습니다.`,
  },
  {
    q: "쓰루가에서 선더버드로 갈아타는 데 얼마나 걸리나요?",
    a: "JR 서일본의 표준 환승 시간은 8분입니다. 신칸센 승강장은 3층, 선더버드 승강장은 1층이며 2층 환승 개찰구를 지나고, 종이 티켓은 모두 겹쳐서 개찰기에 넣습니다. 가나자와 ⇄ 쓰루가는 약 49분, 쓰루가 → 오사카는 약 1시간 26분입니다(2026년 12월 14일 시각표).",
  },
  {
    q: "호쿠리쿠 아치 패스는 어디서 사고 어디서 받나요?",
    a: "해외 여행사(클룩이 판매하는 교환권 또는 E-TICKET), JR-WEST Online Train Reservation, JR-EAST Train Reservation, 일본 국내 여행사에서 살 수 있습니다. 나리타 제1·제2·3터미널, 하네다 제3터미널, 간사이 공항, 도쿄역, 신주쿠역, 가나자와역, 교토역, 신오사카역, 오사카역 등 JR 서일본 목록의 장소에서 여권 원본으로 받습니다. 교환권은 발행 후 3개월 안에 교환해야 합니다.",
  },
];

const tours = [
  withKlookLocale(shirakawagoTakayamaKanazawaDayTour, LOCALE, {
    title: "가나자와 출발 시라카와고, 다카야마 1일 버스 투어",
    desc: "영어로 안내하는 자격증 소지 가이드가 동행하는 8~10시간 그룹 투어로, 가나자와 왕복 코스와 다카야마에서 끝나는 편도 코스 중 고를 수 있습니다",
  }),
  withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
    title: "가나자와 출발 시라카와고, 고카야마, 히다 다카야마 버스 투어",
    desc: "시라카와고와 다카야마 옛 거리에 더해 고카야마 마을까지 둘러보는 가나자와 출발 투어입니다",
  }),
  withKlookLocale(hokurikuArchPass, LOCALE, {
    title: "JR 호쿠리쿠 아치 패스(7일)",
    desc: "클룩에서 판매하는 도쿄–가나자와–간사이 패스. 연속 7일 동안 도쿄–쓰루가 구간의 호쿠리쿠 신칸센을 이용할 수 있으며, 도카이도 신칸센은 이용할 수 없습니다",
  }),
];

// 21 Dec 2026 (R02): Google showed "일본 여행 준비 가이드 / …" (the shared first crumb). This page's own
// trail starts at the rail-pass guide and ends with the title's lead term.
const trail: Crumb[] = [
  { href: "/ko/guides/transport/jr-pass-guide", label: "일본 철도 패스" },
  { label: "호쿠리쿠 아치패스 2026" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

export default function KoHokurikuArchPassPage({ updated }: { updated: PageUpdated }) {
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
            가나자와를 경유해 도쿄와 오사카를 잇는 JR 노선을 7일 동안 이용할 수 있는 패스입니다. 가격, 탈 수 있는 열차, 개별 승차권보다 저렴해지는 경우를 계산해 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${RECHECKED} 가격 확인`, "JR 서일본, JR 동일본 공식 수치", "개별 승차권과 비교 계산"].map((t) => (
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
                <p className={styles.verdictStatLabel}>성인</p>
                <p className={styles.verdictStatValue}>{ADULT}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>어린이(6~11세)</p>
                <p className={styles.verdictStatValue}>{CHILD}</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>이용 기간</p>
                <p className={styles.verdictStatValue}>연속 7일</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>도카이도 신칸센</p>
                <p className={styles.verdictStatValue}>이용 불가</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>호쿠리쿠 아치패스</strong>(호쿠리쿠 아치 패스·JR 호쿠리쿠 아치패스)의 2026년 가격은 성인 <strong>{ADULT}</strong>, 6~11세 어린이 <strong>{CHILD}</strong>, <strong>연속 7일</strong>이며, <strong>2026년 3월 14일</strong> 판매분부터 <strong>¥30,000에서 ¥35,000으로</strong> 올랐습니다(JR 서일본 한국어 페이지, {dateLabel(TODAY_ISO, LOCALE)} 재확인). 인상 후에는 도쿄 → 가나자와 → 교토 → 오사카 편도를 개별 승차권으로 사면 <strong>¥21,480</strong>이라 패스가 손해이고, 7일 안에 <strong>호쿠리쿠를 거쳐 왕복</strong>(¥42,960, ¥7,960 절약)하거나 나리타 입국·간사이 출국에 가나자와 ⇄ 나가노 왕복을 더할 때(¥44,460, ¥9,460 절약) 본전을 뽑습니다.
            </p>
            <p className={styles.verdictText}>
              이 패스는<strong>도쿄와 오사카 사이를 북쪽으로 돌아가는 패스</strong>로, <strong>도쿄에서 가나자와를 거쳐 쓰루가까지 호쿠리쿠 신칸센</strong>과 <strong>쓰루가에서 교토, 오사카까지 선더버드</strong>에 더해 나리타 익스프레스, 하네다행 도쿄 모노레일, 간사이 공항행 하루카를 탈 수 있으며, 도카이도 신칸센과 산요 신칸센은 이용할 수 없습니다.
            </p>
            <p className={styles.verdictText}>
              호쿠리쿠를 거쳐 도쿄와 오사카를 잇는 패스이며, 호쿠리쿠 지역 내에서만 이동한다면{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en">JR 호쿠리쿠 지역 패스(영어)</Link>(도야마, 이시카와, 후쿠이만)와{" "}
              <Link href="/ko/guides/transport/kansai-hokuriku-area-pass">간사이 호쿠리쿠 패스</Link>(간사이에서 가나자와, 도야마까지, 도쿄 제외)가 더 저렴한 JR 서일본 패스입니다. 7일 JR 패스(온라인 ¥50,000, 판매처 ¥53,000,{" "}
              <Link href="/ko/guides/transport/jr-pass-guide">JR 패스 가격 가이드</Link> 참고)보다 ¥15,000~¥18,000 저렴하고, 2027년 5월 5일까지는 도야마, 이시카와, 후쿠이 관광지에서 JR 동일본의 패스 소지자 할인도 받을 수 있습니다. {RECHECKED}에 JR 서일본과 JR 동일본 페이지에서 확인했습니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                클룩에서 호쿠리쿠 아치 패스 보기 →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ flex: "1 1 200px" }}>
                도쿄–가나자와 구간 승차권 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격 인상 후</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치패스, 가격 인상 후에도 살 만한가요? 입국 공항별 본전 조건</h2>
          <p className={styles.bodyText}>
            7일 안에 &quot;호쿠리쿠를 거친 왕복&quot;이나 &quot;긴 이동 추가&quot;가 있는지에 달려 있습니다. 성인 가격이 ¥30,000에서 {ADULT}으로 ¥5,000(약 17%) 올라, 종전에는 나리타 입출국으로 도쿄 ⇄ 가나자와를 왕복(¥34,000)하면 ¥4,000 이득이었지만 지금은 ¥1,000 손해입니다. 한국에서 출발할 때는 어느 공항으로 들어가고 나오느냐에 따라 경로가 정해지므로, 입국 공항별로 정리했습니다. 요금은 모두 아래 손익 표의 값입니다.
          </p>
          <Table head={["입출국 공항", "경로", "개별 승차권 합계", `현재 ${ADULT}`, "종전 ¥30,000"]}>
            {entryRows.map((row) => (
              <tr key={row.entry}>
                <td className={styles.tdProvider}>{row.entry}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.route}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.now}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.old}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {TODAY_ISO}(패스 가격과 인상일,{" "}
            <a href={WEST_KR_URL} target="_blank" rel="noopener noreferrer">{WEST_KR_URL}</a>; 종전 가격은{" "}
            <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">JR 동일본 2026년 1월 28일 보도자료</a>). 구간별 요금과 확인일은 아래 &quot;살 만할까&quot; 섹션에 있습니다. 반대 방향(간사이 입국, 나리타 출국)도 구간 요금은 같습니다. 고마쓰 공항과 고마쓰역·가나자와역을 잇는 공항버스는 JR이 아니므로 패스 범위가 아닙니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 호쿠리쿠 아치패스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>2026년 JR 호쿠리쿠 아치 패스 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            구매처와 관계없이 성인 {ADULT}, 어린이 {CHILD}이며 연속 7일 동안 이용할 수 있습니다. 2026년 3월 14일 이전 가격 ¥30,000보다 ¥5,000 올랐으며, JR 동일본은 1월 보도자료를 통해 같은 날부터 도쿄 지역, 주오선, 오이토선을 이용 범위에 추가한다고 밝혔습니다. 이용 기간과 요금은 한 가지뿐입니다. JR 서일본의 이용 조건에 따르면 가격은 구매일 기준이므로, 역에서 구매한다고 더 저렴해지는 것은 아니므로 일정이 확정되면 바로 구매하는 것이 좋습니다.
          </p>
          <Table head={["항목", "금액", "조건"]}>
            {priceRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {RECHECKED_ISO}. JR 서일본:{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>(가격은 2026년 1월 28일 기준으로 표시). JR 동일본:{" "}
            <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>. JR 동일본의{" "}
            <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">2026년 1월 28일 보도자료</a>에도 같은 ¥35,000, ¥17,500과 예전 가격 ¥30,000, ¥15,000이 나와 있습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 호쿠리쿠 아치 패스 보기(교환권) →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>함께 예약하면 좋은 상품입니다.</strong> 패스에는 열차 이용만 포함됩니다. 가나자와 숙소와 시라카와고 투어는 날짜에 따라 매진되며, 이동 중 좌석 예매에는 모바일 데이터가 필요합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              가나자와–시라카와고 1일 투어 →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              가나자와 호텔 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>이용 범위</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스로 무엇을 탈 수 있나요? 이용 범위와 노선</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            가나자와를 거쳐 도쿄에서 오사카까지 이동할 수 있으며, 양쪽 지역의 공항 연결 열차도 이용할 수 있습니다. 쓰루가까지 호쿠리쿠 신칸센, 교토와 오사카까지 선더버드, 간사이 공항까지 하루카, 도쿄에서는 N&apos;EX나 도쿄 모노레일을 탈 수 있습니다. 혼슈 북쪽을 아치 모양으로 지나는 경로로, 도쿄와 오사카, 간사이 공항이 양쪽 끝이고 가나자와가 가운데입니다. 이 경로보다 남쪽을 지나는 도카이도 신칸센은 이용할 수 없습니다.
          </p>
          <Table head={["노선", "패스 이용", "설명"]}>
            {coverageRows.map((row) => (
              <tr key={row.service}>
                <td className={styles.tdProvider}>{row.service}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.allowed}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {RECHECKED_ISO}. 이용 범위는 JR 서일본의 패스 페이지(
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">westjr.co.jp</a>), 나리타 익스프레스는 JR 동일본의 이용 조건(
            <a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">jreast.co.jp</a>), 2026년 3월 범위 확대는 JR 동일본의{" "}
            <a href={EAST_JAN_PRESS_URL} target="_blank" rel="noopener noreferrer">2026년 1월 28일 보도자료</a> 기준입니다. 패스의 정확한 이용 가능 구간은 JR 서일본의 노선도에 표시되어 있으므로, 이용 범위의 끝에 가까운 지역을 방문한다면 노선도를 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>살 만할까</span>
          <h2 className={styles.sectionTitle}>도쿄 → 가나자와 → 교토 → 오사카라면 호쿠리쿠 아치 패스는 살 만한가요?</h2>
          <p className={styles.bodyText}>
            이 경로를 편도로 한 번 이동하는 것 외에 열차를 더 이용하는 일정일 때만 그렇습니다. 도쿄 → 가나자와 → 교토 → 오사카는 개별 승차권으로 ¥21,480(간사이 공항까지 ¥23,380)이고 패스는 {ADULT}이며, ¥50,000인 7일 JR 패스도 일반적인 경로에서는 모두 더 비쌉니다. 아래 표는 철도 운영사가 공개한 요금만으로 대표적인 경로의 교통비를 합산한 것입니다. 그중 두 가지는 공개된 금액이 그것뿐이라 외국인 여행자용 할인 승차권 요금을 썼으므로, 정규 요금으로 계산하면 조금 더 높아집니다. 신칸센 성수기 요금은 계산에 반영하지 않았습니다. 도쿄, 나가노, 가나자와, 시라카와고, 교토, 오사카를 날짜별로 다니는 겨울 일정은{" "}
            <Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en">호쿠리쿠 겨울 여행 일정(영어)</Link>에서 5일 편도 여행으로 같은 계산을 했습니다.
          </p>
          <Table head={["구간(성인 1명, 편도)", "요금", "출처", "설명"]}>
            {fareRows.map((row) => (
              <tr key={row.journey}>
                <td className={styles.tdProvider}>{row.journey}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.fare}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["여행 일정", "계산", "개별 승차권 합계", `아치 패스(${ADULT})`, "JR 패스 7일(¥50,000)"]}>
              {scenarioRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.sum}</td>
                  <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.total}</td>
                  <td style={{ fontSize: "0.88rem" }}>{row.arch}</td>
                  <td style={{ fontSize: "0.88rem" }}>{row.jrp}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {RECHECKED_ISO}. 도쿄–가나자와 ¥14,400, 가나자와–나가노 ¥8,970:{" "}
            <a href={E5489_URL} target="_blank" rel="noopener noreferrer">JR 서일본 e5489 신칸센 e티켓</a>. 가나자와–교토 ¥6,500:{" "}
            <a href={HOKURIKU_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HOKURIKU_ONEWAY_URL}</a>. 오사카–간사이 공항 ¥1,900:{" "}
            <a href={HARUKA_ONEWAY_URL} target="_blank" rel="noopener noreferrer">{HARUKA_ONEWAY_URL}</a>. 패스:{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 호쿠리쿠 아치패스 확인 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>가나자와 1박:</strong> 패스에는 숙박이 포함되지 않습니다. 가나자와역 주변이면 아침 신칸센이나 쓰루가 방면 환승 열차를 타기 편합니다.
          </p>
          <Stay22Button place="kanazawa" locale={LOCALE} />
          <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 가나자와 호텔 보기 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
            시라카와고는 패스 범위 밖이므로 가나자와에서{" "}
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>가나자와 출발 시라카와고 1일 투어</KlookLink>를 이용할 수 있습니다.
          </p>
          <div style={{ marginTop: "1.5rem" }}>
            <Table head={["여행 일정", "추천", "이유"]}>
              {worthRows.map((row) => (
                <tr key={row.plan}>
                  <td className={styles.tdProvider}>{row.plan}</td>
                  <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.verdict}</td>
                  <td style={{ fontSize: "0.85rem" }}>{row.why}</td>
                </tr>
              ))}
            </Table>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {RECHECKED_ISO}. 패스, HOKURIKU One-way, HARUKA One-way 가격은 westjr.co.jp, 도쿄–가나자와와 가나자와–나가노는 JR 서일본 e5489 e티켓 페이지, JR 동일본의 &quot;약 38,000엔&quot; 예시는 JR 동일본 패스 페이지 기준입니다. 교토–오사카 ¥580은 JR 서일본 운임표(2026년 11월 27일), 노조미 ¥14,720은 JR 도카이와 JR 서일본(2026년 11월 21일), JR 패스 ¥50,000은 공식 사이트 가격입니다. 패스:{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">{WEST_URL}</a>,{" "}
            <a href={EAST_URL} target="_blank" rel="noopener noreferrer">{EAST_URL}</a>.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>추천:</strong> 일주일 일정에 긴 신칸센 왕복이 더해지면 패스를, 가나자와를 거쳐 한 번 이동한다면 개별 승차권을 사세요. 어느 쪽이든 가나자와 숙박과 시라카와고 투어는 패스에 포함되지 않고 날짜별로 판매되므로, 일정이 확정되면 상품 페이지에서 가격, 예약 가능 여부, 취소 조건을 확인하세요. 2027년 1월 중 4일간 열리는 사전 예약제 야간 조명 행사는{" "}
            <Link href="/ko/guides/attractions/shirakawago-winter-light-up">시라카와고 겨울 야간 조명 2027 가이드</Link>를 먼저 보세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 호쿠리쿠 아치 패스 보기 →
            </KlookLink>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              가나자와 호텔 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              가나자와 출발 시라카와고 1일 투어 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            어느 쪽을 사든 결제 전에 두 가지를 확인하세요. ¥14,400은 평상시 요금이므로 <strong>여행 날짜가 JR 서일본의 어느 시즌에 해당하는지</strong> 확인하세요. 또 할인 승차권과 패스는 환불 규정이 다르고, 교환권을 패스로 교환한 뒤에는 일주일 일정을 바꾸기 어려우므로 <strong>상품 페이지의 취소 조건</strong>도 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              호쿠리쿠 아치 패스 확인 →
            </KlookLink>
            <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도쿄–가나자와 승차권 가격 보기 →
            </KlookLink>
          </div>
        </section>

        {/* 14 Dec 2026 (R02): same tables as the English page. */}
        <HokurikuArchExtras locale="ko" part="tokaido" />
        <HokurikuArchExtras locale="ko" part="stops" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>쓰루가 환승</span>
          <h2 className={styles.sectionTitle}>쓰루가에서는 어떻게 갈아타나요? 환승 시간과 가나자와–쓰루가–오사카 소요 시간</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            JR 서일본의 표준 환승 시간은 8분이며, 3층 호쿠리쿠 신칸센 승강장에서 2층 환승 개찰구를 지나 1층 선더버드 승강장으로 내려갑니다. 호쿠리쿠 아치패스로 두 열차 모두 탈 수 있고, 지정석을 이용할 때는 열차마다 미리 좌석을 예매해야 합니다.
          </p>
          <Table head={["항목", "시간·위치", "설명"]}>
            {tsurugaRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {TODAY_ISO}. 환승 시간과 층 구성:{" "}
            <a href={TSURUGA_PRESS_URL} target="_blank" rel="noopener noreferrer">JR 서일본 보도자료(별지 3 쓰루가역 환승 안내도)</a>, 개찰구 통과 방법:{" "}
            <a href={TSURUGA_URL} target="_blank" rel="noopener noreferrer">{TSURUGA_URL}</a>. 열차 시간은 JR 서일본 2026년 12월 14일 시각표(timetable.jr-odekake.net) 기준입니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스 vs JR 패스, 어느 쪽이 저렴한가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            일주일 동안 도쿄–가나자와–오사카를 여행한다면 아치 패스가 더 낫습니다. 공식 사이트의 JR 패스보다 ¥15,000, 해외 판매처의 JR 패스보다 ¥18,000 저렴합니다. JR 패스는 일주일 일정에 도카이도나 산요 노선 이용이 포함될 때만 차액을 낼 가치가 있습니다. 같은 노선도의 동쪽은{" "}
            <Link href="/ko/guides/transport/jr-east-pass" style={linkStyle}>
              JR 동일본 패스
            </Link>
            가 도호쿠, 니가타, 나가노에 유효하며 5일 ¥35,000이지만, 호쿠리쿠 신칸센은 조에쓰묘코까지만 이용할 수 있어 가나자와에는 갈 수 없습니다(JR 동일본, 2026-11-17 확인).
          </p>
          <Table head={["패스", "가격(성인)", "이용 범위", "이용 불가", "이럴 때 추천"]}>
            {passRows.map((row) => (
              <tr key={row.pass}>
                <td className={styles.tdProvider}>{row.pass}</td>
                <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.covers}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.missing}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.pick}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            아치 패스는 {CHECKED} 확인. JAPAN RAIL PASS 가격은 {JR_PASS_CHECKED}에 japanrailpass.net에서 확인했습니다. JR 동일본 패스 가격은 저희 가이드 기준이며 {EAST_CHECKED}에 확인했습니다. 전국 JR 패스의 계산기는{" "}
            <Link href="/ko/guides/transport/jr-pass-guide" style={textLink}>
              JR 패스 가이드
            </Link>
            에 있습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>공항 열차</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스로 나리타 익스프레스와 하루카를 탈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 둘 다 탈 수 있습니다. JR 서일본은 <strong>하루카</strong>의 지정석을 이 패스로 이용할 수 있다고 명시하고 있어 간사이 공항에서 교토, 신오사카, 오사카까지 이용할 수 있습니다. JR 동일본의 이용 조건에 따라 나리타 공항–도쿄의 <strong>나리타 익스프레스</strong>도 탈 수 있으며, 예매하지 않았다면 빈자리에 앉을 수 있습니다. 하네다공항까지는 JR 서일본이 명시한 도쿄 모노레일을 이용합니다. 선더버드도 이용할 수 있으며, 신칸센이 쓰루가까지 운행하므로 가나자와에서 교토나 오사카로 갈 때는 쓰루가에서 갈아탑니다. 타기 전에 좌석을 예매하고, 그린카는 별도 승차권이 필요합니다. 최종 확인: {RECHECKED_ISO},{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR 서일본</a>,{" "}
            <a href={EAST_TERMS_URL} target="_blank" rel="noopener noreferrer">JR 동일본 이용 조건</a>. 공항 구간은{" "}
            <Link href="/ko/guides/transport/haruka-vs-nankai-rapit" style={linkStyle}>
              하루카와 난카이 라피트 비교
            </Link>
            ,{" "}
            <Link href="/guides/transport/skyliner-vs-nex" hrefLang="en" style={linkStyle}>
              스카이라이너와 N&apos;EX 비교(영어)
            </Link>
            에서 자세히 다뤘습니다.
          </p>
          {/* 11 Dec 2026 (jtk-20261211-04): GA4 placement act-1211-thunderbird. */}
          <ThunderbirdLine locale={LOCALE} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>E-TICKET</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스 E-TICKET으로 좌석을 예매할 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 일본에서 E-TICKET을 패스로 교환한 뒤에 가능합니다. 해외 여행사가 판매하는 E-TICKET은 교환권입니다. 수령 역의 지정석 발매기에서 QR 코드를 스캔하거나 교환권 번호(Exchange Order No.)를 입력하고, 이용 시작일을 입력한 뒤 IC 칩이 있는 여권을 읽히면 패스가 발권됩니다(IC 칩이 없으면 매표소로 가세요). 그다음 열차마다 타기 전에 발매기나 매표소에서 좌석을 예매합니다.
          </p>
          <p className={styles.bodyText}>
            알아 둘 규칙은 세 가지입니다. JR 서일본의 온라인 좌석 예매는 JR-WEST ONLINE TRAIN RESERVATION으로 산 패스만 이용할 수 있습니다. 패스를 발권한 뒤에는 이용 시작일을 바꿀 수 없고, E-TICKET은 발행 후 3개월 안에 교환해야 합니다. E-TICKET을 패스로 교환하지 않고 열차를 타면 차내에서 승차권을 정가로 다시 사야 합니다. 최종 확인: {RECHECKED_ISO},{" "}
            <a href={WEST_ETICKET_URL} target="_blank" rel="noopener noreferrer">{WEST_ETICKET_URL}</a>,{" "}
            <a href={WEST_URL} target="_blank" rel="noopener noreferrer">JR 서일본 패스 페이지</a>.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>특전</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스 특전이 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            네, 패스 가격 할인이 아니라 패스 소지자 특전입니다. 2026년 10월 1일부터 2027년 5월 5일까지 JR 동일본의 &quot;Ikitai Tabetai Nihonkai!&quot; 캠페인으로, 호쿠리쿠 아치 패스를 보여 주면 도야마, 이시카와, 후쿠이의 시설에서 할인이나 기념품을 받을 수 있습니다. 패스 가격은 그대로 {ADULT}입니다.
          </p>
          <Table head={["장소", "패스 제시 시", "조건"]}>
            {benefitRows.map((row) => (
              <tr key={row.place}>
                <td className={styles.tdProvider}>{row.place}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.perk}</td>
                <td style={{ fontSize: "0.85rem" }}>{row.detail}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {PRESS_CHECKED_ISO}. JR 동일본 2026년 10월 1일 보도자료,{" "}
            <a href={EAST_PRESS_URL} target="_blank" rel="noopener noreferrer">{EAST_PRESS_URL}</a>. 전체 목록은 JR 동일본 패스 페이지에 연결되어 있습니다. 시설의 특전이나 운영 시간은 바뀔 수 있으니 방문 전에 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>경로</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스로 도쿄에서 오사카까지 갈 수 있나요?</h2>
          <p className={styles.bodyText}>
            네, 호쿠리쿠를 경유하는 북쪽 경로로만 갈 수 있습니다. 쓰루가까지 호쿠리쿠 신칸센을 타고 선더버드로 갈아탑니다. 직통 도카이도 신칸센은 이용할 수 없습니다. 두 도시 사이를 이동하는 것이 목적이라면 도카이도 신칸센 지정석 편도가 역 매표소에서 노조미 ¥14,720, 히카리 ¥14,400입니다({CHECKED}에{" "}
            <Link href="/ko/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>
              도쿄–오사카 신칸센 가이드
            </Link>
            에서 확인). 가나자와를 일정에 넣을 때만 이 패스를 살 가치가 있습니다. 그 전반부인 가가야키와 하쿠타카 비교, 이 패스와 비교할 편도 요금은{" "}
            <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>
              도쿄–가나자와 신칸센 가이드(영어)
            </Link>
            를 참고하세요.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>구매</span>
          <h2 className={styles.sectionTitle}>호쿠리쿠 아치 패스는 어디서 살 수 있나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            클룩 같은 해외 판매처(교환권), JR-WEST Online Train Reservation, JR-EAST Train Reservation, 일본 국내 여행사에서 살 수 있으며 모두 {ADULT}입니다. 어느 방법으로 사든 일본의 JR 매표소나 발매기에서 여권 원본을 제시하고 패스를 수령합니다.
          </p>
          <div className={styles.stepsList}>
            {buySteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              호쿠리쿠 아치 패스 보기 →
            </KlookLink>
            <KlookLink href={ESIM_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              {ESIM_LABEL}
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            좌석 예매와 일정 변경을 스마트폰으로 하기 때문에 eSIM을 함께 소개합니다. 다른 선택지는{" "}
            <Link href="/ko/guides/esim/best-esim-japan" style={textLink}>
              일본 eSIM 추천
            </Link>
            에서 비교했습니다.
          </p>
        </section>

        <HokurikuArchExtras locale="ko" part="pickup" />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>아치의 가운데</span>
          <h2 className={styles.sectionTitle}>가나자와에서는 어디에 묵고 무엇을 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            패스에는 열차 이용만 포함되고 경유지에서의 관광 일정은 포함되지 않으므로, 숙소와 당일 일정을 먼저 예약하세요. 보통 가나자와에서 묵습니다. 도야마는 가나자와에서 신칸센으로 도쿄 방면 한 정거장입니다. 가나자와 시내의 겐로쿠엔 입장료와 운영 시간은{" "}
            <Link href="/ko/guides/attractions/kenrokuen-garden-tickets" style={linkStyle}>겐로쿠엔 입장료 가이드</Link>를 보세요. 시라카와고까지는 패스로 갈 수 없으므로 가나자와 출발 가이드 투어를 이용하면 편리합니다. 다른 방법과의 비교는{" "}
            <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>
              다카야마, 시라카와고 가이드(영어)
            </Link>
            를 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KANAZAWA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              가나자와 호텔 →
            </KlookLink>
            <KlookLink href={TOYAMA_HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              도야마 호텔 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              가나자와 출발 시라카와고 1일 투어 →
            </KlookLink>
          </div>
          <Stay22Map place="kanazawa" />
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도쿄가 아니라 오사카에서 출발한다면{" "}
            <Link href="/ko/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>간사이 호쿠리쿠 패스</Link>는 간사이에서 가나자와, 도야마까지 7일,{" "}
            <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>JR 호쿠리쿠 지역 패스(영어)</Link>는 호쿠리쿠 안에서만 4일 이용할 수 있습니다.{" "}
            <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>다카야마 호쿠리쿠 지역 패스(영어)</Link>는 시라카와고 버스를 포함하고,{" "}
            <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 서일본 전 지역 패스(영어)</Link>는 히로시마와 하카타까지 이용할 수 있습니다. 교토, 오사카, 나라, 고베 사이만 이동한다면{" "}
            <Link href="/ko/guides/attractions/kansai-area-pass" style={linkStyle}>JR 간사이 패스</Link>로 충분합니다.
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="함께 예약하면 좋은 상품"
          intro="패스에는 열차 이용만 포함되며, 여행지에서의 관광 일정은 포함되지 않습니다. 시라카와고는 패스로 갈 수 없어 가나자와 출발 가이드 투어를 많이 함께 이용합니다. 여행 날짜의 현재 가격, 예약 가능 여부, 취소 조건은 상품 페이지에서 확인하세요."
          tours={tours}
        />

        <BookingEsimCard lead="스마트폰으로 좌석을 예매하고 승강장 변경 여부를 확인합니다. 일본에 도착하기 전에 모바일 데이터를 준비하세요." />

        <Related
          items={[
            { href: "/guides/transport/tokyo-to-kanazawa", title: "도쿄–가나자와 신칸센(영어)" },
            { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "가나자와 2일 일정: 가나자와와 시라카와고(영어)" },
            { href: "/ko/guides/transport/jr-east-pass", title: "JR 동일본 패스 2026: 5일 ¥35,000, 도호쿠·나가노·니가타 이용 범위" },
            { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 가격 2026: 10월 1일 새 가격과 살 만할까" },
            { href: "/guides/attractions/takayama-shirakawago-tour", title: "다카야마, 시라카와고 투어(영어)" },
            { href: "/guides/attractions/karuizawa-day-trip-from-tokyo", title: "도쿄 출발 가루이자와 당일치기(영어)" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "일본 14일 여행 일정(영어)" },
            { href: "/ko/guides/transport/kintetsu-rail-pass", title: "긴테쓰 레일 패스 2026: 1일, 2일, 5일권 가격과 살 만할까" },
            { href: "/guides/transport", title: "일본 교통 가이드 더 보기(영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>구간별 요금을 먼저 더해 보고 결정하세요</h2>
            <p className={styles.ctaBannerDesc}>
              7일 {ADULT}인 패스는 긴 왕복 구간이 들어간 일주일에 더 저렴합니다. 가나자와를 거쳐 편도로 한 번 이동한다면 개별 승차권이 더 저렴합니다.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                호쿠리쿠 아치 패스 보기 →
              </KlookLink>
              <KlookLink href={SHINKANSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                도쿄–가나자와 승차권 보기 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
