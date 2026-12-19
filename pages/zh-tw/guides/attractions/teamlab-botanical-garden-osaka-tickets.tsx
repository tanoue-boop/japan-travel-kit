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
// 7 Dec 2026 (task-jtk-20261207-C01): same change as the English page — question title = H1, price
// and winter-hours tables at the top with a conclusion row, JR Hanwa Line access; teamlab.art re-read
// 7 Dec, figures unchanged.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets";
const TITLE = "teamLab 長居植物園門票多少錢？成人 ¥1,800";
const H1 = TITLE;
const DESC =
  "teamLab 長居植物園門票成人 ¥1,800、6～15 歲 ¥500（現場 +¥200）。冬季 18:00–21:30，2027年2月1～8日休園。";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.teamlab.art/e/botanicalgarden/";

const TEAMLAB_URL = klookFor(teamlabBotanicalGardenOsakaTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "結論：成人門票", advance: "¥1,800（浮動票價）", door: "¥2,000，只賣當天票，可能售罄" },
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
    a: "可以，但只賣當天的門票，而且比較貴：現場購票時，成人票須加付 ¥200，兒童票與身心障礙者優惠票須加付 ¥100。官方頁面也說明現場門票可能售罄，建議將現場購票列為替代方案。",
  },
  {
    q: "可以改日期嗎？",
    a: "在官方網站購買的門票可以，最多改 3 次，最晚須於門票所載入場日當天 21:00 前辦理。其他購票管道有各自的規定，付款前請先確認結帳頁面的條款。",
  },
  {
    q: "可以取消嗎？",
    a: "在官方網站購買的門票可以取消，須在預定入場日當天 21:00 前完成。其他購票管道同樣依各自的規定。",
  },
  {
    q: "票價會隨日期變動嗎？",
    a: "會。teamLab 表示採用浮動票價制度，所以 ¥1,800 是公布的成人票價，不是固定價格。實際入園日期的票價請於結帳頁面確認。",
  },
  {
    q: "哪些日子休園？",
    a: "官網註明休園日期不固定：2026 年 12 月 14 日、2027 年 1 月 18 日，以及 2027 年 2 月 1～8 日整週。沒有固定的每週休園日，請查看官方行事曆，確認預計入園當天是否開放，切勿自行推測。",
  },
];

