import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import KlookStayAreas from "../../../../components/KlookStayAreas";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import WinterBookingTop from "../../../../components/WinterBookingTop";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import {
  type KlookTripPrepItem,
    dotonboriCityCruise,
  galaNaebaSkiDayTripTokyo,
  galaYuzawaLiftTicket,
  hakubaHapponeBusLiftRental,
  hakubaSkiResortDayTourTokyo,
  hanedaLimousineBus,
  hokurikuArchPass,
  japanWinterStayAreas,
  jrEastSouthHokkaidoPass,
  jrHarukaUrl,
  kanazawaGeishaKenrokuenCastleDayTour,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  kyotoHighlightBusTour,
  kyotoKimonoYumeyakata,
  kyotoNaraKiyomizuTour,
  lakeShikotsuIceFestivalHalfDayTour,
  nankaiRapitUrl,
  naritaExpressRoundTripUrl,
  naritaLimousineBus,
  newChitoseSapporoSharedTransfer,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  osakaAmazingPass,
  otaruSnowParkDayTour,
  rusutsuResortShuttleBus,
  sapporoSnowParkHalfDayTour,
  shibuyaSkyTicketUrl,
  shinkansenTokyoKanazawa,
  shinkansenTokyoKyoto,
  shirakawagoLightUpTakayamaDayTour,
  shirakawagoLineBusTicket,
  shirakawagoTakayamaKanazawaDayTour,
  takayamaShirakawagoGokayamaUnescoTour,
  teamlabBotanicalGardenOsakaTicket,
  teamlabPlanetsTicketUrl,
  tokyoMegaIllumiTicket,
  tokyoNightTourAkihabaraShibuya,
  tokyoOpenTopBusSightseeing,
  tokyoSubwayTicket,
  yomiurilandTicket,
} from "../../../../lib/klook-links";
import { asahiyamaBieiHighlightsTour } from "../../../../lib/klook-links-winter-hokkaido";
import { jrPassWholeJapanCurrent, shirakawagoLightUp2027NagoyaTour } from "../../../../lib/klook-links-winter-hub";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
} from "../../../../components/IntlChrome";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import { WinterClosuresSection, WinterRoutesSection } from "../../../../components/WinterRouteTables";
import { WinterDayPlansSection, WinterSnowMonthSection } from "../../../../components/WinterDayPlans";

// Mirrors the English guide (pages/guides/attractions/japan-winter-itinerary.tsx) as of 6 November 2026,
// section for section. Every figure comes from that page; none was added for this edition.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/japan-winter-itinerary";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "日本冬季行程" }];

const CHECKED = dateLabel("2026-10-28", LOCALE);
const REREAD = dateLabel("2026-11-06", LOCALE);

const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "冬天的行程可能当天就需要调整：列车因雪暂停、缆车因大风停运，这些通知都会推送到手机，而不是在柜台公告。",
  },
  {
    label: "成田机场利木津巴士",
    ctaLabel: "查看成田巴士 →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "单程，因为这条路线从关西回国。携带大件行李或较多冬季衣物、酒店又不在车站旁时，选这种到达方式。",
  },
  {
    label: "羽田机场利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    url: klookFor(hanedaLimousineBus.url, LOCALE),
    why: "羽田出发同样买单程，停靠站有新宿和池袋，在下午四点半就天黑的第 1 天很实用。",
  },
  {
    label: "JR 北陆拱形周游券（7 天）",
    ctaLabel: "查看北陆拱形周游券 →",
    url: klookFor(hokurikuArchPass.url, LOCALE),
    why: "真正符合这条旅行路线的铁路通票：连续七天覆盖东京出发的北陆新干线和终点的关西地区。不包含东海道新干线，因此只适合去程和回程选择不同路线的旅行。",
  },
  {
    label: "JAPAN RAIL PASS（7、14 或 21 天）",
    ctaLabel: "在 Klook 查看 JR Pass →",
    url: klookFor(jrPassWholeJapanCurrent.url, LOCALE),
    why: "购买前请用这条路线算一次。东京 → 金泽 → 高山 → 京都 → 大阪的 12 天旅行有两段长途和一段特急，不一定超过周游券价格；JR Pass 攻略提供可根据实际乘车区间计算费用的工具。",
  },
  {
    label: "东京地铁票（24／48／72 小时）",
    ctaLabel: "查看地铁票 →",
    url: klookFor(tokyoSubwayTicket.url, LOCALE),
    why: "在东京停留的前几天，主要乘坐东京地铁和都营地铁，丸之内、六本木和惠比寿等灯饰景点也在这些线路上，而不在山手线上。此票不含 JR 和山手线，这是最常被误解的地方。",
  },
];

type Stop = {
  time: string;
  place: string;
    allow: string;
  getting: string;
  booking: string;
};

type Pick = { label: string; url: string };

type Day = {
  n: number;
  label: string;
  heading: string;
  intro: string;
  stops: Stop[];
  book: ReactNode;
  picks: Pick[];
};

