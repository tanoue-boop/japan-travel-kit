import Link from "next/link";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import OsakaKyotoIntl, {
  GARAKU_URL,
  HANKYU_URL,
  JRC_URL,
  JR_FARE_URL,
  K,
  KANSAI_PASS_URL,
  KEIHAN_FARE_URL,
  KYOTO_TRAVEL_URL,
  L,
  SMARTEX_URL,
  checked,
  ext,
  icocaChecked,
  osakaKyotoKlook,
  type OsakaKyotoCopy,
} from "../../../../components/OsakaKyotoIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { osakaToKyotoTripPrep } from "../../../../lib/klook-links-p1202";
import type { KlookTripPrepItem } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Simplified Chinese edition of /guides/transport/osaka-to-kyoto (task jtk-20270102-TR01): the same
 * blocks, tables, FAQ (5) and Klook buttons as the English page, in the same order; the layout is
 * components/OsakaKyotoIntl.tsx. Every fare, time, date and source is the English page's.
 *
 * Title term: 大阪到京都 / 大阪到京都怎么去 — the question Simplified Chinese guides put in their
 * titles (triptojapan.com/zh, todolist-japan.com/zh, watabi.org, checked 1 Jan 2027, searched with
 * Singapore wording as well). Line and station names as those pages write them: JR 新快速, 阪急, 京阪,
 * 京都河原町, 祇园四条, 淀屋桥, 新大阪; passes as the site's zh-cn kansai-area-pass names them
 * (JR 关西地区铁路周游券, KANSAI RAILWAY PASS).
 * Klook ad id: the spare list in data/klook-adids.json was empty, so the page publishes on the
 * ?aid=119070 fallback.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/osaka-to-kyoto";
const CHECKED = checked(LOCALE);
const ICOCA_CHECKED = icocaChecked(LOCALE);
const k = osakaKyotoKlook(LOCALE);

