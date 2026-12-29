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

// Simplified Chinese (Singapore / Malaysia) edition of /guides/attractions/hakone-ryokan-private-onsen,
// as of 2026-12-20 (task jtk-20261220-TR01). Same sections, tables, FAQ (5) and CTAs as the English
// page (last reworked 19 Dec 2026, R03), in the same order. Every price, room count, time and date
// is the English page's; nothing added and no first-hand claims.
// Title term: 箱根 私汤 温泉旅馆 推荐 (Singapore / Malaysia); 客房露天温泉 and 攻略 in the body.
// Klook ad id: the spare list in data/klook-adids.json was empty on 20 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 29 Dec 2026 (task jtk-20261229-R01): same additions as the English page — answer-first lead, the
// walk-from-station table with age rules, three stays under ¥50,000 (3 Feb 2027) and the Odakyu
// Romancecar + Freepass table. Title, description and H1 unchanged.

const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/hakone-ryokan-private-onsen";
const SLUG = "zh-cn-hakone-ryokan-private-onsen";
const TITLE = "箱根 私汤 温泉旅馆 推荐 2026：按地区与价格 15 家";
const H1 = "箱根 私汤 温泉旅馆 推荐 2026：客房露天温泉与包场温泉 15 家，按地区与价格比较";
const DESC =
  "箱根私汤温泉旅馆推荐 15 家：强罗、箱根汤本、仙石原、芦之湖。客房露天温泉与包场温泉，2 人含晚餐和早餐 ¥45,780～¥137,500。";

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
  desc: "箱根汤本站步行 10 分钟，56 间客房全部带露天温泉",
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

const CALENDAR_ONLY = "价格仅在预订日历中显示";

