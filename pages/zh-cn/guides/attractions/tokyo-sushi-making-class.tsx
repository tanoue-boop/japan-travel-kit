import Link from "next/link";
import SushiClassIntl, { TAMASUSHI_URL, X, checked, termsRead, type SushiClassCopy } from "../../../../components/SushiClassIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/attractions/tokyo-sushi-making-class (task jtk-20261231-TR02).
 * The same sections, tables, figures, check dates, source URL and Klook buttons as the English page;
 * the layout is components/SushiClassIntl.tsx.
 *
 * Title: "东京寿司制作体验" — Simplified Chinese pages call these 寿司制作课程 / 寿司体验 (byfood.com/zh
 * "东京寿司制作课程", livejapan.com/zh-cn Tsukiji and Asakusa listings, triptojapan.com/zh); checked
 * 30 Dec 2026.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-sushi-making-class";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "东京寿司制作体验 2026：筑地、浅草课程价格与预订";
const DESC =
  "东京寿司制作体验：筑地、浅草、新桥、东京塔附近 1–3 小时课程 7 门，多数有英语工作人员；筑地玉寿司官方价格 ¥11,000–¥27,500。";

const copy: SushiClassCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["东京寿司制作体验：", "在哪预订、价格、区域与带孩子参加"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "东京寿司制作体验" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle: "按区域、时长、语言以及孩子能否参加，比较 Klook 上的 7 门寿司课程，并附上寿司公司自己公布的价目表。",
  badges: ["已核对 Klook 商品页", "商家官方价格"],
  quick: {
    label: "快速解答",
    stats: [
      ["时长", "1–3 小时"],
      ["商家价格", "¥11,000–¥27,500"],
      ["区域", "筑地、浅草、新桥"],
    ],
    text: (
      <>
        <strong>东京寿司制作体验</strong>可以在 Klook 预订筑地、浅草、新桥、东京塔附近、目黑和练马的课程：每门 1–3 小时，最常见的是 90
        分钟；新桥、筑地和浅草的商品页注明有会说英语的工作人员或主持人。按寿司公司自己公布的价目表，筑地玉寿司（Tsukiji
        Tamasushi）的标准课程每人 <strong>¥11,000</strong>，高级课程 ¥16,500，豪华课程 ¥27,500（含税）。Klook 的价格随日期变化，请在各商品页查看。
        {CHECKED}核对。
      </>
    ),
    ctaTsukiji: "筑地寿司课程 →",
    ctaAsakusa: "浅草寿司课程 →",
  },
  verdict: "结论",
  compare: {
    label: "比较",
    h2: "东京寿司制作体验在哪里预订？",
    intro: (
      <>
        <strong>在 Klook，至少有 6 个区域可选。</strong>以下是本站于 {CHECKED} 在 Klook 确认的课程，区域、时长和语言均按各商品页所写。请按当天所在的东京区域来选。
      </>
    ),
    headers: ["课程", "区域", "时长", "英语", "孩子", "形式", "预订"],
    summary: [
      "想顺便逛市场 → 筑地",
      "最短 → 玉寿司，1 小时",
      "注明英语 → 新桥、筑地、浅草",
      "带孩子 → 筑地",
      "纯素或清真 → 东京塔附近",
      "全部可在 Klook 预订",
    ],
    rows: [
      {
        name: "东京寿司制作体验（新桥）",
        area: "新桥",
        time: "1 小时 30 分钟",
        english: "有：会说英语的工作人员",
        kids: "请查看商品页",
        format: "拼团；细卷与手鞠寿司，或细卷与握寿司",
      },
      {
        name: "筑地寿司制作课程",
        area: "筑地场外市场",
        time: "1 小时 30 分钟",
        english: "有：专业寿司师傅与会说英语的主持人",
        kids: "可以：欢迎孩子参加",
        format: "在市场里上课的团体课程",
      },
      {
        name: "Sushi Making Tokyo（浅草）",
        area: "浅草（距车站 1 分钟）",
        time: "1 小时 40 分钟",
        english: "有：会说英语的工作人员",
        kids: "请查看商品页",
        format: "拼团或私人团；寿司卷与寿司",
      },
      {
        name: "玉寿司（私人）",
        area: "浅草",
        time: "1 小时",
        english: "有",
        kids: "请查看商品页",
        format: "私人团，附证书",
      },
      {
        name: "东京塔附近寿司制作课程",
        area: "东京塔附近",
        time: "1 小时 30 分钟",
        english: "请查看商品页",
        kids: "请查看商品页",
        format: "握寿司与加州卷；可按要求提供纯素、素食或清真",
      },
      {
        name: "专业师傅寿司制作课程",
        area: "目黑",
        time: "2 小时",
        english: "请查看商品页",
        kids: "请查看商品页",
        format: "拼团；寿司饭、刀工、新鲜山葵、玉子烧",
      },
      {
        name: "东京家庭厨房寿司制作",
        area: "练马（当地住家）",
        time: "3 小时",
        english: "请查看商品页",
        kids: "请查看商品页",
        format: "家庭厨房，附可带回家的食谱手册",
      },
    ],
    book: "Klook",
    note: (
      <>
        最后核对：{CHECKED}。资料来源：Klook 自己的搜索索引中显示的各课程商品页（区域、时长、语言、形式）。“请查看商品页”表示商品页没有写明。本页不列出
        Klook 价格，请打开商品页查看你出行日期的价格。
      </>
    ),
  },
  sameDay: {
    heading: "和课程一起预订",
    cards: [
      {
        kind: "课程 · 筑地",
        label: "筑地寿司制作课程（90 分钟）",
        cta: "查看筑地课程 →",
        why: "可以和同一天早上的场外市场一起安排；商品页注明欢迎孩子参加。",
      },
      {
        kind: "课程 · 浅草",
        label: "Sushi Making Tokyo（浅草）",
        cta: "查看浅草课程 →",
        why: "距浅草站 1 分钟，可以安排在参观浅草寺之前或之后。",
      },
      {
        kind: "市场徒步游",
        label: "筑地文化与美食徒步游",
        cta: "查看筑地美食徒步游 →",
        why: "想吃寿司而不是做寿司：由导游带领步行游览场外市场，并在寿司店坐下用餐。",
      },
      {
        kind: "上网",
        label: "Klook 日本 eSIM",
        cta: "在 Klook 查看 eSIM →",
        why: "课程集合地点以地图位置标出，预订确认凭证也在手机里。",
      },
    ],
  },
  price: {
    label: "价格",
    h2: "东京寿司课程多少钱？",
    intro: (
      <>
        <strong>按筑地玉寿司的官方价目表，每人 ¥11,000–¥27,500。</strong>玉寿司是 1924 年创立的筑地寿司公司，公开了体验课程和价格：标准课程由你亲手捏 6
        贯握寿司，高级课程另外可以观看整条鱼的分切并制作寿司饭，豪华课程（2 人起）在表参道之丘（Omotesando Hills）和高轮 Gateway（Takanawa
        Gateway）的餐厅进行。Klook 课程的价格按日期显示在各商品页，因此本页不列出 Klook 价格。
      </>
    ),
    headers: ["玉寿司课程", "价格（含税）", "地点", "内容"],
    summary: ["¥11,000 起", "较便宜的两种课程在筑地或银座", "只想亲手做选标准课程；想看鱼的处理选高级课程"],
    rows: [
      {
        course: "标准（Standard）",
        price: "¥11,000",
        where: "晴海通店（筑地）、Tsukiji Sushikuro、Ginza Inz",
        what: "6 贯握寿司（金枪鱼、三文鱼、鲑鱼子军舰等）、新鲜山葵、玉子烧演示",
      },
      {
        course: "高级（Premium）",
        price: "¥16,500",
        where: "晴海通店（筑地）、Tsukiji Sushikuro、Ginza Inz",
        what: "标准课程内容，加上整条鱼分切演示与制作寿司饭",
      },
      {
        course: "豪华（Luxury，2 人起）",
        price: "¥27,500",
        where: "Honten Jōru、表参道之丘、高轮 Gateway",
        what: "时令握寿司与手卷、师傅刀工演示、对照品尝",
      },
      { course: "豪华＋套餐", price: "¥38,500", where: "仅 Honten Jōru", what: "90 分钟，附完整套餐" },
    ],
    note: (
      <>
        最后核对：{CHECKED}。<a href={TAMASUSHI_URL} {...X}>筑地玉寿司 寿司体验</a>（每人，含税）。
      </>
    ),
    cta: "比较东京所有课程的日期 →",
  },
  kids: {
    label: "孩子与初学者",
    h2: "寿司课程适合孩子或初学者吗？",
    intro: (
      <>
        <strong>适合初学者；孩子请查看商品页。</strong>本页所有课程都是为从没做过寿司的人设计的，最后会吃掉自己做的寿司。商品页注明欢迎孩子参加的只有 90
        分钟的筑地场外市场课程；其他课程没有写明年龄，预订前请确认最低年龄。如果需要纯素、素食或清真餐，东京塔附近的课程可以接受要求。如果同行的人更想吃寿司而不是做寿司，
        <Link href="/guides/attractions/tsukiji-market-food-tour" hrefLang="en">筑地市场美食徒步游{EN}</Link>是步行逛市场的选择；想做拉面、饺子或和果子，请看
        <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en">东京料理课程{EN}</Link>。
      </>
    ),
    note: <>最后核对：{CHECKED}。Klook 商品 120548（欢迎孩子）与 154406（饮食要求）。</>,
    ctaTsukiji: "筑地课程（欢迎孩子）→",
    ctaTower: "东京塔附近课程 →",
  },
  booking: {
    label: "预订",
    h2: "要提前多久预订？",
    intro: (
      <>
        <strong>日期确定后就预订，但只在日期确定时预订。</strong>每门课的名额只有一间厨房能容纳的人数，条款也很严格：Klook 的新桥课程为即时确认、不可取消，预订后无法撤销。筑地玉寿司在前一天之前可以变更人数和取消，之后收取价格的 50%。
      </>
    ),
    headers: ["预订渠道", "确认", "取消"],
    rows: [
      ["结论", "当天行程确定后再预订", "付款前先看商品页的条款"],
      ["新桥课程（Klook）", "即时确认", `不可取消（${termsRead(LOCALE)}核对的条款）`],
      ["筑地玉寿司（官网）", "预约制", "前一天之前免费；之后收取 50%"],
      ["其他 Klook 课程", "见各商品页", "结账时在各商品页显示"],
    ],
    note: (
      <>
        最后核对：{CHECKED}。<a href={TAMASUSHI_URL} {...X}>筑地玉寿司 预约</a>；新桥课程的条款是本站撰写
        <Link href="/guides/attractions/tokyo-cooking-class" hrefLang="en">东京料理课程指南{EN}</Link>时核对的内容。
      </>
    ),
    ctaShinbashi: "新桥寿司课程 →",
    ctaTama: "玉寿司私人课程 →",
  },
  faq: [
    {
      q: "在东京哪里可以预订寿司制作体验？",
      a: `可以在 Klook 预订筑地、浅草、新桥、东京塔附近、目黑和练马的寿司制作课程，每门 1–3 小时；新桥、筑地和浅草的商品页注明有会说英语的工作人员或主持人。寿司公司也自己销售体验：筑地玉寿司在官网接受寿司体验预订。商品页于 ${CHECKED} 核对。`,
    },
    {
      q: "东京寿司课程多少钱？",
      a: "筑地玉寿司的官方价目表为每人标准课程 ¥11,000、高级课程 ¥16,500、豪华课程 ¥27,500（2 人起），均含税；附 90 分钟套餐的课程为 ¥38,500。Klook 的价格随日期变化，请见各商品页。",
    },
    {
      q: "寿司课程适合孩子或初学者吗？",
      a: "适合初学者：课程都以没有经验的人为对象，最后会吃掉自己做的寿司。孩子请查看各商品页：90 分钟的筑地课程注明欢迎孩子参加，其他课程的商品页没有写明年龄，预订前请确认最低年龄。",
    },
    {
      q: "东京寿司课程要提前多久预订？",
      a: "日期一确定就预订。Klook 的新桥课程为即时确认、不可取消，预订后无法撤销；筑地玉寿司在前一天之前可以变更和取消，之后收取 50%。",
    },
    {
      q: "东京寿司制作课程需要多久？",
      a: "1 到 3 小时。浅草玉寿司的私人课程 1 小时，新桥和筑地课程 1 小时 30 分钟，浅草的 Sushi Making Tokyo 1 小时 40 分钟，目黑的师傅课程 2 小时，练马的家庭厨房课程 3 小时。",
    },
  ],
  related: [
    { href: "/guides/attractions/tokyo-cooking-class", title: "东京料理课程（2026）：寿司与拉面制作的内容（英文）" },
    { href: "/guides/attractions/tsukiji-market-food-tour", title: "筑地市场美食徒步游（2026）：营业时间、必吃与选哪个团（英文）" },
    { href: "/guides/attractions/tokyo-food-tour", title: "东京美食与居酒屋之旅（2026）：新宿串吧与必吃（英文）" },
    { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
    { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京三天行程（2026）：要预订什么、按什么顺序（英文）" },
    { href: "/zh-cn/guides/attractions/tea-ceremony-japan", title: "东京茶道体验 2026：10 个地点价格与时间比较" },
    { href: "/guides/attractions/kyoto-cooking-class", title: "京都料理课程（2026）：寿司、拉面、和果子比较（英文）" },
  ],
  banner: {
    title: "亲手做寿司，然后吃掉它",
    desc: "选你当天本来就会去的东京区域的课程，等日期确定后再预订。",
    ctaTsukiji: "筑地寿司课程 →",
    ctaAll: "东京所有课程 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoSushiMakingClassPage({ updated }: { updated: PageUpdated }) {
  return <SushiClassIntl copy={copy} updated={updated} updatedLabel={monthLabel(updated.iso, LOCALE)} />;
}
