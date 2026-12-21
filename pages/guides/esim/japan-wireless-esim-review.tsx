import { PARTNERS } from "../../../lib/partners";
import JwCouponNote from "../../../components/JwCouponNote";
import Link from "next/link";
import styles from "../../../styles/BestEsimJapan.module.css";
import tools from "../../../styles/Tools.module.css";
import SilkroamGuideLayout, { SilkTable, type FaqItem } from "../../../components/SilkroamGuideLayout";
import KlookLink from "../../../components/KlookLink";
import { klookEsim } from "../../../lib/klook-links";
import { formatUsd, getProvider, pricesCheckedLabel, type EsimProviderId } from "../../../lib/esim-prices";
import { airaloTrackedUrl, pageTag } from "../../../lib/esim-placement";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import {
  JW_ESIM_4G_UNLIMITED,
  JW_ESIM_5G_FIXED,
  JW_ESIM_5G_UNLIMITED,
  JW_ESIM_CHECKED,
  JW_ESIM_PLANS_URL,
  JW_ESIM_SRC,
  JW_ESIM_URL,
  JW_REL,
  jwEsim5g,
  jwPrice,
  type JwEsimPrice,
} from "../../../lib/japan-wireless";

/**
 * A46b (10 Dec 2026): "japan wireless esim", "japan wireless esim review". Japan Wireless (15% on the
 * eSIM from 14 Dec 2026, task jtk-20261215-A02; via=masaru, the same programme as its pocket WiFi) is the main button; Sakura Mobile, Airalo and
 * Klook eSIM stay below it as the comparison.
 *
 * Facts: www.japan-wireless.com/esim and /esim/choosePlan read 10 Dec 2026 — the plan list in the
 * page's own data and the plan terms it shows (see lib/japan-wireless.ts). Sakura Mobile and Airalo
 * 7-day unlimited prices come from the daily price feed (data/esim-prices.json); their speed and
 * hotspot terms are the ones japan-esim-unlimited prints (re-read 5 Dec 2026). Klook eSIM prices
 * are not shown (site rule: they change by date and Klook answers automated reads with HTTP 403).
 * Klook ad ID: none assigned to this page (no spare IDs on 10 Dec 2026), so KlookLink's default.
 */
const ROUTE = "/guides/esim/japan-wireless-esim-review";
const TITLE = "Japan Wireless eSIM Review 2026: Unlimited 5G Prices";
const DESCRIPTION =
  "Japan Wireless eSIM review: 5G Unlimited on KDDI with no daily cap, US$28.28 for 7 days; 4G at 3 GB a day, hotspot limits, setup, refunds and alternatives.";

const usd = (n: number) => `US$${n.toFixed(2)}`;
const yen = (n: number) => `¥${n.toLocaleString("en-US")}`;
const both = (p: JwEsimPrice) => `${usd(p.usd)} (${yen(p.yen)})`;
const U2 = jwEsim5g(2)!;
const U7 = jwEsim5g(7)!;
const U14 = jwEsim5g(14)!;
const U30 = jwEsim5g(30)!;
const G1 = JW_ESIM_4G_UNLIMITED[0];
const PRICE_DAYS = [2, 3, 5, 7, 10, 14, 15, 20, 30];

/** The 7-day unlimited plan of a provider in the daily price feed, as "$xx.xx", or "—". */
const feed7 = (id: EsimProviderId) => {
  const p = getProvider(id).plans.find((x) => x.unlimited && x.days === 7);
  return p ? formatUsd(p.priceUsd) : "—";
};
const FEED_CHECKED = pricesCheckedLabel();
const SAKURA_URL = getProvider("sakura").affiliateUrl;
const AIRALO_URL = airaloTrackedUrl("jw-esim-review-compare", pageTag(ROUTE));

const JW_COUPON = PARTNERS.japanwireless.coupon.trim();

