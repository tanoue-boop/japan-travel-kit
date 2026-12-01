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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriCityCruise,
  osakaAmazingPass,
  osakaPrivateWalkingTour,
  shinsekaiNightFoodTour,
  teamlabBotanicalGardenOsakaTicket,
  teamlabBotanicalTripPrep,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/attractions/teamlab-botanical-garden-osaka-tickets, added
// 2026-12-01 (task jtk-20261201-TR01). Mirrors the English page section by section: lead answer,
// quick answer, price, hours, winter, booking rules, rain, trip prep, Osaka vs the two Tokyo
// venues, access, steps, FAQ (5), tour picks, related guides and the closing banner. Every figure,
// date and source is the English page's (teamlab.art exhibition page and FAQ, metronine.osaka, JMA
// normals, read 29 Nov 2026); nothing first-hand. Title term: teamLab 长居植物园 — the name the
// Simplified guides (bring-you.info/zh-hans, livejapan zh-cn) use; Borderless is teamLab 无界 as on
// the other zh-cn teamLab pages.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets";
const TITLE = "teamLab 长居植物园门票 ¥1,800：冬季开放时间";
const H1 = "teamLab 长居植物园（大阪）门票 ¥1,800，冬季开放时间 18:00–21:30（2026）";
const DESC =
  "teamLab 长居植物园门票成人 ¥1,800、6～15 岁 ¥500。2027 年 1 月 31 日前 18:00–21:30，2 月 1～8 日闭园。";

const CHECKED_ISO = "2026-11-29";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/botanicalgarden/";

const TEAMLAB_URL = klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "成人（16 岁及以上）", advance: "¥1,800", door: "¥2,000（+¥200）" },
  { ticket: "6～15 岁", advance: "¥500", door: "¥600（+¥100）" },
  { ticket: "残障人士优惠", advance: "¥900", door: "¥1,000（+¥100）" },
  { ticket: "学龄前儿童", advance: "免费", door: "免费" },
];

const hoursRows = [
  { period: "2026 年 11 月 9 日至 2027 年 1 月 31 日（当前）", open: "18:00–21:30", last: "20:30" },
  { period: "2026 年 12 月 14 日、2027 年 1 月 18 日", open: "闭园", last: "—" },
  { period: "2027 年 2 月 1～8 日", open: "闭园", last: "—" },
  { period: "2027 年 2 月 9～28 日", open: "18:30–21:30", last: "20:30" },
];

const bookingRows = [
  {
    q: "现场能买票吗？",
    a: "能，但只卖当天的门票，而且更贵：现场购票成人加 ¥200，儿童与残障人士优惠票加 ¥100。官方页面还说明现场门票可能售罄，所以现场购票只适合作为备选。",
  },
  {
    q: "可以改日期吗？",
    a: "在官网购买的门票可以，最多改 3 次，截止时间是门票上的入场日当天 21:00。其他购票渠道有各自的规定，付款前请先看清结算页面的条款。",
  },
  {
    q: "可以取消吗？",
    a: "在官网购买的门票可以取消，须在预定入场日当天 21:00 前完成。其他购票渠道同样按各自的规定处理。",
  },
  {
    q: "票价会随日期变化吗？",
    a: "会。teamLab 表示采用浮动票价制度，所以 ¥1,800 是公布的成人票价，并不固定。你那天的票价请在结算页面确认。",
  },
  {
    q: "哪些日子闭园？",
    a: "官方页面标注闭园日为不定期：2026 年 12 月 14 日、2027 年 1 月 18 日，以及 2027 年 2 月 1～8 日整整一周。没有固定的每周闭园日，请在官方日历上确认你的日期，不要自行推断。",
  },
];

const venueRows = [
  {
    venue: "teamLab 长居植物园（teamLab Botanical Garden Osaka）",
    where: "大阪市东住吉区 长居植物园",
    indoors: "户外，位于正常开放的植物园内",
    when: "仅夜间开放：2027 年 1 月 31 日前 18:00–21:30，2027 年 2 月 9 日起 18:30–21:30",
    adult: "¥1,800（浮动票价）",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "东京 丰洲",
    indoors: "室内，需赤脚，有涉水区域",
    when: "白天与傍晚，每 30 分钟一个入场时段",
    adult: "¥3,800 起",
  },
  {
    venue: "teamLab 无界",
    where: "东京 麻布台之丘",
    indoors: "室内，由多个房间组成的迷宫",
    when: "白天与傍晚，指定时段入场或 Flexible Pass",
    adult: "¥3,400 起",
  },
];

