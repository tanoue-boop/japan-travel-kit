// Traditional Chinese edition of /guides/attractions/teamlab-tokyo-tickets. It answers one
// question, which of Tokyo's two teamLab museums to book. Since 28 Nov 2026 (task
// jtk-20261128-R01) it mirrors the English page's order: a three-sentence answer with both
// price floors, the visit length and the booking rule; one comparison table with the verdict in
// row one (where, station, price, time, what to wear, when booking opens, tickets on the day);
// the two Klook buttons and a same-day block (Tokyo day tour, Subway Ticket, Klook eSIM) under
// it; question H2s — how much, on the day, both in one day — and the same five FAQ questions.
// Official figures were re-read on 28 Nov 2026.
//
// 3 Dec 2026 (task jtk-20261203-R05): 22.2 average position on 118 impressions in 28 days, with
// "teamlab 門票", "東京teamlab門票", "teamlab planets 門票" and "klook teamlab" landing here. Title
// and H1 now lead with "東京 teamLab 門票" and name Borderless in Latin letters as well as 無界;
// the opening gives the Planets calendar range (¥3,600–¥5,800 for Dec 2026–Jan 2027, re-read on
// 3 Dec from teamlabplanets.dmm.com, the same figure as the English Planets page) and the
// Borderless floor; the H2s are the four questions (Planets price, which one, Klook, on the day).
// Date-by-date Planets prices stay on /zh-tw/…/teamlab-planets-tickets; this page is the
// comparison and the choice.
//
// 6 Dec 2026 (task jtk-20261206-R01): realigned with the English page to end the overlap with the
// Planets page — title/H1 "Planets vs Borderless 選哪個", the four question H2s (which is better /
// how much in Tokyo / both in one day / do they sell out), a "門票攻略" table row linking each
// single-museum page, and the Planets-only date bands, disability tier and the Klook H2 removed
// (the Klook notes stay as an FAQ). Prices re-read on 6 Dec 2026.
import Head from "next/head";
import Link from "next/link";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import NextBookingBlock from "../../../../components/NextBookingBlock";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import { fujiDayTour, klookEsim, tokyoSightseeingBusTour, tokyoSubwayTicket, type KlookTour } from "../../../../lib/klook-links";
import { zhTeamlabBorderless, zhTeamlabPlanets } from "../../../../lib/klook-links-zh-tw";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import KlookAddOnLine from "../../../../components/KlookAddOnLine";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { teamlabSameDayCards } from "../../../../lib/teamlab-same-day-cards";

// Same-day cards under the comparison table (task-jtk-20261115-P01, moved 20 Nov 2026).
const SAME_DAY = teamlabSameDayCards("tokyo", "zh-tw");

const ROUTE = "/zh-tw/guides/attractions/teamlab-tokyo-tickets";
const LOCALE = "zh-tw" as const;

const P = PRICES.teamlabPlanets;
const B = PRICES.teamlabBorderless;
const BORDERLESS_ADULT = priceLabel(B.adult, LOCALE);
const CHILD = priceLabel(P.child, LOCALE);
const CHECKED_ISO = "2026-12-06";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const SOURCE_NOTE = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
/** Planets adult prices on the official store's calendar, 6 Dec 2026–31 Jan 2027 (read 6 Dec 2026). */
const PLANETS_RANGE = "¥3,600～¥5,800";
const PLANETS_PAGE = "/zh-tw/guides/attractions/teamlab-planets-tickets";
const BORDERLESS_PAGE = "/zh-tw/guides/attractions/teamlab-borderless-tickets";

// 35 characters for the title and 79 for the description, the zh-tw limits in check-i18n.
const TITLE = "東京teamLab門票：Planets vs Borderless比較";
const H1_A = "東京 teamLab 門票 2026：";
const H1_B = "Planets vs Borderless 該訂哪一館";
const DESC =
  "東京teamLab門票：Planets（豐洲）成人¥3,600～¥5,800，Borderless¥3,400起。想涉水選Planets，想整天漫遊選無界。";

