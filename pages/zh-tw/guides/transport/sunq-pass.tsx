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
// 九州巴士周遊券 / 全九州 / 北部九州 (funtime, Rakuten zh-tw, trazy). Klook keeps aid=119070 (no spare ad
// id on 29 Dec 2026).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/sunq-pass";
const CHECKED = dateLabel("2026-11-28", LOCALE);
const OFFICIAL = "https://www.sunqpass.jp/en/about/";
const RESERVE = "https://www.sunqpass.jp/en/reserve/";
const PASS_URL = klookFor(sunqPassKyushu.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;

export default function ZhTwSunqPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="SUNQ PASS（九州巴士周遊券）"
      title="SUNQ PASS 九州巴士周遊券 2026：全九州、北部九州票價與使用範圍"
      description="SUNQ PASS（九州巴士周遊券）2026 票價：全九州 3 天 ¥12,000、4 天 ¥15,000，北部九州 ¥10,000，南部九州 ¥8,500（數位票）。可搭乘的路線與購買方式。"
      h1={<>SUNQ PASS 九州巴士周遊券 2026：<br />全九州、北部九州票價與使用範圍</>}
      subtitle="可在九州及下關無限次搭乘巴士與渡輪的周遊券。本篇整理 5 種周遊券、數位票與紙本票的票價，以及不適用的路線。"
      badges={[`${CHECKED} 確認`, "¥8,500 起", "九州"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            SUNQ PASS（九州巴士周遊券）可無限次搭乘九州 7 縣與下關一帶約 2,400 條巴士路線，包括<strong>高速巴士、一般路線公車與部分渡輪</strong>。數位票的票價為<strong>全九州 3 天 ¥12,000</strong>、全九州 4 天 ¥15,000、北部九州 3 天 ¥10,000、南部九州 3 天 ¥8,500。紙本票比數位票貴 ¥1,500–¥2,000。
          </p>
          <p className={styles.bodyText}>
            3 天期數位票可在<strong> 5 天內任選 3 天</strong>使用（4 天期數位票則可在 7 天內任選 4 天使用）；紙本票則須於連續日期使用。部分高速巴士路線需要預約座位。Klook 也有販售 SUNQ PASS。資料來源：SUNQ PASS 營運委員會，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看 SUNQ PASS →" }}
      stats={[
        { label: "全九州 3 天（數位票）", value: "¥12,000" },
        { label: "全九州 4 天（數位票）", value: "¥15,000" },
        { label: "北部九州 3 天（數位票）", value: "¥10,000" },
        { label: "南部九州 3 天（數位票）", value: "¥8,500" },
      ]}
      verdict={
        <>
          <strong>結論：</strong>北部九州周遊券可在福岡、長崎、佐賀、大分與熊本使用，足以涵蓋福岡、由布院、別府及長崎的行程。若行程包含鹿兒島或宮崎，則選擇全九州周遊券。SUNQ PASS 適用於巴士，不適用於 JR 列車；若要搭乘從博多出發的
          <Link href="/zh-tw/guides/transport/yufuin-no-mori-train" style={linkStyle}>由布院之森</Link>
          列車，須另持 JR 車票或鐵路周遊券。長崎的
          <Link href="/guides/attractions/gunkanjima-tour" hrefLang="en" style={linkStyle}>軍艦島行程（英文）</Link>
          需另外預訂。
        </>
      }
      sections={[
        {
          label: "票價",
          title: "SUNQ PASS 多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              數位票可透過智慧型手機購買；紙本票在巴士公司售票櫃檯與指定旅行社販售。北部九州與全九州周遊券也可在山口縣的下關使用。
            </p>
          ),
          table: {
            head: ["周遊券", "數位票", "紙本票"],
            rows: [
              ["全九州＋下關 3 天", "¥12,000（5 天內任選 3 天）", "¥14,000（連續 3 天）"],
              ["全九州＋下關 4 天", "¥15,000（7 天內任選 4 天）", "¥17,000（連續 4 天）"],
              ["北部九州＋下關 3 天", "¥10,000（5 天內任選 3 天）", "¥12,000（連續 3 天）"],
              ["南部九州 3 天", "¥8,500（5 天內任選 3 天）", "¥10,000（連續 3 天）"],
            ],
            note: (
              <>
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>SUNQ PASS 官方票價</a>（含稅），確認日期：{CHECKED}。
                另有北部九州 2 天券，票價請見官網。Klook 的售價由平台自行訂定。
              </>
            ),
          },
        },
        {
          label: "使用範圍",
          title: "SUNQ PASS 可以在哪裡使用？",
          stay22: "hakata",
          body: (
            <p className={styles.bodyText}>
              北部九州周遊券可在福岡縣、佐賀縣、長崎縣、大分縣、熊本縣與下關使用；南部九州周遊券可在熊本縣、宮崎縣與鹿兒島縣使用。熊本縣內部分長途巴士路線的停靠站（人吉、八代、山都町）不在北部九州周遊券的範圍內，南部九州周遊券則不適用於行經阿蘇及黑川溫泉的路線。福岡–長門／萩的高速巴士與福岡–鹿兒島的夜行巴士，皆不適用任何一種 SUNQ PASS。部分高速巴士路線需要
              <a href={RESERVE} target="_blank" rel="noopener" style={linkStyle}>預約座位</a>。
            </p>
          ),
          ctas: [{ href: PASS_URL, label: "在 Klook 購買 SUNQ PASS →" }],
        },
      ]}
      sameDay={{
        heading: "九州順遊推薦",
        intro: "適合搭巴士遊覽九州北部時一併預訂的行程。",
        tours: [
          withKlookLocale(huisTenBoschTicket, LOCALE, {
            title: "豪斯登堡一日入園票（一日護照）",
            desc: "長崎豪斯登堡，可於一日內入園並使用園內設施，在入口出示手機上的 QR Code 入場",
          }),
          withKlookLocale(gunkanjimaCruiseTour, LOCALE, {
            title: "長崎軍艦島登島遊船行程",
            desc: "從長崎常盤碼頭出發的登島遊船，出航前在軍艦島數位博物館報到",
          }),
          withKlookLocale(yufuinBeppuNoMoriTour, LOCALE, {
            title: "九州一日遊：由布院之森列車、由布院、如意輪寺、太宰府與別府地獄溫泉",
            desc: "從福岡出發、全程 10.5 小時的併團行程。其中一種行程包含海地獄與由布院之森列車，另一種則包含海地獄及灶地獄門票",
          }),
          withKlookLocale(kumamotoCastleTakachihoTour, LOCALE, {
            title: "福岡出發：熊本城、城彩苑與高千穗峽一日遊",
            desc: "從福岡出發、全程 10.5 小時的行程，提供中文及英文導覽服務；Klook 其他語言版本的商品頁面另列有高千穗鐵道與天岩戶神社，預訂前請確認行程包含的景點",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          如果想搭火車，可比較
          <Link href="/zh-tw/guides/transport/jr-kyushu-rail-pass" style={linkStyle}>JR 九州鐵路周遊券</Link>。路線與天數請參考
          <Link href="/guides/attractions/kyushu-5-day-itinerary" hrefLang="en" style={linkStyle}>九州 5 天行程（英文）</Link>、
          <Link href="/guides/attractions/fukuoka-2-day-itinerary" hrefLang="en" style={linkStyle}>福岡 2 天行程（英文）</Link>與
          <Link href="/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka" style={linkStyle}>由布院與別府一日遊指南</Link>。
          只在福岡市區與周邊玩一天的話，可比較 <Link href="/guides/transport/fukuoka-tourist-city-pass" hrefLang="en" style={linkStyle}>Fukuoka Tourist City Pass（英文）</Link>（¥2,500，含太宰府 ¥2,800）與<Link href="/guides/transport/dazaifu-yanagawa-pass" hrefLang="en" style={linkStyle}>太宰府柳川觀光套票（英文）</Link>（含柳川遊船 ¥3,620）。
          大分的<Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>三麗鷗和諧樂園（Harmonyland）（英文）</Link>一日入園票的票價為 ¥3,600 或 ¥4,200；12 月的部分星期三及星期四休園。
        </p>
      }
      faq={[
        {
          q: "SUNQ PASS 多少錢？",
          a: `數位票：全九州 3 天 ¥12,000 或 4 天 ¥15,000，北部九州 3 天 ¥10,000，南部九州 3 天 ¥8,500。紙本票比數位票貴 ¥1,500–¥2,000。資料來源：SUNQ PASS 官網，確認日期：${CHECKED}。`,
        },
        {
          q: "SUNQ PASS 可以搭火車嗎？",
          a: "不行。可搭乘高速巴士、一般路線公車與部分渡輪。搭 JR 列車需要 JR 九州鐵路周遊券或一般車票。",
        },
        {
          q: "SUNQ PASS 數位票和紙本票有什麼不同？",
          a: "3 天期數位票可在首次使用起 5 天內任選 3 天使用（4 天期數位票則可在 7 天內任選 4 天使用），票價也較便宜。紙本票則須於連續日期使用。",
        },
        {
          q: "使用 SUNQ PASS 需要預約座位嗎？",
          a: "只有部分高速巴士路線需要。可透過 SUNQ PASS 官網提供的連結，前往各路線的線上訂位頁面。",
        },
        {
          q: "哪些巴士路線不適用 SUNQ PASS？",
          a: "福岡–長門／萩的高速巴士與福岡–鹿兒島的夜行巴士，皆不適用任何一種 SUNQ PASS。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/transport/jr-kyushu-rail-pass", title: "JR九州鐵路周遊券 2026：全九州版、北部九州版、南部九州版價格" },
        { href: "/guides/attractions/kyushu-5-day-itinerary", title: "九州 5 天行程（英文）" },
        { href: "/guides/attractions/fukuoka-2-day-itinerary", title: "福岡 2 天行程（英文）" },
        { href: "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka", title: "福岡出發由布院別府一日遊 2026：時間、價格與跟團或火車" },
      ]}
      banner={{
        title: "搭巴士遊九州",
        desc: "使用 SUNQ PASS 無限次搭乘九州各地的高速巴士與一般路線公車。",
        label: "查看 SUNQ PASS →",
      }}
    />
  );
}
