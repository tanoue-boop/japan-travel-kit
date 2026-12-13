import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { furanoBieiBluePondDayTour, asahiyamaZooWinterDayTour } from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket, shiroiKoibitoParkTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/furano-lift-ticket) as of 2026-12-14 (task
// jtk-20261214-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Furano Ski
// Resort's own page (princehotels.co.jp/ski/furano/winter/lift/) on 28 Nov 2026; nothing is added.
// Title term: 富良野滑雪场 缆车票 价格 (Singapore / Malaysia, from the task). 富良野 as on
// /zh-cn/guides/transport/sapporo-furano-area-pass. Klook keeps aid=119070 (no spare ad id on 14 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/furano-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const HOURS = "https://www.princehotels.co.jp/ski/furano/winter/lift/";
const BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnFuranoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="富良野滑雪场缆车票"
      title="富良野滑雪场缆车票价格 2026-27：一日票、夜场票与巴士"
      description="富良野滑雪场缆车票价格 2026-27：成人一日票 12 月 5 日起 ¥9,000，雪季初期和春季 ¥7,500，小学生及以下儿童免费。"
      h1={<>富良野滑雪场缆车票价格 2026-27：<br />一日票、夜场票与巴士</>}
      subtitle="2026-27 雪季在富良野滑雪场滑一天要花多少钱、儿童免费缆车票、夜间滑雪，以及含缆车票的札幌出发滑雪巴士。"
      badges={[`${CHECKED} 确认`, "一日 ¥9,000", "儿童免费"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富良野滑雪场（Furano Ski Resort）<strong>成人一日缆车票为 ¥9,000</strong>（常规季 2026 年 12 月 5 日至 2027 年 3 月 22 日），雪季初期（11 月 28 日至 12 月 4 日）和春季为 ¥7,500。60 岁及以上老年人便宜 ¥500。小学生及以下儿童缆车票免费，免费缆车票请到售票处领取。
          </p>
          <p className={styles.bodyText}>
            一日票从 8:30 起可用到日落或当天关闭为止。SEIBU PRINCE CLUB 会员（免费加入）常规季为 ¥7,500。Klook 销售札幌出发的北海道滑雪巴士，缆车票在车上发放。资料来源：富良野滑雪场官网，{CHECKED} 确认。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看富良野滑雪巴士和缆车票 →" }}
      stats={[
        { label: "一日票（常规季）", value: "¥9,000" },
        { label: "一日票（雪季初期／春季）", value: "¥7,500" },
        { label: "4 小时票", value: "¥8,200" },
        { label: "儿童", value: "免费" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>儿童免费滑雪，所以家庭出行最省钱；如果要在滑雪场购买成人缆车票，请先免费加入 SEIBU PRINCE CLUB。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "富良野滑雪场缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              下表为一般价格；SEIBU PRINCE CLUB 会员在雪季初期和春季为 ¥6,000，常规季为 ¥7,500。老年人票限 60 岁及以上，须出示证件。富良野空中缆车（Furano Ropeway）往返 ¥3,700。网上购买的缆车票不可更改或退款。
            </p>
          ),
          table: {
            head: ["票种", "成人", "60 岁及以上"],
            rows: [
              ["一日票，常规季（12/5–3/22）", "¥9,000", "¥8,500"],
              ["一日票，雪季初期（11/28–12/4）", "¥7,500", "¥7,000"],
              ["一日票，春季（3/23–5/5）", "¥7,500", "¥7,000"],
              ["4 小时票", "¥8,200", "¥7,700"],
              ["夜场票，平日", "¥3,100", "¥2,900"],
              ["夜场票，周末和 12/26–1/3", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                官方价格，{CHECKED} 确认。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料</a>。{" "}
                Klook 以自己的价格销售札幌出发滑雪巴士和缆车票套餐。
              </>
            ),
          },
        },
        {
          label: "开放时间与交通",
          title: "什么时候开放？夜间滑雪是几点？",
          body: (
            <p className={styles.bodyText}>
              2026-27 雪季从 2026 年 11 月 28 日开放到 2027 年 5 月 5 日。一日票从 8:30 起可用到日落或当天关闭为止，春季为 9:00–16:00。夜间滑雪平日 16:00–18:00，周末、节假日和 12 月 26 日至 1 月 3 日为 16:00–19:30，开放期从 12 月中旬（富良野区域）或 12 月下旬（北之峰区域）到 2027 年 3 月 21 日。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方日程</a>。
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "在 Klook 预订富良野滑雪巴士 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：冬季的富良野、美瑛和旭川",
        intro: "富良野一带冬季也有观光景点，Klook 销售从札幌出发的一日游。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "札幌出发富良野、美瑛青池、四季彩之丘一日游",
            desc: "包含白金青池和四季彩之丘花田的一日游，行程内含乘坐拖拉机和薰衣草枕头手作体验",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出发旭山动物园冬季一日游",
            desc: "冬季从札幌前往旭川的动物园和美瑛山丘的一日游，预订时可选择四季彩之丘的雪地摩托体验",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "白色恋人公园门票",
            desc: "札幌巧克力工厂主题园区付费区域的门票，包含参观工厂生产线",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          周边信息请看<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野和美瑛行程（英文）</Link>和{" "}
          <Link href="/zh-cn/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野区域铁路周游券</Link>；从札幌到富良野的所有巴士和火车，都在<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>中比较；从机场出发的预约制滑雪巴士（到富良野 ¥6,000）和火车的比较，请看<Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千岁机场到富良野、二世谷、札幌交通</Link>。如果要安排较长的冬季行程，请看<Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日游</Link>和{" "}
          <Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 日游</Link>。同一条线路再往前一站的滑雪场，请看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>TOMAMU 缆车票价格（英文）</Link>。出发前也请确认<Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>日本滑雪旅游保险（英文）</Link>。
        </p>
      }
      faq={[
        {
          q: "富良野滑雪场缆车票多少钱？",
          a: `成人一日票在 2026 年 12 月 5 日至 2027 年 3 月 22 日为 ¥9,000，11 月 28 日至 12 月 4 日和 2027 年 3 月 23 日至 5 月 5 日为 ¥7,500。${CHECKED} 确认。`,
        },
        {
          q: "儿童在富良野滑雪免费吗？",
          a: "是的。小学生及以下儿童缆车票免费，免费缆车票请到售票处领取。学龄前儿童须由监护人陪同乘坐。",
        },
        {
          q: "有夜间滑雪吗？",
          a: "有，从 12 月中旬到 2027 年 3 月 21 日：平日 16:00–18:00（¥3,100），周末、节假日和新年期间 16:00–19:30（¥3,900）。",
        },
        {
          q: "雪季是什么时候？",
          a: "2026 年 11 月 28 日至 2027 年 5 月 5 日。",
        },
        {
          q: "有会员折扣吗？",
          a: "有。SEIBU PRINCE CLUB 会员（免费加入）常规季一日票为 ¥7,500，原价 ¥9,000。",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "富良野和美瑛行程（英文）" },
        { href: "/zh-cn/guides/transport/sapporo-furano-area-pass", title: "札幌-富良野区域铁路周游券" },
        { href: "/zh-cn/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日游" },
        { href: "/zh-cn/guides/attractions/niseko-lift-ticket", title: "二世谷缆车票 2026-27：全山通票、单区票与夜场票" },
      ]}
      banner={{
        title: "从札幌坐滑雪巴士去富良野",
        desc: "往返巴士，附缆车票。",
        label: "查看富良野滑雪巴士 →",
      }}
    />
  );
}
