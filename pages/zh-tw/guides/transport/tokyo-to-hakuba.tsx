import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import HotelStayBlock from "../../../../components/HotelStayBlock";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import WinterSkiSameDayCards from "../../../../components/WinterSkiSameDayCards";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  hakubaAirportShuttleBus,
  hakubaExpressBusTokyo,
  hakubaHotelsUrl,
  hakubaSkiSnowboardRental,
  jrEastPass,
  jrPassWholeJapan,
  klookEsim,
  luggageDeliveryCards,
  naganoHakubaShuttleBus,
  shinkansenTokyoNagano,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { hakubaGoryu47LiftRental } from "../../../../lib/klook-links-a35";

// Mirrors the English page (/guides/transport/tokyo-to-hakuba) as of 2026-12-22 (task jtk-20261222-TR01): same
// answer, three stats, comparison table with the verdict row first, winter timetables, five question sections,
// same-day booking block, Hakuba hotels, five FAQ, related cards and banner. Every figure is the English page's
// (re-read 9 Dec 2026); nothing is added. Title term: 東京到白馬 交通 (Taiwan / Hong Kong), with 新幹線 and 巴士.
// Resort and stop names follow the zh-tw Hakuba lift-ticket pages. Klook keeps aid=119070 (no spare ad id).
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-to-hakuba";
const CHECKED = dateLabel("2026-12-09", LOCALE);

const EKI_PRICE_URL = "https://www.eki-net.com/top/e-ticket/pdf/pr_hokuriku_normal.pdf";
const JRE_TIME_URL = "https://media.jreast.co.jp/articles/6416";
const JRE_LUGGAGE_URL = "https://www.jreast.co.jp/en/multi/luggage-area/";
const JRE_AZUSA_URL = "https://www.jreast.co.jp/press/2026/20261022_ho.pdf";
const ALPICO_NAGANO_URL = "https://www.alpico.co.jp/traffic/express/nagano_hakuba/";
const ALPICO_SHINJUKU_URL = "https://www.alpico.co.jp/traffic/express/hakuba_shinjuku/";
const ALPICO_BAGS_URL = "https://www.alpico.co.jp/traffic/caution/";
const HV_ACCESS_URL = "https://www.hakubavalley.com/en/access_en/";
const HAPPO_TRAIN_URL = "https://www.happo-one.jp/en/access/by-train/";
const SNOW_SHUTTLE_URL = "https://naganonow.com/book-nagano-snow-shuttle/";
const ALPICO_WINTER_FARE_URL =
  "https://www.alpico.co.jp/traffic/datas/files/2026/11/12/89b93bedcc9c552023565774d2c5f783fdf495ce.pdf";

const SHINKANSEN_URL = klookFor(shinkansenTokyoNagano.url, LOCALE);
const NAGANO_BUS_URL = klookFor(naganoHakubaShuttleBus.url, LOCALE);
const EXPRESS_BUS_URL = klookFor(hakubaExpressBusTokyo.url, LOCALE);
const AIRPORT_BUS_URL = klookFor(hakubaAirportShuttleBus.url, LOCALE);
const LUGGAGE_URL = klookFor(luggageDeliveryCards.hakuba.url, LOCALE);
const GORYU_URL = klookFor(hakubaGoryu47LiftRental.url, LOCALE);
const RENTAL_URL = klookFor(hakubaSkiSnowboardRental.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const EAST_PASS_URL = klookFor(jrEastPass.url, LOCALE);
const JR_PASS_URL = klookFor(jrPassWholeJapan.url, LOCALE);
const HOTELS_URL = klookFor(hakubaHotelsUrl, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;
const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const src = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-muted)" }}>{label}</a>
);