const inns: Inn[] = [
  {
    hotel: hakoneYoshiikeRyokan,
    ja: "吉池旅館",
    area: "箱根汤本",
    type: "部分客房＋预约制私人浴池",
    roomBath: "露天：Shiki no Ma（4 间）和 Hollywood Twin。半露天：Family Suite",
    reservedBath: "室内私人浴池 2 处，收费，需提前预约",
    meals: "可选含餐或不含餐方案，在餐厅用餐",
    access: "箱根汤本站步行 7 分钟",
    station: "箱根汤本，步行 7 分钟",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: saraOfficial,
    ja: "月の宿 紗ら",
    official: true,
    area: "箱根汤本",
    type: "所有客房＋私人浴池 2 处",
    roomBath: "全部 56 间：面向须云川的露天浴池（并非温泉水，仅 58㎡ 客房使用温泉水）",
    reservedBath: "私人浴池 2 处",
    meals: "含晚餐和早餐方案，或仅住宿",
    access: "箱根汤本站步行 10 分钟，或乘坐 ¥200 接驳巴士",
    station: "箱根汤本，步行 10 分钟",
    price: "含早餐 ¥50,200",
    priceNote: "12 月 16 日，当晚没有含晚餐方案出售。仅住宿 ¥45,200",
  },
  {
    hotel: hakoneGinyu,
    ja: "箱根吟遊",
    area: "宫之下",
    type: "所有客房",
    roomBath: "所有客房：面向早川溪谷的露台露天温泉",
    reservedBath: "整栋 Ginyu Spa，21:00～23:00，预约制",
    meals: "怀石晚餐和早餐，在客房内享用",
    access: "宫之下站（箱根登山电车）步行 3 分钟",
    station: "宫之下，步行 3 分钟",
    price: "¥85,000～¥133,400",
    priceNote: "官方价目表，按季节，含晚餐和早餐",
  },
  {
    hotel: hakoneKowakienMikawaya,
    ja: "箱根小涌園 三河屋旅館",
    area: "小涌谷",
    type: "部分客房＋免费家庭浴池",
    roomBath: "露天：25 间中的 10 间",
    reservedBath: "半露天家庭浴池 1 处，免费，无需预约，约 60 分钟",
    meals: "在本馆餐厅享用晚餐，不提供客房用餐",
    access: "蓬莱园巴士站，或从强罗站乘坐接驳巴士约 10 分钟",
    station: "强罗，接驳巴士约 10 分钟",
    price: "¥73,920 起",
    priceNote: "露天温泉客房，含晚餐和早餐，12 月 16 日",
  },
  {
    hotel: hakoneRyokanKyuan,
    ja: "弓庵",
    area: "二之平（小涌谷）",
    type: "所有客房",
    roomBath: "全部 10 间：露天 2 间、半露天 8 间。没有大浴场",
    reservedBath: "Ryujin，40 分钟，收费，需提前预约",
    meals: "怀石晚餐和早餐，部分客房可在房内用餐",
    access: "可在雕刻之森站等地接送乘客，14:30～17:30，需提前申请",
    station: "雕刻之森，可预约接送",
    price: "¥90,000～¥106,000",
    priceNote: "平日标准价格，本馆",
  },
  {
    hotel: hakoneKowakienTenyu,
    ja: "箱根小涌園 天悠",
    area: "二之平（小涌谷）",
    type: "所有客房",
    roomBath: "全部 150 间：信乐烧陶制浴缸的温泉露天浴池",
    reservedBath: "未列出：客房内的露天浴池即为私人浴池",
    meals: "Dining Hakone 的日式和西式自助餐或套餐，6 间特别客房可在房内享用晚餐",
    access: "从箱根汤本乘巴士约 20 分钟到天悠站，或从强罗乘免费接驳巴士约 10 分钟",
    station: "强罗，免费接驳巴士约 10 分钟",
    price: "¥92,400 起",
    priceNote: "自助晚餐和早餐，12 月 16 日。仅含早餐 ¥77,000",
  },
  {
    hotel: hakoneGoraKadan,
    ja: "強羅花壇",
    area: "强罗",
    type: "部分客房＋私人温泉",
    roomBath: "露天：Aoi、Fuji、Ume 套房，Matsu、Tsubaki、Suzukake 和大石浴池客房",
    reservedBath: "官方列出私人温泉，预约方式请咨询",
    meals: "晚餐和早餐，原则上在客房内",
    access: "强罗站步行 5 分钟，或打电话叫免费接驳巴士",
    station: "强罗，步行 5 分钟",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneGoraKaraku,
    ja: "箱根強羅 佳ら久",
    area: "强罗",
    type: "所有客房＋私人浴池 3 处",
    roomBath: "所有客房：阳台上的温泉露天浴池",
    reservedBath: "私人浴池 3 处",
    meals: "Mutsuki 的日式套餐晚餐 17:00～21:30，或烧烤餐厅",
    access: "JR 小田原站免费接驳巴士，每天 2 班，网上预约，45～50 分钟",
    station: "JR 小田原，免费接驳巴士 45～50 分钟",
    price: "¥137,500 起",
    priceNote: "豪华客房，日式晚餐和早餐，12 月 16 日",
  },
  {
    hotel: hakoneTokinoyuSetsugetsuka,
    ja: "季の湯 雪月花",
    area: "强罗",
    type: "所有客房＋私人浴池 3 处",
    roomBath: "全部 158 间：桧木露天浴池。旅馆说明客房浴池不是温泉水",
    reservedBath: "露天私人浴池 3 处（Hanagasumi、Kangetsu、Manten）",
    meals: "两家餐厅：时令火锅和日式套餐，或和牛涮涮锅和寿司",
    access: "强罗站步行 1 分钟",
    station: "强罗，步行 1 分钟",
    price: "¥66,200 起",
    priceNote: "鳗鱼和牛晚餐方案含早餐，12 月 16 日。仅含早餐 ¥50,600",
  },
  {
    hotel: hakoneSetsugetsukaSuiun,
    ja: "雪月花別邸 翠雲",
    area: "强罗",
    type: "所有客房",
    roomBath: "所有客房：天然温泉水的桧木露天浴池",
    reservedBath: "未列出",
    meals: "日式套餐晚餐和早餐。只接待初中生及以上的住客",
    access: "强罗站步行 5 分钟，登山缆车公园下站步行 1 分钟",
    station: "强罗，步行 5 分钟",
    price: "¥87,000 起",
    priceNote: "标准方案，含晚餐和早餐，12 月 16 日。仅含早餐 ¥79,600",
  },
  {
    hotel: hakoneTensuiSaryo,
    ja: "天翠茶寮",
    area: "强罗",
    type: "部分客房",
    roomBath: "别馆：3 种带温泉露天浴池（木贺温泉）的房型。本馆：露天、半露天和景观浴池客房",
    reservedBath: "未列出",
    meals: "怀石晚餐",
    access: "强罗站步行 2～3 分钟",
    station: "强罗，步行 2～3 分钟",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneHotelIndigoGora,
    ja: "ホテルインディゴ箱根強羅",
    area: "强罗（木贺）",
    type: "客房温泉浴池",
    roomBath: "IHG 列出客房温泉浴池，但没有说明各房型是否为露天，请查看房型说明",
    reservedBath: "公共温泉 Spa，男女共用区域，须穿泳衣",
    meals: "Riverside Kitchen & Bar，自助早餐",
    access: "小田原站免费接驳巴士，强罗站可预约接送",
    station: "强罗，可预约接送",
    price: null,
    priceNote: "价格仅在预订搜索中显示",
  },
  {
    hotel: hakoneKaiSengokuhara,
    ja: "界 仙石原",
    area: "仙石原",
    type: "所有客房",
    roomBath: "全部 16 间：露台上的私人露天浴池",
    reservedBath: "未列出",
    meals: "怀石晚餐",
    access: "从强罗站开车约 15 分钟。没有接驳巴士",
    station: "强罗，开车约 15 分钟",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneSusukinoharaIchinoyu,
    ja: "すすきの原 一の湯",
    area: "仙石原",
    type: "所有客房",
    roomBath: "所有客房：露天浴池（双床房、和室和桑拿套房均配有）",
    reservedBath: "未列出",
    meals: "米泽牛涮涮锅和 70 分钟畅饮，日式早餐",
    access: "从箱根汤本乘箱根登山巴士约 30 分钟到台之岳（Daigatake）站，下车步行 1 分钟",
    station: "箱根汤本，巴士约 30 分钟",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneAshinokoHanaori,
    ja: "箱根・芦ノ湖 はなをり",
    area: "芦之湖（桃源台）",
    type: "部分客房＋预约制私人浴池",
    roomBath: "带露天浴池的豪华双床房、标准双床房和休闲双床房",
    reservedBath: "半露天私人浴池 2 处，40 分钟 ¥3,000，仅限住客，需提前预约",
    meals: "日式和西式自助晚餐和早餐",
    access: "桃源台（空中缆车、观光船）步行可到，从强罗乘免费接驳巴士约 20 分钟",
    station: "桃源台（空中缆车），步行 3 分钟",
    price: "¥45,780 起",
    priceNote: "露天温泉客房，自助晚餐和早餐，12 月 16 日",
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
    area: "强罗",
    inns: "所有客房：Karaku、Setsugetsuka、Suiun。部分客房：Gora Kadan、Tensui Saryo。客房温泉浴池：Hotel Indigo",
    budget: "¥66,200（Setsugetsuka）～¥137,500（Karaku）",
    fromYumoto: "箱根登山电车 40～45 分钟",
    bestFor: "箱根环线：登山缆车、空中缆车、雕刻之森美术馆",
  },
  {
    area: "小涌谷、二之平",
    inns: "所有客房：Kyuan、Ten-yu。部分客房：Mikawaya",
    budget: "¥73,920（Mikawaya）～¥106,000（Kyuan）",
    fromYumoto: "巴士约 20 分钟。Ten-yu 和 Mikawaya 也有从强罗出发的接驳巴士",
    bestFor: "所有客房都有露天浴池的大型旅馆（Ten-yu，150 间）",
  },
  {
    area: "宫之下",
    inns: "所有客房：Hakone Ginyu",
    budget: "¥85,000～¥133,400（Ginyu 官方价目表，按季节）",
    fromYumoto: "箱根登山电车约 28 分钟，再步行 3 分钟",
    bestFor: "在客房享用怀石料理、溪谷景观",
  },
  {
    area: "箱根汤本",
    inns: "所有客房：Tsuki no Yado Sara。部分客房：Yoshiike",
    budget: "含早餐 ¥50,200（Sara）。Yoshiike 的价格仅在预订日历中显示",
    fromYumoto: "车站步行 7～10 分钟",
    bestFor: "晚到或早走的行程。浪漫特快的终点站",
  },
  {
    area: "仙石原",
    inns: "所有客房：KAI Sengokuhara、Susukinohara Ichinoyu",
    budget: "价格仅在预订日历中显示",
    fromYumoto: "箱根登山巴士约 30 分钟",
    bestFor: "安静。只能乘巴士或开车前往",
  },
  {
    area: "芦之湖（桃源台）",
    inns: "部分客房：Hanaori",
    budget: "¥45,780（15 家中最低）",
    fromYumoto: "经强罗约 60～65 分钟（电车，再乘旅馆免费接驳巴士约 20 分钟）",
    bestFor: "观光船码头和空中缆车站就在附近",
  },
];

const bathTypeRows = [
  {
    kind: "所有客房都有露天浴池",
    what: "在客房的露台或阳台上，整晚专用",
    cost: "含在房价内：2 人 ¥45,200～¥137,500",
    stays: "Sara、Hakone Ginyu、Kyuan、Ten-yu、Karaku、Setsugetsuka、Suiun、KAI Sengokuhara、Susukinohara Ichinoyu（9 家）",
  },
  {
    kind: "部分房型有露天浴池",
    what: "同上，但必须预订该房型",
    cost: "Hanaori ¥45,780（没有露天浴池的房型 ¥43,060），Mikawaya ¥73,920（没有露天浴池的房型 ¥42,240）",
    stays: "Yoshiike、Mikawaya、Gora Kadan、Tensui Saryo、Hanaori（5 家）",
  },
  {
    kind: "在旅馆预约的私人浴池",
    what: "与客房分开的浴池，每次预约后单独使用，使用期间上锁，仅限住客",
    cost: "Hanaori 40 分钟 ¥3,000；Kyuan 40 分钟，收费；Yoshiike 收费",
    stays: "Hanaori（2 处）、Karaku（3 处）、Setsugetsuka（3 处）、Sara（2 处）、Yoshiike（2 处，室内）、Kyuan（1 处）、Ginyu Spa 21:00～23:00",
  },
  {
    kind: "免费家庭浴池，先到先用",
    what: "半露天，无需预约，约 60 分钟",
    cost: "住客免费",
    stays: "Mikawaya",
  },
  {
    kind: "无需住宿的日归私人温泉",
    what: "附设休息区的私人露天温泉包间，120 分钟",
    cost: "每间 ¥10,400～¥15,400（平日 2 人以内 ¥10,400）",
    stays: "箱根汤本的 Hakone Yuryo（箱根汤寮，19 间；是日归温泉设施，不是温泉旅馆）",
  },
];

