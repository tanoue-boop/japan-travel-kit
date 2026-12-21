import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { JBT_FEE, jbtSources, jbtUrls } from "../../../../lib/inbound-partners";
import { klookEsim, kyotoStayAreas, jrHarukaUrl, shinkansenTokyoKyoto } from "../../../../lib/klook-links";
import { klookFor } from "../../../../lib/klook-locale";
import jrFares from "../../../../data/jr-fares.json";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import ShinkansenWhereToBuy from "../../../../components/ShinkansenWhereToBuy";
import { InboundCta, ext, note } from "../../../../components/InboundGuide";
import { InboundGuideIntlShell, IntlFactTable } from "../../../../components/InboundGuideIntl";
import { KLOOK_REL, type FaqItem, type RelatedItem } from "../../../../components/IntlChrome";

// Mirrors /guides/transport/smartex-guide (task jtk-20261222-TR03): same sections, tables, FAQ (5),
// Japan Bullet Train buttons and Klook button in the same order; every fare, time, date and source is the
// English page's. Title term: smartEX 新干线订票教程 (with 境外信用卡, Singapore / Malaysia). The topic is
// registering and paying with a card issued outside Japan; smartEX's screens are English / Japanese only, so no
// Chinese screen is claimed, and the app countries are the English page's list. Klook on /zh-CN/, aid=119070.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/smartex-guide";
const CHECKED = dateLabel("2026-12-12", LOCALE);
const CHECKED_C01 = dateLabel("2026-12-18", LOCALE);
const SX = "https://smart-ex.jp/en";
const SX_PDF = `${SX}/product/plan/service/pdf/service_fares_reserved.pdf`;
const SX_REGISTER = `${SX}/beginner/entry/sp/`;
const SX_BEGINNER = `${SX}/beginner/`;
const SX_SERVICE = `${SX}/product/plan/service/`;
const SX_CARDS_FAQ = `${SX}/faq/category/detail/?id=449`;
const SX_WHEN_FAQ = `${SX}/faq/category/detail/?id=459`;
const SX_LINES_FAQ = `${SX}/faq/category/detail/?id=461`;
const SX_VISITOR_IC_FAQ = `${SX}/faq/category/detail/?id=484`;
const SX_QR_FAQ = `${SX}/faq/category/detail/?id=542`;
const SX_PICKUP_END = `${SX}/topics/detail/?id=897`;
const SX_HAYATOKU21 = `${SX}/product/hayatoku21/`;
const SX_JRPASS_FAQ = `${SX}/faq/category/detail/?id=462`;
const JRP_RESERVATION = "https://www.japanrailpass-reservation.net/";
const KLOOK_URL = klookFor(shinkansenTokyoKyoto.url, LOCALE);
const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

const kyotoMin = jrFares.segments.find((s) => s.id === "tokyo-kyoto")?.minutes ?? 132;
const hm = (m: number) => `${Math.floor(m / 60)} 小时 ${String(m % 60).padStart(2, "0")} 分`;

const TITLE = "smartEX 新干线订票教程 2026：注册与境外信用卡付款";
const DESC =
  "smartEX 新干线订票教程：用境外信用卡注册、订东海道、山阳、九州新干线。免年费，乘车 1 个月前日本时间 10:00 开售。";

const faq: FaqItem[] = [
  {
    q: "smartEX 有英文版吗？",
    a: "有。smartEX（smart-ex.jp/en）和 smartEX App 都有英文界面，在日本境外也能用日本境外发行的信用卡注册并订票。它只卖东海道、山阳、九州新干线，乘车日 1 个月前日本时间 10:00 开售。",
  },
  {
    q: "smartEX 可以用境外信用卡吗？",
    a: "可以。smartEX 接受 Visa、Mastercard、JCB、American Express、Diners Club 和 Discover，日本境外发行的信用卡也能用，但卡片必须支持 3-D Secure 验证，并且发卡行允许境外交易。卡面姓名要用英文字母输入，不能带连字符或句点。借记卡和预付卡可能会被发卡行拒绝。",
  },
  {
    q: "持 JR Pass 可以用 smartEX 吗？",
    a: "不可以。smartEX 不能和日本铁路通票（JR Pass）一起使用，在 smartEX 订的座位也不能当作 JR Pass 的指定席预约。持通票的旅客请在 JAPAN RAIL PASS Reservation、JR 售票处或指定席售票机预约座位。",
  },
  {
    q: "注册 smartEX 要收费吗？",
    a: `不收费。smartEX 没有年费，只需支付所订车票的费用，以日元从注册的信用卡扣款。须年满 18 岁，并且卡片要通过 3-D Secure 验证。${CHECKED_C01}在 smart-ex.jp 确认。`,
  },
  {
    q: "错过了 smartEX 订好的列车怎么办？",
    a: "如果是 smartEX 普通票价，可以在同一天乘坐同一区间较晚车次的自由席。EX Hayatoku 早鸟优惠票价只限所订的那一班列车。发车前可以免费、不限次数改签，如果知道会迟到，请先改签。",
  },
];

