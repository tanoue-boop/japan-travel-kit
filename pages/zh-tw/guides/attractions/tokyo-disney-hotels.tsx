import Link from "next/link";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import TokyoDisneyHotelsIntl, {
  ACCESS_BUS_URL,
  CANCEL_FAQ_URL,
  DEPOSIT_FAQ_URL,
  DH_PRIVILEGE_URL,
  GUIDE_URL,
  HANEDA_LINE_URL,
  HANEDA_TIMETABLE_URL,
  HAPPY_ENTRY_URL,
  HOTEL_URL,
  L,
  NARITA_LINE_URL,
  NARITA_TIMETABLE_URL,
  PRIVILEGE_URL,
  RAILWAY_URL,
  RESERVATION_URL,
  RESORT_LINE_URL,
  TICKET_URL,
  dates,
  type TokyoDisneyHotelsCopy,
} from "../../../../components/TokyoDisneyHotelsIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import {
  disneyAmbassadorHotelKlook,
  hiltonTokyoBayKlook,
  luggageDeliveryCards,
  sheratonGrandeTokyoBayKlook,
  tokyoDisneyCelebrationHotelKlook,
  tokyoDisneyHotelsTripPrep,
  tokyoDisneylandHotelKlook,
  tokyoDisneySeaMiraCostaKlook,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Traditional Chinese (zh-tw) edition of /guides/attractions/tokyo-disney-hotels (task
 * jtk-20270102-TR02): the same blocks, tables (16 hotels, 8 benefit rows, 9 Good Neighbor Hotels,
 * 6 Klook hotels, 13 bus stops, 7 booking rows), FAQ (5) and Klook / Trip.com / Agoda buttons as the
 * English page, in the same order; the layout is components/TokyoDisneyHotelsIntl.tsx. Every
 * figure, date and source is the English page's.
 *
 * Hotel and category names as the resort's own Traditional Chinese site writes them
 * (tokyodisneyresort.jp/tc, read 2 Jan 2027): 迪士尼飯店（奢華型／麗緻型／舒適型／經濟型）,
 * 東京迪士尼度假區公認飯店, 好夥伴飯店, 好鄰居飯店, 歡樂入園, 迪士尼度假區巡遊巴士, 迪士尼度假區線,
 * 海濱站, the six Disney Hotels and six Official Hotels by their tc names; Partner Hotels and Good
 * Neighbor Hotels in English as on the tc site (except 相鐵 Grand Fresa 東京灣有明). Title term:
 * 東京迪士尼飯店 (vivianexplore.tw, fun-japan.jp/tw, trvlogue.com/zh-Hant). Klook ad id: the spare
 * list in data/klook-adids.json was empty, so the page publishes on the ?aid=119070 fallback.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/tokyo-disney-hotels";
const D = dates(LOCALE);
const EN = "（英文）";

const TICKETS = "/zh-tw/guides/attractions/tokyo-disney-tickets";
const SEA_TICKETS = "/zh-tw/guides/attractions/tokyo-disneysea-tickets";
const AIRPORT = "/zh-tw/guides/transport/tokyo-airport-transfer";
const LIMO = "/guides/transport/tokyo-airport-limousine-bus";
const KIDS = "/guides/attractions/tokyo-itinerary-with-kids";
const STAY_TOKYO = "/guides/attractions/where-to-stay-in-tokyo";

const src = (...urls: string[]) => urls.join(", ");

const official = "免費接駁巴士至海濱站，再轉搭迪士尼度假區線（¥300）";
const officialPerk = "事先聯絡飯店即可在飯店購買樂園門票；無歡樂入園";

const TRIP_PREP_ZH_TW: Partial<KlookTripPrepItem>[] = [
  {
    label: "東京迪士尼度假區周邊飯店",
    ctaLabel: "查看迪士尼周邊飯店 →",
    why: "若上面的飯店在您的日期已客滿，這裡列出度假區周邊的其他飯店，包括公認飯店與好夥伴飯店。",
  },
  {
    label: "東京迪士尼度假區一日護照（迪士尼樂園或迪士尼海洋）",
    ctaLabel: "查看一日護照 →",
    why: "客房不含樂園門票，而且每張門票都只限一個樂園、一個日期，因此日期一開放就請立即購票。",
  },
  {
    label: "羽田機場利木津巴士",
    ctaLabel: "查看羽田巴士 →",
    why: "羽田的商品頁把東京迪士尼度假區列為目的地之一，行李放進巴士行李艙，就能直接抵達度假區。",
  },
  {
    label: "成田機場利木津巴士",
    ctaLabel: "查看利木津巴士 →",
    why: "從成田出發，同一家業者的巴士也可把行李放進行李艙。各路線的目的地不同，請確認您搭乘日期的停靠站一覽。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "門票 QR 碼、Disney Premier Access 與接駁巴士時刻都在手機的官方 App 裡，因此第一天早上就需要行動數據。",
  },
  {
    label: "行李配送（東京的機場 ⇒ 東京迪士尼樂園周邊飯店，當日送達）",
    ctaLabel: "查看迪士尼周邊飯店配送 →",
    why: "抵達當天在機場交出行李，當天就會送到東京迪士尼樂園周邊的飯店，您可以不帶行李直接前往樂園。請在商品頁確認機場收件時間，以及您的飯店是否在配送範圍內。",
    guide: { href: "/guides/transport/japan-luggage-delivery", label: `行李配送使用方式${EN} →` },
  },
];

const tripPrepItems: KlookTripPrepItem[] = [...tokyoDisneyHotelsTripPrep, luggageDeliveryCards.tokyoDisneyHotels].map((item, i) =>
  withKlookLocale(item, LOCALE, TRIP_PREP_ZH_TW[i] ?? {}),
);

