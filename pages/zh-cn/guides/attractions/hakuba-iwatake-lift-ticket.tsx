import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-19 (task
// jtk-20261219-TR02): same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Every figure is the English page's, read on 8 Dec 2026 from
// iwatake-mountain-resort.com/winter/rates and /access and the Alpico Nagano-Hakuba timetable and fare PDFs;
// nothing is added. Title term: 白马岩岳缆车票 (Singapore / Malaysia), in the same form as the zh-cn
// hakuba-happo-one-lift-ticket edition (白马八方尾根缆车票); 白马岩岳滑雪场 appears in the body.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://iwatake-mountain-resort.com/winter/rates";
const ACCESS = "https://iwatake-mountain-resort.com/access";
const BUS = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "hakuba-iwatake-lift-ticket");
const TICKET_URL = klookFor(iwatakeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ZhCnHakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="白马岩岳缆车票"
      title="白马岩岳缆车票 2026-27：一日 ¥7,500 与网上购票价格"
      description="白马岩岳缆车票 2026-27：成人一日 ¥7,500，提前网上购票 ¥6,800，早鸟票 ¥5,700 售至 12 月 13 日，儿童 ¥4,300。12 月 18 日开放。"
      h1={<>白马岩岳缆车票 2026-27：<br />一日票与网上购票价格</>}
      subtitle="2026-27 雪季在白马岩岳滑雪场滑一天要花多少钱、网上购票与早鸟票价格、开放期间，以及从长野出发的巴士。"
      badges={[`${CHECKED} 确认`, "一日 ¥7,500", "12 月 18 日开放"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>白马岩岳一日票在售票处购买，成人为 ¥7,500</strong>，小学生 ¥4,300，60 岁以上 ¥7,100。提前网上购票为 ¥6,800（儿童 ¥3,900）。早鸟一日票（¥5,700）只售至 2026 年 12 月 13 日。
          </p>
          <p className={styles.bodyText}>
            2026-27 雪季为 2026 年 12 月 18 日至 2027 年 3 月 28 日。12 月 18～25 日与 3 月 15～28 日的一日票为 ¥5,500。每张缆车票都需支付 ¥1,000 押金，归还票卡时退还。Klook 提供可加选装备租赁的一日票。数据来自白马岩岳山地度假村（Hakuba Iwatake Mountain Resort）官网，确认日期：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看岩岳缆车票 →" }}
      stats={[
        { label: "一日票，成人", value: "¥7,500" },
        { label: "提前网上购票", value: "¥6,800" },
        { label: "早鸟票（至 12 月 13 日）", value: "¥5,700" },
        { label: "雪季初期／春季", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>总结：</strong>12 月 13 日前购买为 ¥5,700；之后提前网上购票，比售票处的 ¥7,500 便宜 ¥700。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "白马岩岳缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下为 2026-27 雪季的售票处价格与网上价格。儿童指小学生；60 岁以上须出示身份证件。每位成人可带 1 名学龄前儿童免费乘坐。两日票须在连续两天使用。冬季每张缆车票另加 ¥1,000 押金，归还时退还。
            </p>
          ),
          table: {
            head: ["票种", "成人", "儿童（小学生）", "60 岁以上"],
            rows: [
              ["一日票", "¥7,500", "¥4,300", "¥7,100"],
              ["一日票，提前网上购票", "¥6,800", "¥3,900", "—"],
              ["半日票（上午或下午）", "¥7,000", "¥3,700", "¥6,500"],
              ["两日票（连续两天）", "¥13,200", "¥7,300", "¥12,100"],
              ["两日票，提前网上购票", "¥12,300", "¥6,800", "—"],
              ["早鸟一日票（售至 12 月 13 日）", "¥5,700", "¥3,600", "—"],
              ["雪季初期／春季一日票", "¥5,500", "¥2,800", "¥5,500"],
            ],
            note: (
              <>
                官方价格，确认日期：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料来源</a>。{" "}
                Klook 的一日票可加选装备租赁，价格由 Klook 自行设定。
              </>
            ),
          },
        },
        {
          label: "开放期间",
          title: "白马岩岳什么时候开放？",
          body: (
            <p className={styles.bodyText}>
              2026-27 冬季雪季为 2026 年 12 月 18 日至 2027 年 3 月 28 日。雪季初期价格适用于 12 月 18～25 日，春季价格适用于 3 月 15～28 日。上午票从开放至 13:00，下午票从 12:00 起可用。儿童滑雪日（12 月 20 日、1 月 17 日、2 月 21 日与 3 月 21 日）儿童一日票免费。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方票价页面</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 购买岩岳缆车票 →" }],
        },
        {
          label: "交通",
          title: "怎么去白马岩岳？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              从长野站出发，开往白马的 Alpico 特急巴士停靠岩岳缆车站前。在白马村内，12 月 18 日至 3 月 28 日有免费村内接驳巴士开往缆车站，供滑雪场使用者乘坐。{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>Alpico 长野～白马巴士</a>。新宿出发的高速巴士冬季只开到八方，不停靠岩岳；各滑雪场的下车站与所有票价请见{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>东京到白马：巴士与新干线比较（英文）</Link>。
            </p>
          ),
          table: {
            head: ["出发地", "路线", "时间", "票价（成人）"],
            rows: [
              ["长野站（东口）", "Alpico 特急巴士，开往白马岩岳山地度假村", "8:05 → 9:40", "¥3,500"],
              ["长野站（东口）", "开往栂池的特急巴士，在岩岳新田（旅馆区）下车", "例：8:25 → 9:45", "¥3,500"],
              ["白马站／八方", "免费村内接驳巴士，开往岩岳缆车站", "请见接驳巴士时刻表", "免费"],
              ["新宿高速巴士总站（Busta Shinjuku）", "高速巴士到八方巴士总站（岩岳站仅春季至秋季停靠），再换乘村内接驳巴士", "7:35 → 八方 12:48", "¥6,400 起（冬季）"],
            ],
            note: (
              <>
                冬季时刻表（2026 年 12 月 12 日至 2027 年 3 月 26 日），确认日期：{CHECKED}。{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方交通信息页面</a>。
              </>
            ),
          },
          ctas: [{ href: klookFor(naganoHakubaShuttleBus.url, LOCALE), label: "在 Klook 预订长野～白马接驳巴士 →" }],
        },
        {
          label: "住宿",
          title: "去白马岩岳住哪里？",
          stay22: "iwatake",
          body: (
            <>
              <p className={styles.bodyText}>
                岩岳新田的旅馆位于雪道山脚；八方与白马站周边需要乘接驳巴士前往，但餐厅更多。各区域介绍请见{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白马住宿区域（英文）</Link>。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(hakubaHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  在 Klook 查看白马酒店 →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  在 Trip.com 比较白马住宿 →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "同一趟行程：白马装备租赁与其他滑雪场",
        intro: "岩岳位于白马山谷中八方尾根与栂池之间。",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "Spicy 双板及单板滑雪装备套组租赁（长野白马）",
            desc: "提前预订 Spicy 在八方、岩岳、栂池、Echoland 与和田野各店的双板及单板滑雪装备套组",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "长野站⇔白马接驳巴士",
            desc: "从长野站东口开往白马 47、八方、岩岳与栂池的 SNOWLINER 巴士，可携带双板与单板滑雪装备",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "栂池高原缆车票（可加购装备租赁）",
            desc: "白马山谷最北端栂池高原的一日缆车票，可另外选择滑雪装备和滑雪服租赁",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          白马山谷的其他滑雪场请见 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白马滑雪行程（英文）</Link>、{" "}
          <Link href="/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>白马八方尾根缆车票价格</Link>与{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>东京到白马交通（英文）</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "白马岩岳缆车票多少钱？",
          a: `2026-27 雪季成人一日票在售票处为 ¥7,500，提前网上购票为 ¥6,800。儿童为 ¥4,300。确认日期：${CHECKED}。`,
        },
        {
          q: "白马岩岳滑雪场有早鸟票吗？",
          a: "有。早鸟一日票成人 ¥5,700、儿童 ¥3,600，售至 2026 年 12 月 13 日。",
        },
        {
          q: "白马岩岳 2026-27 雪季什么时候开放？",
          a: "2026 年 12 月 18 日开放，雪季至 2027 年 3 月 28 日。12 月 25 日前一日票为 ¥5,500。",
        },
        {
          q: "缆车票需要押金吗？",
          a: "需要，¥1,000。冬季归还票卡时退还（票卡脏污或损坏则不退）。",
        },
        {
          q: "怎么从长野站去白马岩岳？",
          a: "在长野站东口乘坐 Alpico 特急巴士。8:05 的班次开往白马岩岳山地度假村站，9:40 到达，票价 ¥3,500。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket", title: "白马八方尾根缆车票 2026-27" },
        { href: "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池缆车票价格" },
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "白马住宿区域（英文）" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "白马滑雪行程（英文）" },
      ]}
      banner={{
        title: "在白马岩岳滑雪",
        desc: "一日缆车票，可加选装备租赁。",
        label: "查看岩岳缆车票 →",
      }}
    />
  );
}
