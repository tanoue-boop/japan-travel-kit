/**
 * The site's locales, and the English ↔ translation groups.
 *
 * Added 2026-10-20 with the first ten Traditional Chinese pages. Taiwan and Hong
 * Kong are near the top of Japan's inbound arrivals, Google is the search engine
 * there, and Klook is already the booking route those readers use — so the trial
 * is the same ten highest-earning English entry pages, translated, with the
 * English URLs left exactly as they were.
 *
 * Extended the same day with 简体中文 under /zh-cn. Chinese is published as a
 * Traditional/Simplified set rather than one script: the readers this edition is
 * for are the Chinese communities of Singapore and Malaysia and Chinese speakers
 * living outside the mainland — all of them on Google, most of them already
 * holding a Klook account — and they read Simplified, not Taiwan's Traditional.
 * The two editions are separate pages rather than one page plus a converter,
 * because the vocabulary differs and not only the characters: 流量卡 / eSIM where
 * Taiwan says 網卡, 一日游 where Taiwan says 一日遊, 快速通行证 for USJ's Express
 * Pass where Taiwan says 快速通關.
 *
 * Extended again 2026-10-21 with 한국어 under /ko and ไทย under /th — the second
 * language wave. Korea and Thailand are the first and fourth largest inbound
 * markets for Japan, both on Google, and Klook has full ko and th storefronts, so
 * the mechanism is the one above with no new moving parts. These two are a
 * five-page trial rather than ten: the highest-earning entry pages only
 * (Shibuya Sky, Tokyo Disney, USJ, teamLab Planets, the eSIM comparison). The
 * Chinese editions keep all ten, so a group can now be any subset of locales —
 * see `hreflangAlternates`, which emits only the sides that exist.
 *
 * Structure: a translated page lives at its locale prefix + the English route, as
 * a real file under `pages/<prefix>/`, rather than through next.config's `i18n`
 * option. See the note on LOCALE_PREFIX for why.
 *
 * This module is the one list of groups. It is read by:
 *
 *   - components/Hreflang.tsx — the <link rel="alternate"> set on every side
 *   - components/Header.tsx / Footer.tsx — the language switch, on every page since
 *     2026-10-21: the translation where there is one, that edition's entry page
 *     where there is not
 *   - components/LanguageNotice.tsx — the client-side "this page is also in …" bar
 *   - components/IntlChrome.tsx / IntlSeo.tsx — which language the shared
 *     furniture renders in
 *   - scripts/generate-sitemap.js — the <xhtml:link> cross-references
 *   - scripts/generate-llms-txt.js — the per-edition sections
 *   - scripts/check-i18n.js — the post-build audit of all of the above
 *
 * It is plain data and plain functions (no JSX), so the build scripts can require
 * it through scripts/require-ts.js.
 */
import { SITE_URL } from "./structured-data";

export type Locale = "en" | "zh-tw" | "zh-cn" | "ko" | "th";

/** Every locale that is a translation of English — i.e. everything with a prefix. */
export type TranslatedLocale = Exclude<Locale, "en">;

/** The two Chinese editions. Everything script-dependent is keyed by this. */
export type ZhLocale = "zh-tw" | "zh-cn";

/** The language the site was written in, and what x-default points at. */
export const DEFAULT_LOCALE: Locale = "en";

/** Every locale, English first — the order the switch and the hreflang set use. */
export const LOCALES: Locale[] = ["en", "zh-tw", "zh-cn", "ko", "th"];

/** The translated editions, in the order they were launched. */
export const TRANSLATED_LOCALES: TranslatedLocale[] = ["zh-tw", "zh-cn", "ko", "th"];

/**
 * URL prefix for each translated edition.
 *
 * Chosen over next.config's `i18n` sub-path routing because that option makes
 * *every* route exist under *every* locale: all 74 English pages would also answer
 * on /zh-tw/…, /zh-cn/…, /ko/… and /th/… and serve English, which is hundreds of
 * duplicate URLs for the thirty pages we have actually translated. Real files
 * under pages/<prefix>/ create exactly the routes that exist, and because
 * scripts/generate-sitemap.js and lib/page-dates.js both work by walking pages/ and
 * mapping file → route, they pick new pages up with no change to how either
 * resolves a route or a lastmod date.
 */
export const LOCALE_PREFIX: Record<TranslatedLocale, string> = {
  "zh-tw": "/zh-tw",
  "zh-cn": "/zh-cn",
  ko: "/ko",
  th: "/th",
};

/**
 * hreflang values each locale is published under.
 *
 * The Traditional pages are written in Taiwanese Traditional Chinese and serve Hong
 * Kong readers too, so one page carries both regional tags rather than pretending to
 * a Hong Kong edition. The Simplified pages carry the script-only `zh-Hans` plus
 * `zh-Hans-SG`: Singapore is the single largest audience for this edition and worth
 * naming, while every other Simplified-reading region falls through to `zh-Hans`.
 * Korean and Thai each get one region tag — `ko-KR` and `th-TH` — because that is
 * where effectively all of their readers are, and a bare `ko` would also claim the
 * Korean speakers of China and Japan, who are not who these pages are written for.
 */
export const HREFLANG: Record<Locale, string[]> = {
  en: ["en"],
  "zh-tw": ["zh-Hant-TW", "zh-Hant-HK"],
  "zh-cn": ["zh-Hans", "zh-Hans-SG"],
  ko: ["ko-KR"],
  th: ["th-TH"],
};

/**
 * `lang` attribute for <html>.
 *
 * Chinese needs the script subtag, because Traditional and Simplified are the same
 * language in two scripts and a bare `zh` would tell a browser or a screen reader
 * nothing useful. Korean and Thai have no such split, so they get the plain
 * language tag — the region lives in hreflang, which is where it means something.
 */
export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  "zh-tw": "zh-Hant-TW",
  "zh-cn": "zh-Hans",
  ko: "ko",
  th: "th",
};

/** JSON-LD `inLanguage`. */
export const JSONLD_LANG: Record<Locale, string> = {
  en: "en",
  "zh-tw": "zh-Hant-TW",
  "zh-cn": "zh-Hans",
  ko: "ko",
  th: "th",
};

/** Open Graph `og:locale`. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  "zh-tw": "zh_TW",
  "zh-cn": "zh_CN",
  ko: "ko_KR",
  th: "th_TH",
};

/** The name each language calls itself, for the language switch. */
export const LOCALE_NAME: Record<Locale, string> = {
  en: "English",
  "zh-tw": "繁體中文",
  "zh-cn": "简体中文",
  ko: "한국어",
  th: "ไทย",
};

/**
 * Each edition's entry page — where the language switch sends a reader when the page
 * they are on has no translation, and where that edition's logo and breadcrumbs go.
 *
 * Added 2026-10-21 (task jtk-20261021-A04). Until then only the ten translated pages
 * offered a way into another language, so a reader who landed on the English home
 * page — or on any of the sixty-odd English-only articles — had no route into 繁體中文
 * at all. These four pages are that route: one per edition, listing everything that
 * edition has, so the switch always has somewhere real to point.
 */
export const LOCALE_HOME: Record<Locale, string> = {
  en: "/",
  "zh-tw": "/zh-tw",
  "zh-cn": "/zh-cn",
  ko: "/ko",
  th: "/th",
};

export type TranslatedPage = {
  /** English route. Unchanged by the translations. */
  en: string;
  /**
   * Traditional Chinese route — LOCALE_PREFIX["zh-tw"] + the English route. Optional since
   * 2026-12-18 (task jtk-20261218-01), when the first Korean-only page (osaka-go-kart) was added;
   * the six zh fields are all set or all absent.
   */
  zhTw?: string;
  /**
   * The 繁體中文 page's full heading — what the language entry pages print on that
   * page's card, and the <title> of the entry pages themselves.
   *
   * Since 2026-10-28 it is no longer the article's own <title>: the article pages hold
   * a shorter string that fits the 35-character budget in scripts/check-meta-length.js.
   * Both still lead with the same search term, which scripts/check-i18n.js asserts.
   */
  zhTitle?: string;
  /** Short 繁體中文 label, for the nav, the footer and llms.txt. */
  zhLabel?: string;
  /** Simplified Chinese route — LOCALE_PREFIX["zh-cn"] + the English route. */
  zhCn?: string;
  /** The 简体中文 page's full heading — see zhTitle. */
  zhCnTitle?: string;
  /** Short 简体中文 label. */
  zhCnLabel?: string;
  /** Korean route, on the pages that have one — eight of twelve since 2026-11-01. */
  ko?: string;
  koTitle?: string;
  koLabel?: string;
  /** Thai route, on the pages that have one — eight of twelve since 2026-11-01. */
  th?: string;
  thTitle?: string;
  thLabel?: string;
};

/**
 * The translated guide set, in the order the pages were picked: by revenue and
 * clicks, with the Things to Do hub last because it is the category entry point
 * rather than an article. Ten rows until 2026-11-01, twelve since. Adding a page
 * to an edition means adding its file under pages/<prefix>/, the three fields
 * here, and the edition's search term in scripts/check-i18n.js — nothing else.
 *
 * The titles are not conversions of each other. Each carries the phrase its own
 * readers type into Google, checked against live results in that language before
 * being written in: 澀谷SKY 門票 against 涩谷SKY 门票 against 시부야 스카이 예약
 * against ตั๋ว Shibuya Sky; 快速通關 against 快速通行证 against 익스프레스 패스
 * against Express Pass.
 *
 * Korean and Thai exist on eight of the twelve rows. The missing ones are left absent
 * rather than pointed at English: a page that does not exist in a language must not
 * appear in that language's hreflang set or its sitemap alternates.
 */
