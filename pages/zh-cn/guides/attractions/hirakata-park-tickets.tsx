import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hirakataParkTicket, kyotoRailwayMuseumTicket, kidsPlazaOsakaTicket, nifrelTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hirakata-park-tickets) as of 2026-12-23
// (task jtk-20261224-TR01): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// hirakatapark.co.jp/information/calendar/ on 28 Nov 2026; nothing is added. Title terms: 枚方公园,
// 门票, 游乐园 (keihan.co.jp/travel/cn, gltjp zh-hans). Keihan's Simplified Chinese pages call the
// park 枚方游乐园 (named once in the answer), the railway 京阪电车 and the station 枚方公园车站.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hirakata-park-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.hirakatapark.co.jp/information/calendar/";
const HOURS = "https://www.hirakatapark.co.jp/information/calendar/";
const TICKET_URL = klookFor(hirakataParkTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnHirakataParkTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="枚方公园门票"
      title="枚方公园门票 2026：游乐园 Free Pass 价格与营业时间"
      description="枚方公园（枚方游乐园）门票：入园券网上 ¥1,900，成人入园＋Free Pass ¥5,300。京阪电车沿线游乐园的 12 月营业时间、闭园日与交通。"
      h1="枚方公园门票 2026：京阪沿线游乐园 Free Pass 价格与营业时间"
      subtitle="大阪与京都之间京阪电车沿线的游乐园：入园券与 Free Pass 的价格、12 月营业日历和交通方式。"
      badges={[`${CHECKED}确认`, "含游乐项目 ¥5,300", "京阪电车"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            枚方公园（京阪官方中文名称为“枚方游乐园”，日文：ひらかたパーク）的入园券和游乐项目分开销售。<strong>成人入园＋Free Pass（游乐项目不限次数体验）网上购票 ¥5,300</strong>（现场购票 ¥5,400）；只买入园券网上 ¥1,900、现场 ¥2,000。小学生含 Free Pass ¥4,500，2 岁以上的幼儿 ¥3,200。
          </p>
          <p className={styles.bodyText}>
            冬季并非每天营业：2026 年 12 月 1～4 日、7～11 日和 17 日为闭园日，周末及 12 月 19 日起营业时间为 10:00～20:00。游乐园就在京阪电车枚方公园车站旁边。Klook 有销售入园门票。枚方公园信息于{CHECKED}确认。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看枚方公园门票 →" }}
      stats={[
        { label: "入园＋Free Pass", value: "网上 ¥5,300" },
        { label: "仅入园", value: "网上 ¥1,900" },
        { label: "幼儿（2 岁以上）", value: "含 Free Pass ¥3,200" },
        { label: "车站", value: "枚方公园车站" },
      ]}
      verdict={
        <>
          <strong>要点：</strong>如果打算体验好几个游乐项目，建议购买入园＋Free Pass；12 月有不少工作日是闭园日，出发前请先确认营业日历。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "枚方公园门票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              网上价格为 Asoview 与 KKday 的售价，现场购票贵 ¥100。成人指初中生及以上，幼儿指 2 岁至入学前。体验游乐项目需要 Free Pass 或单次游乐券。灯饰活动举办日 16:00 起入园的门票（入园＋夜间 Free Pass）网上 ¥3,900、现场 ¥4,300。
            </p>
          ),
          table: {
            head: ["票种", "成人", "小学生", "幼儿（2 岁以上）"],
            rows: [
              ["入园＋Free Pass（网上）", "¥5,300", "¥4,500", "¥3,200"],
              ["入园＋Free Pass（现场）", "¥5,400", "¥4,600", "¥3,300"],
              ["仅入园（网上）", "¥1,900", "¥1,100", "¥1,100"],
              ["仅入园（现场）", "¥2,000", "¥1,200", "¥1,200"],
              ["入园＋冬季嘉年华（网上）", "¥2,600", "¥1,800", "¥1,800"],
            ],
            note: (
              <>
                官方价格，{CHECKED}确认。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方来源</a>。{" "}
                Klook 按自己的售价销售入园门票，购买前请确认所选选项是否包含 Free Pass。
              </>
            ),
          },
        },
        {
          label: "营业时间与交通",
          title: "枚方公园 12 月什么时候营业？怎么去？",
          body: (
            <p className={styles.bodyText}>
              2026 年 12 月 1～4 日、7～11 日和 17 日为闭园日。12 月 5～6 日、12～13 日、19～23 日及 26～30 日营业 10:00～20:00，24 日与 25 日 10:00～21:00，14～16 日、18 日与 31 日 10:00～17:00。2027 年 1 月 1 日为闭园日。游乐园就在大阪与京都之间京阪电车的枚方公园车站旁边。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方营业日历</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 购买枚方公园门票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：乘京阪电车游大阪与京都",
        intro: "枚方位于两座城市之间，同一天可以再安排京都或大阪的博物馆。",
        tours: [
          withKlookLocale(kyotoRailwayMuseumTicket, LOCALE, {
            title: "京都铁道博物馆门票",
            desc: "JR 西日本的铁道博物馆，位于梅小路公园内，距京都站一站",
          }),
          withKlookLocale(kidsPlazaOsakaTicket, LOCALE, {
            title: "Kids Plaza Osaka 儿童博物馆门票",
            desc: "位于大阪扇町、可以动手体验的儿童博物馆",
          }),
          withKlookLocale(nifrelTicket, LOCALE, {
            title: "NIFREL 电子门票",
            desc: "海游馆位于 EXPOCITY 的“活的博物馆”，可以看到鱼类、鸟类和哺乳动物，入园时扫描二维码",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          其他行程请看<Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>大阪必去景点（英文）</Link>、
          <Link href="/guides/attractions/osaka-kyoto-3-day-itinerary" hrefLang="en" style={linkStyle}>大阪与京都三日行程（英文）</Link>和
          <Link href="/guides/attractions/osaka-3-day-itinerary" hrefLang="en" style={linkStyle}>大阪三日行程（英文）</Link>。带孩子同行可以看
          <Link href="/guides/attractions/kids-plaza-osaka-tickets" hrefLang="en" style={linkStyle}>Kids Plaza Osaka（英文）</Link>。
        </p>
      }
      faq={[
        {
          q: "枚方公园门票多少钱？",
          a: `成人入园＋Free Pass 网上 ¥5,300、现场 ¥5,400；仅入园网上 ¥1,900、现场 ¥2,000。${CHECKED}确认。`,
        },
        {
          q: "枚方公园每天都营业吗？",
          a: "不是。2026 年 12 月 1～4 日、7～11 日、17 日以及 2027 年 1 月 1 日为闭园日，出发前请先确认官方营业日历。",
        },
        {
          q: "营业时间是几点？",
          a: "按日期而定：12 月大部分周末和节假日为 10:00～20:00，部分工作日为 10:00～17:00，2026 年 12 月 24 日与 25 日为 10:00～21:00。",
        },
        {
          q: "怎么去枚方公园？",
          a: "乘坐京阪本线到枚方公园车站，游乐园就在车站旁边。",
        },
        {
          q: "孩子需要买票吗？",
          a: "需要，2 岁起就要购票。2 岁至入学前的幼儿网上购买入园＋Free Pass 为 ¥3,200，小学生为 ¥4,500。",
        },
      ]}
      related={[
        { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景点（英文）" },
        { href: "/guides/attractions/kids-plaza-osaka-tickets", title: "Kids Plaza Osaka 门票（英文）" },
        { href: "/guides/attractions/kyoto-railway-museum-tickets", title: "京都铁道博物馆门票（英文）" },
        { href: "/guides/attractions/nifrel-osaka-tickets", title: "NIFREL 门票（英文）" },
      ]}
      banner={{
        title: "大阪与京都之间的游乐园",
        desc: "枚方公园入园门票。",
        label: "查看枚方公园门票 →",
      }}
    />
  );
}
