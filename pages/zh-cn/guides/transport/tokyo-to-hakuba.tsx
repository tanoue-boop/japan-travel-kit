import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hakubaAirportShuttleBus,
  hakubaExpressBusTokyo,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  jrEastPass,
  jrPassWholeJapan,
  klookEsim,
  luggageDeliveryCards,
  naganoHakubaShuttleBus,
  shinkansenTokyoNagano,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/tokyo-to-hakuba) as of 2026-12-22 (task jtk-20261222-TR01): same
// answer, three stats, comparison table with the verdict row first, winter timetables, five question sections,
// same-day booking block, Hakuba hotels, five FAQ, related cards and banner. Every figure is the English page's
// (re-read 9 Dec 2026); nothing is added. Title term: 东京到白马 交通攻略 (Singapore / Malaysia), with 新干线 and
// 巴士. Resort and stop names follow the zh-cn Hakuba lift-ticket pages. Klook keeps aid=119070 (no spare ad id).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/tokyo-to-hakuba";
const CHECKED = dateLabel("2026-12-09", LOCALE);

const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const JRE_TIME_URL = "https://media.jreast.co.jp/articles/6416";
const JRE_LUGGAGE_URL = "https://www.jreast.co.jp/en/multi/luggage-area/";
const JRE_AZUSA_URL = "https://www.jreast.co.jp/press/2026/20261022_ho.pdf";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const ALPICO_BAGS_URL = "https://www.alpico.co.jp/traffic/caution/";
const HV_ACCESS_URL = "https://www.hakubavalley.com/en/access_en/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const SNOW_SHUTTLE_URL = "https://naganonow.com/book-nagano-snow-shuttle/";
const ALPICO_WINTER_FARE_URL =
  "https://www.alpico.co.jp/traffic/datas/files/2026/11/12/89b93bedcc9c552023565774d2c5f783fdf495ce.pdf";

