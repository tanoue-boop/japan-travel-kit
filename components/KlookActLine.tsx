import type { ReactNode } from "react";
import styles from "../styles/BestEsimJapan.module.css";
import KlookLink from "./KlookLink";

/**
 * One product, one line of explanation and one button, placed directly under the
 * paragraph it belongs to (task jtk-20261211-04, 11 Dec 2026).
 *
 * `placement` goes on the wrapper as `data-placement`, which pages/_app.tsx sends
 * with affiliate_click, so GA4 can count these cards on their own
 * (act-1211-otaru, act-1211-thunderbird). It is also passed to KlookLink as
 * `adPlacement`; with no `<page>#<placement>` key in data/klook-adids.json the link
 * keeps the page's own ad id. Text is passed in so translated pages can use it.
 * No Klook prices.
 */
type Props = {
  placement: string;
  title: string;
  text: ReactNode;
  href: string;
  cta: string;
};

export default function KlookActLine({ placement, title, text, href, cta }: Props) {
  return (
    <div
      data-placement={placement}
      style={{ border: "1px solid var(--border, #ddd)", padding: "0.9rem 1rem", margin: "1rem 0 1.5rem" }}
    >
      <p className={styles.bodyText} style={{ marginBottom: "0.7rem" }}>
        <strong>{title}</strong> — {text}
      </p>
      <KlookLink
        href={href}
        adPlacement={placement}
        target="_blank"
        rel="sponsored nofollow noopener"
        className={styles.pickCta}
      >
        {cta}
      </KlookLink>
    </div>
  );
}
