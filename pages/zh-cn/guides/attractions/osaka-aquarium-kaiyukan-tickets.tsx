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
import NextBookingBlock from "../../../../components/NextBookingBlock";
import {
  jrHarukaUrl,
  kaiyukanLegolandCombo,
  kaiyukanNifrelCombo,
  kaiyukanSameDayCards,
  kaiyukanSameDayPrep,
  osakaAmazingPassKaiyukanCombo,
  osakaAquariumKaiyukanTicket,
  osakaMetroDayPass,
  osakaPrivateWalkingTour,
  osakaSightsHighRatePrep,
  osakaSkyVistaHalfDayBusTour,
  santaMariaDayCruise,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-aquarium-kaiyukan-tickets) section by
// section as of 2026-11-28 (task-jtk-20261128-TR01): same sections, tables, FAQ and Klook CTAs in
// the same places. Every figure, date and source is the English page's; nothing is added. Title
// term: 海游馆门票 — the Simplified form of the aquarium's name with 门票, as Simplified results
// write it (大阪海游馆 门票 / 票价 on gltjp zh-hans, enjoy-osaka-kyoto-kobe zh-Hans, bring-you
// zh-hans). The pass is 大阪周游卡, as on the other Simplified Osaka pages.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets";
// C01 (30 Nov 2026): official name and price band lead, as on the English page.
// C01 (7 Dec 2026): "海游馆门票" + the official adult and child prices lead, as on the English page.
const TITLE = "海游馆门票：成人 ¥2,700–3,500、儿童 ¥1,400 起";
const H1 = TITLE;
const DESC =
  "大阪海游馆门票：网上预约成人 ¥2,700–¥3,200，旺日 ¥3,500 仅限现场售票；儿童 ¥1,400–¥1,800。售票处出售当日票。";
/** 7 Dec 2026 (C01): price and hours calendars Dec 2026–Feb 2027, as on the English page. */
const RECHECKED_ISO = "2026-12-07";

const CHECKED_ISO = "2026-11-19";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
/** The 15-minute entry unit and the 10:00 / 20:00 hours pattern: last read on this date. */
const SET_CHECKED = dateLabel("2026-10-22", LOCALE);
const RECHECKED = dateLabel(RECHECKED_ISO, LOCALE);

const OFFICIAL = {
  bands: "https://www.kaiyukan.com/info/group/",
  ticket: "https://www.kaiyukan.com/info/ticket/",
  calendar: "https://www.kaiyukan.com/info/ticket/kaiyukan/",
  hours: "https://www.kaiyukan.com/info/hours/",
  night: "https://www.kaiyukan.com/program/night/",
  harbor: "https://www.kaiyukan.com/thv/general/",
  captainLine: "https://www.kaiyukan.com/thv/captline/",
  santaMaria: "https://suijo-bus.osaka/intro/santamaria/",
  amazingPass: "https://osaka-amazing-pass.com/en/service_free.html",
};

