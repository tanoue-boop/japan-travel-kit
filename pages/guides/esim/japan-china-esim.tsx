import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import SilkroamCta from "../../../components/SilkroamCta";
import KlookLink from "../../../components/KlookLink";
import { EsimCtaTop } from "../../../components/EsimCta";
import { klookEsim } from "../../../lib/klook-links";
import { KLOOK_ESIM_FROM } from "../../../lib/klook-esim-facts";
import { esimLink } from "../../../lib/esim-specs";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  AIRALO_CHECKED_AT,
  AIRALO_PLANS,
  SILKROAM_CHECKED_AT,
  SILKROAM_PLANS,
  SILKROAM_REFUND,
  SILKROAM_SOURCES,
  SILKROAM_URLS,
  airaloPlan,
  silkPlan,
  usd,
} from "../../../lib/silkroam";

/**
 * A42 (8 Dec 2026): "esim for japan and china", "esim japan and china", "best esim for japan
 * and china" (Google suggest, 8 Dec). One trip through both countries: which eSIMs to buy
 * and what the pair costs. The China leg on its own is china-esim-from-japan.
 * Facts: lib/silkroam.ts (SilkRoam store pages and Airalo plan data, read 8 Dec 2026).
 */
// C01 (23 Dec 2026, first title change): GSC 24 Nov–21 Dec landed on "best esim for china and japan" and
// "esim japan china", so that phrase leads, with the VPN answer after the colon. Every figure stays from
// lib/silkroam.ts (SilkRoam store pages and Airalo plan data, read 8 Dec 2026); nothing new added.
const ROUTE = "/guides/esim/japan-china-esim";
const TITLE = "Best eSIM for China and Japan 2026: Google Without a VPN";
const DESCRIPTION =
  "Best eSIM for China and Japan: one Airalo Asialink eSIM covers both, but for Google in China without a VPN, two SilkRoam eSIMs from $18.98.";

const JP5 = silkPlan(SILKROAM_PLANS.japan, "5 GB / 30 days");
const GC5 = silkPlan(SILKROAM_PLANS.greaterChina, "5 GB / 30 days");
const CN5 = silkPlan(SILKROAM_PLANS.china, "5 GB / 30 days");
const JP3 = silkPlan(SILKROAM_PLANS.japan, "3 GB / 15 days");
const GC3 = silkPlan(SILKROAM_PLANS.greaterChina, "3 GB / 15 days");
const PAIR = JP5.usd + GC5.usd;
const PAIR_CN = JP5.usd + CN5.usd;
const PAIR_SMALL = JP3.usd + GC3.usd;
const ASIA10_15 = airaloPlan(AIRALO_PLANS.asialink, "10 GB / 15 days");
const ASIA10_30 = airaloPlan(AIRALO_PLANS.asialink, "10 GB / 30 days");
const AIRALO_CN5 = airaloPlan(AIRALO_PLANS.china, "5 GB / 15 days");

const faq: FaqItem[] = [
  {
    q: "What is the best eSIM for China and Japan?",
    a: `For most trips, two SilkRoam eSIMs: Japan 5 GB / 30 days (${usd(JP5.usd)}) and China, Hong Kong & Macao 5 GB / 30 days (${usd(GC5.usd)}), ${usd(PAIR)} together before our link's discount of up to 10%. SilkRoam says its China data is routed through Hong Kong or Singapore, so Google, WhatsApp and Instagram work without a separate VPN. If you want a single eSIM for both countries, Airalo's Asialink covers Japan and China, 10 GB / 15 days for ${usd(ASIA10_15.usd)}, but Airalo's plan data does not say whether Google works on it in China. Prices read ${SILKROAM_CHECKED_AT}.`,
  },
  {
    q: "Do I need a VPN in China with a SilkRoam eSIM?",
    a: `SilkRoam says no: its China page says the plans "route via Hong Kong / Singapore roaming gateways" so Google, WhatsApp, Instagram, YouTube and ChatGPT work "with no separate VPN app needed". Two China mainland plans are marked as local breakout in SilkRoam's own plan data — 50 GB / 30 days ($48.90) and the 3 GB-a-day unlimited ($5.60 a day) — so skip those if you need Google. The no-VPN behaviour is SilkRoam's own claim, not an independent test.`,
  },
  {
    q: "Is there one eSIM that covers both Japan and China?",
    a: `SilkRoam does not sell one: Japan and China are separate plans, and its only Japan regional plan is Japan + South Korea. Airalo's Asialink covers both (and 16 other places), from 3 GB / 3 days at $6 to 20 GB / 30 days at $32, read ${AIRALO_CHECKED_AT}. SilkRoam's Global plan also includes both, but at ${usd(SILKROAM_PLANS.global[2].usd)} for 5 GB / 30 days it costs more than two single-country plans.`,
  },
  {
    q: "When does a SilkRoam eSIM start counting days?",
    a: "When it first connects to a network at its destination. SilkRoam says you can install the QR code before departure but should keep Data Roaming off for that eSIM until you land, so the Japan and the China eSIM can both be installed at home.",
  },
  {
    q: "Can I get a refund from SilkRoam?",
    a: SILKROAM_REFUND,
  },
  {
    q: "Which networks does SilkRoam use in Japan and China?",
    a: "SilkRoam lists SoftBank, KDDI, Docomo and Rakuten for Japan, without saying which plan uses which. Its China Mainland plans list China Mobile 5G, and the China, Hong Kong & Macao plan lists China Unicom 5G, SmarTone 5G and CTM.",
  },
];

