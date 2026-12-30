import EsimSetupIntl, { type GuideLink, type SetupCopy, type SetupValues } from "../../../../components/EsimSetupIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Simplified Chinese edition of /guides/esim/how-to-set-up-esim-japan (task jtk-20261230-TR02). The same
 * checklist, 5 steps, where-to-buy table, mistakes, device tables, fixes, FAQ and partner buttons as the English
 * page, in the same order; prices are the English page's (data/esim-prices.json) and its check dates. Nothing
 * added, no first-hand claims. Layout: components/EsimSetupIntl.tsx.
 * Screen labels from Apple's zh-cn help pages (support.apple.com/zh-cn/118669, 118227, 109037, 108037) and Pixel
 * help in 中文（简体）, read 29 Dec 2026: 运营商锁定 / 无 SIM 卡限制, 检测到蜂窝网络套餐 / 继续 / 添加蜂窝网络套餐,
 * 启用旅行 eSIM, 蜂窝网络 / 蜂窝数据选项 / 数据漫游, 打开此线路, 网络和互联网 / SIM 卡, 关于手机 / SIM 卡状态, 漫游,
 * 移动数据. Labels not on those pages keep the English in brackets.
 * Title terms: 日本 eSIM 怎么设置 / 安装教程 (japan-wireless zh, ubigi zh on 29 Dec 2026).
 * Klook ad id: spare list empty on 29 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const zhCn = (v: SetupValues, G: GuideLink): SetupCopy => ({
  title: "日本 eSIM 怎么设置？购买、安装、开通 5 步教程 2026",
  h1: "日本 eSIM 怎么设置（2026）：购买、安装到开通的 5 步教程",
  desc: "日本 eSIM 怎么设置：出发前在线购买，连上 Wi-Fi 扫描二维码安装（约 2 分钟），到达日本后打开数据漫游即可上网。",
  crumbs: { best: "日本eSIM推荐", current: "日本 eSIM 怎么设置" },
  updated: (label) => `${label}更新`,
  heroSubtitle: "出发前购买，连上 Wi-Fi 扫描二维码安装，到达日本后打开数据漫游并启用线路。",
  badges: ["iPhone 和 Android", "漫游与 APN 问题排查"],
  shortAnswer: {
    label: "快速解答",
    text: `日本 eSIM 的购买及设置方法：出发前在线购买，在家连上 Wi-Fi 扫描二维码安装（约 2 分钟），抵达日本后启用该线路，并开启数据漫游（约 30 秒）。手机必须支持 eSIM（iPhone XS 及后续机型、Pixel 3a 及后续机型），且未被运营商锁定（Apple、Google 和 Simbye 安装指南，${v.setupDate}确认）。如果还没买，${
      v.s10 ? `Simbye 的 ${v.s10.name} 套餐 ${v.s10.price}，使用优惠码 ${v.code} 后为 ${v.s10.withCode}。` : "在这里比较的服务商中，Simbye 的标价最低。"
    }`,
    simbyeCta: `查看 Simbye eSIM${v.simbyeFrom ? `（${v.simbyeFrom} 起）` : ""} →`,
    or: "或",
    klookCta: "查看 Klook eSIM 价格 →",
    airaloCta: "查看 Airalo eSIM →",
    best: "按需求选日本 eSIM",
    note: `以上为推广联盟链接。价格于 ${v.checked}确认。`,
  },
  intro: (
    <>
      <strong>
        日本 eSIM 的购买及设置方法：出发前在线购买，在家连上 Wi-Fi 扫描二维码安装（Simbye 安装指南为约 2 分钟），抵达日本后只需开启该线路的数据漫游（约 30 秒）。
      </strong>
      {v.weekRange
        ? `一周旅行所需的 3～10 GB 上网套餐约 ${v.weekRange}：${v.week3} 到 ${v.week10}，价格于 ${v.checked}确认。`
        : v.from
          ? `日本上网套餐 ${v.from} 起（价格于 ${v.checked}确认）。`
          : ""}
      手机需要是支持 eSIM 的机型（iPhone XS 及后续机型、Pixel 3a 及后续机型），且未被运营商锁定；以下检查清单和 5 个步骤均适用于 iPhone 和 Android。如果你已经在日本，日本
      eSIM 的购买及设置方法也相同：在线购买，通过 Wi-Fi 安装，再启用线路。
    </>
  ),
  last: "最后确认：",
  checklist: {
    label: "检查清单",
    h2: "出发前怎么准备日本 eSIM？",
    lead: "购买前确认两件事（手机未被运营商锁定、支持 eSIM），在家连上 Wi-Fi 安装 eSIM，抵达当天开启 2 项设置：启用日本线路，并开启该线路的数据漫游。",
    headers: ["检查项", "iPhone", "Android（Google Pixel）", "时间"],
    rows: [
      {
        check: "快速解答",
        iphone: "未被运营商锁定且支持 eSIM 的 iPhone → 出发前在家用 Wi-Fi 安装 → 到达后启用线路并打开数据漫游",
        android: "具有 EID 且未被运营商锁定的手机 → 出发前在家用 Wi-Fi 安装 → 到达后启用 eSIM 并打开漫游",
        when: "购买前确认 2 项，出发前完成安装，抵达当天开启 2 项设置",
      },
      {
        check: "1. 手机未被运营商锁定",
        iphone: "设置 → 通用 → 关于本机：“运营商锁定”旁显示“无 SIM 卡限制”",
        android: "向原运营商确认手机已解锁",
        when: "购买前",
      },
      {
        check: "2. 手机支持 eSIM",
        iphone: "iPhone XS、XS Max、XR 及后续机型；设置 → 通用 → 关于本机中会显示 EID 编号",
        android: "设置 → 关于手机 → SIM 卡状态中显示“EID”（Pixel）",
        when: "购买前",
      },
      {
        check: "3. 在有 Wi-Fi 的地方安装",
        iphone: "Apple：激活 eSIM 时，iPhone 必须连接到 Wi-Fi 网络或个人热点",
        android: "连上 Wi-Fi：设置 → 网络和互联网 → SIM 卡 → 添加 SIM 卡（Add SIM）",
        when: "出发前在家",
      },
      {
        check: "4. 开启日本线路的数据漫游",
        iphone: "设置 → 蜂窝网络 → 日本线路 → 蜂窝数据选项 → 打开“数据漫游”",
        android: "设置 → 网络和互联网 → SIM 卡 → 日本 eSIM → 打开“漫游”",
        when: "到达后",
      },
      {
        check: "5. 到达当天启用",
        iphone: "出现通知时轻点“启用旅行 eSIM”（iOS 26），或设置 → 蜂窝网络 → 该线路 → “打开此线路”",
        android: "设置 → 网络和互联网 → SIM 卡 → 日本 eSIM → 使用 SIM 卡（Use SIM）",
        when: "到达后",
      },
    ],
    sources: [
      "Apple：出境旅行时使用 eSIM（英文）",
      "Apple：在 iPhone 上设置 eSIM（英文）",
      "Apple：查找 EID（英文）",
      "Apple：蜂窝数据漫游选项（英文）",
      "Google：查找 Pixel 的 EID（英文）",
      "Google：移动网络设置（漫游）（英文）",
    ],
  },
  ctaLeads: ["完成上述检查后，即可购买日本 eSIM：", "出发前在线购买："],
  steps: {
    label: "5 个步骤",
    h3: "iPhone 和 Android 的 5 个步骤",
    lead: "第 1～3 步出发前在家完成，第 4～5 步到达后进行。Apple 要求激活 eSIM 时连接 Wi-Fi 网络或个人热点，所以请在家中连接 Wi-Fi 后安装，不要等到抵达入境大厅后再安装。",
    headers: ["步骤", "iPhone", "Android（Google Pixel）", "所需时间"],
    rows: [
      {
        step: "快速解答",
        iphone: "出发前在线购买 → 连上 Wi-Fi 扫描二维码安装 → 到达后启用线路并打开数据漫游",
        android: "同样三步：购买、用 Wi-Fi 安装，到达后启用 eSIM 并打开漫游",
        time: "在家约 2 分钟，到达后约 30 秒",
      },
      {
        step: "1. 确认手机兼容性后购买",
        iphone: "iPhone XS、XS Max、XR 及后续机型；设置 → 通用 → 关于本机的“运营商锁定”旁显示“无 SIM 卡限制”。在线购买日本 eSIM，可通过电子邮件或服务商 App 获取二维码",
        android: "Pixel 3a 及后续机型可以同时使用实体 SIM 卡和 eSIM；手机是否已解锁请向原运营商确认。在线购买日本 eSIM，可通过电子邮件或服务商 App 获取二维码",
        time: "出发前任何一天",
      },
      {
        step: "2. 连上 Wi-Fi 安装",
        iphone: "“相机”App → 扫描二维码 → 轻点“检测到蜂窝网络套餐” → “继续” → “添加蜂窝网络套餐”（iOS 17.4 及后续版本也可以轻点服务商提供的链接）",
        android: "设置 → 网络和互联网 → SIM 卡 → 添加 SIM 卡 → 设置 eSIM（Set up an eSIM），再按服务商的步骤操作",
        time: "约 2 分钟，需连接 Wi-Fi",
      },
      {
        step: "3. 为 eSIM 命名，暂不启用",
        iphone: "把线路命名为“日本”或“旅行”。出发前显示“无服务”是正常的：eSIM 仅在日本境内才能连接网络",
        android: "同样：抵达日本前暂不启用新安装的 eSIM",
        time: "—",
      },
      {
        step: "4. 到达后启用线路",
        iphone: "出现通知时轻点“启用旅行 eSIM”，或设置 → 蜂窝网络 → 日本线路 → “打开此线路”",
        android: "设置 → 网络和互联网 → SIM 卡 → 日本 eSIM → 打开“使用 SIM 卡”（Use SIM）",
        time: "到达后",
      },
      {
        step: "5. 打开数据漫游，指定上网线路",
        iphone: "只为日本线路打开“数据漫游”；设置 → 蜂窝网络 → 蜂窝数据 → 日本线路",
        android: "为日本 eSIM 打开“移动数据”和“漫游”，并在“移动数据”中选择它",
        time: "约 30 秒",
      },
    ],
    sources: ["Apple：在 iPhone 上设置 eSIM（英文）", "Apple：出境旅行时使用 eSIM（英文）", "Google：在 Pixel 上使用双 SIM 卡（英文）", "Simbye：安装 eSIM（英文）"],
    timesNote: "（所需时间按 Simbye 的说明）。",
    more: (
      <>
        iPhone 设置界面的说明见{G("/guides/esim/japan-esim-iphone", "iPhone 日本 eSIM")}（5 个步骤和无法使用时的检查清单）；Galaxy 和 Pixel 的菜单见
        {G("/guides/esim/japan-esim-android", "Android 日本 eSIM")}。
      </>
    ),
  },
  buy: {
    label: "购买",
    h2: "怎么在线购买日本 eSIM？",
    paras: [
      <>
        按旅行天数和上网用量（天数和 GB）选套餐，在服务商网站或 App 付款后，二维码会通过电子邮件或在 App 中发送，无需邮寄实体卡。请在出发前几天、还能用家里 Wi-Fi
        的时候购买，这样第 2 步的安装就能在家完成。
      </>,
      <>
        先确认两件事：手机必须是支持 eSIM 的机型（iPhone 在设置 → 通用 → 关于本机中会显示 EID 编号），且未被运营商锁定（Apple 和 Google 支持页面，{v.setupDate}
        确认）。不同旅行天数所需流量（GB）请参考下方表格；所有服务商的对比见{G("/guides/esim/best-esim-japan", "日本eSIM推荐")}。
      </>,
    ],
  },
  where: {
    label: "在线、机场或门店",
    h2: "日本 eSIM 在哪里买？在线、机场和门店对比",
    lead: "建议出发前在线购买：三种购买渠道中，通常只有线上渠道销售 eSIM，而且没有营业时间限制。日本机场主要销售实体 SIM 卡和随身 WiFi（羽田第 3 航站楼有 1 台 24 小时 eSIM 自动售货机），电器零售店面向游客销售的 SIM 卡是实体 nanoSIM。",
    headers: ["购买渠道", "产品形式", "有日本电话号码吗", "价格", "营业时间"],
    rows: [
      {
        where: "出发前在线购买（推荐）",
        get: "eSIM：可通过电子邮件或服务商 App 获取二维码，出发前在家用 Wi-Fi 安装",
        number: "多数套餐只能上网；Sakura Mobile 的语音通话＋上网 eSIM 带日本电话号码（7 天 ¥10,340，含税）",
        price: `一周 3～10 GB ${v.weekRange ?? "—"}；无限流量一周 ${v.weekUnl} 起`,
        hours: "随时",
      },
      {
        where: "机场柜台和自动售货机",
        get: "主要是实体 SIM 卡和随身 WiFi；羽田第 3 航站楼有 24 小时 eSIM 自动售货机（eSIM GATE）",
        number: "仅限提前预订：Sakura Mobile 语音通话＋上网，需要在其柜台核验身份证件",
        price: "AnyFone JAPAN SIM，7 天无限流量 ¥7,150（含税）",
        hours: "成田：33 处，多数柜台 07:00–21:00；羽田：10 处，SIM 卡售货机 05:00–24:00",
      },
      {
        where: "电器店（BIC CAMERA、Kojima、Sofmap）",
        get: "Japan Travel SIM Unlimited for BIC SIM：au 网络的实体 nanoSIM，10、15 或 31 天",
        number: "没有：只能上网，不能打电话或收发短信",
        price: "由零售商自行定价（开放价格）：IIJ 没有公布固定价格",
        hours: "门店营业时间；手机必须未被运营商锁定并能用 nanoSIM",
      },
    ],
    checkedLine: `最后确认：${v.whereDate}（线上价格核实于${v.checked}；机场信息和 AnyFone ${v.airportDate}）`,
    sources: [
      "Simbye：日本 eSIM（英文）",
      "Sakura Mobile：预付费 eSIM（英文）",
      "成田机场：SIM 卡和 Wi-Fi 租赁（英文）",
      "羽田机场：手机租赁（英文）",
      "AnyFone JAPAN SIM（英文）",
      "IIJ：Japan Travel SIM Unlimited for BIC SIM（英文）",
    ],
  },
  landed: [
    <>到达时还没有 eSIM？仍然可以在线购买，用机场 Wi-Fi 安装，然后从上面的第 3 步继续。</>,
    <>
      各航站楼的柜台和营业时间见{G("/guides/esim/japan-airport-sim-cards", "成田机场 SIM 卡、羽田机场 SIM 卡")}。21:00 成田机场柜台关闭后才抵达？
      {G("/guides/esim/japan-airport-sim-cards#after-9pm", "成田机场 SIM 卡")}一节列出了届时仍在营业的服务点。如果手机完全不能用 eSIM，可以改用实体 SIM 卡或
      {G("/guides/esim/pocket-wifi-vs-esim-japan", "随身 WiFi")}。
    </>,
  ],
  mistakes: {
    label: "常见错误",
    h2: "日本 eSIM 有信号却不能上网怎么办？",
    lead: "通常是因为日本 eSIM 线路的“数据漫游”还没打开：根据 Simbye 的 iPhone 安装指南，这是游客最常漏掉的一步。以下另外五个常见原因，各调整一项设置即可解决。",
    headers: ["错误", "解决方法"],
    rows: [
      {
        mistake: "日本 eSIM 线路没有打开数据漫游",
        fix: "只为这条线路打开“数据漫游”。手机会将旅行 eSIM 接入的日本网络识别为漫游；Simbye 表示使用其预付费套餐时开启数据漫游不会额外收费",
      },
      {
        mistake: "日本 eSIM 已安装，但线路尚未启用",
        fix: "iPhone：设置 → 蜂窝网络 → 该线路 → “打开此线路”。Android：SIM 卡 → 该 eSIM → 使用 SIM 卡（Use SIM）",
      },
      {
        mistake: "仍在使用原 SIM 卡的移动数据",
        fix: "在“蜂窝数据”（iPhone）或“移动数据”（Android）中选择日本线路，并关闭“允许切换蜂窝数据”（Allow Cellular Data Switching）",
      },
      {
        mistake: "原 SIM 卡的数据漫游还开着",
        fix: "在原 SIM 卡线路上关闭：Apple 提醒，原有的 eSIM 仍然可能产生漫游费用",
      },
      {
        mistake: "出发前就测试连接",
        fix: "eSIM 仅在日本境内才能连接网络，所以出发前显示“无服务”是正常的。出发前安装，到达后再启用",
      },
      {
        mistake: "网速较慢或无法连接移动网络（APN）",
        fix: "大多数日本 eSIM 会自动配置 APN；如果没有，请填写服务商设置指南中的 APN（Sakura Mobile：plus.4g）",
      },
    ],
    sources: ["Simbye：在 iPhone 上安装 eSIM（英文）", "Simbye：安装 eSIM（英文）", "Apple：出境旅行时使用 eSIM（英文）"],
    tail: "详细的排查步骤请见下文。",
  },
  devices: {
    label: "兼容机型",
    h2: "哪些设备支持 eSIM？",
    lead: "eSIM 适用于 2018～2019 年以后推出的大多数手机和支持蜂窝网络的平板。购买套餐前请先在下面确认机型。任何设备最快的确认方法是打开设置：如果看到“添加 eSIM”（Android 为 Add mobile plan）选项，就可以使用。",
    headers: ["机型", "eSIM 支持"],
    groups: [
      {
        label: "iPhone",
        rows: [
          { model: "iPhone XS / XR", esim: "✓（1 个 eSIM）" },
          { model: "iPhone 11 系列", esim: "✓（1 个 eSIM）" },
          { model: "iPhone 12 系列", esim: "✓（1 个 eSIM）" },
          { model: "iPhone 13 系列", esim: "✓（2 个 eSIM）" },
          { model: "iPhone 14 系列", esim: "✓（2 个 eSIM）" },
          { model: "iPhone 15 系列", esim: "✓（2 个 eSIM）" },
          { model: "iPhone 16 系列", esim: "✓（2 个 eSIM）" },
        ],
        note: "Apple 列出的是 iPhone XS、XS Max、XR 及后续机型。在中国大陆，只有 iPhone 18 Pro、18 Pro Max、iPhone Duo、iPhone 17e 和 iPhone Air 支持 eSIM（Apple 支持，2026年11月17日确认）。在美国销售的 iPhone 14 及后续机型只支持 eSIM。",
      },
      {
        label: "Android 手机",
        rows: [
          { model: "三星（Samsung）Galaxy S20 及后续机型", esim: "✓" },
          { model: "Google Pixel 3 及后续机型", esim: "✓" },
          { model: "Sony Xperia 10 III 及后续机型", esim: "✓" },
          { model: "一加（OnePlus）12 及后续机型", esim: "✓" },
          { model: "摩托罗拉（Motorola）Razr 系列", esim: "✓" },
        ],
        note: "从运营商处购买的手机可能设有运营商锁，出发前请确认手机已解锁。",
      },
      {
        label: "iPad",
        rows: [
          { model: "iPad Pro（第 3 代及以后，2018–）", esim: "✓ 支持" },
          { model: "iPad Air（第 3 代及以后，2019–）", esim: "✓ 支持" },
          { model: "iPad mini（第 5 代及以后，2019–）", esim: "✓ 支持" },
          { model: "iPad（第 7 代及以后，2019–）", esim: "✓ 支持" },
          { model: "较早的 iPad 机型（2019 年以前）", esim: "✗ 不支持" },
          { model: "无线局域网版 iPad（所有机型）", esim: "✗ 不支持" },
        ],
        note: "只有无线局域网 + 蜂窝网络版 iPad 才支持 eSIM。如果设置里没有“蜂窝网络”菜单，就是无线局域网版。",
      },
      {
        label: "Android 平板",
        rows: [
          { model: "三星 Galaxy Tab S9 / S9+ / S9 Ultra", esim: "✓ 支持" },
          { model: "三星 Galaxy Tab S8 / S8+ / S8 Ultra", esim: "✓ 支持" },
          { model: "三星 Galaxy Tab S7 FE（5G 版）", esim: "✓ 支持" },
          { model: "Google Pixel Tablet", esim: "✓ 支持" },
          { model: "联想（Lenovo）Tab P12 Pro", esim: "✓ 支持" },
          { model: "Galaxy Tab S6 及更早机型", esim: "✗ 不支持" },
        ],
        note: "三星 在“连接 → SIM 卡管理器”（Connections → SIM manager），Pixel 在“网络和互联网 → SIM 卡”中找添加 eSIM 的选项。",
      },
    ],
  },
  settings: {
    label: "iPhone 和 Android",
    h2: "iPhone 和 Android 的 eSIM 设置在哪里？",
    paras: [
      <>
        iPhone 在<strong>设置 → 蜂窝网络</strong>；Google Pixel 在<strong>设置 → 网络和互联网 → SIM 卡</strong>；三星 Galaxy 在
        <strong>设置 → 连接 → SIM 卡管理器（SIM manager）</strong>，数据漫游在“连接 → 移动网络”（Mobile networks）（Apple、Google 和 Simbye，{v.setupDate}
        确认）。上面的 5 个步骤就是完整流程。
      </>,
      <>
        能同时用两个 eSIM 的 iPhone 机型、旅行线路的数据漫游开关等每个设置界面的说明，见{G("/guides/esim/japan-esim-iphone", "iPhone 日本 eSIM 设置步骤")}。Galaxy 和
        Pixel 的菜单，以及哪些 Android 手机支持 eSIM，见{G("/guides/esim/japan-esim-android", "Android 日本 eSIM：Galaxy 和 Pixel 步骤")}。支持蜂窝网络的 iPad 或
        Android 平板流程相同，设置界面的说明在下面。
      </>,
    ],
  },
  ipad: {
    label: "iPad",
    h2: "怎么在 iPad 上设置 eSIM？",
    lead: "流程和 iPhone 几乎一样。装了日本 eSIM 的支持蜂窝网络的 iPad 很适合导航和翻译：大屏幕更方便看车站地图、用相机翻译菜单，在免费 Wi-Fi 不稳定的新干线上也能用 LTE 看视频。",
    steps: [
      { title: "前往设置 → 蜂窝网络", desc: "打开 iPad 的“设置”App。如果左侧菜单有“蜂窝网络”，说明这台 iPad 支持 eSIM；如果没有，就是无线局域网版，不能用 eSIM。" },
      { title: "轻点“添加 eSIM”", desc: "选择“添加 eSIM”（较早的 iPadOS 为“添加蜂窝网络套餐”）。系统会提示你扫描二维码或手动输入信息。" },
      { title: "轻点“使用二维码”（Use QR Code）", desc: "在选项中选择使用二维码。iPad 的相机会打开，准备扫描 eSIM 服务商提供的二维码。" },
      { title: "扫描服务商提供的二维码", desc: "在 eSIM 服务商的 App、电子邮件或下载的 PDF 中打开二维码。把 iPad 对准，让相机读取，一般几秒内就能扫描完成。" },
      { title: "命名为“日本”，到达后再启用", desc: "给新的 eSIM 起个名字（例如“日本”）方便识别。到达日本前保持关闭，到达后再打开并选为蜂窝网络套餐。" },
    ],
  },
  tablet: {
    label: "Android 平板",
    h2: "怎么在 Android 平板上设置 eSIM？",
    paras: [
      <>
        eSIM 与设备绑定，所以平板需要单独的套餐（或者用手机的个人热点：各服务商对热点共享的规定写法不同，
        {G("/guides/esim/japan-esim-business", "日本出差用 eSIM", { plain: true })}指南按笔记本电脑共享热点做了比较）。在 <strong>三星 Galaxy Tab</strong> 上，于设置 →
        连接 → SIM 卡管理器（SIM manager）添加并扫描二维码，到达前保持关闭。<strong>Google Pixel Tablet</strong> 用设置 → 网络和互联网 → SIM 卡。Galaxy 和 Pixel
        的设置界面见上面链接的 Android 指南。
      </>,
      <>
        从运营商（T-Mobile、Verizon、EE 等）购买的平板可能设有运营商锁，无法使用日本 eSIM。直接从厂商或销售无锁设备的渠道购买的平板，几乎都能正常使用。手机也由同样两个条件决定，购买前要确认的硬件和运营商锁，见
        {G("/guides/esim/does-esim-work-in-japan", "日本能用 eSIM 吗（网络、频段和手机）")}。
      </>,
    ],
  },
  dual: {
    label: "双卡",
    h2: "原 SIM 卡能和日本 eSIM 一起用吗？",
    tips: [
      {
        title: "用日本 eSIM 上网，同时用原有手机号码接电话",
        desc: "在设置 → 蜂窝网络中，将原 SIM 卡设为默认语音线路（Default Voice Line），把日本 eSIM 设为默认数据线路（Default Data）。你仍可用原号码接听电话，移动数据则全部通过日本 eSIM。Android 请在设置 → 网络和互联网 → SIM 卡中，把日本 eSIM 设为移动数据的首选 SIM 卡。",
      },
      {
        title: "到达后把上网切换到日本 eSIM",
        desc: "到达后前往设置 → 蜂窝网络 → 蜂窝数据，选择日本 eSIM，所有上网就会走当地网络。原 SIM 卡仍可打电话和收发短信，但不会用来上网（避免漫游费用）。",
      },
      {
        title: "关闭原 SIM 卡的数据漫游",
        desc: "为避免意外产生漫游费用，前往设置 → 蜂窝网络 → [原 SIM 卡]，关闭“数据漫游”。这样可以避免原 SIM 卡尝试连接而意外产生漫游费用。",
      },
    ],
  },
  activate: {
    label: "启用时间",
    h2: "日本 eSIM 什么时候启用？",
    paras: [
      <>
        飞机降落后再启用，不要提前：eSIM 仅在日本境内才能连接网络。启用线路，开启该线路的数据漫游，并选为上网线路；Simbye 的指南说约需 30 秒。Simbye 的有效天数从这时才开始计算，这也是到达前保持关闭的另一个原因。
      </>,
      <>
        如果想继续用原 SIM 卡接电话和收短信，就让它和日本 eSIM 同时开着。把“蜂窝数据”的默认线路设为日本 eSIM，所有上网都会用日本套餐。
      </>,
    ],
  },
  trouble: {
    label: "问题排查",
    h2: "eSIM 连不上时先试什么？",
    items: [
      { title: "扫描后“eSIM 不能用”", desc: "重启手机。完全重启能清除大多数配置错误，解决大部分 eSIM 设置问题。" },
      { title: "启用后“没有信号”", desc: "检查 APN 设置。前往设置 → 蜂窝网络 → 蜂窝数据网络（Cellular Data Network），填写服务商设置指南中的 APN 信息。" },
      { title: "“二维码扫不出来”", desc: "手动输入激活码。大多数服务商会在二维码旁边另行提供可手动输入的激活码，直接输入即可。" },
      { title: "“手机提示运营商锁定”", desc: "你的设备有运营商锁。出发前请联系原运营商申请解锁，一般需要 24–48 小时。" },
    ],
  },
  fixLabel: "分步解决",
  fixes: [
    {
      title: "解决方法 1：eSIM 没有激活",
      steps: [
        "打开 eSIM 服务商的 App（Airalo、eSIM Go、Holafly 等）",
        "在 App 中找到日本套餐，查看激活状态",
        "如果 eSIM 显示已安装但尚未激活，轻点“激活”",
        "打开再关闭飞行模式，让手机重新搜索网络",
        "等待 30–60 秒，让设备连上网络",
      ],
    },
    {
      title: "解决方法 2：选错了上网线路（iPhone）",
      steps: [
        "打开设置 → 蜂窝网络",
        "轻点屏幕上方的“蜂窝数据”",
        "从列表中选择日本 eSIM 线路",
        "确认“允许切换蜂窝数据”（Allow Cellular Data Switching）已打开",
        "回到主屏幕测试连接",
      ],
    },
    {
      title: "解决方法 3：选错了上网线路（Android）",
      steps: [
        "打开设置 → 网络和互联网 → SIM 卡",
        "把日本 eSIM 选为移动数据的首选 SIM 卡",
        "需要时为这张 SIM 卡打开“移动数据”",
        "确认移动数据的首选 SIM 卡设置正确",
        "如果更改没有生效，请重启手机",
      ],
    },
  ],
  apn: {
    label: "解决方法 4",
    h2: "解决方法 4：日本 eSIM 的 APN 设置是什么？",
    lead: "主要的日本 eSIM 服务商大多会在安装时自动配置 APN。不过，如果不能上网而其他设置都没问题，可手动核对 APN 设置。各服务商的设置如下：",
    headers: ["服务商", "APN 设置"],
    providers: ["Airalo（主要为 SoftBank）", "eSIM Go（Docomo）", "Holafly（SoftBank）", "Sakura Mobile"],
    auto: "自动设置",
    iphone: (
      <>
        <strong>在 iPhone 上手动设置 APN：</strong>前往设置 → 蜂窝网络 → 蜂窝数据网络（Cellular Data Network）→ APN，填写上表中的 APN。除非服务商另有说明，用户名和密码留空。
      </>
    ),
    android: (
      <>
        <strong>在 Android 上手动设置 APN：</strong>前往设置 → 网络和互联网 → SIM 卡 → [你的 eSIM] → 接入点名称（Access Point Names）。轻点 + 图标添加新的 APN，输入服务商提供的 APN 参数。
      </>
    ),
  },
  locked: {
    label: "解决方法 5",
    h2: "解决方法 5：手机有运营商锁怎么办？",
    lead: "如果 eSIM 已正确安装并激活，手机仍显示“无服务”或“不支持 SIM 卡”，设备可能有运营商锁。也就是原运营商限制这部手机只能用自家的 SIM 卡。",
    steps: [
      {
        title: "确认手机是否已解锁",
        desc: "iPhone：前往设置 → 通用 → 关于本机 → 运营商锁定，显示“无 SIM 卡限制”就是没有锁。Android：插入其他运营商的 SIM 卡试试，能用就是没有锁。",
      },
      { title: "向运营商申请解锁", desc: "出发前联系原运营商。大多数运营商会为合约期已满的手机解锁，处理可能需要 1–5 个工作日。" },
      {
        title: "替代方案：租随身 WiFi",
        desc: <>如果来不及解锁，在机场或酒店租的{G("/guides/esim/pocket-wifi-vs-esim-japan", "随身 WiFi")}不受运营商锁定状态影响。</>,
      },
    ],
  },
  support: {
    label: "联系客服",
    h2: "还是不能用？该联系谁？",
    lead: "如果以上方法都无效，请联系服务商。大多数问题是设置问题而不是 eSIM 故障，客服可以重新提供 eSIM，或为从未成功连网的套餐退款。",
    headers: ["服务商", "客服渠道"],
    channels: ["App 内 24 小时在线客服", "电子邮件客服", "在线客服", "英文电话客服"],
  },
  recommend: {
    label: "推荐",
    h2: "应该选哪家 eSIM？",
    lead: "了解 eSIM 的安装方法后，接下来就是选择服务商。以下是我们推荐的日本 eSIM：",
    headers: ["适合", "服务商", "说明"],
    bestFor: ["综合推荐", "无限流量", "性价比", "长期停留"],
    from: (p) => {
      const i = p.indexOf(" / ");
      if (i > 0) return `${p.slice(0, i)} 起（${p.slice(i + 3)}）`;
      const m = /^(\S+) \((.+)\)$/.exec(p);
      return m ? `${m[1]} 起（${m[2]}）` : `${p} 起`;
    },
    dealCta: "查看套餐 →",
    reviewCta: "看评测 →",
    more: (
      <>
        不知道怎么选？{G("/guides/esim/best-esim-japan", "看完整对比 →")} 按旅行类型的价格，以及机场购买和出发前购买的对比，见{G("/guides/esim", "日本 eSIM 指南")}。
      </>
    ),
  },
  more: (
    <>
      如果手机不能用 eSIM，{G("/guides/esim/japan-sim-card-vs-esim-2026", "日本 SIM 卡与 eSIM 对比")}指南介绍实体 SIM 卡的选择。行程较长的话，安装前先确认有效期：
      {G("/guides/esim/japan-esim-2-weeks", "日本 eSIM 2 周")}列出了能用满 14 天的套餐。
    </>
  ),
  faq: [
    {
      q: "如何购买和设置日本 eSIM？",
      a: `出发前在线购买日本 eSIM，在家连上 Wi-Fi 扫描二维码安装，到达后启用线路，并只为这条线路打开数据漫游。Simbye 的安装指南说安装约 2 分钟、启用约 30 秒${
        v.weekRange ? `，一周 3～10 GB 约 ${v.weekRange}（价格于 ${v.checked}确认）` : ""
      }。手机必须支持 eSIM（iPhone XS 及后续机型；要同时用实体 SIM 卡和 eSIM 需 Pixel 3a 及后续机型），且未被运营商锁定（Apple 和 Google 帮助页面，${v.checklistDate}确认）。`,
    },
    {
      q: "日本 eSIM 应该出发前买、在机场买，还是在门店买？",
      a: `出发前在线买。成田（33 处）和羽田（10 处）主要销售实体 SIM 卡和随身 WiFi，柜台有营业时间；羽田第 3 航站楼有 1 台 24 小时 eSIM 自动售货机。在机场，AnyFone 的 JAPAN SIM 7 天无限流量为 ¥7,150（${v.airportDate}确认）。BIC CAMERA、Kojima 和 Sofmap 销售 IIJ 的 Japan Travel SIM Unlimited，是只能上网的实体 nanoSIM，由零售商自行定价（开放价格；IIJ，${v.whereDate}确认）。如果到达时还没有 eSIM，仍然可以在线购买旅行 eSIM，用机场 Wi-Fi 安装。`,
    },
    {
      q: "用日本 eSIM 需要打开数据漫游吗？",
      a: "需要，但只在日本 eSIM 线路上打开。手机会将旅行 eSIM 接入的日本网络识别为漫游，所以数据漫游关闭时会有信号却不能上网；Simbye 表示使用其预付费套餐时开启数据漫游不会额外收费。原 SIM 卡的数据漫游请保持关闭：Apple 提醒，原有的 eSIM 仍然可能产生漫游费用。",
    },
    {
      q: "日本 eSIM 应该出发前安装，还是到达后安装？",
      a: "出发前在家连上 Wi-Fi 安装：Apple 要求激活 eSIM 时连接 Wi-Fi 网络或个人热点。线路先保持关闭，到达后再启用并设为上网线路。请先确认服务商的有效期规则：少数套餐从安装时开始计算天数，而不是从到达时。",
    },
    {
      q: "我的手机能用日本 eSIM 吗？",
      a: `Apple 列出的是 iPhone XS、iPhone XS Max、iPhone XR 及后续机型；Google 表示 Pixel 3a 及后续机型可以同时使用实体 SIM 卡和 eSIM（Pixel 7 及后续机型如果运营商允许，可以同时使用 2 个 eSIM）。手机还必须未被运营商锁定：iPhone 在设置 → 通用 → 关于本机的“运营商锁定”旁会显示“无 SIM 卡限制”（${v.setupDate}确认）。`,
    },
  ],
  related: [
    { en: "/guides/esim/best-esim-japan", title: "" },
    { en: "/guides/esim/japan-esim-iphone", title: "iPhone 日本 eSIM 推荐（2026）：设置和推荐服务商" },
    { en: "/guides/esim/airalo-japan-review", title: "" },
    { en: "/guides/esim/pocket-wifi-vs-esim-japan", title: "日本随身 WiFi 和 eSIM：选哪个？" },
    { en: "/guides/esim/best-esim-japan-reddit", title: "" },
  ],
  banner: {
    title: "准备好选日本 eSIM 了吗？",
    desc: "Airalo、Holafly、eSIM Go 和 Sakura Mobile 的价格、网络和功能，一次对比。",
    cta: "查看 eSIM 完整对比 →",
  },
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-cn/guides/esim/how-to-set-up-esim-japan") } });

export default function ZhCnHowToSetUpEsimJapanPage({ updated }: { updated: PageUpdated }) {
  return <EsimSetupIntl locale="zh-cn" makeCopy={zhCn} updated={updated} />;
}
