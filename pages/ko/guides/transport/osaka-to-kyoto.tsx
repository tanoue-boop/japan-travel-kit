import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import OsakaKyotoIntl, {
  GARAKU_URL,
  HANKYU_URL,
  JRC_URL,
  JR_FARE_URL,
  K,
  KANSAI_PASS_URL,
  KEIHAN_FARE_URL,
  KYOTO_TRAVEL_URL,
  L,
  SMARTEX_URL,
  checked,
  ext,
  icocaChecked,
  osakaKyotoKlook,
  type OsakaKyotoCopy,
} from "../../../../components/OsakaKyotoIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { osakaToKyotoTripPrep } from "../../../../lib/klook-links-p1202";
import type { KlookTripPrepItem } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Korean edition of /guides/transport/osaka-to-kyoto (task jtk-20270102-TR01): the same blocks,
 * tables, FAQ (5) and Klook buttons as the English page, in the same order; the layout is
 * components/OsakaKyotoIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 오사카에서 교토 가는 법 — the phrase Korean guides use for this trip (tsunagujapan.com/ko,
 * enjoy-osaka-kyoto-kobe.com/ko, trvlogue.com/ko, waug.com/ko, checked 1 Jan 2027). Line names as
 * those pages and this site's ko kansai-area-pass / kyoto-transportation write them: 신쾌속, 한큐,
 * 게이한, 교토카와라마치, 기온시조, 요도야바시, 신오사카; passes as the site's ko kansai-airport-to-kyoto
 * (JR 간사이 패스) and kansai-area-pass (KANSAI RAILWAY PASS) name them.
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/osaka-to-kyoto";
const CHECKED = checked(LOCALE);
const ICOCA_CHECKED = icocaChecked(LOCALE);
const k = osakaKyotoKlook(LOCALE);

const AREA_PASS = "/ko/guides/attractions/kansai-area-pass";

const TRIP_PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "교토·나라 1일 투어: 기요미즈데라, 후시미 이나리, 나라 공원",
    ctaLabel: "교토·나라 1일 투어 보기 →",
    why: "기요미즈데라, 후시미 이나리, 나라 공원을 하루에 도는 예약형 투어로, 오사카 또는 교토에서 출발합니다.",
    guide: { href: "/guides/attractions/kyoto-1-day-itinerary", label: "직접 계획하기(영어) →" },
  },
  {
    label: "교토역 주변 호텔",
    ctaLabel: "교토역 호텔 보기 →",
    why: "교토에서 이틀째를 보낼 때 편리합니다. 신쾌속, 신칸센, 시내버스가 모두 교토역에서 출발합니다.",
    guide: { href: "/guides/attractions/where-to-stay-in-kyoto", label: "교토 숙소 위치(영어) →" },
  },
  {
    label: "JR 서일본 간사이 패스",
    ctaLabel: "간사이 패스 보기 →",
    why: "하루카나 나라, 히메지 이동이 같은 기간에 있을 때만 더 저렴합니다. 오사카–교토 왕복은 ¥1,160입니다.",
    guide: { href: AREA_PASS, label: "패스가 더 저렴할까? →" },
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "경로 검색, 교토 버스 앱, 돌아가는 열차 확인을 모두 휴대전화로 합니다.",
  },
];

const tripPrepItems: KlookTripPrepItem[] = osakaToKyotoTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_KO[i] ?? {}));

