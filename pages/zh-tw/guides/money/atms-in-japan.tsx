import KlookTripPrep from "../../../../components/KlookTripPrep";
import AtmsIntl, {
  ATM_SOURCES as S,
  atmsDates,
  atmsTripPrepItems,
  guideLinker,
  relatedFor,
  type AtmsCopy,
} from "../../../../components/AtmsIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";

/**
 * Traditional Chinese edition of /guides/money/atms-in-japan (task jtk-20270103-TR02). The same
 * sections, tables, figures, check dates, sources and partner links as the English page; the layout is
 * components/AtmsIntl.tsx.
 *
 * Title: "日本 ATM 提款" with 7-11 and 郵局, as Taiwanese readers search for them (ana.co.jp/zh/tw
 * "提領", livejapan.com/zh-tw "可以提領外幣的ATM", "郵局銀行ATM"; checked 3 Jan 2027). Body text keeps
 * the Traditional Chinese money pages' names: Seven 銀行、日本郵政銀行、AEON 銀行、Lawson 銀行、E-net;
 * a credit-card withdrawal is 預借現金.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/atms-in-japan";
const D = atmsDates(LOCALE);
const G = guideLinker(LOCALE);
const X = { target: "_blank", rel: "noopener" } as const;

const TITLE = "日本 ATM 提款 2026：7-11、郵局手續費與上限";
const H1 = "日本 ATM 提款 2026：哪些 ATM 接受海外卡、手續費與提領上限";
const DESC =
  "日本 ATM 提款：7-11、郵局、AEON、Lawson 能否用海外卡。手續費郵局 ¥220、AEON 12 月 16 日起 ¥880，另列上限與英文畫面。";

const faq = [
  {
    q: "日本哪些 ATM 接受海外發行的卡片？",
    a: `Seven 銀行（7-Eleven）、日本郵政銀行（郵局）、AEON 銀行、Lawson 銀行（Lawson）與 E-net（全家 FamilyMart），也就是便利商店與郵局的 ATM 網路，而不是大型商業銀行分行的 ATM。Seven 銀行接受的卡片品牌最多：Visa、Mastercard、UnionPay（銀聯）、American Express、JCB、Discover 與 Diners Club，每次可提領 ¥100,000，日本郵政銀行、AEON 銀行與 Lawson 銀行則為 ¥50,000。${D.rechecked}於各營運商官方網站確認。`,
  },
  {
    q: "日本 ATM 手續費是多少？",
    a: `ATM 本身的手續費：日本郵政銀行 ¥220（部分海外發行卡「可能收取」），AEON 銀行自 2026 年 12 月 16 日起對 Visa、Mastercard 與 UnionPay 收 ¥880（在此之前 UnionPay 為 ¥75）。Seven 銀行、Lawson 銀行與 E-net 未公布金額，手續費依卡片品牌或發卡銀行而異，會在您確認前顯示在畫面上。發卡機構的手續費另計。${D.rechecked}確認。`,
  },
  {
    q: "Wise 或 Revolut 卡可以在日本 ATM 提款嗎？",
    a: `可以。兩者都是 Visa 或 Mastercard 簽帳金融卡，因此和其他有這些標誌的卡片一樣，可在 Seven 銀行、日本郵政銀行、AEON 銀行與 Lawson 銀行的 ATM 使用；沒有任何營運商特別提到這兩個品牌。Wise 每月 250 GBP、EUR 或 USD（400 AUD）以內免費，超過部分收 2.69%；Revolut 英國 Standard 方案每月 £200 或 5 次以內免費，超過部分收 2%。ATM 本身的手續費另計；在畫面上選擇日圓而不是本國貨幣，換匯就由 Wise 或 Revolut 處理。Wise 數據於${D.wise}確認，Revolut 於${D.revolut}確認。`,
  },
  {
    q: "應該提領多少現金？",
    a: `抵達時帶 ¥10,000–¥20,000，每天的現金預算抓 ¥2,000–¥8,000（中等預算旅行為 ¥3,000–¥5,000），用在寺廟、市場攤販、地方公車與交通 IC 卡加值。在上限允許的範圍內盡量減少提領次數：ATM 手續費按次收取，所以在日本郵政銀行一次提領 ¥50,000 只收一次 ¥220，分五次各提 ¥10,000 則可能收五次。這與本站「要帶多少日幣」及「現金與信用卡」指南的數字相同。`,
  },
  {
    q: "日本 7-11 的 ATM 可以用海外卡提款嗎？",
    a: `可以。7-Eleven 店內的 ATM 就是 Seven 銀行的 ATM，Seven 銀行列出的海外發行卡品牌有 Visa、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、Discover 與 Diners Club，並註明部分帶有這些標誌的卡片仍可能無法使用。每次上限 ¥100,000，以磁條讀取時為 ¥30,000；Visa 與 Mastercard 可在 00:00–24:00 使用。Seven 銀行未公布手續費金額，只說明依卡片品牌而異，因此請以確認前畫面上顯示的金額為準。${D.rechecked}於 sevenbank.co.jp 確認。`,
  },
  {
    q: "日本的 ATM 是 24 小時營業嗎？",
    a: `E-net 標示全年無休 24 小時；Lawson 銀行為 24 小時，但 3:00–4:00 之間約有 15 分鐘暫停，且只能在營業中的店內使用。Seven 銀行的 Visa/PLUS 與 Mastercard/Maestro/Cirrus 為 00:00–24:00，其他品牌夜間短暫暫停（UnionPay、JCB 與 Discover 00:10–23:50，American Express 00:05–23:50，Diners Club 00:05–23:55）。郵局內的日本郵政銀行 ATM 為週一至週六 7:00–23:00，週日與國定假日 7:00–21:00，深夜無法使用。服務時間於${D.rechecked}確認。`,
  },
  {
    q: "日本 ATM 一次最多可以提領多少？",
    a: `Seven 銀行每次 ¥100,000，E-net 以 IC 晶片讀取為 ¥100,000；日本郵政銀行、AEON 銀行與 Lawson 銀行每次上限都是 ¥50,000。此外還有您本國銀行的每日上限，而 ATM 無法告訴您這個金額，請在出發前確認。上限於${D.rechecked}在各營運商官方頁面確認（E-net 依其自家公告）。`,
  },
  {
    q: "為什麼我的提領上限只有 ¥30,000 或 ¥40,000？",
    a: `因為 ATM 讀取的是磁條，而不是 IC 晶片。以磁條交易時，Seven 銀行每次上限降為 ¥30,000，E-net 降為 ¥40,000；以晶片讀取時兩者都是 ¥100,000。晶片卡改以磁條讀取時也會適用較低的上限，所以請分幾次提領，不要以為卡片被拒絕了。`,
  },
  {
    q: "全家的 ATM 可以用海外卡提款嗎？",
    a: `可以。全家（FamilyMart）的 ATM 是 E-net ATM，E-net 接受海外發行的 Visa、Mastercard、UnionPay 與 JCB 卡，全年無休 24 小時。以 IC 晶片讀取時每次上限 ¥100,000，以磁條讀取時為 ¥40,000。E-net 未公布手續費金額：由合作銀行訂定，發卡機構也可能另收費用。${D.checked}確認。`,
  },
  {
    q: "ATM 會要我選擇以日圓或本國貨幣付款嗎？",
    a: `部分品牌會。Seven 銀行說明，Visa 與 Mastercard 可選擇本國貨幣或日圓，JCB、Discover、UnionPay、American Express 與 Diners Club 則不提供。請選日圓：本國貨幣的金額是由提供該換算的一方依其匯率換算，而不是由您的銀行依其公布的匯率換算。`,
  },
  {
    q: "ATM 拒絕我的卡片時該怎麼辦？",
    a: `在認定卡片被鎖之前，先換另一個網路的 ATM 試試：五個網路接受的品牌與服務時間各不相同，在某台 ATM 被拒，原因常常是品牌或時段，而不是您的卡片。如果金額較大，請調低：Seven 銀行對超過上限的提領，說明是降低金額後再試一次。如果密碼（PIN）被拒，Seven 銀行的說明是聯絡發卡機構。`,
  },
];

const copy: AtmsCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本 ATM 提款" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "接受海外發行卡片的 ATM 網路共有五個，只有其中幾個公布手續費。卡片品牌、手續費、服務時間與上限，全部依各營運商的官方頁面整理。",
  badges: ["比較 5 個 ATM 網路", `${D.rechecked}確認數據`],
  answer: {
    bold:
      "Seven 銀行（7-Eleven）、日本郵政銀行（郵局）、AEON 銀行與 Lawson 銀行的 ATM 都接受海外發行的 Visa 與 Mastercard 卡片；每次可提領金額以 Seven 銀行最高，為 ¥100,000，其他三家為 ¥50,000。",
    rest: (
      <>
        ATM 本身每次的手續費：日本郵政銀行為 <strong>¥220</strong>（「可能收取」），AEON 銀行自 2026 年 12 月 16 日起對 Visa、Mastercard 與
        UnionPay 收 <strong>¥880</strong>；Seven 銀行與 Lawson 銀行未公布金額，會在您確認前顯示在畫面上。四家都於{D.rechecked}在營運商官方網站確認，您本國銀行的手續費另計。
      </>
    ),
    headers: ["ATM 網路", "每次手續費（海外發行卡）", "每次上限", "24 小時？", "英文畫面"],
    rows: [
      {
        name: "Seven 銀行（7-Eleven）：首選",
        fee: "未公布；依卡片品牌而異，確認前顯示在畫面上",
        limit: "¥100,000（磁條 ¥30,000）",
        hours: "Visa 與 Mastercard 可以（00:00–24:00）；其他品牌在午夜前後暫停 10–20 分鐘",
        english: "有；插卡後可從含英文在內的 12 種語言中選擇",
      },
      {
        name: "日本郵政銀行（郵局）",
        fee: "部分卡片「可能收取」¥220（含稅）",
        limit: "¥50,000",
        hours: "否；郵局為週一至週六 7:00–23:00，週日與國定假日 7:00–21:00",
        english: "服務頁面未說明",
      },
      {
        name: "AEON 銀行",
        fee: "2026 年 12 月 16 日起 Visa、Mastercard 與 UnionPay 收 ¥880（在此之前 UnionPay ¥75）",
        limit: "¥50,000",
        hours: "品牌表標示 24 小時，但依所在設施的營業時間",
        english: "有；7 種語言之一",
      },
      {
        name: "Lawson 銀行（Lawson）",
        fee: "未公布；依卡片與發卡銀行而異，顯示在畫面上",
        limit: "¥50,000（以 ¥10,000 為單位）",
        hours: "可以，3:00–4:00 之間暫停 15 分鐘；依店鋪營業時間",
        english: "有；日文、英文、中文、韓文",
      },
      {
        name: "E-net（全家 FamilyMart）",
        fee: "未公布；由合作銀行訂定",
        limit: "¥100,000（磁條 ¥40,000）",
        hours: "可以；全年無休 24 小時",
        english: "海外卡頁面未說明",
      },
    ],
    sources: (
      <>
        最後確認：{D.rechecked}。官方頁面：
        <a href={S.sevenBank} {...X}>Seven 銀行的卡片與服務時間</a>、
        <a href={S.sevenBankLang} {...X}>語言與上限</a>、
        <a href={S.jpBank} {...X}>日本郵政銀行</a>、
        <a href={S.aeon} {...X}>AEON 銀行</a>及其
        <a href={S.aeonFaq} {...X}>ATM 常見問題</a>、
        <a href={S.lawson} {...X}>Lawson 銀行</a>、
        <a href={S.enet} {...X}>E-net</a>。ATM 在信用卡與隨身現金之間扮演什麼角色，請看
        <G to="/guides/money" style={{ color: "var(--text)", fontWeight: 600 }}>日本金錢與付款指南</G>。
      </>
    ),
  },
  quick: {
    label: "快速解答",
    stats: [
      ["接受品牌最多", "Seven 銀行"],
      ["全年無休 24 小時", "E-net"],
      ["有公布的手續費", "日本郵政銀行 ¥220；AEON 12 月 16 日起 ¥880"],
    ],
    bold: "先找 7-Eleven。",
    rest:
      "Seven 銀行接受的海外品牌最多，每次可提領 ¥100,000，高於日本郵政銀行、AEON 銀行與 Lawson 銀行的 ¥50,000，而且 Visa 與 Mastercard 全天候可用。手續費會在您確認前顯示在畫面上；Seven 銀行、Lawson 銀行與 E-net 的金額只會出現在這個畫面。",
    cta: "出發前辦一張 Wise 卡 →",
    note: "推廣連結：若您透過此連結申辦，本站可能獲得佣金，您不需多付任何費用。",
  },
  which: {
    label: "比較",
    h2: "日本哪些 ATM 接受海外發行的卡片？",
    intro:
      "Seven 銀行（7-Eleven）、日本郵政銀行、AEON 銀行、Lawson 銀行與 E-net（全家 FamilyMart），也就是便利商店與郵局的 ATM 網路，而不是瑞穗、三菱 UFJ（MUFG）或三井住友（SMBC）分行的 ATM。五家之中，Seven 銀行接受的品牌最多，每次可提領的金額也最高，為 ¥100,000。",
    headers: ["ATM 網路", "ATM 設置地點", "接受的海外品牌", "日本端手續費", "服務時間", "每次上限"],
    rows: [
      {
        name: "Seven 銀行",
        sub: "7-Eleven 店內的 ATM",
        where: "7-Eleven 店內，以及機場與購物中心；Seven 銀行統計超過 28,000 台。",
        brands: "Visa、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、DISCOVER、Diners Club；並註明部分帶有這些標誌的卡片仍可能無法使用。",
        fee: "未公布金額。Seven 銀行只說明手續費依海外發行卡的品牌而異。",
        hours: "Visa/PLUS 與 Mastercard/Maestro/Cirrus 00:00–24:00。UnionPay、JCB 與 Discover 00:10–23:50，American Express 00:05–23:50，Diners Club 00:05–23:55。",
        limit: "每次 ¥100,000；以磁條讀取時為 ¥30,000。",
      },
      {
        name: "日本郵政銀行",
        sub: "郵局的 ATM",
        where: "全國各地郵局，以及部分便利商店內的日本郵政銀行 ATM。",
        brands: "「VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China Unionpay and DISCOVER」。",
        fee: "「使用部分海外發行的卡片時，可能收取 ATM 使用手續費（每次 ¥220，含稅）」。",
        hours: "郵局內的 ATM：週一至週六 7:00–23:00；週日、國定假日、1 月 1–3 日與 12 月 31 日 7:00–21:00。便利商店內的 ATM：0:05–23:55（每月第三個週一從 7:00 起）。",
        limit: "「每次提領上限為 50,000 日圓」。",
      },
      {
        name: "E-net",
        sub: "全家、唐吉訶德的 ATM",
        where: "全家（FamilyMart）、唐吉訶德、Daily Yamazaki 與 Poplar 等店鋪，並非每家分店都有。",
        brands: "Visa、Mastercard、UnionPay（銀聯）與 JCB。",
        fee: "未公布金額。手續費由合作銀行訂定，發卡機構也可能另收費用。",
        hours: "全年無休 24 小時。",
        limit: "以 IC 晶片提領每次 ¥100,000；以磁條交易為 ¥40,000。",
      },
      {
        name: "Lawson 銀行",
        sub: "Lawson 店內的 ATM",
        where: "Lawson 店內、部分商業設施，以及羽田第 3 航廈、成田第 1 與第 3 航廈、關西與那霸等機場；但有些 Lawson 店內沒有接受海外卡的 ATM。",
        brands: "Visa、Plus、JCB、UnionPay、Mastercard、Maestro 與 Cirrus。",
        fee: "未公布金額。Lawson 銀行說明手續費依卡片與發卡銀行而異，會在您確認前顯示在畫面上。",
        hours: "24 小時，但 3:00–4:00 之間約有 15 分鐘維護；且只在 ATM 所在店鋪營業時可用。",
        limit: "每次 ¥50,000，以 ¥10,000 為單位。",
      },
      {
        name: "AEON 銀行",
        sub: "AEON 購物中心的 ATM",
        where: "AEON 購物中心、MINISTOP 等便利商店、機場與主要車站。",
        brands: "UnionPay、Mastercard、Maestro、Cirrus、Visa、PLUS、JCB 與 Discover。",
        fee: "目前 UnionPay 每次 ¥75（含稅）。2026 年 12 月 16 日起，海外發行的 Visa、Mastercard 與 UnionPay 卡每次 ¥880。",
        hours: "品牌表中所有品牌皆為 24 小時，但 AEON 的常見問題說明服務時間依設置地點的營業時間。",
        limit: "每次 ¥50,000。",
      },
    ],
    sources: (
      <>
        最後確認：{D.rechecked}。官方頁面：
        <a href={S.sevenBank} {...X} style={{ fontWeight: 600 }}>Seven 銀行海外發行卡</a>、
        <a href={S.jpBank} {...X} style={{ fontWeight: 600 }}>日本郵政銀行海外卡 ATM 服務</a>、
        <a href={S.aeon} {...X} style={{ fontWeight: 600 }}>AEON 銀行海外發行卡</a>、
        <a href={S.lawson} {...X} style={{ fontWeight: 600 }}>Lawson 銀行海外卡 ATM</a>與
        <a href={S.enet} {...X} style={{ fontWeight: 600 }}>E-net 海外卡</a>。
      </>
    ),
    note: `E-net 的晶片與磁條上限來自其變更上限的自家公告，於${D.checked}首次確認。Seven 銀行、Lawson 銀行與 E-net 沒有公布海外卡的手續費金額，因此本站不借用比較網站的數字，而是留白。手續費可能調整：ATM 會在您確認提領前於畫面上顯示費用。`,
  },
  nextStep: {
    label: "下一步",
    h2: "抵達前：行動數據與機場列車",
    intro: "如果第一段車資已經付好，手機也已經有數據可以查到最近的 7-Eleven，就不必在機場排隊等 ATM。",
    cards: [
      {
        kind: `eSIM：輸入折扣碼 ${SIMBYE_DISCOUNT_CODE}，享 ${SIMBYE_DISCOUNT_PERCENT}% 折扣`,
        title: "Simbye 日本 eSIM",
        why: `在家先安裝，通過入境審查時地圖、乘車 App 與飯店入住就能用。透過此連結，所有方案都會套用 ${SIMBYE_DISCOUNT_PERCENT}% 折扣碼。`,
        cta: "查看 Simbye eSIM →",
      },
      {
        kind: "eSIM",
        title: "Klook 日本 eSIM",
        why: "SoftBank 5G 或 IIJ（Docomo）的數據，可以和門票、機場接送在同一個 Klook 結帳流程中購買。",
        cta: "查看 Klook eSIM 方案 →",
      },
      {
        kind: "成田機場 → 東京",
        title: "京成 Skyliner 車票",
        why: "從成田到日暮里與上野最快的列車；出發前購票，抵達後可直接走向月台。",
        cta: "查看 Skyliner →",
      },
      {
        kind: "關西機場 → 大阪／京都",
        title: "JR HARUKA 機場特急",
        why: "從關西機場直達天王寺、新大阪與京都，是可以在抵達前先購買的車票。",
        cta: "查看 HARUKA 車票 →",
      },
    ],
    note: "以上連結前往 Klook 與 Simbye，兩家會支付我們佣金，您不需多付費用。價格與是否有票以各平台為準，請在商品頁面選擇所選日期確認。",
  },
  fees: {
    label: "手續費",
    h2: "日本 ATM 手續費是多少？",
    lead: (
      <>
        <strong>日本郵政銀行 ¥220（「可能收取」），AEON 銀行自 2026 年 12 月 16 日起對 Visa、Mastercard 與 UnionPay 收 ¥880</strong>，這是營運商公布的兩個金額。在此之前，AEON 對 UnionPay 卡每次收 ¥75。Seven 銀行只說明手續費依海外發行卡的品牌而異，Lawson 銀行說明依卡片與發卡銀行而異，E-net 則說明由合作銀行訂定、發卡機構可能另收費用；三家都沒有寫出金額，所以這裡也不列出。{D.rechecked}確認。想把這些手續費和換匯櫃檯匯率中隱含的價差相比，請看
        <G to="/guides/money/currency-exchange-japan">日本換匯：ATM 與換匯櫃檯比較</G>。
      </>
    ),
    headers: ["ATM 網路", "ATM 每次手續費（海外發行卡）", "上限"],
    rows: [
      ["日本郵政銀行", "部分卡片「可能收取」¥220（含稅）", "¥50,000"],
      ["AEON 銀行", "目前 UnionPay ¥75；2026 年 12 月 16 日起 Visa、Mastercard 與 UnionPay ¥880", "¥50,000"],
      ["Seven 銀行（7-Eleven）", "未公布；依卡片品牌而異，顯示在畫面上", "¥100,000（磁條 ¥30,000）"],
      ["Lawson 銀行（Lawson）", "未公布；依卡片與發卡銀行而異，顯示在畫面上", "¥50,000"],
      ["E-net（全家 FamilyMart）", "未公布；由合作銀行訂定", "¥100,000（磁條 ¥40,000）"],
    ],
    sources: (
      <>
        最後確認：{D.rechecked}。資料來源：<a href={S.jpBank} {...X}>日本郵政銀行</a>、<a href={S.aeon} {...X}>AEON 銀行</a>、
        <a href={S.sevenBank} {...X}>Seven 銀行</a>、<a href={S.lawson} {...X}>Lawson 銀行</a>、<a href={S.enet} {...X}>E-net</a>。
      </>
    ),
    paras: [
      <>
        在日本提款會有兩種手續費，由不同的一方收取。第一種是上表的 ATM 手續費，會在您確認前顯示在畫面上。第二種是您本國銀行的手續費：依卡片不同，可能是海外 ATM 手續費、按金額計算的比例，或匯率價差。值得為此挑選卡片的是第二種，因為整趟旅程每次提款、每次刷卡都會重複收取，
        <G to="/guides/money/best-travel-card-japan">旅遊信用卡比較</G>整理了各類卡片的收費。使用 Revolut 卡時，這第二種費用在方案的每月免費額度內為零，超過部分收 2%；各方案的額度請看
        <G to="/guides/money/revolut-card-japan">Revolut 在日本</G>，兩種免費額度在 7-Eleven ATM 哪一個比較划算，請看
        <G to="/guides/money/wise-vs-revolut-japan">Wise vs Revolut 日本旅遊比較</G>。數據於{D.checked}確認。
      </>,
      <>
        提款次數越少，第二種手續費重複的次數也越少；而且現在用同一張卡感應，就能在多數連鎖店結帳，在東京地下鐵與都營的驗票閘門也能直接支付車資。
        <G to="/guides/money/contactless-payment-japan">日本哪裡可以感應支付</G>列出仍需要您在這裡提領現金的地方，
        <G to="/guides/money/cash-vs-card-japan">日本現金與信用卡比較</G>則附上每天需要的現金金額。
      </>,
    ],
  },
  hours: {
    label: "服務時間",
    h2: "日本的 ATM 是 24 小時營業嗎？",
    paras: [
      "E-net 是：它對所接受的海外卡標示全年無休 24 小時。Seven 銀行在多數旅客持有的兩個品牌上也幾乎是 24 小時：Visa/PLUS 與 Mastercard/Maestro/Cirrus 為 00:00–24:00，其餘品牌夜間短暫暫停：UnionPay、JCB 與 Discover 00:10–23:50，American Express 00:05–23:50，Diners Club 00:05–23:55。Lawson 銀行同樣標示 24 小時，只有 3:00–4:00 之間約 15 分鐘的維護時間。",
      `讓許多人措手不及的例外是日本郵政銀行。郵局內的 ATM 為週一至週六 7:00–23:00，週日、國定假日、1 月 1–3 日與 12 月 31 日為 7:00–21:00；便利商店內的機台為 0:05–23:55，每月第三個週一從 7:00 起。因此在日本深夜提款就要去便利商店，而且除了 ATM 網路的服務時間，也要看店鋪本身的營業時間：即使是 24 小時的網路，設在 23:00 關門的店內，23:00 也就無法使用。服務時間於${D.rechecked}確認。`,
    ],
  },
  limits: {
    label: "上限",
    h2: "日本 ATM 最多可以提領多少現金？",
    paras: [
      "Seven 銀行與 E-net（IC 晶片讀取）每次 ¥100,000，日本郵政銀行、AEON 銀行與 Lawson 銀行每次 ¥50,000（Lawson 以 ¥10,000 為單位）。磁條交易的上限較低：Seven 銀行 ¥30,000，E-net ¥40,000，因此晶片卡改以磁條讀取時，就提領不到表列的上限。",
      <>
        真正會卡住的通常是您本國銀行的每日上限，而 ATM 無法告訴您是多少。請在出發前確認這個上限，以及卡片是否已開通海外提款。Seven 銀行對超過上限的提領，說明只是降低金額再試一次；畫面看起來像是被拒絕，知道這一點會比較安心。上限於{D.rechecked}確認。整趟旅程要提領幾次，取決於每天需要的現金，
        <G to="/guides/money/how-much-yen-to-bring-japan">去日本要換多少日幣</G>依旅行風格整理了這個數字。
      </>,
    ],
  },
  cards: {
    label: "卡片",
    h2: "Wise 或 Revolut 卡可以在日本 ATM 提款嗎？",
    bold: "可以。兩者都是 Visa 或 Mastercard 簽帳金融卡，因此和其他有這些標誌的卡片一樣，可在 Seven 銀行、日本郵政銀行、AEON 銀行與 Lawson 銀行的 ATM 使用。",
    rest: `Wise 每月 250 GBP、EUR 或 USD（400 AUD）以內免費，超過部分收 2.69%；Revolut 英國 Standard 方案每月 £200 或 5 次以內免費，超過部分收 2%（Wise 於${D.wise}確認，Revolut 於${D.revolut}確認）。上表的 ATM 營運商手續費另計，而且沒有任何營運商特別提到這兩張卡。`,
    second:
      "不論用哪一張卡，有兩個習慣可以壓低費用。畫面出現本國貨幣選項時，請選日圓：Seven 銀行在 Visa 與 Mastercard 上提供這個選項，本國貨幣的金額是用 ATM 端的匯率換算，而不是 Wise 或 Revolut 的匯率。另外，提領次數少、每次金額大：ATM 手續費按次收取，免費額度則按月計算。日本 ATM 的手續費是小額固定金額，而卡片端的費用是每次提領都會重複的比例，所以 Wise 卡適合多數旅客。",
    cta: "出發前辦一張 Wise 卡 →",
    more: (
      <>
        免費額度、超出後的費率與辦卡的一次性費用因帳戶國家而異，因此數字放在我們確認的頁面，不在這裡重複：免費額度與可用的 ATM 請看
        <G to="/guides/money/wise-card-japan">Wise 卡在日本</G>，Revolut 各方案的免費 ATM 提款請看
        <G to="/guides/money/revolut-card-japan">Revolut 在日本能用嗎</G>，與英國網路銀行、預付卡及免國外交易手續費信用卡的比較請看
        <G to="/guides/money/best-travel-card-japan">從澳洲、英國或美國出發的日本旅遊信用卡推薦</G>。不論帶哪張卡，都有一條規則：用信用卡提領現金屬於預借現金，通常有手續費，而且從第一天起計息。日幣請用簽帳金融卡提領。
      </>
    ),
  },
  howMuch: {
    label: "提領多少",
    h2: "應該提領多少現金？",
    bold: "抵達時帶 ¥10,000–¥20,000，每天的現金預算抓 ¥2,000–¥8,000",
    rest: "，中等預算旅行為 ¥3,000–¥5,000，與本站「要帶多少日幣」及「現金與信用卡」指南的數字相同。",
    paras: [
      <>
        每次提領幾天份就好，而不是整趟旅程的金額，並用 ATM 允許的最大金額提領：手續費是按次而不是按金額收取，提領四次各 ¥25,000 要付四次手續費，一次提領 ¥100,000 只付一次。日本的小型寺廟、市場、老字號餐廳與鄉間公車仍以現金為主，所以重點不是要不要帶現金，而是旅程中有多少部分一定要用現金。
        <G to="/guides/money/cash-vs-card-japan">日本哪些地方仍需要現金</G>列出這些地方，以及各自該用信用卡、IC 卡或現金。
      </>,
      <>
        有三份指南可以幫您把金額抓準：
        <G to="/guides/money/how-much-yen-to-bring-japan">去日本要換多少日幣</G>列出每天的隨身現金與 3、7、14 天的總額，
        <G to="/guides/money/currency-exchange-japan">日本換匯指南</G>說明哪裡的匯率最差，
        <G to="/guides/money/japan-travel-budget">日本旅遊預算</G>提供提款時可參考的每日金額。如果出發前已經付清旅程的大部分費用，需要的現金就只是每天的花費，金額會小很多。
      </>,
    ],
  },
  seven: {
    label: "首選",
    h2: "Seven 銀行 ATM（7-Eleven 店內）",
    paras: [
      "Seven 銀行的 ATM 設在 7-Eleven 店內，也設在機場與購物中心，依其統計超過 28,000 台，在本頁所列的網路中接受的海外品牌最多：Visa、PLUS、Mastercard、Maestro、Cirrus、UnionPay、American Express、JCB、DISCOVER 與 Diners Club。Seven 銀行也註明，部分帶有這些標誌的卡片仍可能無法使用，能不能用還是要看畫面。",
      "它在金額上也最寬鬆：每次 ¥100,000，以磁條讀取時降為 ¥30,000。第一個畫面就有英文選項，而且機台會先退卡、再吐鈔。Seven 銀行沒有公布的是手續費：只說明金額依海外發行卡的品牌而異，因此要以確認前畫面上顯示的金額為準。",
    ],
  },
  post: {
    label: "備用選擇",
    h2: "日本郵政銀行 ATM",
    paras: [
      "日本郵政銀行會事先告訴您價格：「使用部分海外發行的卡片時，可能收取 ATM 使用手續費（每次 ¥220，含稅）」。接受「VISA, PLUS, Mastercard, Maestro, Cirrus, JCB, China Unionpay and DISCOVER」，每次提領上限 ¥50,000，是 Seven 銀行的一半，所以較大的金額要分兩次提領，手續費也會收兩次。",
      "它的優勢是分布廣：郵局到處都有，包括便利商店網路較少的鄉鎮。它的限制是服務時間：郵局內為週一至週六 7:00–23:00，週日、國定假日、1 月 1–3 日與 12 月 31 日為 7:00–21:00。設在便利商店內的日本郵政銀行 ATM 服務時間較長（0:05–23:55，每月第三個週一從 7:00 起）。",
    ],
  },
  steps: {
    label: "操作步驟",
    h2: "如何使用日本的 ATM",
    steps: [
      {
        title: "先找英文選項",
        desc: "Seven 銀行與日本郵政銀行的 ATM 在第一個畫面就會出現英文選項。請在做任何操作之前先選擇：英文選單好懂得多，也能避免誤選其他服務。",
      },
      {
        title: "在主選單選擇「Withdrawal（提款）」",
        desc: "選擇「Withdrawal」（部分機台為「Cash advance」）。畫面會提示您插卡；有些機台則是先插卡再選語言。請依照畫面指示操作。",
      },
      {
        title: "輸入密碼（PIN）",
        desc: "日本的 ATM 會要求輸入數字密碼。Seven 銀行的說明是密碼被拒時請聯絡發卡機構，所以對密碼有任何疑問，請在出發前處理好，不要等到站在 ATM 前。",
      },
      {
        title: "選擇 JPY 並輸入提領金額",
        desc: "請以日圓提領。Seven 銀行只在 Visa 與 Mastercard 上提供日圓或本國貨幣的選擇，JCB、Discover、UnionPay、American Express 與 Diners Club 則沒有；本國貨幣的金額由提供該換算的一方依其匯率換算，而不是您銀行的匯率。",
      },
      {
        title: "金額被拒時，調低金額",
        desc: "Seven 銀行對超過上限的提領，說明是降低金額再試一次。其上限為每次 ¥100,000，以磁條讀取時為 ¥30,000；日本郵政銀行與 Lawson 銀行每次上限 ¥50,000；E-net 以晶片讀取為 ¥100,000，以磁條讀取為 ¥40,000。",
      },
      {
        title: "取回卡片、現金與明細表",
        desc: "Seven 銀行的機台會先退卡、再吐鈔。想留下這次提款花了多少的紀錄，請保留明細表：機台會在您確認前於畫面上顯示手續費，而這是唯一一定會寫出金額的地方。",
      },
    ],
  },
  tips: {
    label: "實用建議",
    h2: "在日本領現金的建議",
    items: [
      "大額、少次地提領，不要小額、多次：ATM 手續費按次收取，提領四次各 ¥25,000 要付四次手續費，一次提領 ¥100,000 只付一次。",
      "Seven 銀行在機場和店內都設有 ATM，所以抵達當天要提款，不必等到進市區找第一家便利商店。",
      "想留紀錄請保留明細表：手續費本身會在您確認前顯示在 ATM 畫面上，而 Seven 銀行、Lawson 銀行與 E-net 只有在這個畫面上才會寫出金額。",
      "如果 2026 年 12 月 16 日之後要使用 AEON 銀行的 ATM，請注意海外發行的 Visa、Mastercard 與 UnionPay 卡將收取新的 ¥880 手續費；同樣的提款金額，7-Eleven 或郵局可能比較便宜。",
      "離開城市後，ATM 會越來越少。這五個網路好用，是因為便利商店密集；到了山區小鎮與較小的島嶼，便利商店就變少了，請在離開都市之前先提領現金。",
    ],
  },
  faqHeading: "常見問題",
  faq,
  related: [
    relatedFor(LOCALE, "/guides/money/wise-vs-revolut-japan", "Wise vs Revolut 日本旅遊比較 2026"),
    relatedFor(LOCALE, "/guides/money/revolut-card-japan", "Revolut 在日本能用嗎？手續費與 ATM 2026"),
    relatedFor(LOCALE, "/guides/money/how-much-yen-to-bring-japan", "去日本要換多少日幣"),
    relatedFor(LOCALE, "/guides/money/cash-vs-card-japan", "日本現金與信用卡比較 2026：哪裡能刷卡、哪裡需要日幣"),
    relatedFor(LOCALE, "/guides/money/best-travel-card-japan", "日本旅遊信用卡推薦 2026"),
    relatedFor(LOCALE, "/guides/money/wise-card-japan", "Wise 卡在日本"),
    relatedFor(LOCALE, "/guides/money/currency-exchange-japan", "日本換匯 2026"),
    relatedFor(LOCALE, "/guides/money/japan-travel-budget", "日本旅遊預算 2026"),
    relatedFor(LOCALE, "/guides/transport/ic-cards-japan", "日本交通 IC 卡 2026：Suica、PASMO 使用方法"),
    relatedFor(LOCALE, "/guides/money", "所有日本金錢與付款指南 →"),
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwAtmsInJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <AtmsIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="抵達前先付款"
          heading="提款之前，有哪些可以先付清？"
          intro="上面的手續費都是按次收取，所以最便宜的日幣，就是不必提領的日幣。行動數據、機場列車、東京地鐵與一日遊，都能在出發前於 Klook 以您的本國貨幣預先購買；機場列車請依抵達的機場選擇："
          items={atmsTripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "找最近的 7-Eleven、Lawson 或郵局 ATM 要查地圖，每次提款花了多少要看 Wise 或 Revolut 的 App；兩者都需要從入境閘口就能上網，而不是靠機場 Wi-Fi。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "在成田降落：旅程的第一筆車資出發前就用卡片付清，不必從在航廈 ATM 領出的第一筆 ¥10,000 支付。",
            },
            {
              label: "京成 Skyliner 車票",
              ctaLabel: "查看 Skyliner →",
              why: "成田的另一條路線，對號座直達日暮里與上野；事先付款，市區的 ATM 可以等到了飯店再說。",
            },
            {
              label: "JR HARUKA 機場特急車票",
              ctaLabel: "查看 HARUKA 車票 →",
              why: "在關西機場降落：前往京都、新大阪與天王寺的 JR HARUKA，事先購票，不必在入境大廳的售票機前排隊。",
            },
            {
              label: "東京地鐵券（24／48／72 小時）",
              ctaLabel: "查看東京地鐵券 →",
              why: "24、48 或 72 小時內無限次搭乘東京地下鐵與都營，用卡片付一次即可；IC 卡加值的次數也會減少，而車站售票機加值只收現金。",
            },
            {
              label: "東京出發富士山與箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "一日遊是東京旅程中金額較大的單筆支出之一；事先預訂就用卡片支付，不會用到您提領的現金。",
            },
          ])}
          headingLevel={3}
        />
      }
    />
  );
}
