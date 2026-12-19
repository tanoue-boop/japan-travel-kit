import type { ReactNode } from "react";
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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import {
  jrHarukaUrl,
  osakaAmazingPass,
  osakaCastleNishinomaruWalkingTour,
  osakaCastleSameDayCards,
  osakaCastleTicket,
  osakaCastleTripPrep,
  osakaCastleUmedaTonboriDayTour,
  osakaSkyVistaHalfDayBusTour,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { PRICES } from "../../../../lib/attraction-prices";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel, priceLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/osaka-castle-tickets) section by section as of
// 2026-11-26 (task-jtk-20261126-TR02): same sections, tables, FAQ (10) and Klook CTAs in the same
// places. Every figure, date and source is the English page's (osakacastle.net, osaka-info.jp,
// osaka-amazing-pass.com, read 23 Oct 2026; price line re-read 23 Nov 2026); nothing is added.
// Title term: 大阪城天守閣門票 — osaka-info.jp's zh-Hant-HK spot page (osaka-castle-main-keep) names
// the keep 大阪城天守閣, and Taiwan / Hong Kong guides search 大阪城天守閣門票 and 大阪城御座船.
// Re-aligned to the English page on 2026-12-03 (task-jtk-20261203-03): answer-first hero, the
// December glance table, "pay before you go" cards, question H2s and the booking section, with
// the English page's 3 Dec 2026 re-read (no entry reservations, turrets shut in December,
// Gozabune closed 28 Dec – 3 Jan, lift to 5F only).

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/osaka-castle-tickets";
const TITLE = "大阪城天守閣門票 2026：票價、開放時間與御座船";
const H1 = "大阪城天守閣門票 2026：票價、開放時間與周遊卡免費設施";
const DESC =
  "大阪城天守閣門票成人 ¥1,200、高中與大學生 ¥600，國中生以下免費。開放 9:00–18:00，最後入場 17:30。附城內 5 項收費設施與周遊卡。";

const LAST_CHECKED_ISO = "2026-12-03";
const CHECKED_ISO = "2026-12-03";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OFFICIAL_URL = "https://www.osakacastle.net/guide/";
// The pass price is owned by lib/attraction-prices.ts, shared with the English page.
const PASS_1_DAY = priceLabel(PRICES.osakaAmazingPass.adult, LOCALE);

