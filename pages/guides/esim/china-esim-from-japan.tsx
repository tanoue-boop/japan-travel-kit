import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import SilkroamCta from "../../../components/SilkroamCta";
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
  silkPlan,
  usd,
} from "../../../lib/silkroam";

/**
 * A42 (8 Dec 2026): "esim for china from japan", "japan to china esim", "esim china no vpn",
 * "china esim travel" (Google suggest, 8 Dec). The China leg for a traveller who is in, or
 * passing through, Japan: which China plan, buying it from Japan, what to skip. Planning
 * both countries together is japan-china-esim. Facts: lib/silkroam.ts.
 */
const ROUTE = "/guides/esim/china-esim-from-japan";
const TITLE = "China eSIM from Japan 2026: No-VPN Setup Before You Fly";
const DESCRIPTION =
  "Flying from Japan to China? Buy a SilkRoam China eSIM in Japan, install it on hotel Wi-Fi and land with Google and WhatsApp working, no VPN. Plans priced.";

const GC = SILKROAM_PLANS.greaterChina;
const CN = SILKROAM_PLANS.china;
const GC5 = silkPlan(GC, "5 GB / 30 days");
const CN5 = silkPlan(CN, "5 GB / 30 days");

const faq: FaqItem[] = [
  {
    q: "Can I buy a China eSIM while I am in Japan?",
    a: "Yes. SilkRoam delivers the QR code on screen and by email right after payment (PayPal, Visa or Mastercard), so you can buy and install it on hotel Wi-Fi in Japan the day before you fly. Keep Data Roaming off for the China eSIM until you land; its validity starts when it first connects in China.",
  },
  {
    q: "Which SilkRoam plan should I buy for China?",
    a: `For most trips, the China, Hong Kong & Macao plan: 5 GB / 30 days is ${usd(GC5.usd)}, against ${usd(CN5.usd)} for the China Mainland plan, and it also covers Hong Kong and Macao. SilkRoam says it uses Singapore routing. The China Mainland plans run on China Mobile 5G with Hong Kong routing. Avoid the China Mainland 50 GB / 30 days and 3 GB-a-day unlimited plans if you need Google: SilkRoam's plan data marks them as local breakout. Prices read ${SILKROAM_CHECKED_AT}.`,
  },
  {
    q: "Will Google, WhatsApp and Instagram work in China on SilkRoam?",
    a: "SilkRoam says yes: its China page says the plans route via Hong Kong / Singapore roaming gateways, so Google, WhatsApp, Instagram, YouTube and ChatGPT \"work immediately upon arrival with no separate VPN app needed\". This is SilkRoam's statement; we have not tested it.",
  },
  {
    q: "Should I keep my Japan eSIM when I go to China?",
    a: "You can. Phones hold several eSIMs; switch the data line to the China eSIM when you land, and back to the Japan one if you return to Japan while its plan is still valid.",
  },
  {
    q: "Can I get a refund on a SilkRoam China eSIM?",
    a: SILKROAM_REFUND,
  },
];

