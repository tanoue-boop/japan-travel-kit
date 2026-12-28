import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KyotoTransportationIntl, {
  CHECKED_ISO,
  L,
  OFFICIAL_REL,
  PASS_CHECKED_ISO,
  RECHECKED_ISO,
  SRC,
  arrivalItems,
  dl,
  sameDayItems,
  type KyotoTransportationCopy,
} from "../../../../components/KyotoTransportationIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/transport/kyoto-transportation (task jtk-20261229-TR02).
 * The same sections, tables, fares, check dates and Klook products as the English page; the layout
 * and the constants are components/KyotoTransportationIntl.tsx.
 *
 * Title: "京都交通攻略" with "公交", "地铁" and "一日券" (bring-you 简体, kyoto.travel cn; checked
 * 28 Dec 2026). The city bus is 市营公交车 (Kyoto City Bus), never 京都巴士 (the separate Kyoto Bus
 * company); the day ticket is 地铁巴士一日券, as on tokyo-to-kyoto. Chinese text stays on one JSX line
 * per run.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/kyoto-transportation";
const CHK = dl(CHECKED_ISO, LOCALE);
const PASS = dl(PASS_CHECKED_ISO, LOCALE);
const RE = dl(RECHECKED_ISO, LOCALE);
const EN = "（英文）";
const X = { target: "_blank", rel: OFFICIAL_REL } as const;

const TITLE = "京都交通攻略 2026：公交、地铁票价与一日券整理";
const H1 = "京都交通攻略 2026：京都公交 ¥230、京都地铁 ¥220–¥360 与地铁巴士一日券";
const DESC =
  "京都交通攻略 2026：京都公交 ¥230、京都地铁 ¥220–¥360，地铁巴士一日券 ¥1,100。可付现金或 ICOCA，另附京都站到各景点的路线。";

const faq = [
  {
    q: "京都的公交车免费吗？",
    a: "不免费。京都市营公交车对游客不免费。统一票价成人 ¥230、儿童 ¥120，EX100 和 EX101 观光特急巴士为 ¥500 和 ¥250。持地铁巴士一日券的乘客不用另外付费。",
  },
  {
    q: "京都的公交车可以付现金吗？",
    a: "可以。下车时用硬币或 ¥1,000 纸币付款；票款箱可以找零，但不收 ¥2,000、¥5,000、¥10,000 纸币，请在上车前先换开。ICOCA、Suica 等交通 IC 卡可在公交车和地铁使用；非接触式信用卡支付目前还不能用（京都市计划在 2028 年 3 月前引入）。",
  },
  {
    q: "2026 年京都有公交一日券吗？",
    a: "没有只限公交车的一日券。京都市已于 2023 年 9 月 30 日停售 ¥700 的公交一日券，2024 年 3 月 31 日以后也不能再用。现在能乘市营公交车的一日券是 ¥1,100（儿童 ¥550）的地铁巴士一日券，坐到第 5 次起比单次买票划算。JR 列车和岚电不能用。",
  },
  {
    q: "京都的公交车可以用 ICOCA 吗？",
    a: "可以。京都市营公交车接受 ICOCA、Suica 等交通 IC 卡：下车时把卡放在票款箱的读卡器上约 1 秒，余额不足的部分用现金补付。用卡乘车不会降低 ¥230 的票价，一日券是另外的车票，不能存进卡里。",
  },
  {
    q: "游客坐京都公交车会更贵吗？",
    a: "有可能，但现在还没有。京都市计划在 2027 年度内实行市民优先票价：市民 ¥200，其他乘客约 ¥350–¥400，须先获得国家批准，一日券则“研究中”。截至 2026 年 12 月 11 日，实际执行的只有市民和游客相同的 ¥230 统一票价。",
  },
];

