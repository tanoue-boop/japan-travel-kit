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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  jrKyushuRailPass,
  yufuinBeppuNoMoriTour,
  yufuinHotelsUrl,
  yufuinNoMoriSameDayPrep,
  yufuinNoMoriSeatUrl,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../../lib/agoda-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Simplified Chinese edition of /guides/transport/yufuin-no-mori-train, as of 2026-12-19 (task
// jtk-20261219-TR03). Same sections, tables, FAQ (5) and CTAs as the English page (reworked 18 Dec
// 2026, R01), in the same order. Every time, fare and date is the English page's (JR Kyushu, checked
// 18 Dec 2026); nothing added and no first-hand claims.
// Title term: 由布院之森 预约 (Singapore / Malaysia); 时刻表 and 订票 in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 19 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/yufuin-no-mori-train";
const SLUG = "zh-cn-yufuin-no-mori-train";
const TITLE = "由布院之森 预约 2026：时刻表、JR Pass 订票与票价";
const DESC =
  "由布院之森预约与 2026 时刻表：博多到由布院约 2 小时 10～20 分钟，单程 ¥6,130，全车指定席，持 JR Pass 无需另付费。";

const CHECKED_ISO = "2026-12-18";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);

const JRK_TRAIN_URL = "https://www.jrkyushu.co.jp/trains/yufuinnomori/";
const JRK_EN_URL = "https://www.jrkyushu.co.jp/english/train/yufuin_no_mori.html";
const JRK_BOOK_URL = "https://train.yoyaku.jrkyushu.co.jp/inbound/";
const JRK_BOOK_FAQ = "https://www.jrkyushu.co.jp/english/faq/tr.html";
const JRK_PASS_URL = "https://www.jrkyushu.co.jp/english/railpass/railpass.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const BUS_URL = "https://www.nishitetsu.jp/bus/highwaybus/rosen/yufuin.html";

const PASS_URL = klookFor(jrKyushuRailPass.url, LOCALE);
const HOTELS_URL = klookFor(yufuinHotelsUrl, LOCALE);
const SEAT_URL = klookFor(yufuinNoMoriSeatUrl, LOCALE);
const TOUR_URL = klookFor(yufuinBeppuNoMoriTour.url, LOCALE);
const TRIPCOM_YUFUIN = tripcomHotelListUrl("yufu", SLUG);
const TRIPCOM_BEPPU = tripcomHotelListUrl("beppu", SLUG);
const AGODA_YUFUIN = agodaCityUrl("yufu", LOCALE, SLUG);

const FARE = "¥6,130";
const NET_FARE = "¥5,600";
const RETURN = "¥12,260";

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.86rem" } as const;
const pRel = "sponsored nofollow noopener";

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Train = { no: string; from: string; dep: string; hita: string; yufuin: string; end: string };

/** JR 九州 2026 年 3 月 14 日时刻表（2026 年 12 月 18 日在日文列车页面确认）。 */
const down: Train[] = [
  { no: "由布院之森 1 号", from: "博多", dep: "9:17", hita: "10:37", yufuin: "11:31 到达", end: "开到由布院为止" },
  { no: "由布院之森 3 号", from: "博多", dep: "10:11", hita: "11:33", yufuin: "12:32 发车", end: "继续开往大分 13:20、别府 13:31 到达" },
  { no: "由布院之森 5 号", from: "博多", dep: "14:38", hita: "15:56", yufuin: "16:50 到达", end: "开到由布院为止" },
];
const up: Train[] = [
  { no: "由布院之森 2 号", from: "由布院", dep: "12:01", hita: "13:01", yufuin: "博多 14:19 到达", end: "由布院发车" },
  { no: "由布院之森 4 号", from: "别府", dep: "14:36", hita: "16:53", yufuin: "博多 18:10 到达", end: "大分 14:58、由布院 15:56 发车" },
  { no: "由布院之森 6 号", from: "由布院", dep: "17:17", hita: "18:12", yufuin: "博多 19:27 到达", end: "由布院发车" },
];

type Step = { step: string; what: string; where: string };

