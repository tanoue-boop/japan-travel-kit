import Link from "next/link";
import {
  cheapestUnlimited,
  formatUsd,
  getProvider,
  latestCheckedAt,
  type EsimPlan,
  type EsimProviderId,
} from "../lib/esim-prices";
import { KLOOK_ESIM_FROM_LABEL } from "../lib/klook-esim-facts";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { Locale } from "../lib/i18n";
import { simbyeTrackedUrl } from "../lib/simbye";
import { SIMBYE_SPECS_CHECKED_AT } from "../lib/esim-specs";
import KlookLink from "./KlookLink";
import styles from "../styles/EsimUseCase.module.css";

/**
 * "6 plans compared by price" (jtk-20261129-R06): the six Japan eSIMs on the pillar page, set
 * against each other at the same size — 10 GB over 7 days, and unlimited over 10 days — with
 * the network, tethering and phone-number terms beside the price. Shared by the English page
 * and its four translations, so all five quote the same figures.
 *
 * The task named Ubigi as the sixth; there is no Ubigi page under /guides/esim, so the sixth
 * is eSIM Go (Breeze), which has one (esim-go-japan-review) and is in data/esim-prices.json.
 *
 * Prices come from data/esim-prices.json (each provider's own site, re-read daily). Klook answers
 * automated reads with 403, so its row carries only the listing's from-price read in a browser on
 * 6 Nov 2026.
 *
 * R08 (6 Dec 2026, jtk-20261206-R08): Ubigi added as the seventh row — the task named it, and the
 * pages ranking above the English edition compare it. It is not in the daily price job, so its
 * plans are below as constants, read on cellulardata.ubigi.com on UBIGI_CHECKED (10 GB / 7 days
 * US$14; Unlimited 8 days US$25 = 5 GB a day at full speed then 2 Mbps; Unlimited 15 days US$39 =
 * 30 GB at full speed then 2 Mbps; networks KDDI, NTT Docomo, Softbank; "Data sharing allowed").
 * There is no affiliate programme for it, so its button goes to its own site, nofollow. A column
 * for what "unlimited" slows to was added at the same time.
 */

type PricedId = EsimProviderId | "ubigi";
type RowId = PricedId | "klook";

const ORDER: RowId[] = ["simbye", "klook", "sakura", "airalo", "holafly", "ubigi", "esimgo"];
const PRICED: PricedId[] = ["simbye", "esimgo", "airalo", "sakura", "holafly", "ubigi"];

export const UBIGI_CHECKED = "2026-12-06";
const UBIGI_URL = "https://cellulardata.ubigi.com/destinations/japan/";
const UBIGI_PLANS: EsimPlan[] = [
  { id: "ubigi-10-gb-7-days", name: "10 GB / 7 days", gb: 10, days: 7, priceUsd: 14, unlimited: false },
  { id: "ubigi-10-gb-30-days", name: "10 GB / 30 days", gb: 10, days: 30, priceUsd: 16.5, unlimited: false },
  { id: "ubigi-unlimited-8-days", name: "Unlimited / 8 days", gb: null, days: 8, priceUsd: 25, unlimited: true },
  { id: "ubigi-unlimited-15-days", name: "Unlimited / 15 days", gb: null, days: 15, priceUsd: 39, unlimited: true },
];

function plansOf(id: PricedId): EsimPlan[] {
  return id === "ubigi" ? UBIGI_PLANS : getProvider(id).plans;
}

export const SIX_NAME: Record<RowId, string> = {
  simbye: "Simbye",
  klook: "Klook eSIM",
  esimgo: "eSIM Go (Breeze)",
  airalo: "Airalo",
  sakura: "Sakura Mobile",
  holafly: "Holafly",
  ubigi: "Ubigi",
};
const NAME = SIX_NAME;

/** Cheapest plan lasting at least 7 days with at least 10 GB in it (daily caps counted as cap × 7). */
export function tenGbWeek(id: PricedId): EsimPlan | null {
  const plans = plansOf(id).filter((p) => {
    if (p.days < 7) return false;
    if (p.unlimited) return true;
    if (p.dailyCapGb) return p.dailyCapGb * 7 >= 10;
    return (p.gb ?? 0) >= 10;
  });
  return plans.length ? plans.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}

