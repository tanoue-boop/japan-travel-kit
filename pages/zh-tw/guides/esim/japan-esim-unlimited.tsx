import Link from "next/link";
import EsimUnlimitedIntl, { linkStyle, type EsimUnlimitedCopy, type Figures } from "../../../../components/EsimUnlimitedIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Taiwanese Traditional Chinese edition of /guides/esim/japan-esim-unlimited (task jtk-20261215-TR03).
 * Same sections, tables, FAQ and partner buttons as the English page, in the same order; every price is
 * the English page's (data/esim-prices.json) and every fair-use, hotspot and network term is its
 * 5 Dec 2026 read. Nothing added, no first-hand claims. Layout: components/EsimUnlimitedIntl.tsx.
 * Title term: 日本 eSIM 吃到飽（推薦） as Taiwan / Hong Kong search it. Speed and data volume are kept
 * apart: 吃到飽 here means the data never stops, not that full speed never ends.
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const zhTw = (f: Figures): EsimUnlimitedCopy => ({
  title: "日本 eSIM 吃到飽推薦 2026：每天價格與實際降速門檻",
  h1Lead: "日本 eSIM 吃到飽推薦（2026）：",
  h1Sub: "每天價格與實際降速門檻",
  desc: `日本 eSIM 吃到飽方案每天 ${f.perDayRange}（Simbye 7 天 ${f.simbyeUnl}），但多數在每天用完 1～3 GB 高速流量後降速。比較降速門檻、網路與熱點分享規定。`,
  crumbs: { best: "日本網卡推薦", current: "日本 eSIM 吃到飽" },
  eyebrow: (u) => `價格確認：${f.prices}，更新：${u}`,
  heroSubtitle:
    "行動數據吃到飽的日本 eSIM，7 天、15 天、30 天各要多少錢，降速前每天有多少高速流量，使用哪家網路，哪些方案可以分享網路給筆電。",
  badges: ["每天確認價格", "比較公平使用規定", `條款確認：${f.terms}`],
  verdictLead: (
    <>
      <strong>要吃到飽：Simbye 吃到飽</strong>，7 天 {f.simbyeUnl}（每天 {f.simbyePerDay7}；每天前 2 GB 高速，之後 1 Mbps）。需要每天
      3 GB 且熱點分享不設限：Airalo 吃到飽，7 天 {f.airaloUnl}。
      <strong>每天高速流量最多：Klook 日本 eSIM。長期停留或需要日本門號：Sakura Mobile</strong>，其 au 吃到飽旅遊 eSIM 在直接用手機上網時沒有每日上限（7 天 {f.sakuraVerdict7}）。
    </>
  ),
  answer: [
    <>
      <strong>日本 eSIM 吃到飽方案多數在每天用完 1～3 GB 高速流量後降速</strong>（各業者條款）：eSIM Go 在 1 GB 後、Simbye 在 2 GB
      後、Airalo 在 3 GB 後，後兩者降到 1 Mbps 直到隔天；Klook eSIM 每天前 10 GB 維持高速（之後 128 kbps），表示直接用手機上網沒有每日上限的只有
      Sakura Mobile 與 Japan Wireless（皆為 au／KDDI）（條款於 {f.terms} 確認）。<strong>短期旅行選大流量固定方案可能一樣或更便宜</strong>：7
      天最便宜的吃到飽是 {f.vs7.unlName} {f.vs7.unl}，最便宜的 20 GB 是 {f.vs7.fix20Label} {f.vs7.fix20}，10 GB 為 {f.vs7.fix10}。吃到飽的 7
      天與 15 天方案每天 {f.perDayRange}（定價，{f.prices}確認）。
    </>,
    <>
      想要每天最多高速流量，請選 <strong>Klook eSIM 吃到飽（每天 10 GB，SoftBank 5G）</strong>；想要最便宜，請選{" "}
      <strong>Simbye 吃到飽 7 天 {f.simbyeUnl}</strong>（15 天 {f.unlimitedAt("simbye", 15)}、30 天 {f.unlimitedAt("simbye", 30)}），兩者都能分享熱點。
      <strong>在日本需要吃到飽</strong>的情況只有每天用量超過約 1 GB 時；地圖、通訊軟體與社群網站一週約 1～3 GB，所以 Simbye 10 GB 方案{" "}
      {f.simbye10} 就夠一般旅程使用。本頁只比較吃到飽方案；包含固定流量方案在內的所有日本 eSIM 價格在{" "}
      <Link href="/zh-tw/guides/esim/japan-esim-price-tracker" style={linkStyle}>日本 eSIM 價格比較</Link>，整體排名在{" "}
      <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本網卡推薦</Link>，10 天旅程則可看{" "}
      <Link href="/guides/esim/japan-esim-10-days" style={linkStyle}>日本 eSIM 10 天（英文）</Link>，比較最便宜的吃到飽方案與 10 GB 方案。
      <Link href="/guides/esim/simbye-japan-review" style={linkStyle}>Simbye 折扣碼</Link>與方案條款在 Simbye 日本評測（英文）。
    </>,
  ],
  ctaSimbye7: `查看 Simbye 吃到飽：7 天 ${f.simbyeUnl} →`,
  ctaSimbyePerDay: `查看 Simbye 吃到飽：每天 ${f.simbyePerDay7} →`,
  ctaSimbye: "查看 Simbye 吃到飽 →",
  ctaKlook: "查看 Klook eSIM →",
  bookingLead: "希望行動數據不會中斷？吃到飽方案：",
  altLinks: {
    or: "或",
    airalo: "查看 Airalo eSIM →",
    best: "依需求選日本網卡",
    note: `聯盟連結。價格於 ${f.prices}確認。`,
  },
  simbyeOffer: {
    label: "Simbye 折扣：",
    text: "輸入折扣碼 {code}，所有 eSIM 方案享 {percent}% 折扣：{plan} 定價 {list}，使用折扣碼後 {price}。",
    cta: "查看 Simbye eSIM →",
  },
  src: {
    last: "最後確認",
    detail: (what) => `（${what}；價格 ${f.pricesIso}）。`,
    official: "官方頁面：",
    klook: "Klook eSIM 商品頁",
    labels: ["Simbye", "Ubigi Japan Unlimited", "eSIM Go（Breeze）", "Airalo 公平使用政策", "Holafly Japan", "Sakura Mobile 旅遊 eSIM", `Japan Wireless eSIM 方案（${f.jwRead}）`],
    end: "。",
  },
  truly: {
    label: "比較",
    h2: "日本有真正吃到飽的 eSIM 嗎？",
    intro: (
      <>
        多數方案沒有：上網不會中斷，但每天用完 1 GB（eSIM Go）、2 GB（Simbye）、3 GB（Airalo）或 10 GB（Klook eSIM）的高速流量後就會降速。Sakura Mobile
        的 au（KDDI）吃到飽 eSIM 與 Japan Wireless 5G 吃到飽（同樣是 KDDI）表示直接用手機上網沒有每日速度限制，Holafly 則未公布，因此下表比較的是每天價格、每天高速流量，以及之後降到的速度。
      </>
    ),
    headers: ["方案", "7 天", "15 天", "每天價格（7 天／15 天）", "網路", "每天高速流量", "之後", "熱點分享", "購買"],
    pick: (
      <>
        推薦：Simbye 吃到飽，7 天 {f.simbyeUnl}（每天 {f.simbyePerDay7}）或 15 天 {f.unlimitedAt("simbye", 15)}（每天 {f.perDayAt("simbye", 15)}），每天前
        2 GB 高速，之後 1 Mbps，可分享熱點。每天超過 2 GB 的話，Klook eSIM 可維持高速到 10 GB。
      </>
    ),
    rows: {
      simbye: { name: "Simbye 吃到飽：價格最低", full: "每天 2 GB", after: "1 Mbps，直到下一個 24 小時", hotspot: "可以（計入 2 GB）", network: f.network("simbye"), buyLabel: "查看 Simbye →" },
      klook: { name: "Klook eSIM 吃到飽：每天高速流量最多", full: "每天 10 GB", after: "128 kbps，直到隔天", hotspot: "可以", network: "SoftBank 5G", buyLabel: "查看 Klook eSIM →", prices: ["依日期，見 Klook", "依日期，見 Klook"] },
      sakura: { name: "Sakura Mobile 吃到飽：無每日上限", full: "無每日上限（“high speed: unlimited”）", after: "未公布", hotspot: "依方案天數上限 30 GB 以下（1 天方案 2 GB）", network: "au（KDDI）5G", buyLabel: "查看 Sakura Mobile →" },
      ubigi: { name: "Ubigi Japan Unlimited", full: "整個方案 30 GB（15 天）、60 GB（30 天）", after: "剩餘天數 2 Mbps", hotspot: "可分享數據", network: "KDDI／NTT Docomo／SoftBank", buyLabel: "Ubigi 網站 →", prices: ["—", "不在價格資料中"] },
      holafly: { name: "Holafly", full: "未公布每日門檻", after: "公平使用政策可能降速最多 1 天", hotspot: "每購買 1 天 1 GB（7 天方案共 7 GB）", network: f.network("holafly"), buyLabel: "本站無購買連結，請改看 Airalo →" },
      airalo: { name: "Airalo 吃到飽", full: "每天 3 GB（自啟用起每 24 小時）", after: "1 Mbps，直到下一個 24 小時週期開始", hotspot: "可以，不限裝置數；計入 3 GB", network: f.network("airalo"), buyLabel: "查看 Airalo →" },
      esimgo: { name: "eSIM Go 吃到飽", full: "每 24 小時 1 GB", after: "降速（未標示速度），直到下一個 24 小時", hotspot: "所有方案皆可", network: f.esimgoNetwork, buyLabel: "查看 eSIM Go →" },
      japanwireless: {
        name: "Japan Wireless eSIM 5G 吃到飽：無每日上限",
        full: "無每日上限（“throttle-free in normal use”）",
        after: "極大量使用時暫時管理速度（公平使用）",
        hotspot: "每天 1 GB 高速（7 天共 7 GB），之後降速",
        network: "au（KDDI）5G",
        buyLabel: "查看 Japan Wireless →",
        prices: [f.jw7Usd, f.jw15Usd],
        perDay: f.jwPerDay,
      },
    },
    sources: "各業者頁面的公平使用、熱點分享與網路條件",
    jwCta: `無每日上限：Japan Wireless 5G 吃到飽，7 天 ${f.jw7Usd} →`,
    jwNote: (
      <>
        Japan Wireless 價格是其方案頁面標示的美元價格，於 {f.jwRead}確認（網站切換成日圓時 7 天 {f.jw7Yen}）；不在每天更新的價格資料中。熱點分享每天只有
        1 GB 高速，所以要分享網路給筆電，Airalo 方案比較合適。詳見{" "}
        <Link href="/guides/esim/japan-wireless-esim-review" style={{ color: "var(--accent)" }}>Japan Wireless eSIM 評測（英文）</Link>。
      </>
    ),
    perDayNote: (
      <>
        每天價格是各方案的美元定價除以天數。Sakura Mobile 一列是美元價格資料中的 au 吃到飽方案；Ubigi 沒有日本 7 天吃到飽方案，也不在每天更新的價格資料中，因此不列價格。各自官網上的
        Ubigi 與 Saily 7 天、8 天價格，整理在{" "}
        <Link href="/zh-tw/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)" }}>日本 eSIM Reddit 推薦整理</Link>。
      </>
    ),
    moreNote: (
      <>
        Maya Mobile、Nomad、Jetpac、aloSIM、Mobal 等更多業者的吃到飽方案，連同各家每天價格，在{" "}
        <Link href="/zh-tw/guides/esim/japan-esim-price-tracker" style={{ color: "var(--accent)" }}>日本 eSIM 價格比較</Link>頁面。
      </>
    ),
    linksNote: (
      <>
        價格是各業者的美元定價，由每天重新讀取的程式於 {f.prices}確認；「—」表示沒有該天數的方案。本站沒有 Holafly 的連結；Holafly 的完整介紹在{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 日本評測（英文）</Link>，Sakura Mobile 的日本在地客服與語音 SIM 在{" "}
        <Link href="/zh-tw/guides/esim/sakura-mobile-review" style={linkStyle}>Sakura Mobile 評價</Link>。留學一個月或一學期的學生很少需要吃到飽，實際需要的流量級距與價格在{" "}
        <Link href="/guides/esim/japan-esim-students" style={linkStyle}>學生用日本 eSIM（英文）</Link>。包含固定流量方案的整體比較在{" "}
        <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本網卡推薦</Link>；論壇常見的「買吃到飽就對了」建議是否成立，在{" "}
        <Link href="/zh-tw/guides/esim/best-esim-japan-reddit" style={linkStyle}>日本 eSIM Reddit 推薦</Link>中檢視；如果固定流量就夠，{" "}
        <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>最便宜的日本 eSIM（英文）</Link>依每 GB 價格排序，並列出 1 GB、10 GB 與吃到飽的價格，
        <Link href="/zh-tw/guides/esim/japan-esim-data-plans" style={linkStyle}>日本 eSIM 流量方案指南</Link>則依旅行天數計算固定方案需要幾 GB。以所有業者的中位數比較吃到飽每天價格與固定方案每
        GB 價格，在{" "}
        <Link href="/zh-tw/guides/esim/japan-esim-price-tracker" style={linkStyle}>日本 eSIM 價格比較</Link>。多人共用一個連線時，租借分享器通常比較便宜：各租借業者的每日流量上限整理在{" "}
        <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" style={linkStyle}>日本 WiFi 分享器吃到飽</Link>。
      </>
    ),
    alsoKlookLabel: "Klook 也有：",
    alsoKlook: "依商品頁說明，Klook 自家的日本 eSIM 有吃到飽方案，每天前 10 GB 高速，之後 128 kbps。Klook 價格會依日期變動，因此這裡不列價格。",
  },
  price: {
    label: "價格與公平使用",
    h2: "日本吃到飽 eSIM 每天多少錢？",
    paras: [
      <>
        7 天與 15 天方案每天 {f.perDayRange}：Simbye、eSIM Go、Airalo、Holafly 與 Sakura Mobile 的日本吃到飽 eSIM，7 天 {f.range(7)}、15 天 {f.range(15)}、30 天{" "}
        {f.range(30)}（{f.prices}確認），Klook 則依日期定價。一週以上每天最便宜的是 Simbye（7 天每天 {f.simbyePerDay7}、15 天 {f.perDayAt("simbye", 15)}、30 天{" "}
        {f.perDayAt("simbye", 30)}）。
      </>,
      <>
        實際能用多少，由公平使用條款決定。這些方案的行動數據不會中斷，但高速通常會結束：eSIM Go 每 24 小時 1 GB 後降速，Simbye 每天 2 GB 後、Airalo 每天 3 GB 後降速，後兩者降到 1 Mbps；Airalo
        的一天從啟用 eSIM 時起算，不是午夜。Klook eSIM 每天前 10 GB 高速後降到 128 kbps，Ubigi 則整個方案提供 30 GB（15 天）或 60 GB（30 天），之後 2 Mbps。
      </>,
      <>
        Sakura Mobile 的 au（KDDI）吃到飽 eSIM 標示「high speed: unlimited」且無每日上限；Holafly 未公布門檻，但日本頁面表示可能依公平使用政策為管理網路流量限速，最多不超過 1 天（各天數價格見{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 日本評測（英文）</Link>）。兩者都限制熱點分享。Airalo 也表示，除了 3 GB 規定外，當地網路在尖峰時段可能管理流量。1 Mbps
        仍可使用地圖、通訊軟體與網頁，但無法看 HD 影片。
      </>,
    ],
    hotspotH2: "日本吃到飽 eSIM 可以網路共享（熱點）嗎？",
    hotspot: (
      <>
        本頁所有方案都可以，但上限不同。Airalo 不限制熱點分享與裝置數，但熱點流量計入每天 3 GB；Klook eSIM、Simbye、eSIM Go 與 Ubigi 都允許；Holafly 與 Japan Wireless 方案每天可用 1 GB 高速熱點（7 天 7 GB）；Sakura Mobile
        依方案天數限制熱點在 30 GB 以下（1 天方案 2 GB）。如果筆電是為了工作，{" "}
        <Link href="/guides/esim/japan-esim-business" style={linkStyle}>
          日本出差 eSIM 推薦（英文）
        </Link>{" "}
        以每天 3～4 GB 計算一個工作週，並說明日本門號的問題。
      </>
    ),
    vsH2: "吃到飽 eSIM 與每天 3 GB，該選哪個？",
    vs: `每天不到 2 GB，Simbye 吃到飽（7 天 ${f.simbyeUnl}，每天 ${f.simbyePerDay7}）已經整天都是高速；2～3 GB 之間，適合每天 3 GB 的方案：Airalo 吃到飽是其中之一（每天前 3 GB 高速，7 天 ${f.airaloUnl}，每天 ${f.airaloPerDay7}），Sakura Mobile 的 Docomo 每天 3 GB eSIM 7 天 ${f.sakura3Gb7}。每天超過 3 GB，只有 Klook eSIM（每天 10 GB）或無每日上限的 Sakura Mobile au 方案能維持高速（價格於 ${f.prices}確認）。`,
    networkH2: "日本吃到飽 eSIM 使用哪家網路？",
    network: `都是使用日本電信商的一個或多個網路，沒有自有網路。Klook 吃到飽 eSIM 使用 SoftBank 5G；Ubigi 標示 KDDI、NTT Docomo 與 SoftBank；Simbye 標示 ${f.network("simbye")}；eSIM Go 標示 ${f.esimgoNetwork}；Holafly 標示 ${f.network("holafly")}；Airalo 標示 ${f.network("airalo")}；Sakura Mobile 的吃到飽方案使用 au（KDDI）5G，每天 3 GB 方案使用 Docomo，Japan Wireless 5G 吃到飽也是 KDDI。除了 Sakura Mobile 另外的語音＋數據 eSIM 以外，全部只提供數據服務，沒有日本門號。`,
    lastChecked: `最後確認：${f.termsIso}，依價格表下方列出的各業者官方頁面。`,
  },
  afterLimit: {
    h2: "每天高速流量用完後會怎樣？",
    intro: (
      <>
        數據不會中斷，只是變慢，直到額度重置：Simbye 與 Airalo 降到 1 Mbps，Klook eSIM 降到 128 kbps，eSIM Go 降到未公布的速度，各自 24
        小時後恢復高速。7 天方案把每日額度加起來，高速流量為 7 GB（eSIM Go）、{f.vs7.simbyeFull}（Simbye）、21 GB（Airalo）或 70 GB（Klook eSIM）。
      </>
    ),
    headers: ["方案", "高速流量", "超過之後", "7 天的高速流量", "降速後還能做什麼（業者說法）"],
    bottom:
      "結論：超過每日額度後，在 1 Mbps（Simbye、Airalo）或 2 Mbps（Ubigi）下，依業者條款仍可使用地圖與通訊軟體；Klook eSIM 的 128 kbps 約為 1 Mbps 的八分之一。每天需要 2 GB 以上高速流量，請看每日額度，而不是「吃到飽」這幾個字。",
    noCap: "未公布上限",
    no7Day: "沒有 7 天方案",
    notStated: "未說明",
    works: {
      airalo: "傳訊息、瀏覽簡單網頁、地圖、較低畫質的視訊通話（Airalo）",
      ubigi: "通訊軟體、電子郵件、地圖與輕度瀏覽（Ubigi）",
    },
    sources: "每日高速門檻、降速後速度與各業者說明的可用範圍",
  },
  usage: {
    h3: "看影片、視訊通話、遠端工作一天用多少流量？",
    intro:
      "Netflix HD 看 2 小時最多 6 GB，除了 Klook eSIM 的 10 GB 以外超過所有每日額度；視訊通話 2 小時約 1 GB，在 Simbye 的 2 GB 以內。以下是 Netflix 與 Sakura Mobile 公布的數字：",
    headers: ["用途", "官方數字", "每天 2 小時", "能維持高速的吃到飽方案"],
    bottom: "結論：HD 串流或遠端工作需要 Klook eSIM 每天 10 GB 或無每日上限的方案；標準畫質影片與視訊通話用 Simbye 的 2 GB 即可。",
    rows: [
      { use: "Netflix HD", figure: "每小時最多 3 GB（Netflix）", day: "最多 6 GB", fits: "除了 Klook eSIM（10 GB）都超過每日額度；或 Sakura Mobile／Japan Wireless（無每日上限）" },
      { use: "Netflix 標準解析度（SD）", figure: "每小時最多 1 GB（Netflix）", day: "最多 2 GB", fits: "Simbye（每天 2 GB）或 Airalo（每天 3 GB）" },
      { use: "Netflix 標準畫質", figure: "每小時最多 0.7 GB（Netflix）", day: "最多 1.4 GB", fits: "Simbye（每天 2 GB）" },
      { use: "視訊通話", figure: "每小時約 480 MB（Sakura Mobile）", day: "約 1 GB", fits: "Simbye（每天 2 GB）；eSIM Go 的 1 GB 勉強" },
      { use: "遠端工作、視訊通話、YouTube（重度使用者）", figure: "每天 3 GB 以上（Sakura Mobile）", day: "3 GB 以上", fits: "Klook eSIM（每天 10 GB）或 Sakura Mobile（無每日上限）" },
      { use: "筆電網路共享", figure: "沒有公布每小時數字", day: "—", fits: "Airalo（不限熱點分享，在每天 3 GB 內）或 Klook eSIM；Holafly 與 Japan Wireless 方案每天熱點 1 GB" },
    ],
    official: "官方頁面：",
    labels: ["Netflix 說明中心（數據用量）", "Sakura Mobile（日本旅行需要多少流量）"],
    note: "方案欄套用上表各業者的每日高速額度。",
  },
  need: {
    label: "實際需求",
    h2: "在日本需要吃到飽嗎？",
    intro: (
      <>
        只有每天用量超過約 1 GB 時才需要。低於這個用量，固定流量方案更便宜，而且不會降速；{" "}
        <Link href="/zh-tw/guides/esim/japan-esim-data-plans" style={linkStyle}>日本 eSIM 流量方案</Link>指南依旅行天數計算需要的流量，本頁只介紹吃到飽方案。
      </>
    ),
    headers: ["每天用量", "典型旅客", "需要吃到飽？", "建議方案"],
    bottom: "結論：每天超過約 1 GB 時吃到飽才划算；多數觀光行程用不到這麼多。",
    rows: [
      { dailyUse: "低於 0.5 GB", who: "地圖、搭車、通訊軟體、幾張照片", verdict: "不需要", buy: "5～10 GB 固定方案" },
      { dailyUse: "0.5～1 GB", who: "再加上社群網站與每天上傳照片", verdict: "通常不需要", buy: "10～20 GB 固定方案" },
      { dailyUse: "1～2 GB", who: "每天 1 小時 HD 影片或長時間視訊通話", verdict: "需要", buy: "Simbye 吃到飽（每天前 2 GB 高速）" },
      { dailyUse: "2～3 GB", who: "筆電用熱點、遠端工作", verdict: "需要", buy: "Airalo 吃到飽（每天 3 GB，熱點分享不設限）" },
      { dailyUse: "超過 3 GB", who: "用手機長時間看串流影片", verdict: "需要", buy: "Klook eSIM（每天前 10 GB 高速）或 Sakura Mobile（直接用手機上網無每日上限）" },
    ],
    sources: "每天高速流量門檻與熱點分享規定；每天用量是依下方活動表估算",
    activityIntro: "常見活動每天、每週的用量（約略）：",
    activityHeaders: ["活動", "每天", "每週"],
    activities: ["Google 地圖導航", "通訊軟體（WhatsApp／LINE）", "瀏覽社群網站", "Instagram／上傳照片", "視訊通話（每天 30 分鐘）", "串流影片（每天 1 小時）"],
    after: (
      <>
        一般觀光客（地圖＋通訊軟體＋社群網站）<strong>每週用 1～3 GB</strong>。Simbye 10 GB 方案 {f.simbye10} 就能滿足大多數人。只有每天看串流影片、進行數小時視訊通話，或用筆電分享熱點工作時，吃到飽才有意義。
      </>
    ),
  },
  picks: {
    label: "推薦排名",
    h2: "日本吃到飽 eSIM 排名",
    bestFor: "適合：",
    pros: "優點",
    cons: "缺點",
    items: {
      simbye: {
        name: "Simbye 吃到飽",
        badge: "已確認的吃到飽最低價",
        summary: `7 天以上吃到飽定價最低：一週 ${f.simbyeUnl}，30 天 ${f.simbyeUnl30}（${f.prices}確認），每天前 2 GB 高速，之後 1 Mbps。使用 ${f.network("simbye")} 網路，可分享熱點。除非您經常每天超過 2 GB，否則這是首選。`,
        bestFor: "多數搜尋吃到飽的人：行動數據不會中斷，很少每天超過 2 GB",
        pros: ["7 天以上吃到飽定價最低", "可分享熱點", "7、15、30 天方案"],
        cons: ["每天前 2 GB 高速，之後 1 Mbps", "吃到飽方案無法加值", "只提供數據服務：沒有日本門號，不能通話"],
        cta: "查看 Simbye 吃到飽 →",
      },
      klook: {
        name: "Klook eSIM 吃到飽",
        badge: "每天高速流量最多",
        summary: `Klook 自家的日本 eSIM 販售 1～30 天吃到飽方案，每天前 10 GB 高速，之後 128 kbps 直到隔天，使用 SoftBank 5G（Klook 商品頁，${f.terms}確認）。在有公布每日高速流量的方案中最多，也可分享熱點。Klook 依日期與方案天數定價，因此這裡不列價格。`,
        bestFor: "每天大量使用（影片、上傳、熱點），而且本來就在 Klook 購買門票或交通票券",
        pros: ["每天前 10 GB 高速", "可分享熱點", "1～30 天方案，在 Klook 一次結帳"],
        cons: ["每天 10 GB 後 128 kbps", "價格依日期變動", "只提供數據服務：沒有日本門號"],
        cta: "查看 Klook eSIM →",
      },
      airalo: {
        name: "Airalo 吃到飽",
        badge: "熱點分享不設限",
        summary: `7 天 ${f.airaloUnl} 起（${f.prices}確認）。每天前 3 GB 高速，之後 1 Mbps 直到下一個 24 小時週期開始，Airalo 表示熱點分享與裝置數都沒有限制。比 Simbye 與 eSIM Go 貴，但有 App 與即時客服。`,
        bestFor: "30 天以內的旅程，需要分享網路給筆電，並希望隨時找得到客服",
        pros: ["每天前 3 GB 高速", "未標示熱點分享上限", "App 與 24 小時即時客服"],
        cons: ["一週方案比 Simbye 與 eSIM Go 貴", "每天 3 GB 後 1 Mbps", "只提供數據服務：不能通話、收發簡訊"],
        cta: "查看 Airalo 吃到飽 →",
      },
      esimgo: {
        name: "eSIM Go 吃到飽",
        badge: "1 天起就有吃到飽",
        summary: `7 天 ${f.esimgoUnl} 起（${f.prices}確認）。依其日本頁面（${f.terms}確認），吃到飽方案每 24 小時前 1 GB 高速，之後降速直到下一個 24 小時，使用 KDDI 與 NTT Docomo。所有方案都可分享熱點，而且有 Simbye 沒有的 1 天吃到飽方案。`,
        bestFor: "1～5 天的短天期旅行，希望行動數據不會中斷，且每天用量低於 1 GB",
        pros: ["1 天起就有吃到飽", "所有方案都可分享熱點", "本頁 7 天吃到飽價格第二低"],
        cons: ["每天只有 1 GB 高速", "最長的吃到飽方案只有 15 天", "只提供數據服務：沒有日本門號，不能通話"],
        cta: "查看 eSIM Go 吃到飽 →",
      },
      holafly: {
        name: "Holafly",
        badge: "無每日門檻",
        summary: `最知名的日本吃到飽 eSIM，直接用手機上網未公布每日門檻（公平使用政策可能降速最多 1 天），但熱點分享每天上限 1 GB。使用 ${f.network("holafly")}，從短程 ${f.holaflyFrom} 到一個月 ${f.holafly30}（${f.prices}確認）。排在這裡是因為比 Simbye 與 eSIM Go 貴，本站也沒有它的連結。`,
        bestFor: "只用手機大量上網，不分享網路給筆電",
        pros: ["直接用手機上網無每日門檻", "1～30 天方案", "出發前購買，QR Code 立即寄送"],
        cons: ["熱點分享為每購買 1 天 1 GB", "比 Simbye 與 eSIM Go 貴", "只提供數據服務：不能語音通話"],
        cta: "查看 Airalo 吃到飽 →",
        note: "本站連結無法購買 Holafly，建議改用 Airalo。",
      },
      sakura: {
        name: "Sakura Mobile",
        badge: "日本在地客服",
        summary: `Sakura Mobile 的吃到飽旅遊 eSIM 使用 au/KDDI，直接用手機上網無每日上限，熱點分享依方案天數上限 30 GB 以下，價格從 ${f.sakuraUnl} 到 ${f.sakuraUnl30}（官網含稅價 7 天 ¥5,775、30 天 ¥14,575），長期停留另有 Docomo 每天 3 GB 方案。這是日本在地的選擇：有英語電話客服，也有附語音選項的實體 SIM 方案，適合需要撥打日本當地電話的旅客。`,
        bestFor: "長期停留的旅客，以及需要日本在地英語客服或語音通話 SIM 的人",
        pros: ["日本在地英語客服", "吃到飽（au/KDDI）或每天 3 GB（Docomo）eSIM 方案", "有語音通話 SIM 方案", "3 天到 30 天以上的方案"],
        cons: ["本頁最貴的吃到飽方案", "熱點分享上限依方案天數而定", "初次設定稍微費時"],
        cta: "查看 Sakura Mobile 吃到飽 →",
      },
    },
  },
  compare: {
    label: "方案對照比較",
    h2: "吃到飽 vs 大流量固定方案：完整比較",
    headers: ["項目", "Holafly", "Simbye 吃到飽", "Sakura Mobile", "Airalo 10 GB"],
    rows: [
      { feature: "流量", holafly: "吃到飽", simbye: "吃到飽", sakura: "吃到飽或每天 3 GB", airalo: "10 GB（固定方案）" },
      { feature: "降速", holafly: "公平使用政策，最多 1 天；熱點每天 1 GB", simbye: "每天前 2 GB 高速，之後 1 Mbps", sakura: "未標示每日速度上限；熱點依方案", airalo: "用完流量即停止" },
      { feature: "網路", holafly: f.network("holafly"), simbye: f.network("simbye"), sakura: f.network("sakura"), airalo: f.network("airalo") },
      { feature: "語音通話", holafly: "✗", simbye: "✗", sakura: "僅 SIM 方案", airalo: "✗" },
      { feature: "最短天數", holafly: "1 天", simbye: "7 天", sakura: "3 天", airalo: "3 天" },
      { feature: "最低價格", holafly: f.holaflyFrom, simbye: f.simbyeUnl, sakura: f.sakuraUnl, airalo: f.airaloFrom },
      { feature: "英語客服", holafly: "24 小時線上客服", simbye: "線上客服與電子郵件", sakura: "電子郵件（日本）", airalo: "線上客服／App" },
    ],
    sources: "各業者頁面的降速、網路與最短天數條件",
  },
  cost: {
    label: "費用計算",
    h2: "吃到飽還是 20 GB：7 天哪個比較便宜？",
    intro: `7 天最便宜的吃到飽是 ${f.vs7.unlName} ${f.vs7.unl}，最便宜的 20 GB 是 ${f.vs7.fix20Label} ${f.vs7.fix20}，10 GB 為 ${f.vs7.fix10}。吃到飽一週有 ${f.vs7.simbyeFull} 高速流量（每天 2 GB），之後也不會斷；20 GB 方案則在用完 20 GB 前都是高速。30 天的話，最便宜的吃到飽是 ${f.vs7.unl30}（${f.vs7.unl30Name}），20 GB 為 ${f.vs7.fix20_30}。3～30 天比較：`,
    headers: ["旅行天數", "最便宜的吃到飽", "每天價格", "涵蓋整趟旅程的最便宜 10 GB 以上", "涵蓋整趟旅程的最便宜 20 GB 以上"],
    bottom: "結論：3～7 天時，最便宜的吃到飽和 10～20 GB 方案價格差不多；10 天以上，只要每天用量低於約 1 GB，10～20 GB 方案只要吃到飽的一小部分費用。",
    sources: "Simbye、eSIM Go、Airalo、Holafly 與 Sakura Mobile 的定價，每天重新確認",
    simbyeCta: "查看 Simbye：吃到飽或 10 GB →",
    ruleIntro: "在吃到飽與固定流量方案之間選擇時，可用以下原則判斷：",
    ruleHeaders: ["預計用量", "較佳選擇", "原因"],
    rules: [
      { usage: "5 GB 以下", rec: "Simbye、eSIM Go 或 Airalo", reason: "比任何吃到飽方案都便宜得多" },
      { usage: "5～10 GB", rec: `Simbye 10 GB（${f.usdAtLeast("simbye", 10)}）、eSIM Go 10 GB（${f.usdAtLeast("esimgo", 10)}）或 Airalo 10 GB（${f.usdAtLeast("airalo", 10)}）`, reason: "對一般觀光客來說價格與流量比例最好" },
      { usage: "10～15 GB", rec: `Simbye 20 GB（${f.usdAtLeast("simbye", 20)}）或 Simbye 吃到飽（7 天 ${f.simbyeUnl}）`, reason: "超過一週時，較大的固定方案通常更便宜" },
      { usage: "15 GB 以上", rec: "依每日高速流量門檻挑選吃到飽方案", reason: "每天 2～3 GB 高速就夠用；超過的話選 Klook eSIM（每天 10 GB）或直接用手機上網未公布每日上限的 Sakura Mobile" },
    ],
    ruleSources: "每日門檻；方案價格來自每天更新的價格資料",
    after: `10 GB 是分界點。低於 10 GB，固定方案便宜得多；高於 10 GB，多付錢之前請先比較較大的固定方案與 Simbye 吃到飽 ${f.simbyeUnl}。`,
  },
  holafly: {
    label: "實際情況",
    h2: "Holafly 在日本真的吃到飽嗎？",
    paras: [
      <>
        直接用手機上網大致是：沒有公布每日門檻，但日本頁面表示公平使用政策可能限速，最多不超過 1 天。熱點分享則不是：熱點分享限制為每購買 1 天 1 GB（7 天方案共 7 GB，Holafly 日本頁面，2026 年 11 月 22 日），所以不適合用手機熱點讓筆電上網（{f.terms}確認）。
      </>,
      <>
        網路方面要注意：Holafly 在日本標示的是 {f.network("holafly")}，不是 Docomo。兩者在城市、觀光地區與主要鐵路沿線都很穩定，鄉間地區則是 Docomo 涵蓋較廣。在熱門觀光地（東京、京都、大阪、廣島、北海道各城市），實際上沒有差別。
      </>,
      <>
        <strong>速度取決於使用的網路，不是品牌。</strong>Sakura Mobile 的吃到飽方案使用 au（KDDI）5G，Simbye 與 eSIM Go 則會連接當下訊號最強的電信商。
      </>,
      <>
        如果您無法預估手機用量，也不分享熱點，Holafly 適合您。本站沒有它的連結，因此我們推薦的替代方案是 Airalo 吃到飽。一般觀光用途並不需要。各天數價格、網路以及與 Klook eSIM、Simbye 的比較在{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 日本評測（英文）</Link>。
      </>,
    ],
  },
  who: {
    label: "誰需要",
    h2: "誰該買日本吃到飽 eSIM",
    items: [
      { title: "每天看串流影片的人", desc: "每天看 Netflix 或 YouTube 1 小時以上。Netflix 標示 HD 每小時最多 3 GB，每天 2 小時最多 6 GB，除了 Klook eSIM 的 10 GB 以外超過所有每日額度。" },
      { title: "需要視訊會議的遠端工作者", desc: "每天開好幾個小時的 Zoom 或 Teams 會議。Sakura Mobile 估計視訊通話每小時約 480 MB，遠端工作每天 3 GB 以上。" },
      { title: "每天上傳內容的創作者", desc: "每天上傳照片、Reels 或影片。上傳速度和下載一樣重要，Docomo 與 SoftBank 的 LTE 都有穩定的上傳速度。" },
    ],
  },
  extra: (
    <>
      大多數旅程根本不需要吃到飽。兩週通常 10 GB 就夠，
      <Link href="/guides/esim/japan-esim-2-weeks" style={linkStyle}>日本 eSIM 2 週（英文）</Link>計算 14 天需要幾 GB。全家出遊時，一支手機的熱點可以供孩子的裝置使用：共用流量與每人一張 eSIM 的比較，請見{" "}
      <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>家庭用日本 eSIM（英文）</Link>。
    </>
  ),
  students: (
    <>
      如果是留學而不是旅行，{" "}
      <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--red)", fontWeight: 600 }}>學生用日本 eSIM（1～3 個月，英文）</Link>指南比較月租方案與吃到飽方案。
    </>
  ),
  faq: {
    items: [
      {
        q: "日本有真正吃到飽的 eSIM 嗎？",
        a: `多數方案沒有：行動數據不會中斷，但高速會結束。eSIM Go 每 24 小時 1 GB 後降速，Simbye 每天 2 GB 後（之後 1 Mbps），Airalo 每天 3 GB 後（1 Mbps），Klook eSIM 每天 10 GB 後（128 kbps），Ubigi 則在 15 天 30 GB 或 30 天 60 GB 後（2 Mbps）。直接用手機上網方面，表示沒有每日上限的是 Sakura Mobile 的 au（KDDI）吃到飽 eSIM 與 Japan Wireless 5G 吃到飽（KDDI，「throttle-free in normal use」）；Holafly 未公布上限，但表示公平使用政策可能降速最多 1 天。三者都限制熱點流量。條款於 ${f.terms}在各業者官方頁面確認。`,
      },
      {
        q: "每天高速流量用完後會怎樣？",
        a: `數據會以較低速度繼續使用，直到額度重置：Simbye 與 Airalo 為 1 Mbps，Klook eSIM 為 128 kbps，eSIM Go 為未公布的降速，各自 24 小時後恢復高速（Airalo 從開通 eSIM 的時間起算，不是午夜）。Ubigi 的額度以整個方案計算，所以之後在方案剩餘期間維持 2 Mbps。Airalo 表示 1 Mbps 下仍可傳訊息、瀏覽簡單網頁、使用地圖與較低畫質的視訊通話（${f.terms}確認）。`,
      },
      {
        q: "吃到飽還是 20 GB：7 天哪個比較便宜？",
        a: `7 天最便宜的吃到飽是 ${f.vs7.unlName} ${f.vs7.unl}，最便宜的 20 GB 是 ${f.vs7.fix20Label} ${f.vs7.fix20}，10 GB 為 ${f.vs7.fix10}。Simbye 吃到飽每天前 2 GB 高速（一週 ${f.vs7.simbyeFull}），之後 1 Mbps；20 GB 方案在用完 20 GB 前都是高速。30 天的話，最便宜的吃到飽 ${f.vs7.unl30}，20 GB ${f.vs7.fix20_30}（定價於 ${f.prices}確認）。`,
      },
      {
        q: "日本吃到飽 eSIM 可以網路共享（熱點）嗎？",
        a: `可以，本頁比較的所有方案都可以，但上限不同。Airalo 表示熱點分享與裝置數沒有限制，但熱點流量計入每天 3 GB 高速流量；Klook eSIM、Simbye、eSIM Go 與 Ubigi 都允許；Holafly 與 Japan Wireless 方案每天可用 1 GB 高速熱點；Sakura Mobile 依方案天數限制熱點在 30 GB 以下。要分享網路給筆電，Klook eSIM（每天 10 GB）或 Airalo 是比較穩妥的選擇（${f.terms}確認）。`,
      },
      {
        q: "日本吃到飽 eSIM 使用哪家網路？",
        a: "使用日本電信商的網路，依業者而不同。Klook 吃到飽 eSIM 使用 SoftBank 5G，Sakura Mobile 與 Japan Wireless 使用 au（KDDI）5G，Holafly 使用 KDDI 與 SoftBank，Airalo 使用 SoftBank，eSIM Go 使用 KDDI 與 NTT Docomo，Simbye 與 Ubigi 標示 KDDI、NTT Docomo 與 SoftBank（Simbye 另有 Rakuten Mobile）。全部都能在東京、京都、大阪與主要鐵路沿線使用；鄉間地區 Docomo 涵蓋最廣。",
      },
    ],
  },
  related: [
    { href: "/zh-tw/guides/esim/best-esim-japan", title: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM" },
    { href: "/guides/esim/holafly-japan-review", title: "Holafly 日本 eSIM 評測 2026：每天價格與網路（英文）" },
    { href: "/guides/esim/cheapest-esim-japan", title: "最便宜的日本 eSIM 2026：平價推薦（英文）" },
    { href: "/zh-tw/guides/esim/sakura-mobile-review", title: "Sakura Mobile 評價 2026：日本 eSIM 與 SIM 卡價格、可靠嗎？" },
  ],
  banner: {
    title: "比較所有日本 eSIM",
    desc: "在完整比較指南中，查看 Simbye、Holafly、Airalo、eSIM Go 與 Sakura Mobile 的價格、速度與功能。",
    cta: "查看完整 eSIM 比較 →",
  },
  productDesc: "日本吃到飽 eSIM：每天前 2 GB 高速，之後 1 Mbps，有 7、15、30 天方案。",
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-tw/guides/esim/japan-esim-unlimited") } });

export default function ZhTwJapanEsimUnlimitedPage({ updated }: { updated: PageUpdated }) {
  return <EsimUnlimitedIntl locale="zh-tw" makeCopy={zhTw} updated={updated} />;
}
