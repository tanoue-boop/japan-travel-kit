import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import CurrencyExchangeIntl, {
  CHECKED_ISO,
  GAP_RANGE,
  GPA_RATE_URL,
  HANEDA_EXCHANGE_URL,
  JAPAN_POST_URL,
  L,
  NARITA_EXCHANGE_URL,
  PLAIN_REL,
  R,
  REVOLUT_CHECKED_ISO,
  REVOLUT_URL,
  SEVEN_BANK_URL,
  WCS_RATE_URL,
  WISE_CHECKED_ISO,
  WISE_FEES_URL,
  WISE_FREE_UK,
  WISE_MID_URL,
  WISE_REL,
  WISE_URL,
  WISE_VERIFIED,
  dl,
  prepItems,
  type CurrencyExchangeCopy,
} from "../../../../components/CurrencyExchangeIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese (Taiwan) edition of /guides/money/currency-exchange-japan (task
 * jtk-20261229-TR01). The same sections, tables, figures, check dates, Wise links and Klook
 * products as the English page; the layout and the figures are components/CurrencyExchangeIntl.tsx.
 *
 * Title: "換日幣哪裡划算" with "日幣換匯", "機場換匯" and "外幣 ATM" (supertaste, uptogo, funliday,
 * cashbackisl; checked 28 Dec 2026). The amount question stays with how-much-yen-to-bring-japan
 * (去日本要換多少日幣); this page is where and how to get yen.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/currency-exchange-japan";
const CHECKED = dl(CHECKED_ISO, LOCALE);
const REV = dl(REVOLUT_CHECKED_ISO, LOCALE);
const WISE_CHK = dl(WISE_CHECKED_ISO, LOCALE);
const DAY = "12月9日";
const EN = "（英文）";
const X = { target: "_blank", rel: PLAIN_REL } as const;

const TITLE = "在日本換日幣哪裡划算？機場換匯、ATM 領日幣比較 2026";
const H1 = "在日本換日幣哪裡划算？機場換匯 vs 外幣 ATM 領日幣手續費比較 2026";
const DESC = `日幣換匯 2026：${DAY} $1 在成田機場換 ${R.usd.airport}，中間匯率 ${R.usd.mid}。用 Wise 卡在 7-Eleven 外幣 ATM 領日幣更划算。`;

const faq = [
  {
    q: "在日本哪裡換日幣最划算？",
    a: `用 Wise 或 Revolut 這類以中間匯率換匯的卡片，在 7-Eleven（Seven 銀行）或日本郵政銀行 ATM 領日幣。2026年12月9日，外幣兌換處 $1 換 ${R.usd.airport}（成田機場 GPA）或 ${R.usd.city}（東京 World Currency Shop），同一天上午 Wise 匯率換算器的中間匯率為 ${R.usd.mid}，透過外幣兌換處換得的日幣少了 2.7–3.0%。日本郵政銀行對海外發行的卡片每次提領最高收取 ¥220；Seven 銀行則未公布統一的手續費金額。`,
  },
  {
    q: "在日本機場換日幣比較便宜嗎？",
    a: `與市區兌換處的成本幾乎沒有差別，兩者的換匯成本都比 ATM 提領高。2026年12月9日，成田 GPA 櫃檯 $1 換 ${R.usd.airport}，東京 World Currency Shop 換 ${R.usd.city}，相差 0.3%，$1,000 約差 ¥490。歐元相差 0.4%、英鎊相差 0.1%，而兩家兌換處依幣別都比中間匯率低 2.7–6.4%。`,
  },
  {
    q: "晚上能在日本機場換日幣嗎？",
    a: "羽田可以：羽田機場官網列出第 3 航廈入境大廳（2F）的日本機場航廈公司外幣兌換處（Japan Airport Terminal Foreign Currency Exchange）為 24 小時營業，但即使是 24 小時櫃檯，深夜仍會因設備維護而短暫停止服務。成田第 1 航廈北翼 1F 的 GPA 櫃檯營業時間為 07:00–22:00，第 2 航廈本館的自動換匯機則可在 00:00–24:00 使用（2026年12月9日確認）。Seven 銀行 ATM 24 小時皆可使用 Visa 與 Mastercard 卡片提領。",
  },
  {
    q: "在日本 7-Eleven ATM 用海外發行的卡片，一次能領多少？",
    a: "Seven 銀行說明，海外發行卡片每次提領上限為 ¥100,000，磁條交易為 ¥30,000，Visa 與 Mastercard 可在 00:00–24:00 使用。如需支付手續費，則按交易次數收取，但未公布統一的手續費金額。日本郵政銀行 ATM 每筆交易上限為 ¥50,000，每次可能收取 ¥220（含稅）手續費。兩者皆於2026年12月9日確認；發卡銀行本身的限額與手續費另計。",
  },
  {
    q: "去日本前需要先換日幣嗎？",
    a: "只需先換 ¥10,000–¥20,000 作為抵達後頭幾個小時的備用金，其餘在 7-Eleven 或日本郵政銀行 ATM 提領。外幣兌換處的換匯成本已反映在匯率中，2026年12月9日成田機場與東京市區兌換處的匯率都比中間匯率低 2.7–6.4%；用採用中間匯率的卡片在 ATM 提領，只需支付卡片手續費與 ATM 手續費。機場列車、周遊券、行程與 eSIM 都能在出發前用信用卡付款，備用金還能再少一些。",
  },
];