export const TRANSLATED_PAGES: TranslatedPage[] = [
  {
    en: "/guides/attractions/shibuya-sky-tickets",
    zhTw: "/zh-tw/guides/attractions/shibuya-sky-tickets",
    zhTitle: "澀谷SKY 門票（2026）：票價、最佳時段與預約方式",
    zhLabel: "澀谷SKY 門票",
    zhCn: "/zh-cn/guides/attractions/shibuya-sky-tickets",
    zhCnTitle: "涩谷SKY门票 2026：价格・预约时间・日落时段",
    zhCnLabel: "SHIBUYA SKY 门票",
    ko: "/ko/guides/attractions/shibuya-sky-tickets",
    koTitle: "시부야 스카이 예약(2026): 티켓 가격, 추천 시간대, 예약 방법",
    koLabel: "시부야 스카이 예약",
    th: "/th/guides/attractions/shibuya-sky-tickets",
    thTitle: "ตั๋ว Shibuya Sky (2026): ราคา รอบเวลาที่ควรไป และวิธีจอง",
    thLabel: "ตั๋ว Shibuya Sky",
  },
  // Added 2026-12-06 (task jtk-20261206-TR02): Tokyo observation deck comparison (English page
  // 844 GSC impressions in 28 days; the hub between shibuya-sky-tickets and tokyo-skytree-tickets).
  // Titles lead with each market's generic term: 도쿄 전망대 (livejapan ko, trvlogue ko), 東京展望台
  // (uptogo.com.tw, funtime.com.tw), 东京观景台 (snowmonkeyresorts zh-hans, gotokyo cn), จุดชมวิวโตเกียว
  // (gotokyo th).
  {
    en: "/guides/attractions/tokyo-observation-decks",
    zhTw: "/zh-tw/guides/attractions/tokyo-observation-decks",
    zhTitle: "東京展望台推薦 2026：澀谷 SKY、晴空塔、東京鐵塔比較",
    zhLabel: "東京展望台比較",
    zhCn: "/zh-cn/guides/attractions/tokyo-observation-decks",
    zhCnTitle: "东京观景台推荐 2026：涩谷SKY、晴空塔、东京塔比较",
    zhCnLabel: "东京观景台比较",
    ko: "/ko/guides/attractions/tokyo-observation-decks",
    koTitle: "도쿄 전망대 추천 2026: 시부야 스카이 vs 스카이트리 vs 도쿄 타워",
    koLabel: "도쿄 전망대 비교",
    th: "/th/guides/attractions/tokyo-observation-decks",
    thTitle: "จุดชมวิวโตเกียว 2026: Shibuya Sky vs Skytree vs Tokyo Tower",
    thLabel: "จุดชมวิวโตเกียว",
  },
  {
    en: "/guides/attractions/teamlab-borderless-tickets",
    zhTw: "/zh-tw/guides/attractions/teamlab-borderless-tickets",
    zhTitle: "teamLab 無界 門票 2026：¥3,400–¥5,800 預約",
    zhLabel: "teamLab 無界 門票",
    zhCn: "/zh-cn/guides/attractions/teamlab-borderless-tickets",
    zhCnTitle: "teamLab 无界美术馆门票：¥3,400–¥5,800、预约方法",
    zhCnLabel: "teamLab 无界 门票",
    // Korean and Thai added 2026-11-01: a Borderless booking came through the
    // Korean edition of the Planets page on 25 October, so the museum it spends
    // half its comparison table on now has a page of its own in both.
    ko: "/ko/guides/attractions/teamlab-borderless-tickets",
    koTitle: "팀랩 보더리스 티켓 2026: ¥3,400~¥5,800·예약",
    koLabel: "팀랩 보더리스 티켓",
    th: "/th/guides/attractions/teamlab-borderless-tickets",
    thTitle: "ตั๋ว teamLab Borderless ¥3,400–¥5,800",
    thLabel: "ตั๋ว teamLab Borderless",
  },
  // Split 2026-11-06 (task jtk-20261106-A24): Planets has its own page and the old URL
  // answers "which of the two teamLab museums". Planets search terms belong to the first.
  {
    en: "/guides/attractions/teamlab-planets-tickets",
    zhTw: "/zh-tw/guides/attractions/teamlab-planets-tickets",
    zhTitle: "teamLab Planets 門票依日期 ¥3,600～¥5,800",
    zhLabel: "teamLab Planets 門票",
    zhCn: "/zh-cn/guides/attractions/teamlab-planets-tickets",
    zhCnTitle: "teamLab Planets 门票按日期 ¥3,600～¥5,800",
    zhCnLabel: "teamLab Planets 门票",
    ko: "/ko/guides/attractions/teamlab-planets-tickets",
    koTitle: "팀랩 플래닛 예약 2026: 날짜별 ¥3,600~¥5,800",
    koLabel: "팀랩 플래닛 예약",
    th: "/th/guides/attractions/teamlab-planets-tickets",
    thTitle: "ตั๋ว teamLab Planets ¥3,600–¥5,800",
    thLabel: "ตั๋ว teamLab Planets",
  },
  {
    en: "/guides/attractions/teamlab-tokyo-tickets",
    zhTw: "/zh-tw/guides/attractions/teamlab-tokyo-tickets",
    zhTitle: "東京teamLab門票：Planets vs Borderless比較",
    zhLabel: "東京 teamLab 門票",
    zhCn: "/zh-cn/guides/attractions/teamlab-tokyo-tickets",
    zhCnTitle: "teamLab 东京门票：Planets vs 麻布台无界 选哪个",
    zhCnLabel: "teamLab Planets 与无界对比",
    ko: "/ko/guides/attractions/teamlab-tokyo-tickets",
    koTitle: "팀랩 플래닛 보더리스 비교: 도쿄 팀랩 티켓 어디를 예약할까",
    koLabel: "팀랩 플래닛 vs 보더리스",
    th: "/th/guides/attractions/teamlab-tokyo-tickets",
    thTitle: "teamLab Planets หรือ Borderless",
    thLabel: "teamLab Planets หรือ Borderless",
  },
  {
    en: "/guides/attractions/tokyo-disney-tickets",
    zhTw: "/zh-tw/guides/attractions/tokyo-disney-tickets",
    zhTitle: "東京迪士尼門票（2026）：樂園與海洋怎麼買、怎麼選",
    zhLabel: "東京迪士尼門票",
    zhCn: "/zh-cn/guides/attractions/tokyo-disney-tickets",
    zhCnTitle: "东京迪士尼门票（2026）：迪士尼乐园与迪士尼海洋怎么选、怎么买",
    zhCnLabel: "东京迪士尼门票",
    ko: "/ko/guides/attractions/tokyo-disney-tickets",
    koTitle: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법",
    koLabel: "도쿄 디즈니 티켓",
    th: "/th/guides/attractions/tokyo-disney-tickets",
    thTitle: "ตั๋วดิสนีย์แลนด์โตเกียว (2026): บัตรระบุวัน และเลือกแลนด์หรือซี",
    thLabel: "ตั๋วดิสนีย์แลนด์โตเกียว",
  },
  // Added 2026-12-12 (task jtk-20261212-TR01): Tokyo DisneySea on its own (a Klook Disney booking from
  // MY / Simplified Chinese on 9 Dec 2026). Titles lead with the park as each market searches it:
  // 도쿄 디즈니씨 티켓 (Naver / Google Korea), 東京迪士尼海洋門票 (Taiwan, Hong Kong), 东京迪士尼海洋门票
  // (Singapore, Malaysia), ตั๋วโตเกียวดิสนีย์ซี (Tokyo DisneySea) (Thailand); park names as the resort's
  // own kr / tc / sc pages write them.
  {
    en: "/guides/attractions/tokyo-disneysea-tickets",
    zhTw: "/zh-tw/guides/attractions/tokyo-disneysea-tickets",
    zhTitle: "東京迪士尼海洋門票 2026：價格、購買方式與最便宜日期",
    zhLabel: "東京迪士尼海洋門票",
    zhCn: "/zh-cn/guides/attractions/tokyo-disneysea-tickets",
    zhCnTitle: "东京迪士尼海洋门票 2026：价格、购买方法与最便宜的日期",
    zhCnLabel: "东京迪士尼海洋门票",
    ko: "/ko/guides/attractions/tokyo-disneysea-tickets",
    koTitle: "도쿄 디즈니씨 티켓 2026: 가격·예매 방법·저렴한 날",
    koLabel: "도쿄 디즈니씨 티켓",
    th: "/th/guides/attractions/tokyo-disneysea-tickets",
    thTitle: "ตั๋วโตเกียวดิสนีย์ซี (Tokyo DisneySea) 2026: ราคา วิธีซื้อ",
    thLabel: "ตั๋วโตเกียวดิสนีย์ซี",
  },
  {
    en: "/guides/attractions/usj-tickets-express-pass",
    zhTw: "/zh-tw/guides/attractions/usj-tickets-express-pass",
    zhTitle: "日本環球影城門票與快速通關（2026）：該買哪一種",
    zhLabel: "日本環球影城門票",
    zhCn: "/zh-cn/guides/attractions/usj-tickets-express-pass",
    zhCnTitle: "日本环球影城快速通关 2026：价格・种类・怎么买",
    zhCnLabel: "日本环球影城门票",
    ko: "/ko/guides/attractions/usj-tickets-express-pass",
    koTitle: "유니버셜 스튜디오 재팬 익스프레스 패스 2026 가격·종류",
    koLabel: "USJ 익스프레스 패스",
    th: "/th/guides/attractions/usj-tickets-express-pass",
    thTitle: "บัตร USJ และ Express Pass USJ (2026): ควรซื้อแบบไหน",
    thLabel: "Express Pass USJ",
  },
  // Added 2026-11-01. Both English pages converted in the week to 1 November —
  // Skytree on 29 October, the Dotonbori cruise on 27 — and both are in all four
  // editions rather than the Chinese pair only, because the translated clicks
  // that week were Korean and Thai as much as Chinese.
  {
    en: "/guides/attractions/tokyo-skytree-tickets",
    zhTw: "/zh-tw/guides/attractions/tokyo-skytree-tickets",
    zhTitle: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選",
    zhLabel: "東京晴空塔門票",
    zhCn: "/zh-cn/guides/attractions/tokyo-skytree-tickets",
    zhCnTitle: "东京晴空塔门票（2026）：票价、350 米与 450 米观景台怎么选",
    zhCnLabel: "东京晴空塔门票",
    ko: "/ko/guides/attractions/tokyo-skytree-tickets",
    koTitle: "도쿄 스카이트리 티켓(2026): 요금과 플로어 350·450 선택",
    koLabel: "도쿄 스카이트리 티켓",
    th: "/th/guides/attractions/tokyo-skytree-tickets",
    thTitle: "ตั๋ว Tokyo Skytree (2026): ราคา และเลือกชั้น 350 หรือ 450",
    thLabel: "ตั๋ว Tokyo Skytree",
  },
  {
    en: "/guides/attractions/dotonbori-river-cruise",
    zhTw: "/zh-tw/guides/attractions/dotonbori-river-cruise",
    zhTitle: "道頓堀遊船多少錢？2026 成人¥2,000・約20分鐘",
    zhLabel: "道頓堀遊船",
    zhCn: "/zh-cn/guides/attractions/dotonbori-river-cruise",
    zhCnTitle: "道顿堀游船多少钱？2026 成人¥2,000・约20分钟",
    zhCnLabel: "道顿堀游船",
    ko: "/ko/guides/attractions/dotonbori-river-cruise",
    koTitle: "도톤보리 리버크루즈 가격 2026｜¥2,000・20분",
    koLabel: "도톤보리 리버크루즈",
    th: "/th/guides/attractions/dotonbori-river-cruise",
    thTitle: "ล่องเรือโดทงโบริ ราคา ¥2,000 20 นาที",
    thLabel: "ล่องเรือโดทงโบริ",
  },
  {
    en: "/guides/attractions/mt-fuji-day-tour-from-tokyo",
    zhTw: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo",
    zhTitle: "富士山一日遊（東京出發．2026）：行程怎麼選、五合目看什麼",
    zhLabel: "富士山一日遊",
    zhCn: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo",
    zhCnTitle: "富士山一日游（东京出发·2026）：行程怎么选、五合目看什么",
    zhCnLabel: "富士山一日游",
    // Added 2026-12-14 (task jtk-20261214-TR01): 후지산 투어 / 도쿄 출발 후지산 당일치기 버스투어
    // (Naver, Google Korea) and ทัวร์ภูเขาไฟฟูจิ 1 วัน จากโตเกียว (Thai results).
    ko: "/ko/guides/attractions/mt-fuji-day-tour-from-tokyo",
    koTitle: "후지산 투어 2026: 도쿄 출발 당일치기 버스투어 비교",
    koLabel: "도쿄 출발 후지산 투어",
    th: "/th/guides/attractions/mt-fuji-day-tour-from-tokyo",
    thTitle: "ทัวร์ภูเขาไฟฟูจิ 1 วัน จากโตเกียว 2026: เลือกทัวร์ไหนดี",
    thLabel: "ทัวร์ภูเขาไฟฟูจิ 1 วันจากโตเกียว",
  },
  {
    en: "/guides/transport/tokyo-airport-transfer",
    zhTw: "/zh-tw/guides/transport/tokyo-airport-transfer",
    zhTitle: "東京機場交通2026：成田機場到東京、羽田機場到東京車資與時間",
    zhLabel: "成田機場到東京交通",
    zhCn: "/zh-cn/guides/transport/tokyo-airport-transfer",
    zhCnTitle: "成田机场到东京市区交通（2026）：Skyliner、N'EX 与利木津巴士比较",
    zhCnLabel: "成田机场到东京交通",
    // ko / th added 2026-12-23 (task jtk-20261223-TR03): Klook's largest recent booking (a Narita transfer on
    // 21 Dec, 5% commission); titles lead with 나리타 공항에서 도쿄 시내 가는 법 (Naver / Google Korea) and
    // สนามบินนาริตะ ไป โตเกียว (Thai results).
    ko: "/ko/guides/transport/tokyo-airport-transfer",
    koTitle: "나리타 공항에서 도쿄 시내 가는 법 2026: 스카이라이너·리무진 버스·하네다 공항",
    koLabel: "나리타 공항에서 도쿄 시내 가는 법",
    th: "/th/guides/transport/tokyo-airport-transfer",
    thTitle: "สนามบินนาริตะ ไป โตเกียว 2026: Skyliner ¥2,580 และสนามบินฮาเนดะ ¥330",
    thLabel: "สนามบินนาริตะ ไป โตเกียว",
  },
  {
    en: "/guides/esim/best-esim-japan",
    zhTw: "/zh-tw/guides/esim/best-esim-japan",
    zhTitle: "日本網卡推薦（2026）：eSIM 方案比較與 Klook 日本 eSIM",
    zhLabel: "日本網卡推薦",
    zhCn: "/zh-cn/guides/esim/best-esim-japan",
    zhCnTitle: "日本eSIM推荐（2026）：流量卡方案比较与 Klook 日本 eSIM",
    zhCnLabel: "日本eSIM推荐",
    ko: "/ko/guides/esim/best-esim-japan",
    koTitle: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격",
    koLabel: "일본 이심 추천",
    th: "/th/guides/esim/best-esim-japan",
    thTitle: "eSIM ญี่ปุ่น 2026: เทียบแพ็กเกจ และ eSIM ญี่ปุ่นของ Klook",
    thLabel: "eSIM ญี่ปุ่น",
  },
  {
    en: "/guides/attractions/things-to-do-tokyo",
    zhTw: "/zh-tw/guides/attractions/things-to-do-tokyo",
    zhTitle: "東京自由行景點（2026）：必去景點哪些要先訂票、哪些可以現場去",
    zhLabel: "東京自由行景點",
    zhCn: "/zh-cn/guides/attractions/things-to-do-tokyo",
    zhCnTitle: "东京自由行景点（2026）：必去景点哪些要先订票、哪些可以现场去",
    zhCnLabel: "东京自由行景点",
  },
  // Added 2026-11-06 (task jtk-20261106-A21): the winter set, in all four editions. Korea,
  // Taiwan, China and Thailand send many of the December to February visitors to Hokkaido
  // and the snow-monkey park, and the tours these pages sell pay 6.5%.
  {
    en: "/guides/attractions/jigokudani-snow-monkey-tour",
    zhTw: "/zh-tw/guides/attractions/jigokudani-snow-monkey-tour",
    zhTitle: "地獄谷野猿公苑一日遊 2026｜冬季交通・門票 ¥1,000",
    zhLabel: "地獄谷野猿公苑",
    zhCn: "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour",
    zhCnTitle: "地狱谷野猿公苑（2027）：东京出发一日游与交通",
    zhCnLabel: "地狱谷野猿公苑",
    ko: "/ko/guides/attractions/jigokudani-snow-monkey-tour",
    koTitle: "지고쿠다니 원숭이 공원(2027): 도쿄 출발 투어",
    koLabel: "지고쿠다니 원숭이 공원",
    th: "/th/guides/attractions/jigokudani-snow-monkey-tour",
    thTitle: "สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น 2027 ทัวร์",
    thLabel: "สวนลิงจิโกกุดานิ ลิงแช่ออนเซ็น",
  },
  {
    en: "/guides/attractions/sapporo-snow-festival-tours",
    zhTw: "/zh-tw/guides/attractions/sapporo-snow-festival-tours",
    zhTitle: "札幌雪祭 2027：日期 2/4–11・交通・旅行團",
    zhLabel: "札幌雪祭",
    zhCn: "/zh-cn/guides/attractions/sapporo-snow-festival-tours",
    zhCnTitle: "札幌雪祭（2027）：2/4–11 三会场免费，该订什么",
    zhCnLabel: "札幌雪祭",
    ko: "/ko/guides/attractions/sapporo-snow-festival-tours",
    koTitle: "삿포로 눈축제(2027): 2월 4~11일, 무료 행사장",
    koLabel: "삿포로 눈축제",
    th: "/th/guides/attractions/sapporo-snow-festival-tours",
    thTitle: "เทศกาลหิมะซัปโปโร 2027: 4–11 ก.พ.",
    thLabel: "เทศกาลหิมะซัปโปโร",
  },
  // Added 2026-12-10 (task jtk-20261209-TR03): Hokkaido winter day tours from Sapporo, booked December to
  // February. Titles lead with the winter day tour as each market searches it: 홋카이도 겨울 투어 (livejapan.com/ko
  // winter_tours, myrealtrip 삿포로 비에이 아사히야마 일일 버스투어), 北海道冬季一日遊 (livejapan.com/zh-tw,
  // visit-hokkaido.jp/tw), 北海道冬季一日游 (livejapan.com/zh-cn 从札幌出发的观光巴士之旅) and ทัวร์ฮอกไกโด ฤดูหนาว
  // with ทัวร์ 1 วัน (th.trip.com 64919305, 81022102).
  {
    en: "/guides/attractions/hokkaido-winter-tours",
    zhTw: "/zh-tw/guides/attractions/hokkaido-winter-tours",
    zhTitle: "北海道冬季一日遊 2026-27：札幌出發旭山動物園、美瑛青池、小樽行程比較",
    zhLabel: "北海道冬季一日遊",
    zhCn: "/zh-cn/guides/attractions/hokkaido-winter-tours",
    zhCnTitle: "北海道冬季一日游 2026-27：札幌出发旭山动物园、美瑛青池、小樽怎么选",
    zhCnLabel: "北海道冬季一日游",
    ko: "/ko/guides/attractions/hokkaido-winter-tours",
    koTitle: "홋카이도 겨울 투어 2026-27: 삿포로 출발 당일 투어 비교(비에이·아사히야마)",
    koLabel: "홋카이도 겨울 투어",
    th: "/th/guides/attractions/hokkaido-winter-tours",
    thTitle: "ทัวร์ฮอกไกโด ฤดูหนาว 2026-27: ทัวร์ 1 วันจากซัปโปโร อาซาฮิยามะ บิเอะ โอตารุ",
    thLabel: "ทัวร์ฮอกไกโด ฤดูหนาว",
  },
  // Added 2026-12-12 (task jtk-20261212-TR02): the Otaru day trip from Sapporo (a Klook Tenguyama ropeway
  // booking from MY / Simplified Chinese on 9 Dec 2026; the Snow Light Path is 6–13 Feb 2027). Titles lead
  // with the day trip as each market searches it: 삿포로 오타루 당일치기 (Naver / Google Korea), 小樽一日遊
  // （札幌出發） (Taiwan, Hong Kong), 小樽一日游（从札幌出发） (Singapore, Malaysia) and เที่ยวโอตารุ 1 วัน
  // จากซัปโปโร (Thailand).
  {
    en: "/guides/attractions/otaru-day-trip-from-sapporo",
    zhTw: "/zh-tw/guides/attractions/otaru-day-trip-from-sapporo",
    zhTitle: "小樽一日遊（札幌出發）2027：JR 35 分鐘 ¥800",
    zhLabel: "小樽一日遊",
    zhCn: "/zh-cn/guides/attractions/otaru-day-trip-from-sapporo",
    zhCnTitle: "小樽一日游（从札幌出发）2027：JR 35 分钟 ¥800",
    zhCnLabel: "小樽一日游",
    ko: "/ko/guides/attractions/otaru-day-trip-from-sapporo",
    koTitle: "삿포로 오타루 당일치기 2026: 쾌속 에어포트 35분·¥800",
    koLabel: "삿포로 오타루 당일치기",
    th: "/th/guides/attractions/otaru-day-trip-from-sapporo",
    thTitle: "เที่ยวโอตารุ 1 วัน จากซัปโปโร: JR ¥800",
    thLabel: "เที่ยวโอตารุ 1 วัน จากซัปโปโร",
  },
  {
    en: "/guides/attractions/niseko-ski-tours",
    zhTw: "/zh-tw/guides/attractions/niseko-ski-tours",
    zhTitle: "二世谷滑雪（2027）：接送、教練課與四大區域",
    zhLabel: "二世谷滑雪",
    zhCn: "/zh-cn/guides/attractions/niseko-ski-tours",
    zhCnTitle: "二世谷滑雪（2027）：接送、教练课与四大区域",
    zhCnLabel: "二世谷滑雪",
    ko: "/ko/guides/attractions/niseko-ski-tours",
    koTitle: "니세코 스키 투어 2026-27: 셔틀·리프트·렌탈",
    koLabel: "니세코 스키 투어",
    th: "/th/guides/attractions/niseko-ski-tours",
    thTitle: "เล่นสกีนิเซโกะ 2027: รถรับส่ง คลาส 4 พื้นที่",
    thLabel: "เล่นสกีนิเซโกะ",
  },
  {
    en: "/guides/attractions/hokkaido-7-day-itinerary",
    zhTw: "/zh-tw/guides/attractions/hokkaido-7-day-itinerary",
    zhTitle: "北海道7天行程 2026：札幌・小樽・富良野・冬季雪祭",
    zhLabel: "北海道7天行程",
    zhCn: "/zh-cn/guides/attractions/hokkaido-7-day-itinerary",
    zhCnTitle: "北海道7日游（2027）：每日路线与周游券算法",
    zhCnLabel: "北海道7日游",
    ko: "/ko/guides/attractions/hokkaido-7-day-itinerary",
    koTitle: "홋카이도 7일 여행(2027): 일자별 일정과 패스 계산",
    koLabel: "홋카이도 7일 여행",
    th: "/th/guides/attractions/hokkaido-7-day-itinerary",
    thTitle: "เที่ยวฮอกไกโด 7 วัน 2027: แผนรายวัน",
    thLabel: "เที่ยวฮอกไกโด 7 วัน",
  },
  {
    en: "/guides/attractions/japan-winter-itinerary",
    zhTw: "/zh-tw/guides/attractions/japan-winter-itinerary",
    zhTitle: "日本冬季自由行 2026-27：12月・1月 7天/10天行程＋雪季",
    zhLabel: "日本冬季自由行",
    zhCn: "/zh-cn/guides/attractions/japan-winter-itinerary",
    // 2026-11-22 (C01): season + the three winter terms first (北海道・雪景・滑雪), then the route length.
    // 2026-11-27 (R15): 7- and 10-day lengths first, then the three winter terms.
    // 2026-12-01 (C01): 7-day route and the 2027 Sapporo Snow Festival dates first.
    zhCnTitle: "日本冬季行程 7天/10天 2026-27｜东京・金泽・京都・札幌雪祭",
    zhCnLabel: "日本冬季行程",
    ko: "/ko/guides/attractions/japan-winter-itinerary",
    koTitle: "일본 겨울 여행 일정 2026~27: 7일·10일 눈·온천 코스",
    koLabel: "일본 겨울 여행",
    th: "/th/guides/attractions/japan-winter-itinerary",
    thTitle: "เที่ยวญี่ปุ่นหน้าหนาว 2026-27: 7 และ 10 วัน หิมะ ออนเซ็น",
    thLabel: "เที่ยวญี่ปุ่นหน้าหนาว",
  },
  // Added 2026-11-24 (task jtk-20261124-TR01): Klook's best-converting English page that had no
  // translation (8 bookings in 30 days). Each title leads with Hakone Navi's own name for the pass
  // in that language — 箱根周遊券 / 箱根周游券 / 하코네 프리패스 — and Thai keeps the Latin
  // "Hakone Free Pass" that Thai results use.
  {
    en: "/guides/attractions/hakone-free-pass",
    zhTw: "/zh-tw/guides/attractions/hakone-free-pass",
    zhTitle: "箱根周遊券價格 2026：新宿出發2日、3日券，划算嗎？",
    zhLabel: "箱根周遊券",
    zhCn: "/zh-cn/guides/attractions/hakone-free-pass",
    zhCnTitle: "箱根周游券价格 2026：新宿2日·3日券，划算吗？",
    zhCnLabel: "箱根周游券",
    ko: "/ko/guides/attractions/hakone-free-pass",
    koTitle: "하코네 프리패스 가격 2026: 신주쿠 2·3일권, 살 만할까?",
    koLabel: "하코네 프리패스",
    th: "/th/guides/attractions/hakone-free-pass",
    thTitle: "Hakone Free Pass ราคา 2026: คุ้มไหม",
    thLabel: "Hakone Free Pass",
  },
  // Added 2026-12-20 (task jtk-20261220-TR01): Hakone ryokan with a private onsen (Klook ad id 1550188:
  // 68 clicks in 7 days, 91 in 30, among the site's top pages; GSC 966 impressions in 28 days), next to
  // each language's Hakone Freepass. Titles lead with each market's term: 하코네 개인 온천 료칸 (Naver /
  // Google Korea), 箱根 私人湯屋 溫泉旅館 (Taiwan / Hong Kong), 箱根 私汤 温泉旅馆 (Singapore / Malaysia)
  // and เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว (Thailand).
  {
    en: "/guides/attractions/hakone-ryokan-private-onsen",
    zhTw: "/zh-tw/guides/attractions/hakone-ryokan-private-onsen",
    zhTitle: "箱根 私人湯屋 溫泉旅館 推薦 2026：依地區與價格 15 間",
    zhLabel: "箱根私人湯屋溫泉旅館",
    zhCn: "/zh-cn/guides/attractions/hakone-ryokan-private-onsen",
    zhCnTitle: "箱根 私汤 温泉旅馆 推荐 2026：按地区与价格 15 家",
    zhCnLabel: "箱根私汤温泉旅馆",
    ko: "/ko/guides/attractions/hakone-ryokan-private-onsen",
    koTitle: "하코네 개인 온천 료칸 추천 2026: 지역·가격별 15곳",
    koLabel: "하코네 개인 온천 료칸",
    th: "/th/guides/attractions/hakone-ryokan-private-onsen",
    thTitle: "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว 2026: แนะนำ 15 แห่ง",
    thLabel: "เรียวกังฮาโกเน่ ออนเซ็นส่วนตัว",
  },
  // Added 2026-11-24 (task jtk-20261124-TR02): Klook 30 days, 2 bookings on the English page and
  // the line runs only to 29 Dec 2026. Titles lead with the name readers search: 사가노 토롯코 열차
  // (Korean guides and the operator's Korean page), 嵯峨野小火車 / 嵯峨野小火车 (Taiwan, Hong Kong and
  // Simplified guides, with 嵐山小火車 as the other common name in H1), and Thai
  // รถไฟสายโรแมนติกซากาโนะ (Klook th and Thai travel blogs).
  {
    en: "/guides/attractions/sagano-romantic-train-tickets",
    zhTw: "/zh-tw/guides/attractions/sagano-romantic-train-tickets",
    zhTitle: "嵯峨野小火車車票：12/30～2/28 冬季停駛",
    zhLabel: "嵯峨野小火車",
    zhCn: "/zh-cn/guides/attractions/sagano-romantic-train-tickets",
    zhCnTitle: "嵯峨野小火车车票：12/30～2/28 冬季停运",
    zhCnLabel: "嵯峨野小火车",
    ko: "/ko/guides/attractions/sagano-romantic-train-tickets",
    koTitle: "사가노 토롯코 열차 티켓: 12/30~2/28 겨울 운휴",
    koLabel: "사가노 토롯코 열차",
    th: "/th/guides/attractions/sagano-romantic-train-tickets",
    thTitle: "ตั๋วรถไฟสายโรแมนติกซากาโนะ ปิด 30 ธ.ค.–28 ก.พ.",
    thLabel: "รถไฟสายโรแมนติกซากาโนะ",
  },
  // Added 2026-11-24 (task jtk-20261124-TR03): Klook 30 days, 1 booking (¥2,069) on the English
  // page. Titles lead with the terms readers search: 도쿄 고카트 (Korean guides and Klook ko),
  // 東京卡丁車 / 东京卡丁车 with 國際駕照 / 国际驾照 (Klook zh-TW / zh-CN and Taiwan, Hong Kong,
  // Singapore listings), and Thai โกคาร์ทโตเกียว with ใบขับขี่สากล.
  {
    en: "/guides/attractions/tokyo-go-kart",
    zhTw: "/zh-tw/guides/attractions/tokyo-go-kart",
    zhTitle: "東京卡丁車價格 2026：各店費用與台灣駕照譯本",
    zhLabel: "東京卡丁車",
    zhCn: "/zh-cn/guides/attractions/tokyo-go-kart",
    zhCnTitle: "东京卡丁车 2026：价格、国际驾照与路线",
    zhCnLabel: "东京卡丁车",
    ko: "/ko/guides/attractions/tokyo-go-kart",
    koTitle: "도쿄 고카트 가격 2026: ¥5,000부터, 국제운전면허 필요",
    koLabel: "도쿄 고카트",
    th: "/th/guides/attractions/tokyo-go-kart",
    thTitle: "โกคาร์ทโตเกียว 2026: ราคา ใบขับขี่สากล",
    thLabel: "โกคาร์ทโตเกียว",
  },
  // Added 2026-11-25 (task jtk-20261125-TR01): Klook 7 days, 1 booking (¥592) and 30 days, 21
  // clicks on the English page. Titles lead with the names readers search: 우메다 스카이빌딩
  // (Korean guides, osaka-info.jp/ko), 梅田藍天大廈 / 梅田蓝天大厦 (Taiwan, Hong Kong and
  // Simplified Chinese guides, osaka-info.jp zh) and Thai ตั๋ว Umeda Sky Building (Thai guides
  // keep the English name).
  {
    en: "/guides/attractions/umeda-sky-building-tickets",
    zhTw: "/zh-tw/guides/attractions/umeda-sky-building-tickets",
    zhTitle: "梅田藍天大廈空中庭園門票 2026：¥2,000・營業時間",
    zhLabel: "梅田藍天大廈",
    zhCn: "/zh-cn/guides/attractions/umeda-sky-building-tickets",
    zhCnTitle: "梅田蓝天大厦空中庭园门票 2026：¥2,000・开放时间",
    zhCnLabel: "梅田蓝天大厦",
    ko: "/ko/guides/attractions/umeda-sky-building-tickets",
    koTitle: "우메다 스카이 빌딩 전망대 입장권 가격 2026: ¥2,000",
    koLabel: "우메다 스카이 빌딩",
    th: "/th/guides/attractions/umeda-sky-building-tickets",
    thTitle: "Umeda Sky Building ค่าเข้า 2026: ¥2,000・เวลาเปิด",
    thLabel: "Umeda Sky Building",
  },
  // Added 2026-11-25 (task jtk-20261125-TR02): Klook 30 days, 1 booking (¥484, ad id 1528098)
  // and GSC 28 days, 718 impressions on the English page. Titles lead with JR West's own names
  // for the pass in each language: 간사이 패스 (westjr.co.jp/global/kr), 關西地區鐵路周遊券 (tc),
  // 关西地区铁路周游券 (sc); Thai results keep the English "JR Kansai Area Pass".
  {
    en: "/guides/attractions/kansai-area-pass",
    zhTw: "/zh-tw/guides/attractions/kansai-area-pass",
    zhTitle: "JR關西地區鐵路周遊券 2026：價格與關西廣域比較",
    zhLabel: "JR關西地區鐵路周遊券",
    zhCn: "/zh-cn/guides/attractions/kansai-area-pass",
    zhCnTitle: "JR关西地区铁路周游券 2026：价格与关西广域比较",
    zhCnLabel: "JR关西地区铁路周游券",
    ko: "/ko/guides/attractions/kansai-area-pass",
    koTitle: "JR 간사이 패스 2026: 가격, 하루카, 와이드 패스 비교",
    koLabel: "JR 간사이 패스",
    th: "/th/guides/attractions/kansai-area-pass",
    thTitle: "JR Kansai Area Pass 2026: ราคา",
    thLabel: "JR Kansai Area Pass",
  },
  // Added 2026-11-25 (task jtk-20261125-TR03): seasonal (GALA's slopes open 19 Dec 2026), GSC
  // 28 days, 392 impressions on the English page. Titles lead with the resort's name as each
  // market searches it: 갈라유자와 스키장 (ko), GALA湯澤滑雪場 / GALA汤泽滑雪场 (JR East's own
  // Chinese pages write GALA湯澤 / GALA汤泽), and the Latin "GALA Yuzawa" in Thai.
  {
    en: "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
    zhTw: "/zh-tw/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
    zhTitle: "東京到GALA湯澤 2026-27：新幹線時間・票價・開放日",
    zhLabel: "GALA湯澤滑雪一日遊",
    zhCn: "/zh-cn/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
    zhCnTitle: "东京到GALA汤泽 2026-27：新干线时间・票价・开放日",
    zhCnLabel: "GALA汤泽滑雪一日游",
    ko: "/ko/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
    koTitle: "도쿄→갈라유자와 2026-27: 신칸센 시간·요금·개장일",
    koLabel: "갈라유자와 스키장 당일치기",
    th: "/th/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo",
    thTitle: "GALA Yuzawa เปิดเดือนไหน 2026-27",
    thLabel: "สกี GALA Yuzawa วันเดียว",
  },
  // Added 2026-12-13 (task jtk-20261213-TR02): Tokyo snow day trip (English page 488 GSC impressions in
  // 28 days, average position 8.0; snow and ski day tours from Tokyo, Dec–Feb demand from Taiwan and South-
  // East Asia). Titles lead with the market terms from the task: 도쿄 근교 스키장 당일치기 / 눈 체험 투어,
  // 東京出發滑雪一日遊 / 玩雪一日遊, 东京出发玩雪一日游 / 滑雪一日游, ทัวร์เล่นหิมะ จากโตเกียว 1 วัน / ไปเช้าเย็นกลับ.
  {
    en: "/guides/attractions/tokyo-snow-day-trip",
    zhTw: "/zh-tw/guides/attractions/tokyo-snow-day-trip",
    zhTitle: "東京出發滑雪一日遊、玩雪一日遊 2026-27：富士天、Yeti",
    zhLabel: "東京出發玩雪一日遊",
    zhCn: "/zh-cn/guides/attractions/tokyo-snow-day-trip",
    zhCnTitle: "东京出发玩雪一日游、滑雪一日游 2026-27：富士天、Yeti",
    zhCnLabel: "东京出发玩雪一日游",
    ko: "/ko/guides/attractions/tokyo-snow-day-trip",
    koTitle: "도쿄 근교 스키장 당일치기·눈 체험 투어 2026-27",
    koLabel: "도쿄 근교 눈 체험 당일치기",
    th: "/th/guides/attractions/tokyo-snow-day-trip",
    thTitle: "ทัวร์เล่นหิมะ จากโตเกียว 1 วัน 2026-27",
    thLabel: "ทัวร์เล่นหิมะจากโตเกียว 1 วัน",
  },
  // Added 2026-11-26 (task jtk-20261126-TR01): Klook booking on 25 Nov (Tokyo Joypolis Ticket).
  // Titles lead with the park's name as each market searches it: 도쿄 조이폴리스 (ko, WAUG and
  // GO TOKYO's Korean page), 東京JOYPOLIS / 东京JOYPOLIS (GO TOKYO's Chinese pages, LIVE JAPAN),
  // and the Latin "Tokyo Joypolis" in Thai.
  {
    en: "/guides/attractions/tokyo-joypolis-tickets",
    zhTw: "/zh-tw/guides/attractions/tokyo-joypolis-tickets",
    zhTitle: "東京JOYPOLIS門票 2026：通行證價格與營業時間",
    zhLabel: "東京JOYPOLIS門票",
    zhCn: "/zh-cn/guides/attractions/tokyo-joypolis-tickets",
    zhCnTitle: "东京JOYPOLIS门票 2026：价格、通票与营业时间",
    zhCnLabel: "东京JOYPOLIS门票",
    ko: "/ko/guides/attractions/tokyo-joypolis-tickets",
    koTitle: "도쿄 조이폴리스 티켓 2026: 입장권·패스포트 가격",
    koLabel: "도쿄 조이폴리스 티켓",
    th: "/th/guides/attractions/tokyo-joypolis-tickets",
    thTitle: "ตั๋ว Tokyo Joypolis 2026: ราคา Passport และเวลาเปิด",
    thLabel: "ตั๋ว Tokyo Joypolis",
  },
  // Added 2026-11-26 (task jtk-20261126-TR02): Klook 30 days, 5 castle tickets (¥252) on the
  // English page. Titles lead with the names each market searches: 오사카성 천수각 입장료
  // (osaka-info.jp/ko and Korean guides), 大阪城天守閣門票 / 大阪城天守阁门票 (osaka-info.jp
  // zh-Hant-HK / zh-CHS, with 御座船 for the boat) and Thai ปราสาทโอซาก้า (Thai guides).
  {
    en: "/guides/attractions/osaka-castle-tickets",
    zhTw: "/zh-tw/guides/attractions/osaka-castle-tickets",
    zhTitle: "大阪城天守閣門票 2026：票價、開放時間與御座船",
    zhLabel: "大阪城天守閣門票",
    zhCn: "/zh-cn/guides/attractions/osaka-castle-tickets",
    zhCnTitle: "大阪城天守阁门票 2026：多少钱？成人¥1,200・开放时间",
    zhCnLabel: "大阪城天守阁门票",
    ko: "/ko/guides/attractions/osaka-castle-tickets",
    koTitle: "오사카성 천수각 입장료 2026: 시간, 주유패스",
    koLabel: "오사카성 천수각 입장권",
    th: "/th/guides/attractions/osaka-castle-tickets",
    thTitle: "ค่าเข้าปราสาทโอซาก้า 2026: ¥1,200 เปิด-ปิดกี่โมง",
    thLabel: "ตั๋วปราสาทโอซาก้า",
  },
  // Added 2026-11-26 (task jtk-20261126-TR03): the January light-up, translated before the December
  // booking rush. Titles lead with the event's name as each market searches it: 시라카와고 라이트업
  // (gltjp.com/ko, trvlogue, haveagood-holiday), 白川鄉點燈 (marieclaire.com.tw, funtime.com.tw,
  // hk01), 白川乡点灯 (gltjp.com/zh-hans, bring-you.info/zh-hans) and ชิราคาวาโกะ ไลท์อัพ (gltjp.com/th).
  {
    en: "/guides/attractions/shirakawago-winter-light-up",
    zhTw: "/zh-tw/guides/attractions/shirakawago-winter-light-up",
    zhTitle: "白川鄉點燈 2027：日期、預約與點燈巴士",
    zhLabel: "白川鄉點燈",
    zhCn: "/zh-cn/guides/attractions/shirakawago-winter-light-up",
    zhCnTitle: "白川乡点灯 2027：日期、预约与夜间亮灯巴士",
    zhCnLabel: "白川乡点灯",
    ko: "/ko/guides/attractions/shirakawago-winter-light-up",
    koTitle: "시라카와고 라이트업 2027: 날짜, 예약, 투어",
    koLabel: "시라카와고 라이트업",
    th: "/th/guides/attractions/shirakawago-winter-light-up",
    thTitle: "ชิราคาวาโกะ ไลท์อัพ 2027: วันงาน จองทัวร์",
    thLabel: "ชิราคาวาโกะ ไลท์อัพ",
  },
  // Added 2026-11-27 (task jtk-20261127-TR01): the Kyoto → Tokyo Shinkansen page (Klook 30 days:
  // 4 bookings). Titles lead with the route as each market searches it: 교토 도쿄 신칸센
  // (ekitan.com/ko, shinkansen-ticket.com/ko), 京都到東京新幹線 (ekitan.com/zh-tw), 京都到东京新干线
  // (ekitan.com/zh-cn, railmonsters.com/zh) and ชินคันเซ็น เกียวโต โตเกียว (ekitan.com/th).
  {
    en: "/guides/transport/kyoto-to-tokyo-shinkansen",
    zhTw: "/zh-tw/guides/transport/kyoto-to-tokyo-shinkansen",
    zhTitle: "京都到東京新幹線 2026：票價、車程時間與購票方式",
    zhLabel: "京都到東京新幹線",
    zhCn: "/zh-cn/guides/transport/kyoto-to-tokyo-shinkansen",
    zhCnTitle: "京都到东京新干线多久？2026：约2小时12分、¥13,970",
    zhCnLabel: "京都到东京新干线",
    ko: "/ko/guides/transport/kyoto-to-tokyo-shinkansen",
    koTitle: "교토 도쿄 신칸센 2026: 가격, 소요 시간, 예매 방법",
    koLabel: "교토 도쿄 신칸센",
    th: "/th/guides/transport/kyoto-to-tokyo-shinkansen",
    thTitle: "ชินคันเซ็น เกียวโต โตเกียว 2026: ราคา",
    thLabel: "ชินคันเซ็น เกียวโต โตเกียว",
  },
  // Added 2026-11-27 (task jtk-20261127-TR02): the Tokyo → Osaka Shinkansen page (Klook 30 days:
  // 1 booking). Titles lead with the route as each market searches it: 도쿄 오사카 신칸센
  // (ekitan.com/ko, shinkansentickets.net/kr), 東京到大阪新幹線 (ekitan.com/zh-tw), 东京到大阪新干线
  // (ekitan.com/zh-cn) and ชินคันเซ็น โตเกียว โอซาก้า (ekitan.com/th, nomadotravel.app/th).
  {
    en: "/guides/transport/tokyo-to-osaka-shinkansen",
    zhTw: "/zh-tw/guides/transport/tokyo-to-osaka-shinkansen",
    zhTitle: "東京到大阪新幹線票價、時間 2026：¥14,720、約 2 小時 27 分",
    zhLabel: "東京到大阪新幹線",
    zhCn: "/zh-cn/guides/transport/tokyo-to-osaka-shinkansen",
    zhCnTitle: "东京到大阪新干线要多久？2小时27分・票价14,720日元",
    zhCnLabel: "东京到大阪新干线",
    ko: "/ko/guides/transport/tokyo-to-osaka-shinkansen",
    koTitle: "도쿄 오사카 신칸센 요금·가격 2026: 14,720엔·2시간 27분",
    koLabel: "도쿄 오사카 신칸센",
    th: "/th/guides/transport/tokyo-to-osaka-shinkansen",
    thTitle: "ชินคันเซ็น โตเกียว โอซาก้า 2026: ราคา",
    thLabel: "ชินคันเซ็น โตเกียว โอซาก้า",
  },
  // Added 2026-11-28 (task jtk-20261127-TR03): the Tokyo → Nagoya Shinkansen page (Klook 30 days:
  // 2 bookings). Titles lead with the route as each market searches it, the wording of Ekitan's
  // localized route pages: 도쿄 나고야 신칸센 (ekitan.com/ko), 東京到名古屋新幹線 (ekitan.com/zh-tw),
  // 东京到名古屋新干线 (ekitan.com/zh-cn) and ชินคันเซ็น โตเกียว นาโกย่า (ekitan.com/th).
  {
    en: "/guides/transport/tokyo-to-nagoya-shinkansen",
    zhTw: "/zh-tw/guides/transport/tokyo-to-nagoya-shinkansen",
    zhTitle: "東京到名古屋新幹線：最快93分鐘、¥11,100（2026）",
    zhLabel: "東京到名古屋新幹線",
    zhCn: "/zh-cn/guides/transport/tokyo-to-nagoya-shinkansen",
    zhCnTitle: "东京到名古屋新干线多久？最快93分钟・¥11,100（2026）",
    zhCnLabel: "东京到名古屋新干线",
    ko: "/ko/guides/transport/tokyo-to-nagoya-shinkansen",
    koTitle: "도쿄 나고야 신칸센 가격 2026: 11,100엔·1시간 33분",
    koLabel: "도쿄 나고야 신칸센",
    th: "/th/guides/transport/tokyo-to-nagoya-shinkansen",
    thTitle: "ชินคันเซ็น โตเกียว นาโกย่า 93 นาที",
    thLabel: "ชินคันเซ็น โตเกียว นาโกย่า",
  },
  // Added 2026-11-28 (task jtk-20261128-TR01): Osaka Aquarium Kaiyukan tickets (Klook 30 days:
  // 7 tickets, 48 clicks on ad id 1528111). Titles lead with the aquarium's name as each market
  // searches it: 가이유칸 입장권 (livejapan.com/ko, trvlogue, enjoy-osaka-kyoto-kobe.com/ko),
  // 海遊館門票 / 海游馆门票 (Taiwan / Hong Kong and Simplified results) and
  // พิพิธภัณฑ์สัตว์น้ำไคยูคัง (kintetsu.co.jp/thai, gltjp.com/th).
  {
    en: "/guides/attractions/osaka-aquarium-kaiyukan-tickets",
    zhTw: "/zh-tw/guides/attractions/osaka-aquarium-kaiyukan-tickets",
    zhTitle: "海遊館門票：成人 ¥2,700–3,500、兒童 ¥1,400 起",
    zhLabel: "大阪海遊館門票",
    zhCn: "/zh-cn/guides/attractions/osaka-aquarium-kaiyukan-tickets",
    zhCnTitle: "海游馆门票：成人 ¥2,700–3,500、儿童 ¥1,400 起",
    zhCnLabel: "大阪海游馆门票",
    ko: "/ko/guides/attractions/osaka-aquarium-kaiyukan-tickets",
    koTitle: "가이유칸 입장권: 성인 ¥2,700~3,500",
    koLabel: "가이유칸 입장권",
    th: "/th/guides/attractions/osaka-aquarium-kaiyukan-tickets",
    thTitle: "ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคัง ¥2,700–3,500",
    thLabel: "ตั๋วพิพิธภัณฑ์สัตว์น้ำไคยูคัง",
  },
  // Added 2026-11-28 (task jtk-20261128-TR02): Fuji-Q Highland tickets (Klook 7 days: 9 clicks on
  // ad id 1528089; GSC 28 days: 299 impressions, 5 clicks). Titles use the park's name and pass
  // name as each market searches them: 후지큐 하이랜드 티켓 / 자유이용권 (livejapan.com/ko, jeepe.jp/ko,
  // WAUG), 富士急樂園門票 / 一日券 (funtime.com.tw, colatour.com.tw, tw.trip.com), 富士急乐园门票 /
  // 一日通票 (livejapan.com/zh-cn, jeepe.jp/zh) and ตั๋วฟูจิคิว ไฮแลนด์ ราคา (trvlogue.com/th, jeepe.jp/th).
  {
    en: "/guides/attractions/fuji-q-highland-tickets",
    zhTw: "/zh-tw/guides/attractions/fuji-q-highland-tickets",
    zhTitle: "富士急樂園門票 2026：一日券價格、免費入園與優先券",
    zhLabel: "富士急樂園門票",
    zhCn: "/zh-cn/guides/attractions/fuji-q-highland-tickets",
    zhCnTitle: "富士急乐园门票 2026：一日通票价格、免费入园与优先券",
    zhCnLabel: "富士急乐园门票",
    ko: "/ko/guides/attractions/fuji-q-highland-tickets",
    koTitle: "후지큐 하이랜드 티켓 2026: 자유이용권 가격, 무료 입장",
    koLabel: "후지큐 하이랜드 티켓",
    th: "/th/guides/attractions/fuji-q-highland-tickets",
    thTitle: "ตั๋วฟูจิคิว ไฮแลนด์ 2026: ราคา",
    thLabel: "ตั๋วฟูจิคิว ไฮแลนด์",
  },
  // Added 2026-11-28 (task jtk-20261128-TR03): New Chitose Airport to Sapporo, the arrival page
  // for a winter Hokkaido trip. Titles lead with the trip as each market searches it:
  // 신치토세 공항 삿포로 가는 법 (sapporo.travel/ko, jeepe.jp/ko), 新千歲機場到札幌 (livejapan.com/zh-tw,
  // funliday.com), 新千岁机场到札幌 (sapporo.travel/zh, hokkaido-airports.com/zh-CHS) and
  // สนามบินนิวชิโตเสะ ไปซัปโปโร (sapporo.travel/th, japan.travel/th).
  {
    en: "/guides/transport/new-chitose-airport-to-sapporo",
    zhTw: "/zh-tw/guides/transport/new-chitose-airport-to-sapporo",
    zhTitle: "新千歲機場到札幌 2026：JR 快速 Airport、巴士票價與時間",
    zhLabel: "新千歲機場到札幌",
    zhCn: "/zh-cn/guides/transport/new-chitose-airport-to-sapporo",
    zhCnTitle: "新千岁机场到札幌 2026：JR 快速 Airport、巴士票价",
    zhCnLabel: "新千岁机场到札幌",
    ko: "/ko/guides/transport/new-chitose-airport-to-sapporo",
    koTitle: "신치토세 공항 삿포로 가는 법 2026: 쾌속 에어포트",
    koLabel: "신치토세 공항 삿포로 가는 법",
    th: "/th/guides/transport/new-chitose-airport-to-sapporo",
    thTitle: "สนามบินนิวชิโตเสะ ไปซัปโปโร 2026",
    thLabel: "สนามบินนิวชิโตเสะ ไปซัปโปโร",
  },
  // Added 2026-11-29 (task jtk-20261129-TR01): Hiroshima Peace Memorial tours (Klook: two
  // Peace Memorial Museum admissions on the morning of 29 Nov). Titles lead with the park's name
  // as each market searches it: 히로시마 평화기념공원 (gltjp.com/ko, japan.travel/ko),
  // 廣島和平紀念公園 / 广岛和平纪念公园 (Taiwan / Hong Kong and Simplified results) and
  // สวนอนุสรณ์สันติภาพฮิโรชิม่า (ana.co.jp/th).
  {
    en: "/guides/attractions/hiroshima-peace-memorial-tours",
    zhTw: "/zh-tw/guides/attractions/hiroshima-peace-memorial-tours",
    zhTitle: "廣島和平紀念公園導覽與一日遊 2026：資料館門票 ¥200",
    zhLabel: "廣島和平紀念公園導覽",
    zhCn: "/zh-cn/guides/attractions/hiroshima-peace-memorial-tours",
    zhCnTitle: "广岛和平纪念公园导览 2026：和平纪念资料馆门票 ¥200",
    zhCnLabel: "广岛和平纪念公园导览",
    ko: "/ko/guides/attractions/hiroshima-peace-memorial-tours",
    koTitle: "히로시마 평화기념공원 투어 2026: 입장료 ¥200",
    koLabel: "히로시마 평화기념공원 투어",
    th: "/th/guides/attractions/hiroshima-peace-memorial-tours",
    thTitle: "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่า 2026: ¥200",
    thLabel: "ทัวร์สวนอนุสรณ์สันติภาพฮิโรชิม่า",
  },
  // Added 2026-11-29 (task jtk-20261129-TR02): Osaka Amazing Pass (rewritten 28 Nov, Klook 7 days
  // 5 clicks). Titles lead with the pass's name as each market searches it: 오사카 주유패스
  // (brunch, tripstore.kr, kr.trip.com, fun-japan.jp/ko), 大阪周遊卡 (livejapan, hk.trip.com,
  // fun-japan.jp/tw), 大阪周游卡 (enjoy-osaka-kyoto-kobe.com/zh-Hans, bring-you.info/zh-hans) and
  // the Latin "Osaka Amazing Pass" with ราคา / คุ้มไหม (nomadotravel.app/th, todolist-japan.com/th).
  {
    en: "/guides/attractions/osaka-attractions-pass",
    zhTw: "/zh-tw/guides/attractions/osaka-attractions-pass",
    zhTitle: "大阪周遊卡 2026：價格、免費景點與是否划算",
    zhLabel: "大阪周遊卡",
    zhCn: "/zh-cn/guides/attractions/osaka-attractions-pass",
    zhCnTitle: "大阪周游卡 2026：价格、免费景点与是否划算",
    zhCnLabel: "大阪周游卡",
    ko: "/ko/guides/attractions/osaka-attractions-pass",
    koTitle: "오사카 주유패스 혜택 2026: 가격·무료 시설·본전 계산",
    koLabel: "오사카 주유패스",
    th: "/th/guides/attractions/osaka-attractions-pass",
    thTitle: "Osaka Amazing Pass 2026: ราคา ที่เที่ยวฟรี คุ้มไหม",
    thLabel: "Osaka Amazing Pass",
  },
  // Added 2026-11-29 (task jtk-20261129-TR03): Tokyo to Kawaguchiko day trip (Klook 7 days 15
  // clicks, 30 days 29; winter is when Fuji is clearest). Titles lead with each market's phrase
  // for the day trip: 가와구치코 당일치기 (kr.trip.com, livejapan.com/ko, gltjp.com/ko),
  // 河口湖一日遊 (livejapan.com/zh-tw, gltjp.com/zh-hant), 河口湖一日游 (livejapan.com/zh-cn,
  // bring-you.info/zh-hans) and คาวากุจิโกะ เช้าเย็นกลับ (gltjp.com/th, livejapan.com/th).
  {
    en: "/guides/attractions/kawaguchiko-day-trip-from-tokyo",
    zhTw: "/zh-tw/guides/attractions/kawaguchiko-day-trip-from-tokyo",
    zhTitle: "河口湖一日遊 2026：東京到河口湖交通，巴士、富士回遊或一日遊行程",
    zhLabel: "河口湖一日遊",
    zhCn: "/zh-cn/guides/attractions/kawaguchiko-day-trip-from-tokyo",
    zhCnTitle: "河口湖一日游 2026：东京到河口湖怎么去，巴士、富士回游还是跟团",
    zhCnLabel: "河口湖一日游",
    ko: "/ko/guides/attractions/kawaguchiko-day-trip-from-tokyo",
    koTitle: "가와구치코 당일치기 2026: 가는 법, 버스·기차·투어",
    koLabel: "가와구치코 당일치기",
    th: "/th/guides/attractions/kawaguchiko-day-trip-from-tokyo",
    thTitle: "รถไฟชินจูกุ–คาวากุจิโกะ 2026: ¥4,200 เที่ยวกลับสุดท้าย 17:41",
    thLabel: "รถไฟชินจูกุ–คาวากุจิโกะ",
  },
  // Added 2026-12-01 (task jtk-20261201-TR01): teamLab Botanical Garden Osaka (Klook sale in
  // November; winter hours 18:00–21:30 to 31 Jan 2027). Titles lead with the name each market's
  // results use: 팀랩 보태니컬 가든 오사카 (osaka-info.jp/ko, waug, interpark), teamLab 長居植物園
  // (bring-you.info, funliday), teamLab 长居植物园 (bring-you.info/zh-hans) and the Latin
  // "teamLab Botanical Garden Osaka" (Thai results list the English name only).
  {
    en: "/guides/attractions/teamlab-botanical-garden-osaka-tickets",
    zhTw: "/zh-tw/guides/attractions/teamlab-botanical-garden-osaka-tickets",
    zhTitle: "teamLab 長居植物園門票多少錢？成人 ¥1,800",
    zhLabel: "teamLab 長居植物園門票",
    zhCn: "/zh-cn/guides/attractions/teamlab-botanical-garden-osaka-tickets",
    zhCnTitle: "teamLab 长居植物园门票多少钱？成人 ¥1,800",
    zhCnLabel: "teamLab 长居植物园门票",
    ko: "/ko/guides/attractions/teamlab-botanical-garden-osaka-tickets",
    koTitle: "팀랩 보태니컬 가든 오사카 입장료 얼마? 성인 ¥1,800",
    koLabel: "팀랩 보태니컬 가든 오사카",
    th: "/th/guides/attractions/teamlab-botanical-garden-osaka-tickets",
    thTitle: "ตั๋ว teamLab Botanical Garden Osaka ราคาเท่าไร? ¥1,800",
    thLabel: "ตั๋ว teamLab Botanical Garden Osaka ราคาเท่าไร? ¥1,800",
  },
  // Added 2026-12-01 (task jtk-20261201-TR02): Tokyo → Kyoto, the westbound partner of the
  // kyoto-to-tokyo-shinkansen editions. Titles lead with the route as Ekitan's localized route
  // pages and the top Korean, Taiwan / Hong Kong, Singapore / Malaysia and Thai results write it:
  // 도쿄 교토 신칸센 (ekitan.com/ko), 東京到京都新幹線 (ekitan.com/zh-tw), 东京到京都新干线
  // (ekitan.com/zh-cn) and ชินคันเซ็น โตเกียว เกียวโต (ekitan.com/th).
  {
    en: "/guides/transport/tokyo-to-kyoto",
    zhTw: "/zh-tw/guides/transport/tokyo-to-kyoto",
    zhTitle: "東京到京都新幹線 2026：票價、車程時間與最便宜的方式",
    zhLabel: "東京到京都交通",
    zhCn: "/zh-cn/guides/transport/tokyo-to-kyoto",
    zhCnTitle: "东京到京都新干线 2026：票价、车程时间与最便宜的方式",
    zhCnLabel: "东京去京都怎么走",
    ko: "/ko/guides/transport/tokyo-to-kyoto",
    koTitle: "도쿄 교토 신칸센 2026: 가격, 소요 시간, 가장 싼 방법",
    koLabel: "도쿄에서 교토 가는 법",
    th: "/th/guides/transport/tokyo-to-kyoto",
    thTitle: "ชินคันเซ็น โตเกียว เกียวโต 2026: ราคา",
    thLabel: "โตเกียว ไป เกียวโต",
  },
  // Added 2026-12-17 (task jtk-20261217-TR01): Tokyo → Kyoto shinkansen ticket booking (Klook
  // Tokyo → Kyoto shinkansen sale on 15 Dec, the month's largest commission). Titles lead with each
  // market's booking query: 도쿄 교토 신칸센 예매 (Naver / Google Korea), 東京到京都 新幹線 訂票 (Taiwan /
  // Hong Kong), 东京到京都 新干线 订票 (Singapore / Malaysia) and ชินคันเซ็น โตเกียว เกียวโต (Thailand).
  {
    en: "/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
    zhTw: "/zh-tw/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
    zhTitle: "東京到京都 新幹線 訂票 2026：¥13,970 票價與購票時間",
    zhLabel: "東京到京都新幹線購票",
    zhCn: "/zh-cn/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
    zhCnTitle: "东京到京都 新干线 订票 2026：¥13,970 票价与购票时间",
    zhCnLabel: "东京到京都新干线订票",
    ko: "/ko/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
    koTitle: "도쿄 교토 신칸센 예매 2026: ¥13,970·예약 방법",
    koLabel: "도쿄 교토 신칸센 예매",
    th: "/th/guides/transport/tokyo-to-kyoto-shinkansen-ticket-booking",
    thTitle: "ชินคันเซ็น โตเกียว เกียวโต จองตั๋ว 2026: ราคา",
    thLabel: "จองตั๋วชินคันเซ็น โตเกียว เกียวโต",
  },
  // Added 2026-12-01 (task jtk-20261201-TR03): Kenrokuen (Klook sale on 28 Nov; winter hours and
  // free early entry), the first ProductTicketGuide (A35) page with translated editions. Titles
  // lead with the garden's name and the fee word each market's results use: 겐로쿠엔 입장료
  // (visitkanazawa.jp/kr, gltjp.com/ko), 兼六園門票 (visitkanazawa.jp/tw, uptogo.com.tw),
  // 兼六园门票 (gs.ctrip.com, visitkanazawa.jp/cn) and สวนเคนโรคุเอ็น ค่าเข้า (Thai results).
  {
    en: "/guides/attractions/kenrokuen-garden-tickets",
    zhTw: "/zh-tw/guides/attractions/kenrokuen-garden-tickets",
    zhTitle: "兼六園門票 2026：成人 ¥320、65 歲以上免費、冬季 8:00 開園",
    zhLabel: "兼六園門票",
    zhCn: "/zh-cn/guides/attractions/kenrokuen-garden-tickets",
    zhCnTitle: "兼六园门票 2026：开放时间与免费入园",
    zhCnLabel: "兼六园门票",
    ko: "/ko/guides/attractions/kenrokuen-garden-tickets",
    koTitle: "겐로쿠엔 입장료 2026: 운영 시간, 무료 입장",
    koLabel: "겐로쿠엔 입장료",
    th: "/th/guides/attractions/kenrokuen-garden-tickets",
    thTitle: "สวนเคนโรคุเอ็น ค่าเข้า 2026: เวลาเปิด เข้าฟรี",
    thLabel: "ค่าเข้าสวนเคนโรคุเอ็น",
  },
  // Added 2026-12-02 (task jtk-20261202-TR01): Osaka Metro day pass (Enjoy Eco Card; English page
  // 2,110 impressions / 20 clicks in 28 days). Titles lead with the day pass as each market's
  // results write it: 오사카 메트로 1일권 (fun-japan.jp/ko, waug.com, kr.trip.com), 大阪地鐵一日券
  // (osaka-info.jp/tw, uptogo.com.tw, fun-japan.jp/hk), 大阪地铁一日券 (gs.ctrip.com) and, for Thai,
  // ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน beside the Latin "Enjoy Eco Card" the Thai results come back under.
  {
    en: "/guides/transport/osaka-metro-pass",
    zhTw: "/zh-tw/guides/transport/osaka-metro-pass",
    zhTitle: "大阪地鐵一日券 2026：¥820 划算嗎？vs 大阪周遊卡",
    zhLabel: "大阪地鐵一日券",
    zhCn: "/zh-cn/guides/transport/osaka-metro-pass",
    zhCnTitle: "大阪地铁一日券 2026：¥820 划算吗？vs 大阪周游卡",
    zhCnLabel: "大阪地铁一日券",
    ko: "/ko/guides/transport/osaka-metro-pass",
    koTitle: "오사카 메트로 1일권 2026: ¥820 vs 주유패스",
    koLabel: "오사카 메트로 1일권",
    th: "/th/guides/transport/osaka-metro-pass",
    thTitle: "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน ¥820 คุ้มไหม",
    thLabel: "ตั๋วรถไฟใต้ดินโอซาก้า 1 วัน",
  },
  // Added 2026-12-02 (task jtk-20261202-TR02): Tokyo Subway Ticket (English page 1,004 impressions
  // in 28 days). Titles lead with the pass as each market's results write it: 도쿄 서브웨이 티켓
  // (tokyometro.jp/kr, trvlogue.com/ko, yanolja), 東京地鐵券 (bring-you.info, fun-japan.jp/tw and /hk),
  // 东京地铁通票 (pelago.com/zh) and, for Thai, the Latin "Tokyo Subway Ticket" (tokyometro.jp/th,
  // todolist-japan.com/th) with ตั๋วรถไฟใต้ดินโตเกียว after it.
  {
    en: "/guides/attractions/tokyo-subway-ticket",
    zhTw: "/zh-tw/guides/attractions/tokyo-subway-ticket",
    zhTitle: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起",
    zhLabel: "東京地鐵券",
    zhCn: "/zh-cn/guides/attractions/tokyo-subway-ticket",
    zhCnTitle: "东京地铁通票 2026：24/48/72小时价格 ¥1,000起",
    zhCnLabel: "东京地铁通票",
    ko: "/ko/guides/attractions/tokyo-subway-ticket",
    koTitle: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~",
    koLabel: "도쿄 서브웨이 티켓",
    th: "/th/guides/attractions/tokyo-subway-ticket",
    thTitle: "Tokyo Subway Ticket 2026: ราคา 24/48/72 ชม. ¥1,000–¥2,000",
    thLabel: "Tokyo Subway Ticket",
  },
  // Added 2026-12-02 (task jtk-20261202-TR03): JR Tokyo Wide Pass (English page 735 impressions in
  // 28 days), ahead of the ski season. Titles lead with the pass as JR East's own localized pages
  // write it: JR 도쿄 와이드 패스 (jreast.co.jp/ko, waug.com/ko, livejapan.com/ko), JR東京廣域周遊券
  // (jreast.co.jp/zh-CHT, bring-you.info, ltn.com.tw, hk01.com), JR东京广域周游券 (jreast.co.jp/zh-CHS,
  // bring-you.info/zh-hans) and the Latin "JR Tokyo Wide Pass" (jreast.co.jp/th, japantrain.net/th).
  {
    en: "/guides/transport/tokyo-wide-pass",
    zhTw: "/zh-tw/guides/transport/tokyo-wide-pass",
    zhTitle: "JR東京廣域周遊券 2026：價格、劃位、3天回本行程",
    zhLabel: "JR東京廣域周遊券",
    zhCn: "/zh-cn/guides/transport/tokyo-wide-pass",
    zhCnTitle: "JR东京广域周游券 2026：价格 ¥16,000、适用范围与是否划算",
    zhCnLabel: "JR东京广域周游券",
    ko: "/ko/guides/transport/tokyo-wide-pass",
    koTitle: "JR 도쿄 와이드 패스 2026: 가격 ¥16,000, 이용 범위, 살 만할까",
    koLabel: "JR 도쿄 와이드 패스",
    th: "/th/guides/transport/tokyo-wide-pass",
    thTitle: "JR Tokyo Wide Pass 2026: ราคา ¥16,000 ใช้ที่ไหนได้ คุ้มไหม",
    thLabel: "JR Tokyo Wide Pass",
  },
  // Added 2026-12-03 (task jtk-20261203-TR01): Warner Bros. Studio Tour Tokyo (English page 303
  // impressions in 28 days, Klook ad 1528144 11 clicks in 30 days). Titles lead with the name each
  // market's results use: 도쿄 해리포터 스튜디오 (trvlogue.com/ko, kr.trip.com, view.nate.com),
  // 東京哈利波特影城 (supertaste.tvbs.com.tw, bring-you.info, trvlogue.com/zh-Hant, gltjp.com/zh-hant),
  // 东京哈利波特影城 (gltjp.com/zh-hans, ctrip) and, for Thai, the Latin "Warner Bros. Studio Tour
  // Tokyo" (gotokyo.org/th) with แฮร์รี่ พอตเตอร์ โตเกียว after it.
  {
    en: "/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    zhTw: "/zh-tw/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    zhTitle: "東京哈利波特影城門票 2026：價格、套票與購票方式",
    zhLabel: "東京哈利波特影城門票",
    zhCn: "/zh-cn/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    zhCnTitle: "东京哈利波特影城门票 2026：价格、套票与购票方式",
    zhCnLabel: "东京哈利波特影城门票",
    ko: "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    koTitle: "도쿄 해리포터 스튜디오 티켓 2026: 가격, 예매 방법, 패키지",
    koLabel: "도쿄 해리포터 스튜디오 티켓",
    th: "/th/guides/attractions/warner-bros-studio-tour-tokyo-tickets",
    thTitle: "ตั๋ว Warner Bros. Studio Tour Tokyo 2026: ราคา แพ็กเกจ แฮร์รี่ พอตเตอร์ โตเกียว",
    thLabel: "ตั๋ว Warner Bros. Studio Tour Tokyo",
  },
  // Added 2026-12-03 (task jtk-20261203-TR02): Niseko United lift pass 2026-27 (English page 208
  // impressions and 3 clicks in 28 days; the winter landing for the niseko-ski-tours editions).
  // Titles lead with 니세코 리프트권 (tripstore.kr "니세코 유나이티드 리프트권"), 二世谷纜車票 /
  // 二世谷缆车票 (二世谷 as on the niseko-ski-tours editions and gltjp.com/zh-hant; 纜車票 as
  // livejapan.com/zh-tw's "全山共通纜車票") and บัตรลิฟต์สกีนิเซโกะ (todolist-japan.com/th "บัตรลิฟต์").
  {
    en: "/guides/attractions/niseko-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/niseko-lift-ticket",
    zhTitle: "二世谷纜車票價格 2026-27：全山通用票 ¥13,500",
    zhLabel: "二世谷纜車票",
    zhCn: "/zh-cn/guides/attractions/niseko-lift-ticket",
    zhCnTitle: "二世谷缆车票 2026-27：全山通票、单区票与夜场票",
    zhCnLabel: "二世谷缆车票",
    ko: "/ko/guides/attractions/niseko-lift-ticket",
    koTitle: "니세코 리프트권 2026-27: 올 마운틴·개별권·야간권 가격",
    koLabel: "니세코 리프트권",
    th: "/th/guides/attractions/niseko-lift-ticket",
    thTitle: "บัตรลิฟต์สกีนิเซโกะ 2026-27: All Mountain และกลางคืน",
    thLabel: "บัตรลิฟต์สกีนิเซโกะ",
  },
  // Added 2026-12-03 (task jtk-20261203-TR03): JR East Pass (English page 423 impressions in 28
  // days), for the winter Tohoku, Niigata and Nagano trips the gala-yuzawa and tokyo-wide-pass
  // editions point at. Titles lead with the pass as JR East's own localized pages write it:
  // JR 동일본 패스 (jreast.co.jp/ko eastpass.html; livejapan.com/ko "JR 이스트 패스(도호쿠)"),
  // JR東日本鐵路周遊券 (jreast.co.jp/zh-CHT, bring-you.info, colatour.com.tw, gltjp.com/zh-hant),
  // JR东日本铁路周游券 (jreast.co.jp/zh-CHS, bring-you.info/zh-hans, gltjp.com/zh-hans) and the
  // Latin "JR East Pass" (jreast.co.jp/th keeps "JR EAST PASS"), each with the old area names.
  {
    en: "/guides/transport/jr-east-pass",
    zhTw: "/zh-tw/guides/transport/jr-east-pass",
    zhTitle: "JR東日本鐵路周遊券 2026：5 天 ¥35,000，東北與長野新潟地區是否划算",
    zhLabel: "JR東日本鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/jr-east-pass",
    zhCnTitle: "JR东日本Pass 2026：¥35,000 值不值？范围与买法",
    zhCnLabel: "JR东日本铁路周游券",
    ko: "/ko/guides/transport/jr-east-pass",
    koTitle: "JR 동일본 패스 2026: 5일 ¥35,000, 도호쿠·나가노·니가타 이용 범위",
    koLabel: "JR 동일본 패스",
    th: "/th/guides/transport/jr-east-pass",
    thTitle: "JR East Pass ราคา 2026: ¥35,000 (5 วัน)",
    thLabel: "JR East Pass",
  },
  // Added 2026-12-04 (task jtk-20261204-TR01): Sapporo to Niseko transfer (Klook ad 1608584 had 14
  // clicks in 7 days, top by page; peak ski season). Titles lead with the trip as local results
  // write it: 삿포로에서 니세코 가는 법 / 삿포로 니세코 버스 (livejapan.com/ko Niseko access guide),
  // 札幌到二世谷 (二世谷 as on the niseko-lift-ticket and niseko-ski-tours editions, Klook zh-TW blog
  // and zh-CN "札幌市区往返二世谷滑雪场") and ซัปโปโรไปนิเซโกะ (Thai niseko-lift-ticket link text).
  {
    en: "/guides/transport/sapporo-to-niseko-transfer",
    zhTw: "/zh-tw/guides/transport/sapporo-to-niseko-transfer",
    zhTitle: "札幌到二世谷巴士、JR 火車與接駁車比較（2026-27 票價）",
    zhLabel: "札幌到二世谷巴士",
    zhCn: "/zh-cn/guides/transport/sapporo-to-niseko-transfer",
    zhCnTitle: "札幌到二世谷巴士、火车与接驳车比较（2026-27 票价）",
    zhCnLabel: "札幌到二世谷交通",
    ko: "/ko/guides/transport/sapporo-to-niseko-transfer",
    koTitle: "삿포로에서 니세코 버스·기차·셔틀 2026-27 요금",
    koLabel: "삿포로에서 니세코 가는 법",
    th: "/th/guides/transport/sapporo-to-niseko-transfer",
    thTitle: "ซัปโปโรไปนิเซโกะ รถบัส vs รถไฟ 2026-27",
    thLabel: "ซัปโปโรไปนิเซโกะ",
  },
  // Added 2026-12-04 (task jtk-20261204-TR02): teamLab Biovortex Kyoto (English page 300 Google
  // impressions in 28 days, Klook ad 1528225 11 clicks in 30 days), completing the teamLab series.
  // Titles lead with the name each market's results use: 팀랩 바이오보텍스 교토 (Klook ko listing,
  // waug, livejapan.com/ko), teamLab Biovortex 京都 (enjoy-osaka-kyoto-kobe.com zh-Hant / zh-Hans,
  // fun-japan.jp tw / hk) and the Latin "teamLab Biovortex Kyoto" (Thai results keep the English name).
  {
    en: "/guides/attractions/teamlab-kyoto-tickets",
    zhTw: "/zh-tw/guides/attractions/teamlab-kyoto-tickets",
    zhTitle: "teamLab Biovortex 京都門票 ¥3,800：營業時間",
    zhLabel: "teamLab Biovortex 京都門票",
    zhCn: "/zh-cn/guides/attractions/teamlab-kyoto-tickets",
    zhCnTitle: "teamLab Biovortex 京都门票 ¥3,800：开放时间",
    zhCnLabel: "teamLab Biovortex 京都门票",
    ko: "/ko/guides/attractions/teamlab-kyoto-tickets",
    koTitle: "팀랩 바이오보텍스 교토 입장권 ¥3,800, 운영 시간",
    koLabel: "팀랩 바이오보텍스 교토",
    th: "/th/guides/attractions/teamlab-kyoto-tickets",
    thTitle: "ตั๋ว teamLab Biovortex Kyoto: ราคา ¥3,800 เวลาเปิด",
    thLabel: "ตั๋ว teamLab Biovortex Kyoto",
  },
  // Added 2026-12-04 (task jtk-20261204-TR03): Amanohashidate & Ine day trip (English page 523
  // Google impressions in 28 days at 9.4, Klook ad 1538122 14 clicks in 30 days). Title terms:
  // 아마노하시다테 이네 후나야 (JR West Korean page, livejapan.com/ko), 伊根舟屋一日遊 / 伊根舟屋一日游
  // (Dcard, vivianexplore.tw; livejapan.com/zh-cn, bring-you.info, pelago.com/zh) and
  // อามาโนะฮาชิดาเตะ (JR West Thai page, enjoy-osaka-kyoto-kobe.com/th).
  {
    en: "/guides/attractions/amanohashidate-ine-day-trip",
    zhTw: "/zh-tw/guides/attractions/amanohashidate-ine-day-trip",
    zhTitle: "天橋立、伊根舟屋一日遊 2026：京都出發跟團與自由行比較",
    zhLabel: "天橋立與伊根舟屋一日遊",
    zhCn: "/zh-cn/guides/attractions/amanohashidate-ine-day-trip",
    zhCnTitle: "天桥立、伊根舟屋一日游 2026：京都出发跟团与自由行比较",
    zhCnLabel: "天桥立与伊根舟屋一日游",
    ko: "/ko/guides/attractions/amanohashidate-ine-day-trip",
    koTitle: "아마노하시다테 이네 후나야 당일치기 2026: 교토 출발 투어와 열차",
    koLabel: "아마노하시다테 이네 후나야 당일치기",
    th: "/th/guides/attractions/amanohashidate-ine-day-trip",
    thTitle: "อามาโนะฮาชิดาเตะ อิเนะ ฟุนายะ ไปเช้าเย็นกลับจากเกียวโต 2026: ทัวร์หรือเที่ยวเอง",
    thLabel: "ทริปอามาโนะฮาชิดาเตะและอิเนะ",
  },
  // Added 2026-12-05 (task jtk-20261205-TR01): Hokuriku Arch Pass (Klook sale on 4 Dec, ¥2,813
  // commission; English page 962 GSC impressions in 28 days). Titles lead with the pass as JR
  // West's and JR East's own localized pages write it: 호쿠리쿠 아치 패스 (westjr.co.jp kr,
  // jreast.co.jp/ko), 北陸拱型鐵路周遊券 (westjr.co.jp tc, jreast.co.jp/zh-CHT, livejapan.com/zh-tw),
  // 北陆拱型铁路周游券 (westjr.co.jp sc, jreast.co.jp/zh-CHS) and the Latin "Hokuriku Arch Pass"
  // (westjr.co.jp th and jreast.co.jp/th keep the English name).
  {
    en: "/guides/transport/hokuriku-arch-pass",
    zhTw: "/zh-tw/guides/transport/hokuriku-arch-pass",
    zhTitle: "北陸拱型鐵路周遊券 2026：漲價至 ¥35,000 還值得買嗎",
    zhLabel: "北陸拱型鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/hokuriku-arch-pass",
    zhCnTitle: "北陆拱型铁路周游券（Hokuriku Arch Pass）2026：¥35,000・7天",
    zhCnLabel: "北陆拱型铁路周游券",
    ko: "/ko/guides/transport/hokuriku-arch-pass",
    koTitle: "호쿠리쿠 아치패스 2026: ¥35,000 인상 후에도 살 만할까",
    koLabel: "호쿠리쿠 아치 패스",
    th: "/th/guides/transport/hokuriku-arch-pass",
    thTitle: "Hokuriku Arch Pass ราคา 2026: ¥35,000 7 วัน",
    thLabel: "Hokuriku Arch Pass",
  },
  // Added 2026-12-06 (task jtk-20261206-TR01): Narita & Haneda airport SIM cards by terminal
  // (English page 1,447 GSC impressions and 14 clicks in 28 days). Titles lead with the airport
  // + SIM wording each market's guides use: 나리타 공항 유심 (Holafly ko, tripstore.kr), 成田機場
  // SIM 卡 (fun-japan tw/hk), 成田机场 SIM 卡 + 羽田机场电话卡 (roafly zh, JAL zhcn), ซิมการ์ด
  // สนามบินนาริตะ (fun-japan th, haniseoul th).
  {
    en: "/guides/esim/japan-airport-sim-cards",
    zhTw: "/zh-tw/guides/esim/japan-airport-sim-cards",
    zhTitle: "成田機場 SIM 卡、羽田機場 SIM 卡 2026：各航廈購買地點與價格",
    zhLabel: "成田、羽田機場 SIM 卡",
    zhCn: "/zh-cn/guides/esim/japan-airport-sim-cards",
    zhCnTitle: "成田机场 SIM 卡、羽田机场电话卡 2026：各航站楼购买地点与价格",
    zhCnLabel: "成田、羽田机场 SIM 卡",
    ko: "/ko/guides/esim/japan-airport-sim-cards",
    koTitle: "나리타 공항 유심, 하네다 공항 유심 2026: 터미널별 구매 장소와 가격",
    koLabel: "나리타, 하네다 공항 유심",
    th: "/th/guides/esim/japan-airport-sim-cards",
    thTitle: "ซิมการ์ด สนามบินนาริตะ ฮาเนดะ 2026: จุดซื้อแต่ละอาคารและราคา",
    thLabel: "ซิมการ์ดสนามบินนาริตะ ฮาเนดะ",
  },
  // Added 2026-12-09 (task jtk-20261208-TR03): the official attraction price table (English page
  // 1,399 GSC impressions in 28 days, the hub that links every translated ticket guide). Titles lead
  // with each market's wording for admission prices: 일본 관광지 입장료 (v.daum.net 2026-05-07,
  // reportera.co.kr), 日本景點門票價格 (Rakuten Travel zh-tw attractions-tickets, supertaste.tvbs.com.tw),
  // 日本景点门票价格 (Rakuten Travel zh-cn attractions-tickets) and ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น
  // (japantravel.navitime.com attraction booking, tickadoo.com/th).
  {
    en: "/guides/attractions/japan-attraction-ticket-prices",
    zhTw: "/zh-tw/guides/attractions/japan-attraction-ticket-prices",
    zhTitle: "日本景點門票價格 2026：70 張以上門票官方票價比較",
    zhLabel: "日本景點門票價格",
    zhCn: "/zh-cn/guides/attractions/japan-attraction-ticket-prices",
    zhCnTitle: "日本景点门票价格 2026：70 多张门票官方票价汇总",
    zhCnLabel: "日本景点门票价格",
    ko: "/ko/guides/attractions/japan-attraction-ticket-prices",
    koTitle: "일본 관광지 입장료 2026: 입장권 70개 이상 가격 비교",
    koLabel: "일본 관광지 입장료",
    th: "/th/guides/attractions/japan-attraction-ticket-prices",
    thTitle: "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น 2026: เทียบตั๋ว 70+ รายการ",
    thLabel: "ราคาตั๋วสถานที่ท่องเที่ยวญี่ปุ่น",
  },
  // Added 2026-12-09 (task jtk-20261208-TR02): pocket WiFi rental (English page 2,382 GSC
  // impressions in 28 days). Titles lead with each market's word for the rental router:
  // 일본 포켓와이파이 (saily.com/ko, kr.trip.com/blog/japan-pocket-wifi), 日本 WiFi 分享器 (LIVE JAPAN
  // zh-tw, Klook zh-HK), 日本随身 WiFi (japan-wireless.com/zh-cn, travelclassroom.net/zh-cn) and
  // Pocket WiFi ญี่ปุ่น (th.trip.com, japan-wireless.com/th).
  {
    en: "/guides/esim/best-pocket-wifi-japan",
    zhTw: "/zh-tw/guides/esim/best-pocket-wifi-japan",
    zhTitle: "Pocket WiFi Japan 比較 2026：日本 WiFi 分享器每天 ¥830 起", // C02 (30 Dec 2026)
    zhLabel: "日本 WiFi 分享器",
    zhCn: "/zh-cn/guides/esim/best-pocket-wifi-japan",
    zhCnTitle: "日本随身 WiFi 租赁 2026：每天 ¥830 起价格比较",
    zhCnLabel: "日本随身 WiFi",
    ko: "/ko/guides/esim/best-pocket-wifi-japan",
    koTitle: "일본 포켓와이파이 대여 2026: 하루 ¥830부터 가격 비교",
    koLabel: "일본 포켓와이파이",
    th: "/th/guides/esim/best-pocket-wifi-japan",
    thTitle: "เช่า Pocket WiFi ญี่ปุ่น 2026: เริ่มต้นวันละ ¥830 เทียบราคา",
    thLabel: "Pocket WiFi ญี่ปุ่น",
  },
  // Added 2026-12-30 (task jtk-20261230-TR02): how to get an eSIM in Japan (English page 764 GSC
  // impressions in 28 days). Titles carry each market's phrasing, checked 29 Dec 2026: 일본 eSIM 설정 방법 /
  // 개통, 日本 eSIM 設定教學 / 安裝, 日本 eSIM 怎么设置 / 安装教程, วิธีตั้งค่า eSIM ญี่ปุ่น.
  {
    en: "/guides/esim/how-to-set-up-esim-japan",
    zhTw: "/zh-tw/guides/esim/how-to-set-up-esim-japan",
    zhTitle: "日本 eSIM 設定教學 2026：購買、安裝、開通 5 步驟",
    zhLabel: "日本 eSIM 設定教學",
    zhCn: "/zh-cn/guides/esim/how-to-set-up-esim-japan",
    zhCnTitle: "日本 eSIM 怎么设置？购买、安装、开通 5 步教程 2026",
    zhCnLabel: "日本 eSIM 怎么设置",
    ko: "/ko/guides/esim/how-to-set-up-esim-japan",
    koTitle: "일본 eSIM 설정 방법 2026: 구매, 설치, 개통 5단계",
    koLabel: "일본 eSIM 설정 방법",
    th: "/th/guides/esim/how-to-set-up-esim-japan",
    thTitle: "วิธีตั้งค่า eSIM ญี่ปุ่น 2026: ซื้อ ติดตั้ง เปิดใช้งาน 5 ขั้นตอน",
    thLabel: "วิธีตั้งค่า eSIM ญี่ปุ่น",
  },
  // Added 2026-12-30 (task jtk-20261230-TR01): Wise vs Revolut in Japan (English page 1,200 GSC
  // impressions and 45 clicks in 28 days, the most-clicked untranslated page). Titles carry each
  // market's phrasing, checked 29 Dec 2026: 와이즈 레볼루트 비교 / 트래블카드, Wise vs Revolut 日本旅遊 /
  // 多幣卡, Wise 和 Revolut 哪个好 / 多币种卡, Wise กับ Revolut ญี่ปุ่น.
  {
    en: "/guides/money/wise-vs-revolut-japan",
    zhTw: "/zh-tw/guides/money/wise-vs-revolut-japan",
    zhTitle: "Wise vs Revolut 日本旅遊比較 2026：多幣卡怎麼選",
    zhLabel: "Wise vs Revolut 日本旅遊比較",
    zhCn: "/zh-cn/guides/money/wise-vs-revolut-japan",
    zhCnTitle: "Wise 和 Revolut 哪个好？日本旅游多币种卡比较 2026",
    zhCnLabel: "Wise 和 Revolut 哪个好",
    ko: "/ko/guides/money/wise-vs-revolut-japan",
    koTitle: "와이즈 레볼루트 비교 2026: 일본 여행 트래블카드",
    koLabel: "와이즈 레볼루트 비교",
    th: "/th/guides/money/wise-vs-revolut-japan",
    thTitle: "Wise กับ Revolut ญี่ปุ่น 2026 ใบไหนคุ้มกว่า",
    thLabel: "Wise กับ Revolut ญี่ปุ่น",
  },
  // Added 2026-12-29 (task jtk-20261229-TR02): Kyoto transportation (English page 943 GSC impressions
  // at 10.4 in 28 days, the most-shown untranslated transport page). Titles carry each market's
  // phrasing, checked 28 Dec 2026: 교토 교통 / 버스·지하철 / 교통패스, 京都交通攻略 / 公車 / 地鐵 / 一日券,
  // 京都交通攻略 / 公交 / 地铁 / 一日券, การเดินทางในเกียวโต / รถบัส / รถไฟใต้ดิน.
  {
    en: "/guides/transport/kyoto-transportation",
    zhTw: "/zh-tw/guides/transport/kyoto-transportation",
    zhTitle: "京都交通攻略 2026：公車、地鐵票價與一日券整理",
    zhLabel: "京都交通攻略",
    zhCn: "/zh-cn/guides/transport/kyoto-transportation",
    zhCnTitle: "京都交通攻略 2026：公交、地铁票价与一日券整理",
    zhCnLabel: "京都交通攻略",
    ko: "/ko/guides/transport/kyoto-transportation",
    koTitle: "교토 교통 완벽 정리 2026: 버스·지하철 요금과 교통패스",
    koLabel: "교토 교통 완벽 정리",
    th: "/th/guides/transport/kyoto-transportation",
    thTitle: "การเดินทางในเกียวโต 2026: รถบัส รถไฟใต้ดิน",
    thLabel: "การเดินทางในเกียวโต",
  },
  // Added 2026-12-29 (task jtk-20261229-TR01): currency exchange in Japan (English page 2,862 GSC
  // impressions and 31 clicks at 7.3 in 28 days, the most-shown untranslated page). Titles carry each
  // market's "where to change money" phrasing (일본 환전 / 공항 환전소 / ATM 수수료, 換日幣哪裡划算 / 機場換匯,
  // 日元兑换 / 机场兑换 / ATM 取现, แลกเงินเยน / เรทดี / ตู้ ATM) so they do not compete with
  // how-much-yen-to-bring-japan (how much cash).
  {
    en: "/guides/money/currency-exchange-japan",
    zhTw: "/zh-tw/guides/money/currency-exchange-japan",
    zhTitle: "在日本換日幣哪裡划算？機場換匯、ATM 領日幣比較 2026",
    zhLabel: "在日本換日幣哪裡划算",
    zhCn: "/zh-cn/guides/money/currency-exchange-japan",
    zhCnTitle: "日元兑换哪里划算？日本机场兑换 vs ATM 取现 2026",
    zhCnLabel: "日元兑换哪里划算",
    ko: "/ko/guides/money/currency-exchange-japan",
    koTitle: "일본 환전 어디서? 공항 환전소 vs ATM 수수료 2026",
    koLabel: "일본 환전 어디서",
    th: "/th/guides/money/currency-exchange-japan",
    thTitle: "แลกเงินเยนที่ไหนเรทดี? แลกเงินที่ญี่ปุ่น vs ตู้ ATM 2026",
    thLabel: "แลกเงินเยนที่ไหนเรทดี",
  },
  // Added 2026-12-28 (task jtk-20261228-TR01): Japan travel budget per day (English page 963 GSC
  // impressions at 6.7 in 28 days, the top untranslated page after the two Wise pages). Titles carry
  // each market's "trip cost / budget per day" phrasing (일본 여행 경비 하루, 日本自由行預算一天多少,
  // 去日本旅游要多少钱, เที่ยวญี่ปุ่น งบเท่าไหร่) so they do not compete with how-much-yen-to-bring-japan (cash).
  {
    en: "/guides/money/japan-travel-budget",
    zhTw: "/zh-tw/guides/money/japan-travel-budget",
    zhTitle: "日本自由行預算一天多少？2026 日本旅遊費用・交通費整理",
    zhLabel: "日本自由行預算一天多少",
    zhCn: "/zh-cn/guides/money/japan-travel-budget",
    zhCnTitle: "去日本旅游要多少钱？2026 日本旅游预算与每天费用",
    zhCnLabel: "去日本旅游要多少钱",
    ko: "/ko/guides/money/japan-travel-budget",
    koTitle: "일본 여행 경비 하루 얼마? 2026 하루 예산·교통비 정리",
    koLabel: "일본 여행 경비 하루 얼마",
    th: "/th/guides/money/japan-travel-budget",
    thTitle: "เที่ยวญี่ปุ่น งบเท่าไหร่ 2026: ค่าใช้จ่ายต่อวันและค่าเดินทาง",
    thLabel: "เที่ยวญี่ปุ่น งบเท่าไหร่",
  },
  // Added 2026-12-27 (task jtk-20261227-TR01): "Do you need travel insurance for Japan?" (English page
  // 1,210 GSC impressions in 28 days, joint first among untranslated pages with wise-vs-revolut-japan).
  // Titles carry each market's "is it needed" phrasing (일본 여행자보험 꼭 필요할까 / 필수 / 병원비,
  // 旅平險 需要保嗎 / 醫療費用, 需要买旅游保险吗 / 医疗费用, จำเป็นไหม / ค่ารักษาพยาบาล) so they do not
  // compete with best-travel-insurance-japan (추천, 推薦, 推荐, ที่ไหนดี).
  {
    en: "/guides/money/japan-travel-insurance",
    zhTw: "/zh-tw/guides/money/japan-travel-insurance",
    zhTitle: "日本旅遊旅平險需要保嗎？2026 規定與醫療費用",
    zhLabel: "日本旅遊旅平險需要保嗎",
    zhCn: "/zh-cn/guides/money/japan-travel-insurance",
    zhCnTitle: "去日本旅游需要买旅游保险吗？2026 规定与医疗费用",
    zhCnLabel: "去日本旅游需要买旅游保险吗",
    ko: "/ko/guides/money/japan-travel-insurance",
    koTitle: "일본 여행자보험 꼭 필요할까? 2026 필수 여부·병원비",
    koLabel: "일본 여행자보험 꼭 필요할까",
    th: "/th/guides/money/japan-travel-insurance",
    thTitle: "ประกันเดินทางญี่ปุ่น จำเป็นไหม 2026: ข้อกำหนดและค่ารักษาพยาบาล",
    thLabel: "ประกันเดินทางญี่ปุ่น จำเป็นไหม",
  },
  // Added 2026-12-26 (task jtk-20261226-TR01): Airalo Japan eSIM review (English page 1,081 GSC
  // impressions at 9.8 in 28 days). Korean writes the brand 에어알로(Airalo) as airalo.com/ko does;
  // zh-tw / zh-cn / th keep the Latin "Airalo" with 評價 / 测评 / รีวิว (airalo.com/zh-TW, /th).
  {
    en: "/guides/esim/airalo-japan-review",
    zhTw: "/zh-tw/guides/esim/airalo-japan-review",
    zhTitle: "Airalo 日本 eSIM 評價 2026：方案費用、網路與設定",
    zhLabel: "Airalo 日本 eSIM 評價",
    zhCn: "/zh-cn/guides/esim/airalo-japan-review",
    zhCnTitle: "Airalo 日本 eSIM 测评 2026：价格、网络与设置",
    zhCnLabel: "Airalo 日本 eSIM 测评",
    ko: "/ko/guides/esim/airalo-japan-review",
    koTitle: "에어알로(Airalo) 일본 eSIM 후기 2026: 요금·통신망·설정",
    koLabel: "에어알로 일본 eSIM 후기",
    th: "/th/guides/esim/airalo-japan-review",
    thTitle: "รีวิว Airalo eSIM ญี่ปุ่น 2026: ราคา เครือข่าย และวิธีตั้งค่า",
    thLabel: "รีวิว Airalo eSIM ญี่ปุ่น",
  },
  // Added 2026-12-11 (task jtk-20261211-TR01): Sakura Mobile review (English page 4,974 GSC
  // impressions at 8.7 in 28 days, the most of any untranslated page). Titles lead with the brand
  // as each market writes it: 사쿠라 모바일 (thebitjoy.com/ko, gigago.com/ko), and the Latin "Sakura
  // Mobile" with 評價 / 日本 eSIM / รีวิว (Trustpilot and tokyocheapo zh_hk, cybernews, Google TH).
  {
    en: "/guides/esim/sakura-mobile-review",
    zhTw: "/zh-tw/guides/esim/sakura-mobile-review",
    zhTitle: "Sakura Mobile 評價 2026：日本 eSIM 與 SIM 卡價格、可靠嗎？",
    zhLabel: "Sakura Mobile 評價",
    zhCn: "/zh-cn/guides/esim/sakura-mobile-review",
    zhCnTitle: "Sakura Mobile 日本 eSIM 评测 2026：eSIM 与 SIM 卡价格、是否可靠",
    zhCnLabel: "Sakura Mobile 评测",
    ko: "/ko/guides/esim/sakura-mobile-review",
    koTitle: "사쿠라 모바일 후기 2026: Sakura Mobile eSIM·SIM 카드 가격, 믿을 만할까?",
    koLabel: "사쿠라 모바일 후기",
    th: "/th/guides/esim/sakura-mobile-review",
    thTitle: "รีวิว Sakura Mobile 2026: ราคา eSIM และซิมการ์ดญี่ปุ่น เชื่อถือได้ไหม",
    thLabel: "รีวิว Sakura Mobile",
  },
  // Added 2026-12-15 (task jtk-20261215-TR03): unlimited Japan eSIM (English page 995 GSC impressions,
  // the untranslated eSIM page with the most). Titles lead with each market's search phrase: 일본 eSIM
  // 무제한 (Naver / Google Korea), 日本 eSIM 吃到飽 (Taiwan / Hong Kong), 日本 eSIM 无限流量 (Singapore /
  // Malaysia) and eSIM ญี่ปุ่น ไม่จำกัด (Thailand).
  {
    en: "/guides/esim/japan-esim-unlimited",
    zhTw: "/zh-tw/guides/esim/japan-esim-unlimited",
    zhTitle: "日本 eSIM 吃到飽推薦 2026：每天價格與實際降速門檻",
    zhLabel: "日本 eSIM 吃到飽",
    zhCn: "/zh-cn/guides/esim/japan-esim-unlimited",
    zhCnTitle: "日本 eSIM 无限流量推荐 2026：每天价格与实际降速门槛",
    zhCnLabel: "日本 eSIM 无限流量",
    ko: "/ko/guides/esim/japan-esim-unlimited",
    koTitle: "일본 eSIM 무제한 추천 2026: 하루 가격과 실제 속도 제한",
    koLabel: "일본 eSIM 무제한",
    th: "/th/guides/esim/japan-esim-unlimited",
    thTitle: "eSIM ญี่ปุ่น ไม่จำกัด 2026: ราคาต่อวันและเกณฑ์ลดความเร็วจริง",
    thLabel: "eSIM ญี่ปุ่น ไม่จำกัด",
  },
  // Added 2026-12-24 (task jtk-20261225-TR03): Shiga Kogen lift ticket prices, season and access (English page 483
  // impressions in 28 days at 8.2; no spare Klook ad id, so aid=119070). Titles carry each market's terms: 시가고원
  // 스키장 / 리프트권 / 가격 (princehotels ko), 志賀高原 滑雪場 纜車票 價格 (princehotels zh-hant, watabi,
  // snowmonkeyresorts zh-hant), 志贺高原 滑雪场 缆车票 价格 (princehotels zh-hans, ctrip, snowmonkeyresorts zh-hans)
  // and Shiga Kogen + ลานสกี / บัตรลิฟต์สกี / ราคา in Thai.
  {
    en: "/guides/attractions/shiga-kogen-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/shiga-kogen-lift-ticket",
    zhTitle: "志賀高原滑雪場纜車票價格 2026-27：一日 ¥9,500、線上 ¥8,500",
    zhLabel: "志賀高原纜車票",
    zhCn: "/zh-cn/guides/attractions/shiga-kogen-lift-ticket",
    zhCnTitle: "志贺高原滑雪场缆车票价格 2026-27：一日 ¥9,500、网上 ¥8,500",
    zhCnLabel: "志贺高原缆车票",
    ko: "/ko/guides/attractions/shiga-kogen-lift-ticket",
    koTitle: "시가고원 스키장 리프트권 가격 2026-27: 1일 ¥9,500, 온라인 ¥8,500",
    koLabel: "시가고원 리프트권",
    th: "/th/guides/attractions/shiga-kogen-lift-ticket",
    thTitle: "ลานสกี Shiga Kogen ราคาบัตรลิฟต์สกี 2026-27: วันละ ¥9,500 ออนไลน์ ¥8,500",
    thLabel: "บัตรลิฟต์สกี Shiga Kogen",
  },
  // Added 2026-12-25 (task jtk-20261225-TR02): Japan eSIM data plans (Klook ad id 1528152 had the most
  // clicks on the site on 23 Dec; 474 GSC impressions at 21.4 in 28 days). Titles lead with each market's
  // phrasing (WebSearch, 24 Dec 2026): 일본 eSIM 데이터 요금제 비교 (holafly ko, navitime ko, tripstore.kr),
  // 日本 eSIM 方案比較推薦 (saily zh-tw, tw.trip.com, holafly zh), 日本 eSIM 流量套餐对比推荐 (roamless zh,
  // nomadesim zh-hans) and เปรียบเทียบแพ็กเกจ eSIM ญี่ปุ่น (th.trip.com, nomadesim th).
  {
    en: "/guides/esim/japan-esim-data-plans",
    zhTw: "/zh-tw/guides/esim/japan-esim-data-plans",
    zhTitle: "日本 eSIM 方案比較推薦 2026：1GB 到吃到飽",
    zhLabel: "日本 eSIM 方案比較",
    zhCn: "/zh-cn/guides/esim/japan-esim-data-plans",
    zhCnTitle: "日本 eSIM 流量套餐对比推荐 2026：1GB 到无限流量",
    zhCnLabel: "日本 eSIM 流量套餐对比",
    ko: "/ko/guides/esim/japan-esim-data-plans",
    koTitle: "일본 eSIM 데이터 요금제 비교 2026: 1GB~무제한",
    koLabel: "일본 eSIM 데이터 요금제 비교",
    th: "/th/guides/esim/japan-esim-data-plans",
    thTitle: "เปรียบเทียบแพ็กเกจ eSIM ญี่ปุ่น",
    thLabel: "เปรียบเทียบแพ็กเกจ eSIM ญี่ปุ่น",
  },
  // Added 2026-12-16 (task jtk-20261216-TR03): Japan eSIM price tracker (English page 1,764 GSC
  // impressions and 11 clicks in 28 days, one of the most-shown untranslated eSIM pages). Titles lead
  // with each market's search phrase: 일본 eSIM 가격 비교 (Naver / Google Korea), 日本 eSIM 價格比較
  // (Taiwan / Hong Kong), 日本 eSIM 价格比较 (Singapore / Malaysia) and eSIM ญี่ปุ่น เปรียบเทียบราคา (Thailand).
  {
    en: "/guides/esim/japan-esim-price-tracker",
    zhTw: "/zh-tw/guides/esim/japan-esim-price-tracker",
    // R03 (17 Dec 2026): zh-tw / zh-cn titles lead with 日本 eSIM 網卡價格 / 网卡价格.
    zhTitle: "日本 eSIM 網卡價格 2026：每 GB 與每天比較",
    zhLabel: "日本 eSIM 網卡價格",
    zhCn: "/zh-cn/guides/esim/japan-esim-price-tracker",
    zhCnTitle: "日本 eSIM 网卡价格 2026：每 GB 和每天比较",
    zhCnLabel: "日本 eSIM 网卡价格",
    ko: "/ko/guides/esim/japan-esim-price-tracker",
    koTitle: "일본 eSIM 가격 비교 2026: 1 GB당 가격과 하루 가격",
    koLabel: "일본 eSIM 가격 비교",
    th: "/th/guides/esim/japan-esim-price-tracker",
    thTitle: "eSIM ญี่ปุ่น เปรียบเทียบราคา 2026: ราคาต่อ GB และต่อวัน",
    thLabel: "eSIM ญี่ปุ่น เปรียบเทียบราคา",
  },
  // Added 2026-12-20 (task jtk-20261220-TR03): the JR Pass price page (GSC 920 impressions, position 28.9
  // in 28 days), which every edition's shinkansen pages were sending to the English page. Titles lead with
  // each market's phrasing: JR 패스 구매 방법 (Naver / Google Korea), JR Pass 全國版 划算嗎 (Taiwan / Hong
  // Kong), JR Pass 全国版 攻略 (Singapore / Malaysia) and JR Pass วิธีซื้อ คุ้มไหม (Thailand).
  {
    en: "/guides/transport/jr-pass-guide",
    zhTw: "/zh-tw/guides/transport/jr-pass-guide",
    zhTitle: "JR Pass 全國版 划算嗎？2026 年 10 月新價格與購買兌換",
    zhLabel: "JR Pass 全國版",
    zhCn: "/zh-cn/guides/transport/jr-pass-guide",
    zhCnTitle: "JR Pass 全国版 攻略 2026：10 月新价格、购买兑换与是否划算",
    zhCnLabel: "JR Pass 全国版 攻略",
    ko: "/ko/guides/transport/jr-pass-guide",
    koTitle: "JR 패스 구매 방법 2026: 10월 1일 새 가격과 더 저렴한지",
    koLabel: "JR 패스 구매 방법",
    th: "/th/guides/transport/jr-pass-guide",
    thTitle: "JR Pass วิธีซื้อ คุ้มไหม 2026: ราคาใหม่ 1 ต.ค. (7 วัน ¥53,000)",
    thLabel: "JR Pass วิธีซื้อ คุ้มไหม",
  },
  // Added 2026-12-20 (task jtk-20261220-TR02): "best eSIM for Japan Reddit" (GSC 2,187 impressions, 10
  // clicks, position 8.6 in 28 days — the most-shown untranslated eSIM page), next to each language's
  // best-esim-japan and japan-esim-unlimited. Titles lead with each market's phrasing: 일본 eSIM 추천 후기
  // (Naver / Google Korea), 日本 eSIM 推薦 心得 (Taiwan / Hong Kong), 日本 eSIM 推荐 评价 (Singapore /
  // Malaysia) and eSIM ญี่ปุ่น ยี่ห้อไหนดี (Thailand).
  {
    en: "/guides/esim/best-esim-japan-reddit",
    zhTw: "/zh-tw/guides/esim/best-esim-japan-reddit",
    zhTitle: "日本 eSIM 推薦 心得 2026：Reddit 網友評價 8 家價格比較",
    zhLabel: "日本 eSIM Reddit 網友評價",
    zhCn: "/zh-cn/guides/esim/best-esim-japan-reddit",
    zhCnTitle: "日本 eSIM 推荐 评价 2026：Reddit 网友常提的 8 家价格对比",
    zhCnLabel: "日本 eSIM Reddit 网友评价",
    ko: "/ko/guides/esim/best-esim-japan-reddit",
    koTitle: "일본 eSIM 추천 후기 2026: 레딧(Reddit)에서 꼽는 8곳 가격 비교",
    koLabel: "일본 eSIM 레딧 추천 후기",
    th: "/th/guides/esim/best-esim-japan-reddit",
    thTitle: "eSIM ญี่ปุ่น ยี่ห้อไหนดี 2026: รีวิวจาก Reddit เปรียบเทียบราคา 8 ราย",
    thLabel: "eSIM ญี่ปุ่น รีวิวจาก Reddit",
  },
  // Added 2026-12-17 (task jtk-20261217-TR03): the Sapporo ski day trip (Teine 40 min, Kiroro, Rusutsu;
  // Klook ski day packages from Sapporo). Titles lead with each market's phrasing: 삿포로 스키장 당일치기
  // (Naver / Google Korea), 札幌 滑雪一日遊 (Taiwan / Hong Kong), 札幌 滑雪一日游 (Singapore / Malaysia) and
  // ทัวร์สกีซัปโปโร (Thailand).
  {
    en: "/guides/attractions/sapporo-ski-day-trip",
    zhTw: "/zh-tw/guides/attractions/sapporo-ski-day-trip",
    zhTitle: "札幌滑雪一日遊 2026-27：手稻 40 分鐘、喜樂樂、留壽都",
    zhLabel: "札幌滑雪一日遊",
    zhCn: "/zh-cn/guides/attractions/sapporo-ski-day-trip",
    zhCnTitle: "札幌滑雪一日游 2026-27：手稻 40 分钟、喜乐乐、留寿都",
    zhCnLabel: "札幌滑雪一日游",
    ko: "/ko/guides/attractions/sapporo-ski-day-trip",
    koTitle: "삿포로 스키장 당일치기 2026-27: 데이네 40분, 키로로, 루스츠",
    koLabel: "삿포로 스키장 당일치기",
    th: "/th/guides/attractions/sapporo-ski-day-trip",
    thTitle: "ทัวร์สกีซัปโปโร 2026-27: เทเนะ 40 นาที คิโรโระ รุสุทสึ",
    thLabel: "ทัวร์สกีซัปโปโร",
  },
  // Added 2026-12-18 (task jtk-20261218-TR03): the Tokyo tea ceremony guide (a Klook Gion tea ceremony
  // was booked on 17 Dec 2026). Titles lead with Tokyo, as the English title does: 도쿄 다도 체험 (Naver /
  // Google Korea), 東京茶道體驗 (Taiwan / Hong Kong), 东京茶道体验 (Singapore / Malaysia) and
  // พิธีชงชาญี่ปุ่น โตเกียว (Thailand); Kyoto (Gion) is in the body and FAQ.
  {
    en: "/guides/attractions/tea-ceremony-japan",
    zhTw: "/zh-tw/guides/attractions/tea-ceremony-japan",
    zhTitle: "東京茶道體驗 2026：10 個地點價格與時間比較",
    zhLabel: "東京茶道體驗",
    zhCn: "/zh-cn/guides/attractions/tea-ceremony-japan",
    zhCnTitle: "东京茶道体验 2026：10 个地点价格与时间比较",
    zhCnLabel: "东京茶道体验",
    ko: "/ko/guides/attractions/tea-ceremony-japan",
    koTitle: "도쿄 다도 체험 2026: 10곳 가격·시간 비교",
    koLabel: "도쿄 다도 체험",
    th: "/th/guides/attractions/tea-ceremony-japan",
    thTitle: "พิธีชงชาญี่ปุ่น โตเกียว 2026: 10 แห่ง ราคาและเวลา",
    thLabel: "พิธีชงชาญี่ปุ่น โตเกียว",
  },
  // Added 2026-12-19 (task jtk-20261219-TR01): the Kyoto tea ceremony guide (a Klook Kyoto tea ceremony was
  // booked on 17 Dec 2026). Titles lead with each market's phrasing: 교토 다도 체험 (Naver / Google Korea),
  // 京都茶道體驗 (Taiwan / Hong Kong), 京都茶道体验 (Singapore / Malaysia) and พิธีชงชา เกียวโต (Thailand).
  {
    en: "/guides/attractions/kyoto-tea-ceremony",
    zhTw: "/zh-tw/guides/attractions/kyoto-tea-ceremony",
    zhTitle: "京都茶道體驗 2026：價格 ¥3,300–¥7,000 與推薦地點",
    zhLabel: "京都茶道體驗",
    zhCn: "/zh-cn/guides/attractions/kyoto-tea-ceremony",
    zhCnTitle: "京都茶道体验 2026：价格 ¥3,300–¥7,000 与地点攻略",
    zhCnLabel: "京都茶道体验",
    ko: "/ko/guides/attractions/kyoto-tea-ceremony",
    koTitle: "교토 다도 체험 2026: 가격 ¥3,300~¥7,000, 추천 장소",
    koLabel: "교토 다도 체험",
    th: "/th/guides/attractions/kyoto-tea-ceremony",
    thTitle: "พิธีชงชา เกียวโต 2026: ราคา ¥3,300–¥7,000 และสถานที่แนะนำ",
    thLabel: "พิธีชงชา เกียวโต",
  },
  // Added 2026-12-18 (task jtk-20261218-TR02): the Sapporo Snow Festival itinerary (festival 4–11 Feb
  // 2027). Titles lead with each market's itinerary phrasing, kept apart from sapporo-snow-festival-tours
  // (dates / tickets): 삿포로 눈축제 여행 코스 (Naver / Google Korea), 札幌雪祭 行程 (Taiwan / Hong Kong and
  // Singapore / Malaysia) and เทศกาลหิมะซัปโปโร แผนเที่ยว (Thailand).
  {
    en: "/guides/attractions/sapporo-snow-festival-itinerary",
    zhTw: "/zh-tw/guides/attractions/sapporo-snow-festival-itinerary",
    zhTitle: "札幌雪祭行程 2027：3天攻略、小樽雪燈之路",
    zhLabel: "札幌雪祭行程",
    zhCn: "/zh-cn/guides/attractions/sapporo-snow-festival-itinerary",
    zhCnTitle: "札幌雪祭行程 2027：3天攻略、小樽雪灯之路",
    zhCnLabel: "札幌雪祭行程",
    ko: "/ko/guides/attractions/sapporo-snow-festival-itinerary",
    koTitle: "삿포로 눈축제 여행 코스 2027: 3일 일정과 오타루",
    koLabel: "삿포로 눈축제 여행 코스",
    th: "/th/guides/attractions/sapporo-snow-festival-itinerary",
    thTitle: "เทศกาลหิมะซัปโปโร แผนเที่ยว 3 วัน 2027: ซัปโปโรและโอตารุ",
    thLabel: "แผนเที่ยวเทศกาลหิมะซัปโปโร",
  },
  // Added 2026-12-18 (task jtk-20261218-TR01): the Kumano Kodo tour (a Klook Kansai day tour with the
  // Awaji / Koyasan / Kumano Kodo routes was booked on 16 Dec 2026). Titles lead with each market's
  // phrasing: 구마노 고도 투어 (Naver / Google Korea), 熊野古道 一日遊 (Taiwan / Hong Kong), 熊野古道 一日游
  // (Singapore / Malaysia) and คุมาโนะโคโด (Thailand).
  {
    en: "/guides/attractions/kumano-kodo-tour",
    zhTw: "/zh-tw/guides/attractions/kumano-kodo-tour",
    zhTitle: "熊野古道一日遊 2026：大阪出發一日遊與兩天徒步比較、價格",
    zhLabel: "熊野古道一日遊",
    zhCn: "/zh-cn/guides/attractions/kumano-kodo-tour",
    zhCnTitle: "熊野古道一日游 2026：大阪出发一日游与两天徒步怎么选、价格",
    zhCnLabel: "熊野古道一日游",
    ko: "/ko/guides/attractions/kumano-kodo-tour",
    koTitle: "구마노 고도 투어 2026: 오사카 출발 당일 투어와 1박 2일 도보 비교, 가격",
    koLabel: "구마노 고도 투어",
    th: "/th/guides/attractions/kumano-kodo-tour",
    thTitle: "คุมาโนะโคโด 2026: ทัวร์ไปเช้าเย็นกลับจากโอซาก้า หรือเดิน 2 วัน และราคา",
    thLabel: "คุมาโนะโคโด",
  },
  // Added 2026-12-17 (task jtk-20261217-TR02): best travel card for Japan (English page 2,778 GSC
  // impressions and 23 clicks in 28 days, the most-shown untranslated page; Wise partner links). Titles
  // lead with each market's search phrasing: 일본 여행 카드 추천 (Naver / Google Korea), 日本旅遊 信用卡
  // 推薦 (Taiwan / Hong Kong), 日本旅游 银行卡 推荐 (Singapore / Malaysia) and บัตรเที่ยวญี่ปุ่น บัตรไหนดี
  // (Thailand).
  {
    en: "/guides/money/best-travel-card-japan",
    zhTw: "/zh-tw/guides/money/best-travel-card-japan",
    zhTitle: "日本旅遊信用卡推薦 2026：澳洲、英國、美國怎麼選",
    zhLabel: "日本旅遊信用卡推薦",
    zhCn: "/zh-cn/guides/money/best-travel-card-japan",
    zhCnTitle: "日本旅游银行卡推荐 2026：澳大利亚、英国、美国怎么选",
    zhCnLabel: "日本旅游银行卡推荐",
    ko: "/ko/guides/money/best-travel-card-japan",
    koTitle: "일본 여행 카드 추천 2026: 호주·영국·미국별 정리",
    koLabel: "일본 여행 카드 추천",
    th: "/th/guides/money/best-travel-card-japan",
    thTitle: "บัตรเที่ยวญี่ปุ่น บัตรไหนดี 2026: ออสเตรเลีย อังกฤษ อเมริกา",
    thLabel: "บัตรเที่ยวญี่ปุ่น บัตรไหนดี",
  },
  // Added 2026-12-16 (task jtk-20261216-TR02): best travel insurance for Japan (English page 3,113 GSC
  // impressions and 16 clicks in 28 days, one of the most-shown untranslated pages). Titles lead with each
  // market's search phrasing: 일본 여행자 보험 추천 (Naver / Google Korea), 日本旅遊保險推薦 (Taiwan / Hong
  // Kong), 日本旅游保险推荐 (Singapore / Malaysia) and ประกันเดินทางญี่ปุ่น (Thailand).
  {
    en: "/guides/money/best-travel-insurance-japan",
    zhTw: "/zh-tw/guides/money/best-travel-insurance-japan",
    zhTitle: "日本旅遊保險推薦 2026：價格與保障比較",
    zhLabel: "日本旅遊保險推薦",
    zhCn: "/zh-cn/guides/money/best-travel-insurance-japan",
    zhCnTitle: "日本旅游保险推荐 2026：价格与保障比较",
    zhCnLabel: "日本旅游保险推荐",
    ko: "/ko/guides/money/best-travel-insurance-japan",
    koTitle: "일본 여행자 보험 추천 2026: 가격·보장 비교",
    koLabel: "일본 여행자 보험 추천",
    th: "/th/guides/money/best-travel-insurance-japan",
    thTitle: "ประกันเดินทางญี่ปุ่น 2026: ที่ไหนดี เทียบราคา",
    thLabel: "ประกันเดินทางญี่ปุ่น",
  },
  // Added 2026-12-15 (task jtk-20261215-TR01): ski travel insurance, the first money-category
  // translation (English page 2,296 GSC impressions and 45 clicks in 28 days, the most clicks of any
  // untranslated page). Titles lead with each market's search phrasing: 일본 스키 여행자보험 (Naver /
  // Google Korea), 日本滑雪 旅遊保險 (Taiwan / Hong Kong), 日本滑雪 旅游保险 (Singapore / Malaysia) and
  // ประกันเดินทาง เล่นสกี ญี่ปุ่น (Thailand). Money pages need nothing else: the editions are real files
  // under pages/<prefix>/guides/money/, picked up like every other category.
  {
    en: "/guides/money/japan-ski-travel-insurance",
    zhTw: "/zh-tw/guides/money/japan-ski-travel-insurance",
    zhTitle: "日本滑雪 旅遊保險推薦 2026：單板、雪道外與北海道親子滑雪",
    zhLabel: "日本滑雪 旅遊保險",
    zhCn: "/zh-cn/guides/money/japan-ski-travel-insurance",
    zhCnTitle: "日本滑雪保险推荐 2026：雪道外保不保，US$62.72 起",
    zhCnLabel: "日本滑雪 旅游保险",
    ko: "/ko/guides/money/japan-ski-travel-insurance",
    koTitle: "일본 스키 여행자보험 추천 2026: 스노보드, 오프피스트, 가족 여행",
    koLabel: "일본 스키 여행자보험",
    th: "/th/guides/money/japan-ski-travel-insurance",
    thTitle: "ประกันเดินทาง เล่นสกี ญี่ปุ่น 2026: สโนว์บอร์ด นอกเส้นทาง และทริปครอบครัวฮอกไกโด",
    thLabel: "ประกันเดินทาง เล่นสกี ญี่ปุ่น",
  },
  // Added 2026-12-05 (task jtk-20261205-TR03): Kintetsu Rail Pass (English page 870 GSC
  // impressions in 28 days; linked from the translated kansai-area-pass and hokuriku-arch-pass).
  // Titles lead with the pass as Kintetsu's own localized pass pages write it: 긴테쓰 레일 패스
  // (kintetsu.co.jp/foreign/korean/ticket/), 近鐵電車周遊券 (chinese-han), 近铁周游券 (chinese-kan)
  // and the Latin "Kintetsu Rail Pass" (the Thai pages keep KINTETSU RAIL PASS as the product name).
  {
    en: "/guides/transport/kintetsu-rail-pass",
    zhTw: "/zh-tw/guides/transport/kintetsu-rail-pass",
    zhTitle: "近鐵電車周遊券 2026：1、2、5 日券價格與是否划算",
    zhLabel: "近鐵電車周遊券",
    zhCn: "/zh-cn/guides/transport/kintetsu-rail-pass",
    zhCnTitle: "近铁周游券 2026：1、2、5 日券价格与是否划算",
    zhCnLabel: "近铁周游券",
    ko: "/ko/guides/transport/kintetsu-rail-pass",
    koTitle: "긴테쓰 레일 패스 2026: 1일, 2일, 5일권 가격과 살 만할까",
    koLabel: "긴테쓰 레일 패스",
    th: "/th/guides/transport/kintetsu-rail-pass",
    thTitle: "Kintetsu Rail Pass 2026: ราคา 1, 2, 5 วัน และคุ้มไหม",
    thLabel: "Kintetsu Rail Pass",
  },
  // Added 2026-12-06 (task jtk-20261206-TR03): JR Kyushu Rail Pass (English page 891 GSC impressions
  // in 28 days, the top untranslated transport pass). Titles lead with the pass as JR Kyushu's own
  // localized pages write it: JR 큐슈 레일패스 (jrkyushu.co.jp/korean, "JR 큐슈 레일 패스", areas
  // 전큐슈/북큐슈/남큐슈), JR九州鐵路周遊券 (jrkyushu.co.jp/chinese), JR九州铁路周游券 (jrkyushu.co.jp/cn)
  // and the Latin "JR Kyushu Rail Pass" for Thai (no Thai JR Kyushu page; Thai results use it).
  {
    en: "/guides/transport/jr-kyushu-rail-pass",
    zhTw: "/zh-tw/guides/transport/jr-kyushu-rail-pass",
    zhTitle: "JR九州鐵路周遊券 2026：全九州版、北部九州版、南部九州版價格",
    zhLabel: "JR九州鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/jr-kyushu-rail-pass",
    zhCnTitle: "JR九州铁路周游券 2026：全九州版、北部九州版、南部九州版价格",
    zhCnLabel: "JR九州铁路周游券",
    ko: "/ko/guides/transport/jr-kyushu-rail-pass",
    koTitle: "JR 큐슈 레일패스 2026: 전큐슈·북큐슈·남큐슈 가격",
    koLabel: "JR 큐슈 레일패스",
    th: "/th/guides/transport/jr-kyushu-rail-pass",
    thTitle: "JR Kyushu Rail Pass 2026: ราคาทุกแบบ",
    thLabel: "JR Kyushu Rail Pass",
  },
  // Added 2026-12-19 (task jtk-20261219-TR03): Yufuin no Mori train (English page reworked 18 Dec, 461 GSC
  // impressions in 28 days), next to each language's JR Kyushu Rail Pass. Titles lead with each market's
  // term: 유후인노모리 예약 (Naver / Google Korea), 由布院之森 預約 (Taiwan / Hong Kong), 由布院之森 预约
  // (Singapore / Malaysia) and รถไฟยูฟุอินโนะโมริ (Thailand).
  {
    en: "/guides/transport/yufuin-no-mori-train",
    zhTw: "/zh-tw/guides/transport/yufuin-no-mori-train",
    zhTitle: "由布院之森 預約 2026：時刻表、JR Pass 訂位與票價",
    zhLabel: "由布院之森",
    zhCn: "/zh-cn/guides/transport/yufuin-no-mori-train",
    zhCnTitle: "由布院之森 预约 2026：时刻表、JR Pass 订票与票价",
    zhCnLabel: "由布院之森",
    ko: "/ko/guides/transport/yufuin-no-mori-train",
    koTitle: "유후인노모리 예약 2026: 시간표·JR패스·요금",
    koLabel: "유후인노모리",
    th: "/th/guides/transport/yufuin-no-mori-train",
    thTitle: "รถไฟยูฟุอินโนะโมริ 2026: ตารางเวลา ราคา",
    thLabel: "รถไฟยูฟุอินโนะโมริ",
  },
  // Added 2026-12-29 (task jtk-20261229-TR03): SUNQ Pass, the Kyushu bus pass (English page 375 GSC
  // impressions at 8.4 in 28 days; a Yufuin→Hakata Klook booking on 27 Dec), next to each language's JR
  // Kyushu Rail Pass and Yufuin no Mori. Titles carry each market's terms, checked 28 Dec 2026: 산큐패스 /
  // 전큐슈·북큐슈 / 가격, SUNQ PASS 九州巴士周遊券 / 全九州 / 北部九州, SUNQ PASS 九州巴士周游券 / 全九州,
  // SUNQ Pass / บัตรรถบัสคิวชู / ราคา.
  {
    en: "/guides/transport/sunq-pass",
    zhTw: "/zh-tw/guides/transport/sunq-pass",
    zhTitle: "SUNQ PASS 九州巴士周遊券 2026：全九州、北部九州票價與使用範圍",
    zhLabel: "SUNQ PASS 九州巴士周遊券",
    zhCn: "/zh-cn/guides/transport/sunq-pass",
    zhCnTitle: "SUNQ PASS 九州巴士周游券 2026：全九州、北部九州票价与使用范围",
    zhCnLabel: "SUNQ PASS 九州巴士周游券",
    ko: "/ko/guides/transport/sunq-pass",
    koTitle: "산큐패스(SUNQ Pass) 2026 가격: 전큐슈·북큐슈·남큐슈 비교",
    koLabel: "산큐패스(SUNQ Pass)",
    th: "/th/guides/transport/sunq-pass",
    thTitle: "SUNQ Pass 2026: ราคาบัตรรถบัสคิวชู และเส้นทางที่ใช้ได้",
    thLabel: "SUNQ Pass บัตรรถบัสคิวชู",
  },
  // Added 2026-12-05 (task jtk-20261205-TR02): Tsugaike Kogen (Hakuba) lift ticket 2026-27 (English
  // page 275 GSC impressions and 18 clicks in 28 days, the most of the lift-ticket pages). Titles lead
  // with 츠가이케 리프트권 (haveagood-holiday.com/ko "츠가이케 마운틴 리조트", matcha-jp.com/ko),
  // 白馬栂池高原滑雪場 (matcha-jp.com/tw, gltjp.com/zh-hant, klook.com/zh-TW blog), 白马栂池高原滑雪场
  // (gs.ctrip.com, gltjp.com/zh-hans) and the Latin "Tsugaike Kogen" (snowmonkeyresorts.com/th, Klook).
  {
    en: "/guides/attractions/tsugaike-kogen-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/tsugaike-kogen-lift-ticket",
    zhTitle: "白馬栂池高原滑雪場纜車票 2026-27：一日票價格",
    zhLabel: "栂池纜車票",
    zhCn: "/zh-cn/guides/attractions/tsugaike-kogen-lift-ticket",
    zhCnTitle: "白马栂池高原滑雪场缆车票 2026-27：一日票价格",
    zhCnLabel: "栂池缆车票",
    ko: "/ko/guides/attractions/tsugaike-kogen-lift-ticket",
    koTitle: "츠가이케 리프트권 2026-27: 하쿠바 1일권 요금",
    koLabel: "츠가이케 리프트권",
    th: "/th/guides/attractions/tsugaike-kogen-lift-ticket",
    thTitle: "บัตรลิฟต์สกี Tsugaike Kogen ฮาคุบะ 2026-27: ราคา",
    thLabel: "บัตรลิฟต์สกี Tsugaike",
  },
  // Added 2026-12-11 (task jtk-20261211-TR02): Hakuba Happo-one lift ticket 2026-27 (English page
  // 354 GSC impressions at 7.8). Titles lead with 하쿠바 핫포오네 리프트권 (todolist-japan.com/ko, the ko
  // tsugaike edition), 白馬八方尾根滑雪場 (snowmonkeyresorts.com/zh-hant), 白马八方尾根滑雪场
  // (gs.ctrip.com, snowmonkeyresorts.com/zh-hans) and the Latin "Happo-one" in Thai (Klook).
  {
    en: "/guides/attractions/hakuba-happo-one-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/hakuba-happo-one-lift-ticket",
    zhTitle: "白馬八方尾根纜車票 2026-27：一日 ¥9,800",
    zhLabel: "八方尾根纜車票",
    zhCn: "/zh-cn/guides/attractions/hakuba-happo-one-lift-ticket",
    zhCnTitle: "白马八方尾根缆车票 2026-27：一日 ¥9,800",
    zhCnLabel: "八方尾根缆车票",
    ko: "/ko/guides/attractions/hakuba-happo-one-lift-ticket",
    koTitle: "하쿠바 핫포오네 리프트권 2026-27: 1일 ¥9,800",
    koLabel: "하쿠바 핫포오네 리프트권",
    th: "/th/guides/attractions/hakuba-happo-one-lift-ticket",
    thTitle: "บัตรลิฟต์สกี Happo-one 2026-27 วันละ ¥9,800",
    thLabel: "บัตรลิฟต์สกี Happo-one",
  },
  // Added 2026-12-19 (task jtk-20261219-TR02): Hakuba Iwatake lift ticket 2026-27 (opened 18 Dec; English
  // page 352 GSC impressions / 22 clicks in 28 days). Titles lead with each market's term, in the Happo-one
  // form: 하쿠바 이와타케 리프트권 (Naver / Google Korea), 白馬岩岳纜車票 (Taiwan / Hong Kong), 白马岩岳缆车票
  // (Singapore / Malaysia) and บัตรลิฟต์สกี Hakuba Iwatake (Thailand).
  {
    en: "/guides/attractions/hakuba-iwatake-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/hakuba-iwatake-lift-ticket",
    zhTitle: "白馬岩岳纜車票 2026-27：一日 ¥7,500 與線上購票價格",
    zhLabel: "白馬岩岳纜車票",
    zhCn: "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket",
    zhCnTitle: "白马岩岳缆车票 2026-27：一日 ¥7,500 与网上购票价格",
    zhCnLabel: "白马岩岳缆车票",
    ko: "/ko/guides/attractions/hakuba-iwatake-lift-ticket",
    koTitle: "하쿠바 이와타케 리프트권 2026-27: 1일 ¥7,500·온라인 예매",
    koLabel: "하쿠바 이와타케 리프트권",
    th: "/th/guides/attractions/hakuba-iwatake-lift-ticket",
    thTitle: "บัตรลิฟต์สกี Hakuba Iwatake 2026-27 วันละ ¥7,500",
    thLabel: "บัตรลิฟต์สกี Hakuba Iwatake",
  },
  // Added 2026-12-13 (task jtk-20261213-TR03): Hakuba Goryu & 47 lift ticket 2026-27 (English page 342 GSC
  // impressions in 28 days at 8.0), so the three Hakuba lift-ticket pages link each other in every language.
  // Titles lead with the task's market terms: 하쿠바 고류 리프트권 가격, 白馬五龍纜車票 價格, 白马五龙缆车票 价格 and
  // Hakuba Goryu บัตรลิฟต์สกี ราคา; Hakuba47 as 하쿠바 47 / 白馬47 / 白马47 / Hakuba47.
  {
    en: "/guides/attractions/hakuba-goryu-47-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/hakuba-goryu-47-lift-ticket",
    zhTitle: "白馬五龍纜車票價格 2026-27：白馬47共通一日票 ¥10,000",
    zhLabel: "白馬五龍纜車票",
    zhCn: "/zh-cn/guides/attractions/hakuba-goryu-47-lift-ticket",
    zhCnTitle: "白马五龙缆车票价格 2026-27：白马47通用一日票 ¥10,000",
    zhCnLabel: "白马五龙缆车票",
    ko: "/ko/guides/attractions/hakuba-goryu-47-lift-ticket",
    koTitle: "하쿠바 고류 리프트권 가격 2026-27: 하쿠바 47 공통 1일 ¥10,000",
    koLabel: "하쿠바 고류 리프트권",
    th: "/th/guides/attractions/hakuba-goryu-47-lift-ticket",
    thTitle: "Hakuba Goryu บัตรลิฟต์สกี ราคา 2026-27 วันละ ¥10,000",
    thLabel: "บัตรลิฟต์สกี Hakuba Goryu",
  },
  // Added 2027-01-01 (task jtk-20270101-TR01): Yufuin & Beppu day tour from Fukuoka (a Klook Yufuin→Hakata
  // booking from Taiwan on 30 Dec; no edition yet), next to each language's Yufuin no Mori, JR Kyushu Rail
  // Pass and SUNQ Pass. Titles lead with each market's phrasing, checked 31 Dec 2026: 후쿠오카 출발 유후인 벳푸
  // 투어 (myrealtrip, waug, livejapan.com/ko Klook listings), 福岡出發由布院別府一日遊 (livejapan.com/zh-tw Klook
  // listings, funtime.com.tw, veltra), 福冈出发由布院别府一日游 (livejapan.com/zh-cn Klook listings,
  // funliday.com/cn) and ทัวร์ยูฟุอิน เบปปุ 1 วัน จากฟุกุโอกะ (trvlogue.com/th).
  {
    en: "/guides/attractions/yufuin-beppu-tour-from-fukuoka",
    zhTw: "/zh-tw/guides/attractions/yufuin-beppu-tour-from-fukuoka",
    zhTitle: "福岡出發由布院別府一日遊 2026：時間、價格與跟團或火車",
    zhLabel: "福岡出發由布院別府一日遊",
    zhCn: "/zh-cn/guides/attractions/yufuin-beppu-tour-from-fukuoka",
    zhCnTitle: "福冈出发由布院别府一日游 2026：时长、价格、跟团还是火车",
    zhCnLabel: "福冈出发由布院别府一日游",
    ko: "/ko/guides/attractions/yufuin-beppu-tour-from-fukuoka",
    koTitle: "후쿠오카 출발 유후인 벳푸 투어 2026: 시간·가격·열차",
    koLabel: "후쿠오카 출발 유후인 벳푸 투어",
    th: "/th/guides/attractions/yufuin-beppu-tour-from-fukuoka",
    thTitle: "ทัวร์ยูฟุอิน เบปปุ 1 วัน จากฟุกุโอกะ 2026",
    thLabel: "ทัวร์ยูฟุอิน เบปปุ จากฟุกุโอกะ",
  },
  // Added 2027-01-01 (task jtk-20270101-TR03): Japan cherry blossom season (seasonal: sakura searches rise from
  // January, so the editions are up before the March–April bloom; no edition yet). Titles lead with each market's
  // phrasing, checked 31 Dec 2026: 일본 벚꽃 개화 시기 (livejapan.com/ko, fun-japan.jp/ko), 日本櫻花季 with 開花預測 /
  // 滿開 (n.yam.com, funliday.com, peoplenews.tw), 日本樱花季 with 开花预测 / 满开 (global.hk01.com, livejapan.com/zh-cn,
  // bring-you.info/zh-hans) and ซากุระญี่ปุ่น (hypebeast.com/th, japan.travel/th).
  {
    en: "/guides/attractions/japan-cherry-blossom-season",
    zhTw: "/zh-tw/guides/attractions/japan-cherry-blossom-season",
    zhTitle: "日本櫻花季 2027：開花預測、滿開日期與賞櫻名所",
    zhLabel: "日本櫻花季",
    zhCn: "/zh-cn/guides/attractions/japan-cherry-blossom-season",
    zhCnTitle: "日本樱花季 2027：开花预测、满开日期与赏樱景点",
    zhCnLabel: "日本樱花季",
    ko: "/ko/guides/attractions/japan-cherry-blossom-season",
    koTitle: "일본 벚꽃 개화 시기 2027: 만개 날짜·명소·투어",
    koLabel: "일본 벚꽃 개화 시기",
    th: "/th/guides/attractions/japan-cherry-blossom-season",
    thTitle: "ซากุระญี่ปุ่น 2027: ช่วงบานและจุดชมซากุระ",
    thLabel: "ซากุระญี่ปุ่น",
  },
  // Added 2027-01-01 (task jtk-20270101-TR02): Kansai Airport to Kyoto (Klook HARUKA and Kyoto→Shin-Osaka
  // bookings on 31 Dec; the main arrival route from Korea, Taiwan and Thailand; no edition yet), next to each
  // language's osaka-airport-transfer and haruka-vs-nankai-rapit. Titles lead with each market's phrasing,
  // checked 31 Dec 2026: 간사이 공항에서 교토 가는 법 (trvlogue.com/ko, kr.trip.com, triptojapan.com/ko),
  // 關西機場到京都 (money101.com.tw, funliday.com, Klook zh-TW blog), 关西机场到京都 (livejapan.com/zh-cn,
  // ekitan.com/zh-cn) and สนามบินคันไซไปเกียวโต (trvlogue.com/th).
  {
    en: "/guides/transport/kansai-airport-to-kyoto",
    zhTw: "/zh-tw/guides/transport/kansai-airport-to-kyoto",
    zhTitle: "關西機場到京都交通 2026：HARUKA、利木津巴士比較",
    zhLabel: "關西機場到京都",
    zhCn: "/zh-cn/guides/transport/kansai-airport-to-kyoto",
    zhCnTitle: "关西机场到京都怎么去 2026：HARUKA 与利木津巴士比较",
    zhCnLabel: "关西机场到京都",
    ko: "/ko/guides/transport/kansai-airport-to-kyoto",
    koTitle: "간사이 공항에서 교토 가는 법 2026: 하루카·리무진 버스",
    koLabel: "간사이 공항에서 교토 가는 법",
    th: "/th/guides/transport/kansai-airport-to-kyoto",
    thTitle: "สนามบินคันไซไปเกียวโต 2026: HARUKA หรือรถบัส",
    thLabel: "สนามบินคันไซไปเกียวโต",
  },
  // Added 2027-01-02 (task jtk-20270102-TR03): Contactless payment in Japan (English page 1,128 GSC impressions
  // in 28 days, the most-shown untranslated page), next to each language's ic-cards-japan and wise-card-japan.
  // Titles lead with each market's phrasing, checked 2 Jan 2027: 일본 신용카드 터치결제 (fun-japan.jp/ko, card-gorilla),
  // 信用卡感應支付 (fun-japan.jp/tw and /hk), 非接触式支付 (the zh-cn ic-cards-japan term; not 闪付) and
  // จ่ายแบบแตะบัตร (fun-japan.jp/th, japan.travel/th).
  {
    en: "/guides/money/contactless-payment-japan",
    zhTw: "/zh-tw/guides/money/contactless-payment-japan",
    zhTitle: "日本信用卡感應支付可以用嗎？2026 地鐵、JR、超商",
    zhLabel: "日本信用卡感應支付",
    zhCn: "/zh-cn/guides/money/contactless-payment-japan",
    zhCnTitle: "日本能用信用卡非接触式支付吗？2026 地铁、JR、便利店",
    zhCnLabel: "日本信用卡非接触式支付",
    ko: "/ko/guides/money/contactless-payment-japan",
    koTitle: "일본 신용카드 터치결제 2026: 지하철·JR·편의점",
    koLabel: "일본 신용카드 터치결제",
    th: "/th/guides/money/contactless-payment-japan",
    thTitle: "จ่ายแบบแตะบัตรญี่ปุ่น 2026: รถไฟ JR ร้านค้า",
    thLabel: "จ่ายแบบแตะบัตรในญี่ปุ่น",
  },
  // Added 2027-01-02 (task jtk-20270102-TR02): Tokyo Disney hotels (Klook Tokyo Disney Resort booking on 31 Dec;
  // 593 GSC impressions in 28 days, the top untranslated page), next to each language's tokyo-disney-tickets and
  // tokyo-disneysea-tickets. Titles lead with each market's phrasing, checked 2 Jan 2027: 도쿄 디즈니 호텔
  // (fun-japan.jp/ko, Naver / Google Korea), 東京迪士尼飯店 (vivianexplore.tw, fun-japan.jp/tw, trvlogue.com/zh-Hant),
  // 东京迪士尼酒店 (the Singapore / Malaysia word; fun-japan.jp/hk) and โรงแรมโตเกียวดิสนีย์ (fun-japan.jp/th).
  // Category and hotel names follow the resort's own kr / tc / sc sites.
  {
    en: "/guides/attractions/tokyo-disney-hotels",
    zhTw: "/zh-tw/guides/attractions/tokyo-disney-hotels",
    zhTitle: "東京迪士尼飯店 2026：迪士尼、公認、好夥伴飯店 16 間",
    zhLabel: "東京迪士尼飯店",
    zhCn: "/zh-cn/guides/attractions/tokyo-disney-hotels",
    zhCnTitle: "东京迪士尼酒店 2026：迪士尼、公认、好伙伴酒店 16 家",
    zhCnLabel: "东京迪士尼酒店",
    ko: "/ko/guides/attractions/tokyo-disney-hotels",
    koTitle: "도쿄 디즈니 호텔 2026: 디즈니·오피셜·파트너 호텔 16곳",
    koLabel: "도쿄 디즈니 호텔",
    th: "/th/guides/attractions/tokyo-disney-hotels",
    thTitle: "โรงแรมโตเกียวดิสนีย์ 2026: เทียบ 16 แห่ง",
    thLabel: "โรงแรมโตเกียวดิสนีย์",
  },
  // Added 2027-01-03 (task jtk-20270103-TR03): Sapporo Teine lift ticket (404 GSC impressions in 28 days, no
  // edition yet; the ski resort inside Sapporo city for January-February and the Snow Festival), next to each
  // language's sapporo-ski-day-trip, furano-lift-ticket and niseko-lift-ticket. Titles lead with each market's
  // name, checked 3 Jan 2027: 삿포로 테이네 스키장 (japan.travel/ko, todolist-japan.com/ko), 札幌手稻滑雪場
  // (livejapan.com/zh-tw, fun-japan.jp/tw and /hk), 札幌手稻滑雪场 (Singapore / Malaysia wording) and
  // ซัปโปโร เทเนะ (japan.travel/th "เทเนะ"), with 리프트권 / 纜車票 / 缆车票 / บัตรลิฟต์สกี as on the furano editions.
  {
    en: "/guides/attractions/sapporo-teine-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/sapporo-teine-lift-ticket",
    zhTitle: "札幌手稻滑雪場纜車票價格 2026-27：一日票與夜間票",
    zhLabel: "札幌手稻滑雪場纜車票",
    zhCn: "/zh-cn/guides/attractions/sapporo-teine-lift-ticket",
    zhCnTitle: "札幌手稻滑雪场缆车票价格 2026-27：一日票与夜场票",
    zhCnLabel: "札幌手稻滑雪场缆车票",
    ko: "/ko/guides/attractions/sapporo-teine-lift-ticket",
    koTitle: "삿포로 테이네 스키장 리프트권 가격 2026-27: 야간권",
    koLabel: "삿포로 테이네 리프트권",
    th: "/th/guides/attractions/sapporo-teine-lift-ticket",
    thTitle: "ซัปโปโร เทเนะ บัตรลิฟต์สกี 2026-27: ราคา",
    thLabel: "บัตรลิฟต์สกีซัปโปโร เทเนะ",
  },
  // Added 2027-01-03 (task jtk-20270103-TR02): ATMs in Japan (837 GSC impressions in 28 days, the most-shown
  // untranslated page), next to each language's contactless-payment-japan, wise-card-japan and
  // how-much-yen-to-bring-japan. Titles lead with each market's phrasing, checked 3 Jan 2027: 일본 ATM 출금
  // (ana.co.jp/ko "출금", livejapan.com/ko, myrealtrip 세븐일레븐 ATM 출금), 日本 ATM 提款 (ana.co.jp/zh/tw
  // 提領, livejapan.com/zh-tw 提款; 7-11 and 郵局 as Taiwanese readers say them), 日本 ATM 取现
  // (ana.co.jp/zh/cn, livejapan.com/zh-cn 取现) and ถอนเงินที่ญี่ปุ่น (ana.co.jp/th "ถอนเงิน").
  {
    en: "/guides/money/atms-in-japan",
    zhTw: "/zh-tw/guides/money/atms-in-japan",
    zhTitle: "日本 ATM 提款 2026：7-11、郵局手續費與上限",
    zhLabel: "日本 ATM 提款",
    zhCn: "/zh-cn/guides/money/atms-in-japan",
    zhCnTitle: "日本 ATM 取现 2026：7-11、邮储银行手续费与限额",
    zhCnLabel: "日本 ATM 取现",
    ko: "/ko/guides/money/atms-in-japan",
    koTitle: "일본 ATM 출금 2026: 세븐은행·유초은행 수수료·한도",
    koLabel: "일본 ATM 출금",
    th: "/th/guides/money/atms-in-japan",
    thTitle: "ถอนเงินที่ญี่ปุ่น ATM 2026: ค่าธรรมเนียม",
    thLabel: "ถอนเงินที่ญี่ปุ่น",
  },
  // Added 2027-01-03 (task jtk-20270103-TR01): Getting around Osaka (Klook Osaka Metro pass booking from
  // Korea on 30 Dec and an Umeda Sky Building booking on 2 Jan; the standard city-transport search for Korean,
  // Taiwanese, Hong Kong and Thai visitors; no edition yet), paired with osaka-to-kyoto. Titles lead with each
  // market's phrasing, checked 2 Jan 2027: 오사카 교통 (japannook.com/ko, tripstore.kr, fun-japan.jp/ko),
  // 大阪交通攻略 (bring-you.info, livejapan.com/zh-tw, hk01.com; bring-you.info/zh-hans, gltjp.com/zh-hans)
  // and การเดินทางในโอซาก้า (osaka-info.jp/th, fun-japan.jp/th).
  {
    en: "/guides/transport/osaka-transportation",
    zhTw: "/zh-tw/guides/transport/osaka-transportation",
    zhTitle: "大阪交通攻略 2026：地鐵票價、一日券與 ICOCA",
    zhLabel: "大阪交通攻略",
    zhCn: "/zh-cn/guides/transport/osaka-transportation",
    zhCnTitle: "大阪交通攻略 2026：地铁票价、一日券与 ICOCA",
    zhCnLabel: "大阪交通攻略",
    ko: "/ko/guides/transport/osaka-transportation",
    koTitle: "오사카 교통 2026: 지하철 요금·1일권·ICOCA 총정리",
    koLabel: "오사카 교통",
    th: "/th/guides/transport/osaka-transportation",
    thTitle: "การเดินทางในโอซาก้า 2026: รถไฟใต้ดิน",
    thLabel: "การเดินทางในโอซาก้า",
  },
  // Added 2027-01-02 (task jtk-20270102-TR01): Osaka to Kyoto (Klook Kyoto→Shin-Osaka booking on 31 Dec;
  // the standard leg for Korean, Taiwanese, Hong Kong and Thai visitors; no edition yet), next to each
  // language's kansai-airport-to-kyoto and kansai-area-pass. Titles lead with each market's phrasing,
  // checked 1 Jan 2027: 오사카에서 교토 가는 법 (tsunagujapan.com/ko, enjoy-osaka-kyoto-kobe.com/ko,
  // trvlogue.com/ko), 大阪到京都交通 (vocus.cc, funtime.com.tw, gltjp.com/zh-hant), 大阪到京都怎么去
  // (triptojapan.com/zh, todolist-japan.com/zh) and โอซาก้าไปเกียวโต (trvlogue.com/th, gltjp.com/th).
  {
    en: "/guides/transport/osaka-to-kyoto",
    zhTw: "/zh-tw/guides/transport/osaka-to-kyoto",
    zhTitle: "大阪到京都交通 2026：阪急、JR、京阪怎麼選",
    zhLabel: "大阪到京都交通",
    zhCn: "/zh-cn/guides/transport/osaka-to-kyoto",
    zhCnTitle: "大阪到京都怎么去 2026：阪急、JR、京阪比较",
    zhCnLabel: "大阪到京都怎么去",
    ko: "/ko/guides/transport/osaka-to-kyoto",
    koTitle: "오사카에서 교토 가는 법 2026: 한큐·JR·게이한 비교",
    koLabel: "오사카에서 교토 가는 법",
    th: "/th/guides/transport/osaka-to-kyoto",
    thTitle: "โอซาก้าไปเกียวโต 2026: JR ฮันคิว เคฮัน",
    thLabel: "โอซาก้าไปเกียวโต",
  },
  // Added 2026-12-31 (task jtk-20261231-TR03): Wise card in Japan (English page 1,504 GSC impressions and
  // 6 clicks in 28 days, the most-shown untranslated page). Titles lead with each market's question,
  // checked 30 Dec 2026: 와이즈 카드 일본 / 세븐일레븐 ATM 수수료 (card-gorilla, okinawaobaksa, myrealtrip),
  // Wise 卡在日本 / 提款 / 手續費 (ANA zh/hk, Expatica zh), Wise 卡在日本能用吗 / 取现 (wise.com/zh-cn help,
  // Expatica zh), บัตร Wise ใช้ที่ญี่ปุ่นได้ไหม / กดเงิน ATM (Thai results).
  {
    en: "/guides/money/wise-card-japan",
    zhTw: "/zh-tw/guides/money/wise-card-japan",
    zhTitle: "Wise 卡在日本好用嗎？2026 7-Eleven ATM 提款手續費與免費額度",
    zhLabel: "Wise 卡在日本好用嗎",
    zhCn: "/zh-cn/guides/money/wise-card-japan",
    zhCnTitle: "Wise 卡在日本能用吗？7-11 ATM 取现手续费与免费额度 2026",
    zhCnLabel: "Wise 卡在日本能用吗",
    ko: "/ko/guides/money/wise-card-japan",
    koTitle: "와이즈 카드 일본 2026: 세븐일레븐 ATM 수수료·무료 한도",
    koLabel: "와이즈 카드 일본 사용법",
    th: "/th/guides/money/wise-card-japan",
    thTitle: "บัตร Wise ใช้ที่ญี่ปุ่นได้ไหม 2026: กดเงิน ATM 7-Eleven ค่าธรรมเนียม",
    thLabel: "บัตร Wise ใช้ที่ญี่ปุ่นได้ไหม",
  },
  // Added 2026-12-31 (task jtk-20261231-TR02): Sushi making class Tokyo (its Klook ad id 1624741 had 10 clicks
  // on 29 Dec). Titles lead with each market's phrasing, checked 30 Dec 2026: 도쿄 스시 만들기 체험 (myrealtrip,
  // triptojapan ko, byfood ko), 東京壽司製作體驗 (byfood zh-tw, livejapan.com/zh-tw), 东京寿司制作体验 (byfood zh,
  // livejapan.com/zh-cn), คลาสทำซูชิ โตเกียว (Thai search results).
  {
    en: "/guides/attractions/tokyo-sushi-making-class",
    zhTw: "/zh-tw/guides/attractions/tokyo-sushi-making-class",
    zhTitle: "東京壽司製作體驗 2026：築地、淺草課程價格與預訂",
    zhLabel: "東京壽司製作體驗",
    zhCn: "/zh-cn/guides/attractions/tokyo-sushi-making-class",
    zhCnTitle: "东京寿司制作体验 2026：筑地、浅草课程价格与预订",
    zhCnLabel: "东京寿司制作体验",
    ko: "/ko/guides/attractions/tokyo-sushi-making-class",
    koTitle: "도쿄 스시 만들기 체험 2026: 츠키지·아사쿠사 클래스 예약",
    koLabel: "도쿄 스시 만들기 체험",
    th: "/th/guides/attractions/tokyo-sushi-making-class",
    thTitle: "คลาสทำซูชิ โตเกียว 2026: สึกิจิ อาซากุสะ ราคาและที่จอง",
    thLabel: "คลาสทำซูชิ โตเกียว",
  },
  // Added 2026-12-31 (task jtk-20261231-TR01): Samurai & ninja experience Tokyo (English page 650 GSC
  // impressions in 28 days; its Klook ad id among the top clicks on 29 Dec). Titles lead with each market's
  // phrasing, checked 30 Dec 2026: 도쿄 사무라이 체험 (mai-ko.com ?locale=ko, myrealtrip), 東京武士體驗
  // (mai-ko.com zh-Hant listing, livejapan.com/zh-tw), 东京武士体验 (mai-ko.com ?locale=zh, GO TOKYO /cn),
  // ประสบการณ์ซามูไร (mai-ko.com ?locale=th, tobu.co.jp/th).
  {
    en: "/guides/attractions/samurai-ninja-experience-tokyo",
    zhTw: "/zh-tw/guides/attractions/samurai-ninja-experience-tokyo",
    zhTitle: "東京武士體驗 2026：忍者體驗價格、時間與怎麼選",
    zhLabel: "東京武士體驗",
    zhCn: "/zh-cn/guides/attractions/samurai-ninja-experience-tokyo",
    zhCnTitle: "东京武士体验 2026：忍者体验价格、时长与怎么选",
    zhCnLabel: "东京武士体验",
    ko: "/ko/guides/attractions/samurai-ninja-experience-tokyo",
    koTitle: "도쿄 사무라이 체험 2026: 닌자 체험 가격과 예약",
    koLabel: "도쿄 사무라이 체험",
    th: "/th/guides/attractions/samurai-ninja-experience-tokyo",
    thTitle: "ประสบการณ์ซามูไร โตเกียว 2026: นินจา ราคา และควรจองแบบไหน",
    thLabel: "ประสบการณ์ซามูไร โตเกียว",
  },
  // Added 2026-12-30 (task jtk-20261230-TR03): Where to stay in Hakuba (English page 561 GSC impressions in
  // 28 days, ski season). Titles lead with each market's phrasing, checked 29 Dec 2026: 하쿠바 숙소 추천
  // (livejapan.com/ko, yeogi.com), 白馬住宿推薦 (livejapan.com/zh-tw), 白马住宿推荐 (snowmonkeyresorts.com/zh-hans,
  // japanican zh-cn), ที่พักฮาคุบะ (todolist-japan.com/th, booking.com th).
  {
    en: "/guides/attractions/where-to-stay-in-hakuba",
    zhTw: "/zh-tw/guides/attractions/where-to-stay-in-hakuba",
    zhTitle: "白馬住宿推薦 2026-27：滑雪住哪區、價格與接駁巴士",
    zhLabel: "白馬住宿推薦",
    zhCn: "/zh-cn/guides/attractions/where-to-stay-in-hakuba",
    zhCnTitle: "白马住宿推荐 2026-27：滑雪住哪个区域、价格与接驳巴士",
    zhCnLabel: "白马住宿推荐",
    ko: "/ko/guides/attractions/where-to-stay-in-hakuba",
    koTitle: "하쿠바 숙소 추천 2026-27: 스키 지역별 위치와 가격",
    koLabel: "하쿠바 숙소 추천",
    th: "/th/guides/attractions/where-to-stay-in-hakuba",
    thTitle: "ที่พักฮาคุบะ 2026-27: เลือกย่านพักสกี ราคา และรถรับส่ง",
    thLabel: "ที่พักฮาคุบะ",
  },
  // Added 2026-12-13 (task jtk-20261213-TR01): JR Sapporo-Furano Area Pass (English page 447 GSC impressions
  // in 28 days, winter in Furano and Asahikawa). Titles lead with 삿포로-후라노 지역 패스 (the task's Korean search
  // term; JR Hokkaido's Korean page writes 에리어 패스, named in the answer), 札幌-富良野區域鐵路周遊券 and
  // 札幌-富良野区域铁路周游券 (JR Hokkaido's own chinese / cn pass pages) and the Latin "Sapporo-Furano Area Pass".
  {
    en: "/guides/transport/sapporo-furano-area-pass",
    zhTw: "/zh-tw/guides/transport/sapporo-furano-area-pass",
    zhTitle: "札幌-富良野區域鐵路周遊券價格 ¥11,000：4 天，冬天划算嗎？",
    zhLabel: "札幌-富良野區域鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/sapporo-furano-area-pass",
    zhCnTitle: "札幌-富良野区域铁路周游券价格 ¥11,000：4 天，冬季是否划算？",
    zhCnLabel: "札幌-富良野区域铁路周游券",
    ko: "/ko/guides/transport/sapporo-furano-area-pass",
    koTitle: "JR 삿포로-후라노 지역 패스 가격 ¥11,000·4일, 겨울에도 살 만할까",
    koLabel: "삿포로-후라노 지역 패스",
    th: "/th/guides/transport/sapporo-furano-area-pass",
    thTitle: "Sapporo-Furano Area Pass ราคา ¥11,000 4 วัน คุ้มไหม 2026",
    thLabel: "Sapporo-Furano Area Pass",
  },
  // Added 2026-12-16 (task jtk-20261216-TR01): Asahiyama Zoo day trip from Sapporo (a Klook Asahiyama Zoo +
  // Shikisai-no-Oka + Blue Pond winter tour booked on 15 Dec 2026), linked from each edition's
  // hokkaido-winter-tours, sapporo-furano-area-pass, otaru-day-trip-from-sapporo and hokkaido-7-day-itinerary.
  // Titles lead with the task's search terms: 아사히야마 동물원 당일치기 (Naver / Google Korea), 旭山動物園一日遊
  // (Taiwan / Hong Kong), 旭山动物园一日游 (Singapore / Malaysia) and สวนสัตว์อาซาฮิยามะ (Thailand).
  {
    en: "/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    zhTw: "/zh-tw/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    zhTitle: "旭山動物園一日遊 2026：札幌出發行程、交通與冬季開放時間",
    zhLabel: "旭山動物園一日遊",
    zhCn: "/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    zhCnTitle: "旭山动物园一日游 2026：札幌出发行程、门票与冬季开放时间",
    zhCnLabel: "旭山动物园一日游",
    ko: "/ko/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    koTitle: "아사히야마 동물원 당일치기 2026: 삿포로 출발 투어와 겨울 운영 시간",
    koLabel: "아사히야마 동물원 당일치기",
    th: "/th/guides/attractions/asahiyama-zoo-day-trip-from-sapporo",
    thTitle: "สวนสัตว์อาซาฮิยามะ 2026: ทัวร์จากซัปโปโร ค่าเข้า และเวลาเปิดหน้าหนาว",
    thLabel: "สวนสัตว์อาซาฮิยามะ",
  },
  // Added 2026-12-21 (task jtk-20261221-TR01): Tomamu Ice Village (English page 413 GSC impressions in 28
  // days, open 20 Dec 2026 – 10 Mar 2027). Titles lead with the task's search terms: 도마무 아이스 빌리지
  // (Naver / Google Korea), 星野 TOMAMU 冰之村 (Hoshino Resorts' Chinese name, Taiwan / Hong Kong), 星野 TOMAMU
  // 冰之村攻略 (Singapore / Malaysia) and หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) (Thailand).
  {
    en: "/guides/attractions/tomamu-ice-village",
    zhTw: "/zh-tw/guides/attractions/tomamu-ice-village",
    zhTitle: "星野 TOMAMU 冰之村 2026-27：開放時間、日期與交通攻略",
    zhLabel: "星野 TOMAMU 冰之村",
    zhCn: "/zh-cn/guides/attractions/tomamu-ice-village",
    zhCnTitle: "星野 TOMAMU 冰之村攻略 2026-27：开放时间、日期与交通",
    zhCnLabel: "星野 TOMAMU 冰之村",
    ko: "/ko/guides/attractions/tomamu-ice-village",
    koTitle: "도마무 아이스 빌리지 2026-27: 운영 기간·시간·가는 법",
    koLabel: "도마무 아이스 빌리지",
    th: "/th/guides/attractions/tomamu-ice-village",
    thTitle: "หมู่บ้านน้ำแข็ง โทมามุ (Ice Village) 2026-27: วันเปิด เวลา และวิธีเดินทาง",
    thLabel: "หมู่บ้านน้ำแข็ง โทมามุ",
  },
  // Added 2026-12-23 (task jtk-20261223-TR01): Tokyo sightseeing bus tour (Klook ad id 1554749: two tickets and
  // ¥1,630 on 21 Dec 2026; GSC 714 impressions in 28 days), linked from the tokyo-observation-decks and
  // tokyo-subway-ticket editions. Titles lead with the task's search terms: 도쿄 시티투어 버스 (Naver / Google Korea),
  // 東京觀光巴士 (Taiwan / Hong Kong), 东京观光巴士 (Singapore / Malaysia) and รถบัสนำเที่ยวโตเกียว (Thailand).
  {
    en: "/guides/attractions/tokyo-sightseeing-bus-tour",
    zhTw: "/zh-tw/guides/attractions/tokyo-sightseeing-bus-tour",
    zhTitle: "東京觀光巴士 2026：哈多巴士與敞篷雙層巴士一日遊比較",
    zhLabel: "東京觀光巴士",
    zhCn: "/zh-cn/guides/attractions/tokyo-sightseeing-bus-tour",
    zhCnTitle: "东京观光巴士 2026：哈多巴士与敞篷双层巴士一日游比较",
    zhCnLabel: "东京观光巴士",
    ko: "/ko/guides/attractions/tokyo-sightseeing-bus-tour",
    koTitle: "도쿄 시티투어 버스 2026: 하토버스·스카이 홉 버스 예약",
    koLabel: "도쿄 시티투어 버스",
    th: "/th/guides/attractions/tokyo-sightseeing-bus-tour",
    thTitle: "รถบัสนำเที่ยวโตเกียว 2026: ราคา Hato Bus และ SKY HOP BUS",
    thLabel: "รถบัสนำเที่ยวโตเกียว",
  },
  // Added 2026-12-23 (task jtk-20261223-TR02): how much yen to bring (sales sheet "articles by search": 4,814
  // impressions and 30 clicks in 28 days, the most-shown untranslated page), linked from the best-travel-card-japan
  // and best-travel-insurance-japan editions. Titles lead with the task's search terms: 일본 여행 엔화 환전 얼마
  // (Naver / Google Korea), 去日本要換多少日幣 (Taiwan), 日本旅游带多少日元现金 (Simplified Chinese) and
  // เที่ยวญี่ปุ่น แลกเงินเยนเท่าไหร่ (Thailand).
  {
    en: "/guides/money/how-much-yen-to-bring-japan",
    zhTw: "/zh-tw/guides/money/how-much-yen-to-bring-japan",
    zhTitle: "去日本要換多少日幣？每天現金 ¥3,000～¥5,000",
    zhLabel: "去日本要換多少日幣",
    zhCn: "/zh-cn/guides/money/how-much-yen-to-bring-japan",
    zhCnTitle: "日本旅游带多少日元现金？每天 ¥3,000～¥5,000",
    zhCnLabel: "日本旅游带多少日元现金",
    ko: "/ko/guides/money/how-much-yen-to-bring-japan",
    koTitle: "일본 여행 엔화 환전 얼마? 현금 하루 ¥3,000~¥5,000",
    koLabel: "일본 여행 엔화 환전 얼마",
    th: "/th/guides/money/how-much-yen-to-bring-japan",
    thTitle: "เที่ยวญี่ปุ่น แลกเงินเยนเท่าไหร่ วันละ ¥3,000–¥5,000",
    thLabel: "เที่ยวญี่ปุ่น แลกเงินเยนเท่าไหร่",
  },
  // Added 2026-12-22 (task jtk-20261222-TR03): smartEX guide (GSC 28 days 925 impressions at 7.0, the most of the
  // untranslated shinkansen pages; Klook 2% shinkansen + Japan Bullet Train), linked from the tokyo-to-kyoto-shinkansen-
  // ticket-booking, jr-pass-guide and ShinkansenWhereToBuy editions. Titles lead with the task's search terms:
  // 스마트EX 예약 방법 (Korea), smartEX 教學 (Taiwan / Hong Kong), smartEX 新干线订票教程 (Singapore / Malaysia) and
  // SmartEX วิธีจองตั๋วชินคันเซ็น (Thailand).
  {
    en: "/guides/transport/smartex-guide",
    zhTw: "/zh-tw/guides/transport/smartex-guide",
    zhTitle: "smartEX 教學 2026：新幹線訂票、註冊與海外信用卡付款",
    zhLabel: "smartEX 教學",
    zhCn: "/zh-cn/guides/transport/smartex-guide",
    zhCnTitle: "smartEX 新干线订票教程 2026：注册与境外信用卡付款",
    zhCnLabel: "smartEX 新干线订票教程",
    ko: "/ko/guides/transport/smartex-guide",
    koTitle: "스마트EX 예약 방법 2026: 신칸센 회원가입·해외 카드 결제",
    koLabel: "스마트EX 예약 방법",
    th: "/th/guides/transport/smartex-guide",
    thTitle: "SmartEX วิธีจองตั๋วชินคันเซ็น 2026: สมัครสมาชิกและจ่ายด้วยบัตรเครดิตต่างประเทศ",
    thLabel: "SmartEX วิธีจองตั๋วชินคันเซ็น",
  },
  // Added 2026-12-22 (task jtk-20261222-TR02): Shirakawa-go bus (Klook ad id 1608494 second of all ads by
  // clicks on 20 Dec; light-up evenings 11–31 Jan 2027), linked with the shirakawago-winter-light-up and
  // kansai-hokuriku-area-pass editions. Titles lead with the task's search terms: 시라카와고 버스 예약 (Korea),
  // 白川鄉巴士 預約 + 合掌村巴士 (Taiwan / Hong Kong), 白川乡巴士 预约 (Singapore / Malaysia) and
  // รถบัสไปชิราคาวาโกะ (Thailand).
  {
    en: "/guides/transport/shirakawa-go-bus",
    zhTw: "/zh-tw/guides/transport/shirakawa-go-bus",
    zhTitle: "白川鄉巴士 預約 2026：金澤、高山合掌村巴士時刻表與票價",
    zhLabel: "白川鄉巴士",
    zhCn: "/zh-cn/guides/transport/shirakawa-go-bus",
    zhCnTitle: "白川乡巴士 预约 2026：金泽、高山出发时刻表与票价攻略",
    zhCnLabel: "白川乡巴士",
    ko: "/ko/guides/transport/shirakawa-go-bus",
    koTitle: "시라카와고 버스 예약 2026: 가나자와·다카야마 시간표와 요금",
    koLabel: "시라카와고 버스",
    th: "/th/guides/transport/shirakawa-go-bus",
    thTitle: "รถบัสไปชิราคาวาโกะ 2026: ตารางเวลาและราคาจากคานาซาว่า ทาคายาม่า",
    thLabel: "รถบัสไปชิราคาวาโกะ",
  },
  // Added 2026-12-22 (task jtk-20261222-TR01): Tokyo to Hakuba (Klook ad id 1608585 among the top sellers: shinkansen
  // Tokyo–Nagano + Nagano–Hakuba shuttle), linked from the Hakuba lift-ticket and jr-east-pass editions. Titles lead
  // with the task's search terms: 도쿄에서 하쿠바 가는 법 (Naver / Google Korea), 東京到白馬 交通 (Taiwan / Hong Kong),
  // 东京到白马 交通攻略 (Singapore / Malaysia) and โตเกียว ไป ฮาคุบะ (Thailand).
  {
    en: "/guides/transport/tokyo-to-hakuba",
    zhTw: "/zh-tw/guides/transport/tokyo-to-hakuba",
    zhTitle: "東京到白馬 交通 2026-27：新幹線、巴士與機場巴士比較",
    zhLabel: "東京到白馬交通",
    zhCn: "/zh-cn/guides/transport/tokyo-to-hakuba",
    zhCnTitle: "东京到白马 交通攻略 2026-27：新干线、巴士与机场巴士比较",
    zhCnLabel: "东京到白马交通",
    ko: "/ko/guides/transport/tokyo-to-hakuba",
    koTitle: "도쿄에서 하쿠바 가는 법 2026-27: 신칸센·버스·공항 버스",
    koLabel: "도쿄에서 하쿠바 가는 법",
    th: "/th/guides/transport/tokyo-to-hakuba",
    thTitle: "โตเกียว ไป ฮาคุบะ 2026-27: ชินคันเซ็น รถบัส และรถบัสจากสนามบิน",
    thLabel: "โตเกียว ไป ฮาคุบะ",
  },
  // Added 2026-12-21 (task jtk-20261221-TR02): Sapporo to Furano (English page 293 GSC impressions in 28 days;
  // winter ski buses and day tours), linked with the furano-lift-ticket, sapporo-furano-area-pass,
  // new-chitose-airport-to-sapporo and tomamu-ice-village editions. Titles lead with the task's search terms:
  // 삿포로 후라노 가는법 (Naver / Google Korea), 札幌到富良野 交通 (Taiwan / Hong Kong), 札幌到富良野 交通 攻略
  // (Singapore / Malaysia) and ซัปโปโร ไป ฟุราโนะ (Thailand).
  {
    en: "/guides/transport/sapporo-to-furano",
    zhTw: "/zh-tw/guides/transport/sapporo-to-furano",
    zhTitle: "札幌到富良野 交通 2026-27：巴士、JR 與冬天滑雪巴士",
    zhLabel: "札幌到富良野交通",
    zhCn: "/zh-cn/guides/transport/sapporo-to-furano",
    zhCnTitle: "札幌到富良野 交通 攻略 2026-27：巴士、JR 与冬季滑雪巴士",
    zhCnLabel: "札幌到富良野交通",
    ko: "/ko/guides/transport/sapporo-to-furano",
    koTitle: "삿포로 후라노 가는법: 버스·JR·겨울 스키 버스(2026-27)",
    koLabel: "삿포로 후라노 가는법",
    th: "/th/guides/transport/sapporo-to-furano",
    thTitle: "ซัปโปโร ไป ฟุราโนะ 2026-27: วิธีเดินทางด้วยรถบัส รถไฟ JR และรถบัสสกี",
    thLabel: "ซัปโปโร ไป ฟุราโนะ",
  },
  // Added 2026-12-21 (task jtk-20261221-TR03): Zao snow monsters tour (English page 143 GSC impressions in 28
  // days; peak January–February, 36 Klook tour buttons, Stay22). Titles lead with the task's search terms:
  // 자오 수빙 투어 (Naver / Google Korea), 藏王樹冰 一日遊 (Taiwan / Hong Kong), 藏王树冰 一日游 with 攻略
  // (Singapore / Malaysia) and ซาโอะ จูเฮียว สโนว์มอนสเตอร์ (Thailand).
  {
    en: "/guides/attractions/zao-snow-monsters-tour",
    zhTw: "/zh-tw/guides/attractions/zao-snow-monsters-tour",
    zhTitle: "藏王樹冰 一日遊 2026-27：最佳季節、纜車、交通與推薦行程",
    zhLabel: "藏王樹冰一日遊",
    zhCn: "/zh-cn/guides/attractions/zao-snow-monsters-tour",
    zhCnTitle: "藏王树冰 一日游攻略 2026-27：最佳季节、缆车、交通与夜间亮灯",
    zhCnLabel: "藏王树冰一日游",
    ko: "/ko/guides/attractions/zao-snow-monsters-tour",
    koTitle: "자오 수빙 투어(스노우 몬스터) 2026-27: 시즌·로프웨이·당일 투어",
    koLabel: "자오 수빙 투어",
    th: "/th/guides/attractions/zao-snow-monsters-tour",
    thTitle: "ทัวร์ซาโอะ จูเฮียว สโนว์มอนสเตอร์ 2026-27: ฤดูกาล กระเช้าลอยฟ้า และวิธีเดินทาง",
    thLabel: "ทัวร์ซาโอะ จูเฮียว สโนว์มอนสเตอร์",
  },
  // Added 2026-12-14 (task jtk-20261214-TR03): Furano Ski Resort lift tickets (English page 235 GSC impressions
  // in 28 days), linked with the Sapporo-Furano Area Pass and Otaru editions for the Hokkaido winter. Titles lead
  // with the task's search terms: 후라노 스키장 리프트권 가격 (Naver / Google Korea), 富良野滑雪場纜車票價格 (Prince
  // Hotels' Traditional Chinese wording), 富良野滑雪场缆车票价格 (Singapore / Malaysia) and ลานสกีฟูราโนะ บัตรลิฟต์สกี
  // ราคา with Furano in Latin.
  {
    en: "/guides/attractions/furano-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/furano-lift-ticket",
    zhTitle: "富良野滑雪場纜車票價格 2026-27：一日票、夜間票與巴士",
    zhLabel: "富良野滑雪場纜車票",
    zhCn: "/zh-cn/guides/attractions/furano-lift-ticket",
    zhCnTitle: "富良野滑雪场缆车票价格 2026-27：一日票、夜场票与巴士",
    zhCnLabel: "富良野滑雪场缆车票",
    ko: "/ko/guides/attractions/furano-lift-ticket",
    koTitle: "후라노 스키장 리프트권 가격 2026-27: 1일권·야간권·버스",
    koLabel: "후라노 스키장 리프트권",
    th: "/th/guides/attractions/furano-lift-ticket",
    thTitle: "ลานสกีฟูราโนะ (Furano) บัตรลิฟต์สกี ราคา 2026-27: รายวัน กลางคืน และรถบัส",
    thLabel: "บัตรลิฟต์สกีฟูราโนะ",
  },
  // Added 2026-12-12 (task jtk-20261212-TR03): JR Kansai-Hokuriku Area Pass (Klook bookings of JR West
  // passes from Thailand on 9 Dec 2026 and a Thunderbird Osaka→Kanazawa booking on 11 Dec 2026). Titles lead
  // with the pass as JR West's own localized pages write it: 간사이 호쿠리쿠 패스 (westjr kr), 關西&北陸地區鐵路
  // 周遊券 (westjr tc), 关西&北陆地区铁路周游券 (westjr sc) and the Latin "Kansai-Hokuriku Area Pass" (westjr th),
  // with the Thunderbird as 썬더버드 / 雷鳥號 / 雷鸟号 / Thunderbird.
  {
    en: "/guides/transport/kansai-hokuriku-area-pass",
    zhTw: "/zh-tw/guides/transport/kansai-hokuriku-area-pass",
    zhTitle: "JR關西&北陸地區鐵路周遊券 2026：¥19,000、7天與路線圖",
    zhLabel: "關西&北陸地區鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/kansai-hokuriku-area-pass",
    zhCnTitle: "关西&北陆地区铁路周游券价格 ¥19,000：雷鸟号与路线图",
    zhCnLabel: "关西&北陆地区铁路周游券",
    ko: "/ko/guides/transport/kansai-hokuriku-area-pass",
    koTitle: "간사이 호쿠리쿠 패스 가격 ¥19,000·썬더버드 노선도",
    koLabel: "간사이 호쿠리쿠 패스",
    th: "/th/guides/transport/kansai-hokuriku-area-pass",
    thTitle: "Kansai-Hokuriku Area Pass ราคา ¥19,000 Thunderbird",
    thLabel: "Kansai-Hokuriku Area Pass",
  },
  // Added 2026-12-11 (task jtk-20261211-TR03): JR Kansai WIDE Area Pass (English page 539 GSC
  // impressions). Titles lead with the pass as JR West's own localized pages write it: 간사이 와이드 패스
  // (westjr kr), 關西廣域鐵路周遊券 (westjr tc), 关西广域铁路周游券 (westjr sc, Pelago zh) and the
  // Latin "Kansai WIDE Area Pass" in Thai (westjr th, gltjp.com/th).
  {
    en: "/guides/transport/kansai-wide-area-pass",
    zhTw: "/zh-tw/guides/transport/kansai-wide-area-pass",
    zhTitle: "JR 關西廣域鐵路周遊券 2026：價格、路線圖與是否划算",
    zhLabel: "關西廣域鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/kansai-wide-area-pass",
    zhCnTitle: "JR 关西广域铁路周游券 2026：价格、路线图与是否划算",
    zhCnLabel: "关西广域铁路周游券",
    ko: "/ko/guides/transport/kansai-wide-area-pass",
    koTitle: "간사이 와이드 패스 가격 2026: 이용 구간·본전·신칸센",
    koLabel: "간사이 와이드 패스",
    th: "/th/guides/transport/kansai-wide-area-pass",
    thTitle: "JR Kansai WIDE Area Pass 2026: ราคา แผนที่ และคุ้มไหม",
    thLabel: "Kansai WIDE Area Pass",
  },
  // Added 2026-12-08 (task jtk-20261207-TR01): Sanrio Puroland, 540 impressions in 28 days on
  // the English page. Titles lead with the park's name as each market searches it:
  // 산리오 퓨로랜드 입장권 (MyRealTrip, WAUG), 三麗鷗彩虹樂園門票 (Rakuten Travel zh-tw, TVBS,
  // funtime), 三丽鸥彩虹乐园门票 (Ctrip, Rakuten Travel zh-cn, LIVE JAPAN) and the Latin
  // "Sanrio Puroland" in Thai, as Thai sellers list it.
  {
    en: "/guides/attractions/sanrio-puroland-tickets",
    zhTw: "/zh-tw/guides/attractions/sanrio-puroland-tickets",
    zhTitle: "三麗鷗彩虹樂園門票 2026：價格、優先入場券、線上與現場購票",
    zhLabel: "三麗鷗彩虹樂園門票",
    zhCn: "/zh-cn/guides/attractions/sanrio-puroland-tickets",
    zhCnTitle: "三丽鸥彩虹乐园门票 2026：价格、优先入场券、线上与现场购票",
    zhCnLabel: "三丽鸥彩虹乐园门票",
    ko: "/ko/guides/attractions/sanrio-puroland-tickets",
    koTitle: "산리오 퓨로랜드 입장권 2026: 가격, 우선 입장, 온라인과 현장",
    koLabel: "산리오 퓨로랜드 입장권",
    th: "/th/guides/attractions/sanrio-puroland-tickets",
    thTitle: "ตั๋ว Sanrio Puroland 2026: ราคา PUROPASS ซื้อออนไลน์หรือหน้างาน",
    thLabel: "ตั๋ว Sanrio Puroland",
  },
  // Added 2026-12-08 (task jtk-20261207-TR02): Osaka airport transfer, 709 impressions in 28 days
  // on the English page. Titles lead with the trip as each market's guides write it:
  // 간사이 공항에서 오사카 가는 법 (gltjp.com/ko, trvlogue.com/ko, kr.trip.com), 關西機場到大阪市區
  // (livejapan.com/zh-tw, trvlogue.com/zh-Hant), 关西机场到大阪市区 (bring-you.info/zh-hans 关西机场到难波,
  // ekitan.com/zh-cn) and สนามบินคันไซ ไปโอซาก้า (gltjp.com/th, enjoy-osaka-kyoto-kobe.com/th).
  {
    en: "/guides/transport/osaka-airport-transfer",
    zhTw: "/zh-tw/guides/transport/osaka-airport-transfer",
    zhTitle: "關西機場到大阪市區交通 2026：南海 Rapi:t、HARUKA、利木津巴士",
    zhLabel: "關西機場到大阪市區",
    zhCn: "/zh-cn/guides/transport/osaka-airport-transfer",
    zhCnTitle: "关西机场到大阪市区交通 2026：南海 Rapi:t、HARUKA、利木津巴士",
    zhCnLabel: "关西机场到大阪市区",
    ko: "/ko/guides/transport/osaka-airport-transfer",
    koTitle: "간사이 공항에서 오사카 가는 법 2026: 라피트, 하루카, 리무진 버스",
    koLabel: "간사이 공항에서 오사카 가는 법",
    th: "/th/guides/transport/osaka-airport-transfer",
    thTitle: "สนามบินคันไซ ไปโอซาก้า 2026: Rapi:t ไปนัมบะ Haruka และรถบัสลีมูซีน",
    thLabel: "สนามบินคันไซ ไปโอซาก้า",
  },
  // Added 2026-12-10 (task jtk-20261209-TR02): HARUKA vs Nankai Rapi:t, 540 impressions in 28 days on the
  // English page, the top untranslated page by impressions. Titles lead with the comparison as each market
  // searches it: 하루카 라피트 비교 (tripstore.kr, thejapanode.com/ko, trvlogue.com/ko), HARUKA vs 南海 Rapi:t
  // 比較 (trvlogue.com/zh-Hant, travel.yam.com 2402), HARUKA 和南海 Rapi:t 哪个好 (pelago.com/zh, extrabux.com/chs)
  // and HARUKA กับ Rapi:t (trvlogue.com/th, ekitan.com/th).
  {
    en: "/guides/transport/haruka-vs-nankai-rapit",
    zhTw: "/zh-tw/guides/transport/haruka-vs-nankai-rapit",
    zhTitle: "HARUKA vs 南海 Rapi:t 比較 2026：去難波搭哪個？",
    zhLabel: "HARUKA 與南海 Rapi:t 比較",
    zhCn: "/zh-cn/guides/transport/haruka-vs-nankai-rapit",
    zhCnTitle: "HARUKA 和南海 Rapi:t 哪个好？关西机场到京都、难波票价与时间（2026）",
    zhCnLabel: "HARUKA 与南海 Rapi:t 比较",
    ko: "/ko/guides/transport/haruka-vs-nankai-rapit",
    koTitle: "하루카 라피트 비교 2026: 간사이 공항에서 교토, 난바 요금과 소요 시간",
    koLabel: "하루카 라피트 비교",
    th: "/th/guides/transport/haruka-vs-nankai-rapit",
    thTitle: "HARUKA กับ Rapi:t 2026: รถไฟจากสนามบินคันไซไปเกียวโต นัมบะ ราคาและเวลา",
    thLabel: "HARUKA กับ Rapi:t",
  },
  // Added 2026-12-14 (task jtk-20261214-TR02): Skyliner vs N'EX, the Narita counterpart of the HARUKA /
  // Rapi:t page (598 impressions in 28 days on the English page). Titles lead with the comparison as each
  // market searches it: 스카이라이너 vs 나리타 익스프레스(N'EX) 비교 / 나리타공항 도쿄 시내 가는법,
  // Skyliner vs 成田特快（N'EX）比較 / 成田機場到東京交通, Skyliner 和成田特快（N'EX）哪个好 / 成田机场到东京市区交通,
  // and Skyliner หรือ N'EX เปรียบเทียบ / เดินทางจากสนามบินนาริตะเข้าโตเกียว.
  {
    en: "/guides/transport/skyliner-vs-nex",
    zhTw: "/zh-tw/guides/transport/skyliner-vs-nex",
    zhTitle: "Skyliner NEX 比較 2026：¥2,580 vs ¥3,140 哪個划算",
    zhLabel: "Skyliner NEX 比較",
    zhCn: "/zh-cn/guides/transport/skyliner-vs-nex",
    zhCnTitle: "Skyliner 和成田特快（N'EX）哪个好？成田机场到东京市区交通票价与时间（2026）",
    zhCnLabel: "Skyliner 与成田特快 N'EX 比较",
    ko: "/ko/guides/transport/skyliner-vs-nex",
    koTitle: "스카이라이너 나리타익스프레스 비교 2026: ¥2,580 vs ¥3,140",
    koLabel: "스카이라이너 나리타익스프레스 비교",
    th: "/th/guides/transport/skyliner-vs-nex",
    thTitle: "Skyliner หรือ N'EX เปรียบเทียบ 2026: เดินทางจากสนามบินนาริตะเข้าโตเกียว ราคาและเวลา",
    thLabel: "Skyliner หรือ N'EX",
  },
  // Added 2026-12-15 (task jtk-20261215-TR02): how to get around Tokyo, the untranslated transport page with
  // the most impressions (2,620 in 28 days) and the entry point to the translated tokyo-subway-ticket,
  // ic-cards-japan, skyliner-vs-nex and tokyo-wide-pass editions. Titles lead with each market's phrase:
  // 도쿄 교통 총정리 (Naver / Google Korea), 東京交通攻略 (Taiwan / Hong Kong), 东京交通攻略 (Singapore /
  // Malaysia) and การเดินทางในโตเกียว (Thailand).
  {
    en: "/guides/transport/tokyo-transportation",
    zhTw: "/zh-tw/guides/transport/tokyo-transportation",
    zhTitle: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較",
    zhLabel: "東京交通攻略",
    zhCn: "/zh-cn/guides/transport/tokyo-transportation",
    zhCnTitle: "东京交通攻略 2026：地铁、JR、交通卡与东京地铁通票，每天交通费比较",
    zhCnLabel: "东京交通攻略",
    ko: "/ko/guides/transport/tokyo-transportation",
    koTitle: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교",
    koLabel: "도쿄 교통 총정리",
    th: "/th/guides/transport/tokyo-transportation",
    thTitle: "การเดินทางในโตเกียว 2026: รถไฟใต้ดิน JR บัตร Suica หรือพาส ค่าใช้จ่ายต่อวัน",
    thLabel: "การเดินทางในโตเกียว",
  },
  // Added 2026-12-10 (task jtk-20261209-TR01): Tokyo to Osaka night bus — a Klook sale on 8 Dec from
  // this page. Titles lead with the trip as each market's guides write it: 도쿄 오사카 야간버스
  // (livejapan.com/ko a2000311, interpark tna titles), 東京到大阪夜行巴士 (livejapan.com/zh-tw a2000311,
  // fun-japan.jp/tw 13343), 东京到大阪夜间巴士 (12go.asia/cn) and รถบัสข้ามคืน โตเกียว โอซาก้า (fun-japan.jp/th 13343).
  {
    en: "/guides/transport/tokyo-to-osaka-night-bus",
    zhTw: "/zh-tw/guides/transport/tokyo-to-osaka-night-bus",
    zhTitle: "東京到大阪夜行巴士比較 2026：¥3,000起、Dream Relier",
    zhLabel: "東京到大阪夜行巴士",
    zhCn: "/zh-cn/guides/transport/tokyo-to-osaka-night-bus",
    zhCnTitle: "东京到大阪夜间巴士（夜巴）：票价、座位、WILLER 与 JR Dream 号",
    zhCnLabel: "东京到大阪夜间巴士",
    ko: "/ko/guides/transport/tokyo-to-osaka-night-bus",
    koTitle: "도쿄 오사카 야간버스 가격과 좌석: 윌러, JR 드림호, VIP 라이너",
    koLabel: "도쿄 오사카 야간버스",
    th: "/th/guides/transport/tokyo-to-osaka-night-bus",
    thTitle: "รถบัสข้ามคืน โตเกียว โอซาก้า: ราคา ที่นั่ง WILLER และ JR Dream",
    thLabel: "รถบัสข้ามคืน โตเกียว โอซาก้า",
  },
  // Added 2026-12-08 (task jtk-20261207-TR03): Hokkaido Rail Pass, 39 impressions / position 9.5
  // in 28 days on the English page. Pass names as JR Hokkaido's own localized pages write them:
  // 홋카이도 레일 패스 (jrhokkaido.co.jp/global/korean), 北海道鐵路周遊券 (global/chinese),
  // 北海道铁路周游券 (global/cn); Thai guides keep the Latin name (trvlogue.com/th, th.trip.com).
  {
    en: "/guides/transport/hokkaido-rail-pass",
    zhTw: "/zh-tw/guides/transport/hokkaido-rail-pass",
    zhTitle: "JR 北海道鐵路周遊券 2026：5 日 ¥22,000，價格與是否划算",
    zhLabel: "JR 北海道鐵路周遊券",
    zhCn: "/zh-cn/guides/transport/hokkaido-rail-pass",
    zhCnTitle: "JR 北海道铁路周游券 2026：5 日 ¥22,000，价格与是否划算",
    zhCnLabel: "JR 北海道铁路周游券",
    ko: "/ko/guides/transport/hokkaido-rail-pass",
    koTitle: "JR 홋카이도 레일패스 2026: 5일 ¥22,000, 가격과 본전 계산",
    koLabel: "JR 홋카이도 레일패스",
    th: "/th/guides/transport/hokkaido-rail-pass",
    thTitle: "JR Hokkaido Rail Pass 2026: ราคา 5 วัน ¥22,000 คุ้มไหม",
    thLabel: "JR Hokkaido Rail Pass",
  },
  // Added 2026-12-09 (task jtk-20261208-TR01): IC cards (Suica / PASMO / ICOCA / TOICA), 1,677
  // impressions in 28 days on the English page. Titles lead with each market's word for the card:
  // 일본 교통카드 (haniseoul.com/ko japan-ic-card-guide, kr.trip.com/blog/suica), 日本交通卡 with
  // 西瓜卡 for Suica (funliday.com, tw.trip.com/blog/japan_traffic_card, gltjp.com/zh-hant and
  // zh-hans) and บัตร Suica (Thai travel results).
  {
    en: "/guides/transport/ic-cards-japan",
    zhTw: "/zh-tw/guides/transport/ic-cards-japan",
    zhTitle: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦",
    zhLabel: "日本交通卡",
    zhCn: "/zh-cn/guides/transport/ic-cards-japan",
    zhCnTitle: "ICOCA 退卡手续费 ¥220？关西机场怎么退｜日本交通卡 2026",
    zhCnLabel: "日本交通卡",
    ko: "/ko/guides/transport/ic-cards-japan",
    koTitle: "일본 교통카드 추천 2026: 스이카·파스모·이코카",
    koLabel: "일본 교통카드",
    th: "/th/guides/transport/ic-cards-japan",
    thTitle: "บัตร Suica PASMO ICOCA TOICA ต่างกันยังไง: บัตร IC ญี่ปุ่น 2026",
    thLabel: "บัตร IC ญี่ปุ่น",
  },
  // Added 2026-12-18 (task jtk-20261218-01): Korean only. GSC 28 days (18 Nov–15 Dec) on the
  // English page: 오사카아키바고카트예약 14 impressions, 오사카아키바고카트 10, 오사카고카트 9 and two
  // more, 36 impressions and 0 clicks. Title leads with 오사카 고카트 and carries 아키바 예약, the
  // words the Korean booking pages (waug, interpark) use.
  {
    en: "/guides/attractions/osaka-go-kart",
    ko: "/ko/guides/attractions/osaka-go-kart",
    koTitle: "오사카 고카트 2026: 아키바 예약·가격·국제면허",
    koLabel: "오사카 고카트",
  },
  // Added 2026-12-23 (task jtk-20261224-TR01): Hirakata Park tickets (Klook sale through the page's
  // ad id on 22 Dec from a Hong Kong buyer; English page 126 impressions in 28 days at 6.4) with the
  // December calendar before the New Year visits. Titles carry each market's terms: 히라카타 파크
  // 입장권 프리패스 (keihan.co.jp/travel/kr, pelago, trazy), 枚方公園 門票 遊樂園 京阪
  // (keihan.co.jp/travel/tw, osaka-info, gltjp, hk.trip.com), 枚方公园 门票 游乐园
  // (keihan.co.jp/travel/cn, gltjp) and Hirakata Park ตั๋ว สวนสนุก.
  {
    en: "/guides/attractions/hirakata-park-tickets",
    zhTw: "/zh-tw/guides/attractions/hirakata-park-tickets",
    zhTitle: "枚方公園門票 2026：遊樂園 Free Pass 價格與營業時間",
    zhLabel: "枚方公園門票",
    zhCn: "/zh-cn/guides/attractions/hirakata-park-tickets",
    zhCnTitle: "枚方公园门票 2026：游乐园 Free Pass 价格与营业时间",
    zhCnLabel: "枚方公园门票",
    ko: "/ko/guides/attractions/hirakata-park-tickets",
    koTitle: "히라카타 파크 입장권 2026: 프리패스 가격, 운영 시간",
    koLabel: "히라카타 파크 입장권",
    th: "/th/guides/attractions/hirakata-park-tickets",
    thTitle: "ตั๋ว Hirakata Park 2026: ราคา Free Pass สวนสนุก",
    thLabel: "ตั๋ว Hirakata Park",
  },
  // Added 2026-12-23 (task jtk-20261224-TR02): Fujiten Snow Resort lift tickets, entrance fees and opening
  // (English page 507 impressions in 28 days at 7.0; Klook lift ticket and the 21 Dec Kawaguchiko tour sale).
  // Titles carry each market's terms: 후지텐 스노우 리조트 / 후지텐 스키장 / 리프트권 / 가와구치코 (livejapan ko,
  // haveagood-holiday ko), 富士天滑雪場 纜車票 河口湖 (gltjp zh-hant, watabi, fun-japan tw), 富士天滑雪场 缆车票
  // 价格 (gltjp zh-hans, haveagood-holiday zh-CN) and Fujiten Snow Resort ลานสกี ภูเขาไฟฟูจิ บัตรลิฟต์สกี (fun-japan th).
  {
    en: "/guides/attractions/fujiten-lift-ticket",
    zhTw: "/zh-tw/guides/attractions/fujiten-lift-ticket",
    zhTitle: "富士天滑雪場纜車票 2026-27：價格、入場費與開放日期",
    zhLabel: "富士天滑雪場纜車票",
    zhCn: "/zh-cn/guides/attractions/fujiten-lift-ticket",
    zhCnTitle: "富士天滑雪场缆车票价格 2026-27：入场费与开放日期",
    zhCnLabel: "富士天滑雪场缆车票",
    ko: "/ko/guides/attractions/fujiten-lift-ticket",
    koTitle: "후지텐 스노우 리조트 리프트권 2026-27: 가격·입장료·개장일",
    koLabel: "후지텐 스노우 리조트 리프트권",
    th: "/th/guides/attractions/fujiten-lift-ticket",
    thTitle: "Fujiten Snow Resort 2026-27: ราคาบัตรลิฟต์สกี ลานสกีภูเขาไฟฟูจิ",
    thLabel: "บัตรลิฟต์สกี Fujiten",
  },
  // Added 2026-12-24 (task jtk-20261225-TR01): Mt. Fuji Panoramic Ropeway fares, winter hours and the December
  // closure (English page 643 impressions in 28 days at 13.4; Klook ad id 1608512, a Kawaguchiko tour sale on 21 Dec).
  // Titles carry each market's terms: 후지산 파노라마 로프웨이 / 가와구치코 / 요금 (gltjp ko, japan.travel ko, livejapan
  // ko), 河口湖 富士山全景纜車 天上山公園 票價 (gltjp zh-hant, japan.travel tw, bring-you), 河口湖 富士山全景缆车 天上山
  // 票价 (gltjp zh-hans, bring-you zh-hans) and กระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway คาวากุจิโกะ ราคา (japan.travel th, gltjp th).
  {
    en: "/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
    zhTw: "/zh-tw/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
    zhTitle: "河口湖富士山全景纜車票價 2026：天上山公園運行時間與停駛日期",
    zhLabel: "富士山全景纜車",
    zhCn: "/zh-cn/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
    zhCnTitle: "河口湖富士山全景缆车票价 2026：天上山运行时间与停运日期",
    zhCnLabel: "富士山全景缆车",
    ko: "/ko/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
    koTitle: "후지산 파노라마 로프웨이 요금 2026: 가와구치코",
    koLabel: "후지산 파노라마 로프웨이",
    th: "/th/guides/attractions/mt-fuji-panoramic-ropeway-tickets",
    thTitle: "กระเช้าลอยฟ้า Mt. Fuji Panoramic Ropeway คาวากุจิโกะ ราคา 2026",
    thLabel: "กระเช้า Mt. Fuji Panoramic Ropeway",
  },
  // Added 2026-12-23 (task jtk-20261224-TR03): how to book Shinkansen tickets online (English page 563 impressions
  // in 28 days at 22.7; Klook Tokyo–Kyoto shinkansen sales on 21 Dec), linked with the smartex-guide and
  // tokyo-to-kyoto-shinkansen-ticket-booking editions. Titles carry each market's terms: 신칸센 예약 방법 / 신칸센
  // 온라인 예약 / 스마트EX (japan-bullettrain ko, todolist-japan, navitime ko), 新幹線訂票 / 線上訂票 / 購票教學
  // (funliday, japan-bullettrain zh-tw, uptogo), 新干线订票 / 网上订票 / 怎么买 (japan-bullettrain zh-cn, jeepe) and
  // จองตั๋วชินคันเซ็น / วิธีจอง / ออนไลน์ (trvlogue, jr-shinkansen.net th, th.trip.com).
  {
    en: "/guides/transport/how-to-book-shinkansen-tickets-online",
    zhTw: "/zh-tw/guides/transport/how-to-book-shinkansen-tickets-online",
    zhTitle: "新幹線訂票購票教學 2026：6 種線上訂票方式與票價",
    zhLabel: "新幹線訂票購票教學",
    zhCn: "/zh-cn/guides/transport/how-to-book-shinkansen-tickets-online",
    zhCnTitle: "新干线订票 2026：网上订票 6 种方式、票价与车票怎么买",
    zhCnLabel: "新干线订票",
    ko: "/ko/guides/transport/how-to-book-shinkansen-tickets-online",
    koTitle: "신칸센 예약 방법 2026: 온라인 예약 6가지·스마트EX·요금",
    koLabel: "신칸센 예약 방법",
    th: "/th/guides/transport/how-to-book-shinkansen-tickets-online",
    thTitle: "วิธีจองตั๋วชินคันเซ็นออนไลน์ 2026: 6 ช่องทาง ราคา และกฎสัมภาระ",
    thLabel: "วิธีจองตั๋วชินคันเซ็นออนไลน์",
  },
  {
    en: "/guides/attractions",
    zhTw: "/zh-tw/guides/attractions",
    zhTitle: "日本景點門票攻略（2026）：官方票價、預約方式與一日遊",
    zhLabel: "日本景點門票",
    zhCn: "/zh-cn/guides/attractions",
    zhCnTitle: "日本景点门票攻略（2026）：官方票价、预约方式与一日游",
    zhCnLabel: "日本景点门票",
  },
];