const steps = [
  {
    title: "先确认你的日期是不是闭园日",
    desc: "这是第一步。官方页面逐一公布闭园日：2026 年 12 月 14 日、2027 年 1 月 18 日和 2027 年 2 月 1～8 日，请确认你要去的那天晚上，不要默认当天开放。",
  },
  {
    title: "查看你所在期间的开放时间，而不是“平时”的时间",
    desc: "这是随日落开门的夜间场馆，开放时间一年中会变化。2026 年 11 月 9 日至 2027 年 1 月 31 日为 18:00–21:30，最晚入场时间 20:30；2027 年 2 月 9～28 日改为 18:30 开门。真正要赶的是最晚入场时间，而不是闭园时间。",
  },
  {
    title: "提前购票，不要到现场再买",
    desc: "提前购买的成人票 ¥1,800，现场 ¥2,000；儿童票 ¥500，现场 ¥600。官方页面还提醒当天门票可能售罄，提前购票就不用担心这一点。",
  },
  {
    title: "根据银行卡和行程选择购票渠道",
    desc: "官方售票网站可在入场日 21:00 前最多改期 3 次，如果你的大阪行程还没定，这是最灵活的选择。Klook 支持日本境外发行的银行卡付款，既单独出售门票，也有搭配关西机场出发的 JR HARUKA 单程车票的套票。",
  },
  {
    title: "穿适合夜间公园的衣服，并查看天气预报",
    desc: "整个展览都在户外。teamLab 建议根据季节和天气穿衣，FAQ 也说明下雨照常开放；但如果发布暴风、暴雨或雷暴警报，可能推迟开门或闭园，当天请查看天气预报。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "teamLab 长居植物园门票多少钱？",
    a: `teamLab 官方页面标注 16 岁及以上成人 ¥1,800、6～15 岁 ¥500，残障人士优惠 ¥900，学龄前儿童免费。teamLab 采用浮动票价，价格可能随日期变化；在现场购票成人贵 ¥200、儿童贵 ¥100。最近核实日期 ${CHECKED_ISO}。`,
  },
  {
    q: "teamLab 长居植物园的开放时间是几点？",
    a: `2026 年 11 月 9 日至 2027 年 1 月 31 日的开放日为 18:00–21:30，最晚入场时间 20:30（${CHECKED_ISO} 核实官方时间表）。2027 年 2 月 9～28 日改为 18:30 开门，同样 21:30 闭园。过了最晚入场时间就不能入园。`,
  },
  {
    q: "teamLab 长居植物园冬天开放吗？",
    a: "开放。12 月和 1 月都是 18:00–21:30，2027 年 2 月 9 日起为 18:30–21:30。例外是公布的闭园日：2026 年 12 月 14 日、2027 年 1 月 18 日，以及 2027 年 2 月 1～8 日整整一周。展览全在户外，按日本气象厅 1991–2020 年平年值，大阪 1 月的日最低气温平均为 3.0°C，请准备能在户外待 1 小时以上的衣服。",
  },
  {
    q: "teamLab 长居植物园下雨开放吗？",
    a: `开放。teamLab 官方 FAQ 说明下雨照常开放，但可能根据现场情况闭园或临时关闭。如果发布暴风警报、暴雨警报或雷暴注意报，可能推迟开门或闭园。最近核实日期 ${CHECKED_ISO}。`,
  },
  {
    q: "teamLab 长居植物园需要提前购票吗？",
    a: "不需要，现场出售当天门票。不过提前购票成人便宜 ¥200、儿童便宜 ¥100，teamLab 官方页面也提醒现场门票可能售罄。在官网购买的门票可在入场日 21:00 前最多改期 3 次，所以提前购票对行程灵活性影响很小。",
  },
];

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "大阪周游卡",
    ctaLabel: "在 Klook 查看大阪周游卡 →",
    why: "庭园是夜间场馆，门票也要另外买，所以需要安排的是入园前的时间。大阪周游卡可免费进入市内 40 多处设施，并可无限次乘坐其间的地铁，包括前往长居的御堂筋线。",
  },
  {
    label: "难波周边酒店",
    ctaLabel: "在 Klook 查看难波酒店 →",
    why: "长居在御堂筋线上直达难波，住在难波的话 21:00 以后回程也只需一趟车、不用换乘；下午还能步行去道顿堀和黑门市场。",
  },
  {
    label: "大阪 Sky Vista 双层巴士半日游",
    ctaLabel: "查看大阪巴士行程 →",
    why: "乘坐敞篷双层巴士的半日游，在 18:00 开门前就会结束，适合晚上已经定好 18:00 入场那天的白天。",
  },
  {
    label: "Klook 日本 eSIM 上网卡",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "入园时要在入口出示二维码，天黑后还要从车站步行 10 分钟到公园；离开酒店 Wi-Fi 之前先准备好手机上网会更方便。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = teamlabBotanicalTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(osakaPrivateWalkingTour, LOCALE, {
    title: "大阪私人半日或一日徒步游",
    desc: "由英语或日语导游带你游览难波和心斋桥一带，路线由你决定的私人行程",
  }),
  withKlookLocale(dotonboriCityCruise, LOCALE, {
    title: "大阪道顿堀城市游船",
    desc: "从太左卫门桥码头出发、经过格力高广告牌的 20 分钟游船，设有沙发式座位，可自带饮料，也可携带宠物",
  }),
  withKlookLocale(shinsekaiNightFoodTour, LOCALE, {
    title: "大阪新世界夜间美食游（当地导游）",
    desc: "17:30–20:30、2～9 人成团的 3 小时拼团行程，走访新世界 5 家店，品尝 15 道菜和 3 杯饮品，包括串炸、土手烧、章鱼烧、关东煮、烤鸡串、煎饺和甜点鲷鱼烧，英语讲解",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "teamLab 长居植物园门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTeamlabBotanicalGardenOsakaPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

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
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            提前购票成人 ¥1,800、6～15 岁 ¥500；2026 年 11 月 9 日至 2027 年 1 月 31 日的开放时间为 18:00–21:30（最晚入场时间 20:30）。最近的车站是大阪地铁御堂筋线长居站，从 3 号出口步行约 10 分钟（teamLab，{CHECKED} 核实）。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票价，已核实", "仅夜间开放", "与 Planets、无界对比"].map((t) => (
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
            <strong>teamLab 长居植物园（teamLab Botanical Garden Osaka）</strong>在 2026 年 11 月 9 日至 2027 年 1 月 31 日的冬季夜晚开放 <strong>18:00–21:30（最晚入场时间 20:30）</strong>，成人门票 <strong>¥1,800</strong>（6～15 岁 <strong>¥500</strong>；浮动票价，现场购票加 ¥200／¥100）。2027 年 2 月 9 日起改为 18:30 开门，2026 年 12 月 14 日、2027 年 1 月 18 日和 <strong>2027 年 2 月 1～8 日</strong>闭园。以上数字来自 teamLab 官方页面，{CHECKED_ISO} 核实。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 购买 teamLab 长居植物园门票 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>信息速览</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人／儿童</p>
                <p className={styles.verdictStatValue}>¥1,800 / ¥500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开放时间（至 2027 年 1 月 31 日）</p>
                <p className={styles.verdictStatValue}>18:00–21:30，最晚入场 20:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>长居站（M26）步行 10 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>现场购票</p>
                <p className={styles.verdictStatValue}>成人 +¥200，可能售罄</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>简单来说：</strong>请提前购票，比现场便宜，现场门票也可能售罄。开放时间请以你的日期所公布的时间为准，不要照搬别处看到的时间，因为这里随日落开门，每隔几周就会调整。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看 teamLab 长居植物园门票 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>teamLab 长居植物园门票多少钱？</h2>
          <p className={styles.bodyText}>
            成人（16 岁及以上）¥1,800、6～15 岁 ¥500、持残障人士手册 ¥900、学龄前儿童免费；当天在现场购票则加 ¥200 或 ¥100。teamLab 把所有付费票种都标为浮动票价，你那天的票价请在结算时确认。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票种", "提前购票", "现场购票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.advance}</td>
                      <td className={styles.tdPrice}>{row.door}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近核实日期：{CHECKED_ISO}，<a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab 长居植物园官方页面（teamlab.art）</a>。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            票价于 {CHECKED} 取自 teamLab 的展览官方页面，同一页面还说明采用浮动票价制度，因此成人票价可能因日期而不同，实际金额以结算页面为准。“现场购票”一栏是该页面公布的加价（成人 +¥200，儿童与残障人士优惠 +¥100），该页面也说明现场只卖当天门票且可能售罄。其他已核实的景点请看
            <Link href="/guides/attractions/japan-attraction-ticket-prices" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景点门票价格表（英文）
            </Link>
            。
          </p>
        </section>

        <BookingEsimCard lead="庭园门票买好了？抵达日本前先准备好手机上网。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>开放时间</span>
          <h2 className={styles.sectionTitle}>teamLab 长居植物园的开放时间是几点？</h2>
          <p className={styles.bodyText}>
            2026 年 11 月 9 日至 2027 年 1 月 31 日为 18:00–21:30，最晚入场时间 20:30。这是随日落开门的夜间场馆，开放时间按期间公布；2027 年 2 月 9～28 日改为 18:30 开门。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["期间", "开放时间", "最晚入场时间"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.period}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.period}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近核实日期：{CHECKED_ISO}，<a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab 长居植物园官方页面（teamlab.art）</a>。官方页面标注闭园日为不定期，并说明开放时间随季节调整；2027 年 2 月 28 日以后的时间尚未公布，请在日历上确认你的日期。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>teamLab 长居植物园冬天开放吗？</h2>
          <p className={styles.bodyText}>
            开放。12 月和 1 月除了公布的闭园日 2026 年 12 月 14 日和 2027 年 1 月 18 日，每天晚上 18:00–21:30 开放。冬季唯一的闭园期是 <strong>2027 年 2 月 1～8 日</strong>，2 月 9 日起改为 18:30 开门。展览全在户外，请准备能在大阪冬夜户外待 1 小时以上的衣服。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看冬季日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票</span>
          <h2 className={styles.sectionTitle}>teamLab 长居植物园需要提前购票吗？</h2>
          <p className={styles.bodyText}>
            不需要，现场出售当天门票。不过提前购票更便宜，也不用担心售罄；而且官网购买的门票最多可改期 3 次，和大多数景点相比，提前购票对行程灵活性的影响更小。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["问题", `teamLab 官方说明（${CHECKED} 核实）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            值得了解的购票渠道有两个。官方售票网站可改期 3 次，还会发送闭园通知邮件；Klook 支持日本境外发行的银行卡付款，既单独出售门票，也有搭配关西机场出发的 JR HARUKA 单程车票的套票，如果抵达日本当晚就去，可以看看。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看门票 →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看大阪周游卡 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>天气</span>
          <h2 className={styles.sectionTitle}>teamLab 长居植物园下雨开放吗？</h2>
          <p className={styles.bodyText}>
            开放。teamLab 官方 FAQ 说明下雨照常开放，但可能根据现场情况闭园或临时关闭。关键在于警报：如果发布暴风警报、暴雨警报或雷暴注意报，可能推迟开门，或当晚闭园。
          </p>
          <p className={styles.bodyText}>
            实际要注意两点。第一，整个展览都在没有遮挡的户外，即使照常开放，下雨的晚上参观感受也完全不同；teamLab 只建议根据季节和天气穿衣。第二，在官方售票网站购票有一个很少有人提到的好处：闭园通知会发到购票时填写的邮箱，你在穿过市区出发前就能知道。日期已定但天气预报不好时，请使用改期功能，而不是到现场再买。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            雨天规定于 {CHECKED} 取自 teamLab 官方 FAQ。冬季前往请注意 18:00 以后在大阪户外待 1 小时的气温：按日本气象厅 1991–2020 年平年值，1 月的日最低气温平均为 3.0°C，月平均气温为 6.2°C。
          </p>
        </section>

        <KlookTripPrep
          label="当天其他安排"
          heading="去长居那天还要订什么？"
          intro="这里 18:00 前不开门，所以要安排的是入园前的下午，以及结束后乘御堂筋线回去的交通。以下是配合在市区南端 18:00 入场的项目。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>对比</span>
          <h2 className={styles.sectionTitle}>长居植物园与 teamLab Planets、无界对比</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果只选一个，请按你住宿的城市决定，三者并不能互相替代。大阪这家在户外、仅夜间开放，票价不到一半；东京两家在室内、白天也开放，由房间而不是步道构成。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["场馆", "地点", "室内或户外", "开放时间", "成人票价"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.indoors}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            大阪的数据于 {CHECKED} 核实；东京两家的票价来自
            <Link href="/zh-cn/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Planets 攻略
            </Link>
            和
            <Link href="/zh-cn/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 无界攻略
            </Link>
            ，各有各的核实日期。三家都按日期定价，所以各数字都是最低价。接下来去京都的话，
            <Link href="/guides/attractions/teamlab-kyoto-tickets" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Biovortex 京都门票攻略（英文）
            </Link>
            介绍了距京都站步行 7 分钟、9:00–21:00 开放的室内美术馆。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎么去 teamLab 长居植物园？</h2>
          <p className={styles.bodyText}>
            乘御堂筋线到长居站（M26），从 3 号出口步行约 10 分钟，这是大阪地铁官方公布的步行时间。展览位于市区南端东住吉区长居公园 1-23、长居公园内的长居植物园。
          </p>
          <p className={styles.bodyText}>
            御堂筋线让这趟夜间行程很轻松：难波、心斋桥、梅田都在这条线上，去程和回程都只需一趟车、不用换乘，夜里回程也很方便。
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            介绍了线路和 IC 卡票价，
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿攻略（英文）
            </Link>
            说明了为什么值得多花一点住在御堂筋线沿线。如果下午先在难波，20 分钟的
            <Link href="/zh-cn/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              道顿堀游船
            </Link>
            从 11:00 起每 30 分钟从太左卫门桥码头出发。如果当天从关西机场抵达，
            <Link href="/guides/transport/osaka-airport-transfer" hrefLang="en" style={linkStyle}>
              大阪机场交通攻略（英文）
            </Link>
            比较了 HARUKA 和 Rapi:t；Klook 也有这张门票搭配 HARUKA 单程车票的套票，适合抵达当天使用。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>购票步骤</span>
          <h2 className={styles.sectionTitle}>teamLab 长居植物园怎么购票？</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 teamLab 长居植物园门票 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="入园前的下午与结束后的晚上"
          intro="18:00 入场的话，前面还有一整个大阪的下午；选较晚的时段，结束后也会想吃点东西。以下三项都能用购买门票的同一个 Klook 账号预订。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福冈门票 2026：票价、时间与购票（英文）" },
            { href: "/zh-cn/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 门票（2026）：票价、时间与预约方式" },
            { href: "/zh-cn/guides/attractions/teamlab-borderless-tickets", title: "teamLab Borderless（无界美术馆）门票（2026）：票价、时段预约与购票渠道" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景点（2026）：周游卡划算与不划算的地方（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪两天行程（2026）：逐日安排与要订的项目（英文）" },
            { href: "/zh-cn/guides/attractions/osaka-attractions-pass", title: "大阪周游卡 2026：价格、行程与是否划算" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿 2026：难波、梅田、环球影城区域对比（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地铁、电车与 IC 卡（英文）" },
            { href: "/guides/attractions/japan-attraction-ticket-prices", title: "日本景点门票价格 2026：官方票价与购票规则（英文）" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>趁现场门票售罄前先购票</h2>
            <p className={styles.ctaBannerDesc}>
              提前购买的成人票 ¥1,800，现场 ¥2,000，teamLab 官方页面也提醒当天门票可能售罄。Klook 支持日本境外发行的银行卡付款，既单独出售门票，也有搭配关西机场出发的 JR HARUKA 单程车票的套票。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 teamLab 长居植物园门票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