const TICKET_URL = klookFor(osakaAquariumKaiyukanTicket.url, LOCALE);
const PASS_COMBO_URL = klookFor(osakaAmazingPassKaiyukanCombo.url, LOCALE);
const LEGO_COMBO_URL = klookFor(kaiyukanLegolandCombo.url, LOCALE);
const NIFREL_COMBO_URL = klookFor(kaiyukanNifrelCombo.url, LOCALE);
const SANTA_MARIA_URL = klookFor(santaMariaDayCruise.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const METRO_PASS_URL = klookFor(osakaMetroDayPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  {
    ticket: "结论：入馆电子票（指定日期与时段）",
    who: "成人 ¥2,700–¥3,200／儿童 ¥1,400–¥1,650",
    price: "¥2,700–¥3,200",
    what: "票价按日期而定，电子票约 30 天前开售。票价 ¥3,200 的日子只能预约 15:00 以后入场",
  },
  {
    ticket: "旺日：只能现场购票",
    who: "成人／儿童／幼儿",
    price: "¥3,500／¥1,800／¥900",
    what: "¥3,500 的日子不接受预约，只能当天在售票处购买（日历上为 2026 年 12 月 29–31 日和 2027 年 2 月 23 日）",
  },
  {
    ticket: "入馆门票",
    who: "儿童：小学生与初中生",
    price: "¥1,400–¥1,800",
    what: "成人 ¥2,700–¥2,800 的日子 ¥1,400，¥2,900 的日子 ¥1,500，¥3,200 的日子 ¥1,650，¥3,500 的日子 ¥1,800",
  },
  {
    ticket: "入馆门票",
    who: "幼儿：3 岁以上",
    price: "¥700–¥900",
    what: "多数日子 ¥700，¥3,200 的日子 ¥800，¥3,500 的日子 ¥900",
  },
  {
    ticket: "入馆门票",
    who: "2 岁及以下",
    price: "免费",
    what: "不需要门票",
  },
  {
    ticket: "入馆门票（残疾人士优惠）",
    who: "持残疾证明的游客及 1 名陪同人员",
    price: "上述票价的一半",
    what: "残疾人手册、Mirairo ID 应用或 My Number Portal 都可作为证明，不接受截图",
  },
  {
    ticket: "海游馆 + 圣玛丽亚号日间游船套票",
    who: "成人／初中生／小学生",
    price: "¥4,200／¥2,900／¥2,150 起",
    what: "按最低入馆票价分别购票，合计为 ¥4,700／¥3,400／¥2,400；游船运营方说明旺季套票价格可能调整",
  },
];

/** Dec 2026 – Feb 2027, as on the English page (read RECHECKED_ISO). Row 1 is the answer. */
const winterRows = [
  { dates: "最便宜：12 月 15–18 日、1 月 12 日、1 月 15–29 日的平日（13–14 日除外）", adult: "¥2,700", child: "¥1,400", hours: "10:00–20:00，最晚入馆 19:00", booking: "约 30 天前起购买电子票，或当天在售票处购买" },
  { dates: "其他多数 12 月、1 月、2 月日期", adult: "¥2,800", child: "¥1,400", hours: "按日期 9:30–10:30 开馆，20:00 闭馆", booking: "电子票或售票处" },
  { dates: "12 月 25 日、1 月 3 日、1 月 9 日、2 月 12 日、2 月 22 日", adult: "¥2,900", child: "¥1,500", hours: "8:30–9:30 开馆，20:00 闭馆", booking: "电子票或售票处" },
  { dates: "12 月 26–28 日、1 月 1–2 日、1 月 10–11 日、2 月 11 日、2 月 13–14 日、2 月 20–21 日", adult: "¥3,200", child: "¥1,650", hours: "8:30–9:00 开馆，20:00 闭馆", booking: "电子票仅限 15:00 以后入馆，更早的时段请在售票处购买" },
  { dates: "2026 年 12 月 29–31 日、2027 年 2 月 23 日", adult: "¥3,500", child: "¥1,800", hours: "12 月 29–31 日 8:30–20:30（最晚入馆 19:30）；2 月 23 日 9:00–20:00", booking: "不接受预约——只能当天在售票处购买" },
  { dates: "2027 年 1 月 13–14 日", adult: "休馆", child: "休馆", hours: "休馆", booking: "—" },
];

const timingRows = [
  {
    when: "最佳选择",
    official: "入馆费根据各日期的需求实行浮动定价",
    means: "在价格日历上选票价较低的日子，最好是学校假期以外的平日，入馆时段选下午三点左右或之后",
  },
  {
    when: "最拥挤（票价最高）的日子",
    official: "成人票价为 ¥3,200 的日期只能预约 15:00 以后入场；成人票价为 ¥3,500 的日期不接受预约",
    means: "票价日历上的高价日期即为客流量较大的日期。这些日子请安排下午参观",
  },
  {
    when: "未提前购票，直接到场",
    official: "售票处只卖当日票，售票时间为开馆至最晚入馆时间；不一定能买到想要的时段，也可能需要等候",
    means: "改买约 30 天前开售的指定日期与时段电子票",
  },
  {
    when: "17:00 起",
    official: "夜间展示 17:00–20:00，最晚入馆时间 19:00；时间随季节调整",
    means: "同一张门票，灯光和音乐切换为夜间展示模式，这一晚间时段较少被游客选择",
  },
  {
    when: "参观全馆",
    official: "沿单向参观路线游览全馆约需 90–120 分钟；自 2026 年 6 月 15 日起，离馆后不得再次入馆",
    means: "为馆内参观预留两小时，将用餐安排在入馆前或离馆后，不要中途离馆用餐",
  },
];

const nearbyRows = [
  {
    what: "最方便的搭配：圣玛丽亚号日间游船",
    time: "约 45 分钟；日间游船 11:00–16:00，每小时整点发船",
    price: "成人 ¥2,000、小学生 ¥1,000（每名成人可免费带 1 名学龄前儿童）",
    pass: "适用",
    note: "在水族馆旁的海游馆西码头上船。12 月 31 日及 1 月 12 日至 2 月 5 日停航；根据天气及海况决定是否开航",
  },
  {
    what: "天保山大摩天轮（112.5 米）",
    time: "就在隔壁；平日 10:00–21:00，周末及节假日 10:00–22:00",
    price: "¥1,000（大阪周游卡官网公布的常规票价）",
    pass: "适用",
    note: "运营方不同，所以没有海游馆 + 摩天轮套票。游船运营方另售摩天轮 + 圣玛丽亚号套票",
  },
  {
    what: "前往日本环球影城的 Captain Line 渡轮",
    time: "船程约 10 分钟；9:30–20:00，时刻表每月不同",
    price: "往返 ¥1,700（大阪周游卡官网公布的常规票价）",
    pass: "适用",
    note: "环球城码头（Universal City Port）距 JR 梦咲线环球城站步行约 5 分钟。海游馆出售 Captain Line 套票",
  },
  {
    what: "大阪乐高探索中心（LEGOLAND Discovery Center Osaka）",
    time: "位于同一建筑内；平日 10:00–18:00（最晚入场 16:00），周末 10:00–19:00（最晚入场 17:00）",
    price: "请见运营方网站",
    pass: "仅限指定日期，需提前预约",
    note: "不接受成人单独入场或儿童单独入场。海游馆出售乐高套票",
  },
];

const factRows = [
  {
    item: "购票及入馆方式",
    value: "须按指定日期和时段入馆，票价按日期浮动；电子票原则上 30 天前开售",
    source: "kaiyukan.com/info/ticket/",
  },
  {
    item: "售票处",
    value: "只卖当日票，售票时间为开馆至最晚入馆时间；想要的入场时段可能已售罄",
    source: "kaiyukan.com/info/ticket/",
  },
  {
    item: "客流高峰日期的预约规定",
    value: "成人票价为 ¥3,200 的日期只能预约 15:00 以后入场；成人票价为 ¥3,500 的日期不接受预约",
    source: "kaiyukan.com/info/group/",
  },
  {
    item: "夜间展示",
    value: "17:00–20:00，最晚入馆时间 19:00；时间随季节调整",
    source: "kaiyukan.com/program/night/",
  },
  {
    item: "再次入馆",
    value: "自 2026 年 6 月 15 日起，离馆后不得再次入馆，一张门票只能入馆一次",
    source: "kaiyukan.com/about/news/20564.html",
  },
  {
    item: "未满 3 岁",
    value: "2 岁及以下免费",
    source: "kaiyukan.com/info/ticket/kaiyukan/",
  },
  {
    item: "婴儿",
    value: "设有婴儿护理室（尿布更换台、冲调奶粉用热水机）及哺乳室",
    source: "kaiyukan.com/info/area/",
  },
  {
    item: "储物柜与轮椅",
    value: "入口附近、海游馆大厅及纪念品商店旁设有储物柜；轮椅可在服务台借用",
    source: "kaiyukan.com/info/area/",
  },
  {
    item: "交通",
    value: "大阪港站（中央线）1 号出口步行约 5 分钟；停车位约 1,000 个",
    source: "kaiyukan.com/info/access/",
  },
];

const whoFor = [
  {
    title: "适合购买指定日期及时段电子票的情况",
    desc: `你在周末或假期前往，或者只要能提前安排行程，都建议购买。购买官方电子票时需选定参观日期和入场时段，大约在参观日 30 天前开售；官方也提醒，在售票处购买当日票，不一定能买到想要的入场时段。${CHECKED} 确认。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M3 9h18M8 2v4M16 2v4" />
        <circle cx="12" cy="15" r="2.5" />
      </svg>
    ),
  },
  {
    title: "适合下午或晚间参观的情况",
    desc: `你想避开人潮，也想买到更便宜的票。17:00 起切换为夜间展示模式，灯光和音乐会改变；20:00 闭馆的日子最晚入馆时间为 19:00。成人票价最高 ¥3,200 的日子只接受 15:00 以后的预约，因此，在客流高峰日期，预约入馆的时段本身就安排在下午。${CHECKED} 确认。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    ),
  },
  {
    title: "适合购买套票的情况",
    desc: "如果你计划当天游览整个天保山港湾区，而不只是水族馆，就适合购买套票。海游馆的官方套票可搭配圣玛丽亚号港湾游船、前往环球城的 Captain Line 渡轮，或隔壁的乐高探索中心。也请注意清单上没有的项目：天保山大摩天轮由其他公司运营，因此没有海游馆与摩天轮的官方套票。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 15h18l-2 5H5z" />
        <path d="M12 3v9M12 3l6 3-6 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "先在票价日历中查询计划参观日期",
    desc: `海游馆采用浮动票价制（官方称“価格変動制”），入馆费根据需求按日期设定，没有统一的固定票价。成人价格区间为 ¥2,700 到 ¥3,200，官方还说明，成人票价为 ¥3,200 的日期只接受 15:00 以后的预约，票价为 ¥3,500 的日期则完全不接受预约。具体适用哪种票价，取决于计划参观的日期。${CHECKED} 确认。`,
  },
  {
    title: "选好入场时段，而不只是日期",
    desc: `官方电子票是指定日期与时段的门票（${CHECKED} 确认），入场时段以 15 分钟为单位（${SET_CHECKED} 确认）。想避开客流高峰，就要选好入馆时段：海游馆对各时段的入馆人数进行控制，以保持客流稳定，最拥挤的日子只接受 15:00 以后的预约。`,
  },
  {
    title: "大约 30 天前开始购票",
    desc: `官方表示电子票原则上在参观日 30 天前开售，售票处只卖当日票，售票时间为开馆至最晚入馆时间。因此，购票时间仍有一定限制：不用像东京需要指定时段的观景台那样在两周前半夜抢票，但也不是什么时候都能买到。${CHECKED} 确认。`,
  },
  {
    title: "想用中文界面或日本境外发行的银行卡付款，可以通过代售平台购票",
    desc: "官方电子票系统以日语为主。通过 Klook 购买，可在中文界面使用日本境外发行的银行卡付款，并获取入馆时使用的电子票二维码，套票及大阪周游卡组合产品也可在同一平台购买。取消期限和是否指定日期因产品而异，付款前请确认。",
  },
  {
    title: "离馆后不得再次入馆，请一次性完成参观",
    desc: `这是很多其他攻略还没更新的规定。海游馆自 2026 年 6 月 15 日起取消离馆后再次入馆的服务，理由是希望让每个时段的入馆人数保持稳定。在天保山 Market Place 吃完午饭后再返回馆内参观的安排已不可行：一张门票只能入馆一次。${CHECKED} 确认。`,
  },
];