const steps: Step[] = [
  {
    step: "1. 确认周游券可以乘坐",
    what: "JAPAN RAIL PASS（全国版 JR Pass）：可以（所有 JR 特急）。JR 九州铁路周游券：全九州版及北部九州版适用，南部九州版不适用。",
    where: "japanrailpass.net、JR 九州周游券页面",
  },
  {
    step: "2. 确认免费订座次数",
    what: "全九州版：不限次数。北部九州版：合计最多 6 次，每预约一次由布院之森的指定席，使用 1 次免费预约额度（往返共使用 2 次）。",
    where: "JR 九州周游券页面",
  },
  {
    step: "3. 选择列车",
    what: "博多发车的 1、3、5 号（9:17、10:11、14:38），回程的 2、4、6 号（由布院 12:01、15:56、17:17）。全车均为指定席。",
    where: "上方时刻表",
  },
  {
    step: "4. 上车前订座",
    what: "在九州的 JR 九州售票处（绿色窗口）或指定席自动售票机免费订座。不可在列车上办理座位预约。",
    where: "博多站或 JR 九州各站",
  },
  {
    step: "另一种方式：抵达日本前提前预约座位",
    what: "在 JR KYUSHU RAIL PASS Online Booking 预订这类 D&S（观光列车）的座位，每个区间 ¥1,500（儿童半价），不占用 6 次免费预约额度。",
    where: "JR KYUSHU RAIL PASS Online Booking",
  },
  {
    step: "5. 上车",
    what: "使用铁路周游券通过检票闸机，指定席车票与周游券一起保管。JR 九州说明只持指定席车票不能通过自动检票闸机。",
    where: "博多、由布院或别府",
  },
];

type Fare = { item: string; price: string; note: string };

const fares: Fare[] = [
  { item: "博多 → 由布院，常规车票", price: FARE, note: `基本车费及指定席特急费用，成人单程。往返 ${RETURN}` },
  { item: "博多 → 由布院，九州网络车票（仅限网上）", price: NET_FARE, note: "JR 九州仅限网上购买的优惠车票，指定席" },
  { item: "博多 → 日田，常规车票", price: "¥4,160", note: "九州网络车票为 ¥3,030" },
  { item: "旺季与淡季", price: "因日期而异", note: "JR 九州：指定席特急费用因乘车日期而异，上面的 ¥6,130 是 JR 九州公布的合计金额" },
  { item: "持周游券网上提前订座", price: "¥1,500", note: "JR KYUSHU RAIL PASS Online Booking 每个区间；在九州的车站订座免费" },
  { item: "参考：高速巴士 福冈（天神）→ 由布院", price: "¥3,250", note: "约 2 小时 25 分钟，网上优惠票价 ¥2,880" },
];

const faqItems: FaqItem[] = [
  {
    q: "由布院之森可以用 JR Pass 乘坐吗？",
    a: "可以。JAPAN RAIL PASS（全国版 JR Pass）可以乘坐所有 JR 特急列车的指定席；JR 九州铁路周游券中，全九州版（免费订座不限次数）和北部九州版（最多 6 次）可以乘坐，南部九州版不行。全车均为指定席，请在上车前订座。",
  },
  {
    q: "持 JR Pass 怎样预约由布院之森？",
    a: "上车前在九州的 JR 九州售票处（绿色窗口）或指定席自动售票机免费订座。持 JR 九州铁路周游券的旅客也可以在 JR KYUSHU RAIL PASS Online Booking 提前订座，每个区间 ¥1,500。不可在列车上办理座位预约。",
  },
  {
    q: "不用周游券乘坐由布院之森要多少钱？",
    a: `博多到由布院成人单程 ${FARE}（基本车费及指定席特急费用，特急费用因乘车日期而异），往返 ${RETURN}；JR 九州网上发售的“九州网络车票”为 ${NET_FARE}。博多到日田为 ¥4,160。${CHECKED}在 JR 九州列车页面确认。`,
  },
  {
    q: "由布院之森时刻表：博多几点发车？",
    a: "9:17（1 号）、10:11（3 号，继续开往别府，13:31 到达）和 14:38（5 号）。由布院回程 12:01、15:56（4 号，别府 14:36 发车）和 17:17，分别于 14:19、18:10、19:27 到达博多。依据 JR 九州 2026 年 3 月 14 日时刻表。",
  },
  {
    q: "由布院之森每天都运行吗？",
    a: "根据 JR 九州运行日历（2026 年 10 月 22 日版），2026 年 12 月 5 日至 2027 年 2 月 28 日每天往返各 3 班都运行，但 2027 年 1 月 13～15 日和 18～21 日，3 号和 4 号将改由特急“由布号”列车运行，运行时刻不变。2027 年 3 月起的运行日预计在 1 月中旬公布。",
  },
];

const PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "JR 九州铁路周游券（北部九州、南部九州、全九州）",
    ctaLabel: "查看 JR 九州周游券 →",
    why: "博多–由布院往返单独购票 ¥12,260；北部九州版 3 天 ¥15,000，含由布院之森指定席，如果在这几天内还计划前往别府或长崎，购买周游券会更划算。",
  },
  {
    label: "由布院酒店",
    ctaLabel: "查看由布院酒店 →",
    why: "返回博多的由布院之森末班车 17:17 从由布院发车。在由布院住一晚，单程 2 小时的车程就能换来在温泉小镇的一整天。",
  },
  {
    label: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府、别府地狱巡游",
    ctaLabel: "查看由布院、别府一日游 →",
    why: "如果你想乘坐的日期列车已售罄，从福冈出发的巴士一日游一次预订就能去由布院和别府地狱。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "网上订座在 1 个月前的日本时间 10:00 开放，取票号码通过电子邮件发送，到达日本后就需要移动数据。",
  },
];
const prepItems: KlookTripPrepItem[] = yufuinNoMoriSameDayPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, PREP_ZH[i] ?? {}),
);

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, caption, children }: { head: string[]; caption?: string; children: ReactNode }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          {caption && (
            <caption style={{ captionSide: "top", textAlign: "left", fontWeight: 600, padding: "0.5rem 0" }}>{caption}</caption>
          )}
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

function TrainTable({ caption, trains, toLabel }: { caption: string; trains: Train[]; toLabel: string }) {
  return (
    <Table caption={caption} head={["列车", "发车", "日田", toLabel, "运行区间"]}>
      {trains.map((t) => (
        <tr key={t.no}>
          <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{t.no}</td>
          <td style={cell}>{t.from} {t.dep}</td>
          <td style={cell}>{t.hita}</td>
          <td className={styles.tdPrice} style={cell}>{t.yufuin}</td>
          <td style={cell}>{t.end}</td>
        </tr>
      ))}
    </Table>
  );
}

