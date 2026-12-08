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
import KlookTripPrep from "../../../../components/KlookTripPrep";
import { GygCompareButton } from "../../../../components/GygCompare";
import {
  warnerBrosStudioTourTokyo,
  warnerBrosStudioTourSameDayPrep,
  haveFunInTokyoPremiumPass,
  warnerBrosStudioTourKlookTours,
  warnerBrosStudioTourHotels,
  tokyoSubwayTicket,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import { notInCards, studioTourSameDay } from "../../../../lib/same-day-cards-1206";
import { gygWarnerBrosStudioTourTokyo } from "../../../../lib/gyg-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { PRICES } from "../../../../lib/attraction-prices";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Traditional Chinese (Taiwan) edition of /guides/attractions/warner-bros-studio-tour-tokyo-tickets,
// as of 2026-12-03 (task jtk-20261203-TR01). Same sections, tables, FAQ and Klook / GetYourGuide CTAs
// as the English page, in the same order. Every price, date, rule and source is the English page's
// (wbstudiotour.jp tickets, price list, FAQs, opening times, location, July 2026 price update, Dinner
// at Hogwarts pages); nothing added and no first-hand claims.
// Title term: 東京哈利波特影城 — supertaste.tvbs.com.tw, bring-you.info, trvlogue.com/zh-Hant and
// gltjp.com/zh-hant write the studio tour this way; 華納兄弟東京影城 sits in the description and the
// H1 subtitle. Harry Potter names follow the Crown (皇冠) edition: 霍格華茲, 斜角巷, 九又四分之三月台,
// 霍格華茲特快列車, 魔法部, 呼嚕網, 魁地奇, 葛來分多交誼廳. "Great Hall" stays in English.
// Klook ad id: the spare list in data/klook-adids.json was empty on 3 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets";
const GYG_SLUG = "warner-bros-studio-tour-tokyo-tickets";
const TITLE = "東京哈利波特影城門票 2026：價格、套票與購票方式";
const DESC =
  "東京哈利波特影城（華納兄弟東京影城）門票成人 ¥6,600–¥7,300、兒童 ¥4,000–¥4,400，採日期與時段指定。官網與 Klook 比較、套票、售罄資訊一次整理。";

const P = PRICES.wbStudioTour;
const CHECKED = dateLabel(P.checked, LOCALE);
const LAST_CHECKED = P.checked;

const OFFICIAL = {
  tickets: "https://www.wbstudiotour.jp/en/tickets/",
  faqTickets: "https://www.wbstudiotour.jp/en/faqs/tickets/",
  priceUpdate: "https://www.wbstudiotour.jp/en/news_20251120/",
  revision2025: "https://www.wbstudiotour.jp/en/notice_20250116/",
  priceList: "https://www.wbstudiotour.jp/en/ticket-information/price/",
  openingTimes: "https://www.wbstudiotour.jp/en/plan-your-visit/opening-times/",
  location: "https://www.wbstudiotour.jp/en/plan-your-visit/location/",
  ticketsInfo: "https://www.wbstudiotour.jp/en/tickets-info/",
  digitalGuide: "https://www.wbstudiotour.jp/en/digital-guide/",
  dinnerWinter: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-winter/",
  dinnerShare: "https://www.wbstudiotour.jp/en/dinner-at-hogwarts-magical-feast-share/",
};

const WB_URL = klookFor(warnerBrosStudioTourTokyo.url, LOCALE);
const PREMIUM_URL = klookFor(haveFunInTokyoPremiumPass.url, LOCALE);
const TOURS_URL = klookFor(warnerBrosStudioTourKlookTours.url, LOCALE);
const HOTELS_URL = klookFor(warnerBrosStudioTourHotels.url, LOCALE);
const SUBWAY_URL = klookFor(tokyoSubwayTicket.url, LOCALE);
const PREMIUM_NAME = "Have Fun in Tokyo Premium Pass";
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

const priceRows = [
  { ticket: "一般門票", adult: "¥6,600–¥7,300", junior: "¥5,500–¥6,000", child: "¥4,000–¥4,400", from: "2026 年 7 月 1 日起入場（依日期而異）" },
  { ticket: "套票（含數位導覽 + 紀念導覽手冊）", adult: "¥10,080–¥10,780", junior: "¥8,980–¥9,480", child: "¥7,480–¥7,880", from: "2026 年 7 月 1 日起入場" },
  { ticket: "下午茶套票", adult: "¥14,000–¥14,700", junior: "¥12,900–¥13,400", child: "¥11,400–¥11,800", from: "2026 年 7 月 1 日起入場；販售至 2027 年 1 月 11 日的參觀日" },
  { ticket: "晚間茶點（Evening High Tea）套票", adult: "¥16,500–¥16,800", junior: "¥15,300–¥15,500", child: "¥13,700–¥13,900", from: "價目表；販售至 2027 年 1 月 10 日的參觀日" },
  { ticket: "導覽行程 Basic／Advance", adult: "¥10,800／¥14,800", junior: "¥9,600／¥13,600", child: "¥9,400／¥12,000", from: "價目表" },
  { ticket: "團體（20 人以上）", adult: "¥6,000", junior: "¥5,000", child: "¥3,600", from: "2026 年 7 月調整未變動" },
  { ticket: "練馬區居民（13:00 以後的場次）", adult: "¥5,000", junior: "¥4,150", child: "¥3,000", from: "價目表" },
  { ticket: "一般門票（調整前價格）", adult: "¥7,000", junior: "¥5,800", child: "¥4,200", from: "2025 年 4 月 1 日至 2026 年 6 月 30 日（單一價格）" },
];

const accessRows = [
  { from: "新宿站", route: "都營大江戶線，直達豐島園站", time: "20 分鐘", pass: "可以，屬於都營地下鐵路線" },
  { from: "池袋（西武池袋站）", route: "西武池袋線，直達豐島園站", time: "17 分鐘", pass: "不可，該路線由西武鐵道營運，屬於私鐵路線" },
  { from: "東京站", route: "沒有直達路線：先到新宿或池袋，再搭上面兩條路線之一", time: "官方未提供", pass: "僅大江戶線區段可用" },
  { from: "羽田機場", route: "機場利木津巴士（羽田 ⇔ 光丘／練馬路線）至「WARNER BROS. STUDIO TOUR TOKYO」站，2026 年 3 月 1 日起", time: "交通資訊頁面未提供", pass: "不行" },
  { from: "豐島園站", route: "步行至入口", time: "2 分鐘", pass: "—" },
];

const buyRows = [
  { item: "成人（18 歲以上）／青少年（12–17 歲）／兒童（4–11 歲）", value: "¥6,600／¥5,500／¥4,000 起，價格依日期而異，結帳畫面會顯示", source: "門票頁面" },
  { item: "3 歲以下", value: "免費，請選擇免費幼兒票", source: "價目表" },
  { item: "門票類型", value: "指定日期與入場時段，須在時段開始後 30 分鐘內入場", source: "門票 FAQ" },
  { item: "目前開放購票", value: "參觀日至 2027 年 3 月 31 日", source: "開放時間頁面" },
  { item: "下一次開賣", value: "官方未公布固定的提前月數或開賣時間；新日期會在官方 X、Instagram、Facebook、TikTok 及電子報上公布", source: "開放時間頁面、門票頁面" },
  { item: "當日票", value: "現場售票處僅販售仍有剩餘名額的時段門票；現金僅限現場售票處使用", source: "門票頁面、門票 FAQ" },
  { item: "從海外購票", value: "英文官網可使用 Amex、Mastercard、Visa、JCB、UnionPay、Discover、Diners、Apple Pay 或 Google Pay 付款；未啟用 3D 驗證功能的信用卡可能無法付款。另有供中國旅客使用的微信小程序", source: "門票頁面、門票 FAQ" },
  { item: "其他官方購票管道", value: "7-Eleven 多功能影印機或 7ticket 網站（僅日文）；包括 Klook 與 GetYourGuide 在內的官方授權售票平台", source: "門票 FAQ、官方授權售票平台頁面" },
  { item: "參觀當天的入場方式", value: "用手機出示訂票確認信即可，不需列印", source: "門票 FAQ" },
];

const packageCompareRows = [
  {
    option: "官網一般門票（wbstudiotour.jp）",
    price: "成人 ¥6,600–¥7,300、青少年 ¥5,500–¥6,000、兒童 ¥4,000–¥4,400",
    includes: "自行參觀整個影城，指定一個日期與入場時段",
    sellOut: "您想要的日期與時段可能售罄（官方說法）",
    url: null as string | null,
  },
  {
    option: "Klook 一般門票（官方授權售票平台）",
    price: "選好日期後，以您選擇的幣別顯示於商品頁",
    includes: "相同的日期與時段指定門票；電子票券、中文購票介面",
    sellOut: "與官網訂票日曆相同的時段",
    url: WB_URL as string | null,
  },
  {
    option: "官方套票",
    price: "成人 ¥10,080–¥10,780（2026 年 7 月公告）；價目表為 ¥9,780 起",
    includes: "門票 + 數位導覽 + 紀念導覽手冊",
    sellOut: "與一般門票相同的指定時段",
    url: null,
  },
  {
    option: "單獨加購數位導覽",
    price: "每台裝置 ¥1,480，購買任何票種皆可加購",
    includes: "日文、英文、中文（簡體與繁體）及韓文語音導覽",
    sellOut: "官方未說明",
    url: null,
  },
  {
    option: "下午茶／晚間茶點套票",
    price: "成人 ¥14,000 起／¥16,500 起",
    includes: "門票 + 在 Backlot Cafe 享用 90 分鐘下午茶或 120 分鐘晚間茶點",
    sellOut: "僅販售至 2027 年 1 月 11 日／10 日的參觀日",
    url: null,
  },
  {
    option: PREMIUM_NAME,
    price: "顯示於 Klook 商品頁",
    includes: "在 Premium A 景點中選擇影城 + 東京地鐵 24 小時乘車券（搭大江戶線到豐島園）",
    sellOut: "影城入場時段仍須另外預約",
    url: PREMIUM_URL as string | null,
  },
  {
    option: "Klook 門票 + 東京地鐵乘車券（兩項商品、同一帳號）",
    price: "顯示於各 Klook 商品頁",
    includes: "門票 + 東京地下鐵與都營地下鐵 24、48 或 72 小時券",
    sellOut: "與官網訂票日曆相同的時段",
    url: SUBWAY_URL as string | null,
  },
  {
    option: "羽田機場出發的機場利木津巴士",
    price: "影城官網未提供票價",
    includes: "搭到正門前的「WARNER BROS. STUDIO TOUR TOKYO」站（2026 年 3 月 1 日起）；車票另外購買",
    sellOut: "請向巴士營運業者預訂車票",
    url: null,
  },
  {
    option: "含巴士接送的門票行程",
    price: "—",
    includes: "截至 2026 年 12 月 1 日，未找到將影城門票與巴士接送組合販售的 Klook 商品",
    sellOut: "—",
    url: null,
  },
];

const packageRows = [
  {
    option: PREMIUM_NAME,
    ticket: "包含：以 Premium A 景點選擇影城",
    transport: "包含：以 Premium B 選擇東京地鐵 24 小時乘車券，可搭都營大江戶線到豐島園",
    hotel: "不含",
    url: PREMIUM_URL,
  },
  {
    option: "影城門票 + 東京地鐵乘車券（兩筆訂單、同一個 Klook 帳號）",
    ticket: "包含：日期與時段指定門票",
    transport: "包含：東京地下鐵與都營 24、48 或 72 小時券，含大江戶線",
    hotel: "不含",
    url: SUBWAY_URL,
  },
  {
    option: "Klook 上包含影城的行程",
    ticket: "依各商品頁說明",
    transport: "依各商品頁說明，預訂前請先確認集合地點",
    hotel: "不含",
    url: TOURS_URL,
  },
  {
    option: "Klook 影城周邊飯店",
    ticket: "不含，門票另外購買",
    transport: "不含",
    hotel: "包含：僅客房",
    url: HOTELS_URL,
  },
  {
    option: "門票 + 飯店 + 接送一次預訂",
    ticket: "—",
    transport: "—",
    hotel: "2026 年 11 月 23 日的 Klook 搜尋結果中未找到這類商品",
    url: null,
  },
];

const sellOutRows = [
  { item: "目前開放購票的日期", value: "參觀日至 2027 年 3 月 31 日；之後的日期會在官方 X、Instagram、Facebook、TikTok 上公布", source: "開放時間頁面" },
  { item: "週末、假日、年末", value: "官方未公布每日售罄情況，只說明您想要的日期與時段可能售罄，且價格依日期而異", source: "門票頁面" },
  { item: "Magical Winter 季節活動", value: "2026 年 11 月 13 日至 2027 年 1 月 11 日", source: "Dinner at Hogwarts 頁面" },
  { item: "Dinner at Hogwarts ~Magical Winter~（2026 年 12 月 2、3、10、11 日）", value: "電子報訂閱者優先購票名額已售罄，目前沒有可購買的票，日後可能釋出", source: "Magical Winter 晚宴頁面" },
  { item: "Dinner at Hogwarts ~A Magical Feast to Share~（2026 年 12 月 5、12 日）", value: "目前沒有可購買的票，日後可能釋出", source: "門票頁面" },
  { item: "現場售票處", value: "只販售尚未售罄的時段", source: "門票頁面" },
];

const ruleRows = [
  { item: "成人（18 歲以上）", value: "¥6,600–¥7,300，依日期而異", source: "2026 年 7 月票價調整" },
  { item: "青少年（12–17 歲）", value: "¥5,500–¥6,000，依日期而異", source: "2026 年 7 月票價調整" },
  { item: "兒童（4–11 歲）", value: "¥4,000–¥4,400，依日期而異", source: "2026 年 7 月票價調整" },
  { item: "3 歲以下", value: "免費，請選擇免費幼兒票", source: "價目表" },
  { item: "退款", value: "不可退款、不可轉讓", source: "門票 FAQ" },
  { item: "變更日期或時段", value: "每次 ¥1,500；須在原訂時段前聯絡 Visitor Services", source: "門票頁面" },
  { item: "入場時間", value: "須在預約時段開始後 30 分鐘內入場", source: "門票 FAQ" },
  { item: "建議參觀時間", value: "3–4 小時（無時間限制）", source: "設施 FAQ" },
  { item: "最近車站", value: "豐島園站，步行 2 分鐘", source: "交通資訊頁面" },
];

const whoFor = [
  {
    title: "多數人選一般門票就夠了",
    desc: "成人 ¥6,600 起的一般門票即可參觀整個影城：Great Hall、斜角巷、九又四分之三月台的霍格華茲特快列車、魔法部大廳，以及各種場景、服裝與道具。影城內沒有必須購買較高價票種才能進入的區域。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 4l-9 9 2 2 9-9z" />
        <path d="M5 19l2-6 4 4-6 2z" />
      </svg>
    ),
  },
  {
    title: "茶點套票僅增加餐飲內容，參觀範圍不變",
    desc: "選擇下午茶，成人票價將從最低 ¥6,600 提高至最低 ¥14,000，晚間茶點則是 ¥16,500 起。多付的約 ¥7,400–¥9,900 是餐點費用，參觀範圍並不會增加。如果用餐本身就是目的再選；否則選一般門票即可。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
        <path d="M16 9h2a2 2 0 0 1 0 4h-2" />
        <line x1="3" y1="21" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "請事先購買指定日期與時段的門票，不要等到現場再買",
    desc: "門票採日期與時段指定。官網雖說明影城設有現場售票處，但明確建議事先購票，因為您想要的日期與時段可能售罄。現場購票只能當作沒買到票時的備案。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <line x1="8" y1="3" x2="8" y2="7" />
        <line x1="16" y1="3" x2="16" y2="7" />
      </svg>
    ),
  },
];