/** The five questions in the FAQPage markup, as on the English page. */
const faqItems: FaqItem[] = [
  {
    q: "海游馆门票多少钱？",
    a: `海游馆门票在可预约的日子为成人（高中生或 16 岁以上）¥2,700–¥3,200、小学生与初中生 ¥1,400–¥1,650；只能现场购票的旺日（目前日历上为 2026 年 12 月 29–31 日和 2027 年 2 月 23 日）为 ¥3,500／¥1,800。3 岁以上幼儿 ¥700–¥900，2 岁及以下免费。票价按水族馆日历逐日设定。${RECHECKED} 在 kaiyukan.com 确认。`,
  },
  {
    q: "海游馆门票可以当天在售票处买吗？",
    a: `可以。售票处从开馆到最晚入馆时间只卖当日票，但官方提醒可能买不到想要的入馆时段、也可能需要等候；官方指定日期与时段的电子票约 30 天前开售。¥3,500 的旺日不接受预约，只能在售票处购买；¥3,200 的日子电子票只有 15:00 以后的时段。${RECHECKED} 确认。`,
  },
  {
    q: "参观海游馆需要多长时间？",
    a: `据海游馆介绍，沿单向参观路线游览全馆约需 90–120 分钟。参观路线从顶层开始，再沿着水槽螺旋向下，途中会经过有鲸鲨的太平洋水槽，所以只需走一次。自 2026 年 6 月 15 日起，离馆后不得再次入馆，请一次完成参观，再另外预留圣玛丽亚号游船（约 45 分钟）或隔壁摩天轮的时间。${CHECKED} 确认。`,
  },
  {
    q: "海游馆冬季开放时间是几点到几点？",
    a: `2026 年 12 月到 2027 年 2 月，海游馆按日期在 8:30–10:30 开馆（新年和节假日最早），20:00 闭馆，最晚入馆 19:00；12 月 29–31 日开放到 20:30（最晚入馆 19:30）。2027 年 1 月 13–14 日休馆。成人 ¥2,700 最便宜的日子是 12 月中旬和 1 月下旬的平日。${RECHECKED} 在 kaiyukan.com 开放时间与价格日历确认。`,
  },
  {
    q: "持大阪周游卡可以进入海游馆吗？",
    a: `不可以。${CHECKED} 确认的大阪周游卡合作设施清单里没有海游馆。周游卡（1 日券 ¥3,500）适用于旁边的三个设施：天保山大摩天轮、圣玛丽亚号日间游船，以及前往环球城码头的 Captain Line 渡轮，所以如果你在天保山这天也要乘坐这些，周游卡仍可能划算。Klook 也出售大阪周游卡 + 海游馆的组合产品，一次结账即可。`,
  },
];

