import styles from "../styles/BestEsimJapan.module.css";
import type { Locale } from "../lib/i18n";

/**
 * Shared tables for /guides/transport/kintetsu-rail-pass and its ko / zh-tw / zh-cn / th editions
 * (task jtk-20261212-R04), so every language prints the same numbers.
 *
 * Sources, read 12 December 2026 unless dated otherwise:
 *   - kintetsu.co.jp/foreign/english/ticket/krp_1day|krp_2day|krp_5day|krp_5dayplus.html — prices
 *     ¥1,900/¥3,700/¥4,900/¥6,700 (child ¥950/¥1,850/¥2,450/¥3,350), zones, bus areas, "Passes cannot
 *     be used for ropeways", limited express always extra.
 *   - kintetsu.co.jp/foreign/english/ticket/get.html — two sales channels: Kintetsu online (digital
 *     ticket) and travel agencies outside Japan. No station-sold pass is listed.
 *   - kintetsu.co.jp/foreign/english/about/station/route_map/ and route_map_en.pdf (200); the Mie bus
 *     map foreign/guidebook/pdf/mie_2024.pdf (200), linked from the 5day plus page.
 *   - japanrailpass.net/en/about_jrp/route/ — Rapid "Mie" (Nagoya–Toba): Kawarada–Tsu is Ise Tetsudo
 *     Railway and needs a separate fare. isetetu.co.jp/guide/ lists the JAPAN RAIL PASS among tickets
 *     that do not include the Ise Railway fare. Kintetsu is not among the pass's non-JR sections.
 *   - jr-odekake.net きっぷのルール Dec 2026 p.41 — JR fixed fares Kyoto–Nara ¥720, JR Namba–Nara ¥580,
 *     Tennoji–Nara ¥510.
 *   - en.ise-kanko.jp/access/ (Ise City) — Nagoya→Iseshi by Kintetsu Limited Express or JR Rapid Mie
 *     about 1 h 20 min; Osaka-Namba→Iseshi by Kintetsu Limited Express about 1 h 45 min. No JR route
 *     from Osaka is given.
 * Carried with their dates: Kintetsu fares (fare table 4 Nov 2026; Osaka/Kyoto/Nara rows from the
 * AONIYOSHI fare table 27 Nov 2026) and the Kyoto/Osaka–Nara journey times from Nara's official
 * travel guide (26 Oct 2026), both as on the nara-day-trip and kintetsu-rail-pass pages.
 */

export const KINTETSU_FACTS_CHECKED = "2026-12-12";
export const KINTETSU_ROUTE_MAP_URL = "https://www.kintetsu.co.jp/foreign/english/about/station/route_map/";
export const KINTETSU_ROUTE_MAP_PDF = "https://www.kintetsu.co.jp/foreign/assets/ticket/krp/pdf/route_map_en.pdf";
export const KINTETSU_MIE_BUS_MAP_PDF = "https://www.kintetsu.co.jp/foreign/guidebook/pdf/mie_2024.pdf";
const PASS_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/";
const BUY_URL = "https://www.kintetsu.co.jp/foreign/english/ticket/get.html";
const JRP_ROUTE_URL = "https://japanrailpass.net/en/about_jrp/route/";
const JR_FARES_URL = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index41.html";
const ISE_ACCESS_URL = "https://en.ise-kanko.jp/access/";

type Row = [string, string, string, string, string, string, string];

