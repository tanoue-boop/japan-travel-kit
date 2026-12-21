import Link from "next/link";
import styles from "../styles/BestEsimJapan.module.css";
import { INBOUND_REL, JBT_FEE, jbtSources, jbtUrls } from "../lib/inbound-partners";
import type { TranslatedLocale } from "../lib/i18n";

/**
 * "Where do I buy it?" table placed directly under the fare table of the route pages
 * (task jtk-20261214-R04), plus the Japan Bullet Train button used next to the main Klook CTA.
 *
 * Read by node fetch on 14 December 2026:
 *  - smart-ex.jp/en/beginner/: "No annual membership fee!", board by QR-Ticket, ticket or IC card;
 *    payment in yen. Topics 897 (1 Dec 2026): ticket pickup ends 31 March 2027, from 1 April 2027
 *    board with a QR ticket or a transport IC card. smartEX sells the Tokaido, Sanyo and Kyushu
 *    Shinkansen only (not the Hokuriku Shinkansen).
 *  - japan-bullettrain.com terms §2: ticketing fee ¥1,830–¥3,430 per person per one-way journey,
 *    depending on the language version used. FAQ: on the Tokaido, Sanyo and Kyushu Shinkansen the
 *    QR code is scanned at the gate; on other lines (booked through Eki-net / e5489) it is exchanged
 *    for paper tickets. Route pages: tokyo-to-kyoto, tokyo-to-osaka, tokyo-to-nagoya,
 *    osaka-to-hiroshima and tokyo-to-ishikawa (Kanazawa) are sold; the FAQ names Tokyo to Hiroshima.
 *  - jreast.co.jp/en/multi/faq/: JR-EAST Train Reservation is "free to join and use, and there are
 *    no ticketing fees"; seats from 10:00 JST one month ahead; covers the Hokuriku Shinkansen.
 *    /ticket/eticket.html: the Shinkansen e-ticket links the seat to an IC card (one per person), no
 *    paper ticket.
 * No Klook price is printed here.
 */

export const WHERE_TO_BUY_CHECKED = "2026-12-14";
// smartex variant: smartEX FAQ 459/462, beginner page, JR East FAQ (JR-EAST covers JR East, JR Hokkaido and
// the Hokuriku Shinkansen, not the Tokaido/Sanyo; no ticketing fee) and JBT terms §2 re-read 18 Dec 2026.
const SMARTEX_VARIANT_CHECKED = "2026-12-18";

type Loc = "en" | TranslatedLocale;
export type WhereToBuyRoute =
  | "tokyoKyoto"
  | "kyotoTokyo"
  | "tokyoOsaka"
  | "tokyoNagoya"
  | "tokyoHiroshima"
  | "osakaHiroshima"
  | "tokyoKanazawa"
  | "general";

const ROUTE: Record<WhereToBuyRoute, { jbt: string; hokuriku: boolean; name: string }> = {
  tokyoKyoto: { jbt: jbtUrls.tokyoKyoto, hokuriku: false, name: "Tokyo → Kyoto" },
  kyotoTokyo: { jbt: jbtUrls.tokyoKyoto, hokuriku: false, name: "Kyoto → Tokyo" },
  tokyoOsaka: { jbt: jbtUrls.tokyoOsaka, hokuriku: false, name: "Tokyo → Osaka" },
  tokyoNagoya: { jbt: jbtUrls.tokyoNagoya, hokuriku: false, name: "Tokyo → Nagoya" },
  tokyoHiroshima: { jbt: jbtUrls.home, hokuriku: false, name: "Tokyo → Hiroshima" },
  osakaHiroshima: { jbt: jbtUrls.osakaHiroshima, hokuriku: false, name: "Osaka → Hiroshima" },
  tokyoKanazawa: { jbt: jbtUrls.tokyoIshikawa, hokuriku: true, name: "Tokyo → Kanazawa" },
  general: { jbt: jbtUrls.home, hokuriku: false, name: "" },
};

const SX_BEGINNER = "https://smart-ex.jp/en/beginner/";
const SX_PICKUP_END = "https://smart-ex.jp/en/topics/detail/?id=897";
const JRE_FAQ = "https://www.jreast.co.jp/en/multi/faq/";
const JRE_ETICKET = "https://www.jreast.co.jp/en/multi/ticket/eticket.html";

