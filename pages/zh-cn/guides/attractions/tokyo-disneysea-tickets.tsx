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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  tokyoDisneyOneDayPassport,
  tokyoDisneySeaSameDayCards,
  tokyoDisneyTripPrep,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd, productOfferJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, monthLabel } from "../../../../lib/i18n";

// Simplified Chinese edition of /guides/attractions/tokyo-disneysea-tickets, as of 2026-12-12 (task
// jtk-20261212-TR01). Same answer, quick answer, five question sections with five tables, CTAs, same-day
// cards, hotel block, trip-prep, eSIM card, five FAQ, related cards and banner as the English page, in the
// same order. Every price, date, closure and source is the English page's (Tokyo Disney Resort's own pages,
// read 6 Dec 2026); nothing added and no first-hand claims. Area, attraction, show and Premier Access names
// are the resort's own Simplified Chinese names (tokyodisneyresort.jp/sc/tds/attraction.html and
// /sc/tdr/guide/app_service/disneypremieraccess.html, read 12 Dec 2026). Title term: 东京迪士尼海洋门票
// (Singapore / Malaysia queries 东京迪士尼海洋 门票 价格、购买).
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tokyo-disneysea-tickets";
const LAST_CHECKED = "2026-12-06";
const CAL_URL = "https://www.tokyodisneyresort.jp/sc/ticket/index.html";
const CAL_DEC_URL = "https://www.tokyodisneyresort.jp/en/ticket/index/202612/";
const ATTR_URL = "https://www.tokyodisneyresort.jp/sc/tds/attraction.html";
const DPA_URL = "https://www.tokyodisneyresort.jp/sc/tdr/guide/app_service/disneypremieraccess.html";
const FS_FAQ_URL = "https://faq-en.tokyodisneyresort.jp/answer/6838947bb5f9218ff51a969e/";
const VALIDITY_URL = "https://faq-en.tokyodisneyresort.jp/answer/680ba03d01fdf7431bafb1d5/";
const CHANGE_URL = "https://www.tokyodisneyresort.jp/en/ticket/change/howto.html";
const TICKET_URL = klookFor(tokyoDisneyOneDayPassport.url, LOCALE);

const TITLE = "东京迪士尼海洋门票 2026：价格、购买方法与最便宜的日期";
const DESC =
  "东京迪士尼海洋门票价格：成人一日护照按日期 ¥8,900–¥12,400（官方）。提前 2 个月开售的购票方法、梦幻泉乡、最便宜的日期与暂停开放的设施。";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** Price by date, adult / junior (12–17) / child (4–11). First row is the answer. */
const priceRows: ReactNode[][] = [
  ["结论：2026 年 12 月 6 日至 2027 年 4 月 3 日的所有日期", "¥8,900–¥12,400", "¥7,400–¥10,200", "¥5,300–¥5,900", "按日期而定"],
  ["2026 年 12 月工作日（7–11 日、14–18 日、21–23 日）", "¥10,900", "¥9,000", "¥5,600", "正在销售"],
  ["12 月周日（6、13、20 日）、24 日及 27–31 日", "¥11,900", "¥9,800", "¥5,900", "正在销售"],
  ["12 月 12、19、25、26 日（最高价）", "¥12,400", "¥10,200", "¥5,900", "正在销售"],
  ["2027 年 1 月 1–3 日", "¥11,900", "¥9,800", "¥5,900", "正在销售"],
  ["1 月 6–8 日（最低价格）", "¥8,900", "¥7,400", "¥5,300", "正在销售"],
  ["1–3 月工作日（含 1 月 4、5、11 日）", "¥9,900", "¥8,200", "¥5,600", "2 月 6 日及以前正在销售；之后的日期每天日本时间 14:00 开售"],
  ["1–3 月周末，以及 3 月 20–26 日", "¥10,900", "¥9,000", "¥5,600", "2 月 6 日及以前正在销售；之后的日期每天日本时间 14:00 开售"],
  ["3 月 27 日至 4 月 3 日（春假）", "¥11,900", "¥9,800", "¥5,900", "尚未开售"],
];