const days: Day[] = [
  {
    n: 1,
    label: "第 1 天",
    heading: "第 1 天：抵达东京，天黑后从机场前往市区",
    intro:
      "冬天让这一天有一个具体的改变：下午四点半左右就天黑了，原本安排在抵达当天的观光，大多根本来不及完成。先安排好交通和入住，再到有灯饰的街区走走。这不算妥协，东京的冬季灯光季从 11 月初就开始了，而灯光最美的时段正好是你到达的时间。",
    stops: [
      {
        time: "到达后",
        place: "入境、取行李、手机上网",
        allow: "1–1.5 小时",
        getting: "n/a",
        booking: "出发前激活 eSIM，不用领取，也不用在寒冷的航站楼排柜台",
      },
      {
        time: "下午或傍晚",
        place: "机场到东京的住宿地点",
        allow: "按机场和住宿地点 40 分钟到 1.5 小时",
        getting: "成田特快、京成 Skyliner 或利木津巴士；羽田坐京急或单轨电车",
        booking: "建议预订带行李存放空间的指定席，车厢内也很暖和",
      },
      {
        time: "傍晚前",
        place: "办理入住、放好行李",
        allow: "1 小时",
        getting: "选对住宿地点的话从车站步行",
        booking: "东京四晚，提前订好",
      },
      {
        time: "晚上",
        place: "晚上在酒店周边逛逛：新宿回忆横丁、浅草仲见世，或住东京站的话看丸之内灯饰",
        allow: "2–3 小时",
        getting: "步行",
        booking: "不用，街头灯饰免费",
      },
    ],
    book: (
      <>
机场交通、上网，以及接下来三天东京的地铁票。成田路线完全看你住在城市哪一侧，<Link href="/zh-cn/guides/transport/tokyo-airport-transfer">东京机场交通攻略</Link>都有介绍；行李大或酒店不在车站旁时选利木津巴士，N&apos;EX 往返票只有从东京回国的版本才用得到回程。东京地铁票有个冬季特点：丸之内、六本木和惠比寿等灯饰景点在东京地铁和都营线上，而不在山手线上，所以 12 月比其他月份更适合，此票不含 JR 和山手线。
</>
    ),
    picks: [
      { label: "成田特快往返 →", url: klookFor(naritaExpressRoundTripUrl, LOCALE) },
      { label: "成田利木津巴士 →", url: klookFor(naritaLimousineBus.url, LOCALE) },
      { label: "羽田利木津巴士 →", url: klookFor(hanedaLimousineBus.url, LOCALE) },
      { label: "东京地铁票 →", url: klookFor(tokyoSubwayTicket.url, LOCALE) },
      { label: "查看 Klook eSIM →", url: klookFor(klookEsim.url, LOCALE) },
    ],
  },
  {
    n: 2,
    label: "第 2 天",
    heading: "第 2 天：白天东京东侧，晚上看灯饰",
    intro:
      "东京冬季唯一胜过夏季的，是傍晚时光，所以从傍晚往回安排这一天。趁冬季天气清爽干燥，游览浅草寺、仲见世和隅田川一带，天黑后看一处灯饰。免费的街头灯饰最让人难忘，而两处收费景点则需要提前确定。",
    stops: [
      {
        time: "上午",
        place: "浅草寺和仲见世",
        allow: "2 小时",
        getting: "银座线或浅草线到浅草，都可用地铁票",
        booking: "不用",
      },
      {
        time: "下午前段",
        place: "东京晴空塔，或隅田川畔和清澄白河一带",
        allow: "2 小时",
        getting: "浅草线两站到押上",
        booking: "观景台建议预约时段；河畔随时可去",
      },
      {
        time: "黄昏，约 16:30 起",
        place: "免费街头灯饰：丸之内（到 2 月 14 日）、六本木榉树坂（到 12 月 25 日）、惠比寿花园广场（到 2 月 28 日）",
        allow: "1.5–2 小时",
        getting: "地铁；丸之内从东京站步行",
        booking: "不用，免费开放，无需门票",
      },
      {
        time: "晚上",
        place: "如果不想沿街散步，而想集中看一处灯光秀，就选收费灯饰景点：大井赛马场的东京 Mega Illumi，或读卖乐园 Jewellumination",
        allow: "2–3 小时",
        getting: "东京单轨电车到大井竞马场前；读卖乐园坐京王线加巴士",
        booking: "建议提前购票：这些是收费灯饰活动，不是免费街头灯饰",
      },
    ],
    book: (
      <>
当晚的免费灯光景点无需购票，<Link href="/guides/attractions/tokyo-illumination-tours" hrefLang="en">东京灯饰攻略（英文）</Link>列出各处的日期、时间、票价和出处。值得预订的是能走更多地方的版本：夜间导览步行，或行经整条灯饰路线的敞篷巴士。想看一处大型收费灯饰的话，东京 Mega Illumi 和读卖乐园都可预售。Mega Illumi 是赛马场改建暂停前的最后一季：官网显示 12 月 24 日到 1 月 1 日休息，最后一晚是 2027 年 1 月 10 日，所以 1 月下旬的旅行只能去读卖乐园。
</>
    ),
    picks: [
      { label: "东京夜间步行导览 →", url: klookFor(tokyoNightTourAkihabaraShibuya.url, LOCALE) },
      { label: "敞篷观光巴士 →", url: klookFor(tokyoOpenTopBusSightseeing.url, LOCALE) },
      { label: "东京 Mega Illumi 门票 →", url: klookFor(tokyoMegaIllumiTicket.url, LOCALE) },
      { label: "读卖乐园门票 →", url: klookFor(yomiurilandTicket.url, LOCALE) },
    ],
  },
  {
    n: 3,
    label: "第 3 天",
    heading: "第 3 天：玩雪一日游：当天往返 GALA 汤泽或白马",
    intro:
      "这一天只有冬季才能安排，排在第 3 天是因为有天气风险：放在前面，取消了还有三天可以调整。日本的特别之处在于，无需专门安排滑雪假期，也能滑雪一天：GALA 汤泽从东京站坐上越新干线无需换乘，车站和缆车站是同一栋建筑。",
    stops: [
      {
        time: "一早",
        place: "从东京站到雪地",
        allow: "单程 1.5–2 小时",
        getting: "GALA 汤泽和苗场坐上越新干线；白马坐巴士或北陆线",
        booking: "跟团或套餐必须预订；不管怎样都建议订座",
      },
      {
        time: "上午后段到下午中段",
        place: "到雪道滑雪，或单纯欣赏雪景",
        allow: "4–5 小时",
        getting: "GALA 从车站大楼坐缆车；白马从村内坐接驳车",
        booking: "滑雪装备租赁和缆车票比火车票更早售罄",
      },
      {
        time: "下午中段",
        place: "山脚下的温泉，这是行程中常被忽略的一站",
        allow: "1 小时",
        getting: "步行",
        booking: "不用",
      },
      {
        time: "晚上",
        place: "晚餐前回到东京",
        allow: "2 小时",
        getting: "新干线或巴士",
        booking: "雪季的周日晚上建议预订指定席",
      },
    ],
    book: (
      <>
先决定是要滑雪还是看雪，因为预订完全不同。要滑雪的话，巴士、缆车票和装备的套餐比分开买划算，否则可能得因语言不通而需要排三次队。不滑雪或团体同行，包车一日内前往 GALA 汤泽、苗场或白马，按车计价，只买 GALA 缆车票也能玩半天雪橇再慢慢吃午餐。GALA 官方日历为 2026 年 12 月 19 日到 2027 年 5 月 5 日开放雪道，12 月 12 到 18 日仅观光运行，南区整季关闭；车票和缆车票价格请看 <Link href="/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" hrefLang="en">GALA 汤泽滑雪一日游攻略（英文）</Link>。如果想看雪而不是滑雪，<Link href="/zh-cn/guides/attractions/jigokudani-snow-monkey-tour">地狱谷雪猴行程攻略</Link>介绍长野一侧的冬季一日游，正好放在这个时段。出发前有件事要确认：旅行保险对雪道内和雪道外的处理完全不同，<Link href="/zh-cn/guides/money/japan-ski-travel-insurance">滑雪旅行保险比较</Link>根据公开条款说明。
</>
    ),
    picks: [
      { label: "GALA 汤泽／苗场包车 →", url: klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE) },
      { label: "东京出发白马一日游 →", url: klookFor(hakubaSkiResortDayTourTokyo.url, LOCALE) },
      { label: "八方尾根巴士加缆车票加租赁 →", url: klookFor(hakubaHapponeBusLiftRental.url, LOCALE) },
      { label: "GALA 汤泽缆车票 →", url: klookFor(galaYuzawaLiftTicket.url, LOCALE) },
    ],
  },
  {
    n: 4,
    label: "第 4 天",
    heading: "第 4 天：东京西侧，明治神宫、涩谷与一年中最通透的日落",
    intro:
      "冬季是最值得登上东京观景台的季节，因为寒冷干燥的空气才看得到富士山。这也是日落时间较早，可以安排在一天之中，而不是行程末尾的季节：12 月太阳在四点半前就落山，所以可以看完夕阳再吃晚餐，不用二选一。",
    stops: [
      {
        time: "上午",
        place: "明治神宫和原宿一带",
        allow: "2 小时",
        getting: "山手线到原宿",
        booking: "不用，神宫境内免费",
      },
      {
        time: "下午前段",
        place: "丰洲的 teamLab Planets，或步行表参道和涩谷",
        allow: "2–3 小时",
        getting: "teamLab 坐百合海鸥线到新丰洲；其他步行",
        booking: "teamLab 必须，30 分钟一个入场时段，现场不售票",
      },
      {
        time: "日落",
        place: "SHIBUYA SKY",
        allow: "1–1.5 小时",
        getting: "车站上方的涩谷 Scramble Square 内",
        booking: "基本必须预订，日落时段的门票最先售罄",
      },
      {
        time: "晚上",
        place: "在涩谷或新宿吃晚餐，然后返回酒店",
        allow: "2–3 小时",
        getting: "步行加山手线一站",
        booking: "不用",
      },
    ],
    book: (
      <>
两张门票都需要指定时段，其中有预订期限的是观景台门票。SHIBUYA SKY 在日本时间 0:00 开售两周后的日期，热门冬季日期的日落时段最先卖完，<Link href="/guides/attractions/shibuya-sky-tickets" hrefLang="en">涩谷 SKY 门票攻略（英文）</Link>有两种价格和预订时间。teamLab Planets 是 30 分钟一个入场时段、现场不售票，请看 <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets">teamLab Planets 攻略</Link>。两者都在室内或有遮蔽，如果第 3 天因雪取消，这天很适合调整。
</>
    ),
    picks: [
      { label: "SHIBUYA SKY 门票 →", url: klookFor(shibuyaSkyTicketUrl, LOCALE) },
      { label: "teamLab Planets 门票 →", url: klookFor(teamlabPlanetsTicketUrl, LOCALE) },
      { label: "东京地铁票 →", url: klookFor(tokyoSubwayTicket.url, LOCALE) },
    ],
  },
  {
    n: 5,
    label: "第 5 天",
    heading: "第 5 天：坐北陆新干线从东京到金泽",
    intro:
      "这段旅程让整条路线成为真正的冬季行程。北陆新干线约两个半小时从太平洋一侧前往日本海一侧，天气也跟着改变：金泽和后方的山区有东京很少见到的雪。松树枝条用“雪吊”绳索支撑、覆盖白雪的兼六园，是这条路线最核心的画面。",
    stops: [
      {
        time: "上午",
        place: "东京站到金泽",
        allow: "含前往站台的时间，共 2.5–3 小时",
        getting: "北陆新干线，根据 JR 西日本 2 小时 28 分钟，无需换乘",
        booking: "乘坐 Kagayaki 必须订座：全车均为指定席，不设自由席，不能直接上车乘坐",
      },
      {
        time: "下午前段",
        place: "放好行李，到近江町市场吃午餐",
        allow: "1.5 小时",
        getting: "从车站坐巴士或短途出租车",
        booking: "不用",
      },
      {
        time: "下午",
        place: "兼六园和金泽城公园",
        allow: "2–3 小时",
        getting: "从站前坐金泽周游巴士",
        booking: "不用，现场购票",
      },
      {
        time: "晚上",
        place: "夜晚的东茶屋街",
        allow: "2 小时",
        getting: "从市场坐巴士或步行 25 分钟",
        booking: "不用",
      },
    ],
    book: (
      <>
新干线车票，以及金泽的两晚住宿。要坐的是 <strong>Kagayaki</strong>，它有个特别的规定：全车均为指定席，不设自由席，所以这段不能留到当天早上。<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en">东京到金泽攻略（英文）</Link>有时间、座位等级和有自由席的 Hakutaka。周游券方面，全国版 JR Pass 很少适合这种旅行，<Link href="/guides/transport/jr-pass-guide" hrefLang="en">JR Pass 攻略（英文）</Link>有计算工具；北陆拱形周游券正好覆盖东京 → 金泽 → 关西，但要 ¥35,000，直走这条线用单程票约 ¥22,800 更便宜，要再加北陆新干线往返才划算。
</>
    ),
    picks: [
      { label: "东京 → 金泽新干线 →", url: klookFor(shinkansenTokyoKanazawa.url, LOCALE) },
      { label: "北陆拱形周游券 →", url: klookFor(hokurikuArchPass.url, LOCALE) },
      { label: "查看 JR Pass →", url: klookFor(jrPassWholeJapanCurrent.url, LOCALE) },
    ],
  },
  {
    n: 6,
    label: "第 6 天",
    heading: "第 6 天：金泽，庭园、茶屋街和市场",
    intro:
      "在一座小城悠闲地度过一整天，是一种难得的享受，这份行程留出了这样的时间，因为两晚已经订好。金泽市区不大，几乎所有景点都可以直接入场参观，所以这是预订最少的一天，也最适合用来弥补其他地方因降雪而失去的一天。",
    stops: [
      {
        time: "上午",
        place: "一早再访兼六园，或金泽21世纪美术馆",
        allow: "2–3 小时",
        getting: "周游巴士",
        booking: "美术馆的收费展建议预订；庭园现场购票",
      },
      {
        time: "中午",
        place: "在近江町市场享用海鲜午餐，这座市场在冬季最为有名",
        allow: "1.5 小时",
        getting: "步行",
        booking: "不用，但吧台座位常客满",
      },
      {
        time: "下午",
        place: "长町武家屋敷和东茶屋街",
        allow: "2–3 小时",
        getting: "步行加一趟巴士",
        booking: "不用",
      },
      {
        time: "晚上",
        place: "留在金泽早点休息，明天一早要坐预订的巴士",
        allow: "2 小时",
        getting: "步行",
        booking: "如果还没订，就订明天的巴士座位",
      },
    ],
    book: (
      <>
只有两件事，其中一件是明天的。金泽一日游将兼六园、东茶屋街和近江町市场安排在同一趟行程中，冬天下午很短，能省去三段巴士换乘，很值得。重要的是明天出城的巴士：北陆铁道说明金泽到白川乡是全车指定席，上车前必须预订，从金泽站西口出发 1 小时 15 分钟，乘车日一个月前开放订座。共同运营的浓飞巴士列出成人票价 2026 年 11 月 30 日前 ¥2,800、12 月 1 日起 ¥2,900；北陆铁道页面在 {REREAD} 核查时仍是 ¥2,800。从金泽出发没有无需预约即可乘坐的替代班次，<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">高山与白川乡攻略（英文）</Link>有说明。
</>
    ),
    picks: [
      { label: "金泽一日游（兼六园和东茶屋街）→", url: klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE) },
      { label: "金泽步行一日游 →", url: klookFor(kanazawaGeishaKenrokuenCastleDayTour.url, LOCALE) },
    ],
  },
  {
    n: 7,
    label: "第 7 天",
    heading: "第 7 天：金泽到白川乡再到高山",
    intro:
      "这一天进入山区，全程没有电车可坐：白川乡没有火车站，这个事实决定了这一带所有的计划。被白雪覆盖的村落，正是游客选在 1、2 月而不是 4 月前来的原因，合掌造房屋至今仍有人居住，并非布景。",
    stops: [
      {
        time: "上午",
        place: "金泽站西口到白川乡",
        allow: "1.5 小时",
        getting: "北陆铁道高速巴士，1 小时 15 分钟，2026 年 12 月 1 日起成人 ¥2,900",
        booking: "必须，全车指定席，上车前要预订",
      },
      {
        time: "上午后段到下午中段",
        place: "荻町：合掌造房屋、合掌造民家园、上方的城山天守阁展望台",
        allow: "2–3 小时",
        getting: "步行；观景台要爬坡",
        booking: "村落不用；观景台在冬季另有参观安排",
      },
      {
        time: "下午中段",
        place: "白川乡到高山",
        allow: "1 小时",
        getting: "浓飞巴士白川乡线，约 50 分钟，2026 年 12 月 1 日起成人 ¥2,900",
        booking: "部分班次标注需预约；如果当天行程依赖这班车，请把往返两程都订好",
      },
      {
        time: "晚上",
        place: "高山三町老街和飞驒牛晚餐",
        allow: "2–3 小时",
        getting: "从车站步行",
        booking: "旺季晚餐建议预订",
      },
    ],
    book: (
      <>
可以兼顾交通和观光的跟团行程，或两张巴士票。金泽出发的产品中，只有这一款在高山结束行程，而不是返回金泽，正好符合这段需要，时间 8 到 10 小时，配有持证英语导游。自己走的话，上面是运营方官方票价，2026 年 12 月 1 日上调：金泽 → 白川乡 ¥2,900，再到高山约 50 分钟 ¥2,900，各由 ¥2,800 上调。两段都是民营高速巴士，任何 JR 周游券都不适用。
</>
    ),
    picks: [
      { label: "金泽出发白川乡和高山一日 →", url: klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE) },
      { label: "白川乡线巴士票 →", url: klookFor(shirakawagoLineBusTicket.url, LOCALE) },
    ],
  },
  {
    n: 8,
    label: "第 8 天",
    heading: "第 8 天：高山，如逢 4 个亮灯日之一则前往白川乡",
    intro:
      "这是整趟行程中唯一无法临时决定的夜晚。白川乡冬季亮灯只有四个晚上：2027 年 1 月 11、17、24、31 日，每晚 17:30 到 19:30，由白川乡观光协会主办，采用全预约制，须提前取得入场券。官方公告明确指出：当天不售票，没有门票也无法入场。如果旅行日期不在这 4 天内，这天就留在高山游览，一样很值得。",
    stops: [
      {
        time: "上午",
        place: "宫川朝市和三町老街",
        allow: "2–3 小时",
        getting: "步行",
        booking: "不用",
      },
      {
        time: "中午",
        place: "飞驒民俗村（飞驒之里），不必坐巴士去白川乡，也能看到积雪屋顶的合掌造村落",
        allow: "2 小时",
        getting: "从车站坐路线巴士",
        booking: "不用",
      },
      {
        time: "下午",
        place: "五箇山和白川乡导览一日，或在市区悠闲度过下午",
        allow: "跟团版最长 7 小时 20 分钟",
        getting: "从车站旁的巴士总站坐浓飞巴士",
        booking: "建议",
      },
      {
        time: "17:30–19:30，仅 2027 年 1 月 11、17、24、31 日",
        place: "白川乡亮灯",
        allow: "根据浓飞巴士 2027 年时刻表，各路线 4 小时 40 分钟到 5 小时 35 分钟",
        getting: "高山出发的预约巴士，14:40 到 15:40 出发；参加这项活动必须提前预约",
        booking: "必须提前预订，当天完全不售票",
      },
    ],
    book: (
      <>
如果旅行日期包含这 4 天中的任意一天，请优先于其他所有项目预订（<Link href="/zh-cn/guides/attractions/shirakawago-winter-light-up">白川乡点灯 2027 攻略</Link>按参加方式列出）。协会公布五种参加方式，{REREAD} 核查时有两种几乎已无法使用：村内住宿抽签已于 10 月 31 日截止，第一轮停车场预约售罄，第二轮 12 月 1 日 13:00 开放，5 人及以下 ¥7,000。旅行社行程 12 月 2 日 13:00 公布。不需要车也不需要住村内的方式是浓飞巴士从高山出发的亮灯巴士，11 月 2 日起四晚都开售：含露天博物馆的套餐 ¥13,000、含温泉的套餐 ¥14,000、含观景台的套餐 ¥16,000（唯一能到观景台的路线），只能通过日语在线预约系统预订。Klook 高山出发的亮灯一日游时间 5 到 5.5 小时，同样可选博物馆或观景台，但搜索结果中尚未显示 2027 年的日期，请在商品页确认你的日期。如果不是这四天，就改走五箇山一日游，加上相仓合掌造村落和民家园，<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en">高山与白川乡攻略（英文）</Link>按出发地逐一说明。
</>
    ),
    picks: [
      { label: "高山出发白川乡亮灯一日 →", url: klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE) },
      { label: "白川乡和五箇山世界遗产一日 →", url: klookFor(takayamaShirakawagoGokayamaUnescoTour.url, LOCALE) },
    ],
  },
  {
    n: 9,
    label: "第 9 天",
    heading: "第 9 天：从高山前往京都，漫长的山区车程",
    intro:
      "这一天主要用于城市间交通，也是整条路线中唯一真正需要花费大半天在路上的日子。乘坐高山本线特急列车，沿河谷前往名古屋，再换东海道新干线，雪景很美，但无论天气如何车程都很长。抵达京都后，参观一座夜间点灯的寺院即可，不要安排参观三座寺院。",
    stops: [
      {
        time: "上午",
        place: "乘坐特急列车，沿飞驒川河谷从高山前往名古屋",
        allow: "大半个上午",
        getting: "高山本线特急，请订靠河一侧的座位",
        booking: "建议，单线铁路，班次有限",
      },
      {
        time: "中午",
        place: "名古屋到京都",
        allow: "电车 40 分钟到一小时",
        getting: "东海道新干线；Hikari 可用周游券，Nozomi 不行",
        booking: "旺季建议",
      },
      {
        time: "下午中段",
        place: "在京都站附近的酒店办理入住，再步行到东本愿寺或东寺",
        allow: "2 小时",
        getting: "步行",
        booking: "不用",
      },
      {
        time: "晚上",
        place: "一处冬季夜间亮灯，京都在寒冷月份会点亮部分寺院",
        allow: "2 小时",
        getting: "市区巴士或地铁",
        booking: "请查寺院公告日期；多数现场售票",
      },
    ],
    book: (
      <>
这天没有什么需要通过我们购买，这正是要特别说明的：这一天几乎都在铁路上度过。如果持周游券，飞驒特急和东海道新干线 Hikari 都可坐，Nozomi 不行，到京都差约半小时，<Link href="/zh-cn/guides/transport/tokyo-to-kyoto">东京到京都攻略</Link>用同一条线说明。值得做的是订飞驒的座位：单线铁路班次少，在车厢连接处站两个小时，就浪费了行程中最美的沿途风景。
</>
    ),
    picks: [
      { label: "查看这几段的 JR Pass →", url: klookFor(jrPassWholeJapanCurrent.url, LOCALE) },
      { label: "东京 ⇄ 京都新干线车票 →", url: klookFor(shinkansenTokyoKyoto.url, LOCALE) },
    ],
  },
  {
    n: 10,
    label: "第 10 天",
    heading: "第 10 天：冬日京都，金阁寺、伏见稻荷和岚山",
    intro:
      "京都是冬季旅行优势最明显的城市，原因并不浪漫：从新年假期结束到梅花开放前，游客最少，著名景点几乎都能直接入内参观。屋顶覆雪的金阁寺人人想拍，却没人能计划：京都 1 月均温 4.8°C，外套不够保暖，游览时会很难受，却不足以保证下雪。",
    stops: [
      {
        time: "一早",
        place: "趁旅游大巴抵达前前往伏见稻荷大社",
        allow: "2 小时",
        getting: "乘 JR 奈良线，从京都站坐 2 站",
        booking: "不用，全天开放、免费，无论什么季节，都以 07:00 前往最好",
      },
      {
        time: "上午后段",
        place: "金阁寺",
        allow: "1 小时",
        getting: "京都站坐市区巴士 101 或 205",
        booking: "不用，现场购票",
      },
      {
        time: "下午",
        place: "岚山：竹林、天龙寺、桂川畔",
        allow: "3 小时",
        getting: "JR 嵯峨野线到嵯峨岚山",
        booking: "竹林不用；嵯峨野小火车 2026/12/30～2027/2/28 停运，3/1 起启用新车厢，并加收座位费，请不要围绕它来安排一整天",
      },
      {
        time: "晚上",
        place: "天黑后的祇园和先斗町",
        allow: "2–3 小时",
        getting: "巴士或京阪线",
        booking: "晚餐建议预订",
      },
    ],
    book: (
      <>
京都几乎不用订什么，城市攻略也这么说。预订导览行程的好处，是省去自己换乘巴士的麻烦：一个导览一日连起金阁寺、伏见稻荷和岚山，省下三段市区巴士，冬季下午很短，这直接决定了能参观三个景点还是两个景点。和服租赁也值得预约而不是现场去，冬季方案有羽织。住哪里比订什么更重要：<Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en">京都住宿攻略（英文）</Link>用交通时间而不是气氛比较车站、市中心和岚山。
</>
    ),
    picks: [
      { label: "京都经典景点巴士一日游 →", url: klookFor(kyotoHighlightBusTour.url, LOCALE) },
      { label: "京都和奈良导览一日 →", url: klookFor(kyotoNaraKiyomizuTour.url, LOCALE) },
      { label: "京都和服租赁 →", url: klookFor(kyotoKimonoYumeyakata.url, LOCALE) },
    ],
  },
  {
    n: 11,
    label: "第 11 天",
    heading: "第 11 天：从京都前往大阪，夜游灯光庭园",
    intro:
      "乘 JR 新快速约 30 分钟，旅行的氛围就完全不同：冬季的大阪更适合安排室内活动和夜间游览，很适合这个季节。值得记下的是 teamLab 植物园大阪，因为这是仅在夜间开放的户外展览，这段时间最后入场 20:30，要为它安排晚上，而不是硬塞进去。",
    stops: [
      {
        time: "上午",
        place: "京都到大阪，行李放酒店",
        allow: "含移动 1.5 小时",
        getting: "JR 新快速或阪急线，都约 30 分钟",
        booking: "不用",
      },
      {
        time: "中午",
        place: "大阪城，或黑门市场午餐",
        allow: "2–3 小时",
        getting: "御堂筋线和中央线",
        booking: "不用，都可直接入内",
      },
      {
        time: "下午",
        place: "道顿堀和心斋桥，或乘坐观光游船",
        allow: "2 小时",
        getting: "从难波步行",
        booking: "游船建议预订",
      },
      {
        time: "18:00 起",
        place: "teamLab 植物园大阪，长居",
        allow: "另需预留 1.5–2 小时交通时间",
        getting: "御堂筋线到长居（M26），3 号出口步行约 10 分钟",
        booking: "建议，成人比现场便宜 ¥200，现场可能售罄",
      },
    ],
    book: (
      <>
需要预订的有两项，另有一张周游卡会决定第一项是否需要购买。大阪周游卡覆盖 40 多处设施和其间的地铁，对排得满满的大阪一天很划算，但不含 teamLab 庭园，那是另一张票。teamLab 官方票价成人 ¥1,800、6 到 15 岁 ¥500，现场 ¥2,000 和 ¥600；<Link href="/guides/attractions/teamlab-botanical-garden-osaka-tickets" hrefLang="en">teamLab 植物园大阪攻略（英文）</Link>有按日期的时间、雨天规定和官网购买的门票可改期 3 次的说明。住宿方面，住在御堂筋线上，21:00 在长居结束也只要一班车，<Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en">大阪住宿攻略（英文）</Link>有比较。
</>
    ),
    picks: [
      { label: "teamLab 植物园大阪 →", url: klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE) },
      { label: "大阪周游卡 →", url: klookFor(osakaAmazingPass.url, LOCALE) },
      { label: "道顿堀河川游船 →", url: klookFor(dotonboriCityCruise.url, LOCALE) },
    ],
  },
  {
    n: 12,
    label: "第 12 天",
    heading: "第 12 天：从关西返程",
    intro:
      "离开当天有个冬季特有的警告：即使是两百公里外的降雪，也可能影响当天上午的交通，因为东海道和北陆线都连到关西路网。请在时刻表所需时间之外多预留一小时，把机场交通提前订好，不要等到了站台才临时想办法。",
    stops: [
      {
        time: "上午",
        place: "酒店附近一站之内尚未去过的地方",
        allow: "1–2 小时",
        getting: "步行",
        booking: "不用",
      },
      {
        time: "中午",
        place: "大阪到关西国际机场",
        allow: "从酒店出发到登机口 1.5–2 小时",
        getting: "天王寺或新大阪坐 JR HARUKA，或难波坐南海 Rapi:t",
        booking: "建议，冬季周日出行，值得多花几百日元预订带行李空间的指定席",
      },
      {
        time: "在机场",
        place: "如需退税，前往退税柜台",
        allow: "30–45 分钟",
        getting: "按航站楼指示",
        booking: "不用",
      },
    ],
    book: (
      <>
只需预订机场交通。选哪一个看你住哪里：HARUKA 从天王寺和新大阪出发，Rapi:t 从难波出发，<Link href="/zh-cn/guides/transport/haruka-vs-nankai-rapit">HARUKA 与南海 Rapi:t 比较</Link>把时间和价格并列。巴士和伊丹机场请看<Link href="/zh-cn/guides/transport/osaka-airport-transfer">大阪机场交通攻略</Link>。
</>
    ),
    picks: [
      { label: "JR HARUKA 车票 →", url: klookFor(jrHarukaUrl, LOCALE) },
      { label: "南海 Rapi:t 车票 →", url: klookFor(nankaiRapitUrl, LOCALE) },
    ],
  },
];

