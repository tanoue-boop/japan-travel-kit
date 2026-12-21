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
// 2026-12-20 (jtk-20261220-T02): ChatGPT review #38 wording applied; facts, links and ids unchanged.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/skyliner-vs-nex";
// 21 Dec 2026 (task jtk-20261221-C01, 1st title change): the landing queries are "skyliner nex 比較" and
// "來回搭 skyliner 還是成田特快比較便宜", so the title leads with them and carries both one-way fares.
// "成田機場到東京交通" is left to /zh-tw/guides/transport/tokyo-airport-transfer (R06, same day).
// Round-trip fares re-read 21 Dec 2026: keisei.co.jp coupon page (standard round trip ¥5,160, online
// ¥4,500, child ¥2,240) and jreast.co.jp N'EX tickets page (N'EX TOKYO Round Trip ¥5,200, 14 days).
const TITLE = "Skyliner NEX 比較 2026：¥2,580 vs ¥3,140 哪個划算";
const H1_LINE = "Skyliner NEX 比較 2026：";
const H1_REST = "¥2,580 vs ¥3,140 哪個划算";
const DESC =
  "Skyliner NEX 比較：住上野、淺草搭 Skyliner（¥2,580、41 分），住東京車站、新宿、澀谷搭成田特快 N'EX（¥3,140 起、53 分）。外國護照來回 ¥4,500 vs ¥5,200。";
const RT_CHECKED = dateLabel("2026-12-21", LOCALE);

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
    skyliner: "上野、日暮里不用轉車；前往淺草及東京東部其他地區，只須再轉乘一小段路程",
    nex: "東京車站、品川、澀谷、新宿、橫濱不用轉車，持 JR Pass 可免費搭乘",
  },
  { feature: "營運業者", skyliner: "京成電鐵（民營鐵路）", nex: "JR 東日本" },
  {
    feature: "成人 1 名單程票價",
    skyliner: "¥2,580（基本車資 ¥1,280＋Skyliner 特急券 ¥1,300）；使用 IC 卡付款時合計 ¥2,567",
    nex: "東京 ¥3,140；品川、澀谷、新宿 ¥3,330；橫濱 ¥4,480（普通車廂）",
  },
  {
    feature: "外國旅客優惠",
    skyliner: "線上 Skyliner 優惠票：單程 ¥2,310、來回 ¥4,500",
    nex: "N'EX 東京來回車票：14 天內搭 2 次 ¥5,200（持外國護照者）",
  },
  {
    feature: "官方公布的最快車程",
    skyliner: "第 2、3 航廈 → 日暮里 36 分鐘；到上野 41 分鐘",
    nex: "成田機場 → 東京車站 53 分鐘",
  },
  {
    feature: "直達車站",
    skyliner: "只有日暮里與京成上野",
    nex: "東京、品川、澀谷、新宿；開往大船的班次另停武藏小杉、橫濱、戶塚、大船",
  },
  {
    feature: "班次",
    skyliner: "每小時 3 班（京成）",
    nex: "本次參考的 JR 東日本網頁未列出，購票時請確認時刻表",
  },
  {
    feature: "座位",
    skyliner: "全車指定席",
    nex: "全車指定席，另有同價的座席未指定券，可使用普通車廂的空位",
  },
  {
    feature: "大型行李",
    skyliner: "每節車廂都有行李放置區（寬 1.52 公尺），設有監視器",
    nex: "大型行李放置區無須預約，依抵達順序使用；另有行李架",
  },
  { feature: "免費 Wi-Fi", skyliner: "有（KEISEI FREE Wi-Fi）", nex: "有" },
  { feature: "電源插座", skyliner: "每個座位", nex: "每個座位" },
  {
    feature: "JR Pass",
    skyliner: "不適用，搭乘民營鐵路須另付全額車資",
    nex: "可搭，普通車廂指定席不必另外付費",
  },
  { feature: "開賣時間", skyliner: "乘車日前 1 個月", nex: "乘車日前 1 個月" },
];

