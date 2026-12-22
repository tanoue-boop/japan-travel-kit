import Head from "next/head";
import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import {
  japanWinterStayAreas,
  kiroroLiftPassShuttleFromSapporo,
  klookEsim,
  newChitoseSapporoSharedTransfer,
  nisekoHirafuLiftPassBusTour,
  otaruAsarigawaSkiDayTour,
  sapporoKokusaiSkiOtaruAquariumDayTour,
  sapporoSkiSnowboardListUrl,
  sapporoTeineDestinationUrl,
  teineAllInclusiveSkiDayTrip,
  teineChineseLessonDayTour,
  teineNightSkiingTour,
  teinePrivateSkiDayWithTransfer,
  teinePrivateSkiLessons,
  teineSharedBusTransfer,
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
import Stay22Map from "../../../../components/Stay22Map";

// Simplified Chinese edition of /guides/attractions/sapporo-ski-day-trip, as of 2026-12-17 (task
// jtk-20261217-TR03). Same sections, three tables, FAQ (5), trip prep, eSIM card, tour picks and Klook
// CTAs as the English page, in the same order. Every date, price, time and source is the English page's
// (sapporo-teine.com, kiroro.co.jp, rusutsu.com, the Klook Kiroro listing); nothing added. Names follow
// the site's zh-cn otaru-day-trip-from-sapporo and japan-ski-travel-insurance (手稻, 喜乐乐 Kiroro, 留寿都,
// 新千岁机场). Title term: 札幌滑雪一日游, with 札幌出发 and 攻略 in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 16 Dec 2026, so the page publishes
// on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/sapporo-ski-day-trip";
const trail: Crumb[] = [...TRAIL_BASE[LOCALE], { label: "札幌滑雪一日游" }];

const OWN = dateLabel("2026-11-10", LOCALE);
const REREAD = dateLabel("2026-11-15", LOCALE);
const TEINE_REREAD = dateLabel("2026-11-22", LOCALE);

const TITLE = "札幌滑雪一日游 2026-27：手稻 40 分钟、喜乐乐、留寿都";
const H1 = "札幌滑雪一日游 2026-27：手稻 40 分钟、喜乐乐、留寿都行程比较";
const DESC =
  "札幌滑雪一日游攻略：手稻距市区 40 分钟，已于 2026 年 11 月 22 日开放；喜乐乐（Kiroro）和留寿都（巴士 105 分钟）11 月 28 日开放。可在 Klook 预订札幌出发的滑雪一日游。";

const resortRows = [
  {
    resort: "札幌手稻（Sapporo Teine）",
    time: "从札幌市中心开车约 40 分钟；从札幌站乘出租车约 45 分钟",
    opens: "2026 年 11 月 22 日起开放",
    lift: "售票处 ¥9,800，网上购票 ¥8,800（成人，12 月 19 日～3 月 7 日）；儿童（4～12 岁）¥6,500／¥5,500",
    night: "有：Olympia 区，16:00～20:00，2026 年 12 月 5 日～2027 年 3 月 28 日",
    source: "sapporo-teine.com",
  },
  {
    resort: "喜乐乐（Kiroro）",
    time: "Klook 的 6 小时套餐列出札幌站 7:00 出发 → 喜乐乐 8:15 到达",
    opens: "2026 年 11 月 28 日",
    lift: "成人 ¥9,200，儿童（6～12 岁）¥5,500（旺季，2026 年 12 月 12 日～2027 年 4 月 11 日）",
    night: "Center Express 缆车运行到 19:00，至 3 月 31 日",
    source: "kiroro.co.jp；Klook 商品页",
  },
  {
    resort: "留寿都（Rusutsu）",
    time: "乘 RUSUTSU EXPRESS 巴士 105 分钟（单程 ¥3,000）",
    opens: "2026 年 11 月 28 日（预定）",
    lift: "售票处 ¥16,700，网上购票 ¥13,200（成人，2026 年 12 月 19 日～2027 年 3 月 14 日）；儿童（4～12 岁）¥8,300／¥6,400",
    night: "有：16:00～20:00，12 月中旬至 2027 年 3 月 30 日",
    source: "rusutsu.com",
  },
];

const tourRows = [
  { type: "只含巴士", what: "滑雪巴士座位；缆车票自己买，滑雪装备自带或租赁", fits: "自带滑雪装备的人", url: teineSharedBusTransfer.url, label: "手稻滑雪巴士" },
  { type: "缆车票 + 巴士", what: "往返巴士和 6 小时缆车票一次订好", fits: "喜乐乐的粉雪，或去二世谷一天", url: kiroroLiftPassShuttleFromSapporo.url, label: "喜乐乐缆车票 + 巴士" },
  { type: "全包（含租赁）", what: "接送、缆车票、双板或单板、雪靴和滑雪服", fits: "没带滑雪装备的人、第一次滑雪的人", url: teineAllInclusiveSkiDayTrip.url, label: "手稻全包一日游" },
  { type: "含团体课", what: "接驳车、滑雪装备、缆车票和中文教练授课", fits: "想上团体课的初学者", url: teineChineseLessonDayTour.url, label: "手稻含滑雪课程" },
  { type: "私人课程", what: "一整天的私人教练，可选含或不含接送", fits: "家庭出游、第一天学滑雪", url: teinePrivateSkiDayWithTransfer.url, label: "手稻私人一日课程" },
  { type: "夜间滑雪", what: "傍晚到手稻滑雪，含接送、租赁和缆车票", fits: "白天先逛札幌市区的人", url: teineNightSkiingTour.url, label: "手稻夜滑行程" },
  { type: "滑雪 + 观光", what: "半天滑雪，半天逛小樽", fits: "有人滑雪、有人不滑雪的同行团体", url: sapporoKokusaiSkiOtaruAquariumDayTour.url, label: "札幌国际滑雪场 + 小樽" },
];

const seasonRows = [
  { resort: "札幌手稻", open: "2026 年 11 月 22 日（已开放）", close: "2027 年 5 月 5 日（3 月 29 日起只开放 Highland 区）", note: "常规雪季 12 月 19 日～3 月 7 日" },
  { resort: "喜乐乐", open: "2026 年 11 月 28 日", close: "2027 年 5 月 5 日", note: "旺季 12 月 12 日～4 月 11 日" },
  { resort: "留寿都", open: "2026 年 11 月 28 日（预定）", close: "2027 年 3 月 31 日", note: "常规雪季 12 月 19 日～3 月 14 日" },
];

const faqItems = [
  {
    q: "可以从札幌出发滑雪一日游吗？",
    a: `可以。札幌手稻从札幌市中心开车约 40 分钟；按 Klook 套餐的时间表（札幌站 7:00 出发，喜乐乐 8:15 到达），喜乐乐约 1 小时 15 分钟；留寿都乘 RUSUTSU EXPRESS 巴士 105 分钟。手稻已于 2026 年 11 月 22 日开放，喜乐乐和留寿都于 2026 年 11 月 28 日开放（各雪场官网，手稻确认于 ${TEINE_REREAD}，喜乐乐和留寿都确认于 ${REREAD}）。一日游行程把巴士、缆车票一起打包，全包行程还含租赁和滑雪服。`,
  },
  {
    q: "离札幌最近的滑雪场是哪一个？",
    a: `札幌手稻。根据滑雪场官网公布的信息，从札幌市中心开车约 40 分钟，从 JR 札幌站乘出租车约 45 分钟（确认于 ${TEINE_REREAD}）。常规雪季（2026 年 12 月 19 日至 2027 年 3 月 7 日）的成人一日缆车票，售票处 ¥9,800，网上购票 ¥8,800。`,
  },
  {
    q: "札幌的滑雪季什么时候开始（2026-27）？",
    a: `札幌手稻于 2026 年 11 月 22 日开放，比原定开放日期晚了一天；喜乐乐和留寿都于 2026 年 11 月 28 日开放（留寿都的开放日期标注为预计开放日期）。开放雪道最多的常规雪季，喜乐乐从 12 月 12 日开始，手稻和留寿都从 12 月 19 日开始。以上于 ${REREAD} 在各雪场官网确认；开放日期取决于降雪。`,
  },
  {
    q: "手稻、喜乐乐、留寿都，一日游选哪个？",
    a: "想缩短交通时间，又想体验夜间滑雪，就选手稻；想去车程约 1 小时 15 分钟的雪场，并一次订好缆车票和巴士车票，选喜乐乐；想玩得最尽兴，选留寿都，但缆车票更贵（常规雪季现场购票价为 ¥16,700），单程 105 分钟。",
  },
  {
    q: "札幌滑雪一日游包含租赁和滑雪课程吗？",
    a: "有些包含。手稻全包行程包含接送、缆车票、双板或单板、雪靴和滑雪服；部分套餐还包含团体滑雪课或私人滑雪课。只含巴士、缆车票 + 巴士的套餐不含租赁，请在商品页确认包含内容。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "札幌站周边酒店",
    ctaLabel: "在 Klook 查看札幌酒店 →",
    url: klookFor(japanWinterStayAreas[6].url, LOCALE),
    why: "本页所有滑雪行程和巴士都在清晨从札幌市中心出发，住在集合地点附近，7:00 或 8:00 出发就很轻松。",
  },
  {
    label: "新千岁机场拼车接送服务（札幌、星野度假村）",
    ctaLabel: "查看机场接送 →",
    url: klookFor(newChitoseSapporoSharedTransfer.url, LOCALE),
    why: "带着行李从新千岁机场到市区，提前订好座位，出发前买好，不必到了到达大厅再买。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "缆车会因大风停运，巴士会因下雪延误；旅游服务提供商发出的通知会发到你的手机上，也可通过手机查看滑雪场的缆车运行状态，不必查看告示板。",
  },
];

export const getStaticProps = () => ({
  props: { updated: pageUpdated(ROUTE) },
});

const tdStyle = { fontSize: "0.85rem" } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const lastStyle = { marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

export default function SapporoSkiDayTripZhCnPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>更新于 {monthLabel(updated.iso, LOCALE)}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            从札幌酒店出发一天就能往返的三个滑雪场：交通时间、官方缆车票价格、夜间滑雪、雪季日期和各类一日游行程。
          </p>
          <div className={styles.heroBadges}>
            {[`更新于 ${monthLabel(updated.iso, LOCALE)}`, "官方缆车票价格，注明确认日期", "夜间滑雪", "一日游行程比较"].map((t) => (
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
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最近</p>
                <p className={styles.verdictStatValue}>札幌手稻，约 40 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>手稻一日缆车票</p>
                <p className={styles.verdictStatValue}>售票处 ¥9,800／网上购票 ¥8,800</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>稍远</p>
                <p className={styles.verdictStatValue}>喜乐乐（约 1 小时 15 分钟）、留寿都（105 分钟）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>雪季开始</p>
                <p className={styles.verdictStatValue}>手稻 11 月 22 日已开放，喜乐乐、留寿都 2026 年 11 月 28 日</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>札幌滑雪一日游</strong>的话，<strong>札幌手稻（Sapporo Teine）</strong>从札幌市中心<strong>开车约 40 分钟</strong>，2026-27 雪季已于 <strong>2026 年 11 月 22 日</strong>开放；<strong>喜乐乐（Kiroro）</strong>（按滑雪套餐的时间表约 1 小时 15 分钟）和<strong>留寿都（Rusutsu）</strong>（乘 RUSUTSU EXPRESS 巴士 <strong>105 分钟</strong>）于 <strong>2026 年 11 月 28 日</strong>开放。冬季主要雪季的成人一日缆车票，手稻售票处 ¥9,800（网上购票 ¥8,800），喜乐乐 ¥9,200，留寿都售票处 ¥16,700（手稻确认于 {TEINE_REREAD}，喜乐乐和留寿都确认于 {REREAD}）。<strong>手稻全包一日游</strong>包含接送、缆车票、租赁和滑雪服，无需自备滑雪装备即可参加。从札幌一天往返二世谷也可以，但路程更长，另有专门的攻略。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                手稻全包一日游 →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                喜乐乐缆车票 + 巴士 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>滑雪场</span>
          <h2 className={styles.sectionTitle}>离札幌最近的滑雪场是哪一个？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>札幌手稻</strong>，从市中心开车约 40 分钟。三个滑雪场中，也只有手稻适合从札幌市内酒店出发，用夜场缆车票轻松安排一晚的滑雪。喜乐乐和留寿都路程更长，留寿都的缆车票是三者中最贵的。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["滑雪场", "从札幌出发", "开放日期（2026-27）", "一日缆车票（2026–27）", "夜间滑雪", "来源"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {resortRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={tdStyle}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem", whiteSpace: "nowrap" }}>{row.opens}</td>
                      <td className={styles.tdPrice} style={tdStyle}>{row.lift}</td>
                      <td style={tdStyle}>{row.night}</td>
                      <td style={{ fontSize: "0.8rem" }}>{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            各雪场官网的缆车票和交通页面，确认于 {REREAD}。手稻的一日缆车票可用到夜间滑雪结束。喜乐乐的官方交通页面没有写从札幌出发的所需时间，所以喜乐乐的时间采用 Klook 套餐商品页上的时间表；喜乐乐的价格表标题仍写着 2025-26，但日期是 2026–27 的。雪季初期和春季的价格更低，请看下方的雪季表。
          </p>
          <p className={styles.bodyText} style={lastStyle}>
            最后确认：2026-11-22（手稻）、https://sapporo-teine.com/snow/access、https://sapporo-teine.com/snow/lift-time、2026-11-15（喜乐乐、留寿都）、https://www.kiroro.co.jp/lift_price/、https://rusutsu.com/en/winter-lift-tickets/、https://rusutsu.com/en/access-shuttle-bus-sapporo/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>札幌出发滑雪一日游</span>
          <h2 className={styles.sectionTitle}>从札幌出发，一天能往返滑雪吗？</h2>
          <p className={styles.bodyText}>
            <strong>可以，三个雪场都可以。</strong>手稻最近：开车约 40 分钟，或乘 JR 到手稻站，再乘 JR 北海道巴士 16 分钟。去喜乐乐的话，Klook 套餐 7:00 从札幌站出发，8:15 到达雪场。去留寿都的话，RUSUTSU EXPRESS 8:00 从札幌市中心出发，9:45～10:05 到达，16:40～17:00 从雪场出发，18:45 回到札幌；运行期间为 2026 年 11 月 28 日至 2027 年 3 月 31 日，必须在前一天 15:00 前网上预订。
          </p>
          <p className={styles.bodyText}>
            从札幌出发去<strong>二世谷</strong>一天往返，也有缆车票 + 巴士的套餐，但车程更长。在雪场住宿、上滑雪课程和二世谷四个区域的介绍，请看<Link href="/zh-cn/guides/attractions/niseko-ski-tours">二世谷滑雪行程指南</Link>；滑雪巴士和中央巴士的冬季时刻，请看<Link href="/zh-cn/guides/transport/sapporo-to-niseko-transfer">札幌到二世谷巴士</Link>指南。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(nisekoHirafuLiftPassBusTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌出发二世谷缆车票 + 巴士 →
            </KlookLink>
          </div>
          <Stay22Map place="sapporoStation" />
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>札幌手稻滑雪行程</span>
          <h2 className={styles.sectionTitle}>札幌滑雪一日游包含租赁和滑雪课程吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>有的包含，有的不包含。</strong>手稻全包行程把接送、缆车票、双板或单板、雪靴和滑雪服一起打包；包含滑雪课程的套餐还提供教练指导。只含巴士、缆车票 + 巴士的套餐需要你自己安排租赁。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["类型", "预订包含的内容", "适合", ""].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tourRows.map((row) => (
                    <tr key={row.type}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.type}</td>
                      <td style={tdStyle}>{row.what}</td>
                      <td style={tdStyle}>{row.fits}</td>
                      <td style={tdStyle}>
                        <KlookLink href={klookFor(row.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" style={{ color: "var(--accent)", fontWeight: 600 }}>
                          {row.label} →
                        </KlookLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            根据各 Klook 商品页，确认于 {OWN}。Klook 的价格随日期变动，所以这里不写价格。集合地点、授课语言、年龄限制，以及缆车因大风停运时如何处理，都由各商品页规定。不含接送的私人课程（手稻、藻岩山或盘溪）要求你自己安排租赁，并在上课前购买意外保险。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teinePrivateSkiLessons.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              手稻私人滑雪课程 →
            </KlookLink>
            <KlookLink href={klookFor(sapporoSkiSnowboardListUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              Klook 上所有札幌滑雪行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>手稻、喜乐乐、留寿都，选哪个？</h2>
          <p className={styles.bodyText}>
            时间不多、刚开始学滑雪，或者想下午逛完市区再去夜滑，选<strong>手稻</strong>。想去车程约 1 小时 15 分钟的雪场，并用一个套餐订好巴士和 6 小时缆车票，选<strong>喜乐乐</strong>。想花一整天尽情滑，选<strong>留寿都</strong>，但售票处价格最高（常规雪季成人 ¥16,700，网上购票 ¥13,200），巴士单程 105 分钟。全家出游的话，手稻常规雪季的儿童票（4～12 岁）售票处 ¥6,500，3 岁及以下免费乘坐缆车。
          </p>
          <p className={styles.bodyText}>
            同行有人滑雪、有人不滑雪：札幌国际滑雪场 + 小樽的一日游兼顾滑雪场体验及小樽运河小镇观光；位于小樽的朝里川滑雪场是这一带路程最短的滑雪选择。小樽半天怎么逛，请看<Link href="/zh-cn/guides/attractions/otaru-day-trip-from-sapporo">小樽一日游攻略</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(sapporoKokusaiSkiOtaruAquariumDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              札幌国际滑雪场 + 小樽 →
            </KlookLink>
            <KlookLink href={klookFor(otaruAsarigawaSkiDayTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              小樽朝里川滑雪一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>夜间滑雪</span>
          <h2 className={styles.sectionTitle}>手稻的夜间滑雪值得去吗？</h2>
          <p className={styles.bodyText}>
            <strong>如果白天先在札幌市区玩，值得。</strong>手稻的夜间滑雪在 Olympia 区，时间为 <strong>16:00～20:00</strong>（末班缆车 19:40），期间为 2026 年 12 月 5 日至 2027 年 3 月 28 日。夜间缆车票成人售票处 ¥3,900，网上购票 ¥2,900；儿童 ¥2,800／¥1,800。夜间只开放山下的 Olympia 区，位于山上的 Highland 滑雪区不提供夜间滑雪服务。留寿都 12 月中旬起也有 16:00～20:00 的夜间滑雪，但单程 105 分钟，夜间往返会导致返回札幌的时间较晚。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={klookFor(teineNightSkiingTour.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
              手稻夜间滑雪行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>雪季</span>
          <h2 className={styles.sectionTitle}>札幌的滑雪季什么时候开始？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>11 月下旬。</strong>手稻于 2026 年 11 月 22 日开放，喜乐乐和留寿都于 11 月 28 日开放。雪季初期价格更便宜，但开放的雪道较少；常规雪季从 12 月中旬开始。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["滑雪场", "开放", "结束", "旺季价格期间"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seasonRows.map((row) => (
                    <tr key={row.resort}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.resort}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.close}</td>
                      <td style={tdStyle}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            sapporo-teine.com、kiroro.co.jp 和 rusutsu.com，确认于 {REREAD}。开放日期取决于降雪。雪季初期成人一日缆车票：手稻 ¥9,400／网上购票 ¥8,400（至 12 月 18 日），喜乐乐 ¥5,800（至 12 月 11 日），留寿都售票处 ¥7,900（至 12 月 11 日）。
          </p>
          <p className={styles.bodyText} style={lastStyle}>
            最后确认：2026-11-22（手稻）、https://sapporo-teine.com/snow/、2026-11-15（喜乐乐、留寿都）、https://www.kiroro.co.jp/operating_hours/、https://rusutsu.com/en/winter-lift-tickets/
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预订</span>
          <h2 className={styles.sectionTitle}>什么时候预订？刮大风怎么办？</h2>
          <p className={styles.bodyText}>
            最晚在前一天预订。RUSUTSU EXPRESS 在前一天 15:00 截止预订，手稻的网上缆车票比售票处便宜 ¥1,000。如果你的出行日期与 2 月的札幌冰雪节重合，请先订札幌的酒店；冰雪节日期请看<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours">札幌冰雪节指南</Link>，<Link href="/zh-cn/guides/attractions/sapporo-snow-festival-itinerary">札幌冰雪节 3 日行程</Link>将滑雪活动安排在第 3 天。刮大风的日子，山上的缆车可能停运，手稻也说明营业时间会因天气变动；行程退款或改期的规定由各商品页决定，选日期前请先看取消条款。
          </p>
          <p className={styles.bodyText}>
            <strong>保险：</strong>部分滑雪课程要求学员购买意外伤害保险，而普通旅游保险可能不涵盖滑雪活动。请看我们的<Link href="/zh-cn/guides/money/japan-ski-travel-insurance">日本滑雪旅游保险</Link>指南，了解需要确认的事项，包括全家去北海道滑雪需要的保障。
          </p>
        </section>

        <KlookTripPrep
          label="和行程一起预订"
          heading="和滑雪一日游同一天订好这些"
          intro="集合地点附近的住宿、机场接送和手机流量。Klook 的价格随日期变动，请打开商品页查看你所选日期的价格。"
          items={tripPrep}
        />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>穿什么</span>
          <h2 className={styles.sectionTitle}>没有滑雪装备，应该穿什么？</h2>
          <p className={styles.bodyText}>
            预订含滑雪服的行程：手稻全包一日游列明包含双板或单板、雪靴和滑雪服。手套、帽子、滑雪镜（有的话）和穿在里面的保暖衣物请自己带。缆车票 + 巴士的套餐不含租赁，请在雪场租赁，或选择全包行程。
          </p>
        </section>

        <BookingEsimCard lead="集合通知、缆车运行状态和巴士时间都会发到手机上。出发前先准备好手机流量。" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026-27 缆车票价格：<Link href="/guides/attractions/sapporo-teine-lift-ticket" hrefLang="en" style={redLink}>札幌手稻（英文）</Link>网上购票 ¥8,800，<Link href="/guides/attractions/sapporo-kokusai-lift-ticket" hrefLang="en" style={redLink}>札幌国际滑雪场缆车票（英文）</Link>网上购票 ¥6,700，<Link href="/guides/attractions/kiroro-lift-ticket" hrefLang="en" style={redLink}>喜乐乐缆车票（英文）</Link> ¥9,200，<Link href="/guides/attractions/rusutsu-lift-ticket" hrefLang="en" style={redLink}>留寿都（英文）</Link>网上购票 ¥13,200，均为主要雪季成人一天的价格。
          </p>
        </section>
        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="Klook 上的札幌滑雪一日游"
          intro="手稻的白天和夜间行程、私人课程一日游，以及喜乐乐缆车票 + 巴士套餐。包含内容和集合地点请看各商品页。"
          tours={[
            withKlookLocale(teineAllInclusiveSkiDayTrip, LOCALE, {
              title: "札幌手稻全包滑雪／单板一日游",
              desc: "从札幌出发、什么都不用带的手稻一日游：接送、缆车票、双板或单板、雪靴和滑雪服一次订好，适合初学者",
            }),
            withKlookLocale(teineNightSkiingTour, LOCALE, {
              title: "札幌出发手稻夜间滑雪行程",
              desc: "傍晚到手稻滑雪，含接送、租赁和缆车票，适合白天先逛市区的人",
            }),
            withKlookLocale(teinePrivateSkiDayWithTransfer, LOCALE, {
              title: "札幌手稻私人滑雪一日课程（含接送）",
              desc: "在手稻跟私人教练学一整天，含札幌接送，适合第一天学滑雪的人或全家出游",
            }),
            withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
              title: "喜乐乐 6 小时缆车票 + 札幌往返接驳车",
              desc: "札幌出发的喜乐乐粉雪一日游：往返滑雪巴士和 6 小时缆车票一次订好",
            }),
          ]}
        />

        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", justifyContent: "center" }}>
          <KlookLink href={klookFor(sapporoTeineDestinationUrl, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Klook 上札幌手稻的所有商品 →
          </KlookLink>
        </div>

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪行程（2027）：接送、课程和四个区域" },
            { href: "/zh-cn/guides/attractions/sapporo-snow-festival-tours", title: "2027 札幌冰雪节" },
            { href: "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo", title: "小樽一日游（从札幌出发）" },
            { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 日行程（英文）" },
            { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 日行程" },
            { href: "/zh-cn/guides/money/japan-ski-travel-insurance", title: "日本滑雪旅游保险" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" },
            { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪旅行行程（英文）" },
            { href: "/guides/attractions", title: "更多日本好去处 →（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>从札幌到缆车站 40 分钟</h2>
            <p className={styles.ctaBannerDesc}>
              选全包的手稻一日游，或选含缆车票和巴士的喜乐乐套餐。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={klookFor(teineAllInclusiveSkiDayTrip.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                手稻全包一日游 →
              </KlookLink>
              <KlookLink href={klookFor(kiroroLiftPassShuttleFromSapporo.url, LOCALE)} target="_blank" rel="sponsored nofollow noopener" className={styles.ctaBannerBtn}>
                喜乐乐缆车票 + 巴士 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
