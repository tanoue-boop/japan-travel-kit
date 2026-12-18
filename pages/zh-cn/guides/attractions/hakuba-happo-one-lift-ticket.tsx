import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaSkiSnowboardRental, naganoHakubaShuttleBus } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-happo-one-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-TR02): same answer, stats, two sections, one table, ski cards under the main CTA,
// same-day cards, links, five FAQ, related cards and banner, in the same order. Every figure is the
// English page's, read from happo-one.jp/en/ticket/ and happo-one.jp/ticket/ (checked 3 Dec 2026);
// nothing is added. Title term: 白马八方尾根滑雪场 — as Simplified Chinese results write it
// (gs.ctrip.com "白马八方尾根滑雪场", snowmonkeyresorts.com/zh-hans), 缆车票 as on the
// tsugaike-kogen-lift-ticket edition.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket";
// 11 Dec 2026 (task jtk-20261211-C02): follows the English page's CTR edit — ¥9,800 in the title, night-skiing
// section with the lift-hours table, snow status (happo-one.jp/news/40106/), FAQ on current status and night skiing.
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.happo-one.jp/en/ticket/";
const HOURS = "https://www.happo-one.jp/en/ticket/";
const LIFTS = "https://www.happo-one.jp/gelande/lift";
const NEWS = "https://www.happo-one.jp/news/40106/";
const TICKET_URL = klookFor(hakubaHapponeBusLiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnHakubaHappoOneLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="hakuba" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="八方尾根缆车票"
      title="白马八方尾根缆车票 2026-27：一日 ¥9,800・早鸟票"
      description="白马八方尾根缆车票 2026-27：旺季成人一日 ¥9,800，12 月 18 日前与春季 ¥6,400。早鸟票 11 月 30 日停售，没有夜间滑雪。"
      h1="白马八方尾根缆车票 2026-27：一日 ¥9,800・早鸟票"
      subtitle="2026-27 雪季在八方尾根滑一天、各时期要多少钱，儿童与 65 岁以上票价、夜间滑雪，以及什么情况下白马山谷通用票更划算。"
      badges={[`${CHECKED} 核实`, "旺季 ¥9,800", "早鸟票 11 月 30 日停售"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>八方尾根一日票在旺季（2026 年 12 月 19 日至 2027 年 3 月 22 日）成人（18～64 岁）为 ¥9,800</strong>，雪季初期（12 月 1～18 日）与春季为 ¥6,400。<strong>线上早鸟票在 2026 年 10 月 1 日至 11 月 30 日销售，现已停售</strong>；没有日本个人编号卡（My Number Card）的游客唯一可购买的早鸟票是 ¥16,600 的两日票。2026-27 雪季八方尾根没有夜间滑雪。6～17 岁儿童半价（旺季 ¥4,900），65 岁以上 ¥9,500，5 岁及以下儿童免费。
          </p>
          <p className={styles.bodyText}>
            <strong>积雪情况：</strong>八方尾根于 2026 年 12 月 11 日因积雪不足宣布推迟雪场重新开放，重新开放日期将在官网公布；Adam 吊厢缆车与 Alpen Quad 四人座吊椅照常向观光游客开放（
            <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>官方公告</a>）。如果还想去白马山谷的其他雪场，白马山谷通用票成人一天 ¥11,100，可用于 10 个雪场，并可乘坐白马山谷接驳巴士。Klook 销售包含东京往返巴士、缆车票与滑雪装备租赁的八方尾根套餐。资料来自白马八方尾根官方票价页面，核实日期：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看八方尾根套餐 →" }}
      stats={[
        { label: "一日票，旺季", value: "¥9,800" },
        { label: "一日票，雪季初期／春季", value: "¥6,400" },
        { label: "儿童 6～17 岁，旺季", value: "¥4,900" },
        { label: "白马山谷通用票", value: "¥11,100" },
      ]}
      verdict={
        <>
          <strong>重点：</strong>只在八方尾根滑雪的话，买八方尾根缆车票就够了；当天要去五龙、栂池或岩岳的话，多付 ¥1,300 改买白马山谷通用票。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "2026-27 八方尾根缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下为售票处价格。儿童为 6～17 岁（初中生与高中生须出示学生证）。两日票无需连续两天使用。如缆车因天气停运，缆车票可改期使用，但不可退款。给现有的 IC 缆车票在线充值会便宜一点（旺季一天 ¥9,500）。
            </p>
          ),
          table: {
            head: ["票种", "成人 18～64 岁", "儿童 6～17 岁", "65 岁以上"],
            rows: [
              ["一日票，旺季", "¥9,800", "¥4,900", "¥9,500"],
              ["两日票，旺季", "¥19,600", "¥9,800", "¥19,000"],
              ["半日票，旺季", "¥8,100", "¥4,050", "—"],
              ["一日票，雪季初期（12 月 1～18 日）", "¥6,400", "¥3,200", "¥6,000"],
              ["一日票，春季（3 月 23 日起）", "¥6,400", "¥3,200", "¥6,000"],
            ],
            note: (
              <>
                最近核实日期：2026-12-11。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/en/ticket/</a>。{" "}
                白马山谷通用票的年龄划分不同：13 岁及以上一天 ¥11,100，6～12 岁 ¥6,400。Klook 的套餐采用平台价格。
              </>
            ),
          },
        },
        {
          label: "夜间滑雪与缆车时间",
          title: "八方尾根可以夜间滑雪吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026-27 雪季没有夜间滑雪：八方尾根官方票价及缆车页面均未列出夜场票或傍晚运营的缆车，主要缆车约于 15:10～15:30 停止运营。想在白马山谷夜滑，可以看上一季 18:00～21:30 在 Toomi 与饭森雪道开放夜间滑雪的白马五龙（
              <Link href="/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket" style={linkStyle}>白马五龙与 47 缆车票</Link>）。
            </p>
          ),
          table: {
            head: ["缆车", "首班", "末班"],
            rows: [
              ["总体：仅白天运营，无夜间缆车", "8:00 起", "约 15:10～15:30"],
              ["Adam 缆车", "8:00", "上行末班 14:00，下行末班 16:00"],
              ["Panorama", "8:15", "15:30"],
              ["国际 3", "8:15", "15:20"],
              ["Alpen Quad", "8:30", "15:10"],
              ["黑菱四人座吊椅", "8:40", "15:10"],
            ],
            note: (
              <>
                最近核实日期：2026-12-11。{" "}
                <a href={LIFTS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>happo-one.jp/gelande/lift</a>{" "}
                （2026 年 12 月 8 日公布的运行时间，会随积雪和天气变化）。
              </>
            ),
          },
        },
        {
          label: "开放期间与交通",
          title: "雪季初期、旺季和春季是什么时候？",
          stay22: "hakuba",
          body: (
            <p className={styles.bodyText}>
              雪季初期为 2026 年 12 月 1 日至 18 日，旺季为 2026 年 12 月 19 日至 2027 年 3 月 22 日，春季为 2027 年 3 月 23 日至 5 月 5 日。线上早鸟票在 2026 年 10 月 1 日至 11 月 30 日销售，现已停售。持白马山谷通用票，滑雪当天也可乘坐白马山谷接驳巴士。交通方面，新宿出发的高速巴士和长野出发的巴士均停靠“八方巴士总站”；冬季票价请见{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>东京到白马：巴士与新干线比较（英文）</Link>。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方日历</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 购买八方尾根套餐 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：白马交通与滑雪装备租赁",
        intro: "大多数前往白马滑雪的旅客，还需要预订从长野或东京出发的巴士，并租用滑雪装备。",
        tours: [
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "白马双板及单板滑雪装备租赁（1～7 天）",
            desc: "白马村的滑雪装备租赁套餐，按天数计价，可提前预订，不必当天早上排队",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "长野站⇔白马接驳巴士",
            desc: "从长野站东口开往白马 47、八方、岩岳与栂池的 SNOWLINER 巴士，可携带双板及单板滑雪装备",
          }),
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "白马五龙与白马 47 缆车票＋滑雪装备租赁",
            desc: "相连的白马五龙与白马 47 区域通用缆车票，加上双板或单板滑雪装备套装",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          从东京和其他雪场前往的方法，请见 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白马滑雪行程（英文）</Link>与{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>；把八方尾根安排为五天行程中的一天，请见{" "}
          <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>白马滑雪五日行程（英文）</Link>。靠近缆车的住宿区域请见{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白马住宿区域（英文）</Link>（八方、和田野、Echoland 或五龙）；从东京出发的铁路和巴士请见{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>东京到白马交通（英文）</Link>。附近景点请见{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野泽温泉滑雪（英文）</Link>与{" "}
          <Link href="/zh-cn/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>地狱谷野猿公苑一日游</Link>。北边的下一个雪场请见{" "}
          <Link href="/guides/attractions/hakuba-iwatake-lift-ticket" hrefLang="en" style={linkStyle}>白马岩岳缆车票价格（英文）</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "八方尾根缆车票多少钱？",
          a: `成人一日票在 2026 年 12 月 19 日至 2027 年 3 月 22 日为 ¥9,800，雪季初期（12 月 1～18 日）和 2027 年 3 月 23 日起为 ¥6,400。核实日期：${CHECKED}。`,
        },
        {
          q: "八方尾根有早鸟票吗？",
          a: `2026-27 雪季的早鸟票已停止销售。八方尾根在 2026 年 10 月 1 日至 11 月 30 日销售线上早鸟票，现已停售。早鸟票大多仅限个人编号卡（My Number Card）持有者（日本居民）购买；所有人都能买的早鸟两日票为 ¥16,600。现在在线新购的一日票与售票处同价（旺季 ¥9,800），为现有 IC 缆车卡在线充值为 ¥9,500。核实日期：${CHECKED}。`,
        },
        {
          q: "八方尾根滑雪场现在开放了吗？",
          a: "截至 2026 年 12 月 11 日，雪场还没有开放滑雪：因积雪不足推迟重新开放，日期将在官网公布；Adam 吊厢缆车与 Alpen Quad 四人座吊椅照常向观光游客开放。雪季分为初期（12 月 1～18 日）、旺季（2026 年 12 月 19 日至 2027 年 3 月 22 日）和春季（至 2027 年 5 月 5 日）。",
        },
        {
          q: "八方尾根可以夜间滑雪吗？",
          a: "2026-27 雪季没有夜间滑雪，缆车约于 15:10～15:30 停止运营。白马五龙在 2025-26 雪季于 Toomi 与饭森雪道开放 18:00～21:30 的夜间滑雪，白马山谷通用票不适用。",
        },
        {
          q: "白马山谷通用票是什么？",
          a: "可用于八方尾根、五龙、白马 47、岩岳、栂池等 10 个雪场的通用缆车票：13 岁及以上一天 ¥11,100，滑雪当天可乘坐白马山谷接驳巴士。",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "白马滑雪行程（英文）" },
        { href: "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白马五龙与 47 缆车票 2026-27" },
        { href: "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池缆车票价格" },
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "野泽温泉缆车票价格（英文）" },
      ]}
      banner={{
        title: "从东京到八方尾根，一次订好",
        desc: "巴士、缆车票与滑雪装备租赁一起预订。",
        label: "查看八方尾根套餐 →",
      }}
    />
  );
}