const sellerRows = [
  {
    where: "官網（wbstudiotour.jp）",
    lang: "日文與英文網站；另有供中國旅客使用的微信小程序",
    change: "不可退款；透過 Visitor Services 變更日期或時段每次 ¥1,500，須在原訂時段前申請",
  },
  {
    where: "Klook（官方授權售票平台）",
    lang: "中文購票介面，手機電子票券",
    change: "適用 Klook 的購票條款，選好日期後會顯示在商品頁",
  },
  {
    where: "GetYourGuide（官方授權售票平台）",
    lang: "以您 GetYourGuide 帳號的語言結帳",
    change: "適用 GetYourGuide 的購票條款，請在商品頁確認",
  },
  {
    where: "現場售票處",
    lang: "位於練馬區的影城入口處",
    change: "僅限您想要的日期與時段尚未售罄時",
  },
];

const steps = [
  {
    title: "先決定日期與抵達時間",
    desc: "入場採時段制，官網提醒熱門時段可能售罄。官方 FAQ 建議預留 3–4 小時，因此選擇下午時段的話，傍晚也會在影城度過。須於門票所載的指定入場時間後 30 分鐘內入場。",
  },
  {
    title: "確認您參觀日期的票價",
    desc: `2026 年 7 月 1 日起入場的一般門票，官網依日期定價：成人（18 歲以上）¥6,600–¥7,300、青少年（12–17 歲）¥5,500–¥6,000、兒童（4–11 歲）¥4,000–¥4,400。3 歲以下幼兒持幼兒票即可免費入場。結帳畫面顯示的金額就是該日期的價格。確認日期：${CHECKED}。`,
  },
  {
    title: "結帳前決定是否加購茶點套票",
    desc: "下午茶與晚間茶點須與門票一起購買，無法事後加購。成人價格約變為兩倍，請在購票時決定，不要到了現場才發現有這個選項。",
  },
  {
    title: "只在官網或官方授權售票平台購票",
    desc: "官網說明，僅透過官網或官方授權售票平台購買的門票有效，向未經授權的第三方（包括拍賣網站）購買的門票無法入場。Klook 與 GetYourGuide 都在官方經銷商名單上；Klook 販售相同的日期與時段指定門票，可用中文購票介面並取得電子票券。",
  },
  {
    title: "付款前確定好日期",
    desc: "門票不可退款。官網訂單變更日期或時段每次 ¥1,500，且須在原訂時段前透過 Visitor Services 申請。向經銷商購買的門票則適用該經銷商在商品頁上列出的變更條款。",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "東京哈利波特影城門票多少錢？",
    a: `華納兄弟東京影城的一般門票價格依參觀日期而異：成人（18 歲以上）¥6,600–¥7,300、青少年（12–17 歲）¥5,500–¥6,000、兒童（4–11 歲）¥4,000–¥4,400；3 歲以下幼兒持幼兒票即可免費入場。含數位導覽與紀念導覽手冊的套票成人 ¥10,080–¥10,780，下午茶套票 ¥14,000 起。官方價格，確認日期：${CHECKED}。`,
  },
  {
    q: "東京哈利波特影城該買哪一種套票？",
    a: "日期與時段指定的一般門票即可參觀整個影城，適合大多數旅客。只有同時需要數位導覽（單獨加購 ¥1,480）與紀念導覽手冊時才選官方套票，茶點套票則適合以用餐為目的的人。當天如果會搭地鐵，Klook 門票加上東京地鐵乘車券即可搭大江戶線到豐島園。確認日期：2026 年 12 月 1 日。",
  },
  {
    q: "有含交通的華納兄弟東京影城套票嗎？",
    a: "Klook 的 Have Fun in Tokyo Premium Pass 可以選擇影城加上東京地鐵 24 小時乘車券，這張票可搭新宿到豐島園的都營大江戶線（20 分鐘）。您也可以在同一個 Klook 帳號中，把影城門票與東京地鐵乘車券當作兩項商品分別預訂。官方門票不含交通；截至 2026 年 12 月 1 日，未找到將門票與巴士接送組合販售的 Klook 商品。",
  },
  {
    q: "東京哈利波特影城門票什麼時候會售罄？",
    a: "官網未公布哪些日子最先售罄，只說明您想要的日期與時段可能售罄，且價格依日期而異。2026 年 12 月 1 日當時開放購買至 2027 年 3 月 31 日的參觀日，茶點套票只販售到 2027 年 1 月 10–11 日，而 2026 年 12 月的兩場 Dinner at Hogwarts 都顯示目前沒有可購買的票。行程日期確定後請盡早購票。",
  },
  {
    q: "東京哈利波特影城可以現場買票嗎？",
    a: "只能購買尚未售罄的時段。官網在現場售票處販售門票，這也是唯一接受現金的地方，但由於您想要的日期與時段可能售罄，官方建議事先購票。確認日期：2026 年 12 月 1 日。",
  },
];