const venueRows = [
  {
    venue: "teamLab 長居植物園（teamLab Botanical Garden Osaka）",
    where: "大阪市東住吉區 長居植物園",
    indoors: "戶外，位於正常開放的植物園內",
    when: "只在夜間開放：2027 年 1 月 31 日前 18:00–21:30，2027 年 2 月 9 日起 18:30–21:30",
    adult: "¥1,800（浮動票價）",
  },
  {
    venue: "teamLab Planets TOKYO",
    where: "東京 豐洲",
    indoors: "室內，須赤腳參觀，部分展區須涉水",
    when: "白天與傍晚，每 30 分鐘設有一個入場時段",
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
    title: "先確認預計入園日期是否為休園日",
    desc: "這是第一步。官網已列出各休園日期：2026 年 12 月 14 日、2027 年 1 月 18 日與 2027 年 2 月 1～8 日，請確認預計入園當晚是否開放，切勿自行認定當天有開放。",
  },
  {
    title: "確認預計入園期間的開放時間，而非「平時」的時間",
    desc: "這是配合日落時間開放的夜間展覽，開放時間全年會隨期間調整。2026 年 11 月 9 日至 2027 年 1 月 31 日為 18:00–21:30、最後入場 20:30；2027 年 2 月 9～28 日改為 18:30 開放入園。規劃行程時，應以最晚入場時間為準，而非閉園時間。",
  },
  {
    title: "事先購票，不要到現場才買",
    desc: "事先購買的成人票 ¥1,800，現場 ¥2,000；兒童票 ¥500，現場 ¥600。官方頁面也提醒當天門票可能售罄，事先購票就不必擔心這一點。",
  },
  {
    title: "依付款方式與行程選擇購票管道",
    desc: "透過官方售票網站購買的門票，可於入場日 21:00 前改期，最多 3 次，若大阪行程尚未確定，透過官網購票最有彈性。Klook 支援海外發行的信用卡付款，可單獨購買門票，也可選購包含關西機場出發的 JR HARUKA 單程車票之套票。",
  },
  {
    title: "穿著適合夜間戶外活動的衣物，並查看天氣預報",
    desc: "整個展覽都在戶外。teamLab 建議穿著符合當季天候的衣物，FAQ 也說明下雨照常開放；但若發布暴風、大雨或雷雨警報，可能延後開放入園或休園，當天請查看天氣預報。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "teamLab 長居植物園門票多少錢？",
    a: `teamLab 官方頁面標示 16 歲以上成人 ¥1,800、6～15 歲 ¥500，身心障礙者優惠 ¥900，學齡前兒童免費。teamLab 採用浮動票價，價格可能隨日期變動；現場購票時，成人票須加付 ¥200、兒童票須加付 ¥100。查核日期 ${CHECKED_ISO}。`,
  },
  {
    q: "teamLab 長居植物園幾點開放？",
    a: `2026 年 11 月 9 日至 2027 年 1 月 31 日期間，開放日的開放時間為 18:00–21:30，最後入場 20:30（${CHECKED_ISO} 查核官方時間表）。2027 年 2 月 9～28 日改為 18:30 開放入園，閉園時間仍為 21:30。過了最後入場時間就無法入園。`,
  },
  {
    q: "teamLab 長居植物園冬天有開放嗎？",
    a: "有。12 月與 1 月的開放時間皆為 18:00–21:30，2027 年 2 月 9 日起為 18:30–21:30。例外是公布的休園日：2026 年 12 月 14 日、2027 年 1 月 18 日，以及 2027 年 2 月 1～8 日整週。展覽全在戶外，日本氣象廳 1991–2020 年平年值中，大阪 1 月平均每日最低氣溫為 3.0°C，請準備足以在戶外停留 1 小時以上的保暖衣物。",
  },
  {
    q: "下雨天 teamLab 長居植物園有開放嗎？",
    a: `有。teamLab 官方 FAQ 說明下雨照常開放，但可能依現場狀況休園或暫時關閉。若發布暴風警報、大雨警報或雷雨注意報，可能延後開放入園或休園。查核日期 ${CHECKED_ISO}。`,
  },
  {
    q: "teamLab 長居植物園需要事先購票嗎？",
    a: "不一定，現場也販售當日票。不過事先購票可節省成人票 ¥200、兒童票 ¥100，teamLab 官方頁面也提醒現場門票可能售罄。在官方網站購買的門票可在入場日 21:00 前最多改期 3 次，所以提早購票也不太影響行程彈性。",
  },
];

const TRIP_PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "大阪周遊卡",
    ctaLabel: "在 Klook 查看大阪周遊卡 →",
    why: "植物園展覽僅於夜間開放，門票須另外購買，所以需要安排的是入園前的時間。大阪周遊卡可免費進入市內 40 多處設施，並可於效期內無限次搭乘地鐵，包括前往長居的御堂筋線。",
  },
  {
    label: "難波周邊飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    why: "從長居搭乘御堂筋線即可直達難波，若住在難波，21:00 以後回程也可直達，不用轉車；下午也能步行到道頓堀與黑門市場。",
  },
  {
    label: "大阪 Sky Vista 雙層巴士半日遊",
    ctaLabel: "查看大阪巴士行程 →",
    why: "搭乘敞篷雙層巴士的半日行程，在 18:00 開放入園前就會結束，若當晚已安排 18:00 入園，適合排在當天白天。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "入園時須於入口處出示 QR Code，入夜後還要從車站走 10 分鐘到公園；離開飯店 Wi-Fi 範圍前，先設定好行動上網會比較方便。",
  },
];