/**
 * The language entry pages, as a group of the same shape as the ten above, so the
 * hreflang set, the sitemap alternates, the language switch and the i18n audit all
 * treat them exactly like a translated article and need no special case.
 *
 * It is deliberately *not* a row of TRANSLATED_PAGES: that list is the translated
 * guide set, and three pages count it to tell readers how many guides their edition
 * has ("共 10 頁"). An entry page is not a guide. PAGE_GROUPS below is the union, and
 * is what anything matching a route against a group should use.
 */
export const HOME_GROUP: TranslatedPage = {
  en: "/",
  zhTw: "/zh-tw",
  zhTitle: "日本旅遊實用指南（2026）：門票、交通、網卡",
  zhLabel: "日本旅遊實用指南",
  zhCn: "/zh-cn",
  // 2026-11-22 (C01): GSC 28-day CTR 0% at pos 6.7 — the search term 日本旅行指南 and the three things it covers, in that order.
  zhCnTitle: "日本旅行指南 2026：门票・eSIM・交通",
  zhCnLabel: "日本旅行指南",
  ko: "/ko",
  koTitle: "일본 여행 준비 가이드(2026): 티켓, 교통, eSIM",
  koLabel: "일본 여행 준비 가이드",
  th: "/th",
  // Shortened 2026-10-28 to fit the 35-character translated-title budget — see
  // scripts/check-meta-length.js. The other three already did.
  thTitle: "ไกด์เที่ยวญี่ปุ่น 2026: ตั๋ว การเดินทาง eSIM",
  thLabel: "ไกด์เที่ยวญี่ปุ่น",
};

