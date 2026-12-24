import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { fujiQHighlandAdmission, kawaguchikoYamanakakoBusTour, klookEsim } from "../../../../lib/klook-links";
import { mtFujiPanoramicRopewayTicket, kawaguchikoMusicForestTicket, mtFujiMultiAttractionPass } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/mt-fuji-panoramic-ropeway-tickets) as of 2026-12-24 (task
// jtk-20261225-TR01): same answer, stats, verdict, six sections (closures, hours, price, views, passes, booking)
// with their tables and buttons, same-day cards, links, five FAQ, related cards and banner, in the same order.
// Every figure and date is the English page's, read on mtfujiropeway.jp and the Fujikyu Mt. Fuji Pass page on
// 8 Dec 2026; nothing is added, and the 7–17 Dec 2026 closure is kept as the English page states it.
// Title terms: 河口湖, 富士山全景缆车, 天上山, 票价 (gltjp zh-hans, bring-you zh-hans). gltjp zh-hans names it
// 富士山景观缆车, the summit 天上山公园, the folktale 咔嚓咔嚓山 and the shop 狸猫茶屋.
// Klook keeps aid=119070 (no spare ad id on 24 Dec 2026).
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://www.mtfujiropeway.jp/guide/index.html";
const TOP = "https://www.mtfujiropeway.jp/";
const FAQ = "https://www.mtfujiropeway.jp/faq/index.html";
const PASS = "https://bus.fujikyu.co.jp/otoku/mtpass/";
const ROPEWAY_URL = klookFor(mtFujiPanoramicRopewayTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

const bookCtas = [
  { href: klookFor(kawaguchikoYamanakakoBusTour.url, LOCALE), label: "在 Klook 查看东京出发河口湖一日游 →" },
  { href: ROPEWAY_URL, label: "在 Klook 查看缆车往返票 →" },
  { href: klookFor(mtFujiMultiAttractionPass.url, LOCALE), label: "在 Klook 查看 Mt. Fuji Pass（巴士与电车）→" },
  { href: klookFor(klookEsim.url, LOCALE), label: "在 Klook 查看日本 eSIM →" },
];

export default function ZhCnMtFujiPanoramicRopewayTicketsPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="富士山全景缆车"
      title="河口湖富士山全景缆车票价 2026：天上山运行时间与停运日期"
      description="河口湖富士山全景缆车（天上山）票价：成人往返 ¥1,200、单程 ¥800；2026 年 12 月 7～17 日停运，冬季上行末班 16:20。"
      h1={<>河口湖富士山全景缆车票价 2026：{" "}<br />天上山运行时间与停运日期</>}
      subtitle="河口湖畔咔嚓咔嚓山的缆车：2026 年 11 月 1 日起的票价、12 月检修停运、冬季末班时间，以及 Mt. Fuji Pass 是否包含缆车。"
      badges={[`${CHECKED} 确认`, "2026 年 12 月 7～17 日停运", "河口湖"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            富士山全景缆车（富士山パノラマロープウェイ，又称富士山景观缆车、咔嚓咔嚓山缆车）自 2026 年 11 月 1 日起，
            <strong>成人往返 ¥1,200、单程 ¥800</strong>（儿童 ¥600、¥400）。<strong>2026 年 12 月 7 日至 17 日因年度检修停运</strong>；12 月 1 日至 2 月 28 日上行末班为 16:20，下行末班为 16:40。
          </p>
          <p className={styles.bodyText}>
            检修期间以外每天运行，年末年初也照常运行，每 5～10 分钟一班；遇到下雪、结冰或大风，可能推迟运行或停运。乘坐 3 分钟即可到达天上山（咔嚓咔嚓山）山顶天上山公园海拔 1,075 m 的观景台。{CHECKED}在
            <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>官方网站</a>确认。
          </p>
        </>
      }
      main={{ href: ROPEWAY_URL, label: "在 Klook 查看缆车票 →" }}
      stats={[
        { label: "往返（成人）", value: "¥1,200" },
        { label: "单程（成人）", value: "¥800" },
        { label: "停运", value: "2026 年 12 月 7～17 日" },
        { label: "冬季上行末班", value: "16:20" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>12 月 18 日起选晴天前往，并在 16:20 前乘上上行缆车。Mt. Fuji Pass 不含缆车，请购买往返票（¥1,200）或套票。
        </>
      }
      sections={[
        {
          label: "停运",
          title: "富士山全景缆车 12 月停运吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              是的。2026 年 12 月 7 日至 17 日（计划，共 11 天）进行年度检修与设备更新，山顶的茶屋与秋千也同样暂停。12 月 18 日恢复运行，年末年初照常运行。
            </p>
          ),
          table: {
            head: ["日期（2026-27 冬季）", "状态", "说明"],
            rows: [
              ["要点", "仅 2026 年 12 月 7～17 日停运", "其他日期每天运行，年末年初也运行"],
              ["2026 年 12 月 7 日（周一）～17 日（周四）", "停运", "年度检修与设备更新；狸猫茶屋、御利益广场与秋千也暂停"],
              ["2026 年 12 月 18 日～2027 年 2 月 28 日", "运行", "冬季末班：上行 16:20，下行 16:40"],
              ["12 月 31 日～1 月 3 日", "运行", "年末年初不停运"],
              ["下雪或结冰的日子", "推迟运行或全天停运", "优先进行除雪与除冰作业"],
              ["大风、雷电", "不经预告即停运", "可能需要步行下山"],
            ],
            note: (
              <>
                最后确认：{CHECKED}。
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>官方公告（mtfujiropeway.jp）</a>与
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>官方常见问题</a>。2026-27 冬季没有公布其他停运日期。
              </>
            ),
          },
        },
        {
          label: "运行时间",
          title: "冬季缆车末班是几点？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              12 月 1 日至 2 月 28 日上行末班为 16:20，下行末班为 16:40；其他月份为 17:00 与 17:20。运营公司没有公布固定的首班时间，天气不好时末班可能提前。
            </p>
          ),
          table: {
            head: ["月份", "上行末班", "下行末班"],
            rows: [
              ["要点：12 月～2 月", "16:20", "16:40"],
              ["12 月（2026 年 12 月 7～17 日除外）", "16:20", "16:40"],
              ["1 月～2 月", "16:20", "16:40"],
              ["3 月～11 月", "17:00", "17:20"],
            ],
            note: (
              <>
                最后确认：{CHECKED}。
                <a href={FAQ} target="_blank" rel="noopener" style={srcStyle}>官方常见问题（mtfujiropeway.jp/faq/）</a>。缆车每 5～10 分钟一班，无需预约。首班时间发布在
                <a href={TOP} target="_blank" rel="noopener" style={srcStyle}>官网首页</a>。
              </>
            ),
          },
        },
        {
          label: "票价",
          title: "富士山全景缆车票价是多少？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              2026 年 11 月 1 日起，成人（初中及以上）往返 ¥1,200，小学生 ¥600。与游湖船、周游巴士或富士急行线组合的套票，2 天内有效。
            </p>
          ),
          table: {
            head: ["票种", "成人", "儿童"],
            rows: [
              ["要点：往返（大多数游客）", "¥1,200", "¥600"],
              ["单程", "¥800", "¥400"],
              ["往返，残障人士优惠", "¥600", "¥300"],
              ["小型犬或中型犬，往返", "¥600", "—"],
              ["缆车＋游湖船套票（2 天）", "¥1,700", "¥850"],
              ["缆车＋大石公园接驳车套票（2 天，仅限网上）", "¥2,500", "¥1,500"],
              ["富士急 Rail & Rope 优惠券（2 天，仅限网上）", "¥2,700", "¥1,350"],
              ["河口湖周游套票，含巴士（2 天）", "¥3,300", "¥1,650"],
            ],
            note: (
              <>
                最后确认：{CHECKED}。
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>官方票价（mtfujiropeway.jp/guide/）</a>。售票处可使用信用卡、交通 IC 卡与微信支付。Klook 以自己的价格销售往返票。
              </>
            ),
          },
          ctas: bookCtas,
        },
        {
          label: "景色",
          title: "冬天在山顶能看到富士山吗？",
          body: (
            <p className={styles.bodyText}>
              冬季是更好的季节：运营公司的常见问题说明，冬季雨雪较少，看到富士山的概率更高。海拔 1,075 m 的观景台可以眺望富士山与整个河口湖，晴天时还能看到南阿尔卑斯山。结霜后观景台与台阶可能结冰，气温比东京低约 2～3°C。上山前，请先查看
              <a href={TOP} target="_blank" rel="noopener" style={linkStyle}>官网的 4K 实时影像</a>。
            </p>
          ),
        },
        {
          label: "周游卡",
          title: "Mt. Fuji Pass 包含缆车吗？",
          body: (
            <>
              <p className={styles.bodyText}>
                不包含。<Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>（成人 1 日 ¥7,500、2 日 ¥10,200、3 日 ¥12,400）可以乘坐富士急的巴士与电车，富士急手册列出的 20 处设施中没有缆车。缆车自己的组合票是“富士急 Rail & Rope 优惠券”：¥2,700 包含缆车往返与富士急行线 2 天，仅在网上销售。
              </p>
              <p className={styles.bodyText} style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                最后确认：{CHECKED}。
                <a href={PASS} target="_blank" rel="noopener" style={srcStyle}>Mt. Fuji Pass 官方页面</a>与手册；
                <a href={OFFICIAL} target="_blank" rel="noopener" style={srcStyle}>缆车套票</a>。
              </p>
            </>
          ),
        },
        {
          label: "购票",
          title: "应该选一日游、缆车票还是周游卡？",
          body: (
            <p className={styles.bodyText}>
              无需预约，在山麓站排队购票即可。提前购票只是省去在售票处购票的步骤；想把巴士与湖边景点一次预订好的人，适合东京出发一日游；要用两三天乘巴士游览富士五湖的人，适合 Mt. Fuji Pass。从河口湖站到山麓站，步行或乘河口湖周游巴士约 15 分钟。
            </p>
          ),
          ctas: bookCtas,
        },
      ]}
      sameDay={{
        heading: "同一天：河口湖周边",
        intro: "音乐盒美术馆在河口湖周游巴士的线路上，富士急乐园也在富士五湖地区。",
        tours: [
          withKlookLocale(kawaguchikoMusicForestTicket, LOCALE, {
            title: "河口湖音乐盒之森美术馆门票",
            desc: "河口湖畔的音乐盒美术馆与庭园门票，可在馆内欣赏管风琴演奏",
          }),
          withKlookLocale(fujiQHighlandAdmission, LOCALE, {
            title: "富士急乐园入园券",
            desc: "仅包含入园资格，不含游乐项目通票，适合为了富士山景色与主题区域前往的人",
          }),
          withKlookLocale(mtFujiMultiAttractionPass, LOCALE, {
            title: "Mt. Fuji Pass（1、2 或 3 日）",
            desc: "富士急面向外国游客的周游卡：可乘坐富士山周边的巴士与电车，湖边景点享入场与折扣优惠",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          安排行程可参考<Link href="/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo" style={linkStyle}>东京出发河口湖一日游</Link>、
          <Link href="/guides/attractions/mt-fuji-day-trip-tokyo" hrefLang="en" style={linkStyle}>东京出发富士山一日游（英文）</Link>与
          <Link href="/guides/transport/mt-fuji-pass" hrefLang="en" style={linkStyle}>Mt. Fuji Pass（英文）</Link>；如果要过夜，
          <Link href="/guides/attractions/mt-fuji-2-day-itinerary" hrefLang="en" style={linkStyle}>富士山两天一夜行程（英文）</Link>把缆车与大石公园安排在第 1 天，
          <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>能看到富士山的河口湖旅馆（英文）</Link>步行或乘巴士很快就能到。附近的游乐设施请看
          <Link href="/zh-cn/guides/attractions/fuji-q-highland-tickets" style={linkStyle}>富士急乐园门票</Link>。想换个地方看富士山，
          <Link href="/guides/attractions/mishima-skywalk-tickets" hrefLang="en" style={linkStyle}>三岛 Skywalk（英文）</Link>成人 ¥1,100 起，每天开放。
        </p>
      }
      faq={[
        {
          q: "富士山全景缆车 12 月停运吗？",
          a: `只有 2026 年 12 月 7 日至 17 日（计划）因年度检修与设备更新停运。12 月 18 日恢复运行，年末年初照常运行；12 月 1 日至 2 月 28 日上行末班为 16:20。${CHECKED} 确认。`,
        },
        {
          q: "富士山全景缆车票价是多少？",
          a: `成人往返 ¥1,200、单程 ¥800；儿童 ¥600 与 ¥400。该票价自 2026 年 11 月 1 日起实行。${CHECKED} 确认。`,
        },
        {
          q: "缆车末班是几点？",
          a: "12 月 1 日至 2 月 28 日上行末班为 16:20，下行末班为 16:40；3 月至 11 月为 17:00 与 17:20。天气不好时末班可能提前。",
        },
        {
          q: "冬天在山顶能看到富士山吗？",
          a: "冬季机会最大：运营公司表示冬季降水较少，从海拔 1,075 m 的观景台更常看到富士山。官网提供观景台的实时影像。",
        },
        {
          q: "Mt. Fuji Pass 包含缆车吗？",
          a: "不包含。Mt. Fuji Pass 可以乘坐富士急的巴士与电车，适用设施中没有缆车。富士急 Rail & Rope 优惠券（¥2,700，仅限网上）包含缆车往返与富士急行线 2 天。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo", title: "河口湖一日游" },
        { href: "/guides/attractions/mt-fuji-2-day-itinerary", title: "富士山两天一夜行程（英文）" },
        { href: "/zh-cn/guides/attractions/fuji-q-highland-tickets", title: "富士急乐园门票" },
        { href: "/guides/transport/mt-fuji-pass", title: "Mt. Fuji Pass（英文）" },
        { href: "/guides/attractions/kawaguchiko-music-forest-museum-tickets", title: "河口湖音乐盒之森美术馆（英文）" },
      ]}
      banner={{
        title: "从咔嚓咔嚓山眺望富士山",
        desc: "富士山全景缆车往返票。",
        label: "查看缆车票 →",
      }}
    />
  );
}
