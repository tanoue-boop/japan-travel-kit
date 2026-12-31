import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import SamuraiNinjaIntl, { L, MUSEUM_BASIC, X, checked, reread, teaChecked, type SamuraiNinjaCopy } from "../../../../components/SamuraiNinjaIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { skytreeTicket, tokyoSightseeingBusTour, tokyoSubwayTicket } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Simplified Chinese edition of /guides/attractions/samurai-ninja-experience-tokyo (task
 * jtk-20261231-TR01). The same sections, tables, figures, check dates, source URLs and Klook /
 * GetYourGuide buttons as the English page; the layout is components/SamuraiNinjaIntl.tsx.
 *
 * Title: "东京武士体验" with "忍者体验" — the museum's own Simplified Chinese pages (mai-ko.com
 * ?locale=zh: "【东京武士】武士忍者博物馆", "【东京忍者】忍者体验", 手里剑), GO TOKYO /cn and
 * livejapan.com/zh-cn use these words; checked 30 Dec 2026.
 */

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "东京武士体验 2026：忍者体验价格、时长与怎么选";
const DESC =
  "东京武士体验 2026：浅草博物馆 60 分钟 ¥3,000（3 岁起），忍者体验 ¥5,700，武士刀课程 ¥9,000–¥14,000，以及在哪里预订。";