/** Every multilingual group the site publishes: the entry pages, then the guides. */
export const PAGE_GROUPS: TranslatedPage[] = [HOME_GROUP, ...TRANSLATED_PAGES];

/** Which language a route belongs to, from the route alone. */
export function localeOf(route: string): Locale {
  for (const locale of TRANSLATED_LOCALES) {
    const prefix = LOCALE_PREFIX[locale];
    if (route === prefix || route.startsWith(`${prefix}/`)) return locale;
  }
  return "en";
}

/**
 * Which translated edition a route belongs to. English routes answer "zh-tw",
 * because the only callers are the shared translated-page components, which never
 * render on an English page — see components/IntlChrome.tsx.
 */
export function translatedLocaleOf(route: string): TranslatedLocale {
  const locale = localeOf(route);
  return locale === "en" ? "zh-tw" : locale;
}

/** The group a route belongs to, matching any side. Null when the page is English-only. */
export function pairFor(route: string): TranslatedPage | null {
  return (
    PAGE_GROUPS.find(
      (p) => p.en === route || p.zhTw === route || p.zhCn === route || p.ko === route || p.th === route,
    ) ?? null
  );
}

/** One side of a group, by locale. Null where that language does not have the page. */
export function routeOf(page: TranslatedPage, locale: Locale): string | null {
  switch (locale) {
    case "en":
      return page.en;
    case "zh-tw":
      return page.zhTw ?? null;
    case "zh-cn":
      return page.zhCn ?? null;
    case "ko":
      return page.ko ?? null;
    case "th":
      return page.th ?? null;
  }
}

