import Link from "next/link";
import CherryBlossomIntl, { SRC, checked, ext, type CherryBlossomCopy } from "../../../../components/CherryBlossomIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese edition of /guides/attractions/japan-cherry-blossom-season (task jtk-20270101-TR03).
 * The same sections, tables, dates, check date, source URLs and Klook buttons as the English page;
 * the layout is components/CherryBlossomIntl.tsx. No forecast beyond the English page's.
 *
 * Title: "日本櫻花季" with 開花預測 and 滿開 — the words Taiwan results use (n.yam.com "日本櫻花季指南2027",
 * funliday.com "2027日本櫻花盛開預測 … 賞櫻時間", peoplenews.tw "東京估3/27滿開"), with 賞櫻名所 and 夜櫻 /
 * 夜間點燈 for Maruyama Park (livejapan.com/zh-tw, tsunagujapan zh-hant, bring-you.info); checked 31 Dec 2026.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/japan-cherry-blossom-season";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "日本櫻花季 2027：開花預測、滿開日期與賞櫻名所";
const DESC =
  "日本櫻花季 2027：8 個城市的平年開花日與滿開日、首份開花預測（東京約 3 月 19 日開花），以及 11 個賞櫻名所的門票、夜櫻資訊與賞櫻行程。";

const copy: CherryBlossomCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: TITLE,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "日本櫻花季" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "日本 8 個城市的櫻花何時開、東京、京都、大阪及其他地區去哪裡賞櫻，以及開花預測確定前應先預訂什麼。",
  badges: ["日本氣象廳 8 個城市平年值", "2027 年首份預測（12 月 17 日）", "11 個名所：門票與夜櫻", `最後確認：${CHECKED}`],
  quick: {
    label: "快速解答",
    stats: [
      ["東京滿開（平年）", "3 月 31 日"],
      ["京都、大阪滿開（平年）", "4 月 4 日"],
      ["2027 年首份預測：東京", "約 3/19 開花、約 3/27 滿開"],
      ["札幌滿開（平年）", "5 月 6 日"],
    ],
    text: (
      <>
        日本櫻花季在 3 月下旬至 4 月上旬來到東京、京都與大阪：日本氣象廳 1991–2020 年的平年值，開花日為
        <strong>東京 3 月 24 日、京都 3 月 26 日</strong>，滿開日為<strong>東京 3 月 31 日、京都與大阪 4 月 4 日</strong>
        ，札幌則晚一個月（5 月 6 日滿開）。2027 年第一份公布的預測（日本氣象株式會社，2026 年 12 月 17 日）預估東京
        <strong>約 3 月 19 日</strong>開花、約 3 月 27 日滿開，分別比平年早 5 天與 4 天；下一次更新預定於 2027 年 1 月 5 日。截至
        {CHECKED}，Weathernews 與日本氣象協會尚未發布 2027 年預測。
      </>
    ),
  },
  when: {
    label: "日期",
    h2: "2027 年日本櫻花季是什麼時候？",
    intro: (
      <>
        <strong>東京、京都、大阪、名古屋、廣島與福岡為 3 月下旬至 4 月上旬；仙台為 4 月中旬；札幌為 4 月下旬至 5 月上旬。</strong>
        開花日是標本木開了 5、6 朵花的日子，滿開日是約 80% 花苞綻放的日子，安排行程請以滿開日為準。2026 年兩者相差仙台 4 天、名古屋最多 13
        天。日期每年也會相差最多兩週：2021 至 2026 年，東京的滿開日落在 3 月 22 日（2021 年與 2023 年）至 4 月 4 日（2024 年）之間，京都落在 3
        月 24 日（2023 年）至 4 月 5 日（2024 年與 2025 年）之間。日期由日本氣象廳記錄，開花預測則由民間氣象公司發布。
      </>
    ),
    headers: ["城市", "平年開花日", "平年滿開日", "2027 年預測：開花／滿開（2026 年 12 月 17 日）", "2026 年實際：開花／滿開"],
    rows: [
      ["東京、京都、大阪：結論", "3 月 24–27 日", "3 月 31 日–4 月 4 日", "約 3 月 19–24 日開花，約 3 月 27 日–4 月 1 日滿開", "3 月 28 日–4 月 3 日滿開"],
      ["札幌", "5 月 1 日", "5 月 6 日", "約 4/20／約 4/23", "4/18／4/24"],
      ["仙台", "4 月 8 日", "4 月 13 日", "約 3/31／約 4/5", "3/31／4/4"],
      ["東京", "3 月 24 日", "3 月 31 日", "約 3/19／約 3/27", "3/19／3/28"],
      ["名古屋", "3 月 24 日", "4 月 2 日", "約 3/20／約 3/30", "3/17／3/30"],
      ["京都", "3 月 26 日", "4 月 4 日", "約 3/24／約 4/1", "3/23／3/30"],
      ["大阪", "3 月 27 日", "4 月 4 日", "約 3/24／約 3/31", "3/26／4/3"],
      ["廣島", "3 月 25 日", "4 月 3 日", "約 3/21／約 3/31", "3/19／3/30"],
      ["福岡", "3 月 22 日", "3 月 31 日", "約 3/22／約 3/31", "3/24／4/3"],
    ],
    note: (
      <>
        最後確認：{CHECKED}。平年值（1991–2020 年平均，染井吉野櫻）與 2026 年日期來自日本氣象廳的{ext(SRC.jmaBloom, "開花日")}與
        {ext(SRC.jmaFull, "滿開日")}（data.jma.go.jp/sakura/data/）。2027 年預測：日本氣象株式會社的第一份預測，
        {ext(SRC.jmc, "n-kishou.com/corp/news-contents/sakura/")}，2026 年 12 月 17 日發布；預測整個冬季都會修正，3 月前請僅作參考。
      </>
    ),
  },
  spots: {
    label: "名所",
    h2: "日本賞櫻名所有哪些？",
    intro: (
      <>
        <strong>
          東京的新宿御苑或上野公園、京都的圓山公園與哲學之道、大阪城西之丸庭園，一日遊則可去吉野山、姬路城或河口湖。
        </strong>
        大多免費；需付費的是新宿御苑（¥500）、西之丸庭園（¥300）、弘前城城內（¥320）與姬路城本身（¥2,500）。
      </>
    ),
    headers: ["名所", "何時去", "門票", "夜櫻", "須知"],
    rows: [
      [
        "結論",
        "東京 3 月下旬，京都與大阪約晚一週",
        "大多免費；新宿御苑 ¥500",
        "京都圓山公園與大阪西之丸庭園",
        "東京：新宿御苑或上野。京都：晚上去圓山公園，白天走哲學之道。一日遊：吉野、姬路、河口湖",
      ],
      [
        "上野公園（東京）",
        "東京滿開時（平年 3 月 31 日）",
        "免費（部分設施收費）",
        "公園全天開放",
        "從 JR 上野站步行 2 分鐘；東京國立博物館與不忍池都在同一座公園內",
      ],
      [
        "目黑川、中目黑（東京）",
        "東京滿開時",
        "免費（公共河岸）",
        "目黑區尚未公布 2027 年安排",
        "沿河約 800 棵櫻花樹，枝條垂向水面",
      ],
      [
        "新宿御苑（東京）",
        "染井吉野櫻 3 月下旬–4 月上旬；八重櫻 4 月中旬至下旬",
        "成人 ¥500，16 歲以上學生與 65 歲以上 ¥250，15 歲以下免費",
        "無：3 月 15 日起 9:00–18:00（最後入園 17:30）",
        "約 70 個品種、約 900 棵；3 月 25 日–4 月 24 日每天開放；人多的日子可能需要事先預約",
      ],
      [
        "哲學之道（京都）",
        "京都滿開時（平年 4 月 4 日）",
        "免費（公共水道旁步道）",
        "未列出官方夜間點燈",
        "市區東側沿水道的步道，通往銀閣寺方向",
      ],
      [
        "圓山公園（京都）",
        "3 月下旬–4 月上旬（2026 年夜間點燈為 3 月 24 日–4 月 8 日）",
        "免費",
        "有：2026 年 3 月 24 日–4 月 8 日，18:00–22:00，4 月 1 日前另有篝火",
        "八坂神社旁的祇園枝垂櫻，為第二代樹",
      ],
      [
        "嵐山（京都）",
        "通常為 4 月上旬（京都市觀光協會）",
        "免費",
        "未列出春季夜間點燈",
        "隔著渡月橋眺望的景色；JR 嵯峨嵐山站或嵐電嵐山站",
      ],
      [
        "大阪城西之丸庭園",
        "大阪滿開時（平年 4 月 4 日）",
        "庭園 ¥300；周邊公園免費",
        "有：櫻花季可入園至 20:00",
        "天守閣下方約 300 棵，大多為染井吉野櫻",
      ],
      [
        "吉野山（奈良）",
        "4 月上旬至中旬，由山腳往上開；2026 年滿開為 4 月 1 日（下千本）至 4 月 9 日（奧千本）",
        "免費",
        "吉野町網頁未確認",
        "據說有 3 萬棵，大多為白山櫻；山腳有近鐵吉野站",
      ],
      [
        "弘前城（青森）",
        "4 月下旬；弘前櫻花祭 2027 年 4 月 16 日–5 月 5 日",
        "本丸與北之郭成人 ¥320；公園其他區域免費",
        "有：櫻花祭期間收費區開放 9:00–21:00 並有夜間點燈",
        "約 2,600 棵；適合季末前往（青森平年滿開 4 月 26 日）",
      ],
      [
        "姬路城（兵庫）",
        "3 月下旬–4 月上旬",
        "18 歲以上成人 ¥2,500（城）；西之丸夜間開放 2026 年 ¥600",
        "有：2026 年 3 月 27 日–4 月 5 日，18:30–21:00；2027 年日期尚未公布",
        "姬路市提醒櫻花季從開門前到關門都很擁擠",
      ],
      [
        "河口湖（山梨）",
        "富士河口湖櫻花祭：2027 年日期尚未公布",
        "免費",
        "有：日落至 21:00 夜間點燈",
        "位於河口湖圓形大廳旁的北岸散步道，湖對面就是富士山",
      ],
    ],
    note: (
      <>
        最後確認：{CHECKED}。{ext(SRC.gyoen, "新宿御苑門票")}與{ext(SRC.gyoenSakura, "櫻花頁面")}（環境省）；{ext(SRC.ueno, "上野公園")}
        （東京都公園協會）；{ext(SRC.meguro, "目黑區")}；{ext(SRC.maruyama, "圓山公園夜間點燈")}與{ext(SRC.arashiyama, "嵐山")}
        （京都市觀光協會）；{ext(SRC.nishinomaru, "西之丸庭園")}（OSAKA-INFO；¥300 門票依本站
        <Link href="/zh-tw/guides/attractions/osaka-castle-tickets">大阪城門票</Link>頁面）；{ext(SRC.yoshino, "吉野町")}；
        {ext(SRC.hirosaki, "弘前公園費用")}與{ext(SRC.hirosakiFest, "櫻花祭日期")}；{ext(SRC.himeji, "姬路城")}（夜間開放依本站
        <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en">姬路城一日遊{EN}</Link>頁面）；
        {ext(SRC.kawaguchiko, "富士河口湖櫻花祭")}。圓山公園、姬路與河口湖的 2027 年夜間點燈日期尚未公布。
      </>
    ),
  },
  hotels: {
    label: "先訂",
    h2: "櫻花季需要提早訂飯店嗎？",
    intro: (
      <>
        <strong>
          日期一確定就以可免費取消的房價預訂：沒有城市會公布客房何時訂滿，但賞櫻的那幾週由天氣決定，您無法自己挑選。
        </strong>
        弘前櫻花祭官網提醒旅客及早預訂祭典期間的住宿，新宿御苑也提醒櫻花季人多的日子可能需要事先預約入園。住在上野附近可步行到上野公園與谷中；住在祇園，步行不久就能到圓山公園看夜間點燈。
      </>
    ),
    ctas: ["在 Klook 查看上野／淺草飯店 →", "在 Klook 查看祇園／東山飯店 →", "在 Klook 查看京都車站飯店 →"],
    note: (
      <>
        各區比較見<Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en">京都住宿地區{EN}</Link>
        。每晚房價依日期而異，此處不列出；地圖與 Klook 會顯示即時價格。
      </>
    ),
  },
  tours: {
    label: "行程",
    h2: "賞櫻一日遊值得參加嗎？",
    intro: (
      <>
        <strong>
          吉野山與富士五湖值得：搭大眾運輸要花一整天、中途停好幾站，巴士行程能一次串起來；東京與京都的主要名所免費，搭電車就能到，參加行程主要是多了導覽。
        </strong>
        預訂前請先看行程如何處理花期提早或延後：行程是依櫻花季販售，並非依滿開日。
      </>
    ),
    headers: ["行程", "內容", "出發地"],
    rows: [
      [
        "東京出發 富士山櫻花與箱根一日遊",
        "從東京出發的巴士一日遊，前往新倉山淺間公園、河口湖大石公園、忍野八海與箱根，可選飯店接送",
        "東京",
      ],
      ["富士山與河口湖 季節花卉一日遊", "依當季花卉安排的富士五湖東京一日遊，春季為櫻花", "東京"],
      [
        "大阪出發 奈良公園、東大寺與吉野山賞櫻一日遊",
        "僅在櫻花季販售：先到奈良公園與東大寺，再到吉野山山坡，從大阪出發",
        "大阪",
      ],
      [
        "京都賞櫻行程：圓山公園、蹴上傾斜鐵道等",
        "一天走訪京都賞櫻地點：將軍塚青龍殿、圓山公園、高台寺與蹴上傾斜鐵道",
        "京都",
      ],
      ["京都東寺與二條城 夜櫻行程", "前往東寺與二條城櫻花夜間點燈的傍晚行程", "京都（傍晚）"],
    ],
    ctas: ["富士山賞櫻一日遊 →", "吉野賞櫻一日遊 →", "京都賞櫻行程 →", "京都夜櫻行程 →", "富士五湖花卉一日遊 →"],
    note: (
      <>
        行程於 {CHECKED} 在 Klook 與 GetYourGuide 的搜尋結果中確認；停留地點依各行程頁面所列。價格與 2027 年日期請見各行程頁面。想自由行：
        <Link href="/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo">東京出發河口湖一日遊</Link>與
        <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en">姬路城一日遊{EN}</Link>。
      </>
    ),
  },
  pass: {
    label: "交通",
    h2: "賞櫻旅行適合哪一張鐵路周遊券？",
    text: (
      <>
        <strong>
          從東京一路追櫻到京都與大阪，只有在路線另外還有長途移動時才考慮全國版 JR Pass；在關西（姬路、奈良、京都）可用區域型的
          <Link href="/zh-tw/guides/attractions/kansai-area-pass">JR關西地區鐵路周遊券</Link>，從東京去富士五湖可用
          <Link href="/zh-tw/guides/transport/tokyo-wide-pass">JR東京廣域周遊券</Link>。
        </strong>
        全國版是否划算，請見本站的<Link href="/zh-tw/guides/transport/jr-pass-guide">JR Pass 全國版攻略</Link>。
      </>
    ),
    cta: "在 Klook 查看 JR Pass →",
  },
  miss: {
    label: "備案",
    h2: "錯過櫻花季怎麼辦？",
    intro: (
      <>
        <strong>晚了就往北或往山上去：弘前、函館與札幌從 4 月中旬開到 5 月；太早則去河津或沖繩。</strong>
        較晚開花的品種也讓城市裡的花期拉長。
      </>
    ),
    headers: ["如果您…", "去哪裡", "日期"],
    rows: [
      [
        "本州已經太晚：結論是往北",
        "弘前（櫻花祭至 2027 年 5 月 5 日）、函館（平年滿開 5 月 2 日）、札幌（5 月 6 日）",
        "2027 年預測把札幌滿開提前到約 4 月 23 日",
      ],
      [
        "太早（1–2 月）",
        "伊豆河津的河津櫻；沖繩的寒緋櫻（那霸平年開花 1 月 16 日）",
        "河津原木預測約 2027 年 1 月 27 日開花，2 月中旬至下旬滿開",
      ],
      ["東京染井吉野櫻剛謝", "新宿御苑的八重櫻", "一葉 4 月上旬至中旬，關山 4 月中旬至下旬（新宿御苑）"],
      ["奈良剛謝", "吉野山上段", "2026 年奧千本比下千本晚 8 天滿開"],
    ],
    note: (
      <>
        最後確認：{CHECKED}。函館、札幌、青森與那霸的平年值來自日本氣象廳（那霸觀測寒緋櫻）；河津櫻來自
        {ext(SRC.jmc, "日本氣象株式會社")}；{ext(SRC.hirosakiFest, "弘前櫻花祭")}；{ext(SRC.gyoenSakura, "新宿御苑")}；
        {ext(SRC.yoshino, "吉野町")}。
      </>
    ),
  },
  esimLead: "開花情報、預測更新與夜間點燈公告都在網路上發布，旅途中的行動網路：",
  faq: [
    {
      q: "2027 年日本櫻花季是什麼時候？",
      a: "東京、京都與大阪為 3 月下旬至 4 月上旬。日本氣象廳平年值的滿開日為東京 3 月 31 日、京都與大阪 4 月 4 日。2027 年首份預測（日本氣象株式會社，2026 年 12 月 17 日）預估東京約 3 月 19 日開花、約 3 月 27 日滿開，比平年早；下一次更新預定於 2027 年 1 月 5 日。",
    },
    {
      q: "東京與京都哪一週最適合賞櫻？",
      a: "以滿開日為目標：平年東京約 3 月 31 日、京都約 4 月 4 日，2027 年首份預測則約 3 月 27 日與 4 月 1 日。行程涵蓋大約 3 月 25 日至 4 月 5 日，多數年份兩個城市都能看到；2026 年東京於 3 月 28 日、京都於 3 月 30 日滿開。",
    },
    {
      q: "日本哪裡賞櫻最好？",
      a: "東京可去新宿御苑（¥500，約 70 個品種、約 900 棵）或上野公園（免費）。京都晚上看圓山公園夜間點燈的枝垂櫻，白天走哲學之道。一日遊可去吉野山（據說有 3 萬棵）、姬路城，以及能看到富士山的河口湖。季末則可去青森的弘前城。",
    },
    {
      q: "4 月中旬去日本賞櫻會太晚嗎？",
      a: "往北或往山上去就不會。弘前櫻花祭為 2027 年 4 月 16 日至 5 月 5 日，札幌平年滿開為 5 月 6 日，吉野山上段比下段晚開，新宿御苑的八重櫻「關山」在 4 月中旬至下旬開花。",
    },
    {
      q: "日本櫻花季需要事先預訂嗎？",
      a: "2027 年預測還會變動，日期一確定就以可免費取消的方案預訂飯店。新宿御苑在櫻花季人多的日子可能需要事先預約，弘前櫻花祭官網也建議及早預訂祭典期間的住宿。大多數公園與河岸不需要門票。",
    },
  ],
  related: [
    { href: "/guides/attractions/japan-first-time-itinerary", title: `日本初次旅遊行程：東京、京都、大阪${EN}` },
    { href: "/guides/attractions/japan-10-day-itinerary", title: `日本 10 天行程${EN}` },
    { href: "/guides/attractions/japan-14-day-itinerary", title: `日本 14 天行程${EN}` },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: `京都 3 天行程${EN}` },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: `京都住宿地區推薦${EN}` },
    { href: "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日遊 2026：東京到河口湖交通，巴士、富士回遊或一日遊行程" },
    { href: "/guides/attractions/himeji-castle-day-trip", title: `大阪出發姬路城一日遊${EN}` },
    { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較" },
    { href: "/zh-tw/guides/transport/tokyo-wide-pass", title: "JR東京廣域周遊券 2026：價格、劃位、3天回本行程" },
  ],
  banner: {
    title: "先訂好住宿，再關注開花預測",
    desc: "現在就以可免費取消的方案預訂東京與京都的住宿；下一次開花預測更新預定於 2027 年 1 月 5 日。",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwJapanCherryBlossomSeasonPage({ updated }: { updated: PageUpdated }) {
  return <CherryBlossomIntl copy={copy} updated={updated} updatedLabel={monthLabel(updated.iso, LOCALE)} />;
}
