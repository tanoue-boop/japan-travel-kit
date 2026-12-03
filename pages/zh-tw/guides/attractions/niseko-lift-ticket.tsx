import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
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
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="二世谷纜車票"
      title="二世谷纜車票 2026-27：全山通用票與單區票比較"
      description="二世谷纜車票：全山通用 All Mountain Pass 旺季一日 ¥13,500、一般季 ¥12,600，Hirafu＋Hanazono ¥12,500。"
      h1="二世谷纜車票 2026-27：全山通用 All Mountain Pass 與單一雪場比較"
      subtitle="2026-27 雪季二世谷（新雪谷）纜車票：四區通用的 All Mountain Pass 與 Hirafu＋Hanazono、Annupuri 纜車票比較，分一日、兩日、五日、下午與夜間。"
      badges={[`${CHECKED} 查核`, "旺季一日 ¥13,500", "四區相連"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            Niseko United 全山通用 All Mountain Pass 一日票，售票櫃檯價格為<strong>旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）成人 ¥13,500</strong>、<strong>一般季（12 月 12～23 日、3 月 1～22 日）¥12,600</strong>。單一雪場的 Grand Hirafu＋Hanazono 纜車票旺季 ¥12,500，便宜 ¥1,000；Annupuri 單區一日票 ¥7,800，便宜 ¥5,700。線上購買 All Mountain Pass，旺季一日票為 ¥12,800。
          </p>
          <p className={styles.bodyText}>
            4～12 歲兒童的 All Mountain Pass 旺季一日票 ¥8,100，未滿 4 歲免費。早季（2026 年 11 月 28 日至 12 月 11 日）纜車票只在雪場現場販售。Klook 販售附雪具租借、並將雪具送到飯店的 Hirafu 與 Hanazono 纜車票。資料出自 Niseko United 與各雪場官方網站，查核日：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看二世谷纜車票 →" }}
      stats={[
        { label: "All Mountain 旺季一日", value: "¥13,500" },
        { label: "All Mountain 一般季一日", value: "¥12,600" },
        { label: "Hirafu＋Hanazono 旺季一日", value: "¥12,500" },
        { label: "4～12 歲旺季一日", value: "¥8,100" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>All Mountain Pass 每天比 Hirafu＋Hanazono 纜車票貴 ¥1,000，可多滑 Niseko Village 與 Annupuri。住在 Hirafu、行程較短的話，較便宜的纜車票可使用約 60% 的雪場範圍。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "2026-27 二世谷纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              售票櫃檯價格：All Mountain Pass 成人一日票旺季 ¥13,500、一般季 ¥12,600。13～15 歲與 65 歲以上旺季 ¥11,500。早季與春季一日票降至 ¥8,800（All Mountain）與 ¥7,800（Hirafu＋Hanazono），最後季（2027 年 4 月 5 日至 5 月 5 日）為 ¥6,300。All Mountain 季票成人 ¥184,400，請見{" "}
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
              ["夜間專用，成人", "含在一日票內", "含在一日票內", "¥6,900", "¥6,400"],
              ["夜間專用，兒童", "含在一日票內", "含在一日票內", "¥4,100", "¥3,800"],
              ["50 小時票，成人（僅限線上）", "¥121,200", "¥121,200", "¥103,300", "¥103,300"],
            ],
            note: (
              <>
                查核日：{CHECKED}。線上價格約便宜 5%。Grand Hirafu 的售票櫃檯不販售 4～7 日的 Hirafu＋Hanazono 纜車票。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}。Klook 以自訂價格販售附雪具租借的 Hirafu 與 Hanazono 纜車票，請確認各方案適用的區域。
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
          label: "選哪種票",
          title: "All Mountain Pass 還是單一雪場纜車票？",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                除了 Hirafu，還想滑 Niseko Village 或 Annupuri 的話，請買 All Mountain Pass；旺季每天比 Hirafu＋Hanazono 纜車票貴 ¥1,000。Hanazono 表示自家纜車票可使用約 60% 的雪場範圍。往返各區之間的 Niseko United Shuttle 可憑 All Mountain Pass 搭乘；Niseko United 表示，各雪場自己的纜車票不能搭乘這班接駁車。
              </p>
            </>
          ),
          table: {
            head: ["成人一日票", "適用區域", "旺季", "一般季"],
            rows: [
              ["All Mountain Pass", "Hirafu、Hanazono、Village、Annupuri", "¥13,500", "¥12,600"],
              ["Hirafu＋Hanazono", "Grand Hirafu、Hanazono", "¥12,500", "¥11,600"],
              ["Annupuri＋Niseko Village", "Annupuri、Niseko Village", "¥11,600", "¥11,100"],
              ["Annupuri 單區", "Annupuri", "¥7,800", "¥7,500"],
            ],
            note: (
              <>
                查核日：{CHECKED}。櫃檯價格。資料來源：{ext(OFFICIAL, "niseko.ne.jp/en/lift/")}、
                {ext(HANAZONO, "hanazononiseko.com 纜車票")}、{ext(ANNUPURI, "annupuri.info/en/lift-tickets/")}。
                交通方式：<Link href="/guides/transport/sapporo-to-niseko-transfer" hrefLang="en" style={linkStyle}>札幌到二世谷交通（英文）</Link>；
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
              可以，12 月 12 日以後的日期都可線上購買：1～12 日票、50 小時票與季票，當天也能買，比櫃檯便宜約 5%。第一次線上購買時每人加收 ¥500 的 IC 卡費用，不會退還，且只能用信用卡付款。在四區任一處的售票機掃描 QR Code 領取卡片，付款 15 分鐘後即可使用。早季纜車票與未滿 4 歲的票只在櫃檯販售，線上購買的纜車票無法取消。{" "}
              <a href={ONLINE} target="_blank" rel="noopener" style={linkStyle}>官方線上纜車票</a>。
            </p>
          ),
        },
        {
          label: "夜間滑雪",
          title: "纜車票包含夜間滑雪嗎？",
          body: (
            <p className={styles.bodyText}>
              一日票包含。2026 年 12 月 12 日至 2027 年 3 月 22 日，All Mountain 一日票在最後一天可使用到夜間滑雪結束。All Mountain Pass 沒有夜間專用票。Hirafu＋Hanazono 夜間專用票（16:00–19:00）旺季 ¥6,900，Annupuri 販售 16:30–19:30 的夜間票，¥3,700。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方纜車票頁面</a>。
            </p>
          ),
        },
        {
          label: "開放期間",
          title: "2026-27 各區開放到什麼時候？",
          body: (
            <p className={styles.bodyText}>
              四區都在 2026 年 11 月 28 日開放。Grand Hirafu 與 Annupuri 預定開放到 2027 年 5 月 5 日，Hanazono 到 4 月 11 日，Niseko Village 到 4 月 4 日。多日票須連續使用，購票人與使用者必須是同一人。日期可能依積雪狀況變動。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方開放日程</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買二世谷纜車票 →" }],
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：二世谷雪具租借與交通",
        intro: "多數二世谷行程還需要預訂雪具租借與雪場接駁巴士。",
        tours: [
          withKlookLocale(nisekoSkiSnowboardRental, LOCALE, {
            title: "二世谷滑雪與單板雪具租借（Rhythm，Hirafu）",
            desc: "出發前預約雙板或單板、雪靴與雪衣，在二世谷纜車山腳的 Hirafu 取件",
          }),
          withKlookLocale(nisekoResortShuttleBus, LOCALE, {
            title: "二世谷接駁巴士（新千歲機場與札幌）",
            desc: "往返二世谷與新千歲機場或札幌的直達巴士，預訂內含每人滑雪裝備與一件行李",
          }),
          withKlookLocale(rusutsuLiftPassBusSapporo, LOCALE, {
            title: "留壽都一日纜車票＋札幌出發巴士",
            desc: "留壽都一日纜車票加上札幌市中心出發的來回滑雪巴士，纜車票僅限搭乘巴士當天使用",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          從機場或市區前往：<Link href="/guides/transport/sapporo-to-niseko-transfer" hrefLang="en" style={linkStyle}>札幌到二世谷巴士（英文）</Link>，附冬季滑雪巴士時刻。{" "}
          纜車附近的住宿：<Link href="/guides/attractions/where-to-stay-in-niseko" hrefLang="en" style={linkStyle}>二世谷住宿區域（英文）</Link>，比較 Hirafu、Village、Annupuri 與俱知安。{" "}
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
          a: `Niseko United 全山通用 All Mountain Pass 成人一日票，櫃檯價格旺季（2026 年 12 月 24 日至 2027 年 2 月 28 日）¥13,500、一般季 ¥12,600、早季與春季 ¥8,800；線上購買約便宜 5%。查核日：${CHECKED}。`,
        },
        {
          q: "該買 All Mountain Pass 還是單一雪場纜車票？",
          a: "All Mountain Pass 旺季每天 ¥13,500，可使用 Grand Hirafu、Hanazono、Niseko Village 與 Annupuri。Hirafu＋Hanazono 纜車票 ¥12,500、Annupuri 單區一日票 ¥7,800，但單一雪場纜車票不能搭乘 Niseko United Shuttle。",
        },
        {
          q: "二世谷纜車票可以線上購買嗎？",
          a: "可以，早季（2026 年 11 月 28 日至 12 月 11 日）除外。線上纜車票約便宜 5%，第一次購買須支付 ¥500 的 IC 卡費用，可在四區任一處的售票機領取。",
        },
        {
          q: "二世谷纜車票包含夜間滑雪嗎？",
          a: "包含。2026 年 12 月 12 日至 2027 年 3 月 22 日，All Mountain 一日票在最後一天可使用到夜間滑雪結束。Hirafu＋Hanazono 夜間專用票旺季 ¥6,900。",
        },
        {
          q: "二世谷兒童纜車票多少錢？",
          a: "All Mountain Pass 的 4～12 歲兒童票旺季每天 ¥8,100、一般季 ¥7,600；13～15 歲為 ¥11,500 與 ¥10,700。3 歲以下在櫃檯免費。",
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
        desc: "附雪具到府租借的二世谷纜車票。",
        label: "查看二世谷纜車票 →",
      }}
    />
  );
}