const TICKET_URL = klookFor(osakaCastleTicket.url, LOCALE);
const PASS_URL = klookFor(osakaAmazingPass.url, LOCALE);
const WALK_URL = klookFor(osakaCastleNishinomaruWalkingTour.url, LOCALE);
const DAY_TOUR_URL = klookFor(osakaCastleUmedaTonboriDayTour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** The one-line answers at the top of the page, December 2026 — the English page's glanceRows. */
const glanceRows = [
  {
    what: "結論：天守閣",
    price: "成人 ¥1,200・學生 ¥600・國中生以下免費",
    hours: "9:00–18:00，最後入場 17:30。12 月每天開放至 27 日，12 月 28 日至 1 月 1 日休館",
    crowds: "9:00 開館時人最少；人多的日子，售票隊伍可能在 17:30 前停止排隊",
    book: "不需要：不接受預約，也沒有入場時段。線上門票可自由選擇",
  },
  {
    what: "西之丸庭園",
    price: "¥300（大阪市觀光頁面為 ¥200）",
    hours: "11 月至 2 月 9:00–16:30，最後入園 16:00。週一及年末年初休園",
    crowds: "人潮高峰是賞櫻季，而非冬季",
    book: "不需要：入園時付款",
  },
  {
    what: "大阪城御座船",
    price: "成人（16 歲以上）¥1,800",
    hours: "10:00–16:30（末班出航）。12 月 28 日至 1 月 3 日停航",
    crowds: "座位有限，只能在船票上指定的時間登船",
    book: "無法事先預約：請一早到售票處購票或換票",
  },
  {
    what: "海洋堂模型博物館（MIRAIZA OSAKA-JO）",
    price: "成人 ¥1,000・兒童 ¥500",
    hours: "9:30–17:30，最後入場 17:00",
    crowds: "室內設施，適合雨天",
    book: "不需要",
  },
  {
    what: "大阪城櫓（城樓）",
    price: "高中生以上 ¥900",
    hours: "僅於特別公開期間開放，2026 年的公開已於 11 月 29 日結束",
    crowds: "—",
    book: "12 月不開放",
  },
];

const priceRows = [
  {
    tier: "成人",
    price: "¥1,200",
    what: "包含天守閣 8 個樓層，以及豐臣石垣館的當日入場",
  },
  {
    tier: "大學生與高中生",
    price: "¥600",
    what: "需在售票櫃檯出示學生證，外國學生請出示 ISIC 國際學生證。未出示證件者以成人票價計算",
  },
  {
    tier: "國中生以下",
    price: "免費",
    what: "需出示年齡證明，學生手冊、健康保險證或護照皆可",
  },
  {
    tier: "團體票（付費人數 15 人以上）",
    price: "¥1,080 / ¥540",
    what: "分別為成人與學生票價，符合免費資格者仍可免費入場",
  },
  {
    tier: "大阪周遊卡持有者",
    price: "免費",
    what: "周遊卡於每個使用日可免費入場 1 次，此設施不限制周遊卡的入場時段",
  },
];

const parkRows = [
  {
    place: "大阪城天守閣（天守閣博物館）",
    fee: "成人 ¥1,200",
    hours: "9:00–18:00（最後入場 17:30）",
    pass: "周遊卡免費",
    note: "門票包含豐臣石垣館。12 月 28 日至 1 月 1 日休館",
  },
  {
    place: "西之丸庭園",
    fee: "¥300（賞櫻季 ¥350）",
    hours: "3 月至 10 月 9:00–17:00，11 月至 2 月 9:00–16:30（閉園前 30 分鐘停止入園）",
    pass: "周遊卡免費",
    note: "可拍出明信片般天守閣景色的草坪，約有 300 棵櫻花樹。週一及年末年初休園",
  },
  {
    place: "大阪城御座船",
    fee: "成人（16 歲以上）¥1,800，學齡兒童票 ¥900，65 歲以上 ¥1,200，學齡前兒童免費",
    hours: "10:00–16:30（末班出航）。12 月 28 日至 1 月 3 日停航",
    pass: "持周遊卡可免費搭乘，但須於現場換票",
    note: "繞行內護城河約 20 分鐘。國中生以下不得單獨搭乘",
  },
  {
    place: "大阪城櫓（城樓，Yagura）",
    fee: "高中生以上 ¥900（含西之丸庭園）",
    hours: "10:00–16:30（最後入場 16:00），僅於特別公開期間開放，2026 年的公開已於 11 月 29 日結束",
    pass: "周遊卡免費",
    note: "被指定為重要文化財的城樓，可參觀城郭防禦設施的內部，而非天守閣。12 月不開放",
  },
  {
    place: "海洋堂模型博物館（KAIYODO Figure Museum，位於 MIRAIZA OSAKA-JO 內）",
    fee: "成人 ¥1,000 / 兒童 ¥500",
    hours: "9:30–17:30（最後入場 17:00）",
    pass: "周遊卡免費",
    note: "位於天守閣下方的原陸軍司令部建築內，MIRAIZA OSAKA-JO 建築本身可免費入內",
  },
];

const accessRows = [
  {
    station: "JR 大阪城公園站（大阪環狀線）",
    walk: "約 15–20 分鐘",
    note: "多數遊客從這裡進入，經過大阪城音樂廳一側，沿途會經過公園內的咖啡廳街",
  },
  {
    station: "JR／大阪地鐵 森之宮站",
    walk: "約 15–20 分鐘",
    note: "地鐵 1 號與 3-B 號出口。從南側進入，比大阪城公園站的路線安靜",
  },
  {
    station: "大阪地鐵 谷町四丁目站",
    walk: "約 15–20 分鐘",
    note: "谷町線 1-B 號出口、中央線 9 號出口。從西側穿過大手門進入，這條路線自古就是正式的入城通道",
  },
  {
    station: "大阪地鐵／京阪 天滿橋站",
    walk: "約 15–20 分鐘",
    note: "地鐵谷町線 3 號出口。從北側進入，距離御座船乘船碼頭最近",
  },
  {
    station: "大阪地鐵 大阪商務園區站（OBP）",
    walk: "約 15–20 分鐘",
    note: "長堀鶴見綠地線 1 號出口，適合住宿於 OBP 周邊的旅客",
  },
];

const whoFor = [
  {
    title: "適合 9:00 入場的情況",
    desc: `想參觀天守閣又不想排隊。天守閣 9:00 開館，博物館官網說明館內擁擠時可能在 17:30 截止前就提早限制入場，因此開館時入場是唯一不受此限制的時段。下午則可安排庭園與御座船。${CHECKED}查核。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: "適合下午前往的情況",
    desc: "比起博物館，您更想逛公園。園區免費，天守閣 18:00 閉館後，公園仍可進入，入夜後天守閣會點燈，黃昏時從大手門入城的路線，是整個園區最好拍的景色。但請留意城內較早結束營業的設施：御座船末班為 16:30，櫓也於 16:30 關閉。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 18a5 5 0 0 0-10 0" />
        <line x1="12" y1="2" x2="12" y2="9" />
        <line x1="2" y1="22" x2="22" y2="22" />
      </svg>
    ),
  },
  {
    title: "適合購買周遊卡的情況",
    desc: `您不只參觀天守閣。大阪城公園內 5 項收費設施，成人在現場購票合計 ¥5,200，而使用 ${PASS_1_DAY} 的大阪周遊卡 1 日券，這 5 項都免費，還包含地鐵。光是天守閣、御座船與海洋堂模型博物館（¥4,000）就超過周遊卡價格。設施清單於${CHECKED}查核，周遊卡價格於 2026 年 12 月 3 日查核。`,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16v5a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" />
        <path d="M12 6v12" strokeDasharray="2 3" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "購票前先確認打算參觀幾項收費設施",
    desc: `天守閣門票為 ¥1,200，多數遊客只注意到這筆費用。同一個大阪城園區內還有 4 項收費設施：西之丸庭園、大阪城御座船、大阪城櫓與 MIRAIZA OSAKA-JO 的海洋堂模型博物館，成人合計 ¥5,200。是只參觀其中 2 項，還是 5 項全去，才是決定票種的關鍵，而不是只看天守閣門票。${CHECKED}查核。`,
  },
  {
    title: "3 項以上，買周遊卡比較划算",
    desc: `這 5 項都可憑大阪周遊卡免費使用，1 日券售價為 ${PASS_1_DAY}（官方價格，2026 年 12 月 3 日查核）。天守閣與御座船現場合計 ¥3,000，天守閣、庭園與御座船合計 ¥3,300，兩者都略低於周遊卡價格，加上周遊卡所含的當天地鐵車資後才划算。天守閣、御座船與海洋堂模型博物館合計 ¥4,000，光是在大阪城園區內，費用就已超過周遊卡售價。`,
  },
  {
    title: "若只參觀天守閣，可提前購買單張門票",
    desc: "天守閣不接受入館預約，也沒有入場時段，所以沒有一定要事先處理的事：售票櫃檯當天就有販售。提前購票只是先付款，而不是預約：osakacastle.net 有連到博物館自己的線上購票網站，Klook 則提供中文介面，並接受海外發行的信用卡購買同一張門票。春季週末特別值得提前購票，因為館方可能在 17:30 前就限制的，正是售票排隊隊伍。付款前請確認您訂單上顯示的取消期限。",
  },
  {
    title: "御座船請當天到現場購票",
    desc: "御座船是這裡唯一無法事先預訂的項目：船票在天守閣北側、極樂橋西側的售票處販售，持周遊卡者也須在同一售票處換取指定時段的船票。座位有限，須依船票上指定的時間登船，所以請在一早換票，不要等到 16:00。",
  },
  {
    title: "天守閣預留 1 小時，城郭周邊再安排 1 小時",
    desc: `根據大阪官方觀光網站，參觀博物館約需 60 分鐘，館內有 8 個樓層，電梯只到 5 樓，之後要走樓梯，這樣的時間相當合理。周邊公園另需 1 到 2 小時：護城河、大手門入城路線與豐臣時代的石牆都不用付費，也是最值得花時間遊覽的地方。${CHECKED}查核。`,
  },
];

const faqItems: FaqItem[] = [
  {
    q: "大阪城天守閣入場費多少錢？",
    a: `天守閣（大阪城天守閣博物館）成人票 ¥1,200。大學生與高中生出示學生證可享 ¥600 優惠票價，國中生以下出示年齡證明免費。付費人數 15 人以上的團體，分別為 ¥1,080 與 ¥540。門票也包含豐臣石垣館的當日入場。外國學生請出示 ISIC 國際學生證，未出示證件者以成人票價計算。以上皆於${CHECKED}取自 osakacastle.net 與大阪官方觀光網站。`,
  },
  {
    q: "大阪城天守閣的開放時間是？",
    a: `天守閣開放時間為 9:00 至 18:00，售票及最後入場時間皆至 17:30，也就是閉館前 30 分鐘。12 月 28 日至 1 月 1 日休館。天守閣官網針對人潮多的日子有以下提醒：參觀人數多時，可能在 17:30 之前提早限制入場，所以賞櫻季 17:00 才抵達，不一定進得去。公園本身沒有入園管制，也沒有閉園時間。${CHECKED}查核。`,
  },
  {
    q: "參觀大阪城需要多少時間？",
    a: `根據大阪官方觀光網站，參觀天守閣約需 60 分鐘，這個時間相當合理：館內有 8 個樓層的展覽，電梯直達 5 樓，5 樓到 8 樓展望台以及下樓都要走樓梯。城郭周邊至少再安排 1 小時：外護城河、內護城河、大手門入城路線與豐臣時代的石牆皆可免費遊覽，也是這裡值得一訪的原因。如果再加上庭園與御座船，請把大阪城當作半天行程，而非只是順路短暫停留。`,
  },
  {
    q: "大阪城公園內還有哪些收費設施？",
    a: `天守閣以外還有 4 項，這也是參觀大阪城的費用可能從 ¥1,200 增加到 ¥5,200 的原因。西之丸庭園 ¥300（賞櫻季 ¥350），3 月至 10 月 9:00–17:00、11 月至 2 月 9:00–16:30，週一休園。大阪城御座船成人（16 歲以上）¥1,800、學齡兒童票 ¥900、65 歲以上 ¥1,200、學齡前兒童免費，10:00 至 16:30 營運，12 月 28 日至 1 月 3 日停航。大阪城櫓的高中生以上票價為 ¥900，10:00–16:30，最後入場 16:00，但只在特別公開期間開放：2026 年的公開已於 11 月 29 日結束，12 月不開放。MIRAIZA OSAKA-JO 內的海洋堂模型博物館成人 ¥1,000、兒童 ¥500，9:30–17:30。公園內其他地方，包括護城河、城門、石牆與 MIRAIZA OSAKA-JO 建築本身，都是免費的。費用於${CHECKED}查核。`,
  },
  {
    q: "大阪周遊卡包含大阪城嗎？",
    a: `包含。天守閣是周遊卡的第 18 號設施，每個使用日可免費入場 1 次，園內另外 4 項收費設施也可憑周遊卡免費使用。大阪周遊卡官方網站的適用設施清單包含大阪城天守閣、西之丸庭園、大阪城櫓、MIRAIZA OSAKA-JO 的海洋堂模型博物館與大阪城御座船，成人現場票價合計 ¥5,200，而 1 日券售價為 ${PASS_1_DAY}。持周遊卡免費進入梅田藍天大廈展望台的時段僅至 15:00，大阪城的設施則都不限制周遊卡的使用時段，但搭乘御座船前，須持周遊卡至御座船售票處換取指定時段的船票。設施清單於${CHECKED}查核。`,
  },
  {
    q: "只去大阪城，買大阪周遊卡划算嗎？",
    a: `參觀 3 項收費設施，或 2 項再加上一整天搭地鐵，購買周遊卡才划算。周遊卡 ${PASS_1_DAY}（官方價格，2026 年 12 月 3 日查核）。天守閣（¥1,200）與御座船（¥1,800）現場合計 ¥3,000，再加庭園為 ¥3,300，兩者都低於周遊卡價格，加上周遊卡所含的當天地鐵車資後才划算。天守閣、御座船與海洋堂模型博物館（¥1,000）合計 ¥4,000，光是在大阪城園區內，費用就已超過周遊卡售價。只去天守閣則不划算。大阪周遊卡攻略（英文）以相同方式試算了大阪市內各行程的費用。`,
  },
  {
    q: "如何前往大阪城？",
    a: `可從 5 個車站步行前往，從各站步行至天守閣皆約 15 到 20 分鐘：公園範圍廣大，天守閣位於中央，沒有更近的步行路線。最常用的是 JR 大阪環狀線的大阪城公園站；可搭 JR 或地鐵至森之宮站，從園區南側進入；從大阪地鐵谷町四丁目站（谷町線 1-B 號出口、中央線 9 號出口）出站後，可經由大手門入園，這條路線自古就是正式的入城通道；搭地鐵或京阪至天滿橋站，可從園區北側進入，距離御座船最近；大阪商務園區站適合住宿於 OBP 周邊的旅客。市區公車停靠大阪城大手前與馬場町，河川觀光船則停靠大阪城港。車站與出口於${CHECKED}取自 osakacastle.net。`,
  },
  {
    q: "大阪城什麼時候人比較少？",
    a: `建議一早前往，並避開 4 月上旬的兩週。天守閣 9:00 開館，博物館官網提到人多時可能在 17:30 截止前限制入場，可見人潮集中在中午前後。春季賞櫻旺季的時間很明確，可以選擇避開，也可以特地前往：2026 年西之丸庭園的夜間賞櫻期間為 3 月 20 日至 4 月 12 日，開放時間延長到 21:00，最後入場 20:30，門票 ¥350。這兩週是整個園區最美的時期，人潮也比其他時候多得多。避開這段期間的平日上午，人潮會有明顯差異。`,
  },
  {
    q: "大阪城天守閣門票需要提前購買嗎？",
    a: "不需要。博物館官網說明不接受入館預約，也沒有入場時段，售票櫃檯販售當日門票至 17:30，但人多時館方可能提早限制售票排隊。提前購票的好處是方便：osakacastle.net 有連到博物館自己的線上購票網站，Klook 則可以用海外發行的信用卡購買同一張門票。真正需要提早安排的只有兩項：座位有限、需換取指定時段船票的御座船，以及須達成團人數且有固定出發時間的導覽行程。",
  },
  {
    q: "大阪城適合帶小孩去嗎？",
    a: "就票價而言相當適合：國中生以下出示年齡證明免費，天守閣是大阪市內親子同遊費用最低的主要景點之一。實際需要留意的是步行距離與樓梯。每個車站到天守閣都要走 15 到 20 分鐘，博物館有 8 個樓層，電梯常有人排隊，盛夏時，空曠的入城路線幾乎沒有遮蔭。不過公園本身是大阪市中心少數可以讓小孩盡情奔跑的地方。御座船通常是最讓小孩印象深刻的加購體驗，但國中生以下須由成人陪同搭乘。",
  },
  {
    q: "下雨天去大阪城好嗎？",
    a: "部分適合，室內與戶外的區分很清楚。天守閣是 8 層樓的室內博物館，¥1,200 門票的室內參觀不受天氣影響，MIRAIZA OSAKA-JO 的海洋堂模型博物館也在室內。其他戶外行程則會受下雨影響：御座船在露天的護城河上航行，西之丸庭園是一片草坪，前往櫓需經過空曠的戶外區域，從各車站步行 15 到 20 分鐘的路上也沒有遮雨處。下雨天只買天守閣門票，御座船與庭園則安排在其他日子。",
  },
];

/** Same five cards as the English page, in the same order, with Traditional Chinese copy. */
const SAME_DAY_COPY: Pick<KlookSameDayCard, "label" | "kind" | "ctaLabel" | "why">[] = [
  {
    label: "大阪周遊卡（1 日／2 日）",
    kind: "周遊卡",
    ctaLabel: "查看大阪周遊卡 →",
    why: "天守閣、西之丸庭園、大阪城御座船、大阪城櫓與海洋堂模型博物館都包含在周遊卡內，往返各景點的地鐵也可搭乘。大阪海遊館不包含在內。",
  },
  {
    label: "大阪城與西之丸庭園半日徒步導覽",
    kind: "導覽",
    ctaLabel: "查看大阪城徒步導覽 →",
    why: "半日團體導覽行程，走訪大阪城園區與位於天守閣下方、需另外購票入園的西之丸庭園草坪。",
  },
  {
    label: "道頓堀美食導覽",
    kind: "美食導覽",
    ctaLabel: "查看美食導覽 →",
    why: "行程於 11:00 至 14:00 在道頓堀進行：9:00 參觀天守閣後，再到道頓堀邊走邊吃午餐。",
  },
  {
    label: "大阪地鐵一日券／二日券",
    kind: "地鐵券",
    ctaLabel: "查看大阪地鐵票 →",
    why: "適合不買大阪周遊卡的大阪城一日遊：谷町四丁目、森之宮、天滿橋與大阪商務園區都是大阪地鐵車站，再搭一段就到道頓堀。",
  },
  {
    label: "Klook 日本 eSIM",
    kind: "eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "電子門票的 QR Code、車站出口與御座船售票處的位置都在手機上，而步行穿越大阪城公園需 15 到 20 分鐘。",
  },
];

const sameDayCards: KlookSameDayCard[] = osakaCastleSameDayCards.map((card, i) => ({
  ...card,
  ...SAME_DAY_COPY[i],
  url: klookFor(card.url, LOCALE),
}));

/** Traditional Chinese copy for the English trip-prep list, keyed by its index there. */
const TRIP_PREP_COPY: Record<number, Pick<KlookTripPrepItem, "label" | "ctaLabel" | "why">> = {
  0: {
    label: "大阪梅田飯店",
    ctaLabel: "在 Klook 查看梅田飯店 →",
    why: "梅田站是御堂筋線北段的主要車站，與 JR 大阪站相通，前往大阪城、梅田展望台，或搭乘離開大阪的列車都很方便。",
  },
  1: {
    label: "難波周邊飯店",
    ctaLabel: "在 Klook 查看難波飯店 →",
    why: "同一天的南半段：從難波可步行到道頓堀與黑門市場，前往關西機場的南海電鐵也從這裡出發。",
  },
  2: {
    label: "道頓堀遊船",
    ctaLabel: "查看道頓堀遊船 →",
    why: "從太左衛門橋碼頭出發、經過固力果看板的 20 分鐘遊船，適合安排在大阪城一日遊的傍晚。",
  },
  3: {
    label: "大阪「Nani Wonder」夜間雙層敞篷觀光巴士",
    ctaLabel: "查看夜間巴士行程 →",
    why: "從大阪站巴士總站出發的夜間敞篷觀光巴士，沿御堂筋開往新世界，適合安排在天守閣閉館後的晚間。",
  },
  4: {
    label: "大阪周遊卡（1 日／2 日）",
    ctaLabel: "查看大阪周遊卡 →",
    why: "周遊卡的市內設施包含大阪城天守閣，也包含設施之間的地鐵，所以購買任何一種之前，都值得和單張門票比較價格。",
  },
};

const sameDayUrls = new Set(osakaCastleSameDayCards.map((c) => c.url));
const tripPrepItems: KlookTripPrepItem[] = osakaCastleTripPrep
  .map((item, i) => ({ ...item, ...TRIP_PREP_COPY[i], url: item.url }))
  .filter((item) => !sameDayUrls.has(item.url))
  .map((item) => ({ ...item, url: klookFor(item.url, LOCALE) }));

const tourPicks = [
  withKlookLocale(osakaCastleNishinomaruWalkingTour, LOCALE, {
    title: "大阪城與西之丸庭園半日徒步導覽",
    desc: "半日團體導覽行程，走訪大阪城園區與西之丸庭園，這片需另外購票的草坪可拍出明信片般天守閣景色，約有 300 棵櫻花樹",
  }),
  withKlookLocale(osakaCastleUmedaTonboriDayTour, LOCALE, {
    title: "大阪城、梅田藍天大廈與道頓堀遊船一日導覽",
    desc: "由導遊帶領，一天內參觀大阪城、梅田展望台並搭乘道頓堀遊船，全程由導遊安排路線",
  }),
  withKlookLocale(osakaSkyVistaHalfDayBusTour, LOCALE, {
    title: "大阪 Sky Vista 雙層敞篷觀光巴士半日遊",
    desc: "半日雙層敞篷觀光巴士團體行程，行經大阪城、道頓堀與通天閣，可坐在車上輕鬆欣賞市區風景",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "大阪城天守閣門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.86rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ZhTwOsakaCastleTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-tw"] }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel}更新</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            大阪城天守閣入場費成人 <strong>¥1,200</strong>（大學生與高中生 ¥600，國中生以下免費），開放時間 <strong>9:00 至 18:00，最後入場 17:30</strong>。2026 年 12 月每天開放至 27 日，<strong>12 月 28 日至 1 月 1 日</strong>休館。不需預約，也沒有入場時段：可在售票櫃檯購票，或事先買線上門票，唯一需要留意的排隊是售票隊伍，人多時館方可能在 17:30 前就停止排隊。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "官方票價與查核日期", "園內 5 項收費設施票價"].map((t) => (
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
            <span className={styles.verdictLabel}>重點摘要</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>天守閣</p>
                <p className={styles.verdictStatValue}>成人 ¥1,200、學生 ¥600</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>開放時間</p>
                <p className={styles.verdictStatValue}>9:00–18:00，最後入場 17:30</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>參觀時間</p>
                <p className={styles.verdictStatValue}>館內參觀約需 60 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>交通</p>
                <p className={styles.verdictStatValue}>各車站步行 15–20 分鐘</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點整理：</strong>大阪城天守閣門票成人 <strong>¥1,200</strong>，大學生與高中生出示學生證可享{" "}
              <strong>¥600</strong> 優惠票價，國中生以下<strong>免費</strong>。門票也包含豐臣石垣館的當日入場。天守閣開放時間為{" "}
              <strong>9:00 至 18:00，最後入場 17:30</strong>，12 月 28 日至 1 月 1 日休館，根據大阪官方觀光網站，建議參觀時間約{" "}
              <strong>60 分鐘</strong>。從各車站步行至天守閣皆需 <strong>15 到 20 分鐘</strong>。多數遊客容易忽略的費用是：公園內還有 4
              項收費設施，西之丸庭園、大阪城御座船、大阪城櫓與海洋堂模型博物館，
              <strong>5 項合計現場票價 ¥5,200，用 {PASS_1_DAY} 的大阪周遊卡則全部免費</strong>。12 月大阪城櫓不開放（2026 年的特別公開已於 11 月 29 日結束），其餘 4 項合計 ¥4,300。以上皆於{CHECKED}查核。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看大阪城天守閣門票 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                大阪周遊卡 →
              </KlookLink>
            </div>
          </div>
        </div>

        <KlookSameDayCards
          heading="出發前先付款：周遊卡、導覽步行或美食團、地鐵券與上網"
          cards={sameDayCards}
          footnote={
            <>
              大阪周遊卡包含天守閣（osaka-amazing-pass.com 的第 18 號設施，2026 年 12 月 3 日查核），但不包含大阪海遊館，請看{" "}
              <Link href="/guides/attractions/osaka-aquarium-kaiyukan-tickets" hrefLang="en">
                海遊館門票攻略（英文）
              </Link>
              。從東京搭新幹線過來的話，到新大阪的票價與車程請看{" "}
              <Link href="/zh-tw/guides/transport/tokyo-to-osaka-shinkansen">東京到大阪新幹線</Link>
              攻略。同一天要搭大阪城公園站（大阪環狀線）和關西機場的 HARUKA 的話，{" "}
              <Link href="/zh-tw/guides/attractions/kansai-area-pass">JR關西地區鐵路周遊券</Link>
              （1 日 ¥2,700）兩段都能搭。從關西機場要去的是京都、新大阪或天王寺，而不是難波？{" "}
              <KlookLink href={klookFor(jrHarukaUrl, LOCALE)} target="_blank" rel={KLOOK_REL}>
                在 Klook 查看 JR HARUKA 車票 →
              </KlookLink>
            </>
          }
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>一覽 · 2026年12月</span>
          <h2 className={styles.sectionTitle}>大阪城票價、開放時間、人潮與預約一覽表</h2>
          <Table
            head={["", "價格", "開放時間（12月）", "人潮", "需要預約嗎？"]}
            rows={glanceRows.map((r, i) => (i === 0 ? [r.what, r.price, r.hours, r.crowds, r.book].map((c) => <strong key={c}>{c}</strong>) : [r.what, r.price, r.hours, r.crowds, r.book]))}
          />
          <p className={styles.bodyText} style={noteStyle}>
            Last checked: 2026-12-03 —{" "}<a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">osakacastle.net/guide/</a>（天守閣票價、開放時間、休館日與「不接受入館預約」）、<a href="https://osaka-amazing-pass.com/en/service_free.html" target="_blank" rel="noopener noreferrer">osaka-amazing-pass.com</a>（庭園、御座船、櫓與海洋堂模型博物館的票價、時間與休業日），以及大阪官方觀光網站的<a href="https://osaka-info.jp/spot/osaka-castle-nishinomaru-garden/" target="_blank" rel="noopener noreferrer">西之丸庭園</a>與<a href="https://osaka-info.jp/spot/golden-wasen-osaka-castle-gozabune/" target="_blank" rel="noopener noreferrer">大阪城御座船</a>頁面。西之丸庭園在周遊卡官方清單上是 ¥300，在大阪市觀光頁面上是 ¥200，請於入園時確認。表中所有設施皆可憑大阪周遊卡免費使用。
          </p>
        </section>

        <EsimCtaTop />

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>景點介紹</span>
          <h2 className={styles.sectionTitle}>大阪城天守閣門票包含什麼？</h2>
          <p className={styles.bodyText}>
            主要參觀範圍為天守閣這一棟建築。¥1,200 的門票可進入<strong>大阪城天守閣博物館</strong>，也就是重建的天守閣，8
            個樓層展示豐臣秀吉，以及導致豐臣家滅亡的戰役，電梯到 5 樓，再走樓梯到 8 樓展望台；同一天還可進入<strong>豐臣石垣館</strong>。以上就是這張門票的參觀範圍。
          </p>
          <p className={styles.bodyText}>
            大阪城園區內的其他地方，分為免費與另外收費兩類，本篇將清楚區分這兩類。護城河、城門、大手門入城路線，以及天守閣下方的
            MIRAIZA OSAKA-JO 建築皆可免費參觀或通行。西之丸庭園、在內護城河航行的大阪城御座船（Gozabune）、大阪城櫓（Yagura）與海洋堂模型博物館（KAIYODO
            Figure Museum）則各自收費、較早結束營業，也需分別排隊。5 項全部加起來，成人光在大阪城園區內就要花{" "}
            <strong>¥5,200</strong>，這也是大阪城成為大阪最能發揮周遊卡價值的景點的原因。費用於{CHECKED}查核。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>大阪城天守閣入場費多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            票價依遊客身分區分，固定收費，沒有浮動票價，也沒有提前購票折扣，售票櫃檯與線上價格相同。博物館官網註明目前票價自 2025 年 4 月 1 日起實施：
          </p>
          <Table head={["對象", "門票", "說明"]} rows={priceRows.map((r) => [r.tier, r.price, r.what])} />
          <p className={styles.bodyText} style={noteStyle}>
            最後查核：{LAST_CHECKED_ISO}——
            <a href={OFFICIAL_URL} target="_blank" rel="noopener noreferrer">
              osakacastle.net/guide/
            </a>
            （¥1,200／¥600／免費，9:00–18:00，最後入場 17:30）。學生票與團體票價格於{CHECKED}查詢自 osakacastle.net
            與大阪官方觀光網站。票價可能變動，購票前請再確認。日本其他景點的門票與各自的查核日期，請看{" "}
            <Link href="/zh-tw/guides/attractions/japan-attraction-ticket-prices" style={linkStyle}>
              日本景點門票價格總表
            </Link>
            。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>開放時間</span>
          <h2 className={styles.sectionTitle}>大阪城天守閣的開放時間？</h2>
          <p className={styles.bodyText}>
            天守閣開放時間為 <strong>9:00 至 18:00，售票及最後入場時間皆至 17:30</strong>，也就是閉館前 30 分鐘。
            <strong>12 月 28 日至 1 月 1 日</strong>休館，其餘日期照常開放。
          </p>
          <p className={styles.bodyText}>
            天守閣官網特別提醒：參觀人數多時，可能<strong>在 17:30 之前提早限制入場</strong>
            。因此賞櫻季傍晚才抵達，不一定進得去；這也是館方對館內人潮最明確的說明。天守閣外的公園沒有入園管制，也沒有閉園時間，天守閣閉館後，仍可欣賞城牆與夜間點燈的天守閣。開放時間於
            {CHECKED}查核。
          </p>
          <div className={styles.whoForGrid} style={{ marginTop: "1.5rem" }}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>預約</span>
          <h2 className={styles.sectionTitle}>大阪城天守閣門票需要提前預約嗎？</h2>
          <p className={styles.bodyText}>
            <strong>不需要。</strong>博物館官網說明不接受入館預約，也沒有入場時段，售票櫃檯販售當日門票至 17:30。唯一的限制是售票隊伍本身：人多的日子，館方可能在 17:30 前就停止排隊，所以賞櫻季 17:00 以後才抵達有進不去的風險。{CHECKED}查核。
          </p>
          <p className={styles.bodyText}>
            提前付款在兩種情況下仍然有用。若只參觀天守閣，可買線上門票（osakacastle.net 有連到博物館自己的購票網站，Klook 也以中文販售同一張門票，可用海外信用卡付款），到了售票櫃檯就不必再付款。若打算參觀大阪城 3 項以上的收費設施，出發前買好的大阪周遊卡可全部涵蓋。城內唯一的例外是御座船：無法事先預約，須在極樂橋旁的售票處購票，或換取指定時段的船票。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪城天守閣門票 →
            </KlookLink>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪周遊卡 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>園區內的收費設施</span>
          <h2 className={styles.sectionTitle}>大阪城公園內還有哪些收費設施？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            大阪城公園內共有 5 項收費設施。天守閣門票是多數遊客都會買的，額外支出主要來自另外 4 項，其中 3 項比天守閣更早結束：
          </p>
          <Table
            head={["設施", "一般票價", "開放時間", "周遊卡", "補充"]}
            rows={parkRows.map((r) => [r.place, r.fee, r.hours, r.pass, r.note])}
          />
          <p className={styles.bodyText} style={noteStyle}>
            費用與開放時間於{CHECKED}取自大阪周遊卡官方網站的適用設施清單，御座船票價與庭園休園日則於同一天取自大阪官方觀光網站。有一項票價資訊需要特別留意：西之丸庭園在大阪周遊卡官方網站目前的清單上是{" "}
            <strong>¥300</strong>，在大阪官方觀光網站較舊的頁面上仍是 <strong>¥200</strong>，庭園費用可先以 ¥200–300 估算，並於入園時確認實際票價。公園內其他地方，包括護城河、大手門入城路線、石牆與
            MIRAIZA OSAKA-JO 建築本身，都是免費的。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪城天守閣門票 →
            </KlookLink>
            <KlookLink href={WALK_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              大阪城與西之丸庭園徒步導覽 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周遊卡</span>
          <h2 className={styles.sectionTitle}>大阪周遊卡包含大阪城嗎？</h2>
          <p className={styles.bodyText}>
            <strong>包含。</strong>天守閣是<Link href="/zh-tw/guides/attractions/osaka-attractions-pass" style={linkStyle}>大阪周遊卡</Link>的第 18 號設施，每個使用日可免費入場 1 次，在大阪城參觀 3 項收費設施就能回本。大阪周遊卡官方網站的適用設施清單包含大阪城公園內全部 5 項收費設施：天守閣博物館、西之丸庭園、大阪城櫓、海洋堂模型博物館與大阪城御座船。成人現場票價合計 <strong>¥5,200</strong>，1 日券售價為{" "}
            <strong>{PASS_1_DAY}</strong>，而且與梅田藍天大廈不同，這裡的每一項都不限制周遊卡的使用時段。
          </p>
          <p className={styles.bodyText}>
            費用試算如下。周遊卡 1 日券 {PASS_1_DAY}（官方價格，2026 年 12 月 3 日查核）。天守閣與御座船合計 <strong>¥3,000</strong>
            ，天守閣、庭園與御座船合計 <strong>¥3,300</strong>，兩者都略低於周遊卡價格，加上周遊卡所含的當天地鐵車資後才划算。天守閣、御座船與海洋堂模型博物館合計 <strong>¥4,000</strong>，光是在大阪城園區內，費用就已超過周遊卡售價。只去天守閣則周遊卡不划算，所以原則是：只參觀 1
            項就買單張門票，參觀 3 項以上就買周遊卡。
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              大阪周遊卡票價與回本試算表（英文）
            </Link>
            以相同方式試算了大阪市內各行程的費用。
          </p>
          <p className={styles.bodyText}>
            規劃包含大阪城的周遊卡行程前，需要先了解城市另一側一處景點的使用規則。
            <Link href="/zh-tw/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>
              梅田藍天大廈門票攻略
            </Link>
            說明了持周遊卡僅可於 <strong>15:00 前</strong>免費進入該展望台，這也決定了使用周遊卡的一日行程順序：上午去梅田展望台，下午去大阪城，不要反過來。
            <Link href="/guides/attractions/osaka-attractions-pass" hrefLang="en" style={linkStyle}>
              大阪周遊卡攻略（英文）
            </Link>
            列出了 40 多項適用設施、2 日券價格與兩個主要不適用周遊卡的景點（其中日本環球影城的票價與快通4・快通7，請看
            <Link href="/zh-tw/guides/attractions/usj-tickets-express-pass" style={linkStyle}>
              環球影城快速通關
            </Link>
            ），
            <Link href="/guides/attractions/things-to-do-osaka" hrefLang="en" style={linkStyle}>
              大阪景點攻略（英文）
            </Link>
            則說明如何依這些設施安排 2 到 3 天的行程。設施清單於{CHECKED}查核。若想參觀保存至今的原建天守閣，而非重建的天守閣，
            <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>
              從大阪出發的姬路城一日遊（英文）
            </Link>
            搭 JR 新快速單程約 1 小時。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪周遊卡 →
            </KlookLink>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              只買天守閣門票 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通</span>
          <h2 className={styles.sectionTitle}>如何前往大阪城？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            公園周邊有 5 個車站，<strong>從各站步行至天守閣皆約 15 到 20 分鐘</strong>
            。園區範圍很大，沒有更近的步行路線。選擇不同車站的差別在於入園方向，而非距離：
          </p>
          <Table head={["車站", "步行到天守閣", "路線特色"]} rows={accessRows.map((r) => [r.station, r.walk, r.note])} />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            市區公車停靠大阪城大手前與馬場町，河川觀光船則停靠園區北側的大阪城港。車站與出口於{CHECKED}取自
            osakacastle.net，步行時間於同一天取自大阪官方觀光網站。
            <Link href="/guides/transport/osaka-transportation" hrefLang="en" style={linkStyle}>
              大阪交通攻略（英文）
            </Link>
            介紹中央線與谷町線在大阪地鐵路網中的位置，
            <Link href="/zh-tw/guides/transport/osaka-metro-pass" style={linkStyle}>
              大阪地鐵一日券攻略
            </Link>
            則計算不買周遊卡時，一般一日券是否比用 IC 卡付車資划算。
          </p>
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>大阪城天守閣門票怎麼買？</h2>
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
          <div className={styles.pickCtaRow} style={{ marginTop: "1.25rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看大阪城天守閣門票 →
            </KlookLink>
            <KlookLink href={DAY_TOUR_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              搭配梅田展望台與道頓堀遊船行程 →
            </KlookLink>
          </div>
        </section>

        <BookingEsimCard lead="買好大阪城門票了嗎？出發前先準備好行動數據。" />

        <KlookTripPrep
          label="同日行程推薦"
          heading="大阪城同一天可以搭配哪些行程？"
          intro="參觀天守閣與城郭約需半天，所以大阪城最適合在下午或晚上搭配道頓堀：經過固力果看板的 20 分鐘遊船，或天守閣 18:00 閉館後的敞篷夜間巴士。住在梅田或難波，這一天的起點與終點都只要搭一小段車。"
          items={tripPrepItems}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            使用周遊卡的日子，建議上午先去<Link href="/zh-tw/guides/attractions/umeda-sky-building-tickets" style={linkStyle}>梅田藍天大廈</Link>（周遊卡只在 15:00 前免費），之後再到大阪城；<Link href="/zh-tw/guides/attractions/dotonbori-river-cruise" style={linkStyle}>道頓堀遊船</Link>也包含在周遊卡內，適合當作一天的結尾。大阪海遊館不包含在周遊卡內，適合另外安排一天。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="大阪城導覽及大阪其他景點推薦"
          intro="天守閣 1 小時、城郭周邊 1 小時，適合安排為半日行程，而大阪城剛好位在梅田與道頓堀之間。第一項是由導遊帶領參觀城郭與庭園的行程，第二項是一日遊，參觀大阪城、梅田展望台並搭乘道頓堀遊船。Klook 價格依日期而異，請至商品頁確認最新價格與集合地點。"
          tours={tourPicks}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/dotonbori-river-cruise", title: "道頓堀遊船（2026）：票價、時刻、碼頭與周遊卡" },
            { href: "/zh-tw/guides/attractions/umeda-sky-building-tickets", title: "梅田藍天大廈空中庭園門票 2026：¥2,000・營業時間" },
            { href: "/guides/attractions/osaka-attractions-pass", title: "大阪周遊卡 2026：¥3,500 划算嗎？附一日行程（英文）" },
            { href: "/guides/attractions/things-to-do-osaka", title: "大阪景點攻略（2026）：周遊卡划算與不划算的地方（英文）" },
            { href: "/guides/attractions/osaka-aquarium-kaiyukan-tickets", title: "海遊館門票（2026）：票價、開放時間與入場時段（英文）" },
            { href: "/zh-tw/guides/attractions/usj-tickets-express-pass", title: "環球影城快速通關 2026：種類、價錢、購買方式" },
            { href: "/guides/transport/osaka-transportation", title: "大阪交通攻略（2026）：地鐵、電車與 IC 卡（英文）" },
            { href: "/zh-tw/guides/transport/osaka-metro-pass", title: "大阪地鐵一日券 2026：Enjoy Eco Card ¥820，是否划算" },
            { href: "/zh-tw/guides/attractions/japan-attraction-ticket-prices", title: "日本景點門票價格 2026：官方票價與購票規則" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>只參觀 1 項設施，還是全部 5 項？</h2>
            <p className={styles.ctaBannerDesc}>
              在大阪城園區內，總費用取決於參觀的設施數量。若只參觀天守閣，門票 ¥1,200，買單張門票即可。若再加上御座船、庭園或櫓，光在大阪城園區內使用周遊卡就比較划算，而且還包含地鐵車資。付款前請確認您訂單上顯示的取消期限。
            </p>
            <div className={styles.pickCtaRow}>
              <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                在 Klook 查看大阪城天守閣門票 →
              </KlookLink>
              <KlookLink href={PASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
                大阪周遊卡 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
