import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  jrEastPass,
  klookEsim,
  mountZaoDestinationUrl,
  whereToStayTokyoAreas,
  zaoGinzanDayTourFromSendai,
  zaoGinzanTwoDayOnsenTour,
  zaoSnowMonsterIlluminationTour,
  zaoTwoDayTourFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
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

// Mirrors the English guide (pages/guides/attractions/zao-snow-monsters-tour.tsx) as of 21 December 2026 (task
// jtk-20261221-TR03), section for section. Every figure is the English page's (zaoropeway.co.jp,
// yamagatakanko.com, yamagatakotsu.jp and japan.travel, read 9 Nov 2026); nothing is added. Title term:
// 藏王树冰 一日游 with 攻略 (Singapore / Malaysia). Klook keeps aid=119070 (no spare ad id on 21 Dec 2026).

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/zao-snow-monsters-tour";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "藏王树冰一日游" }];

const CHECKED = dateLabel("2026-11-09", LOCALE);

const DAY_TOUR_URL = klookFor(zaoGinzanDayTourFromSendai.url, LOCALE);
const NIGHT_TOUR_URL = klookFor(zaoSnowMonsterIlluminationTour.url, LOCALE);
const TWO_DAY_ONSEN_URL = klookFor(zaoGinzanTwoDayOnsenTour.url, LOCALE);
const TWO_DAY_TOKYO_URL = klookFor(zaoTwoDayTourFromTokyo.url, LOCALE);
const JR_EAST_URL = klookFor(jrEastPass.url, LOCALE);
const ZAO_ALL_URL = klookFor(mountZaoDestinationUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const ropewayRows = [
  { leg: "藏王山麓站 → 地藏山顶站（1,661 m），往返", adult: "¥4,400", child: "¥2,200", note: "可观赏树冰的山顶站。单程 ¥2,200／¥1,100" },
  { leg: "藏王山麓站 → 树冰高原站（1,331 m），往返", adult: "¥2,200", child: "¥1,100", note: "仅到中途换乘站。单程 ¥1,200／¥600" },
  { leg: "山麓线（下段）", adult: "8:30–17:00", child: "7 分钟", note: "运营时间可能变动" },
  { leg: "山顶线（上段）", adult: "8:45–16:45", child: "10 分钟", note: "运营时间可能变动" },
  { leg: "当天往返山顶的末班上行缆车", adult: "藏王山麓站 16:00", child: "—", note: "天气恶劣时缆车可能停运" },
];

const accessRows = [
  {
    from: "东京",
    route: "乘山形新干线到山形站，再换乘前往藏王温泉的巴士",
    time: "列车约 2.5 小时，再乘巴士约 40–45 分钟并步行 10 分钟",
    fare: "巴士成人 ¥1,200、儿童 ¥600。本页未列新干线票价",
    source: "japan.travel；yamagatakotsu.jp；yamagatakanko.com",
  },
  {
    from: "山形站",
    route: "山形交通巴士到藏王温泉巴士总站",
    time: "根据时刻表，各班车约需 36–40 分钟（STAY YAMAGATA 标注 45 分钟）；每天 13 班，6:50–18:55",
    fare: "成人 ¥1,200、儿童 ¥600，无往返票价优惠",
    source: "travel.yamagatakotsu.jp；yamagatakanko.com",
  },
  {
    from: "仙台",
    route: "冬季高速巴士，仙台站东口 → 藏王温泉（需提前预订座位）",
    time: "1 小时 25 分钟（2025-26 时刻表 8:00 → 9:25）",
    fare: "2025-26 冬季成人票价 ¥2,500。2026-27 时刻表尚未发布在运营方网页上",
    source: "yamagatakotsu.jp",
  },
  {
    from: "藏王温泉巴士总站",
    route: "步行到藏王山麓站（藏王缆车）",
    time: "约 10 分钟",
    fare: "—",
    source: "yamagatakanko.com",
  },
];

const tourRows = [
  {
    tour: "银山温泉＆藏王树冰一日游",
    from: "仙台",
    days: "1 天",
    includes: "乘坐藏王缆车观赏树冰、游览银山温泉，行程名称注明含午餐",
    night: "否",
    url: DAY_TOUR_URL,
  },
  {
    tour: "树冰夜间亮灯之旅",
    from: "仙台站",
    days: "傍晚出发，商品页标注 6 小时",
    includes: "往返接送，并乘坐配有暖气的 Nightcruiser 雪地车，穿行于灯光照亮的树冰之间；无英语导游",
    night: "是",
    url: NIGHT_TOUR_URL,
  },
  {
    tour: "银山温泉、藏王、狐狸村二日游",
    from: "请查看商品页",
    days: "2 天 1 晚",
    includes: "温泉酒店住宿一晚（含早晚餐）、树冰、银山温泉、藏王狐狸村",
    night: "否",
    url: TWO_DAY_ONSEN_URL,
  },
  {
    tour: "东京出发二日游（含山寺）",
    from: "东京",
    days: "2 天",
    includes: "银山温泉、树冰、山寺、藏王狐狸村",
    night: "否",
    url: TWO_DAY_TOKYO_URL,
  },
];

const faqItems = [
  {
    q: "藏王树冰什么时候能看到？",
    a: `12 月到 3 月初，2 月树冰规模最大。藏王缆车官网说明，树冰于 11、12 月开始形成，1 月逐渐增大，2 月达到最大规模，3 月融化；山形县官方旅游网站标注 12 月到 2 月，2 月为最佳观赏期。${CHECKED}确认。`,
  },
  {
    q: "藏王树冰在哪里看？",
    a: "在山形县藏王温泉的藏王缆车。先乘山麓线（7 分钟）到树冰高原站，再换乘山顶线（10 分钟）到海拔 1,661 m 的地藏山顶站，树冰就在那里。往返山顶的缆车票价为成人 ¥4,400、儿童 ¥2,200。",
  },
  {
    q: "从东京到藏王树冰怎么去？",
    a: "乘山形新干线到山形站（约 2.5 小时），再乘山形交通巴士到藏王温泉巴士总站（¥1,200，约 40–45 分钟），然后步行约 10 分钟到缆车站。如果当天往返，能在山顶停留的时间很短，所以从东京出发的游客大多住一晚，或参加二日游。",
  },
  {
    q: "藏王和银山温泉可以在一天内游览吗？",
    a: "从仙台出发可以：银山温泉＆藏王树冰一日游在一天内游览两地。从东京出发的话，Klook 上涵盖两地的行程均为二日游。",
  },
  {
    q: "缆车因大风停运怎么办？",
    a: "缆车官方说明天气恶劣时可能停运。仙台出发一日游的商品页写明，届时行程改为藏王温泉足汤，并退还 ¥3,000 的缆车费用；如果无法预约藏王缆车，则改乘藏王中央缆车。各行程的条件不同，请查看你所选日期的商品页。",
  },
  {
    q: "看树冰要穿什么？",
    a: "需要全套冬季防寒装备。藏王缆车标注 1、2 月山顶平均气温为 -10 至 -15 °C，并请游客做好充分的防寒准备：保暖防水的外套、帽子、手套，以及防滑的靴子。",
  },
  {
    q: "夜间亮灯值得去吗？",
    a: "与白天相比，是另一种不同的景色：天黑后，灯光会照亮树冰，雪地车 Nightcruiser 会开进树冰之间。仙台出发的夜间亮灯之旅含往返接送。目前查到的官方资料还没有公布 2026-27 的亮灯日期，请查看你所选日期的商品页。",
  },
  {
    q: "藏王树冰之旅适合带孩子吗？",
    a: "缆车有儿童票（往返山顶 ¥2,200，适用于小学生）。规划时最需要考虑的是山顶的寒冷；各行程的年龄规定不同，预订前请查看商品页。",
  },
];

const sameTripItems: KlookTripPrepItem[] = [
  {
    label: "东京出发二日游：银山温泉、藏王树冰、山寺、狐狸村",
    ctaLabel: "查看东京出发二日游 →",
    url: TWO_DAY_TOKYO_URL,
    why: "从东京当天往返，能在山顶停留的时间太短，结合银山温泉的二日游更合适。",
  },
  {
    label: "JR 东日本铁路周游券（JR EAST PASS，连续 5 天或 10 天）",
    ctaLabel: "查看 JR EAST PASS →",
    url: JR_EAST_URL,
    why: "自由行的话，从东京出发的山形新干线和前往仙台的东北新干线都是 JR 东日本的线路。",
  },
  {
    label: "东京站、丸之内周边酒店",
    ctaLabel: "在 Klook 查看东京站酒店 →",
    url: klookFor(whereToStayTokyoAreas[1].url, LOCALE),
    why: "前往山形和仙台的新干线都从东京站出发，赶早班车的前一晚住在这一带最方便。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "缆车是否运行取决于当天的风力，行程运营方的通知、缆车运行状况页面和巴士时刻都要用手机查看。",
  },
];

const TITLE = "藏王树冰 一日游攻略 2026-27：最佳季节、缆车、交通与夜间亮灯";
const DESC =
  "藏王树冰一日游攻略：山形藏王温泉树冰的最佳季节、往返山顶 ¥4,400 的缆车、从东京和仙台出发的交通、夜间亮灯，以及仙台出发一日游与东京出发二日游的比较。";

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

export default function ZhCnZaoSnowMonstersTourPage({ updated }: { updated: PageUpdated }) {
  const month = monthLabel(updated.iso, LOCALE);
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
          <p className={styles.eyebrow}>{month}更新</p>
          <h1 className={styles.heroTitle}>
            藏王树冰 一日游攻略 2026-27：<br />最佳季节、缆车、交通与行程选择
          </h1>
          <p className={styles.heroSubtitle}>
            山形县藏王的树冰（Snow Monster）位于需乘坐两段缆车才能到达的山顶。本页整理季节、票价、从东京和仙台出发的交通，以及四种行程。
          </p>
          <div className={styles.heroBadges}>
            {[`${month}更新`, "官方票价与时间，注明确认日期", "东京与仙台出发交通", "行程比较"].map((t) => (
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
            <span className={styles.verdictLabel}>要点速览</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>季节</p>
                <p className={styles.verdictStatValue}>12 月至 3 月初，2 月为最佳观赏期</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>地点</p>
                <p className={styles.verdictStatValue}>藏王缆车地藏山顶站（1,661 m）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>缆车</p>
                <p className={styles.verdictStatValue}>成人往返 ¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>从东京出发</p>
                <p className={styles.verdictStatValue}>二日游，或新干线＋巴士</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>藏王树冰之旅</strong>的目的地是山形县的藏王温泉，每年<strong>12 月至 3 月初</strong>，这里都可以观赏到树冰（<em>juhyo</em>），<strong>2 月树冰规模最大</strong>。观赏树冰需乘坐<strong>藏王缆车</strong>前往山顶：下段缆车约 7 分钟，上段约 10 分钟，到达海拔 1,661 m 的地藏山顶站，成人往返 <strong>¥4,400</strong>（zaoropeway.co.jp，{CHECKED}确认）。从东京乘新干线约 2.5 小时，再乘巴士 40–45 分钟，如果当天往返，能在山顶停留的时间很短，所以一般会选<strong>仙台出发一日游</strong>或<strong>东京出发二日游</strong>，两种行程均包含银山温泉。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                仙台出发一日游 →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                东京出发二日游 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>季节</span>
          <h2 className={styles.sectionTitle}>藏王树冰什么时候能看到？</h2>
          <p className={styles.bodyText}>
            <strong>12 月到 3 月初，2 月最佳。</strong>藏王缆车官网说明了树冰的形成过程：雪云中的过冷水滴在 11、12 月冻结在冷杉枝上，积雪填满缝隙，树冰在 1 月逐渐增大，2 月达到最大规模，3 月开始融化、崩塌。山形县官方旅游网站 STAY YAMAGATA 标注 12 月到 2 月，2 月为最佳观赏期。树冰的规模取决于此前的天气状况，因此 1 月下旬或 2 月前往最稳妥。{CHECKED}确认。
          </p>
          <p className={styles.bodyText}>
            冬季运营开始前，缆车于 2026 年 11 月 4 日至 13 日因秋季检修停运。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>缆车</span>
          <h2 className={styles.sectionTitle}>藏王缆车票价多少？运营时间是几点？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            前往地藏山顶站的<strong>成人往返票价为 ¥4,400</strong>，儿童 ¥2,200（儿童票适用于小学生，成人票适用于初中生及以上）。全程需乘坐两段缆车，在树冰高原站换乘。当天往返山顶的末班上行缆车为 <strong>16:00</strong>。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票种／线路", "成人票价（或运营时间）", "儿童票价（或乘坐时间）", "备注"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ropewayRows.map((row) => (
                    <tr key={row.leg}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.leg}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.child}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            zaoropeway.co.jp 票价与运营时间页面，{CHECKED}确认。官网注明运营时间可能调整。有的行程包含缆车票，有的需要当天自行购票，请在商品页确认你的行程包含哪些项目。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>从东京到藏王树冰怎么去？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            乘<strong>山形新干线到山形站</strong>（约 2.5 小时），再乘<strong>山形交通巴士到藏王温泉</strong>（¥1,200，约 40–45 分钟），然后步行约 10 分钟到缆车站。从仙台出发，有需提前预订座位的冬季高速巴士直达藏王温泉。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["出发地", "路线", "所需时间", "票价", "资料来源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {accessRows.map((row) => (
                    <tr key={row.from}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            以上信息均于 {CHECKED}核实。运营方没有标注巴士所需时间，本页根据时刻表各班次推算；STAY YAMAGATA 标注 45 分钟。仙台高速巴士仅冬季运行，核实时官网仍显示 2025-26 冬季的信息（2025 年 12 月 20 日至 2026 年 3 月 15 日），乘车前请先确认 2026-27 的运行日期。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>买周游券是否划算？</strong>山形新干线和前往仙台的东北新干线都是 JR 东日本的线路，如果行程还包括仙台、银山温泉或日光，JR EAST PASS 可能更合适。详细计算请看<Link href="/zh-cn/guides/transport/jr-east-pass">JR 东日本铁路周游券攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={JR_EAST_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              JR EAST PASS →
            </KlookLink>
          </div>
          <Stay22Map place="zao" locale={LOCALE} />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>行程</span>
          <h2 className={styles.sectionTitle}>藏王树冰之旅该订哪个行程？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>按出发地选择。</strong>如果已经在仙台：可选择包含银山温泉的一日游，或傍晚出发的夜间亮灯之旅。从东京出发：选二日游，无需再多一趟长途交通，即可安排温泉酒店住宿一晚并游览银山温泉。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["行程", "出发地", "天数", "行程内容", "夜间亮灯", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.tour}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.tour}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.from}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.days}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.includes}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.night}</td>
                      <td style={{ fontSize: "0.85rem" }}>
                        <KlookLink href={row.url} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          查看日期 →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            根据各 Klook 商品页，{CHECKED}确认。Klook 价格随日期变化，所以不列价格。集合地点、取消期限，以及缆车停运时如何处理，都由各商品自行规定。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={ZAO_ALL_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              查看 Klook 上的所有藏王行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>藏王＋银山温泉</span>
          <h2 className={styles.sectionTitle}>藏王和银山温泉可以在一天内游览吗？</h2>
          <p className={styles.bodyText}>
            <strong>从仙台出发，参加一日游即可</strong>：银山温泉＆藏王树冰一日游在一天内乘坐缆车观赏树冰，并游览古老的温泉街。自由行比较难，因为银山温泉和藏王温泉相距很远，需要分别乘坐不同线路的巴士。<strong>从东京出发</strong>的话，Klook 上涵盖两地的行程均为二日游，中间住一晚温泉酒店。关于温泉街、冬季接驳巴士及住宿，请参阅
            <Link href="/guides/attractions/ginzan-onsen-tour" hrefLang="en">银山温泉之旅攻略（英文）</Link>。想自由行游览两地，<Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en">东北冬季行程（英文）</Link>安排了从东京出发的 4 天行程，在藏王温泉和银山温泉各住一晚。如果想在包含滑雪和金泽的较长旅程中加入藏王或银山温泉，
            <Link href="/zh-cn/guides/attractions/japan-winter-itinerary">日本冬季行程</Link>整理了 7 天和 10 天的路线，以及哪种周游券划算。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              银山＆藏王一日游（仙台出发）→
            </KlookLink>
            <KlookLink href={TWO_DAY_ONSEN_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              温泉酒店二日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天气</span>
          <h2 className={styles.sectionTitle}>缆车因大风停运怎么办？</h2>
          <p className={styles.bodyText}>
            缆车运营方明确说明天气恶劣时可能停运，隆冬时节，停运大多是由于强风。停运后的安排取决于所预订的行程。仙台出发一日游的商品页写明，届时行程改为藏王温泉足汤，并<strong>退还 ¥3,000 的缆车费用</strong>；如果无法预约藏王缆车，则改乘同样从藏王温泉出发的另一条缆车线路藏王中央缆车。同一商品页还写明，天气不好时可能看不到树冰，行程照常出发。其他行程各有规定，请查看你所选日期的商品页。自由行的话，可以在缆车官网查看当天各线路的运行状况。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>穿着</span>
          <h2 className={styles.sectionTitle}>看树冰要穿什么？</h2>
          <p className={styles.bodyText}>
            <strong>需要全套冬季防寒装备。</strong>藏王缆车标注 1、2 月山顶平均气温为 <strong>-10 至 -15 °C</strong>，并说明可能更低，请游客做好充分的防寒准备。也就是保暖、防风、防水的外套，能盖住耳朵的帽子，手套，以及在山顶站雪地上不容易打滑的靴子。不能携带双板或单板滑雪板上山后从树冰区滑下。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>夜间亮灯</span>
          <h2 className={styles.sectionTitle}>夜间亮灯值得去吗？</h2>
          <p className={styles.bodyText}>
            与白天相比，是另一种不同的景色。天黑后，灯光会照亮树冰，雪地车 Nightcruiser 会开进树冰之间，这是白天乘缆车时看不到的景色。商品页标注 6 小时的仙台出发夜间亮灯之旅含往返接送。往返接送很重要，因为从藏王温泉返回的末班巴士傍晚就已发车。缆车官网在 2026 年 10 月 4 日发布了亮灯公告，但目前查到的官方资料还没有公布 2026-27 的日期和时间。门票售罄的时间并不固定，会随星期几和积雪情况变化，请查看你所选日期的商品页。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NIGHT_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              仙台出发夜间亮灯之旅 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="与行程一起预订"
          heading="可以与藏王行程同一天预订的项目"
          intro="东京出发二日游、自由行用的周游券、东京站附近的住宿，以及手机上网。Klook 价格随日期变化，请在商品页查看你所选日期的价格。"
          items={sameTripItems}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>亲子出游</span>
          <h2 className={styles.sectionTitle}>藏王树冰之旅适合带孩子吗？</h2>
          <p className={styles.bodyText}>
            缆车有儿童票（往返山顶 ¥2,200，适用于小学生）。规划时最需要考虑的是山顶的寒冷。各行程的年龄规定以及是否提供儿童座椅不同，预订前请查看商品页。
          </p>
        </section>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            如果想在树冰区域滑雪，请看<Link href="/guides/attractions/zao-onsen-lift-ticket" hrefLang="en" style={linkStyle}>藏王温泉滑雪场缆车票价格（英文）</Link>（一日票 ¥8,000，旺季 ¥9,000）。日本东北地区其他滑雪场方面，<Link href="/guides/attractions/appi-kogen-lift-ticket" hrefLang="en" style={linkStyle}>安比高原（英文）</Link>12 月 19 日起成人一日票 ¥9,500，<Link href="/guides/attractions/shizukuishi-lift-ticket" hrefLang="en" style={linkStyle}>雫石（英文）</Link>¥6,800。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在仙台有空闲的一天，<Link href="/guides/attractions/sendai-umino-mori-aquarium-tickets" hrefLang="en" style={linkStyle}>仙台海洋森林水族馆（英文）</Link>成人 ¥2,400，冬季 10:00–17:00 开放。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的藏王树冰行程"
          intro="仙台出发的一日游两个、二日游两个。所需时间、集合地点与包含项目请查看各商品页。"
          tours={[
            withKlookLocale(zaoGinzanDayTourFromSendai, LOCALE, {
              title: "仙台出发 银山温泉＆藏王树冰一日游",
              desc: "从仙台出发的一日巴士行程：乘藏王缆车看树冰，再游览古老的银山温泉街，行程名称中含午餐",
            }),
            withKlookLocale(zaoSnowMonsterIlluminationTour, LOCALE, {
              title: "仙台站出发 藏王树冰夜间亮灯之旅",
              desc: "从仙台站出发的傍晚行程，含往返接送，并乘坐配有暖气的 Nightcruiser 雪地车，穿行于灯光照亮的树冰之间。商品页标注 6 小时",
            }),
            withKlookLocale(zaoGinzanTwoDayOnsenTour, LOCALE, {
              title: "银山温泉、藏王树冰、狐狸村二日游（温泉酒店）",
              desc: "2 天 1 晚，住温泉酒店一晚并含早晚餐：树冰、银山温泉与藏王狐狸村",
            }),
            withKlookLocale(zaoTwoDayTourFromTokyo, LOCALE, {
              title: "东京出发二日游：银山温泉、藏王树冰、山寺、狐狸村",
              desc: "从东京出发的二日游，在树冰和银山温泉之外，再加上山寺与藏王狐狸村",
            }),
          ]}
        />

        <Related
          items={[
            { href: "/guides/attractions/ginzan-onsen-tour", title: "银山温泉之旅（2026-27）：一日游、冬季与煤气灯（英文）" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程 7天/10天 2026-27｜东京、金泽、京都、札幌雪祭" },
            { href: "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour", title: "地狱谷野猿公苑（2027）：东京出发一日游与交通" },
            { href: "/zh-cn/guides/transport/jr-east-pass", title: "JR东日本铁路周游券 2026：5 天 ¥35,000，日本东北与长野新潟地区是否划算" },
            { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道7日游（2027）：每日路线与周游券费用计算" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>2 月是观赏树冰的最佳月份</h2>
            <p className={styles.ctaBannerDesc}>
              从仙台出发，一天加上银山温泉；从东京出发，两日游并在温泉酒店住一晚。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={DAY_TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                仙台出发一日游 →
              </KlookLink>
              <KlookLink href={TWO_DAY_TOKYO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                东京出发二日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
