import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import SilkroamCta from "../../../components/SilkroamCta";
import KlookLink from "../../../components/KlookLink";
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
 * A42 (8 Dec 2026): "japan and korea esim", "japan korea esim", "esim japan korea" (Google
 * suggest, 8 Dec). One eSIM for both countries, or one per country, priced at 5 and 10 GB.
 * Facts: lib/silkroam.ts (SilkRoam store pages and Airalo plan data, read 8 Dec 2026).
 */
const ROUTE = "/guides/esim/japan-korea-esim";
const TITLE = "Japan and Korea eSIM 2026: One eSIM or Two? Prices";
const DESCRIPTION =
  "Japan and South Korea on one trip: SilkRoam's Japan + Korea eSIM from $2.99, two single eSIMs for $15.98 at 5 GB each, and Airalo Asialink compared.";

const JK5 = silkPlan(SILKROAM_PLANS.japanKorea, "5 GB / 30 days");
const JK10 = silkPlan(SILKROAM_PLANS.japanKorea, "10 GB / 30 days");
const JK3 = silkPlan(SILKROAM_PLANS.japanKorea, "3 GB / 15 days");
const JP5 = silkPlan(SILKROAM_PLANS.japan, "5 GB / 30 days");
const KR5 = silkPlan(SILKROAM_PLANS.korea, "5 GB / 30 days");
const JP3 = silkPlan(SILKROAM_PLANS.japan, "3 GB / 15 days");
const KR3 = silkPlan(SILKROAM_PLANS.korea, "3 GB / 15 days");
const TWO5 = JP5.usd + KR5.usd;
const TWO3 = JP3.usd + KR3.usd;
const A5_30 = airaloPlan(AIRALO_PLANS.asialink, "5 GB / 30 days");
const A10_30 = airaloPlan(AIRALO_PLANS.asialink, "10 GB / 30 days");
const A5_15 = airaloPlan(AIRALO_PLANS.asialink, "5 GB / 15 days");
const AKR5 = airaloPlan(AIRALO_PLANS.korea, "5 GB / 30 days");

const faq: FaqItem[] = [
  {
    q: "Is there one eSIM for Japan and South Korea?",
    a: `Yes. SilkRoam sells a Japan + South Korea eSIM (it calls it JPKR-2) from ${usd(SILKROAM_PLANS.japanKorea[0].usd)} for 1 GB / 7 days; 5 GB / 30 days is ${usd(JK5.usd)} and 10 GB / 30 days is ${usd(JK10.usd)}. Airalo's Asialink also covers both, with 16 other places: 5 GB / 30 days is ${usd(A5_30.usd)}. SilkRoam prices read ${SILKROAM_CHECKED_AT}, Airalo ${AIRALO_CHECKED_AT}.`,
  },
  {
    q: "Is one Japan-Korea eSIM cheaper than two separate eSIMs?",
    a: `Not at 5 GB per country. Two SilkRoam single-country eSIMs — Japan 5 GB / 30 days and Korea 5 GB / 30 days — are ${usd(TWO5)} for 10 GB in total, against ${usd(JK10.usd)} for SilkRoam's 10 GB Japan + Korea plan and ${usd(A10_30.usd)} for Airalo Asialink 10 GB / 30 days. The combined eSIM wins when you need less: 5 GB shared across both countries is ${usd(JK5.usd)}.`,
  },
  {
    q: "Which networks does SilkRoam use in Korea and Japan?",
    a: "SilkRoam lists SKTelecom 5G and LG Uplus 5G for its South Korea plans, and SoftBank, KDDI, Docomo and Rakuten for Japan, without saying which plan uses which. For the Japan + Korea plan it says only \"leading local carriers (5G/4G)\".",
  },
  {
    q: "Can I install a Japan and a Korea eSIM before I leave home?",
    a: "Yes. SilkRoam says you can install the QR code before departure and keep Data Roaming off for that eSIM until you land; validity starts when the eSIM first connects at its destination. Install both, then switch the data line when you change country.",
  },
  {
    q: "Does the SilkRoam Japan + Korea eSIM include calls or a phone number?",
    a: "No. SilkRoam's plans are data only, with no voice calls or SMS; personal hotspot is supported. Keep your home SIM on for SMS codes.",
  },
  {
    q: "Can I get a refund from SilkRoam?",
    a: SILKROAM_REFUND,
  },
];