type Copy = {
  jrHead: string[];
  jrRows: Row[];
  jrNote: string;
  passHead: string[];
  passRows: Row[];
  passNote: string;
  lastChecked: string;
  mapIntro: string;
  mapLinks: [string, string][];
  busHead: string;
  busRows: string[];
  busNote: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    jrHead: ["Trip (one way)", "JR route (JR Pass valid)", "JR time", "JR fare", "Kintetsu route (Kintetsu Rail Pass valid)", "Kintetsu time", "Kintetsu fare"],
    jrRows: [
      ["The answer", "The JR Pass covers JR trains only", "Similar to Nara; same 1 h 20 min Nagoya–Ise", "Free on the JR Pass, except the Ise Railway section to Ise", "No Kintetsu train is on the JR Pass, limited express or not", "Fastest from Osaka-Namba and to Ise", "Fare plus a limited express ticket on limited expresses"],
      ["Kyoto → Nara", "JR Nara Line Rapid → JR Nara", "About 41 min", "¥720", "Kintetsu Limited Express → Kintetsu-Nara", "About 34 min", "¥760 + ¥520 limited express = ¥1,280 (¥760 on an Express)"],
      ["Osaka-Namba → Nara", "JR Yamatoji Line from JR Namba or Tennoji → JR Nara", "About 36 min from Tennoji (Rapid)", "¥580 from JR Namba, ¥510 from Tennoji", "Kintetsu Express → Kintetsu-Nara", "About 34 min", "¥680, no surcharge"],
      ["Osaka → Ise", "No direct JR line: Shinkansen to Nagoya, then Rapid Mie", "Two trains via Nagoya", "JR Pass covers JR; the Ise Railway Kawarada–Tsu fare is extra", "Kintetsu Limited Express, Osaka-Namba → Ise-shi", "About 1 h 45 min", "¥2,170 + ¥1,340 = ¥3,510"],
      ["Nagoya → Ise", "JR Rapid Mie, Nagoya → Ise-shi", "About 1 h 20 min", "JR Pass, plus the Ise Railway Kawarada–Tsu fare", "Kintetsu Limited Express, Kintetsu-Nagoya → Ise-shi", "About 1 h 20 min", "¥1,740 + ¥1,340 = ¥3,080"],
    ],
    jrNote:
      "Adult, one way. JR fares are JR West's fixed fares (Dec 2026 ticket rules, p.41). The Rapid Mie runs on the Ise Railway between Kawarada and Tsu, which japanrailpass.net and Ise Railway both say the JR Pass does not cover. Ise times are Ise City's official figures; Kyoto and Osaka to Nara times are from Nara's official travel guide (read 2026-10-26). Kintetsu fares are from Kintetsu's fare tables (Ise and Nagoya 2026-11-04; Osaka, Kyoto and Nara 2026-11-27).",
    passHead: ["Pass", "Adult", "Child (6–11)", "Valid", "Kintetsu lines", "Buses included", "Where to buy"],
    passRows: [
      ["The answer", "¥1,900–¥6,700", "Half price", "1, 2 or 5 days", "1day/2day: Osaka, Nara, Kyoto. 5day/plus: every Kintetsu line to Nagoya and Ise-Shima", "Only the 5day plus adds the Ise-Shima buses", "Digital ticket: Kintetsu online or a travel agency outside Japan"],
      ["1day", "¥1,900", "¥950", "Date of use", "Osaka-Namba–Kintetsu-Nara, Kyoto–Tsutsui, Nagata–Ikoma, Toriimae–Ikomasanjo", "Nara Kotsu: Nara Park, Nishinokyo, Horyuji", "Online or overseas agency"],
      ["2day", "¥3,700", "¥1,850", "2 consecutive days", "All Kintetsu lines in Osaka, Nara and Kyoto prefectures", "Nara Kotsu: Nara Park, Nishinokyo, Horyuji, Asuka, Muro, Yamanobe-no-Michi", "Online or overseas agency"],
      ["5day", "¥4,900", "¥2,450", "5 consecutive days", "All Kintetsu lines plus the Iga Tetsudo line", "None", "Online or overseas agency"],
      ["5day plus", "¥6,700", "¥3,350", "5 consecutive days", "All Kintetsu lines plus the Iga Tetsudo line", "Nara Kotsu (2day areas), Mie Kotsu and Toba City Kamome buses (areas below)", "Online or overseas agency"],
    ],
    passNote:
      "Under-6s ride free. Kintetsu's purchase guidance lists two channels, its own online store (a digital QR ticket) and travel agencies outside Japan; no station-sold paper pass is listed. Limited express tickets are extra on every pass.",
    lastChecked: "Last checked",
    mapIntro: "Kintetsu publishes its network map for pass holders in three forms:",
    mapLinks: [
      ["Railway Network Map (interactive, station by station)", KINTETSU_ROUTE_MAP_URL],
      ["Route map PDF (English)", KINTETSU_ROUTE_MAP_PDF],
      ["Mie bus route map PDF (5day plus buses)", KINTETSU_MIE_BUS_MAP_PDF],
    ],
    busHead: "Mie Kotsu and Toba City Kamome bus areas on the 5day plus:",
    busRows: [
      "Matsusaka, Ise, Toba and Shima",
      "Nabari Station west exit / Akame-guchi Station – Akame Falls (Akamedaki)",
      "Aqua Ignis – Kintetsu Yunoyama-Onsen Station – Gozaisho Ropeway (the ropeway itself is not covered)",
      "Kuwana / Kintetsu-Nagashima Station – Nabana no Sato (the departure station changes by season)",
    ],
    busNote: "Show the pass to the driver when you get off. Passes cannot be used on ropeways.",
  },
  ko: {
    jrHead: ["구간(편도)", "JR 경로(JR 패스 이용 가능)", "JR 소요 시간", "JR 운임", "긴테쓰 경로(긴테쓰 레일 패스 이용 가능)", "긴테쓰 소요 시간", "긴테쓰 운임"],
    jrRows: [
      ["요약", "JR 패스는 JR 열차만 이용 가능", "나라는 비슷, 나고야–이세는 같은 약 1시간 20분", "JR 패스로 무료. 단, 이세행은 이세 철도 구간 별도", "긴테쓰 열차는 특급이든 아니든 JR 패스로 탈 수 없음", "오사카난바 출발과 이세행은 긴테쓰가 빠름", "특급은 운임 + 특급권"],
      ["교토 → 나라", "JR 나라선 쾌속 → JR 나라", "약 41분", "¥720", "긴테쓰 특급 → 긴테쓰나라", "약 34분", "¥760 + 특급 ¥520 = ¥1,280(급행은 ¥760)"],
      ["오사카난바 → 나라", "JR 난바 또는 덴노지에서 JR 야마토지선 → JR 나라", "덴노지에서 약 36분(쾌속)", "JR 난바에서 ¥580, 덴노지에서 ¥510", "긴테쓰 급행 → 긴테쓰나라", "약 34분", "¥680, 추가 요금 없음"],
      ["오사카 → 이세", "직통 JR 노선 없음: 신칸센으로 나고야, 이어서 쾌속 미에", "나고야에서 환승", "JR 구간은 JR 패스, 이세 철도 가와라다–쓰 구간 운임은 별도", "긴테쓰 특급, 오사카난바 → 이세시", "약 1시간 45분", "¥2,170 + ¥1,340 = ¥3,510"],
      ["나고야 → 이세", "JR 쾌속 미에, 나고야 → 이세시", "약 1시간 20분", "JR 패스 + 이세 철도 가와라다–쓰 구간 운임", "긴테쓰 특급, 긴테쓰나고야 → 이세시", "약 1시간 20분", "¥1,740 + ¥1,340 = ¥3,080"],
    ],
    jrNote:
      "성인 편도 기준입니다. JR 운임은 JR 서일본의 특정 운임(2026년 12월 「きっぷのルール」 41쪽)입니다. 쾌속 미에는 가와라다–쓰 구간에서 이세 철도 선로를 달리며, japanrailpass.net과 이세 철도 모두 이 구간은 JR 패스로 탈 수 없다고 안내합니다. 이세 소요 시간은 이세시 공식 관광 사이트, 교토와 오사카에서 나라까지의 소요 시간은 나라 공식 관광 가이드(2026-10-26 확인) 기준입니다. 긴테쓰 운임은 긴테쓰 운임표 기준입니다(이세, 나고야 2026-11-04, 오사카, 교토, 나라 2026-11-27).",
    passHead: ["패스", "성인", "어린이(6~11세)", "이용 기간", "긴테쓰 노선", "포함된 버스", "구매처"],
    passRows: [
      ["요약", "¥1,900~¥6,700", "성인의 절반", "1일, 2일, 5일", "1day/2day는 오사카, 나라, 교토. 5day/plus는 나고야와 이세시마까지 긴테쓰 전 노선", "이세시마 버스는 5day plus에만 포함", "디지털 티켓: 긴테쓰 온라인 또는 일본 밖 여행사"],
      ["1day", "¥1,900", "¥950", "이용 당일", "오사카난바–긴테쓰나라, 교토–쓰쓰이, 나가타–이코마, 도리이마에–이코마산조", "나라 교통: 나라 공원, 니시노쿄, 호류지", "온라인 또는 해외 여행사"],
      ["2day", "¥3,700", "¥1,850", "연속 2일", "오사카부, 나라현, 교토부의 긴테쓰 전 노선", "나라 교통: 나라 공원, 니시노쿄, 호류지, 아스카, 무로, 야마노베노미치", "온라인 또는 해외 여행사"],
      ["5day", "¥4,900", "¥2,450", "연속 5일", "긴테쓰 전 노선과 이가 철도", "없음", "온라인 또는 해외 여행사"],
      ["5day plus", "¥6,700", "¥3,350", "연속 5일", "긴테쓰 전 노선과 이가 철도", "나라 교통(2day 지역), 미에 교통, 도바시 가모메 버스(아래 지역)", "온라인 또는 해외 여행사"],
    ],
    passNote:
      "6세 미만은 무료입니다. 긴테쓰 구매 안내에 나온 판매처는 긴테쓰 온라인(QR 디지털 티켓)과 일본 밖 여행사 두 곳이며, 역에서 파는 종이 패스는 안내되어 있지 않습니다. 모든 패스에서 특급권은 별도입니다.",
    lastChecked: "최종 확인",
    mapIntro: "긴테쓰는 패스 이용자를 위한 노선도를 세 가지 형태로 제공합니다.",
    mapLinks: [
      ["철도 노선도(역별로 확인하는 인터랙티브 지도)", KINTETSU_ROUTE_MAP_URL],
      ["노선도 PDF(영어)", KINTETSU_ROUTE_MAP_PDF],
      ["미에 지역 버스 노선도 PDF(5day plus 버스)", KINTETSU_MIE_BUS_MAP_PDF],
    ],
    busHead: "5day plus로 탈 수 있는 미에 교통, 도바시 가모메 버스 지역:",
    busRows: [
      "마쓰사카, 이세, 도바, 시마",
      "나바리역 서쪽 출구 / 아카메구치역 – 아카메 폭포(아카메다키)",
      "아쿠아 이그니스 – 긴테쓰 유노야마온센역 – 고자이쇼 로프웨이(로프웨이 자체는 불포함)",
      "구와나 / 긴테쓰나가시마역 – 나바나노사토(시기에 따라 출발역이 다름)",
    ],
    busNote: "버스에서 내릴 때 운전기사에게 패스를 보여 주세요. 로프웨이에는 패스를 쓸 수 없습니다.",
  },
  "zh-tw": {
    jrHead: ["路線（單程）", "JR 路線（JR Pass 可用）", "JR 所需時間", "JR 車資", "近鐵路線（近鐵電車周遊券可用）", "近鐵所需時間", "近鐵車資"],
    jrRows: [
      ["結論", "JR Pass 只能搭 JR 列車", "奈良差不多；名古屋–伊勢同為約 1 小時 20 分", "持 JR Pass 免費，但往伊勢須另付伊勢鐵道區間", "近鐵列車不論是否特急，JR Pass 都不能搭", "從大阪難波出發與前往伊勢以近鐵較快", "搭特急需車資＋特急券"],
      ["京都 → 奈良", "JR 奈良線快速 → JR 奈良", "約 41 分", "¥720", "近鐵特急 → 近鐵奈良", "約 34 分", "¥760＋特急 ¥520＝¥1,280（急行 ¥760）"],
      ["大阪難波 → 奈良", "從 JR 難波或天王寺搭 JR 大和路線 → JR 奈良", "天王寺出發約 36 分（快速）", "JR 難波 ¥580、天王寺 ¥510", "近鐵急行 → 近鐵奈良", "約 34 分", "¥680，無加價"],
      ["大阪 → 伊勢", "無 JR 直達：新幹線到名古屋，再轉快速 Mie", "經名古屋轉乘", "JR 區間用 JR Pass，伊勢鐵道河原田–津區間另付", "近鐵特急，大阪難波 → 伊勢市", "約 1 小時 45 分", "¥2,170＋¥1,340＝¥3,510"],
      ["名古屋 → 伊勢", "JR 快速 Mie，名古屋 → 伊勢市", "約 1 小時 20 分", "JR Pass＋伊勢鐵道河原田–津區間車資", "近鐵特急，近鐵名古屋 → 伊勢市", "約 1 小時 20 分", "¥1,740＋¥1,340＝¥3,080"],
    ],
    jrNote:
      "成人單程。JR 車資為 JR 西日本的特定車資（2026 年 12 月「きっぷのルール」第 41 頁）。快速 Mie 在河原田–津之間行駛伊勢鐵道路線，japanrailpass.net 與伊勢鐵道都說明此區間不適用 JR Pass。伊勢所需時間取自伊勢市官方觀光網站，京都、大阪到奈良的時間取自奈良官方旅遊指南（2026-10-26 確認）。近鐵車資取自近鐵車資表（伊勢、名古屋 2026-11-04；大阪、京都、奈良 2026-11-27）。",
    passHead: ["券種", "成人", "兒童（6–11 歲）", "有效期間", "近鐵路線", "包含的巴士", "購買管道"],
    passRows: [
      ["結論", "¥1,900–¥6,700", "成人半價", "1、2 或 5 日", "1日券/2日券：大阪、奈良、京都；5日券/plus：近鐵全線，含名古屋與伊勢志摩", "只有 5日券plus 含伊勢志摩巴士", "數位票券：近鐵官網或日本境外旅行社"],
      ["1日券", "¥1,900", "¥950", "使用當日", "大阪難波–近鐵奈良、京都–筒井、長田–生駒、鳥居前–生駒山上", "奈良交通巴士：奈良公園、西之京、法隆寺", "官網或境外旅行社"],
      ["2日券", "¥3,700", "¥1,850", "連續 2 日", "大阪府、奈良縣、京都府內近鐵全線", "奈良交通巴士：奈良公園、西之京、法隆寺、飛鳥、室生、山邊之道", "官網或境外旅行社"],
      ["5日券", "¥4,900", "¥2,450", "連續 5 日", "近鐵全線＋伊賀鐵道", "無", "官網或境外旅行社"],
      ["5日券plus", "¥6,700", "¥3,350", "連續 5 日", "近鐵全線＋伊賀鐵道", "奈良交通（2日券範圍）、三重交通巴士、鳥羽市 Kamome（海鷗）巴士（範圍見下方）", "官網或境外旅行社"],
    ],
    passNote:
      "未滿 6 歲免費。近鐵的購買說明只列出兩種管道：近鐵官網（QR 數位票券）與日本境外的旅行社，未列出車站販售的紙本票券。所有券種搭特急都須另購特急券。",
    lastChecked: "最後確認",
    mapIntro: "近鐵為持券旅客提供三種路線圖：",
    mapLinks: [
      ["鐵路路線圖（可逐站查看的互動地圖）", KINTETSU_ROUTE_MAP_URL],
      ["路線圖 PDF（英文）", KINTETSU_ROUTE_MAP_PDF],
      ["三重地區巴士路線圖 PDF（5日券plus 的巴士）", KINTETSU_MIE_BUS_MAP_PDF],
    ],
    busHead: "5日券plus 可搭的三重交通巴士、鳥羽市 Kamome 巴士範圍：",
    busRows: [
      "松阪、伊勢、鳥羽、志摩",
      "名張站西口／赤目口站 – 赤目瀑布（赤目滝）",
      "Aqua Ignis – 近鐵湯之山溫泉站 – 御在所空中纜車（纜車本身不含）",
      "桑名／近鐵長島站 – 名花之里（出發站依季節不同）",
    ],
    busNote: "下車時向司機出示票券。空中纜車不能使用周遊券。",
  },
  "zh-cn": {
    jrHead: ["线路（单程）", "JR 线路（JR Pass 可用）", "JR 所需时间", "JR 票价", "近铁线路（近铁周游券可用）", "近铁所需时间", "近铁票价"],
    jrRows: [
      ["结论", "JR Pass 只能乘坐 JR 列车", "奈良差不多；名古屋–伊势同为约 1 小时 20 分", "持 JR Pass 免费，但去伊势须另付伊势铁道区间", "近铁列车不论是否特急，JR Pass 都不能乘坐", "从大阪难波出发和去伊势以近铁较快", "乘特急需票价＋特急券"],
      ["京都 → 奈良", "JR 奈良线快速 → JR 奈良", "约 41 分", "¥720", "近铁特急 → 近铁奈良", "约 34 分", "¥760＋特急 ¥520＝¥1,280（急行 ¥760）"],
      ["大阪难波 → 奈良", "从 JR 难波或天王寺乘 JR 大和路线 → JR 奈良", "天王寺出发约 36 分（快速）", "JR 难波 ¥580、天王寺 ¥510", "近铁急行 → 近铁奈良", "约 34 分", "¥680，无附加费"],
      ["大阪 → 伊势", "没有 JR 直达：新干线到名古屋，再换快速 Mie", "经名古屋换乘", "JR 区间用 JR Pass，伊势铁道河原田–津区间另付", "近铁特急，大阪难波 → 伊势市", "约 1 小时 45 分", "¥2,170＋¥1,340＝¥3,510"],
      ["名古屋 → 伊势", "JR 快速 Mie，名古屋 → 伊势市", "约 1 小时 20 分", "JR Pass＋伊势铁道河原田–津区间票价", "近铁特急，近铁名古屋 → 伊势市", "约 1 小时 20 分", "¥1,740＋¥1,340＝¥3,080"],
    ],
    jrNote:
      "成人单程。JR 票价为 JR 西日本的特定票价（2026 年 12 月「きっぷのルール」第 41 页）。快速 Mie 在河原田–津之间行驶伊势铁道线路，japanrailpass.net 和伊势铁道都说明该区间不适用 JR Pass。伊势所需时间取自伊势市官方旅游网站，京都、大阪到奈良的时间取自奈良官方旅游指南（2026-10-26 确认）。近铁票价取自近铁票价表（伊势、名古屋 2026-11-04；大阪、京都、奈良 2026-11-27）。",
    passHead: ["券种", "成人", "儿童（6–11 岁）", "有效期", "近铁线路", "包含的巴士", "购买渠道"],
    passRows: [
      ["结论", "¥1,900–¥6,700", "成人半价", "1、2 或 5 日", "1日券/2日券：大阪、奈良、京都；5日券/plus：近铁全线，含名古屋和伊势志摩", "只有 5日券plus 含伊势志摩巴士", "电子票：近铁官网或日本境外旅行社"],
      ["1日券", "¥1,900", "¥950", "使用当日", "大阪难波–近铁奈良、京都–筒井、长田–生驹、鸟居前–生驹山上", "奈良交通巴士：奈良公园、西之京、法隆寺", "官网或境外旅行社"],
      ["2日券", "¥3,700", "¥1,850", "连续 2 日", "大阪府、奈良县、京都府内近铁全线", "奈良交通巴士：奈良公园、西之京、法隆寺、飞鸟、室生、山边之道", "官网或境外旅行社"],
      ["5日券", "¥4,900", "¥2,450", "连续 5 日", "近铁全线＋伊贺铁道", "无", "官网或境外旅行社"],
      ["5日券plus", "¥6,700", "¥3,350", "连续 5 日", "近铁全线＋伊贺铁道", "奈良交通（2日券范围）、三重交通巴士、鸟羽市 Kamome（海鸥）巴士（范围见下方）", "官网或境外旅行社"],
    ],
    passNote:
      "未满 6 岁免费。近铁的购买说明只列出两种渠道：近铁官网（二维码电子票）和日本境外的旅行社，没有列出车站销售的纸质票。所有券种乘特急都须另购特急券。",
    lastChecked: "最后确认",
    mapIntro: "近铁为持券旅客提供三种线路图：",
    mapLinks: [
      ["铁路线路图（可逐站查看的互动地图）", KINTETSU_ROUTE_MAP_URL],
      ["线路图 PDF（英文）", KINTETSU_ROUTE_MAP_PDF],
      ["三重地区巴士线路图 PDF（5日券plus 的巴士）", KINTETSU_MIE_BUS_MAP_PDF],
    ],
    busHead: "5日券plus 可乘坐的三重交通巴士、鸟羽市 Kamome 巴士范围：",
    busRows: [
      "松阪、伊势、鸟羽、志摩",
      "名张站西口／赤目口站 – 赤目瀑布（赤目滝）",
      "Aqua Ignis – 近铁汤之山温泉站 – 御在所索道（索道本身不含）",
      "桑名／近铁长岛站 – 名花之里（出发站因季节不同）",
    ],
    busNote: "下车时向司机出示票券。索道不能使用周游券。",
  },
  th: {
    jrHead: ["เส้นทาง (เที่ยวเดียว)", "เส้นทาง JR (ใช้ JR Pass ได้)", "เวลา JR", "ค่าโดยสาร JR", "เส้นทางคินเท็ตสึ (ใช้ KINTETSU RAIL PASS ได้)", "เวลาคินเท็ตสึ", "ค่าโดยสารคินเท็ตสึ"],
    jrRows: [
      ["สรุป", "JR Pass ใช้ได้กับรถไฟ JR เท่านั้น", "ไปนาราใกล้เคียงกัน; นาโกย่า–อิเซะ ประมาณ 1 ชม. 20 นาทีเท่ากัน", "ฟรีด้วย JR Pass ยกเว้นช่วง Ise Railway เมื่อไปอิเซะ", "รถไฟคินเท็ตสึทุกขบวน รวมถึงลิมิเต็ดเอกซ์เพรส ใช้ JR Pass ไม่ได้", "ออกจากโอซาก้า-นัมบะและไปอิเซะ คินเท็ตสึเร็วกว่า", "ลิมิเต็ดเอกซ์เพรสต้องจ่ายค่าโดยสาร + ตั๋วลิมิเต็ดเอกซ์เพรส"],
      ["เกียวโต → นารา", "JR Nara Line Rapid → JR Nara", "ประมาณ 41 นาที", "¥720", "คินเท็ตสึ Limited Express → Kintetsu-Nara", "ประมาณ 34 นาที", "¥760 + ลิมิเต็ดเอกซ์เพรส ¥520 = ¥1,280 (Express ¥760)"],
      ["โอซาก้า-นัมบะ → นารา", "JR Yamatoji Line จาก JR Namba หรือ Tennoji → JR Nara", "ประมาณ 36 นาทีจาก Tennoji (Rapid)", "¥580 จาก JR Namba, ¥510 จาก Tennoji", "คินเท็ตสึ Express → Kintetsu-Nara", "ประมาณ 34 นาที", "¥680 ไม่มีค่าธรรมเนียมเพิ่ม"],
      ["โอซาก้า → อิเซะ", "ไม่มี JR สายตรง: ชินคันเซ็นไปนาโกย่า แล้วต่อ Rapid Mie", "ต่อรถที่นาโกย่า", "ช่วง JR ใช้ JR Pass ส่วนช่วง Ise Railway Kawarada–Tsu จ่ายแยก", "คินเท็ตสึ Limited Express, Osaka-Namba → Ise-shi", "ประมาณ 1 ชม. 45 นาที", "¥2,170 + ¥1,340 = ¥3,510"],
      ["นาโกย่า → อิเซะ", "JR Rapid Mie, Nagoya → Ise-shi", "ประมาณ 1 ชม. 20 นาที", "JR Pass + ค่าโดยสารช่วง Ise Railway Kawarada–Tsu", "คินเท็ตสึ Limited Express, Kintetsu-Nagoya → Ise-shi", "ประมาณ 1 ชม. 20 นาที", "¥1,740 + ¥1,340 = ¥3,080"],
    ],
    jrNote:
      "ผู้ใหญ่ เที่ยวเดียว ค่าโดยสาร JR เป็นค่าโดยสารพิเศษของ JR West (คู่มือ「きっぷのルール」ธันวาคม 2026 หน้า 41) Rapid Mie วิ่งบนราง Ise Railway ช่วง Kawarada–Tsu ซึ่งทั้ง japanrailpass.net และ Ise Railway ระบุว่า JR Pass ใช้ไม่ได้ เวลาเดินทางไปอิเซะมาจากเว็บไซต์ท่องเที่ยวทางการของเมืองอิเซะ เวลาจากเกียวโตและโอซาก้าไปนารามาจากคู่มือท่องเที่ยวทางการของนารา (ตรวจสอบ 2026-10-26) ค่าโดยสารคินเท็ตสึมาจากตารางค่าโดยสารของคินเท็ตสึ (อิเซะ นาโกย่า 2026-11-04; โอซาก้า เกียวโต นารา 2026-11-27)",
    passHead: ["พาส", "ผู้ใหญ่", "เด็ก (6–11 ปี)", "ระยะเวลา", "เส้นทางคินเท็ตสึ", "รถบัสที่รวมอยู่", "ซื้อได้ที่"],
    passRows: [
      ["สรุป", "¥1,900–¥6,700", "ครึ่งราคา", "1, 2 หรือ 5 วัน", "1day/2day: โอซาก้า นารา เกียวโต · 5day/plus: คินเท็ตสึทุกสายถึงนาโกย่าและอิเซะ-ชิมะ", "มีเพียง 5day plus ที่รวมรถบัสอิเซะ-ชิมะ", "ตั๋วดิจิทัล: เว็บไซต์คินเท็ตสึ หรือบริษัทท่องเที่ยวนอกญี่ปุ่น"],
      ["1day", "¥1,900", "¥950", "วันที่ใช้", "Osaka-Namba–Kintetsu-Nara, Kyoto–Tsutsui, Nagata–Ikoma, Toriimae–Ikomasanjo", "Nara Kotsu: สวนนารา, Nishinokyo, Horyuji", "ออนไลน์หรือบริษัทท่องเที่ยวต่างประเทศ"],
      ["2day", "¥3,700", "¥1,850", "2 วันติดต่อกัน", "คินเท็ตสึทุกสายในจังหวัดโอซาก้า นารา และเกียวโต", "Nara Kotsu: สวนนารา, Nishinokyo, Horyuji, Asuka, Muro, Yamanobe-no-Michi", "ออนไลน์หรือบริษัทท่องเที่ยวต่างประเทศ"],
      ["5day", "¥4,900", "¥2,450", "5 วันติดต่อกัน", "คินเท็ตสึทุกสาย + Iga Tetsudo", "ไม่มี", "ออนไลน์หรือบริษัทท่องเที่ยวต่างประเทศ"],
      ["5day plus", "¥6,700", "¥3,350", "5 วันติดต่อกัน", "คินเท็ตสึทุกสาย + Iga Tetsudo", "Nara Kotsu (พื้นที่เดียวกับ 2day), Mie Kotsu และรถบัส Kamome ของเมืองโทบะ (พื้นที่ด้านล่าง)", "ออนไลน์หรือบริษัทท่องเที่ยวต่างประเทศ"],
    ],
    passNote:
      "เด็กอายุต่ำกว่า 6 ปีเดินทางฟรี คู่มือการซื้อของคินเท็ตสึระบุช่องทางไว้ 2 ทาง คือเว็บไซต์คินเท็ตสึ (ตั๋ว QR ดิจิทัล) และบริษัทท่องเที่ยวนอกญี่ปุ่น ไม่มีพาสกระดาษที่ขายที่สถานี ทุกพาสต้องซื้อตั๋วลิมิเต็ดเอกซ์เพรสเพิ่ม",
    lastChecked: "ตรวจสอบล่าสุด",
    mapIntro: "คินเท็ตสึมีแผนที่เส้นทางสำหรับผู้ถือพาส 3 แบบ:",
    mapLinks: [
      ["Railway Network Map (แผนที่แบบโต้ตอบ ดูได้ทีละสถานี)", KINTETSU_ROUTE_MAP_URL],
      ["แผนที่เส้นทาง PDF (ภาษาอังกฤษ)", KINTETSU_ROUTE_MAP_PDF],
      ["แผนที่รถบัสจังหวัดมิเอะ PDF (รถบัสของ 5day plus)", KINTETSU_MIE_BUS_MAP_PDF],
    ],
    busHead: "พื้นที่รถบัส Mie Kotsu และ Kamome ของเมืองโทบะที่ใช้ 5day plus ได้:",
    busRows: [
      "Matsusaka, Ise, Toba และ Shima",
      "ทางออกฝั่งตะวันตกสถานี Nabari / สถานี Akame-guchi – น้ำตก Akame (Akamedaki)",
      "Aqua Ignis – สถานี Kintetsu Yunoyama-Onsen – Gozaisho Ropeway (ไม่รวมตัวกระเช้า)",
      "Kuwana / สถานี Kintetsu-Nagashima – Nabana no Sato (สถานีต้นทางเปลี่ยนตามฤดูกาล)",
    ],
    busNote: "แสดงพาสให้คนขับดูตอนลงรถ พาสใช้กับกระเช้าลอยฟ้าไม่ได้",
  },
};