const tripPrep: KlookTripPrepItem[] = [
  {
    label: "長野站⇔白馬接駁巴士",
    ctaLabel: "預約長野～白馬巴士 →",
    url: NAGANO_BUS_URL,
    why: "新幹線只到長野，到白馬的最後 70 分鐘要搭這班巴士；Alpico 的冬季巴士全部採預約制。",
  },
  {
    label: "白馬飯店",
    ctaLabel: "查看白馬飯店 →",
    url: HOTELS_URL,
    why: "巴士停靠白馬五龍、白馬站與八方巴士總站；先訂好住宿，才知道要在哪一站下車。",
  },
  {
    label: "白馬接駁巴士（成田、羽田與東京）",
    ctaLabel: "查看機場巴士 →",
    url: AIRPORT_BUS_URL,
    why: "如果抵達日本當天就前往白馬，從成田或羽田直達雪場的巴士可取代鐵路加巴士，滑雪板也能一起帶。",
  },
  {
    label: "行李配送（東京飯店⇔成田、羽田）",
    ctaLabel: "查看飯店⇔機場配送 →",
    url: LUGGAGE_URL,
    why: "如果白馬前後都待在東京，城市用的行李箱可以在東京飯店與機場之間另外配送，搭新幹線與接駁巴士時只帶滑雪板袋。尺寸限制以每件行李計，滑雪板袋請先對照商品頁說明。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    url: ESIM_URL,
    why: "從東京車站到雪場的路上，座位、巴士預約與接駁巴士時刻都要用手機確認。",
  },
];

export default function ZhTwTokyoToHakubaPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="東京到白馬交通"
      title="東京到白馬 交通 2026-27：新幹線、巴士與機場巴士比較"
      description="東京到白馬 交通：新幹線＋Alpico 巴士 ¥11,750、最快 2 小時 50 分；新宿直達巴士 5 小時 13 分 ¥6,400 起；另比較機場巴士。"
      h1="東京到白馬 交通 2026-27：新幹線、巴士與機場巴士比較"
      subtitle="自由行冬天從東京與機場前往白馬山谷的所有方式，附營運業者公布的時間與票價、各雪場的下車站，以及每種交通能不能帶滑雪板。"
      badges={["JR 東日本與 Alpico 官方票價", "冬季時刻表", "滑雪板託運規定"]}
      updated={updated}
      quickEsim
      answer={
        <p className={styles.bodyText}>
          <strong>東京到白馬</strong>最快的方式是<strong>搭北陸新幹線到長野站</strong>，再轉<strong>Alpico 特急巴士</strong>：最快 2 小時 50 分，單程 ¥11,750（指定席 ¥8,250＋巴士 ¥3,500），巴士自 12 月 12 日起採預約制。最便宜的是<strong>從新宿高速巴士總站（Busta Shinjuku）出發的直達巴士</strong>：不必轉乘，5 小時 13 分，週一至週四 ¥6,400（旺季 ¥7,800）。從機場出發的話，<strong>Nagano Snow Shuttle</strong> 巴士羽田 → 白馬 5 小時 45 分 ¥12,900（未稅），成田 → 白馬 6 小時 40 分 ¥13,400（未稅）（12 月 19 日～3 月 7 日）。以上為營運業者公布的資訊，確認日：{CHECKED}。
        </p>
      }
      main={{ href: SHINKANSEN_URL, label: "東京 → 長野新幹線 →" }}
      stats={[
        { label: "最快", value: "新幹線＋巴士，2 小時 50 分，¥11,750" },
        { label: "最便宜", value: "新宿巴士，5 小時 13 分，¥6,400 起" },
        { label: "從機場出發", value: "羽田巴士，5 小時 45 分，¥12,900＋稅" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>除非受預算、JR 周遊券或抵達當天移動的條件限制，否則搭新幹線到長野，再轉 Alpico 巴士。新宿直達巴士便宜 ¥3,950～¥5,350，但多花約 2 小時 20 分；特急 Azusa（梓號）是全程 JR 的路線；機場巴士下飛機後不必轉乘。新幹線與巴士需分開購票、預約。
        </>
      }
      underMainCta={
        <>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
              長野 → 白馬巴士 →
            </KlookLink>
          </div>
          <WinterSkiSameDayCards page="hakuba" />
          <KlookTripPrep
            headingLevel={3}
            label="同一天一起預約"
            heading="購買座位的同一天，一起安排好這些"
            intro="新幹線只到長野，不到白馬。巴士、巴士送您抵達的住宿、不想一路拖著的行李箱，以及確認這一切所需的行動數據，趁購買火車票時一起處理。"
            items={tripPrep}
          />
        </>
      }
      sections={[
        {
          label: "比較",
          title: "東京到白馬怎麼去？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>搭新幹線到長野，再轉 Alpico 巴士；若重視預算、持有 JR 周遊券，或是抵達當天移動，則另有選擇。</strong>{" "}
              新宿直達巴士便宜 ¥3,950～¥5,350，但慢約 2 小時 20 分；特急 Azusa（梓號）是全程 JR 的路線；機場巴士是下飛機後不必轉乘的方式。新幹線與巴士需分開預約。
            </p>
          ),
          table: {
            head: ["交通方式", "時間", "票價（成人單程）", "轉乘", "滑雪板", "白馬下車站"],
            rows: [
              [
                "結論",
                "最快 → 新幹線＋巴士（2 小時 50 分）",
                "最便宜 → 新宿日間巴士（¥6,400 起）",
                "不轉乘 → 新宿巴士或機場巴士",
                "所有日間交通都能免費帶滑雪板",
                "冬季去岩岳 → 只有長野巴士停靠",
              ],
              [
                "北陸新幹線到長野＋Alpico 特急巴士",
                "2 小時 50 分起：約 80 分（Kagayaki 光輝號）＋直達巴士 70 分",
                "¥8,250＋¥3,500＝¥11,750（指定席、一般期間；到栂池巴士 ¥3,800）",
                "1 次（長野站東口巴士站）。火車與巴士是分開的車票",
                "可以。新幹線：免費行李空間，先到先用。巴士：套上袋子放行李艙",
                "白馬五龍、白馬站、八方巴士總站、白馬岩岳山地度假村、栂池",
              ],
              [
                "新宿高速巴士總站（Busta Shinjuku）→ 白馬直達高速巴士",
                "5 小時 13 分（7:35 → 八方 12:48）；夜間巴士 23:05 → 5:50",
                "週一至週四 ¥6,400、週五與假日前一天 ¥6,800、週末 ¥7,200、旺季 ¥7,800；網路浮動票價 ¥6,600 起；夜間巴士＋¥2,000",
                "無",
                "日間巴士：可以，套上袋子放行李艙。夜間巴士：不能託運雙板與單板",
                "白馬五龍、白馬町、Snow Peak Land Station、八方巴士總站。冬季不停岩岳與栂池",
              ],
              [
                "特急 Azusa（梓號）＋JR 大糸線",
                "3 小時 40 分起；冬季 70 天有 Azusa 83 號 新宿 10:02 → 白馬 14:10",
                "依日期在 Eki-net 查詢（JR 東日本未公布新宿～白馬票價）；JR Pass 與 JR EAST PASS 可搭",
                "Azusa 83 號不必轉乘；其他班次在大糸線轉乘 1 次",
                "可以，依 JR 東日本行李規定：免費空間，先到先用",
                "白馬站；八方尾根再搭路線巴士 5 分",
              ],
              [
                "羽田、成田出發的機場巴士（Nagano Snow Shuttle）",
                "羽田 10:15 → 16:00（5 小時 45 分）；成田 9:30 → 16:10（6 小時 40 分）",
                "羽田 ¥12,900、成田 ¥13,400，皆未稅（營運業者頁面）",
                "無",
                "可以：每人可帶滑雪裝備與 1 件行李（Klook 商品資訊）",
                "預約時選擇的白馬山谷下車地點",
              ],
            ],
            note: (
              <>
                確認日：{CHECKED}。資料來源：{src(EKI_PRICE_URL, "JR 東日本，新幹線 eTicket 票價（北陸）")}（東京～長野指定席 ¥8,250，一般期間，2026 年 3 月 14 日起購買）；{" "}
                {src(JRE_TIME_URL, "JR 東日本，東京到長野")}（Kagayaki 約 80 分）；{src(ALPICO_NAGANO_URL, "Alpico，長野～白馬")}與{" "}
                {src(ALPICO_WINTER_FARE_URL, "冬季票價表")}（五龍、白馬站、八方、白馬岩岳山地度假村 ¥3,500；栂池 ¥3,800）；{" "}
                {src(ALPICO_SHINJUKU_URL, "Alpico，新宿～白馬")}（冬季停靠站與票價）；{src(JRE_AZUSA_URL, "JR 東日本，冬季加開列車")}（Azusa 83 號）；{" "}
                {src(HV_ACCESS_URL, "白馬山谷，交通資訊")}（2 小時 50 分與 3 小時 40 分）；{src(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle，時刻與票價")}；{" "}
                {src(JRE_LUGGAGE_URL, "JR 東日本，大型行李")}；{src(ALPICO_BAGS_URL, "Alpico，行李與滑雪板")}。各雪場纜車票請見{" "}
                <Link href="/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket" style={{ color: "var(--text-muted)" }}>五龍纜車票</Link>、{" "}
                <Link href="/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket" style={{ color: "var(--text-muted)" }}>八方尾根纜車票</Link>、{" "}
                <Link href="/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket" style={{ color: "var(--text-muted)" }}>岩岳纜車票</Link>。
              </>
            ),
          },
          afterTable: (
            <>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.5rem" }}>
                冬季時刻表（12 月至 3 月）
              </h3>
              <ul className={styles.bodyText}>
                <li>新宿～白馬巴士：冬季時刻表 2026 年 12 月 5 日～2027 年 3 月 31 日；旺季票價（¥7,800）適用 12 月 25 日～1 月 3 日、2 月 11～14 日、2 月 20～23 日。</li>
                <li>長野～白馬巴士：2026 年 12 月 12 日～2027 年 3 月 26 日，所有班次採預約制，兩個月前 4:00 開放預約；車上沒有廁所。</li>
                <li>直達白馬的 Azusa 83 號：12 月 19～27 日與 30～31 日、1 月 1 日與 4～31 日、2 月 1～28 日。</li>
                <li>機場出發的 Nagano Snow Shuttle：12 月 19 日～3 月 7 日（部分班次自 12 月 26 日或 1 月 9 日起）。</li>
              </ul>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                <strong>最快售罄的部分先購買、預約：</strong>巴士座位、抵達當天的機場巴士，接著是纜車票與雪具租借，以及查看巴士 App 與接駁時刻所需的行動數據。
              </p>
            </>
          ),
          ctas: [
            { href: EXPRESS_BUS_URL, label: "東京 → 白馬高速巴士 →" },
            { href: NAGANO_BUS_URL, label: "長野 → 白馬巴士 →" },
            { href: AIRPORT_BUS_URL, label: "成田、羽田 → 白馬接駁巴士 →" },
            { href: LUGGAGE_URL, label: "把城市用行李箱寄到機場 →" },
            { href: GORYU_URL, label: "五龍與白馬 47 纜車票＋雪具租借 →" },
            { href: RENTAL_URL, label: "白馬雪具租借 →" },
            { href: ESIM_URL, label: "日本 eSIM →" },
          ],
        },
        {
          label: "直達巴士",
          title: "東京到白馬有直達巴士嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>有，從新宿高速巴士總站（Busta Shinjuku）出發，5 小時 13 分。</strong>Alpico 與京王的高速巴士冬季（2026 年 12 月 5 日至 2027 年 3 月 31 日）每天最多 6 班，停靠白馬五龍、白馬町、Snow Peak Land Station 與八方巴士總站；7:35 的班次 12:48 抵達八方。冬季固定票價為週一至週四 ¥6,400、週五與假日前一天 ¥6,800、週末 ¥7,200、旺季（12 月 25 日～1 月 3 日、2 月 11～14 日、2 月 20～23 日）¥7,800；在網路上購票則是 ¥6,600 起的浮動票價。23:05 的夜間巴士（八方 5:50 抵達）貴 ¥2,000，且<strong>不能託運雙板與單板</strong>，Alpico 建議先寄送。座位於一個月前開放，網路從 4:00 開始。冬季巴士不開到白馬岩岳與栂池（這兩站只在春季至秋季的時刻表上）；冬季要去{" "}
                <Link href="/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket" style={linkStyle}>白馬岩岳</Link>，長野巴士會停靠白馬岩岳山地度假村；從八方出發的山谷接駁巴士請見{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白馬住宿區域（英文）</Link>。
              </p>
              <p className={styles.bodyText} style={note}>
                確認日：{CHECKED}。{src(ALPICO_SHINJUKU_URL, "Alpico，新宿～白馬高速巴士")}、{src(ALPICO_BAGS_URL, "Alpico，雙板與單板")}。
              </p>
            </>
          ),
          ctas: [{ href: EXPRESS_BUS_URL, label: "東京、橫濱 → 白馬高速巴士 →" }],
        },
        {
          label: "鐵路周遊券",
          title: "可以搭新幹線到白馬嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>只能到長野。</strong>白馬沒有新幹線車站：北陸新幹線從東京到長野約 80 分鐘（指定席 ¥8,250），最後 70 分鐘搭 Alpico 巴士（¥3,500）。進入白馬山谷的 JR 路線（大糸線）是從松本出發，不是長野，所以從新幹線要轉巴士。
              </p>
              <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem", marginTop: "1.25rem" }}>
                JR Pass 可以用到白馬嗎？
              </h3>
              <p className={styles.bodyText}>
                <strong>火車可以，巴士不行。</strong>JAPAN RAIL PASS 與{" "}
                <Link href="/zh-tw/guides/transport/jr-east-pass" style={linkStyle}>JR EAST PASS</Link>（連續 5 天 ¥35,000）都可搭北陸新幹線到長野，以及 Azusa 與 JR 大糸線一路到白馬站，從白馬站搭路線巴士 5 分鐘到八方尾根。兩張都不能搭長野出發的 Alpico 巴士（¥3,500）與新宿高速巴士。東京～長野來回用 eTicket 是 ¥16,500，單靠這趟來回買周遊券並不划算；同一段期間若還要去{" "}
                <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野澤溫泉（英文）</Link>、GALA 湯澤或東北，周遊券才划算。持有周遊券時，全程 JR 的 Azusa 路線可省下巴士票；沒有周遊券時，新幹線加巴士比較快。3 天 ¥16,000 的{" "}
                <Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={linkStyle}>JR東京廣域周遊券</Link>
                只到北陸新幹線的佐久平與中央線的小淵澤，長野與白馬都不在範圍內（JR 東日本路線圖，2026 年 12 月 15 日確認）。
              </p>
              <p className={styles.bodyText} style={note}>
                確認日：{CHECKED}。{src(EKI_PRICE_URL, "JR 東日本 eTicket 票價")}；{src(HAPPO_TRAIN_URL, "八方尾根，搭火車前往")}；JR EAST PASS 價格於同一天在{" "}
                <Link href="/zh-tw/guides/transport/jr-east-pass" style={{ color: "var(--text-muted)" }}>JR 東日本鐵路周遊券攻略</Link>中重新確認。
              </p>
            </>
          ),
          ctas: [
            { href: EAST_PASS_URL, label: "JR EAST PASS（5 天或 10 天）→" },
            { href: JR_PASS_URL, label: "JAPAN RAIL PASS →" },
          ],
        },
        {
          label: "從機場出發",
          title: "成田或羽田機場到白馬怎麼去？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>搭不必轉乘的機場巴士，或經由東京車站搭火車。</strong>Nagano Snow Shuttle 羽田 10:15 → 白馬山谷 16:00，¥12,900（未稅）（12 月 19 日～3 月 7 日；12 月 26 日起加開 7:45 與 8:00，1 月 9 日起加開 21:15），成田 9:30 → 16:10，¥13,400（未稅）。營運業者表示車程約 5.5～6.5 小時，途中會停靠休息，車上沒有廁所，並請旅客在降落與發車之間預留 60～85 分鐘。搭火車的話，八方尾根官方提供的成田路線是搭成田特快（N&apos;EX）到東京（約 1 小時），再搭新幹線到長野、轉特急巴士；從羽田則要先搭單軌電車到濱松町（15 分）、再搭 JR 到東京（5 分），抵達當天要帶著滑雪板袋轉乘兩次。若先在東京住一晚，城市用的行李箱可寄到機場，方便回程搭機（請見{" "}
                <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李配送（英文）</Link>）。
              </p>
              <p className={styles.bodyText} style={note}>
                確認日：{CHECKED}。{src(SNOW_SHUTTLE_URL, "Nagano Snow Shuttle，成田與羽田時刻表")}；{src(HAPPO_TRAIN_URL, "八方尾根，搭火車前往")}。
              </p>
            </>
          ),
          ctas: [{ href: AIRPORT_BUS_URL, label: "成田、羽田 → 白馬巴士 →" }],
        },
        {
          label: "滑雪板託運",
          title: "巴士可以帶滑雪板嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>日間巴士可以，夜間巴士不行。</strong>Alpico 的路線巴士、特急巴士與日間高速巴士都可免費把雙板與單板放進行李艙，長野～白馬巴士與新宿日間巴士都適用，每副雙板與每塊單板都必須套上板袋。夜間高速巴士（包括新宿 23:05 班次）因行李艙空間不足，不接受雙板與單板託運，Alpico 建議先用宅配寄送。新幹線與 Azusa 方面，JR 東日本不接受大型行李空間的預約：先到先用，滑雪季空間有限。
              </p>
              <p className={styles.bodyText} style={note}>
                確認日：{CHECKED}。{src(ALPICO_BAGS_URL, "Alpico，行李、雙板與單板")}；{src(JRE_LUGGAGE_URL, "JR 東日本，大型行李")}。
              </p>
            </>
          ),
          ctas: [
            { href: LUGGAGE_URL, label: "行李配送（東京飯店⇔機場）→" },
            { href: RENTAL_URL, label: "改在白馬租雪具 →" },
          ],
        },
        {
          label: "預約",
          title: "長野～白馬巴士需要預約嗎？",
          body: (
            <>
              <p className={styles.bodyText}>
                <strong>冬季需要。</strong>2026 年 12 月 12 日至 2027 年 3 月 26 日，長野與白馬之間的 Alpico 巴士全部採預約制，Alpico 提醒沒有預約可能無法上車。預約於兩個月前 4:00 開放，在第一站發車前 30 分鐘截止；直達巴士 70 分鐘，其他班次最長 2 小時 5 分，車上沒有廁所。票價到白馬五龍、白馬站、八方巴士總站或白馬岩岳山地度假村為 ¥3,500，到栂池為 ¥3,800。要訂哪一站取決於住宿，請見{" "}
                <Link href="/guides/attractions/where-to-stay-in-hakuba" hrefLang="en" style={linkStyle}>白馬住宿區域（英文）</Link>；纜車票與套票請見{" "}
                <Link href="/guides/attractions/hakuba-ski-tours" hrefLang="en" style={linkStyle}>白馬滑雪行程（英文）</Link>；抵達後每天怎麼安排，請見 5 天的{" "}
                <Link href="/guides/attractions/hakuba-5-day-ski-itinerary" hrefLang="en" style={linkStyle}>白馬滑雪行程規劃（英文）</Link>。GALA 湯澤、苗場等比白馬離東京更近的雪場，整理在{" "}
                <Link href="/guides/attractions/best-ski-resorts-japan" hrefLang="en" style={linkStyle}>日本滑雪場推薦（英文）</Link>比較表中。
              </p>
              <p className={styles.bodyText} style={note}>
                確認日：{CHECKED}。{src(ALPICO_NAGANO_URL, "Alpico，長野～白馬")}（冬季時刻表與票價 PDF）。
              </p>
            </>
          ),
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={NAGANO_BUS_URL} {...kBtn} className={styles.pickCta}>
                  預約長野 → 白馬巴士 →
                </KlookLink>
                <KlookLink href={HOTELS_URL} {...kBtn} className={styles.pickCta}>
                  白馬飯店 →
                </KlookLink>
              </div>
              <HotelStayBlock city="hakuba" />
              <BookingEsimCard lead="買好前往白馬的火車票並預約巴士後，抵達日本前也先準備好行動數據。" />
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "抵達白馬後需要的東西",
        intro: "搭巴士抵達白馬後，還需要纜車票與雪具租借。",
        tours: [
          withKlookLocale(hakubaGoryu47LiftRental, LOCALE, {
            title: "白馬五龍與白馬 47 纜車票＋雪具租借",
            desc: "相連的白馬五龍與白馬 47 區域共通纜車票，加上雙板或單板雪具組",
          }),
          withKlookLocale(hakubaSkiSnowboardRental, LOCALE, {
            title: "白馬雙板、單板雪具租借（1～7 天）",
            desc: "白馬村的雪具租借套餐，依天數計價，可事先預約，不必當天早上排隊",
          }),
          withKlookLocale(hakubaExpressBusTokyo, LOCALE, {
            title: "白馬高速巴士（東京、橫濱⇔白馬）",
            desc: "往返東京車站（鍛冶橋停車場）或橫濱與白馬各雪場站牌的直達巴士，也可選夜間巴士",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          白馬以外的滑雪目的地請見{" "}
          <Link href="/guides/attractions/nozawa-onsen-ski" hrefLang="en" style={linkStyle}>野澤溫泉滑雪（英文）</Link>與{" "}
          <Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>；滑雪板以外的行李請見{" "}
          <Link href="/guides/transport/japan-luggage-delivery" hrefLang="en" style={linkStyle}>日本行李配送（英文）</Link>；JR 周遊券價格請見{" "}
          <Link href="/zh-tw/guides/transport/jr-east-pass" style={linkStyle}>JR 東日本鐵路周遊券</Link>。
        </p>
      }
      faq={[
        {
          q: "東京到白馬怎麼去？",
          a: `最快的方式是搭北陸新幹線從東京到長野（Kagayaki 約 80 分，指定席 ¥8,250），再從長野站東口搭 Alpico 特急巴士（直達 70 分，¥3,500，冬季採預約制）：合計 ¥11,750，最快 2 小時 50 分。最便宜的是新宿高速巴士總站（Busta Shinjuku）出發的直達巴士，5 小時 13 分，¥6,400 起。從羽田或成田出發，Nagano Snow Shuttle 巴士直達白馬，約 5 小時 45 分～6 小時 40 分，¥12,900～¥13,400（未稅）。確認日：${CHECKED}。`,
        },
        {
          q: "東京到白馬有直達巴士嗎？",
          a: "有。Alpico 與京王的高速巴士從新宿高速巴士總站（Busta Shinjuku）開往白馬五龍、白馬町、Snow Peak Land Station 與八方巴士總站，車程 5 小時 13 分，冬季（2026 年 12 月 5 日～2027 年 3 月 31 日）每天最多 6 班。冬季票價週一至週四 ¥6,400、週五 ¥6,800、週末 ¥7,200、旺季 ¥7,800；23:05 的夜間巴士另加 ¥2,000，且不能託運雙板與單板。採預約制，一個月前開放預約。冬季不停靠白馬岩岳與栂池。",
        },
        {
          q: "可以搭新幹線到白馬嗎？",
          a: "無法全程搭。北陸新幹線停靠長野（從東京約 80 分，指定席 ¥8,250）；白馬沒有新幹線車站，最後 70 分鐘要搭 Alpico 巴士（¥3,500）。JAPAN RAIL PASS 與 JR EAST PASS（5 天 ¥35,000）可搭新幹線，以及 Azusa 與大糸線到白馬站，但不能搭巴士。",
        },
        {
          q: "成田或羽田機場到白馬怎麼去？",
          a: "搭 Nagano Snow Shuttle 巴士：羽田 10:15 → 白馬 16:00，¥12,900（未稅），或成田 9:30 → 16:10，¥13,400（未稅），12 月 19 日至 3 月 7 日運行，不必轉乘。搭火車則是成田特快（N'EX）到東京（約 1 小時），或從羽田搭單軌電車與 JR（約 20 分），再搭新幹線與 Alpico 巴士。",
        },
        {
          q: "去白馬的巴士可以帶滑雪板嗎？",
          a: "日間巴士可以，夜間巴士不行。Alpico 的路線巴士、特急巴士與日間高速巴士可免費將雙板與單板放進行李艙，但必須套上板袋；夜間高速巴士（包括新宿 23:05 班次）不接受託運，Alpico 建議先用宅配寄送。",
        },
      ]}
      related={[
        { href: "/guides/attractions/where-to-stay-in-hakuba", title: "白馬住宿區域（英文）" },
        { href: "/guides/attractions/hakuba-ski-tours", title: "白馬滑雪行程（英文）" },
        { href: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket", title: "白馬八方尾根纜車票 2026-27：一日 ¥9,800" },
        { href: "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket", title: "白馬五龍與 47 纜車票 2026-27" },
        { href: "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket", title: "白馬岩岳纜車票價格" },
        { href: "/zh-tw/guides/transport/jr-east-pass", title: "JR 東日本鐵路周遊券" },
        { href: "/guides/transport/japan-luggage-delivery", title: "日本行李配送（英文）" },
        { href: "/guides/attractions/nozawa-onsen-ski", title: "野澤溫泉滑雪（英文）" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "搭火車到長野，再搭巴士到雪場",
        desc: "火車確定後就預約巴士：長野出發的冬季巴士全部採預約制。",
        label: "東京 → 長野車票 →",
      }}
    />
  );
}