const related = [
  { href: "/guides/esim/japan-china-esim", label: "eSIM for Japan and China: No-VPN Plans & Prices" },
  { href: "/guides/esim/asia-esim-japan-trip", label: "Asia eSIM for a Japan Trip: Taiwan, Hong Kong, Thailand" },
  { href: "/guides/esim/japan-esim-2-weeks", label: "Japan eSIM for 2 Weeks: How Much Data You Need" },
  { href: "/guides/esim/best-esim-japan", label: "Best eSIM for Japan 2026: Compared by Price" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanKoreaEsimPage({ updated }: { updated: PageUpdated }) {
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Japan + Korea eSIM"
      eyebrow={`Prices read ${SILKROAM_CHECKED_AT}`}
      subtitle="One eSIM that covers Japan and South Korea, or one for each country: what each costs at 3, 5 and 10 GB, and when each is the better buy."
      badges={[`Japan + Korea from ${usd(SILKROAM_PLANS.japanKorea[0].usd)}`, "Data only, hotspot allowed", "Starts when it first connects"]}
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
              Up to about 5 GB for the whole trip, buy SilkRoam&apos;s Japan + Korea eSIM: {usd(JK5.usd)} for 5 GB / 30
              days on one QR code.
            </strong>{" "}
            Need 5 GB in each country? Two single-country SilkRoam eSIMs cost {usd(TWO5)} for 10 GB, less than the 10 GB
            combined plan ({usd(JK10.usd)}) or Airalo Asialink 10 GB / 30 days ({usd(A10_30.usd)}). Prices are list
            prices read {SILKROAM_CHECKED_AT}; our link takes up to 10% off.
          </p>
          <SilkroamCta href={SILKROAM_URLS.japanKorea} label="Get SilkRoam Japan + Korea eSIM →" placement="silkroam-answer" />
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compared</span>
        <h2 className={styles.sectionTitle}>How Much Is a Japan and Korea eSIM?</h2>
        <p className={styles.bodyText}>
          The same trip three ways. List prices in US dollars from each provider&apos;s own site, read {SILKROAM_CHECKED_AT}.
        </p>
        <SilkTable
          head={["Option", "Small trip", "5 GB in total", "About 10 GB in total", ""]}
          rows={[
            [
              "SilkRoam Japan + Korea, one eSIM",
              `${JK3.name}: ${usd(JK3.usd)}`,
              <strong key="5">{`${JK5.name}: ${usd(JK5.usd)}`}</strong>,
              `${JK10.name}: ${usd(JK10.usd)}`,
              <a key="l" href={SILKROAM_URLS.japanKorea} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">SilkRoam →</a>,
            ],
            [
              "SilkRoam Japan eSIM + Korea eSIM",
              `3 GB / 15 days each: ${usd(TWO3)}`,
              "—",
              <strong key="10">{`5 GB / 30 days each: ${usd(TWO5)}`}</strong>,
              <a key="l" href={SILKROAM_URLS.korea} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">SilkRoam →</a>,
            ],
            [
              "Airalo Asialink, one eSIM",
              `3 GB / 3 days: ${usd(AIRALO_PLANS.asialink[0].usd)}`,
              `${A5_15.name}: ${usd(A5_15.usd)}; 30 days: ${usd(A5_30.usd)}`,
              `${A10_30.name}: ${usd(A10_30.usd)}`,
              <a key="l" href={esimLink("airalo")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Airalo →</a>,
            ],
            [
              "Klook Japan eSIM + a Korea eSIM",
              `Japan from ${KLOOK_ESIM_FROM} (listing read 6 Nov 2026)`,
              "Korea not included",
              "—",
              <KlookLink key="l" href={klookEsim.url} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Klook →</KlookLink>,
            ],
          ]}
          note={
            <>
              SilkRoam prices are before our link&apos;s discount of up to 10%. Airalo&apos;s Korea-only plan (SK 5G) is{" "}
              {usd(AKR5.usd)} for 5 GB / 30 days, read {AIRALO_CHECKED_AT}. Klook answers automated reads with HTTP 403, so
              its Korea eSIM prices are not shown here.
            </>
          }
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Which one</span>
        <h2 className={styles.sectionTitle}>One eSIM or Two for Japan and Korea?</h2>
        <p className={styles.bodyText}>
          <strong>One combined eSIM</strong> is simplest: one QR code, nothing to switch at the border, and the data is
          shared, so it does not matter how the trip splits between the two countries. SilkRoam&apos;s Japan + Korea plan
          is the cheaper combined option at 5 GB ({usd(JK5.usd)} against Airalo&apos;s {usd(A5_30.usd)} for 30 days).
        </p>
        <p className={styles.bodyText}>
          <strong>Two single-country eSIMs</strong> cost less per GB once you need more data: SilkRoam&apos;s Japan and
          Korea 5 GB / 30-day plans are {usd(JP5.usd)} each. You install both before the trip and change the data line
          when you cross. For Korea SilkRoam lists SKTelecom 5G and LG Uplus 5G. Adding Taiwan, Hong Kong or Thailand to
          the trip? See{" "}
          <Link href="/guides/esim/asia-esim-japan-trip" className={tools.inlineLink}>Asia eSIM for a Japan trip</Link>.
        </p>
        <SilkroamCta href={SILKROAM_URLS.korea} label="See SilkRoam South Korea plans →" placement="silkroam-korea" />
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>All plans</span>
        <h2 className={styles.sectionTitle}>Every SilkRoam Plan for Japan and Korea</h2>
        <SilkTable
          head={["Plan", "Japan + Korea", "Japan only", "Korea only"]}
          rows={["1 GB / 7 days", "3 GB / 15 days", "5 GB / 30 days", "10 GB / 30 days", "20 GB / 30 days"].map((n) => {
            const jk = SILKROAM_PLANS.japanKorea.find((p) => p.name === n);
            const jp = SILKROAM_PLANS.japan.find((p) => p.name === n);
            const kr = SILKROAM_PLANS.korea.find((p) => p.name === n);
            return [n, jk ? usd(jk.usd) : "—", jp ? usd(jp.usd) : "—", kr ? usd(kr.usd) : "—"];
          })}
          note={`Unlimited on the Japan + Korea plan: ${usd(SILKROAM_PLANS.japanKoreaDaily.usdPerDay)} a day, ${SILKROAM_PLANS.japanKoreaDaily.name}. List prices from silkroamesim.com, read ${SILKROAM_CHECKED_AT}.`}
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Setup and terms</span>
        <h2 className={styles.sectionTitle}>When Do You Install It, and What If You Do Not Use It?</h2>
        <p className={styles.bodyText}>
          Check that the phone shows an EID when you dial *#06# and is not locked to a carrier, then install the QR code
          over Wi-Fi before you fly. SilkRoam says to keep Data Roaming off for the eSIM until you land; validity begins
          when it first connects at the destination. The phone setup is the same as for Japan alone:{" "}
          <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to set up an eSIM</Link>.
        </p>
        <p className={styles.bodyText}>
          {SILKROAM_REFUND} (
          <a href={SILKROAM_SOURCES.refund} className={tools.inlineLink} target="_blank" rel="sponsored nofollow noopener">refund policy</a>,
          read {SILKROAM_CHECKED_AT}.)
        </p>
      </section>
    </SilkroamGuideLayout>
  );
}
