import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  furanoBieiWinterDayTour,
  jrHokkaidoRailPass,
  klookEsim,
  sapporoFuranoAreaPass,
} from "../../../../lib/klook-links";
import { furanoSkiBusLiftTicket } from "../../../../lib/klook-links-a35";
import { furanoBieiWinterIlluminationTour } from "../../../../lib/klook-links-winter-hokkaido";
import { furanoHotelsUrl, furanoResortShuttleBus } from "../../../../lib/klook-links-hokkaido-winter-2";

// Mirrors the English page (/guides/transport/sapporo-to-furano) as of 2026-12-21 (task
// jtk-20261221-TR02): same answer, stats, four sections, four tables, Stay22 map, same-day cards, links,
// five FAQ, related cards and banner, in the same order. Every figure is the English page's (Chuo Bus
// winter timetable read 15 Dec 2026, JR Hokkaido read 9 Dec 2026); nothing is added. Title term:
// 札幌到富良野 交通 攻略 (Singapore / Malaysia). Klook keeps aid=119070 (no spare ad id on 21 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/sapporo-to-furano";
const CHECKED = dateLabel("2026-12-09", LOCALE);
const BUS_CHECKED = dateLabel("2026-12-15", LOCALE);
const BUS_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_WINTER_ROUTE_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/course/3b.html";
const JRH_FARE_PDF = "https://www.jrhokkaido.co.jp/fare/pdf/02.pdf";
const JRH_PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/";
const TOMAMU_BUS_URL = "https://www.snowtomamu.jp/bus_26w/index_en.html";
const SHUTTLE_URL = klookFor(furanoResortShuttleBus.url, LOCALE);
const AREA_PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SKI_BUS_URL = klookFor(furanoSkiBusLiftTicket.url, LOCALE);
const RAIL_PASS_URL = klookFor(jrHokkaidoRailPass.url, LOCALE);
const ILLUMINATION_TOUR_URL = klookFor(furanoBieiWinterIlluminationTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(furanoBieiWinterDayTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnSapporoToFuranoPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="札幌到富良野交通攻略"
      title="札幌到富良野 交通 攻略 2026-27：巴士、JR 与冬季滑雪巴士"
      description="札幌到富良野 交通 攻略：JR 经泷川约 2 小时；中央巴士高速富良野号 3 小时 ¥2,700，冬季每天 6 班。另比较冬季滑雪巴士和一日游。"
      h1={<>札幌到富良野 交通 攻略 2026-27：<br />巴士、JR 与冬季滑雪巴士</>}
      subtitle="冬季从札幌前往富良野的所有交通方式：经泷川或旭川换乘的 JR 列车、高速巴士、滑雪巴士和一日游，所需时间及票价均以运营公司公布的信息为准。"
      badges={[`${CHECKED}确认`, "巴士 ¥2,700 · 3 小时", "JR 约 2 小时"]}
      updated={updated}
      quickEsim
      answer={
        <>
          <p className={styles.bodyText}>
            从<strong>札幌到富良野</strong>，乘坐 JR 列车<strong>经泷川前往富良野，约需 2 小时</strong>（坐特急紫丁香号（Lilac）或神威号到泷川，再换乘普通列车；含指定席费用约 ¥4,760），经旭川约 2 小时 45 分（¥6,760，即 JR 北海道公布的往返价 ¥13,520 的一半）。北海道中央巴士（Chuo Bus）的<strong>高速富良野号巴士</strong>按冬季时刻表每天从札幌站发车 6 班，到达富良野站<strong>约需 3 小时，票价 ¥2,700</strong>，不用预约，下车时付款。
          </p>
          <p className={styles.bodyText}>
            仅在夏季运行的富良野薰衣草特急（Furano Lavender Express）在冬季停运，前往滑雪的游客可改乘直达巴士：从新千岁机场到富良野、需要预约的北海道 Resort Liner（¥6,000，2026 年 12 月 1 日至 2027 年 3 月 30 日每天运行），以及从札幌酒店出发、含缆车票的滑雪巴士。以上为运营公司的信息，{CHECKED}确认。
          </p>
        </>
      }
      main={{ href: SHUTTLE_URL, label: "在 Klook 查看札幌／机场 → 富良野滑雪巴士 →" }}
      stats={[
        { label: "最便宜", value: "高速巴士，¥2,700，3 小时" },
        { label: "最快", value: "JR 经泷川，约 2 小时" },
        { label: "铁路周游券", value: "区域周游券 ¥11,000／4 天" },
        { label: "从机场直接去滑雪", value: "Resort Liner ¥6,000" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>没有 JR 周游券就坐高速巴士，票价不到 JR 的一半，所需时间多约 1 小时。有札幌-富良野区域铁路周游券或北海道铁路周游券，就坐经泷川的 JR。带滑雪装备的话，请预约停靠度假村酒店的滑雪巴士。
        </>
      }
      sections={[
        {
          label: "比较",
          title: "从札幌到富良野怎么去？",
          stay22: "furano",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>想省钱就坐中央巴士的高速巴士，想省时间就坐经泷川的 JR。</strong>{" "}
              巴士 ¥2,700，不用换乘；乘坐 JR 需换乘一次，全程约 2 小时，不用周游券的话比巴士贵。冬季两种方式都正常运行。
            </p>
          ),
          table: {
            head: ["方式", "时间", "票价（成人，单程）", "班次", "冬季"],
            rows: [
              ["结论", "最快 → JR 经泷川（约 2 小时）", "最便宜 → 高速巴士（¥2,700）", "班次最多 → 巴士（每天 6 班）", "薰衣草特急只在夏季运行"],
              ["中央巴士高速富良野号（札幌站 → 富良野站）", "3 小时（8:50 → 11:50，按 12 月 11 日起实施的冬季时刻表）", "¥2,700（往返 ¥5,100）；下车付款，可用 IC 卡", "每天 6 班，8:50 至 17:20", "正常运行，无需预约"],
              ["JR 经泷川：紫丁香号／神威号＋根室本线普通列车", "约 2 小时（JR 的冬季路线：富良野 11:20 → 札幌 13:25）", "约 ¥4,760（票价 ¥3,080＋到泷川的指定席 ¥1,680）", "班次取决于普通列车的衔接，请查询 JR 时刻表", "运行"],
              ["JR 经旭川：紫丁香号／神威号＋富良野线普通列车", "约 2 小时 45 分（札幌 10:00 → 旭川 11:25 → 普通列车）", "¥6,760（JR 北海道：往返 ¥13,520）", "班次取决于普通列车的衔接，请查询 JR 时刻表", "运行"],
              ["富良野薰衣草特急（直达）", "约 2 小时", "¥5,440", "季节性运行", "停运：只在夏季运行"],
              ["北海道 Resort Liner（新千岁机场 → 富良野）", "需要预约的滑雪巴士，直达度假村酒店", "¥6,000", "每天，2026 年 12 月 1 日至 2027 年 3 月 30 日", "只在冬季运行"],
            ],
            note: (
              <>
                {CHECKED}确认（巴士：{BUS_CHECKED}）。{src(BUS_URL, "中央巴士，高速富良野号时刻表和票价")}；
                {src(JRH_FARE_URL, "JR 北海道，主要区间票价表")}；
                {src(JRH_FURANO_URL, "JR 北海道，富良野和美瑛（经旭川往返 ¥13,520）")}；
                {src(JRH_WINTER_ROUTE_URL, "JR 北海道，冬季富良野路线")}；
                {src(JRH_FARE_PDF, "JR 北海道，票价和特急费用（PDF）")}。JR 北海道未公布经泷川前往富良野的全程票价：札幌至富良野的基本票价 ¥3,080，是以薰衣草特急票价（¥5,440）扣除特急费用 ¥2,360 计算得出的；¥1,680 是到泷川的指定席特急费用。
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "富良野滑雪场接驳巴士 →" },
            { href: AREA_PASS_URL, label: "札幌-富良野区域铁路周游券（4 天）→" },
            { href: ESIM_URL, label: "方便使用巴士和列车 App 的日本 eSIM →" },
          ],
        },
        {
          label: "巴士",
          title: "札幌到富良野有直达巴士吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>有，中央巴士高速富良野号每天从札幌站发车 6 班。</strong>按冬季时刻表（12 月 11 日起），8:50 的班次经赤平、芦别，11:50 到达富良野站；末班车 17:20 发车。不用预约：在札幌站的巴士乘车点上车，下车时付 ¥2,700 或刷 IC 卡即可。车上有厕所和免费 Wi-Fi，大件行李放在行李舱。如果目的地是滑雪场酒店，而不是富良野市区，需要预约的滑雪巴士会停靠度假村。
            </p>
          ),
          table: {
            head: ["巴士", "出发", "到达", "票价", "预约"],
            rows: [
              ["结论：不用预约的是高速富良野号", "札幌站，每天 6 班", "富良野站，3 小时", "¥2,700", "不用，下车付款"],
              ["北海道 Resort Liner", "新千岁机场", "富良野滑雪场酒店", "¥6,000", "需要预约；12 月 1 日至 3 月 30 日每日运行"],
              ["Powder Belt Liner", "Tomamu", "新富良野王子大饭店／富良野", "¥5,500", "需要预约；12 月 2 日至 3 月 30 日每日运行"],
            ],
            note: (
              <>
                {BUS_CHECKED}确认。{src(BUS_URL, "中央巴士，高速富良野号")}；
                {src(TOMAMU_BUS_URL, "星野集团 TOMAMU 度假村，2026-27 冬季 Resort Liner")}。Resort Liner 的机场票价来自同一天重新确认的<Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={{ color: "var(--text-muted)" }}>新千岁机场到札幌</Link>攻略。
              </>
            ),
          },
          ctas: [
            { href: SHUTTLE_URL, label: "预约富良野滑雪接驳巴士 →" },
            { href: SKI_BUS_URL, label: "札幌 ⇔ 富良野滑雪巴士＋缆车票 →" },
          ],
        },
        {
          label: "铁路周游券",
          title: "使用 JR 北海道铁路周游券可以前往富良野吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>可以，持 JR 北海道的这两种周游券，均可乘坐上述任一路线的 JR 列车前往富良野，但不适用于巴士。</strong>{" "}
              4 天的札幌-富良野区域铁路周游券（提前购买 ¥11,000）比单独购买经旭川往返的车票（¥13,520）更便宜，也能坐机场列车；北海道铁路周游券（5 天 ¥22,000）只有在周游券有效期内还计划前往函馆或北海道东部时才划算。前往 Tomamu 的铁路不在区域周游券的适用范围内。是否划算的比较表、兑换柜台和巴士的比较，请看{" "}
              <Link href="/zh-cn/guides/transport/sapporo-furano-area-pass" style={linkStyle}>札幌-富良野区域铁路周游券</Link>
              和<Link href="/zh-cn/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道铁路周游券攻略</Link>。
            </p>
          ),
          table: {
            head: ["车票", "价格（成人）", "是否适用于札幌至富良野？"],
            rows: [
              ["结论：札幌-富良野区域铁路周游券，4 天", "提前购买 ¥11,000／车站购买 ¥12,000", "适用于两条 JR 路线，不适用于巴士"],
              ["北海道铁路周游券，5 天", "¥22,000", "适用于两条 JR 路线，不适用于巴士"],
              ["经旭川的 JR 单程车票", "¥6,760（往返 ¥13,520）", "—"],
              ["高速巴士", "¥2,700", "不需要周游券"],
            ],
            note: (
              <>
                {CHECKED}确认。{src(JRH_PASS_URL, "JR 北海道，铁路周游券")}；
                {src(JRH_FURANO_URL, "JR 北海道，富良野和美瑛")}。
              </>
            ),
          },
          ctas: [
            { href: AREA_PASS_URL, label: "札幌-富良野区域铁路周游券 →" },
            { href: RAIL_PASS_URL, label: "北海道铁路周游券 →" },
          ],
        },
        {
          label: "一日游",
          title: "冬季从札幌去富良野一日游，跟团还是自由行？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>如果想在一天内游览富良野并欣赏美瑛青池夜间亮灯，就参加巴士一日游；只去富良野的话，坐火车即可。</strong>
              <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野和美瑛一日游攻略（英文）</Link>比较的巴士行程约 10 至 11.6 小时，单程车程约 2.5 小时，无需自行在雪地驾驶。坐 JR 的话，根据 JR 北海道推荐的冬季路线，12:34 到达中富良野（富田农场）、14:56 到达富良野，再坐薰衣草巴士到新富良野王子大饭店的森林精灵露台（Ningle Terrace，17 分钟）；JR 北海道推荐的这条路线安排在富良野住宿一晚。滑雪的话就坐含缆车票的滑雪巴士；只买缆车票是 ¥9,000（请看
              <Link href="/zh-cn/guides/attractions/furano-lift-ticket" style={linkStyle}>富良野滑雪场缆车票价格</Link>）。
            </p>
          ),
          table: {
            head: ["方案", "时间", "适合"],
            rows: [
              ["结论：一天玩富良野＋美瑛就参加巴士一日游", "约 10 至 11.6 小时，夜间亮灯行程约 20:30 返回", "青池夜间亮灯，不用在雪地开车"],
              ["坐 JR 自由行（JR 北海道冬季路线）", "札幌 10:00 → 中富良野 12:34 → 富良野 14:56", "富田农场和森林精灵露台，在富良野住一晚"],
              ["含缆车票的滑雪巴士", "札幌出发往返", "在富良野滑雪场滑雪一天"],
            ],
            note: (
              <>
                {CHECKED}确认。{src(JRH_WINTER_ROUTE_URL, "JR 北海道，冬季富良野路线")}。行程时间来自富良野和美瑛一日游攻略（英文）比较的 Klook 行程页面。
              </>
            ),
          },
          ctas: [
            { href: ILLUMINATION_TOUR_URL, label: "富良野和美瑛冬季夜间亮灯一日游 →" },
            { href: DAY_TOUR_URL, label: "富良野和美瑛冬季一日游 →" },
            { href: HOTELS_URL, label: "富良野酒店 →" },
          ],
        },
      ]}
      sameDay={{
        heading: "富良野之旅的其他预订项目",
        intro: "滑雪巴士、冬季行程、周游券和住宿，是富良野旅游在 1 月和 2 月最早订满的项目。",
        tours: [
          withKlookLocale(furanoSkiBusLiftTicket, LOCALE, {
            title: "札幌出发富良野滑雪巴士＋缆车票",
            desc: "往返札幌和富良野的北海道滑雪巴士，缆车票在车上发放",
          }),
          withKlookLocale(furanoBieiWinterIlluminationTour, LOCALE, {
            title: "富良野和美瑛一日游，冬季夜间亮灯路线",
            desc: "从札幌出发约 10 小时。冬季路线前往夜间亮灯景点，行程页面注明可能因天气或设备原因调整或取消",
          }),
          withKlookLocale(jrHokkaidoRailPass, LOCALE, {
            title: "JR 北海道铁路周游券",
            desc: "JR 北海道的全岛周游券，有连续使用和灵活使用两种。从新千岁机场入境，如果行程仅限北海道、不前往本州，值得比较这张周游券的价格",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          还要安排北海道其他地方吗？
          <Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>
          中有一天沿同一条路线去旭山动物园和美瑛，
          <Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道7日游</Link>
          游览北海道内陆时则住在富良野。如果刚抵达新千岁机场，
          <Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千岁机场到札幌</Link>
          坐机场快速列车（快速 Airport） 只要 37 分钟。从富良野可以坐 Powder Belt Liner（¥5,500）去 Tomamu 和
          <Link href="/zh-cn/guides/attractions/tomamu-ice-village" style={linkStyle}>星野 TOMAMU 冰之村</Link>。
        </p>
      }
      faq={[
        {
          q: "从札幌到富良野怎么去？",
          a: `坐札幌站出发的中央巴士高速富良野号（冬季每天 6 班，3 小时，¥2,700，不用预约），或坐 JR：经泷川约 2 小时（特急到泷川再换乘普通列车，约 ¥4,760），经旭川约 2 小时 45 分（¥6,760）。${BUS_CHECKED}确认。`,
        },
        {
          q: "札幌到富良野有直达巴士吗？",
          a: "有。高速富良野号按冬季时刻表（12 月 11 日起）在 8:50 至 17:20 之间每天从札幌站开往富良野站 6 班，车程 3 小时，¥2,700。下车时付款或刷 IC 卡，不用预约。冬季还有需要预约的滑雪巴士开往富良野的度假村酒店，包括从新千岁机场出发的北海道 Resort Liner（¥6,000）。",
        },
        {
          q: "使用 JR 北海道铁路周游券可以前往富良野吗？",
          a: "可以。札幌-富良野区域铁路周游券（提前购买 4 天 ¥11,000）和北海道铁路周游券（5 天 ¥22,000）都能坐经泷川或经旭川的 JR 到富良野，但都不能坐中央巴士。经旭川的 JR 往返一次就要 ¥13,520，所以仅这一次往返，购买区域周游券就更划算。",
        },
        {
          q: "富良野薰衣草特急冬季运行吗？",
          a: "不运行。JR 北海道把直达的富良野薰衣草特急（¥5,440）列为只在夏季运行。12 月到 3 月坐 JR 要在泷川或旭川换乘一次。",
        },
        {
          q: "冬季从札幌去富良野一日游值得吗？",
          a: "参加巴士一日游或去滑雪的话值得。巴士一日游约 10 至 11.6 小时，还能看美瑛青池夜间亮灯；滑雪巴士附带缆车票。坐火车的话，JR 北海道推荐的冬季路线是安排在富良野住一晚。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/transport/sapporo-furano-area-pass", title: "札幌-富良野区域铁路周游券价格 ¥11,000：4 日券，冬季使用是否划算？" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野和美瑛一日游（英文）" },
        { href: "/zh-cn/guides/attractions/furano-lift-ticket", title: "富良野滑雪场缆车票价格 2026-27：一日票、夜间滑雪票与巴士" },
        { href: "/zh-cn/guides/transport/hokkaido-rail-pass", title: "JR 北海道铁路周游券 2026：5 日 ¥22,000，价格与是否划算" },
        { href: "/zh-cn/guides/attractions/tomamu-ice-village", title: "星野 TOMAMU 冰之村攻略 2026-27：开放时间、日期与交通" },
      ]}
      banner={{
        title: "冬季从札幌到富良野",
        desc: "坐滑雪巴士直达度假村酒店，或坐不用预约的高速巴士到市区。",
        label: "查看富良野滑雪接驳巴士 →",
      }}
    />
  );
}