const walkRows = [
  { inn: "Yoshiike", station: "箱根汤本", walk: "7 分钟（或合乘巴士 3 分钟）", bath: "部分客房", age: "有儿童价", price: "仅能在预订日历查看" },
  { inn: "Tsuki no Yado Sara", station: "箱根汤本", walk: "10 分钟", bath: "所有客房（非温泉水，58 m² 客房除外）", age: "未注明", price: "含早餐 ¥48,400；含晚餐 ¥56,400" },
  { inn: "Setsugetsuka", station: "强罗", walk: "1 分钟", bath: "所有客房（桧木，非温泉水）", age: "未注明", price: "含晚餐和早餐 ¥47,000" },
  { inn: "Tensui Saryo", station: "强罗", walk: "2～3 分钟", bath: "部分客房", age: "别馆：小学生及以下不可入住", price: "仅能在预订日历查看" },
  { inn: "Hakone Ginyu", station: "宫之下", walk: "3 分钟", bath: "所有客房", age: "有儿童价", price: "按季节 ¥85,000～¥133,400（价目表）" },
  { inn: "Hanaori", station: "桃源台（空中缆车）", walk: "约 3 分钟", bath: "部分房型", age: "未注明", price: "含晚餐和早餐 ¥41,360" },
  { inn: "Suiun", station: "强罗", walk: "5 分钟（公园下站 1 分钟）", bath: "所有客房，温泉水", age: "★ 仅限初中生及以上入住", price: "含晚餐和早餐 ¥79,000" },
];

const under50Rows = [
  { inn: "Hanaori", where: "芦之湖，桃源台站约 3 分钟", room: "带露天浴池的休闲双床房，自助晚餐和早餐", price: "¥41,360" },
  { inn: "Setsugetsuka", where: "强罗，车站 1 分钟", room: "所有客房都有桧木露天浴池（非温泉水），标准方案含晚餐和早餐", price: "¥47,000" },
  { inn: "Tsuki no Yado Sara", where: "箱根汤本，车站 10 分钟", room: "所有客房都有露天浴池，仅含早餐（含晚餐 ¥56,400）", price: "¥48,400" },
];

const bookingRows: string[][] = [
  ["2026 年 12 月 16 日（周三）（对比用）", "¥45,780", "¥137,500", "¥92,400", "¥73,920"],
  ["2026 年 12 月 31 日（周四）", "¥120,920，剩 3 间", "售罄", "¥125,400", "露天温泉客房已售罄（只剩没有浴池的客房和别馆套房）"],
  ["2027 年 1 月 2 日（周六）", "¥95,260", "¥138,500，该房型剩 1 间", "除需连住 2 晚的套餐外已售罄", "售罄"],
  ["2027 年 1 月 13 日（周三）", "没有在售方案", "没有在售方案", "¥90,200", "露天温泉客房在售"],
  ["2027 年 2 月 6 日（周六）（农历新年）", "露天温泉客房已售罄（没有浴池的客房 ¥53,100）", "¥122,000 起", "含晚餐的标准露天温泉客房已售罄", "露天温泉客房在售"],
  ["2027 年 2 月 10 日（周三）", "¥42,720", "¥128,000", "¥91,960（提前 30 天预订）", "露天温泉客房在售"],
];

const faqItems: FaqItem[] = [
  {
    q: "箱根哪些温泉旅馆有客房露天温泉（私人温泉）？",
    a: `本攻略的 15 家住宿中，有 9 家的所有客房都配有露天浴池：箱根汤本的 Tsuki no Yado Sara、宫之下的 Hakone Ginyu、二之平的 Kyuan 和 Ten-yu、强罗的 Karaku、Setsugetsuka 和 Suiun，以及仙石原的 KAI Sengokuhara 和 Susukinohara Ichinoyu。Yoshiike、Mikawaya、Gora Kadan、Hanaori 和 Tensui Saryo 只有部分房型带露天浴池。Sara 和 Setsugetsuka 的客房浴池不是温泉水。以上都是各旅馆官网的说明，于${OWN}和${NEW_OWN}确认。`,
  },
  {
    q: "箱根带私人温泉的温泉旅馆一晚多少钱？",
    a: `以官方预订页面公布 2026 年 12 月 16 日（周三）价格的 8 家计算，2 人含晚餐和早餐一晚 ¥45,780～¥137,500：芦之湖的 Hanaori ¥45,780、强罗的 Setsugetsuka ¥66,200、强罗的 Suiun ¥87,000、强罗的 Karaku ¥137,500。Hakone Ginyu 的官方价目表按季节为 2 人 ¥85,000～¥133,400。2027 年 2 月 3 日（周三）有 3 家 2 人低于 ¥50,000：含晚餐和早餐的 Hanaori ¥41,360 和 Setsugetsuka ¥47,000，以及含早餐的 Tsuki no Yado Sara ¥48,400（${R01}确认）。周末、11 月和新年期间价格更高。`,
  },
  {
    q: "想住带私人温泉的旅馆，箱根住哪个地区比较好？",
    a: "第一次去选强罗：15 家旅馆中有 6 家位于强罗，通往空中缆车的箱根登山缆车从强罗站出发，从箱根汤本乘坐箱根登山电车约 40～45 分钟。带客房露天温泉且价格最低的是芦之湖的 Hanaori（2 人含晚餐 ¥45,780）。交通时间最短的是箱根汤本：从新宿乘坐浪漫特快约 80 分钟即可到达（在车费或箱根周游券之外另付 ¥1,200），Yoshiike 距离车站步行 7 分钟、Sara 10 分钟。想要安静可选仙石原，只能乘巴士或开车前往。",
  },
  {
    q: "不住宿也能在箱根泡私人温泉吗？",
    a: `可以。箱根汤本站乘免费接驳巴士 3 分钟的日归温泉 Hakone Yuryo（箱根汤寮）有 19 间私人露天温泉包间：2 人以内的包间 120 分钟平日 ¥10,400、周末 ¥11,400，4 人以内的包间 ¥12,400～¥15,400。可提前 1 个月开始网上预约。温泉旅馆自己的私人浴池仅限住客使用。${R03}确认。`,
  },
  {
    q: "2027 年 1～2 月的箱根温泉旅馆要提前多久预订？",
    a: "如果是 12 月 31 日～1 月 3 日，或 2 月 6 日的农历新年周末，建议现在就预订：12 月 19 日时 Karaku 的 12 月 31 日已售罄，Hanaori 2 月 6 日的露天温泉客房也已售罄。1 月中旬和 2 月的平日仍有空房，价格与 12 月平日差不多，例如 2 月 10 日 2 人 Hanaori ¥42,720、Ten-yu ¥91,960。",
  },
];