/** Cheapest unlimited plan lasting at least 10 days. */
export function unlimitedTen(id: PricedId): EsimPlan | null {
  if (id !== "ubigi") return cheapestUnlimited(id, 10);
  const plans = UBIGI_PLANS.filter((p) => p.unlimited && p.days >= 10);
  return plans.length ? plans.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a)) : null;
}

/** The priced providers in price order for one column, cheapest first. */
function ranked(pick: (id: PricedId) => EsimPlan | null) {
  return PRICED.map((id) => ({ id, name: NAME[id], plan: pick(id) }))
    .filter((r): r is { id: PricedId; name: string; plan: EsimPlan } => r.plan !== null)
    .sort((a, b) => a.plan.priceUsd - b.plan.priceUsd);
}

/** The figures the opening answer quotes, so prose and table cannot disagree. */
export function sixCompareFacts() {
  const week = ranked(tenGbWeek);
  const unl = ranked(unlimitedTen);
  return { week, unlimited: unl, simbyeFirst: week[0]?.id === "simbye" };
}

type Copy = {
  label: string;
  cols: { esim: string; verdict: string; week: string; unlimited: string; throttle: string; network: string; tethering: string; number: string; buy: string };
  verdict: Record<RowId, string>;
  /** Used for Simbye's row when it is no longer the cheapest at 10 GB / 7 days. */
  simbyeVerdictAlt: string;
  /** What each "unlimited" plan slows to, in the provider's own published terms (R08). */
  throttle: Record<RowId, string>;
  network: Record<RowId, string>;
  tethering: Record<RowId, string>;
  number: Record<RowId, string>;
  klookPriceNote: string;
  cta: Record<RowId, string>;
  buyLead: string;
  /** s = Simbye specs date, p = the daily price job's latest date, u = the Ubigi check date. */
  note: (s: string, p: string, u: string) => string;
  official: string;
};

const DATA_ONLY = { en: "No — data only", ko: "없음 — 데이터 전용", "zh-tw": "無——純數據", "zh-cn": "无——纯数据", th: "ไม่มี — ดาต้าอย่างเดียว" };

function numbers(l: Locale, sakura: string): Record<RowId, string> {
  const d = DATA_ONLY[l];
  return { simbye: d, klook: d, esimgo: d, airalo: d, sakura, holafly: d, ubigi: d };
}

