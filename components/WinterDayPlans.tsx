import type { ReactNode } from "react";
import KlookLink from "./KlookLink";
import styles from "../styles/BestEsimJapan.module.css";
import {
  fujitenSnowFunOishiParkTour,
  galaYuzawaLiftTicket,
  hakubaHapponeBusLiftRental,
  hokurikuArchPass,
  klookEsim,
  newChitoseSapporoSharedTransfer,
  otaruSnowParkDayTour,
  sapporoSnowParkHalfDayTour,
  shirakawagoLightUpTakayamaDayTour,
  shirakawagoTakayamaKanazawaDayTour,
} from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { Locale } from "../lib/i18n";

/**
 * The 7-day and 10-day day-by-day winter tables, the Hokkaido 7-day version, "snow near Tokyo" and
 * "January or February" for /guides/attractions/japan-winter-itinerary and its four translations
 * (task jtk-20261207-R08). One component so the five editions carry the same rows and figures.
 *
 * Read on 7 Dec 2026 (node fetch):
 *   shirakawa-go.gr.jp/events/441/  light-up 11, 17, 24, 31 Jan 2027, 17:30–19:30; fully advance
 *                                   reservation, no entry tickets sold on the day.
 *   snowfes.com/news/948.html       77th Sapporo Snow Festival 4 (Thu) – 11 (Thu, holiday) Feb 2027.
 *   sagano-kanko.co.jp/news/6056/   current train retires after 29 Dec 2026; new train from 1 Mar 2027.
 *   gala.co.jp/winter/hours-pricing/ slopes 19 Dec 2026 – 5 May 2027, 12–18 Dec sightseeing only;
 *                                   gondola & lift 1 day ¥8,000 adult at the counter, ¥7,000 web.
 * Carried with their own read dates: Hakone Ropeway 9:00–16:15 Dec–Jan and Sounzan–Owakudani shut to
 * 24 Dec, Tokyo sunset 16:28 (japan-10-day-itinerary, 7 Dec); Kenroku-en 8:00–17:00 to end Feb
 * (hokuriku-winter-itinerary, 13 Nov); Rapid Airport 33–43 min ¥1,230 and Sapporo–Otaru 32 min ¥800
 * (hokkaido-5-day-winter-itinerary, 30 Nov); Yeti liner bus 2 h 30 min, Fujiten mid-Dec, GALA 71 min
 * (tokyo-snow-day-trip, 16 Nov / 1 Nov); Happo-one 1 Dec – 5 May (zh-tw edition, 29 Nov); Otaru Snow
 * Light Path 6–13 Feb, Lake Shikotsu from 30 Jan, Mega Illumi last night 10 Jan (this page, 6 Nov);
 * JMA 1991–2020 normals (this page, 28 Oct). Shirakawa-go bus ¥2,900 and the rail fares are the values
 * WinterRouteTables already carries.
 */

const URLS = {
  shirakawa: "https://shirakawa-go.gr.jp/events/441/",
  snowfes: "https://www.snowfes.com/news/948.html",
  sagano: "https://www.sagano-kanko.co.jp/news/6056/",
  gala: "https://gala.co.jp/winter/hours-pricing/",
  hakone: "https://www.hakonenavi.jp/international/en/transportation/hakone-ropeway",
  kenrokuen: "https://www.shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html",
  jrh: "https://www.jrhokkaido.co.jp/global/english/ticket/regular/",
  yeti: "https://www.yeti-resort.com/",
  fujiten: "https://fujiten.net/",
  happo: "https://www.happo-one.jp/en/ticket/",
  jma: "https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php",
};

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
);

type Row4 = [string, string, string, string];

type Copy = {
  sevenH2: string;
  sevenAnswer: ReactNode;
  dayHead: Row4;
  seven: Row4[];
  hokkaidoLead: ReactNode;
  hokkaido: Row4[];
  sevenNote: ReactNode;
  tenH2: string;
  tenAnswer: ReactNode;
  ten: Row4[];
  tenNote: ReactNode;
  snowH2: string;
  snowAnswer: ReactNode;
  snowHead: Row4;
  snow: Row4[];
  snowNote: ReactNode;
  monthH2: string;
  monthAnswer: ReactNode;
  monthHead: Row4;
  months: Row4[];
  monthNote: ReactNode;
  cta: {
    shirakawa: string;
    lightup: string;
    arch: string;
    gala: string;
    fujiten: string;
    hakuba: string;
    esim: string;
    chitose: string;
    sapporo: string;
    otaru: string;
  };
};

const SRC_7 = (
  <>
    {ext(URLS.gala, "gala.co.jp")}, {ext(URLS.shirakawa, "shirakawa-go.gr.jp")}, {ext(URLS.sagano, "sagano-kanko.co.jp")},{" "}
    {ext(URLS.snowfes, "snowfes.com")}, {ext(URLS.kenrokuen, "shiro-niwa.pref.ishikawa.lg.jp")}, {ext(URLS.jrh, "jrhokkaido.co.jp")}
  </>
);
const SRC_10 = (
  <>
    {ext(URLS.hakone, "hakonenavi.jp")}, {ext(URLS.happo, "happo-one.jp")}, {ext(URLS.shirakawa, "shirakawa-go.gr.jp")},{" "}
    {ext(URLS.sagano, "sagano-kanko.co.jp")}
  </>
);
const SRC_SNOW = (
  <>
    {ext(URLS.gala, "gala.co.jp")}, {ext(URLS.yeti, "yeti-resort.com")}, {ext(URLS.fujiten, "fujiten.net")}, {ext(URLS.happo, "happo-one.jp")}
  </>
);
const SRC_MONTH = (
  <>
    {ext(URLS.shirakawa, "shirakawa-go.gr.jp")}, {ext(URLS.snowfes, "snowfes.com")}, {ext(URLS.jma, "data.jma.go.jp")}
  </>
);

