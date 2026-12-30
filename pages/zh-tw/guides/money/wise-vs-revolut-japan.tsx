import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WiseVsRevolutIntl, {
  APPLE_TRANSIT_URL,
  L,
  LA,
  PLAIN_REL,
  REVOLUT_JP_CARD_URL,
  REVOLUT_JP_CASH_URL,
  REVOLUT_JP_FX_URL,
  REVOLUT_JP_PLANS_URL,
  REVOLUT_UK_CASH_URL,
  REVOLUT_URL,
  WISE_APPLE_PAY_URL,
  WISE_FEES_URL,
  WISE_REL,
  WISE_SUICA_URL,
  X,
  checked,
  payBeforeLandItems,
  tripPrepItems,
  type WiseVsRevolutCopy,
} from "../../../../components/WiseVsRevolutIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese (Taiwan) edition of /guides/money/wise-vs-revolut-japan (task
 * jtk-20261230-TR01). The same sections, tables, figures, check dates, Wise links and Klook
 * products as the English page; the layout and the source URLs are components/WiseVsRevolutIntl.tsx.
 *
 * Title: "Wise vs Revolut" with "日本旅遊" and "多幣卡" (Taiwanese pages keep the two brand names in
 * Latin letters and call them 多幣卡; checked 29 Dec 2026).
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/wise-vs-revolut-japan";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "Wise vs Revolut 日本旅遊比較 2026：多幣卡怎麼選";
const H1 = "Wise vs Revolut 日本旅遊比較（2026）：哪一張多幣卡比較划算？";
const DESC = "Wise vs Revolut 日本旅遊：刷卡選 Wise，常領現金選 Revolut。超過 ATM 免費額度收 2.69% 與 2%。";

const ATM_OPERATOR_FEE = "另計。日本郵政銀行表示可能收取 ¥220；Seven Bank（7-Eleven ATM）未公布金額。";

const faq = [
  {
    q: "去日本旅遊，Wise 和 Revolut 哪一張比較好？",
    a: `刷卡與換匯選 Wise：每天都以中間匯率換匯，換匯手續費 0.24% 起，沒有月費，也沒有列出週末加收費用。經常使用 ATM 提領現金的人適合 Revolut：超過 ATM 免費額度後收 2%，低於英國與歐元區 Wise 卡的 2.69%，付費方案的免費額度也更高。若在週一到週五、於每月限額內換匯，Revolut Standard 的換匯成本也可能比 Wise 低。${CHECKED}確認。`,
  },
  {
    q: "在日本使用哪一張卡在 ATM 提領現金，手續費比較低？",
    a: `每月提領金額較少選 Wise，較多選 Revolut。以英國帳戶的費率與額度為例，Wise 每月 250 GBP 以內免費，超過部分收 2.69%；Revolut Standard 為 £200 或 5 次以內免費，之後收 2%，Premium（£400）與 Metal（£800）的免費額度更高。在日本開立的帳戶，兩者的免費提領額度都從 ¥25,000 起，超過部分 Wise 收 ¥100 + 1.75%，Revolut 收 2%。美國的 Wise 卡超過 250 USD 後，每次提領收 1.95 USD + 1.95%。${CHECKED}確認。`,
  },
  {
    q: "Wise 或 Revolut 可以在 7-Eleven 的 ATM 使用嗎？",
    a: `可以。經營 7-Eleven 店內 ATM 的 Seven Bank，在 00:00–24:00 接受海外發行的 Visa 與 Mastercard，每次提領上限 ¥100,000（使用磁條交易時為 ¥30,000）。Seven Bank 本身的手續費與兩張卡的免費額度分開計算。ATM 詢問以哪種貨幣扣款時，請選擇日幣，由 Wise 或 Revolut 換匯。${CHECKED}確認。`,
  },
  {
    q: "Revolut 週末真的會多收費用嗎？",
    a: `Standard 與 Plus 會。在美國東部時間週五下午 5 點到週日下午 6 點之間換匯，Standard 加收 1%、Plus 加收 0.5%，換算成日本時間是週六早上到週一早上。Premium、Metal 與 Ultra 不加收。Wise 的收費頁面沒有列出週末費用。若在平日先換好日幣，週末消費會從日幣餘額扣款，不會產生換匯。${CHECKED}確認。`,
  },
  {
    q: "除了 Wise 或 Revolut 的費用，日本的 ATM 還會另外收費嗎？",
    a: `可能會，而且兩張卡的免費額度都不包含這筆費用。日本郵政銀行表示，部分海外發行的卡片每次可能收取 ¥220（含稅）的 ATM 使用手續費。Seven Bank（7-Eleven ATM）只說明手續費依卡片品牌而異，海外發行卡片的頁面沒有公布金額。${CHECKED}確認。`,
  },
];