const note = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

function Src({ urls }: { urls: string[] }) {
  return (
    <>
      {urls.map((u, i) => (
        <span key={u}>
          {i > 0 ? " · " : " "}
          <a href={u} target="_blank" rel="noopener noreferrer">{u}</a>
        </span>
      ))}
    </>
  );
}

function Grid({ head, rows }: { head: string[]; rows: Row[] }) {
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
            {rows.map((r) => (
              <tr key={r[0]}>
                <td className={styles.tdProvider}>{r[0]}</td>
                {r.slice(1).map((c, i) => (
                  <td key={i} style={{ fontSize: "0.85rem" }}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Table A: JR (JR Pass) vs Kintetsu (Kintetsu Rail Pass) on four trips. */
export function KintetsuJrTable({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <>
      <Grid head={c.jrHead} rows={c.jrRows} />
      <p className={styles.bodyText} style={note}>{c.jrNote}</p>
      <p className={styles.bodyText} style={note}>
        {c.lastChecked}: {KINTETSU_FACTS_CHECKED} ·
        <Src urls={[JRP_ROUTE_URL, JR_FARES_URL, ISE_ACCESS_URL, PASS_URL]} />
      </p>
    </>
  );
}

/** Table B: the four passes × adult/child × buses × where to buy. */
export function KintetsuPassTable({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <>
      <Grid head={c.passHead} rows={c.passRows} />
      <p className={styles.bodyText} style={note}>{c.passNote}</p>
      <p className={styles.bodyText} style={note}>
        {c.lastChecked}: {KINTETSU_FACTS_CHECKED} ·
        <Src urls={[PASS_URL, BUY_URL]} />
      </p>
    </>
  );
}

/** Route map links and the 5day plus bus areas. */
export function KintetsuMapLinks({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <>
      <p className={styles.bodyText}>{c.mapIntro}</p>
      <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem", marginBottom: "1rem" }}>
        {c.mapLinks.map(([label, url]) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--red)", fontWeight: 600 }}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className={styles.bodyText}><strong>{c.busHead}</strong></p>
      <ul className={styles.bodyText} style={{ paddingLeft: "1.25rem" }}>
        {c.busRows.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className={styles.bodyText} style={note}>{c.busNote}</p>
      <p className={styles.bodyText} style={note}>
        {c.lastChecked}: {KINTETSU_FACTS_CHECKED} ·
        <Src urls={[KINTETSU_ROUTE_MAP_URL, "https://www.kintetsu.co.jp/foreign/english/ticket/krp_5dayplus.html"]} />
      </p>
    </>
  );
}
