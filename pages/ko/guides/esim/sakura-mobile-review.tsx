import JwCouponNote from "../../../../components/JwCouponNote";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import KlookLink from "../../../../components/KlookLink";
import { EsimCtaTop } from "../../../../components/EsimCta";
import EsimVerdictBox from "../../../../components/EsimVerdictBox";
import styles from "../../../../styles/BestEsimJapan.module.css";
import tools from "../../../../styles/Tools.module.css";
import blocks from "../../../../styles/EsimBuyBlocks.module.css";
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
  type RelatedItem,
} from "../../../../components/IntlChrome";
import {
  cheapestCovering,
  cheapestPlan,
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  plansFor,
  type EsimPlan,
} from "../../../../lib/esim-prices";
import { esimLink } from "../../../../lib/esim-specs";
import { ESIM_PLACEMENT, pageTag } from "../../../../lib/esim-placement";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../../../../lib/simbye";
import { klookEsim } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import { verdictPrices } from "../../../../lib/esim-verdict";
import { esimProductJsonLd } from "../../../../lib/esim-picks";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { JW_ESIM_PLANS_URL, JW_ESIM_RECHECKED, JW_ESIM_SRC, JW_REL, jwEsim5g } from "../../../../lib/japan-wireless";

/**
 * Korean edition of /guides/esim/sakura-mobile-review (task jtk-20261211-TR01). Mirrors the
 * English page section for section — the four opening answers, the plan table, the five
 * comparison tables, the five-step setup, pros and cons, the Klook / Simbye / Airalo comparison,
 * the verdict and the five FAQ — with the same yen figures, the same Sakura Mobile links and the
 * same check dates (PLANS_CHECKED, TRUSTPILOT_CHECKED, ...). USD figures come from
 * data/esim-prices.json exactly as on the English page. Nothing here the English page does not say.
 *
 * Title: "사쿠라 모바일" as Korean pages write the brand (thebitjoy.com/ko "사쿠라 모바일 포켓 와이파이
 * 사용기", gigago.com/ko; checked 11 Dec 2026), with 후기 as the review word.
 */

const ROUTE = "/ko/guides/esim/sakura-mobile-review";
const LOCALE = "ko" as const;

// The English page's check dates, as ISO, shown in Korean.
const OFFICIAL_CHECKED = dateLabel("2026-10-25", LOCALE);
const YEN_PRICES_CHECKED = dateLabel("2026-11-09", LOCALE);
const TRUSTPILOT_CHECKED = dateLabel("2026-11-11", LOCALE);
const PLANS_CHECKED = dateLabel("2026-11-18", LOCALE);
const PLANS_CHECKED_ISO = "2026-11-18";
// Re-read on 12 Dec 2026 (R01), unchanged from 4 Dec.
const OPENING_CHECKED_ISO = "2026-12-12";
const VERDICT_CHECKED = dateLabel("2026-11-27", LOCALE);
const HOTSPOT_CHECKED_ISO = "2026-11-11";

const SAKURA_ESIM_URL = "https://www.sakuramobile.jp/travel/esim/";
const TRUSTPILOT_URL = "https://www.trustpilot.com/review/sakuramobile.jp";
const SAKURA_AFFILIATE = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const SAKURA_MONTHLY_PRICE_URL = "https://www.sakuramobile.jp/monthly/price/";
const SAKURA_SIM_URL = "https://www.sakuramobile.jp/travel/sim/";
const SAKURA_WIFI_URL = "https://www.sakuramobile.jp/travel/wifi/";
const SAKURA_VOICE_URL = "https://www.sakuramobile.jp/monthly/voice/";
const SAKURA_ABOUT_URL = "https://www.sakuramobile.jp/about-us/";
const SIM_CARD_FROM = "¥3,850";

const KLOOK_ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KLOOK_NAME = "클룩 일본 eSIM";
const KLOOK_PRICE_UNKNOWN = "클룩에서 확인";

const latest = latestCheckedAt();
const pricesCheckedAt = latest ? dateLabel(latest.slice(0, 10), LOCALE) : "확인 전";

const EN_MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "6 Nov 2026" -> "2026-11-6", for dateLabel(). */
function isoOfEnDate(s: string): string {
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})$/);
  return m ? `${m[3]}-${EN_MONTH.indexOf(m[2]) + 1}-${m[1]}` : s;
}
const KLOOK_SPECS_CHECKED = dateLabel(isoOfEnDate(klookEsim.specsCheckedAt), LOCALE);

/** "Unlimited / 7 days" -> "무제한 / 7일". The figures are untouched. */
function planName(name: string): string {
  return name.replace(/^Unlimited/, "무제한").replace(/(\d+) days?$/, "$1일");
}
const fromLabel = (p: EsimPlan | null) => (p ? `${formatUsd(p.priceUsd)} / ${planName(p.name)}` : "—");
/** "SoftBank (+2 others)" -> "SoftBank 외 2개". */
const network = (s: string) => s.replace(/\s*\(\+(\d+) others?\)/, " 외 $1개");

const SIMBYE_FROM = fromLabel(cheapestPlan("simbye"));
const FROM = fromLabel(cheapestPlan("sakura"));
const AIRALO_FROM = fromLabel(cheapestPlan("airalo"));

// Task jtk-20261212-R01: the same figures as the English page, re-read on sakuramobile.jp
// (/travel/esim/, /travel/sim/, /about-us/) on this date; Japan Wireless from lib/japan-wireless.
const R01_CHECKED_ISO = "2026-12-12";
const SAKURA_7 = { cap: "¥4,620", unlimited: "¥5,775", voice: "¥10,340" };
const SAKURA_14 = { cap: "¥6,930", unlimited: "¥9,240", voice: "¥14,575" };
const JW_7 = jwEsim5g(7);
const JW_14 = jwEsim5g(14);
const yen = (n: number | undefined) => (n ? `¥${n.toLocaleString("en-US")}` : "—");
const simbyeUnl7 = plansFor("simbye").find((p) => p.unlimited && p.days === 7) ?? null;
const simbyeUnl14 = cheapestCovering("simbye", 14, simbyeUnl7 ?? undefined);
const simbyeLabel = (p: EsimPlan | null) =>
  p ? `${formatUsd(p.priceUsd)}${p.days !== 7 && p.days !== 14 ? `(${p.days}일)` : ""}` : "—";

const sakuraPlans = plansFor("sakura");
function usdFor(days: number, unlimited: boolean): string {
  const plan = sakuraPlans.find((p) => p.days === days && p.unlimited === unlimited);
  return plan ? formatUsd(plan.priceUsd) : "—";
}

const productRows = [
  { product: "여행용 eSIM, 하루 3 GB(docomo)", length: "1~90일", data: "하루 3 GB, 이후 200 kbps", price: "7일 ¥4,620, 30일 ¥9,900", calls: "아니요, 데이터 전용" },
  { product: "여행용 eSIM, 무제한(au)", length: "1~31일", data: "휴대폰 자체 사용은 무제한", price: "7일 ¥5,775, 30일 ¥14,575", calls: "아니요, 데이터 전용" },
  { product: "여행용 음성 통화+데이터 eSIM(au)", length: "최대 90일", data: "하루 3 GB", price: "공식 요금표 참고", calls: "예, 일본 전화번호, 일본 국내 통화 최대 480분, 대면 본인 인증 필요" },
  { product: "여행용 SIM 카드", length: "4~93일", data: "하루 3 GB 또는 무제한", price: "¥3,850부터", calls: "아니요, 데이터 전용" },
  { product: "여행용 포켓와이파이 렌털", length: "1일 단위", data: "모든 기기에서 함께 쓰는 와이파이", price: "하루 ¥329부터", calls: "아니요" },
  { product: "월정액 음성 통화+데이터 SIM / eSIM(docomo)", length: "월 단위", data: "월 5~100 GB", price: "월 ¥3,278~¥12,078 + 개통비 ¥5,500", calls: "예, 070/080/090 번호, 통화료 30초당 16.5엔" },
  { product: "월정액 데이터 전용 SIM / eSIM(docomo)", length: "월 단위", data: "월 5~100 GB", price: "월 ¥2,728~¥11,528 + 개통비 ¥5,500", calls: "아니요" },
  { product: "월정액 포켓와이파이(SoftBank)", length: "월 단위", data: "100 GB 또는 200 GB", price: "월 ¥5,478 또는 ¥7,128 + 개통비 ¥5,500", calls: "아니요" },
  { product: "홈 와이파이 / 광인터넷", length: "연간 약정 없음", data: "무제한", price: "월 ¥7,678(홈 와이파이, 1 Gbps 광인터넷), ¥10,428(10 Gbps)", calls: "아니요" },
];

