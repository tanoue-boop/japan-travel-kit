import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";

// Mirrors /guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking (task jtk-20261217-TR01):
// same sections, tables, FAQ (5) and Japan Bullet Train buttons in the same order. Every fare,
// time, date and source is the English page's. Title term: 东京到京都 新干线 订票 (Singapore /
// Malaysia). The Klook route button in the quick answer is the one addition (check:i18n requires
// a Klook link on each edition).

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "东京到京都 新干线 订票 2026：¥13,970 票价与购票时间";
const DESC = `东京到京都 新干线 订票：smartEX 希望号 ¥13,970，Japan Bullet Train 英文订票 ${JBT_TOKYO_KYOTO_FROM} 起，开售时间与二维码乘车。`;

const faq: FaqItem[] = [
  {
    q: "东京到京都新干线票价多少？",
    a: `在 JR 的 smartEX 购买，希望号（Nozomi）指定席 ¥13,970、光号（Hikari）¥13,650（成人、平季；儿童 ¥6,980 / ¥6,820）。Japan Bullet Train 的东京–京都页面显示 ${JBT_TOKYO_KYOTO_FROM} 起；按其条款，JR 票价之外每人每趟单程加收 ${JBT_FEE} 的出票手续费。${CHECKED}核对。`,
  },
  {
    q: "东京到京都新干线可以提前多久订票？",
    a: "座位在乘车日 1 个月前的日本时间 10:00 开售。Japan Bullet Train 最早 5 个月前接受申请，并在开售时代为订票；JR 自己的 smartEX 也是同一天开售。",
  },
  {
    q: "东京到京都新干线可以当天订票吗？",
    a: "可以。从东京出发的列车约 06:00 至 21:24，每天 154 班。Japan Bullet Train 在日本时间 00:00–21:00 接受当天订单，可订 1 小时以后出发的列车（10:00 前下单则为 11:00 以后的列车）；车站售票机可买到末班车。",
  },
  {
    q: "东京到京都新干线需要纸质车票吗？",
    a: "不需要。东海道新干线在标有二维码标志的检票口可使用二维码，所以 Japan Bullet Train 的订单在东京或品川扫码进站，到京都再扫码一次出站。",
  },
  {
    q: "东京到京都看富士山坐哪一侧？",
    a: `往西行驶时在右侧：普通车厢选 E 座，绿色车厢（Green Car）选 D 座。Japan Bullet Train 另售富士山一侧座位选项，每人 ${JBT_OPTION_FUJI}。`,
  },
];

