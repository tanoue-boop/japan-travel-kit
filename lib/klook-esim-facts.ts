import type { Locale } from "./i18n";

/**
 * What Klook's Japan eSIM listing (activity 109393) says about itself, in each
 * language, so the booking card, the use-case table and the pillar pages cannot
 * disagree.
 *
 * Read in a browser on 6 Nov 2026, because Klook answers automated reads with HTTP
 * 403. The US$1.05 is the listing's from-price before days and data are chosen, and
 * the page does not say which plan it belongs to. So it is written only as a
 * from-price, no per-plan price appears on this site, and it is never ranked against
 * the plans in data/esim-prices.json.
 */
export const KLOOK_ESIM_FROM = "US$1.05";

/** The from-price as it sits in a price cell. */
export const KLOOK_ESIM_FROM_LABEL: Record<Locale, string> = {
  en: `From ${KLOOK_ESIM_FROM}`,
  ko: `${KLOOK_ESIM_FROM}부터`,
  "zh-tw": `${KLOOK_ESIM_FROM} 起`,
  "zh-cn": `${KLOOK_ESIM_FROM} 起`,
  th: `ราคาเริ่มต้น ${KLOOK_ESIM_FROM}`,
};

export const KLOOK_ESIM_FACTS: Record<Locale, string> = {
  en: `Klook eSIM: from ${KLOOK_ESIM_FROM}, the price Klook shows before you choose days and data; it does not say which plan that is. Rated 4.6 (50K+ reviews), 2M+ booked. SoftBank 5G / IIJ (Docomo), tethering allowed, and unlimited plans run at high speed up to 10 GB a day. Listing read 6 Nov 2026.`,
  ko: `클룩 eSIM은 ${KLOOK_ESIM_FROM}부터입니다. 이용 기간과 데이터 용량을 선택하기 전에 표시되는 최저가이며, 해당 가격이 어느 요금제에 적용되는지는 표시되어 있지 않습니다. 평점 4.6(리뷰 5만 건 이상), 누적 예약 건수 200만 건 이상. SoftBank 5G / IIJ(Docomo) 회선, 테더링 가능, 무제한 요금제에서는 하루 10 GB까지 고속 데이터를 사용할 수 있습니다. 2026년 11월 6일 상품 페이지 확인.`,
  "zh-tw": `Klook eSIM：${KLOOK_ESIM_FROM} 起。此價格為選擇使用天數及流量前，商品頁面所顯示的最低價格，商品頁面未註明此價格適用於哪一種方案。評分為 4.6 分（超過 5 萬則評論），累計預訂數超過 200 萬筆。使用 SoftBank 5G／IIJ（NTT docomo）網路，支援熱點分享，吃到飽方案每日前 10 GB 可使用高速網路。商品頁面資訊確認日期：2026年11月6日。`,
  "zh-cn": `Klook eSIM：${KLOOK_ESIM_FROM} 起。这是商品页面在未选择套餐有效期和流量额度时显示的最低价格，页面未注明这一价格适用的具体套餐。用户评分为 4.6（超过 5 万条评价），累计预订次数已超过 200 万次。使用 SoftBank 5G／IIJ（docomo）网络，支持热点共享，无限流量套餐每天前 10 GB 为高速流量。商品信息核实日期：2026年11月6日。`,
  th: `Klook eSIM มีราคาเริ่มต้นที่ ${KLOOK_ESIM_FROM} เป็นราคาที่แสดงก่อนเลือกระยะเวลาใช้งานและปริมาณข้อมูลอินเทอร์เน็ต จึงยังไม่ทราบว่าราคาดังกล่าวเป็นราคาของแพ็กเกจใด มีคะแนนรีวิว 4.6 จากรีวิวมากกว่า 50,000 รายการ และมียอดจองมากกว่า 2 ล้านครั้ง ใช้เครือข่าย SoftBank 5G / IIJ (Docomo) และรองรับการแชร์อินเทอร์เน็ต แพ็กเกจแบบไม่จำกัดใช้อินเทอร์เน็ตความเร็วสูงได้สูงสุด 10 GB ต่อวัน ตรวจสอบข้อมูลจากหน้ารายละเอียดแพ็กเกจเมื่อ 6 พ.ย. 2026`,
};