const SAME_DAY_ZH: Partial<KlookSameDayCard>[] = [
  {
    label: "新宿–箱根汤本 浪漫特快",
    kind: "列车座位",
    ctaLabel: "查看浪漫特快座位 →",
    why: "浪漫特快全车指定席。最快的班次从新宿到箱根汤本 75 分钟，前往旅馆的巴士和箱根登山电车都从箱根汤本出发。",
  },
  {
    label: "箱根大涌谷、芦之湖、箱根神社巴士之旅",
    kind: "一日游",
    ctaLabel: "查看箱根一日游 →",
    why: "适合入住前一天，或旅馆客满时：从东京出发，由导游带领乘巴士前往大涌谷、空中缆车和芦之湖观光船。",
  },
  {
    label: "箱根观光船、登山缆车、大涌谷一日游",
    kind: "一日游",
    ctaLabel: "查看观光船和缆车行程 →",
    why: "芦之湖观光船和越过大涌谷的缆车一次预订，适合想跟团游览箱根景点、晚上在旅馆休息的旅客。",
  },
];
const sameDayCards = hakoneRyokanSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_ZH[i] ?? {}));

const PREP_ZH: Partial<KlookTripPrepItem>[] = [
  {
    label: "新宿–箱根汤本 浪漫特快",
    ctaLabel: "查看浪漫特快 →",
    why: "箱根周游券不含浪漫特快的座位费用。最快的班次从新宿到箱根汤本 75 分钟，本攻略大部分旅馆标注约 90 分钟。",
  },
  {
    label: "箱根大涌谷、芦之湖、箱根神社巴士之旅",
    ctaLabel: "查看箱根一日游 →",
    why: "如果所选日期无法住宿，可参加从东京出发的导览巴士，一天游览大涌谷、空中缆车和芦之湖观光船。",
  },
  {
    label: "Klook 日本 eSIM",
    ctaLabel: "查看 Klook eSIM →",
    why: "Gora Kadan 的接驳巴士需要在车站打电话预约，巴士时刻用手机查最方便。",
  },
  {
    label: "箱根所有酒店",
    ctaLabel: "查看箱根酒店 →",
    why: "如果本攻略的旅馆在所选日期客满，这是比较其他旅馆最快的方式。请确认房型是否带浴池。",
  },
  {
    label: "箱根周游券（2 日券、3 日券）",
    ctaLabel: "查看箱根周游券 →",
    why: "没有 1 日券，适合在箱根住一晚的行程。按小田急公布的价格，新宿出发 2 日券 ¥7,100。",
  },
];
const prepItems: KlookTripPrepItem[] = hakoneRyokanTripPrep.map((item, i) => withKlookLocale(item, LOCALE, PREP_ZH[i] ?? {}));

const tourPicks: KlookTour[] = inns
  .filter((row) => !row.official)
  .map((row) => withKlookLocale(row.hotel, LOCALE, { desc: `${row.area}。${row.roomBath}` }));

const trail: Crumb[] = [...TRAIL_BASE["zh-cn"], { label: "箱根私汤温泉旅馆" }];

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