/** Where to buy. First row is the recommendation. */
const buyRows: ReactNode[][] = [
  [
    "推荐：官方网站或 App",
    "每天日本时间 14:00 起，开售 2 个月后同一天的门票",
    "有效期内可在网上免费改日期；因个人原因不予退款",
    "购买日起 1 年后的同一天",
  ],
  [
    "官方授权的海外在线旅行社（例如 Klook）",
    "购票渠道已上架的日期；中文结账页面，可用海外信用卡",
    "通过购票渠道，按其条款办理",
    "入园日起 1 个月后的同一天",
  ],
  ["东京迪士尼海洋入口", "不售票，没有门票无法入园", "—", "—"],
];

/** The eight areas and the headline rides in each, from the official attraction list. */
const areaRows: ReactNode[][] = [
  ["梦幻泉乡（最新园区）", "安娜与艾莎的冰雪之旅、乐佩公主天灯盛会、小飞侠梦幻岛历险记、奇妙仙子妙妙小车", "入园的游客都能进入；排队或使用迪士尼尊享卡体验"],
  ["地中海港湾（入口一带）", "翱翔：梦幻奇航、威尼斯贡多拉游船、港湾上的表演", "翱翔是开园后游客最先赶去的另一项设施"],
  ["美国海滨", "玩具总动员疯狂游戏屋、惊魂古塔（2027 年 1 月 13 日至 3 月 31 日为“Level 13”版本）", "两项都可使用迪士尼尊享卡"],
  ["发现港", "海底巡游艇：尼莫和好友的海洋世界、迪士尼海洋电气化铁路", "电气化铁路 2027 年 1 月 8 日至 2 月 10 日暂停开放"],
  ["失落河三角洲", "印第安纳琼斯冒险旅程：水晶骷髅头魔宫、忿怒双神", "忿怒双神 2027 年 3 月 17 日至 4 月 10 日暂停开放"],
  ["阿拉伯海岸", "辛巴达传奇之旅、神灯剧场", "神灯剧场 2026 年 12 月 8–22 日暂停开放"],
  ["美人鱼礁湖", "旋转海藻杯、河豚气球竞赛、爱丽儿游乐场（室内）", "适合幼儿的园区；爱丽儿游乐场 2027 年 1 月 5 日至 2 月 15 日暂停开放"],
  ["神秘岛（火山内部）", "地心探险之旅、海底两万里", "地心探险之旅 2027 年 1 月 8 日至 3 月 8 日暂停开放"],
];

/** Disney Premier Access at DisneySea, per person per access. First row is the answer. */
const dpaRows: ReactNode[][] = [
  ["结论：先用免费的预约排队卡（Standby Pass）或排队，只为最想玩的一项付费", "¥0–¥2,500", "在 App 购买；每张园区门票一次只能持有一张"],
  ["安娜与艾莎的冰雪之旅", "¥2,500", "梦幻泉乡"],
  ["翱翔：梦幻奇航", "¥2,500", "地中海港湾"],
  ["乐佩公主天灯盛会／小飞侠梦幻岛历险记", "各 ¥2,000", "梦幻泉乡"],
  ["玩具总动员疯狂游戏屋／地心探险之旅", "各 ¥2,000", "地心探险之旅 2027 年 1 月 8 日至 3 月 8 日暂停开放"],
  ["惊魂古塔／忿怒双神／印第安纳琼斯冒险旅程", "各 ¥1,500", "—"],
  ["表演：坚信！～梦想之海～、舞动全球！、梦想起飞", "各 ¥2,500", "指定编号的观赏位置"],
];

/** Closures that change a 2026–27 visit. First row is the answer. */
const closureRows: ReactNode[][] = [
  ["结论：想玩到所有热门设施，请在 2027 年 1 月 8 日前或 3 月 8 日后前往", "今年冬天暂停开放数周的热门设施只有地心探险之旅"],
  ["神灯剧场", "2026 年 12 月 8–22 日"],
  ["爱丽儿游乐场", "2027 年 1 月 5 日至 2 月 15 日"],
  ["地心探险之旅", "2027 年 1 月 8 日至 3 月 8 日"],
  ["迪士尼海洋电气化铁路（两站）", "2027 年 1 月 8 日至 2 月 10 日"],
  ["忿怒双神", "2027 年 3 月 17 日至 4 月 10 日"],
  ["辛巴达传奇之旅", "2027 年 3 月 17 日至 4 月 16 日"],
  ["安娜与艾莎的冰雪之旅", "2027 年 4 月 7–30 日"],
  ["翱翔：梦幻奇航", "2027 年 4 月 10–11 日"],
  ["缩短开放时间（9:00–18:30）", "2027 年 1 月 22 日、2 月 5 日、2 月 19 日、3 月 5 日（1 月 28 日至 19:00）"],
];

