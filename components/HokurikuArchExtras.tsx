import KlookLink from "./KlookLink";
import styles from "../styles/BestEsimJapan.module.css";
import { hokurikuArchPass, kanazawaHotels, klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { TranslatedLocale } from "../lib/i18n";

/**
 * Three tables for /guides/transport/hokuriku-arch-pass and its ko / zh-tw / zh-cn / th editions
 * (task jtk-20261214-R02), kept in one place so every edition prints the same figures.
 *
 * Read by node fetch on 14 December 2026:
 *  - JR West's pass page (¥35,000 / ¥17,500, 7 days, "current as of January 28, 2026") and JR East's
 *    pass page ("you can get on and off at any station along the way"; Tokaido Shinkansen excluded).
 *  - JR West's own train timetables on timetable.jr-odekake.net for 14 Dec 2026 (data: JR時刻表
 *    December 2026): Kagayaki 502 Tsuruga 06:12 → Fukui 06:33 → Kanazawa 07:03 → Toyama 07:23 →
 *    Nagano 08:10 → Tokyo 09:32 (Kanazawa arr. 07:01); Hakutaka 568 Karuizawa 16:48 → Tokyo 17:52
 *    (Kagayaki trains pass Karuizawa); Thunderbird 10 (weekdays) Tsuruga 09:07 → Kyoto 10:06 →
 *    Shin-Osaka 10:29 → Osaka 10:33. JR West's 15 Dec 2023 release gives the 8-minute standard change
 *    at Tsuruga.
 *  - JR West's exchange / receipt search for the Hokuriku Arch Pass (railpass=11), both the "MCO /
 *    E-TICKET" and the "JR-WEST ONLINE" lists; JR West dates that list to 1 February 2025 and says JR
 *    East counter hours can change without notice. JR East's purchase page (original passport only).
 *  - HOKURIKU One-way (¥6,500 Kyoto–Kanazawa, "departure/arrival stations"), HARUKA One-way and e5489
 *    (¥14,400 Tokyo–Kanazawa) pages, re-read the same day. Nozomi ¥14,720 and 2h27m are from
 *    tokyo-to-osaka-shinkansen (JR Central, read 21 Nov / 30 Nov 2026); N'EX round trip ¥5,200 from
 *    tokyo-wide-pass (JR East, 30 Oct 2026). No Klook price.
 */

export const ARCH_EXTRAS_CHECKED_ISO = "2026-12-14";

const WEST_URL = "https://www.westjr.co.jp/travel-information/en/tickets-passes/other/hokuriku-arch-pass/";
const EAST_URL = "https://www.jreast.co.jp/en/multi/pass/hokurikuarch.html";
const EAST_BUY_URL = "https://www.jreast.co.jp/en/multi/pass/purchase_hokuriku.html";
const PICKUP_URL = "https://www.westjr.co.jp/global/en/ticket/receive/";
const KAGAYAKI_URL = "https://timetable.jr-odekake.net/train-timetable/248851?date=20261214";
const HAKUTAKA_URL = "https://timetable.jr-odekake.net/train-timetable/249031?date=20261214";
const THUNDERBIRD_URL = "https://timetable.jr-odekake.net/train-timetable/258281?date=20261214";
const TSURUGA_PRESS_URL = "https://www.westjr.co.jp/press/article/items/231215_00_press_daiyakaisei_hokuriku.pdf";

type Loc = "en" | TranslatedLocale;

const ARCH = 35000;
const NOZOMI = 14720;
/** Tokyo → Kanazawa ¥14,400 + Kanazawa → Kyoto ¥6,500 + Kyoto → Osaka ¥580. */
const HOKURIKU_ONE_WAY = 14400 + 6500 + 580;
const NEX_RETURN = 5200;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;

const T = {
  en: {
    tokaidoLabel: "Tokaido vs Arch",
    tokaidoH2: "Is the Hokuriku Arch Pass Cheaper Than the Tokaido Shinkansen From Tokyo to Osaka?",
    tokaidoLead: `Only on a round trip that goes through Hokuriku both ways. One way, the Nozomi is ${yen(NOZOMI)} and the Hokuriku route on single tickets is ${yen(HOKURIKU_ONE_WAY)}, both below the ${yen(ARCH)} pass; out and back through Kanazawa within 7 days is ${yen(HOKURIKU_ONE_WAY * 2)} on tickets, so the pass saves ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}, but it still costs ${yen(ARCH - NOZOMI * 2)} more than two Nozomi tickets.`,
    tokaidoHead: ["Trip (one adult, normal season)", "Tokaido Shinkansen tickets", "Hokuriku route, single tickets", "Hokuriku Arch Pass", "Difference"],
    rows: [
      ["The answer: Tokyo ⇄ Osaka, round trip", `${yen(NOZOMI * 2)} by Nozomi`, `${yen(HOKURIKU_ONE_WAY * 2)} via Kanazawa both ways`, yen(ARCH), `Pass saves ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} against Hokuriku tickets, but is ${yen(ARCH - NOZOMI * 2)} more than the Nozomi`],
      ["One way, Tokyo → Osaka", `${yen(NOZOMI)}, 2 h 27 min`, `${yen(HOKURIKU_ONE_WAY)}, about 4 h 54 min on the trains`, yen(ARCH), `Tickets win: ${yen(ARCH - NOZOMI)} less by Nozomi, ${yen(ARCH - HOKURIKU_ONE_WAY)} less via Kanazawa`],
      ["Round trip, both ways on the Tokaido", yen(NOZOMI * 2), "—", "Not valid", "The pass cannot be used on the Tokaido Shinkansen"],
      ["Round trip, both ways via Kanazawa (within 7 days)", yen(NOZOMI * 2), yen(HOKURIKU_ONE_WAY * 2), yen(ARCH), `✓ ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} saved on the Hokuriku route`],
      ["7 days: Narita in and out by N'EX, both ways via Kanazawa", `${yen(NEX_RETURN + NOZOMI * 2)} (N'EX round trip ${yen(NEX_RETURN)} + Nozomi ×2)`, `${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2)} (N'EX round trip + Hokuriku ×2)`, yen(ARCH), `✓ ${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2 - ARCH)} saved; only ${yen(ARCH - NEX_RETURN - NOZOMI * 2)} more than the Nozomi version`],
    ],
    tokaidoNote: `Hokuriku route = Tokyo → Kanazawa ¥14,400 (JR West e5489) + Kanazawa → Kyoto ¥6,500 (HOKURIKU One-way, a visitor ticket) + Kyoto → Osaka ¥580. Nozomi Tokyo → Shin-Osaka ¥14,720 reserved and 2 h 27 min (JR Central). Train time via Kanazawa = 3 h 20 min Tokyo–Tsuruga + 8-min change + 1 h 26 min Tsuruga–Osaka.`,
    stopsLabel: "Stopovers",
    stopsH2: "Where Can I Stop on the Hokuriku Arch Pass, and How Long Is Each Leg?",
    stopsLead: "Anywhere on the route: JR East says you can get on and off at any station along the way, and every stop below is on the pass. These are the times on JR West's timetable for 14 December 2026, measured from Tokyo for the shinkansen stops and from Tsuruga for Kyoto and Osaka.",
    stopsHead: ["Stopover", "Time", "Train it is read from", "Note"],
    stops: [
      ["The answer: any station, Tokyo → Tsuruga → Kyoto → Osaka", "Tokyo–Tsuruga 3 h 20 min, Tsuruga–Osaka 1 h 26 min", "Kagayaki 502, Thunderbird 10", "Break the 7 days wherever you like; each train needs its own seat reservation"],
      ["Karuizawa", "1 h 04 min from Tokyo", "Hakutaka 568 (Karuizawa 16:48 → Tokyo 17:52)", "Hakutaka only; the Kagayaki passes Karuizawa"],
      ["Nagano", "1 h 22 min from Tokyo", "Kagayaki 502 (Nagano 08:10 → Tokyo 09:32)", "Kagayaki and Hakutaka stop here"],
      ["Toyama", "2 h 09 min from Tokyo", "Kagayaki 502 (Toyama 07:23 → Tokyo 09:32)", "One stop before Kanazawa"],
      ["Kanazawa", "2 h 29 min from Tokyo", "Kagayaki 502 (Kanazawa 07:03 → Tokyo 09:32)", "Kanazawa ⇄ Tsuruga 49 min on the same train"],
      ["Fukui", "2 h 59 min from Tokyo", "Kagayaki 502 (Fukui 06:33 → Tokyo 09:32)", "Last big stop before the change"],
      ["Tsuruga", "3 h 20 min from Tokyo", "Kagayaki 502 (Tsuruga 06:12 → Tokyo 09:32)", "Change to the Thunderbird; JR West's standard change is 8 min"],
      ["Kyoto", "59 min from Tsuruga", "Thunderbird 10 (Tsuruga 09:07 → Kyoto 10:06, weekdays)", "Kyoto ⇄ Osaka is also on the pass"],
      ["Osaka (Shin-Osaka)", "1 h 26 min from Tsuruga (1 h 22 min to Shin-Osaka)", "Thunderbird 10 (→ Shin-Osaka 10:29, Osaka 10:33)", "Haruka on to Kansai Airport is on the pass"],
    ],
    stopsNote: "Times change by train and by day; check the timetable for the train you book.",
    pickupLabel: "Pick-up",
    pickupH2: "Where Do I Pick Up the Hokuriku Arch Pass in Tokyo or Osaka?",
    pickupLead: "At a JR counter or passport-reading ticket machine at the airports and main stations on both ends, with your original passport. Land at Narita or Haneda and you can collect it at the airport; land at Kansai Airport and the station counter there opens 5:30–23:00.",
    pickupHead: ["Where you start", "Pick-up points (exchange order / E-TICKET)", "Hours", "JR-WEST Online bookings too?"],
    pickup: [
      ["The answer: both airports and the big stations", "Narita T1 and T2·3, Haneda T3, Tokyo, Shinjuku, Kansai Airport, Shin-Osaka, Osaka, Kyoto", "Varies; earliest 5:30 at Kansai-airport Stn.", "Yes at all of these"],
      ["Narita Airport", "Terminal 1 and Terminal 2·3: JR EAST Travel Service Center, and the JR Ticket Office outside those hours", "T1 8:30–19:00 (office 6:30–8:30, 19:00–21:45); T2·3 8:30–20:00 (office 6:30–8:30, 20:00–21:45)", "Yes"],
      ["Haneda Airport", "Terminal 3 JR EAST Travel Service Center; Terminal 2 Tourist Information Center", "T3 6:45–20:00; T2 6:00–22:00", "T3 only"],
      ["Tokyo city", "Tokyo Stn. (Marunouchi North Exit; JAPAN RAIL CAFE), Shinjuku (New South Gate), Shibuya, Ikebukuro, Ueno, TAKANAWA GATEWAY", "Tokyo 8:30–19:00; Shinjuku 8:00–19:00; Ueno 8:00–18:00; Takanawa Gateway 11:00–18:00, no cash", "Yes"],
      ["Around Tokyo and Nagano", "Omiya, Kawasaki, Yokohama, Tachikawa, Nagano", "Mostly 10:00–17:00; Nagano 9:00–17:00", "No (exchange orders only)"],
      ["Hokuriku", "Toyama, Kanazawa, Fukui, Tsuruga stations", "7:00–20:00", "Yes"],
      ["Kansai Airport", "Kansai-airport Stn.; Terminal 1 Ticket Exchange Counter", "Station 5:30–23:00; T1 counter 8:00–20:00", "Yes"],
      ["Osaka, Kyoto, Kobe", "Shin-Osaka Stn. and Travel Service Center SHIN-OSAKA, Osaka Stn., Kyoto Stn., Sannomiya Stn.", "Shin-Osaka / Osaka 6:00–22:00; Kyoto 6:30–21:00", "Yes"],
    ],
    pickupNote: "JR West dates the list to 1 February 2025 and says JR East counter hours can change; JR East will not issue the pass against a photocopy of the passport.",
    lastChecked: "Last checked",
    ctaLead: "Book the pass, the Kanazawa night and data together:",
    passCta: "Hokuriku Arch Pass on Klook →",
    hotelCta: "Kanazawa Hotels →",
    esimCta: klookEsim.ctaLabel,
  },
  ko: {
    tokaidoLabel: "도카이도와 비교",
    tokaidoH2: "도쿄–오사카, 호쿠리쿠 아치 패스가 도카이도 신칸센보다 저렴한가요?",
    tokaidoLead: `호쿠리쿠를 거쳐 왕복할 때만 그렇습니다. 편도는 노조미 ${yen(NOZOMI)}, 호쿠리쿠 경유 개별 승차권 ${yen(HOKURIKU_ONE_WAY)}로 모두 ${yen(ARCH)} 패스보다 저렴합니다. 7일 안에 가나자와를 거쳐 왕복하면 개별 승차권 ${yen(HOKURIKU_ONE_WAY * 2)}이라 패스가 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} 저렴하지만, 노조미 왕복보다는 ${yen(ARCH - NOZOMI * 2)} 비쌉니다.`,
    tokaidoHead: ["일정(성인 1명, 평상시)", "도카이도 신칸센 승차권", "호쿠리쿠 경유 개별 승차권", "호쿠리쿠 아치 패스", "차이"],
    rows: [
      ["요약: 도쿄 ⇄ 오사카 왕복", `노조미 ${yen(NOZOMI * 2)}`, `가나자와 경유 왕복 ${yen(HOKURIKU_ONE_WAY * 2)}`, yen(ARCH), `호쿠리쿠 승차권보다 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} 절약, 노조미보다 ${yen(ARCH - NOZOMI * 2)} 비쌈`],
      ["편도, 도쿄 → 오사카", `${yen(NOZOMI)}, 2시간 27분`, `${yen(HOKURIKU_ONE_WAY)}, 열차 약 4시간 54분`, yen(ARCH), `승차권이 유리: 노조미 ${yen(ARCH - NOZOMI)}, 가나자와 경유 ${yen(ARCH - HOKURIKU_ONE_WAY)} 저렴`],
      ["왕복, 둘 다 도카이도", yen(NOZOMI * 2), "—", "이용 불가", "도카이도 신칸센은 패스로 탈 수 없음"],
      ["왕복, 둘 다 가나자와 경유(7일 이내)", yen(NOZOMI * 2), yen(HOKURIKU_ONE_WAY * 2), yen(ARCH), `✓ 호쿠리쿠 경로에서 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} 절약`],
      ["7일: 나리타 입출국 N'EX, 둘 다 가나자와 경유", `${yen(NEX_RETURN + NOZOMI * 2)}(N'EX 왕복 ${yen(NEX_RETURN)} + 노조미 ×2)`, `${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2)}(N'EX 왕복 + 호쿠리쿠 ×2)`, yen(ARCH), `✓ ${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2 - ARCH)} 절약, 노조미 경우보다 ${yen(ARCH - NEX_RETURN - NOZOMI * 2)}만 비쌈`],
    ],
    tokaidoNote: "호쿠리쿠 경유 = 도쿄 → 가나자와 ¥14,400(JR 서일본 e5489) + 가나자와 → 교토 ¥6,500(외국인용 HOKURIKU One-way) + 교토 → 오사카 ¥580. 노조미 도쿄 → 신오사카 지정석 ¥14,720, 2시간 27분(JR 도카이). 가나자와 경유 열차 시간 = 도쿄–쓰루가 3시간 20분 + 환승 8분 + 쓰루가–오사카 1시간 26분.",
    stopsLabel: "중간 하차",
    stopsH2: "호쿠리쿠 아치 패스로 어디에서 내릴 수 있고, 구간별로 얼마나 걸리나요?",
    stopsLead: "경로 위 어느 역이든 가능합니다. JR 동일본은 도중 어느 역에서나 타고 내릴 수 있다고 안내하며, 아래 역은 모두 패스 범위입니다. 시간은 JR 서일본 시각표(2026년 12월 14일) 기준이며, 신칸센 역은 도쿄에서, 교토와 오사카는 쓰루가에서 잰 시간입니다.",
    stopsHead: ["중간 하차 역", "소요 시간", "기준 열차", "참고"],
    stops: [
      ["요약: 도쿄 → 쓰루가 → 교토 → 오사카의 모든 역", "도쿄–쓰루가 3시간 20분, 쓰루가–오사카 1시간 26분", "가가야키 502호, 선더버드 10호", "7일 동안 원하는 곳에서 끊어 갈 수 있으며, 열차마다 좌석을 예매해야 합니다"],
      ["가루이자와", "도쿄에서 1시간 4분", "하쿠타카 568호(가루이자와 16:48 → 도쿄 17:52)", "하쿠타카만 정차, 가가야키는 통과"],
      ["나가노", "도쿄에서 1시간 22분", "가가야키 502호(나가노 08:10 → 도쿄 09:32)", "가가야키와 하쿠타카 모두 정차"],
      ["도야마", "도쿄에서 2시간 9분", "가가야키 502호(도야마 07:23 → 도쿄 09:32)", "가나자와 한 역 전"],
      ["가나자와", "도쿄에서 2시간 29분", "가가야키 502호(가나자와 07:03 → 도쿄 09:32)", "같은 열차로 가나자와 ⇄ 쓰루가 49분"],
      ["후쿠이", "도쿄에서 2시간 59분", "가가야키 502호(후쿠이 06:33 → 도쿄 09:32)", "환승 전 마지막 주요 역"],
      ["쓰루가", "도쿄에서 3시간 20분", "가가야키 502호(쓰루가 06:12 → 도쿄 09:32)", "선더버드로 환승, JR 서일본 기준 환승 시간 8분"],
      ["교토", "쓰루가에서 59분", "선더버드 10호(쓰루가 09:07 → 교토 10:06, 평일)", "교토 ⇄ 오사카도 패스 범위"],
      ["오사카(신오사카)", "쓰루가에서 1시간 26분(신오사카 1시간 22분)", "선더버드 10호(→ 신오사카 10:29, 오사카 10:33)", "간사이 공항행 하루카도 패스 범위"],
    ],
    stopsNote: "시간은 열차와 날짜에 따라 다르므로 예매하는 열차의 시각표를 확인하세요.",
    pickupLabel: "수령 장소",
    pickupH2: "도쿄나 오사카에서 호쿠리쿠 아치 패스는 어디에서 받나요?",
    pickupLead: "양쪽 공항과 주요 역의 JR 창구 또는 여권 판독 발매기에서 여권 원본으로 받습니다. 나리타나 하네다에 도착하면 공항에서, 간사이 공항에 도착하면 5:30~23:00에 여는 역 창구에서 받을 수 있습니다.",
    pickupHead: ["출발 지역", "수령 장소(교환권 / E-TICKET)", "운영 시간", "JR-WEST Online 예약 수령"],
    pickup: [
      ["요약: 양쪽 공항과 주요 역", "나리타 T1·T2·3, 하네다 T3, 도쿄, 신주쿠, 간사이 공항, 신오사카, 오사카, 교토", "장소별 상이, 가장 이른 곳은 간사이공항역 5:30", "모두 가능"],
      ["나리타 공항", "제1터미널, 제2·3터미널: JR EAST Travel Service Center, 그 외 시간은 JR 매표소", "T1 8:30~19:00(매표소 6:30~8:30, 19:00~21:45), T2·3 8:30~20:00(매표소 6:30~8:30, 20:00~21:45)", "가능"],
      ["하네다 공항", "제3터미널 JR EAST Travel Service Center, 제2터미널 관광안내소", "T3 6:45~20:00, T2 6:00~22:00", "T3만"],
      ["도쿄 시내", "도쿄역(마루노우치 북쪽 출구, JAPAN RAIL CAFE), 신주쿠(신남쪽 개찰구), 시부야, 이케부쿠로, 우에노, 다카나와 게이트웨이", "도쿄 8:30~19:00, 신주쿠 8:00~19:00, 우에노 8:00~18:00, 다카나와 게이트웨이 11:00~18:00(현금 불가)", "가능"],
      ["도쿄 근교, 나가노", "오미야, 가와사키, 요코하마, 다치카와, 나가노", "대부분 10:00~17:00, 나가노 9:00~17:00", "불가(교환권만)"],
      ["호쿠리쿠", "도야마역, 가나자와역, 후쿠이역, 쓰루가역", "7:00~20:00", "가능"],
      ["간사이 공항", "간사이공항역, 제1터미널 티켓 교환 카운터", "역 5:30~23:00, T1 카운터 8:00~20:00", "가능"],
      ["오사카, 교토, 고베", "신오사카역과 Travel Service Center SHIN-OSAKA, 오사카역, 교토역, 산노미야역", "신오사카·오사카 6:00~22:00, 교토 6:30~21:00", "가능"],
    ],
    pickupNote: "JR 서일본은 이 목록을 2025년 2월 1일 기준으로 표시하며, JR 동일본 창구 시간은 바뀔 수 있다고 안내합니다. JR 동일본은 여권 사본으로는 패스를 발급하지 않습니다.",
    lastChecked: "최종 확인",
    ctaLead: "패스, 가나자와 숙소, 데이터를 함께 예약하세요.",
    passCta: "클룩에서 호쿠리쿠 아치 패스 보기 →",
    hotelCta: "가나자와 호텔 →",
    esimCta: "클룩 eSIM 가격 보기 →",
  },
  "zh-tw": {
    tokaidoLabel: "與東海道比較",
    tokaidoH2: "東京到大阪，北陸拱型鐵路周遊券比東海道新幹線便宜嗎？",
    tokaidoLead: `只有來回都經北陸時才划算。單程搭 Nozomi ${yen(NOZOMI)}、經北陸買單程票 ${yen(HOKURIKU_ONE_WAY)}，都比 ${yen(ARCH)} 的周遊券便宜；7 天內經金澤來回，單程票合計 ${yen(HOKURIKU_ONE_WAY * 2)}，周遊券省 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}，但仍比兩張 Nozomi 貴 ${yen(ARCH - NOZOMI * 2)}。`,
    tokaidoHead: ["行程（成人 1 人，平常期）", "東海道新幹線車票", "經北陸單程票", "北陸拱型鐵路周遊券", "差額"],
    rows: [
      ["結論：東京 ⇄ 大阪來回", `Nozomi ${yen(NOZOMI * 2)}`, `來回都經金澤 ${yen(HOKURIKU_ONE_WAY * 2)}`, yen(ARCH), `比北陸車票省 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}，比 Nozomi 貴 ${yen(ARCH - NOZOMI * 2)}`],
      ["單程，東京 → 大阪", `${yen(NOZOMI)}，2 小時 27 分`, `${yen(HOKURIKU_ONE_WAY)}，乘車約 4 小時 54 分`, yen(ARCH), `車票較划算：Nozomi 便宜 ${yen(ARCH - NOZOMI)}，經金澤便宜 ${yen(ARCH - HOKURIKU_ONE_WAY)}`],
      ["來回都走東海道", yen(NOZOMI * 2), "—", "不可使用", "周遊券不能搭東海道新幹線"],
      ["來回都經金澤（7 天內）", yen(NOZOMI * 2), yen(HOKURIKU_ONE_WAY * 2), yen(ARCH), `✓ 北陸路線省 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}`],
      ["7 天：成田進出搭 N'EX，來回都經金澤", `${yen(NEX_RETURN + NOZOMI * 2)}（N'EX 來回 ${yen(NEX_RETURN)} + Nozomi ×2）`, `${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2)}（N'EX 來回 + 北陸 ×2）`, yen(ARCH), `✓ 省 ${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2 - ARCH)}，只比 Nozomi 方案貴 ${yen(ARCH - NEX_RETURN - NOZOMI * 2)}`],
    ],
    tokaidoNote: "經北陸 = 東京 → 金澤 ¥14,400（JR 西日本 e5489）+ 金澤 → 京都 ¥6,500（外國旅客用 HOKURIKU One-way）+ 京都 → 大阪 ¥580。Nozomi 東京 → 新大阪指定席 ¥14,720、2 小時 27 分（JR 東海）。經金澤乘車時間 = 東京–敦賀 3 小時 20 分 + 轉乘 8 分 + 敦賀–大阪 1 小時 26 分。",
    stopsLabel: "中途下車",
    stopsH2: "北陸拱型鐵路周遊券可以在哪裡中途下車？各段要多久？",
    stopsLead: "路線上任何一站都可以。JR 東日本說明可在沿途任何車站上下車，下表各站都在周遊券範圍內。時間依 JR 西日本 2026 年 12 月 14 日的時刻表，新幹線各站從東京起算，京都與大阪從敦賀起算。",
    stopsHead: ["中途下車站", "所需時間", "依據列車", "備註"],
    stops: [
      ["結論：東京 → 敦賀 → 京都 → 大阪沿途任何一站", "東京–敦賀 3 小時 20 分，敦賀–大阪 1 小時 26 分", "Kagayaki 502 號、Thunderbird 10 號", "7 天內可隨意分段，每班列車都要劃位"],
      ["輕井澤", "從東京 1 小時 4 分", "Hakutaka 568 號（輕井澤 16:48 → 東京 17:52）", "只有 Hakutaka 停靠，Kagayaki 通過"],
      ["長野", "從東京 1 小時 22 分", "Kagayaki 502 號（長野 08:10 → 東京 09:32）", "Kagayaki 與 Hakutaka 都停"],
      ["富山", "從東京 2 小時 9 分", "Kagayaki 502 號（富山 07:23 → 東京 09:32）", "金澤前一站"],
      ["金澤", "從東京 2 小時 29 分", "Kagayaki 502 號（金澤 07:03 → 東京 09:32）", "同一班車金澤 ⇄ 敦賀 49 分"],
      ["福井", "從東京 2 小時 59 分", "Kagayaki 502 號（福井 06:33 → 東京 09:32）", "轉乘前最後的主要車站"],
      ["敦賀", "從東京 3 小時 20 分", "Kagayaki 502 號（敦賀 06:12 → 東京 09:32）", "轉乘 Thunderbird，JR 西日本標準轉乘時間 8 分"],
      ["京都", "從敦賀 59 分", "Thunderbird 10 號（敦賀 09:07 → 京都 10:06，平日）", "京都 ⇄ 大阪也在範圍內"],
      ["大阪（新大阪）", "從敦賀 1 小時 26 分（新大阪 1 小時 22 分）", "Thunderbird 10 號（→ 新大阪 10:29、大阪 10:33）", "往關西機場的 HARUKA 也在範圍內"],
    ],
    stopsNote: "時間依列車與日期而異，請確認所訂列車的時刻表。",
    pickupLabel: "取票地點",
    pickupH2: "在東京或大阪要去哪裡領北陸拱型鐵路周遊券？",
    pickupLead: "兩端機場與主要車站的 JR 窗口或可讀護照的售票機，需出示護照正本。在成田或羽田入境可在機場領取；在關西機場入境，車站窗口 5:30–23:00 營業。",
    pickupHead: ["出發地區", "領取地點（兌換券 / E-TICKET）", "營業時間", "JR-WEST Online 訂票可否領取"],
    pickup: [
      ["結論：兩端機場與大站", "成田 T1・T2·3、羽田 T3、東京、新宿、關西機場、新大阪、大阪、京都", "各處不同，最早為關西機場站 5:30", "全部可以"],
      ["成田機場", "第 1 航廈、第 2·3 航廈：JR EAST Travel Service Center，其餘時間為 JR 售票處", "T1 8:30–19:00（售票處 6:30–8:30、19:00–21:45）；T2·3 8:30–20:00（售票處 6:30–8:30、20:00–21:45）", "可以"],
      ["羽田機場", "第 3 航廈 JR EAST Travel Service Center；第 2 航廈旅遊服務中心", "T3 6:45–20:00；T2 6:00–22:00", "僅 T3"],
      ["東京市區", "東京站（丸之內北口、JAPAN RAIL CAFE）、新宿（新南口）、澀谷、池袋、上野、高輪 Gateway", "東京 8:30–19:00；新宿 8:00–19:00；上野 8:00–18:00；高輪 Gateway 11:00–18:00（不收現金）", "可以"],
      ["東京近郊與長野", "大宮、川崎、橫濱、立川、長野", "多為 10:00–17:00；長野 9:00–17:00", "不可（僅兌換券）"],
      ["北陸", "富山站、金澤站、福井站、敦賀站", "7:00–20:00", "可以"],
      ["關西機場", "關西機場站；第 1 航廈車票兌換櫃台", "車站 5:30–23:00；T1 櫃台 8:00–20:00", "可以"],
      ["大阪、京都、神戶", "新大阪站與 Travel Service Center SHIN-OSAKA、大阪站、京都站、三宮站", "新大阪・大阪 6:00–22:00；京都 6:30–21:00", "可以"],
    ],
    pickupNote: "JR 西日本標示此清單為 2025 年 2 月 1 日資訊，並說明 JR 東日本窗口時間可能變動；JR 東日本不接受護照影本。",
    lastChecked: "最後確認",
    ctaLead: "周遊券、金澤住宿和網路一起訂：",
    passCta: "在 Klook 查看北陸拱型鐵路周遊券 →",
    hotelCta: "金澤飯店 →",
    esimCta: "查看 Klook eSIM 價格 →",
  },
  "zh-cn": {
    tokaidoLabel: "与东海道比较",
    tokaidoH2: "东京到大阪，北陆拱型铁路周游券比东海道新干线便宜吗？",
    tokaidoLead: `只有往返都经北陆时才划算。单程坐 Nozomi ${yen(NOZOMI)}、经北陆买单程票 ${yen(HOKURIKU_ONE_WAY)}，都比 ${yen(ARCH)} 的周游券便宜；7 天内经金泽往返，单程票合计 ${yen(HOKURIKU_ONE_WAY * 2)}，周游券省 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}，但仍比两张 Nozomi 贵 ${yen(ARCH - NOZOMI * 2)}。`,
    tokaidoHead: ["行程（成人 1 人，平常期）", "东海道新干线车票", "经北陆单程票", "北陆拱型铁路周游券", "差额"],
    rows: [
      ["结论：东京 ⇄ 大阪往返", `Nozomi ${yen(NOZOMI * 2)}`, `往返都经金泽 ${yen(HOKURIKU_ONE_WAY * 2)}`, yen(ARCH), `比北陆车票省 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}，比 Nozomi 贵 ${yen(ARCH - NOZOMI * 2)}`],
      ["单程，东京 → 大阪", `${yen(NOZOMI)}，2 小时 27 分`, `${yen(HOKURIKU_ONE_WAY)}，乘车约 4 小时 54 分`, yen(ARCH), `车票更划算：Nozomi 便宜 ${yen(ARCH - NOZOMI)}，经金泽便宜 ${yen(ARCH - HOKURIKU_ONE_WAY)}`],
      ["往返都走东海道", yen(NOZOMI * 2), "—", "不可使用", "周游券不能坐东海道新干线"],
      ["往返都经金泽（7 天内）", yen(NOZOMI * 2), yen(HOKURIKU_ONE_WAY * 2), yen(ARCH), `✓ 北陆路线省 ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)}`],
      ["7 天：成田进出坐 N'EX，往返都经金泽", `${yen(NEX_RETURN + NOZOMI * 2)}（N'EX 往返 ${yen(NEX_RETURN)} + Nozomi ×2）`, `${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2)}（N'EX 往返 + 北陆 ×2）`, yen(ARCH), `✓ 省 ${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2 - ARCH)}，只比 Nozomi 方案贵 ${yen(ARCH - NEX_RETURN - NOZOMI * 2)}`],
    ],
    tokaidoNote: "经北陆 = 东京 → 金泽 ¥14,400（JR 西日本 e5489）+ 金泽 → 京都 ¥6,500（外国游客用 HOKURIKU One-way）+ 京都 → 大阪 ¥580。Nozomi 东京 → 新大阪指定席 ¥14,720、2 小时 27 分（JR 东海）。经金泽乘车时间 = 东京–敦贺 3 小时 20 分 + 换乘 8 分 + 敦贺–大阪 1 小时 26 分。",
    stopsLabel: "中途下车",
    stopsH2: "北陆拱型铁路周游券可以在哪里中途下车？各段要多久？",
    stopsLead: "路线上任何一站都可以。JR 东日本说明可在沿途任何车站上下车，下表各站都在周游券范围内。时间依据 JR 西日本 2026 年 12 月 14 日的时刻表，新干线各站从东京起算，京都和大阪从敦贺起算。",
    stopsHead: ["中途下车站", "所需时间", "依据列车", "备注"],
    stops: [
      ["结论：东京 → 敦贺 → 京都 → 大阪沿途任何一站", "东京–敦贺 3 小时 20 分，敦贺–大阪 1 小时 26 分", "Kagayaki 502 号、Thunderbird 10 号", "7 天内可随意分段，每趟列车都要预订座位"],
      ["轻井泽", "从东京 1 小时 4 分", "Hakutaka 568 号（轻井泽 16:48 → 东京 17:52）", "只有 Hakutaka 停靠，Kagayaki 通过"],
      ["长野", "从东京 1 小时 22 分", "Kagayaki 502 号（长野 08:10 → 东京 09:32）", "Kagayaki 和 Hakutaka 都停"],
      ["富山", "从东京 2 小时 9 分", "Kagayaki 502 号（富山 07:23 → 东京 09:32）", "金泽前一站"],
      ["金泽", "从东京 2 小时 29 分", "Kagayaki 502 号（金泽 07:03 → 东京 09:32）", "同一趟车金泽 ⇄ 敦贺 49 分"],
      ["福井", "从东京 2 小时 59 分", "Kagayaki 502 号（福井 06:33 → 东京 09:32）", "换乘前最后的主要车站"],
      ["敦贺", "从东京 3 小时 20 分", "Kagayaki 502 号（敦贺 06:12 → 东京 09:32）", "换乘 Thunderbird，JR 西日本标准换乘时间 8 分"],
      ["京都", "从敦贺 59 分", "Thunderbird 10 号（敦贺 09:07 → 京都 10:06，工作日）", "京都 ⇄ 大阪也在范围内"],
      ["大阪（新大阪）", "从敦贺 1 小时 26 分（新大阪 1 小时 22 分）", "Thunderbird 10 号（→ 新大阪 10:29、大阪 10:33）", "去关西机场的 HARUKA 也在范围内"],
    ],
    stopsNote: "时间因列车和日期而异，请确认所订列车的时刻表。",
    pickupLabel: "取票地点",
    pickupH2: "在东京或大阪去哪里领取北陆拱型铁路周游券？",
    pickupLead: "两端机场和主要车站的 JR 窗口或可读护照的售票机，需出示护照原件。在成田或羽田入境可在机场领取；在关西机场入境，车站窗口 5:30–23:00 营业。",
    pickupHead: ["出发地区", "领取地点（兑换券 / E-TICKET）", "营业时间", "JR-WEST Online 订票能否领取"],
    pickup: [
      ["结论：两端机场和大站", "成田 T1・T2·3、羽田 T3、东京、新宿、关西机场、新大阪、大阪、京都", "各处不同，最早为关西机场站 5:30", "全部可以"],
      ["成田机场", "第 1 航站楼、第 2·3 航站楼：JR EAST Travel Service Center，其余时间为 JR 售票处", "T1 8:30–19:00（售票处 6:30–8:30、19:00–21:45）；T2·3 8:30–20:00（售票处 6:30–8:30、20:00–21:45）", "可以"],
      ["羽田机场", "第 3 航站楼 JR EAST Travel Service Center；第 2 航站楼旅游服务中心", "T3 6:45–20:00；T2 6:00–22:00", "仅 T3"],
      ["东京市区", "东京站（丸之内北口、JAPAN RAIL CAFE）、新宿（新南口）、涩谷、池袋、上野、高轮 Gateway", "东京 8:30–19:00；新宿 8:00–19:00；上野 8:00–18:00；高轮 Gateway 11:00–18:00（不收现金）", "可以"],
      ["东京近郊和长野", "大宫、川崎、横滨、立川、长野", "多为 10:00–17:00；长野 9:00–17:00", "不可（仅兑换券）"],
      ["北陆", "富山站、金泽站、福井站、敦贺站", "7:00–20:00", "可以"],
      ["关西机场", "关西机场站；第 1 航站楼车票兑换柜台", "车站 5:30–23:00；T1 柜台 8:00–20:00", "可以"],
      ["大阪、京都、神户", "新大阪站和 Travel Service Center SHIN-OSAKA、大阪站、京都站、三宫站", "新大阪・大阪 6:00–22:00；京都 6:30–21:00", "可以"],
    ],
    pickupNote: "JR 西日本标示此清单为 2025 年 2 月 1 日的信息，并说明 JR 东日本窗口时间可能变动；JR 东日本不接受护照复印件。",
    lastChecked: "最后确认",
    ctaLead: "周游券、金泽住宿和流量一起订：",
    passCta: "在 Klook 查看北陆拱型铁路周游券 →",
    hotelCta: "金泽酒店 →",
    esimCta: "查看 Klook eSIM 价格 →",
  },
  th: {
    tokaidoLabel: "เทียบกับโทไกโด",
    tokaidoH2: "โตเกียว–โอซาก้า Hokuriku Arch Pass ถูกกว่าชินคันเซ็นโทไกโดไหม?",
    tokaidoLead: `ถูกกว่าเฉพาะเมื่อไป-กลับผ่านโฮคุริคุทั้งสองขา เที่ยวเดียว Nozomi ${yen(NOZOMI)} และตั๋วแยกผ่านโฮคุริคุ ${yen(HOKURIKU_ONE_WAY)} ถูกกว่าพาส ${yen(ARCH)} ทั้งคู่ ถ้าไป-กลับผ่านคานาซาวะภายใน 7 วัน ตั๋วแยกรวม ${yen(HOKURIKU_ONE_WAY * 2)} พาสจึงประหยัด ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} แต่ยังแพงกว่า Nozomi ไป-กลับ ${yen(ARCH - NOZOMI * 2)}`,
    tokaidoHead: ["ทริป (ผู้ใหญ่ 1 คน ช่วงปกติ)", "ตั๋วชินคันเซ็นโทไกโด", "ตั๋วแยกเส้นทางโฮคุริคุ", "Hokuriku Arch Pass", "ส่วนต่าง"],
    rows: [
      ["สรุป: โตเกียว ⇄ โอซาก้า ไป-กลับ", `Nozomi ${yen(NOZOMI * 2)}`, `ผ่านคานาซาวะทั้งสองขา ${yen(HOKURIKU_ONE_WAY * 2)}`, yen(ARCH), `ประหยัดกว่าตั๋วโฮคุริคุ ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} แต่แพงกว่า Nozomi ${yen(ARCH - NOZOMI * 2)}`],
      ["เที่ยวเดียว โตเกียว → โอซาก้า", `${yen(NOZOMI)}, 2 ชม. 27 นาที`, `${yen(HOKURIKU_ONE_WAY)}, นั่งรถไฟราว 4 ชม. 54 นาที`, yen(ARCH), `ตั๋วแยกคุ้มกว่า: Nozomi ถูกกว่า ${yen(ARCH - NOZOMI)} ผ่านคานาซาวะถูกกว่า ${yen(ARCH - HOKURIKU_ONE_WAY)}`],
      ["ไป-กลับ ทั้งสองขาทางโทไกโด", yen(NOZOMI * 2), "—", "ใช้ไม่ได้", "พาสนี้ใช้กับชินคันเซ็นโทไกโดไม่ได้"],
      ["ไป-กลับ ผ่านคานาซาวะทั้งสองขา (ภายใน 7 วัน)", yen(NOZOMI * 2), yen(HOKURIKU_ONE_WAY * 2), yen(ARCH), `✓ ประหยัด ${yen(HOKURIKU_ONE_WAY * 2 - ARCH)} บนเส้นทางโฮคุริคุ`],
      ["7 วัน: เข้า-ออกนาริตะด้วย N'EX ผ่านคานาซาวะทั้งสองขา", `${yen(NEX_RETURN + NOZOMI * 2)} (N'EX ไป-กลับ ${yen(NEX_RETURN)} + Nozomi ×2)`, `${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2)} (N'EX ไป-กลับ + โฮคุริคุ ×2)`, yen(ARCH), `✓ ประหยัด ${yen(NEX_RETURN + HOKURIKU_ONE_WAY * 2 - ARCH)} แพงกว่าแบบ Nozomi เพียง ${yen(ARCH - NEX_RETURN - NOZOMI * 2)}`],
    ],
    tokaidoNote: "เส้นทางโฮคุริคุ = โตเกียว → คานาซาวะ ¥14,400 (JR West e5489) + คานาซาวะ → เกียวโต ¥6,500 (HOKURIKU One-way สำหรับนักท่องเที่ยว) + เกียวโต → โอซาก้า ¥580 · Nozomi โตเกียว → ชินโอซาก้า ที่นั่งจอง ¥14,720, 2 ชม. 27 นาที (JR Central) · เวลาผ่านคานาซาวะ = โตเกียว–สึรุกะ 3 ชม. 20 นาที + เปลี่ยนรถ 8 นาที + สึรุกะ–โอซาก้า 1 ชม. 26 นาที",
    stopsLabel: "แวะระหว่างทาง",
    stopsH2: "ใช้ Hokuriku Arch Pass แวะเมืองไหนได้บ้าง และแต่ละช่วงใช้เวลาเท่าไร?",
    stopsLead: "แวะได้ทุกสถานีบนเส้นทาง JR East ระบุว่าขึ้นลงที่สถานีใดก็ได้ระหว่างทาง และทุกสถานีด้านล่างอยู่ในพาส เวลาเป็นไปตามตารางเดินรถของ JR West วันที่ 14 ธันวาคม 2026 สถานีชินคันเซ็นนับจากโตเกียว ส่วนเกียวโตและโอซาก้านับจากสึรุกะ",
    stopsHead: ["สถานีที่แวะ", "เวลา", "อ้างอิงขบวน", "หมายเหตุ"],
    stops: [
      ["สรุป: ทุกสถานี โตเกียว → สึรุกะ → เกียวโต → โอซาก้า", "โตเกียว–สึรุกะ 3 ชม. 20 นาที, สึรุกะ–โอซาก้า 1 ชม. 26 นาที", "Kagayaki 502, Thunderbird 10", "แบ่ง 7 วันได้ตามใจ ทุกขบวนต้องจองที่นั่งแยก"],
      ["คารุอิซาวะ", "1 ชม. 4 นาทีจากโตเกียว", "Hakutaka 568 (คารุอิซาวะ 16:48 → โตเกียว 17:52)", "จอดเฉพาะ Hakutaka, Kagayaki ไม่จอด"],
      ["นากาโนะ", "1 ชม. 22 นาทีจากโตเกียว", "Kagayaki 502 (นากาโนะ 08:10 → โตเกียว 09:32)", "Kagayaki และ Hakutaka จอดทั้งคู่"],
      ["โทยามะ", "2 ชม. 9 นาทีจากโตเกียว", "Kagayaki 502 (โทยามะ 07:23 → โตเกียว 09:32)", "ก่อนถึงคานาซาวะหนึ่งสถานี"],
      ["คานาซาวะ", "2 ชม. 29 นาทีจากโตเกียว", "Kagayaki 502 (คานาซาวะ 07:03 → โตเกียว 09:32)", "คานาซาวะ ⇄ สึรุกะ 49 นาทีด้วยขบวนเดียวกัน"],
      ["ฟุกุอิ", "2 ชม. 59 นาทีจากโตเกียว", "Kagayaki 502 (ฟุกุอิ 06:33 → โตเกียว 09:32)", "สถานีใหญ่สุดท้ายก่อนเปลี่ยนรถ"],
      ["สึรุกะ", "3 ชม. 20 นาทีจากโตเกียว", "Kagayaki 502 (สึรุกะ 06:12 → โตเกียว 09:32)", "เปลี่ยนไป Thunderbird เวลาเปลี่ยนมาตรฐานของ JR West 8 นาที"],
      ["เกียวโต", "59 นาทีจากสึรุกะ", "Thunderbird 10 (สึรุกะ 09:07 → เกียวโต 10:06 วันธรรมดา)", "เกียวโต ⇄ โอซาก้า อยู่ในพาส"],
      ["โอซาก้า (ชินโอซาก้า)", "1 ชม. 26 นาทีจากสึรุกะ (ชินโอซาก้า 1 ชม. 22 นาที)", "Thunderbird 10 (→ ชินโอซาก้า 10:29, โอซาก้า 10:33)", "HARUKA ไปสนามบินคันไซอยู่ในพาส"],
    ],
    stopsNote: "เวลาต่างกันตามขบวนและวัน ตรวจตารางของขบวนที่จองเสมอ",
    pickupLabel: "จุดรับพาส",
    pickupH2: "รับ Hokuriku Arch Pass ที่โตเกียวหรือโอซาก้าได้ที่ไหน?",
    pickupLead: "ที่เคาน์เตอร์ JR หรือเครื่องขายตั๋วที่อ่านพาสปอร์ตได้ในสนามบินและสถานีใหญ่ทั้งสองฝั่ง ต้องใช้พาสปอร์ตตัวจริง ลงนาริตะหรือฮาเนดะรับที่สนามบินได้ ลงคันไซ เคาน์เตอร์ที่สถานีเปิด 5:30–23:00",
    pickupHead: ["เริ่มต้นที่", "จุดรับ (ใบแลก / E-TICKET)", "เวลาทำการ", "รับพาสที่จองผ่าน JR-WEST Online ได้ไหม"],
    pickup: [
      ["สรุป: สนามบินทั้งสองฝั่งและสถานีใหญ่", "นาริตะ T1・T2·3, ฮาเนดะ T3, โตเกียว, ชินจูกุ, สนามบินคันไซ, ชินโอซาก้า, โอซาก้า, เกียวโต", "แตกต่างกัน เร็วสุดสถานีสนามบินคันไซ 5:30", "ได้ทุกจุด"],
      ["สนามบินนาริตะ", "อาคาร 1 และอาคาร 2·3: JR EAST Travel Service Center นอกเวลานั้นใช้ JR Ticket Office", "T1 8:30–19:00 (ห้องขายตั๋ว 6:30–8:30, 19:00–21:45); T2·3 8:30–20:00 (ห้องขายตั๋ว 6:30–8:30, 20:00–21:45)", "ได้"],
      ["สนามบินฮาเนดะ", "อาคาร 3 JR EAST Travel Service Center; อาคาร 2 Tourist Information Center", "T3 6:45–20:00; T2 6:00–22:00", "เฉพาะ T3"],
      ["ในเมืองโตเกียว", "สถานีโตเกียว (ทางออก Marunouchi North; JAPAN RAIL CAFE), ชินจูกุ (New South Gate), ชิบุยะ, อิเคบุคุโระ, อุเอโนะ, TAKANAWA GATEWAY", "โตเกียว 8:30–19:00; ชินจูกุ 8:00–19:00; อุเอโนะ 8:00–18:00; ทาคานาวะเกตเวย์ 11:00–18:00 ไม่รับเงินสด", "ได้"],
      ["รอบโตเกียวและนากาโนะ", "โอมิยะ, คาวาซากิ, โยโกฮาม่า, ทาจิกาวะ, นากาโนะ", "ส่วนใหญ่ 10:00–17:00; นากาโนะ 9:00–17:00", "ไม่ได้ (ใบแลกเท่านั้น)"],
      ["โฮคุริคุ", "สถานีโทยามะ, คานาซาวะ, ฟุกุอิ, สึรุกะ", "7:00–20:00", "ได้"],
      ["สนามบินคันไซ", "สถานีสนามบินคันไซ; Terminal 1 Ticket Exchange Counter", "สถานี 5:30–23:00; เคาน์เตอร์ T1 8:00–20:00", "ได้"],
      ["โอซาก้า เกียวโต โกเบ", "สถานีชินโอซาก้าและ Travel Service Center SHIN-OSAKA, สถานีโอซาก้า, สถานีเกียวโต, สถานีซันโนมิยะ", "ชินโอซาก้า/โอซาก้า 6:00–22:00; เกียวโต 6:30–21:00", "ได้"],
    ],
    pickupNote: "JR West ระบุว่ารายการนี้เป็นข้อมูล ณ 1 กุมภาพันธ์ 2025 และเวลาเคาน์เตอร์ของ JR East อาจเปลี่ยน JR East ไม่ออกพาสให้ด้วยสำเนาพาสปอร์ต",
    lastChecked: "ตรวจสอบล่าสุด",
    ctaLead: "จองพาส ที่พักคานาซาวะ และอินเทอร์เน็ตไปพร้อมกัน:",
    passCta: "ดู Hokuriku Arch Pass บน Klook →",
    hotelCta: "โรงแรมในคานาซาวะ →",
    esimCta: "ดูราคา eSIM ของ Klook →",
  },
} as const;

const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const REL = "sponsored nofollow noopener";

function Grid({ head, rows, priceCols = [] }: { head: readonly string[]; rows: readonly (readonly string[])[]; priceCols?: number[] }) {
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
                {r.map((c, i) => (
                  <td
                    key={i}
                    className={i === 0 ? styles.tdProvider : priceCols.includes(i) ? styles.tdPrice : undefined}
                    style={i === 0 ? undefined : { fontSize: "0.85rem" }}
                  >
                    {c}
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

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

export default function HokurikuArchExtras({ locale, part }: { locale: Loc; part: "tokaido" | "stops" | "pickup" }) {
  const t = T[locale];
  const k = (url: string) => (locale === "en" ? url : klookFor(url, locale));
  const checked = `${t.lastChecked}: ${ARCH_EXTRAS_CHECKED_ISO}.`;

  if (part === "tokaido") {
    return (
      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>{t.tokaidoLabel}</span>
        <h2 className={styles.sectionTitle}>{t.tokaidoH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{t.tokaidoLead}</p>
        <Grid head={t.tokaidoHead} rows={t.rows} priceCols={[1, 2, 3]} />
        <p className={styles.bodyText} style={noteStyle}>
          {checked} {t.tokaidoNote} {ext(WEST_URL, "JR West")} · {ext(EAST_URL, "JR East")} ·{" "}
          {ext(THUNDERBIRD_URL, "JR West timetable")}
        </p>
        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>{t.ctaLead}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <KlookLink href={k(hokurikuArchPass.url)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.passCta}
          </KlookLink>
          <KlookLink href={k(kanazawaHotels.url)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.hotelCta}
          </KlookLink>
          <KlookLink href={k(klookEsim.url)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.esimCta}
          </KlookLink>
        </div>
      </section>
    );
  }

  if (part === "stops") {
    return (
      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>{t.stopsLabel}</span>
        <h2 className={styles.sectionTitle}>{t.stopsH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{t.stopsLead}</p>
        <Grid head={t.stopsHead} rows={t.stops} />
        <p className={styles.bodyText} style={noteStyle}>
          {checked} {t.stopsNote} {ext(KAGAYAKI_URL, "Kagayaki 502")} · {ext(HAKUTAKA_URL, "Hakutaka 568")} ·{" "}
          {ext(THUNDERBIRD_URL, "Thunderbird 10")} (timetable.jr-odekake.net) · {ext(TSURUGA_PRESS_URL, "JR West, Tsuruga change")} ·{" "}
          {ext(EAST_URL, "JR East")}
        </p>
      </section>
    );
  }

  return (
    <section className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>{t.pickupLabel}</span>
      <h2 className={styles.sectionTitle}>{t.pickupH2}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{t.pickupLead}</p>
      <Grid head={t.pickupHead} rows={t.pickup} />
      <p className={styles.bodyText} style={noteStyle}>
        {checked} {t.pickupNote} {ext(PICKUP_URL, "JR West, exchange locations (Hokuriku Arch Pass)")} ·{" "}
        {ext(EAST_BUY_URL, "JR East, how to purchase")}
      </p>
    </section>
  );
}
