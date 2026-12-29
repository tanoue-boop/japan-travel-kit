import Link from "next/link";
import EsimPriceTrackerIntl, { CSV, linkCls, type TrackerCopy, type TrackerFigures } from "../../../../components/EsimPriceTrackerIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Simplified Chinese edition of /guides/esim/japan-esim-price-tracker (task jtk-20261216-TR03). Same
 * sections, tables, FAQ and buttons as the English page, in the same order; every price, date, GB and
 * day count is computed from data/esim-prices.json by components/EsimPriceTrackerIntl.tsx exactly as
 * the English page computes it. Nothing added, no first-hand claims.
 * Title term: 日本 eSIM 网卡价格 since R03 (17 Dec 2026; was 日本 eSIM 价格比较), the words of the Chinese
 * queries (日本esim 網卡 價格 / cost / pricing) that landed on the English page.
 * Klook ad id: spare list empty on 15 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = "（英文）";

const zhCn = (f: TrackerFigures): TrackerCopy => {
  const intro1 = `日本 eSIM 网卡 1 周 3–10 GB 为 ${f.week3to10}，1 周无限流量为 ${f.unl7}（截至 ${f.rechecked}）。`;
  const intro2 = `固定流量套餐每 GB 价格从 ${f.perGbTop?.perGb ?? "—"} 起（${f.fixedCount} 个套餐的中位数为 ${f.medianPerGb}），无限流量按 7 天套餐计算每天 ${f.unl7PerDay}。`;
  const intro3 = `可用 1 周以上的 10 GB 套餐中，最便宜的是 ${
    f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan}（${f.cheap10.price}）` : "—"
  }。本页收录 ${f.providers} 家服务商共 ${f.plans} 个套餐，价格都取自各服务商官网（Simbye、Sakura Mobile、Airalo、Holafly 于 ${f.rechecked} 重新核对，其他服务商于 ${f.first} 核对）。`;
  const perDayAnswer = `在日本使用无限流量，7 天套餐每天 ${f.unl7PerDay}（中位数 ${f.perDay7Med}），30 天套餐每天 ${f.perDay30Low} 起（中位数 ${f.perDay30Med}）；10 GB 套餐用于 1 周行程，折合每天 ${f.cheap10?.perDay7 ?? "—"}。`;
  const speedNote =
    "多数无限流量套餐用完每天的高速流量后会降速：Sakura Mobile 每天 3 GB 套餐超过 3 GB 后降为 200 Kbps，Klook 商品页则写明无限流量套餐每天 10 GB 以内为高速。";
  const airportAnswer = `在成田和羽田机场，AnyFone JAPAN 的机场门店销售 eSIM 套餐 ${f.airport.esimFrom} 起，10 GB／20 天 ${f.airport.gb10}（含税）；网上购买${
    f.cheap10 ? `时，${f.cheap10.provider} 的 10 GB 套餐为 ${f.cheap10.price}` : "更便宜"
  }。羽田机场第 3 航站楼有 24 小时的 eSIM GATE 自动售货机；Sakura Mobile 的旅游 eSIM（${f.airport.sakuraEsimFrom} 起，含税）提前订购后可在机场领取柜台领取。`;
  const unlimitedAnswer = f.breakEvenGb
    ? `1 周用量超过约 ${f.breakEvenGb} GB 时才划算：7 天无限流量套餐的中位数是 ${f.day7MedUnl}，相当于按 10 GB 套餐的每 GB 价格中位数 ${f.tenGbMedPerGb} 计算，购买 ${f.breakEvenGb} GB 的费用。`
    : `请比较 7 天无限流量套餐的中位数 ${f.day7MedUnl} 和 10 GB 套餐的中位数 ${f.tenGbMedPrice}。`;
  const wifiAnswer = `1 到 2 人使用时，eSIM 更便宜。Sakura Mobile 无限流量随身 WiFi 7 天每台 ${f.wifi7Yen}${f.wifi7Usd ? `（约 ${f.wifi7Usd}）` : ""}（含税），7 天无限流量 eSIM 的中位数则是每人 ${f.day7MedUnl}；3 人分摊时，随身 WiFi 的人均费用更低`;
  const answerShort = `每 GB 最低价格：${f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan}，每 GB ${f.perGbTop.perGb}` : "—"}。最便宜的 7 天无限流量：${
    f.unl7Top ? `${f.unl7Top.names.join("、")} ${f.unl7Top.price}` : "—"
  }（${f.last} 核对）。`;

  return {
    title: "日本 eSIM 网卡价格 2026：每 GB 和每天比较",
    desc: `日本 eSIM 网卡价格：1 周 3–10 GB ${f.week3to10}，无限流量 ${f.unl7}，每 GB ${f.perGbTop?.perGb ?? "—"} 起，附每天与 US$10 以下比较。`,
    datasetDesc: `${f.providers} 家服务商共 ${f.plans} 个日本 eSIM 套餐的价格，取自各服务商的官方日本页面；每个套餐都列出流量、天数、原币价格、美元换算、每 GB 美元价格、运营商网络、热点共享、电话号码、核对日期和来源网址。`,
    keywords: ["日本 eSIM 网卡价格", "日本 eSIM 价格比较", "日本上网卡", "eSIM 价格", "每 GB 价格"],
    crumbs: { best: "日本eSIM推荐", current: "日本 eSIM 网卡价格 2026：每 GB 和每天比较" },
    eyebrow: `价格核对日期 ${f.first}–${f.last}`,
    heroSubtitle: `日本 eSIM 价格追踪：${f.providers} 家服务商、${f.plans} 个套餐，每一条都在服务商官网的日本 eSIM 页面核对，并附上核对日期和链接。`,
    badges: [`${f.providers} 家服务商价格`, `${f.plans} 个套餐`, "免费下载 CSV", "每天或每月重新核对"],
    intro: [intro1, intro2, intro3],
    navPara: (
      <>
        本页整理 eSIM 的价格。如果要按运营商网络、无限流量的降速门槛、电话号码和热点共享选择服务商，请看{" "}
        <Link href="/zh-cn/guides/esim/best-esim-japan" className={linkCls}>日本eSIM推荐（7 个套餐的价格和网络比较）</Link>；各流量档最便宜的套餐和推荐，请看{" "}
        <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>最便宜的日本 eSIM{EN}</Link>；无限流量套餐的降速门槛，请看{" "}
        <Link href="/zh-cn/guides/esim/japan-esim-unlimited" className={linkCls}>日本 eSIM 无限流量</Link>比较。
      </>
    ),
    trip: {
      label: "按行程天数",
      h2: "日本 eSIM 用 3、5、7、10 或 14 天要多少钱？",
      para: `1 周行程中，最便宜的 10 GB 套餐是 ${f.trip7Fixed ? `${f.trip7Fixed.price}（${f.trip7Fixed.provider}）` : "—"}，最便宜的无限流量套餐是 ${
        f.trip7Unl ? `${f.trip7Unl.price}（${f.trip7Unl.provider}）` : "—"
      }；2 周则分别是 ${f.trip14Fixed} 和 ${f.trip14Unl}。只要套餐天数不少于行程天数，就算适用于该行程，因此同一个天数较长的套餐，可能同时是好几种行程天数的最低价。`,
      headers: ["行程天数", "10 GB 以上最低价格", "无限流量最低价格", "Simbye（10 GB／无限流量）", "Sakura Mobile（每天 3 GB／无限流量，含税）", "Klook eSIM"],
      answerLabel: "结论",
      answer: `1 周：10 GB ${f.trip7Fixed?.price ?? "—"}，无限流量 ${f.trip7Unl?.price ?? "—"}。${
        f.trip7Simbye ? `Simbye ${f.trip7Simbye.plan} 套餐（${f.trip7Simbye.price}）可用于 ${f.trip7Simbye.days} 天以内的任何行程。` : ""
      }`,
      daysCell: (n) => `${n} 天`,
      sakuraByDate: "在 Sakura 官网选择日期后显示",
      about: (a, b) => `约 ${a}／${b}`,
      klookCell: "在 Klook 选择天数和流量后显示价格",
      note: `最后核对：${f.recheckedIso}（Simbye、Sakura Mobile、Airalo、Holafly；最低价格栏中的其他服务商为 ${f.firstIso}）。最低价格栏包含天数不少于行程天数的 10 GB 以上固定流量套餐和所有无限流量套餐，均为使用优惠码前的标价。Sakura Mobile 的价格取自官方价目表（3 天和 5 天的价格要选择日期后才会显示）。Klook eSIM 要选择天数和流量后才显示价格，所以不参与排名。`,
      official: "官方页面：",
      sakuraEsim: "Sakura Mobile 旅游 eSIM",
      noteEnd: "；其他套餐的来源链接在下方完整表格的各行。",
    },
    bookingLead: "定好行程天数了吗？出发前先设置好 eSIM。",
    disclosure: {
      label: "推广链接声明：",
      text: "通过下方 Simbye、Sakura Mobile 和 Klook 的按钮购买时，我们会获得佣金。佣金只影响按钮上的文字，不影响价格排名：本页每张表都按价格排列，其他服务商则附上官网链接。“结论”行写的是我们的整体推荐，与价格排名分开。",
      link: "完整声明（英文）→",
    },
    matrix: {
      label: "按天数和流量",
      h2: "日本 eSIM 按流量大小要多少钱？",
      para: (
        <>
          1 周 3–10 GB 为 {f.week3to10}，1 周无限流量为 {f.unl7}。下表每一格是该天数和流量套餐的最低–最高价格；行程需要多少流量，请看{" "}
          <Link href="/zh-cn/guides/esim/japan-esim-data-plans" className={linkCls}>日本 eSIM 流量套餐指南</Link>。
        </>
      ),
      first: "行程天数",
      days: ["3 天", "5 天", "7 天", "10 天", "14 天（14–15 天套餐）", "30 天"],
      sizes: ["1–3 GB", "5 GB", "10 GB", "20 GB 以上", "无限流量"],
      answer: `7 天：3–10 GB ${f.week3to10}，无限流量 ${f.unl7}。10 天无限流量：${f.unl10}。可用 1 周以上最便宜的 10 GB：${
        f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan}，${f.cheap10.price}` : "—"
      }。`,
      plans: (n) => `${n} 个套餐`,
      note: `最后核对：${f.lastIso}（Simbye、eSIM Go、Airalo、Holafly、Sakura Mobile 每天核对；其他服务商为 ${f.firstIso}）。只计入正好是该天数的套餐；销售 14 天套餐的服务商很少，所以 14 天这一行也包含 15 天套餐。固定流量栏不含 Sakura Mobile 每天 3 GB 套餐；无限流量栏包含所有无限流量套餐，不论每天高速流量用完后的速度。均为使用优惠码前的标价。`,
      official: "官方页面：",
    },
    unit: {
      label: "每 GB 和每天",
      h2: "日本 eSIM 每 GB 要多少钱？",
      para: `在全部 ${f.plans} 个套餐中，每 GB 价格最低的是 ${
        f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan}（每 GB ${f.perGbTop.perGb}）` : "—"
      }。下表服务商中，每 GB 最低的是 ${f.unitPerGbTop ? `${f.unitPerGbTop.name}（${f.unitPerGbTop.perGb}，${f.unitPerGbTop.plan}）` : "—"}${
        f.unitUnlDayTop ? `，无限流量套餐每天价格最低的是 ${f.unitUnlDayTop.name}（${f.unitUnlDayTop.perDay}，${f.unitUnlDayTop.plan}）` : ""
      }。`,
      headers: ["服务商", "每 GB 最低价格", "7 天无限流量（每天）", "无限流量每天最低价格", "最便宜的套餐"],
      answer: `每 GB 最低：${f.unitPerGbTop ? `${f.unitPerGbTop.name}，${f.unitPerGbTop.perGb}（${f.unitPerGbTop.plan}）` : "—"}。无限流量每天最低：${
        f.unitUnlDayTop ? `${f.unitUnlDayTop.name}，${f.unitUnlDayTop.perDay}（${f.unitUnlDayTop.plan}）` : "—"
      }。`,
      daily: "按天计流量的套餐，不计算每 GB 价格",
      unlimitedOnly: "只销售无限流量套餐",
      klookName: "Klook eSIM",
      klookSub: "选择天数和流量后显示价格",
      notShown: "未按套餐显示",
      shownOnKlook: "在 Klook 显示",
      note: `最后核对：${f.lastIso}。每 GB 价格＝价格 ÷ GB；每天价格＝价格 ÷ 天数。Sakura Mobile 的每天 3 GB 套餐没有固定的总流量，所以不计算每 GB 价格。Klook eSIM 要选择天数和流量后才显示价格，所以不参与排名；其无限流量套餐每天 10 GB 以内为高速（商品页于 ${f.klookSpecsDate} 核对）。`,
      official: "官方页面：",
      klookTail: "，Klook eSIM 请点击该行的按钮查看",
      end: "。",
    },
    perDay: {
      label: "每天",
      h2: "日本 eSIM 每天要多少钱？",
      para: `${perDayAnswer}多数无限流量套餐用完每天的高速流量后会降速：Sakura Mobile 每天 3 GB 套餐超过 3 GB 后，到第二天前降为 200 Kbps；Klook 商品页则写明无限流量套餐每天 10 GB 以内为高速。`,
      headers: ["无限流量套餐天数", "每天最低价格", "每天价格中位数", "套餐数"],
      answer: `无限流量：7 天套餐每天 ${f.unl7PerDay}（中位数 ${f.perDay7Med}）；30 天套餐每天 ${f.perDay30Low} 起。天数越长的套餐，每天价格越低。`,
      rows: ["3 天", "5 天", "7 天", "10 天", "14–15 天", "30 天"],
      note: `最后核对：${f.recheckedIso}（其他服务商 ${f.firstIso}）。每天价格＝套餐价格 ÷ 天数；销售 14 天套餐的服务商很少，所以 14–15 天这一行包含两种天数。Sakura Mobile 每天流量用完后的速度取自`,
      sakuraPage: "其旅游 eSIM 页面",
      noteEnd: "；其他套餐的来源链接在下方完整表格的各行。",
    },
    unlimited: {
      label: "无限流量",
      h2: "在日本买无限流量 eSIM 是否划算？",
      body: (
        <>
          {unlimitedAnswer}相比之下，10 GB 套餐从 {f.tenGbLow} 起。7 天无限流量套餐为 {f.unl7}（中位数 {f.day7MedUnl}，每天{" "}
          {f.day7MedUnlPerDay}）；Airalo 适用合理使用政策，Klook 商品页则写明无限流量套餐每天 10 GB 以内为高速。本页追踪所有套餐的价格；哪些无限流量套餐每天用多少 GB
          后会降速、能否开热点，请看{" "}
          <Link href="/zh-cn/guides/esim/japan-esim-unlimited" className={linkCls}>日本 eSIM 无限流量</Link>比较；
          <Link href="/guides/esim/japan-esim-10-days" className={linkCls}>日本 eSIM 10 天{EN}</Link>和{" "}
          <Link href="/guides/esim/japan-esim-2-weeks" className={linkCls}>日本 eSIM 2 周{EN}</Link>则在各自页面逐一比较套餐。Holafly
          只销售无限流量套餐，套餐天数内每天可共享 1 GB 热点流量；各天数价格、运营商网络和限制请看{" "}
          <Link href="/guides/esim/holafly-japan-review" className={linkCls}>Holafly 日本评测{EN}</Link>。
        </>
      ),
    },
    monthly: {
      label: "1 个月",
      h2: "在日本买 1 个月的 eSIM 更便宜吗？",
      body: (
        <>
          每天价格确实更低；但按总价算，要停留足够久才划算。30 天无限流量套餐的中位数是 {f.day30MedUnl}（每天 {f.day30MedUnlPerDay}），7 天则是{" "}
          {f.day7MedUnl}（每天 {f.day7MedUnlPerDay}），所以 1 到 2 周的行程，选择与行程天数相符的套餐更便宜。这里的 30 天套餐都是仅限上网旅游套餐；长期停留需要日本手机号码的合约，请看{" "}
          <Link href="/guides/esim/japan-sim-card-long-term-stay" className={linkCls}>长期停留 SIM 卡指南{EN}</Link>。哪个 7 天套餐适合哪种用途、为什么经常被推荐，整理在{" "}
          <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" className={linkCls}>日本 eSIM Reddit 推荐整理</Link>。
        </>
      ),
    },
    wifi: {
      label: "其他选择",
      h2: "在日本 eSIM 比随身 WiFi 便宜吗？",
      before: `${wifiAnswer}（`,
      sakuraWifi: "Sakura Mobile 随身 WiFi",
      after: (
        <>
          ，{f.sakuraCheckedIso} 核对）。其他租赁公司的每天价格整理在{" "}
          <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" className={linkCls}>日本随身 WiFi</Link>。
        </>
      ),
    },
    airport: {
      label: "机场",
      h2: "在日本机场哪里可以买 eSIM？要多少钱？",
      answer: airportAnswer,
      headers: ["地点", "商品", "价格（含税）"],
      answerRow: `在机场门店购买的 eSIM 从 ${f.airport.esimFrom} 起；网上购买 10 GB 为 ${
        f.cheap10 ? `${f.cheap10.price}（${f.cheap10.provider}）` : "更便宜"
      }。`,
      anyfoneWhere: "AnyFone JAPAN 机场门店（新千岁、成田、羽田、中部）",
      rows: [
        ["eSIM 或 SIM 卡：无限流量 4 天，或 3 GB／10 天", f.airport.esimFrom],
        ["eSIM 或 SIM 卡：10 GB／20 天", f.airport.gb10],
        ["eSIM 或 SIM 卡：无限流量 7 天（热点共享 6 GB）", f.airport.unl7],
      ],
      haneda: ["羽田机场第 3 航站楼 2 楼到达大厅", "eSIM GATE 自动售货机，24 小时营业", "未标示"],
      sakura: ["Sakura Mobile 领取柜台（需提前订购）", "旅游 eSIM／旅游 SIM 卡", `${f.airport.sakuraEsimFrom} 起／${f.airport.sakuraSimFrom} 起`],
      note: `最后核对：${f.sakuraCheckedIso}（羽田自动售货机 ${f.hanedaCheckedIso}）。`,
      sources: "来源：",
      anyfoneList: "AnyFone JAPAN 价目表",
      sakuraEsim: "Sakura Mobile 旅游 eSIM",
      and: "和",
      travelSim: "旅游 SIM 卡",
      after: (
        <>
          。成田、羽田和关西机场各航站楼的柜台、自动售货机和营业时间，请看{" "}
          <Link href="/zh-cn/guides/esim/japan-airport-sim-cards" className={linkCls}>日本机场 SIM 卡</Link>。
        </>
      ),
    },
    summary: {
      header: `摘要 · 根据下方数据计算 · ${f.last}`,
      labels: ["每 GB 最低价格", "最便宜的 7 天无限流量", "最便宜的 7 天固定流量套餐", "每 GB 价格中位数（所有固定流量套餐）"],
      perGb: f.perGbTop ? `${f.perGbTop.provider}：每 GB ${f.perGbTop.perGb}（${f.perGbTop.plan}，${f.perGbTop.price}）` : "—",
      unl7: f.unl7Top ? `${f.unl7Top.names.join("、")}：${f.unl7Top.price}` : "—",
      fixed7: f.cheapest7Fixed ? `${f.cheapest7Fixed.provider} ${f.cheapest7Fixed.plan}：${f.cheapest7Fixed.price}` : "—",
    },
    full: {
      label: "按套餐",
      h2: "日本 eSIM 各天数价格：7、15、30 天和无限流量",
      para: (
        <>
          选择行程天数后，可按任一栏排序。默认按价格排列，无限流量视图则按每天价格排列。无限流量套餐和按天计流量的套餐无法用总流量比较，所以每 GB
          价格留空。如果想比较价格以外的条件再决定买哪一家，{" "}
          <Link href="/zh-cn/guides/esim/best-esim-japan" className={linkCls}>日本eSIM推荐</Link>把运营商网络、电话号码和热点共享与 7 天、15
          天价格并列比较。第一次购买吗？从购买到开通的 4 个步骤整理在{" "}
          <Link href="/zh-cn/guides/esim/how-to-set-up-esim-japan" className={linkCls}>日本 eSIM 设置教程</Link>。
        </>
      ),
      table: {
        views: { "7": "7 天", "15": "15 天", "30": "30 天", unlimited: "无限流量", all: "全部套餐" },
        provider: "服务商",
        data: "流量",
        days: "天数",
        price: "价格（美元）",
        perDay: "每天美元",
        perGb: "每 GB 美元",
        network: "运营商网络",
        checked: "核对日期",
        sortBy: (label) => `按${label}排序`,
        filter: "筛选套餐",
        unlimited: "无限流量",
        perDayCap: (gb) => `每天 ${gb} GB`,
        onSite: (orig) => `官网标价 ${orig}`,
      },
      note: `各行日期链接到读取价格的官方页面。${
        f.nonUsd.length ? `${f.nonUsd.join("、")} 价格按 ${f.fxDate} 欧洲央行参考汇率（1 USD = ${f.fxRates}）换算为美元，服务商官网上的价格写在下方。` : ""
      }均为使用优惠码前的标价；服务商标为特价的价格，会在备注中注明。`,
    },
    providers: {
      label: "按服务商",
      h2: `已核对的 ${f.providersListed} 家日本 eSIM 服务商`,
      headers: ["服务商", "套餐数", "每 GB 最低美元", "7 天无限流量", "最便宜的套餐", "运营商网络", "热点共享", "日本手机号码", "核对日期"],
      noPrice: "没有记录各套餐价格",
      official: "官方网站",
      note: (
        <>
          按各服务商每 GB 最低价格排列，只销售无限流量套餐的服务商排在后面，按 7 天价格排列。空白表示核对的页面没有公开该信息，我们不会凭推测填写。Airalo、Holafly、eSIM
          Go、Sakura Mobile、Simbye 的运营商网络、热点共享和电话号码信息于 {f.factsAuto}（Simbye 为 {f.factsSimbye}）核对，价格每天重新核对。{" "}
          <Link href="/zh-cn/guides/esim/airalo-japan-review" className={linkCls}>Airalo 日本 eSIM</Link>评测把 Airalo 的套餐与相同天数、流量的
          Klook eSIM、Simbye、Sakura Mobile 并列，并列出 Airalo 日本页面标示的运营商网络。
        </>
      ),
    },
    method: {
      label: "方法",
      h2: "价格的收集方式",
      items: [
        "只收录各服务商在自家网站销售的日本单一国家套餐。亚洲区域套餐、转售其他品牌的第三方预订平台，以及 Mobal 的按月付费语音＋上网套餐（按月计费，不是固定天数）都不收录。Maya Mobile 的日本页面销售的是全球无限流量套餐，所以加注后收录。",
        "Airalo、Holafly、eSIM Go、Sakura Mobile、Simbye 每天自动读取一次，核对日期是最后一次成功读取的日期。其他服务商由人工核对，每月 1 日重新核对。",
        <>
          价格为官网显示币种的标价。美元换算使用 {f.fxDate} 的欧洲央行参考汇率（
          <a href={CSV.fxSource} target="_blank" rel="nofollow noopener noreferrer" className={linkCls}>
            来源
          </a>
          ）。
        </>,
        "每 GB 价格＝价格 ÷ GB，四舍五入至小数点后两位。不做速度测试，也不写使用体验：只收录公开的价格和条款。",
      ],
    },
    dataSec: {
      label: "数据",
      h2: "下载和引用这份数据",
      para: (
        <>
          完整表格（每个套餐的原始价格和币种、美元换算和汇率、每 GB 价格、运营商网络、热点共享、电话号码、核对日期和来源网址）提供免费 CSV 下载：
          <a href={CSV.path} className={linkCls} download>
            japan-esim-prices.csv
          </a>
          （{f.plans} 行）。你可以按{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={linkCls}>
            CC BY 4.0
          </a>{" "}
          许可重复使用，并附上本页链接。
        </>
      ),
      citeLabel: "引用这份数据",
      cite: `Japan Travel Kit，“日本 eSIM 网卡价格 2026：每 GB 和每天比较”，https://www.japan-travel-kit.com/zh-cn/guides/esim/japan-esim-price-tracker（价格核对日期 ${f.first}–${f.last}）。`,
      short: `简短版本：${answerShort}`,
    },
    updates: {
      label: "更新",
      h2: "最后核对日期和更新方式",
      lead: `最后核对：${f.last}。`,
      after: "如果服务商在两次核对之间调整价格，以服务商官网为准，本表的价格就不再是最新价格；每一行都附上日期和链接，方便你查看。",
      para2: (
        <>
          想按行程类型而不是单纯按价格选择，请看 <Link href="/zh-cn/guides/esim/best-esim-japan" className={linkCls}>日本eSIM推荐</Link>；各流量档的最低价格请看{" "}
          <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>最便宜的日本 eSIM{EN}</Link>；行程需要多少流量请看{" "}
          <Link href="/zh-cn/guides/esim/japan-esim-data-plans" className={linkCls}>日本 eSIM 流量套餐指南</Link>；合理使用限制请看{" "}
          <Link href="/zh-cn/guides/esim/japan-esim-unlimited" className={linkCls}>日本 eSIM 无限流量</Link>比较。想把论坛上的建议和这些价格对照，请看{" "}
          <Link href="/zh-cn/guides/esim/best-esim-japan-reddit" className={linkCls}>日本 eSIM Reddit 推荐</Link>。如果要和成田、羽田或关西的{" "}
          <Link href="/zh-cn/guides/esim/japan-airport-sim-cards" className={linkCls}>日本机场 SIM 卡</Link>比较，该指南整理了各航站楼的柜台、自动售货机和营业时间。
        </>
      ),
    },
    faq: [
      { q: "日本 eSIM 网卡要多少钱？", a: `${intro1}${intro2}${intro3}` },
      { q: "日本 eSIM 每天要多少钱？", a: `${perDayAnswer}${speedNote}` },
      {
        q: "在日本买无限流量 eSIM 是否划算？",
        a: `${unlimitedAnswer}7 天无限流量套餐 ${f.unl7Lo} 起；Airalo 适用合理使用政策，Klook 商品页则写明无限流量套餐每天 10 GB 以内为高速。`,
      },
      { q: "在日本 eSIM 比随身 WiFi 便宜吗？", a: `${wifiAnswer}（sakuramobile.jp，${f.sakuraCheckedIso}）。` },
      { q: "在日本机场哪里可以买 eSIM？要多少钱？", a: `${airportAnswer}价格核对日期 ${f.sakuraChecked}。` },
    ],
    buy: { simbye: "查看 Simbye →", sakura: "查看 Sakura Mobile →", klook: "查看 Klook eSIM →", official: "官方网站" },
    sep: "",
    comma: "、",
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-cn/guides/esim/japan-esim-price-tracker") } });

export default function ZhCnJapanEsimPriceTrackerPage({ updated }: { updated: PageUpdated }) {
  return <EsimPriceTrackerIntl locale="zh-cn" makeCopy={zhCn} updated={updated} />;
}
