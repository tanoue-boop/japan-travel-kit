import Link from "next/link";
import tools from "../../../../styles/Tools.module.css";
import EsimDataPlansIntl, { EnLink, type DataPlansCopy, type Values } from "../../../../components/EsimDataPlansIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Traditional Chinese (Taiwan) edition of /guides/esim/japan-esim-data-plans (task jtk-20261225-TR02). Same
 * sections, tables, FAQ and partner buttons as the English page, in the same order; every price is the English
 * page's (data/esim-prices.json) and every term is its read (speed caps and start rules 29 Oct 2026, tethering
 * and phone-number clauses 22 Oct 2026, Simbye 5 Nov 2026, Klook listing 6 Nov 2026, usage figures and Sakura
 * Mobile monthly prices 9 Dec 2026). Nothing added, no first-hand claims. Layout: components/EsimDataPlansIntl.tsx.
 * Title terms: 日本 eSIM / 方案 / 比較 / 推薦 (saily zh-tw, tw.trip.com, holafly zh on 24 Dec 2026); 網卡, also
 * common in Taiwan, is in the description.
 * Klook ad id: spare list empty on 24 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = "（英文）";

const zhTw = (v: Values): DataPlansCopy => ({
  title: "日本 eSIM 方案比較推薦 2026：1GB 到吃到飽",
  h1: "日本 eSIM 方案比較推薦 2026：從 1GB 到吃到飽，該選哪一種",
  desc: "日本 eSIM 方案比較：每天約 1 GB，3 天 3 GB、1 週 7 GB、2 週 14 GB；看影片或熱點分享選吃到飽，比較僅限上網、日本門號與月租網卡。",
  crumbs: { best: "日本網卡推薦", current: "日本 eSIM 方案比較" },
  eyebrow: `價格確認：${v.checked}`,
  heroSubtitle: "3 天、7 天、14 天的旅程各需要多少 GB，什麼情況值得買吃到飽，以及該選僅限上網、附日本門號或月租方案。",
  liveBadge: "每天確認價格",
  badges: ["1 GB 到吃到飽", "僅限上網、日本門號或月租", "依用途選方案"],
  shortAnswer: {
    label: "簡短回答",
    text: `每天約 1 GB（3 天 3 GB、1 週 7 GB、2 週 14 GB），買僅限上網的方案即可；只有看影片、熱點分享或遠端工作時才需要吃到飽。${
      v.s10 ? `Simbye ${v.s10.name} 為 ${v.s10.price}，使用折扣碼 ${v.code} 後為 ${v.s10.discounted}` : "Simbye 是本站比較的業者中定價最低的"
    }（${v.checked} 確認）。`,
    simbyeCta: `查看 Simbye eSIM${v.simbyeFrom ? `（${v.simbyeFrom} 起）` : ""} →`,
    or: "或",
    klookCta: "查看 Klook eSIM 價格 →",
    airaloCta: "查看 Airalo eSIM →",
  },
  answer: [
    <>
      日本 eSIM 方案以<strong>每天約 1 GB</strong> 為準：3 天旅程 <strong>3 GB</strong>、7 天 <strong>7 GB</strong>、14 天 <strong>14 GB</strong>；如果會串流影片或用熱點分享給筆電，請選<strong>吃到飽</strong>方案（Sakura Mobile 自家指南將這類高流量需求列為每天 3 GB 以上）。<strong>僅限上網</strong>的 eSIM 只提供網路，沒有日本門號；<strong>附門號</strong>的 eSIM（Sakura Mobile 語音＋數據）須在日本當面完成身分驗證後，才能使用通話與簡訊；<strong>月租</strong>方案是居民合約，每月 ¥2,728 起，另收開通費 {v.activation}。停留一個月以內的旅程，用不綁約的 30 天旅遊方案即可。
    </>,
    <>
      <strong>不想自己計算的話：</strong>10 天以內的旅程買 10 GB、一個月買 30 GB 的僅限上網方案，效期都選 30 天。以每天 1 GB 計算，能用滿 10 天的最便宜方案是 <strong>{v.tenPick}</strong>，一個月是 <strong>{v.monthPick}</strong>（{v.checked} 確認）。本頁幫您選方案類型與容量；各方案今天的價格請看{" "}
      <Link href="/zh-tw/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
        日本 eSIM 網卡價格
      </Link>
      ，各容量的最低價格請看 <EnLink href="/guides/esim/cheapest-esim-japan">最便宜的日本 eSIM{EN}</EnLink> 排名。
    </>,
  ],
  alsoKlookLabel: "Klook 也有：",
  klookCta: "查看 Klook eSIM 價格 →",
  klookWhy: {
    answer:
      "Klook 有自家的日本 eSIM，容量從 500 MB 到 50 GB，另有吃到飽選項，可依同樣的容量標準選擇。如果這趟旅程的門票與交通已經放進 Klook 購物車，可以一起結帳。由於商品頁在選擇天數與容量前只顯示最低價，沒有標明方案名稱，本頁未將其列入排名。",
    comparison:
      "Klook 自家的日本 eSIM 是本比較表的最後一列，除了價格以外的欄位都有資料：每日方案使用 SoftBank 5G，總量方案使用 IIJ（Docomo）4G LTE，可熱點分享，僅限上網，容量 500 MB 到 50 GB，另有每天 10 GB 內高速、之後 128 kbps 的吃到飽方案。目前價格請在商品頁確認。",
    timing:
      "比較晚才購買嗎？Klook 日本 eSIM 以 QR 碼憑證寄送，可以在其他行程都訂好後再購買，到登機門前掃描即可。商品頁沒有標明效期起算規則，安裝前請先在商品頁確認您選的方案內容。",
  },
  answerNote: `價格由每天重新確認的程式於 ${v.checked} 從各業者官網取得。合理使用門檻、降速規定與效期起算規則於 ${v.specs} 確認；熱點分享與門號條款於 ${v.specsAt} 確認；Klook 的資料來自其 ${v.klookDate} 的商品頁資訊。Klook 價格依日期而不同，請在商品頁確認您的日期。`,
  perDay: {
    label: "每天用量",
    h2: "在日本需要多少行動數據？",
    lead: (
      <>
        <strong>每天約 1 GB</strong>：<strong>3 天 3 GB</strong>、<strong>1 週 7 GB</strong>、<strong>2 週 14 GB</strong>；下表第一列就是 10 天旅程的答案。
      </>
    ),
    detail: (
      <>
        細分來說：手機只用地圖、通訊軟體和上傳幾張照片，<strong>每天 0.5 GB</strong>；加上視訊通話與一些串流，<strong>每天 1 GB</strong>；在火車上看一些影片，<strong>每天 1.5 GB</strong>。用熱點分享給筆電或遠端工作需要更多，每天 2–3 GB 或吃到飽，見下一個表格。用天數乘上每天用量後，再買大一級的容量。
      </>
    ),
    headers: ["旅行天數", "輕度：每天 0.5 GB", "一般：每天 1 GB", "重度：每天 1.5 GB", "每天 1 GB 可用滿全程的最便宜方案"],
    answerRow: ["答案：10 天", "5 GB", "10 GB（建議買這個）", "15 GB"],
    note: (
      <>
        GB 欄是依上方每天用量計算的結果，不是業者公布的數字。方案欄是以每天 1 GB 可用滿整趟旅程、目前販售中的最便宜方案，價格於 {v.checked} 確認；Holafly 因本站沒有購買連結而未列入，每日上限型方案以「上限 × 旅行天數」計算，而非標示的總量。旅程一週？<EnLink href="/guides/esim/japan-esim-7-days">日本 eSIM 7 天{EN}</EnLink> 比較所有能用滿一週的方案價格。規劃兩週？{" "}
        <EnLink href="/guides/esim/japan-esim-2-weeks">日本 eSIM 2 週：最便宜的 14 天方案{EN} →</EnLink>
      </>
    ),
    last: "最後確認：",
    source: "資料來源：",
    sourceSuffix: "官方價格頁面",
    end: "。",
  },
  byUse: {
    label: "怎麼選",
    h2: "哪一種日本 eSIM 方案適合您的手機用法？",
    lead: (
      <>
        <strong>效期 30 天、10–20 GB 的僅限上網固定容量方案</strong>適合大多數兩週以內的旅程；只有在影片、熱點分享或遠端工作讓您每天超過約 2 GB 時，才改選<strong>吃到飽</strong>。
      </>
    ),
    headers: ["數據用法", "每天 GB", "7 天", "14 天", "建議購買的方案類型"],
    answerPrefix: "答案：",
    rows: [
      { use: "地圖、通訊軟體、社群媒體、偶爾視訊通話", gb: "約 1 GB", week: "7 GB", fortnight: "14 GB", pick: "僅限上網固定容量方案，10–20 GB／30 天" },
      { use: "只用地圖和通訊軟體", gb: "0.5 GB", week: "3.5 GB", fortnight: "7 GB", pick: "僅限上網固定容量方案，5–10 GB" },
      {
        use: "影片：每天看 1～2 小時 YouTube 或 Netflix",
        gb: "1.5–3 GB（HD 每小時最多 3 GB）",
        week: "10–21 GB",
        fortnight: "20–42 GB",
        pick: "吃到飽，或 20 GB 以上的固定容量方案；影片畫質設為標準",
      },
      { use: "用熱點分享給筆電或另一支手機", gb: "2–3 GB 以上", week: "14–21 GB 以上", fortnight: "28–42 GB 以上", pick: "可熱點分享的吃到飽，請確認熱點上限" },
      {
        use: "遠端工作：每天視訊會議加筆電熱點分享",
        gb: "3 GB 以上",
        week: "21 GB 以上",
        fortnight: "42 GB 以上",
        pick: "吃到飽；在日本住上幾個月則選每月 30 GB 以上的月租方案",
      },
    ],
    note:
      "Sakura Mobile 自家數據指南以每天 1–3 GB 規劃，並列出視訊通話每小時約 480 MB、YouTube 約 500 MB、社群媒體約 360 MB；Netflix 列出標準畫質每小時最多 0.7 GB、HD 最多 3 GB。每天 GB 欄是將這些數字套用在各用途的一般一天；方案類型是本頁的建議。熱點分享上限依業者而不同，見下方比較表。",
    sources: "資料來源：",
    labels: ["Sakura Mobile 數據指南", "Netflix 說明中心"],
  },
  picks: {
    simbyeLead: "僅限上網的固定容量或吃到飽：",
    simbye: `Simbye：${v.simbyeFixedRange} 方案與 ${v.simbyeUnlimitedDays} 天的吃到飽方案，可熱點分享，使用折扣碼 ${v.code} 享 ${v.percent}% 折扣。`,
    simbyeCta: "查看 Simbye 方案 →",
    klookLead: "與 Klook 預訂一起結帳：",
    klook: "Klook 日本 eSIM：500 MB 到 50 GB，或每天 10 GB 內高速的吃到飽。",
    sakuraLead: "需要日本門號或月租方案：",
    sakura: "Sakura Mobile：語音＋數據 eSIM，以及每月 ¥2,728 起的居民月租方案。",
    sakuraCta: "查看 Sakura Mobile →",
  },
  enough: {
    label: "常見疑問",
    h2: "在日本每天 1GB 夠用嗎？",
    paras: [
      <>對大多數觀光客來說夠用。Sakura Mobile 列出 Google 地圖導航每小時約 4 MB、瀏覽網頁約 60 MB、社群媒體每小時約 360 MB，所以導航、瀏覽網頁、社群媒體各用一小時，加起來還不到 0.5 GB。</>,
      <>
        以下三種情況就不夠：在新幹線上串流影片、為了工作用熱點分享給筆電，或每天晚上上傳原始解析度的照片與影片。只要有其中一項，就需要每天 2–3 GB 或吃到飽方案；光是視訊通話每小時就約 480 MB。每天 1 GB <em>不包含</em>日本門號或熱點分享額度，這兩點另外在下方說明。
      </>,
    ],
    headers: ["活動", "數據用量", "資料來源"],
    answerRow: ["答案：一般觀光的一天", "不到 1 GB", "地圖、通訊軟體、1 小時社群媒體"],
    rows: [
      { activity: "Google 地圖導航", perHour: "每小時約 4 MB", source: "Sakura Mobile" },
      { activity: "瀏覽網頁", perHour: "每小時約 60 MB", source: "Sakura Mobile" },
      { activity: "社群媒體", perHour: "每小時約 360 MB", source: "Sakura Mobile" },
      { activity: "視訊通話", perHour: "每小時約 480 MB", source: "Sakura Mobile" },
      { activity: "YouTube", perHour: "每小時約 500 MB", source: "Sakura Mobile" },
      { activity: "Netflix 標準畫質", perHour: "每小時最多 0.7 GB", source: "Netflix" },
      { activity: "Netflix HD", perHour: "每小時最多 3 GB", source: "Netflix" },
    ],
    note: "以上是 Sakura Mobile 與 Netflix 公布的每小時估計值，不是特定手機的實測值；您的實際用量會隨影片畫質，以及照片是否透過行動數據備份而改變。",
  },
  compare: {
    label: "比較",
    h2: "日本 eSIM 方案比較：容量、效期、網路與限制",
    lead:
      "價格請看每天重新確認的價格比較頁。本表整理的是價格資料沒有、但在兩個方案價格相同時決定選擇的六件事：各業者實際提供的容量、效期多長、使用哪家日本電信商的網路、超過門檻後會怎樣、能否熱點分享，以及是否附日本門號。",
    headers: ["業者", "提供容量", "效期", "網路", "降速規定", "熱點分享", "日本門號"],
    klookName: "Klook 日本 eSIM",
    noPrice: "無價格，見下方說明",
    klookValidity: "所確認的商品頁資訊未標明",
    klookNetwork: "SoftBank 5G（每日方案）／IIJ（Docomo）4G LTE（總量方案）",
    specs: {
      simbye: {
        data: "1–50 GB，另有吃到飽",
        tethering: "可以，所有日本方案皆可",
        phone: "無，僅限上網",
        speed: "吃到飽方案：依 Simbye 價格資料為「每天 2 GB 高速，之後以 1 Mbps 無限使用」。價格資料未顯示固定容量方案有降速。",
        starts: "「方案只會在 eSIM 首次於目的地連線時開始計算。」",
        install: "可以：其日本頁面建議出發前用 Wi-Fi 安裝",
      },
      airalo: {
        data: "1–100 GB，另有吃到飽",
        tethering: "可以，不另收費",
        phone: "無，僅限上網",
        speed: "固定容量方案在用完前都是高速。吃到飽方案每天 3 GB 內高速，之後「當天剩餘時間」為 1 Mbps，從開通起每 24 小時重置。",
        starts: "「eSIM 方案的效期在以下任一情況發生時開始：在涵蓋區域連上支援的網路時，或安裝 eSIM 時。」適用哪一種以該方案的效期政策為準。",
        install: "多數方案可在出發前安裝，請先確認該方案的效期政策",
      },
      esimgo: {
        data: "1–20 GB，另有吃到飽",
        tethering: "可以，視手機是否支援",
        phone: "無，僅限上網",
        speed: "固定容量方案不降速。Premium Unlimited 在 5 天 30 GB、10 天 60 GB 或 15 天 90 GB 內高速，之後「速度會降低（但仍足以串流 720p 影片）」。",
        starts: "「方案效期從在日本首次使用數據時開始，而不是購買時。」",
        install: "「出發前安裝。」",
      },
      sakura: {
        data: "9–90 GB，另有吃到飽",
        tethering: "可以，額度依方案天數而定",
        phone: "僅語音＋數據方案",
        speed: "每天 3 GB 方案：「每天使用 3 GB 後，速度將限制為 200 Kbps」。吃到飽方案在手機上直接使用不限量，所確認的頁面未公布手機用量門檻。",
        starts: "吃到飽僅限上網方案：「抵達日本後開始計算使用期間」。每天 3 GB 方案：「安裝 eSIM 後開始計算使用期間」。語音＋數據：抵達後完成當面身分驗證才開始。",
        install: "每天 3 GB 方案請抵達後再安裝；在出發前安裝就會開始計算效期",
      },
      klook: {
        data: "500 MB 到 50 GB，另有每日方案與吃到飽方案（吃到飽：每天 10 GB 高速，之後 128 kbps）",
        tethering: "支援",
        phone: "無，僅限上網",
        speed: "依商品頁，吃到飽方案每天 10 GB 高速，之後 128 kbps。",
        starts: "以 QR 碼憑證販售（「eSIM Japan | Softbank 5G / IIJ (Docomo) 4G LTE」）；所確認的商品頁資訊未標明起算規則",
        install: "未標明，請在商品頁確認",
      },
    },
    note: `容量、效期與網路來自每天的價格資料，於 ${v.checked} 確認。降速規定是各業者公布的門檻，於 ${v.specs} 確認；熱點分享與門號條款於 ${v.specsAt} 從同一業者的頁面與說明中心確認。Klook 一列沒有價格與效期：Klook 價格與選項依日期而不同，因此只採用其 ${v.klookDate} 的商品頁資訊，不另做其他陳述。Holafly 在價格比較頁有列出價格，但不在本表中：本站沒有 Holafly 的連結，且 ${v.specs} 未重新確認其細則。`,
    bestLink: (
      <>
        想直接看推薦而不是規格？{" "}
        <Link href="/zh-tw/guides/esim/best-esim-japan" className={tools.inlineLink}>
          日本網卡推薦 2026：依價格與網路比較 →
        </Link>
      </>
    ),
  },
  finder: {
    label: "工具",
    h2: "告訴我們您的行程，幫您挑方案",
    text: (
      <>
        輸入旅行天數與用法即可挑出方案的工具，在 <EnLink href="/guides/esim/japan-esim-data-plans#plan-finder">英文版的方案挑選工具{EN}</EnLink>。
      </>
    ),
    simbyeOffer: {
      label: "Simbye 折扣：",
      text: "輸入折扣碼 {code}，所有 eSIM 方案享 {percent}% 折扣：{plan} 定價 {list}，使用折扣碼後 {price}。",
      cta: "查看 Simbye eSIM →",
    },
  },
  allPlans: (
    <>
      <strong>想知道各方案今天的價格？</strong>所有日本 eSIM 方案（這些業者再加上另外 9 家），可依 7 天、15 天、30 天篩選，並附每 GB 與每天價格，都在{" "}
      <Link href="/zh-tw/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
        日本 eSIM 網卡價格
      </Link>
      ，每天從各業者官網重新確認。本頁決定容量，那一頁比較價格。
    </>
  ),
  monthly: {
    label: "月租",
    h2: "日本有月租的 eSIM 嗎？",
    lead: (
      <>
        對旅客來說，「月租」方案就是 <strong>30 天的旅遊 eSIM</strong>
        {v.simbyeMonth ? <>，例如 Simbye 的 {v.simbyeMonth}</> : null}，一次付清、不綁約。真正的月租合約是 Sakura Mobile 的居民方案：僅限上網 5 GB <strong>每月 ¥2,728</strong> 起，或附日本門號的語音＋數據 ¥3,278 起，另收開通費 {v.activation}。
      </>
    ),
    headers: ["方案", "價格（含稅）", "適合"],
    answerRow: [
      "答案：停留 30 天以內",
      "一次付清、無開通費；價格請看價格比較頁",
      `30 天僅限上網的旅遊 eSIM${v.simbyeMonth ? `（例如 Simbye ${v.simbyeMonth}）` : ""}`,
    ],
    rowPrefix: "Sakura Mobile 月租：",
    rows: [
      { plan: "僅限上網 5 GB", price: "每月 ¥2,728", fit: "通訊軟體與簡單瀏覽網頁（Sakura Mobile 自家說明）" },
      { plan: "僅限上網 15 GB", price: "每月 ¥3,278", fit: "看影片、用量較大" },
      { plan: "僅限上網 30 GB", price: "每月 ¥3,828", fit: "HD 影片、熱點分享、遠端工作" },
      { plan: "語音＋數據 5 GB（日本門號）", price: "每月 ¥3,278＋通話費", fit: "長期停留需要日本門號" },
    ],
    note: (
      <>
        Sakura Mobile 月租方案使用 docomo 5G/4G 網路，每個門號另加開通費 {v.activation}；「適合」欄是 Sakura Mobile 自家的說明。停留時間比旅行更長？請看 <EnLink href="/guides/esim/japan-sim-card-long-term-stay">日本長期停留 SIM 卡{EN}</EnLink> 比較。
      </>
    ),
    sourceLabel: "資料來源：Sakura Mobile 月租價格頁面",
  },
  vs: {
    label: "Klook 或 Simbye",
    h2: "Klook eSIM 和 Simbye 比較，該選哪個方案？",
    lead: (
      <>
        想在購買前看到價格、並使用 {v.percent}% 折扣碼，選 <strong>Simbye</strong>；門票與交通已經放進 Klook 購物車，選可以一起結帳的 <strong>Klook eSIM</strong>。兩者都僅限上網、可熱點分享，差別在吃到飽規定與網路。
      </>
    ),
    rowLabels: ["適合", "固定容量", "吃到飽", "網路", "熱點分享", "日本門號", "價格"],
    pickSimbye: "想在購買前看到價格，買 10–20 GB 固定容量或吃到飽",
    pickKlook: "已經在 Klook 預訂門票或交通",
    simbyeUnlimited: `${v.simbyeUnlimitedDays} 天；每天 2 GB 高速，之後 1 Mbps`,
    klookUnlimited: "每天 10 GB 高速，之後 128 kbps",
    simbyePrice: `顯示在 Simbye 頁面，使用折扣碼 ${v.code} 享 ${v.percent}% 折扣`,
    klookPrice: "依日期而不同，顯示在商品頁",
    note: (
      <>
        Simbye 的容量、吃到飽規定與網路來自其價格資料，於 {v.checked} 確認；熱點分享與門號條款於 {v.simbyeSpecs} 確認。Klook 欄來自其 {v.klookDate} 的商品頁資訊。最後確認：{v.checkedIso}。資料來源：{" "}
        <a href="https://simbye.com/products/esim-japan" target="_blank" rel="sponsored nofollow noopener" className={tools.inlineLink}>
          Simbye 日本 eSIM 頁面
        </a>
        。Simbye 的詳細介紹請看 <EnLink href="/guides/esim/simbye-japan-review">Simbye 日本 eSIM 評價{EN}</EnLink>。
      </>
    ),
  },
  unlimited: {
    label: "吃到飽",
    h2: "在日本需要買吃到飽嗎？",
    paras: [
      <>
        <strong>只有每天超過約 2 GB 時才需要</strong>：幾乎每天看影片、用熱點分享給筆電或遠端工作。低於這個用量，10–20 GB 的固定容量方案不會降速，也比較便宜；況且日本的「吃到飽」方案沒有一個是全天高速不限量。{" "}
        {v.unlAny
          ? `本頁比較的一週以上方案中，最便宜的吃到飽是 ${v.unlAny.provider} ${v.unlAny.name}，${v.unlAny.price}（${v.checked} 確認），`
          : "吃到飽方案請在價格比較頁比較，"}
        而以每天 1 GB 用 10 天的 {v.tenPick} 為 {v.tenPickPrice}。
      </>,
      <>
        每個吃到飽方案都公布門檻，但門檻各不相同。Airalo 每天 3 GB 內高速，之後 1 Mbps 直到 24 小時重置（哪個 Airalo 方案適合哪種行程，請看 <Link href="/zh-tw/guides/esim/airalo-japan-review" className={tools.inlineLink}>Airalo 日本 eSIM 評價</Link>）。eSIM Go 的 Premium Unlimited 在 5 天 30 GB、10 天 60 GB 或 15 天 90 GB 內高速，之後降速。Sakura Mobile 吃到飽方案在手機上不限量，但熱點分享依方案天數限制在 2–30 GB。Klook 商品的吃到飽方案每天 10 GB 高速，之後 128 kbps。門檻於 {v.specs} 確認；Klook 的數字來自其 {v.klookDate} 的商品頁資訊。
      </>,
      <>
        需要吃到飽的情況是用熱點分享給筆電、每天視訊通話，或無法事先排定天數的行程。各方案、每天價格、合理使用上限與網路，在{" "}
        <Link href="/zh-tw/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>
          日本 eSIM 吃到飽
        </Link>{" "}
        頁面比較，並列出超過每日上限後的速度，以及一週用吃到飽或 20 GB 哪個比較便宜。沒有每日高速額度的方案（KDDI 5G，只有合理使用條款），2 到 30 天各天數的價格與 JTK10 折扣價，請看 <EnLink href="/guides/esim/japan-wireless-esim-review">Japan Wireless eSIM 方案{EN}</EnLink>。
      </>,
    ],
  },
  timing: {
    label: "開通時機",
    h2: "日本 eSIM 應該什麼時候安裝與開通？",
    lead: (
      <>
        <strong>出發前安裝，抵達後開通</strong>。但請確認您的業者以哪一個時間點起算，因為有的業者從安裝時就開始計算效期，而不是抵達時。如果用 3 天方案時弄錯，就會為在飛機上度過的一天付費。
      </>
    ),
    headers: ["業者", "效期何時開始計算", "因此安裝時機", "確認日期"],
    note: (
      <>
        每一列都是業者自己的說明，於 {v.specs} 確認；Klook 一列來自其 {v.klookDate} 的商品頁資訊。在 iPhone 上，從「設定」→「行動服務」→「加入 eSIM」安裝約需兩分鐘，請看 <EnLink href="/guides/esim/japan-esim-iphone">iPhone 支援機型與設定教學{EN} →</EnLink> Android 的選單請看 <Link href="/zh-tw/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>日本 eSIM 設定步驟</Link>。
      </>
    ),
  },
  phone: {
    label: "門號",
    h2: "該選僅限上網的 eSIM，還是附門號的？",
    paras: [
      <>
        幾乎所有旅客都選<strong>僅限上網</strong>即可：通訊軟體與 App 通話都透過行動數據使用，本頁的日本 eSIM 除了一個以外都僅限上網。Airalo、Simbye、eSIM Go 與 Klook 商品都沒有日本門號、簡訊或語音通話。
      </>,
      <>
        Sakura Mobile 另外的<strong>語音＋數據 eSIM</strong> 是取得日本門號的唯一方式，且有條件：須在日本當面完成身分驗證，之後才開始計算使用期間。如果只是需要接收驗證碼簡訊，有更便宜的做法：把原本國內的 SIM 留在另一個卡槽接收簡訊，其餘交給數據 eSIM。條款於 {v.specsAt} 確認。
      </>,
    ],
  },
  topUp: {
    label: "流量不夠時",
    h2: "日本 eSIM 可以加值嗎？",
    paras: [
      <>
        多數業者可以。Simbye 的固定容量方案可以加值，不必更換 eSIM。Airalo 可在 App 內購買額外方案加值，不需要新的 QR 碼。eSIM Go（Breeze）可在官網加值，Sakura Mobile 可在會員專區追加流量。Holafly 的方案是吃到飽，沒有需要加值的流量，但天數是固定的。
      </>,
      <>
        實際要注意的是，加值本身需要網路連線才能完成。請在前往山區或離島之前先買好額外流量，而不是之後；如果預計用量會接近上限，直接買大一級的方案，每 GB 價格幾乎都比在小方案上加值便宜。
      </>,
    ],
  },
  more: [
    <>
      要幫好幾個人買？<EnLink href="/guides/esim/japan-esim-family-group" accent>家庭用日本 eSIM{EN}</EnLink> 比較 4 支手機各買一張與共用一個熱點的價格。在本頁多數表格中排在第一的方案，在 <EnLink href="/guides/esim/simbye-japan-review" accent>Simbye 日本 eSIM 評價{EN}</EnLink> 介紹網路、熱點分享與設定方式。
    </>,
    <>
      也要去中國或韓國？→ <EnLink href="/guides/esim/japan-china-esim" accent>日本與中國 eSIM{EN}</EnLink> 比較兩段行程的價格，中國數據不需 VPN 也能使用；<EnLink href="/guides/esim/japan-korea-esim" accent>日本與韓國 eSIM{EN}</EnLink> 比較一張 eSIM 兩國通用與每國各買一張。
    </>,
  ],
  faq: [
    {
      q: "在日本需要多少行動數據？",
      a: `每天約 1 GB：3 天旅程 3 GB、1 週 7 GB、2 週 14 GB，就足夠地圖、通訊軟體、社群媒體與偶爾的視訊通話。只用地圖和通訊軟體的旅程約需一半；每天看 1～2 小時影片、用熱點分享給筆電或每天視訊會議，則需要每天 2–3 GB 或吃到飽方案。Sakura Mobile 自家指南以每天 1–3 GB 規劃，列出視訊通話每小時約 480 MB；Netflix 列出 HD 每小時最多 3 GB（兩者皆於 ${v.usageIso} 確認）。`,
    },
    {
      q: "在日本需要買吃到飽嗎？",
      a: `只有串流影片、用熱點分享給筆電或遠端工作，每天超過約 2 GB 時才需要。低於這個用量，10–20 GB 的固定容量方案不會降速，也比較便宜。日本的「吃到飽」方案沒有一個是全天高速不限量：Simbye 每天 2 GB 高速後 1 Mbps，Airalo 每天 3 GB 後 1 Mbps 直到 24 小時重置，Klook 商品每天 10 GB 後 128 kbps。業者條款於 ${v.specs} 確認；Klook 的數字來自其 ${v.klookDate} 的商品頁資訊。`,
    },
    {
      q: "該選僅限上網的 eSIM，還是附門號的？",
      a: `幾乎所有旅客都選僅限上網。Simbye、Airalo、eSIM Go 與 Klook 商品都僅限上網，沒有日本門號、簡訊或語音通話，通訊軟體與 App 通話透過行動數據使用。需要日本門號就選 Sakura Mobile 語音＋數據 eSIM，使用期間開始前須在日本當面完成身分驗證。條款於 ${v.specsAt} 確認。`,
    },
    {
      q: "日本有月租的 eSIM 嗎？",
      a: `對旅客來說，「月租」方案就是不綁約的 30 天旅遊 eSIM${v.simbyeMonth ? `，例如 Simbye 的 ${v.simbyeMonth}` : ""}。真正的月租合約是 Sakura Mobile 的居民方案：僅限上網 5 GB 每月 ¥2,728 起（30 GB ¥3,828），或附日本門號的語音＋數據 ¥3,278 起，另收開通費 ${v.activation}（含稅，於 ${v.usageIso} 確認）。`,
    },
    {
      q: "Klook eSIM 和 Simbye 比較，該選哪個方案？",
      a: `想在購買前看到價格並使用折扣碼（${v.code}，${v.percent}% 折扣），選 Simbye：提供 ${v.simbyeFixedRange} 固定容量方案，以及 ${v.simbyeUnlimitedDays} 天、每天 2 GB 高速的吃到飽方案。門票與交通已經放進 Klook 購物車，選 Klook 自家的日本 eSIM：500 MB 到 50 GB，另有每天 10 GB 高速、之後 128 kbps 的吃到飽，使用 SoftBank 5G（每日方案）或 IIJ（Docomo）4G LTE（總量方案）。兩者都僅限上網、可熱點分享。`,
    },
  ],
  related: [
    { href: "/guides/esim/japan-esim-10-days", title: "日本 eSIM 10 天：需要多少流量？（英文）" },
    { href: "/guides/esim/japan-esim-2-weeks", title: "日本 eSIM 2 週推薦：效期不會提早結束的方案（英文）" },
    { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
    { href: "/guides/esim/cheapest-esim-japan", title: "最便宜的日本 eSIM 2026：平價推薦（英文）" },
    { href: "/zh-tw/guides/esim/japan-esim-unlimited", title: "日本 eSIM 吃到飽推薦 2026：每天價格與實際降速門檻" },
    { href: "/guides/esim/japan-esim-iphone", title: "iPhone 用日本 eSIM：支援機型與設定方式（英文）" },
    { href: "/zh-tw/guides/esim/how-to-set-up-esim-japan", title: "日本 eSIM 設定教學 2026：購買、安裝、開通 5 步驟" },
  ],
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-tw/guides/esim/japan-esim-data-plans") } });

export default function ZhTwJapanEsimDataPlansPage({ updated }: { updated: PageUpdated }) {
  return <EsimDataPlansIntl locale="zh-tw" makeCopy={zhTw} updated={updated} />;
}
