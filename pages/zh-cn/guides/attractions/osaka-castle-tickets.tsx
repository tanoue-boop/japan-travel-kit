import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  osakaAmazingPass,
  osakaCastleNishinomaruWalkingTour,
  osakaCastleSameDayCards,
  osakaCastleTicket,
  osakaCastleTripPrep,
  osakaCastleUmedaTonboriDayTour,
  osakaSkyVistaHalfDayBusTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-castle-tickets) section by section as of
// 2026-11-26 (task-jtk-20261126-TR02): same sections, tables, FAQ and Klook CTAs in the same
// places. Every figure, date and source is the English page's (osakacastle.net, osaka-info.jp and
// osaka-amazing-pass.com, read 23 Oct 2026; price table re-read 23 Nov 2026); nothing is added.
// Title term: 大阪城天守阁门票 — osaka-info.jp's Simplified Chinese (zh-CHS) pages call the keep
// 大阪城天守阁 and the boat 大阪城御座船, and Simplified Chinese guides read by Singapore and
// Malaysia readers search 大阪城天守阁门票 / 大阪城御座船, so both sit in the title.
//
// Re-aligned to the English page on 2026-12-03 (task-jtk-20261203-03): answer-first hero, the
// "pay before you go" cards, the December glance table, the booking question H2, the turrets'
// December closure, the Gozabune's 28 Dec – 3 Jan closure and the lift-to-5F correction. Same
// figures and sources as the English page, re-read 3 Dec 2026.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/osaka-castle-tickets";
// C01 (24 Dec 2026, task jtk-20261224-C01): landing queries "天守阁门票" / "大阪城天守阁门票"; Ctrip's
// "门票多少钱 / 营业时间" pages lead the results. Title = H1 = og = JSON-LD headline, price and hours in
// it (1st title change). osakacastle.net/guide/ re-read today: adult ¥1,200, university / high school
// ¥600, junior high and under free, 9:00–18:00 (last entry 17:30), closed 28 Dec – 1 Jan.
const TITLE = "大阪城天守阁门票 2026：多少钱？成人¥1,200・开放时间";
const H1 = TITLE;
const DESC =
  "大阪城天守阁门票多少钱：成人 ¥1,200、大学生与高中生 ¥600，初中生及以下免费。开放 9:00–18:00（17:30 截止入场），12/28–1/1 闭馆。";
const RECHECKED_ISO = "2026-12-24";

/** Every figure on this page was read on this date (the English page's CHECKED_ISO). */
const CHECKED_ISO = "2026-12-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const LAST_CHECKED_ISO = "2026-12-03";
// The pass price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);

