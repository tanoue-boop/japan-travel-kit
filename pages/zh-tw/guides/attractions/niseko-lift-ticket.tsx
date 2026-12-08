import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { nisekoLiftTicketGearDelivery, nisekoSkiSnowboardRental, nisekoResortShuttleBus } from "../../../../lib/klook-links";
import { rusutsuLiftPassBusSapporo } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/attractions/niseko-lift-ticket) as of 2026-12-03 (task
// jtk-20261203-TR02): same answer, stats, five sections, two tables, same-day cards, links, five
// FAQ, related cards and banner, in the same order. Every figure is the English page's, read from
// niseko.ne.jp, hanazononiseko.com, grand-hirafu.jp and annupuri.info on 3 Dec 2026; nothing is
// added. Title term: 二世谷纜車票 — 二世谷 as in /zh-tw/guides/attractions/niseko-ski-tours and
// gltjp.com/zh-hant "二世谷(新雪谷)", 纜車票 as livejapan.com/zh-tw writes the four-area ticket
// ("全山共通纜車票"). Area names stay in Latin as on the niseko-ski-tours edition.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/niseko-lift-ticket";
const CHECKED = dateLabel("2026-12-03", LOCALE);
const OFFICIAL = "https://www.niseko.ne.jp/en/lift/";
const HANAZONO = "https://hanazononiseko.com/en/winter/resort/lift-tickets";
const ANNUPURI = "https://annupuri.info/en/lift-tickets/";
const ONLINE = "https://www.niseko.ne.jp/en/online-liftpass/";
const SEASON = "https://www.niseko.ne.jp/en/all-mountain-season-pass/";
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
      crumb="二世谷纜車票"
      title="二世谷纜車票 2026-27：全山通用票與單區票比較"
      description="二世谷纜車票：全山通用 All Mountain Pass 旺季一日 ¥13,500、一般季 ¥12,600，Hirafu＋Hanazono ¥12,500。"
      h1="二世谷纜車票 2026-27：全山通用 All Mountain Pass 與單一雪場比較"
      subtitle="2026-27 雪季二世谷（新雪谷）纜車票：四區通用的 All Mountain Pass 與 Hirafu＋Hanazono、Annupuri 纜車票比較，分一日、兩日、五日、下午與夜間。"
      badges={[`${CHECKED} 查核`, "旺季一日票 ¥13,500", "四大雪場相連"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United 全山通用 All Mountain Pass 一日票，售票櫃檯價格為<strong>旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）成人 ¥13,500</strong>、<strong>一般季（12 月 12～23 日、3 月 1～22 日）¥12,600</strong>。單一雪場的 Grand Hirafu＋Hanazono 纜車票旺季 ¥12,500，便宜 ¥1,000；Annupuri 單區一日纜車票 ¥7,800，便宜 ¥5,700。線上購買 All Mountain Pass，旺季一日票為 ¥12,800。
          </p>
          <p className={styles.bodyText}>
            4～12 歲兒童的 All Mountain Pass 旺季一日票 ¥8,100，未滿 4 歲免費。雪季初期（2026 年 11 月 28 日至 12 月 11 日）纜車票只在雪場現場販售。Klook 販售 Hirafu 與 Hanazono 的纜車票套裝方案，包含雪具租借及飯店配送服務。資料來源為 Niseko United 與各雪場的官方網站，查核日：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看二世谷纜車票 →" }}
      stats={[
        { label: "All Mountain 旺季一日票", value: "¥13,500" },
        { label: "All Mountain 一般季一日", value: "¥12,600" },
        { label: "Hirafu＋Hanazono 旺季一日票", value: "¥12,500" },
        { label: "4～12 歲旺季一日票", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>All Mountain Pass 每天比 Hirafu＋Hanazono 纜車票貴 ¥1,000，還可在 Niseko Village 與 Annupuri 滑雪。住在 Hirafu、行程較短的話，購買較便宜的纜車票，就能在約 60% 的雪場範圍內滑雪。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "2026-27 二世谷纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              售票櫃檯價格：All Mountain Pass 成人一日票旺季 ¥13,500、一般季 ¥12,600。13～15 歲及 65 歲以上旅客的旺季一日票為 ¥11,500。雪季初期與春季一日票降至 ¥8,800（All Mountain）與 ¥7,800（Hirafu＋Hanazono），雪季尾聲（2027 年 4 月 5 日至 5 月 5 日）為 ¥6,300。All Mountain 成人季票為 ¥184,400，請見{" "}
              <a href={SEASON} target="_blank" rel="noopener" style={linkStyle}>官方季票頁面</a>。
            </p>
          ),
          table: {
            head: ["票種（櫃檯價格）", "All Mountain 旺季", "All Mountain 一般季", "Hirafu＋Hanazono 旺季", "Hirafu＋Hanazono 一般季"],
            rows: [
              ["一日票，成人", "¥13,500", "¥12,600", "¥12,500", "¥11,600"],
              ["一日票，4～12 歲", "¥8,100", "¥7,600", "¥7,500", "¥7,000"],
              ["兩日票，成人", "¥26,500", "¥24,700", "¥24,500", "¥22,700"],
              ["兩日票，4～12 歲", "¥15,900", "¥14,800", "¥14,700", "¥13,600"],
              ["五日票，成人", "¥65,500", "¥61,000", "¥60,500", "¥56,000"],
              ["五日票，4～12 歲", "¥39,300", "¥36,600", "¥36,300", "¥33,600"],
              ["下午 4 小時票，成人", "未販售", "未販售", "¥8,900", "¥8,300"],
              ["下午 4 小時票，兒童", "未販售", "未販售", "¥5,300", "¥5,000"],
              ["夜滑票，成人", "含在一日票內", "含在一日票內", "¥6,900", "¥6,400"],
              ["夜滑票，兒童", "含在一日票內", "含在一日票內", "¥4,100", "¥3,800"],
              ["50 小時票，成人（僅限線上）", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                查核日：{CHECKED}。線上購票約便宜 5%。Grand Hirafu 的售票櫃檯不販售 Hirafu＋Hanazono 的 4～7 日纜車票。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}。Klook 以自行訂定的價格販售附雪具租借的 Hirafu 與 Hanazono 纜車票，請確認各方案適用的區域。
              </>
            ),
          },
          ctas: [
            { href: TICKET_URL, label: "在 Klook 查看二世谷纜車票＋雪具租借 →" },
            { href: RENTAL_URL, label: "預約二世谷雪具租借 →" },
            { href: SHUTTLE_URL, label: "購買二世谷接駁巴士車票 →" },
          ],
        },
        {
          label: "纜車票怎麼選",
          title: "All Mountain Pass 還是單一雪場纜車票？",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                如果除了 Hirafu，還想前往 Niseko Village 或 Annupuri 滑雪，請買 All Mountain Pass；旺季每天比 Hirafu＋Hanazono 纜車票貴 ¥1,000。Hanazono 表示，持有該區纜車票即可在約 60% 的雪場範圍內滑雪。往返各區之間的 Niseko United Shuttle 可憑 All Mountain Pass 搭乘；Niseko United 表示，持各雪場自己的纜車票無法搭乘這班接駁車。
              </p>
            </>
          ),
          table: {
            head: ["成人一日票", "適用區域", "旺季", "一般季"],
            rows: [
              ["All Mountain Pass", "Hirafu、Hanazono、Niseko Village、Annupuri", "¥13,500", "¥12,600"],
              ["Hirafu＋Hanazono", "Grand Hirafu、Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri＋Niseko Village", "Annupuri、Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri 單區", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                確認日：{CHECKED}。以上為售票櫃檯價格。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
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
          label: "線上購票",
          title: "二世谷纜車票可以線上購買嗎？",
          body: (
            <p className={styles.bodyText}>
              可以，12 月 12 日以後的日期都可線上購買：1～12 日票、50 小時票與季票，當天也能買，比櫃檯便宜約 5%。首次線上購票時，每人須另付 ¥500 的 IC 卡費用，且該費用不予退還，且只能用信用卡付款。可在四個雪場任一處的自助取票機掃描 QR Code，領取 IC 卡，付款 15 分鐘後即可使用。雪季初期的纜車票及未滿 4 歲兒童的纜車票，僅能在售票櫃檯辦理，線上購買的纜車票無法取消。{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>官方纜車票線上購票頁面</a>。
            </p>
          ),
        },
        {
          label: "夜間滑雪",
          title: "纜車票包含夜間滑雪嗎？",
          body: (
            <p className={styles.bodyText}>
              有，一日票已包含夜間滑雪。2026 年 12 月 12 日至 2027 年 3 月 22 日，All Mountain 一日票可使用至最後一天的夜滑時段結束為止。All Mountain Pass 不另售夜滑票。Hirafu＋Hanazono 夜滑票（16:00–19:00）旺季 ¥6,900，Annupuri 販售 16:30–19:30 的夜間票，¥3,700。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方纜車票頁面</a>。
            </p>
          ),
        },
        {
          label: "開放期間",
          title: "2026-27 各區開放到什麼時候？",
          body: (
            <p className={styles.bodyText}>
              四個雪場皆於 2026 年 11 月 28 日開放。Grand Hirafu 與 Annupuri 預定開放到 2027 年 5 月 5 日，Hanazono 到 4 月 11 日，Niseko Village 到 4 月 4 日。多日票須連續使用，纜車票僅限購票者本人使用。開放日期可能依積雪狀況調整。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方開放日程</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買二世谷纜車票 →" }],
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
          <Link href="/guides/attractions/hokkaido-winter-tours" hrefLang="en" style={linkStyle}>北海道冬季一日遊（英文）</Link>與{" "}
          <Link href="/guides/attractions/sapporo-ski-day-trip" hrefLang="en" style={linkStyle}>札幌出發滑雪一日遊（英文）</Link>。出發前請參考{" "}
          <Link href="/guides/money/japan-ski-travel-insurance" hrefLang="en" style={linkStyle}>日本滑雪旅遊保險（英文）</Link>。
        </p>
      }
      faq={[
        {
          q: "2026-27 二世谷纜車票多少錢？",
          a: `Niseko United 全山通用 All Mountain Pass 成人一日票，櫃檯價格旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）¥13,500、一般季 ¥12,600、雪季初期與春季 ¥8,800；線上購買約便宜 5%。查核日：${CHECKED}。`,
        },
        {
          q: "該買 All Mountain Pass 還是單一雪場纜車票？",
          a: "All Mountain Pass 旺季每天 ¥13,500，可使用 Grand Hirafu、Hanazono、Niseko Village 與 Annupuri。Hirafu＋Hanazono 纜車票 ¥12,500、Annupuri 單區一日纜車票 ¥7,800，但持單一雪場纜車票的旅客無法搭乘 Niseko United Shuttle。",
        },
        {
          q: "二世谷纜車票可以線上購買嗎？",
          a: "可以，雪季初期（2026 年 11 月 28 日至 12 月 11 日）除外。線上纜車票約便宜 5%，第一次購買須支付 ¥500 的 IC 卡費用，可在四區任一處的售票機領取。",
        },
        {
          q: "二世谷纜車票包含夜間滑雪嗎？",
          a: "有，纜車一日票已包含夜間滑雪。2026 年 12 月 12 日至 2027 年 3 月 22 日，All Mountain 一日票可使用至最後一天的夜滑時段結束為止。Hirafu＋Hanazono 夜滑票旺季 ¥6,900。",
        },
        {
          q: "二世谷兒童纜車票多少錢？",
          a: "All Mountain Pass 的 4～12 歲兒童票旺季每天 ¥8,100、一般季 ¥7,600；13～15 歲為 ¥11,500 與 ¥10,700。3 歲以下兒童可在售票櫃檯免費領取纜車票。",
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
