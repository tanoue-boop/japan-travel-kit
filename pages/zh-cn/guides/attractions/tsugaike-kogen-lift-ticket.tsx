import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-21 (task
// jtk-20261221): same answer, stats, verdict, two sections, one table (early bird as the last row, ended),
// same-day cards, links, five FAQ, related cards and banner, in the same order. Figures are the English
// page's: tsugaike.gr.jp/snow/price re-read 21 Dec 2026 (prices unchanged, early bird sold 1 Sep-30 Nov)
// and tsugaike.gr.jp/archives/19361 (19 Dec 2026: first-ski rate ¥8,000 / ¥5,600 extended from 12 Dec, no
// end date; open runs and lifts); Hakuba Valley ticket ¥11,100 (13+) from happo-one.jp. Title term:
// 栂池高原滑雪场 — as Simplified Chinese results write it (gs.ctrip.com "小谷村栂池高原滑雪场",
// gltjp.com/zh-hans, centrair.jp/zh), 缆车票 as on the niseko-lift-ticket edition.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const NOTICE = "https://www.tsugaike.gr.jp/archives/19361";
const TICKET_URL = klookFor(tsugaikeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnTsugaikeKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="栂池缆车票"
      title="白马栂池高原滑雪场缆车票 2026-27：一日票价格"
      description="栂池高原滑雪场缆车票 2026-27：现在一日 ¥8,000（季初价格延长），旺季 ¥9,800，小学生 ¥7,000。早鸟票已于 11 月 30 日结束。"
      h1="白马栂池高原滑雪场缆车票 2026-27：一日票价格"
      subtitle="现在在白马栂池高原滑雪场滑一天要多少钱：延长的季初价格、旺季与春季票价、初学者缆车票，以及目前开放的雪道。"
      badges={[`${CHECKED} 核实`, "现在一日 ¥8,000", "无夜间滑雪"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="tsugaike" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>现在栂池一日票成人为 ¥8,000</strong>（小学生 ¥5,600）：由于目前只有山顶一带可以滑雪，栂池从 2026 年 12 月 12 日起延长了季初价格，结束日期尚未确定。旺季价格开始后，<strong>售票处为 ¥9,800</strong>（儿童 ¥7,000，60 岁以上 ¥8,000），至 2027 年 3 月 22 日；3 月 23 日至 5 月 5 日再回到 ¥8,000。¥6,500 的早鸟票已于 2026 年 11 月 30 日结束。
          </p>
          <p className={styles.bodyText}>
            12 月 19 日，缆车山顶站出发的雪道（榛木上段与栂之森）开放，共有 3 条缆车／吊椅运行。两日票为 ¥17,400（每天 ¥8,700），2026-27 雪季没有夜间滑雪。Klook 销售可加购滑雪装备租赁的一日票。最后核实：{CHECKED}（栂池官方票价页面与 12 月 19 日公告）。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看栂池缆车票 →" }}
      stats={[
        { label: "现在一日票（季初价格）", value: "¥8,000" },
        { label: "一日票，旺季", value: "¥9,800" },
        { label: "两日票（每天）", value: "¥8,700" },
        { label: "春季（3 月 23 日起）", value: "¥8,000" },
      ]}
      verdict={
        <>
          <strong>重点：</strong>季初价格延长期间，一日票为 ¥8,000；旺季想比 ¥9,800 少花钱，可选两日票（每天 ¥8,700）或 ¥5,900 的初学者区域票。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "栂池缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              季初价格期间成人一日票为 ¥8,000，之后售票处为 ¥9,800。两日票仅限连续两天使用。每位成人可带 1 名学龄前儿童免费乘坐。60 岁以上须在当天出示年龄证明。在线购买的缆车票须充值到此前到访时领取的 IC 卡中，所以第一次到访的游客请在售票处购买，或购买套餐。
            </p>
          ),
          table: {
            head: ["票种", "成人", "儿童（小学生）", "60 岁以上"],
            rows: [
              ["现在的一日票——季初价格（12 月 12 日起延长，结束日期未定）", "¥8,000", "¥5,600", "—"],
              ["一日票，旺季（至 3 月 22 日）", "¥9,800", "¥7,000", "¥8,000"],
              ["两日票（连续两天）", "¥17,400", "¥12,200", "¥14,300"],
              ["上午票／下午票", "¥7,800", "¥5,500", "¥6,400"],
              ["初学者区域一日票", "¥5,900", "¥4,100", "—"],
              ["一日票，春季（3 月 23 日至 5 月 5 日）", "¥8,000", "¥5,600", "—"],
              ["早鸟一日票（已于 2026 年 11 月 30 日结束）", "¥6,500", "¥4,600", "—"],
            ],
            note: (
              <>
                最后核实：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>tsugaike.gr.jp/snow/price</a>{" "}
                与{" "}
                <a href={NOTICE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>12 月 19 日公告</a>。{" "}
                白马山谷通票（Hakuba Valley ticket，13 岁以上每天 ¥11,100）也可在栂池使用。Klook 销售的缆车票采用平台价格，可加购滑雪装备租赁。
              </>
            ),
          },
        },
        {
          label: "期间与开放情况",
          title: "各票价适用于哪些日期？现在开放了哪些雪道？",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              季初价格原定适用于 2026 年 12 月 1～11 日，现已从 12 月 12 日起延长，结束日期另行通知。12 月 19 日，缆车山顶站出发的榛木上段与栂之森雪道开放，Eve 缆车、榛木高速双人吊椅与栂第 2 双人吊椅运行，下段雪道因积雪不足关闭。旺季售票处价格适用至 2027 年 3 月 22 日，春季价格适用于 3 月 23 日至 5 月 5 日。上午票从开放起可使用至 13:00，下午票自 12:00 起可使用至当天停止营业。2026-27 雪季暂停夜间滑雪。{" "}
              <a href={NOTICE} target="_blank" rel="noopener" style={linkStyle}>官方公告</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 购买栂池缆车票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：白马交通与其他雪场",
        intro: "栂池位于白马山谷（HAKUBA VALLEY）北端，与其他雪场乘坐同样的巴士即可到达。",
        tours: [
          withKlookLocale(tsugaikeBusLiftRental, LOCALE, {
            title: "白马栂池高原：东京往返巴士＋缆车票＋滑雪装备租赁",
            desc: "白马山谷北端的栂池高原缆车票与双板或单板装备套组，加上东京往返巴士",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "长野站⇔白马接驳巴士",
            desc: "从长野站东口开往白马 47、八方、岩岳与栂池的 SNOWLINER 巴士，可携带双板及单板滑雪装备",
          }),
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "白马八方尾根：东京往返巴士＋缆车票＋滑雪装备租赁",
            desc: "包含八方尾根缆车及吊椅通用票、双板或单板装备套组，以及东京往返巴士",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          从东京和其他雪场前往的方法，请见 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白马滑雪行程（英文）</Link>与{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。想住在栂池或其他雪场附近，请见{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白马住宿区域（英文）</Link>。长野县的其他雪场，请见{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野泽温泉滑雪（英文）</Link>；南边相邻的雪场请见{" "}
          <Link href="/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>白马岩岳缆车票价格</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "栂池缆车票多少钱？",
          a: `成人一日票现在为 ¥8,000（季初价格，12 月 12 日起延长，结束日期另行通知），旺季售票处至 2027 年 3 月 22 日为 ¥9,800，3 月 23 日至 5 月 5 日再回到 ¥8,000。核实日期：${CHECKED}。`,
        },
        {
          q: "现在还有栂池早鸟票吗？",
          a: "没有。早鸟一日票（成人 ¥6,500、儿童 ¥4,600）已于 2026 年 11 月 30 日结束。现在最便宜的全山一日票是 ¥8,000 的季初价格；旺季的两日票折合每天 ¥8,700。",
        },
        {
          q: "栂池有夜间滑雪吗？",
          a: "没有。栂池表示 2026-27 雪季暂停夜间滑雪。",
        },
        {
          q: "儿童可以免费滑雪吗？",
          a: "每位成人可带 1 名学龄前儿童免费乘坐。小学生旺季每天 ¥7,000。",
        },
        {
          q: "第一次到访可以在线购票吗？",
          a: "在线购买的缆车票须充值到此前到访时领取的 IC 卡中。第一次到访的游客请在售票处购买，或购买 Klook 缆车票等套餐。",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "白马滑雪行程（英文）" },
        { href: "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket", title: "八方尾根缆车票价格" },
        { href: "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白马 47 与五龙缆车票价格" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "野泽温泉滑雪（英文）" },
      ]}
      banner={{
        title: "到白马山谷北端的滑雪场滑雪",
        desc: "栂池一日缆车票，可加购滑雪装备租赁。",
        label: "查看栂池缆车票 →",
      }}
    />
  );
}