const TICKET_URL = klookFor(osakaCastleTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const WALK_URL = klookFor(osakaCastleNishinomaruWalkingTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(osakaCastleUmedaTonboriDayTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    tier: "成人",
    price: "¥1,200",
    what: "可参观天守阁 8 层，同一天也可进入丰臣石垣馆",
  },
  {
    tier: "大学生与高中生",
    price: "¥600",
    what: "购票时需出示学生证，外国学生需出示 ISIC 国际学生证。没有证件按成人票价收费",
  },
  {
    tier: "初中生及以下",
    price: "免费",
    what: "需出示年龄证明，学生手册、健康保险证或护照均可",
  },
  {
    tier: "团体票（15 名及以上付费游客）",
    price: "¥1,080 / ¥540",
    what: "分别为成人与学生票价，符合免费入场条件的游客仍可免费参观",
  },
  {
    tier: "大阪周游卡持有者",
    price: "免费",
    what: "每个使用日可入场 1 次，不限入场时段",
  },
];

const parkRows = [
  {
    place: "大阪城天守阁（主楼）",
    fee: "成人 ¥1,200",
    hours: "9:00 – 18:00（最晚入场时间为 17:30）",
    pass: "周游卡免费",
    note: "门票包含丰臣石垣馆。12 月 28 日至 1 月 1 日闭馆",
  },
  {
    place: "西之丸庭园",
    fee: "¥300（樱花季 ¥350）",
    hours: "3–10 月 9:00 – 17:00，11–2 月 9:00 – 16:30（闭园前 30 分钟停止入场）",
    pass: "周游卡免费",
    note: "可以拍出明信片般天守阁景色的草坪，种有约 300 棵樱花树。每周一及年末年初闭园",
  },
  {
    place: "大阪城御座船（Gozabune）",
    fee: "成人（16 岁以上）¥1,800、中小学生 ¥900、65 岁以上 ¥1,200、学龄前儿童免费",
    hours: "10:00 – 16:30（末班）。12 月 28 日至 1 月 3 日停运",
    pass: "周游卡免费，但需要在现场换取船票",
    note: "绕内护城河一圈约 20 分钟。初中生及以下儿童不能单独乘船",
  },
  {
    place: "大阪城橹（Yagura）",
    fee: "高中生及以上 ¥900（含西之丸庭园）",
    hours: "10:00 – 16:30（最晚入场时间为 16:00），仅在特别开放日开放，2026 年的开放期已于 11 月 29 日结束",
    pass: "周游卡免费",
    note: "被指定为日本重要文化财产的城橹，可参观城防建筑内部，而非天守阁。12 月不开放",
  },
  {
    place: "海洋堂手办博物馆（KAIYODO Figure Museum），位于 MIRAIZA OSAKA-JO",
    fee: "成人 ¥1,000 / 儿童 ¥500",
    hours: "9:30 – 17:30（最晚入场时间为 17:00）",
    pass: "周游卡免费",
    note: "位于天守阁旁的原陆军司令部大楼内，MIRAIZA OSAKA-JO 建筑本身可以免费进入",
  },
];

const accessRows = [
  {
    station: "JR 大阪城公园站（大阪环状线）",
    walk: "约 15–20 分钟",
    note: "游客最常用的车站，经过大阪城大厅（Osaka-jo Hall）一侧进入，沿途经过公园内的咖啡馆与餐饮区",
  },
  {
    station: "JR / 大阪地铁 森之宫站",
    walk: "约 15–20 分钟",
    note: "地铁 1 号与 3-B 号出口。从南侧进入，沿途比从大阪城公园站出发的路线更安静",
  },
  {
    station: "大阪地铁 谷町四丁目站",
    walk: "约 15–20 分钟",
    note: "谷町线 1-B 号出口、中央线 9 号出口。从西侧经大手门进入，这条路线经过大阪城历史上的正门",
  },
  {
    station: "大阪地铁 / 京阪 天满桥站",
    walk: "约 15–20 分钟",
    note: "地铁谷町线 3 号出口。从北侧进入，离御座船乘船处最近",
  },
  {
    station: "大阪地铁 大阪商务园区站（OBP）",
    walk: "约 15–20 分钟",
    note: "长堀鹤见绿地线 1 号出口，适合住在 OBP 高层建筑群一带的游客",
  },
];

const whoFor = [
  {
    title: "以下情况适合 9:00 前往",
    desc: `你想参观天守阁又不想排队。天守阁 9:00 开门，官方网站提醒，人多时可能在 17:30 之前停止入场，所以刚开馆时是唯一不受上述入场限制的时段。上午参观完，整个下午还可以留给庭园和御座船。${CHECKED}核查。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "以下情况适合下午前往",
    desc: "你更想游览公园，而不是参观博物馆。园区免费，天守阁 18:00 关门后仍可游览，天黑后天守阁有夜间亮灯，黄昏时分从大手门走进城内的这段路，是整个景区最好的拍照路线。只是要注意城内几处更早关门的设施：御座船末班为 16:30，城橹也于 16:30 关闭。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="2" y1="22" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    title: "以下情况适合购买周游卡",
    desc: `你不只参观天守阁。大阪城公园内五处收费景点的现场票价，成人合计 ¥5,200，而持 ${PASS_1_DAY} 的大阪周游卡一日券即可免费游览全部五处，还包含地铁。天守阁、御座船和海洋堂手办博物馆三项合计 ¥4,000，单这三项就超过周游卡价格。设施列表于${CHECKED}核查，周游卡价格于 2026 年 12 月 3 日核查。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16v5a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
        <path d="M12 6v12" strokeDasharray="2 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "购票前，先确定要游览几处收费景点",
    desc: `天守阁门票为 ¥1,200，大多数游客只考虑了这一项。但城墙内还有四处收费景点：西之丸庭园、大阪城御座船、大阪城橹和 MIRAIZA OSAKA-JO 里的海洋堂手办博物馆，成人全部加起来是 ¥5,200。买哪种票，取决于你打算游览其中两处还是全部五处，而不是天守阁本身。${CHECKED}核查。`,
  },
  {
    title: "三个或以上，买周游卡更便宜",
    desc: `五处景点持大阪周游卡都可免费入场，周游卡一日 ${PASS_1_DAY}（官方价格，2026 年 12 月 3 日核查）。天守阁加御座船现场票价 ¥3,000，天守阁加庭园加御座船 ¥3,300，两者都略低于周游卡价格，要把当天的地铁车费也算进去才划算。天守阁、御座船和海洋堂手办博物馆三项合计 ¥4,000，只游览城墙内的景点，门票费用就已超过周游卡价格。`,
  },
  {
    title: "只去天守阁的话，提前买单张门票",
    desc: "天守阁不接受入馆预约，也不设入场时段，所以没有必须提前办的手续：售票处当天就卖票。提前购票只是提前付款，不是预约。osakacastle.net 上有天守阁官方网上购票网站的链接，Klook 也出售同一张门票，可在中文页面使用日本境外发行的银行卡购买。春季周末值得提前买，因为人多时工作人员可能在 17:30 之前截止售票队伍。付款前请确认订单中注明的取消期限。",
  },
  {
    title: "御座船当天在现场购票",
    desc: "御座船是这里唯一无法提前办理购票或换票的项目：船票在天守阁北侧、极乐桥西边的售票处销售，周游卡持有者也在同一个柜台换取注明乘船时间的船票。座位有限，须按船票注明的时间登船，所以要在上午早些时候换票，不要等到 16:00。",
  },
  {
    title: "天守阁安排 1 小时，城墙一带再安排 1 小时",
    desc: `大阪官方旅游网站给出的天守阁参考游览时间约为 60 分钟，考虑到馆内有 8 层展览，电梯只直达 5 楼，之后要走楼梯，这一时间较为合适。周围的公园要另外留 1 到 2 小时：护城河、大手门沿线和丰臣时代的石垣都不收费，也最值得花时间。所需时间于${CHECKED}核查。`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "大阪城天守阁门票多少钱？",
    a: `天守阁（大阪城天守阁博物馆）成人门票 ¥1,200（${dateLabel(RECHECKED_ISO, LOCALE)}在 osakacastle.net 再次核查）。大学生与高中生出示学生证 ¥600，初中生及以下出示年龄证明免费。15 名及以上付费游客的团体票价分别为 ¥1,080 和 ¥540。门票同一天也可进入丰臣石垣馆。外国学生需出示 ISIC 国际学生证，没有证件按成人票价收费。以上均于${CHECKED}在 osakacastle.net 与大阪官方观光网站核查。`,
  },
  {
    q: "大阪城天守阁的开放时间是几点？",
    a: `天守阁开放时间为 9:00 至 18:00，售票及入场截止时间均为 17:30，即闭馆前 30 分钟。12 月 28 日至 1 月 1 日闭馆。游客较多的日子，尤其要留意官网的这项提醒：游客多时，可能在 17:30 之前停止入场，所以樱花季 17:00 才到很可能进不去。公园本身没有大门，也没有关门时间。${CHECKED}核查。`,
  },
  {
    q: "参观大阪城需要多长时间？",
    a: `大阪官方旅游网站给出的天守阁参考游览时间约为 60 分钟，这一参考游览时间是准确的：8 层展览，电梯直达 5 楼，从 5 楼到 8 楼观景台以及下楼全程都走楼梯，沿参观路线依次游览。城内园区至少再留 1 小时：外护城河与内护城河、大手门沿线和丰臣时代的石垣都免费，这些景观也是值得专程前来的原因。如果还要去庭园和坐御座船，就把大阪城当作半天行程来安排。`,
  },
  {
    q: "大阪城公园内还有哪些设施要收费？",
    a: `天守阁以外还有四处，正是这四处景点，使大阪城的门票总费用从 ¥1,200 增至 ¥5,200。西之丸庭园 ¥300（樱花季 ¥350），3 至 10 月 9:00–17:00，11 至 2 月 9:00–16:30，周一休园。大阪城御座船成人（16 岁以上）¥1,800、中小学生 ¥900、65 岁以上 ¥1,200、学龄前儿童免费，运行时间 10:00 至 16:30，12 月 28 日至 1 月 3 日停运。大阪城橹高中生及以上 ¥900，10:00–16:30，最晚入场时间为 16:00，但只在特别开放日开放，2026 年的开放期已于 11 月 29 日结束，12 月不开放。MIRAIZA OSAKA-JO 内的海洋堂手办博物馆成人 ¥1,000、儿童 ¥500，9:30–17:30。公园内其他地方，包括护城河、城门、石垣和 MIRAIZA OSAKA-JO 建筑本身，都免费。票价于${CHECKED}核查。`,
  },
  {
    q: "大阪城天守阁包含在大阪周游卡里吗？",
    a: `包含。天守阁是周游卡的第 18 号设施，每个使用日可免费入场 1 次，公园内另外四个收费设施也包含在内。周游卡运营方的设施列表包括大阪城天守阁、西之丸庭园、大阪城橹、MIRAIZA OSAKA-JO 的海洋堂手办博物馆和御座船，成人现场票价合计 ¥5,200，而一日周游卡为 ${PASS_1_DAY}。持周游卡仅可在 15:00 前免费进入梅田蓝天大厦观景台，大阪城的设施则都没有时间段限制，但御座船需要在其专用售票处凭周游卡换取注明时间的船票。设施列表于${CHECKED}核查。`,
  },
  {
    q: "只去大阪城的话，买大阪周游卡划算吗？",
    a: `游览三处收费景点，或者游览两处景点并整天乘坐地铁，才划算。周游卡为 ${PASS_1_DAY}（官方价格，2026 年 12 月 3 日核查）。天守阁（¥1,200）加御座船（¥1,800）现场票价 ¥3,000，再加庭园是 ¥3,300，两者都不到周游卡价格，要算上周游卡同样包含的大阪地铁车费才划算。天守阁、御座船和海洋堂手办博物馆（¥1,000）合计 ¥4,000，直接超过周游卡价格。只去天守阁则不划算。大阪周游卡攻略（英文）用同样的方法测算了游览大阪市内各景点的费用。`,
  },
  {
    q: "怎么去大阪城？",
    a: `大阪城公园可从周边五个车站步行抵达，走到天守阁都要大约 15 到 20 分钟，因为公园很大，天守阁在正中间，没有近路。最常用的是大阪环状线的 JR 大阪城公园站；森之宫站位于公园南侧，JR 和地铁均可到达；大阪地铁谷町四丁目站（谷町线 1-B 号出口、中央线 9 号出口）经大手门进入，这条路线经过大阪城历史上的正门；地铁和京阪的天满桥站在北侧，离御座船最近；大阪商务园区站适合住在 OBP 高层建筑群一带的游客。市营巴士停靠大阪城大手前站和马场町站，河上游船停靠大阪城港。车站与出口于${CHECKED}在 osakacastle.net 核查。`,
  },
  {
    q: "什么时候去大阪城人最少？",
    a: `早上去，并且避开 4 月上半月。天守阁 9:00 开门，官方网站说明人多时可能在 17:30 之前停止入场，这说明人最多的是中午前后。春季客流高峰期很明确，可以特意避开，也可以专程前往：2026 年西之丸庭园樱花季的夜间特别开放是 3 月 20 日至 4 月 12 日，开放到 21:00，最晚入场时间为 20:30，门票 ¥350。那两周是这里景色最美、游客也最多的时期，人数远多于平时。避开这段时间的平日早上，人少很多。`,
  },
  {
    q: "大阪城天守阁门票需要提前购买吗？",
    a: "不需要。天守阁官网明确表示不接受入馆预约，也不设入场时段，售票处销售当天门票至 17:30，但人多时工作人员可能提前截止售票队伍。提前购票是为了方便：osakacastle.net 上有官方网上购票网站的链接，Klook 也出售同一张门票，可在中文页面使用日本境外发行的银行卡购买，并拿到扫码入场的二维码。真正不能留到傍晚的只有两项：座位有限、须按船票注明的时间登船的御座船，以及有成团人数要求和固定出发时间的导览团。",
  },
  {
    q: "带孩子去大阪城合适吗？",
    a: "从票价看很合适：初中生及以下出示年龄证明免费，所以天守阁是大阪市内家庭出游最便宜的主要景点之一。实际要注意的是距离和楼梯。每个车站走到天守阁都要 15 到 20 分钟，博物馆有 8 层，电梯只到 5 楼且经常排队，盛夏时开阔的步道几乎没有树荫。不过，宽敞的公园弥补了这些不足，这里是大阪市中心少有的可以让孩子随意奔跑的地方。最容易给孩子留下深刻印象的是御座船，但初中生及以下儿童必须有大人陪同才能乘船。",
  },
  {
    q: "下雨天去大阪城合适吗？",
    a: "部分景点适合，室内外的区别很清楚。天守阁是 8 层的室内博物馆，持 ¥1,200 的门票参观天守阁不受天气影响，MIRAIZA OSAKA-JO 的海洋堂手办博物馆也在室内。下雨时其他项目就不适合了：御座船在露天的护城河上行驶，西之丸庭园是一片草坪，前往城橹需要穿过露天区域，从每个车站走过来的 15 到 20 分钟路程也没有遮挡。下雨天只买天守阁门票，护城河和庭园留到其他日子。",
  },
];

// The same five cards as the English page (osakaCastleSameDayCards), in the same order, with
// the Klook product switched to the zh-CN storefront.
const sameDayCards: KlookSameDayCard[] = [
  withKlookLocale(osakaCastleSameDayCards[0], LOCALE, {
    kind: "周游卡",
    label: "大阪周游卡（Osaka Amazing Pass）",
    ctaLabel: "在 Klook 查看大阪周游卡 →",
    why: "天守阁、西之丸庭园、御座船、城橹和海洋堂手办博物馆均为周游卡包含的景点，往返的地铁交通费用也包含在内。大阪海游馆不包含。",
  }),
  withKlookLocale(osakaCastleSameDayCards[1], LOCALE, {
    kind: "导览",
    label: "大阪城与西之丸庭园半日徒步导览游",
    ctaLabel: "查看大阪城徒步导览 →",
    why: "半日拼团导览，游览大阪城园区和单独收费的西之丸庭园（天守阁下方的草坪）。",
  }),
  withKlookLocale(osakaCastleSameDayCards[2], LOCALE, {
    kind: "美食导览",
    label: "道顿堀日间美食之旅",
    ctaLabel: "查看美食导览 →",
    why: "商品页面显示，活动时间为 11:00 至 14:00，地点为道顿堀：9:00 参观天守阁，之后到道顿堀边逛边品尝午餐。",
  }),
  withKlookLocale(osakaCastleSameDayCards[3], LOCALE, {
    kind: "地铁票",
    label: "大阪地铁一日券／二日券",
    ctaLabel: "查看大阪地铁票 →",
    why: "适合不买周游卡的大阪城一日：谷町四丁目、森之宫、天满桥和大阪商务园区都是大阪地铁车站，再坐一程就到道顿堀。",
  }),
  withKlookLocale(osakaCastleSameDayCards[4], LOCALE, {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "入场二维码、车站出口及御座船售票处的位置都要用手机查看，而穿过这个公园要 15 到 20 分钟。",
  }),
];

// The English page drops the trip-prep items already shown as same-day cards (notInTopCards);
// since 3 Dec 2026 that leaves the Umeda hotels, the Namba hotels, the Dotonbori cruise and the
// night bus tour. Copy is keyed by URL so the list follows the English order.
const TRIP_PREP_ZH_CN: Record<string, Partial<KlookTripPrepItem>> = {
  [osakaCastleTripPrep[0].url]: {
    label: "大阪梅田酒店",
    ctaLabel: "在 Klook 查看梅田酒店 →",
    why: "梅田是御堂筋线北部的主要交通枢纽，与大阪站相连，去大阪城、梅田的观景台都很近，前往大阪以外地区的列车也都在酒店附近搭乘。",
  },
  [osakaCastleTripPrep[1].url]: {
    label: "难波周边酒店",
    ctaLabel: "在 Klook 查看难波酒店 →",
    why: "同一天的南半段：从难波可以步行到道顿堀和黑门市场，前往关西机场的南海电铁也从这里出发。",
  },
  [osakaCastleTripPrep[2].url]: {
    label: "道顿堀游船",
    ctaLabel: "查看道顿堀游船 →",
    why: "从太左卫门桥码头出发、经过格力高广告牌的 20 分钟游船，适合安排在游览大阪城当天的傍晚。",
  },
  [osakaCastleTripPrep[3].url]: {
    label: "大阪“Nani Wonder”敞篷双层巴士夜游",
    ctaLabel: "查看夜游巴士 →",
    why: "从大阪站公交总站出发，沿御堂筋一路开到新世界的敞篷巴士夜游，适合安排在天守阁闭馆后。",
  },
};

const tripPrepItems: KlookTripPrepItem[] = osakaCastleTripPrep
  .filter((item) => !osakaCastleSameDayCards.some((c) => c.url === item.url))
  .map((item) => withKlookLocale(item, LOCALE, TRIP_PREP_ZH_CN[item.url] ?? {}));

/** The December 2026 glance table, same rows and values as the English page's glanceRows. */
const glanceRows: string[][] = [
  ["结论：天守阁", "成人 ¥1,200 · 学生 ¥600 · 初中生及以下免费", "9:00–18:00，最晚入场 17:30。12 月 27 日前每天开放，12 月 28 日至 1 月 1 日闭馆", "9:00 开馆时人最少；人多时售票队伍可能在 17:30 前截止", "不需要：不接受预约，也不设入场时段。网上购票可选"],
  ["西之丸庭园", "¥300（大阪官方旅游网站页面为 ¥200）", "11–2 月 9:00–16:30，最晚入场 16:00。每周一及年末年初闭园", "人最多的是樱花季，而不是冬季", "不需要：入口付款"],
  ["大阪城御座船", "成人（16 岁以上）¥1,800", "10:00–16:30（末班）。12 月 28 日至 1 月 3 日停运", "座位有限，只能按船票注明的时间登船", "无法提前预订：当天尽早在售票处购票或换票"],
  ["海洋堂手办博物馆（MIRAIZA OSAKA-JO）", "成人 ¥1,000 · 儿童 ¥500", "9:30–17:30，最晚入场 17:00", "室内，适合下雨天加入行程", "不需要"],
  ["大阪城橹（Yagura）", "高中生及以上 ¥900", "仅在特别开放日开放，2026 年的开放期已于 11 月 29 日结束", "—", "12 月不开放"],
];

const tourPicks = [
  withKlookLocale(osakaCastleNishinomaruWalkingTour, LOCALE, {
    title: "大阪城与西之丸庭园半日徒步导览游",
    desc: "半日拼团导览，游览大阪城园区和西之丸庭园。西之丸庭园是单独收费的草坪，可以拍出明信片般的天守阁景色，还有约 300 棵樱花树",
  }),
  withKlookLocale(osakaCastleUmedaTonboriDayTour, LOCALE, {
    title: "大阪城、梅田蓝天大厦与道顿堀游船一日游",
    desc: "导游带领的一日游，包括大阪城、梅田的观景台和道顿堀游船，路线由导游安排",
  }),
  withKlookLocale(osakaSkyVistaHalfDayBusTour, LOCALE, {
    title: "大阪 Sky Vista 敞篷双层巴士半日游",
    desc: "乘坐敞篷双层巴士的半日拼团游，经过大阪城、道顿堀和通天阁，适合在购物日安排半天，乘车轻松游览",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "大阪城天守阁门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.86rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ZhCnOsakaCastleTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            大阪城天守阁门票多少钱？成人 <strong>¥1,200</strong>（大学生与高中生 ¥600，初中生及以下免费），开放时间 <strong>9:00 至 18:00，最晚入场 17:30</strong>（{dateLabel(RECHECKED_ISO, LOCALE)}在 osakacastle.net 核查）。2026 年 12 月 27 日前每天开放，<strong>12 月 28 日至 1 月 1 日</strong>闭馆。不接受预约，也不设入场时段：当天在售票处购票，或提前网上购票即可；唯一需要留意的是售票队伍，人多时工作人员可能在 17:30 之前截止。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票价，附信息核实日期", "列出园内全部五处收费景点的门票价格"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>信息速览</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>天守阁</p>
                <p className={styles.verdictStatValue}>成人 ¥1,200，学生 ¥600</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开放时间</p>
                <p className={styles.verdictStatValue}>9:00–18:00，最晚入场时间为 17:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>参观时间</p>
                <p className={styles.verdictStatValue}>馆内约 60 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>从附近各车站步行约 15–20 分钟（至天守阁）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>要点：</strong>大阪城天守阁门票成人 <strong>¥1,200</strong>，大学生与高中生出示学生证 <strong>¥600</strong>，初中生及以下<strong>免费</strong>。一张门票同时包含丰臣石垣馆。天守阁开放时间为 <strong>9:00 至 18:00，最晚入场时间为 17:30</strong>，12 月 28 日至 1 月 1 日闭馆，大阪官方旅游网站给出的参考游览时间<strong>约为 60 分钟</strong>。从附近各车站<strong>步行约 15 到 20 分钟</strong>可到天守阁。很多游客在做预算时会忽略的是：公园内还有四处收费景点，即西之丸庭园、大阪城御座船（Gozabune）、大阪城橹（Yagura）和海洋堂手办博物馆（KAIYODO Figure Museum），<strong>五处景点现场票价合计 ¥5,200，持 {PASS_1_DAY} 的大阪周游卡一日券即可免费游览全部五处</strong>。12 月城橹不开放（2026 年的特别开放已于 11 月 29 日结束），开放的四处合计 ¥4,300。以上均于{CHECKED}核查。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看大阪城天守阁门票 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                大阪周游卡 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards
          heading="出发前先付款：周游卡、导览步行或美食团、地铁票与上网"
          cards={sameDayCards}
          footnote={
            <>
              大阪周游卡包含天守阁（osaka-amazing-pass.com 设施编号 18，2026 年 12 月 3 日核查），但不包含大阪海游馆，详见{" "}
              <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" hrefLang="en">海游馆门票攻略（英文）</Link>。
              抵达关西机场后，如果要去京都、新大阪或天王寺，而不是难波？{" "}
              <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL}>
                在 Klook 查看 JR HARUKA 车票 →
              </KlookLink>
            </>
          }
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一览 · 2026年12月</span>
          <h2 className={styles.sectionTitle}>大阪城票价、开放时间、人流与预约一览表</h2>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "价格", "开放时间（12月）", "人流", "需要预约吗？"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {glanceRows.map((row, r) => (
                    <tr key={row[0]} style={r === 0 ? { fontWeight: 600 } : undefined}>
                      {row.map((cell, c) => (
                        <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.84rem" }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: 2026-12-03 — <a href="https://www.osakacastle.net/guide/" target="_blank" rel="noopener noreferrer">osakacastle.net/guide/</a>（天守阁票价、开放时间、闭馆日及“不接受入馆预约”）、<a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com</a>（庭园、御座船、城橹与海洋堂手办博物馆的票价、时间和休息日），以及大阪官方旅游网站的<a href="https://osaka-info.jp/spot/osaka-castle-nishinomaru-garden/" target="_blank" rel="noopener noreferrer">西之丸庭园</a>和<a href="https://osaka-info.jp/spot/golden-wasen-osaka-castle-gozabune/" target="_blank" rel="noopener noreferrer">御座船</a>页面。西之丸庭园在周游卡运营方列表上为 ¥300，在大阪官方旅游网站页面上为 ¥200，请在入口确认。表中所有设施持大阪周游卡均可免费使用。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概况</span>
          <h2 className={styles.sectionTitle}>大阪城天守阁门票包含什么？</h2>
          <p className={styles.bodyText}>
            只包含一栋建筑。¥1,200 的门票可以进入<strong>大阪城天守阁</strong>，也就是重建的天守阁，馆内共 8 层，展示丰臣秀吉的生平以及最终导致丰臣家族灭亡的战役，电梯直达 5 楼，再走楼梯到 8 楼观景台；同一天还可以进入<strong>丰臣石垣馆</strong>。这就是这张门票包含的全部内容。
          </p>
          <p className={styles.bodyText}>
            大阪城内的其他地方分为免费区域和单独收费的景点，本页将分别说明。护城河、城门、大手门沿线和天守阁旁的 MIRAIZA OSAKA-JO（ミライザ大阪城）建筑都可以免费进入。庭园、内护城河上的御座船、城橹和手办博物馆则分别设有独立票价，闭馆时间较早，也需要分别排队。游览城墙内全部五处收费景点，成人门票共需 <strong>¥5,200</strong>，这也是为什么大阪城是大阪最能体现周游卡价值的单一景点。票价于{CHECKED}核查。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>大阪城天守阁门票（入场费）多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            按游客类别制定的固定票价，没有浮动价格，也没有提前购票折扣，售票处和网上价格相同。官方网站注明现行票价自 2025 年 4 月 1 日起实施：
          </p>
          <Table head={["适用人群", "门票", "说明"]} rows={priceRows.map((r) => [r.tier, r.price, r.what])} />
          <p className={styles.bodyText} style={noteStyle}>
            最近核实日期：{LAST_CHECKED_ISO}，来源：{" "}
            <a href="https://www.osakacastle.net/guide/" target="_blank" rel="noopener noreferrer">osakacastle.net/guide/</a>
            （¥1,200 / ¥600 / 免费，9:00–18:00，最晚入场时间为 17:30）。学生票和团体票于{CHECKED}在 osakacastle.net 与大阪官方观光网站核查。票价可能变动，购票前请确认。日本其他景点的门票价格及各自的核查日期，请看{" "}
            <Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              日本景点门票价格总表
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>开放时间</span>
          <h2 className={styles.sectionTitle}>大阪城天守阁几点开放？</h2>
          <p className={styles.bodyText}>
            天守阁开放时间为 <strong>9:00 至 18:00，售票及入场截止时间均为 17:30</strong>，即闭馆前 30 分钟。<strong>12 月 28 日至 1 月 1 日</strong>闭馆，一年中其他日子都开放。
          </p>
          <p className={styles.bodyText}>
            官网有一条特别提醒：游客多时，<strong>可能在 17:30 之前停止入场</strong>。所以樱花季傍晚才到，很可能进不去；这也是运营方针对馆内客流饱和时段给出的最明确提示。天守阁外的公园没有大门，也没有关门时间，博物馆关门后很久仍可以看城墙和夜间亮灯的天守阁。开放时间于{CHECKED}核查。
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预约</span>
          <h2 className={styles.sectionTitle}>大阪城天守阁门票需要提前预约吗？</h2>
          <p className={styles.bodyText}>
            <strong>不需要。</strong>天守阁官网明确表示不接受入馆预约，也不设入场时段，售票处销售当天门票至 17:30。唯一的限制是售票队伍本身：人多时工作人员可能在 17:30 之前截止，所以樱花季 17:00 以后才到有进不去的风险。{CHECKED}核查。
          </p>
          <p className={styles.bodyText}>
            不过在两种情况下提前付款仍然有用。如果只去天守阁，可以提前网上购票（osakacastle.net 上有官方购票网站的链接，Klook 也出售同一张门票，可用日本境外发行的银行卡购买），到了售票处就不用再付款。如果要去大阪城的三处或以上收费设施，出发前买好大阪周游卡即可全部覆盖。城内唯一的例外是御座船：无法提前预订，须在极乐桥旁的售票处购票，或换取注明登船时间的船票。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪城天守阁门票 →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪周游卡 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>城内设施</span>
          <h2 className={styles.sectionTitle}>大阪城公园内还有哪些设施要收费？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            一个公园里有五处收费景点。游客通常都会购买天守阁门票，额外的费用主要来自另外四处景点，其中三处比天守阁更早关门：
          </p>
          <Table
            head={["设施", "一般票价", "开放时间", "周游卡", "须知"]}
            rows={parkRows.map((r) => [r.place, r.fee, r.hours, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            票价与开放时间来自大阪周游卡运营方的设施列表，于{CHECKED}核查；御座船各类乘客的票价和庭园的休园日来自同一天的大阪官方观光网站。有一点要说明：西之丸庭园在周游卡运营方的现行列表上是 <strong>¥300</strong>，大阪官方旅游网站较早发布的页面上仍显示为 <strong>¥200</strong>，所以庭园门票可暂按 ¥200–300 估算，并在入口确认。公园内其他地方，包括护城河、大手门沿线、石垣和 MIRAIZA OSAKA-JO 建筑本身，都免费。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪城天守阁门票 →
            </KlookLink>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              大阪城与西之丸庭园徒步导览 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周游卡</span>
          <h2 className={styles.sectionTitle}>大阪城天守阁包含在大阪周游卡里吗？</h2>
          <p className={styles.bodyText}>
            <strong>包含。</strong>天守阁是<Link href="/zh-cn/guides/attractions/osaka-attractions-pass" style={linkStyle}>大阪周游卡</Link>的第 18 号设施，每个使用日可免费入场 1 次；在大阪城游览三处收费景点就能回本。周游卡运营方的列表包括大阪城公园内全部五处收费景点：天守阁、西之丸庭园、大阪城橹、海洋堂手办博物馆和御座船。成人现场票价合计 <strong>¥5,200</strong>，而一日周游卡为 <strong>{PASS_1_DAY}</strong>，而且和梅田蓝天大厦不同，这些设施都没有时间段限制。
          </p>
          <p className={styles.bodyText}>
            计算很简单。周游卡一日 {PASS_1_DAY}（官方价格，2026 年 12 月 3 日核查）。天守阁加御座船是 <strong>¥3,000</strong>，天守阁加庭园加御座船是 <strong>¥3,300</strong>，两者都略低于周游卡价格，要把当天的地铁车费算进去才划算。天守阁、御座船和海洋堂手办博物馆合计 <strong>¥4,000</strong>，只游览城墙内的景点，门票费用就已超过周游卡价格。只去天守阁则周游卡不划算，所以规则是：只去一处景点，买单张门票；去三处或以上，买周游卡。{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              大阪周游卡价格与回本测算表（英文）
            </Link>
            用同样的方法测算了游览大阪市内各景点的费用。
          </p>
          <p className={styles.bodyText}>
            用周游卡安排以大阪城为主的一日行程之前，还要留意城市另一边的一处景点。{" "}
            <Link href="/zh-cn/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>
              梅田蓝天大厦门票攻略
            </Link>
            说明了周游卡只在 <strong>15:00 前</strong>可以免费进入该观景台，因此周游卡一日行程应按以下顺序安排：上午去梅田观景台，下午去大阪城，不要反过来。{" "}
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              大阪周游卡攻略（英文）
            </Link>
            列出了周游卡包含的 40 多处景点、两日券价格和两处主要的不适用景点，{" "}
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              大阪景点攻略（英文）
            </Link>
            则说明了怎样围绕这些设施安排两三天的行程。设施列表于{CHECKED}核查。如果想参观保存至今的原有天守阁，而非重建的天守阁，{" "}
            <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>
              大阪出发的姬路城一日游（英文）
            </Link>
            搭乘 JR 新快速列车，单程约 1 小时。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪周游卡 →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              只买天守阁门票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎么去大阪城？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            大阪城公园可从周边五个车站步行抵达，<strong>从附近各车站步行到天守阁约 15 到 20 分钟</strong>。园区就是这么大，没有近路。不同车站的区别在于进入公园的方向，而不是步行距离：
          </p>
          <Table head={["车站", "步行到天守阁", "沿途情况"]} rows={accessRows.map((r) => [r.station, r.walk, r.note])} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            市营巴士停靠大阪城大手前站和马场町站，河上游船停靠北侧的大阪城港。车站与出口于{CHECKED}在 osakacastle.net 核查，步行时间来自同一天的大阪官方观光网站。{" "}
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            介绍了中央线和谷町线在大阪地铁网络中的位置；如果不买周游卡，{" "}
            <Link href="/zh-cn/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地铁一日券攻略
            </Link>
            比较了普通一日券与直接刷交通卡乘车的费用。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票步骤</span>
          <h2 className={styles.sectionTitle}>怎么购买大阪城天守阁门票</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪城天守阁门票 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              搭配梅田观景台与道顿堀游船的行程 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="大阪城门票订好了？出发前先准备手机上网。" />

        <KlookTripPrep
          label="同一天预订"
          heading="游览大阪城当天，适合搭配哪些行程？"
          intro="天守阁和城墙一带大约要半天，所以大阪城最适合与下午或傍晚的道顿堀搭配：乘坐经过格力高广告牌的 20 分钟游船，或在天守阁 18:00 闭馆后乘坐敞篷夜游巴士。住在梅田或难波，这一天的起点和终点都只需短程乘车。"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            用周游卡的一天，上午先去<Link href="/zh-cn/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>梅田蓝天大厦</Link>（周游卡只在 15:00 前免费），之后再去大阪城；<Link href="/zh-cn/guides/attractions/dotonbori-river-cruise" style={linkStyle}>道顿堀游船</Link>也包含在周游卡内，适合作为一天的收尾。大阪海游馆不在周游卡范围内，适合另外安排一天。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="大阪导览游及其他行程"
          intro="天守阁 1 小时、城墙 1 小时，就是半天，而大阪城位于梅田和道顿堀之间，前往哪一边都需要另外安排交通。第一个是有导游带领游览园区和庭园的导览团；第二个在一天内游览大阪城、梅田观景台，并乘坐道顿堀游船。Klook 的价格按日期变化，请打开商品页查看当前价格和集合地点。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/dotonbori-river-cruise", title: "道顿堀游船（2026）：票价、时间、码头与周游卡" },
            { href: "/zh-cn/guides/attractions/umeda-sky-building-tickets", title: "梅田蓝天大厦空中庭园门票 2026：¥2,000・开放时间" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "大阪周游卡 2026：¥3,500 值不值得买？附一日行程（英文）" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪景点攻略（2026）：哪些景点用周游卡更划算（英文）" },
            { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "海游馆门票（2026）：票价、开放时间与入场时段（英文）" },
            { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", title: "日本环球影城门票与快速通行证（2026）：该买哪一种" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地铁、电车与交通卡（英文）" },
            { href: "/zh-cn/guides/transport/osaka-metro-pass", title: "大阪地铁一日券 2026：Enjoy Eco Card ¥820，是否划算" },
            { href: "/zh-cn/guides/attractions/japan-attraction-ticket-prices", title: "日本景点门票价格 2026：官方票价与预约规则" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>只游览一处景点，还是全部五处？</h2>
            <p className={styles.ctaBannerDesc}>
              游览大阪城要花多少钱，取决于这个选择。如果只参观天守阁，购买 ¥1,200 的单独门票即可。再加上御座船、庭园或城橹，只游览城墙内的景点，周游卡就更划算，而且还包含地铁。付款前请确认订单中注明的取消期限。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看大阪城天守阁门票 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                大阪周游卡 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
