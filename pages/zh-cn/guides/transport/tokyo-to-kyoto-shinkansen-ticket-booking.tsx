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
import HotelStayBlock from "../../../../components/HotelStayBlock";
import {
  TK_FARES_CHECKED,
  TokyoKyotoBuyButtons,
  TokyoKyotoPeakDates,
  TokyoKyotoSeatFares,
} from "../../../../components/TokyoKyotoShinkansenFares";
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
const FARES = dateLabel(TK_FARES_CHECKED, LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const TITLE = "东京到京都 新干线 订票 2026：¥13,970 票价与购票时间";
const DESC = `东京到京都 新干线 订票：smartEX 希望号 ¥13,970，Japan Bullet Train 英文订票 ${JBT_TOKYO_KYOTO_FROM} 起，开售时间与二维码乘车。`;

const faq: FaqItem[] = [
  {
    q: "东京到京都新干线票价多少？",
    a: `在 JR 的 smartEX 购买，单程希望号（Nozomi）指定席 ¥13,970、自由席 ¥13,320、绿色车厢 ¥18,840（成人、平季）；光号、回声号指定席 ¥13,650、绿色车厢 ¥18,520，儿童（6～11 岁）希望号指定席 ¥6,980。指定席和绿色车厢旺季加 ¥200、最旺季加 ¥400，车站窗口再贵 ¥200。Japan Bullet Train 线路页面 ${JBT_TOKYO_KYOTO_FROM} 起，即 JR 票价加每人每趟单程 ${JBT_FEE} 手续费。${FARES}核对。`,
  },
  {
    q: "东京到京都新干线怎么订票？",
    a: `座位在乘车日 1 个月前的日本时间 10:00 开售。可以在 JR 的 smartEX 网站或 App 自己订票（免费注册、需要能够通过 3-D Secure 验证的信用卡、无手续费、在检票口用二维码车票），也可以最早 5 个月前向 Japan Bullet Train 提交申请，由平台于乘车日期前 1 个月的日本时间 10:00 代为订票并通过电子邮件发送乘车二维码（每人每趟单程 ${JBT_FEE}）。持 JR Pass 请在 JR 售票处或售票机预约光号座位。`,
  },
  {
    q: "东京到京都新干线有更便宜的票吗？",
    a: `提前在 smartEX 预订就有：EX 早特 21 是提前 21 天以上预订的希望号 ¥12,430，EX 早特 7 是提前 7 天以上预订的光号、回声号 ¥11,940。座位有限，日本新年假期等客流高峰日期不发售，EX 早特 21 不能改签。不提前预订的话，自由席 ¥13,320 最便宜。${FARES}核对。`,
  },
  {
    q: "日本新年期间东京到京都新干线要提前订吗？",
    a: "要。2026 年 12 月 25 日到 2027 年 1 月 5 日希望号全车指定席，持自由席票只能站在车厢连接处。指定席在 12/25～28、12/31、1/4 加 ¥200，12/29～30、1/2～3 加 ¥400。JR 东海 12 月 9 日的统计显示，12/26、29、30 上午从东京出发的列车最挤。1～2 月大多数工作日是便宜 ¥200 的淡季，2027 年春节周末（2/6～7）为平季价格。",
  },
  {
    q: "东京到京都新干线需要纸质车票吗？",
    a: "不需要。东海道新干线在标有二维码标志的检票口可使用二维码，所以 smartEX 或 Japan Bullet Train 的订单在东京或品川扫码进站，到京都再扫码一次出站。",
  },
];

const related: RelatedItem[] = [
  { href: "/zh-cn/guides/transport/tokyo-to-kyoto", title: "东京到京都新干线 2026：票价、车程时间与最便宜的方式" },
  { href: "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到东京新干线 2026：票价、车程时间与购票方式" },
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "新干线网上购票：JR 官方网站与 Japan Bullet Train 比较（英文）" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新干线大件行李座位预约：座位与 ¥1,000 规定（英文）" },
  { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线要多久？2 小时 27 分钟，票价 14,720 日元" },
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
      crumb="东京到京都 新干线 订票"
      h1={<>{TITLE}</>}
      subtitle="不同列车类型及座席类别的票价和所需时间，在哪里买票、座位何时开售、日本新年日期，以及在检票口要出示什么。"
      badges={[`${FARES}核对票价`, "smartEX 票价", "二维码乘车"]}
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
              <p className={styles.verdictStatLabel}>自由席 / 绿色车厢</p>
              <p className={styles.verdictStatValue}>¥13,320 / ¥18,840</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>希望号车程</p>
              <p className={styles.verdictStatValue}>约 2 小时 12 分</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>东京到京都新干线票价</strong>：希望号（Nozomi）指定席 <strong>¥13,970</strong>、自由席 <strong>¥13,320</strong>、绿色车厢 <strong>¥18,840</strong>（JR smartEX，成人、单程、平季），希望号车程<strong>约 2 小时 12 分</strong>。指定席在乘车日<strong> 1 个月前日本时间 10:00</strong> 开售。信用卡能通过 3-D Secure 验证的话，通过 JR 官方的 smartEX 订票最方便，也没有手续费；否则 <strong>Japan Bullet Train</strong> 最早可提前 5 个月提交英文订票申请，加收 {JBT_FEE} 代为订票，并通过电子邮件发送在检票口扫码用的二维码。{FARES}核对票价。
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
        可从东京或品川乘坐希望号、光号或回声号（Kodama）；可付费选择富士山一侧的座位（{JBT_OPTION_FUJI}）或带大件行李存放空间的座位（{JBT_OPTION_BAGGAGE}）。如果没有空位则全额退款。
      </InboundCta>

      <TokyoKyotoSeatFares locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>各购票渠道</span>
        <h2 className={styles.sectionTitle}>东京到京都新干线在各渠道买各要多少钱？</h2>
        <p className={styles.bodyText}>
          <strong>按 JR 票价，希望号指定席 ¥13,970。</strong>光号便宜 ¥320，车程约多 27 分钟。通过代订服务购票，JR 票价不变，另加每人每趟单程 {JBT_FEE} 的出票手续费；Japan Bullet Train 线路页面的最低价格为 {JBT_TOKYO_KYOTO_FROM}。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["车票（成人、单程）", "smartEX（JR）", "儿童（6–11 岁）", "Japan Bullet Train"]}
          verdict={["希望号指定席 ¥13,970", "¥6,980", `${JBT_TOKYO_KYOTO_FROM} 起`]}
          rows={[
            ["希望号指定席", "¥13,970", "¥6,980", `JR 票价 + ${JBT_FEE}`],
            ["光号、回声号指定席", "¥13,650", "¥6,820", `JR 票价 + ${JBT_FEE}`],
            ["富士山一侧座位", "自行选择 E 座", "—", `加付 ${JBT_OPTION_FUJI} 即可选择`],
            ["带大件行李存放空间的座位", "不另收费", "—", `加付 ${JBT_OPTION_BAGGAGE} 即可选择`],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后核对：{CHECKED}。资料来源：{ext(SMARTEX_PDF, "smartEX 指定席票价表")}（2025 年 4 月 1 日起，平季）、{ext(jbtSources.tokyoKyoto, "Japan Bullet Train 东京到京都页面")}、{ext(jbtSources.terms, "Japan Bullet Train 条款第 2 条")}。车程时间、夜行巴士和 JR Pass 规定请看<Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>东京到京都：票价、车程时间与最便宜的方式</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>订票方法与时间</span>
        <h2 className={styles.sectionTitle}>东京到京都新干线怎么订票、何时订？</h2>
        <p className={styles.bodyText}>
          <strong>新年、黄金周、京都赏樱和赏枫季请提前 1 个月，其他时间提前几天即可。</strong>每天 154 班，通常都有座位，但两人相邻的座位、富士山一侧座位和带大件行李存放空间的座位会最先售罄。Japan Bullet Train 官方网站也建议新年假期尽早订票。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["步骤", "smartEX（JR）", "Japan Bullet Train"]}
          rows={[
            ["申请", "1 年前 5:30 起可提交预购申请，1 个月前 8:00 后确认（不保证成功）", "最早 5 个月前"],
            ["订票", "自行订票，1 个月前日本时间 10:00 起", "由代订平台于乘车日期前 1 个月的日本时间 10:00 起代为订票"],
            ["确认", "即时", "订票成功后 24 小时内发送乘车二维码（通常更快）"],
            ["当天", "可以", "日本时间 00:00–21:00 接受订单"],
            ["取消", "按 JR 退票规定", "二维码发出前免费；之后收取车票和手续费的 20%"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后核对：{CHECKED}。资料来源：{ext(jbtSources.faq, "Japan Bullet Train 常见问题")}、{ext(jbtSources.cancellation, "取消规定")}、{ext("https://smart-ex.jp/en/product/plan/service/", "smartEX Service")}（预购申请，2026 年 12 月 12 日核对）。
        </p>
        <TokyoKyotoBuyButtons locale={LOCALE} />
        <p className={styles.bodyText}>
          在 smartEX 自己订票，需要先用能通过 3-D Secure 验证的信用卡注册；注册步骤、可用的卡，以及用二维码或 IC 卡乘车，请看<Link href="/zh-cn/guides/transport/smartex-guide" style={linkStyle}>smartEX 游客购票指南</Link>。
        </p>
        <HotelStayBlock city="kyoto" as="h3" locale={LOCALE} />
      </section>

      <TokyoKyotoPeakDates locale={LOCALE} />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>乘车</span>
        <h2 className={styles.sectionTitle}>在东京站如何用二维码乘车？</h2>
        <p className={styles.bodyText}>
          <strong>在标有二维码标志的新干线检票口扫码，到京都再扫一次。</strong>东海道新干线可以把 Japan Bullet Train 的二维码当作车票使用，不需要领取纸质车票。可在东京或品川上车，两站都在 Japan Bullet Train 的线路列表上。如果错过已订座的指定席列车，可以改乘同一天较晚列车的自由席。
        </p>
        <p className={styles.bodyText}>
          如果要从京都返回东京呢？<Link href="/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen" style={linkStyle}>京都到东京新干线</Link>指南介绍从京都前往东京的交通方式；<Link href="/guides/transport/how-to-book-shinkansen-tickets-online" style={linkStyle}>新干线网上购票方法（英文）</Link>则比较了所有购票网站。想比较新干线、夜行巴士和飞机，请看<Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>东京到京都交通方式比较</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>京都行程</span>
        <h2 className={styles.sectionTitle}>配合京都行程该订哪一班？</h2>
        <p className={styles.bodyText}>
          <strong>如果在京都住一晚以上，建议选择上午出发的希望号；如果当天往返，建议搭乘首班列车。</strong>按 JR 东海 2026 年 12 月 21 日的时刻，08:00 的希望号 10:15 到达京都，抵达后可从下午开始<Link href="/guides/attractions/kyoto-2-day-itinerary" style={linkStyle}>京都 2 日游（英文）</Link>的第一天行程。<Link href="/guides/attractions/kyoto-day-trip-from-tokyo" style={linkStyle}>从东京到京都一日游（英文）</Link>可以乘 06:00 的希望号，08:08 到达，往返指定席 ¥27,940。<Link href="/guides/attractions/tokyo-kyoto-osaka-7-day-itinerary" style={linkStyle}>东京、京都、大阪 7 日行程（英文）</Link>和<Link href="/guides/attractions/japan-first-time-itinerary" style={linkStyle}>首次日本旅行的 9 天行程（英文）</Link>都把这班车安排在第 4 天。住宿区域请先看<Link href="/guides/attractions/where-to-stay-in-kyoto" style={linkStyle}>京都住宿区域比较（英文）</Link>。
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-tokyokyoto-bottom"
        href={jbtUrls.tokyoKyoto}
        label="在 Japan Bullet Train 查看东京 → 京都列车 →"
        heading="预订东京 → 京都座位"
      >
        现在选好列车和座位选项，座位预订成功后，乘车二维码将发送至你的电子邮箱。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