const AREA_PASS = "/zh-cn/guides/attractions/kansai-area-pass";

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "京都奈良一日游：清水寺、伏见稻荷与奈良公园",
    ctaLabel: "查看京都奈良一日游 →",
    why: "清水寺、伏见稻荷与奈良公园安排在同一天的预订行程，可从大阪或京都出发。",
    guide: { href: "/guides/attractions/kyoto-1-day-itinerary", label: "自己安排行程（英文）→" },
  },
  {
    label: "京都站周边酒店",
    ctaLabel: "查看京都站酒店 →",
    why: "适合在京都多待一天：新快速、新干线与市营公交车都从京都站出发。",
    guide: { href: "/guides/attractions/where-to-stay-in-kyoto", label: "京都住宿区域（英文）→" },
  },
  {
    label: "JR 西日本关西地区铁路周游券",
    ctaLabel: "查看关西地区铁路周游券 →",
    why: "只有在同一段时间内也乘坐 HARUKA，或去奈良、姬路时才划算；大阪–京都往返一次是 ¥1,160。",
    guide: { href: AREA_PASS, label: "买周游券划算吗？→" },
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "查路线、用京都公交 App、确认回程列车，都需要用手机上网。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = osakaToKyotoTripPrep.map((item, i) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}));

const copy: OsakaKyotoCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "大阪到京都怎么去 2026：阪急、JR、京阪比较",
  h1: "大阪到京都怎么去：最便宜、最快与不用换乘的电车",
  desc: "大阪到京都：阪急 ¥410 约 43 分钟，JR 新快速 ¥580 约 29 分钟，京阪 ¥490 直达祇园，新干线 13–15 分钟。按出发车站比较。",
  trail: [...TRAIL_BASE["zh-cn"], { label: "大阪到京都怎么去" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "两座城市之间有四种不用换乘的直达电车。请根据离酒店最近的车站，以及你在京都要去的区域来选择。",
  badges: ["票价来自 JR、阪急与京阪官网", "无需预约"],
  quick: {
    label: "快速结论",
    stats: [
      ["最便宜", "阪急，¥410"],
      ["最快", "新干线，13–15 分钟"],
      ["从大阪站出发", "JR，¥580，29 分钟"],
    ],
    text: (
      <>
        <strong>大阪到京都</strong>最便宜的是<strong>阪急</strong>：从大阪梅田到京都河原町约 43 分钟、¥410。最快的是从新大阪到京都的
        <strong>新干线</strong>，13–15 分钟（smartEX 不指定座位车票 ¥1,450）；从大阪站出发则乘<strong>JR 新快速</strong>，约 29
        分钟、¥580。包括从淀屋桥到祇园四条的<strong>京阪</strong>（¥490，约 49 分钟）在内，四条线路都是直达，不用换乘，也都无需预约。数据来自各运营公司，最后确认日期：{CHECKED}。
      </>
    ),
  },
  compare: {
    label: "比较",
    h2: "大阪到京都应该乘哪种电车？",
    intro: (
      <>
        <strong>乘离你酒店最近的车站发车的那条线。</strong>每条线路从大阪不同的车站出发，到达京都不同的区域，所以两端步行到车站的距离，比票价差距更重要。
      </>
    ),
    headers: ["线路", "出发", "到达", "用时", "票价（成人单次）", "IC 卡", "适合"],
    verdict: [
      "结论",
      "最便宜 → 阪急",
      "最快 → 新干线",
      "从大阪站 → JR",
      "去祇园 → 京阪",
      "除新干线外都可用 ICOCA（新干线用 smartEX）",
      "全部不用换乘、无需预约",
    ],
    rows: [
      {
        line: "阪急京都线（特急）",
        from: "大阪梅田",
        to: "京都河原町（四条）",
        time: "约 43 分钟；每小时 6 班",
        fare: "¥410",
        ic: "可以（ICOCA、Suica 等）",
        forWho: "票价最便宜；住在梅田；行程从祇园、锦市场或阪急岚山开始",
      },
      {
        line: "JR 京都线（新快速）",
        from: "大阪（梅田）",
        to: "京都站",
        time: "约 29 分钟；每小时 4 班，5:00–24:00",
        fare: "¥580",
        ic: "可以",
        forWho: "持关西地区铁路周游券或 JR Pass；去伏见稻荷、乘 JR 去岚山，或在京都站换乘公交车",
      },
      {
        line: "京阪本线（特急）",
        from: "淀屋桥（或京桥）",
        to: "祇园四条 / 三条",
        time: "约 48–49 分钟；每小时 5 班",
        fare: "¥490",
        ic: "可以",
        forWho: "住在淀屋桥或京桥附近；去祇园、八坂神社，以及步行前往清水寺",
      },
      {
        line: "东海道新干线",
        from: "新大阪",
        to: "京都站",
        time: "13–15 分钟；东行方向每天 152 班",
        fare: "smartEX 不指定座位车票 ¥1,450",
        ic: "需通过 smartEX，不能只用 IC 卡进站",
        forWho: "住在新大阪附近；持 JR Pass 乘光号（Hikari）或回声号（Kodama）；带着行李继续前往东京",
      },
    ],
    note: (
      <>
        最后确认：{CHECKED}。来源：{ext(HANKYU_URL, "阪急，从大阪到京都的交通")}（阪急 ¥410，约 43 分钟，每小时 6 班；JR ¥580，约 29 分钟，每小时 4 班，5:00–24:00；京阪 ¥490，约 49 分钟，每小时 5 班）；
        {ext(JR_FARE_URL, "JR 西日本京阪神票价（附件 4：大阪–京都 ¥580）")}；
        {ext(KEIHAN_FARE_URL, "京阪淀屋桥出发票价（祇园四条 ¥490，2025 年 10 月 1 日起）")}；
        {ext(KYOTO_TRAVEL_URL, "京都市观光协会，前往京都的交通")}（JR 约 30 分钟、阪急约 45 分钟、京阪约 48 分钟）；
        {ext(JRC_URL, "JR 东海列车运行信息")}（12 月 2 日东行全部 152 班，新大阪 → 京都 13–15 分钟）；
        {ext(SMARTEX_URL, "smartEX 不指定座位车票价格")}（京都–新大阪 ¥1,450）。
      </>
    ),
  },
  sameDay: {
    heading: "去京都的同一天，可以一起预订的项目",
    cards: [
      {
        kind: "周游券 · JR",
        label: "JR 西日本关西地区铁路周游券",
        why: "JR 西日本的周游券，可乘去京都的新快速和关西机场出发的机场特急 HARUKA，但不能乘新干线。机场往返也在同一段时间内时才划算。",
        ctaLabel: "查看关西地区铁路周游券 →",
      },
      {
        kind: "周游券 · 阪急、京阪",
        label: "KANSAI RAILWAY PASS（2 日或 3 日）",
        why: "用阪急与京阪代替 JR，适合行程最后在祇园或河原町、而不是京都站结束的人。",
        ctaLabel: "查看 KANSAI RAILWAY PASS →",
      },
      {
        kind: "大阪出发一日游",
        label: "京都奈良一日游：嵯峨野观光小火车、奈良公园与伏见稻荷",
        why: "不用研究电车的京都一日行程：从大阪出发，游览岚山、奈良与伏见稻荷。",
        ctaLabel: "查看大阪出发行程 →",
      },
      {
        kind: "京都市内一日游",
        label: "京都热门景点巴士一日游",
        why: "在京都站集合：乘电车到京都后，市内的移动路线由导游安排。",
        ctaLabel: "查看京都巴士一日游 →",
      },
      {
        kind: "上网",
        label: "Klook 日本 eSIM",
        why: "站台编号、延误信息和京都站出发的公交车，都要用手机查看。",
        ctaLabel: "查看 Klook eSIM →",
      },
    ],
  },
  cheapest: {
    label: "最便宜",
    h2: "大阪到京都最便宜的方式是什么？",
    text: (
      <>
        <strong>阪急，单次 ¥410。</strong>特急从大阪梅田每小时发车 6 班，途中停靠乌丸，约 43 分钟到达京都河原町；在闸机刷 ICOCA 或 Suica 即可进站。
        <Link href="/zh-cn/guides/transport/ic-cards-japan#icoca" style={L}>ICOCA 卡</Link>
        在 JR 西日本车站售价 ¥2,000，其中 ¥500 是可退还的押金（{ICOCA_CHECKED}确认）。周末和节假日，同一条线路上还有 Kyo-train Garaku（京とれいん 雅洛）运行，不另收费（大阪梅田 9:32 发车，10:15 到达京都河原町）；PRiVACE 对号座车厢需另付 ¥500。其次是京阪 ¥490，然后是 JR ¥580。阪急往返为 ¥820，所以
        <K href={k.railwayPass}>KANSAI RAILWAY PASS</K>
        只有在同一段时间内也乘私营铁路去神户、奈良或机场时才划算。KANSAI ONE PASS 是按每段票价扣费的 IC 卡，不是优惠周游券，而且正在逐步停止销售。JR 方面，
        <Link href={AREA_PASS} style={L}>关西地区铁路周游券</Link>
        仍以 WEST QR 车票销售（只有纸质版已于 2026 年 9 月 30 日停售），比较见下文。
      </>
    ),
    note: (
      <>
        最后确认：{CHECKED}。{ext(HANKYU_URL, "阪急，大阪到京都")}；{ext(GARAKU_URL, "阪急，Kyo-train Garaku 时刻表")}；
        {ext(KEIHAN_FARE_URL, "京阪票价表")}；{ext(JR_FARE_URL, "JR 西日本票价")}。
      </>
    ),
  },
  passes: {
    label: "周游券",
    h2: "大阪到京都可以用 JR Pass 吗？",
    text: (
      <>
        <strong>JR 可以，阪急和京阪不可以。</strong>全国版 JAPAN RAIL PASS 可乘大阪站出发的新快速，以及新大阪出发的光号（Hikari）和回声号（Kodama）；京都市观光协会说明，持这张周游券乘希望号（Nozomi）需另付费用。
        <Link href={AREA_PASS} style={L}>JR 关西地区铁路周游券</Link>
        （WEST QR，1 日券 ¥2,700、2 日券 ¥4,700）可乘新快速，但“不能乘坐新干线”。JR 大阪–京都往返为 ¥1,160，所以 1 日券要划算，同一天还需要乘关西机场出发的 HARUKA，或有去奈良、姬路的行程。两种 JR 周游券都不能乘近铁（从大阪难波经大和西大寺到京都，¥1,140）；如果同一天走大阪–奈良–京都，
        <Link href="/zh-cn/guides/transport/kintetsu-rail-pass" style={L}>近铁周游券</Link>
        1 日券（¥1,900）更划算。不想自己安排电车的话，
        <Link href="/guides/attractions/kyoto-nara-day-tour-from-osaka" hrefLang="en" style={L}>大阪出发京都奈良一日游（英文）</Link>
        会用巴士在约 9 至 10 小时内游览两座城市。
      </>
    ),
    headers: ["车票", "JR 新快速", "新干线", "阪急 / 京阪"],
    rows: [
      ["结论", "任何 JR 周游券", "仅 JR Pass（希望号除外）", "买单次票或私营铁路周游券"],
      ["JAPAN RAIL PASS", "可以", "光号 / 回声号可以；希望号需另付费", "不可以"],
      ["WEST QR 关西地区铁路周游券（1 日 ¥2,700）", "可以", "不可以", "不可以"],
      ["单次票 / ICOCA", "¥580", "smartEX 不指定座位车票 ¥1,450", "¥410 / ¥490"],
    ],
    note: (
      <>
        最后确认：{CHECKED}。{ext(KANSAI_PASS_URL, "JR 西日本，WEST QR 关西地区铁路周游券")}；
        {ext(KYOTO_TRAVEL_URL, "京都市观光协会，前往京都的交通")}（持 JR Pass 乘希望号需另付费）；{ext(SMARTEX_URL, "smartEX 价格")}。
      </>
    ),
    ctas: ["JR 西日本关西地区铁路周游券 →", "KANSAI RAILWAY PASS（阪急、京阪）→"],
  },
  arrival: {
    label: "到达车站",
    h2: "到京都应该在哪一站下车？",
    text: (
      <>
        <strong>去南边和西边在京都站下车，去市中心和东边在河原町或祇园四条下车。</strong>JR 与新干线停靠京都站：从京都站乘 JR 奈良线约 5 分钟到伏见稻荷，岚山在 JR 嵯峨野线上（也是乘
        <Link href="/zh-cn/guides/attractions/sagano-romantic-train-tickets" style={L}>嵯峨野小火车</Link>
        的车站，2026 年 12 月 30 日至 2027 年 2 月 28 日停运），主要的市营公交车也从这里出发。阪急的终点是四条通地下的京都河原町，步行不远就到锦市场和先斗町。京阪沿鸭川东岸北上到祇园四条和三条，适合去祇园、八坂神社，以及步行前往清水寺；从祇园四条乘京阪到伏见稻荷为 ¥240。从各车站到各景点的路线见
        <Link href="/zh-cn/guides/transport/kyoto-transportation" style={L}>京都交通攻略</Link>
        ；从大阪的酒店到这些线路的方法见
        <Link href="/zh-cn/guides/transport/osaka-transportation" style={L}>大阪交通攻略</Link>
        。
      </>
    ),
    note: (
      <>
        最后确认：{CHECKED}。{ext(KYOTO_TRAVEL_URL, "京都市观光协会，前往京都的交通")}；JR 稻荷站与京阪票价为本站京都交通攻略中确认的数字。
      </>
    ),
  },
  dayTrip: {
    label: "一日游",
    h2: "大阪到京都一日游：要多早出发？",
    text: (
      <>
        <strong>大约 7:30 至 8:00 出发。</strong>JR 从 5:00 运行到午夜，新快速约 29 分钟，所以乘 8:00 的车约 8:30 到京都站，9:00 前可到伏见稻荷。从梅田乘阪急特急多花约 15 分钟，但如果行程从祇园开始就不用换乘。回程电车运行到接近午夜，在祇园吃完晚饭也能回大阪，不用另订酒店。完整的一日路线见
        <Link href="/guides/attractions/kyoto-1-day-itinerary" hrefLang="en" style={L}>京都一日游行程（英文）</Link>
        ；一共有三天的话，请看
        <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={L}>大阪京都三天行程（英文）</Link>
        。
      </>
    ),
    headers: ["大阪出发", "线路", "到达京都", "第一站"],
    rows: [
      ["结论", "8:00 前出发", "约 8:30 前到京都站", "9:00 前到伏见稻荷"],
      ["8:00，大阪站", "JR 新快速（约 29 分钟）", "约 8:30，京都站", "乘 JR 奈良线到稻荷约 5 分钟"],
      ["8:00，大阪梅田", "阪急特急（约 43 分钟）", "约 8:45，京都河原町", "锦市场，步行到祇园"],
      ["8:00，淀屋桥", "京阪特急（约 49 分钟）", "约 8:50，祇园四条", "八坂神社，再步行到清水寺"],
    ],
    note: (
      <>
        最后确认：{CHECKED}。用时与 JR 运行时间来自{ext(HANKYU_URL, "阪急，大阪到京都")}；到达时间是出发时间加上所列用时，不是时刻表。
      </>
    ),
    cta: "大阪出发京都一日游 →",
  },
  faq: [
    {
      q: "大阪到京都怎么去？",
      a: `乘四种直达电车之一，都无需预约：从大阪梅田到京都河原町的阪急（¥410，约 43 分钟）、从大阪站到京都站的 JR 新快速（¥580，约 29 分钟）、从淀屋桥到祇园四条的京阪（¥490，约 49 分钟），或从新大阪到京都的新干线（13–15 分钟，smartEX 不指定座位车票 ¥1,450）。请根据离酒店最近的车站和要去的京都区域来选。数据来自各运营公司，${CHECKED}确认。`,
    },
    {
      q: "大阪到京都最便宜的方式是什么？",
      a: "阪急：从大阪梅田到京都河原町成人 ¥410，特急约 43 分钟，可以刷 ICOCA 或 Suica 进站。京阪到祇园四条 ¥490，JR 到京都站 ¥580。阪急往返 ¥820，所以只有乘车次数超过这两段时，一日券才划算。",
    },
    {
      q: "大阪到京都可以用 JR Pass 吗？",
      a: "JR 可以，阪急和京阪不可以。全国版 JAPAN RAIL PASS 可乘大阪出发的 JR 新快速，以及新大阪出发的光号和回声号；希望号需另付费用。WEST QR 关西地区铁路周游券（1 日 ¥2,700）可乘新快速，但不能乘新干线。",
    },
    {
      q: "到京都应该在哪一站下车？",
      a: "去伏见稻荷（乘 JR 奈良线约 5 分钟）、乘 JR 去岚山或乘市营公交车，在京都站下车；去锦市场、先斗町与祇园西侧，在京都河原町（阪急）下车；去祇园、八坂神社以及步行前往清水寺，在祇园四条（京阪）下车。",
    },
    {
      q: "大阪到京都一日游要多早出发？",
      a: "大约 7:30 至 8:00。JR 大阪–京都之间从 5:00 运行到午夜，新快速约 29 分钟，所以 8:00 出发约 8:30 到京都站，再乘 JR 奈良线约 5 分钟，9:00 前可到伏见稻荷。回程电车运行到接近午夜。",
    },
  ],
  related: [
    { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
    { href: "/zh-cn/guides/transport/kyoto-transportation", title: "京都交通攻略 2026：公交、地铁票价与一日券整理" },
    { href: "/zh-cn/guides/transport/osaka-transportation", title: "大阪交通攻略 2026：地铁票价、一日券与 ICOCA" },
    { href: "/guides/attractions/kyoto-1-day-itinerary", title: "京都一日游行程（英文）" },
    { href: "/guides/attractions/osaka-kyoto-3-day-itinerary", title: "大阪京都三天行程（英文）" },
    { href: "/guides/attractions/kansai-5-day-itinerary", title: "关西五天行程：大阪、京都、奈良、神户（英文）" },
    { href: "/zh-cn/guides/transport/kansai-airport-to-kyoto", title: "关西机场到京都怎么去 2026：HARUKA 与利木津巴士比较" },
    { href: "/guides/attractions/where-to-stay-in-kyoto", title: "京都住宿区域（英文）" },
  ],
  banner: {
    title: "半小时到京都",
    desc: "电车无需预约；需要提前预订的是导览一日游，以及在京都多住一晚的酒店。",
    ctas: ["大阪出发京都一日游 →", "关西地区铁路周游券 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnOsakaToKyotoPage({ updated }: { updated: PageUpdated }) {
  return (
    <OsakaKyotoIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="出发前预订"
          heading="在京都玩一天，需要先预订什么？"
          intro="电车无需预约。京都一日行程中会售罄或需要指定日期的，是导览行程、第二天的住宿、划算时的周游券，以及上网用的流量。Klook 价格因日期而异，请打开商品页面查看你出行日期的价格。"
          items={tripPrepItems}
        />
      }
    />
  );
}
