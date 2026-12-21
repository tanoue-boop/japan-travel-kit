import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";
import HotelStayBlock from "./HotelStayBlock";
import { asahiyamaZooWinterDayTour, jrHokkaidoRailPass, sapporoFuranoAreaPass } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import type { Locale } from "../lib/i18n";

/**
 * Hokkaido Rail Pass extras, shared by /guides/transport/hokkaido-rail-pass and its ko / zh-tw /
 * zh-cn / th editions (task jtk-20261221-R03). Four blocks, the same numbers in every language:
 *
 *   <HkPassByLength>   "Which length pays: 5, 7 or 10 days?" — model routes summed leg by leg, the
 *                      Klook pass button under the table, then "Where to stay along the route"
 *                      (HotelStayBlock city="hokkaido-rail": Sapporo, Hakodate, Asahikawa; Stay22
 *                      first, Klook hotels 6.5%) and one line for the winter Asahiyama Zoo tour.
 *   <HkPassChooser>    the four Hokkaido passes (+ the nationwide JR Pass) in one table.
 *   <HkPassBuyRules>   who can buy it and the 20 Oct 2026 passport-reader machines.
 *   <HkPassSnowRefund> what happens when snow cancels the train.
 *
 * Sources, all read 21 Dec 2026 with node fetch:
 *   - jrhokkaido.co.jp/global/english/ticket/regular/ — one-way fares, reserved seat included:
 *     New Chitose Airport–Sapporo ¥1,230, Sapporo–Otaru ¥800, –Asahikawa ¥5,440, –Noboribetsu
 *     ¥4,890, –Hakodate ¥9,770, –Kushiro ¥10,320, –Abashiri ¥10,870, –Wakkanai ¥14,420. Its own
 *     examples: Hakodate return + Otaru return ¥23,140 vs the 5-day pass; Noboribetsu + Otaru
 *     returns ¥13,380 vs ¥10,000; Sapporo → Tokyo via Hakodate ¥42,710 vs the JR East–South
 *     Hokkaido Rail Pass at ¥40,000 (6 days).
 *   - jrhokkaido.co.jp/global/english/ticket/railpass/ — pass prices; Sapporo–Furano round trip via
 *     Asahikawa ¥13,520; "All non-Japanese passport holders" (the old Temporary Visitor rule sits
 *     in an HTML comment, i.e. withdrawn); passport-reader machines from 20 Oct 2026 at Sapporo
 *     (3, 5:30–23:50, JR-EAST pickups to 23:30) and New Chitose Airport (1, 7:00–22:00); NTA
 *     e-ticket Exchange Orders issued from 20 Oct 2026 work at the machine, paper orders and JTRweb
 *     e-tickets do not; Exchange Order valid 3 months (e-ticket 90 days); no Apple Pay; refund
 *     before the start date or unused: 10% fee (¥560 for JR-EAST Train Reservation); "It is not
 *     possible to extend the validity period of the rail pass or receive a refund after the
 *     starting date for any reasons including the cancellation and delay of trains."
 *   - jreast.co.jp/en/multi/pass/easthokkaido.html — JR East–South Hokkaido Rail Pass ¥40,000
 *     (child ¥20,000), six consecutive days, JR East + JR Hokkaido lines in the Hakodate, Sapporo
 *     and Otaru area; Tokyo ⇄ Shin-Hakodate-Hokuto round trip "approximately ¥48,000".
 *
 * Arithmetic (every leg is a published Sapporo-origin fare, nothing estimated):
 *   break-even  ¥19,540 (Hakodate return) + ¥2,460 (airport both ways) = ¥22,000
 *   5-day       2,460 + 10,880 (Asahikawa ×2) + 19,540 = ¥32,880 → saves ¥10,880
 *   7-day       2,460 + 1,600 (Otaru ×2) + 21,740 (Abashiri ×2) + 19,540 = ¥45,340 → saves ¥17,340
 *   10-day      2,460 + 1,600 + 9,780 (Noboribetsu ×2) + 19,540 + 20,640 (Kushiro ×2)
 *               + 28,840 (Wakkanai ×2) = ¥82,860 → saves ¥45,860
 *   no Hakodate 2,460 + 1,600 + 10,880 = ¥14,940 → ¥7,060 less than the 5-day pass
 * No Klook price appears.
 */

export const HK_EXTRAS_CHECKED_ISO = "2026-12-21";

const REGULAR_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const PASS_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/railpass/";
const EAST_URL = "https://www.jreast.co.jp/en/multi/pass/easthokkaido.html";
const REL = "sponsored nofollow noopener";

type Row = string[];

