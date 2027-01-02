import Link from "next/link";
import OsakaTransportIntl, {
  DIGITAL_URL,
  ECO_URL,
  FARES_URL,
  L,
  ext,
  faresChecked,
  type OsakaTransportCopy,
} from "../../../../components/OsakaTransportIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Traditional Chinese edition of /guides/transport/osaka-transportation (task jtk-20270103-TR01):
 * the same blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the
 * layout is components/OsakaTransportIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 大阪交通攻略 — the phrase Taiwanese and Hong Kong guides use (bring-you.info 【大阪交通攻略】,
 * livejapan.com/zh-tw 2026 大阪交通全攻略, hk01.com 日本大阪交通, travel.yam.com, checked 2 Jan 2027).
 * Names as those pages and this site's zh-tw osaka-metro-pass / osaka-attractions-pass / osaka-to-kyoto
 * write them: 大阪地鐵（Osaka Metro）, 御堂筋線, Enjoy Eco Card, Yoh-okoshi 30h Pass, 大阪周遊卡,
 * 大阪環狀線, 夢咲線, 阪急, 阪神, 近鐵, 南海.
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/osaka-transportation";
const CHECKED = faresChecked(LOCALE);

const METRO_PASS = "/zh-tw/guides/transport/osaka-metro-pass";
const AIRPORT = "/zh-tw/guides/transport/osaka-airport-transfer";