const orderRows = [
  {
    product: "여행용 eSIM(데이터)",
    order: "출국 전 언제든 온라인으로 주문",
    receive: "eSIM 페이지 링크가 담긴 이메일을 받고, 그 페이지에서 QR 코드를 발급. 수령할 필요 없음",
    starts: "하루 3 GB: 설치한 날부터. 무제한: 일본에서 휴대폰이 통신망에 연결된 날부터",
  },
  {
    product: "여행용 음성 통화+데이터 eSIM",
    order: "온라인으로 주문",
    receive: "본인 확인을 위해 카운터에서 직접 수령. eSIM을 이메일로 보내지 않음",
    starts: "본인 확인 뒤 QR 코드가 발급된 날부터",
  },
  {
    product: "여행용 SIM 카드",
    order: "수령일 최소 3일 전까지 주문",
    receive: "나리타, 하네다, 간사이, 후쿠오카 공항 카운터, 신주쿠 사무소, 호텔, 우체국 또는 거주지 주소",
    starts: "SIM을 넣고 APN 설정. 반납하지 않고 사용 후 폐기",
  },
  {
    product: "포켓와이파이 렌털",
    order: "온라인으로 주문",
    receive: "나리타, 하네다, 간사이, 후쿠오카 또는 신치토세 공항, 우체국, 숙소",
    starts: "요금 선납 반송 봉투에 넣어 일본의 우체통에 투함",
  },
  {
    product: "월정액 SIM / eSIM",
    order: "영어로 온라인 신청. 일본 은행 계좌 불필요",
    receive: "재류 카드나 마이넘버 카드가 있으면 온라인 본인 확인 뒤 eSIM QR 코드를 이메일로, SIM은 우편으로 받음. 여권만 있으면 공항 카운터나 신주쿠 사무소에서 수령",
    starts: "월 단위, 약정 없음",
  },
];

const priceRows = [
  { days: 3, capJpy: "¥2,750", unlimitedJpy: "¥3,245" },
  { days: 5, capJpy: "¥3,850", unlimitedJpy: "¥4,565" },
  { days: 7, capJpy: "¥4,620", unlimitedJpy: "¥5,775" },
  { days: 10, capJpy: "¥5,610", unlimitedJpy: "¥7,370" },
  { days: 15, capJpy: "¥7,165", unlimitedJpy: "¥9,680" },
  { days: 30, capJpy: "¥9,900", unlimitedJpy: "¥14,575" },
];

const planDiffRows = [
  { feature: "가격, 7일 / 14일(세금 포함)", unlimited: `${SAKURA_7.unlimited} / ${SAKURA_14.unlimited}`, cap: `${SAKURA_7.cap} / ${SAKURA_14.cap}` },
  { feature: "통신망", unlimited: "au(KDDI) 5G", cap: "docomo 5G" },
  { feature: "고속 데이터", unlimited: "휴대폰 자체 사용은 무제한, 하루 제한 없음", cap: "하루 최대 3 GB" },
  {
    feature: "하루 사용량을 넘긴 뒤",
    unlimited: "일일 데이터 사용량 제한 없음",
    cap: "끊기지는 않지만 eSIM은 200 kbps, 실물 SIM 카드는 1 Mbps로 제한",
  },
  {
    feature: "데이터 제공량 갱신 시점",
    unlimited: "—",
    cap: "매일 일본 시간 자정",
  },
  {
    feature: "핫스팟 / 테더링",
    unlimited: "가능. 여행 전체에 쓰는 한도가 하나: 1~3일 요금제 2 GB, 7일 6 GB, 14일 13 GB, 27~31일 30 GB",
    cap: "가능. 별도의 핫스팟 한도는 표시되어 있지 않음",
  },
  { feature: "가장 긴 요금제", unlimited: "31일", cap: "90일" },
  {
    feature: "일본 전화번호",
    unlimited: "아니요, 데이터 전용",
    cap: "이 요금제는 데이터 전용. 별도의 음성 통화+데이터 eSIM에는 번호가 있음",
  },
  {
    feature: "설치할 수 있는 시점",
    unlimited: "출국 전. 한국에서 설치 가능",
    cap: "사용을 시작할 날에만",
  },
  {
    feature: "이용 기간이 시작되는 시점",
    unlimited: "일본에 도착한 뒤",
    cap: "eSIM을 설치한 때",
  },
];

const simVsEsimRows = [
  { feature: "받는 방법", esim: "발급되는 QR 코드. 배송 없음", sim: "일본 안에서 수령하거나 배송받음" },
  { feature: "선택 가능한 이용 기간", esim: "1~90일", sim: "4, 7, 10, 12, 15, 21, 31, 46, 62, 93일" },
  { feature: "통신망", esim: "au(무제한) 또는 docomo(하루 3 GB)", sim: "au(무제한) 또는 docomo(하루 3 GB)" },
  { feature: "하루 3 GB를 다 쓴 뒤 속도", esim: "200 kbps", sim: "1 Mbps" },
  { feature: "일본 전화번호", esim: "데이터 전용. 음성 통화+데이터 eSIM은 별도 상품", sim: "아니요, 데이터 전용" },
  {
    feature: "필요한 기기",
    esim: "SIM 프리이고 eSIM 지원. 중국·홍콩·마카오에서 판매된 iPhone과 Apple Watch는 사용 불가",
    sim: "SIM 프리(잠금 해제)",
  },
  { feature: "준비 기간", esim: "없음. 우편이 아니라 발급 방식", sim: "수령일 최소 3일 전까지 주문" },
  { feature: "반납", esim: "반납할 것 없음", sim: "반납 불필요" },
];

const pickupRows = [
  { where: "공항 카운터", detail: "나리타, 하네다, 간사이, 후쿠오카 국제공항. 간사이와 후쿠오카는 Sakura Mobile 자체 카운터, 나리타와 하네다는 제휴 카운터", note: "가장 일반적인 방법. 도착해서 받으면 열차를 타기 전에 인터넷 연결" },
  { where: "Sakura Mobile 신주쿠 사무소", detail: "도쿄 니시신주쿠(훗사(요코타), 이와쿠니, 사세보에도 제휴 카운터)", note: "도쿄 중심부 호텔에 머물 때, 또는 음성 통화+데이터의 대면 본인 인증" },
  { where: "호텔", detail: "Sakura Mobile이 일본 내 모든 호텔로 배송", note: "체크인 때 수령. 늦게 도착하거나 카운터가 없는 공항으로 들어올 때 좋음" },
  { where: "가까운 우체국", detail: "전국에서 이용 가능", note: "Sakura Mobile은 택배를 받기 어려운 에어비앤비 숙박에 이 방법을 권함" },
  { where: "거주지 주소", detail: "거주지 주소를 포함해 일본 전역에서 수령 가능", note: "친구나 가족 집, 장기 임대 숙소에 머물 때" },
];

const pros = [
  "영어 사이트, 영어 결제, 영어 고객센터",
  "eSIM, 실물 SIM 카드, 포켓와이파이 세 가지 방법을 한 회사에서",
  "au 무제한 5G 또는 docomo 하루 3 GB",
  "음성 통화+데이터 eSIM으로 일본 전화번호를 받을 수 있음",
  "나리타, 하네다, 간사이, 후쿠오카에서 수령하거나 호텔로 배송",
];

const cons = [
  "데이터 전용 여행용 eSIM보다 몇 배 비쌈",
  "주력 eSIM과 SIM 카드 요금제에는 전화번호가 없음",
  "음성 통화+데이터는 도착 후 대면 본인 인증이 필요",
  "중국·홍콩·마카오에서 판매된 iPhone은 eSIM을 아예 쓸 수 없음",
  "무제한 요금제의 핫스팟 데이터는 휴대폰 자체 사용과 달리 여행 전체 한도가 있음",
];

