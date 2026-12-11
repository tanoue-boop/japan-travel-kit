import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Head from "next/head";
import Script from "next/script";
import "../styles/globals.css";
import { STAY22_LMA_SNIPPET } from "../lib/stay22";
import { fontVariableClass } from "../lib/fonts";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LanguageNotice from "../components/LanguageNotice";
import EsimStickyCta from "../components/EsimStickyCta";
import { GA_MEASUREMENT_ID, pageview, trackAffiliateClick, type AffiliateClickParams } from "../lib/gtag";

// アフィリエイト/比較対象ASPの判定表。未承認ASPの素URLも需要把握のため計測対象に含める。
const AFFILIATE_PARTNERS: { partner: string; hosts: string[] }[] = [
  { partner: "klook", hosts: ["klook.com"] },
  // GetYourGuide links are plain getyourguide.com URLs carrying partner_id in the
  // query (see lib/gyg-links.ts), so one host entry attributes all of them.
  { partner: "getyourguide", hosts: ["getyourguide.com"] },
  { partner: "airalo", hosts: ["airalo.pxf.io", "airalo.com"] },
  { partner: "sakura", hosts: ["sakuramobile.jp"] },
  { partner: "breeze", hosts: ["breezesim.com"] },
  { partner: "holafly", hosts: ["holafly.com"] },
  { partner: "esimgo", hosts: ["esimgo", "esim-go"] },
  { partner: "simbye", hosts: ["simbye.com"] },
  // SilkRoam (A42): Japan + China / Korea / Asia eSIM pages, see lib/silkroam.ts.
  { partner: "silkroam", hosts: ["silkroamesim.com"] },
  // wise.prf.hn is the approved Partnerize click host (see lib/wise-links.ts);
  // wise.com stays listed so any stray plain link is still attributed.
  { partner: "wise", hosts: ["wise.prf.hn", "wise.com"] },
  { partner: "revolut", hosts: ["revolut.com"] },
  { partner: "safetywing", hosts: ["safetywing.com"] },
  { partner: "heymondo", hosts: ["heymondo.com"] },
  { partner: "worldnomads", hosts: ["worldnomads.com"] },
  // Stay22 (A30): links its script rewrites go through stay22.com. Clicks inside the
  // map iframes cannot be seen from here; Stay22's own report counts those.
  { partner: "stay22", hosts: ["stay22.com"] },
  // Trip.com (A36): hotel lists from components/HotelStayBlock.tsx, see lib/tripcom-links.ts.
  { partner: "tripcom", hosts: ["trip.com"] },
  // Agoda via CJ (A45): HotelStayBlock on translated pages, see lib/agoda-links.ts.
  // jdoqocy.com is CJ's click host; agoda.com catches any plain link.
  { partner: "agoda", hosts: ["jdoqocy.com", "agoda.com"] },
  // Japan Wireless pocket WiFi (A46): plain japan-wireless.com links carrying via=masaru,
  // see lib/japan-wireless.ts. product_type stays "other" (a router rental, not an eSIM).
  // Its eSIM (A46b, same partner): links under /esim are product_type "esim" (resolveProductType).
  { partner: "japanwireless", hosts: ["japan-wireless.com"] },
  // Japan Bullet Train and Airport Taxi (A48, same operator as Japan Wireless): plain links
  // carrying via=masaru, see lib/inbound-partners.ts. product_type stays "other".
  { partner: "jbt", hosts: ["japan-bullettrain.com"] },
  { partner: "airporttaxi", hosts: ["airport-taxi.tokyo"] },
];

const resolvePartner = (hostname: string): string | null => {
  const host = hostname.toLowerCase();
  for (const { partner, hosts } of AFFILIATE_PARTNERS) {
    if (hosts.some((h) => host.includes(h))) return partner;
  }
  return null;
};

// eSIM 送客を GA4 だけで数えるための区分。管理画面にログインできない週でも週次の eSIM 送客数を出せるようにする。
const ESIM_PARTNERS = new Set(["simbye", "silkroam", "airalo", "sakura", "breeze", "holafly", "esimgo"]);
const ESIM_CARD_SELECTOR = '[data-cta="booking-esim-card"], [data-placement="booking-esim-card"]';
const HOTEL_BLOCK_SELECTOR = '[data-product-type="hotel"]';

