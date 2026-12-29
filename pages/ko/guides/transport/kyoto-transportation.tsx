import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KyotoTransportationIntl, {
  CHECKED_ISO,
  L,
  OFFICIAL_REL,
  PASS_CHECKED_ISO,
  RECHECKED_ISO,
  SRC,
  arrivalItems,
  dl,
  sameDayItems,
  type KyotoTransportationCopy,
} from "../../../../components/KyotoTransportationIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Korean edition of /guides/transport/kyoto-transportation (task jtk-20261229-TR02). The same
 * sections, tables, fares, check dates and Klook products as the English page; the layout and the
 * constants are components/KyotoTransportationIntl.tsx.
 *
 * Title: "교토 교통" with "버스·지하철" and "교통패스" (kyoto.travel ko, tsunagujapan ko, gltjp ko;
 * checked 28 Dec 2026). Sight names as Korean readers search them: 금각사, 기요미즈데라, 후시미이나리,
 * 아라시야마; the city bus is 시버스 and the day ticket 교토 지하철·버스 1일권, as on the other ko pages.
 */

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/transport/kyoto-transportation";
const CHK = dl(CHECKED_ISO, LOCALE);
const PASS = dl(PASS_CHECKED_ISO, LOCALE);
const RE = dl(RECHECKED_ISO, LOCALE);
const EN = "(영어)";
const X = { target: "_blank", rel: OFFICIAL_REL } as const;

const TITLE = "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스";
const H1 = "교토 교통 완벽 정리 2026: 교토 버스 ¥230, 교토 지하철 ¥220~¥360 요금과 교통패스";
const DESC =
  "교토 교통 2026: 교토 버스 ¥230, 교토 지하철 ¥220~¥360, 교통패스 1일권 ¥1,100. 현금·ICOCA 결제와 명소별 경로.";

const faq = [
  {
    q: "교토 버스는 무료인가요?",
    a: "아니요. 교토 시버스는 관광객에게 무료가 아닙니다. 균일 요금은 성인 ¥230, 어린이 ¥120이며, EX100·EX101 관광특급버스는 성인 ¥500, 어린이 ¥250입니다. 지하철·버스 1일권을 가진 승객은 추가 요금을 내지 않습니다.",
  },
  {
    q: "교토 버스에서 현금으로 낼 수 있나요?",
    a: "네. 내릴 때 동전이나 ¥1,000 지폐로 요금을 결제합니다. 요금함에서 거스름돈이 나오지만 ¥2,000, ¥5,000, ¥10,000 지폐는 쓸 수 없으므로 타기 전에 바꿔 두세요. ICOCA, Suica 등 교통 IC 카드는 버스와 지하철에서 쓸 수 있습니다. 신용·체크카드의 비접촉 결제는 아직 쓸 수 없습니다(교토시는 2028년 3월까지 도입할 계획입니다).",
  },
  {
    q: "2026년에 교토 버스 1일권이 있나요?",
    a: "버스 전용 1일권은 없습니다. 교토시는 ¥700 버스 1일 승차권 판매를 2023년 9월 30일에 끝냈고, 2024년 3월 31일 이후에는 쓸 수 없게 되었습니다. 지금 시버스에 쓸 수 있는 1일권은 ¥1,100(어린이 ¥550)의 지하철·버스 1일권이며, 5번째 승차부터 개별 요금보다 저렴해집니다. JR 열차와 란덴에는 쓸 수 없습니다.",
  },
  {
    q: "교토 버스에서 ICOCA를 쓸 수 있나요?",
    a: "네. 교토 시버스는 ICOCA, Suica 등 교통 IC 카드를 사용할 수 있습니다. 내릴 때 요금함 단말기에 카드를 약 1초 대고, 잔액이 부족하면 나머지를 현금으로 냅니다. 카드를 사용해도 ¥230 요금 할인은 적용되지 않고, 1일권은 별도 승차권이라 교통 IC 카드에 등록할 수 없습니다.",
  },
  {
    q: "관광객은 교토 버스 요금을 더 내게 되나요?",
    a: "그럴 가능성은 있지만 아직은 아닙니다. 교토시는 2027회계연도 안에 시민 우대 요금제를 도입할 계획입니다. 시민 ¥200, 그 외 승객 약 ¥350~¥400이며 정부의 인가가 필요하고, 1일권은 검토 중입니다. 2026년 12월 11일 기준으로 적용 중인 요금은 시민과 관광객 모두 ¥230 균일 요금뿐입니다.",
  },
];

