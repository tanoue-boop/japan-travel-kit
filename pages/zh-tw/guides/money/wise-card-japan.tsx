import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookLink from "../../../../components/KlookLink";
import WiseCardIntl, {
  JAPAN_POST_URL,
  JR_EAST_SUICA_URL,
  KLOOK_REL,
  LA,
  LR,
  LT,
  REVOLUT_ABROAD_URL,
  SEVEN_BANK_EN_URL,
  SEVEN_BANK_URL,
  SEVEN_ELEVEN_PAYMENT_URL,
  WISE_CARD_FEES_GB_URL,
  WISE_CONVERT_GB_JPY_URL,
  WISE_FEES_URL,
  WISE_REL,
  WISE_SUICA_GUIDE_URL,
  X,
  inlineKlook,
  payBeforeLandItems,
  tripPrepItems,
  wiseCardDates,
  type WiseCardCopy,
} from "../../../../components/WiseCardIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese (Taiwan) edition of /guides/money/wise-card-japan (task jtk-20261231-TR03).
 * The same sections, tables, figures, check dates, Wise links and Klook products as the English
 * page; the layout and the source URLs are components/WiseCardIntl.tsx.
 *
 * Title: "Wise 卡在日本" with 7-Eleven ATM 提款 / 手續費 / 免費額度 (Taiwan and Hong Kong results keep the
 * brand in Latin letters and ask the question with 提款 and 手續費 — ANA zh/hk ATM page, Expatica zh;
 * checked 30 Dec 2026).
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/wise-card-japan";
const D = wiseCardDates(LOCALE);
const K = inlineKlook(LOCALE);
const EN = "（英文）";

const TITLE = "Wise 卡在日本好用嗎？2026 7-Eleven ATM 提款手續費與免費額度";
const H1 = "Wise 卡在日本怎麼用（2026）：7-Eleven ATM 提款手續費與每月免費額度";
const DESC =
  "Wise 卡在日本：7-Eleven（Seven 銀行）ATM 可用，每次最多提領 ¥100,000。每月 250 GBP/EUR/USD 以內免費，之後收 2.69%；Seven 銀行可能另收手續費。";

const CARD_PAYMENT_FEE = "使用日幣餘額付款不收取手續費；否則以中間匯率換匯，英鎊約 0.40%（美元 0.36%、歐元 0.51%）";

const faq = [
  {
    q: "Wise 卡在日本可以用嗎？",
    a: `可以。Wise 卡在接受 Visa 的地方都能使用，也能在 7-Eleven 店內的 Seven 銀行 ATM 與日本郵政銀行 ATM 提領日幣，每月 250 GBP、EUR 或 USD（400 AUD）以內免費，超過額度的部分收取 2.69%。刷卡付款以中間匯率換匯，以英鎊兌換日幣時約收 0.40%，以日幣餘額付款則不收費。最常遇到的限制是實體 Suica 卡：JR 東日本表示只能用現金加值。${D.last}確認。`,
  },
  {
    q: "Wise 在日本的 ATM 手續費是多少？",
    a: `在每月額度以內，Wise 不收費；額度由發卡國家決定：英國卡 250 GBP、歐元區 250 EUR、美國卡 250 USD、澳洲 400 AUD、日本發行的卡 25,000 JPY。超過額度的部分收取 2.69%（英國、歐元區、澳洲），美國卡每次提領收 1.95 USD + 1.95%，日本卡收 100 JPY + 1.75%。ATM 營運商可能另收自己的手續費：日本郵政銀行公布每次 ¥220（含稅）。Wise 卡片收費頁面於${D.last}確認。`,
  },
  {
    q: "Wise 可以在 7-Eleven（Seven 銀行）ATM 提款嗎？",
    a: `可以。7-Eleven 店內的 Seven 銀行 ATM 在 00:00–24:00 接受包括 Wise 在內的海外 Visa 與 Mastercard 卡片，每次最多提領 ¥100,000（以磁條讀取時為 ¥30,000）。英國、歐元區與澳洲的卡片，Wise 每月 250 GBP、EUR 或 USD（400 AUD）以內不收費，超過額度的部分收取 2.69%。Seven 銀行可能每筆另收手續費，但未公布金額；ATM 也會詢問是否以您本國貨幣扣款，請拒絕並以日幣付款。${D.seven}確認。`,
  },
  {
    q: "可以用 Wise 卡加值 Suica 嗎？",
    a: `實體 Suica 卡無法用 Wise 卡加值：JR 東日本表示 Suica 只能用現金加值。iPhone 上的 Welcome Suica App 則不同：Wise 的 Suica 指南說明如何將 Wise 卡加入 Apple 錢包，再用 Apple Pay 為 App 加值。${D.last}確認。`,
  },
  {
    q: "在日本，Wise 和 Revolut 哪一張比較好？",
    a: `多數短期旅行選 Wise：Wise 不論星期幾，以英鎊兌換日幣時約收 0.40%，ATM 每月 250 GBP 以內免費。Revolut 英國 Standard 方案週末換匯加收 1%，免費提領為 £200 或 5 次，但超過後收 2%，低於 Wise 的 2.69%，所以常領現金的人用 Revolut 可能比較划算。Wise 數字於${D.last}確認，Revolut 於${D.revolut}確認；完整比較請看本站的 Wise vs Revolut 日本旅遊比較。`,
  },
];

