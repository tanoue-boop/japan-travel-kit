import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookLink from "../../../../components/KlookLink";
import CityGuideIndex from "../../../../components/CityGuideIndex";
import GygCompare from "../../../../components/GygCompare";
import {
  tokyoSightseeingBusTour,
  tokyoSubwayTicket,
  skytreeTicket,
  fujiHakoneDayTour,
  klookEsim,
  klookPassGreaterTokyo,
  hanedaLimousineBus,
  naritaLimousineBus,
  shibuyaAnnexGoKartTour,
  shinjukuNightFoodWalkingTour,
  tokyoDisneyOneDayPassport,
  tokyoJoypolisPassport,
  tokyoStayAreas,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { gygTokyo, gygTokyoEntryTickets } from "../../../../lib/gyg-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { PRICES, TOKYO_GUIDE_PRICES } from "../../../../lib/attraction-prices";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Mirrors the English page (pages/guides/attractions/things-to-do-tokyo.tsx) as of
// 2026-11-07, section for section and block for block; no figures added beyond it.

const ROUTE = "/zh-cn/guides/attractions/things-to-do-tokyo";
// Queries 东京必去景点 / 东京景点门票 (Nov 17 C01). One string for <title>, og, twitter and the headline.
// Nov 27 C02: 6.1位·CTR 0% — a count in the title; 11 = the rows of the price table below.
const TITLE = "东京必去景点 2026：11个景点门票价格与预约清单";
const DESC =
  "东京必去景点11个门票价格一览：迪士尼成人 ¥8,900 起、teamLab Planets ¥3,800 起须先订，都厅观景台免费，按钮直达 Klook。";
// Re-read on the official sites on this date: Disney ¥8,900~, teamLab Planets ¥3,800~, Tocho deck free at 202 m.
// Dec 3 R06: re-read again with the English page (free vs paid table, the three 2026 openings).
const RECHECKED_ISO = "2026-12-03";

const label = (iso: string) => dateLabel(iso, "zh-cn");
// All figures come from lib/attraction-prices.ts, as on the English page.
const SKY = PRICES.shibuyaSky;
const [SKY_ONLINE_DAY, SKY_ONLINE_LATE] = SKY.adult.split(" / ");
const [SKY_DOOR_DAY, SKY_DOOR_LATE] = (SKY.atDoor ?? "").split(" / ");
const SKY_CHECKED = label(SKY.checked);
const SUBWAY_CHECKED = label(PRICES.tokyoSubwayTicket.checked);
const zhPrice = (value: string) => priceLabel(value, "zh-cn");

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const priceRows = [
  {
    name: "涩谷SKY",
    adult: `15 点前 ${SKY_ONLINE_DAY}、15 点起 ${SKY_ONLINE_LATE}（网上购票）`,
    book: "建议：日落场会售罄",
    sameDay: `可以，在 14 楼售票柜台购买：${SKY_DOOR_DAY}／${SKY_DOOR_LATE}`,
    change: "官网线上票：入场日前可免费取消",
    checked: SKY.checked,
    href: "/zh-cn/guides/attractions/shibuya-sky-tickets",
    klook: SKY.klook.url,
  },
  {
    name: "东京迪士尼（一日护照）",
    adult: `${zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}，按日期`,
    book: "必须",
    sameDay: "入口处不售票；只能通过官网或 App 购买，售完即止",
    change: "不可退款；可线上改期，按新日期票价",
    checked: TOKYO_GUIDE_PRICES.tokyoDisney.checked,
    href: "/zh-cn/guides/attractions/tokyo-disney-tickets",
    klook: tokyoDisneyOneDayPassport.url,
  },
  {
    name: "teamLab Planets",
    adult: `${zhPrice(PRICES.teamlabPlanets.adult)}，按日期`,
    book: "必须",
    sameDay: "现场不售票",
    change: "不可退款；最多改 3 次，入场前 2 小时截止",
    checked: PRICES.teamlabPlanets.checked,
    href: "/zh-cn/guides/attractions/teamlab-planets-tickets",
    klook: PRICES.teamlabPlanets.klook.url,
  },
  {
    name: "teamLab 无界",
    adult: `${zhPrice(PRICES.teamlabBorderless.adult)}，按日期`,
    book: "必须",
    sameDay: "尚有名额时现场可买，多 ¥200",
    change: "官方票：日期最多可改 3 次",
    checked: PRICES.teamlabBorderless.checked,
    href: "/zh-cn/guides/attractions/teamlab-borderless-tickets",
    klook: PRICES.teamlabBorderless.klook.url,
  },
  {
    name: "华纳兄弟哈利·波特影城",
    adult: PRICES.wbStudioTour.adult,
    book: "必须",
    sameDay: "现场设有售票处，但部分日期和时段的门票可能售罄",
    change: "不可退款；每次改日期或时段 ¥1,500",
    checked: PRICES.wbStudioTour.checked,
    href: PRICES.wbStudioTour.href,
    klook: PRICES.wbStudioTour.klook.url,
  },
  {
    name: "三丽鸥彩虹乐园（一日护照）",
    adult: PRICES.sanrioPuroland.adult,
    book: "必须：除了门票还要来园预约",
    sameDay: "售票窗口可买，但仍需来园预约",
    change: "没有预约而无法入园时不退款",
    checked: PRICES.sanrioPuroland.checked,
    href: PRICES.sanrioPuroland.href,
    klook: PRICES.sanrioPuroland.klook.url,
  },
  {
    name: "东京晴空塔（350 米）",
    adult: zhPrice(PRICES.tokyoSkytree.adult),
    book: "建议：比柜台便宜",
    sameDay: "有，柜台每张加收 ¥500",
    change: "官网购票：提前 31 天取消免费，之后取消收取 20%；不可改期",
    checked: PRICES.tokyoSkytree.checked,
    href: "/zh-cn/guides/attractions/tokyo-skytree-tickets",
    klook: PRICES.tokyoSkytree.klook.url,
  },
  {
    name: "东京塔（主观景台）",
    adult: PRICES.tokyoTower.adult,
    book: "不需要",
    sameDay: "有，同价",
    change: "票价页面未说明",
    checked: PRICES.tokyoTower.checked,
    href: PRICES.tokyoTower.href,
    klook: PRICES.tokyoTower.klook.url,
  },
  {
    name: "东京 Joypolis（Passport）",
    adult: TOKYO_GUIDE_PRICES.tokyoJoypolis.adult,
    book: "不需要",
    sameDay: "有，现场销售",
    change: "请看卖家的条款",
    checked: TOKYO_GUIDE_PRICES.tokyoJoypolis.checked,
    href: "/zh-cn/guides/attractions/tokyo-joypolis-tickets",
    klook: tokyoJoypolisPassport.url,
  },
  {
    name: "东京街头卡丁车",
    adult: `${TOKYO_GUIDE_PRICES.tokyoGoKart.adult}，按路线`,
    book: "建议，且出国前要备好国际驾照",
    sameDay: "运营方未说明",
    change: "7 天前可免费取消；文件不齐不退款",
    checked: TOKYO_GUIDE_PRICES.tokyoGoKart.checked,
    href: "/guides/attractions/tokyo-go-kart",
    klook: shibuyaAnnexGoKartTour.url,
  },
  {
    name: "东京都厅观景室",
    adult: zhPrice(PRICES.tochoDeck.adult),
    book: "不需要",
    sameDay: "没有票",
    change: "—",
    checked: PRICES.tochoDeck.checked,
    href: PRICES.tochoDeck.href,
    klook: null,
  },
];

// Free vs paid (Dec 3 R06), same rows and figures as the English page.
const freePaidRows = [
  { place: "浅草寺（浅草）", href: null, price: "免费", time: "本堂 6:00–17:00（10 月至 3 月 6:30 开门）", book: "不需要" },
  { place: "明治神宫（原宿）", href: null, price: "免费", time: "每天开放，日出到日落", book: "不需要" },
  { place: "涩谷十字路口", href: null, price: "免费", time: "公共道路，随时可去", book: "不需要" },
  { place: "东京都厅观景室（202 米）", href: null, price: "免费", time: "南观景室 9:30–22:00、北观景室 9:30–17:30；可能要排队 20–30 分钟", book: "不需要" },
  { place: "皇居东御苑", href: null, price: "免费", time: "11 月至 2 月 9:00–16:00；周一、周五闭园", book: "不需要" },
  { place: "东京塔（主观景台）", href: null, price: PRICES.tokyoTower.adult, time: "9:00–23:00", book: "不需要" },
  { place: "东京晴空塔（350 米）", href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", price: `${zhPrice(PRICES.tokyoSkytree.adult)}，按日期`, time: "约 1 小时", book: "建议：柜台每张贵 ¥500" },
  { place: "涩谷SKY", href: "/zh-cn/guides/attractions/shibuya-sky-tickets", price: `15:00 前 ${SKY_ONLINE_DAY}、15:00 起 ${SKY_ONLINE_LATE}（网上）`, time: "约 90 分钟", book: "看日落建议先订；网上票提前两周开卖" },
  { place: "teamLab 无界", href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", price: `${zhPrice(PRICES.teamlabBorderless.adult)}，按日期`, time: "约 1.5–2 小时", book: "建议：现场购票贵 ¥200" },
  { place: "teamLab Planets", href: "/zh-cn/guides/attractions/teamlab-planets-tickets", price: `${zhPrice(PRICES.teamlabPlanets.adult)}，按日期`, time: "约 1.5 小时", book: "必须：现场不售票" },
  { place: "东京迪士尼乐园或迪士尼海洋（一日护照）", href: "/zh-cn/guides/attractions/tokyo-disney-tickets", price: `${zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}，按日期`, time: "一整天", book: "必须：门口不售票" },
];
const FREE_COUNT = freePaidRows.filter((r) => r.price === "免费").length;

/** 2026 openings whose date the operator itself published (same three as the English page). */
const newRows = [
  { place: "PokéPark KANTO（宝可梦首个户外常设设施）", opened: "2026 年 2 月 5 日", where: "读卖乐园（Yomiuriland）园内，东京稻城市", ticket: "指定日期票，在官方网上售票处以抽选或先到先得方式购买" },
  { place: "MoN Takanawa: The Museum of Narratives", opened: "2026 年 3 月 28 日", where: "高轮 Gateway City，与高轮 Gateway 站相连", ticket: "按项目定价；开馆 10:00–21:00，12 月 8 日与 12 月 28 日至 1 月 1 日休馆" },
  { place: "江户东京博物馆（整修后重新开馆）", opened: "2026 年 3 月 31 日", where: "两国（墨田区）", ticket: "常设展成人 ¥800，无需预约" },
];

// Same-day bookings under the ticket table: 6.5% Tokyo day tour, 5% Subway Ticket, 20% Klook eSIM.
const sameDayBookings = [
  withKlookLocale(tokyoSightseeingBusTour, "zh-cn", {
    title: "东京市区观光巴士一日游",
    desc: "附多语种语音导览，一趟走完皇居庭园、浅草与东京晴空塔",
  }),
  withKlookLocale(tokyoSubwayTicket, "zh-cn", {
    title: "东京地铁通票（24／48／72 小时）",
    desc: "东京 Metro 与都营地铁全线不限次乘坐，往返各景点之间",
  }),
  withKlookLocale({ title: "Klook 日本 eSIM", desc: "落地后即可上网，查地图、查电车时间、用手机买票都需要", url: klookEsim.url }, "zh-cn"),
];

const bookingRows = [
  { thing: "东京迪士尼乐园／迪士尼海洋", when: "提前数周", why: "指定日期票，门口完全不卖票" },
  { thing: "teamLab Planets／无界", when: "提前数天到数周", why: "30 分钟指定时段，会售罄" },
  { thing: "涩谷SKY", when: "日落场请提前数天", why: "日落时段最先售罄，其他时段相对容易预订" },
  { thing: "华纳兄弟哈利·波特影城", when: "提前数周", why: "需按预约时段入场，不可重复入场，参观约需四小时" },
  { thing: "大相扑赛事", when: "开售当天", why: "东京只有 1 月、5 月与 9 月有" },
  { thing: "卡丁车", when: "出国前", why: "需要提前办理的不是门票预订，而是国际驾照" },
  { thing: "东京晴空塔、东京塔", when: "当天就可以", why: "网上预订能省一些钱；通常不用担心名额不足" },
  { thing: "东京都厅免费观景台、神社、街区", when: "直接去", why: "无需预约门票" },
];

// The five question H2s, in page order; FAQPage carries the same five (Dec 3 R06).
const faqItems: FaqItem[] = [
  {
    q: "第一次去东京，必去景点有哪些？",
    a: `5 个：浅草寺、涩谷十字路口与其上方的涩谷SKY、明治神宫、东京晴空塔（或东京塔），以及 teamLab Planets。浅草寺、明治神宫和十字路口免费；成人票东京塔 ${PRICES.tokyoTower.adult}、晴空塔 ${zhPrice(PRICES.tokyoSkytree.adult)}、涩谷SKY 15:00 前网上 ${SKY_ONLINE_DAY}、teamLab Planets ${zhPrice(PRICES.teamlabPlanets.adult)}（官方票价，${RECHECKED_ISO} 核查）。`,
  },
  {
    q: "东京哪些景点免费？",
    a: "浅草寺、明治神宫、涩谷十字路口、皇居东御苑，以及东京都厅 202 米高的观景室，都不收门票。明治神宫每天日出到日落开放；皇居东御苑周一、周五闭园；都厅南观景室开放到 22:00。",
  },
  {
    q: "东京哪些景点要提前预订？",
    a: "东京迪士尼（指定日期票、门口不售票）、teamLab Planets（现场不售票）、华纳兄弟哈利·波特影城，以及除了门票还要入园预约的三丽鸥彩虹乐园。涩谷SKY 只有日落时段需要先订，网上票提前两周开卖。晴空塔、东京塔、神社与免费的都厅观景室都可以当天决定。",
  },
  {
    q: "东京要玩几天？",
    a: "三天可以走完 5 个必去景点，再加一天迪士尼或 teamLab 这类要买票的行程；五天还能排两趟出城一日游，比如镰仓和箱根或富士山。只有一天的话，就只走城市的一边：浅草与晴空塔，或涩谷与原宿。",
  },
  {
    q: "2026 年东京有哪些新景点？",
    a: "PokéPark KANTO 于 2026 年 2 月 5 日在读卖乐园内开业，MoN Takanawa: The Museum of Narratives 于 2026 年 3 月 28 日在高轮 Gateway City 开馆，两国的江户东京博物馆整修后于 2026 年 3 月 31 日重新开馆，常设展成人 ¥800。日期均来自各运营方的官方公告。",
  },
];

const tours = [
  withKlookLocale(tokyoSubwayTicket, "zh-cn", {
    title: "东京地铁通票（24／48／72 小时）",
    desc: "东京 Metro 与都营地铁全线不限次乘坐，抵达后领取，无需现场排队购票",
  }),
  withKlookLocale(skytreeTicket, "zh-cn", {
    title: "东京晴空塔门票",
    desc: "350 米天望甲板的指定时段门票，同一个商品页也能加购 450 米观景台套票",
  }),
  withKlookLocale(tokyoSightseeingBusTour, "zh-cn", {
    title: "东京市区观光巴士一日游",
    desc: "附多语种语音导览，一趟走完皇居庭园、浅草与东京晴空塔",
  }),
  withKlookLocale(fujiHakoneDayTour, "zh-cn", {
    title: "富士山＋箱根一日游",
    desc: "富士山五合目，加上箱根火山地带与芦之湖，从东京出发一天走完",
  }),
  withKlookLocale(shinjukuNightFoodWalkingTour, "zh-cn", {
    title: "新宿夜间美食导览",
    desc: "3 小时拼团徒步游，走回忆横丁、歌舞伎町与黄金街",
  }),
  withKlookLocale(
    { title: "新宿酒店", desc: "位于山手线沿线，也是中央线、小田急线和京王线的起点", url: tokyoStayAreas[0].url },
    "zh-cn",
  ),
  withKlookLocale(
    { title: "东京站／丸之内酒店", desc: "山手线车站，也是新干线起点，最适合经常参加一日游的游客", url: tokyoStayAreas[1].url },
    "zh-cn",
  ),
  withKlookLocale(naritaLimousineBus, "zh-cn", {
    title: "成田机场－东京利木津巴士",
    desc: "往返成田三座航站楼与东京的酒店、车站，扫描二维码乘车",
  }),
  withKlookLocale(hanedaLimousineBus, "zh-cn", {
    title: "羽田机场－东京利木津巴士",
    desc: "从羽田三座航站楼出发，目的地包括新宿、池袋与迪士尼度假区",
  }),
  withKlookLocale(klookPassGreaterTokyo, "zh-cn", {
    title: "Klook Pass Greater Tokyo",
    desc: "Klook 的多景点通票，可从清单选 2 到 7 个景点；确定三四个收费景点后再比较价格",
  }),
  withKlookLocale({ title: "Klook 日本 eSIM", desc: "落地后即可上网，还能和门票一起结算", url: klookEsim.url }, "zh-cn"),
];

const trail: Crumb[] = [
  { href: "/zh-cn/guides/attractions", label: "日本景点门票" },
  { label: "东京必去景点" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function CnThingsToDoTokyoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, "zh-cn");

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        {/* Visible FAQ keeps every question; JSON-LD carries the five that match search queries. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG["zh-cn"],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            东京必去景点 2026： <br />11个景点门票价格与预约清单
          </h1>
          <p className={styles.heroSubtitle}>
            东京热门景点的官方门票价格、哪些要先订、哪些免费，
            以及哪些行程可以当天吃早餐时再决定。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${updatedLabel}`, "附核查日期的官方票价", "按紧迫性排序"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <EsimCtaTop />

        {/* Intro */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>概要</span>
          <h2 className={styles.sectionTitle}>第一次去东京，必去景点有哪些？</h2>
          <p className={styles.bodyText}>
            第一次去东京的 5 个必去景点是浅草寺、涩谷十字路口与其上方的涩谷SKY、明治神宫、东京晴空塔（或东京塔），以及 teamLab Planets。
            下方免费与收费对照表中有 {FREE_COUNT} 处免费——浅草寺、明治神宫、涩谷十字路口、202 米高的东京都厅观景室和皇居东御苑。
            收费景点的成人票从东京塔 {PRICES.tokyoTower.adult}、晴空塔 {zhPrice(PRICES.tokyoSkytree.adult)}，到涩谷SKY {SKY_ONLINE_DAY}、teamLab Planets {zhPrice(PRICES.teamlabPlanets.adult)} 和东京迪士尼 {zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}（官方票价，{RECHECKED_ISO} 核查）。
          </p>
          <ol className={styles.bodyList}>
            <li><strong>浅草寺（浅草）</strong>——东京最古老的寺院，免费；本堂 6:00 开门（10 月至 3 月 6:30）。同一侧还有<Link href="/zh-cn/guides/attractions/tokyo-skytree-tickets" style={linkStyle}>东京晴空塔</Link>。</li>
            <li><strong>涩谷十字路口与涩谷SKY</strong>——路口免费；上方的露天屋顶网上购票 15:00 前 {SKY_ONLINE_DAY}、15:00 起 {SKY_ONLINE_LATE}（<Link href="/zh-cn/guides/attractions/shibuya-sky-tickets" style={linkStyle}>涩谷SKY 门票攻略</Link>）。</li>
            <li><strong>明治神宫（原宿）</strong>——森林中的神社，免费，每天日出到日落开放。</li>
            <li><strong>东京晴空塔或东京塔</strong>——晴空塔 350 米 {zhPrice(PRICES.tokyoSkytree.adult)}；东京塔 {PRICES.tokyoTower.adult}，不用预约。</li>
            <li><strong>teamLab Planets（丰洲）</strong>——{zhPrice(PRICES.teamlabPlanets.adult)}，只能按时段入场，现场不售票（<Link href="/zh-cn/guides/attractions/teamlab-tokyo-tickets" style={linkStyle}>Planets 与无界对比</Link>）。</li>
          </ol>
          <p className={styles.bodyText}>
            华纳兄弟哈利·波特影城（{PRICES.wbStudioTour.adult}）与三丽鸥彩虹乐园是另外两个大型售票景点，都要提前预订。下方门票价格表列出 11 个景点的成人票价与核查日期。
          </p>
          <p className={styles.bodyText}>
            这一页只谈东京。京都、大阪与儿童票价请看{" "}
            <Link href="/zh-cn/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              日本景点门票价格总表
            </Link>
            ；想细看各观景台的差别，请看{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-observation-decks" style={linkStyle}>东京观景台对比</Link>。
          </p>
        </section>

        {/* Free vs paid (Dec 3 R06) */}
        <section className={styles.comparisonSection} id="free-vs-paid">
          <span className={styles.sectionLabel}>免费与收费</span>
          <h2 className={styles.sectionTitle}>东京哪些景点免费？</h2>
          <p className={styles.bodyText}>
            东京的热门景点里有 {FREE_COUNT} 处免费：浅草寺、明治神宫、涩谷十字路口、东京都厅观景室和皇居东御苑。
            收费景点从东京塔 {PRICES.tokyoTower.adult} 起，而且只有 teamLab Planets 和东京迪士尼不能在现场买票。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "成人票价", "开放时间或建议停留", "要先订吗"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>结论</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      <strong>{FREE_COUNT} 处免费</strong>；收费从 {PRICES.tokyoTower.adult} 到 {zhPrice(TOKYO_GUIDE_PRICES.tokyoDisney.adult)}
                    </td>
                    <td style={{ fontSize: "0.88rem" }}>观景台或 teamLab 约 1–2 小时</td>
                    <td style={{ fontSize: "0.88rem" }}>
                      <strong>必须先订的只有 teamLab Planets 和迪士尼</strong>；看日落的涩谷SKY 建议先订
                    </td>
                  </tr>
                  {freePaidRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>
                        {row.href ? <Link href={row.href} style={linkStyle}>{row.place}</Link> : row.place}
                      </td>
                      <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}。官方来源：{" "}
            <a href="https://www.senso-ji.jp/guide/guide02.html" target="_blank" rel="noopener noreferrer">senso-ji.jp</a>、
            <a href="https://www.meijijingu.or.jp/en/visit/" target="_blank" rel="noopener noreferrer">meijijingu.or.jp</a>、
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" target="_blank" rel="noopener noreferrer">metro.tokyo.lg.jp</a>、
            <a href="https://www.kunaicho.go.jp/en/visit/event/higashigyoen/index.html" target="_blank" rel="noopener noreferrer">kunaicho.go.jp</a>、
            <a href="https://www.tokyotower.co.jp/fee/" target="_blank" rel="noopener noreferrer">tokyotower.co.jp/fee</a>、
            <a href="https://en.tokyo-skytree.jp/ticket/" target="_blank" rel="noopener noreferrer">en.tokyo-skytree.jp/ticket</a>、
            <a href="https://www.shibuya-scramble-square.com/sky/ticket/" target="_blank" rel="noopener noreferrer">shibuya-scramble-square.com/sky/ticket</a>、
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>、
            <a href="https://www.teamlab.art/e/planets/" target="_blank" rel="noopener noreferrer">teamlab.art/e/planets</a>、
            <a href="https://www.tokyodisneyresort.jp/en/ticket/index.html" target="_blank" rel="noopener noreferrer">tokyodisneyresort.jp/en/ticket</a>。
            晴空塔、teamLab 与迪士尼的成人票按日期定价，官方公布的是最低价。Planets 的停留时间是规划用的参考值；东京塔与都厅没有公布停留时间，所以列的是开放时间。
            冬天还有一些免费的<Link href="/guides/attractions/tokyo-illumination-tours" style={linkStyle}>东京灯饰（英文）</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(SKY.klook.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看涩谷SKY →
            </KlookLink>
            <KlookLink href={klookFor(PRICES.teamlabPlanets.klook.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看 teamLab Planets →
            </KlookLink>
            <KlookLink href={klookFor(tokyoDisneyOneDayPassport.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京迪士尼 →
            </KlookLink>
            <KlookLink href={klookFor(PRICES.tokyoSkytree.klook.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京晴空塔 →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="和东京门票一起当天订好"
          intro="有导游的东京一日游、往返各景点的地铁通票，以及手机上网服务。Klook 的价格按日期变动，请打开商品页查看你那天的价格。"
          tours={sameDayBookings}
        />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>门票价格</span>
          <h2 className={styles.sectionTitle}>东京景点门票多少钱？</h2>
          <p className={styles.bodyText}>
            成人票方面，观景台或 teamLab 美术馆的票价为 ¥1,500 起至 ¥3,800 起，主题乐园或影城从 ¥3,900 到 ¥8,900 起。
            有几处票价按日期变动，所以“起”指的是官方公布的最低价。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景点", "成人票价", "要先订吗", "当日票", "取消或改期", "核查日期", "详情"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>结论</td>
                    <td colSpan={6} style={{ fontSize: "0.88rem" }}>
                      <strong>必须先订：</strong>东京迪士尼（成人 ¥8,900 起）、teamLab 两馆（Planets 成人 ¥3,800 起）、华纳兄弟影城、三丽鸥彩虹乐园；
                      <strong>当天可买：</strong>晴空塔、东京塔、Joypolis；<strong>免费：</strong>东京都厅观景室。
                    </td>
                  </tr>
                  {priceRows.map((row) => (
                    <tr key={row.name}>
                      <td className={styles.tdProvider}>{row.name}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.book}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.sameDay}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
                      <td style={{ fontSize: "0.88rem" }}>{label(row.checked)}</td>
                      <td style={{ fontSize: "0.88rem" }}>
                        <Link href={row.href} style={linkStyle}>攻略</Link>
                        {row.klook && (
                          <>
                            {" · "}
                            <KlookLink href={klookFor(row.klook, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" style={linkStyle}>
                              Klook
                            </KlookLink>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <strong>最后核查：{RECHECKED_ISO}</strong>——东京迪士尼一日护照成人 ¥8,900 起（
            <a href="https://www.tokyodisneyresort.jp/ticket/index.html" target="_blank" rel="noopener">tokyodisneyresort.jp</a>）、
            teamLab Planets 成人 ¥3,800 起（
            <a href="https://teamlabplanets.dmm.com/en" target="_blank" rel="noopener">teamlabplanets.dmm.com</a>）、
            东京都厅观景室 202 米、免费（
            <a href="https://www.zaimu.metro.tokyo.lg.jp/tochousha/goannai/tenbou" target="_blank" rel="noopener">metro.tokyo.lg.jp</a>）。
            其他各行以表内的核查日期为准。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            以上是官方成人票价与条款，于核查日期读自运营方网站。Klook 有自己的价格与取消条款，请打开商品页查看你的日期。
            卡丁车价格是 Street Kart 官方价目表上的每人价格范围。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(PRICES.teamlabBorderless.klook.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看 teamLab 无界 →
            </KlookLink>
            <KlookLink href={klookFor(tokyoSightseeingBusTour.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京一日游 →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="值得提前订好的东京项目"
          intro="交通通票、一日游、夜间美食导览、住宿、机场接送、多景点通票和手机上网服务，再加上观景台门票与富士山大巴一日游。打开商品页查看你那天的实时价格。"
          tours={tours}
        />

        {/* Top picks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>必去清单</span>
          <h2 className={styles.sectionTitle}>东京还有哪些值得做的事？</h2>
          <p className={styles.bodyText}>
            东京必去的体验包括在观景台看日落、参观一家 teamLab 美术馆、花一天玩主题乐园，以及晚上去小店吃喝。
            再加上神社、庭园与一趟一日游，第一次去东京的行程就排满了。
          </p>
          <ul className={styles.bodyList}>
            <li><strong>高处的视野：</strong>日落时的<Link href="/zh-cn/guides/attractions/shibuya-sky-tickets" style={linkStyle}>涩谷SKY</Link>，或不必预订的<Link href="/guides/attractions/tokyo-tower-tickets" style={linkStyle}>东京塔（英文）</Link>。</li>
            <li><strong>数字艺术：</strong><Link href="/zh-cn/guides/attractions/teamlab-planets-tickets" style={linkStyle}>teamLab Planets</Link> 或 <Link href="/zh-cn/guides/attractions/teamlab-borderless-tickets" style={linkStyle}>teamLab 无界</Link>。</li>
            <li><strong>玩一整天的主题乐园：</strong><Link href="/zh-cn/guides/attractions/tokyo-disney-tickets" style={linkStyle}>东京迪士尼</Link>、<Link href="/zh-cn/guides/attractions/sanrio-puroland-tickets" style={linkStyle}>三丽鸥彩虹乐园</Link>或室内的<Link href="/zh-cn/guides/attractions/tokyo-joypolis-tickets" style={linkStyle}>东京JOYPOLIS门票</Link>（入场券 ¥1,700，通票 ¥6,000）。</li>
            <li><strong>夜晚：</strong>走回忆横丁与黄金街的<Link href="/guides/attractions/tokyo-night-food-tour" style={linkStyle}>夜间美食导览（英文）</Link>。</li>
            <li><strong>动手体验：</strong>持有合格驾照文件的话，可以参加<Link href="/guides/attractions/tokyo-go-kart" style={linkStyle}>东京卡丁车（英文）</Link>。</li>
          </ul>
        </section>

        {/* Booking urgency */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>先订还是现场去</span>
          <h2 className={styles.sectionTitle}>东京哪些景点要提前预订？</h2>
          <p className={styles.bodyText}>
            要提前订的是四样：东京迪士尼、teamLab Planets、华纳兄弟哈利·波特影城，以及三丽鸥彩虹乐园的入园预约——想看日落的话再加上涩谷SKY。
            晴空塔、东京塔和所有免费景点都可以当天再决定。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["景点", "何时订", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>结论</td>
                    <td style={{ fontSize: "0.88rem" }}><strong>出国前</strong>订好迪士尼、teamLab Planets 与影城</td>
                    <td style={{ fontSize: "0.88rem" }}>它们只卖指定日期或时段的票；其他景点现场有票，或根本不用买票</td>
                  </tr>
                  {bookingRows.map((row) => (
                    <tr key={row.thing}>
                      <td className={styles.tdProvider}>{row.thing}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            定好指定时段的门票之后，其余时间就是参加导览，或坐地铁去无需预约的景点。有导游的东京一日游和富士山＋箱根大巴，是最省规划时间的两项预订。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(tokyoSightseeingBusTour.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京一日游 →
            </KlookLink>
            <KlookLink href={klookFor(fujiHakoneDayTour.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看富士山＋箱根一日游 →
            </KlookLink>
            <KlookLink href={klookFor(tokyoSubwayTicket.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京地铁通票 →
            </KlookLink>
            <KlookLink href={klookFor(klookEsim.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 日本 eSIM →
            </KlookLink>
          </div>
        </section>

        {/* New in 2026 (Dec 3 R06): only openings whose date the operator published. */}
        <section className={styles.comparisonSection} id="new-in-tokyo-2026">
          <span className={styles.sectionLabel}>2026 年东京新景点</span>
          <h2 className={styles.sectionTitle}>2026 年东京有哪些新景点？</h2>
          <p className={styles.bodyText}>
            2026 年有 3 处新景点的开业日期由运营方正式公布：PokéPark KANTO（2 月 5 日）、MoN Takanawa（3 月 28 日），以及整修后重新开馆的江户东京博物馆（3 月 31 日）。
            PokéPark KANTO 以抽选或先到先得方式预售指定日期票；江户东京博物馆常设展成人 ¥800。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地点", "开业日期", "位置", "门票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider}>结论</td>
                    <td style={{ fontSize: "0.88rem" }}><strong>3 处</strong>，2026 年 2–3 月</td>
                    <td style={{ fontSize: "0.88rem" }}>稻城、高轮与两国</td>
                    <td style={{ fontSize: "0.88rem" }}>PokéPark KANTO 要先订；MoN 按项目定价，江户东京博物馆 ¥800</td>
                  </tr>
                  {newRows.map((row) => (
                    <tr key={row.place}>
                      <td className={styles.tdProvider}>{row.place}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.opened}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Last checked: {RECHECKED_ISO}。官方来源：{" "}
            <a href="https://yomiuriland.co.jp/news/wp-content/uploads/2026/02/release_260205pp.pdf" target="_blank" rel="noopener noreferrer">读卖乐园 2026 年 2 月 5 日新闻稿</a>与{" "}
            <a href="https://www.pokepark-kanto.co.jp/" target="_blank" rel="noopener noreferrer">pokepark-kanto.co.jp</a>；{" "}
            <a href="https://montakanawa.jp/wp-content/uploads/2026/03/260326_press_montakanawa_open.pdf" target="_blank" rel="noopener noreferrer">MoN Takanawa 开馆新闻稿</a>与{" "}
            <a href="https://montakanawa.jp/visit/" target="_blank" rel="noopener noreferrer">montakanawa.jp/visit</a>；{" "}
            <a href="https://www.edo-tokyo-museum.or.jp/en/news/" target="_blank" rel="noopener noreferrer">江户东京博物馆新闻</a>与{" "}
            <a href="https://www.edo-tokyo-museum.or.jp/en/information/guide/" target="_blank" rel="noopener noreferrer">参观指南</a>。
            PokéPark KANTO 位于读卖乐园游乐园内，乐园本身的门票请看{" "}
            <Link href="/guides/attractions/yomiuriland-tickets" style={linkStyle}>读卖乐园门票（英文）</Link>。
          </p>
        </section>

        {/* Subway ticket */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>东京地铁通票划算吗？</h2>
          <p className={styles.bodyText}>
            72 小时票通常划算，24 小时票则需要乘坐较多次地铁才划算。24 小时 {PRICES.tokyoSubwayTicket.adult}、48 小时 ¥1,500、
            72 小时 ¥2,000，最长的票平均每天约 ¥667；用 IC 卡每趟 ¥178 到 ¥324，乘坐约四次短途地铁就能值回票价。24 小时票则要五到六趟。
          </p>
          <p className={styles.bodyText}>
            它涵盖东京 Metro 与都营地铁，但不含 JR，所以山手线不能坐。完整的回本计算请看{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={linkStyle}>东京地铁通票攻略</Link>。
            票价与车费读自 tokyometro.jp，核查日期 {SUBWAY_CHECKED}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(tokyoSubwayTicket.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京地铁通票 →
            </KlookLink>
          </div>
        </section>

        {/* Days */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>规划</span>
          <h2 className={styles.sectionTitle}>东京要玩几天？</h2>
          <p className={styles.bodyText}>
            三天可以走完 5 个必去景点，再加一天迪士尼或 teamLab 这类要买票的行程；五天还能排两趟出城的一日游。先把指定时段的票排好，再用无需预约的行程填补空档。
            我们的{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>东京三天行程（英文）</Link>{" "}
            与{" "}
            <Link href="/guides/attractions/tokyo-5-day-itinerary" style={linkStyle}>东京五天行程（英文）</Link>{" "}
            排好了每一天；只有一天的话，{" "}
            <Link href="/guides/attractions/tokyo-1-day-itinerary" style={linkStyle}>东京一日行程（英文）</Link>{" "}
            只走城市的一边。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(tokyoSightseeingBusTour.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看东京一日游 →
            </KlookLink>
            <KlookLink href={klookFor(shinjukuNightFoodWalkingTour.url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看夜间美食导览 →
            </KlookLink>
            <KlookLink href={klookFor(tokyoStayAreas[0].url, "zh-cn")} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              在 Klook 看新宿酒店 →
            </KlookLink>
          </div>
        </section>

        {/* Views from above */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>高处的视野</span>
          <h2 className={styles.sectionTitle}>东京观景台选哪一个？</h2>
          <p className={styles.bodyText}>
            <strong>涩谷SKY</strong> 是涩谷十字路口上方的露天屋顶，也是唯一一个“入场时段比门票本身更重要”的观景台：
            成人网上预订 15 点前入场 {SKY_ONLINE_DAY}、15 点起 {SKY_ONLINE_LATE}；14 楼售票柜台则是 {SKY_DOOR_DAY} 与{" "}
            {SKY_DOOR_LATE}（官方票价，核查日期 {SKY_CHECKED}）。日落时间一定对应较晚的入场时段，而会售罄的正是这些时段。详见我们的{" "}
            <Link href="/zh-cn/guides/attractions/shibuya-sky-tickets" style={linkStyle}>涩谷SKY 门票攻略</Link>。{" "}
            想从更高处俯瞰东京，就选<strong>东京晴空塔</strong>，350 米天望甲板 {priceLabel(PRICES.tokyoSkytree.adult, "zh-cn")}——
            <Link href="/zh-cn/guides/attractions/tokyo-skytree-tickets" style={linkStyle}>我们的晴空塔门票攻略</Link>
            解释了为什么一开始就加购 450 米观景台，比到现场再加购便宜。
          </p>
          <p className={styles.bodyText}>
            在购买任何一处观景台的门票之前，先看看我们的{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-observation-decks" style={linkStyle}>东京观景台对比</Link>，
            它把四座观景台放在一起比较——包括新宿的东京都厅，那里 202 米高的观景室是免费的。
          </p>
        </section>

        {/* teamLab */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>数字艺术</span>
          <h2 className={styles.sectionTitle}>teamLab 美术馆订哪一家？</h2>
          <p className={styles.bodyText}>
            东京有两家 teamLab 数字艺术美术馆——丰洲的 Planets 与麻布台的无界——
            两家都提供可以走进作品内部的沉浸式体验，实行分时段入场，门票也很快售罄。我们的{" "}
            <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets" style={linkStyle}>teamLab 门票攻略</Link>{" "}
            对比了两家，说明哪一家更适合你的行程安排，以及怎么在售罄之前订到。
          </p>
        </section>

        {/* Theme parks */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>主题乐园</span>
          <h2 className={styles.sectionTitle}>东京迪士尼和华纳兄弟影城要订吗？</h2>
          <p className={styles.bodyText}>
            <strong>东京迪士尼</strong>（乐园与海洋）用的是指定日期票，提前数周就会售罄，而且门口完全不卖票——
            官网还可能拒绝境外信用卡。我们的{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-disney-tickets" style={linkStyle}>东京迪士尼门票攻略</Link>{" "}
            说明怎么买以及两座园区怎么选。如果你是哈利·波特迷，<strong>华纳兄弟哈利·波特影城东京</strong>
            是位于练马区的哈利·波特影城，指定时段、不可重复入场，要预留大约四小时——详情见我们的{" "}
            <Link href="/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets" style={linkStyle}>东京哈利波特影城门票攻略</Link>。
          </p>
        </section>

        {/* Experiences */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>体验</span>
          <h2 className={styles.sectionTitle}>东京有哪些值得订的体验？</h2>
          <p className={styles.bodyText}>
            动手体验类项目大多可以临近出发时再预订，只有一个例外。<strong>街头卡丁车</strong>让你穿着角色服装开上东京的公共道路，
            但它需要国际驾照，而国际驾照必须在出国前、在你自己的国家办理——我们的{" "}
            <Link href="/guides/attractions/tokyo-go-kart" style={linkStyle}>卡丁车攻略（英文）</Link>{" "}
            说明谁能办、谁不能办。想看日本的国技，我们的{" "}
            <Link href="/guides/attractions/sumo-tokyo-tickets" style={linkStyle}>东京相扑攻略（英文）</Link>{" "}
            对比了赛事门票（东京只在 1 月、5 月与 9 月有）与全年都有的晨间训练参观行程。
          </p>
          <p className={styles.bodyText}>
            比较安静的选择方面，浅草的{" "}
            <Link href="/guides/attractions/kimono-rental-japan" style={linkStyle}>和服租赁（英文）</Link>{" "}
            是要投入半天、有固定归还时间的行程，而不只是简单租一套和服；{" "}
            <Link href="/zh-cn/guides/attractions/tea-ceremony-japan" style={linkStyle}>东京茶道体验</Link>{" "}
            不到一小时，大多数面向游客的项目都用英文教学；而{" "}
            <Link href="/zh-cn/guides/attractions/samurai-ninja-experience-tokyo" style={linkStyle}>武士与忍者体验</Link>{" "}
            实际上，这个名称下包含三种差别很大的体验项目。
          </p>
        </section>

        {/* Food */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>美食</span>
          <h2 className={styles.sectionTitle}>东京美食导览值得订吗？</h2>
          <p className={styles.bodyText}>
            在东京，最好吃的美食往往藏在那些你自己不会主动走进去的小店里——回忆横丁只有六个座位的居酒屋吧台、
            黄金街的小酒吧。这才是参加{" "}
            <Link href="/guides/attractions/tokyo-food-tour" style={linkStyle}>美食导览（英文）</Link>{" "}
            的真正理由：不是食物本身（那你自己也找得到），而是那些店。如果你更想带点什么回家，{" "}
            <Link href="/guides/attractions/tokyo-cooking-class" style={linkStyle}>料理课（英文）</Link>{" "}
            用英文授课、大约两个小时，结束后你能自己再做一次那道菜。
          </p>
        </section>

        {/* Day trips */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>出城</span>
          <h2 className={styles.sectionTitle}>从东京出发有哪些值得的一日游？</h2>
          <p className={styles.bodyText}>
            如果只想花一个上午规划行程，就选{" "}
            <Link href="/guides/attractions/kamakura-day-trip" style={linkStyle}>镰仓（英文）</Link>：乘坐 JR 列车不到一小时即可到达，JR Pass 本来就涵盖，
            露天大佛与长谷寺相隔几分钟。{" "}
            <Link href="/guides/attractions/nikko-day-trip" style={linkStyle}>日光（英文）</Link>{" "}
            往北两小时，看 UNESCO 世界遗产的神社与山中瀑布，两处之间的巴士交通需要提前规划。
          </p>
          <p className={styles.bodyText}>
            富士山其实是两个不同的问题。想去河口湖一带的观景点，我们的{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" style={linkStyle}>富士山一日游交通攻略（英文）</Link>{" "}
            介绍直达列车与 Mt. Fuji Pass；想登上山上的富士斯巴鲁线五合目，则需要乘坐大巴，我们的{" "}
            <Link href="/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>富士山一日游行程对比</Link>{" "}
            把各种行程整理清楚。想泡温泉的话，可以改去{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" style={linkStyle}>箱根（英文）</Link>，
            一张周游券即可覆盖整条环线的交通。
          </p>
          <Stay22Map place="shinjuku" />
        </section>

        <p className={styles.bodyText}>
          东京两座 teamLab 门票要分开买，<Link href="/zh-cn/guides/attractions/teamlab-tokyo-tickets">东京teamLab门票比较</Link>对比 Planets 与无界的价格和适合人群。
        </p>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <GygCompare
          slug="zh-cn-things-to-do-tokyo"
          heading="同一城市的另一个旅游产品预订平台"
          intro="本页介绍的项目都不只依赖单一平台预订。如果你在排日期时，上面介绍的某个项目已经售罄——涩谷SKY 的时段、富士山大巴、teamLab 的入场——GetYourGuide 的东京商品目录是另一个可以按日期搜索的地方，而且有部分 Klook 上没有的旅游项目。"
          listings={[gygTokyo, gygTokyoEntryTickets]}
        />

        <Related
          items={[
            { href: "/guides/attractions/akihabara-anime-tour", title: "秋叶原动漫导览（2026）：导览行程、店铺营业时间与交通方式（英文）" },
            { href: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "从东京出发的 GALA 汤泽滑雪一日游：71 分钟、缆车票 ¥8,000（英文）" },
            { href: "/guides/attractions/tokyo-night-food-tour", title: "东京夜间美食导览（2026）：回忆横丁、黄金街与 20 岁以上规定（英文）" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住宿区域推荐（2026）：按线路与机场对比最佳区域（英文）" },
            { href: "/guides/attractions/tokyo-illumination-tours", title: "东京灯光秀 2026：日期、时间与哪些免费（英文）" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票 2026：票价、时间与预约方式" },
            { href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", title: "teamLab 无界 门票（2026）：票价、时段预约与购票渠道" },
            { href: "/guides/attractions/tokyo-5-day-itinerary", title: "东京五天行程（2026）：东京 5 天，每天怎么安排（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-joypolis-tickets", title: "东京JOYPOLIS门票 2026：价格、通票与营业时间" },
            { href: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：日本两周，每天怎么安排（英文）" },
            { href: "/zh-cn/guides/esim/best-esim-japan", title: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM" },
            { href: "/guides/attractions/tokyo-bay-cruise", title: "东京湾游船（2026）：屋形船与 Symphony 对比、时间与票价（英文）" },
            { href: "/guides/attractions/tsukiji-market-food-tour", title: "筑地市场美食导览（2026）：营业时间、吃什么与该订哪个导览（英文）" },
            { href: "/guides/attractions/asakusa-kimono-rental", title: "浅草和服租赁（2026）：归还时间、发型造型与拍照地点（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京三天行程（2026）：要订什么、按什么顺序（英文）" },
            { href: "/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "从东京出发的河口湖一日游（2026）：路线、车费与一天能安排什么（英文）" },
            { href: "/zh-cn/guides/attractions/sanrio-puroland-tickets", title: "三丽鸥彩虹乐园门票 2026：价格、优先入场券、线上与现场购票" },
            { href: "/guides/attractions/fuji-q-highland-tickets", title: "富士急乐园门票（2026）：一日通票票价、Q Pack 与交通方式（英文）" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "东京塔门票（2026）：票价、主观景台与顶层观景台对比、预约方式（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-observation-decks", title: "东京观景台推荐 2026：涩谷SKY、晴空塔、东京塔比较" },
            { href: "/guides/attractions/tokyo-food-tour", title: "东京美食导览（2026）：选哪个区域，以及导览多给你什么（英文）" },
            { href: "/guides/attractions/tokyo-cooking-class", title: "东京料理课（2026）：寿司、拉面与上课内容（英文）" },
            { href: "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo", title: "东京武士体验 2026：忍者体验价格、时长与怎么选" },
            { href: "/guides/attractions/nikko-day-trip", title: "从东京出发的日光一日游（2026）：交通、花费与要不要跟团（英文）" },
            { href: "/zh-cn/guides/attractions", title: "日本景点门票攻略（2026）：官方票价、预约方式与一日游 →" },
            { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
            { href: "/zh-cn/guides/attractions/shibuya-sky-tickets", title: "涩谷SKY 门票（2026）：票价、最佳时段与预约方式" },
          ]}
        />

        {/* Every guide for this city; the component compares against English hrefs and localises itself. */}
        <CityGuideIndex city="tokyo" exclude="/guides/attractions/things-to-do-tokyo" />
      </div>
    </>
  );
}
