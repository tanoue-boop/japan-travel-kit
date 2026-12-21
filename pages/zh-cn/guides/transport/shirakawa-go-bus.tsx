import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hokurikuArchPass,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoLineBusTicket,
  shirakawagoLightUpTakayamaDayTour,
  takayamaShirakawagoOneDayBusTour,
} from "../../../../lib/klook-links";
import { jrTakayamaHokurikuAreaPass, takayamaShirakawagoHighwayBusTicket } from "../../../../lib/klook-links-a35";

// Simplified Chinese (Singapore / Malaysia) edition of /guides/transport/shirakawa-go-bus, as of 2026-12-22
// (task jtk-20261222-TR02). Same answer, stats, verdict, five sections (two tables), CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every fare, time, date
// and source is the English page's (Nohi Bus, Hokutetsu and light-up pages read 8 Dec 2026); nothing added
// and no first-hand claims. Title term: 白川乡巴士 预约, with 金泽, 高山, 时刻表 and 攻略 (task search terms).
// Names as on the zh-cn shirakawago-winter-light-up page: 白川乡, 合掌村, 浓飞巴士, 北陆铁道.
// "Non-reserved" runs are 无需预约的班次 (not JR 自由席); 点灯 only for the event, lights are 夜间亮灯.
// Klook ad id: the spare list in data/klook-adids.json was empty on 22 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/shirakawa-go-bus";
const CHECKED_ISO = "2026-12-08";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";
const HOKUTETSU = "https://www.hokutetsu.co.jp/highway-bus/takayama/";
const HOKUTETSU_NAGOYA = "https://www.hokutetsu.co.jp/highway-bus/shirakawa/";
const DEC_TIMETABLE = "https://www.nouhibus.co.jp/261020-2/";
const LIGHTUP_NOHI = "https://www.nouhibus.co.jp/shirakawa_lightup_2027en/";
const LIGHTUP_HOKUTETSU = "https://www.hokutetsu.co.jp/news/shirakawago-lightup2027/";
const JRPASS = "https://japanrailpass.net/en/about_jrp/route/";

