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
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import Stay22Map from "../../../../components/Stay22Map";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";
import {
  hakoneAshinokoHanaori,
  hakoneChisujiListing,
  hakoneFreepass,
  hakoneGinyu,
  hakoneGoraKadan,
  hakoneGoraKaraku,
  hakoneHotelIndigoGora,
  hakoneHotels,
  hakoneKaiSengokuhara,
  hakoneKowakienMikawaya,
  hakoneKowakienTenyu,
  hakoneRyokanKyuan,
  hakoneRyokanSameDayCards,
  hakoneRyokanTripPrep,
  hakoneSetsugetsukaSuiun,
  hakoneSusukinoharaIchinoyu,
  hakoneTensuiSaryo,
  hakoneTokinoyuSetsugetsuka,
  hakoneYoshiikeRyokan,
  hakoneYuyuListing,
  type KlookSameDayCard,
  type KlookTour,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";
import { agodaCityUrl } from "../../../../lib/agoda-links";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";

// Traditional Chinese (Taiwan / Hong Kong) edition of /guides/attractions/hakone-ryokan-private-onsen,
// as of 2026-12-20 (task jtk-20261220-TR01). Same sections, tables, FAQ (5) and CTAs as the English
// page (last reworked 19 Dec 2026, R03), in the same order. Every price, room count, time and date
// is the English page's; nothing added and no first-hand claims.
// Title term: 箱根 私人湯屋 溫泉旅館 推薦 (Taiwan / Hong Kong); 客房露天風呂 and 包場 in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 20 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 29 Dec 2026 (task jtk-20261229-R01): same additions as the English page — answer-first lead, the
// walk-from-station table with age rules, three stays under ¥50,000 (3 Feb 2027) and the Odakyu
// Romancecar + Freepass table. Title, description and H1 unchanged.

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/attractions/hakone-ryokan-private-onsen";
const SLUG = "zh-tw-hakone-ryokan-private-onsen";
const TITLE = "箱根 私人湯屋 溫泉旅館 推薦 2026：依地區與價格 15 間";
const H1 = "箱根 私人湯屋 溫泉旅館 推薦 2026：客房露天風呂與包場溫泉 15 間，依地區與價格比較";
const DESC =
  "箱根私人湯屋溫泉旅館推薦 15 間：強羅、箱根湯本、仙石原、蘆之湖。客房露天風呂與包場溫泉，2 人附晚餐與早餐 ¥45,780～¥137,500。";

const CHECKED = "2026-11-23";
const NEW_CHECKED = "2026-12-11";
const PRICE_CHECKED = "2026-12-01";
const R03_CHECKED = "2026-12-19";
const OWN = dateLabel(CHECKED, LOCALE);
const NEW_OWN = dateLabel(NEW_CHECKED, LOCALE);
const PRICE_OWN = dateLabel(PRICE_CHECKED, LOCALE);
const R03 = dateLabel(R03_CHECKED, LOCALE);
const FIRST_READ = dateLabel("2026-11-07", LOCALE);
const PASS_DATE = dateLabel("2026-10-25", LOCALE);
// Walking table, under-¥50,000 picks and Odakyu fares, as the English page (task jtk-20261229-R01).
const R01_CHECKED = "2026-12-29";
const R01 = dateLabel(R01_CHECKED, LOCALE);
const ODAKYU_ROMANCECAR_URL = "https://odakyu-global.com/passes/romancecar/";
const ODAKYU_FREEPASS_URL = "https://odakyu-global.com/passes/hakone-freepass/";

const TRIPCOM = tripcomHotelListUrl("hakone", SLUG);
const AGODA = agodaCityUrl("hakone", LOCALE, SLUG);
const YURYO_PRICE_URL = "https://www.hakoneyuryo.jp/price/";
const YURYO_PRIVATE_URL = "https://www.hakoneyuryo.jp/spa/private/";
const HK_HOLIDAYS_URL = "https://www.gov.hk/en/about/abouthk/holiday/2027.htm";
const HANAORI_ACCESS_URL = "https://ashinoko-hanaori.orixhotelsandresorts.com/access/";

const HOTELS_URL = klookFor(hakoneHotels.url, LOCALE);
const FREEPASS_URL = klookFor(hakoneFreepass.url, LOCALE);
const k = (tour: KlookTour) => klookFor(tour.url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cellStyle = { fontSize: "0.86rem" } as const;
const pRel = "sponsored nofollow noopener";

/** Not on Klook: the row links the inn's own site, and its button goes to Klook's Hakone hotels. */
const saraOfficial: KlookTour = {
  title: "Tsuki no Yado Sara",
  desc: "箱根湯本站步行 10 分鐘，56 間客房全部附露天風呂",
  url: "https://dormy-hotels.com/resort/hotels/sara/",
};

type Inn = {
  hotel: KlookTour;
  ja: string;
  official?: boolean;
  area: string;
  type: string;
  roomBath: string;
  reservedBath: string;
  meals: string;
  access: string;
  station: string;
  price: string | null;
  priceNote: string;
};

const CALENDAR_ONLY = "僅能在訂房頁面選擇日期後查看";

const inns: Inn[] = [
  {
    hotel: hakoneYoshiikeRyokan,
    ja: "吉池旅館",
    area: "箱根湯本",
    type: "部分客房＋預約制私人湯屋",
    roomBath: "露天：Shiki no Ma（4 間）與 Hollywood Twin。半露天：Family Suite",
    reservedBath: "室內私人湯屋 2 處，收費，需事先預約",
    meals: "可選附餐或不附餐方案，在餐廳用餐",
    access: "箱根湯本站步行 7 分鐘",
    station: "箱根湯本，步行 7 分鐘",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: saraOfficial,
    ja: "月の宿 紗ら",
    official: true,
    area: "箱根湯本",
    type: "所有客房＋私人湯屋 2 處",
    roomBath: "全部 56 間客房均設有面向須雲川的露天風呂（不是溫泉水，只有 58㎡ 客房是溫泉）",
    reservedBath: "私人湯屋 2 處",
    meals: "附晚餐與早餐方案，或不含餐方案",
    access: "箱根湯本站步行 10 分鐘，或搭 ¥200 接駁車",
    station: "箱根湯本，步行 10 分鐘",
    price: "附早餐 ¥50,200",
    priceNote: "12 月 16 日，當晚沒有販售附晚餐方案。不含餐方案 ¥45,200",
  },
  {
    hotel: hakoneGinyu,
    ja: "箱根吟遊",
    area: "宮之下",
    type: "所有客房",
    roomBath: "所有客房：面向早川溪谷的露台露天風呂",
    reservedBath: "整棟 Ginyu Spa，21:00～23:00，預約制",
    meals: "懷石晚餐與早餐，在客房內享用",
    access: "宮之下站（箱根登山電車）步行 3 分鐘",
    station: "宮之下，步行 3 分鐘",
    price: "¥85,000～¥133,400",
    priceNote: "依官方價目表，價格隨季節變動；含晚餐與早餐",
  },
  {
    hotel: hakoneKowakienMikawaya,
    ja: "箱根小涌園 三河屋旅館",
    area: "小涌谷",
    type: "部分客房＋免費家庭風呂",
    roomBath: "露天：25 間中的 10 間",
    reservedBath: "半露天家庭風呂 1 處，免費，不需預約，約 60 分鐘",
    meals: "在本館餐廳享用晚餐，不提供客房內用餐",
    access: "蓬萊園巴士站，或從強羅站搭接駁車約 10 分鐘",
    station: "強羅，接駁車約 10 分鐘",
    price: "¥73,920 起",
    priceNote: "附露天風呂的客房，含晚餐與早餐，12 月 16 日",
  },
  {
    hotel: hakoneRyokanKyuan,
    ja: "弓庵",
    area: "二之平（小涌谷）",
    type: "所有客房",
    roomBath: "全部 10 間：露天 2 間、半露天 8 間。沒有大浴場",
    reservedBath: "Ryujin，40 分鐘，收費，需事先預約",
    meals: "懷石晚餐與早餐，部分客房可在房內用餐",
    access: "可在雕刻之森站等地接送，14:30～17:30，需事先提出",
    station: "可預約從雕刻之森站接送",
    price: "¥90,000～¥106,000",
    priceNote: "平日標準價格，本館",
  },
  {
    hotel: hakoneKowakienTenyu,
    ja: "箱根小涌園 天悠",
    area: "二之平（小涌谷）",
    type: "所有客房",
    roomBath: "全部 150 間：信樂燒浴槽的溫泉露天風呂",
    reservedBath: "未另列私人湯屋；客房露天風呂即可私人使用",
    meals: "Dining Hakone 的日西式自助餐或套餐，6 間特別室可在房內享用晚餐",
    access: "從箱根湯本搭巴士約 20 分鐘到天悠站，或從強羅搭免費接駁車約 10 分鐘",
    station: "強羅，免費接駁車約 10 分鐘",
    price: "¥92,400 起",
    priceNote: "自助式晚餐與早餐，12 月 16 日。只附早餐 ¥77,000",
  },
  {
    hotel: hakoneGoraKadan,
    ja: "強羅花壇",
    area: "強羅",
    type: "部分客房＋私人湯屋",
    roomBath: "露天：Aoi、Fuji、Ume 套房，Matsu、Tsubaki、Suzukake 與大石浴槽客房",
    reservedBath: "官方網站列有私人湯屋，預約方式請直接向旅館洽詢",
    meals: "晚餐與早餐，原則上在客房內",
    access: "強羅站步行 5 分鐘，或打電話叫免費接駁車",
    station: "強羅，步行 5 分鐘",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneGoraKaraku,
    ja: "箱根強羅 佳ら久",
    area: "強羅",
    type: "所有客房＋私人湯屋 3 處",
    roomBath: "所有客房：陽台上的溫泉露天風呂",
    reservedBath: "私人湯屋 3 處",
    meals: "Mutsuki 的日式套餐晚餐 17:00～21:30，或燒烤餐廳",
    access: "JR 小田原站免費接駁車，每天 2 班，線上預約，45～50 分鐘",
    station: "JR 小田原，免費接駁車 45～50 分鐘",
    price: "¥137,500 起",
    priceNote: "豪華客房方案，含日式晚餐與早餐，12 月 16 日",
  },
  {
    hotel: hakoneTokinoyuSetsugetsuka,
    ja: "季の湯 雪月花",
    area: "強羅",
    type: "所有客房＋私人湯屋 3 處",
    roomBath: "全部 158 間：檜木露天風呂。旅館說明客房浴池不是溫泉水",
    reservedBath: "私人露天湯屋 3 處（Hanagasumi、Kangetsu、Manten）",
    meals: "兩間餐廳：季節火鍋與日式套餐，或和牛涮涮鍋與壽司",
    access: "強羅站步行 1 分鐘",
    station: "強羅，步行 1 分鐘",
    price: "¥66,200 起",
    priceNote: "含鰻魚與和牛晚餐及早餐的方案，12 月 16 日。只附早餐 ¥50,600",
  },
  {
    hotel: hakoneSetsugetsukaSuiun,
    ja: "雪月花別邸 翠雲",
    area: "強羅",
    type: "所有客房",
    roomBath: "所有客房：天然溫泉的檜木露天風呂",
    reservedBath: "未列出",
    meals: "日式套餐晚餐與早餐。僅接待國中生以上的旅客",
    access: "強羅站步行 5 分鐘，登山纜車公園下站步行 1 分鐘",
    station: "強羅，步行 5 分鐘",
    price: "¥87,000 起",
    priceNote: "標準方案，附晚餐與早餐，12 月 16 日。只附早餐 ¥79,600",
  },
  {
    hotel: hakoneTensuiSaryo,
    ja: "天翠茶寮",
    area: "強羅",
    type: "部分客房",
    roomBath: "別館：3 種附溫泉露天風呂（木賀溫泉）的房型。本館：露天、半露天與景觀浴池客房",
    reservedBath: "未列出",
    meals: "懷石晚餐",
    access: "強羅站步行 2～3 分鐘",
    station: "強羅，步行 2～3 分鐘",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneHotelIndigoGora,
    ja: "ホテルインディゴ箱根強羅",
    area: "強羅（木賀）",
    type: "客房溫泉浴池",
    roomBath: "IHG 列出客房溫泉浴池，但沒有說明各房型是否為露天，請查看房型說明",
    reservedBath: "共用溫泉 Spa，男女混浴，須穿泳衣",
    meals: "Riverside Kitchen & Bar，自助式早餐",
    access: "小田原站免費接駁車，強羅站可預約接送",
    station: "強羅，可預約接送",
    price: null,
    priceNote: "僅能在訂房頁面搜尋日期後查看",
  },
  {
    hotel: hakoneKaiSengokuhara,
    ja: "界 仙石原",
    area: "仙石原",
    type: "所有客房",
    roomBath: "全部 16 間：露台上的私人露天風呂",
    reservedBath: "未列出",
    meals: "懷石晚餐",
    access: "從強羅站開車約 15 分鐘。沒有接駁車",
    station: "強羅，開車約 15 分鐘",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneSusukinoharaIchinoyu,
    ja: "すすきの原 一の湯",
    area: "仙石原",
    type: "所有客房",
    roomBath: "所有客房：露天風呂（雙床、和室與桑拿套房房型）",
    reservedBath: "未列出",
    meals: "米澤牛涮涮鍋與 70 分鐘飲料暢飲，日式早餐",
    access: "從箱根湯本搭箱根登山巴士約 30 分鐘到台之岳（Daigatake）站，下車步行 1 分鐘",
    station: "箱根湯本，巴士約 30 分鐘",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneAshinokoHanaori,
    ja: "箱根・芦ノ湖 はなをり",
    area: "蘆之湖（桃源台）",
    type: "部分客房＋預約制私人湯屋",
    roomBath: "以附露天風呂販售的豪華、標準與休閒雙床房型",
    reservedBath: "半露天私人湯屋 2 處，40 分鐘 ¥3,000，僅限房客，需事先預約",
    meals: "日西式自助晚餐與早餐",
    access: "桃源台（空中纜車、觀光船）步行可到，從強羅搭免費接駁車約 20 分鐘",
    station: "桃源台（空中纜車），步行 3 分鐘",
    price: "¥45,780 起",
    priceNote: "露天風呂客房，自助式晚餐與早餐，12 月 16 日",
  },
];

const officialSources = [
  ["Yoshiike Ryokan", "https://www.yoshiike.org/"],
  ["Hakone Ginyu", "https://www.hakoneginyu.co.jp/en/"],
  ["Mikawaya", "https://hakonekowakien-mikawaya.jp/"],
  ["Kyuan", "https://kyuan.jp/"],
  ["Ten-yu", "https://www.ten-yu.com/room.html"],
  ["Gora Kadan", "https://www.gorakadan.com/"],
  ["Karaku", "https://gora-karaku.orixhotelsandresorts.com/"],
  ["KAI Sengokuhara", "https://hoshinoresorts.com/en/hotels/kaisengokuhara/"],
  ["Susukinohara Ichinoyu", "https://www.ichinoyu.co.jp/facilities/susuki/"],
  ["Hanaori", "https://ashinoko-hanaori.orixhotelsandresorts.com/contents/kashikiri/"],
  ["Tsuki no Yado Sara", "https://dormy-hotels.com/resort/hotels/sara/rooms/"],
  ["Tokinoyu Setsugetsuka", "https://dormy-hotels.com/resort/hotels/setsugetsuka/room/"],
  ["Setsugetsuka Bettei Suiun", "https://dormy-hotels.com/resort/hotels/suiun/"],
  ["Tensui Saryo", "https://www.tensui-saryo.com/category03/"],
  ["Hotel Indigo Hakone Gora", "https://www.ihg.com/hotelindigo/hotels/us/en/hakone/hkhhg/hoteldetail"],
] as const;

const priceSources = [
  ["Karaku", "https://go-ohr.reservation.jp/ja/hotels/ohr-gora-karaku/plans"],
  ["Hanaori", "https://go-ohr.reservation.jp/ja/hotels/ohr-ashinoko-hanaori/plans"],
  ["Ten-yu", "https://go-fujita-kanko.reservation.jp/ja/hotels/fkg026/plans"],
  ["Mikawaya", "https://go-fujita-kanko.reservation.jp/ja/hotels/fkg027/plans"],
  ["Hakone Ginyu", "https://www.hakoneginyu.co.jp/reservation.html"],
  ["Kyuan", "https://reserve.489ban.net/client/kyuan/0/plan"],
  ["Setsugetsuka、Suiun、Sara", "https://dormy-hotels.com/reserve/search-plan"],
] as const;

const areaRows = [
  {
    area: "強羅",
    inns: "所有客房：Karaku、Setsugetsuka、Suiun。部分客房：Gora Kadan、Tensui Saryo。客房溫泉浴池：Hotel Indigo",
    budget: "¥66,200（Setsugetsuka）～¥137,500（Karaku）",
    fromYumoto: "箱根登山電車 40～45 分鐘",
    bestFor: "箱根環狀路線：登山纜車、空中纜車、雕刻之森美術館",
  },
  {
    area: "小涌谷、二之平",
    inns: "所有客房：Kyuan、Ten-yu。部分客房：Mikawaya",
    budget: "¥73,920（Mikawaya）～¥106,000（Kyuan）",
    fromYumoto: "巴士約 20 分鐘。Ten-yu 與 Mikawaya 也有從強羅出發的接駁車",
    bestFor: "所有客房都有露天風呂的大型旅館（Ten-yu，150 間）",
  },
  {
    area: "宮之下",
    inns: "所有客房：Hakone Ginyu",
    budget: "¥85,000～¥133,400（Ginyu 官方價目表，依季節）",
    fromYumoto: "箱根登山電車約 28 分鐘，再步行 3 分鐘",
    bestFor: "在客房享用懷石料理、溪谷景觀",
  },
  {
    area: "箱根湯本",
    inns: "所有客房：Tsuki no Yado Sara。部分客房：Yoshiike",
    budget: "附早餐 ¥50,200（Sara）。Yoshiike 僅能在訂房頁面選擇日期後查看",
    fromYumoto: "從車站步行 7～10 分鐘",
    bestFor: "晚到或早走的行程。浪漫特快的終點站",
  },
  {
    area: "仙石原",
    inns: "所有客房：KAI Sengokuhara、Susukinohara Ichinoyu",
    budget: "僅能在訂房頁面選擇日期後查看",
    fromYumoto: "箱根登山巴士約 30 分鐘",
    bestFor: "安靜。只能搭巴士或開車前往",
  },
  {
    area: "蘆之湖（桃源台）",
    inns: "部分客房：Hanaori",
    budget: "¥45,780（15 間中最低）",
    fromYumoto: "經由強羅前往，約需 60～65 分鐘（電車，再搭旅館免費接駁車約 20 分鐘）",
    bestFor: "觀光船碼頭與空中纜車站就在旅館附近",
  },
];

const bathTypeRows = [
  {
    kind: "所有客房都有露天風呂",
    what: "在客房的露台或陽台上，整晚專屬",
    cost: "含在房價內：2 人 ¥45,200～¥137,500",
    stays: "Sara、Hakone Ginyu、Kyuan、Ten-yu、Karaku、Setsugetsuka、Suiun、KAI Sengokuhara、Susukinohara Ichinoyu（9 間）",
  },
  {
    kind: "部分房型有露天風呂",
    what: "同上，但必須預訂該房型",
    cost: "Hanaori ¥45,780（沒有露天風呂的房型 ¥43,060），Mikawaya ¥73,920（沒有露天風呂的房型 ¥42,240）",
    stays: "Yoshiike、Mikawaya、Gora Kadan、Tensui Saryo、Hanaori（5 間）",
  },
  {
    kind: "在旅館預約的私人湯屋（貸切風呂）",
    what: "與客房分開的浴池，每次預約使用，使用期間可鎖門，僅限房客",
    cost: "Hanaori 40 分鐘 ¥3,000；Kyuan 40 分鐘，收費；Yoshiike 收費",
    stays: "Hanaori（2 處）、Karaku（3 處）、Setsugetsuka（3 處）、Sara（2 處）、Yoshiike（2 處，室內）、Kyuan（1 處）、Ginyu Spa 21:00～23:00",
  },
  {
    kind: "免費家庭風呂，先到先用",
    what: "半露天，不需預約，約 60 分鐘",
    cost: "房客免費",
    stays: "Mikawaya",
  },
  {
    kind: "日間泡湯設施（不住宿可用）",
    what: "附休息區的私人露天湯屋，120 分鐘",
    cost: "每間 ¥10,400～¥15,400（平日 2 人以下 ¥10,400）",
    stays: "箱根湯本的 Hakone Yuryo（箱根湯寮，19 間；屬於日間泡湯設施，並非住宿型溫泉旅館）",
  },
];

const walkRows = [
  { inn: "Yoshiike", station: "箱根湯本", walk: "7 分鐘（或共乘巴士 3 分鐘）", bath: "部分客房", age: "有兒童價", price: "僅能在訂房日曆查看" },
  { inn: "Tsuki no Yado Sara", station: "箱根湯本", walk: "10 分鐘", bath: "所有客房（非溫泉水，58 m² 客房除外）", age: "未載明", price: "附早餐 ¥48,400；附晚餐 ¥56,400" },
  { inn: "Setsugetsuka", station: "強羅", walk: "1 分鐘", bath: "所有客房（檜木，非溫泉水）", age: "未載明", price: "附晚餐與早餐 ¥47,000" },
  { inn: "Tensui Saryo", station: "強羅", walk: "2～3 分鐘", bath: "部分客房", age: "別館：小學生以下不可入住", price: "僅能在訂房日曆查看" },
  { inn: "Hakone Ginyu", station: "宮之下", walk: "3 分鐘", bath: "所有客房", age: "有兒童價", price: "依季節 ¥85,000～¥133,400（價目表）" },
  { inn: "Hanaori", station: "桃源台（空中纜車）", walk: "約 3 分鐘", bath: "部分房型", age: "未載明", price: "附晚餐與早餐 ¥41,360" },
  { inn: "Suiun", station: "強羅", walk: "5 分鐘（公園下站 1 分鐘）", bath: "所有客房，溫泉水", age: "★ 僅限國中生以上入住", price: "附晚餐與早餐 ¥79,000" },
];

const under50Rows = [
  { inn: "Hanaori", where: "蘆之湖，桃源台站約 3 分鐘", room: "附露天風呂的休閒雙床房，自助式晚餐與早餐", price: "¥41,360" },
  { inn: "Setsugetsuka", where: "強羅，車站 1 分鐘", room: "所有客房都有檜木露天風呂（非溫泉水），標準方案附晚餐與早餐", price: "¥47,000" },
  { inn: "Tsuki no Yado Sara", where: "箱根湯本，車站 10 分鐘", room: "所有客房都有露天風呂，只附早餐（附晚餐 ¥56,400）", price: "¥48,400" },
];

const bookingRows: string[][] = [
  ["2026 年 12 月 16 日（三）（比較用）", "¥45,780", "¥137,500", "¥92,400", "¥73,920"],
  ["2026 年 12 月 31 日（四）", "¥120,920，剩 3 間", "售罄", "¥125,400", "露天風呂客房已售罄（只剩沒有浴池的客房與別館套房）"],
  ["2027 年 1 月 2 日（六）", "¥95,260", "¥138,500，該房型剩 1 間", "除 2 晚方案外已售罄", "售罄"],
  ["2027 年 1 月 13 日（三）", "沒有可預訂的方案", "沒有可預訂的方案", "¥90,200", "露天風呂客房販售中"],
  ["2027 年 2 月 6 日（六）（農曆新年）", "露天風呂客房已售罄（沒有浴池的客房 ¥53,100）", "¥122,000 起", "附晚餐的標準露天風呂客房已售罄", "露天風呂客房販售中"],
  ["2027 年 2 月 10 日（三）", "¥42,720", "¥128,000", "¥91,960（30 天前預訂）", "露天風呂客房販售中"],
];

const faqItems: FaqItem[] = [
  {
    q: "箱根哪些溫泉旅館有客房露天風呂（私人湯屋）？",
    a: `本文的 15 間住宿中，有 9 間的所有客房都附露天風呂：箱根湯本的 Tsuki no Yado Sara、宮之下的 Hakone Ginyu、二之平的 Kyuan 與 Ten-yu、強羅的 Karaku、Setsugetsuka 與 Suiun，以及仙石原的 KAI Sengokuhara 與 Susukinohara Ichinoyu。Yoshiike、Mikawaya、Gora Kadan、Hanaori 與 Tensui Saryo 僅部分房型設有露天風呂。Sara 與 Setsugetsuka 的客房浴池不是溫泉水。以上都是各旅館官方網站上的說明，於${OWN}與${NEW_OWN}確認。`,
  },
  {
    q: "箱根附私人湯屋的溫泉旅館一晚多少錢？",
    a: `以官方訂房頁面公布 2026 年 12 月 16 日（三）價格的 8 間計算，2 人附晚餐與早餐一晚 ¥45,780～¥137,500：蘆之湖的 Hanaori ¥45,780、強羅的 Setsugetsuka ¥66,200、強羅的 Suiun ¥87,000、強羅的 Karaku ¥137,500。Hakone Ginyu 的官方價目表依季節為 2 人 ¥85,000～¥133,400。2027 年 2 月 3 日（三）有 3 間 2 人低於 ¥50,000：附晚餐與早餐的 Hanaori ¥41,360 與 Setsugetsuka ¥47,000，以及附早餐的 Tsuki no Yado Sara ¥48,400（${R01}確認）。週末、11 月與新年期間價格更高。`,
  },
  {
    q: "想住附私人湯屋的旅館，箱根住哪一區比較好？",
    a: "第一次去選強羅：15 間中有 6 間在強羅，從強羅站搭乘登山纜車，可前往空中纜車的轉乘站，從箱根湯本搭箱根登山電車 40～45 分鐘。附客房露天風呂且價格最低的是蘆之湖的 Hanaori（2 人附晚餐 ¥45,780）。交通時間最短的是箱根湯本：從新宿搭乘浪漫特快約 80 分鐘（在車資或箱根周遊券之外另付 ¥1,200），Yoshiike 距離車站步行 7 分鐘、Sara 10 分鐘。想要安靜可選仙石原，只能搭巴士或開車前往。",
  },
  {
    q: "不住宿也能在箱根泡私人湯屋嗎？",
    a: `可以。箱根湯本站搭免費接駁車 3 分鐘的日間泡湯設施（不住宿可用）Hakone Yuryo（箱根湯寮）有 19 間私人露天湯屋：2 人以下的包廂 120 分鐘平日 ¥10,400、週末 ¥11,400，4 人以下的包廂 ¥12,400～¥15,400。可在 1 個月前開始線上預約。溫泉旅館的私人湯屋僅限房客使用。${R03}確認。`,
  },
  {
    q: "2027 年 1～2 月的箱根溫泉旅館要多早預訂？",
    a: "如果是 12 月 31 日～1 月 3 日，或 2 月 6 日的農曆新年週末，建議現在就預訂：12 月 19 日時 Karaku 的 12 月 31 日已售罄，Hanaori 2 月 6 日的露天風呂客房也已售罄。1 月中旬與 2 月的平日仍有空房，價格與 12 月平日差不多，例如 2 月 10 日 2 人 Hanaori ¥42,720、Ten-yu ¥91,960。",
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "新宿–箱根湯本 浪漫特快",
    kind: "列車座位",
    ctaLabel: "查看浪漫特快座位 →",
    why: "浪漫特快全車指定席。最快的班次從新宿到箱根湯本 75 分鐘，前往旅館的巴士與箱根登山電車都從箱根湯本出發。",
  },
  {
    label: "箱根大涌谷、蘆之湖、箱根神社巴士之旅",
    kind: "一日遊",
    ctaLabel: "查看箱根一日遊 →",
    why: "適合入住前一天，或旅館客滿時：從東京出發，由導遊帶領搭巴士前往大涌谷、空中纜車與蘆之湖觀光船。",
  },
  {
    label: "箱根觀光船、登山纜車、大涌谷一日遊",
    kind: "一日遊",
    ctaLabel: "查看觀光船與纜車行程 →",
    why: "蘆之湖觀光船與越過大涌谷的纜車一次預訂，適合想參加箱根景點的導覽行程、晚上在旅館放鬆的旅客。",
  },
];
const sameDayCards = hakoneRyokanSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}));

const PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "新宿–箱根湯本 浪漫特快",
    ctaLabel: "查看浪漫特快 →",
    why: "箱根周遊券不含浪漫特快的座位。最快的班次從新宿到箱根湯本 75 分鐘，本文大部分旅館標示約 90 分鐘。",
  },
  {
    label: "箱根大涌谷、蘆之湖、箱根神社巴士之旅",
    ctaLabel: "查看箱根一日遊 →",
    why: "如果所選日期無法住宿，可參加從東京出發的導覽巴士，一天走完大涌谷、空中纜車與蘆之湖觀光船。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "Gora Kadan 的接駁車要在車站打電話叫車，巴士時刻用手機查最方便。",
  },
  {
    label: "箱根所有飯店",
    ctaLabel: "查看箱根飯店 →",
    why: "如果本文的旅館在所選日期客滿，這是比較其他旅館最快的方式。請確認房型是否附浴池。",
  },
  {
    label: "箱根周遊券（2 日券、3 日券）",
    ctaLabel: "查看箱根周遊券 →",
    why: "沒有 1 日券，適合在箱根住一晚的行程。依小田急公布的價格，新宿出發 2 日券 ¥7,100。",
  },
];
const prepItems: KlookTripPrepItem[] = hakoneRyokanTripPrep.map((item, i) => withKlookLocale(item, LOCALE, PREP_ZH[i] ?? {}));

