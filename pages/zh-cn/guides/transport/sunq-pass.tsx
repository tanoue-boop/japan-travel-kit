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
      subtitle="可在九州和下关不限次数乘坐巴士和渡轮的周游券。本篇介绍 5 种周游券、电子票与纸质票的票价，以及不适用的线路。"
      badges={[`${CHECKED} 确认`, "¥8,500 起", "九州"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            持 SUNQ PASS（九州巴士周游券）可在九州 7 个县及下关一带不限次数乘坐约 2,400 条线路（<strong>高速巴士、常规巴士和部分渡轮</strong>）。电子票的票价为<strong>全九州版 3 天券 ¥12,000</strong>、全九州版 4 天券 ¥15,000、北部九州版 3 天券 ¥10,000、南部九州版 3 天券 ¥8,500。纸质票比电子票贵 ¥1,500–¥2,000。
          </p>
          <p className={styles.bodyText}>
            3 天电子券可在<strong>5 天内任选 3 天</strong>使用（4 天电子券可在 7 天内任选 4 天使用）；纸质票须连续使用。部分高速巴士线路需提前预订座位。Klook 也销售 SUNQ PASS。资料来源：SUNQ PASS 运营委员会，{CHECKED} 确认。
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
          <strong>结论：</strong>北部九州周游券可在福冈、长崎、佐贺、大分和熊本使用，足以满足游览福冈、由布院、别府和长崎的交通需求。要去鹿儿岛或宫崎时，再选全九州周游券。SUNQ PASS 适用于巴士，不适用于 JR 列车；从博多出发乘坐
          <Link href="/zh-cn/guides/transport/yufuin-no-mori-train" style={linkStyle}>由布院之森</Link>
          列车，需使用 JR 车票或铁路周游券。长崎的
          <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>军舰岛行程（英文）</Link>
          需另行预订。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "SUNQ PASS 多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              电子票可通过手机购买；纸质票可在巴士公司的售票处或指定旅行社购买。北部九州和全九州周游券也可在山口县的下关使用。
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
                以上为 SUNQ PASS 官方含税票价，于 {CHECKED} 核实。
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料</a>。
                此外还有北部九州版 2 天券，票价请见官网。Klook 的售价以其平台公布的价格为准。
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
              北部九州周游券可在福冈县、佐贺县、长崎县、大分县、熊本县和下关使用；南部九州周游券可在熊本县、宫崎县和鹿儿岛县使用。熊本县内部分长途巴士线路的停靠站点（人吉、八代、山都町）不适用北部九州周游券，途经阿苏和黑川温泉的线路则不适用南部九州周游券。所有类型的 SUNQ PASS 均不适用于福冈至长门、萩的高速巴士和福冈至鹿儿岛的夜行巴士。部分高速巴士线路需
              <a href={RESERVE} target="_blank" rel="noopener" style={linkStyle}>提前预订座位</a>。
            </p>
          ),
          ctas: [{ href: PASS_URL, label: "在 Klook 购买 SUNQ PASS →" }],
        },
      ]}
      sameDay={{
        heading: "九州旅行搭配推荐",
        intro: "乘坐巴士游览九州北部时，可搭配预订以下项目。",
        tours: [
          withKlookLocale(huisTenBoschTicket, LOCALE, {
            title: "豪斯登堡一日通票（1DAY Passport）",
            desc: "包含长崎豪斯登堡一日入园及园内设施的使用权限，在入口出示手机上的二维码即可入园",
          }),
          withKlookLocale(gunkanjimaCruiseTour, LOCALE, {
            title: "长崎军舰岛登岛观光船",
            desc: "从长崎常盘码头出发的军舰岛登岛观光船，出航前在军舰岛数字博物馆办理登船登记",
          }),
          withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
            title: "九州一日游：由布院之森列车、由布院、如意轮寺、太宰府与别府地狱温泉",
            desc: "从福冈出发、全程 10.5 小时的拼团游。其中一条路线包含海地狱及由布院之森列车，另一条包含海地狱和灶地狱门票",
          }),
          withKlookLocale(kumamotoCastleTakachihoTour, LOCALE, {
            title: "福冈出发：熊本城、樱之马场城彩苑和高千穗峡一日游",
            desc: "福冈出发的 10.5 小时行程，提供中文和英文导游服务；Klook 的其他语言版本还列出了高千穗铁道和天岩户神社，请确认所选行程包含的景点",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          如果计划乘坐铁路列车，可以比较
          <Link href="/zh-cn/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR 九州铁路周游券</Link>。具体路线和天数请参考
          <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>、
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>福冈 2 天行程（英文）</Link>和
          <Link href="/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka" style={linkStyle}>由布院和别府一日游指南</Link>。
          只在福冈市区和周边玩一天的话，可以比较 <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass（英文）</Link>（¥2,500，含太宰府 ¥2,800）和<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={linkStyle}>太宰府柳川观光通票（英文）</Link>（含柳川游船 ¥3,620）。
          大分的<Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>三丽鸥和谐乐园（Harmonyland，英文）</Link>一日通票价格为 ¥3,600 或 ¥4,200；12 月的部分星期三和星期四闭园。
        </p>
      }
      faq={[
        {
          q: "SUNQ PASS 多少钱？",
          a: `电子票：全九州版 3 天券 ¥12,000、全九州版 4 天券 ¥15,000、北部九州版 3 天券 ¥10,000、南部九州版 3 天券 ¥8,500。纸质票比电子票贵 ¥1,500–¥2,000。SUNQ PASS，${CHECKED} 确认。`,
        },
        {
          q: "持 SUNQ PASS 可以乘坐铁路列车吗？",
          a: "不可以。持 SUNQ PASS 可乘坐高速巴士、常规巴士和部分渡轮。乘坐 JR 列车需使用 JR 九州铁路周游券或另行购买普通车票。",
        },
        {
          q: "SUNQ PASS 电子票和纸质票有什么不同？",
          a: "3 天电子券从首次使用起 5 天内任选 3 天使用（4 天电子券可在 7 天内任选 4 天使用），票价也更便宜。纸质票须连续使用。",
        },
        {
          q: "使用 SUNQ PASS 乘车时需要提前预订座位吗？",
          a: "仅部分高速巴士线路需要提前预订座位。可通过 SUNQ PASS 官网提供的链接在线预订这些线路的座位。",
        },
        {
          q: "哪些巴士线路不适用 SUNQ PASS？",
          a: "所有类型的 SUNQ PASS 均不适用于福冈至长门、萩的高速巴士和福冈至鹿儿岛的夜行巴士。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/transport/jr-kyushu-rail-pass", title: "JR九州铁路周游券 2026：全九州版、北部九州版、南部九州版价格" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程（英文）" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福冈 2 天行程（英文）" },
        { href: "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福冈出发由布院别府一日游 2026：时长、价格、跟团还是火车" },
      ]}
      banner={{
        title: "搭乘巴士畅游九州",
        desc: "持 SUNQ PASS 可不限次数乘坐九州各地的高速巴士和常规巴士。",
        label: "查看 SUNQ PASS →",
      }}
    />
  );
}
