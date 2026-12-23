import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import {
  asakusaKimonoAiwafukuNo1,
  asakusaKimonoTeaCeremony,
  asakusaKimonoYae,
  asakusaTableKimonoTeaCeremony,
  kyotoGionChairTeaCeremony,
  kyotoGionKimonoTeaCeremony,
  kyotoHighlightBusTour,
  kyotoNaraArashiyamaTour,
  shibuyaChaAnTeaCeremony,
  teaCeremonySameDayPrep,
  teaCeremonyTokyoBookBefore,
  teaCeremonyTokyoSameDayPrep,
  tokyoCasualTeaCeremony,
  tokyoMatchaKimonoTeaCeremony,
  tokyoMatchaTeaCeremonyExpert,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import GygCompare, { GygCompareButton } from "../../../../components/GygCompare";
import { gygJapanTeaCeremonies, gygKyotoTeaCeremonies, gygTokyoTeaCeremonies } from "../../../../lib/gyg-links";
import { articleJsonLd } from "../../../../lib/structured-data";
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

// Mirrors the English guide (pages/guides/attractions/tea-ceremony-japan.tsx) as of 18 December 2026,
// section for section (task jtk-20261218-TR03). Every price, time and source comes from that page
// (venues checked 11 December 2026); none was added for this edition. The title leads with 도쿄 다도
// 체험 (Naver / Google Korea); 일본 다도 체험, 교토 다도 체험 예약 and 기모노 다도 are in the body and FAQ.
//
// 22 Dec 2026 (task jtk-20261222-R04): mirrors the English page as of 22 December 2026 — venues
// re-read, Chazen Ginza kimono plan paused, Chinzanso ¥180,000 for 7–12 and kimono dressing from
// ¥22,000, Imperial Hotel Toko-an added, new "free tea ceremony" H2 and flow / manners lists, table
// re-sorted by published price. The "what to wear" FAQ was dropped; 기모노 다도 stays in the body.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/tea-ceremony-japan";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "도쿄 다도 체험" }];

const CHECKED = dateLabel("2026-12-22", LOCALE);

// The Kyoto CTA of the English page (Klook 160630, near Kinkaku-ji), on the Korean locale path.
const TEA_CEREMONY_URL = klookFor(
  "https://affiliate.klook.com/redirect?aid=119070&aff_adid=1307860&k_site=https%3A%2F%2Fwww.klook.com%2Fen-US%2Factivity%2F160630-traditional-japanese-tea-ceremony-experience-in-kyoto%2F",
  LOCALE,
);

const OKURA_URL = "https://theokuratokyo.jp/experiences-and-activities/tea-ceremony/";
const MAIKOYA_TOKYO_URL = "https://mai-ko.com/tour/tea-ceremony-and-kimono-experience-tokyo/";
const MAIKOYA_SHINJUKU_URL = "https://mai-ko.com/tour/tea-ceremony-at-shinjuku-casual-clothes/";
const CHAZEN_GINZA_URL = "https://www.chazen-co.jp/ginza/";
const CHAZEN_ASAKUSA_URL = "https://www.chazen-co.jp/asakusa/";
const CHIKUSUIAN_URL = "https://www.chikusuian.com/exp/harajuku/";
const CHINZANSO_URL = "https://hotel-chinzanso-tokyo.com/activities/tea-ceremony-experience/";
const IMPERIAL_TOKOAN_URL = "https://www.tablecheck.com/en/shops/imperial-tokyo-tokoan/reserve";
const HAMARIKYU_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/facility/";
const HAMARIKYU_TOP_URL = "https://www.tokyo-park.or.jp/park/hama-rikyu/index.html";
const RIKUGIEN_URL = "https://www.tokyo-park.or.jp/park/rikugien/facility/";
const RIKUGIEN_TOP_URL = "https://www.tokyo-park.or.jp/park/rikugien/index.html";

const TITLE = "도쿄 다도 체험 2026: 10곳 가격·시간 비교";
const DESC =
  "도쿄 다도 체험 가격은 45~90분에 ¥3,500~¥5,720(아사쿠사·긴자·신주쿠·하라주쿠), 기모노 다도는 차젠 ¥8,000. 일본 다도 체험 10곳, 영어 진행 여부까지 비교.";

const linkStyle = { color: "var(--red)", fontWeight: 600 };

const asakusaTea = klookFor(asakusaKimonoTeaCeremony.url, LOCALE);
const asakusaTableTea = klookFor(asakusaTableKimonoTeaCeremony.url, LOCALE);
const chaAnTea = klookFor(shibuyaChaAnTeaCeremony.url, LOCALE);
const meguroTea = klookFor(tokyoCasualTeaCeremony.url, LOCALE);
const toyosuTea = klookFor(tokyoMatchaTeaCeremonyExpert.url, LOCALE);
const matchaKimonoTea = klookFor(tokyoMatchaKimonoTeaCeremony.url, LOCALE);

type TokyoRow = {
  area: string;
  venue: string;
  kind: string;
  kimono: string;
  english: string;
  time: string;
  price: string;
  booking: string;
  book: { label: string; href: string; klook: boolean };
};

const tokyoRows: TokyoRow[] = [
  {
    area: "아사쿠사",
    venue: "처음이라면 이곳(초보자, 기모노, 영어): 센소지 근처 마이코야 아사쿠사(Maikoya)",
    kind: "다실에서 하는 체험 클래스",
    kimono: "포함, 18:00까지 반납",
    english: "예, 영어 그룹 진행",
    time: "기모노 착용 포함 약 90분",
    price: "날짜별, 예약 캘린더에 표시",
    booking: "클룩 또는 공식 캘린더. 클룩은 24시간 전까지 무료 취소",
    book: { label: "클룩에서 보기 →", href: asakusaTea, klook: true },
  },
  {
    area: "긴자",
    venue: "차젠 긴자(Chazen Ginza), 히가시긴자역에서 1분",
    kind: "다다미 4장 반 다실에서 하는 체험 클래스",
    kimono: "긴자는 기모노 플랜 일시 중단(차젠 아사쿠사 이용)",
    english: "일본어 또는 영어",
    time: "약 45분",
    price: "그룹 체험 ¥3,500, 단독 ¥5,000(2명 이상)",
    booking: "공식 예약 양식. 10:00~17:00 매시 정각, 7일 전부터 취소 수수료 50%",
    book: { label: "차젠 긴자 페이지 →", href: CHAZEN_GINZA_URL, klook: false },
  },
  {
    area: "아사쿠사",
    venue: "차젠 아사쿠사(Chazen Asakusa), 가미나리몬에서 2분",
    kind: "다실에서 하는 체험 클래스",
    kimono: "기모노 플랜 ¥8,000(약 2시간, 5분 거리의 가게, 기모노는 17:30까지 반납)",
    english: "일본어 또는 영어",
    time: "약 45분",
    price: "그룹 체험 ¥3,500, 단독 ¥5,000(2명 이상)",
    booking: "공식 예약 양식. 10:00~17:00 매시 정각",
    book: { label: "차젠 아사쿠사 페이지 →", href: CHAZEN_ASAKUSA_URL, klook: false },
  },
  {
    area: "도라노몬",
    venue: "오쿠라 도쿄(The Okura Tokyo) 조쇼안(聴松庵)",
    kind: "호텔 안의 전통 다실",
    kimono: "없음",
    english: "안내 없음",
    time: "약 60분(또는 차와 과자만 즐기는 30분)",
    price: "1인 ¥5,000, 2명 이상(30분: ¥3,000)",
    booking: "호텔에 7일 이상 전에 예약. 화·목·토 12:00, 13:30, 15:00",
    book: { label: "호텔 예약 페이지 →", href: OKURA_URL, klook: false },
  },
  {
    area: "하라주쿠",
    venue: "지쿠스이안 하라주쿠(Chikusuian), 하라주쿠역 다케시타 출구에서 1분",
    kind: "강사와 함께하는 다도 레슨, 최대 6명",
    kimono: "없음",
    english: "영어 페이지에서 예약(가격과 시간은 같음)",
    time: "약 80분(30분 말차 플랜도 있음)",
    price: "¥5,720(30분 말차 ¥3,300, 예약 없이 한 잔 ¥1,600)",
    booking: "공식 예약, 정해진 날짜와 시간. 현장 이용 플랜은 사전 예약 불필요",
    book: { label: "지쿠스이안 페이지 →", href: CHIKUSUIAN_URL, klook: false },
  },
  {
    area: "분쿄구(메지로)",
    venue: "호텔 친잔소 도쿄(椿山荘)",
    kind: "호텔 정원 안의 전통 다실, 단독 이용",
    kimono: "선택 시 기모노 착용 1인 ¥22,000부터",
    english: "영어, 중국어 또는 일본어",
    time: "약 1시간",
    price: "1~3명 1그룹 ¥90,000",
    booking: "호텔에 10일 이상 전에 예약. 평일 13:00~17:00",
    book: { label: "호텔 다도 체험 페이지 →", href: CHINZANSO_URL, klook: false },
  },
  {
    area: "신주쿠",
    venue: "마이코야 신주쿠(Maikoya Shinjuku)",
    kind: "평상복으로 참여하는 체험 클래스",
    kimono: "이 플랜에는 없음(기모노 플랜은 별도)",
    english: "예, 영어 그룹 진행",
    time: "45~60분",
    price: "날짜별, 예약 캘린더에 표시",
    booking: "공식 캘린더. 7세 이상, 10분 전 도착",
    book: { label: "마이코야 신주쿠 페이지 →", href: MAIKOYA_SHINJUKU_URL, klook: false },
  },
  {
    area: "시부야",
    venue: "차안(Cha An)",
    kind: "다도 선생님과 함께하는 체험 클래스",
    kimono: "없음",
    english: "상품 페이지에서 확인",
    time: "40~50분",
    price: "클룩에서 날짜별 확인",
    booking: "클룩에서 시간 선택",
    book: { label: "클룩에서 보기 →", href: chaAnTea, klook: true },
  },
  {
    area: "메구로",
    venue: "아에루(Aeru), 시부야에서 두 정거장",
    kind: "체험 클래스(오모테센케 선생님)",
    kimono: "없음",
    english: "예, 영어를 하는 선생님",
    time: "45분",
    price: "클룩에서 날짜별 확인",
    booking: "클룩에서 시간 선택",
    book: { label: "클룩에서 보기 →", href: meguroTea, klook: true },
  },
  {
    area: "도요스",
    venue: "팀랩 플래닛 근처의 프라이빗 룸",
    kind: "체험 클래스(우라센케 강사)",
    kimono: "없음",
    english: "예",
    time: "상품 페이지에 표시",
    price: "클룩에서 날짜별 확인",
    booking: "클룩에서 시간 선택",
    book: { label: "클룩에서 보기 →", href: toyosuTea, klook: true },
  },
];

const tokyoPriceRows = [
  { venue: "차젠 긴자 또는 아사쿠사", session: "약 45분: 설명, 돌절구로 말차 갈기, 시연, 화과자, 직접 차 젓기", price: "그룹 체험 ¥3,500, 단독 ¥5,000(2명 이상)", note: "세금 포함. 일본어 또는 영어. 10:00~17:00 매시 정각" },
  { venue: "차젠 아사쿠사, 기모노 포함", session: "2명 기준 약 2시간, 먼저 기모노 대여점에서 착용. 기모노는 17:30까지 반납", price: "그룹 체험 ¥8,000(6세 이하 ¥7,000), 단독 ¥9,000", note: "세금 포함. 긴자의 기모노 플랜은 일시 중단" },
  { venue: "지쿠스이안 하라주쿠", session: "약 80분, 강사와 함께하는 레슨, 차 두 잔과 계절 화과자, 최대 6명", price: "¥5,720", note: "세금 포함. 영어 예약 페이지에서 영어 진행" },
  { venue: "지쿠스이안 하라주쿠", session: "약 30분, 직접 차 젓기(예약), 또는 내어 주는 차 한 잔 15~20분(예약 없이)", price: "¥3,300(예약), ¥1,600(예약 없이)", note: "세금 포함. ¥3,300은 기간 한정 가격이며 평소에는 ¥3,500" },
  { venue: "오쿠라 도쿄 조쇼안(도라노몬)", session: "약 60분, 직접 차를 만듦. 최소 2명", price: "1인 ¥5,000", note: "세금과 서비스료 15% 포함. 7일 이상 전에 예약" },
  { venue: "오쿠라 도쿄 조쇼안", session: "약 30분, 말차와 화과자만, 차는 만들지 않음", price: "1인 ¥3,000", note: "전화로만 예약" },
  { venue: "제국호텔 도쿄(Imperial Hotel) 도코안(東光庵, 히비야)", session: "차 플랜: 말차와 화과자, 1~5명 약 30분", price: "1인 ¥5,000(숙박객 ¥4,750)", note: "세금 포함. 복장 규정 없음. 이틀 전까지 온라인, 그 뒤에는 전화로 예약" },
  { venue: "제국호텔 도쿄 도코안", session: "다도 체험: 설명을 들은 뒤 직접 차를 만듦. 1~4명 약 60분, 최대 8명", price: "1인 ¥8,000(숙박객 ¥7,600)", note: "세금 포함. 양말 지참, 가능하면 흰 양말" },
  { venue: "호텔 친잔소 도쿄(분쿄구)", session: "약 1시간, 단독 이용, 그룹 단위 가격", price: "1~3명 ¥90,000, 4~6명 ¥120,000, 7~12명 ¥180,000", note: "세금과 서비스료 포함. 평일. 10일 이상 전에 예약. 기모노 착용은 ¥22,000부터 별도" },
  { venue: "마이코야 아사쿠사 / 신주쿠", session: "기모노 포함 약 90분(아사쿠사), 평상복으로 45~60분(신주쿠)", price: "날짜에 따라 다름", note: "1인 가격은 예약 캘린더에 세금 포함으로 표시" },
  { venue: "클룩 상품(아사쿠사·시부야·메구로·도요스)", session: "40분~1시간 30분", price: "각 상품 페이지에 표시", note: "날짜에 따라 가격이 바뀜" },
  { venue: "하마리큐·리쿠기엔 정원 찻집", session: "말차(리쿠기엔은 생과자 포함), 클래스 없음", price: "정원 입장료 ¥300(65세 이상 ¥150)과 차 세트 요금", note: "차 세트 요금은 찻집에 게시되며 공원 페이지에는 없음" },
];

const tokyoTimeRows = [
  { format: "짧은 체험 세션(가장 일반적)", example: "차젠 긴자·아사쿠사(45분), 시부야 차안(40~50분), 메구로 아에루(45분), 마이코야 신주쿠(45~60분)", time: "40~60분" },
  { format: "차와 화과자만", example: "오쿠라 도쿄의 짧은 세션, 제국호텔 도코안 차 플랜, 지쿠스이안 하라주쿠 말차 플랜", time: "약 30분" },
  { format: "호텔 다실", example: "오쿠라 도쿄, 제국호텔 도코안(1~4명), 호텔 친잔소 도쿄", time: "약 60분" },
  { format: "강사와 함께하는 정식 레슨", example: "지쿠스이안 하라주쿠", time: "약 80분" },
  { format: "기모노와 다도", example: "마이코야 아사쿠사, 센소지 근처 테이블식 세션, 말차·기모노 워크숍", time: "약 90분" },
  { format: "기모노 대여점을 거쳐 다실로", example: "차젠 기모노 플랜, 아사쿠사(긴자는 일시 중단)", time: "약 2시간" },
];

const freeRows = [
  { place: "답: 무료 클래스는 없음", what: "이 가이드의 도쿄 장소 중 무료 다도 체험을 공개한 곳은 없으며, 가장 저렴하게 차를 마실 수 있는 곳은 도립 정원의 찻집입니다", price: "정원 입장료 ¥300과 차 세트 요금", note: "정원 찻집은 예약 불필요" },
  { place: "하마리큐 정원 나카지마노오차야(中島の御茶屋)", what: "연못 가운데 섬의 찻집에서 마시는 말차, 클래스 없음", price: "입장료 ¥300(65세 이상 ¥150, 초등학생 이하 무료)과 차 세트 요금", note: "9:00~16:45, 라스트 오더 16:30. 12월 29일~1월 1일 휴무" },
  { place: "하마리큐 정원 찻집 가이드 투어", what: "자원봉사자가 안내하는 정원 찻집 투어, 약 40분. 차는 제공되지 않음", price: "정원 입장료 외 추가 비용 없음", note: "목요일 11:00, 12:00, 13:00, 14:00. 선착순 25명, 중학생 이상. 실내에서는 양말 착용 필수" },
  { place: "리쿠기엔 후키아게차야(吹上茶屋)", what: "화과자가 딸린 말차 세트, 클래스 없음", price: "입장료 ¥300(65세 이상 ¥150)과 차 세트 요금", note: "9:00~16:45, 라스트 오더 16:30. 현금 또는 신용카드" },
  { place: "지쿠스이안 하라주쿠, 예약 없이", what: "다실에서 내어 주는 차 한 잔과 생과자, 15~20분", price: "¥1,600", note: "예약 불필요. 일본어 또는 영어" },
  { place: "오쿠라 도쿄, 짧은 세션", what: "말차와 계절 화과자, 약 30분, 차는 만들지 않음", price: "¥3,000", note: "전화로만 예약" },
];

const flowSteps = [
  "차와 다실에 대한 짧은 설명(차젠). 지쿠스이안의 레슨은 인사하는 법과 도코노마(床の間)를 감상하는 법으로 시작합니다.",
  "돌절구로 찻잎을 갈아 말차 만들기(차젠).",
  "다도 진행자가 눈앞에서 차 한 잔을 준비하는 시연. 도구를 하나씩 설명하며 진행합니다.",
  "계절 화과자를 먼저 먹고 말차를 마신 뒤 다완(찻사발)과 도구를 감상합니다(지쿠스이안에서는 방법을 알려 줍니다).",
  "직접 말차를 저어 마십니다.",
];

const mannersPoints = [
  "신발을 벗으므로 양말을 신으세요. 지쿠스이안은 흰 양말 착용을 요청하며(현장에서 ¥300), 제국호텔은 양말을 지참하되 가능하면 흰 양말을 가져오라고 안내합니다.",
  "차젠과 제국호텔은 복장 규정이 없고, 마이코야는 모자, 찢어진 청바지, 민소매 상의를 피해 달라고 요청합니다.",
  "10분 일찍 도착하세요. 마이코야 신주쿠는 시작 후 5분까지만 지각한 참가자의 입장을 허용합니다.",
  "계속 무릎을 꿇고 있을 필요는 없습니다. 마이코야는 정좌(세이자)를 유지하지 않아도 된다고 안내하며, 요청하면 가능한 범위에서 의자를 준비합니다.",
];

const steps = [
  {
    title: "하루 일정에 맞는 지역 고르기",
    desc: "기모노를 입고 다도를 한 뒤 센소지를 걷고 싶다면 아사쿠사, 히가시긴자역에서 1분 거리의 45분 세션이라면 긴자, 쇼핑 사이에 넣는다면 하라주쿠나 신주쿠, 다른 일정 사이의 짧은 세션이라면 시부야나 메구로, 팀랩 플래닛에 간다면 도요스, 더 조용하고 격식 있는 공간을 원한다면 호텔 다실을 고르세요.",
  },
  {
    title: "시간 예약하기",
    desc: `클룩 상품과 마이코야는 캘린더에서 날짜와 시간을 골라 예약하며, 선택한 날짜의 가격이 표시됩니다. 차젠과 지쿠스이안은 공식 사이트에서 정해진 가격으로 예약합니다. 제국호텔 도코안은 이틀 전까지 온라인, 그 뒤에는 전화로 예약하며, 오쿠라 도쿄는 최소 7일 전, 호텔 친잔소 도쿄는 최소 10일 전에 예약해야 합니다. 확인일 ${CHECKED}.`,
  },
  {
    title: "좌석과 제한 사항 확인하기",
    desc: "전통적인 앉는 방식은 다다미 위에 무릎을 꿇고 앉는 정좌(세이자)입니다. 아사쿠사의 테이블식 세션은 테이블 앞 의자에 앉고, 마이코야는 요청하면 가능한 범위에서 의자를 준비합니다. 기모노 포함 세션 중에는 임신 중 참가를 권하지 않는 곳도 있으니 상품 설명을 읽어 보세요.",
  },
  {
    title: "기모노 반납 시간 계획하기",
    desc: `마이코야 아사쿠사는 같은 날 18:00까지 기모노를 입고 있을 수 있으므로, 오전이나 이른 오후 시간대를 잡으면 기모노 차림으로 아사쿠사를 걸을 시간이 남습니다. 기모노가 포함되지 않은 세션이라면 아사쿠사의 기모노 대여점이 정한 반납 시간을 따릅니다. 확인일 ${CHECKED}.`,
  },
];

const faqItems = [
  {
    q: "도쿄 다도 체험은 얼마인가요?",
    a: `가격을 공개한 도쿄의 다도 클래스는 45~80분에 1인 ¥3,500~¥5,720입니다. 긴자나 아사쿠사의 차젠은 약 45분 ¥3,500(단독 ¥5,000), 오쿠라 도쿄는 약 60분 ¥5,000(최소 2명), 하라주쿠의 지쿠스이안은 약 80분 ¥5,720입니다. 제국호텔 도코안은 약 60분 ¥8,000입니다. 기모노를 입는 다도 체험은 차젠 아사쿠사에서 약 2시간 ¥8,000입니다. 마이코야와 클룩 상품은 날짜별 가격이고, 호텔 친잔소 도쿄는 그룹 단위로 ¥90,000부터입니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄 어디에서 일본 다도 체험을 할 수 있나요?",
    a: `아사쿠사(기모노 포함 마이코야, 가미나리몬 옆 차젠), 긴자(히가시긴자역에서 1분 거리의 차젠), 하라주쿠(하라주쿠역에서 1분 거리의 지쿠스이안), 신주쿠(영어로 진행하는 마이코야), 시부야, 메구로, 도요스, 또는 오쿠라 도쿄, 제국호텔, 호텔 친잔소 도쿄의 호텔 다실입니다. 여기서 비교한 10곳 중 8곳이 영어로 진행합니다. 처음이라면 기모노가 포함되고 영어로 진행하는 마이코야 아사쿠사를 예약하세요. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄에 무료 다도 체험이 있나요?",
    a: `이 가이드의 장소 중 무료 다도 체험을 공개한 곳은 없습니다. 가장 저렴하게 차를 마실 수 있는 곳은 하마리큐 정원과 리쿠기엔의 찻집으로, 정원 입장료 ¥300에 차 세트 요금을 더하며 9:00~16:45에 예약 없이 이용합니다. 하라주쿠의 지쿠스이안은 예약 없이 ¥1,600에 차 한 잔을 내어 줍니다. 하마리큐 정원은 목요일 11:00, 12:00, 13:00, 14:00에 자원봉사자가 안내하는 무료 찻집 투어(약 40분, 차는 제공되지 않음)도 운영합니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "도쿄 다도 체험은 예약해야 하나요?",
    a: `예, 모든 클래스는 예약이 필요합니다. 클룩과 마이코야는 날짜별로 시간을 예약하고, 차젠과 지쿠스이안은 공식 사이트에서 예약하며, 제국호텔은 이틀 전까지 온라인으로 예약하고, 오쿠라 도쿄는 7일 전, 호텔 친잔소 도쿄는 10일 전까지 예약해야 합니다. 예약 없이 차 한 잔을 받을 수 있는 곳은 지쿠스이안의 ¥1,600 플랜과 하마리큐·리쿠기엔 정원의 찻집(9:00~16:45)뿐입니다. 확인일 ${CHECKED}.`,
  },
  {
    q: "다도 체험은 도쿄와 교토 중 어디서 하는 게 좋나요?",
    a: "교토가 이미 일정에 있다면 교토를 추천합니다. 다실이 기온의 옛 거리와 금각사 근처에 있기 때문입니다. 교토 다도 체험 예약은 아래 교토 섹션의 클룩 상품에서 할 수 있습니다. 교토에 가지 않거나 오후 시간만 있다면 도쿄가 좋습니다. 아사쿠사에서도 기모노와 다도를 함께하는 체험을 할 수 있고, 긴자와 시부야에는 40~50분 세션이 있습니다.",
  },
];

// The English page's three Klook trip-prep blocks, each line translated; urls on the Korean locale path.
const BOOK_BEFORE_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "도쿄: 아사쿠사 기모노 다도 체험",
    ctaLabel: "아사쿠사 기모노 다도 체험 보기 →",
    why: "초보자에게 추천하는 체험입니다. 기모노 포함 약 90분이고 영어로 진행되므로 따로 준비할 것이 없습니다.",
  },
  {
    label: "아사쿠사 기모노 대여 야에(Kimono Yae)",
    ctaLabel: "아사쿠사 기모노 대여 보기 →",
    why: "기모노가 포함되지 않은 세션용입니다. 가게는 가미나리몬 옆에 있고 상품 페이지에 17:30까지 반납하라고 되어 있으니, 반납 시간에 맞춰 다도 체험 시간을 예약하세요.",
  },
  {
    label: "아사쿠사·센소지 반나절 워킹 투어",
    ctaLabel: "아사쿠사 워킹 투어 보기 →",
    why: "영어 가이드와 함께 가미나리몬, 나카미세 거리, 센소지를 도보로 둘러보는 투어로 10:00 또는 13:00에 출발해, 아사쿠사의 다도 시간 앞뒤에 넣기 좋습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "다실은 건물 위층이나 골목 안에 있는 경우가 많고, 늦게 도착하면 예약한 시간을 놓칠 수 있습니다.",
  },
];

const TOKYO_SAME_DAY_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "헤어 세팅 포함 기모노 대여: 아이와후쿠 아사쿠사 1호점",
    ctaLabel: "아사쿠사 기모노 대여 보기 →",
    why: "시부야나 호텔 다실처럼 기모노가 포함되지 않은 세션용입니다. 상품 페이지에 헤어 세팅 포함 6시간 대여로 나와 있으니 반납 시간에 맞춰 다도 체험 시간을 예약하세요.",
  },
  {
    label: "우에노·아사쿠사 호텔",
    ctaLabel: "우에노·아사쿠사 호텔 보기 →",
    why: "기모노와 다도를 함께하는 세션은 대부분 아사쿠사에 있어, 몇 정거장 거리에 묵으면 오전 시간대도 편합니다.",
  },
  {
    label: "도쿄 서브웨이 티켓(24 / 48 / 72시간)",
    ctaLabel: "도쿄 서브웨이 티켓 보기 →",
    why: "아사쿠사, 시부야, 도라노몬, 하마리큐가 있는 시오도메 쪽은 모두 도쿄 메트로나 도에이 지하철 노선에 있어, 24시간권 하나로 다도와 주변 명소를 다닐 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "다실은 건물 위층이나 골목 안에 있는 경우가 많아, 예약한 시간에 맞춰 도착하려면 지도를 쓸 수 있어야 합니다.",
  },
];

const KYOTO_SAME_DAY_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "헤어 세팅 포함 기온 기모노 대여",
    ctaLabel: "기모노 대여 보기 →",
    why: "기모노가 포함되지 않은 다도 체험용입니다. 먼저 반납 시간이 다도 시간과 맞는지 확인하세요.",
  },
  {
    label: "기온 야간 워킹 투어",
    ctaLabel: "기온 야간 투어 보기 →",
    why: "늦은 오후에 다도를 하면 저녁이 비고, 이 투어는 해가 진 뒤의 같은 동네를 걷습니다.",
  },
  {
    label: "기온 호텔",
    ctaLabel: "기온 호텔 가격 보기 →",
    why: "다실 근처에 묵으면 오전 시간대 전에 시내를 가로질러 이동할 필요가 없습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "예약 확인서에 적힌 다실은 좁은 골목이 많은 동네에 있어, 제시간에 찾아가려면 지도를 쓸 수 있어야 합니다.",
  },
];

const localPrep = (items: KlookTripPrepItem[], copy: Partial<KlookTripPrepItem>[]) =>
  items.map((item, i) => withKlookLocale(item, LOCALE, copy[i]));

const bookBefore = localPrep(teaCeremonyTokyoBookBefore, BOOK_BEFORE_KO);
const tokyoSameDay = localPrep(teaCeremonyTokyoSameDayPrep, TOKYO_SAME_DAY_KO);
const kyotoSameDay = localPrep(teaCeremonySameDayPrep, KYOTO_SAME_DAY_KO);

// GetYourGuide URLs stay the English page's; only the card text is translated.
const gygTokyo = { ...gygTokyoTeaCeremonies, title: "도쿄 다도 체험", what: "아사쿠사, 신주쿠, 시부야 상품이 많은 도쿄 목록" };
const gygKyoto = { ...gygKyotoTeaCeremonies, title: "교토 다도 체험", what: "기온, 기요미즈데라 정원의 찻집, 사찰 다실이 있는 교토 목록" };
const gygJapan = { ...gygJapanTeaCeremonies, title: "일본 다도 체험", what: "GetYourGuide가 일본에서 판매하는 다도 체험 전체 목록. 교토나 도쿄 외의 도시에 간다면 유용합니다" };

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function KimonoRentalCtas() {
  return (
    <>
      <KlookLink href={klookFor(asakusaKimonoYae.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        아사쿠사 기모노 대여(Kimono Yae) →
      </KlookLink>
      <KlookLink href={klookFor(asakusaKimonoAiwafukuNo1.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
        헤어 세팅 포함 기모노 대여(아이와후쿠) →
      </KlookLink>
    </>
  );
}

function LastChecked() {
  return (
    <>
      확인일: {CHECKED}. 공식 페이지:{" "}
      <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>차젠 긴자</a>,{" "}
      <a href={CHAZEN_ASAKUSA_URL} target="_blank" rel="noopener" style={linkStyle}>차젠 아사쿠사</a>,{" "}
      <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>지쿠스이안 하라주쿠</a>,{" "}
      <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>마이코야 신주쿠</a>,{" "}
      <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>오쿠라 도쿄 다도</a>,{" "}
      <a href={CHINZANSO_URL} target="_blank" rel="noopener" style={linkStyle}>호텔 친잔소 도쿄 다도 체험</a>,{" "}
      <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>제국호텔 도코안 예약</a>,{" "}
      <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>마이코야 아사쿠사</a>,{" "}
      <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>하마리큐 정원</a>,{" "}
      <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>리쿠기엔</a>.
    </>
  );
}

export default function TeaCeremonyJapanKoPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
            도쿄 다도 체험 2026: <br />10곳 가격·시간 비교
          </h1>
          <p className={styles.heroSubtitle}>
            도쿄에서 일본 다도 체험을 할 수 있는 10곳입니다. 아사쿠사, 긴자, 하라주쿠, 신주쿠, 시부야, 메구로, 도요스의 초보자 클래스와 호텔 다실 2곳을 소요 시간, 가격, 기모노 포함 여부, 영어 진행 여부로 비교했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`업데이트 ${monthLabel(updated.iso, LOCALE)}`, "10곳 비교", "공식 가격"].map((t) => (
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
            <strong>도쿄 다도 체험</strong>은 가격을 공개한 곳 기준으로 45~80분 클래스에 <strong>1인 ¥3,500~¥5,720</strong>입니다. 차젠은 약 45분 ¥3,500, 오쿠라 도쿄는 약 60분 ¥5,000, 지쿠스이안은 약 80분 ¥5,720입니다. 클래스 없이 차 한 잔만 마신다면 ¥1,600(지쿠스이안, 예약 없이) 또는 하마리큐 정원의 입장료 ¥300에 차 세트 요금이 더해집니다. 기모노를 입으면 약 90분~2시간이 걸리고(차젠 아사쿠사 ¥8,000), 아래에서 비교한 10곳 중 8곳이 영어로 진행하며, 클래스는 모두 미리 예약해야 합니다. 확인일 {CHECKED}, 각 공식 사이트 기준.
          </p>
        </section>

        <KlookTripPrep
          label="출발 전에 예약"
          heading="도쿄 다도 체험 전에 무엇을 예약해야 하나요?"
          intro="다도 체험 자체, 세션에 기모노가 없다면 기모노 대여, 남은 하루를 위한 가이드 워킹 투어, 그리고 위층에 있는 다실을 제시간에 찾기 위한 모바일 데이터입니다. 클룩 가격은 날짜에 따라 달라지니 상품 페이지에서 여행 날짜의 가격을 확인하세요."
          items={bookBefore}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>한눈에 보기</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>도쿄 어디서</p>
                <p className={styles.verdictStatValue}>아사쿠사, 긴자, 신주쿠, 하라주쿠, 시부야, 호텔 2곳</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>소요 시간</p>
                <p className={styles.verdictStatValue}>45~60분, 레슨이나 기모노 포함 시 80~90분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>가격</p>
                <p className={styles.verdictStatValue}>¥3,500~¥5,720, 기모노 포함 ¥8,000(차젠)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>처음이라면</p>
                <p className={styles.verdictStatValue}>기모노가 포함된 마이코야 아사쿠사</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 사전 지식은 필요 없습니다. 기모노 다도는 아사쿠사, 짧은 세션은 긴자, 시부야, 메구로, 정식 레슨은 하라주쿠, 조용한 공간은 호텔 다실입니다. 예약 전에 확인할 것은 두 가지로, 대부분 무릎을 꿇는 <em>정좌(세이자)</em>로 앉는다는 점과 상품 설명에 있는 임신 중 참가 제한입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                아사쿠사 테이블식 다도 보기 →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection} id="tokyo-places">
          <span className={styles.sectionLabel}>10곳</span>
          <h2 className={styles.sectionTitle}>도쿄 어디에서 다도 체험을 할 수 있나요?</h2>
          <p className={styles.bodyText}>
            아사쿠사, 긴자, 하라주쿠, 신주쿠, 시부야, 메구로, 도요스의 초보자 클래스, 또는 오쿠라 도쿄와 호텔 친잔소의 전통 다실이며, 모두 미리 예약합니다. 처음이라면 마이코야 아사쿠사를 예약하세요. 기모노가 포함되고 영어로 진행되며, 클룩에서는 24시간 전까지 무료로 취소할 수 있습니다. 표는 공개 가격이 가장 저렴한 곳부터, 날짜별로 가격이 정해지는 곳 순으로 정리했습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["지역", "장소", "다실 또는 클래스", "기모노", "영어", "소요 시간", "가격", "예약 방법", "예약"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.kimono}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.english}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                        {row.book.klook ? (
                          <KlookLink href={row.book.href} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                            {row.book.label}
                          </KlookLink>
                        ) : (
                          <a href={row.book.href} target="_blank" rel="noopener" style={linkStyle}>
                            {row.book.label}
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked /> 엔화 가격은 각 장소의 공식 페이지 기준이며 세금 포함입니다. 표의 클룩 상품 항목에는 각 상품 페이지에 적힌 소요 시간, 포함 내용, 조건만 옮겼고 클룩 가격은 싣지 않았습니다. &ldquo;상품 페이지에 표시&rdquo;는 상품 설명에 해당 정보가 없다는 뜻이니 상품 페이지에서 이용 날짜를 선택해 확인하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              아사쿠사 기모노 다도 예약 →
            </KlookLink>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              시부야 차안 예약 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
            <KimonoRentalCtas />
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
            기모노가 포함되지 않은 세션을 예약했는데 기모노를 입고 싶다면 아사쿠사에서 먼저 대여하세요.{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>아사쿠사 기모노 대여(영어)</Link> 가이드에 반납 시간을 정리했으며, 기모노 반납 시간에 따라 예약할 수 있는 다도 시간이 달라집니다.
          </p>
        </section>

        <section className={styles.comparisonSection} id="tokyo-free">
          <span className={styles.sectionLabel}>무료·저렴</span>
          <h2 className={styles.sectionTitle}>도쿄에 무료 다도 체험이 있나요?</h2>
          <p className={styles.bodyText}>
            이 가이드의 장소 중 무료 클래스를 공개한 곳은 없습니다. 가장 저렴하게 차를 마실 수 있는 곳은 하마리큐 정원이나 리쿠기엔의 찻집으로, 정원 입장료 ¥300에 차 세트 요금을 더하며 예약은 필요 없습니다. 하마리큐 정원의 목요일 무료 찻집 투어는 다도 체험이 아니라 찻집 건물을 안내하는 투어입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["장소", "내용", "비용", "시간과 규칙"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {freeRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            확인일: {CHECKED}. 공식 페이지:{" "}
            <a href={HAMARIKYU_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>하마리큐 정원(입장료, 가이드 투어)</a>,{" "}
            <a href={HAMARIKYU_URL} target="_blank" rel="noopener" style={linkStyle}>나카지마노오차야</a>,{" "}
            <a href={RIKUGIEN_TOP_URL} target="_blank" rel="noopener" style={linkStyle}>리쿠기엔(입장료)</a>,{" "}
            <a href={RIKUGIEN_URL} target="_blank" rel="noopener" style={linkStyle}>후키아게차야</a>,{" "}
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>지쿠스이안 하라주쿠</a>,{" "}
            <a href={OKURA_URL} target="_blank" rel="noopener" style={linkStyle}>오쿠라 도쿄</a>. 공원 페이지에는 차 세트 요금이 안내되어 있지 않으며 각 찻집에 게시됩니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              대신 메구로 45분 클래스 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection} id="tokyo-price">
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>도쿄 다도 체험 가격은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            1인 ¥3,500~¥5,720입니다. 긴자나 아사쿠사의 차젠은 그룹 체험 45분 세션 ¥3,500, 오쿠라 도쿄는 약 60분 ¥5,000, 하라주쿠의 지쿠스이안은 80분 레슨 ¥5,720입니다. 제국호텔 도코안은 차와 화과자 ¥5,000, 직접 차를 만드는 체험 ¥8,000입니다. 차젠 아사쿠사의 기모노 플랜은 ¥8,000이고, 호텔 친잔소는 단독 이용 시 그룹 단위로 ¥90,000부터이며, 마이코야와 클룩 상품은 날짜별 가격입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["장소", "세션", "가격", "참고", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoPriceRows.map((row) => (
                    <tr key={row.venue + row.session}>
                      <td className={styles.tdProvider}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.session}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked /> 클룩 가격은 이 페이지가 아니라 각 상품 페이지에 표시됩니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              이용 날짜의 아사쿠사 가격 보기 →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              메구로 45분 세션 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} id="tokyo-booking">
          <span className={styles.sectionLabel}>예약</span>
          <h2 className={styles.sectionTitle}>도쿄 다도 체험은 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            예, 도쿄의 다도 클래스는 모두 미리 예약합니다. 클룩과 마이코야는 날짜별로 시간을 예약하고, 차젠과 지쿠스이안은 공식 사이트에서 예약하며, 제국호텔 도코안은 이틀 전까지 온라인(그 뒤에는 전화)으로 예약하고, 오쿠라 도쿄는 7일 전, 호텔 친잔소 도쿄는 10일 전까지 예약해야 합니다. 예약 없이 차를 받을 수 있는 곳은 지쿠스이안의 ¥1,600 플랜과, 9:00~16:45(라스트 오더 16:30)에 여는 하마리큐·리쿠기엔 정원의 찻집뿐입니다. 확인일 {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            차젠은 10:00부터 17:00까지 매시 정각에 세션을 시작하며, 그룹 체험 예약은 7일 전부터 50%(전날은 100%)의 취소 수수료가 붙습니다. 오쿠라 도쿄의 60분 세션은 화·목·토요일 12:00, 13:30, 15:00에 열리므로 일주일 여행이라면 가능한 날이 3일입니다. 클룩 클래스는 날짜별로 시간을 고르며, 결제 전에 선택한 날짜의 가격이 표시됩니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              아사쿠사 기모노 다도 날짜 확인 →
            </KlookLink>
            <KlookLink href={meguroTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              메구로 세션 날짜 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>기모노</span>
          <h2 className={styles.sectionTitle}>다도 체험에는 무엇을 입어야 하나요?</h2>
          <p className={styles.bodyText}>
            평상복과 깨끗한 양말이면 됩니다. 다다미에서는 신발을 벗기 때문이며 기모노는 선택입니다. 차젠은 복장 규정이 없고, 하라주쿠의 지쿠스이안은 흰 양말 착용을 요청하며 잊었다면 ¥300에 판매합니다. 차젠 아사쿠사의 기모노 플랜(¥8,000, 약 2시간, 긴자는 일시 중단)은 먼저 기모노 가게에서 옷을 입혀 줍니다. 확인일 {CHECKED}.
          </p>
          <p className={styles.bodyText}>
            한 번의 예약으로 기모노 다도를 하려면 기모노가 포함된 아사쿠사 세션을 고르세요. 마이코야 아사쿠사는 예약 시간에 기모노 착용을 시작하고 약 30분 뒤에 다도가 시작되며, 전체 약 90분이 걸리고 기모노는 18:00까지 입고 있을 수 있습니다. 7세 이상만 참가할 수 있습니다. 확인일 {CHECKED},{" "}
            <a href={MAIKOYA_TOKYO_URL} target="_blank" rel="noopener" style={linkStyle}>mai-ko.com</a> 기준.
          </p>
          <p className={styles.bodyText}>
            위 플랜 중 하라주쿠, 신주쿠, 시부야, 메구로, 호텔 다실에는 기모노가 포함되지 않으니 먼저 대여하세요.{" "}
            <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en" style={linkStyle}>아사쿠사 기모노 대여(영어)</Link> 가이드에서 반납 시간을 비교했으며, 기모노 반납 시간에 따라 예약할 수 있는 다도 시간이 달라집니다.{" "}
            <Link href="/guides/attractions/kimono-rental-japan" hrefLang="en" style={linkStyle}>일본 기모노 대여(영어)</Link> 가이드에서는 교토, 가마쿠라, 가나자와 등 기모노 대여에 좋은 도시를 비교했습니다. 마이코야의 예절 안내는 모든 참가자에게 양말을 신고 모자, 찢어진 청바지, 민소매 상의를 피해 달라고 요청합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={matchaKimonoTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              말차·기모노 워크숍 →
            </KlookLink>
            <KimonoRentalCtas />
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>소요 시간</span>
          <h2 className={styles.sectionTitle}>일본 다도 체험은 얼마나 걸리나요?</h2>
          <p className={styles.bodyText}>
            다도만 하면 40~60분, 기모노를 입으면 착용에 처음 30분이 걸려 약 90분입니다. 도쿄에서 체험 시간이 가장 짧은 곳은 시부야의 차안으로 40~50분입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["형식", "도쿄의 장소", "소요 시간", "확인일"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tokyoTimeRows.map((row) => (
                    <tr key={row.format}>
                      <td className={styles.tdProvider}>{row.format}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.example}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{CHECKED}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <LastChecked />
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={chaAnTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              시부야 차안 40~50분 →
            </KlookLink>
            <KlookLink href={toyosuTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              도요스 우라센케 강사 클래스 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="도쿄에서 같은 날"
          heading="도쿄에서 같은 날 무엇을 함께 예약하면 좋을까요?"
          intro="도쿄의 다도 체험은 40분에서 1시간 30분이면 끝나므로 남은 하루는 자유롭게 쓸 수 있습니다. 다도 앞뒤로 넣기 좋은 예약입니다."
          items={tokyoSameDay}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>일본 다도 체험에서는 무엇을 하나요?</h2>
          <p className={styles.bodyText}>
            다도 진행자가 말차(가루 녹차를 거품이 나도록 저은 차)를 한 잔 준비해 계절 화과자와 함께 내어 주고, 관광객용 세션은 대부분 이어서 직접 차를 저어 봅니다. 일본 다도는 <strong>차노유(茶の湯)</strong> 또는 <strong>사도(茶道)</strong>, 즉 &ldquo;차의 길&rdquo;이라고 하며, 오랜 세월 다듬어진 손님 접대와 계절의 아름다움을 담은 문화입니다. 도쿄의 관광객용 세션은 초보자를 위해 만들어졌습니다. 차젠의 일반적인 45분 세션은 다음 순서로 진행됩니다.
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {flowSteps.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText}>
            소요 시간은 차젠 약 45분, 오쿠라 도쿄와 제국호텔 60분, 지쿠스이안의 정식 레슨 80분입니다. 각 장소가 요청하는 예절은 다음과 같습니다.
          </p>
          <ol className={styles.bodyText} style={{ paddingLeft: "1.4rem" }}>
            {mannersPoints.map((s) => (
              <li key={s} style={{ marginBottom: "0.35rem" }}>{s}</li>
            ))}
          </ol>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            확인일: {CHECKED}. 공식 페이지:{" "}
            <a href={CHAZEN_GINZA_URL} target="_blank" rel="noopener" style={linkStyle}>차젠(프로그램)</a>,{" "}
            <a href={CHIKUSUIAN_URL} target="_blank" rel="noopener" style={linkStyle}>지쿠스이안(시간표)</a>,{" "}
            <a href={IMPERIAL_TOKOAN_URL} target="_blank" rel="noopener" style={linkStyle}>제국호텔 도코안</a>,{" "}
            <a href={MAIKOYA_SHINJUKU_URL} target="_blank" rel="noopener" style={linkStyle}>마이코야 신주쿠</a>.
          </p>
          <p className={styles.bodyText}>
            이 가이드는 다도 자체, 즉 장소, 소요 시간, 예약 방법을 다룹니다. 우지, 와즈카, 돌절구로 말차 갈기 등 차 자체에 대해서는{" "}
            <Link href="/guides/attractions/japan-matcha-experiences" hrefLang="en" style={linkStyle}>일본 말차 체험 가이드(영어)</Link>를 보세요. 차 대신 음식을 만들고 싶다면{" "}
            <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en" style={linkStyle}>초보자를 위한 도쿄 요리 교실(영어)</Link>에서 약 1.5시간 동안 스시를 배웁니다. 도쿄의 다른 볼거리는{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={linkStyle}>도쿄에서 즐길 거리(영어)</Link>을 참고하세요.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별</span>
          <h2 className={styles.sectionTitle}>도쿄 다도 체험은 어떻게 예약하나요?</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              클룩에서 아사쿠사 기모노 다도 예약 →
            </KlookLink>
            <KlookLink href={asakusaTableTea} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              아사쿠사 테이블식 다도 예약 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygTokyoTeaCeremonies} />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>알아 둘 점</span>
          <h2 className={styles.sectionTitle}>다도 체험에서는 꼭 무릎을 꿇어야 하나요?</h2>
          <p className={styles.bodyText}>
            아니요, 모든 세션이 그렇지는 않습니다. 전통 자세는 다다미에 무릎을 꿇고 앉는 정좌(세이자)이지만, 마이코야는 계속 그 자세로 있을 필요가 없다고 안내하고 요청하면 가능한 범위에서 의자를 준비하며, 센소지 근처의 테이블식 세션은 테이블에 앉습니다. 예약할 때 문의하세요. 기모노 포함 세션 중에는 임신 중 참가를 권하지 않는 곳도 있습니다. 확인일 {CHECKED}.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가족</span>
          <h2 className={styles.sectionTitle}>아이도 도쿄 다도 체험에 참가할 수 있나요?</h2>
          <p className={styles.bodyText}>
            예, 다만 상품 페이지의 최소 연령을 확인하세요. 마이코야 아사쿠사는 7세 이상이 참가할 수 있습니다. 호텔 친잔소는 최대 12명 그룹 단위 가격이므로 가족은 개별 좌석이 아니라 다실 전체를 예약하게 됩니다. 확인일 {CHECKED}.
          </p>
        </section>

        <section className={styles.bodySection} id="tokyo-or-kyoto">
          <span className={styles.sectionLabel}>교토</span>
          <h2 className={styles.sectionTitle}>교토에서 다도 체험을 한다면?</h2>
          <p className={styles.bodyText}>
            교토가 이미 일정에 있다면 교토에서 예약하세요. 다실이 기온, 기요미즈데라와 금각사 근처 등 도보 관광 지역 안에 있고, 클룩의 기온 세션은 기모노가 포함되거나 의자에 앉습니다. 교토 다도 체험 예약은 아래 버튼에서 할 수 있습니다. 교토의 다실, 가격(교토 시내 그룹 다도 체험 ¥3,300~¥7,000, 우지의 차 한 잔 ¥1,500), 기모노 포함 여부는{" "}
            <Link href="/ko/guides/attractions/kyoto-tea-ceremony" style={linkStyle}>교토 다도 체험 가격</Link> 가이드에서 비교했으며, 이 페이지는 도쿄를 다룹니다.{" "}
            <Link href="/guides/attractions/kyoto-kimono-rental" hrefLang="en" style={linkStyle}>교토 기모노 대여(영어)</Link>, 저녁의{" "}
            <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={linkStyle}>기온 야간 워킹 투어(영어)</Link>와 함께하거나,{" "}
            <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>교토 3일 일정(영어)</Link>과{" "}
            <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={linkStyle}>교토에서 할 일(영어)</Link>을 참고하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(kyotoGionKimonoTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              기온 기모노 다도 보기 →
            </KlookLink>
            <KlookLink href={klookFor(kyotoGionChairTeaCeremony.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              기온 의자식 다도 보기 →
            </KlookLink>
            <KlookLink href={TEA_CEREMONY_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              금각사 근처 교토 다도 체험 →
            </KlookLink>
            <GygCompareButton slug="tea-ceremony-japan" listing={gygKyotoTeaCeremonies} />
          </div>
        </section>

        <KlookTripPrep
          label="교토에서 같은 날"
          heading="교토에서 같은 날 무엇을 함께 예약하면 좋을까요?"
          intro="다도는 한두 시간이면 끝나므로 교토의 남은 하루는 자유롭게 계획할 수 있습니다. 다도 앞뒤로 넣기 좋은 예약입니다."
          items={kyotoSameDay}
        />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="교토의 남은 하루"
          intro="교토에서 다도를 한다면 하루를 다 쓰지 않고 더 큰 일정 안에 들어갑니다. 여행 날짜의 가격은 상품 페이지에서 확인하세요."
          tours={[
            withKlookLocale(kyotoHighlightBusTour, LOCALE, { title: "교토 하이라이트 당일 버스 투어", desc: "기요미즈데라, 금각사, 후시미 이나리, 아라시야마 대나무 숲을 가이드와 함께 하루에 돕니다" }),
            withKlookLocale(kyotoNaraArashiyamaTour, LOCALE, { title: "교토·나라 당일 투어: 사가노 관광열차, 나라 공원, 후시미 이나리", desc: "오사카에서 출발해 아라시야마, 사가노 관광열차, 나라 공원, 후시미 이나리 센본도리이를 돕니다" }),
          ]}
        />

        <GygCompare
          slug="tea-ceremony-japan"
          heading="GetYourGuide의 다도 체험"
          intro="다실은 한 번에 몇 명만 들어갈 수 있어 바쁜 주에는 가장 먼저 매진되는 예약 중 하나이며, 예약 사이트보다 장소가 더 중요합니다. GetYourGuide는 도시별로 상품을 나누며, 여행 일정에 도쿄나 교토가 없다면 일본 전체 목록이 유용합니다. 위의 좌석과 임신 관련 확인 사항은 어디서 예약하든 같습니다."
          listings={[gygTokyo, gygKyoto, gygJapan]}
        />

        <Related
          items={[
            { href: "/guides/attractions/asakusa-kimono-rental", title: "아사쿠사 기모노 대여(2026): 반납 시간, 헤어 세팅, 사진 찍기 좋은 곳 (영어)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 할 일(2026): 미리 예약할 곳과 바로 가도 되는 곳 (영어)" },
            { href: "/guides/attractions/japan-matcha-experiences", title: "일본 말차 체험(2026): 우지, 교토, 도쿄의 찻집 비교 (영어)" },
            { href: "/guides/attractions/tokyo-cooking-class", title: "도쿄 요리 교실(2026): 스시·라멘 만들기 (영어)" },
            { href: "/guides/attractions/kimono-rental-japan", title: "일본 기모노 대여 2026: 가격, 추천 도시, 예약 시기 (영어)" },
            { href: "/guides/attractions/kyoto-kimono-rental", title: "교토 기모노 대여(2026): 지역, 포함 내용, 반납 시간 (영어)" },
            { href: "/guides/attractions/kyoto-maiko-dinner", title: "교토 마이코 디너(2026): 종류, 기온 규칙, 예약 (영어)" },
            { href: "/guides/attractions/nara-day-trip", title: "교토·오사카 출발 나라 당일치기: 코스, 시간, 비용 2026 (영어)" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>도쿄 다도 체험 예약하기</h2>
            <p className={styles.ctaBannerDesc}>
              아사쿠사, 긴자, 신주쿠, 하라주쿠 또는 호텔 다실에서 45~90분, ¥3,500~¥5,720. 예약할 때 좌석 방식과 기모노 반납 시간을 확인하세요.
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={asakusaTea} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                아사쿠사 기모노 다도 체험 보기 →
              </KlookLink>
              <GygCompareButton slug="tea-ceremony-japan" listing={gygJapanTeaCeremonies} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
