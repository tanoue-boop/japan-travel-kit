import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { vasaraKimonoKanazawa, shirakawagoGokayamaKanazawaBusTour } from "../../../../lib/klook-links";
import { kenrokuenGardenTicket, jrHokurikuAreaPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/kenrokuen-garden-tickets) as of 2026-12-01
// (task jtk-20261201-TR03): same answer, stats, two sections, table, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// the prefecture's own page (shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html) on
// 28 Nov 2026; nothing is added. Title term: 兼六园门票 — as Trip.com (gs.ctrip.com),
// visitkanazawa.jp/cn and matcha-jp.com/cn write it in Simplified results.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/kenrokuen-garden-tickets";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const HOURS = "https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html";
const TICKET_URL = klookFor(kenrokuenGardenTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnKenrokuenGardenTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="兼六园门票"
      title="兼六园门票 2026：开放时间与免费入园"
      description="兼六园门票成人 ¥320、6～17 岁 ¥100。10 月中旬至 2 月开放时间为 8:00–17:00，另有清晨免费入园和免费开放日。"
      h1="兼六园门票 2026：票价、开放时间与免费入园"
      subtitle="金泽著名庭园兼六园的门票价格、冬季开放时间，以及可以免费入园的清晨时段和节日。"
      badges={[`${CHECKED}核实`, "成人 ¥320", "全年开放"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>兼六园成人门票（18 岁以上）为 ¥320</strong>，6～17 岁游客的门票为 ¥100。65 岁以上的游客出示年龄证明即可免费入园，此外，12 月 31 日至 1 月 3 日等日期对所有游客免费开放。
          </p>
          <p className={styles.bodyText}>
            10 月 16 日至 2 月底每天 <strong>8:00–17:00</strong> 开放（最晚入场时间 16:30）。在此期间，每天收费开放前，从 6:00 起即可通过两个指定入口免费入园。可通过 Klook 购买兼六园门票。以上兼六园相关信息于{CHECKED}核实。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看兼六园门票 →" }}
      stats={[
        { label: "成人（18 岁以上）", value: "¥320" },
        { label: "6～17 岁", value: "¥100" },
        { label: "冬季开放时间", value: "8:00–17:00" },
        { label: "清晨入园", value: "免费" },
      ]}
      verdict={
        <>
          <strong>简单来说：</strong>兼六园门票价格不高，提前购票主要是为了节省现场排队购票的时间；如果早起出游，7:45 前可免费游览庭园。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "兼六园门票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              团体票价为成人 ¥250、儿童 ¥80。免费开放日期包括樱花季的一周、金泽百万石祭期间、8 月 14～16 日、11 月 3 日，以及 12 月 31 日至 1 月 3 日。茶室时雨亭需另外付费。
            </p>
          ),
          table: {
            head: ["票种", "价格"],
            rows: [
              ["成人（18 岁以上）", "¥320"],
              ["儿童（6～17 岁）", "¥100"],
              ["成人团体票", "¥250"],
              ["儿童团体票", "¥80"],
              ["65 岁以上（出示证件）", "免费"],
            ],
            note: (
              <>
                官方票价，{CHECKED}核实。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方信息来源</a>。{" "}
                在指定的免费开放日和清晨入园时段，所有人都可以免费入园。Klook 所售门票的价格以其商品页面显示为准。
              </>
            ),
          },
        },
        {
          label: "开放时间与入口",
          title: "兼六园的开放时间是什么时候？",
          body: (
            <p className={styles.bodyText}>
              10 月 16 日至 2 月底为 8:00–17:00（最晚入场时间 16:30）；3 月 1 日至 10 月 15 日为 7:00–18:00（最晚入场时间 17:30），每天开放。11 月 1 日至 2 月底的清晨免费入园时段为 6:00–7:45（最晚入场时间 7:30），仅可从莲池门口和随身坂口入园。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方开放时间</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "通过 Klook 购买兼六园门票 →" }],
        },
      ]}
      sameDay={{
        heading: "金泽及白川乡周边行程推荐",
        intro: "兼六园位于金泽市中心，适合与以下观光行程搭配安排。",
        tours: [
          withKlookLocale(vasaraKimonoKanazawa, LOCALE, {
            title: "VASARA 金泽和服租赁",
            desc: "提供和服或浴衣的一日租赁服务，金泽城和兼六园附近均有门店，可穿着和服游览庭园及茶屋",
          }),
          withKlookLocale(shirakawagoGokayamaKanazawaBusTour, LOCALE, {
            title: "金泽出发 白川乡、五箇山与飞驒高山巴士游",
            desc: "从金泽出发，除游览白川乡和高山老街外，还将前往五箇山的村落",
          }),
          withKlookLocale(jrHokurikuAreaPass, LOCALE, {
            title: "JR 北陆地区铁路周游券（4 日）",
            desc: "4 天内可乘坐敦贺至黑部宇奈月温泉区间的北陆新干线自由席，以及福井、石川、富山境内 JR 线路的列车",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          完整行程请看<Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金泽两日行程（英文）</Link>和
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>东京坐火车去金泽（英文）</Link>。冬季可安排巴士一日游，前往
          <Link href="/zh-cn/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>白川乡观赏冬季点灯</Link>；从金泽出发的
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>白川乡与高山一日游（英文）</Link>
          全程 8～10 小时，提供英语导游服务；
          持<Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>北陆地区铁路周游券（英文）</Link>可乘坐该地区的列车。
        </p>
      }
      faq={[
        {
          q: "兼六园门票多少钱？",
          a: `成人（18 岁以上）¥320，6～17 岁 ¥100。65 岁以上的游客出示证件即可免费入园。${CHECKED}核实。`,
        },
        {
          q: "冬季的开放时间是什么时候？",
          a: "10 月 16 日至 2 月底的开放时间为 8:00 至 17:00，最晚入场时间为 16:30。",
        },
        {
          q: "可以免费入园吗？",
          a: "可以。清晨免费入园时段（11 月至 2 月 6:00 至 7:45，从莲池门口和随身坂口进入），以及 12 月 31 日至 1 月 3 日等免费开放日都可以免费入园。",
        },
        {
          q: "每天都开放吗？",
          a: "是的。庭园每天开放，仅茶室时雨亭在年末年初暂停营业。",
        },
        {
          q: "有联票吗？",
          a: "有。兼六园官网公布了兼六园 Plus One 入园券（兼六園プラスワン）等联票信息。",
        },
      ]}
      related={[
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金泽两日行程（英文）" },
        { href: "/guides/transport/tokyo-to-kanazawa", title: "东京去金泽怎么走（英文）" },
        { href: "/zh-cn/guides/attractions/shirakawago-winter-light-up", title: "白川乡冬季点灯" },
        { href: "/guides/transport/hokuriku-area-pass", title: "北陆地区铁路周游券（英文）" },
      ]}
      banner={{
        title: "金泽名园兼六园",
        desc: "兼六园门票。",
        label: "查看兼六园门票 →",
      }}
    />
  );
}
