import { useRouter } from "next/router";
import { useComponentLocale } from "./componentLocale";
import KlookLink from "./KlookLink";
import { ESIM_PLACEMENT, pageTag } from "../lib/esim-placement";
import { cheapestPlan, formatUsd, latestCheckedAt, pricesCheckedLabel, siteCheapest } from "../lib/esim-prices";
import { dateLabel, type Locale } from "../lib/i18n";
import { KLOOK_ESIM_FACTS } from "../lib/klook-esim-facts";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import styles from "../styles/EsimBuyBlocks.module.css";

/**
 * "Your eSIM" card, directly after the booking button on a ticket page, for the reader
 * who has just decided to buy and still needs data in Japan.
 *
 * Two choices in commission order: Simbye (25%) with its cheapest plan, then Klook eSIM
 * (20%). The Klook side quotes the listing's facts from lib/klook-esim-facts.ts. Its
 * US$1.05 is a from-price that names no plan, so Simbye's tag says "confirmed plan" and
 * no plan-by-plan price is written for Klook.
 *
 * Words live here once per language. Which language comes from the route.
 *
 * On a guide with no booking to follow, a page passes `lead`: its own one-line title.
 * The eyebrow and intro then drop the booking and ticket wording.
 */
type Copy = {
  eyebrow: string;
  guideEyebrow: string;
  title: string;
  intro: string;
  guideIntro: string;
  lowest: string;
  simbyeFrom: string;
  simbyeCode: string;
  simbyeCta: string;
  klookTag: string;
  klookCta: string;
  note: string;
  /** "{n} days" in a plan name, in this language. */
  days: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    eyebrow: "Next, after your booking",
    title: "Get your Japan eSIM sorted before you fly",
    intro:
      "Set it up by QR code before you leave and it works as soon as you land, so your ticket, maps and train times are on your phone from the airport.",
    guideEyebrow: "Mobile data for Japan",
    guideIntro:
      "Set it up by QR code before you leave and it works as soon as you land, so maps and train times are on your phone from the airport.",
    lowest: "Lowest confirmed plan price",
    simbyeFrom: "From {price} ({plan})",
    simbyeCode: "{discounted} with code {code}, {percent}% off",
    simbyeCta: "Get Simbye from {price} →",
    klookTag: "Keep it with your Klook bookings",
    klookCta: "Check Klook eSIM →",
    note: "Affiliate links: we may earn a commission at no extra cost to you. Simbye price checked {date}. Klook's from-price names no plan, so the two are not compared like for like.",
    days: "{n} days",
  },
  "zh-tw": {
    eyebrow: "完成預訂後",
    title: "出發前先準備好日本 eSIM",
    intro: "出發前掃描 QR Code 完成設定，抵達後馬上就能上網。抵達機場後，就能用手機查詢門票、地圖與電車時刻表。",
    guideEyebrow: "日本行動上網",
    guideIntro: "出發前掃描 QR Code 完成設定，抵達後馬上就能上網。從抵達機場開始，就能用手機查地圖和電車時刻表。",
    lowest: "在我們查詢的所有方案中，價格最低",
    simbyeFrom: "{price} 起（{plan}）",
    simbyeCode: "輸入折扣碼 {code} 可享 {percent}% 折扣，折扣後價格為 {discounted}",
    simbyeCta: "查看 Simbye，{price} 起 →",
    klookTag: "可與其他 Klook 訂單一起管理",
    klookCta: "查看 Klook eSIM →",
    note: "以上為聯盟行銷連結，我們可能因此獲得佣金，但您不需支付任何額外費用。Simbye 價格確認日期：{date}。Klook 未註明最低價格適用的方案，因此無法以相同方案條件比較兩者的價格。",
    days: "{n} 天",
  },
  "zh-cn": {
    eyebrow: "订好票后",
    title: "别忘了在出发前准备日本 eSIM",
    intro: "出发前扫描二维码完成设置，抵达日本后马上就能上网。抵达日本机场后，就可以用手机查看电子门票、地图和列车时刻表。",
    guideEyebrow: "日本手机上网",
    guideIntro: "出发前扫描二维码完成设置，抵达日本后马上就能上网。抵达日本机场后，就可以用手机查看地图和列车时刻表。",
    lowest: "已核实的套餐中价格最低",
    simbyeFrom: "{price} 起（{plan}）",
    simbyeCode: "输入优惠码 {code} 可享受 {percent}% 折扣：{discounted}",
    simbyeCta: "查看 Simbye，{price} 起 →",
    klookTag: "可与其他 Klook 订单在同一账号下统一管理",
    klookCta: "查看 Klook eSIM →",
    note: "以上部分链接为推广联盟链接，我们可能获得佣金，但你无需支付任何额外费用。Simbye 价格核实日期：{date}。Klook 未注明最低价格对应的具体套餐，因此无法在相同条件下直接比较两者的价格。",
    days: "{n} 天",
  },
  ko: {
    eyebrow: "예약 후 준비할 것",
    title: "출국 전에 일본 eSIM도 준비하세요",
    intro: "출발 전에 QR 코드로 eSIM을 설치해 두면 도착하자마자 사용할 수 있습니다. 공항에 도착하자마자 휴대폰으로 티켓, 지도, 열차 시간표를 확인할 수 있습니다.",
    guideEyebrow: "일본 여행용 모바일 데이터",
    guideIntro: "출발 전에 QR 코드로 eSIM을 설치해 두면 도착하자마자 쓸 수 있습니다. 공항에 도착하자마자 휴대폰으로 지도와 열차 시간표를 확인할 수 있습니다.",
    lowest: "확인한 요금제 중 가장 저렴한 상품",
    simbyeFrom: "{price}부터 ({plan})",
    simbyeCode: "코드 {code} 입력 시 {percent}% 할인: {discounted}",
    simbyeCta: "Simbye 요금제 보기({price}부터) →",
    klookTag: "클룩에서 예약한 다른 상품과 함께 관리할 수 있습니다",
    klookCta: "클룩 eSIM 보기 →",
    note: "제휴 링크입니다. 이용자에게 추가 비용은 발생하지 않으며, 저희는 제휴 수수료를 받을 수 있습니다. Simbye 요금 확인일: {date}. 클룩의 최저 가격이 어떤 요금제에 적용되는지 표시되지 않아 같은 조건으로 비교할 수 없습니다.",
    days: "{n}일",
  },
  th: {
    eyebrow: "หลังจองเสร็จ",
    title: "เตรียม eSIM ญี่ปุ่นให้พร้อมก่อนออกเดินทาง",
    intro: "สแกน QR Code เพื่อติดตั้ง eSIM ก่อนออกเดินทาง แล้วเริ่มใช้งานได้ทันทีเมื่อเดินทางถึงญี่ปุ่น ดูตั๋ว แผนที่ และตารางรถไฟผ่านมือถือได้ทันทีที่เดินทางถึงสนามบิน",
    guideEyebrow: "อินเทอร์เน็ตมือถือในญี่ปุ่น",
    guideIntro: "สแกน QR Code เพื่อติดตั้ง eSIM ก่อนออกเดินทาง แล้วเริ่มใช้งานได้ทันทีเมื่อเดินทางถึงญี่ปุ่น ดูทั้งแผนที่และตารางเวลารถไฟบนมือถือได้ตั้งแต่อยู่ที่สนามบิน",
    lowest: "แพ็กเกจที่มีราคาถูกที่สุดจากข้อมูลที่เราตรวจสอบ",
    simbyeFrom: "เริ่ม {price} ({plan})",
    simbyeCode: "กรอกรหัส {code} เพื่อรับส่วนลด {percent}% เหลือ {discounted}",
    simbyeCta: "ดูแพ็กเกจ Simbye ราคาเริ่มต้น {price} →",
    klookTag: "จัดการ eSIM และการจองอื่น ๆ ได้ผ่านบัญชี Klook เดียวกัน",
    klookCta: "ดู Klook eSIM →",
    note: "ลิงก์เหล่านี้เป็นลิงก์พันธมิตร เราอาจได้รับค่าคอมมิชชันโดยคุณไม่ต้องจ่ายเพิ่ม ตรวจสอบราคา Simbye เมื่อ {date} ราคาเริ่มต้นที่แสดงบน Klook ยังไม่ได้ระบุว่าเป็นราคาของแพ็กเกจใด จึงไม่สามารถเปรียบเทียบราคาภายใต้เงื่อนไขเดียวกันได้",
    days: "{n} วัน",
  },
};

