import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TravelCardIntl, {
  L,
  LA,
  PLAIN_REL,
  REVOLUT_JP_FEES_URL,
  REVOLUT_URL,
  WISE_FEES_URL,
  WISE_REL,
  tripPrepItems,
  type TravelCardCopy,
} from "../../../../components/TravelCardIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese edition of /guides/money/best-travel-card-japan (task jtk-20261217-TR02).
 * The same sections, tables, figures, check dates, Wise links and Klook products as the English
 * page; the layout is components/TravelCardIntl.tsx.
 *
 * Title: "日本旅遊 信用卡 推薦" is the Taiwan / Hong Kong phrasing (checked when the task was
 * written), with 海外刷卡 and 手續費 in the body. No Taiwanese bank card is added: the English
 * page names none.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/best-travel-card-japan";
const CHK = dateLabel("2026-11-10", LOCALE);
const D7 = dateLabel("2026-12-07", LOCALE);
const N30 = dateLabel("2026-11-30", LOCALE);

const TITLE = "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選";
const H1 = "日本旅遊信用卡推薦（2026）：從澳洲、英國、美國出發該帶哪張卡？";
const DESC =
  "日本旅遊信用卡推薦 2026：多數旅客選 Wise（ATM 每月免費提領 400 AUD、250 GBP 或 250 USD），英國選 Starling，美國加一張免國外交易服務費的信用卡。";

const faq = [
  {
    q: "2026 年日本旅遊信用卡推薦：哪張卡最適合？",
    a: "多數旅客選 Wise：以市場中間匯率（mid-market rate）換匯，ATM 提領現金在澳洲帳戶每月 400 AUD、英國 250 GBP、美國 250 USD 以內免費。從英國出發，Starling 本身不收取海外刷卡及現金提領手續費（每日現金提領上限為 £300）；從美國出發，再加一張免國外交易服務費的信用卡支付飯店與鐵路周遊券。每台刷卡機都請以日圓結帳。日本 ATM 本身的手續費（日本郵政銀行對部分海外發行卡每次 ¥220）另計。2026年12月7日於 wise.com、starlingbank.com、jp-bank.japanpost.jp 重新確認。",
  },
  {
    q: "從澳洲去日本旅遊，哪張卡最適合？",
    a: "Wise：澳洲帳戶每月可免費提領 400 AUD 現金，是 Wise 公布的免費額度中最高的，超過部分收 2.69%，卡片一次性 10 AUD。另帶一張不同發卡組織、免國際交易手續費的澳洲卡備用，並在每台刷卡機以日圓而不是澳幣結帳。2026年12月7日於 wise.com/au/pricing/card-fees 確認。",
  },
  {
    q: "住在日本的外國人，有哪些評價好的多幣別卡？",
    a: "有日本地址的人，Wise 與 Revolut 都公布了日本居民的手續費，兩者每月都可免費提領 25,000 JPY 現金。Wise 日本卡費用 1,200 JPY、沒有海外事務手續費，超過額度後收 100 JPY + 1.75%；Revolut 的免費 Standard 方案超過額度後收 2%，每月換匯超過 300,000 JPY 的部分收 0.5%（週末 1%）。2026年11月30日於 wise.com/jp 與 revolut.com/en-JP 確認；Revolut 的 ¥25,000 與 2% 於2026年12月7日重新確認。",
  },
  {
    q: "Starling 卡在日本可以用嗎？",
    a: `可以。Starling Bank 對個人活存帳戶表示「在海外消費和提款，我們不收任何手續費」，並使用 Mastercard 匯率，現金提領上限為每天等值 £300 的當地貨幣。日本 ATM 業者仍可能另外收取手續費（日本郵政銀行公布部分海外發行卡每次含稅 ¥220），刷卡機詢問時請選日圓而不是英鎊。${CHK}於 starlingbank.com 確認。`,
  },
  {
    q: "日本 ATM 對外國卡收多少手續費？",
    a: `依機台而定，兩大主要業者中只有一家公布金額。日本郵政銀行表示「使用部分海外發行的卡片時，可能收取 ATM 使用手續費（每次 ¥220，含稅）」，每筆交易上限 ¥50,000。7-Eleven 店內的 Seven 銀行只表示「海外發行卡片的手續費依卡片品牌而異」，每筆交易收取；每次提領上限 ¥100,000，若機台必須讀取磁條則為 ¥30,000。日本 ATM 業者收取的手續費與發卡機構收取的手續費分開計算。${CHK}確認。`,
  },
];

