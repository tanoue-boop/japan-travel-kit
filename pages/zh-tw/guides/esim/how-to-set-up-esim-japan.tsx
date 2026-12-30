import EsimSetupIntl, { type GuideLink, type SetupCopy, type SetupValues } from "../../../../components/EsimSetupIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Traditional Chinese (Taiwan) edition of /guides/esim/how-to-set-up-esim-japan (task jtk-20261230-TR02). The
 * same checklist, 5 steps, where-to-buy table, mistakes, device tables, fixes, FAQ and partner buttons as the
 * English page, in the same order; prices are the English page's (data/esim-prices.json) and its check dates.
 * Nothing added, no first-hand claims. Layout: components/EsimSetupIntl.tsx.
 * Screen labels from Apple's Taiwan help pages (support.apple.com/zh-tw/118669, 118227, 109037) and Pixel help in
 * 中文（繁體）, read 29 Dec 2026: 電信業者鎖定 / 沒有 SIM 卡限制, 偵測到行動方案 / 繼續 / 加入行動方案, 開啟旅遊 eSIM,
 * 行動服務 / 行動數據選項 / 數據漫遊, 開啟此號碼, 網路和網際網路 / SIM 卡 / 新增 SIM 卡 / 設定 eSIM, 關於手機 / SIM 卡狀態,
 * 漫遊, 行動數據. Labels not on those pages keep the English in brackets.
 * Title terms: 日本 eSIM 設定教學 / 安裝 (japan-wireless zt, supertaste, navitime zh-tw on 29 Dec 2026).
 * Klook ad id: spare list empty on 29 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const zhTw = (v: SetupValues, G: GuideLink): SetupCopy => ({
  title: "日本 eSIM 設定教學 2026：購買、安裝、開通 5 步驟",
  h1: "日本 eSIM 設定教學（2026）：從購買、安裝到開通的 5 個步驟",
  desc: "日本 eSIM 設定教學 5 步驟：出發前線上購買，連上 Wi-Fi 掃描 QR Code 安裝（約 2 分鐘），抵達後開啟數據漫遊即可上網。",
  crumbs: { best: "日本網卡推薦", current: "日本 eSIM 設定教學" },
  updated: (label) => `${label} 更新`,
  heroSubtitle: "出發前購買，連上 Wi-Fi 掃描 QR Code 安裝，抵達後啟用 eSIM 並開啟數據漫遊。",
  badges: ["iPhone 與 Android", "漫遊與 APN 問題排除"],
  shortAnswer: {
    label: "重點答案",
    text: `日本 eSIM 的取得方式：出發前線上購買，在家連上 Wi-Fi 掃描 QR Code 安裝（約 2 分鐘），抵達後啟用該 eSIM 並開啟它的數據漫遊（約 30 秒）。手機必須支援 eSIM（iPhone XS 及後續機型、Pixel 3a 及後續機型），且未受電信業者 SIM 卡限制（Apple、Google 與 Simbye 安裝說明，${v.setupDate}確認）。如果還沒購買，${
      v.s10 ? `Simbye 的 ${v.s10.name} 方案為 ${v.s10.price}，輸入折扣碼 ${v.code} 為 ${v.s10.withCode}。` : "在此比較的業者中，Simbye 的定價最低。"
    }`,
    simbyeCta: `查看 Simbye eSIM${v.simbyeFrom ? `（${v.simbyeFrom} 起）` : ""} →`,
    or: "或",
    klookCta: "查看 Klook eSIM 價格 →",
    airaloCta: "查看 Airalo eSIM →",
    best: "依需求挑選日本 eSIM",
    note: `以上為聯盟行銷連結。價格於 ${v.checked}確認。`,
  },
  intro: (
    <>
      <strong>
        日本 eSIM 的取得方式：出發前線上購買，在家連上 Wi-Fi 掃描 QR Code 安裝（Simbye 安裝說明為約 2 分鐘），抵達後只要為該 eSIM 開啟數據漫遊（約 30
        秒）。
      </strong>
      {v.weekRange
        ? `一週使用 3～10 GB 行動數據的費用約為 ${v.weekRange}：${v.week3} 到 ${v.week10}，價格於 ${v.checked}確認。`
        : v.from
          ? `日本上網方案 ${v.from} 起（價格於 ${v.checked}確認）。`
          : ""}
      手機需為支援 eSIM 的機型（iPhone XS 及後續機型、Pixel 3a 及後續機型）且未受電信業者 SIM 卡限制；iPhone 與 Android 皆適用下方的檢查清單與 5 個步驟。如果您已經在日本，取得日本
      eSIM 的方式也一樣：線上購買、透過 Wi-Fi 安裝，再啟用 eSIM 即可。
    </>
  ),
  last: "最後確認：",
  checklist: {
    label: "檢查清單",
    h2: "出發前如何準備日本 eSIM？",
    lead: "購買前確認兩件事（手機未受電信業者 SIM 卡限制、支援 eSIM），在家連上 Wi-Fi 安裝 eSIM，抵達當天再開啟兩個設定：啟用日本 eSIM，並開啟它的數據漫遊。",
    headers: ["確認項目", "iPhone", "Android（Google Pixel）", "時機"],
    rows: [
      {
        check: "重點答案",
        iphone: "未受電信業者 SIM 卡限制且支援 eSIM 的 iPhone → 出發前在家用 Wi-Fi 安裝 → 抵達後啟用 eSIM 並開啟數據漫遊",
        android: "有 EID 且未受電信業者 SIM 卡限制的手機 → 出發前在家用 Wi-Fi 安裝 → 抵達後啟用 eSIM 並開啟漫遊",
        when: "購買前確認 2 項，出發前安裝，抵達當天開啟 2 項設定",
      },
      {
        check: "1. 手機未受電信業者 SIM 卡限制",
        iphone: "設定 → 一般 → 關於本機：「電信業者鎖定」旁顯示「沒有 SIM 卡限制」",
        android: "請向您原本的電信業者確認手機是否已解鎖",
        when: "購買前",
      },
      {
        check: "2. 手機支援 eSIM",
        iphone: "iPhone XS、XS Max、XR 及以後機型；設定 → 一般 → 關於本機會顯示 EID 號碼",
        android: "設定 → 關於手機 → SIM 卡狀態會顯示「EID」（Pixel）",
        when: "購買前",
      },
      {
        check: "3. 在有 Wi-Fi 的地方安裝",
        iphone: "Apple：iPhone 必須連上 Wi-Fi 網路或個人熱點才能啟用 eSIM",
        android: "連上 Wi-Fi：設定 → 網路和網際網路 → SIM 卡 → 新增 SIM 卡",
        when: "出發前在家",
      },
      {
        check: "4. 為日本 eSIM 開啟數據漫遊",
        iphone: "設定 → 行動服務 → 日本 eSIM → 行動數據選項 → 開啟「數據漫遊」",
        android: "設定 → 網路和網際網路 → SIM 卡 → 日本 eSIM → 開啟「漫遊」",
        when: "抵達後",
      },
      {
        check: "5. 抵達當天開啟",
        iphone: "出現通知時點一下「開啟旅遊 eSIM」（iOS 26），或設定 → 行動服務 → 該 eSIM → 「開啟此號碼」",
        android: "設定 → 網路和網際網路 → SIM 卡 → 日本 eSIM → 使用 SIM 卡（Use SIM）",
        when: "抵達後",
      },
    ],
    sources: [
      "Apple：出國旅行時使用 eSIM（英文）",
      "Apple：在 iPhone 上設定 eSIM（英文）",
      "Apple：尋找 EID（英文）",
      "Apple：行動數據漫遊選項（英文）",
      "Google：尋找 Pixel 的 EID（英文）",
      "Google：行動網路設定（漫遊）（英文）",
    ],
  },
  ctaLeads: ["確認完清單，購買日本 eSIM：", "出發前線上購買："],
  steps: {
    label: "5 個步驟",
    h3: "iPhone 與 Android 的 eSIM 設定 5 步驟",
    lead: "步驟 1～3 在出發前於家中完成，步驟 4～5 在抵達後進行。Apple 要求啟用 eSIM 時連上 Wi-Fi 網路或個人熱點，因此請在家中連上 Wi-Fi 後安裝，不要等到入境大廳。",
    headers: ["步驟", "iPhone", "Android（Google Pixel）", "所需時間"],
    rows: [
      {
        step: "重點答案",
        iphone: "出發前線上購買 → 連上 Wi-Fi 掃描 QR Code 安裝 → 抵達後啟用 eSIM 並開啟數據漫遊",
        android: "同樣三個階段：購買、用 Wi-Fi 安裝，抵達後啟用 eSIM 並開啟漫遊",
        time: "在家約 2 分鐘，抵達後約 30 秒",
      },
      {
        step: "1. 確認手機後購買",
        iphone: "iPhone XS、XS Max、XR 及以後機型；設定 → 一般 → 關於本機的「電信業者鎖定」旁顯示「沒有 SIM 卡限制」。線上購買日本 eSIM，業者會透過電子郵件或 App 提供 QR Code",
        android: "Pixel 3a 及後續機型可同時使用實體 SIM 卡與 eSIM；手機是否鎖定請向原本的電信業者確認。線上購買日本 eSIM，業者會透過電子郵件或 App 提供 QR Code",
        time: "出發前任何一天",
      },
      {
        step: "2. 連上 Wi-Fi 安裝",
        iphone: "「相機」App → 掃描 QR Code → 點一下「偵測到行動方案」→「繼續」→「加入行動方案」（iOS 17.4 以上也可點業者提供的連結）",
        android: "設定 → 網路和網際網路 → SIM 卡 → 新增 SIM 卡 → 設定 eSIM，再依業者的步驟操作",
        time: "約 2 分鐘，需 Wi-Fi",
      },
      {
        step: "3. 命名後先保持關閉",
        iphone: "將 eSIM 的標籤設為「日本」或「旅遊」。出發前顯示「無服務」是正常的：eSIM 只會在日本連線",
        android: "同樣：抵達前先讓新的 eSIM 保持關閉",
        time: "—",
      },
      {
        step: "4. 抵達後啟用 eSIM",
        iphone: "出現通知時點一下「開啟旅遊 eSIM」，或設定 → 行動服務 → 日本 eSIM → 「開啟此號碼」",
        android: "設定 → 網路和網際網路 → SIM 卡 → 日本 eSIM → 開啟「使用 SIM 卡」（Use SIM）",
        time: "抵達後",
      },
      {
        step: "5. 開啟數據漫遊、指定行動數據線路",
        iphone: "只為日本 eSIM 開啟「數據漫遊」；設定 → 行動服務 → 行動數據 → 日本 eSIM",
        android: "為日本 eSIM 開啟「行動數據」與「漫遊」，並在「行動數據」選擇它",
        time: "約 30 秒",
      },
    ],
    sources: ["Apple：在 iPhone 上設定 eSIM（英文）", "Apple：出國旅行時使用 eSIM（英文）", "Google：在 Pixel 上使用雙 SIM 卡（英文）", "Simbye：安裝 eSIM（英文）"],
    timesNote: "（所需時間依 Simbye 說明）。",
    more: (
      <>
        iPhone 各步驟的畫面說明在 {G("/guides/esim/japan-esim-iphone", "iPhone 日本 eSIM")}（5 個步驟與無法使用時的檢查清單）；Galaxy 與 Pixel 的選單在{" "}
        {G("/guides/esim/japan-esim-android", "Android 日本 eSIM")}。
      </>
    ),
  },
  buy: {
    label: "購買",
    h2: "如何線上購買日本 eSIM？",
    paras: [
      <>
        依旅行天數與行動數據用量（天數與 GB）選擇方案，在業者網站或 App 付款後，業者會透過電子郵件或 App 提供 QR Code，無須等待實體商品寄送。請在出發前幾天、還能使用家裡
        Wi-Fi 時購買，這樣步驟 2 的安裝就能在家完成。
      </>,
      <>
        先確認兩件事：手機必須是支援 eSIM 的機型（iPhone 在設定 → 一般 → 關於本機會顯示 EID 號碼），且未受電信業者 SIM 卡限制（Apple 與 Google 支援頁面，{v.setupDate}
        確認）。旅程需要多少 GB 請看下方的天數表；各家業者的方案比較請看{G("/guides/esim/best-esim-japan", "日本網卡推薦")}。
      </>,
    ],
  },
  where: {
    label: "線上、機場或門市",
    h2: "日本 eSIM 在哪裡買？線上、機場與門市比較",
    lead: "建議出發前線上購買：三種管道中只有線上原則上販售 eSIM，且沒有營業時間限制。日本機場主要販售實體 SIM 卡與 Wi-Fi 分享器（羽田第 3 航廈有 1 台 24 小時 eSIM 自動販賣機），家電量販店的旅客 SIM 卡則是實體 nanoSIM。",
    headers: ["購買地點", "取得的商品", "是否提供日本門號", "價格", "營業時間"],
    rows: [
      {
        where: "出發前線上購買（建議）",
        get: "eSIM：業者透過電子郵件或 App 提供 QR Code，出發前在家用 Wi-Fi 安裝",
        number: "多數方案僅提供上網服務；Sakura Mobile 的語音通話＋上網 eSIM 附日本電話號碼（7 天 ¥10,340，含稅）",
        price: `3～10 GB 一週 ${v.weekRange ?? "—"}；吃到飽一週 ${v.weekUnl} 起`,
        hours: "隨時",
      },
      {
        where: "機場服務櫃檯與自動販賣機",
        get: "主要是實體 SIM 卡與 Wi-Fi 分享器；羽田第 3 航廈有 24 小時 eSIM 自動販賣機（eSIM GATE）",
        number: "僅限事先預訂：Sakura Mobile 語音通話＋上網 eSIM，需在其櫃檯核對身分證件",
        price: "AnyFone JAPAN SIM，7 天吃到飽 ¥7,150（含稅）",
        hours: "成田：33 處，多數櫃檯 07:00–21:00；羽田：10 處，SIM 自動販賣機 05:00–24:00",
      },
      {
        where: "家電量販店（Bic Camera、Kojima、Sofmap）",
        get: "Japan Travel SIM Unlimited for BIC SIM：au 網路的實體 nanoSIM，10、15 或 31 天",
        number: "沒有：僅提供上網服務，無法語音通話或收發簡訊",
        price: "售價由各通路自訂（開放定價）：IIJ 未公布固定價格",
        hours: "依門市營業時間；手機須未被 SIM 卡鎖定且可使用 nanoSIM",
      },
    ],
    checkedLine: `最後確認：${v.whereDate}（線上價格 ${v.checked}；機場資訊與 AnyFone ${v.airportDate}）`,
    sources: [
      "Simbye：日本 eSIM（英文）",
      "Sakura Mobile：預付 eSIM（英文）",
      "成田機場：SIM 卡與 Wi-Fi 租借（英文）",
      "羽田機場：手機租借（英文）",
      "AnyFone JAPAN SIM（英文）",
      "IIJ：Japan Travel SIM Unlimited for BIC SIM（英文）",
    ],
  },
  landed: [
    <>抵達時還沒有 eSIM？仍可線上購買，用機場 Wi-Fi 安裝，再從上面的步驟 3 繼續。</>,
    <>
      各航廈的櫃檯與營業時間整理在{G("/guides/esim/japan-airport-sim-cards", "成田機場 SIM 卡、羽田機場 SIM 卡")}。21:00 櫃檯結束營業後才抵達成田機場？{" "}
      {G("/guides/esim/japan-airport-sim-cards#after-9pm", "成田機場 SIM 卡")}一節列出仍在營業的地點。如果手機完全無法使用 eSIM，可改用實體 SIM 卡或
      {G("/guides/esim/pocket-wifi-vs-esim-japan", "Wi-Fi 分享器")}。
    </>,
  ],
  mistakes: {
    label: "常見錯誤",
    h2: "日本 eSIM 有訊號卻無法上網怎麼辦？",
    lead: "通常是因為日本 eSIM 的「數據漫遊」仍是關閉的：Simbye 的 iPhone 說明指出這是旅客最常漏掉的步驟。下方其他五個原因，各只要調整一個設定即可解決。",
    headers: ["錯誤", "解決方式"],
    rows: [
      {
        mistake: "日本 eSIM 的數據漫遊沒有開啟",
        fix: "只為該 eSIM 開啟「數據漫遊」。旅遊 eSIM 連上的日本網路，手機會視為漫遊；Simbye 表示其預付方案開啟此設定不會另外收費",
      },
      {
        mistake: "已安裝日本 eSIM，但尚未啟用",
        fix: "iPhone：設定 → 行動服務 → 該 eSIM → 「開啟此號碼」。Android：SIM 卡 → 該 eSIM → 使用 SIM 卡（Use SIM）",
      },
      {
        mistake: "行動數據仍透過原本的 SIM 卡",
        fix: "在 iPhone 或 Android 的「行動數據」選擇日本 eSIM，並關閉「允許切換行動數據」（Allow Cellular Data Switching）",
      },
      {
        mistake: "原本 SIM 卡的數據漫遊仍開著",
        fix: "在原本的門號上關閉：Apple 提醒，您平時使用的 eSIM 仍可能產生漫遊費用",
      },
      {
        mistake: "出發前就測試連線",
        fix: "eSIM 只會在日本連線，因此出發前顯示「無服務」是正常的。出發前安裝，抵達後再開啟",
      },
      {
        mistake: "可以上網但很慢或無法建立連線（APN）",
        fix: "多數日本 eSIM 會自動設定 APN；如果沒有，請輸入業者設定說明中的 APN（Sakura Mobile：plus.4g）",
      },
    ],
    sources: ["Simbye：在 iPhone 上安裝 eSIM（英文）", "Simbye：安裝 eSIM（英文）", "Apple：出國旅行時使用 eSIM（英文）"],
    tail: "更詳細的排除步驟在本頁下方。",
  },
  devices: {
    label: "支援機型",
    h2: "哪些裝置支援 eSIM？",
    lead: "eSIM 適用於 2018～2019 年以後推出的大多數手機與行動網路版平板。購買方案前請先在下方確認機型。任何裝置最快的確認方式是打開設定：如果看到「加入 eSIM」（Android 為 Add mobile plan）選項，就可以使用。",
    headers: ["機型", "eSIM 支援"],
    groups: [
      {
        label: "iPhone",
        rows: [
          { model: "iPhone XS / XR", esim: "✓（1 個 eSIM）" },
          { model: "iPhone 11 系列", esim: "✓（1 個 eSIM）" },
          { model: "iPhone 12 系列", esim: "✓（1 個 eSIM）" },
          { model: "iPhone 13 系列", esim: "✓（2 個 eSIM）" },
          { model: "iPhone 14 系列", esim: "✓（2 個 eSIM）" },
          { model: "iPhone 15 系列", esim: "✓（2 個 eSIM）" },
          { model: "iPhone 16 系列", esim: "✓（2 個 eSIM）" },
        ],
        note: "Apple 列出 iPhone XS、XS Max、XR 及以後機型。在中國大陸，只有 iPhone 18 Pro、18 Pro Max、iPhone Duo、iPhone 17e 與 iPhone Air 支援 eSIM（Apple 支援，2026年11月17日確認）。在美國販售的 iPhone 14 以後機型僅支援 eSIM。",
      },
      {
        label: "Android 手機",
        rows: [
          { model: "Samsung Galaxy S20 以後", esim: "✓" },
          { model: "Google Pixel 3 以後", esim: "✓" },
          { model: "Sony Xperia 10 III 以後", esim: "✓" },
          { model: "OnePlus 12 以後", esim: "✓" },
          { model: "Motorola Razr 系列", esim: "✓" },
        ],
        note: "向電信業者購買的手機可能被鎖定，出發前請確認手機已解鎖。",
      },
      {
        label: "iPad",
        rows: [
          { model: "iPad Pro（第 3 代以後，2018–）", esim: "✓ 支援" },
          { model: "iPad Air（第 3 代以後，2019–）", esim: "✓ 支援" },
          { model: "iPad mini（第 5 代以後，2019–）", esim: "✓ 支援" },
          { model: "iPad（第 7 代以後，2019–）", esim: "✓ 支援" },
          { model: "較舊的 iPad 機型（2019 年以前）", esim: "✗ 不支援" },
          { model: "Wi-Fi 版 iPad（所有機型）", esim: "✗ 不支援" },
        ],
        note: "只有 Wi-Fi + 行動網路版 iPad 才支援 eSIM。如果設定中沒有「行動服務」選單，就是 Wi-Fi 版。",
      },
      {
        label: "Android 平板",
        rows: [
          { model: "Samsung Galaxy Tab S9 / S9+ / S9 Ultra", esim: "✓ 支援" },
          { model: "Samsung Galaxy Tab S8 / S8+ / S8 Ultra", esim: "✓ 支援" },
          { model: "Samsung Galaxy Tab S7 FE（5G 版）", esim: "✓ 支援" },
          { model: "Google Pixel Tablet", esim: "✓ 支援" },
          { model: "Lenovo Tab P12 Pro", esim: "✓ 支援" },
          { model: "Galaxy Tab S6 及更早機型", esim: "✗ 不支援" },
        ],
        note: "Samsung 在「連接 → SIM 卡管理員」（Connections → SIM manager），Pixel 在「網路和網際網路 → SIM 卡」找新增 eSIM 的選項。",
      },
    ],
  },
  settings: {
    label: "iPhone 與 Android",
    h2: "iPhone 與 Android 的 eSIM 設定在哪裡？",
    paras: [
      <>
        iPhone 在<strong>設定 → 行動服務</strong>；Google Pixel 在<strong>設定 → 網路和網際網路 → SIM 卡</strong>；Samsung Galaxy 在
        <strong>設定 → 連接 → SIM 卡管理員（SIM manager）</strong>，數據漫遊在「連接 → 行動網路」（Mobile networks）（Apple、Google 與 Simbye，{v.setupDate}
        確認）。上方的 5 個步驟就是完整流程。
      </>,
      <>
        可同時使用兩個 eSIM 的 iPhone 機型、旅遊 eSIM 的數據漫遊開關等逐一畫面說明，請看{G("/guides/esim/japan-esim-iphone", "iPhone 日本 eSIM 設定步驟")}。Galaxy 與
        Pixel 的選單，以及哪些 Android 手機支援 eSIM，請看{G("/guides/esim/japan-esim-android", "Android 日本 eSIM：Galaxy 與 Pixel 步驟")}。行動網路版 iPad
        或 Android 平板流程相同，畫面說明在下方。
      </>,
    ],
  },
  ipad: {
    label: "iPad",
    h2: "如何在 iPad 上設定 eSIM？",
    lead: "流程與 iPhone 幾乎相同。裝了日本 eSIM 的行動網路版 iPad 很適合導航與翻譯：大螢幕更容易看車站地圖、用相機翻譯菜單，而且在免費 Wi-Fi 不穩定的新幹線上也能用 LTE 串流。",
    steps: [
      { title: "前往設定 → 行動服務", desc: "打開 iPad 的「設定」App。如果左側選單有「行動服務」，代表這台 iPad 支援 eSIM；如果沒有，就是 Wi-Fi 版，無法使用 eSIM。" },
      { title: "點一下「加入 eSIM」", desc: "選擇「加入 eSIM」（較舊的 iPadOS 為「加入行動方案」）。系統會提示您掃描 QR Code 或手動輸入資訊。" },
      { title: "點一下「使用 QR Code」（Use QR Code）", desc: "在選項中選擇使用 QR Code。iPad 的相機會開啟，準備掃描 eSIM 業者提供的 QR Code。" },
      { title: "掃描業者提供的 QR Code", desc: "在 eSIM 業者的 App、電子郵件或下載的 PDF 中打開 QR Code。將 iPad 對準，讓相機讀取，通常幾秒內即可掃描完成。" },
      { title: "命名為「日本」，抵達後再開啟", desc: "為新的 eSIM 取個名稱（例如「日本」）方便辨識。抵達日本前保持關閉，抵達後再開啟並選為行動方案。" },
    ],
  },
  tablet: {
    label: "Android 平板",
    h2: "如何在 Android 平板上設定 eSIM？",
    paras: [
      <>
        eSIM 與裝置綁定，因此平板需要自己的方案（或使用手機的個人熱點：各業者對熱點分享的規定寫法不同，
        {G("/guides/esim/japan-esim-business", "日本出差用 eSIM", { plain: true })}指南以筆電熱點分享為例比較）。在 <strong>Samsung Galaxy Tab</strong> 上，於設定 →
        連接 → SIM 卡管理員（SIM manager）新增並掃描 QR Code，抵達前保持關閉。<strong>Google Pixel Tablet</strong> 則使用設定 → 網路和網際網路 → SIM 卡。Galaxy
        與 Pixel 的畫面請看上方連結的 Android 指南。
      </>,
      <>
        向電信業者（T-Mobile、Verizon、EE 等）購買的平板可能被鎖定，無法使用日本 eSIM。直接向製造商或未鎖定機販售通路購買的平板，幾乎都能正常使用。手機也是由同樣兩個條件決定，購買前要確認的硬體與電信業者鎖定，請看
        {G("/guides/esim/does-esim-work-in-japan", "日本可以用 eSIM 嗎（網路、頻段與手機）")}。
      </>,
    ],
  },
  dual: {
    label: "雙 SIM 卡",
    h2: "原本的 SIM 卡可以和日本 eSIM 一起用嗎？",
    tips: [
      {
        title: "用日本行動數據上網，同時用原本門號接電話",
        desc: "在設定 → 行動服務中，將原本的 SIM 卡設為預設語音號碼（Default Voice Line），日本 eSIM 設為預設數據（Default Data）。電話會打到原本的門號，所有行動數據則透過日本 eSIM。Android 請在設定 → 網路和網際網路 → SIM 卡，將日本 eSIM 設為行動數據的偏好 SIM 卡。",
      },
      {
        title: "抵達後將行動數據切換到日本 eSIM",
        desc: "抵達後前往設定 → 行動服務 → 行動數據，選擇日本 eSIM，所有行動數據就會走當地網路。原本的 SIM 卡仍可通話與收發簡訊，但不會使用行動數據（避免漫遊費用）。",
      },
      {
        title: "關閉原本 SIM 卡的數據漫遊",
        desc: "保險起見，前往設定 → 行動服務 → [原本的 SIM 卡]，關閉「數據漫遊」。這樣可避免原本的 SIM 卡嘗試連線而意外產生漫遊費用。",
      },
    ],
  },
  activate: {
    label: "開通時機",
    h2: "日本 eSIM 什麼時候開啟？",
    paras: [
      <>
        飛機降落後再開啟，不要提前：eSIM 只會在日本連線。啟用 eSIM、開啟它的數據漫遊，並選為行動數據線路；Simbye 的說明為約 30 秒。Simbye 的使用天數從這時才開始計算，這也是抵達前先保持關閉的另一個原因。
      </>,
      <>
        如果想繼續用原本的 SIM 卡接聽電話與收簡訊，就讓它與日本 eSIM 同時開啟。將「行動數據」的預設設為日本 eSIM，所有網路流量就會使用日本方案。
      </>,
    ],
  },
  trouble: {
    label: "問題排除",
    h2: "eSIM 無法連線時，先試什麼？",
    items: [
      { title: "掃描後「eSIM 無法使用」", desc: "重新啟動手機。將手機完全重新開機，可排除多數 eSIM 設定錯誤，大部分 eSIM 設定問題都能因此解決。" },
      { title: "開通後「沒有訊號」", desc: "檢查 APN 設定。前往設定 → 行動服務 → 行動數據網路（Cellular Data Network），輸入業者設定說明中的 APN 資訊。" },
      { title: "「QR Code 掃不到」", desc: "手動輸入啟用碼。多數業者會在 QR Code 旁另外提供文字代碼，改用它即可。" },
      { title: "「手機顯示已鎖定」", desc: "您的裝置被電信業者鎖定。出發前請聯絡原本的電信業者申請解鎖，通常需要 24–48 小時。" },
    ],
  },
  fixLabel: "逐步解決",
  fixes: [
    {
      title: "解決 1：eSIM 尚未啟用",
      steps: [
        "打開 eSIM 業者的 App（Airalo、eSIM Go、Holafly 等）",
        "在 App 中找到日本方案，確認啟用狀態",
        "如果方案顯示已安裝但未啟用，點一下「啟用」",
        "開啟再關閉飛航模式，讓手機重新搜尋網路",
        "等待 30–60 秒，讓裝置連上網路",
      ],
    },
    {
      title: "解決 2：選錯行動數據線路（iPhone）",
      steps: [
        "打開設定 → 行動服務",
        "點一下畫面上方的「行動數據」",
        "從清單中選擇日本 eSIM",
        "確認已開啟「允許切換行動數據」（Allow Cellular Data Switching）",
        "回到主畫面測試連線",
      ],
    },
    {
      title: "解決 3：選錯行動數據線路（Android）",
      steps: [
        "打開設定 → 網路和網際網路 → SIM 卡",
        "將日本 eSIM 選為行動數據的偏好 SIM 卡",
        "必要時為該 SIM 卡開啟「行動數據」",
        "確認行動數據的偏好 SIM 卡設定正確",
        "如果變更沒有生效，請重新啟動手機",
      ],
    },
  ],
  apn: {
    label: "解決 4",
    h2: "解決 4：日本 eSIM 的 APN 設定是什麼？",
    lead: "主要的日本 eSIM 業者大多會在安裝時自動設定 APN。不過，如果無法上網而其他設定都正確，請手動確認 APN。各業者的設定如下：",
    headers: ["業者", "APN 設定"],
    providers: ["Airalo（主要為 SoftBank）", "eSIM Go（Docomo）", "Holafly（SoftBank）", "Sakura Mobile"],
    auto: "自動設定",
    iphone: (
      <>
        <strong>在 iPhone 上手動設定 APN：</strong>前往設定 → 行動服務 → 行動數據網路（Cellular Data Network）→ APN，輸入上表的 APN。除非業者另有說明，使用者名稱與密碼請留白。
      </>
    ),
    android: (
      <>
        <strong>在 Android 上手動設定 APN：</strong>前往設定 → 網路和網際網路 → SIM 卡 → [您的 eSIM] → 存取點名稱（Access Point Names）。點一下 + 圖示新增 APN，輸入業者提供的 APN 設定值。
      </>
    ),
  },
  locked: {
    label: "解決 5",
    h2: "解決 5：手機被電信業者鎖定怎麼辦？",
    lead: "如果 eSIM 已正確安裝並啟用，手機仍顯示「無服務」或「不支援 SIM 卡」，裝置可能被電信業者鎖定。也就是原本的電信業者限制這支手機只能使用自家的 SIM 卡。",
    steps: [
      {
        title: "確認手機是否被鎖定",
        desc: "iPhone：前往設定 → 一般 → 關於本機 → 電信業者鎖定，顯示「沒有 SIM 卡限制」就是未鎖定。Android：插入其他電信業者的 SIM 卡試試，可以使用就是未鎖定。",
      },
      { title: "向電信業者申請解鎖", desc: "出發前聯絡原本的電信業者。多數電信業者會為合約期滿的手機解鎖，處理時間可能需要 1–5 個工作天。" },
      {
        title: "替代方案：租用 Wi-Fi 分享器",
        desc: (
          <>
            如果來不及解鎖，在機場或飯店租用的{G("/guides/esim/pocket-wifi-vs-esim-japan", "Wi-Fi 分享器")}不受手機鎖定狀態影響。
          </>
        ),
      },
    ],
  },
  support: {
    label: "聯絡客服",
    h2: "還是無法使用？該聯絡誰？",
    lead: "如果以上方法都無效，請聯絡您的業者。多數問題是設定問題而非 eSIM 故障，客服可以重新發送 eSIM 安裝資訊，或為尚未連線使用的方案退款。",
    headers: ["業者", "客服管道"],
    channels: ["App 內 24 小時即時客服", "電子郵件客服", "即時客服", "英文電話客服"],
  },
  recommend: {
    label: "推薦",
    h2: "該選哪一家 eSIM？",
    lead: "了解 eSIM 的安裝方式後，接下來就是選擇業者。以下是我們推薦的日本 eSIM：",
    headers: ["適合", "業者", "說明"],
    bestFor: ["綜合推薦", "吃到飽", "高 CP 值", "長期停留"],
    from: (p) => `${p} 起`,
    dealCta: "查看方案 →",
    reviewCta: "看評價 →",
    more: (
      <>
        不知道怎麼選？{G("/guides/esim/best-esim-japan", "看完整比較 →")} 依旅行類型的價格，以及在機場買和出發前買的比較，請看{G("/guides/esim", "日本 eSIM 指南")}。
      </>
    ),
  },
  more: (
    <>
      如果手機無法使用 eSIM，{G("/guides/esim/japan-sim-card-vs-esim-2026", "日本 SIM 卡與 eSIM 比較")}指南說明實體 SIM 卡的選項。旅程較長的話，安裝前先確認使用天數：
      {G("/guides/esim/japan-esim-2-weeks", "日本 eSIM 2 週")}列出可完整使用 14 天的方案。
    </>
  ),
  faq: [
    {
      q: "如何取得日本 eSIM？",
      a: `出發前線上購買日本 eSIM，在家連上 Wi-Fi 掃描 QR Code 安裝，抵達後啟用 eSIM，並只為該 eSIM 開啟數據漫遊。Simbye 的安裝說明指出安裝約 2 分鐘、開啟約 30 秒${
        v.weekRange ? `，使用 3～10 GB 一週約 ${v.weekRange}（價格於 ${v.checked}確認）` : ""
      }。手機必須支援 eSIM（iPhone XS 及後續機型；要同時使用實體 SIM 卡與 eSIM 需 Pixel 3a 及後續機型），且未受電信業者 SIM 卡限制（Apple 與 Google 說明頁，${v.checklistDate}確認）。`,
    },
    {
      q: "日本 eSIM 該出發前買、在機場買，還是在門市買？",
      a: `出發前線上購買。成田機場（33 處販售點）與羽田機場（10 處販售點）主要販售實體 SIM 卡與 Wi-Fi 分享器，且有櫃檯營業時間；羽田第 3 航廈有 1 台 24 小時 eSIM 自動販賣機。在機場，AnyFone 的 JAPAN SIM 7 天吃到飽為 ¥7,150（${v.airportDate}確認）。Bic Camera、Kojima 與 Sofmap 販售 IIJ 的 Japan Travel SIM Unlimited，是僅提供上網服務的實體 nanoSIM，售價由各通路自訂（開放定價）（IIJ，${v.whereDate}確認）。如果抵達時還沒有 eSIM，仍可線上購買旅遊 eSIM，用機場 Wi-Fi 安裝。`,
    },
    {
      q: "使用日本 eSIM 需要開啟數據漫遊嗎？",
      a: "需要，但只開啟日本 eSIM 的數據漫遊。旅遊 eSIM 連上的日本網路，手機會視為漫遊，因此數據漫遊關閉時會有訊號卻無法上網；Simbye 表示其預付方案開啟此設定不會另外收費。原本 SIM 卡的數據漫遊請保持關閉：Apple 提醒，您平時使用的 eSIM 仍可能產生漫遊費用。",
    },
    {
      q: "日本 eSIM 該在出發前安裝，還是抵達後安裝？",
      a: "出發前在家連上 Wi-Fi 安裝：Apple 要求啟用 eSIM 時連上 Wi-Fi 網路或個人熱點。日本 eSIM 先保持關閉，抵達後再啟用並設為行動數據線路。請先確認業者的效期規定：少數方案是從安裝時開始計算天數，而非抵達時。",
    },
    {
      q: "我的手機可以用日本 eSIM 嗎？",
      a: `Apple 列出 iPhone XS、iPhone XS Max、iPhone XR 及以後機型；Google 表示 Pixel 3a 及後續機型可同時使用實體 SIM 卡與 eSIM（Pixel 7 以後若電信業者允許，可同時使用 2 個 eSIM）。手機也必須未受電信業者 SIM 卡限制：iPhone 在設定 → 一般 → 關於本機的「電信業者鎖定」旁會顯示「沒有 SIM 卡限制」（${v.setupDate}確認）。`,
    },
  ],
  related: [
    { en: "/guides/esim/best-esim-japan", title: "" },
    { en: "/guides/esim/japan-esim-iphone", title: "iPhone 日本 eSIM 推薦（2026）：設定與推薦業者" },
    { en: "/guides/esim/airalo-japan-review", title: "" },
    { en: "/guides/esim/pocket-wifi-vs-esim-japan", title: "日本 Wi-Fi 分享器 vs eSIM：該選哪一個？" },
    { en: "/guides/esim/best-esim-japan-reddit", title: "" },
  ],
  banner: {
    title: "準備好挑選日本 eSIM 了嗎？",
    desc: "Airalo、Holafly、eSIM Go 與 Sakura Mobile 的價格、網路與功能，一次比較。",
    cta: "查看 eSIM 完整比較 →",
  },
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-tw/guides/esim/how-to-set-up-esim-japan") } });

export default function ZhTwHowToSetUpEsimJapanPage({ updated }: { updated: PageUpdated }) {
  return <EsimSetupIntl locale="zh-tw" makeCopy={zhTw} updated={updated} />;
}
