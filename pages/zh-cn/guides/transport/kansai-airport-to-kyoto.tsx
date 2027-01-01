import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KansaiAirportKyotoIntl, {
  BUS_URL,
  ICOCA_PRESS_URL,
  K,
  KIX_BUS_URL,
  L,
  PASS_URL,
  checked,
  ext,
  icocaChecked,
  kixKyotoKlook,
  type KansaiAirportKyotoCopy,
} from "../../../../components/KansaiAirportKyotoIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { kansaiAirportKyotoTripPrep, kyotoStayAreas, type KlookTripPrepItem } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Simplified Chinese edition of /guides/transport/kansai-airport-to-kyoto (task jtk-20270101-TR02):
 * the same blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the
 * layout is components/KansaiAirportKyotoIntl.tsx. Every fare, time, date and source is the English
 * page's.
 *
 * Title term: 关西机场到京都 — the phrasing of the Simplified Chinese guides read by Singapore and
 * Malaysia readers (livejapan.com/zh-cn "从关西国际机场怎么到京都", ekitan.com/zh-cn HARUKA page,
 * checked 31 Dec 2026), with HARUKA and 利木津巴士 as they write them. The visitor ticket is
 * "HARUKA 单程车票", JR West's own Simplified Chinese name (westjr.co.jp/travel-information/sc
 * "HARUKA单程车票"); ICOCA & HARUKA as JR West writes it (sales ended 30 Sep 2023, as in
 * ic-cards-japan R02).
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/kansai-airport-to-kyoto";
const CHECKED = checked(LOCALE);
const ICOCA_CHECKED = icocaChecked(LOCALE);
const k = kixKyotoKlook(LOCALE);

const PASS = (
  <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={L}>
    JR 关西地区铁路周游券
  </Link>
);