const copy: CurrencyExchangeCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "在日本換日幣哪裡划算" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: (
    <>
      整理12月9日機場與市區兌換處的匯率、各銀行公布的 ATM 提領限額與手續費，以及可在抵達日本前先付款、減少日幣兌換需求的項目。
    </>
  ),
  badges: [`${CHECKED}確認`, "各種方式比較", "手續費試算工具"],
  answer: (
    <>
      <strong>
        在日本換日幣最划算的方式不是兌換處，而是用 Wise 這類以中間匯率換匯的卡片，在 7-Eleven（Seven 銀行）或日本郵政銀行 ATM 提領：2026年12月9日，在成田機場的 GPA
        櫃檯以美元現鈔換匯，$1 可兌換 {R.usd.airport}，在東京的 World Currency Shop 可兌換 {R.usd.city}，分別比中間匯率 {R.usd.mid} 低{" "}
        {R.usd.airportGap} 與 {R.usd.cityGap}；ATM 提領的成本則是發卡機構收取的手續費，加上日本郵政銀行每次最高 ¥220 的 ATM 手續費。
      </strong>{" "}
      以美元換匯為例，市區兌換處的匯率僅比機場優惠約 0.3%（$1,000 約 ¥490），英鎊為 0.1%，而英鎊在兩處都比中間匯率低 6.4%。在 ATM 請選擇以日幣扣款：若選擇以本國貨幣結帳（DCC），會以
      ATM 業者的匯率換算，而不是發卡機構的匯率。Wise 卡以中間匯率換匯（{DAY} $1 為 {R.usd.mid}），可在下文介紹的 7-Eleven 與日本郵政銀行 ATM 提領日幣。
    </>
  ),
  answerCta: "申辦 Wise 卡 →",
  options: {
    label: "各種方式比較",
    h2: "在日本用 ATM 領日幣好，還是去兌換處換匯好？",
    intro: (
      <>
        用以中間匯率換匯的卡片在 ATM 提領較好：2026年{DAY}外幣兌換處的換匯成本已反映在匯率中，為 {GAP_RANGE}；ATM 提領的成本則是卡片公布的手續費加上 ATM
        本身的手續費。ATM 業者會公布提領限額與手續費；外幣兌換處的換匯成本已反映在匯率中，GPA 與 World Currency Shop 每天公布匯率。
      </>
    ),
    arrivalLead: "準備好現金與信用卡之後，接下來需要的是行動數據：",
    headers: ["取得日幣的方式", "成本（手續費與匯率）", "時間", "適合誰"],
    rows: [
      {
        option: "結論",
        conclusion: true,
        cost: `ATM＋採用中間匯率的卡片：卡片本身的手續費加上 ATM 手續費（日本郵政銀行如有收費，手續費為 ¥220）。各外幣兌換處：匯率內含 ${GAP_RANGE} 的換匯成本（${DAY}）。`,
        hours: "7-Eleven ATM 24 小時皆可使用 Visa 與 Mastercard 卡片提領",
        bestFor: "所有旅客：大部分現金透過 ATM 提領，只在外幣兌換處兌換少量備用金",
      },
      {
        option: "在 7-Eleven／日本郵政銀行 ATM 使用 Wise 或 Revolut 卡",
        cost: `中間匯率（${DAY} Wise 為 $1 兌 ${R.usd.mid}）加上卡片手續費。Wise 英國：每月 250 GBP 以內免費，超過收 2.69%。Revolut 英國 Standard 方案：每月提領 £200 或 5 次以內免手續費，超過額度收取 2% 手續費（Revolut 公布的數字，${REV}）。`,
        hours: "與下方 ATM 相同",
        bestFor: "出發前能申辦卡片的人：無論換匯金額多少，成本都是最低的",
      },
      {
        option: "Seven 銀行 ATM（7-Eleven），任何海外發行的卡片",
        cost: "如需支付手續費，則按提領次數收取，Seven 銀行未公布統一的手續費金額。依發卡機構採用的匯率換算：請選擇日幣，不要選擇以本國貨幣結帳（DCC）。每次提領上限 ¥100,000（磁條交易為 ¥30,000）。",
        hours: "Visa 與 Mastercard 00:00–24:00；超過 28,000 台，包含成田、羽田與關西機場",
        bestFor: "晚上抵達，以及在郵局營業時間以外提領的人",
      },
      {
        option: "日本郵政銀行 ATM",
        cost: "海外發行的卡片每次可能收取 ¥220（含稅）。每筆交易上限 ¥50,000。",
        hours: "郵局 ATM：週一至週六 7:00–23:00，週日及國定假日 7:00–21:00（依機台而異）",
        bestFor: "郵局比 7-Eleven 更近的鄉村地區",
      },
      {
        option: "市區外幣兌換處（東京 World Currency Shop）",
        cost: `$1 兌 ${R.usd.city}，比中間匯率低 ${R.usd.cityGap}（${DAY} 11:00）。沒有另收手續費，換匯成本已反映在匯率中。週末與國定假日不更新匯率。`,
        hours: "營業時間依門市而異",
        bestFor: "兌換手邊已有的本國貨幣紙鈔",
      },
      {
        option: "機場兌換櫃檯（成田 GPA；羽田第 3 航廈）",
        cost: `GPA $1 兌 ${R.usd.airport}，比中間匯率低 ${R.usd.airportGap}（${DAY} 10:59）。GPA 表示不收手續費；成田與羽田的其他業者只在櫃檯公布匯率。`,
        hours: "成田第 1 航廈 1F GPA 07:00–22:00；羽田第 3 航廈 2F 入境大廳（日本機場航廈公司）24 小時",
        bestFor: "抵達時先準備 ¥10,000–¥20,000 的備用金，以防卡片無法在 ATM 提領",
      },
    ],
    note: (
      <>
        最後確認：{CHECKED}。同日其他幣別的兌換處匯率（{DAY}，約 11:00）：歐元在 GPA 成田為 {R.eur.airport}、World Currency Shop 為 {R.eur.city}，中間匯率{" "}
        {R.eur.mid}（分別低 {R.eur.airportGap} 與 {R.eur.cityGap}）；英鎊為 {R.gbp.airport} 與 {R.gbp.city}，中間匯率 {R.gbp.mid}（分別低{" "}
        {R.gbp.airportGap} 與 {R.gbp.cityGap}）。兩家都表示公布的匯率僅供參考，請於櫃檯確認。資料來源：
        <a href={GPA_RATE_URL} {...X}>GPA 今日匯率</a>、
        <a href={WCS_RATE_URL} {...X}>World Currency Shop 匯率</a>、
        <a href={WISE_MID_URL} {...X}>Wise 中間匯率</a>、
        <a href={NARITA_EXCHANGE_URL} {...X}>成田機場外幣兌換</a>、
        <a href={HANEDA_EXCHANGE_URL} {...X}>羽田機場外幣兌換</a>、
        <a href={SEVEN_BANK_URL} {...X}>Seven 銀行</a>、
        <a href={JAPAN_POST_URL} {...X}>日本郵政銀行</a>與
        <a href={WISE_URL} target="_blank" rel={WISE_REL}>Wise 卡</a>。Revolut 的數字取自本站的
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>在日本使用 Revolut 卡{EN}</Link>（{REV}確認）。哪些 ATM 接受海外發行的卡片、位置在哪裡，請見
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 攻略{EN}</Link>；該帶哪張卡，請見
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={L}>日本旅遊信用卡推薦</Link>。
      </>
    ),
  },
  bookingLead: "換匯計畫確定後，抵達前也先準備好行動數據。",
  fee: {
    label: "手續費比較",
    h2: "每種取得日幣的方式，實際成本是多少？",
    intro: (
      <>
        外幣兌換處的換匯成本為換匯金額的 2.7–6.4%，這是 GPA 與 World Currency Shop 在2026年12月9日美元、歐元、英鎊匯率呈現的範圍；ATM
        的成本則是卡片公布的手續費。下方工具不是以當天的匯率，而是以公開的一般手續費資料（2026年9月）計算：輸入要換匯的 USD、EUR 或 GBP 金額，就能看到每種方式換到多少日幣，以及因手續費與匯差損失多少金額。
      </>
    ),
  },
  best: {
    label: "推薦排名",
    h2: "在日本哪裡換日幣最划算？",
    intro: (
      <>
        用不收國外交易服務費的卡片，在 7-Eleven 或日本郵政銀行 ATM 提領：這是旅客可用的方式中最接近中間匯率的組合，而2026年12月9日最划算的兌換處，美元仍比中間匯率低{" "}
        {R.usd.cityGap}。其次是預先儲值 Wise 或 Revolut 卡，各外幣兌換處都是最後的選擇。
      </>
    ),
    ways: [
      {
        title: "ATM 提領（匯率最好）",
        body: "在日本 ATM 領出日幣時由發卡機構進行幣別換算，因此只要卡片以中間匯率換匯，成本就是卡片公布的手續費加上 ATM 本身的手續費，而不是 2.7–6.4% 的匯差。可使用海外發行卡片的兩大 ATM 網路是 Seven 銀行（設在 7-Eleven 內，超過 28,000 台，Visa 與 Mastercard 00:00–24:00，每次提領 ¥100,000）與日本郵政銀行（每筆交易 ¥50,000，每次可能收取 ¥220）。",
      },
      {
        title: "Wise／Revolut（預先儲值的卡片）",
        body: "出發前在 Wise 或 Revolut 帳戶內換成日幣，匯率就先以中間匯率加上卡片本身的手續費確定，之後同一張卡可在商店付款，也能在上述 ATM 提領。免費額度依方案及帳戶註冊國家而異，因此手續費數字整理在 Wise 與 Revolut 的攻略中，這裡不重複。",
      },
      {
        title: "外幣兌換處（最後的選擇）",
        body: `無論在本國或日本，銀行、郵局與合法的外幣兌換處都能兌換現金，但換匯成本已反映在匯率中。2026年12月9日，成田 GPA $1 換 ${R.usd.airport}，東京 World Currency Shop 換 ${R.usd.city}，比中間匯率 ${R.usd.mid} 低 ${R.usd.airportGap} 與 ${R.usd.cityGap}；英鎊兩處都低約 6.4%。機場與市區只差 0.1–0.4%，所以兌換處不論在哪裡，成本結構都一樣：只用來換少量備用金。`,
      },
    ],
  },
  airport: {
    label: "應避免的地方",
    h2: "在日本機場可以換日幣嗎？",
    paras: [
      <>
        可以。成田與羽田都有人工兌換櫃檯與自動換匯機，羽田第 3 航廈入境大廳的櫃檯 24 小時營業；換匯成本已反映在匯率中，2026年12月9日成田 GPA 門市的匯率為 $1 兌{" "}
        {R.usd.airport}，比中間匯率低 {R.usd.airportGap}。
      </>,
      <>
        成田機場官網列出 GPA、千葉銀行、京葉銀行與 Travelex（第 1 航廈北翼 1F 的 GPA 營業時間為 07:00–22:00，第 2 航廈本館的自動換匯機為 00:00–24:00）。羽田機場官網列出日本機場航廈公司（Japan Airport Terminal）外幣兌換處、Travelex
        與 Shinhan Bank Japan，並說明即使是 24 小時櫃檯，深夜仍會因設備維護而短暫停止服務（兩者皆於{CHECKED}確認）。Seven 銀行列出成田、羽田、關西、新千歲、中部、福岡與那霸機場的
        ATM，抵達後用這些 ATM 首次提領日幣，成本更低。飯店櫃檯與「免手續費」兌換處也一樣，換匯成本已反映在匯率中。
      </>,
    ],
    headers: ["地點", "為什麼應避免"],
    rows: [
      ["機場兌換櫃檯", "成田 GPA 美元比中間匯率低 3.0%、英鎊低 6.4%（2026年12月9日），換匯成本已反映在匯率中"],
      ["飯店櫃檯", "飯店自訂匯率；兌換現金前請先確認匯率，並與中間匯率比較"],
      ["「免手續費」兌換處", "沒有手續費項目不代表沒有成本：換匯成本已反映在匯率中"],
      ["百貨公司兌換處", "與兌換處相同的方式，換匯成本已反映在公布的匯率中"],
      ["日本的外商銀行 ATM", "國際 ATM 網路的手續費差異很大；請改用 7-Eleven 或日本郵政銀行"],
    ],
    note: <>2026年12月9日機場與市區兌換處只差 0.1–0.4%；真正的成本差距，在於外幣兌換處換匯與使用採用中間匯率的卡片在 ATM 提領這兩種方式之間。</>,
  },
  cheaper: {
    label: "比兌換處更便宜",
    h2: "怎樣換日幣，成本才會比兌換處低？",
    paras: [
      <>選擇費用透明的換匯方式：使用以公開匯率換匯、手續費另行標示的卡片，並把現金提領控制在卡片的 ATM 免手續費提領額度內。</>,
      <>
        兌換處的成本藏在匯率裡，所以看不出自己付了多少。Wise 在費用頁面說明採用「{WISE_VERIFIED.rateClaim}」（即時中間匯率，另收金額明確的小額換匯手續費），不會在匯率中額外加價（{WISE_CHK}確認）。
      </>,
      <>
        仍需要的現金，重點在卡片的 ATM 免手續費提領額度，而額度依帳戶註冊國家而異：Wise 英國卡片頁面顯示每月 {WISE_FREE_UK} 以內免費提領，超過部分收取{" "}
        {WISE_VERIFIED.overAtmFeeUk}（{WISE_CHK}確認）。出發前請在 App 中確認您所在國家的額度，並在額度內一次提領較大的金額。各國額度、Seven 銀行與日本郵政銀行的限額，以及
        Suica 加值規則，請見
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在日本使用 Wise 卡{EN}</Link>攻略中的表格。
      </>,
    ],
    cta: "申辦 Wise 卡 →",
    guideCta: "看 Wise 卡攻略（英文）→",
    guideHref: "/guides/money/wise-card-japan",
  },
  howMuch: {
    label: "規劃",
    h2: "去日本需要多少現金？",
    para: (
      <>
        抵達時約 ¥10,000–¥20,000，之後，一般預算可準備每天 ¥3,000–¥5,000 的現金（節省型預算 ¥2,000–¥3,000，常上餐廳則 ¥5,000–¥8,000），從 ATM 分次補充，而不是一次全部換好。每天的表格、3 天、7 天、14
        天的合計，以及仍需要現金的地方，請見
        <Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={L}>去日本要換多少日幣</Link>；逐項計算的東京旅費，請見
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={L}>東京旅費攻略{EN}</Link>。
      </>
    ),
  },
  cards: {
    label: "推薦卡片",
    h2: "在日本提領日幣，用哪張卡最划算？",
    para: (
      <>
        以中間匯率換匯、手續費另行標示的卡片：Wise 英國卡每月 {WISE_FREE_UK} 以內免費提領，超過收取 {WISE_VERIFIED.overAtmFeeUk}（{WISE_CHK}確認），日本 ATM
        本身的手續費另計：日本郵政銀行每次可能收取 ¥220（含稅），Seven 銀行則沒有公布單一金額（兩者皆於{CHECKED}確認）。各卡的手續費與每月額度比較，請見
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={L}>日本旅遊信用卡推薦</Link>；各卡詳細內容請見
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>在日本使用 Wise 卡{EN}</Link>與
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>在日本使用 Revolut 卡{EN}</Link>。
      </>
    ),
  },
  before: {
    label: "策略",
    h2: "去日本前要先換日幣嗎？",
    paras: [
      <>
        只換少量備用金 ¥10,000 至 ¥20,000，目的只是抵達後第一個小時不必急著找 ATM。出發前就兌換大部分現金，等於這些金額都須承擔外幣兌換處的匯差成本（2026年12月9日在日本為
        2.7–6.4%；請將本國兌換處的匯率與中間匯率比較），而成田、羽田與關西機場的 7-Eleven ATM 一抵達就能領日幣。依旅行天數估算備用金，請見
        <Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={L}>去日本要換多少日幣</Link>。
      </>,
      <>
        這筆備用金用來支付找到 ATM 之前的第一筆消費；若機場列車、地鐵周遊券與 eSIM 已經
        <a href="#pay-before-you-land" style={L}>在抵達前付款</a>，需要的就更少。其餘請在 7-Eleven（Seven 銀行）ATM 提領，全日本超過 28,000 處，Visa 與 Mastercard
        00:00–24:00 可用，或使用日本郵政銀行 ATM。
      </>,
      <>
        建議減少提領次數，每次提領較大金額：日本郵政銀行的手續費按次收取（如有收費為 ¥220），所以提領一次 ¥50,000 和提領一次 ¥10,000 的 ATM 手續費相同。
      </>,
    ],
  },
  banks: {
    label: "銀行",
    h2: "可以在日本的銀行換日幣嗎？",
    paras: [
      <>
        部分銀行可以，但在日本，銀行櫃檯並不像在許多國家那樣方便。最容易找到的地方是機場：成田機場官網除了 GPA 與 Travelex，還列出千葉銀行與京葉銀行的兌換櫃檯，羽田機場官網則列出
        Shinhan Bank Japan（{CHECKED}確認）。在市區，並非每家分行都提供外幣現鈔兌換服務，出發前請先查詢銀行的分行據點。
      </>,
      <>若要透過 ATM 提領日幣而非換匯，主要可使用的銀行是 7-Eleven 內的 Seven 銀行與郵局的日本郵政銀行，也就是上表中列出、可使用海外發行卡片的兩大網路。</>,
    ],
  },
  prepay: {
    label: "減少換匯金額",
    h2: "用信用卡付款的話，還需要換日幣嗎？",
    paras: [
      <>
        需要的比想像中少：便利商店、連鎖餐廳、百貨公司、飯店與大部分交通票券都能刷卡，機場列車、周遊券、行程與 eSIM 也能
        <a href="#pay-before-you-land" style={L}>在抵達前付款</a>。換來的日幣只需支付小餐館、寺廟門票、市場攤販、投幣式置物櫃與 IC 卡加值。各類場所是否可刷卡付款，請見
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本現金與信用卡比較{EN}</Link>；IC 卡如何加值，請見
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={L}>日本交通卡</Link>攻略。
      </>,
      <>
        打算大量購物嗎？自2026年11月1日起，商店收取含 10% 消費稅的全額，出境時經海關確認後才退稅，因此稅金要先以日幣或信用卡墊付。退稅方式、每家店最低 ¥5,000 的消費門檻，以及在機場哪裡辦理，請見
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>日本免稅購物攻略{EN}</Link>。
      </>,
    ],
  },
  notAdvice: (
    <>
      <strong>本文不構成財務建議。</strong>本攻略僅提供一般資訊。卡片手續費與 ATM、換匯的免費額度以 2026 年為準，可能變更，且依帳戶註冊國家而異（Wise 於2026年5月1日修改了 ATM
      手續費收費方式）。使用前請務必在
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a> 與
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>
      官網的費用說明頁面確認最新資訊。
    </>
  ),
  faqHeading: "常見問題",
  faq,
  related: [
    { href: "/zh-tw/guides/money/how-much-yen-to-bring-japan", title: "去日本要換多少日幣？每天現金 ¥3,000～¥5,000" },
    { href: "/guides/money/cash-vs-card-japan", title: `日本現金與信用卡比較 2026：哪裡能刷卡、哪裡要現金${EN}` },
    { href: "/zh-tw/guides/money/best-travel-card-japan", title: "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選" },
    { href: "/guides/money/atms-in-japan", title: `日本 ATM：海外發行卡片與手續費 2026${EN}` },
    { href: "/guides/money/tokyo-trip-cost", title: `東京旅費 2026：每天、5 天與 7 天合計${EN}` },
    { href: "/guides/money", title: `日本換匯與付款攻略總覽${EN}` },
  ],
  banner: {
    title: "正在規劃日本旅遊預算嗎？",
    desc: "依不同預算整理日本旅遊的完整費用：住宿、餐飲、交通與觀光。",
    cta: "看日本自由行預算攻略 →",
    href: "/zh-tw/guides/money/japan-travel-budget",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwCurrencyExchangeJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <CurrencyExchangeIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      prep={
        <KlookTripPrep
          label="抵達前付款"
          heading="換日幣之前，有哪些可以先付款？"
          intro="以下每一項都能在出發前於 Klook 使用您持有的幣別預訂，因此不會用到在外幣兌換處承擔 2.7–6.4% 匯差成本後換得的日幣。機場交通請依抵達的機場選擇："
          headingLevel={3}
          items={prepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "在 Klook 看 eSIM 方案 →",
              why: "找最近的 7-Eleven ATM、查看兌換處公布的匯率、打開 Wise 或 Revolut App，入境日本後，就需要使用行動數據。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "抵達成田機場後：旅程的第一筆車資以您持有的幣別付款，而不是用在入境大廳櫃檯換來的日幣。",
            },
            {
              label: "京成 Skyliner 車票",
              ctaLabel: "查看 Skyliner 車票 →",
              why: "成田的另一條路線，以對號座前往日暮里與上野，同樣可以在出發前用信用卡付款。",
            },
            {
              label: "JR HARUKA 機場特急車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "抵達關西機場後：前往京都、新大阪與天王寺的 JR HARUKA 可預先購買，不必換匯後再到 JR 售票處購票。",
            },
            {
              label: "東京地鐵券（24／48／72 小時）",
              ctaLabel: "查看東京地鐵券 →",
              why: "24、48 或 72 小時內無限次搭乘東京 Metro 與都營地下鐵，事先以信用卡付款，就能減少以現金為 IC 卡加值的次數。",
            },
            {
              label: "東京出發富士山與箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "一日遊是東京旅遊中金額較大的單項支出之一；預先訂好，就用信用卡支付，不必動用換來的現金。",
            },
          ])}
        />
      }
    />
  );
}
