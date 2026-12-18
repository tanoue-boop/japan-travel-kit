import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-R04): same answer, stats, seven sections, five tables (price table with the
// conclusion row first and the booking cards under it, seasons, which pass, where to buy, fast
// pass), same-day cards, links, five FAQ, related cards and banner, in the same order. Every figure
// is the English page's, read from niseko.ne.jp, hanazononiseko.com, grand-hirafu.jp and
// annupuri.info on 11 Dec 2026; nothing is added. Title term: 二世谷缆车票 — 二世谷 as in
// /zh-cn/guides/attractions/niseko-ski-tours, with 新雪谷 (the other name in the Simplified results,
// e.g. ctrip's 二世古 / 新雪谷 pages) in the subtitle; 缆车票 per the zh-cn ski wording rule. Area
// names stay in Latin as on niseko-ski-tours.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-11", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const FAST = "https://en.grand-hirafu.jp/news/hirafu_fast_pass/";
const BLACK = "https://hanazononiseko.com/en/winter/resort/lift-tickets-black-pass";
const COLLECTIVE = "https://www.niseko.ne.jp/en/mountain-collective/";
const GUIDE = "https://www.niseko.ne.jp/en/news/your-ultimate-guide-to-getting-lift-passes-at-niseko-united/";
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
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="nisekoLift" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="二世谷缆车票 2026-27"
      title="二世谷缆车票 2026-27：全山通票、单区票与夜场票"
      description="二世谷缆车票 2026-27：全山通票旺季一日 ¥13,500、在线 ¥12,800、六日 ¥78,500；单区票 ¥12,500，夜场 ¥6,900。"
      h1="二世谷缆车票 2026-27：全山通票、单区票与夜场票"
      subtitle="2026-27 雪季二世谷（新雪谷）缆车票价格一览：四区通用的 All Mountain Pass、Hirafu＋Hanazono 与 Annupuri 缆车票、夜间滑雪、季票，以及两种新推出的快速通道票。"
      badges={[`${CHECKED} 核实`, "旺季一日票 ¥13,500", "四区相连"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United 全山通票 All Mountain Pass 一日票，售票柜台价格为<strong>旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）成人 ¥13,500</strong>、<strong>常规季 ¥12,600</strong>；All Mountain Pass 六日票旺季 ¥78,500。单区的 Grand Hirafu＋Hanazono 缆车票旺季一日 ¥12,500，其夜场票（16:00–19:00）为 ¥6,900。在线购买 All Mountain Pass，旺季一日票降至 ¥12,800。
          </p>
          <p className={styles.bodyText}>
            4～12 岁儿童的 All Mountain Pass 旺季一日票 ¥8,100，未满 4 岁免费。雪季初期（2026 年 11 月 28 日至 12 月 11 日）缆车票只在雪场现场销售。Klook 提供 Hirafu 与 Hanazono 缆车票套餐，包含滑雪装备租赁及酒店配送服务。资料出自 Niseko United 和各雪场官方网站，核实日期：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看二世谷缆车票 →" }}
      stats={[
        { label: "All Mountain 旺季一日票", value: "¥13,500" },
        { label: "All Mountain 旺季六日票", value: "¥78,500" },
        { label: "Hirafu＋Hanazono 旺季一日票", value: "¥12,500" },
        { label: "Hirafu＋Hanazono 夜场票", value: "¥6,900" },
      ]}
      verdict={
        <>
          <strong>要点：</strong>All Mountain Pass 每天比 Hirafu＋Hanazono 缆车票贵 ¥1,000，还可以在 Niseko Village 和 Annupuri 滑雪；在线购买约便宜 5%。住在 Hirafu、行程较短的话，价格较低的缆车票覆盖约 60% 的滑雪区域。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "2026-27 二世谷缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              柜台价格：All Mountain Pass 成人旺季一日 ¥13,500、六日 ¥78,500；在线购买同样的票分别为 ¥12,800 和 ¥74,500。Grand Hirafu 与 Hanazono 共用一种缆车票；Niseko Village 没有单独的一日票，需购买与 Annupuri 通用的缆车票或 All Mountain Pass。下表为旺季价格（2026 年 12 月 24 日至 2027 年 2 月 28 日）。
            </p>
          ),
          table: {
            head: ["票种（旺季，柜台）", "成人一日", "4～12 岁一日", "成人六日", "4～12 岁六日"],
            rows: [
              ["最划算：在线购买 All Mountain", "¥12,800", "¥7,600", "¥74,500", "¥44,700"],
              ["All Mountain Pass（四区通用）", "¥13,500", "¥8,100", "¥78,500", "¥47,100"],
              ["Grand Hirafu＋Hanazono（共用一种票）", "¥12,500", "¥7,500", "¥72,500", "¥43,500"],
              ["Niseko Village（Annupuri＋Village 票）", "¥11,600", "¥7,000", "仅限在线", "仅限在线"],
              ["Annupuri 单区", "¥7,800", "¥4,900", "¥41,300", "¥25,900"],
              ["夜场票，Hirafu＋Hanazono（16:00–19:00）", "¥6,900", "¥4,100", "—", "—"],
              ["夜场票，Annupuri（16:30–19:30）", "¥3,700", "—", "—", "—"],
              ["All Mountain 季票", "¥184,400（整季）", "¥110,600（整季）", "—", "—"],
            ],
            note: (
              <>
                核实日期：2026-12-11。3 岁及以下免费。Annupuri＋Village 票柜台销售 1～2 日票，在线销售 1～7 日票。Grand Hirafu 的柜台不销售 Hirafu＋Hanazono 的 4～7 日票，Hanazono 的柜台有售。资料来源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 缆车票")}、{ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}、
                {ext(SEASON, "季票")}。
              </>
            ),
          },
          afterTable: <WinterSkiSameDayCards page="nisekoLiftTable" />,
        },
        {
          label: "雪季",
          title: "二世谷缆车票在常规季、雪季初期和春季多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              常规季（2026 年 12 月 12～23 日、2027 年 3 月 1～22 日）All Mountain Pass 一日 ¥12,600；雪季初期和春季降至 ¥8,800，雪季末期（2027 年 4 月 5 日至 5 月 5 日）为 ¥6,300。13～15 岁及 65 岁以上旺季为 ¥11,500。
            </p>
          ),
          table: {
            head: ["票种（柜台）", "旺季", "常规季", "雪季初期与春季", "雪季末期"],
            rows: [
              ["All Mountain 一日，成人", "¥13,500", "¥12,600", "¥8,800", "¥6,300"],
              ["All Mountain 一日，4～12 岁", "¥8,100", "¥7,600", "¥5,300", "¥3,800"],
              ["All Mountain 六日，成人", "¥78,500", "¥73,100", "¥51,200", "—"],
              ["All Mountain 六日，4～12 岁", "¥47,100", "¥43,900", "¥30,700", "—"],
              ["Hirafu＋Hanazono 一日，成人", "¥12,500", "¥11,600", "¥7,800", "¥5,300"],
              ["Hirafu＋Hanazono 一日，4～12 岁", "¥7,500", "¥7,000", "¥4,700", "¥3,600"],
              ["Hirafu＋Hanazono 六日，成人", "¥72,500", "¥67,100", "¥44,300", "¥31,800"],
              ["Hirafu＋Hanazono 下午 4 小时，成人", "¥8,900", "¥8,300", "¥5,800", "¥5,000"],
              ["夜场票，Hirafu＋Hanazono，成人", "¥6,900", "¥6,400", "—", "—"],
              ["50 小时票，All Mountain（仅限在线）", "¥121,200", "¥121,200", "¥121,200", "¥121,200"],
            ],
            note: (
              <>
                核实日期：2026-12-11。All Mountain Pass 没有下午票和夜场专用票。资料来源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 缆车票")}。
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "在 Klook 查看二世谷缆车票＋装备租赁 →" },
            { href: RENTAL_URL, label: "预约二世谷滑雪装备租赁 →" },
          ],
        },
        {
          label: "选哪种票",
          title: "二世谷 All Mountain Pass 值得买吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只要有一天去 Niseko Village 或 Annupuri 滑雪，就值得：旺季 All Mountain Pass 每天比 Hirafu＋Hanazono 贵 ¥1,000（六日共贵 ¥6,000），多了另外两区和往返四区的免费 Niseko United Shuttle。Hanazono 表示其共用票覆盖约 60% 的滑雪区域，所以短期住在 Hirafu、只在 Hirafu 和 Hanazono 滑的话，买这种票更便宜。
            </p>
          ),
          table: {
            head: ["成人一日票", "适用区域", "旺季", "常规季"],
            rows: [
              ["All Mountain Pass", "Hirafu、Hanazono、Niseko Village、Annupuri＋接驳巴士", "¥13,500", "¥12,600"],
              ["Hirafu＋Hanazono", "Grand Hirafu、Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri＋Niseko Village", "Annupuri、Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri 单区", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                核实日期：2026-12-11。柜台价格。Niseko United 表示，单区缆车票不能乘坐 Niseko United Shuttle。资料来源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 缆车票")}、{ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}。
                交通方式：<Link href="/zh-cn/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>札幌到二世谷交通</Link>；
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
          label: "在哪买",
          title: "在哪里买二世谷缆车票最便宜？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Niseko United 官方网上商店：比柜台便宜约 5%（旺季一日 ¥12,800，柜台 ¥13,500），当天也能买，付款 15 分钟后即可使用。首次购买需另付 ¥500 的 IC 卡费用（不退还），仅支持信用卡，在线购买的票不能取消。持 Mountain Collective 通票可在二世谷免费滑两天 All Mountain。{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>官方网上购票页面</a>。
            </p>
          ),
          table: {
            head: ["购买渠道", "All Mountain 成人旺季一日", "条件"],
            rows: [
              ["最便宜：Niseko United 网上商店", "¥12,800", "12 月 12 日起；首次购买加 ¥500 IC 卡；仅限信用卡；不可退款"],
              ["雪场售票柜台", "¥13,500", "雪季初期票与未满 4 岁免费票只能在柜台购买或领取"],
              ["8～12 日 All Mountain", "仅限在线", "旺季八日 ¥99,200；柜台不销售"],
              ["Mountain Collective 通票", "免费 2 天", "之后加购天数五折；可在四区任一处领取"],
              ["Ikon 通票", "天数依 Ikon 等级", "亲友：All Mountain 一日票 75 折"],
              ["Klook（Hirafu＋Hanazono 含装备租赁）", "请见 Klook", "装备送到二世谷酒店；请确认适用区域"],
            ],
            note: (
              <>
                核实日期：2026-12-11。资料来源：{ext(ONLINE, "niseko.ne.jp/en/online-liftpass/")}、
                {ext(HANAZONO, "hanazononiseko.com 缆车票")}、{ext(COLLECTIVE, "二世谷 Mountain Collective")}、
                {ext(GUIDE, "Niseko United 缆车票指南")}。在线购买的缆车卡遗失后，可在柜台付 ¥3,500 补发。
              </>
            ),
          },
          ctas: [{ href: TICKET_URL, label: "在 Klook 查看二世谷缆车票＋装备租赁 →" }],
        },
        {
          label: "快速通道",
          title: "二世谷有快速通道票吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              有，2026-27 雪季共两种，均含 All Mountain 一日票：HIRAFU FAST PASS 每组最多 4 人 ¥300,000（每天 10 组，2026 年 12 月 18 日至 2027 年 3 月 22 日），可走 Grand Hirafu 所有缆车与吊厢的优先通道；Hanazono Black Pass 成人旺季 ¥150,000（每天前 20 张），可走 Hanazono 优先闸口，1 号缆车 7:30 起即可乘坐。两者均不可取消。
            </p>
          ),
          table: {
            head: ["快速通道票", "价格", "名额与销售", "包含内容"],
            rows: [
              ["HIRAFU FAST PASS（Grand Hirafu）", "最多 4 人 ¥300,000；每加 1 人 ¥75,000（最多 6 人）", "每天 10 组；在 Grand Hirafu 官网预约", "优先通道、All Mountain 一日票、高级装备租赁、King Gondola 前停车位"],
              ["Hanazono Black Pass，成人", "旺季 ¥150,000／常规季 ¥130,000／雪季初期与春季 ¥100,000", "每天前 20 张；Hanazono 308 柜台 7:00 起；不在线销售", "Hanazono 全部缆车优先闸口、1 号缆车 7:30 起、All Mountain 一日票"],
              ["Hanazono Black Pass，4～12 岁", "旺季 ¥90,000／常规季 ¥70,000／雪季初期与春季 ¥50,000", "同上", "同上"],
            ],
            note: (
              <>
                核实日期：2026-12-11。资料来源：{ext(FAST, "en.grand-hirafu.jp HIRAFU FAST PASS")}、
                {ext(BLACK, "hanazononiseko.com Black Pass")}。Grand Hirafu 的滑雪学校课程也使用专用通道。
              </>
            ),
          },
        },
        {
          label: "夜间滑雪",
          title: "二世谷可以夜间滑雪吗？",
          body: (
            <p className={styles.bodyText}>
              可以，2026 年 12 月 12 日至 2027 年 3 月 22 日：All Mountain 一日票可使用至有效期最后一天的夜间滑雪结束，即已包含夜场。夜场专用票只有单区票：Hirafu＋Hanazono 16:00–19:00 旺季 ¥6,900、常规季 ¥6,400（在线 ¥6,200 和 ¥5,700），Annupuri 16:30–19:30 为 ¥3,700，Niseko Village 也开放 16:00–19:00 夜场。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方缆车票页面</a>、
              <a href={GUIDE} target="_blank" rel="noopener" style={linkStyle}>Niseko United 缆车票指南</a>。
            </p>
          ),
        },
        {
          label: "开放期间",
          title: "2026-27 二世谷各区开放到什么时候？",
          stay22: "hirafu",
          body: (
            <p className={styles.bodyText}>
              四区都在 2026 年 11 月 28 日开放。Grand Hirafu 和 Annupuri 计划开放至 2027 年 5 月 5 日，Hanazono 到 4 月 11 日，Niseko Village 到 4 月 4 日。多日票须连续使用，购票人与使用者必须是同一人。日期可能因积雪情况变动。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方开放日程</a>。
            </p>
          ),
          ctas: [{ href: SHUTTLE_URL, label: "购买二世谷接驳巴士车票 →" }],
        },
      ]}
      sameDay={{
        heading: "二世谷滑雪配套服务：装备租赁与交通",
        intro: "大多数前往二世谷滑雪的游客还需要预订滑雪装备租赁服务和雪场接驳巴士。",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "二世谷双板与单板装备租赁（Rhythm，Hirafu）",
            desc: "出发前预订双板或单板滑雪装备、滑雪靴及滑雪服，在二世谷缆车山脚的 Hirafu 领取装备",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "二世谷接驳巴士（新千岁机场与札幌）",
            desc: "往返二世谷与新千岁机场或札幌的直达巴士，预订包含每人携带滑雪装备及一件行李的运输服务",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "留寿都一日缆车票＋札幌出发巴士",
            desc: "留寿都一日缆车票加上札幌市中心出发的往返滑雪巴士，缆车票仅限乘坐巴士当天使用",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          从机场或市区前往：<Link href="/zh-cn/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>札幌到二世谷巴士</Link>，附冬季滑雪巴士时刻表。{" "}
          缆车附近的住宿：<Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿区域（英文）</Link>，比较 Hirafu、Niseko Village、Annupuri 和俱知安。{" "}
          有关滑雪课程及四大滑雪区域的信息，请参阅 <Link href="/zh-cn/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>和{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。北海道其他冬季行程，请见{" "}
          <Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日游</Link>和{" "}
          <Link href="/zh-cn/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>札幌出发滑雪一日游</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "2026-27 二世谷缆车票多少钱？",
          a: `Niseko United 全山通票 All Mountain Pass 成人一日票，柜台价格旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）¥13,500、常规季 ¥12,600、雪季初期和春季 ¥8,800；旺季六日票 ¥78,500。在线购买约便宜 5%。核实日期：${CHECKED}。`,
        },
        {
          q: "二世谷 All Mountain Pass 值得买吗？",
          a: "如果要去 Niseko Village 或 Annupuri 滑雪，就值得：旺季每天只比 Hirafu＋Hanazono 缆车票贵 ¥1,000（¥13,500 对 ¥12,500），还可乘坐往返四区的 Niseko United Shuttle。Hirafu＋Hanazono 覆盖约 60% 的滑雪区域。",
        },
        {
          q: "在哪里买二世谷缆车票最便宜？",
          a: "Niseko United 官方网上商店，比柜台便宜约 5%（All Mountain 旺季一日 ¥12,800），首次购买需加 ¥500 IC 卡费用。雪季初期票只在柜台销售；持 Mountain Collective 通票可免费滑两天 All Mountain。",
        },
        {
          q: "二世谷有快速通道票吗？",
          a: "有。HIRAFU FAST PASS 每组最多 4 人 ¥300,000，2026 年 12 月 18 日至 2027 年 3 月 22 日每天限 10 组；Hanazono Black Pass 成人旺季 ¥150,000，每天前 20 张。两者都含 All Mountain 一日票。",
        },
        {
          q: "二世谷可以夜间滑雪吗？",
          a: "可以，2026 年 12 月 12 日至 2027 年 3 月 22 日。All Mountain 一日票可用到夜间滑雪结束；Hirafu＋Hanazono 夜场专用票（16:00–19:00）旺季 ¥6,900，Annupuri（16:30–19:30）为 ¥3,700。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/niseko-ski-tours", title: "二世谷滑雪" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "留寿都缆车票价格（英文）" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "喜乐乐缆车票价格（英文）" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "滑雪装备送到酒店，轻松畅滑二世谷",
        desc: "包含滑雪装备租赁及酒店配送服务的二世谷缆车票。",
        label: "查看二世谷缆车票 →",
      }}
    />
  );
}
