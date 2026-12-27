import Link from "next/link";
import TokyoTransportationIntl, {
  CHECKED,
  SOURCES,
  Src,
  linkStyle,
  strongLink,
  type TokyoTransportationCopy,
} from "../../../../components/TokyoTransportationIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";

/*
 * Simplified Chinese edition of /guides/transport/tokyo-transportation (task jtk-20261215-TR02).
 * Same sections, tables, FAQ and Klook buttons as the English page, in the same order; every fare,
 * date and source is the English page's. Nothing added, no first-hand claims. Layout:
 * components/TokyoTransportationIntl.tsx.
 * Title term: 东京交通攻略 (Singapore / Malaysia results), with 地铁 and 交通卡 after it.
 * Line names as GO TOKYO zh-cn and the Simplified tokyo-subway-ticket page write them: 东京Metro,
 * 都营地铁; the pass is 东京地铁通票 as on that page.
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-transportation";
const LAST = dateLabel(CHECKED.last, LOCALE);
const BUS = dateLabel(CHECKED.bus, LOCALE);
const JR = dateLabel(CHECKED.jr, LOCALE);

const copy: TokyoTransportationCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较",
  h1: "东京交通攻略：地铁、JR、交通卡（Suica）与东京地铁通票，每天花费比较",
  desc:
    "东京交通攻略：用 Suica 交通卡每天乘坐 4 次约 ¥620～¥840。地铁 ¥178 起、JR ¥155 起，72 小时东京地铁通票每天 ¥667，出租车 ¥500 起。",
  trail: [...TRAIL_BASE["zh-cn"], { label: "东京交通攻略" }],
  eyebrow: (u) => `${u}更新`,
  heroSubtitle:
    "地铁、JR、交通卡还是一日票：在东京不同类型的行程日该用哪一种，按单次票价和一天观光的总花费比较。",
  badges: (u) => [`${u}更新`, "2026 年票价", "单次、每天、整趟行程"],
  quick: {
    label: "快速解答",
    answer: (
      <>
        用 Suica 或 PASMO 交通卡乘坐地铁和 JR 在东京出行，按每天乘坐 4 次计算约 <strong>¥620～¥840</strong>：JR 单次{" "}
        <strong>¥155</strong> 起，东京Metro <strong>¥178</strong> 起。只有在以地铁为主的日子，通票才比交通卡便宜：72 小时东京地铁通票（
        <strong>¥2,000</strong>）每天 ¥667，但不能乘坐 JR；都营巴士统一票价 <strong>¥210</strong>，出租车 <strong>¥500</strong> 起。
      </>
    ),
    stats: [
      ["付款方式", "Suica / PASMO"],
      ["最低票价（IC）", "JR ¥155、东京Metro ¥178"],
      ["每天乘坐 4 次", "约 ¥620～¥840"],
    ],
    cta: "在 Klook 查看 Suica 交通卡 →",
  },
  perDay: {
    label: "预算",
    h2: "东京交通费每天要多少？",
    intro: (
      <>
        用交通卡每天乘坐 4 次的一般行程约 ¥620～¥840，这样的 3 天约 ¥1,860～¥2,520。以下金额由下一张表的单次票价相乘得出；只有以东京Metro
        和都营为主的日子，通票才更便宜。
      </>
    ),
    table: {
      headers: ["你的行程", "按次付费（IC）", "更便宜的选择"],
      rows: [
        ["推荐：一般观光行程，每天乘坐 4 次", "约 ¥620～¥840", "按次付费；如果 4 次都是地铁，选 72 小时东京地铁通票（每天 ¥667）"],
        ["出行较少的行程：每天 2 次", "约 ¥310～¥420", "按次付费"],
        ["出行较多的行程：每天 6 次", "约 ¥930～¥1,250", "如果都是东京Metro 或都营，选东京地铁通票"],
        ["每天 4 次，共 3 天", "约 ¥1,860～¥2,520", "如果都是东京Metro 或都营，选 72 小时东京地铁通票（¥2,000）"],
        ["以 JR（山手线）为主", "单次 ¥155～¥209", "Suica 或 PASMO；东京地铁通票不能乘坐 JR"],
      ],
    },
    note: (
      <>
        最近核实日期：{LAST}。东京地铁通票价格来自 <Src href={SOURCES.metroPasses}>tokyometro.jp</Src>。机场往返请看{" "}
        <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={strongLink}>
          成田机场到东京交通攻略
        </Link>
        ，比较从成田、羽田到东京的电车、巴士和出租车；
        <Link href="/guides/transport/tokyo-airport-limousine-bus" hrefLang="en" style={strongLink}>
          东京机场利木津巴士（英文）
        </Link>
        列出了所有巴士票价和时刻；新干线和 JR Pass 的全国票价在
        <Link href="/guides/transport" hrefLang="en" style={strongLink}>
          日本交通指南（英文）
        </Link>
        ；整趟旅行的费用请看
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={strongLink}>
          东京旅行费用（英文）
        </Link>
        。
      </>
    ),
  },
  fares: {
    label: "票价",
    h2: "东京坐一次电车要多少钱？",
    intro: (
      <>
        东京市中心大多数区间用交通卡 ¥155～¥209。票价按距离计算；从 2026 年 3 月 14 日起，山手线环内的 JR 线路也改用与 JR
        东日本其他干线相同的票价表。
      </>
    ),
    table: {
      headers: ["运营公司", "距离", "成人 IC 票价", "成人车票"],
      rows: [
        ["市中心大多数区间（两个线网相同）", "约 10 公里以内", "¥155～¥209", "¥160～¥210"],
        ["JR 东日本（山手线、中央线、总武线）", "1～3 公里", "¥155", "¥160"],
        ["JR 东日本", "4～6 公里", "¥199", "¥200"],
        ["JR 东日本", "7～10 公里", "¥209", "¥210"],
        ["东京Metro", "1～6 公里", "¥178", "¥180"],
        ["东京Metro", "7～11 公里", "¥209", "¥210"],
        ["东京Metro", "12～19 公里", "¥252", "¥260"],
      ],
    },
    note: (
      <>
        最近核实日期：{LAST}（JR 东日本为{JR}）。JR 东日本票价来自其<Src href={SOURCES.jrFares}>票价调整公告</Src>（2026 年 3 月 14
        日起实施）；东京Metro 票价来自 <Src href={SOURCES.metroFares}>tokyometro.jp</Src>。都营地铁另有自己的票价。
      </>
    ),
  },
  modes: {
    label: "出行方式",
    h2: "在东京出行最便宜的方式是什么？",
    intro: (
      <>
        用一张交通卡乘坐地铁和 JR 山手线：两者加起来可以到达第一次来东京会去的所有地区，单次 ¥155～¥252。相邻地区之间步行即可，无需车费，巴士
        ¥210，出租车 ¥500 起，只有在末班车之后或多人同行时才划算。
      </>
    ),
    table: {
      headers: ["出行方式", "适合情况", "成人票价"],
      rows: [
        ["推荐：地铁＋JR 山手线", "几乎所有观光行程", "IC 卡单次 ¥155～¥252；乘坐 4 次约 ¥620～¥840"],
        ["JR 东日本电车（山手线、中央线、总武线）", "新宿、涩谷、原宿、东京、上野、秋叶原、池袋之间出行", "IC ¥155（1～3 公里）、¥199（4～6 公里）、¥209（7～10 公里）"],
        ["东京Metro／都营地铁", "浅草、银座、六本木、表参道等山手线以外的地区", "东京Metro IC ¥178（1～6 公里）、¥209（7～11 公里）、¥252（12～19 公里）"],
        ["都营巴士", "电车线路到不了的短距离，想坐着出行时", "23 区内统一票价 ¥210（IC 或现金）"],
        ["出租车", "末班车之后、行李多、3～4 人同乘", "起步 1.0 公里 ¥500，之后每 232 米 ¥100；22:00～05:00 加收 20%"],
        ["步行", "相邻地区之间，例如涩谷到原宿（1.2 公里）", "免费"],
      ],
    },
    note: (
      <>
        最近核实日期：{LAST}。东京Metro 票价来自 <Src href={SOURCES.metroFares}>tokyometro.jp</Src>；都营巴士票价来自{" "}
        <Src href={SOURCES.toeiBusFares}>kotsu.metro.tokyo.jp</Src>（{BUS}核实）；出租车票价（23 区上限票价）来自
        <Src href={SOURCES.taxiFares}>东京出租车协会</Src>；JR 东日本票价来自其<Src href={SOURCES.jrFares}>票价调整公告</Src>（{JR}核实）。
      </>
    ),
    airport: (
      <>
        往返机场的交通需另外考虑，票价也不同：
        <Link href="/zh-cn/guides/transport/tokyo-airport-transfer" style={strongLink}>
          成田机场到东京交通攻略
        </Link>
        比较了成田、羽田到市区的电车、巴士和出租车；从成田该乘坐哪趟列车，请看
        <Link href="/zh-cn/guides/transport/skyliner-vs-nex" style={strongLink}>
          Skyliner 与成田特快 N&apos;EX 比较
        </Link>
        。
      </>
    ),
  },
  lines: {
    label: "线网概览",
    h2: "在东京会乘坐哪些线路？",
    intro: <>三个线网：JR 东日本、东京Metro 和都营地铁。一张交通卡三者都能用，所以线网不同只影响票价。</>,
    cards: [
      ["JR 线路（Japan Railways）", "JR 东日本运营山手线和东京其他几条主要线路。按次付费；IC 卡在所有 JR 线路都能用，东京没有只限 JR 的一日票。"],
      ["东京Metro（9 条线路）", "覆盖东京市中心的主要地铁线网，共 9 条以颜色区分的线路。可到涩谷、新宿、秋叶原、银座、六本木等大部分主要景点，可使用 IC 卡。"],
      ["都营地铁（4 条线路）", "由东京都政府运营，共浅草线、三田线、新宿线、大江户线 4 条。不属于东京Metro 线网，两者之间换乘需要分开计费。"],
    ],
    after: (
      <>
        这些不必全部记住：IC 卡在所有运营公司都能用，Google 地图会自动规划路线。刷卡通过闸机，按地图走，出站时再刷卡即可。在地下也需要移动网络才能看地图：东京Metro
        和都营的所有线路在隧道内都有手机信号，可用的上网套餐请看
        <Link href="/guides/esim/japan-esim-tokyo" hrefLang="en" style={linkStyle}>
          东京 eSIM 指南（英文）
        </Link>
        。
      </>
    ),
  },
  yamanote: {
    label: "必坐线路",
    h2: "为什么山手线是最实用的线路？",
    paras: [
      <>山手线是环绕东京市中心的绿色 JR 环线，是对游客最实用的一条线路，一圈就连接了几乎所有主要景点。</>,
      <>
        山手线的主要车站有：<strong>新宿</strong>（购物、夜生活）、<strong>涩谷</strong>（十字路口、时尚）、<strong>原宿</strong>
        （竹下通、明治神宫）、<strong>惠比寿和大崎</strong>（较安静的餐饮区）、<strong>品川</strong>（新干线换乘）、
        <strong>东京</strong>（东京站、皇居）、<strong>上野</strong>（博物馆、动物园、靠近浅草寺）、<strong>秋叶原</strong>
        （电器、动漫）和<strong>池袋</strong>（购物、阳光城）。
      </>,
      <>
        因为是环线，往哪个方向都能到，选停靠站较少的方向即可。白天每 2～4 分钟一班，深夜每 5～10 分钟一班。末班车大约在午夜前后；之后只能乘坐出租车或网约车。
      </>,
    ],
  },
  metro: {
    label: "地铁",
    h2: "东京Metro 和都营地铁有什么不同？",
    paras: [
      <>
        东京Metro 运营 9 条线路，覆盖东京市中心和东部，包括银座线（亚洲最早的地铁）、日比谷线和千代田线。都营地铁另有 4
        条线路，其中大江户线以环形连接六本木、新宿和浅草。
      </>,
      <>
        对游客来说实际的区别是：东京Metro 和都营是不同的公司，票价表也不同，较便宜的东京Metro 24 小时票不能乘坐都营线路。IC
        卡在两者都会自动计算票价。
      </>,
    ],
  },
  bus: {
    label: "巴士",
    h2: "在东京什么时候适合坐巴士？",
    para: (
      <>
        电车线路到不了的地方，或想坐着看街景时：都营巴士在 23 区内任何地方成人统一票价 <strong>¥210</strong>，可用 IC
        卡或现金。从前门上车，上车时付款，从后门下车；司机只收硬币和 ¥1,000 纸币，所以用 IC 卡更方便。巴士会遇到东京的道路拥堵，大部分观光行程坐电车更快。
      </>
    ),
    note: (
      <>
        最近核实日期：{BUS}。票价来自东京都交通局的<Src href={SOURCES.toeiBusFares}>普通票价页面</Src>；上下车和付款方式来自
        <Src href={SOURCES.toeiBusHowto}>都营巴士乘坐方法</Src>页面。
      </>
    ),
  },
  taxi: {
    label: "出租车",
    h2: "东京出租车多少钱？什么时候值得坐？",
    para: (
      <>
        东京出租车<strong>起步 1.0 公里 ¥500</strong>，之后每 232 米加 ¥100，时速低于 10 公里时每 1 分 25 秒加
        ¥100；22:00 至 05:00 加收 20%。以上是 23 区、武藏野市和三鹰市的上限票价。末班车之后、行李很多，或 3～4
        人同乘一段短途、代替 3～4 人份的电车票时，坐出租车比较合理。
      </>
    ),
    note: (
      <>
        最近核实日期：{LAST}。票价来自<Src href={SOURCES.taxiFares}>东京出租车协会票价表</Src>。
      </>
    ),
  },
  ic: {
    label: "交通卡",
    h2: "在东京出行一定要有交通卡吗？",
    para: (
      <>
        不一定，但不必在每个车站计算票价：<strong>Suica</strong> 和 <strong>PASMO</strong> 在东京可以互换使用，JR、地铁和都营巴士都能用，而且
        IC 票价更便宜（JR 最短区间 ¥155，车票 ¥160）。该买哪一张、押金和退款、手机能否绑定，请看
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={linkStyle}>
          日本交通卡 Suica 和 PASMO 攻略
        </Link>
        。非接触式 Visa 或 Mastercard 也能通过东京Metro 和都营的闸机，但不能通过 JR 东日本的闸机；各场所的答案请看
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={linkStyle}>
          日本可以用非接触式支付吗（英文）
        </Link>
        。
      </>
    ),
    cta: "在 Klook 提前购买 Suica 交通卡 →",
  },
  routes: {
    label: "主要区间",
    h2: "东京主要区间要多久、多少钱？",
    intro: (
      <>以下每段用 IC 卡都不到 ¥260：山手线的 JR 短途 ¥155～¥199，坐银座线横穿市区的浅草到涩谷 ¥252。</>
    ),
    table: {
      headers: ["出发", "到达", "线路", "所需时间", "票价（IC）"],
      rows: [
        ["涩谷", "原宿", "JR 山手线", "2 分钟", "¥155"],
        ["新宿", "涩谷", "JR 山手线", "5 分钟", "¥199"],
        ["东京", "上野", "JR 山手线", "8 分钟", "¥199"],
        ["浅草", "涩谷", "东京Metro 银座线", "约 30 分钟", "¥252"],
      ],
    },
    note: (
      <>
        各区间距离段的成人 IC 票价；纸质车票贵 ¥1～¥8。时间为一般所需时间。最近核实日期：{LAST}；票价来自上方 JR 东日本和东京Metro
        的资料。
      </>
    ),
  },
  stay: {
    heading: "住在哪里出行最方便",
    intro:
      "东京很大，酒店的位置决定你一天要在电车上花多少时间。基本原则是住在山手线车站附近，或离山手线一两站的地方：环线上的车站不用换乘就能到市内各处。最符合这个条件的是以下三个地区。",
    areas: [
      ["新宿", "山手线车站，也是中央线、小田急线、京王线的起点，东京西部大部分地方一趟车就到。"],
      ["东京站／丸之内", "山手线车站，也是东海道新干线和东北新干线的起点；如果要从市区出发一日游，这里最方便。"],
      ["上野／浅草", "上野是山手线车站，银座线从上野通到浅草，浅草寺和秋叶原都在几站之内。"],
    ],
  },
  pass: {
    label: "一日票",
    h2: "在东京买一日票划算吗？",
    para: (
      <>
        除非当天以地铁为主，否则大多不划算。通常更划算的是<strong>72 小时东京地铁通票 ¥2,000</strong>（每天
        ¥667）：东京Metro 和都营地铁不限次数乘坐，但<strong>不能乘坐 JR</strong>，包括山手线。24 小时（¥1,000）和 48 小时（¥1,500）的通票每天要坐更多次才更便宜；可乘坐
        23 区内 JR 的东京环游乘车券（Tokyo Free Kippu，¥1,720）很少比 IC 卡便宜。每种通票坐几次才划算、在哪里购买、二维码车票怎么用，请看
        <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
          东京地铁通票攻略
        </Link>
        。如果要去海边一日游，
        <Link href="/guides/attractions/enoshima-kamakura-pass" hrefLang="en" style={linkStyle}>
          江之岛镰仓周游券（英文）
        </Link>
        （新宿出发 ¥1,640）是确实划算的一日票：包含小田急往返以及前往镰仓、江之岛的江之电不限次数乘坐。
      </>
    ),
    note: (
      <>
        最近核实日期：{LAST}。成人价格。东京地铁通票来自 <Src href={SOURCES.metroPasses}>tokyometro.jp</Src>；东京都区内通票来自 JR
        东日本的<Src href={SOURCES.jrPasses}>2026 年价格表</Src>（{JR}核实）。
      </>
    ),
    cta: "在 Klook 购买东京地铁通票 →",
  },
  tips: {
    label: "实用提示",
    h2: "如何避开高峰时段和其他常见乘车错误？",
    items: [
      ["避开高峰时段", "东京的电车在早高峰（07:30～09:00）和晚高峰（17:30～19:30）非常拥挤。如果行程灵活，09:30 以后再出酒店会舒服很多。"],
      ["女性专用车厢", "东京大多数线路在高峰时段（通常是工作日 07:30～09:30）会把一到两节车厢设为女性专用，站台地面上有清楚标示。这段时间男性请乘坐其他车厢。"],
      ["保持安静", "东京的电车很安静。在车上打电话被视为不礼貌，需要通话请先下车到站台。在靠近车门的银灰色优先座附近，手机应调成静音。"],
      ["用 Google 地图规划路线", "面对复杂的东京电车线网，Google 地图是最可靠的导航工具。它会显示实时路线、换乘、票价，甚至告诉你坐哪一节车厢离出口最近。Apple 地图和 Hyperdia 也很好用。"],
    ],
  },
  faq: {
    heading: "东京交通常见问题",
    items: [
      {
        q: "东京每天交通费要多少？",
        a: "用 IC 卡坐 4 次电车的一般行程约 ¥620～¥840，坐 6 次的繁忙行程约 ¥930～¥1,250。如果 3 天以上主要坐地铁，72 小时东京地铁通票（¥2,000）每天约 ¥667，但不能乘坐 JR。",
      },
      {
        q: "在东京出行最便宜的方式是什么？",
        a: "用 Suica 或 PASMO 交通卡乘坐地铁和 JR 山手线，相邻地区之间步行。IC 票价更便宜（JR 最短区间 ¥155，车票 ¥160），同一张卡可乘坐 JR 东日本、东京Metro、都营地铁和都营巴士；巴士统一票价 ¥210，出租车（¥500 起）只有在末班车之后或 3～4 人同行时才划算。",
      },
      {
        q: "东京坐一次电车要多少钱？",
        a: "市中心大多数区间用 IC 卡 ¥155～¥209。JR 东日本从 2026 年 3 月 14 日起 1～3 公里 ¥155、4～6 公里 ¥199、7～10 公里 ¥209（纸质车票 ¥160／¥200／¥210），东京Metro 1～6 公里 ¥178、7～11 公里 ¥209。票价来自 jreast.co.jp 和 tokyometro.jp。",
      },
      {
        q: "东京出租车多少钱？",
        a: "起步 1.0 公里 ¥500，之后每 232 米 ¥100，时速低于 10 公里时每 1 分 25 秒加 ¥100。22:00 至 05:00 加收 20%。以上是东京出租车协会票价表中 23 区、武藏野市和三鹰市的上限票价。",
      },
      {
        q: "东京地铁通票是否划算？",
        a: `如果大部分坐的是地铁，通常 72 小时票更划算：72 小时 ¥2,000，而东京Metro 用 IC 卡大多是单次 ¥178～¥209。不能乘坐 JR，所以经常坐山手线的行程用 Suica 更便宜。价格来自 tokyometro.jp，${LAST}核实；坐几次才划算请看东京地铁通票攻略。`,
      },
    ],
  },
  related: [
    { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 价格 2026：10 月 1 日起新价格（7 日票 ¥53,000）" },
    { href: "/zh-cn/guides/transport/tokyo-wide-pass", title: "JR东京广域周游券 2026：价格 ¥16,000、适用范围与是否划算" },
    { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域推荐（2026）：按线路和机场比较（英文）" },
    { href: "/guides/attractions/tokyo-5-day-itinerary", title: "东京 5 天行程（2026）：每日安排（英文）" },
    { href: "/guides/transport/tokyo-airport-limousine-bus", title: "东京机场利木津巴士：成田、羽田票价 2026（英文）" },
    { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
    { href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", title: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选" },
    { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "东京出发箱根一日游（2026）：时间表、费用与行程（英文）" },
    { href: "/zh-cn/guides/transport/ic-cards-japan", title: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026" },
    { href: "/zh-cn/guides/transport/tokyo-airport-transfer", title: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较" },
    { href: "/zh-cn/guides/money/japan-travel-budget", title: "去日本旅游要多少钱？2026 日本旅游预算与每天费用" },
  ],
  banner: {
    title: "提前购买 Suica 交通卡",
    desc: "不必在东京站排队。出发前准备好 Suica，抵达后就能直接刷卡通过闸机。",
    cta: "在 Klook 查看 Suica →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoTransportationPage({ updated }: { updated: PageUpdated }) {
  return <TokyoTransportationIntl copy={copy} updated={updated} />;
}
