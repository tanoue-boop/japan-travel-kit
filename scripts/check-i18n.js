/**
 * Post-build check for the translated editions — 繁體中文, 简体中文, 한국어 and ไทย.
 *
 *   npm run build && node scripts/check-i18n.js
 *
 * Reads the generated HTML in .next/server/pages and asserts, for every group in
 * lib/i18n.ts's PAGE_GROUPS — the four language entry pages plus the translated guide
 * set — and every language that group exists in, the four things that are easy to get
 * wrong and invisible until a crawler tells you months later:
 *
 *   1. every side of a group carries the complete, reciprocal hreflang set — a
 *      one-sided set is ignored. The set is per group, not global: the five pages
 *      that are Chinese-only must not claim ko-KR or th-TH;
 *   2. the translated <title> contains the search term that edition targets, in its
 *      own language — 澀谷SKY 門票 on /zh-tw, 涩谷SKY 门票 on /zh-cn,
 *      시부야 스카이 예약 on /ko, ตั๋ว Shibuya Sky on /th;
 *   3. <html lang> and the canonical point at the page itself;
 *   4. every Klook link on a translated page sells a www.klook.com product in that
 *      edition's own locale path (/zh-TW/, /zh-CN/, /ko/ or /th/) with aid=119070,
 *      and carries rel="sponsored noopener". The product is read out of the
 *      redirect's `k_site`, which is where it lives now that each link carries the
 *      page's own `aff_adid`. The locale check is the point: a zh-CN
 *      page linking a /zh-TW/ product would hand a Singaporean reader a Traditional
 *      checkout priced in TWD, and a /ko/ page linking /en-US/ would hand a Korean
 *      reader an English one priced in USD.
 *
 *   5. (warn-only) every translated article has the same <h2> count as its English
 *      page, KlookTourPicks/KlookTripPrep wherever the English page has them, and at
 *      least 80% of its Klook links — see the section near the end.
 *
 * Note on hreflang casing: React 18 serialises the `hrefLang` prop verbatim, and
 * HTML attribute names are case-insensitive, so `hrefLang="en"` in the markup is
 * `hreflang="en"` to every parser. The match below is case-insensitive for that
 * reason rather than out of laziness.
 */
require("./require-ts");

const fs = require("fs");
const path = require("path");
const {
  PAGE_GROUPS,
  TRANSLATED_LOCALES,
  HTML_LANG,
  absoluteUrl,
  hreflangAlternates,
  routeOf,
} = require("../lib/i18n.ts");

const BUILD = path.join(__dirname, "..", ".next", "server", "pages");

/**
 * The search term each translated title has to contain, verbatim, per edition.
 * Keyed by the English route so every language's term for a page sits on one line
 * and none can be quietly dropped when a page is added to an edition.
 *
 * Each term was checked against live results in that language before it was written
 * into the title — see the 2026-10-21 task record for the Korean and Thai searches.
 * A locale listed here but absent from the group is not checked; a locale present in
 * the group but missing here is a failure, so adding a page to an edition without
 * deciding what it ranks for cannot pass silently.
 */
