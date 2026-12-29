import Link from "next/link";
import tools from "../../../../styles/Tools.module.css";
import EsimDataPlansIntl, { EnLink, type DataPlansCopy, type Values } from "../../../../components/EsimDataPlansIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Simplified Chinese edition of /guides/esim/japan-esim-data-plans (task jtk-20261225-TR02). Same sections,
 * tables, FAQ and partner buttons as the English page, in the same order; every price is the English page's
 * (data/esim-prices.json) and every term is its read (speed caps and start rules 29 Oct 2026, tethering and
 * phone-number clauses 22 Oct 2026, Simbye 5 Nov 2026, Klook listing 6 Nov 2026, usage figures and Sakura
 * Mobile monthly prices 9 Dec 2026). Nothing added, no first-hand claims. Layout: components/EsimDataPlansIntl.tsx.
 * Title terms: 日本 eSIM / 流量套餐 / 对比 / 推荐 (roamless zh, nomadesim zh-hans on 24 Dec 2026).
 * Klook ad id: spare list empty on 24 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = "（英文）";

const zhCn = (v: Values): DataPlansCopy => ({
  title: "日本 eSIM 流量套餐对比推荐 2026：1GB 到无限流量",
  h1: "日本 eSIM 流量套餐对比推荐 2026：从 1GB 到无限流量，该选哪种",
  desc: "日本 eSIM 流量套餐对比推荐：每天约 1 GB，3 天 3 GB、一周 7 GB、两周 14 GB；看视频或共享热点选无限流量，另比较日本手机号码与月租。",
  crumbs: { best: "日本eSIM推荐", current: "日本 eSIM 流量套餐对比" },
  eyebrow: `价格确认：${v.checked}`,
  heroSubtitle:
    "3 天、7 天、14 天的行程各需要多少 GB，什么情况下值得买无限流量，以及该选仅限上网、带日本手机号码还是月租套餐。",
  liveBadge: "每天确认价格",
  badges: ["1 GB 到无限流量", "仅限上网、手机号码或月租", "按使用方式选套餐"],
  shortAnswer: {
    label: "简短回答",
    text: `每天买约 1 GB（3 天 3 GB、一周 7 GB、两周 14 GB），选仅限上网的套餐；只有看视频、共享热点或远程办公时才选无限流量。${
      v.s10 ? `Simbye ${v.s10.name} 为 ${v.s10.price}，使用优惠码 ${v.code} 后为 ${v.s10.discounted}` : "Simbye 是本页比较的服务商中标价最低的"
    }（${v.checked}确认）。`,
    simbyeCta: `查看 Simbye eSIM${v.simbyeFrom ? `：${v.simbyeFrom} 起` : ""} →`,
    or: "或",
    klookCta: "查看 Klook eSIM 价格 →",
    airaloCta: "查看 Airalo eSIM →",
  },
  answer: [
    <>
      日本 eSIM 上网套餐按<strong>每天约 1 GB</strong>计算即可：3 天行程 <strong>3 GB</strong>，7 天 <strong>7 GB</strong>，14 天 <strong>14 GB</strong>；如果要看视频或给笔记本电脑共享网络，选<strong>无限流量</strong>套餐（Sakura Mobile 自己的指南把这种大用量定为每天 3 GB 以上）。<strong>仅限上网</strong>的 eSIM 只能上网，没有日本手机号码；<strong>带手机号码</strong>的 eSIM（Sakura Mobile 语音+数据）要在日本当面完成身份验证后，才能打电话和收发短信；<strong>月租</strong>套餐是面向居民的合约，每月 ¥2,728 起，另加开通费 {v.activation}。一个月以内的行程，用不需签约的 30 天旅行套餐就够了。
    </>,
    <>
      <strong>不想自己算的话：</strong>10 天以内的行程买 10 GB，一个月买 30 GB，都选有效期 30 天的仅限上网套餐。按每天 1 GB 计算，够用 10 天的最便宜套餐是 <strong>{v.tenPick}</strong>，一个月是 <strong>{v.monthPick}</strong>（{v.checked}确认）。本页帮你选套餐类型和容量；各套餐今天的价格见{" "}
      <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
        日本 eSIM 价格比较
      </Link>
      ，各容量的最低价格见 <EnLink href="/guides/esim/cheapest-esim-japan">最便宜的日本 eSIM{EN}</EnLink>排名。
    </>,
  ],
  alsoKlookLabel: "Klook 也有：",
  klookCta: "查看 Klook eSIM 价格 →",
  klookWhy: {
    answer:
      "Klook 有自己的日本 eSIM，容量从 500 MB 到 50 GB，另有无限流量选项，可以按同样的容量来选。如果这次行程的门票和交通已经放进 Klook 购物车，可以一起结账。它的商品页面在选择天数和容量前只显示最低价格，没有写明套餐名称，所以本页没有把它列入排名。",
    comparison:
      "Klook 自己的日本 eSIM 是这张比较表的最后一行，除价格外各项都已列出：按天计算的套餐使用 SoftBank 5G，总量套餐使用 IIJ（Docomo）4G LTE，可以共享热点，仅限上网，容量 500 MB 到 50 GB，另有每天前 10 GB 高速、之后 128 kbps 的无限流量套餐。当前价格请在商品页面查看。",
    timing:
      "买得比较晚？Klook 日本 eSIM 以二维码凭证发送，所以可以在其他预订都完成后再买，到机场再扫码。商品页面没有写明有效期从何时开始，安装前请先查看所选套餐的说明。",
  },
  answerNote: `价格由每天重新确认的程序于 ${v.checked}从各服务商网站确认。公平使用门槛、限速与有效期起算规则于 ${v.specs}确认，热点共享与手机号码条款于 ${v.specsAt}确认，Klook 的各行来自 ${v.klookDate}的商品页面信息。Klook 价格随日期变动，请在商品页面查看你的日期。`,
  perDay: {
    label: "每天用量",
    h2: "在日本需要多少流量？",
    lead: (
      <>
        <strong>每天约 1 GB</strong>，所以 <strong>3 天 3 GB</strong>、<strong>一周 7 GB</strong>、<strong>两周 14 GB</strong>；下表第一行是 10 天行程的答案。
      </>
    ),
    detail: (
      <>
        具体来说：手机只用地图、聊天软件和上传几张照片，<strong>每天 0.5 GB</strong>；加上视频通话和少量在线视频，<strong>每天 1 GB</strong>；在电车上看一些视频，<strong>每天 1.5 GB</strong>。给笔记本电脑共享网络或远程办公需要更多，每天 2～3 GB 或无限流量，见下一张表。用行程天数相乘，再买大一档的容量。
      </>
    ),
    headers: ["行程天数", "少量：每天 0.5 GB", "一般：每天 1 GB", "大量：每天 1.5 GB", "每天 1 GB 够用的最便宜套餐"],
    answerRow: ["答案：10 天", "5 GB", "10 GB（推荐）", "15 GB"],
    note: (
      <>
        GB 各列是按上述每天用量计算的结果，不是服务商的数据。套餐列是按每天 1 GB 能用完整个行程、正在销售的最便宜套餐，价格于 {v.checked}确认；Holafly 没有列入，因为本站没有它的购买链接；有每日上限的套餐按“上限 × 行程天数”计算，而不是标示的总量。一周行程可看 <EnLink href="/guides/esim/japan-esim-7-days">日本 eSIM 7 天{EN}</EnLink>，比较所有能用满一周的套餐价格。两周行程可看{" "}
        <EnLink href="/guides/esim/japan-esim-2-weeks">日本 eSIM 2 周：最便宜的 14 天套餐{EN} →</EnLink>
      </>
    ),
    last: "最后确认：",
    source: "来源：",
    sourceSuffix: "官方价格页面",
    end: "。",
  },
  byUse: {
    label: "怎么选",
    h2: "按手机使用方式，该选哪种日本 eSIM 上网套餐？",
    lead: (
      <>
        <strong>有效期 30 天、10～20 GB 的仅限上网固定套餐</strong>适合大多数两周以内的行程；只有视频、共享热点或远程办公让你每天超过约 2 GB 时，才改选<strong>无限流量</strong>。
      </>
    ),
    headers: ["使用方式", "每天 GB", "7 天", "14 天", "该买的套餐类型"],
    answerPrefix: "答案：",
    rows: [
      { use: "地图、聊天软件、社交媒体、偶尔视频通话", gb: "约 1 GB", week: "7 GB", fortnight: "14 GB", pick: "仅限上网固定套餐，10～20 GB／30 天" },
      { use: "只用地图和聊天软件", gb: "0.5 GB", week: "3.5 GB", fortnight: "7 GB", pick: "仅限上网固定套餐，5～10 GB" },
      {
        use: "看视频：每天一两个小时 YouTube 或 Netflix",
        gb: "1.5～3 GB（高清每小时最多 3 GB）",
        week: "10～21 GB",
        fortnight: "20～42 GB",
        pick: "无限流量，或 20 GB 以上固定套餐；视频设为标准画质",
      },
      { use: "给笔记本电脑或另一部手机共享网络", gb: "2～3 GB 以上", week: "14～21 GB 以上", fortnight: "28～42 GB 以上", pick: "允许热点共享的无限流量，注意热点上限" },
      {
        use: "远程办公：每天视频会议加笔记本电脑共享网络",
        gb: "3 GB 以上",
        week: "21 GB 以上",
        fortnight: "42 GB 以上",
        pick: "无限流量；在日本住几个月的话，选每月 30 GB 以上的月租套餐",
      },
    ],
    note:
      "Sakura Mobile 自己的上网指南按每天 1～3 GB 规划，视频通话约每小时 480 MB、YouTube 约 500 MB、社交媒体约 360 MB；Netflix 标示标准画质每小时最多 0.7 GB，高清最多 3 GB。每天 GB 列是把这些数据套用到各用途的一般一天，套餐类型是本页的建议。热点上限因服务商而异，见下方比较表。",
    sources: "来源：",
    labels: ["Sakura Mobile 上网指南", "Netflix 帮助中心"],
  },
  picks: {
    simbyeLead: "仅限上网固定或无限流量：",
    simbye: `Simbye，${v.simbyeFixedRange} 套餐与 ${v.simbyeUnlimitedDays} 天无限流量套餐，可共享热点，使用优惠码 ${v.code} 享 ${v.percent}% 折扣。`,
    simbyeCta: "查看 Simbye 套餐 →",
    klookLead: "和 Klook 预订一起结账：",
    klook: "Klook 日本 eSIM，500 MB 到 50 GB，或每天前 10 GB 高速的无限流量。",
    sakuraLead: "日本手机号码或月租套餐：",
    sakura: "Sakura Mobile，语音+数据 eSIM，以及每月 ¥2,728 起的居民月租套餐。",
    sakuraCta: "查看 Sakura Mobile →",
  },
  enough: {
    label: "常见疑问",
    h2: "在日本每天 1GB 够用吗？",
    paras: [
      <>
        对几乎所有游客来说够用。Sakura Mobile 标示 Google 地图导航约每小时 4 MB、浏览网页约 60 MB、社交媒体约每小时 360 MB，所以导航、浏览网页和社交媒体各用一小时，加起来还不到 0.5 GB。
      </>,
      <>
        以下三种情况就不够了：在新干线上看在线视频、为了工作给笔记本电脑共享网络、每天晚上上传原图照片和视频。只要有一项，就需要每天 2～3 GB 或无限流量套餐；光是视频通话就约每小时 480 MB。每天 1 GB 的套餐<em>不包含</em>日本手机号码，也不代表有热点额度，这两点在下文另行说明。
      </>,
    ],
    headers: ["活动", "用量", "来源"],
    answerRow: ["答案：一般的观光日", "不到 1 GB", "地图、聊天软件、一小时社交媒体"],
    rows: [
      { activity: "Google 地图导航", perHour: "约每小时 4 MB", source: "Sakura Mobile" },
      { activity: "浏览网页", perHour: "约每小时 60 MB", source: "Sakura Mobile" },
      { activity: "社交媒体", perHour: "约每小时 360 MB", source: "Sakura Mobile" },
      { activity: "视频通话", perHour: "约每小时 480 MB", source: "Sakura Mobile" },
      { activity: "YouTube", perHour: "约每小时 500 MB", source: "Sakura Mobile" },
      { activity: "Netflix 标准画质", perHour: "每小时最多 0.7 GB", source: "Netflix" },
      { activity: "Netflix 高清", perHour: "每小时最多 3 GB", source: "Netflix" },
    ],
    note:
      "以上是 Sakura Mobile 和 Netflix 公布的每小时估算，不是在特定机型上测得的数据；你的实际用量会随视频画质，以及照片是否用移动数据备份而不同。",
  },
  compare: {
    label: "比较",
    h2: "日本 eSIM 上网套餐对比：容量、有效期、网络与限制",
    lead:
      "价格在每天重新确认的价格比较页面上。这张表列出价格信息里没有、而在两个套餐价格相同时决定选择的六项：各服务商实际提供的容量、有效期、使用哪家日本运营商的网络、超过门槛后会怎样、能否共享热点，以及是否附带日本手机号码。",
    headers: ["服务商", "提供容量", "有效期", "网络", "限速", "热点共享", "日本手机号码"],
    klookName: "Klook 日本 eSIM",
    noPrice: "未列价格，见下方说明",
    klookValidity: "所查看的商品信息中未写明",
    klookNetwork: "SoftBank 5G（按天套餐）／IIJ（Docomo）4G LTE（总量套餐）",
    specs: {
      simbye: {
        data: "1～50 GB，另有无限流量",
        tethering: "可以，所有日本套餐",
        phone: "没有，仅限上网",
        speed: "无限流量套餐：Simbye 价格信息标示“每天前 2 GB 高速，之后以 1 Mbps 无限使用”。价格信息中固定容量套餐没有限速。",
        starts: "“套餐从 eSIM 在目的地首次连接网络时才开始计算。”",
        install: "可以，其日本页面建议出发前用 Wi-Fi 安装",
      },
      airalo: {
        data: "1～100 GB，另有无限流量",
        tethering: "可以，不另收费",
        phone: "没有，仅限上网",
        speed: "固定容量套餐在用完前都是高速。无限流量每天前 3 GB 高速，之后“当天剩余时间”为 1 Mbps，从开通时起每 24 小时重置。",
        starts: "“eSIM 套餐的有效期在以下任一情况发生时开始：在覆盖范围内连接到支持的网络时，或安装 eSIM 时。”适用哪一种写在该套餐的有效期政策中。",
        install: "大多数套餐可以在出发前安装，请先查看该套餐的有效期政策",
      },
      esimgo: {
        data: "1～20 GB，另有无限流量",
        tethering: "可以，视设备而定",
        phone: "没有，仅限上网",
        speed: "固定容量套餐不限速。Premium Unlimited 在 5 天 30 GB、10 天 60 GB 或 15 天 90 GB 内保持高速，之后“速度会降低（但仍可流畅播放 720p 视频）”。",
        starts: "“套餐有效期从在日本首次使用数据时开始，而不是购买时。”",
        install: "“出发前安装。”",
      },
      sakura: {
        data: "9～90 GB，另有无限流量",
        tethering: "可以，额度按套餐天数而定",
        phone: "仅语音+数据套餐",
        speed: "每天 3 GB 的套餐“每天使用 3 GB 后速度限制为 200 Kbps”。无限流量套餐在手机上直接使用不限量，所查看的页面没有公布手机上的门槛。",
        starts: "无限流量仅限上网：“抵达日本后开始计算使用期间”。每天 3 GB 套餐：“安装 eSIM 后开始计算使用期间”。语音+数据：抵达并当面完成身份验证后。",
        install: "每天 3 GB 套餐请抵达后再安装，出发前安装会开始计算期间",
      },
      klook: {
        data: "500 MB～50 GB，另有按天与无限流量套餐（无限流量：每天前 10 GB 高速，之后 128 kbps）",
        tethering: "可以",
        phone: "没有，仅限上网",
        speed: "按商品页面，无限流量套餐每天前 10 GB 高速，之后 128 kbps。",
        starts: "以二维码凭证提供（“eSIM Japan | Softbank 5G / IIJ (Docomo) 4G LTE”）；所查看的商品信息中未写明起算规则",
        install: "未写明，请查看商品页面",
      },
    },
    note: `容量、有效期与网络来自每天更新的价格信息，于 ${v.checked}确认。限速是各服务商自己公布的门槛，于 ${v.specs}确认；热点共享与手机号码条款于 ${v.specsAt}从同一批服务商的页面和帮助中心确认。Klook 一行没有价格和有效期：Klook 的价格与选项随日期变动，所以只列出 ${v.klookDate}商品页面信息中的数据，不作其他说明。Holafly 在价格比较页面上有价格，但不在这张表里：本站没有它的链接，${v.specs}也没有重新确认它的条款。`,
    bestLink: (
      <>
        想直接看推荐而不是规格？{" "}
        <Link href="/zh-cn/guides/esim/best-esim-japan" className={tools.inlineLink}>
          日本eSIM推荐 2026：按价格与网络比较 →
        </Link>
      </>
    ),
  },
  finder: {
    label: "工具",
    h2: "告诉我们你的行程，帮你选套餐",
    text: (
      <>
        输入行程天数和使用方式就能帮你选套餐的工具，在 <EnLink href="/guides/esim/japan-esim-data-plans#plan-finder">英文版的套餐查找工具{EN}</EnLink>中。
      </>
    ),
    simbyeOffer: {
      label: "Simbye 优惠：",
      text: "输入优惠码 {code}，所有 eSIM 套餐享 {percent}% 折扣：{plan} 标价 {list}，使用优惠码后 {price}。",
      cta: "查看 Simbye eSIM →",
    },
  },
  allPlans: (
    <>
      <strong>想知道各套餐今天的价格？</strong>以上服务商再加 9 家的所有日本 eSIM 套餐，按 7 天、15 天、30 天筛选，并附每 GB 与每天价格，都在{" "}
      <Link href="/zh-cn/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
        日本 eSIM 价格比较
      </Link>
      ，每天从各服务商网站重新确认。本页决定容量，那一页列出价格。
    </>
  ),
  monthly: {
    label: "月租",
    h2: "日本有月租 eSIM 吗？",
    lead: (
      <>
        对游客来说，“月租”套餐就是 <strong>30 天旅行 eSIM</strong>
        {v.simbyeMonth ? <>（例如 Simbye {v.simbyeMonth}）</> : null}，一次付清，不用签约。真正按月签约的是 Sakura Mobile 的居民套餐：仅限上网 5 GB <strong>每月 ¥2,728</strong> 起，带日本手机号码的语音+数据 ¥3,278 起，另加开通费 {v.activation}。
      </>
    ),
    headers: ["套餐", "价格（含税）", "适合"],
    answerRow: [
      "答案：停留 30 天以内",
      "一次付款，无开通费，价格见价格比较页面",
      `30 天仅限上网的旅行 eSIM${v.simbyeMonth ? `（例如 Simbye ${v.simbyeMonth}）` : ""}`,
    ],
    rowPrefix: "Sakura Mobile 月租：",
    rows: [
      { plan: "仅限上网 5 GB", price: "每月 ¥2,728", fit: "聊天软件与少量浏览网页（Sakura Mobile 自己的说明）" },
      { plan: "仅限上网 15 GB", price: "每月 ¥3,278", fit: "看视频、用量较大" },
      { plan: "仅限上网 30 GB", price: "每月 ¥3,828", fit: "高清视频、共享热点、远程办公" },
      { plan: "语音+数据 5 GB（日本手机号码）", price: "每月 ¥3,278 + 通话费", fit: "长期停留需要的日本手机号码" },
    ],
    note: (
      <>
        Sakura Mobile 月租套餐使用 docomo 5G/4G 网络，每条线路另加开通费 {v.activation}；“适合”一列是 Sakura Mobile 自己的说明。停留时间比旅行更长？请看 <EnLink href="/guides/esim/japan-sim-card-long-term-stay">日本长期停留 SIM 卡{EN}</EnLink>比较。
      </>
    ),
    sourceLabel: "来源：Sakura Mobile 月租价格页面",
  },
  vs: {
    label: "Klook 还是 Simbye",
    h2: "Klook eSIM 与 Simbye，选哪个套餐？",
    lead: (
      <>
        想在购买前看到价格并使用 {v.percent}% 优惠码，选 <strong>Simbye</strong>；门票和交通已经放进 Klook 购物车，选可以一起结账的 <strong>Klook eSIM</strong>。两者都仅限上网，都可以共享热点，差别在无限流量规则和网络。
      </>
    ),
    rowLabels: ["适合", "固定容量", "无限流量", "网络", "热点共享", "日本手机号码", "价格"],
    pickSimbye: "想先看清价格，再买 10～20 GB 固定套餐或无限流量",
    pickKlook: "已经在 Klook 预订门票或交通",
    simbyeUnlimited: `${v.simbyeUnlimitedDays} 天；每天前 2 GB 高速，之后 1 Mbps`,
    klookUnlimited: "每天前 10 GB 高速，之后 128 kbps",
    simbyePrice: `见 Simbye 页面，使用优惠码 ${v.code} 享 ${v.percent}% 折扣`,
    klookPrice: "随日期变动，见商品页面",
    note: (
      <>
        Simbye 的容量、无限流量规则与网络来自 {v.checked}确认的价格信息，热点共享与手机号码条款于 {v.simbyeSpecs}确认；Klook 一列来自 {v.klookDate}的商品页面信息。最后确认：{v.checkedIso}。来源：{" "}
        <a href="https://simbye.com/products/esim-japan" target="_blank" rel="sponsored nofollow noopener" className={tools.inlineLink}>
          Simbye 日本 eSIM 页面
        </a>
        。更多 Simbye 信息见 <EnLink href="/guides/esim/simbye-japan-review">Simbye 日本 eSIM 评测{EN}</EnLink>。
      </>
    ),
  },
  unlimited: {
    label: "无限流量",
    h2: "在日本值得买无限流量吗？",
    paras: [
      <>
        <strong>只有每天超过约 2 GB 时才值得</strong>，例如几乎每天看视频、给笔记本电脑共享网络或远程办公。低于这个用量，10～20 GB 固定套餐不会降速，价格也更低；而且日本的“无限流量”套餐没有一个是全程高速的。{v.unlAny ? `本页比较的一周以上套餐中，最便宜的无限流量是 ${v.unlAny.provider} ${v.unlAny.name}，${v.unlAny.price}（${v.checked}确认）；` : "无限流量套餐请在价格比较页面上比较；"}按每天 1 GB 用 10 天的 {v.tenPick} 为 {v.tenPickPrice}。
      </>,
      <>
        每个无限流量套餐都公布了门槛，但门槛各不相同。Airalo 每天前 3 GB 高速，之后 1 Mbps 直到 24 小时重置（哪个 Airalo 套餐适合哪种行程，见 <Link href="/zh-cn/guides/esim/airalo-japan-review" className={tools.inlineLink}>Airalo 日本 eSIM 评测</Link>）。eSIM Go 的 Premium Unlimited 在 5 天 30 GB、10 天 60 GB 或 15 天 90 GB 后降速。Sakura Mobile 的无限流量套餐在手机上不限量，但热点按套餐天数限制在 2～30 GB。Klook 商品的无限流量套餐每天前 10 GB 高速，之后 128 kbps。门槛于 {v.specs}确认，Klook 数据来自 {v.klookDate}的商品页面信息。
      </>,
      <>
        需要无限流量的情况是给笔记本电脑共享网络、每天视频通话，或行程天数无法事先确定。各套餐、每天价格、公平使用上限与网络在{" "}
        <Link href="/zh-cn/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>
          日本 eSIM 无限流量
        </Link>{" "}
        页面比较，包括超过每日上限后降到的速度，以及一周用无限流量和 20 GB 哪个更便宜。没有每日高速额度的套餐（KDDI 5G，只有公平使用条款）2 到 30 天的所有天数与 JTK10 价格，见 <EnLink href="/guides/esim/japan-wireless-esim-review">Japan Wireless eSIM 套餐{EN}</EnLink>。
      </>,
    ],
  },
  timing: {
    label: "开通时间",
    h2: "日本 eSIM 什么时候安装和开通？",
    lead: (
      <>
        <strong>出发前安装，抵达后开通。</strong>但要确认你的服务商以哪一个为准，因为有的服务商从安装时而不是抵达时开始计算有效期。如果用的是 3 天套餐又弄错了，就等于为在飞机上度过的一天付了钱。
      </>
    ),
    headers: ["服务商", "有效期何时开始", "所以安装时间", "确认日期"],
    note: (
      <>
        每一行都是服务商自己的说明，于 {v.specs}确认；Klook 一行来自 {v.klookDate}的商品页面信息。iPhone 上在“设置 → 蜂窝网络 → 添加 eSIM”安装约需两分钟，见 <EnLink href="/guides/esim/japan-esim-iphone">iPhone 兼容机型与设置指南{EN} →</EnLink> Android 的菜单见 <Link href="/zh-cn/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>日本 eSIM 设置步骤</Link>。
      </>
    ),
  },
  phone: {
    label: "手机号码",
    h2: "选仅限上网的 eSIM，还是带手机号码的？",
    paras: [
      <>
        几乎所有游客都选<strong>仅限上网</strong>：聊天软件和应用内通话都通过上网使用，本页的日本 eSIM 除一款外都仅限上网。Airalo、Simbye、eSIM Go 与 Klook 商品都没有日本手机号码、短信和语音通话。
      </>,
      <>
        Sakura Mobile 另外提供的<strong>语音+数据 eSIM</strong>是取得日本手机号码的唯一途径，而且有条件：要在日本当面完成身份验证，之后才开始计算使用期间。如果只是需要接收验证码短信，有更便宜的做法：把原本的 SIM 卡留在另一个卡槽接收短信，其他都用上网 eSIM。条款于 {v.specsAt}确认。
      </>,
    ],
  },
  topUp: {
    label: "流量用完时",
    h2: "日本 eSIM 可以充值吗？",
    paras: [
      <>
        大多数服务商可以。Simbye 的固定套餐不用更换 eSIM 就能充值。Airalo 在应用里购买追加套餐即可充值，不需要新的二维码。eSIM Go（Breeze）可以在网站上充值，Sakura Mobile 可以在客户平台追加数据。Holafly 的套餐是无限流量，不需要充值，但天数是固定的。
      </>,
      <>
        实际要注意的是，充值本身需要网络连接才能完成。请在进山或前往小岛之前先买好追加数据，而不是之后；如果预计用量会接近上限，买大一档的套餐几乎总比在小套餐上充值的每 GB 价格更低。
      </>,
    ],
  },
  more: [
    <>
      要给好几个人买？<EnLink href="/guides/esim/japan-esim-family-group" accent>家庭用日本 eSIM{EN}</EnLink>比较四部手机各买一张与共用一个热点的价格。本页大多数表格中排第一的套餐，在 <EnLink href="/guides/esim/simbye-japan-review" accent>Simbye 日本 eSIM 评测{EN}</EnLink>中介绍网络、热点共享与设置方法。
    </>,
    <>
      还要去中国或韩国？→ <EnLink href="/guides/esim/japan-china-esim" accent>日本与中国 eSIM{EN}</EnLink>比较两段行程的价格，中国部分的数据不用 VPN 也能使用；<EnLink href="/guides/esim/japan-korea-esim" accent>日本与韩国 eSIM{EN}</EnLink>比较一张 eSIM 两国通用与每个国家各买一张。
    </>,
  ],
  faq: [
    {
      q: "在日本需要多少流量？",
      a: `每天约 1 GB：3 天行程 3 GB、一周 7 GB、两周 14 GB，足够用地图、聊天软件、社交媒体和偶尔视频通话。只用地图和聊天软件，大约一半就够；每天看一两个小时视频、给笔记本电脑共享网络或每天视频会议，则需要每天 2～3 GB 或无限流量套餐。Sakura Mobile 自己的指南按每天 1～3 GB 规划，视频通话约每小时 480 MB；Netflix 标示高清每小时最多 3 GB（两者都于 ${v.usageIso}确认）。`,
    },
    {
      q: "在日本值得买无限流量吗？",
      a: `只有看在线视频、给笔记本电脑共享网络或远程办公，每天超过约 2 GB 时才值得。低于这个用量，10～20 GB 固定套餐不会降速，价格也更低。日本的“无限流量”套餐没有一个是全程高速的：Simbye 每天前 2 GB 高速，之后 1 Mbps；Airalo 每天 3 GB 后 1 Mbps，直到 24 小时重置；Klook 商品每天 10 GB 后 128 kbps。服务商条款于 ${v.specs}确认，Klook 数据来自 ${v.klookDate}的商品页面信息。`,
    },
    {
      q: "选仅限上网的 eSIM，还是带手机号码的？",
      a: `几乎所有游客都选仅限上网。Simbye、Airalo、eSIM Go 与 Klook 商品都仅限上网，没有日本手机号码、短信和语音通话，聊天软件和应用内通话可以通过上网使用。需要日本手机号码就选 Sakura Mobile 的语音+数据 eSIM，使用期间开始前要在日本当面完成身份验证。条款于 ${v.specsAt}确认。`,
    },
    {
      q: "日本有月租 eSIM 吗？",
      a: `对游客来说，“月租”套餐就是不用签约的 30 天旅行 eSIM${v.simbyeMonth ? `，例如 Simbye ${v.simbyeMonth}` : ""}。真正按月签约的是 Sakura Mobile 的居民套餐：仅限上网 5 GB 每月 ¥2,728 起（30 GB ¥3,828），带日本手机号码的语音+数据 ¥3,278 起，另加开通费 ${v.activation}（含税，${v.usageIso}确认）。`,
    },
    {
      q: "Klook eSIM 与 Simbye，选哪个套餐？",
      a: `想在购买前看到价格并使用优惠码（${v.code}，${v.percent}% 折扣），选 Simbye：提供 ${v.simbyeFixedRange} 固定套餐与 ${v.simbyeUnlimitedDays} 天无限流量套餐，每天前 2 GB 高速。门票和交通已经放进 Klook 购物车，选 Klook 自己的日本 eSIM：500 MB 到 50 GB，另有每天前 10 GB 高速、之后 128 kbps 的无限流量套餐，使用 SoftBank 5G（按天套餐）或 IIJ（Docomo）4G LTE（总量套餐）。两者都仅限上网，都可以共享热点。`,
    },
  ],
  related: [
    { href: "/guides/esim/japan-esim-10-days", title: "日本 eSIM 10 天：需要多少流量？（英文）" },
    { href: "/guides/esim/japan-esim-2-weeks", title: "日本 eSIM 2 周推荐：不会提前到期的套餐（英文）" },
    { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM" },
    { href: "/guides/esim/cheapest-esim-japan", title: "最便宜的日本 eSIM 2026：低价推荐（英文）" },
    { href: "/zh-cn/guides/esim/japan-esim-unlimited", title: "日本 eSIM 无限流量推荐 2026：每天价格与实际降速门槛" },
    { href: "/guides/esim/japan-esim-iphone", title: "iPhone 用日本 eSIM：兼容机型与设置方法（英文）" },
    { href: "/zh-cn/guides/esim/how-to-set-up-esim-japan", title: "日本 eSIM 怎么设置？购买、安装、开通 5 步教程 2026" },
  ],
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-cn/guides/esim/japan-esim-data-plans") } });

export default function ZhCnJapanEsimDataPlansPage({ updated }: { updated: PageUpdated }) {
  return <EsimDataPlansIntl locale="zh-cn" makeCopy={zhCn} updated={updated} />;
}