const baseRows = [
  { base: "东京", nights: "4", why: "两天市区游览、一天雪场往返，以及灯饰之夜，这是冬季相比夏季真正的优势" },
  { base: "金泽", nights: "2", why: "雪中的兼六园，也是这一侧唯一有预约制巴士前往白川乡的住宿地点" },
  { base: "高山", nights: "2", why: "老街，也是 1 月四个晚上浓飞巴士亮灯巴士出发的住宿地点，不需要车也不需要住村内" },
  { base: "京都", nights: "2", why: "可直接入内参观的景点一年中人最少，几乎不用预订" },
  { base: "大阪", nights: "1", why: "室内和夜晚的城市，加上仅在夜间开放的 teamLab 庭园，从酒店附近就能乘车前往关西机场" },
];

const tempRows = [
  { city: "东京", dec: "7.7°C (12.0 / 3.8)", jan: "5.4°C (9.8 / 1.2)", feb: "6.1°C (10.9 / 2.1)" },
  { city: "京都", dec: "7.2°C", jan: "4.8°C", feb: "5.4°C" },
  { city: "大阪", dec: "8.7°C (12.3 / 5.3)", jan: "6.2°C (9.7 / 3.0)", feb: "6.6°C (10.5 / 3.2)" },
  { city: "札幌", dec: "−0.9°C (2.0 / −4.0)", jan: "−3.2°C (−0.4 / −6.4)", feb: "−2.7°C (0.4 / −6.2)" },
];

