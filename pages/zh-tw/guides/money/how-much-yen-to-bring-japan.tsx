import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import YenToBringIntl, {
  CUSTOMS_URL,
  EXT,
  JNTO_CARDS_URL,
  JNTO_CASHLESS_URL,
  JNTO_CURRENCY_URL,
  JP_BANK_URL,
  L,
  LT,
  METI_URL,
  REVOLUT_FEES_URL,
  SEVEN_BANK_URL,
  WISE_FEES_UK_URL,
  yenDates,
  yenTripPrepItems,
  type YenCopy,
} from "../../../../components/YenToBringIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Traditional Chinese (Taiwan) edition of /guides/money/how-much-yen-to-bring-japan (task
 * jtk-20261223-TR02). The same sections, tables, figures, check dates, Wise button and Klook products as
 * the English page; the layout is components/YenToBringIntl.tsx.
 *
 * Title: "去日本要換多少日幣" and "日本旅遊 現金" are the Taiwan phrasings (checked 22 Dec 2026 for the
 * task). Taiwan says 日幣; 日圓 appears in the body too. Every amount stays in yen.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/how-much-yen-to-bring-japan";
const D = yenDates(LOCALE);

const TITLE = "去日本要換多少日幣？每天現金 ¥3,000～¥5,000";
const H1 = "去日本要換多少日幣？日本旅遊現金每天 ¥3,000～¥5,000、7 天 ¥21,000～¥35,000";
const DESC =
  "去日本要換多少日幣？日本旅遊現金每天 ¥3,000～¥5,000，7 天 ¥21,000～¥35,000，2 週 ¥42,000～¥70,000。";

const faq = [
  {
    q: "去日本 7 天要換多少日幣？",
    a: `中等預算的一週約需現金 ¥21,000～¥35,000（精簡預算 ¥14,000～¥21,000，常上餐廳則 ¥35,000～¥56,000），另備抵達時用的 ¥10,000～¥20,000。住宿、便利商店、連鎖餐廳與新幹線都用信用卡支付。7-Eleven 的 ATM 以 IC 晶片每次可提領 ¥100,000（磁條為 ¥30,000），一次提領就夠一週；日本海關只要求申報超過 ¥1,000,000 的現金。${D.recheck}確認。`,
  },
  {
    q: "在日本每天需要多少日幣現金？",
    a: `精簡預算每天約 ¥2,000～¥3,000 現金，中等預算 ¥3,000～¥5,000，常上餐廳的舒適行程 ¥5,000～¥8,000。這是只收現金的場合要用的隨身現金，不是整天的預算。住宿、便利商店、連鎖餐廳、百貨公司與新幹線車資都能刷卡，因此在含住宿的東京中等預算一天 ¥14,030～¥20,540（價格於${D.budgetPage}確認）中，約 65～85% 可以刷卡。最低一級是以 ¥420～¥490 的吧檯餐廳一餐、¥200～¥800 的寺院門票、¥230 的公車車資與 ¥300～¥600 的投幣式置物櫃計算。`,
  },
  {
    q: "去日本 2 週要換多少日幣？",
    a: `中等預算的兩週約需現金 ¥42,000～¥70,000（精簡預算 ¥28,000～¥42,000，常上餐廳則 ¥70,000～¥112,000），其中只有 ¥10,000～¥20,000 需要在出發前準備，其餘每週一次在 7-Eleven 的 ATM 提領，每次可提領 ¥100,000（Seven 銀行，${D.today}確認）。不需要從第一天就把兩週的現金全部帶在身上。`,
  },
  // 29 Dec 2026 (jtk-20261229-C01): FAQ 4–5 now the 'is 5,000 / 3,000 yen a lot' questions, mirroring the English page.
  {
    q: "在日本 5,000 日幣算多嗎？",
    a: `當作一天的現金，算多：¥5,000 是中等預算每日隨身現金（¥3,000～¥5,000）的上限，因為住宿、便利商店、連鎖餐廳與新幹線車資都能刷卡。它足以支付 ¥420～¥490 的吧檯餐廳一餐、¥200～¥800 的寺院門票、¥230 的公車車資與 ¥300～¥600 的投幣式置物櫃，還有剩。但當作整天的預算就不夠：含住宿的東京中等預算一天為 ¥14,030～¥20,540（價格於${D.budgetPage}確認）。`,
  },
  {
    q: "在日本 3,000 日幣算多嗎？",
    a: `作為精簡預算一天（¥2,000～¥3,000）的現金已經足夠，也是中等預算一天的下限：¥420～¥490 的吧檯餐廳一餐、¥200～¥800 的寺院門票、¥230 的公車車資與 ¥300～¥600 的投幣式置物櫃，合計 ¥1,150～¥2,120。但這不是整天的預算：含住宿的東京精簡預算一天最多 ¥11,850（價格於${D.budgetPage}確認），所以 ¥3,000 是搭配信用卡使用的現金，不是單靠它過一天的金額。`,
  },
];