const tours = [
  withKlookLocale(tokyoDisneylandHotelKlook, LOCALE, {
    title: "東京迪士尼樂園大飯店",
    desc: "度假區官方網站所列離東京迪士尼樂園入口最近的迪士尼飯店",
  }),
  withKlookLocale(tokyoDisneySeaMiraCostaKlook, LOCALE, {
    title: "東京迪士尼海洋觀海景大飯店",
    desc: "位於東京迪士尼海洋園內的迪士尼飯店，迪士尼樂園與迪士尼海洋都可使用歡樂入園",
  }),
  withKlookLocale(disneyAmbassadorHotelKlook, LOCALE, {
    title: "迪士尼大使大飯店",
    desc: "可搭乘直達兩座樂園的免費「迪士尼度假區巡遊巴士」的迪士尼飯店",
  }),
  withKlookLocale(tokyoDisneyCelebrationHotelKlook, LOCALE, {
    title: "東京迪士尼樂祥飯店",
    desc: "位於新浦安的經濟型迪士尼飯店，搭免費接駁巴士到樂園約 20 分鐘",
  }),
  withKlookLocale(hiltonTokyoBayKlook, LOCALE, {
    title: "希爾頓東京灣大飯店",
    desc: "度假區內 6 間公認飯店之一，有免費接駁巴士到海濱站",
  }),
  withKlookLocale(sheratonGrandeTokyoBayKlook, LOCALE, {
    title: "東京灣喜來登大飯店",
    desc: "度假區內 6 間公認飯店之一，有免費接駁巴士到海濱站",
  }),
];

const copy: TokyoDisneyHotelsCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "東京迪士尼飯店 2026：迪士尼、公認、好夥伴飯店 16 間",
  h1: "東京迪士尼飯店 2026：迪士尼飯店、公認飯店、好夥伴飯店 16 間比較",
  desc: "東京迪士尼飯店 2026：東京迪士尼樂園周邊的迪士尼、公認、好夥伴、好鄰居飯店共 25 間，比較歡樂入園、免費接駁巴士、開放預訂日與訂金。",
  trail: [...TRAIL_BASE["zh-tw"], { label: "東京迪士尼飯店" }],
  updatedPrefix: (label) => `更新於 ${label}`,
  heroSubtitle:
    "度假區以四種類型介紹的 25 間飯店：最近的 16 間每間一列（如何前往樂園、能否提早入園、是否為機場巴士停靠站），另外整理 9 間好鄰居飯店。",
  badges: ["官方網站的飯店分類", "羽田與成田巴士停靠站", "開放預訂日"],
  lead: (
    <>
      東京迪士尼度假區以四種類型介紹 25 間<strong>東京迪士尼飯店</strong>：迪士尼飯店 6 間、度假區內的東京迪士尼度假區公認飯店（Official Hotel）6 間、新浦安的好夥伴飯店（Partner Hotel）4 間，以及東京市區與千葉的好鄰居飯店（Good Neighbor Hotel）9 間。只有 6 間迪士尼飯店可使用歡樂入園（Happy Entry），比一般遊客提早 15 分鐘進入東京迪士尼樂園（觀海景大飯店與夢幻泉鄉大飯店的住客也可提早 5～15 分鐘進入迪士尼海洋）；其餘 19 間有免費接駁巴士，好鄰居飯店的住客須在飯店預約座位。在
      <strong>東京迪士尼樂園附近的飯店</strong>
      中，去迪士尼海洋選觀海景大飯店，去迪士尼樂園選東京迪士尼樂園大飯店，想以較低價格住在度假區內選公認飯店，預算優先則選 15 分鐘車程的好夥伴飯店。最近的 16 間中有 11 間是羽田機場利木津巴士（¥1,300）與成田機場利木津巴士（¥2,900）的停靠站。資料查核自 tokyodisneyresort.jp（{D.fresh}）與 limousinebus.co.jp（{D.own}）。
    </>
  ),
  quick: {
    label: "先看結論",
    stats: [
      ["整體最推薦", "迪士尼飯店"],
      ["以較低價格住在度假區內", "公認飯店"],
      ["迪士尼海洋＋羽田", "觀海景大飯店"],
      ["迪士尼飯店開放預訂", "4 個月前 11:00（日本時間）"],
    ],
    text: (
      <>
        <strong>簡單來說：</strong>帶小孩或想提早入園選迪士尼飯店，想以較低價格住在度假區內選公認飯店，預算優先則選樂祥飯店、新浦安或東京車站周邊。
      </>
    ),
    ctas: ["在 Klook 比較迪士尼周邊飯店 →", "查看東京迪士尼樂園大飯店 →"],
  },
  all: {
    label: "最近的 16 間飯店",
    h2: "東京迪士尼樂園附近有哪些飯店？16 間完整比較",
    intro: (
      <>
        共 16 間：位於樂園內或樂園旁的迪士尼飯店 6 間、度假區內的公認飯店 6 間，以及約 15 分鐘車程、位於新浦安的好夥伴飯店 4 間，依度假區的介紹順序排列。距離較遠的 9 間好鄰居飯店另列於下方表格。巴士欄是搭乘機場利木津巴士從第 1 航廈直達該飯店停靠站、不需轉乘的分鐘數。不確定時請看第一列。
      </>
    ),
    headers: ["飯店", "類型", "前往樂園", "羽田巴士", "成田巴士", "優惠"],
    verdict: [
      "不確定時",
      "依類型選擇",
      "迪士尼海洋選觀海景大飯店，迪士尼樂園選東京迪士尼樂園大飯店；想以較低價格住在度假區內選公認飯店；預算優先又想搭直達接駁巴士選好夥伴飯店",
      "樂祥飯店以外的迪士尼飯店與公認飯店",
      "同樣 11 間",
      "只有迪士尼飯店可使用歡樂入園",
    ],
    rows: [
      [
        "東京迪士尼海洋夢幻泉鄉大飯店",
        "迪士尼飯店（奢華型：豪華館 Grand Chateau；麗緻型：夢幻館 Fantasy Chateau）",
        "步行：位於東京迪士尼海洋園內",
        "停靠，48 分鐘",
        "停靠，78 分鐘",
        "歡樂入園：迪士尼樂園提早 15 分鐘，迪士尼海洋提早 5～15 分鐘",
      ],
      ["東京迪士尼樂園大飯店", "迪士尼飯店（麗緻型）", "步行：離迪士尼樂園入口最近的飯店", "停靠，38 分鐘", "停靠，68 分鐘", "歡樂入園：迪士尼樂園提早 15 分鐘"],
      [
        "迪士尼大使大飯店",
        "迪士尼飯店（麗緻型）",
        "免費直達兩座樂園的「迪士尼度假區巡遊巴士」",
        "停靠，28 分鐘（第一個飯店停靠站）",
        "停靠，58 分鐘",
        "歡樂入園：迪士尼樂園提早 15 分鐘",
      ],
      [
        "東京迪士尼海洋觀海景大飯店",
        "迪士尼飯店（麗緻型）",
        "步行：位於東京迪士尼海洋園內",
        "停靠，33 分鐘",
        "停靠，63 分鐘",
        "歡樂入園：迪士尼樂園提早 15 分鐘，迪士尼海洋提早 5～15 分鐘",
      ],
      [
        "東京迪士尼度假區玩具總動員飯店",
        "迪士尼飯店（舒適型）",
        "從海濱站搭迪士尼度假區線（¥300）",
        "停靠，53 分鐘",
        "停靠，83 分鐘",
        "歡樂入園：迪士尼樂園提早 15 分鐘",
      ],
      ["東京迪士尼樂祥飯店", "迪士尼飯店（經濟型）", "免費接駁巴士約 20 分鐘", "不停靠", "不停靠", "歡樂入園：迪士尼樂園提早 15 分鐘"],
      ["東京灣喜來登大飯店", "公認飯店", official, "停靠，51 分鐘", "停靠，81 分鐘", officialPerk],
      ["希爾頓東京灣大飯店", "公認飯店", official, "停靠，55 分鐘", "停靠，85 分鐘", officialPerk],
      ["舞濱豪景酒店", "公認飯店", official, "停靠，43 分鐘", "停靠，73 分鐘", officialPerk],
      ["東京灣舞濱日航大酒店", "公認飯店", official, "停靠，45 分鐘", "停靠，75 分鐘", officialPerk],
      ["東京灣大倉飯店", "公認飯店", official, "停靠，52 分鐘", "停靠，82 分鐘", officialPerk],
      ["東京灣舞濱酒店 琺爾斯特度假村", "公認飯店", official, "停靠，42 分鐘", "停靠，72 分鐘", officialPerk],
      ...["Urayasu Brighton Hotel Tokyo Bay", "Hotel Emion Tokyo Bay", "Oriental Hotel Tokyo Bay", "Mitsui Garden Hotel PRANA Tokyo Bay"].map(
        (hotel): [string, string, string, string, string, string] => [
          hotel,
          "好夥伴飯店（新浦安）",
          "免費接駁巴士直達兩座樂園，約 15 分鐘",
          "不停靠",
          "不停靠",
          "樂園門票只能透過住宿方案購買；無歡樂入園",
        ],
      ),
    ],
    note: (
      <>
        <strong>最後查核：{D.own}</strong>｜資料來源：{src(GUIDE_URL, PRIVILEGE_URL, HAPPY_ENTRY_URL, RESORT_LINE_URL, HANEDA_TIMETABLE_URL, NARITA_TIMETABLE_URL)}。巴士分鐘數依 2026 年 12 月 8 日從第 1 航廈出發的羽田 11:05 班次與成田 9:40 班次，業者表示為預估時間。¥300 是迪士尼度假區線的成人單程票價（兒童 ¥150）。接駁巴士所需時間依交通狀況而異。飯店名單於 {D.fresh} 再次查核。
      </>
    ),
    ctas: ["在 Klook 查看東京迪士尼飯店 →", "在 Trip.com 查看迪士尼周邊飯店 →", "在 Agoda 查看迪士尼周邊飯店 →"],
    ctaNote: (
      <>
        價格與空房以各網站為準，並依日期變動。Trip.com 與 Agoda 會開啟浦安（東京迪士尼度假區／舞濱）的飯店列表。
      </>
    ),
  },
  benefits: {
    label: "歡樂入園與優惠",
    h2: "迪士尼飯店有哪些優惠（歡樂入園）？",
    intro: (
      <>
        只有 6 間迪士尼飯店可使用歡樂入園：比一般遊客提早 15 分鐘進入東京迪士尼樂園，觀海景大飯店與夢幻泉鄉大飯店的住客也可提早 5～15 分鐘進入東京迪士尼海洋；此外，即使官方網站已售罄，住客仍可購買住宿期間的樂園門票。下表依度假區為各類型列出的優惠比較四種類型，不含代售業者的資訊。
      </>
    ),
    headers: ["優惠", "迪士尼飯店（6 間）", "公認飯店（6 間）", "好夥伴飯店（4 間）", "好鄰居飯店（9 間）"],
    rows: [
      ["簡單來說", "提早入園，離樂園最近", "位於度假區內，不能提早入園", "直達接駁巴士約 15 分鐘", "須預約接駁巴士的市區飯店"],
      [
        "間數與位置",
        "6 間：迪士尼海洋園內 2 間、迪士尼樂園入口旁 1 間，樂祥飯店約 20 分鐘車程",
        "度假區內 6 間",
        "新浦安 4 間",
        "新宿、江東／墨田、台場／有明、千葉／幕張共 9 間",
      ],
      [
        "歡樂入園（提早入園）",
        "有：6 間皆可提早 15 分鐘進入迪士尼樂園；觀海景大飯店與夢幻泉鄉大飯店的住客可提早 5～15 分鐘進入迪士尼海洋",
        "無",
        "無",
        "無",
      ],
      [
        "在飯店購買樂園門票",
        "可以：住宿期間的門票，網路售罄時也能購買",
        "可以：須事先聯絡飯店",
        "只限含門票或購票權利的住宿方案",
        "只限含門票或購票權利的住宿方案",
      ],
      [
        "免費接駁巴士",
        "大使大飯店：直達的「迪士尼度假區巡遊巴士」；樂祥飯店：接駁巴士；其他飯店步行或搭單軌電車",
        "搭「迪士尼度假區巡遊巴士」到海濱站，再轉搭迪士尼度假區線（¥300）",
        "直達兩座樂園的巴士總站，不需預約",
        "直達兩座樂園的巴士總站，須在飯店預約座位",
      ],
      [
        "從 JR 舞濱站寄送行李",
        "優惠頁面未記載",
        "在 Welcome Center 的飯店櫃檯辦理行李配送",
        "在 Bon Voyage 櫃檯辦理，每件 ¥800",
        "優惠頁面未記載",
      ],
      [
        "專用入園口",
        "歡樂入園專用入口；直通迪士尼海洋的 Grand Chateau Gateway 與 Fantasy Springs 入口",
        "無",
        "無",
        "無",
      ],
      ["機場利木津巴士停靠站", "6 間中的 5 間（樂祥飯店除外）", "6 間全部", "無", "不是度假區路線的停靠站"],
    ],
    note: (
      <>
        <strong>最後查核：{D.fresh}</strong>｜資料來源：{src(GUIDE_URL, PRIVILEGE_URL, HAPPY_ENTRY_URL, DH_PRIVILEGE_URL)}。歡樂入園在入住當天以外的住宿期間每天都可使用，4 歲以上的住客每人發給 1 張通行證；仍須另購樂園門票，度假區也不保證在樂園內多出 15 分鐘。截至 2026 年 11 月 24 日，2027 年 1 月 12 日觀海景大飯店、夢幻館與樂祥飯店的住客無法在迪士尼樂園使用歡樂入園。機場巴士停靠站依 2026 年 12 月 8 日的時刻表。
      </>
    ),
    ctas: ["在 Klook 比較迪士尼周邊飯店 →", "Trip.com →", "Agoda →"],
  },
  types: {
    label: "迪士尼、公認、好夥伴、好鄰居",
    h2: "好鄰居飯店是什麼？四種類型有何不同？",
    intro: (
      <>
        好鄰居飯店是位於新宿、江東／墨田、台場／有明、千葉／幕張的 9 間市區飯店，有在飯店預約的免費接駁巴士。其他三種類型的差別在距離與優惠：迪士尼飯店位於樂園內或樂園旁，可提早入園；公認飯店位於度假區內，搭免費接駁巴士加單軌電車前往樂園；好夥伴飯店位於 15 分鐘車程的新浦安，搭直達接駁巴士。
      </>
    ),
    disney: {
      h3: "迪士尼飯店（6 間）：提早入園值得多付錢嗎？",
      text: (
        <>
          如果您想把握進園後的最初幾分鐘，就值得。6 間都可使用歡樂入園提早 15 分鐘進入東京迪士尼樂園，觀海景大飯店與夢幻泉鄉大飯店還可提早 5～15 分鐘進入迪士尼海洋。即使官方網站已售罄，住客也能在飯店購買住宿期間的樂園門票。
        </>
      ),
      ctas: ["迪士尼飯店：觀海景大飯店 →", "迪士尼飯店：東京迪士尼樂園大飯店 →", "羽田機場利木津巴士 →", "使用迪士尼 App 的日本 eSIM →"],
    },
    official: {
      h3: "公認飯店（6 間）：能以較低價格住在度假區內嗎？",
      text: (
        <>
          公認飯店位於度假區內，但不能提早入園。免費的「迪士尼度假區巡遊巴士」開往海濱站，再轉搭迪士尼度假區線（成人 ¥300），即可在各樂園前下車。6 間都是羽田與成田機場利木津巴士的停靠站。
        </>
      ),
      ctas: ["公認飯店：希爾頓東京灣大飯店 →", "公認飯店：東京灣喜來登大飯店 →", "成田機場利木津巴士 →", "日本 eSIM →"],
    },
    partner: {
      h3: "好夥伴飯店（4 間）：新浦安有多遠？",
      text: (
        <>
          搭直達兩座樂園巴士總站的免費接駁巴士約 15 分鐘，不需預約，也不必轉搭單軌電車。沒有歡樂入園，在飯店只能透過住宿方案購買樂園門票。機場利木津巴士不停靠這裡，因此從機場請搭到樂園停靠站或 JR 舞濱站，再以每件 ¥800 把行李寄送到飯店。
        </>
      ),
      ctas: ["好夥伴飯店：新浦安 →", "羽田機場利木津巴士 →", "日本 eSIM →"],
      note: (
        <>
          <strong>最後查核：{D.own}</strong>｜資料來源：{src(GUIDE_URL, PRIVILEGE_URL, DH_PRIVILEGE_URL, RESORT_LINE_URL)}。
        </>
      ),
    },
    neighbor: {
      h3: "好鄰居飯店（9 間）：有哪些飯店？",
      text: (
        <>
          分布在四個區域的 9 間飯店，都有直達兩座樂園巴士總站的免費接駁巴士。座位有限，須在櫃檯或行李服務台預約（部分飯店也可事先以電話預約）。適合在東京停留較久、只去樂園一兩天的行程；沒有歡樂入園，在飯店只能透過住宿方案購買樂園門票。
        </>
      ),
      headers: ["飯店", "區域", "前往樂園的接駁巴士"],
      verdict: ["9 間全部", "新宿、江東／墨田、台場／有明、千葉／幕張", "免費，須預約；無歡樂入園"],
      rows: [
        ["Keio Plaza Hotel Tokyo", "新宿"],
        ["Dai-ichi Hotel Ryogoku", "江東／墨田"],
        ["Tobu Hotel Levant Tokyo", "江東／墨田"],
        ["Hotel East21 Tokyo", "江東／墨田"],
        ["Hilton Tokyo Odaiba", "台場／有明"],
        ["相鐵 Grand Fresa 東京灣有明", "台場／有明"],
        ["Tokyo Bay Ariake Washington Hotel", "台場／有明"],
        ["Keisei Hotel Miramare", "千葉／幕張"],
        ["Hotel New Otani Makuhari", "千葉／幕張"],
      ].map(([hotel, area]): [string, string, string] => [hotel, area, "免費，須預約"]),
      note: (
        <>
          <strong>最後查核：{D.fresh}</strong>｜資料來源：{src(HOTEL_URL, GUIDE_URL, PRIVILEGE_URL)}。飯店依度假區地圖的順序排列。接駁巴士的運行時間由各飯店決定，並非每輛巴士都有好鄰居飯店標誌。
        </>
      ),
      ctas: ["在 Klook 查看東京飯店 →", "在 Trip.com 查看東京飯店 →", "在 Agoda 查看東京飯店 →"],
      more: (
        <>
          如果您要先選東京的住宿區域，
          <Link href={STAY_TOKYO} hrefLang="en" style={L}>
            東京住宿區域指南{EN}
          </Link>
          依路線與機場比較了各區域。
        </>
      ),
    },
  },
  closest: {
    label: "迪士尼海洋",
    h2: "離迪士尼海洋最近的東京迪士尼飯店是哪間？",
    intro: (
      <>
        是建在東京迪士尼海洋園內的觀海景大飯店與夢幻泉鄉大飯店；東京迪士尼樂園則是離入口最近的東京迪士尼樂園大飯店。下表 6 間飯店可在 Klook 預訂，價格依日期變動，請在 Klook 查看您日期的價格。各日期的樂園門票價格請見
        <Link href={SEA_TICKETS} style={L}>
          東京迪士尼海洋門票
        </Link>
        。
      </>
    ),
    headers: ["飯店", "類型", "前往樂園的方式"],
    verdict: ["離迪士尼海洋最近", "迪士尼飯店", "觀海景大飯店（Klook）或夢幻泉鄉大飯店（度假區官方網站）：兩間都在園內"],
    rows: [
      ["東京迪士尼樂園大飯店", "迪士尼飯店", "離東京迪士尼樂園入口最近的飯店"],
      ["東京迪士尼海洋觀海景大飯店", "迪士尼飯店", "位於東京迪士尼海洋園內"],
      ["迪士尼大使大飯店", "迪士尼飯店", "免費直達兩座樂園的接駁巴士"],
      ["東京迪士尼樂祥飯店", "迪士尼飯店（經濟型）", "搭免費接駁巴士約 20 分鐘"],
      ["希爾頓東京灣大飯店", "公認飯店", "免費接駁巴士至海濱站，再轉搭迪士尼度假區線"],
      ["東京灣喜來登大飯店", "公認飯店", "免費接駁巴士至海濱站，再轉搭迪士尼度假區線"],
    ],
    note: (
      <>
        <strong>最後查核：{D.own}</strong>｜資料來源：{GUIDE_URL}。玩具總動員飯店與夢幻泉鄉大飯店在本站沒有登錄的 Klook 頁面，因此未列入表中，請在度假區官方網站預訂。
      </>
    ),
    ctas: ["東京迪士尼樂園大飯店 →", "迪士尼大使大飯店 →", "迪士尼海洋周邊飯店 →"],
    mapLabel: "東京迪士尼度假區",
  },
  airportStops: {
    label: "羽田與成田",
    h2: "從羽田機場出發，哪間迪士尼飯店最方便？",
    intro: (
      <>
        迪士尼大使大飯店。它是羽田－東京迪士尼度假區機場利木津巴士的第一個飯店停靠站，從第 1 航廈出發 28 分鐘；去迪士尼海洋則是位於園內的觀海景大飯店，33 分鐘。巴士車資成人 ¥1,300（兒童 ¥650），依序繞行 5 間迪士尼飯店與 6 間公認飯店。成田巴士（¥2,900，兒童 ¥1,450）也以相同順序停靠相同站點。
      </>
    ),
    headers: ["停靠站（依停靠順序）", "類型", "從羽田第 1 航廈", "從成田第 1 航廈"],
    verdict: ["最方便", "迪士尼飯店", "大使大飯店 28 分鐘；迪士尼海洋選觀海景大飯店 33 分鐘", "大使大飯店 58 分鐘；觀海景大飯店 63 分鐘"],
    rows: [
      ["東京迪士尼樂園（樂園）", "樂園巴士停靠站", "25 分鐘", "56 分鐘"],
      ["迪士尼大使大飯店", "迪士尼飯店", "28 分鐘", "58 分鐘"],
      ["東京迪士尼海洋（樂園）", "樂園巴士停靠站", "31 分鐘", "61 分鐘"],
      ["東京迪士尼海洋觀海景大飯店", "迪士尼飯店，位於迪士尼海洋園內", "33 分鐘", "63 分鐘"],
      ["東京迪士尼樂園大飯店", "迪士尼飯店", "38 分鐘", "68 分鐘"],
      ["東京灣舞濱酒店 琺爾斯特度假村", "公認飯店", "42 分鐘", "72 分鐘"],
      ["舞濱豪景酒店", "公認飯店", "43 分鐘", "73 分鐘"],
      ["東京灣舞濱日航大酒店", "公認飯店", "45 分鐘", "75 分鐘"],
      ["東京迪士尼海洋夢幻泉鄉大飯店", "迪士尼飯店，位於迪士尼海洋園內", "48 分鐘", "78 分鐘"],
      ["東京灣喜來登大飯店", "公認飯店", "51 分鐘", "81 分鐘"],
      ["東京灣大倉飯店", "公認飯店", "52 分鐘", "82 分鐘"],
      ["東京迪士尼度假區玩具總動員飯店", "迪士尼飯店", "53 分鐘", "83 分鐘"],
      ["希爾頓東京灣大飯店", "公認飯店", "55 分鐘", "85 分鐘"],
    ],
    note: (
      <>
        <strong>最後查核：{D.own}</strong>｜資料來源：{src(HANEDA_LINE_URL, HANEDA_TIMETABLE_URL, NARITA_LINE_URL, NARITA_TIMETABLE_URL, ACCESS_BUS_URL)}。所需時間依 2026 年 12 月 8 日的時刻表：羽田 11:05 班次 10:50 從第 3 航廈發車，成田 9:40 班次 9:30 從第 3 航廈發車。當天羽田自 7:35 起共 52 班，成田自 7:50 起共 22 班，部分班次只停靠兩座樂園的停靠站。業者表示時間為預估；度假區則說明從羽田約 55～60 分鐘，從成田約 65～90 分鐘。
      </>
    ),
    after: (
      <>
        返回羽田時，請在飯店上車前先在 Limousine Bus 預約網站預約座位；在兩座樂園的停靠站，若有空位也可在車上以現金付款。
        <Link href={LIMO} hrefLang="en" style={L}>
          東京機場利木津巴士指南{EN}
        </Link>
        整理了成田的車資（到度假區 ¥2,900）與其他路線。
      </>
    ),
    ctas: ["在 Klook 查看觀海景大飯店 →", "迪士尼大使大飯店 →", "羽田機場利木津巴士 →", "成田機場利木津巴士 →"],
  },
  worth: {
    label: "迪士尼 vs 好夥伴",
    h2: "迪士尼飯店比好夥伴飯店值得嗎？",
    text: (
      <>
        如果您重視提早入園和步行回房，就值得；若 15 分鐘的直達接駁巴士已足夠，好夥伴飯店較划算。好夥伴飯店沒有歡樂入園，也不是機場利木津巴士的停靠站，樂園門票只透過住宿方案販售，但接駁巴士直達兩座樂園，不必轉搭單軌電車。
      </>
    ),
    text2: (
      <>
        最適合選迪士尼飯店的是帶小孩的家庭，以及想把握開園後第一個小時的人。6 間迪士尼飯店都可使用歡樂入園，比一般遊客提早 15 分鐘進入東京迪士尼樂園，觀海景大飯店與夢幻泉鄉大飯店還可提早 5～15 分鐘進入迪士尼海洋。住宿期間每天都可使用，包括退房當天，但入住當天不能使用。4 歲以上的住客（包括與大人同床的兒童）每人都會拿到通行證，仍須另購樂園門票。設施在樂園對所有遊客開放時才開始運作，因此度假區說明不保證在樂園內多出 15 分鐘。12 月與 1 月各日期的東京迪士尼樂園門票價格，以及可以更改日期的期限，請見
        <Link href={TICKETS} style={L}>
          東京迪士尼門票
        </Link>
        指南。家庭行程請參考
        <Link href={KIDS} hrefLang="en" style={L}>
          親子東京行程{EN}
        </Link>
        。查核日期：{D.own}。
      </>
    ),
    ctas: ["東京迪士尼樂園大飯店 →", "觀海景大飯店 →"],
  },
  tickets: {
    label: "樂園門票",
    h2: "東京迪士尼飯店有含樂園門票嗎？",
    text: (
      <>
        沒有。只預訂客房不含樂園門票，含門票的方案是度假區的 Vacation Package。入住飯店帶來的是購票的權利：迪士尼飯店的住客即使官方網站已售罄，也能在飯店購買住宿期間的門票；公認飯店的住客須事先聯絡飯店；好夥伴飯店與好鄰居飯店的住客只能透過含門票的住宿方案購買。一日護照成人 ¥8,900 起，價格依日期而定（{D.ticket}）。各日期的價格請見
        <Link href={TICKETS} style={L}>
          東京迪士尼門票
        </Link>
        指南。
      </>
    ),
  },
  sameDay: {
    heading: "與東京迪士尼飯店一起預訂",
    cards: [
      {
        kind: "飯店",
        label: "舞濱周邊飯店",
        why: "兩座樂園共用的車站。住在這裡，開園前與夜間遊行結束後，都可省下往返東京車站的 15～20 分鐘。",
        ctaLabel: "在 Klook 查看舞濱飯店 →",
      },
      {
        kind: "機場巴士",
        label: "羽田機場利木津巴士",
        why: "羽田的商品頁把東京迪士尼度假區列為目的地之一，抵達當天把行李放進行李艙，就能直接到度假區。",
        ctaLabel: "查看羽田巴士 →",
      },
      {
        kind: "eSIM",
        label: "Klook 日本 eSIM",
        why: "一日護照是東京迪士尼度假區官方 App 裡的 QR 碼，當天樂園內的各項功能也都在 App 上使用。",
        ctaLabel: "查看 Klook eSIM →",
      },
    ],
  },
  passportCta: "一日護照 →",
  official: {
    label: "公認飯店",
    h2: "東京迪士尼公認飯店值得住嗎？",
    text: (
      <>
        如果您想住在度假區內、又不需要提早入園，就值得。6 間公認飯店有免費的「迪士尼度假區巡遊巴士」開往海濱站，從那裡轉搭迪士尼度假區線（需另付車資），即可在各樂園前下車。事先聯絡飯店的住客，即使官方網站已售罄，也能在飯店購買住宿期間的樂園門票；6 間也都是羽田機場利木津巴士的停靠站。搭電車抵達時，可在 JR 舞濱站旁的飯店櫃檯把行李寄送到飯店。查核日期：{D.own}。
      </>
    ),
    ctas: ["希爾頓東京灣大飯店 →", "東京灣喜來登大飯店 →"],
  },
  budget: {
    label: "預算",
    h2: "東京迪士尼樂園附近最便宜的飯店是哪間？",
    text: (
      <>
        度假區沒有公布單一房價，請在您的日期比較三種選擇。度假區把東京迪士尼樂祥飯店介紹為經濟型迪士尼飯店，即「以實惠價格享受簡約的度假住宿」；搭免費接駁巴士到樂園約 20 分鐘，也能使用迪士尼樂園的歡樂入園。新浦安的 4 間好夥伴飯店有約 15 分鐘、不需預約的免費接駁巴士，行李可從 JR 舞濱站以每件 ¥800 寄送。若其餘行程都在東京市區，東京車站周邊的飯店也是可行的選擇。
      </>
    ),
    ctas: ["樂祥飯店 →", "浦安／新浦安飯店 →"],
    mapLabel: "新浦安",
  },
  station: {
    label: "從東京市區",
    h2: "住在東京車站周邊也能去迪士尼嗎？",
    text: (
      <>
        可以。從東京車站搭 JR 京葉線到舞濱約 15 分鐘，不需轉乘；東京迪士尼樂園從舞濱步行約 5 分鐘。去迪士尼海洋則步行約 2 分鐘到度假區大門站（Resort Gateway Station），再搭迪士尼度假區線約 9 分鐘。缺點是夜間表演結束後要搭車返回，而且沒有歡樂入園。資料來源：{RAILWAY_URL}。
      </>
    ),
    cta: "東京車站周邊飯店 →",
    mapLabel: "東京車站",
  },
  booking: {
    label: "預訂",
    h2: "東京迪士尼飯店要多早預訂？",
    intro: (
      <>
        迪士尼飯店請在您的日期開放當天、也就是 4 個月前的日本時間 11:00 預訂，樂園門票則在 2 個月前開賣時購票。先預訂客房，每間客房訂金 ¥30,000（玩具總動員飯店與樂祥飯店為 ¥15,000），住宿 14 天前起會收取取消費。
      </>
    ),
    headers: ["項目", "開放時間", "備註"],
    rows: [
      ["簡單來說", "先訂迪士尼飯店客房（4 個月前日本時間 11:00），樂園門票 2 個月前", "公認飯店與好夥伴飯店由各飯店決定開放日期，行程確定後再預訂"],
      [
        "迪士尼飯店客房（僅住宿，官方網站）",
        "住宿日 4 個月前的同一日期，日本時間 11:00 起",
        "該月沒有同一日期時，從下個月 1 日 11:00 起（10 月 31 日住宿於 7 月 1 日開放）。最多 5 晚、3 間客房",
      ],
      [
        "歡樂入園的可用日期",
        "無法使用的日期約在 4 個月前決定",
        "截至 2026 年 11 月 24 日：2027 年 1 月 12 日觀海景大飯店、夢幻館與樂祥飯店的住客無法在迪士尼樂園使用。迪士尼海洋到 2027 年 4 月為止每天都可使用",
      ],
      [
        "訂金（官方網站預訂）",
        "預先支付，付款後預訂即確定",
        "夢幻泉鄉大飯店、東京迪士尼樂園大飯店、大使大飯店、觀海景大飯店每間客房每次住宿 ¥30,000；玩具總動員飯店與樂祥飯店 ¥15,000。訂金會抵扣房費，其餘在飯店支付。未在期限前付款，預訂將被取消",
      ],
      [
        "取消費（每間客房）",
        "住宿 14 天前起",
        "奢華型／麗緻型：14～8 天前 ¥10,000，7～2 天前 ¥20,000，前一天、當天或未入住 ¥30,000。玩具總動員飯店與樂祥飯店：¥5,000／¥10,000／¥15,000。在此之前取消，訂金全額退還",
      ],
      ["樂園門票（一日護照）", "入園日 2 個月前的同一日期，日本時間 14:00 起", "成人 ¥8,900 起，價格依日期而定。只預訂客房不含門票"],
      ["公認飯店、好夥伴飯店、好鄰居飯店", "由各飯店決定", "度假區未公布這些飯店的開放預訂日。行程確定後再預訂"],
    ],
    note: (
      <>
        <strong>最後查核：{D.fresh}</strong>（飯店項目）、{D.ticket}（門票項目）｜資料來源：{src(RESERVATION_URL, DEPOSIT_FAQ_URL, CANCEL_FAQ_URL, HAPPY_ENTRY_URL, TICKET_URL)}。
      </>
    ),
    after: (
      <>
        以上訂金與取消費適用於在度假區官方網站預訂的客房。透過其他通路預訂時，適用該通路的條件，請在付款前確認您客房顯示的條件。
      </>
    ),
    ctas: ["在 Klook 查看您的日期 →", "Trip.com →", "Agoda →"],
  },
  airport: {
    label: "從機場出發",
    h2: "如何從機場前往東京迪士尼飯店？",
    text: (
      <>
        搭機場利木津巴士，或搭電車到舞濱。巴士從羽田 ¥1,300（兒童 ¥650），從成田 ¥2,900（兒童 ¥1,450），兩者都停靠上表中的 11 間飯店；度假區說明從成田搭巴士約 65～90 分鐘。搭電車須在東京車站轉乘，度假區說明到舞濱從成田約 80 分鐘、從羽田約 50 分鐘。好夥伴飯店的住客可在 JR 舞濱站前的櫃檯以每件 ¥800 寄送行李。成田到東京、羽田到東京的所有電車請見
        <Link href={AIRPORT} style={L}>
          東京機場交通指南
        </Link>
        ，其他巴士路線請見
        <Link href={LIMO} hrefLang="en" style={L}>
          東京機場利木津巴士指南{EN}
        </Link>
        。
      </>
    ),
    ctas: ["在 Klook 查看羽田機場利木津巴士 →", "成田機場利木津巴士 →"],
  },
  faq: [
    {
      q: "東京迪士尼飯店共有幾間？",
      a: `共 25 間，分為四種類型：東京迪士尼度假區介紹迪士尼飯店 6 間、度假區內的公認飯店 6 間、新浦安的好夥伴飯店 4 間，以及位於新宿、江東／墨田、台場／有明、千葉／幕張的好鄰居飯店 9 間。只有 6 間迪士尼飯店可使用歡樂入園。資料查核自 tokyodisneyresort.jp（${D.fresh}）。`,
    },
    {
      q: "東京迪士尼的好鄰居飯店是什麼？",
      a: `東京市區與千葉的 9 間飯店（例如新宿的 Keio Plaza Hotel Tokyo、Hilton Tokyo Odaiba），提供直達兩座樂園巴士總站的免費接駁巴士。座位須在飯店預約，且數量有限。沒有歡樂入園，在飯店只能透過住宿方案購買樂園門票。資料查核自 tokyodisneyresort.jp（${D.fresh}）。`,
    },
    {
      q: "離迪士尼海洋最近的東京迪士尼飯店是哪間？",
      a: `建在園內的兩間飯店：東京迪士尼海洋觀海景大飯店與東京迪士尼海洋夢幻泉鄉大飯店。住客可使用歡樂入園，比其他遊客提早 5～15 分鐘進入迪士尼海洋，也可提早 15 分鐘進入東京迪士尼樂園。資料查核自 tokyodisneyresort.jp（${D.own}）。`,
    },
    {
      q: "從羽田機場出發，哪間迪士尼飯店最方便？",
      a: `迪士尼大使大飯店。它是羽田－東京迪士尼度假區機場利木津巴士（成人 ¥1,300）的第一個飯店停靠站，搭 11:05 班次從第 1 航廈 28 分鐘；最適合去迪士尼海洋的觀海景大飯店是 33 分鐘。16 間中有 11 間是這條路線與 ¥2,900 成田巴士的停靠站，樂祥飯店與 4 間好夥伴飯店則不是。資料查核自 limousinebus.co.jp（${D.own}）。`,
    },
    {
      q: "東京迪士尼飯店要多早預訂？",
      a: `迪士尼飯店請在您的日期開放當天預訂：客房在 4 個月前的日本時間 11:00 開放預訂，最多 5 晚、3 間客房，每間客房訂金 ¥30,000（玩具總動員飯店與樂祥飯店為 ¥15,000）。樂園門票在 2 個月前的 14:00 開賣，因此請先預訂客房。公認飯店、好夥伴飯店與好鄰居飯店由各飯店決定預訂期間。資料查核自 tokyodisneyresort.jp（${D.fresh}）。`,
    },
  ],
  related: [
    { href: TICKETS, title: "東京迪士尼門票（2026）：樂園與海洋怎麼買、怎麼選" },
    { href: SEA_TICKETS, title: "東京迪士尼海洋門票 2026：價格、購買方式與最便宜日期" },
    { href: AIRPORT, title: "東京機場交通2026：成田機場到東京、羽田機場到東京車資與時間" },
    { href: KIDS, title: `親子東京行程：5 天逐日安排（2026）${EN}` },
    { href: STAY_TOKYO, title: `東京住宿區域（2026）：依路線與機場比較${EN}` },
    { href: LIMO, title: `東京機場利木津巴士：成田與羽田車資 2026${EN}` },
  ],
  banner: {
    title: "先訂客房，再買門票",
    desc: "迪士尼飯店客房在 4 個月前開放預訂，樂園門票在 2 個月前開賣。請先確認您的日期。",
    ctas: ["迪士尼周邊飯店 →", "東京迪士尼樂園大飯店 →"],
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoDisneyHotelsPage({ updated }: { updated: PageUpdated }) {
  return (
    <TokyoDisneyHotelsIntl
      copy={copy}
      updated={updated}
      tripPrep={
        <KlookTripPrep
          label="同一天一起預訂"
          heading="預訂東京迪士尼飯店時，還要一起預訂什麼？"
          intro="客房只是其中一項預訂，門票、機場巴士與手機數據都備齊，樂園這一天才算準備好。請在商品頁查看您日期的價格。"
          items={tripPrepItems}
        />
      }
      tourPicks={
        <KlookTourPicks
          heading="可在 Klook 預訂的東京迪士尼飯店"
          intro="上表中的 6 間飯店。請開啟各飯店頁面，查看您日期的價格與房型。"
          tours={tours}
        />
      }
    />
  );
}