/** The full heading of one side of a group — see TranslatedPage.zhTitle. */
export function titleOf(page: TranslatedPage, locale: TranslatedLocale): string | null {
  switch (locale) {
    case "zh-tw":
      return page.zhTitle ?? null;
    case "zh-cn":
      return page.zhCnTitle ?? null;
    case "ko":
      return page.koTitle ?? null;
    case "th":
      return page.thTitle ?? null;
  }
}

/** The short nav/footer label of one side of a group. */
export function labelOf(page: TranslatedPage, locale: TranslatedLocale): string | null {
  switch (locale) {
    case "zh-tw":
      return page.zhLabel ?? null;
    case "zh-cn":
      return page.zhCnLabel ?? null;
    case "ko":
      return page.koLabel ?? null;
    case "th":
      return page.thLabel ?? null;
  }
}

/** Every group that has a page in `locale`, in declaration order. */
export function pagesIn(locale: TranslatedLocale): TranslatedPage[] {
  return TRANSLATED_PAGES.filter((p) => routeOf(p, locale) !== null);
}

/** Every page an edition publishes: its entry page, any hub, and its guides. */
export function editionPageCount(locale: TranslatedLocale): number {
  return PAGE_GROUPS.filter((p) => routeOf(p, locale) !== null).length;
}