const related = [
  { href: "/guides/esim/japan-china-esim", label: "eSIM for Japan and China: No-VPN Plans & Prices" },
  { href: "/guides/esim/asia-esim-japan-trip", label: "Asia eSIM for a Japan Trip: Taiwan, Hong Kong, Thailand" },
  { href: "/guides/esim/japan-korea-esim", label: "Japan and Korea eSIM: One eSIM or Two?" },
  { href: "/guides/esim/how-to-set-up-esim-japan", label: "How to Set Up an eSIM for Japan" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ChinaEsimFromJapanPage({ updated }: { updated: PageUpdated }) {
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="China eSIM from Japan"
      eyebrow={`Prices read ${SILKROAM_CHECKED_AT}`}
      subtitle="Going on to China after Japan: which China eSIM to buy, how to install it before you leave Japan, and the plans that will not get you Google."
      badges={[`China from ${usd(GC[0].usd)}`, "Hong Kong / Singapore routing", "QR code on screen and by email"]}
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
              Buy SilkRoam&apos;s China, Hong Kong &amp; Macao eSIM while you are still in Japan — {usd(GC5.usd)} for 5 GB /
              30 days — and install it on Wi-Fi the night before you fly.
            </strong>{" "}
            SilkRoam routes the data through Singapore or Hong Kong, and says Google, WhatsApp, Instagram and YouTube then
            work in mainland China without a separate VPN. Keep its Data Roaming off until you land. Prices are list
            prices read {SILKROAM_CHECKED_AT}; our link takes up to 10% off.
          </p>
          <SilkroamCta href={SILKROAM_URLS.greaterChina} label="Get SilkRoam China + HK + Macao eSIM →" placement="silkroam-answer" />
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Plans</span>
        <h2 className={styles.sectionTitle}>Which China eSIM Should You Buy?</h2>
        <p className={styles.bodyText}>
          SilkRoam&apos;s two China plans side by side, with Airalo&apos;s China plan for reference. List prices in US
          dollars from each provider&apos;s site, read {SILKROAM_CHECKED_AT}.
        </p>
        <SilkTable
          head={["Data", "SilkRoam China + HK + Macao", "SilkRoam China Mainland", "Airalo China"]}
          rows={["1 GB / 7 days", "3 GB / 15 days", "5 GB / 30 days", "10 GB / 30 days", "20 GB / 30 days"].map((n) => {
            const g = GC.find((p) => p.name === n);
            const c = CN.find((p) => p.name === n);
            const a = AIRALO_PLANS.china.find((p) => p.name === n);
            return [n, g ? usd(g.usd) : "—", c ? usd(c.usd) : "—", a ? usd(a.usd) : "—"];
          })}
          note={
            <>
              SilkRoam China + HK + Macao: China Unicom 5G / SmarTone 5G / CTM, Singapore routing. SilkRoam China Mainland:
              China Mobile 5G, Hong Kong routing. Airalo China (&ldquo;Chinacom&rdquo;): China Unicom 5G, excludes Hong Kong
              and Macao; Airalo&apos;s plan data does not say whether Google works on it ({usd(AIRALO_PLANS.china[0].usd)} for
              3 GB / 7 days, read {AIRALO_CHECKED_AT}).{" "}
              <a href={esimLink("airalo")} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">Airalo →</a>
            </>
          }
        />
        <SilkroamCta href={SILKROAM_URLS.china} label="See SilkRoam China Mainland plans →" placement="silkroam-china" />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Avoid</span>
        <h2 className={styles.sectionTitle}>Which China Plans Will Not Get You Google?</h2>
        <p className={styles.bodyText}>
          SilkRoam&apos;s{" "}
          <a href={SILKROAM_SOURCES.china} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">China page</a>{" "}
          says its plans route via Hong Kong / Singapore gateways. Its own plan data, though, marks two China Mainland plans
          as local breakout: {SILKROAM_PLANS.chinaLocal.join(" and ")}. Local breakout means the traffic leaves the network
          inside mainland China, so those two are the ones to skip if you need Google, WhatsApp or Instagram. The store does
          not label this on the plan buttons.
        </p>
        <p className={styles.bodyText}>
          Unlimited China Mainland plans that are Hong Kong-routed start at {usd(SILKROAM_PLANS.chinaDaily.usdPerDay)} a day
          ({SILKROAM_PLANS.chinaDaily.name}).
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>From Japan</span>
        <h2 className={styles.sectionTitle}>How Do You Set It Up Before Leaving Japan?</h2>
        <ol className={styles.bodyText} style={{ paddingLeft: "1.2rem" }}>
          <li>
            Check the phone shows an EID when you dial *#06# and is not locked to a carrier — the same check as for your
            Japan eSIM (<Link href="/guides/esim/does-esim-work-in-japan" className={tools.inlineLink}>eSIM compatibility</Link>).
          </li>
          <li>Buy the China plan on hotel Wi-Fi in Japan. The QR code appears on screen and arrives by email.</li>
          <li>Install it the evening before you fly, and leave Data Roaming off for the new line.</li>
          <li>Use your Japan eSIM until you board. Validity of the China plan starts when it first connects in China.</li>
          <li>On landing, switch the data line to the China eSIM and turn its Data Roaming on.</li>
        </ol>
        <p className={styles.bodyText}>
          SilkRoam&apos;s plans are data only — no calls, no SMS, hotspot allowed. Keep your home SIM on to receive SMS
          codes.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Terms</span>
        <h2 className={styles.sectionTitle}>What If Your China Trip Changes?</h2>
        <p className={styles.bodyText}>
          {SILKROAM_REFUND} (
          <a href={SILKROAM_SOURCES.refund} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">refund policy</a>,
          read {SILKROAM_CHECKED_AT}; it also lists personal travel changes among the claims that are not eligible.) So if the
          China dates are not fixed, wait to install the QR code until they are, and remember the unused-plan refund window
          is 30 days from purchase. The store&apos;s footer names the operator
          as Haikou Longhua Tengyangbo Network Technology Studio.
        </p>
      </section>
    </SilkroamGuideLayout>
  );
}