const SEARCH_TERMS = {
  // The four language entry pages, added 2026-10-21. Keyed by "/" because the English
  // side of that group is the home page.
  "/": {
    "zh-tw": "日本旅遊實用指南",
    // 2026-11-22 (C01): zh-cn top title now leads with 「日本旅行指南 2026」.
    "zh-cn": "日本旅行指南",
    ko: "일본 여행 준비 가이드",
    th: "ไกด์เที่ยวญี่ปุ่น",
  },
  "/guides/attractions": { "zh-tw": "日本景點門票", "zh-cn": "日本景点门票" },
  "/guides/attractions/shibuya-sky-tickets": {
    // 2026-12-01 (R08): the zh-tw title now reads "澀谷 SKY 門票 2026｜價格・預約時間・夕陽時段".
    "zh-tw": "澀谷 SKY 門票",
    // 2026-11-16 (C01): the zh-cn title now writes the term as typed, "涩谷SKY门票" (no space).
    "zh-cn": "涩谷SKY门票",
    // 2026-11-13 (R02): "시부야 스카이 티켓" is the top Korean query (130 impressions in
    // GSC 10/14~11/10, ahead of 시부야 스카이 예약 at 91); the title now leads with it.
    // 2026-11-20 (R03): GSC 10/22~11/18 — 시부야 스카이 예약 153 + 시부야스카이 예약 134 against
    // 시부야 스카이 티켓 211, so the title now leads with "시부야 스카이 예약" (티켓 가격 follows).
    ko: "시부야 스카이 예약",
    th: "ตั๋ว Shibuya Sky",
  },
  "/guides/attractions/teamlab-borderless-tickets": {
    "zh-tw": "teamLab 無界 門票",
    // 2026-12-02 (C01): Simplified title retargeted to "teamLab 无界美术馆门票".
    "zh-cn": "teamLab 无界美术馆门票",
    ko: "팀랩 보더리스",
    th: "teamLab Borderless",
  },
  // Added 2026-11-01 with the Skytree and Dotonbori editions. The Korean and Thai
  // terms are the transliterations those readers actually search — 도쿄 스카이트리
  // rather than Tokyo Skytree, ล่องเรือโดทงโบริ rather than Dotonbori cruise —
  // while Thai keeps the Latin "Tokyo Skytree", which is what Thai results show.
  "/guides/attractions/tokyo-skytree-tickets": {
    "zh-tw": "東京晴空塔門票",
    "zh-cn": "东京晴空塔门票",
    ko: "도쿄 스카이트리 티켓",
    th: "ตั๋ว Tokyo Skytree",
  },
  "/guides/attractions/dotonbori-river-cruise": {
    "zh-tw": "道頓堀遊船",
    "zh-cn": "道顿堀游船",
    ko: "도톤보리 리버크루즈",
    th: "ล่องเรือโดทงโบริ",
  },
  "/guides/attractions/teamlab-planets-tickets": {
    "zh-tw": "teamLab Planets 門票",
    "zh-cn": "teamLab Planets 门票",
    ko: "팀랩 플래닛 예약",
    th: "ตั๋ว teamLab Planets",
  },
  // From 2026-11-06 the comparison page, so it must not chase the Planets ticket terms.
  "/guides/attractions/teamlab-tokyo-tickets": {
    // 2026-12-03 (R05): Traditional title led by "東京 teamLab 門票", still the comparison page.
    "zh-tw": "東京teamLab門票",
    // 2026-11-16 (C01): "东京teamLab门票 2026：Planets与无界价格比较" — still the comparison page
    // (Planets-only ticket terms go to /zh-cn/…/teamlab-planets-tickets via an in-body link).
    // 2026-11-23 (C01): "teamLab 东京门票 2026：Planets vs 麻布台价格" — the same comparison, the two
    // museums named head to head.
    "zh-cn": "Planets vs 麻布台",
    ko: "팀랩 플래닛 보더리스 비교",
    th: "teamLab Planets หรือ Borderless",
  },
  "/guides/attractions/tokyo-disney-tickets": {
    "zh-tw": "東京迪士尼門票",
    "zh-cn": "东京迪士尼门票",
    ko: "디즈니랜드·디즈니씨 티켓",
    th: "ตั๋วดิสนีย์แลนด์",
  },
  // 14 Nov 2026 (R01): retargeted from "tickets" to the Express Pass query itself.
  "/guides/attractions/usj-tickets-express-pass": {
    // 30 Nov 2026 (R03): zh-tw readers search "環球影城 fast pass／快速通關" without 日本.
    "zh-tw": "環球影城快速通關",
    "zh-cn": "日本环球影城快速通关",
    // 5 Dec 2026 (R04): most landing queries spell it "유니버셜".
    ko: "유니버셜 스튜디오 재팬 익스프레스 패스",
    // 22 Nov 2026 (R07): Thai readers search "บัตร universal studio japan (มีกี่แบบ)" first.
    // 2 Dec 2026 (R03): the short form "บัตร usj" and "usj express pass" now lead the title.
    th: "บัตร USJ",
  },
  // 2026-12-14 (TR01): ko and th added with each market's phrase for the tour.
  "/guides/attractions/mt-fuji-day-tour-from-tokyo": {
    "zh-tw": "富士山一日遊",
    "zh-cn": "富士山一日游",
    ko: "후지산 투어",
    th: "ทัวร์ภูเขาไฟฟูจิ 1 วัน",
  },
  // ko / th added 2026-12-23 (jtk-20261223-TR03): 나리타 공항에서 도쿄 시내 가는 법 (keisei kr, livejapan ko,
  // gotokyo kr) and สนามบินนาริตะ ไป โตเกียว (fun-japan th, livejapan th, jal th), as searched on 22 Dec 2026.
  "/guides/transport/tokyo-airport-transfer": {
    "zh-tw": "成田機場到東京",
    "zh-cn": "成田机场到东京",
    ko: "나리타 공항에서 도쿄 시내 가는 법",
    th: "สนามบินนาริตะ ไป โตเกียว",
  },
  "/guides/esim/best-esim-japan": {
    "zh-tw": "日本 eSIM 推薦", // R04 (16 Nov 2026): GSC's top zh-tw query is "日本 esim 推薦"; spaced form since R01 (9 Dec 2026)
    "zh-cn": "日本eSIM推荐",
    ko: "일본 이심",
    th: "eSIM ญี่ปุ่น",
  },
  // zh-cn switched 2026-11-17 (C01) to the GSC query 东京必去景点 (pos 7.9, CTR 0% on 东京自由行 wording).
  "/guides/attractions/things-to-do-tokyo": { "zh-tw": "東京自由行", "zh-cn": "东京必去景点" },
  // Added 2026-11-06 with the winter set. Chinese readers write 札幌雪祭 in both scripts;
  // the other four differ only by script, or by the 一日游 / 行程 wording each side uses.
  "/guides/attractions/jigokudani-snow-monkey-tour": {
    "zh-tw": "地獄谷野猿公苑",
    "zh-cn": "地狱谷野猿公苑",
    ko: "지고쿠다니 원숭이 공원",
    th: "สวนลิงจิโกกุดานิ",
  },
  "/guides/attractions/sapporo-snow-festival-tours": {
    "zh-tw": "札幌雪祭",
    "zh-cn": "札幌雪祭",
    ko: "삿포로 눈축제",
    th: "เทศกาลหิมะซัปโปโร",
  },
  "/guides/attractions/niseko-ski-tours": {
    "zh-tw": "二世谷滑雪",
    "zh-cn": "二世谷滑雪",
    ko: "니세코 스키",
    th: "เล่นสกีนิเซโกะ",
  },
  "/guides/attractions/hokkaido-7-day-itinerary": {
    "zh-tw": "北海道7天行程",
    "zh-cn": "北海道7日游",
    ko: "홋카이도 7일 여행 코스", // GSC query, switched 2026-11-27 (C02; was 홋카이도 7일 일정 from 11-17 C01)
    th: "เที่ยวฮอกไกโด 7 วัน",
  },
  "/guides/attractions/japan-winter-itinerary": {
    "zh-tw": "日本冬季自由行", // GSC landing query, switched 2026-12-06 (C01; was 日本冬季行程)
    "zh-cn": "日本冬季行程",
    ko: "일본 겨울 여행",
    th: "เที่ยวญี่ปุ่นหน้าหนาว",
  },
  // Added 2026-11-24 (TR01): Hakone Navi's own name for the pass in each language; Thai results
  // write it in Latin script.
  "/guides/attractions/hakone-free-pass": {
    "zh-tw": "箱根周遊券",
    "zh-cn": "箱根周游券",
    ko: "하코네 프리패스",
    th: "Hakone Free Pass",
  },
  // Added 2026-12-20 (TR01): the private-onsen ryokan query as each market searches it — 하코네 개인 온천
  // 료칸 (Naver / Google Korea), 箱根 私人湯屋 溫泉旅館 (Taiwan / Hong Kong), 箱根 私汤 温泉旅馆
  // (Singapore / Malaysia) and เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว (Thailand).
  "/guides/attractions/hakone-ryokan-private-onsen": {
    "zh-tw": "箱根 私人湯屋 溫泉旅館",
    "zh-cn": "箱根 私汤 温泉旅馆",
    ko: "하코네 개인 온천 료칸",
    th: "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว",
  },
  // Added 2026-11-24 (TR02): the names local guides use for the Sagano Romantic Train.
  "/guides/attractions/sagano-romantic-train-tickets": {
    "zh-tw": "嵯峨野小火車",
    "zh-cn": "嵯峨野小火车",
    ko: "사가노 토롯코 열차",
    th: "รถไฟสายโรแมนติกซากาโนะ",
  },
  // Added 2026-11-24 (TR03): the terms local guides and Klook listings use for the street kart tour.
  "/guides/attractions/tokyo-go-kart": {
    "zh-tw": "東京卡丁車",
    "zh-cn": "东京卡丁车",
    ko: "도쿄 고카트",
    th: "โกคาร์ทโตเกียว",
  },
  // Added 2026-12-18 (jtk-20261218-01): Korean only; 오사카 고카트 is what the GSC queries type.
  "/guides/attractions/osaka-go-kart": {
    ko: "오사카 고카트",
  },
  // Added 2026-11-25 (TR01): the building's name in Korean, Taiwan / Hong Kong and Simplified
  // Chinese guides; Thai guides keep the English name.
  "/guides/attractions/umeda-sky-building-tickets": {
    "zh-tw": "梅田藍天大廈",
    "zh-cn": "梅田蓝天大厦",
    ko: "우메다 스카이 빌딩",
    // 2026-12-19 (C01): the Thai title leads with the landed words "umeda sky building ค่าเข้า".
    th: "Umeda Sky Building ค่าเข้า",
  },
  // Added 2026-11-25 (TR02): JR West's own name for the pass in Korean, Traditional and
  // Simplified Chinese; Thai results keep the English name.
  "/guides/attractions/kansai-area-pass": {
    "zh-tw": "關西地區鐵路周遊券",
    // 2026-12-05 (C01): zh-cn titles with the searched form "JR关西地区周游券"; the official
    // name 关西地区铁路周游券 moved to the H1 and description.
    "zh-cn": "JR关西地区周游券",
    ko: "JR 간사이 패스",
    th: "JR Kansai Area Pass",
  },
  // Added 2026-11-25 (TR03): the resort's name as Korean, Taiwan / Hong Kong and Simplified
  // Chinese results write it; Thai results keep the Latin name.
  "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo": {
    "zh-tw": "GALA湯澤",
    "zh-cn": "GALA汤泽",
    ko: "갈라유자와",
    th: "GALA Yuzawa",
  },
  // Added 2026-12-13 (TR02): the task's market terms — 도쿄 근교 스키장 당일치기 (Naver / Google Korea),
  // 東京出發滑雪一日遊 (Taiwan / Hong Kong), 东京出发玩雪一日游 (Singapore / Malaysia), ทัวร์เล่นหิมะ จากโตเกียว 1 วัน (Thailand).
  "/guides/attractions/tokyo-snow-day-trip": {
    "zh-tw": "東京出發滑雪一日遊",
    "zh-cn": "东京出发玩雪一日游",
    ko: "도쿄 근교 스키장 당일치기",
    th: "ทัวร์เล่นหิมะ จากโตเกียว 1 วัน",
  },
  // Added 2026-11-26 (TR01): the park's name as Korean, Taiwan / Hong Kong and Simplified
  // Chinese results write it; Thai results keep the Latin name.
  "/guides/attractions/tokyo-joypolis-tickets": {
    "zh-tw": "東京JOYPOLIS",
    "zh-cn": "东京JOYPOLIS",
    ko: "도쿄 조이폴리스",
    th: "Tokyo Joypolis",
  },
  // Added 2026-12-08 (2026-12-07 TR01): the park's name with "tickets" as Korean sellers
  // (MyRealTrip 산리오 퓨로랜드 입장권), Taiwan / Hong Kong (Rakuten Travel, TVBS 三麗鷗彩虹樂園
  // 門票) and Simplified Chinese results (Ctrip, LIVE JAPAN 三丽鸥彩虹乐园 门票) write it; Thai
  // sellers list the Latin name.
  "/guides/attractions/sanrio-puroland-tickets": {
    "zh-tw": "三麗鷗彩虹樂園門票",
    "zh-cn": "三丽鸥彩虹乐园门票",
    ko: "산리오 퓨로랜드 입장권",
    th: "ตั๋ว Sanrio Puroland",
  },
  // Added 2026-12-08 (2026-12-07 TR02): the airport-to-city trip as each market's guides write it —
  // 간사이 공항에서 오사카 가는 법 (gltjp.com/ko 20839, trvlogue.com/ko, kr.trip.com, tsunagujapan.com/ko),
  // 關西機場到大阪市區 (livejapan.com/zh-tw a2000334 "關空 KIX 到大阪市區", trvlogue.com/zh-Hant),
  // 关西机场到大阪市区 (bring-you.info/zh-hans "大阪关西机场到难波", ekitan.com/zh-cn HARUKA 特急) and
  // สนามบินคันไซ ไปโอซาก้า (gltjp.com/th 20839, enjoy-osaka-kyoto-kobe.com/th, fun-japan.jp/th 13484).
  // Added 2026-12-09 (2026-12-08 TR01): each market's word for the transit card —
  // 일본 교통카드 (haniseoul.com/ko japan-ic-card-guide "일본 교통카드", kr.trip.com/blog/suica),
  // 日本交通卡 in both Chinese editions (funliday.com p=82783, tw.trip.com/blog/japan_traffic_card,
  // money101.com.tw "日本交通卡怎麼選"; haniseoul.com/zh-CN, gltjp.com/zh-hans 西瓜卡) and
  // บัตร Suica (Thai travel results for "บัตร Suica", "บัตร ICOCA").
  "/guides/transport/ic-cards-japan": {
    "zh-tw": "日本交通卡",
    "zh-cn": "日本交通卡",
    ko: "일본 교통카드",
    th: "บัตร Suica",
  },
  "/guides/transport/osaka-airport-transfer": {
    "zh-tw": "關西機場到大阪市區",
    "zh-cn": "关西机场到大阪市区",
    ko: "간사이 공항에서 오사카 가는 법",
    th: "สนามบินคันไซ ไปโอซาก้า",
  },
  // Added 2026-12-10 (2026-12-09 TR03): the winter day tour as each market's results write it —
  // 홋카이도 겨울 투어 (livejapan.com/ko winter_tours listings; myrealtrip 삿포로 비에이 아사히야마 일일 버스투어),
  // 北海道冬季一日遊 (livejapan.com/zh-tw day tours, visit-hokkaido.jp/tw 青池點燈與企鵝散步), 北海道冬季一日游
  // (livejapan.com/zh-cn 从札幌出发的观光巴士之旅) and ทัวร์ฮอกไกโด ฤดูหนาว (th.trip.com ทัวร์ 1 วัน ฮอกไกโด listings).
  "/guides/attractions/hokkaido-winter-tours": {
    "zh-tw": "北海道冬季一日遊",
    "zh-cn": "北海道冬季一日游",
    ko: "홋카이도 겨울 투어",
    th: "ทัวร์ฮอกไกโด ฤดูหนาว",
  },
  // Added 2026-12-10 (2026-12-09 TR02): the HARUKA / Rapi:t comparison as each market's results write it —
  // 하루카 라피트 비교 (tripstore.kr 난카이 라피트 비교, thejapanode.com/ko, trvlogue.com/ko), HARUKA vs 南海 Rapi:t 比較
  // (trvlogue.com/zh-Hant "Haruka vs. Rapi:t 實測比較", travel.yam.com/post/2402), HARUKA 和南海 Rapi:t 哪个好
  // (pelago.com/zh, extrabux.com/chs 8247392, bring-you.info/zh-hans) and HARUKA กับ Rapi:t (trvlogue.com/th).
  "/guides/transport/haruka-vs-nankai-rapit": {
    "zh-tw": "HARUKA vs 南海 Rapi:t 比較",
    "zh-cn": "HARUKA 和南海 Rapi:t 哪个好",
    ko: "하루카 라피트 비교",
    th: "HARUKA กับ Rapi:t",
  },
  // Added 2026-12-14 (2026-12-14 TR02): the Narita comparison as each market searches it — 스카이라이너 vs
  // 나리타 익스프레스 (Naver / Google Korea), Skyliner vs 成田特快 (Taiwan / Hong Kong), Skyliner 和成田特快
  // (Singapore / Malaysia) and เดินทางจากสนามบินนาริตะเข้าโตเกียว (the Thai title also leads with
  // "Skyliner หรือ N'EX", but React escapes the apostrophe in the built <title>, so that term is not used here).
  // Added 2026-12-15 (TR02): getting around Tokyo as each market searches it — 도쿄 교통 총정리 (Naver /
  // Google Korea), 東京交通攻略 (Taiwan / Hong Kong), 东京交通攻略 (Singapore / Malaysia) and
  // การเดินทางในโตเกียว (Thailand).
  // Added 2026-12-15 (TR03): unlimited Japan eSIM as each market searches it — 일본 eSIM 무제한 (Naver /
  // Google Korea), 日本 eSIM 吃到飽 (Taiwan / Hong Kong), 日本 eSIM 无限流量 (Singapore / Malaysia) and
  // eSIM ญี่ปุ่น ไม่จำกัด (Thailand).
  // Added 2026-12-25 (TR02): Japan eSIM data plans as each market searches it (WebSearch, 24 Dec 2026) —
  // 일본 eSIM 데이터 요금제 (holafly ko, navitime ko, tripstore.kr), 日本 eSIM 方案比較 (saily zh-tw,
  // tw.trip.com, holafly zh), 日本 eSIM 流量套餐对比 (roamless zh, nomadesim zh-hans) and แพ็กเกจ eSIM
  // ญี่ปุ่น (th.trip.com, nomadesim th).
  "/guides/esim/japan-esim-data-plans": {
    "zh-tw": "日本 eSIM 方案比較",
    "zh-cn": "日本 eSIM 流量套餐对比",
    ko: "일본 eSIM 데이터 요금제",
    th: "แพ็กเกจ eSIM ญี่ปุ่น",
  },
  "/guides/esim/japan-esim-unlimited": {
    "zh-tw": "日本 eSIM 吃到飽",
    "zh-cn": "日本 eSIM 无限流量",
    ko: "일본 eSIM 무제한",
    th: "eSIM ญี่ปุ่น ไม่จำกัด",
  },
  // Added 2026-12-16 (TR03): the Japan eSIM price tracker as each market searches it — 일본 eSIM 가격
  // 비교 (Naver / Google Korea), 日本 eSIM 價格比較 (Taiwan / Hong Kong), 日本 eSIM 价格比较 (Singapore /
  // Malaysia) and eSIM ญี่ปุ่น เปรียบเทียบราคา (Thailand).
  // R03 (2026-12-17): zh-tw / zh-cn move to 日本 eSIM 網卡價格 / 网卡价格, the words of the Chinese
  // queries that landed on the English page (日本esim 網卡 價格 / cost / pricing).
  // Added 2026-12-20 (TR02): "best eSIM for Japan Reddit" as each market searches it — 일본 eSIM 추천
  // 후기 (Naver / Google Korea), 日本 eSIM 推薦 心得 (Taiwan / Hong Kong), 日本 eSIM 推荐 评价 (Singapore /
  // Malaysia) and eSIM ญี่ปุ่น ยี่ห้อไหนดี (Thailand).
  "/guides/esim/best-esim-japan-reddit": {
    "zh-tw": "日本 eSIM 推薦 心得",
    "zh-cn": "日本 eSIM 推荐 评价",
    ko: "일본 eSIM 추천 후기",
    th: "eSIM ญี่ปุ่น ยี่ห้อไหนดี",
  },
  "/guides/esim/japan-esim-price-tracker": {
    "zh-tw": "日本 eSIM 網卡價格",
    "zh-cn": "日本 eSIM 网卡价格",
    ko: "일본 eSIM 가격 비교",
    th: "eSIM ญี่ปุ่น เปรียบเทียบราคา",
  },
  "/guides/transport/tokyo-transportation": {
    "zh-tw": "東京交通攻略",
    "zh-cn": "东京交通攻略",
    // 20 Dec 2026 (C01): title now leads with 도쿄 교통비 (the landed query); 도쿄 교통 is in it.
    ko: "도쿄 교통",
    th: "การเดินทางในโตเกียว",
  },
  // 21 Dec 2026 (C01): zh-tw and ko titles now lead with the landing queries "skyliner nex 比較" and
  // 스카이라이너 나리타익스프레스 비교.
  "/guides/transport/skyliner-vs-nex": {
    "zh-tw": "Skyliner NEX 比較",
    "zh-cn": "Skyliner 和成田特快",
    ko: "스카이라이너 나리타익스프레스 비교",
    th: "เดินทางจากสนามบินนาริตะเข้าโตเกียว",
  },
  // Added 2026-12-10 (2026-12-09 TR01): the overnight trip as each market's results write it —
  // 도쿄 오사카 야간버스 (livejapan.com/ko a2000311, travel.interpark.com tna titles, loop.day guide),
  // 東京到大阪夜行巴士 (livejapan.com/zh-tw a2000311 "東京去大阪夜行巴士攻略", fun-japan.jp/tw and /hk 13343),
  // 东京到大阪夜间巴士 (12go.asia/cn, Singapore / Malaysia results) and รถบัสข้ามคืน โตเกียว โอซาก้า
  // (fun-japan.jp/th 13343; รถบัสกลางคืน sits in the description).
  "/guides/transport/tokyo-to-osaka-night-bus": {
    "zh-tw": "東京到大阪夜行巴士",
    "zh-cn": "东京到大阪夜间巴士",
    ko: "도쿄 오사카 야간버스",
    th: "รถบัสข้ามคืน โตเกียว โอซาก้า",
  },
  // Added 2026-12-08 (2026-12-07 TR03): the pass name as JR Hokkaido's localized pages and each
  // market's results write it — JR 홋카이도 레일패스 (jrhokkaido.co.jp/global/korean "홋카이도 레일 패스",
  // 12go.asia/ko, waug), JR 北海道鐵路周遊券 (jrhokkaido.co.jp/global/chinese, travel.yam.com,
  // vivianexplore.tw), JR 北海道铁路周游券 (jrhokkaido.co.jp/global/cn, jreast.co.jp/zh-CHS) and
  // JR Hokkaido Rail Pass (trvlogue.com/th "JR Pass Hokkaido 2026: คุ้มไหม", 12go.asia/th, th.trip.com).
  "/guides/transport/hokkaido-rail-pass": {
    "zh-tw": "北海道鐵路周遊券",
    "zh-cn": "北海道铁路周游券",
    ko: "홋카이도 레일패스",
    th: "JR Hokkaido Rail Pass",
  },
  // Added 2026-11-26 (TR02): the keep's name as Korean, Taiwan / Hong Kong and Simplified
  // Chinese results write it, and the Thai name of the castle.
  "/guides/attractions/osaka-castle-tickets": {
    "zh-tw": "大阪城天守閣門票",
    "zh-cn": "大阪城天守阁门票",
    ko: "오사카성 천수각",
    th: "ปราสาทโอซาก้า",
  },
  // Added 2026-11-26 (TR03): the event's name as Korean, Taiwan / Hong Kong, Simplified Chinese
  // and Thai results write it.
  "/guides/attractions/shirakawago-winter-light-up": {
    "zh-tw": "白川鄉點燈",
    "zh-cn": "白川乡点灯",
    ko: "시라카와고 라이트업",
    th: "ชิราคาวาโกะ ไลท์อัพ",
  },
  // Added 2026-11-27 (TR01): the route as Korean, Taiwan / Hong Kong, Simplified Chinese and
  // Thai results write it.
  "/guides/transport/kyoto-to-tokyo-shinkansen": {
    "zh-tw": "京都到東京新幹線",
    "zh-cn": "京都到东京新干线",
    ko: "교토 도쿄 신칸센",
    th: "ชินคันเซ็น เกียวโต โตเกียว",
  },
  // Added 2026-12-17 (TR01): Tokyo → Kyoto ticket booking as each market searches it — 도쿄 교토
  // 신칸센 예매 (Naver / Google Korea), 東京到京都 新幹線 訂票 (Taiwan / Hong Kong), 东京到京都 新干线
  // 订票 (Singapore / Malaysia) and ชินคันเซ็น โตเกียว เกียวโต (Thailand, with จองตั๋ว in the title).
  "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking": {
    "zh-tw": "東京到京都 新幹線 訂票",
    "zh-cn": "东京到京都 新干线 订票",
    ko: "도쿄 교토 신칸센 예매",
    th: "ชินคันเซ็น โตเกียว เกียวโต",
  },
  // Added 2026-11-27 (TR02): the route as Korean, Taiwan / Hong Kong, Simplified Chinese and
  // Thai results write it.
  // Added 2026-12-20 (TR03): the JR Pass price page, in each market's phrasing.
  "/guides/transport/jr-pass-guide": {
    "zh-tw": "JR Pass 全國版 划算嗎",
    "zh-cn": "JR Pass 全国版 攻略",
    ko: "JR 패스 구매 방법",
    th: "JR Pass วิธีซื้อ คุ้มไหม",
  },
  "/guides/transport/tokyo-to-osaka-shinkansen": {
    "zh-tw": "東京到大阪新幹線",
    "zh-cn": "东京到大阪新干线",
    ko: "도쿄 오사카 신칸센",
    th: "ชินคันเซ็น โตเกียว โอซาก้า",
  },
  // Added 2026-11-28 (TR03): the route as Ekitan's Korean, Traditional, Simplified and Thai route
  // pages write it.
  "/guides/transport/tokyo-to-nagoya-shinkansen": {
    "zh-tw": "東京到名古屋新幹線",
    "zh-cn": "东京到名古屋新干线",
    ko: "도쿄 나고야 신칸센",
    th: "ชินคันเซ็น โตเกียว นาโกย่า",
  },
  // Added 2026-11-28 (TR01): the aquarium's name as Korean, Taiwan / Hong Kong, Simplified
  // Chinese and Thai results write it.
  "/guides/attractions/osaka-aquarium-kaiyukan-tickets": {
    "zh-tw": "海遊館門票",
    "zh-cn": "海游馆门票",
    ko: "가이유칸 입장권",
    th: "พิพิธภัณฑ์สัตว์น้ำไคยูคัง",
  },
  // Added 2026-11-28 (TR02): the park's name as Korean, Taiwan / Hong Kong, Simplified Chinese
  // and Thai results write it.
  "/guides/attractions/fuji-q-highland-tickets": {
    "zh-tw": "富士急樂園門票",
    "zh-cn": "富士急乐园门票",
    ko: "후지큐 하이랜드 티켓",
    th: "ตั๋วฟูจิคิว ไฮแลนด์",
  },
  // Added 2026-11-28 (TR03): the airport-to-city trip as Korean, Taiwan / Hong Kong, Simplified
  // Chinese and Thai results write it.
  "/guides/transport/new-chitose-airport-to-sapporo": {
    "zh-tw": "新千歲機場到札幌",
    "zh-cn": "新千岁机场到札幌",
    // 2026-12-02 (C01): Korean title retargeted to "신치토세공항 삿포로 이동".
    // 2026-12-16 (C01): retargeted to "쾌속 에어포트 예약·가격" (booking and price queries on page one).
    ko: "신치토세공항 삿포로 쾌속 에어포트",
    th: "สนามบินนิวชิโตเสะ ไปซัปโปโร",
  },
  // Added 2026-11-29 (TR01): the park's name as Korean, Taiwan / Hong Kong, Simplified Chinese
  // and Thai results write it.
  "/guides/attractions/hiroshima-peace-memorial-tours": {
    "zh-tw": "廣島和平紀念公園",
    "zh-cn": "广岛和平纪念公园",
    ko: "히로시마 평화기념공원 투어",
    th: "สวนอนุสรณ์สันติภาพฮิโรชิม่า",
  },
  // Added 2026-11-29 (TR02): the pass's name as Korean, Taiwan / Hong Kong, Simplified Chinese and
  // Thai results write it (Thai results keep the Latin name).
  "/guides/attractions/osaka-attractions-pass": {
    "zh-tw": "大阪周遊卡",
    "zh-cn": "大阪周游卡",
    ko: "오사카 주유패스",
    th: "Osaka Amazing Pass",
  },
  // Added 2026-11-29 (TR03): each market's phrase for the Kawaguchiko day trip.
  "/guides/attractions/kawaguchiko-day-trip-from-tokyo": {
    "zh-tw": "河口湖一日遊",
    "zh-cn": "河口湖一日游",
    ko: "가와구치코 당일치기",
    // 21 Dec 2026 (C01): the Thai landing queries are the Shinjuku–Kawaguchiko train.
    th: "รถไฟชินจูกุ–คาวากุจิโกะ",
  },
  // Added 2026-12-01 (TR01): the garden's name as Korean, Taiwan / Hong Kong and Simplified
  // results write it (Thai results keep the Latin name).
  "/guides/attractions/teamlab-botanical-garden-osaka-tickets": {
    "zh-tw": "teamLab 長居植物園",
    "zh-cn": "teamLab 长居植物园",
    ko: "팀랩 보태니컬 가든 오사카",
    th: "teamLab Botanical Garden Osaka",
  },
  // Added 2026-12-01 (TR02): the route as Ekitan's Korean, Traditional, Simplified and Thai route
  // pages write it (checked against Google results in each market on 1 Dec 2026).
  "/guides/transport/tokyo-to-kyoto": {
    "zh-tw": "東京到京都新幹線",
    "zh-cn": "东京到京都新干线",
    ko: "도쿄 교토 신칸센",
    th: "ชินคันเซ็น โตเกียว เกียวโต",
  },
  // Added 2026-12-01 (TR03): the garden and its fee as Korean (visitkanazawa.jp/kr, gltjp.com/ko),
  // Taiwan / Hong Kong (visitkanazawa.jp/tw, uptogo.com.tw), Simplified (gs.ctrip.com,
  // visitkanazawa.jp/cn) and Thai results write them.
  "/guides/attractions/kenrokuen-garden-tickets": {
    "zh-tw": "兼六園門票",
    "zh-cn": "兼六园门票",
    ko: "겐로쿠엔 입장료",
    th: "สวนเคนโรคุเอ็น ค่าเข้า",
  },
  // Added 2026-12-02 (TR01): the Osaka Metro day pass as Korean (fun-japan.jp/ko, waug.com,
  // kr.trip.com), Taiwan / Hong Kong (osaka-info.jp/tw, uptogo.com.tw, fun-japan.jp/hk) and
  // Simplified (gs.ctrip.com) results write it. Thai results for the Thai phrase come back under
  // the Latin card name, so the Thai title carries both; the Thai phrase is the one checked.
  "/guides/transport/osaka-metro-pass": {
    "zh-tw": "大阪地鐵一日券",
    "zh-cn": "大阪地铁一日券",
    ko: "오사카 메트로 1일권",
    th: "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน",
  },
  // Added 2026-12-02 (TR02): the Tokyo Subway Ticket as Korean (tokyometro.jp/kr, trvlogue.com/ko,
  // yanolja), Taiwan / Hong Kong (bring-you.info, fun-japan.jp/tw and /hk) and Simplified
  // (pelago.com/zh) results write it. Thai results come back under the Latin name, which leads
  // the Thai title, with ตั๋วรถไฟใต้ดินโตเกียว after it.
  "/guides/attractions/tokyo-subway-ticket": {
    "zh-tw": "東京地鐵券",
    "zh-cn": "东京地铁通票",
    ko: "도쿄 서브웨이 티켓",
    th: "Tokyo Subway Ticket",
  },
  // Added 2026-12-02 (TR03): the JR Tokyo Wide Pass as JR East's own Korean, Traditional and
  // Simplified Chinese pages and local results write it (jreast.co.jp/ko, waug.com/ko,
  // bring-you.info, ltn.com.tw, hk01.com, bring-you.info/zh-hans). Thai results and JR East's
  // Thai page keep the Latin name.
  "/guides/transport/tokyo-wide-pass": {
    "zh-tw": "東京廣域周遊券",
    "zh-cn": "东京广域周游券",
    ko: "도쿄 와이드 패스",
    th: "Tokyo Wide Pass",
  },
  // Added 2026-12-03 (TR01): the studio tour as Korean (trvlogue.com/ko, kr.trip.com, view.nate.com),
  // Taiwan (supertaste.tvbs.com.tw, bring-you.info, trvlogue.com/zh-Hant, gltjp.com/zh-hant) and
  // Simplified (gltjp.com/zh-hans, ctrip) results write it. Thai results (gotokyo.org/th) keep the
  // Latin name, which leads the Thai title, with แฮร์รี่ พอตเตอร์ โตเกียว after it.
  "/guides/attractions/warner-bros-studio-tour-tokyo-tickets": {
    "zh-tw": "東京哈利波特影城",
    "zh-cn": "东京哈利波特影城",
    ko: "도쿄 해리포터 스튜디오",
    th: "Warner Bros. Studio Tour Tokyo",
  },
  // Added 2026-12-03 (TR02): Niseko lift pass as Korean blogs (tripstore.kr "니세코 유나이티드 리프트권"),
  // Taiwan results (二世谷 on gltjp.com/zh-hant, livejapan.com/zh-tw "全山共通纜車票"), the zh-cn
  // niseko-ski-tours edition (二世谷) and Thai results (todolist-japan.com/th "บัตรลิฟต์") write it.
  "/guides/attractions/niseko-lift-ticket": {
    "zh-tw": "二世谷纜車票",
    "zh-cn": "二世谷缆车票",
    ko: "니세코 리프트권",
    th: "บัตรลิฟต์สกีนิเซโกะ",
  },
  // Added 2026-12-03 (TR03): the JR East Pass as JR East's own Korean, Traditional and Simplified
  // Chinese pages write it (jreast.co.jp/ko "JR 동일본 패스", jreast.co.jp/zh-CHT and bring-you.info
  // "JR東日本鐵路周遊券", jreast.co.jp/zh-CHS and bring-you.info/zh-hans "JR东日本铁路周游券").
  // JR East's Thai page and Thai results keep the Latin name.
  "/guides/transport/jr-east-pass": {
    "zh-tw": "JR東日本鐵路周遊券",
    // 21 Dec 2026 (C01): zh-cn title leads with "JR东日本Pass" (the landing query); 铁路周游券 stays in the H1.
    "zh-cn": "JR东日本Pass",
    ko: "JR 동일본 패스",
    th: "JR East Pass",
  },
  // Added 2026-12-04 (TR01): the Sapporo to Niseko trip as local results write it — 삿포로에서 니세코
  // (livejapan.com/ko Niseko access guide; Naver/Google "삿포로 니세코 버스"), 札幌到二世谷 (二世谷 as on
  // the niseko-lift-ticket editions, Klook zh-TW blog, Klook zh-CN "札幌市区往返二世谷滑雪场") and
  // ซัปโปโรไปนิเซโกะ ("ซัปโปโร ไป นิเซโกะ", "เดินทางจากซัปโปโรไปนิเซโกะ").
  "/guides/transport/sapporo-to-niseko-transfer": {
    "zh-tw": "札幌到二世谷",
    "zh-cn": "札幌到二世谷",
    ko: "삿포로에서 니세코",
    th: "ซัปโปโรไปนิเซโกะ",
  },
  // Added 2026-12-04 (TR02): the venue name as local results write it — 팀랩 바이오보텍스 교토 (Klook ko
  // listing "팀랩 바이오보텍스 교토 티켓", waug, livejapan.com/ko, enjoy-osaka-kyoto-kobe.com/ko),
  // teamLab Biovortex 京都 (enjoy-osaka-kyoto-kobe.com zh-Hant / zh-Hans, fun-japan.jp tw / hk; 生物漩涡
  // appeared in no result) and teamLab Biovortex Kyoto (enjoy-osaka-kyoto-kobe.com/th, teamlab.art/th).
  "/guides/attractions/teamlab-kyoto-tickets": {
    "zh-tw": "teamLab Biovortex 京都",
    "zh-cn": "teamLab Biovortex 京都",
    ko: "팀랩 바이오보텍스 교토",
    th: "teamLab Biovortex Kyoto",
  },
  // Added 2026-12-04 (TR03): 아마노하시다테 이네 후나야 (westjr.co.jp/travel-information/kr
  // "아마노하시다테/이네노 후나야", livejapan.com/ko "이네 후나야", kr.trip.com day tours), 伊根舟屋一日遊
  // (Dcard "天橋立&伊根舟屋一日遊", vivianexplore.tw, enjoy-osaka-kyoto-kobe.com zh-Hant), 伊根舟屋一日游
  // (livejapan.com/zh-cn, bring-you.info zh-hans, pelago.com/zh) and อามาโนะฮาชิดาเตะ (westjr.co.jp th,
  // enjoy-osaka-kyoto-kobe.com/th; อิเนะ / ฟุนายะ on gltjp.com/th and trvlogue.com/th).
  "/guides/attractions/amanohashidate-ine-day-trip": {
    "zh-tw": "伊根舟屋一日遊",
    "zh-cn": "伊根舟屋一日游",
    ko: "아마노하시다테 이네 후나야",
    th: "อามาโนะฮาชิดาเตะ",
  },
  // Added 2026-12-05 (TR01): the Hokuriku Arch Pass as JR West's and JR East's own localized pass
  // pages write it — 호쿠리쿠 아치 패스 (westjr.co.jp kr "호쿠리쿠 아치 패스 안내", jreast.co.jp/ko),
  // 北陸拱型鐵路周遊券 (westjr.co.jp tc, jreast.co.jp/zh-CHT, livejapan.com/zh-tw), 北陆拱型铁路周游券
  // (westjr.co.jp sc, jreast.co.jp/zh-CHS). Both operators' Thai pages and Thai results keep the
  // Latin name. 2026-12-21 (R02): ko now 호쿠리쿠 아치패스 — Search Console shows the closed-up form
  // (호쿠리쿠아치패스 / 호쿠리쿠 아치패스) more often; the spaced form stays in the ko body.
  "/guides/transport/hokuriku-arch-pass": {
    "zh-tw": "北陸拱型鐵路周遊券",
    "zh-cn": "北陆拱型铁路周游券",
    ko: "호쿠리쿠 아치패스",
    th: "Hokuriku Arch Pass",
  },
  // Added 2026-12-05 (TR02): Tsugaike Kogen lift ticket as Korean results (haveagood-holiday.com/ko
  // "츠가이케 마운틴 리조트", matcha-jp.com/ko), Taiwan and Hong Kong results (matcha-jp.com/tw
  // "白馬栂池高原滑雪場", gltjp.com/zh-hant, klook.com/zh-TW blog), Simplified results (gs.ctrip.com
  // "栂池高原滑雪场", gltjp.com/zh-hans) and Thai results (snowmonkeyresorts.com/th, Klook keep the
  // Latin "Tsugaike Kogen") write it.
  "/guides/attractions/tsugaike-kogen-lift-ticket": {
    "zh-tw": "栂池高原滑雪場",
    "zh-cn": "栂池高原滑雪场",
    ko: "츠가이케 리프트권",
    th: "Tsugaike Kogen",
  },
  // Added 2026-12-13 (TR01): 삿포로-후라노 지역 패스 (Naver / Google Korea term from the task; JR Hokkaido's
  // Korean page writes 에리어 패스), 札幌-富良野區域鐵路周遊券 / 札幌-富良野区域铁路周游券 (JR Hokkaido chinese / cn
  // pass pages), Sapporo-Furano Area Pass (Thai searches keep the Latin name).
  "/guides/transport/sapporo-furano-area-pass": {
    "zh-tw": "札幌-富良野區域鐵路周遊券",
    "zh-cn": "札幌-富良野区域铁路周游券",
    ko: "삿포로-후라노 지역 패스",
    th: "Sapporo-Furano Area Pass",
  },
  // Added 2026-12-16 (TR01): Asahiyama Zoo day trip as the task's local searches write it — 아사히야마 동물원
  // 당일치기 (Naver / Google Korea), 旭山動物園一日遊 (Taiwan / Hong Kong), 旭山动物园一日游 (Singapore / Malaysia)
  // and สวนสัตว์อาซาฮิยามะ (Thai).
  "/guides/attractions/asahiyama-zoo-day-trip-from-sapporo": {
    "zh-tw": "旭山動物園一日遊",
    "zh-cn": "旭山动物园一日游",
    ko: "아사히야마 동물원 당일치기",
    th: "สวนสัตว์อาซาฮิยามะ",
  },
  // Added 2026-12-21 (TR01): Tomamu Ice Village as each market searches it — 도마무 아이스 빌리지 (Naver /
  // Google Korea), 星野 TOMAMU 冰之村 (Taiwan / Hong Kong, Hoshino Resorts' Chinese name), 星野 TOMAMU 冰之村攻略
  // (Singapore / Malaysia) and หมู่บ้านน้ำแข็ง โทมามุ (Thailand).
  "/guides/attractions/tomamu-ice-village": {
    "zh-tw": "星野 TOMAMU 冰之村",
    "zh-cn": "星野 TOMAMU 冰之村攻略",
    ko: "도마무 아이스 빌리지",
    th: "หมู่บ้านน้ำแข็ง โทมามุ",
  },
  // Added 2026-12-23 (jtk-20261223-TR01): Tokyo sightseeing bus tour as each market searches it — 도쿄 시티투어 버스
  // (Naver / Google Korea), 東京觀光巴士 (Taiwan / Hong Kong), 东京观光巴士 (Singapore / Malaysia) and
  // รถบัสนำเที่ยวโตเกียว (Thailand).
  "/guides/attractions/tokyo-sightseeing-bus-tour": {
    "zh-tw": "東京觀光巴士",
    "zh-cn": "东京观光巴士",
    ko: "도쿄 시티투어 버스",
    th: "รถบัสนำเที่ยวโตเกียว",
  },
  // Added 2026-12-23 (jtk-20261223-TR02): how much yen to bring as each market searches it — 일본 여행 엔화 환전
  // 얼마 (Naver / Google Korea), 去日本要換多少日幣 (Taiwan), 日本旅游带多少日元现金 (Simplified Chinese) and
  // เที่ยวญี่ปุ่น แลกเงินเยนเท่าไหร่ (Thailand).
  "/guides/money/how-much-yen-to-bring-japan": {
    "zh-tw": "去日本要換多少日幣",
    "zh-cn": "日本旅游带多少日元现金",
    ko: "일본 여행 엔화 환전 얼마",
    th: "เที่ยวญี่ปุ่น แลกเงินเยนเท่าไหร่",
  },
  // Added 2026-12-22 (jtk-20261222-TR03): smartEX guide as each market searches it — 스마트EX 예약 방법 (Korea),
  // smartEX 教學 (Taiwan / Hong Kong), smartEX 新干线订票教程 (Singapore / Malaysia) and SmartEX วิธีจองตั๋วชินคันเซ็น
  // (Thailand).
  "/guides/transport/smartex-guide": {
    "zh-tw": "smartEX 教學",
    "zh-cn": "smartEX 新干线订票教程",
    ko: "스마트EX 예약 방법",
    th: "SmartEX วิธีจองตั๋วชินคันเซ็น",
  },
  // Added 2026-12-22 (jtk-20261222-TR02): Shirakawa-go bus as each market searches it — 시라카와고 버스 예약
  // (Korea), 白川鄉巴士 預約 (Taiwan / Hong Kong), 白川乡巴士 预约 (Singapore / Malaysia) and รถบัสไปชิราคาวาโกะ
  // (Thailand).
  "/guides/transport/shirakawa-go-bus": {
    "zh-tw": "白川鄉巴士 預約",
    "zh-cn": "白川乡巴士 预约",
    ko: "시라카와고 버스 예약",
    th: "รถบัสไปชิราคาวาโกะ",
  },
  // Added 2026-12-22 (jtk-20261222-TR01): Tokyo to Hakuba as each market searches it — 도쿄에서 하쿠바 가는 법
  // (Naver / Google Korea), 東京到白馬 交通 (Taiwan / Hong Kong), 东京到白马 交通攻略 (Singapore / Malaysia) and
  // โตเกียว ไป ฮาคุบะ (Thailand).
  "/guides/transport/tokyo-to-hakuba": {
    "zh-tw": "東京到白馬 交通",
    "zh-cn": "东京到白马 交通攻略",
    ko: "도쿄에서 하쿠바 가는 법",
    th: "โตเกียว ไป ฮาคุบะ",
  },
  // Added 2026-12-21 (TR02): Sapporo to Furano as each market searches it — 삿포로 후라노 가는법 (Naver /
  // Google Korea), 札幌到富良野 交通 (Taiwan / Hong Kong), 札幌到富良野 交通 攻略 (Singapore / Malaysia) and
  // ซัปโปโร ไป ฟุราโนะ (Thailand).
  "/guides/transport/sapporo-to-furano": {
    "zh-tw": "札幌到富良野 交通",
    "zh-cn": "札幌到富良野 交通 攻略",
    ko: "삿포로 후라노 가는법",
    th: "ซัปโปโร ไป ฟุราโนะ",
  },
  // Added 2026-12-21 (TR03): Zao snow monsters as each market searches it — 자오 수빙 투어 (Naver / Google
  // Korea), 藏王樹冰 一日遊 (Taiwan / Hong Kong), 藏王树冰 一日游 (Singapore / Malaysia) and ซาโอะ จูเฮียว
  // สโนว์มอนสเตอร์ (Thailand).
  "/guides/attractions/zao-snow-monsters-tour": {
    "zh-tw": "藏王樹冰 一日遊",
    "zh-cn": "藏王树冰 一日游",
    ko: "자오 수빙 투어",
    th: "ซาโอะ จูเฮียว สโนว์มอนสเตอร์",
  },
  // Added 2026-12-14 (TR03): Furano lift tickets as the task's local searches write them — 후라노 스키장 리프트권
  // (Naver / Google Korea), 富良野滑雪場 (Prince Hotels' Traditional Chinese page), 富良野滑雪场 (Singapore /
  // Malaysia) and ลานสกีฟูราโนะ (Thai).
  "/guides/attractions/furano-lift-ticket": {
    "zh-tw": "富良野滑雪場纜車票",
    "zh-cn": "富良野滑雪场缆车票",
    ko: "후라노 스키장 리프트권",
    th: "ลานสกีฟูราโนะ",
  },
  // Added 2026-12-12 (TR03): the pass as JR West's own localized pass pages write it — 간사이 호쿠리쿠 패스
  // (westjr kr), 關西&北陸地區鐵路周遊券 (westjr tc), 关西&北陆地区铁路周游券 (westjr sc), Kansai-Hokuriku Area
  // Pass (westjr th keeps the Latin name).
  "/guides/transport/kansai-hokuriku-area-pass": {
    "zh-tw": "關西&北陸地區鐵路周遊券",
    "zh-cn": "关西&北陆地区铁路周游券",
    ko: "간사이 호쿠리쿠 패스",
    th: "Kansai-Hokuriku Area Pass",
  },
  // Added 2026-12-11 (TR03): the pass as JR West's own localized pass pages write it — 간사이 와이드 패스
  // (westjr kr, gltjp.com/ko; LIVE JAPAN ko "JR 간사이 와이드 에리어 패스"), 關西廣域鐵路周遊券 (westjr tc),
  // 关西广域铁路周游券 (westjr sc, Pelago zh "JR关西广域铁路周游券(5天)"), Kansai WIDE Area Pass (Thai results
  // keep the Latin name: westjr th, gltjp.com/th).
  "/guides/transport/kansai-wide-area-pass": {
    "zh-tw": "關西廣域鐵路周遊券",
    "zh-cn": "关西广域铁路周游券",
    ko: "간사이 와이드 패스",
    th: "Kansai WIDE Area Pass",
  },
  // Added 2026-12-12 (TR02): 삿포로 오타루 당일치기 (Naver / Google Korea), 小樽一日遊 (Taiwan, Hong Kong),
  // 小樽一日游 (Singapore, Malaysia), เที่ยวโอตารุ 1 วัน จากซัปโปโร (Thailand).
  "/guides/attractions/otaru-day-trip-from-sapporo": {
    "zh-tw": "小樽一日遊",
    "zh-cn": "小樽一日游",
    ko: "삿포로 오타루 당일치기",
    th: "เที่ยวโอตารุ 1 วัน จากซัปโปโร",
  },
  // Added 2026-12-12 (TR01): 도쿄 디즈니씨 티켓 (Naver / Google Korea), 東京迪士尼海洋 門票 (Taiwan, Hong Kong),
  // 东京迪士尼海洋 门票 (Singapore, Malaysia), ตั๋วโตเกียวดิสนีย์ซี (Thailand); park names as the resort's kr / tc /
  // sc pages write them.
  "/guides/attractions/tokyo-disneysea-tickets": {
    "zh-tw": "東京迪士尼海洋門票",
    "zh-cn": "东京迪士尼海洋门票",
    ko: "도쿄 디즈니씨 티켓",
    th: "ตั๋วโตเกียวดิสนีย์ซี",
  },
  // Added 2026-12-11 (TR02): 하쿠바 핫포오네 리프트권 (todolist-japan.com/ko), 白馬八方尾根 (snowmonkeyresorts.com/
  // zh-hant, tabiris), 白马八方尾根 (gs.ctrip.com, snowmonkeyresorts.com/zh-hans), บัตรลิฟต์สกี Happo-one
  // (Thai results keep the Latin name: Klook, todolist-japan.com/th).
  "/guides/attractions/hakuba-happo-one-lift-ticket": {
    "zh-tw": "白馬八方尾根",
    "zh-cn": "白马八方尾根",
    ko: "핫포오네 리프트권",
    th: "บัตรลิฟต์สกี Happo-one",
  },
  // Added 2026-12-19 (TR02): the task's market terms for Hakuba Iwatake, in the Happo-one form —
  // 하쿠바 이와타케 리프트권 (Naver / Google Korea), 白馬岩岳纜車票 (Taiwan / Hong Kong), 白马岩岳缆车票
  // (Singapore / Malaysia) and บัตรลิฟต์สกี Hakuba Iwatake (Thailand).
  "/guides/attractions/hakuba-iwatake-lift-ticket": {
    "zh-tw": "白馬岩岳纜車票",
    "zh-cn": "白马岩岳缆车票",
    ko: "하쿠바 이와타케 리프트권",
    th: "บัตรลิฟต์สกี Hakuba Iwatake",
  },
  // Added 2026-12-13 (TR03): the task's market terms — 하쿠바 고류 리프트권 (Naver / Google Korea), 白馬五龍纜車票
  // (Taiwan / Hong Kong), 白马五龙缆车票 (Singapore / Malaysia), Hakuba Goryu บัตรลิฟต์สกี (Thailand).
  // Added 2026-12-30 (TR03): where to stay in Hakuba, checked 29 Dec 2026 — 하쿠바 숙소 추천 (livejapan.com/ko,
  // yeogi.com), 白馬住宿推薦 (livejapan.com/zh-tw), 白马住宿推荐 (snowmonkeyresorts.com/zh-hans, japanican),
  // ที่พักฮาคุบะ (todolist-japan.com/th, booking.com th).
  "/guides/attractions/where-to-stay-in-hakuba": {
    "zh-tw": "白馬住宿推薦",
    "zh-cn": "白马住宿推荐",
    ko: "하쿠바 숙소 추천",
    th: "ที่พักฮาคุบะ",
  },
  "/guides/attractions/hakuba-goryu-47-lift-ticket": {
    "zh-tw": "白馬五龍纜車票",
    "zh-cn": "白马五龙缆车票",
    ko: "하쿠바 고류 리프트권",
    th: "Hakuba Goryu บัตรลิฟต์สกี",
  },
  // Added 2026-12-05 (TR03): the Kintetsu Rail Pass as Kintetsu's own localized pass pages write it —
  // 긴테쓰 레일 패스 (kintetsu.co.jp/foreign/korean/ticket/, "긴테쓰 레일 패스로 가는 나라・미에 여행";
  // 12go ko), 近鐵電車周遊券 (chinese-han title "近鐵電車周遊券（KINTETSU RAIL PASS）"), 近铁周游券
  // (chinese-kan title "近铁周游券（KINTETSU RAIL PASS）"). Thai results and Kintetsu's Thai product
  // names keep the Latin name.
  "/guides/transport/kintetsu-rail-pass": {
    "zh-tw": "近鐵電車周遊券",
    "zh-cn": "近铁周游券",
    ko: "긴테쓰 레일 패스",
    th: "Kintetsu Rail Pass",
  },
  // Added 2026-12-06 (TR03): the pass name as JR Kyushu's localized pages write it — JR 큐슈 레일패스
  // (jrkyushu.co.jp/korean/railpass "JR 큐슈 레일 패스", pelago.com/ko; blogs also write 규슈, carried
  // in the description), JR九州鐵路周遊券 (jrkyushu.co.jp/chinese/railpass, funtime.com.tw),
  // JR九州铁路周游券 (jrkyushu.co.jp/cn/railpass, gltjp.com/zh-hans), and the Latin "JR Kyushu Rail
  // Pass" that Thai results use (with พาสรถไฟคิวชู in the title).
  "/guides/transport/jr-kyushu-rail-pass": {
    "zh-tw": "JR九州鐵路周遊券",
    "zh-cn": "JR九州铁路周游券",
    ko: "JR 큐슈 레일패스",
    th: "JR Kyushu Rail Pass",
  },
  // Added 2026-12-19 (TR03): the task's market terms for the Yufuin no Mori — 유후인노모리 예약 (Naver /
  // Google Korea), 由布院之森 預約 (Taiwan / Hong Kong), 由布院之森 预约 (Singapore / Malaysia) and
  // รถไฟยูฟุอินโนะโมริ (Thailand).
  "/guides/transport/yufuin-no-mori-train": {
    "zh-tw": "由布院之森 預約",
    "zh-cn": "由布院之森 预约",
    ko: "유후인노모리 예약",
    th: "รถไฟยูฟุอินโนะโมริ",
  },
  // Added 2026-12-29 (TR03): the SUNQ Pass terms, checked 28 Dec 2026 — 산큐패스 / SUNQ 패스 / 북큐슈·전큐슈
  // / 가격 (waug, trvlogue, interpark), SUNQ PASS / 九州巴士周遊券 / 全九州 / 北部九州 (funtime, Rakuten zh-tw,
  // trazy), SUNQ PASS / 九州巴士周游券 / 全九州 (Rakuten zh-cn), SUNQ Pass / บัตรรถบัสคิวชู / ราคา (few Thai
  // articles, so the English name plus a description).
  "/guides/transport/sunq-pass": {
    "zh-tw": "九州巴士周遊券",
    "zh-cn": "九州巴士周游券",
    ko: "산큐패스",
    th: "บัตรรถบัสคิวชู",
  },
  // Added 2026-12-06 (TR01): airport SIM wording as each market's guides write it — 나리타 공항 유심
  // (esim.holafly.com/ko narita-airport-sim-card, tripstore.kr), 成田機場 SIM 卡 (fun-japan.jp/tw and
  // /hk 13632, haniseoul zh-TW), 成田机场 SIM 卡 (roafly.com/zh, haniseoul zh-CN; 电话卡 in the title
  // for Haneda), สนามบินนาริตะ (fun-japan.jp/th 13632, haniseoul th "ซิมการ์ด").
  // Added 2026-12-09 (2026-12-08 TR02): each market's word for the rental router —
  // 일본 포켓와이파이 (saily.com/ko "일본 포켓와이파이 추천", kr.trip.com/blog/japan-pocket-wifi; 와이파이
  // 도시락 is one company's product and is not used), 日本 WiFi 分享器 (livejapan.com/zh-tw a0006067,
  // klook.com/zh-HK 18874, tokyocheapo zh_hk; WiFi 機 in the description), 日本随身 WiFi
  // (japan-wireless.com/zh-cn pocket-wifi, travelclassroom.net/zh-cn) and Pocket WiFi ญี่ปุ่น
  // (th.trip.com "Pocket Wifi ญี่ปุ่น", japan-wireless.com/th "เช่า Pocket WiFi สำหรับญี่ปุ่น").
  // Added 2026-12-09 (2026-12-08 TR03): the official attraction price table — 일본 관광지 입장료
  // (v.daum.net 2026-05-07 "日 관광시설 이중 가격제", reportera.co.kr "일본 주요 관광지, 입장료·숙박세 인상"),
  // 日本景點門票價格 (Rakuten Travel zh-tw attractions-tickets, supertaste.tvbs.com.tw 342692), 日本景点门票价格
  // (Rakuten Travel zh-cn attractions-tickets) and ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น (japantravel.navitime.com,
  // tickadoo.com/th japan).
  "/guides/attractions/japan-attraction-ticket-prices": {
    "zh-tw": "日本景點門票價格",
    "zh-cn": "日本景点门票价格",
    ko: "일본 관광지 입장료",
    th: "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น",
  },
  "/guides/esim/best-pocket-wifi-japan": {
    "zh-tw": "日本 WiFi 分享器",
    "zh-cn": "日本随身 WiFi",
    ko: "일본 포켓와이파이",
    th: "Pocket WiFi ญี่ปุ่น",
  },
  // Added 2026-12-11 (TR01): the brand as each market writes it — 사쿠라 모바일 (thebitjoy.com/ko
  // "사쿠라 모바일 포켓 와이파이 사용기", gigago.com/ko), Sakura Mobile 評價 (Trustpilot / tokyocheapo
  // zh_hk results for "Sakura Mobile 評價"), Sakura Mobile 日本 eSIM (cybernews, tokyocheapo in the
  // SG/MY-style query) and รีวิว Sakura Mobile (Thai results keep the brand in Latin).
  // Added 2026-12-26 (TR01): 에어알로(Airalo) as airalo.com/ko, haniseoul ko and saily ko write it;
  // Airalo with 評價 (airalo.com/zh-TW), 测评, and รีวิว (airalo.com/th), checked 25 Dec 2026.
  "/guides/esim/airalo-japan-review": {
    "zh-tw": "Airalo 日本 eSIM 評價",
    "zh-cn": "Airalo 日本 eSIM 测评",
    ko: "에어알로(Airalo) 일본 eSIM",
    th: "รีวิว Airalo",
  },
  "/guides/esim/sakura-mobile-review": {
    "zh-tw": "Sakura Mobile 評價",
    "zh-cn": "Sakura Mobile 日本 eSIM",
    ko: "사쿠라 모바일",
    th: "รีวิว Sakura Mobile",
  },
  // Added 2026-12-15 (TR01): each market's phrasing for ski travel insurance — 일본 스키 여행자보험
  // (Naver / Google Korea), 日本滑雪 旅遊保險 (Taiwan / Hong Kong), 日本滑雪 旅游保险 (Singapore /
  // Malaysia) and ประกันเดินทาง เล่นสกี ญี่ปุ่น (Thailand).
  // Added 2026-12-17 (TR03): each market's phrasing for a ski day trip from Sapporo — 삿포로 스키장
  // 당일치기 (Naver / Google Korea), 札幌 滑雪一日遊 (Taiwan / Hong Kong), 札幌 滑雪一日游 (Singapore /
  // Malaysia) and ทัวร์สกีซัปโปโร (Thailand).
  "/guides/attractions/sapporo-ski-day-trip": {
    "zh-tw": "札幌滑雪一日遊",
    "zh-cn": "札幌滑雪一日游",
    ko: "삿포로 스키장 당일치기",
    th: "ทัวร์สกีซัปโปโร",
  },
  // Added 2026-12-18 (TR03): each market's phrasing for a Tokyo tea ceremony — 도쿄 다도 체험 (Naver /
  // Google Korea), 東京茶道體驗 (Taiwan / Hong Kong), 东京茶道体验 (Singapore / Malaysia) and
  // พิธีชงชาญี่ปุ่น โตเกียว (Thailand).
  // Added 2026-12-31 (TR01): samurai & ninja experience Tokyo, checked 30 Dec 2026 — 도쿄 사무라이 체험
  // (mai-ko.com ?locale=ko, myrealtrip), 東京武士體驗 (mai-ko.com zh-Hant, livejapan.com/zh-tw), 东京武士体验
  // (mai-ko.com ?locale=zh, GO TOKYO /cn), ประสบการณ์ซามูไร (mai-ko.com ?locale=th, tobu.co.jp/th).
  // Added 2026-12-31 (TR02): sushi making class Tokyo, checked 30 Dec 2026 — 도쿄 스시 만들기 체험 (myrealtrip,
  // triptojapan ko, byfood ko), 東京壽司製作體驗 (byfood zh-tw, livejapan.com/zh-tw), 东京寿司制作体验 (byfood zh,
  // livejapan.com/zh-cn), คลาสทำซูชิ (Thai search results).
  "/guides/attractions/tokyo-sushi-making-class": {
    "zh-tw": "東京壽司製作體驗",
    "zh-cn": "东京寿司制作体验",
    ko: "도쿄 스시 만들기 체험",
    th: "คลาสทำซูชิ",
  },
  // Added 2027-01-01 (TR03): Japan cherry blossom season, checked 31 Dec 2026 — 일본 벚꽃 개화 시기 (livejapan.com/ko,
  // fun-japan.jp/ko), 日本櫻花季 (n.yam.com, funliday.com), 日本樱花季 (global.hk01.com, livejapan.com/zh-cn),
  // ซากุระญี่ปุ่น (hypebeast.com/th, japan.travel/th).
  "/guides/attractions/japan-cherry-blossom-season": {
    "zh-tw": "日本櫻花季",
    "zh-cn": "日本樱花季",
    ko: "일본 벚꽃 개화 시기",
    th: "ซากุระญี่ปุ่น",
  },
  // Added 2027-01-01 (TR01): Yufuin & Beppu day tour from Fukuoka, checked 31 Dec 2026 — 유후인 벳푸 투어
  // (myrealtrip, waug, livejapan.com/ko), 由布院別府一日遊 (livejapan.com/zh-tw, funtime.com.tw), 由布院别府一日游
  // (livejapan.com/zh-cn, funliday.com/cn), ทัวร์ยูฟุอิน เบปปุ (trvlogue.com/th).
  "/guides/attractions/yufuin-beppu-tour-from-fukuoka": {
    "zh-tw": "由布院別府一日遊",
    "zh-cn": "由布院别府一日游",
    ko: "유후인 벳푸 투어",
    th: "ทัวร์ยูฟุอิน เบปปุ",
  },
  // Added 2027-01-01 (TR02): Kansai Airport to Kyoto, checked 31 Dec 2026 — 간사이 공항에서 교토 (trvlogue.com/ko,
  // kr.trip.com), 關西機場到京都 (money101.com.tw, funliday.com), 关西机场到京都 (livejapan.com/zh-cn,
  // ekitan.com/zh-cn), สนามบินคันไซไปเกียวโต (trvlogue.com/th).
  "/guides/transport/kansai-airport-to-kyoto": {
    "zh-tw": "關西機場到京都",
    "zh-cn": "关西机场到京都",
    ko: "간사이 공항에서 교토",
    th: "สนามบินคันไซไปเกียวโต",
  },
  // Added 2027-01-02 (TR01): Osaka to Kyoto, checked 1 Jan 2027 — 오사카에서 교토 (tsunagujapan.com/ko,
  // enjoy-osaka-kyoto-kobe.com/ko, trvlogue.com/ko), 大阪到京都 (vocus.cc, funtime.com.tw; triptojapan.com/zh,
  // todolist-japan.com/zh), โอซาก้าไปเกียวโต (trvlogue.com/th, gltjp.com/th).
  // Tokyo Disney hotels (2 Jan 2027, TR02): 도쿄 디즈니 호텔 (fun-japan.jp/ko, Naver / Google Korea),
  // 東京迪士尼飯店 (vivianexplore.tw, fun-japan.jp/tw), 东京迪士尼酒店 (Singapore / Malaysia wording),
  // โรงแรมโตเกียวดิสนีย์ (fun-japan.jp/th).
  // Sapporo Teine lift ticket (3 Jan 2027, TR03): 삿포로 테이네 (japan.travel/ko, todolist-japan.com/ko),
  // 札幌手稻滑雪場 (livejapan.com/zh-tw, fun-japan.jp/tw), 札幌手稻滑雪场 (Singapore / Malaysia wording),
  // ซัปโปโร เทเนะ (japan.travel/th).
  "/guides/attractions/sapporo-teine-lift-ticket": {
    "zh-tw": "札幌手稻滑雪場",
    "zh-cn": "札幌手稻滑雪场",
    ko: "삿포로 테이네",
    th: "ซัปโปโร เทเนะ",
  },
  // ATMs in Japan (3 Jan 2027, TR02): 일본 ATM 출금 (ana.co.jp/ko, livejapan.com/ko), 日本 ATM 提款
  // (ana.co.jp/zh/tw, livejapan.com/zh-tw), 日本 ATM 取现 (livejapan.com/zh-cn), ถอนเงินที่ญี่ปุ่น (ana.co.jp/th).
  "/guides/money/atms-in-japan": {
    "zh-tw": "日本 ATM 提款",
    "zh-cn": "日本 ATM 取现",
    ko: "일본 ATM 출금",
    th: "ถอนเงินที่ญี่ปุ่น",
  },
  // Contactless payment (2 Jan 2027, TR03): 일본 신용카드 터치결제 (fun-japan.jp/ko, card-gorilla),
  // 信用卡感應支付 (fun-japan.jp/tw and /hk), 非接触式支付 (zh-cn ic-cards-japan term, not 闪付),
  // จ่ายแบบแตะบัตร (fun-japan.jp/th, japan.travel/th).
  "/guides/money/contactless-payment-japan": {
    "zh-tw": "信用卡感應支付",
    "zh-cn": "非接触式支付",
    ko: "신용카드 터치결제",
    th: "จ่ายแบบแตะบัตร",
  },
  "/guides/attractions/tokyo-disney-hotels": {
    "zh-tw": "東京迪士尼飯店",
    "zh-cn": "东京迪士尼酒店",
    ko: "도쿄 디즈니 호텔",
    th: "โรงแรมโตเกียวดิสนีย์",
  },
  "/guides/transport/osaka-to-kyoto": {
    "zh-tw": "大阪到京都",
    "zh-cn": "大阪到京都",
    ko: "오사카에서 교토",
    th: "โอซาก้าไปเกียวโต",
  },
  // Added 2027-01-03 (TR01): getting around Osaka, checked 2 Jan 2027 — 오사카 교통 (japannook.com/ko,
  // tripstore.kr, fun-japan.jp/ko), 大阪交通攻略 (bring-you.info, livejapan.com/zh-tw, hk01.com;
  // bring-you.info/zh-hans, gltjp.com/zh-hans), การเดินทางในโอซาก้า (osaka-info.jp/th, fun-japan.jp/th).
  "/guides/transport/osaka-transportation": {
    "zh-tw": "大阪交通攻略",
    "zh-cn": "大阪交通攻略",
    ko: "오사카 교통",
    th: "การเดินทางในโอซาก้า",
  },
  "/guides/attractions/samurai-ninja-experience-tokyo": {
    "zh-tw": "東京武士體驗",
    "zh-cn": "东京武士体验",
    ko: "도쿄 사무라이 체험",
    th: "ประสบการณ์ซามูไร",
  },
  "/guides/attractions/tea-ceremony-japan": {
    "zh-tw": "東京茶道體驗",
    "zh-cn": "东京茶道体验",
    ko: "도쿄 다도 체험",
    th: "พิธีชงชาญี่ปุ่น โตเกียว",
  },
  // Added 2026-12-19 (TR01): each market's phrasing for a Kyoto tea ceremony — 교토 다도 체험 (Naver /
  // Google Korea), 京都茶道體驗 (Taiwan / Hong Kong), 京都茶道体验 (Singapore / Malaysia) and
  // พิธีชงชา เกียวโต (Thailand).
  "/guides/attractions/kyoto-tea-ceremony": {
    "zh-tw": "京都茶道體驗",
    "zh-cn": "京都茶道体验",
    ko: "교토 다도 체험",
    th: "พิธีชงชา เกียวโต",
  },
  // Added 2026-12-18 (TR02): each market's phrasing for a Sapporo Snow Festival itinerary — 삿포로 눈축제
  // 여행 코스 (Naver / Google Korea), 札幌雪祭行程 (Taiwan / Hong Kong and Singapore / Malaysia) and
  // เทศกาลหิมะซัปโปโร แผนเที่ยว (Thailand); the tours page keeps the dates / tickets terms.
  "/guides/attractions/sapporo-snow-festival-itinerary": {
    "zh-tw": "札幌雪祭行程",
    "zh-cn": "札幌雪祭行程",
    ko: "삿포로 눈축제 여행 코스",
    th: "เทศกาลหิมะซัปโปโร แผนเที่ยว",
  },
  // Added 2026-12-18 (TR01): each market's phrasing for a Kumano Kodo tour — 구마노 고도 투어
  // (Naver / Google Korea), 熊野古道 一日遊 (Taiwan / Hong Kong), 熊野古道 一日游 (Singapore /
  // Malaysia) and คุมาโนะโคโด (Thailand).
  "/guides/attractions/kumano-kodo-tour": {
    "zh-tw": "熊野古道一日遊",
    "zh-cn": "熊野古道一日游",
    ko: "구마노 고도 투어",
    th: "คุมาโนะโคโด",
  },
  // Added 2026-12-17 (TR02): each market's phrasing for a travel card for Japan — 일본 여행 카드 추천
  // (Naver / Google Korea), 日本旅遊 信用卡 推薦 (Taiwan / Hong Kong), 日本旅游 银行卡 推荐 (Singapore /
  // Malaysia) and บัตรเที่ยวญี่ปุ่น บัตรไหนดี (Thailand).
  "/guides/money/best-travel-card-japan": {
    "zh-tw": "日本旅遊信用卡推薦",
    "zh-cn": "日本旅游银行卡推荐",
    ko: "일본 여행 카드 추천",
    th: "บัตรเที่ยวญี่ปุ่น บัตรไหนดี",
  },
  // Added 2026-12-16 (TR02): each market's phrasing for travel insurance for Japan — 일본 여행자 보험
  // 추천 (Naver / Google Korea), 日本旅遊保險推薦 (Taiwan / Hong Kong), 日本旅游保险推荐 (Singapore /
  // Malaysia) and ประกันเดินทางญี่ปุ่น (Thailand).
  // Added 2026-12-29 (TR02): the Kyoto transport phrasing, checked 28 Dec 2026: 교토 교통 / 교토 버스 /
  // 교토 지하철 / 교통패스 (kyoto.travel ko, tsunagujapan ko, gltjp ko), 京都交通攻略 / 京都公車 / 京都地鐵 /
  // 地鐵巴士一日券 (bring-you, watabi), 京都交通攻略 / 京都公交 / 京都地铁 / 地铁巴士一日券 (bring-you 简体,
  // kyoto.travel cn), การเดินทางในเกียวโต / รถบัสเกียวโต / รถไฟใต้ดิน (gltjp th, tsunagujapan th, nomadotravel th).
  "/guides/transport/kyoto-transportation": {
    "zh-tw": "京都交通攻略",
    "zh-cn": "京都交通攻略",
    ko: "교토 교통",
    th: "การเดินทางในเกียวโต",
  },
  // Added 2026-12-29 (TR01): the "where to change money" phrasing, checked 28 Dec 2026: 일본 환전 / 엔화
  // 환전 / 공항 환전소 / ATM 수수료 (japan.travel ko, tsunagujapan ko, JAL ko, tripstore), 換日幣哪裡划算 /
  // 日幣換匯 / 外幣 ATM (supertaste, uptogo, funliday, cashbackisl), 日元兑换 / 日本换钱 / 机场兑换 / ATM 取现
  // (tsunagujapan 简体, extrabux), แลกเงินเยน / แลกเงินที่ญี่ปุ่น / ตู้ ATM / เรทดี (haniseoul th, tsunagujapan th,
  // japan.travel th).
  // Added 2026-12-30 (TR01): the Wise-vs-Revolut phrasing, checked 29 Dec 2026: 와이즈 레볼루트 비교 /
  // 트래블카드 (card-gorilla, tilnote — the two names in Hangul), Wise vs Revolut 日本旅遊 / 多幣卡 (Taiwan,
  // names in Latin letters), Wise 和 Revolut 哪个好 / 多币种卡 (Singapore / Malaysia question form),
  // Wise กับ Revolut (Thailand, names in Latin letters).
  // Added 2026-12-30 (TR02): the eSIM set-up phrasing, checked 29 Dec 2026: 일본 eSIM 설정 방법 (kr.trip.com,
  // japan-wireless kr, holafly ko), 日本 eSIM 設定教學 (Taiwan guides: japan-wireless zt, supertaste, navitime),
  // 日本 eSIM 怎么设置 (question form; japan-wireless zh, ubigi zh), วิธีตั้งค่า eSIM ญี่ปุ่น (Thailand).
  "/guides/esim/how-to-set-up-esim-japan": {
    "zh-tw": "日本 eSIM 設定教學",
    "zh-cn": "日本 eSIM 怎么设置",
    ko: "일본 eSIM 설정 방법",
    th: "วิธีตั้งค่า eSIM ญี่ปุ่น",
  },
  // Added 2026-12-31 (TR03): the Wise-card question, checked 30 Dec 2026: 와이즈 카드 일본 / 세븐일레븐 ATM
  // 수수료 (card-gorilla, okinawaobaksa, myrealtrip — the brand in Hangul), Wise 卡在日本 / 提款 / 手續費 (ANA zh/hk,
  // Expatica zh), Wise 卡在日本能用吗 / 取现 (wise.com/zh-cn help, Expatica zh), บัตร Wise ใช้ที่ญี่ปุ่น (Thai results).
  "/guides/money/wise-card-japan": {
    "zh-tw": "Wise 卡在日本",
    "zh-cn": "Wise 卡在日本能用吗",
    ko: "와이즈 카드 일본",
    th: "บัตร Wise ใช้ที่ญี่ปุ่น",
  },
  "/guides/money/wise-vs-revolut-japan": {
    "zh-tw": "Wise vs Revolut 日本旅遊",
    "zh-cn": "Wise 和 Revolut 哪个好",
    ko: "와이즈 레볼루트 비교",
    th: "Wise กับ Revolut",
  },
  "/guides/money/currency-exchange-japan": {
    "zh-tw": "換日幣哪裡划算",
    "zh-cn": "日元兑换",
    ko: "일본 환전",
    th: "แลกเงินเยน",
  },
  // Added 2026-12-28 (TR01): the trip-cost / budget-per-day phrasing, checked 27 Dec 2026: 일본 여행 경비 /
  // 하루 예산 (japannook, tripstore, japantripcost ko), 日本自由行預算一天多少 / 日本旅遊費用 (money101,
  // livejapan, funliday), 去日本旅游要多少钱 / 日本旅游预算 (japantripcost zh, JAL 简体), เที่ยวญี่ปุ่น งบเท่าไหร่
  // (roafly th, haniseoul th).
  "/guides/money/japan-travel-budget": {
    "zh-tw": "日本自由行預算一天多少",
    "zh-cn": "去日本旅游要多少钱",
    ko: "일본 여행 경비 하루 얼마",
    th: "เที่ยวญี่ปุ่น งบเท่าไหร่",
  },
  // Added 2026-12-27 (TR01): the "is it needed" phrasing, checked 26 Dec 2026: 일본 여행자보험 꼭 필요할까 /
  // 필수 (brunch, kmoney101), 旅平險 需要保嗎 (funliday), 去日本旅游需要买旅游保险吗, ประกันเดินทางญี่ปุ่น
  // จำเป็นไหม (trip.com th, dailynews).
  "/guides/money/japan-travel-insurance": {
    "zh-tw": "日本旅遊旅平險需要保嗎",
    "zh-cn": "去日本旅游需要买旅游保险吗",
    ko: "일본 여행자보험 꼭 필요할까",
    th: "ประกันเดินทางญี่ปุ่น จำเป็นไหม",
  },
  "/guides/money/best-travel-insurance-japan": {
    "zh-tw": "日本旅遊保險推薦",
    "zh-cn": "日本旅游保险推荐",
    ko: "일본 여행자 보험 추천",
    th: "ประกันเดินทางญี่ปุ่น",
  },
  "/guides/money/japan-ski-travel-insurance": {
    "zh-tw": "日本滑雪 旅遊保險",
    // 2026-12-23 (C01): GSC landed on "滑雪 保险" / "日本滑雪保險推薦", so the zh-cn title now leads with 日本滑雪保险推荐.
    "zh-cn": "日本滑雪保险",
    ko: "일본 스키 여행자보험",
    th: "ประกันเดินทาง เล่นสกี ญี่ปุ่น",
  },
  "/guides/esim/japan-airport-sim-cards": {
    "zh-tw": "成田機場 SIM 卡",
    "zh-cn": "成田机场 SIM 卡",
    ko: "나리타 공항 유심",
    th: "สนามบินนาริตะ",
  },
  // Added 2026-12-06 (TR02): the generic "Tokyo observation deck" term as each market writes it —
  // 도쿄 전망대 (livejapan.com/ko a0005266 "도쿄 전망대 추천", trvlogue.com/ko "도쿄 전망대 비교"),
  // 東京展望台 (uptogo.com.tw/旅遊/東京展望台, funtime.com.tw), 东京观景台 (snowmonkeyresorts.com/zh-hans
  // "东京最佳观景台", gotokyo.org/cn), จุดชมวิวโตเกียว (gotokyo.org/th best-views guide).
  "/guides/attractions/tokyo-observation-decks": {
    "zh-tw": "東京展望台",
    "zh-cn": "东京观景台",
    ko: "도쿄 전망대",
    th: "จุดชมวิวโตเกียว",
  },
  // Added 2026-12-23 (TR01, jtk-20261224): Hirakata Park as Keihan's own pages and the market results
  // write it — 히라카타 파크 (keihan.co.jp/travel/kr, pelago ko, trazy ko), 枚方公園 / 枚方公园 (the term
  // keihan.co.jp/travel/tw and /cn results, osaka-info tw and gltjp come back under) and the Latin
  // Hirakata Park in Thai results.
  "/guides/attractions/hirakata-park-tickets": {
    "zh-tw": "枚方公園門票",
    "zh-cn": "枚方公园门票",
    ko: "히라카타 파크 입장권",
    th: "Hirakata Park",
  },
  // Added 2026-12-23 (TR02, jtk-20261224): Fujiten Snow Resort as the market results write it — 후지텐 스노우
  // 리조트 (livejapan ko, haveagood-holiday ko), 富士天滑雪場 / 富士天滑雪场 with 纜車票 / 缆车票 (gltjp zh-hant,
  // watabi, fun-japan tw; gltjp zh-hans, haveagood-holiday zh-CN) and the Latin Fujiten Snow Resort in Thai (fun-japan th).
  "/guides/attractions/fujiten-lift-ticket": {
    "zh-tw": "富士天滑雪場纜車票",
    "zh-cn": "富士天滑雪场缆车票",
    ko: "후지텐 스노우 리조트",
    th: "Fujiten Snow Resort",
  },
  // Added 2026-12-24 (TR03, jtk-20261225): Shiga Kogen as the market results write it — 시가고원 스키장
  // (princehotels ko), 志賀高原 / 志贺高原 (princehotels zh-hant / zh-hans, watabi, ctrip) and Shiga Kogen kept
  // in English in Thai results.
  "/guides/attractions/shiga-kogen-lift-ticket": {
    "zh-tw": "志賀高原",
    "zh-cn": "志贺高原",
    ko: "시가고원 스키장",
    th: "Shiga Kogen",
  },
  // Added 2026-12-24 (TR01, jtk-20261225): Mt. Fuji Panoramic Ropeway as the market results write it — 후지산
  // 파노라마 로프웨이 (gltjp ko, japan.travel ko, livejapan ko), 富士山全景纜車 / 富士山全景缆车 (gltjp zh-hant,
  // japan.travel tw, bring-you; gltjp zh-hans, bring-you zh-hans) and กระเช้าลอยฟ้า in Thai (japan.travel th, gltjp th).
  "/guides/attractions/mt-fuji-panoramic-ropeway-tickets": {
    "zh-tw": "富士山全景纜車",
    "zh-cn": "富士山全景缆车",
    ko: "후지산 파노라마 로프웨이",
    th: "กระเช้าลอยฟ้า",
  },
  // Added 2026-12-23 (TR03, jtk-20261224): booking Shinkansen tickets online as each market searches it —
  // 신칸센 예약 방법 (Korea), 新幹線訂票 (Taiwan / Hong Kong), 新干线订票 (Singapore / Malaysia) and
  // จองตั๋วชินคันเซ็น (Thailand).
  "/guides/transport/how-to-book-shinkansen-tickets-online": {
    "zh-tw": "新幹線訂票",
    "zh-cn": "新干线订票",
    ko: "신칸센 예약 방법",
    th: "จองตั๋วชินคันเซ็น",
  },
};