const BUS_URL = klookFor(takayamaShirakawagoHighwayBusTicket.url, LOCALE);
const LINE_URL = klookFor(shirakawagoLineBusTicket.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const TAKAYAMA_TOUR_URL = klookFor(takayamaShirakawagoOneDayBusTour.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const LIGHTUP_TOUR_URL = klookFor(shirakawagoLightUpTakayamaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const bookCtas = [
  { href: BUS_URL, label: "在 Klook 查看高山–白川乡预约制巴士 →" },
  { href: LINE_URL, label: "在 Klook 查看白川乡线无需预约的班次车票 →" },
  { href: KANAZAWA_TOUR_URL, label: "在 Klook 查看金泽出发白川乡一日游 →" },
  { href: TAKAYAMA_TOUR_URL, label: "在 Klook 查看高山出发白川乡一日游 →" },
  { href: TAKAYAMA_PASS_URL, label: "高山北陆地区周游券（含巴士）→" },
  { href: ARCH_URL, label: "北陆拱型铁路周游券（东京–金泽列车）→" },
  { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
];

export default function ZhCnShirakawaGoBusPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="白川乡巴士"
      title="白川乡巴士 预约 2026：金泽、高山出发时刻表与票价攻略"
      description="白川乡巴士 预约攻略：金泽出发 ¥2,900、75～85 分钟、每天 11 班，全部预约制；高山出发 ¥2,900、约 50 分钟。另介绍预约方式、JR Pass 与点灯巴士。"
      h1="白川乡巴士 预约 2026：金泽、高山出发时刻表与票价攻略"
      subtitle="从金泽、高山前往白川乡合掌村的高速巴士：2026 年 12 月 1 日起的票价、车程、每天班次、预约方式，以及 2027 年 1 月点灯活动当晚有哪些变化。"
      badges={[`${CHECKED} 核实`, "金泽或高山出发 ¥2,900", "金泽班次：全部预约制"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            从金泽乘巴士到白川乡，<strong>单程 ¥2,900，车程 75～85 分钟</strong>，每天 11 班，所有座位都必须提前预约。从高山出发同样是{" "}
            <strong>¥2,900，约 50 分钟</strong>，每天 16 个往返；部分班次需要预约，其余为无需预约的班次。
          </p>
          <p className={styles.bodyText}>
            冬季降雪以及排队进入村内停车场的车流，可能使巴士延误 2 小时以上。点灯活动日（2027 年 1 月 11、17、24、31 日）从村里发出的末班车在 17:30–17:55，早于亮灯结束的 19:30，所以回程要乘夜间亮灯巴士。{CHECKED}在{" "}
            <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>浓飞巴士</a>和{" "}
            <a href={HOKUTETSU} target="_blank" rel="noopener" style={linkStyle}>北陆铁道</a>官网核实。
          </p>
        </>
      }
      main={{ href: BUS_URL, label: "在 Klook 查看高山–白川乡巴士 →" }}
      stats={[
        { label: "金泽 ⇄ 白川乡", value: "¥2,900，75～85 分钟" },
        { label: "高山 ⇄ 白川乡", value: "¥2,900，约 50 分钟" },
        { label: "班次（金泽）", value: "每天 11 班，全部预约制" },
        { label: "从村里发出的末班车", value: "往高山 17:30，往金泽 17:55" },
      ]}
      verdict={
        <>
          <strong>简单来说：</strong>从金泽出发，在 Japan Bus Online 或北陆铁道最早提前 1 个月预约座位；从高山出发，可以预约预约制班次，或用手机车票乘无需预约的班次。想看点灯，请改订夜间亮灯巴士或一日游。
        </>
      }
      sections={[
        {
          label: "时刻表与票价",
          title: "从金泽怎么乘巴士去白川乡？",
          stay22: "takayama",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              在金泽站西口（4 号乘车处）乘高速巴士：单程 ¥2,900，车程 75～85 分钟，首班 8:00、最后一班 16:00 发车。高山线由北陆铁道和浓飞巴士每天运行 9 班，名古屋线由北陆铁道和名铁另外运行 2 班；全部为预约制。
            </p>
          ),
          table: {
            head: ["线路（单程）", "成人票价", "车程", "每天班次", "预约方式"],
            rows: [
              ["简单来说：金泽或高山 → 白川乡", "¥2,900", "75～85 分钟／约 50 分钟", "11／16", "金泽：需预约；高山：部分班次预约制"],
              ["金泽站 → 白川乡", "¥2,900", "75～85 分钟", "11 班（8:00–16:00）", "预约制：Japan Bus Online、北陆铁道网站或 076-234-0123"],
              ["白川乡 → 金泽站", "¥2,900", "75～85 分钟", "11 班（末班 17:55）", "预约制，提前 1 个月开放"],
              ["高山浓飞巴士中心 → 白川乡", "¥2,900", "约 50 分钟", "16 个往返", "预约制班次网上预约；无需预约的班次用浓飞巴士手机车票或 Klook"],
              ["白川乡 → 高山", "¥2,900", "约 50–70 分钟", "末班 17:30（18:35 到达）", "同上"],
              ["高山 → 金泽（直达，2026 年 12 月 1 日新增）", "¥4,400", "2 小时（9:10 → 11:10）", "每个方向 1 班", "预约制；不停靠白川乡"],
              ["白川乡 → 富山／高冈", "¥2,400／¥2,200", "见时刻表", "3／5", "大多为预约制"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "浓飞巴士时刻表与票价")}、
                {ext(DEC_TIMETABLE, "浓飞巴士 2026 年 12 月 1 日时刻表调整")}、
                {ext(HOKUTETSU, "北陆铁道白川乡–高山线")}、
                {ext(HOKUTETSU_NAGOYA, "北陆铁道白川乡–名古屋线")}。浓飞巴士自 2026 年 12 月 1 日起将金泽–白川乡票价调整为 ¥2,900；北陆铁道的票价表仍显示 ¥2,800。未满 6 岁儿童不占座免费（每名成人限 1 名）。
              </>
            ),
          },
        },
        {
          label: "预约",
          title: "白川乡巴士需要预约吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                从金泽出发需要：金泽与白川乡之间的每班巴士都是对号入座，乘车日 1 个月前的同一天开放预约。可以在{" "}
                <a href="https://www.japanbusonline.com/" target="_blank" rel="noopener" style={linkStyle}>Japan Bus Online</a>{" "}
                （浓飞巴士链接的英文预约网站；北陆铁道链接的是日文版 Hassha Orai Net）预约，或致电北陆铁道（076-234-0123，8:00–18:00）。超过付款期限仍未付款的预约会被自动取消。
              </p>
              <p className={styles.bodyText}>
                从高山出发，只有时刻表上标有 R 的班次需要预约；其余为无需预约的班次，按先到先上的顺序乘车，浓飞巴士提供这些班次的手机车票。Klook 上既可以买预约制高速巴士座位，也可以买白川乡线无需预约的班次车票。高山北陆地区周游券可以乘坐这些巴士，但预约制班次仍需另外预约座位。
              </p>
            </>
          ),
          ctas: bookCtas,
        },
        {
          label: "JR Pass",
          title: "高山–白川乡巴士可以用 JR Pass 吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                不可以。全国版 JR Pass 只能乘 JR 的普通线路巴士，不能乘高速巴士；白川乡巴士由浓飞巴士、北陆铁道等非 JR 公司运营，所以每趟要付 ¥2,900。北陆拱型铁路周游券也只能乘列车，{" "}
                <Link href="/zh-cn/guides/transport/kansai-hokuriku-area-pass" style={linkStyle}>关西&amp;北陆地区铁路周游券</Link>{" "}
                同样如此：可以从大阪或京都到金泽，但不能乘巴士。包含巴士的是{" "}
                <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陆地区周游券（英文）</Link>
                （5 天 ¥19,800），可乘高山、白川乡、金泽、富山之间的巴士。
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                最近核实日期：{CHECKED_ISO}。来源：{ext(JRPASS, "JAPAN RAIL PASS 适用范围")}。
              </p>
            </>
          ),
        },
        {
          label: "点灯 2027",
          title: "冬季点灯活动该乘巴士还是参加一日游？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              乘夜间亮灯巴士或参加一日游。2027 年 1 月 11、17、24、31 日的点灯活动在 17:30–19:30 举行，需要提前取得入场券；目前没有公布线路巴士加开班次，浓飞巴士也表示活动结束后没有返回高山的线路巴士。
            </p>
          ),
          table: {
            head: ["方式（点灯活动日）", "价格", "时间", "预约"],
            rows: [
              ["简单来说：预约夜间亮灯巴士或一日游", "¥13,000 起（高山）", "当晚返回", "网上预约；座位有限"],
              ["浓飞巴士高山出发夜间亮灯巴士（A／C／含观景台 B）", "¥13,000／¥14,000／¥16,000", "14:40–15:40 出发，20:20–20:45 返回", "仅限官网，每笔最多 6 人，不设候补"],
              ["北陆铁道金泽出发夜间亮灯巴士（含观景台入场券）", "¥18,500（儿童 ¥16,500）", "14:30 → 21:50，在村内停留 3 小时 20 分钟", "网站或电话，每笔最多 4 人"],
              ["线路巴士（仅白天游览）", "¥2,900", "末班车 17:30（往高山）、17:55（往金泽）", "亮灯结束前发车；无法入场参加活动"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(LIGHTUP_NOHI, "浓飞巴士 2027 夜间亮灯巴士")}、
                {ext(LIGHTUP_HOKUTETSU, "北陆铁道 2027 夜间亮灯巴士")}。已于 2026 年 10 月 13 日至 11 月 2 日之间开放预订；取消后空出的座位会重新出现在预订页面。
              </>
            ),
          },
          ctas: [
            { href: LIGHTUP_TOUR_URL, label: "在 Klook 查看高山出发夜间亮灯巴士一日游 →" },
            { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
          ],
        },
        {
          label: "冬季",
          title: "白川乡巴士冬季运行吗？",
          body: (
            <p className={styles.bodyText}>
              运行，整个冬季都按同一份时刻表运行。浓飞巴士提醒，降雪、高速公路封闭以及排队进入村内停车场的车流，可能使到达和发车都延误 2 小时以上，所以之后要换乘火车或其他巴士时，请预留时间。12 月 29 日至 1 月 3 日按周末时刻表运行，五箇山菅沼站只在 4 月至 11 月停靠。
            </p>
          ),
        },
      ]}
      sameDay={{
        heading: "同一趟行程：高山、白川乡与金泽",
        intro: "参加导游团，一次预订就能走完这条路线；夜间亮灯一日游当晚送你回来。",
        tours: [
          withKlookLocale(takayamaShirakawagoOneDayBusTour, LOCALE, {
            title: "高山出发 高山与白川乡巴士一日游",
            desc: "Klook 另一个高山出发的行程，不绕去五箇山，一天游览合掌村和高山老街",
          }),
          withKlookLocale(shirakawagoLightUpTakayamaDayTour, LOCALE, {
            title: "高山出发 白川乡点灯巴士一日游",
            desc: "冬季点灯活动日的行程，商品页标注 5～5.5 小时，可选择参观合掌造民家园或荻町城迹观景台",
          }),
          withKlookLocale(jrTakayamaHokurikuAreaPass, LOCALE, {
            title: "JR 高山北陆地区周游券（5 天）",
            desc: "从大阪或名古屋出发，5 天内前往高山、白川乡、金泽和富山，含途经白川乡的浓飞巴士与世界遗产巴士",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          行程的其他部分，请看{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山与白川乡一日游攻略（英文）</Link>、
          <Link href="/zh-cn/guides/attractions/shirakawago-winter-light-up" style={linkStyle}>白川乡点灯 2027 攻略</Link>、
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金泽 2 天行程（英文）</Link>和{" "}
          <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陆地区周游券（英文）</Link>。
          想把巴士排进{" "}
          <Link href="/guides/attractions/takayama-3-day-itinerary" hrefLang="en" style={linkStyle}>高山 3 天行程（英文）</Link>，第 2 天去白川乡、第 3 天前往金泽或名古屋，请看这份带时间的行程。冬季从东京前往大阪、途经金泽的话，{" "}
          <Link href="/guides/attractions/hokuriku-winter-itinerary" hrefLang="en" style={linkStyle}>金泽与白川乡冬季 5 天行程（英文）</Link>把巴士安排在第 3 天。
          另一天想看北阿尔卑斯山，可乘{" "}
          <Link href="/guides/attractions/shinhotaka-ropeway-tickets" hrefLang="en" style={linkStyle}>新穗高缆车（英文）</Link>，成人往返 ¥3,800，每 30 分钟一班。
        </p>
      }
      faq={[
        {
          q: "从金泽怎么乘巴士去白川乡？",
          a: `在金泽站西口乘高速巴士：单程 ¥2,900（浓飞巴士 2026 年 12 月 1 日起的票价），车程 75～85 分钟，8:00–16:00 之间每天 11 班。所有座位都需预约。${CHECKED}核实。`,
        },
        {
          q: "白川乡巴士需要预约吗？",
          a: "从金泽出发需要：所有班次都是预约制，可提前 1 个月通过 Japan Bus Online 或致电北陆铁道预约。从高山出发，只有标有 R 的班次需要预约，其余为无需预约的班次。",
        },
        {
          q: "高山到白川乡的巴士多少钱？",
          a: "2026 年 12 月 1 日起单程 ¥2,900，约 50 分钟，每天 16 个往返。高山到金泽为 ¥4,400。",
        },
        {
          q: "高山–白川乡巴士可以用 JR Pass 吗？",
          a: "不可以。JR Pass 只能乘 JR 的普通线路巴士，白川乡巴士由浓飞巴士、北陆铁道等非 JR 公司运营。高山北陆地区周游券则包含这些巴士。",
        },
        {
          q: "可以乘普通线路巴士去看白川乡点灯吗？",
          a: "晚上的活动不行。村里的末班车 17:30（往高山）和 17:55（往金泽）发车，早于亮灯结束的 19:30，而且入场需要提前取得入场券。请预约高山或金泽出发的夜间亮灯巴士，或参加夜间亮灯一日游。",
        },
      ]}
      related={[
        { href: "/guides/attractions/takayama-shirakawago-tour", title: "高山与白川乡一日游（英文）" },
        { href: "/zh-cn/guides/attractions/shirakawago-winter-light-up", title: "白川乡点灯 2027：日期、预约与夜间亮灯巴士" },
        { href: "/guides/attractions/kanazawa-2-day-itinerary", title: "金泽 2 天行程（英文）" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "高山北陆地区周游券（英文）" },
      ]}
      banner={{
        title: "高山到白川乡",
        desc: "高速巴士对号入座，单程。",
        label: "查看白川乡巴士车票 →",
      }}
    />
  );
}
