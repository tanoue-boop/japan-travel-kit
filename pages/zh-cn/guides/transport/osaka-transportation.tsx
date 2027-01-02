import Link from "next/link";
import OsakaTransportIntl, {
  DIGITAL_URL,
  ECO_URL,
  FARES_URL,
  L,
  ext,
  faresChecked,
  type OsakaTransportCopy,
} from "../../../../components/OsakaTransportIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Simplified Chinese edition of /guides/transport/osaka-transportation (task jtk-20270103-TR01):
 * the same blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the
 * layout is components/OsakaTransportIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 大阪交通攻略 — the phrase Simplified Chinese guides use (bring-you.info/zh-hans 【大阪交通攻略】,
 * global.hk01.com 日本大阪交通, gltjp.com/zh-hans 大阪交通完整指南, japannook.com/zh, checked 2 Jan 2027).
 * Names as those pages and this site's zh-cn osaka-metro-pass / osaka-attractions-pass / osaka-to-kyoto
 * write them: 大阪地铁（Osaka Metro）, 御堂筋线, Enjoy Eco Card, Yoh-okoshi 30h Pass, 大阪周游卡,
 * 大阪环状线, 梦咲线, 阪急, 阪神, 近铁, 南海.
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/osaka-transportation";
const CHECKED = faresChecked(LOCALE);

const METRO_PASS = "/zh-cn/guides/transport/osaka-metro-pass";
const AIRPORT = "/zh-cn/guides/transport/osaka-airport-transfer";

