import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-11 (task
// jtk-20261211-R04; first edition jtk-20261203-TR02): same answer, stats, seven sections, five tables,
// the booking cards under the price table, same-day cards, links, five FAQ, related cards and banner,
// in the same order. Every figure is the English page's, read from niseko.ne.jp, hanazononiseko.com,
// grand-hirafu.jp and annupuri.info on 11 Dec 2026; nothing is added. Title term: 二世谷纜車票 —
// 二世谷 as in /zh-tw/guides/attractions/niseko-ski-tours and gltjp.com/zh-hant "二世谷(新雪谷)",
// 纜車票 as livejapan.com/zh-tw writes the four-area ticket ("全山共通纜車票"). Area names stay in
// Latin as on the niseko-ski-tours edition.
// Task jtk-20261219-C01 (19 Dec 2026): title led by 二世谷纜車票價格 (second title change); answer, the new
// "Hirafu 和 Hanazono 纜車票怎麼買？" section and FAQ re-read that day on niseko.ne.jp/en/lift/ (All Mountain
// peak 1 day 13,500 / 4-12 8,100 / 6 days 78,500; regular 12,600; early & spring 8,800; early season not
// sold online) and hanazononiseko.com/en/winter/resort/lift-tickets (Hirafu+Hanazono, counter / online:
// peak 1 day 12,500 / 11,800, 2 days 24,500 / 23,200, 6 days 72,500 / 68,800, night 6,900 / 6,200; regular
// 1 day 11,600 / 11,000; online first purchase +500 yen per keycard; sold online or at the Hanazono 308
// counter, 8:00 until 30 min before the gondola closes; multi-day consecutive only; ~60% of the terrain).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-19", LOCALE);
const TITLE = "二世谷纜車票價格 2026-27：全山通用票 ¥13,500";
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
const FAST = "https://en.grand-hirafu.jp/news/hirafu_fast_pass/";
const BLACK = "https://hanazononiseko.com/en/winter/resort/lift-tickets-black-pass";
const COLLECTIVE = "https://www.niseko.ne.jp/en/mountain-collective/";
const GUIDE = "https://www.niseko.ne.jp/en/news/your-ultimate-guide-to-getting-lift-passes-at-niseko-united/";
const TICKET_URL = klookFor(nisekoLiftTicketGearDelivery.url, LOCALE);
const RENTAL_URL = klookFor(nisekoSkiSnowboardRental.url, LOCALE);
const SHUTTLE_URL = klookFor(nisekoResortShuttleBus.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhTwNisekoLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      // Task jtk-20261208-P01: Simbye-first eSIM line on the first screen, ski cards under the main CTA.
      quickEsim
      underMainCta={<WinterSkiSameDayCards page="nisekoLift" />}
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb={TITLE}
      title={TITLE}
      description="二世谷纜車票價格 2026-27：全山通用票旺季一日 ¥13,500；Hirafu＋Hanazono 櫃檯 ¥12,500、線上 ¥11,800，附購買方式。"
      h1={<>二世谷纜車票價格 2026-27：<br />全山通用票 ¥13,500</>}
      subtitle="2026-27 雪季所有二世谷（新雪谷）纜車票價格：四區通用的 All Mountain Pass、Hirafu＋Hanazono 與 Annupuri 纜車票、夜間滑雪、季票，以及兩種新推出的快速通行票。"
      badges={[`${CHECKED} 查核`, "旺季一日票 ¥13,500", "四大雪場相連"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            2026-27 二世谷纜車票價格：Niseko United 全山通用 All Mountain Pass 成人一日票，售票櫃檯價格為<strong>旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）¥13,500</strong>、<strong>一般季 ¥12,600</strong>，旺季六日票 ¥78,500。只滑 Grand Hirafu 與 Hanazono 的 Hirafu＋Hanazono 纜車票旺季一日櫃檯 ¥12,500、官方線上商店 ¥11,800，夜滑專用票（16:00–19:00）櫃檯 ¥6,900。
          </p>
          <p className={styles.bodyText}>
            4～12 歲兒童的 All Mountain Pass 旺季一日票 ¥8,100，未滿 4 歲免費。雪季初期（2026 年 11 月 28 日至 12 月 11 日）纜車票只在雪場現場販售。Klook 販售 Hirafu 與 Hanazono 的纜車票套裝方案，包含雪具租借及飯店配送服務。資料來源為 Niseko United 與各雪場的官方網站，查核日：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看二世谷纜車票 →" }}
      stats={[
        { label: "All Mountain 旺季一日票", value: "¥13,500" },
        { label: "All Mountain 旺季六日票", value: "¥78,500" },
        { label: "Hirafu＋Hanazono 旺季一日票", value: "¥12,500" },
        { label: "Hirafu＋Hanazono 夜滑票", value: "¥6,900" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>All Mountain Pass 每天比 Hirafu＋Hanazono 纜車票貴 ¥1,000，還可在 Niseko Village 與 Annupuri 滑雪；線上購買約便宜 5%。住在 Hirafu、行程較短的話，較便宜的纜車票就能涵蓋約 60% 的雪場範圍。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "2026-27 二世谷纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              售票櫃檯價格：All Mountain Pass 成人旺季一日 ¥13,500、六日 ¥78,500；線上購買分別為 ¥12,800 與 ¥74,500。Grand Hirafu 與 Hanazono 共用同一張纜車票；Niseko Village 沒有單區一日票，須購買與 Annupuri 共通的纜車票，或使用 All Mountain Pass。下表為旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）價格。
            </p>
          ),
          table: {
            head: ["票種（旺季、櫃檯價格）", "成人一日", "4～12 歲一日", "成人六日", "4～12 歲六日"],
            rows: [
              ["最划算：線上購買 All Mountain", "¥12,800", "¥7,600", "¥74,500", "¥44,700"],
              ["All Mountain Pass（四區通用）", "¥13,500", "¥8,100", "¥78,500", "¥47,100"],
              ["Grand Hirafu＋Hanazono（共用一張票）", "¥12,500", "¥7,500", "¥72,500", "¥43,500"],
              ["Niseko Village（Annupuri＋Village 共通票）", "¥11,600", "¥7,000", "僅限線上", "僅限線上"],
              ["Annupuri 單區", "¥7,800", "¥4,900", "¥41,300", "¥25,900"],
              ["夜滑票，Hirafu＋Hanazono（16:00–19:00）", "¥6,900", "¥4,100", "—", "—"],
              ["夜滑票，Annupuri（16:30–19:30）", "¥3,700", "—", "—", "—"],
              ["All Mountain 季票", "¥184,400（整季）", "¥110,600（整季）", "—", "—"],
            ],
            note: (
              <>
                最後查核：2026-12-11。3 歲以下兒童免費。Annupuri＋Village 共通票在櫃檯販售 1～2 日票，線上販售 1～7 日票。Grand Hirafu 的售票櫃檯不販售 Hirafu＋Hanazono 的 4～7 日票，Hanazono 的櫃檯則有販售。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}、{ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}、
                {ext(SEASON, "季票")}。
              </>
            ),
          },
          afterTable: <WinterSkiSameDayCards page="nisekoLiftTable" />,
        },
        {
          label: "Hirafu＋Hanazono",
          title: "Hirafu 和 Hanazono 纜車票怎麼買？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Grand Hirafu 與 Hanazono 共用同一張纜車票，可在 Hanazono–Hirafu 官方線上商店或 Hanazono 308 售票櫃檯（8:00 起至吊廂停駛前 30 分鐘）購買；線上比櫃檯便宜約 5%，旺季成人一日 ¥11,800（櫃檯 ¥12,500）。線上首次購買每張 IC 卡另加 ¥500，多日票須連續使用。這張票約涵蓋二世谷 60% 的雪場範圍，不含 Niseko Village 與 Annupuri。{" "}
              <a href={HANAZONO} target="_blank" rel="noopener" style={linkStyle}>Hanazono 官方纜車票頁面</a>。
            </p>
          ),
          table: {
            head: ["Hirafu＋Hanazono 成人", "櫃檯", "線上"],
            rows: [
              ["最便宜：線上購買旺季一日", "¥12,500", "¥11,800"],
              ["旺季二日", "¥24,500", "¥23,200"],
              ["旺季六日", "¥72,500", "¥68,800"],
              ["一般季一日", "¥11,600", "¥11,000"],
              ["夜滑票（16:00–19:00，旺季）", "¥6,900", "¥6,200"],
            ],
            note: (
              <>
                最後查核：2026-12-19。旺季為 2026 年 12 月 24 日至 2027 年 2 月 28 日，3 歲以下免費。資料來源：{ext(HANAZONO, "hanazononiseko.com/en/winter/resort/lift-tickets")}。
              </>
            ),
          },
          ctas: [{ href: TICKET_URL, label: "在 Klook 查看 Hirafu＋Hanazono 纜車票＋雪具租借 →" }],
        },
        {
          label: "雪季",
          title: "一般季、雪季初期與春季的二世谷纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              一般季（2026 年 12 月 12～23 日與 2027 年 3 月 1～22 日）All Mountain Pass 一日 ¥12,600；雪季初期與春季降至 ¥8,800，雪季尾聲（2027 年 4 月 5 日至 5 月 5 日）為 ¥6,300。13～15 歲及 65 歲以上旅客旺季一日 ¥11,500。
            </p>
          ),
          table: {
            head: ["票種（櫃檯價格）", "旺季", "一般季", "雪季初期與春季", "雪季尾聲"],
            rows: [
              ["All Mountain 一日，成人", "¥13,500", "¥12,600", "¥8,800", "¥6,300"],
              ["All Mountain 一日，4～12 歲", "¥8,100", "¥7,600", "¥5,300", "¥3,800"],
              ["All Mountain 六日，成人", "¥78,500", "¥73,100", "¥51,200", "—"],
              ["All Mountain 六日，4～12 歲", "¥47,100", "¥43,900", "¥30,700", "—"],
              ["Hirafu＋Hanazono 一日，成人", "¥12,500", "¥11,600", "¥7,800", "¥5,300"],
              ["Hirafu＋Hanazono 一日，4～12 歲", "¥7,500", "¥7,000", "¥4,700", "¥3,600"],
              ["Hirafu＋Hanazono 六日，成人", "¥72,500", "¥67,100", "¥44,300", "¥31,800"],
              ["Hirafu＋Hanazono 下午 4 小時，成人", "¥8,900", "¥8,300", "¥5,800", "¥5,000"],
              ["夜滑票，Hirafu＋Hanazono，成人", "¥6,900", "¥6,400", "—", "—"],
              ["50 小時票，All Mountain（僅限線上）", "¥121,200", "¥121,200", "¥121,200", "¥121,200"],
            ],
            note: (
              <>
                最後查核：2026-12-11。All Mountain Pass 不販售下午票與夜滑專用票。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}。
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "在 Klook 查看二世谷纜車票＋雪具租借 →" },
            { href: RENTAL_URL, label: "預約二世谷雪具租借 →" },
          ],
        },
        {
          label: "纜車票怎麼選",
          title: "二世谷 All Mountain Pass 值得買嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只要有任何一天會去 Niseko Village 或 Annupuri 滑雪，就值得：旺季 All Mountain Pass 每天比 Hirafu＋Hanazono 貴 ¥1,000（六日差 ¥6,000），多了另外兩區，以及免費搭乘各區之間的 Niseko United Shuttle。Hanazono 表示其共用纜車票約涵蓋 60% 的雪場範圍，因此住在 Hirafu、短期停留且只滑 Hirafu 與 Hanazono 的話，買這張票較便宜。
            </p>
          ),
          table: {
            head: ["成人一日票", "適用區域", "旺季", "一般季"],
            rows: [
              ["All Mountain Pass", "Hirafu、Hanazono、Niseko Village、Annupuri＋接駁車", "¥13,500", "¥12,600"],
              ["Hirafu＋Hanazono", "Grand Hirafu、Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri＋Niseko Village", "Annupuri、Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri 單區", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                最後查核：2026-12-11。以上為售票櫃檯價格。Niseko United 表示，單一雪場纜車票無法搭乘 Niseko United Shuttle。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}、{ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}。
                交通方式：<Link href="/zh-tw/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>札幌到二世谷巴士</Link>；
                住宿區域：<Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿區域（英文）</Link>；
                滑雪課程與導覽行程：<Link href="/zh-tw/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>。
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "在 Klook 購買二世谷纜車票 →" },
            { href: SHUTTLE_URL, label: "在 Klook 查看機場–二世谷接駁巴士 →" },
          ],
        },
        {
          label: "在哪裡買",
          title: "二世谷纜車票在哪裡買最便宜？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Niseko United 官方線上商店最便宜：比櫃檯便宜約 5%（旺季一日 ¥12,800，櫃檯為 ¥13,500），當天也能購買，付款 15 分鐘後即可使用。首次購買須另付不退還的 ¥500 IC 卡費用，只能用信用卡付款，線上購買的纜車票無法取消。持 Mountain Collective 通行證者可在二世谷免費滑兩天 All Mountain。{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>官方纜車票線上購票頁面</a>。
            </p>
          ),
          table: {
            head: ["購買管道", "All Mountain 成人旺季一日", "條件"],
            rows: [
              ["最便宜：Niseko United 線上商店", "¥12,800", "12 月 12 日起；首次購買加 ¥500 IC 卡；限信用卡；不可退款"],
              ["雪場售票櫃檯", "¥13,500", "雪季初期纜車票與未滿 4 歲免費票只能在櫃檯辦理"],
              ["All Mountain 8～12 日票", "僅限線上", "旺季 8 日 ¥99,200；櫃檯不販售"],
              ["Mountain Collective Pass", "免費 2 天", "之後每天 5 折；可在四個雪場任一處領取"],
              ["Ikon Pass", "依 Ikon 方案天數", "親友：All Mountain 一日票 75 折"],
              ["Klook（Hirafu＋Hanazono 附雪具租借）", "請見 Klook", "雪具送到二世谷住宿；請確認適用區域"],
            ],
            note: (
              <>
                最後查核：2026-12-11。資料來源：{ext(ONLINE, "niseko.ne.jp/en/online-liftpass/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}、{ext(COLLECTIVE, "Niseko 的 Mountain Collective 頁面")}、
                {ext(GUIDE, "Niseko United 纜車票指南")}。線上購買的 IC 卡遺失時，可在櫃檯以 ¥3,500 補發。
              </>
            ),
          },
          ctas: [{ href: TICKET_URL, label: "在 Klook 查看二世谷纜車票＋雪具租借 →" }],
        },
        {
          label: "快速通行票",
          title: "二世谷有快速通行票（Fast Pass）嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              有，2026-27 雪季有兩種，都附 All Mountain Pass 一日票：HIRAFU FAST PASS 最多 4 人一組 ¥300,000（每天限 10 組，2026 年 12 月 18 日至 2027 年 3 月 22 日），可走 Grand Hirafu 所有纜車與吊廂的優先通道；Hanazono Black Pass 旺季成人每人 ¥150,000（每天前 20 張），可走 Hanazono 優先閘門，1 號纜車 7:30 起搭乘。兩者購買後皆不可取消。
            </p>
          ),
          table: {
            head: ["快速通行票", "價格", "名額與販售", "內容"],
            rows: [
              ["HIRAFU FAST PASS（Grand Hirafu）", "最多 4 人 ¥300,000；每增加 1 人 +¥75,000（最多 6 人）", "每天 10 組；於 Grand Hirafu 官網預約", "優先通道、All Mountain 一日票、高級雪具租借、King Gondola 前停車位"],
              ["Hanazono Black Pass，成人", "旺季 ¥150,000／一般季 ¥130,000／雪季初期與春季 ¥100,000", "每天前 20 張；Hanazono 308 櫃檯 7:00 起販售；不提供線上購買", "Hanazono 所有纜車優先閘門、1 號纜車 7:30 起、All Mountain 一日票"],
              ["Hanazono Black Pass，4～12 歲", "旺季 ¥90,000／一般季 ¥70,000／雪季初期與春季 ¥50,000", "同上", "同上"],
            ],
            note: (
              <>
                最後查核：2026-12-11。資料來源：{ext(FAST, "en.grand-hirafu.jp HIRAFU FAST PASS")}、
                {ext(BLACK, "hanazononiseko.com Black Pass")}。Grand Hirafu 的滑雪學校課程也使用專用通道。
              </>
            ),
          },
        },
        {
          label: "夜間滑雪",
          title: "二世谷可以夜間滑雪嗎？",
          body: (
            <p className={styles.bodyText}>
              可以，期間為 2026 年 12 月 12 日至 2027 年 3 月 22 日：All Mountain 一日票可使用至最後一天的夜滑時段結束為止，等於已包含夜滑。夜滑專用票只有單一雪場票：Hirafu＋Hanazono 16:00–19:00 旺季 ¥6,900、一般季 ¥6,400（線上 ¥6,200 與 ¥5,700），Annupuri 16:30–19:30 為 ¥3,700，Niseko Village 也開放 16:00–19:00 夜滑。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方纜車票頁面</a>、
              <a href={GUIDE} target="_blank" rel="noopener" style={linkStyle}>Niseko United 纜車票指南</a>。
            </p>
          ),
        },
        {
          label: "開放期間",
          title: "2026-27 二世谷各區開放到什麼時候？",
          stay22: "hirafu",
          body: (
            <p className={styles.bodyText}>
              四個雪場皆於 2026 年 11 月 28 日開放。Grand Hirafu 與 Annupuri 預定開放到 2027 年 5 月 5 日，Hanazono 到 4 月 11 日，Niseko Village 到 4 月 4 日。多日票須連續使用，纜車票僅限購票者本人使用。開放日期可能依積雪狀況調整。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方開放日程</a>。
            </p>
          ),
          ctas: [{ href: SHUTTLE_URL, label: "購買二世谷接駁巴士車票 →" }],
        },
      ]}
      sameDay={{
        heading: "二世谷滑雪行程搭配推薦：雪具租借與交通",
        intro: "多數前往二世谷滑雪的旅客，也會一併預訂雪具租借服務及雪場接駁巴士。",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "二世谷滑雪與單板雪具租借（Rhythm，Hirafu）",
            desc: "出發前預約雙板或單板、雪靴與雪衣，在二世谷纜車山腳的 Hirafu 領取雪具",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "二世谷接駁巴士（新千歲機場與札幌）",
            desc: "往返二世谷與新千歲機場或札幌的直達巴士，預訂車票後，每人可攜帶滑雪裝備及一件行李",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "留壽都一日纜車票＋札幌出發巴士",
            desc: "留壽都一日纜車票加上札幌市中心出發的來回滑雪巴士，纜車票僅限搭乘巴士當天使用",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          從機場或市區前往：<Link href="/zh-tw/guides/transport/sapporo-to-niseko-transfer" style={linkStyle}>札幌到二世谷巴士</Link>，附冬季滑雪巴士時刻表。{" "}
          纜車站附近的住宿：<Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿區域（英文）</Link>，比較 Hirafu、Niseko Village、Annupuri 與俱知安的住宿區域。{" "}
          滑雪課程與四大區域，請見 <Link href="/zh-tw/guides/attractions/niseko-ski-tours" style={linkStyle}>二世谷滑雪</Link>與{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>。北海道其他冬季行程，請見{" "}
          <Link href="/zh-tw/guides/attractions/hokkaido-winter-tours" style={linkStyle}>北海道冬季一日遊</Link>與{" "}
          <Link href="/zh-tw/guides/attractions/sapporo-ski-day-trip" style={linkStyle}>札幌出發滑雪一日遊</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "2026-27 二世谷纜車票價格是多少？",
          a: `Niseko United 全山通用 All Mountain Pass 成人一日票，櫃檯價格旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）¥13,500、一般季 ¥12,600、雪季初期與春季 ¥8,800；旺季六日票 ¥78,500。Hirafu＋Hanazono 纜車票旺季一日櫃檯 ¥12,500。查核日：${CHECKED}。`,
        },
        {
          q: "Hirafu 和 Hanazono 纜車票怎麼買？",
          a: "在 Hanazono–Hirafu 官方線上商店或 Hanazono 308 售票櫃檯購買；旺季成人一日線上 ¥11,800、櫃檯 ¥12,500，線上首次購買每張 IC 卡加 ¥500，多日票須連續使用。",
        },
        {
          q: "二世谷 All Mountain Pass 值得買嗎？",
          a: "會去 Niseko Village 或 Annupuri 滑雪的話值得：旺季每天只比 Hirafu＋Hanazono 纜車票貴 ¥1,000（¥13,500 對 ¥12,500），還能搭乘四區之間的 Niseko United Shuttle。Hirafu＋Hanazono 約涵蓋 60% 的雪場範圍。",
        },
        {
          q: "二世谷纜車票在哪裡買最便宜？",
          a: "Niseko United 官方線上商店，比櫃檯便宜約 5%（All Mountain 旺季一日 ¥12,800），首次購買加收 ¥500 IC 卡費用。雪季初期纜車票只在櫃檯販售；持 Mountain Collective 通行證者可免費滑兩天 All Mountain。",
        },
        {
          q: "二世谷可以夜間滑雪嗎？",
          a: "可以，期間為 2026 年 12 月 12 日至 2027 年 3 月 22 日。All Mountain 一日票可使用至夜滑結束；Hirafu＋Hanazono 夜滑專用票（16:00–19:00）旺季 ¥6,900，Annupuri（16:30–19:30）為 ¥3,700。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/niseko-ski-tours", title: "二世谷滑雪" },
        { href: "/guides/attractions/rusutsu-lift-ticket", title: "留壽都纜車票價格（英文）" },
        { href: "/guides/attractions/kiroro-lift-ticket", title: "喜樂樂纜車票價格（英文）" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "雪具送到飯店，輕鬆滑二世谷",
        desc: "包含雪具租借及飯店配送服務的二世谷纜車票。",
        label: "查看二世谷纜車票 →",
      }}
    />
  );
}
