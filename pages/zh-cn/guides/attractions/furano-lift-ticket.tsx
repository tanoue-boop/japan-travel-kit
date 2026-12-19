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
// 2026-12-20 (jtk-20261220-T02): ChatGPT review #38 wording applied; title, H1, figures and links unchanged.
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
      subtitle="了解 2026-27 雪季富良野滑雪场的一日滑雪费用、儿童免费缆车票、夜间滑雪，以及从札幌出发的含缆车票滑雪巴士。"
      badges={[`${CHECKED}核实`, "一日票 ¥9,000", "儿童免费"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富良野滑雪场（Furano Ski Resort）的<strong>成人一日缆车票价格为 ¥9,000</strong>（正常雪季 2026 年 12 月 5 日至 2027 年 3 月 22 日），雪季初期（11 月 28 日至 12 月 4 日）和春季为 ¥7,500。60 岁及以上游客可享 ¥500 优惠。小学及以下年龄段的儿童可免费领取缆车票，免费缆车票需在售票处领取。
          </p>
          <p className={styles.bodyText}>
            一日票自 8:30 起有效，直至日落或当天停止运营时为止。SEIBU PRINCE CLUB 会员（免费注册）在正常雪季购买一日票的价格为 ¥7,500。Klook 提供从札幌出发的北海道滑雪巴士预订服务，缆车票将在巴士上发放。资料来源：富良野滑雪场官网，{CHECKED}核实。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看富良野滑雪巴士和缆车票 →" }}
      stats={[
        { label: "一日票（正常雪季）", value: "¥9,000" },
        { label: "一日票（雪季初期／春季）", value: "¥7,500" },
        { label: "4 小时票", value: "¥8,200" },
        { label: "儿童", value: "免费" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>儿童可免费领取缆车票，因此家庭滑雪出游最省钱；如果要在滑雪场购买成人缆车票，请先免费注册成为 SEIBU PRINCE CLUB 会员。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "富良野滑雪场缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              下表为标准票价；SEIBU PRINCE CLUB 会员的一日票在雪季初期和春季为 ¥6,000，正常雪季为 ¥7,500。老年人票限 60 岁及以上，须出示证件。富良野空中缆车（Furano Ropeway）的往返票价为 ¥3,700。网上购买的缆车票不可更改或退票。
            </p>
          ),
          table: {
            head: ["票种", "成人", "60 岁及以上"],
            rows: [
              ["一日票（正常雪季，12/5–3/22）", "¥9,000", "¥8,500"],
              ["一日票（雪季初期，11/28–12/4）", "¥7,500", "¥7,000"],
              ["一日票（春季，3/23–5/5）", "¥7,500", "¥7,000"],
              ["4 小时票", "¥8,200", "¥7,700"],
              ["夜场票（平日）", "¥3,100", "¥2,900"],
              ["夜场票（周末及 12/26–1/3）", "¥3,900", "¥3,700"],
            ],
            note: (
              <>
                官方票价，于 {CHECKED}核实。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方信息</a>。{" "}
                Klook 提供从札幌出发的滑雪巴士与缆车票套餐，价格以 Klook 页面为准。
              </>
            ),
          },
        },
        {
          label: "开放时间与交通",
          title: "滑雪场什么时候开放？夜间滑雪的开放时间是什么时候？",
          body: (
            <p className={styles.bodyText}>
              2026-27 雪季的营业期为 2026 年 11 月 28 日至 2027 年 5 月 5 日。一日票自 8:30 起有效，直至日落或当天停止运营时为止，春季的使用时间为 9:00–16:00。夜间滑雪的开放时间为平日 16:00–18:00，周末、节假日和 12 月 26 日至 1 月 3 日为 16:00–19:30。夜间滑雪开放期为 12 月中旬（富良野滑雪区）或 12 月下旬（北之峰滑雪区）至 2027 年 3 月 21 日。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方营业日历</a>。
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "在 Klook 预订富良野滑雪巴士 →" }],
        },
      ]}
      sameDay={{
        heading: "同一行程推荐：冬季富良野、美瑛和旭川",
        intro: "冬季的富良野及周边地区也有不少观光景点，Klook 提供从札幌出发的一日游预订服务。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "从札幌出发的富良野、美瑛青池及四季彩之丘一日游",
            desc: "游览白金青池和四季彩之丘花田的一日游，行程包含搭乘拖拉机及手工制作薰衣草枕头的体验",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "从札幌出发的旭山动物园冬季一日游",
            desc: "从札幌出发，冬季游览旭川的旭山动物园及美瑛丘陵的一日游，预订时可选择四季彩之丘的雪地摩托车体验",
          }),
          withKlookLocale(shiroiKoibitoParkTicket, LOCALE, {
            title: "白色恋人公园门票",
            desc: "札幌巧克力工厂主题园区收费区域的门票，包含参观工厂生产线",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          周边信息请看<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野和美瑛行程（英文）</Link>和{" "}
          <Link href="/zh-cn/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野区域铁路周游券</Link>。有关从札幌前往富良野的所有巴士及铁路交通方式的对比，请参阅<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>；从机场出发、需提前预订的滑雪巴士（前往富良野 ¥6,000）与铁路交通的对比，请看<Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>从新千岁机场前往富良野、二世谷及札幌的交通指南</Link>。如果计划安排时间更长的冬季旅行，请看<Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日游</Link>和{" "}
          <Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 日游</Link>。同一条线路再往前一站的滑雪场，请看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>TOMAMU 缆车票价格（英文）</Link>。出发前也请确认<Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>的相关信息。
        </p>
      }
      faq={[
        {
          q: "富良野滑雪场缆车票多少钱？",
          a: `成人一日票在 2026 年 12 月 5 日至 2027 年 3 月 22 日为 ¥9,000，11 月 28 日至 12 月 4 日和 2027 年 3 月 23 日至 5 月 5 日为 ¥7,500。${CHECKED}核实。`,
        },
        {
          q: "富良野滑雪场的儿童缆车票免费吗？",
          a: "是的。小学及以下年龄段的儿童可免费领取缆车票，免费缆车票需在售票处领取。学龄前儿童须由监护人陪同乘坐。",
        },
        {
          q: "有夜间滑雪吗？",
          a: "有。夜间滑雪开放期为 12 月中旬至 2027 年 3 月 21 日：平日 16:00–18:00（¥3,100），周末、节假日和新年期间 16:00–19:30（¥3,900）。",
        },
        {
          q: "雪季是什么时候？",
          a: "2026 年 11 月 28 日至 2027 年 5 月 5 日。",
        },
        {
          q: "会员可以享受优惠票价吗？",
          a: "可以。SEIBU PRINCE CLUB 会员（免费注册）在正常雪季购买一日票的价格为 ¥7,500，原价 ¥9,000。",
        },
      ]}
      related={[
        { href: "/guides/attractions/furano-biei-tour", title: "富良野和美瑛行程（英文）" },
        { href: "/zh-cn/guides/transport/sapporo-furano-area-pass", title: "札幌-富良野区域铁路周游券" },
        { href: "/zh-cn/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日游" },
        { href: "/zh-cn/guides/attractions/niseko-lift-ticket", title: "二世谷缆车票 2026-27：全山通票、单一滑雪区缆车票及夜场票" },
      ]}
      banner={{
        title: "从札幌搭乘滑雪巴士前往富良野",
        desc: "往返巴士车票，含滑雪场缆车票。",
        label: "查看富良野滑雪巴士 →",
      }}
    />
  );
}
