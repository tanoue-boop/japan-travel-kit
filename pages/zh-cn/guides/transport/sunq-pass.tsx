import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { yufuinBeppuNoMoriTour, kumamotoCastleTakachihoTour } from "../../../../lib/klook-links";
import { sunqPassKyushu, huisTenBoschTicket, gunkanjimaCruiseTour } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/sunq-pass) as of 2026-12-29 (task jtk-20261229-TR03): same
// answer, stats, two sections, price table, Stay22 map, same-day cards, links, five FAQ, related cards and
// banner, in the same order. Every figure is the English page's, read from sunqpass.jp on 28 Nov 2026;
// nothing is added (the Northern 2-day price stays unprinted, no Klook price). Title terms: SUNQ PASS /
// 九州巴士周游券 / 全九州 (Rakuten zh-cn). Klook keeps aid=119070 (no spare ad id on 29 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/sunq-pass";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.sunqpass.jp/en/about/";
const RESERVE = "https://www.sunqpass.jp/en/reserve/";
const PASS_URL = klookFor(sunqPassKyushu.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnSunqPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="SUNQ PASS（九州巴士周游券）"
      title="SUNQ PASS 九州巴士周游券 2026：全九州、北部九州票价与使用范围"
      description="SUNQ PASS（九州巴士周游券）2026 票价：全九州 3 天 ¥12,000、4 天 ¥15,000，北部九州 ¥10,000，南部九州 ¥8,500（电子票）。可乘坐的线路与购买方法。"
      h1={<>SUNQ PASS 九州巴士周游券 2026：<br />全九州、北部九州票价与使用范围</>}
      subtitle="在九州和下关不限次数乘坐巴士和渡轮的周游券：5 种周游券、电子票与纸质票的票价，以及不能乘坐的线路。"
      badges={[`${CHECKED} 确认`, "¥8,500 起", "九州"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            SUNQ PASS（九州巴士周游券）可在九州 7 个县和下关一带不限次数乘坐约 2,400 条巴士线路，包括<strong>高速巴士、常规巴士和部分渡轮</strong>。电子票的票价为<strong>全九州 3 天 ¥12,000</strong>，全九州 4 天 ¥15,000，北部九州 3 天 ¥10,000，南部九州 3 天 ¥8,500。纸质票贵 ¥1,500–¥2,000。
          </p>
          <p className={styles.bodyText}>
            电子 3 天券可在<strong>5 天内任选 3 天</strong>使用（4 天券为 7 天内任选 4 天）；纸质票须连续使用。部分高速巴士线路需要预约座位。Klook 也销售 SUNQ PASS。资料来源：SUNQ PASS 运营委员会，{CHECKED} 确认。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看 SUNQ PASS →" }}
      stats={[
        { label: "全九州 3 天（电子票）", value: "¥12,000" },
        { label: "全九州 4 天（电子票）", value: "¥15,000" },
        { label: "北部九州 3 天（电子票）", value: "¥10,000" },
        { label: "南部九州 3 天（电子票）", value: "¥8,500" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>北部九州周游券可在福冈、长崎、佐贺、大分和熊本使用，足够安排福冈、由布院、别府和长崎的行程。要去鹿儿岛或宫崎时，再选全九州周游券。SUNQ PASS 只能乘坐巴士，不能乘坐 JR 列车；从博多出发的
          <Link href="/zh-cn/guides/transport/yufuin-no-mori-train" style={linkStyle}>由布院之森</Link>
          列车需要 JR 车票或铁路周游券。长崎的
          <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>军舰岛行程（英文）</Link>
          需另外预订。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "SUNQ PASS 多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              电子票在智能手机上购买；纸质票在巴士公司的售票处和指定旅行社销售。北部九州和全九州周游券也可在山口县的下关使用。
            </p>
          ),
          table: {
            head: ["周游券", "电子票", "纸质票"],
            rows: [
              ["全九州＋下关 3 天", "¥12,000（5 天内任选 3 天）", "¥14,000（连续 3 天）"],
              ["全九州＋下关 4 天", "¥15,000（7 天内任选 4 天）", "¥17,000（连续 4 天）"],
              ["北部九州＋下关 3 天", "¥10,000（5 天内任选 3 天）", "¥12,000（连续 3 天）"],
              ["南部九州 3 天", "¥8,500（5 天内任选 3 天）", "¥10,000（连续 3 天）"],
            ],
            note: (
              <>
                SUNQ PASS 票价，含税，{CHECKED} 确认。
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料</a>。
                另有北部九州 2 天券，票价请见官网。Klook 按其自定价格销售。
              </>
            ),
          },
        },
        {
          label: "使用范围",
          title: "SUNQ PASS 可以在哪里使用？",
          stay22: "hakata",
          body: (
            <p className={styles.bodyText}>
              北部九州周游券可在福冈县、佐贺县、长崎县、大分县、熊本县和下关使用；南部九州周游券可在熊本县、宫崎县和鹿儿岛县使用。熊本县内长途线路的部分站点（人吉、八代、山都町）不在北部九州周游券的范围内，经过阿苏和黑川温泉的线路则不能使用南部九州周游券。福冈至长门、萩的高速巴士和福冈至鹿儿岛的夜行巴士，任何一种 SUNQ PASS 都不能乘坐。部分高速巴士线路需要
              <a href={RESERVE} target="_blank" rel="noopener" style={linkStyle}>预约座位</a>。
            </p>
          ),
          ctas: [{ href: PASS_URL, label: "在 Klook 购买 SUNQ PASS →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：九州",
        intro: "适合乘巴士游览九州北部时一起预订的项目。",
        tours: [
          withKlookLocale(huisTenBoschTicket, LOCALE, {
            title: "豪斯登堡门票（1DAY 护照）",
            desc: "长崎豪斯登堡一日入园和园内设施，在入口用手机扫码入场",
          }),
          withKlookLocale(gunkanjimaCruiseTour, LOCALE, {
            title: "长崎军舰岛登岛游船",
            desc: "从长崎常盘码头出发的登岛游船，出航前在军舰岛数字博物馆办理登记",
          }),
          withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
            title: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府与别府地狱",
            desc: "福冈出发的 10.5 小时拼团行程。一条路线含海地狱与由布院之森列车，另一条含海地狱与灶地狱门票",
          }),
          withKlookLocale(kumamotoCastleTakachihoTour, LOCALE, {
            title: "福冈出发：熊本城、城彩苑和高千穗峡一日游",
            desc: "福冈出发的 10.5 小时行程，提供中文和英文导游；其他语言的 Klook 网站另列出高千穗铁道和天岩户神社，请确认停留地点",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          如果想坐火车，可以比较
          <Link href="/zh-cn/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR 九州铁路周游券</Link>。线路和天数请参考
          <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>、
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>福冈 2 天行程（英文）</Link>和
          <Link href="/guides/attractions/yufuin-beppu-tour-from-fukuoka" hrefLang="en" style={linkStyle}>由布院和别府一日游指南（英文）</Link>。
          只在福冈市区和周边玩一天的话，可以比较 <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass（英文）</Link>（¥2,500，含太宰府 ¥2,800）和<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={linkStyle}>太宰府柳川观光通票（英文）</Link>（含柳川游船 ¥3,620）。
          大分的<Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>三丽鸥彩虹乐园（英文）</Link>一日护照为 ¥3,600 或 ¥4,200；12 月部分周三和周四闭园。
        </p>
      }
      faq={[
        {
          q: "SUNQ PASS 多少钱？",
          a: `电子票：全九州 3 天 ¥12,000 或 4 天 ¥15,000，北部九州 3 天 ¥10,000，南部九州 3 天 ¥8,500。纸质票贵 ¥1,500–¥2,000。SUNQ PASS，${CHECKED} 确认。`,
        },
        {
          q: "SUNQ PASS 可以坐火车吗？",
          a: "不可以。可乘坐高速巴士、常规巴士和部分渡轮。乘坐 JR 列车需要 JR 九州铁路周游券或普通车票。",
        },
        {
          q: "SUNQ PASS 电子票和纸质票有什么不同？",
          a: "电子 3 天券从首次使用起 5 天内任选 3 天使用（4 天券为 7 天内任选 4 天），票价也更便宜。纸质票须连续使用。",
        },
        {
          q: "使用 SUNQ PASS 需要预约座位吗？",
          a: "只有部分高速巴士线路需要。SUNQ PASS 官网提供链接，可以进入这些线路的在线座位预约服务。",
        },
        {
          q: "哪些巴士不能坐？",
          a: "福冈至长门、萩的高速巴士和福冈至鹿儿岛的夜行巴士，任何一种 SUNQ PASS 都不能乘坐。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/transport/jr-kyushu-rail-pass", title: "JR九州铁路周游券 2026：全九州版、北部九州版、南部九州版价格" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程（英文）" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福冈 2 天行程（英文）" },
        { href: "/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "由布院和别府一日游（英文）" },
      ]}
      banner={{
        title: "乘巴士游九州",
        desc: "使用 SUNQ PASS 不限次数乘坐九州各地的高速巴士和常规巴士。",
        label: "查看 SUNQ PASS →",
      }}
    />
  );
}