const faq: FaqItem[] = [
  {
    q: "Is Japan Wireless eSIM really unlimited?",
    a: `Its 5G Unlimited plans (KDDI) have no daily data cutoff: Japan Wireless calls them throttle-free in normal use and keeps only a fair-usage clause for extremely heavy use. Its cheaper 4G Unlimited plans (NTT Docomo) are different — 3 GB a day at high speed, then 256 kbps until midnight Japan time. Terms read on its plan page on ${JW_ESIM_CHECKED}.`,
  },
  {
    q: "How much is the Japan Wireless eSIM?",
    a: `5G Unlimited: ${both(U2)} for 2 days, ${both(U7)} for 7 days, ${both(U14)} for 14 days and ${both(U30)} for 30 days. 4G Unlimited starts at ${both(G1)} for a day, and 5G fixed data at ${both(JW_ESIM_5G_FIXED[0])} for ${JW_ESIM_5G_FIXED[0].gb} GB over ${JW_ESIM_5G_FIXED[0].days} days. US-dollar prices as listed on its plan page, yen with the site set to JPY, read ${JW_ESIM_CHECKED}.`,
  },
  {
    q: "Can I use hotspot (tethering) with Japan Wireless eSIM?",
    a: "Yes. On every 5G Unlimited plan the high-speed hotspot allowance is 1 GB per day of the plan in total — 7 GB on a 7-day plan — after which tethering still works but slower. On 4G Unlimited, the 3 GB a day is shared between the phone and any device on the hotspot.",
  },
  {
    q: "Does the Japan Wireless eSIM come with a phone number?",
    a: "No. It is data only: calls go through apps such as LINE, WhatsApp or Skype, and SMS is not supported. For a Japanese 070/080/090 number, Sakura Mobile's Voice + Data plan is the one that has it.",
  },
  {
    q: "When does the Japan Wireless eSIM start, and can I get a refund?",
    a: "The QR code arrives straight after payment, and the plan activates when you arrive in Japan and turn on data roaming, so you can install it at home. Within 30 days of purchase you can ask for a full refund if the QR code has not been scanned, or if your phone turns out to be incompatible or SIM-locked and the eSIM was not activated.",
  },
  {
    q: "Is Japan Wireless legit?",
    a: "Yes. Japan Wireless is run by Inbound Platform Corp. in Tokyo, which has rented pocket WiFi to travellers since 2012 and says it has served 1.6 million of them. Its eSIM support team is in Japan, by chat, email and a Japanese phone number, 7 days a week, in several languages.",
  },
  ...(JW_COUPON
    ? [
        {
          q: "Is there a Japan Wireless eSIM coupon code?",
          a: `Yes: enter ${JW_COUPON} at checkout for ${PARTNERS.japanwireless.couponPercent}% off any Japan Wireless eSIM plan. The same code also takes ${PARTNERS.japanwireless.couponPercent}% off its pocket WiFi rental. The final price shows at checkout before you pay.`,
        },
      ]
    : []),
];