const copy: OsakaKyotoCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "오사카에서 교토 가는 법 2026: 한큐·JR·게이한 비교",
  h1: "오사카에서 교토 가는 법: 가장 저렴한 열차, 가장 빠른 열차, 환승 없는 열차",
  desc: "오사카에서 교토: 한큐 ¥410(약 43분), JR 신쾌속 ¥580(약 29분), 게이한 ¥490, 신칸센 13~15분. 출발역별 비교.",
  trail: [...TRAIL_BASE.ko, { label: "오사카에서 교토 가는 법" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle:
    "두 도시 사이에는 환승 없이 가는 열차가 네 가지 있습니다. 호텔에서 가장 가까운 역과 교토에서 가려는 지역을 보고 고르세요.",
  badges: ["JR, 한큐, 게이한의 공식 요금", "예약 불필요"],
  quick: {
    label: "결론부터",
    stats: [
      ["가장 저렴한 방법", "한큐, ¥410"],
      ["가장 빠른 방법", "신칸센, 13~15분"],
      ["오사카역에서", "JR, ¥580, 29분"],
    ],
    text: (
      <>
        <strong>오사카에서 교토</strong>까지 가장 저렴한 열차는 <strong>한큐</strong>입니다. 오사카우메다에서 교토카와라마치까지
        약 43분, ¥410입니다. 가장 빠른 열차는 신오사카에서 교토까지 13~15분 걸리는 <strong>신칸센</strong>(smartEX 자유석
        ¥1,450)이고, 오사카역에서는 <strong>JR 신쾌속</strong>으로 약 29분, ¥580입니다. 요도야바시에서 기온시조까지 가는{" "}
        <strong>게이한</strong>(¥490, 약 49분)을 포함해 네 노선 모두 환승 없이 가며 예약이 필요 없습니다. 각 운영사 기준이며
        최종 확인일은 {CHECKED}입니다.
      </>
    ),
  },
  compare: {
    label: "비교",
    h2: "오사카에서 교토까지 어떤 열차를 타야 하나요?",
    intro: (
      <>
        <strong>호텔에서 가장 가까운 역에서 출발하는 열차를 타세요.</strong> 노선마다 출발하는 오사카의 역과 도착하는 교토의
        지역이 다르므로, 요금 차이보다 양쪽 역까지 걷는 거리가 더 중요합니다.
      </>
    ),
    headers: ["노선", "출발", "도착", "소요 시간", "요금(성인 편도)", "IC 카드", "이런 경우에 추천"],
    verdict: [
      "결론",
      "가장 저렴: 한큐",
      "가장 빠름: 신칸센",
      "오사카역에서: JR",
      "기온: 게이한",
      "신칸센 외에는 모두 ICOCA 사용 가능(신칸센은 smartEX)",
      "모두 환승 없음, 예약 불필요",
    ],
    rows: [
      {
        line: "한큐 교토선(특급)",
        from: "오사카우메다",
        to: "교토카와라마치(시조)",
        time: "약 43분, 1시간에 6편",
        fare: "¥410",
        ic: "가능(ICOCA, Suica 등)",
        forWho: "가장 저렴한 승차권, 우메다의 호텔, 기온·니시키 시장·한큐 아라시야마에서 시작하는 일정",
      },
      {
        line: "JR 교토선(신쾌속)",
        from: "오사카(우메다)",
        to: "교토역",
        time: "약 29분, 1시간에 4편, 5:00~24:00",
        fare: "¥580",
        ic: "가능",
        forWho: "간사이 패스·JR 패스 소지자, 후시미 이나리, JR로 가는 아라시야마, 교토역에서 타는 버스",
      },
      {
        line: "게이한 본선(특급)",
        from: "요도야바시(또는 교바시)",
        to: "기온시조 / 산조",
        time: "약 48~49분, 1시간에 5편",
        fare: "¥490",
        ic: "가능",
        forWho: "요도야바시·교바시 근처 호텔, 기온, 야사카 신사, 기요미즈데라까지 걷는 경로",
      },
      {
        line: "도카이도 신칸센",
        from: "신오사카",
        to: "교토역",
        time: "13~15분, 교토·도쿄 방면 하루 152편",
        fare: "smartEX 자유석 ¥1,450",
        ic: "smartEX로 이용 가능(IC 카드만으로는 불가)",
        forWho: "신오사카 근처 호텔, 히카리·고다마를 타는 JR 패스 소지자, 짐을 들고 도쿄까지 이어서 가는 경우",
      },
    ],
    note: (
      <>
        최종 확인: {CHECKED}. 출처: {ext(HANKYU_URL, "한큐, 오사카에서 교토 가는 법")}(한큐 ¥410, 약 43분, 1시간에 6편.
        JR ¥580, 약 29분, 1시간에 4편, 5:00~24:00. 게이한 ¥490, 약 49분, 1시간에 5편),{" "}
        {ext(JR_FARE_URL, "JR 서일본 게이한신 운임(별지 4: 오사카–교토 ¥580)")},{" "}
        {ext(KEIHAN_FARE_URL, "게이한 요도야바시 출발 운임(기온시조 ¥490, 2025년 10월 1일부터)")},{" "}
        {ext(KYOTO_TRAVEL_URL, "교토시 관광협회, 교토 가는 법")}(JR 약 30분, 한큐 약 45분, 게이한 약 48분),{" "}
        {ext(JRC_URL, "JR 도카이 운행 정보")}(12월 2일 교토 방면 152편 전체 기준 신오사카 → 교토 13~15분),{" "}
        {ext(SMARTEX_URL, "smartEX 자유석 요금")}(교토–신오사카 ¥1,450).
      </>
    ),
  },
  sameDay: {
    heading: "교토로 가는 날 함께 예약하기",
    cards: [
      {
        kind: "패스 · JR",
        label: "JR 서일본 간사이 패스",
        why: "JR 서일본의 패스로, 교토까지 가는 신쾌속과 간사이 공항에서 타는 하루카에는 사용할 수 있지만 신칸센에는 사용할 수 없습니다. 공항 이동을 같은 기간에 한다면 더 저렴합니다.",
        ctaLabel: "간사이 패스 보기 →",
      },
      {
        kind: "패스 · 한큐·게이한",
        label: "KANSAI RAILWAY PASS(2일 또는 3일)",
        why: "JR 대신 한큐와 게이한을 이용하는 패스입니다. 교토역이 아니라 기온이나 가와라마치에서 일정을 마칠 때 적합합니다.",
        ctaLabel: "KANSAI RAILWAY PASS 보기 →",
      },
      {
        kind: "오사카 출발 1일 투어",
        label: "교토·나라 1일 투어: 사가노 관광열차, 나라 공원, 후시미 이나리",
        why: "열차를 알아볼 필요가 없는 교토 일정입니다. 오사카에서 출발해 아라시야마, 나라, 후시미 이나리를 돌아봅니다.",
        ctaLabel: "오사카 출발 투어 보기 →",
      },
      {
        kind: "교토 1일 투어",
        label: "교토 주요 명소 1일 버스 투어",
        why: "교토역에서 모입니다. 열차로 교토까지 간 뒤 시내 이동 경로는 가이드에게 맡길 수 있습니다.",
        ctaLabel: "교토 버스 투어 보기 →",
      },
      {
        kind: "데이터",
        label: "클룩 일본 eSIM",
        why: "승강장 번호, 지연 정보, 교토역에서 타는 버스는 모두 휴대전화로 확인합니다.",
        ctaLabel: "클룩 eSIM 보기 →",
      },
    ],
  },
  cheapest: {
    label: "가장 저렴한 방법",
    h2: "오사카에서 교토까지 가장 저렴한 방법은 무엇인가요?",
    text: (
      <>
        <strong>편도 ¥410인 한큐입니다.</strong> 특급은 오사카우메다에서 1시간에 6편 출발하고, 도중에 가라스마에 정차해 약
        43분 만에 교토카와라마치에 도착합니다. ICOCA나 Suica로 개찰구를 통과할 수 있습니다.{" "}
        <Link href="/ko/guides/transport/ic-cards-japan#icoca" style={L}>
          ICOCA 카드
        </Link>
        는 JR 서일본 역에서 ¥2,000이며, 그중 ¥500은 돌려받는 보증금입니다({ICOCA_CHECKED} 확인). 주말과 공휴일에는 같은
        노선에 교트레인 가라쿠가 추가 요금 없이 운행하며(오사카우메다 9:32 출발, 교토카와라마치 10:15 도착), 지정석 차량
        PRiVACE는 ¥500이 추가됩니다. 그다음으로 저렴한 열차는 게이한(¥490)과 JR(¥580)입니다. 한큐 왕복은 ¥820이므로{" "}
        <K href={k.railwayPass}>KANSAI RAILWAY PASS</K>는 같은 기간에 고베, 나라 또는 공항까지 사철로 이동할 때만 더
        저렴합니다. KANSAI ONE PASS는 할인 패스가 아니라 탈 때마다 요금을 내는 IC 카드이며, 판매가 단계적으로 종료되고
        있습니다. JR 쪽의{" "}
        <Link href={AREA_PASS} style={L}>
          간사이 패스
        </Link>
        는 WEST QR 승차권으로 계속 판매하며(종이 패스만 2026년 9월 30일에 판매 종료), 아래에서 비교합니다.
      </>
    ),
    note: (
      <>
        최종 확인: {CHECKED}. {ext(HANKYU_URL, "한큐, 오사카에서 교토")}, {ext(GARAKU_URL, "한큐, 교트레인 가라쿠 시간표")},{" "}
        {ext(KEIHAN_FARE_URL, "게이한 운임표")}, {ext(JR_FARE_URL, "JR 서일본 운임")}.
      </>
    ),
  },
  passes: {
    label: "철도 패스",
    h2: "오사카에서 교토까지 JR 패스를 쓸 수 있나요?",
    text: (
      <>
        <strong>JR은 가능하고, 한큐와 게이한은 불가능합니다.</strong> 전국용 JAPAN RAIL PASS로 오사카역에서 타는 신쾌속과
        신오사카에서 타는 히카리, 고다마를 이용할 수 있으며, 교토시 관광협회는 이 패스로 노조미를 타려면 추가 요금이
        필요하다고 안내합니다.{" "}
        <Link href={AREA_PASS} style={L}>
          JR 간사이 패스
        </Link>
        (WEST QR, 1일권 ¥2,700, 2일권 ¥4,700)는 신쾌속에는 사용할 수 있지만 &ldquo;신칸센은 이용할 수 없습니다&rdquo;. JR
        오사카–교토 왕복은 ¥1,160이므로, 1일권이 더 저렴하려면 같은 날 간사이 공항에서 타는 하루카나 나라, 히메지 구간이
        있어야 합니다. 두 JR 패스 모두 긴테쓰(오사카난바에서 야마토사이다이지를 거쳐 교토까지, ¥1,140)에는 사용할 수
        없으며, 오사카–나라–교토를 하루에 돈다면{" "}
        <Link href="/ko/guides/transport/kintetsu-rail-pass" style={L}>
          긴테쓰 레일 패스
        </Link>{" "}
        1일권(¥1,900)이 더 저렴합니다. 열차 계획을 세우고 싶지 않다면{" "}
        <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" hrefLang="en" style={L}>
          오사카 출발 교토·나라 투어(영어)
        </Link>
        로 약 9~10시간 동안 버스를 타고 두 도시를 돌아볼 수 있습니다.
      </>
    ),
    headers: ["승차권", "JR 신쾌속", "신칸센", "한큐 / 게이한"],
    rows: [
      ["결론", "모든 JR 패스", "JR 패스만(노조미 제외)", "요금을 내거나 사철 패스 이용"],
      ["JAPAN RAIL PASS", "가능", "히카리·고다마 가능, 노조미는 추가 요금", "불가"],
      ["WEST QR 간사이 패스(1일 ¥2,700)", "가능", "불가", "불가"],
      ["일반 승차권 / ICOCA", "¥580", "smartEX 자유석 ¥1,450", "¥410 / ¥490"],
    ],
    note: (
      <>
        최종 확인: {CHECKED}. {ext(KANSAI_PASS_URL, "JR 서일본, WEST QR 간사이 패스")},{" "}
        {ext(KYOTO_TRAVEL_URL, "교토시 관광협회, 교토 가는 법")}(JR 패스로 노조미 이용 시 추가 요금),{" "}
        {ext(SMARTEX_URL, "smartEX 요금")}.
      </>
    ),
    ctas: ["JR 서일본 간사이 패스 →", "KANSAI RAILWAY PASS(한큐, 게이한) →"],
  },
  arrival: {
    label: "도착역",
    h2: "교토에서는 어느 역에 내려야 하나요?",
    text: (
      <>
        <strong>남쪽과 서쪽은 교토역, 시내 중심과 동쪽은 가와라마치나 기온시조입니다.</strong> JR과 신칸센은 교토역에
        정차합니다. 교토역에서 후시미 이나리까지는 JR 나라선으로 약 5분이고, 아라시야마는 JR 사가노선에 있으며(
        <Link href="/ko/guides/attractions/sagano-romantic-train-tickets" style={L}>
          사가노 토롯코 열차 티켓
        </Link>
        으로 타는 열차의 역, 2026년 12월 30일~2027년 2월 28일 운행 중단), 주요 시내버스도 교토역에서 출발합니다. 한큐는 시조
        거리 지하의 교토카와라마치가 종점이며, 니시키 시장과 폰토초까지 걸어서 가깝습니다. 게이한은 가모강 동쪽을 따라
        기온시조와 산조까지 가며, 기온, 야사카 신사, 기요미즈데라까지 걸어가는 경로에 편리합니다. 게이한으로는 기온시조에서
        후시미이나리까지 ¥240에 갈 수도 있습니다. 역에서 각 명소로 가는 경로는{" "}
        <Link href="/ko/guides/transport/kyoto-transportation" style={L}>
          교토 교통 완벽 정리
        </Link>
        에, 오사카의 호텔에서 이 노선들까지 가는 방법은{" "}
        <Link href="/ko/guides/transport/osaka-transportation" style={L}>
          오사카 교통
        </Link>
        에 정리했습니다.
      </>
    ),
    note: (
      <>
        최종 확인: {CHECKED}. {ext(KYOTO_TRAVEL_URL, "교토시 관광협회, 교토 가는 법")}. JR 이나리역과 게이한 요금은 이 사이트의
        교토 교통 가이드에서 확인한 값입니다.
      </>
    ),
  },
  dayTrip: {
    label: "당일치기",
    h2: "오사카에서 교토 당일치기: 몇 시에 출발해야 하나요?",
    text: (
      <>
        <strong>7:30~8:00에는 출발하세요.</strong> JR은 5:00부터 자정까지 운행하고 신쾌속은 약 29분 걸리므로, 8:00 열차를
        타면 약 8:30에 교토역, 9:00 전에 후시미 이나리에 도착합니다. 우메다에서 타는 한큐 특급은 15분 정도 더 걸리지만,
        기온에서 일정을 시작한다면 환승할 필요가 없습니다. 돌아오는 열차도 자정 가까이까지 운행하므로 기온에서 저녁을 먹은
        뒤에도 오사카로 돌아갈 수 있어 호텔을 따로 잡지 않아도 됩니다. 하루 일정은{" "}
        <Link href="/guides/attractions/kyoto-1-day-itinerary" hrefLang="en" style={L}>
          교토 1일 일정(영어)
        </Link>
        에 있고, 전체 일정이 3일이라면{" "}
        <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={L}>
          오사카·교토 3일 일정(영어)
        </Link>
        을 보세요.
      </>
    ),
    headers: ["오사카 출발", "노선", "교토 도착", "첫 방문지"],
    rows: [
      ["결론", "8:00까지 출발", "약 8:30까지 교토역 도착", "9:00 전에 후시미 이나리"],
      ["8:00, 오사카역", "JR 신쾌속(약 29분)", "약 8:30, 교토역", "JR 나라선으로 이나리까지 약 5분"],
      ["8:00, 오사카우메다", "한큐 특급(약 43분)", "약 8:45, 교토카와라마치", "니시키 시장, 기온까지 도보"],
      ["8:00, 요도야바시", "게이한 특급(약 49분)", "약 8:50, 기온시조", "야사카 신사를 거쳐 기요미즈데라까지 도보"],
    ],
    note: (
      <>
        최종 확인: {CHECKED}. 소요 시간과 JR 운행 시간은 {ext(HANKYU_URL, "한큐, 오사카에서 교토")} 기준입니다. 도착 시각은
        출발 시각에 소요 시간을 더한 값이며 시간표가 아닙니다.
      </>
    ),
    cta: "오사카 출발 교토 1일 투어 →",
  },
  faq: [
    {
      q: "오사카에서 교토까지 어떻게 가나요?",
      a: `예약이 필요 없는 직통 열차 네 가지 중 하나를 탑니다. 오사카우메다에서 교토카와라마치까지 가는 한큐(¥410, 약 43분), 오사카역에서 교토역까지 가는 JR 신쾌속(¥580, 약 29분), 요도야바시에서 기온시조까지 가는 게이한(¥490, 약 49분), 신오사카에서 교토까지 가는 신칸센(13~15분, smartEX 자유석 ¥1,450)입니다. 호텔에서 가장 가까운 역과 교토에서 갈 지역을 보고 고르세요. 각 운영사 기준이며 ${CHECKED}에 확인했습니다.`,
    },
    {
      q: "오사카에서 교토까지 가장 저렴한 방법은 무엇인가요?",
      a: "한큐입니다. 오사카우메다에서 교토카와라마치까지 성인 ¥410, 특급으로 약 43분이며 ICOCA나 Suica로 개찰구를 통과할 수 있습니다. 게이한으로 기온시조까지는 ¥490, JR로 교토역까지는 ¥580입니다. 한큐 왕복은 ¥820이므로 이 두 구간보다 더 많이 탈 때만 1일권이 더 저렴합니다.",
    },
    {
      q: "오사카에서 교토까지 JR 패스를 쓸 수 있나요?",
      a: "JR은 가능하고 한큐와 게이한은 불가능합니다. 전국용 JAPAN RAIL PASS로 오사카에서 타는 JR 신쾌속과 신오사카에서 타는 히카리, 고다마를 이용할 수 있으며, 노조미는 추가 요금이 필요합니다. WEST QR 간사이 패스(1일 ¥2,700)는 신쾌속에는 사용할 수 있지만 신칸센에는 사용할 수 없습니다.",
    },
    {
      q: "교토에서는 어느 역에 내려야 하나요?",
      a: "후시미 이나리(JR 나라선으로 약 5분), JR로 가는 아라시야마, 시내버스를 이용한다면 교토역에 내리세요. 니시키 시장, 폰토초, 기온 서쪽은 교토카와라마치(한큐)가, 기온, 야사카 신사, 기요미즈데라까지 걸어가는 경로는 기온시조(게이한)가 편리합니다.",
    },
    {
      q: "오사카에서 교토 당일치기는 몇 시에 출발해야 하나요?",
      a: "7:30~8:00에는 출발하세요. JR은 오사카–교토 구간을 5:00부터 자정까지 운행하고 신쾌속은 약 29분 걸리므로, 8:00에 출발하면 약 8:30에 교토역에 도착하고, 그곳에서 JR 나라선으로 약 5분 더 가는 후시미 이나리에는 9:00 전에 도착합니다. 돌아오는 열차는 자정 가까이까지 운행합니다.",
    },
  ],
  related: [
    { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
    { href: "/ko/guides/transport/kyoto-transportation", title: "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스" },
    { href: "/ko/guides/transport/osaka-transportation", title: "오사카 교통 2026: 지하철 요금·1일권·ICOCA 총정리" },
    { href: "/guides/attractions/kyoto-1-day-itinerary", title: "교토 1일 일정(영어)" },
    { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "오사카·교토 3일 일정(영어)" },
    { href: "/guides/attractions/kansai-5-day-itinerary", title: "간사이 5일 일정: 오사카, 교토, 나라, 고베(영어)" },
    { href: "/ko/guides/transport/kansai-airport-to-kyoto", title: "간사이 공항에서 교토 가는 법 2026: 하루카·리무진 버스" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "교토 숙소 위치(영어)" },
  ],
  banner: {
    title: "교토까지 30분",
    desc: "열차는 예약할 필요가 없습니다. 가이드 투어와 교토 이틀째 호텔은 미리 예약하세요.",
    ctas: ["오사카 출발 교토 1일 투어 →", "간사이 패스 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoOsakaToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <OsakaKyotoIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="출발 전 예약"
          heading="교토에서 하루를 보내려면 무엇을 예약해야 하나요?"
          intro="열차는 예약할 필요가 없습니다. 교토의 하루 중 매진되거나 날짜를 정해야 하는 것은 가이드 투어, 이틀째 숙소, 더 저렴할 때의 패스, 그리고 데이터입니다. 클룩 가격은 날짜에 따라 달라지므로 이용 날짜의 가격은 상품 페이지에서 확인하세요."
          items={tripPrepItems}
        />
      }
    />
  );
}
