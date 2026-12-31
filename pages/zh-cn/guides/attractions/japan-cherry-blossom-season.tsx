import Link from "next/link";
import CherryBlossomIntl, { SRC, checked, ext, type CherryBlossomCopy } from "../../../../components/CherryBlossomIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/attractions/japan-cherry-blossom-season (task jtk-20270101-TR03).
 * The same sections, tables, dates, check date, source URLs and Klook buttons as the English page;
 * the layout is components/CherryBlossomIntl.tsx. No forecast beyond the English page's.
 *
 * Title: "日本樱花季" with 开花预测, 满开 and 赏樱 — the words Simplified Chinese results use
 * (global.hk01.com "日本樱花预测2027 … 几时开", livejapan.com/zh-cn, bring-you.info/zh-hans "京都赏樱自由行攻略
 * … 4/2 满开"), with 夜樱 for Maruyama Park (bring-you.info/zh-hans "祇园夜樱"); checked 31 Dec 2026.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/japan-cherry-blossom-season";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "日本樱花季 2027：开花预测、满开日期与赏樱景点";
const DESC =
  "日本樱花季 2027：8 个城市的平年开花日与满开日、首份开花预测（东京约 3 月 19 日开花），以及 11 个赏樱景点的门票、夜樱信息与赏樱一日游。";

const copy: CherryBlossomCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: TITLE,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "日本樱花季" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "日本 8 个城市的樱花什么时候开，东京、京都、大阪及其他地区去哪里赏樱，以及开花预测确定前应先预订什么。",
  badges: ["日本气象厅 8 个城市平年值", "2027 年首份预测（12 月 17 日）", "11 个景点：门票与夜樱", `最后确认：${CHECKED}`],
  quick: {
    label: "快速解答",
    stats: [
      ["东京满开（平年）", "3 月 31 日"],
      ["京都、大阪满开（平年）", "4 月 4 日"],
      ["2027 年首份预测：东京", "约 3/19 开花、约 3/27 满开"],
      ["札幌满开（平年）", "5 月 6 日"],
    ],
    text: (
      <>
        日本樱花季在 3 月下旬至 4 月上旬来到东京、京都和大阪：日本气象厅 1991–2020 年的平年值，开花日为
        <strong>东京 3 月 24 日、京都 3 月 26 日</strong>，满开日为<strong>东京 3 月 31 日、京都与大阪 4 月 4 日</strong>
        ，札幌则晚一个月（5 月 6 日满开）。2027 年第一份公布的预测（日本气象株式会社，2026 年 12 月 17 日）预计东京
        <strong>约 3 月 19 日</strong>开花、约 3 月 27 日满开，分别比平年早 5 天和 4 天；下一次更新预定于 2027 年 1 月 5 日。截至
        {CHECKED}，Weathernews 与日本气象协会尚未发布 2027 年预测。
      </>
    ),
  },
  when: {
    label: "日期",
    h2: "2027 年日本樱花季是什么时候？",
    intro: (
      <>
        <strong>东京、京都、大阪、名古屋、广岛和福冈为 3 月下旬至 4 月上旬；仙台为 4 月中旬；札幌为 4 月下旬至 5 月上旬。</strong>
        开花日是标本木开了 5、6 朵花的日子，满开日是约 80% 花苞绽放的日子，安排行程请以满开日为准。2026 年两者相差仙台 4 天、名古屋最多 13
        天。日期每年也会相差最多两周：2021 至 2026 年，东京的满开日在 3 月 22 日（2021 年与 2023 年）至 4 月 4 日（2024 年）之间，京都在 3 月 24
        日（2023 年）至 4 月 5 日（2024 年与 2025 年）之间。日期由日本气象厅记录，开花预测则由民间气象公司发布。
      </>
    ),
    headers: ["城市", "平年开花日", "平年满开日", "2027 年预测：开花／满开（2026 年 12 月 17 日）", "2026 年实际：开花／满开"],
    rows: [
      ["东京、京都、大阪：结论", "3 月 24–27 日", "3 月 31 日–4 月 4 日", "约 3 月 19–24 日开花，约 3 月 27 日–4 月 1 日满开", "3 月 28 日–4 月 3 日满开"],
      ["札幌", "5 月 1 日", "5 月 6 日", "约 4/20／约 4/23", "4/18／4/24"],
      ["仙台", "4 月 8 日", "4 月 13 日", "约 3/31／约 4/5", "3/31／4/4"],
      ["东京", "3 月 24 日", "3 月 31 日", "约 3/19／约 3/27", "3/19／3/28"],
      ["名古屋", "3 月 24 日", "4 月 2 日", "约 3/20／约 3/30", "3/17／3/30"],
      ["京都", "3 月 26 日", "4 月 4 日", "约 3/24／约 4/1", "3/23／3/30"],
      ["大阪", "3 月 27 日", "4 月 4 日", "约 3/24／约 3/31", "3/26／4/3"],
      ["广岛", "3 月 25 日", "4 月 3 日", "约 3/21／约 3/31", "3/19／3/30"],
      ["福冈", "3 月 22 日", "3 月 31 日", "约 3/22／约 3/31", "3/24／4/3"],
    ],
    note: (
      <>
        最后确认：{CHECKED}。平年值（1991–2020 年平均，染井吉野樱）与 2026 年日期来自日本气象厅的{ext(SRC.jmaBloom, "开花日")}与
        {ext(SRC.jmaFull, "满开日")}（data.jma.go.jp/sakura/data/）。2027 年预测：日本气象株式会社的第一份预测，
        {ext(SRC.jmc, "n-kishou.com/corp/news-contents/sakura/")}，2026 年 12 月 17 日发布；预测在整个冬季都会修正，3 月前请仅作参考。
      </>
    ),
  },
  spots: {
    label: "景点",
    h2: "日本赏樱景点有哪些？",
    intro: (
      <>
        <strong>东京的新宿御苑或上野公园、京都的圆山公园与哲学之道、大阪城西之丸庭园，一日游则可去吉野山、姬路城或河口湖。</strong>
        大多免费；收费的是新宿御苑（¥500）、西之丸庭园（¥300）、弘前城城内（¥320）和姬路城本身（¥2,500）。
      </>
    ),
    headers: ["景点", "什么时候去", "门票", "夜樱", "须知"],
    rows: [
      [
        "结论",
        "东京 3 月下旬，京都和大阪约晚一周",
        "大多免费；新宿御苑 ¥500",
        "京都圆山公园与大阪西之丸庭园",
        "东京：新宿御苑或上野。京都：晚上去圆山公园，白天走哲学之道。一日游：吉野、姬路、河口湖",
      ],
      [
        "上野公园（东京）",
        "东京满开时（平年 3 月 31 日）",
        "免费（部分设施收费）",
        "公园全天开放",
        "从 JR 上野站步行 2 分钟；东京国立博物馆和不忍池都在同一座公园内",
      ],
      ["目黑川、中目黑（东京）", "东京满开时", "免费（公共河岸）", "目黑区尚未公布 2027 年安排", "沿河约 800 棵樱花树，枝条垂向水面"],
      [
        "新宿御苑（东京）",
        "染井吉野樱 3 月下旬–4 月上旬；八重樱 4 月中旬至下旬",
        "成人 ¥500，16 岁以上学生和 65 岁以上 ¥250，15 岁及以下免费",
        "无：3 月 15 日起 9:00–18:00（最后入园 17:30）",
        "约 70 个品种、约 900 棵；3 月 25 日–4 月 24 日每天开放；人多的日子可能需要提前预约",
      ],
      ["哲学之道（京都）", "京都满开时（平年 4 月 4 日）", "免费（公共水渠旁步道）", "未列出官方夜间亮灯", "市区东侧沿水渠的步道，通往银阁寺方向"],
      [
        "圆山公园（京都）",
        "3 月下旬–4 月上旬（2026 年夜间亮灯为 3 月 24 日–4 月 8 日）",
        "免费",
        "有：2026 年 3 月 24 日–4 月 8 日，18:00–22:00，4 月 1 日前另有篝火",
        "八坂神社旁的祇园枝垂樱，为第二代树",
      ],
      ["岚山（京都）", "通常为 4 月上旬（京都市观光协会）", "免费", "未列出春季夜间亮灯", "隔着渡月桥眺望的景色；JR 嵯峨岚山站或岚电岚山站"],
      ["大阪城西之丸庭园", "大阪满开时（平年 4 月 4 日）", "庭园 ¥300；周边公园免费", "有：樱花季可入园至 20:00", "天守阁下方约 300 棵，大多为染井吉野樱"],
      [
        "吉野山（奈良）",
        "4 月上旬至中旬，从山脚往上开；2026 年满开为 4 月 1 日（下千本）至 4 月 9 日（奥千本）",
        "免费",
        "吉野町网页未确认",
        "据说有 3 万棵，大多为白山樱；山脚有近铁吉野站",
      ],
      [
        "弘前城（青森）",
        "4 月下旬；弘前樱花祭 2027 年 4 月 16 日–5 月 5 日",
        "本丸与北之郭成人 ¥320；公园其他区域免费",
        "有：樱花祭期间收费区开放 9:00–21:00 并有夜间亮灯",
        "约 2,600 棵；适合季末前往（青森平年满开 4 月 26 日）",
      ],
      [
        "姬路城（兵库）",
        "3 月下旬–4 月上旬",
        "18 岁以上成人 ¥2,500（城）；西之丸夜间开放 2026 年 ¥600",
        "有：2026 年 3 月 27 日–4 月 5 日，18:30–21:00；2027 年日期尚未公布",
        "姬路市提醒樱花季从开门前到关门都很拥挤",
      ],
      [
        "河口湖（山梨）",
        "富士河口湖樱花祭：2027 年日期尚未公布",
        "免费",
        "有：日落至 21:00 夜间亮灯",
        "位于河口湖圆形大厅旁的北岸散步道，湖对面就是富士山",
      ],
    ],
    note: (
      <>
        最后确认：{CHECKED}。{ext(SRC.gyoen, "新宿御苑门票")}与{ext(SRC.gyoenSakura, "樱花页面")}（环境省）；{ext(SRC.ueno, "上野公园")}
        （东京都公园协会）；{ext(SRC.meguro, "目黑区")}；{ext(SRC.maruyama, "圆山公园夜间亮灯")}与{ext(SRC.arashiyama, "岚山")}
        （京都市观光协会）；{ext(SRC.nishinomaru, "西之丸庭园")}（OSAKA-INFO；¥300 门票依本站
        <Link href="/zh-cn/guides/attractions/osaka-castle-tickets">大阪城门票</Link>页面）；{ext(SRC.yoshino, "吉野町")}；
        {ext(SRC.hirosaki, "弘前公园费用")}与{ext(SRC.hirosakiFest, "樱花祭日期")}；{ext(SRC.himeji, "姬路城")}（夜间开放依本站
        <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en">姬路城一日游{EN}</Link>页面）；
        {ext(SRC.kawaguchiko, "富士河口湖樱花祭")}。圆山公园、姬路和河口湖的 2027 年夜间亮灯日期尚未公布。
      </>
    ),
  },
  hotels: {
    label: "先订",
    h2: "樱花季需要提前订酒店吗？",
    intro: (
      <>
        <strong>
          日期一确定就以可免费取消的房价预订：没有城市会公布客房何时订满，但赏樱的那几周由天气决定，你无法自己选择。
        </strong>
        弘前樱花祭官网提醒游客尽早预订祭典期间的住宿，新宿御苑也提醒樱花季人多的日子可能需要提前预约入园。住在上野附近可以步行到上野公园和谷中；住在祇园，步行不久就能到圆山公园看夜间亮灯。
      </>
    ),
    ctas: ["在 Klook 查看上野、浅草酒店 →", "在 Klook 查看祇园、东山酒店 →", "在 Klook 查看京都站酒店 →"],
    note: (
      <>
        各区域比较见<Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en">京都住宿区域{EN}</Link>
        。每晚房价因日期而异，这里不列出；地图和 Klook 会显示实时价格。
      </>
    ),
  },
  tours: {
    label: "一日游",
    h2: "赏樱一日游值得参加吗？",
    intro: (
      <>
        <strong>
          吉野山和富士五湖值得：坐公共交通要花一整天、中途停好几处，大巴一日游能把这些地方连起来；东京和京都的主要景点免费，坐电车就能到，参加一日游主要是多了导游讲解。
        </strong>
        预订前先看行程如何处理花期提前或推迟：一日游按樱花季销售，并不按满开日。
      </>
    ),
    headers: ["一日游", "内容", "出发地"],
    rows: [
      [
        "东京出发 富士山樱花与箱根一日游",
        "从东京出发的大巴一日游，前往新仓山浅间公园、河口湖大石公园、忍野八海和箱根，可选酒店接送",
        "东京",
      ],
      ["富士山与河口湖 季节花卉一日游", "按当季花卉安排的富士五湖东京一日游，春季为樱花", "东京"],
      [
        "大阪出发 奈良公园、东大寺与吉野山赏樱一日游",
        "仅在樱花季销售：先到奈良公园和东大寺，再到吉野山山坡，从大阪出发",
        "大阪",
      ],
      [
        "京都赏樱一日游：圆山公园、蹴上倾斜铁道等",
        "一天游览京都赏樱地点：将军冢青龙殿、圆山公园、高台寺和蹴上倾斜铁道",
        "京都",
      ],
      ["京都东寺与二条城 夜樱游", "前往东寺与二条城樱花夜间亮灯的傍晚行程", "京都（傍晚）"],
    ],
    ctas: ["富士山赏樱一日游 →", "吉野赏樱一日游 →", "京都赏樱一日游 →", "京都夜樱游 →", "富士五湖花卉一日游 →"],
    note: (
      <>
        行程于 {CHECKED} 在 Klook 和 GetYourGuide 的搜索结果中确认；停留地点按各行程页面所列。价格和 2027 年日期请看各行程页面。想自由行：
        <Link href="/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo">东京出发河口湖一日游</Link>与
        <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en">姬路城一日游{EN}</Link>。
      </>
    ),
  },
  pass: {
    label: "交通",
    h2: "赏樱旅行适合哪种铁路周游券？",
    text: (
      <>
        <strong>
          从东京一路追樱到京都和大阪，只有在路线另外还有长途乘车时才考虑全国版 JR Pass；在关西（姬路、奈良、京都）可用区域型的
          <Link href="/zh-cn/guides/attractions/kansai-area-pass">JR关西地区铁路周游券</Link>，从东京去富士五湖可用
          <Link href="/zh-cn/guides/transport/tokyo-wide-pass">JR东京广域周游券</Link>。
        </strong>
        全国版是否划算，请看本站的<Link href="/zh-cn/guides/transport/jr-pass-guide">JR Pass 全国版攻略</Link>。
      </>
    ),
    cta: "在 Klook 查看 JR Pass →",
  },
  miss: {
    label: "备选",
    h2: "错过樱花季怎么办？",
    intro: (
      <>
        <strong>晚了就往北或往山上去：弘前、函馆和札幌从 4 月中旬开到 5 月；太早则去河津或冲绳。</strong>
        较晚开花的品种也让城市里的花期更长。
      </>
    ),
    headers: ["以下情况", "去哪里", "日期"],
    rows: [
      [
        "本州已经太晚：结论是往北",
        "弘前（樱花祭至 2027 年 5 月 5 日）、函馆（平年满开 5 月 2 日）、札幌（5 月 6 日）",
        "2027 年预测把札幌满开提前到约 4 月 23 日",
      ],
      [
        "太早（1–2 月）",
        "伊豆河津的河津樱；冲绳的寒绯樱（那霸平年开花 1 月 16 日）",
        "河津原木预计约 2027 年 1 月 27 日开花，2 月中旬至下旬满开",
      ],
      ["东京染井吉野樱刚谢", "新宿御苑的八重樱", "一叶 4 月上旬至中旬，关山 4 月中旬至下旬（新宿御苑）"],
      ["奈良刚谢", "吉野山上段", "2026 年奥千本比下千本晚 8 天满开"],
    ],
    note: (
      <>
        最后确认：{CHECKED}。函馆、札幌、青森和那霸的平年值来自日本气象厅（那霸观测寒绯樱）；河津樱来自
        {ext(SRC.jmc, "日本气象株式会社")}；{ext(SRC.hirosakiFest, "弘前樱花祭")}；{ext(SRC.gyoenSakura, "新宿御苑")}；
        {ext(SRC.yoshino, "吉野町")}。
      </>
    ),
  },
  esimLead: "开花情报、预测更新和夜间亮灯公告都在网上发布，旅途中的移动数据：",
  faq: [
    {
      q: "2027 年日本樱花季是什么时候？",
      a: "东京、京都和大阪为 3 月下旬至 4 月上旬。日本气象厅平年值的满开日为东京 3 月 31 日、京都和大阪 4 月 4 日。2027 年首份预测（日本气象株式会社，2026 年 12 月 17 日）预计东京约 3 月 19 日开花、约 3 月 27 日满开，比平年早；下一次更新预定于 2027 年 1 月 5 日。",
    },
    {
      q: "东京和京都哪一周最适合赏樱？",
      a: "以满开日为目标：平年东京约 3 月 31 日、京都约 4 月 4 日，2027 年首份预测则约 3 月 27 日和 4 月 1 日。行程覆盖大约 3 月 25 日至 4 月 5 日，多数年份两个城市都能看到；2026 年东京于 3 月 28 日、京都于 3 月 30 日满开。",
    },
    {
      q: "日本哪里赏樱最好？",
      a: "东京可去新宿御苑（¥500，约 70 个品种、约 900 棵）或上野公园（免费）。京都晚上看圆山公园夜间亮灯的枝垂樱，白天走哲学之道。一日游可去吉野山（据说有 3 万棵）、姬路城，以及能看到富士山的河口湖。季末则可去青森的弘前城。",
    },
    {
      q: "4 月中旬去日本赏樱会太晚吗？",
      a: "往北或往山上去就不会。弘前樱花祭为 2027 年 4 月 16 日至 5 月 5 日，札幌平年满开为 5 月 6 日，吉野山上段比下段晚开，新宿御苑的八重樱“关山”在 4 月中旬至下旬开花。",
    },
    {
      q: "日本樱花季需要提前预订吗？",
      a: "2027 年预测还会变动，日期一确定就以可免费取消的方案预订酒店。新宿御苑在樱花季人多的日子可能需要提前预约，弘前樱花祭官网也建议尽早预订祭典期间的住宿。大多数公园和河岸不需要门票。",
    },
  ],
  related: [
    { href: "/guides/attractions/japan-first-time-itinerary", title: `日本初次旅行行程：东京、京都、大阪${EN}` },
    { href: "/guides/attractions/japan-10-day-itinerary", title: `日本 10 天行程${EN}` },
    { href: "/guides/attractions/japan-14-day-itinerary", title: `日本 14 天行程${EN}` },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: `京都 3 天行程${EN}` },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: `京都住宿区域推荐${EN}` },
    { href: "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日游 2026：东京到河口湖怎么去，巴士、富士回游还是跟团" },
    { href: "/guides/attractions/himeji-castle-day-trip", title: `大阪出发姬路城一日游${EN}` },
    { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
    { href: "/zh-cn/guides/transport/tokyo-wide-pass", title: "JR东京广域周游券 2026：价格 ¥16,000、适用范围与是否划算" },
  ],
  banner: {
    title: "先订好住宿，再关注开花预测",
    desc: "现在就以可免费取消的方案预订东京和京都的住宿；下一次开花预测更新预定于 2027 年 1 月 5 日。",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnJapanCherryBlossomSeasonPage({ updated }: { updated: PageUpdated }) {
  return <CherryBlossomIntl copy={copy} updated={updated} updatedLabel={monthLabel(updated.iso, LOCALE)} />;
}