const tripPrep: KlookTripPrepItem[] = [
  withKlookLocale(warnerBrosStudioTourSameDayPrep[0], LOCALE, {
    label: "新宿周邊飯店",
    ctaLabel: "在 Klook 查看新宿飯店 →",
    why: "都營大江戶線從新宿直達豐島園只要 20 分鐘，住在新宿的話，往返影城皆不需轉車。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[1], LOCALE, {
    label: "池袋飯店",
    ctaLabel: "在 Klook 查看池袋飯店 →",
    why: "西武池袋線從池袋直達豐島園只要 17 分鐘，是官方公布到影城最短的車程。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[2], LOCALE, {
    label: "新宿夜間美食導覽：回憶橫丁、歌舞伎町、黃金街",
    ctaLabel: "查看新宿夜間導覽 →",
    why: "選擇上午或下午較早的入場時段，晚上就有空，而且從豐島園搭都營大江戶線可直接回到新宿。這是走訪回憶橫丁、歌舞伎町與黃金街的 3 小時併團步行導覽。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[3], LOCALE, {
    label: "東京觀光巴士一日遊",
    ctaLabel: "查看東京一日遊 →",
    why: "適合安排在參觀影城的前一天或後一天：由導遊帶領遊覽皇居外苑、淺草與東京晴空塔，並提供多語言語音導覽。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[4], LOCALE, {
    label: "東京地鐵乘車券（24／48／72 小時）",
    ctaLabel: "查看東京地鐵乘車券 →",
    why: "從新宿到豐島園可搭乘都營地鐵大江戶線，因此 24、48 或 72 小時券都可用於往返。從池袋出發的西武池袋線屬於私鐵，不能使用。",
  }),
  withKlookLocale(warnerBrosStudioTourSameDayPrep[5], LOCALE, {
    label: "Klook 日本 eSIM",
    ctaLabel: "在 Klook 查看 eSIM →",
    why: "須在指定時段開始後 30 分鐘內入場，而 Klook 門票以電子票券形式提供，可直接在手機上出示。抵達機場後即可使用行動數據，憑證與前往豐島園的路線都能隨時查看。",
  }),
];