const T = {
  en: {
    h3: "Which should I use: smartEX, Japan Bullet Train or the station?",
    lead: `If your date and train are fixed and you can book it yourself, use smartEX: you pay the JR fare and nothing more. For one English-language order, Japan Bullet Train adds ${JBT_FEE} per person per one-way trip; with a JR Pass, reserve the seat at a JR ticket office or machine.`,
    leadHokuriku: `smartEX does not sell the Hokuriku Shinkansen, so the do-it-yourself choice here is JR East's own JR-EAST Train Reservation, with no ticketing fee. For one English-language order, Japan Bullet Train adds ${JBT_FEE} per person per one-way trip; with a JR Pass, reserve the seat at a JR ticket office or machine.`,
    head: ["Where to buy", "Fee on top of the JR fare", "Paper ticket to collect?", "English", "Best for"],
    sx: ["smartEX (JR's own site and app)", "None; no annual fee", "No: QR ticket or a linked IC card at the gate (machine pickup ends 31 Mar 2027)", "Yes, site and app", "✓ Date and train decided, and you can book it yourself"],
    jre: ["JR-EAST Train Reservation (JR East's own site)", "None; free to join", "No with a Shinkansen e-ticket on a linked IC card (one card per person); or collect at the station", "Yes", "✓ Date and train decided, and you can book it yourself"],
    jbt: ["Japan Bullet Train (booking agent)", `${JBT_FEE} per person, per one-way trip`, "No: the emailed QR code is scanned at the gate", "Yes, ordering and support", "Handing the whole booking over in English, or a card smartEX will not register"],
    jbtHokuriku: ["Japan Bullet Train (booking agent)", `${JBT_FEE} per person, per one-way trip`, "Yes: exchange the emailed QR code for paper tickets at a JR machine or office before boarding", "Yes, ordering and support", "Handing the whole booking over in English"],
    st: ["JR ticket office or reserved-seat machine", "None", "Yes: you leave with paper tickets", "English menus on the machines", "JR Pass holders reserving seats, or paying cash on the day"],
    checked: "Last checked",
    sources: "Sources",
    sxKey: "smartEX key points",
    sxEnd: "smartEX notice of 1 Dec 2026",
    jbtTerms: "Japan Bullet Train terms (fee)",
    jbtFaq: "Japan Bullet Train FAQ (boarding)",
    jbtIshikawa: "Japan Bullet Train Tokyo–Ishikawa route",
    jreFaq: "JR East FAQ",
    jreE: "JR East Shinkansen e-ticket",
    btn: "Book in English on Japan Bullet Train →",
    guidePre: "Registering, paying with an overseas card and boarding with the QR code are covered step by step in ",
    guideLink: "how to book on smartEX",
    guidePost: ".",
    guideHokurikuPre: "On the Tokaido and Sanyo lines the same choice starts with ",
    guideHokurikuLink: "smartEX",
    guideHokurikuPost: ", JR's own booking site for those trains.",
    // smartex-guide variant (jtk-20261218-C01): JR-EAST row added, conclusion row first, no self-link.
    sxH2: "SmartEX, Japan Bullet Train or JR-EAST: which should you use?",
    sxLead: `Use smartEX for Tokyo–Nagoya–Kyoto–Osaka–Hiroshima–Hakata–Kagoshima, JR-EAST Train Reservation for Tohoku, Hokuriku and other JR East lines (both charge no fee), and Japan Bullet Train if you want one English order covering both, or your card fails 3-D Secure on smartEX (${JBT_FEE} per person per one-way trip).`,
    sxVerdict: ["Verdict", "JR's own sites: no fee", "None of the three needs a paper ticket", "All three in English", "smartEX for Tokaido / Sanyo / Kyushu; JR-EAST for Tohoku / Hokuriku; Japan Bullet Train for one order across both"],
    sxJre: ["JR-EAST Train Reservation (JR East's own site)", "None; free to join", "No with a Shinkansen e-ticket on a linked IC card (one card per person); or collect at the station", "Yes", "Tohoku, Hokkaido, Joetsu, Yamagata, Akita and Hokuriku Shinkansen (not the Tokaido or Sanyo)"],
    sxSx: ["smartEX (JR Central / West / Kyushu site and app)", "None; no annual fee", "No: QR ticket or a linked IC card at the gate (machine pickup ends 31 Mar 2027)", "Yes, site and app", "Tokaido, Sanyo and Kyushu Shinkansen, booked yourself"],
    sxJbt: ["Japan Bullet Train (booking agent)", `${JBT_FEE} per person, per one-way trip`, "No on Tokaido / Sanyo / Kyushu (QR at the gate); other lines exchange the QR for paper", "Yes, ordering and support", "One English order across JR East and JR Central / West / Kyushu, or a card smartEX will not register"],
  },
  ko: {
    h3: "smartEX, Japan Bullet Train, 역 중 어디서 사야 할까요?",
    lead: `날짜와 열차가 정해져 있고 직접 예약할 수 있다면 smartEX가 정답입니다. JR 운임 외에 추가 요금이 없습니다. 영어로 한 번에 맡기려면 Japan Bullet Train(1인·편도당 ${JBT_FEE} 수수료), JR 패스가 있다면 JR 매표소나 발매기에서 좌석을 지정하세요.`,
    leadHokuriku: "",
    head: ["구매처", "JR 운임 외 수수료", "종이 승차권 수령", "영어", "추천 대상"],
    sx: ["smartEX (JR 공식 사이트·앱)", "없음 (연회비 없음)", "불필요: 개찰구에서 QR 티켓 또는 등록한 IC 카드 (발권기 수령은 2027년 3월 31일 종료)", "지원 (사이트·앱)", "✓ 날짜와 열차가 정해져 있고 직접 예약할 수 있는 경우"],
    jre: [] as string[],
    jbt: ["Japan Bullet Train (예약 대행)", `1인·편도 1회당 ${JBT_FEE}`, "불필요: 이메일로 받은 QR 코드를 개찰구에서 스캔", "지원 (주문·문의)", "영어로 한 번에 맡기고 싶은 경우, smartEX에 카드 등록이 안 되는 경우"],
    jbtHokuriku: [] as string[],
    st: ["JR 매표소·지정석 발매기", "없음", "필요: 종이 승차권을 받음", "발매기에 영어 메뉴", "JR 패스로 좌석 지정, 당일 현금 구매"],
    checked: "최종 확인",
    sources: "출처",
    sxKey: "smartEX 이용 안내",
    sxEnd: "smartEX 공지(2026년 12월 1일)",
    jbtTerms: "Japan Bullet Train 약관(수수료)",
    jbtFaq: "Japan Bullet Train FAQ(탑승)",
    jbtIshikawa: "",
    jreFaq: "JR 동일본 FAQ",
    jreE: "JR 동일본 신칸센 e티켓",
    btn: "Japan Bullet Train에서 영어로 예약 →",
    guidePre: "회원 가입, 해외 카드 결제, QR 코드 탑승 방법은 ",
    guideLink: "smartEX",
    guidePost: " 가이드에 단계별로 정리했습니다.",
    guideHokurikuPre: "",
    guideHokurikuLink: "",
    guideHokurikuPost: "",
    sxH2: "smartEX, Japan Bullet Train, JR-EAST 중 무엇을 써야 할까요?",
    sxLead: `도쿄–나고야–교토–오사카–히로시마–하카타–가고시마는 smartEX, 도호쿠·호쿠리쿠 등 JR 동일본 노선은 JR-EAST Train Reservation을 이용하세요(둘 다 수수료 없음). 두 구간을 영어로 한 번에 주문하고 싶거나 카드가 smartEX의 3-D Secure 인증을 통과하지 못하면 Japan Bullet Train을 이용하세요(1인·편도 1회당 ${JBT_FEE}).`,
    sxVerdict: ["결론", "JR 공식 사이트: 수수료 없음", "세 곳 모두 종이 승차권이 필요 없음", "세 곳 모두 영어 지원", "도카이도·산요·규슈는 smartEX, 도호쿠·호쿠리쿠는 JR-EAST, 두 구간을 한 번에 주문하려면 Japan Bullet Train"],
    sxJre: ["JR-EAST Train Reservation (JR 동일본 공식 사이트)", "없음 (가입 무료)", "불필요: IC 카드에 연결한 신칸센 e티켓 이용 시(1인당 카드 1장). 역에서 발급받을 수도 있음", "지원", "도호쿠·홋카이도·조에쓰·야마가타·아키타·호쿠리쿠 신칸센(도카이도·산요 신칸센은 제외)"],
    sxSx: ["smartEX (JR 도카이·JR 서일본·JR 규슈 사이트·앱)", "없음 (연회비 없음)", "불필요: 개찰구에서 QR 티켓 또는 등록한 IC 카드 (발권기 수령은 2027년 3월 31일 종료)", "지원 (사이트·앱)", "도카이도·산요·규슈 신칸센을 직접 예약"],
    sxJbt: ["Japan Bullet Train (예약 대행)", `1인·편도 1회당 ${JBT_FEE}`, "도카이도·산요·규슈는 불필요(개찰구에서 QR 스캔), 그 밖의 노선은 QR을 종이 승차권으로 교환", "지원 (주문·문의)", "JR 동일본과 JR 도카이·서일본·규슈 노선을 영어로 한 번에 주문하는 경우, smartEX에 카드 등록이 안 되는 경우"],
  },
  "zh-tw": {
    h3: "該用 smartEX、Japan Bullet Train 還是在車站買？",
    lead: `日期與車次已確定、可以自己操作的話，用 smartEX：只付 JR 票價，沒有額外費用。想用英文一次全部委託，Japan Bullet Train 每人每趟單程加收 ${JBT_FEE}；持 JR Pass 則在 JR 售票處或售票機劃位。`,
    leadHokuriku: "",
    head: ["購買管道", "JR 票價以外的手續費", "需要領取紙本車票？", "英文", "適合誰"],
    sx: ["smartEX（JR 官方網站與 App）", "無（無年費）", "不需要：在剪票口使用 QR 車票或已綁定的 IC 卡（售票機取票至 2027 年 3 月 31 日結束）", "有（網站與 App）", "✓ 日期與車次已確定，可以自己訂票"],
    jre: [] as string[],
    jbt: ["Japan Bullet Train（代訂）", `每人每趟單程 ${JBT_FEE}`, "不需要：在剪票口掃描電子郵件收到的 QR 碼", "有（下單與客服）", "想用英文一次委託，或信用卡無法在 smartEX 註冊"],
    jbtHokuriku: [] as string[],
    st: ["JR 售票處・指定席售票機", "無", "需要：當場拿到紙本車票", "售票機有英文選單", "持 JR Pass 劃位、當天用現金購買"],
    checked: "最後確認",
    sources: "資料來源",
    sxKey: "smartEX 服務重點",
    sxEnd: "smartEX 公告（2026 年 12 月 1 日）",
    jbtTerms: "Japan Bullet Train 條款（手續費）",
    jbtFaq: "Japan Bullet Train 常見問題（搭乘）",
    jbtIshikawa: "",
    jreFaq: "JR 東日本常見問題",
    jreE: "JR 東日本新幹線 e 車票",
    btn: "在 Japan Bullet Train 用英文預訂 →",
    guidePre: "註冊、用海外信用卡付款、以 QR 碼搭車的步驟，請看",
    guideLink: "smartEX",
    guidePost: " 教學。",
    guideHokurikuPre: "",
    guideHokurikuLink: "",
    guideHokurikuPost: "",
    sxH2: "smartEX、Japan Bullet Train 還是 JR-EAST：該用哪一個？",
    sxLead: `東京–名古屋–京都–大阪–廣島–博多–鹿兒島用 smartEX，東北、北陸等 JR 東日本路線用 JR-EAST Train Reservation（兩者都不收手續費）；想用英文一次訂齊兩邊，或信用卡在 smartEX 無法通過 3-D Secure 驗證，就用 Japan Bullet Train（每人每趟單程 ${JBT_FEE}）。`,
    sxVerdict: ["結論", "JR 官方網站：無手續費", "三者都不需要紙本車票", "三者都有英文", "東海道、山陽、九州用 smartEX；東北、北陸用 JR-EAST；兩邊一次訂齊用 Japan Bullet Train"],
    sxJre: ["JR-EAST Train Reservation（JR 東日本官方網站）", "無（免費註冊）", "使用綁定 IC 卡的新幹線 e 車票則不需要（每人一張卡）；也可在車站取票", "有", "東北、北海道、上越、山形、秋田、北陸新幹線（不含東海道、山陽新幹線）"],
    sxSx: ["smartEX（JR 東海、JR 西日本、JR 九州的網站與 App）", "無（無年費）", "不需要：在驗票閘門使用 QR 車票或已綁定的 IC 卡（售票機取票至 2027 年 3 月 31 日結束）", "有（網站與 App）", "自己訂東海道、山陽、九州新幹線"],
    sxJbt: ["Japan Bullet Train（代訂）", `每人每趟單程 ${JBT_FEE}`, "東海道、山陽、九州不需要（在驗票閘門掃描 QR Code）；其他路線須把 QR Code 換成紙本車票", "有（下單與客服）", "用英文一次訂齊 JR 東日本與 JR 東海、西日本、九州的路線，或信用卡無法在 smartEX 註冊"],
  },
  "zh-cn": {
    h3: "该用 smartEX、Japan Bullet Train 还是在车站买？",
    lead: `日期和车次已确定、可以自己操作的话，用 smartEX：只付 JR 票价，没有额外费用。想用英文一次全部委托，Japan Bullet Train 每人每趟单程加收 ${JBT_FEE}；持 JR Pass 则在 JR 售票处或售票机预约座位。`,
    leadHokuriku: "",
    head: ["购买渠道", "JR 票价以外的手续费", "需要领取纸质车票？", "英文", "适合谁"],
    sx: ["smartEX（JR 官方网站和 App）", "无（无年费）", "不需要：在检票口使用 QR 车票或已绑定的 IC 卡（售票机取票至 2027 年 3 月 31 日结束）", "有（网站和 App）", "✓ 日期和车次已确定，可以自己订票"],
    jre: [] as string[],
    jbt: ["Japan Bullet Train（代订）", `每人每趟单程 ${JBT_FEE}`, "不需要：在检票口扫描邮件收到的 QR 码", "有（下单和客服）", "想用英文一次委托，或信用卡无法在 smartEX 注册"],
    jbtHokuriku: [] as string[],
    st: ["JR 售票处・指定席售票机", "无", "需要：当场拿到纸质车票", "售票机有英文菜单", "持 JR Pass 预约座位、当天用现金购买"],
    checked: "最后确认",
    sources: "资料来源",
    sxKey: "smartEX 服务要点",
    sxEnd: "smartEX 公告（2026 年 12 月 1 日）",
    jbtTerms: "Japan Bullet Train 条款（手续费）",
    jbtFaq: "Japan Bullet Train 常见问题（乘车）",
    jbtIshikawa: "",
    jreFaq: "JR 东日本常见问题",
    jreE: "JR 东日本新干线电子车票",
    btn: "在 Japan Bullet Train 用英文预订 →",
    guidePre: "注册、用境外信用卡付款、凭 QR 码乘车的步骤，请看",
    guideLink: "smartEX",
    guidePost: " 教程。",
    guideHokurikuPre: "",
    guideHokurikuLink: "",
    guideHokurikuPost: "",
    sxH2: "smartEX、Japan Bullet Train 还是 JR-EAST：该用哪一个？",
    sxLead: `东京–名古屋–京都–大阪–广岛–博多–鹿儿岛用 smartEX，东北、北陆等 JR 东日本线路用 JR-EAST Train Reservation（两者都不收手续费）；想用英文一次订齐两边，或信用卡在 smartEX 无法通过 3-D Secure 验证，就用 Japan Bullet Train（每人每趟单程 ${JBT_FEE}）。`,
    sxVerdict: ["结论", "JR 官方网站：无手续费", "三者都不需要纸质车票", "三者都有英文", "东海道、山阳、九州用 smartEX；东北、北陆用 JR-EAST；两边一次订齐用 Japan Bullet Train"],
    sxJre: ["JR-EAST Train Reservation（JR 东日本官方网站）", "无（免费注册）", "使用绑定 IC 卡的新干线电子车票则不需要（每人一张卡）；也可以在车站取票", "有", "东北、北海道、上越、山形、秋田、北陆新干线（不含东海道、山阳新干线）"],
    sxSx: ["smartEX（JR 东海、JR 西日本、JR 九州的网站和 App）", "无（无年费）", "不需要：在检票口使用二维码车票或已绑定的 IC 卡（售票机取票至 2027 年 3 月 31 日结束）", "有（网站和 App）", "自己订东海道、山阳、九州新干线"],
    sxJbt: ["Japan Bullet Train（代订）", `每人每趟单程 ${JBT_FEE}`, "东海道、山阳、九州不需要（在检票口扫描二维码）；其他线路须把二维码换成纸质车票", "有（下单和客服）", "用英文一次订齐 JR 东日本和 JR 东海、西日本、九州的线路，或信用卡无法在 smartEX 注册"],
  },
  th: {
    h3: "ควรซื้อที่ไหน: smartEX, Japan Bullet Train หรือที่สถานี?",
    lead: `ถ้ากำหนดวันและขบวนแล้วและจองเองได้ ให้ใช้ smartEX จ่ายแค่ค่าตั๋ว JR ไม่มีค่าธรรมเนียมเพิ่ม ถ้าอยากฝากจองทั้งหมดเป็นภาษาอังกฤษ Japan Bullet Train คิดเพิ่ม ${JBT_FEE} ต่อคนต่อเที่ยวเดียว ส่วนผู้ถือ JR Pass ให้จองที่นั่งที่ช่องขายตั๋วหรือเครื่องขายตั๋ว JR`,
    leadHokuriku: "",
    head: ["ช่องทางซื้อ", "ค่าธรรมเนียมนอกจากค่าตั๋ว JR", "ต้องรับตั๋วกระดาษไหม", "ภาษาอังกฤษ", "เหมาะกับ"],
    sx: ["smartEX (เว็บไซต์และแอปทางการของ JR)", "ไม่มี (ไม่มีค่าสมาชิกรายปี)", "ไม่ต้อง: ใช้ตั๋ว QR หรือบัตร IC ที่ผูกไว้ที่ประตูตรวจตั๋ว (รับตั๋วที่เครื่องได้ถึง 31 มี.ค. 2027)", "มี (เว็บไซต์และแอป)", "✓ กำหนดวันและขบวนแล้ว และจองเองได้"],
    jre: [] as string[],
    jbt: ["Japan Bullet Train (ตัวแทนจอง)", `${JBT_FEE} ต่อคน ต่อเที่ยวเดียว`, "ไม่ต้อง: สแกน QR โค้ดที่ได้ทางอีเมลที่ประตูตรวจตั๋ว", "มี (สั่งจองและติดต่อ)", "อยากฝากจองทั้งหมดเป็นภาษาอังกฤษ หรือบัตรเครดิตลงทะเบียน smartEX ไม่ได้"],
    jbtHokuriku: [] as string[],
    st: ["ช่องขายตั๋ว JR หรือเครื่องขายตั๋วที่นั่งสำรอง", "ไม่มี", "ต้อง: ได้ตั๋วกระดาษทันที", "เครื่องมีเมนูภาษาอังกฤษ", "ผู้ถือ JR Pass จองที่นั่ง หรือจ่ายเงินสดในวันเดินทาง"],
    checked: "ตรวจสอบล่าสุด",
    sources: "แหล่งข้อมูล",
    sxKey: "สรุปบริการ smartEX",
    sxEnd: "ประกาศ smartEX (1 ธ.ค. 2026)",
    jbtTerms: "ข้อกำหนด Japan Bullet Train (ค่าธรรมเนียม)",
    jbtFaq: "FAQ Japan Bullet Train (การขึ้นรถไฟ)",
    jbtIshikawa: "",
    jreFaq: "FAQ ของ JR East",
    jreE: "Shinkansen e-ticket ของ JR East",
    btn: "จองเป็นภาษาอังกฤษกับ Japan Bullet Train →",
    guidePre: "ขั้นตอนสมัคร จ่ายด้วยบัตรต่างประเทศ และขึ้นรถด้วย QR โค้ด ดูได้ในคู่มือ ",
    guideLink: "smartEX",
    guidePost: "",
    guideHokurikuPre: "",
    guideHokurikuLink: "",
    guideHokurikuPost: "",
    sxH2: "smartEX, Japan Bullet Train หรือ JR-EAST: ควรใช้อันไหน?",
    sxLead: `เส้นทางโตเกียว–นาโกย่า–เกียวโต–โอซาก้า–ฮิโรชิม่า–ฮากาตะ–คาโกชิม่า ใช้ smartEX ส่วนสายโทโฮคุ โฮคุริกุ และสายอื่นของ JR East ใช้ JR-EAST Train Reservation (ทั้งสองช่องทางไม่มีค่าธรรมเนียม) ถ้าอยากสั่งจองทั้งสองฝั่งในคำสั่งเดียวเป็นภาษาอังกฤษ หรือบัตรไม่ผ่าน 3-D Secure บน smartEX ให้ใช้ Japan Bullet Train (${JBT_FEE} ต่อคนต่อเที่ยวเดียว)`,
    sxVerdict: ["สรุป", "เว็บไซต์ของ JR เอง: ไม่มีค่าธรรมเนียม", "ทั้งสามช่องทางไม่ต้องรับตั๋วกระดาษ", "ทั้งสามช่องทางใช้ภาษาอังกฤษได้", "สายโทไกโด / ซันโย / คิวชู ใช้ smartEX สายโทโฮคุ / โฮคุริกุ ใช้ JR-EAST ถ้าจองทั้งสองฝั่งในคำสั่งเดียวใช้ Japan Bullet Train"],
    sxJre: ["JR-EAST Train Reservation (เว็บไซต์ของ JR East)", "ไม่มี (สมัครฟรี)", "ไม่ต้อง ถ้าใช้ Shinkansen e-ticket ที่ผูกกับบัตร IC (คนละ 1 ใบ) หรือจะรับตั๋วที่สถานีก็ได้", "มี", "ชินคันเซ็นสายโทโฮคุ ฮอกไกโด โจเอ็ตสึ ยามากาตะ อาคิตะ และโฮคุริกุ (ใช้กับสายโทไกโดและซันโยไม่ได้)"],
    sxSx: ["smartEX (เว็บไซต์และแอปของ JR Central / West / Kyushu)", "ไม่มี (ไม่มีค่าสมาชิกรายปี)", "ไม่ต้อง: ใช้ตั๋ว QR หรือบัตร IC ที่ผูกไว้ที่ประตูตรวจตั๋ว (รับตั๋วที่เครื่องได้ถึง 31 มี.ค. 2027)", "มี (เว็บไซต์และแอป)", "จองชินคันเซ็นสายโทไกโด ซันโย และคิวชูด้วยตัวเอง"],
    sxJbt: ["Japan Bullet Train (ตัวแทนจอง)", `${JBT_FEE} ต่อคน ต่อเที่ยวเดียว`, "สายโทไกโด / ซันโย / คิวชูไม่ต้อง (สแกน QR ที่ประตูตรวจตั๋ว) สายอื่นต้องนำ QR ไปแลกเป็นตั๋วกระดาษ", "มี (สั่งจองและติดต่อ)", "สั่งจองเส้นทางของ JR East และ JR Central / West / Kyushu ในคำสั่งเดียวเป็นภาษาอังกฤษ หรือบัตรลงทะเบียน smartEX ไม่ได้"],
  },
} satisfies Record<Loc, Record<string, string | string[]>>;

