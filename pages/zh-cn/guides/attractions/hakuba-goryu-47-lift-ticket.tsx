import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { hakubaHapponeBusLiftRental, hakubaExpressBusTokyo } from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental, tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/hakuba-goryu-47-lift-ticket) as of 2026-12-21 (task
// jtk-20261221): same answer, stats, verdict, three sections, one table (online-first row order, early bird as
// the last row, ended), same-day cards, links, five FAQ, related cards and banner, in the same order. Figures are
// the English page's: hakuba47.co.jp/en/ and /ja/lift-tickets/ re-read 21 Dec 2026 (prices unchanged; online
// early bird and window 初滑り rate both ended 15 Dec), hakuba47.co.jp/ja/news/news-3493/ (Hakuba47 reopens almost
// fully 22 Dec) and the 2025-26 night-skiing notice hakubavalley.com/info_en/5844/. Title term: 白马五龙缆车票 价格
// (Singapore / Malaysia), resort names ABLE 白马五龙滑雪场 and 白马47; 白马 as on the zh-cn hakuba-happo-one and
// tsugaike-kogen editions.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NIGHT = "https://www.hakubavalley.com/info_en/5844/";
const OFFICIAL = "https://hakuba47.co.jp/en/lift-tickets/";
const HOURS = "https://hakuba47.co.jp/en/lift-tickets/";
const TICKET_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhCnHakubaGoryu47LiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="白马五龙与白马47缆车票"
      title="白马五龙缆车票价格 2026-27：白马47通用一日票 ¥10,000"
      description="ABLE 白马五龙滑雪场与白马47通用缆车票 2026-27：成人一日票售票处 ¥10,000、网上 ¥9,500，网上三日票 ¥25,000。早鸟票已结束。"
      h1={<>白马五龙缆车票价格 2026-27：<br />白马47通用一日票 ¥10,000</>}
      subtitle="白马47与五龙通用缆车票现在在售票处和网上的各年龄票价，以及多日票、春季票价和夜间滑雪信息。"
      badges={[`${CHECKED} 核实`, "网上 ¥9,500", "13～22 岁 ¥6,500"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="goryu" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>ABLE 白马五龙滑雪场（Hakuba Goryu）与白马47（Hakuba47）通用一日缆车票，成人（23～64 岁）在售票处为 ¥10,000、网上购票 ¥9,500</strong>，一张票即可在两个相连的滑雪场通用。现在最便宜的买法是网上购票：三日票 ¥25,000（每天约 ¥8,330，无需连续使用）；2027 年 3 月 10 日以后，春季一日票网上为 ¥8,500。13～22 岁青少年 ¥6,500（仅在售票处销售，须出示证件），6～12 岁儿童 ¥4,500，65～79 岁老年人 ¥9,500。¥7,500 的网上早鸟一日票已于 2026 年 12 月 15 日结束。
          </p>
          <p className={styles.bodyText}>
            所有票价均包含 ¥500 IC 卡押金，可在滑雪场内的押金退还机退还。白马47此前因积雪不足暂停营业，将于 2026 年 12 月 22 日几乎全面恢复开放。在白马，提供夜间滑雪的是五龙（上一季 18:00～21:30，白马山谷通用票不适用）。Klook 提供包含通用缆车票及双板或单板滑雪装备租赁的套餐。最后核实：{CHECKED}（白马47官方缆车票页面与公告）。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看白马47与五龙缆车票 →" }}
      stats={[
        { label: "一日票，网上", value: "¥9,500" },
        { label: "一日票，售票处", value: "¥10,000" },
        { label: "青少年 13～22 岁", value: "¥6,500" },
        { label: "儿童 6～12 岁", value: "¥4,500" },
      ]}
      verdict={
        <>
          <strong>重点：</strong>最该注意的是适用到 22 岁的青少年票价；未满 23 岁的游客，请勿在网上购票，带上护照到售票处购买。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "白马五龙与 47 一日票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人一日票在售票处为 ¥10,000，网上购票 ¥9,500。两日票和三日票可在同一雪季内分开使用，无需连续使用。押金退还机设在白马47、五龙 Escal Plaza 和饭森。
            </p>
          ),
          table: {
            head: ["票种", "儿童 6～12 岁", "青少年 13～22 岁", "成人 23～64 岁", "65～79 岁"],
            rows: [
              ["一日票，网上（首次购买）", "¥4,300", "仅限售票处", "¥9,500", "¥9,000"],
              ["一日票，售票处", "¥4,500", "¥6,500", "¥10,000", "¥9,500"],
              ["两日票，网上", "¥7,800", "仅限售票处", "¥17,500", "¥17,000"],
              ["三日票，网上", "¥11,300", "仅限售票处", "¥25,000", "¥24,500"],
              ["一日票，网上，春季（3 月 10 日以后）", "¥3,800", "仅限售票处", "¥8,500", "—"],
              ["一日票，售票处，春季", "¥4,000", "¥6,500", "¥9,000", "—"],
              ["两日票，售票处", "¥8,000", "¥11,500", "¥18,500", "¥17,500"],
              ["三日票，售票处", "¥11,500", "¥16,500", "¥26,000", "¥25,000"],
              ["一日票，网上早鸟（已于 2026 年 12 月 15 日结束）", "¥3,800", "—", "¥7,500", "—"],
            ],
            note: (
              <>
                最后核实：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>hakuba47.co.jp/en/lift-tickets/</a>。{" "}
                售票处的雪季初期价格（¥9,000）也只适用至 12 月 15 日，已结束。票价含可退还的 ¥500 IC 卡押金。Klook 的缆车票及装备租赁套餐按平台定价销售。
              </>
            ),
          },
        },
        {
          label: "夜间滑雪",
          title: "白马五龙可以夜间滑雪吗？",
          body: (
            <p className={styles.bodyText}>
              可以。五龙是白马山谷开放夜间滑雪的区域：2025-26 雪季在 Toomi 与饭森雪道开放到 3 月下旬，时间为 18:00～21:30，白马山谷通用票不适用。截至 2026 年 12 月 11 日，2026-27 雪季的夜间滑雪日期和票价尚未公布。{" "}
              <a href={NIGHT} target="_blank" rel="noopener" style={linkStyle}>白马山谷公告（2025-26）</a>。八方尾根没有夜间滑雪，请见{" "}
              <Link href="/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>白马八方尾根缆车票价格</Link>。
            </p>
          ),
        },
        {
          label: "开放期间与交通",
          title: "更便宜的春季票价什么时候开始？",
          stay22: "goryu",
          body: (
            <p className={styles.bodyText}>
              网上春季票价从 2027 年 3 月 10 日以后开始（日文版售票处公告标注的起始日期为 3 月 15 日）；雪季初期价格与网上早鸟票都已于 2026 年 12 月 15 日结束。半日票可从开放到 13:00，或从 12:00 到结束运营使用。缆车 IC 卡可在线充值，用于之后的日期和白马山谷的其他雪场。{" "}
              <a href={HOURS} target="_blank" rel="noopener" style={linkStyle}>官方日历</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 购买白马47与五龙缆车票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟行程：白马山谷的其他雪场",
        intro: "白马其他大型雪场和东京出发的巴士，也可以用同样方式预订。",
        tours: [
          withKlookLocale(hakubaHapponeBusLiftRental, LOCALE, {
            title: "白马八方尾根：东京往返巴士＋缆车票＋滑雪装备租赁",
            desc: "包含八方尾根缆车及吊椅式缆车的通用票、双板或单板装备套装，以及东京往返巴士",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "栂池高原缆车票（可加购装备租赁）",
            desc: "白马山谷最北端栂池高原的一日缆车票，可另外选择滑雪装备和滑雪服租赁",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "白马高速巴士（东京、横滨⇔白马）",
            desc: "往返东京站（锻冶桥停车场）或横滨与白马各滑雪场巴士站的直达巴士，也有夜间巴士班次",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          从东京和其他雪场前往的方法，请见 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白马滑雪行程（英文）</Link>与{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。想住五龙一带或八方，请见{" "}
          <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白马住宿区域（英文）</Link>；长野出发的巴士第一站停靠白马五龙，详见{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>东京到白马交通（英文）</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "白马五龙或白马47缆车票多少钱？",
          a: `白马47与五龙通用一日票，成人在售票处为 ¥10,000、网上 ¥9,500；网上三日票 ¥25,000；春季（2027 年 3 月 10 日以后）一日票网上 ¥8,500、售票处 ¥9,000。核实日期：${CHECKED}。`,
        },
        {
          q: "现在还有五龙早鸟缆车票吗？",
          a: `没有。网上早鸟一日票（成人 ¥7,500、儿童 ¥3,800）已于 2026 年 12 月 15 日结束。现在最便宜的是网上购票：一日票 ¥9,500，三日票 ¥25,000。核实日期：${CHECKED}。`,
        },
        {
          q: "白马五龙可以夜间滑雪吗？",
          a: "五龙在 2025-26 雪季于 Toomi 与饭森雪道开放 18:00～21:30 的夜间滑雪，白马山谷通用票不适用；截至 2026 年 12 月 11 日，2026-27 雪季的夜间滑雪日期尚未公布。",
        },
        {
          q: "有五龙和白马47通用的缆车票吗？",
          a: "有。白马47与白马五龙销售同一种通用缆车票，可用于两个相连的区域；两日票和三日票可在同一雪季内分开使用，无需连续使用。如果还要去白马的其他雪场，需要白马山谷通用票。",
        },
        {
          q: "有青少年优惠吗？",
          a: "有。13～22 岁一天 ¥6,500，只在售票中心（Ticket Center）销售，须出示写有出生日期的证件。",
        },
      ]}
      related={[
        { href: "/guides/attractions/hakuba-ski-tours", title: "白马滑雪行程（英文）" },
        { href: "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket", title: "白马八方尾根缆车票 2026-27" },
        { href: "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池缆车票价格" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "白马47与五龙缆车票＋滑雪装备租赁",
        desc: "通用缆车票加装备租赁组合。",
        label: "查看白马47与五龙缆车票 →",
      }}
    />
  );
}