export const SIX_COMPARE_COPY: Record<Locale, Copy> = {
  en: {
    label: "7 plans compared by price and network",
    cols: {
      esim: "eSIM",
      verdict: "Pick it for",
      week: "10 GB / 7 days",
      unlimited: "Unlimited / 10 days",
      throttle: "Unlimited: speed limit",
      network: "Network (docomo / SoftBank / KDDI)",
      tethering: "Tethering",
      number: "Japanese phone number",
      buy: "",
    },
    verdict: {
      simbye: "#1 overall — lowest 10 GB / 7-day price",
      klook: "Already booking tickets on Klook",
      esimgo: "Largest allowances (100 GB, 200 GB)",
      airalo: "Unlimited with no tethering limit stated",
      sakura: "The only one with a Japanese phone number",
      holafly: "Unlimited only — no link from this site",
      ubigi: "Three named carriers; 2 Mbps after the unlimited cap",
    },
    simbyeVerdictAlt: "#1 overall — four carriers, tethering allowed",
    throttle: {
      simbye: "2 GB a day at full speed, then 1 Mbps",
      klook: "10 GB a day at high speed, then 128 kbps",
      esimgo: "Full speed to 60 GB over 10 days, then reduced (720p video still works)",
      airalo: "3 GB a day at full speed, then 1 Mbps until the 24-hour reset",
      sakura: "No daily speed cap on the phone (au 5G Unlimited)",
      holafly: "No daily threshold published; fair-use slowdown for up to a day",
      ubigi: "15 days: 30 GB at full speed, then 2 Mbps (8 days: 5 GB a day)",
    },
    network: {
      simbye: "NTT docomo, KDDI/au, SoftBank, Rakuten Mobile (picked automatically)",
      klook: klookEsim.specNetwork,
      esimgo: "NTT docomo, KDDI, SoftBank, Rakuten Mobile",
      airalo: "SoftBank (primary), KDDI, Rakuten Mobile",
      sakura: "docomo 5G (3 GB/day plans); au (KDDI) 5G (Unlimited, Voice + Data)",
      holafly: "KDDI / SoftBank",
      ubigi: "KDDI, NTT docomo, SoftBank",
    },
    tethering: {
      simbye: "Allowed",
      klook: klookEsim.specTethering,
      esimgo: "On every plan",
      airalo: "No limit stated on its unlimited plans",
      sakura: "Yes; on Unlimited, capped by plan length (2 GB on 1–3 day plans)",
      holafly: "1 GB of shareable data a day",
      ubigi: "Allowed (“Data sharing allowed”)",
    },
    number: numbers("en", "Yes — Voice + Data eSIM, in-person ID check in Japan"),
    klookPriceNote: "per-plan price changes by date",
    cta: {
      simbye: "Get Simbye eSIM →",
      klook: klookEsim.ctaLabel,
      esimgo: "Get eSIM Go →",
      airalo: "Get Airalo eSIM →",
      sakura: "Get Sakura Mobile →",
      holafly: "Get Airalo unlimited eSIM →",
      ubigi: "Ubigi official site →",
    },
    buyLead: "Buy from the table:",
    note: (s, p, u) =>
      `Last checked: ${u} (Ubigi prices, networks and speed limits, on its own site); the other prices come from the daily re-read of each provider's own site, latest ${p}. "10 GB / 7 days" is the cheapest plan with at least 10 GB lasting 7 days or more (Sakura Mobile's 3 GB/day plan counted as 3 GB × 7 days); "Unlimited / 10 days" is the cheapest unlimited plan lasting 10 days or more, so where a provider sells no 10-day plan the next length up is shown. Networks, tethering, speed limits and phone numbers: Sakura Mobile and Holafly checked 2026-11-14, Simbye ${s}, eSIM Go and Airalo 2026-10-29 (Airalo networks 2026-12-19), the Klook listing 2026-11-06. Holafly runs no affiliate programme this site can join, so its button goes to Airalo's unlimited plans; Ubigi's goes to its own site.`,
    official: "Official pages:",
  },
  ko: {
    label: "7개 요금제 가격·통신망 비교",
    cols: {
      esim: "eSIM",
      verdict: "이런 분께",
      week: "10GB / 7일",
      unlimited: "무제한 / 10일",
      throttle: "무제한 속도 제한",
      network: "통신망 (도코모 / 소프트뱅크 / KDDI)",
      tethering: "테더링",
      number: "일본 전화번호",
      buy: "",
    },
    verdict: {
      simbye: "종합 1위 — 10GB / 7일 최저가",
      klook: "클룩에서 티켓을 이미 예약하는 분",
      esimgo: "대용량(100GB, 200GB) 요금제",
      airalo: "무제한 + 테더링 제한 표기 없음",
      sakura: "일본 전화번호가 있는 유일한 eSIM",
      holafly: "무제한 전용 — 이 사이트 링크 없음",
      ubigi: "통신사 3곳 명시, 무제한 상한 후 2Mbps",
    },
    simbyeVerdictAlt: "종합 1위 — 4개 통신사, 테더링 가능",
    throttle: {
      simbye: "하루 2GB 고속, 이후 1Mbps",
      klook: "하루 10GB 고속, 이후 128kbps",
      esimgo: "10일 60GB까지 고속, 이후 감속(720p 영상 시청 가능)",
      airalo: "하루 3GB 고속, 이후 24시간 리셋까지 1Mbps",
      sakura: "휴대폰에서는 하루 속도 제한 없음(au 5G 무제한)",
      holafly: "하루 기준량 공개 없음, 공정 사용 정책으로 최대 하루 감속",
      ubigi: "15일: 30GB 고속, 이후 2Mbps(8일: 하루 5GB)",
    },
    network: {
      simbye: "NTT 도코모, KDDI/au, 소프트뱅크, 라쿠텐 모바일(자동 선택)",
      klook: "소프트뱅크 5G / IIJ(도코모) 4G LTE",
      esimgo: "NTT 도코모, KDDI, 소프트뱅크, 라쿠텐 모바일",
      airalo: "소프트뱅크(주 통신망), KDDI, 라쿠텐 모바일",
      sakura: "도코모 5G(하루 3GB 요금제) / au(KDDI) 5G(무제한·음성+데이터)",
      holafly: "KDDI / 소프트뱅크",
      ubigi: "KDDI, NTT 도코모, 소프트뱅크",
    },
    tethering: {
      simbye: "가능",
      klook: "가능",
      esimgo: "모든 요금제 가능",
      airalo: "무제한 요금제에 제한 표기 없음",
      sakura: "가능(무제한은 기간별 상한, 1~3일 요금제 2GB)",
      holafly: "하루 1GB까지 공유",
      ubigi: "가능(“Data sharing allowed”)",
    },
    number: numbers("ko", "있음 — 음성+데이터 eSIM, 일본 내 대면 본인 확인"),
    klookPriceNote: "요금제별 가격은 날짜에 따라 변동",
    cta: {
      simbye: "Simbye eSIM 보기 →",
      klook: "클룩 eSIM 가격 보기 →",
      esimgo: "eSIM Go 보기 →",
      airalo: "Airalo eSIM 보기 →",
      sakura: "Sakura Mobile 보기 →",
      holafly: "Airalo 무제한 eSIM 보기 →",
      ubigi: "Ubigi 공식 사이트 →",
    },
    buyLead: "표에서 바로 구매:",
    note: (s, p, u) =>
      `Last checked: ${u} (Ubigi 가격·통신망·속도 제한, 공식 사이트 기준). 다른 회사 가격은 각 공식 사이트를 매일 다시 읽은 값(최신 ${p})입니다. ‘10GB / 7일’은 7일 이상 쓸 수 있고 10GB 이상인 가장 저렴한 요금제(Sakura Mobile의 하루 3GB 요금제는 3GB × 7일로 계산), ‘무제한 / 10일’은 10일 이상 쓸 수 있는 가장 저렴한 무제한 요금제로, 10일 요금제가 없으면 그다음 길이를 표시합니다. 통신망·테더링·속도 제한·전화번호: Sakura Mobile·Holafly 2026-11-14, Simbye ${s}, eSIM Go·Airalo 2026-10-29, 클룩 상품 페이지 2026-11-06 확인. Holafly는 제휴 프로그램이 없어 버튼이 Airalo 무제한 요금제로, Ubigi는 공식 사이트로 연결됩니다.`,
    official: "공식 페이지:",
  },
  "zh-tw": {
    label: "7 款方案價格與網路比較",
    cols: {
      esim: "eSIM",
      verdict: "適合誰",
      week: "10 GB／7 天",
      unlimited: "吃到飽／10 天",
      throttle: "吃到飽的降速條件",
      network: "電信網路（docomo／SoftBank／KDDI）",
      tethering: "分享熱點",
      number: "日本電話號碼",
      buy: "",
    },
    verdict: {
      simbye: "綜合第 1 名——10 GB／7 天最便宜",
      klook: "已經在 Klook 訂票的人",
      esimgo: "大容量方案（100 GB、200 GB）",
      airalo: "吃到飽且未標示熱點上限",
      sakura: "唯一附日本電話號碼",
      holafly: "只有吃到飽——本站無連結",
      ubigi: "明列 3 家電信，吃到飽超量後 2 Mbps",
    },
    simbyeVerdictAlt: "綜合第 1 名——4 家電信、支援熱點分享",
    throttle: {
      simbye: "每天 2 GB 高速，之後 1 Mbps",
      klook: "每天 10 GB 高速，之後 128 kbps",
      esimgo: "10 天內 60 GB 高速，之後降速（仍可看 720p 影片）",
      airalo: "每天 3 GB 高速，之後 1 Mbps 至 24 小時重置",
      sakura: "手機上沒有每日降速（au 5G 吃到飽）",
      holafly: "未公布每日門檻；公平使用原則最多降速一天",
      ubigi: "15 天：30 GB 高速，之後 2 Mbps（8 天：每天 5 GB）",
    },
    network: {
      simbye: "NTT docomo、KDDI/au、SoftBank、樂天行動（自動選擇）",
      klook: "SoftBank 5G／IIJ（docomo）4G LTE",
      esimgo: "NTT docomo、KDDI、SoftBank、樂天行動",
      airalo: "SoftBank（主要）、KDDI、樂天行動",
      sakura: "docomo 5G（每天 3 GB 方案）／au（KDDI）5G（吃到飽、語音＋數據）",
      holafly: "KDDI／SoftBank",
      ubigi: "KDDI、NTT docomo、SoftBank",
    },
    tethering: {
      simbye: "可以",
      klook: "可以",
      esimgo: "所有方案皆可",
      airalo: "吃到飽方案未標示上限",
      sakura: "可以（吃到飽依天數設上限，1～3 天方案 2 GB）",
      holafly: "每天可分享 1 GB",
      ubigi: "可以（官網寫明「Data sharing allowed」）",
    },
    number: numbers("zh-tw", "有——語音＋數據 eSIM，需在日本當面驗證身分"),
    klookPriceNote: "各方案價格依日期變動",
    cta: {
      simbye: "取得 Simbye eSIM →",
      klook: "查看 Klook eSIM 價格 →",
      esimgo: "取得 eSIM Go →",
      airalo: "取得 Airalo eSIM →",
      sakura: "取得 Sakura Mobile →",
      holafly: "取得 Airalo 吃到飽 eSIM →",
      ubigi: "Ubigi 官網 →",
    },
    buyLead: "從表格直接購買：",
    note: (s, p, u) =>
      `Last checked: ${u}（Ubigi 的價格、網路與降速條件，取自其官網）；其他業者價格為每天重新讀取各家官網的數值（最新 ${p}）。「10 GB／7 天」是可用 7 天以上、容量 10 GB 以上最便宜的方案（Sakura Mobile 每天 3 GB 方案以 3 GB × 7 天計算）；「吃到飽／10 天」是可用 10 天以上最便宜的吃到飽方案，沒有 10 天方案時列出次長的天數。電信網路、熱點、降速條件與電話號碼：Sakura Mobile 與 Holafly 確認於 2026-11-14，Simbye ${s}，eSIM Go 與 Airalo 2026-10-29，Klook 商品頁 2026-11-06。Holafly 沒有本站可加入的聯盟計畫，因此按鈕連到 Airalo 吃到飽方案；Ubigi 的按鈕連到其官網。`,
    official: "官方頁面：",
  },
  "zh-cn": {
    label: "7 款套餐价格与网络对比",
    cols: {
      esim: "eSIM",
      verdict: "适合谁",
      week: "10 GB／7 天",
      unlimited: "无限流量／10 天",
      throttle: "无限流量的限速条件",
      network: "运营商网络（docomo／SoftBank／KDDI）",
      tethering: "热点共享",
      number: "日本电话号码",
      buy: "",
    },
    verdict: {
      simbye: "综合第 1 名——10 GB／7 天最便宜",
      klook: "已经在 Klook 订票的人",
      esimgo: "大流量套餐（100 GB、200 GB）",
      airalo: "无限流量且未标注热点上限",
      sakura: "唯一带日本电话号码",
      holafly: "只有无限流量——本站无链接",
      ubigi: "写明 3 家运营商，无限流量超额后 2 Mbps",
    },
    simbyeVerdictAlt: "综合第 1 名——4 家运营商、支持热点",
    throttle: {
      simbye: "每天 2 GB 高速，之后 1 Mbps",
      klook: "每天 10 GB 高速，之后 128 kbps",
      esimgo: "10 天内 60 GB 高速，之后降速（仍可看 720p 视频）",
      airalo: "每天 3 GB 高速，之后 1 Mbps 直到 24 小时重置",
      sakura: "手机上没有每日限速（au 5G 无限流量）",
      holafly: "未公布每日门槛；公平使用政策最多限速一天",
      ubigi: "15 天：30 GB 高速，之后 2 Mbps（8 天：每天 5 GB）",
    },
    network: {
      simbye: "NTT docomo、KDDI/au、SoftBank、乐天移动（自动选择）",
      klook: "SoftBank 5G／IIJ（docomo）4G LTE",
      esimgo: "NTT docomo、KDDI、SoftBank、乐天移动",
      airalo: "SoftBank（主要）、KDDI、乐天移动",
      sakura: "docomo 5G（每天 3 GB 套餐）／au（KDDI）5G（无限流量、语音＋数据）",
      holafly: "KDDI／SoftBank",
      ubigi: "KDDI、NTT docomo、SoftBank",
    },
    tethering: {
      simbye: "支持",
      klook: "支持",
      esimgo: "所有套餐均支持",
      airalo: "无限流量套餐未标注上限",
      sakura: "支持（无限流量按天数设上限，1～3 天套餐 2 GB）",
      holafly: "每天可共享 1 GB",
      ubigi: "支持（官网写明“Data sharing allowed”）",
    },
    number: numbers("zh-cn", "有——语音＋数据 eSIM，需在日本当面核验身份"),
    klookPriceNote: "各套餐价格随日期变动",
    cta: {
      simbye: "购买 Simbye eSIM →",
      klook: "查看 Klook eSIM 价格 →",
      esimgo: "购买 eSIM Go →",
      airalo: "购买 Airalo eSIM →",
      sakura: "购买 Sakura Mobile →",
      holafly: "购买 Airalo 无限流量 eSIM →",
      ubigi: "Ubigi 官网 →",
    },
    buyLead: "从表格直接购买：",
    note: (s, p, u) =>
      `Last checked: ${u}（Ubigi 的价格、网络与限速条件，取自其官网）；其他服务商价格为每天重新读取各家官网的数值（最新 ${p}）。“10 GB／7 天”是可用 7 天以上、流量 10 GB 以上最便宜的套餐（Sakura Mobile 每天 3 GB 套餐按 3 GB × 7 天计算）；“无限流量／10 天”是可用 10 天以上最便宜的无限流量套餐，没有 10 天套餐时列出更长一档。运营商网络、热点、限速条件与电话号码：Sakura Mobile 与 Holafly 核查于 2026-11-14，Simbye ${s}，eSIM Go 与 Airalo 2026-10-29，Klook 商品页 2026-11-06。Holafly 没有本站可加入的联盟计划，因此按钮链接到 Airalo 无限流量套餐；Ubigi 的按钮链接到其官网。`,
    official: "官方页面：",
  },
  th: {
    label: "เทียบราคาและเครือข่าย 7 แพ็กเกจ",
    cols: {
      esim: "eSIM",
      verdict: "เหมาะกับ",
      week: "10 GB / 7 วัน",
      unlimited: "ไม่จำกัด / 10 วัน",
      throttle: "แบบไม่จำกัด: ลดความเร็วเมื่อไร",
      network: "เครือข่าย (docomo / SoftBank / KDDI)",
      tethering: "แชร์เน็ต",
      number: "เบอร์โทรญี่ปุ่น",
      buy: "",
    },
    verdict: {
      simbye: "อันดับ 1 โดยรวม — 10 GB / 7 วัน ถูกที่สุด",
      klook: "คนที่จองตั๋วบน Klook อยู่แล้ว",
      esimgo: "แพ็กเกจความจุสูง (100 GB, 200 GB)",
      airalo: "ไม่จำกัด และไม่ระบุเพดานแชร์เน็ต",
      sakura: "เจ้าเดียวที่มีเบอร์โทรญี่ปุ่น",
      holafly: "มีแต่แบบไม่จำกัด — ไม่มีลิงก์จากเว็บนี้",
      ubigi: "ระบุ 3 เครือข่าย แบบไม่จำกัดเหลือ 2 Mbps หลังครบโควตา",
    },
    simbyeVerdictAlt: "อันดับ 1 โดยรวม — 4 เครือข่าย แชร์เน็ตได้",
    throttle: {
      simbye: "ความเร็วสูงวันละ 2 GB จากนั้น 1 Mbps",
      klook: "ความเร็วสูงวันละ 10 GB จากนั้น 128 kbps",
      esimgo: "ความเร็วสูงถึง 60 GB ใน 10 วัน จากนั้นลดความเร็ว (ยังดูวิดีโอ 720p ได้)",
      airalo: "ความเร็วสูงวันละ 3 GB จากนั้น 1 Mbps จนรีเซ็ตครบ 24 ชั่วโมง",
      sakura: "ไม่ลดความเร็วรายวันบนมือถือ (au 5G แบบไม่จำกัด)",
      holafly: "ไม่ประกาศเกณฑ์รายวัน ลดความเร็วตามนโยบายการใช้งานที่เป็นธรรมได้ไม่เกินหนึ่งวัน",
      ubigi: "15 วัน: ความเร็วสูง 30 GB จากนั้น 2 Mbps (8 วัน: วันละ 5 GB)",
    },
    network: {
      simbye: "NTT docomo, KDDI/au, SoftBank, Rakuten Mobile (เลือกอัตโนมัติ)",
      klook: "SoftBank 5G / IIJ (docomo) 4G LTE",
      esimgo: "NTT docomo, KDDI, SoftBank, Rakuten Mobile",
      airalo: "SoftBank (หลัก), KDDI, Rakuten Mobile",
      sakura: "docomo 5G (แพ็กเกจวันละ 3 GB) / au (KDDI) 5G (ไม่จำกัด, โทร + ดาต้า)",
      holafly: "KDDI / SoftBank",
      ubigi: "KDDI, NTT docomo, SoftBank",
    },
    tethering: {
      simbye: "ได้",
      klook: "ได้",
      esimgo: "ได้ทุกแพ็กเกจ",
      airalo: "แพ็กเกจไม่จำกัดไม่ระบุเพดาน",
      sakura: "ได้ (แบบไม่จำกัดมีเพดานตามจำนวนวัน แพ็กเกจ 1–3 วัน 2 GB)",
      holafly: "แชร์ได้วันละ 1 GB",
      ubigi: "ได้ (“Data sharing allowed”)",
    },
    number: numbers("th", "มี — eSIM โทร + ดาต้า ต้องไปยืนยันตัวตนด้วยตนเองในญี่ปุ่น"),
    klookPriceNote: "ราคาแต่ละแพ็กเกจเปลี่ยนตามวันที่",
    cta: {
      simbye: "ดู Simbye eSIM →",
      klook: "ดูราคา Klook eSIM →",
      esimgo: "ดู eSIM Go →",
      airalo: "ดู Airalo eSIM →",
      sakura: "ดู Sakura Mobile →",
      holafly: "ดู Airalo eSIM ไม่จำกัด →",
      ubigi: "เว็บไซต์ทางการ Ubigi →",
    },
    buyLead: "ซื้อจากตาราง:",
    note: (s, p, u) =>
      `Last checked: ${u} (ราคา เครือข่าย และเงื่อนไขลดความเร็วของ Ubigi จากเว็บไซต์ทางการ) ราคาของเจ้าอื่นอ่านจากเว็บไซต์ทางการของแต่ละเจ้าทุกวัน (ล่าสุด ${p}) “10 GB / 7 วัน” คือแพ็กเกจที่ถูกที่สุดซึ่งใช้ได้ 7 วันขึ้นไปและมี 10 GB ขึ้นไป (แพ็กเกจวันละ 3 GB ของ Sakura Mobile คิดเป็น 3 GB × 7 วัน) ส่วน “ไม่จำกัด / 10 วัน” คือแพ็กเกจไม่จำกัดที่ถูกที่สุดซึ่งใช้ได้ 10 วันขึ้นไป ถ้าไม่มีแพ็กเกจ 10 วันจะแสดงความยาวถัดไป เครือข่าย แชร์เน็ต เงื่อนไขลดความเร็ว และเบอร์โทร: Sakura Mobile และ Holafly ตรวจสอบ 2026-11-14, Simbye ${s}, eSIM Go และ Airalo 2026-10-29, หน้าสินค้า Klook 2026-11-06 Holafly ไม่มีโปรแกรมพันธมิตรที่เว็บนี้เข้าร่วมได้ ปุ่มจึงไปที่แพ็กเกจไม่จำกัดของ Airalo ส่วนปุ่มของ Ubigi ไปที่เว็บไซต์ทางการ`,
    official: "หน้าทางการ:",
  },
};