const related: RelatedItem[] = [
  { href: "/zh-cn/guides/transport/tokyo-to-kyoto", title: "东京到京都新干线 2026：票价、车程时间与最便宜的方式" },
  { href: "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到东京新干线 2026：票价、车程时间与购票方式" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "新干线网上购票：JR 官方网站与 Japan Bullet Train 比较（英文）" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新干线大件行李座位预约：座位与 ¥1,000 规定（英文）" },
  { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线要多久？2小时27分・票价14,720日元" },
  { href: "/guides/transport/kyoto-transportation", title: "京都公交与地铁票价 2026：公交 ¥230、地铁 ¥220–¥360（英文）" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnTokyoKyotoTicketBookingPage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="东京到京都新干线订票"
      h1={<>东京到京都 新干线 订票：票价、何时订票与如何乘车</>}
      subtitle="在哪里买票、各渠道的价格、座位何时开售，以及在检票口要出示什么。"
      badges={[`${CHECKED}核对`, "smartEX 票价", "二维码乘车"]}
      updated={updated}
      faq={faq}
      related={related}
    >
      <div className={styles.verdictBox}>
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>快速解答</span>
        </div>
        <div className={styles.verdictBody}>
          <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>JR 票价（smartEX）</p>
              <p className={styles.verdictStatValue}>希望号 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>Japan Bullet Train</p>
              <p className={styles.verdictStatValue}>{JBT_TOKYO_KYOTO_FROM} 起</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>每天班次</p>
              <p className={styles.verdictStatValue}>154 班，06:00–21:24</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>东京到京都新干线订票</strong>：JR 自己的 smartEX 在乘车日 1 个月前开售，希望号（Nozomi）指定席 ¥13,970（光号 Hikari ¥13,650），你在开售日日本时间 10:00 自己订票。<strong>Japan Bullet Train</strong> 最早 5 个月前用英文接受申请，在开售时代为订票，并通过电子邮件发送二维码，在东京和京都的检票口扫码即可；其线路页面 {JBT_TOKYO_KYOTO_FROM} 起。如果不想注册 JR 账号、希望由对方替你确保座位（富士山一侧、大件行李空间），就支付这笔差价。{CHECKED}核对。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 查看东京 → 京都新干线车票 →
            </KlookLink>
          </div>
        </div>
      </div>

      <InboundCta
        placement="a48-jbt-tokyokyoto-top"
        href={jbtUrls.tokyoKyoto}
        label="在 Japan Bullet Train 订东京 → 京都车票 →"
        heading="东京 → 京都一次订好"
        more={[{ href: jbtUrls.home, label: "其他线路" }, { href: jbtUrls.faq, label: "常见问题" }]}
      >
        可从东京或品川乘坐希望号、光号或回声号（Kodama）；可加购富士山一侧座位（{JBT_OPTION_FUJI}）或带大件行李空间的座位（{JBT_OPTION_BAGGAGE}）。如果没有空位则全额退款。
      </InboundCta>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>票价</span>
        <h2 className={styles.sectionTitle}>东京到京都新干线票价多少？</h2>
        <p className={styles.bodyText}>
          <strong>按 JR 票价，希望号指定席 ¥13,970。</strong>光号便宜 ¥320，车程约多 25 分钟。通过代订服务购票，JR 票价不变，另加每人每趟单程 {JBT_FEE} 的出票手续费；Japan Bullet Train 线路页面的最低价格为 {JBT_TOKYO_KYOTO_FROM}。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["车票（成人、单程）", "smartEX（JR）", "儿童（6–11 岁）", "Japan Bullet Train"]}
          verdict={["希望号指定席", "¥13,970", "¥6,980", `${JBT_TOKYO_KYOTO_FROM} 起`]}
          rows={[
            ["希望号指定席", "¥13,970", "¥6,980", `JR 票价 + ${JBT_FEE}`],
            ["光号、回声号指定席", "¥13,650", "¥6,820", `JR 票价 + ${JBT_FEE}`],
            ["富士山一侧座位", "自己选 E 座", "—", `${JBT_OPTION_FUJI} 选项`],
            ["带大件行李空间的座位", "不另收费", "—", `${JBT_OPTION_BAGGAGE} 选项`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后核对：{CHECKED}。资料来源：{ext(SMARTEX_PDF, "smartEX 指定席票价表")}（2025 年 4 月 1 日起，平季）、{ext(jbtSources.tokyoKyoto, "Japan Bullet Train 东京到京都页面")}、{ext(jbtSources.terms, "Japan Bullet Train 条款第 2 条")}。车程时间、夜行巴士和 JR Pass 规定请看<Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>东京到京都：票价、车程时间与最便宜的方式</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>订票时间</span>
        <h2 className={styles.sectionTitle}>东京到京都新干线该何时订票？</h2>
        <p className={styles.bodyText}>
          <strong>新年、黄金周、京都赏樱和赏枫季请提前 1 个月，其他时间提前几天即可。</strong>每天 154 班，通常都有座位，但两人相邻的座位、富士山一侧座位和大件行李座位会最先售罄。Japan Bullet Train 自己的网站也建议新年假期尽早订票。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["步骤", "smartEX（JR）", "Japan Bullet Train"]}
          rows={[
            ["申请", "1 年前 5:30 起可提交预购申请，1 个月前 8:00 后确认（不保证成功）", "最早 5 个月前"],
            ["订票", "由你自己操作，1 个月前日本时间 10:00 起", "由代订服务在 1 个月前日本时间 10:00 起操作"],
            ["确认", "即时", "安排后 24 小时内发送二维码（通常更快）"],
            ["当天", "可以", "日本时间 00:00–21:00 接受订单"],
            ["取消", "按 JR 退票规定", "二维码发出前免费；之后收取车票和手续费的 20%"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后核对：{CHECKED}。资料来源：{ext(jbtSources.faq, "Japan Bullet Train 常见问题")}、{ext(jbtSources.cancellation, "取消规定")}、{ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")}（预购申请，2026 年 12 月 12 日核对）。
        </p>
        <p className={styles.bodyText}>
          在 smartEX 自己订票，需要先用能通过 3-D Secure 验证的信用卡注册；注册步骤、可用的卡，以及用二维码或 IC 卡乘车，请看<Link href="/guides/transport/smartex-guide" style={linkStyle}>smartEX 游客教程（英文）</Link>。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>乘车</span>
        <h2 className={styles.sectionTitle}>在东京站如何用二维码乘车？</h2>
        <p className={styles.bodyText}>
          <strong>在标有二维码标志的新干线检票口扫码，到京都再扫一次。</strong>东海道新干线可以把 Japan Bullet Train 的二维码当作车票使用，不需要领取纸质车票。可在东京或品川上车，两站都在 Japan Bullet Train 的线路列表上。如果错过已订座的指定席列车，可以改乘同一天较晚列车的自由席。
        </p>
        <p className={styles.bodyText}>
          要反方向出行？<Link href="/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>京都到东京新干线</Link>指南介绍往东的行程；<Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>新干线网上购票方法（英文）</Link>则比较了所有购票网站。
        </p>
        <Stay22Map place="kyotoStation" />
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="在 Japan Bullet Train 查看东京 → 京都列车 →"
        heading="预订东京 → 京都座位"
      >
        现在选好列车和座位选项，座位确保后二维码会发到你的电子邮箱。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
