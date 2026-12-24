import Link from "next/link";
import EsimUnlimitedIntl, { linkStyle, type EsimUnlimitedCopy, type Figures } from "../../../../components/EsimUnlimitedIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Simplified Chinese edition of /guides/esim/japan-esim-unlimited (task jtk-20261215-TR03). Same sections,
 * tables, FAQ and partner buttons as the English page, in the same order; every price is the English page's
 * (data/esim-prices.json) and every fair-use, hotspot and network term is its 5 Dec 2026 read. Nothing
 * added, no first-hand claims. Layout: components/EsimUnlimitedIntl.tsx.
 * Title term: 日本 eSIM 无限流量 as Singapore / Malaysia search it. Speed and data volume are kept apart:
 * 无限流量 here means the data never stops, not that full speed never ends.
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const zhCn = (f: Figures): EsimUnlimitedCopy => ({
  title: "日本 eSIM 无限流量推荐 2026：每天价格与实际降速门槛",
  h1Lead: "日本 eSIM 无限流量推荐（2026）：",
  h1Sub: "每天价格与实际降速门槛",
  desc: `日本 eSIM 无限流量套餐每天 ${f.perDayRange}（Simbye 7 天 ${f.simbyeUnl}），但多数在每天用完 1～3 GB 高速流量后降速。比较降速门槛、网络与热点共享规定。`,
  crumbs: { best: "日本eSIM推荐", current: "日本 eSIM 无限流量" },
  eyebrow: (u) => `价格确认：${f.prices}，更新：${u}`,
  heroSubtitle:
    "无限流量的日本 eSIM，7 天、15 天、30 天各要多少钱，降速前每天有多少高速流量，使用哪家网络，哪些套餐可以给笔记本电脑共享网络。",
  badges: ["每天确认价格", "比较公平使用规定", `条款确认：${f.terms}`],
  verdictLead: (
    <>
      <strong>要无限流量：Simbye 无限流量</strong>，7 天 {f.simbyeUnl}（每天 {f.simbyePerDay7}；每天前 2 GB 高速，之后 1 Mbps）。需要每天
      3 GB 且热点共享不设限：Airalo 无限流量，7 天 {f.airaloUnl}。
      <strong>每天高速流量最多：Klook 日本 eSIM。长期停留或需要日本手机号码：Sakura Mobile</strong>，其 au 无限流量旅行 eSIM 在手机直接上网时没有每日上限（7 天 {f.sakuraVerdict7}）。
    </>
  ),
  answer: [
    <>
      <strong>日本 eSIM 无限流量套餐多数在每天用完 1～3 GB 高速流量后降速</strong>（各服务商条款）：eSIM Go 在 1 GB 后、Simbye 在 2 GB
      后、Airalo 在 3 GB 后，后两者降到 1 Mbps 直到第二天；Klook eSIM 每天前 10 GB 保持高速（之后 128 kbps），表示手机直接上网没有每日上限的只有
      Sakura Mobile 和 Japan Wireless（都是 au／KDDI）（条款于 {f.terms}确认）。<strong>短期旅行选大流量固定套餐可能一样或更便宜</strong>：7
      天最便宜的无限流量是 {f.vs7.unlName} {f.vs7.unl}，最便宜的 20 GB 是 {f.vs7.fix20Label} {f.vs7.fix20}，10 GB 为 {f.vs7.fix10}。无限流量的 7
      天和 15 天套餐每天 {f.perDayRange}（标价，{f.prices}确认）。
    </>,
    <>
      想要每天最多高速流量，选 <strong>Klook eSIM 无限流量（每天 10 GB，SoftBank 5G）</strong>；想要最便宜，选{" "}
      <strong>Simbye 无限流量 7 天 {f.simbyeUnl}</strong>（15 天 {f.unlimitedAt("simbye", 15)}，30 天 {f.unlimitedAt("simbye", 30)}），两者都能共享热点。
      <strong>在日本需要无限流量</strong>的情况只有每天用量超过约 1 GB 时；地图、聊天软件和社交媒体一周约 1～3 GB，所以 Simbye 10 GB 套餐{" "}
      {f.simbye10} 就够一般行程使用。本页只比较无限流量套餐；包括固定流量套餐在内的所有日本 eSIM 价格见{" "}
      <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" style={linkStyle}>日本 eSIM 价格比较</Link>，总体排名见{" "}
      <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>日本eSIM推荐</Link>，10 天行程可看{" "}
      <Link href="/guides/esim/japan-esim-10-days" style={linkStyle}>日本 eSIM 10 天（英文）</Link>，比较最便宜的无限流量套餐与 10 GB 套餐。
      <Link href="/guides/esim/simbye-japan-review" style={linkStyle}>Simbye 优惠码</Link>和套餐条款见 Simbye 日本评测（英文）。
    </>,
  ],
  ctaSimbye7: `查看 Simbye 无限流量：7 天 ${f.simbyeUnl} →`,
  ctaSimbyePerDay: `查看 Simbye 无限流量：每天 ${f.simbyePerDay7} →`,
  ctaSimbye: "查看 Simbye 无限流量 →",
  ctaKlook: "查看 Klook eSIM →",
  bookingLead: "希望上网不会中断？无限流量套餐：",
  altLinks: {
    or: "或",
    airalo: "查看 Airalo eSIM →",
    best: "按需求选日本 eSIM",
    note: `联盟链接。价格于 ${f.prices}确认。`,
  },
  simbyeOffer: {
    label: "Simbye 优惠：",
    text: "输入优惠码 {code}，所有 eSIM 套餐享 {percent}% 折扣：{plan} 标价 {list}，使用优惠码后 {price}。",
    cta: "查看 Simbye eSIM →",
  },
  src: {
    last: "最后确认",
    detail: (what) => `（${what}；价格 ${f.pricesIso}）。`,
    official: "官方页面：",
    klook: "Klook eSIM 商品页",
    labels: ["Simbye", "Ubigi Japan Unlimited", "eSIM Go（Breeze）", "Airalo 公平使用政策", "Holafly Japan", "Sakura Mobile 旅行 eSIM", `Japan Wireless eSIM 套餐（${f.jwRead}）`],
    end: "。",
  },
  truly: {
    label: "比较",
    h2: "日本有真正无限流量的 eSIM 吗？",
    intro: (
      <>
        多数套餐没有：网络不会中断，但每天用完 1 GB（eSIM Go）、2 GB（Simbye）、3 GB（Airalo）或 10 GB（Klook eSIM）的高速流量后就会降速。Sakura Mobile 的
        au（KDDI）无限流量 eSIM 和 Japan Wireless 5G 无限流量（同样是 KDDI）表示手机直接上网没有每日速度限制，Holafly 则没有公布，所以下表比较的是每天价格、每天高速流量，以及之后降到的速度。
      </>
    ),
    headers: ["套餐", "7 天", "15 天", "每天价格（7 天／15 天）", "网络", "每天高速流量", "之后", "热点共享", "购买"],
    pick: (
      <>
        推荐：Simbye 无限流量，7 天 {f.simbyeUnl}（每天 {f.simbyePerDay7}）或 15 天 {f.unlimitedAt("simbye", 15)}（每天 {f.perDayAt("simbye", 15)}），每天前 2 GB
        高速，之后 1 Mbps，可共享热点。每天超过 2 GB 的话，Klook eSIM 可保持高速到 10 GB。
      </>
    ),
    rows: {
      simbye: { name: "Simbye 无限流量：价格最低", full: "每天 2 GB", after: "1 Mbps，直到下一个 24 小时", hotspot: "可以（计入 2 GB）", network: f.network("simbye"), buyLabel: "查看 Simbye →" },
      klook: { name: "Klook eSIM 无限流量：每天高速流量最多", full: "每天 10 GB", after: "128 kbps，直到第二天", hotspot: "可以", network: "SoftBank 5G", buyLabel: "查看 Klook eSIM →", prices: ["按日期，见 Klook", "按日期，见 Klook"] },
      sakura: { name: "Sakura Mobile 无限流量：无每日上限", full: "无每日上限（“high speed: unlimited”）", after: "未公布", hotspot: "按套餐天数上限 30 GB 以下（1 天套餐 2 GB）", network: "au（KDDI）5G", buyLabel: "查看 Sakura Mobile →" },
      ubigi: { name: "Ubigi Japan Unlimited", full: "整个套餐 30 GB（15 天）、60 GB（30 天）", after: "剩余天数 2 Mbps", hotspot: "可共享流量", network: "KDDI／NTT Docomo／SoftBank", buyLabel: "Ubigi 官网 →", prices: ["—", "不在价格信息中"] },
      holafly: { name: "Holafly", full: "未公布每日门槛", after: "公平使用政策可能降速最多 1 天", hotspot: "每购买 1 天 1 GB（7 天套餐共 7 GB）", network: f.network("holafly"), buyLabel: "本站暂无购买链接，可改看 Airalo →" },
      airalo: { name: "Airalo 无限流量", full: "每天 3 GB（自激活起每 24 小时）", after: "1 Mbps，直到下一个 24 小时周期开始", hotspot: "可以，不限设备数；计入 3 GB", network: f.network("airalo"), buyLabel: "查看 Airalo →" },
      esimgo: { name: "eSIM Go 无限流量", full: "每 24 小时 1 GB", after: "降速（未标明速度），直到下一个 24 小时", hotspot: "所有套餐都可以", network: f.esimgoNetwork, buyLabel: "查看 eSIM Go →" },
      japanwireless: {
        name: "Japan Wireless eSIM 5G 无限流量：无每日上限",
        full: "无每日上限（“throttle-free in normal use”）",
        after: "用量极大时临时管理速度（公平使用）",
        hotspot: "每天 1 GB 高速（7 天共 7 GB），之后降速",
        network: "au（KDDI）5G",
        buyLabel: "查看 Japan Wireless →",
        prices: [f.jw7Usd, f.jw15Usd],
        perDay: f.jwPerDay,
      },
    },
    sources: "各服务商页面的公平使用、热点共享与网络条件",
    jwCta: `无每日上限：Japan Wireless 5G 无限流量，7 天 ${f.jw7Usd} →`,
    jwNote: (
      <>
        Japan Wireless 价格是其套餐页面标示的美元价格，于 {f.jwRead}确认（网站切换成日元时 7 天 {f.jw7Yen}）；不在每天更新的价格信息中。热点共享每天只有 1 GB
        高速，所以要给笔记本电脑共享网络，Airalo 套餐更合适。详见{" "}
        <Link href="/guides/esim/japan-wireless-esim-review" style={{ color: "var(--accent)" }}>Japan Wireless eSIM 评测（英文）</Link>。
      </>
    ),
    perDayNote: (
      <>
        每天价格是各套餐的美元标价除以天数。Sakura Mobile 一行是美元价格信息中的 au 无限流量套餐；Ubigi 没有日本 7 天无限流量套餐，也不在每天更新的价格信息中，因此不列价格。各自官网上的 Ubigi 和
        Saily 7 天、8 天价格整理在{" "}
        <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)" }}>日本 eSIM Reddit 推荐整理</Link>。
      </>
    ),
    moreNote: (
      <>
        Maya Mobile、Nomad、Jetpac、aloSIM、Mobal 等更多服务商的无限流量套餐，连同各家每天价格，见{" "}
        <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" style={{ color: "var(--accent)" }}>日本 eSIM 价格比较</Link>页面。
      </>
    ),
    linksNote: (
      <>
        价格是各服务商的美元标价，由每天重新读取的程序于 {f.prices}确认；“—”表示没有该天数的套餐。本站没有 Holafly 的链接；Holafly 的完整介绍见{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 日本评测（英文）</Link>，Sakura Mobile 的日本本地客服与语音 SIM 卡见{" "}
        <Link href="/zh-cn/guides/esim/sakura-mobile-review" style={linkStyle}>Sakura Mobile 评测</Link>。留学一个月或一个学期的学生很少需要无限流量，实际需要的流量档位与价格见{" "}
        <Link href="/guides/esim/japan-esim-students" style={linkStyle}>学生用日本 eSIM（英文）</Link>。包括固定流量套餐在内的整体比较见{" "}
        <Link href="/zh-cn/guides/esim/best-esim-japan" style={linkStyle}>日本eSIM推荐</Link>；论坛上常见的“买无限流量就好”建议是否成立，在{" "}
        <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" style={linkStyle}>日本 eSIM Reddit 推荐</Link>中检验；如果固定流量就够，{" "}
        <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>最便宜的日本 eSIM（英文）</Link>按每 GB 价格排序，并列出 1 GB、10 GB 和无限流量的价格，
        <Link href="/zh-cn/guides/esim/japan-esim-data-plans" style={linkStyle}>日本 eSIM 流量套餐指南</Link>按行程天数计算固定套餐需要多少 GB。按所有服务商的中位数比较无限流量每天价格与固定套餐每 GB
        价格，见{" "}
        <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" style={linkStyle}>日本 eSIM 价格比较</Link>。多人共用一个连接时，租用随身 WiFi 通常更便宜：各租赁公司的每日流量上限整理在{" "}
        <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" style={linkStyle}>日本随身 WiFi 无限流量</Link>。
      </>
    ),
    alsoKlookLabel: "Klook 也有：",
    alsoKlook: "根据商品页说明，Klook 自营的日本 eSIM 有无限流量套餐，每天前 10 GB 高速，之后 128 kbps。Klook 价格按日期变动，因此这里不列价格。",
  },
  price: {
    label: "价格与公平使用",
    h2: "日本无限流量 eSIM 每天多少钱？",
    paras: [
      <>
        7 天和 15 天套餐每天 {f.perDayRange}：Simbye、eSIM Go、Airalo、Holafly 和 Sakura Mobile 的日本无限流量 eSIM，7 天 {f.range(7)}，15 天 {f.range(15)}，30 天{" "}
        {f.range(30)}（{f.prices}确认），Klook 则按日期定价。一周以上每天最便宜的是 Simbye（7 天每天 {f.simbyePerDay7}，15 天 {f.perDayAt("simbye", 15)}，30 天{" "}
        {f.perDayAt("simbye", 30)}）。
      </>,
      <>
        实际能用多少，由公平使用条款决定。这些套餐的流量不会中断，但高速通常会结束：eSIM Go 每 24 小时 1 GB 后降速，Simbye 每天 2 GB 后、Airalo 每天 3 GB 后降速，后两者降到 1 Mbps；Airalo
        的一天从激活 eSIM 时起算，不是午夜。Klook eSIM 每天前 10 GB 高速后降到 128 kbps，Ubigi 则整个套餐提供 30 GB（15 天）或 60 GB（30 天），之后 2 Mbps。
      </>,
      <>
        Sakura Mobile 的 au（KDDI）无限流量 eSIM 标示“high speed: unlimited”且无每日上限；Holafly 没有公布门槛，但日本页面表示可能按公平使用政策为管理网络流量限速，最多不超过 1 天（各天数价格见{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 日本评测（英文）</Link>）。两者都限制热点共享。Airalo 也表示，除了 3 GB 规定外，当地网络在高峰时段可能管理流量。1 Mbps
        仍可使用地图、聊天软件和网页，但无法看高清视频。
      </>,
    ],
    hotspotH2: "日本无限流量 eSIM 可以网络共享（热点）吗？",
    hotspot: (
      <>
        本页所有套餐都可以，但上限不同。Airalo 不限制热点共享和设备数，但热点流量计入每天 3 GB；Klook eSIM、Simbye、eSIM Go 和 Ubigi 都允许；Holafly 和 Japan Wireless 套餐每天可用 1 GB 高速热点（7 天 7 GB）；Sakura Mobile
        按套餐天数限制热点在 30 GB 以下（1 天套餐 2 GB）。如果笔记本电脑是用来工作，{" "}
        <Link href="/guides/esim/japan-esim-business" style={linkStyle}>
          日本出差 eSIM 推荐（英文）
        </Link>{" "}
        按每天 3～4 GB 计算一个工作周，并说明日本手机号码的问题。
      </>
    ),
    vsH2: "无限流量 eSIM 和每天 3 GB，该选哪个？",
    vs: `每天不到 2 GB，Simbye 无限流量（7 天 ${f.simbyeUnl}，每天 ${f.simbyePerDay7}）已经全天高速；2～3 GB 之间，适合每天 3 GB 的套餐：Airalo 无限流量是其中之一（每天前 3 GB 高速，7 天 ${f.airaloUnl}，每天 ${f.airaloPerDay7}），Sakura Mobile 的 Docomo 每天 3 GB eSIM 7 天 ${f.sakura3Gb7}。每天超过 3 GB，只有 Klook eSIM（每天 10 GB）或无每日上限的 Sakura Mobile au 套餐能保持高速（价格于 ${f.prices}确认）。`,
    networkH2: "日本无限流量 eSIM 使用哪家网络？",
    network: `都使用日本运营商的一个或多个网络，没有自己的网络。Klook 无限流量 eSIM 使用 SoftBank 5G；Ubigi 标示 KDDI、NTT Docomo 和 SoftBank；Simbye 标示 ${f.network("simbye")}；eSIM Go 标示 ${f.esimgoNetwork}；Holafly 标示 ${f.network("holafly")}；Airalo 标示 ${f.network("airalo")}；Sakura Mobile 的无限流量套餐使用 au（KDDI）5G，每天 3 GB 套餐使用 Docomo，Japan Wireless 5G 无限流量也是 KDDI。除了 Sakura Mobile 另外的语音＋流量 eSIM 以外，全部只提供上网服务，没有日本手机号码。`,
    lastChecked: `最后确认：${f.termsIso}，依据价格表下方列出的各服务商官方页面。`,
  },
  afterLimit: {
    h2: "每天高速流量用完后会怎样？",
    intro: (
      <>
        流量不会中断，只是变慢，直到额度重置：Simbye 和 Airalo 降到 1 Mbps，Klook eSIM 降到 128 kbps，eSIM Go 降到未公布的速度，各自 24
        小时后恢复高速。7 天套餐把每日额度加起来，高速流量为 7 GB（eSIM Go）、{f.vs7.simbyeFull}（Simbye）、21 GB（Airalo）或 70 GB（Klook eSIM）。
      </>
    ),
    headers: ["套餐", "高速流量", "超出之后", "7 天的高速流量", "降速后还能做什么（服务商说法）"],
    bottom:
      "结论：超出每日额度后，在 1 Mbps（Simbye、Airalo）或 2 Mbps（Ubigi）下，按服务商条款仍可使用地图和聊天软件；Klook eSIM 的 128 kbps 约为 1 Mbps 的八分之一。每天需要 2 GB 以上高速流量，请看每日额度，而不是“无限流量”这几个字。",
    noCap: "未公布上限",
    no7Day: "没有 7 天套餐",
    notStated: "未说明",
    works: {
      airalo: "发消息、浏览简单网页、地图、较低画质的视频通话（Airalo）",
      ubigi: "聊天软件、电子邮件、地图和轻度浏览（Ubigi）",
    },
    sources: "每日高速门槛、降速后速度和各服务商说明的可用范围",
  },
  usage: {
    h3: "看视频、视频通话、远程工作一天用多少流量？",
    intro:
      "Netflix 高清看 2 小时最多 6 GB，除了 Klook eSIM 的 10 GB 以外超过所有每日额度；视频通话 2 小时约 1 GB，在 Simbye 的 2 GB 以内。以下是 Netflix 和 Sakura Mobile 公布的数字：",
    headers: ["用途", "官方数字", "每天 2 小时", "能保持高速的无限流量套餐"],
    bottom: "结论：高清视频或远程工作需要 Klook eSIM 每天 10 GB 或无每日上限的套餐；标清视频和视频通话用 Simbye 的 2 GB 即可。",
    rows: [
      { use: "Netflix 高清（HD）", figure: "每小时最多 3 GB（Netflix）", day: "最多 6 GB", fits: "除了 Klook eSIM（10 GB）都超过每日额度；或 Sakura Mobile／Japan Wireless（无每日上限）" },
      { use: "Netflix 标清（SD）", figure: "每小时最多 1 GB（Netflix）", day: "最多 2 GB", fits: "Simbye（每天 2 GB）或 Airalo（每天 3 GB）" },
      { use: "Netflix 标准画质", figure: "每小时最多 0.7 GB（Netflix）", day: "最多 1.4 GB", fits: "Simbye（每天 2 GB）" },
      { use: "视频通话", figure: "每小时约 480 MB（Sakura Mobile）", day: "约 1 GB", fits: "Simbye（每天 2 GB）；eSIM Go 的 1 GB 勉强" },
      { use: "远程工作、视频通话、YouTube（重度用户）", figure: "每天 3 GB 以上（Sakura Mobile）", day: "3 GB 以上", fits: "Klook eSIM（每天 10 GB）或 Sakura Mobile（无每日上限）" },
      { use: "笔记本电脑网络共享", figure: "没有公布每小时数字", day: "—", fits: "Airalo（不限热点共享，在每天 3 GB 内）或 Klook eSIM；Holafly 和 Japan Wireless 套餐每天热点 1 GB" },
    ],
    official: "官方页面：",
    labels: ["Netflix 帮助中心（流量用量）", "Sakura Mobile（日本旅行需要多少流量）"],
    note: "套餐栏套用上表各服务商的每日高速额度。",
  },
  need: {
    label: "实际需求",
    h2: "在日本需要无限流量吗？",
    intro: (
      <>
        只有每天用量超过约 1 GB 时才需要。低于这个用量，固定流量套餐更便宜，而且不会降速；{" "}
        <Link href="/zh-cn/guides/esim/japan-esim-data-plans" style={linkStyle}>日本 eSIM 流量套餐</Link>指南按行程天数计算需要的流量，本页只介绍无限流量套餐。
      </>
    ),
    headers: ["每天用量", "典型旅客", "需要无限流量？", "建议套餐"],
    bottom: "结论：每天超过约 1 GB 时无限流量才划算；多数观光行程用不到这么多。",
    rows: [
      { dailyUse: "低于 0.5 GB", who: "地图、乘车、聊天软件、几张照片", verdict: "不需要", buy: "5～10 GB 固定套餐" },
      { dailyUse: "0.5～1 GB", who: "再加上社交媒体和每天上传照片", verdict: "通常不需要", buy: "10～20 GB 固定套餐" },
      { dailyUse: "1～2 GB", who: "每天 1 小时高清视频或长时间视频通话", verdict: "需要", buy: "Simbye 无限流量（每天前 2 GB 高速）" },
      { dailyUse: "2～3 GB", who: "笔记本电脑用热点、远程工作", verdict: "需要", buy: "Airalo 无限流量（每天 3 GB，热点共享不设限）" },
      { dailyUse: "超过 3 GB", who: "用手机长时间看视频", verdict: "需要", buy: "Klook eSIM（每天前 10 GB 高速）或 Sakura Mobile（手机直接上网无每日上限）" },
    ],
    sources: "每天高速流量门槛与热点共享规定；每天用量按下方活动表估算",
    activityIntro: "常见活动每天、每周的用量（大约）：",
    activityHeaders: ["活动", "每天", "每周"],
    activities: ["Google 地图导航", "聊天软件（WhatsApp／LINE）", "浏览社交媒体", "Instagram／上传照片", "视频通话（每天 30 分钟）", "在线视频（每天 1 小时）"],
    after: (
      <>
        普通游客（地图＋聊天软件＋社交媒体）<strong>每周用 1～3 GB</strong>。Simbye 10 GB 套餐 {f.simbye10} 就能满足大多数人。只有每天看在线视频、进行几个小时的视频通话，或用笔记本电脑共享热点工作时，无限流量才有意义。
      </>
    ),
  },
  picks: {
    label: "推荐排名",
    h2: "日本无限流量 eSIM 排名",
    bestFor: "适合：",
    pros: "优点",
    cons: "缺点",
    items: {
      simbye: {
        name: "Simbye 无限流量",
        badge: "已确认的无限流量最低价",
        summary: `7 天以上无限流量标价最低：一周 ${f.simbyeUnl}，30 天 ${f.simbyeUnl30}（${f.prices}确认），每天前 2 GB 高速，之后 1 Mbps。使用 ${f.network("simbye")} 网络，可共享热点。除非你经常每天超过 2 GB，否则这是首选。`,
        bestFor: "多数搜索无限流量的人：流量不会中断，很少每天超过 2 GB",
        pros: ["7 天以上无限流量标价最低", "可共享热点", "7、15、30 天套餐"],
        cons: ["每天前 2 GB 高速，之后 1 Mbps", "无限流量套餐不能追加流量", "只提供上网服务：没有日本手机号码，不能通话"],
        cta: "查看 Simbye 无限流量 →",
      },
      klook: {
        name: "Klook eSIM 无限流量",
        badge: "每天高速流量最多",
        summary: `Klook 自营的日本 eSIM 销售 1～30 天无限流量套餐，每天前 10 GB 高速，之后 128 kbps 直到第二天，使用 SoftBank 5G（Klook 商品页，${f.terms}确认）。在公布了每日高速流量的套餐中最多，也可共享热点。Klook 按日期和套餐天数定价，因此这里不列价格。`,
        bestFor: "每天大量使用（视频、上传、热点），而且本来就在 Klook 购买门票或交通票",
        pros: ["每天前 10 GB 高速", "可共享热点", "1～30 天套餐，在 Klook 一次结算"],
        cons: ["每天 10 GB 后 128 kbps", "价格按日期变动", "只提供上网服务：没有日本手机号码"],
        cta: "查看 Klook eSIM →",
      },
      airalo: {
        name: "Airalo 无限流量",
        badge: "热点共享不设限",
        summary: `7 天 ${f.airaloUnl} 起（${f.prices}确认）。每天前 3 GB 高速，之后 1 Mbps 直到下一个 24 小时周期开始，Airalo 表示热点共享和设备数都没有限制。比 Simbye 和 eSIM Go 贵，但有 App 和在线客服。`,
        bestFor: "30 天以内的行程，需要给笔记本电脑共享网络，并希望随时能联系客服",
        pros: ["每天前 3 GB 高速", "未标明热点共享上限", "App 与 24 小时在线客服"],
        cons: ["一周套餐比 Simbye 和 eSIM Go 贵", "每天 3 GB 后 1 Mbps", "只提供上网服务：不能通话、收发短信"],
        cta: "查看 Airalo 无限流量 →",
      },
      esimgo: {
        name: "eSIM Go 无限流量",
        badge: "1 天起就有无限流量",
        summary: `7 天 ${f.esimgoUnl} 起（${f.prices}确认）。根据其日本页面（${f.terms}确认），无限流量套餐每 24 小时前 1 GB 高速，之后降速直到下一个 24 小时，使用 KDDI 和 NTT Docomo。所有套餐都可共享热点，而且有 Simbye 没有的 1 天无限流量套餐。`,
        bestFor: "1～5 天的短途旅行，希望网络不中断，且每天用量低于 1 GB",
        pros: ["1 天起就有无限流量", "所有套餐都可共享热点", "本页 7 天无限流量价格第二低"],
        cons: ["每天只有 1 GB 高速", "最长的无限流量套餐只有 15 天", "只提供上网服务：没有日本手机号码，不能通话"],
        cta: "查看 eSIM Go 无限流量 →",
      },
      holafly: {
        name: "Holafly",
        badge: "无每日门槛",
        summary: `最知名的日本无限流量 eSIM，手机直接上网没有公布每日门槛（公平使用政策可能降速最多 1 天），但热点共享每天上限 1 GB。使用 ${f.network("holafly")}，从短途 ${f.holaflyFrom} 到一个月 ${f.holafly30}（${f.prices}确认）。排在这里是因为比 Simbye 和 eSIM Go 贵，本站也没有它的链接。`,
        bestFor: "只用手机大量上网，不给笔记本电脑共享网络",
        pros: ["手机直接上网无每日门槛", "1～30 天套餐", "出发前购买，二维码即时发送"],
        cons: ["热点共享为每购买 1 天 1 GB", "比 Simbye 和 eSIM Go 贵", "只提供上网服务：不能语音通话"],
        cta: "查看 Airalo 无限流量 →",
        note: "无法通过本站链接购买 Holafly，建议改用 Airalo。",
      },
      sakura: {
        name: "Sakura Mobile",
        badge: "日本本地客服",
        summary: `Sakura Mobile 的无限流量旅行 eSIM 使用 au/KDDI，手机直接上网无每日上限，热点共享按套餐天数上限 30 GB 以下，价格从 ${f.sakuraUnl} 到 ${f.sakuraUnl30}（官网含税价 7 天 ¥5,775，30 天 ¥14,575），长期停留另有 Docomo 每天 3 GB 套餐。这是日本本地的选择：有英语电话客服，也有带语音选项的实体 SIM 卡套餐，适合需要拨打日本本地电话的旅客。`,
        bestFor: "长期停留的旅客，以及需要日本本地英语客服或语音通话 SIM 卡的人",
        pros: ["日本本地英语客服", "无限流量（au/KDDI）或每天 3 GB（Docomo）eSIM 套餐", "有语音通话 SIM 卡套餐", "3 天到 30 天以上的套餐"],
        cons: ["本页最贵的无限流量套餐", "热点共享上限按套餐天数而定", "初次设置稍微费时"],
        cta: "查看 Sakura Mobile 无限流量 →",
      },
    },
  },
  compare: {
    label: "综合对比",
    h2: "无限流量 vs 大流量固定套餐：完整比较",
    headers: ["项目", "Holafly", "Simbye 无限流量", "Sakura Mobile", "Airalo 10 GB"],
    rows: [
      { feature: "流量", holafly: "无限流量", simbye: "无限流量", sakura: "无限流量或每天 3 GB", airalo: "10 GB（固定套餐）" },
      { feature: "降速", holafly: "公平使用政策，最多 1 天；热点每天 1 GB", simbye: "每天前 2 GB 高速，之后 1 Mbps", sakura: "未标明每日速度上限；热点按套餐", airalo: "用完流量即停止" },
      { feature: "网络", holafly: f.network("holafly"), simbye: f.network("simbye"), sakura: f.network("sakura"), airalo: f.network("airalo") },
      { feature: "语音通话", holafly: "✗", simbye: "✗", sakura: "仅 SIM 卡套餐", airalo: "✗" },
      { feature: "最短天数", holafly: "1 天", simbye: "7 天", sakura: "3 天", airalo: "3 天" },
      { feature: "最低价格", holafly: f.holaflyFrom, simbye: f.simbyeUnl, sakura: f.sakuraUnl, airalo: f.airaloFrom },
      { feature: "英语客服", holafly: "24 小时在线客服", simbye: "在线客服与电子邮件", sakura: "电子邮件（日本）", airalo: "在线客服／App" },
    ],
    sources: "各服务商页面的降速、网络与最短天数条件",
  },
  cost: {
    label: "费用计算",
    h2: "无限流量还是 20 GB：7 天哪个更便宜？",
    intro: `7 天最便宜的无限流量是 ${f.vs7.unlName} ${f.vs7.unl}，最便宜的 20 GB 是 ${f.vs7.fix20Label} ${f.vs7.fix20}，10 GB 为 ${f.vs7.fix10}。无限流量一周有 ${f.vs7.simbyeFull} 高速流量（每天 2 GB），之后也不会断；20 GB 套餐在用完 20 GB 前都是高速。30 天的话，最便宜的无限流量是 ${f.vs7.unl30}（${f.vs7.unl30Name}），20 GB 为 ${f.vs7.fix20_30}。3～30 天比较：`,
    headers: ["行程天数", "最便宜的无限流量", "每天价格", "覆盖整个行程的最便宜 10 GB 以上", "覆盖整个行程的最便宜 20 GB 以上"],
    bottom: "结论：3～7 天时，最便宜的无限流量和 10～20 GB 套餐价格差不多；10 天以上，只要每天用量低于约 1 GB，10～20 GB 套餐只要无限流量的一小部分费用。",
    sources: "Simbye、eSIM Go、Airalo、Holafly 和 Sakura Mobile 的标价，每天重新确认",
    simbyeCta: "查看 Simbye：无限流量或 10 GB →",
    ruleIntro: "在无限流量和固定流量套餐之间选择时，可按以下原则判断：",
    ruleHeaders: ["预计用量", "更好的选择", "原因"],
    rules: [
      { usage: "5 GB 以下", rec: "Simbye、eSIM Go 或 Airalo", reason: "比任何无限流量套餐都便宜得多" },
      { usage: "5～10 GB", rec: `Simbye 10 GB（${f.usdAtLeast("simbye", 10)}）、eSIM Go 10 GB（${f.usdAtLeast("esimgo", 10)}）或 Airalo 10 GB（${f.usdAtLeast("airalo", 10)}）`, reason: "对普通游客来说价格与流量比例最好" },
      { usage: "10～15 GB", rec: `Simbye 20 GB（${f.usdAtLeast("simbye", 20)}）或 Simbye 无限流量（7 天 ${f.simbyeUnl}）`, reason: "超过一周时，更大的固定套餐通常更便宜" },
      { usage: "15 GB 以上", rec: "按每日高速流量门槛挑选无限流量套餐", reason: "每天 2～3 GB 高速就够用；超过的话选 Klook eSIM（每天 10 GB）或手机直接上网没有公布每日上限的 Sakura Mobile" },
    ],
    ruleSources: "每日门槛；套餐价格来自每天更新的价格信息",
    after: `10 GB 是分界点。低于 10 GB，固定套餐便宜得多；高于 10 GB，多花钱之前请先比较更大的固定套餐和 Simbye 无限流量 ${f.simbyeUnl}。`,
  },
  holafly: {
    label: "实际情况",
    h2: "Holafly 在日本真的是无限流量吗？",
    paras: [
      <>
        手机直接上网大致是：没有公布每日门槛，但日本页面表示公平使用政策可能限速，最多不超过 1 天。热点共享则不是：热点共享限制为每购买 1 天 1 GB（7 天套餐共 7 GB，Holafly 日本页面，2026 年 11 月 22 日），所以不适合用手机热点给笔记本电脑上网（{f.terms}确认）。
      </>,
      <>
        网络方面要注意：Holafly 在日本标示的是 {f.network("holafly")}，不是 Docomo。两者在城市、旅游区和主要铁路沿线信号都很好，乡村地区则是 Docomo 覆盖更广。在热门旅游地（东京、京都、大阪、广岛、北海道各城市），实际上没有差别。
      </>,
      <>
        <strong>速度取决于所用的网络，而不是品牌。</strong>Sakura Mobile 的无限流量套餐使用 au（KDDI）5G，Simbye 和 eSIM Go 则会连接当时信号最强的运营商。
      </>,
      <>
        如果你无法预估手机用量，也不共享热点，Holafly 适合你。本站没有它的链接，因此我们推荐的替代方案是 Airalo 无限流量。一般观光用途并不需要。各天数价格、网络以及与 Klook eSIM、Simbye 的比较见{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 日本评测（英文）</Link>。
      </>,
    ],
  },
  who: {
    label: "谁需要",
    h2: "谁该买日本无限流量 eSIM",
    items: [
      { title: "每天看在线视频的人", desc: "每天看 Netflix 或 YouTube 1 小时以上。Netflix 标示高清每小时最多 3 GB，每天 2 小时最多 6 GB，除了 Klook eSIM 的 10 GB 以外超过所有每日额度。" },
      { title: "需要视频会议的远程工作者", desc: "每天开几个小时的 Zoom 或 Teams 会议。Sakura Mobile 估计视频通话每小时约 480 MB，远程工作每天 3 GB 以上。" },
      { title: "每天上传内容的创作者", desc: "每天上传照片、Reels 或视频。上传速度和下载一样重要，Docomo 和 SoftBank 的 LTE 都有稳定的上传速度。" },
    ],
  },
  extra: (
    <>
      大多数行程根本不需要无限流量。两周通常 10 GB 就够，
      <Link href="/guides/esim/japan-esim-2-weeks" style={linkStyle}>日本 eSIM 2 周（英文）</Link>计算 14 天需要多少 GB。全家出行时，一部手机的热点可以给孩子的设备使用：共享流量与每人一张 eSIM 的比较，见{" "}
      <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>家庭用日本 eSIM（英文）</Link>。
    </>
  ),
  students: (
    <>
      如果是留学而不是旅行，{" "}
      <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--red)", fontWeight: 600 }}>学生用日本 eSIM（1～3 个月，英文）</Link>指南比较月付套餐与无限流量套餐。
    </>
  ),
  faq: {
    items: [
      {
        q: "日本有真正无限流量的 eSIM 吗？",
        a: `多数套餐没有：流量不会中断，但高速会结束。eSIM Go 每 24 小时 1 GB 后降速，Simbye 每天 2 GB 后（之后 1 Mbps），Airalo 每天 3 GB 后（1 Mbps），Klook eSIM 每天 10 GB 后（128 kbps），Ubigi 则在 15 天 30 GB 或 30 天 60 GB 后（2 Mbps）。手机直接上网方面，表示没有每日上限的是 Sakura Mobile 的 au（KDDI）无限流量 eSIM 和 Japan Wireless 5G 无限流量（KDDI，“throttle-free in normal use”）；Holafly 没有公布上限，但表示公平使用政策可能降速最多 1 天。三者都限制热点流量。条款于 ${f.terms}在各服务商官方页面确认。`,
      },
      {
        q: "每天高速流量用完后会怎样？",
        a: `流量会以较低速度继续使用，直到额度重置：Simbye 和 Airalo 为 1 Mbps，Klook eSIM 为 128 kbps，eSIM Go 为未公布的降速，各自 24 小时后恢复高速（Airalo 从开通 eSIM 的时间起算，不是午夜）。Ubigi 的额度按整个套餐计算，所以之后在套餐剩余期间保持 2 Mbps。Airalo 表示 1 Mbps 下仍可发消息、浏览简单网页、使用地图和较低画质的视频通话（${f.terms}确认）。`,
      },
      {
        q: "无限流量还是 20 GB：7 天哪个更便宜？",
        a: `7 天最便宜的无限流量是 ${f.vs7.unlName} ${f.vs7.unl}，最便宜的 20 GB 是 ${f.vs7.fix20Label} ${f.vs7.fix20}，10 GB 为 ${f.vs7.fix10}。Simbye 无限流量每天前 2 GB 高速（一周 ${f.vs7.simbyeFull}），之后 1 Mbps；20 GB 套餐在用完 20 GB 前都是高速。30 天的话，最便宜的无限流量 ${f.vs7.unl30}，20 GB ${f.vs7.fix20_30}（标价于 ${f.prices}确认）。`,
      },
      {
        q: "日本无限流量 eSIM 可以网络共享（热点）吗？",
        a: `可以，本页比较的所有套餐都可以，但上限不同。Airalo 表示热点共享和设备数没有限制，但热点流量计入每天 3 GB 高速流量；Klook eSIM、Simbye、eSIM Go 和 Ubigi 都允许；Holafly 和 Japan Wireless 套餐每天可用 1 GB 高速热点；Sakura Mobile 按套餐天数限制热点在 30 GB 以下。要给笔记本电脑共享网络，Klook eSIM（每天 10 GB）或 Airalo 是更稳妥的选择（${f.terms}确认）。`,
      },
      {
        q: "日本无限流量 eSIM 使用哪家网络？",
        a: "使用日本运营商的网络，按服务商而不同。Klook 无限流量 eSIM 使用 SoftBank 5G，Sakura Mobile 和 Japan Wireless 使用 au（KDDI）5G，Holafly 使用 KDDI 和 SoftBank，Airalo 使用 SoftBank，eSIM Go 使用 KDDI 和 NTT Docomo，Simbye 和 Ubigi 标示 KDDI、NTT Docomo 和 SoftBank（Simbye 另有 Rakuten Mobile）。全部都能在东京、京都、大阪和主要铁路沿线使用；乡村地区 Docomo 覆盖最广。",
      },
    ],
  },
  related: [
    { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM" },
    { href: "/guides/esim/holafly-japan-review", title: "Holafly 日本 eSIM 评测 2026：每天价格与网络（英文）" },
    { href: "/guides/esim/cheapest-esim-japan", title: "最便宜的日本 eSIM 2026：平价推荐（英文）" },
    { href: "/zh-cn/guides/esim/sakura-mobile-review", title: "Sakura Mobile 日本 eSIM 评测 2026：eSIM 与 SIM 卡价格、是否可靠" },
  ],
  banner: {
    title: "比较所有日本 eSIM",
    desc: "在完整比较指南中，查看 Simbye、Holafly、Airalo、eSIM Go 和 Sakura Mobile 的价格、速度与功能。",
    cta: "查看完整 eSIM 比较 →",
  },
  productDesc: "日本无限流量 eSIM：每天前 2 GB 高速，之后 1 Mbps，有 7、15、30 天套餐。",
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-cn/guides/esim/japan-esim-unlimited") } });

export default function ZhCnJapanEsimUnlimitedPage({ updated }: { updated: PageUpdated }) {
  return <EsimUnlimitedIntl locale="zh-cn" makeCopy={zhCn} updated={updated} />;
}
