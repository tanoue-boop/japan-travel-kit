import { useState, type ReactNode } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import KlookLink from "./KlookLink";
import { useComponentLocale } from "./componentLocale";
import { figures } from "./EsimUnlimitedIntl";
import { airaloTrackedUrl, ESIM_PLACEMENT, pageTag } from "../lib/esim-placement";
import { cheapestCovering, formatUsd, latestCheckedAt, pricesCheckedLabel } from "../lib/esim-prices";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { localGuide } from "../lib/attraction-prices-l10n";
import { dateLabel, type Locale } from "../lib/i18n";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import styles from "../styles/EsimBuyBlocks.module.css";

const DAY_CHOICES = [3, 5, 7, 10, 14, 30];
const PLACEMENT = ESIM_PLACEMENT.daysTable;
const DATA_PLANS = "/guides/esim/japan-esim-data-plans";

type Copy = {
  heading: string;
  daysAria: string;
  day: (n: number) => string;
  headers: (days: number) => [string, string, string, string];
  withCode: string;
  simbyeCta: string;
  klookName: string;
  klookPlan: string;
  klookPrice: string;
  klookCta: string;
  airaloCta: string;
  code: (code: ReactNode, percent: number) => ReactNode;
  /** The note, with the data-plans link text, the link itself and the checked date. */
  note: (link: ReactNode, checked: string) => ReactNode;
  linkText: string;
};

/**
 * Fixed words in each language. The English entry is the text this block rendered before the
 * translated editions of how-to-set-up-esim-japan (task jtk-20261230-TR02) placed it on /ko,
 * /zh-tw, /zh-cn and /th; English pages render exactly what they did.
 */