const copy: SamuraiNinjaCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["东京武士体验与忍者体验 2026：", "价格、时长与该预订哪一种"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-cn"], { label: "东京武士体验" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "比较东京 7 种武士与忍者体验的价格、时长、最低年龄与英语导览，并按亲子出行、武士刀课程或电影式杀阵（武打动作），说明该预订哪一种。",
  badges: ["官网价格", "3 岁起"],
  quick: {
    label: "快速解答",
    text: (
      <>
        最便宜的<strong>东京武士体验</strong>是浅草武士忍者博物馆（Samurai Ninja Museum Tokyo）普通门票，时长约 60 分钟，价格 <strong>¥3,000</strong>，
        包含英语导览、手里剑投掷体验和盔甲试穿拍照，3 岁及以上即可参加；<strong>¥5,700–¥14,000</strong> 可以预订同一家博物馆的 2 小时忍者体验、
        武士刀课程和 3 小时武士与忍者套餐。可在博物馆官网、Klook 或 GetYourGuide 预订。千驮谷的 SAMURAI&apos;ve 开设 60 分钟的杀阵课程，
        成人每人 ¥11,000。博物馆体验 3 岁及以上可以参加，武士刀道场须年满 6 岁，3 小时套餐须年满 10 岁。价格以各运营方官网为准，于 {CHECKED}核对。
      </>
    ),
    stats: [
      ["最便宜", "¥3,000，约 60 分钟"],
      ["武士刀课程", "¥9,000 起"],
      ["最低年龄", "3 岁（道场 6 岁）"],
      ["地点", "浅草、千驮谷"],
    ],
    cta: "在 Klook 查看武士忍者博物馆日期 →",
  },
  compare: {
    label: "比较",
    h2: "东京武士与忍者体验多少钱？",
    intro: (
      <>
        从博物馆 1 小时 ¥3,000 到 3 小时武士刀与忍者训练 ¥14,000。价格差异主要在于实际持刀练习的时间：价格较低的项目是包含动手体验的导览，
        价格较高的是穿袴进行的课程。
      </>
    ),
    headers: ["体验", "类型", "成人价格", "时长", "最低年龄", "英语", "地点"],
    rows: [
      {
        name: "首次体验推荐：武士忍者博物馆 普通门票",
        kind: "博物馆导览＋手里剑体验＋盔甲试穿拍照",
        price: "¥3,000",
        time: "约 60 分钟（45–60）",
        age: "体验 3 岁起，未满 3 岁免费",
        english: "英语导览（拼团）",
        where: "西浅草（田原町站步行 2 分钟）",
      },
      {
        name: "忍者体验（适合亲子）",
        kind: "忍者、手里剑、吹箭",
        price: "¥5,700",
        time: "含导览约 120 分钟",
        age: "3 岁起，12 岁及以下儿童价",
        english: "英语导览",
        where: "浅草博物馆",
      },
      {
        name: "武士刀体验",
        kind: "武士刀、穿袴练习基本招式（型）",
        price: "¥9,000",
        time: "武士刀课程约 30 分钟，另加导览",
        age: "未满 6 岁不能进入道场",
        english: "英语导览",
        where: "浅草博物馆",
      },
      {
        name: "亲子超值套餐",
        kind: "武士刀＋杀阵＋忍者，共 6 项体验",
        price: "¥12,000",
        time: "约 120 分钟",
        age: "3 岁起，12 岁及以下儿童价",
        english: "英语导览",
        where: "浅草博物馆",
      },
      {
        name: "武士与忍者体验套餐",
        kind: "居合道基础训练、杀阵、手里剑投掷、吹箭体验",
        price: "¥14,000",
        time: "约 180 分钟",
        age: "10 岁起",
        english: "英语导览",
        where: "浅草博物馆",
      },
      {
        name: "博物馆＋和服茶道体验套餐",
        kind: "包含和服穿着体验及拍照时间",
        price: "¥9,000",
        time: "2.5–3 小时（60＋90 分钟，步行 5 分钟）",
        age: "7 岁起",
        english: "博物馆导览为英语",
        where: "浅草（两个场地）",
      },
      {
        name: "SAMURAI've 杀阵课程",
        kind: "由舞台演员指导的武士题材杀阵",
        price: "成人 ¥11,000／12 岁以下 ¥8,800",
        time: "60 分钟",
        age: "运营方表示不设年龄限制",
        english: "英文预订页面",
        where: "千驮谷（北参道站步行 4 分钟）",
      },
    ],
    note: (
      <>
        最后核对：{CHECKED}。价格为各运营方公布的成人价格；博物馆会在预订日历中显示你所选日期的价格，3 月 16 日至 4 月 30 日、10 月 1–31 日与
        12 月 20 日至 1 月 5 日不能使用优惠券。资料来源：
      </>
    ),
    sourceLabels: ["普通门票", "忍者体验", "武士刀体验", "亲子套餐", "武士与忍者套餐", "和服茶道套餐", "SAMURAI've"],
    end: "。",
  },
  where: {
    label: "哪一种适合你",
    h2: "东京武士体验在哪里预订？",
    intro: (
      <>
        <strong>
          浅草的武士忍者博物馆（¥3,000 起）可在官网、Klook 或 GetYourGuide 预订；千驮谷的 SAMURAI&apos;ve（¥11,000）在其英文预订页面预订。
        </strong>
        第一次去选普通门票，想亲手挥刀选武士刀体验，想体验编排好的杀阵的情侣或朋友选 SAMURAI&apos;ve。全部在室内进行，下雨天也可以去。
      </>
    ),
    cta: "通过 Klook 预订武士忍者博物馆 →",
    cards: [
      {
        title: "以下情况选普通门票",
        desc: "想在浅草寺附近安排 1 小时的室内活动。¥3,000 包含英语导览参观盔甲与武器、手里剑投掷体验，以及自行穿戴软质盔甲拍照，3 岁以上儿童每一项都能参加。",
      },
      {
        title: "以下情况选武士刀课程",
        desc: "想亲自持刀练习，而不只是拿刀拍照。¥9,000 的武士刀体验包含穿袴环节，用仿制刀练习持刀、拔刀和基本招式约 30 分钟；¥14,000 的 3 小时套餐还包含有编排的武打对练，须年满 10 岁才能参加。",
      },
      {
        title: "以下情况选 SAMURAI've",
        desc: "想体验电影中的武打场面，而不是参观博物馆。千驮谷的 60 分钟课程由专业武士演员指导，最后有拍照时间，这里距离原宿比浅草更近。",
      },
    ],
  },
  kids: {
    label: "亲子出行",
    h2: "哪一种武士体验适合孩子？",
    intro: (
      <>
        按年龄选择：博物馆的普通门票与亲子忍者体验 3 岁起，武士刀道场 6 岁起，3 小时套餐 10 岁起。博物馆 12 岁及以下适用儿童价。
      </>
    ),
    headers: ["孩子年龄", "预订哪一种", "原因"],
    rows: [
      { age: "未满 3 岁", pick: "由成人陪同，凭普通门票入馆", why: "入馆免费，但未满 3 岁不能参加忍者体验。" },
      { age: "3–5 岁", pick: "普通门票或亲子忍者体验", why: "两种体验均适合 3 岁及以上儿童；但未满 6 岁不能进入武士刀道场。" },
      { age: "6–9 岁", pick: "武士刀体验或亲子超值套餐", why: "已达到进入道场的年龄；2 小时套餐还包含使用安全仿制刀进行的杀阵练习。" },
      { age: "7 岁以上", pick: "博物馆＋和服茶道体验套餐", why: "年满 7 岁可以进入茶室，套餐含和服穿着。" },
      { age: "10 岁以上", pick: "3 小时武士与忍者套餐", why: "时长最长，包含居合道基础训练和有编排的武打对练，10 岁起可以参加。" },
    ],
    note: (
      <>
        最后核对：{CHECKED}。年龄规定以{" "}
        <a href={MUSEUM_BASIC} {...X}>武士忍者博物馆（Samurai Ninja Museum Tokyo）</a>各体验页面为准。
      </>
    ),
    more: (
      <>
        规划整趟亲子旅行，可以参考
        <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en">东京亲子行程{EN}</Link>，按天气调整室内行程的日子；
        <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en">东京三日行程{EN}</Link>把浅草安排在第 2 天，博物馆正好排在浅草寺与晴空塔之间。
      </>
    ),
  },
  booking: {
    label: "预订",
    h2: "东京武士体验什么时候预订？",
    intro: (
      <>
        普通门票建议提前几天预订；武士刀课程或套餐则应在确定日期后尽早预订。博物馆的普通门票接受现场报名，但建议预订，4 月初与 11 月中旬尤其如此；
        套餐通常不接受现场报名。
      </>
    ),
    items: [
      <><strong>时间：</strong>每天的导览时间为 9:00–18:30。请至少在预订时段前 5 分钟到达，迟到可能缩短体验时间。</>,
      <><strong>已约满的时段：</strong>日历上无法选择的时段表示该时段已约满。没有候补名单，有人取消后，空出的名额会重新显示在日历上；浅草满员时，博物馆建议改去新宿分馆。</>,
      <><strong>语言：</strong>导览采用英语拼团形式，过程中不允许为同行人员口译；如果有人需要翻译，请预订包场。</>,
      <><strong>行李：</strong>博物馆无法寄存大型行李箱，请先将行李寄存在车站的投币式储物柜。</>,
      <><strong>和服：</strong>参加完浅草 MAIKOYA 的和服茶道体验后，可以穿着和服参加武士刀课程。</>,
    ],
    tea: (
      <>
        如果想把武士刀课程和<Link href="/zh-cn/guides/attractions/tea-ceremony-japan">东京茶道体验</Link>安排在同一天，浅草有两家步行即可到达的茶道体验场所：
        雷门旁的 Chazen 体验约 45 分钟、价格 ¥3,500；浅草寺附近的 MAIKOYA 约 90 分钟，并包含和服体验（{teaChecked(LOCALE)}在各场地官网核对）。
      </>
    ),
    access: (
      <>
        博物馆距银座线田原町站步行 2 分钟、浅草站 8 分钟，可以安排在
        <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en">浅草和服一日游{EN}</Link>的行程中，或在下午的
        <Link href="/guides/attractions/akihabara-anime-tour" hrefLang="en">秋叶原动漫徒步游{EN}</Link>之前前往。东京其他景点请看
        <Link href="/zh-cn/guides/attractions/things-to-do-tokyo">东京自由行景点</Link>。
      </>
    ),
    cta: "在 Klook 查看武士忍者博物馆日期 →",
  },
  faq: [
    {
      q: "东京的武士体验在哪里预订？",
      a: `可以在浅草的武士忍者博物馆（田原町站步行 2 分钟）体验，通过博物馆官网、Klook 或 GetYourGuide 预订；普通门票约 60 分钟 ¥3,000。如果想体验电影中的武打场面，千驮谷的 SAMURAI've 在英文页面接受预订，成人 ¥11,000。${CHECKED}核对；博物馆价格于 ${reread(LOCALE)}再次核对。`,
    },
    {
      q: "东京武士体验多少钱？",
      a: `浅草武士忍者博物馆的成人价格：普通门票 ¥3,000、亲子忍者体验 ¥5,700、武士刀体验 ¥9,000、3 小时武士与忍者套餐 ¥14,000。千驮谷 SAMURAI've 的 60 分钟杀阵课程成人 ¥11,000、12 岁以下 ¥8,800。价格以各运营方官网为准，于 ${CHECKED}核对。`,
    },
    {
      q: "武士与忍者体验需要多长时间？",
      a: "博物馆普通门票约 60 分钟（视人流 45 到 60 分钟），亲子忍者体验含导览约 120 分钟，武士与忍者套餐约 180 分钟。SAMURAI've 的课程为 60 分钟，请提前约 15 分钟到达。",
    },
    {
      q: "武士与忍者体验几岁可以参加？",
      a: "博物馆的普通门票与亲子忍者体验 3 岁起，12 岁及以下适用儿童价；未满 3 岁免费，但不参加体验。未满 6 岁不能进入武士刀道场，和服茶道套餐 7 岁起，3 小时套餐 10 岁起。",
    },
    {
      q: "东京的武士体验用真刀吗？",
      a: "不用。博物馆所有课程都使用模型与仿制武器，博物馆 FAQ 也说明，出借真正的日本刀用于娱乐或练习是违法的。如果想要真刀，博物馆商店出售附鉴定的刀，但课程中不会使用。",
    },
    {
      q: "武士或忍者体验需要提前预订吗？",
      a: "武士刀课程与套餐需要，通常不接受现场报名。普通门票接受现场报名，但博物馆建议预订，4 月初与 11 月中旬尤其如此。日历上无法选择的时段表示该时段已约满，而且没有候补名单。",
    },
  ],
  gyg: {
    heading: "GetYourGuide 上的武士与忍者体验",
    intro:
      "这些都是由导览员带领的指定时段体验，下雨的午后容易满员，你想要的时段可能已经没有名额。GetYourGuide 上有武士忍者博物馆的浅草馆与新宿馆，也有适合儿童的训练项目；在那里预订时，请和在本站一样仔细确认最低年龄。",
    title: "东京武士与忍者体验",
    what: "GetYourGuide 上东京的武士与忍者体验，博物馆导览与动手训练都有",
  },
  outside: (
    <>
      东京以外，两座江户时代主题乐园另有攻略：日光的
      <Link href="/guides/attractions/edo-wonderland-tickets" hrefLang="en" style={L}>江户村 Edo Wonderland{EN}</Link>，以及京都的
      <Link href="/guides/attractions/toei-kyoto-studio-park-tickets" hrefLang="en" style={L}>东映太秦映画村{EN}</Link>。
    </>
  ),
  iga: (
    <>
      三重县的<Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={L}>伊贺流忍者博物馆{EN}</Link>
      可以参观真正的忍者机关屋（成人 ¥1,000，忍者表演 ¥600）。
    </>
  ),
  related: [
    { href: "/guides/attractions/akihabara-anime-tour", title: "秋叶原动漫徒步游（2026）：导览行程、店铺营业时间与交通（英文）" },
    { href: "/guides/attractions/asakusa-kimono-rental", title: "浅草和服租赁（2026）：归还时间、发型与拍照地点（英文）" },
    { href: "/guides/attractions/tsukiji-market-food-tour", title: "筑地市场美食徒步游（2026）：营业时间、必吃美食与怎么选（英文）" },
    { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
    { href: "/zh-cn/guides/attractions/tokyo-go-kart", title: "东京卡丁车 2026：价格、国际驾照与路线" },
    { href: "/guides/attractions/kimono-rental-japan", title: "日本和服租赁 2026：价格、去哪里租与预订方式（英文）" },
    { href: "/zh-cn/guides/attractions/tea-ceremony-japan", title: "东京茶道体验 2026：10 个地点价格与时间比较" },
    { href: "/zh-cn/guides/attractions/tokyo-skytree-tickets", title: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选" },
    { href: "/guides/attractions/sumo-tokyo-tickets", title: "东京相扑（2026）：大相扑门票与晨练参观（英文）" },
    { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
  ],
  banner: {
    title: "走进日本武士的历史",
    desc: "无论是适合亲子的博物馆体验，还是亲手拿刀的课程，东京这些全年开放的室内体验都很容易排进行程。比较各个项目、确认年龄限制，并提前预订时段。",
    cta: "查看武士与忍者体验 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnSamuraiNinjaExperienceTokyoPage({ updated }: { updated: PageUpdated }) {
  return (
    <SamuraiNinjaIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tourPicks={
        <KlookTourPicks
          heading="同一天在浅草周边"
          intro="博物馆距浅草寺只有几分钟，最适合搭配在附近出发或结束的行程。你所选日期的最新价格，请打开商品页面查看。"
          tours={[
            withKlookLocale(skytreeTicket, LOCALE, {
              title: "东京晴空塔门票",
              desc: "350 米天望甲板的指定时段门票，同一个商品页也能加购 450 米观景台套票",
            }),
            withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
              title: "东京观光巴士一日游",
              desc: "由导游带领游览皇居庭园、浅草和东京晴空塔，配有多语种语音导览。",
            }),
            withKlookLocale(tokyoSubwayTicket, LOCALE, {
              title: "东京地铁通票（24／48／72 小时）",
              desc: "东京 Metro 和都营地铁全线不限次数乘坐，抵达后领取，不用排队购票。",
            }),
          ]}
        />
      }
    />
  );
}