/** kansaiAirportKyotoTripPrep without the Kyoto Station hotel line, as on the English page. */
const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都一日游：伏见稻荷、岚山与清水寺",
    ctaLabel: "查看京都一日游 →",
    why: "抵达后首个完整游览日的省心选择：这个行程从京都站八条口一侧出发，与机场巴士下车点位于车站同一侧。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "通过海关后，马上就需要联网查询站台编号、第 1 航站楼 8 号巴士乘车点及酒店位置。",
  },
  {
    label: "大阪、京都酒店行李寄送到关西机场或其他酒店",
    ctaLabel: "查看京都酒店 → 关西机场寄送 →",
    why: "返程时使用：从京都酒店寄出行李，在关西机场领取，在京都的最后一个上午便无需拖着行李出行。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = kansaiAirportKyotoTripPrep
  .filter((item) => item.url !== kyotoStayAreas[0].url)
  .map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: KansaiAirportKyotoCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "关西机场到京都怎么去 2026：HARUKA 与利木津巴士比较",
  h1: "关西机场到京都：乘 HARUKA、利木津巴士还是拼车接送？",
  desc: "关西机场到京都：HARUKA 约 75 分钟 ¥2,700，最快最便宜；利木津巴士 85–90 分钟 ¥2,800，末班 23:20；拼车接送 ¥4,300。",
  trail: [...TRAIL_BASE["zh-cn"], { label: "关西机场到京都" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "将从关西机场到京都的所有交通方式（HARUKA、利木津巴士、拼车接送和专车）汇总成表，列出票价、乘车时间、首末班车时间，以及是否需要提前预订。",
  badges: ["票价来自 JR 西日本、巴士公司与关西机场官网", "Klook 价格随日期变化，请自行查看"],
  quick: {
    label: "快速结论",
    stats: [
      ["最快", "HARUKA，约 75 分钟，¥2,700"],
      ["行李多", "巴士，约 1 小时 25 分钟，¥2,800"],
      ["最晚班次", "巴士 23:20（列车 22:16）"],
    ],
    text: (
      <>
        从<strong>关西机场到京都</strong>，<strong>JR HARUKA</strong> 是最快也最便宜的直达方式：使用 JR 西日本的 HARUKA
        单程车票，到京都站<strong>约需 75 分钟</strong>，票价为 <strong>¥2,700</strong>，首班约 6:30，末班车于{" "}
        <strong>22:16</strong> 发车。<strong>机场利木津巴士</strong>约 <strong>1 小时 25–30 分钟</strong>、
        <strong>¥2,800</strong>，第 1 航站楼每天 48 班，最晚 <strong>23:20</strong>，行李可放在大巴下方的行李舱内。如果想直达酒店，Yasaka（弥荣自动车）拼车接送每人{" "}
        <strong>¥4,300</strong>，MK 固定价格出租车每车 ¥23,800 起，过路费另付。原有的 ICOCA &amp; HARUKA 套票已于 2023 年 9
        月停止销售。信息来自 JR 西日本、关西机场与关西机场交通，最后核实日期：{CHECKED}。
      </>
    ),
    osaka: (
      <>
        要去大阪而不是京都？请看
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer" style={L}>关西机场到大阪市区交通攻略</Link>，其中
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer#by-destination" style={L}>关西机场到大阪</Link>
        按目的地（难波、梅田、新大阪、USJ）和交通方式（列车、巴士、专车接送）分类介绍；如需比较两种机场列车，请查看
        <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit" style={L}>HARUKA 与南海 Rapi:t 的票价及所需时间对比</Link>
        。多人同行的话，
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer#taxi-worth-it" style={L}>关西机场接送费用表</Link>
        比较了 4 张 HARUKA 车票（¥10,800）与 MK 固定价格出租车到京都站的费用（¥23,800 起，过路费另付）。
      </>
    ),
    ctas: ["HARUKA 车票 →", "利木津巴士 →"],
  },
  sameDay: {
    heading: "前往京都时可一并预订的服务",
    cards: [
      {
        kind: "机场接送",
        label: "关西机场到京都专车接送",
        why: "从到达大厅直接送到京都酒店门口，按车计价；如果抵达时 HARUKA 末班车已经发车，可选择此服务，最晚须提前一天预订。",
        ctaLabel: "查看京都专车接送 →",
      },
      {
        kind: "酒店",
        label: "京都站周边酒店",
        why: "HARUKA 和机场利木津巴士都以京都站为终点，住在车站附近，抵达京都站后无需再次换乘。",
        ctaLabel: "查看京都站酒店 →",
      },
      {
        kind: "周游券",
        label: "JR 西日本关西地区铁路周游券",
        why: "可乘坐从关西机场出发的 HARUKA，以及前往奈良、大阪、岚山的 JR 列车，仅限以“短期停留（短期滞在）”身份入境的旅客使用。",
        ctaLabel: "查看关西地区铁路周游券 →",
      },
    ],
  },
  modes: {
    label: "所有方式",
    h2: "从关西机场怎么去京都？",
    intro:
      "乘 HARUKA 不用换乘，约 75 分钟、¥2,700；或乘利木津巴士，约 1 小时 25–30 分钟、¥2,800。巴士的末班车比列车晚约 1 小时，拼车接送和专车则直接送到住处门口。下表按交通方式列出相关信息，票价均为成人单程票价。",
    headers: ["交通方式", "成人票价", "乘车时间", "首末班车时间／发车间隔", "行李", "需要提前预订吗？"],
    rows: [
      {
        mode: "结论：HARUKA 最快也最便宜；22:16 以后或携带较重行李时，建议乘坐巴士",
        fare: "¥2,700（巴士 ¥2,800）",
        time: "约 75 分钟（巴士 1 小时 25–30 分钟）",
        service: "HARUKA 末班车 22:16、巴士末班车 23:20",
        bags: "行李较重时可选择巴士",
        book: "HARUKA 车票需在出发前购买，巴士可于当天购票",
      },
      {
        mode: "JR 机场特急 HARUKA",
        fare: "HARUKA 单程车票 ¥2,700（儿童 ¥1,350）",
        time: "约 75 分钟，到京都站",
        service: "首班车时间为工作日约 6:30、周末 6:40；末班车于 22:16 发车（23:32 到达京都）。9:00–20:00 每 30–40 分钟一班，其他时段每小时一班",
        bags: "车厢内设有行李架，进出站台时需自行搬运行李",
        book: "外国游客专用车票只在日本境外销售；不指定座位车厢不用订座",
      },
      {
        mode: "机场利木津巴士",
        fare: "¥2,800（儿童 ¥1,400）；14 天内有效的往返票为 ¥5,100",
        time: "约 1 小时 25–30 分钟，到京都站八条口",
        service: "第 1 航站楼每天 48 班：首班 6:45、末班 23:20（0:45 到达京都）",
        bags: "可放在大巴下方的行李舱内，每位乘客都有座位",
        book: "不需要，在巴士站购票；仅前往机场方向的班次接受预约",
      },
      {
        mode: "Yasaka（弥荣自动车）拼车接送",
        fare: "每人 ¥4,300",
        time: "直达目的地，所需时间取决于其他乘客的下车顺序",
        service: "预约制",
        bags: "送到酒店门口",
        book: "需要，最迟须于出发前两天的 12:00 前预约",
      },
      {
        mode: "MK 固定价格出租车",
        fare: "到京都站八条口每车 ¥23,800 起，过路费另付",
        time: "直达目的地",
        service: "需提前预约，提供适合多人出行的商务车",
        bags: "直达目的地；按行李数量选择车型",
        book: "需要提前预约",
      },
      {
        mode: "按计价器收费的出租车",
        fare: "到 JR 京都站含过路费约 ¥43,150；22:00–5:00 加收 20%",
        time: "约 100 分钟",
        service: "出租车上车点，24 小时提供服务",
        bags: "直达目的地",
        book: "不需要",
      },
    ],
    noteLead: `最后核实：${CHECKED}。`,
    sources: [
      "HARUKA 单程车票（westjr.co.jp）",
      "HARUKA 时刻表（JR 西日本）",
      "关西机场 HARUKA 介绍",
      "关西机场列车信息",
      "关西机场交通京都线路",
      "关西机场巴士站",
      "关西机场出租车、接送与定额车费",
    ],
    sourceSep: "、",
    noteTail: "。所需时间仅供行程规划参考；巴士遇到交通拥堵时，车程会更长。巴士从第 2 航站楼发车的时间比第 1 航站楼早约 15 分钟。",
    ctas: ["在 Klook 购买 HARUKA 车票 →", "在 Klook 购买利木津巴士车票 →"],
  },
  cheapest: {
    label: "最便宜",
    h2: "关西机场到京都最便宜的方式是什么？",
    text: (
      <>
        ¥2,700 的 HARUKA 单程车票是最便宜的直达方式，比 ¥2,800 的利木津巴士便宜 ¥100。{PASS}（1 日券）同样是
        ¥2,700，可以乘坐 HARUKA 的不指定座位车厢，因此，从机场到京都的交通费用相同；如果当天再乘坐一次 JR 列车前往伏见稻荷、岚山或奈良，使用周游券就更划算。如果返程航班也从关西机场起飞，巴士往返票
        14 天内 ¥5,100，比购买两张单程票（¥5,600）更便宜。关西机场–京都当天往返的话，两张 HARUKA 单程车票共 ¥5,400，{PASS}（1 日券）则是
        ¥2,700；第二天乘机回国的话，两日券（¥4,700）比两张单程便宜 ¥700。如果接下来 5 天要去冈山、城崎温泉或天桥立，
        <Link href="/zh-cn/guides/transport/kansai-wide-area-pass" style={L}>JR 关西广域铁路周游券</Link>（¥12,000）可用于乘坐
        HARUKA 指定席，乘坐机场列车当天即为周游券有效期的第 1 天。周游券价格：{ext(PASS_URL, "westjr.co.jp")}，{CHECKED}核实。
      </>
    ),
    ctas: ["HARUKA 单程车票 →", "关西地区铁路周游券 →"],
  },
  busOrTrain: {
    label: "列车还是巴士",
    h2: "关西机场到京都，乘巴士还是 HARUKA 更好？",
    text: (
      <>
        如果你能把行李放上行李架，就乘 HARUKA：约 75 分钟，比巴士的 1 小时 25–30 分钟短，票价便宜 ¥100，也不会遇到堵车。如果行李较多，难以自行拖着行李穿过京都站，就乘巴士：司机会把行李箱放在大巴下方的行李舱内，每位乘客都有座位，终点是京都站靠近新干线站台一侧的八条口。错过 22:16
        的 HARUKA 末班车后，乘坐巴士更合适。从机场出发两者都不用预约：巴士按排队顺序安排乘客上车，HARUKA 的不指定座位车厢可以用
        HARUKA 单程车票乘坐。{PASS}的纸质票已于 2026 年 9 月 30 日停售，目前以 WEST QR 版本销售，可预约 2 次 HARUKA
        指定席，最早可于乘车前 30 天在线预约座位。
      </>
    ),
    ctas: ["HARUKA 车票 →", "利木津巴士车票 →"],
  },
  busStop: {
    label: "巴士站",
    h2: "在关西机场哪里乘去京都的利木津巴士？",
    text: (
      <>
        在第 1 航站楼 1 层室外的 <strong>8 号乘车点</strong>，或第 2 航站楼外的 <strong>2 号乘车点</strong>。车票（¥2,800，儿童
        ¥1,400）在第 1 航站楼外巴士与出租车乘车处旁的售票处、第 2 航站楼各利木津巴士乘车处前，以及旁边的自动售票机销售；从机场出发不接受预约，买票后直接上车。前往京都的巴士先在第
        2 航站楼停靠，约 15 分钟后到第 1 航站楼，所以在第 2 航站楼乘车会比表中第 1 航站楼的时刻早。终点是京都站靠近新干线站台一侧的八条口。乘车处信息来自
        {ext(KIX_BUS_URL, "关西机场巴士信息")}，时刻来自{ext(BUS_URL, "关西机场交通")}，最后核实：{CHECKED}。
      </>
    ),
    cta: "利木津巴士车票 →",
  },
  late: {
    label: "深夜到达",
    h2: "关西机场到京都的末班车是几点？",
    text: (
      <>
        HARUKA 末班车于 <strong>22:16</strong> 从关西机场站发车，23:32 到达京都。去京都的利木津巴士末班车晚约 1
        小时，<strong>23:20</strong> 从第 1 航站楼发车，0:45 到达京都站。航班落地后，办理入境手续、领取行李及通过海关通常需要 1
        小时，所以如果航班预计于 22:00 以后抵达，请将巴士作为前往京都的交通方式；预计 22:30 以后到达的航班请安排专车或在机场附近住一晚。按计价器收费的出租车到 JR 京都站含过路费约
        ¥43,150，根据关西机场公布的信息，22:00–5:00 的出租车车费加收 20%。提前预订的接送服务按车辆收费：MK 固定价格出租车到京都站 ¥23,800
        起，过路费另付；<K href={k.privateCar}>Klook 京都专车接送</K>需要提前一天预订。第二天早上的 HARUKA 首班车工作日约
        6:30、周末 6:40。如果你打算使用原有的 ICOCA &amp; HARUKA 优惠套票，JR 西日本已于 2023 年 9 月 30 日停售（
        {ext(ICOCA_PRESS_URL, "JR 西日本新闻稿")}）；替代该套票的 HARUKA 单程车票只在日本境外销售，请在出发前购买。可用于乘坐京都市营公交车和地铁的
        <Link href="/zh-cn/guides/transport/ic-cards-japan#icoca" style={L}>ICOCA 卡</Link>，在关西机场站售票处售价为 ¥2,000，其中
        ¥500 是可退还的押金（{ICOCA_CHECKED}核实）。
      </>
    ),
    h3: "按到达情况选择",
    headers: ["你的情况", "建议乘坐", "原因"],
    rows: [
      { you: "住京都站附近，22:00 前到达", pick: "HARUKA", why: "约 75 分钟最快，比巴士便宜 ¥100" },
      { you: "每人 2 个大行李箱，或带轮椅、婴儿车", pick: "利木津巴士", why: "行李存放在大巴下方的行李舱内，全程有座位，直达京都站" },
      { you: "22:00–23:00 到达", pick: "利木津巴士", why: "第 1 航站楼末班巴士 23:20；HARUKA 末班车于 22:16 发车" },
      { you: "住祇园或岚山，1–2 人同行", pick: "Yasaka 拼车接送", why: "每人 ¥4,300 直达酒店，无需抵达车站后再次换乘" },
      { you: "3–4 人带行李", pick: "MK 固定价格出租车或专车", why: "按车计价（¥23,800 起，过路费另付），直达目的地" },
      { you: "末班巴士开走后到达", pick: "出租车，或在机场附近住一晚", why: "到京都约 ¥43,150，另收 20% 的夜间附加费" },
    ],
    note: <>时间和票价同上表，{CHECKED}核实。建议为办理入境手续预留 1 小时；这是本站的规划建议，并非机场公布的数字。</>,
    ctas: ["京都专车接送 →", "利木津巴士 →"],
  },
  door: {
    label: "直达目的地",
    h2: "去京都酒店，选拼车接送还是专车？",
    text: (
      <>
        1–2 人选拼车接送，3 人以上选专车。Yasaka（弥荣自动车）拼车接送到京都市内酒店或住处每人 ¥4,300，关西机场注明需于出发前两天的 12:00
        前预约；乘车时间取决于其他乘客的下车顺序。专车按车计价：MK 固定价格出租车到京都站 ¥23,800
        起，过路费另付，可指定适合多人出行的商务车，并要求安排会说英语的司机。4 人分摊时，每人约 ¥6,000（不含过路费），比拼车接送的 ¥4,300
        贵，但不用等其他乘客。如果酒店在祇园、东山或岚山而不在京都站附近，这两种方式都比乘列车方便，因为无需拖着行李再次换乘。如果乘列车，如需了解住宿区域及从车站出发的市营公交车线路，请查看
        <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={L}>京都住宿区域（英文）</Link>和
        <Link href="/zh-cn/guides/transport/kyoto-transportation" style={L}>京都交通攻略</Link>；如需提前寄送行李，请查看
        <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={L}>日本行李寄送（英文）</Link>。下午到达、住在祇园的话，
        <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={L}>祇园夜间徒步导览（英文）</Link>
        是抵达当晚无需自行规划行程的选择。
      </>
    ),
    cta: "京都专车接送 →",
  },
  stay: {
    heading: "从关西机场入境后，京都住哪里方便？",
    intro: "HARUKA 和机场巴士都以京都站为终点，第一晚住在京都站附近最方便。空房和价格随日期变化，所以各区域均提供相应的 Klook 酒店搜索链接。",
    areas: [
      { area: "京都站", why: "100 路和 101 路观光公交车的始发站，可搭乘地铁乌丸线，也是从关西机场出发的 HARUKA 的终点。" },
      { area: "乌丸御池／四条", why: "乌丸御池站是地铁乌丸线和东西线唯一的换乘站，无需乘坐公交车，也可前往京都市区的东部和西部。" },
      { area: "祇园／东山", why: "从京都站乘 100 路公交车可到，附近有东西线三条京阪站和东山站，步行可到清水寺。" },
    ],
  },
  esimLead: "站台编号、巴士站和酒店地图都要用手机查，建议在抵达日本前准备好上网套餐。",
  esimNote: (
    <>
      一个套餐就能在关西机场、大阪和京都使用；抵达关西机场后有哪些上网套餐可供购买，以及哪种套餐最便宜，请看
      <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={{ color: "var(--accent)", fontWeight: 600 }}>
        大阪 eSIM 攻略（英文）
      </Link>
      。与家人或其他同行者共享网络时，也可以在关西机场第 1 航站楼领取租赁的随身 WiFi 设备，
      <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
        日本随身 WiFi 攻略
      </Link>
      按服务商比较了租赁费用和设备领取柜台。
    </>
  ),
  jw: {
    lead: "多人共用的随身 WiFi：",
    body: (n, price, date) =>
      `Japan Wireless 一台路由器最多可连接 ${n} 台设备，流量不限且没有每日上限，7 天 ${price}（含机场领取设备的服务、税费及 ¥500 配送费；japan-wireless.com，${date}核实）。`,
    link: "查看 Japan Wireless →",
    note: "（推广联盟链接）",
  },
  faq: [
    {
      q: "关西机场到京都最便宜的方式是什么？",
      a: `使用 HARUKA 单程车票乘 JR HARUKA，到京都站 ¥2,700（儿童 ¥1,350），约 75 分钟，同时也是最快的方式。利木津巴士 ¥2,800；JR 关西地区铁路周游券（1 日券）同样是 ¥2,700，可以乘坐 HARUKA 的不指定座位车厢，当天其他 JR 列车也能使用。${CHECKED}核实。`,
    },
    {
      q: "关西机场到京都，乘巴士还是 HARUKA 更好？",
      a: "如果可以自行搬运行李，建议乘坐 HARUKA：约 75 分钟、¥2,700。如果行李较重，或在 22:00 以后抵达，建议乘坐利木津巴士：到京都站八条口约 1 小时 25–30 分钟、¥2,800，行李可放在大巴下方的行李舱内，第 1 航站楼的末班巴士于 23:20 发车。",
    },
    {
      q: "在关西机场哪里乘去京都的利木津巴士？",
      a: "在第 1 航站楼 1 层室外的 8 号乘车点，或第 2 航站楼外的 2 号乘车点。¥2,800 的车票在乘车处旁的售票处或自动售票机购买；从机场出发不接受预约。巴士先在第 2 航站楼停靠，从第 2 航站楼发车的时间比第 1 航站楼早约 15 分钟。",
    },
    {
      q: "关西机场到京都的末班车是几点？",
      a: `HARUKA 末班车于 22:16 从关西机场站发车，23:32 到达京都。之后还有利木津巴士，末班车于 23:20 从第 1 航站楼发车，0:45 到达京都站；再晚就只能乘出租车（含过路费约 ¥43,150，22:00–5:00 加收 20%），或在机场附近住一晚。${CHECKED}核实。`,
    },
    {
      q: "ICOCA & HARUKA 套票还可以购买吗？",
      a: "该套票已停止销售。JR 西日本已于 2023 年 9 月 30 日停售 ICOCA & HARUKA。目前替代该套票的外国游客车票是 HARUKA 单程车票，到京都 ¥2,700，销售对象为以“短期停留（短期滞在）”身份入境的护照持有人，且不在日本境内销售。如果要在京都乘市营公交车和地铁使用 ICOCA 卡，请在关西机场站另外购买。",
    },
  ],
  related: [
    { href: "/zh-cn/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）" },
    { href: "/zh-cn/guides/transport/osaka-airport-transfer", title: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/zh-cn/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公交、地铁票价与一日券整理" },
    { href: "/zh-cn/guides/transport/osaka-to-kyoto", title: "大阪到京都怎么去 2026：阪急、JR、京阪比较" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿区域（英文）" },
    { href: "/guides/transport/japan-luggage-delivery", title: "日本行李寄送（英文）" },
    { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区周游券 2026 价格：1日¥2,700～4日¥6,700，含关西机场 HARUKA" },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: "京都三天行程（英文）" },
    { href: "/guides/transport", title: "更多交通攻略（英文）→" },
  ],
  banner: {
    title: "从关西机场直达京都，无需换乘",
    desc: "出发前买好 HARUKA 车票，行李多就乘巴士；第一晚的住宿也订在京都站附近。",
    ctas: ["HARUKA 车票 →", "京都站酒店 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnKansaiAirportToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <KansaiAirportKyotoIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="到达当天"
          heading="到达京都当天还要预订什么？"
          intro="抵达当天还需安排的事项：京都站附近的住宿、抵达京都后的首个游览行程、流量套餐，以及返程时的行李寄送服务。Klook 的价格随日期变化，请打开商品页面查看你出行日期的价格。"
          items={tripPrepItems}
        />
      }
    />
  );
}