/**
 * The guides in an edition, counted the way the English home counts them: articles only,
 * so neither the entry page nor the /guides/attractions hub is a guide.
 */
export function editionGuideCount(locale: TranslatedLocale): number {
  return pagesIn(locale).filter((p) => p.en !== "/guides/attractions").length;
}

/**
 * The English route for any route. For a translated page this is its translation
 * source; for an English page, itself. Used for the language switch and for
 * x-default, both of which fall back to English.
 */
export function enRouteFor(route: string): string {
  const locale = localeOf(route);
  if (locale === "en") return route;
  const paired = pairFor(route);
  if (paired) return paired.en;
  // Not in the list: strip the prefix, which is where the English page would be if
  // it exists. "/zh-tw" alone strips to "" — that is the home page.
  return route.slice(LOCALE_PREFIX[locale].length) || "/";
}

/**
 * Where the language switch sends a reader who is on `route` and picks `locale`.
 *
 * The translation of this exact page when there is one; that edition's entry page
 * when there is not. Before 2026-10-21 the second half did not exist, so the switch
 * was hidden on every page outside the group list — which is the whole of the site
 * bar thirty pages, and is why nobody could find it. Dropping someone on a different
 * page in the language they asked for is a worse answer than the translation and a
 * much better one than no answer.
 */
