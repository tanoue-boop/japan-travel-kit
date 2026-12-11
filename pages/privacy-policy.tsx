import Head from "next/head";
import Link from "next/link";
import styles from "../styles/LegalPage.module.css";
import PartnerPick, { PartnerTextLink } from "../components/PartnerPick";
import { klookEsim } from "../lib/klook-links";

const UPDATED = "December 9, 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <Head>
        <title>Privacy Policy | Japan Travel Kit</title>
        <meta name="description" content="Privacy Policy for Japan Travel Kit: what we collect, how we use it, the cookies and analytics involved, and how to contact us about your own data." />
        <meta name="robots" content="noindex" />
      </Head>

      <div className={styles.breadcrumb}>
        <div className={styles.breadcrumbInner}>
          <Link href="/" className={styles.breadLink}>Home</Link>
          <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg><span className="sr-only"> / </span>
          <span className={styles.breadCurrent}>Privacy Policy</span>
        </div>
      </div>

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Legal</span>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.meta}>Last updated: {UPDATED}</p>
        </div>
      </section>

      <div className={styles.body}>
        <div className={styles.highlight}>
          <strong>Plain-English summary:</strong> We do not sell your personal data. We use basic analytics to improve the site and may receive affiliate commissions when you purchase products through our links. Third-party services on this site (Google Analytics, Google AdSense) may use cookies.
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Who We Are</h2>
          <p className={styles.text}>
            Japan Travel Kit (<strong>japan-travel-kit.com</strong>) is an independent travel information website providing practical{" "}
            <Link href="/guides">Japan travel guides</Link> for foreign visitors to Japan (see{" "}
            <Link href="/about">About Japan Travel Kit</Link> for how prices are checked). We are operated as an individual publisher based in Japan.
          </p>
          <p className={styles.text}>
            For privacy-related inquiries, please contact us at: <strong>info@japan-travel-kit.com</strong>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Information We Collect</h2>
          <p className={styles.text}>We collect the following types of information:</p>
          <ul className={styles.list}>
            <li><strong>Usage data:</strong> Pages visited, time on site, referring URLs, browser type, and device type — collected automatically via Google Analytics.</li>
            <li><strong>Cookies:</strong> Small text files placed on your device by our site and third-party services (see Section 5).</li>
            <li><strong>Contact information:</strong> If you contact us via email, we collect your email address and message content.</li>
          </ul>
          <p className={styles.text}>
            We do <strong>not</strong> collect names, payment information, or any sensitive personal data through this website.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>3. How We Use Your Information</h2>
          <p className={styles.text}>We use collected data to:</p>
          <ul className={styles.list}>
            <li>Understand how visitors use our site and improve content accordingly</li>
            <li>Display relevant advertisements via Google AdSense</li>
            <li>Analyze which affiliate links and products are most helpful to our readers</li>
            <li>Respond to your inquiries if you contact us</li>
          </ul>
          <p className={styles.text}>
            We do <strong>not</strong> sell, rent, or trade your personal information to third parties.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Affiliate Links & Commission</h2>
          <p className={styles.text}>
            Japan Travel Kit participates in affiliate programs. When you click on certain links and make a purchase or sign up for a service, we may earn a commission at <strong>no additional cost to you</strong>.
          </p>
          <p className={styles.text}>
            Affiliate relationships do not influence our editorial recommendations. We only recommend products and services we believe are genuinely useful for travelers to Japan.
          </p>
          <p className={styles.text}>
            See our full <Link href="/disclaimer" style={{ color: "var(--accent)", fontWeight: 600 }}>Affiliate Disclaimer</Link> for details.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Cookies & Third-Party Services</h2>
          <p className={styles.text}>The following third-party services may place cookies on your device:</p>
          <ul className={styles.list}>
            <li>
              <strong>Google Analytics:</strong> Tracks site usage statistics. You can opt out via the{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Google Analytics Opt-out Browser Add-on</a>.
            </li>
            <li>
              <strong>Google AdSense:</strong> Displays personalized or non-personalized ads. Governed by{" "}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Google&apos;s Privacy Policy</a>.
            </li>
            <li>
              <strong>Affiliate networks (Airalo, Klook, etc.):</strong> May set cookies to track referrals. These operate under their own privacy policies.
            </li>
            <li>
              <strong>Trip.com:</strong> Our &ldquo;Compare prices on Trip.com&rdquo; hotel links are Trip.com affiliate links. Trip.com may set cookies to track referrals under{" "}
              <a href="https://www.trip.com/contents/service-guideline/privacy-policy.html" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Trip.com&apos;s Privacy Policy</a>.
            </li>
            <li>
              <strong>Agoda (via CJ):</strong> Our Agoda hotel links are affiliate links through the CJ network (Commission Junction). When you open one, CJ and Agoda may set cookies to track referrals, under{" "}
              <a href="https://www.cj.com/legal/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>CJ&apos;s Privacy Policy</a> and{" "}
              <a href="https://www.agoda.com/info/privacy.html" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Agoda&apos;s Privacy Policy</a>.
            </li>
            <li>
              <strong>Japan Wireless (Inbound Platform Corp.):</strong> Our Japan Wireless pocket WiFi links are affiliate links that carry a referral parameter (via). When you open one, Japan Wireless may set cookies on its own site to credit the referral, under{" "}
              <a href="https://www.japan-wireless.com/en/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Japan Wireless&apos;s Privacy Policy</a> and{" "}
              <a href="https://www.japan-wireless.com/en/cookie-policy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Cookie Policy</a>.
            </li>
            <li>
              <strong>Japan Bullet Train and Airport Taxi (Inbound Platform Corp.):</strong> Our links to Japan Bullet Train (shinkansen tickets) and Airport Taxi (Narita and Haneda fixed-fare transfers) are affiliate links that carry a referral parameter (via). When you open one, these sites may set cookies on their own pages to credit the referral, under{" "}
              <a href="https://www.inbound-platform.com/en/privacy/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Inbound Platform&apos;s Privacy Policy</a>.
            </li>
            <li>
              <strong>SilkRoam:</strong> Our SilkRoam eSIM links carry a referral code. When you open one, SilkRoam sets a cookie (sr_ref) on its own site to apply the reader discount and credit the referral, under{" "}
              <a href="https://silkroamesim.com/en/legal/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>SilkRoam&apos;s Privacy Policy</a>.
            </li>
            <li>
              <strong>Stay22:</strong> Our hotel maps and some hotel links are provided by Stay22, whose script may turn links to Booking.com, Expedia, Agoda and similar booking sites into affiliate links, and which may set cookies to track referrals under{" "}
              <a href="https://www.stay22.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>Stay22&apos;s Privacy Policy</a>.
            </li>
          </ul>
          <p className={styles.text}>
            You can control cookies through your browser settings. Note that disabling cookies may affect site functionality.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>6. Data Retention</h2>
          <p className={styles.text}>
            Analytics data is retained for 26 months by default in Google Analytics. Email correspondence is retained for as long as necessary to resolve your inquiry. We do not store any other personal data.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>7. Your Rights (GDPR & Global)</h2>
          <p className={styles.text}>
            Depending on your location, you may have the following rights regarding your personal data:
          </p>
          <ul className={styles.list}>
            <li><strong>Access:</strong> Request a copy of any personal data we hold about you.</li>
            <li><strong>Rectification:</strong> Request correction of inaccurate data.</li>
            <li><strong>Erasure:</strong> Request deletion of your data (&ldquo;right to be forgotten&rdquo;).</li>
            <li><strong>Objection:</strong> Object to processing of your data for certain purposes.</li>
            <li><strong>Portability:</strong> Request transfer of your data in a machine-readable format.</li>
          </ul>
          <p className={styles.text}>
            To exercise any of these rights, please contact us at <strong>info@japan-travel-kit.com</strong>. We will respond within 30 days.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>8. External Links</h2>
          <p className={styles.text}>
            Our website contains links to external sites (e.g., Airalo, Klook, IIJmio). Once you leave our site, we have no control over and accept no responsibility for those sites&apos; privacy practices. We encourage you to review their privacy policies before providing any personal information.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>9. Children&apos;s Privacy</h2>
          <p className={styles.text}>
            Japan Travel Kit is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can delete it.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>10. Changes to This Policy</h2>
          <p className={styles.text}>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date. We encourage you to review this policy periodically.
          </p>
        </section>

        <PartnerPick
          label="Example"
          heading="An affiliate link on this site"
          cta={{ href: klookEsim.url, label: klookEsim.ctaLabel }}
        >
          This link to the <PartnerTextLink href={klookEsim.url}>{klookEsim.name}</PartnerTextLink> is the kind of
          affiliate link described in section 4. Klook may set a cookie to track the referral, as section 5 explains.
        </PartnerPick>

        <div className={styles.contactBox}>
          <h3>Questions about this policy?</h3>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us at{" "}
            <a href="mailto:info@japan-travel-kit.com">info@japan-travel-kit.com</a>.
            We are happy to help.
          </p>
        </div>
      </div>
    </>
  );
}
