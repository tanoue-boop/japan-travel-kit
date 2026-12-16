import KlookLink from "./KlookLink";
import JwCouponNote from "./JwCouponNote";
import { KLOOK_REL } from "./IntlChrome";
import { cheapestAtLeastGb, formatUsd } from "../lib/esim-prices";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import { JW_ESIM_PLANS_URL, JW_REL, jwEsim5g, jwPrice } from "../lib/japan-wireless";
import { zhKlookEsim } from "../lib/klook-links-zh-tw";
import { cnKlookEsim } from "../lib/klook-links-zh-cn";
import { koKlookEsim } from "../lib/klook-links-ko";
import { tenGbWeek } from "./EsimSixCompare";
import styles from "../styles/BestEsimJapan.module.css";

/**
 * jtk-20261216-R04 — the Taiwan / China-reader blocks of /zh-tw and /zh-cn best-esim-japan:
 *
 * - EsimPartnerTrio: Simbye (main button, reader code), Klook eSIM and Japan Wireless eSIM (JTK10),
 *   placed right under the comparison table.
 * - RoamingVsEsim: "原門號漫遊 vs 日本 eSIM vs WiFi 機：7 天要花多少？" — the Taiwanese carriers' own
 *   Japan roaming prices (each read on the carrier's site on 16 Dec 2026), the cheapest ~7 GB / 7-day
 *   eSIM from data/esim-prices.json, Japan Wireless eSIM 5G Unlimited 7 days and the Japan Wireless
 *   pocket WiFi 7-day total (both read on japan-wireless.com on 16 Dec 2026), conclusion row first.
 *
 * Every figure is from the carriers' or providers' own pages. No Klook price is printed.
 */

type Loc = "zh-tw" | "zh-cn";
/** jtk-20261216-R05: the Korean edition uses the same trio and its own roaming table (KoRoamingVsEsim). */
type TrioLoc = Loc | "ko";

export const ROAMING_CHECKED = "2026-12-16";

/** Simbye 10 GB, the plan the conclusion quotes (feed price and price with the reader code). */
function simbye10() {
  const p = cheapestAtLeastGb("simbye", 10);
  return p ? { list: formatUsd(p.priceUsd), code: p.discountedUsd ? formatUsd(p.discountedUsd) : null, name: p.name } : null;
}

const TRIO = {
  "zh-tw": {
    label: "依需求選一家：",
    simbye: "取得 Simbye eSIM（折扣碼 {code} 再 {pct}% off）→",
    klook: "Klook 日本 eSIM（和門票同帳號結帳）→",
    jw: "Japan Wireless eSIM（5G 吃到飽）→",
    note: "Simbye 價格最低；已經在 Klook 訂門票選 Klook；要 5G 吃到飽、沒有每日流量上限選 Japan Wireless eSIM，結帳輸入 JTK10。",
  },
  "zh-cn": {
    label: "按需求选一家：",
    simbye: "购买 Simbye eSIM（优惠码 {code} 再减 {pct}%）→",
    klook: "Klook 日本 eSIM（和门票同一账号结账）→",
    jw: "Japan Wireless eSIM（5G 无限流量）→",
    note: "Simbye 价格最低；已经在 Klook 订门票选 Klook；要 5G 无限流量、没有每日流量上限选 Japan Wireless eSIM，结账输入 JTK10。",
  },
  ko: {
    label: "용도별로 한 곳:",
    simbye: "Simbye eSIM 받기(코드 {code}로 {pct}% 추가 할인) →",
    klook: "클룩 일본 eSIM(티켓과 같은 계정으로 결제) →",
    jw: "Japan Wireless eSIM(5G 무제한) →",
    note: "가격은 Simbye가 가장 낮고, 이미 클룩에서 티켓을 샀다면 클룩, 하루 데이터 한도 없는 5G 무제한이 필요하면 Japan Wireless eSIM(결제 시 JTK10 입력)입니다.",
  },
} as const;

