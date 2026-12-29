import type { TranslatedLocale } from "../lib/i18n";

/**
 * The fixed words of components/FxFeeComparison.tsx in the four translated editions
 * (added 2026-12-29, task jtk-20261229-TR01, for the translated currency-exchange-japan
 * pages). The English tool is unchanged: it renders its own strings and data/fx-fees.json
 * as before. Every figure (fees, spreads, allowances, ¥220, reference rates) still comes
 * from data/fx-fees.json; only the words around them are here.
 *
 * Method guide links: a translated edition where one exists (best-travel-card-japan,
 * currency-exchange-japan), otherwise the English guide with hrefLang="en" and the
 * edition's English mark in the label.
 */

export type FxMethodWords = { name: string; desc: string; guideLabel: string };

export type FxCopy = {
  toolLabel: string;
  title: string;
  asOf: (month: string) => string;
  amount: string;
  currency: string;
  weekend: string;
  rate: string;
  hint: string;
  headline: (best: string, yen: string, home: string) => string;
  sub: (worst: string, spread: string, spreadHome: string, worstPct: string, bestPct: string) => string;
  bestTag: string;
  worstTag: string;
  lose: (yen: string, pct: string) => string;
  links: [string, string, string];
  note: string;
  loseNote: string;
  notAdvice: string;
  /** Keyed by the method id in data/fx-fees.json. */
  methods: Record<string, FxMethodWords>;
};

/** Guides that have an edition of their own; every other guide link stays English. */
export const FX_TRANSLATED_GUIDES = new Set(["/guides/money/best-travel-card-japan", "/guides/money/currency-exchange-japan"]);