const moreFaq = [
  {
    q: "在日本用 Wise，應該持有日幣還是本國貨幣？",
    a: `兩種都可以。使用已持有的日幣餘額付款不收取手續費；${D.last}在 Wise 計算機上，帳戶內英鎊換日幣約收 0.40%（美元 0.36%、歐元 0.51%）。沒有持有日幣時，Wise 會在付款時換匯。先持有日幣只是在出發前鎖定匯率，並不能省下換匯手續費，因為手續費在換匯時就會收取。`,
  },
  {
    q: "日本哪些 ATM 可以用 Wise 卡？",
    a: `請先使用 7-Eleven 店內的 Seven 銀行 ATM。Seven 銀行列出可使用的海外發行卡片有 Visa、Mastercard（含 Maestro 與 Cirrus）、UnionPay、American Express、JCB、Discover 與 Diners Club，每次最多提領 ¥100,000（以磁條讀取時為 ¥30,000），Visa 與 Mastercard 在 00:00–24:00 都能提款。郵局的日本郵政銀行 ATM 也接受海外發行的 Visa 與 Mastercard 卡片，每次最多 ¥50,000。${D.operators}確認。`,
  },
  {
    q: "日本的 ATM 會在 Wise 之外另收手續費嗎？",
    a: `可能會，而且與 Wise 收取的費用分開計算。日本郵政銀行表示，海外發行的卡片每次可能收取 ¥220（含稅）的 ATM 使用手續費。Seven 銀行表示如有收取手續費，則按每筆交易計費，但海外卡片頁面沒有公布金額，所以本頁也不列出數字。Wise 自己的日本指南也說明了這個原則：若看到營運商手續費，「是由 ATM 業者收取，不是 Wise」。營運商頁面於${D.operators}確認。`,
  },
  {
    q: "在日本 ATM 使用 Wise，怎麼減少手續費？",
    a: "養成兩個習慣。第一，一律選擇以日幣付款，而不是本國貨幣：拒絕動態貨幣轉換（DCC），換匯才會由 Wise 以中間匯率處理。第二，減少提領次數，每次多提領一些：這樣比較容易將提領金額控制在每月免費額度內（250 GBP、EUR 或 USD，或 400 AUD），日本營運商的每筆手續費也會分攤到更多現金上。Seven 銀行每次最多可提領 ¥100,000。",
  },
];