/** Three buttons under the comparison table: Simbye first, then Klook eSIM, then Japan Wireless eSIM. */
export function EsimPartnerTrio({ locale, pageTag }: { locale: TrioLoc; pageTag: string }) {
  const t = TRIO[locale];
  const klook = locale === "zh-tw" ? zhKlookEsim : locale === "ko" ? koKlookEsim : cnKlookEsim;
  return (
    <div style={{ marginTop: "1.25rem" }}>
      <p className={styles.bodyText} style={{ fontSize: "0.9rem" }}>
        <strong>{t.label}</strong>
        {t.note}
      </p>
      <div className={styles.pickCtaRow}>
        <a
          href={simbyeTrackedUrl("compare-trio", pageTag)}
          className={styles.pickCta}
          target="_blank"
          rel="sponsored nofollow noopener"
          data-placement="r04-trio-simbye"
        >
          {t.simbye.replace("{code}", SIMBYE_DISCOUNT_CODE).replace("{pct}", String(SIMBYE_DISCOUNT_PERCENT))}
        </a>
        <KlookLink href={klook.url} className={styles.pickCtaInternal} target="_blank" rel={KLOOK_REL}>
          {t.klook}
        </KlookLink>
        <a href={JW_ESIM_PLANS_URL} className={styles.pickCtaInternal} target="_blank" rel={JW_REL} data-placement="r04-trio-jw">
          {t.jw}
        </a>
      </div>
      <JwCouponNote locale={locale} product="esim" />
    </div>
  );
}

type RoamRow = {
  name: string;
  /** Cost of 7 days, in the provider's own currency. */
  week: string;
  data: string;
  number: string;
  note: string;
  src: string;
};

/** The carriers' rows, per locale wording. Filled from the carriers' pages read on 16 Dec 2026. */
// Read 16 Dec 2026 (node fetch): cht.com.tw roamingplan Japan list, taiwanmobile.com
// postpaid-roaming-jp (計日型 tab), fetnet.net JPN.model.json behind the Japan country page.
// All three are postpaid offers that end 31 Dec 2026 — re-read after that date.
const CHT = "https://www.cht.com.tw/home/campaign/roamingplan/index/plan?itemid=67A5C38026544E43B2F7726177CFD023";
const TWM = "https://www.taiwanmobile.com/travel/postpaid-roaming-jp.html";
const FET = "https://www.fetnet.net/content/cbu/tw/roaming/country/Asia-Pacific/JPN.html";
const CARRIERS: Record<Loc, RoamRow[]> = {
  "zh-tw": [
    { name: "遠傳 日本計日型數據漫遊（4～30 天）", week: "NT$903（NT$129／天 × 7）", data: "每天 2 GB 後降速 512 kbps", number: "台灣門號照常收簡訊、接電話", note: "月租型用戶；優惠至 2026/12/31；有使用數據即收全額天數", src: FET },
    { name: "台灣大哥大 日本 4～30 日型", week: "NT$1,043（NT$149／天 × 7）", data: "計日型吃到飽（官網未列每日上限，適用合理使用）", number: "台灣門號照常收簡訊、接電話", note: "月租型用戶；官網限定，促銷至 2026/12/31；最少 4 天", src: TWM },
    { name: "中華電信 日本日租型", week: "最高 NT$1,043（每天最高 NT$149 × 7）", data: "以量計費 0.02 元/KB，每天最高 NT$149；每天 2 GB 後降速 512 kbps", number: "台灣門號照常收簡訊、接電話", note: "月租型用戶；優惠 2026/9/1～12/31；事先申請天數", src: CHT },
  ],
  "zh-cn": [
    { name: "远传 日本计日型数据漫游（4～30 天）", week: "NT$903（NT$129／天 × 7）", data: "每天 2 GB 后降速 512 kbps", number: "原号码照常收短信、接电话", note: "台湾月租型用户；优惠至 2026/12/31；有使用数据即收全额天数", src: FET },
    { name: "台湾大哥大 日本 4～30 日型", week: "NT$1,043（NT$149／天 × 7）", data: "计日型无限流量（官网未列每日上限，适用合理使用）", number: "原号码照常收短信、接电话", note: "台湾月租型用户；官网限定，促销至 2026/12/31；最少 4 天", src: TWM },
    { name: "中华电信 日本日租型", week: "最高 NT$1,043（每天最高 NT$149 × 7）", data: "按量计费 0.02 元/KB，每天最高 NT$149；每天 2 GB 后降速 512 kbps", number: "原号码照常收短信、接电话", note: "台湾月租型用户；优惠 2026/9/1～12/31；需事先申请天数", src: CHT },
  ],
};