const alternativeRows = [
  {
    option: "京成 Skyliner",
    time: "日暮里 36 分鐘、上野 41 分鐘",
    fare: "¥2,580（線上優惠 ¥2,310）",
    note: "到東京東部最快，保證有座位",
    checked: CHECKED,
  },
  {
    option: "成田特快（N'EX）",
    time: "到東京車站最快 53 分鐘",
    fare: "東京 ¥3,140，新宿、澀谷 ¥3,330；來回 ¥5,200",
    note: "唯一不用轉車直達東京西部與橫濱的列車",
    checked: CHECKED,
  },
  {
    option: "京成 Access 特急",
    time: "到淺草 50 分鐘",
    fare: "只需車資，無須另外購買 ¥1,300 的 Skyliner 特急券",
    note: "與 Skyliner 同樣行駛成田 Sky Access 線，採一般通勤列車的座位配置",
    checked: CHECKED,
  },
  {
    option: "機場利木津巴士",
    time: "根據時刻表，前往東京車站需 1 小時 40 分",
    fare: "東京車站 ¥3,100；新宿、澀谷 ¥3,600",
    note: "行李艙可存放 2 件行李，停靠飯店；受交通狀況影響",
    checked: BUS_CHECKED,
  },
];

const destinationRows = [
  { dest: "上野", pick: "Skyliner", note: "終點站：從第 2、3 航廈出發，41 分鐘即可直達。" },
  {
    dest: "淺草",
    pick: "Access 特急（或 Skyliner＋地鐵）",
    note: "京成 Access 特急不用轉車 50 分鐘到淺草，也無須另外購買 Skyliner 特急券。",
  },
  {
    dest: "東京車站",
    pick: "N'EX",
    note: "53 分鐘即可直達。京成標示 Skyliner＋JR 為 47 分鐘，但不含在日暮里轉車的時間。",
  },
  { dest: "新宿", pick: "N'EX", note: "可直達，票價為 ¥3,330；Skyliner 須在日暮里轉乘 JR。" },
  {
    dest: "澀谷",
    pick: "N'EX",
    note: "可直達，票價為 ¥3,330。根據京成電鐵公布的車程資料，Skyliner＋JR 為 64 分鐘，不含轉車時間。",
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
    a: `前往 Skyliner 的停靠站，Skyliner 較快：根據京成電鐵公布的資料，從成田機場第 2、3 航廈到日暮里最快 36 分鐘、到京成上野 41 分鐘，每小時 3 班。搭乘 JR 東日本的成田特快（N'EX），從成田機場到東京車站最快只需 53 分鐘。到東京車站、新宿、澀谷或橫濱，N'EX 可直達，而 Skyliner 須在日暮里轉乘 JR，原本省下的車程時間可能會被轉乘時間抵銷。於 ${NEX_CHECKED} 在 keisei.co.jp 與 jreast.co.jp 確認。`,
  },
  {
    q: "從成田機場出發，N'EX 和 Skyliner 哪個比較好？",
    a: `取決於您要去的車站：上野與日暮里搭 Skyliner，東京車站、新宿、澀谷與橫濱搭 N'EX。前往 Skyliner 的兩個停靠站，Skyliner 較快：京成標示從成田第 2、3 航廈到日暮里 36 分鐘、到京成上野 41 分鐘；JR 東日本標示成田特快（N'EX，常被寫成 NEX）從成田機場到東京車站 53 分鐘。到東京車站、新宿、澀谷或橫濱，N'EX 可直達，而 Skyliner 須在日暮里轉乘 JR。根據京成電鐵公布的資料，Skyliner＋JR 到東京車站為 47 分鐘，不含轉車時間。JR 東日本未公布 N'EX 前往新宿或澀谷的固定車程。36、41、53 分鐘的車程資料於 ${NEX_CHECKED} 在 keisei.co.jp 與 jreast.co.jp 確認；Skyliner＋JR 的車程於 ${CHECKED} 在京成的路線頁確認。`,
  },
  {
    q: "來回搭 Skyliner 還是成田特快比較便宜？",
    a: `來回到上野、日暮里，Skyliner 線上來回 ¥4,500 較便宜；到新宿、澀谷，N'EX 東京來回車票 ¥5,200 可直達。單程票價以 Skyliner 較便宜：到上野或日暮里 ¥2,580，使用京成線上購票優惠，票價為 ¥2,310；N'EX 到東京車站 ¥3,140，到新宿或澀谷 ¥3,330。持外國護照購買來回車票時，兩者的價差就會縮小：京成線上來回車票為 ¥4,500，JR 東日本的 N'EX 東京來回車票 ¥5,200，可在 14 天內搭乘去程與回程列車各一次，往返成田機場與指定東京區域內的任何 JR 車站。如果飯店在東京西部，Skyliner 還要加上從日暮里搭 JR 或地鐵的車資，而這段 JR 轉乘車資已包含在 N'EX 車票內。票價於 ${NEX_CHECKED} 在 keisei.co.jp 與 jreast.co.jp 確認。`,
  },
  {
    q: "JR Pass 可以搭 N'EX 嗎？",
    a: `可以。根據 JAPAN RAIL PASS 的適用範圍說明，周遊券適用於 JR 集團所有特急列車，成田特快是 JR 東日本的特急列車，不在例外之列。JR 東日本表示持周遊券者無須額外付費即可使用普通車廂指定席；綠色車廂（Green Car）不含在內。Skyliner 由民營鐵路公司京成電鐵營運，JR Pass 不適用。2026 年 10 月 1 日起，普通車廂 7 日周遊券在官方網站購買為 ¥50,000，透過海外代理商購買為 ¥53,000。於 ${CHECKED} 在 japanrailpass.net 與 jreast.co.jp 確認。`,
  },
  {
    q: "Skyliner 需要事先購票嗎？",
    a: `搭車前須先取得指定席車票，因為京成的 Skyliner 是全車指定席，但不必在出發前就買。指定席車票於乘車日前 1 個月開賣，乘車當天也可在機場車站的 Skyliner 售票櫃檯購買。事先在線上購票，票價為 ¥2,310，而非櫃檯票價 ¥2,580，也不必在櫃檯排隊。Skyliner 每小時 3 班，若某一班次的車票售罄，通常只需等下一班車。於 ${CHECKED} 確認。`,
  },
  {
    q: "到新宿要搭 Skyliner 還是 N'EX？",
    a: `N'EX。新宿是 N'EX 的停靠站，搭乘普通車廂可直達新宿，票價為 ¥3,330。Skyliner 的終點是上野，到新宿就得帶著行李在日暮里轉乘 JR。如果您持有 N'EX 東京來回車票（¥5,200），返回成田機場時，可從與去程下車站不同的車站出發，例如從東京車站而不是新宿。JR 東日本的 N'EX 網頁未公布成田到新宿的固定車程，請確認所搭乘班次的時刻表。於 ${CHECKED} 確認。`,
  },
  {
    q: "從成田機場到東京最便宜的方式是什麼？",
    a: `搭乘列車的話，最便宜的是京成 Access 特急：它與 Skyliner 同樣行駛成田 Sky Access 線，但無須另外購買 ¥1,300 的 Skyliner 特急券，50 分鐘即可直達淺草。缺點是採一般通勤列車的座位配置，不保證有座位，也沒有專用行李放置區。若要保證有座位，最便宜的是使用京成線上購票優惠、票價 ¥2,310 的 Skyliner。機場利木津巴士到東京車站 ¥3,100、到新宿 ¥3,600（於 ${BUS_CHECKED} 確認），比兩種列車都貴，但行李可以放在行李艙。`,
  },
  {
    q: "N'EX 東京來回車票可以先搭東京 → 成田嗎？",
    a: `不行。JR 東日本規定去程須為成田機場 → 指定東京區域，回程為指定東京區域 → 成田機場，並在 14 天內使用；不能反過來。去程的下車站與回程的上車站不必相同，所以可以在新宿下車、從東京車站出發回程，也可以在區域內不出驗票閘門轉乘其他 JR 列車。只能在成田機場第 1 航廈站或第 2、3 航廈站出示護照領取。於 ${CHECKED} 確認。`,
  },
  {
    q: "班機延誤、趕不上預訂的列車怎麼辦？",
    a: `N'EX 方面，JR 東日本表示可在列車發車前，透過網路取消原先的座位預約並重新劃位；如果錯過預訂的列車，當天仍可搭乘後續班次的 N'EX，並使用車上的空位，若持有該座位指定席車票的旅客上車，則須讓出座位。Skyliner 方面，本次參考的京成電鐵網頁未說明錯過預訂班次時的處理規定，請在上車前向機場車站的 Skyliner 櫃檯詢問。兩種列車的指定席車票皆限搭乘所預約的班次，由於班機可能延誤，劃位時應預留一些時間。於 ${CHECKED} 確認。`,
  },
];

