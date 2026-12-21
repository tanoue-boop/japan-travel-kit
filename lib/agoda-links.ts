/**
 * Agoda affiliate links through CJ — approved by 9 Dec 2026 (CJ "My Advertisers",
 * active; 4% commission), added the same day (task jtk-20261209-A45).
 *
 * Link format from the CJ dashboard (PID 101942844, link 17341241 = Agoda Homepage):
 *   https://www.jdoqocy.com/click-101942844-17341241?url=<encoded agoda.com URL>&sid=<sid>
 * Deep linking was checked on 9 Dec 2026 by following the redirects from node:
 * jdoqocy.com → cj.dotomi.com → emjcd.com → www.agoda.com/ko-kr/city/tokyo-jp.html
 * ?cid=1973490&…&pid=101942844 (script: .a45tmp/redir.mjs).
 *
 * sid is the page slug, locale-prefixed on translated pages ("ko-tokyo-disney-tickets"),
 * the same rule as Trip.com's trip_sub1 and the Stay22 campaign, so the CJ report splits
 * commissions by page.
 *
 * City pages: every slug in AGODA_CITY was opened on 9 Dec 2026 in English and under
 * ko-kr / zh-tw / zh-cn / th-th (script: .a45tmp/cities.mjs). Each returned 200 without a
 * redirect, and the page's geoName / objectId named the intended city (Tokyo 5085,
 * Kyoto 1784, …). Not found or wrong on Agoda, so left out: kawaguchiko-jp (404; the city
 * is fujikawaguchiko-jp), fujiyoshida-jp (404), nozawa-onsen-jp / nozawaonsen-jp (404),
 * hatsukaichi-jp and kutchan-jp (redirect to the prefecture), miyajima-jp (Shizuoka).
 * Do not add a slug without the same check.
 */
import type { Locale } from "./i18n";

export const AGODA_CJ_CLICK = "https://www.jdoqocy.com/click-101942844-17341241";

/** agoda.com/city/<slug>.html, checked 9 Dec 2026 (objectId in the comment). */
export const AGODA_CITY = {
  tokyo: "tokyo-jp", // 5085
  urayasu: "urayasu-jp", // 108613, Tokyo Disney Resort / Maihama
  hakone: "hakone-jp", // 79849
  fujikawaguchiko: "fujikawaguchiko-jp", // 247771
  kyoto: "kyoto-jp", // 1784
  osaka: "osaka-jp", // 9590
  hiroshima: "hiroshima-jp", // 10554
  kanazawa: "kanazawa-jp", // 18826
  sapporo: "sapporo-jp", // 3435
  niseko: "niseko-jp", // 30340
  hakuba: "hakuba-jp", // 105990
  nagano: "nagano-jp", // 1124
  yuzawa: "yuzawa-jp", // 106278, Niigata (region "Niigata Hotels")
  kobe: "kobe-jp", // 5235
  fukuoka: "fukuoka-jp", // 16527
  beppu: "beppu-jp", // 144
  yufu: "yufu-jp", // 106058, Yufuin (yufuin-jp redirects here)
  // Checked 16 Dec 2026 with .a45tmp/cities.mjs in all five languages (task jtk-20261216-R01).
  kagoshima: "kagoshima-jp", // 6263
  // Checked 19 Dec 2026 with .a45tmp/cities.mjs in all five languages (task jtk-20261219-R04): breadcrumb
  // "Gunma Hotels", so Kusatsu Onsen in Gunma (kusatsu-onsen-jp is a 404).
  kusatsu: "kusatsu-jp", // 23034
  // Checked 21 Dec 2026 with node fetch in en, ko-kr and th-th (task jtk-20261221-R03).
  hakodate: "hakodate-jp", // 88743
  asahikawa: "asahikawa-jp", // 105656
} as const;

export type AgodaCity = keyof typeof AGODA_CITY;

/** Agoda's language path for each site locale (English has none). */
const AGODA_LANG: Record<Locale, string> = {
  en: "",
  ko: "ko-kr/",
  "zh-tw": "zh-tw/",
  "zh-cn": "zh-cn/",
  th: "th-th/",
};

/** The agoda.com city page in the reader's language. */
export function agodaCityPageUrl(city: AgodaCity, locale: Locale): string {
  return `https://www.agoda.com/${AGODA_LANG[locale]}city/${AGODA_CITY[city]}.html`;
}

/** The CJ deep link to an agoda.com URL, tagged with sid. */
export function agodaDeepLink(agodaUrl: string, sid: string): string {
  return `${AGODA_CJ_CLICK}?url=${encodeURIComponent(agodaUrl)}&sid=${encodeURIComponent(sid)}`;
}

/** The CJ link to Agoda's city page in the reader's language. */
export function agodaCityUrl(city: AgodaCity, locale: Locale, sid: string): string {
  return agodaDeepLink(agodaCityPageUrl(city, locale), sid);
}