const resolveProductType = (partner: string, url: URL, anchor: Element): AffiliateClickParams["product_type"] => {
  if (ESIM_PARTNERS.has(partner)) return "esim";
  // Japan Wireless sells both: /esim, /esim/choosePlan (any language prefix) is the eSIM, the
  // rest is the pocket WiFi rental — checked before the eSIM-card rule so a router link stays "other".
  if (partner === "japanwireless") return /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?esim(?:\/|$)/i.test(url.pathname) ? "esim" : "other";
  if (anchor.closest(ESIM_CARD_SELECTOR)) return "esim";
  // ホテル送客（Klook ホテル 6.5%）を GA4 で数えるための区分。components/HotelStayBlock.tsx は data-product-type="hotel" を付ける。
  if (anchor.closest(HOTEL_BLOCK_SELECTOR)) return "hotel";
  // Stay22 itself, or a hotel site its script swapped in (booking, expedia, agoda, …).
  if (partner === "stay22" || (url.hostname.includes("stay22.com") && partner !== "getyourguide")) return "hotel";
  if (partner === "tripcom" && url.pathname.startsWith("/hotels")) return "hotel";
  if (partner === "agoda") return "hotel";
  if (partner === "klook") {
    // Klook のリンクは affiliate.klook.com/redirect?k_site=<商品URL>。商品URL（無ければリンク自体）に esim を含めば eSIM 商品。
    const product = (url.searchParams.get("k_site") ?? url.href).toLowerCase();
    if (product.includes("esim")) return "esim";
    // ホテル一覧（destination/…/3-hotel/）・ホテル詳細（/hotels/）はブロック外のリンクでも hotel。
    if (product.includes("/3-hotel/") || product.includes("/hotels/")) return "hotel";
    return "klook";
  }
  return "other";
};

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const handleRouteChange = (url: string) => pageview(url);
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => router.events.off("routeChangeComplete", handleRouteChange);
  }, [router.events]);

  // 全ページ共通のアフィリエイトクリック計測。個別リンクは書き換えず document 1箇所で捕捉する。
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const handleClick = (event: MouseEvent) => {
      // A middle click opens the link in a new tab without a "click" event; count it too.
      if (event.type === "auxclick" && event.button !== 1) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      trackAnchor(target.closest("a[href]"), window.location.pathname);
    };

    const trackAnchor = (anchor: Element | null, pagePath: string) => {
      if (!(anchor instanceof HTMLAnchorElement)) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.hostname === window.location.hostname) return;

      let partner = resolvePartner(url.hostname);
      if (!partner) return;
      // Stay22's script swaps some partner links for stay22.com/allez/<partner>?… (seen
      // on production for every GetYourGuide link, 27 Nov 2026). Report the partner the
      // reader is actually sent to, so GetYourGuide clicks keep their own line in GA4.
      if (partner === "stay22") {
        const swapped = url.pathname.match(/^\/allez\/([a-z0-9-]+)/i)?.[1]?.toLowerCase();
        if (swapped) partner = resolvePartner(`${swapped}.com`) ?? swapped;
      }

      trackAffiliateClick({
        partner,
        product_type: resolveProductType(partner, url, anchor),
        link_url: anchor.href.slice(0, 200),
        link_domain: url.hostname,
        page_path: pagePath,
        link_text: (anchor.innerText || anchor.textContent || "").trim().slice(0, 80),
        // Set by a wrapping element where a block needs its own line in the report.
        placement: anchor.closest("[data-placement]")?.getAttribute("data-placement") ?? undefined,
        // "top" / "bottom", set by the site-wide eSIM blocks (components/EsimCta.tsx).
        position: anchor.closest("[data-position]")?.getAttribute("data-position") ?? undefined,
      });
    };

    document.addEventListener("click", handleClick, true);
    document.addEventListener("auxclick", handleClick, true);
    // Clicks queued by EARLY_CLICK_SNIPPET (pages/_document.tsx) before this effect ran.
    // The flag goes up first so the inline listener stops queueing; both run synchronously
    // here, so no click falls between them or is sent twice.
    window.__jtkClickReady = true;
    const early = window.__jtkEarlyClicks ?? [];
    window.__jtkEarlyClicks = [];
    for (const { a, p } of early) trackAnchor(a, p);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("auxclick", handleClick, true);
    };
  }, []);

  return (
    <>
      <Head>
        <meta property="og:image" content="https://www.japan-travel-kit.com/og-image.png" />
        <meta name="twitter:image" content="https://www.japan-travel-kit.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      {/* Stay22 Let Me Allez (task jtk-20261127-A30): after hydration so it never
          competes with the first paint. The snippet and its lmaID are in lib/stay22.ts. */}
      <Script id="stay22-lma" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: STAY22_LMA_SNIPPET }} />
    {/* The font variables are declared on <html> in _document.tsx, so body's
        font-family: var(--font-body) in globals.css resolves and is inherited from here down.
        This wrapper only owns the sticky-footer layout. The class is kept so the generated
        font CSS stays in this page bundle. */}
    <div
      className={fontVariableClass}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />
      {/* Under the sticky header, above the page: a client-only offer of the reader's
          own language, when the browser asks for one the site publishes. Nothing is
          server-rendered here and nothing redirects — see the component. */}
      <LanguageNotice />
      <main style={{ flex: 1 }}>
        <Component {...pageProps} />
      </main>
      <Footer />
      <EsimStickyCta />
    </div>
    </>
  );
}