/** Further questions shown on the page but kept out of the FAQPage markup. */
const moreFaqItems: FaqItem[] = [
  {
    q: "海游馆门票为什么每天价格不同？",
    a: `因为水族馆这样决定。海游馆表示引入浮动票价制（価格変動制），是为了根据需求设定“合理的价格”，让更多游客入馆。实际上，二月冷清的周二和黄金周的周六价格不同，任何第三方网页上的单一金额都不可能同时符合这两天。票价本身也反映拥挤程度：如果计划参观日期的票价接近区间上限，当天人就会很多。引入理由和浮动票价说明于 ${CHECKED} 确认。`,
  },
  {
    q: "什么时候去海游馆最好？",
    a: `选价格日历上票价较低的平日，下午三点左右或之后入馆。官方未公布客流量预测，但票价根据需求设定，票价最高（¥3,200）的日子只接受 15:00 以后的预约，夜间展示为 17:00–20:00、最晚入馆时间为 19:00（时间随季节调整）。${CHECKED} 确认。`,
  },
  {
    q: "海游馆有投币储物柜吗？",
    a: `有，共三处：水族馆入口附近、海游馆大厅，以及纪念品商店附近。大厅和商店旁的储物柜无须购买入馆门票即可使用，天保山 Market Place和摩天轮下方也有储物柜。轮椅可在服务台借用。${CHECKED} 在 kaiyukan.com/info/area/ 确认。`,
  },
  {
    q: "年末年初海游馆门票会更贵吗？",
    a: `是的。${RECHECKED} 确认的日历上，12 月 26–28 日和 1 月 1–2 日成人 ¥3,200（儿童 ¥1,650），网上只能预约 15:00 以后入馆；12 月 29–31 日为 ¥3,500（儿童 ¥1,800），不接受预约，只能当天在售票处购买，开放时间 8:30–20:30。12 月 25 日和 1 月 3 日为 ¥2,900。`,
  },
  {
    q: "怎么去大阪海游馆？",
    a: `主要路线是乘大阪地铁中央线到大阪港站，官方站名为“大阪港駅（海遊館前）”，意思是“海游馆前的大阪港站”，从 1 号出口步行约 5 分钟。从日本环球影城那一侧，可以乘 Captain Line 渡轮直接到入口前的海游馆西码头。大阪市营巴士停靠“天保山 Harbor Village”站，南海巴士停靠“海游馆（天保山）”站，自驾前往的游客可使用约 1,000 个停车位。以上都于 ${CHECKED} 在 kaiyukan.com/info/access/ 确认。`,
  },
  {
    q: "出去吃午饭后还能再进海游馆吗？",
    a: `不能，现在已经不行了，这也是多数攻略还写错的地方。海游馆宣布自 2026 年 6 月 15 日起取消离馆后再次入馆的服务，理由是希望让每个时段的入馆人数保持稳定，让游客能按自己的节奏观看展示。请在入馆前或离馆后用餐；多数人会在隔壁的天保山 Market Place吃饭，入馆门票在那里还可以当作优惠券使用。${CHECKED} 确认。`,
  },
  {
    q: "海游馆可以和天保山摩天轮或圣玛丽亚号一起玩吗？",
    a: `部分可以，购票时这个区别很重要。水族馆出售三种官方套票：环游大阪港、航程约 45 分钟的复刻帆船圣玛丽亚号（成人套票 ¥4,200 起）、船程约 10 分钟前往环球城码头的 Captain Line 渡轮，以及位于同一建筑内的大阪乐高探索中心。同在 Harbor Village、高 112.5 米的天保山大摩天轮不在清单上，由其他公司运营，因此没有海游馆与摩天轮的官方套票；摩天轮请当天购票，或使用适用于摩天轮的大阪周游卡。以上都于 ${CHECKED} 确认。`,
  },
  {
    q: "带小孩去海游馆值得吗？",
    a: `海游馆是大阪主要景点中对家庭比较友好的一个，需要注意的是实际安排，而不是好不好玩。未满 3 岁免费，3 岁以上按日期 ¥700–900；参观路线是一条单向路线，不会迷路；鲸鲨所在的太平洋水槽和南极企鹅这些主要展示，正是小朋友想看的。馆内有配有尿布更换台及冲调奶粉用热水机的婴儿护理室，还有哺乳室。需要提前安排的是：离馆后不得再次入馆，参观必须一次完成；官方表示参观全馆需要 90–120 分钟。此次查阅的官方页面未说明婴儿车使用规定，如果出发前需要知道，请在入口询问。票价和设施于 ${CHECKED} 确认。`,
  },
  {
    q: "大阪下雨天适合去海游馆吗？",
    a: "是最合适的选择之一，但有一个缺点。水族馆完全在室内，隔壁的天保山 Market Place也有屋顶，所以下雨天在馆内完全不受影响；不过从大阪港站 1 号出口仍要步行 5 分钟，而最常搭配的圣玛丽亚号港湾游船和摩天轮，正是天保山行程中最受雨天影响的部分。圣玛丽亚号尤其要根据天气及海况决定是否开航。如果天气预报不好，就只买入馆门票，把游船和摩天轮留到别的日子。",
  },
];

/** Simplified copy per English card, keyed by the card's kind (each kind appears once). */
const SAME_DAY_ZH: Record<string, Partial<KlookSameDayCard>> = {
  Cruise: {
    kind: "游船",
    label: "圣玛丽亚号日间游船",
    ctaLabel: "查看圣玛丽亚号游船 →",
    why: "从海游馆旁的码头出发，环游大阪港，航程约 45 分钟；日间游船每小时整点发船。",
  },
  Hotel: {
    kind: "酒店",
    label: "日本环球影城周边酒店（环球城）",
    ctaLabel: "查看环球城酒店 →",
    why: "乘 Captain Line 渡轮从环球城码头到水族馆门口约 10 分钟。",
  },
  Pass: {
    kind: "周游卡",
    label: "大阪周游卡（1 日券／2 日券）",
    ctaLabel: "查看大阪周游卡 →",
    why: "大阪周游卡不适用于海游馆，但包含隔壁的天保山摩天轮、圣玛丽亚号和 Captain Line 渡轮。",
  },
  Activity: {
    kind: "体验",
    label: "天保山大摩天轮",
    ctaLabel: "查看摩天轮 →",
    why: "高 112.5 米的摩天轮与海游馆同在天保山港湾区，可安排在同一天游览。",
  },
  "Food tour": {
    kind: "美食之旅",
    label: "道顿堀白天美食之旅",
    ctaLabel: "查看美食之旅 →",
    why: "行程时间为 11:00–14:00，结束后可于下午乘坐中央线前往海游馆。",
  },
  eSIM: {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "水族馆的指定时段电子票和去大阪港站的路线都在手机上，从机场开始就能上网会方便很多。",
  },
  "Airport train": {
    kind: "机场列车",
    label: "南海特急 Rapi:t 车票",
    ctaLabel: "查看 Rapi:t 车票 →",
    why: "往返关西机场与难波的指定席列车，适合在抵达或离开大阪当天乘坐。",
  },
};

const sameDayCards: KlookSameDayCard[] = kaiyukanSameDayCards.map((card) =>
  withKlookLocale(card, LOCALE, SAME_DAY_ZH[card.kind] ?? {}),
);

// The same-day cards under the main CTA leave the lower blocks, as on the English page.
const notInTopCards = (item: { url: string }) => !kaiyukanSameDayCards.some((c) => c.url === item.url);

