import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import SilkroamCta from "../../../components/SilkroamCta";
import { EsimCtaTop } from "../../../components/EsimCta";
import { esimLink } from "../../../lib/esim-specs";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  AIRALO_ASIALINK_COUNTRIES,
  AIRALO_CHECKED_AT,
  AIRALO_PLANS,
  SEA8_COUNTRIES,
  SILKROAM_CHECKED_AT,
  SILKROAM_PLANS,
  SILKROAM_REFUND,
  SILKROAM_URLS,
  airaloPlan,
  silkPlan,
  usd,
  type SilkPlan,
} from "../../../lib/silkroam";

/**
 * A42 (8 Dec 2026): "esim japan taiwan", "esim japan hong kong", "esim japan thailand",
 * "best esim for asia trip" (Google suggest, 8 Dec). Japan plus one or more other Asian
 * stops: the cheapest way per combination. SilkRoam has no Taiwan or Singapore plan of its
 * own (/en/store/tw, /taiwan and /sg are 404 on 8 Dec), so those rows point at Airalo.
 * Facts: lib/silkroam.ts.
 */
// C01 (23 Dec 2026, first title change): GSC 24 Nov–21 Dec landed on the question "is there a travel esim
// that covers both japan and other asian countries in one plan?" (3.7) and "asia link esim", so the title says
// one plan covers 18 places and that question is now an H2 answered "Yes" first. Figures from lib/silkroam.ts
// (Airalo Asialink plan data and SilkRoam store pages, read 8 Dec 2026); nothing new added.
const ROUTE = "/guides/esim/asia-esim-japan-trip";
const TITLE = "Asia eSIM for a Japan Trip 2026: One Plan for 18 Places";
const DESCRIPTION =
  "Yes, one Asia eSIM covers Japan plus 17 places (Airalo Asialink: Korea, Taiwan, HK, Thailand, China). When two SilkRoam eSIMs cost less, priced.";

const JP5 = silkPlan(SILKROAM_PLANS.japan, "5 GB / 30 days");
const at5 = (list: SilkPlan[]) => silkPlan(list, "5 GB / 30 days").usd;
const A5_15 = airaloPlan(AIRALO_PLANS.asialink, "5 GB / 15 days");
const A10_30 = airaloPlan(AIRALO_PLANS.asialink, "10 GB / 30 days");
const A10_15 = airaloPlan(AIRALO_PLANS.asialink, "10 GB / 15 days");
const GL5 = silkPlan(SILKROAM_PLANS.global, "5 GB / 30 days");

const PAIRS = [
  { stop: "Hong Kong", second: `Hong Kong ${usd(at5(SILKROAM_PLANS.hongKong))}`, total: JP5.usd + at5(SILKROAM_PLANS.hongKong), href: SILKROAM_URLS.hongKong },
  { stop: "Thailand", second: `Thailand ${usd(at5(SILKROAM_PLANS.thailand))}`, total: JP5.usd + at5(SILKROAM_PLANS.thailand), href: SILKROAM_URLS.thailand },
  { stop: "Vietnam", second: `Vietnam ${usd(at5(SILKROAM_PLANS.vietnam))}`, total: JP5.usd + at5(SILKROAM_PLANS.vietnam), href: SILKROAM_URLS.vietnam },
  { stop: "South Korea", second: `Korea ${usd(at5(SILKROAM_PLANS.korea))}`, total: JP5.usd + at5(SILKROAM_PLANS.korea), href: SILKROAM_URLS.korea },
  { stop: "China, Hong Kong & Macao", second: `China + HK + Macao ${usd(at5(SILKROAM_PLANS.greaterChina))}`, total: JP5.usd + at5(SILKROAM_PLANS.greaterChina), href: SILKROAM_URLS.greaterChina },
  { stop: "Several of: " + SEA8_COUNTRIES, second: `SEA-8 regional ${usd(at5(SILKROAM_PLANS.sea8))}`, total: JP5.usd + at5(SILKROAM_PLANS.sea8), href: SILKROAM_URLS.sea8 },
];

