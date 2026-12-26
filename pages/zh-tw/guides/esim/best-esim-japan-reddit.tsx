import EsimRedditIntl, { inlineLink, type RedditCopy, type RedditFigures, type SourceLinks } from "../../../../components/EsimRedditIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Traditional Chinese (Taiwan / Hong Kong) edition of /guides/esim/best-esim-japan-reddit
 * (task jtk-20261220-TR02). Words only: the layout and every figure come from
 * components/EsimRedditIntl.tsx, computed as on the English page. The title leads with
 * "日本 eSIM 推薦 心得" (Taiwan / Hong Kong search wording); "Reddit 網友評價" and "比較" sit in
 * the title and body. Nothing is quoted from Reddit and no experience is added.
 */

const ROUTE = "/zh-tw/guides/esim/best-esim-japan-reddit";
const EN = "（英文）";
const P = "/zh-tw/guides/esim";

const make = (f: RedditFigures, s: SourceLinks): RedditCopy => {
  const unl = f.unlWord;
  const oneGbSentence = f.oneGb.map((x) => `${x.name} ${x.price}`).join("、");
  const oneAndUnl = (id: "airalo" | "holafly" | "esimgo" | "simbye") => {
    const o = f.oneGbAndUnlimited(id);
    const parts: string[] = [];
    if (o.gb) parts.push(`1 GB ${o.gb}`);
    if (o.unl) parts.push(`吃到飽 ${o.unl}（${o.unlDays}）`);
    return parts.length ? parts.join("、") : "請見下表";
  };
  const simbye7Text = f.simbye7 ? `${f.simbye7.name} ${f.simbye7.price}` : `${f.from("simbye")} 起`;
  const airalo7Text = f.airalo7 ? `${f.airalo7.name} ${f.airalo7.price}` : `${f.from("airalo")} 起`;
  const t14 = f.trips[1].allowance;
  const t7 = f.trips[0].allowance;
  const klookNet = "SoftBank 5G（按天方案）／IIJ（Docomo）4G LTE（總量方案）";
  const klookData = "500 MB～50 GB，另有按天方案與吃到飽方案（吃到飽：每天前 10 GB 高速，之後 128 kbps）";
  const klookPrice = "請至 Klook 查看";

  return {
    title: "日本 eSIM 推薦 心得 2026：Reddit 網友評價 8 家價格比較",
    h1: "日本 eSIM 推薦 心得 2026：Reddit 網友評價 8 家價格比較",
    desc: `日本 eSIM 推薦整理：Reddit 網友評價常提到的 Airalo、Holafly、eSIM Go，以官網價格比較。1 GB 價格：${oneGbSentence}。並比較吃到飽降速門檻。`,
    crumbs: { best: "日本 eSIM 推薦", current: "Reddit 網友評價" },
    itemList: { name: "依需求挑選日本 eSIM", description: "不同類型的旅程各該買哪一張日本 eSIM。" },
    eyebrow: (u) => `更新：${u}`,
    heroSubtitle: (
      <>
        Reddit 上討論日本 eSIM 的文章最常提到的三家是 Airalo（{oneAndUnl("airalo")}）、Holafly（{oneAndUnl("holafly")}
        ，只提供吃到飽）與 eSIM Go（{oneAndUnl("esimgo")}）。我們推薦的 Simbye 為 {oneAndUnl("simbye")}。以上皆為各業者官網價格，最後確認：
        {f.dates.prices}。
      </>
    ),
    badges: (u) => [`更新：${u}`, "以即時價格查證常見建議", "官網價格每日確認"],
    intro: [
      <>
        依 Reddit（r/JapanTravel、r/JapanTravelTips）上反覆出現的建議，日本 eSIM 怎麼選取決於用量：每天不到 1 GB，買小流量方案即可，例如{" "}
        <strong>Simbye</strong> {simbye7Text}，或 <strong>Saily</strong> 1 GB／7 天 {f.saily.gb1d7}；要看影片或分享熱點，就買吃到飽，7
        天方案{f.simbye7Unl ? ` ${f.simbye7Unl}（Simbye）` : "價格請見下表"}
        {f.airalo7Unl ? `或 ${f.airalo7Unl}（Airalo）` : ""}起。如果需要日本手機門號，提供號碼的是 <strong>Sakura Mobile</strong> 的 Voice + Data
        eSIM。所有價格皆為各業者官網的 7 天方案價格，最後確認：{f.dates.r02}。
      </>,
      <>
        <strong>Airalo</strong> {airalo7Text}，使用 SoftBank 網路；<strong>Klook eSIM</strong> 使用 SoftBank 5G 或 IIJ（Docomo）網路，如果行程的其他票券已在
        Klook 訂好，可以一起購買。以最便宜的 1 GB 方案比較，7 天與 15 天比較表最上方的三家僅提供上網服務的 eSIM 分別為 {oneGbSentence}（各業者官網價格，確認日：
        {f.dates.prices}）。
      </>,
      <>
        以目前價格來看，7 天吃到飽方案中最便宜的是{" "}
        <strong>{f.weekUnlimited ? `${f.weekUnlimited.provider} ${f.weekUnlimited.price}（${f.weekUnlimited.name}）` : "請見下表"}</strong>
        ，不論流量大小，最便宜的日本 eSIM 是{" "}
        <strong>{f.siteCheapest ? `${f.siteCheapest.provider} 的 ${f.siteCheapest.name} ${f.siteCheapest.price}` : "請見下表"}</strong>
        。<strong>eSIM Go</strong> {f.from("esimgo")} 起，<strong>Airalo</strong> {f.from("airalo")} 起；如果需要日本手機門號，本頁只有{" "}
        <strong>Sakura Mobile</strong> 提供。所有價格皆取自各業者官網，最後確認：{f.dates.prices}。
      </>,
    ],
    klookCta: "查看 Klook eSIM 價格 →",
    picks: {
      label: "Reddit 推薦查證",
      h2: "Reddit 網友推薦哪一張日本 eSIM？",
      intro: (
        <>
          沒有任何一家明顯勝出：下表是討論中反覆被提及的 8 家業者，要依每天用量選擇。
          {f.simbyeCheapestWeek
            ? `在有公布價格的業者中，Simbye 的 7 天價格最低，小流量方案與吃到飽方案${f.simbye7Unl ? `（${f.simbye7Unl}）` : ""}都是最低價。`
            : "在有公布價格的業者中，Simbye 的起價最低。"}
          「推薦理由」與「注意事項」都是各業者官網上寫明的方案條件，並非引用網友貼文。
        </>
      ),
      headers: ["業者", "推薦理由", "網路", "7 天價格", "吃到飽／每日上限", "注意事項"],
      rows: {
        simbye: {
          name: f.simbyeCheapestWeek ? "Simbye（我們的推薦）" : "Simbye",
          why: "本表中小流量方案與 7 天吃到飽都最便宜",
          cap: "吃到飽：每天 2 GB 高速，之後 1 Mbps",
          watch: "僅提供上網服務，沒有日本手機門號",
        },
        klook: {
          name: "Klook eSIM",
          why: "可與 Klook 的門票、周遊券及機場接送一併結帳",
          network: klookNet,
          cap: "吃到飽：每天 10 GB 高速，之後 128 kbps",
          watch: "價格依日期而異；僅提供上網服務",
        },
        japanwireless: {
          name: "Japan Wireless eSIM",
          why: "日本當地的多語言客服；5G 吃到飽方案沒有每日降速門檻",
          network: "KDDI（5G）；透過 IIJmio 使用 NTT Docomo 網路（4G）",
          price7: `${f.jw7Fixed ? `${f.jw7Fixed.price}（5G ${f.jw7Fixed.gb} GB）` : ""}${f.jw7 ? `；吃到飽 ${f.jw7}` : ""}`,
          cap: "5G 吃到飽：沒有每日上限（用量極高時適用公平使用政策）；熱點每天 1 GB",
          watch: "7 天吃到飽比 Simbye 或 Airalo 貴",
        },
        sakura: {
          name: "Sakura Mobile",
          why: "本表中唯一提供日本手機門號的業者（Voice + Data eSIM）",
          cap: "使用 au 網路的吃到飽；7 天方案熱點共 6 GB",
          watch: "只有 Voice + Data 方案附號碼；本表 7 天最貴",
        },
        airalo: {
          name: "Airalo",
          why: "知名度最高的 App；出發前即可安裝",
          cap: "吃到飽：每天 3 GB 高速，之後 1 Mbps",
          watch: "不是最便宜；僅提供上網服務",
        },
        ubigi: {
          name: "Ubigi",
          why: "可使用的網路包括 NTT Docomo；支援熱點分享",
          network: "KDDI、NTT Docomo、SoftBank",
          price7: `${f.ubigi.gb10d7}（10 GB）；吃到飽 ${f.ubigi.unl8}（8 天）`,
          cap: "吃到飽：每天 5 GB 高速，之後 2 Mbps",
          watch: "沒有 7 天吃到飽，最短為 8 天",
        },
        saily: {
          name: "Saily",
          why: "所有方案都支援熱點分享；吃到飽方案每天有 5 GB 高速流量",
          network: "KDDI、SoftBank",
          price7: `${f.saily.gb1d7}（1 GB）；吃到飽 ${f.saily.unl7}`,
          cap: "吃到飽：每天 5 GB 高速，之後最高 1 Mbps",
          watch: "僅提供上網服務；加購的電話號碼是美國號碼",
        },
        holafly: {
          name: "Holafly",
          why: "只提供吃到飽，不必留意剩餘流量",
          cap: "手機使用沒有每日上限；熱點每天 1 GB",
          watch: "熱點有上限；無法透過我們的連結購買",
        },
      },
      note: (
        <>
          最後確認：{f.dates.r02}。Saily 與 Ubigi 於當天在 {s.saily("saily.com/esim-japan")} 與{" "}
          {s.ubigi("cellulardata.ubigi.com/esim-japan")} 確認；Simbye、Airalo、Sakura Mobile 與 Holafly 取自每日價格確認時各業者的日本方案頁（
          {f.dates.prices}：{s.join(["simbye", "airalo", "sakura", "holafly"])}）；Japan Wireless eSIM 取自{" "}
          {s.jw("japan-wireless.com/esim/choosePlan")}（{f.dates.jw}）。Airalo 與 Simbye 的吃到飽降速規則：{f.dates.speed}。Klook：網路與上限取自其商品頁（
          {f.dates.klook}）；Klook 價格依日期而異，因此不列出。Reddit 貼文無法自動讀取，因此本頁不引用任何貼文。
        </>
      ),
      simbyeCta: `取得 Simbye 日本 eSIM${f.simbye7 ? `（${f.simbye7.price} 起）` : ""} →`,
      jwCta: "查看 Japan Wireless eSIM 方案 →",
    },
    week: {
      label: "比較",
      h2: "7 天或 15 天的日本旅行，哪一張 eSIM 最適合？",
      intro: (
        <>
          {f.simbyeCheapestWeek
            ? "Simbye：五家之中 7 天價格最低，小流量方案與吃到飽都是。"
            : "五家之中 Simbye 的起價最低。"}
          需要日本手機門號請改選 Sakura Mobile；行程的其他票券已在 Klook 購買的話，可選 Klook eSIM。
        </>
      ),
      headers: ["eSIM", "網路", "7 天", "15 天", "日本手機門號", "熱點分享", "選擇理由", "購買"],
      rows: {
        simbye: {
          label: f.simbyeCheapestWeek ? "我們的推薦：Simbye" : "Simbye",
          why: f.simbyeCheapestWeek ? "本表中 Simbye 的 7 天方案價格最低，小流量與吃到飽方案都是" : "起價低；僅提供上網服務",
          buy: "取得 Simbye →",
          phone: "無（僅提供上網服務）",
          tethering: "可以，所有日本方案都支援熱點分享",
        },
        airalo: { label: "Airalo", why: "App 安裝簡單；不是最便宜", buy: "取得 Airalo →", phone: "無（僅提供上網服務）", tethering: "可以（視裝置而定）" },
        esimgo: {
          label: "eSIM Go（Breeze）",
          why: "起價低；網路包含 Docomo",
          buy: "取得 eSIM Go →",
          phone: "無（僅提供上網服務）",
          tethering: "可以，不另收費",
        },
        holafly: {
          label: "Holafly",
          why: "只提供吃到飽；熱點每天上限 1 GB",
          buy: "改選 Airalo 吃到飽 →",
          phone: "無（僅提供上網服務）",
          tethering: "每天上限 1 GB",
        },
        sakura: {
          label: "Sakura Mobile",
          why: "大流量；本表唯一提供日本手機門號方案的業者",
          buy: "取得 Sakura Mobile →",
          phone: "僅 Voice + Data 方案",
          tethering: "可以，額度依方案天數而定",
        },
      },
      klook: {
        name: "Klook eSIM",
        network: klookNet,
        phone: "無（僅提供上網服務）",
        tethering: "支援",
        why: "可與 Klook 的門票、交通票一併結帳",
        buy: "查看 Klook eSIM →",
        priceUnknown: klookPrice,
      },
      note: (
        <>
          最後確認：{f.dates.prices}。價格為各業者剛好 7 天或 15 天的最便宜固定流量方案與吃到飽方案，取自各業者的日本方案頁：{s.shortlist}
          號碼與熱點分享條件取自同一批網站（{f.dates.spec}；Simbye 為 {f.dates.simbyeSpec}）。Klook eSIM：網路、熱點分享與號碼取自其
          {s.klook("商品頁")}（{f.dates.klook}）；Klook 價格依日期而異，因此不列出。
        </>
      ),
      simbyeCta: `取得 Simbye 日本 eSIM（${f.from("simbye")} 起）→`,
    },
    bookingLead: "抵達日本當下就能上網",
    truly: {
      label: "仔細看吃到飽",
      h2: "哪一張日本 eSIM 是真正的吃到飽？",
      intro: (
        <>
          Japan Wireless eSIM 的 5G 吃到飽{f.jw7 ? `（7 天 ${f.jw7}）` : ""}與 Holafly 都寫明手機使用沒有每日上限，但兩者的熱點分享都限制每天 1
          GB。本表其他吃到飽方案都會在每日高速流量用完後降速，額度從 10 GB（Klook）、5 GB（Saily、Ubigi）到 2 GB（Simbye）不等。
        </>
      ),
      headers: ["吃到飽方案", "每天高速流量", "之後", "熱點分享", "7 天"],
      rows: {
        japanwireless: {
          name: "Japan Wireless eSIM（5G 吃到飽）",
          daily: "沒有每日降速門檻；僅在用量極高時適用公平使用政策",
          after: "—",
          hotspot: "每天 1 GB 高速",
        },
        holafly: { name: "Holafly", daily: "未載明每日上限", after: "—", hotspot: "每天 1 GB" },
        sakura: { name: "Sakura Mobile（吃到飽，au）", daily: "未載明每日上限", after: "—", hotspot: "7 天方案共 6 GB" },
        klook: { name: "Klook eSIM", daily: "每天 10 GB", after: "128 kbps", hotspot: "可以" },
        saily: { name: "Saily", daily: "每天 5 GB", after: "最高 1 Mbps", hotspot: "可以" },
        ubigi: { name: "Ubigi", daily: "每天 5 GB", after: "2 Mbps", hotspot: "可以", week: `${f.ubigi.unl8}（8 天）` },
        airalo: { name: "Airalo", daily: "每天 3 GB", after: "1 Mbps", hotspot: "視裝置與網路而定" },
        simbye: { name: "Simbye", daily: "每天 2 GB", after: "1 Mbps", hotspot: "可以" },
      },
      note: (
        <>
          最後確認：{f.dates.r02}（Saily、Ubigi）、{f.dates.jw}（Japan Wireless）、{f.dates.speed}（Airalo、Simbye 降速規則）、
          {f.dates.prices}（Holafly、Sakura Mobile、Airalo 與 Simbye 價格），Klook 商品頁 {f.dates.klook}。官網：{s.jw("Japan Wireless")}、
          {s.src("holafly")}、{s.src("sakura")}、{s.saily("Saily")}、{s.src("airalo")}、{s.src("simbye")}。Ubigi 的規則載於其
          {s.ubigiRule("8 天吃到飽方案頁")}（{f.dates.r02}）。所有吃到飽方案依天數比較，請參考
          {inlineLink(`${P}/japan-esim-unlimited`, "日本 eSIM 吃到飽比較")}。
        </>
      ),
    },
    phone: {
      label: "電話號碼",
      h2: "需要日本手機門號嗎？",
      body: (
        <>
          通常不需要。僅提供上網服務的 eSIM 就能使用地圖、查電車、傳訊息與 App 通話，原本的手機門號也可以留在另一張 SIM 卡上繼續使用；上述 8 家業者之中，只有 Sakura Mobile
          以 Voice + Data eSIM 提供日本手機門號。如果餐廳、診所或房東會打電話或傳簡訊給您，就需要日本手機門號；Saily 加購的號碼是美國號碼，Japan Wireless eSIM
          則標示只能透過 App 通話，無法收發簡訊。詳情與價格：{inlineLink(`${P}/sakura-mobile-review`, "Sakura Mobile 評價")}。
        </>
      ),
    },
    klookVsAiralo: {
      label: "直接比較",
      h2: "日本 eSIM：Klook eSIM 與 Airalo 比較",
      body: (
        <>
          如果門票、周遊券或機場接送已經在 Klook 購買，可選擇 Klook eSIM；如果想用獨立的 App 管理，就選擇 Airalo。Airalo 提供
          {f.airalo7 ? ` ${f.airalo7.name} ${f.airalo7.price}` : ` ${f.from("airalo")} 起的方案`}
          {f.airalo7Unl ? `，7 天吃到飽 ${f.airalo7Unl}` : ""}，使用 SoftBank 網路，每天 3 GB 後降速至 1 Mbps；Klook 的按天方案使用 SoftBank 5G、總量方案使用
          IIJ（Docomo）網路，吃到飽每天 10 GB 後降至 128 kbps，價格依日期而異。兩者都僅提供上網服務。Airalo 的完整方案請參考
          {inlineLink("/zh-tw/guides/esim/airalo-japan-review", "Airalo 日本 eSIM 評價")}
          。
        </>
      ),
    },
    problems: {
      label: "常見問題",
      h2: "日本 eSIM 常見問題與預防方法",
      intro: "多數問題出在三件事：流量太少、行程沿線的網路訊號弱，以及太晚安裝。下表每個解決方法都是付款前就能確認的方案條件。",
      headers: ["問題", "原因", "預防方法"],
      rows: [
        {
          problem: "旅途中流量用完",
          cause: `最低流量方案的流量很少：${f.simbye7 ? `Simbye 7 天最小方案為 ${f.simbye7.size}` : "入門方案從 1 GB 起"}${f.esimgo7 ? `，eSIM Go 為 ${f.esimgo7.size}` : ""}。`,
          fix: "地圖、電車與訊息大約每天預估 1 GB；選擇流量高一級的方案，如果要分享熱點或看串流則買吃到飽。",
        },
        {
          problem: "「吃到飽」會降速",
          cause: "吃到飽方案設有每日高速上限或公平使用政策：Klook 每天 10 GB 後降至 128 kbps；eSIM Go 的 Unlimited Essential 在每日額度後降速；Airalo 適用公平使用政策。",
          fix: "看方案頁上的每日高速流量數字，而不是「吃到飽」三個字。",
        },
        {
          problem: "熱點無法分享",
          cause: "Holafly 的熱點分享每天上限 1 GB；Sakura Mobile 的吃到飽方案整個方案期間共用一個熱點流量額度（7 天 6 GB、15 天 15 GB）。",
          fix: "如果要與筆電或同行旅伴分享網路，請選每個日本方案都標示支援熱點分享的業者：Simbye，或不另收費的 eSIM Go。",
        },
        {
          problem: "離開市區後訊號變弱",
          cause: "每家 eSIM 業者都是轉售 Docomo、au（KDDI）或 SoftBank 的網路；Airalo 與 Holafly 以 SoftBank 為主，SoftBank 在都市最強。",
          fix: "行程經過鄉間的話，選寫明 Docomo 的方案：Simbye、eSIM Go、Sakura Mobile 的每天 3 GB 方案，或 Klook 的 IIJ（Docomo）總量方案。",
        },
        {
          problem: "無法安裝，或手機無法使用 eSIM",
          cause: "安裝需要網路連線，而且如果手機仍被原電信業者鎖定，可能無法新增第二個 eSIM。",
          fix: "出發前在家用 Wi-Fi 安裝，先將該線路關閉，抵達後再開啟（並開啟數據漫遊）。",
        },
      ],
      note: (
        <>
          最後確認：{f.dates.prices}（方案流量）；上限、熱點分享與網路條件取自 {s.src("holafly")}、{s.src("sakura")}、{s.src("esimgo")}、{s.src("simbye")}{" "}
          與 {s.src("airalo")}（{f.dates.spec}～{f.dates.simbyeSpec}）及 Klook 商品頁（{f.dates.klook}）。設定步驟：
          {inlineLink("/guides/esim/how-to-set-up-esim-japan", "日本 eSIM 設定方法")}
          {EN}。
        </>
      ),
    },
    readIt: {
      label: "自行閱讀討論串",
      h2: "可以在哪裡自行閱讀 Reddit 討論串？",
      body: (
        <>
          在日本旅遊相關的 subreddit 中，依熱門程度排序閱讀即可。本頁不引用任何留言，也不計算票數；本頁將常見的日本 eSIM 建議與目前價格並列比較，請參考
          {inlineLink("#claim-check", "下方")}。以下搜尋會在 Reddit 開啟：
        </>
      ),
      searches: [
        "r/JapanTravelTips：熱門 eSIM 討論串",
        "r/JapanTravel：熱門 eSIM 討論串",
        "r/JapanTravel：WiFi 分享器還是 eSIM",
        "r/eSIM：日本相關討論串",
      ],
    },
    drift: {
      label: "價格會變動",
      h2: "為什麼舊的 eSIM 建議在價格上可能已經不對？",
      paras: [
        "論壇上的建議在方案改價後仍會留在網路上，而舊留言裡的價格很少被修改。根據討論串中的任何價格做決定之前，請先對照業者官網確認。",
        <>
          因此本頁不重新替各業者排名，排名請參考我們的{inlineLink(`${P}/best-esim-japan`, "日本 eSIM 完整比較")}。本頁挑出四項常見的日本 eSIM
          建議，逐一與每天重新確認的最新價格對照：仍然適用的建議標示為適用，價格已變動的則列出差距。
        </>,
      ],
    },
    asked: {
      label: "常見提問",
      h2: "大家實際會問的問題",
      items: [
        {
          q: "日本 eSIM 推薦哪一家？",
          a: (
            <>
              我們推薦 Simbye，{f.from("simbye")} 起，僅提供上網服務。eSIM Go {f.from("esimgo")} 起；Airalo {f.from("airalo")} 起，以 SoftBank
              為主要網路，可用自家 App 安裝。需要日本手機門號的話，本頁只有 Sakura Mobile 提供。本頁整理的是 Reddit 網友評價；以同樣流量（10 GB／7 天、吃到飽／10
              天）並列網路、吃到飽降速門檻、熱點分享與電話號碼的 7 家方案比較，請參考
              {inlineLink(`${P}/best-esim-japan`, "日本 eSIM 推薦：依價格與網路比較")}。
            </>
          ),
        },
        {
          q: "去日本需要 eSIM 嗎？",
          a: (
            <>
              您需要某種上網方式，而 eSIM 是最省事的選擇：日本除了車站與連鎖店之外，公共 Wi-Fi 並不穩定，而 IC 卡加值、餐廳候位 App、電車轉乘、Visit Japan Web
              等旅途中的許多事都需要連網。WiFi 分享器或實體 SIM 卡也可以；eSIM 的差別只在於能在出發前安裝、抵達後啟用。
            </>
          ),
        },
        {
          q: "日本可以用 eSIM 嗎？",
          a: (
            <>
              可以。日本三大電信業者 Docomo、SoftBank 與 KDDI（au）都提供旅遊 eSIM 使用的行動網路，本頁列出的業者，都是轉售其中一家電信業者的網路。能否使用取決於您的手機，而不是日本：判斷方法請參考
              {inlineLink("/guides/esim/does-esim-work-in-japan", "日本能用 eSIM 嗎")}
              {EN}。如果手機不支援，或需要日本手機門號，
              {inlineLink("/guides/esim/japan-sim-card-vs-esim-2026", "日本 eSIM 與 SIM 卡比較")}
              {EN}列出實體 SIM 卡與月租方案的價格。
            </>
          ),
        },
        {
          q: "Airalo 和 Holafly 哪個比較好？",
          a: (
            <>
              以目前價格，對多數人來說是 Airalo：它提供 {f.from("airalo")} 起的小流量方案，Holafly 只提供吃到飽，而且 Airalo 最便宜的吃到飽方案（
              {f.unlFrom("airalo")}）比 Holafly（{f.unlFrom("holafly")}）便宜。Holafly 唯一明確的優點是不必留意剩餘流量，但熱點分享每天上限 1 GB，Airalo
              沒有這個限制。完整比較：{inlineLink("/guides/esim/airalo-vs-holafly-japan", "日本 Airalo 與 Holafly 比較")}
              {EN}。
            </>
          ),
        },
        {
          q: "日本旅行兩週需要多少流量？",
          a: (
            <>
              如果用地圖、電車、訊息與偶爾看影片，大約每天 1 GB，也就是約 14 GB；如果要分享熱點給筆電或看串流，預估用量要加倍。以目前價格，能滿足 14
              天用量的最便宜方案是{t14 ? ` ${t14.provider} 的 ${t14.name} ${t14.price}` : "下表所列方案"}。我們的
              {inlineLink("/guides/esim/japan-esim-2-weeks", "日本 eSIM 兩週指南")}
              {EN}有更詳細的計算。
            </>
          ),
        },
      ],
    },
    networks: {
      label: "網路",
      h2: "日本 eSIM 用哪個網路最好：Docomo、SoftBank 還是 KDDI？",
      intro: (
        <>
          行程會離開市區就選 Docomo；在都市裡三家都很強。日本有三家全國性電信業者，旅遊 eSIM 沒有自己的網路，本頁每家業者都是轉售其中一到兩家。所以「選哪張
          eSIM」和「選哪個網路」不是同一個問題，價格差很多的兩張 eSIM，在同一班電車上的網路表現也可能完全相同。以下各項都是業者官網的說明，確認日：{f.dates.spec}。
        </>
      ),
      cards: [
        {
          carrier: "Docomo",
          what: "市區以外的涵蓋範圍最廣，所以行程經過鄉間時應選這個網路。",
          who: [
            "eSIM Go／Breeze：breezesim.com 的日本頁面所列可使用的網路包括 NTT Docomo。",
            "Sakura Mobile：每天 3 GB 的數據方案使用 Docomo 網路。",
            "Klook 日本 eSIM：商品頁寫明總量方案使用 IIJ（Docomo）4G LTE。",
          ],
        },
        {
          carrier: "SoftBank",
          what: "在都市與主要觀光路線上很強；多數價格較低的旅遊 eSIM 都使用這個網路。",
          who: [
            `Airalo：airalo.com 將 SoftBank 列為 Moshi Moshi Japan 方案的主要網路，另有兩家未具名的網路（確認日：${f.dates.airaloNet}）。`,
            "Holafly：日本頁面寫明 KDDI／SoftBank。",
            "Klook 日本 eSIM：商品頁寫明按天方案使用 SoftBank 5G。",
          ],
        },
        {
          carrier: "KDDI（au）",
          what: "第三家全國性電信業者，Sakura Mobile 的吃到飽方案使用這個網路。",
          who: ["Sakura Mobile：吃到飽 eSIM 標示為 au 的 5G。", "Holafly：依其日本頁面為 KDDI／SoftBank。"],
        },
      ],
      footnote:
        "需要說清楚的一點：在真正偏遠的山區或小島，三家網路的訊號都會變弱。Docomo 的優勢確實存在，但只是程度上的差別，各家的訊號涵蓋地圖並沒有根本不同。",
    },
    trips: {
      label: "依旅遊天數",
      h2: "7 天、14 天、30 天各該買哪個 eSIM 方案？",
      intro: (
        <>
          {t7 ? `一週的話，能滿足用量的最便宜方案是 ${t7.provider} 的 ${t7.name} ${t7.price}；` : ""}
          實際費用取決於選擇哪個方案。地圖、電車、訊息與偶爾看影片，預估<strong>每天約 1 GB</strong>；看串流或分享熱點給筆電則加倍。右側兩欄列出全站能滿足各天數需求的最便宜方案，
          {f.dates.prices}取自各業者官網。
        </>
      ),
      headers: ["旅遊天數", "適合的行程", "預估流量", "能滿足用量的最便宜方案", "最便宜的吃到飽"],
      rows: [
        { label: "7 天", use: "一週、一到兩個城市：地圖、電車、訊息、拍一些照片。" },
        { label: "14 天", use: "兩週、多個城市：多數行程的天數。" },
        { label: "30 天", use: "一個月或長期停留：看每 GB 價格購買，或考慮吃到飽。" },
      ],
      note: (
        <>
          最後確認：{f.dates.prices}，比較對象為 Simbye、Airalo、eSIM Go、Holafly 與 Sakura Mobile（官網：{s.src("simbye", "simbye.com")}、
          {s.src("airalo", "airalo.com")}、{s.src("esimgo", "breezesim.com")}、{s.src("holafly", "holafly.com")}、{s.src("sakura", "sakuramobile.jp")}
          ）。「預估流量」是每天約 1 GB 的估算原則。
        </>
      ),
      after: [
        <>
          看這張表的兩個重點。效期比旅程長的方案，常常比剛好符合天數的方案便宜：30 天方案常比同流量的 7 天方案便宜，因此請比較價格購買，不必只找天數剛好的方案。另外，只有實際用量遠高於表中預估流量時，吃到飽才划算：7
          天旅程的固定流量方案與吃到飽之間的價差，大約是兩張電車票的錢，只有要分享熱點或看串流時才值得多付。
        </>,
        <>
          請在出發前購買，不要到機場才買。在家用自己的 Wi-Fi 安裝 eSIM，先保持關閉，抵達後再開啟。安裝方法請參考
          {inlineLink("/guides/esim/how-to-set-up-esim-japan", "eSIM 設定步驟")}
          {EN}，14 天的計算請參考{inlineLink("/guides/esim/japan-esim-2-weeks", "兩週指南")}
          {EN}。
        </>,
      ],
      klookBox: (
        <>
          <strong>另一個購買管道：</strong>Klook 也提供自家的日本 eSIM，商品名稱為「eSIM Japan | Softbank 5G / IIJ (Docomo) 4G LTE」。商品頁寫明 {klookData}，使用{" "}
          {klookNet}，支援熱點分享、沒有電話號碼，提供的流量級距與上表相同（商品頁確認日：{f.dates.klook}）。本頁不列出其價格，因為 Klook
          價格依日期而異，未經確認的數字不會刊登。
        </>
      ),
    },
    choose: {
      label: "怎麼選",
      h2: "您需要吃到飽、電話號碼或熱點分享嗎？",
      intro: `幾乎所有日本 eSIM 的選擇都取決於三個問題。表中內容皆為各業者官網或說明中心的說明，確認日：${f.dates.spec}；這裡不列價格，因為差別在於方案條件。`,
      headers: ["業者", "是否有吃到飽", "熱點分享", "日本手機門號"],
      rows: {
        airalo: { provider: "Airalo", unlimited: "有，3～30 天", tethering: "在裝置與網路允許的範圍內可分享熱點（Airalo 說明中心）", phone: "無，僅提供上網服務" },
        holafly: { provider: "Holafly", unlimited: "只提供吃到飽", tethering: "熱點分享每天 1 GB；總量依方案天數增加", phone: "無，日本頁面寫明沒有當地電話號碼" },
        esimgo: { provider: "eSIM Go（Breeze）", unlimited: "有，1～15 天", tethering: "所有日本方案都標示支援熱點分享，不另收費", phone: "無：「不含簡訊與語音通話，僅提供上網服務。」" },
        sakura: { provider: "Sakura Mobile", unlimited: "有，3～30 天", tethering: "熱點額度依方案天數而定", phone: "僅 Voice + Data eSIM 附日本手機門號與國內通話" },
        simbye: { provider: "Simbye", unlimited: "有，7～30 天", tethering: "可以，所有日本方案都支援熱點分享", phone: "無（僅提供上網服務）" },
        klook: { provider: "Klook 日本 eSIM", unlimited: klookData, tethering: "支援", phone: "無，僅提供上網服務" },
      },
      paras: [
        <>
          <strong>吃到飽還是固定流量？</strong>一般旅遊用量買固定流量比較便宜，而且「吃到飽」方案沒有一個是完全不限速的：Holafly 限制熱點分享，eSIM Go 的 Unlimited
          Essential 在每日高速流量後降速，Airalo 適用公平使用政策，Sakura Mobile 則依方案天數限制熱點分享流量。買吃到飽是為了不必留意剩餘流量，而不是期待不降速。
        </>,
        <>
          <strong>需要電話號碼嗎？</strong>只有在會收到日本簡訊、或需要有人打電話給您時才需要，例如餐廳確認訂位、診所、房東。本頁業者中，只有 Sakura Mobile 提供附日本手機門號與國內通話分鐘數的
          Voice + Data eSIM；其他業者（包括 Klook）都僅提供上網服務，原本的手機門號可留在另一張 SIM 卡上繼續使用。
        </>,
        <>
          <strong>會分享熱點嗎？</strong>如果筆電或同行者要共用網路，熱點條件比標示價格更重要，請先確認 Holafly 每天 1 GB 的分享上限。
        </>,
        <>
          本頁是把常見建議與價格對照。所有吃到飽方案的價格與每日上限請參考{inlineLink(`${P}/japan-esim-unlimited`, "日本 eSIM 吃到飽")}比較；各流量的最低價請參考
          {inlineLink("/guides/esim/cheapest-esim-japan", "日本最便宜 eSIM")}
          {EN}排名；多人共用一個連線，請參考{inlineLink(`${P}/best-pocket-wifi-japan`, "日本 WiFi 分享器指南")}。
        </>,
      ],
    },
    device: {
      label: "付款前",
      h2: "確認手機支援 eSIM、而且未被電信業者鎖定",
      intro: "兩個條件都能在一分鐘內確認，任一項不符合，本頁其他內容都派不上用場。請在付款前確認，而不是到了入境大廳才確認。",
      steps: [
        {
          title: "手機是否支援 eSIM？",
          desc: (
            <>
              iPhone 請開啟「設定」→「一般」→「關於本機」並滑到頁面最下方：如果有 <strong>EID</strong> 欄位，就代表手機有 eSIM 硬體。iPhone XS（2018
              年）以後的所有機型都有，但在中國大陸購買的 iPhone 出廠時沒有 eSIM。Android 手機的 EID 也在「關於手機」畫面中。
            </>
          ),
        },
        {
          title: "手機是否已解除電信業者鎖定？",
          desc: "如果手機仍被原電信業者鎖定，可能無法新增第二個 eSIM，這需要聯絡您的電信業者處理，eSIM 業者無法代為處理，所以請在出發前確認，不要到了入境大廳才處理。美國市場的 iPhone 14 以後機型只支援 eSIM，出廠時就未被鎖定，不需要另外處理。",
        },
      ],
      after: (
        <>
          兩項確認的完整說明與畫面：{inlineLink("/guides/esim/does-esim-work-in-japan", "日本能用 eSIM 嗎")}
          {EN}；如果您帶的是 iPhone，請參考{inlineLink("/guides/esim/japan-esim-iphone", "iPhone 專用版")}
          {EN}。
        </>
      ),
    },
    airalo: {
      label: "簡單的預設選擇",
      h2: "Reddit 網友評價中，Airalo 在日本好用嗎？",
      paras: [
        <>
          想要簡單的預設選擇，Airalo 是不錯的選擇，但不是最便宜：以官網價格，{f.airalo7 ? `${f.airalo7.name} ${f.airalo7.price}` : ""}
          {f.simbye7 ? `，Simbye 的 ${f.simbye7.name} 則為 ${f.simbye7.price}` : ""}（確認日：{f.dates.prices}）。吃到飽方案每天 3 GB 後降速至 1
          Mbps。在日本使用時，可以在出發前透過自家 App 安裝、抵達後開啟，日本頁面將 SoftBank 列為主要網路。入門方案為 {f.fromLabel("airalo")}
          ，雖然已不是最便宜，仍然容易入手。
        </>,
        <>
          需要注意的限制：Airalo 僅提供上網服務，沒有語音通話，也沒有日本手機門號。需要當地號碼的話，Sakura Mobile 的 Voice + Data eSIM 有提供，請參考我們的
          {inlineLink(`${P}/sakura-mobile-review`, "Sakura Mobile 評價")}。
        </>,
      ],
      cta: "取得 Airalo 日本 eSIM →",
    },
    holafly: {
      label: "吃到飽",
      h2: "要吃到飽：Holafly",
      paras: [
        "Holafly 只提供吃到飽方案，這正是它的特色：價格固定，行程再滿也不必留意剩餘流量。",
        <>
          價格變動的地方：Holafly 已不是日本吃到飽方案中最便宜的選擇。它的入門吃到飽方案為 {f.unlFrom("holafly")}，eSIM Go 為 {f.unlFrom("esimgo")}，Airalo 為{" "}
          {f.unlFrom("airalo")}。另外也請確認熱點每天 1 GB 的上限，如果打算與筆電或同行旅伴分享網路，這一點最重要。Holafly 在日本使用的 SoftBank 網路，在市區以外的訊號也略遜於
          Docomo。
        </>,
      ],
      cta: "取得 Airalo 吃到飽 eSIM →",
      note: (
        <>
          Holafly 無法透過我們的連結購買，我們建議改用 Airalo。方案條件的詳細說明請參考我們的
          {inlineLink("/guides/esim/holafly-japan-review", "Holafly 日本評價")}
          {EN}。
        </>
      ),
    },
    esimgo: {
      label: "最划算的選擇",
      h2: "最划算的選擇：eSIM Go",
      paras: [
        <>
          eSIM Go（以 Breeze 品牌向一般消費者銷售）的入門方案為 {f.fromLabel("esimgo")}，比 Airalo 便宜，breezesim.com 的日本頁面所列可使用的網路包括 NTT Docomo（確認日：
          {f.dates.spec}），也就是市區以外涵蓋範圍最廣的網路。
        </>,
        "1～2 週、主要用地圖與訊息的旅程，入門價格低，又使用 Docomo 網路，就是選它的理由。需要日本手機門號或停留一個月以上，請改看 Sakura Mobile。",
      ],
      cta: "取得 eSIM Go 日本方案 →",
    },
    simbye: {
      label: "我們的推薦",
      h2: "為什麼我們推薦 Simbye？",
      body: (
        <>
          推薦理由來自價格比較的結果：入門方案為 {f.fromLabel("simbye")}，低於 eSIM Go 的 {f.fromLabel("esimgo")}，價格資料所列的可用網路包括{" "}
          {f.network("simbye").split(", ").join("、")}。僅提供上網服務，沒有日本手機門號。{inlineLink("/guides/esim/simbye-japan-review", "Simbye 詳細介紹")}
          {EN} →
        </>
      ),
      offer: {
        label: "Simbye 折扣：",
        text: "使用折扣碼 {code}，所有 eSIM 方案可立即享有 {percent}% 折扣：{plan} 定價 {list}，使用折扣碼後 {price}。",
        cta: "取得 Simbye eSIM →",
      },
    },
    claims: {
      label: "建議查證",
      h2: "四項常見建議的查證",
      items: [
        {
          q: "建議：出發前先買 Airalo。現在仍適合作為預設首選嗎？",
          a: `是，但要修正一點。Airalo 以 SoftBank 為主要網路，可從自家 iOS App 安裝。不過它不是便宜的選擇：Airalo ${f.from("airalo")} 起，eSIM Go ${f.from("esimgo")} 起，Simbye ${f.from("simbye")} 起。選擇 Airalo 的理由是 App 與客服，而不是價格。`,
        },
        {
          q: "建議：吃到飽就選 Holafly。價格還值得嗎？",
          a: `以價格來說不值得。Holafly 最便宜的吃到飽方案為 ${f.unlFrom("holafly")}，Airalo 為 ${f.unlFrom("airalo")}，eSIM Go 為 ${f.unlFrom("esimgo")}。熱點分享也限制每天 1 GB，如果要分享熱點，這一點很重要。`,
        },
        {
          q: "建議：吃到飽就是不限量。細則怎麼寫？",
          a: "沒有硬性上限，但沒有任何一家業者提供完全不限量、全程高速的上網方案。Holafly 限制熱點每天 1 GB。eSIM Go 的吃到飽方案為「Unlimited Essential」，每日高速流量用完後降速。Airalo 適用公平使用政策。Sakura Mobile 在手機上吃到飽，但熱點依方案天數限制。請查看您所購買方案的詳細條款，而不是「吃到飽」三個字。",
        },
        {
          q: "建議：去鄉下就選 Docomo。網路選擇重要嗎？",
          a: "這個建議的方向是對的。Docomo 在鄉間涵蓋最廣，eSIM Go 與 Sakura Mobile 都使用 Docomo 網路。Holafly 使用 SoftBank／KDDI，Airalo 以 SoftBank 為主要網路（另有兩家日本頁面未具名的網路），在都市與主要觀光路線上表現很好。在真正偏遠的山區或小島，不論向哪家購買，訊號都會變弱。",
        },
      ],
    },
    verdict: {
      label: "結論",
      h2: "我們的結論",
      paras: [
        <>
          只需要數據的日本旅程，<strong>我們推薦 Simbye</strong>，{f.from("simbye")} 起。<strong>Airalo</strong> 仍是可靠、容易安裝的預設選擇，只是不是最便宜。
        </>,
        <>
          差別在於特殊情況，另外有一項建議需要更新。預算有限或短期旅行的人，{f.from("esimgo")} 起的 eSIM Go 很難被比下去。停留超過一個月或需要日本手機門號的人，請看 Sakura
          Mobile。如果看到「吃到飽首選 Holafly」的說法，下單前請先確認價格：現在 Airalo 與 eSIM Go 的吃到飽都比較便宜。
        </>,
        <>
          不論選哪一家，<strong>都請在出發前購買</strong>：eSIM 可以在家用自己的 Wi-Fi 安裝，在機場服務櫃檯購買則可能要排隊，營業時間也必須配合您的航班。
        </>,
        "如果行程的其他部分（門票、周遊券、機場接送）已在 Klook 購買，在同一筆訂單中加購 eSIM，是抵達時最快上網的方法。它的商品頁提供的流量級距與上述業者相同，只是沒有經過確認的價格可供排名。",
      ],
      airaloCta: "取得 Airalo 日本 eSIM →",
    },
    compare: {
      label: "比較",
      h2: "五個選項並列比較",
      headers: ["業者", "起價", "流量", "網路", "評語"],
      rows: {
        airalo: { price: `${f.from("airalo")} 起`, data: `1～20 GB，另有${unl}`, verdict: "簡單的預設選擇；不是最便宜" },
        holafly: { price: `${f.from("holafly")} 起`, data: "只提供吃到飽", verdict: "已不是最便宜的吃到飽" },
        esimgo: { price: `${f.from("esimgo")} 起`, data: `1～100 GB，另有${unl}`, verdict: "起價低於 Airalo 與 Holafly" },
        sakura: { price: `${f.from("sakura")} 起`, data: `9～90 GB，另有${unl}`, verdict: "適合長期停留或需要日本手機門號" },
        simbye: { price: `${f.from("simbye")} 起`, data: `1～50 GB，另有${unl}`, verdict: "我們的推薦；本比較中起價最低" },
      },
      klook: {
        name: "Klook 日本 eSIM",
        data: klookData,
        network: klookNet,
        verdict: "未排名：Klook 價格依日期而異。",
        open: "查看 →",
        priceUnknown: klookPrice,
      },
      note: `價格為各業者最便宜的方案，${f.dates.prices}取自各業者官網。Klook 這一列不列價格，因為 Klook 價格依所選日期與方案而異，所以不與其他業者排名。其流量級距與網路是商品頁本身的說明，確認日：${f.dates.klook}。`,
    },
    faq: {
      heading: "常見問題",
      items: [
        {
          q: "Reddit 網友推薦哪一張日本 eSIM？",
          a: `Reddit 沒有官方排名。日本 eSIM 討論串中反覆出現的建議是：用量少就買小流量方案，要看影片或分享熱點就買吃到飽，需要日本手機門號才選 Sakura Mobile。以各業者官網的 7 天價格比較（確認日：${f.dates.r02}），Simbye 的小流量與吃到飽方案都最便宜：${f.simbye7 ? `${f.simbye7.name} ${f.simbye7.price}` : `${f.from("simbye")} 起`}${f.simbye7Unl ? `，7 天吃到飽 ${f.simbye7Unl}` : ""}。Saily 1 GB／7 天 ${f.saily.gb1d7}，Airalo${f.airalo7 ? ` ${f.airalo7.name} ${f.airalo7.price}` : ` ${f.from("airalo")} 起`}，Japan Wireless eSIM${f.jw7 ? ` 5G 吃到飽 7 天 ${f.jw7}` : ""}。`,
        },
        {
          q: "日本 eSIM 選 Klook eSIM 還是 Airalo？",
          a: `行程的其他部分已在 Klook 購買就選 Klook eSIM；想用獨立 App 就選 Airalo。Klook 的按天方案使用 SoftBank 5G、總量方案使用 IIJ（Docomo）網路，吃到飽每天 10 GB 後降至 128 kbps（商品頁確認日：${f.dates.klook}），價格依日期而異。Airalo 提供${f.airalo7 ? ` ${f.airalo7.name} ${f.airalo7.price}` : ` ${f.from("airalo")} 起的方案`}，使用 SoftBank 網路，吃到飽每天 3 GB 後降速至 1 Mbps。兩者都僅提供上網服務。`,
        },
        {
          q: "日本 eSIM 用哪個網路最好？",
          a: `行程會離開市區就選 Docomo：鄉間涵蓋範圍最廣。SoftBank 與 au（KDDI）在都市與主要觀光路線上很強。Simbye、eSIM Go、Sakura Mobile 的每天 3 GB 方案與 Klook 的總量方案都寫明 Docomo；Airalo 將 SoftBank 列為主要網路，Holafly 為 KDDI／SoftBank（各業者官網，確認日：${f.dates.spec}～${f.dates.airaloNet}）。`,
        },
        {
          q: "哪一張日本 eSIM 是真正的吃到飽？",
          a: `Japan Wireless eSIM 的 5G 吃到飽與 Holafly 都寫明手機使用沒有每日上限，但兩者的熱點分享都限制每天 1 GB。其他方案在每日高速流量用完後降速：Klook 為 10 GB，Saily 與 Ubigi 為 5 GB，Airalo 為 3 GB，Simbye 為 2 GB（各業者條款，確認日：${f.dates.speed}～${f.dates.r02}）。地圖、電車與訊息大約每天 1 GB 就夠，所以多數旅程不需要吃到飽。`,
        },
        {
          q: "去日本旅行需要日本手機門號嗎？",
          a: "通常不需要：僅提供上網服務的 eSIM 就能使用地圖、查電車、傳訊息與 App 通話，原本的手機門號可留在另一張 SIM 卡上繼續使用。只有在餐廳、診所或房東會打電話或傳簡訊給您時才需要日本手機門號。本頁業者中，只有 Sakura Mobile 以 Voice + Data eSIM 提供。",
        },
      ],
    },
    related: [
      { href: `${P}/best-esim-japan`, title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
      { href: "/zh-tw/guides/esim/airalo-japan-review", title: "Airalo 日本 eSIM 評價 2026：方案費用、網路與設定" },
      { href: "/guides/esim/cheapest-esim-japan", title: `日本最便宜 eSIM 2026：省錢推薦${EN}` },
      { href: "/guides/esim/airalo-vs-holafly-japan", title: `日本 Airalo 與 Holafly 比較：哪個比較好？${EN}` },
      { href: "/guides/esim/japan-esim-2-weeks", title: `日本 eSIM 兩週：需要多少流量${EN}` },
      { href: "/guides/esim/how-to-set-up-esim-japan", title: `日本 eSIM 怎麼買、安裝與啟用（2026）${EN}` },
      { href: `${P}/japan-esim-unlimited`, title: "日本 eSIM 吃到飽推薦 2026：每天價格與實際降速門檻" },
      { href: `${P}/japan-esim-price-tracker`, title: "日本 eSIM 網卡價格 2026：每 GB 與每天比較" },
    ],
    banner: {
      title: "想找安裝簡單的入門選擇？",
      desc: `Airalo 可在出發前透過自家 App 安裝，${f.fromLabel("airalo")} 起。不是最便宜：Simbye ${f.from("simbye")} 起。`,
      cta: "取得 Airalo 日本 eSIM →",
    },
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwBestEsimJapanRedditPage({ updated }: { updated: PageUpdated }) {
  return <EsimRedditIntl locale="zh-tw" makeCopy={make} updated={updated} />;
}