const whoFor = [
  {
    title: "장기 체류 여행자",
    desc: "eSIM은 최대 90일, 실물 SIM은 최대 93일까지 하루 단위로 팔기 때문에, 6주 체류도 짧은 요금제를 이어 살 필요 없이 한 번에 살 수 있습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: "일본 전화번호가 필요한 여행자",
    desc: "일본 여행용 eSIM은 거의 모두 데이터 전용입니다. Sakura Mobile의 음성 통화+데이터 eSIM은 예외로, 일본에 도착한 뒤 대면 본인 인증을 거치면 일본 전화번호, SMS, 일본 국내 통화를 쓸 수 있습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    title: "지방과 시골을 다니는 여행자",
    desc: "docomo는 일본 통신사 중 지방 커버리지가 가장 넓고, 하루 3 GB 요금제가 docomo 망을 씁니다. 도호쿠, 시코쿠, 규슈 지방으로 간다면 이 요금제를 고르세요. 무제한 요금제는 au 망입니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "휴대폰이 eSIM을 쓸 수 없는 사람",
    desc: "SIM 잠금이 해제되지 않은 단말기, 오래된 휴대폰, 중국·홍콩·마카오에서 판매된 iPhone이라면 대부분의 여행용 eSIM을 쓸 수 없습니다. Sakura Mobile에는 실물 SIM 카드와 포켓와이파이 렌털이 있어 대신 쓸 수 있습니다.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

const setupSteps = [
  {
    title: "휴대폰의 다른 eSIM과 SIM을 모두 끄기",
    desc: "Sakura Mobile 설정 안내의 첫 단계입니다. 설치가 다른 회선에 잘못 들어가지 않도록, 시작하기 전에 Sakura Mobile 외의 eSIM과 실물 SIM을 모두 끄세요.",
  },
  {
    title: "안정적인 와이파이에 연결하기",
    desc: "프로필은 인터넷으로 내려받으므로 도중에 끊기지 않는 연결이 필요합니다. 이동 중 연결이 끊길 수 있는 공항 와이파이 대신 호텔이나 집 와이파이를 쓰세요.",
  },
  {
    title: "QR 코드를 발급해 스캔하거나 길게 누르기",
    desc: "Sakura Mobile은 eSIM을 QR 코드로 발급합니다. 코드를 띄운 뒤 설치할 휴대폰으로 스캔하거나, 그 휴대폰 화면에 코드가 있다면 길게 누르세요. 안내에는 SM-DP+를 직접 입력하는 단계가 없습니다.",
  },
  {
    title: "Android는 APN 설정까지 마치기",
    desc: "Android에는 iPhone에 없는 단계가 하나 더 있습니다. 이름 sakuramobile, APN vmobile.jp, 사용자 이름 sakura@sakuramobile.jp, 비밀번호 sakura, 인증 유형 PAP or CHAP을 모두 소문자로 입력하세요.",
  },
  {
    title: "요금제에 맞는 시점에 설치하기",
    desc: "무제한은 출국 전에 설치할 수 있고, 이용 기간은 일본에 도착한 뒤 시작됩니다. 하루 3 GB 요금제는 설치하는 순간 이용 기간이 시작되므로 도착한 뒤에 설치하세요. 음성 통화+데이터는 도착 전에는 개통할 수 없습니다.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Sakura Mobile은 믿을 만한가요?",
    a: `네. Sakura Mobile은 도쿄 신주쿠구 니시신주쿠 1-3-13 Zenken Plaza II의 Og inc.가 운영하며, 2014년부터 지금까지 50만 명 이상의 고객에게 서비스를 제공했다고 밝히고 있습니다. 영어로 가입할 수 있고 영어 고객 지원도 받을 수 있으며, docomo와 au 요금제가 있으며, 간사이와 후쿠오카 공항에 자체 카운터, 나리타와 하네다 공항에 제휴 카운터가 있습니다(sakuramobile.jp/about-us, ${R01_CHECKED_ISO} 확인). Trustpilot에서는 ${TRUSTPILOT_CHECKED} 확인 기준 리뷰 1,586건, TrustScore 4.8이었습니다. 1~2주 여행에 모바일 데이터만 필요하다면 저렴한 선택은 아닙니다. 7일 여행용 eSIM은 ${SAKURA_7.cap}(하루 3 GB) 또는 ${SAKURA_7.unlimited}(무제한)이며 세금 포함입니다.`,
  },
  {
    q: "Sakura Mobile 하루 3 GB와 무제한, 어느 쪽을 골라야 하나요?",
    a: `데이터를 많이 쓴다면 무제한입니다. au(KDDI) 5G 망에 하루 제한이 없고, 7일 ${SAKURA_7.unlimited}, 14일 ${SAKURA_14.unlimited}(세금 포함)이며 1~31일로 팔고, 제한은 핫스팟뿐입니다(7일 요금제 6 GB, 14일 13 GB). 오래 머물거나 지방으로 간다면 하루 3 GB입니다. docomo 망이고 ${SAKURA_7.cap}, ${SAKURA_14.cap}이며 최대 90일까지 팔고, 하루 3 GB를 넘기면 일본 시간 자정까지 200 kbps로 느려집니다. ${R01_CHECKED_ISO}에 sakuramobile.jp/travel/esim/에서 확인했습니다.`,
  },
  {
    q: "Sakura Mobile과 Japan Wireless, 무제한 데이터는 어느 쪽이 나은가요?",
    a: `짧은 여행이라면 Japan Wireless가 더 저렴합니다. KDDI 망의 5G 무제한 eSIM이 7일 ${yen(JW_7?.yen)}, 14일 ${yen(JW_14?.yen)}이고, Sakura Mobile 무제한은 ${SAKURA_7.unlimited}, ${SAKURA_14.unlimited}이며 둘 다 하루 데이터 제한이 없습니다. 한 달 넘게 머물거나(하루 3 GB 요금제는 최대 90일), 실물 SIM 카드나 음성 통화+데이터 eSIM의 일본 전화번호가 필요하다면 Sakura Mobile이 낫습니다. Japan Wireless는 ${JW_ESIM_RECHECKED}, Sakura Mobile은 ${R01_CHECKED_ISO} 확인.`,
  },
  {
    q: "Sakura Mobile eSIM에 일본 전화번호가 있나요?",
    a: `데이터 eSIM에는 없습니다. 하루 3 GB와 무제한 eSIM은 데이터 전용입니다. 하루 3 GB 음성 통화+데이터 eSIM(au)은 일본 전화번호, SMS, 일본 국내 통화(1~10일 요금제 최대 120분, 61~90일 480분)가 포함되며 7일 ${SAKURA_7.voice}, 14일 ${SAKURA_14.voice}(세금 포함)이지만, 시작하기 전에 공항 카운터나 신주쿠 사무소에서 대면 본인 인증을 받아야 합니다. 거주자는 월정액 음성 통화+데이터 SIM 또는 eSIM으로 070/080/090 번호를 받습니다. ${R01_CHECKED_ISO}에 sakuramobile.jp에서 확인했습니다.`,
  },
  {
    q: "Sakura Mobile SIM 카드는 어디서 받나요?",
    a: `나리타, 하네다, 간사이, 후쿠오카 국제공항, Sakura Mobile 신주쿠 사무소, 호텔, 가까운 우체국, 거주지 주소에서 받을 수 있습니다. 수령일 최소 3일 전까지 주문하고, SIM 카드는 반납할 필요가 없습니다. 데이터 eSIM은 이메일로 받으므로 수령할 필요가 없습니다. ${R01_CHECKED_ISO}에 sakuramobile.jp/travel/sim/에서 확인했습니다.`,
  },
];

const related: RelatedItem[] = [
  { href: "/guides/esim/japan-phone-number-for-foreigners", title: "외국인을 위한 일본 전화번호: 070/080/090 요금제(영어)" },
  { href: "/guides/esim/japan-sim-card-for-students", title: "유학생을 위한 일본 SIM 카드: 요금제와 재류 카드(영어)" },
  { href: "/guides/esim/japan-sim-card-working-holiday", title: "워킹홀리데이 일본 SIM 카드: 요금제와 규정(영어)" },
  { href: "/guides/esim/japan-home-internet-for-foreigners", title: "외국인을 위한 일본 집 인터넷: 가격과 설치(영어)" },
  { href: "/guides/esim/japan-sim-card-long-term-stay", title: "일본 장기 체류 SIM 카드: 90일 이상 요금제(영어)" },
  { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
  { href: "/ko/guides/esim/airalo-japan-review", title: "에어알로(Airalo) 일본 eSIM 후기 2026: 요금·통신망·설정" },
  { href: "/guides/esim/japan-sim-card-vs-esim-2026", title: "일본 SIM 카드 vs eSIM 2026: 무엇을 살까?(영어)" },
  { href: "/guides/esim/pocket-wifi-vs-esim-japan", title: "일본 포켓와이파이 vs eSIM(2026): 어느 쪽이 나을까?(영어)" },
  { href: "/guides/esim/esim-go-japan-review", title: "eSIM Go 일본 리뷰 2026: 가장 좋은 저가 eSIM?(영어)" },
];

const TITLE = "사쿠라 모바일 후기 2026: Sakura Mobile eSIM·SIM 카드 가격, 믿을 만할까?";
const H1 = "사쿠라 모바일 후기 2026: eSIM·SIM 카드 가격, 믿을 만할까?";
const DESC = `사쿠라 모바일(Sakura Mobile) 후기: 여행용 eSIM ${verdictPrices.sakuraTravelFrom}부터, 7일 ${verdictPrices.sakuraTravel7Days3Gb}(하루 3 GB) 또는 무제한 ${verdictPrices.sakuraTravel7DaysUnlimited}, SIM 카드 ${SIM_CARD_FROM}부터. 2014년부터 운영한 도쿄 회사.`;

const trail: Crumb[] = [...TRAIL_BASE.ko, { href: "/ko/guides/esim/best-esim-japan", label: "일본 이심 추천" }, { label: "사쿠라 모바일 후기" }];

const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

/** The English page's EsimBrandCompare, in Korean: Sakura's cheapest plan per trip against Simbye's. */
function BrandCompare() {
  const tag = pageTag(useRouter().pathname);
  const placement = ESIM_PLACEMENT.brandCompare;
  const rows: { trip: string; plan: EsimPlan; simbye: EsimPlan | null }[] = [];
  const add = (trip: string, days: number, plan: EsimPlan | null) => {
    if (plan) rows.push({ trip, plan, simbye: cheapestCovering("simbye", days, plan) });
  };
  for (const days of [3, 7, 15, 30]) add(`${days}일`, days, cheapestCovering("sakura", days));
  if (!rows.every((r) => r.plan.unlimited)) add("7일, 무제한", 7, cheapestUnlimited("sakura", 7));
  return (
    <section className={blocks.block} data-placement={placement}>
      <h2 className={blocks.heading}>Sakura Mobile vs Simbye vs 클룩 eSIM: 같은 여행 기간으로 비교</h2>
      <p className={blocks.intro}>
        각 행은 그 여행 기간에 맞는 Sakura Mobile의 가장 싼 요금제와, 같은 일수와 데이터 이상을 주는 가장 싼 Simbye 요금제입니다.
      </p>
      <table className={blocks.table}>
        <thead>
          <tr>
            <th>여행 기간</th>
            <th>Sakura Mobile</th>
            <th>Simbye</th>
            <th>클룩 eSIM</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ trip, plan, simbye }) => (
            <tr key={trip}>
              <td className={blocks.seller}>{trip}</td>
              <td data-label="Sakura Mobile">
                <strong>{formatUsd(plan.priceUsd)}</strong>
                <span className={blocks.withCode}>{planName(plan.name)}</span>
              </td>
              <td data-label="Simbye">
                {simbye ? (
                  <>
                    <strong>{formatUsd(simbye.priceUsd)}</strong>
                    {simbye.discountedUsd ? ` (코드 적용 시 ${formatUsd(simbye.discountedUsd)})` : ""}
                    <span className={blocks.withCode}>{planName(simbye.name)}</span>
                  </>
                ) : (
                  "—"
                )}
              </td>
              <td data-label="클룩 eSIM">{KLOOK_PRICE_UNKNOWN}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={blocks.buttons}>
        <a href={simbyeTrackedUrl(placement, tag)} className={blocks.buy} target="_blank" rel="sponsored nofollow noopener">
          Simbye 보기 →
        </a>
        <KlookLink href={KLOOK_ESIM_URL} adPlacement={placement} className={blocks.buySecondary} target="_blank" rel={KLOOK_REL}>
          클룩 eSIM 보기 →
        </KlookLink>
        <a href={getProvider("sakura").affiliateUrl} className={blocks.buySecondary} target="_blank" rel="sponsored nofollow noopener">
          Sakura Mobile 보기 →
        </a>
      </div>
      <p className={blocks.code}>
        코드 <strong className={blocks.codeValue}>{SIMBYE_DISCOUNT_CODE}</strong>을 입력하면 모든 Simbye eSIM 요금제가{" "}
        {SIMBYE_DISCOUNT_PERCENT}% 할인됩니다. Simbye 버튼을 누르면 코드가 자동으로 적용됩니다.
      </p>
      <p className={blocks.note}>
        가격은 미국 달러, {pricesCheckedAt} 확인. 무제한 요금제는 고속 데이터 기준이 서로 다르므로 가격만으로 비교하기 전에 조건을
        확인하세요. 클룩은 일수와 데이터를 고르기 전에 US$1.05부터라고만 표시하고 어느 요금제인지 밝히지 않아 요금제별 가격은 싣지
        않았습니다. 제휴 링크입니다.
      </p>
    </section>
  );
}

/** The English page's ProviderPlanTable for Sakura Mobile, in Korean. */
function PlanTable() {
  const provider = getProvider("sakura");
  const note = (n?: string | null) =>
    !n ? null : n.startsWith("3 GB/day") ? "하루 3 GB까지 고속, 이후 감속(Docomo)" : n.startsWith("Unlimited on-device") ? "휴대폰 자체 사용은 무제한(au/KDDI), 핫스팟은 기간별 한도" : null;
  return (
    <div>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["요금제", "데이터", "기간", "가격", "1 GB당 가격"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sakuraPlans.map((plan) => (
                <tr key={plan.id}>
                  <td className={styles.tdProvider}>{planName(plan.name)}</td>
                  <td style={{ fontWeight: 700, color: plan.unlimited ? "var(--accent)" : "var(--sumi)", whiteSpace: "nowrap" }}>
                    {plan.unlimited ? "무제한" : `${plan.gb} GB`}
                    {note(plan.note) && <span className={tools.tdNote}>{note(plan.note)}</span>}
                  </td>
                  <td className={styles.tdNetwork} style={{ whiteSpace: "nowrap" }}>{plan.days}일</td>
                  <td className={styles.tdPrice}>{formatUsd(plan.priceUsd)}</td>
                  <td className={plan.perGb === null ? tools.tdMuted : undefined} style={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {plan.perGb === null ? "—" : `${formatUsd(plan.perGb)}/GB`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.6rem" }}>
        <span className={tools.liveBadge}><span className={tools.liveDot} /> 매일 가격 확인</span>
        <span>
          미국 달러 가격은 {provider.name} 공식 사이트 기준, {provider.fetchedAt ? dateLabel(provider.fetchedAt.slice(0, 10), LOCALE) : "확인 전"} 확인.{" "}
          <Link href="/ko/guides/esim/japan-esim-data-plans" className={tools.inlineLink}>모든 업체 비교 →</Link>
        </span>
      </p>
    </div>
  );
}

export default function KoSakuraMobileReviewPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: esimProductJsonLd("sakura", ROUTE, "Sakura Mobile Travel eSIM", "하루 3 GB 요금제와 무제한 요금제가 있는 일본 회사의 여행용 eSIM."),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>가격 확인 {pricesCheckedAt}, 업데이트 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            Sakura Mobile 여행용 eSIM은 {verdictPrices.sakuraTravelFrom}부터이고, 7일 요금은 하루 3 GB(docomo){" "}
            {verdictPrices.sakuraTravel7Days3Gb}, 무제한(au) {verdictPrices.sakuraTravel7DaysUnlimited}입니다. SIM 카드는{" "}
            {SIM_CARD_FROM}부터이며 모두 세금 포함입니다. 도쿄 신주쿠의 Og inc.가 2014년부터 여행자를 대상으로 운영하는 일본
            회사로, 나리타, 하네다, 간사이, 후쿠오카 공항에 수령 카운터가 있습니다(sakuramobile.jp, 최종 확인: {OPENING_CHECKED_ISO}).
          </p>
          <div className={styles.heroBadges}>
            {["매일 가격 확인", "독립 리뷰", "실물 SIM과 eSIM"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.pickCtaRow} style={{ marginBottom: "0.6rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Sakura Mobile 신청 →
          </a>
          <a href={esimLink("simbye")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            짧은 여행: Simbye eSIM →
          </a>
          <KlookLink href={KLOOK_ESIM_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
            짧은 여행: 클룩 eSIM →
          </KlookLink>
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", margin: "0 0 1.5rem", lineHeight: 1.6 }}>
          가격으로 비교하나요? Simbye 일본 eSIM은 {SIMBYE_FROM}부터이고, 코드 <strong>{SIMBYE_DISCOUNT_CODE}</strong>를 입력하면{" "}
          {SIMBYE_DISCOUNT_PERCENT}% 할인됩니다(가격 정보 {pricesCheckedAt} 확인).{" "}
          <a href={esimLink("simbye")} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">
            Simbye 일본 요금제 보기 →
          </a>{" "}
          클룩 가격은 날짜에 따라 달라지므로 별도로 표기하지 않았습니다.
        </p>

        <section className={styles.bodySection} style={{ marginBottom: "1.5rem" }}>
          <h2 className={styles.sectionTitle}>Sakura Mobile은 믿을 만한가요?</h2>
          <p className={styles.bodyText}>
            네. Sakura Mobile은 도쿄 신주쿠구 니시신주쿠의 회사 Og inc.가 운영하는 서비스이며, 2014년부터 고객 50만 명 이상에게
            서비스해 왔다고 밝힙니다. 신뢰보다는 가격이 문제입니다. 1~2주 여행에 모바일 데이터만 필요하다면 데이터 전용 eSIM보다 비쌉니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>결론</td>
                    <td className={styles.ftEsim}>
                      <strong>믿을 만함: 사무소, 공항 카운터, 영어 지원을 갖춘 도쿄 등록 업체.</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>운영 회사</td>
                    <td className={styles.ftSim}>Og inc., 도쿄도 신주쿠구 니시신주쿠 1-3-13 Zenken Plaza II 6층(우편번호 160-0023)</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>운영 기간</td>
                    <td className={styles.ftSim}>2014년부터. 자사 집계 고객 50만 명 이상</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>통신망</td>
                    <td className={styles.ftSim}>여행용 요금제는 docomo와 au(KDDI), 전체 상품은 docomo, au, SoftBank</td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>지원</td>
                    <td className={styles.ftSim}>
                      가입, 요금제 변경, 기술 지원 모두 영어. 간사이와 후쿠오카 공항 자체 카운터, 나리타와 하네다 제휴 카운터, 신주쿠
                      사무소. 해외 발행 카드 결제 가능
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>평판</td>
                    <td className={styles.ftSim}>
                      Trustpilot TrustScore 4.8, 리뷰 1,586건(
                      <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>trustpilot.com</a>
                      , {TRUSTPILOT_CHECKED} 확인)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {R01_CHECKED_ISO}.{" "}
            <a href={SAKURA_ABOUT_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/about-us
            </a>
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM과 SIM 카드 중 무엇을 고를까?</h2>
          <p className={styles.bodyText}>
            통신망과 요금제(docomo 하루 3 GB 또는 au 무제한)는 같고 받는 방법이 다릅니다. eSIM은 이메일로 QR 코드를 받는 방식이며 이용 기간은 1~90일이고,
            SIM 카드는 일본에서 받는 실물 카드이며 이용 기간은 4~93일입니다. 휴대폰이 eSIM을 쓸 수 없다면(중국·홍콩·마카오에서 판매된 iPhone
            포함) SIM 카드를 고르세요. 하루 3 GB를 넘기면 eSIM은 200 kbps, SIM 카드는 1 Mbps로 느려집니다.
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            여행용 eSIM은 {verdictPrices.sakuraTravelFrom}부터이고, 7일은 {verdictPrices.sakuraTravel7Days3Gb}(하루 3 GB) 또는{" "}
            {verdictPrices.sakuraTravel7DaysUnlimited}(무제한), SIM 카드는 {SIM_CARD_FROM}부터이며 세금 포함입니다. 일본 전화번호가
            있는 월정액 요금제는 월 {verdictPrices.sakuraMonthly5Gb}에 개통비 {verdictPrices.sakuraActivation}이 추가됩니다.
          </p>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 카드를 공항에서 받을 수 있나요?</h2>
          <p className={styles.bodyText}>
            네. 수령일 최소 3일 전까지 주문하면 나리타, 하네다, 간사이, 후쿠오카 공항 네 곳의 카운터에서 받을 수 있습니다. 호텔이나
            우체국에서도 수령할 수 있고, 데이터 eSIM은 수령할 필요가 전혀 없습니다.
          </p>
        </section>

        {/* The English page's one-line Sakura lead and sign-up button, then the translated verdict box. */}
        <p className={styles.bodyText}>
          <strong>Sakura Mobile 한 줄 요약:</strong> 여행용 eSIM은 <strong>{verdictPrices.sakuraTravelFrom}부터</strong>(7일 하루
          3 GB {verdictPrices.sakuraTravel7Days3Gb}, 무제한 {verdictPrices.sakuraTravel7DaysUnlimited}), 일본 전화번호가 있는{" "}
          <strong>월정액 음성 통화+데이터 요금제는 월 {verdictPrices.sakuraMonthly5Gb}부터</strong>에 개통비{" "}
          {verdictPrices.sakuraActivation}이 추가되며 세금 포함입니다(sakuramobile.jp, {VERDICT_CHECKED} 확인). 신청은 Sakura
          Mobile 사이트에서 합니다. 1~2주 여행에 모바일 데이터만 필요하다면 아래 표의 클룩 eSIM을 사는 편이 더 간단합니다.
        </p>
        <p style={{ margin: "0 0 1.1rem" }}>
          <a href={SAKURA_AFFILIATE} className={styles.verdictBtn} target="_blank" rel="noopener noreferrer nofollow">
            Sakura Mobile 신청 →
          </a>
        </p>
        <EsimVerdictBox route={ROUTE} locale="ko" />

        <p className={styles.bodyText}>
          <strong>Sakura Mobile eSIM의 데이터 요금제는 두 가지로, docomo 하루 3 GB가 7일 {SAKURA_7.cap}(14일{" "}
          {SAKURA_14.cap}), au 무제한이 7일 {SAKURA_7.unlimited}(14일 {SAKURA_14.unlimited})이며 세금 포함입니다.</strong> 짧은
          여행에서 일일 데이터 사용량 제한 없이 가장 저렴하게 쓰려면 Japan Wireless 5G 무제한 eSIM이 7일 {yen(JW_7?.yen)}이고, 일본
          전화번호(음성 통화+데이터 eSIM), 실물 SIM 카드, 한 달 넘는 체류(하루 3 GB는 최대 90일)가 필요하다면 Sakura Mobile을 사세요
          (sakuramobile.jp {R01_CHECKED_ISO}, japan-wireless.com {JW_ESIM_RECHECKED} 확인).
        </p>
        <p className={styles.bodyText}>
          <strong>Sakura Mobile</strong>은 단기 여행 요금제(<strong>Sakura Mobile eSIM</strong> <strong>7일 ¥4,620</strong>부터,
          SIM 카드 ¥3,850부터)와 월 단위 거주자 요금제를 함께 파는 일본 업체입니다. 070/080/090 일본 번호가 있는{" "}
          <strong>Sakura Mobile SIM 카드</strong> 또는 eSIM은 docomo 망으로 <strong>월 ¥3,278</strong>부터이고 개통비 ¥5,500이
          추가됩니다(세금 포함, sakuramobile.jp, {PLANS_CHECKED}). 유학, 워킹홀리데이, 취업처럼 3개월 이상 머문다면 월정액 요금제를,
          몇 주에서 한 달이라면 여행용 eSIM을 고르세요. 1~2주 동안 모바일 데이터만 필요하다면 Simbye나 클룩 같은 데이터 전용
          eSIM이 더 저렴합니다.
        </p>

        <BrandCompare />

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금제와 가격</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile은 무엇을 팔고, 요금제별 가격은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            상품은 두 종류입니다. 하루 단위로 사는 여행용 요금제와 일본에 사는 사람을 위한 월정액 요금제입니다. 월정액 음성 통화+데이터
            SIM 또는 eSIM은 일본 전화번호와 함께 <strong>월 ¥3,278</strong>부터이고, 여행용 eSIM 1주일은 <strong>¥4,620</strong>
            입니다. 모든 가격은 세금 포함입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>상품</th>
                    <th>기간</th>
                    <th>데이터</th>
                    <th>가격(세금 포함)</th>
                    <th>전화번호와 통화</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>추천</td>
                    <td className={styles.ftEsim} colSpan={4}>
                      <strong>일본에 한 달 이상 머문다면 월정액 SIM 또는 eSIM, 2주 이하이고 데이터만 필요하다면 데이터 전용 eSIM을
                      먼저 비교하세요.</strong> 그 사이라면 여행용 eSIM입니다.
                    </td>
                  </tr>
                  {productRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.length}</td>
                      <td className={styles.ftSim}>{row.data}</td>
                      <td className={styles.tdPrice}>{row.price}</td>
                      <td className={styles.ftSim}>{row.calls}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {PLANS_CHECKED_ISO}. sakuramobile.jp의{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>여행용 eSIM</a>,{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>여행용 SIM 카드</a>,{" "}
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>포켓와이파이 렌털</a>,{" "}
            <a href={SAKURA_MONTHLY_PRICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>월정액 요금표</a>{" "}
            페이지 기준입니다. 광인터넷은 건물에 따라 초기 비용 ¥3,300~¥25,300이 추가되고, 홈 와이파이는 ¥5,500입니다. 학생은 코드
            &ldquo;studentdiscount&rdquo;로 월정액 개통비가 ¥1,100 할인됩니다. 장기 체류에 맞는 월정액 요금제는{" "}
            <Link href="/guides/esim/japan-sim-card-long-term-stay" className={tools.inlineLink}>일본 장기 체류 SIM 카드(영어)</Link>,
            재류 카드를 받는 순서는{" "}
            <Link href="/guides/esim/japan-sim-card-working-holiday" className={tools.inlineLink}>워킹홀리데이 SIM 가이드(영어)</Link>,
            집 인터넷은{" "}
            <Link href="/guides/esim/japan-home-internet-for-foreigners" className={tools.inlineLink}>외국인을 위한 일본 집 인터넷(영어)</Link>
            에서 다룹니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>개요</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile은 어떤 회사인가요?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile은 외국인 방문객을 위해 만든 일본 전문 SIM, eSIM 업체입니다. Airalo 같은 세계 eSIM 판매처와 달리 일본만
            다룹니다. 요금제, 공항 카운터, 기기 호환성 확인 도구, 고객센터가 모두 해외 휴대폰을 들고 일본에 도착하는 사람을 위한
            것이고, 모두 영어로 제공됩니다.
          </p>
          <p className={styles.bodyText}>
            상품은 세 가지입니다. <strong>여행용 eSIM</strong>은 QR 코드로 발급하며 1~90일입니다. <strong>여행용 SIM 카드</strong>는
            공항에서 받거나 호텔로 배송받는 실물 SIM으로, 최대 93일까지 이용 기간을 선택할 수 있습니다. <strong>포켓와이파이</strong> 렌털은
            둘 다 쓸 수 없는 휴대폰을 위한 대안으로, Sakura Mobile은 하루 299엔(세금 포함 329엔)부터로 안내합니다({OFFICIAL_CHECKED}{" "}
            확인). 이 렌털을 다른 일본 포켓와이파이 업체와 비교한 내용은{" "}
            <Link href="/ko/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>일본 포켓와이파이 대여</Link>에 있습니다.
          </p>
          <p className={styles.bodyText}>
            무제한 여행용 eSIM은 au(KDDI) 5G 망을 쓰고 하루 속도 제한 없이 팔지만, 핫스팟에는 요금제 기간에 따라 1~3일 요금제
            2 GB부터 27~31일 요금제 30 GB까지 한도가 있습니다({HOTSPOT_CHECKED_ISO} 확인). Simbye, Airalo, eSIM Go, Holafly와 가격과
            공정 사용 기준을 비교한 내용은{" "}
            <Link href="/ko/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>일본 eSIM 무제한 비교</Link>에 있습니다.
          </p>
          <p className={styles.bodyText}>
            다른 업체와 비교하기 전에 알아 둘 점이 있습니다. 기본 eSIM과 SIM 요금제는 데이터 전용입니다. Sakura Mobile은 이 요금제를
            &ldquo;전화번호 없음, 데이터 전용&rdquo;으로 표시하며, Airalo나 Holafly와 같습니다. 다른 업체에 없는 것은 별도의{" "}
            <strong>음성 통화+데이터 eSIM</strong>으로, 일본 전화번호가 있지만 일본에 도착한 뒤 대면 본인 인증을 받아야 합니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금제 종류</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 하루 3 GB와 무제한, 어느 쪽을 골라야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하루 종일 동영상, 지도, 영상 통화를 쓴다면 무제한(7일 {SAKURA_7.unlimited}), 31일 넘게 머물거나 docomo로 지방을 다닌다면
            하루 3 GB(7일 {SAKURA_7.cap})입니다. 같은 상품의 용량 차이가 아니라 통신망이 다른 두 상품입니다. 무제한은 au(KDDI)이고
            휴대폰 자체 사용에 하루 제한이 없으며, 하루 3 GB는 docomo이고 3 GB를 넘기면 일본 시간 자정까지 200 kbps로 느려집니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>무제한 데이터(au)</th>
                    <th>하루 3 GB 데이터(docomo)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>추천</td>
                    <td className={styles.ftEsim}><strong>31일 이하 여행에서 데이터를 많이 쓸 때</strong></td>
                    <td className={styles.ftEsim}><strong>사용량이 적을 때, docomo의 지방 커버리지, 32~90일 체류</strong></td>
                  </tr>
                  {planDiffRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.unlimited}</td>
                      <td className={styles.ftSim}>{row.cap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R01_CHECKED_ISO}.{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/travel/esim/
            </a>{" "}
            (가격은 세금 포함, 핫스팟 한도는 같은 페이지의 요금제 목록 기준)
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-plan-table">
              Sakura Mobile eSIM 신청 →
            </a>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            정리하면, 지방으로 가거나 하루 3 GB로 충분하고 docomo를 원한다면 <strong>하루 3 GB</strong>를 고르세요. 하루 종일 동영상,
            지도, 영상 통화를 쓰거나 공항에서 설치하지 않고 출국 전에 설치하고 싶다면 <strong>무제한</strong>을 고르세요. 다만 다른
            사람과 테더링으로 데이터를 함께 쓴다면 먼저 핫스팟 한도를 확인하세요.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가격</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 가격은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            1주일은 하루 3 GB <strong>¥4,620</strong>, 무제한 <strong>¥5,775</strong>이고, 한 달은 <strong>¥9,900</strong>,{" "}
            <strong>¥14,575</strong>입니다. 아래 엔화 금액은 Sakura Mobile이 공개한 비교표의 금액으로, {YEN_PRICES_CHECKED}에 다시
            확인했으며 7일, 10일, 30일은 eSIM 요금제 페이지의 세금 포함 가격과 같습니다. 미국 달러 열은 이 사이트의 매일 가격 확인에서
            같은 요금제의 가격이며 {pricesCheckedAt}에 갱신했습니다. eSIM이나 SIM 카드를 한 번에 2개 이상 주문하면 자동으로 10%
            할인됩니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>여행 기간</th>
                    <th>하루 3 GB(docomo)</th>
                    <th>무제한(au)</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.days}>
                      <td className={styles.ftFeature}>{row.days}일</td>
                      <td className={styles.tdPrice}>
                        {row.capJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, false)}</span>
                      </td>
                      <td className={styles.tdPrice}>
                        {row.unlimitedJpy}
                        <span className={tools.tdNote}>{usdFor(row.days, true)}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {R01_CHECKED_ISO}(7일, 10일, 30일. 14일도 하루 3 GB {SAKURA_14.cap}, 무제한 {SAKURA_14.unlimited}).{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              Sakura Mobile 여행용 eSIM 페이지
            </a>
            . 3일, 5일, 15일 행은 {YEN_PRICES_CHECKED}에 확인한 Sakura Mobile 비교 글 기준입니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            세금 관련: Sakura Mobile 비교표는 요금제마다 엔화 금액 하나만 싣고 세금 표시가 없지만, 상품 페이지는 대표 가격을 두 가지로
            표시합니다. 여행용 eSIM은 &ldquo;from 1,250 JPY (1,375 JPY, tax incl.)&rdquo;, 여행용 SIM 카드는 &ldquo;from 3,500 JPY
            (3,850 JPY, tax incl.)&rdquo;입니다. 7일, 10일, 30일 금액은 eSIM 요금제 페이지의 세금 포함 가격(세전 ¥4,200, ¥5,100,
            ¥9,000)과 정확히 같으므로 표의 금액은 총액으로 보고, 결제할 때 확인하세요. 15일 하루 3 GB 금액은 {YEN_PRICES_CHECKED}{" "}
            비교 글에 &ldquo;7,1650&rdquo;으로 적혀 있어 여기서는 ¥7,165로 표시했으니 결제할 때 확인하세요. Sakura Mobile은 결제는
            엔화로만 처리되며 다른 통화로 표시된 가격은 참고용이라고 안내합니다.
          </p>
          <div style={{ marginTop: "1.75rem" }}>
            <PlanTable />
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>세부 조건</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 무제한은 정말 무제한인가요?</h2>
          <p className={styles.bodyText}>
            휴대폰 자체 사용은 그렇습니다. Sakura Mobile은 무제한 요금제를 &ldquo;High speed: unlimited&rdquo;로 설명하며, 휴대폰에서
            쓰는 데이터에 대한 공정 사용 속도 제한을 밝히지 않습니다. 일본 &ldquo;무제한&rdquo; eSIM은 대부분 하루 사용량이 있고 그
            뒤에는 느려지므로 드문 경우입니다.
          </p>
          <p className={styles.bodyText}>
            제한은 <strong>핫스팟</strong>에 있습니다. 무제한 요금제에서도 테더링을 쓸 수 있지만, 요금제 기간에 따라 정해지고 매일
            초기화되지 않고 여행 전체에 걸쳐 쓰는 별도 한도를 씁니다. 1~3일 요금제 2 GB, 4일 3 GB, 7일 6 GB, 10일 9 GB, 15일 15 GB,
            27~31일 요금제 30 GB입니다. 동행자나 노트북과 테더링으로 데이터를 공유한다면 &ldquo;무제한&rdquo;이라는 말이 아니라 이 숫자를 기준으로
            요금제를 고르세요. {OFFICIAL_CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            하루 3 GB 요금제는 한도를 분명히 밝힙니다. 하루 3 GB를 넘기면 끊기지는 않지만, 다음 날 데이터 제공량이 갱신될 때까지 eSIM은
            200 kbps, 실물 SIM 카드는 1 Mbps로 속도가 떨어집니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>통화와 SMS</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM에 일본 전화번호가 있나요?</h2>
          <p className={styles.bodyText}>
            데이터 eSIM에는 없습니다. 번호는 여행용 하루 3 GB 음성 통화+데이터 eSIM(7일 {SAKURA_7.voice}, 14일 {SAKURA_14.voice}, 세금
            포함, 대면 본인 인증 필요)과 월정액 요금제에만 있습니다({R01_CHECKED_ISO} 확인).
          </p>
          <p className={styles.bodyText}>
            번호를 받을 수 있는 상품은 두 가지입니다. 거주자용 월정액 <strong>음성 통화+데이터 SIM 또는 eSIM</strong>과 방문객용 여행{" "}
            <strong>하루 3 GB 음성 통화+데이터 eSIM</strong>입니다. 월정액 요금제는 일반 070, 080, 090 번호를 주며, Sakura Mobile은 이
            번호로 은행 계좌를 개설하고 집을 구할 수 있다고 안내합니다. 월 ¥3,278부터이고 일본 국내 통화료는 30초당 16.5엔, 일본 내 수신은
            무료입니다({PLANS_CHECKED} 확인). 일본 번호를 받는 다른 방법과의 비교는{" "}
            <Link href="/guides/esim/japan-phone-number-for-foreigners" className={tools.inlineLink}>외국인을 위한 일본 전화번호(영어)</Link>
            에 있습니다.
          </p>
          <p className={styles.bodyText}>
            여행용 상품 중 무제한과 하루 3 GB 데이터 요금제는 eSIM과 실물 SIM 모두 &ldquo;전화번호 없음, 데이터 전용&rdquo;으로
            표시됩니다. 번호를 주는 여행용 요금제는 <strong>하루 3 GB 음성 통화+데이터 eSIM</strong>으로, au 5G 망을 쓰며 같은 하루 3 GB에
            일본 전화번호, SMS, 일본 국내 통화가 더해집니다.
          </p>
          <p className={styles.bodyText}>
            통화 시간은 요금제 기간에 따라 정해집니다. 10일 이하 요금제는 일본 국내 통화 최대 <strong>120분</strong>, 11~30일은{" "}
            <strong>240분</strong>, 31~60일은 <strong>360분</strong>, 61~90일은 <strong>480분</strong>입니다.
          </p>
          <p className={styles.bodyText}>
            조건이 두 가지 있으며, 둘 다 Sakura Mobile의 안내 그대로입니다. 일본 법률에 따라 음성 통화+데이터 eSIM은 서비스 시작 전에{" "}
            <strong>대면 본인 인증</strong>이 필요하고, <strong>일본에 도착하기 전에는 개통할 수 없습니다</strong>. 이용 기간은 도착해서
            본인 확인을 마친 뒤 시작됩니다. 미리 신청하고 입국한 뒤에 개통하는 요금제이므로 출발 전날 밤에 설정해 둘 수는 없습니다.
            {OFFICIAL_CHECKED} 확인.
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>설정 가이드</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile eSIM은 어떻게 설정하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
            다른 회선을 끄고 안정적인 와이파이에 연결한 뒤 QR 코드를 스캔합니다. Sakura Mobile 설정 안내에는 SM-DP+ 직접 입력이
            없습니다. Android는 그다음 APN을 직접 입력해야 하고 iPhone은 필요 없습니다. 전체 다섯 단계이며, 가장 많이 실수하는 것은{" "}
            <em>언제</em> 설치하느냐입니다.
          </p>
          <div className={styles.stepsList}>
            {setupSteps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            단계와 APN 값은 {OFFICIAL_CHECKED}에 Sakura Mobile 여행용 eSIM 설정 안내에서 확인했습니다.{" "}
            <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>
              일본 eSIM 설정 방법 전체 안내(영어) →
            </Link>
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>호환성</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile을 쓸 수 있는 휴대폰은?</h2>
          <p className={styles.bodyText}>
            조건이 두 가지, 그리고 많은 여행자가 놓치는 예외가 하나 있습니다. 휴대폰은 <strong>SIM 프리(잠금 해제)</strong>여야 하고
            (Sakura Mobile은 구매 전에 확인하라고 권합니다), eSIM을 쓰려면 eSIM을 지원해야 합니다.
          </p>
          <p className={styles.bodyText}>
            예외는 중화권에서 판매된 Apple 기기입니다. Sakura Mobile은{" "}
            <strong>중국·홍콩·마카오에서 판매된 iPhone과 Apple Watch는 eSIM과 호환되지 않는다</strong>고 분명히 밝힙니다. 이 모델은 eSIM을
            지원하지 않아 어떤 eSIM 업체를 이용해도 사용할 수 없습니다. 이런 휴대폰이라면 실물 여행용 SIM 카드를, 단말기의 SIM 잠금까지 해제되지 않은 상태라면
            포켓와이파이를 쓰세요. Sakura Mobile 사이트에 기기 호환성 확인 도구가 있으니 결제 전에 확인하세요. {OFFICIAL_CHECKED} 확인.
          </p>
          <p className={styles.bodyText}>
            <Link href="/guides/esim/japan-esim-iphone" className={tools.inlineLink}>
              일본 eSIM을 쓸 수 있는 iPhone(영어) →
            </Link>
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>SIM vs eSIM</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 카드와 eSIM 중 어느 쪽이 나을까?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            거의 모든 사람에게 eSIM이 낫습니다. 배송이 없고 준비 기간도 없으며, 출국 전에 휴대폰에 설치해 둘 수 있습니다.{" "}
            <strong>Sakura Mobile SIM 카드</strong>가 나은 경우는 세 가지입니다. 휴대폰이 eSIM을 쓸 수 없을 때, 중국·홍콩·마카오판
            iPhone일 때, 그리고 속도 제한이 덜한 쪽을 원할 때입니다. 하루 3 GB를 넘기면 실물 SIM은 1 Mbps, eSIM은 200 kbps로
            떨어집니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th></th>
                    <th>여행용 eSIM</th>
                    <th>여행용 SIM 카드</th>
                  </tr>
                </thead>
                <tbody>
                  {simVsEsimRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.ftFeature}>{row.feature}</td>
                      <td className={styles.ftEsim}>{row.esim}</td>
                      <td className={styles.ftSim}>{row.sim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            {OFFICIAL_CHECKED}에 Sakura Mobile eSIM, SIM 카드 페이지에서 확인했습니다.{" "}
            <Link href="/guides/esim/japan-sim-card-vs-esim-2026" className={tools.inlineLink}>
              일본 SIM 카드 vs eSIM, 전체 업체 비교(영어) →
            </Link>
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.6rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            일본 전화번호를 주는 음성 통화+데이터 상품이 있어 다음 세 가이드에서도 Sakura Mobile을 다룹니다.{" "}
            <Link href="/guides/esim/japan-esim-students" className={tools.inlineLink}>유학생과 장기 유학(영어)</Link>,{" "}
            <Link href="/guides/esim/japan-esim-business" className={tools.inlineLink}>출장(영어)</Link>,{" "}
            <Link href="/guides/esim/japan-esim-android" className={tools.inlineLink}>Android 휴대폰(영어)</Link>이며, Android에서는
            이 요금제가 APN을 직접 입력해야 하는 요금제이기도 합니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>주문 방법</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile은 어떻게 신청하고, 어떻게 받나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            모든 상품을 온라인에서 영어로 신청합니다. 데이터 eSIM은 이메일로 받아 수령할 것이 없고, 실물 SIM 카드는 수령일 최소 3일
            전까지 주문해야 합니다. 일본 전화번호가 있는 상품은 본인 확인이 필요합니다. 주소가 등록된 재류 카드가 있으면 온라인으로,
            여권만 있으면 카운터에서 대면으로 확인합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>상품</th>
                    <th>주문</th>
                    <th>받는 방법</th>
                    <th>시작 시점 / 반납</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>가장 빠른 방법</td>
                    <td className={styles.ftEsim} colSpan={3}>
                      <strong>데이터 전용 여행용 eSIM: 주문하고 이메일을 열어 QR 코드를 발급. 수령도 본인 확인도 필요 없음.</strong>
                    </td>
                  </tr>
                  {orderRows.map((row) => (
                    <tr key={row.product}>
                      <td className={styles.ftFeature}>{row.product}</td>
                      <td className={styles.ftSim}>{row.order}</td>
                      <td className={styles.ftSim}>{row.receive}</td>
                      <td className={styles.ftSim}>{row.starts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: {PLANS_CHECKED_ISO}.{" "}
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>여행용 eSIM</a>,{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>여행용 SIM 카드</a>,{" "}
            <a href={SAKURA_WIFI_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>포켓와이파이 렌털</a>,{" "}
            <a href={SAKURA_VOICE_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>월정액 음성 통화+데이터</a>{" "}
            페이지 기준입니다. 유학 비자로 입국하는 학생이라면{" "}
            <Link href="/guides/esim/japan-sim-card-for-students" className={tools.inlineLink}>유학생을 위한 일본 SIM 카드(영어)</Link>{" "}
            가이드에 학기 일정에 맞춘 재류 카드 시점이 정리되어 있습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>수령</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile SIM 카드는 어디서 받나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>나리타, 하네다, 간사이, 후쿠오카</strong> 공항 카운터, Sakura Mobile 신주쿠 사무소, 호텔, 가까운 우체국, 거주지
            주소에서 받을 수 있습니다.
            Sakura Mobile은 일본 전역에 배송합니다. <strong>수령일 최소 3일 전까지</strong> 주문하면 되고, 사용 후 우편으로
            반납할 필요도 없습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>장소</th>
                    <th>Sakura Mobile 제공 내용</th>
                    <th>맞는 경우</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>추천</td>
                    <td className={styles.ftEsim} colSpan={2}>
                      <strong>나리타, 하네다, 간사이, 후쿠오카로 도착한다면 공항 카운터, 그 밖의 공항이라면 호텔.</strong>
                    </td>
                  </tr>
                  {pickupRows.map((row) => (
                    <tr key={row.where}>
                      <td className={styles.ftFeature}>{row.where}</td>
                      <td className={styles.ftEsim}>{row.detail}</td>
                      <td className={styles.ftSim}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            최종 확인: {R01_CHECKED_ISO}.{" "}
            <a href={SAKURA_SIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>
              sakuramobile.jp/travel/sim/
            </a>
            , /about-us/ 기준. 포켓와이파이도 같은 방법으로 받고 반납합니다.
          </p>
        </section>

        <section className={styles.prosConsSection}>
          <span className={styles.sectionLabel}>평가</span>
          <h2 className={styles.sectionTitle}>장점과 단점</h2>
          <div className={styles.pickGrid}>
            <div className={styles.pickPros}>
              <p className={styles.pickListLabel}>장점</p>
              <ul className={styles.pickList}>
                {pros.map((p) => (
                  <li key={p}><span className={styles.proIcon}>+</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className={styles.pickCons}>
              <p className={styles.pickListLabel}>단점</p>
              <ul className={styles.pickList}>
                {cons.map((c) => (
                  <li key={c}><span className={styles.conIcon}>−</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>평판</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile 후기는 어떤가요?</h2>
          <p className={styles.bodyText}>
            Sakura Mobile의 Trustpilot TrustScore는 리뷰 1,586건 기준 5점 만점에 4.8입니다({TRUSTPILOT_CHECKED} 확인). 이 점수는
            서비스에 대한 평가이며, 아래 비교에 나오는 데이터 전용 eSIM과의 가격 차이는 그대로입니다. 다른 업체를 살펴볼 주된 이유도
            이 가격 차이입니다.{" "}
            <a href={TRUSTPILOT_URL} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
              Trustpilot 리뷰 보기 →
            </a>
          </p>
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>추천 대상</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile은 살 만할까, 누구에게는 필요 없을까?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            아래 네 유형의 여행자에게는 살 만합니다. 데이터 전용 eSIM 업체에서는 제공하지 않는 서비스가 필요하기 때문입니다. 대도시를
            1~2주 여행하고, 휴대폰이 eSIM을 지원하며, 모바일 데이터만 필요하다면 필요 없습니다.{" "}
            <Link href="/ko/guides/esim/best-esim-japan" className={tools.inlineLink}>일본 이심 추천</Link>과{" "}
            <Link href="/ko/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>Reddit eSIM 조언 검증</Link>에 그런
            여행에 더 저렴한 선택지가 있고,{" "}
            <Link href="/guides/esim" className={tools.inlineLink}>일본 eSIM 가이드(영어)</Link>에 출국 전에 일본 eSIM을 준비하는
            방법이 있습니다.
          </p>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* R01 (12 Dec 2026): the English page's table 2 — Sakura Mobile vs Japan Wireless vs Klook vs Simbye at 7 and 14 days. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>비교</span>
          <h2 className={styles.sectionTitle}>Sakura Mobile과 Japan Wireless, 무제한 데이터는 어느 쪽이 나은가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            짧은 여행이라면 Japan Wireless입니다. 5G 무제한 eSIM이 7일 {yen(JW_7?.yen)}, 14일 {yen(JW_14?.yen)}로 Sakura Mobile의{" "}
            {SAKURA_7.unlimited}, {SAKURA_14.unlimited}보다 싸고, 둘 다 하루 데이터 제한이 없습니다. 한 달 넘는 체류, SIM 카드, 일본
            전화번호가 필요하다면 Sakura Mobile이고, 하루 고속 데이터 한도로 충분하다면 Simbye와 클룩이 더 저렴합니다. 클룩 가격은
            날짜에 따라 달라지므로 별도로 표기하지 않았습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>eSIM</th>
                    <th>7일</th>
                    <th>14일</th>
                    <th>하루 고속 데이터 한도</th>
                    <th>통신망</th>
                    <th>일본 전화번호</th>
                    <th>받는 방법</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.ftFeature}>추천</td>
                    <td className={styles.ftEsim} colSpan={7}>
                      <strong>장기 체류나 전화번호 = Sakura Mobile / 짧은 여행의 무제한 = Japan Wireless / 최저가 = Simbye·클룩</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Sakura Mobile 무제한</td>
                    <td className={styles.tdPrice}>{SAKURA_7.unlimited}</td>
                    <td className={styles.tdPrice}>{SAKURA_14.unlimited}</td>
                    <td className={styles.ftSim}>없음(핫스팟은 요금제별 6 GB / 13 GB). 하루 3 GB 요금제는 최대 90일</td>
                    <td className={styles.ftSim}>au(KDDI) 5G. 하루 3 GB는 docomo</td>
                    <td className={styles.ftSim}>음성 통화+데이터 eSIM에만 있음({SAKURA_7.voice} / {SAKURA_14.voice})</td>
                    <td className={styles.ftSim}>이메일 링크, 또는 공항·호텔·우체국에서 SIM 카드</td>
                    <td>
                      <a href={SAKURA_AFFILIATE} className={styles.tdLink} target="_blank" rel="noopener noreferrer nofollow" data-placement="sakura-review-compare-sakura">
                        Sakura Mobile 신청 →
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Japan Wireless 5G 무제한</td>
                    <td className={styles.tdPrice}>{yen(JW_7?.yen)}</td>
                    <td className={styles.tdPrice}>{yen(JW_14?.yen)}</td>
                    <td className={styles.ftSim}>없음(극단적인 대량 사용에는 공정 사용 정책, 핫스팟 하루 1 GB)</td>
                    <td className={styles.ftSim}>KDDI 5G</td>
                    <td className={styles.ftSim}>아니요, 데이터 전용</td>
                    <td className={styles.ftSim}>구매 직후 QR 코드</td>
                    <td>
                      <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL} data-placement="sakura-review-compare-jw">
                        Japan Wireless eSIM →
                      </a>
                      <JwCouponNote locale="ko" product="esim" inline />
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>{KLOOK_NAME}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={tools.tdMuted}>{KLOOK_PRICE_UNKNOWN}</td>
                    <td className={styles.ftSim}>무제한 요금제: 하루 10 GB, 이후 128 kbps</td>
                    <td className={styles.ftSim}>SoftBank 5G(1일 단위 요금제) / IIJ(Docomo) 4G LTE(총량형 요금제)</td>
                    <td className={styles.ftSim}>아니요, 데이터 전용</td>
                    <td className={styles.ftSim}>QR 코드 바우처</td>
                    <td>
                      <KlookLink href={KLOOK_ESIM_URL} className={styles.tdLink} target="_blank" rel={KLOOK_REL}>
                        클룩 eSIM →
                      </KlookLink>
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.ftFeature}>Simbye 무제한</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl7)}</td>
                    <td className={styles.tdPrice}>{simbyeLabel(simbyeUnl14)}</td>
                    <td className={styles.ftSim}>하루 2 GB 고속, 이후 1 Mbps</td>
                    <td className={styles.ftSim}>{network(getProvider("simbye").network)}</td>
                    <td className={styles.ftSim}>아니요, 데이터 전용</td>
                    <td className={styles.ftSim}>eSIM만. 코드 {SIMBYE_DISCOUNT_CODE} 입력 시 {SIMBYE_DISCOUNT_PERCENT}% 할인</td>
                    <td>
                      <a href={esimLink("simbye")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
                        Simbye eSIM →
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            최종 확인: Sakura Mobile은 {R01_CHECKED_ISO}(
            <a href={SAKURA_ESIM_URL} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>sakuramobile.jp/travel/esim/</a>
            , 세금 포함), Japan Wireless는 {JW_ESIM_RECHECKED}(
            <a href={JW_ESIM_SRC} target="_blank" rel="noopener noreferrer" className={tools.inlineLink}>japan-wireless.com/esim/choosePlan</a>
            , 표시된 엔화). Simbye 미국 달러 가격은 가격 정보 기준 {pricesCheckedAt} 확인(Simbye는 14일이 아니라 15일 요금제를 판매),
            클룩 상품 정보는 {KLOOK_SPECS_CHECKED} 확인. 전체 순위는{" "}
            <Link href="/ko/guides/esim/best-esim-japan" className={tools.inlineLink}>일본 이심 추천</Link>, Japan Wireless 요금제는{" "}
            <Link href="/guides/esim/japan-wireless-esim-review" className={tools.inlineLink}>Japan Wireless eSIM 리뷰(영어)</Link>에
            있습니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.9rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>짧은 여행에 모바일 데이터만 필요하다면</strong> 하루 제한이 없는 쪽은 Japan Wireless, 하루 한도로 충분하다면
            Simbye나 클룩 eSIM입니다. <strong>일본 전화번호, 실물 SIM이 필요하거나 일본에 한 달 이상 머문다면</strong> Sakura
            Mobile이며, 추가 비용을 내는 대신 다른 세 업체에서는 제공하지 않는 서비스를 이용할 수 있습니다. 이미 Airalo 앱을 쓴다면 Airalo는 {AIRALO_FROM}부터,
            Sakura Mobile은 {FROM}부터입니다.
          </p>
        </section>

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>결론</span>
          <h2 className={styles.sectionTitle}>총평</h2>
          <p className={styles.verdictText}>
            Sakura Mobile은 일반적인 eSIM 업체에서 제공하지 않는 서비스를 제공합니다. 영어로 이용할 수 있는 일본 통신 서비스 재판매 업체이고, 연결 방법이 세 가지
            있으며, 단기 방문객이 일본 전화번호를 받을 수 있는 사실상 유일한 방법입니다. 한 달 이상 머물거나, 대도시를 크게 벗어나거나,
            eSIM을 쓸 수 없는 휴대폰을 가지고 있다면 Sakura Mobile을 확인하세요.
          </p>
          <p className={styles.verdictText}>
            가격 차이는 분명합니다. {FROM}부터로({pricesCheckedAt} 확인) Airalo 가장 싼 요금제({AIRALO_FROM})의 몇 배입니다. 그
            비용으로 docomo 또는 au 5G, 공항 카운터, 영어로 답하는 고객센터, 전화번호 선택지를 얻습니다. 맞는 여행자에게는 낼 만한
            비용이지만, 도쿄에서 1주일 동안 데이터만 쓴다면 그렇지 않습니다.
          </p>
          <p className={styles.verdictText}>
            구매 전에 두 가지를 확인하세요. 업체만큼 <strong>요금제</strong>도 신중하게 고르세요. 무제한은 au이고 출국 전에 설치할 수
            있으며, 하루 3 GB는 docomo이고 설치하는 순간 시작됩니다. 그리고 다른 사람이 휴대폰의 테더링으로 데이터를 함께 쓴다면 &ldquo;무제한&rdquo;이라는
            말이 아니라 여행 기간에 맞는 핫스팟 한도를 기준으로 요금제를 고르세요.
          </p>
          <a href={SAKURA_AFFILIATE} className={styles.pickCta} target="_blank" rel="noopener noreferrer nofollow">
            Sakura Mobile 신청 →
          </a>
        </section>

        <FaqList items={faqItems} />

        <Related items={related} />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>일본 eSIM 전체 비교</h2>
            <p className={styles.ctaBannerDesc}>
              Sakura Mobile을 Airalo, Holafly, eSIM Go와 가격, 통신망, 기능으로 비교했습니다.
            </p>
            <Link href="/ko/guides/esim/best-esim-japan" className={styles.ctaBannerBtn}>
              일본 이심 추천 보기 →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