const COPY: Record<Locale, Copy> = {
  en: {
    heading: "Cheapest Japan eSIM for your trip",
    daysAria: "Trip length in days",
    day: (n) => `${n} days`,
    headers: (d) => ["eSIM", `Cheapest plan for ${d} days`, "Price", "Buy"],
    withCode: "with code",
    simbyeCta: "Get Simbye →",
    klookName: "Klook eSIM",
    klookPlan: "Choose days and data on the listing",
    klookPrice: klookEsim.priceUnknownLabel,
    klookCta: "Check Klook eSIM →",
    airaloCta: "Get Airalo →",
    code: (c, p) => (
      <>
        Code {c} takes {p}% off any Simbye eSIM plan. The Simbye button applies it for you.
      </>
    ),
    linkText: "how much data you need",
    note: (link, checked) => (
      <>
        Each row is the lowest-priced plan that lasts the whole trip, which is often a small one. Plan on 0.5 to 1 GB a
        day and see {link}. Affiliate links. Prices checked {checked}; Klook prices change by date, so no Klook price is
        shown.
      </>
    ),
  },
  ko: {
    heading: "여행 일수별 가장 저렴한 일본 eSIM",
    daysAria: "여행 일수",
    day: (n) => `${n}일`,
    headers: (d) => ["eSIM", `${d}일 최저가 요금제`, "가격", "구매"],
    withCode: "코드 적용 시",
    simbyeCta: "Simbye 보기 →",
    klookName: "클룩 eSIM",
    klookPlan: "상품 페이지에서 일수와 데이터 용량 선택",
    klookPrice: "클룩에서 확인",
    klookCta: "클룩 eSIM 보기 →",
    airaloCta: "에어알로 보기 →",
    code: (c, p) => <>코드 {c}을 입력하면 모든 Simbye eSIM 요금제가 {p}% 할인됩니다. Simbye 버튼을 누르면 코드가 자동으로 적용됩니다.</>,
    linkText: "필요한 데이터 용량",
    note: (link, checked) => (
      <>
        각 항목은 여행 기간 내내 쓸 수 있는 최저가 요금제를 표시했으며, 용량이 작은 요금제인 경우가 많습니다. 하루 0.5~1 GB를 기준으로 잡고{" "}
        {link}을 확인하세요. 제휴 링크입니다. 가격 {checked} 확인. 클룩 가격은 날짜에 따라 바뀌므로 표시하지 않습니다.
      </>
    ),
  },
  "zh-tw": {
    heading: "依旅行天數找最便宜的日本 eSIM",
    daysAria: "旅行天數",
    day: (n) => `${n} 天`,
    headers: (d) => ["eSIM", `${d} 天最便宜方案`, "價格", "購買"],
    withCode: "使用折扣碼",
    simbyeCta: "查看 Simbye →",
    klookName: "Klook eSIM",
    klookPlan: "在商品頁選擇天數與流量",
    klookPrice: "請至 Klook 查看",
    klookCta: "查看 Klook eSIM →",
    airaloCta: "查看 Airalo →",
    code: (c, p) => <>輸入折扣碼 {c}，所有 Simbye eSIM 方案享 {p}% 折扣；從 Simbye 按鈕前往會自動套用。</>,
    linkText: "需要多少流量",
    note: (link, checked) => (
      <>
        每一列是能用完整趟旅程的最便宜方案，通常容量較小。請以每天 0.5～1 GB 估算，並參考{link}。以上為聯盟連結。價格於 {checked}{" "}
        確認；Klook 價格依日期變動，因此不列出。
      </>
    ),
  },
  "zh-cn": {
    heading: "按旅行天数找最便宜的日本 eSIM",
    daysAria: "旅行天数",
    day: (n) => `${n} 天`,
    headers: (d) => ["eSIM", `${d} 天行程的最低价套餐`, "价格", "购买"],
    withCode: "使用优惠码",
    simbyeCta: "查看 Simbye →",
    klookName: "Klook eSIM",
    klookPlan: "在商品页面选择天数和流量",
    klookPrice: "请在 Klook 查看",
    klookCta: "查看 Klook eSIM →",
    airaloCta: "查看 Airalo →",
    code: (c, p) => <>输入优惠码 {c}，所有 Simbye eSIM 套餐 {p}% 折扣；点击 Simbye 按钮进入购买页面，优惠码将自动应用。</>,
    linkText: "需要多少流量",
    note: (link, checked) => (
      <>
        每一行是能覆盖整个行程的最便宜套餐，通常所含流量较少。按每天 0.5～1 GB 估算，并参考{link}。以上为推广联盟链接。价格于 {checked}{" "}
        确认；Klook 价格随日期变化，因此不列出。
      </>
    ),
  },
  th: {
    heading: "eSIM ญี่ปุ่นที่ถูกที่สุดตามจำนวนวันเดินทาง",
    daysAria: "จำนวนวันเดินทาง",
    day: (n) => `${n} วัน`,
    headers: (d) => ["eSIM", `แพ็กเกจราคาถูกที่สุดสำหรับการใช้งาน ${d} วัน`, "ราคา", "ซื้อ"],
    withCode: "เมื่อใช้โค้ด",
    simbyeCta: "ดู Simbye →",
    klookName: "Klook eSIM",
    klookPlan: "เลือกจำนวนวันและปริมาณอินเทอร์เน็ตในหน้าสินค้า",
    klookPrice: "ตรวจสอบที่ Klook",
    klookCta: "ดู Klook eSIM →",
    airaloCta: "ดู Airalo →",
    code: (c, p) => <>ใช้โค้ด {c} รับส่วนลด {p}% ทุกแพ็กเกจ eSIM ของ Simbye เมื่อกดปุ่ม Simbye ระบบจะใส่โค้ดให้อัตโนมัติ</>,
    linkText: "ต้องใช้อินเทอร์เน็ตเท่าไร",
    note: (link, checked) => (
      <>
        แต่ละแถวคือแพ็กเกจราคาต่ำสุดที่ใช้ได้ตลอดทริป ซึ่งมักมีปริมาณอินเทอร์เน็ตน้อย ควรเผื่อไว้วันละ 0.5–1 GB และดู {link} เป็นลิงก์พันธมิตร
        ตรวจสอบราคาเมื่อ {checked} ราคาของ Klook เปลี่ยนตามวันที่ จึงไม่ได้ระบุไว้ในตาราง
      </>
    ),
  },
};