export default function ZhCnHakoneRyokanPrivateOnsenPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG["zh-cn"] }),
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
            客房专属的露天温泉，或 40 分钟的预约制私人浴池。从箱根汤本到芦之湖共 15 家住宿，附上各旅馆官方预订页面的 2 人价格。
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel}更新`, "15 家、6 个地区", "2 人价格", "客房露天温泉或预约制私人浴池"].map((t) => (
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
            客房带露天浴池的<strong>箱根私人温泉旅馆</strong>，<strong>2 人含晚餐和早餐 ¥41,360 起</strong>（芦之湖的 Hanaori，2027 年 2 月 3 日（周三），旅馆官网预订页面），本攻略 15 家中有 3 家 2 人低于 ¥50,000。从新宿乘坐浪漫特快到箱根汤本<strong>约 80 分钟</strong>，在新宿出发 2 日券箱根周游券 ¥7,100 之外另付 ¥1,200；再乘箱根登山电车 40～45 分钟到强罗站，Setsugetsuka 距离车站步行 1 分钟。
          </p>
          <p className={styles.bodyText}>
            这些旅馆大多集中在强罗：15 家中有 6 家位于强罗，邻近的小涌谷和二之平另有 3 家。以 12 月的周三为例，各旅馆官网两人入住一晚（含晚餐和早餐）的价格为 <strong>¥45,780～¥137,500</strong>（Hanaori ¥45,780、Setsugetsuka ¥66,200、强罗的 Karaku ¥137,500）；新年期间价格更高，客房也最早售罄（Hanaori 12 月 31 日 ¥120,920，Karaku 当晚已客满）。
          </p>
          <p className={styles.bodyText}>
            15 家旅馆中，有 9 家的所有客房都配有露天浴池。如果只想泡一次私人浴池，小涌谷的 Mikawaya 提供住客免费使用的家庭浴池，Hanaori 的 2 处半露天私人浴池 40 分钟 ¥3,000；不住宿的话，箱根汤本的 Hakone Yuryo 有 19 间私人露天温泉包间，120 分钟 ¥10,400 起。所有浴池信息都来自各旅馆官网，于{OWN}、{NEW_OWN}、{R03}和{R01}确认；价格于{PRICE_OWN}、{NEW_OWN}、{R03}和{R01}确认。
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>旅馆清单</span>
          <h2 className={styles.sectionTitle}>按预算推荐的箱根私汤温泉旅馆</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            两人含晚餐预算 ¥50,000 以下，可选择芦之湖的 Hanaori（¥45,780）；¥70,000 以下选强罗站步行 1 分钟的 Setsugetsuka（¥66,200）；¥100,000 以下选强罗的 Suiun（¥87,000）或宫之下的 Hakone Ginyu（¥85,000 起），两家的客房浴池都是温泉水；预算更高可选强罗的 Karaku（¥137,500）。所有价格都是 2026 年 12 月 16 日各旅馆官方预订页面的价格。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅馆", "地区", "私人露天温泉", "2 人 1 晚", "最近车站", "预订"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>按预算推荐</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>¥50,000 以下：</strong>Hanaori，芦之湖，¥45,780。{" "}
                      <strong>¥70,000 以下：</strong>Setsugetsuka，强罗，¥66,200。{" "}
                      <strong>¥100,000 以下：</strong>Suiun，强罗，¥87,000。{" "}
                      <strong>不限预算：</strong>Karaku，强罗，¥137,500。以上均为 2 人含晚餐和早餐。{" "}
                      <strong>交通最方便：</strong>箱根汤本的 Yoshiike 或 Sara。{" "}
                      <strong>安静：</strong>仙石原（KAI Sengokuhara、Susukinohara Ichinoyu）。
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
                        {row.price ? <strong>{row.price}</strong> : "请在 Klook 查看所选日期的价格"}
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
            最后确认：{NEW_CHECKED}（前 10 家的价格：{PRICE_CHECKED}）。价格为各旅馆官方价格，成人 2 名同住 1 间、含税，以带私人浴池的最低房型计算；“12 月 16 日”指 2026 年 12 月 16 日（周三）入住。价格页面：<SourceList items={priceSources} /> 各旅馆官网：<SourceList items={officialSources} /> 同一晚在 Klook 的价格可能不同，Klook 的箱根住宿另加每人每晚 ¥150 的入汤税。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              在 Klook 比较箱根温泉旅馆 →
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
          heading="怎么去旅馆？还要预订什么？"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={
            <>
              从新宿乘坐浪漫特快前往箱根汤本需 75 分钟至约 90 分钟。环线的时间安排请看{" "}
              <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">东京出发箱根一日游（英文）</Link>，把旅馆住宿排进行程请看{" "}
              <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en">箱根两天一夜行程（英文）</Link>。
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
                <p className={styles.verdictStatLabel}>所有客房带露天浴池、乘电车可到</p>
                <p className={styles.verdictStatValue}>Hakone Ginyu，步行 3 分钟</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>带客房露天温泉的最低价</p>
                <p className={styles.verdictStatValue}>Hanaori，2 人 ¥45,780</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>不订露天温泉客房也能用私人浴池</p>
                <p className={styles.verdictStatValue}>Mikawaya（免费）、Hanaori（¥3,000）</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>离浪漫特快车站最近</p>
                <p className={styles.verdictStatValue}>Yoshiike，步行 7 分钟</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>简单来说：</strong>想要客房露天温泉又在房内用餐，选 Hakone Ginyu 或 Kyuan；想住所有客房都有露天浴池的大型旅馆，选 Ten-yu 或 Karaku；想要安静，选 KAI Sengokuhara 或 Susukinohara Ichinoyu；想住湖边，选 Hanaori；交通最方便，选 Yoshiike。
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
          <span className={styles.sectionLabel}>地区</span>
          <h2 className={styles.sectionTitle}>箱根住哪个地区比较好？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            如果要走箱根环线，选强罗：15 家旅馆中有 6 家位于强罗，通往空中缆车的箱根登山缆车从强罗站出发，从箱根汤本乘坐箱根登山电车约 40～45 分钟。晚到或早走选箱根汤本，想要安静选仙石原，想找带客房露天温泉的最低价选芦之湖（Hanaori，2 人 ¥45,780）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["地区", "带私人温泉的住宿", "2 人含晚餐和早餐", "从箱根汤本", "适合"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>推荐</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>第一次去：</strong>强罗（带客房露天温泉的住宿最多，也是环线的起点）。{" "}
                      <strong>价格最低：</strong>芦之湖，Hanaori ¥45,780。{" "}
                      <strong>交通时间最短：</strong>箱根汤本，车站步行 7～10 分钟。{" "}
                      <strong>安静：</strong>仙石原。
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
            最后确认：{R03_CHECKED}。价格为 2026 年 12 月 16 日（周三）各旅馆官方价格（于{PRICE_OWN}和{NEW_OWN}确认）；时间依据各旅馆交通页面和 Hakone Navi。经强罗前往芦之湖时，在电车时间上再加 Hanaori 的免费接驳巴士约 20 分钟（
            <a href={HANAORI_ACCESS_URL} target="_blank" rel="noopener noreferrer">ashinoko-hanaori.orixhotelsandresorts.com/access/</a>
            ）。从新宿出发请再加上到箱根汤本的浪漫特快时间：最快 75 分钟，其他班次约 90 分钟。箱根登山电车、登山缆车、空中缆车和箱根登山巴士都可以使用{" "}
            <Link href="/zh-cn/guides/attractions/hakone-free-pass" style={linkStyle}>箱根周游券</Link> 2 日券；伊豆箱根巴士不能使用。
          </p>
          <Stay22Map place="hakoneOnsen" locale={LOCALE} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              Klook 箱根温泉旅馆 →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              强罗：Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              芦之湖：Hanaori →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h2 className={styles.sectionTitle}>用同样日期在 Trip.com 和 Agoda 比较</h2>
          <p className={styles.bodyText}>
            输入日期后，查看箱根的住宿列表，确认房型介绍中注明配有露天浴池（open-air bath）或私人温泉（private onsen）。价格为各网站自己的价格，会随日期变动。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel={pRel} data-partner="tripcom" className={styles.verdictBtn}>
              在 Trip.com 比较箱根温泉旅馆 →
            </a>
            <a href={AGODA} target="_blank" rel={pRel} data-partner="agoda" className={styles.verdictBtn}>
              在 Agoda 比较箱根酒店 →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>车站附近</span>
          <h2 className={styles.sectionTitle}>哪些箱根温泉旅馆从车站步行就能到？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            15 家中有 7 家。从新宿出发的浪漫特快停靠的箱根汤本站，步行到 Yoshiike 7 分钟、到 Tsuki no Yado Sara 10 分钟。再往山上，Setsugetsuka 距强罗站 1 分钟、Tensui Saryo 2～3 分钟、Suiun 5 分钟，Hakone Ginyu 距宫之下站 3 分钟，Hanaori 距空中缆车桃源台站约 3 分钟。15 家中没有一家自称“仅限成人（adults only）”，最接近的是只接待初中生及以上客人的 Suiun（★）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅馆", "车站", "步行", "客房露天浴池", "儿童", "2 人 1 晚（2027 年 2 月 3 日）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>推荐</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>下了浪漫特快就到：</strong>Sara，10 分钟，所有客房都有露天浴池。{" "}
                      <strong>离车站最近：</strong>Setsugetsuka，强罗站 1 分钟，含晚餐 ¥47,000。{" "}
                      <strong>偏向成人：</strong>Suiun，强罗站 5 分钟，所有客房露天浴池都是温泉水。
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
            最后确认：{R01_CHECKED}。步行时间来自各旅馆交通页面（yoshiike.org/access/、Sara・Setsugetsuka・Suiun 为 dormy-hotels.com、tensui-saryo.com/access/、hakoneginyu.co.jp/en/）和 Hanaori 方案页面；年龄规定来自 yoshiike.org/faq/、hakoneginyu.co.jp/reservation.html、tensui-saryo.com/category03/ 和 dormy-hotels.com 的 Suiun 页面。价格为各旅馆官网预订页面 2027 年 2 月 3 日（周三）成人 2 人含税价格（dormy-hotels.com 显示每人价格，此处乘以 2）；Hakone Ginyu 按其价目表。Gora Kadan 未注明步行时间，到达强罗站后打电话会派车接。Hotel Indigo 的最低入住年龄 18 岁是预订规定，并非仅限成人的政策。
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            哪些箱根私人温泉旅馆 2 人低于 ¥50,000？
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2 月平日有 3 家：含晚餐和早餐的芦之湖 Hanaori（¥41,360）和强罗 Setsugetsuka（¥47,000），以及仅含早餐的箱根汤本 Tsuki no Yado Sara（¥48,400）。Setsugetsuka 和 Sara 的客房露天浴池是加热的水，不是温泉；Hanaori 只有以“带露天浴池”销售的房型才有，请预订该房型。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅馆", "位置", "房型与方案", "2 人，2027 年 2 月 3 日（周三）"].map((h) => (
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
            最后确认：{R01_CHECKED}。go-ohr.reservation.jp（Hanaori，非会员合计）和 dormy-hotels.com/reserve/search-plan（Setsugetsuka、Sara），成人 2 人，含税（dormy-hotels.com 另收入汤税）。确认时 Hanaori 在 1 月 20 日（周三）没有任何在售方案。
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
          <span className={styles.sectionLabel}>旅馆比较</span>
          <h2 className={styles.sectionTitle}>箱根哪些温泉旅馆有客房露天温泉？</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            15 家旅馆中，有 9 家的所有客房都配有露天浴池：Tsuki no Yado Sara、Hakone Ginyu、Kyuan、Ten-yu、Karaku、Setsugetsuka、Suiun、KAI Sengokuhara 和 Susukinohara Ichinoyu。Yoshiike、Mikawaya、Gora Kadan、Hanaori 和 Tensui Saryo 只有部分房型带露天浴池，因此不能只选旅馆，还要确认具体房型；Hotel Indigo 列出客房温泉浴池，但没有说明哪些是露天。Sara 和 Setsugetsuka 的客房浴池使用的是加热的普通热水，并非温泉水；如需泡温泉，要使用大浴场或预约制私人浴池。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["旅馆", "地区", "私人温泉", "客房浴池", "预约制私人浴池", "晚餐", "交通方式", "预订"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>按地区和预算推荐</td>
                    <td colSpan={7} style={cellStyle}>
                      <strong>所有客房都有露天浴池：</strong>箱根汤本（Sara）、宫之下（Hakone Ginyu）、二之平（Kyuan、Ten-yu）或强罗（Karaku、Setsugetsuka、Suiun）。<strong>更安静：</strong>仙石原（KAI Sengokuhara、Susukinohara Ichinoyu）。{" "}
                      <strong>湖边：</strong>Hanaori。<strong>交通最方便：</strong>箱根汤本站步行 7 分钟的 Yoshiike。<strong>想省钱：</strong>订普通客房再使用私人浴池，Mikawaya 免费，Hanaori 40 分钟 ¥3,000。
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
            最后确认：Sara、Setsugetsuka、Suiun、Tensui Saryo 和 Hotel Indigo 为 {NEW_CHECKED}，其他为 {CHECKED}。官网：<SourceList items={officialSources} /> Yoshiike、Mikawaya、Kyuan 和 Gora Kadan 于{FIRST_READ}首次完整确认。Kyuan 的客房页面把浴池分为露天 2 间和半露天 8 间。Yoshiike 于 2026 年 12 月 7～10 日休馆。Hanaori 的私人浴池开放时间为 15:00～22:00 和 7:00～9:30。Tensui Saryo 别馆不接待小学生及以下年龄的儿童，Suiun 只接待初中生及以上的住客。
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
              箱根所有酒店 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>Klook 上还有 2 家。</strong>本攻略没有找到{" "}
            <KlookLink href={k(hakoneYuyuListing)} target="_blank" rel={KLOOK_REL}>YuYu Hakone</KlookLink>{" "}
            和{" "}
            <KlookLink href={k(hakoneChisujiListing)} target="_blank" rel={KLOOK_REL}>Chisuji Ryokan</KlookLink>
            {" "}的官网，所以没有列入表格。预订前请在 Klook 的房型说明中确认带的是哪一种浴池。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>浴池类型</span>
          <h2 className={styles.sectionTitle}>客房露天温泉和预约制私人浴池有什么不同？</h2>
          <p className={styles.bodyText}>
            客房露天温泉在客房里，整晚专用；预约制私人浴池是与客房分开的浴池，每次预约使用 40～60 分钟，使用期间上锁，通常仅限住客使用。15 家中有 9 家所有客房都有浴池，9 家提供私人浴池、家庭浴池或预约制 Spa；不住宿也想泡私人温泉，可以去 Hakone Yuryo。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["类型", "内容", "费用", "哪里有（本攻略中）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>推荐</td>
                    <td colSpan={3} style={cellStyle}>
                      <strong>情侣、家庭或有纹身：</strong>客房露天温泉（Hanaori 2 人 ¥45,780 起）。{" "}
                      <strong>泡一次私人浴池就够：</strong>普通客房＋私人浴池。{" "}
                      <strong>一日游：</strong>Hakone Yuryo，平日 120 分钟 ¥10,400。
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
            最后确认：Hakone Yuryo 为 {R03_CHECKED}（
            <a href={YURYO_PRIVATE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/spa/private/</a>、
            <a href={YURYO_PRICE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/price/</a>）；旅馆与上方表格相同，于{OWN}和{NEW_OWN}在上方列出的各旅馆官网确认。
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            不住宿也能在箱根泡私人温泉吗？
          </h3>
          <p className={styles.bodyText}>
            可以。箱根汤本站乘免费接驳巴士 3 分钟的日归温泉 Hakone Yuryo（箱根汤寮，没有住宿客房）在 Kaden 馆有 19 间附设休息室的私人露天温泉包间：2 人以内的 7 间平日 ¥10,400、周末和节假日 ¥11,400，4 人以内的 8 间 ¥12,400／¥13,400，较大的 4 间 ¥14,400／¥15,400，以上均为每间 120 分钟的价格，含毛巾。可按 30 分钟为单位延长。2026 年 12 月 26 日到 2027 年 1 月 3 日每天适用周末价格。可在 1 个月前到前一天 15:00 之间网上预约；最晚入场时间平日 18:00、周末 19:00。上面各温泉旅馆的私人浴池仅限住客使用。
          </p>
          <p className={styles.bodyText}>
            带私人温泉的客房，露天浴池就在客房的露台或阳台上，入住期间可随时单独使用。预约制私人浴池是与客房分开的浴池，每次预约后单独使用，使用期间上锁：Hanaori 40 分钟 ¥3,000，Kyuan 40 分钟，Mikawaya 约 60 分钟免费，而且是先到先用，不用预约。半露天是指有屋顶、一侧向外敞开的浴池。Yoshiike 的 2 处预约制浴池在室内，Karaku 和 Setsugetsuka 各有 3 处，Sara 有 2 处。Hakone Ginyu 可在 21:00～23:00 包下整栋 Spa。
          </p>
          <p className={styles.bodyText}>
            如果有纹身、与伴侣或家人同行，或者想在深夜和清晨再泡一次，就选客房露天温泉。如果泡一次私人浴池就够，选预约制私人浴池，不必多付露天温泉房型的价格。如果想从窗外看到富士山而不是箱根的山景，我们的{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>河口湖看得到富士山的私汤温泉旅馆（英文）</Link>{" "}
            用同样方式比较了河口湖的 6 家旅馆。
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
          <span className={styles.sectionLabel}>价格</span>
          <h2 className={styles.sectionTitle}>箱根带私人温泉的温泉旅馆多少钱？</h2>
          <p className={styles.bodyText}>
            以官网公布价格的 8 家、带私人浴池的最低房型计算，2 人含晚餐和早餐一晚 ¥45,780～¥137,500。以下均为成人 2 名同住 1 间、含税、2026 年 12 月 16 日（周三）的价格，于{PRICE_OWN}和{NEW_OWN}确认：
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Hanaori（芦之湖）：</strong>带露天浴池的休闲双床房，含自助餐 ¥45,780。同房型没有露天浴池的客房为 ¥43,060。</li>
            <li><strong>Tsuki no Yado Sara（箱根汤本）：</strong>含早餐 ¥50,200，仅住宿 ¥45,200；当晚没有含晚餐方案出售。所有客房都有露天浴池。</li>
            <li><strong>Setsugetsuka（强罗）：</strong>鳗鱼和和牛寿喜烧晚餐方案含早餐 ¥66,200，仅含早餐 ¥50,600。当晚没有标准晚餐方案出售。</li>
            <li><strong>Suiun（强罗）：</strong>标准方案含晚餐和早餐 ¥87,000，仅含早餐 ¥79,600，仅住宿 ¥70,000。</li>
            <li><strong>Mikawaya（小涌谷）：</strong>带露天浴池的翻新客房，冬季早鸟方案含晚餐和早餐 ¥73,920。没有浴池的别馆客房为 ¥42,240。</li>
            <li><strong>Hakone Ginyu（宫之下）：</strong>2 人 1 间每人 ¥42,500～¥66,700，即 2 人 ¥85,000～¥133,400，按季节和楼层而定，含怀石晚餐、早餐、服务费和税。12 月 31 日到 1 月 3 日为 C 价格加 ¥14,300。</li>
            <li><strong>Kyuan（二之平）：</strong>本馆客房平日标准价格每人 ¥45,000～¥53,000，2 人 ¥90,000～¥106,000。</li>
            <li><strong>Ten-yu（二之平）：</strong>12 月 16 日自助晚餐和早餐 ¥92,400，仅含早餐 ¥77,000。</li>
            <li><strong>Karaku（强罗）：</strong>12 月 16 日东馆豪华客房，Mutsuki 晚餐和早餐 ¥137,500。</li>
          </ul>
          <p className={styles.bodyText}>
            Yoshiike、Gora Kadan、Tensui Saryo、KAI Sengokuhara、Susukinohara Ichinoyu 和 Hotel Indigo 的价格仅在预订日历中显示，请在 Klook 查看所选日期。价格随日期变动：Hakone Ginyu 的官方价目表分 5 个季节，Klook 的箱根住宿另加每人每晚 ¥150 的入汤税。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看所选日期的价格 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>纹身</span>
          <h2 className={styles.sectionTitle}>有纹身可以泡私人温泉吗？</h2>
          <p className={styles.bodyText}>
            客房里的浴池可以，这也是预订客房露天温泉最好的理由：浴池只有你使用。日本政府观光局（JNTO）说明许多温泉设施的公共浴池不接待有纹身的客人，所以使用大浴场前请先确认旅馆的规定。以下 4 家公布了规定：
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Yoshiike：</strong>大浴场原则上谢绝纹身，但能用 2 张 10 × 14 cm 纹身遮盖贴遮住的纹身可以使用公共浴池。遮盖贴在前台出售。</li>
            <li><strong>Mikawaya：</strong>不能使用大浴场。请使用客房的露天浴池或家庭浴池。</li>
            <li><strong>Gora Kadan：</strong>大约 A4 纸大小以内的小型装饰性纹身可以。更大的纹身请使用私人浴池。</li>
            <li><strong>Kyuan：</strong>没有大浴场，常见问题中也没有写纹身规定。如果想使用共用的预约制浴池，请先咨询旅馆。</li>
          </ul>
          <p className={styles.bodyText}>
            于{FIRST_READ}在各旅馆网站确认。入住所有客房都设有浴池的 9 家旅馆之一，就能用客房浴池避开这个问题。Hotel Indigo 的温泉 Spa 为男女共用区域，须穿泳衣，于{NEW_OWN}确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>周游券</span>
          <h2 className={styles.sectionTitle}>乘浪漫特快加箱根周游券到旅馆要多久、多少钱？</h2>
          <p className={styles.bodyText}>
            从新宿到箱根汤本约 80 分钟；按小田急官方的示例，成人往返 ¥9,500，即新宿出发 2 日券箱根周游券（¥7,100）加上去程和回程各一张浪漫特快特急券（¥1,200）。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["从新宿出发", "时间", "成人（儿童）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["浪漫特快到箱根汤本", "约 80 分钟", "特急券 ¥1,200（¥600），另加周游券或车费"],
                    ["新宿出发箱根周游券", "2 日 / 3 日", "¥7,100（¥1,600）/ ¥7,500（¥1,850）"],
                    ["箱根汤本→强罗，箱根登山电车", "40～45 分钟", "包含在周游券内"],
                    ["往返都乘浪漫特快的合计", "", "¥9,500（2 日券 + ¥1,200 × 2）"],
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
            最后确认：{R01_CHECKED}，小田急（
            <a href={ODAKYU_ROMANCECAR_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/romancecar/</a>、
            <a href={ODAKYU_FREEPASS_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/hakone-freepass/</a>
            ）。在 EMot 网上购票买浪漫特快特急券便宜 ¥50。到强罗的时间与地区表相同，按箱根 Navi。
          </p>
          <p className={styles.bodyText}>
            周游券不能用来预订旅馆：它是交通票，客房要另外预订。持周游券可以搭乘前往大部分旅馆的交通工具：到箱根汤本、宫之下和强罗的箱根登山电车，到 Hanaori 所在桃源台的登山缆车和空中缆车，以及到仙石原的箱根登山巴士。伊豆箱根巴士不包含在内，而旅馆从强罗和小田原出发的接驳巴士本身就是免费的。价格、适用范围和浪漫特快附加费用请看{" "}
            <Link href="/zh-cn/guides/attractions/hakone-free-pass" style={linkStyle}>箱根周游券价格</Link>攻略。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FREEPASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              在 Klook 购买箱根周游券 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>预订时机</span>
          <h2 className={styles.sectionTitle}>2027 年 1～2 月要提前多久预订？</h2>
          <p className={styles.bodyText}>
            如果入住日期为 12 月 31 日至 1 月 3 日，或 2 月 6 日所在的周末，建议现在就预订。12 月 19 日时各旅馆官方预订页面已显示：Karaku 12 月 31 日售罄；1 月 2 日 Mikawaya 售罄、Ten-yu 仅剩需连住 2 晚的套餐；Hanaori 2 月 6 日（周六）的露天温泉客房售罄，这天是 2027 年农历新年（香港 2 月 6 日到 9 日为公众假期）。1 月中旬和 2 月的平日仍有空房，价格与 12 月平日差不多。
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["入住日（2 人，含晚餐和早餐）", "Hanaori（芦之湖）", "Karaku（强罗）", "Ten-yu（二之平）", "Mikawaya（小涌谷）"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>结论</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>12 月 31 日到 1 月 3 日和 2 月 6 日：</strong>现在就预订；有些旅馆已经客满，新年期间的最高价格是 12 月平日的 2.6 倍。<strong>1～2 月平日：</strong>{" "}
                      仍有空房，价格与 12 月平日差不多，提前 30 天预订 Ten-yu 可享 5% 折扣。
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
            最后确认：{R03_CHECKED}。各旅馆官方预订页面上带私人露天浴池的最低房型，两位成人，含税，按非会员价格计算：Hanaori 和 Karaku 为 go-ohr.reservation.jp，Ten-yu（fkg026）和 Mikawaya（fkg027）为 go-fujita-kanko.reservation.jp（链接在第一个表格下方）。“没有在售方案”表示页面上当晚没有任何方案，也没有说明原因。2027 年农历新年：{" "}
            <a href={HK_HOLIDAYS_URL} target="_blank" rel="noopener noreferrer">gov.hk/en/about/abouthk/holiday/2027.htm</a>。空房情况随时变动，此表是确认当时的记录，不是预测。
          </p>
          <p className={styles.bodyText}>
            另外两项官方信息：Hakone Ginyu 在 12 月 31 日到 1 月 3 日以 C 价格每人加收 ¥14,300；Hakone Yuryo 的私人温泉在 12 月 26 日到 1 月 3 日每天适用周末价格。有些旅馆带浴池的客房只占一部分：Mikawaya 25 间中 10 间，Kyuan 全馆只有 10 间，KAI Sengokuhara 16 间。Gora Kadan 每月 1 日 12:30（日本时间）开放 6 个月后那一个月的预订。
          </p>
          <p className={styles.bodyText}>
            付款前请先看取消规定，因为规定会因预订渠道而不同。直接向 Gora Kadan 预订，入住 8 天前取消免费；通过旅行社预订的订单，则从入住前 31 天起收取 70%、入住前 14 天起收取 100% 的取消费。在 Klook 付款前，请确认所选客房显示的取消规定。Klook 的箱根住宿也会显示每人每晚 ¥150 的入汤税。
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneRyokanKyuan)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Kyuan 所选日期 →
            </KlookLink>
            <KlookLink href={k(hakoneSusukinoharaIchinoyu)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              查看 Susukinohara Ichinoyu →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>亲子</span>
          <h2 className={styles.sectionTitle}>可以带孩子住箱根的温泉旅馆吗？</h2>
          <p className={styles.bodyText}>
            大部分可以，而且有客房浴池的话，全家可以一起泡。Gora Kadan 没有年龄限制，并出借婴儿床、热水壶等婴儿用品。Mikawaya 有儿童餐，但没有婴儿用品。Yoshiike 预订时会询问每个孩子的年龄，儿童餐以成人菜单为基础准备。Kyuan 欢迎儿童，但没有电梯。Susukinohara Ichinoyu 有儿童餐，KAI Sengokuhara 6 岁以下儿童可与成人同床。新加入的其中 2 家以成人为主：Suiun 只接待初中生及以上的住客，Tensui Saryo 别馆不接待小学生及以下年龄的儿童。于{FIRST_READ}、{OWN}和{NEW_OWN}确认。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>时间</span>
          <h2 className={styles.sectionTitle}>箱根温泉旅馆几点可以入住？</h2>
          <p className={styles.bodyText}>
            入住时间：Yoshiike 和 Hakone Ginyu 14:00，KAI Sengokuhara 14:30，Mikawaya、Kyuan、Gora Kadan、Sara、Setsugetsuka 和 Hotel Indigo 15:00。退房时间：Yoshiike 和 Mikawaya 10:00，Hakone Ginyu、KAI Sengokuhara、Kyuan、Gora Kadan、Sara、Setsugetsuka 和 Hotel Indigo 11:00。请根据晚餐时间安排抵达：Yoshiike 含晚餐的最晚入住时间为 17:00，Kyuan 的入住截止时间为 18:00，Gora Kadan 的晚餐最晚 19:00 开始。
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>住一晚或一日游</span>
          <h2 className={styles.sectionTitle}>箱根要住一晚还是一日游？</h2>
          <p className={styles.bodyText}>
            如果泡温泉是主要目的，就住一晚。住一晚可以在旅馆停留 19～20 小时，含晚餐和早餐；日归行程通常是在公共浴场泡温泉后再乘车返回。交通也更简单：{" "}
            <Link href="/zh-cn/guides/attractions/hakone-free-pass" style={linkStyle}>箱根周游券</Link>没有 1 日券，新宿出发 2 日券 ¥7,100，浪漫特快另加 ¥1,200（{PASS_DATE}确认）。一日游请看{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>箱根一日游攻略（英文）</Link>；住宿前后每小时的安排请看{" "}
            <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en" style={linkStyle}>箱根两天一夜行程（英文）</Link>。如果箱根只是较长旅程中的一站，{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={linkStyle}>东京 7 天行程（英文）</Link>把箱根一晚排成从东京出发的短程旅行，{" "}
            <Link href="/zh-cn/guides/attractions/japan-winter-itinerary" style={linkStyle}>日本冬季行程</Link>则把它与赏雪行程排在一起。关西方面，神户附近的有马温泉也有无需住宿、下午使用私人浴池的旅馆方案，请看{" "}
            <Link href="/guides/attractions/arima-onsen-day-trip" hrefLang="en" style={linkStyle}>有马温泉一日游（英文）</Link>。
          </p>
        </section>

        <KlookTripPrep
          label="同一趟旅行一起预订"
          heading="在箱根住一晚，还要预订什么？"
          intro="确定客房后，也可以在这里预订行程中的其他项目。打开商品页面查看所选日期的价格。"
          items={prepItems}
          locale={LOCALE}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            住在东京？<Link href="/guides/attractions/spa-laqua-tokyo-tickets" hrefLang="en" style={linkStyle}>Spa LaQua（英文）</Link>（¥3,500 起）和 <Link href="/guides/attractions/manyo-club-toyosu-tickets" hrefLang="en" style={linkStyle}>万叶俱乐部丰洲（Manyo Club Toyosu，英文）</Link>（¥3,850）是市区的温泉设施，两家都不接待有未遮盖纹身的客人。
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="常见问题" />

        <KlookTourPicks
          heading="Klook 上的箱根温泉旅馆"
          intro="表格中可通过 Klook 预订的 14 家旅馆。打开页面查看所选日期目前的价格和房型。"
          tours={tourPicks}
          locale={LOCALE}
        />

        <Related
          items={[
            { href: "/zh-cn/guides/attractions/hakone-free-pass", title: "箱根周游券价格 2026：新宿2日、3日券，划算吗？" },
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "河口湖看得到富士山的温泉旅馆 2026：6 家，¥28,600 起（英文）" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "东京出发箱根一日游 2026：时间表、费用和行程（英文）" },
            { href: "/guides/attractions/hakone-2-day-itinerary", title: "箱根两天一夜行程 2026：环线、温泉旅馆一晚和美术馆（英文）" },
            { href: "/guides/attractions/tokyo-7-day-itinerary", title: "东京 7 天行程 2026：一日游、周游券和预订（英文）" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "东京住哪里 2026：按线路和机场比较地区（英文）" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：东京、京都、大阪每日安排（英文）" },
            { href: "/zh-cn/guides/attractions/japan-winter-itinerary", title: "日本冬季行程 7 天／10 天 2026-27：东京、金泽、京都、札幌雪祭" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>不只选旅馆，也要选房型</h2>
            <p className={styles.ctaBannerDesc}>
              15 家旅馆中，有 5 家仅部分客房设有私人浴池，请先确认房型和日期。
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                查看 Hakone Ginyu →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                箱根所有酒店 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