const faq: FaqItem[] = [
  {
    q: "What is the best eSIM for Japan plus other countries in Asia?",
    a: `It depends on the second country. For Japan with Hong Kong, Thailand, Vietnam, Korea or China, two SilkRoam single-country eSIMs are the cheapest in the comparison below: Japan 5 GB / 30 days is ${usd(JP5.usd)} and the second country 5 GB / 30 days is ${usd(at5(SILKROAM_PLANS.hongKong))} to ${usd(at5(SILKROAM_PLANS.greaterChina))}. For Japan with Taiwan or Singapore, SilkRoam has no plan of its own, and Airalo's Asialink (${usd(A10_30.usd)} for 10 GB / 30 days) is the better buy. Prices read ${SILKROAM_CHECKED_AT}.`,
  },
  {
    q: "Is there an Asia eSIM that includes Japan?",
    a: `Airalo's Asialink includes Japan and 17 other places: ${AIRALO_ASIALINK_COUNTRIES}. SilkRoam's only regional plan with Japan is Japan + South Korea; its Southeast Asia plan (SEA-8) does not include Japan, and its Global plan (132 countries listed, including Japan) is ${usd(GL5.usd)} for 5 GB / 30 days.`,
  },
  {
    q: "What eSIM should I get for Japan and Taiwan?",
    a: `Airalo Asialink, which covers both: ${usd(A5_15.usd)} for 5 GB / 15 days or ${usd(A10_30.usd)} for 10 GB / 30 days, read ${AIRALO_CHECKED_AT}. SilkRoam does not sell a Taiwan plan; Taiwan is only in its Global plan, which costs more.`,
  },
  {
    q: "Is it cheaper to buy one regional eSIM or one eSIM per country?",
    a: `Usually one per country, if you do not mind switching the data line at the border. Japan + Thailand on two SilkRoam eSIMs is ${usd(JP5.usd + at5(SILKROAM_PLANS.thailand))} for 5 GB in each country; Airalo Asialink 10 GB / 30 days is ${usd(A10_30.usd)}. A regional eSIM is simpler: one QR code, one balance.`,
  },
  {
    q: "Can I get a refund from SilkRoam?",
    a: SILKROAM_REFUND,
  },
];

