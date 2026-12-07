import styles from "../styles/BestEsimJapan.module.css";
import { SILKROAM_CHECKED_AT, SILKROAM_DISCOUNT } from "../lib/silkroam";

/**
 * The SilkRoam button on the Japan + another country eSIM pages (A42), with the reader
 * discount spelled out under it. `href` is one of SILKROAM_URLS, so it always carries
 * ?ref=blog_japantravelgui; _app.tsx reports the click as partner "silkroam".
 */
export default function SilkroamCta({ href, label, placement }: { href: string; label: string; placement: string }) {
  return (
    <div data-placement={placement}>
      <a href={href} className={styles.verdictBtn} target="_blank" rel="sponsored nofollow noopener">
        {label}
      </a>
      <p className={styles.bodyText} style={{ marginTop: "0.6rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
        Our link gives {SILKROAM_DISCOUNT}: the store shows &ldquo;partner pricing active&rdquo; and applies the code
        BLOG_JAPANTRAVELGUI at checkout. Prices on this page are SilkRoam&apos;s list prices before that discount,
        read {SILKROAM_CHECKED_AT}. Payment by PayPal, Visa or Mastercard; the QR code arrives on screen and by email.
      </p>
    </div>
  );
}
