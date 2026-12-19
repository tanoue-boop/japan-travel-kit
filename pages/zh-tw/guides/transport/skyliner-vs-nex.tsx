import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import ArrivalQuickBlock from "../../../../components/ArrivalQuickBlock";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  keiseiSkylinerUrl,
  luggageDeliveryCards,
  naritaExpressRoundTripUrl,
  skylinerVsNexSameDayCards,
  skylinerVsNexSameDayPrep,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// 繁體中文 edition of /guides/transport/skyliner-vs-nex, as of 2026-12-14 (task jtk-20261214-TR02).
// Same sections, tables, FAQ (9) and Klook CTAs as the English page, in the same order. Every fare,
// time, date and source is the English page's (keisei.co.jp, jreast.co.jp, japanrailpass.net,
// limousinebus.co.jp); nothing added. Title terms: Skyliner vs 成田特快（N'EX）比較 and
// 成田機場到東京交通（京成電鐵 Skyliner）, as Taiwan and Hong Kong results write them.
// Klook ad id: data/klook-adids.json had no spare on 14 Dec 2026, so the page publishes on ?aid=119070.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/skyliner-vs-nex";
const TITLE = "Skyliner vs 成田特快（N'EX）比較 2026：成田機場到東京交通票價與時間";
const H1_LINE = "Skyliner vs 成田特快（N'EX）比較：";
const H1_REST = "成田機場到東京交通，哪個更快更便宜？（2026）";
const DESC =
  "Skyliner vs 成田特快（N'EX）比較：京成電鐵 Skyliner ¥2,580、到上野 41 分鐘；N'EX 到東京車站 ¥3,140、53 分鐘，到新宿 ¥3,330。票價、時間與停靠站一張表看懂。";

const CHECKED_ISO = "2026-11-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const SKYLINER_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED_ISO = "2026-12-07";
const NEX_CHECKED = dateLabel(NEX_CHECKED_ISO, LOCALE);
const BUS_CHECKED = dateLabel("2026-10-22", LOCALE);
const KEISEI_TICKET_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/skyliner/ticket.php";
const KEISEI_DISCOUNT_URL = "https://www.keisei.co.jp/keisei/tetudou/skyliner/us/tickets/coupon.php";
const JR_NEX_TICKETS_URL = "https://www.jreast.co.jp/en/multi/nex/tickets/";

const SKYLINER_URL = klookFor(keiseiSkylinerUrl, LOCALE);
const NEX_URL = klookFor(naritaExpressRoundTripUrl, LOCALE);

const linkStyle = { color: "var(--accent)", fontWeight: 600 } as const;

const compareRows = [
  {
    feature: "飯店在這附近就搭",
    skyliner: "上野、日暮里不用轉車；淺草與東京東側其他地區再轉一小段",
    nex: "東京車站、品川、澀谷、新宿、橫濱不用轉車，持 JR Pass 可免費搭乘",
  },
  { feature: "營運業者", skyliner: "京成電鐵（民營鐵路）", nex: "JR 東日本" },
  {
    feature: "成人 1 名單程票價",
    skyliner: "¥2,580（車資 ¥1,280＋Liner 券 ¥1,300）；使用 IC 卡 ¥2,567",
    nex: "東京 ¥3,140；品川、澀谷、新宿 ¥3,330；橫濱 ¥4,480（普通車廂）",
  },
  {
    feature: "外國旅客優惠",
    skyliner: "線上 Skyliner 優惠票：單程 ¥2,310、來回 ¥4,500",
    nex: "N'EX 東京來回車票：14 天內搭 2 次 ¥5,200（持外國護照者）",
  },
  {
    feature: "官方公布的最短時間",
    skyliner: "第 2·3 航廈 → 日暮里 36 分鐘；到上野 41 分鐘",
    nex: "成田機場 → 東京車站 53 分鐘",
  },
  {
    feature: "不用轉車可到",
    skyliner: "只有日暮里與京成上野",
    nex: "東京、品川、澀谷、新宿；開往大船的班次另停武藏小杉、橫濱、戶塚、大船",
  },
  {
    feature: "班次",
    skyliner: "每小時 3 班（京成）",
    nex: "查詢的 JR 東日本頁面未列出，購票時請查時刻表",
  },
  {
    feature: "座位",
    skyliner: "全車指定席",
    nex: "指定席，另有同價的自由席車票，可坐普通車廂的任何空位",
  },
  {
    feature: "大型行李",
    skyliner: "每節車廂都有行李放置區（寬 1.52 公尺），設有監視器",
    nex: "大型行李放置區，不需預約、先到先用；另有行李架",
  },
  { feature: "免費 Wi-Fi", skyliner: "有（KEISEI FREE Wi-Fi）", nex: "有" },
  { feature: "電源插座", skyliner: "每個座位", nex: "每個座位" },
  {
    feature: "JR Pass",
    skyliner: "不能搭，民營鐵路須付全額",
    nex: "可搭，普通車廂指定席不必另外付費",
  },
  { feature: "開始購票", skyliner: "乘車日前 1 個月", nex: "乘車日前 1 個月" },
];