const copy: TravelCardCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本旅遊信用卡推薦" }],
  updatedPrefix: (label) => `更新：${label}`,
  heroSubtitle: (
    <>
      日本仍有不少地方只收現金，所以適合日本旅遊的卡，是採用真實匯率、且 ATM 免費提領額度符合行程的卡。以下每項手續費都來自發卡機構或銀行的官方頁面，於{CHK}確認。
    </>
  ),
  badges: ["美國、英國、澳洲、加拿大、新加坡、馬來西亞", "澳洲、英國、美國的答案於2026年12月7日確認"],
  notAdvice: (
    <>
      <strong>本文不構成財務建議。</strong>本文僅為一般資訊。卡片手續費與 ATM、換匯的免費額度以 2026 年為準，可能變動，並依開戶國家而不同（Wise 於 2026 年 5 月 1 日修改了 ATM 手續費結構）。使用前請到官方{" "}
      <a href={WISE_FEES_URL} target="_blank" rel={WISE_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Wise</a>{" "}
      與{" "}
      <a href={REVOLUT_URL} target="_blank" rel={PLAIN_REL} style={{ color: "var(--text)", fontWeight: 600 }}>Revolut</a>{" "}
      手續費頁面確認最新內容。
    </>
  ),
  answer: {
    para: (
      <>
        <strong>
          2026 年日本旅遊信用卡推薦：多數旅客選 Wise。它以市場中間匯率換匯，ATM 提領現金在澳洲帳戶每月 400 AUD、英國 250 GBP、美國 250 USD 以內免費。從英國出發，Starling 本身不收取海外刷卡及現金提領手續費（每日現金提領上限為 £300）；從美國出發，除了 Wise，再帶一張免國外交易服務費的信用卡，例如 Chase Sapphire Preferred（年費 $95），用來支付飯店與鐵路周遊券。
        </strong>{" "}
        刷卡消費或使用 ATM 提領現金時，一律選擇以日圓（JPY）交易：日本 ATM 業者收取的手續費（日本郵政銀行對部分海外發行卡每次 ¥220）與發卡機構收取的手續費分開計算。Wise、Starling 與日本郵政銀行的數字於2026年12月7日重新確認。單張卡的詳情請看{" "}
        <Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>Wise 卡在日本（英文）</Link>與{" "}
        <Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>Revolut 在日本（英文）</Link>（Revolut 那篇整理了各方案的 ATM 免費額度），若想比較兩張卡片的差異，請參考{" "}
        <Link href="/guides/money/wise-vs-revolut-japan" hrefLang="en" style={L}>日本旅遊 Wise vs Revolut（英文）</Link>。支付電車與公車車資的交通 IC 卡（Suica、PASMO、ICOCA）請看{" "}
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={L}>日本交通卡</Link>。卡片與現金、ATM、退稅購物之間的關係，整理在{" "}
        <Link href="/guides/money" hrefLang="en" style={L}>日本的金錢與付款（英文）</Link>。
      </>
    ),
    headers: ["出發地", "優先帶的卡", "ATM 免費提領", "卡片費用"],
    rows: [
      ["結論：不限出發國家或地區", "先帶 Wise，再帶一張不同發卡組織的卡（Visa + Mastercard）", "在開戶國家規定的額度內免收提領手續費；日本 ATM 本身的手續費另計", "每台刷卡機都以日圓（JPY）結帳"],
      ["澳洲", "Wise", "每月 400 AUD，超過部分收 2.69%", "一次性 10 AUD"],
      ["英國", "Starling 或 Monzo（Wise 作為備用卡）", "Starling：不收 Starling 手續費，每天最多 £300；Wise：每月 250 GBP，超過後 2.69%", "Starling：免費；Wise：7 GBP"],
      ["美國", "Wise + 免國外交易服務費的信用卡", "Wise：每月 250 USD，超過後每次提領 1.95 USD + 1.95%", "Wise：一次性 9 USD"],
    ],
    note: (
      <>
        最後確認：{D7}；https://wise.com/au/pricing/card-fees、https://wise.com/gb/pricing/card-fees、https://wise.com/us/pricing/card-fees、https://www.starlingbank.com/travel/、https://www.jp-bank.japanpost.jp/en/ias/en_ias_index.html。上表所有卡片均須另計日本 ATM 業者收取的手續費。
      </>
    ),
    cta: "出發前申辦 Wise 卡 →",
  },
  quick: {
    label: "快速解答",
    stats: [
      ["適合多數旅客", "Wise"],
      ["從美國出發", "Wise + 免國外交易服務費信用卡"],
      ["從英國出發", "Monzo／Starling"],
    ],
    rule: (
      <>
        <strong>基本原則：</strong>在刷卡機上一律以<strong>日圓（JPY）</strong>結帳，不要接受以本國貨幣結帳（DCC）。另外一定要帶些現金：許多餐廳、寺廟和在地小店仍只收現金。
      </>
    ),
  },
  types: {
    label: "種類比較",
    h2: "金融卡、預付卡還是信用卡：日本旅遊適合哪一種卡？",
    intro: (
      <>
        多幣別金融卡：多數人選 Wise，在英國有帳戶的人選 Monzo 或 Starling。這些卡同時具備市場中間匯率與 ATM 免費提領額度，而日本是旅途中仍需要提領現金的國家。免國外交易服務費的信用卡適合作為備用卡，而非主要使用的卡片：用信用卡提領現金屬於預借現金。
      </>
    ),
    headers: ["卡片種類", "卡片費用", "在店家刷卡", "匯率", "在日本 ATM"],
    rows: [
      ["多幣別金融卡", "Wise", "一次性卡片費：9 USD、7 GBP、7 EUR、10 AUD，加拿大免費。沒有月費或年費。", "在海外使用卡片本身不收費。換成其他貨幣時收換匯手續費，Wise 標示為「0.24% 起」。", "市場中間匯率。Wise：「我們只使用市場中間匯率，也就是您在 Google 上查得到的匯率」。", "在開戶國家規定的每月額度內免收提領手續費，超過部分收 2.69%（美國卡每次提領 1.95 USD + 1.95%）。日本機台本身的手續費另計。"],
      ["數位銀行金融卡（英國）", "Monzo", "免費活存帳戶沒有卡片費。", "「您可以用 Monzo 卡在任何地方以任何貨幣付款，不收手續費。」", "「我們直接採用 Mastercard 的匯率為您換匯」。", "歐洲經濟區（EEA）以外：「每 30 天 £200 內免手續費（之後 3%）」。日本 ATM 業者本身的手續費仍會收取。"],
      ["數位銀行金融卡（英國）", "Starling", "個人活存帳戶沒有卡片費。", "「在海外消費和提款，我們不收任何手續費」。", "「我們使用 Mastercard 的匯率」。", "不收 Starling 手續費，每天提領上限為等值 £300 的當地貨幣。日本 ATM 業者本身的手續費仍會收取。"],
      ["旅遊預付卡", "出發前儲值", "由發卡機構決定。", "由發卡機構決定。", "匯率在儲值時固定，而不是消費時；無論之後日圓怎麼變動，您接受的都是儲值當天的匯率。", "由發卡機構決定，另加日本 ATM 業者手續費。"],
      ["免國外交易服務費的信用卡", "下方的美國卡", "下方確認的 3 張卡年費 0～95 USD。", "各發卡機構均已公布免收國外交易服務費。", "發卡組織的匯率。表明不收國外交易服務費的發卡機構不會另加自己的換匯手續費。", "用信用卡提領現金屬於預借現金：通常會收預借現金手續費，且從第一天起計息。日圓現金請用金融卡提領。"],
      ["一般銀行卡", "平常用的卡", "通常沒有。", "請確認您自己卡片的條款：多數卡片會收取國外交易服務費，僅少數卡片免收此費用。", "請確認您自己卡片的條款。", "請確認您自己卡片的條款，另加日本 ATM 業者手續費。"],
    ],
    sources: (
      <>
        出處（皆於{CHK}確認）：Wise 的美國、英國、歐元區、澳洲、加拿大卡片手續費頁面與英國收費頁面；Monzo 的手續費說明；Starling 的活存帳戶頁面；美國 3 家發卡機構的卡片頁面。本表沒有 Revolut 或 Charles Schwab 的數字，使用前請到 revolut.com 與 schwab.com 確認。
      </>
    ),
    checked: <>最後確認：{CHK}；https://wise.com/gb/pricing/card-fees、https://www.starlingbank.com/current-account/、monzo.com</>,
    cta: "開立 Wise 帳戶 →",
  },
  nextStep: {
    label: "下一步",
    h2: "抵達前：行動數據與機場列車",
    intro: "卡片 App、盜刷通知與 3D 驗證碼，在日本都需要手機能上網。出發前先準備好行動數據與機場列車。",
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
  esimLead: "選好卡了嗎？抵達前先準備行動數據。",
  criteria: {
    label: "選卡重點",
    h2: "挑選日本旅遊卡時要看什麼",
    items: [
      {
        title: "不收國外交易服務費",
        desc: "一般卡片可能在每筆日圓消費加收一定比例。出發前請在自己卡片的條款中確認「國外交易服務費（foreign transaction fee）」；本頁表格中的卡片都表明不收此費用，或公布了實際收取的換匯手續費。",
      },
      {
        title: "市場中間匯率或發卡組織匯率",
        desc: "Wise 以市場中間匯率換匯；Monzo 與 Starling 直接採用 Mastercard 匯率。在發卡組織匯率之上另加價差的卡片，即使帳單上沒有手續費項目，每一筆日圓都會多花錢。",
      },
      {
        title: "符合行程的 ATM 免費提領額度",
        desc: "日本的小餐館、神社與地方公車仍使用現金。請確認以您本國貨幣計算的每月 ATM 免費額度，再另外確認日本機台每次收取的手續費。",
      },
      {
        title: "晶片、PIN 碼與第二個發卡組織",
        desc: "Seven 銀行以磁條提領上限 ¥30,000，以晶片則為 ¥100,000，因此晶片卡很重要。帶一張 Visa 和一張 Mastercard，而不是兩張同組織的卡，一張被拒時還有另一張可用。",
      },
    ],
  },
  six: {
    label: "6 張卡比較",
    h2: "哪些旅遊卡在日本能用？各適合哪些人？",
    intro: <>六張卡在日本都能用，差別在於各自適合的條件。數字皆來自各發卡機構的頁面，於{CHK}確認。</>,
    suitsLabel: "適合：",
    cards: [
      {
        name: "Wise",
        q: "Wise 卡在日本可以用嗎？",
        a: "可以：Seven 銀行與日本郵政銀行的 ATM，以及接受刷卡的店家刷卡機都能用。以市場中間匯率換匯，換匯手續費0.24% 起，ATM 提領在開戶國家的額度內免費：每月 250 USD、250 GBP 或 250 EUR，澳洲 400 AUD，加拿大 100 CAD，新加坡 100 SGD。",
        suits: "多數旅客，特別是來自美國、歐元區與澳洲的旅客。",
        more: (
          <>
            詳情：<Link href="/guides/money/wise-card-japan" hrefLang="en" style={L}>Wise 卡在日本：ATM 手續費與免費額度（英文）</Link>。
          </>
        ),
      },
      {
        name: "Revolut",
        q: "Revolut 在日本可以用嗎？",
        a: "可以，在接受其發卡組織的 ATM 與刷卡機當作金融卡使用。ATM 免費額度與換匯合理使用上限依方案與開戶國家而不同，因此這裡不列數字；請在 App 的方案畫面或 revolut.com 查看您的額度。",
        suits: "已經有 Revolut 方案、也清楚自己額度的旅客。",
        more: (
          <>
            詳情：<Link href="/guides/money/revolut-card-japan" hrefLang="en" style={L}>Revolut 卡在日本：方案、週末與 ATM（英文）</Link>。
          </>
        ),
      },
      {
        name: "Monzo",
        q: "Monzo 在日本可以用嗎？",
        a: "可以。Monzo 表示可以「用 Monzo 卡以任何貨幣付款，不收手續費」，並採用 Mastercard 匯率。歐洲經濟區（EEA）以外的現金提領每 30 天 £200 內免費，之後收 3%。",
        suits: "想要海外刷卡免手續費的英國居民。",
      },
      {
        name: "Starling",
        q: "Starling Bank 在日本適合誰？",
        a: "可以用。Starling 表示在海外消費和提款「我們不收任何手續費」，並使用 Mastercard 匯率。現金提領上限為每天等值 £300 的當地貨幣；日本 ATM 本身的手續費另計。",
        suits: "除了刷卡，也想免手續費提領現金的英國居民。",
      },
      {
        name: "Charles Schwab Investor Checking",
        q: "Charles Schwab 在日本可以用嗎？",
        a: "這是美國的金融卡；請把卡片上的發卡組織標誌，和下方 ATM 表中 Seven 銀行與日本郵政銀行列出的品牌比對。這裡不引用它的 ATM 手續費條款，出國使用前請到 schwab.com 確認。",
        suits: "已經在 Schwab 開戶的美國居民。",
      },
      {
        name: "免國外交易服務費的美國信用卡",
        q: "在日本用哪張美國信用卡最好？",
        a: "Capital One VentureOne（年費 $0）、Capital One Venture（$95）與 Chase Sapphire Preferred（$95）都表明在美國境外消費不收國外交易服務費。請用來消費，不要提領現金：用信用卡在 ATM 提款屬於預借現金。",
        suits: "要支付飯店、鐵路周遊券與高金額的預訂項目的美國旅客。",
      },
    ],
  },
  starling: {
    label: "Starling",
    h2: "Starling 卡在日本可以用嗎？",
    paras: [
      <>
        可以。Starling Bank 對個人活存帳戶表示「在海外消費和提款，我們不收任何手續費」，並使用 Mastercard 匯率，現金提領上限為每天等值 £300 的當地貨幣。
      </>,
      <>
        日本 ATM 業者仍可能另外收取手續費（日本郵政銀行公布部分海外發行卡每次含稅 ¥220），刷卡機或 ATM 同時顯示兩種貨幣時，請按日圓而不是英鎊。和 Wise 相比，Starling 適合已經有帳戶的英國居民；Wise 適合想事先持有日圓、或希望事先掌握每月 ATM 免手續費提領額度的旅客。{CHK}於 starlingbank.com 確認。
      </>,
    ],
  },
  resident: {
    label: "住在日本",
    expats: {
      h2: "住在日本的外國人，有哪些評價好的多幣別卡？",
      intro: (
        <>
          對有日本地址的外國人來說，公布了日本居民手續費的多幣別卡是 Wise 與 Revolut，兩者每月都可免費提領 25,000 JPY 現金。Wise 日本卡費用 1,200 JPY、沒有海外事務手續費，超過額度後收 100 JPY + 1.75%；Revolut 的免費 Standard 方案超過額度後收 2%，每月換匯超過 300,000 JPY 的部分收 0.5%（週末 1%）。
        </>
      ),
      headers: ["日本居民帳戶", "Wise（日本）", "Revolut Standard（日本）"],
      rows: [
        ["結論：用日本地址申辦的卡", "Wise：申辦 1,200 JPY，沒有訂閱費", "Revolut Standard：免費方案"],
        ["在海外或以其他貨幣付款", "沒有海外事務手續費（海外事務手数料）；收換匯手續費", "以連續一個月為計算週期的換匯額度 300,000 JPY 以內不另收費，超過部分 0.5%；週末 1%"],
        ["每月 ATM 免費提領", "25,000 JPY", "25,000 JPY"],
        ["超過免費額度的 ATM 提領", "100 JPY + 超過部分的 1.75%", "提領金額的 2%"],
        ["ATM 業者本身的手續費", "可能另外收取", "可能另外收取"],
      ],
      note: (
        <>
          最後確認：{N30}；https://wise.com/jp/pricing/card-fees、
          <a href={REVOLUT_JP_FEES_URL} target="_blank" rel={PLAIN_REL}>{REVOLUT_JP_FEES_URL}</a>、help.revolut.com/en-JP。25,000 JPY 是日本帳戶的額度；在其他國家註冊的卡片，仍適用下方國家表中該國的額度。本文沒有使用排名網站或評分：「評價好」是搜尋時的用語，答案是公布了日本手續費的這兩張卡。
        </>
      ),
    },
    students: {
      h2: "在日本留學，有哪些評價好的多幣別卡？",
      paras: [
        <>
          在日本就學、有日本地址的學生，可以申辦同樣的 Wise 日本卡（1,200 JPY，每月 25,000 JPY 的 ATM 免費提領）或 Revolut 的免費 Standard 方案（25,000 JPY 內免費，之後 2%）；保留本國銀行帳戶的短期交換學生，請使用下方國家表中的本國卡，例如每月 250 USD、250 GBP 或 250 EUR 的 Wise。
        </>,
        <>
          也需要在日本辦手機門號的學生，SIM 卡的部分請看{" "}
          <Link href="/guides/esim/japan-sim-card-for-students" hrefLang="en" style={L}>日本留學生 SIM 卡（英文）</Link>。
        </>,
      ],
    },
    freelancers: {
      h2: "在日本的自由工作者，有哪些評價好的多幣別卡？",
      para: (
        <>
          住在日本的自由工作者，適用和外國居民相同的 Wise 日本卡條件：每月 25,000 JPY 的 ATM 免費提領，之後 100 JPY + 1.75%；Wise 另有給公司使用的商業帳戶。開戶前請到 wise.com/jp 確認哪種帳戶適合您的請款方式。
        </>
      ),
    },
  },
  country: {
    label: "依國家",
    h2: "從澳洲、英國或美國去日本旅遊，哪張卡最適合？",
    paras: [
      <>
        從澳洲與美國出發選 Wise：ATM 免費提領分別是每月 400 AUD 與 250 USD，澳洲的額度是 Wise 公布的最高額度。從英國出發，先用英國的 數位銀行 Monzo 或 Starling，再把 Wise 作為備用卡，因為 Monzo 表明海外刷卡不收手續費，Starling 表明本身不收取海外消費及提款手續費。
      </>,
      <>
        推薦的卡片因開戶國家而異，是因為 Wise 的 ATM 免費額度取決於帳戶註冊的國家，而非您目前所在的國家。加拿大帳戶每月 100 CAD，澳洲帳戶的額度為加拿大帳戶的四倍。新加坡帳戶為 100 SGD，馬來西亞帳戶不只看金額，也看提領次數：每月 2 次、1,000 MYR 以內免費。
      </>,
    ],
    wise: {
      headers: ["帳戶所在國家", "Wise 卡片費用", "ATM 免費提領", "超過之後"],
      rows: [
        ["美國", "9 USD", "每月 250 USD", "超過 250 USD 後每次提領 1.95 USD + 1.95%"],
        ["英國", "7 GBP", "每月 250 GBP", "超過 250 GBP 部分的 2.69%"],
        ["歐元區", "7 EUR", "每月 250 EUR", "超過 250 EUR 部分的 2.69%"],
        ["澳洲", "10 AUD", "每月 400 AUD", "超過 400 AUD 部分的 2.69%"],
        ["加拿大", "免費", "每月 100 CAD", "2.69 CAD + 超過 100 CAD 部分的 2.69%"],
        ["新加坡", "8.50 SGD", "每月 100 SGD", "超過 100 SGD 部分的 1.75%"],
        ["馬來西亞", "13.70 MYR", "每月 2 次，最多 1,000 MYR", "第 3 次起每次 5 MYR；超過 1,000 MYR 部分的 1.75%"],
      ],
      note: <>wise.com/us、/gb、/de、/au、/ca、/sg、/my 的 pricing/card-fees，於{CHK}確認。日本 ATM 業者的手續費不包含在上述任何數字中。</>,
    },
    picks: {
      h3: "依開戶國家，先用哪張卡",
      headers: ["國家", "第一張卡", "原因", "第二張備用卡"],
      rows: [
        ["美國", "Wise", "一次性 9 USD 的卡，以市場中間匯率每月免手續費提領 250 USD。", "飯店與高金額的預訂項目用免國外交易服務費的 Visa 或 Mastercard 信用卡。"],
        ["英國", "Monzo 或 Starling", "Monzo 表明海外刷卡免手續費，歐洲經濟區（EEA）以外每 30 天 £200 內提領免費（之後 3%）；Starling 表明本身不收取海外消費及提款手續費，每日現金提領上限為 £300。", "Wise：在 數位銀行的額度之外，再多每月 250 GBP 的 ATM 免費額度。"],
        ["澳洲", "Wise", "五個國家中最寬鬆的額度：每月 400 AUD 免費，超過部分 2.69%，卡片 10 AUD。", "免國際交易手續費的澳洲信用卡，請確認您自己卡片的條款。"],
        ["加拿大", "Wise，但提領要小心", "卡片免費，但加拿大的額度是五國中最少的：每月 100 CAD，之後 2.69 CAD + 2.69%。", "凡可刷卡的消費，均使用免國外交易服務費的加拿大信用卡支付，保留 ATM 免手續費提領額度。"],
        ["歐元區", "Wise", "每月 250 EUR 免費，超過部分 2.69%，卡片 7 EUR。", "另一個發卡組織的第二張卡：一張 Visa 加一張 Mastercard，而不是兩張同組織的卡。"],
        ["新加坡", "Wise，刷卡比提領現金划算", "卡片 8.50 SGD；現金每月只有 100 SGD 免費，之後收超過部分的 1.75%。", "高金額的預訂項目用不收外幣手續費的新加坡卡，請確認您自己卡片的條款。"],
        ["馬來西亞", "Wise，分兩次大額提領", "卡片 13.70 MYR；每月 2 次、1,000 MYR 內免費，之後每次 5 MYR，因此次數少、金額大的提領方式最划算。", "另一個發卡組織的第二張卡備用。"],
      ],
    },
    us: {
      h3: "免國外交易服務費的美國信用卡",
      intro: (
        <>
          這裡只列三張，而且只寫發卡機構自己公布的內容：年費與國外交易服務費的文字。開卡禮與點數價值每個月都會變，也不是決定一張卡值不值得帶去日本刷卡的因素。
        </>
      ),
      headers: ["卡片", "年費", "發卡機構對國外交易服務費的說明"],
      rows: [
        ["Capital One VentureOne Rewards", "$0", "「在美國境外消費時，您不需支付交易手續費。」"],
        ["Capital One Venture Rewards", "$95", "「不收國外交易服務費」。"],
        ["Chase Sapphire Preferred", "年費 $95", "「在美國境外用卡消費時，您不需支付任何國外交易服務費。」"],
      ],
      note: <>capitalone.com 與 creditcards.chase.com 的卡片頁面，於{CHK}確認。年費與條款會變動，申辦前請在發卡機構頁面確認。</>,
    },
  },
  networks: {
    label: "發卡組織",
    h2: "在日本 Visa 和 Mastercard 哪個比較好？",
    paras: [
      <>
        兩者沒有明顯優劣，旅客實際會用的兩大日本 ATM 都接受。與其帶兩張同品牌的卡，不如各帶一張；這才是對旅途有實際影響的選擇。
      </>,
      <>
        Seven 銀行表示其 ATM 接受海外發行的 Visa（含 PLUS）、Mastercard（含 Maestro 與 Cirrus）、銀聯（UnionPay）、American Express、JCB、Discover 與 Diners Club。日本郵政銀行列出 VISA、PLUS、Mastercard、Maestro、Cirrus、JCB、銀聯（China UnionPay）與 DISCOVER。JCB 是日本自己的發卡組織，所以兩份清單都有，日本各地的刷卡機也都看得到；American Express 在 Seven 銀行的清單中，卻不在日本郵政銀行的清單中，這是不要只帶一張 Amex 來日本的具體理由。兩份清單皆於{CHK}確認。
      </>,
    ],
  },
  debitCredit: {
    label: "金融卡或信用卡",
    h2: "在日本該用金融卡還是信用卡？",
    paras: [
      <>
        兩種都用，各有用途：多幣別金融卡用於提領現金與日常消費，免國外交易服務費的信用卡用於飯店、鐵路周遊券，以及金額大到需要購物保障的消費。不該做的是用信用卡在 ATM 提領日圓：那屬於預借現金，通常會收預借現金手續費，且從第一天起計息。
      </>,
      <>
        旅遊預付卡介於兩者之間，並不好用。匯率在儲值時就固定，而不是消費時，所以整趟旅程都只能接受當天的匯率；日圓變動後也無法撤回。
      </>,
      <>
        打算靠信用卡附帶的旅遊保險嗎？許多卡片附帶的保險是先付款後申請理賠，日本醫院會先要求付清全額；請確認卡片的醫療額度，或在出發前比較{" "}
        <Link href="/zh-tw/guides/money/best-travel-insurance-japan" style={L}>日本旅遊保險推薦</Link>。
      </>,
    ],
  },
  avoid: {
    label: "注意",
    h2: "應避免的卡片與付款方式",
    headers: ["卡片／方式", "避免的原因"],
    rows: [
      ["會收國外交易服務費的卡", "每筆日圓消費都會收費，ATM 提領現金通常也會。當備用卡可以，不適合每天使用。"],
      ["旅遊預付卡", "匯率在儲值時固定，而不是消費時，手續費也由各發卡機構決定；購買前請和採用市場中間匯率的卡比較。"],
      ["以本國貨幣結帳（DCC）", "這不是卡片，卻是最常見、也最容易避免的費用：刷卡機或 ATM 的匯率取代了您卡片的匯率。請一律選日圓。"],
    ],
  },
  minimise: {
    label: "降低手續費",
    h2: "在日本用哪張卡最能降低手續費？",
    paras: [
      <>
        用一張以市場中間匯率換匯、並有每月 ATM 免費額度的卡，也就是 Wise，或您已有帳戶的英國 數位銀行卡，再配合兩個習慣：一律以日圓結帳，以及提領現金時少次、大額。
      </>,
      <>
        第二個習慣背後的計算是：提領有兩種手續費，收取方式不同。您卡片的手續費是超過每月額度部分的百分比，與提領次數無關；日本機台的手續費按每筆交易收取（日本郵政銀行公布每次含稅 ¥220），只和次數有關。Seven 銀行單次可提領 ¥100,000，這是準備一週現金最省錢的方法。
      </>,
    ],
    list: [
      "使用不收國外交易服務費的 Visa 或 Mastercard 卡，並另帶一張不同發卡組織的卡",
      "在每台刷卡機都以日圓結帳（見下方 DCC 段落）",
      "ATM 少次、大額提領，總額控制在每月免費額度內",
      "出發前能用本國貨幣預先付款的項目先付清，就完全不會產生日圓換匯",
    ],
    after: (
      <>
        要決定每次提領多少，可參考{" "}
        <Link href="/zh-tw/guides/money/how-much-yen-to-bring-japan" style={L}>去日本要換多少日幣</Link>，依旅行天數算出現金預算，再對照卡片的免費額度規劃 ATM 提領次數。
      </>
    ),
  },
  atms: {
    label: "日本 ATM",
    h2: "日本 ATM 會對外國卡收手續費嗎？",
    intro: (
      <>
        會，而且與發卡機構收取的手續費分開計算。日本郵政銀行公布了金額：每次含稅 ¥220；Seven 銀行只表示手續費依卡片品牌而異，海外發行卡頁面沒有列出金額，所以下表也沒有它的數字。
      </>
    ),
    headers: ["ATM", "表明接受的卡片", "本身的手續費", "每次提領上限", "營業時間"],
    rows: [
      ["Seven 銀行：7-Eleven 店內", "Visa（含 PLUS）、Mastercard（含 Maestro 與 Cirrus）、UnionPay、American Express、JCB、Discover、Diners Club", "未公布金額。Seven 銀行只表示「海外發行卡片的手續費依卡片品牌而異」，每筆交易收取。", "每次提領 ¥100,000；若機台讀取的是磁條而不是晶片，則為 ¥30,000", "Visa 與 Mastercard 00:00–24:00；UnionPay、JCB、Discover 00:10–23:50；American Express 00:05–23:50"],
      ["日本郵政銀行：郵局、分行、部分全家便利商店", "VISA、PLUS、Mastercard、Maestro、Cirrus、JCB、China UnionPay、DISCOVER", "「使用部分海外發行的卡片時，可能收取 ATM 使用手續費（每次 ¥220，含稅）。」", "每筆交易 ¥50,000", "郵局與分行週一至週六 7:00–23:00，週日與假日 7:00–21:00；全家的機台 0:05–23:55"],
    ],
    note: (
      <>
        sevenbank.co.jp 與 jp-bank.japanpost.jp 的海外發行卡頁面，於{CHK}確認。AEON 購物中心內的永旺銀行（AEON Bank）ATM 是第三個網路，未列入本表。機台位置請看{" "}
        <Link href="/guides/money/atms-in-japan" hrefLang="en" style={L}>日本 ATM 指南（英文）</Link>；ATM 提領與機場、市區兌換處的比較請看{" "}
        <Link href="/guides/money/currency-exchange-japan" hrefLang="en" style={L}>日本換匯（英文）</Link>。
      </>
    ),
  },
  yen: {
    label: "以日圓結帳",
    h2: "海外刷卡要選日圓還是本國貨幣？",
    paras: [
      <>
        一律選日圓。日本的刷卡機或 ATM 提議改以您的本國貨幣收費時，那就是以本國貨幣結帳（DCC），匯率由店家或 ATM 業者決定，而不是您的卡片；等於把您選擇的匯率，換成了您沒有選擇的匯率。
      </>,
      <>
        實際上，鍵盤上會出現兩個按鈕，一個顯示日圓金額，一個顯示美元、英鎊或歐元金額。請選擇顯示日圓金額的選項。ATM 在出鈔前也會顯示同樣的選擇：拒絕換匯、領取日圓，讓發卡機構依您所選卡片適用的匯率進行換匯。
      </>,
      <>
        <strong>計算範例（數字僅供說明，並非實際匯率）：</strong>一筆 ¥10,000 的帳單。按日圓按鈕會收 ¥10,000，由您的卡片以自己的匯率換算：Wise 是市場中間匯率，Monzo 或 Starling 是 Mastercard 匯率。本國貨幣按鈕則顯示一個固定金額，例如以美元或英鎊計 70.00，用的是刷卡機業者選定的匯率。如果您的卡片 App 會把同樣的 ¥10,000 換算成 67.00，相差的 3.00（約 4.5%）就是接受換匯的成本。在收銀台看不到卡片換算的金額，所以規則每次都一樣：按日圓按鈕。在感應支付的刷卡機上感應卡片時也一樣，可以感應付款的地方（包括電車）請看{" "}
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={L}>日本的感應支付（英文）</Link>。
      </>,
      <>
        從 2026 年 11 月 1 日起，購物時以日圓結帳更加重要，因為{" "}
        <Link href="/guides/money/tax-free-shopping-japan" hrefLang="en" style={L}>日本免稅購物已改為退稅制（英文）</Link>：在收銀台先付 10% 消費稅，出境時通過海關確認後才能退回；如果店家提供這種方式，退稅款項將退回您原先付款的卡片。
      </>,
    ],
  },
  howTo: {
    label: "實用建議",
    h2: "在日本如何使用旅遊卡",
    steps: [
      {
        title: "出發前申辦卡片並存入資金",
        desc: "App 型的卡片以郵寄送達，請提早申辦，並於出發前存入資金。Wise 可以在帳戶中持有日圓，事先以市場中間匯率換匯。",
      },
      {
        title: "一律以日圓（JPY）結帳",
        desc: "在刷卡機與 ATM 上，可能會出現日圓或本國貨幣的選擇（DCC）。請一律選日圓：DCC 的匯率由店家或 ATM 業者決定，而不是您的卡片。",
      },
      {
        title: "現金到 7-Eleven 或郵局 ATM 提領",
        desc: "7-Eleven 店內的 Seven 銀行 ATM 對 Visa 與 Mastercard 24 小時服務，晶片卡每次可提領 ¥100,000。郵局的日本郵政銀行 ATM 週一至週六 7:00–23:00 服務，每筆交易上限 ¥50,000。",
      },
      {
        title: "帶一張備用卡與一些應急現金",
        desc: "另帶一張不同發卡組織的卡（一張 Visa 加一張 Mastercard），再帶一些日圓現金，以備不收卡的地方使用。",
      },
    ],
  },
  cash: {
    label: "現金或刷卡",
    h2: "在日本還需要現金嗎？",
    intro: <>需要，即使在 2026 年也一樣。日本在無現金化上已有很大進展，但很多情況仍少不了現金：</>,
    list: [
      "多數小餐館、拉麵店與居酒屋只收現金",
      "寺廟門票、神社香油錢與自動販賣機需要硬幣與紙鈔",
      "許多鄉村地區與小鎮能刷卡的地方有限",
      "部分平價住宿與民宿仍偏好現金",
    ],
    paras: [
      <>
        實用做法：抵達後在 7-Eleven 或郵局 ATM 提領 ¥20,000–¥30,000，當作隨身的備用現金，需要時再補。飯店、連鎖餐廳與便利商店用旅遊卡，其他都用現金。
      </>,
      <>
        哪裡能刷卡、哪裡不能，完整整理請看{" "}
        <Link href="/guides/money/cash-vs-card-japan" hrefLang="en" style={L}>日本現金與刷卡指南（英文）</Link>。
      </>,
      <>
        出發前的準備清單中，有些是旅遊卡解決不了的。行動數據請先看{" "}
        <Link href="/zh-tw/guides/esim/best-esim-japan" style={LA}>日本網卡推薦</Link>，幾個人共用的話可以看{" "}
        <Link href="/zh-tw/guides/esim/best-pocket-wifi-japan" style={LA}>日本 WiFi 分享器租借</Link>。要先用卡片付款的門票，可參考東京的{" "}
        <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={LA}>teamLab Planets 門票</Link>與大阪的{" "}
        <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={LA}>日本環球影城快速通關</Link>。
      </>,
    ],
  },
  faq,
  related: [
    { href: "/guides/money/wise-vs-revolut-japan", title: "日本旅遊 Wise vs Revolut 2026（英文）" },
    { href: "/zh-tw/guides/money/best-travel-insurance-japan", title: "日本旅遊保險推薦 2026：價格與保障比較" },
    { href: "/guides/money/wise-card-japan", title: "Wise 卡在日本 2026：ATM 手續費與免費額度（英文）" },
    { href: "/guides/money/cash-vs-card-japan", title: "日本現金與刷卡 2026（英文）" },
    { href: "/guides/money/atms-in-japan", title: "日本 ATM：外國卡與手續費 2026（英文）" },
    { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
    { href: "/guides/money", title: "日本金錢與付款指南一覽（英文）" },
    { href: "/guides/money/contactless-payment-japan", title: "日本的感應支付：地鐵、JR 與商店（英文）" },
  ],
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwBestTravelCardJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <TravelCardIntl
      copy={copy}
      updated={updated}
      updatedLabel={dateLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          heading="出發前可以先用卡片買好哪些項目？"
          intro="凡是有固定日圓價格與日期的都可以：行動數據、交通周遊券、機場列車、一日遊。每一項先用本國貨幣付清，旅途中就少一次換匯，也少一次在櫃檯遇到以本國貨幣結帳（DCC）的提示。"
          items={tripPrepItems(LOCALE, [
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM →",
              why: "旅途中最省錢的上網方式，就是事先購買上網方案，不必抵達機場後再以日圓購買；手機能上網，才能在感應付款前確認刷卡機的匯率，或拒絕以本國貨幣結帳（DCC）的提示。",
            },
            {
              label: "東京地鐵券（24／48／72 小時）",
              ctaLabel: "查看東京地鐵券 →",
              why: "東京 Metro 與都營地鐵的驗票閘門不接受外國的感應支付卡，所以這筆車資原本要用在 ATM 提領的現金支付；有了 24、48 或 72 小時票，就不必每趟計費。",
            },
            {
              label: "成田特快（N'EX）來回車票",
              ctaLabel: "查看 N'EX 來回票 →",
              why: "機場列車是少數可以在出發前用卡片購買、不必抵達後到售票櫃檯買的日本交通票，旅程中的第一筆、也是最大一筆交通費，便不必等到抵達日本後再換匯支付。",
            },
            {
              label: "東京出發富士山與箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "富士山或箱根一日遊是一筆大額消費，而不是一整天的小額消費；出發前用卡片付清，整天只需換匯一次，而不是十幾次。",
            },
          ])}
        />
      }
    />
  );
}