const copy: OsakaTransportCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "大阪交通攻略 2026：地铁票价、一日券与 ICOCA",
  h1: "大阪交通攻略 2026：地铁票价、一日券与 ICOCA 怎么选",
  desc: "大阪地铁单次 ¥190–¥390；一日券 Enjoy Eco Card 平日 ¥820（周末 ¥620），乘 4 次以上就划算，乘得少就用 ICOCA。",
  trail: [...TRAIL_BASE["zh-cn"], { label: "大阪交通攻略" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "大阪地铁是日本最容易乘坐的地铁之一。以下整理了在大阪市内出行所需的信息，让你像当地人一样轻松乘车。",
  badges: ["地铁与电车", "一日券比较"],
  answer: [
    <>
      <strong>
        在大阪一天的交通费，用 Enjoy Eco Card 是 ¥620–¥820（平日 ¥820，周六、周日及节假日 ¥620）；用 ICOCA 或 Suica
        则每次 ¥190–¥390，梅田到难波 ¥240。
      </strong>
      交通网以大阪地铁（Osaka Metro）为主：御堂筋线连接新大阪、梅田、难波与天王寺；前往日本环球影城和一日游则乘坐 JR。平日乘坐
      ¥240 的区间 4 次以上，Enjoy Eco Card 就更划算。
      <strong>
        ¥3,500 的
        <Link href="/zh-cn/guides/attractions/osaka-attractions-pass" style={L}>
          大阪周游卡
        </Link>
      </strong>
      ，只有在你实际会去的设施门票合计超过两者差额 ¥2,680 时才划算（大阪地铁票价于 {CHECKED}核实；详见
      <Link href={METRO_PASS} style={L}>
        大阪地铁一日券攻略
      </Link>
      ）。
    </>,
    <>
      从东京过来或乘飞机抵达？
      <Link href="/guides/transport" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
        日本交通攻略（英文）
      </Link>
      比较了新干线、关西机场的电车与各地区的 JR 周游券。
    </>,
  ],
  quick: {
    label: "快速解答",
    stats: [
      ["最佳选择", "IC 卡（Suica／ICOCA）"],
      ["最实用的线路", "御堂筋线"],
      ["一日券划算吗？", "划算，周末尤其划算"],
    ],
    cta: "在 Klook 购买 Suica 交通卡 →",
  },
  basics: {
    label: "概要",
    h2: "大阪交通网的基本结构",
    cards: [
      {
        title: "大阪地铁（8 条线路）",
        desc: "覆盖整个市区的主要地铁网。8 条以颜色区分的线路通往梅田、难波、心斋桥、天王寺和各大景点，所有线路都能使用 IC 卡。",
      },
      {
        title: "大阪的 JR 线路",
        desc: "JR 西日本在大阪运营多条线路，包括类似东京山手线、绕行一圈的大阪环状线，以及直达日本环球影城的 JR 梦咲线。",
      },
      {
        title: "私营铁路与 IC 卡",
        desc: "大阪还有阪急、阪神、近铁、南海等私营铁路，前往京都、神户、奈良一日游很方便。这些线路都能使用 IC 卡（Suica 或 ICOCA）。",
      },
    ],
    text: "和东京相比，大阪的交通网简单得多。大阪地铁的线路呈棋盘状分布，大多数行程最多只需换乘一次。一张 IC 卡就能乘坐所有运营商的线路，不了解线路结构也能顺利乘车。",
  },
  midosuji: {
    label: "必乘线路",
    h2: "御堂筋线",
    paras: [
      <>御堂筋线相当于东京的山手线，是游客最重要的一条线路。它南北纵贯市中心，一条线就连起大阪的各大交通枢纽。</>,
      <>
        御堂筋线的主要车站有：<strong>梅田</strong>（购物、换乘大阪站、百货商店）、<strong>心斋桥</strong>
        （美国村、时尚、商店街）、<strong>难波</strong>（道顿堀、黑门市场、夜生活）和<strong>天王寺</strong>
        （阿倍野 HARUKAS、新世界入口、动物园）。这四站也是
        <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={L}>
          大阪住宿区域攻略（英文）
        </Link>
        的候选区域，该文按各站最近的机场电车和新干线进行了比较。
      </>,
      <>白天每 2–3 分钟一班，深夜每 5–8 分钟一班。梅田到难波单程 ¥240，约 7 分钟。大多数游客想去的地方，这一条线路就能到。</>,
    ],
  },
  stay: {
    heading: "住在哪里出行最方便",
    intro:
      "在大阪，住宿位置很好选：住在御堂筋线沿线即可。这条线南北贯穿游客需要的所有交通枢纽，每 2–3 分钟一班，从头坐到尾车费也不高。以下三站最适合作为订房的参考。",
    areas: [
      { area: "梅田", why: "御堂筋线北侧的交通枢纽，与大阪站相连；乘同一条线到难波约 7 分钟、¥230。" },
      { area: "难波", why: "除了御堂筋线，也是前往关西机场的南海电铁终点站，步行可到道顿堀和黑门市场。" },
      { area: "天王寺", why: "御堂筋线常用区段的南端，从关西机场乘 JR HARUKA 可直达。" },
    ],
  },
  passes: {
    label: "一日券",
    h2: "大阪地铁一日券有哪些",
    headers: ["票券", "价格", "适合", "划算吗？"],
    rows: [
      [
        "买哪一种",
        "¥620–¥1,200",
        "一天乘 4 次以上：Enjoy Eco Card。2–3 次：ICOCA 或 Suica。中午到第二天傍晚：Yoh-okoshi 30h Pass",
        "大多数情况选 Enjoy Eco Card",
      ],
      ["Enjoy Eco Card（平日）", "¥820", "全天观光，任何人都能购买", "划算，乘 ¥240 区间 4 次以上"],
      ["Enjoy Eco Card（周六、周日及节假日）", "¥620", "周末与节假日出游", "划算，乘 ¥240 区间 3 次以上"],
      ["Yoh-okoshi 30h Pass（电子票）", "¥1,200", "首次使用起 30 小时，仅限大阪地铁（含梦洲），不能乘公交车", "30 小时跨两天时"],
      ["单次车费（ICOCA／车票）", "¥190–¥390", "梅田–难波 ¥240", "乘 2–3 次时最便宜"],
    ],
    sources: (
      <>
        最后核实：{CHECKED}。官方资料：{ext(ECO_URL, "Enjoy Eco Card")}、{ext(DIGITAL_URL, "Yoh-okoshi 30h Pass")}、
        {ext(FARES_URL, "大阪地铁票价")}。
      </>
    ),
    text: (
      <>
        和东京不同，大阪的一日券对游客来说确实划算。平日 ¥820 的 Enjoy Eco Card 乘 4 次 ¥240 区间就划算，周末 ¥620 只要 3
        次，大多数游客在午饭前就能达到。Enjoy Eco Card 居民和游客都能购买（无需护照），大阪地铁各站的自动售票机都有出售；出示卡片还能在约
        20 处景点享受折扣，但不适用于梦洲站。2 日券“Osaka Metro Pass”已停售，最接近的替代票券是 ¥1,200 的 Yoh-okoshi 30h
        Pass。要比较各种票券，并查看按区段计算车费的一日行程示例，请参考
        <Link href={METRO_PASS} style={L}>
          大阪地铁一日券攻略
        </Link>
        。大阪周游卡的免费设施之一
        <Link href="/zh-cn/guides/attractions/dotonbori-river-cruise" style={L}>
          道顿堀游船（Tombori River Cruise）
        </Link>
        距难波站步行 5 分钟，每 30 分钟从太左卫门桥码头出发。
      </>
    ),
    compareH3: "Enjoy Eco Card 与 Yoh-okoshi 30h Pass 比较",
    compareHeaders: ["", "Enjoy Eco Card", "Yoh-okoshi 30h Pass"],
    compareRows: [
      ["购买资格", "任何人（居民与游客）", "任何人，在 e METRO App 或 SURUTTO QRtto 网站购买"],
      ["价格", "平日 ¥820／周六、周日及节假日 ¥620", "¥1,200"],
      ["儿童价格", "¥310", "¥600"],
      ["有效期", "1 天", "首次使用起 30 小时；须在购买后 30 天内开始使用"],
      ["适用范围", "大阪地铁＋大阪市营公交车", "仅限大阪地铁（不能乘公交车）"],
      ["能否到梦洲", "不能（梦洲站除外）", "能"],
      ["景点折扣", "约 20 处景点", "20 处以上设施"],
      ["销售", "车站自动售票机", "2026 年 10 月 1 日–2027 年 9 月 30 日"],
    ],
    compareNote: (
      <>
        最后核实：{CHECKED}，资料来自{ext(ECO_URL, "subway.osakametro.co.jp（Enjoy Eco Card）")}与
        {ext(DIGITAL_URL, "同一网站的电子票页面")}。
      </>
    ),
    whichH3: "哪一种票券适合你的行程？",
    whichHeaders: ["你的行程", "推荐", "原因"],
    whichRows: [
      ["周末或节假日玩一天", "Enjoy Eco Card", "¥620，乘 ¥240 区间 3 次以上就划算，而且任何人都能购买。"],
      ["平日玩一天", "Enjoy Eco Card", "¥820，乘 ¥240 区间 4 次以上就划算，还能在约 20 处景点享受折扣。"],
      ["中午到第二天傍晚", "Yoh-okoshi 30h Pass", "¥1,200，首次使用起 30 小时；原来 ¥1,800 的 2 日券已停售。"],
      ["一天只乘 2–3 次", "ICOCA／Suica", "这样的乘车次数，按次付费比任何一日券都便宜。"],
    ],
    cta: "在 Klook 购买大阪地铁乘车券 →",
  },
  ic: {
    label: "IC 卡",
    h2: "在大阪使用 IC 卡：Suica 与 ICOCA",
    paras: [
      <>
        <strong>ICOCA</strong> 是 JR 西日本发行的关西地区 IC 卡。JR 东日本发行的 <strong>Suica</strong>
        在大阪也能全面使用，两张卡在大阪地铁、JR、私营铁路、公交车和便利店都能通用。
      </>,
      <>
        如果你已有在东京使用的 Suica，到大阪直接使用即可，无需另外购买 ICOCA。你也可以把 Suica 或 ICOCA 添加到 iPhone
        的“钱包”App；根据 PASMO 的说明，在日本境外购买的 Android 手机一般不支持。押金、退卡和外国游客专用卡的比较，请见
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
          日本交通卡攻略（Suica、PASMO、ICOCA 比较）
        </Link>
        。也可以在 Klook 预购实体 Suica，抵达前就准备好。
      </>,
    ],
    cta: "在 Klook 预购 Suica 交通卡 →",
  },
  routes: {
    label: "主要线路",
    h2: "前往主要景点怎么坐",
    headers: ["目的地", "最近车站", "线路", "所需时间"],
    rows: [
      ["道顿堀", "难波", "步行", "5 分钟"],
      ["日本环球影城", "大阪", "JR 梦咲线", "15 分钟"],
      ["大阪城", "谷町四丁目", "大阪地铁", "10 分钟"],
      ["新世界", "动物园前", "大阪地铁", "5 分钟"],
      ["天保山", "大阪港", "大阪地铁（中央线）", "20 分钟"],
    ],
    note: "所需时间为从难波或表中最近车站出发的大约时间。IC 卡车费按距离计算。",
  },
  getting: {
    label: "抵达大阪",
    h2: "往返大阪的交通",
    paras: [
      <>
        <strong>从东京：</strong>东海道新干线从东京站到新大阪约 2 小时 30 分钟。希望号（Nozomi）最快，单程约 ¥14,000。持 JR
        Pass 的游客在这段线路须乘坐光号（Hikari），约多花 20–30 分钟。
      </>,
      <>
        <strong>从京都：</strong>乘 JR 新快速约 29 分钟、¥580；京都到新大阪乘新干线 13–15 分钟。阪急（到大阪梅田 ¥410）和京阪（到淀屋桥
        ¥490）更便宜，而且京都一侧的车站更靠近市中心。四条线路的比较请见
        <Link href="/zh-cn/guides/transport/osaka-to-kyoto" style={L}>
          大阪到京都怎么去
        </Link>
        。很多游客住在大阪，再去京都一日游。如果当天要乘京阪，
        <Link href={METRO_PASS} style={L}>
          大阪地铁票券
        </Link>
        比较中也把京阪 ¥2,160 的 KYOTO-OSAKA SIGHTSEEING PASS（Osaka Metro 版）和 ¥820 的 Enjoy Eco Card 放在一起比较。
      </>,
      <>
        <strong>前往奈良：</strong>近铁从大阪难波开往近铁奈良。如果会乘近铁两次以上，
        <Link href="/zh-cn/guides/transport/kintetsu-rail-pass" style={{ color: "var(--text)", fontWeight: 600 }}>
          近铁周游券攻略
        </Link>
        比较了 1day、2day、5day 周游券与单程车票的价格。
      </>,
      <>
        <strong>从关西机场（KIX）：</strong>JR HARUKA 到新大阪约 50 分钟（JR 西日本面向外国游客的 HARUKA 单程车票 ¥1,900），到天王寺约
        30 分钟。南海 Rapi:t 到难波最快 34 分钟，使用南海的 Rapi:t 电子车票 ¥1,410；住宿在难波一带的话，乘 Rapi:t 更合适（JR
        西日本、南海与关西机场资料，2026 年 11 月 23 日核实）。
        <Link href={AIRPORT} style={{ color: "var(--text)", fontWeight: 600 }}>
          关西机场到大阪市区交通
        </Link>
        的表格比较了乘电车、巴士和包车前往难波、梅田、新大阪与京都的方式，也包括伊丹机场；其中
        <Link href={`${AIRPORT}#by-destination`} style={{ color: "var(--text)", fontWeight: 600 }}>
          按目的地比较
        </Link>
        的表格里，前往日本环球影城的方式是 ¥1,800 的直达巴士。想住在乐园旁边，
        <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
          日本环球影城酒店攻略（英文）
        </Link>
        整理了全部 7 家官方合作酒店，距大门步行 1–4 分钟。
      </>,
    ],
    cta: "在 Klook 购买南海 Rapi:t（关西机场 → 难波）车票 →",
  },
  tips: {
    label: "实用提示",
    h2: "在大阪出行的小提示",
    items: [
      {
        title: "以难波和梅田为据点",
        desc: "大阪的主要景点大多离南边的难波或北边的梅田／大阪站很近。以这两个据点安排每天的行程，乘车时间就能减到最少。",
      },
      {
        title: "周末买 Enjoy Eco Card",
        desc: "周六或周日出游时，Enjoy Eco Card 只要 ¥620 就能全天无限次乘坐大阪地铁，比乘 3 次单程还便宜。各站自动售票机都能购买。",
      },
      {
        title: "用 Google 地图查询路线",
        desc: "大阪由多家运营商运营的线路，Google 地图都能顺利查询：地铁、JR 和私营铁路会出现在同一次搜索结果中，并显示实时时刻、IC 卡车费和换乘方式。",
      },
      {
        title: "道顿堀适合步行游览",
        desc: "难波的道顿堀和心斋桥一带非常适合步行。到了这一带，就收起手机走路逛逛：街道适合行人，景点也很集中。",
      },
    ],
  },
  faq: [
    {
      q: "在大阪怎么出行最方便？",
      a: `IC 卡（Suica 或 ICOCA）最方便。大阪地铁、JR、私营铁路和公共巴士都能使用，进出站时在闸机上刷卡，就会自动扣除正确车费。如果一天要乘地铁 4 次以上，请购买 Enjoy Eco Card：平日 ¥820，周六、周日及节假日 ¥620（大阪地铁，${CHECKED}核实）。`,
    },
    {
      q: "大阪一天的交通费大约多少？",
      a: "用 Enjoy Eco Card 无限次乘坐大阪地铁与大阪市营公交车，一天 ¥620–¥820（周末与平日价格）；用 ICOCA 则每次 ¥190–¥390。一天游览难波、大阪城、梅田和天王寺，单次车费合计 ¥1,010，因此买这张卡平日可省 ¥190，周末可省 ¥390。票价来自大阪地铁，于 2026 年 11 月 20 日和 23 日核实。",
    },
    {
      q: "在大阪买一日券划算吗？",
      a: "划算，而且比在东京更常划算。平日 ¥820 的 Enjoy Eco Card 乘 ¥240 区间 4 次以上就划算，全天观光很容易达到；周六、周日及节假日降为 ¥620，乘 3 次以上就划算。御堂筋线梅田到难波单程 ¥240。2 日券 Osaka Metro Pass（¥1,800）已停售；如果是中午到第二天傍晚，¥1,200 的 Yoh-okoshi 30h Pass 可在 30 小时内乘坐大阪地铁。",
    },
    {
      q: "在大阪可以用 Suica 吗？",
      a: "可以。Suica 可在大阪地铁、JR 西日本和关西地区大部分私营铁路使用。如果你已有在东京使用的 Suica，充值后就能直接在大阪使用，无需另外购买 ICOCA。两张卡在全日本都能互通使用。",
    },
    {
      q: "Enjoy Eco Card 和 Yoh-okoshi 30h Pass，哪一张可以到梦洲？",
      a: `只有 Yoh-okoshi 30h Pass。大阪地铁的 Enjoy Eco Card 页面将梦洲站列为除外；¥1,200 的 Yoh-okoshi 30h Pass（儿童 ¥600）可在首次使用起 30 小时内乘坐含梦洲在内的大阪地铁全线，但不能乘公交车，于 2026 年 10 月 1 日至 2027 年 9 月 30 日在 e METRO App 和 SURUTTO QRtto 网站销售。如果只在市区玩一天，¥620–¥820 的 Enjoy Eco Card 更便宜。${CHECKED}核实。`,
    },
  ],
  related: [
    { href: "/zh-cn/guides/transport/kintetsu-rail-pass", title: "近铁周游券 2026：1、2、5 日券价格与是否划算" },
    { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿区域 2026：难波、梅田、新大阪比较（英文）" },
    { href: "/zh-cn/guides/attractions/osaka-castle-tickets", title: "大阪城天守阁门票 2026：多少钱？成人 ¥1,200、开放时间" },
    { href: "/zh-cn/guides/attractions/umeda-sky-building-tickets", title: "梅田蓝天大厦空中庭园门票 2026：¥2,000、开放时间" },
    { href: "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "海游馆门票：成人 ¥2,700–3,500、儿童 ¥1,400 起" },
    { href: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出发京都奈良一日游（英文）" },
    { href: METRO_PASS, title: "大阪地铁一日券 2026：¥820 划算吗？vs 大阪周游卡" },
    { href: AIRPORT, title: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/zh-cn/guides/transport/ic-cards-japan", title: "日本交通卡 2026：Suica、PASMO、ICOCA 怎么选、怎么退" },
    { href: "/zh-cn/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公交、地铁票价与一日券整理" },
    { href: "/guides/transport", title: "更多交通攻略（英文）→" },
    { href: "/zh-cn/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）" },
    { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", title: "日本环球影城快速通关 2026：价格、种类、怎么买" },
  ],
  banner: {
    title: "预购 Suica 交通卡",
    desc: "大阪、京都、东京都能使用。无需在车站排队购买，抵达后就能直接刷卡通过闸机。",
    cta: "在 Klook 购买 Suica →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnOsakaTransportationPage({ updated }: { updated: PageUpdated }) {
  return <OsakaTransportIntl copy={copy} updated={updated} />;
}