const copy: WiseVsRevolutCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "Wise vs Revolut 日本旅遊比較" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: <>兩張都是適合日本旅遊的多幣卡，但各有不同的優勢。以下整理兩者的差異，幫助您選擇。</>,
  badges: [`手續費確認日期：${CHECKED}`, "ATM 免費額度比較", "週末加收費用說明"],
  answer: (
    <>
      <strong>在日本刷卡付款，Wise 比較划算：</strong>不論星期幾，都以中間匯率加上 0.24% 起的手續費換匯；Revolut Standard 則在週末換匯時加收
      1%。<strong>若要提領大量現金，Revolut 比較便宜：</strong>Wise 每月 ATM 免費提領額度為 250 GBP、USD 或 EUR，之後收 2.69%（英國與歐元區的卡片）；
      Revolut Standard 為 £200 或 5 次以內免費，之後收 2%；帳戶在日本開立時，兩張卡都是 ¥25,000 以內免費。使用這兩張卡時，日本 ATM
      的使用手續費均另計；以上數字於{CHECKED}在 Wise 與 Revolut 的官方收費頁面確認。
    </>
  ),
  notAdvice: (
    <>
      <strong>本文不構成財務建議。</strong>本指南僅提供一般資訊。手續費、額度與方案於{CHECKED}確認，可能變動，也依開戶國家而不同。使用前請在官方{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a> 與{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>{" "}
      收費頁面確認最新內容。本頁部分連結為聯盟行銷連結，我們可能因此獲得佣金，您無須支付額外費用。{" "}
      <Link href="/disclaimer" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>完整免責聲明{EN} →</Link>
    </>
  ),
  quick: {
    label: "快速結論",
    stats: [
      ["刷卡與換匯", "Wise"],
      ["經常使用 ATM 提領現金", "Revolut"],
      ["週末消費", "Wise"],
    ],
    bottomLine: (
      <>
        <strong>結論：</strong><strong>Wise</strong> 的換匯條件不因星期幾而改變，適合想要收費單純、週末也會消費的旅客。經常使用 ATM 提領現金，或能在平日於限額內換匯（日本帳戶每月
        ¥300,000、英國 £1,000）的人選 <strong>Revolut</strong>。
      </>
    ),
    cta: "開立 Wise 帳戶 →",
    more: (
      <>
        想比較這兩張以外的卡片，請看同時介紹 Charles Schwab、Starling 與 Monzo 的{" "}
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={L}>日本旅遊信用卡推薦</Link>。只想了解 Revolut，可以看{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>在日本能用 Revolut 嗎{EN}</Link>，整理了各方案的 ATM 免費額度與週末費用。
      </>
    ),
  },
  bookingLead: "兩張卡都在 App 裡管理，抵達前先準備好行動上網方案。",
  lastChecked: "最後確認",
  compare: {
    label: "兩者比較",
    h2: "去日本旅遊，Wise 和 Revolut 哪一張比較好？",
    intro: (
      <>
        以刷卡消費為主選 Wise，因為一週七天都適用同一套條件；能在平日換匯或需要從 ATM 領較多現金，則選 Revolut。下表比較 Wise 與 Revolut 的免費
        Standard 方案；實際適用的費率與額度取決於帳戶開立地，而不是日本。
      </>
    ),
    caption: <>手續費於{CHECKED}確認。您的免費額度與限額請以 App 顯示為準。</>,
    headers: ["", "Wise", "Revolut（Standard）"],
    rows: [
      {
        feature: "日本旅遊使用建議",
        wise: "刷卡與週末消費較划算：每天適用相同匯率與手續費",
        revolut: "經常使用 ATM 提領現金（超過額度收 2%）與在限額內平日換匯較划算",
      },
      { feature: "月費", wise: "無", revolut: "Standard 無" },
      {
        feature: "換匯手續費",
        wise: "中間匯率加上依幣別而異的手續費：Wise 英國頁面 0.24% 起、美國頁面 0.23% 起。用已持有的日幣餘額消費，不收換匯手續費。",
        revolut: "週一至週五，每月 £1,000（英國）以內不另收費，之後 1%；日本帳戶每月 ¥300,000 以內，之後 0.5%。用日幣餘額消費，Revolut 不收換匯手續費。",
      },
      { feature: "週末加收", wise: "Wise 收費頁面未列出", revolut: "+1%（美國東部時間週五下午 5 點至週日下午 6 點）" },
      {
        feature: "每月 ATM 免費額度",
        wise: "250 GBP、250 USD 或 250 EUR；日本發行的卡片為 25,000 JPY。以金額計算，未列出次數限制。",
        revolut: "£200 或 5 次，以先達到者為準（英國）；日本帳戶 ¥25,000",
      },
      {
        feature: "超過 ATM 免費額度後",
        wise: "超過部分的 2.69%（英國、歐元區）；每次提領 1.95 USD + 1.95%（美國）；超過部分 ¥100 + 1.75%（日本）",
        revolut: "2%（英國帳戶適用費率，最低 £1）",
      },
      {
        feature: "實體卡申辦費",
        wise: "一次性收費：7 GBP、9 USD、7 EUR 或 1,200 JPY",
        revolut: "第一張 Standard 卡免製卡費，但需付運費：日本帳戶一般 ¥500、快遞 ¥2,000。申辦前 App 會顯示費用。",
      },
      { feature: "日本 ATM 本身的手續費", wise: ATM_OPERATOR_FEE, revolut: ATM_OPERATOR_FEE },
    ],
    sources: (
      <>
        Wise 費率資料：直接查閱{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={L}>Wise 收費頁面</a>。Revolut 的數字：
        <a href={REVOLUT_JP_PLANS_URL} {...X} style={L}>日本方案</a>、
        <a href={REVOLUT_JP_FX_URL} {...X} style={L}>換匯手續費</a>與
        <a href={REVOLUT_JP_CARD_URL} {...X} style={L}>訂卡費用</a>。Revolut 的數字是於{CHECKED}取自搜尋引擎收錄的頁面內容，而非當下的網站頁面，請在
        Revolut 網站確認。Plus 週末加收 0.5%；Premium、Metal 與 Ultra 不加收。
      </>
    ),
  },
  nextStep: {
    label: "下一步",
    h2: "抵達前：行動數據與機場列車",
    intro: "兩張卡都要用 App 操作，抵達時手機必須能上網。以下是出發前要準備好的兩件事。",
    cards: [
      {
        kind: `eSIM：輸入折扣碼 ${SIMBYE_DISCOUNT_CODE}，享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣`,
        title: "Simbye 日本 eSIM",
        why: `出發前先安裝，完成入境手續後，即可使用地圖、交通 App 並辦理飯店入住。透過此連結，所有方案都會套用 ${SIMBYE_DISCOUNT_PERCENT}% 折扣碼。`,
        cta: "查看 Simbye eSIM →",
      },
      {
        kind: "eSIM",
        title: "Klook 日本 eSIM",
        why: "SoftBank 5G 或 IIJ（Docomo）的行動數據，可以和門票、機場接送在同一個 Klook 結帳流程中購買。",
        cta: "查看 Klook eSIM 方案 →",
      },
      {
        kind: "成田機場 → 東京",
        title: "京成 Skyliner 車票",
        why: "從成田機場到日暮里與京成上野最快的列車；出發前購票，抵達後可直接走向月台。",
        cta: "查看 Skyliner →",
      },
      {
        kind: "關西機場 → 大阪／京都",
        title: "JR HARUKA 機場特急",
        why: "從關西機場直達天王寺、新大阪與京都，是可以在抵達前先購買的車票。",
        cta: "查看 HARUKA 車票 →",
      },
    ],
    note: "以上連結前往 Klook 與 Simbye，兩家會支付我們佣金，您不需多付費用。價格與是否有票以各平台為準，請在商品頁面選擇預計使用的日期確認。",
  },
  atm: {
    label: "ATM",
    h2: "在日本使用哪一張卡在 ATM 提領現金，手續費比較低？",
    intro: (
      <>
        以免費方案來看，每月提領金額較少選 Wise，較多選 Revolut。以英國帳戶的費率與額度為例，Wise 多 £50 的免費額度，但超過後收 2.69%，高於 Revolut 的
        2%；Revolut 的付費方案更把免費額度提高到遠超過 Wise。
      </>
    ),
    caption: <>每月 ATM 免費提領額度，{CHECKED}確認。超過後，Revolut 所有方案都收 2%。</>,
    headers: ["開戶國家", "Wise", "Revolut Standard", "Revolut Premium", "Revolut Metal"],
    rows: [
      { account: "英國", wise: "250 GBP", standard: "£200 或 5 次", premium: "£400", metal: "£800" },
      { account: "日本", wise: "25,000 JPY", standard: "¥25,000", premium: "¥50,000", metal: "¥100,000" },
    ],
    paras: [
      <>
        以英國帳戶的費率與額度為例，兩個免費方案在每月提領約 £395 時成本相同：低於此金額 Wise 較便宜，高於此金額 Revolut Standard 較便宜。這是我們自己的計算，假設
        Revolut 的 2% 只對超過部分收取，且未計入 Revolut 的最低 £1 與 5 次限制，因此若小額提領超過 5 次，Wise 較有利。在日本開立的帳戶，兩者免費額度都是
        ¥25,000，超過部分 Wise 收 ¥100 + 1.75%，Revolut 收 2%。
      </>,
      <>
        兩張卡都另計 ATM 本身的手續費，所以不論用哪一張，減少提領次數、每次多領一些都比較划算。每次提領上限為 Seven Bank（7-Eleven ATM）¥100,000（使用磁條交易時為
        ¥30,000）、日本郵政銀行 ¥50,000。哪些銀行的 ATM 接受海外發行的卡片，請看{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 指南{EN}</Link>；依免費額度決定提領金額，請看{" "}
        <Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={L}>去日本要換多少日幣</Link>。美國、澳洲與日本發行的 Wise 卡免費額度，請看{" "}
        <Link href="/zh-tw/guides/money/wise-card-japan" style={L}>在日本使用 Wise 卡</Link>。
      </>,
    ],
    sources: (
      <>
        資料來源：<a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={L}>Wise</a> 直接查閱；Revolut 的{" "}
        <a href={REVOLUT_UK_CASH_URL} {...X} style={L}>英國</a>與<a href={REVOLUT_JP_CASH_URL} {...X} style={L}>日本</a>提領現金頁面，從搜尋索引內容讀取。皆為{CHECKED}。其他國家的帳戶有各自的收費標準；Wise
        於2026年5月1日更改了 ATM 收費結構，較舊的指南可能列出不同的數字。
      </>
    ),
    revolutCashLabel: "help.revolut.com 提領現金限額與手續費",
  },
  seven: {
    label: "7-Eleven",
    h2: "Wise／Revolut 可以在 7-Eleven 的 ATM 使用嗎？",
    paras: [
      <>可以。經營 7-Eleven 店內 ATM 的 Seven Bank，在 00:00–24:00 接受海外發行的 Visa 與 Mastercard，因此無論 Wise 或 Revolut 卡是 Visa 還是 Mastercard 皆可使用。</>,
      <>
        海外發行的卡片在 Seven Bank ATM 每次最多可提領 ¥100,000，若以磁條而非晶片讀取則為 ¥30,000。提領過程中，ATM 會詢問以哪種貨幣扣款：以 ATM
        當場決定的匯率用本國貨幣扣款，或以日幣扣款、之後由發卡機構換匯。選擇日幣，就由 Wise 或 Revolut 依上表的條件換匯。Seven Bank 本身的手續費與兩張卡的免費額度分開計算，依卡片品牌而異，確認交易前會顯示在畫面上。
      </>,
    ],
  },
  phone: {
    label: "手機支付",
    h2: "在日本，Wise 或 Revolut 可以搭配 Suica 或 Apple Pay 使用嗎？",
    paras: [
      <>
        兩張卡都支援 Apple Pay。Suica 則不確定，請勿把這兩張卡當作 Suica 唯一的儲值方式。
        <a href={WISE_APPLE_PAY_URL} {...X} style={L}>Wise 說明中心</a>列出澳洲、巴西、加拿大、支援的歐洲經濟區（EEA）國家、以色列、日本、馬來西亞、紐西蘭、新加坡、美國與英國發行的卡片可使用
        Apple Pay。Revolut 將日本列入 Apple Pay 支援國家，其日本說明頁表示在刷卡機上應選擇 Visa，而不是 iD 或 QUICPay。
      </>,
      <>
        關於 Suica，<a href={WISE_SUICA_URL} {...X} style={L}>Wise 澳洲的 Suica 指南</a>說可以把卡片加入 Apple Pay「為手機版 Suica 儲值」，但也提醒「並非所有澳洲發行的支付卡都一定能用」。我們查閱的資料中，Revolut
        沒有任何相關說明。<a href={APPLE_TRANSIT_URL} {...X} style={L}>Apple 的交通卡頁面</a>說明了透過 Apple Pay 儲值的方式，但沒有列出可用的卡片。請準備在車站售票機用日幣現金儲值，方法請看{" "}
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={L}>日本交通卡</Link>指南。{CHECKED}確認；Revolut 的說明取自搜尋索引內容。
      </>,
    ],
  },
  wise: {
    label: "選 Wise 的情況",
    h2: "Wise 比較划算的情況",
    points: [
      {
        title: "希望每天條件都一樣",
        desc: "Wise 一週七天都以中間匯率換匯，手續費 0.24% 起、依幣別而異，收費頁面也沒有列出週末加收費用。刷卡前不必先想今天星期幾。",
      },
      {
        title: "週末會消費",
        desc: "Revolut Standard 週末換匯加收 1%，Plus 加收 0.5%。若行程包含週末購物、用餐或到 ATM 提領，而且沒有事先換好日幣，用 Wise 就能避開這筆加收費用。",
      },
      {
        title: "比起功能多寡，更重視使用簡單",
        desc: "Wise 是簡單的多幣帳戶與卡片：持有日幣、用日幣消費即可。無須比較不同等級的方案，也沒有月費。",
      },
    ],
    cta: "前往 Wise →",
  },
  revolut: {
    label: "選 Revolut 的情況",
    h2: "Revolut 比較划算的情況",
    points: [
      {
        title: "會提領大量現金",
        desc: "Revolut 在免費額度用完後收 2%，英國與歐元區的 Wise 卡則是 2.69%。Premium 的免費額度是 Standard 的 2 倍，Metal 是 4 倍；以英國帳戶的費率與額度為例，Ultra 每月可達 £2,000。",
      },
      {
        title: "會在平日換匯",
        desc: "使用 Standard 時，Revolut 週一至週五在每月限額內不另收費：日本帳戶 ¥300,000、英國 £1,000。平日先換成日幣，週末消費就從這筆餘額扣款，不會產生需要加收費用的週末換匯。",
      },
      {
        title: "想要 App 功能與預算管理",
        desc: "Revolut 著重 App 功能：即時消費通知、消費分析、預算設定與快速暫停用卡。喜歡透過 App 管理財務的人，會覺得功能更豐富。",
      },
    ],
    cta: "前往 Revolut →",
  },
  verdict: {
    label: "結論",
    h2: "去日本需要同時辦 Wise 和 Revolut 嗎？",
    paras: [
      <>
        不需要。一般的日本旅行，較推薦只帶 <strong>Wise</strong>：每天都是中間匯率、沒有月費，刷卡前也不必挑時間。若會提領大量現金、能在平日換匯，或重視
        App 功能，只帶 <strong>Revolut</strong> 也可以。
      </>,
      <>
        兩張都帶也是合理的做法：多一張備用卡，也能使用兩家的 ATM 免費額度。不論選哪一張，都需要準備一些日幣，哪些地方能刷卡請看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本現金還是刷卡{EN}</Link>。
      </>,
      <>
        不論選哪一張卡，第一筆日幣消費通常是出發前的預訂：
        <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={LA}>teamLab Planets 門票</Link>、
        <Link href="/zh-tw/guides/attractions/shibuya-sky-tickets" style={LA}>SHIBUYA SKY（澀谷天空展望台）門票</Link>與
        <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={LA}>日本環球影城快速通關</Link>熱門日期都可能售罄。卡片能支付的醫療費用以額度為限，請和
        <Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={LA}>日本旅遊保險推薦</Link>一起確認。
      </>,
    ],
  },
  faqHeading: "常見問題",
  faq,
  esim: {
    label: "行動上網準備",
    h2: "抵達後就能使用卡片 App",
    para: <>餘額、消費通知與暫停用卡都在 Wise 與 Revolut 的 App 裡操作，所以出發前先準備好行動上網方案。</>,
    cta: "查看 Klook eSIM →",
  },
  related: [
    { href: "/zh-tw/guides/money/wise-card-japan", title: "Wise 卡在日本好用嗎？2026 7-Eleven ATM 提款手續費與免費額度" },
    { href: "/guides/money/revolut-card-japan", title: `在日本能用 Revolut 嗎？手續費與 ATM 2026${EN}` },
    { href: "/zh-tw/guides/money/best-travel-card-japan", title: "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選" },
    { href: "/guides/money/atms-in-japan", title: `日本 ATM：海外發行卡片與手續費 2026${EN}` },
    { href: "/zh-tw/guides/money/how-much-yen-to-bring-japan", title: "去日本要換多少日幣？每天現金 ¥3,000～¥5,000" },
    { href: "/guides/money/cash-vs-card-japan", title: `日本現金還是刷卡 2026：哪裡能刷卡、哪裡需要日幣${EN}` },
    { href: "/zh-tw/guides/money/currency-exchange-japan", title: "在日本換日幣哪裡划算？機場換匯、ATM 領日幣比較 2026" },
  ],
  banner: {
    title: "出發前先辦好卡片",
    desc: "透過 App 申辦的實體卡可能要好幾天才會寄達。提早申辦，抵達日本就能以中間匯率消費。",
    wiseCta: "前往 Wise →",
    revolutCta: "前往 Revolut →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwWiseVsRevolutJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <WiseVsRevolutIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      payBeforeLand={
        <KlookTripPrep
          label="抵達前付款"
          heading="出發前可以用卡片先付哪些費用？"
          intro="不論選哪一張卡，以下項目都能在出發前於 Klook 以本國貨幣預訂；使用 Revolut Standard 的話請在平日預訂，就不會用到 ATM 免費額度，也不會落在 Revolut 的週末加收時段。請依抵達的機場選擇機場交通："
          headingLevel={3}
          items={payBeforeLandItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "兩張卡都要用 App 操作：Wise 餘額、Revolut 的免費額度查詢與暫停用卡功能，抵達日本後就需要行動數據。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "若從成田機場入境，抵達後的第一筆車資可在出發前先刷卡付款，不必用機場 ATM 領的日幣支付。",
            },
            {
              label: "JR 關空特急 HARUKA 車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "抵達關西機場時，出發前即可購買前往京都、新大阪與天王寺的 JR 車票，可將更多 ATM 免費提領額度留給只收現金的場合。",
            },
            {
              label: "東京地鐵通票（24／48／72 小時）",
              ctaLabel: "查看地鐵通票 →",
              why: "東京 Metro 與都營地下鐵 24、48 或 72 小時無限搭乘，刷卡付一次即可；使用 Revolut Standard 時，只需留意這筆付款的換匯時間，不必每次搭車都考慮換匯。",
            },
            {
              label: "東京出發富士山與箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "一日遊是東京行程中金額較大的單筆支出之一；在平日預訂就不會被收 Revolut 的週末加收費用，Wise 則每天條件都一樣。",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="出發前先用卡片支付的項目"
          intro="不論選哪一張卡，部分行程不必等到抵達後才付款。出發前先付好以下項目，就不會在週末換匯，也不會用到 ATM 免費額度："
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "兩張卡都要用 App 操作：Wise 餘額與顯示免費額度的 Revolut 方案畫面，從抵達那一刻起就需要行動數據。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "週六抵達成田、當天買票，就會落在 Revolut 的週末加收時段。出發前在平日預訂來回票，不論用哪一張卡都不會有這個問題。",
            },
            {
              label: "羽田機場利木津巴士",
              ctaLabel: "查看羽田巴士 →",
              why: "抵達羽田時也是同樣的做法：事先付好車資，進市區就不會用到兩張卡的 ATM 免費額度。",
            },
            {
              label: "JR 關空特急 HARUKA 車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "抵達關西機場前即可先付好機場列車車票，可將更多 ATM 免費提領額度留給只收現金的場合。",
            },
            {
              label: "東京地鐵通票（24／48／72 小時）",
              ctaLabel: "查看地鐵通票 →",
              why: "以一次刷卡取代多筆日幣車資；使用 Revolut Standard 時，只需留意這筆付款的換匯時間。",
            },
            {
              label: "JAPAN RAIL PASS（7、14 或 21 日）",
              ctaLabel: "在 Klook 查看 JR Pass 價格 →",
              why: "一筆金額較大的扣款。用 Wise 只換匯一次；使用 Revolut Standard 時請在平日購買，並先確認方案的換匯限額。",
            },
            {
              label: "東京車站／丸之內周邊飯店",
              ctaLabel: "在 Klook 查看飯店價格 →",
              why: "常是旅程中金額最大的一筆；使用 Revolut Standard 時，在平日付款比週六晚上在飯店櫃檯付款划算。Wise 不論哪一天條件都一樣。",
            },
          ])}
        />
      }
    />
  );
}