const copy: KyotoTransportationCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE.ko, { label: "교토 교통 완벽 정리" }],
  updatedPrefix: (label) => `${label} 업데이트`,
  heroSubtitle: (
    <>
      교토의 교통 정보를 한 페이지에 정리했습니다. 교통수단별 요금, 현금과 IC 카드로 요금을 결제하는 방법, 그리고 교토역에서 주요 명소까지 가장 빠른
      버스·지하철·열차를 확인할 수 있습니다.
    </>
  ),
  badges: [`${RE} 확인`, "명소별 이동 방법", "공식 요금"],
  answer: (
    <>
      <strong>
        교토 시버스는 성인 ¥230(어린이 ¥120) 균일 요금이고, 지하철은 거리에 따라 ¥220~¥360입니다. 둘 다 현금이나 ICOCA, Suica 같은 IC
        카드로 요금을 결제할 수 있습니다.
      </strong>{" "}
      버스는 내릴 때 동전이나 ¥1,000 지폐로 요금을 결제합니다. 요금함에서 거스름돈이 나오지만 ¥2,000, ¥5,000, ¥10,000 지폐는 받지 않고, 신용·체크카드의
      비접촉 결제도 아직 쓸 수 없습니다. 도입을 추진 중인 시민·관광객 차등 요금제(시민 ¥200, 관광객 약 ¥350~¥400)는 빨라도 2027회계연도에 시행되며 {RE}{" "}
      기준으로는 적용되지 않으므로, 관광객도 시민과 동일한 ¥230을 냅니다.
    </>
  ),
  pay: {
    headers: ["결제 방법", "시버스", "지하철"],
    rows: [
      ["추천: 현금 또는 IC 카드, 버스 ¥230 / 지하철 ¥220~¥360", "내릴 때 결제", "자동발매기에서 승차권을 구입하거나 IC 카드로 개찰구 통과"],
      ["현금", "동전 또는 ¥1,000 지폐, 거스름돈 지급. ¥2,000~¥10,000 지폐는 사용 불가", "모든 역에 자동발매기"],
      ["IC 카드(ICOCA, Suica, PASMO, PiTaPa 등)", "사용 가능. 하차 시 단말기에 한 번 태그", "가능"],
      ["신용·체크카드의 비접촉 결제", "아직 불가(2028년 3월까지 도입 예정)", "아직 불가(2028년 3월까지 도입 예정)"],
      ["지하철·버스 1일권", "¥1,100(어린이 ¥550), 무제한", "포함"],
    ],
    note: (
      <>
        마지막 확인: {RE}.{" "}
        <a href={SRC.busFares} {...X}>교토 시버스 요금</a>,{" "}
        <a href={SRC.subwayFares} {...X}>지하철 요금</a>,{" "}
        <a href={SRC.howToRideBusEn} {...X}>버스 타는 방법</a>,{" "}
        <a href={SRC.residentFare} {...X}>시민 우대 요금제 계획</a>(교토시 교통국).
      </>
    ),
  },
  routeAnswer: (
    <>
      <strong>
        교토역에서 후시미이나리(Fushimi Inari)는 JR 나라선으로 5분, 기요미즈데라(Kiyomizu-dera)는 토요일·일요일·공휴일에 ¥500 EX100 또는
        EX101 버스로 고조자카까지 12분, 이후 도보 10분, 금각사(Kinkaku-ji)는 지하철 가라스마선으로 기타오지(¥260)까지 간 뒤 ¥230의 205번
        또는 204번 버스를 탑니다.
      </strong>{" "}
      기온은 EX100으로 17분, 은각사는 30분이고, 아라시야마(Arashiyama)는 JR 쾌속열차로 사가아라시야마역까지 약 11분입니다. 시버스는 ¥230
      균일 요금으로 무료가 아니고, 지하철은 ¥220~¥360이며, ¥1,100 지하철·버스 1일권은 5번째 승차부터 개별 요금보다 저렴해집니다.
      교토시가 계획 중인 시민 외 버스 요금 약 ¥350~¥400은 {RE} 기준으로 적용되지 않습니다. 각 명소까지의 자세한 이동 경로는{" "}
      <a href="#routes" style={L}>아래 표 ↓</a>에서 확인할 수 있습니다.
    </>
  ),
  gettingTo: (
    <>
      도쿄에서 오는 신칸센, 간사이 공항에서 오는 하루카, JR 패스가 더 저렴한지 등 교토까지 오는 방법의 요금은{" "}
      <Link href="/guides/transport" hrefLang="en" style={L}>일본 교통 가이드{EN}</Link>에 정리했습니다. 간사이 공항에 도착한다면
      하루카, 교토역행 리무진 버스, 호텔까지 가는 셔틀을{" "}
      <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={L}>간사이 공항에서 교토 가는 법{EN}</Link>에서
      비교했습니다. 이 페이지는 교토 시내에 도착한 뒤 명소별 경로를 다룹니다. ¥1,100짜리 1일권이 자신의 일정에서 더 저렴한지는 승차 횟수별로{" "}
      <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={L}>교토 지하철·버스 1일권, 살 만할까?{EN}</Link>{" "}
      가이드에서 계산했습니다.
    </>
  ),
  routes: {
    label: "경로",
    h2: "교토역에서 각 명소까지 어떻게 갈까?",
    intro: (
      <>
        후시미이나리와 아라시야마는 JR, 금각사는 지하철 가라스마선과 버스, 기요미즈데라·기온·은각사는 토요일·일요일·공휴일이라면 EX
        버스(다른 날은 ¥230 시버스)를 탑니다. 소요 시간은 운영사가 공개한 수치이며 대기 시간은 포함되지 않습니다.
      </>
    ),
    caption: (
      <>
        시버스, EX 버스, 지하철 요금과 소요 시간, 후시미이나리와 기요미즈데라까지의 이동 방법은 {RE} 확인. JR 사가노선, 엔마치, 도후쿠지 경로는{" "}
        {CHK} 확인(JR 서일본 JR Odekake, kyoto.travel). 지하철 요금은 3~7km 구간입니다.
      </>
    ),
    headers: ["목적지", "경로", "소요 시간", "성인 요금"],
    verdict:
      "추천: 후시미이나리(5분)와 아라시야마(약 11분)는 JR, 금각사는 지하철과 ¥230 버스, 기요미즈데라·기온·은각사는 토요일·일요일·공휴일에 ¥500 EX 버스.",
    rows: [
      { to: "기요미즈데라", route: "토요일·일요일·공휴일에 EX100 또는 EX101로 고조자카까지 간 뒤 걸어서 약 10분", time: "약 12분 + 도보 10분", fare: "¥500" },
      { to: "기요미즈데라(시버스)", route: "교토역에서 206번 또는 100번 시버스로 고조자카까지 간 뒤 걸어서 약 10분", time: "공개되지 않음", fare: "¥230" },
      { to: "기요미즈데라(매일)", route: "JR 나라선으로 도후쿠지까지 가서 게이한선으로 기요미즈고조까지 간 뒤 걸어서 약 20분", time: "약 25분 + 환승 시간", fare: "JR + 게이한 요금" },
      { to: "금각사", route: "지하철 가라스마선으로 기타오지까지 가서 205번 또는 204번 버스로 킨카쿠지미치까지", time: "약 15분 + 15분", fare: "¥260 + ¥230" },
      { to: "금각사(JR 이용)", route: "JR 사가노선으로 엔마치까지 가서 204번 또는 205번 버스로 킨카쿠지미치까지", time: "약 7~11분 + 9분", fare: "JR 요금 + ¥230" },
      { to: "후시미이나리", route: "8~10번 승강장에서 JR 나라선으로 이나리역까지. 신사는 이나리역 출구 바로 앞에 있습니다", time: "약 5분", fare: "JR 요금" },
      { to: "아라시야마", route: "JR 사가노선 쾌속으로 사가아라시야마까지 간 뒤 도게쓰교까지 걸어서 약 8분", time: "쾌속으로 약 11분", fare: "JR 요금" },
      { to: "기온", route: "토요일·일요일·공휴일에 EX100으로 기온까지", time: "약 17분", fare: "¥500" },
      { to: "은각사", route: "토요일·일요일·공휴일에 EX100으로 긴카쿠지마에까지", time: "약 30분", fare: "¥500" },
      { to: "은각사(매일)", route: "지하철 가라스마선으로 이마데가와까지 간 뒤 시버스. 교토시도 직행 버스 대신 이 경로를 권장합니다", time: "공개되지 않음", fare: "지하철 + ¥230" },
    ],
    note: (
      <>
        마지막 확인: {RE}(시버스, EX 버스, 지하철, 후시미이나리, 기요미즈데라행 교통편. JR 사가노선과 엔마치행 교통편은 {CHK}). 출처:{" "}
        <a href={SRC.fareBusJa} {...X}>교토 시버스 요금</a>,{" "}
        <a href={SRC.fareTikaJa} {...X}>교토 지하철 요금</a>,{" "}
        <a href={SRC.limitedExpressJa} {...X}>EX100 / EX101 관광특급버스</a>,{" "}
        <a href={SRC.jrOdekake} {...X}>JR 서일본 Odekake</a>,{" "}
        <a href={SRC.kyotoTravel} {...X}>kyoto.travel</a>,{" "}
        <a href={SRC.inari} {...X}>후시미이나리 신사 교통</a>,{" "}
        <a href={SRC.kiyomizu} {...X}>기요미즈데라 교통</a>.
      </>
    ),
    more: (
      <>
        이 이동들이 실제 하루 일정에서 어떻게 이어지는지는{" "}
        <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={{ fontWeight: 600 }}>교토에서 즐길 거리{EN}</Link>를 보거나,{" "}
        <Link href="/guides/attractions/kyoto-1-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>교토 1일 일정{EN}</Link>,{" "}
        <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>교토 2일 일정{EN}</Link>,{" "}
        <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>교토 3일 일정{EN}</Link>을 순서대로
        따라가 보세요. JR 이나리역은{" "}
        <Link href="/guides/attractions/fushimi-inari-tour" hrefLang="en" style={{ fontWeight: 600 }}>후시미이나리 투어 가이드{EN}</Link>의
        산행 시간을 계산하는 출발점이기도 합니다. 아라시야마에서는{" "}
        <Link href="/ko/guides/attractions/sagano-romantic-train-tickets" style={{ fontWeight: 600 }}>사가노 토롯코 열차</Link>가
        사가아라시야마역에서 조금 걸으면 나오는 곳에서 출발합니다.
      </>
    ),
  },
  quick: {
    label: "한눈에 보기",
    stats: [
      ["대부분의 여행자에게 추천", "지하철과 JR 위주로 이동하고 마지막 구간만 버스 이용"],
      ["지하철·버스 1일권", "¥1,100(성인)"],
      ["IC 카드 사용 가능", "버스, 지하철, JR, 란덴"],
    ],
    cta: "Klook에서 Suica 교통카드 구매하기 →",
  },
  fares: {
    label: "요금 개요",
    h2: "교토 버스·지하철·열차 요금은 얼마일까?",
    intro: (
      <>
        시버스는 ¥230 균일, EX100·EX101은 ¥500, 지하철은 거리에 따라 ¥220~¥360, 란덴은 ¥250 균일입니다. 이동 거리가 긴 구간은 열차나
        지하철로 가고, 마지막 구간만 버스를 타세요. 노선마다 요금을 따로 냅니다.
      </>
    ),
    caption: (
      <>
        편도 요금. 시버스, EX 버스, 지하철은 {RE} 교토시 교통국에서 확인, 게이한과 게이후쿠 전철은 {CHK} 확인.
      </>
    ),
    headers: ["교통수단", "이럴 때 이용", "성인", "어린이", "IC 카드"],
    rows: [
      { mode: "시버스(균일 요금 구간)", useFor: "사찰까지 마지막 구간", adult: "¥230", child: "¥120", ic: "가능" },
      { mode: "관광특급버스 EX100 / EX101", useFor: "교토역에서 기요미즈데라, 기온, 은각사까지(토요일·일요일·공휴일)", adult: "¥500", child: "¥250", ic: "가능" },
      { mode: "지하철(가라스마선, 도자이선)", useFor: "남북·동서 간선을 빠르게 이동", adult: "거리에 따라 ¥220~¥360", child: "¥110~¥180", ic: "가능" },
      { mode: "게이한: 기온시조 → 후시미이나리", useFor: "버스 없이 시내에서 신사까지", adult: "¥240", child: "확인하지 않음", ic: "가능" },
      { mode: "게이한: 기온시조 → 기요미즈고조", useFor: "강변에서 기요미즈데라까지 걷는 경로", adult: "¥180", child: "확인하지 않음", ic: "가능" },
      { mode: "란덴(게이후쿠), 전 구간", useFor: "시조오미야 또는 도자이선에서 아라시야마까지", adult: "¥250 균일", child: "¥120", ic: "가능" },
      { mode: "JR 보통열차와 한큐", useFor: "후시미이나리, 아라시야마, 오사카", adult: "거리에 따라 다름: 운영사에서 확인", child: "거리에 따라 다름", ic: "가능" },
    ],
    note: (
      <>
        마지막 확인: {RE}(교토시 교통국 관련 항목). 확인한 공식 출처에는 이 구간들의 JR과 한큐 요금이 나와 있지 않아 싣지 않았습니다. 출발 전에
        교통 운영사의 요금 조회 서비스를 이용하세요. 택시와 대여 자전거도 같은 이유로 표에 포함하지 않았습니다. JR, 한큐, 게이한, 신칸센 등 도시 간 열차와 요금은{" "}
        <Link href="/guides/transport/osaka-to-kyoto" hrefLang="en">오사카에서 교토 가는 법{EN}</Link>에 있습니다.
      </>
    ),
    carH3: "교토는 차 없이 다니기 쉬울까?",
    carPara: (
      <>
        네. 교토에서는 차가 필요 없습니다. 이 페이지의 모든 명소에 교토역에서 가는 열차나 버스 경로가 있고, 자동차로 이동하면 버스와 마찬가지로
        교통 정체를 겪게 됩니다. 어려운 점은 타는 순서를 정하는 것이고, 그래서 위의 경로 표는 열차부터 시작합니다. 교통수단이 전혀 필요 없는 주요 유료
        명소도 하나 있습니다. teamLab의 공식 수치로 팀랩 바이오보텍스 교토(teamLab Biovortex Kyoto)는 교토역 하치조 동쪽 출구에서 걸어서
        7분이며, 예약 방법은{" "}
        <Link href="/ko/guides/attractions/teamlab-kyoto-tickets">팀랩 바이오보텍스 교토 입장권·운영 시간 가이드</Link>에 정리했습니다.
      </>
    ),
  },
  busFree: {
    label: "버스 요금",
    h2: "교토 버스는 무료일까?",
    para: (
      <>
        아니요. 교토 시버스는 무료가 아닙니다. 균일 요금은 <strong>성인 ¥230, 어린이 ¥120</strong>이며 {RE}에 확인했습니다. 탈 때마다
        내지 않고 타는 방법은 ¥1,100 지하철·버스 1일권을 사는 것뿐입니다.
      </>
    ),
    howMuchH3: "교토 버스 요금은 얼마일까?",
    howMuchPara: (
      <>
        균일 요금 구간 안에서는 어디서 타도 성인 1회 ¥230입니다. EX100·EX101 관광특급버스는 ¥500(어린이 ¥250)입니다. 균일 요금 구간 밖에서
        승차 구간에 따라 요금을 내는 버스는 타고 내리는 곳에 따라 요금이 달라지므로, 탑승 시 번호표(정리권)를 뽑으세요.
      </>
    ),
    touristH3: "관광객의 교토 버스 요금이 오를까?",
    touristPara: (
      <>
        계획은 있지만 아직 정해지지 않았습니다. 2026년 11월 11일에 마지막으로 갱신된 교토시 계획은 2027회계연도(2027년 4월~2028년 3월)
        안에 균일 요금 구간에 시민 우대 요금제를 도입하는 것으로, <strong>시민 ¥200</strong>, <strong>그 외 승객 약 ¥350~¥400</strong>
        입니다. 시 조례 개정과 정부의 인가가 아직 필요하고, 지하철·버스 1일권을 어떻게 할지는 &quot;검토 중&quot;으로 나와 있습니다. {RE}{" "}
        기준으로 적용 중인 요금은 ¥230뿐이며, 1일권은 ¥1,100입니다. 출처:{" "}
        <a href={SRC.residentFare} {...X}>교토시 교통국, 시민 우대 요금제 개요</a>.
      </>
    ),
  },
  cityBus: {
    label: "시버스",
    h2: "교토 시버스는 어떻게 탈까?",
    intro: (
      <>
        대부분의 버스는 뒷문으로 타고 내릴 때 앞쪽에서 요금을 냅니다. EX100과 EX101은 반대로 앞문으로 타면서 요금을 냅니다. 이 차이는 EX
        버스가 운행을 시작한 2024년 6월 1일부터 이어지고 있습니다.
      </>
    ),
    tips: [
      {
        title: "대부분의 버스: 뒷문으로 타고, 내릴 때 앞에서 결제",
        desc: "교토 시버스의 공식 안내에 따르면 뒷문으로 타고, 하차 버튼을 누른 뒤, 내릴 때 앞쪽에서 요금을 냅니다. 균일 요금 버스에서는 내릴 때 요금함의 카드 단말기에 IC 카드를 약 1초 동안 태그하면 됩니다.",
      },
      {
        title: "EX100과 EX101은 반대 방식",
        desc: "관광특급버스는 앞문으로 타면서 요금을 내거나 패스를 보여 주고, 뒷문으로 내립니다. 교토에서는 버스에 따라 승하차·요금 결제 방식이 다르므로 주의하세요.",
      },
      {
        title: "현금으로 낼 때",
        desc: "요금함에서 거스름돈이 나오며, ¥500 동전과 ¥1,000 지폐는 그대로 넣을 수 있습니다. ¥2,000, ¥5,000, ¥10,000 지폐는 타기 전에 바꿔 두세요. 두 사람 이상의 요금을 함께 낸다면 먼저 운전기사에게 말하세요.",
      },
      {
        title: "알아 둘 노선은 100번, 101번, 205번",
        desc: "100번은 교토역과 고조자카, 기요미즈미치, 기온, 오카자키, 은각사를 잇습니다. 101번은 교토역과 고조자카 사이를 운행합니다. 205번은 교토역, 시조가와라마치, 킨카쿠지미치를 도는 순환 노선입니다.",
      },
    ],
  },
  crowds: {
    label: "혼잡",
    h2: "교토에서 붐비는 버스를 피하려면?",
    intro: (
      <>
        지하철이나 열차로 목적지 최대한 가까이까지 이동한 뒤, 마지막 한두 정류장만 버스를 타세요. 교토시의 2026년 가을 혼잡 대책도 같은 내용이며, 혼잡 완화 대책은
        히가시야마 지역에 집중되어 있습니다.
      </>
    ),
    tips: [
      {
        title: "열차를 먼저 타고 버스는 마지막에",
        desc: "교토시의 2026년 가을 안내도 이 페이지와 같은 방식입니다. 교토역에서 지하철로 기타오지까지 가서 버스로 금각사, 지하철로 이마데가와까지 가서 버스로 은각사, 지하철로 구조까지 가서 히가시야마 방면 버스를 탑니다.",
      },
      {
        title: "토요일·일요일·공휴일이라면 EX 버스",
        desc: "EX100과 EX101은 주요 명소에만 정차합니다. 현재 시간표에서 교토역 오전 출발은 약 9:00부터 12:30경까지 대략 7~8분 간격입니다. 이용할 날짜의 시간표를 확인하세요.",
      },
      {
        title: "가을에는 늦은 오후에 지하철로 갈아타기",
        desc: "2026년 10월 31일부터 11월 29일까지 토요일·일요일·공휴일에 교토시는 히가시야마산조(15:45~19:20)와 킨카쿠지미치에서 기타오지까지(15:00~17:30) 버스에서 지하철로 무료로 환승할 수 있도록 하고 있습니다. 이 시간대를 보면 교토시가 언제 버스 혼잡을 가장 줄이려 하는지 알 수 있습니다.",
      },
      {
        title: "출퇴근 시간을 피하고 앱을 확인",
        desc: "교토시 관광 사이트는 벚꽃과 단풍 철 외에 7:00~9:00과 18:00~19:00을 출퇴근 혼잡 시간으로 안내합니다. 교토 시버스의 Pocket Loca plus+ 앱에서 버스 위치와 혼잡도를 볼 수 있습니다.",
      },
      {
        title: "큰 여행 가방은 버스에 가지고 타지 않기",
        desc: "교토시는 큰 짐을 버스에 가지고 타지 말라고 요청합니다. 숙소까지의 당일 짐 배송 서비스나 역 내 짐 보관 서비스를 이용하거나, 그 구간은 열차나 택시를 타세요.",
      },
    ],
  },
  subway: {
    label: "빠른 이동",
    h2: "교토 지하철은 어떻게 이용할까?",
    intro: (
      <>
        교토 시영 지하철은 노선이 두 개뿐이며 가라스마오이케역에서 환승할 수 있습니다. 요금은 거리에 따라 ¥220~¥360(어린이 ¥110~¥180)이고 두 노선
        모두 IC 카드를 쓸 수 있습니다. 관광객 차량으로 버스가 막힐 때도 지하철은 정체 없이 다닙니다.
      </>
    ),
    lines: [
      {
        title: "가라스마선(남북)",
        desc: "북쪽 고쿠사이카이칸에서 교토역을 지나 남쪽 다케다까지 운행합니다. 주요 역은 교토역, 구조(히가시야마 방면 버스), 시조, 가라스마오이케, 이마데가와(은각사행 버스), 기타오지(금각사행 버스)입니다.",
      },
      {
        title: "도자이선(동서)",
        desc: "남동쪽 로쿠지조에서 서쪽 우즈마사텐진가와까지 운행합니다. 주요 역은 산조게이한, 히가시야마, 니조조마에, 그리고 아라시야마행 란덴으로 갈아타는 우즈마사텐진가와입니다.",
      },
      {
        title: "가라스마오이케에서 환승",
        desc: "두 노선은 교토의 주요 환승역인 가라스마오이케에서 교차합니다. 여기서 지하철망의 어느 역으로든 갈 수 있고, 지하철역이 없는 지역은 연결 버스 노선으로 갈 수 있습니다.",
      },
    ],
  },
  icoca: {
    label: "필수 준비물",
    h2: "교토 버스에서 ICOCA를 쓸 수 있을까?",
    paras: [
      <>
        네. 교토 시버스는 ICOCA, Suica, PASMO를 사용할 수 있습니다. 균일 요금 버스에서는 내릴 때 요금함 단말기에 카드를 약 1초 대고, 잔액이
        부족하면 나머지를 현금으로 냅니다. 같은 카드로 지하철 두 노선, JR 보통열차, 란덴도 탈 수 있지만, 1일권은 별도 승차권이라 교통 IC 카드에
        등록할 수 없습니다. {PASS} 확인: <a href={SRC.howToRide} {...X}>교토 시버스 타는 방법</a>.
      </>,
      <>
        Apple Wallet을 포함한 카드 발급 방법과 쓸 수 있는 Android 기종, 쓸 수 없는 기종은{" "}
        <Link href="/ko/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>일본 교통카드 가이드(Suica vs PASMO vs ICOCA)</Link>에
        정리했습니다. IC 카드를 사용해도 요금 할인은 적용되지 않지만, 버스를 이용할 때마다 동전을 꺼내지 않아도 됩니다.
      </>,
    ],
    cta: "Klook에서 Suica 교통카드 구매하기 →",
  },
  dayPass: {
    label: "1일권",
    h2: "2026년에 교토 버스 1일권이 있을까?",
    para: (
      <>
        버스 전용 1일권은 없습니다. ¥700 버스 1일 승차권은 2023년 9월 30일에 판매가 끝났고 2024년 3월 31일 이후에는 쓸 수 없게 되었으므로,
        시버스용 1일권은 <strong>¥1,100 지하철·버스 1일권</strong>(어린이 ¥550)입니다. 지하철 두 노선과 EX100·EX101을 포함한 모든 시버스에
        쓸 수 있지만, JR과 란덴에는 쓸 수 없습니다. ¥230 버스를 4번 타면 ¥920, 5번이면 ¥1,150이므로 5번째 승차부터 1일권이 더 저렴합니다.
        승차 횟수별 비교표, ¥800 지하철 1일권, 각 승차권을 사는 곳은{" "}
        <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={{ fontWeight: 600 }}>교토 지하철·버스 1일권{EN}</Link>{" "}
        가이드에 있습니다.
      </>
    ),
    note: (
      <>
        마지막 확인: {RE}. 출처: <a href={SRC.dayPass} {...X}>지하철·버스 1일권</a>,{" "}
        <a href={SRC.busDayPassWithdrawn} {...X}>버스 1일 승차권(판매 종료)</a>,{" "}
        <a href={SRC.fareBusJa} {...X}>시버스 요금</a>(교토시 교통국).
      </>
    ),
    more: (
      <>
        Klook에서 미리 바우처를 사 두고 도착 후 1일권으로 교환할 수도 있습니다. 오사카, 나라, 고베도 함께 간다면 JR 전용 패스인{" "}
        <Link href="/ko/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>JR 간사이 패스</Link>와
        비교해 보세요. 교토의 1일권으로는 탈 수 없는 이나리역과 사가아라시야마역까지 운행하는 JR 노선에 쓸 수 있습니다.
      </>
    ),
    passCta: "Klook에서 교토 지하철·버스 1일권 예약 →",
    kansaiCta: "Klook에서 간사이 패스 확인 →",
  },
  stay: {
    heading: "이동이 편한 숙소 위치",
    intro:
      "교토의 명소는 넓게 흩어져 있고, 명소까지 가는 버스는 성수기에 느리게 움직이므로 지하철역이나 버스 노선 기점 근처 호텔에 묵으면 이동 시간을 크게 줄일 수 있습니다. 100번·101번 버스 노선이나 지하철 두 노선이 지나는 곳에 묵으면 대부분의 사찰 일정을 환승 없이 짧은 도보로 시작할 수 있습니다.",
    areas: [
      {
        area: "교토역",
        why: "100번·101번 관광 버스 노선의 출발점이자 지하철 가라스마선 역이며, 간사이 공항에서 오는 하루카의 종점입니다.",
      },
      {
        area: "가라스마오이케 / 시조",
        why: "가라스마선과 도자이선이 교차하는 유일한 지점이라 버스 없이 도시의 양쪽으로 갈 수 있습니다.",
      },
      {
        area: "기온 / 히가시야마",
        why: "교토역에서 오는 100번 버스와 산조게이한·히가시야마역의 도자이선이 지나며, 기요미즈데라까지 걸어갈 수 있습니다.",
      },
    ],
  },
  gettingHere: {
    label: "교토 가는 법",
    h2: "도쿄나 간사이 공항에서 교토까지 어떻게 갈까?",
    para: (
      <>
        도쿄에서는 신칸센 노조미로 약 2시간 15분, 간사이 공항에서는 JR 하루카로 교토역까지 약 75분이며, JR 서일본의 WEST QR HARUKA
        편도 승차권(WEST QR HARUKA One-way Ticket)으로 ¥2,700입니다({PASS} 확인). 각 경로의 요금과 시간표는{" "}
        <Link href="/ko/guides/transport/tokyo-to-kyoto" style={{ fontWeight: 600 }}>도쿄에서 교토 가는 법</Link>에, 하루카와 리무진 버스,
        셔틀 비교는{" "}
        <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={{ fontWeight: 600 }}>간사이 공항에서 교토 가는 법{EN}</Link>
        에, 이타미 공항은{" "}
        <Link href="/ko/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>간사이 공항에서 오사카 가는 법</Link>에
        있습니다.
      </>
    ),
    harukaCta: "Klook에서 하루카 공항 특급 예약 →",
    jrPassCta: "Klook에서 JR 패스 예약 →",
  },
  bookingLead: "이동 중에 지도와 버스 노선을 보려면 모바일 데이터가 필요합니다.",
  tips: {
    label: "실용 팁",
    h2: "교토를 더 편하게 다니는 방법은?",
    items: [
      {
        title: "도착 전에 IC 카드 준비하기",
        desc: "휴대폰에 이미 카드가 있거나 공항에서 카드를 사 두면, 여행에서 가장 바쁜 날 교토역에서 발매기를 찾을 일이 하나 줄어듭니다.",
      },
      {
        title: "가까운 명소 사이는 걸어서",
        desc: "히가시야마 지역은 기요미즈데라에서 난젠지까지 이어지며, 전 구간을 도보로 1시간 이내에 이동할 수 있습니다. 버스가 지나치는 골목과 조용한 신사가 이 도보 코스의 매력입니다.",
      },
      {
        title: "도로가 좁은 관광지에서는 택시 이용 피하기",
        desc: "교토 중심부의 길은 좁고, 성수기에는 기온과 히가시야마 주변 차량이 천천히 움직입니다. 짧은 거리라면 대개 걸어가는 것이 더 빠릅니다.",
      },
      {
        title: "기다리기 전에 버스 위치 확인하기",
        desc: "교토 시버스의 Pocket Loca plus+ 앱으로 버스가 얼마나 가까이 왔는지, 얼마나 붐비는지 볼 수 있습니다. 기다릴지, 역까지 걸어갈지 가장 빨리 정할 수 있는 방법입니다.",
      },
    ],
  },
  faqHeading: "자주 묻는 질문",
  faq,
  related: [
    { href: "/guides/attractions/arashiyama-bamboo-forest-tour", title: `아라시야마 대나무숲 투어(2026): 좋은 시간대, 투어, 교토에서 가는 경로${EN}` },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: `교토 3일 일정(2026): 날짜별 일정과 예약할 것${EN}` },
    { href: "/guides/attractions/things-to-do-kyoto", title: `교토에서 즐길 거리${EN}` },
    { href: "/ko/guides/attractions/sagano-romantic-train-tickets", title: "사가노 토롯코 열차 티켓: 12/30~2/28 동절기 운행 중단" },
    { href: "/guides/attractions/fushimi-inari-tour", title: `후시미이나리 투어 2026: 산행 시간, 운영 시간, 좋은 시간대${EN}` },
    { href: "/guides/attractions/kyoto-2-day-itinerary", title: `교토 2일 일정(2026): 장소별 시간과 숙소 위치${EN}` },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: `교토 숙소 위치(2026): 노선과 이동 시간으로 비교한 지역${EN}` },
    { href: "/ko/guides/attractions/kansai-area-pass", title: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교" },
    { href: "/guides/transport/kyoto-subway-bus-pass", title: `교토 지하철·버스 1일권, 살 만할까?(2026)${EN}` },
    { href: "/ko/guides/transport/ic-cards-japan", title: "일본 교통카드 추천 2026: 스이카·파스모·이코카" },
    { href: "/ko/guides/transport/jr-pass-guide", title: "JR 패스 구매 방법 2026: 10월 1일 새 가격과 더 저렴한지" },
    { href: "/ko/guides/transport/osaka-airport-transfer", title: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스" },
    { href: "/guides/transport", title: `일본 교통 가이드 전체${EN}` },
  ],
  banner: {
    title: "eSIM을 잊지 마세요",
    desc: "Google 지도와 실시간 버스 위치 확인에는 모바일 데이터가 필요합니다. 일본 eSIM이 있으면 공항을 나서기 전부터 연결되며, SIM 카드를 교체할 필요도 없고 로밍 요금도 발생하지 않습니다.",
    cta: "일본 eSIM 추천 보기 →",
    href: "/ko/guides/esim/best-esim-japan",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoKyotoTransportationPage({ updated }: { updated: PageUpdated }) {
  return (
    <KyotoTransportationIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      prepArrival={
        <KlookTripPrep
          label="도착 전 예약"
          heading="교토 도착 전에 예약할 것"
          headingLevel={3}
          intro="버스·지하철 승차권과 1일권은 모두 당일 교토에서 삽니다. 아래 네 가지는 다릅니다. 가이드 투어는 날짜별로 판매되고, JR 서일본은 WEST QR 간사이 패스와 하루카 편도 승차권을 일본 국내가 아닌 해외 여행사를 통해서만 판매합니다. 출국 전에 날짜, 상품별 취소 조건, 휴대폰의 모바일 데이터를 확인하세요."
          items={arrivalItems(LOCALE, [
            {
              label: "교토 1일 투어: 후시미이나리, 아라시야마, 기요미즈데라",
              ctaLabel: "교토 1일 투어 보기 →",
              why: "후시미이나리, 아라시야마, 기요미즈데라는 교토역에서 각각 다른 경로로 갑니다. 가이드 투어를 이용하면 환승 경로를 직접 알아볼 필요 없이 하루에 둘러볼 수 있습니다. 투어는 날짜별로 판매되므로 출국 전에 날짜와 취소 조건을 확인하세요.",
            },
            {
              label: "JR 서일본 간사이 패스(1~4일)",
              ctaLabel: "간사이 패스 보기 →",
              why: "교토의 1일권으로는 탈 수 없는 이나리역과 사가아라시야마역까지 운행하는 JR 노선, 그리고 간사이 공항에서 오는 하루카에 쓸 수 있습니다. JR 서일본은 WEST QR 패스를 일본 국내가 아닌 해외 여행사를 통해서만 판매합니다.",
            },
            {
              label: "JR 특급 하루카 승차권",
              ctaLabel: "하루카 승차권 보기 →",
              why: "간사이 공항에서 교토역까지 갈아타지 않고 갑니다. JR 서일본 페이지 기준 WEST QR HARUKA 편도 승차권은 ¥2,700이며, 패스와 마찬가지로 일본 국내 여행사에서는 살 수 없습니다.",
            },
            {
              label: "Klook 일본 eSIM",
              ctaLabel: "Klook eSIM 옵션 보기 →",
              why: "버스 도착 예정 정보, 교토시의 혼잡도 앱, 교통 운영사의 요금 조회 서비스를 버스 정류장에서 확인하려면 모바일 데이터가 필요합니다.",
            },
          ])}
        />
      }
      prepSameDay={
        <KlookTripPrep
          label="1일권과 함께 예약"
          heading="1일권과 함께 예약하면 좋은 상품"
          intro="시내 이동은 1일권과 IC 카드로 해결됩니다. 시내 교통 외에 필요한 예약은 다음과 같습니다. 경로를 짜고 싶지 않다면 가이드 투어, 철도 노선 근처 숙소, 신칸센, 실시간 버스 위치를 볼 모바일 데이터입니다."
          items={sameDayItems(LOCALE, [
            {
              label: "교토 하루 관광 버스 투어",
              ctaLabel: "교토 버스 투어 보기 →",
              why: "금각사, 후시미이나리, 아라시야마는 도시의 서로 다른 세 방향에 있으므로, 환승을 하나하나 직접 계획하는 대신 선택할 수 있는 방법입니다.",
            },
            {
              label: "교토 후시미이나리 신사 소규모 도보 투어",
              ctaLabel: "후시미이나리 도보 투어 보기 →",
              why: "후시미이나리는 교토역에서 JR로 약 5분이라 아침 열차 일정에 맞추기 쉽습니다. 투어 시간은 3시간입니다.",
            },
            {
              label: "아라시야마 투어(사가노 토롯코 열차 선택 가능)",
              ctaLabel: "아라시야마 투어 보기 →",
              why: "교토의 1일권은 둘 다 아라시야마까지 가는 JR에 쓸 수 없으므로, 요금과 계획에 드는 수고를 가이드 투어 가격과 비교해 볼 만합니다.",
            },
            {
              label: "교토역 주변 호텔",
              ctaLabel: "Klook에서 교토역 호텔 보기 →",
              why: "JR 나라선·사가노선, 지하철 가라스마선, EX 버스가 모두 여기서 출발하므로, 이 페이지의 경로 대부분이 호텔 앞에서 시작됩니다.",
            },
            {
              label: "가라스마오이케 / 시조 주변 호텔",
              ctaLabel: "Klook에서 가라스마오이케 호텔 보기 →",
              why: "가라스마선과 도자이선이 교차하는 유일한 지점이라, 1일권을 쓰는 날 두 지하철 노선이 모두 가깝습니다.",
            },
            {
              label: "교토 ↔ 도쿄 신칸센 승차권",
              ctaLabel: "도쿄 ↔ 교토 승차권 보기 →",
              why: "IC 카드로는 신칸센을 탈 수 없으며, Klook은 이 구간을 날짜와 좌석 등급별로 판매합니다.",
            },
            {
              label: "Klook 일본 eSIM",
              ctaLabel: "Klook eSIM 옵션 보기 →",
              why: "Pocket Loca plus+와 교통 운영사의 요금 조회 서비스를 버스 정류장에서 확인하려면 모바일 데이터가 필요합니다.",
            },
          ])}
        />
      }
    />
  );
}