const related = [
  { href: "/guides/esim/japan-wireless-review", label: "Japan Wireless Review 2026: Legit? Prices & JTK10 Code" },
  { href: "/guides/esim/japan-esim-unlimited", label: "Japan eSIM Unlimited Data (2026): Price per Day and Real Speed Caps" },
  { href: "/guides/esim/best-esim-japan", label: "Best eSIM for Japan 2026: 7 Plans by Price & Network" },
  { href: "/guides/esim/sakura-mobile-review", label: "Sakura Mobile Review 2026: eSIM & SIM Card Prices, Legit?" },
];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function JapanWirelessEsimReviewPage({ updated }: { updated: PageUpdated }) {
  const srcLink = (label: string) => (
    <a href={JW_ESIM_SRC} className={tools.inlineLink} target="_blank" rel="noopener noreferrer nofollow">{label}</a>
  );
  return (
    <SilkroamGuideLayout
      route={ROUTE}
      title={TITLE}
      description={DESCRIPTION}
      crumb="Japan Wireless eSIM Review"
      eyebrow={`Prices read ${JW_ESIM_CHECKED}`}
      subtitle="What the Japan Wireless eSIM costs for 2 to 30 days, how unlimited its 5G and 4G plans really are, what the hotspot allows — and how it compares with Sakura Mobile, Airalo and Klook eSIM."
      badges={[`5G Unlimited 7 days ${usd(U7.usd)}`, "No daily cap on 5G", "Free pocket WiFi backup"]}
      faq={faq}
      related={related}
      updated={updated}
      disclosure={
        <>
          Japan Wireless, Sakura Mobile, Airalo and Klook are affiliate partners of this site. We earn a commission if
          you buy through the links on this page, at no extra cost to you. This review is written from each
          company&apos;s published prices and terms, not from a plan of our own.
        </>
      }
    >
      <div className={styles.verdictBox} data-placement="jw-esim-review-answer">
        <div className={styles.verdictHeader}>
          <span className={styles.verdictLabel}>The short answer</span>
        </div>
        <div className={styles.verdictBody}>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            <strong>
              Japan Wireless eSIM is the one to buy for unlimited data with no daily cap: its 5G Unlimited plan runs on
              KDDI (au) 5G, has no daily cutoff, and costs {both(U7)} for 7 days.
            </strong>{" "}
            It is data only, the hotspot gets 1 GB a day at full speed, and if the eSIM cannot connect after its support
            team&apos;s checks, Japan Wireless sends a free pocket WiFi to your hotel. Light users pay less elsewhere —
            its 4G plans and other sellers&apos; fixed plans cost a fraction of this.
          </p>
          <div className={styles.pickCtaRow} style={{ flexWrap: "wrap", gap: "0.6rem" }}>
            <a href={JW_ESIM_PLANS_URL} className={styles.verdictBtn} target="_blank" rel={JW_REL}>
              Choose a Japan Wireless eSIM plan →
            </a>
          </div>
          <JwCouponNote product="esim" />
          <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: "0.6rem", lineHeight: 1.6 }}>
            Prices as listed on its plan page ({srcLink("japan-wireless.com/esim/choosePlan")}), read {JW_ESIM_CHECKED};
            the final price shows at checkout. Overview page:{" "}
            <a href={JW_ESIM_URL} className={tools.inlineLink} target="_blank" rel={JW_REL}>Japan Wireless eSIM</a>.
          </p>
        </div>
      </div>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Prices</span>
        <h2 className={styles.sectionTitle}>How Much Is the Japan Wireless eSIM?</h2>
        <p className={styles.bodyText}>
          5G Unlimited is {both(U7)} for a week and {both(U30)} for 30 days; the price per day falls the longer the plan.
          Japan Wireless lists its prices in US dollars by default; the yen figure is what the same page shows with the
          currency set to JPY.
        </p>
        <SilkTable
          head={["5G Unlimited (KDDI)", "Price (USD)", "Price (JPY)", "Per day", ""]}
          rows={PRICE_DAYS.map((d) => jwEsim5g(d)!).map((p) => [
            `${p.days} days`,
            <strong key="u">{usd(p.usd)}</strong>,
            yen(p.yen),
            usd(p.usd / p.days),
            <a key="l" href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL}>Buy →</a>,
          ])}
          note={
            <>
              Last checked: {JW_ESIM_CHECKED}. Every length from 2 to 20 days is sold, then 25 and 30 days (
              {JW_ESIM_5G_UNLIMITED.length} plans); per-day figures are the price divided by the days. Source:{" "}
              {srcLink("Japan Wireless eSIM plans")}.
            </>
          }
        />
        <JwCouponNote product="esim" />
        <h3 className={styles.sectionTitle} style={{ fontSize: "1.15rem", marginTop: "1.75rem" }}>
          4G Unlimited and 5G fixed-data plans
        </h3>
        <SilkTable
          head={["Plan", "Data", "Price (USD)", "Price (JPY)"]}
          rows={[
            ...JW_ESIM_4G_UNLIMITED.map((p) => [
              `4G Unlimited, ${p.days} day${p.days > 1 ? "s" : ""}`,
              "3 GB a day, then 256 kbps",
              usd(p.usd),
              yen(p.yen),
            ]),
            ...JW_ESIM_5G_FIXED.map((p) => [`5G Fixed, ${p.days} days`, `${p.gb} GB in total`, usd(p.usd), yen(p.yen)]),
          ]}
          note={
            <>
              4G Unlimited runs on NTT Docomo (IIJmio&apos;s network) and is sold for every length from 1 to 30 days —
              a selection is shown. 4G fixed plans from 1 GB are on the same page. Read {JW_ESIM_CHECKED}.
            </>
          }
        />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Data</span>
        <h2 className={styles.sectionTitle}>Is the Japan Wireless eSIM Really Unlimited?</h2>
        <p className={styles.bodyText}>
          <strong>On 5G, yes in the way that matters:</strong> there is no daily allowance after which the speed drops.
          Japan Wireless describes 5G Unlimited as &ldquo;throttle-free in normal use&rdquo; with &ldquo;no daily 3GB
          cutoff&rdquo;, and keeps the usual fair-usage clause: &ldquo;extremely heavy usage may be subject to temporary
          speed management&rdquo;. Most unlimited eSIMs for Japan slow down after 1–3 GB a day (Simbye 2 GB, Airalo 3
          GB, then 1 Mbps), so for streaming, video calls or remote work this is the difference.
        </p>
        <p className={styles.bodyText}>
          <strong>On 4G, no:</strong> the 4G Unlimited plans give 3 GB a day at high speed, then 256 kbps until 00:00
          Japan time. They are cheaper for short stays ({both(G1)} for one day) and fine for maps and messaging, but
          they are the same kind of daily-capped plan as most rivals. Source: {srcLink("plan specifications")}, read{" "}
          {JW_ESIM_CHECKED}. Every Japan plan&apos;s daily threshold side by side:{" "}
          <Link href="/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>unlimited data eSIM for Japan</Link>.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Hotspot</span>
        <h2 className={styles.sectionTitle}>Can You Share the Japan Wireless eSIM as a Hotspot?</h2>
        <p className={styles.bodyText}>
          Yes, with a limit. On 5G Unlimited, the high-speed hotspot allowance is 1 GB per day of the plan in total — 7
          GB on a 7-day plan, 14 GB on a 14-day plan — and after that tethering keeps working at a reduced speed. On 4G
          Unlimited, the 3 GB a day is shared between the phone and everything connected to it. If a laptop on the hotspot
          is the reason you want unlimited, Airalo (no tethering limit stated, 3 GB a day at full speed) or a rented
          router suits better; for a group sharing one connection all day, the{" "}
          <Link href="/guides/esim/japan-wireless-review" className={tools.inlineLink}>Japan Wireless pocket WiFi</Link>{" "}
          (up to 8 devices, no daily cap, {yen(jwPrice(7))} for 7 days with delivery) is the same company&apos;s answer
          (how it stacks up against the airport-counter rental:{" "}
          <Link href="/guides/esim/japan-wireless-vs-ninja-wifi" className={tools.inlineLink}>Japan Wireless vs Ninja WiFi</Link>;
          against every rental company:{" "}
          <Link href="/guides/esim/best-pocket-wifi-japan" className={tools.inlineLink}>pocket WiFi in Japan</Link>).
          How its daily cap compares with Saily, Airalo, Simbye and Holafly is in our{" "}
          <Link href="/guides/esim/best-esim-japan-reddit" className={tools.inlineLink}>best Japan eSIM Reddit picks</Link> table.
        </p>
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Setup and support</span>
        <h2 className={styles.sectionTitle}>How Do You Set Up the Japan Wireless eSIM?</h2>
        <p className={styles.bodyText}>
          Buy the plan, and the QR code shows on screen straight away and arrives by email. Scan it (or enter it by hand)
          before you fly; the plan activates when you land in Japan and switch on data roaming for the eSIM line. No
          identity check (eKYC) is needed, and any eSIM-capable phone works — tablets and smartwatches are not
          guaranteed. The checks to run before you buy (carrier unlock, EID) are in{" "}
          <Link href="/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>how to get an eSIM for Japan</Link>.
        </p>
        <p className={styles.bodyText}>
          <strong>Support and the &ldquo;Plan B&rdquo; guarantee:</strong> the support team is in Japan, 7 days a week by
          chat, email and a Japanese phone number, in several languages. If the eSIM still cannot connect after their guided checks (on a
          compatible phone), Japan Wireless ships a free pocket WiFi to your hotel or accommodation for the trip.{" "}
          <strong>Refund:</strong> within 30 days of purchase, in full, if the QR code has not been scanned — or if the
          phone is incompatible or SIM-locked and the eSIM was not activated. Source: {srcLink("japan-wireless.com")}, read{" "}
          {JW_ESIM_CHECKED}.
        </p>
      </section>

      <section className={styles.comparisonSection}>
        <span className={styles.sectionLabel}>Compared</span>
        <h2 className={styles.sectionTitle}>Japan Wireless eSIM vs Sakura Mobile, Airalo and Klook eSIM</h2>
        <SilkTable
          head={["eSIM", "Unlimited, 7 days", "Full speed per day", "Hotspot", "Network", ""]}
          rows={[
            [
              "Japan Wireless 5G Unlimited",
              <strong key="p">{usd(U7.usd)}</strong>,
              "No daily cap (fair use for extreme use)",
              "1 GB a day at high speed",
              "au (KDDI) 5G",
              <span key="l">
                <a href={JW_ESIM_PLANS_URL} className={styles.tdLink} target="_blank" rel={JW_REL}>Japan Wireless →</a>
                <JwCouponNote product="esim" inline />
              </span>,
            ],
            [
              "Sakura Mobile Unlimited",
              feed7("sakura"),
              "No daily limit (“high speed: unlimited”)",
              "Capped at 30 GB or less, by plan length",
              "au (KDDI) 5G",
              <a key="l" href={SAKURA_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Sakura Mobile →</a>,
            ],
            [
              "Airalo Unlimited",
              feed7("airalo"),
              "3 GB, then 1 Mbps",
              "No limit stated; counts toward the 3 GB",
              getProvider("airalo").network,
              <a key="l" href={AIRALO_URL} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Airalo →</a>,
            ],
            [
              `${klookEsim.name} (unlimited tier)`,
              "By date on Klook",
              "10 GB, then 128 kbps",
              "Allowed",
              "SoftBank 5G",
              <KlookLink key="l" href={klookEsim.url} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">Klook →</KlookLink>,
            ],
          ]}
          note={
            <>
              Japan Wireless: its plan page, {JW_ESIM_CHECKED}. Sakura Mobile and Airalo: 7-day unlimited list price in the
              daily price feed (checked {FEED_CHECKED}); their speed and hotspot terms as re-read on their own sites on 5
              Dec 2026. Klook eSIM prices change by date and currency, so none is shown; its terms are from the listing.
              Sakura Mobile is also the one with a Japanese phone number (Voice + Data) — see the{" "}
              <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>Sakura Mobile review</Link>; all
              seven main Japan eSIMs are in{" "}
              <Link href="/guides/esim/best-esim-japan" className={tools.inlineLink}>best eSIM for Japan</Link>. Sakura
              Mobile against Japan Wireless at 7 and 14 days, side by side, is in the{" "}
              <Link href="/guides/esim/sakura-mobile-review" className={tools.inlineLink}>Sakura Mobile eSIM review</Link>.
            </>
          }
        />
        <div className={styles.pickCtaRow} style={{ marginTop: "1rem", flexWrap: "wrap", gap: "0.6rem" }} data-placement="jw-esim-review-compare">
          <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.pickCta}>
            Get Japan Wireless eSIM →
          </a>
          <a href={SAKURA_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Check Sakura Mobile eSIM →
          </a>
          <a href={AIRALO_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
            Check Airalo Unlimited →
          </a>
          <KlookLink href={klookEsim.url} className={styles.pickCta} target="_blank" rel="sponsored nofollow noopener">
            {klookEsim.ctaLabel}
          </KlookLink>
        </div>
        <JwCouponNote product="esim" />
      </section>

      <section className={styles.bodySection}>
        <span className={styles.sectionLabel}>Verdict</span>
        <h2 className={styles.sectionTitle}>Who Should Buy the Japan Wireless eSIM?</h2>
        <p className={styles.bodyText}>
          Buy 5G Unlimited if you will use a lot of data on your own phone — streaming, video calls, photo backups — and
          want no daily speed drop, with support you can phone in Japan and a pocket WiFi as a fallback. Choose Airalo if
          the hotspot matters more than the phone, Sakura Mobile if you need a Japanese phone number, and Klook eSIM if
          you book the rest of the trip on Klook. If maps and messaging are all you need, a fixed 5–10 GB plan costs
          less: prices in the{" "}
          <Link href="/guides/esim/cheapest-esim-japan" className={tools.inlineLink}>cheapest eSIM for Japan</Link>{" "}
          ranking, and every provider&apos;s price per GB and per day in{" "}
          <Link href="/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>Japan eSIM cost</Link>.
        </p>
        <div className={styles.pickCtaRow} style={{ marginTop: "0.75rem" }} data-placement="jw-esim-review-bottom">
          <a href={JW_ESIM_PLANS_URL} target="_blank" rel={JW_REL} className={styles.pickCta}>
            See Japan Wireless eSIM plans — {usd(U7.usd)} / 7 days →
          </a>
        </div>
        <JwCouponNote product="esim" />
      </section>
    </SilkroamGuideLayout>
  );
}
