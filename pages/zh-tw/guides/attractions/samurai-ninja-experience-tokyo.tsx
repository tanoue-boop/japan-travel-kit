import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import SamuraiNinjaIntl, { L, MUSEUM_BASIC, X, checked, reread, teaChecked, type SamuraiNinjaCopy } from "../../../../components/SamuraiNinjaIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { skytreeTicket, tokyoSightseeingBusTour, tokyoSubwayTicket } from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { monthLabel } from "../../../../lib/i18n";

/**
 * Traditional Chinese edition of /guides/attractions/samurai-ninja-experience-tokyo (task
 * jtk-20261231-TR01). The same sections, tables, figures, check dates, source URLs and Klook /
 * GetYourGuide buttons as the English page; the layout is components/SamuraiNinjaIntl.tsx.
 *
 * Title: "東京武士體驗" with "忍者體驗" — the museum's own Traditional Chinese listing
 * (mai-ko.com "日本武士&忍者體驗"), livejapan.com/zh-tw and Taiwanese results write 武士體驗, 忍者體驗,
 * 手裏劍 and 殺陣; checked 30 Dec 2026.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo";
const CHECKED = checked(LOCALE);
const EN = "（英文）";

const TITLE = "東京武士體驗 2026：忍者體驗價格、時間與怎麼選";
const DESC =
  "東京武士體驗 2026：淺草博物館 60 分鐘 ¥3,000（3 歲起），忍者體驗 ¥5,700，武士刀課程 ¥9,000–¥14,000，以及在哪裡預訂。";

const copy: SamuraiNinjaCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: TITLE,
  h1: ["東京武士體驗與忍者體驗 2026：", "價格、時間與該預訂哪一種"],
  desc: DESC,
  trail: [...TRAIL_BASE["zh-tw"], { label: "東京武士體驗" }],
  updatedPrefix: (label) => `${label}更新`,
  heroSubtitle:
    "比較東京 7 種武士與忍者體驗的價格、時間、最低年齡與英語導覽，並依親子同行、武士刀課程或電影般的殺陣（武打動作），說明該預訂哪一種。",
  badges: ["官方價格", "3 歲起"],
  quick: {
    label: "快速解答",
    text: (
      <>
        最便宜的<strong>東京武士體驗</strong>是淺草武士忍者博物館（Samurai Ninja Museum Tokyo）60 分鐘的基本門票，<strong>¥3,000</strong>，
        包含英語導覽、手裏劍投擲體驗與穿著盔甲拍照，3 歲起即可參加；<strong>¥5,700–¥14,000</strong> 則可預訂同一間博物館的 2 小時忍者體驗、
        武士刀課程與 3 小時武士與忍者套裝。可在博物館官網、Klook 或 GetYourGuide 預訂。千駄谷的 SAMURAI&apos;ve 開設 60 分鐘的殺陣課程，
        成人每人 ¥11,000。兒童在博物館 3 歲起、武士刀道場 6 歲起、3 小時套裝 10 歲起可參加。價格依各業者官網，於 {CHECKED}確認。
      </>
    ),
    stats: [
      ["最便宜", "¥3,000，約 60 分鐘"],
      ["武士刀課程", "¥9,000 起"],
      ["最低年齡", "3 歲（道場 6 歲）"],
      ["地點", "淺草、千駄谷"],
    ],
    cta: "在 Klook 查看武士忍者博物館日期 →",
  },
  compare: {
    label: "比較",
    h2: "東京武士與忍者體驗要多少錢？",
    intro: (
      <>
        從博物館 1 小時 ¥3,000 到 3 小時武士刀與忍者訓練 ¥14,000。價差主要取決於實際持刀練習的時間：價格較低的方案是附動手體驗的導覽，
        價格較高的方案則是穿著袴進行的課程。
      </>
    ),
    headers: ["體驗", "類型", "成人價格", "時間", "最低年齡", "英語", "地點"],
    rows: [
      {
        name: "初次體驗推薦：武士忍者博物館 基本門票",
        kind: "博物館＋手裏劍＋盔甲拍照",
        price: "¥3,000",
        time: "約 60 分鐘（45–60）",
        age: "體驗 3 歲起，未滿 3 歲免費",
        english: "英語導覽（與其他旅客併團）",
        where: "西淺草（田原町站步行 2 分鐘）",
      },
      {
        name: "忍者體驗（適合親子）",
        kind: "忍者、手裏劍、吹箭",
        price: "¥5,700",
        time: "含導覽約 120 分鐘",
        age: "3 歲起，12 歲以下兒童價",
        english: "英語導覽",
        where: "淺草博物館",
      },
      {
        name: "武士刀體驗",
        kind: "武士刀、穿袴練習招式（型）",
        price: "¥9,000",
        time: "武士刀課程約 30 分鐘，另加導覽",
        age: "未滿 6 歲不可進入道場",
        english: "英語導覽",
        where: "淺草博物館",
      },
      {
        name: "親子超值套裝",
        kind: "武士刀＋殺陣＋忍者，共 6 項體驗",
        price: "¥12,000",
        time: "約 120 分鐘",
        age: "3 歲起，12 歲以下兒童價",
        english: "英語導覽",
        where: "淺草博物館",
      },
      {
        name: "武士與忍者體驗套裝",
        kind: "居合道基礎、殺陣、手裏劍、吹箭",
        price: "¥14,000",
        time: "約 180 分鐘",
        age: "10 歲起",
        english: "英語導覽",
        where: "淺草博物館",
      },
      {
        name: "博物館＋和服茶道套裝",
        kind: "含和服著裝與拍照時間",
        price: "¥9,000",
        time: "2.5–3 小時（60＋90 分鐘，步行 5 分鐘）",
        age: "7 歲起",
        english: "博物館導覽為英語",
        where: "淺草（兩個場地）",
      },
      {
        name: "SAMURAI've 殺陣課程",
        kind: "由舞台演員指導的武士殺陣",
        price: "成人 ¥11,000／12 歲以下 ¥8,800",
        time: "60 分鐘",
        age: "業者表示不限年齡",
        english: "英文預訂頁面",
        where: "千駄谷（北參道站步行 4 分鐘）",
      },
    ],
    note: (
      <>
        最後確認：{CHECKED}。價格為各業者公布的成人價格；博物館會在預訂日曆中顯示您所選日期的價格，3 月 16 日至 4 月 30 日、10 月 1–31 日與
        12 月 20 日至 1 月 5 日不可使用優惠券。資料來源：
      </>
    ),
    sourceLabels: ["基本門票", "忍者體驗", "武士刀體驗", "親子套裝", "武士與忍者套裝", "和服茶道套裝", "SAMURAI've"],
    end: "。",
  },
  where: {
    label: "哪一種適合您",
    h2: "東京武士體驗在哪裡預訂？",
    intro: (
      <>
        <strong>
          淺草的武士忍者博物館（¥3,000 起）可在官網、Klook 或 GetYourGuide 預訂；千駄谷的 SAMURAI&apos;ve（¥11,000）則在其英文預訂頁面預訂。
        </strong>
        第一次體驗建議選基本門票，想實際持刀練習建議選武士刀體驗，情侶或朋友若想體驗有編排的殺陣，建議選 SAMURAI&apos;ve。全部都在室內進行，下雨天也可以去。
      </>
    ),
    cta: "透過 Klook 預訂武士忍者博物館 →",
    cards: [
      {
        title: "以下情況選基本門票",
        desc: "想在淺草寺附近安排 1 小時室內行程。¥3,000 包含英語導覽參觀盔甲與武器、投擲手裏劍，以及自由穿上軟式盔甲拍照，3 歲以上兒童每一項都能參加。",
      },
      {
        title: "以下情況選武士刀課程",
        desc: "想實際拿刀練習，而不只是拿著刀拍照。¥9,000 的武士刀體驗會穿上袴，用仿製刀練習握刀、拔刀與招式（型）約 30 分鐘；3 小時 ¥14,000 的套裝另加有編排的對打殺陣，10 歲以上才能參加。",
      },
      {
        title: "以下情況選 SAMURAI've",
        desc: "想體驗電影般的殺陣，而不是參觀博物館。千駄谷的 60 分鐘課程由專業武士動作演員指導，最後有拍照時間，地點距離原宿比淺草更近。",
      },
    ],
  },
  kids: {
    label: "親子同行",
    h2: "哪一種武士體驗適合小朋友？",
    intro: (
      <>
        依孩子的年齡挑選：博物館的基本門票與親子忍者體驗 3 歲起、武士刀道場 6 歲起、3 小時套裝 10 歲起。博物館 12 歲以下適用兒童價。
      </>
    ),
    headers: ["孩子年齡", "預訂哪一種", "原因"],
    rows: [
      { age: "未滿 3 歲", pick: "由成人陪同，持基本門票入館", why: "入館免費，但未滿 3 歲不能參加忍者體驗。" },
      { age: "3–5 歲", pick: "基本門票或親子忍者體驗", why: "兩者都是 3 歲起；但未滿 6 歲不能參加武士刀課程，因為無法進入道場。" },
      { age: "6–9 歲", pick: "武士刀體驗或親子超值套裝", why: "已可進入道場；2 小時套裝另加使用安全仿製刀的殺陣。" },
      { age: "7 歲以上", pick: "博物館＋和服茶道套裝", why: "7 歲起可進入茶室，套裝含和服著裝。" },
      { age: "10 歲以上", pick: "3 小時武士與忍者套裝", why: "時間最長，含居合道基礎與有編排的對打殺陣，10 歲起可參加。" },
    ],
    note: (
      <>
        最後確認：{CHECKED}。年齡規定依{" "}
        <a href={MUSEUM_BASIC} {...X}>武士忍者博物館（Samurai Ninja Museum Tokyo）</a>各體驗頁面。
      </>
    ),
    more: (
      <>
        規劃整趟親子旅行，可參考
        <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en">東京親子行程{EN}</Link>，依天氣調整室內行程的日子；
        <Link href="/guides/attractions/tokyo-3-day-itinerary" hrefLang="en">東京三天行程{EN}</Link>把淺草排在第 2 天，博物館正好排在淺草寺與晴空塔之間。
      </>
    ),
  },
  booking: {
    label: "預訂",
    h2: "東京武士體驗什麼時候要預訂？",
    intro: (
      <>
        基本門票提前幾天預訂即可；武士刀課程或套裝建議在日期確定後立即預訂。博物館的基本門票可以現場購買，但建議預訂，4 月初與 11 月中旬尤其如此；
        套裝通常不接受現場報名。
      </>
    ),
    items: [
      <><strong>時間：</strong>導覽每天 9:00–18:30 進行。請至少在預訂時段前 5 分鐘抵達，遲到可能縮短體驗時間。</>,
      <><strong>額滿時段：</strong>日曆上無法選取的時段表示已額滿。沒有候補名單，有人取消後釋出的名額，會重新顯示在日曆上；淺草額滿時，博物館建議改去新宿分館。</>,
      <><strong>語言：</strong>導覽採英語併團方式，過程中不可替同行者翻譯；若有同行者需要翻譯，請預訂私人場次。</>,
      <><strong>行李：</strong>博物館無法寄放大型行李箱，請先使用車站的投幣式置物櫃。</>,
      <><strong>和服：</strong>在淺草參加 MAIKOYA 和服茶道後前來的旅客，可以穿著和服參加武士刀課程。</>,
    ],
    tea: (
      <>
        若想把武士刀課程與<Link href="/zh-tw/guides/attractions/tea-ceremony-japan">東京茶道體驗</Link>排在同一天，淺草有兩處步行可達的茶道體驗：
        雷門旁的 Chazen，體驗約 45 分鐘、費用 ¥3,500，淺草寺附近的 MAIKOYA 約 90 分鐘並含和服（{teaChecked(LOCALE)}於各場地官網確認）。
      </>
    ),
    access: (
      <>
        博物館距銀座線田原町站步行 2 分鐘、淺草站 8 分鐘，可以安排進
        <Link href="/guides/attractions/asakusa-kimono-rental" hrefLang="en">淺草和服一日遊{EN}</Link>，或在下午的
        <Link href="/guides/attractions/akihabara-anime-tour" hrefLang="en">秋葉原動漫導覽{EN}</Link>之前前往。東京其他景點請看
        <Link href="/zh-tw/guides/attractions/things-to-do-tokyo">東京自由行景點</Link>。
      </>
    ),
    cta: "在 Klook 查看武士忍者博物館日期 →",
  },
  faq: [
    {
      q: "東京的武士體驗可以在哪裡預訂？",
      a: `可在淺草的武士忍者博物館（田原町站步行 2 分鐘）體驗，透過博物館官網、Klook 或 GetYourGuide 預訂；基本門票約 60 分鐘 ¥3,000。若想體驗電影般的殺陣，千駄谷的 SAMURAI've 在英文頁面接受預訂，成人 ¥11,000。${CHECKED}確認；博物館價格於 ${reread(LOCALE)}再次確認。`,
    },
    {
      q: "東京武士體驗要多少錢？",
      a: `淺草武士忍者博物館的成人價格：基本門票 ¥3,000、親子忍者體驗 ¥5,700、武士刀體驗 ¥9,000、3 小時武士與忍者套裝 ¥14,000。千駄谷 SAMURAI've 的 60 分鐘殺陣課程成人 ¥11,000、12 歲以下 ¥8,800。價格依各業者官網，於 ${CHECKED}確認。`,
    },
    {
      q: "武士與忍者體驗需要多久？",
      a: "博物館基本門票約 60 分鐘（依人潮 45 到 60 分鐘），親子忍者體驗含導覽約 120 分鐘，武士與忍者套裝約 180 分鐘。SAMURAI've 的課程為 60 分鐘，請提早約 15 分鐘抵達。",
    },
    {
      q: "武士與忍者體驗幾歲可以參加？",
      a: "博物館的基本門票與親子忍者體驗 3 歲起，12 歲以下適用兒童價；未滿 3 歲免費，但不參加體驗。未滿 6 歲不能進入武士刀道場，和服茶道套裝 7 歲起，3 小時套裝 10 歲起。",
    },
    {
      q: "東京的武士體驗會用真刀嗎？",
      a: "不會。博物館所有課程都使用模型與仿製武器，博物館 FAQ 也說明，出借真正的日本刀供娛樂或練習是違法的。若想要真刀，博物館商店有販售附鑑定的刀，但課程中不會使用。",
    },
    {
      q: "武士或忍者體驗需要提前預訂嗎？",
      a: "武士刀課程與套裝需要，通常不接受現場報名。基本門票可以現場購買，但博物館建議預訂，4 月初與 11 月中旬尤其如此。日曆上無法選取的時段表示已額滿，且沒有候補名單。",
    },
  ],
  gyg: {
    heading: "GetYourGuide 上的武士與忍者體驗",
    intro:
      "這些都是由導覽員帶領的指定時段體驗，雨天午後的場次容易額滿，您想要的時段可能已經沒有名額。GetYourGuide 上有武士忍者博物館的淺草館與新宿館，也有適合兒童的訓練方案；在那裡預訂時，預訂時也請仔細確認最低參加年齡。",
    title: "東京武士與忍者體驗",
    what: "GetYourGuide 上東京的武士與忍者體驗，博物館導覽與動手訓練都有",
  },
  outside: (
    <>
      東京以外，另有兩座江戶時代主題樂園的介紹：
      <Link href="/guides/attractions/edo-wonderland-tickets" hrefLang="en" style={L}>日光江戶村（Edo Wonderland）{EN}</Link>，以及京都的
      <Link href="/guides/attractions/toei-kyoto-studio-park-tickets" hrefLang="en" style={L}>東映太秦映畫村{EN}</Link>。
    </>
  ),
  iga: (
    <>
      三重縣的<Link href="/guides/attractions/iga-ninja-museum-tickets" hrefLang="en" style={L}>伊賀流忍者博物館{EN}</Link>
      可以參觀真正的忍者機關屋（成人 ¥1,000，忍者表演 ¥600）。
    </>
  ),
  related: [
    { href: "/guides/attractions/akihabara-anime-tour", title: "秋葉原動漫導覽（2026）：導覽行程、店家營業時間與交通（英文）" },
    { href: "/guides/attractions/asakusa-kimono-rental", title: "淺草和服租借（2026）：歸還時間、髮型與拍照地點（英文）" },
    { href: "/guides/attractions/tsukiji-market-food-tour", title: "築地市場美食導覽（2026）：營業時間、必吃美食與行程怎麼選（英文）" },
    { href: "/zh-tw/guides/attractions/things-to-do-tokyo", title: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去" },
    { href: "/zh-tw/guides/attractions/tokyo-go-kart", title: "東京卡丁車價格 2026：各店費用與台灣駕照譯本" },
    { href: "/guides/attractions/kimono-rental-japan", title: "日本和服租借 2026：價格、去哪裡租與預訂方式（英文）" },
    { href: "/zh-tw/guides/attractions/tea-ceremony-japan", title: "東京茶道體驗 2026：10 個地點價格與時間比較" },
    { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
    { href: "/guides/attractions/sumo-tokyo-tickets", title: "東京相撲（2026）：大相撲門票與晨間練習參觀（英文）" },
    { href: "/zh-tw/guides/transport/tokyo-transportation", title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較" },
  ],
  banner: {
    title: "走進日本武士的歷史",
    desc: "無論是適合親子的博物館體驗，還是親手拿刀的課程，東京這些全年開放的室內體驗都很容易排進行程。比較各種方案、確認年齡限制，並提前預訂時段。",
    cta: "查看武士與忍者體驗 →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwSamuraiNinjaExperienceTokyoPage({ updated }: { updated: PageUpdated }) {
  return (
    <SamuraiNinjaIntl
      copy={copy}
      updated={updated}
      updatedLabel={monthLabel(updated.iso, LOCALE)}
      tourPicks={
        <KlookTourPicks
          heading="同一天在淺草周邊"
          intro="博物館距淺草寺只要幾分鐘，很適合安排在附近行程的前後。您所選日期的最新價格，請打開商品頁面查看。"
          tours={[
            withKlookLocale(skytreeTicket, LOCALE, {
              title: "東京晴空塔門票",
              desc: "350 樓天望甲板的指定時段門票，同一個商品頁也能加購 450 樓套票",
            }),
            withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
              title: "東京觀光巴士一日遊",
              desc: "由導遊帶領遊覽皇居庭園、淺草與東京晴空塔，提供多語言語音導覽。",
            }),
            withKlookLocale(tokyoSubwayTicket, LOCALE, {
              title: "東京地鐵票 Tokyo Subway Ticket（24／48／72 小時）",
              desc: "東京 Metro 及都營地下鐵全線皆可不限次數搭乘，抵達後領取，不必排隊購票。",
            }),
          ]}
        />
      }
    />
  );
}
