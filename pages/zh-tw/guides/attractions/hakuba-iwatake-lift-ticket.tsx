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

// Mirrors the English page (/guides/attractions/hakuba-iwatake-lift-ticket) as of 2026-12-21: same answer, stats,
// verdict, five sections (new "cheapest by date" table first), three tables, same-day cards, links, five FAQ,
// related cards and banner, in the same order. Figures are the English page's: iwatake-mountain-resort.com
// /winter/rates re-read 21 Dec 2026 (prices unchanged; early bird ended 13 Dec), /news (18 Dec opening for
// sightseeing only, slopes open in stages), /access and the Alpico Nagano-Hakuba timetable and fare PDFs;
// Hakuba Valley ticket ¥11,100 (13+) from happo-one.jp. Nothing is added. Title term: 白馬岩岳纜車票.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket";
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

export default function ZhTwHakubaIwatakeLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="白馬岩岳纜車票"
      title="白馬岩岳纜車票 2026-27：一日 ¥7,500 與線上購票價格"
      description="白馬岩岳纜車票 2026-27：12 月 25 日前一日 ¥5,500，之後線上 ¥6,800、櫃檯 ¥7,500，兒童 ¥4,300。開放至 3 月 28 日，早鳥票已結束。"
      h1={<>白馬岩岳纜車票 2026-27：<br />一日票與線上購票價格</>}
      subtitle="現在在白馬岩岳滑一天要多少錢、依滑雪日期哪一種票最便宜、現在能不能滑，以及從長野出發的巴士。"
      badges={[`${CHECKED} 確認`, "截至 12 月 25 日為 ¥5,500", "開放至 3 月 28 日"]}
      updated={updated}
      underMainCta={<HakubaLiftNextSteps place="iwatake" locale={LOCALE} />}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>現在能買到最便宜的白馬岩岳一日票是成人 ¥5,500</strong>，也就是 2026 年 12 月 18～25 日的雪季初期價格（兒童 ¥2,800）。12 月 26 日起<strong>線上預購價為 ¥6,800</strong>，現場購票價為 ¥7,500（兒童 ¥3,900／¥4,300）；2027 年 3 月 15～28 日則恢復為 ¥5,500。¥5,700 的早鳥票已於 2026 年 12 月 13 日停售。
          </p>
          <p className={styles.bodyText}>
            2026-27 雪季為 2026 年 12 月 18 日至 2027 年 3 月 28 日，但 12 月 21 日雪場僅開放觀光：雪道積雪不足，官網公告將視降雪情況分階段開放雪道。每張纜車票都需支付 ¥1,000 押金，歸還票卡時退還。Klook 提供可加購雪具租借服務的一日票。最後確認：{CHECKED}（白馬岩岳官方票價頁面）。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看岩岳纜車票 →" }}
      stats={[
        { label: "一日票，12 月 18～25 日", value: "¥5,500" },
        { label: "線上預購價（12 月 26 日起）", value: "¥6,800" },
        { label: "現場購票價", value: "¥7,500" },
        { label: "春季（3 月 15～28 日）", value: "¥5,500" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>截至 12 月 25 日為 ¥5,500 的雪季初期票最便宜；12 月 26 日起請線上預購（¥6,800，兩日票每天 ¥6,150），無須以 ¥7,500 的價格現場購票。
        </>
      }
      sections={[
        {
          label: "依日期最便宜",
          title: "依滑雪日期，哪種岩岳纜車票最便宜？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              最划算的票種取決於滑雪日期：雪季初期與春季價格比線上預購價便宜，其餘期間則是線上預購比現場購票便宜。
            </p>
          ),
          table: {
            head: ["滑雪日期", "最便宜的成人一日票", "兒童", "相較於"],
            rows: [
              ["2026 年 12 月 18～25 日", "雪季初期一日票 ¥5,500", "¥2,800", "現場購票價 ¥7,500"],
              ["2026 年 12 月 26 日～2027 年 3 月 14 日", "線上預購價 ¥6,800（兩日 ¥12,300）", "¥3,900", "現場購票價 ¥7,500"],
              ["2027 年 3 月 15～28 日", "春季一日票 ¥5,500", "¥2,800", "現場購票價 ¥7,500"],
              ["早鳥票（2026 年 12 月 13 日停售）", "¥5,700，已停售", "¥3,600", "—"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>iwatake-mountain-resort.com/winter/rates</a>。
              </>
            ),
          },
        },
        {
          label: "票價",
          title: "白馬岩岳纜車票多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人一日票的現場購票價為 ¥7,500，線上預購價為 ¥6,800。兒童票適用於小學生；60 歲以上須出示身分證件。每位成人可帶 1 名學齡前兒童免費搭乘。兩日票須在連續兩天使用。冬季每張纜車票另加 ¥1,000 押金，歸還時可退回押金。
            </p>
          ),
          table: {
            head: ["票種", "成人", "兒童（小學生）", "60 歲以上"],
            rows: [
              ["一日票，雪季初期（12 月 18～25 日）／春季（3 月 15～28 日）", "¥5,500", "¥2,800", "¥5,500"],
              ["一日票，線上預購價", "¥6,800", "¥3,900", "—"],
              ["一日票，現場購票價", "¥7,500", "¥4,300", "¥7,100"],
              ["半日票（上午或下午）", "¥7,000", "¥3,700", "¥6,500"],
              ["兩日票（連續兩天）", "¥13,200", "¥7,300", "¥12,100"],
              ["兩日票，線上預購價", "¥12,300", "¥6,800", "—"],
              ["早鳥一日票（2026 年 12 月 13 日停售）", "¥5,700", "¥3,600", "—"],
            ],
            note: (
              <>
                最後確認：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方資料來源</a>。{" "}
                HAKUBA VALLEY 共通纜車票（13 歲以上每天 ¥11,100）也可在岩岳使用。Klook 的一日票可加購雪具租借服務，價格依平台定價為準。
              </>
            ),
          },
        },
        {
          label: "開放狀況",
          title: "白馬岩岳現在可以滑雪了嗎？",
          body: (
            <p className={styles.bodyText}>
              截至 2026 年 12 月 21 日，仍未開放滑雪。雪季於 12 月 18 日開始，但因雪道積雪不足，僅開放觀光，包括搭乘廂型纜車、欣賞景觀及參加活動；雪場會隨降雪分階段開放雪道，並在官網最新消息公告每次變更。雪季預定至 2027 年 3 月 28 日。上午票從開放至 13:00，下午票從 12:00 起可使用。兒童滑雪日（1 月 17 日、2 月 21 日與 3 月 21 日）兒童一日票免費。{" "}
              <a href={NEWS} target="_blank" rel="noopener" style={linkStyle}>官方開放公告</a>。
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
              <Link href="/zh-tw/guides/transport/tokyo-to-hakuba" style={linkStyle}>東京到白馬：巴士與新幹線比較</Link>。
            </p>
          ),
          table: {
            head: ["出發地", "路線", "時間", "票價（成人）"],
            rows: [
              ["長野站（東口）", "Alpico 特急巴士，開往白馬岩岳 Mountain Resort", "8:05 → 9:40", "¥3,500"],
              ["長野站（東口）", "開往栂池的特急巴士，在岩岳新田（旅館區）下車", "例：8:25 → 9:45", "¥3,500"],
              ["白馬站／八方", "免費村內接駁巴士，開往岩岳廂型纜車", "請見接駁巴士時刻表", "免費"],
              ["新宿高速巴士轉運站（Busta Shinjuku）", "高速巴士到八方巴士轉運站（巴士僅於春季至秋季停靠岩岳站），再轉搭村內接駁巴士", "7:35 出發 → 12:48 抵達八方", "¥6,400 起（冬季）"],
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
                岩岳新田的旅館位於滑雪場山腳下；若住在八方或白馬站周邊，則須搭乘接駁巴士前往滑雪場，但餐廳較多。各區域介紹請見{" "}
                <Link href="/zh-tw/guides/attractions/where-to-stay-in-hakuba" style={linkStyle}>白馬住宿區域</Link>。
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
        intro: "岩岳位於 HAKUBA VALLEY 中八方尾根與栂池之間。",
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
            desc: "HAKUBA VALLEY 最北端栂池高原的一日纜車票，可另外加購雪具與雪衣租借服務",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          HAKUBA VALLEY 的其他雪場請見 <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白馬滑雪行程（英文）</Link>、{" "}
          <Link href="/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket" style={linkStyle}>白馬八方尾根纜車票價格</Link>與{" "}
          <Link href="/zh-tw/guides/transport/tokyo-to-hakuba" style={linkStyle}>東京到白馬交通</Link>。出發前請參考{" "}
          <Link href="/zh-tw/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅遊保險</Link>。
        </p>
      }
      faq={[
        {
          q: "白馬岩岳纜車票多少錢？",
          a: `成人一日票在 2026 年 12 月 18～25 日為 ¥5,500，之後線上預購價 ¥6,800、現場購票價 ¥7,500，2027 年 3 月 15～28 日則恢復為 ¥5,500。兒童票價分別為 ¥2,800、¥3,900 或 ¥4,300。確認日：${CHECKED}。`,
        },
        {
          q: "現在還有岩岳的早鳥票嗎？",
          a: "沒有，早鳥一日票（成人 ¥5,700、兒童 ¥3,600）已於 2026 年 12 月 13 日停售。現在最便宜的是截至 12 月 25 日為 ¥5,500 的雪季初期票，之後是線上預購價 ¥6,800。",
        },
        {
          q: "白馬岩岳現在可以滑雪嗎？",
          a: "截至 2026 年 12 月 21 日，仍未開放滑雪。雪季於 12 月 18 日開始，但因雪道積雪不足只開放觀光，雪道會隨降雪分階段開放。雪季預定至 2027 年 3 月 28 日。",
        },
        {
          q: "纜車票需要押金嗎？",
          a: "需要，押金為 ¥1,000。冬季歸還票卡時可退回押金（票卡髒污或損壞則不予退還）。",
        },
        {
          q: "如何從長野站前往白馬岩岳？",
          a: "在長野站東口搭乘 Alpico 特急巴士。8:05 的班次開往白馬岩岳 Mountain Resort 站，9:40 抵達，票價 ¥3,500。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket", title: "白馬八方尾根纜車票 2026-27" },
        { href: "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket", title: "栂池纜車票價格" },
        { href: "/zh-tw/guides/attractions/where-to-stay-in-hakuba", title: "白馬住宿推薦 2026-27：滑雪住哪區、價格與接駁巴士" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "白馬滑雪行程（英文）" },
      ]}
      banner={{
        title: "在白馬岩岳滑雪",
        desc: "一日纜車票，可加購雪具租借服務。",
        label: "查看岩岳纜車票 →",
      }}
    />
  );
}
