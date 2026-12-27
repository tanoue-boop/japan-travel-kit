import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrHokkaidoRailPass, klookEsim } from "../../../../lib/klook-links";
import { lakeShikotsuTomamuIceVillageDayTour } from "../../../../lib/klook-links-winter-hokkaido";
import { tomamuHotelsUrl, tomamuSkiBusLiftTicket } from "../../../../lib/klook-links-a43";
import { tomamuResortShuttleBus, tomamuTheTowerHotelUrl } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/attractions/tomamu-ice-village) as of 2026-12-21 (task
// jtk-20261221-TR01): same answer, stats, four sections, three tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// snowtomamu.jp, hoshinoresorts.com and jrhokkaido.co.jp on 9 Dec 2026; nothing is added. Title term:
// 星野 TOMAMU 冰之村 攻略 (Singapore / Malaysia), with 冰之村（Ice Village）on first use. Klook keeps
// aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/tomamu-ice-village";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const OFFICIAL = "https://www.snowtomamu.jp/winter/en/icevillage/";
const ACCESS = "https://www.snowtomamu.jp/winter/en/access/";
const HOTEL_ACCESS = "https://hoshinoresorts.com/en/hotels/tomamuthetower/access/";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_TOMAMU_PDF = "https://www.jrhokkaido.co.jp/CM/Info/notice_en/pdf/tomamu_202504_en.pdf";
const BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const DAY_TOUR_URL = klookFor(lakeShikotsuTomamuIceVillageDayTour.url, LOCALE);
const TOWER_URL = klookFor(tomamuTheTowerHotelUrl, LOCALE);
const HOTELS_URL = klookFor(tomamuHotelsUrl, LOCALE);
const SHUTTLE_URL = klookFor(tomamuResortShuttleBus.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(tomamuSkiBusLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnTomamuIceVillagePage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="星野 TOMAMU 冰之村攻略"
      title="星野 TOMAMU 冰之村攻略 2026-27：开放时间、日期与交通"
      description="星野 TOMAMU 冰之村攻略：2026-27 年 12 月 20 日至 3 月 10 日开放，17:00 至 22:00，非住客 ¥600，度假村酒店住客免费。从札幌坐 JR 约 100 分钟。"
      h1={<>星野 TOMAMU 冰之村攻略 2026-27：<br />开放时间、日期与交通</>}
      subtitle="星野 TOMAMU 度假村仅在冬季夜间开放的冰屋村落：开放期间、非住客的门票、村内设施，以及从札幌、新千岁机场出发的火车和巴士。"
      badges={[`${CHECKED} 确认`, "12 月 20 日至 3 月 10 日", "¥600 · 17:00 至 22:00"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            星野 TOMAMU 度假村的<strong>冰之村（Ice Village）</strong>开放期间为 <strong>2026 年 12 月 20 日至 2027 年 3 月 10 日</strong>（暂定），每天晚上 <strong>17:00 至 22:00</strong>，最晚入场时间 21:30。当日游客也可以入场，门票 <strong>¥600</strong>（7 岁及以上）；Tomamu The Tower 和 RISONARE Tomamu 的住客免费入场（部分套餐除外）。
          </p>
          <p className={styles.bodyText}>
            从札幌坐特急十胜号或大空号到 Tomamu 站<strong>约 100 分钟</strong>（¥5,880，全车指定席）；从新千岁机场在南千岁站换乘，约 90 分钟（¥4,230）。免费接驳巴士会配合每班列车的抵达时间运行，到酒店约 5 分钟。以上为星野集团和 JR 北海道的信息，{CHECKED}确认。
          </p>
        </>
      }
      main={{ href: DAY_TOUR_URL, label: "在 Klook 查看札幌出发冰之村一日游 →" }}
      stats={[
        { label: "开放期间", value: "2026 年 12 月 20 日至 2027 年 3 月 10 日" },
        { label: "开放时间", value: "17:00 至 22:00（最晚入场 21:30）" },
        { label: "非住客", value: "¥600（7 岁及以上）" },
        { label: "从札幌出发", value: "JR 约 100 分钟，¥5,880" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>建议至少住一晚。酒店住客免费入场，而从 Tomamu 开往札幌的末班巴士于 15:50 发车，早于冰之村的开放时间。如果从札幌专程前来游玩一晚，建议往返均乘坐火车，并在出发前买好回程车票（Tomamu 站没有售票窗口）；也可以预订以冰之村为最后一站的一日游。
        </>
      }
      sections={[
        {
          label: "开放时间",
          title: "星野 TOMAMU 冰之村什么时候开放？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>2026 年 12 月 20 日至 2027 年 3 月 10 日，每天晚上 17:00 至 22:00。</strong>日期为暂定，各冰屋会随着冰体逐渐冻结而陆续开放，所以冰之酒店（Ice Hotel）和冰之教堂（Ice Chapel）要到 1 月 20 日才开始。星野集团建议游客向酒店前台或 Tomamu 礼宾服务处确认当天的开放情况。
            </p>
          ),
          table: {
            head: ["项目", "2026-27"],
            rows: [
              ["结论", "2026 年 12 月 20 日至 2027 年 3 月 10 日，17:00 至 22:00，¥600（度假村酒店住客免费）"],
              ["开放期间", "2026 年 12 月 20 日至 2027 年 3 月 10 日（暂定）"],
              ["开放时间", "17:00 至 22:00，最晚入场时间 21:30"],
              ["门票", "¥600，7 岁及以上，含税"],
              ["酒店住客", "Tomamu The Tower、RISONARE Tomamu 住客免费（部分套餐除外）"],
              ["冰之酒店／冰之教堂", "2027 年 1 月 20 日起（分别至 2 月 20 日／2 月 14 日）"],
            ],
            note: (
              <>
                {CHECKED}确认。{src(OFFICIAL, "星野 TOMAMU 度假村，冰之村")}。
              </>
            ),
          },
          ctas: [
            { href: DAY_TOUR_URL, label: "支笏湖＋冰之村一日游 →" },
          ],
        },
        {
          label: "非住客",
          title: "不住酒店也能去星野 TOMAMU 冰之村吗？",
          stay22: "tomamu",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>可以，门票 ¥600。星野集团表示冰之村对酒店住客和当日游客都开放。</strong>未满 7 岁的儿童免费。Tomamu The Tower 和 RISONARE Tomamu 的住客不用付费（部分套餐除外），因此，在度假村住一晚是最方便的方式：冰之村于 17:00 开放，而开往札幌的 Resort Liner 末班巴士于 15:50 发车。入住一晚，第二天早上步行即可前往滑雪场，详见{" "}
                <Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>Tomamu 缆车票价格（英文）</Link>，酒店住客可享受 ¥500 的优惠。
              </p>
            </>
          ),
          ctas: [
            { href: TOWER_URL, label: "在 Klook 预订 Tomamu The Tower →" },
            { href: HOTELS_URL, label: "在 Klook 查看所有 Tomamu 酒店 →" },
          ],
        },
        {
          label: "交通",
          title: "从札幌或新千岁机场怎么去 Tomamu？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>坐特急十胜号或大空号：从札幌约 100 分钟，从机场约 90 分钟。</strong>全车均为指定席，Tomamu 站也没有售票窗口，请在出发前买好回程车票（JR-EAST Train Reservation、设有工作人员的车站，或 Tomamu The Tower 内的无现金售票机）。Resort Liner 巴士无需换乘，携带行李和滑雪装备也很方便，但必须在前一天 18:00 前预订；如果某个班次在出发前 9 天仍无人预订，该班次将不会运行。
            </p>
          ),
          table: {
            head: ["出发地", "交通方式", "所需时间", "票价（成人单程）"],
            rows: [
              ["结论：札幌", "JR 十胜号／大空号，直达", "约 100 分钟", "¥5,880（指定席）"],
              ["新千岁机场", "JR，在南千岁站换乘", "约 90 分钟", "¥4,230（指定席）"],
              ["札幌（New Otani Inn）", "Resort Liner 巴士，需预订", "7:50 → 10:50／10:55", "¥7,000"],
              ["新千岁机场", "Resort Liner 巴士，需预订", "10:00 → 12:05", "¥6,000"],
              ["富良野", "Powder Belt Liner 巴士，需预订", "每天，12 月 2 日至 3 月 30 日", "¥5,500"],
              ["Tomamu 站 → 酒店", "免费接驳巴士，配合每班列车", "约 5 分钟", "免费"],
            ],
            note: (
              <>
                {CHECKED}确认。{src(HOTEL_ACCESS, "Tomamu The Tower，交通")}；{src(ACCESS, "星野 TOMAMU 度假村，交通")}；
                {src(JRH_FARE_URL, "JR 北海道，票价表")}（札幌 ¥5,880）；{src(JRH_TOMAMU_PDF, "JR 北海道，Tomamu 站公告")}（机场 ¥4,230）；
                {src(BUS_URL, "2026-27 冬季 Resort Liner")}。
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "札幌 ⇔ Tomamu 接驳巴士 →" },
            { href: RAIL_PASS_URL, label: "北海道铁路周游券（可坐到 Tomamu）→" },
            { href: ESIM_URL, label: "日本 eSIM →" },
          ],
        },
        {
          label: "村内设施",
          title: "冰之村有哪些设施（冰之酒店、冰酒吧）？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>十余座冰屋及各类体验设施：冰酒吧（Ice Bar）、可以住宿的冰之酒店、冰之教堂、滑冰场和冰滑梯。</strong>门票包含村内游览、冰滑梯体验，以及在指定时段参观冰之酒店和冰之教堂；饮料、餐点、滑冰鞋租赁和住宿需要另外付费。
            </p>
          ),
          table: {
            head: ["设施", "期间（2026-27）", "价格／时间"],
            rows: [
              ["结论：需要提前安排的是冰酒吧和冰之酒店", "酒吧 12 月 20 日起；酒店 1 月 20 日至 2 月 20 日", "饮料 ¥1,500 起；酒店每人每晚 ¥28,000"],
              ["冰酒吧", "2026 年 12 月 20 日起", "用冰杯盛装的饮料 ¥1,500 起；17:00 至 22:00"],
              ["冰之酒店（住宿）", "2027 年 1 月 20 日至 2 月 20 日", "每人 ¥28,000；21:40 至 8:00；免费参观 17:00 至 17:20、18:20 至 19:20、20:20 至 21:00"],
              ["冰之下午茶（在冰之酒店内）", "2027 年 1 月 20 日至 2 月 20 日", "每人 ¥7,500，需预订；17:30 或 19:30"],
              ["冰之教堂", "2027 年 1 月 20 日至 2 月 14 日", "参观 20:30 至 21:55；免费音乐会 20:00 至 20:15"],
              ["冰之餐厅", "2026 年 12 月 20 日起", "冰山马赛鱼汤和冰之芝士火锅，价格为 ¥1,500"],
              ["滑冰场", "开放期间", "滑冰鞋租赁 ¥1,000"],
              ["冰滑梯、冰之儿童圆顶屋、冰之博物馆、冰之邮局", "2026 年 12 月 20 日起", "含在门票内／明信片 ¥250 起"],
            ],
            note: (
              <>
                {CHECKED}确认。{src(OFFICIAL, "星野 TOMAMU 度假村，冰之村")}。冰之甜点店、摄影棚和服装店将于 12 月 30 日起营业。
              </>
            ),
          },
          ctas: [
            { href: HOTELS_URL, label: "入住 Tomamu 度假村（免费入场）→" },
            { href: SKI_BUS_URL, label: "札幌–Tomamu 滑雪巴士＋缆车票 →" },
          ],
        },
      ]}
      sameDay={{
        heading: "冰之村夜游及周边行程推荐",
        intro: "以冰之村为最后一站的一日游、可携带滑雪装备的巴士，以及可乘坐火车的周游券。",
        tours: [
          withKlookLocale(lakeShikotsuTomamuIceVillageDayTour, LOCALE, {
            title: "支笏湖冰涛节＆星野 TOMAMU 冰之村一日游",
            desc: "从札幌出发，全程 10 小时，一次游览冰涛节和星野 TOMAMU 度假村的冰之村。费用不含冰涛节门票",
          }),
          withKlookLocale(tomamuSkiBusLiftTicket, LOCALE, {
            title: "札幌–Tomamu 滑雪巴士含缆车票",
            desc: "札幌往返星野 TOMAMU 度假村的滑雪巴士，一日缆车票在车上发放",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR 北海道铁路周游券",
            desc: "JR 北海道铁路周游券分为连续使用型和日期自选型两种。从新千岁机场入境、仅在北海道境内旅行而不前往本州的行程，可以比较这张周游券的价格",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          同一趟旅行也安排滑雪吗？请看<Link href="/guides/attractions/tomamu-lift-ticket" hrefLang="en" style={linkStyle}>Tomamu 缆车票价格（英文）</Link>（线上价格 ¥9,200）。其他冬季夜晚和一日行程，<Link href="/zh-cn/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日游</Link>比较了札幌出发的巴士一日游，<Link href="/guides/attractions/hokkaido-5-day-winter-itinerary" hrefLang="en" style={linkStyle}>北海道冬季 5 天行程（英文）</Link>介绍了在哪一晚安排度假村住宿更合适，<Link href="/zh-cn/guides/attractions/japan-winter-itinerary" style={linkStyle}>日本冬季行程</Link>则覆盖整个行程。如果从富良野前往，请参考<Link href="/zh-cn/guides/transport/sapporo-to-furano" style={linkStyle}>札幌到富良野交通</Link>以及上文介绍的 Powder Belt Liner。
        </p>
      }
      faq={[
        {
          q: "星野 TOMAMU 冰之村什么时候开放？",
          a: `2026 年 12 月 20 日至 2027 年 3 月 10 日（暂定），每天晚上 17:00 至 22:00，最晚入场时间 21:30。冰之酒店和冰之教堂 2027 年 1 月 20 日起开放。${CHECKED}确认。`,
        },
        {
          q: "不住酒店也能去星野 TOMAMU 冰之村吗？",
          a: "可以。当日游客的门票为 ¥600（7 岁及以上，含税）。Tomamu The Tower 和 RISONARE Tomamu 的住客免费入场，部分套餐除外。",
        },
        {
          q: "从札幌怎么去 Tomamu？",
          a: "坐特急十胜号或大空号，约 100 分钟，含指定席 ¥5,880。全车均为指定席，Tomamu 站没有售票窗口，请提前买好回程车票。从车站乘坐免费接驳巴士到酒店约需 5 分钟。需预订的 Resort Liner 巴士 7:50 从札幌发车（¥7,000）。",
        },
        {
          q: "可以住在 Tomamu 的冰之酒店吗？",
          a: "可以，2027 年 1 月 20 日至 2 月 20 日，每人每晚 ¥28,000（21:40 至 8:00，提供防寒睡袋）。指定时段可以免费参观冰之酒店。",
        },
        {
          q: "可以从札幌当天往返冰之村吗？",
          a: "可以，往返可乘坐火车，也可以参加一日游。从 Tomamu 开往札幌的 Resort Liner 末班巴士于 15:50 发车，早于冰之村 17:00 的开放时间，所以晚上去不能坐这班巴士。Klook 提供从札幌出发、游览支笏湖和冰之村的一日游产品。",
        },
      ]}
      related={[
        { href: "/guides/attractions/tomamu-lift-ticket", title: "Tomamu 缆车票价格 2026-27（英文）" },
        { href: "/zh-cn/guides/attractions/hokkaido-winter-tours", title: "北海道冬季一日游 2026-27：札幌出发旭山动物园、美瑛青池、小樽怎么选" },
        { href: "/guides/attractions/hokkaido-5-day-winter-itinerary", title: "北海道冬季 5 天行程（英文）" },
        { href: "/zh-cn/guides/transport/sapporo-to-furano", title: "札幌到富良野 交通 攻略 2026-27：巴士、JR 与冬季滑雪巴士" },
      ]}
      banner={{
        title: "在 Tomamu 度过冬季夜晚",
        desc: "入住度假村即可免费进入冰之村，步行很快就能到达。",
        label: "查看冰之村一日游 →",
      }}
    />
  );
}