const datedRows = [
  {
    event: "白川乡冬季亮灯（第 41 届）",
    when: "2027 年 1 月 11、17、24、31 日，每晚 17:30–19:30",
    rule: "采用全预约制，须提前取得入场券。协会明确表示当天不售票，没预约到现场也进不去，并公布五种参加方式。村内住宿抽签已于 10 月 31 日截止，第二轮停车位预约 12 月 1 日 13:00 开放，浓飞巴士高山亮灯巴士四晚都在销售中",
    source: "白川乡观光协会；浓飞巴士",
  },
  {
    event: "札幌雪祭（第 77 届）",
    when: "2027 年 2 月 4–11 日，共八天",
    rule: "免费入场，大通会场（西 1 到西 11 丁目）和薄野会场（站前通南 4 到南 6 条）都不用票。卖光的是城市本身：札幌的酒店和飞往新千岁的航班几个月前就会订满，这才是参加雪祭真正需要提前预订的",
    source: "札幌雪祭执行委员会",
  },
  {
    event: "小樽雪灯之路（第 29 届）",
    when: "2027 年 2 月 6–13 日，与札幌雪祭重叠",
    rule: "日期已定；小樽观光协会表示详情稍后公布，所以时间和会场待官方公布",
    source: "小樽观光协会；北海道官方旅游网站",
  },
  {
    event: "支笏湖冰涛祭",
    when: "2027 年 1 月 30 日–2 月 23 日，每天 10:00–20:00，16:30–20:00 亮灯",
    rule: "需门票，小学生以下免费。北海道官方旅游网站没有列出成人票价，所以这里也不写",
    source: "北海道官方旅游网站",
  },
  {
    event: "滑雪与租赁",
    when: "二世谷预定 2026 年 11 月 28 日；GALA 汤泽雪道 2026 年 12 月 19 日起；白马开业日期待官方公布",
    rule: "巴士加缆车票加装备的套餐按日期销售。滑雪装备租赁值得提前预订：当天早上店里没有你的鞋码就没有其他选择，不过 Klook 的八方尾根套餐是当天在度假村店领取装备",
    source: "Niseko United；GALA 汤泽；Hakuba Valley；Klook 商品",
  },
  {
    event: "teamLab 植物园大阪",
    when: "仅夜间开放，2027 年 1 月 31 日前最后入场 20:30",
    rule: "现场有当日票，但成人贵 ¥200，也可能售罄。官网购买的门票在入场当天 21:00 前可改期 3 次",
    source: "teamLab",
  },
];

const snowRows = [
  {
    place: "汤泽和苗场（新潟）",
    getting: "东京站坐上越新干线，无需换乘，GALA 汤泽的车站和缆车站是同一栋建筑",
    season: "根据 GALA 官方日历雪道 2026 年 12 月 19 日到 2027 年 5 月 5 日；12 月 12–18 日仅观光运行",
    forWhom: "无需额外住一晚，在东京行程中加入一天玩雪日",
  },
  {
    place: "白马（长野）",
    getting: "东京坐巴士，或北陆新干线到长野再换巴士",
    season: "根据 Hakuba Valley 季票信息，雪季预计 2026 年 12 月到 2027 年 5 月初；各雪场开业日期待官方公布",
    forWhom: "适合专门滑雪，一张 Hakuba Valley 通票可畅滑 4 家雪场",
  },
  {
    place: "白川乡和高山（岐阜）",
    getting: "金泽或高山坐预约高速巴士；白川乡完全没有火车站",
    season: "1 月和 2 月积雪最深",
    forWhom: "适合拍摄白雪覆盖屋顶的村落，而不是滑雪",
  },
  {
    place: "二世谷和留寿都（北海道）",
    getting: "新千岁机场直达巴士，可携带滑雪装备",
    season: "Niseko United 预定四区 2026 年 11 月 28 日开放，各区域于 2027 年 4 月 4 日到 5 月 5 日陆续关闭",
    forWhom: "以滑雪赏雪而不是城市观光为主的旅行",
  },
  {
    place: "札幌和小樽（北海道）",
    getting: "飞新千岁，再坐电车或预约接送",
    season: "12、1、2 月地上都有雪，根据气象厅平年值光 1 月降雪就有 137 厘米",
    forWhom: "在城市观光中体验雪景，再加上 2 月的雪祭",
  },
];