const sameDayCards = [
  withKlookLocale(skylinerVsNexSameDayCards[0], LOCALE, {
    kind: "飯店",
    label: "上野、淺草周邊飯店",
    ctaLabel: "查看上野飯店價格 →",
    why: "如果您搭乘 Skyliner，抵達的就是東京東部的上野一帶：根據京成電鐵公布的資訊，從成田機場第 2、3 航廈到上野需 41 分鐘。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[1], LOCALE, {
    kind: "周遊券",
    label: "東京地鐵乘車券（24／48／72 小時）",
    ctaLabel: "查看地鐵券 →",
    why: "兩種機場車票都不能搭東京 Metro 或都營地鐵；這張票可以，效期 24、48 或 72 小時。",
  }),
  withKlookLocale(skylinerVsNexSameDayCards[2], LOCALE, {
    kind: "eSIM",
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "班機延誤時，必須在入境大廳變更已劃的座位，而若要在線上辦理變更，上車前就必須能使用行動數據。",
  }),
];

const tripPrep = [
  withKlookLocale(skylinerVsNexSameDayPrep[0], LOCALE, {
    label: "東京車站、丸之內周邊飯店",
    ctaLabel: "在 Klook 查看飯店價格 →",
    why: "如果您搭乘 N'EX，東京車站是列車進入市區後的第一個停靠站：JR 東日本標示從成田機場到東京車站最快 53 分鐘，不用轉車。",
  }),
  withKlookLocale(luggageDeliveryCards.skylinerVsNex, LOCALE, {
    label: "行李配送（東京飯店 ⇔ 成田／羽田）",
    ctaLabel: "查看飯店 ⇔ 機場配送 →",
    why: "兩種列車都有行李區，不過，上下樓梯或轉乘時，仍須自行搬運行李。從飯店寄出的行李，可直接在成田或羽田機場領取；各飯店的行李收件截止時間請在商品頁確認。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: "日本行李配送指南（英文）→" },
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "Skyliner NEX 比較" }];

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
            京成電鐵 Skyliner 開往上野，成田特快 N&apos;EX 開往東京車站、新宿、澀谷與橫濱。根據飯店附近的車站選擇即可；票價、車程與車票使用規定皆取自兩家鐵路公司的官方網站。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票價，標示確認日期", "依目的地比較"].map((t) => (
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
            <strong>住上野、淺草搭 Skyliner，住東京車站、新宿、澀谷搭成田特快（N&apos;EX）；持外國護照來回，Skyliner 線上來回 ¥4,500，N&apos;EX 東京來回車票 ¥5,200。</strong>{" "}
            <strong>若目的地是 Skyliner 的停靠站，搭 Skyliner 更快也更便宜，從成田第 2、3 航廈到上野 41 分鐘、¥2,580（線上購買 ¥2,310）；成田特快（N&apos;EX）到東京車站則是 53 分鐘、¥3,140。</strong>若要前往東京車站、新宿或澀谷（不用轉車 ¥3,330，Skyliner 須在日暮里轉乘 JR）、橫濱（¥4,480），或是持有 JR Pass，請搭乘 N&apos;EX；JR Pass 適用於 N&apos;EX，不適用於 Skyliner。持外國護照購買來回車票，Skyliner 線上來回 ¥4,500，N&apos;EX 東京來回車票 ¥5,200。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["成田 → 東京", "成人單程票價", "最快車程", "直達車站", "JR Pass"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["結論", "Skyliner，到東京比 N'EX 便宜 ¥560", "前往各自的停靠站，Skyliner 較快（41 分鐘 vs 53 分鐘）", "上野一帶：Skyliner；東京車站、新宿、澀谷、橫濱：N'EX", "只有 N'EX"],
                    ["京成 Skyliner", "¥2,580（線上 ¥2,310）", "到上野 41 分鐘；到日暮里 36 分鐘", "日暮里、京成上野", "不適用"],
                    ["成田特快（N'EX）", "東京 ¥3,140；新宿、澀谷 ¥3,330；橫濱 ¥4,480", "到東京車站 53 分鐘", "東京、品川、澀谷、新宿、橫濱", "可搭乘，預約指定席無須額外付費"],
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
            最後確認日期：{NEX_CHECKED_ISO}，{" "}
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

        <KlookSameDayCards heading="抵達當天所需的旅遊服務" cards={sameDayCards} locale={LOCALE} />

        <ArrivalQuickBlock simbye airportTaxi />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>先說結論</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              <strong>京成 Skyliner ¥2,580（線上購買 ¥2,310），從成田第 2、3 航廈到上野最快 41 分鐘；JR 成田特快（N&apos;EX，常寫成 NEX）到東京車站 ¥3,140、53 分鐘</strong>，到新宿與澀谷不用轉車 ¥3,330。{" "}
              <strong>上野、日暮里 → Skyliner；東京車站、新宿、澀谷 → N&apos;EX</strong>，而 JR Pass 適用於 N&apos;EX，不適用於 Skyliner。Skyliner 的票價及車程資料取自 keisei.co.jp，N&apos;EX 的票價及車程資料取自 jreast.co.jp，皆於 {NEX_CHECKED} 確認。
            </p>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)", marginTop: "1rem" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>東京東部（上野、淺草）</p>
                <p className={styles.verdictStatValue}>Skyliner，¥2,580</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>東京西部、橫濱</p>
                <p className={styles.verdictStatValue}>N&apos;EX，¥3,140–4,480</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>外國護照持有者的來回票價</p>
                <p className={styles.verdictStatValue}>N&apos;EX ¥5,200／Skyliner ¥4,500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>持 JR Pass</p>
                <p className={styles.verdictStatValue}>N&apos;EX，無須額外付費即可劃位</p>
              </div>
            </div>
            <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.88rem" }}>
              確認目的地車站後，就能決定搭乘哪一種列車。兩種列車的指定席車票皆須選定搭乘班次，若要事先購買，請依目的地車站選擇適合的車票：
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
              <KlookLink href={SKYLINER_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                上野一帶：在 Klook 購買 Skyliner 車票 →
              </KlookLink>
              <KlookLink href={NEX_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                西部：N&apos;EX 來回車票 →
              </KlookLink>
            </div>
            <p className={styles.bodyText} style={{ fontSize: "0.82rem", marginTop: "0.75rem", color: "var(--text-muted)" }}>
              本頁未列出 Klook 的售價，請至商品頁面確認所選日期的價格及取消規定。也想比較巴士與計程車？{" "}
              <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={linkStyle}>成田機場到東京全部交通方式比較</Link>比較了成田與羽田的所有交通方式，包括 4 人搭計程車的每人分攤與東京到成田機場的首班 Skyliner。回程要從羽田機場搭機嗎？這兩種列車都未行駛至羽田機場，請見{" "}
              <Link href="/guides/transport/narita-to-haneda-transfer" style={linkStyle}>成田到羽田交通指南（英文）</Link>的直達巴士與直通列車。
            </p>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            上車前就需要網路？成田每座航廈都有 SIM 卡自動販賣機，大部分 SIM 卡櫃檯的營業時間為 07:00–21:00：請見{" "}
            <Link href="/zh-tw/guides/esim/japan-airport-sim-cards#narita" style={linkStyle}>成田機場 SIM 卡</Link>表格中各航廈的櫃檯、樓層與營業時間。
            出發前先在台灣完成 eSIM 設定，抵達日本後即可上網：7 天 10 GB 方案的價格，以及 docomo、SoftBank 網路的比較，請看{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>日本 eSIM 推薦</Link>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>怎麼選</span>
          <h2 className={styles.sectionTitle}>從成田出發，Skyliner 和 N&apos;EX 哪個比較好？</h2>
          <p className={styles.bodyText}>
            <strong>東京東部選 Skyliner，西部與橫濱選 N&apos;EX；沒有哪一種在所有地方都比較好。</strong>兩條路線幾乎不重疊。Skyliner 行駛京成電鐵路線，在東京市區僅停靠日暮里與京成上野；N&apos;EX 沿 JR 路線行駛，停靠東京車站、品川、澀谷與新宿，開往大船的班次還會停靠武藏小杉、橫濱、戶塚與大船。
          </p>
          <p className={styles.bodyText}>
            所以該問的不是「哪一種列車比較快」，而是「哪一種列車可以直達我的目的地車站」。如果住在新宿卻選擇搭乘 Skyliner，票價較低，但要拖著大行李箱在日暮里轉車；如果住在上野卻選擇搭乘 N&apos;EX，到東京車站要多付 ¥560。如果您持有 JR Pass，搭 N&apos;EX 不必另外付費，搭 Skyliner 則要付全額，通常光憑這一點就能決定搭乘哪一種列車。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>逐項比較</span>
          <h2 className={styles.sectionTitle}>Skyliner 和 N&apos;EX 逐項比較</h2>
          <p className={styles.bodyText}>
            前往上野時，Skyliner 在車程與票價上都較有優勢：41 分鐘 ¥2,580，N&apos;EX 到東京車站則是 53 分鐘 ¥3,140。N&apos;EX 的優勢在於可直達 Skyliner 無法直達的目的地：東京車站、新宿、澀谷與橫濱。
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
            最後確認日期：{SKYLINER_CHECKED_ISO}（Skyliner）與 {NEX_CHECKED_ISO}（N&apos;EX 票價與車程）。資料來源：{" "}
            <a href={KEISEI_TICKET_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>京成 Skyliner 票價</a>、
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>Skyliner 優惠票</a>、
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener" style={{ fontWeight: 600 }}>JR 東日本 N&apos;EX 車票</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.5rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            於 {CHECKED} 確認，兩種列車的票價與車程於 {NEX_CHECKED} 再次確認：Skyliner 的票價、座位與開賣時間取自京成電鐵的日文車票資訊頁面及英文常見問題，優惠票價及 36 分鐘的車程資料取自 Skyliner 優惠車票頁面，班次與到上野 41 分鐘取自 Skyliner 介紹頁，Wi-Fi 取自 KEISEI FREE Wi-Fi 頁。N&apos;EX 票價取自 JR 東日本的 N&apos;EX 車票頁，該頁說明全年同價；兒童的車資與指定席費用為半價。53 分鐘、停靠站、行李區與插座取自 N&apos;EX 介紹頁，來回車票及 Wi-Fi 的相關資訊取自 N&apos;EX 東京來回車票頁面。JR Pass 適用範圍取自 japanrailpass.net。價格可能變動，購票時請再確認。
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
          heading="除了機場列車，還需要預訂哪些服務？"
          intro="機場列車只能送您到車站，抵達當天還需要安排車站附近的住宿及行李運送服務。上野飯店、地鐵乘車券及 eSIM 請見本頁上方的卡片。這些都可以用購買車票的同一個 Klook 帳號預訂。本頁不列價格，請在各商品頁查看目前金額。"
          items={tripPrep}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>依目的地</span>
          <h2 className={styles.sectionTitle}>根據飯店的位置，該搭哪一種列車？</h2>
          <p className={styles.bodyText}>
            上野與日暮里搭 Skyliner；東京車站、新宿、澀谷與橫濱搭 N&apos;EX。這兩種列車都不停靠池袋及淺草，搭乘票價較低的京成其他列車較划算。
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
            Skyliner＋JR 的時間與 Access 特急的時間取自京成的路線頁，以成田機場第 2、3 航廈為出發地計算，於 {CHECKED} 確認；京成註明不含轉車時間。JR 東日本的 N&apos;EX 網頁僅公布前往東京車站的車程為 53 分鐘，因此本表未列出 N&apos;EX 前往新宿、澀谷及橫濱的車程。還沒決定住哪一區？{" "}
            <Link href="/guides/attractions/where-to-stay-in-tokyo" style={linkStyle}>東京住宿區域指南（英文）</Link>比較了各個區域。
          </p>
        </section>

        <HotelStayBlock city="tokyo" areas={["ueno", "tokyoStation", "shinjuku"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>其他選擇</span>
          <h2 className={styles.sectionTitle}>從成田機場出發還有哪些交通選擇？Access 特急或利木津巴士？</h2>
          <p className={styles.bodyText}>
            Access 特急是最便宜的列車（無須另外購買 ¥1,300 的 Skyliner 特急券，到淺草 50 分鐘）；利木津巴士則是唯一提供行李艙存放行李的交通選擇（東京車站 ¥3,100）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["從成田", "時間", "成人票價", "須知", "確認日期"].map((h) => (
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
            表中的列車資訊取自 keisei.co.jp 與 jreast.co.jp。巴士資訊取自營運業者 limousinebus.co.jp 的路線資訊頁面，相關資料於 {BUS_CHECKED} 為編寫{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>成田與羽田機場利木津巴士票價指南（英文）</Link>時確認，該指南列出所有路線與 2 件行李的規定。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>來回搭 Skyliner 還是成田特快比較便宜？</h2>
          <p className={styles.bodyText}>
            <strong>到上野、日暮里，Skyliner 線上來回 ¥4,500 較便宜；到新宿、澀谷或東京車站，N&apos;EX 東京來回車票 ¥5,200 可直達，不用轉車。</strong>兩者都限持外國護照者購買。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["來回車票", "成人", "兒童", "條件"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ fontWeight: 700, background: "var(--paper)" }}>
                    <td>結論：到上野、日暮里 → Skyliner 線上來回</td>
                    <td>¥4,500</td>
                    <td>¥2,240</td>
                    <td>線上購買，只能在成田機場兩站兌換</td>
                  </tr>
                  <tr>
                    <td>到新宿、澀谷、東京車站 → N&apos;EX 東京來回車票</td>
                    <td>¥5,200</td>
                    <td>¥2,600</td>
                    <td>14 天內去程、回程各一次；指定東京區域內任何 JR 車站</td>
                  </tr>
                  <tr>
                    <td>Skyliner 一般來回（單程 ¥2,580 × 2）</td>
                    <td>¥5,160</td>
                    <td>¥2,580</td>
                    <td>現場購買</td>
                  </tr>
                  <tr>
                    <td>N&apos;EX 一般來回（東京 ／ 新宿、澀谷）</td>
                    <td>¥6,280 ／ ¥6,660</td>
                    <td>—</td>
                    <td>單程票價 × 2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後確認：{RT_CHECKED}。{" "}
            <a href={KEISEI_DISCOUNT_URL} target="_blank" rel="noopener noreferrer">京成 Skyliner 優惠車票</a>、{" "}
            <a href={JR_NEX_TICKETS_URL} target="_blank" rel="noopener noreferrer">JR 東日本 N&apos;EX 車票</a>。
          </p>
          <p className={styles.bodyText}>
            <strong>單程票價以 Skyliner 較便宜：¥2,580，線上購買 ¥2,310；N&apos;EX 到東京車站 ¥3,140。</strong>Skyliner 票價是基本車資 ¥1,280 加 ¥1,300 的 Skyliner 特急券（使用 IC 卡支付時合計為 ¥2,567），兒童 ¥1,290。N&apos;EX 普通車廂到東京 ¥3,140，到品川、澀谷或新宿 ¥3,330，到橫濱 ¥4,480。
          </p>
          <p className={styles.bodyText}>
            購買來回車票時，兩者的價差就會縮小。京成線上來回車票為 ¥4,500（兒童 ¥2,240），僅能在機場的兩個車站兌換。JR 東日本的 N&apos;EX 東京來回車票限持外國護照者購買，¥5,200（兒童 ¥2,600）：去程與回程各一次，有效期限為 14 天；一般來回票價為東京 ¥6,280、新宿或澀谷 ¥6,660、橫濱 ¥8,960。由於持這張車票，可在指定的東京區域內不出驗票閘門轉乘至任何 JR 車站，飯店在西部時，若將搭乘 Skyliner 後從日暮里轉乘的車資一併計算，使用 ¥5,200 的 N&apos;EX 車票前往飯店，總交通費可能更低。於 {CHECKED} 確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>JR Pass</span>
          <h2 className={styles.sectionTitle}>JR Pass 可以搭 N&apos;EX 嗎？</h2>
          <p className={styles.bodyText}>
            <strong>可以。N&apos;EX 是 JR 東日本的特急列車，JAPAN RAIL PASS 可搭 JR 集團所有特急列車；Skyliner 不適用。</strong>JR Pass 官方網站的適用範圍說明頁面列出了例外（NOZOMI 與 MIZUHO、GranClass，以及直通列車的非 JR 區段），成田特快不在其中。JR 東日本表示持周遊券者可在售票處、指定席售票機或線上，無須額外付費即可預約普通車廂的指定席；綠色車廂（Green Car）不含在內。
          </p>
          <p className={styles.bodyText}>
            自 2026 年 10 月 1 日起，透過代理商購買的價格調漲：普通車廂 7 日周遊券在官方網站為 ¥50,000，海外代理商為 ¥53,000。是否划算要看整趟行程，而不只是機場往返市區的這段路程。{" "}
            <Link href="/zh-tw/guides/transport/jr-pass-guide" style={linkStyle}>JR Pass 指南</Link>有計算工具。於 {CHECKED} 在 japanrailpass.net 與 jreast.co.jp 確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>Skyliner 需要事先購票嗎？</h2>
          <p className={styles.bodyText}>
            <strong>搭車前須先取得指定席車票，但不必在出發前就買。</strong>京成的 Skyliner 是全車指定席，指定席車票於乘車日前 1 個月開賣，乘車當天也可在機場車站的 Skyliner 售票櫃檯購買。每小時 3 班，若某一班次的車票售罄，通常只需等下一班車，不必放棄搭 Skyliner。
          </p>
          <p className={styles.bodyText}>
            事先購票的主要優點是票價較低，並能節省排隊時間：線上購票為 ¥2,310，低於櫃檯票價 ¥2,580，使用電子票即可省去在機場車站排隊的時間。N&apos;EX 也一樣：座位 1 個月前開賣，若不想事先選定班次，也可購買同價的座席未指定券。兩者的來回車票都必須在成田機場車站領取。於 {CHECKED} 確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>新宿</span>
          <h2 className={styles.sectionTitle}>到新宿要搭 Skyliner 還是 N&apos;EX？</h2>
          <p className={styles.bodyText}>
            <strong>N&apos;EX：N&apos;EX 可直達新宿，票價為 ¥3,330。</strong>{" "}
            Skyliner 的終點是上野，到新宿要在日暮里轉乘 JR：車票較便宜，但要多搭一班車，還需要自行搬運行李轉乘。澀谷也是同樣道理，N&apos;EX 同樣直達，¥3,330。如果您持外國護照、14 天內將從成田機場搭機離境，請先比較 ¥5,200 的來回車票。於 {CHECKED} 確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>省錢</span>
          <h2 className={styles.sectionTitle}>從成田機場到東京最便宜的方式是什麼？</h2>
          <p className={styles.bodyText}>
            <strong>搭乘列車的話，最便宜的是京成 Access 特急：與 Skyliner 同一條路線，但無須另外購買 ¥1,300 的 Skyliner 特急券，不用轉車 50 分鐘到淺草。</strong>缺點是不保證有座位，也沒有專用行李放置區，尖峰時段帶著大型行李箱搭乘通勤列車，確實不方便。若要保證有座位，最便宜的是線上購買 ¥2,310 的 Skyliner。機場利木津巴士到東京車站 ¥3,100、到新宿 ¥3,600，比兩種列車都貴，但利木津巴士是唯一可將行李放入行李艙的交通選擇；{" "}
            <Link href="/guides/transport/tokyo-airport-limousine-bus" style={linkStyle}>利木津巴士指南（英文）</Link>列出所有路線。列車資料於 {CHECKED} 確認，巴士資料於 {BUS_CHECKED} 確認。
          </p>
          <p className={styles.bodyText}>
            進入市區後，兩種機場車票都不能搭東京 Metro 或都營地鐵。{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={linkStyle}>東京地鐵券指南</Link>比較了 24／48／72 小時券在什麼情況下最划算，{" "}
            <Link href="/guides/attractions/tokyo-3-day-itinerary" style={linkStyle}>東京 3 天行程（英文）</Link>則適用於住宿在東京東部或西部的旅客。市區內該搭地鐵、JR 還是用交通卡，以及每天的交通費，請看
            <Link href="/zh-tw/guides/transport/tokyo-transportation" style={linkStyle}>東京交通攻略</Link>。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <Related
          items={[
            { href: "/guides/transport/narita-airport-taxi-fixed-fare", title: "成田機場計程車：前往東京的固定車資（英文）" },
            { href: "/guides/transport/airport-taxi-vs-limousine-bus-vs-train-tokyo", title: "東京機場計程車、利木津巴士與列車比較（英文）" },
            { href: "/zh-tw/guides/transport/tokyo-airport-transfer", title: "東京機場交通2026：成田機場到東京、羽田機場到東京車資與時間" },
            { href: "/guides/transport/tokyo-airport-limousine-bus", title: "東京機場利木津巴士：成田與羽田票價 2026（英文）" },
            { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 指南 2026：日本旅行值得買嗎" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域比較 2026（英文）" },
            { href: "/guides/attractions/tokyo-3-day-itinerary", title: "東京 3 天行程 2026：預訂項目與建議預訂順序（英文）" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>根據目的地車站選購適合的列車車票</h2>
            <p className={styles.ctaBannerDesc}>
              上野、日暮里或淺草：Skyliner。東京車站、新宿、澀谷或橫濱：N&apos;EX。兩種列車的指定席車票皆須選定搭乘班次，付款前請確認所選日期的取消規定。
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
