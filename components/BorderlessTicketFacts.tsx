import styles from "../styles/BestEsimJapan.module.css";

// teamLab Borderless: the price band for each date on sale, and the ticket rules (cancel,
// change, re-entry, slots, children, Planets) — one component so the English page and the
// ko / zh-tw / zh-cn / th translations carry the same two sections with the same numbers.
//
// Sources, read on 7 December 2026 (task-jtk-20261207-R01):
// - Price bands, closed days and sale status: the official ticket store
//   borderless-azabudai.ticket.teamlab.art, rendered with Playwright. The calendar legend lists
//   seven adult bands (¥3,400〜¥4,600 … ¥4,600〜¥5,800), /api/v1/calendar/colors gives each
//   date's band, and /api/v1/products/stocks-statuses (7 Dec 2026–28 Feb 2027) marked no date
//   sold out, 7 Dec "few" and six dates closed. March 2027: "On sale at 12:00 PM on
//   December 24 (tentative)".
// - Rules: teamlab.art/faq/Tokyo/ (__NEXT_DATA__) — no cancellation, up to 3 date/time changes
//   with the 2-hour deadlines and the five refusal cases, price difference refunded, no
//   re-entry, no time limit, average visit about 1.5 hours / "about 2 hours", 1 adult per 5
//   children, and the Planets answer ("their price ranges are about the same").

export type BorderlessLocale = "en" | "ko" | "zh-tw" | "zh-cn" | "th";

export const BORDERLESS_FACTS_CHECKED = "2026-12-07";
export const BORDERLESS_STORE_URL = "https://borderless-azabudai.ticket.teamlab.art/";
const FAQ_URL = "https://www.teamlab.art/faq/tokyo/";

type Row = [string, string, string];

type Copy = {
  priceLabel: string;
  priceH2: string;
  priceLead: string;
  priceHead: [string, string, string];
  priceRows: Row[];
  priceNote: string;
  rulesLabel: string;
  rulesH2: string;
  rulesLead: string;
  rulesHead: [string, string, string];
  rulesRows: Row[];
  lastChecked: string;
  storeName: string;
  faqName: string;
};

