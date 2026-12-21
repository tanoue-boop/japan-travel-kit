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
import KlookDeals from "../../../../components/KlookDeals";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygSanrioPuroland } from "../../../../lib/gyg-links";
import {
  klookEsim,
  naritaLimousineBus,
  sanrioPurolandTicket,
  shibuyaFoodCultureWalkingTour,
  tokyoBaySunsetCruise,
  tokyoSightseeingBusTour,
  tokyoStayAreas,
  tokyoSubwayTicket,
  warnerBrosStudioTourTokyo,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/sanrio-puroland-tickets) section by section as of
// 2026-12-08 (task-jtk-20261207-TR01), the R06 version of 7 Dec 2026: same sections, tables, FAQ
// and Klook CTAs in the same order. Every figure, date and source is the English page's
// (puroland.jp, read 7 Dec 2026); nothing is added. Title term: 三丽鸥彩虹乐园门票 — the name
// Ctrip, Qunar, Rakuten Travel Experiences (zh-cn) and LIVE JAPAN use for the park's tickets.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/sanrio-puroland-tickets";
const GYG_SLUG = "sanrio-puroland-tickets";
const TITLE = "三丽鸥彩虹乐园门票 2026：价格、优先入场券、线上与现场购票";
const H1 = "三丽鸥彩虹乐园门票 2026：价格、优先入场券、线上还是现场购票";
const DESC =
  "三丽鸥彩虹乐园门票价格 2026：现场成人 ¥3,900–¥6,900（按日期定价），线上便宜 ¥100。优先入场 PUROPASS ¥1,500，需要玩多久以及交通方式。";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OPEN_TODAY = "9:00–18:00";