const tripPrepItems: KlookTripPrepItem[] = teamlabBotanicalTripPrep.map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH[i] ?? {}),
);

const tourPicks = [
  withKlookLocale(osakaPrivateWalkingTour, LOCALE, {
    title: "大阪半日或一日私人徒步導覽",
    desc: "由英語或日語導遊帶您遊覽難波與心齋橋一帶，路線可自行決定的私人行程",
  }),
  withKlookLocale(dotonboriCityCruise, LOCALE, {
    title: "大阪道頓堀觀光遊船",
    desc: "從太左衛門橋碼頭出發、經過固力果跑跑人看板的 20 分鐘遊船，設有沙發式座位，可自帶飲料，也可攜帶寵物",
  }),
  withKlookLocale(shinsekaiNightFoodTour, LOCALE, {
    title: "大阪新世界夜間美食導覽（當地導遊）",
    desc: "17:30–20:30 的 3 小時小團導覽，2～9 人成團，走訪新世界的 5 家店家，品嘗 15 道料理與 3 杯飲料，包括串炸、土手燒、章魚燒、關東煮、雞肉串燒、煎餃與甜點鯛魚燒，全程英語導覽",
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
            預購票價為成人 ¥1,800、6～15 歲兒童 ¥500；2026 年 11 月 9 日至 2027 年 1 月 31 日的營業時間為 18:00–21:30（最後入場 20:30）。最近的車站是大阪地鐵御堂筋線長居站，從 3 號出口步行約 10 分鐘（teamLab，{CHECKED}查核）。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "官方票價", "只在夜間開放", "與 teamLab Planets、teamLab 無界比較"].map((t) => (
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
            <strong>teamLab 長居植物園（teamLab Botanical Garden Osaka）門票事先購買為成人（16 歲以上）¥1,800、6～15 歲 ¥500</strong>，現場購票為 ¥2,000／¥600，現場只賣當天門票且可能售罄。冬季開放時間為 2026 年 11 月 9 日至 2027 年 1 月 31 日 <strong>18:00–21:30（最後入場 20:30）</strong>，2027 年 2 月 9 日起為 18:30–21:30。2026 年 12 月 14 日、2027 年 1 月 18 日與 <strong>2027 年 2 月 1～8 日</strong>休園；teamLab 採浮動票價，入園當天的票價以結帳頁面為準。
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
                  {priceRows.map((row, i) => (
                    <tr key={row.ticket} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
                      <td className={styles.tdProvider}>{row.ticket}</td>
                      <td className={styles.tdPrice}>{row.advance}</td>
                      <td className={styles.tdPrice}>{row.door}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["冬季期間", "營業時間", "最後入場"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hoursRows.map((row, i) => (
                    <tr key={row.period} style={i === 0 ? { fontWeight: 700, background: "var(--paper)" } : undefined}>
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
            最後查核：{CHECKED_ISO}，<a href={OFFICIAL_URL} target="_blank" rel="noopener">{OFFICIAL_URL}</a>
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
              <strong>重點：</strong>建議事先購票，不僅比現場購票便宜，也能避免當天買不到票。開放時間請以官方公布的當日時間為準，請勿直接參考其他日期的開放時間，因為園區配合日落時間開放，每隔幾週就會調整。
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
            成人（16 歲以上）¥1,800、6～15 歲 ¥500、持身心障礙證明者 ¥900、學齡前兒童免費；當天在現場購票則須加付 ¥200 或 ¥100。teamLab 官網註明，所有付費票種皆採浮動定價，實際入園日期的票價請於結帳時確認。完整票價表在本頁最上方。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            票價於 {CHECKED} 查詢自 teamLab 展覽官網，同一頁也說明採用浮動票價制度，因此成人票價可能因日期而異，實際金額以結帳頁面為準。「現場購票」欄是該頁公布的加價（成人 +¥200，兒童與身心障礙者優惠 +¥100），該頁也說明現場只賣當天門票且可能售罄。其他已查核的景點請看{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={{ color: "var(--text)", fontWeight: 600 }}>
              日本景點門票價格表
            </Link>
            。
          </p>
        </section>

        <BookingEsimCard lead="植物園門票買好了？出發前先準備好日本上網方案。" />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>營業時間</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園幾點開放？</h2>
          <p className={styles.bodyText}>
            2026 年 11 月 9 日至 2027 年 1 月 31 日為 18:00–21:30，最後入場 20:30。這是配合日落時間開放的夜間展覽，開放時間依不同期間公告；2027 年 2 月 9～28 日改為 18:30 開放入園。各期間的時間表在本頁最上方。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
            官網註明休園日期不固定，並說明營業時間依季節調整；2027 年 2 月 28 日以後的時間尚未公布，請查看官方行事曆，確認預計入園當天是否開放。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>冬季</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園冬天有開放嗎？</h2>
          <p className={styles.bodyText}>
            有。12 月與 1 月每天晚上 18:00–21:30 開放，公告休園日 2026 年 12 月 14 日與 2027 年 1 月 18 日除外。冬季唯一連續休園的期間為 <strong>2027 年 2 月 1～8 日</strong>，2 月 9 日起改為 18:30 開放入園。展覽全在戶外，請準備足以在大阪冬季夜間戶外停留 1 小時以上的保暖衣物。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TEAMLAB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看冬季可預訂日期 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票</span>
          <h2 className={styles.sectionTitle}>teamLab 長居植物園需要事先購票嗎？</h2>
          <p className={styles.bodyText}>
            不一定，現場也販售當日票。不過事先購票比較便宜，也不用擔心售罄；而且官方網站購買的門票最多可改期 3 次，相較於多數景點，提早購票較不影響行程彈性。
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
            以下介紹兩種值得參考的購票管道。官方售票網站可改期 3 次，也會寄送休園通知信；Klook 支援海外發行的信用卡付款，可單獨購買門票，也可選購包含關西機場出發的 JR HARUKA 單程車票之套票，若計畫在抵達日本當晚入園，值得參考此套票。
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
          <h2 className={styles.sectionTitle}>下雨天 teamLab 長居植物園有開放嗎？</h2>
          <p className={styles.bodyText}>
            有。teamLab 官方 FAQ 說明下雨照常開放，但可能依現場狀況休園或暫時關閉。是否開放取決於氣象警報的發布情況：若發布暴風警報、大雨警報或雷雨注意報，可能延後開放入園，或於當晚休園。
          </p>
          <p className={styles.bodyText}>
            雨天安排行程時，有兩點需要留意。第一，整個展覽都在沒有遮蔽的戶外，即使照常開放，雨夜的參觀體驗也會截然不同；teamLab 僅建議穿著符合當季天候的衣物。第二，透過官方售票網站購票還有一項較少被提及的好處：休園通知會寄到購票時填寫的電子信箱，您在出發前往園區之前，就能得知休園消息。若入園日期已確定，但天氣預報顯示天候不佳，請使用改期功能，而不是到現場再買。
          </p>
          <p className={styles.bodyText} style={noteStyle}>
            雨天規定於 {CHECKED} 取自 teamLab 官方 FAQ。冬季入園時，請留意大阪 18:00 後的戶外氣溫，需在戶外停留約 1 小時：日本氣象廳 1991–2020 年平年值中，1 月平均每日最低氣溫為 3.0°C，月平均氣溫為 6.2°C。
          </p>
        </section>

        <KlookTripPrep
          label="當天其他行程"
          heading="前往長居植物園當天，還要預訂哪些行程？"
          intro="園區 18:00 前不開放，因此可安排入園前的下午行程，以及參觀結束後搭乘御堂筋線的回程交通。以下是適合搭配大阪市區南端 18:00 入園行程的項目。"
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>比較</span>
          <h2 className={styles.sectionTitle}>長居植物園與 teamLab Planets、無界比較</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果只打算參觀其中一個展覽，建議依住宿城市選擇，三個展覽各有特色，無法互相取代。大阪的展覽位於戶外、只在夜間開放，票價不到一半；東京的兩個展覽皆位於室內，白天也開放，由多個展間而非戶外步道構成。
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
            大阪的資料於 {CHECKED}查核；東京兩個展覽的票價，分別以{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-planets-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Planets 攻略
            </Link>
            與{" "}
            <Link href="/zh-tw/guides/attractions/teamlab-borderless-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab 無界攻略
            </Link>
            所載查核日期的票價為準。三個展覽皆依日期定價，因此以上所列均為最低票價。接著要去京都的話，
            <Link href="/zh-tw/guides/attractions/teamlab-kyoto-tickets" style={{ color: "var(--text)", fontWeight: 600 }}>
              teamLab Biovortex 京都門票攻略
            </Link>
            介紹距京都站步行 7 分鐘、9:00–21:00 開放的室內美術館。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>怎麼去 teamLab 長居植物園？</h2>
          <p className={styles.bodyText}>
            搭御堂筋線到長居站（M26），從 3 號出口步行約 10 分鐘，以上步行時間為 Osaka Metro 官網公布的資訊；teamLab 官網另列出 JR 阪和線長居站步行 12 分鐘（{CHECKED_ISO} 查核）。JR 阪和線在{" "}
            <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR關西地區鐵路周遊券</Link>
            的範圍內，從關西機場搭 HARUKA 到天王寺的那天，可以在周遊券有效期間順路過來。展覽位於大阪市區南端的長居公園內，地址為東住吉區長居公園 1-23，展出地點為長居植物園。
          </p>
          <p className={styles.bodyText}>
            搭乘御堂筋線往返，夜間行程也很方便：難波、心齋橋、梅田都在這條線上，去程與回程皆可直達，不用轉車，夜間回程也很方便。
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            說明路線與 IC 卡票價，
            <Link href="/guides/attractions/where-to-stay-in-osaka" hrefLang="en" style={linkStyle}>
              大阪住宿攻略（英文）
            </Link>
            說明為何值得多花一些住宿費，選擇御堂筋線沿線的飯店。若下午先安排難波一帶的行程，
            <Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={linkStyle}>
              道頓堀遊船
            </Link>
            自 11:00 起每 30 分鐘從太左衛門橋碼頭出發，航程 20 分鐘。如果當天從關西機場抵達，
            <Link href="/zh-tw/guides/transport/osaka-airport-transfer" style={linkStyle}>
              大阪機場交通攻略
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
          heading="入園前的下午行程與參觀後的夜間行程"
          intro="若預約 18:00 入場，整個下午都可以在大阪安排其他行程；選較晚的時段，結束後也會想吃點東西。以下三項行程皆可使用購買門票時的同一個 Klook 帳號預訂。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab 福岡門票 2026：票價、時間與購票（英文）" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪必去景點（2026）：哪些景點適合使用大阪周遊卡（英文）" },
            { href: "/guides/attractions/osaka-2-day-itinerary", title: "大阪兩日遊（2026）：每日行程與須預訂的項目（英文）" },
            { href: "/zh-tw/guides/attractions/osaka-attractions-pass", title: "大阪周遊卡 2026：價格、免費景點與是否划算" },
            { href: "/guides/attractions/where-to-stay-in-osaka", title: "大阪住宿 2026：難波、梅田、環球影城區域比較（英文）" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地鐵、電車與 IC 卡（英文）" },
            { href: "/zh-tw/guides/attractions/japan-attraction-ticket-prices", title: "日本景點門票價格 2026：官方票價與購票規則" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>提前購票，避免當天門票售罄</h2>
            <p className={styles.ctaBannerDesc}>
              事先購買的成人票 ¥1,800，現場 ¥2,000，teamLab 官方頁面也提醒當天門票可能售罄。Klook 支援海外發行的信用卡付款，可單獨購買門票，也可選購包含關西機場出發的 JR HARUKA 單程車票之套票。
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
