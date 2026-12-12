import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { sapporoFuranoAreaPass, furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { JRH_CHECKED_ISO, JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Simplified Chinese edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task
// jtk-20261213-TR01). Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare, date
// and source is the English page's (JR Hokkaido rail-pass page 27 Nov 2026, winter re-read and regular-fare
// page 2 Dec 2026); nothing added and no first-hand claims.
// Title term: 札幌-富良野区域铁路周游券 — JR Hokkaido's own Simplified Chinese pass page
// (jrhokkaido.co.jp/global/cn/ticket/railpass/index.html, node fetch 13 Dec 2026).
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel(JRH_CHECKED_ISO, LOCALE);
const WINTER_CHECKED = dateLabel("2026-12-02", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnSapporoFuranoAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="札幌-富良野区域铁路周游券"
      title="札幌-富良野区域铁路周游券价格 ¥11,000：4 天，冬季是否划算？"
      description="JR 札幌-富良野区域铁路周游券价格：提前购买 4 天 ¥11,000（车站购买 ¥12,000），全年发售。经由旭川的札幌–富良野往返 ¥13,520。"
      h1={<>JR 札幌-富良野区域铁路周游券 2026 价格：<br />4 天 ¥11,000，冬季是否划算？</>}
      subtitle="在新千岁机场、札幌、小樽、旭川、美瑛、富良野之间乘坐 JR 北海道 4 天的周游券，并用 JR 北海道自己的票价示例说明什么行程更划算。"
      badges={[`${CHECKED} 确认`, "¥11,000，4 天", "外国护照持有人"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            札幌-富良野区域铁路周游券在入境前购买为<strong>成人 ¥11,000、儿童（6～11 岁）¥5,500</strong>，在 JR 北海道车站购买为 ¥12,000 和 ¥6,000，可<strong>连续使用 4 天</strong>。适用于新千岁机场、札幌、小樽、旭川、美瑛、富良野之间 JR 北海道特急、快速和普通列车的普通车厢指定席与自由席。不含 TOMAMU，也不能乘坐 JR 北海道巴士、札幌地铁和路面电车。
          </p>
          <p className={styles.bodyText}>
            按 JR 北海道自己的示例，经由旭川的札幌–富良野往返按普通票价计算为 ¥13,520，所以仅这一趟，¥11,000 的周游券就更便宜。周游券<strong>全年发售、全年可用</strong>，12 月到 3 月也能使用；再加上机场列车往返（单程 ¥1,230），4 天可节省 <strong>¥4,980</strong>。持有日本以外护照的旅客都可以使用。你可以在 Klook 或 JR-EAST Train Reservation 购买兑换券，再出示护照领取周游券。依据 JR 北海道周游券页面，{CHECKED} 确认。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看札幌-富良野区域铁路周游券 →" }}
      stats={[
        { label: "成人，提前购买／车站购买", value: "¥11,000／¥12,000" },
        { label: "儿童（6～11 岁）", value: "¥5,500／¥6,000" },
        { label: "有效期", value: "连续 4 天" },
        { label: "更划算的行程", value: "札幌–富良野往返一趟（¥13,520）" },
      ]}
      verdict={
        <>
          <strong>重点：</strong>只要 4 天内有一趟富良野或美瑛往返就划算，因为这一趟的票价就比周游券贵。如果行程还要去函馆或北海道东部，请改看北海道铁路周游券；如果目的地是登别和小樽，对应的是札幌-登别区域铁路周游券。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "札幌-富良野区域铁路周游券多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              入境前购买，每位成人可省 ¥1,000。提前购买价格适用于向日本以外的旅行社（例如 Klook）购买兑换券，或在 JR-EAST Train Reservation 网上购票。
            </p>
          ),
          table: {
            head: ["购买方式", "成人", "儿童（6～11 岁）", "天数"],
            rows: [
              ["入境前（旅行社或 JR-EAST Train Reservation）", "¥11,000", "¥5,500", "连续 4 天"],
              ["JR 北海道指定车站", "¥12,000", "¥6,000", "连续 4 天"],
            ],
            note: (
              <>
                JR 北海道周游券页面，{CHECKED} 确认。{ext(JRH_PASS_URL, "官方资料来源")}。Klook 以自定价格销售周游券，请选择使用日期查看价格。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "札幌-富良野区域铁路周游券是否划算？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR 北海道给出的一个比较示例就足以判断：经由旭川往返富良野，比周游券贵 ¥2,520。因此 4 天内的其他移动，例如机场列车、小樽、第二天再去美瑛，都不用另外付费。
            </p>
          ),
          table: {
            head: ["行程", "普通票价", "使用周游券"],
            rows: [["札幌 ⇔ 富良野往返（经由旭川）", "¥13,520", "¥11,000（提前购买），4 天内其他移动全部包含"]],
            note: <>JR 北海道周游券页面上的示例，{CHECKED} 确认。</>,
          },
        },
        {
          label: "冬季",
          title: "冬季札幌到富良野的车票多少钱？周游券能用吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              经由旭川的札幌–富良野往返按普通票价计算为 ¥13,520，冬季也能用周游券乘坐，因为 JR 北海道全年发售这张周游券。直达的富良野薰衣草特快（Furano Lavender Express）在 JR 北海道票价表上只在夏季运行，所以 12 月到 3 月要经由旭川前往。
            </p>
          ),
          table: {
            head: ["4 天内的行程（成人）", "普通票价", "使用周游券（提前购买）"],
            rows: [
              ["推荐：机场往返 + 札幌–富良野往返", "¥15,980", "¥11,000，节省 ¥4,980"],
              ["札幌 ⇔ 富良野往返（经由旭川）", "¥13,520", "¥11,000，节省 ¥2,520"],
              ["新千岁机场 ⇔ 札幌，快速 Airport", "单程 ¥1,230", "包含"],
              ["周游券发售期间", "—", "全年，连续 4 天"],
            ],
            note: (
              <>
                最近确认：2026-12-02。{ext(JRH_PASS_URL, "JR 北海道铁路周游券")}和{ext(JRH_FARE_URL, "JR 北海道普通票价")}。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 购买札幌-富良野区域铁路周游券 →" }],
        },
        {
          label: "适用范围",
          title: "札幌-富良野区域铁路周游券可以乘坐什么？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JR 北海道列出新千岁机场、札幌、小樽、富良野、美瑛、旭川为周游券的范围；TOMAMU 不在范围内。
            </p>
          ),
          table: {
            head: ["规定", "JR 北海道的说明"],
            rows: [
              ["使用资格", "持有日本以外护照的旅客均可使用。购买或兑换时查验护照原件，不接受在留卡或护照复印件"],
              ["天数", "从你选择的开始日起连续 4 天"],
              ["座位", "范围内特急、快速和普通列车的普通车厢指定席与自由席。JR 北海道的特急全车均为指定席，请在上车前取得座位券；车上无法指定座位"],
              ["范围外", "超出区间需另付普通票价和费用"],
              ["不适用", "JR 北海道巴士、札幌路面电车、札幌地铁"],
            ],
            note: <>JR 北海道周游券页面，{CHECKED} 确认。</>,
          },
        },
        {
          label: "购买方式",
          title: "札幌-富良野区域铁路周游券怎么买？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              共有三种方式，前两种价格较低。
            </p>
          ),
          table: {
            head: ["购买渠道", "价格", "之后"],
            rows: [
              ["JR-EAST Train Reservation（网上购票）", "提前购买价格", "在指定售票窗口出示护照领取，或在新千岁机场站、札幌站可读取护照的售票机领取"],
              ["日本以外的旅行社（例如 Klook）", "提前购买价格", "电子票或纸质兑换券，在指定售票窗口出示护照兑换"],
              ["JR 北海道指定车站", "车站价格（成人贵 ¥1,000）", "出示护照当场购买"],
            ],
            note: <>JR 北海道周游券页面，{CHECKED} 确认。</>,
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 购买兑换券 →" }],
        },
      ]}
      sameDay={{
        heading: "同一张周游券沿线可预订的行程",
        intro: "从札幌出发、前往周游券沿线富良野和美瑛、旭川、小樽的导览行程。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "札幌出发富良野、美瑛青池、四季彩之丘一日游",
            desc: "包含白金青池和四季彩之丘花田的一日游，行程内含乘坐拖拉机和薰衣草枕头手作体验",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出发旭山动物园冬季一日游",
            desc: "冬季从札幌前往旭川的动物园和美瑛山丘的一日游，预订时可选择四季彩之丘的雪地摩托体验",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "小樽运河游船 + 印章雕刻体验",
            desc: "40 分钟运河游船搭配印章雕刻体验，是小樽下午行程中在室内进行的部分",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野和美瑛行程攻略（英文）</Link>比较了用这张周游券坐火车与参加巴士一日游；
          <Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>比较火车与周游券不能乘坐的 ¥2,700 高速巴士。
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>和
          <Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>说明 4 天周游券适合安排在哪几天；
          <Link href="/zh-cn/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>小樽一日游</Link>也在周游券范围内，
          <Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千岁机场到札幌交通</Link>的机场列车（37 分钟，¥1,230）也一样。如果要去比旭川更远的地方，请看
          <Link href="/zh-cn/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道铁路周游券攻略</Link>。在富良野，
          <Link href="/guides/attractions/furano-lift-ticket" hrefLang="en" style={linkStyle}>富良野滑雪场（英文）</Link>2026 年 12 月 5 日至 2027 年 3 月 22 日的成人一日券为 ¥9,000。
        </p>
      }
      faq={[
        {
          q: "札幌-富良野区域铁路周游券多少钱？",
          a: `入境前购买为成人 ¥11,000、6～11 岁儿童 ¥5,500；在 JR 北海道车站购买为 ¥12,000 和 ¥6,000。可连续使用 4 天。JR 北海道，${CHECKED} 确认。`,
        },
        {
          q: "札幌-富良野区域铁路周游券是否划算？",
          a: "4 天内有一趟札幌–富良野往返就划算。JR 北海道列出经由旭川的往返普通票价为 ¥13,520，比 ¥11,000 的周游券贵。",
        },
        {
          q: "冬季可以用札幌-富良野区域铁路周游券吗？",
          a: `可以。JR 北海道全年发售。冬季札幌–富良野经由旭川（往返 ¥13,520），所以仅这一趟，¥11,000 的周游券就更划算。JR 北海道，${WINTER_CHECKED} 确认。`,
        },
        {
          q: "札幌-富良野区域铁路周游券可以从新千岁机场乘车吗？",
          a: "可以。JR 北海道将新千岁机场与札幌、小樽、富良野、美瑛、旭川一起列为周游券的范围。不能乘坐 JR 北海道巴士、札幌路面电车和札幌地铁。",
        },
        {
          q: "札幌-富良野区域铁路周游券可以预订座位吗？",
          a: "可以，包含普通车厢指定席。JR 北海道的特急全车均为指定席，请在上车前取得座位券。",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR 札幌-登别区域铁路周游券 2026：价格与是否划算（英文）" },
        { href: "/zh-cn/guides/transport/hokkaido-rail-pass", title: "JR 北海道铁路周游券 2026：价格与是否划算" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野和美瑛行程（英文）" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
      ]}
      banner={{
        title: "坐火车去富良野和美瑛",
        desc: "提前购买价格更低，再到机场或札幌站出示护照领取周游券。",
        label: "查看札幌-富良野区域铁路周游券 →",
      }}
    />
  );
}
