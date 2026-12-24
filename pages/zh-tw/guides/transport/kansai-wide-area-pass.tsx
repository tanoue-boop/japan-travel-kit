import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  jrKansaiWideAreaPass,
  jrHarukaUrl,
  klookEsim,
  kinosakiCrabLunchDayTour,
  amanohashidateIneFullDayTour,
  himejiCastleKokoenGuidedTour,
  kobeBeefHarbourKitanoDayTour,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Traditional Chinese edition of /guides/transport/kansai-wide-area-pass, as of 2026-12-11 (task
// jtk-20261211-TR03). Same answer, stats, verdict, six sections with six tables, CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare,
// date and source is the English page's (JR West kansai_wide page re-read 7 Dec 2026; fares read
// 3 Dec 2026); nothing added and no first-hand claims. Pass, train and station names follow the zh-tw
// kansai-area-pass and amanohashidate-ine-day-trip editions.
// Title term: 關西廣域鐵路周遊券 — JR West's own Traditional Chinese pass page (westjr.co.jp/
// travel-information/tc/tickets-passes/jrwest-rail-pass/kansai_wide/) and the zh-tw kansai-area-pass.
// Klook ad id: the spare list in data/klook-adids.json was empty on 11 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/kansai-wide-area-pass";
const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FARES_CHECKED_ISO = "2026-12-03";
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_wide/`;
const MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_wide_map.jpg";
const RULES_BOOK = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index15.html";
const SMARTEX = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KANSAI_AREA = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_ONE_WAY = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";

const PASS_URL = klookFor(jrKansaiWideAreaPass.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KINOSAKI_TOUR_URL = klookFor(kinosakiCrabLunchDayTour.url, LOCALE);
const AMANOHASHIDATE_TOUR_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhTwKansaiWideAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="關西廣域鐵路周遊券"
      title="JR 關西廣域鐵路周遊券 2026：價格、路線圖與是否划算"
      description="JR 關西廣域鐵路周遊券 2026：5 天成人 ¥12,000、兒童 ¥6,000。從岡山到城崎溫泉、白濱、高松的適用車站，以及什麼行程才划算。"
      h1={<>JR 關西廣域鐵路周遊券 2026：<br />價格、路線圖與是否划算？</>}
      subtitle="一頁看懂關西廣域周遊券：5 天多少錢、範圍到哪裡、哪些列車可搭，以及省下超過周遊券兩倍價格的行程。"
      badges={[`${CHECKED} 確認`, "¥12,000，5 天", "僅限外國旅客"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            JR 關西廣域鐵路周遊券<strong>成人 ¥12,000、兒童（6～11 歲）¥6,000</strong>，可<strong>連續使用 5 天</strong>（JR 西日本，{CHECKED} 確認）。範圍包含京都、大阪、神戶、奈良一帶的 JR，也可<strong>搭山陽新幹線前往岡山</strong>，並前往<strong>城崎溫泉</strong>、<strong>天橋立</strong>、鳥取、<strong>白濱</strong>與<strong>高松</strong>。請在出發前上網購買：透過 Klook 等日本境外旅行社購買兌換券，或透過 JR-WEST ONLINE TRAIN RESERVATION 預訂，抵達後持護照在 JR 西日本車站領取周遊券。
          </p>
          <p className={styles.bodyText}>
            新幹線只限新大阪–岡山的指定席（含希望號）；以 smartEX 價格來回一趟就要 ¥12,520，比周遊券還貴。東海道新幹線（京都–新大阪）與岡山以西的新幹線不在範圍內，而且只有以「短期停留」身分入境的旅客才能使用。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看關西廣域鐵路周遊券 →" }}
      stats={[
        { label: "成人／兒童（6～11 歲）", value: "¥12,000／¥6,000" },
        { label: "有效期間", value: "連續 5 天" },
        { label: "新幹線", value: "新大阪 ⇔ 岡山，指定席（可搭希望號）" },
        { label: "最遠可到", value: "岡山、高松、城崎、鳥取、白濱" },
      ]}
      verdict={
        <>
          <strong>重點：</strong>5 天中只要有一天安排前往關西主要城市以外的地區（長途移動），例如搭新幹線到岡山、搭 KONOTORI（東方白鸛號）到城崎溫泉，或搭 KUROSHIO（黑潮號）到白濱，就買廣域周遊券。只在京都、大阪、奈良、神戶之間移動的話，WEST QR 關西地區鐵路周遊券（1 天 ¥2,700 到 4 天 ¥6,700）才是合適的選擇。
        </>
      }
      sections={[
        {
          label: "價格",
          title: "2026 年關西廣域鐵路周遊券多少錢？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人 ¥12,000、6～11 歲兒童 ¥6,000，連續 5 天，沒有更短或更長的票種。年齡以兌換券發行日或購票日為準；每位周遊券持有人可帶 2 名 1～5 歲幼兒免費搭乘，但幼兒不得占用指定席座位。
            </p>
          ),
          table: {
            head: ["周遊券", "成人（12 歲以上）", "兒童（6～11 歲）", "天數", "成人每天"],
            rows: [["關西廣域鐵路周遊券", "¥12,000", "¥6,000", "連續 5 天", "¥2,400"]],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西廣域鐵路周遊券")}。Klook 以自訂價格販售周遊券，請選擇使用日期查看價格。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 購買關西廣域鐵路周遊券 →" },
            { href: HARUKA_URL, label: "只需要往返機場？HARUKA 車票 →" },
          ],
        },
        {
          label: "選哪一張",
          title: "關西地區鐵路周遊券與關西廣域鐵路周遊券：該買哪一張？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              每天都在京都、大阪、奈良、神戶、姬路之間移動，就買關西地區鐵路周遊券；只要有一天要去岡山、城崎溫泉、天橋立、白濱或高松，就買關西廣域鐵路周遊券，因為關西地區鐵路周遊券不能搭新幹線，特急列車也只能搭 HARUKA。
            </p>
          ),
          table: {
            head: ["", "價格（成人／兒童）", "天數", "範圍", "新幹線 新大阪–岡山", "HARUKA", "適合"],
            rows: [
              ["建議", "只在關西核心區域 → 關西地區鐵路周遊券", "—", "行程有岡山、城崎、天橋立、白濱或高松 → 廣域周遊券", "—", "—", "—"],
              ["關西廣域鐵路周遊券", "¥12,000／¥6,000", "連續 5 天", "關西加上岡山、高松、城崎溫泉、天橋立、鳥取、白濱", "可搭，指定席（含希望號）", "可搭，指定席；KUROSHIO、KONOTORI、SUPER HAKUTO 也可搭", "5 天中至少有一天安排前往關西主要城市以外的地區（長途移動）"],
              ["WEST QR 關西地區鐵路周遊券", "¥2,700／¥1,350（1 天）到 ¥6,700／¥3,350（4 天）", "1、2、3 或 4 天", "京都、大阪、奈良、神戶、姬路、和歌山", "不可搭乘新幹線", "自由席不限次數，指定席 2 次；不能搭其他特急", "從關西機場出發、只在關西內移動的 1～4 天"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本，關西廣域鐵路周遊券")}、
                {ext(KANSAI_AREA, "JR 西日本，WEST QR 關西地區鐵路周遊券")}。較短的周遊券請看{" "}
                <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>完整攻略。去廣島與宮島請看{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" hrefLang="en" style={linkStyle}>關西＆廣島地區鐵路周遊券（英文）</Link>；去松江與山陰海岸請看{" "}
                <Link href="/guides/transport/kansai-sanin-area-pass" hrefLang="en" style={linkStyle}>關西＆山陰地區鐵路周遊券（英文）</Link>。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 查看關西廣域鐵路周遊券 →" },
            { href: HARUKA_URL, label: "在 Klook 查看 HARUKA 機場列車 →" },
          ],
        },
        {
          label: "路線圖",
          title: "JR 關西廣域鐵路周遊券的路線圖範圍到哪裡？",
          stay22: "umeda",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              西到岡山、倉敷與高松，北到城崎溫泉、天橋立與鳥取，南到白濱與新宮，東到米原與敦賀。下表依區域列出主要車站，所有路線都畫在 JR 西日本的{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>官方關西廣域鐵路周遊券路線圖</a>上。
            </p>
          ),
          table: {
            head: ["區域", "主要車站", "可搭乘的列車"],
            rows: [
              ["關西核心區域", "京都、大阪、新大阪、神戶（三之宮）、奈良、大津、姬路", "JR 新快速、快速與普通列車（「A Seat」需另付費）"],
              ["關西機場", "關西機場、天王寺、新大阪、京都", "特急 HARUKA，指定席"],
              ["西：岡山", "新大阪、新神戶、姬路、岡山", "山陽新幹線（含希望號 NOZOMI 與瑞穗號 MIZUHO），指定席"],
              ["西：倉敷與四國", "岡山、倉敷、宇野、高松", "JR 西日本與 JR 四國的快速、普通列車"],
              ["北：城崎", "大阪、福知山、豐岡、城崎溫泉", "特急 KONOTORI（東方白鸛號），指定席"],
              ["北：天橋立", "福知山、西舞鶴、宮津、天橋立、豐岡", "京都丹後鐵道（列在 JR 西日本的路線圖上）"],
              ["北：鳥取", "上郡、智頭、鳥取", "經智頭急行的特急 SUPER HAKUTO（超級白兔號），指定席"],
              ["南：白濱", "天王寺、和歌山、白濱、新宮", "特急 KUROSHIO（黑潮號），指定席"],
              ["東", "米原、近江今津、敦賀、小濱", "JR 普通列車；西日本 JR 巴士一般路線 近江今津 ⇔ 小濱"],
              ["不適用", "京都 ⇔ 新大阪 ⇔ 東京；岡山 ⇔ 廣島 ⇔ 博多", "東海道新幹線、岡山以西的山陽新幹線、高速巴士"],
            ],
            note: (
              <>
                最近確認：{CHECKED_ISO}（周遊券頁面），路線圖於 {FARES_CHECKED_ISO} 確認。JR 西日本列出的特急為「HARUKA、KUROSHIO、KONOTORI、SUPER HAKUTO 等」。搭乘全車指定席的列車前，請先劃好座位（免費）。資料來源：{ext(OFFICIAL, "JR 西日本周遊券頁面")}、{ext(MAP, "JR 西日本周遊券路線圖")}。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "關西廣域鐵路周遊券划算嗎？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只有 5 天中包含長程移動時才划算：光是城崎溫泉來回就剛好超過周遊券價格；只去岡山與姬路一天則不夠；兩者都去的 5 天環狀行程，按區間單獨購票的總額是周遊券的兩倍以上。
            </p>
          ),
          table: {
            head: ["行程（成人，單程車票加總）", "按區間單獨購票", "周遊券 ¥12,000"],
            rows: [
              ["1. 大阪 → 城崎溫泉 → 大阪，來回都搭 KONOTORI", "¥6,140 + ¥6,140 = ¥12,280", "周遊券省 ¥280"],
              ["2. 新大阪 → 岡山（新幹線）→ 姬路（新幹線）→ 大阪（JR 新快速）", "¥6,260 + ¥3,930 + ¥1,460 = ¥11,650", "單獨購票便宜 ¥350"],
              ["3. 5 天環狀：關西機場 → 京都（HARUKA）→ 城崎溫泉 → 大阪 → 姬路 → 岡山 → 新大阪", "¥2,700 + ¥5,370 + ¥6,140 + ¥1,460 + ¥3,930 + ¥6,260 = ¥25,860", "周遊券省 ¥13,860"],
              ["使用的票價", "京都 → 城崎溫泉 ¥2,640 + 特急加價 ¥2,730；大阪 ⇔ 城崎溫泉 ¥3,410 + ¥2,730；大阪 ⇔ 姬路 ¥1,460", "新幹線以 smartEX 指定席價格計算（新大阪 ⇔ 岡山 ¥6,260、姬路 ⇔ 岡山 ¥3,930）；HARUKA 單程票 ¥2,700"],
            ],
            note: (
              <>
                最近確認：票價 {FARES_CHECKED_ISO}，周遊券價格 {CHECKED_ISO}。以一般時期、普通車廂指定席計算；旺季的特急加價高 ¥200–¥400。資料來源：{" "}
                {ext(RULES_BOOK, "JR 西日本《きっぷのルール》2026 年 12 月號票價表")}、
                {ext(SMARTEX, "smartEX 指定席價格（PDF）")}、{ext(HARUKA_ONE_WAY, "JR 西日本 HARUKA 單程票")}、
                {ext(OFFICIAL, "JR 西日本關西廣域鐵路周遊券")}。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 購買關西廣域鐵路周遊券 →" },
            { href: KINOSAKI_TOUR_URL, label: "城崎溫泉螃蟹午餐一日遊 →" },
            { href: AMANOHASHIDATE_TOUR_URL, label: "天橋立與伊根一日遊 →" },
            { href: ESIM_URL, label: "旅途上網用的 Klook 日本 eSIM →" },
          ],
        },
        {
          label: "購買方式",
          title: "關西廣域鐵路周遊券怎麼買？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              出發前上網購買：Klook 等旅行社會寄出兌換券，請於兌換券發行後 3 個月內，持護照到 JR 西日本車站換成周遊券。
            </p>
          ),
          table: {
            head: ["購票管道", "取得的票券", "之後"],
            rows: [
              ["Klook 或其他日本境外的旅行社", "兌換券（MCO 或 E-TICKET）", "發行後 3 個月內，在日本的 JR 西日本兌換地點出示護照兌換"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "在 JR 西日本官網以信用卡付款的預訂", "使用首日 1 個月前日本時間 10：00 開放購票。在售票機（IC 晶片護照）或售票櫃檯領取"],
              ["日本國內的旅行社", "周遊券", "最晚於使用首日 1 個月前販售"],
            ],
            note: <>最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本周遊券頁面「Purchasing a Rail Pass」")}。</>,
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 購買兌換券 →" }],
        },
        {
          label: "使用規定",
          title: "誰可以使用關西廣域鐵路周遊券？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以「短期停留」身分入境日本的外國護照持有人；日本國籍者即使住在海外也不能使用。
            </p>
          ),
          table: {
            head: ["規定", "JR 西日本的說明"],
            rows: [
              ["使用資格", "以「短期停留」（短期滞在）身分入境日本的外國護照持有人。日本國籍者不能使用，包括擁有海外永久居留權者"],
              ["天數", "連續天數，從第一天 0：00 到最後一天 24：00（日本時間）"],
              ["劃位", "免費，搭車前在售票機或售票櫃檯劃位；自第 7 次劃位起，僅能至 JR 售票櫃檯辦理"],
              ["幼兒", "每位周遊券持有人可帶 2 名 1～5 歲幼兒免費搭乘，但幼兒不得占用指定席座位"],
              ["退票", "僅限開始使用前退票，須從售價中扣除 10% 手續費（最低 ¥220）。開始使用後不能退票"],
              ["變更", "兌換券換成周遊券後，不能變更開始日期、天數與票種"],
            ],
            note: <>最近確認：{CHECKED_ISO}。資料來源：{ext(OFFICIAL, "JR 西日本關西廣域鐵路周遊券")}。</>,
          },
        },
      ]}
      sameDay={{
        heading: "用周遊券可以前往的一日遊",
        intro: "廣域周遊券可從大阪與京都抵達的地點，有導遊帶隊的一日遊。",
        tours: [
          withKlookLocale(kinosakiCrabLunchDayTour, LOCALE, {
            title: "大阪出發 城崎溫泉與香住螃蟹午餐一日遊",
            desc: "併團巴士一日遊，含螃蟹全餐午餐與城崎溫泉街自由時間；商品頁註明導遊以日語搭配翻譯機講解，泡湯費用另付",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "京都天橋立與伊根舟屋一日遊",
            desc: "併團巴士一日遊，含智恩寺、天橋立纜車與伊根舟屋周邊的自由時間，商品頁標示 07：30～18：30，伊根遊覽船為加購",
          }),
          withKlookLocale(himejiCastleKokoenGuidedTour, LOCALE, {
            title: "姬路城與好古園 3.5 小時導覽",
            desc: "從姬路出發，由導遊帶領參觀姬路城與庭園，適合自行搭火車前往姬路的旅客",
          }),
          withKlookLocale(kobeBeefHarbourKitanoDayTour, LOCALE, {
            title: "神戶一日遊（含神戶牛料理）：港灣摩天輪、北野、有馬溫泉、六甲山",
            desc: "費用已含神戶牛餐點的神戶環遊行程，原本需要另外預約的用餐已包含在內",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          廣域周遊券最適合的一日遊各有攻略：
          <Link href="/guides/attractions/kinosaki-onsen-day-trip" hrefLang="en" style={linkStyle}>城崎溫泉一日遊（英文）</Link>、
          <Link href="/zh-tw/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>天橋立與伊根一日遊</Link>與
          <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>姬路城一日遊（英文）</Link>。較短的周遊券請看{" "}
          <Link href="/zh-tw/guides/attractions/kansai-area-pass" style={linkStyle}>JR 關西地區鐵路周遊券</Link>攻略；可以用這張周遊券完成的 5 天行程，請看{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>關西 5 天行程（英文）</Link>。一張周遊券搭遍 JR 西日本，則是{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 西日本全地區鐵路周遊券（英文）</Link>。要繼續環遊四國的話，{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" hrefLang="en" style={linkStyle}>ALL SHIKOKU Rail Pass（英文）</Link>可搭 JR 四國與四國當地的電鐵；2026 年 12 月 1 日起售出的票為 3 日 ¥15,000、7 日 ¥23,000，含指定席。
          {" "}神戶的<Link href="/guides/attractions/kobe-suma-seaworld-tickets" hrefLang="en" style={linkStyle}>神戶須磨海洋世界（英文）</Link>成人依季節 ¥2,900–3,700，通常 10：00–18：00 開放。
          {" "}從姬路可以去<Link href="/guides/attractions/himeji-central-park-tickets" hrefLang="en" style={linkStyle}>姬路中央公園（英文）</Link>，有野生動物園與遊樂設施，成人門票依日期 ¥4,200–4,600。
        </p>
      }
      faq={[
        {
          q: "關西廣域鐵路周遊券多少錢？",
          a: `成人 ¥12,000、6～11 歲兒童 ¥6,000，連續 5 天。依 JR 西日本周遊券頁面，${CHECKED} 確認。`,
        },
        {
          q: "關西廣域鐵路周遊券划算嗎？",
          a: "5 天中有長程移動就划算：從大阪來回城崎溫泉按區間單獨購票要 ¥12,280，新大阪–岡山新幹線來回以 smartEX 價格計算為 ¥12,520，關西機場–京都–城崎溫泉–大阪–姬路–岡山–新大阪的環狀行程單獨購票要 ¥25,860。只去京都、大阪與奈良的話，關西地區鐵路周遊券（¥2,700–¥6,700）比較便宜。",
        },
        {
          q: "關西廣域鐵路周遊券的路線圖在哪裡？",
          a: "在 JR 西日本的關西廣域鐵路周遊券頁面上；本頁的車站表也依路線列出相同的範圍。範圍西到岡山、倉敷與高松，北到城崎溫泉、天橋立與鳥取，南到白濱與新宮，東到敦賀。",
        },
        {
          q: "關西廣域鐵路周遊券可以搭新幹線嗎？",
          a: "只能搭新大阪與岡山之間的山陽新幹線指定席，希望號與瑞穗號也包含在內。東海道新幹線（新大阪到京都、東京）與岡山以西的山陽新幹線不在範圍內，所以去廣島需要關西＆廣島地區鐵路周遊券。",
        },
        {
          q: "關西廣域鐵路周遊券可以搭關西機場的 HARUKA 嗎？",
          a: "可以。HARUKA 的指定席列在適用的特急之中，所以搭機場列車的那天可以當作 5 天中的第一天。",
        },
      ]}
      related={[
        { href: "/zh-tw/guides/attractions/kansai-area-pass", title: "JR 關西地區鐵路周遊券" },
        { href: "/guides/transport/kansai-thru-pass", title: "關西周遊卡（Kansai Thru Pass，已停售）與替代票券（英文）" },
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR 關西＆廣島地區鐵路周遊券（英文）" },
        { href: "/guides/transport/kansai-sanin-area-pass", title: "關西＆山陰地區鐵路周遊券 2026：價格、範圍與購買方式（英文）" },
        { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "城崎溫泉一日遊（英文）" },
      ]}
      banner={{
        title: "5 天走出關西核心區域",
        desc: "出發前先購買兌換券，抵達後持護照到 JR 西日本車站兌換。",
        label: "查看關西廣域鐵路周遊券 →",
      }}
    />
  );
}