const related = [
  { href: "/guides/esim/japan-china-esim", label: "Best eSIM for China and Japan: Google Without a VPN" },
  { href: "/guides/esim/japan-korea-esim", label: "Japan and Korea eSIM: One eSIM or Two?" },
  { href: "/guides/esim/china-esim-from-japan", label: "China eSIM from Japan: No-VPN Setup Before You Fly" },
  { href: "/guides/esim/best-esim-japan", label: "Best eSIM for Japan 2026: Compared by Price" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function AsiaEsimJapanTripPage({ updated }: { updated: PageUpdated }) {
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Asia eSIM with Japan"
      eyebrow={`Prices read ${SILKROAM_CHECKED_AT}`}
      subtitle="Japan plus a second stop in Asia: the cheapest eSIM for each pair, and the two places where a regional eSIM beats buying one per country."
      badges={["Japan + 1 stop from " + usd(Math.min(...PAIRS.map((p) => p.total))), "Taiwan and Singapore: Airalo", "List prices, no estimates"]}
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
              Yes — one Asia eSIM covers Japan and 17 other places: Airalo&apos;s Asialink, {usd(A10_30.usd)} for 10 GB /
              30 days, includes South Korea, Taiwan, Hong Kong, Thailand, Vietnam, Singapore and China.
            </strong>{" "}
            It is the simplest buy and the cheapest for Japan plus Taiwan or Singapore. For Japan plus just one of Hong
            Kong, Thailand, Vietnam, Korea or China, two SilkRoam single-country eSIMs cost less: Japan 5 GB / 30 days
            is {usd(JP5.usd)}, and the second country adds {usd(at5(SILKROAM_PLANS.hongKong))} to{" "}
            {usd(at5(SILKROAM_PLANS.greaterChina))}. List prices read {SILKROAM_CHECKED_AT}; our SilkRoam link takes up
            to 10% off.
          </p>
          <div className={styles.pickCtaRow}>
            <a href={esimLink("airalo")} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
              See Airalo Asialink (18 places) →
            </a>
          </div>
          <SilkroamCta href={SILKROAM_URLS.home} label="Choose your countries on SilkRoam →" placement="silkroam-answer" />
        </div>
      </div>

      <EsimCtaTop />

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>One plan</span>
        <h2 className={styles.sectionTitle}>
          Is There a Travel eSIM That Covers Both Japan and Other Asian Countries in One Plan?
        </h2>
        <p className={styles.bodyText}>
          <strong>Yes. Airalo&apos;s Asialink covers 18 places on one eSIM</strong>: {AIRALO_ASIALINK_COUNTRIES}. It is{" "}
          {usd(A5_15.usd)} for 5 GB / 15 days or {usd(A10_30.usd)} for 10 GB / 30 days (Airalo plan data, read{" "}
          {AIRALO_CHECKED_AT}). SilkRoam&apos;s only regional plan with Japan is Japan + South Korea; its Global plan also
          includes Japan but costs {usd(GL5.usd)} for 5 GB / 30 days.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>By route</span>
        <h2 className={styles.sectionTitle}>Which eSIM for Japan Plus One More Country?</h2>
        <p className={styles.bodyText}>
          5 GB / 30 days in Japan ({usd(JP5.usd)}) plus 5 GB / 30 days for the second stop, all SilkRoam list prices.
        </p>
        <SilkTable
          head={["Japan +", "Second eSIM", "Total, two eSIMs", "Airalo Asialink instead", ""]}
          rows={[
            ...PAIRS.map((p) => [
              p.stop,
              p.second,
              <strong key="t">{usd(p.total)}</strong>,
              `${usd(A10_30.usd)} (10 GB / 30 days)`,
              <a key="l" href={p.href} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">SilkRoam →</a>,
            ]),
            [
              "Taiwan or Singapore",
              `No SilkRoam plan (Global: ${usd(GL5.usd)} for 5 GB)`,
              "—",
              <strong key="a">{`${usd(A10_30.usd)} (10 GB / 30 days)`}</strong>,
              <a key="l" href={esimLink("airalo")} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Airalo →</a>,
            ],
          ]}
          note={
            <>
              SilkRoam prices read on silkroamesim.com, Airalo&apos;s on airalo.com, both {SILKROAM_CHECKED_AT}. Asialink
              is one eSIM with one shared balance; at 10 GB / 15 days it is {usd(A10_15.usd)}. SilkRoam prices are before
              our link&apos;s discount of up to 10%.
            </>
          }
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Regional plans</span>
        <h2 className={styles.sectionTitle}>Is There One Asia eSIM That Covers Japan?</h2>
        <p className={styles.bodyText}>
          <strong>Airalo Asialink</strong> covers {AIRALO_ASIALINK_COUNTRIES}. Plans run from 3 GB / 3 days for{" "}
          {usd(AIRALO_PLANS.asialink[0].usd)} to 20 GB / 30 days for {usd(AIRALO_PLANS.asialink[6].usd)}, and unlimited is{" "}
          {usd(AIRALO_PLANS.asialinkUnlimited[0].usd)} for 7 days (read {AIRALO_CHECKED_AT}).
        </p>
        <p className={styles.bodyText}>
          <strong>SilkRoam&apos;s regional plans</strong> are narrower. Japan + South Korea is one plan; Southeast Asia
          (SEA-8) covers {SEA8_COUNTRIES} but not Japan; China, Hong Kong &amp; Macao is one plan. Its Global plan lists 132
          countries including Japan, Taiwan and Singapore, at {usd(GL5.usd)} for 5 GB / 30 days.
        </p>
        <p className={styles.bodyText}>
          Japan plus China is the case where SilkRoam is built for it: its China data is routed through Hong Kong or
          Singapore so Google works without a VPN. See{" "}
          <Link href="/guides/esim/japan-china-esim" className={tools.inlineLink}>eSIM for Japan and China</Link>, or{" "}
          <Link href="/guides/esim/china-esim-from-japan" className={tools.inlineLink}>China eSIM from Japan</Link> if you
          are buying the China plan after you have arrived in Japan.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>How it works</span>
        <h2 className={styles.sectionTitle}>How Do You Use Two eSIMs on One Trip?</h2>
        <p className={styles.bodyText}>
          Buy both, install both over Wi-Fi before you fly, and keep Data Roaming off on each until you land in its
          country — SilkRoam says validity starts when an eSIM first connects at its destination. At each border, pick the
          local eSIM as the data line. SilkRoam&apos;s plans are data only, so keep your home SIM on for calls and SMS
          codes. Phone screens:{" "}
          <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to set up an eSIM</Link>.
        </p>
        <p className={styles.bodyText}>{SILKROAM_REFUND}</p>
        <SilkroamCta href={SILKROAM_URLS.japan} label="Start with SilkRoam's Japan eSIM →" placement="silkroam-japan" />
      </section>
    </SilkroamGuideLayout>
  );
}