const tourPicks: KlookTour[] = inns
  .filter((row) => !row.official)
  .map((row) => withKlookLocale(row.hotel, LOCALE, { desc: `${row.area}。${row.roomBath}` }));

const trail: Crumb[] = [...TRAIL_BASE["zh-tw"], { label: "箱根私人湯屋溫泉旅館" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <>
      {items.map(([name, href], i) => (
        <span key={href}>
          {name} <a href={href} target="_blank" rel="noopener noreferrer">{href.replace(/^https:\/\//, "")}</a>
          {i < items.length - 1 ? "；" : "。"}
        </span>
      ))}
    </>
  );
}

function InnName({ row, ja }: { row: Inn; ja?: boolean }) {
  return (
    <>
      {row.official ? (
        <a href={row.hotel.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", fontWeight: 600 }}>
          {row.hotel.title}
        </a>
      ) : (
        <KlookLink href={k(row.hotel)} target="_blank" rel={KLOOK_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
          {row.hotel.title}
        </KlookLink>
      )}
      {ja && (
        <>
          <br />
          <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>{row.ja}</span>
        </>
      )}
    </>
  );
}

function BookCell({ row }: { row: Inn }) {
  return (
    <KlookLink href={row.official ? HOTELS_URL : k(row.hotel)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
      {row.official ? "Klook 附近住宿 →" : "Klook →"}
    </KlookLink>
  );
}

export default function ZhTwHakoneRyokanPrivateOnsenPage({ updated }: { updated: PageUpdated }) {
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
            客房專屬的露天風呂，或 40 分鐘的預約制私人湯屋。從箱根湯本到蘆之湖共 15 間住宿，並列各旅館官方訂房頁面上的雙人房價。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "15 間、6 個地區", "2 人價格", "客房露天風呂或預約制私人湯屋"].map((t) => (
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
            客房附露天風呂的<strong>箱根私人湯屋溫泉旅館</strong>，<strong>2 人附晚餐與早餐 ¥41,360 起</strong>（蘆之湖的 Hanaori，2027 年 2 月 3 日（三），旅館官方訂房頁面），本文 15 間中有 3 間 2 人低於 ¥50,000。從新宿搭乘浪漫特快到箱根湯本<strong>約 80 分鐘</strong>，在新宿出發 2 日券箱根周遊券 ¥7,100 之外另付 ¥1,200；再搭箱根登山電車 40～45 分鐘到強羅站，Setsugetsuka 距離車站步行 1 分鐘。
          </p>
          <p className={styles.bodyText}>
            這些旅館大多位於強羅：15 間中有 6 間在強羅，鄰近的小涌谷與二之平另有 3 間。以 12 月的週三為例，各旅館官方 2 人附晚餐與早餐一晚 <strong>¥45,780～¥137,500</strong>（Hanaori ¥45,780、Setsugetsuka ¥66,200、強羅的 Karaku ¥137,500）；新年期間房價更高，也最早售罄（Hanaori 12 月 31 日 ¥120,920，Karaku 當晚已客滿）。
          </p>
          <p className={styles.bodyText}>
            15 間中有 9 間的所有客房都附露天風呂。如果只想預約一次私人湯屋，小涌谷 Mikawaya 的家庭風呂免費提供給房客使用，Hanaori 的 2 處半露天私人湯屋 40 分鐘 ¥3,000；如果不住宿，也可以前往箱根湯本的 Hakone Yuryo，使用 19 間私人露天湯屋，120 分鐘 ¥10,400 起。所有浴池資訊都來自各旅館官方網站，於{OWN}、{NEW_OWN}、{R03}與{R01}確認；價格於{PRICE_OWN}、{NEW_OWN}、{R03}與{R01}確認。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>旅館清單</span>
          <h2 className={styles.sectionTitle}>依預算推薦的箱根私人湯屋溫泉旅館</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2 人附晚餐 ¥50,000 以下選蘆之湖的 Hanaori（¥45,780）；¥70,000 以下選強羅站步行 1 分鐘的 Setsugetsuka（¥66,200）；¥100,000 以下選強羅的 Suiun（¥87,000）或宮之下的 Hakone Ginyu（¥85,000 起），兩間的客房浴池都是溫泉水；預算更高可選強羅的 Karaku（¥137,500）。所有價格都是 2026 年 12 月 16 日各旅館官方訂房頁面的價格。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅館", "地區", "私人露天風呂", "2 人 1 晚", "最近車站", "預訂"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>依預算推薦</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>¥50,000 以下：</strong>Hanaori，蘆之湖，¥45,780。{" "}
                      <strong>¥70,000 以下：</strong>Setsugetsuka，強羅，¥66,200。{" "}
                      <strong>¥100,000 以下：</strong>Suiun，強羅，¥87,000。{" "}
                      <strong>不限預算：</strong>Karaku，強羅，¥137,500。以上皆為 2 人附晚餐與早餐。{" "}
                      <strong>交通最方便：</strong>箱根湯本的 Yoshiike 或 Sara。{" "}
                      <strong>安靜：</strong>仙石原（KAI Sengokuhara、Susukinohara Ichinoyu）。
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <InnName row={row} ja />
                      </td>
                      <td style={cellStyle}>{row.area}</td>
                      <td style={cellStyle}>{row.type}</td>
                      <td style={cellStyle}>
                        {row.price ? <strong>{row.price}</strong> : "請在 Klook 查看所選日期的價格"}
                        <br />
                        <span style={{ color: "var(--text-muted)" }}>{row.priceNote}</span>
                      </td>
                      <td style={cellStyle}>{row.station}</td>
                      <td style={cellStyle}>
                        <BookCell row={row} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{NEW_CHECKED}（前 10 間的價格：{PRICE_CHECKED}）。價格為各旅館官方價格，成人 2 名同住 1 間、含稅，以附私人浴池的最低房型計算；「12 月 16 日」指 2026 年 12 月 16 日（三）入住。價格頁面：<SourceList items={priceSources} /> 各旅館官方網站：<SourceList items={officialSources} /> 相同入住日期在 Klook 上的房價可能不同，Klook 的箱根住宿另加每人每晚 ¥150 的入湯稅。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 比較箱根溫泉旅館 →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneSetsugetsukaSuiun)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Suiun →
            </KlookLink>
            <KlookLink href={k(hakoneGoraKaraku)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Karaku →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards
          heading="怎麼去旅館？還要預訂什麼？"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={
            <>
              從新宿搭乘浪漫特快前往箱根湯本，車程 75 分鐘至約 90 分鐘。環狀路線的時間安排請見{" "}
              <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">東京出發箱根一日遊（英文）</Link>，將旅館住宿安排進行程請見{" "}
              <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en">箱根兩天一夜行程（英文）</Link>。
            </>
          }
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>快速解答</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>所有客房均附露天風呂，搭乘電車即可抵達</p>
                <p className={styles.verdictStatValue}>Hakone Ginyu，步行 3 分鐘</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>附客房露天風呂的最低房價</p>
                <p className={styles.verdictStatValue}>Hanaori，2 人 ¥45,780</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>不入住附露天風呂的房型，也能預約私人湯屋</p>
                <p className={styles.verdictStatValue}>Mikawaya（免費）、Hanaori（¥3,000）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>離浪漫特快車站最近</p>
                <p className={styles.verdictStatValue}>Yoshiike，步行 7 分鐘</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>簡單來說：</strong>想要客房露天風呂又在房內用餐，選 Hakone Ginyu 或 Kyuan；想住所有客房都有露天風呂的大型旅館，選 Ten-yu 或 Karaku；想要安靜，選 KAI Sengokuhara 或 Susukinohara Ichinoyu；想住湖邊，選 Hanaori；交通最方便，選 Yoshiike。
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看 Hakone Ginyu →
              </KlookLink>
              <KlookLink href={k(hakoneKowakienTenyu)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                在 Klook 查看 Ten-yu →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>地區</span>
          <h2 className={styles.sectionTitle}>箱根住哪一區比較好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果要走箱根環狀路線，選強羅：15 間中有 6 間在強羅，從強羅站搭乘登山纜車，可前往空中纜車的轉乘站，從箱根湯本 40～45 分鐘。晚到或早走選箱根湯本，想要安靜選仙石原，想找附客房露天風呂的最低價選蘆之湖（Hanaori，2 人 ¥45,780）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地區", "附私人湯屋的住宿", "2 人附晚餐與早餐", "從箱根湯本", "適合"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>推薦</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>第一次去：</strong>強羅（附客房露天風呂的住宿最多，也是環狀路線的起點）。{" "}
                      <strong>價格最低：</strong>蘆之湖，Hanaori ¥45,780。{" "}
                      <strong>交通時間最短：</strong>箱根湯本，從車站步行 7～10 分鐘。{" "}
                      <strong>安靜：</strong>仙石原。
                    </td>
                  </tr>
                  {areaRows.map((row) => (
                    <tr key={row.area}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.area}</td>
                      <td style={cellStyle}>{row.inns}</td>
                      <td style={cellStyle}>{row.budget}</td>
                      <td style={cellStyle}>{row.fromYumoto}</td>
                      <td style={cellStyle}>{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{R03_CHECKED}。價格為 2026 年 12 月 16 日（三）各旅館官方價格（於{PRICE_OWN}與{NEW_OWN}確認）；時間依各旅館交通頁面與 Hakone Navi。經強羅前往蘆之湖時，在電車時間上再加 Hanaori 的免費接駁車約 20 分鐘（
            <a href={HANAORI_ACCESS_URL} target="_blank" rel="noopener noreferrer">ashinoko-hanaori.orixhotelsandresorts.com/access/</a>
            ）。從新宿出發請再加上到箱根湯本的浪漫特快時間：最快 75 分鐘，其他班次約 90 分鐘。箱根登山電車、登山纜車、空中纜車與箱根登山巴士都可以使用 2 日券{" "}
            <Link href="/zh-tw/guides/attractions/hakone-free-pass" style={linkStyle}>箱根周遊券</Link>；伊豆箱根巴士不能使用。
          </p>
          <Stay22Map place="hakoneOnsen" locale={LOCALE} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              Klook 箱根溫泉旅館 →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              強羅：Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              蘆之湖：Hanaori →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h2 className={styles.sectionTitle}>用同樣日期在 Trip.com 與 Agoda 比較</h2>
          <p className={styles.bodyText}>
            輸入日期打開箱根的住宿清單，確認房型說明中有寫露天風呂（open-air bath）或私人溫泉（private onsen）。價格為各網站自己的價格，會依日期變動。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel={pRel} data-partner="tripcom" className={styles.verdictBtn}>
              在 Trip.com 比較箱根溫泉旅館 →
            </a>
            <a href={AGODA} target="_blank" rel={pRel} data-partner="agoda" className={styles.verdictBtn}>
              在 Agoda 比較箱根飯店 →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>車站附近</span>
          <h2 className={styles.sectionTitle}>哪些箱根溫泉旅館從車站步行就能到？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            15 間中有 7 間。從新宿出發的浪漫特快停靠的箱根湯本站，步行到 Yoshiike 7 分鐘、到 Tsuki no Yado Sara 10 分鐘。再往山上，Setsugetsuka 距強羅站 1 分鐘、Tensui Saryo 2～3 分鐘、Suiun 5 分鐘，Hakone Ginyu 距宮之下站 3 分鐘，Hanaori 距空中纜車桃源台站約 3 分鐘。15 間中沒有一間自稱「僅限成人（adults only）」，最接近的是只接待國中生以上房客的 Suiun（★）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅館", "車站", "步行", "客房露天風呂", "兒童", "2 人 1 晚（2027 年 2 月 3 日）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>推薦</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>下了浪漫特快就到：</strong>Sara，10 分鐘，所有客房都有露天風呂。{" "}
                      <strong>離車站最近：</strong>Setsugetsuka，強羅站 1 分鐘，附晚餐 ¥47,000。{" "}
                      <strong>偏向成人：</strong>Suiun，強羅站 5 分鐘，所有客房露天風呂都是溫泉水。
                    </td>
                  </tr>
                  {walkRows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={cellStyle}>{row.station}</td>
                      <td style={cellStyle}><strong>{row.walk}</strong></td>
                      <td style={cellStyle}>{row.bath}</td>
                      <td style={cellStyle}>{row.age}</td>
                      <td style={cellStyle}>{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{R01_CHECKED}。步行時間取自各旅館交通頁面（yoshiike.org/access/、Sara・Setsugetsuka・Suiun 為 dormy-hotels.com、tensui-saryo.com/access/、hakoneginyu.co.jp/en/）與 Hanaori 方案頁面；年齡規定取自 yoshiike.org/faq/、hakoneginyu.co.jp/reservation.html、tensui-saryo.com/category03/ 與 dormy-hotels.com 的 Suiun 頁面。價格為各旅館官方訂房頁面 2027 年 2 月 3 日（三）成人 2 人含稅價格（dormy-hotels.com 顯示每人價格，此處乘以 2）；Hakone Ginyu 依其價目表。Gora Kadan 未載明步行時間，抵達強羅站後打電話會派車接送。Hotel Indigo 的最低入住年齡 18 歲是訂房規定，並非僅限成人的政策。
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            哪些箱根私人湯屋溫泉旅館 2 人低於 ¥50,000？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2 月平日有 3 間：附晚餐與早餐的蘆之湖 Hanaori（¥41,360）與強羅 Setsugetsuka（¥47,000），以及只附早餐的箱根湯本 Tsuki no Yado Sara（¥48,400）。Setsugetsuka 與 Sara 的客房露天風呂是加熱的水，不是溫泉；Hanaori 只有以「附露天風呂」販售的房型才有，請預訂該房型。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅館", "地點", "房型與方案", "2 人，2027 年 2 月 3 日（三）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {under50Rows.map((row) => (
                    <tr key={row.inn}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.inn}</td>
                      <td style={cellStyle}>{row.where}</td>
                      <td style={cellStyle}>{row.room}</td>
                      <td style={cellStyle}><strong>{row.price}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{R01_CHECKED}。go-ohr.reservation.jp（Hanaori，非會員合計）與 dormy-hotels.com/reserve/search-plan（Setsugetsuka、Sara），成人 2 人，含稅（dormy-hotels.com 另收入湯稅）。確認時 Hanaori 在 1 月 20 日（三）沒有任何販售中的方案。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneSetsugetsukaSuiun)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Suiun →
            </KlookLink>
          </div>
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>旅館比較</span>
          <h2 className={styles.sectionTitle}>箱根哪些溫泉旅館有客房露天風呂？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            15 間中有 9 間的所有客房都附露天風呂：Tsuki no Yado Sara、Hakone Ginyu、Kyuan、Ten-yu、Karaku、Setsugetsuka、Suiun、KAI Sengokuhara 與 Susukinohara Ichinoyu。Yoshiike、Mikawaya、Gora Kadan、Hanaori 與 Tensui Saryo 僅部分房型設有露天風呂，所以不只要選旅館，也要選房型；Hotel Indigo 列出客房溫泉浴池，但沒有說明哪些是露天。Sara 與 Setsugetsuka 的客房浴池是加熱的一般熱水，不是溫泉；如果想泡溫泉，要前往大浴場或預約私人湯屋。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅館", "地區", "私人湯屋", "客房浴池", "預約制私人湯屋", "晚餐", "交通方式", "預訂"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>依地區與預算推薦</td>
                    <td colSpan={7} style={cellStyle}>
                      <strong>所有客房都有露天風呂：</strong>箱根湯本（Sara）、宮之下（Hakone Ginyu）、二之平（Kyuan、Ten-yu）或強羅（Karaku、Setsugetsuka、Suiun）。<strong>更安靜：</strong>仙石原（KAI Sengokuhara、Susukinohara Ichinoyu）。{" "}
                      <strong>湖邊：</strong>Hanaori。<strong>交通最方便：</strong>箱根湯本站步行 7 分鐘的 Yoshiike。<strong>想節省預算：</strong>預訂一般客房，再使用私人湯屋，Mikawaya 免費，Hanaori 40 分鐘 ¥3,000。
                    </td>
                  </tr>
                  {inns.map((row) => (
                    <tr key={row.hotel.title}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>
                        <InnName row={row} />
                      </td>
                      <td style={cellStyle}>{row.area}</td>
                      <td style={cellStyle}>{row.type}</td>
                      <td style={cellStyle}>{row.roomBath}</td>
                      <td style={cellStyle}>{row.reservedBath}</td>
                      <td style={cellStyle}>{row.meals}</td>
                      <td style={cellStyle}>{row.access}</td>
                      <td style={cellStyle}>
                        <BookCell row={row} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：Sara、Setsugetsuka、Suiun、Tensui Saryo 與 Hotel Indigo 為 {NEW_CHECKED}，其他為 {CHECKED}。官方網站：<SourceList items={officialSources} /> Yoshiike、Mikawaya、Kyuan 與 Gora Kadan 於{FIRST_READ}首次完整確認。Kyuan 的客房頁面將浴池分為露天 2 間與半露天 8 間。Yoshiike 於 2026 年 12 月 7～10 日休館。Hanaori 的私人湯屋開放時間為 15:00～22:00 與 7:00～9:30。Tensui Saryo 別館不接待小學生以下的兒童，Suiun 僅接待國中生以上的旅客。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hakone Ginyu →
            </KlookLink>
            <KlookLink href={k(hakoneTensuiSaryo)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Tensui Saryo →
            </KlookLink>
            <KlookLink href={k(hakoneHotelIndigoGora)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hotel Indigo →
            </KlookLink>
            <KlookLink href={k(hakoneGoraKaraku)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Karaku →
            </KlookLink>
            <KlookLink href={k(hakoneKaiSengokuhara)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              KAI Sengokuhara →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori →
            </KlookLink>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              箱根所有飯店 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Klook 上還有 2 間。</strong>本文沒有找到{" "}
            <KlookLink href={k(hakoneYuyuListing)} target="_blank" rel={KLOOK_REL}>YuYu Hakone</KlookLink>{" "}
            與{" "}
            <KlookLink href={k(hakoneChisujiListing)} target="_blank" rel={KLOOK_REL}>Chisuji Ryokan</KlookLink>
            {" "}的官方網站，所以沒有列入表格。預訂前請在 Klook 的房型說明確認附的是哪一種浴池。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>浴池類型</span>
          <h2 className={styles.sectionTitle}>客房露天風呂與預約制私人湯屋（貸切風呂）有什麼不同？</h2>
          <p className={styles.bodyText}>
            客房露天風呂附在客房裡，整晚專屬；預約制私人湯屋（貸切風呂）是與客房分開的浴池，每次可預約使用 40～60 分鐘，使用期間可鎖門，通常僅限房客使用。15 間中有 9 間的所有客房都設有浴池，9 間提供私人湯屋、家庭風呂或預約制 Spa；不住宿也想泡私人湯屋，可以去 Hakone Yuryo。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["類型", "內容", "費用", "哪裡有（本文中）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>推薦</td>
                    <td colSpan={3} style={cellStyle}>
                      <strong>情侶、家庭或有刺青：</strong>客房露天風呂（Hanaori 2 人 ¥45,780 起）。{" "}
                      <strong>只想預約一次私人湯屋：</strong>一般客房＋私人湯屋。{" "}
                      <strong>一日遊：</strong>Hakone Yuryo，平日 120 分鐘 ¥10,400。
                    </td>
                  </tr>
                  {bathTypeRows.map((row) => (
                    <tr key={row.kind}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row.kind}</td>
                      <td style={cellStyle}>{row.what}</td>
                      <td style={cellStyle}>{row.cost}</td>
                      <td style={cellStyle}>{row.stays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：Hakone Yuryo 為 {R03_CHECKED}（
            <a href={YURYO_PRIVATE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/spa/private/</a>、
            <a href={YURYO_PRICE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/price/</a>）；旅館與上方表格相同，於{OWN}與{NEW_OWN}在上方列出的各旅館官方網站確認。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            不住宿也能在箱根泡私人湯屋嗎？
          </h3>
          <p className={styles.bodyText}>
            可以。箱根湯本站搭免費接駁巴士 3 分鐘的日間泡湯設施 Hakone Yuryo（箱根湯寮，沒有住宿客房）在 Kaden 館有 19 間附休息室的私人露天湯屋：2 人以下的 7 間平日 ¥10,400、週末與假日 ¥11,400，4 人以下的 8 間 ¥12,400／¥13,400，較大的 4 間 ¥14,400／¥15,400，都是每間 120 分鐘的價格，含毛巾。可每次延長 30 分鐘。2026 年 12 月 26 日到 2027 年 1 月 3 日每天適用週末價格。可於使用日前 1 個月至前一天 15:00 之間線上預約；最後入場時間平日 18:00、週末 19:00。上面各溫泉旅館的私人湯屋僅限房客使用。
          </p>
          <p className={styles.bodyText}>
            附私人溫泉的客房，露天風呂就在客房的露台或陽台上，住宿期間任何時間都能專屬使用。私人湯屋（貸切風呂，預約制私人浴池）是與客房分開的浴池，每次預約使用，使用期間可鎖門：Hanaori 40 分鐘 ¥3,000，Kyuan 40 分鐘，Mikawaya 約 60 分鐘免費，且是先到先用而不是預約。半露天是指有屋頂、一側對外開放的浴池。Yoshiike 的 2 處預約制浴池在室內，Karaku 與 Setsugetsuka 各有 3 處，Sara 有 2 處。Hakone Ginyu 可在 21:00～23:00 包場使用整座 Spa。
          </p>
          <p className={styles.bodyText}>
            有刺青、情侶或家庭旅客，或想在深夜與清晨再泡一次，就選客房露天風呂。如果泡一次私人湯屋就夠，就選私人湯屋，不必多付露天風呂房型的價格。如果想從窗外看到富士山而不是箱根的山景，我們的{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>河口湖看得到富士山的私人湯屋溫泉旅館（英文）</Link>{" "}
            用同樣方式比較了河口湖的 6 間旅館。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneKowakienMikawaya)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Mikawaya 客房 →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Hanaori 客房 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>價格</span>
          <h2 className={styles.sectionTitle}>箱根附私人湯屋的溫泉旅館多少錢？</h2>
          <p className={styles.bodyText}>
            以官方網站公布價格的 8 間、附私人浴池的最低房型計算，2 人附晚餐與早餐一晚 ¥45,780～¥137,500。以下皆為成人 2 名同住 1 間、含稅、2026 年 12 月 16 日（三）的價格，於{PRICE_OWN}與{NEW_OWN}確認：
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Hanaori（蘆之湖）：</strong>附露天風呂的休閒雙床房，含自助餐 ¥45,780。同房型沒有露天風呂的客房為 ¥43,060。</li>
            <li><strong>Tsuki no Yado Sara（箱根湯本）：</strong>附早餐 ¥50,200，不含餐方案 ¥45,200；當晚沒有販售附晚餐方案。所有客房都有露天風呂。</li>
            <li><strong>Setsugetsuka（強羅）：</strong>鰻魚與和牛壽喜燒晚餐方案附早餐 ¥66,200，只附早餐 ¥50,600。當晚沒有販售標準晚餐方案。</li>
            <li><strong>Suiun（強羅）：</strong>標準方案附晚餐與早餐 ¥87,000，只附早餐 ¥79,600，不含餐方案 ¥70,000。</li>
            <li><strong>Mikawaya（小涌谷）：</strong>附露天風呂的翻新客房，冬季早鳥方案附晚餐與早餐 ¥73,920。沒有浴池的別館客房為 ¥42,240。</li>
            <li><strong>Hakone Ginyu（宮之下）：</strong>2 人 1 室每人 ¥42,500～¥66,700，即 2 人 ¥85,000～¥133,400，依季節與樓層而定，含懷石晚餐、早餐、服務費與稅金。12 月 31 日到 1 月 3 日為 C 價格加 ¥14,300。</li>
            <li><strong>Kyuan（二之平）：</strong>本館客房平日標準價格每人 ¥45,000～¥53,000，2 人 ¥90,000～¥106,000。</li>
            <li><strong>Ten-yu（二之平）：</strong>12 月 16 日自助式晚餐與早餐 ¥92,400，只附早餐 ¥77,000。</li>
            <li><strong>Karaku（強羅）：</strong>12 月 16 日東館豪華客房，Mutsuki 晚餐與早餐 ¥137,500。</li>
          </ul>
          <p className={styles.bodyText}>
            Yoshiike、Gora Kadan、Tensui Saryo、KAI Sengokuhara、Susukinohara Ichinoyu 與 Hotel Indigo 的價格僅能在訂房頁面選擇日期後查看，請在 Klook 查看所選日期。價格依日期變動：Hakone Ginyu 的官方價目表分 5 個季節，Klook 的箱根住宿另加每人每晚 ¥150 的入湯稅。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看所選日期的價格 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>刺青</span>
          <h2 className={styles.sectionTitle}>有刺青可以泡私人湯屋嗎？</h2>
          <p className={styles.bodyText}>
            客房裡的浴池可以，這也是預訂客房露天風呂最好的理由：浴池只有您使用。日本國家旅遊局（JNTO）說明許多溫泉的共用浴池會拒絕有刺青的客人，所以使用大浴場前請先確認旅館的規定。以下 4 間有公布規定：
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Yoshiike：</strong>大浴場原則上謝絕刺青，但能用 2 張 10 × 14 cm 遮蓋貼遮住的可以使用。刺青遮蓋貼可在櫃檯購買。</li>
            <li><strong>Mikawaya：</strong>不能使用大浴場。請使用客房的露天風呂或家庭風呂。</li>
            <li><strong>Gora Kadan：</strong>大約 A4 大小以內的小型時尚刺青可以。更大的請使用私人湯屋。</li>
            <li><strong>Kyuan：</strong>沒有大浴場，常見問題中也沒有寫刺青規定。如果要使用共用的預約制浴池，請先洽詢。</li>
          </ul>
          <p className={styles.bodyText}>
            於{FIRST_READ}在各旅館網站確認。住在所有客房都有浴池的 9 間，客房浴池就能避開這個問題。Hotel Indigo 的溫泉 Spa 男女共用、須穿泳衣，於{NEW_OWN}確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周遊券</span>
          <h2 className={styles.sectionTitle}>搭浪漫特快加箱根周遊券到旅館要多久、多少錢？</h2>
          <p className={styles.bodyText}>
            從新宿到箱根湯本約 80 分鐘；依小田急官方的範例，成人來回 ¥9,500，也就是新宿出發 2 日券箱根周遊券（¥7,100）加上去回各一張浪漫特快特急券（¥1,200）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["從新宿出發", "時間", "成人（兒童）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["浪漫特快到箱根湯本", "約 80 分鐘", "特急券 ¥1,200（¥600），另加周遊券或車資"],
                    ["新宿出發箱根周遊券", "2 日 / 3 日", "¥7,100（¥1,600）/ ¥7,500（¥1,850）"],
                    ["箱根湯本→強羅，箱根登山電車", "40～45 分鐘", "包含在周遊券內"],
                    ["去回都搭浪漫特快的合計", "", "¥9,500（2 日券 + ¥1,200 × 2）"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row[0]}</td>
                      <td style={cellStyle}>{row[1]}</td>
                      <td style={cellStyle}>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{R01_CHECKED}，小田急（
            <a href={ODAKYU_ROMANCECAR_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/romancecar/</a>、
            <a href={ODAKYU_FREEPASS_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/hakone-freepass/</a>
            ）。在 EMot 線上購票買浪漫特快特急券便宜 ¥50。到強羅的時間與地區表相同，依箱根 Navi。
          </p>
          <p className={styles.bodyText}>
            周遊券不能用來預訂旅館：它是交通票券，客房要另外預訂。周遊券可以搭乘前往大部分旅館的交通工具：到箱根湯本、宮之下與強羅的箱根登山電車，到 Hanaori 所在桃源台的登山纜車與空中纜車，以及到仙石原的箱根登山巴士。伊豆箱根巴士不包含在內，而旅館提供的強羅及小田原出發接駁車本來就免費。價格、適用範圍與浪漫特快加購費用請見{" "}
            <Link href="/zh-tw/guides/attractions/hakone-free-pass" style={linkStyle}>箱根周遊券價格</Link>。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FREEPASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 購買箱根周遊券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>預訂時機</span>
          <h2 className={styles.sectionTitle}>2027 年 1～2 月要多早預訂？</h2>
          <p className={styles.bodyText}>
            如果預計入住日期為 12 月 31 日到 1 月 3 日，或 2 月 6 日的週末，建議現在就預訂。12 月 19 日時各旅館官方訂房頁面已顯示：Karaku 12 月 31 日售罄；1 月 2 日 Mikawaya 售罄、Ten-yu 只剩 2 晚方案；Hanaori 2 月 6 日（六）的露天風呂客房售罄，這天是 2027 年農曆新年（香港 2 月 6 日到 9 日為公眾假期）。1 月中旬與 2 月的平日仍有空房，價格與 12 月平日差不多。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["入住日（2 人，附晚餐與早餐）", "Hanaori（蘆之湖）", "Karaku（強羅）", "Ten-yu（二之平）", "Mikawaya（小涌谷）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>結論</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>12 月 31 日到 1 月 3 日與 2 月 6 日：</strong>現在就預訂；有些旅館已經客滿，新年期間的最高房價是 12 月平日的 2.6 倍。<strong>1～2 月平日：</strong>{" "}
                      仍有空房，價格與 12 月平日差不多，Ten-yu 30 天前預訂享 5% 折扣。
                    </td>
                  </tr>
                  {bookingRows.map((row) => (
                    <tr key={row[0]}>
                      <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{row[0]}</td>
                      {row.slice(1).map((c, i) => (
                        <td key={i} style={cellStyle}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className={styles.bodyText} style={muted}>
            最後確認：{R03_CHECKED}。各旅館官方訂房頁面上附私人露天風呂的最低房型，成人 2 名，含稅，非會員價格：Hanaori 與 Karaku 為 go-ohr.reservation.jp，Ten-yu（fkg026）與 Mikawaya（fkg027）為 go-fujita-kanko.reservation.jp（連結在第一個表格下方）。「沒有可預訂的方案」表示頁面上當晚沒有任何方案，也沒有說明原因。2027 年農曆新年：{" "}
            <a href={HK_HOLIDAYS_URL} target="_blank" rel="noopener noreferrer">gov.hk/en/about/abouthk/holiday/2027.htm</a>。空房情況隨時變動，此表是確認當時的紀錄，不是預測。
          </p>
          <p className={styles.bodyText}>
            另外兩項官方資訊：Hakone Ginyu 在 12 月 31 日到 1 月 3 日以 C 價格每人加收 ¥14,300；Hakone Yuryo 的私人湯屋在 12 月 26 日到 1 月 3 日每天適用週末價格。有些旅館只有部分客房附設浴池：Mikawaya 25 間中 10 間，Kyuan 全館只有 10 間，KAI Sengokuhara 16 間。Gora Kadan 每月 1 日 12:30（日本時間）開放 6 個月後整個月份的訂房。
          </p>
          <p className={styles.bodyText}>
            付款前請先看取消規定，因為規定會依預訂管道而不同。Gora Kadan 直接預訂在入住日 8 天以前取消免費，旅行社的訂單則從 31 天前起收 70%、14 天前起收 100%。在 Klook 付款前，請確認您所選客房顯示的取消規定。Klook 的箱根住宿也會顯示每人每晚 ¥150 的入湯稅。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneRyokanKyuan)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Kyuan 所選日期 →
            </KlookLink>
            <KlookLink href={k(hakoneSusukinoharaIchinoyu)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Susukinohara Ichinoyu →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>親子</span>
          <h2 className={styles.sectionTitle}>可以帶小孩住箱根的溫泉旅館嗎？</h2>
          <p className={styles.bodyText}>
            大多數旅館都可以；如果有客房浴池，全家就能一起泡湯。Gora Kadan 沒有年齡限制，並出借嬰兒床、熱水壺等嬰兒用品。Mikawaya 有兒童餐，但沒有嬰兒用品。Yoshiike 預訂時會詢問每位兒童的年齡，兒童餐依成人菜單準備。Kyuan 歡迎兒童，但沒有電梯。Susukinohara Ichinoyu 有兒童餐，KAI Sengokuhara 6 歲以下兒童可與大人同床。新加入的其中 2 間以大人為主：Suiun 僅接待國中生以上的旅客，Tensui Saryo 別館不接待小學生以下的兒童。於{FIRST_READ}、{OWN}與{NEW_OWN}確認。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>時間</span>
          <h2 className={styles.sectionTitle}>箱根溫泉旅館幾點可以入住？</h2>
          <p className={styles.bodyText}>
            入住時間：Yoshiike 與 Hakone Ginyu 14:00，KAI Sengokuhara 14:30，Mikawaya、Kyuan、Gora Kadan、Sara、Setsugetsuka 與 Hotel Indigo 15:00。退房時間：Yoshiike 與 Mikawaya 10:00，Hakone Ginyu、KAI Sengokuhara、Kyuan、Gora Kadan、Sara、Setsugetsuka 與 Hotel Indigo 11:00。請配合晚餐時間抵達：Yoshiike 附晚餐的最晚入住時間為 17:00，Kyuan 的最晚入住時間為 18:00，Gora Kadan 的晚餐最晚 19:00 開始。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住一晚或一日遊</span>
          <h2 className={styles.sectionTitle}>箱根要住一晚還是一日遊？</h2>
          <p className={styles.bodyText}>
            如果泡湯是主要目的，就住一晚。住一晚可以在旅館停留 19～20 小時，含晚餐與早餐；一日遊通常是泡公共浴場再搭車回去。交通也比較簡單：{" "}
            <Link href="/zh-tw/guides/attractions/hakone-free-pass" style={linkStyle}>箱根周遊券</Link>沒有 1 日券，新宿出發 2 日券 ¥7,100，浪漫特快另加 ¥1,200（{PASS_DATE}確認）。一日遊請見{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>箱根一日遊指南（英文）</Link>；住宿前後每小時的安排請見{" "}
            <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en" style={linkStyle}>箱根兩天一夜行程（英文）</Link>。如果箱根只是較長旅程中的一站，{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={linkStyle}>東京 7 天行程（英文）</Link>將箱根一晚安排為從東京出發的短程旅行，{" "}
            <Link href="/zh-tw/guides/attractions/japan-winter-itinerary" style={linkStyle}>日本冬季自由行</Link>則把它與賞雪行程排在一起。關西方面，神戶附近的有馬溫泉，也有旅館提供不住宿、下午使用私人浴池的方案，請見{" "}
            <Link href="/guides/attractions/arima-onsen-day-trip" hrefLang="en" style={linkStyle}>有馬溫泉一日遊（英文）</Link>。
          </p>
        </section>

        <KlookTripPrep
          label="同一趟旅程一起預訂"
          heading="在箱根住一晚，還要預訂什麼？"
          intro="客房確定後，旅程的其他部分可以在這裡安排。打開商品頁面查看所選日期的價格。"
          items={prepItems}
          locale={LOCALE}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            住在東京？<Link href="/guides/attractions/spa-laqua-tokyo-tickets" hrefLang="en" style={linkStyle}>Spa LaQua（英文）</Link>（¥3,500 起）與 <Link href="/guides/attractions/manyo-club-toyosu-tickets" hrefLang="en" style={linkStyle}>萬葉俱樂部豐洲（Manyo Club Toyosu，英文）</Link>（¥3,850）是市區的溫泉設施，兩間都不接受未遮蓋的刺青。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常見問題" />

        <KlookTourPicks
          heading="Klook 上的箱根溫泉旅館"
          intro="表格中可在 Klook 預訂的 14 間旅館。打開頁面查看所選日期目前的價格與房型。"
          tours={tourPicks}
          locale={LOCALE}
        />

        <Related
          items={[
            { href: "/zh-tw/guides/attractions/hakone-free-pass", title: "箱根周遊券價格 2026：新宿出發2日、3日券，划算嗎？" },
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "河口湖看得到富士山的溫泉旅館 2026：6 間，¥28,600 起（英文）" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "東京出發箱根一日遊 2026：時間表、費用與行程（英文）" },
            { href: "/guides/attractions/hakone-2-day-itinerary", title: "箱根兩天一夜行程 2026：環狀路線、溫泉旅館一晚與美術館（英文）" },
            { href: "/guides/attractions/tokyo-7-day-itinerary", title: "東京 7 天行程 2026：一日遊、周遊券與預訂（英文）" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住哪裡 2026：依路線與機場比較地區（英文）" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：東京、京都、大阪每日安排（英文）" },
            { href: "/zh-tw/guides/attractions/japan-winter-itinerary", title: "日本冬季自由行 2026-27：12 月、1 月 7 天／10 天行程與雪季" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>不只選旅館，也要選房型</h2>
            <p className={styles.ctaBannerDesc}>
              15 間中有 5 間只有部分客房附私人浴池，請先確認房型與日期。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 Hakone Ginyu →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                箱根所有飯店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