const alternativeRows = [
  {
    option: "京成 Skyliner",
    time: "日暮里 36 分鐘、上野 41 分鐘",
    fare: "¥2,580（線上優惠 ¥2,310）",
    note: "到東京東側最快，保證有座位",
    checked: CHECKED,
  },
  {
    option: "成田特快（N'EX）",
    time: "到東京車站最快 53 分鐘",
    fare: "東京 ¥3,140，新宿、澀谷 ¥3,330；來回 ¥5,200",
    note: "唯一不用轉車直達東京西側與橫濱的列車",
    checked: CHECKED,
  },
  {
    option: "京成 Access 特急",
    time: "到淺草 50 分鐘",
    fare: "只需車資，不必付 ¥1,300 Liner 券",
    note: "與 Skyliner 同為成田 Sky Access 線，一般通勤車廂座位",
    checked: CHECKED,
  },
  {
    option: "機場利木津巴士",
    time: "時刻表上到東京車站 1 小時 40 分",
    fare: "東京車站 ¥3,100；新宿、澀谷 ¥3,600",
    note: "可放 2 件行李在行李艙，停靠飯店；受交通狀況影響",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "上野", pick: "Skyliner", note: "終點站：從第 2·3 航廈 41 分鐘，不用轉車。" },
  {
    dest: "淺草",
    pick: "Access 特急（或 Skyliner＋地鐵）",
    note: "京成 Access 特急不用轉車 50 分鐘到淺草，也不必付 Liner 券。",
  },
  {
    dest: "東京車站",
    pick: "N'EX",
    note: "53 分鐘不用轉車。京成標示 Skyliner＋JR 為 47 分鐘，但不含在日暮里轉車的時間。",
  },
  { dest: "新宿", pick: "N'EX", note: "直達停靠，¥3,330；Skyliner 須在日暮里轉乘 JR。" },
  {
    dest: "澀谷",
    pick: "N'EX",
    note: "直達停靠，¥3,330。依京成的數字，Skyliner＋JR 為 64 分鐘，不含轉車時間。",
  },
  {
    dest: "池袋",
    pick: "Skyliner＋JR",
    note: "N'EX 不停池袋；京成標示 Skyliner＋JR 為 48 分鐘，不含轉車時間。",
  },
  {
    dest: "橫濱",
    pick: "N'EX",
    note: "開往大船的 N'EX 停靠橫濱，¥4,480。Skyliner 完全無法相比。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Skyliner 和 N'EX 哪個比較快？",
    a: `到 Skyliner 自己的停靠站是 Skyliner 較快：京成標示從成田機場第 2·3 航廈到日暮里最快 36 分鐘、到京成上野 41 分鐘，每小時 3 班。JR 東日本最快的成田特快（N'EX）從成田機場到東京車站 53 分鐘。到東京車站、新宿、澀谷或橫濱，N'EX 不用轉車就能抵達，而 Skyliner 須在日暮里轉乘 JR，省下的時間可能在轉車時就沒了。於 ${NEX_CHECKED} 在 keisei.co.jp 與 jreast.co.jp 查核。`,
  },
  {
    q: "從成田機場出發，N'EX 和 Skyliner 哪個比較好？",
    a: `取決於您要去的車站：上野與日暮里搭 Skyliner，東京車站、新宿、澀谷與橫濱搭 N'EX。到 Skyliner 的兩個停靠站，Skyliner 較快：京成標示從成田第 2·3 航廈到日暮里 36 分鐘、到京成上野 41 分鐘；JR 東日本標示成田特快（N'EX，常被寫成 NEX）從成田機場到東京車站 53 分鐘。到東京車站、新宿、澀谷或橫濱，N'EX 不用轉車就能抵達，而 Skyliner 須在日暮里轉乘 JR。京成自己標示的 Skyliner＋JR 到東京車站為 47 分鐘，不含轉車時間。JR 東日本沒有公布 N'EX 到新宿或澀谷的單一時間。36、41、53 分鐘的數字於 ${NEX_CHECKED} 在 keisei.co.jp 與 jreast.co.jp 查核；Skyliner＋JR 的數字於 ${CHECKED} 在京成的路線頁查核。`,
  },
  {
    q: "Skyliner 和 N'EX 哪個比較便宜？",
    a: `單程是 Skyliner 便宜：到上野或日暮里 ¥2,580，用京成的線上優惠 ¥2,310；N'EX 到東京車站 ¥3,140，到新宿或澀谷 ¥3,330。持外國護照買來回，差距會縮小：京成線上來回 ¥4,500，JR 東日本的 N'EX 東京來回車票 ¥5,200，可在 14 天內搭去程與回程各一次，往返其東京區域內的任何 JR 車站。如果飯店在東京西側，Skyliner 還要加上從日暮里搭 JR 或地鐵的車資，而這段車資已包含在 N'EX 車票裡。票價於 ${NEX_CHECKED} 在 keisei.co.jp 與 jreast.co.jp 查核。`,
  },
  {
    q: "JR Pass 可以搭 N'EX 嗎？",
    a: `可以。JAPAN RAIL PASS 的適用範圍頁面列出 JR 集團所有特急列車，成田特快是 JR 東日本的特急列車，不在例外之列。JR 東日本表示持周遊券者可免費使用普通車廂指定席；綠色車廂（Green Car）不含在內。Skyliner 是京成這家民營鐵路的列車，JR Pass 不能搭。2026 年 10 月 1 日起，7 日普通車廂周遊券在官方網站購買為 ¥50,000，透過海外代理商購買為 ¥53,000。於 ${CHECKED} 在 japanrailpass.net 與 jreast.co.jp 查核。`,
  },
  {
    q: "Skyliner 需要事先購票嗎？",
    a: `上車前需要座位車票，因為京成的 Skyliner 是全車指定席，但不必在出發前就買。座位在乘車日前 1 個月開賣，當天京成也在機場車站的 Skyliner 售票櫃檯販售。事先購票可以用線上價 ¥2,310 代替 ¥2,580，也不必在櫃檯排隊。Skyliner 每小時 3 班，某班售罄通常只要等下一班。於 ${CHECKED} 查核。`,
  },
  {
    q: "到新宿要搭 Skyliner 還是 N'EX？",
    a: `N'EX。新宿是 N'EX 的停靠站，普通車廂不用轉車 ¥3,330。Skyliner 的終點是上野，到新宿就得帶著行李在日暮里轉乘 JR。如果您持有 N'EX 東京來回車票（¥5,200），回成田的那一程可以從不同車站出發，例如從東京車站而不是新宿。JR 東日本的 N'EX 頁面沒有公布成田到新宿的單一時間，請查您那班列車的時刻表。於 ${CHECKED} 查核。`,
  },
  {
    q: "從成田機場到東京最便宜的方式是什麼？",
    a: `鐵路是京成 Access 特急：它與 Skyliner 走同一條成田 Sky Access 線，但不必付 ¥1,300 的 Liner 券，不用轉車 50 分鐘到淺草。代價是一般通勤車廂座位，不保證有座位，也沒有專用行李區。若要保證有座位，最便宜的是用京成線上優惠 ¥2,310 的 Skyliner。機場利木津巴士到東京車站 ¥3,100、到新宿 ¥3,600（於 ${BUS_CHECKED} 查核），比兩種列車都貴，但行李可以放在行李艙。`,
  },
  {
    q: "N'EX 東京來回車票可以先搭東京 → 成田嗎？",
    a: `不行。JR 東日本規定第一程須為成田機場 → 東京區域，第二程為東京區域 → 成田機場，並在 14 天內使用；不能反過來。兩個車站不必相同，所以可以在新宿下車、從東京車站出發回程，也可以在區域內不出驗票閘門轉乘其他 JR 列車。只能在成田機場第 1 航廈站或第 2·3 航廈站出示護照領取。於 ${CHECKED} 查核。`,
  },
  {
    q: "班機延誤、趕不上預訂的列車怎麼辦？",
    a: `N'EX 方面，JR 東日本表示可在發車前於線上取消並重新劃位；如果錯過預訂的列車，當天仍可搭後面的 N'EX 坐任何空位，該座位的持票人上車時須讓座。Skyliner 方面，查詢的京成頁面沒有說明錯過列車的規定，請在上車前向機場車站的 Skyliner 櫃檯詢問。兩條路線的指定席都綁定特定班次，因此班機可能延誤，是劃位時預留一些時間的主要原因。於 ${CHECKED} 查核。`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "飯店",
    label: "上野、淺草周邊飯店",
    ctaLabel: "查看上野飯店價格 →",
    why: "如果您搭 Skyliner，它服務的就是東京這一側：京成標示從成田機場第 2·3 航廈到上野 41 分鐘。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[1], LOCALE, {
    kind: "周遊券",
    label: "東京地鐵券（24／48／72 小時）",
    ctaLabel: "查看地鐵券 →",
    why: "兩種機場車票都不能搭東京 Metro 或都營地鐵；這張票可以，效期 24、48 或 72 小時。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "班機延誤時，必須在入境大廳變更已劃的座位，而線上變更需要在上車前就有行動數據。",
  }),
];

