import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import HakubaLiftNextSteps from "../../../../components/HakubaLiftNextSteps";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { naganoHakubaShuttleBus, spicyHakubaSkiRental } from "../../../../lib/klook-links";
import { tsugaikeLiftTicketRental } from "../../../../lib/klook-links-a35";
import { iwatakeLiftTicketRental, hakubaHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-21 (task
// jtk-20261221): same answer, stats, verdict, five sections (new "cheapest by date" table first), same-day
// cards, links, five FAQ, related cards and banner, in the same order. Figures are the English page's:
// iwatake-mountain-resort.com/winter/rates re-read 21 Dec 2026 (prices unchanged; early bird ended 13 Dec),
// news 2026-12-16 (opened 18 Dec for sightseeing only), /winter/course_lift 2026-12-19 (all runs closed),
// Hakuba Valley ticket ¥11,100 (13+) from happo-one.jp; /access and the Alpico timetable and fare PDFs as
// read on 8 Dec 2026. Title term: 白马岩岳缆车票, in the same form as the zh-cn
// hakuba-happo-one-lift-ticket edition (白马八方尾根缆车票); 白马岩岳滑雪场 appears in the body.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-21", LOCALE);
const NEWS = "https://iwatake-mountain-resort.com/news";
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
      description="白马岩岳缆车票 2026-27：12 月 25 日前一日 ¥5,500，之后网上购票 ¥6,800、售票处 ¥7,500，儿童 ¥4,300。开放至 3 月 28 日，早鸟票已结束。"
      h1={<>白马岩岳缆车票 2026-27：<br />一日票与网上购票价格</>}
      subtitle="白马岩岳滑雪场现在滑一天要花多少钱、根据滑雪日期购买哪种票最划算、现在能不能滑雪，以及从长野出发的巴士。"
      badges={[`${CHECKED} 确认`, "截至 12 月 25 日（含当天）¥5,500", "开放至 3 月 28 日"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="iwatake" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>现在能买到的最便宜白马岩岳一日票，成人为 ¥5,500</strong>——这是 2026 年 12 月 18～25 日的雪季初期价格（儿童 ¥2,800）。12 月 26 日起，<strong>提前网上购票为 ¥6,800</strong>，现场购票为 ¥7,500（儿童 ¥3,900／¥4,300）；2027 年 3 月 15～28 日票价将恢复至 ¥5,500。¥5,700 的早鸟票已于 2026 年 12 月 13 日停售。
          </p>
          <p className={styles.bodyText}>
            2026-27 雪季为 2026 年 12 月 18 日至 2027 年 3 月 28 日，但截至 12 月 21 日仅开放观光项目：官网公告雪道积雪不足，雪道将根据降雪情况分阶段开放。每张缆车票都需支付 ¥1,000 押金，归还票卡时退还押金。Klook 提供可加购滑雪装备租赁服务的一日票。最后确认：{CHECKED}（白马岩岳官方票价页面）。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看岩岳缆车票 →" }}
      stats={[
        { label: "一日票，12 月 18～25 日", value: "¥5,500" },
        { label: "提前网上购票（12 月 26 日起）", value: "¥6,800" },
        { label: "现场购票", value: "¥7,500" },
        { label: "春季（3 月 15～28 日）", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>总结：</strong>截至 12 月 25 日（含当天）买 ¥5,500 的雪季初期票最便宜；12 月 26 日起提前网上购票（¥6,800，两日票折合每天 ¥6,150），比现场购票的 ¥7,500 划算。
        </>
      }
      sections={[
        {
          label: "按日期最便宜",
          title: "根据滑雪日期，购买哪种岩岳缆车票最划算？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              最划算的购票方式取决于滑雪日期：雪季初期与春季价格比网上价格便宜；其余时段，网上购票比现场购票更划算。
            </p>
          ),
          table: {
            head: ["滑雪日期", "最便宜的成人一日票", "儿童", "对比"],
            rows: [
              ["2026 年 12 月 18～25 日", "雪季初期一日票 ¥5,500", "¥2,800", "现场购买 ¥7,500"],
              ["2026 年 12 月 26 日至 2027 年 3 月 14 日", "提前网上购票 ¥6,800（两日 ¥12,300）", "¥3,900", "现场购买 ¥7,500"],
              ["2027 年 3 月 15～28 日", "春季一日票 ¥5,500", "¥2,800", "现场购买 ¥7,500"],
              ["早鸟票（已于 2026 年 12 月 13 日停售）", "¥5,700——已停售", "¥3,600", "—"],
            ],
            note: (
              <>
                最后确认：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>iwatake-mountain-resort.com/winter/rates</a>。
              </>
            ),
          },
        },
        {
          label: "票价",
          title: "白马岩岳缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人一日票现场购票为 ¥7,500，提前网上购票为 ¥6,800。儿童票适用于小学生；60 岁及以上人士须出示身份证明文件。每位成人可带 1 名学龄前儿童免费乘坐。两日票须在连续两天使用。冬季每张缆车票另加 ¥1,000 押金，归还票卡时退还押金。
            </p>
          ),
          table: {
            head: ["票种", "成人", "儿童（小学生）", "60 岁以上"],
            rows: [
              ["一日票，雪季初期（12 月 18～25 日）／春季（3 月 15～28 日）", "¥5,500", "¥2,800", "¥5,500"],
              ["一日票，提前网上购票", "¥6,800", "¥3,900", "—"],
              ["一日票，现场购买", "¥7,500", "¥4,300", "¥7,100"],
              ["半日票（上午或下午）", "¥7,000", "¥3,700", "¥6,500"],
              ["两日票（连续两天）", "¥13,200", "¥7,300", "¥12,100"],
              ["两日票，提前网上购票", "¥12,300", "¥6,800", "—"],
              ["早鸟一日票（已于 2026 年 12 月 13 日停售）", "¥5,700", "¥3,600", "—"],
            ],
            note: (
              <>
                最后确认：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方资料来源</a>。{" "}
                HAKUBA VALLEY（白马谷）通票（Hakuba Valley ticket，13 岁以上每天 ¥11,100）也可在岩岳使用。Klook 的一日票可加购滑雪装备租赁服务，具体售价由 Klook 制定。
              </>
            ),
          },
        },
        {
          label: "开放情况",
          title: "白马岩岳现在能滑雪吗？",
          body: (
            <p className={styles.bodyText}>
              截至 2026 年 12 月 21 日仍未开放滑雪。雪季已于 12 月 18 日开始，但因雪道积雪不足，目前仅开放观光项目，包括缆车、景观观赏及各项活动；雪道将根据降雪情况分阶段开放，每次变动都会在官网新闻页公布。雪季预计持续至 2027 年 3 月 28 日。上午票从开放至 13:00，下午票从 12:00 起可用。儿童滑雪日（1 月 17 日、2 月 21 日与 3 月 21 日）儿童一日票免费。{" "}
              <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>官方开放公告</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 购买岩岳缆车票 →" }],
        },
        {
          label: "交通",
          title: "怎么去白马岩岳？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              从长野站出发，开往白马的 Alpico 特快巴士停靠岩岳缆车站前。在白马村内，12 月 18 日至 3 月 28 日有免费村内接驳巴士开往缆车站，供滑雪场使用者乘坐。{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>Alpico 长野～白马巴士</a>。新宿出发的高速巴士冬季只开到八方，不停靠岩岳；各滑雪场的下车站与所有票价请见{" "}
              <Link href="/zh-cn/guides/transport/tokyo-to-hakuba" style={linkStyle}>东京到白马：巴士与新干线比较</Link>。
            </p>
          ),
          table: {
            head: ["出发地", "路线", "时间", "票价（成人）"],
            rows: [
              ["长野站（东口）", "Alpico 特快巴士，开往白马岩岳山岳度假村（Hakuba Iwatake Mountain Resort）", "8:05 → 9:40", "¥3,500"],
              ["长野站（东口）", "开往栂池的特快巴士，在岩岳新田（旅馆区）下车", "例：8:25 → 9:45", "¥3,500"],
              ["白马站／八方", "免费村内接驳巴士，开往岩岳缆车站", "请见接驳巴士时刻表", "免费"],
              ["新宿高速巴士总站（Busta Shinjuku）", "高速巴士到八方巴士总站（该巴士仅在春季至秋季停靠岩岳站），再换乘村内接驳巴士", "7:35 → 八方 12:48", "¥6,400 起（冬季）"],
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
                岩岳新田的旅馆位于滑雪场山脚下；如果住在八方或白马站周边，需要搭乘接驳巴士前往滑雪场，但餐厅更多。各区域介绍请见{" "}
                <Link href="/zh-cn/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>白马住宿区域</Link>。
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
        intro: "岩岳位于 HAKUBA VALLEY（白马谷）中八方尾根与栂池之间。",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "Spicy 双板及单板滑雪装备套装租赁（长野白马）",
            desc: "提前预订 Spicy 在八方、岩岳、栂池、Echoland 与和田野各店的双板及单板滑雪装备套装",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "长野站⇔白马接驳巴士",
            desc: "从长野站（新干线车站）东口开往白马 47、八方、岩岳与栂池的 SNOWLINER 巴士，可携带双板或单板滑雪装备",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "栂池高原缆车票（可加购滑雪装备租赁服务）",
            desc: "白马谷最北端栂池高原的一日缆车票，可另外选择滑雪装备和滑雪服租赁",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          白马谷的其他滑雪场请见 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白马滑雪行程（英文）</Link>、{" "}
          <Link href="/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>白马八方尾根缆车票价格</Link>与{" "}
          <Link href="/zh-cn/guides/transport/tokyo-to-hakuba" style={linkStyle}>东京到白马交通</Link>。出发前请参考{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "白马岩岳缆车票多少钱？",
          a: `成人一日票在 2026 年 12 月 18～25 日为 ¥5,500，之后提前网上购票 ¥6,800、现场购票 ¥7,500，2027 年 3 月 15～28 日票价将恢复至 ¥5,500。儿童票价为 ¥2,800、¥3,900 或 ¥4,300。确认日期：${CHECKED}。`,
        },
        {
          q: "现在还有白马岩岳早鸟票吗？",
          a: "没有。早鸟一日票（成人 ¥5,700、儿童 ¥3,600）已于 2026 年 12 月 13 日停售。现在最便宜的是截至 12 月 25 日（含当天）的 ¥5,500 雪季初期票，之后是提前网上购票 ¥6,800。",
        },
        {
          q: "白马岩岳现在能滑雪吗？",
          a: "截至 2026 年 12 月 21 日仍未开放滑雪：雪季于 12 月 18 日开始，但因雪道积雪不足，目前仅开放观光项目，雪道将根据降雪情况分阶段开放。雪季预计持续至 2027 年 3 月 28 日。",
        },
        {
          q: "缆车票需要押金吗？",
          a: "需要，押金为 ¥1,000。冬季归还票卡时退还押金（票卡脏污或损坏则不退）。",
        },
        {
          q: "怎么从长野站去白马岩岳？",
          a: "在长野站东口乘坐 Alpico 特快巴士。8:05 的班次开往白马岩岳山岳度假村（Hakuba Iwatake Mountain Resort）站，9:40 到达，票价 ¥3,500。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket", title: "白马八方尾根缆车票 2026-27" },
        { href: "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池缆车票价格" },
        { href: "/zh-cn/guides/attractions/where-to-stay-in-hakuba", title: "白马住宿推荐 2026-27：滑雪住哪个区域、价格与接驳巴士" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "白马滑雪行程（英文）" },
      ]}
      banner={{
        title: "在白马岩岳滑雪",
        desc: "一日缆车票，可加购滑雪装备租赁服务。",
        label: "查看岩岳缆车票 →",
      }}
    />
  );
}