// Same-day cards under the first Klook button (task-jtk-20261206-04).
const SAME_DAY = studioTourSameDay(LOCALE, tripPrep);

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "東京哈利波特影城門票" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function Table({ head, children }: { head: string[]; children: ReactNode }) {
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
          <tbody>{children}</tbody>
        </table>
      </div>
    </div>
  );
}

function OptionCell({ url, children }: { url: string | null; children: ReactNode }) {
  return (
    <td className={styles.tdProvider}>
      {url ? (
        <KlookLink href={url} target="_blank" rel={KLOOK_REL}>
          {children}
        </KlookLink>
      ) : (
        children
      )}
    </td>
  );
}

export default function ZhTwWarnerBrosStudioTourTokyoTicketsPage({ updated }: { updated: PageUpdated }) {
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
          <p className={styles.eyebrow}>{updatedLabel} 更新</p>
          <h1 className={styles.heroTitle}>
            {TITLE}{" "}
            <span style={{ display: "block", fontSize: "0.55em", fontWeight: 600, marginTop: "0.5rem" }}>
              華納兄弟東京影城（Warner Bros. Studio Tour Tokyo – The Making of Harry Potter）：票價、官網與 Klook 比較、售罄資訊
            </span>
          </h1>
          <p className={styles.heroSubtitle}>
            華納兄弟東京影城的門票價格、官網門票與 Klook 的比較、導覽、茶點與交通套票、時段何時售罄，以及前往豐島園站的路線。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 更新`, "官方價格", "套票比較"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <Disclosure />

        {/* Answer first */}
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            在華納兄弟東京影城官網，東京哈利波特影城門票依日期而異：成人（18 歲以上）<strong>¥6,600–¥7,300</strong>、青少年（12–17
            歲）¥5,500–¥6,000、兒童（4–11 歲）¥4,000–¥4,400。所有門票皆須指定參觀日期與入場時段，不保證當天還有門票可購買：現場售票處僅販售仍有剩餘名額的時段門票，而
            2026 年 12 月 1 日當時開放購買至 2027 年 3 月 31 日的參觀日。從豐島園站步行至影城只需 2 分鐘，從新宿搭都營大江戶線 20 分鐘，從池袋搭西武池袋線
            17 分鐘。
          </p>
        </section>

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>成人門票</p>
                <p className={styles.verdictStatValue}>¥6,600–¥7,300</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>兒童門票（4–11 歲）</p>
                <p className={styles.verdictStatValue}>¥4,000–¥4,400</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>建議停留</p>
                <p className={styles.verdictStatValue}>3–4 小時</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>最近車站</p>
                <p className={styles.verdictStatValue}>豐島園站（2 分鐘）</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>重點：</strong>請事先在官網或 Klook 等官方授權售票平台購買指定日期與時段的門票。熱門時段會售罄，門票不可退款，每次變更日期須支付 ¥1,500 手續費。透過轉售或拍賣管道購買的門票皆無法使用。價格確認日期：{CHECKED}。
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              在 Klook 查看影城門票 →
            </KlookLink>
          </div>
        </div>

        <KlookSameDayCards {...SAME_DAY} />

        {/* Package comparison */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套票</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城該買哪一種套票？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            請購買指定參觀日期與入場時段的一般門票：成人 ¥6,600–¥7,300 即可參觀整個影城，價格較高的套票僅額外包含導覽服務、導覽手冊或餐點，並不會增加可參觀的區域。沒有任何套票包含巴士接送，從新宿出發的話，請另外加購東京地鐵乘車券。
          </p>
          <Table head={["套票", "價格（未註明者為成人）", "內容", "會售罄嗎？"]}>
            <tr>
              <td className={styles.tdProvider}>結論</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>一般門票（官網或 Klook）+ 搭大江戶線用的東京地鐵乘車券；只有同時需要數位導覽與導覽手冊時才選套票。</strong>
              </td>
            </tr>
            {packageCompareRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.price}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.includes}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.sellOut}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認日期：2026-12-01。官方價格與內容取自 wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">門票頁面</a>、
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">價目表</a>、
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">票價調整公告</a>、
            <a href={OFFICIAL.ticketsInfo} target="_blank" rel="noopener">門票資訊</a>（套票內容）、
            <a href={OFFICIAL.digitalGuide} target="_blank" rel="noopener">數位導覽</a>與
            <a href={OFFICIAL.location} target="_blank" rel="noopener">交通資訊</a>。Klook 價格依日期與幣別而異，請見各商品頁。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京哈利波特影城門票 →
            </KlookLink>
          </div>
        </section>

        <KlookTripPrep
          label="同一天、同一個帳號預訂"
          heading="去影城那天，還可以預訂什麼？"
          intro="在練馬待 3–4 小時後，當天還有空檔；從豐島園到新宿或池袋都只要一班車。以下商品皆可使用購買影城門票時所用的 Klook 帳號預訂。"
          items={tripPrep.filter(notInCards(SAME_DAY.cards))}
        />

        {/* How to get tickets */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票方式</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城門票怎麼買？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            在 wbstudiotour.jp 購買指定日期與時段的門票，可使用海外發行的信用卡、Apple Pay 與 Google Pay 付款；也可以透過 Klook 等官方授權售票平台購買。一般門票成人 ¥6,600 起，現場售票處只販售剩餘的時段。
          </p>
          <Table head={["項目", "官方說明（2026 年 12 月 1 日）", "出處"]}>
            <tr>
              <td className={styles.tdProvider}>結論</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>行程日期確定後就上網購買指定日期與時段的門票，目前開放購買至 2027 年 3 月 31 日的參觀日。</strong>
              </td>
            </tr>
            {buyRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認日期：2026-12-01。出處：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">門票頁面</a>、
            <a href={OFFICIAL.faqTickets} target="_blank" rel="noopener">門票 FAQ</a>、
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">開放時間</a>與
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">價目表</a>。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看影城門票 →
            </KlookLink>
          </div>
        </section>

        {/* Release dates */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>開賣日期</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城門票什麼時候開賣？</h2>
          <p className={styles.bodyText}>
            2026 年 12 月 1 日當時，官網開放購買至 2027 年 3 月 31 日的參觀日。官方沒有公布固定規則，既沒有固定的提前月數，也沒有開賣時間，因此 2027 年 3 月以後的日期，要等影城在官方 X、Instagram、Facebook、TikTok 帳號及電子報上公布後才會開賣。
          </p>
          <p className={styles.bodyText}>
            特別活動的門票會另行販售。同一天，2026 年 12 月的兩場 Dinner at Hogwarts 都顯示沒有剩餘的票，官方註明日後可能釋出更多門票；下午茶套票販售至 2027 年 1 月 11 日的參觀日，晚間茶點則至 2027 年 1 月 10 日。出處：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">開放時間</a>與
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">門票頁面</a>，最後確認日期：2026-12-01。
          </p>
        </section>

        <EsimCtaTop />

        {/* Price table */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>票價</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城門票多少錢？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2026 年 7 月 1 日起入場的一般門票，成人依日期為 ¥6,600–¥7,300。在此之前，2025 年 4 月 1 日至 2026 年 6 月 30 日為單一價格 ¥7,000。
          </p>
          <Table head={["票種", "成人（18 歲以上）", "青少年（12–17 歲）", "兒童（4–11 歲）", "適用期間"]}>
            <tr>
              <td className={styles.tdProvider}>建議購買方式</td>
              <td colSpan={4} style={{ fontSize: "0.88rem" }}>
                <strong>官網的日期與時段指定門票，或 Klook 門票加上搭大江戶線用的東京地鐵乘車券</strong>，兩種購票方式皆為官方認可的管道，門票也都須指定入場時段。
              </td>
            </tr>
            {priceRows.map((row) => (
              <tr key={row.ticket}>
                <td className={styles.tdProvider}>{row.ticket}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.adult}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.junior}</td>
                <td style={{ fontSize: "0.88rem", whiteSpace: "nowrap" }}>{row.child}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.from}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認日期：{LAST_CHECKED}。出處：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.priceUpdate} target="_blank" rel="noopener">票價調整公告</a>（2026 年 7 月票價）、
            <a href={OFFICIAL.revision2025} target="_blank" rel="noopener">門票價格調整通知</a>（2025 年 4 月票價）、
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">門票頁面</a>與
            <a href={OFFICIAL.priceList} target="_blank" rel="noopener">價目表</a>。價目表頁面上的一般門票最低價格（成人 ¥6,300、青少年 ¥5,200、兒童 ¥3,800）低於 2026 年 7 月公告與門票頁面，實際以結帳畫面顯示的該日期價格為準。3 歲以下需選擇免費幼兒票。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看東京哈利波特影城門票 →
            </KlookLink>
          </div>
        </section>

        {/* Rules */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票規定</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城門票有哪些規定？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            門票指定日期與入場時段，不可退款，變更每次 ¥1,500。下表每一項都取自華納兄弟東京影城官網，確認日期：{CHECKED}。
          </p>
          <Table head={["項目", `官方規定（${CHECKED} 確認）`, "出處"]}>
            {ruleRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            出處：wbstudiotour.jp 的門票頁面、價目表、門票 FAQ、設施 FAQ 與交通資訊頁面，皆於 {CHECKED} 確認。
          </p>
        </section>

        {/* Overview */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>簡介</span>
          <h2 className={styles.sectionTitle}>華納兄弟東京影城是什麼樣的地方？</h2>
          <p className={styles.bodyText}>
            華納兄弟東京影城（Warner Bros. Studio Tour Tokyo – The Making of Harry Potter）位於練馬區的豐島園遊樂園舊址，是可依自己步調參觀電影場景、服裝與道具的室內設施。這是亞洲第一座華納兄弟影城，大多數旅客最想看的
            Great Hall、斜角巷，以及九又四分之三月台的霍格華茲特快列車都在這裡。
          </p>
          <p className={styles.bodyText}>
            東京影城也有倫敦沒有的區域，例如設有呼嚕網壁爐的魔法部大廳，以及綠幕魁地奇體驗。這裡不是主題樂園，沒有遊樂設施，時間主要花在閱讀、觀看與拍照，而不是排隊。這是東京少數需要事先購票的景點之一，{" "}
            <Link href="/zh-tw/guides/attractions/things-to-do-tokyo">東京自由行景點攻略</Link>列出了其他需要指定日期門票的景點。
          </p>
        </section>

        {/* Sell-out */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>售罄情況</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城門票什麼時候會售罄？</h2>
          <p className={styles.bodyText}>
            官網沒有說明哪些日子最先售罄，只說您想要的日期與時段可能售罄。2026 年 12 月 1 日當時，門票頁面上標示「目前沒有可購買的票」的只有 12 月的 Dinner at Hogwarts。如果您想要的時段已售罄，請先查看同一天的其他入場時段，再查看官方授權售票平台：Klook 販售相同的日期與時段指定門票，其 Premium Pass 與行程商品會在下一節比較。現場售票處僅販售仍有剩餘名額的時段門票，因此不先購票直接前往只能當作備案，不能當作計畫；12 月的 Dinner at Hogwarts，官網表示日後可能釋出更多票。
          </p>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            官網提醒熱門日期與時段可能售罄，但未公布哪些日子最先售罄，因此下表只列出官方說明的內容。
          </p>
          <Table head={["項目", `官方售票狀況（${CHECKED} 確認）`, "出處"]}>
            <tr>
              <td className={styles.tdProvider}>結論</td>
              <td colSpan={2} style={{ fontSize: "0.88rem" }}>
                <strong>確定參觀日期後，請立即選擇入場時段並購票；2027 年 3 月 31 日以後的日期尚未開賣。</strong>
              </td>
            </tr>
            {sellOutRows.map((row) => (
              <tr key={row.item}>
                <td className={styles.tdProvider}>{row.item}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.value}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.source}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認日期：{LAST_CHECKED}。出處：wbstudiotour.jp 的{" "}
            <a href={OFFICIAL.openingTimes} target="_blank" rel="noopener">開放時間</a>、
            <a href={OFFICIAL.tickets} target="_blank" rel="noopener">門票頁面</a>、
            <a href={OFFICIAL.dinnerWinter} target="_blank" rel="noopener">Dinner at Hogwarts ~Magical Winter~</a>與
            <a href={OFFICIAL.dinnerShare} target="_blank" rel="noopener">Dinner at Hogwarts ~A Magical Feast to Share~</a>。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            帶小孩同行嗎？
            <Link href="/guides/attractions/tokyo-itinerary-with-kids">東京親子行程（英文）</Link>整理了迪士尼、LEGOLAND Discovery Center、三麗鷗彩虹樂園等其他須指定參觀日期的親子旅遊景點門票，方便您依此安排影城的日期。
          </p>
        </section>

        {/* Transport and hotel packages */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>套票</span>
          <h2 className={styles.sectionTitle}>有含交通的華納兄弟東京影城套票嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            官方門票不含交通。Klook 的 Have Fun in Tokyo Premium Pass 可同時選擇影城與東京地鐵 24 小時乘車券；其他情況請在同一個帳號中，把門票與地鐵券當作兩項商品預訂。影城周邊的飯店商品僅包含住宿。從羽田機場出發的機場利木津巴士停靠影城入口（2026 年 3 月 1 日起），須另外預訂；截至 2026 年 12 月 1 日，未找到將門票與巴士接送組合販售的 Klook 商品。
          </p>
          <Table head={["Klook 商品", "影城門票", "交通", "飯店"]}>
            <tr>
              <td className={styles.tdProvider}>結論</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>想一次購買門票加交通，選 Have Fun in Tokyo Premium Pass；只去影城一個景點，選影城門票加東京地鐵乘車券。</strong>
              </td>
            </tr>
            {packageRows.map((row) => (
              <tr key={row.option}>
                <OptionCell url={row.url}>{row.option}</OptionCell>
                <td style={{ fontSize: "0.88rem" }}>{row.ticket}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.transport}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.hotel}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認日期：2026-11-23。各 Klook 商品均於當日在 klook.com 確認仍在販售；價格依日期與幣別而異，因此不列出，請見商品頁。大江戶線屬於都營地下鐵、新宿到豐島園 20 分鐘，取自 wbstudiotour.jp 的官方{" "}
            <a href={OFFICIAL.location} target="_blank" rel="noopener">交通資訊頁面</a>。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={TOURS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 比較含影城的行程 →
            </KlookLink>
            <KlookLink href={PREMIUM_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看 Premium Pass →
            </KlookLink>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看影城周邊飯店 →
            </KlookLink>
          </div>
        </section>

        {/* Dinner at Hogwarts */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>特別活動</span>
          <h2 className={styles.sectionTitle}>Dinner at Hogwarts 是什麼？</h2>
          <p className={styles.bodyText}>
            Dinner at Hogwarts 是只在特定日期於 Great Hall 舉行的晚宴，以含影城入場的專屬門票販售。2026 年 12 月有兩場，{CHECKED} 官網顯示兩場目前都沒有可購買的票，並註明日後可能釋出。
          </p>
          <p className={styles.bodyText}>
            <strong>~Magical Winter~</strong>（2026 年 12 月 2、3、10、11 日）每人 ¥58,000，僅限 18 歲以上：包含多道菜式的套餐晚宴、啤酒、葡萄酒與無酒精飲料暢飲、在葛來分多交誼廳享用一杯飲品，以及閉館後的影城參觀，16:45 開始報到，活動於 22:00 結束。
            <strong>~A Magical Feast to Share~</strong>（2026 年 12 月 5、12 日）是專為家庭旅客安排的晚宴活動：20 歲以上 ¥29,000，小學生至 19 歲 ¥15,000，須以 3–4 人為一組預訂，餐點採共同分食的形式，17:30–20:00，不含閉館後參觀。兩場都在 2026 年 11 月 13 日至 2027 年 1 月 11 日的 Magical Winter 期間舉行。
          </p>
        </section>

        {/* Which ticket */}
        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>選擇票種</span>
          <h2 className={styles.sectionTitle}>一般門票和茶點套票，哪個比較好？</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <div className={styles.whoForIcon}>{item.icon}</div>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Steps */}
        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>步驟</span>
          <h2 className={styles.sectionTitle}>購票步驟依序是什麼？</h2>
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
          <p className={styles.bodyText} style={muted}>
            2026-12-01 確認的官網開放購買至 2027 年 3 月 31 日的參觀日，沒有公布之後日期的固定開賣日，也沒有公布哪些日子最先售罄，只說明熱門日期與時段可能售罄。日期確定後請盡早查看日曆。
          </p>
        </section>

        {/* Cancel / change */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>變更</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城門票可以取消或變更嗎？</h2>
          <p className={styles.bodyText}>
            門票無法取消並申請退款：官網說明門票不可退款、不可轉讓。在原訂時段前聯絡 Visitor Services，即可變更日期或時段，每次 ¥1,500。確認日期：{CHECKED}。
          </p>
          <p className={styles.bodyText}>
            向官方授權售票平台購買的門票，適用該經銷商在商品頁上列出的變更條款，付款前請確認所選參觀日期適用的變更條款。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 查看影城門票 →
            </KlookLink>
            <GygCompareButton slug={GYG_SLUG} listing={gygWarnerBrosStudioTourTokyo} />
          </div>
        </section>

        {/* Authorised sellers */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>購票管道</span>
          <h2 className={styles.sectionTitle}>Klook 是華納兄弟東京影城的官方授權售票平台嗎？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            是的。Klook 與 GetYourGuide 都列在 wbstudiotour.jp 的官方授權售票平台名單上（{CHECKED} 確認）。官網說明，僅透過官網或官方授權售票平台購買的門票有效，向未經授權的第三方（包括網路拍賣網站）購買的門票無法入場。
          </p>
          <Table head={["購票管道", "語言與門票", "退款與變更"]}>
            {sellerRows.map((row) => (
              <tr key={row.where}>
                <td className={styles.tdProvider}>{row.where}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.lang}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.change}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            官方規定與經銷商名單取自 wbstudiotour.jp，於 {CHECKED} 確認。經銷商價格依日期與幣別而異，因此不列出，請選擇參觀日期後在商品頁確認。
          </p>
        </section>

        {/* Time needed */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>所需時間</span>
          <h2 className={styles.sectionTitle}>東京哈利波特影城需要逛多久？</h2>
          <p className={styles.bodyText}>
            官方 FAQ 建議 3–4 小時，入場後沒有時間限制。須於門票所載的指定入場時間後 30 分鐘內入場；晚到的話，工作人員會視當天狀況安排下一個可入場的時段。確認日期：{CHECKED}。
          </p>
          <p className={styles.bodyText}>
            因此，安排半天參觀即可，不必預留一整天。在
            <Link href="/guides/attractions/tokyo-5-day-itinerary">東京 5 天行程（英文）</Link>中，下雨時可將原本的市區觀光行程改為參觀影城；行程較短的話，可在
            <Link href="/guides/attractions/tokyo-3-day-itinerary">東京 3 天行程（英文）</Link>中撥出一個上午或下午。
          </p>
        </section>

        {/* At the door */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>參觀當天</span>
          <h2 className={styles.sectionTitle}>可以在現場買票嗎？</h2>
          <p className={styles.bodyText}>
            只能購買尚未售罄的時段。官網表示現場售票處也有販售門票，但由於您想要的日期與時段可能售罄，建議事先購票。沒有先購票的話，只能買當天還有剩的時段（如果還有）。確認日期：{CHECKED}。
          </p>
        </section>

        {/* What to bring */}
        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>行李與嬰兒車</span>
          <h2 className={styles.sectionTitle}>有置物櫃嗎？可以攜帶嬰兒車入場嗎？</h2>
          <p className={styles.bodyText}>
            建築內外都有投幣式置物櫃，官方 FAQ 請旅客將大型行李箱放在室外置物櫃。可以推嬰兒車入場，服務台也有數量有限的免費租借；拖車式等非一般款式的嬰兒車不得攜入影城。多數區域可用手機與手持相機拍照、錄影，但前導影片放映廳與綠幕區不可拍攝。確認日期：{CHECKED}。
          </p>
        </section>

        {/* Access */}
        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>交通方式</span>
          <h2 className={styles.sectionTitle}>怎麼去豐島園站？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            從新宿搭都營大江戶線直達豐島園站（20 分鐘），再步行 2 分鐘到影城入口。從池袋搭西武池袋線 17 分鐘。地址是東京都練馬區春日町 1-1-7（郵遞區號 179-0074），位於東京西北部，距離山手線環狀範圍相當遠。
          </p>
          <Table head={["出發地", "路線", "車程（官方）", "東京地鐵乘車券可用？"]}>
            <tr>
              <td className={styles.tdProvider}>建議路線</td>
              <td colSpan={3} style={{ fontSize: "0.88rem" }}>
                <strong>從新宿搭都營大江戶線：不用轉車，20 分鐘，可使用東京地鐵乘車券。</strong>
              </td>
            </tr>
            {accessRows.map((row) => (
              <tr key={row.from}>
                <td className={styles.tdProvider}>{row.from}</td>
                <td style={{ fontSize: "0.88rem" }}>{row.route}</td>
                <td className={styles.tdPrice} style={{ whiteSpace: "nowrap" }}>{row.time}</td>
                <td style={{ fontSize: "0.82rem" }}>{row.pass}</td>
              </tr>
            ))}
          </Table>
          <p className={styles.bodyText} style={muted}>
            最後確認日期：{LAST_CHECKED}。車程、利木津巴士站與地址取自 wbstudiotour.jp 的官方
            <a href={OFFICIAL.location} target="_blank" rel="noopener">交通資訊頁面</a>；官網未提供從東京站或羽田機場出發的車程。此處未列出單程票價，請以售票機及各營運公司的路線查詢結果為準，金額會依您使用的票卡而異。
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            新宿路線搭的是地下鐵路線都營大江戶線，所以持有
            <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket">東京地鐵乘車券</Link>即可使用。西武池袋線屬於私鐵，不能使用。各路線由哪家公司營運，請見
            <Link href="/guides/transport/tokyo-transportation">東京交通攻略（英文）</Link>。入住大江戶線沿線的飯店，即可不需轉車直達影城；
            <Link href="/guides/attractions/where-to-stay-in-tokyo">東京住宿區域攻略（英文）</Link>比較了包括新宿在內的主要住宿區域。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/sanrio-puroland-tickets", title: "三麗鷗彩虹樂園門票 2026：價格、優先入場券、線上與現場購票" },
            { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
            { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24小時 ¥1,000、48小時 ¥1,500、72小時 ¥2,000" },
            { href: "/zh-tw/guides/attractions/tokyo-disney-tickets", title: "東京迪士尼門票（2026）：樂園與海洋怎麼買、怎麼選" },
            { href: "/zh-tw/guides/attractions/teamlab-planets-tickets", title: "teamLab Planets 門票 2026：票價、時間與預約方式" },
            { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", title: "富士山一日遊（東京出發．2026）：行程怎麼選、五合目看什麼" },
            { href: "/zh-tw/guides/attractions", title: "更多日本景點門票攻略 →" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>入場採時段制，請先選好時段</h2>
            <p className={styles.ctaBannerDesc}>
              熱門日期與時段會售罄，所以官方建議事先購票。Klook 販售相同的日期與時段指定門票，可用中文購票介面並取得電子票券。
            </p>
            <KlookLink href={WB_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              在 Klook 查看影城門票 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