const packRows = [
  { item: "防风保暖的外套，而不只是厚毛衣", why: "根据气象厅平年值，1 月平均最低东京 1.2°C、札幌 −6.4°C。每栋建筑和每趟电车暖气都很足，所以防风外套搭配多层衣物胜过一件厚重衣物" },
  { item: "防滑的鞋和备用袜子", why: "高山人行道或寺院小路上压实的雪，是这份行程唯一的危险，白川乡观景台还要爬坡" },
  { item: "手套和护耳用品", why: "这份计划的户外部分都在天黑后：灯饰、亮灯、teamLab 庭园，这时气温接近最低，而不是平均" },
  { item: "衣服带得比预想少一些，并安排使用投币式洗衣机", why: "冬装体积大，这条路线要换五次住宿地点，指定席又有行李限制。日本酒店几乎都有投币式自助洗衣机" },
  { item: "润唇膏和护手霜", why: "太平洋侧的冬天又冷又干，这正是东京观景台看得到富士山的原因，也是第 4 天手开始干裂的原因" },
  { item: "去雪场本身不需要自带什么装备", why: "如果要滑雪，在度假村租装备即可。装备可在出发前预订，自带雪靴很少值得付行李费" },
];

const hokkaidoRows = [
  { leg: "第 1–4 天", plan: "东京，和上面完全相同，灯饰夜晚和玩雪日不变" },
  { leg: "第 5 天", plan: "从羽田机场飞往新千岁机场，或持 JR 东日本南北海道周游券坐东北和北海道新干线。预约接送前往札幌市区" },
  { leg: "第 6–7 天", plan: "雪祭会场：大通西 1 到西 11 丁目、薄野站前通和 Tsudome 会场。全部免费入场，全在户外，平均最高 0.4°C" },
  { leg: "第 8 天", plan: "一日游：小樽和雪上乐园（小樽雪灯之路 2027 年 2 月 6–13 日），或在企鹅散步活动期间前往旭山动物园，或支笏湖冰涛祭半天（2027 年 1 月 30 日–2 月 23 日）" },
  { leg: "第 9–11 天", plan: "坐可携带滑雪装备的机场巴士去二世谷或留寿都，或者如果两边都想去，就返回东京，接上主路线的金泽段" },
  { leg: "第 12 天", plan: "从新千岁离开，或回到东京。这个版本唯一的风险是 2 月降雪导致机场关闭，所以不要订当天最后一班" },
];

// R08 (7 Dec 2026): five questions, mirrored from the English page (the four question H2s and New Year).
const faqItems = [
  {
    q: "日本冬季 7 天行程怎么排最好？",
    a: `东京 3 晚、金泽 2 晚、京都 1 晚：从东京去 GALA 汤泽玩雪（新干线 71 分钟，2026 年 12 月 19 日起开滑），在金泽逛兼六园并坐巴士一日游白川乡（1 小时 15 分，¥2,900），最后京都、关西机场出境，铁路单程票约 ¥22,800。2027 年 2 月 4–11 日去的话，后半段换成札幌雪祭和小樽（2026 年 12 月 7 日核实）。`,
  },
  {
    q: "冬天去日本 10 天怎么玩？",
    a: `东京 3 晚、白马 2 晚、金泽 2 晚、京都 2 晚：从东京去箱根泡温泉一日游，白马滑雪 2 天（到长野约 80 分钟＋Alpico 巴士 70 分钟），金泽出发白川乡，京都 2 天。白马和金泽在同一条北陆新干线上，不用多一段铁路；12–1 月箱根空中缆车运营 9:00–16:15。`,
  },
  {
    q: "东京附近哪里能看到雪？",
    a: `坐火车最近的是新潟的 GALA 汤泽：东京站坐上越新干线 71 分钟，滑雪期 2026 年 12 月 19 日至 2027 年 5 月 5 日，缆车＋吊椅 1 日票网购 ¥7,000。富士山这边，Yeti 从新宿出发的专线巴士 2 小时 30 分，Fujiten 预计 2026 年 12 月下旬开放。`,
  },
  {
    q: "1 月或 2 月去日本值得吗？",
    a: `值得。这两个月雪最多（札幌平年降雪 1 月 137 厘米、2 月 116 厘米），白川乡点灯在 2027 年 1 月 11、17、24、31 日，札幌雪祭在 2027 年 2 月 4–11 日。本州中部选 1 月，北海道选 2 月上旬。`,
  },
  {
    q: "日本过年期间哪些地方会休息？",
    a: `银行柜台 12 月 31 日至 1 月 3 日、政府机关 12 月 29 日至 1 月 3 日休息；东京国立博物馆 2026 年 12 月 26–31 日闭馆，2027 年 1 月 1 日（12:00–20:00）开馆。神社寺院（金阁寺每天 9:00–17:00）、新干线和滑雪场照常。京都嵯峨野观光小火车 2026 年 12 月 29 日最后运营，新车 2027 年 3 月 1 日起。`,
  },
];

// 2026-11-22 (C01): GSC 28-day CTR 0% at pos 9.8 — season, 北海道・雪景・滑雪 first, then the route length.
// C01 (29 Nov 2026): same direction as zh-tw — 「日本冬季行程 2026」 and the day counts first,
// snow season for Hokkaido / Tohoku / Nagano in the first paragraph and its own H2.
// C01 (1 Dec 2026): 0% CTR at 7.9 — 「日本冬季行程 2026｜7天路线」 first (the check-i18n term
// 日本冬季行程 stays at the front), then the 2027 Sapporo Snow Festival dates and the ski + onsen route.
// C01 (9 Dec 2026): 0% CTR at 6.0. "7天/10天" leads with the simplified-Chinese 冬季・行程・天, and the
// H1 is now the same string as the title.
const TITLE = "日本冬季行程 7天/10天 2026-27｜东京・金泽・京都・札幌雪祭";
const H1 = TITLE;
const DESC =
  "日本冬季行程 7天：东京3晚、金泽2晚（白川乡）、京都1晚；10天加白马滑雪。2027札幌雪祭2月4–11日，白川乡点灯1月11、17、24、31日。";

/** 雪季：各雪场官网 2026-27 年营业期间（2026 年 11 月 29 日核实）。第一行就是答案。 */
const SNOW_CHECKED = "2026-11-29";
const snowSeasonRows = [
  { area: "答案：11 月底到 5 月初", resort: "北海道、长野、东北三地都滑到 2027 年 5 月 5 日", open: "最早 11 月 28 日开滑", peak: "12 月下旬到 2、3 月", url: "" },
  { area: "北海道", resort: "二世谷 Niseko United（安努普利、Grand HIRAFU）", open: "2026 年 11 月 28 日–2027 年 5 月 5 日", peak: "旺季 12 月 24 日–2 月 28 日", url: "https://www.niseko.ne.jp/en/lift/" },
  { area: "长野", resort: "白马八方尾根 Hakuba Happo-one", open: "2026 年 12 月 1 日–2027 年 5 月 5 日", peak: "旺季 12 月 19 日–3 月 22 日", url: "https://www.happo-one.jp/en/ticket/" },
  { area: "东北（岩手）", resort: "安比高原 APPI", open: "2026 年 12 月 5 日–2027 年 5 月 5 日（季票有效期间）", peak: "—", url: "https://www.appi.co.jp/snow-mountain-resort/ticket/" },
];

/**
 * 「日本冬天去哪里玩？」 — the first row is the answer, the rest are the four places it
 * names. Every date was re-read on the organiser's own site on WHERE_CHECKED_ISO:
 * shirakawa-go.gr.jp/events/441/, snowfes.com/news/948.html, gala.co.jp (2026-27 season
 * calendar) and niseko.ne.jp/en/lift/.
 */
