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
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  fujitenSnowFunOishiParkTour,
  galaYuzawaLiftTicket,
  hanedaLimousineBus,
  klookEsim,
  tokyoStayAreas,
  yetiBeginnerLessonSnowFunTour,
  yetiDestinationUrl,
  yetiOnsenFullDayTour,
  yetiSkiDayTrip,
  yetiSnowDayTripFromTokyo,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import Stay22Map from "../../../../components/Stay22Map";

// Simplified Chinese edition of /guides/attractions/tokyo-snow-day-trip, as of 2026-12-13 (task
// jtk-20261213-TR02). Same sections, tables, FAQ and Klook CTAs in the same places as the English page;
// every date, price and source is the English page's (resort sites read 11 and 16 Nov 2026, GALA 1 Nov
// 2026). Nothing is added and there are no first-hand claims.
// Title terms: 东京出发玩雪一日游 and 滑雪一日游 (Singapore / Malaysia searches, from the task). Resort names
// follow the existing zh-cn pages (Yeti, 富士天滑雪场, GALA汤泽), with the English name on first use.
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-snow-day-trip";
const TITLE = "东京出发玩雪一日游、滑雪一日游 2026-27：富士天、Yeti";
const H1 = "东京出发玩雪一日游、滑雪一日游 2026-27：富士天、Yeti、GALA汤泽对比";
const DESC =
  "东京出发玩雪一日游：Yeti 已开放，新宿坐巴士 2 小时 30 分；富士天预计 12 月下旬，GALA汤泽推迟开放滑雪道（目前只能玩雪、滑雪橇）。对比滑雪一日游。";

const OWN = dateLabel("2026-11-11", LOCALE);
const RECHECKED = dateLabel("2026-11-16", LOCALE);