const tripPrep = [
  withKlookLocale(skylinerVsNexSameDayPrep[0], LOCALE, {
    label: "東京車站、丸之內周邊飯店",
    ctaLabel: "在 Klook 查看飯店價格 →",
    why: "如果您搭 N'EX，這是它的第一個停靠站：JR 東日本標示從成田機場到東京車站最快 53 分鐘，不用轉車。",
  }),
  withKlookLocale(luggageDeliveryCards.skylinerVsNex, LOCALE, {
    label: "行李配送（東京飯店 ⇔ 成田／羽田）",
    ctaLabel: "查看飯店 ⇔ 機場配送 →",
    why: "兩種列車都有行李區，但起訖兩端的樓梯與轉車還是得自己搬行李。從飯店寄出，行李箱會在成田或羽田等您；飯店的收件截止時間請在商品頁確認。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "日本行李配送指南（英文）→" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "Skyliner vs N'EX 比較" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwSkylinerVsNexPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems.slice(0, 5)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG[LOCALE] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>
            {H1_LINE} <br />
            {H1_REST}
          </h1>
          <p className={styles.heroSubtitle}>
            京成電鐵 Skyliner 開往上野，成田特快 N&apos;EX 開往東京車站、新宿、澀谷與橫濱。依飯店最近的車站決定即可；票價、時間與車票規定皆取自兩家業者的官方網站。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票價，標示查核日期", "依目的地比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            <strong>Skyliner vs N&apos;EX：到京成 Skyliner 自己的停靠站，Skyliner 又快又便宜，從成田第 2·3 航廈到上野 41 分鐘、¥2,580（線上購買 ¥2,310）；成田特快（N&apos;EX）到東京車站則是 53 分鐘、¥3,140。</strong>要去東京車站、新宿或澀谷（不用轉車 ¥3,330，Skyliner 須在日暮里轉乘 JR）、橫濱（¥4,480），或持有 JR Pass 時，請搭 N&apos;EX；JR Pass 可搭 N&apos;EX，不能搭 Skyliner。持外國護照買來回，Skyliner 線上來回 ¥4,500，N&apos;EX 東京來回車票 ¥5,200。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["成田 → 東京", "成人單程票價", "最短時間", "不用轉車可到", "JR Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["結論", "Skyliner，到東京比 N'EX 便宜 ¥560", "到自己的停靠站是 Skyliner（41 分鐘 vs 53 分鐘）", "上野一帶：Skyliner；東京車站、新宿、澀谷、橫濱：N'EX", "只有 N'EX"],
                    ["京成 Skyliner", "¥2,580（線上 ¥2,310）", "到上野 41 分鐘；到日暮里 36 分鐘", "日暮里、京成上野", "不能搭"],
                    ["成田特快（N'EX）", "東京 ¥3,140；新宿、澀谷 ¥3,330；橫濱 ¥4,480", "到東京車站 53 分鐘", "東京、品川、澀谷、新宿、橫濱", "可搭，指定席免費"],
                  ].map((r, i) => (
                    <tr key={r[0]} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      {r.map((c, j) => (
                        <td key={j} className={j === 0 ? styles.tdProvider : undefined} style={j === 0 ? undefined : { fontSize: "0.86rem" }}>
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
            最後查核：{NEX_CHECKED_ISO}，{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener">{KEISEI_DISCOUNT_URL}</a>、{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener">{JR_NEX_TICKETS_URL}</a>
          </p>
          <div className={styles.pickCtaRow} style={{ marginBottom: "0.5rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 購買 Skyliner 車票 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 購買 N&apos;EX 來回車票 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="抵達當天一起預訂" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>先說結論</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>京成 Skyliner ¥2,580（線上購買 ¥2,310），從成田第 2·3 航廈到上野最快 41 分鐘；JR 成田特快（N&apos;EX，常寫成 NEX）到東京車站 ¥3,140、53 分鐘</strong>，到新宿與澀谷不用轉車 ¥3,330。{" "}
              <strong>上野、日暮里 → Skyliner；東京車站、新宿、澀谷 → N&apos;EX</strong>，而 JR Pass 可搭 N&apos;EX、不能搭 Skyliner。Skyliner 數字取自 keisei.co.jp，N&apos;EX 數字取自 jreast.co.jp，皆於 {NEX_CHECKED} 查核。
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>東京東側（上野、淺草）</p>
                <p className={styles.verdictStatValue}>Skyliner，¥2,580</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>東京西側、橫濱</p>
                <p className={styles.verdictStatValue}>N&apos;EX，¥3,140–4,480</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>來回，持外國護照</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200／Skyliner ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass</p>
                <p className={styles.verdictStatValue}>N&apos;EX，免費劃位</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              知道要去哪個車站，就能決定搭哪一班。兩種車票都是特定班次的座位車票，若要事先購買，請選擇與您車站相符的那一種：
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                上野一帶：在 Klook 購買 Skyliner 車票 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                西側：N&apos;EX 來回車票 →
              </KlookLink>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.82rem", marginTop: "0.75rem", color: "var(--text-muted)" }}>
              本頁不列 Klook 價格，請在商品頁查看所選日期的金額與取消規定。也想比較巴士與計程車？{" "}
              <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={linkStyle}>成田機場到東京市區交通</Link>比較了成田與羽田的所有交通方式。要從羽田搭機離開？兩種列車都不到羽田，請見{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>成田到羽田交通指南（英文）</Link>的直達巴士與直通列車。
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            上車前就需要網路？成田每座航廈都有 SIM 卡自動販賣機，大部分 SIM 卡櫃檯營業時間為 07:00–21:00：請見{" "}
            <Link href="/zh-tw/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>成田機場 SIM 卡</Link>表格中各航廈的櫃檯、樓層與營業時間。
            出發前就在台灣安裝好的話，下飛機即可上網：7 天 10 GB 的價格與 docomo、SoftBank 線路比較，請看{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本 eSIM 推薦</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>從成田出發，Skyliner 和 N&apos;EX 哪個比較好？</h2>
          <p className={styles.bodyText}>
            <strong>東京東側選 Skyliner，西側與橫濱選 N&apos;EX；沒有哪一種在所有地方都比較好。</strong>兩條路線幾乎不重疊。Skyliner 在京成自己的路線上直達日暮里與京成上野，其他地方都不去；N&apos;EX 走 JR 路線到東京、品川、澀谷與新宿，開往大船的班次再繼續到武藏小杉、橫濱、戶塚與大船。
          </p>
          <p className={styles.bodyText}>
            所以該問的不是「哪班車比較快」，而是「哪班車不用轉車就到我的車站」。住新宿卻搭 Skyliner，票價較低，但要拖著大行李箱在日暮里轉車；住上野卻搭 N&apos;EX，到東京車站要多付 ¥560。如果您持有 JR Pass，搭 N&apos;EX 不必另外付費，搭 Skyliner 則要付全額，通常就這樣決定了。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>逐項比較</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 逐項比較</h2>
          <p className={styles.bodyText}>
            到上野為止，Skyliner 在時間與票價上都較有利：41 分鐘 ¥2,580，N&apos;EX 到東京車站則是 53 分鐘 ¥3,140。N&apos;EX 較有利的只有 Skyliner 無法不轉車直達的地方：東京車站、新宿、澀谷與橫濱。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "京成 Skyliner", "成田特快（N'EX）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.feature}>
                      <td className={styles.tdProvider}>{row.feature}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.skyliner}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.nex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
            最後查核：{SKYLINER_CHECKED_ISO}（Skyliner）與 {NEX_CHECKED_ISO}（N&apos;EX 票價與時間）。資料來源：{" "}
            <a href={KEISEI_TICKET_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京成 Skyliner 票價</a>、
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Skyliner 優惠票</a>、
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>JR 東日本 N&apos;EX 車票</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            於 {CHECKED} 查核，兩種列車的票價與時間於 {NEX_CHECKED} 再次查核：Skyliner 的票價、座位與開賣時間取自京成的日文車票頁與英文 FAQ，優惠與 36 分鐘取自 Skyliner 優惠票頁，班次與到上野 41 分鐘取自 Skyliner 介紹頁，Wi-Fi 取自 KEISEI FREE Wi-Fi 頁。N&apos;EX 票價取自 JR 東日本的 N&apos;EX 車票頁，該頁說明全年同價；兒童的車資與指定席費用為半價。53 分鐘、停靠站、行李區與插座取自 N&apos;EX 介紹頁，來回車票與 Wi-Fi 取自 N&apos;EX 東京來回車票頁。JR Pass 適用範圍取自 japanrailpass.net。價格可能變動，購票時請再確認。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Skyliner 車票 →
            </KlookLink>
            <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 N&apos;EX 來回車票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一天預訂"
          heading="搭機場列車時還要預訂什麼？"
          intro="列車只把您送到車站；抵達當天剩下的是車站附近的住宿，以及寄送行李箱的方式。上野飯店、地鐵券與 eSIM 在頁面上方的卡片中。這些都可以用購買車票的同一個 Klook 帳號預訂。本頁不列價格，請在各商品頁查看目前金額。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依目的地</span>
          <h2 className={styles.sectionTitle}>依飯店位置該搭哪一班？</h2>
          <p className={styles.bodyText}>
            上野與日暮里搭 Skyliner；東京車站、新宿、澀谷與橫濱搭 N&apos;EX。池袋與淺草兩種列車都不停，但較便宜的京成選項比較划算。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["住在附近", "搭乘", "原因"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {destinationRows.map((row) => (
                    <tr key={row.dest}>
                      <td className={styles.tdProvider}>{row.dest}</td>
                      <td style={{ fontWeight: 700, color: "var(--sumi)" }}>{row.pick}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Skyliner＋JR 的時間與 Access 特急的時間取自京成的路線頁，以成田機場第 2·3 航廈出發計算，於 {CHECKED} 查核；京成註明不含轉車時間。JR 東日本的 N&apos;EX 頁面只公布到東京車站 53 分鐘，因此新宿、澀谷與橫濱不列 N&apos;EX 時間。還沒決定住哪一區？{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>東京住宿區域指南（英文）</Link>比較了各個區域。
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>其他選擇</span>
          <h2 className={styles.sectionTitle}>成田還有什麼交通方式：Access 特急或利木津巴士？</h2>
          <p className={styles.bodyText}>
            Access 特急是最便宜的列車（不必付 ¥1,300 Liner 券，到淺草 50 分鐘）；利木津巴士則是唯一能把行李箱放進行李艙的選擇（東京車站 ¥3,100）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["從成田", "時間", "成人票價", "須知", "查核日期"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {alternativeRows.map((row) => (
                    <tr key={row.option}>
                      <td className={styles.tdProvider}>{row.option}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.time}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.fare}</td>
                      <td style={{ fontSize: "0.85rem" }}>{row.note}</td>
                      <td style={{ fontSize: "0.8rem", whiteSpace: "nowrap" }}>{row.checked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            列車各列取自 keisei.co.jp 與 jreast.co.jp。巴士一列取自業者 limousinebus.co.jp 的路線頁，是為了{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>成田與羽田機場利木津巴士票價指南（英文）</Link>於 {BUS_CHECKED} 查核的數字，該指南列出所有路線與 2 件行李的規定。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 哪個比較便宜？</h2>
          <p className={styles.bodyText}>
            <strong>單程是 Skyliner：¥2,580，線上購買 ¥2,310；N&apos;EX 到東京車站 ¥3,140。</strong>Skyliner 票價是車資 ¥1,280 加 ¥1,300 的 Liner 券（車資用 IC 卡支付為 ¥2,567），兒童 ¥1,290。N&apos;EX 普通車廂到東京 ¥3,140，到品川、澀谷或新宿 ¥3,330，到橫濱 ¥4,480。
          </p>
          <p className={styles.bodyText}>
            買來回差距就會縮小。京成線上來回 ¥4,500（兒童 ¥2,240），只能在兩座機場車站兌換。JR 東日本的 N&apos;EX 東京來回車票限持外國護照者購買，¥5,200（兒童 ¥2,600）：去程與回程各一次，14 天內有效；一般來回票價為東京 ¥6,280、新宿或澀谷 ¥6,660、橫濱 ¥8,960。由於這張票在其東京區域內不出驗票閘門就能到任何 JR 車站，飯店在西側時，加上 Skyliner 從日暮里起的車資後，¥5,200 的 N&apos;EX 車票到飯店的總花費可能更便宜。於 {CHECKED} 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以搭 N&apos;EX 嗎？</h2>
          <p className={styles.bodyText}>
            <strong>可以。N&apos;EX 是 JR 東日本的特急列車，JAPAN RAIL PASS 可搭 JR 集團所有特急列車；Skyliner 不能搭。</strong>周遊券自己的適用範圍頁面列出了例外（NOZOMI 與 MIZUHO、GranClass，以及直通列車的非 JR 區段），成田特快不在其中。JR 東日本表示持周遊券者可在售票處、指定席售票機或線上免費劃普通車廂指定席；綠色車廂（Green Car）不含在內。
          </p>
          <p className={styles.bodyText}>
            2026 年 10 月 1 日起代理商購買的價格調漲：7 日普通車廂周遊券在官方網站為 ¥50,000，海外代理商為 ¥53,000。是否划算要看整趟行程，而不是機場這一段。{" "}
            <Link href="/zh-tw/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass 指南</Link>有計算工具。於 {CHECKED} 在 japanrailpass.net 與 jreast.co.jp 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>Skyliner 需要事先購票嗎？</h2>
          <p className={styles.bodyText}>
            <strong>上車前需要座位車票，但不必在出發前就買。</strong>京成的 Skyliner 是全車指定席，座位在乘車日前 1 個月開賣，當天也在機場車站的 Skyliner 售票櫃檯販售。每小時 3 班，某班售罄通常只要等下一班，不必放棄搭 Skyliner。
          </p>
          <p className={styles.bodyText}>
            事先購票真正換到的是價格與排隊時間：線上 ¥2,310 而不是櫃檯的 ¥2,580，用電子票而不必在入境車站排隊。N&apos;EX 也一樣：座位 1 個月前開賣，若不想綁定班次，也有同價的自由席車票。兩者的來回車票都必須在成田機場車站領取。於 {CHECKED} 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新宿</span>
          <h2 className={styles.sectionTitle}>到新宿要搭 Skyliner 還是 N&apos;EX？</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX：新宿是它的停靠站，不用轉車 ¥3,330。</strong>{" "}
            Skyliner 的終點是上野，到新宿要在日暮里轉乘 JR：車票較便宜，但要多搭一班車，還得帶著行李轉車。澀谷也是同樣道理，N&apos;EX 同樣直達，¥3,330。如果您持外國護照、14 天內會從成田離開，請先比較 ¥5,200 的來回車票。於 {CHECKED} 查核。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>省錢</span>
          <h2 className={styles.sectionTitle}>從成田機場到東京最便宜的方式是什麼？</h2>
          <p className={styles.bodyText}>
            <strong>鐵路是京成 Access 特急：與 Skyliner 同一條路線但不必付 ¥1,300 的 Liner 券，不用轉車 50 分鐘到淺草。</strong>代價是沒有保證座位與行李區，尖峰時段的通勤列車帶著大行李箱確實不方便。若要保證有座位，最便宜的是線上購買 ¥2,310 的 Skyliner。機場利木津巴士到東京車站 ¥3,100、到新宿 ¥3,600，比兩種列車都貴，但它是唯一能讓您把行李交出去的選擇；{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>利木津巴士指南（英文）</Link>列出所有路線。列車數字於 {CHECKED} 查核，巴士數字於 {BUS_CHECKED} 查核。
          </p>
          <p className={styles.bodyText}>
            進入市區後，兩種機場車票都不能搭東京 Metro 或都營地鐵。{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={linkStyle}>東京地鐵券指南</Link>算出 24／48／72 小時券何時划算，{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>東京 3 天行程（英文）</Link>則從東京東側或西側出發都適用。市區內該搭地鐵、JR 還是用交通卡，以及每天的交通費，請看
            <Link href="/zh-tw/guides/transport/tokyo-transportation" style={linkStyle}>東京交通攻略</Link>。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "成田機場計程車：到東京的定額車資（英文）" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "東京機場計程車、利木津巴士與列車比較（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-airport-transfer", title: "成田機場到東京市區交通（2026）：Skyliner、N'EX 與利木津巴士比較" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "東京機場利木津巴士：成田與羽田票價 2026（英文）" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：日本旅行值得買嗎" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域比較 2026（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京 3 天行程 2026：該預訂什麼、依什麼順序（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>依您的車站購買對應的列車車票</h2>
            <p className={styles.ctaBannerDesc}>
              上野、日暮里或淺草：Skyliner。東京車站、新宿、澀谷或橫濱：N&apos;EX。兩種都是特定班次的座位車票，付款前請確認所選日期的取消規定。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 購買 Skyliner 車票 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                N&apos;EX 來回車票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