/** Klook's own locale path each edition must link. */
const KLOOK_PREFIX = {
  "zh-tw": "https://www.klook.com/zh-TW/",
  "zh-cn": "https://www.klook.com/zh-CN/",
  ko: "https://www.klook.com/ko/",
  th: "https://www.klook.com/th/",
};

const failures = [];
const fail = (msg) => failures.push(msg);

function html(route) {
  const file = path.join(BUILD, `${route === "/" ? "index" : route.replace(/^\//, "")}.html`);
  if (!fs.existsSync(file)) {
    fail(`no built HTML for ${route} (looked for ${path.relative(process.cwd(), file)})`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function checkHreflang(route, markup) {
  for (const { hreflang, href } of hreflangAlternates(route)) {
    const re = new RegExp(`rel="alternate"\\s+hreflang="${escape(hreflang)}"\\s+href="${escape(href)}"`, "i");
    if (!re.test(markup)) fail(`${route}: missing hreflang ${hreflang} -> ${href}`);
  }
}

let checked = 0;

for (const page of PAGE_GROUPS) {
  // 1. Reciprocity: every side of the group emits the same set.
  const en = html(page.en);
  if (en) checkHreflang(page.en, en);

  for (const locale of TRANSLATED_LOCALES) {
    const route = routeOf(page, locale);
    if (!route) continue; // this edition does not have this page
    const markup = html(route);
    if (!markup) continue;
    checkHreflang(route, markup);

    // 2. The title carries this edition's search term.
    // React escapes "&" as "&amp;" in the built <title> (JR West's 關西&北陸地區鐵路周遊券), so decode it first.
    const title = ((markup.match(/<title[^>]*>([^<]*)<\/title>/) || [])[1] || "").replace(/&amp;/g, "&");
    const term = (SEARCH_TERMS[page.en] || {})[locale];
    if (!term) fail(`${route}: no ${locale} search term declared in scripts/check-i18n.js`);
    else if (!title.includes(term)) fail(`${route}: title lacks "${term}" — got "${title}"`);

    // 3. Language and canonical.
    const lang = (markup.match(/<html\s+lang="([^"]+)"/) || [])[1];
    if (lang !== HTML_LANG[locale]) {
      fail(`${route}: <html lang> is "${lang}", expected ${HTML_LANG[locale]}`);
    }
    if (!markup.includes(`rel="canonical" href="${absoluteUrl(route)}"`)) {
      fail(`${route}: canonical does not point at itself`);
    }

    // 4. Klook links: this edition's locale path, our aid, and rel="sponsored noopener".
    //
    // Since 27 Oct 2026 every Klook link is an affiliate.klook.com/redirect URL
    // carrying the page's own `aff_adid`, with the product in `k_site` (see
    // lib/klook-adids.ts). The product is what this check is about, so the
    // locale test reads k_site; `aid=119070` is on the redirect itself.
    const urls = [...markup.matchAll(/href="(https:\/\/[^"]*klook[^"]*)"/g)].map((m) =>
      m[1].replace(/&amp;/g, "&"),
    );
    if (urls.length === 0) fail(`${route}: no Klook link on the page at all`);
    for (const url of new Set(urls)) {
      const kSite = (url.match(/[?&]k_site=([^&]+)/) || [])[1];
      const product = kSite ? decodeURIComponent(kSite) : url;
      if (!product.startsWith(KLOOK_PREFIX[locale])) {
        fail(`${route}: Klook link not ${locale} — ${product}`);
      }
      if (!url.includes("aid=119070")) fail(`${route}: Klook link missing aid=119070 — ${url}`);
    }
    const anchors = [...markup.matchAll(/<a\s[^>]*href="https:\/\/[^"]*klook\.com[^"]*"[^>]*>/g)].map((m) => m[0]);
    for (const anchor of anchors) {
      // Token check, not an exact string: since 17 Nov 2026 (P01) the rel also carries
      // "nofollow", e.g. rel="sponsored nofollow noopener".
      const rel = (anchor.match(/rel="([^"]*)"/) || [])[1] || "";
      const tokens = rel.split(/\s+/);
      if (!tokens.includes("sponsored") || !tokens.includes("noopener")) {
        fail(`${route}: Klook anchor without rel="sponsored noopener" — ${anchor.slice(0, 140)}`);
      }
    }

    checked++;
    console.log(`✓ ${route} — ${new Set(urls).size} Klook product link(s), title: ${title}`);
  }
}

/** Every translated route the site publishes, in group order. */
const translatedRoutes = PAGE_GROUPS.flatMap((page) =>
  TRANSLATED_LOCALES.map((locale) => routeOf(page, locale)).filter(Boolean),
);

// The sitemap has to cross-reference every side too.
const sitemap = fs.readFileSync(path.join(__dirname, "..", "public", "sitemap.xml"), "utf8");
if (!sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"')) fail("sitemap: missing xhtml namespace");
for (const page of PAGE_GROUPS) {
  for (const route of [page.en, ...TRANSLATED_LOCALES.map((l) => routeOf(page, l)).filter(Boolean)]) {
    for (const { hreflang, href } of hreflangAlternates(route)) {
      if (!sitemap.includes(`<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`)) {
        fail(`sitemap: ${route} missing alternate ${hreflang}`);
      }
    }
    if (!sitemap.includes(`<loc>${absoluteUrl(route)}</loc>`)) fail(`sitemap: ${route} not listed`);
  }
}

// llms.txt has to list every translated page.
const llms = fs.readFileSync(path.join(__dirname, "..", "public", "llms.txt"), "utf8");
for (const route of translatedRoutes) {
  if (!llms.includes(absoluteUrl(route))) fail(`llms.txt: ${route} not listed`);
}

// ---------------------------------------------------------------------------
// 5. Parity with the English page (added 2026-11-01, task jtk-20261101-A15).
//
// The translated articles had drifted into shortened versions of the English ones —
// /ko/…/shibuya-sky-tickets was 405 lines against 848, with no KlookTourPicks, one of
// two KlookTripPrep blocks, no GetYourGuide button and 7 Klook links against 15 — so a
// reader who switched language lost both content and the links that pay. For every
// translated article this lists the ones that do not carry:
//
//   a. the same number of <h2> sections as the English page (built HTML);
//   b. KlookTourPicks and KlookTripPrep wherever the English page has them (source);
//   c. at least 80% of the English page's Klook links (built HTML anchors).
//
// Warn-only, like check-klook-adids and check-meta-length: it prints the list and
// never changes the exit code. Hubs are skipped — the language entry pages (A14) and
// /guides/attractions, whose English side is a generated index of English-only
// articles rather than an article to mirror.
// ---------------------------------------------------------------------------
const PARITY_SKIP = new Set(["/", "/guides/attractions"]);
const PARITY_COMPONENTS = ["KlookTourPicks", "KlookTripPrep"];
const PAGES_DIR = path.join(__dirname, "..", "pages");

function sourceOf(route) {
  for (const file of [path.join(PAGES_DIR, `${route}.tsx`), path.join(PAGES_DIR, route, "index.tsx")]) {
    if (fs.existsSync(file)) return fs.readFileSync(file, "utf8");
  }
  return "";
}
const h2Count = (markup) => (markup.match(/<h2[\s>]/g) || []).length;
const klookCount = (markup) => (markup.match(/<a\s[^>]*href="[^"]*klook\.com[^"]*"/g) || []).length;

const parityGaps = [];
let parityChecked = 0;
for (const page of PAGE_GROUPS) {
  if (PARITY_SKIP.has(page.en)) continue;
  const enFile = path.join(BUILD, `${page.en.replace(/^\//, "")}.html`);
  if (!fs.existsSync(enFile)) continue;
  const enMarkup = fs.readFileSync(enFile, "utf8");
  const enSource = sourceOf(page.en);
  const enH2 = h2Count(enMarkup);
  const enKlook = klookCount(enMarkup);

  for (const locale of TRANSLATED_LOCALES) {
    const route = routeOf(page, locale);
    if (!route) continue;
    const file = path.join(BUILD, `${route.replace(/^\//, "")}.html`);
    if (!fs.existsSync(file)) continue;
    const markup = fs.readFileSync(file, "utf8");
    const source = sourceOf(route);
    const gaps = [];
    const h2 = h2Count(markup);
    if (h2 !== enH2) gaps.push(`h2 ${h2} vs English ${enH2}`);
    for (const c of PARITY_COMPONENTS) {
      const re = new RegExp(`<${c}[\\s>/]`);
      if (re.test(enSource) && !re.test(source)) gaps.push(`no ${c}`);
    }
    const klook = klookCount(markup);
    if (klook < Math.ceil(enKlook * 0.8)) gaps.push(`Klook links ${klook} vs English ${enKlook} (< 80%)`);
    parityChecked++;
    if (gaps.length) parityGaps.push(`${route}: ${gaps.join("; ")}`);
  }
}

console.log(`\nParity with English: ${parityChecked} translated articles checked (h2 count, KlookTourPicks/KlookTripPrep, Klook links >= 80%)`);
if (parityGaps.length) {
  console.warn(`! ${parityGaps.length} translated page(s) fall short of their English page:`);
  for (const gap of parityGaps) console.warn(`  - ${gap}`);
} else {
  console.log("✓ every translated article matches its English page's sections and revenue blocks");
}

if (failures.length) {
  console.error(`\ni18n check: ${failures.length} failure(s)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(
  `\ni18n check: ${checked} translated pages across ${TRANSLATED_LOCALES.length} editions OK — ` +
    "hreflang, titles, canonicals, Klook locales, sitemap, llms.txt",
);