type Copy = {
  checked: string;
  lastChecked: string;
  // By length
  lenLabel: string;
  lenH2: string;
  lenLead: string;
  lenHead: Row;
  lenRows: Row[];
  lenNote: string;
  passBtn: string;
  areaBtn: string;
  stayHeading: string;
  stayIntro: string;
  tourLine: [string, string, string];
  // Chooser
  chLabel: string;
  chH2: string;
  chLead: string;
  chHead: Row;
  chRows: { cells: Row; href?: string; linkText?: string }[];
  chNote: string;
  // Buy rules
  buyLabel: string;
  buyH2: string;
  buyLead: string;
  buyHead: Row;
  buyRows: Row[];
  buyNote: string;
  // Snow
  snowLabel: string;
  snowH2: string;
  snowLead: string;
  snowHead: Row;
  snowRows: Row[];
  snowNote: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    checked: "21 December 2026",
    lastChecked: "Last checked",
    lenLabel: "Break-even by pass length",
    lenH2: "Is the Hokkaido Rail Pass Worth It for 5, 7 or 10 Days?",
    lenLead:
      "Yes, once Hakodate is on the plan: a Sapporo–Hakodate return plus the airport train both ways is ¥22,000 in normal fares — exactly the 5-day pass — and every ride beyond that is saved money. Without Hakodate or the far east and north, it does not pay. Each model route below adds up JR Hokkaido's own one-way fares, leg by leg.",
    lenHead: ["Model route", "Normal fares", "Pass", "Verdict"],
    lenRows: [
      ["Break-even line: New Chitose Airport ⇄ Sapporo + Sapporo ⇄ Hakodate", "¥22,000 (¥2,460 + ¥19,540)", "5-day ¥22,000", "= Even — anything more and the pass wins"],
      ["Sapporo ⇄ Hakodate return only", "¥19,540", "5-day ¥22,000", "✗ ¥2,460 short"],
      ["5 days: airport in → Asahikawa return (Asahiyama Zoo) → Sapporo → Hakodate → Sapporo → airport out", "¥32,880", "5-day ¥22,000", "✓ Saves ¥10,880"],
      ["7 days: airport in → Otaru return → Abashiri return (drift ice) → Hakodate return → airport out", "¥45,340", "7-day ¥28,000", "✓ Saves ¥17,340"],
      ["10 days: airport in → Otaru → Noboribetsu → Hakodate → Kushiro → Wakkanai (each a return from Sapporo) → airport out", "¥82,860", "10-day ¥37,000", "✓ Saves ¥45,860"],
      ["5 days with no Hakodate: airport both ways, Otaru return, Asahikawa return", "¥14,940", "5-day ¥22,000", "✗ ¥7,060 more — take the ¥11,000 Sapporo–Furano Area Pass"],
    ],
    lenNote: "Adult fares with the limited express reserved seat included; children 6–11 pay half of both. Sapporo–Hakodate is ¥9,770, –Asahikawa ¥5,440, –Abashiri ¥10,870, –Kushiro ¥10,320, –Wakkanai ¥14,420, –Noboribetsu ¥4,890, –Otaru ¥800 and New Chitose Airport–Sapporo ¥1,230, each one way.",
    passBtn: "Check Hokkaido Rail Pass dates on Klook →",
    areaBtn: "Sapporo–Furano Area Pass →",
    stayHeading: "Where to stay along the route",
    stayIntro: "The model routes sleep in three places: Sapporo Station for the airport, Otaru and Asahikawa days, Hakodate Station at the end of the Hokuto, and Asahikawa Station for Biei, Furano and the zoo.",
    tourLine: ["Winter, no car? The ", "Asahiyama Zoo winter day trip from Sapporo", " covers the zoo and the Biei hills in one booking."],
    chLabel: "Which pass",
    chH2: "Which Hokkaido Pass Should I Buy?",
    chLead:
      "The Hokkaido Rail Pass if Hakodate, Kushiro, Abashiri or Wakkanai is on the plan; one of the two ¥10,000–¥11,000 area passes if every trip starts and ends in Sapporo within four days; the JR East–South Hokkaido Rail Pass if you are coming up from Tokyo by shinkansen.",
    chHead: ["Pass", "Price (adult, in advance)", "Days", "What it covers", "Pick it when"],
    chRows: [
      { cells: ["Verdict", "—", "—", "Hakodate / east / north → Hokkaido Rail Pass. Sapporo + Asahikawa, Biei, Furano → Sapporo–Furano. Sapporo + Noboribetsu → Sapporo–Noboribetsu. Tokyo → Hokkaido overland → JR East–South Hokkaido.", "—"] },
      { cells: ["Hokkaido Rail Pass", "¥22,000 / ¥28,000 / ¥37,000", "5 / 7 / 10 in a row", "All JR Hokkaido lines except the Hokkaido Shinkansen, some JR Hokkaido buses", "JR Hokkaido's own example: Hakodate + Otaru returns ¥23,140 vs ¥22,000"] },
      { cells: ["Sapporo–Furano Area Pass", "¥11,000", "4 in a row", "New Chitose Airport, Sapporo, Otaru, Asahikawa, Biei, Furano (not Tomamu, no JR buses)", "Sapporo–Furano return via Asahikawa is ¥13,520"], href: "/guides/transport/sapporo-furano-area-pass", linkText: "Sapporo–Furano Area Pass guide" },
      { cells: ["Sapporo–Noboribetsu Area Pass", "¥10,000", "4 in a row", "New Chitose Airport, Sapporo, Otaru, Noboribetsu (not Toya, no JR buses)", "Noboribetsu + Otaru returns are ¥13,380"], href: "/guides/transport/sapporo-noboribetsu-area-pass", linkText: "Sapporo–Noboribetsu Area Pass guide" },
      { cells: ["JR East–South Hokkaido Rail Pass", "¥40,000", "6 in a row", "JR East incl. Tohoku and Hokkaido Shinkansen, JR Hokkaido in the Hakodate, Sapporo and Otaru area", "Sapporo → Hakodate → Tokyo one way is ¥42,710 on tickets"], href: "/guides/transport/jr-east-pass#south-hokkaido", linkText: "JR East–South Hokkaido vs JR East Pass" },
      { cells: ["JAPAN RAIL PASS (nationwide)", "¥53,000 / ¥84,000 / ¥105,000", "7 / 14 / 21 in a row", "JR nationwide, including the Hokkaido Shinkansen", "Only when Hokkaido is one leg of a longer trip from Honshu"], href: "/guides/transport/jr-pass-guide", linkText: "JR Pass price guide" },
    ],
    chNote: "Hokkaido passes are ¥1,000 more bought at a station; the area passes are sold and exchanged only at New Chitose Airport, Sapporo and Asahikawa (Furano pass) or Noboribetsu (Noboribetsu pass) stations. JAPAN RAIL PASS prices are those since the 1 October 2026 revision.",
    buyLabel: "Who can buy it",
    buyH2: "Who Can Buy the Hokkaido Rail Pass, and What Changed in October 2026?",
    buyLead:
      "Anyone with a non-Japanese passport, shown in the original when the pass is issued — a copy or residence card is refused. Since 20 October 2026 you can also buy or collect it at passport-reader ticket machines at Sapporo and New Chitose Airport stations, without queuing at the counter.",
    buyHead: ["What you hold", "Where to get the pass", "Hours"],
    buyRows: [
      ["Quickest", "JR-EAST Train Reservation booking, or an NTA e-ticket Exchange Order issued from 20 Oct 2026 → passport-reader machine. Anything else → counter.", "—"],
      ["Nothing yet (buy on the spot)", "Passport-reader machine or designated counter; cash (yen) or credit card, no Apple Pay", "Machines: Sapporo 5:30–23:50, New Chitose Airport 7:00–22:00"],
      ["JR-EAST Train Reservation booking", "Machine at Sapporo (3, West and East Concourses) or New Chitose Airport (1, by the JR Information Desk), or a counter", "Machine pickup at Sapporo until 23:30"],
      ["NTA e-ticket Exchange Order issued from 20 Oct 2026", "Machine or counter — every traveller's passport needed", "As above"],
      ["Paper Exchange Order, or a JTRweb e-ticket", "Designated counter only", "Counter hours (vary by station)"],
    ],
    buyNote: "An Exchange Order is valid 3 months from issue (an e-ticket one 90 days), and the name must match the passport exactly. Klook's listing adds that Japanese permanent residents cannot buy through Klook.",
    snowLabel: "Snow and refunds",
    snowH2: "What Happens to My Pass If Snow Cancels the Train?",
    snowLead:
      "Nothing is refunded or extended. JR Hokkaido states that after the start date it will not extend the pass or refund it for any reason, including cancelled or delayed trains, and does not cover extra transport or hotel costs — so keep a spare day in a winter plan.",
    snowHead: ["Situation", "What JR Hokkaido does"],
    snowRows: [
      ["Limited express cancelled by snow after the start date", "No refund, no extra days"],
      ["Pass issued, start date not reached (or unused within validity)", "Refund at a designated counter minus 10% (¥560 if bought on JR-EAST Train Reservation)"],
      ["Exchange Order not yet exchanged", "The seller's own refund rules"],
      ["Your limited express is full", "Stand in an ordinary car without a seat ticket on the Hokuto, Suzuran, Kamui, Lilac, Soya, Sarobetsu, Okhotsk, Ozora, Tokachi or Furano Lavender Express"],
    ],
    snowNote: "Winter-weather operating changes are posted by JR Hokkaido on the day; the refund rules above are from its rail pass page.",
  },
  ko: {
    checked: "2026년 12월 21일",
    lastChecked: "최종 확인",
    lenLabel: "패스 일수별 본전 계산",
    lenH2: "JR 홋카이도 레일패스 5일·7일·10일권은 이득인가요?",
    lenLead:
      "하코다테가 일정에 있으면 이득입니다. 삿포로–하코다테 왕복과 공항 열차 왕복을 더하면 정규 요금으로 ¥22,000, 즉 5일권 가격과 같고, 그 이상 타는 만큼이 절약액입니다. 하코다테나 동부·북부 장거리 구간이 없으면 본전을 찾기 어렵습니다. 아래 모델 코스는 JR 홋카이도 공식 편도 요금을 구간별로 더한 것입니다.",
    lenHead: ["모델 코스", "정규 요금", "패스", "결과"],
    lenRows: [
      ["본전 기준: 신치토세 공항 ⇄ 삿포로 + 삿포로 ⇄ 하코다테", "¥22,000(¥2,460 + ¥19,540)", "5일권 ¥22,000", "= 본전. 더 타면 패스가 이득"],
      ["삿포로 ⇄ 하코다테 왕복만", "¥19,540", "5일권 ¥22,000", "✗ ¥2,460 부족"],
      ["5일: 공항 도착 → 아사히카와 왕복(아사히야마 동물원) → 삿포로 → 하코다테 → 삿포로 → 공항", "¥32,880", "5일권 ¥22,000", "✓ ¥10,880 절약"],
      ["7일: 공항 도착 → 오타루 왕복 → 아바시리 왕복(유빙) → 하코다테 왕복 → 공항", "¥45,340", "7일권 ¥28,000", "✓ ¥17,340 절약"],
      ["10일: 공항 도착 → 오타루 → 노보리베쓰 → 하코다테 → 구시로 → 왓카나이(모두 삿포로에서 왕복) → 공항", "¥82,860", "10일권 ¥37,000", "✓ ¥45,860 절약"],
      ["하코다테 없는 5일: 공항 왕복, 오타루 왕복, 아사히카와 왕복", "¥14,940", "5일권 ¥22,000", "✗ ¥7,060 손해. ¥11,000 삿포로–후라노 에리어 패스를 사세요"],
    ],
    lenNote: "성인 요금, 특급 지정석 포함. 만 6~11세는 요금과 패스 모두 절반입니다. 편도 요금: 삿포로–하코다테 ¥9,770, –아사히카와 ¥5,440, –아바시리 ¥10,870, –구시로 ¥10,320, –왓카나이 ¥14,420, –노보리베쓰 ¥4,890, –오타루 ¥800, 신치토세 공항–삿포로 ¥1,230.",
    passBtn: "클룩에서 JR 홋카이도 레일패스 날짜 확인 →",
    areaBtn: "삿포로–후라노 에리어 패스 →",
    stayHeading: "노선을 따라 어디에 묵을까",
    stayIntro: "모델 코스의 숙박지는 세 곳입니다. 공항·오타루·아사히카와 당일치기에는 삿포로역, 특급 호쿠토의 종점은 하코다테역, 비에이·후라노·동물원에는 아사히카와역이 편합니다.",
    tourLine: ["겨울에 차가 없다면 ", "삿포로 출발 아사히야마 동물원 겨울 당일 투어", "로 동물원과 비에이 언덕을 한 번에 다녀올 수 있습니다."],
    chLabel: "패스 고르기",
    chH2: "홋카이도 패스는 어떤 것을 사야 하나요?",
    chLead:
      "하코다테, 구시로, 아바시리, 왓카나이가 일정에 있으면 JR 홋카이도 레일패스, 4일 안에 모든 이동이 삿포로 출발·도착이면 ¥10,000~¥11,000 에리어 패스 두 가지 중 하나, 도쿄에서 신칸센으로 올라온다면 JR 동일본·남홋카이도 레일 패스입니다.",
    chHead: ["패스", "가격(성인, 사전 구매)", "기간", "이용 범위", "추천하는 경우"],
    chRows: [
      { cells: ["결론", "—", "—", "하코다테・동부・북부 → JR 홋카이도 레일패스. 삿포로 + 아사히카와・비에이・후라노 → 삿포로–후라노. 삿포로 + 노보리베쓰 → 삿포로–노보리베쓰. 도쿄에서 육로 → JR 동일본·남홋카이도.", "—"] },
      { cells: ["JR 홋카이도 레일패스", "¥22,000 / ¥28,000 / ¥37,000", "연속 5 / 7 / 10일", "홋카이도 신칸센을 제외한 JR 홋카이도 전 노선, 일부 JR 홋카이도 버스", "JR 홋카이도 예시: 하코다테 + 오타루 왕복 ¥23,140 vs ¥22,000"] },
      { cells: ["삿포로–후라노 에리어 패스", "¥11,000", "연속 4일", "신치토세 공항, 삿포로, 오타루, 아사히카와, 비에이, 후라노(도마무 제외, JR 버스 불가)", "아사히카와 경유 삿포로–후라노 왕복 ¥13,520"], href: "/ko/guides/transport/sapporo-furano-area-pass", linkText: "삿포로–후라노 에리어 패스 가이드" },
      { cells: ["삿포로–노보리베쓰 에리어 패스", "¥10,000", "연속 4일", "신치토세 공항, 삿포로, 오타루, 노보리베쓰(도야 제외, JR 버스 불가)", "노보리베쓰 + 오타루 왕복 ¥13,380"], href: "/guides/transport/sapporo-noboribetsu-area-pass", linkText: "삿포로–노보리베쓰 에리어 패스(영어)" },
      { cells: ["JR 동일본·남홋카이도 레일 패스", "¥40,000", "연속 6일", "도호쿠・홋카이도 신칸센을 포함한 JR 동일본, 하코다테・삿포로・오타루 지역의 JR 홋카이도", "삿포로 → 하코다테 → 도쿄 편도 승차권 ¥42,710"], href: "/ko/guides/transport/jr-east-pass#south-hokkaido", linkText: "JR 동일본 패스와 비교" },
      { cells: ["재팬 레일 패스(전국판)", "¥53,000 / ¥84,000 / ¥105,000", "연속 7 / 14 / 21일", "홋카이도 신칸센을 포함한 전국 JR", "혼슈에서 이어지는 긴 여행의 일부일 때만"], href: "/ko/guides/transport/jr-pass-guide", linkText: "JR 패스 가격 가이드" },
    ],
    chNote: "홋카이도 패스는 역에서 사면 ¥1,000 비쌉니다. 에리어 패스는 신치토세 공항, 삿포로, 아사히카와(후라노 패스) 또는 노보리베쓰(노보리베쓰 패스) 역에서만 판매・교환합니다. 재팬 레일 패스 가격은 2026년 10월 1일 개정 후 가격입니다.",
    buyLabel: "구매 자격",
    buyH2: "누가 살 수 있고, 2026년 10월부터 무엇이 바뀌었나요?",
    buyLead:
      "외국 여권 소지자라면 누구나 살 수 있으며, 발급할 때 여권 원본을 보여 줘야 합니다(사본・재류카드 불가). 2026년 10월 20일부터는 삿포로역과 신치토세 공항역의 여권 인식 발매기에서 창구 줄을 서지 않고 사거나 받을 수 있습니다.",
    buyHead: ["가지고 있는 것", "패스 받는 곳", "이용 시간"],
    buyRows: [
      ["가장 빠른 방법", "JR-EAST Train Reservation 예약, 또는 2026년 10월 20일 이후 발행된 NTA e-티켓 교환증 → 여권 인식 발매기. 그 밖에는 창구.", "—"],
      ["아직 없음(현지 구매)", "여권 인식 발매기 또는 지정 창구. 현금(엔) 또는 신용카드, Apple Pay 불가", "발매기: 삿포로 5:30–23:50, 신치토세 공항 7:00–22:00"],
      ["JR-EAST Train Reservation 예약", "삿포로역 발매기(서쪽・동쪽 콘코스 3대), 신치토세 공항역(JR 안내소 옆 1대) 또는 창구", "삿포로 발매기 수령은 23:30까지"],
      ["2026년 10월 20일 이후 발행 NTA e-티켓 교환증", "발매기 또는 창구. 일행 전원의 여권 필요", "위와 같음"],
      ["종이 교환증, JTRweb e-티켓", "지정 창구에서만", "창구 운영 시간(역마다 다름)"],
    ],
    buyNote: "교환증은 발행일로부터 3개월(e-티켓은 90일) 유효하며, 이름이 여권과 완전히 같아야 합니다. 클룩 상품 안내에는 일본 영주권자는 클룩에서 구매할 수 없다고 나와 있습니다.",
    snowLabel: "폭설과 환불",
    snowH2: "폭설로 열차가 운휴하면 패스는 어떻게 되나요?",
    snowLead:
      "환불도 기간 연장도 없습니다. JR 홋카이도는 사용 개시일 이후에는 열차 운휴・지연을 포함해 어떤 이유로도 패스를 연장하거나 환불하지 않으며, 추가 교통비・숙박비도 부담하지 않는다고 안내합니다. 겨울 일정에는 하루 여유를 두세요.",
    snowHead: ["상황", "JR 홋카이도의 처리"],
    snowRows: [
      ["사용 개시 후 폭설로 특급 운휴", "환불 없음, 기간 연장 없음"],
      ["패스 발급 후 사용 개시 전(또는 기간 내 미사용)", "지정 창구에서 10% 수수료를 빼고 환불(JR-EAST Train Reservation 구매는 ¥560)"],
      ["아직 교환하지 않은 교환증", "구매한 판매처의 환불 규정"],
      ["타려는 특급이 만석", "호쿠토, 스즈란, 카무이, 라일락, 소야, 사로베쓰, 오호츠크, 오조라, 도카치, 후라노 라벤더 익스프레스는 지정석 승차권 없이 일반실에 서서 탈 수 있음"],
    ],
    snowNote: "겨울철 운행 변경은 JR 홋카이도가 당일 공지합니다. 위 환불 규정은 JR 홋카이도 레일패스 페이지 기준입니다.",
  },
  "zh-tw": {
    checked: "2026年12月21日",
    lastChecked: "最後確認",
    lenLabel: "依天數計算是否回本",
    lenH2: "JR 北海道鐵路周遊券 5 日、7 日、10 日券划算嗎？",
    lenLead:
      "行程有函館就划算：札幌–函館來回加上機場列車來回，原價合計 ¥22,000，正好等於 5 日券，再多搭的部分都是省下的錢。沒有函館或道東、道北長途的話就難以回本。下表的示範行程，都是把 JR 北海道官方單程票價逐段相加。",
    lenHead: ["示範行程", "原價合計", "周遊券", "結果"],
    lenRows: [
      ["回本線：新千歲機場 ⇄ 札幌 + 札幌 ⇄ 函館", "¥22,000（¥2,460 + ¥19,540）", "5 日券 ¥22,000", "= 打平，多搭就划算"],
      ["只有札幌 ⇄ 函館來回", "¥19,540", "5 日券 ¥22,000", "✗ 差 ¥2,460"],
      ["5 日：機場入境 → 旭川來回（旭山動物園）→ 札幌 → 函館 → 札幌 → 機場", "¥32,880", "5 日券 ¥22,000", "✓ 省 ¥10,880"],
      ["7 日：機場入境 → 小樽來回 → 網走來回（流冰）→ 函館來回 → 機場", "¥45,340", "7 日券 ¥28,000", "✓ 省 ¥17,340"],
      ["10 日：機場入境 → 小樽 → 登別 → 函館 → 釧路 → 稚內（皆從札幌來回）→ 機場", "¥82,860", "10 日券 ¥37,000", "✓ 省 ¥45,860"],
      ["不去函館的 5 日：機場來回、小樽來回、旭川來回", "¥14,940", "5 日券 ¥22,000", "✗ 多花 ¥7,060，改買 ¥11,000 札幌–富良野區域周遊券"],
    ],
    lenNote: "成人票價，含特急指定席。6–11 歲兒童票價與周遊券都是半價。單程：札幌–函館 ¥9,770、–旭川 ¥5,440、–網走 ¥10,870、–釧路 ¥10,320、–稚內 ¥14,420、–登別 ¥4,890、–小樽 ¥800，新千歲機場–札幌 ¥1,230。",
    passBtn: "在 Klook 查看 JR 北海道鐵路周遊券日期 →",
    areaBtn: "札幌–富良野區域周遊券 →",
    stayHeading: "沿線住哪裡",
    stayIntro: "示範行程住三個地方：機場、小樽、旭川一日遊住札幌站，特急北斗號終點住函館站，美瑛、富良野與動物園住旭川站。",
    tourLine: ["冬天沒開車的話，", "札幌出發旭山動物園冬季一日遊", "可一次去動物園和美瑛丘陵。"],
    chLabel: "選哪一張",
    chH2: "北海道的周遊券該買哪一張？",
    chLead:
      "行程有函館、釧路、網走或稚內就買 JR 北海道鐵路周遊券；4 天內每趟都從札幌出發、回到札幌，就買 ¥10,000–¥11,000 的兩種區域周遊券之一；從東京搭新幹線北上就買 JR 東日本・南北海道鐵路周遊券。",
    chHead: ["周遊券", "價格（成人預購）", "天數", "可搭乘範圍", "適合"],
    chRows: [
      { cells: ["結論", "—", "—", "函館・道東・道北 → JR 北海道鐵路周遊券。札幌 + 旭川・美瑛・富良野 → 札幌–富良野。札幌 + 登別 → 札幌–登別。東京走陸路 → JR 東日本・南北海道。", "—"] },
      { cells: ["JR 北海道鐵路周遊券", "¥22,000 / ¥28,000 / ¥37,000", "連續 5 / 7 / 10 日", "北海道新幹線以外的 JR 北海道全線，部分 JR 北海道巴士", "JR 北海道的試算：函館 + 小樽來回 ¥23,140 vs ¥22,000"] },
      { cells: ["札幌–富良野區域周遊券", "¥11,000", "連續 4 日", "新千歲機場、札幌、小樽、旭川、美瑛、富良野（不含 Tomamu，不能搭 JR 巴士）", "經旭川的札幌–富良野來回 ¥13,520"], href: "/zh-tw/guides/transport/sapporo-furano-area-pass", linkText: "札幌–富良野區域周遊券指南" },
      { cells: ["札幌–登別區域周遊券", "¥10,000", "連續 4 日", "新千歲機場、札幌、小樽、登別（不含洞爺，不能搭 JR 巴士）", "登別 + 小樽來回 ¥13,380"], href: "/guides/transport/sapporo-noboribetsu-area-pass", linkText: "札幌–登別區域周遊券（英文）" },
      { cells: ["JR 東日本・南北海道鐵路周遊券", "¥40,000", "連續 6 日", "含東北・北海道新幹線的 JR 東日本，及函館・札幌・小樽一帶的 JR 北海道", "札幌 → 函館 → 東京單程車票 ¥42,710"], href: "/zh-tw/guides/transport/jr-east-pass#south-hokkaido", linkText: "與 JR 東日本周遊券比較" },
      { cells: ["JAPAN RAIL PASS（全國版）", "¥53,000 / ¥84,000 / ¥105,000", "連續 7 / 14 / 21 日", "含北海道新幹線的全國 JR", "北海道只是從本州出發長途旅行的一段時"], href: "/zh-tw/guides/transport/jr-pass-guide", linkText: "JR Pass 價格指南" },
    ],
    chNote: "北海道的周遊券在車站購買貴 ¥1,000；區域周遊券只在新千歲機場、札幌，以及旭川（富良野券）或登別（登別券）站販售與兌換。JAPAN RAIL PASS 為 2026 年 10 月 1 日改價後的價格。",
    buyLabel: "購買資格",
    buyH2: "誰可以買？2026 年 10 月起有什麼改變？",
    buyLead:
      "持非日本護照的人都能買，領取時須出示護照正本（影本、在留卡不行）。2026 年 10 月 20 日起，札幌站與新千歲機場站的護照讀取售票機也能購買或領取，不必在窗口排隊。",
    buyHead: ["手上有什麼", "在哪裡領取周遊券", "時間"],
    buyRows: [
      ["最快的方法", "JR-EAST Train Reservation 預約，或 2026 年 10 月 20 日起開立的 NTA 電子兌換券 → 護照讀取售票機。其他 → 窗口。", "—"],
      ["還沒買（現場購買）", "護照讀取售票機或指定窗口；現金（日圓）或信用卡，不能用 Apple Pay", "售票機：札幌 5:30–23:50、新千歲機場 7:00–22:00"],
      ["JR-EAST Train Reservation 預約", "札幌站售票機（西・東大廳共 3 台）、新千歲機場站（JR 服務台旁 1 台）或窗口", "札幌售票機領取至 23:30"],
      ["2026 年 10 月 20 日起開立的 NTA 電子兌換券", "售票機或窗口，需全員護照", "同上"],
      ["紙本兌換券、JTRweb 電子票", "只能在指定窗口", "依各站窗口時間"],
    ],
    buyNote: "兌換券自開立日起 3 個月有效（電子版 90 天），姓名須與護照完全相同。Klook 商品頁另註明日本永住者不能透過 Klook 購買。",
    snowLabel: "大雪與退款",
    snowH2: "大雪停駛時，周遊券怎麼辦？",
    snowLead:
      "不退款也不延長。JR 北海道表示，開始使用後無論任何原因（包括列車停駛、延誤）都不延長效期、不退款，也不負擔額外的交通與住宿費用。冬季行程請預留一天。",
    snowHead: ["情況", "JR 北海道的處理"],
    snowRows: [
      ["開始使用後特急因大雪停駛", "不退款、不延長"],
      ["已領取但尚未開始使用（或效期內完全未使用）", "在指定窗口扣 10% 手續費退款（JR-EAST Train Reservation 購買為 ¥560）"],
      ["尚未兌換的兌換券", "依購買通路的退款規定"],
      ["想搭的特急已客滿", "北斗、鈴蘭、Kamui、Lilac、宗谷、Sarobetsu、鄂霍次克、大空、十勝、富良野薰衣草特快可不拿指定席券站在普通車廂"],
    ],
    snowNote: "冬季的運行變更由 JR 北海道當天公告；上述退款規定出自 JR 北海道周遊券頁面。",
  },
  "zh-cn": {
    checked: "2026年12月21日",
    lastChecked: "最后确认",
    lenLabel: "按天数计算是否回本",
    lenH2: "JR 北海道铁路周游券 5 日、7 日、10 日券划算吗？",
    lenLead:
      "行程有函馆就划算：札幌–函馆往返加上机场列车往返，原价合计 ¥22,000，正好等于 5 日券，再多坐的部分都是省下的钱。没有函馆或道东、道北长途的话就很难回本。下表的示范行程，都是把 JR 北海道官方单程票价逐段相加。",
    lenHead: ["示范行程", "原价合计", "周游券", "结果"],
    lenRows: [
      ["回本线：新千岁机场 ⇄ 札幌 + 札幌 ⇄ 函馆", "¥22,000（¥2,460 + ¥19,540）", "5 日券 ¥22,000", "= 持平，多坐就划算"],
      ["只有札幌 ⇄ 函馆往返", "¥19,540", "5 日券 ¥22,000", "✗ 差 ¥2,460"],
      ["5 日：机场入境 → 旭川往返（旭山动物园）→ 札幌 → 函馆 → 札幌 → 机场", "¥32,880", "5 日券 ¥22,000", "✓ 省 ¥10,880"],
      ["7 日：机场入境 → 小樽往返 → 网走往返（流冰）→ 函馆往返 → 机场", "¥45,340", "7 日券 ¥28,000", "✓ 省 ¥17,340"],
      ["10 日：机场入境 → 小樽 → 登别 → 函馆 → 钏路 → 稚内（均从札幌往返）→ 机场", "¥82,860", "10 日券 ¥37,000", "✓ 省 ¥45,860"],
      ["不去函馆的 5 日：机场往返、小樽往返、旭川往返", "¥14,940", "5 日券 ¥22,000", "✗ 多花 ¥7,060，改买 ¥11,000 札幌–富良野区域周游券"],
    ],
    lenNote: "成人票价，含特急指定席。6–11 岁儿童票价和周游券都是半价。单程：札幌–函馆 ¥9,770、–旭川 ¥5,440、–网走 ¥10,870、–钏路 ¥10,320、–稚内 ¥14,420、–登别 ¥4,890、–小樽 ¥800，新千岁机场–札幌 ¥1,230。",
    passBtn: "在 Klook 查看 JR 北海道铁路周游券日期 →",
    areaBtn: "札幌–富良野区域周游券 →",
    stayHeading: "沿线住哪里",
    stayIntro: "示范行程住三个地方：机场、小樽、旭川一日游住札幌站，特急北斗号终点住函馆站，美瑛、富良野和动物园住旭川站。",
    tourLine: ["冬天不自驾的话，", "札幌出发旭山动物园冬季一日游", "可以一次去动物园和美瑛丘陵。"],
    chLabel: "选哪一张",
    chH2: "北海道的周游券该买哪一张？",
    chLead:
      "行程有函馆、钏路、网走或稚内就买 JR 北海道铁路周游券；4 天内每趟都从札幌出发、回到札幌，就买 ¥10,000–¥11,000 的两种区域周游券之一；从东京坐新干线北上就买 JR 东日本・南北海道铁路周游券。",
    chHead: ["周游券", "价格（成人预购）", "天数", "可乘坐范围", "适合"],
    chRows: [
      { cells: ["结论", "—", "—", "函馆・道东・道北 → JR 北海道铁路周游券。札幌 + 旭川・美瑛・富良野 → 札幌–富良野。札幌 + 登别 → 札幌–登别。东京走陆路 → JR 东日本・南北海道。", "—"] },
      { cells: ["JR 北海道铁路周游券", "¥22,000 / ¥28,000 / ¥37,000", "连续 5 / 7 / 10 日", "北海道新干线以外的 JR 北海道全线，部分 JR 北海道巴士", "JR 北海道的试算：函馆 + 小樽往返 ¥23,140 vs ¥22,000"] },
      { cells: ["札幌–富良野区域周游券", "¥11,000", "连续 4 日", "新千岁机场、札幌、小樽、旭川、美瑛、富良野（不含 Tomamu，不能坐 JR 巴士）", "经旭川的札幌–富良野往返 ¥13,520"], href: "/zh-cn/guides/transport/sapporo-furano-area-pass", linkText: "札幌–富良野区域周游券指南" },
      { cells: ["札幌–登别区域周游券", "¥10,000", "连续 4 日", "新千岁机场、札幌、小樽、登别（不含洞爷，不能坐 JR 巴士）", "登别 + 小樽往返 ¥13,380"], href: "/guides/transport/sapporo-noboribetsu-area-pass", linkText: "札幌–登别区域周游券（英文）" },
      { cells: ["JR 东日本・南北海道铁路周游券", "¥40,000", "连续 6 日", "含东北・北海道新干线的 JR 东日本，以及函馆・札幌・小樽一带的 JR 北海道", "札幌 → 函馆 → 东京单程车票 ¥42,710"], href: "/zh-cn/guides/transport/jr-east-pass#south-hokkaido", linkText: "与 JR 东日本周游券比较" },
      { cells: ["JAPAN RAIL PASS（全国版）", "¥53,000 / ¥84,000 / ¥105,000", "连续 7 / 14 / 21 日", "含北海道新干线的全国 JR", "北海道只是从本州出发长途旅行的一段时"], href: "/zh-cn/guides/transport/jr-pass-guide", linkText: "JR Pass 价格指南" },
    ],
    chNote: "北海道的周游券在车站购买贵 ¥1,000；区域周游券只在新千岁机场、札幌，以及旭川（富良野券）或登别（登别券）站销售和兑换。JAPAN RAIL PASS 为 2026 年 10 月 1 日调价后的价格。",
    buyLabel: "购买资格",
    buyH2: "谁可以买？2026 年 10 月起有什么变化？",
    buyLead:
      "持非日本护照的人都能买，领取时须出示护照原件（复印件、在留卡不行）。2026 年 10 月 20 日起，札幌站和新千岁机场站的护照读取售票机也能购买或领取，不必在窗口排队。",
    buyHead: ["手上有什么", "在哪里领取周游券", "时间"],
    buyRows: [
      ["最快的方法", "JR-EAST Train Reservation 预约，或 2026 年 10 月 20 日起开具的 NTA 电子兑换券 → 护照读取售票机。其他 → 窗口。", "—"],
      ["还没买（现场购买）", "护照读取售票机或指定窗口；现金（日元）或信用卡，不能用 Apple Pay", "售票机：札幌 5:30–23:50、新千岁机场 7:00–22:00"],
      ["JR-EAST Train Reservation 预约", "札幌站售票机（西・东大厅共 3 台）、新千岁机场站（JR 服务台旁 1 台）或窗口", "札幌售票机领取至 23:30"],
      ["2026 年 10 月 20 日起开具的 NTA 电子兑换券", "售票机或窗口，需全员护照", "同上"],
      ["纸质兑换券、JTRweb 电子票", "只能在指定窗口", "以各站窗口时间为准"],
    ],
    buyNote: "兑换券自开具日起 3 个月有效（电子版 90 天），姓名须与护照完全一致。Klook 商品页另注明日本永住者不能通过 Klook 购买。",
    snowLabel: "大雪与退款",
    snowH2: "大雪停运时，周游券怎么办？",
    snowLead:
      "不退款也不延长。JR 北海道表示，开始使用后无论任何原因（包括列车停运、延误）都不延长有效期、不退款，也不承担额外的交通和住宿费用。冬季行程请预留一天。",
    snowHead: ["情况", "JR 北海道的处理"],
    snowRows: [
      ["开始使用后特急因大雪停运", "不退款、不延长"],
      ["已领取但尚未开始使用（或有效期内完全未使用）", "在指定窗口扣 10% 手续费退款（JR-EAST Train Reservation 购买为 ¥560）"],
      ["尚未兑换的兑换券", "按购买渠道的退款规定"],
      ["想坐的特急已满座", "北斗、铃兰、Kamui、Lilac、宗谷、Sarobetsu、鄂霍次克、大空、十胜、富良野薰衣草特急可不拿指定席券站在普通车厢"],
    ],
    snowNote: "冬季的运行变更由 JR 北海道当天公告；上述退款规定出自 JR 北海道周游券页面。",
  },
  th: {
    checked: "21 ธันวาคม 2026",
    lastChecked: "ตรวจสอบล่าสุด",
    lenLabel: "คุ้มไหมตามจำนวนวัน",
    lenH2: "JR Hokkaido Rail Pass 5 วัน 7 วัน 10 วัน คุ้มไหม?",
    lenLead:
      "คุ้มเมื่อมีฮาโกดาเตะในแผน: ซัปโปโร–ฮาโกดาเตะไป-กลับ รวมรถไฟสนามบินไป-กลับ ค่าโดยสารปกติรวม ¥22,000 เท่ากับพาส 5 วันพอดี นั่งเพิ่มเท่าไหร่ก็ประหยัดเท่านั้น ถ้าไม่มีฮาโกดาเตะหรือเส้นทางไกลทางตะวันออกและเหนือ พาสจะไม่คุ้ม เส้นทางตัวอย่างด้านล่างรวมค่าโดยสารเที่ยวเดียวของ JR Hokkaido ทีละช่วง",
    lenHead: ["เส้นทางตัวอย่าง", "ค่าโดยสารปกติ", "พาส", "ผล"],
    lenRows: [
      ["เส้นคุ้มทุน: สนามบินนิวชิโตเสะ ⇄ ซัปโปโร + ซัปโปโร ⇄ ฮาโกดาเตะ", "¥22,000 (¥2,460 + ¥19,540)", "5 วัน ¥22,000", "= เท่าทุน นั่งเพิ่มพาสคุ้มกว่า"],
      ["ซัปโปโร ⇄ ฮาโกดาเตะไป-กลับอย่างเดียว", "¥19,540", "5 วัน ¥22,000", "✗ ขาดอีก ¥2,460"],
      ["5 วัน: ถึงสนามบิน → อาซาฮิคาวะไป-กลับ (สวนสัตว์อาซาฮิยามะ) → ซัปโปโร → ฮาโกดาเตะ → ซัปโปโร → สนามบิน", "¥32,880", "5 วัน ¥22,000", "✓ ประหยัด ¥10,880"],
      ["7 วัน: ถึงสนามบิน → โอตารุไป-กลับ → อาบาชิริไป-กลับ (น้ำแข็งลอย) → ฮาโกดาเตะไป-กลับ → สนามบิน", "¥45,340", "7 วัน ¥28,000", "✓ ประหยัด ¥17,340"],
      ["10 วัน: ถึงสนามบิน → โอตารุ → โนโบริเบ็ตสึ → ฮาโกดาเตะ → คุชิโระ → วักกาไน (ไป-กลับจากซัปโปโรทุกที่) → สนามบิน", "¥82,860", "10 วัน ¥37,000", "✓ ประหยัด ¥45,860"],
      ["5 วันไม่ไปฮาโกดาเตะ: สนามบินไป-กลับ โอตารุไป-กลับ อาซาฮิคาวะไป-กลับ", "¥14,940", "5 วัน ¥22,000", "✗ จ่ายเกิน ¥7,060 ซื้อ Sapporo–Furano Area Pass ¥11,000 แทน"],
    ],
    lenNote: "ค่าโดยสารผู้ใหญ่ รวมที่นั่งระบุของรถไฟด่วนพิเศษ เด็ก 6–11 ปีจ่ายครึ่งหนึ่งทั้งค่าโดยสารและพาส เที่ยวเดียว: ซัปโปโร–ฮาโกดาเตะ ¥9,770 –อาซาฮิคาวะ ¥5,440 –อาบาชิริ ¥10,870 –คุชิโระ ¥10,320 –วักกาไน ¥14,420 –โนโบริเบ็ตสึ ¥4,890 –โอตารุ ¥800 สนามบินนิวชิโตเสะ–ซัปโปโร ¥1,230",
    passBtn: "ดูวันที่ JR Hokkaido Rail Pass บน Klook →",
    areaBtn: "Sapporo–Furano Area Pass →",
    stayHeading: "พักที่ไหนตามเส้นทาง",
    stayIntro: "เส้นทางตัวอย่างพักสามที่: สถานีซัปโปโรสำหรับวันเที่ยวสนามบิน โอตารุ และอาซาฮิคาวะ สถานีฮาโกดาเตะที่ปลายทางรถไฟ Hokuto และสถานีอาซาฮิคาวะสำหรับบิเอะ ฟุราโนะ และสวนสัตว์",
    tourLine: ["หน้าหนาวไม่ได้ขับรถ? ", "ทัวร์สวนสัตว์อาซาฮิยามะฤดูหนาวจากซัปโปโร", " ไปสวนสัตว์และเนินเขาบิเอะได้ในการจองเดียว"],
    chLabel: "เลือกพาส",
    chH2: "ควรซื้อพาสฮอกไกโดแบบไหน?",
    chLead:
      "ซื้อ JR Hokkaido Rail Pass ถ้ามีฮาโกดาเตะ คุชิโระ อาบาชิริ หรือวักกาไนในแผน ซื้อ Area Pass ราคา ¥10,000–¥11,000 แบบใดแบบหนึ่ง ถ้าทุกทริปออกและกลับซัปโปโรภายใน 4 วัน และซื้อ JR East–South Hokkaido Rail Pass ถ้านั่งชินคันเซ็นขึ้นมาจากโตเกียว",
    chHead: ["พาส", "ราคา (ผู้ใหญ่ ซื้อล่วงหน้า)", "จำนวนวัน", "ใช้ได้กับ", "เหมาะเมื่อ"],
    chRows: [
      { cells: ["สรุป", "—", "—", "ฮาโกดาเตะ ตะวันออก เหนือ → JR Hokkaido Rail Pass ซัปโปโร + อาซาฮิคาวะ บิเอะ ฟุราโนะ → Sapporo–Furano ซัปโปโร + โนโบริเบ็ตสึ → Sapporo–Noboribetsu โตเกียวทางบก → JR East–South Hokkaido", "—"] },
      { cells: ["JR Hokkaido Rail Pass", "¥22,000 / ¥28,000 / ¥37,000", "ต่อเนื่อง 5 / 7 / 10 วัน", "JR Hokkaido ทุกสายยกเว้นฮอกไกโดชินคันเซ็น และรถบัส JR Hokkaido บางสาย", "ตัวอย่างของ JR Hokkaido: ฮาโกดาเตะ + โอตารุไป-กลับ ¥23,140 เทียบ ¥22,000"] },
      { cells: ["Sapporo–Furano Area Pass", "¥11,000", "ต่อเนื่อง 4 วัน", "สนามบินนิวชิโตเสะ ซัปโปโร โอตารุ อาซาฮิคาวะ บิเอะ ฟุราโนะ (ไม่รวมโทมามุ ใช้กับรถบัส JR ไม่ได้)", "ซัปโปโร–ฟุราโนะไป-กลับผ่านอาซาฮิคาวะ ¥13,520"], href: "/th/guides/transport/sapporo-furano-area-pass", linkText: "คู่มือ Sapporo–Furano Area Pass" },
      { cells: ["Sapporo–Noboribetsu Area Pass", "¥10,000", "ต่อเนื่อง 4 วัน", "สนามบินนิวชิโตเสะ ซัปโปโร โอตารุ โนโบริเบ็ตสึ (ไม่รวมโทยะ ใช้กับรถบัส JR ไม่ได้)", "โนโบริเบ็ตสึ + โอตารุไป-กลับ ¥13,380"], href: "/guides/transport/sapporo-noboribetsu-area-pass", linkText: "Sapporo–Noboribetsu Area Pass (ภาษาอังกฤษ)" },
      { cells: ["JR East–South Hokkaido Rail Pass", "¥40,000", "ต่อเนื่อง 6 วัน", "JR East รวมโทโฮคุและฮอกไกโดชินคันเซ็น และ JR Hokkaido ในย่านฮาโกดาเตะ ซัปโปโร โอตารุ", "ตั๋วเที่ยวเดียวซัปโปโร → ฮาโกดาเตะ → โตเกียว ¥42,710"], href: "/th/guides/transport/jr-east-pass#south-hokkaido", linkText: "เทียบกับ JR EAST PASS" },
      { cells: ["JAPAN RAIL PASS (ทั่วประเทศ)", "¥53,000 / ¥84,000 / ¥105,000", "ต่อเนื่อง 7 / 14 / 21 วัน", "JR ทั่วประเทศ รวมฮอกไกโดชินคันเซ็น", "เมื่อฮอกไกโดเป็นช่วงหนึ่งของทริปยาวจากฮนชูเท่านั้น"], href: "/th/guides/transport/jr-pass-guide", linkText: "คู่มือราคา JR Pass" },
    ],
    chNote: "พาสฮอกไกโดซื้อที่สถานีแพงกว่า ¥1,000 ส่วน Area Pass ขายและแลกได้เฉพาะที่สถานีสนามบินนิวชิโตเสะ ซัปโปโร และอาซาฮิคาวะ (พาสฟุราโนะ) หรือโนโบริเบ็ตสึ (พาสโนโบริเบ็ตสึ) ราคา JAPAN RAIL PASS เป็นราคาหลังปรับเมื่อ 1 ตุลาคม 2026",
    buyLabel: "ใครซื้อได้",
    buyH2: "ใครซื้อ JR Hokkaido Rail Pass ได้ และตั้งแต่ตุลาคม 2026 มีอะไรเปลี่ยน?",
    buyLead:
      "ผู้ถือพาสปอร์ตที่ไม่ใช่ญี่ปุ่นซื้อได้ทุกคน ต้องแสดงพาสปอร์ตตัวจริงตอนรับพาส (สำเนาหรือบัตรผู้พำนักใช้ไม่ได้) ตั้งแต่ 20 ตุลาคม 2026 ซื้อหรือรับพาสได้ที่เครื่องขายตั๋วอ่านพาสปอร์ตในสถานีซัปโปโรและสถานีสนามบินนิวชิโตเสะ โดยไม่ต้องต่อคิวที่เคาน์เตอร์",
    buyHead: ["สิ่งที่คุณมี", "รับพาสที่ไหน", "เวลา"],
    buyRows: [
      ["เร็วที่สุด", "การจอง JR-EAST Train Reservation หรือ e-ticket Exchange Order ของ NTA ที่ออกตั้งแต่ 20 ต.ค. 2026 → เครื่องอ่านพาสปอร์ต แบบอื่น → เคาน์เตอร์", "—"],
      ["ยังไม่มี (ซื้อที่สถานี)", "เครื่องอ่านพาสปอร์ตหรือเคาน์เตอร์ที่กำหนด จ่ายเงินสด (เยน) หรือบัตรเครดิต ใช้ Apple Pay ไม่ได้", "เครื่อง: ซัปโปโร 5:30–23:50 สนามบินนิวชิโตเสะ 7:00–22:00"],
      ["การจอง JR-EAST Train Reservation", "เครื่องที่สถานีซัปโปโร (3 เครื่อง โถงตะวันตกและตะวันออก) หรือสนามบินนิวชิโตเสะ (1 เครื่อง ข้าง JR Information Desk) หรือเคาน์เตอร์", "รับที่เครื่องซัปโปโรได้ถึง 23:30"],
      ["e-ticket Exchange Order ของ NTA ที่ออกตั้งแต่ 20 ต.ค. 2026", "เครื่องหรือเคาน์เตอร์ ต้องใช้พาสปอร์ตของทุกคน", "เหมือนด้านบน"],
      ["Exchange Order แบบกระดาษ หรือ e-ticket ของ JTRweb", "เคาน์เตอร์ที่กำหนดเท่านั้น", "ตามเวลาเคาน์เตอร์ของแต่ละสถานี"],
    ],
    buyNote: "Exchange Order ใช้ได้ 3 เดือนนับจากวันออก (แบบ e-ticket 90 วัน) และชื่อต้องตรงกับพาสปอร์ตทุกตัวอักษร หน้าสินค้าของ Klook ระบุเพิ่มว่าผู้มีถิ่นพำนักถาวรในญี่ปุ่นซื้อผ่าน Klook ไม่ได้",
    snowLabel: "หิมะและการคืนเงิน",
    snowH2: "ถ้าหิมะทำให้รถไฟงดวิ่ง พาสจะเป็นอย่างไร?",
    snowLead:
      "ไม่มีการคืนเงินหรือขยายวัน JR Hokkaido ระบุว่าหลังวันเริ่มใช้ จะไม่ขยายอายุพาสหรือคืนเงินไม่ว่าด้วยเหตุผลใด รวมถึงรถไฟงดวิ่งหรือล่าช้า และไม่รับผิดชอบค่าเดินทางหรือค่าที่พักที่เพิ่มขึ้น แผนหน้าหนาวจึงควรเผื่อไว้หนึ่งวัน",
    snowHead: ["สถานการณ์", "สิ่งที่ JR Hokkaido ทำ"],
    snowRows: [
      ["รถไฟด่วนพิเศษงดวิ่งเพราะหิมะ หลังวันเริ่มใช้", "ไม่คืนเงิน ไม่ขยายวัน"],
      ["รับพาสแล้วแต่ยังไม่ถึงวันเริ่มใช้ (หรือไม่ได้ใช้เลยในช่วงอายุพาส)", "คืนเงินที่เคาน์เตอร์ที่กำหนด หักค่าธรรมเนียม 10% (¥560 ถ้าซื้อผ่าน JR-EAST Train Reservation)"],
      ["Exchange Order ที่ยังไม่ได้แลก", "ตามเงื่อนไขของผู้ขาย"],
      ["รถไฟด่วนพิเศษที่จะขึ้นเต็ม", "ยืนในตู้ธรรมดาได้โดยไม่ต้องมีตั๋วที่นั่ง บน Hokuto, Suzuran, Kamui, Lilac, Soya, Sarobetsu, Okhotsk, Ozora, Tokachi และ Furano Lavender Express"],
    ],
    snowNote: "การเปลี่ยนแปลงการเดินรถช่วงหน้าหนาว JR Hokkaido ประกาศในวันนั้น เงื่อนไขการคืนเงินด้านบนมาจากหน้าพาสของ JR Hokkaido",
  },
};