const COPY = {
  "zh-tw": {
    label: "漫遊 vs eSIM vs WiFi 機",
    h2: "去日本用 eSIM 還是開漫遊比較划算？",
    answer: (s: string, jw: string, wifi: string) =>
      `只要上網、7 天 10 GB 夠用，日本 eSIM 最便宜：Simbye 10 GB 是 ${s}；台灣三家電信的日本漫遊 7 天是 NT$903（遠傳）到 NT$1,043（台灣大哥大、中華電信），每天 2 GB 後降速的方案居多。要 5G 吃到飽，Japan Wireless eSIM 7 天 ${jw}，和漫遊價差不大但沒有每日流量上限。要保留台灣門號收簡訊，讓原 SIM 開著、關掉它的數據漫遊，數據交給 eSIM 即可；3 人以上共用一台 WiFi 機（Japan Wireless 7 天 ${wifi}）才划算。`,
    cols: ["方式", "7 天費用", "流量", "台灣門號／簡訊", "注意", "官方頁面"],
    conclusion: "只要上網：日本 eSIM 最便宜；要原門號收驗證簡訊：原 SIM 開著但關閉數據漫遊、數據用 eSIM；3 人以上共用：WiFi 機",
    esimName: "日本 eSIM（Simbye 10 GB／30 天）",
    esimData: "10 GB，docomo／KDDI／SoftBank／Rakuten 自動選擇",
    esimNumber: "純數據；台灣門號可同時開著收簡訊（雙 SIM）",
    esimNote: (code: string | null) => (code ? `折扣碼 ${SIMBYE_DISCOUNT_CODE} 後 ${code}；出發前安裝、在日本第一次連網才開始計算` : "出發前安裝、在日本第一次連網才開始計算"),
    jwName: "日本 eSIM（Japan Wireless 5G 吃到飽 7 天）",
    jwData: "5G 吃到飽（KDDI），無每日流量上限；熱點每天 1 GB 高速",
    jwNote: "結帳輸入 JTK10 再 10% off；不需 eKYC",
    wifiName: "WiFi 機（Japan Wireless 分享器）",
    wifiData: "吃到飽，最多 8 台裝置同時連線",
    wifiNote: "含 ¥500 配送費（機場取件），需歸還；多人共用時每人分攤較便宜",
    numberNone: "不影響（手機原 SIM 照常使用）",
    checked: "Last checked: 2026-12-16（各電信與業者官網）。Simbye 為價格資料；Japan Wireless 為 choosePlan 頁面與訂購頁的價格（機場取件、1 台）。各電信的漫遊價格以官網為準，出國前請在官網或 App 再確認一次。",
    simbyeLine: "比完 7 天費用，只要上網就選 eSIM：",
    simbyeCta: "取得 Simbye eSIM（折扣碼 {code}）→",
  },
  "zh-cn": {
    label: "漫游 vs eSIM vs 随身 WiFi",
    h2: "去日本用 eSIM 还是开国际漫游更划算？",
    answer: (s: string, jw: string, wifi: string) =>
      `只要上网、7 天 10 GB 够用，日本 eSIM 最便宜：Simbye 10 GB 是 ${s}；以台湾三家电信为例，日本漫游 7 天是 NT$903（远传）到 NT$1,043（台湾大哥大、中华电信），多为每天 2 GB 后降速。要 5G 无限流量，Japan Wireless eSIM 7 天 ${jw}，没有每日流量上限。要保留原号码收验证码短信，让原 SIM 开着、关掉它的数据漫游，数据交给 eSIM 即可；3 人以上共用一台随身 WiFi（Japan Wireless 7 天 ${wifi}）才划算。`,
    cols: ["方式", "7 天费用", "流量", "原号码／短信", "注意", "官方页面"],
    conclusion: "只要上网：日本 eSIM 最便宜；要原号码收验证码：原 SIM 开着但关闭数据漫游、数据用 eSIM；3 人以上共用：随身 WiFi",
    esimName: "日本 eSIM（Simbye 10 GB／30 天）",
    esimData: "10 GB，docomo／KDDI／SoftBank／Rakuten 自动选择",
    esimNumber: "纯数据；原号码可同时开着收短信（双卡）",
    esimNote: (code: string | null) => (code ? `优惠码 ${SIMBYE_DISCOUNT_CODE} 后 ${code}；出发前安装、在日本第一次联网才开始计算` : "出发前安装、在日本第一次联网才开始计算"),
    jwName: "日本 eSIM（Japan Wireless 5G 无限流量 7 天）",
    jwData: "5G 无限流量（KDDI），无每日流量上限；热点每天 1 GB 高速",
    jwNote: "结账输入 JTK10 再减 10%；无需 eKYC",
    wifiName: "随身 WiFi（Japan Wireless）",
    wifiData: "无限流量，最多 8 台设备同时连接",
    wifiNote: "含 ¥500 配送费（机场取件），需归还；多人共用时人均更便宜",
    numberNone: "不受影响（手机原 SIM 照常使用）",
    checked: "Last checked: 2026-12-16（各电信与服务商官网）。Simbye 为价格数据；Japan Wireless 为 choosePlan 页面与订购页的价格（机场取件、1 台）。各电信的漫游价格以官网为准，出国前请在官网或 App 再确认一次。",
    simbyeLine: "比完 7 天费用，只要上网就选 eSIM：",
    simbyeCta: "购买 Simbye eSIM（优惠码 {code}）→",
  },
} as const;

