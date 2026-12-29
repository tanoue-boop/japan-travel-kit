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

// Korean edition of /guides/attractions/hakone-ryokan-private-onsen, as of 2026-12-20 (task
// jtk-20261220-TR01). Same sections, tables, FAQ (5) and CTAs as the English page (last reworked
// 19 Dec 2026, R03), in the same order. Every price, room count, time and date is the English
// page's (inns' own sites and booking pages, read 7 Nov to 19 Dec 2026); nothing added and no
// first-hand claims.
// Title term: 하코네 개인 온천 료칸 (Naver / Google Korea); 객실 노천탕, 전세탕(가시키리) and 하코네 료칸
// 추천 in the body and FAQ.
// Klook ad id: the spare list in data/klook-adids.json was empty on 20 Dec 2026, so the page
// publishes on the ?aid=119070 fallback.
// 29 Dec 2026 (task jtk-20261229-R01): same additions as the English page — answer-first lead, the
// walk-from-station table with age rules, three stays under ¥50,000 (3 Feb 2027) and the Odakyu
// Romancecar + Freepass table. Title, description and H1 unchanged.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/hakone-ryokan-private-onsen";
const SLUG = "ko-hakone-ryokan-private-onsen";
const TITLE = "하코네 개인 온천 료칸 추천 2026: 지역·가격별 15곳";
const H1 = "하코네 개인 온천 료칸 추천 2026: 객실 노천탕·전세탕 15곳 지역·가격별 비교";
const DESC =
  "하코네 개인 온천 료칸 추천 15곳: 객실 노천탕·전세탕(가시키리), 2인 석식·조식 포함 ¥45,780~¥137,500.";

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
  desc: "하코네유모토역에서 걸어서 10분. 56개 전 객실에 노천탕이 있습니다",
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

const CALENDAR_ONLY = "요금은 예약 캘린더에서만 확인 가능";

