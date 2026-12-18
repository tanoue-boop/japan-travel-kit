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
// nothing is added. Title term: 白馬岩岳纜車票 (Taiwan / Hong Kong), in the same form as the zh-tw
// hakuba-happo-one-lift-ticket edition (白馬八方尾根纜車票); 白馬岩岳雪場 appears in the body.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket";
const CHECKED = dateLabel("2026-12-08", LOCALE);
const OFFICIAL = "https://iwatake-mountain-resort.com/winter/rates";
const ACCESS = "https://iwatake-mountain-resort.com/access";
const BUS = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const TRIPCOM = tripcomHotelListUrl("hakuba", "hakuba-iwatake-lift-ticket");
const TICKET_URL = klookFor(iwatakeLiftTicketRental.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ZhTwHakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="白馬岩岳纜車票"
      title="白馬岩岳纜車票 2026-27：一日 ¥7,500 與線上購票價格"
      description="白馬岩岳纜車票 2026-27：成人一日 ¥7,500，線上預先購票 ¥6,800，早鳥票 ¥5,700 販售至 12 月 13 日，兒童 ¥4,300。12 月 18 日開放。"
      h1={<>白馬岩岳纜車票 2026-27：<br />一日票與線上購票價格</>}
      subtitle="2026-27 雪季在白馬岩岳雪場滑一天要多少錢、線上與早鳥票價、開放期間，以及從長野出發的巴士。"
      badges={[`${CHECKED} 確認`, "一日 ¥7,500", "12 月 18 日開放"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>白馬岩岳一日票在售票櫃檯成人為 ¥7,500</strong>，小學生 ¥4,300，60 歲以上 ¥7,100。線上預先購票為 ¥6,800（兒童 ¥3,900）。早鳥一日票（¥5,700）只販售至 2026 年 12 月 13 日。
          </p>
          <p className={styles.bodyText}>
            2026-27 雪季為 2026 年 12 月 18 日至 2027 年 3 月 28 日。12 月 18～25 日與 3 月 15～28 日的一日票為 ¥5,500。每張纜車票都需支付 ¥1,000 押金，歸還票卡時退還。Klook 提供可加選雪具租借的一日票。資料出自白馬岩岳山地度假村（Hakuba Iwatake Mountain Resort）官網，確認日：{CHECKED}。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看岩岳纜車票 →" }}
      stats={[
        { label: "一日票，成人", value: "¥7,500" },
        { label: "線上預先購票", value: "¥6,800" },
        { label: "早鳥票（至 12 月 13 日）", value: "¥5,700" },
        { label: "雪季初期／春季", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>12 月 13 日前購買為 ¥5,700；之後線上預先購票，比售票櫃檯的 ¥7,500 便宜 ¥700。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "白馬岩岳纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以下為 2026-27 雪季的售票櫃檯與線上價格。兒童為小學生；60 歲以上須出示身分證件。每位成人可帶 1 名學齡前兒童免費搭乘。兩日票須在連續兩天使用。冬季每張纜車票另加 ¥1,000 押金，歸還時退還。
            </p>
          ),
          table: {
            head: ["票種", "成人", "兒童（小學生）", "60 歲以上"],
            rows: [
              ["一日票", "¥7,500", "¥4,300", "¥7,100"],
              ["一日票，線上預先購票", "¥6,800", "¥3,900", "—"],
              ["半日票（上午或下午）", "¥7,000", "¥3,700", "¥6,500"],
              ["兩日票（連續兩天）", "¥13,200", "¥7,300", "¥12,100"],
              ["兩日票，線上預先購票", "¥12,300", "¥6,800", "—"],
              ["早鳥一日票（販售至 12 月 13 日）", "¥5,700", "¥3,600", "—"],
              ["雪季初期／春季一日票", "¥5,500", "¥2,800", "¥5,500"],
            ],
            note: (
              <>
                官方價格，確認日：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料來源</a>。{" "}
                Klook 的一日票可加選雪具租借，採平台自訂價格。
              </>
            ),
          },
        },
        {
          label: "開放期間",
          title: "白馬岩岳什麼時候開放？",
          body: (
            <p className={styles.bodyText}>
              2026-27 冬季雪季為 2026 年 12 月 18 日至 2027 年 3 月 28 日。雪季初期價格適用於 12 月 18～25 日，春季價格適用於 3 月 15～28 日。上午票從開放至 13:00，下午票從 12:00 起可使用。兒童滑雪日（12 月 20 日、1 月 17 日、2 月 21 日與 3 月 21 日）兒童一日票免費。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方票價頁面</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 購買岩岳纜車票 →" }],
        },
        {
          label: "交通",
          title: "如何前往白馬岩岳？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              從長野站出發，開往白馬的 Alpico 特急巴士停靠岩岳廂型纜車前。在白馬村內，12 月 18 日至 3 月 28 日有免費村內接駁巴士開往廂型纜車，供雪場使用者搭乘。{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>Alpico 長野～白馬巴士</a>。新宿出發的高速巴士冬季只開到八方，不停靠岩岳；各雪場的下車站與所有票價請見{" "}
              <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>東京到白馬：巴士與新幹線比較（英文）</Link>。
            </p>
          ),
          table: {
            head: ["出發地", "路線", "時間", "票價（成人）"],
            rows: [
              ["長野站（東口）", "Alpico 特急巴士，開往白馬岩岳山地度假村", "8:05 → 9:40", "¥3,500"],
              ["長野站（東口）", "開往栂池的特急巴士，在岩岳新田（旅館區）下車", "例：8:25 → 9:45", "¥3,500"],
              ["白馬站／八方", "免費村內接駁巴士，開往岩岳廂型纜車", "請見接駁巴士時刻表", "免費"],
              ["新宿高速巴士總站（Busta Shinjuku）", "高速巴士到八方巴士總站（岩岳站僅春季至秋季停靠），再轉搭村內接駁巴士", "7:35 → 八方 12:48", "¥6,400 起（冬季）"],
            ],
            note: (
              <>
                冬季時刻表（2026 年 12 月 12 日至 2027 年 3 月 26 日），確認日：{CHECKED}。{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方交通資訊頁面</a>。
              </>
            ),
          },
          ctas: [{ href: klookFor(naganoHakubaShuttleBus.url, LOCALE), label: "在 Klook 預約長野～白馬接駁巴士 →" }],
        },
        {
          label: "住宿",
          title: "去白馬岩岳要住哪裡？",
          stay22: "iwatake",
          body: (
            <>
              <p className={styles.bodyText}>
                岩岳新田的旅館位於雪道山腳；八方與白馬站周邊需搭接駁巴士前往，但餐廳較多。各區域介紹請見{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白馬住宿區域（英文）</Link>。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(hakubaHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  在 Klook 查看白馬飯店 →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  在 Trip.com 比較白馬住宿 →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "同一趟旅程：白馬雪具租借與其他雪場",
        intro: "岩岳位於白馬山谷中八方尾根與栂池之間。",
        tours: [
          withKlookLocale(spicyHakubaSkiRental, LOCALE, {
            title: "Spicy 雙板與單板雪具組租借（長野白馬）",
            desc: "事先預訂在八方、岩岳、栂池、Echoland 與和田野的 Spicy 店鋪領取的雙板與單板雪具組",
          }),
          withKlookLocale(naganoHakubaShuttleBus, LOCALE, {
            title: "長野站⇔白馬接駁巴士",
            desc: "從長野站東口開往白馬 47、八方、岩岳與栂池的 SNOWLINER 巴士，可攜帶雙板與單板雪具",
          }),
          withKlookLocale(tsugaikeLiftTicketRental, LOCALE, {
            title: "栂池高原纜車票（可加購雪具租借）",
            desc: "白馬山谷最北端栂池高原的一日纜車票，可另外加選雪具與雪衣租借",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          白馬山谷的其他雪場請見 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白馬滑雪行程（英文）</Link>、{" "}
          <Link href="/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>白馬八方尾根纜車票價格</Link>與{" "}
          <Link href="/guides/transport/tokyo-to-hakuba" hrefLang="en" style={linkStyle}>東京到白馬交通（英文）</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "白馬岩岳纜車票多少錢？",
          a: `2026-27 雪季成人一日票在售票櫃檯為 ¥7,500，線上預先購票為 ¥6,800。兒童為 ¥4,300。確認日：${CHECKED}。`,
        },
        {
          q: "白馬岩岳雪場有早鳥票嗎？",
          a: "有。早鳥一日票成人 ¥5,700、兒童 ¥3,600，販售至 2026 年 12 月 13 日。",
        },
        {
          q: "白馬岩岳 2026-27 雪季什麼時候開放？",
          a: "2026 年 12 月 18 日開放，雪季至 2027 年 3 月 28 日。12 月 25 日前一日票為 ¥5,500。",
        },
        {
          q: "纜車票需要押金嗎？",
          a: "需要，¥1,000。冬季歸還票卡時退還（票卡髒污或損壞則不退）。",
        },
        {
          q: "如何從長野站前往白馬岩岳？",
          a: "在長野站東口搭乘 Alpico 特急巴士。8:05 的班次開往白馬岩岳山地度假村站，9:40 抵達，票價 ¥3,500。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket", title: "白馬八方尾根纜車票 2026-27" },
        { href: "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池纜車票價格" },
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "白馬住宿區域（英文）" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "白馬滑雪行程（英文）" },
      ]}
      banner={{
        title: "在白馬岩岳滑雪",
        desc: "一日纜車票，可加選雪具租借。",
        label: "查看岩岳纜車票 →",
      }}
    />
  );
}
