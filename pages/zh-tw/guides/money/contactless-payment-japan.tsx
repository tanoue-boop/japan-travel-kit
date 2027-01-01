import KlookTripPrep from "../../../../components/KlookTripPrep";
import ContactlessPaymentIntl, {
  SOURCES,
  WISE_REL,
  WISE_URL,
  LA,
  contactlessDates,
  guideLinker,
  relatedFor,
  tripPrepItems,
  type ContactlessCopy,
} from "../../../../components/ContactlessPaymentIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT } from "../../../../lib/simbye";

/**
 * Traditional Chinese edition of /guides/money/contactless-payment-japan (task jtk-20270102-TR03).
 * The same sections, tables, figures, check dates, sources and partner links as the English page;
 * the layout is components/ContactlessPaymentIntl.tsx.
 *
 * Title: "日本信用卡感應支付" — the phrase Taiwan and Hong Kong guides use (fun-japan.jp/tw and /hk
 * "信用卡感應支付", udn.com; checked 2 Jan 2027). Body terms follow the zh-tw ic-cards-japan and
 * wise-card-japan: 感應支付, 交通 IC 卡, 驗票閘門, 加值, 東京地下鐵, 都營.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/money/contactless-payment-japan";
const D = contactlessDates(LOCALE);
const G = guideLinker(LOCALE);
const X = { target: "_blank", rel: "noopener" } as const;

const TITLE = "日本信用卡感應支付可以用嗎？2026 地鐵、JR、超商";
const H1 = "日本可以用信用卡感應支付嗎？地鐵、JR 與超商 2026";
const DESC =
  "日本信用卡感應支付：超商與東京地鐵等 729 個車站的驗票閘門可用 Visa、Mastercard、JCB、Amex 感應，JR 東日本閘門不行。依地點整理。";

const faq = [
  {
    q: "日本可以用感應式信用卡嗎？",
    a: `可以。超商與大型連鎖店接受感應式 Visa、Mastercard、JCB 與 American Express；7-Eleven 的付款說明頁除了這 4 種，還列出 Diners Club、Discover，以及感應支付可用的 Apple Pay 與 Google Pay。搭車方面，同一張卡可通過東京地下鐵、都營與另外 9 家關東業者共 729 個車站的驗票閘門（2026 年 3 月 25 日起）；Visa 日本的感應乘車名單也列出大阪地下鐵、南海、JR 九州與福岡市地下鐵，但沒有 JR 東日本。JNTO 提醒，小型商店可能只收日圓現金。商店資訊於 ${D.nov} 確認；鐵路名單於 ${D.tap} 確認。`,
  },
  {
    q: "在日本用哪一種感應式信用卡最好？",
    a: `有感應支付標誌、且不收海外交易手續費的卡都可以。手續費比品牌更重要：7-Eleven 的付款說明頁列出 Visa、Mastercard、JCB、American Express、Diners Club 與 Discover（${D.nov} 確認），東京地下鐵的感應乘車（Tap to Ride）接受信用卡、簽帳金融卡、預付卡，或已綁定卡片的智慧型手機（${D.tap} 確認）。每次感應都以日圓扣款，所以會加收匯差的卡，每搭一次就加收一次。`,
  },
  {
    q: "在日本可以用信用卡買地鐵車票嗎？",
    a: `在東京地下鐵的售票機買不到一般車票：東京地下鐵 FAQ 說明，售票機只能用信用卡購買鐵路通票，不能購買一般車票、折扣車票，也不能為 IC 卡加值。取而代之的是，感應式信用卡本身就是車票：在東京地下鐵全線（成人票價，與紙本車票相同）、都營與另外 9 家關東鐵路（2026 年 3 月 25 日起共 729 個車站）、大阪地下鐵與福岡市地下鐵，在驗票閘門感應即可。東京地鐵券（24/48/72 小時）出發前在網路上購票，可以用信用卡付款。${D.situation} 確認。`,
  },
  {
    q: "在日本搭電車可以用 Visa 卡感應嗎？",
    a: `地鐵與大多數電鐵可以，JR 東日本不行。東京地下鐵說明，東京地下鐵、都營、東急、京王、京急、小田急、小田急箱根、西武、東武、相鐵與橫濱港未來線這 11 家關東業者，自 2026 年 3 月 25 日起在 54 條路線、729 個車站開始互通感應乘車（Tap to Ride），適用路線與車站依業者而異。經營山手線與成田特快的 JR 東日本不在其中。東武公布的條件（${D.checked} 確認）：出發站與抵達站都必須支援此服務、僅限成人票價、一張卡限一人。東京地下鐵公告於 ${D.nov} 確認。東京以外，大阪地下鐵表示自 2024 年 10 月 29 日起全站接受感應式信用卡，南海為 105 站中的 97 站，福岡市地下鐵為全部 36 站（每日上限 ¥640），JR 九州為福岡地區 92 站（業者公布的數字，${D.checked} 確認）。`,
  },
  {
    q: "還需要 Suica 卡嗎？",
    a: `搭 JR 東日本列車與大多數公車時需要：所有業者都接受的感應方式只有交通 IC 卡。旅客可以購買 Welcome Suica（¥1,000–¥10,000，含購買當天 28 天有效，不可退款，JR 東日本表示不能用信用卡加值）或 TOURIST PASMO（羽田 ¥1,000–¥10,000、成田 ¥2,000，28 天有效，無押金，不可退款），也可以把 Suica 或 PASMO 加入 Apple 錢包。PASMO PASSPORT 已停售：PASMO 表示其使用規則已於 2024 年 10 月 4 日廢止。${D.nov} 確認。`,
  },
];

const copy: ContactlessCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本信用卡感應支付" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "Visa、Mastercard、JCB、Amex 與 Suica：在超商哪一種感應支付可用、哪些驗票閘門可以用信用卡通過，以及哪些地方仍需要日圓。",
  badges: ["依業者逐一整理", "外國旅客適用"],
  answer: {
    bold:
      "可以。在日本的超商與大型連鎖店可以使用感應式 Visa、Mastercard、JCB 與 American Express 信用卡；自 2026 年 3 月 25 日起，同一張卡也能通過關東 11 家鐵路共 729 個車站的驗票閘門，包括東京地下鐵全線與都營地下鐵。JR 東日本的驗票閘門（山手線、成田特快）不能感應信用卡，東京地下鐵的售票機也不能用信用卡購買一般車票：在驗票閘門，卡片本身就是車票。",
    after: "寺廟、路邊攤與大多數路線公車仍需要日圓或交通 IC 卡。",
    headers: ["地點", "感應式信用卡", "業者的說明"],
    rows: [
      ["結論", "商店與東京大多數地鐵閘門可用", "JR 東日本閘門、地鐵售票機購買一般車票，以及大多數寺廟、路邊攤與路線公車不可用"],
      ["超商（7-Eleven、Lawson、FamilyMart）", "可以", "7-Eleven 列出感應支付可用 Visa、Mastercard、JCB、American Express、Diners Club、Discover，以及 Apple Pay 與 Google Pay；UnionPay 不支援感應支付"],
      ["東京地下鐵與都營地下鐵的驗票閘門", "可以", "東京地下鐵全線可用感應乘車（Tap to Ride）（從中野站上車時除外），僅限成人票價，一張卡限一人；2026 年 3 月 25 日起關東 11 家業者、729 個車站"],
      ["在東京地下鐵售票機購買地鐵車票", "不可以", "在售票機用信用卡只能購買鐵路通票，不能購買一般車票，也不能為 IC 卡加值。請改在驗票閘門感應信用卡"],
      ["JR 東日本驗票閘門（山手線、中央線、成田特快）", "不可以", "JR 東日本不在 11 家業者之內；請使用 Suica、PASMO 或紙本車票"],
      ["新幹線與成田特快車票", "可刷卡，不可感應進站", "JNTO：這些車資可以用信用卡支付：在售票機、售票櫃檯或網路上付款，不是在驗票閘門"],
      ["大阪地下鐵、南海、福岡市地下鐵的驗票閘門", "可以", "大阪地下鐵全站、南海 105 站中的 97 站、福岡全部 36 站（業者公布的數字，2026 年 10 月 23 日）"],
      ["百貨公司、連鎖餐廳、飯店", "通常可以", "JNTO：國際信用卡在全國普遍可用"],
      ["路線公車", "大多不行", "交通 IC 卡或剛好的現金；只有 stera transit 名單上的路線可以感應信用卡"],
      ["寺廟、神社、路邊攤、小餐館", "不可以：請準備日圓", "JNTO：小型商店可能只收現金；寺廟的參拜費大多為數百日圓"],
    ],
    sources: (
      <>
        最後確認：{D.situation} ·{" "}
        <a href={SOURCES.tapToRide} {...X}>tokyometro.jp Tap to Ride</a> ·{" "}
        <a href={SOURCES.tokyoMetro} {...X}>東京地下鐵（11 家業者、729 個車站）</a> ·{" "}
        <a href={SOURCES.tokyoMetroCardFaq} {...X}>東京地下鐵 FAQ（售票機）</a> ·{" "}
        <a href={SOURCES.sevenEleven} {...X}>7-Eleven 店內付款</a> ·{" "}
        <a href={SOURCES.jntoCards} {...X}>JNTO 信用卡</a>。大阪、南海與福岡各列為 {D.checked} 確認的業者數字。
      </>
    ),
    cta: "搭 JR 東日本與公車：在 Klook 購買 Suica →",
  },
  where: {
    h2: "在日本哪些地方可以用哪一種付款方式？",
    intro: (
      <>
        商店與東京大多數地鐵用感應式信用卡，JR 東日本與公車用交通 IC 卡，寺廟、路邊攤與小餐館則準備一些日圓。Visa 日本的感應乘車名單（2026 年 5
        月）也列出大阪地下鐵、南海、JR 九州與福岡市地下鐵。下表依付款方式整理；需要多少日圓，請看
        <G to="/guides/money/cash-vs-card-japan">現金與信用卡指南</G>。
      </>
    ),
    methodHeader: "付款方式",
    columns: ["超商", "連鎖店與百貨公司", "電車", "公車", "寺廟與神社", "路邊攤與小餐館"],
    rows: [
      {
        method: "結論",
        cells: [
          "感應信用卡或交通 IC 卡",
          "感應信用卡",
          "交通 IC 卡全部業者可用；信用卡可用於關東 11 家業者，JR 東日本不行",
          "交通 IC 卡；信用卡僅部分路線",
          "準備日圓",
          "準備日圓",
        ],
      },
      {
        method: "感應式信用卡（Visa、Mastercard、JCB、Amex），或綁定該卡的 Apple Pay／Google Pay",
        cells: [
          "可以：7-Eleven 列出 Visa、Mastercard、JCB、Amex、Diners Club、Discover、Apple Pay 與 Google Pay",
          "通常可以",
          "東京地下鐵、都營與另外 9 家關東業者（729 個車站）、大阪地下鐵、南海、福岡市地下鐵；JR 東日本不行",
          "部分路線：請在 stera transit 名單確認業者",
          "不一定：請在入口確認",
          "常常不行：JNTO 表示小型商店可能只收日圓現金",
        ],
      },
      {
        method: "交通 IC 卡：Suica、PASMO、Welcome Suica、TOURIST PASMO（實體卡或 Apple／Google 錢包）",
        cells: [
          "可以：7-Eleven 列出 Suica、PASMO 與另外 7 種 IC 卡",
          "有 IC 標誌的地方",
          "可以，全國 IC 卡互通網路，包括 JR 東日本",
          "可以，IC 卡區域的公車",
          "不一定：請在入口確認",
          "有時可以",
        ],
      },
      {
        method: "現金（日圓）",
        cells: ["可以（全自助收銀機除外，7-Eleven）", "可以", "可以，在售票機", "可以", "可以：參拜費大多為數百日圓（JNTO）", "可以"],
      },
      {
        method: "QR 碼支付（Alipay+、WeChat Pay、PayPay）",
        cells: ["7-Eleven 可以", "依連鎖店而異", "不可以", "不可以", "不一定", "依店家而異"],
      },
    ],
    sources: (
      <>
        最後確認：{D.nov}。資料來源：
        <a href={SOURCES.sevenEleven} {...X}>7-Eleven 店內付款</a>、
        <a href={SOURCES.tokyoMetro} {...X}>東京地下鐵（Tap to Ride，11 家業者）</a>、
        <a href={SOURCES.stera} {...X}>stera transit 業者名單（三井住友卡）</a>、
        <a href={SOURCES.welcomeSuica} {...X}>JR 東日本 Welcome Suica</a>、
        <a href={SOURCES.touristPasmo} {...X}>TOURIST PASMO</a>、
        <a href={SOURCES.jntoFaq} {...X}>JNTO FAQ</a>、
        <a href={SOURCES.jntoBudget} {...X}>JNTO 省錢旅遊建議</a>。大阪、南海與福岡的車站數於 {D.checked} 確認。東京地下鐵公告與
        <a href={SOURCES.visaTransit} {...X}>Visa 日本感應乘車名單</a>於 {D.tap} 再次確認。
      </>
    ),
  },
  best: {
    h2: "在日本用哪一種感應式信用卡最好？",
    bold:
      "有感應支付標誌、且不收海外交易手續費的卡都可以。東京地下鐵的感應乘車接受支援感應支付的信用卡、簽帳金融卡與預付卡，或已綁定卡片的智慧型手機，所以手續費比品牌更重要。",
    rest: (
      <>
        每次感應都以日圓扣款，所以會加收匯差的卡，每搭一次就加收一次；各卡的手續費請看
        <G to="/guides/money/best-travel-card-japan">日本旅遊信用卡推薦</G>的比較。
      </>
    ),
  },
  nextStep: {
    label: "下一步",
    h2: "抵達前：行動數據與機場列車",
    intro: "用手機感應付款、為手機 Suica 加值，從入境大廳開始就需要行動數據。旅程的第一筆車資是機場列車，可以在出發前預先購票。",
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
  subway: {
    label: "地鐵車票",
    h2: "在日本可以用信用卡買地鐵車票嗎？",
    bold:
      "在東京地下鐵的售票機買不到一般車票。不過在關東 11 家鐵路的 729 個車站，感應式信用卡本身就是車票，收取與紙本車票相同的成人票價，所以很少需要另外買票。",
    rest:
      "東京地下鐵 FAQ 說明，售票機只能用信用卡購買鐵路通票，不能購買一般車票、折扣車票，也不能為 IC 卡加值；要用信用卡付車資，就在驗票閘門感應信用卡（Tap to Ride）。東京地下鐵並補充：不適用兒童票價、一張卡只能一人使用、東京地下鐵與都營路線之間轉乘折抵 ¥70，從中野站上車時無法使用此服務。",
    headers: ["車資的付款方式", "可以用信用卡嗎？", "業者的說明"],
    rows: [
      ["結論", "在驗票閘門直接感應信用卡", "東京地下鐵、都營與另外 9 家關東業者（729 個車站）、大阪地下鐵、南海大多數車站與福岡市地下鐵：不需要車票"],
      ["東京地下鐵售票機的紙本一般車票", "不可以：用硬幣或紙鈔", "東京地下鐵 FAQ：信用卡只能購買鐵路通票，不能購買一般車票或折扣車票"],
      ["在售票機為 Suica／PASMO 加值", "不可以：用現金", "東京地下鐵 FAQ 排除 IC 卡加值；JR 東日本對 Welcome Suica 也有相同說明"],
      ["粉紅色多功能售票機的鐵路通票", "可以", "東京地下鐵 FAQ 唯一允許在售票機使用信用卡的情況"],
      ["東京地鐵券（24/48/72 小時）", "可以：出發前在網路上購票", "購票時付款，到車站之前就已付清"],
    ],
    sources: (
      <>
        最後確認：{D.situation}。資料來源：
        <a href={SOURCES.tapToRide} {...X}>東京地下鐵 Tap to Ride（票價與條件）</a>、
        <a href={SOURCES.tokyoMetroCardFaq} {...X}>東京地下鐵 FAQ（售票機的信用卡）</a>、
        <a href={SOURCES.tokyoMetroTapToRide} {...X}>東京地下鐵車票與 Tap to Ride</a>、
        <a href={SOURCES.tokyoMetro} {...X}>東京地下鐵（11 家業者、729 個車站）</a>。
      </>
    ),
  },
  visa: {
    h2: "在日本搭電車可以用 Visa 卡感應嗎？",
    bold:
      "東京地下鐵、都營與另外 9 家關東鐵路（729 個車站）、大阪地下鐵（全站）、南海（105 站中的 97 站）與福岡市地下鐵（全部 36 站）可以；經營山手線與成田特快的 JR 東日本不行。",
    rest: (
      <>
        這種方式只能支付成人票價，且一張卡只限一位乘客，所以兒童仍需要交通 IC 卡。其他接受 Visa 感應的鐵路、公車與渡輪，三井住友卡的 stera
        transit 名單統計為 46 個都道府縣共 237 項（2026 年 10 月底）。各業者的細節見下方表格；搭地鐵時，可比較每次感應與
        <G to="/guides/attractions/tokyo-subway-ticket">東京地鐵券</G>，JR 方面請看
        <G to="/guides/transport/tokyo-transportation">東京交通攻略</G>。
      </>
    ),
  },
  bookingLead: "用手機感應付款時，手機需要上網才能使用地圖、車票與乘車紀錄。抵達前先準備好行動數據。",
  bookFirst: (
    <>
      先訂哪一項：先訂機場交通，因為那是旅程的第一段；接著是日期無法更改的指定時段門票，因為這些時段最先售罄。要買東京地鐵券還是每次感應，可以在確定每天搭幾次之後，到
      <G to="/guides/attractions/tokyo-subway-ticket">東京地鐵券</G>頁面判斷。
    </>
  ),
  networks: {
    label: "各路線",
    h2: "在東京搭電車可以感應信用卡嗎？",
    intro:
      "東京地下鐵、都營與另外 9 家關東鐵路可以：依東京地下鐵的數字，自 2026 年 3 月 25 日起共 54 條路線、729 個車站；JR 東日本（山手線、中央線、成田特快）不行。從車站本身無法判斷哪裡可以，所以把交通 IC 卡留在飯店之前，請先確認要搭的是哪一家業者。",
    headers: ["路線", "驗票閘門可感應信用卡嗎？", "業者的說明"],
    rows: [
      ["東京地下鐵與都營地下鐵", "可以", "兩者都屬於 2026 年 3 月 25 日（星期三）開始互通感應乘車（Tap to Ride）的關東 11 家鐵路業者，涵蓋 54 條路線、729 個車站。東京地下鐵另外也宣布自 2026 年春季起，自家全線提供此服務。"],
      ["東急、京王、京急、小田急、小田急箱根、西武、東武、相鐵、橫濱港未來線", "可以", "同一批 11 家業者中的其餘業者。東京地下鐵的公告說明，適用路線與車站依業者而異，開通時未納入的車站將陸續增加，所以並不是每一家的每一個驗票閘門都已保證可以感應。"],
      ["JR 東日本：山手線、中央線、京濱東北線、成田特快", "不可以", "JR 東日本不在該公告列出的 11 家業者之內。搭 JR 東日本仍需要交通 IC 卡、紙本車票或通票，這也是本頁仍花篇幅介紹 Suica 的原因。"],
      ["大阪地下鐵", "可以", "大阪地下鐵表示，2024 年 10 月 29 日起全站開始提供此服務，並自 2025 年 3 月 4 日首班車起加入 Mastercard。"],
      ["南海：難波－關西機場、高野山、和歌山", "幾乎所有車站", "南海表示，路網 105 站中的 97 站可使用 Visa、Mastercard、JCB、American Express、Diners Club、Discover 與 UnionPay 感應乘車。"],
      ["福岡市地下鐵", "可以，且有上限", "3 條路線、全部 36 個車站。福岡市地下鐵公布自 2024 年 4 月 1 日起每日上限 ¥640（兒童與身心障礙者票價 ¥320），自 2024 年 10 月 1 日起每月上限 ¥12,570：雖然不是一日券，車資超過上限後就不再增加。"],
      ["JR 九州福岡地區", "部分", "JR 九州列出自 2026 年 4 月 1 日起導入的感應支付服務在福岡地區共 92 個車站，新幹線與部分幹線除外。"],
      ["路線公車、路面電車與大多數地方路線", "通常不行", "在上述都市圈的服務之外，公車與地方路線仍以交通 IC 卡或現金為主。這正是仍值得帶著交通 IC 卡的原因。"],
    ],
    rules:
      `關東的服務整體適用東武（11 家之一）公布的三項規則：出發站與抵達站都必須支援此服務；只能使用成人票價，所以兒童不能用這種方式搭乘；一張卡不能為兩位以上乘客付款。業者頁面於 ${D.checked} 確認。`,
    checked: (
      <>
        關東名單最後確認：{D.tap}（<a href={SOURCES.tokyoMetro} {...X}>東京地下鐵公告</a>）。其他接受 Visa 感應的鐵路、公車與渡輪，官方名單是三井住友卡的
        <a href={SOURCES.stera} {...X}>stera transit 業者名單</a>（2026 年 10 月底 46 個都道府縣共 237 項，{D.tap} 確認）與
        <a href={SOURCES.visaTransit} {...X}>Visa 日本感應乘車名單</a>。
      </>
    ),
  },
  suica: {
    label: "方式 1",
    h2: "還需要 Suica 卡嗎？",
    paras: [
      "如果會搭 JR 東日本或路線公車，就需要：所有業者都接受的感應方式只有交通 IC 卡。不一定要實體卡：Apple 錢包裡的 Suica 或 PASMO 用法相同；而綁定一般信用卡的 Apple Pay 屬於信用卡付款，可用的地方不同。",
      <>
        簡短回答常漏掉兩件事。JR 東日本的 Welcome Suica（¥1,000–¥10,000，含購買當天 28 天有效）不能用信用卡加值，只能在售票機或 Seven 銀行 ATM 用日圓加值，餘額也不退。TOURIST
        PASMO（羽田 ¥1,000–¥10,000、成田 ¥2,000，28 天，無押金）同樣不可退款。兩者都於 {D.nov} 在
        <a href={SOURCES.welcomeSuica} {...X}>JR 東日本</a>與<a href={SOURCES.touristPasmo} {...X}>PASMO</a>網站確認，所以只加值會用到的金額即可。
      </>,
      "交通 IC 卡是可儲值的感應卡，同時是乘車票與小額付款卡。Suica 由 JR 東日本發行，PASMO 由東京地下鐵與各電鐵發行。兩者在日本各地的電車、公車與 IC 卡付款終端機都可以互通使用，也能通過任何信用卡都無法通過的 JR 東日本驗票閘門。",
      <>
        所有 7-Eleven、Lawson、FamilyMart、大多數自動販賣機，以及越來越多的計程車與餐廳也都能用。iPhone 7 以後的機型可以把 Suica 加入 Apple
        錢包；PASMO 表示，在日本境外購買的 Android 手機大多不支援。押金、退款與各卡的加值方式，請看
        <G to="/guides/transport/ic-cards-japan">日本交通 IC 卡指南：Suica、PASMO、ICOCA、TOICA 比較</G>（僅介紹交通 IC 卡）。
      </>,
    ],
    cta: "在 Klook 購買 Suica →",
  },
  tap: {
    label: "方式 2",
    h2: "哪些地方用信用卡感應支付比交通 IC 卡方便？",
    paras: [
      "數千日圓以上的消費：百貨公司、飯店、餐廳與免稅購物，這些地方交通 IC 卡的餘額容易不夠，還得排隊加值。",
      "感應式 Visa 與 Mastercard 在觀光區的主要零售店、百貨公司、飯店與大多數餐廳都廣泛接受。在付款終端機上找感應支付標誌（四條弧線），再感應信用卡或手機即可。自 2026 年 3 月起，同一張卡也能搭東京大多數的地鐵與電鐵，除了 JR 東日本之外，旅客必須準備交通 IC 卡的最大理由已經不存在。",
      "關於品牌：American Express 的感應支付在日本商店接受的地方比 Visa 或 Mastercard 少，不過在上述鐵路服務的可用品牌名單中。如果兩種都有，優先用 Visa。",
      <>
        比起終端機，感應的是哪一張卡更重要：每次感應都是外幣交易，發卡機構的匯差每次都會重複收取。像
        <a href={WISE_URL} target="_blank" rel={WISE_REL} style={LA}>Wise</a>
        這樣的多幣別卡表示收取「the live mid-market rate, and a small, upfront fee」（即時中間匯率，加上事先顯示的小額手續費）（{D.wise} 確認）；
        <G to="/guides/money/best-travel-card-japan">日本旅遊信用卡推薦</G>把各種選擇並列比較，
        <G to="/guides/money/atms-in-japan">日本 ATM 指南</G>說明同一張卡可以在哪裡提領仍需要的日圓；從
        <G to="/guides/money/currency-exchange-japan">在日本換日幣哪裡划算</G>列出的同日機場與市區匯率可以看出，提領比在兌換櫃檯換錢划算。只想了解 Wise 卡（免費 ATM 額度、換匯手續費與可用地點），請看
        <G to="/guides/money/wise-card-japan">Wise 卡在日本好用嗎：手續費與可用地點</G>。
      </>,
    ],
  },
  qr: {
    label: "方式 3",
    h2: "旅客需要準備 PayPay 或 QR 碼支付嗎？",
    paras: [
      "不需要。PayPay 的完整功能仍以日本的銀行帳戶或電話號碼為前提，而 Suica 加上感應式信用卡，幾乎已能支付所有會用到的地方。",
      "日本的 QR 碼支付（PayPay、LINE Pay、樂天 Pay、au PAY）規模非常大，大多數小餐館、市場與在地商店至少接受其中一種。光是 PayPay 就有超過 600 萬個店點可用。",
      "但和直接感應信用卡相比，設定過程相當麻煩，而且只接受 QR 碼支付的地方很少。除非是長期停留，否則不必準備。",
    ],
  },
  gaps: {
    label: "無法感應的地方",
    h2: "寺廟與小餐館接受哪些付款方式？",
    paras: [
      `請準備日圓。JNTO 的 FAQ 表示，小型商店與偏遠地區的旅館可能只收現金；其省錢旅遊頁面則指出，收費的寺廟與神社，參拜費大多為數百日圓（兩者皆於 ${D.nov} 確認）。`,
      "也有寺廟與小餐館接受交通 IC 卡、信用卡或 QR 碼支付，但沒有官方資料說明是哪些地方，所以在這些地方請把信用卡當作備用，而不是主要方式。除此之外，感應式信用卡無法通過的地方還有 JR 東日本驗票閘門與許多路線公車。",
      "帶著行李抵達的那天，最容易卡住的是投幣式置物櫃。JR 東日本表示，標示 IC 選項的置物櫃可以用 Welcome Suica 同時付款與當作鑰匙，所以這類置物櫃用交通 IC 卡就能解決；沒有該選項的置物櫃需要現金。",
      `新的鐵路服務也有不太明顯的限制。東武公布了整個關東服務適用的條件：行程兩端都必須是支援車站、僅限成人票價、一張卡不能支付兩位乘客。JR 九州也說明同樣的僅限成人規則，並補充用感應式信用卡進站時，必須在設有對應閘門的車站出站（兩者皆於 ${D.checked} 確認）。因此，全家一起旅行，或要搭到路網邊緣車站的人，仍需要交通 IC 卡或紙本車票。`,
      <>
        整體的搭配是：大額消費用感應式信用卡，交通與小額消費用交通 IC 卡，再帶 ¥10,000–¥20,000 現金。確切需要多少現金，請看
        <G to="/guides/money/cash-vs-card-japan">日本現金與信用卡</G>。
      </>,
    ],
  },
  prepay: {
    label: "改為預先購買",
    h2: "哪些東西應該預先付款，而不是現場感應？",
    paras: [
      "指定座位、指定時段與可多次搭乘的通票：在驗票閘門感應只能結算車資，無法替您保留座位、保留入場時間，搭了四次之後也不會停止計費。",
      "付款問題大多已經解決，感應支付真正需要留意的是這一部分。下表依旅程的順序排列：先是機場，接著是市內交通，最後是每天的行程。",
    ],
    headers: ["項目", "可以感應信用卡或用交通 IC 卡嗎？", "如何預先購買"],
    rows: [
      ["機場交通：京成 Skyliner、成田特快、利木津巴士、JR HARUKA", "機場特急的指定座位不行：那是車票，不是閘門車資", "出發前在網路上購買車票或座位，抵達後兌換或掃描。在閘門感應可以結算車資，但無法買到有放行李空間的座位。"],
      ["地鐵通票：東京地鐵券、大阪周遊卡（Osaka Amazing Pass）", "可以改用感應，但會按每趟計費", "預先購買 24／48／72 小時券或 1 日／2 日券。每天大約搭四次以上就划算，大阪周遊卡還包含感應支付無法取得的景點門票。"],
      ["東京近郊一日遊（富士山、箱根、奈良、日光）", "不可以", "固定出發時間的巴士座位，在網路上販售，旺季常常客滿。沒有可以感應付款的櫃檯。"],
      ["熱門景點門票（晴空塔、teamLab、SHIBUYA SKY）", "現場可以，前提是還有時段", "大多採指定時段入場。限制不在於刷卡機能不能用，而在於時段，請預先購票。"],
      ["行動數據（eSIM）", "不可以", "出發前安裝。機場的 SIM 卡櫃檯雖然可以刷卡，但在最不想排隊的抵達日要排隊。"],
      ["飯店房間", "可以，入住時", "改在預訂時以自己的貨幣預先付款。在櫃檯感應信用卡雖然可以，但會套用發卡機構當天的匯率。"],
    ],
    more: (
      <>
        其中兩項有專門的指南：帶著行李抵達當天的移動請看
        <G to="/guides/transport/tokyo-airport-limousine-bus">東京機場利木津巴士</G>，依自己的行程判斷通票是否比每次感應划算，請看
        <G to="/guides/attractions/tokyo-subway-ticket">東京地鐵券</G>。購買連結在
        <a href="#before-you-land" style={LA}>頁面上方的「抵達前付款」區塊</a>。
      </>
    ),
  },
  steps: {
    label: "開始使用",
    h2: "交通 IC 卡怎麼購買與加值？",
    intro: "出發前把 Suica 加入手機，或抵達後購買實體卡，再到車站售票機用日圓加值。從頭到尾共四個步驟。",
    steps: [
      {
        title: "取得交通 IC 卡，或加入手機",
        desc: "出發前把 Suica 或 PASMO 加入 Apple 錢包或 Google Pay；或在機場購買 Welcome Suica 或 TOURIST PASMO；或透過 Klook 購買 Suica，抵達後領取。",
      },
      {
        title: "在售票機加值",
        desc: "在車站售票機或 Seven 銀行 ATM 用日圓加值。JR 東日本表示 Welcome Suica 不能用信用卡加值，PASMO 的 TOURIST PASMO 頁面也列出在車站售票機以現金加值。",
      },
      {
        title: "感應卡片搭電車與公車",
        desc: "進站與出站時都把卡片靠近 IC 讀卡機。系統會自動扣除正確的車資，不需要選擇目的地。",
      },
      {
        title: "在超商與自動販賣機付款",
        desc: "結帳時告訴店員「Suica」，或把卡片靠近讀卡機。日本各地的 7-Eleven、Lawson、FamilyMart 與大多數自動販賣機都能用。",
      },
    ],
    more: (
      <>
        用手機感應付款時，錢包、地圖與車票都需要手機持續上網，所以請在抵達前準備好行動數據：多數行程可參考
        <G to="/guides/esim/best-esim-japan">日本網卡推薦</G>，用量大可看<G to="/guides/esim/japan-esim-unlimited">日本 eSIM 吃到飽比較</G>，手機不支援 eSIM 則看
        <G to="/guides/esim/japan-airport-sim-cards">日本機場 SIM 卡指南</G>。區域通票需另外購買：
        <G to="/guides/attractions/kansai-area-pass">JR 關西地區周遊券</G>是 QR 碼車票，不是感應進站扣款的車資。
      </>
    ),
  },
  faqHeading: "日本感應支付常見問題",
  faq,
  related: [
    relatedFor(LOCALE, "/guides/money/atms-in-japan", "日本 ATM：外國卡與手續費 2026"),
    relatedFor(LOCALE, "/guides/money/best-travel-card-japan", "日本旅遊信用卡推薦 2026"),
    relatedFor(LOCALE, "/guides/transport/ic-cards-japan", "日本交通 IC 卡 2026：Suica、PASMO 用法"),
    relatedFor(LOCALE, "/guides/attractions/tokyo-subway-ticket", "東京地鐵券 2026"),
    relatedFor(LOCALE, "/guides/transport/tokyo-airport-limousine-bus", "東京機場利木津巴士：成田與羽田票價 2026"),
    relatedFor(LOCALE, "/guides/money/cash-vs-card-japan", "日本現金與信用卡 2026：哪裡能刷卡、哪裡需要日圓"),
    relatedFor(LOCALE, "/guides/money/tax-free-shopping-japan", "日本免稅購物 2026：新的退稅方式"),
    relatedFor(LOCALE, "/guides/money/wise-card-japan", "Wise 卡在日本"),
  ],
  banner: {
    title: "別忘了準備日本 eSIM",
    desc: "抵達前先準備好行動數據，從機場開始就能使用 Google 地圖與翻譯 App，不必到處找 Wi-Fi。",
    cta: "查看日本網卡推薦 →",
    href: "/zh-tw/guides/esim/best-esim-japan",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwContactlessPaymentJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <ContactlessPaymentIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          heading="抵達日本前可以先付哪些費用？"
          intro="感應支付只能結算當天的車資或商店帳單，無法保留指定座位、入場時段或一日遊的巴士座位，而最先售罄的正是這些。成田、羽田與關西機場的交通、東京地鐵券、熱門的指定時段門票與一日遊，請在出發前以自己的貨幣付款。"
          items={tripPrepItems(LOCALE, [
            {
              label: "京成 Skyliner 車票",
              ctaLabel: "查看 Skyliner 車票 →",
              why: "成田：京成 Skyliner 是全車指定座位的特急，座位要和車資分開購買；在驗票閘門感應信用卡無法買到座位。",
            },
            {
              label: "成田機場利木津巴士",
              ctaLabel: "查看利木津巴士 →",
              why: "從成田搭巴士：利木津巴士把行李放在行李艙，直達市中心的飯店與車站；預先購買座位，在入境大廳就少一件要處理的事。",
            },
            {
              label: "羽田機場利木津巴士",
              ctaLabel: "查看羽田巴士 →",
              why: "羽田：三個航廈都有同樣的巴士服務，第一段移動不必拖著行李箱轉乘。",
            },
            {
              label: "南海特急 Rapi:t 車票",
              ctaLabel: "查看 Rapi:t 車票 →",
              why: "關西機場：前往難波的 Rapi:t 是全車指定座位的特急，和 Skyliner 一樣是要購買的車票，不是感應進站的車資。",
            },
            {
              label: "東京地鐵券（24／48／72 小時）",
              ctaLabel: "查看東京地鐵券 →",
              why: "東京地下鐵與都營現在都接受感應式信用卡，但每搭一趟就計費一次；24、48 或 72 小時券則不再累計車資。",
            },
            {
              label: "大阪周遊卡（1 日／2 日）",
              ctaLabel: "查看大阪周遊卡 →",
              why: "大阪地下鐵自 2024 年 10 月起全站接受感應式信用卡，所以買這張卡的理由是附帶的景點門票，而不是乘車。",
            },
            {
              label: "SHIBUYA SKY 門票",
              ctaLabel: "查看 SHIBUYA SKY 門票 →",
              why: "指定時段入場：搶手的是日落時段，而不是付款方式；已經售罄的時段，入口的刷卡機也賣不了。",
            },
            {
              label: "東京晴空塔門票",
              ctaLabel: "查看晴空塔門票 →",
              why: "熱門景點採指定時段入場，不夠的是時段而不是付款方式；即使刷卡機完全正常，展望台也可能售罄。",
            },
            {
              label: "東京出發富士山與箱根一日遊",
              ctaLabel: "查看一日遊 →",
              why: "富士山或箱根一日遊是驗票閘門賣不了的行程：那是固定出發時間的巴士座位，要在抵達日本前預訂。",
            },
            {
              label: "東京車站／丸之內周邊飯店",
              ctaLabel: "在 Klook 查看飯店價格 →",
              why: "房費是旅程中最大的一筆開銷，最值得在出發前以自己的貨幣付清，而不是在櫃檯以看不到的匯率感應信用卡。",
            },
          ])}
        />
      }
    />
  );
}
