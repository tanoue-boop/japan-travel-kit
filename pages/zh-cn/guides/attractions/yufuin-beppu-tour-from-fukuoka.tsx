import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import YufuinBeppuIntl, {
  JRK_TRAIN_URL,
  L,
  T,
  YUFUIN_NET_FARE,
  YUFUIN_NO_MORI_FARE,
  own,
  priceDay,
  today,
  type YufuinBeppuCopy,
} from "../../../../components/YufuinBeppuIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import {
  yufuinBeppuNoMoriTour,
  yufuinBeppuRopewayTour,
  yufuinBeppuTripPrep,
  yufuinHyotanOnsenTour,
  yufuinKinrinNyoirinjiTour,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/attractions/yufuin-beppu-tour-from-fukuoka (task
 * jtk-20270101-TR01). The same sections, tables, figures, check dates, source URL and Klook buttons as
 * the English page; the layout is components/YufuinBeppuIntl.tsx.
 *
 * Title: "福冈出发由布院别府一日游" — the Klook listings in Simplified Chinese (livejapan.com/zh-cn reposts
 * of activities 163598 and 197662; funliday.com/cn's Klook "由布院之森观光列车…别府空中缆车一日游") write it this
 * way, with 别府地狱, 海地狱, 灶门地狱, 血池地狱, 金鳞湖, 汤之坪街道 and 由布院之森; checked 31 Dec 2026.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka";
const OWN = own(LOCALE);
const TODAY = today(LOCALE);
const EN = "（英文）";

const TITLE = "福冈出发由布院别府一日游 2026：时长、价格、跟团还是火车";
const DESC =
  "福冈出发由布院别府一日游：跟团 10–10.5 小时，Klook 约 US$44 起。坐由布院之森博多到由布院 2 小时 12–21 分，单程 ¥6,130。";

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "博多站周边酒店",
    ctaLabel: "查看博多酒店 →",
    why: "其中一个行程于 08:30 出发，而且行程不等迟到的游客，前一晚的住宿地点会影响次日的出发安排。",
  },
  {
    label: "JR九州铁路周游券（北部九州、南部九州、全九州版）",
    ctaLabel: "查看 JR九州周游券 →",
    why: "如果打算在由布院或别府住一晚，可比较周游券与按区间单独购票的总费用。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "查找集合地点、在由布院自由活动以及返回大巴时，都需要联网使用地图。",
  },
  {
    label: "福冈出发定制包车",
    ctaLabel: "查看包车 →",
    why: "家庭或多人同行时，选择带司机的包车服务，可自行决定停留地点及休息时间。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = yufuinBeppuTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: YufuinBeppuCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["福冈出发由布院、别府一日游（2026）：", "所需时间、价格，跟团还是坐火车"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "福冈出发：由布院、别府一日游" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "从福冈出发，花上一整天游览两座温泉小镇。选择行程时，主要比较各大巴团的停靠景点，以及是否安排泡温泉的体验。",
  badges: ["官方票价与时刻表（注明核实日期）", "比较 6 个行程", "跟团或火车"],
  lead: (
    <>从福冈出发，参加<strong>由布院、别府拼团大巴一日游</strong>，全程需 <strong>10–10.5 小时</strong>，一次预订即可游览别府的温泉“地狱”，并在由布院自由活动，Klook 上每人<strong>约 US$44 起</strong>（{priceDay(LOCALE)}核实，价格随日期变化）。坐火车的话，特急<strong>由布院之森</strong>从博多到由布院需要 <strong>2 小时 12–21 分钟</strong>，单程 <strong>{YUFUIN_NO_MORI_FARE}</strong>（成人，JR九州，{TODAY}核实），每天 3 班列车中，只有 1 班延伸运行至别府。想在一天内游览两座小镇，建议选择跟团游；只去由布院或要在当地住一晚，就坐火车。</>
  ),
  quick: {
    label: "快速解答",
    stats: [
      ["跟团一日游", "10–10.5 小时"],
      ["博多到由布院（火车）", `2 小时 12–21 分钟，${YUFUIN_NO_MORI_FARE}`],
      ["别府地狱", "8:00–17:00，7 处共 ¥2,400"],
      ["包含泡温泉吗？", "通常只有足汤"],
    ],
    text: (
      <><strong>简单来说：</strong>先看由布院之森与地狱行程。想在行程中体验泡温泉，可选择包含葫芦温泉（葫芦温泉）的行程，要住一晚就坐火车。</>
    ),
    ctas: ["由布院与别府地狱行程 →", "含 葫芦温泉 的行程 →"],
  },
  day: {
    label: "一日行程",
    h2: "从福冈出发，一天能去别府和由布院吗？",
    p1: (
      <>可以，参加大巴一日游即可。以下行程均可在 10–10.5 小时内游览两地。这一行程时长已接近车辆每日使用时限：其中一个商品页面注明，根据日本法律，车辆每天使用上限为 10 小时，导游可能因交通或天气调整顺序或取消其中一个停靠景点。各景点的停留时间较短，整体行程较为紧凑。</>
    ),
    p2: (
      <>如果福冈只是整个长途旅行中的一站，可将这项一日游安排在没有其他行程的日期。晚上在福冈市区游玩，可参考<Link href="/guides/attractions/teamlab-fukuoka-tickets" hrefLang="en">teamLab 森林福冈门票{EN}</Link>；如果想比较这一日游与太宰府、柳川游船行程，请看<Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en">福冈 2 天行程{EN}</Link>；整体路线怎么安排，请看<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程{EN}</Link>。</>
    ),
  },
  tours: {
    label: "比较行程",
    h2: "由布院、别府一日游该怎么选？",
    intro: (
      <>想顺便体验观光列车，可选择包含由布院之森的行程；如果最想游览金鳞湖，可选择包含金鳞湖的行程；想泡温泉选 葫芦温泉 行程；想看老街而不是太宰府，就选日田行程。</>
    ),
    headers: ["行程", "所需时间", "别府景点", "其他景点", "注意事项", "核实日期"],
    rows: [
      {
        name: "由布院之森、如意轮寺、太宰府与别府地狱",
        time: "10 小时 30 分钟",
        beppu: "包含海地狱和列车体验的路线，或含海地狱与灶门地狱门票的路线",
        extras: "由布院小镇、如意轮寺、太宰府。中英文导游",
        note: "不含餐食和保险。其中一个行程于 08:30 出发",
      },
      {
        name: "太宰府、由布院、别府空中缆车与灶门地狱",
        time: "10 小时",
        beppu: "灶门地狱、别府空中缆车",
        extras: "由布院小镇、太宰府。温泉蛋和柠檬汽水",
        note: "座位按游客抵达的先后顺序分配。缆车检修期间改为游览海地狱，相关费用自理",
      },
      {
        name: "如意轮寺、由布岳、由布院、金鳞湖与地狱",
        time: "10 小时",
        beppu: "海地狱与灶门地狱",
        extras: "由布院（行程明确包含金鳞湖）、远眺由布岳、如意轮寺。普通话、英语和粤语",
        note: "最少 4 人成团。如遇交通管制，可能只能在车内远眺由布岳",
      },
      {
        name: "葫芦温泉、由布院、太宰府与海地狱",
        time: "约 10 小时",
        beppu: "海地狱、葫芦温泉",
        extras: "由布院、太宰府",
        note: "座位先到先得。请确认温泉体验包含哪些项目",
      },
      {
        name: "由布院、别府与日田老街",
        time: "10 小时",
        beppu: "别府；具体游览的地狱景点请参阅商品页面",
        extras: "由布院、日田老街",
        note: "抵达各景点后自由游览",
      },
      {
        name: "太宰府、丰后森、别府与由布院大巴一日游",
        time: "10 小时 30 分钟",
        beppu: "别府；具体游览的地狱景点请参阅商品页面",
        extras: "太宰府、丰后森、金鳞湖。日语、英语导游",
        note: "大巴上没有厕所。未达到最低成团人数时，将提前 3 天取消行程并全额退款",
      },
    ],
    note: (
      <>6 个行程都从福冈出发。表中信息取自搜索结果中显示的商品信息，因此部分栏目缺少相关信息。当前价格、具体集合地点和套餐内容，请打开商品页面确认。页面上显示的缆车检修期为 2026 年 6 月 22 日至 7 月 17 日，请继续关注后续公告。</>
    ),
    ctas: ["由布院之森与地狱行程 →", "含金鳞湖的行程 →", "含缆车的行程 →"],
  },
  train: {
    label: "跟团或火车",
    h2: "去由布院，跟团游比坐火车更好吗？",
    intro: (
      <>一天要去两座小镇的话，跟团更好。只去由布院，或要在当地住一晚，就坐火车。由布院之森到由布院需要 2 小时 12–21 分钟、单程 {YUFUIN_NO_MORI_FARE}，从别府坐音速号（SONIC）回来约 2 小时，仅乘坐特急列车就需要超过 4 小时，还未计入两座小镇之间的交通时间。</>
    ),
    headers: ["线路", "所需时间", "注意事项", "信息来源与核实日期"],
    rows: [
      {
        route: "结论：一天去两座小镇 → 跟团大巴；只去由布院或住一晚 → 由布院之森",
        time: "跟团游往返全程需 10–10.5 小时；火车到由布院 2 小时 12–21 分钟",
        detail: `火车单程 ${YUFUIN_NO_MORI_FARE}（成人，基本票价＋指定席特急费），往返约 ¥12,260，尚未计入前往别府的交通费用`,
        source: "Klook 商品页面；jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "大巴跟团游，福冈 → 由布院与别府 → 福冈",
        time: "共 10–10.5 小时",
        detail: "一次预订，不用换乘。不同出行日期的价格请参阅商品页面",
        source: "Klook 商品页面",
        checked: "today",
      },
      {
        route: "特急由布院之森，博多 → 由布院",
        time: "2 小时 12–21 分钟（返程 2 小时 10–18 分钟）",
        detail: `成人单程 ${YUFUIN_NO_MORI_FARE}；网上购买的九州网上优惠车票（九州ネットきっぷ）${YUFUIN_NET_FARE}。特急费随乘车日期变化。全车指定席。在 JR 九州列车运行日历所列的运营日期，往返各 3 班（博多 9:17、10:11、14:38 发车）`,
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "由布院之森 3 号，博多 → 别府",
        time: "3 小时 20 分钟（博多 10:11、由布院 12:32、别府 13:31）",
        detail: "唯一继续开往大分和别府的班次；4 号 14:36 从别府发车返回",
        source: "jrkyushu.co.jp",
        checked: "today",
      },
      {
        route: "特急音速号（SONIC），博多 ↔ 大分、别府方向",
        time: "最快 2 小时 1 分钟",
        detail: "每天往返各 31 班。网上票价 ¥2,950 起（须提前 3 天购买的车票）",
        source: "jrkyushu.co.jp",
        checked: "own",
      },
      {
        route: "大分 → 由布院，JR 久大本线",
        time: "约 1 小时",
        detail: "经大分绕行时可乘坐的 JR 线路",
        source: "japan.travel",
        checked: "own",
      },
      {
        route: "高速巴士，天神 → 由布院站",
        time: "约 2 小时 20–25 分钟",
        detail: "票价及余座情况请参阅巴士公司网站",
        source: "nishitetsu.jp、kamenoibus.com",
        checked: "own",
      },
      {
        route: "别府站 → 铁轮地区的地狱温泉，龟之井巴士",
        time: "约 20 分钟",
        detail: "2、5、24、41 路巴士。前往血池地狱需继续乘坐巴士，从别府站约 40 分钟、¥390",
        source: "beppu-jigoku.com",
        checked: "own",
      },
    ],
    sep: "，",
    lastChecked: (
      <>最后核实：{priceDay(LOCALE)}在 <a href={JRK_TRAIN_URL} target="_blank" rel="noopener">JR九州由布院之森页面</a>核实博多–由布院成人票价 {YUFUIN_NO_MORI_FARE}（九州网上优惠车票 {YUFUIN_NET_FARE}），并核实由布院之森行程和别府空中缆车行程在 Klook 的最低价格约 US$44；2026 年 3 月 14 日时刻表于 {TODAY}核实。行程所需时间以 Klook 商品页面为准，你出行日期的价格请打开商品页面确认。</>
    ),
    going: (
      <><strong>打算乘坐火车前往吗？</strong>由布院之森并非每日运行，而且全车指定席，请先确认运行日历。时刻表、到 2027 年 2 月的运行日历和订座方法，都在本站的<Link href="/zh-cn/guides/transport/yufuin-no-mori-train" style={L}>由布院之森</Link>攻略里。部分班次经由布院继续开往别府。如果要停留几天，根据 Klook 的说明，博多、由布院和别府均在北部九州版周游券的适用范围内。持周游券也必须另外订座才能乘坐由布院之森，<Link href="/zh-cn/guides/transport/jr-kyushu-rail-pass#seats" style={L}>《持 JR 九州周游券可以乘坐由布院之森吗？》</Link>一文介绍了北部九州版的 6 次免费指定席预约。</>
    ),
    ctas: ["JR九州铁路周游券 →", "福冈出发包车 →"],
    note: (
      <>由布院之森的时间依据 JR九州 2026 年 3 月 14 日的时刻表。音速号的所需时间为其大分、别府线路页面所列的最短用时。各巴士公司标示的票价不同，请在巴士公司网站确认。周游券是否比两张由布院之森车票更划算，本站的<Link href="/zh-cn/guides/transport/jr-kyushu-rail-pass" style={T}>JR九州铁路周游券攻略</Link>中提供了相关费用对比；<Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={T}>九州 5 天行程{EN}</Link>则将由布院、别府一日游与熊本、高千穗、长崎的行程一并安排。</>
    ),
  },
  esimLead: "正在规划由布院和别府之行吗？建议在抵达日本前准备好上网套餐。",
  hells: {
    label: "别府",
    h2: "别府地狱温泉中，哪一处最值得参观？",
    intro: (
      <>如果停留时间较短，海地狱是大多数游客的最佳选择。一张地狱温泉联票可参观全部 7 处景点，成人 <strong>¥2,400</strong>、小学生和初中生 <strong>¥1,200</strong>，2 天内有效，每天 <strong>8:00–17:00</strong> 开放。跟团通常只停一两处，预订前请先确认是哪几处。</>
    ),
    headers: ["地狱", "特点", "位置", "选择理由"],
    rows: [
      {
        hell: "海地狱",
        why: "别府地狱温泉中规模最大的一处：水温约 98°C、呈钴蓝色的温泉池，设有免费足汤",
        area: "铁轮区域",
        pick: "首选景点。5 月上旬至 11 月上旬有大王莲开花",
      },
      {
        hell: "血池地狱",
        why: "面积约 1,300 m²、温度约 78°C 的红色泥浆池，被称为日本最古老的天然地狱",
        area: "距铁轮区域约 3 公里",
        pick: "颜色最醒目，但本页列出的行程写的是海地狱和灶门地狱",
      },
      {
        hell: "龙卷地狱",
        why: "间歇泉喷出的水柱可高达约 30 米，上方设有顶盖",
        area: "血池地狱旁",
        pick: "即将喷发时，指示灯会亮起红灯",
      },
      {
        hell: "灶门地狱",
        why: "设有 3 处足汤，其中包括砂蒸足汤",
        area: "铁轮区域",
        pick: "短时间内可体验的项目最多",
      },
    ],
    note: (
      <>所有数字均来自 beppu-jigoku.com，{OWN}核实。联票价格自 2025 年 2 月 1 日起适用。该页面未公布各地狱景点的单独门票价格。行程是否含门票因商品而异，请看你要预订的商品说明。</>
    ),
  },
  onsen: {
    label: "温泉",
    h2: "由布院一日游包含泡温泉吗？",
    text: (
      <>大多数行程不包含泡温泉。一般行程安排参观以观赏为主的地狱温泉，仅可体验<strong>足汤</strong>。海地狱、血池地狱、鬼石坊主地狱和灶门地狱 4 处设有足汤，入场后可免费使用。想体验全身泡温泉，要选途中安排温泉设施的葫芦温泉行程，或在当地住一晚。地狱温泉旁的鬼石之汤需另行付费，成人 ¥620，但大巴团的停留时间可能不足以体验该温泉。</>
    ),
    cta: "葫芦温泉 行程 →",
  },
  yufuin: {
    label: "由布院",
    h2: "跟团在由布院能看到什么？",
    text: (
      <>合理安排时间，即可游览汤之坪街道和金鳞湖。汤之坪街道位于车站和湖之间，长约 1 公里，据日本国家旅游局的资料，沿街约有 70 家店铺。据由布市介绍，从车站步行至金鳞湖约需 15 分钟。商品页面未注明在由布院的具体停留时间，有一条游客评价提到，停留时间约为 2 小时。</>
    ),
  },
  season: {
    label: "出行季节",
    h2: "由布院、别府一日游什么季节最好？",
    text: (
      <>首选秋天，11 月可以看金鳞湖的红叶。金鳞湖著名的晨雾出现在秋冬季节的清晨，从福冈出发的一日游通常赶不上，不建议仅为观赏晨雾而预订一日游。海地狱的大王莲在 5 月上旬至 11 月上旬开花。遇到台风或大雪天气时，相关行程将在出发前一天 18:00 前通知游客是否取消。</>
    ),
  },
  kids: {
    label: "亲子",
    h2: "可以带孩子参加这个行程吗？",
    text: (
      <>可以，前提是孩子能够适应 10 小时以上且大部分时间在大巴上度过的行程。付款前，请在商品页面确认所选出行日期适用的年龄划分。地狱温泉联票的小学生及初中生票价为 ¥1,200。有好几个行程按到达顺序安排座位，丰后森行程的大巴上没有厕所。如果总费用在预算范围内，家庭出游选择包车会更加轻松。</>
    ),
  },
  booking: {
    label: "预订",
    h2: "什么时候预订？可以取消吗？",
    p1: (
      <>确定在福冈的旅行日期后即可预订。可预订名额因行程和日期而异，没有固定的售罄时间。这些是拼团行程，未达最低人数时可能提前几天取消，安排行程时请预留调整空间。</>
    ),
    p2: (
      <>条款因商品而异。Klook 的目的地页面显示，包含别府空中缆车的行程支持免费取消。丰后森行程未达到最低成团人数时，将提前 3 天取消行程并全额退款。参加由布院之森一日游时，如迟到或中途退出行程，均不予退款；大巴不会等候迟到的游客，也不接受中途参团。各商品规定不同，付款前请确认。条款于 {OWN}核实。</>
    ),
    ctas: ["在 Klook 查看所选出行日期 →", "含日田老街的行程 →"],
  },
  lines: [
    <>打算乘坐高速巴士自由行吗？请看可以在北部九州不限次数乘坐巴士的 <Link href="/zh-cn/guides/transport/sunq-pass" style={L}>SUNQ PASS 九州巴士周游券</Link>。</>,
    <>如果改坐电车一日游，<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={L}>太宰府、柳川观光套票{EN}</Link>可以乘坐西铁电车和柳川游船（电子版 ¥3,620）。</>,
    <>同在大分县的 <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={L}>三丽鸥和谐乐园（Harmonyland）{EN}</Link>是三丽鸥主题乐园，一日通票 ¥3,600–4,200，请先确认休园日。</>,
    <>想自行游览别府地狱温泉，<Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={L}>别府地狱{EN}</Link>联票成人 ¥2,400，2 天内可以参观全部 7 处。</>,
  ],
  faq: [
    {
      q: "可以从福冈一日往返由布院和别府吗？",
      a: `可以。跟团大巴行程就是这样安排的，一次预订即可在 10–10.5 小时内游览别府地狱和由布院。坐火车也可以，但很赶：坐由布院之森到由布院需要 2 小时 12–21 分钟，从别府坐音速号回来约 2 小时，两地之间还要移动。别府地狱温泉于 17:00 关闭，请据此安排行程。火车时间于 ${TODAY}核实。`,
    },
    {
      q: "从福冈坐由布院之森到由布院要多少钱？",
      a: `博多到由布院成人单程 ${YUFUIN_NO_MORI_FARE}（基本票价＋指定席特急费），依据 JR九州由布院之森页面（特急费随乘车日期变化）。网上购买的九州网上优惠车票为 ${YUFUIN_NET_FARE}。全车指定席，在 JR 九州列车运行日历所列的运营日期，往返各 3 班。${TODAY}核实。`,
    },
    {
      q: "由布院、别府跟团比坐火车好吗？",
      a: "如果计划一天游览两座小镇，跟团游更合适。跟团游无需自行安排两地之间的交通，也能在地狱关门前到达。如果要在由布院或别府住一晚，或者乘坐由布院之森本身就是旅行目的，火车更好。请注意它全车指定席，而且仅在列车运行日历所列的日期运营。",
    },
    {
      q: "福冈出发的由布院、别府一日游要多久？多少钱？",
      a: `根据 Klook 商品页面，行程时长为 10–10.5 小时（${TODAY}核实），由布院之森行程和别府空中缆车行程每人约 US$44 起（Klook，${priceDay(LOCALE)}；价格随日期变化）。其中一个商品页面注明，根据日本法律，车辆每天使用上限为 10 小时，导游可能因交通或天气调整顺序或取消其中一个停靠景点。各景点的停留时间较短，整体行程较为紧凑。`,
    },
    {
      q: "由布院离福冈多远？",
      a: `从博多坐由布院之森 2 小时 12–21 分钟（2026 年 3 月 14 日时刻表，${TODAY}核实），从天神坐高速巴士到由布院站约 2 小时 20–25 分钟（${OWN}核实）。如需搭乘由布院之森前往别府，可乘坐唯一经由布院继续开往别府的 3 号列车，从博多出发需 3 小时 20 分钟。`,
    },
    {
      q: "别府地狱哪一个最好？",
      a: `对大多数游客来说，海地狱是首选。它是规模最大的一处，拥有水温约 98°C、呈钴蓝色的温泉池，设有免费足汤。血池地狱以红色温泉池为特色，但距主要区域约 3 公里，本页列出的行程也未注明包含血池地狱。7 处都可以用一张 ¥2,400 的地狱温泉联票参观，2 天内有效，每天 8:00–17:00 开放。${OWN}核实。`,
    },
    {
      q: "由布院一日游包含泡温泉吗？",
      a: "大多数行程不包含泡温泉。一般行程最多只有足汤，而别府地狱的足汤只要入场就能免费使用。包含葫芦温泉体验的行程则是例外。请确认你的套餐包含哪些项目，也请注意 Klook 的葫芦温泉商品页面注明，游客需自带或租用毛巾。如果主要目的是体验全身泡温泉，建议在当地住宿一晚。",
    },
    {
      q: "在由布院有多少自由活动时间？",
      a: "商品页面未注明具体停留时间，以下时间仅供参考。有一条游客评价提到，在由布院自由活动约 2 小时。从由布院站走到金鳞湖约 15 分钟，2 小时内可以游览金鳞湖、汤之坪街道，并享用午餐。",
    },
    {
      q: "这个行程什么季节最好？",
      a: "金鳞湖适合秋冬，因为清晨会起雾。不过一日游到达由布院的时间通常更晚，不建议仅为观赏晨雾而预订一日游。海地狱的大王莲在 5 月上旬至 11 月上旬开花。商品页面提醒，冬季遇到大雪时行程可能取消。",
    },
    {
      q: "可以带孩子参加这个一日游吗？",
      a: "可以，但请先在你出行日期的商品页面确认儿童规定和年龄划分。地狱温泉联票的小学生及初中生票价为 ¥1,200。主要需要考虑的是行程超过 10 小时，且大部分时间需要在大巴上度过，而且有一个行程的大巴上没有厕所。如果同行的人可以分摊费用，包车就能解决这些问题。",
    },
    {
      q: "这些行程的取消规定是什么？",
      a: `因商品而异，请确认你出行日期的条款。Klook 的目的地页面显示太宰府、由布院与别府空中缆车行程可以免费取消。丰后森大巴行程未达到最低成团人数时，将提前 3 天取消行程并全额退款。相关福冈出发的行程将在出发前一天 18:00 前确认是否因台风或大雪而取消。由布院之森行程迟到、更改集合地点或中途离开都不退款。以上信息核实于 ${OWN}。`,
    },
    {
      q: "这些行程从哪里出发？",
      a: "全部从福冈出发，具体地点因行程和套餐而异。并非所有商品都注明在博多或天神的具体集合地点，其中一个行程于 08:30 从福冈的酒店出发。付款前请在商品页面确认集合地点，尤其是在同时预订住宿的情况下。",
    },
  ],
  related: [
    { href: "/zh-cn/guides/transport/jr-kyushu-rail-pass", title: "JR九州铁路周游券 2026：全九州版、北部九州版、南部九州版价格" },
    { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福冈 2 天行程（2026）：太宰府、柳川或由布院（英文）" },
    { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：坐 JR 游福冈、别府与长崎（英文）" },
    { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 森林福冈门票 2026：价格与所需时间（英文）" },
    { href: "/guides/attractions/beppu-ryokan-private-onsen", title: "别府设有私人温泉浴池的温泉旅馆：铁轮与车站周边比较（英文）" },
    { href: "/guides/attractions/where-to-stay-in-fukuoka", title: "福冈住宿 2026：博多与天神比较（英文）" },
    { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：两周逐日安排（英文）" },
    { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：东京、京都、大阪逐日安排（英文）" },
    { href: "/guides/attractions/hiroshima-miyajima-day-trip", title: "广岛与宫岛一日游（2026）：一天够吗？（英文）" },
    { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 全国版 攻略 2026：10 月新价格、购买兑换与是否划算" },
  ],
  banner: {
    title: "乘坐大巴，畅游两座温泉小镇",
    desc: "跟团从福冈出发，10–10.5 小时游览别府和由布院，无需自行安排交通换乘。",
    ctas: ["查看地狱行程 →", "查看金鳞湖行程 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnYufuinBeppuTourFromFukuokaPage({ updated }: { updated: PageUpdated }) {
  return (
    <YufuinBeppuIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tripPrep={
        <KlookTripPrep
          label="出发之前"
          heading="福冈一日游前后还要预订什么？"
          intro="这一日游耗时 10 小时以上，从离开酒店到返回酒店，行程贯穿全天，住在哪里和选哪个行程一样重要。你出行日期的价格请打开商品页面确认。"
          items={tripPrepItems}
        />
      }
      tourPicks={
        <KlookTourPicks
          heading="Klook 上的由布院、别府一日游"
          intro="大多数读者会从以下 4 个行程中进行选择。请打开商品页面，确认你出行日期的价格、集合地点和套餐内容。"
          tours={[
            withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
              title: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府与别府地狱",
              desc: "福冈出发的 10.5 小时拼团行程。其中一条路线包含海地狱及由布院之森列车体验，另一条含海地狱和灶门地狱门票",
            }),
            withKlookLocale(yufuinKinrinNyoirinjiTour, LOCALE, {
              title: "九州一日游：如意轮寺、由布岳、由布院、金鳞湖与地狱",
              desc: "从福冈出发，全程 10 小时，提供普通话、英语和粤语服务；商品页面标明最少 4 人成团",
            }),
            withKlookLocale(yufuinHyotanOnsenTour, LOCALE, {
              title: "九州温泉一日游：葫芦温泉、由布院、太宰府与海地狱",
              desc: "福冈出发约 10 小时，途中安排 葫芦温泉；请确认套餐内容，并自带或租用毛巾",
            }),
            withKlookLocale(yufuinBeppuRopewayTour, LOCALE, {
              title: "太宰府、由布院、别府空中缆车与灶门地狱一日游",
              desc: "福冈出发 10 小时大巴行程，包含温泉蛋和柠檬汽水；座位按游客抵达的先后顺序分配",
            }),
          ]}
        />
      }
    />
  );
}