const related: RelatedItem[] = [
  { href: "/guides/transport/how-to-book-shinkansen-tickets-online", title: "新干线网上购票：JR 官网和 Japan Bullet Train 对比（英文）" },
  { href: "/guides/transport/shinkansen-guide", title: "新干线攻略 2026：车票、通票和第一次乘坐须知（英文）" },
  { href: "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking", title: "东京到京都 新干线 订票 2026：¥13,970 票价与购票时间" },
  { href: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen", title: "东京到大阪新干线要多久？2小时27分・票价14,720日元" },
  { href: "/guides/transport/shinkansen-seat-reservation-luggage", title: "新干线行李规定 2026：160–250 厘米须预约座位（英文）" },
  { href: "/zh-cn/guides/transport/ic-cards-japan", title: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026" },
];

const sameDayCards = [
  {
    label: "京都站周边酒店",
    ctaLabel: "在 Klook 查看京都站酒店 →",
    url: klookFor(kyotoStayAreas[0].url, LOCALE),
    kind: "酒店",
    why: "东海道新干线希望号每班都停京都站，住在车站旁边，带着行李从站台坐电梯就到。",
  },
  {
    label: "JR HARUKA 机场特急车票",
    ctaLabel: "查看 HARUKA 车票 →",
    url: klookFor(jrHarukaUrl, LOCALE),
    kind: "机场",
    why: "smartEX 不卖机场这一段。HARUKA 从关西机场开往新大阪和京都，也就是新干线出发或到达的车站。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    url: klookFor(klookEsim.url, LOCALE),
    kind: "eSIM",
    why: "smartEX 的二维码车票、改签通知和一次性密码都会发到手机上，所以到车站之前手机就要能上网。",
  },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhCnSmartexGuidePage({ updated }: { updated: PageUpdated }) {
  return (
    <InboundGuideIntlShell
      locale={LOCALE}
      route={ROUTE}
      title={TITLE}
      desc={DESC}
      crumb="smartEX 新干线订票教程"
      h1={<>smartEX 新干线订票教程 2026：<br />注册与境外信用卡付款</>}
      subtitle="游客怎样注册 JR 官方的新干线订票服务、哪些境外信用卡能用、卖哪些线路，以及怎样凭二维码或 IC 卡通过检票口。"
      badges={[`${CHECKED_C01}确认`, "规定依据 smart-ex.jp", "票价依据 smartEX 票价表"]}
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
              <p className={styles.verdictStatLabel}>会员</p>
              <p className={styles.verdictStatValue}>免费、年满 18 岁、信用卡</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>东京 → 京都希望号</p>
              <p className={styles.verdictStatValue}>指定席 ¥13,970</p>
            </div>
            <div className={styles.verdictStat}>
              <p className={styles.verdictStatLabel}>乘车</p>
              <p className={styles.verdictStatValue}>二维码或 IC 卡</p>
            </div>
          </div>
          <p className={styles.verdictText}>
            <strong>smartEX</strong>（smart-ex.jp/en 和 smartEX App）是 JR 东海、JR 西日本、JR 九州的官方网上订票服务：会员年费
            ¥0，年满 18 岁的人都可以在海外用能通过 3-D Secure 验证的 Visa、Mastercard、JCB、American Express、Diners Club 或 Discover
            卡注册。东海道、山阳、九州新干线（东京到鹿儿岛中央）的座位在乘车<strong>1 个月前日本时间 10:00</strong>开售，东京到京都的希望号指定席是{" "}
            <strong>¥13,970</strong>。它不能订东北、北陆或其他 JR 东日本线路，也不能和 JR Pass 一起使用。乘车时在新干线检票口扫描二维码车票，或者刷已注册的
            IC 卡；在售票机领取纸质车票只到 2027 年 3 月 31 日为止。
          </p>
        </div>
      </div>

      <section className={styles.bodySection}>
        <ShinkansenWhereToBuy route="general" variant="smartex" locale={LOCALE} />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>对比</span>
        <h2 className={styles.sectionTitle}>用 smartEX 还是其他方式：该怎么订？</h2>
        <p className={styles.bodyText}>
          <strong>自己订东京–大阪–广岛–福冈这条线，smartEX 最便宜；如果注册或信用卡出了问题，用英文的代订服务最省事。</strong>
          下表把 smartEX 和游客购买同一个座位时常用的另外三种购票渠道放在一起对比。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["购票渠道", "语言", "付款", "线路", "选座", "改签", "乘车方式"]}
          verdict={[
            "看价格选 smartEX，看省事选代订",
            "四种都能用英文",
            "smartEX 需要支持 3-D Secure 的卡",
            "东北、北陆只能通过代订或车站",
            "smartEX 有座位图",
            "smartEX：免费、不限次数",
            "smartEX、代订和 Klook 都用二维码",
          ]}
          rows={[
            [
              <a key="sx" href={SX_BEGINNER} target="_blank" rel="noopener noreferrer">smartEX（JR 东海、西日本、九州）</a>,
              "英文网站和 App",
              "Visa、Mastercard、JCB、AmEx、Diners、Discover；订票时以日元扣款",
              "只有东海道、山阳、九州新干线",
              "座位图，日本时间 5:30–23:30",
              "发车前免费、不限次数（3 个月内，EX Hayatoku 除外）",
              "二维码车票或已注册的 IC 卡；纸质车票领取至 2027 年 3 月 31 日",
            ],
            [
              "Japan Bullet Train（代订）",
              "8 种语言，客服日本时间 8:00–23:00",
              `信用卡、Apple Pay、Google Pay、支付宝、微信支付；JR 票价＋每人每趟单程 ${JBT_FEE} 手续费`,
              "JR 东日本、东海、西日本、九州的新干线和特急",
              "靠窗或靠过道 ¥700、富士山一侧 ¥1,000 加购选项",
              "发送二维码前可免费取消，之后收取车票和手续费的 20%",
              "在检票口扫描二维码（东海道、山阳、九州）或换成纸质车票",
            ],
            [
              "JR 售票处或售票机",
              "售票机有英文菜单",
              "在车站付现金或刷卡",
              "所有 JR 线路",
              "在售票处说明或在售票机上选",
              "发车前到售票处办理",
              "纸质车票",
            ],
            [
              "Klook 新干线电子票",
              "英文",
              "出发前在 Klook 付款",
              "东海道新干线线路商品",
              "按商品页的车厢等级",
              "按商品条款",
              "按商品说明凭二维码乘车",
            ],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_BEGINNER, "smartEX 服务要点")}、
          {ext(SX_CARDS_FAQ, "smartEX 常见问题：可用的信用卡")}、{ext(SX_SERVICE, "smartEX 服务说明（改签、退票）")}、
          {ext(SX_PICKUP_END, "smartEX 2026 年 12 月 1 日公告（取票服务 2027 年 3 月 31 日结束）")}；
          {ext(jbtSources.terms, "Japan Bullet Train 条款第 2 条")}和{ext(jbtSources.faq, "常见问题")}。
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-top"
        href={jbtUrls.home}
        label="在 Japan Bullet Train 用英文预订 →"
        heading="不想注册？交给代订服务"
        more={[
          { href: jbtUrls.tokyoKyoto, label: "东京 → 京都" },
          { href: jbtUrls.tokyoOsaka, label: "东京 → 大阪" },
          { href: jbtUrls.booking, label: "预订流程" },
        ]}
      >
        如果你的信用卡通不过 smartEX 的 3-D Secure 验证，或者还要坐东北、北陆的列车：与 JR 东日本、东海、西日本、九州签约的官方代订
        Japan Bullet Train 不需要铁路会员账号，用英文就能订座，并通过电子邮件发送二维码。JR 票价之外每人每趟单程加收 {JBT_FEE}；
        自己在 smartEX 订票就不用付这笔费用，信用卡能用的话，请改为
        <a href={SX_REGISTER} target="_blank" rel="noopener noreferrer">注册 smartEX</a>。
      </InboundCta>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>步骤</span>
        <h2 className={styles.sectionTitle}>smartEX 怎么注册、怎么订票？</h2>
        <p className={styles.bodyText}>
          <strong>一共五步，只有第一步只需做一次：用电子邮件和信用卡注册，然后查询、付款，再凭二维码乘车。</strong>
          注册需要一张信用卡，以及一个能收到 @expy.jp 域名邮件的邮箱。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["步骤", "要做什么", "注意事项"]}
          verdict={["出发前注册一次", "1 个月前日本时间 10:00 起订票", "凭二维码或 IC 卡乘车"]}
          rows={[
            ["1. 注册", "在 smart-ex.jp/en 或 smartEX App 点 Register 并输入电子邮件，再打开收到的链接", "请允许接收 @expy.jp 的邮件；App 在美国、加拿大、澳大利亚、新加坡、香港、马来西亚和泰国的应用商店上架（台湾为 Express Ride App）"],
            ["2. 绑定信用卡", "输入姓名、出生日期、密码，再输入卡号、有效期和卡面英文姓名", "必须通过 3-D Secure 验证；姓名不能带连字符或句点；迷你卡和虚拟卡部分功能无法使用"],
            ["3. 绑定 IC 卡（可选）", "输入 Suica、PASMO、ICOCA 等全国通用 IC 卡的卡号", "Welcome Suica 和 PASMO PASSPORT 可以用，但有有效期；每位会员限一张 IC 卡"],
            ["4. 订票", "选择日期、车站、车次和座位；每笔订单最多 6 人", "立即以日元扣款；在开启 iCloud 专用代理的 Safari 上，付款页面可能卡住，请改用 Chrome 或 App"],
            ["5. 乘车", "在标有 QR 的新干线检票口扫描二维码车票或刷 IC 卡，并取走座位信息单（Seat Information）", "不能加入 Apple Wallet 的话，请把二维码打印出来；座位信息单是车上的购票凭证"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_REGISTER, "smartEX 注册方法")}、
          {ext(`${SX}/entraining/qr/`, "凭二维码车票乘车")}、{ext(`${SX}/topics/detail/?id=852`, "持卡人姓名公告")}、
          {ext(`${SX}/topics/detail/?id=900`, "Safari 相关公告（2026 年 12 月 9 日）")}。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>票价</span>
        <h2 className={styles.sectionTitle}>在 smartEX 坐新干线要多少钱？</h2>
        <p className={styles.bodyText}>
          <strong>从东京出发，希望号指定席到名古屋 ¥11,100、京都 ¥13,970、新大阪 ¥14,520、广岛 ¥19,560</strong>，比车站价格便宜约
          ¥200。只坐光号、回声号或樱花号的行程还会再便宜一些。以上是成人 1 人、平常期的价格；smartEX 在旺季加 ¥200、最旺季加 ¥400，淡季减
          ¥200（从东海道线跨到山阳线的行程为两倍）。
        </p>
        <IntlFactTable
          locale={LOCALE}
          head={["从东京到", "希望号（指定席）", "只坐光号、回声号、樱花号", "普通希望号所需时间"]}
          verdict={["京都：¥13,970，预订最多的区间", "最快", "最多便宜 ¥850", `到京都 ${hm(kyotoMin)}`]}
          rows={[
            ["名古屋", "¥11,100", "¥10,890", "1 小时 35 分–1 小时 40 分"],
            ["京都", "¥13,970", "¥13,650", hm(kyotoMin)],
            ["新大阪", "¥14,520", "¥14,200", "2 小时 27 分"],
            ["广岛", "¥19,560", "¥18,710", "3 小时 47 分（直达）"],
          ]}
        />
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_PDF, "smartEX 指定席票价表（PDF，2025 年 4 月 1 日版）")}。所需时间依据本站
          <Link href="/zh-cn/guides/transport/tokyo-to-kyoto" style={linkStyle}>东京到京都</Link>、
          <Link href="/zh-cn/guides/transport/tokyo-to-osaka-shinkansen" style={linkStyle}>东京到大阪</Link>、
          <Link href="/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen" style={linkStyle}>东京到名古屋</Link>和
          <Link href="/guides/transport/tokyo-to-hiroshima-shinkansen" hrefLang="en" style={linkStyle}>东京到广岛（英文）</Link>
          页面。提前 21 天预订的{ext(SX_HAYATOKU21, "EX Hayatoku 21")}（早鸟优惠）希望号票价为东京–新大阪 ¥12,980（座位有限、不能改签、高峰日期不售）。
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={KLOOK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            smartEX 刷卡失败？查看 Klook 东京 → 京都新干线电子票 →
          </KlookLink>
        </div>
      </section>

      <KlookSameDayCards
        heading="新干线另一端也一起订好：京都酒店、HARUKA、eSIM"
        cards={sameDayCards}
        locale={LOCALE}
        footnote={
          <>
            二维码车票、改签通知和座位信息都在手机上，出发前请先看
            <Link href="/zh-cn/guides/esim/best-esim-japan">日本 eSIM 推荐</Link>。
          </>
        }
      />

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>外国游客</span>
        <h2 className={styles.sectionTitle}>外国人可以用 smartEX 吗？</h2>
        <p className={styles.bodyText}>
          <strong>可以，smartEX 本来就是让人在到达日本之前、在自己的国家先订票的服务。</strong>没有居住地或护照方面的要求：只要年满
          18 岁，有信用卡和电子邮件地址就行。网站和 App 都有英文，也可以替不是会员的同行者订票（每笔订单最多 6 人）。但东海道、山阳、九州新干线以外的线路一概不卖，也不能和
          JR Pass 一起使用。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>JR Pass</span>
        <h2 className={styles.sectionTitle}>smartEX 可以和 JR Pass 一起用吗？</h2>
        <p className={styles.bodyText}>
          <strong>不可以。smartEX 不能和 JR Pass 一起使用，在 smartEX 订的座位到日本后也不能当作通票的指定席。</strong>持 JR Pass
          的话，请在 JR 集团的 JAPAN RAIL PASS Reservation 网站、JR 售票处或指定席售票机预约新干线座位；JR 东日本的 JR-EAST Train
          Reservation 同样不受理 JR Pass 的座位预约。不确定通票对你的行程是否划算，请看
          <Link href="/zh-cn/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass 攻略</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED_C01}。资料来源：{ext(SX_JRPASS_FAQ, "smartEX 常见问题：可以用 Japan Rail Pass 吗？")}、
          {ext(JRP_RESERVATION, "JAPAN RAIL PASS Reservation")}、
          {ext("https://www.jreast.co.jp/en/multi/faq/", "JR 东日本常见问题")}。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>信用卡</span>
        <h2 className={styles.sectionTitle}>smartEX 可以用哪些信用卡？</h2>
        <p className={styles.bodyText}>
          <strong>Visa、Mastercard、JCB、American Express、Diners Club 和 Discover，不论在哪个国家发行，只要能通过 3-D Secure 验证就可以。</strong>
          注册时会出现一笔 ¥1 的预授权，但不会实际扣款。常见的失败原因多在发卡行一方：没有设置 3-D Secure、屏蔽了境外网上交易，或者因为
          smartEX 改签时可能扣款两次，发卡行拒绝借记卡或预付卡。卡被拒的话，请联系银行放行这笔交易，或者换一张卡。每次改签都会先扣新票价、再退回原票价，所以有境外交易手续费的卡可能会被收不止一次手续费。
        </p>
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_CARDS_FAQ, "smartEX 常见问题：无法绑定信用卡")}、
          {ext(`${SX}/faq/category/detail/?id=456`, "借记卡和预付卡")}。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>乘车</span>
        <h2 className={styles.sectionTitle}>smartEX 怎么乘车（IC 卡或二维码）？</h2>
        <p className={styles.bodyText}>
          <strong>在标有 QR 的新干线检票口扫描二维码车票，或者刷已绑定的 IC 卡，并收好检票口打印的座位信息单（Seat Information）。</strong>
          iPhone 可以把二维码车票加入 Apple Wallet（已安装 Mobile Suica 的不行）；其他手机 smartEX 表示检票口可能读不出屏幕，请打印出来。已经有
          Suica、PASMO 或 ICOCA 的话，用 IC 卡最简单：注册一次就行，同行者则在每笔订单里各指定一张卡（儿童订票须使用儿童 IC 卡）。Welcome
          Suica 和 PASMO PASSPORT 可以用，但购买 28 天后失效，在海外购买的卡须先在 Suica 或 PASMO 区域的检票口使用一次。售票机领取纸质车票于
          2027 年 3 月 31 日结束。IC 卡本身的介绍请看
          <Link href="/zh-cn/guides/transport/ic-cards-japan" style={linkStyle}>日本交通卡攻略</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_QR_FAQ, "smartEX 常见问题：不打印使用二维码")}、
          {ext(SX_VISITOR_IC_FAQ, "外国游客用 IC 卡")}、{ext(SX_PICKUP_END, "取票服务结束")}。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>线路</span>
        <h2 className={styles.sectionTitle}>smartEX 可以订东北或北陆新干线吗？</h2>
        <p className={styles.bodyText}>
          <strong>不可以。smartEX 只卖东京到鹿儿岛中央之间的东海道、山阳、九州新干线。</strong>东北、北海道、上越、山形、秋田和北陆新干线（东京到仙台、新潟、金泽等）要在
          JR 东日本自己的网站、车站，或者能订 JR 东日本线路的代订服务购买。往返新干线车站的普通列车也要另外付费，例如用 IC 卡。东京到金泽请看
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>东京到金泽交通（英文）</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_LINES_FAQ, "smartEX 常见问题：可乘坐区间")}。
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>代订</span>
        <h2 className={styles.sectionTitle}>smartEX 和 Japan Bullet Train 哪个更简单？</h2>
        <p className={styles.bodyText}>
          <strong>Japan Bullet Train 更简单，smartEX 更便宜。</strong>在 smartEX 要自己注册、通过信用卡的 3-D Secure 验证、自己选座，只付
          JR 票价。Japan Bullet Train 不需要铁路会员账号，也能订 JR 东日本的列车，最早 5 个月前受理申请，在 1 个月前日本时间 10:00
          代订，再通过电子邮件发送二维码，费用是每人每趟单程 {JBT_FEE}。两个人往返要付四次。包括 JR 东日本和 JR 西日本官网在内的完整对比，请看
          <Link href="/guides/transport/how-to-book-shinkansen-tickets-online" hrefLang="en" style={linkStyle}>新干线网上购票方法（英文）</Link>。
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>订票时间</span>
        <h2 className={styles.sectionTitle}>smartEX 最早可以提前多久订？</h2>
        <p className={styles.bodyText}>
          <strong>座位在乘车日 1 个月前日本时间 10:00 开售，最晚可以在发车前 4 分钟订。</strong>smartEX 也从 1 年前的 5:30
          起受理预约申请，在 1 个月前当天 8:00 之后确定车次和座位，并通过电子邮件通知结果；提交申请不等于一定有座位。座位图的开放时间为日本时间
          5:30–23:30。日本新年、黄金周和赏樱季的日期，以及带大件行李存放区的座位，请在开售第一天就订，详见
          <Link href="/guides/transport/shinkansen-seat-reservation-luggage" hrefLang="en" style={linkStyle}>新干线大件行李座位预约（英文）</Link>。
        </p>
        <p className={styles.bodyText} style={note}>
          最后确认：{CHECKED}。资料来源：{ext(SX_WHEN_FAQ, "smartEX 常见问题：何时开放订票")}、
          {ext(SX_SERVICE, "smartEX 服务说明")}。
        </p>
      </section>

      <InboundCta
        placement="n1212-jbt-smartex-bottom"
        href={jbtUrls.home}
        label="在 Japan Bullet Train 查询车次 →"
        heading="信用卡被拒，或者要坐 JR 东日本的线路？"
      >
        Japan Bullet Train 可以在一笔英文订单里预订东海道、山阳、九州、东北和北陆的列车，订不到座位时全额退款。
      </InboundCta>
    </InboundGuideIntlShell>
  );
}