const faqItems: FaqItem[] = [
  {
    q: "东京迪士尼海洋门票多少钱？",
    a: `按东京迪士尼度假区官方价格日历（2026 年 12 月 6 日至 2027 年 4 月 3 日），东京迪士尼海洋成人一日护照按日期为 ¥8,900–¥12,400：2026 年 12 月 ¥10,900–¥12,400，2027 年 1 月 6–8 日 ¥8,900，1–3 月大部分工作日 ¥9,900。青少年（12–17 岁）¥7,400–¥10,200，儿童（4–11 岁）¥5,300–¥5,900，3 岁及以下免费。最后确认：${LAST_CHECKED}。`,
  },
  {
    q: "东京迪士尼海洋门票怎么买？",
    a: `在东京迪士尼度假区官方网站或 App 购买，每个日期提前 2 个月于每天日本时间 14:00 开售；也可以在 Klook 等官方授权的在线旅行社购买。入口不售票，售罄的日期无法入园。官网购买的门票有效期至购买日起 1 年后的同一天，可在网上免费改日期；在海外在线旅行社购买的门票有效期至入园日起 1 个月后。最后确认：${LAST_CHECKED}。`,
  },
  {
    q: "梦幻泉乡需要另外买票吗？",
    a: `不需要。根据东京迪士尼度假区的常见问题，所有进入东京迪士尼海洋的游客都能进入梦幻泉乡，排队即可体验园区内的设施。App 也销售迪士尼尊享卡：安娜与艾莎的冰雪之旅 ¥2,500，乐佩公主天灯盛会和小飞侠梦幻岛历险记各 ¥2,000。最后确认：${LAST_CHECKED}。`,
  },
  {
    q: "哪天去东京迪士尼海洋最便宜？",
    a: `2027 年 1 月 6、7、8 日，成人 ¥8,900，是 2026 年 12 月至 2027 年 4 月初官方日历上的最低价格。1 月 4 日至 3 月中旬大部分工作日 ¥9,900，周末 ¥10,900；12 月 12、19、25、26 日最高，为 ¥12,400。地心探险之旅于 2027 年 1 月 8 日至 3 月 8 日暂停开放。最后确认：${LAST_CHECKED}。`,
  },
  {
    q: "东京迪士尼乐园和迪士尼海洋能一天玩完吗？",
    a: `仅凭一张门票无法游玩两个园区。每张一日护照都指定一个园区和一个日期，购买后无法更改园区和票种，所以两个园区需要两张门票，通常分两天去。两个园区在每个日期的票价都相同。最后确认：${LAST_CHECKED}。`,
  },
];

/** The English page's same-day cards (Maihama hotel, Haneda bus, eSIM), in Simplified Chinese, on Klook's zh-CN path. */
const SAME_DAY_COPY: Partial<KlookSameDayCard>[] = [
  {
    label: "舞滨周边酒店",
    ctaLabel: "在 Klook 查看舞滨酒店 →",
    kind: "酒店",
    why: "东京迪士尼海洋大部分日期开放时间为 9:00–21:00。住在舞滨，开园时即可入园，直奔翱翔和梦幻泉乡，夜间表演结束后也能很快回到酒店。",
  },
  {
    label: "羽田机场利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    kind: "机场巴士",
    why: "羽田机场巴士的商品页面将东京迪士尼度假区列为目的地之一，抵达当天就能带着行李直接到度假区。",
  },
  {
    label: "Klook 日本上网卡（eSIM）",
    ctaLabel: "在 Klook 查看上网卡方案 →",
    kind: "eSIM",
    why: "迪士尼尊享卡、预约排队卡和手机点餐都在园内的东京迪士尼度假区 App 使用，整天都需要上网。",
  },
];
const sameDayCards: KlookSameDayCard[] = tokyoDisneySeaSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_COPY[i]));

