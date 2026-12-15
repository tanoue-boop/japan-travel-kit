import JwCouponNote from "./JwCouponNote";
import KlookLink from "./KlookLink";
import styles from "../styles/BestEsimJapan.module.css";
import { plansFor } from "../lib/esim-prices";
import esimRaw from "../data/esim-prices.json";
import { klookAirportPickupSim, klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { JW_ESIM_URL, JW_REL, jwEsim5g, jwPocketWifiUrl, jwPrice } from "../lib/japan-wireless";
import { PARTNERS } from "../lib/partners";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import type { Locale } from "../lib/i18n";

/**
 * Narita / Haneda / Kansai airport SIM tables for japan-airport-sim-cards and its four
 * translations (task jtk-20261214-R03, 14 Dec 2026). One component so all five editions show the
 * same rows and the same numbers.
 *
 * 1. AirportSimTerminalTable — every place on the airports' own lists, by terminal and floor, with
 *    hours and what you can get there. Read with node fetch on 14 Dec 2026 (.r1214-03tmp/), all
 *    unchanged from 6 Dec:
 *    - narita-airport.jp/en/service/internet/rental/: 33 entries — T1 16 (1F 9, 4F 7),
 *      T2 15 (B1F 2, 1F 6, 2F before customs 4, 3F 3), T3 2 — all "Before Security Check" or
 *      "Before Customs"; counters 07:00–21:00 except Rakuten Mobile 08:00–20:00 and JAL ABC 1F
 *      06:30 to 1 hour after the last international arrival; the 9 GPA SIM machines list no hours.
 *      The page says the counters "can only be found in areas before departure passport control".
 *      Floor names (T1 1F arrival / 4F departure, T2 1F arrival / 3F departure, T3 1F arrival /
 *      2F departure) are Narita's own floor guide.
 *    - tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html: 10 entries — T1 2, T2 3,
 *      T3 5 (incl. the 24-hour eSIM GATE eSIM vending machine, 2F Arrival Lobby).
 *    - kansai-airport.or.jp/en/service/internet/rental-wifi-sim (unchanged since 20 Nov).
 *    - "eSIM" at AnyFone JAPAN counters: anyfone.jp/en/pages/japan-physical-sim (plans marked
 *      "Physical SIM・eSIM", airport stores at Narita and Haneda).
 *    - Pre-order pickup at JAL ABC: sakuramobile.jp/travel/pickup-return/ (Narita T1 South Wing 1F,
 *      T2 1F) and japan-wireless.com/en/how-to-rent (JAL ABC T1 and T2).
 * 2. AirportSim7DayTable — 7 days of data bought at the airport vs before you fly:
 *    AnyFone JAPAN physical SIM, unlimited (slows after 50 GB), 7 days ¥7,150 tax incl. (its own
 *    list, 14 Dec); Sakura Mobile Travel SIM from ¥3,850 (sakuramobile.jp/travel/, 14 Dec);
 *    Simbye Unlimited / 7 days from data/esim-prices.json; Japan Wireless 5G Unlimited 7 days from
 *    lib/japan-wireless.ts (choosePlan, 10 Dec). Then the buttons: Simbye (main), Klook eSIM,
 *    Japan Wireless eSIM, Sakura Mobile airport pickup, Klook airport-pickup SIM, and one Japan
 *    Wireless pocket WiFi line with the JTK10 code.
 */
export const AIRPORT_SIM_CHECKED = "2026-12-14";
export const NARITA_PLACES = 33;
export const NARITA_T1 = 16;
export const NARITA_T2 = 15;
export const NARITA_T3 = 2;
export const NARITA_MACHINES = 9;
export const HANEDA_PLACES = 10;
export const ANYFONE_7DAY_YEN = 7150;
export const SAKURA_SIM_FROM_YEN = 3850;

const SAKURA_URL = "https://p.sakuramobile.jp/idevaffiliate.php?id=486";
const PAGE_TAG = "japan-airport-sim-cards";

const JPY_PER_USD = (esimRaw as { tracker: { fx: { perUsd: { JPY: number } } } }).tracker.fx.perUsd.JPY;
const SIMBYE_7 = plansFor("simbye").find((p) => p.unlimited && p.days === 7) ?? null;
const SIMBYE_7_DISC = (SIMBYE_7 as { discountedUsd?: number } | null)?.discountedUsd ?? null;
const JW_7 = jwEsim5g(7);

const yen = (n: number) => `¥${Math.round(n).toLocaleString("en-US")}`;
const usd = (n: number) => `US$${n.toFixed(2)}`;

/** "¥2,688" — Simbye Unlimited / 7 days with its discount code (list price if no code price). */
export const SIMBYE_7DAY_YEN_TEXT = SIMBYE_7 ? yen((SIMBYE_7_DISC ?? SIMBYE_7.priceUsd) * JPY_PER_USD) : "—";
/** "¥4,868" — Japan Wireless 5G Unlimited 7 days. */
export const JW_7DAY_YEN_TEXT = JW_7 ? yen(JW_7.yen) : "—";

export const AIRPORT_SIM_SOURCES = [
  "https://www.narita-airport.jp/en/service/internet/rental/",
  "https://tokyo-haneda.com/en/service/facilities/cellular_phone_rental.html",
  "https://www.kansai-airport.or.jp/en/service/internet/rental-wifi-sim",
  "https://anyfone.jp/en/pages/japan-physical-sim",
  "https://www.sakuramobile.jp/travel/pickup-return/",
];
const SEVEN_SOURCES = [
  "https://anyfone.jp/en/pages/japan-physical-sim",
  "https://www.sakuramobile.jp/travel/",
  "https://simbye.com/products/esim-japan",
  "https://www.japan-wireless.com/esim/choosePlan",
];

type Copy = {
  head: string[];
  bottomLabel: string;
  bottom: string;
  narita: string;
  haneda: string;
  kansai: string;
  where: Record<string, string>;
  /** "×2" style counts and the bits of the counter cells that are words, not names. */
  w: {
    gpa: (n: number) => string;
    anyfoneMachine: string;
    anyfoneCounter: string;
    rakuten: string;
    esimGate: string;
    kixMachines: string;
    kixT2Machine: string;
    places: (n: number) => string;
  };
  h: {
    counters: (t: string) => string;
    noHours: string;
    jalAbc: string;
    rakuten: string;
    smart: string;
    machine: (t: string) => string;
    h24: string;
    unmanned: string;
    kixT1: string;
  };
  get: {
    simMachineAnyfone: string;
    depWifi: string;
    wifi: string;
    t2Bag: string;
    t3: string;
    hSim: string;
    hT2Dep: string;
    hT3Arr: string;
    kixT1: string;
    kixT2: string;
  };
  checked: string;
  sources: string;
  note: string;
  /* 7-day table */
  sHead: string[];
  sBottom: (simbye: string, airport: string) => string;
  sRows: {
    airport: { what: string; price: string; when: string; doo: string };
    pickup: { what: string; price: string; when: string; doo: string };
    simbye: { what: string; price: (p: string, d: string | null) => string; when: string; doo: string };
    jw: { what: string; price: (p: string) => string; when: string; doo: string };
  };
  sNote: (rate: number) => string;
  cta: { simbye: string; jw: string; sakura: string; lead: string; klook: string; klookPickup: string };
  jwLine: (price: string, code: string, pct: number) => string;
  jwLink: string;
  aff: string;
};

const EN: Copy = {
  head: ["Airport", "Terminal", "Where", "Counters and machines", "Hours", "What you can get"],
  bottomLabel: "Bottom line",
  bottom: `Narita lists ${NARITA_PLACES} places (T1 ${NARITA_T1}, T2 ${NARITA_T2}, T3 ${NARITA_T3}), all before departure passport control; most counters are open 07:00–21:00 and its ${NARITA_MACHINES} GPA SIM machines list no hours. Haneda lists ${HANEDA_PLACES}: SIM machines 05:00–24:00 in T1 and T2 and a 24-hour eSIM machine in T3.`,
  narita: "Narita (NRT)",
  haneda: "Haneda (HND)",
  kansai: "Kansai (KIX)",
  where: {
    nT1Arr: "1F arrivals lobby (Central Building, North and South Wings)",
    nT1Dep: "4F departures lobby",
    nT2B1: "B1F (railway station floor)",
    nT2Arr: "1F arrivals lobby",
    nT2Bag: "2F baggage claim, before customs",
    nT2Dep: "3F departures lobby",
    nT3Arr: "1F arrivals lobby",
    hT1B1: "B1F Marketplace (North)",
    hT1Dep: "2F departures lobby (North)",
    hT2B1: "B1F Terminal Lobby (North)",
    hT2Arr: "2F international arrivals lobby",
    hT2Dep: "3F international departures lobby",
    hT3Arr: "2F arrivals lobby",
    hT3Dep: "3F departures lobby",
    kT1: "1F arrivals floor",
    kT2: "1F",
  },
  w: {
    gpa: (n) => (n > 1 ? `GPA SIM machine ×${n}` : "GPA SIM machine"),
    anyfoneMachine: "AnyFone JAPAN SIM machine",
    anyfoneCounter: "AnyFone JAPAN counter",
    rakuten: "Rakuten Mobile shop",
    esimGate: "eSIM GATE eSIM vending machine",
    kixMachines: "5 SIM machines (GLOBAL WiFi North, Central, South and pickup lockers; JTB)",
    kixT2Machine: "GLOBAL WiFi SIM machine",
    places: (n) => `${n} place${n > 1 ? "s" : ""}`,
  },
  h: {
    counters: (t) => `Counters ${t}`,
    noHours: "GPA machines: no hours listed",
    jalAbc: "JAL ABC 06:30 to 1 hour after the last international arrival",
    rakuten: "Rakuten Mobile 08:00–20:00",
    smart: "smart pickup 06:00–20:30",
    machine: (t) => `Machine ${t}`,
    h24: "24 hours",
    unmanned: "24-hour unmanned WiFi rental in front of Mobile Center",
    kixT1: "Counters 06:00–23:00 (GLOBAL WiFi North 06:30–23:00); GLOBAL WiFi North and JTB machines 24 hours",
  },
  get: {
    simMachineAnyfone: "SIM (machines, AnyFone JAPAN) · eSIM (AnyFone JAPAN) · WiFi rental · pre-ordered Sakura Mobile / Japan Wireless pickup (JAL ABC)",
    depWifi: "WiFi rental; Rakuten Mobile plans at its shop",
    wifi: "WiFi rental",
    t2Bag: "SIM, while you wait for your bags",
    t3: "SIM (machine) · WiFi rental",
    hSim: "SIM",
    hT2Dep: "WiFi rental · pre-ordered Sakura Mobile pickup",
    hT3Arr: "SIM (AnyFone JAPAN) · eSIM (eSIM GATE machine, AnyFone JAPAN) · WiFi rental",
    kixT1: "SIM · WiFi rental · Sakura Mobile counter",
    kixT2: "SIM · WiFi rental",
  },
  checked: "Last checked",
  sources: "Sources",
  note: "Not every counter sells a SIM as well as renting routers, so check before you queue. None of the airports prints a price.",
  sHead: ["", "7-day price", "When you can get it", "What you do on arrival"],
  sBottom: (simbye, airport) =>
    `An eSIM installed before you fly is cheaper for 7 days (Simbye unlimited ${simbye} against ${airport} for an unlimited airport SIM) and needs no counter hours`,
  sRows: {
    airport: {
      what: "Buy at Haneda or Narita: AnyFone JAPAN physical SIM, unlimited (slows after 50 GB)",
      price: yen(ANYFONE_7DAY_YEN),
      when: "Haneda T1/T2 machines 05:00–24:00, T3 counter 06:00–23:00; Narita counters 07:00–21:00",
      doo: "Find the counter or machine, pay, swap the SIM",
    },
    pickup: {
      what: "Pre-order, collect at the airport: Sakura Mobile Travel SIM",
      price: `From ${yen(SAKURA_SIM_FROM_YEN)}`,
      when: "Pickup counter hours (Haneda T2 07:00–22:00; Narita JAL ABC 06:30 to 1 hour after the last international arrival)",
      doo: "Show your passport, collect, swap the SIM",
    },
    simbye: {
      what: "eSIM before you fly: Simbye Unlimited",
      price: (p, d) => (d ? `${p} (${d} with code ${SIMBYE_DISCOUNT_CODE}, ${SIMBYE_DISCOUNT_PERCENT}% off)` : p),
      when: "Any time, from home",
      doo: "Switch off flight mode; the line is live",
    },
    jw: {
      what: "eSIM before you fly: Japan Wireless 5G Unlimited (KDDI)",
      price: (p) => p,
      when: "Any time, from home",
      doo: "Switch off flight mode; the line is live",
    },
  },
  sNote: (rate) =>
    `Yen for US-dollar plans at the ECB rate the site's price check uses (1 USD = ${rate} JPY). Simbye price from its Japan eSIM page; Japan Wireless price checked 2026-12-10.`,
  cta: {
    lead: "Book the 7 days before you fly, or pre-order a SIM to collect at the airport:",
    simbye: "Get Simbye eSIM (code applied) →",
    jw: "Japan Wireless eSIM →",
    sakura: "Sakura Mobile airport pickup SIM →",
    klook: klookEsim.ctaLabel,
    klookPickup: klookAirportPickupSim.ctaLabel,
  },
  jwLine: (price, code, pct) =>
    `Need a router for a group or a phone that takes neither? Japan Wireless pocket WiFi, 7 days ${price} with airport pickup (tax and the ¥500 delivery fee included); code ${code} takes ${pct}% off.`,
  jwLink: "Check Japan Wireless pocket WiFi →",
  aff: "(affiliate links)",
};

const KO: Copy = {
  head: ["공항", "터미널", "위치", "카운터·자판기", "운영 시간", "살 수 있는 것"],
  bottomLabel: "결론",
  bottom: `나리타는 ${NARITA_PLACES}곳(T1 ${NARITA_T1}, T2 ${NARITA_T2}, T3 ${NARITA_T3})을 게재하며 모두 출국 심사 전 구역에 있습니다. 카운터는 대부분 07:00–21:00이고 GPA 유심 자판기 ${NARITA_MACHINES}대는 운영 시간이 적혀 있지 않습니다. 하네다는 ${HANEDA_PLACES}곳으로, T1·T2 유심 자판기는 05:00–24:00, T3에는 24시간 eSIM 자판기가 있습니다.`,
  narita: "나리타(NRT)",
  haneda: "하네다(HND)",
  kansai: "간사이(KIX)",
  where: {
    nT1Arr: "1F 도착 로비(중앙 빌딩, 북·남 윙)",
    nT1Dep: "4F 출발 로비",
    nT2B1: "B1F(철도역 층)",
    nT2Arr: "1F 도착 로비",
    nT2Bag: "2F 수하물 수취 구역(세관 전)",
    nT2Dep: "3F 출발 로비",
    nT3Arr: "1F 도착 로비",
    hT1B1: "B1F 마켓플레이스(북)",
    hT1Dep: "2F 출발 로비(북)",
    hT2B1: "B1F 터미널 로비(북)",
    hT2Arr: "2F 국제선 도착 로비",
    hT2Dep: "3F 국제선 출발 로비",
    hT3Arr: "2F 도착 로비",
    hT3Dep: "3F 출발 로비",
    kT1: "1F 도착층",
    kT2: "1F",
  },
  w: {
    gpa: (n) => (n > 1 ? `GPA 유심 자판기 ×${n}` : "GPA 유심 자판기"),
    anyfoneMachine: "AnyFone JAPAN 유심 자판기",
    anyfoneCounter: "AnyFone JAPAN 카운터",
    rakuten: "라쿠텐 모바일 매장",
    esimGate: "eSIM GATE eSIM 자판기",
    kixMachines: "유심 자판기 5대(GLOBAL WiFi 북·중앙·남·픽업 로커, JTB)",
    kixT2Machine: "GLOBAL WiFi 유심 자판기",
    places: (n) => `${n}곳`,
  },
  h: {
    counters: (t) => `카운터 ${t}`,
    noHours: "GPA 자판기: 시간 표기 없음",
    jalAbc: "JAL ABC 06:30~마지막 국제선 도착 1시간 후",
    rakuten: "라쿠텐 모바일 08:00–20:00",
    smart: "스마트 픽업 06:00–20:30",
    machine: (t) => `자판기 ${t}`,
    h24: "24시간",
    unmanned: "Mobile Center 앞 24시간 무인 와이파이 대여",
    kixT1: "카운터 06:00–23:00(GLOBAL WiFi 북 06:30–23:00), GLOBAL WiFi 북·JTB 자판기 24시간",
  },
  get: {
    simMachineAnyfone: "유심(자판기, AnyFone JAPAN) · eSIM(AnyFone JAPAN) · 와이파이 대여 · 사전 예약한 Sakura Mobile / Japan Wireless 수령(JAL ABC)",
    depWifi: "와이파이 대여, 라쿠텐 모바일 매장 요금제",
    wifi: "와이파이 대여",
    t2Bag: "유심(짐을 기다리는 동안 구매 가능)",
    t3: "유심(자판기) · 와이파이 대여",
    hSim: "유심",
    hT2Dep: "와이파이 대여 · 사전 예약한 Sakura Mobile 수령",
    hT3Arr: "유심(AnyFone JAPAN) · eSIM(eSIM GATE 자판기, AnyFone JAPAN) · 와이파이 대여",
    kixT1: "유심 · 와이파이 대여 · Sakura Mobile 카운터",
    kixT2: "유심 · 와이파이 대여",
  },
  checked: "최종 확인",
  sources: "출처",
  note: "모든 카운터가 라우터 대여와 함께 유심을 파는 것은 아니니 줄 서기 전에 확인하세요. 어느 공항도 가격은 게재하지 않습니다.",
  sHead: ["", "7일 가격", "구할 수 있는 시간", "도착 후 할 일"],
  sBottom: (simbye, airport) =>
    `출국 전에 설치한 eSIM이 7일 기준 더 저렴하고(Simbye 무제한 ${simbye}, 공항 무제한 유심 ${airport}) 카운터 운영 시간과도 상관없습니다`,
  sRows: {
    airport: {
      what: "하네다·나리타에서 구매: AnyFone JAPAN 실물 유심, 무제한(50GB 후 감속)",
      price: yen(ANYFONE_7DAY_YEN),
      when: "하네다 T1/T2 자판기 05:00–24:00, T3 카운터 06:00–23:00, 나리타 카운터 07:00–21:00",
      doo: "카운터나 자판기를 찾아 결제하고 유심 교체",
    },
    pickup: {
      what: "사전 예약 후 공항 수령: Sakura Mobile Travel SIM",
      price: `${yen(SAKURA_SIM_FROM_YEN)}부터`,
      when: "수령 카운터 운영 시간(하네다 T2 07:00–22:00, 나리타 JAL ABC 06:30~마지막 국제선 도착 1시간 후)",
      doo: "여권 제시 후 수령, 유심 교체",
    },
    simbye: {
      what: "출국 전 eSIM: Simbye 무제한",
      price: (p, d) => (d ? `${p}(코드 ${SIMBYE_DISCOUNT_CODE} 적용 시 ${d}, ${SIMBYE_DISCOUNT_PERCENT}% 할인)` : p),
      when: "언제든지, 집에서",
      doo: "비행기 모드 해제하면 바로 연결",
    },
    jw: {
      what: "출국 전 eSIM: Japan Wireless 5G 무제한(KDDI)",
      price: (p) => p,
      when: "언제든지, 집에서",
      doo: "비행기 모드 해제하면 바로 연결",
    },
  },
  sNote: (rate) =>
    `달러 요금의 엔화 환산은 이 사이트 가격 조사와 같은 ECB 환율(1달러 = ${rate}엔). Simbye 가격은 공식 일본 eSIM 페이지, Japan Wireless 가격은 2026-12-10 확인.`,
  cta: {
    lead: "출국 전에 7일분을 예약하거나, 공항에서 받을 유심을 미리 주문하세요:",
    simbye: "Simbye eSIM 받기(코드 적용) →",
    jw: "Japan Wireless eSIM →",
    sakura: "Sakura Mobile 공항 수령 유심 →",
    klook: "클룩 일본 eSIM 가격 보기 →",
    klookPickup: "실물 SIM, 공항에서 수령(클룩) →",
  },
  jwLine: (price, code, pct) =>
    `여러 명이 쓸 라우터가 필요하거나 휴대폰이 둘 다 안 된다면? Japan Wireless 포켓와이파이 7일 ${price}(공항 수령, 세금·배송료 ¥500 포함), 코드 ${code}로 ${pct}% 할인.`,
  jwLink: "Japan Wireless 포켓와이파이 보기 →",
  aff: "(제휴 링크)",
};

const ZH_TW: Copy = {
  head: ["機場", "航廈", "位置", "櫃台與販賣機", "營業時間", "可買到"],
  bottomLabel: "結論",
  bottom: `成田機場列出 ${NARITA_PLACES} 處（T1 ${NARITA_T1}、T2 ${NARITA_T2}、T3 ${NARITA_T3}），全部在出境審查前區域；櫃台多為 07:00–21:00，${NARITA_MACHINES} 台 GPA SIM 卡販賣機未標示時間。羽田列出 ${HANEDA_PLACES} 處：T1、T2 SIM 卡販賣機 05:00–24:00，T3 有 24 小時 eSIM 販賣機。`,
  narita: "成田（NRT）",
  haneda: "羽田（HND）",
  kansai: "關西（KIX）",
  where: {
    nT1Arr: "1F 入境大廳（中央大樓、北翼、南翼）",
    nT1Dep: "4F 出境大廳",
    nT2B1: "B1F（車站樓層）",
    nT2Arr: "1F 入境大廳",
    nT2Bag: "2F 行李提領區（海關前）",
    nT2Dep: "3F 出境大廳",
    nT3Arr: "1F 入境大廳",
    hT1B1: "B1F Marketplace（北）",
    hT1Dep: "2F 出發大廳（北）",
    hT2B1: "B1F 航廈大廳（北）",
    hT2Arr: "2F 國際線入境大廳",
    hT2Dep: "3F 國際線出境大廳",
    hT3Arr: "2F 入境大廳",
    hT3Dep: "3F 出境大廳",
    kT1: "1F 入境樓層",
    kT2: "1F",
  },
  w: {
    gpa: (n) => (n > 1 ? `GPA SIM 卡販賣機 ×${n}` : "GPA SIM 卡販賣機"),
    anyfoneMachine: "AnyFone JAPAN SIM 卡販賣機",
    anyfoneCounter: "AnyFone JAPAN 櫃台",
    rakuten: "樂天行動門市",
    esimGate: "eSIM GATE eSIM 販賣機",
    kixMachines: "SIM 卡販賣機 5 台（GLOBAL WiFi 北、中央、南、取件置物櫃；JTB）",
    kixT2Machine: "GLOBAL WiFi SIM 卡販賣機",
    places: (n) => `${n} 處`,
  },
  h: {
    counters: (t) => `櫃台 ${t}`,
    noHours: "GPA 販賣機：未標示時間",
    jalAbc: "JAL ABC 06:30 至最後一班國際線抵達後 1 小時",
    rakuten: "樂天行動 08:00–20:00",
    smart: "smart pickup 06:00–20:30",
    machine: (t) => `販賣機 ${t}`,
    h24: "24 小時",
    unmanned: "Mobile Center 前有 24 小時無人 WiFi 租借",
    kixT1: "櫃台 06:00–23:00（GLOBAL WiFi 北 06:30–23:00）；GLOBAL WiFi 北與 JTB 販賣機 24 小時",
  },
  get: {
    simMachineAnyfone: "SIM 卡（販賣機、AnyFone JAPAN）· eSIM（AnyFone JAPAN）· WiFi 租借 · 預訂的 Sakura Mobile / Japan Wireless 取件（JAL ABC）",
    depWifi: "WiFi 租借；樂天行動門市方案",
    wifi: "WiFi 租借",
    t2Bag: "SIM 卡（等行李時就能買）",
    t3: "SIM 卡（販賣機）· WiFi 租借",
    hSim: "SIM 卡",
    hT2Dep: "WiFi 租借 · 預訂的 Sakura Mobile 取件",
    hT3Arr: "SIM 卡（AnyFone JAPAN）· eSIM（eSIM GATE 販賣機、AnyFone JAPAN）· WiFi 租借",
    kixT1: "SIM 卡 · WiFi 租借 · Sakura Mobile 櫃台",
    kixT2: "SIM 卡 · WiFi 租借",
  },
  checked: "最後確認",
  sources: "資料來源",
  note: "並非每個櫃台都同時出租分享器和販售 SIM 卡，排隊前請先確認。各機場都沒有刊登價格。",
  sHead: ["", "7 天價格", "何時可買", "抵達後要做的事"],
  sBottom: (simbye, airport) =>
    `出發前安裝 eSIM，7 天更便宜（Simbye 吃到飽 ${simbye}，機場吃到飽 SIM 卡 ${airport}），也不受櫃台營業時間限制`,
  sRows: {
    airport: {
      what: "在羽田或成田購買：AnyFone JAPAN 實體 SIM 卡，吃到飽（50GB 後降速）",
      price: yen(ANYFONE_7DAY_YEN),
      when: "羽田 T1/T2 販賣機 05:00–24:00、T3 櫃台 06:00–23:00；成田櫃台 07:00–21:00",
      doo: "找到櫃台或販賣機、付款、換 SIM 卡",
    },
    pickup: {
      what: "預訂後機場取件：Sakura Mobile Travel SIM",
      price: `${yen(SAKURA_SIM_FROM_YEN)} 起`,
      when: "取件櫃台營業時間（羽田 T2 07:00–22:00；成田 JAL ABC 06:30 至最後一班國際線抵達後 1 小時）",
      doo: "出示護照取件、換 SIM 卡",
    },
    simbye: {
      what: "出發前 eSIM：Simbye 吃到飽",
      price: (p, d) => (d ? `${p}（使用優惠碼 ${SIMBYE_DISCOUNT_CODE} 為 ${d}，${SIMBYE_DISCOUNT_PERCENT}% 折扣）` : p),
      when: "隨時，在家即可",
      doo: "關閉飛航模式即可上網",
    },
    jw: {
      what: "出發前 eSIM：Japan Wireless 5G 吃到飽（KDDI）",
      price: (p) => p,
      when: "隨時，在家即可",
      doo: "關閉飛航模式即可上網",
    },
  },
  sNote: (rate) =>
    `美元方案的日圓換算採用本站價格調查的 ECB 匯率（1 美元 = ${rate} 日圓）。Simbye 價格取自其日本 eSIM 頁面，Japan Wireless 價格確認於 2026-12-10。`,
  cta: {
    lead: "出發前先訂好 7 天，或預訂到機場取件的 SIM 卡：",
    simbye: "購買 Simbye eSIM（已套用優惠碼）→",
    jw: "Japan Wireless eSIM →",
    sakura: "Sakura Mobile 機場取件 SIM 卡 →",
    klook: "查看 Klook 日本 eSIM 價格 →",
    klookPickup: "實體 SIM 卡，機場領取（Klook）→",
  },
  jwLine: (price, code, pct) =>
    `多人共用需要分享器，或手機兩種都不支援？Japan Wireless 分享器 7 天 ${price}（機場取件，含稅與 ¥500 配送費），優惠碼 ${code} 享 ${pct}% 折扣。`,
  jwLink: "查看 Japan Wireless 分享器 →",
  aff: "（聯盟連結）",
};

const ZH_CN: Copy = {
  head: ["机场", "航站楼", "位置", "柜台与售卖机", "营业时间", "可买到"],
  bottomLabel: "结论",
  bottom: `成田机场列出 ${NARITA_PLACES} 处（T1 ${NARITA_T1}、T2 ${NARITA_T2}、T3 ${NARITA_T3}），全部位于出境审查前区域；柜台多为 07:00–21:00，${NARITA_MACHINES} 台 GPA SIM 卡售卖机未标注时间。羽田列出 ${HANEDA_PLACES} 处：T1、T2 SIM 卡售卖机 05:00–24:00，T3 有 24 小时 eSIM 售卖机。`,
  narita: "成田（NRT）",
  haneda: "羽田（HND）",
  kansai: "关西（KIX）",
  where: {
    nT1Arr: "1F 到达大厅（中央大楼、北翼、南翼）",
    nT1Dep: "4F 出发大厅",
    nT2B1: "B1F（车站楼层）",
    nT2Arr: "1F 到达大厅",
    nT2Bag: "2F 行李提取区（海关前）",
    nT2Dep: "3F 出发大厅",
    nT3Arr: "1F 到达大厅",
    hT1B1: "B1F Marketplace（北）",
    hT1Dep: "2F 出发大厅（北）",
    hT2B1: "B1F 航站楼大厅（北）",
    hT2Arr: "2F 国际线到达大厅",
    hT2Dep: "3F 国际线出发大厅",
    hT3Arr: "2F 到达大厅",
    hT3Dep: "3F 出发大厅",
    kT1: "1F 到达楼层",
    kT2: "1F",
  },
  w: {
    gpa: (n) => (n > 1 ? `GPA SIM 卡售卖机 ×${n}` : "GPA SIM 卡售卖机"),
    anyfoneMachine: "AnyFone JAPAN SIM 卡售卖机",
    anyfoneCounter: "AnyFone JAPAN 柜台",
    rakuten: "乐天移动门店",
    esimGate: "eSIM GATE eSIM 售卖机",
    kixMachines: "SIM 卡售卖机 5 台（GLOBAL WiFi 北、中央、南、取件储物柜；JTB）",
    kixT2Machine: "GLOBAL WiFi SIM 卡售卖机",
    places: (n) => `${n} 处`,
  },
  h: {
    counters: (t) => `柜台 ${t}`,
    noHours: "GPA 售卖机：未标注时间",
    jalAbc: "JAL ABC 06:30 至最后一班国际航班到达后 1 小时",
    rakuten: "乐天移动 08:00–20:00",
    smart: "smart pickup 06:00–20:30",
    machine: (t) => `售卖机 ${t}`,
    h24: "24 小时",
    unmanned: "Mobile Center 门前有 24 小时无人 WiFi 租赁",
    kixT1: "柜台 06:00–23:00（GLOBAL WiFi 北 06:30–23:00）；GLOBAL WiFi 北与 JTB 售卖机 24 小时",
  },
  get: {
    simMachineAnyfone: "SIM 卡（售卖机、AnyFone JAPAN）· eSIM（AnyFone JAPAN）· WiFi 租赁 · 预订的 Sakura Mobile / Japan Wireless 取件（JAL ABC）",
    depWifi: "WiFi 租赁；乐天移动门店套餐",
    wifi: "WiFi 租赁",
    t2Bag: "SIM 卡（等行李时就能买）",
    t3: "SIM 卡（售卖机）· WiFi 租赁",
    hSim: "SIM 卡",
    hT2Dep: "WiFi 租赁 · 预订的 Sakura Mobile 取件",
    hT3Arr: "SIM 卡（AnyFone JAPAN）· eSIM（eSIM GATE 售卖机、AnyFone JAPAN）· WiFi 租赁",
    kixT1: "SIM 卡 · WiFi 租赁 · Sakura Mobile 柜台",
    kixT2: "SIM 卡 · WiFi 租赁",
  },
  checked: "最后确认",
  sources: "来源",
  note: "并非每个柜台都既出租随身 WiFi 又卖 SIM 卡，排队前请先确认。各机场都没有公布价格。",
  sHead: ["", "7 天价格", "何时能买到", "到达后要做的事"],
  sBottom: (simbye, airport) =>
    `出发前安装 eSIM，7 天更便宜（Simbye 不限量 ${simbye}，机场不限量 SIM 卡 ${airport}），也不受柜台营业时间限制`,
  sRows: {
    airport: {
      what: "在羽田或成田购买：AnyFone JAPAN 实体 SIM 卡，不限量（50GB 后降速）",
      price: yen(ANYFONE_7DAY_YEN),
      when: "羽田 T1/T2 售卖机 05:00–24:00、T3 柜台 06:00–23:00；成田柜台 07:00–21:00",
      doo: "找到柜台或售卖机、付款、换 SIM 卡",
    },
    pickup: {
      what: "预订后机场取件：Sakura Mobile Travel SIM",
      price: `${yen(SAKURA_SIM_FROM_YEN)} 起`,
      when: "取件柜台营业时间（羽田 T2 07:00–22:00；成田 JAL ABC 06:30 至最后一班国际航班到达后 1 小时）",
      doo: "出示护照取件、换 SIM 卡",
    },
    simbye: {
      what: "出发前 eSIM：Simbye 不限量",
      price: (p, d) => (d ? `${p}（使用优惠码 ${SIMBYE_DISCOUNT_CODE} 为 ${d}，${SIMBYE_DISCOUNT_PERCENT}% 折扣）` : p),
      when: "随时，在家即可",
      doo: "关闭飞行模式即可上网",
    },
    jw: {
      what: "出发前 eSIM：Japan Wireless 5G 不限量（KDDI）",
      price: (p) => p,
      when: "随时，在家即可",
      doo: "关闭飞行模式即可上网",
    },
  },
  sNote: (rate) =>
    `美元套餐的日元换算采用本站价格调查的 ECB 汇率（1 美元 = ${rate} 日元）。Simbye 价格取自其日本 eSIM 页面，Japan Wireless 价格确认于 2026-12-10。`,
  cta: {
    lead: "出发前先订好 7 天，或预订到机场取件的 SIM 卡：",
    simbye: "购买 Simbye eSIM（已使用优惠码）→",
    jw: "Japan Wireless eSIM →",
    sakura: "Sakura Mobile 机场取件 SIM 卡 →",
    klook: "查看 Klook 日本 eSIM 价格 →",
    klookPickup: "实体 SIM 卡，机场领取（Klook）→",
  },
  jwLine: (price, code, pct) =>
    `多人共用需要随身 WiFi，或手机两种都不支持？Japan Wireless 随身 WiFi 7 天 ${price}（机场取件，含税与 ¥500 配送费），优惠码 ${code} 立减 ${pct}%。`,
  jwLink: "查看 Japan Wireless 随身 WiFi →",
  aff: "（联盟链接）",
};

const TH: Copy = {
  head: ["สนามบิน", "อาคาร", "ตำแหน่ง", "เคาน์เตอร์และตู้", "เวลาเปิด", "ซื้ออะไรได้"],
  bottomLabel: "สรุป",
  bottom: `สนามบินนาริตะระบุ ${NARITA_PLACES} จุด (T1 ${NARITA_T1}, T2 ${NARITA_T2}, T3 ${NARITA_T3}) ทั้งหมดอยู่ก่อนด่านตรวจหนังสือเดินทางขาออก เคาน์เตอร์ส่วนใหญ่เปิด 07:00–21:00 และตู้ขายซิม GPA ${NARITA_MACHINES} ตู้ไม่ระบุเวลา ส่วนฮาเนดะระบุ ${HANEDA_PLACES} จุด: ตู้ขายซิมใน T1 และ T2 เปิด 05:00–24:00 และมีตู้ขาย eSIM 24 ชั่วโมงใน T3`,
  narita: "นาริตะ (NRT)",
  haneda: "ฮาเนดะ (HND)",
  kansai: "คันไซ (KIX)",
  where: {
    nT1Arr: "ชั้น 1 โถงขาเข้า (Central Building, ปีกเหนือและใต้)",
    nT1Dep: "ชั้น 4 โถงขาออก",
    nT2B1: "ชั้น B1 (ชั้นสถานีรถไฟ)",
    nT2Arr: "ชั้น 1 โถงขาเข้า",
    nT2Bag: "ชั้น 2 จุดรับกระเป๋า ก่อนศุลกากร",
    nT2Dep: "ชั้น 3 โถงขาออก",
    nT3Arr: "ชั้น 1 โถงขาเข้า",
    hT1B1: "ชั้น B1 Marketplace (เหนือ)",
    hT1Dep: "ชั้น 2 โถงขาออก (เหนือ)",
    hT2B1: "ชั้น B1 Terminal Lobby (เหนือ)",
    hT2Arr: "ชั้น 2 โถงขาเข้าระหว่างประเทศ",
    hT2Dep: "ชั้น 3 โถงขาออกระหว่างประเทศ",
    hT3Arr: "ชั้น 2 โถงขาเข้า",
    hT3Dep: "ชั้น 3 โถงขาออก",
    kT1: "ชั้น 1 ขาเข้า",
    kT2: "ชั้น 1",
  },
  w: {
    gpa: (n) => (n > 1 ? `ตู้ขายซิม GPA ×${n}` : "ตู้ขายซิม GPA"),
    anyfoneMachine: "ตู้ขายซิม AnyFone JAPAN",
    anyfoneCounter: "เคาน์เตอร์ AnyFone JAPAN",
    rakuten: "ร้าน Rakuten Mobile",
    esimGate: "ตู้ขาย eSIM ของ eSIM GATE",
    kixMachines: "ตู้ขายซิม 5 ตู้ (GLOBAL WiFi เหนือ กลาง ใต้ และล็อกเกอร์รับของ; JTB)",
    kixT2Machine: "ตู้ขายซิม GLOBAL WiFi",
    places: (n) => `${n} จุด`,
  },
  h: {
    counters: (t) => `เคาน์เตอร์ ${t}`,
    noHours: "ตู้ GPA: ไม่ระบุเวลา",
    jalAbc: "JAL ABC 06:30 ถึง 1 ชั่วโมงหลังเที่ยวบินระหว่างประเทศเที่ยวสุดท้ายลงจอด",
    rakuten: "Rakuten Mobile 08:00–20:00",
    smart: "smart pickup 06:00–20:30",
    machine: (t) => `ตู้ ${t}`,
    h24: "24 ชั่วโมง",
    unmanned: "จุดเช่า WiFi ไร้พนักงาน 24 ชั่วโมงหน้า Mobile Center",
    kixT1: "เคาน์เตอร์ 06:00–23:00 (GLOBAL WiFi เหนือ 06:30–23:00); ตู้ GLOBAL WiFi เหนือและ JTB 24 ชั่วโมง",
  },
  get: {
    simMachineAnyfone: "ซิม (ตู้, AnyFone JAPAN) · eSIM (AnyFone JAPAN) · เช่า WiFi · รับซิม/WiFi ที่จองไว้ของ Sakura Mobile / Japan Wireless (JAL ABC)",
    depWifi: "เช่า WiFi; แพ็กเกจ Rakuten Mobile ที่ร้าน",
    wifi: "เช่า WiFi",
    t2Bag: "ซิม (ซื้อได้ระหว่างรอกระเป๋า)",
    t3: "ซิม (ตู้) · เช่า WiFi",
    hSim: "ซิม",
    hT2Dep: "เช่า WiFi · รับซิม Sakura Mobile ที่จองไว้",
    hT3Arr: "ซิม (AnyFone JAPAN) · eSIM (ตู้ eSIM GATE, AnyFone JAPAN) · เช่า WiFi",
    kixT1: "ซิม · เช่า WiFi · เคาน์เตอร์ Sakura Mobile",
    kixT2: "ซิม · เช่า WiFi",
  },
  checked: "ตรวจสอบล่าสุด",
  sources: "แหล่งข้อมูล",
  note: "ไม่ใช่ทุกเคาน์เตอร์ที่ขายซิมนอกจากให้เช่าเราเตอร์ ควรถามก่อนต่อคิว สนามบินทุกแห่งไม่ได้ระบุราคา",
  sHead: ["", "ราคา 7 วัน", "ซื้อได้เมื่อไร", "ต้องทำอะไรเมื่อถึง"],
  sBottom: (simbye, airport) =>
    `eSIM ที่ติดตั้งก่อนบินถูกกว่าสำหรับ 7 วัน (Simbye ไม่จำกัด ${simbye} เทียบกับซิมไม่จำกัดที่สนามบิน ${airport}) และไม่ต้องรอเวลาเปิดเคาน์เตอร์`,
  sRows: {
    airport: {
      what: "ซื้อที่ฮาเนดะหรือนาริตะ: ซิมการ์ด AnyFone JAPAN ไม่จำกัด (ลดความเร็วหลัง 50GB)",
      price: yen(ANYFONE_7DAY_YEN),
      when: "ตู้ฮาเนดะ T1/T2 05:00–24:00, เคาน์เตอร์ T3 06:00–23:00; เคาน์เตอร์นาริตะ 07:00–21:00",
      doo: "หาเคาน์เตอร์หรือตู้ จ่ายเงิน แล้วเปลี่ยนซิม",
    },
    pickup: {
      what: "จองล่วงหน้า รับที่สนามบิน: Sakura Mobile Travel SIM",
      price: `เริ่มต้น ${yen(SAKURA_SIM_FROM_YEN)}`,
      when: "เวลาเปิดเคาน์เตอร์รับ (ฮาเนดะ T2 07:00–22:00; นาริตะ JAL ABC 06:30 ถึง 1 ชั่วโมงหลังเที่ยวบินระหว่างประเทศเที่ยวสุดท้าย)",
      doo: "แสดงหนังสือเดินทาง รับซิม แล้วเปลี่ยนซิม",
    },
    simbye: {
      what: "eSIM ก่อนบิน: Simbye ไม่จำกัด",
      price: (p, d) => (d ? `${p} (${d} เมื่อใช้โค้ด ${SIMBYE_DISCOUNT_CODE} ลด ${SIMBYE_DISCOUNT_PERCENT}%)` : p),
      when: "เมื่อไรก็ได้ จากที่บ้าน",
      doo: "ปิดโหมดเครื่องบินแล้วใช้ได้ทันที",
    },
    jw: {
      what: "eSIM ก่อนบิน: Japan Wireless 5G ไม่จำกัด (KDDI)",
      price: (p) => p,
      when: "เมื่อไรก็ได้ จากที่บ้าน",
      doo: "ปิดโหมดเครื่องบินแล้วใช้ได้ทันที",
    },
  },
  sNote: (rate) =>
    `ราคาเยนของแพ็กเกจดอลลาร์คิดด้วยอัตรา ECB ที่ใช้ในการตรวจราคาของเว็บไซต์นี้ (1 USD = ${rate} JPY) ราคา Simbye จากหน้า eSIM ญี่ปุ่นของ Simbye ราคา Japan Wireless ตรวจสอบเมื่อ 2026-12-10`,
  cta: {
    lead: "จอง 7 วันไว้ก่อนบิน หรือสั่งซิมล่วงหน้าเพื่อรับที่สนามบิน:",
    simbye: "ซื้อ Simbye eSIM (ใส่โค้ดให้แล้ว) →",
    jw: "Japan Wireless eSIM →",
    sakura: "ซิม Sakura Mobile รับที่สนามบิน →",
    klook: "ดูราคา eSIM ญี่ปุ่นบน Klook →",
    klookPickup: "ซิมการ์ด รับที่สนามบิน (Klook) →",
  },
  jwLine: (price, code, pct) =>
    `ต้องการเราเตอร์สำหรับกลุ่ม หรือมือถือใช้ไม่ได้ทั้งสองแบบ? Pocket WiFi ของ Japan Wireless 7 วัน ${price} รับที่สนามบิน (รวมภาษีและค่าส่ง ¥500) โค้ด ${code} ลด ${pct}%`,
  jwLink: "ดู Pocket WiFi ของ Japan Wireless →",
  aff: "(ลิงก์พันธมิตร)",
};

const COPY: Record<Locale, Copy> = { en: EN, ko: KO, "zh-tw": ZH_TW, "zh-cn": ZH_CN, th: TH };

type Row = { airport: string; terminal: string; where: string; places: string; hours: string; get: string };

function rows(t: Copy): Row[] {
  const W = t.where;
  return [
    {
      airport: t.narita,
      terminal: "T1",
      where: W.nT1Arr,
      places: `${t.w.gpa(2)}; AnyFone JAPAN, SoftBank Global Rental, J WiFi & Mobile, XCom Global, Telecomsquare; JAL ABC ×2 (${t.w.places(9)})`,
      hours: `${t.h.counters("07:00–21:00")}; ${t.h.jalAbc}; ${t.h.noHours}`,
      get: t.get.simMachineAnyfone,
    },
    {
      airport: t.narita,
      terminal: "T1",
      where: W.nT1Dep,
      places: `XCom Global, J WiFi & Mobile ×2, JAL ABC ×2, Telecomsquare; ${t.w.rakuten} (${t.w.places(7)})`,
      hours: `${t.h.counters("07:00–21:00")}; ${t.h.rakuten}`,
      get: t.get.depWifi,
    },
    {
      airport: t.narita,
      terminal: "T2",
      where: W.nT2B1,
      places: `XCom Global, Telecomsquare (${t.w.places(2)})`,
      hours: t.h.counters("07:00–21:00"),
      get: t.get.wifi,
    },
    {
      airport: t.narita,
      terminal: "T2",
      where: W.nT2Arr,
      places: `${t.w.gpa(2)}; AnyFone JAPAN, J WiFi & Mobile, SoftBank Global Rental, JAL ABC (${t.w.places(6)})`,
      hours: `${t.h.counters("07:00–21:00")}; ${t.h.jalAbc}; ${t.h.noHours}`,
      get: t.get.simMachineAnyfone,
    },
    {
      airport: t.narita,
      terminal: "T2",
      where: W.nT2Bag,
      places: `${t.w.gpa(4)} (${t.w.places(4)})`,
      hours: t.h.noHours,
      get: t.get.t2Bag,
    },
    {
      airport: t.narita,
      terminal: "T2",
      where: W.nT2Dep,
      places: `J WiFi & Mobile, Telecomsquare, JAL ABC (${t.w.places(3)})`,
      hours: t.h.counters("07:00–21:00"),
      get: t.get.wifi,
    },
    {
      airport: t.narita,
      terminal: "T3",
      where: W.nT3Arr,
      places: `${t.w.gpa(1)}; J WiFi & Mobile (${t.w.places(2)})`,
      hours: `${t.h.counters("07:00–21:00")} (${t.h.smart}); ${t.h.noHours}`,
      get: t.get.t3,
    },
    {
      airport: t.haneda,
      terminal: "T1",
      where: W.hT1B1,
      places: t.w.anyfoneMachine,
      hours: t.h.machine("05:00–24:00"),
      get: t.get.hSim,
    },
    {
      airport: t.haneda,
      terminal: "T1",
      where: W.hT1Dep,
      places: "WiFiBOX",
      hours: "05:00–24:00",
      get: t.get.wifi,
    },
    {
      airport: t.haneda,
      terminal: "T2",
      where: W.hT2B1,
      places: t.w.anyfoneMachine,
      hours: t.h.machine("05:00–24:00"),
      get: t.get.hSim,
    },
    {
      airport: t.haneda,
      terminal: "T2",
      where: W.hT2Arr,
      places: "J WiFi & Mobile / GLOBAL WiFi",
      hours: "05:45–23:00",
      get: t.get.wifi,
    },
    {
      airport: t.haneda,
      terminal: "T2",
      where: W.hT2Dep,
      places: "Mobile Center (Telecom Square)",
      hours: "07:00–22:00",
      get: t.get.hT2Dep,
    },
    {
      airport: t.haneda,
      terminal: "T3",
      where: W.hT3Arr,
      places: `${t.w.anyfoneCounter}, Mobile Center, ${t.w.esimGate} (${t.w.places(3)})`,
      hours: `AnyFone JAPAN 06:00–23:00; Mobile Center 06:30–23:00 (${t.h.unmanned}); eSIM GATE ${t.h.h24}`,
      get: t.get.hT3Arr,
    },
    {
      airport: t.haneda,
      terminal: "T3",
      where: W.hT3Dep,
      places: `Mobile Center, XCom Global (${t.w.places(2)})`,
      hours: "Mobile Center 06:30–23:00; XCom Global 06:30–22:30",
      get: t.get.wifi,
    },
    {
      airport: t.kansai,
      terminal: "T1",
      where: W.kT1,
      places: `Sakura Mobile, Telecom Square, GLOBAL WiFi ×2; ${t.w.kixMachines}`,
      hours: t.h.kixT1,
      get: t.get.kixT1,
    },
    {
      airport: t.kansai,
      terminal: "T2",
      where: W.kT2,
      places: `GLOBAL WiFi; ${t.w.kixT2Machine}`,
      hours: t.h.counters("07:00–21:30"),
      get: t.get.kixT2,
    },
  ];
}

const muted = { color: "var(--text-muted)" } as const;
const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
const cell = { fontSize: "0.85rem" } as const;

function SourceLine({ t, urls }: { t: Copy; urls: string[] }) {
  return (
    <p className={styles.bodyText} style={noteStyle}>
      {t.checked}: {AIRPORT_SIM_CHECKED}. {t.sources}:{" "}
      {urls.map((href, i) => (
        <span key={href}>
          {i > 0 && ", "}
          <a href={href} target="_blank" rel="noopener noreferrer" style={muted}>{href}</a>
        </span>
      ))}
      .
    </p>
  );
}

/** Every SIM, eSIM and WiFi place on the Narita, Haneda and Kansai lists, by terminal and floor. */
export function AirportSimTerminalTable({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale] ?? EN;
  return (
    <>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {t.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdProvider}>{t.bottomLabel}</td>
                <td style={cell} colSpan={5}>
                  <strong>{t.bottom}</strong>
                </td>
              </tr>
              {rows(t).map((r) => (
                <tr key={`${r.airport}-${r.terminal}-${r.where}`}>
                  <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{r.airport}</td>
                  <td style={{ ...cell, whiteSpace: "nowrap" }}>{r.terminal}</td>
                  <td style={{ ...cell, minWidth: "150px" }}>{r.where}</td>
                  <td style={{ ...cell, minWidth: "220px" }}>{r.places}</td>
                  <td style={{ ...cell, minWidth: "170px" }}>{r.hours}</td>
                  <td style={{ ...cell, minWidth: "190px" }}>{r.get}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SourceLine t={t} urls={AIRPORT_SIM_SOURCES} />
      <p className={styles.bodyText} style={noteStyle}>{t.note}</p>
    </>
  );
}

/** 7 days bought at the airport vs before you fly, then the buttons directly under it. */
export function AirportSim7DayTable({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale] ?? EN;
  const s = t.sRows;
  const simbyePrice = SIMBYE_7 ? `${usd(SIMBYE_7.priceUsd)} (≈${yen(SIMBYE_7.priceUsd * JPY_PER_USD)})` : "—";
  const simbyeDisc = SIMBYE_7_DISC ? `${usd(SIMBYE_7_DISC)} (≈${yen(SIMBYE_7_DISC * JPY_PER_USD)})` : null;
  const jwPriceLabel = JW_7 ? `${usd(JW_7.usd)} (${yen(JW_7.yen)})` : "—";
  const bottomSimbye = `≈${SIMBYE_7DAY_YEN_TEXT}`;
  const tableRows = [
    { what: s.airport.what, price: s.airport.price, when: s.airport.when, doo: s.airport.doo },
    { what: s.pickup.what, price: s.pickup.price, when: s.pickup.when, doo: s.pickup.doo },
    { what: s.simbye.what, price: s.simbye.price(simbyePrice, simbyeDisc), when: s.simbye.when, doo: s.simbye.doo },
    { what: s.jw.what, price: s.jw.price(jwPriceLabel), when: s.jw.when, doo: s.jw.doo },
  ];
  const klookEsimUrl = locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale);
  const klookPickupUrl = locale === "en" ? klookAirportPickupSim.url : klookFor(klookAirportPickupSim.url, locale);
  const { coupon, couponPercent } = PARTNERS.japanwireless;
  const placement = locale === "en" ? "r03-airport-sim-7day" : `r03-airport-sim-7day-${locale}`;
  return (
    <>
      <div className={styles.tableWrap}>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr>
                {t.sHead.map((h, i) => (
                  <th key={`${h}-${i}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.tdProvider}>{t.bottomLabel}</td>
                <td style={cell} colSpan={3}>
                  <strong>{t.sBottom(bottomSimbye, yen(ANYFONE_7DAY_YEN))}</strong>
                </td>
              </tr>
              {tableRows.map((r) => (
                <tr key={r.what}>
                  <td className={styles.tdProvider} style={{ minWidth: "200px" }}>{r.what}</td>
                  <td style={{ ...cell, minWidth: "150px" }}><strong>{r.price}</strong></td>
                  <td style={{ ...cell, minWidth: "190px" }}>{r.when}</td>
                  <td style={{ ...cell, minWidth: "150px" }}>{r.doo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SourceLine t={t} urls={SEVEN_SOURCES} />
      <p className={styles.bodyText} style={noteStyle}>{t.sNote(JPY_PER_USD)}</p>
      <div data-placement={placement}>
        <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
          <strong>{t.cta.lead}</strong>
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <a href={simbyeTrackedUrl(placement, PAGE_TAG)} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
            {t.cta.simbye}
          </a>
          <KlookLink href={klookEsimUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            {t.cta.klook}
          </KlookLink>
          <a href={JW_ESIM_URL} target="_blank" rel={JW_REL} className={styles.pickCta}>
            {t.cta.jw}
          </a>
          <a href={SAKURA_URL} target="_blank" rel="sponsored noopener noreferrer nofollow" className={styles.pickCta}>
            {t.cta.sakura}
          </a>
          <KlookLink href={klookPickupUrl} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            {t.cta.klookPickup}
          </KlookLink>
        </div>
        <JwCouponNote locale={locale} product="esim" />
        <p
          style={{
            border: "1px solid var(--rule)",
            borderLeft: "3px solid var(--accent)",
            padding: "0.65rem 0.9rem",
            margin: "1rem 0 1.5rem",
            fontSize: "0.86rem",
            lineHeight: 1.6,
          }}
        >
          {t.jwLine(yen(jwPrice(7)), coupon.trim() || "—", couponPercent)}{" "}
          <a href={jwPocketWifiUrl(locale)} target="_blank" rel={JW_REL} style={{ color: "var(--accent)", fontWeight: 600 }}>
            {t.jwLink}
          </a>{" "}
          <span style={muted}>{t.aff}</span>
        </p>
      </div>
    </>
  );
}
