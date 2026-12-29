import Link from "next/link";
import EsimPriceTrackerIntl, { CSV, linkCls, type TrackerCopy, type TrackerFigures } from "../../../../components/EsimPriceTrackerIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Traditional Chinese edition of /guides/esim/japan-esim-price-tracker (task jtk-20261216-TR03). Same
 * sections, tables, FAQ and buttons as the English page, in the same order; every price, date, GB and
 * day count is computed from data/esim-prices.json by components/EsimPriceTrackerIntl.tsx exactly as
 * the English page computes it. Nothing added, no first-hand claims.
 * Title term: 日本 eSIM 網卡價格 since R03 (17 Dec 2026; was 日本 eSIM 價格比較): GSC showed 日本esim 網卡
 * 價格 / cost / pricing landing on the English page, so title = H1 = og = breadcrumb lead with it.
 * Klook ad id: spare list empty on 15 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = "（英文）";

const zhTw = (f: TrackerFigures): TrackerCopy => {
  const intro1 = `日本 eSIM 網卡 1 週 3–10 GB 為 ${f.week3to10}，1 週吃到飽為 ${f.unl7}（截至 ${f.rechecked}）。`;
  const intro2 = `固定流量方案每 GB 價格從 ${f.perGbTop?.perGb ?? "—"} 起（${f.fixedCount} 個方案的中位數為 ${f.medianPerGb}），吃到飽方案以 7 天方案計算每天 ${f.unl7PerDay}。`;
  const intro3 = `可用 1 週以上的 10 GB 方案中，最便宜的是 ${
    f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan}（${f.cheap10.price}）` : "—"
  }。本頁收錄 ${f.providers} 家業者共 ${f.plans} 個方案，價格都取自各業者官網（Simbye、Sakura Mobile、Airalo、Holafly 於 ${f.rechecked} 重新確認，其他業者於 ${f.first} 確認）。`;
  const perDayAnswer = `在日本使用吃到飽行動數據，7 天方案每天 ${f.unl7PerDay}（中位數 ${f.perDay7Med}），30 天方案每天 ${f.perDay30Low} 起（中位數 ${f.perDay30Med}）；10 GB 方案用於 1 週行程，換算每天 ${f.cheap10?.perDay7 ?? "—"}。`;
  const speedNote =
    "多數吃到飽方案用完每天的高速流量後會降速：Sakura Mobile 每天 3 GB 方案超過 3 GB 後降為 200 Kbps，Klook 商品頁則寫明吃到飽方案每天 10 GB 以內為高速。";
  const airportAnswer = `在成田與羽田機場，AnyFone JAPAN 的機場門市販售 eSIM 方案 ${f.airport.esimFrom} 起，10 GB／20 天 ${f.airport.gb10}（含稅）；線上購買${
    f.cheap10 ? `時，${f.cheap10.provider} 的 10 GB 方案為 ${f.cheap10.price}` : "比較便宜"
  }。羽田機場第 3 航廈有 24 小時的 eSIM GATE 自動販賣機；Sakura Mobile 的旅遊 eSIM（${f.airport.sakuraEsimFrom} 起，含稅）事先訂購後可在機場領取櫃檯領取。`;
  const unlimitedAnswer = f.breakEvenGb
    ? `1 週用量超過約 ${f.breakEvenGb} GB 時才划算：7 天吃到飽方案的中位數是 ${f.day7MedUnl}，相當於以 10 GB 方案的每 GB 價格中位數 ${f.tenGbMedPerGb} 計算，購買 ${f.breakEvenGb} GB 的費用。`
    : `請比較 7 天吃到飽方案的中位數 ${f.day7MedUnl} 與 10 GB 方案的中位數 ${f.tenGbMedPrice}。`;
  const wifiAnswer = `1 到 2 人使用時，eSIM 比較便宜。Sakura Mobile 吃到飽 Wi-Fi 分享器 7 天每台 ${f.wifi7Yen}${f.wifi7Usd ? `（約 ${f.wifi7Usd}）` : ""}（含稅），7 天吃到飽 eSIM 的中位數則是每人 ${f.day7MedUnl}；3 人分攤時，分享器的每人費用比較低`;
  const answerShort = `每 GB 最低價格：${f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan}，每 GB ${f.perGbTop.perGb}` : "—"}。最便宜的 7 天吃到飽：${
    f.unl7Top ? `${f.unl7Top.names.join("、")} ${f.unl7Top.price}` : "—"
  }（${f.last} 確認）。`;

  return {
    title: "日本 eSIM 網卡價格 2026：每 GB 與每天比較",
    desc: `日本 eSIM 網卡價格：1 週 3–10 GB ${f.week3to10}，吃到飽 ${f.unl7}，每 GB ${f.perGbTop?.perGb ?? "—"} 起，附每天與 US$10 以下比較。`,
    datasetDesc: `${f.providers} 家業者共 ${f.plans} 個日本 eSIM 方案的價格，取自各業者的官方日本頁面；每個方案都列出流量、天數、原幣價格、美元換算、每 GB 美元價格、電信網路、熱點分享、電話號碼、確認日期與來源網址。`,
    keywords: ["日本 eSIM 網卡價格", "日本 eSIM 價格比較", "日本網卡", "eSIM 價格", "每 GB 價格"],
    crumbs: { best: "日本網卡推薦", current: "日本 eSIM 網卡價格 2026：每 GB 與每天比較" },
    eyebrow: `價格確認日期 ${f.first}–${f.last}`,
    heroSubtitle: `日本 eSIM 價格追蹤：${f.providers} 家業者、${f.plans} 個方案，每一筆都在業者官網的日本 eSIM 頁面確認，並附上確認日期與連結。`,
    badges: [`${f.providers} 家業者價格`, `${f.plans} 個方案`, "免費下載 CSV", "每天或每月重新確認"],
    intro: [intro1, intro2, intro3],
    navPara: (
      <>
        本頁只整理日本 eSIM 網卡的價格（每 GB、每天）。若要依電信網路、吃到飽的降速門檻、電話號碼與熱點分享挑選業者，或想知道 eSIM 怎麼買，請看{" "}
        <Link href="/zh-tw/guides/esim/best-esim-japan" className={linkCls}>日本 eSIM 推薦（7 款比較與購買 3 步驟）</Link>；各流量最便宜的方案與推薦，請看{" "}
        <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>最便宜的日本 eSIM{EN}</Link>；吃到飽方案的降速門檻，請看{" "}
        <Link href="/zh-tw/guides/esim/japan-esim-unlimited" className={linkCls}>日本 eSIM 吃到飽</Link>比較。
      </>
    ),
    trip: {
      label: "依旅遊天數",
      h2: "日本 eSIM 用 3、5、7、10 或 14 天要多少錢？",
      para: `1 週行程中，最便宜的 10 GB 方案是 ${f.trip7Fixed ? `${f.trip7Fixed.price}（${f.trip7Fixed.provider}）` : "—"}，最便宜的吃到飽方案是 ${
        f.trip7Unl ? `${f.trip7Unl.price}（${f.trip7Unl.provider}）` : "—"
      }；2 週則分別是 ${f.trip14Fixed} 與 ${f.trip14Unl}。只要方案天數不少於旅遊天數，就算適用於該行程，因此同一個天數較長的方案，可能同時是好幾種旅遊天數的最低價。`,
      headers: ["旅遊天數", "10 GB 以上最低價格", "吃到飽最低價格", "Simbye（10 GB／吃到飽）", "Sakura Mobile（每天 3 GB／吃到飽，含稅）", "Klook eSIM"],
      answerLabel: "結論",
      answer: `1 週：10 GB ${f.trip7Fixed?.price ?? "—"}，吃到飽 ${f.trip7Unl?.price ?? "—"}。${
        f.trip7Simbye ? `Simbye ${f.trip7Simbye.plan} 方案（${f.trip7Simbye.price}）可用於 ${f.trip7Simbye.days} 天以內的任何行程。` : ""
      }`,
      daysCell: (n) => `${n} 天`,
      sakuraByDate: "在 Sakura 官網選擇日期後顯示",
      about: (a, b) => `約 ${a}／${b}`,
      klookCell: "在 Klook 選擇天數與流量後顯示價格",
      note: `最後確認：${f.recheckedIso}（Simbye、Sakura Mobile、Airalo、Holafly；最低價格欄中的其他業者為 ${f.firstIso}）。最低價格欄包含天數不少於旅遊天數的 10 GB 以上固定流量方案與所有吃到飽方案，均為使用折扣碼前的定價。Sakura Mobile 的價格取自官方價目表（3 天與 5 天的價格要選擇日期後才會顯示）。Klook eSIM 要選擇天數與流量後才顯示價格，因此不列入排名。`,
      official: "官方頁面：",
      sakuraEsim: "Sakura Mobile 旅遊 eSIM",
      noteEnd: "；其他方案的來源連結在下方完整表格的各列。",
    },
    bookingLead: "決定好旅遊天數了嗎？出發前先設定好 eSIM。",
    disclosure: {
      label: "聯盟行銷聲明：",
      text: "透過下方 Simbye、Sakura Mobile 與 Klook 的按鈕購買時，我們會獲得分潤。分潤只影響按鈕上的文字，不影響價格排名：本頁每張表都依價格排列，其他業者則附上官網連結。「結論」列寫的是我們的整體推薦，與價格排名分開。",
      link: "完整聲明（英文）→",
    },
    matrix: {
      label: "依天數與流量",
      h2: "日本 eSIM 依流量大小要多少錢？",
      para: (
        <>
          1 週 3–10 GB 為 {f.week3to10}，1 週吃到飽為 {f.unl7}。下表每一格是該天數與流量方案的最低–最高價格；行程需要多少流量，請看{" "}
          <Link href="/zh-tw/guides/esim/japan-esim-data-plans" className={linkCls}>日本 eSIM 流量方案指南</Link>。
        </>
      ),
      first: "旅遊天數",
      days: ["3 天", "5 天", "7 天", "10 天", "14 天（14–15 天方案）", "30 天"],
      sizes: ["1–3 GB", "5 GB", "10 GB", "20 GB 以上", "吃到飽"],
      answer: `7 天：3–10 GB ${f.week3to10}，吃到飽 ${f.unl7}。10 天吃到飽：${f.unl10}。可用 1 週以上最便宜的 10 GB：${
        f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan}，${f.cheap10.price}` : "—"
      }。`,
      plans: (n) => `${n} 個方案`,
      note: `最後確認：${f.lastIso}（Simbye、eSIM Go、Airalo、Holafly、Sakura Mobile 每天確認；其他業者為 ${f.firstIso}）。只計入剛好是該天數的方案；販售 14 天方案的業者很少，因此 14 天這一列也包含 15 天方案。固定流量欄不含 Sakura Mobile 每天 3 GB 方案；吃到飽欄包含所有吃到飽方案，不論每天高速流量用完後的速度。均為使用折扣碼前的定價。`,
      official: "官方頁面：",
    },
    unit: {
      label: "每 GB 與每天",
      h2: "日本 eSIM 每 GB 要多少錢？",
      para: `在全部 ${f.plans} 個方案中，每 GB 價格最低的是 ${
        f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan}（每 GB ${f.perGbTop.perGb}）` : "—"
      }。下表業者中，每 GB 最低的是 ${f.unitPerGbTop ? `${f.unitPerGbTop.name}（${f.unitPerGbTop.perGb}，${f.unitPerGbTop.plan}）` : "—"}${
        f.unitUnlDayTop ? `，吃到飽方案每天價格最低的是 ${f.unitUnlDayTop.name}（${f.unitUnlDayTop.perDay}，${f.unitUnlDayTop.plan}）` : ""
      }。`,
      headers: ["業者", "每 GB 最低價格", "7 天吃到飽（每天）", "吃到飽每天最低價格", "最便宜的方案"],
      answer: `每 GB 最低：${f.unitPerGbTop ? `${f.unitPerGbTop.name}，${f.unitPerGbTop.perGb}（${f.unitPerGbTop.plan}）` : "—"}。吃到飽每天最低：${
        f.unitUnlDayTop ? `${f.unitUnlDayTop.name}，${f.unitUnlDayTop.perDay}（${f.unitUnlDayTop.plan}）` : "—"
      }。`,
      daily: "每日流量制方案，不計算每 GB 價格",
      unlimitedOnly: "只販售吃到飽方案",
      klookName: "Klook eSIM",
      klookSub: "選擇天數與流量後顯示價格",
      notShown: "未依方案顯示",
      shownOnKlook: "在 Klook 顯示",
      note: `最後確認：${f.lastIso}。每 GB 價格＝價格 ÷ GB；每天價格＝價格 ÷ 天數。Sakura Mobile 的每天 3 GB 方案沒有固定的總流量，因此不計算每 GB 價格。Klook eSIM 要選擇天數與流量後才顯示價格，因此不列入排名；其吃到飽方案每天 10 GB 以內為高速（商品頁於 ${f.klookSpecsDate} 確認）。`,
      official: "官方頁面：",
      klookTail: "，Klook eSIM 請點選該列的按鈕查看",
      end: "。",
    },
    perDay: {
      label: "每天",
      h2: "日本 eSIM 每天要多少錢？",
      para: `${perDayAnswer}多數吃到飽方案用完每天的高速流量後會降速：Sakura Mobile 每天 3 GB 方案超過 3 GB 後，到隔天前降為 200 Kbps；Klook 商品頁則寫明吃到飽方案每天 10 GB 以內為高速。`,
      headers: ["吃到飽方案天數", "每天最低價格", "每天價格中位數", "方案數"],
      answer: `吃到飽：7 天方案每天 ${f.unl7PerDay}（中位數 ${f.perDay7Med}）；30 天方案每天 ${f.perDay30Low} 起。天數越長的方案，每天價格越低。`,
      rows: ["3 天", "5 天", "7 天", "10 天", "14–15 天", "30 天"],
      note: `最後確認：${f.recheckedIso}（其他業者 ${f.firstIso}）。每天價格＝方案價格 ÷ 天數；販售 14 天方案的業者很少，因此 14–15 天這一列包含兩種天數。Sakura Mobile 每天流量用完後的速度取自`,
      sakuraPage: "其旅遊 eSIM 頁面",
      noteEnd: "；其他方案的來源連結在下方完整表格的各列。",
    },
    unlimited: {
      label: "吃到飽",
      h2: "在日本買吃到飽 eSIM 划算嗎？",
      body: (
        <>
          {unlimitedAnswer}相較之下，10 GB 方案從 {f.tenGbLow} 起。7 天吃到飽方案為 {f.unl7}（中位數 {f.day7MedUnl}，每天{" "}
          {f.day7MedUnlPerDay}）；Airalo 適用合理使用政策，Klook 商品頁則寫明吃到飽方案每天 10 GB 以內為高速。本頁追蹤所有方案的價格；哪些吃到飽方案每天用多少 GB
          後會降速、能否分享熱點，請看{" "}
          <Link href="/zh-tw/guides/esim/japan-esim-unlimited" className={linkCls}>日本 eSIM 吃到飽</Link>比較；
          <Link href="/guides/esim/japan-esim-10-days" className={linkCls}>日本 eSIM 10 天{EN}</Link>與{" "}
          <Link href="/guides/esim/japan-esim-2-weeks" className={linkCls}>日本 eSIM 2 週{EN}</Link>則在各自頁面逐一比較方案。Holafly
          只販售吃到飽方案，方案天數內每天可分享 1 GB 熱點；各天數價格、電信網路與限制請看{" "}
          <Link href="/guides/esim/holafly-japan-review" className={linkCls}>Holafly 日本評測{EN}</Link>。
        </>
      ),
    },
    monthly: {
      label: "1 個月",
      h2: "在日本買 1 個月的 eSIM 比較便宜嗎？",
      body: (
        <>
          每天價格確實較低；但以總額來說，要停留夠久才划算。30 天吃到飽方案的中位數是 {f.day30MedUnl}（每天 {f.day30MedUnlPerDay}），7 天則是{" "}
          {f.day7MedUnl}（每天 {f.day7MedUnlPerDay}），所以 1 到 2 週的行程，選擇與旅遊天數相符的方案比較便宜。這裡的 30 天方案都是只提供數據服務的旅遊方案；長期停留需要日本門號的合約，請看{" "}
          <Link href="/guides/esim/japan-sim-card-long-term-stay" className={linkCls}>長期停留 SIM 卡指南{EN}</Link>。哪個 7 天方案適合哪種用途、為何經常被推薦，整理在{" "}
          <Link href="/zh-tw/guides/esim/best-esim-japan-reddit" className={linkCls}>日本 eSIM Reddit 推薦整理</Link>。
        </>
      ),
    },
    wifi: {
      label: "其他選擇",
      h2: "在日本 eSIM 比 Wi-Fi 分享器便宜嗎？",
      before: `${wifiAnswer}（`,
      sakuraWifi: "Sakura Mobile Wi-Fi 分享器",
      after: (
        <>
          ，{f.sakuraCheckedIso} 確認）。其他租借業者的每天價格整理在{" "}
          <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" className={linkCls}>日本 Wi-Fi 分享器</Link>。
        </>
      ),
    },
    airport: {
      label: "機場",
      h2: "在日本機場哪裡可以買 eSIM？要多少錢？",
      answer: airportAnswer,
      headers: ["地點", "商品", "價格（含稅）"],
      answerRow: `在機場門市購買的 eSIM 從 ${f.airport.esimFrom} 起；線上購買 10 GB 為 ${
        f.cheap10 ? `${f.cheap10.price}（${f.cheap10.provider}）` : "更便宜"
      }。`,
      anyfoneWhere: "AnyFone JAPAN 機場門市（新千歲、成田、羽田、中部）",
      rows: [
        ["eSIM 或 SIM 卡：吃到飽 4 天，或 3 GB／10 天", f.airport.esimFrom],
        ["eSIM 或 SIM 卡：10 GB／20 天", f.airport.gb10],
        ["eSIM 或 SIM 卡：吃到飽 7 天（熱點分享 6 GB）", f.airport.unl7],
      ],
      haneda: ["羽田機場第 3 航廈 2 樓入境大廳", "eSIM GATE 自動販賣機，24 小時營運", "未標示"],
      sakura: ["Sakura Mobile 領取櫃檯（需事先訂購）", "旅遊 eSIM／旅遊 SIM 卡", `${f.airport.sakuraEsimFrom} 起／${f.airport.sakuraSimFrom} 起`],
      note: `最後確認：${f.sakuraCheckedIso}（羽田自動販賣機 ${f.hanedaCheckedIso}）。`,
      sources: "來源：",
      anyfoneList: "AnyFone JAPAN 價目表",
      sakuraEsim: "Sakura Mobile 旅遊 eSIM",
      and: "與",
      travelSim: "旅遊 SIM 卡",
      after: (
        <>
          。成田、羽田與關西機場各航廈的櫃檯、自動販賣機與營業時間，請看{" "}
          <Link href="/zh-tw/guides/esim/japan-airport-sim-cards" className={linkCls}>日本機場 SIM 卡</Link>。
        </>
      ),
    },
    summary: {
      header: `摘要 · 依下方資料計算 · ${f.last}`,
      labels: ["每 GB 最低價格", "最便宜的 7 天吃到飽", "最便宜的 7 天固定流量方案", "每 GB 價格中位數（所有固定流量方案）"],
      perGb: f.perGbTop ? `${f.perGbTop.provider}：每 GB ${f.perGbTop.perGb}（${f.perGbTop.plan}，${f.perGbTop.price}）` : "—",
      unl7: f.unl7Top ? `${f.unl7Top.names.join("、")}：${f.unl7Top.price}` : "—",
      fixed7: f.cheapest7Fixed ? `${f.cheapest7Fixed.provider} ${f.cheapest7Fixed.plan}：${f.cheapest7Fixed.price}` : "—",
    },
    full: {
      label: "依方案",
      h2: "日本 eSIM 各天數價格：7、15、30 天與吃到飽",
      para: (
        <>
          選擇旅遊天數後，可依任一欄排序。預設依價格排列，吃到飽檢視則依每天價格排列。吃到飽方案與每日流量制方案無法用總流量比較，因此每 GB
          價格留空。若想比較價格以外的條件再決定買哪一家，{" "}
          <Link href="/zh-tw/guides/esim/best-esim-japan" className={linkCls}>日本網卡推薦</Link>把電信網路、電話號碼與熱點分享和 7 天、15
          天價格並列比較。第一次購買嗎？從購買到啟用的 4 個步驟整理在{" "}
          <Link href="/zh-tw/guides/esim/how-to-set-up-esim-japan" className={linkCls}>日本 eSIM 設定教學</Link>。
        </>
      ),
      table: {
        views: { "7": "7 天", "15": "15 天", "30": "30 天", unlimited: "吃到飽", all: "全部方案" },
        provider: "業者",
        data: "流量",
        days: "天數",
        price: "價格（美元）",
        perDay: "每天美元",
        perGb: "每 GB 美元",
        network: "電信網路",
        checked: "確認日期",
        sortBy: (label) => `依${label}排序`,
        filter: "篩選方案",
        unlimited: "吃到飽",
        perDayCap: (gb) => `每天 ${gb} GB`,
        onSite: (orig) => `官網標價 ${orig}`,
      },
      note: `各列日期連到讀取價格的官方頁面。${
        f.nonUsd.length ? `${f.nonUsd.join("、")} 價格以 ${f.fxDate} 歐洲央行參考匯率（1 USD = ${f.fxRates}）換算為美元，業者官網上的價格寫在下方。` : ""
      }均為使用折扣碼前的定價；業者標示為特價的價格，會在備註中註明。`,
    },
    providers: {
      label: "依業者",
      h2: `已確認的 ${f.providersListed} 家日本 eSIM 業者`,
      headers: ["業者", "方案數", "每 GB 最低美元", "7 天吃到飽", "最便宜的方案", "電信網路", "熱點分享", "日本門號", "確認日期"],
      noPrice: "沒有記錄各方案價格",
      official: "官方網站",
      note: (
        <>
          依各業者每 GB 最低價格排列，只販售吃到飽方案的業者排在後面，依 7 天價格排列。空白表示確認的頁面沒有公開該資訊，我們不會以推測填寫。Airalo、Holafly、eSIM
          Go、Sakura Mobile、Simbye 的電信網路、熱點分享與電話號碼資訊於 {f.factsAuto}（Simbye 為 {f.factsSimbye}）確認，價格每天重新確認。{" "}
          <Link href="/zh-tw/guides/esim/airalo-japan-review" className={linkCls}>Airalo 日本 eSIM</Link>評測把 Airalo 的方案與相同天數、流量的
          Klook eSIM、Simbye、Sakura Mobile 並列，並列出 Airalo 日本頁面標示的電信網路。
        </>
      ),
    },
    method: {
      label: "方法",
      h2: "價格的收集方式",
      items: [
        "只收錄各業者在自家網站販售的日本單一國家方案。亞洲區域方案、轉售其他品牌的平台，以及 Mobal 的月繳語音＋數據方案（按月計費，不是固定天數）都不列入。Maya Mobile 的日本頁面販售的是全球吃到飽方案，因此加註後列入。",
        "Airalo、Holafly、eSIM Go、Sakura Mobile、Simbye 每天自動讀取一次，確認日期是最後一次成功讀取的日期。其他業者由人工確認，每月 1 日重新確認。",
        <>
          價格為官網顯示幣別的定價。美元換算使用 {f.fxDate} 的歐洲央行參考匯率（
          <a href={CSV.fxSource} target="_blank" rel="nofollow noopener noreferrer" className={linkCls}>
            來源
          </a>
          ）。
        </>,
        "每 GB 價格＝價格 ÷ GB，四捨五入至小數點後兩位。不做速度測試，也不寫使用心得：只收錄公開的價格與條款。",
      ],
    },
    dataSec: {
      label: "資料",
      h2: "下載與引用這份資料",
      para: (
        <>
          完整表格（每個方案的原始價格與幣別、美元換算與匯率、每 GB 價格、電信網路、熱點分享、電話號碼、確認日期與來源網址）提供免費 CSV 下載：
          <a href={CSV.path} className={linkCls} download>
            japan-esim-prices.csv
          </a>
          （{f.plans} 列）。您可以依{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={linkCls}>
            CC BY 4.0
          </a>{" "}
          授權重複使用，並附上本頁連結。
        </>
      ),
      citeLabel: "引用這份資料",
      cite: `Japan Travel Kit，「日本 eSIM 網卡價格 2026：每 GB 與每天比較」，https://www.japan-travel-kit.com/zh-tw/guides/esim/japan-esim-price-tracker（價格確認日期 ${f.first}–${f.last}）。`,
      short: `簡短版本：${answerShort}`,
    },
    updates: {
      label: "更新",
      h2: "最後確認日期與更新方式",
      lead: `最後確認：${f.last}。`,
      after: "若業者在兩次確認之間調整價格，以業者官網為準，本表的價格即不再是最新價格；每一列都附上日期與連結，方便您查看。",
      para2: (
        <>
          想依旅遊類型而非單純價格挑選，請看 <Link href="/zh-tw/guides/esim/best-esim-japan" className={linkCls}>日本網卡推薦</Link>；各流量的最低價格請看{" "}
          <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>最便宜的日本 eSIM{EN}</Link>；行程需要多少流量請看{" "}
          <Link href="/zh-tw/guides/esim/japan-esim-data-plans" className={linkCls}>日本 eSIM 流量方案指南</Link>；合理使用限制請看{" "}
          <Link href="/zh-tw/guides/esim/japan-esim-unlimited" className={linkCls}>日本 eSIM 吃到飽</Link>比較。想把論壇上的建議和這些價格對照，請看{" "}
          <Link href="/zh-tw/guides/esim/best-esim-japan-reddit" className={linkCls}>日本 eSIM Reddit 推薦</Link>。若要和成田、羽田或關西的{" "}
          <Link href="/zh-tw/guides/esim/japan-airport-sim-cards" className={linkCls}>日本機場 SIM 卡</Link>比較，該指南整理了各航廈的櫃檯、自動販賣機與營業時間。
        </>
      ),
    },
    faq: [
      { q: "日本 eSIM 網卡要多少錢？", a: `${intro1}${intro2}${intro3}` },
      { q: "日本 eSIM 每天要多少錢？", a: `${perDayAnswer}${speedNote}` },
      {
        q: "在日本買吃到飽 eSIM 划算嗎？",
        a: `${unlimitedAnswer}7 天吃到飽方案 ${f.unl7Lo} 起；Airalo 適用合理使用政策，Klook 商品頁則寫明吃到飽方案每天 10 GB 以內為高速。`,
      },
      { q: "在日本 eSIM 比 Wi-Fi 分享器便宜嗎？", a: `${wifiAnswer}（sakuramobile.jp，${f.sakuraCheckedIso}）。` },
      { q: "在日本機場哪裡可以買 eSIM？要多少錢？", a: `${airportAnswer}價格確認日期 ${f.sakuraChecked}。` },
    ],
    buy: { simbye: "查看 Simbye →", sakura: "查看 Sakura Mobile →", klook: "查看 Klook eSIM →", official: "官方網站" },
    sep: "",
    comma: "、",
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-tw/guides/esim/japan-esim-price-tracker") } });

export default function ZhTwJapanEsimPriceTrackerPage({ updated }: { updated: PageUpdated }) {
  return <EsimPriceTrackerIntl locale="zh-tw" makeCopy={zhTw} updated={updated} />;
}
