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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  jrHarukaUrl,
  nankaiRapitUrl,
  jrKansaiAreaPass,
  klookEsim,
  luggageDeliveryCards,
  osakaStayAreas,
  kyotoStayAreas,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Simplified Chinese edition of /guides/transport/haruka-vs-nankai-rapit, as of 2026-12-10 (task
// jtk-20261209-TR02). Same sections, table, question sections (6), FAQ (9) and Klook CTAs as the
// English page, in the same order. Every fare, time, date and source is the English page's
// (westjr.co.jp, nankai.co.jp, kansai-airport.or.jp, japanrailpass.net); nothing added.
// Title term: HARUKA 和南海 Rapi:t 哪个好 — the question Singapore / Malaysia results answer
// (pelago.com/zh nankai-rapit, extrabux.com/chs guide 8247392, bring-you.info/zh-hans
// "关西机场到难波最快路线", gltjp.com/zh-hans 20839). Names follow the site's osaka-airport-transfer
// and kansai-area-pass: HARUKA、南海 Rapi:t、关西机场、HARUKA 单程票、Rapi:t 电子车票、JR 关西地区铁路周游券.
// Klook ad id: the spare list in data/klook-adids.json was empty on 10 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/haruka-vs-nankai-rapit";
const TITLE = "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）";
const H1_LINE = "HARUKA 和南海 Rapi:t 哪个好？";
const H1_REST = "票价、时间与选择（2026）";
const DESC =
  "HARUKA 和南海 Rapi:t 哪个好（2026）：从关西机场去京都乘 HARUKA（¥2,700，约 75 分钟），去难波乘 Rapi:t（¥1,410，最快 34 分钟）。新大阪、梅田与 JR Pass 规定一并整理。";

const CHECKED = dateLabel("2026-11-08", LOCALE);
const FREQ_CHECKED = dateLabel("2026-11-06", LOCALE);
const C01_CHECKED = dateLabel("2026-12-05", LOCALE);
const HARUKA_SRC = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const RAPIT_SRC = "https://www.nankai.co.jp/en_railway/ticket/rapit";

const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const RAPIT_URL = klookFor(nankaiRapitUrl, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const EVERY = "每 30–40 分钟一班（9:00–20:00），其他时段每小时一班";
const HARUKA_SEATS = "指定席与自由席车厢";
const AREA_YES = "可以（自由席；指定席最多 2 次）";

const destinationRows = [
  {
    dest: "推荐",
    train: "京都、新大阪、梅田、天王寺乘 HARUKA；难波乘 Rapi:t",
    time: "34–75 分钟",
    fare: "¥1,410–¥2,700",
    freq: "—",
    seats: "—",
    jrPass: "仅 HARUKA",
    areaPass: "仅 HARUKA",
  },
  { dest: "京都", train: "JR HARUKA", time: "约 75 分钟", fare: "¥2,700", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  { dest: "新大阪", train: "JR HARUKA", time: "约 50 分钟", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  { dest: "大阪站（梅田）", train: "JR HARUKA", time: "约 45 分钟", fare: "¥1,900", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  { dest: "天王寺", train: "JR HARUKA", time: "约 30 分钟", fare: "¥1,600", freq: EVERY, seats: HARUKA_SEATS, jrPass: "可以", areaPass: AREA_YES },
  {
    dest: "难波（道顿堀、心斋桥）",
    train: "南海 Rapi:t",
    time: "最快 34 分钟",
    fare: "¥1,410（超级座席 ¥1,590）",
    freq: "请查看南海时刻表",
    seats: "全车指定席",
    jrPass: "不可以",
    areaPass: "不可以",
  },
];

const questionSections = [
  {
    id: "faster",
    q: "去大阪乘 HARUKA 还是 Rapi:t 更快？",
    a: "要看你去大阪的哪个区域。去难波，Rapi:t 是最快的列车，最快 34 分钟（南海机场急行约 45 分钟）。去天王寺、大阪站（梅田）和新大阪，HARUKA 是直达列车，分别约 30、45 和 50 分钟。",
    more: "HARUKA 不停靠难波，Rapi:t 也不到梅田或新大阪，中途换乘会抵消原本节省的时间。请选择在离酒店最近的车站下车的列车。",
  },
  {
    id: "kyoto",
    q: "从关西机场到京都最快的列车是 HARUKA 还是南海？",
    a: "是 JR HARUKA。从关西机场直达京都站约 75 分钟，使用 HARUKA 单程票成人 ¥2,700，也可以用 JR Pass 或 JR 关西地区铁路周游券乘坐。南海 Rapi:t 只到难波，不去京都，至少要换乘一次。",
    more: "JR 西日本表示 HARUKA 单程票无法在日本境内购买，适用于持外国护照、以“短期滞在”身份入境的旅客，请在出发前准备好。使用此车票不可中途出站。",
  },
  {
    id: "airport-express",
    q: "去难波乘南海 Rapi:t 还是机场急行？",
    a: "想要指定席并且最快到达（最快 34 分钟），请乘 Rapi:t；不想多付特急费用，请乘南海机场急行，只需普通车票，约 45 分钟。",
    more: "乘 Rapi:t 除了车费还要另付特急费用：普通座 ¥700、超级座席（Super Seat）¥910；南海的 Rapi:t 电子车票已包含车费和特急费用，合计 ¥1,410（超级座席 ¥1,590）。两者都在关西机场与难波之间运行，仅凭 JR Pass 都无法乘坐。",
  },
  {
    id: "cheaper",
    q: "HARUKA 和 Rapi:t 哪个更便宜？",
    a: "按外国游客的优惠车票来看，Rapi:t 更便宜：南海 Rapi:t 电子车票到难波 ¥1,410；JR 西日本 HARUKA 单程票到天王寺 ¥1,600，到大阪或新大阪 ¥1,900。持有 JR Pass 或 JR 关西地区铁路周游券的话，乘 HARUKA 不必另外购票。",
    more: "JR 西日本注明 HARUKA 单程票自 2026 年 11 月 1 日起售出的车票调整了价格，所以较早的攻略仍写着其他金额。两种列车到达的车站不同，请比较到你酒店的票价，而不是只看标出的金额。",
  },
  {
    id: "jr-pass",
    q: "JR Pass 可以乘 HARUKA 吗？",
    a: "可以。HARUKA 是 JR 西日本的特急列车，JAPAN RAIL PASS 官方网站写明周游券可乘坐特急列车。Rapi:t 由南海电铁运营，因此仅凭 JR Pass 无法乘坐。",
    more: "JR 西日本的 JR 关西地区铁路周游券也可以乘 HARUKA 的自由席，并可预订指定席最多 2 次。关西机场站售票处的营业时间为上午 5:30 至晚上 11:00。",
  },
  {
    id: "rapit-seats",
    q: "乘 Rapi:t 需要预订座位吗？",
    a: "需要。Rapi:t 全车都是指定席，每位乘客除了车费，还需要指定车次的特急券。南海的 Rapi:t 电子车票把两者合在一起，仅限所选乘车日期使用。",
    more: "南海规定未使用的电子车票最迟可在列车发车前 5 分钟在系统内退票。普通座在 1 至 4 号车厢，超级座席在 5、6 号车厢，两种座席的车程相同。",
  },
];

const faqItems: FaqItem[] = [
  ...questionSections.map((s) => ({ q: s.q, a: s.a })),
  {
    q: "HARUKA 停难波吗？",
    a: "不停。HARUKA 从关西机场开往天王寺、大阪站、新大阪和京都。去难波最快的列车是南海 Rapi:t，最快 34 分钟。",
  },
  {
    q: "可以在关西机场购买 HARUKA 单程票吗？",
    a: "不能。JR 西日本表示 HARUKA 单程票不在日本境内销售。请在出发前购买，到日本后凭护照领取或激活。Rapi:t 电子车票由南海在线销售，需要指定日期。",
  },
  {
    q: "ICOCA & HARUKA 套票还在卖吗？",
    a: `${CHECKED}核实的 JR 西日本英文车票页面，把 HARUKA 单程票列为面向外国游客的 HARUKA 优惠车票，没有列出 ICOCA & HARUKA 套票。ICOCA 卡需要另外在关西机场站的售票机购买，JR 西日本表示不能用信用卡购买。`,
  },
];

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "JR HARUKA 机场特急车票",
    ctaLabel: "查看 HARUKA 车票 →",
    url: HARUKA_URL,
    why: "去京都、新大阪、梅田或天王寺时使用。JR 西日本的 HARUKA 优惠车票不在日本境内销售，必须在出发前购买。",
  },
  {
    label: "南海特急 Rapi:t 车票",
    ctaLabel: "查看 Rapi:t 车票 →",
    url: RAPIT_URL,
    why: "去难波、道顿堀和心斋桥时使用。Rapi:t 全车指定席，提前买好指定车次的车票，到达后就不用排队购票。",
  },
  {
    label: "JR 关西地区铁路周游券（1–4 日）",
    ctaLabel: "查看 JR 关西地区铁路周游券 →",
    url: klookFor(jrKansaiAreaPass.url, LOCALE),
    why: "如果你还要乘 JR 去京都、奈良或姬路，值得比较价格：JR 西日本的这张周游券可以从机场乘 HARUKA 的自由席。",
  },
  {
    label: "难波酒店",
    ctaLabel: "在 Klook 查看难波酒店 →",
    url: klookFor(osakaStayAreas[1].url, LOCALE),
    why: "Rapi:t 开到难波，住在这里的话，长途飞行后不用再换乘。",
  },
  {
    label: "梅田／大阪站周边酒店",
    ctaLabel: "在 Klook 查看梅田酒店 →",
    url: klookFor(osakaStayAreas[0].url, LOCALE),
    why: "HARUKA 停靠大阪站，从关西机场不用换乘约 45 分钟。",
  },
  {
    label: "京都站周边酒店",
    ctaLabel: "在 Klook 查看京都站酒店 →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    why: "京都站是 HARUKA 的终点站，从机场出发，无需换乘，约 75 分钟。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    why: "站台号码、车票二维码和酒店地图都在手机上，出发前装好，过海关时就能上网。",
  },
  withKlookLocale(luggageDeliveryCards.harukaVsRapit, LOCALE, {
    label: "行李配送（大阪、京都酒店 ⇔ 关西机场）",
    ctaLabel: "查看酒店到关西机场的行李配送 →",
    why: "即使乘坐 HARUKA 或 Rapi:t，从车站到酒店仍需自己搬运行李。从大阪或京都的酒店寄出，抵达关西机场后即可领取行李；请在服务商页面确认你的酒店是否在服务范围内。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "日本行李配送攻略（英文）→" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "HARUKA 与南海 Rapi:t 比较" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnHarukaVsNankaiRapitPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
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
          <h1 className={styles.heroTitle}>
            {H1_LINE}
            <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            一种开往难波，另一种开往天王寺、梅田、新大阪和京都。选哪一种，取决于你住在哪里。
          </p>
          <div className={styles.heroBadges}>
            {[`票价 ${CHECKED}核实`, "按目的地比较", "JR Pass 规定"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <p className={styles.bodyText}>
          <strong>去京都乘 HARUKA，去难波乘南海 Rapi:t。</strong>JR HARUKA 从关西机场直达京都约 75 分钟，使用 JR 西日本的 HARUKA 单程票 ¥2,700；乘坐南海 Rapi:t，Rapi:t 电子车票为 ¥1,410，最快 34 分钟到达难波。<strong>去新大阪和梅田（大阪站）</strong>同样是 HARUKA 直达，分别约 50 和 45 分钟，票价都是 ¥1,900；JR Pass 可以乘 HARUKA，但不能乘 Rapi:t。成人票价于{C01_CHECKED}在 JR 西日本与南海官网重新核实；乘车时间依据关西机场与南海的资料，{CHECKED}核实。
        </p>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>难波、心斋桥</p>
                <p className={styles.verdictStatValue}>Rapi:t（最快 34 分钟，¥1,410）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>梅田、新大阪</p>
                <p className={styles.verdictStatValue}>HARUKA（45–50 分钟，¥1,900）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>京都</p>
                <p className={styles.verdictStatValue}>HARUKA（75 分钟，¥2,700）</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>
              ¥1,210 的 JR 关西机场快速、利木津巴士、专车和伊丹机场，请看<Link href="/zh-cn/guides/transport/osaka-airport-transfer" style={{ fontWeight: 600 }}>关西机场到大阪市区交通攻略</Link>中的比较；末班列车之后到达、0:15 的深夜巴士，以及<Link href="/zh-cn/guides/transport/osaka-airport-transfer#by-destination" style={{ fontWeight: 600 }}>关西机场到大阪</Link>的专车也在同一页。直接去京都的话，HARUKA、利木津巴士和拼车接送的比较请看<Link href="/guides/transport/kansai-airport-to-kyoto" style={{ fontWeight: 600 }}>关西机场到京都（英文）</Link>。
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>按目的地</span>
          <h2 className={styles.sectionTitle}>HARUKA 与 Rapi:t 按目的地比较</h2>
          <p className={styles.bodyText}>
            表中每个车站都只有其中一种列车直达，找到离酒店最近的车站，就知道该乘哪一种。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <caption style={{ captionSide: "bottom", textAlign: "left", fontSize: "0.8rem", paddingTop: "0.5rem" }}>
                  {CHECKED}核实。外国游客优惠车票的成人单程票价。
                </caption>
                <thead>
                  <tr>
                    {["从关西机场到", "直达列车", "乘车时间", "成人单程", "班次间隔", "座位", "JR Pass", "JR 关西地区铁路周游券"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, whiteSpace: "nowrap" }}>{row.train}</td>
                      <td style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                      <td className={styles.tdPrice}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.freq}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.seats}</td>
                      <td>{row.jrPass}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.areaPass}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
            HARUKA 票价：JR 西日本的 HARUKA 单程票，适用于持外国护照、以“短期滞在”身份入境的旅客，2026 年 11 月 1 日起售出的车票调整了价格。Rapi:t 票价：南海的 Rapi:t 电子车票（普通座；括号内为超级座席）。HARUKA 乘车时间与班次间隔：关西机场（班次间隔于{FREQ_CHECKED}核实）；Rapi:t 乘车时间：南海。周游券适用范围：JR 西日本与 JAPAN RAIL PASS 官方网站。JR 西日本的车票页面没有列出 ICOCA &amp; HARUKA 套票；目前面向外国游客的 HARUKA 优惠车票是 HARUKA 单程票，ICOCA 卡需要在车站另外购买。HARUKA 的常规票价和南海的普通票价在核实的页面上都没有公布，因此未列出。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最近核实日期：2026-12-05；{HARUKA_SRC}；{RAPIT_SRC}；https://www.nankai.co.jp/en_railway/access-timetable
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={HARUKA_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 HARUKA 车票 →
            </KlookLink>
            <KlookLink href={RAPIT_URL} className={styles.pickCta} target="_blank" rel={KLOOK_REL}>
              在 Klook 查看 Rapi:t 车票 →
            </KlookLink>
          </div>
        </section>

        {questionSections.map((s) => (
          <section key={s.id} className={styles.bodySection}>
            <h2 className={styles.sectionTitle}>{s.q}</h2>
            <p className={styles.bodyText}>{s.a}</p>
            <p className={styles.bodyText}>{s.more}</p>
            {s.id === "jr-pass" && (
              <p className={styles.bodyText}>
                如果这几天还要乘 JR 去京都、奈良或姬路，请把<Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区铁路周游券</Link>和按区间单独购票的费用比较。到了市区，两种机场列车都不适用<Link href="/zh-cn/guides/transport/osaka-metro-pass" style={linkStyle}>大阪地铁一日券</Link>，这张票从乘上地铁才开始使用。
              </p>
            )}
            {s.id === "kyoto" && (
              <p className={styles.bodyText}>
                HARUKA 的终点站是京都站，所以<Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>京都住宿区域攻略（英文）</Link>建议短途行程先考虑京都站周边。如果计划在大阪和京都分别住宿，<Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" style={linkStyle}>大阪与京都 3 天行程（英文）</Link>提供了两地的每日行程安排。抵达当天就去京都的话，1 日券<Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区铁路周游券</Link>与 HARUKA 到京都的单程票同为 ¥2,700，而且可以乘 HARUKA。从京都站前往各主要景点的列车或巴士，以及 ¥230 的巴士票价，请看<Link href="/guides/transport/kyoto-transportation" style={linkStyle}>京都交通攻略（英文）</Link>。
              </p>
            )}
            {s.id === "faster" && (
              <p className={styles.bodyText}>
                还没订酒店？<Link href="/guides/attractions/where-to-stay-in-osaka" style={linkStyle}>大阪住宿区域攻略（英文）</Link>比较了难波、梅田和天王寺，也写明了各区域可以乘哪种机场列车。
              </p>
            )}
          </section>
        ))}

        <KlookTripPrep
          label="出发前预订"
          heading="到达关西机场前该预订什么？"
          intro="选好列车后，下面这些预订能让抵达当天更顺利。特别是 HARUKA 优惠车票，到了日本就买不到。"
          items={tripPrep}
        />

        <BookingEsimCard lead="在关西机场入境吗？出发前先准备好上网套餐。" />

        <section className={styles.verdictSection}>
          <span className={styles.sectionLabel}>结论</span>
          <h2 className={styles.sectionTitle}>HARUKA 还是 Rapi:t：该乘哪一种？</h2>
          <p className={styles.verdictText}>
            这两种列车开往大阪的不同区域，几乎不用二选一。去<strong>难波</strong>和大阪南部，<strong>南海 Rapi:t</strong> 是直达列车，优惠车票也更便宜。
          </p>
          <p className={styles.verdictText}>
            去<strong>天王寺、梅田、新大阪或京都</strong>，或持有 JR Pass、JR 关西地区铁路周游券的话，<strong>JR HARUKA</strong> 不用换乘就能到。请按酒店附近的车站选择列车。
          </p>
        </section>

        <EsimCtaBottom />

        <HotelStayBlock city="osaka" areas={["namba", "tennoji", "umeda"]} />
        <HotelStayBlock city="kyoto" />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR关西地区铁路周游券 2026：价格与关西广域比较" },
            { href: "/zh-cn/guides/transport/osaka-airport-transfer", title: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士" },
            { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 攻略 2026：日本旅行值得买吗？" },
            { href: "/zh-cn/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 区别与怎么选" },
            { href: "/zh-cn", title: "简体中文版所有攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>购买关西机场列车车票</h2>
            <p className={styles.ctaBannerDesc}>
              出发前买好 HARUKA 或 Rapi:t 车票，到达关西机场后直接去站台。
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={HARUKA_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                购买 HARUKA 车票 →
              </KlookLink>
              <KlookLink href={RAPIT_URL} className={styles.ctaBannerBtn} target="_blank" rel={KLOOK_REL}>
                购买 Rapi:t 车票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
