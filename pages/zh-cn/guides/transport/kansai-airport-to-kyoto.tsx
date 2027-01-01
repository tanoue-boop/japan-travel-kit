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
    why: "不用自己安排的第一个整天：这个行程从京都站八条口一侧出发，和机场巴士的下车处在同一侧。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "站台编号、第 1 航站楼 8 号巴士站和酒店地图，过了海关马上就要用流量查看。",
  },
  {
    label: "大阪、京都酒店行李寄送到关西机场或其他酒店",
    ctaLabel: "查看京都酒店 → 关西机场寄送 →",
    why: "回国乘机时使用：从京都酒店寄出行李，在关西机场领取，在京都的最后一个上午就不用带着行李移动。",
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
    "从关西机场到京都的所有方式（HARUKA、利木津巴士、拼车接送和专车）整理成一张表，列出票价、乘车时间、首末班时间，以及是否需要提前预订。",
  badges: ["票价来自 JR 西日本、巴士公司与关西机场官网", "Klook 价格随日期变化，请自行查看"],
  quick: {
    label: "快速结论",
    stats: [
      ["最快", "HARUKA，约 75 分钟，¥2,700"],
      ["行李多", "巴士，约 1 小时 25 分钟，¥2,800"],
      ["最晚出发", "巴士 23:20（列车 22:16）"],
    ],
    text: (
      <>
        从<strong>关西机场到京都</strong>，<strong>JR HARUKA</strong> 是最快也最便宜的直达方式：使用 JR 西日本的 HARUKA
        单程车票，到京都站<strong>约 75 分钟</strong>、<strong>¥2,700</strong>，首班约 6:30，末班车于{" "}
        <strong>22:16</strong> 发车。<strong>机场利木津巴士</strong>约 <strong>1 小时 25–30 分钟</strong>、
        <strong>¥2,800</strong>，第 1 航站楼每天 48 班，最晚 <strong>23:20</strong>，行李放进车底行李舱。想直接到酒店门口的话，八坂（Yasaka）拼车接送每人{" "}
        <strong>¥4,300</strong>，MK 定额出租车每车 ¥23,800 起，过路费另付。以前的 ICOCA &amp; HARUKA 套票自 2023 年 9
        月起已停售。信息来自 JR 西日本、关西机场与关西机场交通，最后核实日期：{CHECKED}。
      </>
    ),
    osaka: (
      <>
        要去大阪而不是京都？请看
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer" style={L}>关西机场到大阪市区交通攻略</Link>，其中
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer#by-destination" style={L}>关西机场到大阪</Link>
        按目的地（难波、梅田、新大阪、USJ）以及列车、巴士、专车分别整理；两种机场列车的直接比较请看
        <Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit" style={L}>HARUKA 与南海 Rapi:t 票价和时间比较</Link>
        。多人同行的话，
        <Link href="/zh-cn/guides/transport/osaka-airport-transfer#taxi-worth-it" style={L}>关西机场接送费用表</Link>
        比较了 4 张 HARUKA 车票（¥10,800）与 MK 定额出租车到京都站的费用（¥23,800 起，过路费另付）。
      </>
    ),
    ctas: ["HARUKA 车票 →", "利木津巴士 →"],
  },
  sameDay: {
    heading: "从关西机场去京都，可以一起预订的项目",
    cards: [
      {
        kind: "机场接送",
        label: "关西机场到京都专车接送",
        why: "从到达大厅直接送到京都酒店门口，按车计价；HARUKA 末班车开走后才到达时可以选择，最晚须提前一天预订。",
        ctaLabel: "查看京都专车接送 →",
      },
      {
        kind: "酒店",
        label: "京都站周边酒店",
        why: "HARUKA 和机场利木津巴士都以京都站为终点，住在车站附近，下飞机后就不必再换乘一段。",
        ctaLabel: "查看京都站酒店 →",
      },
      {
        kind: "周游券",
        label: "JR 西日本关西地区铁路周游券",
        why: "可乘坐从关西机场出发的 HARUKA，以及前往奈良、大阪、岚山的 JR 列车，限以“短期滞在”身份入境的旅客使用。",
        ctaLabel: "查看关西地区铁路周游券 →",
      },
    ],
  },
  modes: {
    label: "所有方式",
    h2: "关西机场到京都怎么去？",
    intro:
      "乘 HARUKA 不用换乘，约 75 分钟、¥2,700；或乘利木津巴士，约 1 小时 25–30 分钟、¥2,800。巴士的末班车比列车晚约 1 小时，拼车接送和专车则直接送到住处门口。下表每行是一种交通方式，票价为成人单程。",
    headers: ["交通方式", "成人票价", "乘车时间", "首末班／班次间隔", "行李", "需要提前预订吗？"],
    rows: [
      {
        mode: "结论：HARUKA 最快也最便宜；22:16 以后或行李很重时乘巴士",
        fare: "¥2,700（巴士 ¥2,800）",
        time: "约 75 分钟（巴士 1 小时 25–30 分钟）",
        service: "HARUKA 末班车 22:16、巴士末班车 23:20",
        bags: "提不动行李箱就乘巴士",
        book: "HARUKA 车票出发前购买，巴士当天购票",
      },
      {
        mode: "JR 机场特急 HARUKA",
        fare: "HARUKA 单程车票 ¥2,700（儿童 ¥1,350）",
        time: "约 75 分钟，到京都站",
        service: "工作日约 6:30、周末 6:40 首班；末班车于 22:16 发车（23:32 到达京都）。9:00–20:00 每 30–40 分钟一班，其他时段每小时一班",
        bags: "车厢内有行李架；上下站台需要自己搬运",
        book: "外国游客专用车票只在日本境外销售；不指定座位车厢不用订座",
      },
      {
        mode: "机场利木津巴士",
        fare: "¥2,800（儿童 ¥1,400）；14 天内往返 ¥5,100",
        time: "约 1 小时 25–30 分钟，到京都站八条口",
        service: "第 1 航站楼每天 48 班：首班 6:45、末班 23:20（0:45 到达京都）",
        bags: "放进车底行李舱，每位乘客都有座位",
        book: "不需要，在巴士站购票；只有去机场方向可以预约",
      },
      {
        mode: "八坂拼车接送",
        fare: "每人 ¥4,300",
        time: "送到门口；取决于其他乘客的下车顺序",
        service: "预约制",
        bags: "送到酒店门口",
        book: "需要，最晚提前两天 12:00 前",
      },
      {
        mode: "MK 定额出租车",
        fare: "到京都站八条口每车 ¥23,800 起，过路费另付",
        time: "送到门口",
        service: "预约制，有团体用面包车",
        bags: "送到门口；按行李数量选择车型",
        book: "需要提前预约",
      },
      {
        mode: "打表出租车",
        fare: "到 JR 京都站含过路费约 ¥43,150；22:00–5:00 加收 20%",
        time: "约 100 分钟",
        service: "出租车乘车处，24 小时",
        bags: "送到门口",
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
    noteTail: "。乘车时间为规划用的参考时间；巴士遇到堵车会更久，第 2 航站楼的巴士比第 1 航站楼的时刻早约 15 分钟发车。",
    ctas: ["在 Klook 购买 HARUKA 车票 →", "在 Klook 购买利木津巴士车票 →"],
  },
  cheapest: {
    label: "最便宜",
    h2: "关西机场到京都最便宜的方式是什么？",
    text: (
      <>
        ¥2,700 的 HARUKA 单程车票是最便宜的直达方式，比 ¥2,800 的利木津巴士便宜 ¥100。{PASS}一日券同样是
        ¥2,700，可以乘坐 HARUKA 的不指定座位车厢，所以机场这一段费用相同；同一天只要再乘一次 JR 去伏见稻荷、岚山或奈良，就是周游券更便宜。如果回国也从关西机场出发，巴士往返票
        14 天内 ¥5,100，比两张单程（¥5,600）便宜。关西机场–京都当天往返的话，两张 HARUKA 单程车票共 ¥5,400，一日券{PASS}则是
        ¥2,700；第二天乘机回国的话，两日券（¥4,700）比两张单程便宜 ¥700。如果接下来 5 天要去冈山、城崎温泉或天桥立，
        <Link href="/zh-cn/guides/transport/kansai-wide-area-pass" style={L}>JR 关西广域铁路周游券</Link>（¥12,000）包含
        HARUKA 的指定席，乘机场列车那天就是周游券的第 1 天。周游券价格：{ext(PASS_URL, "westjr.co.jp")}，{CHECKED}核实。
      </>
    ),
    ctas: ["HARUKA 单程车票 →", "关西地区铁路周游券 →"],
  },
  busOrTrain: {
    label: "列车还是巴士",
    h2: "关西机场到京都，乘巴士还是 HARUKA 更好？",
    text: (
      <>
        如果你能把行李放上行李架，就乘 HARUKA：约 75 分钟，比巴士的 1 小时 25–30 分钟短，票价便宜 ¥100，也不会遇到堵车。如果行李多到没法自己带着走过京都站，就乘巴士：司机会把行李箱放进车底行李舱，每位乘客都有座位，终点是京都站新干线一侧的八条口。22:16
        HARUKA 末班车开走后，也是乘巴士更好。从机场出发两者都不用预约：巴士按排队顺序上车，HARUKA 的不指定座位车厢可以用
        HARUKA 单程车票乘坐。{PASS}的纸质票已于 2026 年 9 月 30 日停售，目前以 WEST QR 版本销售，含 2 次 HARUKA
        指定席，可在乘车前 30 天起在线订座。
      </>
    ),
    ctas: ["HARUKA 车票 →", "利木津巴士车票 →"],
  },
  busStop: {
    label: "巴士站",
    h2: "在关西机场哪里乘去京都的利木津巴士？",
    text: (
      <>
        在第 1 航站楼 1 层外的 <strong>8 号乘车处</strong>，或第 2 航站楼外的 <strong>2 号乘车处</strong>。车票（¥2,800，儿童
        ¥1,400）在第 1 航站楼外巴士与出租车乘车处旁的售票处、第 2 航站楼各利木津巴士乘车处前，以及旁边的自动售票机销售；从机场出发不接受预约，买票后直接上车。去京都的巴士先停第
        2 航站楼，约 15 分钟后到第 1 航站楼，所以在第 2 航站楼乘车会比表中第 1 航站楼的时刻早。终点是京都站新干线一侧的八条口。乘车处信息来自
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
        小时，<strong>23:20</strong> 从第 1 航站楼发车，0:45 到达京都站。落地后入境审查、取行李和海关通常要 1
        小时，所以预计 22:00 以后到达的航班请按巴士安排，预计 22:30 以后到达的航班请安排专车或在机场附近住一晚。打表出租车到 JR 京都站含过路费约
        ¥43,150，关西机场注明 22:00–5:00 车费加收 20%。提前预订的车按车计价：MK 定额出租车到京都站 ¥23,800
        起，过路费另付；<K href={k.privateCar}>Klook 京都专车接送</K>需要提前一天预订。第二天早上的 HARUKA 首班车工作日约
        6:30、周末 6:40。如果你想用以前的 ICOCA &amp; HARUKA 优惠，JR 西日本已于 2023 年 9 月 30 日停售（
        {ext(ICOCA_PRESS_URL, "JR 西日本新闻稿")}）；取代它的 HARUKA 单程车票只在日本境外销售，请在出发前购买。在京都乘市营公交车和地铁用的
        <Link href="/zh-cn/guides/transport/ic-cards-japan#icoca" style={L}>ICOCA 卡</Link>，在关西机场站售票处 ¥2,000，其中
        ¥500 是可退还的押金（{ICOCA_CHECKED}核实）。
      </>
    ),
    h3: "按到达情况选择",
    headers: ["你的情况", "建议乘坐", "原因"],
    rows: [
      { you: "住京都站附近，22:00 前到达", pick: "HARUKA", why: "约 75 分钟最快，比巴士便宜 ¥100" },
      { you: "每人 2 个大行李箱，或带轮椅、婴儿车", pick: "利木津巴士", why: "行李放车底，坐着直达京都站" },
      { you: "22:00–23:00 到达", pick: "利木津巴士", why: "第 1 航站楼末班巴士 23:20；HARUKA 末班车于 22:16 发车" },
      { you: "住祇园或岚山，1–2 人同行", pick: "八坂拼车接送", why: "每人 ¥4,300 送到酒店门口，不用从车站再换乘一段" },
      { you: "3–4 人带行李", pick: "MK 定额出租车或专车", why: "按车计价（¥23,800 起，过路费另付），送到门口" },
      { you: "末班巴士开走后到达", pick: "出租车，或在机场附近住一晚", why: "到京都约 ¥43,150，另加 20% 夜间加价" },
    ],
    note: <>时间和票价同上表，{CHECKED}核实。入境手续预留 1 小时是规划上的建议，并非机场公布的数字。</>,
    ctas: ["京都专车接送 →", "利木津巴士 →"],
  },
  door: {
    label: "送到门口",
    h2: "去京都酒店，选拼车接送还是专车？",
    text: (
      <>
        1–2 人选拼车接送，3 人以上选专车。八坂拼车接送到京都市内酒店或住处每人 ¥4,300，关西机场注明需要在两天前 12:00
        前预约；乘车时间取决于其他乘客的下车顺序。专车按车计价：MK 定额出租车到京都站 ¥23,800
        起，过路费另付，可以指定团体用面包车和会说英语的司机。4 人分摊约每人 ¥6,000（不含过路费），比拼车接送的 ¥4,300
        贵，但不用等其他乘客。如果酒店在祇园、东山或岚山而不在京都站附近，这两种方式都比乘列车方便，因为不用拖着行李再换乘一段。如果乘列车，住宿区域和从车站出发的市营公交车线路请看
        <Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={L}>京都住宿区域（英文）</Link>和
        <Link href="/zh-cn/guides/transport/kyoto-transportation" style={L}>京都交通攻略</Link>；先把行李寄走的方式请看
        <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={L}>日本行李寄送（英文）</Link>。下午到达、住在祇园的话，
        <Link href="/guides/attractions/gion-night-walking-tour" hrefLang="en" style={L}>祇园夜间徒步导览（英文）</Link>
        是第一个晚上不用自己安排的选择。
      </>
    ),
    cta: "京都专车接送 →",
  },
  stay: {
    heading: "从关西机场入境后，京都住哪里方便？",
    intro: "HARUKA 和机场巴士都以京都站为终点，第一晚住京都站最方便。空房和价格随日期变化，所以每个区域都链接到 Klook 的酒店搜索。",
    areas: [
      { area: "京都站", why: "100 路和 101 路观光公交车的起点，有地铁乌丸线，也是从关西机场出发的 HARUKA 的终点。" },
      { area: "乌丸御池／四条", why: "地铁乌丸线和东西线唯一的换乘站，不乘公交车也能去城市东西两侧。" },
      { area: "祇园／东山", why: "从京都站乘 100 路公交车可到，附近有东西线三条京阪站和东山站，步行可到清水寺。" },
    ],
  },
  esimLead: "站台编号、巴士站和酒店地图都要用手机查，到达关西机场前请先准备好流量。",
  esimNote: (
    <>
      一个套餐就能在关西机场、大阪和京都使用；关西机场入境后能买到哪些套餐、哪个最便宜，请看
      <Link href="/guides/esim/japan-esim-osaka" hrefLang="en" style={{ color: "var(--accent)", fontWeight: 600 }}>
        大阪 eSIM 攻略（英文）
      </Link>
      。家人或多人共用一个网络的话，也可以在关西机场第 1 航站楼领取租用的随身 WiFi，
      <Link href="/zh-cn/guides/esim/best-pocket-wifi-japan" style={{ color: "var(--accent)", fontWeight: 600 }}>
        日本随身 WiFi
      </Link>
      一页按公司比较了费用和取机柜台。
    </>
  ),
  jw: {
    lead: "多人共用的随身 WiFi：",
    body: (n, price, date) =>
      `Japan Wireless 一台路由器最多可连接 ${n} 台设备，流量不限且没有每日上限，7 天 ${price}（含机场取机、税费和 ¥500 配送费；japan-wireless.com，${date}核实）。`,
    link: "查看 Japan Wireless →",
    note: "（推广联盟链接）",
  },
  faq: [
    {
      q: "关西机场到京都最便宜的方式是什么？",
      a: `使用 HARUKA 单程车票乘 JR HARUKA，到京都站 ¥2,700（儿童 ¥1,350），约 75 分钟，同时也是最快的方式。利木津巴士 ¥2,800；JR 关西地区铁路周游券一日券同样是 ¥2,700，可以乘坐 HARUKA 的不指定座位车厢，当天其他 JR 列车也能使用。${CHECKED}核实。`,
    },
    {
      q: "关西机场到京都，乘巴士还是 HARUKA 更好？",
      a: "提得动行李的话乘 HARUKA：约 75 分钟、¥2,700。提不动行李，或 22:00 以后才到达的话乘利木津巴士：到京都站八条口约 1 小时 25–30 分钟、¥2,800，行李放进车底行李舱，第 1 航站楼的巴士运行到 23:20。",
    },
    {
      q: "在关西机场哪里乘去京都的利木津巴士？",
      a: "在第 1 航站楼 1 层外的 8 号乘车处，或第 2 航站楼外的 2 号乘车处。¥2,800 的车票在乘车处旁的售票处或自动售票机购买；从机场出发不接受预约。巴士先停第 2 航站楼，发车时间比第 1 航站楼早约 15 分钟。",
    },
    {
      q: "关西机场到京都的末班车是几点？",
      a: `HARUKA 末班车于 22:16 从关西机场站发车，23:32 到达京都。之后还有利木津巴士，末班车于 23:20 从第 1 航站楼发车，0:45 到达京都站；再晚就只能乘出租车（含过路费约 ¥43,150，22:00–5:00 加收 20%），或在机场附近住一晚。${CHECKED}核实。`,
    },
    {
      q: "ICOCA & HARUKA 还在卖吗？",
      a: "不卖了。JR 西日本已于 2023 年 9 月 30 日停售 ICOCA & HARUKA。目前取代它的外国游客车票是 HARUKA 单程车票，到京都 ¥2,700，销售对象为以“短期滞在”身份入境的护照持有人，且不在日本境内销售。如果要在京都乘市营公交车和地铁使用 ICOCA 卡，请在关西机场站另外购买。",
    },
  ],
  related: [
    { href: "/zh-cn/guides/transport/haruka-vs-nankai-rapit", title: "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）" },
    { href: "/zh-cn/guides/transport/osaka-airport-transfer", title: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
    { href: "/zh-cn/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公交、地铁票价与一日券整理" },
    { href: "/zh-cn/guides/transport/osaka-to-kyoto", title: "大阪到京都怎么去 2026：阪急、JR、京阪比较" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿区域（英文）" },
    { href: "/guides/transport/japan-luggage-delivery", title: "日本行李寄送（英文）" },
    { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
    { href: "/guides/attractions/kyoto-3-day-itinerary", title: "京都三天行程（英文）" },
    { href: "/guides/transport", title: "更多交通攻略（英文）→" },
  ],
  banner: {
    title: "关西机场到京都，一程直达",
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
          intro="到达当天剩下的安排：京都站附近的住宿、第一个京都行程、流量套餐，以及回国乘机时的行李寄送。Klook 的价格随日期变化，请打开商品页面查看你出行日期的价格。"
          items={tripPrepItems}
        />
      }
    />
  );
}