const copy: WiseCardCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "Wise 卡在日本" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: (
    <>
      每月 250 USD、GBP 或 EUR 以內免費提領，超過額度的部分收取 2.69%，日本 ATM 本身的手續費另計。以下數字全部來自 Wise 或 ATM 營運商本身。
    </>
  ),
  badges: [`${D.last}確認手續費`, "每月 250 以內免費", "7-Eleven ATM"],
  notAdvice: (
    <>
      <strong>本文不構成財務建議。</strong>本指南僅提供一般資訊。手續費與額度可能變動，也依您 Wise 帳戶的註冊國家而不同；使用前請在官方{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LT}>Wise 收費頁面</a>確認最新內容。本頁部分連結為聯盟行銷連結，我們可能因此獲得佣金，您無須支付額外費用。{" "}
      <Link href="/disclaimer" hrefLang="en" style={LT}>完整免責聲明{EN} →</Link>
    </>
  ),
  answer: {
    h2: "Wise 卡在日本可以用嗎？",
    body: (
      <>
        <strong>
          可以，Wise 卡在日本能用：ATM 每月 250 GBP、EUR 或 USD（澳洲卡為 400 AUD）以內免費提領，超過額度的部分收取 2.69%（美國卡每次提領收
          1.95 USD + 1.95%）；刷卡付款以中間匯率換匯，以英鎊兌換日幣時約收 0.40%（美元 0.36%、歐元 0.51%），若已持有日幣則不收費。
        </strong>{" "}
        Wise 卡可以在每一家 7-Eleven 的 Seven 銀行 ATM 使用，每次最多 ¥100,000，Visa 卡 24 小時可提款；Seven 銀行可能每筆另收手續費，但未公布金額，而
        Wise 的免費額度不受 ATM 機台影響，每月同樣是 250（{D.seven}確認）。日本郵政銀行 ATM 也能用（每次最多 ¥50,000），日本郵政銀行每次提領另收
        ¥220（含稅）；以上依 Wise 與各營運商官方頁面於{D.last}確認。JR 東日本表示實體 Suica 卡只能用現金加值，不過 Wise 的 Suica 指南示範了透過
        Apple Pay 以 Wise 卡為 Welcome Suica App 加值。
      </>
    ),
    cta: "申辦 Wise 卡 →",
    arrivalLead: "現金與卡片準備好後，下一步是行動數據：",
  },
  seven: {
    label: "7-Eleven",
    h2: "Wise 可以在 7-Eleven（Seven 銀行）ATM 提款嗎？",
    intro: (
      <>
        可以。每家 7-Eleven 店內的 Seven 銀行 ATM 24 小時接受 Wise 這類海外 Visa 與 Mastercard 卡片，每次最多提領 ¥100,000；Wise 每月 250 GBP、EUR 或
        USD 以內不收費，超過額度的部分收取 2.69%（英國與歐元區的卡片）。ATM 畫面詢問是否以您的本國貨幣扣款時，請選擇以日幣扣款。
      </>
    ),
    headers: ["在 7-Eleven ATM", "使用 Wise 卡", "出處"],
    rows: [
      ["結論", "可以用；減少提領次數，每次多提領一些，並以日幣付款", "Seven 銀行 · Wise"],
      ["每次提領", "最多 ¥100,000（以磁條讀取而非晶片讀取時為 ¥30,000）", "Seven 銀行"],
      ["營業時間", "Visa 與 Mastercard 00:00–24:00", "Seven 銀行"],
      ["Seven 銀行本身的手續費", "如有收取手續費，則按每筆交易計費；未公布金額", "Seven 銀行"],
      ["Wise 免費額度", "每月 250 GBP / EUR / USD（400 AUD、25,000 JPY），超過額度的部分收取 2.69%（英國、歐盟、澳洲）", "Wise 卡片收費頁面"],
      ["畫面上的幣別選項", "Seven 銀行會詢問是否以本國貨幣向 Visa 與 Mastercard 扣款；請拒絕並以日幣付款", "Seven 銀行"],
    ],
    sources: (
      <>
        最後確認：{D.seven} ·{" "}
        <a href={SEVEN_BANK_EN_URL} {...X} style={LA}>Seven 銀行：以海外卡片提領現金</a> ·{" "}
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>Wise 卡片收費（英國）</a>。其他 ATM 與限額請看{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LA}>日本可用海外卡片的 ATM{EN}</Link>。
      </>
    ),
    cta: "申辦可在 7-Eleven ATM 使用的 Wise 卡 →",
  },
  where: {
    label: "可用地點",
    h2: "Wise 卡在日本哪裡能用？各種用途的費用是多少？",
    intro: (
      <>
        接受 Visa 的地方都能用，包括 7-Eleven 與飯店，也能在 Seven 銀行與日本郵政銀行 ATM 提款。日常使用上唯一的例外是實體 Suica 卡：JR 東日本只接受現金加值。
      </>
    ),
    headers: ["地點", "能用 Wise 卡嗎？", "費用", "說明"],
    rows: [
      [
        "結論",
        "可以：接受 Visa 的地方都能用，另加 Seven 銀行與日本郵政銀行 ATM",
        "刷卡：約 0.4%，使用日幣餘額付款不收取手續費。ATM：每月 250 GBP/EUR/USD 以內免費，超過額度的部分收取 2.69%",
        "常見的例外只有實體 Suica 加值：JR 東日本只收現金",
      ],
      ["便利商店（7-Eleven）", "可以", CARD_PAYMENT_FEE, "7-Eleven 列出的付款方式包括 Visa 與 Mastercard（以及 Apple Pay、Google Pay）"],
      [
        "Suica 加值",
        "實體 Suica：不行（只收現金）。iPhone 的 Welcome Suica App：可以，透過 Apple Pay",
        `App 加值：${CARD_PAYMENT_FEE}`,
        "JR 東日本：加值「只能使用現金」。Wise 的 Suica 指南說明以加入 Apple 錢包的 Wise 卡為 App 加值的步驟",
      ],
      [
        "ATM：Seven 銀行（7-Eleven）",
        "可以，每次最多 ¥100,000（以磁條讀取時為 ¥30,000）",
        "Wise：每月 250 GBP/EUR/USD（400 AUD）以內免費，超過額度的部分收取 2.69%（美國卡：1.95 USD + 1.95%）",
        "Seven 銀行如有收取手續費，則按每筆計費，但未公布金額；Visa 與 Mastercard 00:00–24:00",
      ],
      [
        "ATM：日本郵政銀行（Yucho）",
        "可以，每次最多 ¥50,000",
        "同樣的 Wise 免費額度，另加日本郵政銀行每次 ¥220（含稅）",
        "郵局 ATM 週一至週六 07:00–23:00，週日與國定假日 07:00–21:00",
      ],
      [
        "電車與地鐵",
        "透過 Welcome Suica App（以 Apple Pay 加值）或事先在網路上購買的票券",
        CARD_PAYMENT_FEE,
        "實體 Suica 在售票機仍需要現金；請看 Suica 一列",
      ],
      ["飯店", "可以，只要飯店接受 Visa", CARD_PAYMENT_FEE, "刷卡機詢問是否以本國貨幣付款時請選日幣：該匯率由商家決定，不是 Wise"],
    ],
    sources: (
      <>
        <strong>最後確認：{D.last}。</strong>出處：
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>wise.com/gb/pricing/card-fees</a>（以及 /us、/de、/au 版本）、
        <a href={WISE_CONVERT_GB_JPY_URL} {...X} style={LA}>Wise 英鎊換日幣計算機</a>、
        <a href={SEVEN_ELEVEN_PAYMENT_URL} {...X} style={LA}>7-Eleven 店內付款方式</a>、
        <a href={JR_EAST_SUICA_URL} {...X} style={LA}>JR 東日本 Suica</a>、
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Wise 的 Suica 指南</a>、
        <a href={SEVEN_BANK_URL} {...X} style={LA}>Seven 銀行</a>與
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本郵政銀行</a>。任何刷卡機或 ATM 詢問是否以本國貨幣付款時，請選日幣：另一個選項的匯率由商家決定，不是
        Wise。各城市的車票、周遊券與 IC 卡，請看本站的{" "}
        <Link href="/zh-tw/guides/transport/tokyo-transportation" style={LA}>東京交通攻略</Link>。
      </>
    ),
  },
  bridge: {
    para: (
      <>
        因此，對想在刷卡時使用中間匯率，並只進行兩三次大額現金提領的旅客來說，Wise 是很好的選擇；若打算每次只領 ¥10,000，就不適合。要估算提領金額，請看{" "}
        <Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={LA}>去日本要換多少日幣</Link>；要與其他卡片比較，請看本站的{" "}
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={LA}>日本旅遊信用卡推薦</Link>排名，或完整的{" "}
        <Link href="/guides/money" hrefLang="en" style={LA}>日本金錢與付款指南{EN}</Link>。
      </>
    ),
    note: (
      <>
        ATM 免費額度、日本 ATM 的限額與手續費、換匯手續費與 Suica 加值規則，都於{D.last}在 Wise 與各營運商的官方頁面重新確認；手機錢包支援國家清單於
        {D.wallets}確認。營運商未公布金額的項目，本頁照實註明未公布，不自行推測。{" "}
        <a href="#wise-fees-japan" style={LA}>跳到手續費表 ↓</a>
      </>
    ),
  },
  quick: {
    label: "快速結論",
    stats: [
      ["日本能用嗎？", "可以"],
      ["ATM 每月免費額度", "250 USD/GBP/EUR"],
      ["超過額度後", "2.69%"],
    ],
    text: (
      <>
        <strong>簡單來說：</strong>Wise 是在日本消費最划算的方式之一：中間匯率、沒有月費，每月還有免費 ATM 額度。記住兩個原則：一律
        <strong>以日幣付款</strong>（拒絕 DCC），並且<strong>減少提領次數，每次多提領一些</strong>，因為日本營運商的手續費按每筆交易收取。
      </>
    ),
    more: (
      <>
        想和 Revolut 比較？請看本站的 <Link href="/zh-tw/guides/money/wise-vs-revolut-japan" style={{ fontWeight: 600 }}>Wise vs Revolut 日本旅遊比較</Link>。
      </>
    ),
  },
  bookingLead: "卡片準備好了？抵達前也把行動數據準備好。",
  fees: {
    label: "手續費",
    h2: "Wise 卡在日本要花多少錢？",
    intro: (
      <>
        換日幣約 0.4%，ATM 每月前 250 GBP、EUR 或 USD 不收費，卡片只收一次性費用。沒有月費；在日本另外產生的費用只有 ATM 業者收取的手續費。
      </>
    ),
    headers: ["費用項目", "Wise", "說明"],
    rows: [
      ["結論", "刷卡便宜，ATM 現金每月前 250 GBP / EUR / USD（400 AUD）免費", "日本 ATM 營運商可能每筆另收手續費"],
      ["換成日幣", "英鎊約 0.40%、美元 0.36%、歐元 0.51%、澳幣 0.38%", "中間匯率；Wise 依幣別訂定換匯費（英國收費頁面：「0.24% 起」）"],
      ["以日幣餘額付款", "免費", "Wise：以已持有的幣別付款免費"],
      ["每月免費 ATM 提領額度", "250 GBP · 250 EUR · 250 USD · 400 AUD · 25,000 JPY", "依發卡國家決定，不是提款地點"],
      ["超過額度後", "超出部分的 2.69%（英國、歐元區、澳洲）", "美國卡：每次提領 1.95 USD + 1.95%；日本卡：100 JPY + 1.75%"],
      ["日本 ATM 營運商手續費", "不是 Wise 的費用", "日本郵政銀行：每次 ¥220（含稅）；Seven 銀行未公布金額"],
      ["卡片費用", "7 GBP · 7 EUR · 9 USD · 10 AUD · 1,200 JPY，一次性", "沒有月費；數位卡免費"],
    ],
    sources: (
      <>
        <strong>最後確認：{D.last}。</strong>出處：
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>wise.com/gb/pricing/card-fees</a>（以及 /us、/de、/au、/jp 版本），與 Wise 的
        <a href={WISE_CONVERT_GB_JPY_URL} {...X} style={LA}>英鎊換日幣計算機</a>（帳戶之間換匯 1,000 單位）。Wise 依幣別訂定換匯費，大額換匯有折扣，確認前
        App 會顯示確切費用。營運商手續費：
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本郵政銀行</a>。和在機場櫃檯換現金相比如何，請看本站的{" "}
        <Link href="/zh-tw/guides/money/currency-exchange-japan" style={LA}>在日本換日幣哪裡划算</Link>。
      </>
    ),
  },
  allowance: {
    label: "各國比較",
    h2: "Wise 在日本的 ATM 手續費是多少？",
    intro: (
      <>
        在每月額度以內不收費（250 GBP、EUR 或 USD，或 400 AUD），超過額度的部分收取 2.69%（美國卡每次提領收 1.95 USD + 1.95%），日本營運商的手續費另計。要注意的是，這項額度並非由日本設定：Wise
        依您最近一張卡的發卡國家決定額度，所以即使使用同一台 7-Eleven ATM，不同旅客適用的條件也可能不同。各國旅客適合優先攜帶哪張卡（包括 Starling 與 Monzo），請看{" "}
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={LA}>日本旅遊信用卡推薦</Link>。
      </>
    ),
    headers: ["發卡國家", "ATM 免費提領", "超過額度的費用", "一次性卡片費用"],
    rows: [
      ["英國", "每月 250 GBP", "超過 250 GBP 部分的 2.69%", "7 GBP"],
      ["歐元區", "每月 250 EUR", "超過 250 EUR 部分的 2.69%", "7 EUR"],
      ["美國", "每月 250 USD", "當月超過 250 USD 後，每次提領 1.95 USD + 1.95%", "9 USD"],
      ["澳洲", "每月 400 AUD", "超過 400 AUD 部分的 2.69%", "10 AUD"],
      ["日本", "每月 25,000 JPY", "超過 25,000 JPY 部分收 100 JPY + 1.75%", "1,200 JPY"],
    ],
    sources: (
      <>
        <strong>最後確認：{D.last}。</strong>出處：各國的 Wise 卡片收費頁面（wise.com/gb、/de、/us、/au 與 /jp 的 pricing/card-fees）。Wise 於 2026 年 5 月
        1 日調整了這套收費規則，並依最近一張卡的發卡國家（通常是帳戶的註冊地址）決定；因此舊指南寫的固定 1.75% 或 ¥30,000 額度，描述的是之前的制度。額度每月重設，不是每趟旅行重設。{" "}
        <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={LA}>前往 Wise 查看最新數字 →</a>
      </>
    ),
  },
  atms: {
    label: "各家 ATM",
    h2: "日本哪些 ATM 接受 Wise 卡？",
    intro: (
      <>
        Seven 銀行與日本郵政銀行，也就是 Wise 在自己的日本指南中列出的兩家。其中 Seven 銀行的 ATM 比較容易找到（幾乎每家 7-Eleven 都有），單次可提領金額也是兩倍。
      </>
    ),
    headers: ["ATM", "是否接受海外發行的卡片", "每次最多提領", "營運商本身的手續費"],
    rows: [
      [
        "Seven 銀行：7-Eleven 店內（推薦）",
        "接受：Visa、Mastercard（含 Maestro 與 Cirrus）、UnionPay、American Express、JCB、Discover、Diners Club",
        "每次 ¥100,000；ATM 讀取磁條而非晶片時為 ¥30,000",
        "未公布金額：Seven 銀行只說明手續費依卡片品牌而異，按每筆交易收取",
      ],
      [
        "日本郵政銀行：郵局與部分 FamilyMart 店內的 ATM",
        "接受：Visa、PLUS、Mastercard、Maestro、Cirrus、JCB、China UnionPay、DISCOVER",
        "每次 ¥50,000",
        "日本郵政銀行的官方說明：每次 ¥220（含稅）",
      ],
      ["AEON 銀行、Lawson、E-net 等其他便利商店 ATM", "本頁未確認", "—", "確認過的官方資料未公布"],
    ],
    sources: (
      <>
        <strong>最後確認：{D.last}。</strong>出處：
        <a href={SEVEN_BANK_URL} {...X} style={LA}>Seven 銀行海外卡片</a>與
        <a href={JAPAN_POST_URL} {...X} style={LA}>日本郵政銀行海外卡片</a>。營業時間也不同：Seven 銀行的 Visa 與 Mastercard 服務為 00:00–24:00；日本郵政銀行
        ATM 週一至週六 07:00–23:00、週日與國定假日 07:00–21:00，設在 FamilyMart 的機台為 00:05–23:55。哪些機台在哪裡、卡片被拒時怎麼辦，請看同時介紹
        AEON 銀行與 Lawson 銀行的{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LA}>日本可用海外卡片的 ATM{EN}</Link>。
      </>
    ),
  },
  operator: {
    label: "另一筆費用",
    h2: "日本的 ATM 會另外收手續費嗎？",
    paras: [
      <>
        會，而且是由機台而不是 Wise 收取，所以即使在 Wise 免費額度內提領，也不代表完全免費。日本郵政銀行表示海外發行的卡片 ATM 使用手續費為
        <strong>每次 ¥220（含稅）</strong>。Seven 銀行表示手續費依卡片品牌而異、按每筆交易收取，但海外卡片頁面沒有公布金額，所以本頁不列出數字。Wise
        在自己的日本指南中說得很清楚：若看到營運商手續費，&ldquo;是由 ATM 業者收取，不是 Wise&rdquo;。
      </>,
      <>
        這筆費用依交易筆數而非提領金額計算，所以減少提領次數，每次多提領一些比較划算。在 Seven 銀行 ATM 提領一次 ¥100,000 只付一次營運商手續費；分五次各領
        ¥20,000 就要付五次。
      </>,
      <>
        從一開始就減少現金使用，也有幫助：旅客在入境大廳排隊提領日幣，但其中有兩項費用其實不需要用日幣支付，因為出發前就能用卡片付款。有了
        <KlookLink href={K.esim} target="_blank" rel={KLOOK_REL} style={LA}>日本 eSIM</KlookLink>，抵達後就能上網，不必到機場櫃檯購買 SIM 卡；
        <KlookLink href={K.subway} target="_blank" rel={KLOOK_REL} style={LA}>東京地鐵通票</KlookLink>可搭乘東京 Metro 與都營地鐵，不必用現金為 IC
        卡加值。兩個連結都前往 Klook，Klook 會支付本站佣金，您無須支付額外費用；Klook 的價格依日期變動，所以本頁不列出。
      </>,
    ],
    cta: "前往 Wise →",
  },
  wallets: {
    label: "手機付款",
    h2: "在日本可以將 Wise 卡加入 Apple Pay 或 Google Pay 嗎？",
    para: (
      <>
        多數卡片可以；但 Suica 的情況不同，詳見下文。Wise 說明中心表示，在澳洲、巴西、加拿大、支援的歐洲經濟區（EEA）國家、以色列、日本、馬來西亞、紐西蘭、新加坡、美國或英國發行的卡片可以加入{" "}
        <strong>Apple Pay</strong>。<strong>Google Pay</strong> 的支援國家相近（包括英國、美國、澳洲、加拿大、巴西、以色列、新加坡與大部分 EEA 國家），但 Wise
        特別註明一個例外：日本發行的卡片「目前無法使用」。Wise 英國卡片頁面也列出 QR Code 付款，與 Apple Pay、Google Pay 並列。
      </>
    ),
  },
  suica: {
    label: "Suica",
    h2: "可以用 Wise 卡加值 Suica 嗎？",
    para: (
      <>
        實體 Suica 卡無法用 Wise 卡加值：JR 東日本表示 Suica 加值「只能使用現金」，Suica「無法使用信用卡加值」。iPhone 上的 Welcome Suica App 是例外：Wise 的
        <a href={WISE_SUICA_GUIDE_URL} {...X} style={LA}>Suica 指南</a>說明如何將 Wise 卡加入 Apple 錢包，再在 App 中點選「Top Up with Apple Pay」。{D.last}確認。押金、退款與加值方式請看本站的{" "}
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={LA}>日本交通 IC 卡</Link>攻略；一般卡片感應就能通過哪些閘門，請看{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={LA}>日本感應支付指南{EN}</Link>。
      </>
    ),
  },
  revolut: {
    label: "直接比較",
    h2: "在日本，Wise 和 Revolut 哪一張好？",
    paras: [
      <>
        刷卡與週末消費適合 Wise；使用付費方案且常在 ATM 提領現金，適合 Revolut。兩張卡的收費表依方案並排比較，請看本站的{" "}
        <Link href="/zh-tw/guides/money/wise-vs-revolut-japan" style={LA}>Wise vs Revolut 日本旅遊比較</Link>。
      </>,
      <>
        想要單一匯率、單一公開手續費、不必費心管理，選 Wise；願意配合方案規則換取更高的 ATM 免費額度，選 Revolut。兩者最大的差別在於收費的設計：Wise
        不論星期幾都收同樣的換匯手續費，Revolut 的額度與週末匯率則取決於您的方案等級。Revolut 各方案的 ATM 免費提領額度與週末加價，整理在本站的{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={LA}>在日本使用 Revolut{EN}</Link>指南中。
      </>,
    ],
    headers: ["", "Wise（英國卡）", "Revolut Standard（英國）", "現金"],
    rows: [
      ["適合誰", "多數旅客：單一公開手續費，週末不加價", "使用付費方案、常領現金的人", "小餐館、寺廟等不收卡的地方"],
      ["每月免費 ATM 提領額度", "250 GBP", "£200 或 5 次，以先到者為準", "—"],
      ["超過額度後", "超出部分的 2.69%", "2%（最低 £1）", "—"],
      ["換成日幣", "從英鎊約 0.40%，不分星期幾", "週一至週五每月 £1,000 以內不加收；週末 1%", "換匯櫃檯自己的匯率"],
      ["實體 Suica 加值", "不行（只收現金）", "不行（只收現金）", "可以"],
    ],
    sources: (
      <>
        <strong>最後確認：{D.last}。</strong>出處：
        <a href={WISE_CARD_FEES_GB_URL} {...X} style={LA}>Wise 英國卡片收費</a>、
        <a href={REVOLUT_ABROAD_URL} {...X} style={LA}>Revolut：在海外使用 Revolut</a>與
        <a href={JR_EAST_SUICA_URL} {...X} style={LA}>JR 東日本 Suica</a>。以平日換好的日幣消費，不會產生 Revolut 的週末費用。
      </>
    ),
    more: (
      <>
        這項比較內容較多，因此另外整理成一頁，兩張收費表並排列出：
        <Link href="/zh-tw/guides/money/wise-vs-revolut-japan" style={LA}>Wise vs Revolut 日本旅遊比較</Link>。若想看兩者與其他卡片（包括海外完全不收費的卡）相比的位置，請從本站的{" "}
        <Link href="/zh-tw/guides/money/best-travel-card-japan" style={LA}>日本旅遊信用卡推薦</Link>開始。
      </>
    ),
  },
  what: {
    label: "概覽",
    h2: "Wise 卡是什麼？",
    paras: [
      <>
        Wise（舊名 TransferWise）是附有簽帳金融卡的多幣別帳戶。它不像傳統銀行會在匯率上加價，而是以中間匯率換匯（用 Wise 的話說，就是「在 Google
        上查得到的匯率」），另外收取明列的手續費。機場與市區換匯櫃檯公告的日幣匯率與中間匯率相差多少，請看本站的{" "}
        <Link href="/zh-tw/guides/money/currency-exchange-japan" style={LA}>在日本換日幣哪裡划算</Link>。
      </>,
      <>
        一個帳戶可以持有包括日幣在內的數十種貨幣。您可以在出發前換好日幣、從日幣餘額付款，也可以持有本國貨幣、消費時再由 Wise 換匯。這是簽帳金融卡，而不是信用卡，只能用已存入的金額消費。
      </>,
    ],
  },
  how: {
    label: "使用方式",
    h2: "在日本怎麼使用 Wise",
    steps: [
      {
        title: "出發前申辦卡片並存入款項",
        desc: "Wise 卡以郵寄方式寄達，請在旅行前提早申請。把錢存入帳戶，若想要也可以先換成日幣，在出發前以中間匯率鎖定匯率。",
      },
      {
        title: "持有日幣，或讓 Wise 自動換匯",
        desc: "您可以先把錢兌換成日幣，存放在 Wise 帳戶中，也可以直接以其他幣別消費，在付款時由 Wise 換匯。Wise 英國卡片頁面表示，若您沒有持有該幣別，「我們會以最佳匯率自動換匯」；持有日幣只是讓您能事先鎖定匯率。",
      },
      {
        title: "一律選擇以日幣（JPY）付款",
        desc: "刷卡機與 ATM 可能會詢問您是否改以本國貨幣付款，而非日幣，這就是動態貨幣轉換（DCC），匯率由商家而不是 Wise 決定。請拒絕此選項，並選擇以日幣（JPY）付款，讓 Wise 以中間匯率換匯。",
      },
      {
        title: "大額提領，不要小額多次",
        desc: "Seven 銀行表示海外發行的卡片每次可提領 ¥100,000（機台必須讀取磁條時為 ¥30,000），日本郵政銀行為 ¥50,000。日本營運商的手續費按每筆收取，所以一次提領較大金額，比三次小額提領更省手續費；而且 Wise 額度按月計算，長途與短途旅行共用同樣的免費額度。",
      },
    ],
    cta: "前往 Wise →",
  },
  prosCons: {
    label: "評估",
    h2: "在日本使用 Wise 的優缺點",
    prosLabel: "優點",
    consLabel: "缺點",
    pros: [
      "中間匯率：用 Wise 的話說，就是「在 Google 上查得到的匯率」",
      "沒有月費或年費，只收一次性卡片費（9 USD / 7 GBP / 7 EUR / 10 AUD）",
      "每月 250 USD、GBP 或 EUR，或 400 AUD 以內 ATM 提領免費",
      "使用已持有的日幣餘額付款不收取手續費",
      "可在 Seven 銀行與日本郵政銀行 ATM 使用：Wise 自己為日本列出的兩家",
      "美國、英國、EEA、澳洲與其他列出國家的卡片可加入 Apple Pay 與 Google Pay",
    ],
    cons: [
      "日本機台另收手續費：日本郵政銀行公布每次 ¥220（含稅）",
      "超過每月額度後收 2.69%，美國卡每次提領收 1.95 USD + 1.95%",
      "額度按月而不是按趟計算：無論是兩週旅行或週末旅行，每月額度都是 250",
      "不是信用卡，沒有購物保障與紅利點數",
      "在日本發行的 Wise 卡無法使用 Google Pay",
      "需要用手機 App 設定與管理",
    ],
  },
  cash: {
    label: "別忘了現金",
    h2: "您仍然需要一些現金",
    paras: [
      <>
        即使持有方便的卡片，日本仍有許多地方只收現金：小餐館、居酒屋、寺廟、神社與市場攤位常常只收現金（逐一整理的地點請看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>在日本可以只靠刷卡不帶現金嗎{EN}</Link>）。抵達時一次提領較大金額作為備用現金，ATM 業者的手續費會比每隔一天提領一次更少。
      </>,
      <>
        在需要動用備用現金之前，建議先安排好從機場前往市區的交通，因為這是少數能提早用卡片付款的日本交通費之一：
        <KlookLink href={K.nex} target="_blank" rel={KLOOK_REL} style={LA}>成田特快 N&apos;EX 來回票</KlookLink>出發前就能在 Klook 購票，入境大廳的 ATM
        就成為備用選項，而不是非用不可。此連結為聯盟行銷連結，價格以 Klook 為準。
      </>,
      <>
        哪些機台接受海外卡片、卡片被拒時怎麼辦，請看本站的{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={LR}>日本 ATM 指南{EN}</Link>；哪些地方能刷卡，請看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={LR}>現金與刷卡指南{EN}</Link>。
      </>,
      <>
        以日幣計價的周遊券，最能直接反映不同卡片之間的匯率差異：從新宿出發的{" "}
        <Link href="/zh-tw/guides/attractions/hakone-free-pass" style={LA}>箱根周遊券</Link>與{" "}
        <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={LA}>JR 關西地區鐵路周遊券</Link>都以日幣計價。在國外使用 Wise App 也需要手機行動數據，本站的{" "}
        <Link href="/guides/esim/cheapest-esim-japan" hrefLang="en" style={LA}>日本最便宜 eSIM{EN}</Link>排名列出各容量的最低價格。醫療保障需要另外投保：請看本站的{" "}
        <Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={LA}>日本旅遊保險推薦</Link>。
      </>,
    ],
  },
  faqHeading: "Wise 卡在日本：常見問題",
  faq,
  moreFaq,
  related: [
    { href: "/zh-tw/guides/money/how-much-yen-to-bring-japan", title: "去日本要換多少日幣？每天現金 ¥3,000～¥5,000" },
    { href: "/zh-tw/guides/money/wise-vs-revolut-japan", title: "Wise vs Revolut 日本旅遊比較 2026：多幣卡怎麼選" },
    { href: "/zh-tw/guides/money/best-travel-card-japan", title: "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選" },
    { href: "/guides/money/atms-in-japan", title: `日本 ATM：海外卡片與手續費 2026${EN}` },
    { href: "/guides/money/cash-vs-card-japan", title: `日本現金還是刷卡 2026：能刷卡與需要日幣的地方${EN}` },
    { href: "/guides/money/revolut-card-japan", title: `在日本能用 Revolut 嗎？手續費與 ATM 2026${EN}` },
  ],
  banner: {
    title: "出發前準備好 Wise 卡",
    desc: "Wise 卡以郵寄方式寄達，請提早申請。抵達日本就能以中間匯率消費，不必去機場換匯櫃檯。",
    cta: "前往 Wise →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwWiseCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <WiseCardIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      payBeforeLand={
        <KlookTripPrep
          label="抵達前付款"
          heading="抵達前可以先用卡片付哪些費用？"
          intro="每一筆在出發前付清的預訂，都能減少抵達當天需要動用的 ATM 免費額度，也少付一次日本機台的每筆手續費。以下六項都能在出發前透過 Klook 購買；請依照您抵達的機場選擇交通方式："
          items={payBeforeLandItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "凍結卡片、查看每筆換匯與確認 ATM 額度都在 Wise App 中操作，因此，抵達入境閘口時就能使用行動數據，對 Wise 卡比其他卡片更重要。",
            },
            {
              label: "京成 Skyliner 車票",
              ctaLabel: "查看 Skyliner 車票 →",
              why: "成田到上野或日暮里，出發前先用卡片付款，不必抵達後再到售票機用日幣購買。",
            },
            {
              label: "成田機場利木津巴士",
              ctaLabel: "查看利木津巴士 →",
              why: "從成田前往東京市區各站與飯店的巴士，車資在出發前付清。",
            },
            {
              label: "JR HARUKA 關空特急車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "抵達關西機場的旅客：前往京都或大阪的 JR HARUKA，出發前購買，不必到 JR 售票櫃檯。",
            },
            {
              label: "東京地鐵通票（24 / 48 / 72 小時）",
              ctaLabel: "查看地鐵通票 →",
              why: "東京 Metro 與都營地鐵 24、48 或 72 小時不限次數搭乘，不必一直用現金為 IC 卡加值。",
            },
            {
              label: "東京出發富士山・箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "固定出發時間的巴士座位本來就要提前預訂，也是東京行程中金額較大的單筆費用之一，適合以事先確認的匯率付款。",
            },
          ])}
        />
      }
      tripPrep={
        <KlookTripPrep
          heading="其他行前準備"
          intro="卡片申辦好之後，還有三項預訂，建議在出發前先完成，不必等到入境大廳："
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 方案 →",
              why: "Wise 卡完全透過 App 管理，出發前開通日本 eSIM，抵達後就能查看餘額與凍結卡片。",
            },
            {
              label: "成田特快 N'EX 來回票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "提前預訂成田與東京之間的來回票，就是出發前先用卡片付清一筆車資，不必抵達後在售票處購買。",
            },
            {
              label: "東京地鐵通票（24 / 48 / 72 小時）",
              ctaLabel: "查看地鐵通票 →",
              why: "海外發行的感應式卡片無法直接感應通過東京 Metro 與都營地鐵的閘門，所以預付的地鐵通票是不必持有 IC 卡餘額就能搭乘的最簡單方式。",
            },
          ])}
        />
      }
    />
  );
}