const TICKET_URL = klookFor(sanrioPurolandTicket.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SHINJUKU_HOTELS_URL = klookFor(tokyoStayAreas[0].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const officialLink = { color: "var(--text)", fontWeight: 600 } as const;

function LastChecked({ sources }: { sources: { label: string; href: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      最近核实日期：{CHECKED_ISO}。官方来源：
      {sources.map((s, i) => (
        <span key={s.href}>
          {i > 0 ? "、" : ""}
          <a href={s.href} target="_blank" rel="noopener" style={officialLink}>
            {s.label}
          </a>
        </span>
      ))}
      。
    </p>
  );
}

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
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

const ticketTypeRows = [
  {
    ticket: "推荐：以官方 e-Passport（线上电子护照）购买一日护照",
    price: "成人 ¥3,800–¥6,800，儿童与老年人 ¥2,700–¥5,700（比现场便宜 ¥100）",
    where: "用 Sanrio+ 账号在 puroland.jp 购买，已包含入园预约",
  },
  {
    ticket: "现场购买一日护照（Day Passport）",
    price: "成人 ¥3,900–¥6,900，儿童（3–17 岁）与老年人（65 岁及以上）¥2,800–¥5,800，3 岁以下免费",
    where: "售票处，开园前 30 分钟至闭园前 90 分钟",
  },
  {
    ticket: "Afternoon Passport（下午通票，14:00 起入园）",
    price: "成人 ¥2,800–¥4,600，儿童与老年人 ¥2,500–¥4,300",
    where: "官方 e-Passport 或售票处",
  },
  {
    ticket: "代理平台门票（Klook、KKday、MyRealTrip）",
    price: "以服务商为所选日期设定的价格为准，结账时显示",
    where: "puroland.jp 海外游客页面列为销售合作伙伴；门票相关问题请联系服务商",
  },
  {
    ticket: "PUROPASS（优先券）优先入场：不用排队先进园的门票",
    price: "每人 ¥1,500，两人 ¥2,500，成人与儿童同价",
    where: "通过 Lawson Ticket（罗森票务）提前购买（需注册会员），不含入园",
  },
  {
    ticket: "巡游 PUROPASS（指定席）",
    price: "第一排 ¥3,000，S 席 ¥2,000，A 席或站位 ¥1,000",
    where: "通过 Lawson Ticket 提前购买，数量有限",
  },
  {
    ticket: "园内 PUROPASS（剧场、游船、角色见面）",
    price: "以当天园内公布的价格为准",
    where: "到访当天在彩虹乐园内出售",
  },
  {
    ticket: "VIP Tours（VIP 导览：专属导游、优先通道、巡游座位、午餐）",
    price: "3 人以内 ¥400,000 起，每增加 1 人，加收 ¥120,000（最多 10 人）",
    where: "在 puroland.jp/language/plan-vip/ 的申请表提交；每天限 1 组，最长 5 小时",
  },
];

const priceRows = [
  {
    ticket: "推荐：现场购买的成人一日护照",
    weekday: "¥3,900–¥5,600",
    weekend: "¥5,600–¥6,600",
    band: "¥3,900–¥6,900；官方 e-Passport 便宜 ¥100",
  },
  { ticket: "一日护照：成人（18–64 岁）", weekday: "¥3,900–¥5,600", weekend: "¥5,600–¥6,600", band: "¥3,900–¥6,900" },
  { ticket: "一日护照：儿童（3–17 岁）或老年人（65 岁及以上）", weekday: "¥2,800–¥4,500", weekend: "¥4,500–¥5,500", band: "¥2,800–¥5,800" },
  { ticket: "Afternoon Passport（14:00 起入园）：成人", weekday: "¥2,800–¥3,800", weekend: "¥3,800–¥4,400", band: "¥2,800–¥4,600" },
  { ticket: "Afternoon Passport：儿童或老年人", weekday: "¥2,500–¥3,500", weekend: "¥3,500–¥4,100", band: "¥2,500–¥4,300" },
  { ticket: "3 岁以下", weekday: "免费", weekend: "免费", band: "免费" },
  { ticket: "PUROPASS 优先入场（减少排队的附加券，不含入园）", weekday: "¥1,500", weekend: "¥1,500", band: "两人 ¥2,500" },
];

const gateRows = [
  {
    way: "推荐：线上购买官方 e-Passport",
    weekday: "¥3,800–¥5,500",
    weekend: "¥5,500–¥6,500",
    saving: "比现场价格便宜 ¥100",
    reservation: "已包含；可在前一天 23:59 前取消",
  },
  {
    way: "当天在现场售票处购买",
    weekday: "¥3,900–¥5,600",
    weekend: "¥5,600–¥6,600",
    saving: "日历上的价格（儿童与老年人 ¥2,800–¥5,500）",
    reservation: "需另外预约；当天仅在预约名额尚未满额时开放预约",
  },
  {
    way: "现场购买 + 官方海外游客优惠券",
    weekday: "¥3,700–¥5,400",
    weekend: "¥5,400–¥6,400",
    saving: "比现场价格便宜 ¥200；一张优惠券最多 5 人使用，有效期至 2027 年 3 月 31 日",
    reservation: "需另外预约；仍要在售票处排队",
  },
  {
    way: "Klook 电子凭证（在线旅行平台）",
    weekday: "结账时显示所选日期的价格",
    weekend: "结账时显示所选日期的价格",
    saving: "Klook 平台票价及优惠；请与同一天的 e-Passport 价格比较",
    reservation: "按凭证上的说明操作；Klook 的取消条款在付款前显示",
  },
];

const hoursRows = [
  {
    period: "概要",
    weekday: "9:00–10:00 开园，17:00 或 18:00 闭园",
    weekend: "截至 1 月为 8:30–18:00，2 月起为 10:00–18:00",
  },
  {
    period: "2026 年 12 月 7 日–27 日",
    weekday: "9:00–18:00 或 9:30–17:00（12 月 11 日与 25 日为 8:30–18:00）",
    weekend: "8:30–18:00",
  },
  { period: "2026 年 12 月 28 日–2027 年 1 月 5 日", weekday: "每天 8:30–18:00", weekend: "8:30–18:00" },
  {
    period: "2027 年 1 月 8 日–31 日",
    weekday: "9:30–17:00（1 月 18 日与 25 日周一为 8:30–18:00）",
    weekend: "8:30–18:00（1 月 11 日周一法定节假日也一样）",
  },
  {
    period: "2027 年 2 月–3 月",
    weekday: "10:00–17:00（2 月 16 日以及 3 月 25 日起每天为 10:00–18:00）",
    weekend: "10:00–18:00（2 月 11 日、2 月 23 日、3 月 22 日法定节假日也一样）",
  },
  {
    period: "闭园日",
    weekday: "12 月 9 日、10 日；1 月 6 日、7 日、13 日、14 日；2 月 10 日、17 日、18 日、24 日、25 日；3 月 10 日、11 日、17 日、18 日",
    weekend: "至 2027 年 3 月 31 日，周末没有闭园日",
  },
  {
    period: "售票处",
    weekday: "开园前 30 分钟至闭园前 90 分钟",
    weekend: "与平日相同",
  },
  {
    period: "需要的时间",
    weekday: "要看完两场巡游和两场剧场演出需要一整天；Afternoon Passport 14:00 起入园",
    weekend: "与平日相同；周末营业时间较长，晚间有更多演出场次",
  },
  {
    period: "交通",
    weekday: "多摩中心站（京王线、小田急线、多摩单轨电车）步行 5 分钟",
    weekend: "从新宿搭京王线特急约 30 分钟",
  },
];

const bookingRows = [
  {
    route: "官方 e-Passport：首选",
    when: "到访日前在 puroland.jp 购买（需 Sanrio+ 账号），比当天售票处价格便宜 ¥100",
    rule: "唯一包含入园预约的护照。指定日期，前一天之前可取消",
  },
  {
    route: "Klook 电子凭证 + 入园预约",
    when: "出发前购买，中文结账页面，可用日本境外发行的银行卡",
    rule: "Klook 自己的取消条款在付款前显示。入园预约的登记方法请看凭证说明",
  },
  {
    route: "罗森、全家便利店门票",
    when: "在日本的门店或其日文网站购买",
    rule: "指定日期，不可取消；入园预约需另外办理",
  },
  {
    route: "当天售票处",
    when: "开园前 30 分钟至闭园前 90 分钟",
    rule: "仍需入园预约；开园前后会开放额外的当天预约名额，但只在还有余位时才有",
  },
  {
    route: "PUROPASS 优先券",
    when: "优先入场和巡游座位需提前购买（Lawson Ticket，需注册会员）；剧场和游乐设施的优先券当天在园内购买",
    rule: "数量有限，购买后不可退款",
  },
];

const busyRows = [
  {
    signal: "价格接近区间上限的日期",
    meaning: "彩虹乐园按预计游客量定价，并在 2026 年 8 月 1 日扩大了价格区间，以分散游客",
    action: "出发前买好护照并完成入园预约",
  },
  {
    signal: "价格接近 ¥3,900（成人一日护照）的日期",
    meaning: "乐园预计当天游客较少",
    action: "这是最便宜的日子；如果日期可以调整，这是最好的选择",
  },
  {
    signal: "售票处繁忙的时段",
    meaning: "官方海外游客页面提醒可能需要等候",
    action: "准备好电子门票再去，不要到现场排队买票",
  },
  {
    signal: "闭园日",
    meaning: "乐园有不营业的日子，会公布在日程页面上",
    action: "确定日期前先查看 puroland.jp/schedule/",
  },
];

const accessRows = [
  {
    from: "推荐：从新宿搭京王线",
    route: "搭开往桥本的京王线特急到京王多摩中心站；从中央检票口出站后左转",
    time: "约 30 分钟，再步行 5 分钟",
    fare: "IC 卡 ¥356，车票 ¥360",
  },
  {
    from: "从新宿搭小田急线",
    route: "搭小田急线到小田急多摩中心站（从新百合丘约 12 分钟）；从西检票口出站后左转",
    time: "出站后步行 5 分钟",
    fare: "本页不列出；请查看小田急新宿站的票价表",
  },
  {
    from: "立川",
    route: "搭多摩单轨电车到多摩中心站",
    time: "约 23 分钟，再步行 5 分钟",
    fare: "—",
  },
  {
    from: "成田或羽田机场",
    route: "搭机场利木津巴士到京王多摩中心站",
    time: "约 90–140 分钟",
    fare: "从成田 ¥1,700（儿童半价）",
  },
];

const dayPlanRows = [
  {
    slot: "推荐：约 4 小时",
    plan: "一场巡游（25 分钟）、KAWAII KABUKI（40 分钟）和 beyond words（25 分钟），还有时间与角色见面、搭游船",
    ticket: "上午用一日护照，或 14:00 起用 Afternoon Passport",
  },
  {
    slot: "上午，开园至 13:00 左右",
    plan: "KAWAII KABUKI 9:45 → 巡游 11:00 → beyond words 12:15；开园时先领取角色见面的电子号码牌",
    ticket: "一日护照",
  },
  {
    slot: "下午，14:00 至闭园（约 4 小时）",
    plan: "巡游 15:00 → KAWAII KABUKI 16:00 → beyond words 17:35，18:00 闭园",
    ticket: "Afternoon Passport，成人 ¥2,800 起",
  },
  {
    slot: "一整天（8–9 小时）",
    plan: "两场巡游（11:00 与 15:00）、两场剧场演出、角色见面、游船和商店",
    ticket: "一日护照；想固定演出或设施时间可加购 PUROPASS",
  },
];

const whoFor = [
  {
    title: "适合一日护照的情况",
    desc: "你想看巡游和演出。三丽鸥彩虹乐园的重点是巡游和演出，而不是游乐设施。成人一整天在最便宜的日子是 ¥3,900，最热门的日子是 ¥6,900，两者相差 ¥3,000，完全取决于你选哪一天。",
  },
  {
    title: "适合 Afternoon Passport 的情况",
    desc: "你要把彩虹乐园安排在其他行程之间，或带着无法连续游玩一整天的小孩。14:00 起入园，成人 ¥2,800 起，比最便宜的一日护照约低 ¥1,000。",
  },
  {
    title: "适合改日期的情况",
    desc: "你的行程还有一点弹性。彩虹乐园按预计游客量定价，并在 2026 年 8 月 1 日增加了价格档位来分散游客，所以把到访日改到更便宜的日子，是这张门票上能省最多钱的方法。",
  },
];

const steps = [
  {
    title: "查看你到访日期的价格",
    desc: `彩虹乐园没有统一票价，而是用日历公布每天的价格：成人一日护照从 ¥3,900 到 ¥6,900，旺季有些较低的价格完全不提供。先打开日历，再进入购票页面。${CHECKED}核实。`,
  },
  {
    title: "购买护照：官方 e-Passport 或 Klook",
    desc: "乐园推荐自家的 e-Passport，比售票处便宜，也是唯一包含入园预约的护照；需要 Sanrio+ 账号，前一天之前可取消。Klook 以中文结账页面和电子门票销售同样的入园票，如果日本网站不接受你的日本境外发行的银行卡，可以用 Klook。",
  },
  {
    title: "如果你的门票不是官方 e-Passport，请登记入园预约",
    desc: `这是最容易出问题的一步。官方购票说明写明，没有入园预约的游客不能入园，护照也不退款；只有预约而没有护照也不能入园。${CHECKED}核实。`,
  },
  {
    title: "只有在演出、设施或巡游座位很重要时才加购 PUROPASS",
    desc: "优先入场 ¥1,500，巡游座位 ¥1,000 到 ¥3,000。数量有限且不能退款，所以请在日期确定后再买。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026 年三丽鸥彩虹乐园门票多少钱？",
    a: `现场购买的一日护照按日期定价，18–64 岁成人 ¥3,900 到 ¥6,900，3–17 岁儿童和 65 岁及以上老年人 ¥2,800 到 ¥5,800；2026 年 12 月 7 日至 2027 年 2 月 28 日，成人平日 ¥3,900 到 ¥5,600，周末和法定节假日 ¥5,600 到 ¥6,600。14:00 起入园的 Afternoon Passport 成人 ¥2,800 到 ¥4,600。3 岁以下免费。${CHECKED}在 puroland.jp 核实。`,
  },
  {
    q: "三丽鸥彩虹乐园门票应该线上买还是现场买？",
    a: `线上买。官方 e-Passport 比现场价格便宜 ¥100，也是唯一包含入园预约的门票，而入园必须有预约。海外游客也可以在售票处出示官方优惠券，便宜 ¥200（最多 5 人，有效期至 2027 年 3 月 31 日），但仍要排队，入园预约也要另外办理。${CHECKED}在 puroland.jp 核实。`,
  },
  {
    q: "三丽鸥彩虹乐园的优先入场券值得买吗？",
    a: `周末和法定节假日通常值得。官方的优先入场券是 PUROPASS 优先入场，每人 ¥1,500，两人 ¥2,500，通过 Lawson Ticket 提前购买；剧场、游乐设施和角色见面的优先券当天在园内出售。PUROPASS 不含入园，所以你仍需要护照和入园预约，而且不能退款。${CHECKED}在 puroland.jp 核实。`,
  },
  {
    q: "三丽鸥彩虹乐园需要玩多久？",
    a: `约 4 小时可以看一场巡游和两场剧场演出：2026 年 12 月 7 日和 12 日，KAWAII KABUKI 9:45 开始，巡游 11:00，beyond words 12:15；14:00 之后同样的组合是巡游 15:00、KAWAII KABUKI 16:00、beyond words 17:35。想看两场巡游就待一整天。${CHECKED}在 puroland.jp 日程页面核实。`,
  },
  {
    q: "三丽鸥彩虹乐园门票需要提前买吗？",
    a: `实际上需要：入园除了护照，还要有当天的入园预约，没有预约就不能入园。售票处当天仍出售护照，时间是开园前 30 分钟至闭园前 90 分钟，但当天的预约名额只在还有余位时才有。${CHECKED}在 puroland.jp 核实。`,
  },
];

const answerCards: KlookSameDayCard[] = [
  {
    kind: "酒店",
    label: "新宿周边酒店",
    ctaLabel: "在 Klook 查看新宿酒店 →",
    url: SHINJUKU_HOTELS_URL,
    why: "开往京王多摩中心站的京王线特急从新宿出发，约 30 分钟，住在新宿就能从附近车站出发，赶上 8:30 或 9:30 开园。",
  },
  {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: ESIM_URL,
    why: "在彩虹乐园，演出时间、角色见面的电子号码牌和当天入园预约名额都要用手机查看，所以园内也需要上网，不能只靠酒店 Wi-Fi。",
  },
];

const compareCards: KlookSameDayCard[] = [
  answerCards[0],
  {
    kind: "地铁通票",
    label: "东京地铁通票（24／48／72 小时）",
    ctaLabel: "查看地铁通票 →",
    url: klookFor(tokyoSubwayTicket.url, LOCALE),
    why: "去彩虹乐园那天用不上（前往多摩中心的京王线和小田急线不在适用范围内），但前后几天在东京市区可以在 24、48 或 72 小时内乘坐东京地铁和都营地铁。",
  },
  answerCards[1],
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "新宿周边酒店",
    ctaLabel: "在 Klook 查看新宿酒店 →",
    url: SHINJUKU_HOTELS_URL,
    why: "京王线和小田急线都从新宿出发、都到多摩中心，住在新宿就能在住宿附近的车站搭上前往彩虹乐园的列车。",
  },
  {
    label: "涩谷美食与文化半日徒步游",
    ctaLabel: "查看美食徒步游 →",
    url: klookFor(shibuyaFoodCultureWalkingTour.url, LOCALE),
    why: "按产品页面的估计，一日护照游玩 3 到 5 小时，剩下的半天可以安排在东京市区参加有导游的半日游。",
  },
  {
    label: "东京湾日落游船",
    ctaLabel: "查看东京湾日落游船 →",
    url: klookFor(tokyoBaySunsetCruise.url, LOCALE),
    why: "傍晚出航，经过彩虹大桥和东京塔，正好赶上亮灯时分，适合上午去彩虹乐园的那天晚上。",
  },
  {
    label: "成田机场利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "大件行李放在巴士行李舱，直达东京市区各站点的机场巴士，适合去乐园前一天抵达日本时使用；预订前请确认巴士是否在你的住宿地点附近设有停靠站。",
  },
];

const tourPicks = [
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "东京观光巴士一日游",
    desc: "游览皇居外苑、浅草和东京晴空塔，提供多语言语音导览",
  }),
  withKlookLocale(warnerBrosStudioTourTokyo, LOCALE, {
    title: "东京华纳兄弟影城之旅：哈利波特制作过程",
    desc: "位于丰岛园的影城导览，指定日期和入场时间的门票，可用日本境外发行的银行卡预订",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "三丽鸥彩虹乐园门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnSanrioPurolandTicketsPage({ updated }: { updated: PageUpdated }) {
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
            三丽鸥彩虹乐园（Sanrio Puroland）各类门票的 2026 年官方价格、优先入场券 PUROPASS 能做什么、线上还是现场购票，以及游玩需要多长时间。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方价格", "室内主题乐园"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026 年三丽鸥彩虹乐园门票，成人一日护照 ¥3,900 到 ¥6,900，儿童（3–17 岁）或老年人（65 岁及以上）¥2,800 到 ¥5,800，按官方日历上的到访日期定价。线上购买的官方 e-Passport 比现场价格便宜 ¥100，并包含每位游客都需要的入园预约；当天现场购票仍需另行预约入园，但预约名额可能已满。减少排队的优先入场券是 PUROPASS 优先入场，每人 ¥1,500，需在护照之外另购；约 4 小时可以看一场巡游和两场剧场演出。12 月 7 日（周一）营业时间为 {OPEN_TODAY}。以上为官方数据，{CHECKED}核实。
          </p>
        </section>

        <Disclosure />

        {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
        <KlookDeals ids={["code-yearendjpatt5"]} locale="zh-cn" />
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            在 Klook 查看所选日期的三丽鸥彩虹乐园门票 →
          </KlookLink>
          <GygCompareButton slug={GYG_SLUG} listing={gygSanrioPuroland} />
        </div>

        <KlookSameDayCards heading="订了彩虹乐园，同一趟旅行的住宿和上网也一起准备" cards={answerCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速回答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>现场购买一日护照（成人）</p>
                <p className={styles.verdictStatValue}>¥3,900–¥6,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>线上官方 e-Passport</p>
                <p className={styles.verdictStatValue}>比现场便宜 ¥100</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>另外需要</p>
                <p className={styles.verdictStatValue}>入园预约</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>从新宿出发</p>
                <p className={styles.verdictStatValue}>约 30 分钟（京王线）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>简单来说：</strong>价格由日期决定，而不是由购票渠道决定。打开彩虹乐园的日历，如果行程允许，可选择票价较低的日期，每位成人最多可省 ¥3,000。出发前买好护照；如果不是已包含入园预约的官方 e-Passport，请另行预约同一天入园，没有预约就不能入园。{CHECKED}在 puroland.jp 核实。
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看三丽鸥彩虹乐园门票 →
            </KlookLink>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            现场购买的成人一日护照 ¥3,900 到 ¥6,900，儿童与老年人一日护照 ¥2,800 到 ¥5,800，按到访日期定价；从优先入场券 PUROPASS 到 VIP 导览，其他都是在护照之外另购的项目。
          </p>
          <Table
            head={["门票种类", "官方价格区间", "购票渠道"]}
            rows={ticketTypeRows.map((r) => [r.ticket, r.price, r.where])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 价格日历", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 官方 e-Passport", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
              { label: "puroland.jp 海外游客页面（销售合作伙伴）", href: "https://www.puroland.jp/language/" },
              { label: "puroland.jp VIP Tours", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看所选日期的三丽鸥彩虹乐园门票 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ margin: "1.5rem 0 1rem" }}>
            下表按平日和周末整理日历上 2026 年 12 月 7 日至 2027 年 2 月 28 日的当天售票处价格，12 月 28 日至 1 月 5 日按周末计算。2027 年 3 月的价格尚未在日历上公布。
          </p>
          <Table
            head={["门票（现场价格）", "平日", "周末与法定节假日", "2026 年 8 月 1 日起的完整价格区间"]}
            rows={priceRows.map((r) => [r.ticket, r.weekday, r.weekend, r.band])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 价格日历", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 护照价格（2026 年 8 月 1 日调整）", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "puroland.jp 护照一览", href: "https://www.puroland.jp/passport/list/" },
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            年票 18 岁及以上 ¥23,000（电子）或 ¥25,000（卡片），儿童 ¥12,000 或 ¥14,000，部分日期不适用。20 人及以上可享团体价。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>线上与现场</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园门票应该线上买还是现场买？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            线上买，便宜 ¥100：官方 e-Passport 比同一天的现场价格便宜 ¥100，也是唯一包含入园预约的门票。现场价格最大的折扣是官方海外游客优惠券的 ¥200，但仍要在售票处排队，入园预约也要自己办理。
          </p>
          <Table
            head={["购票方式", "成人，平日", "成人，周末与法定节假日", "与现场价格比较", "入园预约"]}
            rows={gateRows.map((r) => [r.way, r.weekday, r.weekend, r.saving, r.reservation])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 价格日历（当天售票处价格）", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 官方 e-Passport", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "puroland.jp 海外游客优惠券", href: "https://www.puroland.jp/language/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            以上为 2026 年 12 月 7 日至 2027 年 2 月 28 日的成人一日护照价格区间。e-Passport 需要 Sanrio+ 账号；优惠券在售票处购买一次一日护照或下午通票时使用，不能与其他优惠券同时使用。如果日文结账页面不接受你的日本境外发行的银行卡，可以选择 Klook 电子凭证。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              比较你出行日期的 Klook 价格 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="与彩虹乐园护照一起预订" cards={compareCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>营业时间</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园的营业时间是几点？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            三丽鸥彩虹乐园按日期在 8:30 到 10:00 之间开园，17:00 或 18:00 闭园：截至 2027 年 1 月，周末和法定节假日为 8:30–18:00，2 月起 10:00 开园。部分周三和周四是闭园日，购票前请先确认日期。
          </p>
          <Table head={["日期", "平日", "周末与法定节假日"]} rows={hoursRows.map((r) => [r.period, r.weekday, r.weekend])} />
          <LastChecked
            sources={[
              { label: "puroland.jp 日程与日历", href: "https://www.puroland.jp/schedule/" },
              { label: "puroland.jp 购票说明", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "puroland.jp 交通指南", href: "https://www.puroland.jp/access/" },
            ]}
          />
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>预约</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园门票需要提前买吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            入园预约需要提前办理：没有当天的入园预约，即使有护照也不能入园。售票处当天也卖护照，但当天的预约名额只在还有余位时才有，所以请在出发前订好。官方 e-Passport 一次购买就同时包含护照和入园预约。
          </p>
          <Table
            head={["购票方式", "时间", "取消与入园规定"]}
            rows={bookingRows.map((r) => [r.route, r.when, r.rule])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 购票说明", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "puroland.jp 护照一览", href: "https://www.puroland.jp/passport/list/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>怎么选：</strong>如果日文结账页面接受你的银行卡，选官方 e-Passport；如果不接受，或你想在付款前用中文看清取消条款，选 Klook 电子凭证。无论哪种，能否入园取决于入园预约。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看三丽鸥彩虹乐园可选日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>优先入场</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园的优先入场券值得买吗？</h2>
          <p className={styles.bodyText}>
            周末或法定节假日通常值得。彩虹乐园官方的优先入场产品是 PUROPASS：优先入场每人 ¥1,500（两人 ¥2,500），可比普通游客更早进入园区，剧场和游乐设施的优先券当天在园内出售。乐园根据预计客流量制定每日票价，所以 ¥5,600 以上的日子先入园的效果最明显；在接近 ¥3,900 的平日，作用就小得多。
          </p>
          <p className={styles.bodyText}>
            付款前要知道三件事。PUROPASS 不含入园，所以仍需要护照和入园预约。提前销售的优先券通过需要会员账号的 Lawson Ticket 出售，数量有限，过了指定时间即失效，且不能退款。巡游座位是另一种 PUROPASS，¥1,000（A 席或站位）到 ¥3,000（第一排）。代理平台现在也在卖“优先入场”的彩虹乐园门票：付款前请确认产品是否包含 PUROPASS 优先入场，还是只有护照，以及是否包含入园预约。最高档是官方海外游客页面上标为新推出的 VIP Tours（VIP 导览）：日语或英语专属导游陪同最多 5 小时，含优先通道、巡游指定座位和自助餐，3 人以内 ¥400,000 起，每天限 1 组，需申请。{CHECKED}在 puroland.jp 核实。
          </p>
          <LastChecked
            sources={[
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
              { label: "puroland.jp VIP Tours", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步骤</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园门票怎么买？</h2>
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
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>人流</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园什么时候最拥挤？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            查看票价日历最准确：彩虹乐园按预计游客量为每天定价，价格处于区间上限的日子，就是乐园预计人最多的日子。
          </p>
          <Table head={["信号", "含义", "该怎么做"]} rows={busyRows.map((r) => [r.signal, r.meaning, r.action])} />
          <LastChecked
            sources={[
              { label: "puroland.jp 价格调整公告", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "puroland.jp 海外游客页面", href: "https://www.puroland.jp/language/" },
              { label: "puroland.jp 日程", href: "https://www.puroland.jp/schedule/" },
            ]}
          />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>选择护照</span>
          <h2 className={styles.sectionTitle}>一日护照、下午通票，还是换个日期？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <BookingEsimCard lead="订好彩虹乐园了吗？抵达日本前先准备好上网。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>从新宿怎么去三丽鸥彩虹乐园？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从新宿搭开往桥本的京王线特急到京王多摩中心站，约 30 分钟，IC 卡 ¥356，再步行约 5 分钟到乐园。小田急线和多摩单轨电车也停靠多摩中心站。
          </p>
          <Table
            head={["出发地", "路线", "时间", "票价（成人）"]}
            rows={accessRows.map((r) => [r.from, r.route, r.time, r.fare])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 交通指南", href: "https://www.puroland.jp/access/" },
              { label: "puroland.jp 海外游客页面", href: "https://www.puroland.jp/language/" },
              { label: "keio.co.jp 新宿站票价表", href: "https://www.keio.co.jp/global/routes/stations/shinjuku/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            两家铁路公司也出售包含入园护照的交通套票：京王 Amusement Passport 只在京王线和井之头线车站当天出售，在一日护照之外附送京王线与井之头线一日乘车券，在乐园售票处兑换；小田急则出售附小田急线往返车票的 EMot e-passport。无论哪种，入园预约仍需另外办理。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            这些路线都不属于东京地铁或都营地铁，所以{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-subway-ticket" style={officialLink}>
              东京地铁通票
            </Link>{" "}
            不能用于这段行程。京王线或小田急线的车费请用 IC 卡支付；用哪张卡可以看{" "}
            <Link href="/zh-cn/guides/transport/tokyo-transportation" style={officialLink}>
              东京交通指南
            </Link>
            。
          </p>
        </section>

        <KlookTripPrep
          label="相关预订推荐"
          heading="去彩虹乐园那天，还有什么值得预订？"
          intro="游玩彩虹乐园大约需要半天，园区位于多摩中心，且为室内乐园，接下来可以安排住宿及当天剩余半天的行程。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>需要的时间</span>
          <h2 className={styles.sectionTitle}>三丽鸥彩虹乐园需要玩多久？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            约 4 小时足够看一场巡游和两场剧场演出（KAWAII KABUKI 与 beyond words）；想看两场巡游就待一整天。下面的时间来自 2026 年 12 月 7 日（周一，9:00–18:00 营业）和 12 月 12 日（周六，8:30–18:00）的官方日程，两天的演出时间相同；演出时间按日期变化，请查看你到访当天的日程。
          </p>
          <Table
            head={["游玩时长", "可安排的内容（2026 年 12 月 7 日与 12 日日程）", "门票"]}
            rows={dayPlanRows.map((r) => [r.slot, r.plan, r.ticket])}
          />
          <LastChecked sources={[{ label: "puroland.jp 日程", href: "https://www.puroland.jp/schedule/" }]} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>成人</span>
          <h2 className={styles.sectionTitle}>成人去三丽鸥彩虹乐园值得吗？</h2>
          <p className={styles.bodyText}>
            如果你喜欢 Hello Kitty（凯蒂猫）等三丽鸥角色，就值得：一天的内容以剧场演出、巡游和角色见面为主，而不是刺激的游乐设施，而且全部在室内。18–64 岁成人要付 ¥3,900 到 ¥6,900 的一日护照全价，想省钱可以选平日或 Afternoon Passport。
          </p>
          <p className={styles.bodyText}>
            因为在室内，下雨取消的行程也很适合改到这里。如果行程里只安排一天东京主题乐园，{" "}
            <Link href="/zh-cn/guides/attractions/things-to-do-tokyo" style={officialLink}>
              东京自由行景点
            </Link>{" "}
            比较了迪士尼和其他需要预订的景点，{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={officialLink}>
              东京亲子行程（英文）
            </Link>{" "}
            则给彩虹乐园安排了完整的一天。
          </p>
        </section>

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="彩虹乐园那天的另外半天"
          intro="按产品页面的估计，彩虹乐园游玩 3 到 5 小时，当天仍有不少时间可安排其他行程，而且这两项都可以用购买护照的同一个 Klook 账号预订。如果你的行程以角色主题乐园为主而不是寺庙，位于练马的哈利波特影城是东京最适合搭配的第二站。"
          tours={tourPicks}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            东京西部的另一个乐园：
            <Link href="/guides/attractions/yomiuriland-tickets" hrefLang="en" style={linkStyle}>
              读卖乐园门票（英文）
            </Link>
            ，介绍一日通票（One-Day Pass）和傍晚的 After Pass。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            三丽鸥的第二座乐园，位于大分的
            <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>
              三丽鸥和谐乐园（英文）
            </Link>
            ，一日护照 ¥3,600 或 ¥4,200。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            姆明迷可以去埼玉县饭能市的
            <Link href="/guides/attractions/moominvalley-park-tickets" hrefLang="en" style={linkStyle}>
              姆明山谷主题公园（英文）
            </Link>
            ，提前购买的一日通票 ¥3,900。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            哆啦A梦迷可以去
            <Link href="/guides/attractions/fujiko-f-fujio-museum-tickets" hrefLang="en" style={linkStyle}>
              藤子·F·不二雄博物馆（哆啦A梦博物馆）（英文）
            </Link>
            ，成人 ¥1,000，需提前购买指定入场时间的门票。
          </p>
        </section>

        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "东京亲子 5 日行程（2026）（英文）" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "吉卜力公园门票（2026）：价格、开售时间与海外购票方式（英文）" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "日本乐高乐园门票（2026）：价格、营业时间与值不值得去（英文）" },
            { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", title: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买" },
            { href: "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "东京哈利波特影城门票 2026：价格、套票与购票方式" },
            { href: "/zh-cn/guides/attractions/fuji-q-highland-tickets", title: "富士急乐园门票 2026：一日通票价格、免费入园与优先券" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "东京塔门票（2026）：价格、Main Deck 与 Top Deck（英文）" },
            { href: "/zh-cn/guides/attractions/things-to-do-tokyo", title: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去" },
            { href: "/zh-cn/guides/attractions/tokyo-subway-ticket", title: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起" },
            { href: "/zh-cn/guides/transport/tokyo-transportation", title: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>出发前先买好护照</h2>
            <p className={styles.ctaBannerDesc}>
              Klook 以中文结账页面和电子门票销售三丽鸥彩虹乐园门票，如果日本景点网站不接受你的银行卡，可以用 Klook 购买。别忘了登记同一天的入园预约。
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              查看三丽鸥彩虹乐园门票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
