import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { jrKansaiHokurikuAreaPass, jrTakayamaHokurikuAreaPass } from "../../../../lib/klook-links-a35";
import {
  hokurikuArchPass,
  kanazawaKenrokuenHigashiChayaDayTour,
  klookEsim,
  shirakawagoGokayamaKanazawaBusTour,
  shirakawagoKanazawaDayTour,
  amanohashidateIneFullDayTour,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Traditional Chinese edition of /guides/transport/kansai-hokuriku-area-pass, as of 2026-12-12 (task
// jtk-20261212-TR03). Same answer, stats, verdict, seven sections with seven tables, CTAs, Thunderbird line,
// same-day cards, links, five FAQ, related cards and banner as the English page, in the same order. Every
// price, fare, date and source is the English page's (JR West pass and one-way pages re-read 9 Dec 2026;
// Kanazawa–Toyama from JR West's "きっぷのルール" Dec 2026 p.6; Nohi Bus Shirakawa-go fare read 8 Dec 2026);
// nothing added and no first-hand claims.
// Title term: 關西&北陸地區鐵路周遊券 — JR West's own Traditional Chinese pass page (westjr.co.jp/
// travel-information/tc/tickets-passes/jrwest-rail-pass/kansai_hokuriku/, read 12 Dec 2026); the train is
// 雷鳥號 with THUNDERBIRD at first mention.
// Klook ad id: the spare list in data/klook-adids.json was empty on 12 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-09";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_hokuriku/`;
const HARUKA_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/haruka/";
const HOKURIKU_OW = "https://www.westjr.co.jp/travel-information/en/tickets-passes/oneway/hokuriku/";
const KIPPU_RULES_P6 = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index6.html";
const ARCH_OFFICIAL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const HOKURIKU_OFFICIAL = `${JRWEST_PASS_BASE}hokuriku/`;
const KANSAI_AREA_OFFICIAL = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const TAKAYAMA_OFFICIAL = "https://touristpass.jp/en/takayama_hokuriku/";
const JRP_PRICE = "https://japanrailpass.net/en/purchase/price/";
const NOHI_SHIRAKAWAGO = "https://www.nouhibus.co.jp/route_bus/shirakawago_en/";

const PASS_URL = klookFor(jrKansaiHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const SHIRAKAWAGO_TOUR_URL = klookFor(shirakawagoKanazawaDayTour.url, LOCALE);
const GOKAYAMA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhTwKansaiHokurikuAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="關西&北陸地區鐵路周遊券"
      title="關西&北陸地區鐵路周遊券價格 ¥19,000：雷鳥號與路線圖"
      description="關西&北陸地區鐵路周遊券價格：7 天成人 ¥19,000、兒童 ¥9,500。搭雷鳥號與北陸新幹線到金澤的路線圖，以及什麼行程才划算。"
      h1={<>關西&amp;北陸地區鐵路周遊券 2026 價格 ¥19,000：<br />路線圖、雷鳥號與是否划算？</>}
      subtitle="JR 西日本從關西機場、大阪、京都到福井、金澤、富山的 7 天周遊券：多少錢、路線圖範圍到哪裡、什麼行程比按區間單獨購票便宜，以及與北陸拱型鐵路周遊券的差別。"
      badges={[`${CHECKED} 確認`, "¥19,000，7 天", "僅限外國旅客"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            關西&amp;北陸地區鐵路周遊券<strong>成人 ¥19,000、兒童（6～11 歲）¥9,500</strong>，可<strong>連續使用 7 天</strong>，搭乘關西機場、大阪、京都、敦賀、福井、金澤、富山之間的 JR 西日本，包含雷鳥號（THUNDERBIRD）與敦賀–上越妙高北陸新幹線的指定席。以<strong>關西機場 → 京都 → 金澤 → 富山 → 大阪的環狀行程來說，按區間單獨購票共 ¥21,090</strong>，買周遊券可省 ¥2,090；不去富山、只從關西機場 → 京都 → 金澤來回的話，用 JR 西日本給外國旅客的單程票共 ¥18,400，比周遊券便宜 ¥600。
          </p>
          <p className={styles.bodyText}>
            這張周遊券到不了東京（上越妙高以東的北陸新幹線與東海道新幹線不在範圍內），也不含前往白川鄉的巴士。請向 Klook 等旅行社購買兌換券，或在使用 1 個月前起透過 JR-WEST ONLINE TRAIN RESERVATION 購票；僅限以「短期停留」身分入境的外國護照持有人使用。依 JR 西日本周遊券頁面，{CHECKED} 確認。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看關西&北陸地區鐵路周遊券 →" }}
      stats={[
        { label: "成人／兒童（6～11 歲）", value: "¥19,000／¥9,500" },
        { label: "有效期間", value: "連續 7 天" },
        { label: "周遊券較划算的環狀行程", value: "關西機場 → 京都 → 金澤 → 富山 → 大阪：單獨購票共 ¥21,090" },
        { label: "不適用", value: "往東京方向的北陸新幹線、東海道新幹線、白川鄉巴士" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>適合從關西入境、往金澤與富山來回的行程。只是關西–金澤單純來回的話，JR 西日本的單程票比較便宜。從東京入境、由大阪離境的話，請看下方的{" "}
          <Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陸拱型鐵路周遊券與關西&amp;北陸地區鐵路周遊券比較</Link>。同一週還要去廣島或博多的話，{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 西日本全地區鐵路周遊券（英文）</Link>
          （¥26,000，7 天）多付 ¥7,000 就能加上到博多的山陽新幹線。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "關西&北陸地區鐵路周遊券多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人 ¥19,000、兒童 ¥9,500，連續 7 天；在 JR 西日本官網購買與透過旅行社購買價格相同。JR 西日本另有 3 種搭配各縣觀光周遊券的套票。
            </p>
          ),
          table: {
            head: ["票種", "成人（12 歲以上）", "兒童（6～11 歲）", "天數"],
            rows: [
              ["建議：關西&北陸地區鐵路周遊券", "¥19,000", "¥9,500", "連續 7 天"],
              ["周遊券 + Have Fun in Fukui Pass", "¥19,800", "未列出", "連續 7 天"],
              ["周遊券 + Have Fun in Ishikawa Pass（3 處設施）", "¥21,200", "未列出", "連續 7 天"],
              ["周遊券 + Have Fun in Toyama Pass", "¥19,800", "未列出", "連續 7 天"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券")}。Klook 以自訂價格販售周遊券，請選擇使用日期查看價格。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "關西&北陸地區鐵路周遊券划算嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              一週內有去富山，或還有另一段長程移動，就划算。下表各區間若有 JR 西日本給外國旅客的單程票，就用該票價計算；這種單程票比一般車票便宜，所以是對周遊券最不利的比較。
            </p>
          ),
          table: {
            head: ["行程（成人，各區間單程）", "按區間單獨購票", "周遊券", "結果"],
            rows: [
              ["建議：關西機場 → 京都 → 金澤 → 富山 → 大阪", "¥21,090", "¥19,000", "周遊券便宜 ¥2,090"],
              ["關西機場 → 京都，HARUKA One-way Ticket", "¥2,700", "已包含", "—"],
              ["京都 → 金澤，HOKURIKU One-way Ticket（雷鳥號 + 北陸新幹線）", "¥6,500", "已包含", "—"],
              ["金澤 → 富山，北陸新幹線指定席（票價 ¥990 + 特急費 ¥2,400，一般時期）", "¥3,390", "已包含", "—"],
              ["富山 → 大阪，HOKURIKU One-way Ticket", "¥8,500", "已包含", "—"],
              ["同一行程再搭 HARUKA 回關西機場（大阪 → 關西機場 ¥1,900）", "¥22,990", "¥19,000", "周遊券便宜 ¥3,990"],
              ["關西機場 → 京都 → 金澤 → 大阪（不去富山）", "¥17,200", "¥19,000", "單獨購票便宜 ¥1,800"],
              ["關西機場 → 京都 → 金澤 → 京都 → 關西機場", "¥18,400", "¥19,000", "單獨購票便宜 ¥600"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(HARUKA_OW, "JR 西日本，HARUKA One-way Ticket")}、
                {ext(HOKURIKU_OW, "JR 西日本，HOKURIKU One-way Ticket")}、
                {ext(KIPPU_RULES_P6, "JR 西日本《きっぷのルール》（2026 年 12 月號）北陸新幹線票價")}。單程票不能在途中車站下車，所以無法用富山–大阪的車票在金澤停留。
              </>
            ),
          },
        },
        {
          label: "路線圖與範圍",
          title: "關西&北陸地區鐵路周遊券可以搭北陸新幹線到金澤嗎？",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                可以：敦賀與上越妙高之間的北陸新幹線指定席都能搭，福井、金澤、新高岡與富山都在這一段。從大阪或京都先搭雷鳥號到敦賀，再在敦賀轉乘新幹線，兩段都在周遊券範圍內。範圍的邊界是東邊的上越妙高、西邊山陽新幹線的岡山與南邊的關西機場；路線圖請看{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>JR 西日本的周遊券頁面</a>。
              </p>
              <ThunderbirdLine locale={LOCALE} />
            </>
          ),
          table: {
            head: ["列車與路線", "可否搭乘", "說明"],
            rows: [
              ["建議：大阪／京都 → 金澤 → 富山", "可以", "搭雷鳥號到敦賀，再轉北陸新幹線，兩段都是指定席"],
              ["北陸新幹線", "可以", "敦賀 ⇔ 上越妙高，指定席"],
              ["山陽新幹線", "部分可以", "新大阪 ⇔ 岡山，指定席"],
              ["特急列車", "可以", "HARUKA、雷鳥號、KONOTORI（東方白鸛號）等的指定席"],
              ["SUPER HAKUTO（超級白兔號）／SUPER INABA（超級因幡號）", "部分可以", "上郡 ⇔ 鳥取需另付票價"],
              ["JR 西日本普通、快速與新快速列車", "可以", "付費的「A Seat」車廂需另付費"],
              ["北陸的第三部門鐵道", "僅限全程直通搭乘", "IR 石川鐵道（金澤–津幡）、愛之風富山鐵道（富山–高岡）、HAPI-LINE 福井（越前花堂–福井）"],
              ["西日本 JR 巴士", "僅限一般路線", "高速巴士不適用"],
              ["往東京方向的北陸新幹線", "不可以", "上越妙高 ⇔ 東京"],
              ["東海道新幹線", "不可以", "新大阪 ⇔ 東京，以及京都 ⇔ 新大阪（請改搭 JR 在來線）"],
              ["岡山以西的山陽新幹線", "不可以", "岡山 ⇔ 博多"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券適用列車")}。
              </>
            ),
          },
        },
        {
          label: "選哪一張",
          title: "關西&北陸地區鐵路周遊券還是北陸拱型鐵路周遊券？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              行程從關西出發、回到關西，就買關西&amp;北陸地區鐵路周遊券；只有在東京是起點或終點時，才買北陸拱型鐵路周遊券（¥35,000），因為它多了到東京的北陸新幹線。三張並列比較請看{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>北陸周遊券比較（英文）</Link>；經高山的路線請看{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陸地區周遊券與關西&amp;北陸地區鐵路周遊券比較（英文）</Link>。
            </p>
          ),
          table: {
            head: ["周遊券", "成人／兒童", "天數", "能到金澤嗎？", "適合"],
            rows: [
              ["建議：關西&北陸地區鐵路周遊券", "¥19,000／¥9,500", "7", "可以（雷鳥號 + 北陸新幹線）", "關西 ⇔ 金澤、富山來回"],
              ["北陸拱型鐵路周遊券", "¥35,000／¥17,500", "7", "可以，還能到東京", "東京 ⇔ 金澤 ⇔ 大阪一路走完"],
              ["WEST QR 關西地區鐵路周遊券", "¥2,700（1 天）～¥6,700（4 天）", "1～4", "不可以", "在關西內移動的日子：JR 普通列車與 HARUKA，不能搭新幹線"],
              ["JAPAN RAIL PASS", "線上 ¥50,000／旅行社 ¥53,000", "7", "可以", "同一週也要搭東海道新幹線去東京"],
              ["北陸地區鐵路周遊券", "¥7,000／¥3,500", "4", "僅限北陸地區內", "在福井、石川、富山內移動的日子（自由席）"],
              ["高山北陸地區周遊券", "¥19,800／¥9,900", "5", "可以，經高山", "從大阪或名古屋經高山與白川鄉巴士前往"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券")}、
                {ext(ARCH_OFFICIAL, "JR 西日本，北陸拱型鐵路周遊券")}、{ext(KANSAI_AREA_OFFICIAL, "JR 西日本，關西地區鐵路周遊券")}、
                {ext(JRP_PRICE, "JAPAN RAIL PASS 價格")}、{ext(HOKURIKU_OFFICIAL, "JR 西日本，北陸地區鐵路周遊券")}、
                {ext(TAKAYAMA_OFFICIAL, "高山北陸地區周遊券")}。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 查看關西&北陸地區鐵路周遊券 →" },
            { href: ARCH_URL, label: "在 Klook 查看北陸拱型鐵路周遊券 →" },
            { href: SHIRAKAWAGO_TOUR_URL, label: "在 Klook 查看白川鄉與金澤一日遊 →" },
            { href: KANAZAWA_TOUR_URL, label: "在 Klook 查看金澤一日遊 →" },
            { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
          ],
        },
        {
          label: "白川鄉",
          title: "用關西&北陸地區鐵路周遊券可以去白川鄉嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只靠周遊券不行。周遊券可以到金澤或富山，但前往白川鄉的巴士由濃飛巴士與北鐵經營，不是 JR，所以從金澤出發每趟要另付 ¥2,900；時刻請看{" "}
              <Link href="/guides/transport/shirakawa-go-bus" hrefLang="en" style={linkStyle}>白川鄉巴士攻略（英文）</Link>。
            </p>
          ),
          table: {
            head: ["前往白川鄉的方式", "周遊券以外的費用", "說明"],
            rows: [
              ["建議：用關西&北陸地區鐵路周遊券到金澤 + 高速巴士", "單程 ¥2,900", "金澤 ⇔ 白川鄉，75～85 分鐘，所有班次皆為座位指定制"],
              ["用關西&北陸地區鐵路周遊券到金澤 + 導覽一日遊", "行程費用", "巴士、導遊與村落一次預約"],
              ["改買高山北陸地區周遊券", "周遊券 ¥19,800，含巴士", "5 天，從大阪或名古屋經高山、白川鄉與金澤"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}（周遊券頁面）與 2026-12-08（巴士票價）。資料來源：
                {ext(NOHI_SHIRAKAWAGO, "濃飛巴士，白川鄉線")}、{ext(TAKAYAMA_OFFICIAL, "高山北陸地區周遊券")}。
              </>
            ),
          },
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "在 Klook 查看白川鄉與金澤一日遊 →" },
            { href: GOKAYAMA_TOUR_URL, label: "金澤出發 白川鄉與五箇山一日遊 →" },
            { href: TAKAYAMA_PASS_URL, label: "高山北陸地區周遊券（含巴士）→" },
          ],
        },
        {
          label: "購買方式",
          title: "關西&北陸地區鐵路周遊券怎麼買？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              在 Klook 購買會取得兌換券；請在開立後 3 個月內於日本持護照兌換，屆時才會印出周遊券。
            </p>
          ),
          table: {
            head: ["購票管道", "取得的票券", "之後"],
            rows: [
              ["Klook 或其他日本境外的旅行社", "兌換券（MCO 或 E-TICKET）", "開立後 3 個月內，在日本的 JR 西日本兌換地點出示護照兌換"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "在 JR 西日本官網以信用卡付款的預訂", "使用首日 1 個月前日本時間 10：00 開放購票。在售票機（IC 晶片護照）或售票櫃檯領取"],
              ["日本國內的旅行社", "周遊券", "最晚於使用首日 1 個月前販售"],
            ],
            note: <>最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本周遊券頁面「Purchasing a Rail Pass」")}。</>,
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 購買兌換券 →" }],
        },
        {
          label: "使用規定",
          title: "誰可以使用關西&北陸地區鐵路周遊券？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              僅限以「短期停留」（短期滞在）身分入境日本的外國護照持有人；日本國籍者即使擁有海外永久居留權也不能使用。
            </p>
          ),
          table: {
            head: ["規定", "JR 西日本的說明"],
            rows: [
              ["使用資格", "以「短期停留」（短期滞在）身分入境日本的外國護照持有人。日本國籍者不能使用，包括擁有海外永久居留權者"],
              ["天數", "連續天數，從第一天 0：00 到最後一天 24：00（日本時間）"],
              ["劃位", "免費，搭車前在售票機或售票櫃檯劃位；第 7 次起只能在 JR 售票櫃檯劃位"],
              ["幼兒", "每位周遊券持有人可帶 2 名 1～5 歲幼兒免費搭乘，但幼兒不能使用指定席座位"],
              ["退票", "僅限使用前：售價扣除 10%（最低 ¥220）。開始使用後不能退票"],
              ["變更", "兌換券換成周遊券後，不能變更開始日期、天數與票種"],
            ],
            note: <>最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本關西&北陸地區鐵路周遊券")}。</>,
          },
        },
      ]}
      sameDay={{
        heading: "搭配周遊券預約的金澤一日遊",
        intro: "從金澤出發的導覽一日遊，以及一個周遊券也能抵達的京都方面行程。",
        tours: [
          withKlookLocale(kanazawaKenrokuenHigashiChayaDayTour, LOCALE, {
            title: "金澤兼六園與東茶屋街一日遊（含手鞠壽司體驗）",
            desc: "併團巴士一日遊，走訪兼六園、東茶屋街與近江町市場，並體驗製作手鞠壽司",
          }),
          withKlookLocale(shirakawagoKanazawaDayTour, LOCALE, {
            title: "白川鄉與金澤一日遊（可加選新幹線）",
            desc: "北陸兩個重點一次預約，商品頁可加選新幹線區間",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "京都天橋立與伊根舟屋一日遊",
            desc: "併團巴士一日遊，含智恩寺、天橋立纜車與伊根舟屋周邊的自由時間，商品頁標示 07：30～18：30，伊根遊覽船為加購",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          目的地一側的行程請看{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金澤 2 天行程（英文）</Link>，前往山區的順遊請看{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山與白川鄉旅行團攻略（英文）</Link>。關西這一側，{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>關西 5 天行程（英文）</Link>說明一週如何分配給京都、大阪與長程移動；只在京都、大阪、奈良移動的日子，請看{" "}
          <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>攻略。從東京出發的話，請看{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京到金澤交通（英文）</Link>；要經北陸往返東京 ⇄ 大阪，{" "}
          <Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陸拱型鐵路周遊券</Link>（¥35,000，7 天）包含到東京的北陸新幹線，以及成田、羽田機場的列車。
        </p>
      }
      faq={[
        {
          q: "關西&北陸地區鐵路周遊券多少錢？",
          a: `成人 ¥19,000、6～11 歲兒童 ¥9,500，連續 7 天。依 JR 西日本周遊券頁面，${CHECKED} 確認。`,
        },
        {
          q: "關西&北陸地區鐵路周遊券可以搭北陸新幹線到金澤嗎？",
          a: "可以。敦賀與上越妙高之間的北陸新幹線指定席都能搭，包括福井、金澤與富山；大阪、京都與敦賀之間的雷鳥號也可以搭。上越妙高以東、往東京的北陸新幹線不在範圍內。",
        },
        {
          q: "關西&北陸地區鐵路周遊券划算嗎？",
          a: "行程有去富山就划算：關西機場 → 京都 → 金澤 → 富山 → 大阪按區間單獨購票共 ¥21,090，周遊券是 ¥19,000。不去富山、只從關西機場 → 京都 → 金澤來回的話，用 JR 西日本的 HARUKA 與 HOKURIKU 單程票共 ¥18,400，單獨購票便宜 ¥600。",
        },
        {
          q: "關西&北陸地區鐵路周遊券還是北陸拱型鐵路周遊券？",
          a: "從關西出發、回到關西的行程，買關西&北陸地區鐵路周遊券（¥19,000）。北陸拱型鐵路周遊券（¥35,000）多了到東京的北陸新幹線，只適合東京是行程起點或終點的情況；兩張都不能搭東海道新幹線。",
        },
        {
          q: "用關西&北陸地區鐵路周遊券可以去白川鄉嗎？",
          a: "只靠周遊券不行。先用周遊券到金澤，再搭濃飛巴士或北鐵的高速巴士，單程 ¥2,900（2026 年 12 月 1 日起的票價）。含白川鄉巴士的是高山北陸地區周遊券（¥19,800，5 天）。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/transport/hokuriku-arch-pass", title: "JR 北陸拱型鐵路周遊券 2026：¥35,000 價格與是否划算" },
        { href: "/guides/transport/hokuriku-area-pass", title: "JR 北陸周遊券 2026：拱型、關西&北陸、北陸地區比較（英文）" },
        { href: "/guides/transport/takayama-hokuriku-area-pass", title: "高山北陸地區周遊券 2026：價格與白川鄉巴士（英文）" },
        { href: "/guides/transport/jr-west-all-area-pass", title: "JR 西日本全地區鐵路周遊券 2026：7 天 ¥26,000 與路線圖（英文）" },
      ]}
      banner={{
        title: "從關西到金澤、富山，連續 7 天",
        desc: "出發前先購買兌換券，抵達後持護照到 JR 西日本車站兌換。",
        label: "查看關西&北陸地區鐵路周遊券 →",
      }}
    />
  );
}