const COPY: Record<Locale, Copy> = {
  en: {
    sevenH2: "What Is the Best 7-Day Winter Itinerary for Japan?",
    sevenAnswer: (
      <>
        Tokyo 3 nights, Kanazawa 2 and Kyoto 1: a GALA Yuzawa snow day from Tokyo (71 minutes by shinkansen,
        slopes open from 19 December 2026), Kenroku-en and a Shirakawa-go bus day from Kanazawa, then Kyoto and a
        flight home from Kansai. The rail legs come to about ¥22,800 on single tickets. In Snow Festival week
        (4–11 February 2027), swap the second half for Sapporo and Otaru — the Hokkaido version is the second
        table.
      </>
    ),
    dayHead: ["Day", "Base", "Plan", "Winter note"],
    seven: [
      ["7 days in short", "Tokyo 3 → Kanazawa 2 → Kyoto 1", "Illuminations, a snow day, Kenroku-en in snow, Shirakawa-go, Kyoto temples", "Rail about ¥22,800 on single tickets; book the Kagayaki seat and the Shirakawa-go bus first"],
      ["Day 1", "Tokyo", "Arrive; Marunouchi or Ebisu illuminations after dark", "Tokyo sunset is 16:28 in early December"],
      ["Day 2", "Tokyo", "Asakusa and Senso-ji, Skytree, one illumination evening", "Senso-ji's main hall opens at 6:30 from October to March"],
      ["Day 3", "Tokyo → GALA Yuzawa → Tokyo", "Snow day: 71 minutes from Tokyo Station on the Joetsu Shinkansen, lifts from the station building", "Slopes 19 Dec 2026 – 5 May 2027 (12–18 Dec sightseeing only); 1-day gondola & lift ¥7,000 adult online"],
      ["Day 4", "Tokyo → Kanazawa", "Hokuriku Shinkansen, 2 h 28 min; Kenroku-en and Higashi Chaya", "Kenroku-en 8:00–17:00 (last entry 16:30) to the end of February; every Kagayaki seat is reserved"],
      ["Day 5", "Kanazawa (day trip)", "Shirakawa-go by reserved highway bus, 1 h 15 min, ¥2,900", "Light-up only on 11, 17, 24 and 31 Jan 2027, 17:30–19:30; advance tickets only"],
      ["Day 6", "Kanazawa → Kyoto", "Hokuriku Shinkansen + Thunderbird via Tsuruga (¥6,500); Fushimi Inari, Gion", "Kinkaku-ji is open every day, 9:00–17:00, New Year included"],
      ["Day 7", "Kyoto → Kansai Airport", "Arashiyama bamboo grove early, then the HARUKA to the airport", "No Sagano Romantic Train from 30 Dec 2026 to 28 Feb 2027"],
    ],
    hokkaidoLead: (
      <>
        <strong>The Hokkaido 7-day version</strong> (best for 4–11 February 2027): Tokyo 3 nights, Sapporo 3, with
        Otaru as a day trip.
      </>
    ),
    hokkaido: [
      ["Days 1–3", "Tokyo", "As above, including the GALA snow day", "Book Sapporo beds and flights first — they go before anything else"],
      ["Day 4", "Tokyo → Sapporo", "Fly Haneda → New Chitose; Rapid Airport train 33–43 min, ¥1,230", "Snow Festival sites lit in the evening"],
      ["Day 5", "Sapporo", "Snow Festival: Odori (West 1–11), Susukino ice, Tsudome", "4–11 Feb 2027; free entry, all outdoors"],
      ["Day 6", "Sapporo → Otaru → Sapporo", "JR 32 min, ¥800; the canal and the Otaru Snow Light Path", "Snow Light Path 6–13 Feb 2027"],
      ["Day 7", "Sapporo → home", "Fly out of New Chitose", "Avoid the last flight of the day — heavy snow can close the airport"],
    ],
    sevenNote: (
      <>
        Last checked: 2026-12-07 — {SRC_7}. Kenroku-en hours read 13 Nov 2026, JR Hokkaido fares 30 Nov 2026,
        Otaru dates 6 Nov 2026; rail fares as in the pass table below.
      </>
    ),
    tenH2: "How Should You Spend 10 Days in Japan in Winter?",
    tenAnswer: (
      <>
        Tokyo 3 nights, Hakuba 2, Kanazawa 2 and Kyoto 2: a Hakone onsen day from Tokyo, two days of skiing in
        Hakuba (about 80 minutes to Nagano, then a 70-minute Alpico bus), Shirakawa-go from Kanazawa, and two Kyoto
        days. Hakuba and Kanazawa share the Hokuriku Shinkansen, so the ski stop adds no extra rail leg.
      </>
    ),
    ten: [
      ["10 days in short", "Tokyo 3 → Hakuba 2 → Kanazawa 2 → Kyoto 2", "Onsen, ski days, Kenroku-en, Shirakawa-go, Kyoto", "Single tickets, or the ¥35,000 7-day Hokuriku Arch Pass with side trips; the Hakuba bus is extra"],
      ["Day 1", "Tokyo", "Arrive; illuminations after dark", "Dark by about 16:30"],
      ["Day 2", "Tokyo", "Asakusa, Skytree, Shibuya after dark", "Book SHIBUYA SKY for a slot ending before 16:30"],
      ["Day 3", "Tokyo → Hakone → Tokyo", "Hakone loop and an onsen, Mt. Fuji views in clear winter air", "Hakone Ropeway 9:00–16:15 in Dec–Jan; Sounzan–Owakudani shut to 24 Dec 2026"],
      ["Day 4", "Tokyo → Hakuba", "Hokuriku Shinkansen to Nagano (about 80 min) + Alpico bus (70 min); afternoon on the slopes", "Happo-one season 1 Dec 2026 – 5 May 2027"],
      ["Day 5", "Hakuba", "Full ski day, onsen in the village after", "Book rental by date — sizes run out first"],
      ["Day 6", "Hakuba → Kanazawa", "Bus to Nagano, Hokuriku Shinkansen to Kanazawa (¥8,970); Higashi Chaya at dusk", "Kenroku-en 8:00–17:00 to the end of February"],
      ["Day 7", "Kanazawa (day trip)", "Shirakawa-go by reserved bus, 1 h 15 min, ¥2,900", "Light-up 11, 17, 24, 31 Jan 2027 — advance tickets only"],
      ["Day 8", "Kanazawa → Kyoto", "Via Tsuruga (¥6,500); Fushimi Inari, Gion", "Shrines and temples open over New Year"],
      ["Day 9", "Kyoto", "Kinkaku-ji, Arashiyama bamboo grove", "No Sagano Romantic Train 30 Dec 2026 – 28 Feb 2027"],
      ["Day 10", "Kyoto → Kansai Airport", "HARUKA to the airport", "Leave a buffer: snow delays hit the mountain legs, not this one"],
    ],
    tenNote: (
      <>
        Last checked: 2026-12-07 — {SRC_10}. Hakone hours carried from our 10-day itinerary (read 7 Dec 2026),
        Happo-one dates read 29 Nov 2026, Nagano → Kanazawa fare as in the routes table above.
      </>
    ),
    snowH2: "Where Can You See Snow Near Tokyo?",
    snowAnswer: (
      <>
        GALA Yuzawa in Niigata is the closest real snow by train: 71 minutes from Tokyo Station on the fastest
        Joetsu Shinkansen, with slopes open 19 December 2026 – 5 May 2027. On Mt. Fuji, Fujiyama Snow Resort
        Yeti&apos;s own liner bus from Shinjuku takes 2 hours 30 minutes, and Fujiten expects to open in late December.
      </>
    ),
    snowHead: ["Where", "From Tokyo", "Season 2026-27", "Best for"],
    snow: [
      ["GALA Yuzawa (Niigata) — closest by train", "71 min from Tokyo Station, Joetsu Shinkansen", "Slopes 19 Dec 2026 – 5 May 2027; 12–18 Dec sightseeing only", "A ski or snow day with no extra night; ¥7,000 1-day lift online"],
      ["Fujiyama Snow Resort Yeti (Shizuoka)", "Liner bus from Shinjuku, 2 h 30 min", "Open since mid-November 2026", "The earliest snow of the season, sledding"],
      ["Fujiten Snow Resort (Yamanashi)", "Day tours from Tokyo, often with Lake Kawaguchiko", "Planned to open mid-December 2026", "Snow play with a Mt. Fuji view"],
      ["Hakuba (Nagano)", "About 80 min to Nagano + Alpico bus 70 min", "Happo-one 1 Dec 2026 – 5 May 2027", "Proper ski days — worth two nights"],
    ],
    snowNote: (
      <>
        Last checked: 2026-12-07 for GALA ({ext(URLS.gala, "gala.co.jp")}); Yeti and Fujiten as read by our Tokyo
        snow day trip guide on 16 Nov 2026 and Happo-one on 29 Nov 2026 — {SRC_SNOW}.
      </>
    ),
    monthH2: "Is It Worth Going to Japan in January or February?",
    monthAnswer: (
      <>
        Yes — they are the snowiest months (Sapporo&apos;s normal snowfall is 137 cm in January and 116 cm in
        February), and each has one fixed event: the Shirakawa-go light-up on 11, 17, 24 and 31 January 2027, and
        the Sapporo Snow Festival on 4–11 February 2027. Pick January for central Japan and early February for
        Hokkaido.
      </>
    ),
    monthHead: ["Month", "Fixed events (2027)", "Mean temperature (JMA)", "Watch out for"],
    months: [
      ["In short", "January → Shirakawa-go; 4–11 February → Sapporo", "Coldest months of the year", "Keep a spare half-day after each snow-country leg"],
      ["January 2027", "Shirakawa-go light-up 11, 17, 24, 31 Jan; Tokyo Mega Illumi last night 10 Jan; Lake Shikotsu Ice Festival from 30 Jan", "Tokyo 5.4°C, Sapporo −3.2°C", "New Year closures to 3 Jan; no Sagano train"],
      ["February 2027", "Sapporo Snow Festival 4–11 Feb; Otaru Snow Light Path 6–13 Feb; Marunouchi illuminations to 14 Feb", "Tokyo 6.1°C, Sapporo −2.7°C", "Sapporo beds and flights sell out; Sagano train back only on 1 Mar"],
    ],
    monthNote: (
      <>
        Last checked: 2026-12-07 for the light-up and Snow Festival dates — {SRC_MONTH}. Otaru, Lake Shikotsu and
        Mega Illumi dates read 6 Nov 2026; JMA 1991–2020 normals read 28 Oct 2026.
      </>
    ),
    cta: {
      shirakawa: "Shirakawa-go day from Kanazawa →",
      lightup: "Shirakawa-go light-up tour →",
      arch: "Hokuriku Arch Pass →",
      gala: "GALA Yuzawa lift ticket →",
      fujiten: "Fujiten snow day from Tokyo →",
      hakuba: "Hakuba bus + lift + rental →",
      esim: "Klook Japan eSIM →",
      chitose: "New Chitose → Sapporo transfer →",
      sapporo: "Sapporo snow park half day →",
      otaru: "Otaru snow day tour →",
    },
  },
  ko: {
    sevenH2: "일본 겨울 7일 일정은 어떻게 짜는 게 가장 좋나요?",
    sevenAnswer: (
      <>
        도쿄 3박, 가나자와 2박, 교토 1박입니다. 도쿄에서 갈라 유자와 눈 체험(신칸센 71분, 2026년 12월 19일부터 활주), 가나자와에서 겐로쿠엔과 시라카와고 버스 당일치기, 마지막은 교토와 간사이공항 출국이고 철도는 개별 승차권으로 약 ¥22,800입니다. 눈축제 주간(2027년 2월 4~11일)이라면 후반을 삿포로·오타루로 바꾸세요 — 두 번째 표가 홋카이도 버전입니다.
      </>
    ),
    dayHead: ["일차", "거점", "일정", "겨울 주의점"],
    seven: [
      ["7일 요약", "도쿄 3 → 가나자와 2 → 교토 1", "일루미네이션, 눈 체험, 눈 덮인 겐로쿠엔, 시라카와고, 교토 사찰", "철도 개별 승차권 약 ¥22,800. 가가야키 좌석과 시라카와고 버스부터 예약"],
      ["1일차", "도쿄", "도착, 밤에 마루노우치·에비스 일루미네이션", "12월 초 도쿄 일몰 16:28"],
      ["2일차", "도쿄", "아사쿠사·센소지, 스카이트리, 일루미네이션 1곳", "센소지 본당은 10~3월 6:30 개문"],
      ["3일차", "도쿄 → 갈라 유자와 → 도쿄", "눈 체험: 도쿄역에서 조에쓰 신칸센 71분, 역 건물에서 바로 리프트", "활주 2026/12/19~2027/5/5(12/12~18은 관광만), 곤돌라·리프트 1일권 성인 웹 ¥7,000"],
      ["4일차", "도쿄 → 가나자와", "호쿠리쿠 신칸센 2시간 28분, 겐로쿠엔·히가시차야", "겐로쿠엔 2월 말까지 8:00~17:00(입장 16:30까지), 가가야키는 전석 지정석"],
      ["5일차", "가나자와(당일치기)", "예약제 고속버스로 시라카와고 1시간 15분, ¥2,900", "라이트업은 2027/1/11·17·24·31 17:30~19:30만, 사전 티켓 필수"],
      ["6일차", "가나자와 → 교토", "쓰루가 경유 호쿠리쿠 신칸센+선더버드(¥6,500), 후시미 이나리·기온", "긴카쿠지는 연말연시 포함 매일 9:00~17:00"],
      ["7일차", "교토 → 간사이공항", "아침 아라시야마 대나무숲, 하루카로 공항", "사가노 도롯코 열차 2026/12/30~2027/2/28 운행 없음"],
    ],
    hokkaidoLead: <><strong>홋카이도 7일 버전</strong>(2027년 2월 4~11일 추천): 도쿄 3박, 삿포로 3박, 오타루 당일치기.</>,
    hokkaido: [
      ["1~3일차", "도쿄", "위와 같음(갈라 눈 체험 포함)", "삿포로 숙소와 항공권을 가장 먼저 예약"],
      ["4일차", "도쿄 → 삿포로", "하네다 → 신치토세, 쾌속 에어포트 33~43분 ¥1,230", "저녁에 눈축제 회장 조명"],
      ["5일차", "삿포로", "눈축제: 오도리(니시 1~11초메), 스스키노 얼음, 쓰도무", "2027/2/4~11, 무료, 모두 야외"],
      ["6일차", "삿포로 → 오타루 → 삿포로", "JR 32분 ¥800, 운하와 오타루 눈빛거리", "눈빛거리 2027/2/6~13"],
      ["7일차", "삿포로 → 귀국", "신치토세 출국", "폭설로 공항이 닫힐 수 있어 마지막 편은 피하기"],
    ],
    sevenNote: <>Last checked: 2026-12-07 — {SRC_7}. 겐로쿠엔 시간은 2026/11/13, JR 홋카이도 운임은 2026/11/30, 오타루 날짜는 2026/11/6 확인. 철도 운임은 아래 패스 표와 같습니다.</>,
    tenH2: "겨울 일본 10일은 어떻게 보내야 하나요?",
    tenAnswer: (
      <>
        도쿄 3박, 하쿠바 2박, 가나자와 2박, 교토 2박입니다. 도쿄에서 하코네 온천 당일치기, 하쿠바에서 스키 2일(나가노까지 약 80분 + 알피코 버스 70분), 가나자와에서 시라카와고, 교토 2일입니다. 하쿠바와 가나자와는 같은 호쿠리쿠 신칸센 위에 있어 스키를 넣어도 철도 구간이 늘지 않습니다.
      </>
    ),
    ten: [
      ["10일 요약", "도쿄 3 → 하쿠바 2 → 가나자와 2 → 교토 2", "온천, 스키, 겐로쿠엔, 시라카와고, 교토", "개별 승차권, 또는 왕복을 더하면 7일 ¥35,000 호쿠리쿠 아치 패스. 하쿠바 버스는 별도"],
      ["1일차", "도쿄", "도착, 밤에 일루미네이션", "16:30쯤 어두워짐"],
      ["2일차", "도쿄", "아사쿠사, 스카이트리, 밤의 시부야", "SHIBUYA SKY는 16:30 전에 끝나는 시간대로"],
      ["3일차", "도쿄 → 하코네 → 도쿄", "하코네 일주와 온천, 맑은 겨울 공기 속 후지산", "하코네 로프웨이 12~1월 9:00~16:15, 소운잔~오와쿠다니 2026/12/24까지 운휴"],
      ["4일차", "도쿄 → 하쿠바", "나가노까지 호쿠리쿠 신칸센 약 80분 + 알피코 버스 70분, 오후 스키", "핫포네 2026/12/1~2027/5/5"],
      ["5일차", "하쿠바", "종일 스키, 마을 온천", "렌탈은 날짜별 예약 — 사이즈가 먼저 동남"],
      ["6일차", "하쿠바 → 가나자와", "버스로 나가노, 호쿠리쿠 신칸센으로 가나자와(¥8,970), 해 질 녘 히가시차야", "겐로쿠엔 2월 말까지 8:00~17:00"],
      ["7일차", "가나자와(당일치기)", "예약제 버스로 시라카와고 1시간 15분, ¥2,900", "라이트업 2027/1/11·17·24·31 — 사전 티켓만"],
      ["8일차", "가나자와 → 교토", "쓰루가 경유(¥6,500), 후시미 이나리·기온", "신사·사찰은 연말연시에도 개방"],
      ["9일차", "교토", "긴카쿠지, 아라시야마 대나무숲", "사가노 도롯코 열차 2026/12/30~2027/2/28 운행 없음"],
      ["10일차", "교토 → 간사이공항", "하루카로 공항", "눈 지연은 산간 구간에서 생기니 여유를 두기"],
    ],
    tenNote: <>Last checked: 2026-12-07 — {SRC_10}. 하코네 시간은 10일 일정 가이드(2026/12/7 확인), 핫포네 날짜는 2026/11/29 확인, 나가노→가나자와 운임은 위 경로 표와 같습니다.</>,
    snowH2: "도쿄 근처에서 눈을 볼 수 있는 곳은 어디인가요?",
    snowAnswer: (
      <>
        기차로 가장 가까운 진짜 눈은 니가타의 갈라 유자와입니다. 도쿄역에서 가장 빠른 조에쓰 신칸센으로 71분이고 활주 기간은 2026년 12월 19일~2027년 5월 5일입니다. 후지산 쪽은 후지야마 스노 리조트 Yeti의 신주쿠발 전용 버스가 2시간 30분, 후지텐은 12월 하순 개장 예정입니다.
      </>
    ),
    snowHead: ["장소", "도쿄에서", "2026-27 시즌", "추천 대상"],
    snow: [
      ["갈라 유자와(니가타) — 기차로 가장 가까움", "도쿄역에서 조에쓰 신칸센 71분", "활주 2026/12/19~2027/5/5, 12/12~18은 관광만", "숙박 없이 스키·눈 체험, 웹 1일 리프트 ¥7,000"],
      ["후지야마 스노 리조트 Yeti(시즈오카)", "신주쿠발 전용 버스 2시간 30분", "2026년 11월 중순부터 영업", "시즌 가장 이른 눈, 썰매"],
      ["후지텐 스노 리조트(야마나시)", "도쿄발 투어, 가와구치코와 묶는 경우가 많음", "2026년 12월 하순 개장 예정", "후지산 전망과 눈놀이"],
      ["하쿠바(나가노)", "나가노까지 약 80분 + 알피코 버스 70분", "핫포네 2026/12/1~2027/5/5", "본격 스키 — 2박 추천"],
    ],
    snowNote: <>Last checked: 2026-12-07 갈라({ext(URLS.gala, "gala.co.jp")}). Yeti·후지텐은 2026/11/16, 핫포네는 2026/11/29 확인값 — {SRC_SNOW}.</>,
    monthH2: "1월이나 2월에 일본에 가는 것은 좋은가요?",
    monthAnswer: (
      <>
        네. 눈이 가장 많은 달이고(삿포로 평년 강설량 1월 137cm, 2월 116cm), 달마다 고정 행사가 하나씩 있습니다. 시라카와고 라이트업은 2027년 1월 11·17·24·31일, 삿포로 눈축제는 2027년 2월 4~11일입니다. 혼슈 중부는 1월, 홋카이도는 2월 초를 고르세요.
      </>
    ),
    monthHead: ["월", "고정 행사(2027)", "평균 기온(기상청)", "주의점"],
    months: [
      ["요약", "1월 → 시라카와고, 2월 4~11일 → 삿포로", "1년 중 가장 추운 달", "설국 구간 뒤에는 반나절 여유"],
      ["2027년 1월", "시라카와고 라이트업 1/11·17·24·31, 도쿄 메가 일루미 마지막 날 1/10, 시코쓰호 빙도 축제 1/30부터", "도쿄 5.4°C, 삿포로 −3.2°C", "1/3까지 연말연시 휴무, 사가노 열차 없음"],
      ["2027년 2월", "삿포로 눈축제 2/4~11, 오타루 눈빛거리 2/6~13, 마루노우치 일루미네이션 2/14까지", "도쿄 6.1°C, 삿포로 −2.7°C", "삿포로 숙소·항공권 매진, 사가노 열차는 3/1 재개"],
    ],
    monthNote: <>Last checked: 2026-12-07 라이트업·눈축제 날짜 — {SRC_MONTH}. 오타루·시코쓰호·메가 일루미는 2026/11/6, 기상청 1991~2020 평년값은 2026/10/28 확인.</>,
    cta: {
      shirakawa: "가나자와 출발 시라카와고 →",
      lightup: "시라카와고 라이트업 투어 →",
      arch: "호쿠리쿠 아치 패스 →",
      gala: "갈라 유자와 리프트권 →",
      fujiten: "도쿄 출발 후지텐 눈놀이 →",
      hakuba: "하쿠바 버스+리프트+렌탈 →",
      esim: "클룩 일본 eSIM →",
      chitose: "신치토세 → 삿포로 송영 →",
      sapporo: "삿포로 스노 파크 반일 →",
      otaru: "오타루 눈 체험 투어 →",
    },
  },
  "zh-tw": {
    sevenH2: "日本冬季 7 天行程怎麼排最好？",
    sevenAnswer: (
      <>
        東京 3 晚、金澤 2 晚、京都 1 晚：從東京去 GALA 湯澤玩雪（新幹線 71 分鐘，2026 年 12 月 19 日起開滑），在金澤逛兼六園並搭巴士一日遊白川鄉，最後京都、關西機場出境，鐵路用單程票約 ¥22,800。若遇上札幌雪祭（2027 年 2 月 4–11 日），後半段改成札幌和小樽——第二張表是北海道版。
      </>
    ),
    dayHead: ["天數", "住宿據點", "行程", "冬季注意"],
    seven: [
      ["7 天摘要", "東京 3 → 金澤 2 → 京都 1", "燈飾、玩雪、雪中兼六園、白川鄉、京都寺院", "鐵路單程票約 ¥22,800；先訂 Kagayaki 座位和白川鄉巴士"],
      ["第 1 天", "東京", "抵達；晚上看丸之內或惠比壽燈飾", "12 月初東京日落 16:28"],
      ["第 2 天", "東京", "淺草寺、晴空塔、一處燈飾", "淺草寺本堂 10–3 月 6:30 開門"],
      ["第 3 天", "東京 → GALA 湯澤 → 東京", "玩雪日：東京站搭上越新幹線 71 分鐘，車站大樓直接上纜車", "滑雪期 2026/12/19–2027/5/5（12/12–18 僅觀光）；纜車＋吊椅 1 日券成人網路 ¥7,000"],
      ["第 4 天", "東京 → 金澤", "北陸新幹線 2 小時 28 分；兼六園、東茶屋街", "兼六園至 2 月底 8:00–17:00（16:30 最後入園）；Kagayaki 全車對號"],
      ["第 5 天", "金澤（一日遊）", "預約制高速巴士往白川鄉 1 小時 15 分，¥2,900", "點燈只有 2027/1/11、17、24、31，17:30–19:30，只售預約票"],
      ["第 6 天", "金澤 → 京都", "經敦賀轉乘北陸新幹線＋雷鳥號（¥6,500）；伏見稻荷、祇園", "金閣寺過年照常，每天 9:00–17:00"],
      ["第 7 天", "京都 → 關西機場", "早上嵐山竹林，搭 HARUKA 去機場", "嵯峨野觀光小火車 2026/12/30–2027/2/28 不行駛"],
    ],
    hokkaidoLead: <><strong>北海道 7 天版</strong>（2027 年 2 月 4–11 日最適合）：東京 3 晚、札幌 3 晚，小樽一日遊。</>,
    hokkaido: [
      ["第 1–3 天", "東京", "同上（含 GALA 玩雪日）", "先訂札幌住宿和機票，最早賣完"],
      ["第 4 天", "東京 → 札幌", "羽田 → 新千歲；快速機場線 33–43 分，¥1,230", "晚上雪祭會場點燈"],
      ["第 5 天", "札幌", "雪祭：大通（西 1–11 丁目）、薄野冰雕、Tsudome", "2027/2/4–11，免費入場，全在戶外"],
      ["第 6 天", "札幌 → 小樽 → 札幌", "JR 32 分，¥800；運河與小樽雪燈之路", "雪燈之路 2027/2/6–13"],
      ["第 7 天", "札幌 → 回國", "新千歲出境", "大雪可能關閉機場，避開當天最後一班"],
    ],
    sevenNote: <>Last checked: 2026-12-07 — {SRC_7}。兼六園時間 2026/11/13、JR 北海道票價 2026/11/30、小樽日期 2026/11/6 查核；鐵路票價同下方票券表。</>,
    tenH2: "冬天去日本 10 天怎麼玩？",
    tenAnswer: (
      <>
        東京 3 晚、白馬 2 晚、金澤 2 晚、京都 2 晚：從東京去箱根泡溫泉一日遊，白馬滑雪 2 天（到長野約 80 分鐘＋Alpico 巴士 70 分鐘），金澤出發白川鄉，京都 2 天。白馬和金澤在同一條北陸新幹線上，加滑雪不必多一段鐵路。
      </>
    ),
    ten: [
      ["10 天摘要", "東京 3 → 白馬 2 → 金澤 2 → 京都 2", "溫泉、滑雪、兼六園、白川鄉、京都", "單程票，或加來回時用 7 天 ¥35,000 北陸拱型周遊券；白馬巴士另付"],
      ["第 1 天", "東京", "抵達；晚上看燈飾", "16:30 左右天黑"],
      ["第 2 天", "東京", "淺草、晴空塔、夜晚澀谷", "SHIBUYA SKY 選 16:30 前結束的時段"],
      ["第 3 天", "東京 → 箱根 → 東京", "箱根一圈加溫泉，冬季晴空看富士山", "箱根空中纜車 12–1 月 9:00–16:15；早雲山–大涌谷停駛至 2026/12/24"],
      ["第 4 天", "東京 → 白馬", "北陸新幹線到長野約 80 分＋Alpico 巴士 70 分；下午滑雪", "八方尾根 2026/12/1–2027/5/5"],
      ["第 5 天", "白馬", "滑雪一整天，之後泡村裡溫泉", "裝備租借依日期預訂，尺寸最先缺"],
      ["第 6 天", "白馬 → 金澤", "巴士到長野，北陸新幹線到金澤（¥8,970）；傍晚東茶屋街", "兼六園至 2 月底 8:00–17:00"],
      ["第 7 天", "金澤（一日遊）", "預約制巴士往白川鄉 1 小時 15 分，¥2,900", "點燈 2027/1/11、17、24、31，只售預約票"],
      ["第 8 天", "金澤 → 京都", "經敦賀（¥6,500）；伏見稻荷、祇園", "神社寺院過年照常開放"],
      ["第 9 天", "京都", "金閣寺、嵐山竹林", "嵯峨野觀光小火車 2026/12/30–2027/2/28 不行駛"],
      ["第 10 天", "京都 → 關西機場", "搭 HARUKA 去機場", "雪的延誤發生在山區路段，預留緩衝"],
    ],
    tenNote: <>Last checked: 2026-12-07 — {SRC_10}。箱根時間沿用 10 天行程指南（2026/12/7 查核），八方尾根日期 2026/11/29 查核，長野→金澤票價同上方路線表。</>,
    snowH2: "東京附近哪裡可以看到雪？",
    snowAnswer: (
      <>
        搭火車最近的真雪是新潟的 GALA 湯澤：東京站搭最快的上越新幹線 71 分鐘，滑雪期 2026 年 12 月 19 日至 2027 年 5 月 5 日。富士山這邊，富士山滑雪場 Yeti 從新宿出發的專車 2 小時 30 分，Fujiten 預計 12 月下旬開放。
      </>
    ),
    snowHead: ["地點", "從東京出發", "2026-27 雪季", "適合"],
    snow: [
      ["GALA 湯澤（新潟）— 火車最近", "東京站搭上越新幹線 71 分", "滑雪 2026/12/19–2027/5/5；12/12–18 僅觀光", "不用過夜的滑雪、玩雪日；網路 1 日券 ¥7,000"],
      ["富士山滑雪場 Yeti（靜岡）", "新宿出發專車 2 小時 30 分", "2026 年 11 月中旬已營業", "雪季最早、玩雪橇"],
      ["Fujiten 滑雪場（山梨）", "東京出發一日遊，常搭配河口湖", "預計 2026 年 12 月下旬開放", "邊看富士山邊玩雪"],
      ["白馬（長野）", "到長野約 80 分＋Alpico 巴士 70 分", "八方尾根 2026/12/1–2027/5/5", "正式滑雪，建議住 2 晚"],
    ],
    snowNote: <>Last checked: 2026-12-07 GALA（{ext(URLS.gala, "gala.co.jp")}）。Yeti、Fujiten 為 2026/11/16，八方尾根為 2026/11/29 查核值 — {SRC_SNOW}。</>,
    monthH2: "1 月或 2 月去日本值得嗎？",
    monthAnswer: (
      <>
        值得。這兩個月雪最多（札幌平年降雪 1 月 137 公分、2 月 116 公分），而且各有一個日期固定的活動：白川鄉點燈在 2027 年 1 月 11、17、24、31 日，札幌雪祭在 2027 年 2 月 4–11 日。本州中部選 1 月，北海道選 2 月上旬。
      </>
    ),
    monthHead: ["月份", "固定活動（2027）", "平均氣溫（氣象廳）", "注意"],
    months: [
      ["摘要", "1 月 → 白川鄉；2 月 4–11 日 → 札幌", "全年最冷的月份", "每段雪國路程後留半天緩衝"],
      ["2027 年 1 月", "白川鄉點燈 1/11、17、24、31；東京 Mega Illumi 最後一晚 1/10；支笏湖冰濤祭 1/30 起", "東京 5.4°C、札幌 −3.2°C", "過年休息到 1/3；嵯峨野小火車停駛"],
      ["2027 年 2 月", "札幌雪祭 2/4–11；小樽雪燈之路 2/6–13；丸之內燈飾到 2/14", "東京 6.1°C、札幌 −2.7°C", "札幌住宿與機票搶手；嵯峨野小火車 3/1 才恢復"],
    ],
    monthNote: <>Last checked: 2026-12-07 點燈與雪祭日期 — {SRC_MONTH}。小樽、支笏湖、Mega Illumi 為 2026/11/6，氣象廳 1991–2020 平年值為 2026/10/28 查核。</>,
    cta: {
      shirakawa: "金澤出發白川鄉一日遊 →",
      lightup: "白川鄉點燈團 →",
      arch: "北陸拱型周遊券 →",
      gala: "GALA 湯澤纜車票 →",
      fujiten: "東京出發 Fujiten 玩雪 →",
      hakuba: "白馬巴士＋纜車＋租借 →",
      esim: "Klook 日本 eSIM →",
      chitose: "新千歲 → 札幌接送 →",
      sapporo: "札幌雪樂園半日遊 →",
      otaru: "小樽玩雪一日遊 →",
    },
  },
  "zh-cn": {
    sevenH2: "日本冬季 7 天行程怎么排最好？",
    sevenAnswer: (
      <>
        东京 3 晚、金泽 2 晚、京都 1 晚：从东京去 GALA 汤泽玩雪（新干线 71 分钟，2026 年 12 月 19 日起开滑），在金泽逛兼六园并坐巴士一日游白川乡，最后京都、关西机场出境，铁路用单程票约 ¥22,800。如果赶上札幌雪祭（2027 年 2 月 4–11 日），后半段换成札幌和小樽——第二张表是北海道版。
      </>
    ),
    dayHead: ["天数", "住宿地", "行程", "冬季注意"],
    seven: [
      ["7 天摘要", "东京 3 → 金泽 2 → 京都 1", "灯饰、玩雪、雪中兼六园、白川乡、京都寺院", "铁路单程票约 ¥22,800；先订 Kagayaki 座位和白川乡巴士"],
      ["第 1 天", "东京", "抵达；晚上看丸之内或惠比寿灯饰", "12 月初东京日落 16:28"],
      ["第 2 天", "东京", "浅草寺、晴空塔、一处灯饰", "浅草寺本堂 10–3 月 6:30 开门"],
      ["第 3 天", "东京 → GALA 汤泽 → 东京", "玩雪日：东京站坐上越新干线 71 分钟，车站楼里直接上缆车", "滑雪期 2026/12/19–2027/5/5（12/12–18 仅观光）；缆车＋吊椅 1 日票成人网购 ¥7,000"],
      ["第 4 天", "东京 → 金泽", "北陆新干线 2 小时 28 分；兼六园、东茶屋街", "兼六园至 2 月底 8:00–17:00（16:30 停止入园）；Kagayaki 全车对号"],
      ["第 5 天", "金泽（一日游）", "预约制高速巴士去白川乡 1 小时 15 分，¥2,900", "点灯只有 2027/1/11、17、24、31，17:30–19:30，只售预约票"],
      ["第 6 天", "金泽 → 京都", "经敦贺换乘北陆新干线＋雷鸟号（¥6,500）；伏见稻荷、祇园", "金阁寺过年照常，每天 9:00–17:00"],
      ["第 7 天", "京都 → 关西机场", "早上岚山竹林，坐 HARUKA 去机场", "嵯峨野观光小火车 2026/12/30–2027/2/28 不运行"],
    ],
    hokkaidoLead: <><strong>北海道 7 天版</strong>（2027 年 2 月 4–11 日最合适）：东京 3 晚、札幌 3 晚，小樽一日游。</>,
    hokkaido: [
      ["第 1–3 天", "东京", "同上（含 GALA 玩雪日）", "先订札幌住宿和机票，最早售罄"],
      ["第 4 天", "东京 → 札幌", "羽田 → 新千岁；快速机场线 33–43 分，¥1,230", "晚上雪祭会场亮灯"],
      ["第 5 天", "札幌", "雪祭：大通（西 1–11 丁目）、薄野冰雕、Tsudome", "2027/2/4–11，免费入场，全在户外"],
      ["第 6 天", "札幌 → 小樽 → 札幌", "JR 32 分，¥800；运河和小樽雪灯之路", "雪灯之路 2027/2/6–13"],
      ["第 7 天", "札幌 → 回国", "新千岁出境", "大雪可能关闭机场，避开当天最后一班"],
    ],
    sevenNote: <>Last checked: 2026-12-07 — {SRC_7}。兼六园时间 2026/11/13、JR 北海道票价 2026/11/30、小樽日期 2026/11/6 核实；铁路票价同下方票券表。</>,
    tenH2: "冬天去日本 10 天怎么玩？",
    tenAnswer: (
      <>
        东京 3 晚、白马 2 晚、金泽 2 晚、京都 2 晚：从东京去箱根泡温泉一日游，白马滑雪 2 天（到长野约 80 分钟＋Alpico 巴士 70 分钟），金泽出发白川乡，京都 2 天。白马和金泽在同一条北陆新干线上，加滑雪不用多一段铁路。
      </>
    ),
    ten: [
      ["10 天摘要", "东京 3 → 白马 2 → 金泽 2 → 京都 2", "温泉、滑雪、兼六园、白川乡、京都", "单程票，或加往返时用 7 天 ¥35,000 北陆拱形周游券；白马巴士另付"],
      ["第 1 天", "东京", "抵达；晚上看灯饰", "16:30 左右天黑"],
      ["第 2 天", "东京", "浅草、晴空塔、夜晚涩谷", "SHIBUYA SKY 选 16:30 前结束的时段"],
      ["第 3 天", "东京 → 箱根 → 东京", "箱根一圈加温泉，冬季晴空看富士山", "箱根空中缆车 12–1 月 9:00–16:15；早云山–大涌谷停运至 2026/12/24"],
      ["第 4 天", "东京 → 白马", "北陆新干线到长野约 80 分＋Alpico 巴士 70 分；下午滑雪", "八方尾根 2026/12/1–2027/5/5"],
      ["第 5 天", "白马", "滑雪一整天，之后泡村里温泉", "装备租赁按日期预订，尺码最先缺"],
      ["第 6 天", "白马 → 金泽", "巴士到长野，北陆新干线到金泽（¥8,970）；傍晚东茶屋街", "兼六园至 2 月底 8:00–17:00"],
      ["第 7 天", "金泽（一日游）", "预约制巴士去白川乡 1 小时 15 分，¥2,900", "点灯 2027/1/11、17、24、31，只售预约票"],
      ["第 8 天", "金泽 → 京都", "经敦贺（¥6,500）；伏见稻荷、祇园", "神社寺院过年照常开放"],
      ["第 9 天", "京都", "金阁寺、岚山竹林", "嵯峨野观光小火车 2026/12/30–2027/2/28 不运行"],
      ["第 10 天", "京都 → 关西机场", "坐 HARUKA 去机场", "下雪延误多在山区路段，留出缓冲"],
    ],
    tenNote: <>Last checked: 2026-12-07 — {SRC_10}。箱根时间沿用 10 天行程指南（2026/12/7 核实），八方尾根日期 2026/11/29 核实，长野→金泽票价同上方路线表。</>,
    snowH2: "东京附近哪里能看到雪？",
    snowAnswer: (
      <>
        坐火车最近的真雪是新潟的 GALA 汤泽：东京站坐最快的上越新干线 71 分钟，滑雪期 2026 年 12 月 19 日至 2027 年 5 月 5 日。富士山这边，富士山滑雪场 Yeti 从新宿出发的专线巴士 2 小时 30 分，Fujiten 预计 12 月下旬开放。
      </>
    ),
    snowHead: ["地点", "从东京出发", "2026-27 雪季", "适合"],
    snow: [
      ["GALA 汤泽（新潟）— 火车最近", "东京站坐上越新干线 71 分", "滑雪 2026/12/19–2027/5/5；12/12–18 仅观光", "不用过夜的滑雪、玩雪日；网购 1 日票 ¥7,000"],
      ["富士山滑雪场 Yeti（静冈）", "新宿出发专线巴士 2 小时 30 分", "2026 年 11 月中旬已营业", "雪季最早、玩雪橇"],
      ["Fujiten 滑雪场（山梨）", "东京出发一日游，常搭配河口湖", "预计 2026 年 12 月下旬开放", "边看富士山边玩雪"],
      ["白马（长野）", "到长野约 80 分＋Alpico 巴士 70 分", "八方尾根 2026/12/1–2027/5/5", "正式滑雪，建议住 2 晚"],
    ],
    snowNote: <>Last checked: 2026-12-07 GALA（{ext(URLS.gala, "gala.co.jp")}）。Yeti、Fujiten 为 2026/11/16，八方尾根为 2026/11/29 核实值 — {SRC_SNOW}。</>,
    monthH2: "1 月或 2 月去日本值得吗？",
    monthAnswer: (
      <>
        值得。这两个月雪最多（札幌平年降雪 1 月 137 厘米、2 月 116 厘米），而且各有一个日期固定的活动：白川乡点灯在 2027 年 1 月 11、17、24、31 日，札幌雪祭在 2027 年 2 月 4–11 日。本州中部选 1 月，北海道选 2 月上旬。
      </>
    ),
    monthHead: ["月份", "固定活动（2027）", "平均气温（气象厅）", "注意"],
    months: [
      ["摘要", "1 月 → 白川乡；2 月 4–11 日 → 札幌", "全年最冷的月份", "每段雪国路程后留半天缓冲"],
      ["2027 年 1 月", "白川乡点灯 1/11、17、24、31；东京 Mega Illumi 最后一晚 1/10；支笏湖冰涛节 1/30 起", "东京 5.4°C、札幌 −3.2°C", "过年休息到 1/3；嵯峨野小火车停运"],
      ["2027 年 2 月", "札幌雪祭 2/4–11；小樽雪灯之路 2/6–13；丸之内灯饰到 2/14", "东京 6.1°C、札幌 −2.7°C", "札幌住宿和机票紧张；嵯峨野小火车 3/1 才恢复"],
    ],
    monthNote: <>Last checked: 2026-12-07 点灯和雪祭日期 — {SRC_MONTH}。小樽、支笏湖、Mega Illumi 为 2026/11/6，气象厅 1991–2020 平年值为 2026/10/28 核实。</>,
    cta: {
      shirakawa: "金泽出发白川乡一日游 →",
      lightup: "白川乡点灯团 →",
      arch: "北陆拱形周游券 →",
      gala: "GALA 汤泽缆车票 →",
      fujiten: "东京出发 Fujiten 玩雪 →",
      hakuba: "白马巴士＋缆车＋租赁 →",
      esim: "Klook 日本 eSIM →",
      chitose: "新千岁 → 札幌接送 →",
      sapporo: "札幌雪乐园半日游 →",
      otaru: "小樽玩雪一日游 →",
    },
  },
  th: {
    sevenH2: "แผนเที่ยวญี่ปุ่นหน้าหนาว 7 วันแบบไหนดีที่สุด?",
    sevenAnswer: (
      <>
        โตเกียว 3 คืน คานาซาวะ 2 คืน เกียวโต 1 คืน: วันเล่นหิมะที่ GALA Yuzawa จากโตเกียว (ชินคันเซ็น 71 นาที เปิดลานสกี 19 ธ.ค. 2026) เคนโรคุเอ็นและนั่งรถบัสไปชิราคาวาโกะจากคานาซาวะ แล้วจบที่เกียวโตบินออกจากคันไซ ค่ารถไฟแบบตั๋วเดี่ยวราว ¥22,800 ถ้าตรงกับเทศกาลหิมะซัปโปโร (4–11 ก.พ. 2027) ให้เปลี่ยนครึ่งหลังเป็นซัปโปโรและโอตารุ — ตารางที่สองคือเวอร์ชันฮอกไกโด
      </>
    ),
    dayHead: ["วัน", "ที่พัก", "แผน", "ข้อควรรู้หน้าหนาว"],
    seven: [
      ["สรุป 7 วัน", "โตเกียว 3 → คานาซาวะ 2 → เกียวโต 1", "ไฟประดับ วันเล่นหิมะ เคนโรคุเอ็นในหิมะ ชิราคาวาโกะ วัดเกียวโต", "รถไฟตั๋วเดี่ยวราว ¥22,800 จองที่นั่ง Kagayaki และรถบัสชิราคาวาโกะก่อน"],
      ["วันที่ 1", "โตเกียว", "ถึงญี่ปุ่น ตอนค่ำชมไฟมารุโนะอุจิหรือเอบิสุ", "ต้นธันวาคมพระอาทิตย์ตกที่โตเกียว 16:28"],
      ["วันที่ 2", "โตเกียว", "อาซากุสะ เซ็นโซจิ สกายทรี และไฟประดับ 1 แห่ง", "อาคารหลักเซ็นโซจิเปิด 6:30 ช่วง ต.ค.–มี.ค."],
      ["วันที่ 3", "โตเกียว → GALA Yuzawa → โตเกียว", "วันเล่นหิมะ: ชินคันเซ็นโจเอ็ตสึจากสถานีโตเกียว 71 นาที ขึ้นกระเช้าจากอาคารสถานี", "ลานสกี 19 ธ.ค. 2026 – 5 พ.ค. 2027 (12–18 ธ.ค. ชมวิวเท่านั้น) ตั๋วกระเช้า+ลิฟต์ 1 วันผู้ใหญ่ออนไลน์ ¥7,000"],
      ["วันที่ 4", "โตเกียว → คานาซาวะ", "ชินคันเซ็นโฮคุริคุ 2 ชม. 28 นาที เคนโรคุเอ็น ฮิงาชิชายะ", "เคนโรคุเอ็น 8:00–17:00 (เข้าได้ถึง 16:30) ถึงสิ้น ก.พ. Kagayaki เป็นที่นั่งจองทั้งขบวน"],
      ["วันที่ 5", "คานาซาวะ (เที่ยวรายวัน)", "รถบัสจองที่นั่งไปชิราคาวาโกะ 1 ชม. 15 นาที ¥2,900", "ไลต์อัปเฉพาะ 11, 17, 24, 31 ม.ค. 2027 เวลา 17:30–19:30 ตั๋วจองล่วงหน้าเท่านั้น"],
      ["วันที่ 6", "คานาซาวะ → เกียวโต", "ชินคันเซ็นโฮคุริคุ + Thunderbird ผ่านสึรุกะ (¥6,500) ฟูชิมิอินาริ กิออน", "คินคาคุจิเปิดทุกวัน 9:00–17:00 รวมช่วงปีใหม่"],
      ["วันที่ 7", "เกียวโต → สนามบินคันไซ", "เช้าไปป่าไผ่อาราชิยามะ แล้วนั่ง HARUKA ไปสนามบิน", "ไม่มีรถไฟโรแมนติกซางาโนะ 30 ธ.ค. 2026 – 28 ก.พ. 2027"],
    ],
    hokkaidoLead: <><strong>เวอร์ชันฮอกไกโด 7 วัน</strong> (เหมาะกับ 4–11 ก.พ. 2027): โตเกียว 3 คืน ซัปโปโร 3 คืน และเที่ยวโอตารุรายวัน</>,
    hokkaido: [
      ["วันที่ 1–3", "โตเกียว", "เหมือนข้างบน (รวมวันเล่นหิมะ GALA)", "จองที่พักซัปโปโรและตั๋วเครื่องบินก่อน เพราะเต็มเร็วที่สุด"],
      ["วันที่ 4", "โตเกียว → ซัปโปโร", "บินฮาเนดะ → ชินชิโตเสะ รถไฟ Rapid Airport 33–43 นาที ¥1,230", "ตอนค่ำงานเทศกาลหิมะเปิดไฟ"],
      ["วันที่ 5", "ซัปโปโร", "เทศกาลหิมะ: โอโดริ (นิชิ 1–11) น้ำแข็งสุสุกิโนะ สึโดมุ", "4–11 ก.พ. 2027 เข้าฟรี อยู่กลางแจ้งทั้งหมด"],
      ["วันที่ 6", "ซัปโปโร → โอตารุ → ซัปโปโร", "JR 32 นาที ¥800 คลองและเทศกาลทางเดินแสงหิมะโอตารุ", "ทางเดินแสงหิมะ 6–13 ก.พ. 2027"],
      ["วันที่ 7", "ซัปโปโร → กลับบ้าน", "บินออกจากชินชิโตเสะ", "หิมะหนักอาจปิดสนามบิน เลี่ยงเที่ยวบินสุดท้ายของวัน"],
    ],
    sevenNote: <>Last checked: 2026-12-07 — {SRC_7} เวลาเคนโรคุเอ็นตรวจ 13 พ.ย. 2026 ค่าโดยสาร JR Hokkaido 30 พ.ย. 2026 วันโอตารุ 6 พ.ย. 2026 ค่ารถไฟตามตารางบัตรด้านล่าง</>,
    tenH2: "เที่ยวญี่ปุ่นหน้าหนาว 10 วันควรไปไหนบ้าง?",
    tenAnswer: (
      <>
        โตเกียว 3 คืน ฮาคุบะ 2 คืน คานาซาวะ 2 คืน เกียวโต 2 คืน: วันแช่ออนเซ็นที่ฮาโกเนะจากโตเกียว เล่นสกีที่ฮาคุบะ 2 วัน (ถึงนากาโนะราว 80 นาที + รถบัส Alpico 70 นาที) ชิราคาวาโกะจากคานาซาวะ และเกียวโต 2 วัน ฮาคุบะกับคานาซาวะอยู่บนชินคันเซ็นโฮคุริคุสายเดียวกัน จึงไม่ต้องเพิ่มเส้นทางรถไฟ
      </>
    ),
    ten: [
      ["สรุป 10 วัน", "โตเกียว 3 → ฮาคุบะ 2 → คานาซาวะ 2 → เกียวโต 2", "ออนเซ็น สกี เคนโรคุเอ็น ชิราคาวาโกะ เกียวโต", "ตั๋วเดี่ยว หรือ Hokuriku Arch Pass 7 วัน ¥35,000 ถ้าเพิ่มเที่ยวไป-กลับ รถบัสฮาคุบะจ่ายแยก"],
      ["วันที่ 1", "โตเกียว", "ถึงญี่ปุ่น ตอนค่ำชมไฟประดับ", "มืดราว 16:30"],
      ["วันที่ 2", "โตเกียว", "อาซากุสะ สกายทรี ชิบูยะยามค่ำ", "จอง SHIBUYA SKY รอบที่จบก่อน 16:30"],
      ["วันที่ 3", "โตเกียว → ฮาโกเนะ → โตเกียว", "วนรอบฮาโกเนะและแช่ออนเซ็น เห็นฟูจิในอากาศหน้าหนาว", "กระเช้าฮาโกเนะ ธ.ค.–ม.ค. 9:00–16:15 ช่วงโซอุนซัง–โอวาคุดานิปิดถึง 24 ธ.ค. 2026"],
      ["วันที่ 4", "โตเกียว → ฮาคุบะ", "ชินคันเซ็นโฮคุริคุถึงนากาโนะราว 80 นาที + รถบัส Alpico 70 นาที บ่ายเล่นสกี", "ฮัปโปวัน 1 ธ.ค. 2026 – 5 พ.ค. 2027"],
      ["วันที่ 5", "ฮาคุบะ", "สกีทั้งวัน แล้วแช่ออนเซ็นในหมู่บ้าน", "จองเช่าอุปกรณ์ตามวัน ไซซ์หมดก่อน"],
      ["วันที่ 6", "ฮาคุบะ → คานาซาวะ", "รถบัสไปนากาโนะ ชินคันเซ็นโฮคุริคุไปคานาซาวะ (¥8,970) เย็นเดินฮิงาชิชายะ", "เคนโรคุเอ็น 8:00–17:00 ถึงสิ้น ก.พ."],
      ["วันที่ 7", "คานาซาวะ (เที่ยวรายวัน)", "รถบัสจองที่นั่งไปชิราคาวาโกะ 1 ชม. 15 นาที ¥2,900", "ไลต์อัป 11, 17, 24, 31 ม.ค. 2027 ตั๋วจองล่วงหน้าเท่านั้น"],
      ["วันที่ 8", "คานาซาวะ → เกียวโต", "ผ่านสึรุกะ (¥6,500) ฟูชิมิอินาริ กิออน", "ศาลเจ้าและวัดเปิดช่วงปีใหม่"],
      ["วันที่ 9", "เกียวโต", "คินคาคุจิ ป่าไผ่อาราชิยามะ", "ไม่มีรถไฟโรแมนติกซางาโนะ 30 ธ.ค. 2026 – 28 ก.พ. 2027"],
      ["วันที่ 10", "เกียวโต → สนามบินคันไซ", "นั่ง HARUKA ไปสนามบิน", "หิมะทำให้ล่าช้าบนเส้นทางภูเขา เผื่อเวลาไว้"],
    ],
    tenNote: <>Last checked: 2026-12-07 — {SRC_10} เวลาฮาโกเนะจากคู่มือแผน 10 วัน (ตรวจ 7 ธ.ค. 2026) วันฮัปโปวันตรวจ 29 พ.ย. 2026 ค่ารถนากาโนะ→คานาซาวะตามตารางเส้นทางด้านบน</>,
    snowH2: "ดูหิมะใกล้โตเกียวได้ที่ไหน?",
    snowAnswer: (
      <>
        หิมะจริงที่ใกล้ที่สุดโดยรถไฟคือ GALA Yuzawa ในนีงาตะ: ชินคันเซ็นโจเอ็ตสึเที่ยวเร็วสุดจากสถานีโตเกียว 71 นาที ลานสกีเปิด 19 ธ.ค. 2026 – 5 พ.ค. 2027 ฝั่งภูเขาฟูจิ รถบัสของ Fujiyama Snow Resort Yeti จากชินจูกุใช้เวลา 2 ชม. 30 นาที และ Fujiten มีแผนเปิดปลายเดือนธันวาคม
      </>
    ),
    snowHead: ["ที่ไหน", "จากโตเกียว", "ฤดูกาล 2026-27", "เหมาะกับ"],
    snow: [
      ["GALA Yuzawa (นีงาตะ) — ใกล้ที่สุดโดยรถไฟ", "ชินคันเซ็นโจเอ็ตสึจากสถานีโตเกียว 71 นาที", "ลานสกี 19 ธ.ค. 2026 – 5 พ.ค. 2027; 12–18 ธ.ค. ชมวิวเท่านั้น", "เล่นสกี/หิมะไม่ต้องค้างคืน ตั๋วลิฟต์ 1 วันออนไลน์ ¥7,000"],
      ["Fujiyama Snow Resort Yeti (ชิซึโอกะ)", "รถบัสจากชินจูกุ 2 ชม. 30 นาที", "เปิดตั้งแต่กลาง พ.ย. 2026", "หิมะเร็วที่สุดของฤดู เล่นเลื่อน"],
      ["Fujiten Snow Resort (ยามานาชิ)", "ทัวร์รายวันจากโตเกียว มักรวมทะเลสาบคาวากุจิ", "มีแผนเปิดกลาง ธ.ค. 2026", "เล่นหิมะพร้อมวิวฟูจิ"],
      ["ฮาคุบะ (นากาโนะ)", "ถึงนากาโนะราว 80 นาที + รถบัส Alpico 70 นาที", "ฮัปโปวัน 1 ธ.ค. 2026 – 5 พ.ค. 2027", "เล่นสกีจริงจัง ควรค้าง 2 คืน"],
    ],
    snowNote: <>Last checked: 2026-12-07 สำหรับ GALA ({ext(URLS.gala, "gala.co.jp")}) Yeti และ Fujiten ตรวจ 16 พ.ย. 2026 ฮัปโปวันตรวจ 29 พ.ย. 2026 — {SRC_SNOW}</>,
    monthH2: "ไปญี่ปุ่นเดือนมกราคมหรือกุมภาพันธ์คุ้มไหม?",
    monthAnswer: (
      <>
        คุ้ม เป็นสองเดือนที่หิมะมากที่สุด (ค่าปกติหิมะตกที่ซัปโปโร ม.ค. 137 ซม. ก.พ. 116 ซม.) และแต่ละเดือนมีงานวันตายตัว: ไลต์อัปชิราคาวาโกะ 11, 17, 24, 31 ม.ค. 2027 และเทศกาลหิมะซัปโปโร 4–11 ก.พ. 2027 เลือกมกราคมสำหรับญี่ปุ่นตอนกลาง และต้นกุมภาพันธ์สำหรับฮอกไกโด
      </>
    ),
    monthHead: ["เดือน", "งานวันตายตัว (2027)", "อุณหภูมิเฉลี่ย (JMA)", "ข้อควรระวัง"],
    months: [
      ["สรุป", "ม.ค. → ชิราคาวาโกะ; 4–11 ก.พ. → ซัปโปโร", "เดือนที่หนาวที่สุดของปี", "เผื่อครึ่งวันหลังทุกช่วงเดินทางในเขตหิมะ"],
      ["มกราคม 2027", "ไลต์อัปชิราคาวาโกะ 11, 17, 24, 31 ม.ค.; Tokyo Mega Illumi คืนสุดท้าย 10 ม.ค.; เทศกาลน้ำแข็งทะเลสาบชิโกสึตั้งแต่ 30 ม.ค.", "โตเกียว 5.4°C ซัปโปโร −3.2°C", "วันหยุดปีใหม่ถึง 3 ม.ค. ไม่มีรถไฟซางาโนะ"],
      ["กุมภาพันธ์ 2027", "เทศกาลหิมะซัปโปโร 4–11 ก.พ.; ทางเดินแสงหิมะโอตารุ 6–13 ก.พ.; ไฟมารุโนะอุจิถึง 14 ก.พ.", "โตเกียว 6.1°C ซัปโปโร −2.7°C", "ที่พักและตั๋วเครื่องบินซัปโปโรเต็มเร็ว รถไฟซางาโนะกลับมา 1 มี.ค."],
    ],
    monthNote: <>Last checked: 2026-12-07 สำหรับวันไลต์อัปและเทศกาลหิมะ — {SRC_MONTH} วันโอตารุ ชิโกสึ และ Mega Illumi ตรวจ 6 พ.ย. 2026 ค่าปกติ JMA 1991–2020 ตรวจ 28 ต.ค. 2026</>,
    cta: {
      shirakawa: "ชิราคาวาโกะจากคานาซาวะ →",
      lightup: "ทัวร์ไลต์อัปชิราคาวาโกะ →",
      arch: "Hokuriku Arch Pass →",
      gala: "ตั๋วลิฟต์ GALA Yuzawa →",
      fujiten: "เล่นหิมะ Fujiten จากโตเกียว →",
      hakuba: "ฮาคุบะ รถบัส+ลิฟต์+เช่าอุปกรณ์ →",
      esim: "Klook eSIM ญี่ปุ่น →",
      chitose: "รถรับส่งชินชิโตเสะ → ซัปโปโร →",
      sapporo: "สวนหิมะซัปโปโรครึ่งวัน →",
      otaru: "ทัวร์เล่นหิมะโอตารุ →",
    },
  },
};