export function switchTargetFor(route: string, locale: Locale): string {
  const pair = pairFor(route);
  return (pair && routeOf(pair, locale)) || LOCALE_HOME[locale];
}

/** True when `locale` has this exact page, rather than only its entry page. */
export function hasTranslation(route: string, locale: Locale): boolean {
  const pair = pairFor(route);
  return pair ? routeOf(pair, locale) !== null : false;
}

/**
 * The edition a browser's language list asks for, or null.
 *
 * Read by components/LanguageNotice.tsx, which offers a one-line link and never
 * redirects: an automatic redirect on Accept-Language would show Googlebot — which
 * crawls from the US with no language preference — a different page from the one a
 * reader sees, and risks the whole translated set being read as cloaking.
 *
 * Only the specific tags are honoured. zh-TW, zh-HK and zh-Hant mean Traditional;
 * zh-CN, zh-SG and zh-Hans mean Simplified. A bare `zh` is not matched at all,
 * because it does not say which script, and guessing wrong puts a Taiwanese reader
 * on the Simplified edition. First match in the list wins, so the browser's own
 * priority order decides.
 */
export function localeFromBrowserLanguages(tags: readonly string[]): TranslatedLocale | null {
  for (const raw of tags) {
    const tag = raw.toLowerCase();
    if (/^zh-(tw|hk|hant)\b/.test(tag)) return "zh-tw";
    if (/^zh-(cn|sg|hans)\b/.test(tag)) return "zh-cn";
    if (/^ko\b/.test(tag)) return "ko";
    if (/^th\b/.test(tag)) return "th";
  }
  return null;
}