const muted = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const srcLink = { color: "var(--text)", fontWeight: 600 } as const;
const redLink = { color: "var(--red)", fontWeight: 600 } as const;

function Table({ head, rows }: { head: Row; rows: Row[] }) {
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
            {rows.map((r, i) => (
              <tr key={r[0]} style={i === 0 ? { background: "var(--bg-soft, rgba(0,0,0,0.03))" } : undefined}>
                {r.map((c, j) => (
                  <td
                    key={j}
                    className={j === 0 ? styles.tdProvider : undefined}
                    style={{ fontSize: "0.85rem", fontWeight: i === 0 ? 600 : undefined }}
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

function Checked({ t, urls }: { t: Copy; urls: string[] }) {
  return (
    <p className={styles.bodyText} style={muted}>
      {t.lastChecked}: {t.checked} —{" "}
      {urls.map((u, i) => (
        <span key={u}>
          {i > 0 && " · "}
          <a href={u} target="_blank" rel="noopener" style={srcLink}>
            {u.replace("https://www.", "")}
          </a>
        </span>
      ))}
    </p>
  );
}

const kl = (url: string, loc: Locale) => (loc === "en" ? url : klookFor(url, loc));

/** Break-even by pass length, the pass button under it, then the three-city hotel block. */
export function HkPassByLength({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <section className={styles.comparisonSection} id="by-length">
        <span className={styles.sectionLabel}>{t.lenLabel}</span>
        <h2 className={styles.sectionTitle}>{t.lenH2}</h2>
        <p className={styles.bodyText}>{t.lenLead}</p>
        <Table head={t.lenHead} rows={t.lenRows} />
        <p className={styles.bodyText} style={muted}>
          {t.lenNote}
        </p>
        <Checked t={t} urls={[REGULAR_URL, PASS_URL]} />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
          <KlookLink href={kl(jrHokkaidoRailPass.url, locale)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.passBtn}
          </KlookLink>
          <KlookLink href={kl(sapporoFuranoAreaPass.url, locale)} target="_blank" rel={REL} className={styles.verdictBtn}>
            {t.areaBtn}
          </KlookLink>
        </div>
      </section>
      <HotelStayBlock city="hokkaido-rail" heading={t.stayHeading} intro={t.stayIntro} locale={locale} />
      <section className={styles.bodySection} style={{ paddingTop: 0 }}>
        <p className={styles.bodyText}>
          {t.tourLine[0]}
          <KlookLink href={kl(asahiyamaZooWinterDayTour.url, locale)} target="_blank" rel={REL} style={redLink}>
            {t.tourLine[1]}
          </KlookLink>
          {t.tourLine[2]}
        </p>
      </section>
    </>
  );
}

/** The four Hokkaido passes and the nationwide JR Pass in one table. */
export function HkPassChooser({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section className={styles.comparisonSection} id="which-pass">
      <span className={styles.sectionLabel}>{t.chLabel}</span>
      <h2 className={styles.sectionTitle}>{t.chH2}</h2>
      <p className={styles.bodyText}>{t.chLead}</p>
      <Table head={t.chHead} rows={t.chRows.map((r) => r.cells)} />
      <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.9rem" }}>
        {t.chRows
          .filter((r) => r.href)
          .map((r, i) => (
            <span key={r.href}>
              {i > 0 && " · "}
              <Link href={r.href as string} style={redLink}>
                {r.linkText} →
              </Link>
            </span>
          ))}
      </p>
      <p className={styles.bodyText} style={muted}>
        {t.chNote}
      </p>
      <Checked t={t} urls={[PASS_URL, REGULAR_URL, EAST_URL]} />
    </section>
  );
}

/** Eligibility and the 20 Oct 2026 passport-reader machines. */
export function HkPassBuyRules({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section className={styles.comparisonSection} id="who-can-buy">
      <span className={styles.sectionLabel}>{t.buyLabel}</span>
      <h2 className={styles.sectionTitle}>{t.buyH2}</h2>
      <p className={styles.bodyText}>{t.buyLead}</p>
      <Table head={t.buyHead} rows={t.buyRows} />
      <p className={styles.bodyText} style={muted}>
        {t.buyNote}
      </p>
      <Checked t={t} urls={[PASS_URL]} />
    </section>
  );
}

/** Snow cancellations and refunds. */
export function HkPassSnowRefund({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <section className={styles.comparisonSection} id="snow-refund">
      <span className={styles.sectionLabel}>{t.snowLabel}</span>
      <h2 className={styles.sectionTitle}>{t.snowH2}</h2>
      <p className={styles.bodyText}>{t.snowLead}</p>
      <Table head={t.snowHead} rows={t.snowRows} />
      <p className={styles.bodyText} style={muted}>
        {t.snowNote}
      </p>
      <Checked t={t} urls={[PASS_URL]} />
    </section>
  );
}