// On the English page every item of kaiyukanSameDayPrep is also a same-day card, so this block
// renders its heading and intro with no lines, exactly as the English one does.
const sameDayPrepItems: KlookTripPrepItem[] = kaiyukanSameDayPrep
  .filter(notInTopCards)
  .map((item) => withKlookLocale(item, LOCALE));

const HIGH_RATE_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "大阪城天守阁门票",
    ctaLabel: "查看大阪城门票 →",
    why: "可参观天守阁 8 个楼层和丰臣石垣馆，入口扫码入场。持大阪周游卡的游客无须另行购票，周游卡已包含大阪城。",
  },
  {
    label: "梅田蓝天大厦空中庭园观景台门票",
    ctaLabel: "查看梅田蓝天大厦门票 →",
    why: "双塔顶端高 173 米的环形屋顶观景台，从大阪站步行可达，适合晚上顺路前往。大阪周游卡也适用。",
  },
  {
    label: "大阪城、梅田蓝天大厦与道顿堀游船一日游",
    ctaLabel: "查看大阪一日游 →",
    why: "由导游带领，一天内游览大阪城、梅田观景台，并搭乘道顿堀的 Tombori River Cruise 游船，行程路线均已规划妥当。",
  },
];

const highRateItems: KlookTripPrepItem[] = osakaSightsHighRatePrep.map((item, i) =>
  withKlookLocale(item, LOCALE, HIGH_RATE_ZH[i] ?? {}),
);

const tourPicks = [osakaSkyVistaHalfDayBusTour, osakaPrivateWalkingTour].filter(notInTopCards).map((tour) =>
  withKlookLocale(
    tour,
    LOCALE,
    tour.url === osakaSkyVistaHalfDayBusTour.url
      ? {
          title: "大阪 Sky Vista 双层观光巴士半日游",
          desc: "乘开顶双层巴士经过大阪城、道顿堀和通天阁的半日团体游",
        }
      : {
          title: "大阪私人半日／一日徒步导览",
          desc: "由英语或日语专属导游带领，按你想走的路线逛难波和心斋桥一带",
        },
  ),
);

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "海游馆门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={h || `blank-${i}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={c === 0 ? undefined : { fontSize: "0.86rem" }}>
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