const copy: OsakaTransportCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "大阪交通攻略 2026：地鐵票價、一日券與 ICOCA",
  h1: "大阪交通攻略 2026：地鐵票價、一日券與 ICOCA 怎麼選",
  desc: "大阪地鐵單次 ¥190–¥390；一日券 Enjoy Eco Card 平日 ¥820（週末 ¥620），搭 4 次以上就划算，搭得少就用 ICOCA。",
  trail: [...TRAIL_BASE["zh-tw"], { label: "大阪交通攻略" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "大阪地鐵是日本最容易搭乘的地鐵之一。以下整理在大阪市區移動所需的資訊，讓您像當地人一樣輕鬆搭車。",
  badges: ["地鐵與電車", "一日券比較"],
  answer: [
    <>
      <strong>
        在大阪一天的交通費，用 Enjoy Eco Card 是 ¥620–¥820（平日 ¥820，週六、週日及國定假日 ¥620）；用 ICOCA 或 Suica
        則每趟 ¥190–¥390，梅田到難波 ¥240。
      </strong>
      交通網以大阪地鐵（Osaka Metro）為主：御堂筋線串連新大阪、梅田、難波與天王寺；前往日本環球影城和一日遊則搭 JR 列車。平日搭
      ¥240 的區間 4 次以上，Enjoy Eco Card 就比較划算。
      <strong>
        ¥3,500 的
        <Link href="/zh-tw/guides/attractions/osaka-attractions-pass" style={L}>
          大阪周遊卡
        </Link>
      </strong>
      ，只有在您實際會去的設施門票合計超過兩者差額 ¥2,680 時才划算（大阪地鐵票價於 {CHECKED}查核；詳見
      <Link href={METRO_PASS} style={L}>
        大阪地鐵一日券攻略
      </Link>
      ）。
    </>,
    <>
      從東京過來或搭飛機抵達？
      <Link href="/guides/transport" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
        日本交通攻略（英文）
      </Link>
      比較了新幹線、關西機場的電車與各地區的 JR 周遊券。
    </>,
  ],
  quick: {
    label: "快速解答",
    stats: [
      ["最佳選擇", "IC 卡（Suica／ICOCA）"],
      ["最實用的路線", "御堂筋線"],
      ["一日券划算嗎？", "划算，週末尤其划算"],
    ],
    cta: "在 Klook 購買 Suica 交通卡 →",
  },
  basics: {
    label: "概要",
    h2: "大阪交通網的基本架構",
    cards: [
      {
        title: "大阪地鐵（8 條路線）",
        desc: "涵蓋整個市區的主要地鐵網。8 條以顏色區分的路線通往梅田、難波、心齋橋、天王寺與各大觀光景點，所有路線都能使用 IC 卡。",
      },
      {
        title: "大阪的 JR 路線",
        desc: "JR 西日本在大阪營運多條路線，包括類似東京山手線、繞行一圈的大阪環狀線，以及直達日本環球影城的 JR 夢咲線。",
      },
      {
        title: "電鐵與 IC 卡",
        desc: "大阪也有阪急、阪神、近鐵、南海等電鐵，前往京都、神戶、奈良一日遊很方便。這些路線都能使用 IC 卡（Suica 或 ICOCA）。",
      },
    ],
    text: "和東京相比，大阪的交通網簡單許多。大阪地鐵的路線呈棋盤狀分布，大多數行程最多只需轉乘一次。一張 IC 卡就能搭乘所有業者的路線，不必了解路線結構也能順利搭車。",
  },
  midosuji: {
    label: "必搭路線",
    h2: "御堂筋線",
    paras: [
      <>
        御堂筋線相當於東京的山手線，是遊客最重要的一條路線。它南北縱貫市中心，一條線就串起大阪的各大交通樞紐。
      </>,
      <>
        御堂筋線的主要車站有：<strong>梅田</strong>（購物、轉乘大阪站、百貨公司）、<strong>心齋橋</strong>
        （美國村、時尚、商店街）、<strong>難波</strong>（道頓堀、黑門市場、夜生活）與<strong>天王寺</strong>
        （阿倍野 HARUKAS、新世界入口、動物園）。這四站也是
        <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={L}>
          大阪住宿區域攻略（英文）
        </Link>
        的候選地區，該篇依各站最近的機場電車與新幹線加以比較。
      </>,
      <>
        白天每 2–3 分鐘一班，深夜每 5–8 分鐘一班。梅田到難波單程 ¥240，約 7 分鐘。大多數遊客想去的地方，這一條路線就能到。
      </>,
    ],
  },
  stay: {
    heading: "住在哪裡移動最方便",
    intro:
      "在大阪，住宿地點很好選：住在御堂筋線沿線即可。這條線南北貫穿遊客需要的所有交通樞紐，每 2–3 分鐘一班，從頭搭到尾車資也不高。以下三站最適合作為訂房的基準。",
    areas: [
      { area: "梅田", why: "御堂筋線北側的交通樞紐，與大阪站相連；搭同一條線到難波約 7 分鐘、¥230。" },
      { area: "難波", why: "除了御堂筋線，也是前往關西機場的南海電鐵終點站，走路就能到道頓堀與黑門市場。" },
      { area: "天王寺", why: "御堂筋線常用區段的南端，從關西機場搭 JR HARUKA 可直達。" },
    ],
  },
  passes: {
    label: "一日券",
    h2: "大阪地鐵一日券有哪些",
    headers: ["票券", "價格", "適合", "划算嗎？"],
    rows: [
      [
        "該買哪一種",
        "¥620–¥1,200",
        "一天搭 4 次以上：Enjoy Eco Card。2–3 次：ICOCA 或 Suica。中午到隔天傍晚：Yoh-okoshi 30h Pass",
        "多數情況選 Enjoy Eco Card",
      ],
      ["Enjoy Eco Card（平日）", "¥820", "整天觀光，任何人都能購買", "划算，搭 ¥240 區間 4 次以上"],
      ["Enjoy Eco Card（週六、週日及國定假日）", "¥620", "週末與假日出遊", "划算，搭 ¥240 區間 3 次以上"],
      ["Yoh-okoshi 30h Pass（數位版）", "¥1,200", "首次使用起 30 小時，僅限大阪地鐵（含夢洲），不能搭巴士", "30 小時橫跨兩天時"],
      ["單程車資（ICOCA／車票）", "¥190–¥390", "梅田–難波 ¥240", "搭 2–3 次時最便宜"],
    ],
    sources: (
      <>
        最後查核：{CHECKED}。官方資料：{ext(ECO_URL, "Enjoy Eco Card")}、{ext(DIGITAL_URL, "Yoh-okoshi 30h Pass")}、
        {ext(FARES_URL, "大阪地鐵票價")}。
      </>
    ),
    text: (
      <>
        和東京不同，大阪的一日券對觀光客來說確實划算。平日 ¥820 的 Enjoy Eco Card 搭 4 次 ¥240 區間就划算，週末 ¥620 只要 3
        次，多數遊客在午餐前就會達到。Enjoy Eco Card 居民和觀光客都能購買（不需護照），大阪地鐵各站的自動售票機都有販售；出示
        卡片還能在約 20 處景點享有折扣，但不適用於夢洲站。2 日券「Osaka Metro Pass」已停售，最接近的替代票券是 ¥1,200 的
        Yoh-okoshi 30h Pass。要比較各種票券，並看一日行程逐段計算的車資，請參考
        <Link href={METRO_PASS} style={L}>
          大阪地鐵一日券攻略
        </Link>
        。大阪周遊卡的免費設施之一
        <Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={L}>
          道頓堀遊船（Tombori River Cruise）
        </Link>
        距難波站步行 5 分鐘，每 30 分鐘從太左衛門橋碼頭出發。
      </>
    ),
    compareH3: "Enjoy Eco Card 與 Yoh-okoshi 30h Pass 比較",
    compareHeaders: ["", "Enjoy Eco Card", "Yoh-okoshi 30h Pass"],
    compareRows: [
      ["購買資格", "任何人（居民與觀光客）", "任何人，在 e METRO App 或 SURUTTO QRtto 網站購買"],
      ["價格", "平日 ¥820／週六、週日及國定假日 ¥620", "¥1,200"],
      ["兒童價格", "¥310", "¥600"],
      ["有效期間", "1 天", "首次使用起 30 小時；須於購買後 30 天內開始使用"],
      ["適用範圍", "大阪地鐵＋大阪市巴士", "僅限大阪地鐵（不能搭巴士）"],
      ["可到夢洲", "不可（夢洲站除外）", "可以"],
      ["景點折扣", "約 20 處觀光景點", "20 處以上設施"],
      ["販售", "車站自動售票機", "2026 年 10 月 1 日–2027 年 9 月 30 日"],
    ],
    compareNote: (
      <>
        最後查核：{CHECKED}，資料來自{ext(ECO_URL, "subway.osakametro.co.jp（Enjoy Eco Card）")}與
        {ext(DIGITAL_URL, "同站的數位票券頁面")}。
      </>
    ),
    whichH3: "哪一種票券適合您的行程？",
    whichHeaders: ["您的行程", "推薦", "原因"],
    whichRows: [
      ["週末或假日玩一天", "Enjoy Eco Card", "¥620，搭 ¥240 區間 3 次以上就划算，而且任何人都能購買。"],
      ["平日玩一天", "Enjoy Eco Card", "¥820，搭 ¥240 區間 4 次以上就划算，還能在約 20 處景點享有折扣。"],
      ["中午到隔天傍晚", "Yoh-okoshi 30h Pass", "¥1,200，首次使用起 30 小時；舊的 ¥1,800 2 日券已停售。"],
      ["一天只搭 2–3 次", "ICOCA／Suica", "這樣的搭乘次數，按次付費比任何一日券都便宜。"],
    ],
    cta: "在 Klook 購買大阪地鐵乘車券 →",
  },
  ic: {
    label: "IC 卡",
    h2: "在大阪使用 IC 卡：Suica 與 ICOCA",
    paras: [
      <>
        <strong>ICOCA</strong> 是 JR 西日本發行的關西地區 IC 卡。JR 東日本發行的 <strong>Suica</strong>
        在大阪也能全面使用，兩張卡在大阪地鐵、JR、電鐵、巴士與便利商店都能通用。
      </>,
      <>
        如果您已有在東京使用的 Suica，到大阪直接使用即可，不必另外購買 ICOCA。您也可以把 Suica 或 ICOCA 加入 iPhone 的「錢包」App；根據
        PASMO 的說明，在日本境外購買的 Android 手機一般不支援。押金、退卡與外國旅客專用卡的比較，請見
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
          日本交通卡攻略（Suica、PASMO、ICOCA 比較）
        </Link>
        。也可以在 Klook 預購實體 Suica，抵達前就準備好。
      </>,
    ],
    cta: "在 Klook 預購 Suica 交通卡 →",
  },
  routes: {
    label: "主要路線",
    h2: "前往主要景點怎麼搭",
    headers: ["目的地", "最近車站", "路線", "所需時間"],
    rows: [
      ["道頓堀", "難波", "步行", "5 分鐘"],
      ["日本環球影城", "大阪", "JR 夢咲線", "15 分鐘"],
      ["大阪城", "谷町四丁目", "大阪地鐵", "10 分鐘"],
      ["新世界", "動物園前", "大阪地鐵", "5 分鐘"],
      ["天保山", "大阪港", "大阪地鐵（中央線）", "20 分鐘"],
    ],
    note: "所需時間為從難波或表中最近車站出發的大約時間。IC 卡車資依距離而定。",
  },
  getting: {
    label: "抵達大阪",
    h2: "往返大阪的交通",
    paras: [
      <>
        <strong>從東京：</strong>東海道新幹線從東京站到新大阪約 2 小時 30 分鐘。希望號（Nozomi）最快，單程約 ¥14,000。持 JR
        Pass 的旅客在這段路線須搭光號（Hikari），約多花 20–30 分鐘。
      </>,
      <>
        <strong>從京都：</strong>搭 JR 新快速約 29 分鐘、¥580；京都到新大阪搭新幹線 13–15 分鐘。阪急（到大阪梅田 ¥410）與京阪（到淀屋橋
        ¥490）比較便宜，而且京都端的車站更靠近市中心。四條路線的比較請見
        <Link href="/zh-tw/guides/transport/osaka-to-kyoto" style={L}>
          大阪到京都交通
        </Link>
        。許多遊客住在大阪，再到京都一日遊。如果當天要搭京阪，
        <Link href={METRO_PASS} style={L}>
          大阪地鐵票券
        </Link>
        比較中也把京阪 ¥2,160 的 KYOTO-OSAKA SIGHTSEEING PASS（Osaka Metro 版）和 ¥820 的 Enjoy Eco Card 放在一起比較。
      </>,
      <>
        <strong>前往奈良：</strong>近鐵從大阪難波開往近鐵奈良。如果會搭近鐵兩次以上，
        <Link href="/zh-tw/guides/transport/kintetsu-rail-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
          近鐵電車周遊券攻略
        </Link>
        把 1day、2day、5day 周遊券與單程車票的價格做了比較。
      </>,
      <>
        <strong>從關西機場（KIX）：</strong>JR HARUKA 到新大阪約 50 分鐘（JR 西日本外國旅客專用的 HARUKA 單程車票 ¥1,900），到天王寺約
        30 分鐘。南海 Rapi:t 到難波最快 34 分鐘，使用南海的 Rapi:t 數位車票 ¥1,410；住宿在難波一帶的話，搭 Rapi:t 較合適（JR
        西日本、南海與關西機場資料，2026 年 11 月 23 日查核）。
        <Link href={AIRPORT} style={{ color: "var(--text)", fontWeight: 600 }}>
          關西機場到大阪市區交通
        </Link>
        的表格比較了搭電車、巴士與包車前往難波、梅田、新大阪與京都的方式，也包含伊丹機場；其中
        <Link href={`${AIRPORT}#by-destination`} style={{ color: "var(--text)", fontWeight: 600 }}>
          依目的地比較
        </Link>
        的表格中，前往日本環球影城的方式是 ¥1,800 的直達巴士。想住在樂園旁，
        <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
          日本環球影城飯店攻略（英文）
        </Link>
        整理了全部 7 家官方合作飯店，距大門步行 1–4 分鐘。
      </>,
    ],
    cta: "在 Klook 購買南海 Rapi:t（關西機場 → 難波）車票 →",
  },
  tips: {
    label: "實用提醒",
    h2: "在大阪移動的小提醒",
    items: [
      {
        title: "以難波和梅田為據點",
        desc: "大阪的主要景點大多離南邊的難波或北邊的梅田／大阪站很近。以這兩個據點來安排每天的行程，搭車時間就能減到最少。",
      },
      {
        title: "週末買 Enjoy Eco Card",
        desc: "週六或週日出遊時，Enjoy Eco Card 只要 ¥620 就能一整天無限次搭乘大阪地鐵，比搭 3 次單程還便宜。各站自動售票機都能購買。",
      },
      {
        title: "用 Google 地圖查詢路線",
        desc: "大阪由多家業者營運的路線，Google 地圖都能順利查詢：地鐵、JR 與電鐵會出現在同一次搜尋結果中，並顯示即時時刻、IC 卡車資與轉乘方式。",
      },
      {
        title: "道頓堀適合步行遊覽",
        desc: "難波的道頓堀與心齋橋一帶非常適合步行。抵達這一區後，就收起手機走路逛逛吧：街道適合行人，景點也很集中。",
      },
    ],
  },
  faq: [
    {
      q: "在大阪怎麼移動最方便？",
      a: `IC 卡（Suica 或 ICOCA）最方便。大阪地鐵、JR、電鐵與路線巴士都能使用，進出驗票閘門時感應卡片，就會自動扣除正確車資。如果一天要搭地鐵 4 次以上，請購買 Enjoy Eco Card：平日 ¥820，週六、週日及國定假日 ¥620（大阪地鐵，${CHECKED}查核）。`,
    },
    {
      q: "大阪一天的交通費大約多少？",
      a: "用 Enjoy Eco Card 無限次搭乘大阪地鐵與大阪市巴士，一天 ¥620–¥820（週末與平日價格）；用 ICOCA 則每趟 ¥190–¥390。一天走訪難波、大阪城、梅田與天王寺，單程車資合計 ¥1,010，因此買這張卡平日可省 ¥190，週末可省 ¥390。票價來自大阪地鐵，於 2026 年 11 月 20 日與 23 日查核。",
    },
    {
      q: "在大阪買一日券划算嗎？",
      a: "划算，而且比在東京更常划算。平日 ¥820 的 Enjoy Eco Card 搭 ¥240 區間 4 次以上就划算，整天觀光很容易達到；週六、週日及國定假日降為 ¥620，搭 3 次以上就划算。御堂筋線梅田到難波單程 ¥240。2 日券 Osaka Metro Pass（¥1,800）已停售；如果是中午到隔天傍晚，¥1,200 的 Yoh-okoshi 30h Pass 可在 30 小時內搭乘大阪地鐵。",
    },
    {
      q: "在大阪可以用 Suica 嗎？",
      a: "可以。Suica 可在大阪地鐵、JR 西日本與關西地區大部分電鐵使用。如果您已有在東京使用的 Suica，加值後就能直接在大阪使用，不必另外購買 ICOCA。兩張卡在全日本都能互通使用。",
    },
    {
      q: "Enjoy Eco Card 和 Yoh-okoshi 30h Pass，哪一張可以到夢洲？",
      a: `只有 Yoh-okoshi 30h Pass。大阪地鐵的 Enjoy Eco Card 頁面將夢洲站列為除外；¥1,200 的 Yoh-okoshi 30h Pass（兒童 ¥600）可在首次使用起 30 小時內搭乘含夢洲在內的大阪地鐵全線，但不能搭巴士，於 2026 年 10 月 1 日至 2027 年 9 月 30 日在 e METRO App 與 SURUTTO QRtto 網站販售。如果只在市區玩一天，¥620–¥820 的 Enjoy Eco Card 比較便宜。${CHECKED}查核。`,
    },
  ],
  related: [
    { href: "/zh-tw/guides/transport/kintetsu-rail-pass", title: "近鐵電車周遊券 2026：1、2、5 日券價格與是否划算" },
    { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿區域 2026：難波、梅田、新大阪比較（英文）" },
    { href: "/zh-tw/guides/attractions/osaka-castle-tickets", title: "大阪城天守閣門票 2026：票價、開放時間與御座船" },
    { href: "/zh-tw/guides/attractions/umeda-sky-building-tickets", title: "梅田藍天大廈空中庭園門票 2026：¥2,000、營業時間" },
    { href: "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "海遊館門票：成人 ¥2,700–3,500、兒童 ¥1,400 起" },
    { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出發京都奈良一日遊（英文）" },
    { href: METRO_PASS, title: "大阪地鐵一日券 2026：¥820 划算嗎？vs 大阪周遊卡" },
    { href: AIRPORT, title: "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
    { href: "/zh-tw/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公車、地鐵票價與一日券整理" },
    { href: "/guides/transport", title: "更多交通攻略（英文）→" },
    { href: "/zh-tw/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA vs 南海 Rapi:t 比較 2026：去難波搭哪個？" },
    { href: "/zh-tw/guides/attractions/usj-tickets-express-pass", title: "日本環球影城門票與快速通關（2026）：該買哪一種" },
  ],
  banner: {
    title: "預購 Suica 交通卡",
    desc: "大阪、京都、東京都能使用。不必在車站排隊購買，抵達後就能直接感應卡片通過驗票閘門。",
    cta: "在 Klook 購買 Suica →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwOsakaTransportationPage({ updated }: { updated: PageUpdated }) {
  return <OsakaTransportIntl copy={copy} updated={updated} />;
}
