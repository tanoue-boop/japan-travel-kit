export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';

export const pageview = (url: string) => {
  window.gtag('config', GA_MEASUREMENT_ID, { page_path: url });
};

export type AffiliateClickParams = {
  partner: string;
  /**
   * "esim" (any eSIM provider, a Klook eSIM listing, or any link inside BookingEsimCard),
   * "hotel" (any link inside a data-product-type="hotel" block, or a Klook hotel search /
   * hotel page), "klook" (other Klook) or "other".
   */
  product_type: "esim" | "hotel" | "klook" | "other";
  link_url: string;
  /**
   * Hostname of the outbound link (affiliate.klook.com, simbye.com, airalo.pxf.io …).
   * `link_domain` and `link_url` are GA4's predefined parameter names, so they show up
   * under the built-in "Link domain" / "Link URL" dimensions without registering a
   * custom dimension — the per-partner split works even while `partner` is unregistered.
   */
  link_domain: string;
  page_path: string;
  link_text: string;
  /** Which block on the page the link sits in, where that block declares one. */
  placement?: string;
  /** "top" or "bottom": where on the page the block sits, where it declares one (components/EsimCta.tsx). */
  position?: string;
};

/**
 * AI-assistant referrals (task jtk-20261207-A41).
 *
 * FIRST_REFERRER_SNIPPET runs inline at the top of every full page load (pages/_document.tsx)
 * and keeps the first outside referrer of the tab in sessionStorage under `jtk_ref`:
 * the `utm_source` of the landing URL if it has one (ChatGPT adds utm_source=chatgpt.com),
 * else the referrer's host + path, else "(direct)". Same-site referrers never overwrite it,
 * so a reader who lands from ChatGPT and clicks Klook three pages later is still counted.
 * sessionStorage is per tab and ends with the tab, which is close to (not the same as)
 * GA4's 30-minute session; GA4's own "Session source" stays the reference for sessions.
 */
export const FIRST_REFERRER_SNIPPET = `(function(){try{if(sessionStorage.getItem('jtk_ref'))return;var s=new URLSearchParams(location.search).get('utm_source');var v='';if(s){v=s.toLowerCase().slice(0,100);}else if(document.referrer){var r=new URL(document.referrer);if(r.hostname===location.hostname)return;v=(r.hostname+r.pathname).toLowerCase().slice(0,100);}else{v='(direct)';}sessionStorage.setItem('jtk_ref',v);}catch(e){}})();`;

/** Hosts (and bing.com paths) GA4 counts as the "AI Assistant" channel, plus aliases seen in referrers. */
const AI_REFERRERS = [
  /(^|\.)chatgpt\.com/,
  /(^|\.)openai\.com/,
  /(^|\.)perplexity\.ai/,
  /(^|\.)copilot\.microsoft\.com/,
  /(^|\.)gemini\.google\.com/,
  /(^|\.)claude\.ai/,
  /(^|\.)bing\.com\/chat/,
  /^edgeservices\.bing\.com/,
  /^chatgpt$/, // utm_source=chatgpt
  /^perplexity$/,
];

/** First outside referrer of this tab (see FIRST_REFERRER_SNIPPET), "" when unknown. */
export const firstReferrer = (): string => {
  try {
    return window.sessionStorage.getItem('jtk_ref') ?? '';
  } catch {
    return '';
  }
};

export const isAiReferrer = (ref: string): boolean => AI_REFERRERS.some((re) => re.test(ref));

export const trackAffiliateClick = (params: AffiliateClickParams) => {
  if (!GA_MEASUREMENT_ID) return;
  const ref = firstReferrer();
  const ai = isAiReferrer(ref);
  window.gtag?.('event', 'affiliate_click', {
    ...params,
    // "true" / "false" as strings: GA4 custom dimensions are text, and a boolean false
    // would be dropped by some gtag builds.
    ai_referral: ai ? 'true' : 'false',
    // The AI host itself (chatgpt.com, perplexity.ai …) so ChatGPT and Perplexity split.
    ...(ai ? { ai_source: ref.split('/')[0] } : {}),
    transport_type: 'beacon',
  });
  // eSIM clicks also go out once as their own event, so GA4's built-in
  // "Event name × Date" report counts eSIM referrals per day without a custom
  // dimension. affiliate_click above is unchanged (same params, sent once).
  if (params.product_type === 'esim') {
    window.gtag?.('event', 'esim_click', {
      partner: params.partner,
      product_type: params.product_type,
      placement: params.placement,
      link_domain: params.link_domain,
      transport_type: 'beacon',
    });
  }
};

/**
 * Outbound clicks made before React has hydrated (task jtk-20261201-P01).
 *
 * The click handler in pages/_app.tsx is attached in a useEffect, so a tap on an
 * outbound link that is already in the server HTML (the eSIM sticky bar, the boxes near
 * the top of a page) went unrecorded until hydration finished. Every eSIM link opens in a
 * new tab, so the page is still there afterwards. This inline snippet (pages/_document.tsx,
 * right after the gtag stub) keeps those anchors in a queue; _app.tsx sends them through
 * the same handler once it is attached, then sets `__jtkClickReady` so nothing is queued
 * twice. Middle clicks (auxclick, button 1) are queued too: they open a tab but fire no
 * "click" event.
 */
export const EARLY_CLICK_SNIPPET = `window.__jtkEarlyClicks=[];(function(){function q(e){if(window.__jtkClickReady)return;if(e.type==='auxclick'&&e.button!==1)return;var t=e.target;if(!t||!t.closest)return;var a=t.closest('a[href]');if(a&&a.hostname&&a.hostname!==location.hostname)window.__jtkEarlyClicks.push({a:a,p:location.pathname});}document.addEventListener('click',q,true);document.addEventListener('auxclick',q,true);})();`;

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    /** Anchors clicked before hydration, see EARLY_CLICK_SNIPPET. */
    __jtkEarlyClicks?: { a: Element; p: string }[];
    __jtkClickReady?: boolean;
  }
}