// 第一列是結論。最後一列把各館的細節交給各自的門票攻略。
const compareRows = [
  { factor: "結論：適合誰", planets: "想赤腳走進水中體驗的人（帶小孩選這間）", borderless: "想穿著鞋、沒有固定路線、館內不限時整天漫遊的人" },
  { factor: "地點", planets: "豐洲（江東區）", borderless: "麻布台之丘（港區）" },
  { factor: "最近車站", planets: "新豐洲站（百合海鷗線）1A 出口步行 3 分鐘", borderless: "神谷町站（日比谷線）5 號出口步行 2 分鐘" },
  { factor: "成人（18 歲以上）", planets: `${PLANETS_RANGE}（2026 年 12 月～2027 年 1 月，依日期與時段）`, borderless: `${BORDERLESS_ADULT}，熱門日期與時段較貴` },
  { factor: "13～17 歲／4～12 歲", planets: `¥2,800／${CHILD}；3 歲以下免費`, borderless: `¥2,800／${CHILD}；3 歲以下免費` },
  { factor: "參觀時間", planets: "官方未公布；建議預留 1.5～2 小時", borderless: "約 1.5～2 小時（官方 FAQ），館內不限時" },
  { factor: "穿著", planets: "赤腳，水深可達成人膝蓋；可免費借短褲", borderless: "穿鞋參觀，沒有水" },
  { factor: "是否需要預約", planets: "需要：只在網路販售指定時段門票", borderless: "指定時段需要：約在參觀日兩個月前的 1 日開賣" },
  { factor: "當天購票", planets: "現場不售票", borderless: "未售完時可上網購買，現場購票加 ¥200" },
  { factor: "營業時間", planets: "08:00–22:00（12/31–1/2 為 08:00–20:30）", borderless: "08:30–21:00，部分日期不同" },
  { factor: "開放期間", planets: "開放至 2027 年底", borderless: "常設" },
];

const costRows = [
  { who: "成人（18 歲以上）", planets: PLANETS_RANGE, borderless: BORDERLESS_ADULT, both: "¥7,000 起（兩館最低價相加）" },
  { who: "13～17 歲", planets: "¥2,800", borderless: "¥2,800", both: "¥5,600" },
  { who: "4～12 歲", planets: CHILD, borderless: CHILD, both: "¥3,000" },
  { who: "3 歲以下", planets: "免費", borderless: "免費", both: "免費" },
  { who: "現場購票", planets: "不售票", borderless: "成人加 ¥200", both: "—" },
];

const faqItems: FaqItem[] = [
  {
    q: "teamLab Planets vs Borderless，哪個比較好？",
    a: "沒有哪一間絕對比較好。teamLab Planets 要赤腳走過深及成人膝蓋的水，適合帶小孩同行；teamLab Borderless（無界）沒有地圖、沒有固定路線、館內也不限時，可以穿著鞋整天漫遊作品。",
  },
  {
    q: "東京 teamLab 門票多少錢？",
    a: `Planets 成人票依日期與入場時段為 ${PLANETS_RANGE}（官方售票網站，2026 年 12 月～2027 年 1 月），Borderless（無界）成人 ${BORDERLESS_ADULT}、熱門日期較貴（${CHECKED} 查閱）。13～17 歲 ¥2,800，4～12 歲兩座都是 ${CHILD}，3 歲以下免費；兩座都去成人 ¥7,000 起。`,
  },
  {
    q: "一天可以兩座 teamLab 都去嗎？",
    a: "可以，因為兩張門票各自指定日期與入場時間。不過兩座分別在豐洲與麻布台之丘，teamLab 官方表示無界參觀約需 1.5～2 小時。兩個入場時段之間，請至少預留這段參觀時間加上交通時間，或分成兩個半天。",
  },
  {
    q: "teamLab 門票會售完嗎？",
    a: "會。2026 年 12 月 6 日，Planets 官方售票網站把 12 月 7 日到 1 月 4 日的每一天都標示為剩餘不多；teamLab 也提醒約在兩個月前的 1 日開賣的無界門票可能售完。Planets 現場不售票，售完的時段到現場也買不到。",
  },
  {
    q: "在 Klook 買 teamLab 門票要注意什麼？",
    a: "先確認買的是哪一館：Planets（豐洲）與 Borderless（麻布台之丘）是兩張不同的門票，各自指定日期與入場時段。teamLab 把 Klook 列為無界的官方販售管道，Planets 官方售票網站也列出 Klook 為販售通路，入場內容相同；但改期與取消依 Klook 各方案的條款，付款前請在方案頁確認。兩館成人票都依日期浮動，請比較同一天、同一時段的價格。",
  },
];

