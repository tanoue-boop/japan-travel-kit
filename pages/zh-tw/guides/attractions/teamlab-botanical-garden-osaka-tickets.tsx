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
import KlookLink from "../../../../components/KlookLink";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  dotonboriCityCruise,
  osakaAmazingPass,
  osakaPrivateWalkingTour,
  shinsekaiNightFoodTour,
  teamlabBotanicalGardenOsakaTicket,
  teamlabBotanicalTripPrep,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese edition of /guides/attractions/teamlab-botanical-garden-osaka-tickets, added
// 2026-12-01 (task jtk-20261201-TR01). Mirrors the English page section by section: lead answer,
// quick answer, price, hours, winter, booking rules, rain, trip prep, Osaka vs the two Tokyo
// venues, access, steps, FAQ (5), tour picks, related guides and the closing banner. Every figure,
// date and source is the English page's (teamlab.art exhibition page and FAQ, metronine.osaka, JMA
// normals, read 29 Nov 2026); nothing first-hand. Title term: teamLab 長居植物園 — the name Taiwan
// and Hong Kong guides (bring-you.info, funliday) put in their titles; osaka-info.jp/zh-hant and
// gltjp.com write 大阪長居植物園 teamLab Botanical Garden OSAKA. Borderless is teamLab 無界 as on the
// other zh-tw teamLab pages.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets";
const TITLE = "teamLab 長居植物園門票 ¥1,800：冬季營業時間";
const H1 = "teamLab 長居植物園（大阪）門票 ¥1,800，冬季營業時間 18:00–21:30（2026）";
const DESC =
  "teamLab 長居植物園門票成人 ¥1,800、6～15 歲 ¥500。2027 年 1 月 31 日前 18:00–21:30，2 月 1～8 日休園。";

const CHECKED_ISO = "2026-11-29";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/botanicalgarden/";

const TEAMLAB_URL = klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "成人（16 歲以上）", advance: "¥1,800", door: "¥2,000（+¥200）" },
  { ticket: "6～15 歲", advance: "¥500", door: "¥600（+¥100）" },
  { ticket: "身心障礙者優惠", advance: "¥900", door: "¥1,000（+¥100）" },
  { ticket: "學齡前兒童", advance: "免費", door: "免費" },
];

const hoursRows = [
  { period: "2026 年 11 月 9 日至 2027 年 1 月 31 日（目前）", open: "18:00–21:30", last: "20:30" },
  { period: "2026 年 12 月 14 日、2027 年 1 月 18 日", open: "休園", last: "—" },
  { period: "2027 年 2 月 1～8 日", open: "休園", last: "—" },
  { period: "2027 年 2 月 9～28 日", open: "18:30–21:30", last: "20:30" },
];

const bookingRows = [
  {
    q: "現場可以買票嗎？",
    a: "可以，但只賣當天的門票，而且比較貴：現場購票成人加 ¥200，兒童與身心障礙者優惠票加 ¥100。官方頁面也說明現場門票可能售罄，請把現場購票當作備案。",
  },
  {
    q: "可以改日期嗎？",
    a: "在官方網站購買的門票可以，最多改 3 次，期限是門票上記載的入場日當天 21:00。其他購票管道有各自的規定，付款前請先確認結帳頁面的條款。",
  },
  {
    q: "可以取消嗎？",
    a: "在官方網站購買的門票可以取消，須在預定入場日當天 21:00 前完成。其他購票管道同樣依各自的規定。",
  },
  {
    q: "票價會隨日期變動嗎？",
    a: "會。teamLab 表示採用浮動票價制度，所以 ¥1,800 是公布的成人票價，不是固定價格。造訪當天的票價請在結帳頁面確認。",
  },
  {
    q: "哪些日子休園？",
    a: "官方頁面標示休園日為不定期：2026 年 12 月 14 日、2027 年 1 月 18 日，以及 2027 年 2 月 1～8 日整週。沒有固定的每週休園日，請在官方行事曆確認造訪當天，不要自行推測。",
  },
];