const inns: Inn[] = [
  {
    hotel: hakoneYoshiikeRyokan,
    ja: "吉池旅館",
    area: "하코네유모토",
    type: "일부 객실 + 예약제 전세탕",
    roomBath: "노천탕: 시키노마(4실)와 할리우드 트윈. 반노천탕: 패밀리 스위트",
    reservedBath: "실내 전세탕 2곳, 유료, 사전 예약",
    meals: "식사 포함 또는 미포함 플랜, 레스토랑에서 식사",
    access: "하코네유모토역에서 걸어서 7분",
    station: "하코네유모토, 도보 7분",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: saraOfficial,
    ja: "月の宿 紗ら",
    official: true,
    area: "하코네유모토",
    type: "모든 객실 + 전세탕 2곳",
    roomBath: "전 객실 56실: 스쿠모강 옆 노천탕(온천수가 아님. 58㎡ 객실만 온천탕)",
    reservedBath: "전세탕 2곳",
    meals: "석식·조식 포함 플랜 또는 객실만",
    access: "하코네유모토역에서 걸어서 10분 또는 ¥200 셔틀버스",
    station: "하코네유모토, 도보 10분",
    price: "조식 포함 ¥50,200",
    priceNote: "12월 16일, 이날은 석식 플랜 판매 없음. 객실만 ¥45,200",
  },
  {
    hotel: hakoneGinyu,
    ja: "箱根吟遊",
    area: "미야노시타",
    type: "모든 객실",
    roomBath: "모든 객실: 하야카와 계곡이 내려다보이는 테라스 노천탕",
    reservedBath: "긴유 스파 건물 전체, 21:00~23:00, 예약제",
    meals: "가이세키 석식과 조식, 객실에서 제공",
    access: "미야노시타역(하코네 등산전차)에서 걸어서 3분",
    station: "미야노시타, 도보 3분",
    price: "¥85,000~¥133,400",
    priceNote: "요금표, 시즌별, 석식·조식 포함",
  },
  {
    hotel: hakoneKowakienMikawaya,
    ja: "箱根小涌園 三河屋旅館",
    area: "고와쿠다니",
    type: "일부 객실 + 무료 가족탕",
    roomBath: "노천탕: 25실 중 10실",
    reservedBath: "반노천 가족탕 1곳, 무료, 예약 불필요, 약 60분",
    meals: "본관 레스토랑에서 석식, 객실 식사 없음",
    access: "호라이엔 버스 정류장, 또는 고라역에서 셔틀버스로 약 10분",
    station: "고라에서 셔틀버스로 약 10분",
    price: "¥73,920부터",
    priceNote: "노천탕이 딸린 객실, 석식·조식 포함, 12월 16일",
  },
  {
    hotel: hakoneRyokanKyuan,
    ja: "弓庵",
    area: "니노타이라(고와쿠다니)",
    type: "모든 객실",
    roomBath: "총 10실:노천탕 2실, 반노천탕 8실. 대욕장 없음",
    reservedBath: "류진(Ryujin), 40분, 유료, 사전 예약",
    meals: "가이세키 석식과 조식, 일부 객실은 객실 식사",
    access: "조코쿠노모리역 등에서 픽업, 14:30~17:30, 요청 시",
    station: "조코쿠노모리, 요청 시 픽업",
    price: "¥90,000~¥106,000",
    priceNote: "평일 기본 요금, 본관",
  },
  {
    hotel: hakoneKowakienTenyu,
    ja: "箱根小涌園 天悠",
    area: "니노타이라(고와쿠다니)",
    type: "모든 객실",
    roomBath: "전 객실 150실:시가라키야키 욕조의 온천 노천탕",
    reservedBath: "기재 없음: 객실 노천탕이 개인 온천",
    meals: "다이닝 하코네의 일식·양식 뷔페 또는 코스 요리, 특별실 6실은 객실 석식",
    access: "하코네유모토에서 버스로 약 20분(덴유 정류장), 고라에서 무료 셔틀버스로 약 10분",
    station: "고라, 무료 셔틀버스 약 10분",
    price: "¥92,400부터",
    priceNote: "뷔페 석식·조식 포함, 12월 16일. 조식만 ¥77,000",
  },
  {
    hotel: hakoneGoraKadan,
    ja: "強羅花壇",
    area: "고라",
    type: "일부 객실 + 전세탕",
    roomBath: "노천탕: 아오이·후지·우메 스위트, 마쓰·쓰바키·스즈카케와 큰 돌 욕조 객실",
    reservedBath: "전세탕이 있다고 안내합니다. 예약 방법은 료칸에 직접 문의하세요",
    meals: "석식과 조식, 기본적으로 객실에서",
    access: "고라역에서 걸어서 5분, 또는 전화로 부르는 무료 셔틀버스",
    station: "고라, 도보 5분",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneGoraKaraku,
    ja: "箱根強羅 佳ら久",
    area: "고라",
    type: "모든 객실 + 전세탕 3곳",
    roomBath: "모든 객실: 발코니에 온천 노천탕",
    reservedBath: "전세탕 3곳",
    meals: "무쓰키(Mutsuki)의 일식 코스 석식 17:00~21:30, 또는 그릴 레스토랑",
    access: "JR 오다와라역에서 무료 셔틀버스, 하루 2편, 온라인 예약, 45~50분",
    station: "JR 오다와라, 무료 셔틀버스 45~50분",
    price: "¥137,500부터",
    priceNote: "디럭스 객실, 일식 석식·조식 포함, 12월 16일",
  },
  {
    hotel: hakoneTokinoyuSetsugetsuka,
    ja: "季の湯 雪月花",
    area: "고라",
    type: "모든 객실 + 전세탕 3곳",
    roomBath: "전 객실 158실:편백나무 노천탕. 료칸은 객실 노천탕이 온천수가 아니라고 안내합니다",
    reservedBath: "전세 노천탕 3곳(하나가스미, 간게쓰, 만텐)",
    meals: "레스토랑 2곳: 제철 전골과 일식 코스, 또는 와규 샤부샤부와 스시",
    access: "고라역에서 걸어서 1분",
    station: "고라, 도보 1분",
    price: "¥66,200부터",
    priceNote: "장어·와규 석식 플랜(조식 포함), 12월 16일. 조식만 ¥50,600",
  },
  {
    hotel: hakoneSetsugetsukaSuiun,
    ja: "雪月花別邸 翠雲",
    area: "고라",
    type: "모든 객실",
    roomBath: "모든 객실: 천연 온천수의 편백나무 노천탕",
    reservedBath: "기재 없음",
    meals: "일식 코스 석식과 조식. 중학생 이상만 숙박 가능",
    access: "고라역에서 걸어서 5분, 케이블카 고엔시타역에서 1분",
    station: "고라, 도보 5분",
    price: "¥87,000부터",
    priceNote: "스탠더드 플랜, 석식·조식 포함, 12월 16일. 조식만 ¥79,600",
  },
  {
    hotel: hakoneTensuiSaryo,
    ja: "天翠茶寮",
    area: "고라",
    type: "일부 객실",
    roomBath: "별관: 온천 노천탕(기가 온천)이 있는 객실 3종. 본관: 노천탕, 반노천탕, 전망탕 객실",
    reservedBath: "기재 없음",
    meals: "가이세키 석식",
    access: "고라역에서 걸어서 2~3분",
    station: "고라, 도보 2~3분",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneHotelIndigoGora,
    ja: "ホテルインディゴ箱根強羅",
    area: "고라(기가)",
    type: "객실 온천탕",
    roomBath: "IHG는 객실 온천탕이 있다고 안내하지만 객실 타입별 노천 여부는 밝히지 않으므로 객실 타입을 확인하세요",
    reservedBath: "공용 온천 스파, 남녀 공용, 수영복 착용",
    meals: "Riverside Kitchen & Bar, 조식 뷔페",
    access: "오다와라역에서 무료 셔틀버스, 요청 시 고라역 픽업",
    station: "고라, 요청 시 픽업",
    price: null,
    priceNote: "요금은 예약 검색에서만 확인 가능",
  },
  {
    hotel: hakoneKaiSengokuhara,
    ja: "界 仙石原",
    area: "센고쿠하라",
    type: "모든 객실",
    roomBath: "전 객실 16실:테라스에 개인 노천탕",
    reservedBath: "기재 없음",
    meals: "가이세키 석식",
    access: "고라역에서 차로 약 15분. 셔틀버스 없음",
    station: "고라, 차로 약 15분",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneSusukinoharaIchinoyu,
    ja: "すすきの原 一の湯",
    area: "센고쿠하라",
    type: "모든 객실",
    roomBath: "모든 객실: 노천탕(트윈, 다다미방, 사우나 스위트 타입)",
    reservedBath: "기재 없음",
    meals: "요네자와규 샤부샤부와 70분간 음료 무제한, 일식 조식",
    access: "하코네유모토에서 하코네 등산버스로 약 30분(다이가타케 하차) 후 걸어서 1분",
    station: "하코네유모토, 버스로 약 30분",
    price: null,
    priceNote: CALENDAR_ONLY,
  },
  {
    hotel: hakoneAshinokoHanaori,
    ja: "箱根・芦ノ湖 はなをり",
    area: "아시노코 호수(도겐다이)",
    type: "일부 객실 + 예약제 전세탕",
    roomBath: "노천탕 포함으로 판매하는 디럭스, 스탠더드, 캐주얼 트윈 객실 타입",
    reservedBath: "반노천 전세탕 2곳, 40분 ¥3,000, 투숙객 전용, 사전 예약",
    meals: "일식·양식 뷔페 석식과 조식",
    access: "도겐다이(로프웨이·유람선)에서 도보, 고라에서 무료 셔틀버스로 약 20분",
    station: "도겐다이(로프웨이), 도보 3분",
    price: "¥45,780부터",
    priceNote: "노천탕이 딸린 객실, 뷔페 석식·조식 포함, 12월 16일",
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
  ["Setsugetsuka, Suiun, Sara", "https://dormy-hotels.com/reserve/search-plan"],
] as const;

const areaRows = [
  {
    area: "고라",
    inns: "모든 객실: Karaku, Setsugetsuka, Suiun. 일부 객실: Gora Kadan, Tensui Saryo. 객실 온천탕: Hotel Indigo",
    budget: "¥66,200(Setsugetsuka)~¥137,500(Karaku)",
    fromYumoto: "하코네 등산전차로 40~45분",
    bestFor: "하코네 일주 코스: 케이블카, 로프웨이, 조각의 숲 미술관",
  },
  {
    area: "고와쿠다니·니노타이라",
    inns: "모든 객실: Kyuan, Ten-yu. 일부 객실: Mikawaya",
    budget: "¥73,920(Mikawaya)~¥106,000(Kyuan)",
    fromYumoto: "버스로 약 20분. Ten-yu와 Mikawaya는 고라에서 셔틀버스도 운행",
    bestFor: "모든 객실에 노천탕이 있는 대형 료칸(Ten-yu, 150실)",
  },
  {
    area: "미야노시타",
    inns: "모든 객실: Hakone Ginyu",
    budget: "¥85,000~¥133,400(Ginyu 요금표, 시즌별)",
    fromYumoto: "하코네 등산전차로 약 28분, 이후 걸어서 3분",
    bestFor: "객실에서 먹는 가이세키, 계곡 전망",
  },
  {
    area: "하코네유모토",
    inns: "모든 객실: Tsuki no Yado Sara. 일부 객실: Yoshiike",
    budget: "조식 포함 ¥50,200(Sara). Yoshiike는 예약 캘린더에서만 요금 확인 가능",
    fromYumoto: "역에서 걸어서 7~10분",
    bestFor: "늦게 도착하거나 일찍 떠나는 일정. 로망스카의 도착역",
  },
  {
    area: "센고쿠하라",
    inns: "모든 객실: KAI Sengokuhara, Susukinohara Ichinoyu",
    budget: "요금은 예약 캘린더에서만 확인 가능",
    fromYumoto: "하코네 등산버스로 약 30분",
    bestFor: "조용한 숙박. 버스나 차로만 갈 수 있음",
  },
  {
    area: "아시노코 호수(도겐다이)",
    inns: "일부 객실: Hanaori",
    budget: "¥45,780(15곳 중 최저)",
    fromYumoto: "고라 경유 약 60~65분(전차 후 료칸 무료 셔틀버스 약 20분)",
    bestFor: "유람선과 로프웨이가 바로 앞",
  },
];

const bathTypeRows = [
  {
    kind: "모든 객실에 노천탕",
    what: "객실 테라스나 발코니에 있고, 숙박하는 동안 언제든 단독으로 이용할 수 있습니다",
    cost: "객실 요금에 포함: 2인 ¥45,200~¥137,500",
    stays: "Sara, Hakone Ginyu, Kyuan, Ten-yu, Karaku, Setsugetsuka, Suiun, KAI Sengokuhara, Susukinohara Ichinoyu(9곳)",
  },
  {
    kind: "일부 객실 타입에 노천탕",
    what: "위와 같지만, 그 객실 타입을 예약한 경우에만",
    cost: "Hanaori ¥45,780(노천탕 없는 객실 ¥43,060), Mikawaya ¥73,920(노천탕 없는 객실 ¥42,240)",
    stays: "Yoshiike, Mikawaya, Gora Kadan, Tensui Saryo, Hanaori(5곳)",
  },
  {
    kind: "료칸에서 예약하는 전세탕(가시키리)",
    what: "객실과 별도로 마련된 욕탕을 정해진 시간 동안 문을 잠그고 단독으로 이용하며, 투숙객 전용",
    cost: "Hanaori 40분 ¥3,000, Kyuan 40분 유료, Yoshiike 유료",
    stays: "Hanaori(2곳), Karaku(3곳), Setsugetsuka(3곳), Sara(2곳), Yoshiike(2곳, 실내), Kyuan(1곳), Ginyu 스파 21:00~23:00",
  },
  {
    kind: "무료 가족탕, 선착순",
    what: "반노천, 예약 불필요, 약 60분",
    cost: "투숙객 무료",
    stays: "Mikawaya",
  },
  {
    kind: "숙박 없이 이용하는 당일 개인 온천",
    what: "휴게 공간과 개인 노천탕이 딸린 객실, 120분",
    cost: "객실 1실당 ¥10,400~¥15,400(평일 2인까지 ¥10,400)",
    stays: "하코네유모토의 Hakone Yuryo(箱根湯寮, 19실. 료칸이 아닌 당일 온천 시설)",
  },
];

const walkRows = [
  { inn: "Yoshiike", station: "하코네유모토", walk: "7분(또는 공동 버스 3분)", bath: "일부 객실", age: "어린이 요금 있음", price: "예약 캘린더에서만 확인 가능" },
  { inn: "Tsuki no Yado Sara", station: "하코네유모토", walk: "10분", bath: "모든 객실(온천수 아님, 58㎡ 객실 제외)", age: "안내 없음", price: "조식 포함 ¥48,400, 석식 포함 ¥56,400" },
  { inn: "Setsugetsuka", station: "고라", walk: "1분", bath: "모든 객실(히노키, 온천수 아님)", age: "안내 없음", price: "석식·조식 포함 ¥47,000" },
  { inn: "Tensui Saryo", station: "고라", walk: "2~3분", bath: "일부 객실", age: "별관: 초등학생 이하 숙박 불가", price: "예약 캘린더에서만 확인 가능" },
  { inn: "Hakone Ginyu", station: "미야노시타", walk: "3분", bath: "모든 객실", age: "어린이 요금 있음", price: "시즌별 ¥85,000~¥133,400(요금표)" },
  { inn: "Hanaori", station: "도겐다이(로프웨이)", walk: "약 3분", bath: "일부 객실 타입", age: "안내 없음", price: "석식·조식 포함 ¥41,360" },
  { inn: "Suiun", station: "고라", walk: "5분(고엔시모역에서 1분)", bath: "모든 객실, 온천수", age: "★ 중학생 이상만 숙박 가능", price: "석식·조식 포함 ¥79,000" },
];

const under50Rows = [
  { inn: "Hanaori", where: "아시노코 호수, 도겐다이역에서 약 3분", room: "노천탕이 딸린 캐주얼 트윈, 뷔페 석식·조식", price: "¥41,360" },
  { inn: "Setsugetsuka", where: "고라, 역에서 1분", room: "모든 객실에 히노키 노천탕(온천수 아님), 스탠더드 플랜 석식·조식", price: "¥47,000" },
  { inn: "Tsuki no Yado Sara", where: "하코네유모토, 역에서 10분", room: "모든 객실에 노천탕, 조식만 포함(석식 포함 ¥56,400)", price: "¥48,400" },
];

const bookingRows: string[][] = [
  ["2026년 12월 16일(수)(비교용)", "¥45,780", "¥137,500", "¥92,400", "¥73,920"],
  ["2026년 12월 31일(목)", "¥120,920, 남은 객실 3실", "매진", "¥125,400", "노천탕이 딸린 객실 매진(노천탕 없는 객실과 별관 스위트만 남음)"],
  ["2027년 1월 2일(토)", "¥95,260", "¥138,500, 해당 타입 남은 객실 1실", "2박 패키지 외 매진", "매진"],
  ["2027년 1월 13일(수)", "판매 중인 플랜 없음", "판매 중인 플랜 없음", "¥90,200", "노천탕이 딸린 객실 판매 중"],
  ["2027년 2월 6일(토)(음력 설날)", "노천탕이 딸린 객실 매진(노천탕 없는 객실 ¥53,100)", "¥122,000부터", "석식 포함 스탠더드 노천탕이 딸린 객실 매진", "노천탕이 딸린 객실 판매 중"],
  ["2027년 2월 10일(수)", "¥42,720", "¥128,000", "¥91,960(30일 전 예약)", "노천탕이 딸린 객실 판매 중"],
];

const faqItems: FaqItem[] = [
  {
    q: "객실 노천탕이 있는 하코네 료칸 추천은 어디인가요?",
    a: `이 가이드의 15곳 중 9곳은 모든 객실에 노천탕이 있습니다. 하코네유모토의 Tsuki no Yado Sara, 미야노시타의 Hakone Ginyu, 니노타이라의 Kyuan과 Ten-yu, 고라의 Karaku·Setsugetsuka·Suiun, 센고쿠하라의 KAI Sengokuhara와 Susukinohara Ichinoyu입니다. Yoshiike, Mikawaya, Gora Kadan, Hanaori, Tensui Saryo는 일부 객실 타입에만 노천탕이 있습니다. Sara와 Setsugetsuka의 객실 노천탕은 온천수가 아닙니다. 모두 각 료칸 공식 사이트에서 ${OWN}과 ${NEW_OWN}에 확인했습니다.`,
  },
  {
    q: "하코네 개인 온천 료칸은 1박에 얼마인가요?",
    a: `2026년 12월 16일(수) 요금을 공식 예약 페이지에 게재한 15곳 중 8곳 기준으로 2인 석식·조식 포함 1박 ¥45,780~¥137,500입니다. 아시노코 호수의 Hanaori ¥45,780, 고라의 Setsugetsuka ¥66,200, 고라의 Suiun ¥87,000, 고라의 Karaku ¥137,500입니다. Hakone Ginyu의 요금표는 시즌에 따라 2인 ¥85,000~¥133,400입니다. 2027년 2월 3일(수)에는 3곳이 2인 ¥50,000 미만이었습니다. 석식·조식 포함 Hanaori ¥41,360과 Setsugetsuka ¥47,000, 조식 포함 Tsuki no Yado Sara ¥48,400입니다(${R01} 확인). 주말, 11월, 연말연시에는 요금이 더 비쌉니다.`,
  },
  {
    q: "개인 온천 료칸에 묵으려면 하코네 어느 지역이 좋나요?",
    a: "처음 간다면 고라입니다. 15곳 중 6곳이 고라에 있고, 로프웨이로 가는 케이블카가 고라역에서 출발하며, 하코네유모토에서 하코네 등산전차로 40~45분 걸립니다. 객실 노천탕이 있는 가장 저렴한 료칸은 아시노코 호수에 있습니다(Hanaori, 2인 석식 포함 ¥45,780). 이동 시간이 가장 짧은 곳은 하코네유모토로, 신주쿠에서 로망스카로 약 80분(운임이나 하코네 프리패스에 ¥1,200 추가)이 걸리고, 역에서 Yoshiike는 걸어서 7분, Sara는 10분입니다. 조용한 곳을 원하면 센고쿠하라이며, 버스나 차로만 갈 수 있습니다.",
  },
  {
    q: "숙박하지 않고 하코네에서 개인 온천을 이용할 수 있나요?",
    a: `네. 하코네유모토역에서 무료 셔틀버스로 3분 거리인 당일 온천 Hakone Yuryo(箱根湯寮)에서 이용할 수 있습니다. 개인 노천탕이 딸린 객실이 19실 있고, 2인까지 이용하는 객실은 120분에 평일 ¥10,400, 주말 ¥11,400, 4인까지 이용하는 객실은 ¥12,400~¥15,400입니다. 1개월 전부터 온라인으로 예약하세요. 료칸의 전세탕(가시키리)은 투숙객 전용입니다. ${R03}에 확인했습니다.`,
  },
  {
    q: "2027년 1~2월 하코네 료칸은 얼마나 미리 예약해야 하나요?",
    a: "12월 31일~1월 3일과 음력 설 연휴 주말인 2월 6일이라면 지금 예약하세요. 12월 19일 기준으로 Karaku는 12월 31일이 매진이었고, Hanaori는 2월 6일 노천탕이 딸린 객실이 매진이었습니다. 1월 중순과 2월 평일은 아직 12월 평일과 비슷한 요금으로 예약할 수 있었습니다. 예를 들어 2월 10일 2인 요금은 Hanaori ¥42,720, Ten-yu ¥91,960이었습니다.",
  },
];

const SAME_DAY_KO: Partial<KlookSameDayCard>[] = [
  {
    label: "신주쿠–하코네유모토 로망스카",
    kind: "열차 좌석",
    ctaLabel: "로망스카 좌석 보기 →",
    why: "로망스카는 전석 지정석입니다. 가장 빠른 열차로 신주쿠에서 하코네유모토까지 75분이며, 료칸으로 가는 버스와 하코네 등산전차는 하코네유모토에서 출발합니다.",
  },
  {
    label: "하코네 오와쿠다니·아시노코·하코네 신사 버스 투어",
    kind: "당일 투어",
    ctaLabel: "하코네 당일 투어 보기 →",
    why: "체크인 전날이나 료칸이 만실일 때: 도쿄에서 출발해 오와쿠다니, 로프웨이, 아시노코 유람선을 가이드와 함께 도는 버스 투어입니다.",
  },
  {
    label: "하코네 유람선·케이블카·오와쿠다니 당일 투어",
    kind: "당일 투어",
    ctaLabel: "유람선·케이블카 투어 보기 →",
    why: "아시노코 호수 유람선과 오와쿠다니 위를 지나는 케이블카를 한 번에 예약합니다. 하코네 관광은 가이드 투어로 하고 료칸에서는 쉬고 싶은 여행자에게 맞습니다.",
  },
];
const sameDayCards = hakoneRyokanSameDayCards.map((card, i) => withKlookLocale(card, LOCALE, SAME_DAY_KO[i] ?? {}));

const PREP_KO: Partial<KlookTripPrepItem>[] = [
  {
    label: "신주쿠–하코네유모토 로망스카",
    ctaLabel: "로망스카 보기 →",
    why: "프리패스에는 로망스카 좌석이 포함되지 않습니다. 가장 빠른 열차로 신주쿠에서 하코네유모토까지 75분이며, 이 가이드의 료칸 대부분은 약 90분으로 안내합니다.",
  },
  {
    label: "하코네 오와쿠다니·아시노코·하코네 신사 버스 투어",
    ctaLabel: "하코네 당일 투어 보기 →",
    why: "원하는 날짜에 숙박이 어렵다면 도쿄 출발 가이드 버스 투어로 오와쿠다니, 로프웨이, 아시노코 유람선을 하루에 다녀올 수 있습니다.",
  },
  {
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    why: "Gora Kadan의 셔틀버스는 역에서 전화로 부르고, 버스 시간은 휴대폰으로 확인하는 것이 가장 쉽습니다.",
  },
  {
    label: "하코네 호텔 전체",
    ctaLabel: "하코네 호텔 보기 →",
    why: "원하는 날짜에 이 가이드의 료칸이 만실이라면 다른 료칸을 가장 빨리 비교할 수 있습니다. 객실 타입에서 노천탕 여부를 확인하세요.",
  },
  {
    label: "하코네 프리패스(2일권·3일권)",
    ctaLabel: "하코네 프리패스 보기 →",
    why: "1일권이 없으므로 하코네 1박 일정에 맞습니다. 오다큐 기준으로 신주쿠 출발 2일권은 ¥7,100입니다.",
  },
];
const prepItems: KlookTripPrepItem[] = hakoneRyokanTripPrep.map((item, i) => withKlookLocale(item, LOCALE, PREP_KO[i] ?? {}));

const tourPicks: KlookTour[] = inns
  .filter((row) => !row.official)
  .map((row) => withKlookLocale(row.hotel, LOCALE, { desc: `${row.area}. ${row.roomBath}` }));

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: TITLE }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