const OFFICIAL_URLS = [
  "https://simbye.com/products/esim-japan",
  "https://breezesim.com/products/esim-japan",
  "https://www.airalo.com/japan-esim",
  "https://www.sakuramobile.jp/travel/esim/",
  "https://esim.holafly.com/esim-japan/",
  UBIGI_URL,
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "5 Nov 2026" -> "2026-11-05", so every locale shows the same date form. */
function isoOf(enDate: string): string {
  const [d, mon, y] = enDate.split(" ");
  return `${y}-${String(MONTHS.indexOf(mon) + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;
}

const PLANS_HREF = "/guides/esim/japan-esim-data-plans";

function Buy({ id, locale, pageTag, label }: { id: RowId; locale: Locale; pageTag: string; label: string }) {
  if (id === "klook") {
    return (
      <KlookLink
        href={locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale)}
        className={styles.buy}
        target="_blank"
        rel="sponsored nofollow noopener"
      >
        {label}
      </KlookLink>
    );
  }
  if (id === "ubigi") {
    // No affiliate programme for Ubigi — its own Japan page, unpaid and nofollow.
    return (
      <a href={UBIGI_URL} className={styles.buy} target="_blank" rel="nofollow noopener noreferrer">
        {label}
      </a>
    );
  }
  if (id === "simbye") {
    return (
      <a href={simbyeTrackedUrl("esim-six-compare", pageTag)} className={styles.buy} target="_blank" rel="sponsored nofollow noopener">
        {label}
      </a>
    );
  }
  const target: EsimProviderId = id === "holafly" ? "airalo" : id;
  const url = getProvider(target).affiliateUrl;
  if (!url || url === "#") {
    return (
      <Link href={PLANS_HREF} className={styles.buy}>
        {label}
      </Link>
    );
  }
  return (
    <a href={url} className={styles.buy} target="_blank" rel="sponsored nofollow noopener">
      {label}
    </a>
  );
}

export default function EsimSixCompare({
  locale = "en",
  pageTag,
  formatPlan = (name) => name,
  heading,
  intro,
}: {
  locale?: Locale;
  /** Simbye utm_content, e.g. "best-esim-japan" or "ko-best-esim-japan". */
  pageTag: string;
  formatPlan?: (name: string) => string;
  /** Optional H2; the English page sets it, the translations put the table under their opening answer. */
  heading?: string;
  intro?: string;
}) {
  const c = SIX_COMPARE_COPY[locale];
  const facts = sixCompareFacts();
  const minWeek = facts.week[0]?.plan.priceUsd;
  const minUnl = facts.unlimited[0]?.plan.priceUsd;

  const priceCell = (plan: EsimPlan | null, min: number | undefined) =>
    plan ? (
      <>
        {plan.priceUsd === min ? <strong>{formatUsd(plan.priceUsd)}</strong> : formatUsd(plan.priceUsd)}
        <span className={styles.withCode}>{formatPlan(plan.name)}</span>
      </>
    ) : (
      "—"
    );

  return (
    <section className={styles.section} data-placement="esim-six-compare">
      <span className={styles.label}>{c.label}</span>
      {heading && <h2 className={styles.heading}>{heading}</h2>}
      {intro && <p className={styles.intro}>{intro}</p>}
      <div style={{ overflowX: "auto" }}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{c.cols.esim}</th>
              <th>{c.cols.verdict}</th>
              <th>{c.cols.week}</th>
              <th>{c.cols.unlimited}</th>
              <th>{c.cols.throttle}</th>
              <th>{c.cols.network}</th>
              <th>{c.cols.tethering}</th>
              <th>{c.cols.number}</th>
              <th>{c.cols.buy}</th>
            </tr>
          </thead>
          <tbody>
            {ORDER.map((id) => (
              <tr key={id}>
                <td className={styles.seller}>{NAME[id]}</td>
                <td className={styles.need}>
                  {id === "simbye" && !facts.simbyeFirst ? c.simbyeVerdictAlt : c.verdict[id]}
                </td>
                {id === "klook" ? (
                  <td className={styles.price} colSpan={2}>
                    {KLOOK_ESIM_FROM_LABEL[locale]}
                    <span className={styles.withCode}>{c.klookPriceNote}</span>
                  </td>
                ) : (
                  <>
                    <td className={styles.price}>{priceCell(tenGbWeek(id), minWeek)}</td>
                    <td className={styles.price}>{priceCell(unlimitedTen(id), minUnl)}</td>
                  </>
                )}
                <td>{c.throttle[id]}</td>
                <td>{c.network[id]}</td>
                <td>{c.tethering[id]}</td>
                <td>{c.number[id]}</td>
                <td className={styles.buyCell}>
                  <Buy id={id} locale={locale} pageTag={pageTag} label={c.cta[id]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.note}>
        {c.note(isoOf(SIMBYE_SPECS_CHECKED_AT), (latestCheckedAt() ?? "").slice(0, 10), UBIGI_CHECKED)} {c.official} {OFFICIAL_URLS.join(" · ")} · Klook &ldquo;{klookEsim.listingTitle}&rdquo;
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center", marginTop: "1rem" }}>
        <span className={styles.label} style={{ marginBottom: 0 }}>{c.buyLead}</span>
        <Buy id="simbye" locale={locale} pageTag={pageTag} label={c.cta.simbye} />
        <Buy id="klook" locale={locale} pageTag={pageTag} label={c.cta.klook} />
      </div>
    </section>
  );
}