/**
 * "Pick your days, see the cheapest plan, buy": the top of the pages read by someone
 * about to buy. Runs in commission order. Simbye and Airalo prices come from
 * data/esim-prices.json for the chosen length; the server renders `defaultDays`, so the
 * page's own answer is in the HTML. Klook has no price to show: see BookingEsimCard.
 * On a translated route the fixed words, plan names, Klook storefront and the data-plans
 * link follow the edition (useComponentLocale); the figures are the same.
 */
export default function EsimDaysTable({ defaultDays = 7 }: { defaultDays?: number }) {
  const [days, setDays] = useState(defaultDays);
  const locale = useComponentLocale();
  const tag = pageTag(useRouter().pathname);
  const simbye = cheapestCovering("simbye", days);
  const airalo = cheapestCovering("airalo", days);
  const t = COPY[locale] ?? COPY.en;
  const planName = (name: string) => (locale === "en" ? name : figures(locale).planName(name));
  const latest = latestCheckedAt();
  const checked = locale === "en" ? pricesCheckedLabel() : latest ? dateLabel(latest.slice(0, 10), locale) : "—";
  const dataPlans = locale === "en" ? { href: DATA_PLANS, english: false } : localGuide(DATA_PLANS, locale);
  const headers = t.headers(days);

  return (
    <section className={styles.block} data-placement={PLACEMENT}>
      <h2 className={styles.heading}>{t.heading}</h2>

      <div className={styles.days} role="group" aria-label={t.daysAria}>
        {DAY_CHOICES.map((d) => (
          <button
            key={d}
            type="button"
            className={`${styles.day} ${d === days ? styles.dayOn : ""}`}
            aria-pressed={d === days}
            onClick={() => setDays(d)}
          >
            {t.day(d)}
          </button>
        ))}
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={styles.seller}>Simbye</td>
            <td>{simbye ? planName(simbye.name) : "—"}</td>
            <td className={styles.price}>
              {simbye?.discountedUsd ? (
                <>
                  <s>{formatUsd(simbye.priceUsd)}</s> <strong>{formatUsd(simbye.discountedUsd)}</strong>
                  <span className={styles.withCode}>{t.withCode}</span>
                </>
              ) : (
                "—"
              )}
            </td>
            <td className={styles.buyCell}>
              <a href={simbyeTrackedUrl(PLACEMENT, tag)} className={styles.buy} target="_blank" rel="sponsored nofollow noopener">
                {t.simbyeCta}
              </a>
            </td>
          </tr>
          <tr>
            <td className={styles.seller}>{t.klookName}</td>
            <td>{t.klookPlan}</td>
            <td className={styles.price}>{t.klookPrice}</td>
            <td className={styles.buyCell}>
              <KlookLink
                href={locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale)}
                adPlacement={PLACEMENT}
                className={styles.buy}
                target="_blank"
                rel="sponsored nofollow noopener"
              >
                {t.klookCta}
              </KlookLink>
            </td>
          </tr>
          <tr>
            <td className={styles.seller}>Airalo</td>
            <td>{airalo ? planName(airalo.name) : "—"}</td>
            <td className={styles.price}>{airalo ? <strong>{formatUsd(airalo.priceUsd)}</strong> : "—"}</td>
            <td className={styles.buyCell}>
              <a href={airaloTrackedUrl(PLACEMENT, tag)} className={styles.buy} target="_blank" rel="sponsored nofollow noopener">
                {t.airaloCta}
              </a>
            </td>
          </tr>
        </tbody>
      </table>

      <p className={styles.code}>{t.code(<strong className={styles.codeValue}>{SIMBYE_DISCOUNT_CODE}</strong>, SIMBYE_DISCOUNT_PERCENT)}</p>
      <p className={styles.note}>
        {t.note(
          <Link href={dataPlans.href} hrefLang={dataPlans.english ? "en" : undefined}>
            {t.linkText}
          </Link>,
          checked,
        )}
      </p>
    </section>
  );
}