const venueRows = [
  {
    venue: "teamLab 長居植物園（teamLab Botanical Garden Osaka）",
    where: "大阪市東住吉區 長居植物園",
    indoors: "戶外，位於仍在營運的植物園內",
    when: "只在夜間開放：2027 年 1 月 31 日前 18:00–21:30，2027 年 2 月 9 日起 18:30–21:30",
    adult: "¥1,800（浮動票價）",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "東京 豐洲",
    indoors: "室內，需赤腳並有涉水區",
    when: "白天與傍晚，每 30 分鐘一個入場時段",
    adult: "¥3,800 起",
  },
  {
    venue: "teamLab 無界",
    where: "東京 麻布台之丘",
    indoors: "室內，由多個房間組成的迷宮",
    when: "白天與傍晚，指定時段入場或 Flexible Pass",
    adult: "¥3,400 起",
  },
];

const steps = [
  {
    title: "先確認造訪日期是不是休園日",
    desc: "這是第一步。官方頁面逐一公布休園日：2026 年 12 月 14 日、2027 年 1 月 18 日與 2027 年 2 月 1～8 日，請確認您要去的那天晚上，不要假設當天有開。",
  },
  {
    title: "查看造訪期間的營業時間，而不是「平常」的時間",
    desc: "這是配合日落開門的夜間設施，營業時間一年中會變動。2026 年 11 月 9 日至 2027 年 1 月 31 日為 18:00–21:30、最後入場 20:30；2027 年 2 月 9～28 日改為 18:30 開門。要掌握的是最後入場時間，不是閉園時間。",
  },
  {
    title: "事先購票，不要到現場才買",
    desc: "事先購買的成人票 ¥1,800，現場 ¥2,000；兒童票 ¥500，現場 ¥600。官方頁面也提醒當天門票可能售罄，事先購票就不必擔心這一點。",
  },
  {
    title: "依付款方式與行程選擇購票管道",
    desc: "官方售票網站可在入場日 21:00 前最多改期 3 次，大阪行程還沒定下來的話最有彈性。Klook 可以用外國發行的信用卡付款，有單買門票，也有搭配關西機場出發的 JR HARUKA 單程車票的套票。",
  },
  {
    title: "穿適合夜間公園的服裝，並查看天氣預報",
    desc: "整個展覽都在戶外。teamLab 建議穿著配合季節與天氣的服裝，FAQ 也說明下雨照常開放；但若發布暴風、大雨或雷雨警報，可能延後開門或休園，當天請查看天氣預報。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "teamLab 長居植物園門票多少錢？",
    a: `teamLab 官方頁面標示 16 歲以上成人 ¥1,800、6～15 歲 ¥500，身心障礙者優惠 ¥900，學齡前兒童免費。teamLab 採用浮動票價，價格可能隨日期變動；在現場購票成人貴 ¥200、兒童貴 ¥100。查核日期 ${CHECKED_ISO}。`,
  },
  {
    q: "teamLab 長居植物園的營業時間是幾點？",
    a: `2026 年 11 月 9 日至 2027 年 1 月 31 日的營業日為 18:00–21:30，最後入場 20:30（${CHECKED_ISO} 查核官方時間表）。2027 年 2 月 9～28 日改為 18:30 開門，同樣 21:30 閉園。過了最後入場時間就無法入園。`,
  },
  {
    q: "teamLab 長居植物園冬天有開嗎？",
    a: "有。12 月與 1 月都是 18:00–21:30，2027 年 2 月 9 日起為 18:30–21:30。例外是公布的休園日：2026 年 12 月 14 日、2027 年 1 月 18 日，以及 2027 年 2 月 1～8 日整週。展覽全在戶外，日本氣象廳 1991–2020 年平年值中，大阪 1 月的日最低氣溫平均為 3.0°C，請準備可在戶外待 1 小時以上的服裝。",
  },
  {
    q: "teamLab 長居植物園下雨有開嗎？",
    a: `有。teamLab 官方 FAQ 說明下雨照常開放，但可能依現場狀況休園或暫時關閉。若發布暴風警報、大雨警報或雷雨注意報，可能延後開門或休園。查核日期 ${CHECKED_ISO}。`,
  },
  {
    q: "teamLab 長居植物園需要事先購票嗎？",
    a: "不一定，現場有賣當天門票。不過事先購票成人便宜 ¥200、兒童便宜 ¥100，teamLab 官方頁面也提醒現場門票可能售罄。在官方網站購買的門票可在入場日 21:00 前最多改期 3 次，所以提早購票也不太影響行程彈性。",
  },
];

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "大阪周遊卡",
    ctaLabel: "在 Klook 查看大阪周遊卡 →",
    why: "庭園是夜間設施，門票也要另外買，所以需要安排的是入園前的時間。大阪周遊卡可免費進入市內 40 多處設施，並無限搭乘其間的地鐵，包括前往長居的御堂筋線。",
  },
  {
    label: "難波周邊飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    why: "長居在御堂筋線上直達難波，住難波的話 21:00 以後回程也只要一班車、不用轉車；下午也能步行到道頓堀與黑門市場。",
  },
  {
    label: "大阪 Sky Vista 雙層巴士半日遊",
    ctaLabel: "查看大阪巴士行程 →",
    why: "搭乘敞篷雙層巴士的半日行程，在 18:00 開門前就會結束，適合晚上已排定 18:00 入場那天的白天。",
  },
  {
    label: "Klook 日本 eSIM 網卡",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "入園時要在入口出示 QR Code，入夜後還要從車站走 10 分鐘到公園；離開飯店 Wi-Fi 前先準備好行動數據會比較方便。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = teamlabBotanicalTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(osakaPrivateWalkingTour, LOCALE, {
    title: "大阪私人半日或一日徒步導覽",
    desc: "由英語或日語導遊帶您走難波與心齋橋一帶，路線由您決定的私人行程",
  }),
  withKlookLocale(dotonboriCityCruise, LOCALE, {
    title: "大阪道頓堀城市遊船",
    desc: "從太左衛門橋碼頭出發、經過固力果看板的 20 分鐘遊船，設有沙發式座位，可自帶飲料，也可攜帶寵物",
  }),
  withKlookLocale(shinsekaiNightFoodTour, LOCALE, {
    title: "大阪新世界夜間美食導覽（當地導遊）",
    desc: "17:30–20:30、2～9 人成團的 3 小時小團行程，走訪新世界 5 家店，品嘗 15 道料理與 3 杯飲料，包括串炸、土手燒、章魚燒、關東煮、烤雞串、煎餃與甜點鯛魚燒，以英語導覽",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "teamLab 長居植物園門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTeamlabBotanicalGardenOsakaPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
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
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            事先購票成人 ¥1,800、6～15 歲 ¥500；2026 年 11 月 9 日至 2027 年 1 月 31 日的營業時間為 18:00–21:30（最後入場 20:30）。最近的車站是大阪地鐵御堂筋線長居站，從 3 號出口步行約 10 分鐘（teamLab，{CHECKED} 查核）。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "官方票價，已查核", "只在夜間開放", "與 Planets、無界比較"].map((t) => (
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
            <strong>teamLab 長居植物園（teamLab Botanical Garden Osaka）</strong>在 2026 年 11 月 9 日至 2027 年 1 月 31 日的冬季夜晚營業 <strong>18:00–21:30（最後入場 20:30）</strong>，成人門票 <strong>¥1,800</strong>（6～15 歲 <strong>¥500</strong>；浮動票價，現場購票加 ¥200／¥100）。2027 年 2 月 9 日起改為 18:30 開門，2026 年 12 月 14 日、2027 年 1 月 18 日與 <strong>2027 年 2 月 1～8 日</strong>休園。以上數字取自 teamLab 官方頁面，{CHECKED_ISO} 查核。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 購買 teamLab 長居植物園門票 →
            </KlookLink>
          </div>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人／兒童</p>
                <p className={styles.verdictStatValue}>¥1,800 / ¥500</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>營業時間（至 2027 年 1 月 31 日）</p>
                <p className={styles.verdictStatValue}>18:00–21:30，最後入場 20:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>長居站（M26）步行 10 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>現場購票</p>
                <p className={styles.verdictStatValue}>成人 +¥200，可能售罄</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>請事先購票，比現場便宜，現場門票也可能售罄。營業時間請以造訪日期公布的時間為準，不要沿用其他地方看到的時間，因為這裡配合日落開門，每隔幾週就會調整。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看 teamLab 長居植物園門票 →
              </KlookLink>
            </div>
          </div>
        </div>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園門票多少錢？</h2>
          <p className={styles.bodyText}>
            成人（16 歲以上）¥1,800、6～15 歲 ¥500、持身心障礙者手冊 ¥900、學齡前兒童免費；當天在現場購票則加 ¥200 或 ¥100。teamLab 將所有付費票種都標示為浮動票價，造訪當天的票價請在結帳時確認。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種", "事先購票", "現場購票"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row) => (
                    <tr key={row.ticket}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.advance}</td>
                      <td className={styles.tdPrice}>{row.door}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核：{CHECKED_ISO}，<a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab 長居植物園官方頁面（teamlab.art）</a>。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            票價於 {CHECKED} 取自 teamLab 的展覽官方頁面，同一頁也說明採用浮動票價制度，因此成人票價可能依日期不同，實際金額以結帳頁面為準。「現場購票」欄是該頁公布的加價（成人 +¥200，兒童與身心障礙者優惠 +¥100），該頁也說明現場只賣當天門票且可能售罄。其他已查核的景點請看{" "}
            <Link href="/guides/attractions/japan-attraction-ticket-prices" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景點門票價格表（英文）
            </Link>
            。
          </p>
        </section>

        <BookingEsimCard lead="庭園門票買好了？抵達日本前先準備好行動數據。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>營業時間</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園的營業時間是幾點？</h2>
          <p className={styles.bodyText}>
            2026 年 11 月 9 日至 2027 年 1 月 31 日為 18:00–21:30，最後入場 20:30。這是配合日落開門的夜間設施，營業時間按期間公布；2027 年 2 月 9～28 日改為 18:30 開門。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["期間", "營業時間", "最後入場"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row) => (
                    <tr key={row.period}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.period}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.open}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            最後查核：{CHECKED_ISO}，<a href={OFFICIAL_URL} target="_blank" rel="noopener">teamLab 長居植物園官方頁面（teamlab.art）</a>。官方頁面標示休園日為不定期，並說明營業時間依季節調整；2027 年 2 月 28 日以後的時間尚未公布，請在行事曆確認造訪當天。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園冬天有開嗎？</h2>
          <p className={styles.bodyText}>
            有。12 月與 1 月除了公布的休園日 2026 年 12 月 14 日與 2027 年 1 月 18 日，每天晚上 18:00–21:30 營業。冬季唯一的休園期間是 <strong>2027 年 2 月 1～8 日</strong>，2 月 9 日起改為 18:30 開門。展覽全在戶外，請準備可在大阪冬夜待上 1 小時以上的服裝。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看冬季日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園需要事先購票嗎？</h2>
          <p className={styles.bodyText}>
            不一定，現場有賣當天門票。不過事先購票比較便宜，也不用擔心售罄；而且官方網站購買的門票最多可改期 3 次，比起多數景點，提早購票對行程彈性的影響更小。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["問題", `teamLab 官方說明（${CHECKED} 查核）`].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookingRows.map((row) => (
                    <tr key={row.q}>
                      <td className={styles.tdProvider}>{row.q}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.a}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1.25rem" }}>
            值得了解的購票管道有兩個。官方售票網站可改期 3 次，也會寄送休園通知信；Klook 可以用外國發行的信用卡付款，有單買門票，也有搭配關西機場出發的 JR HARUKA 單程車票的套票，抵達日本當天晚上就要去的話值得看看。
          </p>
          <div className={styles.pickCtaRow}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看門票 →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看大阪周遊卡 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>天氣</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園下雨有開嗎？</h2>
          <p className={styles.bodyText}>
            有。teamLab 官方 FAQ 說明下雨照常開放，但可能依現場狀況休園或暫時關閉。關鍵是警報：若發布暴風警報、大雨警報或雷雨注意報，可能延後開門，或當晚休園。
          </p>
          <p className={styles.bodyText}>
            實際上要注意兩點。第一，整個展覽都在沒有遮蔽的戶外，即使照常開放，下雨的夜晚參觀體驗也完全不同；teamLab 只建議穿著配合季節與天氣的服裝。第二，在官方售票網站購票有個少有人提到的好處：休園通知會寄到購票時填寫的電子信箱，您在橫越市區出發前就會知道。日期已固定但天氣預報不佳時，請使用改期功能，而不是到現場再買。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            雨天規定於 {CHECKED} 取自 teamLab 官方 FAQ。冬季造訪請留意 18:00 後在大阪戶外待 1 小時的溫度：日本氣象廳 1991–2020 年平年值中，1 月的日最低氣溫平均為 3.0°C，月平均氣溫為 6.2°C。
          </p>
        </section>

        <KlookTripPrep
          label="當天其他行程"
          heading="去長居那天還要訂什麼？"
          intro="這裡 18:00 前不開門，所以要安排的是入園前的下午，以及結束後搭御堂筋線回去的交通。以下是配合市區南端 18:00 入場的項目。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>長居植物園與 teamLab Planets、無界比較</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果只選一間，請依住宿的城市決定，三者並不是可以互相替代的體驗。大阪這間在戶外、只在夜間開放，票價不到一半；東京兩間在室內、白天也開放，以房間而不是步道構成。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["場館", "地點", "室內或戶外", "開放時間", "成人票價"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {venueRows.map((row) => (
                    <tr key={row.venue}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.venue}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.where}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.indoors}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.when}</td>
                      <td className={styles.tdPrice} style={{ fontSize: "0.88rem" }}>{row.adult}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={noteStyle}>
            大阪的資料於 {CHECKED} 查核；東京兩間的票價是{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Planets 攻略
            </Link>
            與{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 無界攻略
            </Link>
            各自查核日期的數字。三間都依日期定價，所以各數字都是最低價。接著要去京都的話，
            <Link href="/guides/attractions/teamlab-kyoto-tickets" hrefLang="en" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Biovortex 京都門票攻略（英文）
            </Link>
            介紹距京都站步行 7 分鐘、9:00–21:00 開放的室內美術館。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎麼去 teamLab 長居植物園？</h2>
          <p className={styles.bodyText}>
            搭御堂筋線到長居站（M26），從 3 號出口步行約 10 分鐘，這是大阪地鐵官方公布的步行時間。展覽位於市區南端東住吉區長居公園 1-23、長居公園內的長居植物園。
          </p>
          <p className={styles.bodyText}>
            御堂筋線讓這趟夜間行程很輕鬆：難波、心齋橋、梅田都在這條線上，去程與回程都是一班車、不用轉車，夜間回程也很方便。
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            說明路線與 IC 卡票價，
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿攻略（英文）
            </Link>
            說明為什麼值得多花一點住在御堂筋線沿線。下午先在難波的話，20 分鐘的
            <Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              道頓堀遊船
            </Link>
            從 11:00 起每 30 分鐘由太左衛門橋碼頭出發。如果當天從關西機場抵達，
            <Link href="/guides/transport/osaka-airport-transfer" hrefLang="en" style={linkStyle}>
              大阪機場交通攻略（英文）
            </Link>
            比較了 HARUKA 與 Rapi:t；Klook 也有這張門票搭配 HARUKA 單程車票的套票，適合抵達當天使用。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>購票步驟</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園怎麼購票？</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.5rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 teamLab 長居植物園門票 →
            </KlookLink>
          </div>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="入園前的下午與結束後的晚上"
          intro="18:00 入場的話，前面還有一整個大阪的下午；選較晚的時段，結束後也會想吃點東西。以下三項都能用購買門票的同一個 Klook 帳號預訂。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福岡門票 2026：票價、時間與購票（英文）" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景點（2026）：周遊卡划算與不划算的地方（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪兩天行程（2026）：逐日安排與要訂的項目（英文）" },
            { href: "/zh-tw/guides/attractions/osaka-attractions-pass", title: "大阪周遊卡 2026：價格、1 日／2 日行程與是否划算" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿 2026：難波、梅田、環球影城區域比較（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地鐵、電車與 IC 卡（英文）" },
            { href: "/guides/attractions/japan-attraction-ticket-prices", title: "日本景點門票價格 2026：官方票價與購票規則（英文）" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>趁現場門票售罄前先購票</h2>
            <p className={styles.ctaBannerDesc}>
              事先購買的成人票 ¥1,800，現場 ¥2,000，teamLab 官方頁面也提醒當天門票可能售罄。Klook 可以用外國發行的信用卡付款，有單買門票，也有搭配關西機場出發的 JR HARUKA 單程車票的套票。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 teamLab 長居植物園門票 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