const FUJITEN_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const YETI_URL = klookFor(yetiSnowDayTripFromTokyo.url, LOCALE);
const YETI_LESSON_URL = klookFor(yetiBeginnerLessonSnowFunTour.url, LOCALE);
const YETI_ONSEN_URL = klookFor(yetiOnsenFullDayTour.url, LOCALE);
const YETI_SKI_URL = klookFor(yetiSkiDayTrip.url, LOCALE);
const YETI_ALL_URL = klookFor(yetiDestinationUrl, LOCALE);
const GALA_LIFT_URL = klookFor(galaYuzawaLiftTicket.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const placeRows = [
  [
    "富士山 Yeti 滑雪场（Fujiyama Snow Resort Yeti）",
    "静冈县富士山二合目（海拔 1,300–1,450 米）",
    "从新宿坐 Yeti 直达巴士 2 小时 30 分（12 月 5 日起，车费含 1 日缆车票），或参加一日游",
    "雪橇专用滑道（预计 12 月上旬）与玩雪区（预计 12 月下旬），旁边设有儿童活动室",
    "确认时 2026–27 雪季已开放；11 月 16 日 9:00–22:00，15:30 起夜间滑雪",
  ],
  [
    "富士天滑雪场（Fujiten Snow Resort）",
    "山梨县鸣泽村，富士山北侧",
    "坐火车到河口湖站，再坐出租车约 20 分钟或雪季收费接驳车；或参加一日游",
    "儿童玩雪区 Chibikko Ai Land，可租雪橇",
    "滑雪道预计 2026 年 12 月下旬开放，至 2027 年 4 月上旬；目前只有富士山观景缆车运行（12 月 5 日起）",
  ],
  [
    "GALA汤泽（GALA Yuzawa）",
    "新潟县越后汤泽",
    "从东京站坐新干线，最快班次 71 分钟；车站就在滑雪场内",
    "Yukiasobi Park 玩雪公园：雪橇滑道与免费玩雪区",
    "原定 12 月 19 日开放的滑雪道因积雪不足推迟（日期未定）；目前玩雪、雪橇 8:10–16:00（12 月 21 日）",
  ],
];

const tourRows = [
  { kind: "玩雪＋富士山观光", tour: "富士天＆大石公园", from: "东京", length: "11 小时", note: "先在大石公园看河口湖对岸的富士山，再到富士天玩雪", url: FUJITEN_URL },
  { kind: "玩雪或滑雪（选择套餐）", tour: "Yeti 一日游", from: "东京站、新宿", length: "11 小时", note: "可选双板滑雪、单板滑雪、雪橇或只含接送的套餐；下雨不取消", url: YETI_URL },
  { kind: "初学者滑雪体验", tour: "Yeti 初学者课程＆玩雪", from: "东京（请看产品页面）", length: "一整天", note: "含交通、含滑雪服上衣和裤子的装备租赁与教练；初学者套餐不含缆车票；不含头盔和护目镜", url: YETI_LESSON_URL },
  { kind: "玩雪＋温泉", tour: "Yeti＆温泉", from: "东京", length: "07:30–18:30", note: "玩雪或滑雪后泡 木之花之汤（Konohana no Yu）温泉；3 至 69 岁；24 小时前可免费取消", url: YETI_ONSEN_URL },
  { kind: "滑雪一日", tour: "Yeti 滑雪一日游", from: "东京", length: "一整天", note: "含缆车票和滑雪装备；只有团体滑雪课，没有单板滑雪课", url: YETI_SKI_URL },
];

const gearRows = [
  ["滑雪服（上衣和裤子）", "可租赁：成人 S–5L、儿童 80–160；游客较多时，部分尺码可能已被租完", "可租赁：1 日套装成人 ¥5,000、儿童 ¥3,000；80 厘米至 4L", "Yeti 初学者一日游的租赁已包含"],
  ["手套和帽子", "不出租（商店有售）", "不出租", "请给每个孩子准备防水手套；毛线手套湿了就很难继续玩雪橇"],
  ["护目镜或太阳镜", "不出租（商店有售）", "太阳镜不出租", "晴天时雪地反光很强"],
  ["雪橇", "只能用塑料雪橇，限雪橇专用滑道；滑雪道禁止使用", "Chibikko Ai Land 每个 ¥800；不可使用金属或木制雪橇", "Yeti 一日游有雪橇套餐"],
  ["鞋子", "双板和单板套装含滑雪靴", "双板和单板套装含滑雪靴", "只玩雪的话，从住处穿防水靴出发"],
  ["身份证件", "—", "租赁需要证件（驾照或电话号码）", "请携带护照"],
];

// The first five go into FAQPage, as on the English page.
const faqItems: FaqItem[] = [
  {
    q: "Yeti、富士天、GALA汤泽 2026–27 雪季什么时候开放？",
    a: `Yeti 已经开放：2026 年 11 月 16 日营业时间为 9:00–22:00，15:30 起夜间滑雪，不过雪橇滑道预计 12 月上旬、玩雪区预计 12 月下旬开放。富士天预计 2026 年 12 月下旬开放。GALA汤泽原定 12 月 19 日开放滑雪道，因积雪不足推迟（新日期未定），12 月 21 日只运营缆车与玩雪区、雪橇滑道（8:10–16:00）。以上为各滑雪场官网信息，2026 年 12 月 21 日确认。`,
  },
  {
    q: "从东京出发，一日游可以去哪里看雪？",
    a: `富士山山麓。东京出发的一日游去的玩雪地点是富士山 Yeti 滑雪场（静冈县）和富士天滑雪场（山梨县），从新宿坐 Yeti 直达巴士 2 小时 30 分。如果想正式滑雪，GALA汤泽从东京站坐新干线最快班次 71 分钟。${OWN}确认。`,
  },
  {
    q: "不滑雪也可以玩雪吗？",
    a: "可以。Yeti 有雪橇专用滑道（预计 12 月上旬开放）和玩雪区（预计 12 月下旬），富士天有儿童玩雪区 Chibikko Ai Land，雪橇租赁 ¥800。Yeti 的滑雪道禁止使用雪橇。Klook 上的 Yeti 一日游有雪橇套餐，富士天＆大石公园一日游则是以玩雪为主的行程。",
  },
  {
    q: "第一次去，Yeti 和富士天哪个更适合？",
    a: "想要最早开放、交通最简单，选 Yeti：秋天就开放，直达巴士从新宿出发。想在同一天看富士山景色并顺道观光，选富士天：Klook 一日游会搭配河口湖的大石公园。富士天预计 2026 年 12 月下旬开放。",
  },
  {
    q: "东京出发的玩雪一日游适合带孩子吗？",
    a: "适合，但要提前准备。Yeti 的玩雪区旁有儿童室，3 岁起收儿童费用；富士天有儿童玩雪区 Chibikko Ai Land。Klook 的 Yeti＆温泉一日游接受 3 至 69 岁参加。两个滑雪场都不出租手套和帽子，请从家里带去。",
  },
  {
    q: "玩雪一日游要穿什么？",
    a: "防水外套和防水裤（两个滑雪场都可租赁）、防水手套和帽子（两个滑雪场都不出租）、保暖袜和防水靴。晴天时太阳镜或护目镜很有用。Yeti 的商店有售手套、帽子和护目镜。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "东京出发富士山 Yeti 滑雪场一日游",
    ctaLabel: "查看 Yeti 一日游 →",
    url: YETI_URL,
    why: "从东京站或新宿坐巴士出发，有双板滑雪、单板滑雪、雪橇和只含接送的套餐。Yeti 在 11 月 16 日已经开放，是雪季初期日期唯一能预订的玩雪一日游。",
  },
  {
    label: "新宿周边酒店",
    ctaLabel: "在 Klook 查看新宿酒店 →",
    url: klookFor(tokyoStayAreas[0].url, LOCALE),
    why: "玩雪一日游和 Yeti 直达巴士都在早上从新宿出发，带孩子一早出发时，住在车站附近最方便。",
  },
  {
    label: "羽田机场利木津巴士",
    ctaLabel: "查看羽田利木津巴士 →",
    url: klookFor(hanedaLimousineBus.url, LOCALE),
    why: "羽田机场利木津巴士的产品页面目的地包括新宿，抵达当天就能直接到玩雪一日游出发的车站。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "山路会因降雪封闭，一日游的延误通知或滑雪场营业时间的变更，都会发到手机上，而不是贴在公告栏。",
  },
];

const tourPicks = [
  withKlookLocale(fujitenSnowFunOishiParkTour, LOCALE, {
    title: "富士天＆大石公园玩雪一日游（欣赏富士山景）",
    desc: "从东京出发的 11 小时行程：先在大石公园看河口湖对岸的富士山，再到富士天滑雪场玩雪",
  }),
  withKlookLocale(yetiSnowDayTripFromTokyo, LOCALE, {
    title: "东京出发富士山 Yeti 滑雪场一日游",
    desc: "从东京站或新宿坐巴士的 11 小时行程，可选双板滑雪、单板滑雪、雪橇或只含接送的套餐",
  }),
  withKlookLocale(yetiBeginnerLessonSnowFunTour, LOCALE, {
    title: "东京出发 Yeti 初学者课程＆玩雪",
    desc: "适合初次体验雪地的一日套餐，含交通、含滑雪服上衣和裤子的双板或单板租赁与教练；初学者套餐不含缆车票",
  }),
  withKlookLocale(yetiOnsenFullDayTour, LOCALE, {
    title: "富士 Yeti 滑雪场＆温泉一日游",
    desc: "在 Yeti 玩雪或滑雪后泡 木之花之汤温泉，东京出发 07:30–18:30，3 至 69 岁可参加",
  }),
  withKlookLocale(yetiSkiDayTrip, LOCALE, {
    title: "富士山二合目 Yeti 滑雪一日游",
    desc: "缆车票、滑雪装备和东京出发的巴士一次预订，含团体滑雪课（没有单板滑雪课）",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京出发玩雪一日游" }];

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
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.85rem" }}>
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

export default function ZhCnTokyoSnowDayTripPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
            适合想看雪、玩雪多于滑雪的人的东京出发一日游：雪橇、第一次尝试滑雪、带小朋友，以及富士山景色。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "2026–27 开放日期", "不滑雪也能玩", "孩子与穿着"].map((t) => (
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
            <strong>2026–27 年东京出发的玩雪一日游</strong>，目的地是富士山或新潟。
            <strong>富士山 Yeti 滑雪场（Fujiyama Snow Resort Yeti）已经开放</strong>（2026 年 11 月 16 日营业 9:00–22:00），12 月 5
            日起从新宿坐 Yeti 直达巴士 2 小时 30 分；<strong>富士天滑雪场（Fujiten Snow Resort）预计 2026 年 12 月下旬开放</strong>；
            <strong>GALA汤泽（GALA Yuzawa）原定 12 月 19 日开放的滑雪道因积雪不足推迟</strong>（新日期未定，12 月 21 日只能玩雪、滑雪橇），从东京站坐最快的新干线 71 分钟（GALA 官网 11 月
            1 日的数据；官网首页则标注为 77 分钟）。不滑雪只想玩雪橇的话，Yeti 的雪橇滑道预计 12 月上旬开放，富士天有 Chibikko Ai Land
            玩雪区，因此玩雪一日游最适合 12 月下旬以后参加。开放日期以各滑雪场官网为准，{RECHECKED}确认。
          </p>
        </section>

        <KlookTripPrep
          label="预订这趟行程"
          heading="预订你的玩雪一日游"
          intro="一日游、新宿出发地附近的住宿、机场巴士和上网套餐。Klook 价格随日期变化，请打开产品页面查看你出发日期的价格。"
          items={tripPrepItems}
          headingLevel={3}
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>去哪里</p>
                <p className={styles.verdictStatValue}>富士山的 Yeti 或富士天</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>从新宿出发</p>
                <p className={styles.verdictStatValue}>Yeti 直达巴士 2 小时 30 分</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>不滑雪</p>
                <p className={styles.verdictStatValue}>雪橇滑道和玩雪区</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>玩雪开始</p>
                <p className={styles.verdictStatValue}>12 月起（预定日期见下方）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>东京出发玩雪一日游</strong>，一般是坐巴士参加去富士山雪地的一日游：<strong>富士山 Yeti 滑雪场</strong>或
              <strong>富士天滑雪场</strong>。从新宿坐 Yeti 直达巴士 <strong>2 小时 30 分</strong>，东京出发的一日游从出发到返回约{" "}
              <strong>11 小时</strong>。不需要会滑雪：两处都有雪橇和玩雪区，选择含滑雪服和装备租赁的一日游，就能空手前往。想正式滑雪，
              请改坐新干线去 <strong>GALA汤泽</strong>，从东京站最快班次 71 分钟。依各滑雪场官网，{OWN}确认。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                富士天玩雪＋富士山景 →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                东京出发 Yeti 一日游 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>去哪里</span>
          <h2 className={styles.sectionTitle}>从东京出发，一日游可以去哪里看雪？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>富士山的 Yeti 或富士天，或新潟的 GALA汤泽。</strong>Yeti 和富士天都是东京出发玩雪一日游的目的地，两处都有可以玩雪橇的区域。GALA
            汤泽则是设有专用新干线车站的滑雪场。
          </p>
          <Table head={["地点", "位置", "从东京怎么去", "玩雪区", "2026–27 雪季"]} rows={placeRows} />
          <p className={styles.bodyText} style={noteStyle}>
            Yeti 信息来自 yeti-resort.com（首页、园区介绍、常见问题、直达巴士页面），富士天信息来自 fujiten.net（首页、营业时间与费用、常见问题、交通），均于{OWN}确认。GALA
            汤泽的雪季日期和火车时间来自 gala.co.jp，2026 年 11 月 1 日确认；玩雪公园来自 gala.co.jp，{OWN}确认。降雪和天气可能改变所有日期，请在出发当周查看滑雪场官网。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最后确认：2026-11-16　https://www.yeti-resort.com/、https://fujiten.net/、https://gala.co.jp/winter/
          </p>
          <Stay22Map place="tokyoStation" />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>不滑雪也可以</span>
          <h2 className={styles.sectionTitle}>不滑雪也可以玩雪吗？</h2>
          <p className={styles.bodyText}>
            <strong>可以，三处都可以。</strong>Yeti 有雪橇专用滑道和独立的玩雪区，旁边设有儿童活动室；那里只能使用普通塑料雪橇，滑雪道禁止使用雪橇。富士天的儿童玩雪区
            Chibikko Ai Land 雪橇租赁每个 ¥800。GALA汤泽位于中央区山脚的 Yukiasobi Park 玩雪公园，有雪橇滑道和免费玩雪区。
          </p>
          <p className={styles.bodyText}>
            参加一日游时，请选择符合目的的套餐：Yeti 一日游除了双板和单板滑雪套餐，也有雪橇套餐；富士天一日游是顺道观光、以玩雪为主的行程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Yeti 雪橇套餐 →
            </KlookLink>
            <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              富士天玩雪一日游 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎么选</span>
          <h2 className={styles.sectionTitle}>第一次去，Yeti 和富士天哪个更适合？</h2>
          <p className={styles.bodyText}>
            <strong>想让行程最简单，就选 Yeti，想看富士山景色并顺道观光选富士天。</strong>Yeti 最早开放，位于富士山山腰海拔 1,300–1,450
            米，有从新宿出发的自营直达巴士，也有东京站和新宿出发的一日游。设有 4 条滑雪道（A 至 D）及雪橇专用滑道，范围不大，第一次去也不容易迷路。富士天从北侧面对富士山，有观景吊椅；Klook
            一日游会搭配河口湖的大石公园，在那里可以欣赏隔湖远眺富士山的经典景色。
          </p>
          <p className={styles.bodyText}>
            山顶能否看清楚无法保证：无论在哪个滑雪场、哪一天，富士山山顶都可能被云层遮挡。如果目的是滑雪而不是看雪，请看{" "}
            <Link href="/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo" style={linkStyle}>
              东京到 GALA汤泽攻略
            </Link>
            ，内容包括东京站出发的直达新干线、JR Pass 使用规则，以及 GALA 的缆车票和装备租赁价格。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一日游</span>
          <h2 className={styles.sectionTitle}>富士天玩雪一日游还是 Yeti 一日游：东京出发该订哪一个？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>根据自己的游玩计划选择：</strong>只玩雪、第一次上滑雪课、结束后泡温泉，或在路上顺道观光富士山。
          </p>
          <Table
            head={["类型", "行程", "出发地", "时长", "产品页面说明", ""]}
            rows={tourRows.map((row) => [
              row.kind,
              row.tour,
              row.from,
              row.length,
              row.note,
              <KlookLink key="cta" href={row.url} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
                查看日期 →
              </KlookLink>,
            ])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            信息来自各 Klook 产品页面，{OWN}确认。Klook 价格随日期和套餐变化，因此不列出价格。集合地点、套餐内容和取消期限因产品而异。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ALL_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Klook 上所有 Yeti 行程 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>什么时候去</span>
          <h2 className={styles.sectionTitle}>东京近郊的雪季什么时候开始？</h2>
          <p className={styles.bodyText}>
            <strong>Yeti 秋天就开放，但玩雪要等到 12 月。</strong>{OWN}确认时，Yeti 已开放雪季初期的滑雪道（当天 9:00–18:00）。雪橇专用滑道预计 12
            月上旬开放，玩雪区预计 12 月下旬。富士天预计 2026 年 12 月下旬开放，至 2027 年 4 月上旬。GALA汤泽原定 12 月 19 日开放的滑雪道已推迟，新日期确定后公布（2026 年 12 月 21 日确认）。
          </p>
          <p className={styles.bodyText}>
            <strong>最佳时期：</strong>想玩雪橇的话，是所有玩雪区预计都已开放的 12 月下旬至 2 月。新宿出发的 Yeti 直达巴士 12 月 5
            日起运行。如果行程固定在周末或日本年末年初假期，日期一确定就预订一日游，不要等天气预报，预订时也请确认产品的取消期限。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>自由行</span>
          <h2 className={styles.sectionTitle}>不参加一日游要怎么去？</h2>
          <p className={styles.bodyText}>
            <strong>Yeti：</strong>从新宿站坐滑雪场的直达巴士（2 小时 30 分，12 月 5 日起，车费含 1 日缆车票），或从御殿场站、三岛站、裾野站坐公共巴士。
            <strong>富士天：</strong>坐火车到河口湖站，再坐出租车约 20 分钟，或坐雪季运行的收费接驳车。带孩子的话参加一日游更简单，因为装备在滑雪场就能准备好，巴士也会等你。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>穿什么</span>
          <h2 className={styles.sectionTitle}>玩雪一日游要穿什么？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>滑雪服可以租借，手套和帽子需要自备。</strong>两个滑雪场都出租成人和儿童尺码的外套和裤子，但都不出租手套和帽子。
          </p>
          <Table head={["物品", "Yeti", "富士天", "建议"]} rows={gearRows} />
          <p className={styles.bodyText} style={noteStyle}>
            信息来自 yeti-resort.com（常见问题、园区介绍）和 fujiten.net（租赁页面），{OWN}确认。富士天的 1 日租赁价格以滑雪场公布的价格为准；Yeti
            的价格请看 Yeti 的租赁页面。两处在人多的日子租赁数量都有限。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>带孩子</span>
          <h2 className={styles.sectionTitle}>玩雪一日游适合带孩子吗？</h2>
          <p className={styles.bodyText}>
            <strong>适合，玩雪区本来就是为孩子设计的。</strong>Yeti 3 岁起收儿童费用，玩雪区旁有儿童室，装备租赁中心内设有尿布更换台；免费儿童活动已结束，预计推出面向幼儿的付费课程。富士天的
            Chibikko Ai Land 是儿童玩雪区。Klook 的 Yeti＆温泉一日游接受 3 至 69 岁参加。11 小时对小朋友来说很长，请准备零食和替换衣物。更多亲子行程请看{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>
              东京亲子行程（英文）
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>天气与取消</span>
          <h2 className={styles.sectionTitle}>下雨或下大雪时会怎样？</h2>
          <p className={styles.bodyText}>
            <strong>一日游通常照常出发。</strong>Yeti 一日游的产品页面写明下雨不取消，接送时间可能因交通和天气而变化。Yeti＆温泉一日游可在 24
            小时前免费取消。各产品的取消期限不同，付款前请先确认。如果不只是玩雪，还打算双板或单板滑雪，请先确认保单写明了这些活动：{" "}
            <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>
              日本滑雪与单板滑雪旅游保险攻略
            </Link>{" "}
            整理了滑雪道内的保障、头盔和救援费用。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={YETI_ONSEN_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Yeti＆温泉一日游 →
            </KlookLink>
            <KlookLink href={YETI_LESSON_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              初学者课程＆玩雪 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>规划冬季旅行</span>
          <h2 className={styles.sectionTitle}>玩雪一日游怎么安排进冬季行程？</h2>
          <p className={styles.bodyText}>
            这是以东京为出发地的一日游行程；如果想去一天内无法往返的地区看厚厚的积雪，{" "}
            <Link href="/guides/attractions/tohoku-winter-itinerary" hrefLang="en" style={linkStyle}>
              东北冬季行程（英文）
            </Link>{" "}
            用 4 天游览仙台、藏王树冰和银山温泉。{" "}
            <Link href="/zh-cn/guides/attractions/japan-winter-itinerary" style={linkStyle}>
              日本冬季行程
            </Link>{" "}
            把玩雪的日子安排进较长的旅程；如果重点不是雪，{" "}
            <Link href="/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo" style={linkStyle}>
              富士山一日游攻略
            </Link>{" "}
            和{" "}
            <Link href="/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>
              河口湖一日游攻略
            </Link>{" "}
            介绍了湖畔一带的观光行程。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={GALA_LIFT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              GALA汤泽缆车票 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="一日游的接送通知、滑雪场营业时间和道路封闭消息，都会发到你的手机上。请在出发前准备好上网套餐。" />

        <p className={styles.bodyText}>
          富士天从河口湖站前往，和游乐园同样位于富士急沿线；想在富士山一带的行程中加入游乐设施，请看{" "}
          <Link href="/zh-cn/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>
            富士急乐园门票攻略
          </Link>
          。
        </p>

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            从东京出发较长的滑雪旅行，白马的{" "}
            <Link href="/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>
              八方尾根
            </Link>{" "}
            成人 1 日票旺季 ¥9,800，12 月 19 日之前 ¥6,400。
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026–27 年东京近郊成人缆车票价格：{" "}
            <Link href="/guides/attractions/fujiten-lift-ticket" hrefLang="en" style={linkStyle}>
              富士天滑雪场（英文）
            </Link>{" "}
            平日 1 日 ¥5,800；{" "}
            <Link href="/guides/attractions/karuizawa-prince-ski-lift-ticket" hrefLang="en" style={linkStyle}>
              轻井泽王子大饭店滑雪场（英文）
            </Link>{" "}
            目前 ¥8,000，12 月 19 日起 ¥10,000；{" "}
            <Link href="/guides/attractions/naeba-lift-ticket" hrefLang="en" style={linkStyle}>
              苗场缆车票（英文）
            </Link>{" "}
            ¥9,800。轻井泽王子就在轻井泽站旁，滑雪场和奥特莱斯可以安排进同一趟{" "}
            <Link href="/guides/attractions/karuizawa-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>
              东京出发轻井泽一日游（英文）
            </Link>
            ：坐北陆新干线约 1 小时，单程 ¥5,930。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="Klook 上的东京出发玩雪一日游"
          intro="玩雪、第一次上课、温泉或富士山景色。时长、集合地点和包含内容请看各产品页面。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", title: "东京到GALA汤泽 2026-27：新干线时间・票价・开放日" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程" },
            { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "东京出发富士山一日游" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "东京亲子行程（英文）" },
            { href: "/zh-cn/guides/attractions", title: "更多日本景点门票 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在富士山玩雪，回东京吃晚餐</h2>
            <p className={styles.ctaBannerDesc}>在富士天一边欣赏富士山一边玩雪，或参加有雪橇套餐的 Yeti 一日游。</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={FUJITEN_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                富士天玩雪一日游 →
              </KlookLink>
              <KlookLink href={YETI_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Yeti 一日游 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