// 比較表正下方：東京一日遊・東京地鐵通票・Klook eSIM。
const sameDayBookings: KlookTour[] = [
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "東京觀光巴士一日遊",
    desc: "附導覽的東京市區環遊行程，走訪皇居庭園、淺草與東京晴空塔，提供多語語音導覽",
  }),
  withKlookLocale(tokyoSubwayTicket, LOCALE, {
    title: "東京地鐵通票（24／48／72 小時）",
    desc: "東京地下鐵與都營地下鐵全線無限搭乘，抵達後領取，無須排隊購票",
  }),
  { title: "Klook 日本 eSIM 網卡", desc: "兩座美術館入口都要出示手機電子票，出發前先準備好網路", url: klookFor(klookEsim.url, LOCALE) },
];
const fujiTour = withKlookLocale(fujiDayTour, LOCALE, {
  title: "東京出發富士山一日遊",
  desc: "全天巴士行程，前往富士山五合目、河口湖與忍野八海，當天晚上回到東京",
});

const trail: Crumb[] = [
  { href: "/zh-tw/guides/attractions", label: "日本景點門票" },
  { label: "東京 teamLab 門票" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTeamLabTokyoPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({
              route: ROUTE,
              headline: TITLE,
              description: DESC,
              updated,
              inLanguage: JSONLD_LANG[LOCALE],
            }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>更新於 {updatedLabel}</p>
          <h1 className={styles.heroTitle}>
            {H1_A} <br />{H1_B}
          </h1>
          <p className={styles.heroSubtitle}>
            東京有兩座 teamLab 美術館：豐洲的 Planets 與麻布台之丘的 Borderless（無界），門票需分別購買。這裡整理兩座的票價、差別與預約方式。
          </p>
          <div className={styles.heroBadges}>
            {[`更新於 ${updatedLabel}`, "官方票價", "並排比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <p className={styles.verdictText}>
              東京兩座常設 <strong>teamLab</strong> 的成人票，豐洲的 <strong>teamLab Planets 為 {PLANETS_RANGE}</strong>（2026 年 12 月～2027 年 1 月，依日期與時段），麻布台之丘的{" "}
              <strong>teamLab Borderless（無界）{BORDERLESS_ADULT}</strong>，各需約 1.5～2 小時（{CHECKED} 查閱官網）。想赤腳涉水選 <strong>Planets</strong>，想穿著鞋、不限時整天漫遊選 <strong>Borderless</strong>。
            </p>
            <p className={styles.bodyText} style={{ marginTop: "0.75rem", marginBottom: 0 }}>
              兩座都在網路販售指定時段門票，只有無界現場也賣（加 ¥200）。單一館的各日期票價與預約步驟請看{" "}
              <Link href={PLANETS_PAGE}>teamLab Planets 門票</Link>與{" "}
              <Link href={BORDERLESS_PAGE}>teamLab Borderless 門票</Link>攻略。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={zhTeamlabPlanets.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看 teamLab Planets 門票 →
              </KlookLink>
              <KlookLink href={zhTeamlabBorderless.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                查看 teamLab 無界門票 →
              </KlookLink>
            </div>
            {/* A32 (27 Nov 2026): one line of 5% / 20% under the 2% ticket buttons. */}
            <KlookAddOnLine
              lead="同一天一起訂："
              items={[
                { label: "東京地鐵通票（24／48／72 小時）", url: klookFor(tokyoSubwayTicket.url, "zh-tw") },
                { label: "Klook 日本 eSIM 網卡", url: klookFor(klookEsim.url, "zh-tw") },
              ]}
            />
            {/* A34 (27 Nov 2026): the next booking of the same trip (high-EPC guides) — lib/next-booking.ts. */}
            <NextBookingBlock region="tokyo" locale="zh-tw" />
          </div>
        </div>

        {/* P01 (4 Dec 2026): Simbye-first eSIM row directly under the ticket CTA, before the first H2. */}
        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>並排比較</span>
          <h2 className={styles.sectionTitle}>teamLab Planets vs Borderless，哪個比較好？</h2>
          <p className={styles.bodyText}>想走進水中體驗選 teamLab Planets（帶小孩也選這間），想在麻布台之丘裡穿鞋整天漫遊選 teamLab Borderless（無界）；地點、票價、參觀時間與是否需要預約列在下表。</p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["", "teamLab Planets", "teamLab Borderless（無界）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.factor}>
                      <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.factor}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>門票攻略</td>
                    <td style={{ fontSize: "0.88rem" }}><Link href={PLANETS_PAGE}>teamLab Planets 門票</Link></td>
                    <td style={{ fontSize: "0.88rem" }}><Link href={BORDERLESS_PAGE}>teamLab Borderless 門票</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            Last checked: {CHECKED_ISO}。來源：{" "}
            <a href="https://www.teamlab.art/e/planets/" target="_blank" rel="noopener noreferrer">teamlab.art/e/planets</a>、
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>、
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>、無界 FAQ{" "}
            <a href="https://www.teamlab.art/faq/Tokyo/" target="_blank" rel="noopener noreferrer">teamlab.art/faq/Tokyo</a>。兩座的成人票都依日期與時段浮動；Planets 的 {PLANETS_RANGE} 是官方售票網站日曆上 2026 年 12 月 6 日～2027 年 1 月 31 日所有成人時段的範圍，無界只公布最低價，請確認你預計參觀日期的票價。Planets 的參觀時間是規劃參考，teamLab 未公布。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={zhTeamlabPlanets.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看你那天的 teamLab Planets 門票 →
            </KlookLink>
            <KlookLink href={zhTeamlabBorderless.url} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              查看你那天的 teamLab 無界門票 →
            </KlookLink>
          </div>
        </section>

        <KlookTourPicks
          heading="和 teamLab 門票同一天要訂的"
          intro="附導覽的東京一日遊、地鐵通票，以及手機電子票需要的網路。東京地鐵通票可到無界的神谷町站；Planets 可搭有樂町線到豐洲站（步行 10 分鐘），但不含新豐洲站的百合海鷗線。Klook 價格依日期而變，請打開頁面查看你那一天的金額。"
          tours={sameDayBookings}
        />

        <KlookSameDayCards heading={SAME_DAY.heading} cards={SAME_DAY.cards} />

        {/* A28: Klook hotel search by area (6.5%) — components/HotelStayBlock.tsx */}
        <HotelStayBlock city="tokyo" areas={["ginza", "odaiba", "roppongi", "tokyoStation"]} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>東京 teamLab 門票多少錢？</h2>
          <p className={styles.bodyText}>
            成人在 Planets 為 {PLANETS_RANGE}、在 Borderless（無界）為 {BORDERLESS_ADULT}；兩座門票分開買，都去的話成人 ¥7,000 起、4～12 歲 ¥3,000。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["票種", "teamLab Planets", "teamLab 無界", "兩座都去"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((row) => (
                    <tr key={row.who}>
                      <td className={styles.tdProvider}>{row.who}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.planets}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.borderless}</td>
                      <td style={{ fontSize: "0.88rem" }}>{row.both}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            Last checked: {CHECKED_ISO}，
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>、
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>。「兩座都去」為兩館成人最低價相加。各日期票價、Premium Pass 與身心障礙者票價請看{" "}
            <Link href={PLANETS_PAGE}>teamLab Planets 門票</Link>與 <Link href={BORDERLESS_PAGE}>teamLab Borderless 門票</Link>攻略。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>售完</span>
          <h2 className={styles.sectionTitle}>teamLab 門票會售完嗎？</h2>
          <p className={styles.bodyText}>
            會。{CHECKED}，Planets 官方售票網站把 12 月 7 日到 1 月 4 日的每一天都標示為剩餘不多，teamLab 也提醒無界門票可能售完；年末年初的日期一確定就先訂。
          </p>
          <p className={styles.bodyText}>
            無界門票約在參觀日兩個月前的 1 日開賣，當天若還有時段可上網購買，現場購票成人加 ¥200。Planets 現場不售票，售完的時段到現場也買不到；{CHECKED} 時售票日曆已開到 2027 年 2 月底。
          </p>
          <p className={styles.bodyText} style={SOURCE_NOTE}>
            Last checked: {CHECKED_ISO}，
            <a href="https://teamlabplanets.dmm.com/en/ticket" target="_blank" rel="noopener noreferrer">teamlabplanets.dmm.com/en/ticket</a>、
            <a href="https://www.teamlab.art/e/borderless-azabudai/" target="_blank" rel="noopener noreferrer">teamlab.art/e/borderless-azabudai</a>。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>兩座都去</span>
          <h2 className={styles.sectionTitle}>一天可以兩座 teamLab 都去嗎？</h2>
          <p className={styles.bodyText}>
            可以，只要買兩張指定時段門票並留好間隔：每座預留 1.5～2 小時，再加上豐洲與麻布台之丘之間的交通時間，或分成兩個半天。
          </p>
          <p className={styles.bodyText}>
            兩座都去成人 ¥7,000 起。無界的神谷町站在東京地下鐵日比谷線；Planets 從有樂町線豐洲站步行 10 分鐘、從百合海鷗線新豐洲站步行 3 分鐘。同一趟想再加一個展望台，晴空塔 350 公尺與 450 公尺展望台的票價比較請看{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-skytree-tickets">東京晴空塔門票攻略</Link>。
            teamLab 和迪士尼都要先選日期再買票；帶小孩的話，迪士尼的兒童票適用 4–11 歲、3 歲以下免費，請看{" "}
            <Link href="/zh-tw/guides/attractions/tokyo-disney-tickets">東京迪士尼門票攻略</Link>。上網預約、當天查路線都要用到手機網路，網卡怎麼選請見{" "}
            <Link href="/zh-tw/guides/esim/best-esim-japan">日本eSIM推薦</Link>。
          </p>
        </section>

        <BookingEsimCard />

        <EsimCtaBottom />

        <FaqList items={faqItems} />

        <KlookTourPicks
          heading="從東京出發的一日遊"
          intro="兩座美術館都只需安排一天中的部分時間。想離開市區玩一整天，可以參加富士山一日遊。Klook 價格依日期而變，所以請打開頁面查看你那一天的金額。"
          tours={[fujiTour]}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/teamlab-borderless-tickets", title: "teamLab 無界 門票（2026）：票價、時段預約與購票管道" },
            { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
            { href: "/zh-tw/guides/attractions/teamlab-kyoto-tickets", title: "teamLab Biovortex 京都門票 ¥3,800：營業時間" },
            { href: "/guides/attractions/teamlab-fukuoka-tickets", title: "teamLab Fukuoka Tickets 2026: Price, Hours & Booking（英文）" },
            { href: "/guides/transport/tokyo-transportation", title: "Getting Around Tokyo (2026): Trains, Subway & IC Cards Explained（英文）" },
          ]}
        />
      </div>
    </>
  );
}