const copy: KyotoTransportationCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: H1,
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "京都交通攻略" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: (
    <>京都交通一页整理：各种交通方式的票价、用现金或 IC 卡付款的方法，以及从京都站去各主要景点最快的公交车、地铁或电车。</>
  ),
  badges: [`${RE} 确认`, "各景点路线", "官方票价"],
  answer: (
    <>
      <strong>京都市营公交车成人统一票价 ¥230（儿童 ¥120），地铁按距离 ¥220–¥360，两者都可以付现金，或使用 ICOCA、Suica 等 IC 卡。</strong>
      公交车在下车时用硬币或 ¥1,000 纸币付款；票款箱可以找零，但不收 ¥2,000、¥5,000、¥10,000 纸币，非接触式信用卡支付目前也还不能用。计划中的双重票价（市民 ¥200，游客约 ¥350–¥400）最早在 2027 年度实行，{RE}尚未执行，所以游客和所有人一样付 ¥230。
    </>
  ),
  pay: {
    headers: ["付款方式", "市营公交车", "地铁"],
    rows: [
      ["推荐：现金或 IC 卡，公交 ¥230／地铁 ¥220–¥360", "下车时付款", "自动售票机，或刷 IC 卡通过检票口"],
      ["现金", "硬币或 ¥1,000 纸币，可以找零；不收 ¥2,000–¥10,000 纸币", "每个车站都有自动售票机"],
      ["IC 卡（ICOCA、Suica、PASMO、PiTaPa 等）", "可以，下车时刷一次", "可以"],
      ["非接触式信用卡支付", "暂不支持（计划 2028 年 3 月前引入）", "暂不支持（计划 2028 年 3 月前引入）"],
      ["地铁巴士一日券", "¥1,100（儿童 ¥550），不限次数", "包含"],
    ],
    note: (
      <>
        最后确认：{RE}。
        <a href={SRC.busFares} {...X}>京都市营公交车票价</a>、
        <a href={SRC.subwayFares} {...X}>地铁票价</a>、
        <a href={SRC.howToRideBusEn} {...X}>公交车乘车方法</a>
        和
        <a href={SRC.residentFare} {...X}>市民优先票价计划</a>
        （京都市交通局）。
      </>
    ),
  },
  routeAnswer: (
    <>
      <strong>从京都站出发，伏见稻荷（Fushimi Inari）坐 JR 奈良线 5 分钟；清水寺（Kiyomizu-dera）在周六、周日和节假日坐 ¥500 的 EX100 或 EX101 到五条坂 12 分钟，再步行 10 分钟；金阁寺（Kinkaku-ji）则坐地铁乌丸线到北大路（¥260），再换乘 ¥230 的 205 或 204 路公交车。</strong>
      祇园坐 EX100 为 17 分钟，银阁寺 30 分钟，岚山（Arashiyama）坐 JR 快速到嵯峨岚山约 11 分钟。市营公交车统一票价 ¥230，并不免费；地铁 ¥220–¥360；¥1,100 的地铁巴士一日券坐到第 5 次起划算。京都市计划中的非市民公交票价约 ¥350–¥400，{RE}尚未执行。所有路线都在
      <a href="#routes" style={L}>路线表 ↓</a>
      。
    </>
  ),
  gettingTo: (
    <>
      怎样先到京都，包括从东京坐新干线、从关西机场坐 HARUKA，以及 JR Pass 是否划算，票价整理在
      <Link href="/guides/transport" hrefLang="en" style={L}>日本交通指南{EN}</Link>
      。从关西机场入境时，HARUKA、去京都站的机场大巴和送到酒店的拼车接送，比较请看
      <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={L}>关西机场到京都{EN}</Link>
      。本页介绍到达京都市区后去各景点的路线；¥1,100 一日券按你当天的乘车次数是否划算，逐次计算在
      <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={L}>京都地铁巴士一日券划算吗？{EN}</Link>
      。
    </>
  ),
  routes: {
    label: "路线",
    h2: "从京都站怎么去各个景点？",
    intro: (
      <>伏见稻荷和岚山坐 JR，金阁寺坐地铁乌丸线再换乘公交车，清水寺、祇园和银阁寺在周六、周日和节假日坐 EX 巴士（其他日子坐 ¥230 的市营公交车）。乘车时间为各运营方公布的数字，不含等车时间。</>
    ),
    caption: (
      <>市营公交车、EX 巴士和地铁的票价与时间，以及伏见稻荷、清水寺的交通方式于 {RE} 确认；JR 嵯峨野线、圆町和东福寺路线于 {CHK} 确认（JR 西日本 JR Odekake、kyoto.travel）。地铁票价为 3–7 公里区间。</>
    ),
    headers: ["目的地", "路线", "乘车时间", "成人票价"],
    verdict: "推荐：伏见稻荷（5 分钟）和岚山（约 11 分钟）坐 JR，金阁寺坐地铁再换乘 ¥230 的公交车，清水寺、祇园和银阁寺在周六、周日和节假日坐 ¥500 的 EX 巴士。",
    rows: [
      { to: "清水寺", route: "周六、周日和节假日坐 EX100 或 EX101 到五条坂，再步行约 10 分钟", time: "约 12 分钟＋步行 10 分钟", fare: "¥500" },
      { to: "清水寺（市营公交车）", route: "从京都站坐 206 或 100 路市营公交车到五条坂，再步行约 10 分钟", time: "未公布", fare: "¥230" },
      { to: "清水寺（每天）", route: "JR 奈良线到东福寺，换乘京阪到清水五条，再步行约 20 分钟", time: "约 25 分钟＋换乘时间", fare: "JR＋京阪票价" },
      { to: "金阁寺", route: "地铁乌丸线到北大路，再坐 205 或 204 路公交车到金阁寺道", time: "约 15＋15 分钟", fare: "¥260＋¥230" },
      { to: "金阁寺（坐 JR）", route: "JR 嵯峨野线到圆町，再坐 204 或 205 路公交车到金阁寺道", time: "约 7–11＋9 分钟", fare: "JR 票价＋¥230" },
      { to: "伏见稻荷", route: "在 8–10 号站台坐 JR 奈良线到稻荷站，神社就在出口前面", time: "约 5 分钟", fare: "JR 票价" },
      { to: "岚山", route: "JR 嵯峨野线快速到嵯峨岚山，再步行约 8 分钟到渡月桥", time: "快速约 11 分钟", fare: "JR 票价" },
      { to: "祇园", route: "周六、周日和节假日坐 EX100 到祇园", time: "约 17 分钟", fare: "¥500" },
      { to: "银阁寺", route: "周六、周日和节假日坐 EX100 到银阁寺前", time: "约 30 分钟", fare: "¥500" },
      { to: "银阁寺（每天）", route: "地铁乌丸线到今出川，再换乘市营公交车。这是京都市为避开直达公交车给出的建议", time: "未公布", fare: "地铁＋¥230" },
    ],
    note: (
      <>
        最后确认：{RE}（市营公交车、EX 巴士、地铁、伏见稻荷和清水寺各行；JR 嵯峨野线和圆町各行为 {CHK}）。来源：
        <a href={SRC.fareBusJa} {...X}>京都市营公交车票价</a>、
        <a href={SRC.fareTikaJa} {...X}>京都地铁票价</a>、
        <a href={SRC.limitedExpressJa} {...X}>EX100／EX101 观光特急巴士</a>、
        <a href={SRC.jrOdekake} {...X}>JR 西日本 Odekake</a>、
        <a href={SRC.kyotoTravel} {...X}>kyoto.travel</a>、
        <a href={SRC.inari} {...X}>伏见稻荷大社交通</a>、
        <a href={SRC.kiyomizu} {...X}>清水寺交通</a>
        。
      </>
    ),
    more: (
      <>
        这些路线怎样排进实际的一天，请看
        <Link href="/guides/attractions/things-to-do-kyoto" hrefLang="en" style={{ fontWeight: 600 }}>京都必做的事{EN}</Link>
        ，或按顺序参考
        <Link href="/guides/attractions/kyoto-1-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>京都一日游行程{EN}</Link>
        、
        <Link href="/guides/attractions/kyoto-2-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>京都两日游行程{EN}</Link>
        和
        <Link href="/guides/attractions/kyoto-3-day-itinerary" hrefLang="en" style={{ fontWeight: 600 }}>京都三日游行程{EN}</Link>
        。坐 JR 到稻荷，也是
        <Link href="/guides/attractions/fushimi-inari-tour" hrefLang="en" style={{ fontWeight: 600 }}>伏见稻荷导览指南{EN}</Link>
        计算登山时间的起点。在岚山，
        <Link href="/zh-cn/guides/attractions/sagano-romantic-train-tickets" style={{ fontWeight: 600 }}>嵯峨野观光小火车</Link>
        从嵯峨岚山站步行不远处出发。
      </>
    ),
  },
  quick: {
    label: "快速解答",
    stats: [
      ["多数游客的最佳选择", "地铁＋JR，公交车只坐最后一段"],
      ["地铁巴士一日券", "¥1,100（成人）"],
      ["IC 卡可用于", "公交车、地铁、JR、岚电"],
    ],
    cta: "在 Klook 购买 Suica IC 卡 →",
  },
  fares: {
    label: "总览",
    h2: "京都公交车、地铁和电车票价是多少？",
    intro: (
      <>市营公交车统一 ¥230，EX100 和 EX101 为 ¥500，地铁按距离 ¥220–¥360，岚电统一 ¥250。每段行程中距离长的部分坐电车或地铁，最后一段才坐公交车；每条线路分别收费。</>
    ),
    caption: (
      <>单程票价：市营公交车、EX 巴士和地铁于 {RE} 向京都市交通局确认；京阪和京福电气铁道于 {CHK} 确认。</>
    ),
    headers: ["交通方式", "适合用途", "成人", "儿童", "IC 卡"],
    rows: [
      { mode: "市营公交车（统一票价区）", useFor: "去寺院的最后一段", adult: "¥230", child: "¥120", ic: "可以" },
      { mode: "观光特急巴士 EX100／EX101", useFor: "京都站到清水寺、祇园和银阁寺，周六、周日和节假日运行", adult: "¥500", child: "¥250", ic: "可以" },
      { mode: "地铁（乌丸线和东西线）", useFor: "南北向和东西向干线的快速移动", adult: "按距离 ¥220–¥360", child: "¥110–¥180", ic: "可以" },
      { mode: "京阪：祇园四条到伏见稻荷", useFor: "不坐公交车，从市中心到神社", adult: "¥240", child: "未确认", ic: "可以" },
      { mode: "京阪：祇园四条到清水五条", useFor: "从鸭川边步行去清水寺的路线", adult: "¥180", child: "未确认", ic: "可以" },
      { mode: "岚电（京福），全线", useFor: "从四条大宫或东西线去岚山", adult: "统一 ¥250", child: "¥120", ic: "可以" },
      { mode: "JR 在来线列车和阪急", useFor: "伏见稻荷、岚山、大阪", adult: "按距离计价：请查运营方", child: "按距离计价", ic: "可以" },
    ],
    note: (
      <>
        最后确认：{RE}（京都市交通局各行）。本站确认的官方来源没有列出这些区间的 JR 和阪急票价，因此不刊登。出发前请使用运营方的票价查询。出租车和租借自行车也因同样原因未列入。城市之间的电车，包括 JR、阪急、京阪和新干线及其票价，请看
        <Link href="/guides/transport/osaka-to-kyoto" hrefLang="en">大阪到京都{EN}</Link>
        。
      </>
    ),
    carH3: "在京都不开车方便出行吗？",
    carPara: (
      <>
        方便。在京都不需要开车：本页所有景点都有从京都站出发的电车或公交路线，开车则会和公交车一起堵在车流里。比较难的是乘车的先后顺序，所以上面的路线表从电车开始。也有一个主要的收费景点完全不用坐车：按 teamLab 公布的数字，teamLab Biovortex 京都距京都站八条东口步行 7 分钟，预订方法请看
        <Link href="/zh-cn/guides/attractions/teamlab-kyoto-tickets">teamLab Biovortex 京都门票与开放时间指南</Link>
        。
      </>
    ),
  },
  busFree: {
    label: "公交票价",
    h2: "京都的公交车免费吗？",
    para: (
      <>
        不免费。京都市营公交车并不免费：统一票价为<strong>成人 ¥230、儿童 ¥120</strong>，于 {RE} 确认。不用每次付费就能乘车的方法，只有持有 ¥1,100 的地铁巴士一日券。
      </>
    ),
    howMuchH3: "京都的公交车多少钱？",
    howMuchPara: (
      <>在统一票价区内，成人每次 ¥230。EX100 和 EX101 观光特急巴士为 ¥500（儿童 ¥250）。统一票价区外的整理券公交车，票价按上下车地点而定，请在上车时取整理券。</>
    ),
    touristH3: "京都公交车会对游客涨价吗？",
    touristPara: (
      <>
        已有计划，但尚未确定。京都市最后更新于 2026 年 11 月 11 日的计划，是在 2027 年度（2027 年 4 月至 2028 年 3 月）内在统一票价区实行市民优先票价：<strong>市民 ¥200</strong>，<strong>其他乘客约 ¥350–¥400</strong>。该计划还需要修改市条例并获得国家批准，地铁巴士一日券如何处理列为“研究中”。{RE}实际执行的票价只有 ¥230，一日券为 ¥1,100。来源：
        <a href={SRC.residentFare} {...X}>京都市交通局，市民优先票价概要</a>
        。
      </>
    ),
  },
  cityBus: {
    label: "市营公交车",
    h2: "京都市营公交车怎么坐？",
    intro: (
      <>大多数公交车从后门上车，下车时在前面付款。EX100 和 EX101 正好相反：从前门上车，上车时付款。这个区别从 EX 巴士 2024 年 6 月 1 日开始运行以来一直如此。</>
    ),
    tips: [
      {
        title: "大多数公交车：后门上车，下车时在前面付款",
        desc: "京都市营公交车的官方说明是：从后门上车，按下车铃，下车时在前面付款。统一票价公交车在下车时，把 IC 卡在票款箱上刷约 1 秒，只需一次。",
      },
      {
        title: "EX100 和 EX101 方式相反",
        desc: "观光特急巴士从前门上车，在前面付款或出示车票，从后门下车。不要以为京都每一辆公交车都和你上一辆坐的方式相同。",
      },
      {
        title: "付现金",
        desc: "票款箱可以找零，¥500 硬币和 ¥1,000 纸币可以直接投入。¥2,000、¥5,000 和 ¥10,000 纸币请在上车前换开。如果要替两人以上一起付款，请先告诉司机。",
      },
      {
        title: "要记住的是 100、101、205 路",
        desc: "100 路连接京都站与五条坂、清水道、祇园、冈崎、银阁寺。101 路运行于京都站和五条坂之间。205 路是经过京都站、四条河原町和金阁寺道的环线。",
      },
    ],
  },
  crowds: {
    label: "人流",
    h2: "在京都怎样避开拥挤的公交车？",
    intro: (
      <>尽量坐地铁或电车到最远，最后一两站才坐公交车。京都市自己的 2026 年秋季疏导计划也是这样建议的，措施集中在东山一带。</>
    ),
    tips: [
      {
        title: "先坐电车，最后才坐公交车",
        desc: "京都市 2026 年秋季的建议和本页相同：从京都站坐地铁到北大路再换公交车去金阁寺，坐地铁到今出川再换公交车去银阁寺，坐地铁到九条再换去东山方向的公交车。",
      },
      {
        title: "周六、周日和节假日坐 EX 巴士",
        desc: "EX100 和 EX101 只停靠主要景点。按目前的时刻表，京都站上午班次大约从 9:00 到 12:30，约每 7 到 8 分钟一班。请查询你乘车日期的时刻表。",
      },
      {
        title: "秋季傍晚改坐地铁",
        desc: "2026 年 10 月 31 日至 11 月 29 日的周六、周日和节假日，京都市在东山三条（15:45–19:20）以及金阁寺道到北大路（15:00–17:30）提供公交车换乘地铁的免费换乘。从这些时段可以看出市里最需要疏散公交乘客的时间。",
      },
      {
        title: "避开通勤高峰并查看 App",
        desc: "京都市旅游网站指出，除了赏樱和赏枫季节，7:00–9:00 和 18:00–19:00 是通勤高峰。京都市营公交车的 Pocket Loca plus+ App 可以看到公交车位置和拥挤程度。",
      },
      {
        title: "大件行李箱不要带上公交车",
        desc: "京都市请游客不要携带大件行李乘坐公交车。请利用当日配送到酒店或车站的寄存服务，或者这一段改坐电车或出租车。",
      },
    ],
  },
  subway: {
    label: "快速选择",
    h2: "京都地铁怎么坐？",
    intro: (
      <>京都市营地铁只有两条线，在乌丸御池交汇。票价按距离 ¥220 到 ¥360（儿童 ¥110 到 ¥180），两条线都可以用 IC 卡。公交车堵在观光车流中时，地铁照常运行。</>
    ),
    lines: [
      {
        title: "乌丸线（南北向）",
        desc: "从北端的国际会馆经京都站到南端的竹田。主要车站：京都站、九条（去东山方向的公交车）、四条、乌丸御池、今出川（去银阁寺的公交车）和北大路（去金阁寺的公交车）。",
      },
      {
        title: "东西线（东西向）",
        desc: "从东南的六地藏到西边的太秦天神川。主要车站：三条京阪、东山、二条城前，以及换乘岚电去岚山的太秦天神川。",
      },
      {
        title: "在乌丸御池换乘",
        desc: "两条线在京都主要的换乘站乌丸御池交汇。从这里可以到地铁网的任何一站，没有地铁站的地区可以换乘公交车前往。",
      },
    ],
  },
  icoca: {
    label: "必备工具",
    h2: "京都的公交车可以用 ICOCA 吗？",
    paras: [
      <>
        可以。京都市营公交车接受 ICOCA、Suica 和 PASMO：统一票价公交车在下车时把卡放在票款箱的读卡器上约 1 秒，余额不足的部分用现金补付。同一张卡也可以坐两条地铁线、JR 在来线列车和岚电，但一日券是另外的车票，不能存进卡里。{PASS} 确认：
        <a href={SRC.howToRide} {...X}>京都市营公交车乘车方法</a>
        。
      </>,
      <>
        获取卡片的方法，包括 Apple Wallet 以及哪些 Android 手机能用、哪些不能用，请看
        <Link href="/zh-cn/guides/transport/ic-cards-japan" style={{ fontWeight: 600 }}>日本交通 IC 卡指南（Suica、PASMO、ICOCA 比较）</Link>
        。IC 卡不会降低票价，好处是每一站都不用准备零钱。
      </>,
    ],
    cta: "在 Klook 购买 Suica IC 卡 →",
  },
  dayPass: {
    label: "一日券",
    h2: "2026 年京都有公交一日券吗？",
    para: (
      <>
        没有只限公交车的一日券：¥700 的公交一日券已于 2023 年 9 月 30 日停售，2024 年 3 月 31 日以后不能再用，所以市营公交车的一日券是 <strong>¥1,100 的地铁巴士一日券</strong>（儿童 ¥550），可以坐两条地铁线和包括 EX100、EX101 在内的所有市营公交车，但不能坐 JR 和岚电。¥230 的公交车坐 4 次为 ¥920，坐 5 次为 ¥1,150，所以从第 5 次起划算。逐次计算的划算表、¥800 的地铁一日券和各种车票的购买地点，请看
        <Link href="/guides/transport/kyoto-subway-bus-pass" hrefLang="en" style={{ fontWeight: 600 }}>京都地铁巴士一日券{EN}</Link>
        。
      </>
    ),
    note: (
      <>
        最后确认：{RE}。来源：
        <a href={SRC.dayPass} {...X}>地铁巴士一日券</a>、
        <a href={SRC.busDayPassWithdrawn} {...X}>公交一日券（已停售）</a>、
        <a href={SRC.fareBusJa} {...X}>市营公交车票价</a>
        （京都市交通局）。
      </>
    ),
    more: (
      <>
        也可以提前在 Klook 网上购买兑换券，到达后换成一日券。如果行程也包括大阪、奈良或神户，请改为比较只限 JR 的
        <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={{ fontWeight: 600 }}>JR 关西地区铁路周游券</Link>
        ：可以坐去稻荷和嵯峨岚山的 JR 线路，京都的一日券则不能。
      </>
    ),
    passCta: "在 Klook 预订京都地铁巴士一日券 →",
    kansaiCta: "在 Klook 查看关西地区铁路周游券 →",
  },
  stay: {
    heading: "住在哪里出行最方便",
    intro:
      "京都的景点分布很广，去景点的公交车在旺季开得很慢，所以住在地铁站或公交始发站附近的酒店能省下不少时间。住在 100、101 路公交车或两条地铁线经过的地方，多数参观寺院的日子只要步行一小段就能出发，不用换乘。",
    areas: [
      {
        area: "京都站",
        why: "100 和 101 路观光公交车的始发站，位于地铁乌丸线上，也是从关西机场出发的 HARUKA 终点站。",
      },
      {
        area: "乌丸御池／四条",
        why: "乌丸线和东西线唯一的交汇点，不坐公交车也能去城市的两侧。",
      },
      {
        area: "祇园／东山",
        why: "有从京都站出发的 100 路公交车，以及三条京阪和东山站的东西线，步行可到清水寺。",
      },
    ],
  },
  gettingHere: {
    label: "前往京都",
    h2: "从东京或关西机场怎么去京都？",
    para: (
      <>
        从东京坐新干线希望号约 2 小时 15 分钟；从关西机场坐 JR HARUKA 到京都站约 75 分钟，用 JR 西日本的 WEST QR HARUKA 单程车票为 ¥2,700（{PASS} 确认）。各路线的票价和时刻表请看
        <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={{ fontWeight: 600 }}>东京到京都</Link>
        ，HARUKA 与机场大巴、接送车的比较请看
        <Link href="/guides/transport/kansai-airport-to-kyoto" hrefLang="en" style={{ fontWeight: 600 }}>关西机场到京都{EN}</Link>
        ，伊丹机场请看
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>关西机场到大阪市区交通</Link>
        。
      </>
    ),
    harukaCta: "在 Klook 预订 HARUKA 机场特急 →",
    jrPassCta: "在 Klook 预订 JR Pass →",
  },
  bookingLead: "路上要查地图和公交线路吗？",
  tips: {
    label: "实用提示",
    h2: "还有哪些方法让京都出行更轻松？",
    items: [
      {
        title: "到达前先准备好 IC 卡",
        desc: "手机里已经有卡，或者在机场先买好，在行程最忙的一天就少一台要在京都站找的机器。",
      },
      {
        title: "相近的景点之间步行，京都很适合步行",
        desc: "东山一带从清水寺延伸到南禅寺，全程步行不到一小时。公交车不经过的小巷和安静的神社，是这段路最好的部分。",
      },
      {
        title: "狭窄的景区避免坐出租车",
        desc: "京都市中心的道路狭窄，旺季时祇园和东山周边的车流移动缓慢。短距离移动通常步行更快。",
      },
      {
        title: "等车前先查看公交车位置",
        desc: "京都市营公交车的 Pocket Loca plus+ App 可以看到公交车还有多远、车上有多挤，是决定继续等车还是走到车站最快的方法。",
      },
    ],
  },
  faqHeading: "常见问题",
  faq,
  related: [
    { href: "/guides/attractions/arashiyama-bamboo-forest-tour", title: `岚山竹林导览（2026）：最佳时段、行程和从京都出发的路线${EN}` },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: `京都三日游行程（2026）：每日安排和预订项目${EN}` },
    { href: "/guides/attractions/things-to-do-kyoto", title: `京都必做的事${EN}` },
    { href: "/zh-cn/guides/attractions/sagano-romantic-train-tickets", title: "嵯峨野小火车车票：12/30～2/28 冬季停运" },
    { href: "/guides/attractions/fushimi-inari-tour", title: `伏见稻荷导览 2026：登山时间、开放时间和最佳时段${EN}` },
    { href: "/guides/attractions/kyoto-2-day-itinerary", title: `京都两日游行程（2026）：各站时间和住宿区域${EN}` },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: `京都住宿推荐（2026）：按线路和交通时间比较区域${EN}` },
    { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
    { href: "/guides/transport/kyoto-subway-bus-pass", title: `京都地铁巴士一日券划算吗？（2026）${EN}` },
    { href: "/zh-cn/guides/transport/ic-cards-japan", title: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026" },
    { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 全国版 攻略 2026：10 月新价格、购买兑换与是否划算" },
    { href: "/zh-cn/guides/transport/osaka-airport-transfer", title: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/guides/transport", title: `日本交通指南总览${EN}` },
  ],
  banner: {
    title: "别忘了准备 eSIM",
    desc: "Google 地图和实时公交位置都需要移动数据。有了日本 eSIM，走出机场前就能上网，不用换 SIM 卡，也没有漫游费。",
    cta: "查看日本 eSIM 推荐 →",
    href: "/zh-cn/guides/esim/best-esim-japan",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnKyotoTransportationPage({ updated }: { updated: PageUpdated }) {
  return (
    <KyotoTransportationIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      prepArrival={
        <KlookTripPrep
          label="到达前预订"
          heading="到京都前要预订什么"
          headingLevel={3}
          intro="公交车、地铁和一日券都是当天在京都买。下面四项不同：导览行程按日期销售，而 JR 西日本只通过海外旅行社销售 WEST QR 关西地区铁路周游券和 HARUKA 单程车票，日本国内不销售。出发前请确认日期、各商品的取消条款，以及手机的移动数据。"
          items={arrivalItems(LOCALE, [
            {
              label: "京都一日游：伏见稻荷、岚山和清水寺",
              ctaLabel: "查看京都一日游 →",
              why: "伏见稻荷、岚山和清水寺从京都站出发是三条不同的路线。参加导览行程一天就能走完，不用规划换乘；行程按日期销售，出发前请确认日期和取消条款。",
            },
            {
              label: "JR 西日本关西地区铁路周游券（1–4 日）",
              ctaLabel: "查看关西地区铁路周游券 →",
              why: "可以坐京都两种一日券都不能坐的去稻荷和嵯峨岚山的 JR 线路，以及从关西机场出发的 HARUKA。JR 西日本只通过海外旅行社销售 WEST QR 周游券，日本国内不销售。",
            },
            {
              label: "JR HARUKA 机场特急车票",
              ctaLabel: "查看 HARUKA 车票 →",
              why: "从关西机场到京都站一车直达。按 JR 西日本的页面，WEST QR HARUKA 单程车票为 ¥2,700，和周游券一样不能在日本国内的旅行社购买。",
            },
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 套餐 →",
              why: "公交车接近信息画面、京都市的拥挤程度 App 和各运营方的票价查询，都需要在公交站有移动数据，而那正是你需要它们的地方。",
            },
          ])}
        />
      }
      prepSameDay={
        <KlookTripPrep
          label="搭配一日券预订"
          heading="同一天还要预订什么"
          intro="市区内的出行交给一日券和 IC 卡。行程的其他部分需要下面这些预订：不想自己规划路线时的导览行程、铁路沿线的住宿、新干线，以及查看实时公交位置的移动数据。"
          items={sameDayItems(LOCALE, [
            {
              label: "京都一日精华巴士游",
              ctaLabel: "查看京都巴士一日游 →",
              why: "金阁寺、伏见稻荷和岚山分别在城市的三个不同方向，这是不用自己逐一规划换乘的另一种选择。",
            },
            {
              label: "京都伏见稻荷大社小团步行导览",
              ctaLabel: "查看伏见稻荷步行导览 →",
              why: "伏见稻荷从京都站坐 JR 约 5 分钟，很容易排在早上的电车行程前后。行程为 3 小时。",
            },
            {
              label: "岚山导览（可加购嵯峨野观光小火车）",
              ctaLabel: "查看岚山导览 →",
              why: "京都的两种一日券都不能坐去岚山的 JR，所以值得把票价和规划的工夫与半天导览的价格比较一下。",
            },
            {
              label: "京都站周边酒店",
              ctaLabel: "在 Klook 查看京都站酒店 →",
              why: "JR 奈良线和嵯峨野线、地铁乌丸线和 EX 巴士都从这里出发，本页大部分路线都从酒店门口开始。",
            },
            {
              label: "乌丸御池／四条周边酒店",
              ctaLabel: "在 Klook 查看乌丸御池酒店 →",
              why: "乌丸线和东西线唯一的交汇点，用一日券的日子两条地铁线都在步行范围内。",
            },
            {
              label: "京都 ↔ 东京新干线车票",
              ctaLabel: "查看东京 ↔ 京都车票 →",
              why: "IC 卡不能坐新干线，Klook 按日期和座位等级销售这段线路。",
            },
            {
              label: "Klook 日本 eSIM",
              ctaLabel: "查看 Klook eSIM 套餐 →",
              why: "Pocket Loca plus+ 和各运营方的票价查询都需要在公交站有移动数据，而那正是你需要它们的时候。",
            },
          ])}
        />
      }
    />
  );
}
