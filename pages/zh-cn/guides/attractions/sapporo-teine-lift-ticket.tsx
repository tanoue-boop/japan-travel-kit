import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { kiroroLiftPassShuttleFromSapporo, teineNightSkiingTour } from "../../../../lib/klook-links";
import { teineBusLiftTicket, sapporoKokusaiLiftTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/sapporo-teine-lift-ticket) as of 2027-01-03 (task
// jtk-20270103-TR03): same answer, stats, two sections, price table, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read from Sapporo Teine's
// own page (sapporo-teine.com/snow/lift-time) on 28 Nov 2026; nothing is added. Title term: 札幌手稻滑雪场
// 缆车票价格 (Singapore / Malaysia wording; 手稻 as on the zh-cn sapporo-ski-day-trip edition, 缆车票 as on
// the zh-cn furano and niseko editions). Klook keeps aid=119070 (no spare ad id on 3 Jan 2027).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/sapporo-teine-lift-ticket";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://sapporo-teine.com/snow/lift-time";
const HOURS = "https://sapporo-teine.com/snow/lift-time";
const BUS_URL = klookFor(teineBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnSapporoTeineLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="札幌手稻滑雪场缆车票"
      title="札幌手稻滑雪场缆车票价格 2026-27：一日票与夜场票"
      description="札幌手稻滑雪场缆车票 2026-27：12 月 19 日起成人一日票售票处 ¥9,800、网上购票 ¥8,800，另附夜场票、儿童票价和巴士信息。"
      h1={<>札幌手稻滑雪场缆车票价格 2026-27：<br />一日票与夜场票</>}
      subtitle="2026-27 雪季在札幌手稻滑雪一天或一个晚上要花多少钱，售票处和网上购票的差价，以及从札幌市区出发的巴士 + 缆车票套餐。"
      badges={[`${CHECKED} 确认`, "网上购票 ¥8,800", "夜场 16:00–20:00"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            常规雪季（2026 年 12 月 19 日至 2027 年 3 月 7 日）<strong>札幌手稻（Sapporo Teine）成人一日缆车票在售票处为 ¥9,800，网上购票为 ¥8,800</strong>。65 岁以上和 13–18 岁为 ¥8,500（网上 ¥7,500），4–12 岁儿童为 ¥6,500（网上 ¥5,500）。3 岁及以下儿童可免费乘坐缆车。
          </p>
          <p className={styles.bodyText}>
            一日票可以用到夜场结束，16:00–20:00 的夜场票为 ¥3,900（网上 ¥2,900）。手稻在札幌市内的手稻区。Klook 出售札幌市区出发的往返巴士和缆车票套餐。资料来源：札幌手稻官网，{CHECKED} 确认。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看手稻巴士和缆车票 →" }}
      stats={[
        { label: "一日票（网上）", value: "¥8,800" },
        { label: "一日票（售票处）", value: "¥9,800" },
        { label: "夜场票（网上）", value: "¥2,900" },
        { label: "儿童 4–12 岁（网上）", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>网上购票每天能省 ¥1,000；不开车的话，从市区出发的巴士 + 缆车票套餐是最简单的上山方式。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "札幌手稻的缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              下表为常规雪季价格。12 月 19 日以前成人一日票为 ¥9,400（网上 ¥8,400），3 月 8 日至 28 日为 ¥7,600（网上 ¥6,600）。网上购票需要先注册；拿到的二维码要在高地滑雪中心（Highland Ski Center）4 楼或奥林匹亚滑雪中心（Olympia Ski Center）3 楼的机器上换成 IC 卡。
            </p>
          ),
          table: {
            head: ["票种（12/19–3/7）", "售票处", "网上购票"],
            rows: [
              ["成人一日票", "¥9,800", "¥8,800"],
              ["成人 5 小时票", "¥7,600", "¥6,600"],
              ["成人夜场票", "¥3,900", "¥2,900"],
              ["一日票，65 岁以上／13–18 岁", "¥8,500", "¥7,500"],
              ["一日票，儿童 4–12 岁", "¥6,500", "¥5,500"],
              ["成人 25 小时票", "—", "¥28,500"],
            ],
            note: (
              <>
                官方价格，确认日期：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料</a>。{" "}
                Klook 出售的巴士 + 缆车票套餐按 Klook 自己的价格销售。
              </>
            ),
          },
        },
        {
          label: "开放时间与交通",
          title: "各雪季和夜场滑雪是什么时间？",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              雪季初期为开放日至 2026 年 12 月 18 日，常规雪季为 2026 年 12 月 19 日至 2027 年 3 月 7 日，春季滑雪为 2027 年 3 月 8 日至 28 日。夜场票可在 16:00–20:00 使用，一日票可以用到夜场结束。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方日历</a>。
            </p>
          ),
          ctas: [{ href: BUS_URL, label: "在 Klook 购买手稻套餐 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：从札幌出发的其他滑雪日",
        intro: "手稻是大型滑雪场中离札幌市区最近的；其他滑雪场可以安排在第二天。",
        tours: [
          withKlookLocale(kiroroLiftPassShuttleFromSapporo, LOCALE, {
            title: "喜乐乐 6 小时缆车票 + 札幌往返接驳车",
            desc: "札幌出发的喜乐乐粉雪一日游：往返滑雪巴士和 6 小时缆车票一次购买",
          }),
          withKlookLocale(sapporoKokusaiLiftTicket, LOCALE, {
            title: "札幌国际滑雪场缆车票",
            desc: "札幌国际滑雪场在札幌市南部的定山溪上方，这是该滑雪场的缆车票",
          }),
          withKlookLocale(teineNightSkiingTour, LOCALE, {
            title: "札幌出发手稻夜间滑雪行程",
            desc: "傍晚到手稻滑雪，含接送、租赁和缆车票，适合白天先逛市区的人",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          从市区能去的其他滑雪场，请看 <Link href="/zh-cn/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>札幌滑雪一日游</Link>。
          其余行程请参考 <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>、{" "}
          <Link href="/zh-cn/guides/attractions/sapporo-snow-festival-tours" style={linkStyle}>札幌雪祭</Link>和{" "}
          <Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日游</Link>。出发前请看{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "札幌手稻的缆车票多少钱？",
          a: `2026 年 12 月 19 日至 2027 年 3 月 7 日，成人一日票在售票处为 ¥9,800，网上购票为 ¥8,800。${CHECKED} 确认。`,
        },
        {
          q: "手稻有夜场滑雪吗？",
          a: "有。夜场票可在 16:00–20:00 使用，成人在售票处为 ¥3,900，网上购票为 ¥2,900。",
        },
        {
          q: "网上买的缆车票怎么用？",
          a: "拿到二维码后，在高地滑雪中心（4 楼）或奥林匹亚滑雪中心（3 楼）的机器上换成 IC 卡。",
        },
        {
          q: "儿童可以免费滑雪吗？",
          a: "3 岁及以下儿童可免费乘坐缆车。4–12 岁在常规雪季的一日票售票处为 ¥6,500，网上购票为 ¥5,500。",
        },
        {
          q: "手稻在札幌市内吗？",
          a: "是的。札幌手稻在札幌市内的手稻区。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/sapporo-ski-day-trip", title: "札幌滑雪一日游" },
        { href: "/guides/attractions/sapporo-kokusai-lift-ticket", title: "札幌国际滑雪场缆车票价格（英文）" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "喜乐乐缆车票价格（英文）" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
      ]}
      banner={{
        title: "从札幌市区去手稻",
        desc: "往返巴士加缆车票。",
        label: "查看手稻套餐 →",
      }}
    />
  );
}