const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

/** The Japan Bullet Train button set next to a page's main Klook CTA (same pickCtaRow). */
export function JbtButton({
  route,
  locale = "en",
  className,
}: {
  route: WhereToBuyRoute;
  locale?: Loc;
  className?: string;
}) {
  return (
    <span data-placement={`r04-jbt-hero-${route}`} style={{ display: "contents" }}>
      <a href={ROUTE[route].jbt} target="_blank" rel={INBOUND_REL} className={className ?? styles.verdictBtn}>
        {T[locale].btn}
      </a>
    </span>
  );
}

export default function ShinkansenWhereToBuy({
  route,
  locale = "en",
  variant,
}: {
  route: WhereToBuyRoute;
  locale?: Loc;
  /** "smartex": block for smartex-guide (all locales) — H2, verdict row, JR-EAST row, no link back to the page. */
  variant?: "smartex";
}) {
  const t = T[locale];
  const r = ROUTE[route];
  // smartex variant: every locale since jtk-20261222-TR03 (ko / zh-tw / zh-cn / th smartex-guide editions).
  const sx = variant === "smartex";
  // The Hokuriku variant exists in English only (tokyo-to-kanazawa has no translated editions).
  const hokuriku = r.hokuriku && locale === "en" && !sx;
  // Translated route pages link to their own language's smartex-guide edition.
  const guideHref = locale === "en" ? "/guides/transport/smartex-guide" : `/${locale}/guides/transport/smartex-guide`;
  const rows = sx
    ? [t.sxSx, t.sxJre, t.sxJbt]
    : hokuriku
      ? [T.en.jre, T.en.jbtHokuriku, T.en.st]
      : [t.sx, t.jbt, t.st];
  const note = { marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;
  return (
    <div data-placement={`r04-jbt-table-${sx ? "smartex" : route}`} style={{ marginTop: "1.5rem" }}>
      {sx ? (
        <h2 className={styles.sectionTitle}>{t.sxH2}</h2>
      ) : (
        <h3 className={styles.sectionTitle} style={{ fontSize: "1.1rem" }}>
          {t.h3}
        </h3>
      )}
      <p className={styles.bodyText}>{sx ? t.sxLead : hokuriku ? T.en.leadHokuriku : t.lead}</p>
      <div className={styles.tableWrap} style={{ marginTop: "0.75rem" }}>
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
              {sx && (
                <tr>
                  {t.sxVerdict.map((cell, i) => (
                    <td key={i}>
                      <strong>{cell}</strong>
                    </td>
                  ))}
                </tr>
              )}
              {rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={i === 0 ? styles.tdProvider : i === 1 ? styles.tdPrice : i === 4 ? styles.tdBestFor : undefined}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className={styles.bodyText} style={note}>
        {t.checked}: {sx ? SMARTEX_VARIANT_CHECKED : WHERE_TO_BUY_CHECKED}. {t.sources}:{" "}
        {sx ? (
          <>
            {ext(SX_BEGINNER, t.sxKey)}, {ext(SX_PICKUP_END, t.sxEnd)}, {ext(JRE_FAQ, t.jreFaq)},{" "}
            {ext(JRE_ETICKET, t.jreE)}, {ext(jbtSources.terms, t.jbtTerms)}, {ext(jbtSources.faq, t.jbtFaq)}
          </>
        ) : hokuriku ? (
          <>
            {ext(JRE_FAQ, T.en.jreFaq)}, {ext(JRE_ETICKET, T.en.jreE)}, {ext(jbtSources.terms, t.jbtTerms)},{" "}
            {ext(jbtSources.tokyoIshikawa, T.en.jbtIshikawa)}
          </>
        ) : (
          <>
            {ext(SX_BEGINNER, t.sxKey)}, {ext(SX_PICKUP_END, t.sxEnd)}, {ext(jbtSources.terms, t.jbtTerms)},{" "}
            {ext(jbtSources.faq, t.jbtFaq)}
          </>
        )}
        .
      </p>
      <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }}>
        <a href={r.jbt} target="_blank" rel={INBOUND_REL} className={styles.pickCta}>
          {t.btn}
        </a>
      </div>
      {!sx && (
      <p className={styles.bodyText} style={{ marginTop: "0.75rem" }}>
        {hokuriku ? (
          <>
            {T.en.guideHokurikuPre}
            <Link href="/guides/transport/smartex-guide">{T.en.guideHokurikuLink}</Link>
            {T.en.guideHokurikuPost}
          </>
        ) : (
          <>
            {t.guidePre}
            <Link href={guideHref}>{t.guideLink}</Link>
            {t.guidePost}
          </>
        )}
      </p>
      )}
    </div>
  );
}
