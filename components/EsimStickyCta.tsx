import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, SIMBYE_JAPAN_DISCOUNT_URL } from "../lib/simbye";
import styles from "../styles/EsimStickyCta.module.css";

/**
 * The fixed "see the lowest confirmed price" bar on phones, on every eSIM page in every language.
 *
 * Mounted once in _app.tsx and switched on by route, so a new eSIM page gets it without
 * being edited, and the wording has one home. The bar links to Simbye because it is the
 * lowest list price in data/esim-prices.json and the highest commission on the site. The
 * wording stops at "confirmed" because Klook's US$1.05 from-price names no plan. It
 * quotes no price, so the price file stays out of the bundle of every other page.
 *
 * Since task jtk-20261218-P01 the same bar also appears on the transport and money guides
 * (arrival, getting around, paying), every language, with its own wording, placement
 * "guide-sticky-esim" and a close button. There it waits until the reader has scrolled 30%
 * of the page, so the first screen stays the guide's own, and once closed it stays away for
 * the rest of the session. Attractions guides are left out: their main CTA is Klook.
 *
 * Hidden on wider screens by the stylesheet, not by JavaScript, so it never flashes.
 */
const COPY = {
  en: { cta: "See the lowest confirmed price", code: "Code {code}: {percent}% off" },
  ko: { cta: "확인된 최저가 보기", code: "코드 {code} {percent}% 할인" },
  "zh-tw": { cta: "查看已確認的最低價", code: "優惠碼 {code} 享 {percent}% 折扣" },
  "zh-cn": { cta: "查看已确认的最低价", code: "优惠码 {code} 享 {percent}% 折扣" },
  th: { cta: "ดูราคาต่ำสุดที่ยืนยันได้", code: "โค้ด {code} ลด {percent}%" },
} as const;

/** Wording for the transport and money guides, where the reader is not yet thinking about eSIMs. */
const GUIDE_COPY = {
  en: { cta: "Japan eSIM from the lowest confirmed price", close: "Close" },
  ko: { cta: "일본 eSIM, 확인된 최저가로", close: "닫기" },
  "zh-tw": { cta: "日本 eSIM，已確認的最低價", close: "關閉" },
  "zh-cn": { cta: "日本 eSIM，已确认的最低价", close: "关闭" },
  th: { cta: "eSIM ญี่ปุ่น ราคาต่ำสุดที่ยืนยันได้", close: "ปิด" },
} as const;

type Locale = keyof typeof COPY;

/** Share of the scrollable height the reader passes before the guide bar appears. */
const GUIDE_SCROLL_SHARE = 0.3;
const GUIDE_CLOSED_KEY = "jtk-guide-sticky-esim-closed";

/** The language of an eSIM route, or null for any other page. */
export function esimRouteLocale(pathname: string): Locale | null {
  const match = pathname.match(/^(?:\/(ko|zh-tw|zh-cn|th))?\/guides\/esim(?:\/|$)/);
  return match ? ((match[1] as Locale | undefined) ?? "en") : null;
}

/** The language of a transport or money guide route, or null for any other page. */
export function guideRouteLocale(pathname: string): Locale | null {
  const match = pathname.match(/^(?:\/(ko|zh-tw|zh-cn|th))?\/guides\/(?:transport|money)(?:\/|$)/);
  return match ? ((match[1] as Locale | undefined) ?? "en") : null;
}

const readClosed = () => {
  try {
    return window.sessionStorage.getItem(GUIDE_CLOSED_KEY) === "1";
  } catch {
    return false;
  }
};

const codeLine = (locale: Locale) =>
  COPY[locale].code.replace("{code}", SIMBYE_DISCOUNT_CODE).replace("{percent}", String(SIMBYE_DISCOUNT_PERCENT));

export default function EsimStickyCta() {
  const { pathname } = useRouter();
  const esimLocale = esimRouteLocale(pathname);
  if (esimLocale) {
    const copy = COPY[esimLocale];
    return (
      <>
        <div className={styles.spacer} aria-hidden="true" />
        <div className={styles.bar} data-placement="esim-sticky">
          <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.button} target="_blank" rel="sponsored nofollow noopener">
            <span className={styles.label}>{copy.cta} →</span>
            <span className={styles.code}>{codeLine(esimLocale)}</span>
          </a>
        </div>
      </>
    );
  }
  const guideLocale = guideRouteLocale(pathname);
  return guideLocale ? <GuideStickyCta key={pathname} locale={guideLocale} /> : null;
}

/**
 * Rendered only on the client after the reader scrolls, so the server HTML and the first
 * screen never hold it and nothing above the fold moves. The spacer comes and goes with
 * the bar; it sits after the footer, so adding it moves nothing already on screen.
 */
function GuideStickyCta({ locale }: { locale: Locale }) {
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (readClosed()) {
      setClosed(true);
      return;
    }
    // Phones only: on wider screens the stylesheet hides the bar anyway, so skip the listener.
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const check = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= GUIDE_SCROLL_SHARE) {
        setShown(true);
        window.removeEventListener("scroll", check);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => window.removeEventListener("scroll", check);
  }, []);

  if (!shown || closed) return null;
  const copy = GUIDE_COPY[locale];
  const close = () => {
    setClosed(true);
    try {
      window.sessionStorage.setItem(GUIDE_CLOSED_KEY, "1");
    } catch {
      // Storage blocked (private mode, cookies off): the bar still closes for this page.
    }
  };
  return (
    <>
      <div className={styles.spacer} aria-hidden="true" />
      <div className={styles.bar} data-placement="guide-sticky-esim">
        <div className={styles.row}>
          <a href={SIMBYE_JAPAN_DISCOUNT_URL} className={styles.button} target="_blank" rel="sponsored nofollow noopener">
            <span className={styles.label}>{copy.cta} →</span>
            <span className={styles.code}>{codeLine(locale)}</span>
          </a>
          <button type="button" className={styles.close} onClick={close} aria-label={copy.close}>
            ×
          </button>
        </div>
      </div>
    </>
  );
}
