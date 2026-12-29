import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import ThunderbirdLine from "../../../../components/ThunderbirdLine";
import HotelStayBlock from "../../../../components/HotelStayBlock";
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
  jrHarukaUrl,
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
// R01 17 Dec 2026 sync (task jtk-20261217-R01): same answer, stats, sections (price, trains covered / not
// covered incl. the area-map lines, seat reservations, Osaka–Kanazawa break-even with hotel blocks, 3-pass
// comparison, refunds) and FAQ as the English page; JR West pages re-read 17 Dec 2026.
// C01 23 Dec 2026 (first title change on this edition): GSC landed on "jr關西北陸地區鐵路周遊券" and
// "關西北陸周遊券", so the title, H1, og and JSON-LD lead with JR West's own name 關西&北陸地區鐵路周遊券
// prefixed JR, then ¥19,000 and 7天. JR West's tc pass page re-read by node fetch on 23 Dec: 19,000 / 9,500
// yen, 7 days — unchanged. Only the title, description, H1 and first sentence changed; structure unchanged.
// R04 29 Dec 2026 (jtk-20261229-R04): synced with the English page — one price for every purchase route,
// regular Osaka → Kanazawa ¥9,410 break-even rows, official area-map link, the "vs JR Pass" heading, the
// pick-up / exchange section (JR West receive search, railpass=5) and the HARUKA button after it.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/kansai-hokuriku-area-pass";
const CHECKED_ISO = "2026-12-29";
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
const AREA_MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_hokuriku_map.jpg";
const RECEIVE_MCO = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&mco=1&area=0";
const RECEIVE_ONLINE = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&online=1&area=0";
const RECEIVE_COUNTER = "https://www.westjr.co.jp/global/en/ticket/receive/?railpass=5&counter=1&area=0";
const PRESS_FARES = "https://www.westjr.co.jp/press/article/items/240123_00_press_hokurikukippu_1.pdf";
const PRESS_TIMES = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";
const TICKETLESS = "https://www.jr-odekake.net/goyoyaku/campaign/hokurikukansai-ticketless/";