/** The English page's remaining trip-prep items (Urayasu hotels, Narita bus), in Simplified Chinese. */
const tripPrepItems = [
  withKlookLocale(tokyoDisneyTripPrep[1], LOCALE, {
    label: "浦安／新浦安酒店",
    ctaLabel: "在 Klook 查看浦安酒店 →",
    why: "再远一站，但通常比度假区旁的酒店便宜，这一带不少酒店有免费接驳车到园区入口；不过需要配合接驳车时刻表，而不是乘坐单轨电车。",
  }),
  withKlookLocale(tokyoDisneyTripPrep[3], LOCALE, {
    label: "成田机场利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    why: "从成田入境的话，乘坐同一家公司运营的利木津巴士，可携带行李前往东京市区的酒店和车站；各线路目的地不同，购票前请确认所选日期的停靠站。",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "东京迪士尼海洋门票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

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
                  <td
                    key={c}
                    className={c === 0 ? styles.tdProvider : undefined}
                    style={c === 0 ? (r === 0 ? { fontWeight: 700 } : undefined) : { fontSize: "0.88rem", fontWeight: r === 0 ? 700 : undefined }}
                  >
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

function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text)", fontWeight: 600 }}>
      {children}
    </a>
  );
}

export default function ZhCnTokyoDisneySeaTicketsPage({ updated }: { updated: PageUpdated }) {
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productOfferJsonLd({
              route: ROUTE,
              name: "东京迪士尼海洋一日护照",
              description: DESC,
              brand: "Tokyo Disney Resort",
              currency: "JPY",
              lowPrice: 5300,
              highPrice: 12400,
              offerCount: 3,
            }),
          }}
        />
      </Head>

      <Breadcrumb trail={trail} />

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新于 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            东京迪士尼海洋门票 2026：{" "}<br />价格、购买方法与最便宜的日期
          </h1>
          <p className={styles.heroSubtitle}>
            到 2027 年 4 月初每个日期的东京迪士尼海洋一日护照价格、购票渠道、梦幻泉乡的规定，以及哪几天最便宜、那几天有哪些设施暂停开放。
          </p>
          <div className={styles.heroBadges}>
            {["官方价格日历", "梦幻泉乡入园规定", "2026–27 年设施暂停开放"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* The answer, before anything else on the page. */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>东京迪士尼海洋一日护照成人 ¥8,900–¥12,400</strong>，根据东京迪士尼度假区官方票价日历，票价因日期而异：2026 年 12 月 ¥10,900–¥12,400，2027 年 1 月 6–8 日 ¥8,900，1–3 月大部分工作日 ¥9,900（青少年 ¥7,400–¥10,200，儿童 ¥5,300–¥5,900）。
            <strong>门票只在网上销售</strong>：在官方网站或 App 于入园日 2 个月前的日本时间 14:00 起购买，或在 Klook 等官方授权的购票渠道购买；入口不售票。梦幻泉乡不需要另外买票：入园的游客都能进入并排队体验，也可以付 ¥2,000–¥2,500 购买迪士尼尊享卡。价格、开售时间和规定均于 {LAST_CHECKED} 在度假区官方页面确认。
          </p>
          <p className={styles.bodyText}>
            本页只介绍东京迪士尼海洋。两个园区共通的规定（票种、有效期、改日期、指定日期门票与未指定日期门票）请看{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-disney-tickets" style={linkStyle}>
              东京迪士尼门票
            </Link>
            ，想早点入园的住宿选择请看{" "}
            <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en" style={linkStyle}>
              东京迪士尼酒店（英文）
            </Link>
            。
          </p>
        </section>

        {/* Quick Answer Box */}
        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速结论</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人一日护照</p>
                <p className={styles.verdictStatValue}>按日期 ¥8,900–¥12,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>开售时间</p>
                <p className={styles.verdictStatValue}>提前 2 个月，日本时间 14:00</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>梦幻泉乡</p>
                <p className={styles.verdictStatValue}>门票已包含；排队或尊享卡 ¥2,000–¥2,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最便宜的日期</p>
                <p className={styles.verdictStatValue}>2027 年 1 月 6–8 日，¥8,900</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>要点：</strong>先定日期（价格和暂停开放的设施都取决于日期），在提前 2 个月开售时购票，入园前先在手机上安装 App；迪士尼尊享卡、预约排队卡和手机点餐都在 App 里使用。如果官网不接受你的海外信用卡，Klook 是提供中文结账页面的官方授权购票渠道。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看东京迪士尼海洋门票 →
              </KlookLink>
            </div>
            <KlookSameDayCards
              heading="迪士尼海洋当天一起订：酒店、机场巴士、eSIM"
              cards={sameDayCards}
              locale={LOCALE}
              footnote={
                <>
                  迪士尼酒店、官方酒店，以及哪些酒店可以提前进入东京迪士尼海洋，请看{" "}
                  <Link href="/guides/attractions/tokyo-disney-hotels" hrefLang="en">东京迪士尼酒店（英文）</Link>的比较。
                </>
              }
            />
          </div>
        </div>

        <EsimCtaTop />

        {/* Q1 — price */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>2026–27 年东京迪士尼海洋门票多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            成人一日护照按日期 ¥8,900–¥12,400。度假区采用浮动票价，东京迪士尼乐园在同一日期的票价也相同。傍晚入园的门票更便宜：After 5 护照（工作日 17:00 起）12 月工作日成人 ¥6,600，After 3 护照（周末及节假日 15:00 起）12 月周末 ¥9,500–¥9,900。
          </p>
          <Table head={["日期（东京迪士尼海洋）", "成人（18 岁及以上）", "青少年（12–17 岁）", "儿童（4–11 岁）", "销售状态"]} rows={priceRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最后确认：{LAST_CHECKED}</strong>。来源：<Source href={CAL_URL}>tokyodisneyresort.jp/sc/ticket/</Source>{" "}
            以及 <Source href={CAL_DEC_URL}>/en/ticket/index/202612/</Source> 至 2027 年 3 月的每月票价日历（2026 年 12 月 6 日下午 2:20 的数据）。3 岁及以下免费。2027 年 2 月 7 日以后的日期虽已显示价格，但会在提前 2 个月的日本时间 14:00 逐日开售；票价由度假区制定，可能调整。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在官方授权渠道购买：在 Klook 查看迪士尼海洋一日护照 →
            </KlookLink>
          </div>
        </section>

        {/* Q2 — how to book */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>购票方法</span>
          <h2 className={styles.sectionTitle}>东京迪士尼海洋门票怎么买？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            只能网上购票：官方网站或 App 每天日本时间 14:00 开售 2 个月后的日期，也可以在 Klook 等官方授权的在线旅行社购买。入口完全不售票，度假区说明售罄的日期无法入园；不过售罄的门票可能会在不另行通知的情况下重新开售。
          </p>
          <Table head={["购票渠道", "开售时间／方法", "改期和退款", "有效期"]} rows={buyRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最后确认：{LAST_CHECKED}</strong>。来源：<Source href={CAL_URL}>销售时间表</Source>、
            <Source href={VALIDITY_URL}>有效期常见问题</Source>和<Source href={CHANGE_URL}>园区门票变更</Source>
            （tokyodisneyresort.jp）。东京 14:00 是伦敦 05:00、洛杉矶前一天 13:00。两个园区的完整规定请看
            <Link href="/zh-cn/guides/attractions/tokyo-disney-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              东京迪士尼门票指南
            </Link>
            。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看迪士尼海洋可购买日期 →
            </KlookLink>
          </div>
        </section>

        <HotelStayBlock city="tokyo" areas={["disneyResort", "maihama", "tokyoStation"]} locale={LOCALE} />

        {/* Q3 — areas and Fantasy Springs */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>园区</span>
          <h2 className={styles.sectionTitle}>东京迪士尼海洋有哪些园区？梦幻泉乡需要另外买票吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            共有八个主题园区，梦幻泉乡是其中之一，不需要另外买票。根据东京迪士尼度假区的常见问题，所有进入东京迪士尼海洋的游客都能进入梦幻泉乡，排队即可体验；四项游乐设施中有三项可购买迪士尼尊享卡。东京迪士尼海洋 25 周年“Sparkling Jubilee”周年庆期间持续到 2027 年 3 月 31 日。
          </p>
          <Table head={["园区", "主要设施", "2026–27 年注意事项"]} rows={areaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最后确认：{LAST_CHECKED}</strong>。来源：<Source href={ATTR_URL}>东京迪士尼海洋游乐设施</Source>
            （园区、开放时间、暂停开放）和<Source href={FS_FAQ_URL}>梦幻泉乡常见问题</Source>（2026 年 8 月 31 日更新）。梦幻泉乡的三家餐厅只接受手机点餐（Disney Mobile Order）。
          </p>
        </section>

        {/* Q4 — best days */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>前往日期</span>
          <h2 className={styles.sectionTitle}>2026–27 年哪几天去东京迪士尼海洋最好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            从价格看，是 2027 年 1 月 6–8 日（¥8,900），其次是 1 月至 3 月中旬 ¥9,900 的工作日。度假区不公布客流量预测，但官方日历上 12 月的周六和圣诞节（¥12,400）、新年和春假（¥11,900）票价最高。确定冬季日期前请先确认暂停开放的设施：地心探险之旅于 2027 年 1 月 8 日至 3 月 8 日暂停开放。
          </p>
          <Table head={["暂停开放或变更", "日期"]} rows={closureRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最后确认：{LAST_CHECKED}</strong>。来源：<Source href={ATTR_URL}>东京迪士尼海洋游乐设施（暂停开放的设施）</Source>，以及
            <Source href={CAL_DEC_URL}>官方门票日历</Source>上各日期的开放时间。一般开放时间为 9:00–21:00。暂停开放由度假区决定，可能增加或调整。
          </p>
        </section>

        <KlookTripPrep
          label="同一趟旅行一起订"
          heading="去迪士尼海洋之前还要订什么"
          intro="远一站、更便宜的酒店区，以及从成田入境时的机场巴士。打开商品页查看你所选日期的价格。"
          items={tripPrepItems}
          locale={LOCALE}
        />

        {/* Q5 — the day itself */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>入园当天</span>
          <h2 className={styles.sectionTitle}>迪士尼海洋的迪士尼尊享卡多少钱？值得买吗？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            每人每次 ¥1,500–¥2,500，门票以外另付：安娜与艾莎的冰雪之旅和翱翔：梦幻奇航 ¥2,500，乐佩公主、小飞侠、玩具总动员疯狂游戏屋和地心探险之旅 ¥2,000。在东京迪士尼度假区 App 购买，每张园区门票一次只能买一张（下一张可在 60 分钟后或指定时段开始后购买，以较早者为准），数量有限，付款后无法取消或变更。
          </p>
          <Table head={["迪士尼尊享卡", "每次价格", "园区／备注"]} rows={dpaRows} />
          <p className={styles.bodyText} style={noteStyle}>
            <strong>最后确认：{LAST_CHECKED}</strong>。来源：<Source href={DPA_URL}>迪士尼尊享卡</Source>
            （tokyodisneyresort.jp）。3 岁及以下儿童与已购买的成人同行可免费使用。没有 App 或银行卡的游客，可以在来宾服务所等园内设施购买。
          </p>
        </section>

        <BookingEsimCard lead="迪士尼尊享卡、预约排队卡和手机点餐都在园内的东京迪士尼度假区 App 使用，从入园起就需要上网。" />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            要把迪士尼海洋排进更长的行程吗？它会占用
            <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en" style={linkStyle}>东京三天行程（英文）</Link>
            中的一整天；亲子出行可以在
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={linkStyle}>东京亲子行程（英文）</Link>
            中和迪士尼乐园比较。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="东京迪士尼海洋门票常见问题" />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/tokyo-disney-tickets", title: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买" },
            { href: "/guides/attractions/tokyo-disney-hotels", title: "东京迪士尼酒店 2026：16 家迪士尼、官方与合作酒店（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "东京三天行程（英文）" },
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "东京亲子行程（英文）" },
            { href: "/zh-cn/guides/attractions/japan-attraction-ticket-prices", title: "日本景点门票价格一览" },
            { href: "/guides/attractions/klook-vs-kkday-japan", title: "Klook 与 KKday 日本比较 2026（英文）" },
          ]}
        />

        {/* CTA Banner */}
        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>先选日期，再订住宿</h2>
            <p className={styles.ctaBannerDesc}>
              迪士尼海洋的门票在提前 2 个月的日本时间 14:00 开售。住在舞滨，9:00 开园时步行一小段就到。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                迪士尼海洋门票 →
              </KlookLink>
              <KlookLink href={sameDayCards[0].url} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                舞滨酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
