import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrKansaiHokurikuAreaPass, jrTakayamaHokurikuAreaPass } from "../../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoKanazawaDayTour,
  amanohashidateIneFullDayTour,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Simplified Chinese edition of /guides/transport/kansai-hokuriku-area-pass, as of 2026-12-12 (task
// jtk-20261212-TR03). Same answer, stats, verdict, seven sections with seven tables, CTAs, Thunderbird line,
// same-day cards, links, five FAQ, related cards and banner as the English page, in the same order. Every
// price, fare, date and source is the English page's (JR West pass and one-way pages re-read 9 Dec 2026;
// Kanazawa–Toyama from JR West's "きっぷのルール" Dec 2026 p.6; Nohi Bus Shirakawa-go fare read 8 Dec 2026);
// nothing added and no first-hand claims.
// Title term: 关西&北陆地区铁路周游券 — JR West's own Simplified Chinese pass page (westjr.co.jp/
// travel-information/sc/tickets-passes/jrwest-rail-pass/kansai_hokuriku/, read 12 Dec 2026); the train is
// 雷鸟号 with THUNDERBIRD at first mention.
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
// R01 17 Dec 2026 sync (task jtk-20261217-R01): same new answer, stats, section order (price, trains, seat
// reservations, Osaka–Kanazawa break-even with hotel blocks, 3-pass comparison, refunds), tables and four FAQ
// as the English page; JR West pass page, area map and one-way pages re-read 17 Dec 2026.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-17";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const KIPPU_RULES_P6 = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index6.html";
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const HOKURIKU_OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KANSAI_AREA_OFFICIAL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const TAKAYAMA_OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";
const NOHI_SHIRAKAWAGO = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";

const PASS_URL = klookFor(jrKansaiHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const SHIRAKAWAGO_TOUR_URL = klookFor(shirakawagoKanazawaDayTour.url, LOCALE);
const GOKAYAMA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnKansaiHokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="关西&北陆地区铁路周游券"
      title="关西&北陆地区铁路周游券价格 ¥19,000：雷鸟号与路线图"
      description="关西&北陆地区铁路周游券价格：7 天成人 ¥19,000、儿童 ¥9,500。乘雷鸟号与北陆新干线到金泽的路线图，以及什么行程才划算。"
      h1={<>关西&amp;北陆地区铁路周游券 2026 价格 ¥19,000：<br />路线图、雷鸟号与是否划算？</>}
      subtitle="JR 西日本从关西机场、大阪、京都到福井、金泽、富山的 7 天周游券：多少钱、路线图范围到哪里、什么行程比按区间分别买票便宜，以及和北陆拱型铁路周游券的区别。"
      badges={[`${CHECKED} 核实`, "¥19,000，7 天", "仅限外国游客"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            关西&amp;北陆地区铁路周游券<strong>成人 ¥19,000、儿童（6～11 岁）¥9,500</strong>，可<strong>连续使用 7 天</strong>，乘坐从关西机场、大阪、京都到福井、金泽、富山的 JR 西日本列车，包括雷鸟号（THUNDERBIRD）、<strong>敦贺–上越妙高的北陆新干线</strong>和<strong>新大阪–冈山的山阳新干线</strong>指定席。如果只是往返大阪与金泽，用 JR 西日本的 HOKURIKU One-way Ticket 共 ¥16,000；再加上往返的 HARUKA（分别买票共 ¥19,800），或加上富山（关西机场 → 京都 → 金泽 → 富山 → 大阪共 ¥21,090），周游券就更划算。
          </p>
          <p className={styles.bodyText}>
            这张周游券无法用于乘车前往东京（上越妙高以东的北陆新干线，以及包括京都 ⇄ 新大阪在内的东海道新干线都不在范围内），也不含前往白川乡的巴士。预约座位免费：售票机可预约 6 次，之后在 JR 售票窗口预约。仅限以“短期停留”身份入境的外国护照持有人使用。依据 JR 西日本周游券页面，{CHECKED} 核实（页面底部的信息日期仍为 2024 年 8 月 1 日）。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看关西&北陆地区铁路周游券 →" }}
      stats={[
        { label: "成人／儿童（6～11 岁）", value: "¥19,000／¥9,500" },
        { label: "有效期", value: "连续 7 天" },
        { label: "大阪 ⇄ 金泽往返", value: "单程票共 ¥16,000；加往返 HARUKA 共 ¥19,800" },
        { label: "不适用", value: "往东京方向的北陆新干线、东海道新干线、白川乡巴士" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>适合从关西入境、往返金泽和富山的行程。如果只是关西–金泽简单往返，JR 西日本的单程票更便宜。从东京入境、从大阪离境的话，请看下面的{" "}
          <Link href="/zh-cn/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陆拱型铁路周游券与关西&amp;北陆地区铁路周游券对比</Link>。同一周还要去广岛或博多的话，{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 西日本全地区铁路周游券（英文）</Link>
          （¥26,000，7 天）多付 ¥7,000 就能加上到博多的山阳新干线。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "关西&北陆地区铁路周游券多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人 ¥19,000、儿童 ¥9,500，连续 7 天；在 JR 西日本官网购买和通过旅行社购买价格相同。JR 西日本另有 3 种搭配各县观光周游券的套票。
            </p>
          ),
          table: {
            head: ["票种", "成人（12 岁以上）", "儿童（6～11 岁）", "天数"],
            rows: [
              ["推荐：关西&北陆地区铁路周游券", "¥19,000", "¥9,500", "连续 7 天"],
              ["周游券 + Have Fun in Fukui Pass", "¥19,800", "未列出", "连续 7 天"],
              ["周游券 + Have Fun in Ishikawa Pass（3 处设施）", "¥21,200", "未列出", "连续 7 天"],
              ["周游券 + Have Fun in Toyama Pass", "¥19,800", "未列出", "连续 7 天"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本，关西&北陆地区铁路周游券")}。Klook 上的周游券售价由平台自行设定，请选择使用日期查看价格。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 查看关西&北陆地区铁路周游券 →" }],
        },
        {
          label: "适用列车",
          title: "关西&北陆地区铁路周游券可以乘坐哪些列车？",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                可以乘坐敦贺–上越妙高的北陆新干线（福井、金泽、新高冈、富山）、新大阪–冈山的山阳新干线，以及 HARUKA、雷鸟号、KONOTORI 的指定席；东海道新干线和往东京的列车都不行。从大阪或京都先乘雷鸟号到敦贺，再在敦贺换乘新干线，两段都在周游券范围内。路线图请看{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>JR 西日本的周游券页面</a>。
              </p>
              <ThunderbirdLine locale={LOCALE} />
            </>
          ),
          table: {
            head: ["可以乘坐", "不可以乘坐"],
            rows: [
              ["推荐：大阪／京都 → 金泽 → 富山（雷鸟号 + 北陆新干线）", "所有开往东京的新干线"],
              ["北陆新干线 敦贺 ⇔ 上越妙高，指定席", "北陆新干线 上越妙高 ⇔ 东京"],
              ["山阳新干线 新大阪 ⇔ 冈山，指定席（含 NOZOMI 和 MIZUHO）", "山阳新干线 冈山 ⇔ 博多"],
              ["HARUKA、雷鸟号、KONOTORI（东方白鹳号）等特急列车，指定席", "东海道新干线，包括京都 ⇔ 新大阪（请改乘 JR 京都线）"],
              ["JR 西日本新快速、快速和普通列车", "新快速的付费“A Seat”座位（另付费）"],
              ["范围内的 SUPER HAKUTO（超级白兔号）／SUPER INABA（超级因幡号）", "上述列车的上郡 ⇔ 鸟取区间（另付票价）"],
              ["IR 石川铁道 金泽 ⇔ 津幡、爱之风富山铁道 富山 ⇔ 高冈，仅限全程乘坐", "在这两条线的中途车站下车"],
              ["HAPI-LINE 福井 越前花堂 ⇔ 福井，普通列车", "HAPI-LINE 福井这两站以外的区间"],
              ["京都丹后铁道（福知山 ⇔ 天桥立 ⇔ 丰冈、宫津 ⇔ 西舞鹤），在路线图范围内", "路线图范围以外的线路"],
              ["和歌山电铁（和歌山 ⇔ 贵志）和能登铁道（七尾 ⇔ 和仓温泉），在路线图范围内", "—"],
              ["西日本 JR 巴士范围内的普通线路", "高速巴士"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本，关西&北陆地区铁路周游券“Valid trains”“Trains below cannot be used”及路线图")}。
              </>
            ),
          },
        },
        {
          label: "预约座位",
          title: "可以预约几次座位？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              次数不限，而且免费，但售票机只能预约 6 次：第 7 次起要到 JR 售票窗口预约。请在乘车前预约；全车指定席的列车没有自由席。
            </p>
          ),
          table: {
            head: ["在哪里", "几次", "说明"],
            rows: [
              ["推荐：先用售票机，之后到 JR 售票窗口", "售票机 6 次；第 7 次起在售票窗口", "免费；乘车前预约"],
              ["售票机", "最多 6 次", "在旅行社兑换或购买的周游券不能使用售票机预约指定席"],
              ["JR 售票窗口", "不限次数", "第 7 次起只能在这里预约"],
              ["在线（JR-WEST ONLINE TRAIN RESERVATION）", "可在线预约座位", "仅限在该网站预订的周游券"],
              ["全车指定席列车", "必须预约", "这些列车没有自由席"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本，关西&北陆地区铁路周游券“Reserving a Reserved Seat Ticket”")}。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "大阪到金泽用关西&北陆地区铁路周游券划算吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              如果只是往返大阪与金泽，购买周游券并不划算：用 JR 西日本的 HOKURIKU One-way Ticket 共 ¥16,000。一周内再加上往返关西机场的 HARUKA、富山或冈山，周游券就更划算。下表各区间如果有 JR 西日本面向外国游客的单程票，就按该票价计算；这种单程票比普通票价便宜，所以这是对周游券最不利的比较。同一周还可以安排京都 ⇄ 天桥立一日游：JR 西日本的路线图把到天桥立的京都丹后铁道画在周游券范围内。
            </p>
          ),
          table: {
            head: ["行程（成人）", "按区间分别买票", "周游券", "结果"],
            rows: [
              ["推荐：大阪 → 金泽 → 大阪（HOKURIKU One-way Ticket ×2）", "¥16,000", "¥19,000", "分别买票便宜 ¥3,000"],
              ["关西机场 → 大阪 → 金泽 → 大阪 → 关西机场（+ HARUKA ¥1,900 ×2）", "¥19,800", "¥19,000", "周游券便宜 ¥800"],
              ["关西机场 → 京都 → 金泽 → 富山 → 大阪", "¥21,090", "¥19,000", "周游券便宜 ¥2,090"],
              ["关西机场 → 京都，HARUKA One-way Ticket", "¥2,700", "已包含", "—"],
              ["京都 → 金泽，HOKURIKU One-way Ticket（雷鸟号 + 北陆新干线）", "¥6,500", "已包含", "—"],
              ["金泽 → 富山，北陆新干线指定席（票价 ¥990 + 特急费 ¥2,400，一般时期）", "¥3,390", "已包含", "—"],
              ["富山 → 大阪，HOKURIKU One-way Ticket", "¥8,500", "已包含", "—"],
              ["同一行程再乘 HARUKA 回关西机场（大阪 → 关西机场 ¥1,900）", "¥22,990", "¥19,000", "周游券便宜 ¥3,990"],
              ["关西机场 → 京都 → 金泽 → 京都 → 关西机场", "¥18,400", "¥19,000", "分别买票便宜 ¥600"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(HARUKA_OW, "JR 西日本，HARUKA One-way Ticket")}、
                {ext(HOKURIKU_OW, "JR 西日本，HOKURIKU One-way Ticket")}、
                {ext(KIPPU_RULES_P6, "JR 西日本《きっぷのルール》（2026 年 12 月号）北陆新干线票价")}（2026-12-09 查阅）。单程票不能在中途出站后继续使用，所以持富山–大阪的车票，不能在金泽中途出站后继续乘车。
              </>
            ),
          },
          afterTable: (
            <>
              <HotelStayBlock
                city="kanazawa"
                as="h3"
                mapArea={false}
                heading="使用周游券期间，在金泽住哪里"
                intro="乘坐雷鸟号并换乘北陆新干线后，可抵达金泽站；兼六园和东茶屋街乘巴士即可到达。"
              />
              <HotelStayBlock
                city="kyoto"
                as="h3"
                mapArea={false}
                heading="去北陆前后在京都住哪里"
                intro="京都站既有从关西机场来的 HARUKA，也有开往敦贺的雷鸟号。"
              />
            </>
          ),
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "在 Klook 查看白川乡与金泽一日游 →" },
            { href: KANAZAWA_TOUR_URL, label: "在 Klook 查看金泽一日游 →" },
          ],
        },
        {
          label: "选哪一张",
          title: "关西&北陆地区铁路周游券、北陆拱型铁路周游券和 JR Pass 怎么选？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              行程从关西出发、回到关西，就买关西&amp;北陆地区铁路周游券；只有东京是起点或终点时，才买北陆拱型铁路周游券（¥35,000），因为它多了到东京的北陆新干线；同一周还要乘东海道新干线时，选 JAPAN RAIL PASS（¥50,000）。北陆各周游券的并列对比请看{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>北陆周游券对比（英文）</Link>；经高山的路线请看{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陆地区周游券与关西&amp;北陆地区铁路周游券对比（英文）</Link>。
            </p>
          ),
          table: {
            head: ["周游券", "成人／儿童", "天数", "东京 ⇄ 金泽", "大阪 ⇄ 金泽", "适合"],
            rows: [
              ["推荐：关西&北陆地区铁路周游券", "¥19,000／¥9,500", "7", "不可以", "可以（雷鸟号 + 北陆新干线）", "关西 ⇔ 金泽、富山往返"],
              ["北陆拱型铁路周游券", "¥35,000／¥17,500", "7", "可以", "可以", "东京 ⇔ 金泽 ⇔ 大阪一路走完"],
              ["JAPAN RAIL PASS", "在线 ¥50,000／旅行社 ¥53,000", "7", "可以", "可以", "同一周也要乘东海道新干线往返东京 ⇔ 大阪"],
              ["北陆地区铁路周游券", "¥7,000／¥3,500", "4", "不可以", "不可以", "在福井、石川、富山内移动的日子（自由席）"],
              ["高山北陆地区周游券", "¥19,800／¥9,900", "5", "不可以", "可以，经高山", "从大阪或名古屋经高山和白川乡巴士前往"],
              ["WEST QR 关西地区铁路周游券", "¥2,700（1 天）～¥6,700（4 天）", "1～4", "不可以", "不可以", "在关西内移动的日子：JR 普通列车和 HARUKA，不能乘新干线"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}（关西&amp;北陆、拱型、JAPAN RAIL PASS）和 2026-12-09（其他）。来源：{ext(OFFICIAL, "JR 西日本，关西&北陆地区铁路周游券")}、
                {ext(ARCH_OFFICIAL, "JR 西日本，北陆拱型铁路周游券")}、{ext(JRP_PRICE, "JAPAN RAIL PASS 价格")}、
                {ext(HOKURIKU_OFFICIAL, "JR 西日本，北陆地区铁路周游券")}、{ext(TAKAYAMA_OFFICIAL, "高山北陆地区周游券")}、
                {ext(KANSAI_AREA_OFFICIAL, "JR 西日本，关西地区铁路周游券")}。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 查看关西&北陆地区铁路周游券 →" },
            { href: ARCH_URL, label: "在 Klook 查看北陆拱型铁路周游券 →" },
            { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
          ],
        },
        {
          label: "退票",
          title: "关西&北陆地区铁路周游券能退票吗？兑换期限是多久？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只能在使用前退票，退还售价扣除 10%（最低 ¥220）后的金额。在日本境外购买的兑换券，须在开具后 3 个月内兑换成周游券。
            </p>
          ),
          table: {
            head: ["情况", "规定"],
            rows: [
              ["推荐：使用前退票", "售价扣除 10% 手续费（每张最低 ¥220）"],
              ["在日本境外旅行社购买的兑换券（MCO／E-TICKET）", "开具后 3 个月内在日本凭护照兑换"],
              ["兑换券未兑换", "在原购买的境外旅行社退款（另收该旅行社的手续费）"],
              ["已兑换成周游券", "只能在日本兑换地点的售票窗口退票，旅行社不受理"],
              ["开始使用后或过期后", "不能退票"],
              ["列车延误或停运", "不能退票，有效期也不延长"],
              ["开始日期、天数、票种", "兑换后不能变更"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "乘车 1 个月前日本时间 10:00 开始预订；仅限信用卡，不能用虚拟卡；退票规定另行适用"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本，关西&北陆地区铁路周游券“Refunds”“Purchasing a Rail Pass”")}。
              </>
            ),
          },
        },
        {
          label: "白川乡",
          title: "用关西&北陆地区铁路周游券可以去白川乡吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              仅凭周游券无法抵达白川乡。周游券可以到金泽或富山，但前往白川乡的巴士由浓飞巴士和北铁运营，不是 JR，所以从金泽出发每趟要另付 ¥2,900；时刻表请看{" "}
              <Link href="/guides/transport/shirakawa-go-bus" hrefLang="en" style={linkStyle}>白川乡巴士攻略（英文）</Link>。
            </p>
          ),
          table: {
            head: ["前往白川乡的方式", "周游券以外的费用", "说明"],
            rows: [
              ["推荐：用关西&北陆地区铁路周游券到金泽 + 高速巴士", "单程 ¥2,900", "金泽 ⇔ 白川乡，75～85 分钟，所有班次均需预约座位"],
              ["用关西&北陆地区铁路周游券到金泽 + 导览一日游", "行程费用", "一次预订巴士、导游及村落游览"],
              ["改买高山北陆地区周游券", "周游券 ¥19,800，含巴士", "5 天，从大阪或名古屋经高山、白川乡和金泽"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}（周游券页面）和 2026-12-08（巴士票价）。来源：
                {ext(NOHI_SHIRAKAWAGO, "浓飞巴士，白川乡线")}、{ext(TAKAYAMA_OFFICIAL, "高山北陆地区周游券")}。
              </>
            ),
          },
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "在 Klook 查看白川乡与金泽一日游 →" },
            { href: GOKAYAMA_TOUR_URL, label: "金泽出发 白川乡与五箇山一日游 →" },
            { href: TAKAYAMA_PASS_URL, label: "高山北陆地区周游券（含巴士）→" },
          ],
        },
        {
          label: "购买方式",
          title: "关西&北陆地区铁路周游券怎么买？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              在 Klook 购买会拿到兑换券；请在开具后 3 个月内在日本凭护照兑换，办理兑换时才会签发周游券。
            </p>
          ),
          table: {
            head: ["购票渠道", "拿到的票券", "之后"],
            rows: [
              ["Klook 或其他日本境外的旅行社", "兑换券（MCO 或 E-TICKET）", "开具后 3 个月内，在日本的 JR 西日本兑换地点出示护照兑换"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "在 JR 西日本官网用信用卡付款的预订", "使用首日 1 个月前日本时间 10:00 开始预订。在售票机（芯片护照）或售票窗口领取"],
              ["日本国内的旅行社", "周游券", "最晚在使用首日 1 个月前销售"],
            ],
            note: <>最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本周游券页面“Purchasing a Rail Pass”")}。</>,
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 购买兑换券 →" }],
        },
        {
          label: "使用规定",
          title: "谁可以使用关西&北陆地区铁路周游券？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              仅限以“短期停留”（短期滞在）身份入境日本的外国护照持有人；日本国籍人士即使拥有海外永久居留权也不能使用。
            </p>
          ),
          table: {
            head: ["规定", "JR 西日本的说明"],
            rows: [
              ["使用资格", "以“短期停留”（短期滞在）身份入境日本的外国护照持有人。日本国籍人士不能使用，包括拥有海外永久居留权的人"],
              ["天数", "连续天数，从第一天 0:00 到最后一天 24:00（日本时间）"],
              ["预约座位", "免费，乘车前在售票机或售票窗口预约；第 7 次起只能在 JR 售票窗口预约"],
              ["幼儿", "每位周游券持有人可带 2 名 1～5 岁幼儿免费乘车，但幼儿不能占用指定席座位"],
              ["退票", "仅限使用前：售价扣除 10%（最低 ¥220）。开始使用后不能退票"],
              ["变更", "兑换券换成周游券后，不能变更开始日期、天数和票种"],
            ],
            note: <>最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本关西&北陆地区铁路周游券")}。</>,
          },
        },
      ]}
      sameDay={{
        heading: "搭配周游券预订的金泽一日游",
        intro: "从金泽出发的导览一日游，以及一个周游券也能到达的京都方向行程。",
        tours: [
          withKlookLocale(kanazawaKenrokuenHigashiChayaDayTour, LOCALE, {
            title: "金泽兼六园与东茶屋街一日游（含手鞠寿司体验）",
            desc: "拼团大巴一日游，游览兼六园、东茶屋街和近江町市场，并体验制作手鞠寿司",
          }),
          withKlookLocale(shirakawagoKanazawaDayTour, LOCALE, {
            title: "白川乡与金泽一日游（可加选新干线）",
            desc: "北陆两个重点一次预订，商品页可加选新干线区间",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "京都出发天桥立与伊根舟屋一日游",
            desc: "拼团旅游大巴一日游，游览智恩寺、乘天桥立缆车，并在伊根舟屋一带自由活动；商品页标示 07:30～18:30，伊根游览船为加购项目",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          抵达金泽后的行程请参考{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金泽 2 天行程（英文）</Link>，去山区的顺路行程请看{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山与白川乡旅行团攻略（英文）</Link>。在关西地区，{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>关西 5 天行程（英文）</Link>介绍一周如何分配给京都、大阪和长途移动；只在京都、大阪、奈良移动的日子，请看{" "}
          <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区铁路周游券</Link>攻略。从东京出发的话，请看{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>东京到金泽交通（英文）</Link>；要经北陆往返东京 ⇄ 大阪，{" "}
          <Link href="/zh-cn/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陆拱型铁路周游券</Link>（¥35,000，7 天）包含到东京的北陆新干线，以及成田、羽田机场的列车。
        </p>
      }
      faq={[
        {
          q: "关西&北陆地区铁路周游券多少钱？",
          a: `成人 ¥19,000、6～11 岁儿童 ¥9,500，连续 7 天。依据 JR 西日本周游券页面，${CHECKED} 核实。`,
        },
        {
          q: "关西&北陆地区铁路周游券可以乘坐哪些列车？",
          a: "可以乘坐敦贺–上越妙高的北陆新干线指定席（福井、金泽、富山）、新大阪–冈山的山阳新干线指定席，以及 HARUKA、雷鸟号、KONOTORI 等特急列车，还有范围内的 JR 西日本普通和快速列车。不能乘坐：上越妙高–东京的北陆新干线、东海道新干线（包括京都–新大阪）和冈山以西的山阳新干线。",
        },
        {
          q: "大阪到金泽用关西&北陆地区铁路周游券划算吗？",
          a: "只做往返不划算：两张 HOKURIKU One-way Ticket（大阪 ⇄ 金泽）共 ¥16,000，周游券是 ¥19,000。再加上往返关西机场的 HARUKA（分别买票共 ¥19,800），或加上富山（关西机场 → 京都 → 金泽 → 富山 → 大阪共 ¥21,090），周游券就更便宜。",
        },
        {
          q: "关西&北陆地区铁路周游券可以预约几次座位？",
          a: "次数不限，而且免费，但售票机只能预约 6 次；第 7 次起要到 JR 售票窗口预约。在旅行社兑换或购买的周游券不能使用售票机预约指定席。",
        },
        {
          q: "关西&北陆地区铁路周游券还是北陆拱型铁路周游券？",
          a: "从关西出发、回到关西的行程，买关西&北陆地区铁路周游券（¥19,000）。北陆拱型铁路周游券（¥35,000）多了到东京的北陆新干线，只适合东京是行程起点或终点的情况；两张都不能乘东海道新干线，需要的话要用 JAPAN RAIL PASS（在线 ¥50,000）。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/transport/hokuriku-arch-pass", title: "JR 北陆拱型铁路周游券 2026 价格 ¥35,000 是否划算" },
        { href: "/guides/transport/hokuriku-area-pass", title: "JR 北陆周游券 2026：拱型、关西&北陆、北陆地区对比（英文）" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "高山北陆地区周游券 2026：价格与白川乡巴士（英文）" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR 西日本全地区铁路周游券 2026：7 天 ¥26,000 与路线图（英文）" },
      ]}
      banner={{
        title: "从关西到金泽、富山，连续 7 天",
        desc: "出发前先购买兑换券，到日本后凭护照到 JR 西日本车站兑换。",
        label: "查看关西&北陆地区铁路周游券 →",
      }}
    />
  );
}