export default function ZhCnOsakaAquariumKaiyukanTicketsPage({ updated }: { updated: PageUpdated }) {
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
            海游馆各年龄票价、从官方预约规则判断客流高峰时段的方法、参观海游馆需要多长时间，以及在天保山可以一起安排的摩天轮、圣玛丽亚号游船和前往日本环球影城的渡轮。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方价格区间，附确认日期", "说明离馆后再次入馆的规定"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>海游馆门票网上预约时成人 ¥2,700–¥3,200、小学生与初中生 ¥1,400–¥1,650；12 月 29–31 日等旺日为 ¥3,500／¥1,800，只在当天售票处出售。</strong>售票处从开馆到最晚入馆时间都卖当日票，但可能买不到想要的入馆时段，所以大约 30 天前开售的官方指定日期与时段电子票更稳妥。3 岁以上幼儿 ¥700–¥900、未满 3 岁免费；12 月至 2 月按日期在 8:30–10:30 开馆、20:00 闭馆（kaiyukan.com 价格与开放时间日历，{RECHECKED} 确认）。
          </p>
          <p className={styles.bodyText}>
            海游馆未公布客流量预测，但客流高峰日期可通过预约规则判断：成人票价为 ¥3,200 的日期只能预约 15:00 以后的时段。海游馆距大阪地铁中央线大阪港站 1 号出口步行约 5 分钟，据海游馆介绍，沿单向参观路线游览全馆约需 90–120 分钟。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看所选日期的海游馆门票 →
            </KlookLink>
          </div>
          <NextBookingBlock region="osaka" locale="zh-cn" />
        </section>

        <KlookSameDayCards
          heading="去海游馆当天可以一起预订的项目"
          cards={sameDayCards}
          footnote={
            <>
              大阪周游卡不包含海游馆（osaka-amazing-pass.com 设施清单，2026 年 11 月 23 日确认），但包含天保山摩天轮和圣玛丽亚号。往返关西机场时，需要经过京都、新大阪或天王寺吗？{" "}
              <KlookLink href={HARUKA_URL} adPlacement="same-day-cards" target="_blank" rel={KLOOK_REL}>
                在 Klook 查看 JR HARUKA 车票 →
              </KlookLink>{" "}
              乘地铁的次数比参观收费景点还多吗？{" "}
              <KlookLink href={METRO_PASS_URL} adPlacement="same-day-cards" target="_blank" rel={KLOOK_REL}>
                在 Klook 查看大阪地铁 1 日券／2 日券 →
              </KlookLink>{" "}
              （和车站售票机出售的 Enjoy Eco Card 的比较，请见
              <Link href="/zh-cn/guides/transport/osaka-metro-pass">
                大阪地铁一日券攻略
              </Link>
              ）。
            </>
          }
        />

        <EsimCtaTop />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人门票</p>
                <p className={styles.verdictStatValue}>¥2,700–3,500，因日期而异</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>预留时间</p>
                <p className={styles.verdictStatValue}>90–120 分钟，单向参观路线</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>大阪港站 1 号出口步行 5 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>购票</p>
                <p className={styles.verdictStatValue}>指定日期电子票，30 天前开售</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>要点：</strong>大阪海游馆门票没有统一的固定票价。水族馆采用浮动票价，成人按日期支付 <strong>¥2,700 到 ¥3,200</strong>（只能现场购票的旺日 ¥3,500），小学生与初中生 <strong>¥1,400–1,800</strong>，3 岁以上幼儿 <strong>¥700–900</strong>，未满 3 岁免费。请购买官方指定日期与时段的电子票，入场时间固定，大约在参观日 <strong>30 天</strong>前开售；售票处只卖当日票，因此，提前购买电子票可以省去现场排队购票的时间。请预留 <strong>90–120 分钟</strong>（海游馆公布的全馆参观所需时间），并一次参观完：<strong>自 2026 年 6 月 15 日起，离馆后不得再次入馆</strong>。从中央线大阪港站 1 号出口步行 5 分钟，大阪周游卡<strong>不</strong>包含海游馆。以上都于 {CHECKED} 在 kaiyukan.com 确认。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看海游馆门票 →
              </KlookLink>
              <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                搭配大阪周游卡 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>大阪海游馆是什么样的地方？</h2>
          <p className={styles.bodyText}>
            海游馆是一座位于大阪市港区天保山海滨的水族馆，整体以环太平洋各地的栖息环境为主题，游客可依次参观各个展区，核心展区是饲养着鲸鲨的巨型太平洋水槽。官方表示馆内约有 <strong>620 种、3 万只</strong>生物，其中包括多数游客出馆后最常提起的南极企鹅。
          </p>
          <p className={styles.bodyText}>
            买票前有三件事值得先想清楚。票价随日期变化，即使参观内容相同，不同日期的票价也有所不同。入场时段在购票时就固定下来，是避开人潮唯一能控制的方法。另外，从 2026 年 6 月起不能出馆后再进来，因此，参观必须一次完成，午餐应安排在入馆前或离馆后。下文将围绕这三项安排及相关数据展开说明。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>2026 年海游馆门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            海游馆成人门票在可预约的日子为 ¥2,700 到 ¥3,200，儿童 ¥1,400 到 ¥1,650；只能现场购票的旺日为 ¥3,500／¥1,800。海游馆说明入馆费为浮动价格（入館料は変動価格），具体票价可在票价日历中按参观日期查询。各年龄的门票如下：
          </p>
          <Table
            head={["门票", "对象", "票价（官方）", "备注"]}
            rows={priceRows.map((r) => [r.ticket, r.who, <span key="p" style={{ whiteSpace: "nowrap" }}>{r.price}</span>, r.what])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最后确认：{RECHECKED_ISO}：<a href={OFFICIAL.bands} target="_blank" rel="noopener">kaiyukan.com/info/group/</a>（价格区间与预约说明）与 <a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>（含 ¥3,500 票价的价格日历）；{CHECKED_ISO}：残疾人士优惠与 <a href={OFFICIAL.santaMaria} target="_blank" rel="noopener">suijo-bus.osaka/intro/santamaria/</a>（套票）。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            团体预约页面以文字形式列出可预约的 ¥2,700–¥3,200 区间，价格日历则显示每天的金额，包括只能现场购票的 ¥3,500 日子。票价可能变动，购票前请确认计划参观日期的票价。日本其他景点的门票和各自的确认日期，请见
            <Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              日本景点门票价格总表
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看所选日期的海游馆门票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            Klook 的价格也随日期变化，付款前请查看所选日期的产品信息及取消规定。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季日期</span>
          <h2 className={styles.sectionTitle}>12 月、1 月、2 月的海游馆门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            多数日子成人 ¥2,800、儿童 ¥1,400，最冷清的平日 ¥2,700；2026 年 12 月 29–31 日和 2027 年 2 月 23 日为 ¥3,500（只能现场购票）。2027 年 1 月 13–14 日休馆。
          </p>
          <Table
            head={["日期", "成人", "儿童", "开放时间", "购票方式"]}
            rows={winterRows.map((r, i) => [
              i === 0 ? <strong key="d">{r.dates}</strong> : r.dates,
              <span key="a" style={{ whiteSpace: "nowrap" }}>{r.adult}</span>,
              <span key="c" style={{ whiteSpace: "nowrap" }}>{r.child}</span>,
              r.hours,
              r.booking,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最后确认：{RECHECKED_ISO}：<a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>（价格日历）与 <a href={OFFICIAL.hours} target="_blank" rel="noopener">kaiyukan.com/info/hours/</a>（开放时间日历）。2027 年 3 月尚未公布。3 岁以上幼儿 ¥700，¥3,200 的日子 ¥800，¥3,500 的日子 ¥900。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看所选日期的海游馆门票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>规定与设施</span>
          <h2 className={styles.sectionTitle}>海游馆的入馆规定、开放时间和设施有哪些？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            入馆须选择指定日期和时段，离馆后不得再次入馆，晚间开放至 20:00，最晚入馆时间为 19:00。下表每一项都来自所列的官方页面，并附上确认日期：
          </p>
          <Table head={["项目", "官方说明", "出处", "确认日期"]} rows={factRows.map((r) => [r.item, r.value, r.source, CHECKED])} />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>选择门票</span>
          <h2 className={styles.sectionTitle}>海游馆门票应该买哪一种？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看海游馆门票 →
            </KlookLink>
            <KlookLink href={LEGO_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              搭配隔壁的乐高探索中心 →
            </KlookLink>
            <KlookLink href={NIFREL_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              搭配 EXPOCITY 的 NIFREL →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            隔壁的大阪乐高探索中心是室内游乐设施，并非户外主题乐园。大型主题乐园则是位于名古屋的日本乐高乐园，票价、开放时间和从名古屋站搭乘青波线前往乐园的方式，请见
            <Link href="/guides/attractions/legoland-japan-tickets" hrefLang="en" style={linkStyle}>
              日本乐高乐园门票攻略（英文）
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>开放时间与人流</span>
          <h2 className={styles.sectionTitle}>什么时候去海游馆最好？</h2>
          <p className={styles.bodyText}>
            <strong>选价格日历上票价较低的平日，下午三点左右或之后入馆。</strong>{CHECKED} 确认的官方页面未公布客流量预测，但预约规定也反映出这一趋势：成人票价最高（¥3,200）的日子，海游馆只接受 15:00 以后的预约；夜间展示为 <strong>17:00–20:00、最晚入馆时间为 19:00</strong>，时间随季节调整。
          </p>
          <div style={{ margin: "1rem 0" }}>
            <Table head={["时段", "官方页面的说明", "行程安排建议"]} rows={timingRows.map((r) => [r.when, r.official, r.means])} />
          </div>
          <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：{CHECKED_ISO}：<a href={OFFICIAL.calendar} target="_blank" rel="noopener">kaiyukan.com/info/ticket/kaiyukan/</a>、<a href={OFFICIAL.bands} target="_blank" rel="noopener">kaiyukan.com/info/group/</a>（预约说明与全馆参观 90–120 分钟）、<a href={OFFICIAL.ticket} target="_blank" rel="noopener">kaiyukan.com/info/ticket/</a>（售票处销售）与 <a href={OFFICIAL.night} target="_blank" rel="noopener">kaiyukan.com/program/night/</a>。
          </p>
          <p className={styles.bodyText}>
            开放时间和票价在同一个日历上按日期公布，官网请游客自己确认日期。2026 年 12 月至 2027 年 2 月的日历为 <strong>8:30–10:30 开馆、20:00 闭馆，最晚入馆时间为闭馆前 1 小时</strong>（12 月 29–31 日至 20:30），休馆日只有 2027 年 1 月 13–14 日（{RECHECKED} 确认）。17:00 起灯光和音乐切换为夜间展示模式：同一张门票、同样的水槽，这一时段也与客流高峰日期的下午预约安排相吻合。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>参观时间</span>
          <h2 className={styles.sectionTitle}>参观海游馆需要多长时间？</h2>
          <p className={styles.bodyText}>
            <strong>据海游馆介绍，参观全馆约需 90–120 分钟。</strong>海游馆在团体参观页面公布的全馆参观时间为上述时长（{CHECKED} 确认）：参观路线从顶层开始，再沿水槽按单向路线向下参观，所以只需走一次。如果想在太平洋水槽前多看看鲸鲨，或去日本海沟水槽后面、部分座位面向水槽的 Cafe R.O.F 坐坐，请再多留一些时间。
          </p>
          <p className={styles.bodyText}>
            参观结束后，一天还剩下大部分时间可供安排。天保山位于海湾边，最方便的是搭配游览港湾区的其他景点：摩天轮或圣玛丽亚号，或者对岸的日本环球影城。
            <Link href="/guides/attractions/osaka-2-day-itinerary" hrefLang="en" style={linkStyle}>
              大阪 2 天行程（英文）
            </Link>
            把海游馆排进完整的一天并规划好路线，
            <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>
              大阪 3 天行程（英文）
            </Link>
            将海游馆安排在港湾区的下午行程中，
            <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>
              大阪京都 3 天行程（英文）
            </Link>
            则将海游馆作为第 3 天遇到雨天或安排亲子行程时的选择。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>再入馆</span>
          <h2 className={styles.sectionTitle}>离开海游馆后可以再次入馆吗？</h2>
          <p className={styles.bodyText}>
            <strong>不可以。</strong>海游馆自 <strong>2026 年 6 月 15 日</strong>起取消离馆后再次入馆的服务，于 2026 年 5 月 21 日公布，是为了让每个时段的入馆人数保持稳定、让游客能按自己的节奏观看展示的措施之一（kaiyukan.com/about/news/20564.html，{CHECKED} 确认）。
          </p>
          <p className={styles.bodyText}>
            请在入馆前或离馆后用餐。饮品店 SEA SAW 位于检票口前的区域，天保山 Market Place就在隔壁，海游馆大厅及纪念品商店旁的储物柜无须购买入馆门票即可使用，方便入馆前先寄存行李。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>亲子</span>
          <h2 className={styles.sectionTitle}>带婴幼儿参观海游馆方便吗？</h2>
          <p className={styles.bodyText}>
            <strong>从官方公布的设施来看，带孩子参观比较方便。</strong>2 岁及以下免费，馆内有配有尿布更换台及冲调奶粉用热水机的<strong>婴儿护理室</strong>，还有<strong>哺乳室</strong>。轮椅可在服务台借用。以上都于 {CHECKED} 在 kaiyukan.com 确认。此次查阅的官方页面未说明婴儿车使用规定，如果这会影响你的安排，请在入口询问。
          </p>
          <p className={styles.bodyText}>
            带孩子出游时，行程安排与其他游客相同，但更需要提前规划：预约入场时段，避免孩子在现场购票时长时间排队；离馆后不得再次入馆，应将孩子的午睡和用餐时间安排在入馆前或离馆后，避免中途离馆。如果这次旅行主要安排亲子活动，
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿区域攻略（英文）
            </Link>
            比较了各个住宿区域，包括乘 Captain Line 渡轮很快就到水族馆的环球城。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票步骤</span>
          <h2 className={styles.sectionTitle}>大阪海游馆门票需要提前买吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>不是必须，但建议提前买。</strong>售票处只卖当日票，并提醒可能买不到想要的入场时段；官方指定日期与时段的电子票大约 30 天前开售（kaiyukan.com/info/ticket/，{CHECKED} 确认）。购票步骤如下：
          </p>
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
              在 Klook 查看海游馆门票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同日行程推荐"
          heading="去海游馆那天还可以预订什么？"
          intro="在水族馆待两到三小时，一天还剩很多时间；虽然大阪周游卡不包含海游馆，但安排在其他日期使用仍然划算。以下产品均可使用购买海游馆门票的同一 Klook 账号预订。"
          items={sameDayPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套票与周边</span>
          <h2 className={styles.sectionTitle}>海游馆附近可以搭配哪些景点？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>最方便的搭配是圣玛丽亚号港湾游船：</strong>从海游馆旁的码头登船，航程约 45 分钟。水族馆出售三种官方套票：圣玛丽亚号、Captain Line 渡轮和乐高探索中心；大阪周游卡包含摩天轮、游船和 Captain Line，但不包含海游馆本身：
          </p>
          <Table
            head={["项目", "时间", "票价（官方）", "大阪周游卡", "须知"]}
            rows={nearbyRows.map((r) => [r.what, r.time, r.price, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            最后确认：{CHECKED_ISO}：<a href={OFFICIAL.santaMaria} target="_blank" rel="noopener">suijo-bus.osaka/intro/santamaria/</a>（游船票价、航程时间、码头）、<a href={OFFICIAL.amazingPass} target="_blank" rel="noopener">osaka-amazing-pass.com/en/service_free.html</a>（开放时间、休息日、清单上的票价和周游卡适用范围）、<a href={OFFICIAL.captainLine} target="_blank" rel="noopener">kaiyukan.com/thv/captline/</a> 与 <a href={OFFICIAL.harbor} target="_blank" rel="noopener">kaiyukan.com/thv/general/</a>（船程时间、摩天轮高度）。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SANTA_MARIA_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看圣玛丽亚号游船 →
            </KlookLink>
            <KlookLink href={LEGO_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看海游馆 + 乐高探索中心 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            同时请注意，以下景点<strong>不包含</strong>在海游馆的官方套票中。<strong>天保山大摩天轮</strong>高 112.5 米，是世界上最大的摩天轮之一，和水族馆同在 Harbor Village，但由其他公司运营，因此没有海游馆与摩天轮的官方套票，摩天轮请当天购票。如果你的行程包含日本环球影城，<strong>Captain Line</strong> 渡轮套票值得考虑：从环球城码头乘船 10 分钟就到水族馆门口，方便在同一下午游览海湾两岸的两个景点。日本环球影城各项目的预订信息，请参阅
            <Link href="/zh-cn/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              日本环球影城门票与快速通行证攻略
            </Link>
            ；搭乘渡轮即可抵达海游馆的环球城周边酒店比较，请见
            <Link href="/guides/attractions/usj-hotels" hrefLang="en" style={linkStyle}>
              日本环球影城酒店攻略（英文）
            </Link>
            。套票和摩天轮 112.5 米的高度于 {CHECKED} 在 kaiyukan.com 确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎么去海游馆？</h2>
          <p className={styles.bodyText}>
            乘大阪地铁<strong>中央线到大阪港站</strong>，水族馆称这一站为“大阪港駅（海遊館前）”，意思是“海游馆前的大阪港站”，从<strong> 1 号出口步行约 5 分钟</strong>。几乎所有游客都走这条路线；中央线穿过市中心，从本町站可直达，从市中心其他大部分车站出发换乘一次即可抵达。
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            介绍中央线与其他线路之间的换乘方式，
            <Link href="/zh-cn/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地铁一日券攻略
            </Link>
            则比较在此类一日行程中，购买 1 日券与使用 IC 交通卡乘车哪种方式更划算。
          </p>
          <p className={styles.bodyText}>
            官方交通页面还列出另外三种方式：从环球城码头出发、直接停靠入口前海游馆西码头的 <strong>Captain Line</strong> 渡轮；停靠“天保山 Harbor Village”站的大阪市营巴士，以及停靠“海游馆（天保山）”站的南海巴士，两个公交站均距离入口仅几步之遥；自驾前往的游客可使用约 1,000 个停车位。以上都于 {CHECKED} 确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周游卡问题</span>
          <h2 className={styles.sectionTitle}>持大阪周游卡可以进入海游馆吗？</h2>
          <p className={styles.bodyText}>
            <strong>不可以。</strong>海游馆不在周游卡的合作设施清单上（osaka-amazing-pass.com，{CHECKED} 确认），也是大阪周游卡不包含的设施中票价最高的一处。周游卡（1 日券 ¥3,500、2 日券 ¥5,000）可无限次乘坐大阪地铁和市营巴士，并可免费进入约 40 个景点及设施，包括大阪城、<Link href="/zh-cn/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>梅田蓝天大厦空中庭园（门票 ¥2,000）</Link>和各条河上游船（其中的
            <Link href="/zh-cn/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              道顿堀游船
            </Link>
            不用周游卡为 ¥2,000），以及水族馆旁的天保山大摩天轮、圣玛丽亚号日间游船和 Captain Line。日本环球影城也不在清单上。完整的适用设施清单及是否划算的计算，请见
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              大阪周游卡攻略（英文）
            </Link>
            。
          </p>
          <p className={styles.bodyText}>
            所以关键在于行程安排，而不是金额。如果一天内游览三四个大阪周游卡适用的市区景点，购买周游卡才划算；以海游馆为主的一天则不然，如果为海游馆行程额外购买一天的周游卡，大部分费用都无法充分利用。比较有效的安排是用周游卡逛市区一天，另选一天游览不适用大阪周游卡的大型景点，
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              大阪景点攻略（英文）
            </Link>
            按两到三天的行程整理了这种安排。如果你还是想一次结账，Klook 出售附带海游馆门票的大阪周游卡，是唯一这样组合的产品。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪周游卡 + 海游馆 →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              只买水族馆门票 →
            </KlookLink>
          </div>
        </section>

        <div data-placement="kaiyukan-highrate-faq">
          <KlookTripPrep
            label="同一趟旅行"
            heading="这次大阪旅行还可以预订哪些景点门票或行程？"
            intro="海游馆参观两到三小时，当晚或第二天还能安排大阪城或梅田观景台。这两处都包含在大阪周游卡里，因此，以下产品适合不购买大阪周游卡的游客。"
            items={highRateItems}
            adPlacement="kaiyukan-highrate-faq"
          />
        </div>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            海游馆的姐妹馆
            <Link href="/guides/attractions/nifrel-osaka-tickets" hrefLang="en" style={linkStyle}>
              NIFREL（英文）
            </Link>
            位于吹田市的 EXPOCITY，成人 ¥2,400，2027 年 1 月 19–20 日休馆。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在四国，香川县的
            <Link href="/guides/attractions/shikoku-aquarium-tickets" hrefLang="en" style={linkStyle}>
              四国水族馆（英文）
            </Link>
            成人 ¥2,600，小学生与初中生 ¥1,400。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            隔壁天保山 Market Place里的
            <Link href="/guides/attractions/legoland-discovery-center-osaka-tickets" hrefLang="en" style={linkStyle}>
              大阪乐高探索中心（英文）
            </Link>
            ，3 岁以上游客的网上购票价格为 ¥2,900–3,300。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={[...faqItems, ...moreFaqItems]} heading="海游馆门票常见问题" />

        <KlookTourPicks
          heading="大阪一天的其他时间"
          intro="海游馆只占一天里的两到三小时，还有半天可以安排；而天保山离多数人想去的大阪市中心有一段距离。这个行程覆盖大阪城、道顿堀和新世界一带。Klook 价格随日期变化，请打开产品页面查看当前价格和集合地点。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/okinawa-churaumi-aquarium-tickets", title: "冲绳美丽海水族馆门票 2026：票价、开放时间与交通（英文）" },
            { href: "/zh-cn/guides/attractions/osaka-castle-tickets", title: "大阪城天守阁门票 2026：多少钱？成人¥1,200・开放时间" },
            { href: "/zh-cn/guides/attractions/umeda-sky-building-tickets", title: "梅田蓝天大厦空中庭园门票 2026：¥2,000・开放时间" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "大阪周游卡 2026：¥3,500 值得买吗？附一日行程（英文）" },
            { href: "/zh-cn/guides/attractions/usj-tickets-express-pass", title: "日本环球影城门票与快速通行证（2026）" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪景点攻略（2026）：周游卡划算与不划算的地方（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地铁、电车与交通卡（英文）" },
            { href: "/zh-cn/guides/transport/osaka-metro-pass", title: "大阪地铁一日券 2026：Enjoy Eco Card ¥820，是否划算" },
            { href: "/zh-cn/guides/attractions/japan-attraction-ticket-prices", title: "日本景点门票价格 2026：官方票价与预约规则" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>选好入场时段，而不只是日期</h2>
            <p className={styles.ctaBannerDesc}>
              票价随日期变化，人流随时段变化，所以入场时段才是值得认真决定的事。提前购票可以使用中文结账界面和日本境外发行的银行卡，入场时扫码即可，不用在售票处排队。付款前请确认所选日期显示的取消期限。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看海游馆门票 →
              </KlookLink>
              <KlookLink href={PASS_COMBO_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                搭配大阪周游卡 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