function SourceList({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <>
      {items.map(([name, href], i) => (
        <span key={href}>
          {name} <a href={href} target="_blank" rel="noopener noreferrer">{href.replace(/^https:\/\//, "")}</a>
          {i < items.length - 1 ? "; " : "."}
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
      {row.official ? "근처 숙소 클룩 →" : "클룩 →"}
    </KlookLink>
  );
}

export default function KoHakoneRyokanPrivateOnsenPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            객실에 딸린 개인 노천탕, 또는 40분 동안 예약해 쓰는 전세탕. 하코네유모토에서 아시노코 호수까지 15곳을 각 료칸 공식 예약 페이지의 2인 요금과 함께 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "15곳, 6개 지역", "2인 요금", "객실 노천탕 또는 전세탕"].map((t) => (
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
            객실 노천탕이 있는 <strong>하코네 개인 온천 료칸</strong>은 <strong>2인 석식·조식 포함 ¥41,360부터</strong>입니다(아시노코 호수의 Hanaori, 2027년 2월 3일(수), 료칸 공식 예약 페이지). 이 가이드의 15곳 중 3곳은 2인 ¥50,000 미만입니다. 신주쿠에서 하코네유모토까지 로망스카로 <strong>약 80분</strong>이며, 신주쿠 출발 2일권 하코네 프리패스 ¥7,100에 ¥1,200을 더합니다. Setsugetsuka는 하코네 등산전차로 40~45분 더 가는 고라역에서 걸어서 1분입니다.
          </p>
          <p className={styles.bodyText}>
            이 료칸들은 고라에 가장 많습니다. 15곳 중 6곳이 고라에 있고, 바로 옆 고와쿠다니와 니노타이라에 3곳이 더 있습니다. 12월 수요일 기준 각 료칸 공식 2인 석식·조식 포함 요금은 <strong>¥45,780~¥137,500</strong>이었습니다(Hanaori ¥45,780, Setsugetsuka ¥66,200, 고라의 Karaku ¥137,500). 연말연시에는 요금이 더 비싸고 객실도 가장 먼저 매진됩니다(Hanaori는 12월 31일 ¥120,920, Karaku는 그날 이미 만실).
          </p>
          <p className={styles.bodyText}>
            15곳 중 9곳은 모든 객실에 노천탕이 있습니다. 개인 온천을 한 번만 이용해도 된다면 고와쿠다니 Mikawaya의 가족탕은 투숙객이 무료로 이용할 수 있고, Hanaori의 반노천 전세탕 2곳은 40분 ¥3,000이고, 숙박 없이 이용하려면 하코네유모토의 Hakone Yuryo가 개인 노천탕이 딸린 객실 19실을 120분 ¥10,400부터 운영합니다. 모든 욕탕 정보는 각 료칸 공식 사이트에서 {OWN}, {NEW_OWN}, {R03}, {R01}에 확인했고, 요금은 {PRICE_OWN}, {NEW_OWN}, {R03}, {R01}에 확인했습니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>료칸 목록</span>
          <h2 className={styles.sectionTitle}>예산별 하코네 개인 온천 료칸 추천은?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2인 석식 포함 ¥50,000 미만이면 아시노코 호수의 Hanaori(¥45,780), ¥70,000 미만이면 고라역에서 걸어서 1분인 Setsugetsuka(¥66,200), ¥100,000 미만이면 온천수를 쓰는 객실 노천탕이 있는 고라의 Suiun(¥87,000) 또는 미야노시타의 Hakone Ginyu(¥85,000부터), 그 이상이면 고라의 Karaku(¥137,500)입니다. 모든 요금은 2026년 12월 16일 각 료칸 공식 예약 페이지 기준입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["료칸", "지역", "개인 노천탕", "2인 1박", "가까운 역", "예약"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>예산별 추천</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>¥50,000 미만:</strong> Hanaori, 아시노코 호수, ¥45,780.{" "}
                      <strong>¥70,000 미만:</strong> Setsugetsuka, 고라, ¥66,200.{" "}
                      <strong>¥100,000 미만:</strong> Suiun, 고라, ¥87,000.{" "}
                      <strong>예산 제한 없음:</strong> Karaku, 고라, ¥137,500. 모두 2인 석식·조식 포함.{" "}
                      <strong>가장 가기 쉬운 곳:</strong> 하코네유모토의 Yoshiike 또는 Sara.{" "}
                      <strong>조용한 곳:</strong> 센고쿠하라(KAI Sengokuhara, Susukinohara Ichinoyu).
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
                        {row.price ? <strong>{row.price}</strong> : "날짜별 요금은 클룩에서 확인"}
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
            최종 확인: {NEW_CHECKED}(처음 10곳의 요금: {PRICE_CHECKED}). 요금은 각 료칸 공식 요금이며 성인 2명 1실, 세금 포함, 개인 노천탕이 있는 가장 저렴한 객실 타입 기준입니다. &quot;12월 16일&quot;은 2026년 12월 16일(수) 체크인을 뜻합니다. 요금 페이지: <SourceList items={priceSources} /> 각 료칸 공식 사이트: <SourceList items={officialSources} /> 같은 날짜라도 클룩 요금은 다를 수 있으며, 클룩의 하코네 숙소에는 1인 1박 ¥150의 입탕세가 추가됩니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩에서 하코네 료칸 비교 →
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
          heading="료칸까지 가는 방법과 함께 예약할 것은?"
          cards={sameDayCards}
          locale={LOCALE}
          footnote={
            <>
              로망스카로 신주쿠에서 하코네유모토까지 75분에서 약 90분이 걸립니다. 일주 코스의 시간은{" "}
              <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en">도쿄에서 하코네 당일치기(영어)</Link>에, 료칸 1박을 끼운 일정은{" "}
              <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en">하코네 1박 2일 일정(영어)</Link>에 정리했습니다.
            </>
          }
        />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>핵심 요약</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>모든 객실 노천탕, 전차로 가기</p>
                <p className={styles.verdictStatValue}>Hakone Ginyu, 도보 3분</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>객실 노천탕 최저 요금</p>
                <p className={styles.verdictStatValue}>Hanaori, 2인 ¥45,780</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>객실 외 전세탕</p>
                <p className={styles.verdictStatValue}>Mikawaya(무료) · Hanaori(¥3,000)</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>로망스카 도착역에서 가장 가까운 곳</p>
                <p className={styles.verdictStatValue}>Yoshiike, 도보 7분</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 객실 노천탕과 객실 식사를 원하면 Hakone Ginyu 또는 Kyuan, 모든 객실에 노천탕이 있는 대형 료칸은 Ten-yu 또는 Karaku, 조용한 곳은 KAI Sengokuhara 또는 Susukinohara Ichinoyu, 호숫가는 Hanaori, 가장 가기 쉬운 곳은 Yoshiike입니다.
            </p>
            <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 Hakone Ginyu 보기 →
              </KlookLink>
              <KlookLink href={k(hakoneKowakienTenyu)} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
                클룩에서 Ten-yu 보기 →
              </KlookLink>
            </div>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>지역</span>
          <h2 className={styles.sectionTitle}>하코네 어느 지역에 묵어야 할까?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            하코네 일주 코스를 돈다면 고라입니다. 15곳 중 6곳이 고라에 있고, 로프웨이로 가는 케이블카가 고라역에서 출발하며, 하코네유모토에서 40~45분 걸립니다. 늦게 도착하거나 일찍 떠난다면 하코네유모토, 조용한 곳을 원하면 센고쿠하라, 객실 노천탕이 있는 가장 저렴한 료칸은 아시노코 호수(Hanaori, 2인 ¥45,780)입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["지역", "개인 온천이 있는 숙소", "2인 석식·조식 포함", "하코네유모토에서", "추천 대상"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>처음 방문:</strong> 고라(객실 노천탕 숙소가 가장 많고 일주 코스의 출발점).{" "}
                      <strong>최저 요금:</strong> 아시노코 호수, Hanaori ¥45,780.{" "}
                      <strong>가장 짧은 이동:</strong> 하코네유모토, 역에서 걸어서 7~10분.{" "}
                      <strong>조용한 곳:</strong> 센고쿠하라.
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
            최종 확인: {R03_CHECKED}. 요금은 2026년 12월 16일(수) 각 료칸 공식 요금입니다({PRICE_OWN}과 {NEW_OWN}에 확인). 소요 시간은 각 료칸 교통 안내 페이지와 하코네 내비(Hakone Navi) 기준입니다. 고라를 거쳐 아시노코 호수로 가는 경우 전차 이동 시간에 Hanaori 무료 셔틀버스 약 20분을 더해야 합니다(
            <a href={HANAORI_ACCESS_URL} target="_blank" rel="noopener noreferrer">ashinoko-hanaori.orixhotelsandresorts.com/access/</a>
            ). 신주쿠에서는 하코네유모토까지 로망스카 시간을 더하세요. 가장 빠른 열차는 75분, 다른 열차는 약 90분입니다. 하코네 등산전차, 케이블카, 로프웨이, 하코네 등산버스는 2일권{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass" style={linkStyle}>하코네 프리패스</Link>로 탈 수 있고, 이즈하코네 버스는 탈 수 없습니다.
          </p>
          <Stay22Map place="hakoneOnsen" locale={LOCALE} />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn}>
              클룩 하코네 료칸 →
            </KlookLink>
            <KlookLink href={k(hakoneTokinoyuSetsugetsuka)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              고라: Setsugetsuka →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              아시노코 호수: Hanaori →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection} data-placement="hotel-compare" data-product-type="hotel">
          <h2 className={styles.sectionTitle}>같은 날짜로 Trip.com과 아고다에서 비교하기</h2>
          <p className={styles.bodyText}>
            날짜를 입력하고 하코네 숙소 목록을 연 다음, 객실 타입 설명에 노천탕(open-air bath)이나 개인 온천(private onsen)이 적혀 있는지 확인하세요. 요금은 각 사이트의 요금이며 날짜에 따라 달라집니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <a href={TRIPCOM} target="_blank" rel={pRel} data-partner="tripcom" className={styles.verdictBtn}>
              Trip.com에서 하코네 료칸 비교 →
            </a>
            <a href={AGODA} target="_blank" rel={pRel} data-partner="agoda" className={styles.verdictBtn}>
              아고다에서 하코네 호텔 비교 →
            </a>
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>역에서 가까운 료칸</span>
          <h2 className={styles.sectionTitle}>역에서 걸어서 갈 수 있는 하코네 료칸은 어디인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            15곳 중 7곳입니다. 신주쿠발 로망스카가 도착하는 하코네유모토역에서 Yoshiike는 걸어서 7분, Tsuki no Yado Sara는 10분입니다. 더 위쪽에서는 Setsugetsuka가 고라역에서 1분, Tensui Saryo가 2~3분, Suiun이 5분, Hakone Ginyu가 미야노시타역에서 3분, Hanaori가 로프웨이 도겐다이역에서 약 3분입니다. 15곳 중 성인 전용(adults only)이라고 밝힌 곳은 없고, 중학생 이상만 받는 Suiun(★)이 가장 가깝습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["료칸", "역", "도보", "객실 노천탕", "어린이", "2인 1박(2027년 2월 3일)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td colSpan={5} style={cellStyle}>
                      <strong>로망스카에서 내려 바로:</strong> Sara, 10분, 모든 객실에 노천탕.{" "}
                      <strong>가장 가까운 곳:</strong> Setsugetsuka, 고라역에서 1분, 석식 포함 ¥47,000.{" "}
                      <strong>어른 위주:</strong> Suiun, 고라역에서 5분, 모든 객실 노천탕이 온천수.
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
            최종 확인: {R01_CHECKED}. 도보 시간은 각 료칸 교통 안내 페이지(yoshiike.org/access/, Sara·Setsugetsuka·Suiun은 dormy-hotels.com, tensui-saryo.com/access/, hakoneginyu.co.jp/en/)와 Hanaori 플랜 페이지, 나이 규정은 yoshiike.org/faq/, hakoneginyu.co.jp/reservation.html, tensui-saryo.com/category03/, dormy-hotels.com의 Suiun 페이지 기준입니다. 요금은 2027년 2월 3일(수) 각 료칸 공식 예약 페이지의 성인 2인, 세금 포함 요금입니다(dormy-hotels.com은 1인 요금이라 2배로 계산). Hakone Ginyu는 요금표 기준입니다. Gora Kadan은 도보 시간을 안내하지 않으며, 고라역에서 전화하면 데리러 옵니다. Hotel Indigo의 체크인 최소 연령 18세는 예약 규정이며 성인 전용 정책은 아닙니다.
          </p>

          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            2인 ¥50,000 미만인 하코네 개인 온천 료칸은?
          </h3>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            2월 평일 기준 3곳입니다. 석식·조식 포함 아시노코 호수의 Hanaori(¥41,360)와 고라의 Setsugetsuka(¥47,000), 조식 포함 하코네유모토의 Tsuki no Yado Sara(¥48,400)입니다. Setsugetsuka와 Sara의 객실 노천탕은 온천수가 아닌 데운 물이며, Hanaori는 &quot;노천탕 포함&quot;으로 판매하는 객실 타입에만 노천탕이 있으니 그 타입으로 예약하세요.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["료칸", "위치", "객실·플랜", "2인, 2027년 2월 3일(수)"].map((h) => (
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
            최종 확인: {R01_CHECKED}. go-ohr.reservation.jp(Hanaori, 비회원 합계)와 dormy-hotels.com/reserve/search-plan(Setsugetsuka, Sara), 성인 2인, 세금 포함(dormy-hotels.com은 입탕세 별도). 확인 시점에 Hanaori는 1월 20일(수)에 판매 중인 플랜이 없었습니다.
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
          <span className={styles.sectionLabel}>료칸 비교</span>
          <h2 className={styles.sectionTitle}>객실 노천탕이 있는 하코네 료칸은 어디인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            15곳 중 9곳은 모든 객실에 노천탕이 있습니다: Tsuki no Yado Sara, Hakone Ginyu, Kyuan, Ten-yu, Karaku, Setsugetsuka, Suiun, KAI Sengokuhara, Susukinohara Ichinoyu. Yoshiike, Mikawaya, Gora Kadan, Hanaori, Tensui Saryo는 일부 객실 타입에만 노천탕이 있으므로 료칸뿐 아니라 객실 유형까지 확인하세요. Hotel Indigo는 객실 온천탕이 있다고 안내하지만 어느 객실이 노천인지는 밝히지 않습니다. Sara와 Setsugetsuka의 객실 노천탕은 온천수가 아닌 데운 물을 사용하며, 온천은 대욕장과 전세탕에서 이용합니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["료칸", "지역", "개인 온천", "객실 노천탕", "예약제 전세탕", "석식", "가는 방법", "예약"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>지역·예산별 추천</td>
                    <td colSpan={7} style={cellStyle}>
                      <strong>모든 객실에 노천탕:</strong> 하코네유모토(Sara), 미야노시타(Hakone Ginyu), 니노타이라(Kyuan, Ten-yu) 또는 고라(Karaku, Setsugetsuka, Suiun). <strong>더 조용한 곳:</strong> 센고쿠하라(KAI Sengokuhara, Susukinohara Ichinoyu).{" "}
                      <strong>호숫가:</strong> Hanaori. <strong>가장 가기 쉬운 곳:</strong> 하코네유모토역에서 7분인 Yoshiike. <strong>비용을 줄이려면:</strong> 일반 객실을 예약하고 전세탕을 이용하세요. Mikawaya는 무료, Hanaori는 40분 ¥3,000입니다.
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
            최종 확인: Sara, Setsugetsuka, Suiun, Tensui Saryo, Hotel Indigo는 {NEW_CHECKED}, 나머지는 {CHECKED}. 공식 사이트: <SourceList items={officialSources} /> Yoshiike, Mikawaya, Kyuan, Gora Kadan은 {FIRST_READ}에 처음 전체를 확인했습니다. Kyuan의 객실 페이지는 노천탕 2실과 반노천탕 8실로 나눠 안내합니다. Yoshiike는 2026년 12월 7~10일 휴관합니다. Hanaori의 전세탕 이용 시간은 15:00~22:00과 7:00~9:30입니다. Tensui Saryo 별관은 초등학생 이하 어린이가 숙박할 수 없고, Suiun은 중학생 이상만 숙박할 수 있습니다.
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
              하코네 호텔 전체 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>클룩의 숙소 2곳 더.</strong>{" "}
            <KlookLink href={k(hakoneYuyuListing)} target="_blank" rel={KLOOK_REL}>YuYu Hakone</KlookLink>와{" "}
            <KlookLink href={k(hakoneChisujiListing)} target="_blank" rel={KLOOK_REL}>Chisuji Ryokan</KlookLink>은 이 가이드에서 공식 사이트를 확인하지 못해 표에 넣지 않았습니다. 어떤 욕탕이 포함되는지 클룩의 객실 타입 설명을 확인하세요.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>욕탕 종류</span>
          <h2 className={styles.sectionTitle}>객실 노천탕과 전세탕(가시키리)은 무엇이 다른가요?</h2>
          <p className={styles.bodyText}>
            객실 노천탕은 객실에 딸려 있어 숙박하는 동안 언제든 단독으로 이용할 수 있고, 전세탕(가시키리)은 객실과 별도로 마련된 욕탕을 정해진 시간(40~60분) 동안 문을 잠그고 단독으로 이용하는 방식이며 보통 투숙객 전용입니다. 15곳 중 9곳은 모든 객실에 노천탕이 있고, 9곳은 전세탕, 가족탕 또는 예약제 스파를 운영합니다. 숙박 없이 개인 온천을 이용하려면 Hakone Yuryo입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["종류", "내용", "비용", "이용할 수 있는 곳(이 가이드 기준)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>추천</td>
                    <td colSpan={3} style={cellStyle}>
                      <strong>커플, 가족, 문신이 있는 경우:</strong> 객실 노천탕(Hanaori 2인 ¥45,780부터).{" "}
                      <strong>개인 온천은 한 번이면 충분한 경우:</strong> 일반 객실 + 전세탕.{" "}
                      <strong>당일치기:</strong> Hakone Yuryo, 평일 120분 ¥10,400.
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
            최종 확인: Hakone Yuryo는 {R03_CHECKED}(
            <a href={YURYO_PRIVATE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/spa/private/</a>,{" "}
            <a href={YURYO_PRICE_URL} target="_blank" rel="noopener noreferrer">hakoneyuryo.jp/price/</a>). 료칸은 위 표와 같이 {OWN}과 {NEW_OWN}에 위에 적은 각 료칸 공식 사이트에서 확인했습니다.
          </p>
          <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.5rem" }}>
            숙박하지 않고 하코네에서 개인 온천을 이용할 수 있나요?
          </h3>
          <p className={styles.bodyText}>
            네. 하코네유모토역에서 무료 셔틀버스로 3분 거리인 당일 온천 Hakone Yuryo(箱根湯寮, 숙박 객실 없음)에서 이용할 수 있습니다. 가덴관(Kaden)에 휴게실과 개인 노천탕이 딸린 객실이 19실 있습니다. 2인까지 이용하는 7실은 평일 ¥10,400, 주말·공휴일 ¥11,400, 4인까지 이용하는 8실은 ¥12,400 / ¥13,400, 더 큰 4실은 ¥14,400 / ¥15,400이며, 모두 객실 1실당 120분 이용 요금이고 수건이 포함됩니다. 연장은 30분 단위입니다. 2026년 12월 26일부터 2027년 1월 3일까지는 매일 주말 요금이 적용됩니다. 1개월 전부터 전날 15:00까지 온라인으로 예약하고, 마지막 입장은 평일 18:00, 주말 19:00입니다. 위 료칸들의 전세탕은 투숙객 전용입니다.
          </p>
          <p className={styles.bodyText}>
            개인 온천이 있는 객실은 객실 테라스나 발코니에 노천탕이 있어 숙박하는 동안 언제든 단독으로 이용할 수 있습니다. 전세탕(가시키리, 예약제 개인 욕탕)은 객실과 별도로 마련된 욕탕을 정해진 시간 동안 문을 잠그고 단독으로 이용하는 방식입니다. Hanaori는 40분 ¥3,000, Kyuan은 40분이고, Mikawaya는 약 60분 무료이며 예약이 아닌 선착순입니다. 반노천은 지붕이 있고 한쪽이 바깥으로 트인 욕탕입니다. Yoshiike의 예약제 전세탕 2곳은 실내이고, Karaku와 Setsugetsuka는 각각 3곳, Sara는 2곳입니다. Hakone Ginyu는 21:00~23:00에 스파 건물 전체를 예약할 수 있습니다.
          </p>
          <p className={styles.bodyText}>
            문신이 있거나, 커플·가족 여행이거나, 밤늦게와 새벽에 다시 온천을 즐기고 싶다면 객실 노천탕을 고르세요. 개인 온천을 한 번만 이용해도 된다면 전세탕을 고르면 노천탕이 딸린 객실 요금을 내지 않아도 됩니다. 하코네의 산 풍경 대신 창밖으로 후지산을 보고 싶다면{" "}
            <Link href="/guides/attractions/kawaguchiko-ryokan-mt-fuji-view" hrefLang="en" style={linkStyle}>후지산이 보이는 가와구치코 개인 온천 료칸(영어)</Link>
            에서 가와구치코 호수의 료칸 6곳을 같은 방식으로 비교했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneKowakienMikawaya)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Mikawaya 객실 보기 →
            </KlookLink>
            <KlookLink href={k(hakoneAshinokoHanaori)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Hanaori 객실 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>하코네 개인 온천 료칸 요금은 얼마인가요?</h2>
          <p className={styles.bodyText}>
            공식 사이트에 요금을 게재한 8곳의 개인 노천탕이 있는 가장 저렴한 객실 기준으로 2인 석식·조식 포함 1박 ¥45,780~¥137,500입니다. 모두 성인 2명 1실, 세금 포함, 2026년 12월 16일(수) 요금이며 {PRICE_OWN}과 {NEW_OWN}에 확인했습니다.
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Hanaori(아시노코 호수):</strong> 노천탕이 있는 캐주얼 트윈, 뷔페 포함 ¥45,780. 같은 객실 타입의 노천탕 없는 객실은 ¥43,060이었습니다.</li>
            <li><strong>Tsuki no Yado Sara(하코네유모토):</strong> 조식 포함 ¥50,200 또는 객실만 ¥45,200. 이날은 석식 플랜이 판매되지 않았습니다. 모든 객실에 노천탕이 있습니다.</li>
            <li><strong>Setsugetsuka(고라):</strong> 장어·와규 스키야키 석식 플랜(조식 포함) ¥66,200, 조식만 ¥50,600. 이날은 스탠더드 석식 플랜이 판매되지 않았습니다.</li>
            <li><strong>Suiun(고라):</strong> 스탠더드 플랜 석식·조식 포함 ¥87,000, 조식만 ¥79,600, 객실만 ¥70,000.</li>
            <li><strong>Mikawaya(고와쿠다니):</strong> 노천탕이 있는 리뉴얼 객실, 겨울 조기 예약 플랜 석식·조식 포함 ¥73,920. 노천탕 없는 별관 객실은 ¥42,240이었습니다.</li>
            <li><strong>Hakone Ginyu(미야노시타):</strong> 2인 1실 기준 1인당 ¥42,500~¥66,700, 즉 2인 ¥85,000~¥133,400이며 시즌과 층에 따라 다르고 가이세키 석식, 조식, 서비스료, 세금이 포함됩니다. 12월 31일~1월 3일은 C 요금에 ¥14,300이 추가됩니다.</li>
            <li><strong>Kyuan(니노타이라):</strong> 본관 객실 평일 기본 요금 1인 ¥45,000~¥53,000, 2인 ¥90,000~¥106,000.</li>
            <li><strong>Ten-yu(니노타이라):</strong> 12월 16일 뷔페 석식·조식 포함 ¥92,400, 조식만 ¥77,000.</li>
            <li><strong>Karaku(고라):</strong> 12월 16일 동관 디럭스 객실, 무쓰키 석식·조식 포함 ¥137,500.</li>
          </ul>
          <p className={styles.bodyText}>
            Yoshiike, Gora Kadan, Tensui Saryo, KAI Sengokuhara, Susukinohara Ichinoyu, Hotel Indigo는 예약 캘린더에서만 요금을 표시하므로 클룩에서 날짜별 요금을 확인하세요. 요금은 날짜에 따라 달라집니다. Hakone Ginyu의 자체 요금표는 시즌이 5개이고, 클룩의 하코네 숙소에는 1인 1박 ¥150의 입탕세가 추가됩니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              원하는 날짜의 요금 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>문신</span>
          <h2 className={styles.sectionTitle}>개인 온천은 문신이 있어도 되나요?</h2>
          <p className={styles.bodyText}>
            객실 노천탕이라면 가능합니다. 단독으로 이용하는 욕탕이라는 점이 객실 노천탕을 예약하는 가장 큰 이유입니다. 일본정부관광국(JNTO)은 많은 온천이 공용 욕탕에서 문신이 있는 손님을 거절한다고 안내하므로, 대욕장을 이용하기 전에 료칸의 규정을 확인하세요. 규정을 밝힌 료칸은 4곳입니다.
          </p>
          <ul className={styles.bodyText}>
            <li><strong>Yoshiike:</strong> 대욕장에서는 원칙적으로 문신이 있으면 이용할 수 없지만, 10 × 14cm 타투 커버 스티커 2장으로 가릴 수 있는 문신은 허용합니다. 타투 커버 스티커는 프런트에서 판매합니다.</li>
            <li><strong>Mikawaya:</strong> 대욕장은 이용할 수 없습니다. 객실 노천탕이나 가족탕을 이용하세요.</li>
            <li><strong>Gora Kadan:</strong> A4 크기 정도까지의 작은 패션 문신은 허용합니다. 그보다 크면 전세탕을 이용하세요.</li>
            <li><strong>Kyuan:</strong> 대욕장이 없고 FAQ에 문신 규정이 없습니다. 공용 예약제 전세탕을 이용할 예정이라면 문의하세요.</li>
          </ul>
          <p className={styles.bodyText}>
            각 료칸 사이트에서 {FIRST_READ}에 확인했습니다. 모든 객실에 노천탕이 있는 9곳이라면 객실 노천탕으로 이 문제를 피할 수 있습니다. Hotel Indigo의 온천 스파는 남녀가 수영복을 입고 함께 이용합니다({NEW_OWN} 확인).
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>프리패스</span>
          <h2 className={styles.sectionTitle}>로망스카와 하코네 프리패스로 료칸까지 시간과 요금은?</h2>
          <p className={styles.bodyText}>
            신주쿠에서 하코네유모토까지 약 80분이며, 오다큐가 직접 든 예시로 성인 왕복 ¥9,500입니다. 신주쿠 출발 2일권 하코네 프리패스(¥7,100)에 편도 로망스카 특급권(¥1,200)을 왕복으로 더한 금액입니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["신주쿠에서", "소요 시간", "성인(어린이)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["로망스카로 하코네유모토까지", "약 80분", "특급권 ¥1,200(¥600), 패스나 운임에 추가"],
                    ["신주쿠 출발 하코네 프리패스", "2일 / 3일", "¥7,100(¥1,600) / ¥7,500(¥1,850)"],
                    ["하코네유모토→고라, 하코네 등산전차", "40~45분", "프리패스에 포함"],
                    ["로망스카 왕복 이용 시 합계", "", "¥9,500(2일권 + ¥1,200 × 2)"],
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
            최종 확인: {R01_CHECKED}, 오다큐(
            <a href={ODAKYU_ROMANCECAR_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/romancecar/</a>,{" "}
            <a href={ODAKYU_FREEPASS_URL} target="_blank" rel="noopener noreferrer">odakyu-global.com/passes/hakone-freepass/</a>
            ). EMot 온라인 티켓으로 사면 로망스카 특급권이 ¥50 저렴합니다. 고라까지 시간은 지역 표와 같은 하코네 내비 기준입니다.
          </p>
          <p className={styles.bodyText}>
            프리패스로 료칸을 예약할 수는 없습니다. 교통 패스이며 객실은 별도로 예약합니다. 프리패스로 대부분의 료칸까지 가는 교통수단을 이용할 수 있습니다. 하코네유모토, 미야노시타, 고라까지 하코네 등산전차, Hanaori가 있는 도겐다이까지 케이블카와 로프웨이, 센고쿠하라까지 하코네 등산버스입니다. 이즈하코네 버스는 포함되지 않으며, 고라와 오다와라에서 출발하는 료칸 셔틀버스는 원래 무료입니다. 가격, 이용 범위, 로망스카 추가 요금은{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass" style={linkStyle}>하코네 프리패스 가격</Link> 가이드에 정리했습니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={FREEPASS_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 하코네 프리패스 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>예약 시기</span>
          <h2 className={styles.sectionTitle}>2027년 1~2월은 얼마나 미리 예약해야 하나요?</h2>
          <p className={styles.bodyText}>
            12월 31일~1월 3일 또는 2월 6일 주말에 묵는다면 지금 예약하세요. 12월 19일 각 료칸 공식 예약 페이지에서 Karaku는 12월 31일 매진, 1월 2일은 Mikawaya 매진, Ten-yu는 2박 패키지만 남았고, Hanaori는 2월 6일(토) 노천탕이 딸린 객실이 매진이었습니다. 2월 6일은 2027년 음력 설날입니다(홍콩은 2월 6~9일 공휴일). 1월 중순과 2월 평일은 아직 12월 평일과 비슷한 요금으로 예약할 수 있었습니다.
          </p>
          <div className={styles.tableWrap}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    {["숙박일(2인, 석식·조식 포함)", "Hanaori(아시노코 호수)", "Karaku(고라)", "Ten-yu(니노타이라)", "Mikawaya(고와쿠다니)"].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>결론</td>
                    <td colSpan={4} style={cellStyle}>
                      <strong>12월 31일~1월 3일과 2월 6일:</strong> 지금 예약하세요. 이미 만실인 료칸이 있고, 연말연시 요금은 12월 평일의 최대 2.6배입니다. <strong>1~2월 평일:</strong>{" "}
                      12월 평일과 비슷한 요금으로 예약할 수 있고, Ten-yu는 30일 전 예약 시 5% 할인됩니다.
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
            최종 확인: {R03_CHECKED}. 각 료칸 공식 예약 페이지의 개인 노천탕이 있는 가장 저렴한 객실, 성인 2명, 세금 포함, 비회원 요금입니다. Hanaori와 Karaku는 go-ohr.reservation.jp, Ten-yu(fkg026)와 Mikawaya(fkg027)는 go-fujita-kanko.reservation.jp에서 확인했습니다(첫 번째 표 아래 링크). &quot;판매 중인 플랜 없음&quot;은 그날 판매 중인 플랜이 없다는 뜻이며 이유는 표시되지 않았습니다. 2027년 음력 설:{" "}
            <a href={HK_HOLIDAYS_URL} target="_blank" rel="noopener noreferrer">gov.hk/en/about/abouthk/holiday/2027.htm</a>. 예약 상황은 시시각각 바뀌며, 이 표는 확인 시점의 기록이지 예측이 아닙니다.
          </p>
          <p className={styles.bodyText}>
            공식 정보 두 가지가 더 있습니다. Hakone Ginyu는 12월 31일~1월 3일에 C 요금에 1인 ¥14,300을 더하고, Hakone Yuryo의 개인 노천탕은 12월 26일~1월 3일에 매일 주말 요금입니다. 객실 노천탕이 있는 객실이 일부뿐인 료칸도 있습니다. Mikawaya는 25실 중 10실이고, Kyuan은 전체 10실, KAI Sengokuhara는 16실뿐입니다. Gora Kadan은 매월 1일 12:30(일본 시간)에 6개월 뒤 한 달 치 예약을 엽니다.
          </p>
          <p className={styles.bodyText}>
            예약하는 곳에 따라 취소 규정이 다르므로 결제 전에 확인하세요. Gora Kadan은 직접 예약하면 8일 전까지 취소 수수료가 없지만, 여행사 예약은 31일 전부터 70%, 14일 전부터 100%입니다. 클룩에서는 결제 전에 객실에 표시된 취소 규정을 확인하세요. 클룩의 하코네 숙소에는 1인 1박 ¥150의 입탕세도 표시됩니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={k(hakoneRyokanKyuan)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Kyuan 날짜별 요금 확인 →
            </KlookLink>
            <KlookLink href={k(hakoneSusukinoharaIchinoyu)} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              Susukinohara Ichinoyu 보기 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>가족 여행</span>
          <h2 className={styles.sectionTitle}>아이와 함께 하코네 료칸에 묵을 수 있나요?</h2>
          <p className={styles.bodyText}>
            대부분 가능하며, 객실 노천탕이 있으면 가족이 함께 온천을 즐길 수 있습니다. Gora Kadan은 나이 제한이 없고 아기 침대, 전기 포트 등 유아용품을 빌려줍니다. Mikawaya는 어린이 메뉴가 있지만 유아용품은 없습니다. Yoshiike는 예약할 때 아이의 나이를 묻고, 어린이 식사는 성인 메뉴에 맞춥니다. Kyuan은 아이도 환영하지만 엘리베이터가 없습니다. Susukinohara Ichinoyu는 어린이 식사가 있고, KAI Sengokuhara는 6세까지 침대를 함께 쓸 수 있습니다. 새로 추가한 2곳은 어린이 숙박에 제한이 있습니다. Suiun은 중학생 이상만 숙박할 수 있고, Tensui Saryo 별관은 초등학생 이하 어린이가 숙박할 수 없습니다. {FIRST_READ}, {OWN}, {NEW_OWN}에 확인했습니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>시간</span>
          <h2 className={styles.sectionTitle}>하코네 료칸 체크인은 몇 시인가요?</h2>
          <p className={styles.bodyText}>
            체크인 시간은 Yoshiike와 Hakone Ginyu가 14:00, KAI Sengokuhara가 14:30, Mikawaya·Kyuan·Gora Kadan·Sara·Setsugetsuka·Hotel Indigo가 15:00입니다. 체크아웃 시간은 Yoshiike와 Mikawaya가 10:00, Hakone Ginyu·KAI Sengokuhara·Kyuan·Gora Kadan·Sara·Setsugetsuka·Hotel Indigo가 11:00입니다. 석식 시간에 맞춰 도착하세요. Yoshiike의 석식 포함 마지막 체크인은 17:00, Kyuan의 체크인 마감은 18:00, Gora Kadan의 석식 시작은 늦어도 19:00입니다.
          </p>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>1박 또는 당일치기</span>
          <h2 className={styles.sectionTitle}>하코네는 1박이 좋을까, 당일치기가 좋을까?</h2>
          <p className={styles.bodyText}>
            온천이 목적이라면 1박하세요. 1박하면 석식과 조식을 포함해 료칸에서 19~20시간을 보낼 수 있지만, 당일치기는 보통 대중탕에 들렀다가 열차로 돌아오는 일정입니다. 교통편도 간단해집니다.{" "}
            <Link href="/ko/guides/attractions/hakone-free-pass" style={linkStyle}>하코네 프리패스</Link>는 1일권이 없고, 신주쿠 출발 2일권은 ¥7,100에 로망스카 추가 요금 ¥1,200이 별도입니다({PASS_DATE} 확인). 당일치기는{" "}
            <Link href="/guides/attractions/hakone-day-trip-from-tokyo" hrefLang="en" style={linkStyle}>하코네 당일치기 가이드(영어)</Link>, 1박 전후의 시간대별 일정은{" "}
            <Link href="/guides/attractions/hakone-2-day-itinerary" hrefLang="en" style={linkStyle}>하코네 1박 2일 일정(영어)</Link>을 참고하세요. 더 긴 여행의 한 곳으로 하코네에 들른다면{" "}
            <Link href="/guides/attractions/tokyo-7-day-itinerary" hrefLang="en" style={linkStyle}>도쿄 7일 일정(영어)</Link>은 하코네 1박을 도쿄 근교 여행으로 넣었고,{" "}
            <Link href="/ko/guides/attractions/japan-winter-itinerary" style={linkStyle}>일본 겨울 여행 일정</Link>은 눈 구경 일정과 함께 묶었습니다. 간사이에서는 고베 근처 아리마 온천에 오후에 개인 온천을 이용할 수 있는 료칸 당일치기 플랜이 있습니다.{" "}
            <Link href="/guides/attractions/arima-onsen-day-trip" hrefLang="en" style={linkStyle}>아리마 온천 당일치기(영어)</Link> 가이드를 참고하세요.
          </p>
        </section>

        <KlookTripPrep
          label="함께 예약하기"
          heading="하코네 1박과 함께 무엇을 예약해야 할까?"
          intro="객실을 정했다면 나머지 여행 준비는 아래에서 할 수 있습니다. 상품 페이지를 열어 원하는 날짜의 요금을 확인하세요."
          items={prepItems}
          locale={LOCALE}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도쿄에 묵는다면? <Link href="/guides/attractions/spa-laqua-tokyo-tickets" hrefLang="en" style={linkStyle}>스파 라쿠아(Spa LaQua, 영어)</Link>(¥3,500부터)와 <Link href="/guides/attractions/manyo-club-toyosu-tickets" hrefLang="en" style={linkStyle}>만요 클럽 도요스(Manyo Club Toyosu, 영어)</Link>(¥3,850)는 도심의 온천 시설이며, 두 곳 모두 문신을 가리지 않으면 입장할 수 없습니다.
          </p>
        </section>

        <EsimCtaBottom />

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="클룩의 하코네 료칸"
          intro="표에 있는 료칸 중 클룩에서 예약할 수 있는 14곳입니다. 숙소를 열어 원하는 날짜의 현재 요금과 객실 타입을 확인하세요."
          tours={tourPicks}
          locale={LOCALE}
        />

        <Related
          items={[
            { href: "/ko/guides/attractions/hakone-free-pass", title: "하코네 프리패스(하코네패스) 2026: 가격·구매·예약" },
            { href: "/guides/attractions/kawaguchiko-ryokan-mt-fuji-view", title: "후지산이 보이는 가와구치코 료칸 2026: 6곳, ¥28,600부터(영어)" },
            { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "도쿄에서 하코네 당일치기 2026: 시간대별 일정, 비용, 투어(영어)" },
            { href: "/guides/attractions/hakone-2-day-itinerary", title: "하코네 1박 2일 일정 2026: 일주 코스, 료칸 1박, 미술관(영어)" },
            { href: "/guides/attractions/tokyo-7-day-itinerary", title: "도쿄 7일 일정 2026: 근교 여행, 패스, 예약(영어)" },
            { href: "/guides/attractions/where-to-stay-in-tokyo", title: "도쿄 숙소 위치 2026: 노선·공항별 지역 비교(영어)" },
            { href: "/guides/attractions/japan-10-day-itinerary", title: "일본 10일 일정 2026: 도쿄, 교토, 오사카 일자별(영어)" },
            { href: "/ko/guides/attractions/japan-winter-itinerary", title: "일본 겨울 여행 일정 2026~27: 7일·10일 눈·온천 코스" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>료칸뿐 아니라 객실 유형까지 확인하세요</h2>
            <p className={styles.ctaBannerDesc}>
              15곳 중 5곳은 일부 객실에만 개인 노천탕이 있습니다. 먼저 객실 타입과 날짜를 확인하세요.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", justifyContent: "center" }}>
              <KlookLink href={k(hakoneGinyu)} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                Hakone Ginyu 보기 →
              </KlookLink>
              <KlookLink href={HOTELS_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
                하코네 호텔 전체 →
              </KlookLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