export function absoluteUrl(route: string): string {
  return route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;
}

export type HreflangAlternate = { hreflang: string; href: string };

/**
 * The full alternate set for one route — one entry per hreflang value of every
 * language that actually has this page, plus x-default on the English one. Every
 * side of a group emits the identical list, which is what Google requires before it
 * will believe the cluster. Returns [] for pages that exist in English only, where
 * there is nothing to declare.
 *
 * A language without the page contributes nothing: the five pages that are not in
 * Korean or Thai declare the Chinese cluster only, exactly as they did before those
 * editions existed.
 */
export function hreflangAlternates(route: string): HreflangAlternate[] {
  const pair = pairFor(route);
  if (!pair) return [];
  const out: HreflangAlternate[] = [];
  for (const locale of LOCALES) {
    const side = routeOf(pair, locale);
    if (!side) continue;
    for (const hreflang of HREFLANG[locale]) out.push({ hreflang, href: absoluteUrl(side) });
  }
  out.push({ hreflang: "x-default", href: absoluteUrl(pair.en) });
  return out;
}

const THAI_MONTHS = [
  "มกราคม",
  "กุมภาพันธ์",
  "มีนาคม",
  "เมษายน",
  "พฤษภาคม",
  "มิถุนายน",
  "กรกฎาคม",
  "สิงหาคม",
  "กันยายน",
  "ตุลาคม",
  "พฤศจิกายน",
  "ธันวาคม",
];

/**
 * "2026-10-20" -> "2026年10月" / "2026년 10월" / "ตุลาคม 2026" — the translated form
 * of the "Updated" badge. Hand-rolled rather than toLocaleDateString so the server
 * and the browser render the identical string with no ICU data in the bundle.
 *
 * Thai years are written in the Gregorian era here, not the Buddhist one. These
 * pages quote the same facts as the English page, including its dates, and 2026 is
 * also what the operators' own booking calendars show a Thai visitor.
 */
export function monthLabel(iso: string, locale: TranslatedLocale): string {
  const [y, m] = iso.split("-").map(Number);
  if (locale === "ko") return `${y}년 ${m}월`;
  if (locale === "th") return `${THAI_MONTHS[m - 1]} ${y}`;
  return `${y}年${m}月`;
}

/** "2026-10-19" -> "2026年10月19日" / "2026년 10월 19일" / "19 ตุลาคม 2026". */
export function dateLabel(iso: string, locale: TranslatedLocale): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (locale === "ko") return `${y}년 ${m}월 ${d}일`;
  if (locale === "th") return `${d} ${THAI_MONTHS[m - 1]} ${y}`;
  return `${y}年${m}月${d}日`;
}

/**
 * A price string from lib/attraction-prices.ts, read out in the page's language.
 *
 * Those records are written the way the English guides print them — "from ¥3,400",
 * "Free" — and the figure is the fact, not the English around it. This moves the
 * English qualifier into the target language ("¥3,400 起", "¥3,400부터",
 * "เริ่มต้น ¥3,400") without touching the number, so every edition quotes the same
 * amount and no page has its own copy of it. Anything already language-neutral
 * ("¥2,500", "¥3,900 – ¥6,900", "¥6,600~") is returned unchanged.
 */
export function priceLabel(value: string | null | undefined, locale: TranslatedLocale): string {
  if (!value) return "—";
  const v = value.trim();
  if (/^free$/i.test(v)) {
    if (locale === "zh-tw") return "免費";
    if (locale === "zh-cn") return "免费";
    if (locale === "ko") return "무료";
    return "ฟรี";
  }
  const from = v.match(/^from\s+(.+)$/i);
  if (from) {
    if (locale === "ko") return `${from[1]}부터`;
    if (locale === "th") return `เริ่มต้น ${from[1]}`;
    // "起" is the same word in both Chinese scripts.
    return `${from[1]} 起`;
  }
  return v;
}

// ── Chinese entry points ────────────────────────────────────────────────────
// The twenty Chinese pages call these; they are the three functions above with the
// script fixed. Kept as their own names because "zh" is the one locale where a page
// has to say which script it is in (zhPrice("Free", "zh-cn") is 免费, not 免費).

/** "2026-10-20" -> "2026年10月". */
export function zhMonthLabel(iso: string): string {
  return monthLabel(iso, "zh-tw");
}

/** "2026-10-19" -> "2026年10月19日", for "checked on" lines. */
export function zhDateLabel(iso: string): string {
  return dateLabel(iso, "zh-tw");
}

/** A price record read out in Chinese — see priceLabel. */
export function zhPrice(value: string | null | undefined, locale: ZhLocale = "zh-tw"): string {
  return priceLabel(value, locale);
}
