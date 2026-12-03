import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-03 (task
// jtk-20261203-TR02): same answer, stats, five sections, two tables, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// niseko.ne.jp, hanazononiseko.com, grand-hirafu.jp and annupuri.info on 3 Dec 2026; nothing is
// added. Title term: 二世谷缆车票 — 二世谷 as in /zh-cn/guides/attractions/niseko-ski-tours, with
// 新雪谷 (the other name in the Simplified results, e.g. ctrip's 二世古 / 新雪谷 pages) in the
// subtitle; 缆车票 per the zh-cn ski wording rule. Area names stay in Latin as on niseko-ski-tours.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-03", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const TICKET_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);
const RENTAL_URL = klookFor(nisekoSkiSnowboardRental.url, LOCALE);
const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnNisekoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="二世谷缆车票"
      title="二世谷缆车票 2026-27：全山通票与单区票比较"
      description="二世谷缆车票：全山通票 All Mountain Pass 旺季一日 ¥13,500、常规季 ¥12,600，Hirafu＋Hanazono ¥12,500。"
      h1="二世谷缆车票 2026-27：全山通票 All Mountain Pass 与单一雪场比较"
      subtitle="2026-27 雪季二世谷（新雪谷）缆车票：四区通用的 All Mountain Pass 与 Hirafu＋Hanazono、Annupuri 缆车票比较，分一日、两日、五日、下午和夜间。"
      badges={[`${CHECKED} 核实`, "旺季一日 ¥13,500", "四区相连"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United 全山通票 All Mountain Pass 一日票，售票柜台价格为<strong>旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）成人 ¥13,500</strong>、<strong>常规季（12 月 12～23 日、3 月 1～22 日）¥12,600</strong>。单一雪场的 Grand Hirafu＋Hanazono 缆车票旺季 ¥12,500，便宜 ¥1,000；Annupuri 单区一日票 ¥7,800，便宜 ¥5,700。在线购买 All Mountain Pass，旺季一日票为 ¥12,800。
          </p>
          <p className={styles.bodyText}>
            4～12 岁儿童的 All Mountain Pass 旺季一日票 ¥8,100，未满 4 岁免费。早季（2026 年 11 月 28 日至 12 月 11 日）缆车票只在雪场现场销售。Klook 销售附滑雪装备租赁、并把装备送到酒店的 Hirafu 与 Hanazono 缆车票。资料出自 Niseko United 和各雪场官方网站，核实日期：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看二世谷缆车票 →" }}
      stats={[
        { label: "All Mountain 旺季一日", value: "¥13,500" },
        { label: "All Mountain 常规季一日", value: "¥12,600" },
        { label: "Hirafu＋Hanazono 旺季一日", value: "¥12,500" },
        { label: "4～12 岁旺季一日", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>要点：</strong>All Mountain Pass 每天比 Hirafu＋Hanazono 缆车票贵 ¥1,000，可以多滑 Niseko Village 和 Annupuri。住在 Hirafu、行程较短的话，较便宜的缆车票可以使用约 60% 的雪场范围。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "2026-27 二世谷缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              售票柜台价格：All Mountain Pass 成人一日票旺季 ¥13,500、常规季 ¥12,600。13～15 岁和 65 岁以上旺季 ¥11,500。早季和春季一日票降至 ¥8,800（All Mountain）和 ¥7,800（Hirafu＋Hanazono），最后一季（2027 年 4 月 5 日至 5 月 5 日）为 ¥6,300。All Mountain 季票成人 ¥184,400，请见{" "}
              <a href={SEASON} target="_blank" rel="noopener" style={linkStyle}>官方季票页面</a>。
            </p>
          ),
          table: {
            head: ["票种（柜台价格）", "All Mountain 旺季", "All Mountain 常规季", "Hirafu＋Hanazono 旺季", "Hirafu＋Hanazono 常规季"],
            rows: [
              ["一日票，成人", "¥13,500", "¥12,600", "¥12,500", "¥11,600"],
              ["一日票，4～12 岁", "¥8,100", "¥7,600", "¥7,500", "¥7,000"],
              ["两日票，成人", "¥26,500", "¥24,700", "¥24,500", "¥22,700"],
              ["两日票，4～12 岁", "¥15,900", "¥14,800", "¥14,700", "¥13,600"],
              ["五日票，成人", "¥65,500", "¥61,000", "¥60,500", "¥56,000"],
              ["五日票，4～12 岁", "¥39,300", "¥36,600", "¥36,300", "¥33,600"],
              ["下午 4 小时票，成人", "不销售", "不销售", "¥8,900", "¥8,300"],
              ["下午 4 小时票，儿童", "不销售", "不销售", "¥5,300", "¥5,000"],
              ["夜间专用，成人", "含在一日票内", "含在一日票内", "¥6,900", "¥6,400"],
              ["夜间专用，儿童", "含在一日票内", "含在一日票内", "¥4,100", "¥3,800"],
              ["50 小时票，成人（仅限在线）", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                核实日期：{CHECKED}。在线价格约便宜 5%。Grand Hirafu 的售票柜台不销售 4～7 日的 Hirafu＋Hanazono 缆车票。资料来源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 缆车票")}。Klook 按自定价格销售附装备租赁的 Hirafu 与 Hanazono 缆车票，请确认各套餐适用的区域。
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "在 Klook 查看二世谷缆车票＋装备租赁 →" },
            { href: RENTAL_URL, label: "预约二世谷滑雪装备租赁 →" },
            { href: SHUTTLE_URL, label: "购买二世谷接驳巴士车票 →" },
          ],
        },
        {
          label: "选哪种票",
          title: "All Mountain Pass 还是单一雪场缆车票？",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                除了 Hirafu，还想滑 Niseko Village 或 Annupuri 的话，请买 All Mountain Pass；旺季每天比 Hirafu＋Hanazono 缆车票贵 ¥1,000。Hanazono 表示自家缆车票可使用约 60% 的雪场范围。往返各区之间的 Niseko United Shuttle 可凭 All Mountain Pass 乘坐；Niseko United 表示，各雪场自己的缆车票不能乘坐这班接驳车。
              </p>
            </>
          ),
          table: {
            head: ["成人一日票", "适用区域", "旺季", "常规季"],
            rows: [
              ["All Mountain Pass", "Hirafu、Hanazono、Village、Annupuri", "¥13,500", "¥12,600"],
              ["Hirafu＋Hanazono", "Grand Hirafu、Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri＋Niseko Village", "Annupuri、Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri 单区", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                核实日期：{CHECKED}。柜台价格。资料来源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 缆车票")}、{ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}。
                交通方式：<Link href="/guides/transport/sapporo-to-niseko-transfer" hrefLang="en" style={linkStyle}>札幌到二世谷交通（英文）</Link>；
                住宿区域：<Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿区域（英文）</Link>；
                滑雪课程与导览行程：<Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>。
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "通过 Klook 购买二世谷缆车票 →" },
            { href: SHUTTLE_URL, label: "在 Klook 查看机场–二世谷接驳巴士 →" },
          ],
        },
        {
          label: "在线购票",
          title: "二世谷缆车票可以在线购买吗？",
          body: (
            <p className={styles.bodyText}>
              可以，12 月 12 日以后的日期都可在线购买：1～12 日票、50 小时票和季票，当天也能买，比柜台便宜约 5%。第一次在线购买时每人加收 ¥500 的 IC 卡费用，不退还，且只能用信用卡付款。在四区任一处的售票机扫描二维码领取卡片，付款 15 分钟后即可使用。早季缆车票和未满 4 岁的票只在柜台销售，在线购买的缆车票不能取消。{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>官方在线缆车票</a>。
            </p>
          ),
        },
        {
          label: "夜间滑雪",
          title: "缆车票包含夜间滑雪吗？",
          body: (
            <p className={styles.bodyText}>
              一日票包含。2026 年 12 月 12 日至 2027 年 3 月 22 日，All Mountain 一日票在最后一天可使用到夜间滑雪结束。All Mountain Pass 没有夜间专用票。Hirafu＋Hanazono 夜间专用票（16:00–19:00）旺季 ¥6,900，Annupuri 销售 16:30–19:30 的夜间票，¥3,700。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方缆车票页面</a>。
            </p>
          ),
        },
        {
          label: "开放期间",
          title: "2026-27 各区开放到什么时候？",
          body: (
            <p className={styles.bodyText}>
              四区都在 2026 年 11 月 28 日开放。Grand Hirafu 和 Annupuri 预定开放到 2027 年 5 月 5 日，Hanazono 到 4 月 11 日，Niseko Village 到 4 月 4 日。多日票须连续使用，购票人与使用者必须是同一人。日期可能因积雪情况变动。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方开放日程</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "通过 Klook 购买二世谷缆车票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：二世谷装备租赁与交通",
        intro: "多数二世谷行程还需要预订滑雪装备租赁和雪场接驳巴士。",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "二世谷双板与单板装备租赁（Rhythm，Hirafu）",
            desc: "出发前预约双板或单板、雪鞋和滑雪服，在二世谷缆车山脚的 Hirafu 取件",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "二世谷接驳巴士（新千岁机场与札幌）",
            desc: "往返二世谷与新千岁机场或札幌的直达巴士，预订内含每人滑雪装备和一件行李",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "留寿都一日缆车票＋札幌出发巴士",
            desc: "留寿都一日缆车票加上札幌市中心出发的往返滑雪巴士，缆车票仅限乘坐巴士当天使用",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          从机场或市区前往：<Link href="/guides/transport/sapporo-to-niseko-transfer" hrefLang="en" style={linkStyle}>札幌到二世谷巴士（英文）</Link>，附冬季滑雪巴士时刻。{" "}
          缆车附近的住宿：<Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿区域（英文）</Link>，比较 Hirafu、Village、Annupuri 和俱知安。{" "}
          滑雪课程和四大区域，请见 <Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>和{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。北海道其他冬季行程，请见{" "}
          <Link href="/guides/attractions/hokkaido-winter-tours" hrefLang="en" style={linkStyle}>北海道冬季一日游（英文）</Link>和{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>札幌出发滑雪一日游（英文）</Link>。出发前请参考{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>日本滑雪旅游保险（英文）</Link>。
        </p>
      }
      faq={[
        {
          q: "2026-27 二世谷缆车票多少钱？",
          a: `Niseko United 全山通票 All Mountain Pass 成人一日票，柜台价格旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）¥13,500、常规季 ¥12,600、早季和春季 ¥8,800；在线购买约便宜 5%。核实日期：${CHECKED}。`,
        },
        {
          q: "该买 All Mountain Pass 还是单一雪场缆车票？",
          a: "All Mountain Pass 旺季每天 ¥13,500，可使用 Grand Hirafu、Hanazono、Niseko Village 和 Annupuri。Hirafu＋Hanazono 缆车票 ¥12,500、Annupuri 单区一日票 ¥7,800，但单一雪场缆车票不能乘坐 Niseko United Shuttle。",
        },
        {
          q: "二世谷缆车票可以在线购买吗？",
          a: "可以，早季（2026 年 11 月 28 日至 12 月 11 日）除外。在线缆车票约便宜 5%，第一次购买需支付 ¥500 的 IC 卡费用，可在四区任一处的售票机领取。",
        },
        {
          q: "二世谷缆车票包含夜间滑雪吗？",
          a: "包含。2026 年 12 月 12 日至 2027 年 3 月 22 日，All Mountain 一日票在最后一天可使用到夜间滑雪结束。Hirafu＋Hanazono 夜间专用票旺季 ¥6,900。",
        },
        {
          q: "二世谷儿童缆车票多少钱？",
          a: "All Mountain Pass 的 4～12 岁儿童票旺季每天 ¥8,100、常规季 ¥7,600；13～15 岁为 ¥11,500 和 ¥10,700。3 岁以下在柜台免费。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "留寿都缆车票价格（英文）" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "喜乐乐缆车票价格（英文）" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "装备送到酒店，轻松滑二世谷",
        desc: "附装备送到酒店租赁的二世谷缆车票。",
        label: "查看二世谷缆车票 →",
      }}
    />
  );
}