const WHERE_CHECKED_ISO = "2026-11-22";
const whereRows = [
  {
    place: "结论",
    what: "看雪景去日本海侧的白川乡、金泽；滑雪离东京最近是 GALA 汤泽，粉雪去北海道二世谷；2 月上旬可以加札幌雪祭",
    when: "1 月气温最低、积雪最厚；雪祭在 2 月 4–11 日",
    getting: "本页 12 天路线走东京 → 金泽 → 白川乡 → 京都 → 大阪，北海道版见下文",
  },
  {
    place: "白川乡（岐阜）",
    what: "雪中的合掌造村落与冬季亮灯",
    when: "亮灯 2027 年 1 月 11、17、24、31 日 17:30–19:30，全预约制，当天不售票",
    getting: "金泽或高山坐预约制高速巴士，没有火车站",
  },
  {
    place: "札幌（北海道）",
    what: "第 77 届札幌雪祭，三个会场免费入场",
    when: "2027 年 2 月 4–11 日，共 8 天",
    getting: "飞新千岁机场，再坐 JR 进札幌",
  },
  {
    place: "GALA 汤泽（新潟）",
    what: "从东京当天往返滑雪，车站和缆车站是同一栋建筑",
    when: "雪道 2026 年 12 月 19 日–2027 年 5 月 5 日；12 月 12–18 日仅观光运行",
    getting: "东京站坐上越新干线直达",
  },
  {
    place: "二世谷（北海道）",
    what: "体验粉雪，一张通票畅滑 4 家雪场",
    when: "四个雪场预定 2026 年 11 月 28 日开放，各雪场于 2027 年 4 月 4 日–5 月 5 日陆续关闭",
    getting: "从新千岁机场乘坐可携带滑雪装备的直达巴士",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function JapanWinterItineraryPage({ updated }: { updated: PageUpdated }) {
  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

            <Breadcrumb trail={trail} />

            <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>
更新于 {monthLabel(updated.iso, LOCALE)}
</p>
          <h1 className={styles.heroTitle}>
{H1}
</h1>
          <p className={styles.heroSubtitle}>
东京、金泽、白川乡、高山、京都和大阪，还包括两个举办日期固定的冬季活动，其中一项活动完全不出售当日门票。
</p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "12 天行程，每天一张安排表", "2027 年冬季活动日期", "官方气温数据"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
                <Disclosure />

        {/* R08 (7 Dec 2026): answer first — the 7- and 10-day routes, the two fixed 2027 dates, the closures. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
<strong>日本冬季行程 7 天</strong>的城市分配：<strong>东京 3 晚 → 金泽 2 晚（含白川乡一日游）→ 京都 1 晚</strong>；<strong>10 天</strong>再加 2 晚白马滑雪和箱根温泉一日游，如果赶上札幌雪祭就把 7 天行程的后半段换成札幌和小樽。两个日期决定行程：<strong>白川乡点灯只在 2027 年 1 月 11、17、24、31 日</strong>（只售预约票，当天不售票），<strong>第 77 届札幌雪祭为 2027 年 2 月 4–11 日</strong>。雪季方面，北海道二世谷（Niseko United）<strong>2026 年 11 月 28 日</strong>开滑、长野白马八方尾根 <strong>12 月 1 日</strong>、东北岩手安比高原 <strong>12 月 5 日</strong>，三处都营业到 <strong>2027 年 5 月 5 日</strong>（各雪场官网，2026年11月29日核实）。京都嵯峨野观光小火车 2026 年 12 月 30 日至 2027 年 2 月 28 日不运行，GALA 汤泽 2026 年 12 月 19 日开滑，过年期间银行 12 月 31 日至 1 月 3 日休息，但神社、新干线和滑雪场照常。Last checked：2026年12月7日，以各表下方的官方页面为准。
</p>
        </section>

        {/* C01 (29 Nov 2026): snow season by region, as a question H2 with the answer first. */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>雪季</span>
          <h2 className={styles.sectionTitle}>北海道、东北、长野什么时候有雪可以滑？</h2>
          <p className={styles.bodyText}>
2026-27 年雪季从 11 月 28 日的北海道二世谷开始，长野白马八方尾根 12 月 1 日、东北安比高原 12 月 5 日跟进，三处都营业到 2027 年 5 月 5 日。各雪场的旺季是 12 月下旬到 2、3 月（二世谷 12 月 24 日–2 月 28 日、八方尾根 12 月 19 日–3 月 22 日），日本气象厅平年值的札幌月降雪为 12 月 113 厘米、1 月 137 厘米、2 月 116 厘米。
</p>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地区", "雪场", "2026-27 营业期间", "旺季"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {snowSeasonRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.area}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.peak}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
Last checked: {SNOW_CHECKED} —{" "}
            {snowSeasonRows.filter((r) => r.url).map((r, i) => (
              <span key={r.url}>
                {i > 0 ? "、" : ""}
                <a href={r.url} target="_blank" rel="noopener">{r.resort.split("（")[0]}</a>
              </span>
            ))}
            。降雪量为日本气象厅 1991–2020 年平年值（核实日：{CHECKED}）。
</p>
        </section>

        <WinterRoutesSection locale="zh-cn" />

        <WinterDayPlansSection locale="zh-cn" />

                <WinterBookingTop
          heading={"日本冬季旅行需要提前预订什么？"}
          checkedIso="2026-11-06"
          deadline={
            <>
先预订 1 月的白川乡亮灯活动：浓飞巴士从高山出发的 4 个夜间班次均已开售，当天不售票，下一轮停车位预约将于 12 月 1 日开放，请在 <strong>11 月 30 日</strong>前订好座位。如果计划在 2 月 4–11 日雪祭期间出行，也请在同一截止日期前订好酒店和机票。
</>
          }
          tours={[
            {
              title: "金泽出发白川乡和高山一日游",
              url: klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE),
              price: null,
              duration: "8–10 小时",
              departs: "金泽，可回金泽或单程到高山",
            },
            {
              title: "名古屋出发白川乡亮灯行程，2027 年四晚",
              url: klookFor(shirakawagoLightUp2027NagoyaTour.url, LOCALE),
              price: null,
              duration: "10–12 小时",
              departs: "名古屋，可选酒店接送",
            },
            {
              title: "白马滑雪一日游，4 家雪场任选",
              url: klookFor(hakubaSkiResortDayTourTokyo.url, LOCALE),
              price: null,
              duration: "约 11 小时 20 分钟",
              departs: "东京出发，专车接送",
            },
          ]}
        />

                <section className={styles.bodySection}>
          <p className={styles.bodyText}>
<strong>2026-27 日本冬季行程速览：12 天、5 个住宿地点，主线是东京 → 金泽 → 白川乡 → 高山 → 京都 → 大阪；看雪景去白川乡和金泽，滑雪离东京最近的是东京站坐上越新干线直达的 GALA 汤泽，北海道版本则改为前往札幌雪祭（2027 年 2 月 4–11 日）和二世谷。</strong>日期固定、必须先订的是白川乡亮灯：2027 年只有 1 月 11、17、24、31 日四晚，当天不售票。
</p>
          <p className={styles.bodyText}>
这份<strong>日本冬季行程</strong>的完整版共<strong>十二天、五个住宿地点</strong>（东京 4 晚、金泽 2 晚、高山 2 晚、京都 2 晚、大阪 1 晚）。这份行程不是单纯罗列景点，而是按冬季旅行的三项变化来安排。主轴是北陆新干线从东京到金泽（根据 JR 西日本为 <strong>2 小时 28 分钟</strong>），再乘坐须预约的高速巴士进入山区，然后经东海道新干线前往关西。有两项活动的举办日期固定，无法调整：<strong>白川乡冬季亮灯只有 2027 年 1 月 11、17、24、31 日四个晚上，每晚 17:30–19:30，主办方不提供当日门票</strong>；<strong>第 77 届札幌雪祭是 2027 年 2 月 4–11 日</strong>，免费入场。白天很短，12 月下午四点半左右就天黑，根据日本气象厅 1991–2020 年平年值，1 月均温东京 5.4°C、札幌 −3.2°C。下面的活动日期、气温和票价都附出处：活动日期和巴士票价于 {REREAD} 重新核查，气候平年值于 {CHECKED} 核查。
</p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>去哪里</span>
          <h2 className={styles.sectionTitle}>日本冬天去哪里玩？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
看雪景去日本海侧的白川乡和金泽，滑雪离东京最近是 GALA 汤泽，粉雪和雪祭去北海道的二世谷和札幌。东京、京都、大阪通常不下大雪，所以本页路线从东京往日本海侧绕一圈再到关西。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["去哪里", "看什么／玩什么", "2026-27 日期", "怎么去"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {whereRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.what}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
最近核对：{WHERE_CHECKED_ISO}。出处：白川乡观光协会 https://shirakawa-go.gr.jp/events/441/ ；札幌雪祭 https://www.snowfes.com/news/948.html ；GALA 汤泽 https://gala.co.jp/winter/hours-pricing/ ；Niseko United https://www.niseko.ne.jp/en/lift/ 。雪场开放日期会因积雪变化，出发前请再看官网。
</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
如果只想滑雪，可以查看<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪攻略</Link>，只去北海道看<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary">北海道 7 日游</Link>；门票、eSIM 和机场交通等不分季节的行前准备，整理在<Link href="/zh-cn">日本旅行指南 2026</Link>首页。
</p>
        </section>

                <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>
快速解答
</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
天数
</p>
                <p className={styles.verdictStatValue}>
12 天，5 个住宿地点
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
先订
</p>
                <p className={styles.verdictStatValue}>
白川乡亮灯
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
最长路段
</p>
                <p className={styles.verdictStatValue}>
东京 → 金泽，2 小时 28 分钟
</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>
1 月均温
</p>
                <p className={styles.verdictStatValue}>
东京 5.4°C，札幌 −3.2°C
</p>
              </div>
            </div>
            <p className={styles.verdictText}>
<strong>要点：</strong>先确定日期固定的项目：亮灯的晚上、金泽预约巴士、全车指定席的 Kagayaki 和酒店；京都大多数景点无需预约，即使在旺季也可以直接入场。
</p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink
                href={klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE)}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.verdictBtn}
              >
查看白川乡亮灯一日 →
</KlookLink>
              <KlookLink
                href={klookFor(hokurikuArchPass.url, LOCALE)}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.pickCta}
              >
查看北陆拱形周游券 →
</KlookLink>
            </div>
          </div>
        </div>

        {/* Same-day ski bookings under the main CTA (Nov 16 Act). */}
        <WinterSkiSameDayCards page="winter" />

                <KlookTripPrep
          label={"同一趟旅行要订的"}
          heading={"出发前要订什么？"}
          intro={"按冬季旅行的重要顺序列出：用于接收天气和交通变动通知的移动网络、东京两座机场的单程交通、真正适用于这条路线的铁路周游券、周游券的比较，以及灯饰路线所在的东京地铁票。"}
          items={sameTripItems}
        />

        <EsimCtaTop />

        <WinterClosuresSection locale="zh-cn" />

        <WinterSnowMonthSection locale="zh-cn" />

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
行程安排
</span>
          <h2 className={styles.sectionTitle}>
日本冬季 12 天行程怎么安排？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
全程只在 5 个地方住宿，而不是 8 个，因为冬天白天短，1 月花一天在城市间移动，比 5 月更耗时间和精力。特别的选择是在高山住两晚，这是让这条路线可行的关键：浓飞巴士在 1 月的四个亮灯活动夜晚，从高山开行自营巴士，所以不需要车，也不需要住村内。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["住宿地点", "晚数", "为什么列入"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {baseRows.map((row) => (
                    <tr key={row.base}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.base}</td>
                      <td className={styles.tdPrice}>{row.nights}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
如果旅行长度或季节不同，<Link href="/guides/attractions/japan-10-day-itinerary" hrefLang="en">日本 10 天行程（英文）</Link>和<Link href="/guides/attractions/japan-14-day-itinerary" hrefLang="en">日本 14 天行程（英文）</Link>走东京到京都大阪、不绕北陆，<Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" hrefLang="en">东京、京都、大阪 7 天行程（英文）</Link>则是一周版本。下面十二天每天都有一张表：时段、地点、预留时间、交通方式、是否要预订，下方是当天的商品。
</p>
        </section>

                {days.map((day) => (
          <section key={day.n} className={styles.comparisonSection}>
            <span className={styles.sectionLabel}>{day.label}</span>
            <h2 className={styles.sectionTitle}>{day.heading}</h2>
            <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{day.intro}</p>
            <div className={styles.tableWrap}>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {["时段", "地点", "预留时间", "交通方式", "要预订吗？"].map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {day.stops.map((row) => (
                      <tr key={row.place}>
                        <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.time}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.place}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.allow}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                        <td style={{ fontSize: "0.88rem" }}>{row.booking}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
              <strong>
第 {day.n} 天要订什么。
</strong> {day.book}
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              {day.picks.map((pick) => (
                <KlookLink
                  key={pick.url}
                  href={pick.url}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className={styles.pickCta}
                >
                  {pick.label}
                </KlookLink>
              ))}
            </div>
          </section>
        ))}

        <p
          className={styles.bodyText}
          style={{ marginTop: "-1.5rem", marginBottom: "3.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}
        >
十二张表的「预留时间」是我们的规划估计，不是运营方数字。车程和票价是运营方官方：北陆新干线 2 小时 28 分钟出自 JR 西日本，转引自<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>东京到金泽攻略（英文）</Link>；白川乡巴士票价和车程出自浓飞巴士和北陆铁道，于 {REREAD} 重新核查，完整情况请看<Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>高山与白川乡攻略（英文）</Link>。
</p>

                <KlookStayAreas
          heading={"日本冬季旅行住哪里好？"}
          intro={"规划 12 天行程、5 处住宿时，冬天还得多考虑一件事：天黑后拖着行李从车站要走多远。下面每项都是该区域的 Klook 酒店搜索，根据行程中实际乘坐的线路或巴士总站位置挑选。住宿攻略对东京、京都和大阪内部有更详细的比较。"}
          areas={japanWinterStayAreas.map((item, i) => withKlookLocale(item, LOCALE, ([{ why: "玩雪日最省事的冬季住宿地点：滑雪巴士和前往箱根的小田急线都从这座车站出发，山手线就在门口，方便灯饰夜晚。", area: "东京新宿" }, { why: "适合需要两次从东京乘新干线出发的行程：前往 GALA 汤泽的上越新干线和前往金泽的北陆新干线都从下方出发，走出大楼就是丸之内灯饰。", area: "东京站／丸之内" }, { why: "北陆新干线终点的两晚，兼六园巴士和预约制白川乡巴士都从站前出发，这是旅行中换乘时间最紧凑的一段。", area: "金泽" }, { why: "这条路线在山区过夜的地方，也是 1 月白川乡亮灯巴士出发的住宿地点：浓飞巴士总站就在车站旁，19:30 结束后走回去就好，无需换乘。", area: "高山站" }, { why: "飞驒和东海道列车到达的地方，也是 100 和 101 观光巴士的起点，还是离开当天清晨坐机场 HARUKA 的站台。", area: "京都站" }, { why: "御堂筋线、步行可到道顿堀和黑门市场，楼下是往关西机场的南海总站，也能直达南边的长居，那里的 teamLab 庭园 18:00 后才开放。", area: "大阪难波" }, { why: "2 月替换版的城市住宿地点：到大通公园一站地铁或走一小段，雪祭会场在户外、2 月平均最高 0.4°C 时正需要这样。", area: "札幌站" }, { why: "只有以滑雪赏雪而不是城市观光为主的旅行才值得单独作为住宿地点：缆车就在门口，可携带滑雪装备的机场巴士从新千岁直达。", area: "二世谷" }] as Partial<typeof item>[])[i]))}
          mapPlace="sapporoStation"
        />

        <p className={styles.bodyText} style={{ marginTop: "-1.5rem", marginBottom: "3rem" }}>
三座城市的攻略比搜索更深入：<Link href="/guides/attractions/where-to-stay-in-tokyo" hrefLang="en" style={{ color: "var(--red)", fontWeight: 600 }}>东京住宿攻略（英文）</Link>按路线和机场比较，<Link href="/guides/attractions/where-to-stay-in-kyoto" hrefLang="en" style={{ color: "var(--red)", fontWeight: 600 }}>京都住宿攻略（英文）</Link>按到寺院的时间，<Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={{ color: "var(--red)", fontWeight: 600 }}>大阪住宿攻略（英文）</Link>按酒店楼下的机场交通。这条路线上，在金泽和高山，值得多花点钱住在车站旁，因为两班预约巴士都从车站旁出发，而且都很早。
</p>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
住宿地点之间的交通
</span>
          <h2 className={styles.sectionTitle}>
住宿地点之间怎么移动，周游券划算吗？
</h2>
          <p className={styles.bodyText}>
两段长途铁路、两段需预约的高速巴士，以及一天以交通为主的日子。真正容易出问题的不是车程长短，这条路线中没有车程超过约三小时的路段，而是预约：北陆新干线的 Kagayaki 全车都是指定席，没有自由席，从金泽前往白川乡的巴士必须提前预约，否则无法乘坐。
</p>
          <ul className={styles.pickList}>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
<strong>东京 → 金泽，2 小时 28 分钟。</strong>JR 西日本的北陆新干线官方数字，无需换乘。<strong>Kagayaki</strong> 是北陆新干线的速达列车，全车均为指定席（JR 西日本写作全車指定席），所以这段必须预订。Hakutaka 较慢，有自由席。详情请看<Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en">东京到金泽攻略（英文）</Link>。
</span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
<strong>金泽 → 白川乡，1 小时 15 分钟，2026 年 12 月 1 日起成人 ¥2,900。</strong>根据浓飞巴士票价表 11 月 30 日前 ¥2,800，从金泽站西口出发。全车指定席，一个月前开放订座，北陆铁道说明上车前必须预订，从金泽出发没有无需预约即可乘坐的替代班次。
</span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
<strong>白川乡 → 高山，约 50 分钟，2026 年 12 月 1 日起成人 ¥2,900。</strong>浓飞巴士白川乡线，11 月 30 日前 ¥2,800。时刻表上部分班次标注需预约，其余不设指定席，所以有现场座位，但数量有限，而且白川乡没有火车站，没有电车替代。
</span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
<strong>高山 → 京都，约大半天。</strong>高山本线特急到名古屋，再坐东海道新干线。Hikari 可用周游券、Nozomi 不行，以东京至京都为例，分别需要 2 小时 45 分钟和 2 小时 15 分钟，<Link href="/zh-cn/guides/transport/tokyo-to-kyoto">东京到京都攻略</Link>有计算。
</span>
            </li>
            <li>
              <span className={styles.proIcon}>▸</span>
              <span>
<strong>京都 → 大阪，约 30 分钟。</strong>JR 新快速或阪急线。这是整趟行程中唯一不用提前规划的一段交通。
</span>
            </li>
          </ul>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
周游券方面，全国版 JR Pass 需要足够多的长途区段才划算，这条路线只有两段，所以请实际计算，不要凭感觉。<strong>北陆拱形周游券</strong>才符合这趟旅行的路线：连续七天覆盖东京到敦贺的北陆新干线和关西地区，特意不包含东海道新干线；但要 ¥35,000，直走用单程票约 ¥22,800，需加往返路段才划算。两种周游券均不适用于前往白川乡的民营巴士。<Link href="/guides/transport/jr-pass-guide" hrefLang="en">JR Pass 攻略（英文）</Link>有按自己路段计算的工具，<Link href="/guides/transport/shinkansen-guide" hrefLang="en">新干线攻略（英文）</Link>说明座位等级和预订。
</p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={klookFor(hokurikuArchPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
查看北陆拱形周游券 →
</KlookLink>
            <KlookLink href={klookFor(jrPassWholeJapanCurrent.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
查看 JAPAN RAIL PASS →
</KlookLink>
            <KlookLink href={klookFor(shinkansenTokyoKanazawa.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
东京 → 金泽车票 →
</KlookLink>
          </div>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
天气
</span>
          <h2 className={styles.sectionTitle}>
日本 12 月、1 月、2 月有多冷？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
在本州穿大衣就能应对寒冷天气，北海道的冬季则要冷得多；1 月到处都是最冷的月份，2 月气温略有回升，而不是更冷。下面是日本气象厅 1991–2020 年气候平年值：先列月均温，穿衣需求差异较大的地点，在括号内列出平均最高气温和最低气温。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["城市", "12 月", "1 月", "2 月"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tempRows.map((row) => (
                    <tr key={row.city}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.city}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.dec}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.jan}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.feb}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
月平均气温，括号内为平均最高和最低，出自日本气象厅 1991–2020 年东京、京都、大阪和札幌平年值，核查日期：{CHECKED}。同一表中札幌月降雪为 12 月 113 厘米、1 月 137 厘米、2 月 116 厘米。这些数据无法反映两件事：本州日本海侧的金泽、高山、白川乡实际积雪量远超过只看气温时的印象；这条行程的户外活动大多安排在天黑后，更接近最低而非平均。
</p>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
雪
</span>
          <h2 className={styles.sectionTitle}>
在日本哪里看得到雪？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
通常不是东京、京都或大阪，这三座太平洋侧城市下雪会上新闻，而不是每年冬天的常态。雪在山区和日本海侧，真正该问的不是哪里积雪最深，而是哪种赏雪方式适合你的实际行程。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "交通方式", "雪季", "适合谁"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {snowRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.getting}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.season}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.forWhom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
唯一无需额外住一晚的是汤泽这边，所以放在这份计划的第 3 天。要滑雪而不只是看的话，最该先订的是滑雪装备租赁，而不是缆车票，出发前也请确定保险，雪道内和雪道外在条款中完全不同，<Link href="/zh-cn/guides/money/japan-ski-travel-insurance">滑雪旅行保险比较</Link>有说明。如果雪是旅行的全部，请跳过城市，看<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪攻略</Link>，内容覆盖接送、滑雪课程（双板和单板）和四大区域，根据 Niseko United 票价表 2026 年 12 月 24 日到 2027 年 2 月 28 日成人 All Mountain 一日票 ¥13,500。
</p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={klookFor(galaNaebaSkiDayTripTokyo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
GALA 汤泽／苗场包车 →
</KlookLink>
            <KlookLink href={klookFor(hakubaHapponeBusLiftRental.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
白马巴士加缆车票加租赁 →
</KlookLink>
            <KlookLink href={klookFor(nisekoSkiSnowboardRental.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
二世谷滑雪装备租赁 →
</KlookLink>
          </div>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
预订
</span>
          <h2 className={styles.sectionTitle}>
冬季行程要提前预订吗？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
这条路线中有一项活动不只是“建议预订”，而是“不预订就去不了”。白川乡亮灯一年四个晚上，完全提前预约，协会公告明确说当天不售入场券；五种参加方式哪些还能订，请看<Link href="/zh-cn/guides/attractions/shirakawago-winter-light-up">白川乡点灯 2027 日期与预约</Link>。清单上的其他项目，只是提前预订的必要程度不同。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["项目", "时间", "主办方实际要求", "出处"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {datedRows.map((row) => (
                    <tr key={row.event}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.event}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.rule}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
亮灯日期和当天不售票规定出自白川乡观光协会第 41 届公告，亮灯巴士出自浓飞巴士页面；雪祭日期和会场出自札幌雪祭第 77 届公告；小樽日期出自小樽观光协会和北海道官方旅游网站，该网站也列出支笏湖活动；滑雪日期出自 Niseko United、GALA 汤泽和 Hakuba Valley；teamLab 数字出自 teamLab 展览页面。均于 {REREAD} 核查。所有日期均以主办方公布为准，未作任何推测，如果旅行在这些时段之外，请视为该行不适用，而不是大致适用。
</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
从零开始的实际预订顺序：日期合适的话先订亮灯之夜，再订酒店、Kagayaki 座位、金泽巴士、滑雪租赁、两周前的 SHIBUYA SKY，其他在最后两周处理。
</p>
          <div className={styles.pickCtaRow}>
            <KlookLink
              href={klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.pickCta}
            >
白川乡亮灯一日 →
</KlookLink>
            <KlookLink
              href={klookFor(shirakawagoTakayamaKanazawaDayTour.url, LOCALE)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.pickCta}
            >
金泽出发白川乡一日 →
</KlookLink>
            <KlookLink
              href={klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE)}
              target="_blank"
              rel="sponsored nofollow noopener"
              className={styles.pickCta}
            >
teamLab 植物园大阪 →
</KlookLink>
          </div>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
另一条冬季路线
</span>
          <h2 className={styles.sectionTitle}>
为了雪祭改去北海道会更好吗？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
如果在 2 月上半月出行，请认真考虑。<strong>第 77 届札幌雪祭于 2027 年 2 月 4 到 11 日举行</strong>，有三个会场：大通西 1 到西 11 丁目、薄野站前通南 4 到南 6 条和 Tsudome 会场，全部免费入场，和白川乡亮灯正好相反。雪祭需要的是酒店和机票，都是几个月前就满。<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours">札幌雪祭攻略</Link>有完整的会场和行程。这个版本保留东京行程，将北陆段换成北海道。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["天数", "改做什么"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hokkaidoRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.leg}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
雪祭日期和会场范围出自札幌雪祭执行委员会第 77 届公告，核查日期：{REREAD}；同一公告新增 2027 年 2 月 12 到 14 日的札幌 Snow Sports Park 为相关活动。札幌 2 月平均最高 0.4°C 和 1 月降雪平年值 137 厘米是上面的气象厅数字。有一点要说明：往北海道的铁路很长，大多数游客会选择乘坐飞机，JR 东日本南北海道周游券只有本来就会常坐 JR 东日本时才值得。
</p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
第 8 天的一日游，小樽雪灯之路在 2027 年 2 月 6 到 13 日，所以雪祭旅行可以两者都看；<Link href="/guides/attractions/otaru-day-trip-from-sapporo" hrefLang="en">札幌出发小樽一日游攻略（英文）</Link>有电车和运河小镇的介绍。如果想把整趟旅行都给北海道，<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary">北海道 7 日游</Link>则是全程在北海道游览的一周。
</p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={klookFor(newChitoseSapporoSharedTransfer.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
新千岁 → 札幌接送 →
</KlookLink>
            <KlookLink href={klookFor(sapporoSnowParkHalfDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
札幌雪上乐园半日 →
</KlookLink>
            <KlookLink href={klookFor(jrEastSouthHokkaidoPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
JR 东日本南北海道周游券 →
</KlookLink>
            <KlookLink href={klookFor(nisekoResortShuttleBus.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
二世谷机场接驳 →
</KlookLink>
            <KlookLink href={klookFor(rusutsuResortShuttleBus.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
留寿都机场接驳 →
</KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>北海道天数</span>
          <h2 className={styles.sectionTitle}>北海道冬天几天够？</h2>
          <p className={styles.bodyText}>
<strong>只玩北海道的话 7 天：札幌、小樽、旭山动物园和富良野、美瑛，按<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary">北海道 7 日游</Link>的逐日路线；要滑雪的话，上表北海道版给二世谷或留寿都留 3 天（第 9–11 天）。</strong>
2 月上旬去，札幌雪祭（2027 年 2 月 4–11 日）和小樽雪灯之路（2 月 6–13 日）可以排在同一周；滑雪为主的旅行，接送、教练课和四个雪场怎么选见<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪攻略</Link>。
</p>
        </section>

                <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>
行李
</span>
          <h2 className={styles.sectionTitle}>
冬天去日本要带什么？
</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
需要的衣物比你想象的少，关键是多层叠穿，而不是一件厚衣服。原因不是户外气温，而是室内：这份行程的电车、商店和餐厅暖气都很足，一件脱不下来的厚衣服，不如三件可以随时增减的薄衣服。
</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["项目", "为什么这条路线需要"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {packRows.map((row) => (
                    <tr key={row.item}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.item}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <p className={styles.bodyText}>
          大阪那一天如果安排日本环球影城，先看<Link href="/zh-cn/guides/attractions/usj-tickets-express-pass">日本环球影城快速通关攻略</Link>；东京的日落时段，则看<Link href="/zh-cn/guides/attractions/shibuya-sky-tickets">涩谷SKY门票攻略</Link>，两周前开售、日落时段最先售罄。
        </p>

        <EsimCtaBottom />

                <FaqList items={faqItems} />

                <KlookTourPicks
          heading={"如果加上北海道的冬季一日游"}
          intro={"四个札幌出发的冬季行程，适合安排在这趟旅行的 2 月版行程中。这些都是季节性产品，并非全年销售，建议提前查看，不要等到当天。"}
          tours={[withKlookLocale(otaruSnowParkDayTour, LOCALE, { title: "小樽、白色恋人公园与雪上乐园一日游", desc: "结合小樽运河、蒸汽时钟、白色恋人公园和玩雪的北海道一日游" }), withKlookLocale(asahiyamaBieiHighlightsTour, LOCALE, { title: "札幌出发旭山动物园、美瑛青池与精灵露台一日游", desc: "从札幌前往旭山动物园、美瑛青池和精灵露台的一日巴士，有多条路线，冬季可加购雪地摩托" }), withKlookLocale(lakeShikotsuIceFestivalHalfDayTour, LOCALE, { title: "札幌出发支笏湖冰涛祭半日游", desc: "冬季限定的支笏湖冰涛祭，从札幌出发的导览半日，是北海道地区另一项 2 月活动" }), withKlookLocale(sapporoSnowParkHalfDayTour, LOCALE, { title: "Wonderland Sapporo 雪上乐园半日游", desc: "市郊雪上乐园半日，含酒店接送和成吉思汗烤肉，是专为不自带雪具的游客设计的行程" })]}
        />

                <Related items={[{ href: "/guides/attractions/okinawa-day-tours", title: "那霸出发冲绳一日游：北部与南部比较（2026） （英文）" }, { href: "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour", title: "东京出发雪猴行程：地狱谷野猿公苑攻略（2027）" }, { href: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "东京出发 GALA 汤泽滑雪一日游：71 分钟，缆车 ¥8,000 （英文）" }, { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪（2027）：接送、教练课与四大区域" }, { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 日游：每日路线" }, { href: "/guides/attractions/otaru-day-trip-from-sapporo", title: "札幌出发小樽一日游（2027）：¥800，JR 33 分钟 （英文）" }, { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "札幌雪祭（2027）：2/4–11 三会场免费，该订什么" }, { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程（2026）：逐日安排 （英文）" }, { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：逐日安排 （英文）" }, { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山与白川乡行程（2027）：该从哪里出发 （英文）" }, { href: "/guides/attractions/tokyo-illumination-tours", title: "东京灯饰 2026-27：日期、时间与免费景点 （英文）" }, { href: "/guides/transport/tokyo-to-kanazawa", title: "东京到金泽（2026）：Kagayaki 时刻、座位与周游券 （英文）" }, { href: "/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：价格、是否划算与购买方式 （英文）" }, { href: "/zh-cn/guides/money/japan-ski-travel-insurance", title: "滑雪旅行保险比较：雪道外、救援费用与保障范围" }, { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿攻略（2026）：按路线和机场比较 （英文）" }, { href: "/guides/attractions/teamlab-botanical-garden-osaka-tickets", title: "teamLab 植物园大阪门票：价格与时间 （英文）" }, { href: "/zh-cn/guides/attractions", title: "更多日本景点 →" }]} />

                <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>
先确定日期固定的项目
</h2>
            <p className={styles.ctaBannerDesc}>
白川乡亮灯只有 2027 年 1 月的四个晚上，现场不出售门票；金泽巴士没预约上不了车；Kagayaki 没有自由席。这份行程中的其他项目都可以稍后再预订。
</p>
            <div className={styles.pickCtaRow}>
              <KlookLink
                href={klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE)}
                target="_blank"
                rel="sponsored nofollow noopener"
                className={styles.ctaBannerBtn}
              >
查看白川乡亮灯一日 →
</KlookLink>
              <KlookLink href={klookFor(hokurikuArchPass.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
查看北陆拱形周游券 →
</KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
