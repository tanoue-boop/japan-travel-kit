import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import fares from "../../../../data/jr-fares.json";
import {
  INBOUND_CHECKED,
  JBT_FEE,
  JBT_OPTION_BAGGAGE,
  JBT_OPTION_FUJI,
  JBT_OPTION_WINDOW,
  JBT_TOKYO_KYOTO_FROM,
  jbtSources,
  jbtUrls,
} from "../../../../lib/inbound-partners";
import { shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import { InboundCta, InboundLink, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/how-to-book-shinkansen-tickets-online (task jtk-20261224-TR03): same sections,
// tables, FAQ (5) and Japan Bullet Train buttons in the same order; every fare, time, date and source is the
// English page's (smartEX price lists as of 1 Apr 2025, JR rules read 17 Dec 2026, Japan Bullet Train terms
// read 11 Dec 2026). Title terms: 新干线订票, 网上订票, 怎么买. Oversized-baggage seats are written
// 带大件行李存放区的座位 as on the other zh-cn shinkansen pages. The English page has no Klook button (Klook is a
// table row only), so none is added here.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/how-to-book-shinkansen-tickets-online";
const CHECKED = dateLabel(INBOUND_CHECKED, LOCALE);
const LAST_CHECKED = dateLabel("2026-12-17", LOCALE);
const SMARTEX_PDF = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const SMARTEX_PDF_NR = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_non_reserved.pdf";
const SMARTEX_BAGGAGE = "https://smart-ex.jp/en/entraining/oversized-baggage/";
const JRC_BAGGAGE = "https://global.jr-central.co.jp/en/info/oversized-baggage/";
const JRC_GOLDEN = "https://global.jr-central.co.jp/en/goldenroute/shinkansen/";
const JRW_OVERVIEW = "https://www.westjr.co.jp/global/en/ticket/overview/";
const JRW_RECEIVE = "https://www.westjr.co.jp/global/en/howto/train-reservation/receive/";
const JRK_SERVICE = "https://www.jrkyushu.co.jp/english/train_reservation/service/";
const JRE_GUIDE = "https://www.jreast.co.jp/en/multi/ticket/guide.html";
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);

const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const seg = (id: string) => {
  const s = fares.segments.find((x) => x.id === id);
  if (!s) throw new Error(`jr-fares.json: missing segment ${id}`);
  return s;
};
const hm = (m: number) => `${Math.floor(m / 60)} 小时 ${String(m % 60).padStart(2, "0")} 分`;
/** Simplified Chinese names for the three jr-fares.json rows the English table prints (same trains). */
const NAMES: Record<string, { route: string; train: string }> = {
  "tokyo-kyoto": { route: "东京 → 京都", train: "东海道新干线（希望号）" },
  "tokyo-shin-osaka": { route: "东京 → 新大阪", train: "东海道新干线（光号）" },
  "tokyo-hiroshima": { route: "东京 → 广岛", train: "光号＋樱花号（在新大阪换乘）" },
};
const TOKYO_KYOTO = seg("tokyo-kyoto");
const FARE_ROWS = [TOKYO_KYOTO, seg("tokyo-shin-osaka"), seg("tokyo-hiroshima")];
const TK = yen(TOKYO_KYOTO.fareYen);

const TITLE = "新干线订票 2026：网上订票 6 种方式、票价与车票怎么买";
const DESC = `新干线车票怎么买？乘车 1 个月前日本时间 10:00 开放网上订票，东京到京都指定席 ${TK}。比较 smartEX、JR 东日本、JR 西日本、JR 九州与 Japan Bullet Train。`;

const faq: FaqItem[] = [
  {
    q: "到日本之前可以网上订新干线车票吗？",
    a: `可以。smartEX（东海道、山阳、九州新干线）、JR-EAST Train Reservation、JR-WEST ONLINE TRAIN RESERVATION 和 JR-KYUSHU Train Reservation 都有英文界面，可以用境外信用卡付款，乘车 1 个月前日本时间 10:00 开始售票。官方代理 Japan Bullet Train 最早提前 5 个月受理申请，在开售当天代为订座。${LAST_CHECKED}确认。`,
  },
  {
    q: "新干线车票多少钱？",
    a: `东京到京都乘坐希望号，普通车厢指定席在平常期成人单程 ${TK}，自由席 ¥13,320（smartEX 票价表，2025 年 4 月 1 日起）。东京到新大阪乘坐光号 ${yen(seg("tokyo-shin-osaka").fareYen)}，东京到广岛 ${yen(seg("tokyo-hiroshima").fareYen)}。JR 官方网站不收预订手续费。`,
  },
  {
    q: "Japan Bullet Train 靠谱吗？",
    a: `它由 Inbound Platform Corp. 运营，自称是与 JR 东日本、JR 东海、JR 西日本、JR 九州直接签约的新干线官方售票代理，通过 JR 自己的系统订座。它不属于 JR，所以在 JR 票价之外，每人每段单程另收 ${JBT_FEE} 的出票手续费。如果订不到座位，全额退款。`,
  },
  {
    q: "带大行李箱坐新干线需要预约座位吗？",
    a: "需要。在东海道、山阳、九州新干线上，行李三边之和为 161–250 厘米时，请预约带大件行李存放区的座位（不另收费）。没有预约要在车上支付 ¥1,000 行李费，超过 250 厘米的行李不能带上车。在 smartEX 上，这种座位只能在 1 个月前的开售当天预约。",
  },
  {
    q: "通过 Japan Bullet Train 买的新干线车票可以取消吗？",
    a: "二维码发出前取消免费。之后，东海道、山阳、九州的订单可在发车前 1 小时取消，纸质车票线路可在 2 天前取消，需支付车票金额与出票手续费的 20%；座位选项费用和境外支付手续费不退。",
  },
];

const related: RelatedItem[] = [
  { href: "/zh-cn/guides/transport/smartex-guide", title: "smartEX 新干线订票教程 2026：注册与境外信用卡付款" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新干线行李规定 2026：160–250 厘米需要预约座位（英文）" },
  { href: "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "东京到京都 新干线 订票 2026：¥13,970 票价与购票时间" },
  { href: "/guides/transport/shinkansen-guide", title: "新干线攻略 2026：车票、周游券与第一次乘坐须知（英文）" },
  { href: "/zh-cn/guides/transport/tokyo-to-kyoto", title: "东京到京都新干线 2026：票价、车程时间与最便宜的方式" },
  { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线要多久？2小时27分、票价14,720日元" },
  { href: "/zh-cn/guides/transport/jr-pass-guide", title: "JR Pass 全国版 攻略 2026：10 月新价格、购买兑换与是否划算" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnHowToBookShinkansenOnlinePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="新干线订票"
      h1={<>新干线订票 2026：<br />网上订票 6 种方式，车票怎么买</>}
      subtitle="6 种网上订票方式、车票价格、指定席与自由席的区别，以及大行李箱的规定，出发前就能买好车票。"
      badges={[`${LAST_CHECKED}确认`, "JR 票价来自 smartEX", "规定来自 JR 官方网站"]}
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
              <p className={styles.verdictStatLabel}>座位开售</p>
              <p className={styles.verdictStatValue}>提前 1 个月，日本时间 10:00</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>东京 → 京都</p>
              <p className={styles.verdictStatValue}>指定席 {TK}</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>用英文最简单</p>
              <p className={styles.verdictStatValue}>代理，+{JBT_FEE}</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>新干线车票</strong>在乘车日 1 个月前的日本时间 10:00 开始网上销售，在 JR 自己的 smartEX 上，东京到京都的希望号
            指定席单程 {TK}（成人、平常期）。到日本之前，你可以在 4 个 JR 网站用英文购票，不收预订手续费：smartEX、JR-EAST Train
            Reservation、JR-WEST ONLINE TRAIN RESERVATION 和 JR-KYUSHU Train Reservation；也可以通过官方代理{" "}
            <strong>Japan Bullet Train</strong>购买，它最早提前 5 个月受理申请，每人每段单程另加 {JBT_FEE}。{LAST_CHECKED}确认。
          </p>
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>比较</span>
        <h2 className={styles.sectionTitle}>新干线车票在哪里网上订票？</h2>
        <p className={styles.bodyText}>
          <strong>想按 JR 票价购买、不付手续费，就在各 JR 公司的官方网站购票；想用英文一次下单，就通过代理购买。</strong>每个 JR
          网站只卖自己的线路，所以东京 → 京都 → 金泽的行程可能要用到两个网站；代理通过同样的 JR 系统订座，并为此收费。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["方式", "线路", "英文", "到日本前能买吗？", "票价以外的费用", "取票方式"]}
          verdict={[
            "东海道、山阳、九州用 smartEX；想用英文一次下单用 Japan Bullet Train",
            "每个 JR 网站只卖自己的区域",
            "6 种都有",
            "6 种都可以",
            "JR 网站 ¥0",
            "东海道、山阳、九州在检票口扫二维码；其他线路取纸质车票",
          ]}
          rows={[
            ["smartEX（JR 东海、西日本、九州）", "东海道、山阳、九州新干线", "有（部分国家可用 App，网站所有国家都能用）", "可以：免费注册、境外信用卡，最早提前 1 年预先申请", "无", "在检票口扫二维码；纸质车票领取到 2027 年 3 月 31 日为止"],
            ["JR-EAST Train Reservation", "JR 东日本的新干线和特急列车", "有", "可以：在日本国内和海外都能购票", "无", "在带护照读取器的指定席自动售票机或旅游服务中心（Travel Service Center）取票"],
            ["JR-WEST ONLINE TRAIN RESERVATION", "JR 西日本列车，包括山阳和北陆新干线", "有", "可以：信用卡付款", "无", "在 JR 西日本、四国、九州的车站和指定的 JR 东海、东日本车站取票；需带上付款用的信用卡"],
            ["JR-KYUSHU Train Reservation", "九州、西九州、山阳、东海道新干线；JR 九州、JR 西日本特急列车", "有", "可以：日本时间 05:30–23:00 可预订，只有普通票价", "无", "在 JR 九州（或 JR 西日本）车站凭信用卡和预订号码取票"],
            ["Japan Bullet Train（代理）", "JR 东日本、东海、西日本、九州的新干线和特急列车", "8 种语言", "可以：最早提前 5 个月申请", `每人每段单程 ${JBT_FEE}`, "在检票口扫二维码（东海道、山阳、九州）或换取纸质车票"],
            [<KlookLink key="klook" href={KLOOK_URL} target="_blank" rel={KLOOK_REL} style={linkStyle}>{"Klook（代理）"}</KlookLink>, "日本铁路页面上的新干线车票", "有", "可以", "结账时显示服务费", "以商品页面说明为准"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{LAST_CHECKED}。来源：{ext(JRC_GOLDEN, "JR 东海 东海道新干线指南")}（smartEX）；{" "}
          {ext(JRE_GUIDE, "JR 东日本 购票指南")}；{ext(JRW_OVERVIEW, "JR-WEST ONLINE TRAIN RESERVATION")}{" "}
          与{ext(JRW_RECEIVE, "取票方式")}；{ext(JRK_SERVICE, "JR-KYUSHU Train Reservation")}；{" "}
          {ext(jbtSources.terms, "Japan Bullet Train 条款第 2 条")}与{ext(jbtSources.faq, "FAQ")}。
        </p>

        <InboundCta
          placement="a48-jbt-online-top"
          href={jbtUrls.home}
          label="在 Japan Bullet Train 搜索新干线车票 →"
          heading="用英文购票，收到二维码"
          more={[
            { href: jbtUrls.tokyoKyoto, label: "东京 → 京都" },
            { href: jbtUrls.tokyoOsaka, label: "东京 → 大阪" },
            { href: jbtUrls.booking, label: "购票流程" },
          ]}
        >
          一个订单最多可以包含 4 趟跨 JR 公司的换乘列车，不需要铁路会员账号。可用 Visa、Mastercard、AmEx、JCB、Diners、Apple
          Pay、Google Pay、支付宝（Alipay）或微信支付（WeChat Pay）付款；订不到座位则全额退款。客服时间为日本时间 8:00–23:00。
        </InboundCta>

        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
          想自己在东海道新干线购票？注册、信用卡验证和二维码乘车方法请看{" "}
          <Link href="/zh-cn/guides/transport/smartex-guide" style={linkStyle}>smartEX 新干线订票教程</Link>。只坐东京 → 京都的话，
          列车、座位和能看到富士山的一侧请看{" "}
          <Link href="/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking" style={linkStyle}>东京到京都新干线订票</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>票价</span>
        <h2 className={styles.sectionTitle}>新干线车票多少钱？</h2>
        <p className={styles.bodyText}>
          <strong>东京到京都的希望号指定席 {TK}</strong>（单程、成人、平常期），在任何 JR 网站购买都是同样的 JR 票价。6–11 岁儿童
          大约半价。票价由两部分组成：乘车券（基本票价）加上指定席或自由席的新干线特急券，所以领取纸质车票时会打印出两张
          （{ext(JRE_GUIDE, "JR 东日本 购票指南")}）。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["区间（单程）", "列车", "普通车厢指定席", "车程"]}
          verdict={[NAMES["tokyo-kyoto"].route, NAMES["tokyo-kyoto"].train, TK, hm(TOKYO_KYOTO.minutes)]}
          rows={FARE_ROWS.map((s) => [NAMES[s.id].route, NAMES[s.id].train, yen(s.fareYen), hm(s.minutes)])}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{LAST_CHECKED}。平常期成人票价；来源：{ext(SMARTEX_PDF, "smartEX 指定席票价表")}（2025 年 4 月 1 日起）。
          旺季的列车稍贵，淡季的列车稍便宜。
        </p>
        <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
          同样的票价，由代理用英文代为购买：{" "}
          <InboundLink href={jbtUrls.tokyoKyoto}>在 Japan Bullet Train 购买东京 → 京都（票价＋手续费 {JBT_FEE}）→</InboundLink>
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>座位</span>
        <h2 className={styles.sectionTitle}>选指定席还是自由席？</h2>
        <p className={styles.bodyText}>
          <strong>旺季出行或带大行李箱，请买指定席；东京 → 京都的自由席便宜 ¥650，但可能要站着。</strong>自由席先到先坐，而且只有
          少数几节车厢是自由席。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["", "指定席", "自由席"]}
          verdict={["东京 → 京都票价", `${TK}（希望号）、¥13,650（光号）`, "¥13,320"]}
          rows={[
            ["车厢", "预订的座位", "希望号 1–2 号车厢；光号 1–5 号车厢；回声号 1–6 号与 13–16 号车厢"],
            ["能提前网上购买吗？", "可以，提前 1 个月起", "只买车票，不指定座位"],
            ["带大件行李存放区的座位", "有，需预约", "没有"],
            ["错过列车时", "当天较晚班次的自由席车厢", "当天任何较晚的班次"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{LAST_CHECKED}。来源：{ext(SMARTEX_PDF, "smartEX 指定席")}与{" "}
          {ext(SMARTEX_PDF_NR, "自由席票价表")}（2025 年 4 月 1 日起）；{" "}
          {ext(JRC_GOLDEN, "JR 东海 东海道新干线指南")}（车厢号码、错过列车）。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>行李</span>
        <h2 className={styles.sectionTitle}>大件行李需要预约存放空间吗？</h2>
        <p className={styles.bodyText}>
          <strong>需要。在东海道、山阳、九州新干线上，三边之和超过 160 厘米的行李都要预约。</strong>请预约带大件行李存放区的座位，
          不另收费；没有预约则要在车上支付 ¥1,000。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["行李尺寸（长＋宽＋高）", "怎么做", "费用"]}
          verdict={["161–250 厘米", "预约带大件行李存放区的座位", "不另收费（未预约 ¥1,000）"]}
          rows={[
            ["160 厘米以下", "放在头顶行李架、脚边或车厢连接处的行李存放区", "免费，无需预约"],
            ["161–250 厘米", "带大件行李存放区的座位（部分车厢的最后一排）", "与指定席相同"],
            ["超过 250 厘米", "不能带上车", "—"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{LAST_CHECKED}。来源：{ext(JRC_BAGGAGE, "JR 东海 大件行李规定")}；{" "}
          {ext(SMARTEX_BAGGAGE, "smartEX 携带行李乘车")}。
        </p>
        <p className={styles.bodyText}>
          这种座位数量少，在 smartEX 上开售前不能预先申请，请在 1 个月前的日本时间 10:00 预约。Japan Bullet Train 另售大件行李存放
          空间选项，每人 {JBT_OPTION_BAGGAGE}（未能订到则退款）。座位分布和各车厢信息请看{" "}
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>新干线大件行李座位预约（英文）</Link>。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR 官方</span>
        <h2 className={styles.sectionTitle}>JR 官方网站比代理便宜吗？</h2>
        <p className={styles.bodyText}>
          <strong>是的，JR 网站只收 JR 票价，没有其他费用。</strong>smartEX 上东京到京都的希望号指定席是 {TK}，光号 ¥13,650。
          Japan Bullet Train 自己的东京–京都页面显示 {JBT_TOKYO_KYOTO_FROM} 起（{CHECKED}确认），比 smartEX 的希望号票价多约
          ¥2,580；其条款写明出票手续费为每人每段单程 {JBT_FEE}，金额取决于你购票时使用的网站语言。两人往返，这笔手续费要付四次。
        </p>
        <p className={styles.bodyText}>
          使用 JR 网站需要：在每个网站分别注册账号、在开售时间自己购票，并弄清楚哪一段由哪家公司销售。如果这些都没问题，就直接向
          JR 购票。主要线路的票价和列车请看{" "}
          <Link href="/guides/transport/shinkansen-guide" hrefLang="en" style={linkStyle}>新干线攻略（英文）</Link>。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>代理</span>
        <h2 className={styles.sectionTitle}>付了 Japan Bullet Train 的手续费能得到什么服务？</h2>
        <p className={styles.bodyText}>
          <strong>座位开售时，由工作人员用你的语言代为订座。</strong>你最早提前 5 个月提交申请；代理在乘车 1 个月前那天的日本时间
          10:00 开始安排，订到座位后通过电子邮件发送二维码（开始安排后 24 小时内，通常更快）。如果列车满座，会联系你改期或全额退款。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["项目", "Japan Bullet Train", "来源"]}
          rows={[
            ["出票手续费", `每人每段单程 ${JBT_FEE}（含税）`, "条款第 2 条"],
            ["座位选项", `靠窗或靠过道 ${JBT_OPTION_WINDOW}；富士山一侧 ${JBT_OPTION_FUJI}；大件行李存放空间 ${JBT_OPTION_BAGGAGE}（每人；未能订到则退款）`, "条款第 2 条"],
            ["境外支付手续费", "另外收取，金额未公开", "条款第 2 条"],
            ["购票时间", "最早提前 5 个月申请；1 个月前日本时间 10:00 起安排", "FAQ"],
            ["当天列车", "日本时间 00:00–21:00 受理，视座位情况而定", "FAQ"],
            ["一个订单", "最多 4 趟换乘列车；不需要铁路会员账号；8 种语言", "首页"],
            ["取消", "二维码发出前免费；之后收取车票与手续费的 20%；选项费用不退", "FAQ、条款"],
            ["JR Pass", "不销售，只卖按区间购买的车票", "FAQ"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}（手续费于{LAST_CHECKED}再次确认）。{ext(jbtSources.terms, "条款")}、{" "}
          {ext(jbtSources.faq, "FAQ")}、{ext(jbtSources.cancellation, "取消规定")}。
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <InboundLink href={jbtUrls.booking}>查看 Japan Bullet Train 的购票流程 →</InboundLink>
        </div>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>时间</span>
        <h2 className={styles.sectionTitle}>新干线车票什么时候买？</h2>
        <p className={styles.bodyText}>
          <strong>年末年初、黄金周、樱花季，以及带大行李箱的行程，请在 1 个月前座位开售当天购票。</strong>其他时间，东海道新干线的座位
          通常在几天前还有，Japan Bullet Train 也在日本时间 00:00–21:00 受理当天列车的订单。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>车票</span>
        <h2 className={styles.sectionTitle}>网上买的车票怎么乘车？</h2>
        <p className={styles.bodyText}>
          <strong>东海道、山阳、九州新干线在检票口扫二维码；其他线路要领取纸质车票。</strong>通过 JR-EAST Train
          Reservation、JR-WEST ONLINE TRAIN RESERVATION 或 JR-KYUSHU Train Reservation 购买的线路（以及代理在这些线路上的订单），
          上车前要在 JR 指定席自动售票机或售票处领取纸质车票，而且并不是每个车站都能取票，各网站都列出了可以取票的车站。错过指定席
          列车时，可以乘坐当天较晚班次的自由席。
        </p>
      </section>

      <InboundCta
        placement="a48-jbt-online-bottom"
        href={jbtUrls.home}
        label="在 Japan Bullet Train 购买新干线车票 →"
        heading="准备好购票了吗？"
      >
        现在提交申请，代理会在乘车 1 个月前的日本时间 10:00 起订座；订不到座位则全额退款。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