function Table({ head, rows }: { head: Row4; rows: Row4[] }) {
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
                <td className={styles.tdProvider} style={{ fontSize: "0.88rem" }}>{r[0]}</td>
                <td style={{ fontSize: "0.88rem" }}>{r[1]}</td>
                <td style={{ fontSize: "0.88rem" }}>{r[2]}</td>
                <td style={{ fontSize: "0.88rem" }}>{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** 7-day and 10-day day-by-day tables (with the Hokkaido 7-day version). */
export function WinterDayPlansSection({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const k = (url: string) => (locale === "en" ? url : klookFor(url, locale));
  const cta = (url: string, label: string) => (
    <KlookLink key={url} href={k(url)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      {label}
    </KlookLink>
  );
  return (
    <>
      <section className={styles.comparisonSection}>
        <h2 className={styles.sectionTitle}>{c.sevenH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.sevenAnswer}</p>
        <Table head={c.dayHead} rows={c.seven} />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          {cta(shirakawagoTakayamaKanazawaDayTour.url, c.cta.shirakawa)}
          {cta(galaYuzawaLiftTicket.url, c.cta.gala)}
          {cta(hokurikuArchPass.url, c.cta.arch)}
          {cta(klookEsim.url, c.cta.esim)}
        </div>
        <p className={styles.bodyText} style={{ marginTop: "1.5rem", marginBottom: "1rem" }}>{c.hokkaidoLead}</p>
        <Table head={c.dayHead} rows={c.hokkaido} />
        <p className={styles.bodyText} style={noteStyle}>{c.sevenNote}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          {cta(newChitoseSapporoSharedTransfer.url, c.cta.chitose)}
          {cta(otaruSnowParkDayTour.url, c.cta.otaru)}
        </div>
      </section>
      <section className={styles.comparisonSection}>
        <h2 className={styles.sectionTitle}>{c.tenH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.tenAnswer}</p>
        <Table head={c.dayHead} rows={c.ten} />
        <p className={styles.bodyText} style={noteStyle}>{c.tenNote}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          {cta(hakubaHapponeBusLiftRental.url, c.cta.hakuba)}
          {cta(shirakawagoLightUpTakayamaDayTour.url, c.cta.lightup)}
          {cta(klookEsim.url, c.cta.esim)}
        </div>
      </section>
    </>
  );
}

/** "Snow near Tokyo" and "January or February" — placed after the closures table. */
export function WinterSnowMonthSection({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const k = (url: string) => (locale === "en" ? url : klookFor(url, locale));
  const cta = (url: string, label: string) => (
    <KlookLink key={url} href={k(url)} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
      {label}
    </KlookLink>
  );
  return (
    <>
      <section className={styles.comparisonSection}>
        <h2 className={styles.sectionTitle}>{c.snowH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.snowAnswer}</p>
        <Table head={c.snowHead} rows={c.snow} />
        <p className={styles.bodyText} style={noteStyle}>{c.snowNote}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          {cta(galaYuzawaLiftTicket.url, c.cta.gala)}
          {cta(fujitenSnowFunOishiParkTour.url, c.cta.fujiten)}
          {cta(hakubaHapponeBusLiftRental.url, c.cta.hakuba)}
        </div>
      </section>
      <section className={styles.comparisonSection}>
        <h2 className={styles.sectionTitle}>{c.monthH2}</h2>
        <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.monthAnswer}</p>
        <Table head={c.monthHead} rows={c.months} />
        <p className={styles.bodyText} style={noteStyle}>{c.monthNote}</p>
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          {cta(shirakawagoLightUpTakayamaDayTour.url, c.cta.lightup)}
          {cta(sapporoSnowParkHalfDayTour.url, c.cta.sapporo)}
          {cta(otaruSnowParkDayTour.url, c.cta.otaru)}
        </div>
      </section>
    </>
  );
}