const COPY: Record<BorderlessLocale, Copy> = {
  en: {
    priceLabel: "Price calendar",
    priceH2: "How much is a teamLab Borderless ticket on my date?",
    priceLead:
      "An adult ticket costs ¥3,400–¥5,800 on the dates on sale now (1 December 2026–28 February 2027): the cheapest band is 25 January–7 February 2027 and the dearest is 26 December–2 January. Ages 13–17 pay a flat ¥2,800 and ages 4–12 a flat ¥1,500 on every date.",
    priceHead: ["Dates", "Adult (18+)", "Notes"],
    priceRows: [
      ["All dates on sale (1 Dec 2026–28 Feb 2027)", "¥3,400–¥5,800", "Set by the date and the admission time; 13–17 ¥2,800 and 4–12 ¥1,500 on every date"],
      ["25 Jan–7 Feb 2027", "¥3,400–¥4,600", "Cheapest band; closed Tue 2 Feb"],
      ["4–24 Jan, 8–14 Feb, 22–28 Feb 2027", "¥3,600–¥4,800", "Closed Wed 13 Jan and Tue 19 Jan; 17:00 close on 9 Feb"],
      ["1–18 Dec 2026; 15–16 and 19–21 Feb 2027", "¥3,800–¥5,000", "Closed Tue 8 Dec; 17:00 close on 16 Feb; closed 17–18 Feb"],
      ["19–25 Dec 2026 and 3 Jan 2027", "¥4,200–¥5,400", "Christmas week"],
      ["26 Dec 2026–2 Jan 2027", "¥4,600–¥5,800", "Dearest band; open to 22:00 on 26–30 Dec"],
      ["Sold-out days", "None on 7 Dec", "No date from 7 Dec to 28 Feb was marked sold out; 7 Dec showed \"A few left\""],
      ["March 2027", "Not on sale yet", "Goes on sale at 12:00 on 24 December 2026 (tentative)"],
    ],
    priceNote:
      "The official calendar shows each date's band as a range; pick an admission time at checkout to see the exact figure. The bands are teamLab's own, and they change when new months go on sale.",
    rulesLabel: "Ticket rules",
    rulesH2: "Can I cancel, change or re-enter with a teamLab Borderless ticket?",
    rulesLead:
      "No cancellations and no re-entry, but a ticket bought on the official site can move to another date or time up to 3 times, until 2 hours before your entry time. Once inside there is no time limit, and the average visit is about 1.5 hours.",
    rulesHead: ["Question", "What teamLab says", "Source"],
    rulesRows: [
      ["Bottom line", "Cannot be cancelled; the date and time can be changed up to 3 times (official-site tickets only)", "FAQ"],
      ["Change deadline", "Entrance Pass: 2 hours before the entry time. Flexible Pass: 2 hours before last entry", "FAQ"],
      ["When a change is refused", "After 3 changes; to another ticket type; to a sold-out or not-yet-on-sale date or time; for only part of an order", "FAQ"],
      ["New date costs more or less?", "You pay the new date's price and the original payment is refunded", "FAQ"],
      ["Entry time slot", "Arrive at the time on your ticket; you need not leave when the next slot starts", "FAQ"],
      ["Re-entry", "Not permitted", "FAQ"],
      ["Time needed", "Average about 1.5 hours; teamLab also says \"about 2 hours\"; no time limit", "FAQ"],
      ["Children", "3 and under free, 4–12 ¥1,500, 13–17 ¥2,800; elementary age and under need an adult 18+ (1 adult per 5 children); no strollers inside", "Ticket page + FAQ"],
      ["Bought on Klook or another site", "That site's terms apply, not teamLab's 3 changes", "FAQ"],
      ["Borderless vs Planets", "Borderless: a museum without a map in Azabudai Hills. Planets: walk through water in Toyosu. Both use dynamic pricing with about the same price range", "FAQ"],
    ],
    lastChecked: "Last checked",
    storeName: "official ticket store",
    faqName: "teamlab.art/faq/tokyo",
  },
  ko: {
    priceLabel: "날짜별 가격",
    priceH2: "팀랩 보더리스 티켓은 내 날짜에 얼마인가요?",
    priceLead:
      "현재 판매 중인 날짜(2026년 12월 1일~2027년 2월 28일)의 성인 티켓은 ¥3,400~¥5,800입니다. 가장 싼 구간은 2027년 1월 25일~2월 7일, 가장 비싼 구간은 12월 26일~1월 2일입니다. 만 13~17세는 ¥2,800, 만 4~12세는 ¥1,500으로 날짜와 관계없이 같습니다.",
    priceHead: ["날짜", "성인(18세 이상)", "비고"],
    priceRows: [
      ["판매 중인 전체 날짜(2026/12/1~2027/2/28)", "¥3,400~¥5,800", "날짜와 입장 시간으로 결정. 13~17세 ¥2,800, 4~12세 ¥1,500은 매일 같음"],
      ["2027/1/25~2/7", "¥3,400~¥4,600", "가장 싼 구간. 2/2(화) 휴관"],
      ["2027/1/4~1/24, 2/8~2/14, 2/22~2/28", "¥3,600~¥4,800", "1/13(수)·1/19(화) 휴관, 2/9 17:00 폐관"],
      ["2026/12/1~12/18, 2027/2/15~16·2/19~21", "¥3,800~¥5,000", "12/8(화) 휴관, 2/16 17:00 폐관, 2/17~18 휴관"],
      ["2026/12/19~12/25, 2027/1/3", "¥4,200~¥5,400", "크리스마스 주간"],
      ["2026/12/26~2027/1/2", "¥4,600~¥5,800", "가장 비싼 구간. 12/26~30은 22:00까지"],
      ["매진일", "12/7 기준 없음", "12/7~2/28 중 매진 표시 날짜 없음. 12/7은 '잔여 적음'"],
      ["2027년 3월", "아직 판매 전", "2026년 12월 24일 12:00 판매 시작(예정)"],
    ],
    priceNote: "공식 달력은 날짜별 가격을 범위로 보여 줍니다. 결제 화면에서 입장 시간을 고르면 정확한 금액이 나옵니다. 새 달이 판매되면 구간이 바뀝니다.",
    rulesLabel: "티켓 규정",
    rulesH2: "팀랩 보더리스 티켓은 취소·변경·재입장이 되나요?",
    rulesLead:
      "취소와 재입장은 안 되지만, 공식 사이트에서 산 티켓은 입장 시간 2시간 전까지 최대 3회 날짜·시간을 바꿀 수 있습니다. 입장 후 시간 제한은 없고 평균 관람 시간은 약 1시간 30분입니다.",
    rulesHead: ["질문", "팀랩 안내", "출처"],
    rulesRows: [
      ["결론", "취소 불가. 날짜·시간은 최대 3회 변경 가능(공식 사이트 구매분만)", "FAQ"],
      ["변경 기한", "엔트런스 패스: 입장 시간 2시간 전. 플렉서블 패스: 최종 입장 2시간 전", "FAQ"],
      ["변경이 안 되는 경우", "이미 3회 변경, 다른 티켓 종류로 변경, 매진·판매 전 날짜, 한 주문의 일부만 변경", "FAQ"],
      ["가격이 다른 날로 변경하면?", "새 날짜 가격을 결제하고 원래 금액은 환불", "FAQ"],
      ["입장 시간대", "티켓에 적힌 시간에 도착. 다음 회차가 시작돼도 나갈 필요 없음", "FAQ"],
      ["재입장", "불가", "FAQ"],
      ["소요 시간", "평균 약 1시간 30분, '약 2시간'이라는 안내도 있음. 시간 제한 없음", "FAQ"],
      ["어린이", "만 3세 이하 무료, 4~12세 ¥1,500, 13~17세 ¥2,800. 초등학생 이하는 18세 이상 보호자 동반(보호자 1명당 5명), 유모차 반입 불가", "티켓 페이지 + FAQ"],
      ["클룩 등 다른 사이트 구매", "그 사이트의 약관이 적용되며 팀랩의 3회 변경은 해당 없음", "FAQ"],
      ["보더리스 vs 플래닛", "보더리스: 아자부다이힐스의 지도 없는 미술관. 플래닛: 도요스의 물속을 걷는 미술관. 둘 다 변동 요금이며 가격대는 거의 같음", "FAQ"],
    ],
    lastChecked: "최종 확인",
    storeName: "공식 티켓 스토어",
    faqName: "teamlab.art/faq/tokyo",
  },
  "zh-tw": {
    priceLabel: "日期票價",
    priceH2: "teamLab Borderless 門票在我去的那天多少錢？",
    priceLead:
      "目前開賣的日期（2026 年 12 月 1 日至 2027 年 2 月 28 日）成人票為 ¥3,400–¥5,800：最便宜的區間是 2027 年 1 月 25 日至 2 月 7 日，最貴的是 12 月 26 日至 1 月 2 日。13–17 歲一律 ¥2,800，4–12 歲一律 ¥1,500，不分日期。",
    priceHead: ["日期", "成人（18 歲以上）", "備註"],
    priceRows: [
      ["所有開賣日期（2026/12/1–2027/2/28）", "¥3,400–¥5,800", "依日期與入場時段決定；13–17 歲 ¥2,800、4–12 歲 ¥1,500 每天相同"],
      ["2027/1/25–2/7", "¥3,400–¥4,600", "最便宜的區間；2/2（二）休館"],
      ["2027/1/4–1/24、2/8–2/14、2/22–2/28", "¥3,600–¥4,800", "1/13（三）、1/19（二）休館；2/9 17:00 閉館"],
      ["2026/12/1–12/18、2027/2/15–16、2/19–21", "¥3,800–¥5,000", "12/8（二）休館；2/16 17:00 閉館；2/17–18 休館"],
      ["2026/12/19–12/25、2027/1/3", "¥4,200–¥5,400", "聖誕週"],
      ["2026/12/26–2027/1/2", "¥4,600–¥5,800", "最貴的區間；12/26–30 開到 22:00"],
      ["售罄日", "12/7 時沒有", "12/7–2/28 沒有日期標示售罄；12/7 顯示「剩餘不多」"],
      ["2027 年 3 月", "尚未開賣", "2026 年 12 月 24 日 12:00 開賣（暫定）"],
    ],
    priceNote: "官方日曆以區間顯示每天的票價；結帳時選好入場時段才會顯示確切金額。新月份開賣後區間會變動。",
    rulesLabel: "門票規定",
    rulesH2: "teamLab Borderless 門票可以取消、改期或再入場嗎？",
    rulesLead:
      "不能取消也不能再入場，但在官網購買的門票可在入場時間 2 小時前最多改期 3 次。入場後沒有時間限制，平均參觀時間約 1.5 小時。",
    rulesHead: ["問題", "teamLab 的說明", "出處"],
    rulesRows: [
      ["結論", "不可取消；日期與時段最多可改 3 次（限官網購買）", "FAQ"],
      ["改期期限", "Entrance Pass：入場時間 2 小時前；Flexible Pass：最後入場 2 小時前", "FAQ"],
      ["不能改期的情況", "已改過 3 次、改成其他票種、改到售罄或尚未開賣的日期時段、只改同一訂單中的部分門票", "FAQ"],
      ["改到票價不同的日子？", "先支付新日期的票價，再退還原本的金額", "FAQ"],
      ["入場時段", "依門票上的時間抵達；下一個時段開始時不必離場", "FAQ"],
      ["再入場", "不可", "FAQ"],
      ["所需時間", "平均約 1.5 小時，也有「約 2 小時」的說明；沒有時間限制", "FAQ"],
      ["兒童", "3 歲以下免費、4–12 歲 ¥1,500、13–17 歲 ¥2,800；小學生以下須由 18 歲以上成人陪同（1 名成人最多 5 名兒童）；嬰兒車不可入場", "門票頁 + FAQ"],
      ["在 Klook 等其他網站購買", "適用該網站的條款，不適用 teamLab 的 3 次改期", "FAQ"],
      ["Borderless 與 Planets", "Borderless：麻布台之丘的「沒有地圖的美術館」；Planets：豐洲的涉水美術館。兩館都採浮動票價，價格區間大致相同", "FAQ"],
    ],
    lastChecked: "最後查核",
    storeName: "官方售票網站",
    faqName: "teamlab.art/faq/tokyo",
  },
  "zh-cn": {
    priceLabel: "日期票价",
    priceH2: "teamLab Borderless 门票在我去的那天多少钱？",
    priceLead:
      "目前开售的日期（2026 年 12 月 1 日至 2027 年 2 月 28 日）成人票为 ¥3,400–¥5,800：最便宜的区间是 2027 年 1 月 25 日至 2 月 7 日，最贵的是 12 月 26 日至 1 月 2 日。13–17 岁一律 ¥2,800，4–12 岁一律 ¥1,500，不分日期。",
    priceHead: ["日期", "成人（18 岁以上）", "备注"],
    priceRows: [
      ["所有开售日期（2026/12/1–2027/2/28）", "¥3,400–¥5,800", "按日期和入场时段决定；13–17 岁 ¥2,800、4–12 岁 ¥1,500 每天相同"],
      ["2027/1/25–2/7", "¥3,400–¥4,600", "最便宜的区间；2/2（周二）休馆"],
      ["2027/1/4–1/24、2/8–2/14、2/22–2/28", "¥3,600–¥4,800", "1/13（周三）、1/19（周二）休馆；2/9 17:00 闭馆"],
      ["2026/12/1–12/18、2027/2/15–16、2/19–21", "¥3,800–¥5,000", "12/8（周二）休馆；2/16 17:00 闭馆；2/17–18 休馆"],
      ["2026/12/19–12/25、2027/1/3", "¥4,200–¥5,400", "圣诞周"],
      ["2026/12/26–2027/1/2", "¥4,600–¥5,800", "最贵的区间；12/26–30 开到 22:00"],
      ["售罄日", "12/7 时没有", "12/7–2/28 没有日期标为售罄；12/7 显示“余票不多”"],
      ["2027 年 3 月", "尚未开售", "2026 年 12 月 24 日 12:00 开售（暂定）"],
    ],
    priceNote: "官方日历以区间显示每天的票价；结账时选好入场时段才会显示确切金额。新月份开售后区间会变动。",
    rulesLabel: "门票规定",
    rulesH2: "teamLab Borderless 门票可以取消、改期或再入场吗？",
    rulesLead:
      "不能取消也不能再入场，但在官网购买的门票可在入场时间 2 小时前最多改期 3 次。入场后没有时间限制，平均参观时间约 1.5 小时。",
    rulesHead: ["问题", "teamLab 的说明", "出处"],
    rulesRows: [
      ["结论", "不可取消；日期和时段最多可改 3 次（仅限官网购买）", "FAQ"],
      ["改期期限", "Entrance Pass：入场时间 2 小时前；Flexible Pass：最后入场 2 小时前", "FAQ"],
      ["不能改期的情况", "已改过 3 次、改成其他票种、改到售罄或尚未开售的日期时段、只改同一订单中的部分门票", "FAQ"],
      ["改到票价不同的日子？", "先支付新日期的票价，再退还原来的金额", "FAQ"],
      ["入场时段", "按门票上的时间到达；下一个时段开始时不必离场", "FAQ"],
      ["再入场", "不可", "FAQ"],
      ["所需时间", "平均约 1.5 小时，也有“约 2 小时”的说明；没有时间限制", "FAQ"],
      ["儿童", "3 岁以下免费、4–12 岁 ¥1,500、13–17 岁 ¥2,800；小学生及以下须由 18 岁以上成人陪同（1 名成人最多 5 名儿童）；婴儿车不可入场", "门票页 + FAQ"],
      ["在 Klook 等其他网站购买", "适用该网站的条款，不适用 teamLab 的 3 次改期", "FAQ"],
      ["Borderless 与 Planets", "Borderless：麻布台之丘的“没有地图的美术馆”；Planets：丰洲的涉水美术馆。两馆都采用浮动票价，价格区间大致相同", "FAQ"],
    ],
    lastChecked: "最后核查",
    storeName: "官方售票网站",
    faqName: "teamlab.art/faq/tokyo",
  },
  th: {
    priceLabel: "ราคาตามวัน",
    priceH2: "ตั๋ว teamLab Borderless วันที่ฉันจะไปราคาเท่าไร?",
    priceLead:
      "ตั๋วผู้ใหญ่ราคา ¥3,400–¥5,800 ในวันที่เปิดขายอยู่ตอนนี้ (1 ธันวาคม 2026–28 กุมภาพันธ์ 2027) ช่วงถูกที่สุดคือ 25 มกราคม–7 กุมภาพันธ์ 2027 และแพงที่สุดคือ 26 ธันวาคม–2 มกราคม อายุ 13–17 ปีราคา ¥2,800 และ 4–12 ปีราคา ¥1,500 ทุกวัน",
    priceHead: ["วันที่", "ผู้ใหญ่ (18 ปีขึ้นไป)", "หมายเหตุ"],
    priceRows: [
      ["ทุกวันที่เปิดขาย (1 ธ.ค. 2026–28 ก.พ. 2027)", "¥3,400–¥5,800", "ขึ้นกับวันและรอบเข้าชม อายุ 13–17 ปี ¥2,800 และ 4–12 ปี ¥1,500 ทุกวัน"],
      ["25 ม.ค.–7 ก.พ. 2027", "¥3,400–¥4,600", "ช่วงถูกที่สุด ปิดวันอังคาร 2 ก.พ."],
      ["4–24 ม.ค., 8–14 ก.พ., 22–28 ก.พ. 2027", "¥3,600–¥4,800", "ปิดวันพุธ 13 ม.ค. และวันอังคาร 19 ม.ค. ปิด 17:00 วันที่ 9 ก.พ."],
      ["1–18 ธ.ค. 2026; 15–16 และ 19–21 ก.พ. 2027", "¥3,800–¥5,000", "ปิดวันอังคาร 8 ธ.ค. ปิด 17:00 วันที่ 16 ก.พ. ปิด 17–18 ก.พ."],
      ["19–25 ธ.ค. 2026 และ 3 ม.ค. 2027", "¥4,200–¥5,400", "สัปดาห์คริสต์มาส"],
      ["26 ธ.ค. 2026–2 ม.ค. 2027", "¥4,600–¥5,800", "ช่วงแพงที่สุด เปิดถึง 22:00 วันที่ 26–30 ธ.ค."],
      ["วันที่ตั๋วหมด", "ไม่มี ณ 7 ธ.ค.", "ไม่มีวันใดระหว่าง 7 ธ.ค.–28 ก.พ. แสดงว่าขายหมด วันที่ 7 ธ.ค. แสดง \"เหลือน้อย\""],
      ["มีนาคม 2027", "ยังไม่เปิดขาย", "เปิดขาย 12:00 วันที่ 24 ธันวาคม 2026 (กำหนดการเบื้องต้น)"],
    ],
    priceNote: "ปฏิทินทางการแสดงราคาของแต่ละวันเป็นช่วง เลือกรอบเข้าชมตอนชำระเงินเพื่อดูราคาที่แน่นอน ช่วงราคาจะเปลี่ยนเมื่อเปิดขายเดือนใหม่",
    rulesLabel: "กฎของตั๋ว",
    rulesH2: "ตั๋ว teamLab Borderless ยกเลิก เปลี่ยนวัน หรือกลับเข้าใหม่ได้ไหม?",
    rulesLead:
      "ยกเลิกและกลับเข้าใหม่ไม่ได้ แต่ตั๋วที่ซื้อจากเว็บไซต์ทางการเปลี่ยนวันและเวลาได้สูงสุด 3 ครั้ง จนถึง 2 ชั่วโมงก่อนเวลาเข้าชม เข้าไปแล้วไม่มีจำกัดเวลา และใช้เวลาเฉลี่ยประมาณ 1.5 ชั่วโมง",
    rulesHead: ["คำถาม", "teamLab ระบุว่า", "แหล่งที่มา"],
    rulesRows: [
      ["สรุป", "ยกเลิกไม่ได้ เปลี่ยนวันและเวลาได้สูงสุด 3 ครั้ง (เฉพาะตั๋วที่ซื้อจากเว็บไซต์ทางการ)", "FAQ"],
      ["กำหนดเวลาเปลี่ยน", "Entrance Pass: 2 ชั่วโมงก่อนเวลาเข้าชม Flexible Pass: 2 ชั่วโมงก่อนรอบเข้าสุดท้าย", "FAQ"],
      ["กรณีที่เปลี่ยนไม่ได้", "เปลี่ยนครบ 3 ครั้งแล้ว เปลี่ยนเป็นตั๋วประเภทอื่น วันหรือเวลาที่ขายหมดหรือยังไม่เปิดขาย หรือเปลี่ยนแค่บางใบในคำสั่งซื้อเดียว", "FAQ"],
      ["เปลี่ยนไปวันที่ราคาต่างกัน?", "ชำระราคาของวันใหม่ แล้วได้เงินเดิมคืน", "FAQ"],
      ["รอบเวลาเข้าชม", "มาถึงตามเวลาบนตั๋ว ไม่ต้องออกเมื่อรอบถัดไปเริ่ม", "FAQ"],
      ["กลับเข้าใหม่", "ไม่ได้", "FAQ"],
      ["เวลาที่ใช้", "เฉลี่ยประมาณ 1.5 ชั่วโมง และระบุว่า \"ประมาณ 2 ชั่วโมง\" ด้วย ไม่มีจำกัดเวลา", "FAQ"],
      ["เด็ก", "3 ปีลงไปฟรี 4–12 ปี ¥1,500 13–17 ปี ¥2,800 เด็กระดับประถมลงไปต้องมีผู้ใหญ่อายุ 18 ปีขึ้นไปมาด้วย (ผู้ใหญ่ 1 คนต่อเด็ก 5 คน) ห้ามนำรถเข็นเด็กเข้า", "หน้าตั๋ว + FAQ"],
      ["ซื้อผ่าน Klook หรือเว็บอื่น", "ใช้เงื่อนไขของเว็บนั้น ไม่ใช่สิทธิ์เปลี่ยน 3 ครั้งของ teamLab", "FAQ"],
      ["Borderless กับ Planets", "Borderless: พิพิธภัณฑ์ไม่มีแผนที่ที่ Azabudai Hills ส่วน Planets: เดินลุยน้ำที่โทโยสุ ทั้งสองแห่งใช้ราคาแบบผันแปรและช่วงราคาใกล้เคียงกัน", "FAQ"],
    ],
    lastChecked: "ตรวจสอบล่าสุด",
    storeName: "ร้านขายตั๋วทางการ",
    faqName: "teamlab.art/faq/tokyo",
  },
};