const SHINKANSEN_URL = klookFor(shinkansenTokyoNagano.url, LOCALE);
const NAGANO_BUS_URL = klookFor(naganoHakubaShuttleBus.url, LOCALE);
const EXPRESS_BUS_URL = klookFor(hakubaExpressBusTokyo.url, LOCALE);
const AIRPORT_BUS_URL = klookFor(hakubaAirportShuttleBus.url, LOCALE);
const LUGGAGE_URL = klookFor(luggageDeliveryCards.hakuba.url, LOCALE);
const GORYU_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);
const RENTAL_URL = klookFor(hakubaSkiSnowboardRental.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const EAST_PASS_URL = klookFor(jrEastPass.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HOTELS_URL = klookFor(hakubaHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "长野站⇔白马接驳巴士",
    ctaLabel: "预订长野～白马巴士 →",
    url: NAGANO_BUS_URL,
    why: "新干线只到长野，到白马的最后 70 分钟要乘这班巴士；Alpico 的冬季巴士全部实行预约制。",
  },
  {
    label: "白马酒店",
    ctaLabel: "查看白马酒店 →",
    url: HOTELS_URL,
    why: "巴士停靠白马五龙、白马站和八方巴士总站；先订好住宿，才知道在哪一站下车。",
  },
  {
    label: "白马接驳巴士（成田、羽田和东京）",
    ctaLabel: "查看机场巴士 →",
    url: AIRPORT_BUS_URL,
    why: "如果到达日本当天就去白马，从成田或羽田直达雪场的巴士可以代替火车加巴士，滑雪板袋也能一起带。",
  },
  {
    label: "行李配送（东京酒店⇔成田、羽田）",
    ctaLabel: "查看酒店⇔机场配送 →",
    url: LUGGAGE_URL,
    why: "如果去白马前后都住在东京，城市用的行李箱可以在东京酒店和机场之间单独配送，乘新干线和接驳巴士时只带滑雪板袋。尺寸限制按每件行李计算，滑雪板袋请先对照商品页面。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: ESIM_URL,
    why: "从东京站到雪场的路上，座位、巴士预约和接驳巴士时间都要用手机确认。",
  },
];

export default function ZhCnTokyoToHakubaPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="东京到白马交通"
      title="东京到白马 交通攻略 2026-27：新干线、巴士与机场巴士比较"
      description="东京到白马 交通攻略：新干线＋Alpico 巴士 ¥11,750、最快 2 小时 50 分；新宿直达巴士 5 小时 13 分 ¥6,400 起；另比较机场巴士。"
      h1="东京到白马 交通攻略 2026-27：新干线、巴士与机场巴士比较"
      subtitle="冬季从东京和机场前往白马山谷的所有方式，附运营方公布的时间和票价、各雪场的下车站，以及每种交通能否携带滑雪板。"
      badges={["JR 东日本与 Alpico 官方票价", "冬季时刻表", "滑雪板托运规定"]}
      updated={updated}
      quickEsim
      answer={
        <p className={styles.bodyText}>
          <strong>东京到白马</strong>最快的方式是<strong>乘北陆新干线到长野站</strong>，再换乘<strong>Alpico 特急巴士</strong>：最快 2 小时 50 分，单程 ¥11,750（指定席 ¥8,250＋巴士 ¥3,500），巴士从 12 月 12 日起实行预约制。最便宜的是<strong>从新宿高速巴士总站（Busta Shinjuku）出发的直达巴士</strong>：不用换乘，5 小时 13 分，周一至周四 ¥6,400（旺季 ¥7,800）。从机场出发的话，<strong>Nagano Snow Shuttle</strong> 巴士羽田 → 白马 5 小时 45 分 ¥12,900（不含税），成田 → 白马 6 小时 40 分 ¥13,400（不含税）（12 月 19 日～3 月 7 日）。以上为运营方公布的信息，确认日期：{CHECKED}。
        </p>
      }
      main={{ href: SHINKANSEN_URL, label: "东京 → 长野新干线 →" }}
      stats={[
        { label: "最快", value: "新干线＋巴士，2 小时 50 分，¥11,750" },
        { label: "最便宜", value: "新宿巴士，5 小时 13 分，¥6,400 起" },
        { label: "从机场出发", value: "羽田巴士，5 小时 45 分，¥12,900＋税" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>除非预算、JR 周游券或到达当天出发另有要求，否则乘新干线到长野，再换乘 Alpico 巴士。新宿直达巴士便宜 ¥3,950～¥5,350，但要多花约 2 小时 20 分；特急 Azusa（梓号）是全程 JR 的路线；机场巴士下飞机后不用换乘。新干线和巴士需要分别购票、预约。
        </>
      }
      underMainCta={
        <>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
              长野 → 白马巴士 →
            </KlookLink>
          </div>
          <WinterSkiSameDayCards page="hakuba" />
          <KlookTripPrep
            headingLevel={3}
            label="同一天一起预订"
            heading="订座位的同一天，一起订好这些"
            intro="新干线只到长野，不到白马。巴士、巴士送你到的住宿、不想一路拖着的行李箱，以及确认这些所需的手机流量，趁订火车票时一起安排好。"
            items={tripPrep}
          />
        </>
      }
      sections={[
        {
          label: "比较",
          title: "东京到白马怎么去？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>乘新干线到长野，再换乘 Alpico 巴士；如果更看重预算、持有 JR 周游券，或到达当天出发，可以选择其他方式。</strong>{" "}
              新宿直达巴士便宜 ¥3,950～¥5,350，但慢约 2 小时 20 分；特急 Azusa（梓号）是全程 JR 的路线；机场巴士是下飞机后不用换乘的方式。新干线和巴士需要分别预约。
            </p>
          ),
          table: {
            head: ["交通方式", "时间", "票价（成人单程）", "换乘", "滑雪板", "白马下车站"],
            rows: [
              [
                "结论",
                "最快 → 新干线＋巴士（2 小时 50 分）",
                "最便宜 → 新宿日间巴士（¥6,400 起）",
                "不换乘 → 新宿巴士或机场巴士",
                "所有日间交通都能免费携带滑雪板",
                "冬季去岩岳 → 只有长野巴士停靠",
              ],
              [
                "北陆新干线到长野＋Alpico 特急巴士",
                "2 小时 50 分起：约 80 分（Kagayaki 光辉号）＋直达巴士 70 分",
                "¥8,250＋¥3,500＝¥11,750（指定席，平季；到栂池巴士 ¥3,800）",
                "1 次（长野站东口巴士站）。火车和巴士是分开的车票",
                "可以。新干线：免费行李空间，先到先得。巴士：套上板袋放进行李舱",
                "白马五龙、白马站、八方巴士总站、白马岩岳山地度假村、栂池",
              ],
              [
                "新宿高速巴士总站（Busta Shinjuku）→ 白马直达高速巴士",
                "5 小时 13 分（7:35 → 八方 12:48）；夜间巴士 23:05 → 5:50",
                "周一至周四 ¥6,400，周五和节假日前一天 ¥6,800，周末 ¥7,200，旺季 ¥7,800；网上浮动票价 ¥6,600 起；夜间巴士＋¥2,000",
                "无",
                "日间巴士：可以，套上板袋放进行李舱。夜间巴士：不能托运双板和单板",
                "白马五龙、白马町、Snow Peak Land Station、八方巴士总站。冬季不停岩岳和栂池",
              ],
              [
                "特急 Azusa（梓号）＋JR 大糸线",
                "3 小时 40 分起；冬季 70 天有 Azusa 83 号 新宿 10:02 → 白马 14:10",
                "按日期在 Eki-net 查询（JR 东日本没有公布新宿～白马票价）；JR Pass 和 JR EAST PASS 可以乘坐",
                "Azusa 83 号不用换乘；其他班次在大糸线换乘 1 次",
                "可以，按 JR 东日本行李规定：免费空间，先到先得",
                "白马站；到八方尾根再乘公共巴士 5 分钟",
              ],
              [
                "羽田、成田出发的机场巴士（Nagano Snow Shuttle）",
                "羽田 10:15 → 16:00（5 小时 45 分）；成田 9:30 → 16:10（6 小时 40 分）",
                "羽田 ¥12,900，成田 ¥13,400，均不含税（运营方页面）",
                "无",
                "可以：每人可带滑雪装备和 1 件行李（Klook 商品信息）",
                "预订时选择的白马山谷下车地点",
              ],
            ],
            note: (
              <>
                确认日期：{CHECKED}。资料来源：{src(EKI_PRICE_URL, "JR 东日本，新干线 eTicket 票价（北陆）")}（东京～长野指定席 ¥8,250，平季，2026 年 3 月 14 日起购票）；{" "}
                {src(JRE_TIME_URL, "JR 东日本，东京到长野")}（Kagayaki 约 80 分）；{src(ALPICO_NAGANO_URL, "Alpico，长野～白马")}和{" "}
                {src(ALPICO_WINTER_FARE_URL, "冬季票价表")}（五龙、白马站、八方、白马岩岳山地度假村 ¥3,500；栂池 ¥3,800）；{" "}
                {src(ALPICO_SHINJUKU_URL, "Alpico，新宿～白马")}（冬季停靠站和票价）；{src(JRE_AZUSA_URL, "JR 东日本，冬季加开列车")}（Azusa 83 号）；{" "}
                {src(HV_ACCESS_URL, "白马山谷，交通信息")}（2 小时 50 分和 3 小时 40 分）；{src(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle，时刻和票价")}；{" "}
                {src(JRE_LUGGAGE_URL, "JR 东日本，大件行李")}；{src(ALPICO_BAGS_URL, "Alpico，行李和滑雪板")}。各雪场缆车票见{" "}
                <Link href="/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket" style={{ color: "var(--text-muted)" }}>五龙缆车票</Link>、{" "}
                <Link href="/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket" style={{ color: "var(--text-muted)" }}>八方尾根缆车票</Link>、{" "}
                <Link href="/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket" style={{ color: "var(--text-muted)" }}>岩岳缆车票</Link>。
              </>
            ),
          },
          afterTable: (
            <>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
                冬季时刻表（12 月至 3 月）
              </h3>
              <ul className={styles.bodyText}>
                <li>新宿～白马巴士：冬季时刻表 2026 年 12 月 5 日～2027 年 3 月 31 日；旺季票价（¥7,800）适用于 12 月 25 日～1 月 3 日、2 月 11～14 日、2 月 20～23 日。</li>
                <li>长野～白马巴士：2026 年 12 月 12 日～2027 年 3 月 26 日，所有班次实行预约制，两个月前 4:00 开始预约；车上没有厕所。</li>
                <li>直达白马的 Azusa 83 号：12 月 19～27 日和 30～31 日、1 月 1 日和 4～31 日、2 月 1～28 日。</li>
                <li>机场出发的 Nagano Snow Shuttle：12 月 19 日～3 月 7 日（部分班次从 12 月 26 日或 1 月 9 日起）。</li>
              </ul>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                <strong>先订最容易售罄的部分：</strong>巴士座位、到达当天的机场巴士，然后是缆车票和滑雪装备租赁，以及查看巴士 App 和接驳时间所需的手机流量。
              </p>
            </>
          ),
          ctas: [
            { href: EXPRESS_BUS_URL, label: "东京 → 白马高速巴士 →" },
            { href: NAGANO_BUS_URL, label: "长野 → 白马巴士 →" },
            { href: AIRPORT_BUS_URL, label: "成田、羽田 → 白马接驳巴士 →" },
            { href: LUGGAGE_URL, label: "把城市用行李箱寄到机场 →" },
            { href: GORYU_URL, label: "五龙与白马 47 缆车票＋装备租赁 →" },
            { href: RENTAL_URL, label: "白马滑雪装备租赁 →" },
            { href: ESIM_URL, label: "日本 eSIM →" },
          ],
        },
        {
          label: "直达巴士",
          title: "东京到白马有直达巴士吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>有，从新宿高速巴士总站（Busta Shinjuku）出发，5 小时 13 分。</strong>Alpico 和京王的高速巴士冬季（2026 年 12 月 5 日至 2027 年 3 月 31 日）每天最多 6 班，停靠白马五龙、白马町、Snow Peak Land Station 和八方巴士总站；7:35 的班次 12:48 到达八方。冬季固定票价为周一至周四 ¥6,400，周五和节假日前一天 ¥6,800，周末 ¥7,200，旺季（12 月 25 日～1 月 3 日、2 月 11～14 日、2 月 20～23 日）¥7,800；网上购票则是 ¥6,600 起的浮动票价。23:05 的夜间巴士（5:50 到达八方）贵 ¥2,000，并且<strong>不能托运双板和单板</strong>，Alpico 建议提前寄送。座位提前一个月开放，网上从 4:00 开始。冬季巴士不开到白马岩岳和栂池（这两站只在春季至秋季的时刻表上）；冬季要去{" "}
                <Link href="/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>白马岩岳</Link>，长野巴士停靠白马岩岳山地度假村；从八方出发的山谷接驳巴士见{" "}
                <Link href="/zh-cn/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>白马住宿区域</Link>。
              </p>
              <p className={styles.bodyText} style={note}>
                确认日期：{CHECKED}。{src(ALPICO_SHINJUKU_URL, "Alpico，新宿～白马高速巴士")}、{src(ALPICO_BAGS_URL, "Alpico，双板和单板")}。
              </p>
            </>
          ),
          ctas: [{ href: EXPRESS_BUS_URL, label: "东京、横滨 → 白马高速巴士 →" }],
        },
        {
          label: "铁路周游券",
          title: "可以乘新干线到白马吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>只能到长野。</strong>白马没有新干线车站：北陆新干线从东京到长野约 80 分钟（指定席 ¥8,250），最后 70 分钟乘 Alpico 巴士（¥3,500）。进入白马山谷的 JR 线路（大糸线）从松本出发，而不是长野，所以下了新干线要换乘巴士。
              </p>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
                JR Pass 可以用到白马吗？
              </h3>
              <p className={styles.bodyText}>
                <strong>火车可以，巴士不行。</strong>JAPAN RAIL PASS 和{" "}
                <Link href="/zh-cn/guides/transport/jr-east-pass" style={linkStyle}>JR EAST PASS</Link>（连续 5 天 ¥35,000）都可以乘北陆新干线到长野，以及 Azusa 和 JR 大糸线一直到白马站，从白马站乘公共巴士 5 分钟到八方尾根。两种周游券都不能乘长野出发的 Alpico 巴士（¥3,500）和新宿高速巴士。东京～长野往返用 eTicket 是 ¥16,500，只为这一趟往返买周游券并不划算；同一期间如果还要去{" "}
                <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野泽温泉（英文）</Link>、GALA 汤泽或东北，周游券才划算。持有周游券时，全程 JR 的 Azusa 路线可以省下巴士票价；没有周游券时，新干线加巴士更快。
              </p>
              <p className={styles.bodyText} style={note}>
                确认日期：{CHECKED}。{src(EKI_PRICE_URL, "JR 东日本 eTicket 票价")}；{src(HAPPO_TRAIN_URL, "八方尾根，乘火车前往")}；JR EAST PASS 价格于同一天在{" "}
                <Link href="/zh-cn/guides/transport/jr-east-pass" style={{ color: "var(--text-muted)" }}>JR 东日本铁路周游券攻略</Link>中重新确认。
              </p>
            </>
          ),
          ctas: [
            { href: EAST_PASS_URL, label: "JR EAST PASS（5 天或 10 天）→" },
            { href: JR_PASS_URL, label: "JAPAN RAIL PASS →" },
          ],
        },
        {
          label: "从机场出发",
          title: "成田或羽田机场到白马怎么去？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>乘不用换乘的机场巴士，或经东京站乘火车。</strong>Nagano Snow Shuttle 羽田 10:15 → 白马山谷 16:00，¥12,900（不含税）（12 月 19 日～3 月 7 日；12 月 26 日起加开 7:45 和 8:00，1 月 9 日起加开 21:15），成田 9:30 → 16:10，¥13,400（不含税）。运营方表示车程约 5.5～6.5 小时，途中停车休息，车上没有厕所，并请乘客在落地和发车之间预留 60～85 分钟。乘火车的话，八方尾根官方给出的成田路线是乘成田特快（N&apos;EX）到东京（约 1 小时），再乘新干线到长野、换乘特急巴士；从羽田则要先乘单轨电车到滨松町（15 分钟），再乘 JR 到东京（5 分钟），到达当天要带着滑雪板袋换乘两次。如果先在东京住一晚，城市用的行李箱可以寄到机场，方便回程登机（见{" "}
                <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李配送（英文）</Link>）。
              </p>
              <p className={styles.bodyText} style={note}>
                确认日期：{CHECKED}。{src(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle，成田和羽田时刻表")}；{src(HAPPO_TRAIN_URL, "八方尾根，乘火车前往")}。
              </p>
            </>
          ),
          ctas: [{ href: AIRPORT_BUS_URL, label: "成田、羽田 → 白马巴士 →" }],
        },
        {
          label: "滑雪板托运",
          title: "巴士可以带滑雪板吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>日间巴士可以，夜间巴士不行。</strong>Alpico 的公共巴士、特急巴士和日间高速巴士都可以免费把双板和单板放进行李舱，长野～白马巴士和新宿日间巴士都适用，每副双板和每块单板都必须套上板袋。夜间高速巴士（包括新宿 23:05 班次）因为行李舱空间不足，不接受双板和单板托运，Alpico 建议提前用快递寄送。新干线和 Azusa 方面，JR 东日本不接受大件行李空间的预约：先到先得，滑雪季空间有限。
              </p>
              <p className={styles.bodyText} style={note}>
                确认日期：{CHECKED}。{src(ALPICO_BAGS_URL, "Alpico，行李、双板和单板")}；{src(JRE_LUGGAGE_URL, "JR 东日本，大件行李")}。
              </p>
            </>
          ),
          ctas: [
            { href: LUGGAGE_URL, label: "行李配送（东京酒店⇔机场）→" },
            { href: RENTAL_URL, label: "改在白马租滑雪装备 →" },
          ],
        },
        {
          label: "预约",
          title: "长野～白马巴士需要预约吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>冬季需要。</strong>2026 年 12 月 12 日至 2027 年 3 月 26 日，长野和白马之间的 Alpico 巴士全部实行预约制，Alpico 提醒没有预约可能无法上车。预约在两个月前 4:00 开放，在第一站发车前 30 分钟截止；直达巴士 70 分钟，其他班次最长 2 小时 5 分，车上没有厕所。票价到白马五龙、白马站、八方巴士总站或白马岩岳山地度假村为 ¥3,500，到栂池为 ¥3,800。预订哪一站取决于住宿，见{" "}
                <Link href="/zh-cn/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>白马住宿区域</Link>；缆车票和套餐见{" "}
                <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白马滑雪行程（英文）</Link>；到达后每天怎么安排，见 5 天的{" "}
                <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>白马滑雪行程规划（英文）</Link>。GALA 汤泽、苗场等比白马离东京更近的雪场，整理在{" "}
                <Link href="/guides/attractions/best-ski-resorts-japan" hrefLang="en" style={linkStyle}>日本滑雪场推荐（英文）</Link>比较表中。
              </p>
              <p className={styles.bodyText} style={note}>
                确认日期：{CHECKED}。{src(ALPICO_NAGANO_URL, "Alpico，长野～白马")}（冬季时刻表和票价 PDF）。
              </p>
            </>
          ),
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
                  预订长野 → 白马巴士 →
                </KlookLink>
                <KlookLink href={HOTELS_URL} {...kBtn} className={styles.pickCta}>
                  白马酒店 →
                </KlookLink>
              </div>
              <HotelStayBlock city="hakuba" />
              <BookingEsimCard lead="订好去白马的火车和巴士后，到日本之前也先准备好手机流量。" />
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "到达白马后需要的东西",
        intro: "乘巴士到达白马后，还需要缆车票和滑雪装备租赁。",
        tours: [
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "白马五龙与白马 47 缆车票＋装备租赁",
            desc: "相连的白马五龙和白马 47 区域通用缆车票，加上双板或单板滑雪装备",
          }),
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "白马双板、单板滑雪装备租赁（1～7 天）",
            desc: "白马村的滑雪装备租赁套餐，按天数计价，可以提前预订，不用当天早上排队",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "白马高速巴士（东京、横滨⇔白马）",
            desc: "往返东京站（锻冶桥停车场）或横滨与白马各雪场站点的直达巴士，也可以选夜间巴士",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          白马以外的滑雪目的地见{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野泽温泉滑雪（英文）</Link>和{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>；滑雪板以外的行李见{" "}
          <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李配送（英文）</Link>；JR 周游券价格见{" "}
          <Link href="/zh-cn/guides/transport/jr-east-pass" style={linkStyle}>JR 东日本铁路周游券</Link>。
        </p>
      }
      faq={[
        {
          q: "东京到白马怎么去？",
          a: `最快的方式是乘北陆新干线从东京到长野（Kagayaki 约 80 分，指定席 ¥8,250），再从长野站东口乘 Alpico 特急巴士（直达 70 分，¥3,500，冬季实行预约制）：合计 ¥11,750，最快 2 小时 50 分。最便宜的是新宿高速巴士总站（Busta Shinjuku）出发的直达巴士，5 小时 13 分，¥6,400 起。从羽田或成田出发，Nagano Snow Shuttle 巴士直达白马，约 5 小时 45 分～6 小时 40 分，¥12,900～¥13,400（不含税）。确认日期：${CHECKED}。`,
        },
        {
          q: "东京到白马有直达巴士吗？",
          a: "有。Alpico 和京王的高速巴士从新宿高速巴士总站（Busta Shinjuku）开往白马五龙、白马町、Snow Peak Land Station 和八方巴士总站，车程 5 小时 13 分，冬季（2026 年 12 月 5 日～2027 年 3 月 31 日）每天最多 6 班。冬季票价周一至周四 ¥6,400，周五 ¥6,800，周末 ¥7,200，旺季 ¥7,800；23:05 的夜间巴士另加 ¥2,000，并且不能托运双板和单板。实行预约制，提前一个月开放预约。冬季不停靠白马岩岳和栂池。",
        },
        {
          q: "可以乘新干线到白马吗？",
          a: "不能全程乘坐。北陆新干线停靠长野（从东京约 80 分，指定席 ¥8,250）；白马没有新干线车站，最后 70 分钟要乘 Alpico 巴士（¥3,500）。JAPAN RAIL PASS 和 JR EAST PASS（5 天 ¥35,000）可以乘新干线，以及 Azusa 和大糸线到白马站，但不能乘巴士。",
        },
        {
          q: "成田或羽田机场到白马怎么去？",
          a: "乘 Nagano Snow Shuttle 巴士：羽田 10:15 → 白马 16:00，¥12,900（不含税），或成田 9:30 → 16:10，¥13,400（不含税），12 月 19 日至 3 月 7 日运行，不用换乘。乘火车则是成田特快（N'EX）到东京（约 1 小时），或从羽田乘单轨电车和 JR（约 20 分钟），再乘新干线和 Alpico 巴士。",
        },
        {
          q: "去白马的巴士可以带滑雪板吗？",
          a: "日间巴士可以，夜间巴士不行。Alpico 的公共巴士、特急巴士和日间高速巴士可以免费把双板和单板放进行李舱，但必须套上板袋；夜间高速巴士（包括新宿 23:05 班次）不接受托运，Alpico 建议提前用快递寄送。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/where-to-stay-in-hakuba", title: "白马住宿推荐 2026-27：滑雪住哪个区域、价格与接驳巴士" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "白马滑雪行程（英文）" },
        { href: "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket", title: "白马八方尾根缆车票 2026-27" },
        { href: "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白马五龙与 47 缆车票 2026-27" },
        { href: "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket", title: "白马岩岳缆车票" },
        { href: "/zh-cn/guides/transport/jr-east-pass", title: "JR 东日本铁路周游券" },
        { href: "/guides/transport/japan-luggage-delivery", title: "日本行李配送（英文）" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "野泽温泉滑雪（英文）" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "乘火车到长野，再乘巴士到雪场",
        desc: "火车定下来就预约巴士：长野出发的冬季巴士全部实行预约制。",
        label: "东京 → 长野车票 →",
      }}
    />
  );
}
