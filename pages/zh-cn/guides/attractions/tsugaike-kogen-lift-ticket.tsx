import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tsugaikeBusLiftRental, naganoHakubaShuttleBus, hakubaHapponeBusLiftRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/tsugaike-kogen-lift-ticket) as of 2026-12-05 (task
// jtk-20261205-TR02): same answer, stats, two sections, one table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from
// tsugaike.gr.jp/snow/price on 28 Nov 2026; nothing is added. Title term: 栂池高原滑雪场 — as
// Simplified Chinese results write it (gs.ctrip.com "小谷村栂池高原滑雪场", gltjp.com/zh-hans,
// centrair.jp/zh), 缆车票 as on the niseko-lift-ticket edition.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.tsugaike.gr.jp/snow/price";
const HOURS = "https://www.tsugaike.gr.jp/snow/price";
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
      title="白马栂池高原滑雪场缆车票 2026-27：一日票与早鸟票价格"
      description="栂池高原滑雪场缆车票 2026-27：成人一日 ¥9,800、小学生 ¥7,000，季初与春季 ¥8,000。早鸟票 ¥6,500 售至 11 月 30 日。"
      h1="栂池缆车票 2026-27：一日票与早鸟票"
      subtitle="2026-27 雪季在白马栂池高原滑雪场滑一天要多少钱：早鸟票与春季票价、初学者缆车票，以及本季的变化。"
      badges={[`${CHECKED} 核实`, "一日票 ¥9,800", "无夜间滑雪"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>栂池一日票成人（初中及以上）¥9,800</strong>，小学生 ¥7,000；60 岁以上，以及持学生证的初中生和高中生为 ¥8,000。售票处在 2026 年 12 月 12 日至 2027 年 3 月 22 日按此价格销售。
          </p>
          <p className={styles.bodyText}>
            雪季开始至 12 月 11 日，以及 2027 年 3 月 23 日至 5 月 5 日，成人一日票为 ¥8,000。早鸟一日票（¥6,500）只销售到 2026 年 11 月 30 日。2026-27 雪季没有夜间滑雪。Klook 销售可加购滑雪装备租赁的一日票。资料来自栂池官网，核实日期：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看栂池缆车票 →" }}
      stats={[
        { label: "一日票，成人", value: "¥9,800" },
        { label: "一日票，儿童", value: "¥7,000" },
        { label: "雪季初期与春季", value: "¥8,000" },
        { label: "早鸟票（至 11 月 30 日）", value: "¥6,500" },
      ]}
      verdict={
        <>
          <strong>重点：</strong>如果在 11 月 30 日前购买，早鸟票最便宜；之后旺季成人一日票为 ¥9,800。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "栂池缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下为售票处价格。两日票仅限连续两天使用。每位成人可带 1 名学龄前儿童免费乘坐。60 岁以上须在当天出示年龄证明。在线购买的缆车票须充值到此前到访时领取的 IC 卡中，所以第一次到访的游客请在售票处购买，或购买套餐。
            </p>
          ),
          table: {
            head: ["票种", "成人", "儿童（小学生）", "60 岁以上"],
            rows: [
              ["一日票", "¥9,800", "¥7,000", "¥8,000"],
              ["两日票（连续两天）", "¥17,400", "¥12,200", "¥14,300"],
              ["上午票／下午票", "¥7,800", "¥5,500", "¥6,400"],
              ["初学者区域一日票", "¥5,900", "¥4,100", "—"],
              ["雪季初期与春季一日票", "¥8,000", "¥5,600", "—"],
            ],
            note: (
              <>
                官方价格，核实日期：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方来源</a>。{" "}
                Klook 销售的缆车票采用平台价格，可加购滑雪装备租赁。
              </>
            ),
          },
        },
        {
          label: "开放时间与期间",
          title: "各票价适用于哪些日期？",
          stay22: "tsugaike",
          body: (
            <p className={styles.bodyText}>
              雪季初期与春季票价适用于雪季开始至 2026 年 12 月 11 日，以及 2027 年 3 月 23 日至 5 月 5 日。旺季售票处销售期间为 2026 年 12 月 12 日至 2027 年 3 月 22 日。上午票从开放起可使用至 13:00，下午票自 12:00 起可使用至当天停止营业。2026-27 雪季暂停夜间滑雪。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方日历</a>。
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
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。长野县的其他雪场，请见{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野泽温泉滑雪（英文）</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "栂池缆车票多少钱？",
          a: `成人一日票在 2026 年 12 月 12 日至 2027 年 3 月 22 日的售票处价格为 ¥9,800，雪季初和季末为 ¥8,000。核实日期：${CHECKED}。`,
        },
        {
          q: "有早鸟票吗？",
          a: "有。早鸟一日票成人 ¥6,500、儿童 ¥4,600，销售至 2026 年 11 月 30 日。",
        },
        {
          q: "栂池有夜间滑雪吗？",
          a: "没有。栂池表示 2026-27 雪季暂停夜间滑雪。",
        },
        {
          q: "儿童可以免费滑雪吗？",
          a: "每位成人可带 1 名学龄前儿童免费乘坐。小学生每天 ¥7,000。",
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