function FactTable({ head, rows }: { head: [string, string, string]; rows: Row[] }) {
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
            {rows.map(([a, b, c]) => (
              <tr key={a}>
                <td className={styles.tdProvider}>{a}</td>
                <td style={{ fontSize: "0.88rem", fontWeight: 600 }}>{b}</td>
                <td style={{ fontSize: "0.85rem" }}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const noteStyle = { marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" } as const;

/** "How much on my date?" — the adult price band for every date on sale. */
export function BorderlessPriceBands({ locale }: { locale: BorderlessLocale }) {
  const c = COPY[locale];
  return (
    <section className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>{c.priceLabel}</span>
      <h2 className={styles.sectionTitle}>{c.priceH2}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.priceLead}</p>
      <FactTable head={c.priceHead} rows={c.priceRows} />
      <p className={styles.bodyText} style={noteStyle}>
        {c.lastChecked}: {BORDERLESS_FACTS_CHECKED} —{" "}
        <a href={BORDERLESS_STORE_URL} target="_blank" rel="noopener noreferrer">borderless-azabudai.ticket.teamlab.art</a>{" "}
        ({c.storeName}). {c.priceNote}
      </p>
    </section>
  );
}

/** "Can I cancel, change or re-enter?" — the official FAQ's ticket rules in one table. */
export function BorderlessTicketRules({ locale }: { locale: BorderlessLocale }) {
  const c = COPY[locale];
  return (
    <section className={styles.comparisonSection}>
      <span className={styles.sectionLabel}>{c.rulesLabel}</span>
      <h2 className={styles.sectionTitle}>{c.rulesH2}</h2>
      <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>{c.rulesLead}</p>
      <FactTable head={c.rulesHead} rows={c.rulesRows} />
      <p className={styles.bodyText} style={noteStyle}>
        {c.lastChecked}: {BORDERLESS_FACTS_CHECKED} —{" "}
        <a href={FAQ_URL} target="_blank" rel="noopener noreferrer">{c.faqName}</a>,{" "}
        <a href={BORDERLESS_STORE_URL} target="_blank" rel="noopener noreferrer">borderless-azabudai.ticket.teamlab.art</a>
      </p>
    </section>
  );
}