export const FX_COPY: Record<TranslatedLocale, FxCopy> = {
  ko: {
    toolLabel: "계산 도구",
    title: "실제로 받는 엔화는 얼마일까?",
    asOf: (month) => `수수료 기준 ${month}`,
    amount: "환전할 금액",
    currency: "보유 통화",
    weekend: "주말에 환전(Revolut은 약 1% 추가)",
    rate: "중간 환율(수정 가능)",
    hint: "참고용입니다. 오늘의 환율은 Google에서 확인하세요. 이 값은 엔화 금액에만 반영되며 순위는 바뀌지 않습니다.",
    headline: (best, yen, home) => `가장 많이 받는 방법은 ${best}입니다. ${home}로 ${yen}을 받습니다.`,
    sub: (worst, spread, spreadHome, worstPct, bestPct) =>
      `같은 금액이면 가장 불리한 방법인 ${worst}보다 ${spread}(${spreadHome}) 더 받습니다. 손실률은 ${worst} 약 ${worstPct}%, 이 방법 약 ${bestPct}%입니다.`,
    bestTag: "가장 유리",
    worstTag: "가장 불리",
    lose: (yen, pct) => `손실 ${yen}(${pct}%)`,
    links: ["Wise 카드 리뷰(영어) →", "Revolut 카드 리뷰(영어) →", "일본 여행 카드 추천 →"],
    note:
      "2026년 9월 기준의 일반적인 공개 수수료입니다. 카드 수수료는 플랜과 계좌를 개설한 국가에 따라 다르고, 환전소의 환율 차이는 장소와 날짜에 따라 다릅니다. 참고용 중간 환율은 도구에서 수정할 수 있으며, 엔화 금액에만 영향을 주고 비율 비교에는 영향을 주지 않습니다.",
    loseNote: "'손실'은 받는 금액과 수수료 없이 중간 환율로 바꿨을 때 받는 금액의 차이입니다.",
    notAdvice: "본 가이드는 금융 자문을 제공하지 않습니다.",
    methods: {
      wise: {
        name: "Wise 카드",
        desc: "중간 환율이 적용되며, 소액의 환전 수수료가 별도로 명시됩니다(통화마다 다름).",
        guideLabel: "일본에서 Wise 카드(영어)",
      },
      revolut: {
        name: "Revolut(Standard 플랜)",
        desc: "평일에는 플랜의 월 한도까지 수수료 없이 은행 간 환율이 적용되고, 한도를 넘으면 약 1%, 주말에는 약 1%가 추가됩니다.",
        guideLabel: "일본에서 Revolut 카드(영어)",
      },
      "credit-card": {
        name: "일반 은행 신용카드·체크카드",
        desc: "Visa·Mastercard 네트워크 환율(중간 환율에 가까움)에 약 3%의 해외 결제 수수료가 붙습니다.",
        guideLabel: "일본 여행 카드 추천",
      },
      "atm-home-bank": {
        name: "일반 은행 카드로 일본 ATM 출금",
        desc: "세븐일레븐·유초은행 ATM: 해외 이용 수수료(약 3%), 건당 정액 출금 수수료, ATM 수수료 ¥220이 붙습니다.",
        guideLabel: "일본 ATM 가이드(영어)",
      },
      "city-exchange": {
        name: "시내 환전소(도쿄·오사카)",
        desc: "신주쿠, 긴자, 난바 주변 등 환전소 간 경쟁이 활발한 시내 지역의 환전소입니다. 약 2~3%의 환전 마진이 환율에 반영되어 있습니다.",
        guideLabel: "일본 현금 vs 카드(영어)",
      },
      "airport-exchange": {
        name: "공항 환전소",
        desc: "나리타·하네다·간사이 공항 환전소입니다. 편의성의 대가로 5~7%의 환전 마진이 환율에 반영되어 있습니다.",
        guideLabel: "환전하지 말아야 할 곳",
      },
    },
  },
  "zh-tw": {
    toolLabel: "試算工具",
    title: "實際能換到多少日幣？",
    asOf: (month) => `手續費資料：${month}`,
    amount: "換匯金額",
    currency: "原持有幣別",
    weekend: "在週末換匯（Revolut 加收約 1%）",
    rate: "中間匯率（可修改）",
    hint: "僅供參考，當天匯率請透過 Google 查詢。此數值只影響日幣金額，不影響排名。",
    headline: (best, yen, home) => `換到最多的是 ${best}：${home} 可換 ${yen}`,
    sub: (worst, spread, spreadHome, worstPct, bestPct) =>
      `同樣的金額，比 ${worst} 多 ${spread}（${spreadHome}）；兩者的換匯損失分別約為 ${worstPct}% 與 ${bestPct}%。`,
    bestTag: "最划算",
    worstTag: "最不划算",
    lose: (yen, pct) => `損失 ${yen}（${pct}%）`,
    links: ["Wise 卡評測（英文）→", "Revolut 卡評測（英文）→", "日本旅遊信用卡推薦 →"],
    note:
      "以 2026 年 9 月公開的一般手續費資料為準。卡片手續費依方案與帳戶註冊國家而異；外幣兌換處的匯差依地點與日期而異。參考中間匯率可在工具中修改，只影響日幣金額，不影響百分比比較。",
    loseNote: "「損失」是指實際兌換金額與按中間匯率、零手續費換匯時可取得金額之間的差額。",
    notAdvice: "本工具不構成財務建議。",
    methods: {
      wise: {
        name: "Wise 卡",
        desc: "中間匯率，另收金額明確的小額換匯手續費（依貨幣而異）。",
        guideLabel: "在日本使用 Wise 卡（英文）",
      },
      revolut: {
        name: "Revolut（Standard 方案）",
        desc: "平日在方案的每月額度內以銀行間匯率換匯、不收手續費；超過額度約 1%，週末另加約 1%。",
        guideLabel: "在日本使用 Revolut 卡（英文）",
      },
      "credit-card": {
        name: "一般銀行信用卡／簽帳金融卡",
        desc: "Visa／Mastercard 國際發卡組織匯率（接近中間匯率），加上約 3% 的國外交易服務費。",
        guideLabel: "日本旅遊信用卡推薦",
      },
      "atm-home-bank": {
        name: "用一般銀行卡在日本 ATM 提領",
        desc: "7-Eleven／日本郵政銀行 ATM：約 3% 國外手續費＋發卡銀行的固定提領手續費＋ATM 的 ¥220 手續費。",
        guideLabel: "日本 ATM 攻略（英文）",
      },
      "city-exchange": {
        name: "市區外幣兌換處（東京／大阪）",
        desc: "新宿、銀座、難波等兌換處競爭激烈的市區，匯率內含約 2～3% 的匯差。",
        guideLabel: "日本現金與信用卡比較（英文）",
      },
      "airport-exchange": {
        name: "機場外幣兌換櫃檯",
        desc: "成田／羽田／關西機場櫃檯：方便的代價是匯率內含 5～7% 的匯差。",
        guideLabel: "應避免的換匯地點",
      },
    },
  },
  "zh-cn": {
    toolLabel: "计算工具",
    title: "实际能换到多少日元？",
    asOf: (month) => `手续费数据：${month}`,
    amount: "兑换金额",
    currency: "原币种",
    weekend: "在周末兑换（Revolut 加收约 1%）",
    rate: "中间汇率（可修改）",
    hint: "仅供参考，当天汇率请用 Google 查询。该汇率仅影响换算后的日元金额，不影响排名。",
    headline: (best, yen, home) => `可兑换日元金额最多的方式：${best}，${home} 可换 ${yen}`,
    sub: (worst, spread, spreadHome, worstPct, bestPct) =>
      `同样的金额，比 ${worst} 多 ${spread}（${spreadHome}）；两者的损失分别约为 ${worstPct}% 和 ${bestPct}%。`,
    bestTag: "最划算",
    worstTag: "最不划算",
    lose: (yen, pct) => `损失 ${yen}（${pct}%）`,
    links: ["Wise 卡评测（英文）→", "Revolut 卡评测（英文）→", "日本旅游银行卡推荐 →"],
    note:
      "以 2026 年 9 月一般公开的手续费为准。银行卡手续费取决于套餐和账户注册国家；兑换点的汇差因地点和日期而异。参考中间汇率可以在工具中修改，只影响日元金额，不影响百分比比较。",
    loseNote: "“损失”是实际换到的金额与按中间汇率且免手续费兑换时可获得金额之间的差额。",
    notAdvice: "本工具不构成财务建议。",
    methods: {
      wise: {
        name: "Wise 卡",
        desc: "中间汇率，加上金额较低且明确列出的换汇手续费（因货币而异）。",
        guideLabel: "在日本使用 Wise 卡（英文）",
      },
      revolut: {
        name: "Revolut（Standard 套餐）",
        desc: "工作日在套餐每月额度内按银行间汇率兑换、不收手续费；超过额度约 1%，周末另加约 1%。",
        guideLabel: "在日本使用 Revolut 卡（英文）",
      },
      "credit-card": {
        name: "普通银行信用卡／借记卡",
        desc: "Visa／Mastercard 国际卡组织汇率（接近中间汇率），加上约 3% 的境外交易手续费。",
        guideLabel: "日本旅游银行卡推荐",
      },
      "atm-home-bank": {
        name: "用普通银行卡在日本 ATM 取现",
        desc: "7-Eleven／日本邮储银行 ATM：约 3% 的境外交易手续费＋发卡行的固定取现手续费＋ATM 的 ¥220 手续费。",
        guideLabel: "日本 ATM 攻略（英文）",
      },
      "city-exchange": {
        name: "市区兑换点（东京／大阪）",
        desc: "新宿、银座、难波等竞争较为激烈的市区外币兑换点，汇率中包含约 2～3% 的兑换成本。",
        guideLabel: "日本现金与银行卡对比（英文）",
      },
      "airport-exchange": {
        name: "机场兑换柜台",
        desc: "成田／羽田／关西机场柜台：虽然兑换方便，但汇率中包含 5～7% 的兑换成本。",
        guideLabel: "不建议换钱的地方",
      },
    },
  },
  th: {
    toolLabel: "เครื่องมือคำนวณ",
    title: "จะได้เงินเยนจริงเท่าไหร่?",
    asOf: (month) => `ค่าธรรมเนียม ณ ${month}`,
    amount: "จำนวนเงินที่จะแลก",
    currency: "สกุลเงินของคุณ",
    weekend: "แลกในวันเสาร์-อาทิตย์ (Revolut บวกเพิ่มประมาณ 1%)",
    rate: "อัตราแลกเปลี่ยนกลาง (ปรับค่าได้)",
    hint: "ใช้อ้างอิงเท่านั้น ตรวจสอบอัตราแลกเปลี่ยนของวันนี้ใน Google ค่านี้มีผลเฉพาะจำนวนเงินเยนที่ได้รับ ไม่ส่งผลต่อการจัดอันดับ",
    headline: (best, yen, home) => `${best} ได้เงินเยนมากที่สุด: ${home} ได้ ${yen}`,
    sub: (worst, spread, spreadHome, worstPct, bestPct) =>
      `เงินจำนวนเดียวกันได้เงินเยนมากกว่า ${worst} อยู่ ${spread} (${spreadHome}) โดย ${worst} เสียไปประมาณ ${worstPct}% ส่วนวิธีที่คุ้มที่สุดเสียไปประมาณ ${bestPct}%`,
    bestTag: "คุ้มที่สุด",
    worstTag: "คุ้มน้อยที่สุด",
    lose: (yen, pct) => `เสีย ${yen} (${pct}%)`,
    links: ["รีวิวบัตร Wise (ภาษาอังกฤษ) →", "รีวิวบัตร Revolut (ภาษาอังกฤษ) →", "บัตรเที่ยวญี่ปุ่น บัตรไหนดี →"],
    note:
      "ค่าธรรมเนียมทั่วไปตามข้อมูลที่ประกาศ ณ เดือนกันยายน 2026 ค่าธรรมเนียมบัตรขึ้นอยู่กับแพ็กเกจและประเทศที่เปิดบัญชี ส่วนต่างอัตราแลกเปลี่ยนของร้านแลกเงินแตกต่างกันตามสถานที่และวัน อัตราแลกเปลี่ยนกลางอ้างอิงปรับค่าได้ในเครื่องมือ และมีผลเฉพาะจำนวนเงินเยนที่ได้รับ ไม่มีผลกับการเปรียบเทียบเป็นเปอร์เซ็นต์",
    loseNote: "“เสีย” คือส่วนต่างระหว่างเงินที่ได้รับจริงกับเงินที่จะได้ที่อัตราแลกเปลี่ยนกลางโดยไม่มีค่าธรรมเนียม",
    notAdvice: "ไม่ใช่คำแนะนำทางการเงิน",
    methods: {
      wise: {
        name: "บัตร Wise",
        desc: "อัตราแลกเปลี่ยนกลาง บวกค่าธรรมเนียมแลกเงินเล็กน้อยที่แจ้งชัดเจน (แตกต่างตามสกุลเงิน)",
        guideLabel: "บัตร Wise ในญี่ปุ่น (ภาษาอังกฤษ)",
      },
      revolut: {
        name: "Revolut (แพ็กเกจ Standard)",
        desc: "วันธรรมดาใช้อัตราระหว่างธนาคารโดยไม่มีค่าธรรมเนียมจนถึงวงเงินรายเดือนของแพ็กเกจ หากเกินวงเงิน จะคิดค่าธรรมเนียมประมาณ 1% และวันเสาร์-อาทิตย์บวกเพิ่มประมาณ 1%",
        guideLabel: "บัตร Revolut ในญี่ปุ่น (ภาษาอังกฤษ)",
      },
      "credit-card": {
        name: "บัตรเครดิต / เดบิตของธนาคารทั่วไป",
        desc: "อัตราของเครือข่าย Visa / Mastercard (ใกล้อัตราแลกเปลี่ยนกลาง) บวกค่าธรรมเนียมธุรกรรมต่างประเทศประมาณ 3%",
        guideLabel: "บัตรเที่ยวญี่ปุ่น บัตรไหนดี",
      },
      "atm-home-bank": {
        name: "ถอนเงินจากตู้ ATM ญี่ปุ่นด้วยบัตรธนาคารทั่วไป",
        desc: "ตู้ ATM ของ 7-Eleven / Japan Post: ค่าธรรมเนียมการทำธุรกรรมต่างประเทศประมาณ 3% + ค่าธรรมเนียมถอนเงินแบบคงที่ของธนาคาร + ค่าธรรมเนียมตู้ ¥220",
        guideLabel: "คู่มือ ATM ในญี่ปุ่น (ภาษาอังกฤษ)",
      },
      "city-exchange": {
        name: "ร้านแลกเงินในเมือง (โตเกียว / โอซาก้า)",
        desc: "ร้านแลกเงินในเมืองที่เสนออัตราแลกเปลี่ยนที่แข่งขันได้ (เช่น แถวชินจูกุ กินซ่า นัมบะ) มีส่วนต่างประมาณ 2–3% รวมอยู่ในอัตราแลกเปลี่ยน",
        guideLabel: "เงินสดหรือบัตรในญี่ปุ่น (ภาษาอังกฤษ)",
      },
      "airport-exchange": {
        name: "เคาน์เตอร์แลกเงินที่สนามบิน",
        desc: "เคาน์เตอร์ที่นาริตะ / ฮาเนดะ / คันไซ สะดวก แต่มีต้นทุนแฝงในอัตราแลกเปลี่ยน 5–7%",
        guideLabel: "จุดแลกเงินที่ควรหลีกเลี่ยง",
      },
    },
  },
};
