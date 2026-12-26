import EsimRedditIntl, { inlineLink, type RedditCopy, type RedditFigures, type SourceLinks } from "../../../../components/EsimRedditIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Simplified Chinese edition of /guides/esim/best-esim-japan-reddit (task jtk-20261220-TR02).
 * Layout and every figure: components/EsimRedditIntl.tsx. This file holds the words only —
 * translated from the English page section by section, nothing added. No Reddit post is quoted.
 */

const ROUTE = "/zh-cn/guides/esim/best-esim-japan-reddit";
const EN = "（英文）";
const P = "/zh-cn/guides/esim";

const make = (f: RedditFigures, s: SourceLinks): RedditCopy => {
  const d = f.dates;
  const simbye7 = f.simbye7;
  const airalo7 = f.airalo7;
  const oneGbSentence = f.oneGb.map((x) => `${x.name} ${x.price}`).join("、");
  const ogu = (id: "airalo" | "holafly" | "esimgo" | "simbye") => {
    const v = f.oneGbAndUnlimited(id);
    const parts: string[] = [];
    if (v.gb) parts.push(`1 GB ${v.gb}`);
    if (v.unl) parts.push(`无限流量 ${v.unl}（${v.unlDays}）`);
    return parts.length ? parts.join("，") : "见下表";
  };
  const klookPriceUnknown = "请在 Klook 查看";
  const klookNetwork = "SoftBank 5G（按天套餐）／IIJ（docomo）4G LTE（总流量套餐）";
  const klookData = "500 MB 至 50 GB，另有按天套餐和无限流量套餐（无限流量：每天前 10 GB 高速，超出后限速至 128 kbps）";
  const holaflyNote = "Holafly 无法通过我们的链接购买，我们推荐 Airalo 作为替代选择。";

  return {
    title: "日本 eSIM 推荐 评价 2026：Reddit 网友常提的 8 家价格对比",
    h1: "日本 eSIM 推荐 评价 2026：Reddit 网友常提的 8 家价格对比",
    desc: `日本 eSIM 推荐：Reddit 网友常提的 Airalo、Holafly、eSIM Go 等上网卡，按官网价格核对。1 GB 价格：${oneGbSentence}。附降速规则对比。`,
    crumbs: { best: "日本 eSIM 推荐", current: "Reddit 网友评价" },
    itemList: { name: "按需求选择日本 eSIM", description: "不同类型的行程该买哪款日本 eSIM。" },
    eyebrow: (u) => `更新于 ${u}`,
    heroSubtitle: (
      <>
        Reddit 上讨论日本 eSIM 的帖子中，反复被提及的三家是 Airalo（{ogu("airalo")}）、Holafly（{ogu("holafly")}，只有无限流量）和
        eSIM Go（{ogu("esimgo")}）。我们首选的 Simbye 为 {ogu("simbye")}。以上均为各服务商官网价格，最后核对：{d.prices}。
      </>
    ),
    badges: (u) => [`更新于 ${u}`, "常见说法已按当前价格核对", "官方价格每天核对"],
    intro: [
      <>
        根据 Reddit（r/JapanTravel、r/JapanTravelTips）上反复出现的建议，日本 eSIM 的选择主要取决于流量需求：每天用量不到 1 GB，选择小流量套餐即可，例如{" "}
        <strong>Simbye</strong>
        {simbye7 ? ` ${simbye7.name} ${simbye7.price}` : ` ${f.from("simbye")} 起`}，或 <strong>Saily</strong> 1 GB／7 天{" "}
        {f.saily.gb1d7}；如果需要看视频或使用热点，就选择无限流量套餐，7 天{" "}
        {f.simbye7Unl ? `${f.simbye7Unl}（Simbye）` : "见下表"}
        {f.airalo7Unl ? `或 ${f.airalo7Unl}（Airalo）` : ""}。如果需要日本手机号码，<strong>Sakura Mobile</strong> 的 Voice + Data eSIM
        提供号码。所有价格均为各服务商官网的 7 天价格，最后核对：{d.r02}。
      </>,
      <>
        <strong>Airalo</strong> 使用 SoftBank 网络，
        {airalo7 ? `${airalo7.name} ${airalo7.price}` : `${f.from("airalo")} 起`}；<strong>Klook eSIM</strong> 使用 SoftBank 5G 或
        IIJ（docomo），如果行程的其他部分已经在 Klook 预订，一起加购最方便。按最便宜的 1 GB 套餐计算，7 天和 15 天对比表中排名前三的纯数据
        eSIM 价格为：{oneGbSentence}（各服务商官网价格，核对日期 {d.prices}）。
      </>,
      <>
        按当前价格，最便宜的无限流量一周套餐是{" "}
        <strong>
          {f.weekUnlimited ? `${f.weekUnlimited.provider} ${f.weekUnlimited.price}（${f.weekUnlimited.name}）` : "见下表"}
        </strong>
        ，各流量档位中价格最低的日本 eSIM 是{" "}
        <strong>
          {f.siteCheapest ? `${f.siteCheapest.provider} 的 ${f.siteCheapest.name}，${f.siteCheapest.price}` : "见下表"}
        </strong>
        。<strong>eSIM Go</strong> {f.from("esimgo")} 起，<strong>Airalo</strong> {f.from("airalo")} 起；如果需要日本手机号码，本页中只有{" "}
        <strong>Sakura Mobile</strong> 提供。所有价格均读取自各服务商官网，最后核对：{d.prices}。
      </>,
    ],
    klookCta: "查看 Klook eSIM 价格 →",
    picks: {
      label: "Reddit 网友推荐，逐一核对",
      h2: "Reddit 网友推荐哪款日本 eSIM？",
      intro: (
        <>
          没有唯一答案。帖子中反复被提及的服务商有以下 8 家，选哪家取决于每天的用量。
          {f.simbyeCheapestWeek
            ? `在本表列出价格的服务商中，Simbye 的 7 天价格最低，无论小流量套餐还是无限流量套餐${f.simbye7Unl ? `（${f.simbye7Unl}）` : ""}都是如此。`
            : "在本表列出价格的服务商中，Simbye 的最低价格最低。"}
          「推荐理由」和「注意事项」均为各服务商官网写明的套餐条款，并非引用帖子。
        </>
      ),
      headers: ["服务商", "推荐理由", "网络", "7 天价格", "无限流量／每日上限", "注意事项"],
      rows: {
        simbye: {
          name: f.simbyeCheapestWeek ? "Simbye（我们的首选）" : "Simbye",
          why: "本表中，Simbye 的小流量套餐和 7 天无限流量套餐都最便宜",
          cap: `无限流量：每天前 2 GB 高速，超出后限速至 1 Mbps`,
          watch: "只有数据服务，没有日本手机号码",
        },
        klook: {
          name: "Klook eSIM",
          why: "和 Klook 的门票、交通券、接送一起结账",
          network: klookNetwork,
          cap: "无限流量：每天前 10 GB 高速，超出后限速至 128 kbps",
          watch: "价格随日期变化；只有数据服务",
        },
        japanwireless: {
          name: "Japan Wireless eSIM",
          why: "日本本地的多语言客服；5G Unlimited 没有每日高速流量上限",
          network: "KDDI（5G）；经 IIJmio 使用 NTT docomo（4G）",
          price7: `${f.jw7Fixed ? `${f.jw7Fixed.price}（5G ${f.jw7Fixed.gb} GB）` : ""}${f.jw7 ? `；无限流量 ${f.jw7}` : ""}`,
          cap: "5G Unlimited：没有每日上限（极端大量使用时适用公平使用规则）；热点共享流量上限为每天 1 GB",
          watch: "无限流量一周比 Simbye 或 Airalo 贵",
        },
        sakura: {
          name: "Sakura Mobile",
          why: "本表中唯一提供日本手机号码的服务商（Voice + Data eSIM）",
          cap: "au 网络无限流量；7 天套餐的热点共享流量共 6 GB",
          watch: "只有 Voice + Data 套餐提供日本电话号码；本表中一周最贵",
        },
        airalo: {
          name: "Airalo",
          why: "知名度最高的 App；出发前就能安装",
          cap: "无限流量：每天前 3 GB 高速，超出后限速至 1 Mbps",
          watch: "不是最便宜的；只有数据服务",
        },
        ubigi: {
          name: "Ubigi",
          why: "三个网络中包括 NTT docomo；可以开热点",
          network: "KDDI、NTT docomo、SoftBank",
          price7: `${f.ubigi.gb10d7}（10 GB）；无限流量 ${f.ubigi.unl8}（8 天）`,
          cap: "无限流量：每天前 5 GB 高速，超出后限速至 2 Mbps",
          watch: "没有 7 天无限流量，最短为 8 天",
        },
        saily: {
          name: "Saily",
          why: "所有套餐均支持热点共享；无限流量每天前 5 GB 高速",
          network: "KDDI、SoftBank",
          price7: `${f.saily.gb1d7}（1 GB）；无限流量 ${f.saily.unl7}`,
          cap: "无限流量：每天前 5 GB 高速，超出后限速至最高 1 Mbps",
          watch: "只有数据服务；附加的电话号码是美国号码",
        },
        holafly: {
          name: "Holafly",
          why: "只提供无限流量套餐，无需时刻关注剩余流量",
          cap: "手机上使用没有每日上限；热点共享流量上限为每天 1 GB",
          watch: "热点共享流量设有上限；无法通过我们的链接购买",
        },
      },
      note: (
        <>
          最后核对：{d.r02}。Saily 和 Ubigi 当天读取自 {s.saily("saily.com/esim-japan")} 和{" "}
          {s.ubigi("cellulardata.ubigi.com/esim-japan")}；Simbye、Airalo、Sakura Mobile 和 Holafly 来自每日更新的价格记录，均为各自官网的日本页面（
          {d.prices}：{s.join(["simbye", "airalo", "sakura", "holafly"])}）；Japan Wireless eSIM 来自{" "}
          {s.jw("japan-wireless.com/esim/choosePlan")}（{d.jw}）。Airalo 和 Simbye 无限流量的降速规则：{d.speed}。Klook：网络和上限来自商品页（
          {d.klook}）；Klook 价格随日期变化，因此不列出价格。无法自动获取 Reddit 帖子的内容，因此本页不引用任何帖子。
        </>
      ),
      simbyeCta: `获取 Simbye 日本 eSIM${simbye7 ? `，${simbye7.price} 起` : ""} →`,
      jwCta: "查看 Japan Wireless eSIM 套餐 →",
    },
    week: {
      label: "对比",
      h2: "日本旅行 7 天或 15 天，哪款 eSIM 最好？",
      intro: (
        <>
          {f.simbyeCheapestWeek
            ? "Simbye：在这五家中，它的 7 天套餐价格最低，小流量套餐和无限流量都是如此。"
            : "在这五家中，Simbye 的最低价格最低。"}
          如果需要日本手机号码，改选 Sakura Mobile；如果行程的其他部分已经在 Klook 预订，选 Klook eSIM。
        </>
      ),
      headers: ["eSIM", "网络", "7 天", "15 天", "日本手机号码", "热点共享", "选择理由", "购买"],
      rows: {
        simbye: {
          label: f.simbyeCheapestWeek ? "我们的首选：Simbye" : "Simbye",
          why: f.simbyeCheapestWeek ? "本表中 7 天价格最低，小流量和无限流量都是" : "入门价格较低；只有数据服务",
          buy: "获取 Simbye →",
          phone: "没有，只有数据服务",
          tethering: "可以，所有日本套餐都支持",
        },
        airalo: {
          label: "Airalo",
          why: "用 App 安装方便；不是最便宜的",
          buy: "获取 Airalo →",
          phone: "没有，只有数据服务",
          tethering: "可以，视设备而定",
        },
        esimgo: {
          label: "eSIM Go（Breeze）",
          why: "入门价格较低；支持的网络包括 docomo",
          buy: "获取 eSIM Go →",
          phone: "没有，只有数据服务",
          tethering: "可以，不另收费",
        },
        holafly: {
          label: "Holafly",
          why: "只提供无限流量套餐；热点共享流量上限为每天 1 GB",
          buy: "改选 Airalo 无限流量 →",
          phone: "没有，只有数据服务",
          tethering: "每天上限 1 GB",
        },
        sakura: {
          label: "Sakura Mobile",
          why: "大流量套餐；本表中唯一提供日本手机号码的套餐",
          buy: "获取 Sakura Mobile →",
          phone: "仅限 Voice + Data 套餐",
          tethering: "可以，额度按套餐天数而定",
        },
      },
      klook: {
        name: "Klook eSIM",
        network: klookNetwork,
        phone: "没有，只有数据服务",
        tethering: "支持",
        why: "和你在 Klook 预订的门票和交通产品一起结账",
        buy: "查看 Klook eSIM →",
        priceUnknown: klookPriceUnknown,
      },
      note: (
        <>
          最后核对：{d.prices}。价格为各服务商有效期恰好为 7 天或 15 天的最便宜流量套餐和无限流量套餐，读取自其官网的日本页面：{s.shortlist}
          号码和热点条款来自同一批网站（{d.spec}；Simbye 为 {d.simbyeSpec}）。Klook eSIM：网络、热点和号码来自其{s.klook("商品页")}（{d.klook}）；Klook
          价格随日期变化，因此不列出价格。
        </>
      ),
      simbyeCta: `获取 Simbye 日本 eSIM，${f.from("simbye")} 起 →`,
    },
    bookingLead: "抵达日本就能上网",
    truly: {
      label: "看清「无限流量」的具体限制",
      h2: "哪款日本 eSIM 才是真正不限量的？",
      intro: (
        <>
          Japan Wireless eSIM 的 5G Unlimited{f.jw7 ? `（7 天 ${f.jw7}）` : ""}和 Holafly 写明手机上使用没有每日上限，但两者的热点都限制为每天 1
          GB。本表中其他无限流量套餐在每天的高速流量额度用完后都会降速，额度从 10 GB（Klook）、5 GB（Saily、Ubigi）到 2 GB（Simbye）不等。
        </>
      ),
      headers: ["无限流量套餐", "每天高速流量额度", "之后", "热点", "7 天"],
      rows: {
        japanwireless: { name: "Japan Wireless eSIM（5G Unlimited）", daily: "没有每日高速流量上限；仅在极端大量使用时适用公平使用管理", after: "—", hotspot: "每天 1 GB 高速" },
        holafly: { name: "Holafly", daily: "未写明每日上限", after: "—", hotspot: "每天 1 GB" },
        sakura: { name: "Sakura Mobile（无限流量，au）", daily: "未写明每日上限", after: "—", hotspot: "7 天套餐合计 6 GB" },
        klook: { name: "Klook eSIM", daily: "每天 10 GB", after: "128 kbps", hotspot: "可以" },
        saily: { name: "Saily", daily: "每天 5 GB", after: "最高 1 Mbps", hotspot: "支持热点共享" },
        ubigi: { name: "Ubigi", daily: "每天 5 GB", after: "2 Mbps", hotspot: "允许热点共享", week: `${f.ubigi.unl8}（8 天）` },
        airalo: { name: "Airalo", daily: "每天 3 GB", after: "1 Mbps", hotspot: "视设备和网络而定" },
        simbye: { name: "Simbye", daily: "每天 2 GB", after: "1 Mbps", hotspot: "可以" },
      },
      note: (
        <>
          最后核对：{d.r02}（Saily、Ubigi），{d.jw}（Japan Wireless），{d.speed}（Airalo、Simbye 的降速规则），{d.prices}（Holafly、Sakura
          Mobile、Airalo 和 Simbye 的价格），Klook 商品页 {d.klook}。官网：{s.jw("Japan Wireless")}、{s.src("holafly")}、{s.src("sakura")}、
          {s.saily("Saily")}、{s.src("airalo")}、{s.src("simbye")}。Ubigi 的规则写在其{s.ubigiRule("8 天无限流量套餐页面")}（{d.r02}）。按天数列出的所有无限流量套餐见{" "}
          {inlineLink(`${P}/japan-esim-unlimited`, "日本 eSIM 无限流量对比")}。
        </>
      ),
    },
    phone: {
      label: "手机号码",
      h2: "需要日本手机号码吗？",
      body: (
        <>
          通常不需要。纯数据 eSIM 就足以满足查看地图、查询列车、聊天和 App 通话，你原有的电话号码可以保留在另一张 SIM 卡上；上面 8 家服务商中只有 Sakura Mobile
          提供日本号码，需要选 Voice + Data eSIM。如果餐厅、诊所或房东需要通过电话或短信联系你，就需要一个号码；Saily 的附加号码是美国号码，Japan Wireless
          eSIM 写明只能通过 App 通话，没有短信。详情和价格：{inlineLink(`${P}/sakura-mobile-review`, "Sakura Mobile 评测")}。
        </>
      ),
    },
    klookVsAiralo: {
      label: "正面对比",
      h2: "日本 eSIM：Klook eSIM 和 Airalo 怎么选",
      body: (
        <>
          如果门票、交通券或机场接送已经在 Klook 预订，选 Klook eSIM；想用独立的 App，选 Airalo。Airalo 使用 SoftBank 网络，
          {airalo7 ? `${airalo7.name} ${airalo7.price}` : `套餐 ${f.from("airalo")} 起`}
          {f.airalo7Unl ? `，无限流量 7 天 ${f.airalo7Unl}` : ""}，每天前 3 GB 高速，超出后限速至 1 Mbps；Klook 的按天套餐使用 SoftBank 5G，总流量套餐使用
          IIJ（docomo），无限流量每天前 10 GB 高速，超出后限速至 128 kbps，价格随日期变化。两者都只有数据服务。Airalo 的完整套餐列表见{" "}
          {inlineLink("/zh-cn/guides/esim/airalo-japan-review", "Airalo 日本 eSIM 评测")}
          。
        </>
      ),
    },
    problems: {
      label: "常见问题",
      h2: "日本 eSIM 会遇到哪些问题，怎么避免？",
      intro: "大多数问题主要来自三个方面：流量太少、行程沿线网络覆盖弱、安装太晚。以下各项限制都可以在付款前通过套餐条款确认。",
      headers: ["问题", "原因", "怎么避免"],
      rows: [
        {
          problem: "旅途中流量用完",
          cause: `入门套餐的流量较少：${simbye7 ? `Simbye 的 7 天入门套餐是 ${simbye7.size}` : "入门套餐从 1 GB 起"}${f.esimgo7 ? `，eSIM Go 是 ${f.esimgo7.size}` : ""}。`,
          fix: "地图、电车和聊天按每天约 1 GB 估算；买大一档的套餐，如果要开热点或看视频就买无限流量。",
        },
        {
          problem: "「无限流量」会降速",
          cause: "无限流量套餐设有每日高速上限或公平使用规则：Klook 每天 10 GB，之后 128 kbps；eSIM Go 的 Unlimited Essential 用完每日额度后降速；Airalo 适用公平使用政策。",
          fix: "查看套餐页面注明的每日高速流量额度，而不是「无限」这个词。",
        },
        {
          problem: "热点无法共享",
          cause: "Holafly 的热点共享流量上限为每天 1 GB；Sakura Mobile 的无限流量套餐在整个套餐期内有一个热点共享流量上限（7 天 6 GB，15 天 15 GB）。",
          fix: "如果笔记本电脑或同行者要共享，选择所有日本套餐都注明支持热点共享的服务商：Simbye，或不另收费的 eSIM Go。",
        },
        {
          problem: "城市以外信号弱",
          cause: "各家 eSIM 服务商都是转售 docomo、au（KDDI）或 SoftBank 的网络；Airalo 和 Holafly 主要使用 SoftBank，在城市里信号最强。",
          fix: "如果行程经过乡村地区，选择注明使用 docomo 网络的套餐：Simbye、eSIM Go、Sakura Mobile 的每天 3 GB 套餐，或 Klook 的 IIJ（docomo）总流量套餐。",
        },
        {
          problem: "抵达后无法安装",
          cause: "安装需要联网，而且仍被原运营商锁定的手机，可能无法添加 eSIM。",
          fix: "出发前在家里用 Wi-Fi 安装，先关闭这条 eSIM 线路，抵达后再启用（并开启数据漫游）。",
        },
      ],
      note: (
        <>
          最后核对：{d.prices}（套餐容量）；上限、热点和网络条款来自 {s.src("holafly")}、{s.src("sakura")}、{s.src("esimgo")}、{s.src("simbye")}
          和 {s.src("airalo")}（{d.spec}～{d.simbyeSpec}）以及 Klook 商品页（{d.klook}）。安装步骤：
          {inlineLink("/guides/esim/how-to-set-up-esim-japan", "日本 eSIM 设置方法")}
          {EN}。
        </>
      ),
    },
    readIt: {
      label: "自己去看",
      h2: "在哪里可以自己看 Reddit 的帖子？",
      body: (
        <>
          在日本旅行相关的 subreddit 里按热门排序即可。本页不引用任何评论，也不统计投票；而是在{inlineLink("#claim-check", "下文")}
          把常见的日本 eSIM 建议和当前价格逐一对比。以下搜索会在 Reddit 上打开：
        </>
      ),
      searches: [
        "r/JapanTravelTips：eSIM 热门帖子",
        "r/JapanTravel：eSIM 热门帖子",
        "r/JapanTravel：随身 WiFi 还是 eSIM",
        "r/eSIM：日本相关帖子",
      ],
    },
    drift: {
      label: "价格为什么会变",
      h2: "为什么旧的 eSIM 建议在价格上可能有误",
      paras: [
        "套餐改价之后，论坛上的建议仍然会留在网上，旧评论里的价格也很少有人修改。根据帖子里看到的任何数字行动之前，请先在服务商官网核对。",
        <>
          所以本页不重新给服务商排名，我们的{inlineLink(`${P}/best-esim-japan`, "日本 eSIM 完整对比")}
          已经做了排名。本页挑出四条常见的日本 eSIM 建议，逐一和每天重新读取的当前价格对比。建议仍然成立的，本页照实说明；价格已经变了的，本页列出差距。
        </>,
      ],
    },
    asked: {
      label: "常见提问",
      h2: "用户经常搜索的问题",
      items: [
        {
          q: "日本最好的 eSIM 是哪款？",
          a: (
            <>
              我们的首选是 Simbye，{f.from("simbye")} 起，只有数据服务。eSIM Go {f.from("esimgo")} 起；Airalo {f.from("airalo")} 起，主要使用
              SoftBank 网络，用自家 App 安装。如果需要日本手机号码，本页中只有 Sakura Mobile 提供。本页介绍的是 Reddit 网友的讨论；按相同流量（10 GB／7
              天、无限流量／10 天）把 7 个套餐的网络、无限流量降速规则、热点和手机号码并排对比的内容，见{" "}
              {inlineLink(`${P}/best-esim-japan`, "日本 eSIM 推荐 2026：按价格与网络对比")}。
            </>
          ),
        },
        {
          q: "去日本需要 eSIM 吗？",
          a: "你需要某种上网方式，而 eSIM 是最省事的一种：除车站和连锁店外，日本的公共 Wi-Fi 覆盖并不稳定，行程中的很多事情，比如 IC 卡充值、餐厅排队 App、电车换乘、Visit Japan Web，都需要连接网络。随身 WiFi 或实体 SIM 卡也可以；eSIM 的优势是可以在出发前安装、抵达后启用。",
        },
        {
          q: "日本能用 eSIM 吗？",
          a: (
            <>
              能。日本三大移动网络运营商 docomo、SoftBank 和 KDDI（au）都承载旅行 eSIM 的流量，本页介绍的各家服务商，使用的都是其中一家运营商的网络。能否使用取决于你的手机，而不是所在国家：
              决定能否使用的两项检查见{inlineLink("/guides/esim/does-esim-work-in-japan", "日本能用 eSIM 吗")}
              {EN}。如果手机不支持，或你需要日本手机号码，
              {inlineLink("/guides/esim/japan-sim-card-vs-esim-2026", "日本 eSIM 与 SIM 卡对比")}
              {EN}列出了实体 SIM 卡和月租方案的价格。
            </>
          ),
        },
        {
          q: "Airalo 和 Holafly 哪个更好？",
          a: (
            <>
              按目前的价格，对大多数人来说是 Airalo：它提供 {f.from("airalo")} 起的小流量套餐，而 Holafly 只有无限流量；Airalo 最便宜的无限流量套餐（
              {f.unlFrom("airalo")}）也比 Holafly（{f.unlFrom("holafly")}）便宜。Holafly 的主要优势是无需时刻关注剩余流量，但它的热点共享流量上限为每天 1
              GB，Airalo 没有这个限制。完整对比：{inlineLink("/guides/esim/airalo-vs-holafly-japan", "日本 eSIM：Airalo 与 Holafly 对比")}
              {EN}。
            </>
          ),
        },
        {
          q: "在日本旅行两周需要多少流量？",
          a: (
            <>
              如果主要用于地图、查询列车和聊天，偶尔看视频，按每天约 1 GB 估算，也就是约 14 GB；如果给笔记本电脑开热点或看视频直播，就加倍。按当前价格，满足 14
              天这个用量的最便宜套餐是{" "}
              {f.trips[1].allowance
                ? `${f.trips[1].allowance.provider} 的 ${f.trips[1].allowance.name}，${f.trips[1].allowance.price}`
                : "下表中列出的套餐"}
              。我们的{inlineLink("/guides/esim/japan-esim-2-weeks", "日本两周 eSIM 指南")}
              {EN}更详细地做了同样的计算。
            </>
          ),
        },
      ],
    },
    networks: {
      label: "网络",
      h2: "日本 eSIM 用哪个网络最好：docomo、SoftBank 还是 KDDI？",
      intro: (
        <>
          如果行程会前往城市以外的地区，选择 docomo；在城市地区，三家的信号都很好。日本有三家全国性网络，旅行 eSIM 都没有自己的网络，本页介绍的各家服务商，使用的都是其中一两家运营商的网络。所以「选哪款
          eSIM」和「选哪个网络」不是同一个问题，即使两款 eSIM 价格相差很大，在同一趟列车上的网络表现也可能完全一样。以下每一条都是服务商官网写明的内容，核对日期 {d.spec}。
        </>
      ),
      cards: [
        {
          carrier: "docomo",
          what: "城市以外覆盖范围最广，所以行程经过乡村时要找这个网络。",
          who: [
            "eSIM Go／Breeze：breezesim.com 的日本页面列出的网络中包括 NTT docomo。",
            "Sakura Mobile：每天 3 GB 的数据套餐使用 docomo。",
            "Klook Japan eSIM：商品页写明总流量套餐使用 IIJ（docomo）4G LTE。",
          ],
        },
        {
          carrier: "SoftBank",
          what: "在城市和主要旅游路线上信号强；大多数便宜的旅行 eSIM 都使用这个网络。",
          who: [
            `Airalo：airalo.com 把 Softbank 列为 Moshi Moshi Japan 套餐的主要网络，另有两家未写明名称（核对日期 ${d.airaloNet}）。`,
            "Holafly：其日本页面写明 KDDI／Softbank。",
            "Klook Japan eSIM：商品页写明按天套餐使用 SoftBank 5G。",
          ],
        },
        {
          carrier: "KDDI（au）",
          what: "第三家全国性网络，Sakura Mobile 的无限流量套餐使用这个网络。",
          who: ["Sakura Mobile：无限流量 eSIM 标明使用 au 的 5G。", "Holafly：按其日本页面，使用 KDDI／Softbank。"],
        },
      ],
      footnote:
        "需要说明的一点：在真正偏远的山区或小岛上，三家网络的覆盖都会变弱。docomo 的优势确实存在，但只是覆盖范围略广，覆盖地图并没有根本差别。",
    },
    trips: {
      label: "按行程天数",
      h2: "7 天、14 天、30 天分别该买哪种 eSIM 套餐？",
      intro: (
        <>
          {f.trips[0].allowance
            ? `一周的行程，满足用量的最便宜套餐是 ${f.trips[0].allowance.provider} 的 ${f.trips[0].allowance.name}，${f.trips[0].allowance.price}；`
            : ""}
          最终花费取决于选择哪个套餐。地图、电车、聊天和偶尔看视频，按<strong>每天约 1 GB</strong>
          估算；如果看视频直播或给笔记本电脑开热点，就加倍。表格右侧两列是全站能满足各类行程的最低价套餐，读取自各服务商官网，核对日期 {d.prices}。
        </>
      ),
      headers: ["行程天数", "适合什么行程", "预估流量", "满足用量的最便宜套餐", "最便宜的无限流量"],
      rows: [
        { label: "7 天", use: "一周，一两个城市：地图、电车、聊天和一些照片。" },
        { label: "14 天", use: "两周，多个城市：最常见的行程天数。" },
        { label: "30 天", use: "一个月或长期停留：按每 GB 价格买，或者看看无限流量。" },
      ],
      note: (
        <>
          最后核对：{d.prices}，范围为 Simbye、Airalo、eSIM Go、Holafly 和 Sakura Mobile（官网：{s.src("simbye", "simbye.com")}、
          {s.src("airalo", "airalo.com")}、{s.src("esimgo", "breezesim.com")}、{s.src("holafly", "holafly.com")}、
          {s.src("sakura", "sakuramobile.jp")}）。「预估流量」是按每天约 1 GB 估算的经验值。
        </>
      ),
      after: [
        "看这张表时注意两点。有效期比行程长的套餐往往比正好对应行程天数的套餐便宜，30 天的流量套餐经常比同样流量的 7 天版本便宜，所以按价格选购，不必拘泥于有效期与行程天数刚好一致。另外，只有实际用量明显超过预估流量时，选择无限流量套餐才划算：7 天行程中，流量套餐和无限流量的差价大约是两张电车票的钱，只有开热点或看视频直播时才值得多花。",
        <>
          在出发前买，不要在机场买。在家里用自己的 Wi-Fi 安装配置文件，先保持关闭，抵达后再打开。我们的{" "}
          {inlineLink("/guides/esim/how-to-set-up-esim-japan", "eSIM 设置分步指南")}
          {EN}介绍安装方法，{inlineLink("/guides/esim/japan-esim-2-weeks", "两周指南")}
          {EN}更详细地计算 14 天的用量。
        </>,
      ],
      klookBox: (
        <>
          <strong>还有一个购买渠道：</strong>Klook 也提供自己的日本 eSIM，商品名为「eSIM Japan | Softbank 5G / IIJ (Docomo) 4G LTE」。商品页列出的是
          500 MB 至 50 GB，另有按天套餐和无限流量套餐（无限流量：每天前 10 GB 高速，超出后限速至 128 kbps），使用 {klookNetwork}
          网络，支持热点，没有电话号码，所以和上表的流量档位相同（商品页核对日期 {d.klook}）。这里不列出它的价格，因为 Klook 价格随日期变化，本页不登载未经核实的数字。
        </>
      ),
    },
    choose: {
      label: "怎么选",
      h2: "需要无限流量、手机号码还是热点共享？",
      intro: `几乎所有日本 eSIM 的选择都取决于三个问题。表中内容均为各服务商官网或帮助中心写明的条款，核对日期 ${d.spec}。此处不列价格，因为差别在于套餐条款。`,
      headers: ["服务商", "是否有无限流量", "热点共享", "日本手机号码"],
      rows: {
        airalo: { provider: "Airalo", unlimited: "有，3～30 天", tethering: "在设备和网络支持的情况下可以使用个人热点（Airalo 帮助中心）", phone: "没有，只有数据服务" },
        holafly: { provider: "Holafly", unlimited: "只有无限流量", tethering: "每天 1 GB 热点共享流量；热点共享流量总额随套餐有效期增加", phone: "没有，其日本页面写明没有本地手机号码" },
        esimgo: { provider: "eSIM Go（Breeze）", unlimited: "有，1～15 天", tethering: "所有日本套餐都写明支持热点，不另收费", phone: "没有：「不含短信和语音通话，只有数据服务。」" },
        sakura: { provider: "Sakura Mobile", unlimited: "有，3～30 天", tethering: "热点共享流量上限按套餐有效期设定", phone: "仅限 Voice + Data eSIM，附日本电话号码和日本国内通话" },
        simbye: { provider: "Simbye", unlimited: "有，7～30 天", tethering: "可以，所有日本套餐都支持", phone: "没有，只有数据服务" },
        klook: { provider: "Klook Japan eSIM", unlimited: klookData, tethering: "支持", phone: "没有，只有数据服务" },
      },
      paras: [
        <>
          <strong>无限流量还是固定流量？</strong>一般的旅行用量，固定流量更便宜，而且所有「无限流量」套餐都不是完全不限量：Holafly
          限制热点，eSIM Go 的 Unlimited Essential 用完每日高速额度后降速，Airalo 适用公平使用政策，Sakura Mobile
          按套餐天数限制热点。买无限流量是为了不用盯着剩余流量，而不是指望速度完全不受限。
        </>,
        <>
          <strong>需要手机号码吗？</strong>只有在会收到日本短信，或需要日本当地的人打电话给你时才需要，比如餐厅确认预约、诊所、房东。本页的服务商中，只有 Sakura
          Mobile 提供附日本电话号码和日本国内通话分钟数的 Voice + Data eSIM；其他服务商（包括 Klook）都只有数据服务，你原来的号码保留在另一张 SIM 卡上。
        </>,
        <>
          <strong>要开热点吗？</strong>如果笔记本电脑或同行者要共享网络，热点条款比标价更重要，首先要看 Holafly 每天 1 GB 的热点共享流量上限。
        </>,
        <>
          本页将常见建议与当前价格进行对比。所有无限流量套餐的价格和每日上限对比见{inlineLink(`${P}/japan-esim-unlimited`, "日本 eSIM 无限流量")}
          ；各流量档位的最低价格见{inlineLink("/guides/esim/cheapest-esim-japan", "日本最便宜的 eSIM")}
          {EN}排名；如果多人共用一个网络，请参阅{inlineLink(`${P}/best-pocket-wifi-japan`, "随身 Wi-Fi 指南")}。
        </>,
      ],
    },
    device: {
      label: "付款之前",
      h2: "确认手机支持 eSIM，而且没有被运营商锁定",
      intro: "有两个条件，每项检查都不到一分钟，只要有一个不满足，本页其他内容就用不上了。两项都要在付款前检查，而不是到了机场到达大厅再查。",
      steps: [
        {
          title: "手机有 eSIM 硬件吗？",
          desc: (
            <>
              iPhone 打开「设置 → 通用 → 关于本机」，滑到最下面：如果显示 <strong>EID</strong> 一项，就说明手机有 eSIM 硬件。iPhone XS（2018
              年）及之后的所有机型都有，但在中国大陆购买的 iPhone 出厂时不带 eSIM。Android 手机在「关于手机」页面同样能看到 EID。
            </>
          ),
        },
        {
          title: "手机是否已解除运营商锁定？",
          desc: "仍被原运营商锁定的手机，可能无法添加第二个 eSIM，需要你联系原运营商解锁，eSIM 服务商无法替你解决，所以要在出发前处理好，而不是在到达大厅里打电话。美国版 iPhone 14 及之后的机型只支持 eSIM，出厂即未锁定，不需要处理。",
        },
      ],
      after: (
        <>
          两项检查的完整说明和截图见{inlineLink("/guides/esim/does-esim-work-in-japan", "日本能用 eSIM 吗")}
          {EN}；如果你带的是 iPhone，也可以看{inlineLink("/guides/esim/japan-esim-iphone", "iPhone 专用版")}
          {EN}。
        </>
      ),
    },
    airalo: {
      label: "省事的默认选择",
      h2: "Reddit 网友怎么评价 Airalo 在日本的表现？",
      paras: [
        <>
          如果想省事，Airalo 是不错的默认选择，但不是最便宜的：按官网价格，
          {airalo7 ? `Airalo 的 ${airalo7.name} 为 ${airalo7.price}` : ""}
          {simbye7 ? `，而 Simbye 的 ${simbye7.name} 是 ${simbye7.price}` : ""}（核对日期 {d.prices}）。它的无限流量套餐每天前 3 GB 高速，超出后限速至 1
          Mbps。在日本使用时，可以出发前通过 Airalo App 安装，抵达后启用，日本页面写明主要网络是 SoftBank。入门套餐为 {f.fromLabel("airalo")}
          ，虽然已经不是列表中最便宜的，但仍然容易入手。
        </>,
        <>
          需要知道的限制：Airalo 只有数据服务，不能语音通话，也没有日本手机号码。如果需要本地号码，Sakura Mobile 的 Voice + Data eSIM
          提供号码，见我们的{inlineLink(`${P}/sakura-mobile-review`, "Sakura Mobile 评测")}。
        </>,
      ],
      cta: "获取 Airalo 日本 eSIM →",
    },
    holafly: {
      label: "无限流量",
      h2: "无限流量：Holafly",
      paras: [
        "Holafly 只提供无限流量套餐，这正是它的卖点：价格固定，忙碌的旅行日里不用盯着剩余流量。",
        <>
          价格已经变了：Holafly 不再是购买日本无限流量最便宜的选择。它最便宜的无限流量套餐是 {f.unlFrom("holafly")}，而 eSIM Go 是{" "}
          {f.unlFrom("esimgo")}，Airalo 是 {f.unlFrom("airalo")}。另外要看每天 1 GB 的热点上限，如果你打算给笔记本电脑开热点或和同行者共享，这一点很重要。Holafly
          在日本使用的 SoftBank 网络，在城市以外的覆盖也略逊于 docomo。
        </>,
      ],
      cta: "获取 Airalo 无限流量 eSIM →",
      note: (
        <>
          {holaflyNote}我们完整的{inlineLink("/guides/esim/holafly-japan-review", "Holafly 日本评测")}
          {EN}详细介绍了套餐条款。
        </>
      ),
    },
    esimgo: {
      label: "最佳经济之选",
      h2: "最佳经济之选：eSIM Go",
      paras: [
        <>
          eSIM Go（消费者品牌为 Breeze）的入门套餐为 {f.fromLabel("esimgo")}，比 Airalo 便宜；breezesim.com 的日本页面列出的网络中包括
          NTT docomo（核对日期 {d.spec}），这是城市以外覆盖范围最广的网络。
        </>,
        "如果行程为 1～2 周，且主要用于查看地图和聊天，入门价格低，又使用 docomo 网络，这就是选它的理由。如果需要日本手机号码或停留一个月以上，改看 Sakura Mobile。",
      ],
      cta: "获取 eSIM Go 日本 eSIM →",
    },
    simbye: {
      label: "我们的首选",
      h2: "为什么 Simbye 是我们在日本的首选？",
      body: (
        <>
          原因在于价格比较的结果：它的入门套餐是 {f.fromLabel("simbye")}，低于 eSIM Go 的 {f.fromLabel("esimgo")}，价格资料中列出的可用网络包括{" "}
          {f.network("simbye")}。只有数据服务，没有日本手机号码。{inlineLink("/guides/esim/simbye-japan-review", "Simbye 详细介绍")}
          {EN} →
        </>
      ),
      offer: {
        label: "Simbye 优惠：",
        text: "优惠码 {code} 所有 eSIM 套餐均可享 {percent}% 折扣：{plan} 定价 {list}，使用优惠码后 {price}。",
        cta: "获取 Simbye eSIM →",
      },
    },
    claims: {
      label: "说法核对",
      h2: "四条常见建议，逐一核对",
      items: [
        {
          q: "说法：出发前买 Airalo。现在还是合适的默认选择吗？",
          a: `是的，但要修正一点。Airalo 以 SoftBank 为主要网络，用自家 iOS App 安装。不过它不是便宜的选择：Airalo ${f.from("airalo")} 起，而 eSIM Go ${f.from("esimgo")} 起，Simbye ${f.from("simbye")} 起。选择 Airalo 主要是看重 App 和客服，而不是价格。`,
        },
        {
          q: "说法：无限流量就选 Holafly。现在的价格还值得吗？",
          a: `从价格看不值得。Holafly 最便宜的无限流量套餐是 ${f.unlFrom("holafly")}，Airalo 是 ${f.unlFrom("airalo")}，eSIM Go 是 ${f.unlFrom("esimgo")}。它的热点共享流量上限同样为每天 1 GB，如果要开热点，这一点很重要。`,
        },
        {
          q: "说法：无限流量就是不限量。细则是怎么写的？",
          a: "没有硬性上限，但没有一家服务商提供真正完全不计量的全速流量。Holafly 把热点限制为每天 1 GB。eSIM Go 的无限流量档位叫「Unlimited Essential」，用完每日高速额度后降速。Airalo 适用公平使用政策。Sakura Mobile 在手机上不限量，但按套餐天数限制热点。请看你要买的套餐的细则，而不是「无限」这个词。",
        },
        {
          q: "说法：去乡下就选 docomo。网络的选择重要吗？",
          a: "这条建议的方向是正确的。docomo 在乡村的覆盖范围最广，eSIM Go 和 Sakura Mobile 都使用 docomo 网络。Holafly 使用 SoftBank／KDDI，Airalo 以 SoftBank 为主要网络（另有两家，其日本页面未写明名称），在城市和主要旅游路线上表现很好。在真正偏远的山区或小岛上，不管买哪家，覆盖都会变弱。",
        },
      ],
    },
    verdict: {
      label: "结论",
      h2: "我们的结论",
      paras: [
        <>
          只需要数据的日本行程，<strong>我们的首选是 Simbye</strong>，{f.from("simbye")} 起。<strong>Airalo</strong>{" "}
          仍然是可靠、安装方便的默认选择，只是不是最便宜的。
        </>,
        `具体还要看特殊情况，另外有一条常见说法需要修正。预算紧或行程短的旅客，很难找到比 eSIM Go 的 ${f.from("esimgo")} 更低的入门价格。停留一个月以上或需要日本手机号码的人，应该看 Sakura Mobile。如果你看到「无限流量当然选 Holafly」的说法，购买前先核对价格：现在 Airalo 和 eSIM Go 的无限流量都更便宜。`,
        <>
          无论选哪家，都应<strong>在出发前购买</strong>：eSIM 可以在家里用自己的 Wi-Fi 安装，而机场柜台可能需要排队，营业时间也要与航班时间相符。
        </>,
        "如果行程的其他部分（门票、交通券、机场接送）已经在 Klook 预订，在同一笔订单中加购 eSIM，是抵达后最快上网的方式。它的商品页列出的流量档位和上面的服务商相同，只是没有经过核实的价格可用于排名。",
      ],
      airaloCta: "获取 Airalo 日本 eSIM →",
    },
    compare: {
      label: "对比",
      h2: "五个选项并排对比",
      headers: ["服务商", "最低价格", "流量", "网络", "结论"],
      rows: {
        airalo: { price: `${f.from("airalo")} 起`, data: "1～20 GB，另有无限流量", verdict: "省事的默认选择；不是最便宜的" },
        holafly: { price: `${f.from("holafly")} 起`, data: "只有无限流量", verdict: "已不是最便宜的无限流量" },
        esimgo: { price: `${f.from("esimgo")} 起`, data: "1～100 GB，另有无限流量", verdict: "起价低于 Airalo 和 Holafly" },
        sakura: { price: `${f.from("sakura")} 起`, data: "9～90 GB，另有无限流量", verdict: "长期停留或需要日本号码" },
        simbye: { price: `${f.from("simbye")} 起`, data: "1～50 GB，另有无限流量", verdict: "我们的首选；本对比中起价最低" },
      },
      klook: {
        name: "Klook Japan eSIM",
        data: klookData,
        network: klookNetwork,
        verdict: "不参与排名：Klook 价格随日期变化。",
        open: "打开 →",
        priceUnknown: klookPriceUnknown,
      },
      note: `价格为各服务商最便宜的套餐，读取自其官网，核对日期 ${d.prices}。Klook 一行不列价格，因为 Klook 价格随所选日期和套餐变化，所以不和其他服务商一起排名。它的流量档位和网络为商品页本身写明的内容，核对日期 ${d.klook}。`,
    },
    faq: {
      heading: "常见问题",
      items: [
        {
          q: "Reddit 网友推荐哪款日本 eSIM？",
          a: `Reddit 没有官方排名。日本 eSIM 帖子中反复出现的建议是：用量少就买小流量套餐，看视频或开热点就买无限流量，只有需要日本手机号码时才选 Sakura Mobile。按各服务商官网的 7 天价格（核对日期 ${d.r02}）对比，Simbye 两方面都最便宜：${simbye7 ? `${simbye7.name} ${simbye7.price}` : `${f.from("simbye")} 起`}${f.simbye7Unl ? `，无限流量 7 天 ${f.simbye7Unl}` : ""}。Saily 1 GB／7 天 ${f.saily.gb1d7}，Airalo ${airalo7 ? `${airalo7.name} ${airalo7.price}` : `${f.from("airalo")} 起`}，Japan Wireless eSIM${f.jw7 ? ` 5G Unlimited 7 天 ${f.jw7}` : ""}。`,
        },
        {
          q: "日本上网卡选 Klook eSIM 还是 Airalo？",
          a: `如果行程的其他部分已经在 Klook 预订，选 Klook eSIM；想用独立的 App，选 Airalo。Klook 的按天套餐使用 SoftBank 5G，总流量套餐使用 IIJ（docomo），无限流量每天前 10 GB 高速，超出后限速至 128 kbps（商品页核对日期 ${d.klook}），价格随日期变化。Airalo 使用 SoftBank，${airalo7 ? `${airalo7.name} ${airalo7.price}` : `${f.from("airalo")} 起`}，无限流量每天前 3 GB 高速，超出后限速至 1 Mbps。两者都只有数据服务。`,
        },
        {
          q: "日本 eSIM 用哪个网络最好？",
          a: `如果行程会前往城市以外的地区，选择 docomo：它在乡村的覆盖范围最广。SoftBank 和 au（KDDI）在城市和主要旅游路线上信号强。Simbye、eSIM Go、Sakura Mobile 的每天 3 GB 套餐和 Klook 的总流量套餐写明使用 docomo；Airalo 写明 SoftBank 为主要网络，Holafly 写明 KDDI／SoftBank（各服务商官网，核对日期 ${d.spec}～${d.airaloNet}）。`,
        },
        {
          q: "哪款日本 eSIM 才是真正不限量的？",
          a: `Japan Wireless eSIM 的 5G Unlimited 和 Holafly 写明手机上使用没有每日上限，但两者的热点都限制为每天 1 GB。其他套餐在每天的高速流量额度用完后会降速：Klook 10 GB 后，Saily 和 Ubigi 5 GB 后，Airalo 3 GB 后，Simbye 2 GB 后（各服务商条款，核对日期 ${d.speed}～${d.r02}）。地图、电车和聊天每天约 1 GB 就够，所以大多数行程不需要无限流量。`,
        },
        {
          q: "去日本旅行需要日本手机号码吗？",
          a: "通常不需要：纯数据 eSIM 就足以满足查看地图、查询列车、聊天和 App 通话，你原有的电话号码可以保留在另一张 SIM 卡上。只有餐厅、诊所或房东需要通过电话或短信联系你时，才需要日本号码。本页的服务商中，只有 Sakura Mobile 提供，需要选 Voice + Data eSIM。",
        },
      ],
    },
    related: [
      { href: `${P}/best-esim-japan`, title: "日本 eSIM 推荐 2026：方案比较与 Klook 日本 eSIM" },
      { href: "/zh-cn/guides/esim/airalo-japan-review", title: "Airalo 日本 eSIM 测评 2026：价格、网络与设置" },
      { href: "/guides/esim/cheapest-esim-japan", title: `日本最便宜的 eSIM 2026：经济之选${EN}` },
      { href: "/guides/esim/airalo-vs-holafly-japan", title: `日本 eSIM：Airalo 与 Holafly 哪个更好？${EN}` },
      { href: "/guides/esim/japan-esim-2-weeks", title: `日本 eSIM 两周：需要多少流量${EN}` },
      { href: "/guides/esim/how-to-set-up-esim-japan", title: `日本 eSIM 怎么买、安装和启用（2026）${EN}` },
      { href: `${P}/japan-esim-unlimited`, title: "日本 eSIM 无限流量推荐 2026：每天价格与实际降速门槛" },
      { href: `${P}/japan-esim-price-tracker`, title: "日本 eSIM 网卡价格 2026：每 GB 和每天比较" },
    ],
    banner: {
      title: "想选安装最省事的 eSIM？",
      desc: `Airalo 可以在出发前通过其 App 安装，${f.fromLabel("airalo")}。它不是最便宜的，Simbye ${f.from("simbye")} 起。`,
      cta: "获取 Airalo 日本 eSIM →",
    },
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnBestEsimJapanRedditPage({ updated }: { updated: PageUpdated }) {
  return <EsimRedditIntl locale="zh-cn" makeCopy={make} updated={updated} />;
}
