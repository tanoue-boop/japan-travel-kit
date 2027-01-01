import { useRouter } from "next/router";
import { useComponentLocale } from "./componentLocale";
import KlookLink from "./KlookLink";
import JwCouponNote from "./JwCouponNote";
import { pageTag } from "../lib/esim-placement";
import { formatUsd } from "../lib/esim-prices";
import { JW_ESIM_PLANS_URL, JW_REL, jwEsim5g } from "../lib/japan-wireless";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import type { Locale } from "../lib/i18n";
import styles from "../styles/EsimBuyBlocks.module.css";

/**
 * Three buttons directly under the price tables of /guides/esim/japan-esim-price-tracker and its
 * four editions (task jtk-20261217-R03): Simbye with the discount code first, then Klook eSIM, then
 * Japan Wireless eSIM with the reader coupon (JwCouponNote reads it from lib/partners.ts).
 * No Klook price: Klook's from-price names no plan. The Japan Wireless 7-day 5G unlimited price is
 * lib/japan-wireless.ts's (choosePlan, read 10 Dec 2026).
 */
export const PRICE_CTA_PLACEMENT = "price-tracker-ctas";

type Copy = {
  lead: string;
  simbye: (code: string, percent: number) => string;
  simbyeCta: string;
  klook: string;
  klookCta: string;
  jw: (price: string) => string;
  jwCta: string;
  note: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    lead: "Buy at these prices:",
    simbye: (c, p) => `Simbye — code ${c} takes ${p}% off every eSIM plan at checkout.`,
    simbyeCta: "Get Simbye with the code →",
    klook: "Klook eSIM — keep it with your other Klook bookings; days and data are chosen on Klook.",
    klookCta: "Check Klook eSIM →",
    jw: (p) => `Japan Wireless eSIM — 5G unlimited on KDDI, 7 days ${p}.`,
    jwCta: "Japan Wireless eSIM →",
    note: "Affiliate links: we may earn a commission at no extra cost to you.",
  },
  "zh-tw": {
    lead: "購買方案：",
    simbye: (c, p) => `Simbye：結帳時輸入折扣碼 ${c}，所有 eSIM 方案皆可享有 ${p}% 折扣。`,
    simbyeCta: "使用折扣碼購買 Simbye →",
    klook: "Klook eSIM：可與其他 Klook 訂單一起管理，可在 Klook 選擇使用天數及流量方案。",
    klookCta: "查看 Klook eSIM →",
    jw: (p) => `Japan Wireless eSIM：KDDI 5G 網路吃到飽，7 天 ${p}。`,
    jwCta: "查看 Japan Wireless eSIM →",
    note: "以上為聯盟行銷連結，您無須因此支付額外費用，我們可能獲得分潤。",
  },
  "zh-cn": {
    lead: "购买套餐：",
    simbye: (c, p) => `Simbye：付款时输入优惠码 ${c}，所有 eSIM 套餐均可享受 ${p}% 折扣。`,
    simbyeCta: "使用优惠码购买 Simbye eSIM →",
    klook: "Klook eSIM：可通过同一个 Klook 账号管理 eSIM 和其他订单，可在 Klook 上选择套餐有效天数及流量额度。",
    klookCta: "查看 Klook eSIM →",
    jw: (p) => `Japan Wireless eSIM：KDDI 5G 无限流量，7 天 ${p}。`,
    jwCta: "查看 Japan Wireless eSIM →",
    note: "以上均为推广联盟链接，你无需支付额外费用，我们可能获得佣金。",
  },
  ko: {
    lead: "이 가격으로 구매하기:",
    simbye: (c, p) => `Simbye — 결제 시 코드 ${c}을 입력하면 모든 eSIM 요금제 ${p}% 할인.`,
    simbyeCta: "할인 코드로 Simbye 구매하기 →",
    klook: "클룩 eSIM — 다른 클룩 예약과 함께 관리할 수 있으며, 이용 기간과 데이터 용량은 클룩에서 선택할 수 있습니다.",
    klookCta: "클룩 eSIM 보기 →",
    jw: (p) => `Japan Wireless eSIM — KDDI 5G 무제한, 7일 ${p}.`,
    jwCta: "Japan Wireless eSIM 보기 →",
    note: "제휴 링크입니다. 이용자에게 추가 비용은 발생하지 않으며, 저희는 제휴 수수료를 받을 수 있습니다.",
  },
  th: {
    lead: "ซื้อในราคานี้:",
    simbye: (c, p) => `Simbye — กรอกรหัส ${c} ขณะชำระเงิน เพื่อรับส่วนลด ${p}% สำหรับแพ็กเกจ eSIM ทุกแพ็กเกจ`,
    simbyeCta: "ซื้อ eSIM ของ Simbye พร้อมโค้ดส่วนลด →",
    klook: "Klook eSIM — จัดการ eSIM และการจองอื่น ๆ ได้ในบัญชี Klook เดียวกัน เลือกจำนวนวันและปริมาณข้อมูลอินเทอร์เน็ตบน Klook",
    klookCta: "ดู Klook eSIM →",
    jw: (p) => `Japan Wireless eSIM — ใช้อินเทอร์เน็ต 5G ได้ไม่จำกัดผ่านเครือข่าย KDDI เป็นเวลา 7 วัน ราคา ${p}`,
    jwCta: "ดู Japan Wireless eSIM →",
    note: "ลิงก์เหล่านี้เป็นลิงก์พันธมิตร เราอาจได้รับค่าคอมมิชชันโดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ",
  },
};

/**
 * `placement` and `lead` let another page reuse the same three buttons under its own tables
 * (how-to-set-up-esim-japan, task jtk-20261218-R02); the price tracker passes neither.
 */
export default function EsimPriceCtas({ placement = PRICE_CTA_PLACEMENT, lead }: { placement?: string; lead?: string } = {}) {
  const locale = useComponentLocale();
  const route = useRouter().pathname;
  const t = COPY[locale] ?? COPY.en;
  const jw7 = jwEsim5g(7);
  return (
    <aside className={styles.card} data-placement={placement} data-cta={placement}>
      <p className={styles.cardTitle}>{lead ?? t.lead}</p>
      <div className={styles.choices}>
        <div className={styles.choice}>
          <p className={styles.choiceText}>
            <strong>{t.simbye(SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT)}</strong>
          </p>
          <a href={simbyeTrackedUrl(placement, pageTag(route))} className={styles.buy} target="_blank" rel="sponsored nofollow noopener">
            {t.simbyeCta}
          </a>
        </div>
        <div className={styles.choice}>
          <p className={styles.choiceText}>{t.klook}</p>
          <KlookLink
            href={locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale)}
            adPlacement={placement}
            className={styles.buySecondary}
            target="_blank"
            rel="sponsored nofollow noopener"
          >
            {t.klookCta}
          </KlookLink>
        </div>
        <div className={styles.choice}>
          <p className={styles.choiceText}>{t.jw(jw7 ? formatUsd(jw7.usd) : "")}</p>
          <JwCouponNote locale={locale} product="esim" inline />
          <a href={JW_ESIM_PLANS_URL} className={styles.buySecondary} target="_blank" rel={JW_REL}>
            {t.jwCta}
          </a>
        </div>
      </div>
      <p className={styles.note}>{t.note}</p>
    </aside>
  );
}
