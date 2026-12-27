import JrPassGuideIntl, { type JrPassCopy, type JrPassHelpers } from "../../../../components/JrPassGuideIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * 简体中文 edition of /guides/transport/jr-pass-guide (task jtk-20261220-TR03). Layout and every
 * figure: components/JrPassGuideIntl.tsx. This file holds the Simplified Chinese words only —
 * the English page's sections in order, no fact or first-hand claim added.
 *
 * Title: "JR Pass 全国版 攻略" (Singapore / Malaysia), with 购买, 兑换 and 是否划算 in the body.
 */

const make = (h: JrPassHelpers): JrPassCopy => {
  const { yen, F, L, dates } = h;
  return {
    title: "JR Pass 全国版 攻略 2026：10 月新价格、购买兑换与是否划算",
    h1: (
      <>
        JR Pass 全国版 攻略 2026：10 月 1 日起新价格 <br />
        （7 天 ¥53,000）
      </>
    ),
    desc: "JR Pass 全国版 攻略：2026 年 10 月 1 日起 7 天 ¥53,000（原 ¥50,000）、14 天 ¥84,000、21 天 ¥105,000。绿色车厢、儿童价、购买兑换方式与是否划算。",
    crumb: "JR Pass 全国版 攻略",
    eyebrow: (u) => `${u} 更新`,
    heroSubtitle:
      "2026 年 10 月 1 日调价后的 JAPAN RAIL PASS 全部价格：7 天、14 天、21 天，普通车厢和绿色车厢，成人和儿童，以及哪里还能按旧价格购买。",
    badges: ["新旧价格对比", "成人和儿童", "是否划算的路线"],
    lead: (
      <>
        <strong>
          JR Pass 已于 2026 年 10 月 1 日涨价：通过 JR 指定旅行社购买，7 天、14 天、21 天的普通车厢分别为 ¥53,000、¥84,000、¥105,000（儿童 ¥27,000、¥42,000、
          ¥53,000），绿色车厢为 ¥74,000、¥116,000、¥147,000（儿童 ¥37,000、¥58,000、¥74,000）。
        </strong>{" "}
        比原来的 ¥50,000、¥80,000、¥100,000（绿色车厢 ¥70,000、¥110,000、¥140,000）高出 ¥3,000 至 ¥7,000；而 JR 集团官网目前仍按旧价格“限期”出售所有周游券，尚未公布结束日期。
        东京 → 京都 → 大阪 → 广岛 → 东京的环线行程，按 smartEX 的光号和樱花号票价计算，合计为 {yen(h.LOOP_HIROSHIMA)}，所以无论按哪个价格买，7 天周游券都不划算。价格来自
        japanrailpass.net、JR 集团 2026 年 4 月 9 日新闻稿和 smart-ex.jp，{dates.today} 核对。
      </>
    ),
    leadCtas: ["只去关西？JR 关西地区铁路周游券 →", "在 Klook 查看 JR Pass →", "周游券不划算？东京 → 京都车票 →"],
    klookNote: "通过 Klook 链接购买，我们会获得佣金，你无需支付额外费用。Klook 的价格随日期和币种变化，所以本页不列出。",
    leadLinks: (
      <>
        {L("/guides/transport", "日本交通指南", { red: true })}对地区周游券、地铁、公共巴士、机场列车和 JR Pass 进行了比较；想按车次查看上面的计算，请参考
        {L("/guides/transport/kyoto-to-tokyo-shinkansen", "京都到东京新干线", { red: true })}和
        {L("/guides/transport/tokyo-to-osaka-shinkansen", "东京到大阪新干线", { red: true })}攻略。
      </>
    ),
    lastChecked: (d) => `最后核对：${d}。官方来源：`,
    sourceSep: "；",
    sourceEnd: "。",
    sourceLabels: {
      price: "JAPAN RAIL PASS 价格（JR 集团）",
      release: "JR 集团新闻稿，2026 年 4 月 9 日（PDF）",
      jnto: "JNTO：2026 年调价",
      eastPass: "JR EAST PASS",
      hokurikuArch: "北陆拱型铁路周游券",
      tokyoWide: "JR 东京广域周游券",
      kansaiWide: "关西广域铁路周游券",
      kansaiArea: "WEST QR 关西地区铁路周游券",
      online: "网上购票",
      overseas: "海外旅行社购票",
      exchange: "领取和兑换地点",
      smartex: "smartEX 指定席票价表（JR 东海，PDF）",
      hokurikuOneway: "HOKURIKU One-way Ticket（JR 西日本）",
      special: "japanrailpass.net 希望号、瑞穗号附加车票",
    },
    answerLabel: "结论",

    price: {
      label: "价格",
      h2: "2026 年 JR Pass 全国版多少钱？",
      p1: (
        <>
          <strong>成人普通车厢 7 天 ¥53,000、14 天 ¥84,000、21 天 ¥105,000，这是通过日本境外的 JR 指定旅行社购买兑换券时的价格。</strong>{" "}
          绿色车厢为 ¥74,000、¥116,000、¥147,000，6 至 11 岁儿童约半价。这是 2026 年 10 月 1 日调价后的价格，所有销售渠道都收这个价格，因为价格由 JR 规定，任何渠道都不能打折。
          两大第三方预订平台的区别在于积分返还和退款规定，比较见{" "}
          {L("/guides/attractions/klook-vs-kkday-japan", "日本旅行 Klook 与 KKday 对比", { red: true })}。
        </>
      ),
      p2: (
        <>
          JR 集团在同一页面还公布了另一档更便宜的价格：在官网购买仍是普通车厢 <strong>¥50,000 / ¥80,000 / ¥100,000</strong>、绿色车厢 ¥70,000 / ¥110,000 /
          ¥140,000，也就是调价前的价格。两张表都在 {dates.today} 核对。
        </>
      ),
      head: ["周游券", "成人，旅行社（10 月 1 日起）", "儿童，旅行社", "成人，官网", "儿童，官网"],
      answer: "JR Pass 价格：7 天普通车厢成人在旅行社购买 ¥53,000（儿童 ¥27,000），在 JR 集团官网购买 ¥50,000。",
      rows: ["普通车厢，7 天", "普通车厢，14 天", "普通车厢，21 天", "绿色车厢，7 天", "绿色车厢，14 天", "绿色车厢，21 天"],
      note: "按 JR 集团的定义，“儿童”指使用周游券时年龄为 6 至 11 岁的人士（在付款日或开票日时为 11 岁也适用）。旅行社按照兑换券开具当天的银行卖出汇率，将价格折算为当地货币收取费用；官网价格以日元支付。",
    },
    trainPass: {
      h3: "日本的铁路周游券多少钱？",
      p: (
        <>
          <strong>全国版 JR Pass 7 天 ¥53,000（官网 ¥50,000）；地区 JR 周游券的价格为 ¥2,700 至 ¥50,000</strong>，涵盖使用 1 天的关西地区铁路周游券到使用 10 天的 JR EAST PASS 等产品。
          地区周游券在 2026 年 10 月 1 日没有调价，所以和全国版的价差比以前更大。每张周游券都有自己的攻略页，附适用范围地图和是否划算的计算。
        </>
      ),
      head: ["周游券（成人，普通车厢）", "价格", "天数", "适用地区"],
      answer: "日本全国：7 天 ¥53,000。地区性周游券：JR 东日本、北陆拱型、东京广域和关西地区的周游券均在 ¥35,000 以内。",
      rows: [
        { pass: "JAPAN RAIL PASS（全国版），普通车厢", price: "¥53,000（旅行社）/ ¥50,000（官网）", days: "7 天", where: "所有 JR 线路和大部分新干线" },
        { pass: "JR EAST PASS", price: "¥35,000 / ¥50,000", days: "5 / 10 天", where: "东北、新潟、长野、关东" },
        { pass: "北陆拱型铁路周游券", price: "¥35,000", days: "7 天", where: "东京 → 金泽 → 京都／大阪" },
        { pass: "JR 东京广域周游券", price: "¥16,000", days: "3 天", where: "关东一日游（日光、轻井泽、河口湖）" },
        { pass: "关西广域铁路周游券", price: "¥12,000", days: "5 天", where: "关西地区及新大阪至冈山的新干线" },
        { pass: "WEST QR 关西地区铁路周游券", price: "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700", days: "1 / 2 / 3 / 4 天", where: "京都、大阪、奈良、神户、HARUKA" },
      ],
      note: "五种地区周游券的 6 至 11 岁儿童均为半价；JR Pass 的儿童价见上表。关西地区铁路周游券 1 天、2 天和 4 天的价格，均为 JR 西日本公布的自 2025 年 12 月 19 日起适用的价格。",
      ctas: ["只去关西？JR 关西地区铁路周游券 →", "东京一日游？JR 东京广域周游券 →", "在 Klook 查看 JAPAN RAIL PASS →"],
      ctaNote: "Klook 按日期和币种自行定价出售全国版，请把日元总额和上表比较。通过 Klook 链接购买，我们会获得佣金，你无需支付额外费用。",
      sameDayHeading: "搭配 JR Pass 一起准备",
      sameDayCards: [
        {
          kind: "酒店",
          label: "东京站、丸之内周边酒店",
          why: "东海道和东北新干线都从东京站发车，使用周游券的那一周，第一晚和最后一晚住在这里最方便。",
          ctaLabel: "在 Klook 查看酒店价格 →",
        },
        {
          kind: "地区周游券",
          label: "JR 关西地区铁路周游券（WEST QR）",
          why: "如果这一周大部分时间都在京都、大阪和奈良，这张 JR 西日本周游券可以乘坐 HARUKA 和当地 JR 线路，价格只要全国版的一小部分。",
          ctaLabel: "在 Klook 查看关西地区铁路周游券 →",
          guideLabel: "JR 关西地区铁路周游券攻略",
        },
        {
          kind: "eSIM",
          label: "Klook 日本 eSIM",
          why: "指定席预约、列车时刻表和 JR 延误信息都在网上查询；从抵达机场起就能上网，使用周游券更方便。",
          ctaLabel: "查看 Klook eSIM →",
        },
      ],
    },
    wentUp: {
      h2: "JR Pass 涨价了吗？",
      p: (
        <>
          <strong>
            是的。2026 年 10 月 1 日（以购买地当地时间为准）上涨 ¥3,000 至 ¥7,000，各种周游券约涨 5% 至 6%：7 天普通车厢从 ¥50,000 涨到 ¥53,000。
          </strong>{" "}
          JR 集团于 2026 年 4 月 9 日公布，是 2023 年 10 月以来首次调价；同一份新闻稿也写明，自家网上购票服务的价格“在限定期间内保持不变”。下表是完整的调价内容：各周游券到 2026 年
          9 月 30 日为止的价格、旅行社现在的价格，以及官网目前仍在收取的价格。
        </>
      ),
      head: ["周游券", "天数", "至 2026 年 9 月 30 日", "2026 年 10 月 1 日起（旅行社）", "官网目前价格"],
      answer: "7 天普通车厢在旅行社从 ¥50,000 涨到 ¥53,000；官网仍是 ¥50,000。",
      car: ["普通车厢", "绿色车厢"],
      days: ["7 天", "14 天", "21 天"],
      cell: (a, c) => `${a}（儿童 ${c}）`,
      note: (
        <>
          先列成人价，括号内为儿童（6 至 11 岁）价。最后两列是 JR 集团在 japanrailpass.net 公布的两张价格表，{dates.price} 核对：一张是海外销售处开具兑换券的价格，一张是网上购票的价格。
          “至 2026 年 9 月 30 日”一列取自 JR 集团 2026 年 4 月 9 日新闻稿的“现行价格”列，因为官方价格页只显示当下的价格。新闻稿表示，网上价格保持不变的期间何时结束，会“一经决定立即公布”；
          截至 {dates.today} 尚未公布。价格页唯一的附注是“价格可能变动”，届时“以网上购票或兑换券开具时标示的价格为准”。
        </>
      ),
      beforeH3: "2026 年 10 月 1 日前买的 JR Pass 怎么办？",
      beforeP: (
        <>
          <strong>保持你当初支付的价格。</strong>JR 集团的价格页写明，价格变动时“以网上购票或兑换券开具时标示的价格为准”，所以不会被要求补差价。但期限照常计算：兑换券必须在开具日起三个月内兑换成周游券，
          所以 2026 年 9 月 30 日开具的兑换券须在 2026 年 12 月 29 日前兑换，而且最早只能在开始使用日的一个月前兑换（JR 集团，{dates.today}）。
        </>
      ),
      oldH3: "现在还能按旧价格买 JR Pass 吗？",
      oldP: (
        <>
          <strong>在 JR 集团官网可以，以 {dates.price} 的情况为准。</strong>上表的网上价格列就是调价前的价格，JR 集团没有公布截止日期；2026 年 4 月 9 日的新闻稿写明网上价格“在限定期间内保持不变”，
          结束时间决定后会公布。请把它当作限定期间的价格。适用的价格是你付款当天显示的价格，官方页面写得很清楚，所以这不是可以先保留、之后再回来买的价格。向海外旅行社购买则已经没有旧价格：
          这个渠道在 10 月 1 日（以购买地当地时间为准）就已调价。
        </>
      ),
    },
    whereToBuy: {
      label: "购买渠道",
      h2: "JR Pass 在哪里购买最便宜？",
      p: (
        <>
          <strong>
            在 JR 集团官网 japanrailpass.net 购买最便宜，7 天普通车厢 ¥50,000：比海外的 JR 指定旅行社便宜 ¥3,000，21 天绿色车厢最多便宜 ¥7,000。
          </strong>{" "}
          Klook 等第三方预订平台自行定价，日本国内的车站只列为领取和兑换地点。两个价格都由 JR 集团制定，并列在同一页。第三方预订平台提供的是它自己的结账流程：你熟悉的币种和付款方式、出问题时的客服，
          以及在 Klook 可以把地区周游券和新干线座位一起结账。这对一些旅客有价值，对另一些则完全没有。如果对你没有价值，就直接在官网购买。
        </>
      ),
      head: ["购买渠道", "7 天普通车厢，成人", "购买方式"],
      answer: "最便宜：官网 ¥50,000。海外旅行社收 ¥53,000；日本的车站只列为领取和兑换地点。",
      rows: [
        {
          channel: "官网（japanrailpass.net → JAPAN RAIL PASS Reservation）",
          price: "¥50,000（10 月前的价格，未公布结束日期）",
          how: "用本人名下的信用卡以日元支付，可为自己和最多 6 名同行者购买。抵达日本前可在网上预订新干线座位；周游券在 JR 服务处或可读取护照的售票机领取。",
        },
        {
          channel: "海外的 JR 指定销售处或旅行社（JTB、日本旅行（Nippon Travel Agency）、KINTETSU INTERNATIONAL、东武 Top Tours、JAL、JALPAK）",
          price: "兑换券 ¥53,000",
          how: "按兑换券开具当天的银行卖出汇率以当地货币收费。须在开具日起三个月内、开始使用日一个月前起，在日本兑换成周游券。",
        },
        {
          channel: "第三方预订平台（例如 Klook）",
          price: "平台自行定价，随日期和币种变化",
          how: "你付费买的是整体服务：熟悉的币种、平台客服，以及可一并购买地区周游券和新干线座位；请先把日元总额和官网的 ¥50,000 比较。",
        },
        {
          channel: "日本国内的 JR 车站",
          price: "未列为购买地点",
          how: "JR 集团只把车站列为领取和兑换地点。请在出发前购买。",
        },
      ],
      three: (
        <>
          价格表没有告诉你的三件事。官网的旧价格没有公布截止日期，而且只适用于付款当天，所以无法先保留。周游券持有者乘坐希望号所需的附加车票仅在日本境内销售，并于乘车日期前一个月开始发售，每趟列车的座位数有限。
          另外，如果行程都集中在同一个地区，地区周游券通常更便宜，价格差距也很明显：京都、大阪、奈良用{L("/guides/attractions/kansai-area-pass", "JR 关西地区铁路周游券")}，河口湖、日光、轻井泽等关东一日游用
          {L("/guides/transport/tokyo-wide-pass", "JR 东京广域周游券")}（¥16,000，连续 3 天），不坐东海道新干线的东京 → 金泽 → 京都、大阪环线用
          {L("/guides/transport/hokuriku-arch-pass", "JR 北陆拱型铁路周游券")}（¥35,000，7 天），东北、新潟、长野则用{L("/guides/transport/jr-east-pass", "JR 东日本铁路周游券")}
          （连续 5 天 ¥35,000，10 天 ¥50,000）。
        </>
      ),
      ctas: ["在 Klook 查 JR Pass 价格 →", "或关西广域铁路周游券 →", "JR 东京广域周游券 →", "北陆拱型铁路周游券 →"],
      ctaNote: "以上链接前往 Klook，购买后我们会获得佣金，你无需支付额外费用。Klook 的价格随日期变化，所以本页不列 Klook 价格，上面的数字都是 JR 集团的价格。",
    },
    worth: {
      label: "是否划算",
      h2: "涨价后 JR Pass 全国版还划算吗？",
      p: (
        <>
          <strong>
            对于首次赴日旅行，JR Pass 通常并不划算：东京 → 京都 → 大阪 → 广岛 → 东京的单程票价合计 {yen(h.LOOP_HIROSHIMA)}，比 7 天周游券 ¥53,000 便宜{" "}
            {yen(h.PASS_7 - h.LOOP_HIROSHIMA)}。
          </strong>{" "}
          只有一周内安排更多长途行程时，购买周游券才划算：东京 → 金泽 → 京都 → 广岛 → 东京环线（{yen(h.BIG_LOOP)}）超过官网价 ¥50,000 但不到 ¥53,000；从东京往返广岛和金泽各一趟（
          {yen(h.TWO_RETURNS)}）则两个价格都超过。
        </>
      ),
      head: ["一周内的路线", "单程票价合计", "对比 ¥53,000（旅行社）", "对比 ¥50,000（官网）", "结论"],
      answer: `东京、京都、大阪、广岛的环线行程：买单程车票（${yen(h.LOOP_HIROSHIMA)}）。7 天周游券只有一周内有两趟以上长途往返时才划算。`,
      trips: [
        "东京 → 京都 → 大阪 → 东京（黄金路线）",
        "东京 → 京都 → 大阪 → 广岛 → 东京",
        "东京 → 金泽 → 京都 → 东京",
        "东京 → 金泽 → 京都 → 广岛 → 东京",
        "一周内东京 ⇄ 广岛、东京 ⇄ 金泽各往返一趟",
      ],
      more: (n) => `比周游券贵 ${n}`,
      less: (n) => `比周游券便宜 ${n}`,
      onlineMore: (n) => `贵 ${n}`,
      onlineLess: (n) => `便宜 ${n}`,
      verdictBuy: "买周游券",
      verdictOnlineOnly: (p, d) => `仅按官网价 ${p} 时周游券划算，差 ${d}`,
      verdictSingle: "买单程车票",
      faresNote: (
        <>
          成人 1 名、单程、平季、普通车厢指定席。东京–京都 {yen(F.kyoto)}、东京–新大阪 {yen(F.osaka)}、东京–广岛 {yen(F.hiroshima)}、京都–广岛 {yen(F.kyotoHiroshima)}、新大阪–广岛{" "}
          {yen(F.osakaHiroshima)} 是只乘坐光号、回声号或樱花号的 smartEX 票价（票价表标注“2025 年 4 月 1 日现在”，{dates.today} 核对）；smartEX 在旺季加 ¥200、最旺季加 ¥400，
          像东京–广岛这样从东海道线跨到山阳线的行程则加倍。金泽 → 京都 {yen(F.kanazawaKyoto)} 是 JR 西日本面向访日游客的 HOKURIKU One-way Ticket（北陆新干线和经敦贺的雷鸟号），
          {dates.today} 核对；这两种列车也都可以用{L("/guides/transport/hokuriku-arch-pass", "北陆拱型铁路周游券")}乘坐。东京–金泽 {yen(F.kanazawa)} 是 JR 西日本的光辉号电子票价，
          {dates.kanazawa} 为{L("/guides/transport/tokyo-to-kanazawa", "东京到金泽攻略")}核对；京都 → 大阪 {yen(F.kyotoOsaka)} 是 JR 西日本票价表的 JR 普通票价，{dates.kyotoOsaka} 核对。
          {L("/guides/transport/tokyo-to-hiroshima-shinkansen", "东京到广岛新干线攻略")}有这段的希望号票价。如果是十天行程，
          {L("/guides/attractions/japan-10-day-itinerary", "日本 10 天行程")}把这些行程都算了进去：东京、京都、大阪加上广岛和宫岛一日游，JR 票价合计 ¥40,630，金泽版本则是 ¥23,380，
          两者都不到 7 天周游券的 ¥53,000。
        </>
      ),
      itineraries: (
        <>
          这张表只回答价格问题。这些行程在实际旅行中如何逐日安排，请看{L("/guides/attractions/japan-10-day-itinerary", "日本 10 天行程")}、
          {L("/guides/attractions/japan-14-day-itinerary", "14 天行程")}和{L("/guides/attractions/japan-3-week-itinerary", "3 周行程")}，每份行程都写明该路线买周游券是否划算；只坐一次东京–大阪的话，
          {L("/guides/transport/tokyo-to-osaka-shinkansen", "东京到大阪新干线攻略")}有所有票价和车次。14 天周游券的门槛是 ¥84,000，21 天是 ¥105,000。
        </>
      ),
      regional: (
        <>
          如果算出来不划算，答案通常是地区周游券，每张都有各自的是否划算攻略：京都、大阪、奈良用{" "}
          {L("/guides/attractions/kansai-area-pass", "JR 关西地区铁路周游券", { red: true })}，关东一日游用{" "}
          {L("/guides/transport/tokyo-wide-pass", "JR 东京广域周游券", { red: true })}，东北、新潟、长野用{" "}
          {L("/guides/transport/jr-east-pass", "JR 东日本铁路周游券", { red: true })}。想用自己的行程试算，请用下方的{" "}
          {L("/guides/transport/jr-pass-guide#jr-pass-calculator", "JR Pass 计算器", { red: true })}。
        </>
      ),
      cta: "路线超过 ¥53,000？在 Klook 查看 JR Pass →",
    },
    what: {
      label: "概要",
      h2: "JR Pass 是什么？",
      paras: [
        "JR Pass（Japan Rail Pass）是只有以短期滞在身份入境日本的外国游客才能购买的固定价格铁路周游券，可以不限次数乘坐由 JR 集团（日本全国性的铁路运营商）运营的列车、公共巴士和部分渡轮。",
        <>
          周游券适用的大部分新干线，以及所有 JR 普通列车和急行列车、JR 巴士线路，甚至广岛的宫岛渡轮都可以乘坐。实用的原则只有一个：<strong>出发前就买好</strong>。JR 集团列出两种购买方式：JR 集团官方网站和海外的 JR 指定旅行社；
          日本国内的车站只列为凭盖有“短期滞在（Temporary Visitor）”章的护照领取或兑换周游券的地点。
        </>,
        "JR Pass 于 1981 年推出，用来吸引外国游客。至今仍是访日游客最热门的旅行产品之一，但经过 2023 年的调价和 2026 年 10 月 1 日的小幅上涨，能不能省钱完全取决于你的行程。",
      ],
    },
    calc: {
      label: "计算器",
      h2: "你的路线买 JR Pass 划算吗？",
      p: (
        <>
          勾选实际会坐的 JR 长途区间、选择周游券天数，计算器会立刻把指定席单程车票合计和周游券价格比较，无需注册。往返都会坐的区间请标为往返；地铁、私铁和市内公交不要算进去：周游券从不适用于这些交通工具，
          所以不能算进是否划算。最常让游客弄错的私铁是从大阪难波去奈良和伊势的近铁：不管是不是特急，都不能用 JR Pass 乘坐，
          {L("/guides/transport/kintetsu-rail-pass#jr-pass", "近铁周游券")}攻略有和 JR 线路的比较。
        </>
      ),
      link: <>计算器在英文页面上：{h.LE("/guides/transport/jr-pass-guide#jr-pass-calculator", "打开 JR Pass 计算器", { red: true })}</>,
    },
    nozomi: {
      label: "希望号",
      h2: "JR Pass 可以坐希望号吗？",
      p: (
        <>
          <strong>必须另购希望号附加车票：东京–京都或东京–新大阪 ¥4,960，东京–广岛 ¥6,500，每坐一次都要买。</strong>{" "}
          仅凭 JR Pass 可以乘坐在同一条线路上稍慢一点的光号、回声号和樱花号，所以大部分持有者直接坐这些列车。如果这一周都在京都以西，JR 西日本的 7 天{" "}
          {L("/guides/transport/sanyo-sanin-area-pass", "山阳＆山阴地区铁路周游券", { red: true })}（¥23,000）可以乘坐新大阪–博多之间的希望号和瑞穗号，无需另购车票。
        </>
      ),
      head: ["区间（单程）", "希望号、瑞穗号附加车票"],
      answer: "持周游券坐希望号往返东京 ⇄ 京都要多付 ¥9,920；坐光号则无需多付。",
      sections: ["东京 – 京都", "东京 – 新大阪", "东京 – 广岛", "新大阪 – 博多（瑞穗号、希望号）", "东京 – 名古屋"],
      note: "绿色车厢、指定席和自由席价格相同。只出售给周游券持有者，在日本的 JR 售票机和售票处从乘车日一个月前开售；每趟列车的座位数有限，所以列车还有空位时也可能售罄。乘车前退票手续费 ¥340（指定席或绿色车厢）或 ¥220（自由席），遗失车票不退款。",
    },
    verdict: {
      label: "结论",
      h2: "什么时候该买、什么时候不用买",
      buyLabel: "符合以下情况就买 JR Pass",
      buy: [
        "一周内要跑好几段长途（例如东京–广岛–金泽）",
        "要坐火车去北海道、东北或九州等较远的地区",
        "会经常走回头路（坐新干线往返的一日游）",
        "希望随时乘坐周游券适用的列车，无须每次单独购票",
      ],
      skipLabel: "符合以下情况就不用买",
      skip: [
        "只待在东京，或只在关西（京都、大阪、奈良）",
        "只走一次经典黄金路线（东京–京都–大阪往返）",
        "整个行程只有一两次城市间移动",
        "最长的一段路程乘飞机更合适（东京–札幌、东京–福冈）",
      ],
      ctas: [
        "符合购买条件？在 Klook 查看 JR Pass →",
        "去东京以北？JR 东日本铁路周游券 →",
        "东京–金泽–大阪？北陆拱型铁路周游券 →",
        "只去关西？JR 关西地区铁路周游券 →",
        "随时订座用的日本 eSIM →",
      ],
      ctaNote: "通过 Klook 链接购买，我们会获得佣金，你无需支付额外费用。Klook 的价格随日期和币种变化，所以本页列出的价格都是 JR 各公司的价格。",
    },
    cheaper: {
      label: "不买周游券的话",
      h2: "有什么比 JR Pass 更便宜？",
      p: (
        <>
          <strong>如果只有一两段长途行程，就购买新干线单程车票，行程集中在一个地区就买地区周游券</strong>：东京周边用{" "}
          {L("/guides/transport/tokyo-wide-pass", "JR 东京广域周游券", { red: true })}（¥16,000，3 天），京都和大阪用{" "}
          {L("/guides/attractions/kansai-area-pass", "JR 关西地区铁路周游券", { red: true })}，东京 → 金泽 → 大阪用北陆拱型铁路周游券（¥35,000，7 天），我们的{" "}
          {L("/guides/transport/hokuriku-arch-pass", "北陆拱型铁路周游券与 JR Pass 对比", { red: true })}算出它比官网的 JR Pass 便宜 ¥15,000；不去东京、在关西 ⇄ 金泽之间的一周则用{" "}
          {L("/guides/transport/kansai-hokuriku-area-pass", "关西&北陆地区铁路周游券", { red: true })}（¥19,000，7 天）。如果你的路线买周游券不划算，有三种选择，通常组合使用最好：
        </>
      ),
      alternatives: [
        {
          name: "新干线单程车票",
          bestFor: "包括黄金路线在内的一两趟城市间移动",
          desc: `在车站售票机、售票处或 smartEX、eki-net 购买。东京–京都光号往返在 smartEX 是 ${yen(F.kyoto * 2)}（单程 ${yen(F.kyoto)}，指定席，平季），差不多只有旅行社 7 天周游券 ¥53,000 的一半；而且没有周游券时，普通车票就能坐希望号。`,
        },
        {
          name: "地区 JR 周游券",
          bestFor: "集中在一个地区的行程",
          desc: "较便宜、限定地区的周游券往往比全国版划算：关西广域铁路周游券（京都、大阪、姬路、冈山）、JR 九州铁路周游券，以及北陆拱型铁路周游券（东京–金泽–大阪）。行程只在一个地区时，先查这些周游券的价格。",
        },
        {
          name: "国内航班",
          bestFor: "很远的距离",
          desc: "东京–札幌或东京–福冈，乘坐廉价航空（乐桃、捷星、ANA／JAL 特价票）通常比火车便宜又快。越早购票，票价越低，也要把往返机场的时间算进去。",
        },
      ],
      single: (
        <>
          如果计算后发现购买单程票更划算，{L("/guides/transport/shinkansen-guide", "新干线车票购买方法", { red: true })}一步步比较 smartEX、车站和 Klook；
          {L("/guides/transport/how-to-book-shinkansen-tickets-online", "新干线车票网上购票", { red: true })}整理了四个 JR 网站和两个第三方预订平台；不用 JR Pass、想在 JR 官网购票，请按照
          {L("/guides/transport/smartex-guide", "smartEX 新干线订票教程", { red: true })}操作。想深入了解怎么坐新干线，请看{L("/guides/transport/shinkansen-guide", "新干线攻略", { red: true })}和
          {L("/guides/transport/tokyo-to-kyoto", "东京去京都交通对比", { red: true })}；回程则看{L("/guides/transport/kyoto-to-tokyo-shinkansen", "京都到东京新干线", { red: true })}攻略，
          里面列出从京都出发时周游券可乘坐哪些列车，以及希望号附加车票的价格。
        </>
      ),
      jrEast: (
        <>
          东京以北的行程，可以用{L("/guides/transport/jr-east-pass", "JR 东日本铁路周游券", { red: true })}代替 JR Pass：自 2026 年 3 月 14 日起，一张连续 5 天 ¥35,000 或 10 天 ¥50,000
          的周游券就能乘坐 JR 东日本所有线路，包括东北、秋田、山形、上越新干线，以及到上越妙高为止的北陆新干线。原来的东北地区和长野、新潟地区周游券已于 2026 年 3 月 13 日停售。它不能坐东海道新干线，
          所以只有行程都在东日本时才更便宜（JR 东日本，{dates.jrEast} 核对）。东京 → 仙台 → 新青森往返，分段购买单程指定席车票合计为 ¥40,780，所以 5 天周游券可以省 ¥5,780，
          {L("/guides/transport/jr-east-pass", "JR 东日本铁路周游券是否划算的计算", { red: true })}有逐段票价。
        </>
      ),
      gala: (
        <>
          冬天用 JR Pass 也能从东京去滑雪一日游：上越新干线从东京站直达滑雪场内的季节性车站 GALA 汤泽站。
          {L("/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", "从东京出发的 GALA 汤泽一日游", { red: true })}攻略列出列车时间、2026-27 雪季日期，以及哪些更便宜的 JR 东日本周游券也能乘坐。
        </>
      ),
    },
    regional: {
      label: "地区周游券",
      h2: "地区周游券比 JR Pass 便宜吗？",
      p: (
        <>
          <strong>如果行程都集中在同一个地区，地区周游券几乎都更便宜，价格差距也很明显。</strong>以下价格均为各铁路运营公司公布的价格，{dates.pass} 核对。JR 西日本的关西地区铁路周游券 4 天 ¥6,700，大约是旅行社 7 天全国版普通车厢
          ¥53,000 的八分之一；可以乘坐山阳新干线指定席的 5 天关西广域铁路周游券是 ¥12,000。2026 年 10 月调价的只有全国版，所以它和这三张的价差比 9 月时更大。关键不是“哪张更便宜”，
          而是价格更低的周游券能否覆盖你计划前往的地方。在九州，{L("/guides/transport/jr-kyushu-rail-pass", "JR 九州铁路周游券", { red: true })}的
          {L("/guides/transport/jr-kyushu-rail-pass#northern-kyushu-pass", "北九州周游券", { red: true })} 3 天 ¥15,000，全九州 3 天 ¥22,000，JR 九州在 2026 年没有调整这些价格；5 天和 7 天的价格，
          以及与博多至鹿儿岛中央、长崎之间的车票价格相比是否划算，请看{L("/guides/transport/jr-kyushu-rail-pass", "JR 九州铁路周游券价格", { red: true })}表。
        </>
      ),
      head: ["周游券", "价格（成人）", "天数", "适用范围"],
      rows: [
        {
          pass: "JAPAN RAIL PASS，普通车厢",
          operator: "JR 集团",
          price: "2026 年 10 月 1 日起向海外旅行社购买兑换券 ¥53,000 / ¥84,000 / ¥105,000；在官网购买仍是 ¥50,000 / ¥80,000 / ¥100,000",
          length: "7 / 14 / 21 天",
          adds: "全国 JR、大部分新干线（不含希望号、瑞穗号）、JR 巴士和宫岛渡轮",
        },
        {
          pass: "WEST QR 关西地区铁路周游券",
          operator: "JR 西日本",
          price: "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700",
          length: "连续 1 / 2 / 3 / 4 天",
          adds: "关西一带 JR 西日本的普通、快速和新快速列车，加上 HARUKA 自由席不限次数和 HARUKA 指定席两次。无论购买几天的周游券，都不能乘坐新干线",
        },
        {
          pass: "WEST QR 关西迷你周游券",
          operator: "JR 西日本",
          price: "¥3,000（儿童 ¥1,500）",
          length: "连续 3 天",
          adds: "仅限普通、快速和新快速列车。JR 西日本明确表示不能乘坐任何特急，包括 HARUKA",
        },
        {
          pass: "关西广域铁路周游券",
          operator: "JR 西日本",
          price: "¥12,000（儿童 ¥6,000）",
          length: "连续 5 天",
          adds: "以上全部，再加上新大阪–冈山的山阳新干线指定席，以及去城崎温泉、白滨和高松的列车",
        },
      ],
      note: (
        <>
          JAPAN RAIL PASS 的价格取自 japanrailpass.net 上 JR 集团的价格表，{dates.price} 核对；三张 JR 西日本周游券取自 westjr.co.jp，{dates.pass} 核对。请注意 JR Pass 有两个价格：7 天普通车厢网上购票比向海外旅行社取得兑换券便宜
          ¥3,000。另一项需要知道的变动：JR 西日本已于 2026 年 9 月 30 日停止销售旧版非 QR 版关西地区铁路周游券（¥2,800 至 ¥7,000）；在那天之前买的周游券在有效期内仍可使用，现在出售的是上面的 WEST QR 版，每种天数都便宜
          ¥100 至 ¥300。
        </>
      ),
      two: (
        <>
          表格看不出的两件事。第一，关西迷你周游券是三张中价格最低的，但不能乘坐 HARUKA。因此，只有在你愿意乘坐速度较慢的关空快速往返机场时，这张周游券才比关西地区铁路周游券更划算，我们的
          {L("/guides/attractions/kansai-area-pass", "JR 关西地区铁路周游券", { red: true })}攻略算过这笔账；如果酒店在难波而不在 JR 沿线，
          {L("/guides/transport/haruka-vs-nankai-rapit", "HARUKA 与南海 Rapi:t 比较", { red: true })}说明了为什么非 JR 的 Rapi:t 可能是更好的机场特急。东京地区对应的产品，是 JR 东日本面向关东一日游推出的 3 天周游券，请看
          {L("/guides/transport/tokyo-wide-pass", "JR 东京广域周游券攻略", { red: true })}。第二，游客在城市内真正需要的周游券，大多并非 JR 的产品，因此 JR Pass 无法用于这些交通：
          {L("/guides/attractions/hakone-free-pass", "箱根周游券", { red: true })}是小田急的，{L("/guides/attractions/osaka-attractions-pass", "大阪周游卡", { red: true })}是地铁加景点门票的通票，
          {L("/guides/attractions/tokyo-subway-ticket", "东京地铁通票", { red: true })}则可乘坐 JR Pass 不能用的两家地铁公司的线路。这些攻略各自列出运营公司的价格，所以这里不再重复。
        </>
      ),
      ctas: ["在 Klook 查看关西地区铁路周游券 →", "在 Klook 查看关西迷你周游券 →", "在 Klook 查看关西广域铁路周游券 →"],
      ctaNote: "以上三个链接前往 Klook，购买后我们会获得佣金，你无需支付额外费用。上面的价格是 JR 各公司的价格而不是 Klook 的，因为 Klook 的价格随日期变化。",
    },
    coverage: {
      label: "适用范围",
      h2: "JR Pass 可以坐什么？",
      coveredLabel: "可以乘坐",
      covered: ["大部分新干线（光号、樱花号、回声号；不含希望号、瑞穗号）", "全国所有 JR 普通和急行列车", "JR 巴士线路", "宫岛渡轮（广岛）"],
      notLabel: "不能乘坐",
      not: ["希望号和瑞穗号新干线（最快的车次）", "东京 Metro 和各城市地铁", "私铁（近铁、阪急等）"],
      ic: (
        <>
          市内交通不能使用 JR Pass，因此乘坐地铁、公共巴士或在便利店付款时，请使用{" "}
          {L("/guides/transport/ic-cards-japan", "Suica 或 PASMO 等 IC 卡", { red: true })}。
        </>
      ),
    },
    howTo: {
      label: "步骤",
      h2: "JR Pass 的购买、兑换及指定席预约方法",
      steps: [
        {
          title: "先决定购买渠道：差价 ¥3,000",
          desc: `出发前就要决定购买渠道：JR 集团的购买说明页面列出了两种方式，即 JR 集团官方网站和海外的 JR 指定旅行社，而日本国内的车站只列为领取和兑换地点。自 2026 年 10 月 1 日起，指定旅行社的 7 天普通车厢周游券是 ¥53,000；JR 集团官网同一张周游券仍是 ¥50,000（${dates.price} 核对）。这 ¥3,000 的差价，是 JR 集团公布的唯一省钱途径，所以除非你需要第三方预订平台的结账流程、币种或客服，否则请直接在官网购买。`,
        },
        {
          title: "保留预约编号或兑换券",
          desc: "网上购买会拿到领取周游券用的预约编号。通过旅行社购买后会获得兑换券。兑换券只是领取周游券的凭证，并非周游券本身，必须在开具日起三个月内兑换，且最早可在开始使用日前一个月兑换。兑换券遗失就不能换成周游券。",
        },
        {
          title: "在 JR 服务处或可读取护照的售票机领取周游券",
          desc: "JR 集团列出的地点包括成田机场、羽田机场第 3 航站楼、关西机场，以及从札幌到鹿儿岛中央的主要车站。请带上盖有“短期滞在（Temporary Visitor）”章或贴纸的护照；通过自动通关闸机入境时，必须主动提出申请才能取得。兑换券须在有工作人员值守的柜台兑换；通过官网预约购买的周游券，也可以在部分 JR 东日本和 JR 西日本车站设有护照读取功能的售票机上领取。",
        },
        {
          title: "订座并通过检票闸机",
          desc: "使用周游券可以免费预约适用列车的指定席。如果在官网购买，抵达日本前可以先在网上订座；到了日本，则在指定席售票机或绿色窗口（JR 售票处）订座。",
        },
      ],
      ctas: ["在 Klook 购买 JAPAN RAIL PASS →", "或改买 JR 关西地区铁路周游券 →"],
      ctaNote:
        "Klook 是作为第三方预订平台出售全国版，属于上方表格的旅行社列而不是官网列，所以点击前请先决定要用哪个渠道。本页不列 Klook 的价格：Klook 价格随日期变化，所以本页的价格都是 JR 各公司的价格。两个链接购买后我们都会获得佣金，你无需支付额外费用。",
    },
    esimLead: "决定好周游券之后，把地图和列车时刻放在手机里。",
    tips: {
      label: "实用提示",
      h2: "JR Pass 使用提示",
      items: [
        {
          title: "记得订座：免费",
          desc: "周游券可乘坐的新干线订座已包含在 JR Pass 内。热门线路请在官网（如果在官网购买）、指定席售票机或绿色窗口（JR 售票处）订座，确保有座位。",
        },
        {
          title: "坐光号，不坐希望号",
          desc: "没有希望号附加车票就不能坐希望号和瑞穗号。光号和樱花号可以用周游券乘坐，在同一条线路上行驶，只是稍慢：京都到东京光号 2 小时 39 分，希望号 2 小时 11 分（JR 西日本时刻表，2026 年 11 月 11 日）。",
        },
        {
          title: "城市出行搭配 IC 卡",
          desc: "JR Pass 只能用于 JR 线路。在 Suica 或 PASMO 充值 ¥3,000 至 5,000，用来乘坐东京 Metro、大阪 Metro、公共巴士和在便利店付款。",
        },
      ],
    },
    tripPrep: {
      label: "一起预订",
      heading: "买了 JR Pass 还要预订什么？",
      intro: "周游券只管火车，所以铁路旅行的其他准备很明确：你需要新干线停靠车站附近的住宿，也需要移动数据，因为所有订座和延误通知都在网页上。",
      items: [
        {
          label: "东京站、丸之内周边酒店",
          why: "周游券行程就是一连串新干线出发，东海道线和东北线都从东京站地下发车；住丸之内，移动日的早上只要坐电梯，不用拖着行李箱穿过市区。",
          ctaLabel: "在 Klook 查看酒店价格 →",
        },
        {
          label: "京都站周边酒店",
          why: "东海道线另一端也是同样道理，100 路和 101 路观光巴士从同一个站前广场发车，去机场的 HARUKA 也从同一批站台出发。",
          ctaLabel: "在 Klook 查看京都站周边酒店 →",
        },
        {
          label: "梅田、大阪站周边酒店",
          why: "大阪站是 JR 的枢纽：环状线、京都线、神户线和直通梦咲线的列车都在这里，周游券可乘坐的新干线停靠的新大阪则在御堂筋线两站外。",
          ctaLabel: "在 Klook 查看大阪站周边酒店 →",
        },
        {
          label: "Klook 日本 eSIM",
          why: "周游券做不到的事都在网上：为周游券可乘坐的光号订座、确认计划乘坐的列车是不是希望号，以及台风导致东海道线停运时查看 JR 的延误通知。",
          ctaLabel: "查看 Klook eSIM →",
        },
      ],
    },
    morePasses: [
      <>
        JR 西日本的地区周游券现在各有专页：{L("/guides/transport/jr-west-all-area-pass", "JR 西日本全地区铁路周游券", { red: true })}（一周内去博多和金泽）、
        {L("/guides/transport/sanyo-sanin-area-pass", "山阳＆山阴地区铁路周游券", { red: true })}和{L("/guides/transport/kansai-wide-area-pass", "关西广域铁路周游券", { red: true })}。
      </>,
      <>
        另有专页的地区周游券：{L("/guides/transport/okayama-hiroshima-yamaguchi-area-pass", "冈山、广岛、山口地区铁路周游券", { red: true })}、
        {L("/guides/transport/all-shikoku-rail-pass", "ALL SHIKOKU Rail Pass", { red: true })}（2026 年 12 月 1 日起新价格）、JR 东海的
        {L("/guides/transport/ise-kumano-wakayama-area-pass", "伊势、熊野、和歌山地区周游券", { red: true })}，以及
        {L("/guides/transport/mt-fuji-shizuoka-area-pass", "富士山、静冈地区周游券 Mini", { red: true })}。
      </>,
    ],
    faq: {
      label: "FAQ",
      heading: "常见问题",
      items: [
        {
          q: "2026 年 JR Pass 全国版多少钱？",
          a: `成人普通车厢 JR Pass 向海外 JR 指定旅行社购买，7 天 ¥53,000、14 天 ¥84,000、21 天 ¥105,000，这是 2026 年 10 月 1 日起的价格（原为 ¥50,000、¥80,000、¥100,000）；绿色车厢为 ¥74,000、¥116,000、¥147,000，6 至 11 岁儿童约半价。JR 集团官网仍按 ¥50,000、¥80,000、¥100,000（绿色车厢 ¥70,000、¥110,000、¥140,000）出售同样的周游券，且未公布结束日期。${dates.today} 于 japanrailpass.net 核对。`,
        },
        {
          q: "JR Pass 涨价了吗？",
          a: `是的。2026 年 10 月 1 日（以购买地当地时间为准）上涨 ¥3,000 至 ¥7,000，约 5% 至 6%：7 天普通车厢从 ¥50,000 涨到 ¥53,000，14 天从 ¥80,000 涨到 ¥84,000，21 天从 ¥100,000 涨到 ¥105,000；绿色车厢从 ¥70,000 / ¥110,000 / ¥140,000 涨到 ¥74,000 / ¥116,000 / ¥147,000。调价适用于向海外旅行社购买的周游券。JR 集团 2026 年 4 月 9 日的新闻稿表示，自家网上购票服务的价格“在限定期间内保持不变”，结束时间决定后会公布。${dates.today} 核对。`,
        },
        {
          q: "涨价后 JR Pass 全国版是否划算？",
          a: `对于首次赴日旅行，JR Pass 通常并不划算。东京 → 京都 → 大阪 → 广岛 → 东京的行程，按照 smartEX 光号、樱花号的单程票价，加上京都至大阪的 JR 普通票价计算，合计为 ¥43,160，比 7 天周游券的旅行社价 ¥53,000 和官网价 ¥50,000 都便宜。一周内从东京往返两趟长途，例如广岛和金泽（¥66,220），周游券才划算。票价于 smart-ex.jp 和 westjr.co.jp 核对，${dates.today}。`,
        },
        {
          q: "有什么比 JR Pass 更便宜？",
          a: `如果只有一两段长途行程，就购买新干线单程车票（东京–京都按 smartEX 光号价格单程 ¥13,650），行程都在一个地区就买地区 JR 周游券：JR EAST PASS 5 天 ¥35,000、北陆拱型铁路周游券 7 天 ¥35,000、JR 东京广域周游券 3 天 ¥16,000、关西广域铁路周游券 5 天 ¥12,000，WEST QR 关西地区铁路周游券 1 天 ¥2,700 起。价格于 jreast.co.jp 和 westjr.co.jp 核对，${dates.today}。`,
          links: [
            { en: "/guides/transport/jr-east-pass", label: "JR 东日本铁路周游券" },
            { en: "/guides/transport/hokuriku-arch-pass", label: "北陆拱型铁路周游券" },
            { en: "/guides/transport/tokyo-wide-pass", label: "JR 东京广域周游券" },
          ],
        },
        {
          q: "JR Pass 在哪里购买最便宜？",
          a: `JR 集团官网 japanrailpass.net：7 天普通车厢 ¥50,000，向海外 JR 指定旅行社取得兑换券则是 ¥53,000，各种周游券便宜 ¥3,000 至 ¥7,000。JR 集团没有把日本的车站列为购买地点，只列为领取和兑换地点。Klook 等第三方预订平台按日期和币种自行定价，请把日元总额和 ¥50,000 比较。无论在哪里买，都以付款当天显示的价格为准。${dates.today} 核对。`,
          links: [
            { en: "/guides/transport/tokyo-wide-pass", label: "JR 东京广域周游券" },
            { en: "/guides/attractions/kansai-area-pass", label: "JR 关西地区铁路周游券" },
            { en: "/guides/transport/jr-east-pass", label: "JR 东日本铁路周游券" },
          ],
        },
      ],
    },
    related: [
      { en: "/guides/transport/jr-kyushu-rail-pass", title: "JR 九州铁路周游券 2026：全九州、北九州、南九州价格" },
      { en: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "从东京出发的京都一日游：列车、费用和行程（2026）" },
      { en: "/guides/transport/hokuriku-arch-pass", title: "JR 北陆拱型铁路周游券 2026：价格、范围和是否划算" },
      { en: "/guides/attractions/japan-first-time-itinerary", title: "第一次去日本行程（2026）：9 天逐日安排" },
      { en: "/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线：时间、票价和 JR Pass" },
      { en: "/guides/transport/jr-east-pass", title: "JR 东日本铁路周游券 2026：新价格 ¥35,000、范围和是否划算" },
      { en: "/guides/transport/hokkaido-rail-pass", title: "JR 北海道铁路周游券（2026）：价格和是否划算" },
      { en: "/guides/transport/tokyo-wide-pass", title: "JR 东京广域周游券 2026：¥16,000、地图和是否划算" },
      { en: "/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到东京新干线：时间、票价和 JR Pass" },
      { en: "/guides/transport/tokyo-to-nagoya-shinkansen", title: "东京到名古屋新干线：时间、票价和 JR Pass" },
      { en: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "东京到广岛新干线 2026：票价和时间" },
      { en: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到广岛新干线（2026）：时间和价格" },
      { en: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽（2026）：光辉号时刻、座位和周游券是否划算" },
      { en: "/guides/attractions/takayama-shirakawago-tour", title: "白川乡、高山一日游 2026：3 个出发地和票价" },
      { en: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：东京、京都、大阪逐日安排" },
      { en: "/guides/attractions/kansai-area-pass", title: "JR 关西地区铁路周游券（2026）：价格、范围和是否划算" },
      { en: "/guides/attractions/hakone-free-pass", title: "箱根周游券价格 2026：新宿出发、2 天与 3 天对比" },
      { en: "/guides/attractions/japan-3-week-itinerary", title: "日本 3 周行程（2026）：21 天、JR Pass 和预订" },
      { en: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：两周逐日安排" },
      { en: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出发京都奈良一日游（2026）：该预订哪个行程" },
      { en: "/guides/attractions/hakone-day-trip-from-tokyo", title: "从东京出发的箱根一日游（2026）：时间表、费用和跟团游" },
      { en: "/guides/transport/shinkansen-guide", title: "新干线攻略 2026：车票、周游券和第一次乘坐须知" },
      { en: "/guides/transport/tokyo-to-kyoto", title: "东京去京都怎么走（2026）：最便宜和最快的方式" },
      { en: "/guides/transport/ic-cards-japan", title: "日本交通卡 2026：Suica、PASMO 使用方法" },
      { en: "/guides/money/cash-vs-card-japan", title: "在日本用现金还是刷卡（2026）：哪里能刷卡、哪里需要日元" },
      { en: "/guides/esim/best-esim-japan", title: "日本 eSIM 推荐 2026：上网卡对比" },
      { en: "/guides/transport", title: "所有日本交通攻略 →" },
    ],
    banner: {
      title: "你的路线买周游券划算吗？",
      desc: "如果一周内周游券可乘坐的 JR 票价合计超过 ¥53,000，就查 7 天、14 天或 21 天周游券的价格，普通车厢或绿色车厢都可以，也一并比较地区周游券。",
      cta: "查看 JR Pass 选项 →",
    },
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-cn/guides/transport/jr-pass-guide") } });

export default function ZhCnJrPassGuidePage({ updated }: { updated: PageUpdated }) {
  return <JrPassGuideIntl locale="zh-cn" makeCopy={make} updated={updated} />;
}
