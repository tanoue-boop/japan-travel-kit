import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { asahiyamaZooWinterDayTour, sapporoTvTowerMoiwaSetTicket } from "../../../../lib/klook-links";
import { asahiyamaBieiHighlightsTour } from "../../../../lib/klook-links-winter-hokkaido";
import { otaruAquariumTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/asahiyama-zoo-day-trip-from-sapporo) as of 2026-12-16 (task
// jtk-20261216-TR01): same answer, stats, two sections, price table, same-day cards, links, five FAQ, related
// cards and banner, in the same order. Every figure is the English page's, read from Asahikawa City's Asahiyama
// Zoo pages on 28 Nov 2026; nothing is added. Title term: 旭山动物园一日游 (Singapore / Malaysia, from the task).
// Klook keeps aid=119070 (no spare ad id on 16 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html";
const CALENDAR = "https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/event/event.html";
const TOUR_URL = klookFor(asahiyamaBieiHighlightsTour.url, LOCALE);
const WINTER_URL = klookFor(asahiyamaZooWinterDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnAsahiyamaZooDayTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="旭山动物园一日游"
      title="旭山动物园一日游 2026：札幌出发行程、门票与冬季开放时间"
      description="旭山动物园一日游攻略：门票成人 ¥1,000、初中生及以下免费，冬季 10:30–15:30 开放。从札幌坐火车和巴士的交通方式，以及搭配美瑛的札幌出发行程。"
      h1={<>旭山动物园一日游攻略：<br />札幌出发行程、门票与冬季开放时间</>}
      subtitle="冬天的旭川旭山动物园：门票、较短的冬季开放时间、火车加巴士的交通路线，以及札幌出发的巴士行程。"
      badges={[`${CHECKED} 确认`, "成人 ¥1,000", "北海道"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            旭山动物园（Asahiyama Zoo）门票<strong>成人 ¥1,000</strong>，初中生及以下免费入园。冬季开放时间为 <strong>10:30–15:30</strong>（最后入园 15:00），开放期为 2026 年 11 月 11 日至 12 月 29 日，以及 2027 年 1 月 2 日至 4 月 7 日；2027 年 2 月 5–7 日夜间开放至 20:30。
          </p>
          <p className={styles.bodyText}>
            自由行的话，从札幌坐 JR 到旭川（约 1 小时 30 分钟），再从旭川站 6 号巴士站台坐巴士（约 40 分钟）。按 JR 北海道的票价，JR 往返为 ¥10,880；提前购买 ¥11,000 的 4 天{" "}
            <Link href="/zh-cn/guides/transport/sapporo-furano-area-pass" style={linkStyle}>JR 札幌-富良野区域铁路周游券</Link>{" "}
            可以乘坐这段往返，也可以乘坐机场列车。更简单的方式是参加 Klook 的札幌出发巴士行程，一天游览动物园和美瑛青池。旭山动物园官网资料，{CHECKED} 确认。
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "在 Klook 查看札幌出发旭山动物园行程 →" }}
      stats={[
        { label: "成人", value: "¥1,000" },
        { label: "初中生及以下", value: "免费" },
        { label: "冬季开放时间", value: "10:30–15:30" },
        { label: "札幌 → 旭川", value: "JR 约 1 小时 30 分钟" },
      ]}
      verdict={
        <>
          <strong>要点：</strong>动物园冬季每天只开放 5 个小时，参加巴士行程就不用自己换乘公共巴士。请在 Klook 确认你选的行程是否包含门票。
        </>
      }
      sections={[
        {
          label: "门票",
          title: "旭山动物园门票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              网上和便利店只出售 ¥1,000 的成人门票。25 人及以上的团体票价为 ¥900。
            </p>
          ),
          table: {
            head: ["票种", "价格"],
            rows: [
              ["成人", "¥1,000"],
              ["初中生及以下", "免费"],
              ["年票", "¥1,400"],
            ],
            note: (
              <>
                旭山动物园票价，{CHECKED} 确认。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料</a>。{" "}
                Klook 行程价格以 Klook 页面为准。
              </>
            ),
          },
        },
        {
          label: "开放时间",
          title: "旭山动物园冬季什么时候开放？",
          stay22: "sapporoStation",
          body: (
            <p className={styles.bodyText}>
              2026 年：11 月 11 日至 12 月 29 日，10:30–15:30。2027 年：1 月 2 日至 4 月 7 日，10:30–15:30，2 月 5–7 日为 10:30–20:30。最后入园时间为闭园前 30 分钟。{" "}
              <a href={CALENDAR} target="_blank" rel="noopener" style={linkStyle}>开放日历</a>。
            </p>
          ),
          ctas: [{ href: WINTER_URL, label: "在 Klook 查看冬季旭山动物园行程 →" }],
        },
      ]}
      sameDay={{
        heading: "从札幌出发的其他北海道行程",
        intro: "冬季住在札幌期间可以安排的 Klook 行程和门票。",
        tours: [
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出发旭山动物园冬季一日游",
            desc: "冬季从札幌出发，前往旭山动物园和美瑛丘陵的一日游，预订时可选择四季彩之丘的雪地摩托体验",
          }),
          withKlookLocale(otaruAquariumTicket, LOCALE, {
            title: "小樽水族馆门票",
            desc: "祝津海岸水族馆的门票；水族馆可从 JR 小樽站坐巴士前往",
          }),
          withKlookLocale(sapporoTvTowerMoiwaSetTicket, LOCALE, {
            title: "札幌电视塔展望台＋藻岩山缆车套票",
            desc: "大通公园一端的观景台和藻岩山缆车的套票；观景台位于西 1 丁目，也就是札幌雪祭大通会场 11 个街区雪雕展区的起点",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          其他行程请看<Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日游</Link>、<Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野和美瑛行程攻略（英文）</Link>、<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>和<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>。另一个从札幌出发的一日游，请看<Link href="/zh-cn/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>小樽一日游</Link>。
        </p>
      }
      faq={[
        {
          q: "旭山动物园门票多少钱？",
          a: `成人 ¥1,000，初中生及以下免费入园。${CHECKED} 确认。`,
        },
        {
          q: "旭山动物园冬季开放时间是几点？",
          a: "2026 年 11 月 11 日至 12 月 29 日和 2027 年 1 月 2 日至 4 月 7 日为 10:30–15:30（最后入园 15:00），2027 年 2 月 5–7 日夜间开放至 20:30。",
        },
        {
          q: "从札幌怎么去旭山动物园？",
          a: "从札幌坐 JR 到旭川约 1 小时 30 分钟，再从旭川站 6 号巴士站台坐巴士约 40 分钟。札幌出发的巴士行程可直达动物园。",
        },
        {
          q: "动物园新年期间开放吗？",
          a: "2026 年 12 月 29 日之后闭园，2027 年 1 月 2 日重新开放。",
        },
        {
          q: "可以在 Klook 预订旭山动物园行程吗？",
          a: "可以。Klook 出售从札幌出发、前往旭山动物园的拼团巴士行程，部分行程包含美瑛青池和冬季雪地摩托选项。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日游" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野和美瑛行程攻略（英文）" },
        { href: "/guides/attractions/sapporo-3-day-itinerary", title: "札幌 3 天行程（英文）" },
        { href: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary", title: "北海道 7 天行程" },
      ]}
      banner={{
        title: "雪中的旭山动物园",
        desc: "从札幌前往旭川旭山动物园的巴士行程。",
        label: "查看旭山动物园行程 →",
      }}
    />
  );
}