const related = [
  { href: "/guides/esim/china-esim-from-japan", label: "China eSIM from Japan: No-VPN Setup Before You Fly" },
  { href: "/guides/esim/japan-korea-esim", label: "Japan and Korea eSIM: One eSIM or Two?" },
  { href: "/guides/esim/asia-esim-japan-trip", label: "Asia eSIM for a Japan Trip: One Plan for 18 Places" },
  { href: "/guides/esim/best-esim-japan", label: "Best eSIM for Japan 2026: Compared by Price" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanChinaEsimPage({ updated }: { updated: PageUpdated }) {
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Japan + China eSIM"
      eyebrow={`Prices read ${SILKROAM_CHECKED_AT}`}
      subtitle="Which eSIMs to buy when one trip takes in Japan and mainland China, what the pair costs, and the one detail that decides whether Google works in China."
      badges={[`Pair from ${usd(PAIR_SMALL)}`, "China data via Hong Kong / Singapore", "Install both before you fly"]}
      faq={faq}
      related={related}
      updated={updated}
    >
      <div className={styles.verdictBox} data-placement="silkroam-answer">
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>The short answer</span>
        </div>
        <div className={styles.verdictBody}>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>
              One eSIM can cover both countries — Airalo&apos;s Asialink, {usd(ASIA10_15.usd)} for 10 GB / 15 days — but
              in China what matters is where the data exits: for Google, WhatsApp and Instagram without a VPN, buy two
              SilkRoam eSIMs (Japan 5 GB / 30 days {usd(JP5.usd)} + China, Hong Kong &amp; Macao 5 GB / 30 days{" "}
              {usd(GC5.usd)} = {usd(PAIR)}), whose China data is routed through Hong Kong or Singapore.
            </strong>{" "}
            That routing claim is SilkRoam&apos;s own; Airalo&apos;s plan data says nothing about Google in China.
            Install both SilkRoam eSIMs at home and switch the data line when you cross. Prices read{" "}
            {SILKROAM_CHECKED_AT}; our SilkRoam link takes up to 10% off.
          </p>
          <SilkroamCta href={SILKROAM_URLS.greaterChina} label="Get SilkRoam China eSIM — 10% off with our link →" placement="silkroam-answer" />
        </div>
      </div>

      <EsimCtaTop />

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compared</span>
        <h2 className={styles.sectionTitle}>What Does Japan + China Cost on Each Option?</h2>
        <p className={styles.bodyText}>
          A trip with about 5 GB of use in each country. List prices in US dollars, read on the providers&apos; own
          sites on {SILKROAM_CHECKED_AT}.
        </p>
        <SilkTable
          head={["Option", "Japan", "China", "Total", "Google etc. in China without a VPN", ""]}
          rows={[
            [
              "SilkRoam, two eSIMs (China + HK + Macao)",
              `${JP5.name} ${usd(JP5.usd)}`,
              `${GC5.name} ${usd(GC5.usd)}`,
              <strong key="t">{usd(PAIR)}</strong>,
              "Yes, says SilkRoam (Singapore routing)",
              <a key="l" href={SILKROAM_URLS.greaterChina} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">SilkRoam →</a>,
            ],
            [
              "SilkRoam, two eSIMs (China Mainland)",
              `${JP5.name} ${usd(JP5.usd)}`,
              `${CN5.name} ${usd(CN5.usd)}`,
              usd(PAIR_CN),
              "Yes, says SilkRoam (Hong Kong routing, China Mobile)",
              <a key="l" href={SILKROAM_URLS.china} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">SilkRoam →</a>,
            ],
            [
              "Airalo Asialink, one eSIM",
              "Shared",
              "Shared",
              `${usd(ASIA10_15.usd)} (10 GB / 15 days) or ${usd(ASIA10_30.usd)} (10 GB / 30 days)`,
              "Not stated in Airalo's plan data",
              <a key="l" href={esimLink("airalo")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Airalo →</a>,
            ],
            [
              "Klook Japan eSIM + another China eSIM",
              `From ${KLOOK_ESIM_FROM} (Klook listing, read 6 Nov 2026)`,
              "Not included",
              "—",
              "—",
              <KlookLink key="l" href={klookEsim.url} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Klook →</KlookLink>,
            ],
          ]}
          note={
            <>
              SilkRoam prices are before our link&apos;s discount of up to 10%. Airalo&apos;s China-only plan (China
              Unicom 5G) is {usd(AIRALO_CN5.usd)} for 5 GB / 15 days. Klook answers automated reads with HTTP 403, so
              its China eSIM prices are not shown here.
            </>
          }
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>China</span>
        <h2 className={styles.sectionTitle}>Why Does the China eSIM Work Without a VPN?</h2>
        <p className={styles.bodyText}>
          <strong>Because the data leaves the network outside mainland China.</strong> SilkRoam&apos;s{" "}
          <a href={SILKROAM_SOURCES.china} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">China page</a>{" "}
          says its China plans &ldquo;route via Hong Kong / Singapore roaming gateways&rdquo;, so &ldquo;Google, WhatsApp,
          Instagram, YouTube, and ChatGPT work immediately upon arrival with no separate VPN app needed.&rdquo; The China,
          Hong Kong &amp; Macao plan says it uses Singapore routing.
        </p>
        <p className={styles.bodyText}>
          <strong>Two China plans are the exception.</strong> In SilkRoam&apos;s own plan data the China Mainland{" "}
          {SILKROAM_PLANS.chinaLocal.join(" and the ")} are marked as local breakout rather than Hong Kong or Singapore.
          The store does not label this on the plan buttons, so if you need Google in China, pick one of the plans in
          the table above instead.
        </p>
        <p className={styles.bodyText}>
          The China, Hong Kong &amp; Macao plan is the cheaper of the two China options at 3 GB and above
          ({usd(GC3.usd)} against {usd(silkPlan(SILKROAM_PLANS.china, "3 GB / 15 days").usd)} for 3 GB / 15 days) and also
          covers a stop in Hong Kong or Macao. Already in Japan and only now sorting out China? See{" "}
          <Link href="/guides/esim/china-esim-from-japan" className={tools.inlineLink}>China eSIM from Japan</Link>. Other
          stops in Asia are priced in{" "}
          <Link href="/guides/esim/asia-esim-japan-trip" className={tools.inlineLink}>Asia eSIM for a Japan trip</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Setup</span>
        <h2 className={styles.sectionTitle}>How Do You Set Up Two eSIMs for One Trip?</h2>
        <ol className={styles.bodyText} style={{ paddingLeft: "1.2rem" }}>
          <li>
            Check the phone: SilkRoam says to dial *#06# and look for an EID, and the phone must not be locked to one
            carrier. Our{" "}
            <Link href="/guides/esim/does-esim-work-in-japan" className={tools.inlineLink}>eSIM compatibility checks</Link>{" "}
            cover the models.
          </li>
          <li>Buy both plans. Each QR code is shown on screen and sent by email.</li>
          <li>
            Install both over Wi-Fi before you fly, and keep Data Roaming off on both. SilkRoam says validity starts only
            when an eSIM first connects at its destination.
          </li>
          <li>
            In Japan, set the Japan eSIM as the data line and turn its roaming on. When you land in China, switch the
            data line to the China eSIM.
          </li>
          <li>
            Keep your home SIM on for calls and SMS codes: SilkRoam&apos;s plans are data only, with no calls or SMS.
          </li>
        </ol>
        <p className={styles.bodyText}>
          Screen by screen: <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to set up an eSIM</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Japan</span>
        <h2 className={styles.sectionTitle}>Which SilkRoam Japan Plan Should You Pick?</h2>
        <p className={styles.bodyText}>
          SilkRoam lists SoftBank, KDDI, Docomo and Rakuten for Japan and does not say which plan uses which. Its plan
          data marks most Japan plans as routed through Hong Kong, and the 10, 20 and 50 GB / 30-day plans as routed
          through Japan, so on those websites see a Japanese IP address.
        </p>
        <SilkTable
          head={["Japan plan", "List price", "Routed via"]}
          rows={SILKROAM_PLANS.japan.map((p) => [p.name, usd(p.usd), p.route === "JP" ? "Japan" : "Hong Kong"])}
          note={`Unlimited: ${usd(SILKROAM_PLANS.japanDaily.usdPerDay)} a day for ${SILKROAM_PLANS.japanDaily.name}. Read ${SILKROAM_CHECKED_AT}.`}
        />
        <SilkroamCta href={SILKROAM_URLS.japan} label="See SilkRoam Japan plans →" placement="silkroam-japan" />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Terms</span>
        <h2 className={styles.sectionTitle}>What If the Plan Is Not Used?</h2>
        <p className={styles.bodyText}>
          {SILKROAM_REFUND} (SilkRoam&apos;s{" "}
          <a href={SILKROAM_SOURCES.refund} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">refund policy</a>,
          read {SILKROAM_CHECKED_AT}.) The store&apos;s footer names the operator as Haikou Longhua Tengyangbo Network
          Technology Studio, with support at support@silkroamesim.com.
        </p>
        <p className={styles.bodyText}>
          Only in Japan? Our <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>Japan eSIM comparison</Link>{" "}
          ranks the single-country plans.
        </p>
      </section>
    </SilkroamGuideLayout>
  );
}
