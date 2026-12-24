import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookLink from "../../../../components/KlookLink";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import {
  fujitenSnowFunOishiParkTour,
  kawaguchikoHotel,
  kawaguchikoPrivateDayTour,
  yetiSkiDayTrip,
  type KlookSameDayCard,
} from "../../../../lib/klook-links";
import { fujitenLiftTicket, mtFujiPanoramicRopewayTicket } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/fujiten-lift-ticket) as of 2026-12-23 (task
// jtk-20261224-TR02): same answer, stats, verdict, four sections (price, entrance fee, opening, shuttle bus)
// with their tables, same-day cards, links, five FAQ, related cards and banner, in the same order. Every
// figure is the English page's, read from fujiten.net (and the Fujikyu shuttle page it links) on 16 Dec 2026
// (shuttle 5 Dec 2026); nothing is added. Title terms: 富士天滑雪场, 缆车票, 价格 (gltjp zh-hans,
// haveagood-holiday zh-CN). Product names follow /zh-cn/guides/attractions/tokyo-snow-day-trip.
// Klook keeps aid=119070 (no spare ad id on 23 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/fujiten-lift-ticket";
const CHECKED = dateLabel("2026-12-16", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-05", LOCALE);
const OFFICIAL = "https://www.fujiten.net/charges/";
const TOP_URL = "https://www.fujiten.net/";
const KIDS_URL = "https://www.fujiten.net/slopeguide/childrenisland/";
const VIEW_LIFT_URL = "https://www.fujiten.net/slopeguide/observation/";
const HOURS = "https://www.fujiten.net/access/";
const BUS_URL = "https://www.fujikanko-travel.jp/fujiten_bus/";
const TOUR_URL = klookFor(fujitenSnowFunOishiParkTour.url, LOCALE);
const LIFT_URL = klookFor(fujitenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const mutedLink = { color: "var(--text-muted)" } as const;

const fujitenSameDayCards: KlookSameDayCard[] = [
  {
    kind: "一日游",
    label: "富士天＆大石公园玩雪一日游（欣赏富士山景）",
    why: "从东京乘巴士出发，在富士天玩雪，再到大石公园欣赏富士山景，一次预订即可，不用开车，也不用配合接驳车时刻。",
    ctaLabel: "查看富士天玩雪一日游 →",
    url: TOUR_URL,
  },
  {
    kind: "一日游",
    label: "东京出发河口湖定制包车一日游",
    why: "由司机兼导游带你游览山下的湖区，可以按自己的时间把富士天安排进行程。",
    ctaLabel: "查看河口湖包车一日游 →",
    url: klookFor(kawaguchikoPrivateDayTour.url, LOCALE),
  },
  {
    kind: "酒店",
    label: "河口湖酒店（Kawaguchiko Hotel）",
    why: "住在河口湖畔，早上可以最早到达雪场；河口湖站的接驳车 9:50 发车。",
    ctaLabel: "查看河口湖酒店 →",
    url: klookFor(kawaguchikoHotel.url, LOCALE),
  },
];

export default function ZhCnFujitenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="富士天滑雪场缆车票"
      title="富士天滑雪场缆车票价格 2026-27：入场费与开放日期"
      description="河口湖附近的富士天滑雪场（Fujiten Snow Resort）缆车票价格：成人一日票工作日 ¥5,800、周末 ¥6,800；儿童雪上乐园入场费 ¥1,400；预计 12 月下旬开放。"
      h1={<>富士天滑雪场缆车票价格 2026-27：<br />入场费、开放日期与河口湖接驳车</>}
      subtitle="2026-27 雪季在河口湖附近的富士山滑雪场玩一天要花多少钱？本文按工作日、周末和夜场整理。"
      badges={[`${CHECKED}核实`, "工作日 ¥5,800", "12 月下旬开放"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富士天滑雪场（ふじてんスノーリゾート，Fujiten Snow Resort）2026-27 雪季{" "}
            <strong>成人一日缆车票工作日 ¥5,800</strong>，周末、节假日和年末年初 ¥6,800（7 个特定日 ¥7,300），另加可退还的 IC 卡押金 ¥500。滑雪场本身不收门票；需要付<strong>入场费</strong>的有两处：儿童雪上乐园 Chibikko Ai Land <strong>¥1,400</strong>（持一日票免费），以及富士山观景缆车往返 ¥3,300。富士天于 2026 年 12 月 16 日表示，预计<strong>于 2026 年 12 月下旬开放滑雪</strong>，雪季持续到 2027 年 4 月上旬。
          </p>
          <p className={styles.bodyText}>
            儿童（4 岁至小学生）一日票为 ¥4,000 和 ¥5,500。夜场滑雪（16:00～21:00）从 12 月 26 日开始，票价 ¥3,000。河口湖站出发的接驳车往返 ¥4,400。信息来源：富士天滑雪场官网，{CHECKED}核实。
          </p>
        </>
      }
      main={{ href: TOUR_URL, label: "在 Klook 预订东京出发富士天玩雪一日游 →" }}
      stats={[
        { label: "一日票（工作日）", value: "¥5,800" },
        { label: "一日票（周末）", value: "¥6,800" },
        { label: "儿童雪上乐园", value: "¥1,400" },
        { label: "开放", value: "2026 年 12 月下旬" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>尽量选择工作日前往：一日票便宜 ¥1,000，停车也免费；周末停车费每辆车 ¥1,000。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "富士天滑雪场 2026-27 缆车票价格是多少？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下为 2026-27 雪季售票处价格。儿童指 4 岁至小学生，长者指 60 岁及以上；3 岁及以下幼儿由家长陪同可免费乘坐。特定日为 1 月 9 日、10 日和 2 月 11 日、13 日、20 日、21 日、23 日。
            </p>
          ),
          table: {
            head: ["票种（成人）", "工作日", "周末／年末年初", "特定日"],
            rows: [
              ["结论：成人一日票", "¥5,800", "¥6,800", "¥7,300"],
              ["一日票（9:00～16:30）", "¥5,800", "¥6,800", "¥7,300"],
              ["4 小时票", "¥4,800", "¥5,800", "¥6,300"],
              ["超级一日票（含夜场）", "—", "¥7,800", "¥8,300"],
              ["夜场票（16:00～21:00）", "—", "¥3,000", "¥3,000"],
              ["一日票（儿童）", "¥4,000", "¥5,500", "¥6,000"],
              ["一日票（60 岁及以上）", "¥5,000", "¥6,300", "¥6,800"],
            ],
            note: (
              <>
                最后核实：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>。{" "}
                每张缆车票另加 IC 卡押金 ¥500。
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={LIFT_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  在 Klook 查看富士天缆车票 →
                </KlookLink>
              </div>
              <KlookSameDayCards heading="同一天在富士天：一日游、包车或湖畔酒店" cards={fujitenSameDayCards} />
            </>
          ),
        },
        {
          label: "入场费",
          title: "富士天滑雪场入场费是多少？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              富士天的价格页面没有列出滑雪场本身的门票，只需支付你使用的缆车、雪上乐园或观景缆车费用。Chibikko Ai Land（儿童雪橇、玩雪区和初级雪道）每人 ¥1,400，持一日票可在 16:30 前免费使用；不滑雪的游客可以乘坐富士山观景缆车，往返 ¥3,300。
            </p>
          ),
          table: {
            head: ["入场费", "价格", "备注"],
            rows: [
              ["结论：Chibikko Ai Land 雪上乐园", "每人 ¥1,400", "成人与儿童同价；3 岁及以下免费；持一日票、超级一日票、超级午后票或季票免费"],
              ["富士山观景缆车与观景台", "往返 ¥3,300", "成人与儿童同价；3 岁及以下免费；售票 8:30～15:30，上行末班 15:45；7 个特定日不运行"],
              ["雪橇租赁（Chibikko Ai Land）", "¥1,000", "可自带雪橇；不可使用金属或木制雪橇"],
              ["停车场", "每辆车 ¥1,000", "周末、节假日和 12 月 26 日～1 月 3 日；工作日和 15:00 后免费"],
            ],
            note: (
              <>
                最后核实：{CHECKED}。{" "}
                <a href={KIDS_URL} target="_blank" rel="noopener" style={mutedLink}>{KIDS_URL}</a>、{" "}
                <a href={VIEW_LIFT_URL} target="_blank" rel="noopener" style={mutedLink}>{VIEW_LIFT_URL}</a>、{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>。4 小时票和单次票不含 Chibikko Ai Land；普通缆车票不能往返乘坐观景缆车。
              </>
            ),
          },
          ctas: [{ href: TOUR_URL, label: "预订东京出发富士天玩雪一日游 →" }],
        },
        {
          label: "开放日期",
          title: "富士天滑雪场 2026-27 雪季什么时候开放？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026 年 12 月下旬。{CHECKED}，富士天官网首页显示预计于 12 月下旬开放 2026-27 雪季，尚未公布具体日期，并于 2027 年 4 月上旬结束。在此之前只有富士山观景缆车和观景台运行（12 月 5 日起，不能滑雪）。缆车运行时间为 9:00～16:30（特定日 8:30 起）。
            </p>
          ),
          table: {
            head: ["2026-27 雪季", "日期", "时间"],
            rows: [
              ["结论：开放滑雪", "2026 年 12 月下旬（预计，尚未公布日期）", "缆车 9:00～16:30"],
              ["仅观景缆车与观景台", "2026 年 12 月 5 日起", "9:00～16:30"],
              ["夜场滑雪", "2026 年 12 月 26 日～2027 年 3 月 7 日：周六、周日、节假日、12 月 26～30 日和 1 月 2～3 日（12 月 31 日、1 月 1 日除外）", "16:00～21:00"],
              ["特定日（8:30 开始）", "2027 年 1 月 9 日、10 日；2 月 11 日、13 日、20 日、21 日、23 日", "缆车 8:30～16:30"],
              ["雪季结束", "2027 年 4 月上旬", "—"],
            ],
            note: (
              <>
                最后核实：{CHECKED}。{" "}
                <a href={TOP_URL} target="_blank" rel="noopener" style={mutedLink}>{TOP_URL}</a>、{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={mutedLink}>{OFFICIAL}</a>。价格页面仍写着“12 月中旬”，首页的 12 月下旬公告是更新的信息。
              </>
            ),
          },
        },
        {
          label: "接驳车",
          title: "河口湖站有巴士去富士天滑雪场吗？",
          stay22: "kawaguchikoStation",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              有。富士天的{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>交通页面</a>
              介绍了一班付费接驳车：4 岁及以上一律往返 ¥4,400，不售单程票，运行期间为 2026 年 12 月 25 日至 2027 年 2 月 28 日。停车场工作日免费，周末、节假日和 12 月 26 日～1 月 3 日每辆车 ¥1,000。接驳车从河口湖站出发，前一晚住在湖畔就能赶上第一班车。我们的{" "}
              <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>
                河口湖富士山景观旅馆（英文）
              </Link>
              比较了 11 家旅馆，两人含晚餐和早餐 ¥28,600 起。
            </p>
          ),
          table: {
            head: ["河口湖站接驳车", "票价", "时刻"],
            rows: [
              ["结论：往返，4 岁及以上", "¥4,400", "2026 年 12 月 25 日～2027 年 2 月 28 日"],
              ["河口湖站 → 富士天", "已含", "9:50、11:15"],
              ["富士天 → 河口湖站", "已含", "15:45、16:45"],
            ],
            note: (
              <>
                最后核实：{CHECKED}。{" "}
                <a href={BUS_URL} target="_blank" rel="noopener" style={mutedLink}>{BUS_URL}</a>。运营方未公布车程时间。
              </>
            ),
          },
          ctas: [{ href: LIFT_URL, label: "在 Klook 购买富士天缆车票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一天：富士山周边更多玩法",
        intro: "富士天位于富士五湖附近，以下行程可以安排在同一次旅行中。",
        tours: [
          withKlookLocale(yetiSkiDayTrip, LOCALE, {
            title: "富士山二合目 Yeti 滑雪一日游",
            desc: "缆车票、滑雪装备和东京出发的巴士一次预订，含团体滑雪课程（不含单板滑雪课程）",
          }),
          withKlookLocale(mtFujiPanoramicRopewayTicket, LOCALE, {
            title: "河口湖～富士山全景缆车往返票",
            desc: "从河口湖往返天上山（咔嚓咔嚓山）观景台，可以欣赏富士山景",
          }),
          withKlookLocale(kawaguchikoPrivateDayTour, LOCALE, {
            title: "东京出发河口湖定制包车一日游",
            desc: "按你选择的景点安排、由英语导游带领的河口湖北岸包车一日游，不用配合巴士时刻表",
          }),
        ],
      }}
      links={
        <>
          <p className={styles.bodyText}>
            <strong>出发前：</strong>很多普通旅行保险如果没有加保冬季运动，不赔付单板滑雪和双板滑雪，部分保单也不赔付在指定雪道以外滑行，去富士山雪场前请先确认你的保单。请参考{" "}
            <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅行保险</Link>。
          </p>
          <p className={styles.bodyText}>
            山下的湖区请参考 <Link href="/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>东京出发河口湖一日游</Link>和{" "}
            <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>东京出发富士山一日游（英文）</Link>。其他滑雪场请看{" "}
            <Link href="/zh-cn/guides/attractions/tokyo-snow-day-trip" style={linkStyle}>东京近郊滑雪一日游</Link>；湖区交通请看{" "}
            <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>。
          </p>
        </>
      }
      faq={[
        {
          q: "富士天滑雪场 2026-27 缆车票价格是多少？",
          a: `2026-27 雪季成人一日票工作日 ¥5,800，周末、节假日和年末年初 ¥6,800，7 个特定日 ¥7,300，另加可退还的 IC 卡押金 ¥500。${CHECKED}核实。`,
        },
        {
          q: "富士天滑雪场要收入场费吗？",
          a: `滑雪场本身不收门票。Chibikko Ai Land 雪上乐园每人 ¥1,400（持一日票免费，3 岁及以下免费），富士山观景缆车往返 ¥3,300。${CHECKED}核实。`,
        },
        {
          q: "富士天滑雪场 2026-27 雪季什么时候开放？",
          a: "富士天预计于 2026 年 12 月下旬开放滑雪，2027 年 4 月上旬结束；截至 2026 年 12 月 16 日尚未公布具体日期。观景缆车和观景台从 12 月 5 日起运行。",
        },
        {
          q: "富士天接驳车免费吗？",
          a: `不免费。河口湖站出发的接驳车 4 岁及以上一律往返 ¥4,400，运行期间为 2026 年 12 月 25 日至 2027 年 2 月 28 日。${BUS_CHECKED}核实。`,
        },
        {
          q: "有夜场滑雪吗？",
          a: "有。2026 年 12 月 26 日至 2027 年 3 月 7 日的周末和节假日，以及 12 月 26～30 日和 1 月 2～3 日，16:00～21:00 开放。夜场票 ¥3,000。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/tokyo-snow-day-trip", title: "东京近郊滑雪一日游" },
        { href: "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日游" },
        { href: "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets", title: "富士山全景缆车" },
        { href: "/guides/attractions/karuizawa-prince-ski-lift-ticket", title: "轻井泽王子滑雪场缆车票（英文）" },
      ]}
      banner={{
        title: "面朝富士山滑雪",
        desc: "含东京出发巴士和大石公园富士山景的富士天玩雪一日游。",
        label: "查看富士天玩雪一日游 →",
      }}
    />
  );
}