const copy: YenCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "去日本要換多少日幣" }],
  updatedPrefix: (label) => `更新於 ${label}`,
  heroSubtitle: (
    <>不是整趟旅行的花費，而是錢包裡該放多少日幣現金。住宿與長途交通先付清之後，這個金額會小很多。本頁只使用公開價格與官方說明，並註明每項的確認日期。</>
  ),
  badges: ["依旅行天數列出隨身現金", `官方數字於${D.official}確認`],
  answer: (
    <>
      <strong>
        去日本要換多少日幣：中等預算的行程每天約需現金 ¥3,000～¥5,000，7 天為 ¥21,000～¥35,000，2 週為 ¥42,000～¥70,000（精簡預算每天 ¥2,000～¥3,000，常上餐廳則 ¥5,000～¥8,000）。住宿、便利商店、連鎖餐廳與新幹線車資都用信用卡支付，因此只要帶著 ¥10,000～¥20,000 抵達，支付進市區的列車與第一天的花費，其餘到每次可提領 ¥100,000 的 7-Eleven ATM 提領（Seven 銀行，{D.recheck}確認）。
      </strong>
      在日本 ¥5,000 算多嗎？當作一天的現金，算多，那是中等預算隨身現金的上限；¥3,000 則足夠精簡預算的一天（¥2,000～¥3,000）。現金與信用卡、免稅購物、保險之間的關係，整理在
      <Link href="/guides/money" hrefLang="en" style={LT}>日本的錢與付款（英文）</Link>攻略中。
    </>
  ),
  sevenDay: {
    label: "7 天",
    h2: "去日本 7 天要換多少日幣？",
    para: (
      <>中等預算的一週需要現金 ¥21,000～¥35,000，另加抵達時的 ¥10,000～¥20,000；精簡預算為 ¥14,000～¥21,000，常上餐廳則為 ¥35,000～¥56,000。在 7-Eleven 的 ATM 提領一次（最多 ¥100,000）就夠任何一級的一週，因此不需要全部在台灣換好。</>
    ),
    arrivalLead: "現金與信用卡之後，接下來需要的是行動數據：",
    headers: ["7 天行程", "日幣現金", "代表什麼"],
    rows: [
      ["結論：中等預算的一週", "現金 ¥21,000～¥35,000，抵達時另備 ¥10,000～¥20,000", "在 7-Eleven ATM 提領一次即可"],
      ["精簡預算的一週", "¥14,000～¥21,000", "吧檯餐廳、寺院門票、公車與置物櫃"],
      ["常上餐廳的一週", "¥35,000～¥56,000", "加上可能只收現金的餐廳帳單"],
      ["Seven 銀行 ATM（7-Eleven）", "每次最多 ¥100,000（磁條為 ¥30,000）", "任何一級的一週都只需提領一次"],
      ["日本郵政銀行 ATM", "每次最多 ¥50,000；可能每次收 ¥220", "常上餐廳的一週需提領兩次"],
      ["日本海關", "超過 ¥1,000,000 的現金須申報", "遠高於任何一週的隨身現金"],
    ],
    note: (
      <>
        最後確認：{D.recheck}；
        <a href={SEVEN_BANK_URL} target="_blank" rel={EXT}>sevenbank.co.jp/intlcard/service.html</a>；
        <a href={JP_BANK_URL} target="_blank" rel={EXT}>jp-bank.japanpost.jp/en/ias/</a>；
        <a href={CUSTOMS_URL} target="_blank" rel={EXT}>customs.go.jp（FAQ 7305）</a>。每週金額為下方每日隨身現金的 7 倍；住宿、城市間的列車與已購買的門票假設以信用卡支付。
      </>
    ),
    cta: "申辦 Wise 卡，在 7-Eleven ATM 提領日幣 →",
  },
  tripPrep: {
    heading: "出發前付清，就不必從現金裡支出的項目",
    intro:
      "每日金額的前提是大筆的日幣支出已經付清。以下是通常會從隨身現金支付的項目：機場列車、市區地鐵、行動數據與一日遊，每一項都能在出發前以信用卡、用您自己的貨幣付款：",
    items: [
      {
        label: "成田特快（N'EX）來回車票",
        ctaLabel: "查看 N'EX 來回票 →",
        why: "旅程的第一筆車資，也是最常用剛在機場換好的現金支付的一筆。出發前先購買成田來回票，抵達當天的隨身現金就不必負擔這筆費用。",
      },
      {
        label: "京成 Skyliner 車票",
        ctaLabel: "查看 Skyliner →",
        why: "同一個選擇的上野、淺草方向：以您自己的貨幣購買對號座，不必從一開始帶的現金裡拿出 ¥2,000 左右。",
      },
      {
        label: "東京地鐵券（24／48／72 小時）",
        ctaLabel: "查看東京地鐵券 →",
        why: "短程地鐵在驗票閘門不一定能用海外發行的卡片付款，IC 卡加值機則收紙鈔與硬幣。出發前買好 24、48 或 72 小時票，東京市區的乘車就完全不必從隨身現金支出。",
      },
      {
        label: "Klook 日本 eSIM",
        ctaLabel: "查看 Klook eSIM →",
        why: "有行動數據，現金計畫就不必靠猜：餐廳收不收信用卡、最近的 7-Eleven ATM 在哪裡，都能用地圖查，不必到處找車站 Wi-Fi。",
      },
      {
        label: "JAPAN RAIL PASS（7、14 或 21 天）",
        ctaLabel: "在 Klook 查看 JR Pass 價格 →",
        why: "在多數日本旅行預算中，長途鐵路是最大的單項支出。抵達前先買好周遊卡，隨身現金就只用於每天的花費，不用於城市間移動。",
      },
      {
        label: "大阪周遊卡（1 日／2 日）",
        ctaLabel: "查看大阪周遊卡 →",
        why: "關西的對應項目：大阪 Metro 與市營巴士無限次搭乘，加上包含在內的設施入場，一整天的小額現金支出變成一筆信用卡付款。",
      },
      {
        label: "東京出發富士山與箱根一日遊",
        ctaLabel: "查看一日遊 →",
        why: "一日遊是隨身現金可能要負擔的最大一筆支出，而固定出發班次的巴士座位本來就無法在現場購買，必須在來日本之前購票。",
      },
      {
        label: "東京晴空塔門票",
        ctaLabel: "查看晴空塔門票 →",
        why: "展望台與博物館的門票可以預先付款；寺院與神社的門票則不行，所以下方的隨身現金是以寺院門票為基準，而不是展望台。",
      },
    ],
  },
  perDay: {
    label: "每天",
    h2: "在日本每天需要多少日幣現金？",
    para: (
      <>精簡預算每天 ¥2,000～¥3,000，中等預算 ¥3,000～¥5,000，舒適行程 ¥5,000～¥8,000。住宿與大筆支出都用信用卡，因此一天總花費中約三分之二到六分之五可以刷卡。</>
    ),
    headers: ["旅行類型", "每天的隨身現金", "東京一天總花費（含住宿）", "可刷卡的比例"],
    rows: [
      ["多數旅客的答案", "每天 ¥3,000～¥5,000，抵達時另備 ¥10,000～¥20,000", "¥14,030～¥20,540（東京中等預算的一天）", "約 65～85%"],
      ["精簡預算", "¥2,000～¥3,000", "最多 ¥11,850", "約 75～85%"],
      ["中等預算", "¥3,000～¥5,000", "¥14,030～¥20,540", "約 65～85%"],
      ["舒適行程（常上餐廳）", "¥5,000～¥8,000", "¥30,110 起", "約 75～85%"],
    ],
    note: (
      <>
        最後確認：{D.today}。一天總花費依據
        <Link href="/zh-tw/guides/money/japan-travel-budget" style={L}>日本旅遊每日預算</Link>
        的分級（營運商價格於{D.budgetPage}確認）；
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>東京旅遊花費（英文）</Link>
        中 2025 年東京旅客住宿、餐飲與交通每晚平均約 ¥17,960，落在中等預算的範圍內。可刷卡比例＝（一天總花費－隨身現金）÷ 一天總花費，四捨五入至 5%。信用卡使用：JNTO（日本國家旅遊局），
        <a href={JNTO_CARDS_URL} target="_blank" rel={EXT}>japan.travel/en/plan/credit-cards/</a> 與
        <a href={JNTO_CASHLESS_URL} target="_blank" rel={EXT}>/cashless-payments-in-japan/</a>；2025 年全國無現金支付比例 58.0%（經濟產業省，2026 年 3 月 31 日公布，
        <a href={METI_URL} target="_blank" rel={EXT}>meti.go.jp</a>）。
      </>
    ),
  },
  short: {
    label: "簡答",
    h2: "去日本旅遊需要多少日幣？",
    para: (
      <>抵達時 ¥10,000～¥20,000，之後精簡預算每天 ¥2,000～¥3,000，常上餐廳則到 ¥5,000～¥8,000；一週約 ¥14,000～¥56,000，到日本提領，而不是在台灣換好。3 天、7 天、14 天的完整表格在下方。</>
    ),
    items: [
      {
        h3: "日本旅遊要帶多少現金？",
        para: (
          <>
            只帶抵達時用的現金：¥10,000～¥20,000 足以支付航程、進市區的列車，以及信用卡或 ATM 出問題時的第一天。之後的現金在日本 ATM 提領，比在台灣的外幣兌換處換更划算，各兌換處的比較請見
            <Link href="/zh-tw/guides/money/currency-exchange-japan" style={L}>日本換匯攻略</Link>。
          </>
        ),
      },
      {
        h3: "日本旅客一天會花多少日幣？",
        para: (
          <>
            依公開價格，東京精簡預算的一天不含住宿約 ¥1,570～¥1,850，大部分可以刷卡（價格於{D.prices}確認）；現金部分為 ¥2,000～¥3,000。住宿、交通與餐飲分級的東京完整預算，請見
            <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>東京旅遊花費（英文）</Link>。
          </>
        ),
      },
      {
        h3: "在日本可以用 Wise 提領現金嗎？",
        para: (
          <>
            可以。Wise 卡可在 7-Eleven 的 Seven 銀行 ATM 與日本郵政銀行提領日幣，每月免費額度內（依卡片國家為 250 USD、GBP、EUR 或 400 AUD）免費，超過部分 2.69%，於{D.wise}確認；各國額度請見
            <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>日本使用 Wise 卡（英文）</Link>。日本機台本身的手續費另計，請見下方 ATM 表。
          </>
        ),
      },
    ],
  },
  whereNeeded: {
    label: "需要日幣的地方",
    para: (
      <>
        寺院與神社的門票只能付日幣（奈良東大寺 ¥800、長谷寺 ¥400、高德院與嚴島神社 ¥300，都是當場在入口付款）；投幣式置物櫃（¥300～¥600，JNTO 公布的範圍）、地方的市區公車（京都成人每趟均一 ¥230，自備零錢投幣或感應 IC 卡）、路邊攤與鄉下地區則以現金為備案，JNTO 提醒鄉下地區「許多地方可能仍只收現金，連飯店也是」。飯店、便利商店、百貨公司與市區計程車不需要現金；JNTO 也說明成田特快與新幹線車資可以刷卡，但「短程的列車與地鐵車資不一定能用」，這時要用的是 IC 卡，而不是現金。
      </>
    ),
    note: (
      <>官方說明與 ATM 數字於{D.official}確認；寺院門票於{D.admissions}；連鎖店與營運商價格於{D.prices}。本頁內容並非依據親身經驗撰寫，沒有來源公布的數字一律不列，也不估算。</>
    ),
  },
  quick: {
    label: "快速解答",
    sub: "每天的隨身現金",
    stats: [
      ["精簡預算", "每天 ¥2,000～¥3,000"],
      ["中等預算", "每天 ¥3,000～¥5,000"],
      ["常上餐廳", "每天 ¥5,000～¥8,000"],
    ],
    text: (
      <>
        <strong>帶 ¥10,000～¥20,000 出發，其餘在日本提領。</strong>Seven 銀行每次可提領 ¥100,000，兩週的隨身現金也只要去 ATM 一兩次；手續費是每次提領收取，而不是依金額，所以次數少、金額大比較省。不要一次帶著 14 天的現金，每次提領一週的量。
      </>
    ),
  },
  float: {
    label: "隨身現金",
    h2: "去日本 2 週要帶多少現金？",
    para: (
      <>從台灣帶 ¥10,000～¥20,000，中等預算的兩週再需 ¥42,000～¥70,000（精簡預算 ¥28,000～¥42,000，常上餐廳 ¥70,000～¥112,000），在日本每次提領一週的量，而不是在台灣換好。其他天數請見表格。這些是隨身現金：用於無法以其他方式付款的地方，並假設住宿、城市間交通與已購買的門票都已付清。</>
    ),
    headers: ["旅行天數", "精簡預算", "中等預算", "常上餐廳", "實際上代表什麼"],
    rows: [
      ["每天", "¥2,000～¥3,000", "¥3,000～¥5,000", "¥5,000～¥8,000", "每天早上帶在身上的金額，已預付的項目可從中扣除。"],
      ["3 天", "¥6,000～¥9,000", "¥9,000～¥15,000", "¥15,000～¥24,000", "任何一級提領一次就夠整趟旅行，第一次之後不必再去 ATM。"],
      ["7 天", "¥14,000～¥21,000", "¥21,000～¥35,000", "¥35,000～¥56,000", "任何一級都只需在 Seven 銀行提領一次（上限 ¥100,000）；常上餐廳時，以日本郵政銀行 ¥50,000 的上限需提領兩次。"],
      ["14 天", "¥28,000～¥42,000", "¥42,000～¥70,000", "¥70,000～¥112,000", "不要全部帶在身上。每次提領一週的量，ATM 手續費是每次提領收取，而不是依金額。"],
    ],
    note: (
      <>
        每日金額的計算方式，方便您核對：一餐公開價格 ¥420～¥490 的吧檯餐廳（日高屋中華蕎麥麵 ¥420、幸樂苑 ¥490，於{D.prices}確認）、一處 ¥200～¥800 的寺院或神社門票（{D.admissions}）、一兩趟京都均一 ¥230 的公車，以及 ¥300～¥600 的投幣式置物櫃（JNTO，{D.official}），合計約 ¥1,250～¥2,130，再進位到下午不會用完的金額。較高的級別把餐費與門票加倍，再加上市場攤位、短程計程車與可能只收現金的餐廳帳單。提領上限：Seven 銀行每次 ¥100,000，日本郵政銀行 50,000 日圓，皆於{D.official}確認。
      </>
    ),
  },
  cardEverywhere: {
    label: "只收現金",
    h2: "在日本到處都能刷卡嗎？",
    para: (
      <>
        不行。信用卡「在全國普遍可以使用」（JNTO），但寺院門票、小餐廳、路邊攤、投幣式置物櫃、地方公車與鄉下的店家仍要求現金或 IC 卡。JNTO 自己的建議是「隨時帶一些現金」。以下一覽哪裡需要現金、哪裡刷卡就夠；哪些驗票閘門與店家可以感應付款，請見
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={L}>日本感應支付（英文）</Link>：
      </>
    ),
    glanceHeaders: ["情境", "現金", "信用卡或 IC 卡"],
    glanceRows: [
      ["基本原則", "小額付款：門票、攤位、公車、置物櫃", "大額付款：飯店、新幹線、商店、計程車"],
      ["寺院與神社門票", "需要：預設為現金", "未公布"],
      ["鄉下的旅館、商店與公車", "需要：JNTO「可能仍只收現金，連飯店也是」", "出發前向各處確認（JNTO）"],
      ["投幣式置物櫃", "硬幣，¥300～¥600", "常可使用 IC 卡（JNTO）"],
      ["地方市區公車", "自備零錢（京都均一 ¥230）", "IC 卡；海外感應式信用卡通常不行"],
      ["短程地鐵與列車", "售票機或 IC 卡加值", "IC 卡；信用卡不一定能用（JNTO）"],
      ["路邊攤、小型吧檯餐廳", "常需要", "依店家而定"],
      ["飯店、便利商店、百貨公司", "不需要", "信用卡（營運商與 JNTO 公布）"],
      ["新幹線與成田特快", "不需要", "信用卡（JNTO）"],
      ["市區計程車", "不需要", "信用卡、IC 卡與條碼支付（東京 km Taxi）"],
    ],
    glanceNote: (
      <>
        最後確認：{D.today}；
        <a href={JNTO_CARDS_URL} target="_blank" rel={EXT}>JNTO 信用卡</a>、
        <a href={JNTO_CASHLESS_URL} target="_blank" rel={EXT}>JNTO 無現金支付</a>。營運商各列在下方表格中註明各自的確認日期。寺院、計程車、自動販賣機與市場的逐項說明，請見
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本現金與信用卡（英文）</Link>。
      </>
    ),
    detailIntro: (
      <>現金各列的細節與公開金額。這張表的重點在第三欄：約一半的場合有其他付款方式，其餘則沒有。</>
    ),
    detailHeaders: ["需要現金的地方", "公開金額", "可改用的付款方式"],
    detailRows: [
      [
        "寺院與神社門票",
        "入口付款的門票",
        "本頁列出的地點為 ¥200～¥800：奈良東大寺 ¥800、鎌倉長谷寺 ¥400、高德院 ¥300、嚴島神社 ¥300、廣島和平紀念資料館 ¥200。",
        `沒有。主要寺院與神社都沒有公布入口可用信用卡或 IC 卡，因此這是唯一一列「預設為現金」而非依官方說明的項目。門票於${D.admissions}依各處官方網站確認。`,
      ],
      [
        "投幣式置物櫃",
        "車站與景點",
        "每個 ¥300～¥600，為 JNTO 公布的範圍。",
        `常可使用 IC 卡：JNTO 表示「許多新式設施可以使用各種交通 IC 卡付款」。其他則用硬幣，並提醒熱門地點的置物櫃很快就會用滿。${D.official}確認。`,
      ],
      [
        "地方市區公車",
        "以京都市營巴士為例",
        "京都成人每趟均一 ¥230，下車時付款。",
        "交通 IC 卡，在司機旁的讀卡機感應；但海外感應式信用卡通常不能用，付現金則須自備零錢投入車資箱。",
      ],
      [
        "短程列車與地鐵",
        "單程票與 IC 卡加值",
        "東京 Metro IC 車資每趟 ¥178 起；購買 IC 卡本身需押金 ¥500。",
        `IC 卡可以搭乘，JNTO 也明確指出信用卡不一定能用：「短程的列車與地鐵車資不一定能用」。押金 ¥500 也是 JNTO 的數字，並說明 Welcome Suica 與 TOURIST PASMO 不需押金。${D.official}確認。`,
      ],
      [
        "路邊攤與市場店家",
        "以築地場外市場為例",
        "依店家而定，沒有單一答案可以列出。",
        `有時能刷卡，有時不行。築地場外市場官方店家介紹逐店列出付款方式，彼此不同：一家刀具店列出現金、信用卡、手機支付與交通 IC 卡，一家食品店列出現金與信用卡，刷卡需滿 ¥5,000。${D.prices}確認。`,
      ],
      [
        "小餐廳與食券機吧檯",
        "¥420～¥490 的一碗麵",
        "日高屋中華蕎麥麵 ¥420、幸樂苑 ¥490，沒有招牌的吧檯小店也落在這個公開價格範圍內。",
        `沒有可以引用的一致規則。JNTO 的建議最準確：「在日本，仍有許多地方需要現金」，以及「隨時帶一些現金」。連鎖店價格於${D.prices}確認；JNTO 於${D.official}確認。`,
      ],
      [
        "鄉下的住宿與設施",
        "三大都市以外",
        "因地而異，也是最可能一次用掉全部隨身現金的一列。",
        `出發前確認。JNTO 提醒「許多地方，特別是鄉下地區，可能仍只收現金，連飯店也是」，並請前往鄉下的旅客「出發前向住宿與設施確認，並準備一些現金」。${D.official}確認。`,
      ],
    ],
    sources: (
      <>來源：置物櫃的價格範圍、IC 卡押金 ¥500、短程車資的說明與鄉下地區的現金建議，皆出自 JNTO 的旅遊規劃頁面，於{D.official}確認；寺院與博物館門票出自各處官方網站，{D.admissions}；築地與連鎖餐廳的數字於{D.prices}。寺院一列沒有替代方式，因為沒有任何來源公布。</>
    ),
  },
  cardFine: {
    label: "刷卡就夠",
    h2: "隨身現金不必負擔的地方",
    para: <>每日金額之所以這麼低：以下五類占了一天花費的大部分，而且每一類都公布可以刷卡。</>,
    headers: ["地點", "營運商或 JNTO 公布的內容"],
    rows: [
      ["飯店", `東橫 INN 表示入住或退房時可用現金、信用卡、智慧型手機 QR Code 支付、會員點數或自家住宿券與禮券付款；事先在線上刷卡可折 ¥200。${D.prices}確認。`],
      ["便利商店", `7-Eleven 列出信用卡、品牌簽帳金融卡與品牌預付卡、交通 IC 電子錢包、nanaco、iD、QUICPay 與樂天 Edy，以及 PayPay、Alipay+、WeChat Pay 等條碼支付 App。${D.prices}確認。`],
      ["新幹線與機場特快", `JNTO：「成田特快（JR）與新幹線（JR）的車資可以刷卡」。這些也是出發前就能購買的車資，因此可以完全不從隨身現金支出。${D.official}確認。`],
      ["市區計程車", `東京的 km Taxi 列出 VISA、Mastercard、American Express、JCB、Diners Club 與 Saison；10 種交通 IC 卡與 iD；以及 10 種條碼支付 App。${D.prices}確認。`],
      ["百貨公司與連鎖商店", `JNTO：「國際品牌的信用卡、簽帳金融卡與預付卡在全國普遍可以使用」。${D.official}確認。`],
    ],
    after: (
      <>
        包含寺院、計程車、自動販賣機與市場攤位營運商說明的逐項整理，請見
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本現金與信用卡（英文）</Link>。手機付款與找 ATM 在離開飯店 Wi-Fi 後都需要行動數據，請在出發前透過
        <Link href="/zh-tw/guides/esim/best-esim-japan" style={L}>日本 eSIM 推薦</Link>準備好。
      </>
    ),
  },
  cashOrCard: {
    label: "現金或信用卡",
    h2: "日本是現金多還是刷卡多？",
    paras: [
      <>以金額來看是刷卡多，而且差距已經很明顯。經濟產業省公布 2025 年消費支出的無現金支付比例為 58.0%（¥162.7 兆），2024 年修正後為 52.5%，於 2026 年 3 月 31 日公布；無現金支付中信用卡占 82.7%，條碼支付占 10.2%。</>,
      <>這個統計看不出其餘 42% 在哪裡。它並非平均分布，而是集中在小型、獨立、經營較久的店家，寺院門票、市場攤位、小小的麵店吧檯與鄉下公車正是如此。旅客一天中待在這些地方的比例比居民高，所以無現金比例會低估旅客需要的現金。正確的結論不是「日本是現金國家」，而是「大額刷卡、小額付現」，這與多數國家正好相反。</>,
    ],
  },
  getYen: {
    label: "取得日幣",
    h2: "日幣在台灣換好帶去，還是到日本再提領比較好？",
    para: (
      <>
        到日本再提領。帶 ¥10,000～¥20,000 支付第一天，之後用簽帳金融卡在 7-Eleven 或郵局的 ATM 提領：外幣兌換處的成本藏在匯率裡，Wise 與 Revolut 則公布每月免費的 ATM 額度。如果仍想換現鈔，
        <Link href="/zh-tw/guides/money/currency-exchange-japan" style={L}>日本換匯攻略</Link>
        比較了機場與市區兌換處公告的匯率。取得日幣的方式與各營運商公布的費用如下：
      </>
    ),
    headers: ["取得日幣的方式", "營運商公布的內容", "上限", "確認日期"],
    rows: [
      ["多數旅客的最佳方式：在 7-Eleven ATM 用簽帳金融卡", "您卡片本身的手續費（在 Wise 或 Revolut 的免費額度內為 0），加上 ATM 螢幕顯示的金額。", "Seven 銀行每次 ¥100,000。", D.today],
      ["Seven 銀行 ATM（7-Eleven、機場）", "未公布金額。Seven 銀行說明有手續費的交易，每次交易收取。", "每次 ¥100,000；磁條為 ¥30,000。", D.today],
      ["日本郵政銀行 ATM（郵局）", "部分海外發行卡「可能收取 ATM 使用手續費（每次 ¥220，含稅）」，另加發卡機構的手續費。", "每次交易 50,000 日圓。", D.today],
      ["外幣兌換處（機場、市區）", "沒有另外可比較的手續費：成本含在牌告匯率中。JNTO 說明所有主要機場的入境大廳都設有兌換處。", "由兌換處決定。", D.today],
      ["Wise 卡（英國帳戶）", "每月 250 GBP 內免費，超過部分 2.69%；Wise 補充「部分 ATM 業者可能收取額外費用」。", "您帳戶的 ATM 上限。", D.today],
      ["Revolut 卡（英國 Standard 方案）", "每月 £200 內免費，之後每次提領 2%（Revolut Standard 收費表）。ATM 業者自己的手續費另計。", "您方案的 ATM 上限。", D.today],
    ],
    note: (
      <>
        最後確認：{D.today}。官方頁面：
        <a href={SEVEN_BANK_URL} target="_blank" rel={EXT}>Seven 銀行</a>、
        <a href={JP_BANK_URL} target="_blank" rel={EXT}>日本郵政銀行</a>、
        <a href={JNTO_CURRENCY_URL} target="_blank" rel={EXT}>JNTO 貨幣</a>、
        <a href={WISE_FEES_UK_URL} target="_blank" rel={EXT}>Wise 卡片費用（英國）</a>、
        <a href={REVOLUT_FEES_URL} target="_blank" rel={EXT}>Revolut Standard 收費</a>。額度依帳戶註冊國家而不同，其他國家請見
        <Link href="/guides/money/wise-vs-revolut-japan" hrefLang="en" style={L}>日本旅遊 Wise 與 Revolut 比較（英文）</Link>。
      </>
    ),
    whichAtm: (
      <>
        那麼該用哪台 ATM：便利商店或郵局的機台。JNTO 明確表示「可以在日本郵政銀行與 Seven 銀行的 ATM 提領現金」；Seven 銀行在 7-Eleven 店內與機場設有超過 28,000 台機台，接受 VISA、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、DISCOVER 與 Diners Club，並補充有這些標誌的部分卡片仍可能無法使用。各網路中只有日本郵政銀行公布金額：「可能收取 ATM 使用手續費（每次 ¥220，含稅）」，「單次交易提領上限為 50,000 日圓」，郵局機台週一至週六 7:00～23:00、週日與假日 7:00～21:00 營業。兩者皆於{D.atm}在營運商官方網站重新確認。
      </>
    ),
    atmHeaders: ["ATM 網路", "營運商對海外發行卡的手續費", "每次提領上限", "營業時間", "確認日期"],
    atmRows: [
      ["Seven 銀行（7-Eleven）", "未公布金額；Seven 銀行說明若有手續費，每次交易收取，並在您確認前顯示於螢幕。", "每次 ¥100,000；磁條為 ¥30,000。", "Visa 與 Mastercard 00:00～24:00。", D.atm],
      ["日本郵政銀行（郵局）", "部分海外發行卡「可能收取 ATM 使用手續費（每次 ¥220，含稅）」。", "「單次交易提領上限為 50,000 日圓」。", "郵局 ATM 週一至週六 7:00～23:00；週日、假日、1 月 1～3 日與 12 月 31 日 7:00～21:00。", D.atm],
      ["E-net（全家、唐吉訶德）", "未公布金額；由經手銀行決定，發卡機構可能另收手續費。", "IC 晶片 ¥100,000；磁條 ¥40,000。", "24 小時，全年無休。", D.atmGuide],
      ["Lawson 銀行（LAWSON）", "官方網站未確認。", "每次 ¥50,000。", "官方網站未確認。", D.atmGuide],
    ],
    atmNote: (
      <>
        來源：sevenbank.co.jp/intlcard/service.html 與 jp-bank.japanpost.jp/en/ias/（{D.atm}）；E-net 與 Lawson 銀行為
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 攻略（英文）</Link>
        確認的內容（{D.atmGuide}），該攻略也整理了接受的卡片品牌與 AEON 銀行的情況。除了機台的手續費，還要加上您自己銀行的每日上限與手續費。
      </>
    ),
    warning: (
      <>JNTO 另有一項值得事先規劃的提醒：「ATM 提領常會收費，費用可能依提領的時段而不同。並非所有 ATM 都是 24 小時。」不過機台的手續費只是費用的一半，另一半是您自己銀行的手續費，而且是按比例收取，整趟旅行的每次提領與每筆消費都會重複收。具備中間匯率與每月免費 ATM 額度的多幣別簽帳金融卡，是出發前就能決定的部分。</>
    ),
    cta: "出發前申辦 Wise 卡 →",
    after: (
      <>
        免費額度與超過後的費用依帳戶註冊國家而不同，因此數字整理在確認過的攻略中：額度與哪些日本 ATM 接受 Wise 卡，請見
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>日本使用 Wise 卡（英文）</Link>；五個網路的手續費、營業時間與上限，請見
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 攻略（英文）</Link>。無論帶什麼卡，都有一條規則：用信用卡提領現金屬於預借現金，通常有手續費，而且從第一天起計息。日幣請用簽帳金融卡提領。
      </>
    ),
  },
  workedOut: {
    label: "每天",
    h2: "每天的現金金額是怎麼算的？",
    paras: [
      <>精簡預算 ¥2,000～¥3,000，中等預算 ¥3,000～¥5,000，常上餐廳 ¥5,000～¥8,000。值得列出計算過程的是最低一級：¥420～¥490 的吧檯餐廳一餐、一處 ¥200～¥800 的門票、一兩趟 ¥230 的公車與 ¥300～¥600 的置物櫃，合計 ¥1,250～¥2,130，所以 ¥2,000～¥3,000 足以應付一天，還有餘裕。</>,
      <>
        這和一天的花費不是同一個數字。依公開價格，東京精簡預算的一天不含住宿約 ¥1,570～¥1,850：便利商店與連鎖麵店的三餐、兩三趟 ¥178 的地鐵，以及免費的東京都廳展望室，而且大部分可以刷卡。整趟旅行實際花費的逐項、分級整理，請見
        <Link href="/zh-tw/guides/money/japan-travel-budget" style={L}>日本旅遊每日預算</Link>
        ；本頁只談其中必須用紙鈔與硬幣支付的部分。價格於{D.prices}確認。
      </>,
    ],
  },
  trains: {
    label: "列車",
    h2: "搭列車可以不用現金嗎？",
    paras: [
      <>長途可以；短程只能用 IC 卡。JNTO 說明成田特快與新幹線車資可以刷卡，同時也說明「短程的列車與地鐵車資不一定能用」。Suica 或 PASMO 可以補上這個缺口：JNTO 說明押金為「購買卡片時 500 日圓」，並指出 Welcome Suica 與 TOURIST PASMO 不需押金。</>,
      <>
        剩下的問題在加值：IC 卡讓驗票閘門不需要現金，但多數路線的加值機仍收硬幣與紙鈔。解決方法有兩種：出發前買好 24、48 或 72 小時的地鐵車票，或使用手機版 IC 卡，在 App 內用信用卡加值。各城市可用哪張 IC 卡、閘門以外還能付什麼，請見
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={L}>日本交通 IC 卡</Link>攻略。{D.official}確認。手機版 IC 卡在 App 內加值需要行動數據，出發前在台灣裝好的 eSIM 抵達日本就能用，哪一款適合請見
        <Link href="/zh-tw/guides/esim/best-esim-japan" style={L}>日本 eSIM 推薦</Link>。
      </>,
    ],
  },
  taxFree: {
    label: "2026 年 11 月 1 日起",
    h2: "免稅購物現在結帳時要先付更多",
    paras: [
      <>有一項變更值得在決定隨身現金時考慮。自 2026 年 11 月 1 日起，免稅購物與日本消費者一樣以含稅全額結帳，10% 不再於結帳時扣除，而是在機場由海關確認商品將帶出境後退還。非居民護照每家店每天稅前 ¥5,000 以上的門檻不變。因此購物當天要比以前先多付約 10%，之後再退回。規定於{D.taxfree}確認。</>,
      <>
        實用的結論是：購物日是刷卡日，而不是付現日。退稅必須能對應到購買紀錄，金額也大到不適合從隨身現金支付。手續、可透過 Visit Japan Web 辦理海關手續的 7 座機場，以及無法退稅的情況，請見
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>日本免稅購物（英文）</Link>。
      </>,
    ],
  },
  exchange: {
    label: "出發前",
    h2: "日幣要在出發前換好嗎？",
    paras: [
      <>在台灣只換 ¥10,000～¥20,000。這足以支付航程、進市區的列車，以及信用卡或 ATM 出問題時的第一天；超過的部分，等於為日本 ATM 能以更接近市場匯率提供的錢，付出兌換處的價差。JNTO 說明「所有主要機場的入境大廳都設有兌換處」，所以就算沒帶日幣抵達，也還有辦法處理。{D.official}確認。</>,
      <>
        哪裡的匯率最差、機場與市區兌換處實際收多少、與提領相比如何，請見
        <Link href="/zh-tw/guides/money/currency-exchange-japan" style={L}>日本換匯攻略</Link>。若還在選擇用哪張卡帶錢，
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={L}>日本旅遊信用卡推薦</Link>
        比較了決定上表每次提領成本的費用結構。
      </>,
      <>
        有一項費用是現金無法應付的：醫院。JNTO 說明診所通常只收現金，只有大型醫院接受刷卡，並列出 ¥7.5 million（750 萬日圓）與 ¥10 million（1,000 萬日圓）的治療案例。是否需要保險、沒有保險的旅客第一次看診要花多少，請見
        <Link href="/zh-tw/guides/money/japan-travel-insurance" style={L}>去日本需要旅遊保險嗎</Link>；保費與該選哪一家，請見
        <Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={L}>日本旅遊保險推薦</Link>。
      </>,
    ],
  },
  esimLead: "日幣準備好了？抵達前先準備行動數據。",
  tips: {
    label: "實用建議",
    h2: "在日本如何管理隨身現金",
    items: [
      "盡早在便利商店把 ¥10,000 紙鈔換開。門票、置物櫃與車資箱需要硬幣與 ¥1,000 紙鈔，找不開 ¥10,000 的攤位就買不了東西。",
      "把一張 ¥10,000 紙鈔放在錢包以外的地方。信用卡被拒時，這一張決定了那只是不方便，還是變成麻煩。",
      "提領次數少、金額大：ATM 手續費是每次提領收取，提領四次 ¥25,000 要付四次手續費，提領一次 ¥100,000 只付一次。",
      "離開城市前先提領現金。接受海外發行卡的五個網路都是便利商店與郵局的網路，而山區小鎮與小島上的數量較少。",
      "IC 卡加值多一點。短程列車、許多投幣式置物櫃、便利商店與自動販賣機都能用，IC 卡裡的每一日圓，都是不必在車資箱前數零錢的一日圓。",
    ],
  },
  faq,
  related: [
    { href: "/guides/money/tokyo-trip-cost", title: "東京旅遊花費 2026：每天、5 天與 7 天合計（英文）" },
    { href: "/guides/money/wise-vs-revolut-japan", title: "日本旅遊 Wise 與 Revolut 比較 2026（英文）" },
    { href: "/guides/money/revolut-card-japan", title: "在日本使用 Revolut：手續費與 ATM 2026（英文）" },
    { href: "/zh-tw/guides/money/currency-exchange-japan", title: "在日本換日幣哪裡划算？機場換匯、ATM 領日幣比較 2026" },
    { href: "/guides/money/cash-vs-card-japan", title: "日本現金與信用卡 2026（英文）" },
    { href: "/guides/money/atms-in-japan", title: "日本 ATM：海外發行卡與手續費 2026（英文）" },
    { href: "/zh-tw/guides/money/japan-travel-budget", title: "日本自由行預算一天多少？2026 日本旅遊費用・交通費整理" },
    { href: "/guides/money/wise-card-japan", title: "日本使用 Wise 卡 2026：ATM 手續費與免費額度（英文）" },
    { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通 IC 卡 2026：Suica、PASMO 與 ICOCA" },
    { href: "/guides/money/tax-free-shopping-japan", title: "日本免稅購物 2026：¥5,000 門檻與新的機場退稅（英文）" },
    { href: "/guides/money", title: "日本的錢與付款攻略總覽（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwHowMuchYenToBringJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <YenToBringIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          heading={copy.tripPrep.heading}
          intro={copy.tripPrep.intro}
          items={yenTripPrepItems(LOCALE, copy.tripPrep.items)}
        />
      }
    />
  );
}
