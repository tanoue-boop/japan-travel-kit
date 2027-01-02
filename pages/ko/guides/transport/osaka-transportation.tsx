import Link from "next/link";
import OsakaTransportIntl, {
  DIGITAL_URL,
  ECO_URL,
  FARES_URL,
  L,
  ext,
  faresChecked,
  type OsakaTransportCopy,
} from "../../../../components/OsakaTransportIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Korean edition of /guides/transport/osaka-transportation (task jtk-20270103-TR01): the same
 * blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the layout is
 * components/OsakaTransportIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 오사카 교통 — the phrase Korean guides use for this topic (japannook.com/ko "오사카 교통
 * 완전 가이드", tripstore.kr "오사카 교통카드", fun-japan.jp/ko, checked 2 Jan 2027). Line and pass
 * names as Korean results and this site's ko osaka-metro-pass / osaka-attractions-pass / osaka-to-kyoto
 * write them: 오사카 메트로, 미도스지선, 엔조이 에코 카드, 요오코시 30h 패스, 오사카 주유패스, 오사카
 * 순환선, 유메사키선, 한큐, 한신, 긴테쓰, 난카이.
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/osaka-transportation";
const CHECKED = faresChecked(LOCALE);

const METRO_PASS = "/ko/guides/transport/osaka-metro-pass";
const AIRPORT = "/ko/guides/transport/osaka-airport-transfer";

const copy: OsakaTransportCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "오사카 교통 2026: 지하철 요금·1일권·ICOCA 총정리",
  h1: "오사카 교통 2026: 지하철 요금, 1일권, ICOCA",
  desc: "오사카 지하철은 1회 ¥190~¥390, 1일권 엔조이 에코 카드는 ¥820(주말 ¥620)으로 4회 이상 타면 더 저렴합니다.",
  trail: [...TRAIL_BASE.ko, { label: "오사카 교통" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle: "오사카 지하철은 일본에서 가장 이용하기 쉬운 편입니다. 현지인처럼 시내를 다니는 데 필요한 정보를 모두 정리했습니다.",
  badges: ["지하철과 열차", "1일권 비교"],
  answer: [
    <>
      <strong>
        오사카의 하루 교통비는 엔조이 에코 카드로 ¥620~¥820(평일 ¥820, 토·일요일과 공휴일 ¥620)이고, ICOCA나 Suica로
        타면 1회 ¥190~¥390이며, 우메다~난바는 ¥240입니다.
      </strong>{" "}
      노선의 중심은 오사카 메트로입니다. 미도스지선이 신오사카, 우메다, 난바, 덴노지를 잇고, 유니버설 스튜디오 재팬과
      당일치기 여행에는 JR을 탑니다. 평일에는 ¥240 구간을 4회 이상 타면 엔조이 에코 카드가 더 저렴합니다.{" "}
      <strong>
        ¥3,500{" "}
        <Link href="/ko/guides/attractions/osaka-attractions-pass" style={L}>
          오사카 주유패스
        </Link>
      </strong>
      는 실제로 이용할 시설의 입장료 합계가 차액 ¥2,680보다 많을 때만 더 저렴합니다(오사카 메트로 요금은 {CHECKED} 확인,
      자세한 내용은{" "}
      <Link href={METRO_PASS} style={L}>
        오사카 메트로 1일권 가이드
      </Link>
      ).
    </>,
    <>
      도쿄에서 오거나 비행기로 도착한다면{" "}
      <Link href="/guides/transport" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
        일본 교통 가이드(영어)
      </Link>
      에서 신칸센, 간사이 공항 열차, 지역별 JR 패스를 비교할 수 있습니다.
    </>,
  ],
  quick: {
    label: "결론부터",
    stats: [
      ["가장 좋은 방법", "IC 카드(Suica / ICOCA)"],
      ["가장 유용한 노선", "미도스지선"],
      ["1일권을 살 만할까?", "예, 특히 주말에는"],
    ],
    cta: "클룩에서 Suica IC 카드 보기 →",
  },
  basics: {
    label: "개요",
    h2: "오사카 교통망의 기본",
    cards: [
      {
        title: "오사카 메트로(8개 노선)",
        desc: "시내 전역을 잇는 지하철망입니다. 색으로 구분된 8개 노선이 우메다, 난바, 신사이바시, 덴노지와 주요 관광지를 모두 지나며, 전 노선에서 IC 카드를 사용할 수 있습니다.",
      },
      {
        title: "오사카의 JR 노선",
        desc: "JR 서일본이 오사카를 지나는 여러 노선을 운행합니다. 도쿄의 야마노테선처럼 원을 그리며 도는 오사카 순환선(간조선)과, 유니버설 스튜디오 재팬까지 바로 가는 JR 유메사키선이 있습니다.",
      },
      {
        title: "사철과 IC 카드",
        desc: "오사카에는 한큐, 한신, 긴테쓰, 난카이 등 사철도 다닙니다. 교토, 고베, 나라 당일치기에 편리하며, 이 노선들에서도 모두 IC 카드(Suica 또는 ICOCA)를 사용할 수 있습니다.",
      },
    ],
    text: "도쿄와 비교하면 오사카의 노선망은 훨씬 단순합니다. 오사카 메트로는 노선이 바둑판 모양으로 놓여 있어 대부분 환승이 한 번 이하입니다. IC 카드 한 장으로 모든 운영사의 열차를 탈 수 있으므로, 노선 구조를 몰라도 어려움 없이 이용할 수 있습니다.",
  },
  midosuji: {
    label: "핵심 노선",
    h2: "미도스지선",
    paras: [
      <>
        미도스지선은 도쿄의 야마노테선에 해당하는 노선으로, 여행자에게 가장 중요한 노선입니다. 시내 중심을 남북으로 달리며
        오사카의 주요 거점을 한 줄로 잇습니다.
      </>,
      <>
        주요 역은 <strong>우메다</strong>(쇼핑, 오사카역 환승, 백화점), <strong>신사이바시</strong>(아메리카무라, 패션,
        상점가), <strong>난바</strong>(도톤보리, 구로몬 시장, 밤거리), <strong>덴노지</strong>(아베노 하루카스, 신세카이
        입구, 동물원)입니다. 이 네 역은{" "}
        <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={L}>
          오사카 숙소 위치 가이드(영어)
        </Link>
        의 후보이기도 하며, 그 가이드에서는 각 역에서 가장 가까운 공항 열차와 신칸센을 기준으로 비교했습니다.
      </>,
      <>
        낮에는 2~3분, 심야에는 5~8분 간격으로 운행합니다. 우메다에서 난바까지는 ¥240, 약 7분입니다. 대부분의 여행자가
        보고 싶은 곳은 이 노선 하나로 갈 수 있습니다.
      </>,
    ],
  },
  stay: {
    heading: "이동이 편한 숙소 위치",
    intro:
      "오사카에서는 숙소 위치를 고르기가 쉽습니다. 미도스지선 역 근처에 묵으세요. 여행자에게 필요한 거점을 모두 남북으로 지나고, 열차는 2~3분 간격이며, 끝에서 끝까지 타도 요금이 많이 들지 않습니다. 숙소를 정할 때는 아래 세 역을 기준으로 하세요.",
    areas: [
      { area: "우메다", why: "미도스지선 북쪽 거점으로 오사카역과 이어져 있으며, 같은 노선으로 난바까지 약 7분, ¥230입니다." },
      { area: "난바", why: "미도스지선에 더해 간사이 공항으로 가는 난카이의 종착역이 있고, 도톤보리와 구로몬 시장까지 걸어갈 수 있습니다." },
      { area: "덴노지", why: "미도스지선에서 주로 이용하는 구간의 남쪽 끝이며, 간사이 공항에서 오는 JR 하루카가 바로 정차합니다." },
    ],
  },
  passes: {
    label: "1일권",
    h2: "오사카 메트로 1일권 종류",
    headers: ["승차권", "가격", "이런 경우에 추천", "살 만할까?"],
    rows: [
      [
        "어떤 것을 살까",
        "¥620~¥1,200",
        "하루 4회 이상: 엔조이 에코 카드. 2~3회: ICOCA 또는 Suica. 낮부터 다음 날 저녁까지: 요오코시 30h 패스",
        "대부분의 날은 엔조이 에코 카드",
      ],
      ["엔조이 에코 카드(평일)", "¥820", "하루 종일 관광. 누구나 구매 가능", "예, ¥240 구간을 4회 이상 타면 더 저렴"],
      ["엔조이 에코 카드(토·일요일, 공휴일)", "¥620", "주말과 공휴일 방문", "예, ¥240 구간을 3회 이상 타면 더 저렴"],
      ["요오코시 30h 패스(디지털)", "¥1,200", "첫 사용부터 30시간, 오사카 메트로 전용(유메시마 포함), 버스 불가", "30시간이 이틀에 걸칠 때"],
      ["일반 요금(ICOCA / 승차권)", "¥190~¥390", "우메다~난바 ¥240", "2~3회 탈 때 가장 저렴"],
    ],
    sources: (
      <>
        최종 확인: {CHECKED}. 공식: {ext(ECO_URL, "엔조이 에코 카드")}, {ext(DIGITAL_URL, "요오코시 30h 패스")},{" "}
        {ext(FARES_URL, "오사카 메트로 운임")}.
      </>
    ),
    text: (
      <>
        도쿄와 달리 오사카에서는 1일권을 사면 관광객의 교통비가 실제로 줄어듭니다. 평일 ¥820 엔조이 에코 카드는 ¥240
        구간을 4회, 주말 ¥620은 3회만 타도 더 저렴하며, 대부분 점심 전에 이 횟수를 채웁니다. 엔조이 에코 카드는 거주자와
        여행자 모두 구매할 수 있고(여권 불필요), 오사카 메트로 모든 역의 자동발매기에서 판매합니다. 관광지 약 20곳에서 할인도
        받을 수 있지만 유메시마역에서는 사용할 수 없습니다. 2일권인 오사카 메트로 패스는 더 이상 판매하지 않으며, 가장 비슷한
        승차권은 ¥1,200 요오코시 30h 패스(Yoh-okoshi 30h Pass)입니다. 하루 일정의 요금을 구간별로 계산해 패스를 비교한 내용은{" "}
        <Link href={METRO_PASS} style={L}>
          오사카 메트로 1일권 가이드
        </Link>
        에 있습니다. 주유패스의 무료 입장 시설 중 하나인{" "}
        <Link href="/ko/guides/attractions/dotonbori-river-cruise" style={L}>
          도톤보리 리버크루즈(톤보리 리버크루즈)
        </Link>
        는 난바역에서 걸어서 5분 거리이며, 다자에몬바시 선착장에서 30분 간격으로 출발합니다.
      </>
    ),
    compareH3: "엔조이 에코 카드 vs 요오코시 30h 패스",
    compareHeaders: ["", "엔조이 에코 카드", "요오코시 30h 패스"],
    compareRows: [
      ["구매 대상", "누구나(거주자, 여행자)", "누구나. e METRO 앱 또는 SURUTTO QRtto 사이트에서 구매"],
      ["가격", "평일 ¥820 / 토·일요일과 공휴일 ¥620", "¥1,200"],
      ["어린이 가격", "¥310", "¥600"],
      ["유효 기간", "1일", "첫 사용부터 30시간. 구매 후 30일 이내에 사용 시작"],
      ["이용 범위", "오사카 메트로 + 오사카 시티버스", "오사카 메트로만(버스 불가)"],
      ["유메시마까지", "불가(유메시마역 제외)", "가능"],
      ["관광지 할인", "관광지 약 20곳", "20곳 이상의 시설"],
      ["판매", "역 자동발매기", "2026년 10월 1일~2027년 9월 30일"],
    ],
    compareNote: (
      <>
        최종 확인: {CHECKED}. {ext(ECO_URL, "subway.osakametro.co.jp(엔조이 에코 카드)")},{" "}
        {ext(DIGITAL_URL, "같은 사이트의 디지털 승차권 페이지")}.
      </>
    ),
    whichH3: "어떤 승차권이 일정에 맞을까?",
    whichHeaders: ["일정", "추천", "이유"],
    whichRows: [
      ["주말이나 공휴일의 하루", "엔조이 에코 카드", "¥620이라 ¥240 구간을 3회 이상 타면 더 저렴하며, 누구나 살 수 있습니다."],
      ["평일의 하루", "엔조이 에코 카드", "¥820으로 ¥240 구간을 4회 이상 타면 더 저렴하고, 관광지 약 20곳에서 할인을 받을 수 있습니다."],
      ["낮부터 다음 날 저녁까지", "요오코시 30h 패스", "첫 사용부터 30시간 동안 ¥1,200입니다. 기존 ¥1,800 2일권은 더 이상 판매하지 않습니다."],
      ["하루 2~3회만 탈 때", "ICOCA / Suica", "이 정도로 탄다면 어떤 1일권보다 탈 때마다 요금을 내는 편이 저렴합니다."],
    ],
    cta: "클룩에서 오사카 메트로 패스 보기 →",
  },
  ic: {
    label: "IC 카드",
    h2: "오사카에서 쓰는 IC 카드: Suica와 ICOCA",
    paras: [
      <>
        <strong>ICOCA</strong>는 JR 서일본이 발행하는 간사이 지역의 IC 카드입니다. JR 동일본이 발행하는{" "}
        <strong>Suica</strong>도 오사카 전역에서 사용할 수 있으며, 두 카드 모두 오사카 메트로, JR, 사철, 버스, 편의점에서
        똑같이 쓸 수 있습니다.
      </>,
      <>
        도쿄에서 쓰던 Suica가 있다면 오사카에서도 그대로 쓰면 되며, ICOCA를 따로 살 필요가 없습니다. iPhone의 지갑 앱에
        Suica나 ICOCA를 추가할 수도 있습니다. PASMO에 따르면 일본 밖에서 구입한 Android 휴대전화는 대체로 지원되지
        않습니다. 보증금, 환불, 여행자용 카드는{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
          일본 교통카드 가이드(Suica, PASMO, ICOCA 비교)
        </Link>
        에서 비교했습니다. 클룩에서 실물 Suica를 미리 주문해 도착 전에 준비해 둘 수도 있습니다.
      </>,
    ],
    cta: "클룩에서 Suica IC 카드 미리 주문하기 →",
  },
  routes: {
    label: "주요 경로",
    h2: "주요 관광지 가는 법",
    headers: ["목적지", "가까운 역", "노선", "소요 시간"],
    rows: [
      ["도톤보리", "난바", "도보", "5분"],
      ["유니버설 스튜디오 재팬", "오사카", "JR 유메사키선", "15분"],
      ["오사카성", "다니마치욘초메", "오사카 메트로", "10분"],
      ["신세카이", "도부쓰엔마에", "오사카 메트로", "5분"],
      ["덴포잔", "오사카코", "오사카 메트로(주오선)", "20분"],
    ],
    note: "소요 시간은 난바 또는 표에 적은 가까운 역에서 출발할 때의 대략적인 시간입니다. IC 카드 요금은 거리에 따라 다릅니다.",
  },
  getting: {
    label: "오사카 도착",
    h2: "오사카 오가는 법",
    paras: [
      <>
        <strong>도쿄에서:</strong> 도카이도 신칸센으로 도쿄역에서 신오사카까지 약 2시간 30분입니다. 노조미가 가장 빠르며
        편도 약 ¥14,000입니다. JR 패스 소지자는 이 구간에서 히카리를 타야 하므로 20~30분 정도 더 걸립니다.
      </>,
      <>
        <strong>교토에서:</strong> JR 신쾌속으로 약 29분, ¥580이며, 교토~신오사카는 신칸센으로 13~15분입니다.
        한큐(오사카우메다까지 ¥410)와 게이한(요도야바시까지 ¥490)은 더 저렴하고, 교토 쪽 역이 시내 중심에 더 가깝습니다.
        네 노선의 비교는{" "}
        <Link href="/ko/guides/transport/osaka-to-kyoto" style={L}>
          오사카에서 교토 가는 법
        </Link>
        을 보세요. 오사카에 숙소를 두고 교토에 당일치기로 다녀오는 여행자도 많습니다. 게이한을 타는 날이라면{" "}
        <Link href={METRO_PASS} style={L}>
          오사카 지하철 패스
        </Link>{" "}
        비교에서 게이한의 ¥2,160 KYOTO-OSAKA SIGHTSEEING PASS(오사카 메트로 버전)와 ¥820 엔조이 에코 카드를 비교했습니다.
      </>,
      <>
        <strong>나라로:</strong> 긴테쓰가 오사카난바에서 긴테쓰나라까지 운행합니다. 긴테쓰를 두 번 이상 탄다면{" "}
        <Link href="/ko/guides/transport/kintetsu-rail-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
          긴테쓰 레일 패스 가이드
        </Link>
        에서 1day, 2day, 5day 패스와 일반 승차권 요금을 비교해 보세요.
      </>,
      <>
        <strong>간사이 공항(KIX)에서:</strong> JR 하루카로 신오사카까지 약 50분(JR 서일본의 외국인 여행자용 HARUKA 편도
        티켓 ¥1,900), 덴노지까지 약 30분입니다. 난카이 라피트는 난바까지 최단 34분, 난카이의 Rapi:t 디지털 티켓으로
        ¥1,410이며, 숙소가 난바 주변이라면 이쪽이 더 낫습니다(JR 서일본, 난카이, 간사이 공항, 2026년 11월 23일 확인).{" "}
        <Link href={AIRPORT} style={{ color: "var(--text)", fontWeight: 600 }}>
          간사이 공항에서 오사카 가는 법
        </Link>
        의 표에서는 열차, 버스, 전용 차량으로 난바, 우메다, 신오사카, 교토까지 가는 방법을 이타미 공항과 함께 비교했으며,{" "}
        <Link href={`${AIRPORT}#by-destination`} style={{ color: "var(--text)", fontWeight: 600 }}>
          목적지별 표
        </Link>
        에서 유니버설 스튜디오 재팬으로 가는 방법은 ¥1,800 직행버스입니다. 파크 근처 숙소는{" "}
        <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
          유니버설 스튜디오 재팬 호텔 가이드(영어)
        </Link>
        에 게이트에서 걸어서 1~4분 거리의 공식 호텔 7곳을 모두 정리했습니다.
      </>,
    ],
    cta: "클룩에서 난카이 라피트(간사이 공항 → 난바) 티켓 보기 →",
  },
  tips: {
    label: "실용 팁",
    h2: "오사카 이동 팁",
    items: [
      {
        title: "난바와 우메다를 거점으로 삼으세요",
        desc: "오사카의 주요 관광지 대부분은 남쪽의 난바나 북쪽의 우메다·오사카역에서 가깝습니다. 이 두 거점을 중심으로 일정을 짜면 열차를 타는 시간이 가장 짧아집니다.",
      },
      {
        title: "주말에는 엔조이 에코 카드를 사세요",
        desc: "토요일이나 일요일에 여행한다면 엔조이 에코 카드로 오사카 메트로를 ¥620에 하루 종일 무제한으로 탈 수 있습니다. 일반 승차권 3회보다 저렴하며, 모든 역의 자동발매기에서 살 수 있습니다.",
      },
      {
        title: "경로 검색은 구글 지도로 하세요",
        desc: "구글 지도는 운영사가 여러 곳인 오사카의 노선도 문제없이 검색합니다. 지하철, JR, 사철이 한 번의 검색에 모두 나오며, 실시간 시간표, IC 카드 요금, 환승 방법을 보여 줍니다.",
      },
      {
        title: "도톤보리는 걸어서 둘러보세요",
        desc: "난바의 도톤보리와 신사이바시 일대는 걷기 좋은 곳입니다. 이 지역에 도착했다면 휴대전화는 넣어 두고 걸어서 둘러보세요. 보행자가 다니기 편하고 볼거리가 모여 있습니다.",
      },
    ],
  },
  faq: [
    {
      q: "오사카에서는 어떻게 이동하는 것이 가장 좋나요?",
      a: `IC 카드(Suica 또는 ICOCA)가 가장 편리합니다. 오사카 메트로, JR, 사철, 시내버스에서 모두 사용할 수 있으며, 탈 때와 내릴 때 개찰구에 카드를 대면 정확한 요금이 자동으로 차감됩니다. 지하철을 하루 4회 이상 탄다면 엔조이 에코 카드를 사세요. 평일 ¥820, 토·일요일과 공휴일 ¥620입니다(오사카 메트로, ${CHECKED} 확인).`,
    },
    {
      q: "오사카 교통비는 하루에 얼마인가요?",
      a: "엔조이 에코 카드로 오사카 메트로와 오사카 시티버스를 무제한으로 타면 ¥620~¥820(주말 가격과 평일 가격)이고, ICOCA로 타면 1회 ¥190~¥390입니다. 난바, 오사카성, 우메다, 덴노지를 하루에 도는 일정은 일반 요금으로 ¥1,010이므로, 이 카드를 사면 평일에는 ¥190, 주말에는 ¥390이 절약됩니다. 요금은 오사카 메트로 기준이며 2026년 11월 20일과 23일에 확인했습니다.",
    },
    {
      q: "오사카에서 1일권을 살 만할까요?",
      a: "예, 도쿄보다 살 만한 경우가 많습니다. 평일 ¥820 엔조이 에코 카드는 ¥240 구간을 4회 이상 타면 더 저렴하며, 관광으로 하루를 보내면 쉽게 채울 수 있는 횟수입니다. 토·일요일과 공휴일에는 ¥620으로 내려가 3회 이상이면 더 저렴합니다. 미도스지선 우메다~난바는 1회 ¥240입니다. 2일권인 오사카 메트로 패스(¥1,800)는 더 이상 판매하지 않으며, 낮부터 다음 날 저녁까지 다닌다면 ¥1,200 요오코시 30h 패스로 오사카 메트로를 30시간 탈 수 있습니다.",
    },
    {
      q: "오사카에서 Suica를 쓸 수 있나요?",
      a: "예. Suica는 오사카 메트로, JR 서일본, 간사이 지역 대부분의 사철에서 사용할 수 있습니다. 도쿄에서 쓰던 Suica가 있다면 충전해서 오사카에서도 그대로 쓰면 되며, ICOCA를 따로 살 필요가 없습니다. 두 카드는 일본 전역에서 서로 호환됩니다.",
    },
    {
      q: "엔조이 에코 카드와 요오코시 30h 패스 중 유메시마까지 갈 수 있는 것은?",
      a: `요오코시 30h 패스뿐입니다. 오사카 메트로의 엔조이 에코 카드 페이지에는 유메시마역이 제외되어 있습니다. ¥1,200 요오코시 30h 패스(어린이 ¥600)는 유메시마를 포함한 오사카 메트로 전 노선에서 첫 사용부터 30시간 동안 사용할 수 있지만 버스는 탈 수 없으며, e METRO 앱과 SURUTTO QRtto 사이트에서 2026년 10월 1일부터 2027년 9월 30일까지 판매합니다. 시내에서 하루만 다닌다면 ¥620~¥820 엔조이 에코 카드가 더 저렴합니다. ${CHECKED} 확인.`,
    },
  ],
  related: [
    { href: "/ko/guides/transport/kintetsu-rail-pass", title: "긴테쓰 레일 패스 2026: 1일, 2일, 5일권 가격과 살 만할까" },
    { href: "/guides/attractions/where-to-stay-in-osaka", title: "오사카 숙소 위치 2026: 난바, 우메다, 신오사카 비교(영어)" },
    { href: "/ko/guides/attractions/osaka-castle-tickets", title: "오사카성 천수각 입장료 2026: 시간, 주유패스" },
    { href: "/ko/guides/attractions/umeda-sky-building-tickets", title: "우메다 스카이 빌딩 전망대 입장권 가격 2026: ¥2,000" },
    { href: "/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "가이유칸 입장권: 성인 ¥2,700~3,500" },
    { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "오사카 출발 교토·나라 1일 투어(영어)" },
    { href: METRO_PASS, title: "오사카 메트로 1일권 2026: ¥820 vs 주유패스" },
    { href: AIRPORT, title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
    { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
    { href: "/ko/guides/transport/kyoto-transportation", title: "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스" },
    { href: "/guides/transport", title: "일본 교통 가이드 더 보기(영어) →" },
    { href: "/ko/guides/transport/haruka-vs-nankai-rapit", title: "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간" },
    { href: "/ko/guides/attractions/usj-tickets-express-pass", title: "유니버셜 스튜디오 재팬 익스프레스 패스 2026 가격·종류" },
  ],
  banner: {
    title: "Suica IC 카드 미리 주문하기",
    desc: "오사카, 교토, 도쿄에서 모두 사용할 수 있습니다. 역에서 줄을 서지 않고, 도착하면 바로 개찰구를 통과할 수 있습니다.",
    cta: "클룩에서 Suica 보기 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoOsakaTransportationPage({ updated }: { updated: PageUpdated }) {
  return <OsakaTransportIntl copy={copy} updated={updated} />;
}