export default function BookingEsimCard({ lead }: { lead?: string }) {
  const locale = useComponentLocale();
  const route = useRouter().pathname;
  const copy = COPY[locale];
  const plan = cheapestPlan("simbye");
  if (!plan?.discountedUsd) return null;

  const price = formatUsd(plan.priceUsd);
  const planName = plan.name.replace(/(\d+) days?/, (_, n) => copy.days.replace("{n}", n)).replace(" / ", locale === "zh-tw" ? "／" : " / ");
  const checkedAt = latestCheckedAt()?.slice(0, 10);
  const checked = locale !== "en" && checkedAt ? dateLabel(checkedAt, locale) : pricesCheckedLabel();

  return (
    <aside className={styles.card} data-placement={ESIM_PLACEMENT.bookingCard} data-cta="booking-esim-card">
      <span className={styles.label}>{lead ? copy.guideEyebrow : copy.eyebrow}</span>
      <p className={styles.cardTitle}>{lead ?? copy.title}</p>
      <p className={styles.cardIntro}>{lead ? copy.guideIntro : copy.intro}</p>
      <div className={styles.choices}>
        <div className={styles.choice}>
          <p className={styles.choiceName}>Simbye</p>
          {siteCheapest()?.providerId === "simbye" && <p className={styles.choiceTag}>{copy.lowest}</p>}
          <p className={styles.choiceText}>{copy.simbyeFrom.replace("{price}", price).replace("{plan}", planName)}</p>
          <p className={styles.choiceText}>
            <strong>
              {copy.simbyeCode
                .replace("{discounted}", formatUsd(plan.discountedUsd))
                .replace("{code}", SIMBYE_DISCOUNT_CODE)
                .replace("{percent}", String(SIMBYE_DISCOUNT_PERCENT))}
            </strong>
          </p>
          <a
            href={simbyeTrackedUrl(ESIM_PLACEMENT.bookingCard, pageTag(route))}
            className={styles.buy}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            {copy.simbyeCta.replace("{price}", price)}
          </a>
        </div>
        <div className={styles.choice}>
          <p className={styles.choiceName}>Klook eSIM</p>
          <p className={styles.choiceTag}>{copy.klookTag}</p>
          <p className={styles.choiceText}>{KLOOK_ESIM_FACTS[locale]}</p>
          <KlookLink
            href={locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale)}
            adPlacement={ESIM_PLACEMENT.bookingCard}
            className={styles.buySecondary}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            {copy.klookCta}
          </KlookLink>
        </div>
      </div>
      <p className={styles.note}>{copy.note.replace("{date}", checked)}</p>
    </aside>
  );
}