const PASS_URL = klookFor(jrKansaiHokurikuAreaPass.url, LOCALE);
const ARCH_URL = klookFor(hokurikuArchPass.url, LOCALE);
const TAKAYAMA_PASS_URL = klookFor(jrTakayamaHokurikuAreaPass.url, LOCALE);
const SHIRAKAWAGO_TOUR_URL = klookFor(shirakawagoKanazawaDayTour.url, LOCALE);
const GOKAYAMA_TOUR_URL = klookFor(shirakawagoGokayamaKanazawaBusTour.url, LOCALE);
const KANAZAWA_TOUR_URL = klookFor(kanazawaKenrokuenHigashiChayaDayTour.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);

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
      title="JR關西&北陸地區鐵路周遊券 2026：¥19,000、7天與路線圖"
      description="JR關西&北陸地區鐵路周遊券 2026：成人 ¥19,000、兒童 ¥9,500，連續 7 天，從關西機場、大阪、京都到金澤、富山，含雷鳥號。"
      h1="JR關西&北陸地區鐵路周遊券 2026：¥19,000、7天與路線圖（雷鳥號、是否划算）"
      subtitle="JR 西日本從關西機場、大阪、京都到福井、金澤、富山的 7 天周遊券：多少錢、路線圖範圍到哪裡、什麼行程比按區間單獨購票便宜，以及與北陸拱型鐵路周遊券的差別。"
      badges={[`${CHECKED} 確認`, "¥19,000，7 天", "僅限外國旅客"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            JR關西&amp;北陸地區鐵路周遊券<strong>成人 ¥19,000、兒童（6～11 歲）¥9,500</strong>，可<strong>連續使用 7 天</strong>（JR 西日本繁體中文官網，{dateLabel("2026-12-23", LOCALE)}再次確認），搭乘從關西機場、大阪、京都到福井、金澤、富山的 JR 西日本，包含雷鳥號（THUNDERBIRD）與<strong>敦賀–上越妙高北陸新幹線</strong>的指定席，以及<strong>新大阪–岡山的山陽新幹線</strong>；不論在海外買兌換券、在 JR-WEST ONLINE TRAIN RESERVATION 預訂，或在日本國內旅行社購買，JR 西日本只列出這一個價格。大阪 → 金澤<strong>一般票價單程 ¥9,410</strong>（雷鳥號 + 北陸新幹線，敦賀轉乘），來回 ¥18,820，只要再多搭一趟 ¥180 以上的車（例如從關西機場搭 HARUKA），周遊券就比較划算。
          </p>
          <p className={styles.bodyText}>
            這張周遊券無法搭乘到東京（上越妙高以東的北陸新幹線，以及含京都 ⇄ 新大阪在內的東海道新幹線都不在範圍內），也不含前往白川鄉的巴士。劃位免費：可在售票機劃位 6 次，之後到 JR 售票櫃檯劃位。僅限以「短期停留」身分入境的外國護照持有人使用。依 JR 西日本周遊券頁面，{CHECKED} 確認（頁尾仍標示資訊為 2024 年 8 月 1 日當時）。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看關西&北陸地區鐵路周遊券 →" }}
      stats={[
        { label: "成人／兒童（6～11 歲）", value: "¥19,000／¥9,500" },
        { label: "有效期間", value: "連續 7 天" },
        { label: "大阪 ⇄ 金澤來回", value: "一般票價 ¥18,820；HOKURIKU One-way Ticket 共 ¥16,000" },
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
              成人 ¥19,000、兒童 ¥9,500，連續 7 天。JR 西日本沒有分成日本境外購買與境內購買兩種價格，只列出一個價格：官網、境外旅行社、日本國內旅行社都相同。JR 西日本另有 3 種搭配各縣觀光周遊券的套票。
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
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券")}。Klook 上的周遊券售價由平台自行訂定，請選擇使用日期查看價格。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 查看關西&北陸地區鐵路周遊券 →" }],
        },
        {
          label: "適用列車",
          title: "關西&北陸地區鐵路周遊券可以搭哪些列車？",
          body: (
            <>
              <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
                可以搭敦賀與上越妙高之間（福井、金澤、新高岡、富山）的北陸新幹線、新大阪與岡山之間的山陽新幹線，以及 HARUKA、雷鳥號、KONOTORI（東方白鸛號）的指定席；東海道新幹線與往東京的列車都不行。從大阪或京都先搭雷鳥號到敦賀，再在敦賀轉乘新幹線，兩段都在周遊券範圍內。路線圖請開啟{" "}
                <a href={AREA_MAP} target="_blank" rel="noopener" style={linkStyle}>JR 西日本的關西&amp;北陸範圍路線圖</a>（westjr.co.jp 的官方圖片），或刊載該圖的{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>周遊券頁面</a>。
              </p>
              <ThunderbirdLine locale={LOCALE} />
            </>
          ),
          table: {
            head: ["可以搭", "不能搭"],
            rows: [
              ["建議：大阪／京都 → 金澤 → 富山（雷鳥號 + 北陸新幹線）", "所有開往東京的新幹線"],
              ["北陸新幹線 敦賀 ⇔ 上越妙高，指定席", "北陸新幹線 上越妙高 ⇔ 東京"],
              ["山陽新幹線 新大阪 ⇔ 岡山，指定席（含 NOZOMI 與 MIZUHO）", "山陽新幹線 岡山 ⇔ 博多"],
              ["HARUKA、雷鳥號、KONOTORI 等特急列車，指定席", "東海道新幹線，包括京都 ⇔ 新大阪（請改搭 JR 京都線）"],
              ["JR 西日本新快速、快速與普通列車", "新快速的付費「A Seat」座位（另付費）"],
              ["範圍內的 SUPER HAKUTO（超級白兔號）／SUPER INABA（超級因幡號）", "其中上郡 ⇔ 鳥取區間（需另付票價）"],
              ["IR 石川鐵道 金澤 ⇔ 津幡、愛之風富山鐵道 富山 ⇔ 高岡，僅限全程直通", "在這兩條路線的中途車站下車"],
              ["HAPI-LINE 福井 越前花堂 ⇔ 福井，普通列車", "超出這兩站的 HAPI-LINE 福井區間"],
              ["京都丹後鐵道（福知山 ⇔ 天橋立 ⇔ 豐岡、宮津 ⇔ 西舞鶴），畫在範圍路線圖內", "畫在範圍路線圖以外的路線"],
              ["和歌山電鐵（和歌山 ⇔ 貴志）與能登鐵道（七尾 ⇔ 和倉溫泉），畫在範圍路線圖內", "—"],
              ["範圍內的西日本 JR 巴士一般路線", "高速巴士"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券「Valid trains」「Trains below cannot be used」與範圍路線圖")}。
              </>
            ),
          },
        },
        {
          label: "劃位",
          title: "關西&北陸地區鐵路周遊券可以劃位幾次？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              次數不限且免費，但售票機只能劃 6 次：第 7 次起要到 JR 售票櫃檯劃位。請在搭車前劃位；全車指定席的列車沒有自由席。
            </p>
          ),
          table: {
            head: ["在哪裡劃位", "次數", "說明"],
            rows: [
              ["建議：先用售票機，之後到 JR 售票櫃檯", "售票機 6 次；第 7 次起在售票櫃檯", "免費，請在搭車前劃位"],
              ["售票機", "最多 6 次", "在旅行社兌換或購買的周遊券不能使用售票機劃位"],
              ["JR 售票櫃檯", "不限次數", "第 7 次起唯一的劃位地點"],
              ["線上（JR-WEST ONLINE TRAIN RESERVATION）", "可線上劃位", "僅限在該網站預訂的周遊券"],
              ["全車指定席列車", "必須劃位", "這些列車沒有自由席"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券「Reserving a Reserved Seat Ticket」")}。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "大阪到金澤用關西&北陸地區鐵路周遊券划算嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以一般票價計算，大阪 → 金澤單程 ¥9,410（先搭雷鳥號到敦賀，再轉北陸新幹線，最快 2 小時 9 分），所以 ¥19,000 的周遊券等於 2.02 趟單程：單純來回（¥18,820）還差 ¥180，來回再加一趟 ¥180 以上的車，周遊券就比較便宜。若用 JR 西日本給外國旅客的 HOKURIKU One-way Ticket，來回只要 ¥16,000；和它比的話，要再加上來回關西機場的 HARUKA、富山或岡山，周遊券才划算。京都 ⇄ 天橋立一日遊也能排進同一週：JR 西日本的範圍路線圖把到天橋立的京都丹後鐵道畫在周遊券範圍內。
            </p>
          ),
          table: {
            head: ["行程（成人）", "按區間單獨購票", "周遊券", "結果"],
            rows: [
              ["建議：大阪 → 金澤單程，一般票價 + 指定席特急費（雷鳥號 + 北陸新幹線，敦賀轉乘，一般時期）", "¥9,410", "¥19,000", "周遊券 = 2.02 趟單程"],
              ["大阪 → 金澤 → 大阪，一般票價（¥9,410 ×2）", "¥18,820", "¥19,000", "單獨購票便宜 ¥180"],
              ["關西機場 → 大阪（HARUKA One-way ¥1,900）+ 大阪 ⇄ 金澤一般票價", "¥20,720", "¥19,000", "周遊券便宜 ¥1,720"],
              ["大阪 → 金澤 → 大阪（HOKURIKU One-way Ticket ×2，限外國旅客）", "¥16,000", "¥19,000", "單獨購票便宜 ¥3,000"],
              ["關西機場 → 大阪 → 金澤 → 大阪 → 關西機場（+ HARUKA ¥1,900 ×2）", "¥19,800", "¥19,000", "周遊券便宜 ¥800"],
              ["關西機場 → 京都 → 金澤 → 富山 → 大阪", "¥21,090", "¥19,000", "周遊券便宜 ¥2,090"],
              ["關西機場 → 京都，HARUKA One-way Ticket", "¥2,700", "已包含", "—"],
              ["京都 → 金澤，HOKURIKU One-way Ticket（雷鳥號 + 北陸新幹線）", "¥6,500", "已包含", "—"],
              ["金澤 → 富山，北陸新幹線指定席（票價 ¥990 + 特急費 ¥2,400，一般時期）", "¥3,390", "已包含", "—"],
              ["富山 → 大阪，HOKURIKU One-way Ticket", "¥8,500", "已包含", "—"],
              ["同一行程再搭 HARUKA 回關西機場（大阪 → 關西機場 ¥1,900）", "¥22,990", "¥19,000", "周遊券便宜 ¥3,990"],
              ["關西機場 → 京都 → 金澤 → 京都 → 關西機場", "¥18,400", "¥19,000", "單獨購票便宜 ¥600"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。一般票價：{ext(PRESS_FARES, "JR 西日本新聞稿 2024-01-23（「通常のおねだん」大阪市內–金澤，成人、單程、一般時期、指定席）")}；其中的大阪–敦賀票價（¥2,310）與{" "}
                {ext(TICKETLESS, "JR 西日本「北陸・関西チケットレス」頁面")}目前的金額相同。所需時間：{ext(PRESS_TIMES, "JR 西日本時刻表調整新聞稿 2023-12-15")}。資料來源：{ext(HARUKA_OW, "JR 西日本，HARUKA One-way Ticket")}、
                {ext(HOKURIKU_OW, "JR 西日本，HOKURIKU One-way Ticket")}、
                {ext(KIPPU_RULES_P6, "JR 西日本《きっぷのルール》（2026 年 12 月號）北陸新幹線票價")}（2026-12-09 查閱）。單程票不能在途中車站出站後繼續使用，所以無法持富山–大阪的車票在金澤出站停留後再繼續搭乘。
              </>
            ),
          },
          afterTable: (
            <>
              <HotelStayBlock
                city="kanazawa"
                as="h3"
                heading="使用周遊券的這一週，金澤住哪裡"
                intro="搭雷鳥號再轉乘北陸新幹線即可抵達金澤站；兼六園與東茶屋街從車站搭巴士即可到達。"
              />
              <HotelStayBlock
                city="kyoto"
                as="h3"
                mapArea={false}
                heading="去北陸前後，京都住哪裡"
                intro="京都站有從關西機場來的 HARUKA，也有開往敦賀的雷鳥號。"
              />
            </>
          ),
          ctas: [
            { href: SHIRAKAWAGO_TOUR_URL, label: "在 Klook 查看白川鄉與金澤一日遊 →" },
            { href: KANAZAWA_TOUR_URL, label: "在 Klook 查看金澤一日遊 →" },
          ],
        },
        {
          label: "與 JR Pass 比較",
          title: "關西&北陸地區鐵路周遊券和 JR Pass 有什麼不同？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              JAPAN RAIL PASS（線上 ¥50,000、旅行社 ¥53,000，7 天）可搭全日本的 JR，包括東海道新幹線與到東京的北陸新幹線。關西&amp;北陸地區鐵路周遊券同樣 7 天便宜 ¥31,000，但只限 JR 西日本：範圍到上越妙高、岡山與新大阪為止，所以京都 ⇄ 新大阪的新幹線與往東京的列車都不能搭。HARUKA、雷鳥號與敦賀–金澤的北陸新幹線兩張都包含。東京是行程起點或終點的話，JR 西日本的選項是北陸拱型鐵路周遊券（¥35,000）。北陸各周遊券並列比較請看{" "}
              <Link href="/guides/transport/hokuriku-area-pass" hrefLang="en" style={linkStyle}>北陸周遊券比較（英文）</Link>；經高山的路線請看{" "}
              <Link href="/guides/transport/takayama-hokuriku-area-pass" hrefLang="en" style={linkStyle}>高山北陸地區周遊券與關西&amp;北陸地區鐵路周遊券比較（英文）</Link>。
            </p>
          ),
          table: {
            head: ["周遊券", "成人／兒童", "天數", "東京 ⇄ 金澤", "大阪 ⇄ 金澤", "適合"],
            rows: [
              ["建議：關西&北陸地區鐵路周遊券", "¥19,000／¥9,500", "7", "不可以", "可以（雷鳥號 + 北陸新幹線）", "關西 ⇔ 金澤、富山來回"],
              ["北陸拱型鐵路周遊券", "¥35,000／¥17,500", "7", "可以", "可以", "東京 ⇔ 金澤 ⇔ 大阪一路走完"],
              ["JAPAN RAIL PASS", "線上 ¥50,000／旅行社 ¥53,000", "7", "可以", "可以", "同一週也要搭東海道新幹線往返東京 ⇔ 大阪"],
              ["北陸地區鐵路周遊券", "¥7,000／¥3,500", "4", "不可以", "不可以", "在福井、石川、富山內移動的日子（自由席）"],
              ["高山北陸地區周遊券", "¥19,800／¥9,900", "5", "不可以", "可以，經高山", "從大阪或名古屋經高山與白川鄉巴士前往"],
              ["WEST QR 關西地區鐵路周遊券", "¥2,700（1 天）～¥6,700（4 天）", "1～4", "不可以", "不可以", "在關西內移動的日子：JR 普通列車與 HARUKA，不能搭新幹線"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}（關西&amp;北陸、拱型、JAPAN RAIL PASS、高山北陸）與 2026-12-09（北陸地區、關西地區）。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券")}、
                {ext(ARCH_OFFICIAL, "JR 西日本，北陸拱型鐵路周遊券")}、{ext(JRP_PRICE, "JAPAN RAIL PASS 價格")}、
                {ext(HOKURIKU_OFFICIAL, "JR 西日本，北陸地區鐵路周遊券")}、{ext(TAKAYAMA_OFFICIAL, "高山北陸地區周遊券")}、
                {ext(KANSAI_AREA_OFFICIAL, "JR 西日本，關西地區鐵路周遊券")}。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 查看關西&北陸地區鐵路周遊券 →" },
            { href: ARCH_URL, label: "在 Klook 查看北陸拱型鐵路周遊券 →" },
            { href: ESIM_URL, label: "在 Klook 查看日本 eSIM →" },
          ],
        },
        {
          label: "退票",
          title: "關西&北陸地區鐵路周遊券可以退票嗎？兌換期限是多久？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              僅限使用前退票，退款為售價扣除 10%（最低 ¥220）。在日本境外購買的兌換券，須於開立後 3 個月內兌換成周遊券。
            </p>
          ),
          table: {
            head: ["情況", "規定"],
            rows: [
              ["建議：使用前退票", "售價扣除 10% 手續費（每張最低 ¥220）"],
              ["日本境外旅行社開立的兌換券（MCO／E-TICKET）", "開立後 3 個月內，在日本持護照兌換"],
              ["兌換券未兌換", "向原購買的境外旅行社辦理退款（另收該社手續費）"],
              ["已兌換成周遊券", "只能在日本兌換地點的售票櫃檯退票，旅行社不受理"],
              ["開始使用後或過期後", "不能退票"],
              ["列車延誤或停駛", "不退票，有效期間也不延長"],
              ["開始日期、天數、票種", "兌換後不能變更"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "搭車 1 個月前日本時間 10：00 開放；僅限信用卡，不能用虛擬卡；退票條件另訂"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西&北陸地區鐵路周遊券「Refunds」與「Purchasing a Rail Pass」")}。
              </>
            ),
          },
        },
        {
          label: "白川鄉",
          title: "用關西&北陸地區鐵路周遊券可以去白川鄉嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只靠周遊券無法抵達白川鄉。周遊券可以到金澤或富山，但前往白川鄉的巴士由濃飛巴士與北鐵經營，不是 JR，所以從金澤出發每趟要另付 ¥2,900；時刻請看{" "}
              <Link href="/zh-tw/guides/transport/shirakawa-go-bus" style={linkStyle}>白川鄉巴士攻略</Link>。
            </p>
          ),
          table: {
            head: ["前往白川鄉的方式", "周遊券以外的費用", "說明"],
            rows: [
              ["建議：用關西&北陸地區鐵路周遊券到金澤 + 高速巴士", "單程 ¥2,900", "金澤 ⇔ 白川鄉，75～85 分鐘，所有班次皆為座位指定制"],
              ["用關西&北陸地區鐵路周遊券到金澤 + 導覽一日遊", "行程費用", "巴士、導遊與村落觀光一次預約"],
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
          label: "領取與兌換",
          title: "關西&北陸地區鐵路周遊券在哪裡領取或兌換？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              在行程途中的 JR 西日本車站售票處領取：從關西機場入境就在關西機場站（5:30～23:00），其他還有新大阪、大阪、京都、金澤等站。在 Klook 或其他境外旅行社買的兌換券，須在開立後 3 個月內持護照兌換。在 JR-WEST ONLINE TRAIN RESERVATION 預訂的周遊券，可在售票機（IC 晶片護照）或售票櫃檯，以預約編號、自設的 4 位數識別碼與付款用的信用卡領取。在日本國內臨櫃購買時，JR 西日本列出的是旅行社櫃檯（JTB、NTA），不是車站售票處，最早於使用首日 1 個月前開始販售。
            </p>
          ),
          table: {
            head: ["購買方式", "JR 西日本列出的領取地點", "需攜帶"],
            rows: [
              ["建議：兌換券（Klook 或日本境外旅行社）", "關西機場站（5:30～23:00）與關西機場第 1 航廈 Ticket Exchange Counter（8:00～20:00）；新大阪、大阪、京都、三之宮、奈良、和歌山、岡山、福知山、敦賀、福井、小松、金澤、新高岡、富山各站；Travel Service Center SHIN-OSAKA；NTA TiS 大阪、京都、三之宮、金澤分店", "兌換券 + 護照，開立後 3 個月內"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "上述 JR 車站（不含 NTA 分店），另加宇治、京橋、天王寺、新今宮、JR難波、西九條、神戶、新神戶、姬路各站", "預約編號、4 位數識別碼、付款用信用卡、護照"],
              ["在日本購買（無兌換券）", "JTB 關西旅遊服務中心（關西國際機場 9:00～19:00、京都）、NTA TiS 新大阪、大阪、京都分店、NTA West Japan International Travel Branch", "護照；最早於使用首日 1 個月前販售"],
              ["從金澤或富山開始", "金澤站、富山站，7:00～20:00（兌換券或線上預訂）", "同上"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：JR 西日本這張周遊券的領取地點搜尋 {ext(RECEIVE_MCO, "兌換券")}、{ext(RECEIVE_ONLINE, "線上預訂")}、
                {ext(RECEIVE_COUNTER, "日本國內購買")}（清單標示為 2025 年 2 月 1 日當時）；{ext(OFFICIAL, "周遊券頁面「Purchasing a Rail Pass」")}。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 購買兌換券 →" },
            { href: HARUKA_URL, label: "不買周遊券？在 Klook 查看關西機場 HARUKA →" },
          ],
        },
        {
          label: "使用規定",
          title: "誰可以使用關西&北陸地區鐵路周遊券？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              僅限以「短期停留」（短期滞在）身分入境日本的外國護照持有人；具日本國籍者即使擁有海外永久居留權也不能使用。
            </p>
          ),
          table: {
            head: ["規定", "JR 西日本的說明"],
            rows: [
              ["使用資格", "以「短期停留」（短期滞在）身分入境日本的外國護照持有人。具日本國籍者不能使用，包括擁有海外永久居留權者"],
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
          抵達北陸後的行程請看{" "}
          <Link href="/guides/attractions/kanazawa-2-day-itinerary" hrefLang="en" style={linkStyle}>金澤 2 天行程（英文）</Link>，前往山區的順遊請看{" "}
          <Link href="/guides/attractions/takayama-shirakawago-tour" hrefLang="en" style={linkStyle}>高山與白川鄉旅行團攻略（英文）</Link>。關西地區的行程方面，{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>關西 5 天行程（英文）</Link>說明一週如何分配給京都、大阪與長程移動；只在京都、大阪、奈良移動的日子，請看{" "}
          <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>攻略。從東京出發的話，請看{" "}
          <Link href="/guides/transport/tokyo-to-kanazawa" hrefLang="en" style={linkStyle}>東京到金澤交通（英文）</Link>；要經北陸往返東京 ⇄ 大阪，{" "}
          <Link href="/zh-tw/guides/transport/hokuriku-arch-pass" style={linkStyle}>北陸拱型鐵路周遊券</Link>（¥35,000，7 天）包含到東京的北陸新幹線，以及成田、羽田機場的列車。
        </p>
      }
      faq={[
        {
          q: "關西&北陸地區鐵路周遊券多少錢？",
          a: `成人 ¥19,000、6～11 歲兒童 ¥9,500，連續 7 天。不論在海外買兌換券、在 JR-WEST ONLINE TRAIN RESERVATION 預訂，或在日本國內旅行社購買，JR 西日本只列出這一個價格。依 JR 西日本周遊券頁面，${CHECKED} 確認。`,
        },
        {
          q: "關西&北陸地區鐵路周遊券可以搭哪些列車？",
          a: "可以搭敦賀與上越妙高之間（福井、金澤、富山）的北陸新幹線、新大阪與岡山之間的山陽新幹線，以及 HARUKA、雷鳥號、KONOTORI 等特急列車的指定席，還有範圍內的 JR 西日本普通與快速列車。不能搭：上越妙高到東京的北陸新幹線、東海道新幹線（包括京都到新大阪），以及岡山以西的山陽新幹線。",
        },
        {
          q: "大阪到金澤用關西&北陸地區鐵路周遊券划算嗎？",
          a: "大阪 → 金澤一般票價單程 ¥9,410（雷鳥號 + 北陸新幹線，敦賀轉乘，指定席，一般時期），來回 ¥18,820，比周遊券便宜 ¥180；再多搭一趟 ¥180 以上的車（例如關西機場的 HARUKA），周遊券就比較便宜。若用給外國旅客的 HOKURIKU One-way Ticket，來回 ¥16,000，要再加上來回 HARUKA（單獨購票共 ¥19,800）或富山，周遊券才划算。",
        },
        {
          q: "關西&北陸地區鐵路周遊券在哪裡兌換？",
          a: "在關西機場站（5:30～23:00）、新大阪、大阪、京都、金澤、富山等 JR 西日本車站售票處，持護照於兌換券開立後 3 個月內兌換。在 JR-WEST ONLINE TRAIN RESERVATION 預訂的周遊券，持 IC 晶片護照也可在售票機領取。",
        },
        {
          q: "關西&北陸地區鐵路周遊券還是北陸拱型鐵路周遊券？",
          a: "從關西出發、回到關西的行程，買關西&北陸地區鐵路周遊券（¥19,000）。北陸拱型鐵路周遊券（¥35,000）多了到東京的北陸新幹線，只適合東京是行程起點或終點的情況；兩張都不能搭東海道新幹線，要搭的話需要 JAPAN RAIL PASS（線上 ¥50,000）。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/transport/hokuriku-arch-pass", title: "北陸拱型鐵路周遊券 2026：漲價至 ¥35,000 還值得買嗎" },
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
