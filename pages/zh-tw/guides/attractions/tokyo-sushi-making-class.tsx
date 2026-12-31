import Link from "next/link";
import SushiClassIntl, { TAMASUSHI_URL, X, checked, termsRead, type SushiClassCopy } from "../../../../components/SushiClassIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese edition of /guides/attractions/tokyo-sushi-making-class (task jtk-20261231-TR02).
 * The same sections, tables, figures, check dates, source URL and Klook buttons as the English page;
 * the layout is components/SushiClassIntl.tsx.
 *
 * Title: "東京壽司製作體驗" — Taiwan / Hong Kong pages call these 壽司製作課程 / 壽司體驗 (byfood.com/zh-tw
 * "東京壽司製作課程", livejapan.com/zh-tw Asakusa listing, fun-japan.jp/tw "築地玉壽司晴海通店");
 * checked 30 Dec 2026.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-sushi-making-class";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "東京壽司製作體驗 2026：築地、淺草課程價格與預訂";
const DESC =
  "東京壽司製作體驗：築地、淺草、新橋、東京鐵塔附近 1–3 小時課程 7 堂，多數有英語人員；築地玉壽司官方價格 ¥11,000–¥27,500。";

const copy: SushiClassCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["東京壽司製作體驗：", "在哪預訂、價格、地區與親子參加"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "東京壽司製作體驗" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "依地區、時間、語言與兒童能否參加，比較 Klook 上的 7 堂壽司課程，並附上壽司業者自行公布的價目表。",
  badges: ["已核對 Klook 商品頁", "業者官方價格"],
  quick: {
    label: "快速解答",
    stats: [
      ["時間", "1–3 小時"],
      ["業者價格", "¥11,000–¥27,500"],
      ["地區", "築地、淺草、新橋"],
    ],
    text: (
      <>
        <strong>東京壽司製作體驗</strong>可在 Klook 預訂築地、淺草、新橋、東京鐵塔附近、目黑與練馬的課程：每堂 1–3 小時，最常見的是 90
        分鐘；新橋、築地與淺草的商品頁標示有提供英文服務的工作人員或主持人。壽司業者自行公布的價目表中，築地玉壽司（Tsukiji
        Tamasushi）的標準課程每人 <strong>¥11,000</strong>、高級課程 ¥16,500、豪華課程 ¥27,500（含稅）。Klook 的價格依日期而異，請於各商品頁查看。
        {CHECKED}核對。
      </>
    ),
    ctaTsukiji: "築地壽司課程 →",
    ctaAsakusa: "淺草壽司課程 →",
  },
  verdict: "結論",
  compare: {
    label: "比較",
    h2: "東京壽司製作體驗在哪裡預訂？",
    intro: (
      <>
        <strong>Klook 上至少有 6 個地區可選擇。</strong>以下是本站於 {CHECKED} 在 Klook 確認的課程，地區、時間與語言皆依各商品頁所載。請依照當天的東京行程，選擇所在區域的課程。
      </>
    ),
    headers: ["課程", "地區", "時間", "英語", "兒童", "形式", "預訂"],
    summary: [
      "想順便逛市場 → 築地",
      "課程最短 → 玉壽司，1 小時",
      "標示英文服務 → 新橋、築地、淺草",
      "親子同遊 → 築地",
      "純素或清真 → 東京鐵塔附近",
      "全部可在 Klook 預訂",
    ],
    rows: [
      {
        name: "東京壽司製作體驗（新橋）",
        area: "新橋",
        time: "1 小時 30 分",
        english: "有：會說英語的工作人員",
        kids: "請查看商品頁",
        format: "與其他旅客併團；細卷＋手毬壽司，或細卷＋握壽司",
      },
      {
        name: "築地壽司製作課程",
        area: "築地場外市場",
        time: "1 小時 30 分",
        english: "有：專業壽司師傅與英文主持人",
        kids: "可：歡迎兒童參加",
        format: "在市場內上課的團體課程",
      },
      {
        name: "Sushi Making Tokyo（淺草）",
        area: "淺草（距車站 1 分鐘）",
        time: "1 小時 40 分",
        english: "有：會說英語的工作人員",
        kids: "請查看商品頁",
        format: "併團或私人課程；壽司捲＋握壽司",
      },
      {
        name: "玉壽司（私人）",
        area: "淺草",
        time: "1 小時",
        english: "有",
        kids: "請查看商品頁",
        format: "私人課程，附證書",
      },
      {
        name: "東京鐵塔附近壽司製作課程",
        area: "東京鐵塔附近",
        time: "1 小時 30 分",
        english: "請查看商品頁",
        kids: "請查看商品頁",
        format: "握壽司＋加州捲；可應要求提供純素、素食或清真",
      },
      {
        name: "專業師傅壽司製作課程",
        area: "目黑",
        time: "2 小時",
        english: "請查看商品頁",
        kids: "請查看商品頁",
        format: "併團；壽司飯、刀工、新鮮山葵、玉子燒",
      },
      {
        name: "東京家庭廚房壽司製作",
        area: "練馬（當地民宅）",
        time: "3 小時",
        english: "請查看商品頁",
        kids: "請查看商品頁",
        format: "家庭廚房，附可帶回家的食譜手冊",
      },
    ],
    book: "Klook",
    note: (
      <>
        最後核對：{CHECKED}。資料來源：Klook 自家搜尋索引中顯示的各課程商品頁（地區、時間、語言、形式）。「請查看商品頁」表示商品頁未註明。本頁不列
        Klook 價格，請開啟商品頁查看您出發日期的價格。
      </>
    ),
  },
  sameDay: {
    heading: "與課程一起預訂",
    cards: [
      {
        kind: "課程 · 築地",
        label: "築地壽司製作課程（90 分鐘）",
        cta: "查看築地課程 →",
        why: "可與同一天早上逛場外市場安排在一起；商品頁註明歡迎兒童參加。",
      },
      {
        kind: "課程 · 淺草",
        label: "Sushi Making Tokyo（淺草）",
        cta: "查看淺草課程 →",
        why: "距淺草站 1 分鐘，可排在參觀淺草寺之前或之後。",
      },
      {
        kind: "市場導覽",
        label: "築地文化與美食導覽",
        cta: "查看築地美食導覽 →",
        why: "想吃壽司而不是做壽司：參加由導遊帶領的場外市場步行導覽，並在壽司店入座用餐。",
      },
      {
        kind: "行動數據",
        label: "Klook 日本 eSIM",
        cta: "在 Klook 查看 eSIM →",
        why: "課程集合地點以地圖位置標示，預訂確認憑證也會儲存在手機裡。",
      },
    ],
  },
  price: {
    label: "價格",
    h2: "東京壽司課程要多少錢？",
    intro: (
      <>
        <strong>根據築地玉壽司的官方價目表，課程費用為每人 ¥11,000–¥27,500。</strong>玉壽司是 1924 年創立於築地的壽司業者，公開了體驗課程與價格：標準課程可親手製作 6
        貫握壽司，高級課程另外包含整尾魚的分切示範，以及壽司飯的製作，豪華課程（2 人起）在表參道之丘（Omotesando Hills）與高輪 Gateway（Takanawa
        Gateway）的餐廳進行。Klook 課程的價格依日期顯示在各商品頁，因此本頁不列 Klook 價格。
      </>
    ),
    headers: ["玉壽司課程", "價格（含稅）", "地點", "內容"],
    summary: ["¥11,000 起", "較便宜的兩種課程在築地或銀座", "只想親手製作壽司，選擇標準課程；想觀摩魚的處理過程，選擇高級課程"],
    rows: [
      {
        course: "標準（Standard）",
        price: "¥11,000",
        where: "晴海通店（築地）、Tsukiji Sushikuro、Ginza Inz",
        what: "6 貫握壽司（鮪魚、鮭魚、鮭魚卵軍艦等）、新鮮山葵、玉子燒示範",
      },
      {
        course: "高級（Premium）",
        price: "¥16,500",
        where: "晴海通店（築地）、Tsukiji Sushikuro、Ginza Inz",
        what: "標準課程內容，加上整條魚分切示範與製作壽司飯",
      },
      {
        course: "豪華（Luxury，2 人起）",
        price: "¥27,500",
        where: "Honten Jōru、表參道之丘、高輪 Gateway",
        what: "當季握壽司與手卷、師傅刀工示範、比較品嚐",
      },
      { course: "豪華＋套餐", price: "¥38,500", where: "僅 Honten Jōru", what: "90 分鐘，附完整套餐" },
    ],
    note: (
      <>
        最後核對：{CHECKED}。<a href={TAMASUSHI_URL} {...X}>築地玉壽司 壽司體驗</a>（每人，含稅）。
      </>
    ),
    cta: "比較東京所有課程的日期 →",
  },
  kids: {
    label: "兒童與初學者",
    h2: "壽司課程適合兒童或初學者嗎？",
    intro: (
      <>
        <strong>初學者可以參加；兒童請查看商品頁面。</strong>本頁所有課程都是為從未做過壽司的人設計，最後可以享用自己親手製作的壽司。商品頁註明歡迎兒童參加的只有 90
        分鐘的築地場外市場課程；其他課程未註明年齡，預訂前請確認最低年齡。若需要純素、素食或清真餐點，東京鐵塔附近的課程可依需求提供。如果同行的人想吃壽司而不是做壽司，想邊走邊逛市場，可以選擇
        <Link href="/guides/attractions/tsukiji-market-food-tour" hrefLang="en">築地市場美食導覽{EN}</Link>；想做拉麵、餃子或和菓子，請看
        <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en">東京料理課程{EN}</Link>。
      </>
    ),
    note: <>最後核對：{CHECKED}。Klook 商品 120548（歡迎兒童）與 154406（飲食需求）。</>,
    ctaTsukiji: "築地課程（歡迎兒童）→",
    ctaTower: "東京鐵塔附近課程 →",
  },
  booking: {
    label: "預訂",
    h2: "要提前多久預訂？",
    intro: (
      <>
        <strong>行程日期確定後就預訂。</strong>每堂課的名額受廚房空間限制，條件也很嚴格：Klook 的新橋課程為即時確認，且不可取消。築地玉壽司在前一天之前可變更人數與取消，之後收取費用的 50%。
      </>
    ),
    headers: ["預訂管道", "確認", "取消"],
    rows: [
      ["結論", "當天行程確定後再預訂", "付款前先看商品頁的條款"],
      ["新橋課程（Klook）", "即時確認", `不可取消（${termsRead(LOCALE)}核對的條款）`],
      ["築地玉壽司（官方網站）", "預約制", "前一天之前免費；之後收取 50%"],
      ["其他 Klook 課程", "見各商品頁", "結帳時於各商品頁顯示"],
    ],
    note: (
      <>
        最後核對：{CHECKED}。<a href={TAMASUSHI_URL} {...X}>築地玉壽司 預約</a>；新橋課程的條款為本站撰寫
        <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en">東京料理課程指南{EN}</Link>時核對的內容。
      </>
    ),
    ctaShinbashi: "新橋壽司課程 →",
    ctaTama: "玉壽司私人課程 →",
  },
  faq: [
    {
      q: "在東京哪裡可以預訂壽司製作體驗？",
      a: `可在 Klook 預訂築地、淺草、新橋、東京鐵塔附近、目黑與練馬的壽司製作課程，每堂 1–3 小時；新橋、築地與淺草的商品頁標示有提供英文服務的工作人員或主持人。壽司業者也自行販售體驗：築地玉壽司的官方網站可預訂壽司體驗。商品頁於 ${CHECKED} 核對。`,
    },
    {
      q: "東京壽司課程要多少錢？",
      a: "築地玉壽司的官方價目表為每人標準課程 ¥11,000、高級課程 ¥16,500、豪華課程 ¥27,500（2 人起），皆含稅；附 90 分鐘套餐的課程為 ¥38,500。Klook 的價格依日期而異，請見各商品頁。",
    },
    {
      q: "壽司課程適合兒童或初學者嗎？",
      a: "初學者可以參加：所有課程都適合沒有經驗的初學者，最後可以享用自己親手製作的壽司。兒童請查看各商品頁：90 分鐘的築地課程註明歡迎兒童參加，其他課程的商品頁未註明年齡，預訂前請確認最低年齡。",
    },
    {
      q: "東京壽司課程要提前多久預訂？",
      a: "行程日期一確定就預訂。Klook 的新橋課程為即時確認，且不可取消；築地玉壽司在前一天之前可變更與取消，之後收取 50%。",
    },
    {
      q: "東京壽司製作課程需要多久？",
      a: "1 到 3 小時。淺草玉壽司的私人課程 1 小時，新橋與築地課程 1 小時 30 分，淺草的 Sushi Making Tokyo 1 小時 40 分，目黑的師傅課程 2 小時，練馬的家庭廚房課程 3 小時。",
    },
  ],
  related: [
    { href: "/guides/attractions/tokyo-cooking-class", title: "東京料理課程（2026）：壽司與拉麵製作的內容（英文）" },
    { href: "/guides/attractions/tsukiji-market-food-tour", title: "築地市場美食導覽（2026）：營業時間、必吃與選哪個導覽（英文）" },
    { href: "/guides/attractions/tokyo-food-tour", title: "東京美食與居酒屋導覽（2026）：新宿續攤與必吃（英文）" },
    { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
    { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京三天行程（2026）：要預訂什麼、依什麼順序（英文）" },
    { href: "/zh-tw/guides/attractions/tea-ceremony-japan", title: "東京茶道體驗 2026：10 個地點價格與時間比較" },
    { href: "/guides/attractions/kyoto-cooking-class", title: "京都料理課程（2026）：壽司、拉麵、和菓子比較（英文）" },
  ],
  banner: {
    title: "親手做壽司，最後親自享用",
    desc: "選擇當天行程所在區域的課程，等日期確定後再預訂。",
    ctaTsukiji: "築地壽司課程 →",
    ctaAll: "東京所有課程 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoSushiMakingClassPage({ updated }: { updated: PageUpdated }) {
  return <SushiClassIntl copy={copy} updated={updated} updatedLabel={monthLabel(updated.iso, LOCALE)} />;
}