export default function ZhCnYufuinNoMoriTrainPage({ updated }: { updated: PageUpdated }) {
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
          <h1 className={styles.heroTitle}>{TITLE}</h1>
          <p className={styles.heroSubtitle}>
            JR 九州从博多开往由布院的观光特急「由布院之森」（ゆふいんの森）2026 年信息：每班列车的时刻、持 JR Pass 或 JR 九州铁路周游券订座的方法，以及没有周游券时的票价。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "JR 九州公布的时刻与票价", "运行日历至 2027 年 2 月"].map((t) => (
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
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>博多 → 由布院</p>
                <p className={styles.verdictStatValue}>约 2 小时 10～20 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass 或北部九州、全九州版周游券</p>
                <p className={styles.verdictStatValue}>指定席无需另付费</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>没有周游券，成人单程</p>
                <p className={styles.verdictStatValue}>{FARE}</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>由布院之森</strong>全车均为指定席，博多到由布院约 2 小时 10～20 分钟，每天往返各 3 班。<strong>JAPAN RAIL PASS</strong>和<strong>全九州版、北部九州版铁路周游券</strong>都可以乘坐，上车前在 JR 九州售票处或自动售票机免费订座即可（北部九州版免费订座 6 次，全九州版不限次数）。没有周游券时，基本车费及指定席特急费用合计成人<strong>单程 {FARE}</strong>（JR 九州网上发售的“九州网络车票”为 {NET_FARE}）。以上是 JR 九州公布的数字，{CHECKED}确认。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                JR 九州铁路周游券 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                由布院酒店 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookTripPrep
          headingLevel={3}
          label="预约座位时一并预订"
          heading="订座当天一起预订的项目"
          intro="列车座位需通过 JR 九州预约。可以包含座位的周游券、由布院的住宿、列车售罄时的替代方案，以及取票需要的移动数据，建议在预约座位时一并确定。"
          items={prepItems}
        />

        <section className={styles.comparisonSection} id="timetable">
          <span className={styles.sectionLabel}>时刻表</span>
          <h2 className={styles.sectionTitle}>2026 年由布院之森时刻表</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>每天往返各 3 班：博多 9:17、10:11、14:38 发车，由布院 12:01、15:56、17:17 回程。</strong>3 号列车经由布院继续前往大分及别府（13:31 抵达别府），4 号从别府发车（14:36），其余 4 班列车仅往返于博多与由布院之间。以上为 JR 九州 2026 年 3 月 14 日版时刻表，截至 {CHECKED} 仍然有效。
          </p>
          <TrainTable caption="博多 → 由布院、别府" trains={down} toLabel="由布院" />
          <TrainTable caption="由布院、别府 → 博多" trains={up} toLabel="到达" />
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED_ISO}。资料来源：{ext(JRK_TRAIN_URL, "JR 九州 由布院之森时刻表（日文）")}（{JRK_TRAIN_URL}）。所有班次也停靠鸟栖、久留米、天濑、丰后森。3 号在由布院 JR 九州公布的是发车时刻（12:32），而不是到达时刻。JR 九州英文页面仍是 2026 年 3 月 13 日以前的时刻表。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>运行日：</strong>根据 JR 九州运行日历（2026 年 10 月 22 日版），2026 年 12 月 5 日至 2027 年 2 月 28 日 6 班每天运行，但 2027 年 1 月 13～15 日和 18～21 日，3 号和 4 号将改由<em>特急“由布号”</em>列车运行，运行时刻及停靠站不变（不提供客舱乘务服务及车内商品销售服务），1、2、5、6 号则使用第一代列车车组运行。2027 年 3 月起的运行日预计在 2027 年 1 月中旬公布。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={SEAT_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看由布院之森座位 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard />

        <EsimCtaTop />

        <section className={styles.bodySection} id="jr-pass">
          <span className={styles.sectionLabel}>持 JR Pass 订座</span>
          <h2 className={styles.sectionTitle}>持 JR Pass 怎样预约由布院之森？</h2>
          <p className={styles.bodyText}>
            <strong>上车前在 JR 九州售票处或指定席自动售票机免费订座。</strong>JAPAN RAIL PASS 和全九州版、北部九州版铁路周游券均包含由布院之森的指定席预约权益；南部九州版铁路周游券不适用于该线路。
          </p>
          <Table head={["步骤", "要做什么", "地点"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>结论</td>
              <td style={cell}>
                <strong>JR Pass 或北部九州、全九州版 → 在九州免费订座；南部九州版 → 另外买票</strong>
              </td>
              <td style={cell}>请在开放订票当天预订：JR 九州表示这趟列车天天满座</td>
            </tr>
            {steps.map((s) => (
              <tr key={s.step}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{s.step}</td>
                <td style={cell}>{s.what}</td>
                <td style={cell}>{s.where}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED_ISO}。资料来源：{ext(JRK_PASS_URL, "JR 九州铁路周游券")}（{JRK_PASS_URL}）、{ext(JRP_ROUTE_URL, "JAPAN RAIL PASS 适用范围")}、{ext(JRK_TRAIN_URL, "JR 九州 由布院之森")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              JR 九州铁路周游券（北部九州或全九州）→
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>没有周游券时</strong>，可以在 JR-KYUSHU Train Reservation（英文）订票，开放时间为乘车日 1 个月前的日本时间 10:00 至发车前 6 分钟，每天日本时间 5:30～23:30 可以操作，之后在 JR 九州或 JR 西日本的售票处或指定席自动售票机取票。这种车票不能与 JR 九州铁路周游券一起使用。哪一种周游券适合你的行程，请看{" "}
            <Link href="/zh-cn/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR 九州铁路周游券</Link>
            攻略；单是博多–由布院往返就要 {RETURN}，北部九州版 3 天为 ¥15,000。
          </p>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED_ISO}。{ext(JRK_BOOK_FAQ, "JR-KYUSHU Train Reservation 常见问题")}、{ext(JRK_EN_URL, "JR 九州 由布院之森（英文）")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={JRK_BOOK_URL} target="_blank" rel="noopener noreferrer" className={styles.pickCta}>
              JR-KYUSHU Train Reservation（官方）→
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection} id="price">
          <span className={styles.sectionLabel}>票价</span>
          <h2 className={styles.sectionTitle}>不用周游券乘坐由布院之森要多少钱？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>博多到由布院成人单程 {FARE}，往返 {RETURN}。</strong>JR 九州把基本车费及指定席特急费用合计公布，并说明特急费用因乘车日期而异；JR 九州网上发售的“九州网络车票”为 {NET_FARE}。
          </p>
          <Table head={["车票", "票价（成人单程）", "备注"]}>
            <tr>
              <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>票价总览</td>
              <td className={styles.tdPrice} style={cell}><strong>{FARE}</strong></td>
              <td style={cell}><strong>网上 {NET_FARE}；持 JR Pass 或北部九州、全九州版无需另付费</strong></td>
            </tr>
            {fares.map((f) => (
              <tr key={f.item}>
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{f.item}</td>
                <td className={styles.tdPrice} style={cell}>{f.price}</td>
                <td style={cell}>{f.note}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED_ISO}。资料来源：{ext(JRK_TRAIN_URL, "JR 九州 由布院之森票价")}（{JRK_TRAIN_URL}）、{ext(JRK_PASS_URL, "JR 九州铁路周游券 指定席订座")}、{ext(BUS_URL, "西铁 福冈–由布院高速巴士")}。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>火车或巴士</span>
          <h2 className={styles.sectionTitle}>从福冈出发，巴士比由布院之森便宜吗？</h2>
          <p className={styles.bodyText}>
            <strong>是的。巴士票价为 ¥3,250，低于由布院之森的 {FARE}，但车程长 5～15 分钟。</strong>从天神到由布院站的高速巴士约 2 小时 25 分钟（网上优惠票价 ¥2,880），全车指定席。由布院之森每天 3 班，设有餐饮吧台和宽大的观景车窗。持 JR Pass 或九州的铁路周游券时坐火车无需另付费，那就选火车。如果想一天内同时去由布院和别府地狱，巴士一日游可以两地都去，比较请看{" "}
            <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>
              福冈出发由布院、别府一日游（英文）
            </Link>
            ；有关别府地狱景点的门票信息，请参阅{" "}
            <Link href="/guides/attractions/beppu-hells-tickets" hrefLang="en" style={linkStyle}>别府地狱巡游门票（英文）</Link>
            。
          </p>
          <p className={styles.bodyText} style={muted}>
            最后确认：{CHECKED_ISO}。{ext(BUS_URL, "西铁 福冈–由布院高速巴士")}。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              福冈出发由布院、别府一日游 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>住宿：</strong>由布院回程末班车 17:17 发车，住一晚就能玩一整天：{" "}
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>Klook 由布院酒店</KlookLink>、
            <a href={TRIPCOM_YUFUIN} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>Trip.com 由布院</a>、
            <a href={AGODA_YUFUIN} target="_blank" rel={pRel} data-partner="agoda" style={linkStyle}>Agoda 由布院</a>或
            <a href={TRIPCOM_BEPPU} target="_blank" rel={pRel} data-partner="tripcom" style={linkStyle}>Trip.com 别府</a>（4 号 14:36 从别府发车）。
          </p>
        </section>

        <HotelStayBlock city="beppu-yufuin" />

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <Related
          items={[
            { href: "/zh-cn/guides/transport/jr-kyushu-rail-pass", title: "JR九州铁路周游券 2026：全九州版、北部九州版、南部九州版价格" },
            { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福冈出发由布院、别府一日游 2026：旅游团、火车与温泉时间（英文）" },
            { href: "/guides/attractions/beppu-hells-tickets", title: "别府地狱巡游门票 2026：票价、开放时间与 7 大地狱景点通票（英文）" },
            { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程 2026：福冈、别府、熊本、高千穗（英文）" },
            { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福冈 2 天行程 2026：太宰府、柳川或由布院（英文）" },
            { href: "/zh-cn/guides/transport/sunq-pass", title: "SUNQ PASS 九州巴士周游券 2026：全九州、北部九州票价与使用范围" },
            { href: "/guides/attractions/harmonyland-tickets", title: "Harmonyland 门票 2026：票价、开放时间与闭园日（英文）" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>在开放订票当天预订座位</h2>
            <p className={styles.ctaBannerDesc}>
              JR 九州表示由布院之森天天满座，请先确定周游券和由布院的住宿。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                JR 九州铁路周游券 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                由布院酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