const cell = { fontSize: "0.82rem", color: "var(--text)" } as const;

/** "原門號漫遊 vs 日本 eSIM vs WiFi 機：7 天要花多少？" with its own H2, conclusion row first. */
export function RoamingVsEsim({ locale, pageTag }: { locale: Loc; pageTag: string }) {
  const t = COPY[locale];
  const s = simbye10();
  const jw = jwEsim5g(7);
  const jwLabel = jw ? `US$${jw.usd.toFixed(2)}` : "—";
  const wifi = `¥${jwPrice(7).toLocaleString("en-US")}`;
  const rows: RoamRow[] = [
    ...CARRIERS[locale],
    { name: t.esimName, week: s ? s.list : "—", data: t.esimData, number: t.esimNumber, note: t.esimNote(s?.code ?? null), src: "https://simbye.com/products/esim-japan" },
    { name: t.jwName, week: jwLabel, data: t.jwData, number: t.esimNumber, note: t.jwNote, src: "https://www.japan-wireless.com/esim/choosePlan" },
    { name: t.wifiName, week: wifi, data: t.wifiData, number: t.numberNone, note: t.wifiNote, src: "https://www.japan-wireless.com/en/pocket-wifi" },
  ];
  return (
    <section className={styles.comparisonSection} id="roaming-vs-esim">
      <span className={styles.sectionLabel}>{t.label}</span>
      <h2 className={styles.sectionTitle}>{t.h2}</h2>
      <p className={styles.bodyText}>{t.answer(s?.list ?? "—", jwLabel, wifi)}</p>
      <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {t.cols.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdProvider}>{locale === "zh-tw" ? "結論" : "结论"}</td>
                <td className={styles.tdBestFor} colSpan={5}>
                  {t.conclusion}
                </td>
              </tr>
              {rows.map((r) => (
                <tr key={r.name}>
                  <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{r.name}</td>
                  <td className={styles.tdPrice} style={{ whiteSpace: "normal", minWidth: "130px" }}>{r.week}</td>
                  <td style={{ ...cell, minWidth: "190px" }}>{r.data}</td>
                  <td style={{ ...cell, minWidth: "170px" }}>{r.number}</td>
                  <td style={{ ...cell, minWidth: "200px" }}>{r.note}</td>
                  <td style={{ ...cell, minWidth: "200px", wordBreak: "break-all" }}>{r.src}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
        {t.checked}
      </p>
      <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
        {t.simbyeLine}{" "}
        <a
          href={simbyeTrackedUrl("roaming-table", pageTag)}
          className={styles.tdLink}
          target="_blank"
          rel="sponsored nofollow noopener"
          data-placement="r04-roaming-simbye"
        >
          {t.simbyeCta.replace("{code}", SIMBYE_DISCOUNT_CODE)}
        </a>
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------------------------------
 * jtk-20261216-R05 — Korean edition: "일본 로밍 vs 일본 eSIM: 7일 비용 비교".
 * Every carrier figure was read on the carrier's own page on 16 Dec 2026 (Playwright render,
 * .r05tmp/): SKT T world product pages (OnePass 500 기본형 NA00003196 ₩9,900/일, OnePass Data
 * VIP 기본형 NA00006744 ₩17,600/일, baro NA00007668 3GB ₩29,000), KT globalroaming.kt.com 일본
 * rate page (하루종일 로밍 베이직 ₩11,000/일 = 7일 ₩77,000, 프리미엄 ₩15,000/일 = ₩105,000, 함께 쓰는
 * 로밍 5GB ₩33,000/30일), LG U+ term/LRZ0003094 (제로 프리미엄 ₩13,200/24시간) and all-plans
 * (로밍패스 4GB ₩29,000). VAT included on every page. The ₩ figures for the eSIMs are the US$
 * prices at Wise's mid-market rate of 16 Dec 2026 (US$1 = ₩1,351.65, wise.com/rates/live).
 * ---------------------------------------------------------------------------------------- */

export const KRW_PER_USD = 1351.65;
export const KRW_RATE_CHECKED = "2026-12-16";
/** "약 ₩13,400" for a US$ price, rounded to ₩100. */
export const krwApprox = (usd: number): string => `약 ₩${(Math.round((usd * KRW_PER_USD) / 100) * 100).toLocaleString("en-US")}`;

const SKT_ONEPASS = "https://www.tworld.co.kr/web/product/callplan/NA00003196";
const SKT_DATAVIP = "https://www.tworld.co.kr/web/product/callplan/NA00006744";
const SKT_BARO = "https://www.tworld.co.kr/web/product/callplan/NA00007668";
const KT_JP = "https://globalroaming.kt.com/rate/rate?nation=%EC%9D%BC%EB%B3%B8";
const LGU_ZERO = "https://www.lguplus.com/plan/roaming/term/LRZ0003094";
const LGU_PASS = "https://www.lguplus.com/plan/roaming/all-plans";

type KoRow = { name: string; week: string; data: string; number: string; note: string; src: string };

const KO_CARRIERS: KoRow[] = [
  { name: "SKT OnePass 500(기본형)", week: "₩69,300(₩9,900/일 × 7)", data: "1일 500MB, 다 쓰면 제한된 속도로 계속 사용", number: "한국 번호 그대로, 문자 기본 제공", note: "1일 단위 과금, 최초 1회 가입 후 출국 때마다 자동 적용", src: SKT_ONEPASS },
  { name: "SKT OnePass Data VIP(기본형)", week: "₩123,200(₩17,600/일 × 7)", data: "일 5GB, 초과 시 최대 400kbps", number: "한국 번호 그대로", note: "데이터 무제한(속도 제어)형", src: SKT_DATAVIP },
  { name: "KT 하루종일 로밍 베이직", week: "₩77,000(₩11,000/일 × 7)", data: "매일 1GB, 다 쓰면 카톡 가능 속도", number: "한국 번호 그대로", note: "시작 일시를 고르고 24시간 단위 청구", src: KT_JP },
  { name: "KT 하루종일 로밍 프리미엄", week: "₩105,000(₩15,000/일 × 7)", data: "매일 5GB, 다 쓰면 카톡 가능 속도", number: "한국 번호로 통화도 마음껏", note: "24시간 단위 청구", src: KT_JP },
  { name: "LG U+ 제로 프리미엄", week: "₩92,400(₩13,200/일 × 7)", data: "일 4GB 초과 시 400kbps, 테더링용 하루 4GB 별도", number: "걸고 받는 음성 전화 무제한(영상 통화 제외)", note: "원하는 시각부터 24시간 단위", src: LGU_ZERO },
  {
    name: "용량형 로밍(30일): SKT baro 3GB / LG U+ 로밍패스 4GB / KT 함께 쓰는 로밍 5GB",
    week: "₩29,000 / ₩29,000 / ₩33,000",
    data: "3GB+무료충전 1GB / 4GB / 5GB(1~5명 공유)",
    number: "한국 번호 그대로(baro는 에이닷 전화 앱 통화 무료, 로밍패스는 익시오 앱 통화 무료)",
    note: "7일이면 하루 약 0.5~0.7GB. baro 8GB ₩39,000은 프로모션 상품",
    src: `${SKT_BARO} · ${LGU_PASS} · ${KT_JP}`,
  },
];

/** "일본 여행 eSIM, 로밍보다 얼마나 저렴한가요?" — carriers' 7-day cost vs three eSIMs, conclusion row first. */
export function KoRoamingVsEsim({ pageTag, formatPlan }: { pageTag: string; formatPlan: (name: string) => string }) {
  const s = tenGbWeek("simbye");
  const a = tenGbWeek("airalo");
  const jw = jwEsim5g(7);
  const sLabel = s ? `${formatUsd(s.priceUsd)}(${krwApprox(s.priceUsd)})` : "—";
  const save = s ? `약 ₩${(Math.floor((69300 - s.priceUsd * KRW_PER_USD) / 1000) * 1000).toLocaleString("en-US")}` : "—";
  const rows: KoRow[] = [
    ...KO_CARRIERS,
    {
      name: `일본 eSIM: Simbye ${s ? formatPlan(s.name) : "10GB"}`,
      week: sLabel,
      data: "10GB, docomo·KDDI·SoftBank·Rakuten 중 잡히는 망에 자동 연결, 테더링 가능",
      number: "데이터 전용. 한국 유심을 함께 켜 두면 한국 번호로 문자 수신(듀얼 SIM)",
      note: `코드 ${SIMBYE_DISCOUNT_CODE} 입력 시 ${SIMBYE_DISCOUNT_PERCENT}% 추가 할인. 출국 전 설치, 일본에서 처음 연결될 때부터 기간 계산`,
      src: "https://simbye.com/products/esim-japan",
    },
    {
      name: `일본 eSIM: Airalo ${a ? formatPlan(a.name) : "10GB"}`,
      week: a ? `${formatUsd(a.priceUsd)}(${krwApprox(a.priceUsd)})` : "—",
      data: "10GB, SoftBank가 주 통신망",
      number: "데이터 전용(듀얼 SIM으로 한국 번호 유지)",
      note: "앱·24시간 채팅 지원",
      src: "https://www.airalo.com/japan-esim",
    },
    {
      name: "일본 eSIM: Japan Wireless 5G 무제한 7일",
      week: jw ? `US$${jw.usd.toFixed(2)}(${krwApprox(jw.usd)})` : "—",
      data: "5G 무제한(KDDI), 하루 데이터 한도 없음, 핫스팟은 하루 1GB 고속",
      number: "데이터 전용(듀얼 SIM으로 한국 번호 유지)",
      note: "결제 시 JTK10 입력 시 10% 할인, eKYC 불필요",
      src: "https://www.japan-wireless.com/esim/choosePlan",
    },
  ];
  return (
    <section className={styles.comparisonSection} id="roaming-vs-esim">
      <span className={styles.sectionLabel}>로밍 vs eSIM</span>
      <h2 className={styles.sectionTitle}>일본 여행 eSIM, 로밍보다 얼마나 저렴한가요?</h2>
      <p className={styles.bodyText}>
        <strong>
          데이터만 쓴다면 7일 기준 일본 eSIM이 로밍보다 {save} 이상 쌉니다. Simbye 10GB가 {sLabel}인데, 한국 통신 3사의 1일 단위 로밍을
          7일 쓰면 ₩69,300(SKT OnePass 500)~₩123,200(SKT OnePass Data VIP)입니다.
        </strong>{" "}
        30일 용량형 로밍(SKT baro 3GB·LG U+ 로밍패스 4GB ₩29,000, KT 함께 쓰는 로밍 5GB ₩33,000)은 가격 차이가 줄지만 용량이 3~5GB입니다.
        한국 번호로 걸고 받는 통화를 무제한으로 써야 하면 LG U+ 제로 프리미엄(₩13,200/일)이나 KT 하루종일 로밍 프리미엄(₩15,000/일)이
        맞고, 문자 인증만 필요하면 한국 유심을 켜 둔 채 데이터는 eSIM으로 쓰면 됩니다.
      </p>
      <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {["방식", "7일 비용", "데이터", "한국 번호·통화", "주의", "공식 페이지"].map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdProvider}>결론</td>
                <td className={styles.tdBestFor} colSpan={5}>
                  데이터만: 일본 eSIM(Simbye 10GB {sLabel})이 가장 쌈 · 한국 번호로 통화 무제한: LG U+ 제로 프리미엄 7일 ₩92,400 · 문자 인증만: 한국 유심을 켜 두고 데이터는 eSIM
                </td>
              </tr>
              {rows.map((r) => (
                <tr key={r.name}>
                  <td className={styles.tdProvider} style={{ minWidth: "170px" }}>{r.name}</td>
                  <td className={styles.tdPrice} style={{ whiteSpace: "normal", minWidth: "140px" }}>{r.week}</td>
                  <td style={{ ...cell, minWidth: "190px" }}>{r.data}</td>
                  <td style={{ ...cell, minWidth: "170px" }}>{r.number}</td>
                  <td style={{ ...cell, minWidth: "200px" }}>{r.note}</td>
                  <td style={{ ...cell, minWidth: "200px", wordBreak: "break-all" }}>{r.src}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
        Last checked: 2026-12-16(SKT T world·KT globalroaming.kt.com·LG U+ lguplus.com 로밍 요금제 페이지, 부가세 포함). 1일 단위 상품은 1일 요금 × 7로
        계산했습니다. eSIM은 각 사 가격 정보의 US$ 가격이고, ₩는 {KRW_RATE_CHECKED} Wise 기준 환율(US$1 = ₩{KRW_PER_USD.toLocaleString("en-US")})로
        환산한 참고 금액입니다(카드 결제 시 환율·수수료에 따라 달라짐). Japan Wireless는 japan-wireless.com/esim/choosePlan 기준. 통신사
        프로모션은 수시로 바뀌므로 출국 전 각 사 앱이나 홈페이지에서 다시 확인하세요.
      </p>
      <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
        7일 비용을 비교했다면, 데이터만 필요할 때는 eSIM:{" "}
        <a
          href={simbyeTrackedUrl("roaming-table", pageTag)}
          className={styles.tdLink}
          target="_blank"
          rel="sponsored nofollow noopener"
          data-placement="r05-ko-roaming-simbye"
        >
          Simbye eSIM 받기(코드 {SIMBYE_DISCOUNT_CODE}) →
        </a>
      </p>
    </section>
  );
}
