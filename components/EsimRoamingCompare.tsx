import KlookLink from "./KlookLink";
import JwCouponNote from "./JwCouponNote";
import { KLOOK_REL } from "./IntlChrome";
import { cheapestAtLeastGb, formatUsd } from "../lib/esim-prices";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import { JW_ESIM_PLANS_URL, JW_REL, jwEsim5g, jwPrice } from "../lib/japan-wireless";
import { zhKlookEsim } from "../lib/klook-links-zh-tw";
import { cnKlookEsim } from "../lib/klook-links-zh-cn";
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
} as const;

/** Three buttons under the comparison table: Simbye first, then Klook eSIM, then Japan Wireless eSIM. */
export function EsimPartnerTrio({ locale, pageTag }: { locale: Loc; pageTag: string }) {
  const t = TRIO[locale];
  const klook = locale === "zh-tw" ? zhKlookEsim : cnKlookEsim;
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
