import Link from "next/link";
import type { ReactNode } from "react";
import styles from "../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../lib/page-dates";
import { checkedLabel } from "../../../lib/attraction-prices";
import { klookEsim, kumanoKoyaTwoDayTour, kumanoSanzanExpressTour } from "../../../lib/klook-links";
import {
  koyasanEkoinTempleLife,
  koyasanOkunoinDayTour,
  koyasanShukuboFudouin,
  koyasanWorldHeritageTicket,
} from "../../../lib/klook-links-a35";

// Task jtk-20261128-A35 (day 2), rewritten for search by task jtk-20261209-R07.
// Every figure was re-read on 9 Dec 2026 by node fetch:
//   nankai.co.jp/traffic/digital/koyasan.html  contents (round trip to Koyasan Station, 2-day
//     Rinkan bus pass except the Tateri, Koya-Ryujin and Kyoto-Koyasan lines, coupons), 2
//     consecutive days, sold from 1 month before, same-day sales until 15:00, no child-only sales
//   koyadeg_price260401.pdf (digital) and koya_price260401.pdf (paper): price per station
//   en_railway/ticket/koyasan  English summary of the same ticket
//   kensaku.nankai.co.jp (Nankai fare search): Namba / Shin-Imamiya → Koyasan ¥1,430, Kansai
//     Airport → Koyasan ¥1,960, Gokurakubashi → Koyasan (cable car) ¥500 — all including the cable car
//   en_railway/traffic/express/kouya.html  Limited Express Koya charge ¥1,100 (¥950 ticketless)
//   rinkan.co.jp koyasan_zensen.pdf (as of 28 Mar 2026): Koyasan Station → Okunoin-mae ¥610,
//     Okunoin-mae → Tamagawa-dori ¥160, Tamagawa-dori → Kongobuji-mae ¥160, Reihokan-mae →
//     Koyasan Station ¥440; 1-day bus pass ¥1,500 from 1 Apr 2026 (rinkan PDF)
//   Kyoto–Koyasan highway bus: rinkan PDF of 9 Mar 2026 (10 Apr – 29 Nov 2026, ¥3,000 / ¥3,200)
//   Nankai GRAN TENKU model course: cable car about 5 minutes; the 4-ride bus course
// No Klook price is printed.
const ROUTE = "/guides/transport/koyasan-world-heritage-ticket";
const CHECKED = checkedLabel("2026-12-09");
const LAST_CHECKED = "2026-12-09";
const OFFICIAL = "https://www.nankai.co.jp/traffic/digital/koyasan.html";
const OFFICIAL_EN = "https://www.nankai.co.jp/en_railway/ticket/koyasan";
const PRICE_PDF = "https://www.nankai.co.jp/lib/traffic/otoku/20260401/pdf/koyadeg_price260401.pdf";
const PAPER_PDF = "https://www.nankai.co.jp/lib/traffic/otoku/20260401/pdf/koya_price260401.pdf";
const FARE_SEARCH = "https://kensaku.nankai.co.jp/pc/U1";
const BUS_FARES = "https://www.rinkan.co.jp/common/pdf/koyasan/fare/koyasan_zensen.pdf";
const KOYA_EXPRESS = "https://www.nankai.co.jp/en_railway/traffic/express/kouya.html";
const KYOTO_BUS =
  "http://www.rinkan.co.jp/blog/wp-content/uploads/2026/03/%E3%80%8C%E4%BA%AC%E9%83%BD%EF%BC%8D%E9%AB%98%E9%87%8E%E5%B1%B1%E3%80%8D%E9%AB%98%E9%80%9F%E3%83%90%E3%82%B9%E3%81%AE%E9%81%8B%E8%A1%8C%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6.pdf";

const TITLE = "Koyasan World Heritage Digital Ticket 2026: Price & Perks";
const DESCRIPTION =
  "The Koyasan World Heritage Ticket is ¥3,980 from Namba, ¥4,880 from Kansai Airport: train and cable car round trip, 2 days of buses, coupons. Worth it?";

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const srcStyle = { color: "var(--text-muted)" } as const;

function Src({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" style={srcStyle}>
      {children}
    </a>
  );
}

export default function KoyasanWorldHeritageTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb={TITLE}
      title={TITLE}
      description={DESCRIPTION}
      h1={TITLE}
      subtitle="Nankai's two-day smartphone ticket from Osaka to Mt. Koya: what it costs from each station, what it covers, when it beats buying the train, cable car and bus separately, and how to fit a temple stay in."
      badges={[`Checked ${CHECKED}`, "¥3,980 from Namba", "2 days"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            The Koyasan World Heritage Digital Ticket costs <strong>¥3,980 for adults from Namba</strong> (child
            ¥2,000) and <strong>¥4,880 from Kansai Airport</strong>, or ¥4,910 from Namba with an outbound seat on the
            Limited Express Koya. It includes a <strong>Nankai round trip to Koyasan Station with the cable car</strong>,{" "}
            <strong>two days of unlimited Nankai Rinkan buses on Koyasan</strong> (Okunoin included) and discount
            coupons for Kongobu-ji, the Kondo, the Konpon Daito and the Reihokan, all valid for 2 consecutive days.
          </p>
          <p className={styles.bodyText}>
            Bought separately, the train and cable car alone are ¥2,860 return from Namba and the bus from Koyasan
            Station to Okunoin is ¥610 each way, so the ticket pays for itself from the second bus ride (¥4,080
            separately). It is a smartphone ticket sold by Nankai from one month before, and on Klook; Nankai&apos;s
            pages checked {CHECKED}.
          </p>
        </>
      }
      main={{ href: koyasanWorldHeritageTicket.url, label: "Check the Koyasan ticket on Klook →" }}
      stats={[
        { label: "From Namba (adult / child)", value: "¥3,980 / ¥2,000" },
        { label: "From Kansai Airport (adult)", value: "¥4,880" },
        { label: "Validity", value: "2 consecutive days" },
        { label: "Pays off", value: "From the 2nd Koyasan bus ride" },
      ]}
      verdict={
        <>
          <strong>In short:</strong> buy it if you will take the Koyasan bus there and back to Okunoin, or stay the
          night at a temple — it is then cheaper than single fares and saves queuing. Skip it only if you walk
          everything on the mountain but one ride.
        </>
      }
      sections={[
        {
          label: "Price",
          title: "How much is the Koyasan World Heritage Ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              ¥3,980 for adults from Namba, Shin-Imamiya, Tengachaya or Sumiyoshitaisha, and ¥4,880 from Kansai
              Airport; the price depends on the station you start from. The paper version sold at station counters
              costs more than the digital one.
            </p>
          ),
          table: {
            head: ["Starting station", "Train + bus (adult / child)", "With outbound Koya seat (adult / child)"],
            rows: [
              ["Namba, Shin-Imamiya, Tengachaya, Sumiyoshitaisha — digital (most visitors)", "¥3,980 / ¥2,000", "¥4,910 / ¥2,460"],
              ["Kansai Airport — digital", "¥4,880 / ¥2,440", "¥5,810 / ¥2,900"],
              ["Sakaihigashi — digital", "¥3,840 / ¥1,930", "¥4,770 / ¥2,390"],
              ["Hashimoto — digital", "¥3,230 / ¥1,630", "¥3,770 / ¥1,900"],
              ["Namba — paper ticket (station counters)", "¥4,210 / ¥2,110", "¥5,200 / ¥2,600"],
              ["Kansai Airport — paper ticket", "¥5,160 / ¥2,580", "¥6,150 / ¥3,070"],
            ],
            note: (
              <>
                Last checked: {LAST_CHECKED} — Nankai price lists dated 1 April 2026:{" "}
                <Src href={PRICE_PDF}>digital ticket (PDF)</Src>, <Src href={PAPER_PDF}>paper ticket (PDF)</Src>; ticket
                page <Src href={OFFICIAL}>nankai.co.jp</Src>. Nankai does not sell child tickets on their own. Klook
                sells the digital ticket at its own price.
              </>
            ),
          },
        },
        {
          label: "What's included",
          title: "What does the Koyasan World Heritage Ticket include?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              A round trip to Koyasan Station (the cable car from Gokurakubashi is part of it), two days of Nankai
              Rinkan buses on the mountain and a set of temple and shop coupons — all valid for the same 2 consecutive
              days.
            </p>
          ),
          table: {
            head: ["Part", "What you get"],
            rows: [
              ["Train + cable car", "Round trip from your station to Koyasan Station, including the Gokurakubashi–Koyasan cable car"],
              ["Bus", "Nankai Rinkan buses on Koyasan for 2 days, incl. Okunoin, Kongobu-ji and the Daimon; not the Tateri, Koya-Ryujin or Kyoto–Koyasan lines"],
              ["Coupons", "Admission discounts at Kongobu-ji, the Kondo, the Konpon Daito and the Reihokan; shop and café discounts (Juzuya Shirobei, Nakamoto Meigyokudo, Koya Chaya Wakyu and others)"],
              ["Limited Express Koya", "Outbound seat only, in the ¥4,910 version; the return is fare-only"],
              ["Validity", "2 consecutive days from the date you pick, for train, bus and coupons alike"],
            ],
            note: (
              <>
                Last checked: {LAST_CHECKED} — <Src href={OFFICIAL}>nankai.co.jp ticket page</Src> and the{" "}
                <Src href={OFFICIAL_EN}>English version</Src>. Coupon benefits may change, Nankai notes.
              </>
            ),
          },
        },
        {
          label: "Worth it?",
          title: "Is the Koyasan World Heritage Ticket worth it vs regular tickets?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Yes, if you ride the Koyasan bus at least twice: train, cable car and two bus rides to and from Okunoin
              cost ¥4,080 separately from Namba against ¥3,980 for the ticket, before the coupons. With one bus ride
              only, single tickets are ¥510 cheaper.
            </p>
          ),
          table: {
            head: ["Your day (adult, from Namba unless noted)", "Separate tickets", "Ticket", "Result"],
            rows: [
              ["Conclusion: 2 or more bus rides on Koyasan", "¥4,080 or more", "¥3,980", "Ticket saves ¥100+ plus coupons"],
              ["Train + cable car only (¥1,430 × 2)", "¥2,860", "¥3,980", "Singles ¥1,120 cheaper"],
              ["+ 1 bus ride, Koyasan Station → Okunoin-mae (¥610)", "¥3,470", "¥3,980", "Singles ¥510 cheaper"],
              ["+ bus there and back to Okunoin (¥610 × 2)", "¥4,080", "¥3,980", "Ticket saves ¥100"],
              ["+ Nankai's model course, 4 rides (¥610 + ¥160 + ¥160 + ¥440)", "¥4,230", "¥3,980", "Ticket saves ¥250"],
              ["+ Koyasan 1-day bus pass (¥1,500)", "¥4,360", "¥3,980", "Ticket saves ¥380"],
              ["Overnight: + two 1-day bus passes (¥3,000)", "¥5,860", "¥3,980", "Ticket saves ¥1,880"],
              ["From Kansai Airport: ¥1,960 × 2 + bus ¥610 × 2", "¥5,140", "¥4,880", "Ticket saves ¥260"],
              ["Outbound Limited Express Koya seat", "¥1,100 (¥950 ticketless)", "+¥930", "Ticket's seat is cheapest"],
            ],
            note: (
              <>
                Last checked: {LAST_CHECKED} — train fares including the ¥500 cable car from{" "}
                <Src href={FARE_SEARCH}>Nankai fare search</Src>; bus fares from the{" "}
                <Src href={BUS_FARES}>Nankai Rinkan Bus fare table (as of 28 Mar 2026)</Src>; the ¥1,500 1-day bus pass
                from 1 April 2026 (Nankai Rinkan Bus); Koya charge from <Src href={KOYA_EXPRESS}>Nankai&apos;s Koya page</Src>;
                ticket <Src href={OFFICIAL}>nankai.co.jp</Src>.
              </>
            ),
          },
        },
        {
          label: "Which to buy",
          title: "Which Koyasan ticket should you buy?",
          body: (
            <>
              <p className={styles.bodyText}>
                Buy the digital ticket from the station you start at: ¥3,980 from Namba or Shin-Imamiya covers most
                visitors staying in Osaka, and the ¥4,910 version is worth it if you want a reserved seat on the way up
                (¥930 extra, less than the ¥1,100 Koya charge). From the airport, the ¥4,880 Kansai Airport version
                works as a direct first stop.
              </p>
              <p className={styles.bodyText}>
                Klook sells the same digital ticket; for a night on the mountain, Klook lists Koyasan temple lodgings,
                and the Okunoin day tour is the alternative if you would rather not plan trains and buses. Data on the
                mountain and the QR ticket both need a working phone.
              </p>
            </>
          ),
          ctas: [
            { href: koyasanWorldHeritageTicket.url, label: "Koyasan World Heritage Digital Ticket on Klook →" },
            { href: koyasanShukuboFudouin.url, label: "Koyasan temple lodging (shukubo) →" },
            { href: koyasanOkunoinDayTour.url, label: "Koyasan & Okunoin day tour from Osaka →" },
            { href: klookEsim.url, label: "Japan eSIM on Klook →" },
          ],
        },
        {
          label: "Getting there",
          title: "How do you get to Koyasan from Osaka or Kyoto?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              From Osaka, take the Nankai Koya Line from Namba to Gokurakubashi and the cable car up to Koyasan
              Station (about 5 minutes) — the route the ticket covers. From Kyoto, ride JR to Shin-Imamiya, where the
              ticket costs the same as from Namba; the direct Kyoto–Koyasan bus runs in spring to autumn only and is
              not included.
            </p>
          ),
          table: {
            head: ["From", "Route", "Fare / time", "Covered by the ticket?"],
            rows: [
              ["Osaka (Namba)", "Nankai Koya Line to Gokurakubashi, cable car to Koyasan Station, Rinkan bus into town", "¥1,430 one way incl. cable car; Koya seat ¥1,100", "Yes — ¥3,980"],
              ["Kansai Airport", "Nankai to the Koya Line and Gokurakubashi, then the cable car", "¥1,960 one way incl. cable car", "Yes — ¥4,880"],
              ["Kyoto (by train)", "JR to Shin-Imamiya (Osaka Loop Line), then Nankai as from Namba", "JR fare extra", "Nankai part only — ¥3,980 from Shin-Imamiya"],
              ["Kyoto (direct bus)", "Kyoto–Koyasan highway bus, Kyoto Station Hachijo exit 8:10 → Okunoin-mae 10:55, once a day", "¥3,000 (Apr–Sep) / ¥3,200 (Oct–Nov) one way; about 160 min; ran 10 Apr – 29 Nov 2026", "No — excluded"],
            ],
            note: (
              <>
                Last checked: {LAST_CHECKED} — <Src href={FARE_SEARCH}>Nankai fare search</Src>,{" "}
                <Src href={KOYA_EXPRESS}>Limited Express Koya</Src>, the ticket&apos;s station list on{" "}
                <Src href={PRICE_PDF}>Nankai&apos;s price list</Src> and the{" "}
                <Src href={KYOTO_BUS}>Keihan Bus / Nankai Rinkan Bus release of 9 Mar 2026</Src>.
              </>
            ),
          },
        },
        {
          label: "Temple stay",
          title: "Can you stay overnight (shukubo) with the Koyasan ticket?",
          stay22: "koyasan",
          body: (
            <>
              <p className={styles.bodyText}>
                Yes. Train, bus and coupons are all valid for 2 consecutive days from the date you choose, so you can go
                up on day 1, sleep at a temple lodging (shukubo) and use the buses again on day 2 before the train back.
                The Limited Express seat is for the outbound trip only; on the way down, use a regular train or buy a
                Koya seat separately.
              </p>
              <p className={styles.bodyText}>
                For a same-day start, Nankai sells the ticket until 15:00 on the day; tickets for later dates can be
                bought at any hour.
              </p>
            </>
          ),
          ctas: [
            { href: koyasanShukuboFudouin.url, label: "Koyasan Syukubou Fudouin on Klook →" },
            { href: koyasanEkoinTempleLife.url, label: "Eko-in temple life experience →" },
          ],
        },
        {
          label: "How to use",
          title: "How do you buy and use the Koyasan ticket?",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              Buy it on your smartphone with a credit card (Visa, Mastercard, JCB, American Express or Diners Club),
              then hold the QR code to the ticket gate and show the bus screen to the driver.
            </p>
          ),
          table: {
            head: ["Step", "Detail"],
            rows: [
              ["Buy", "From one month before the travel date, all year; same-day until 15:00; up to 8 tickets per payment"],
              ["Train", "Hold the QR code to the reader on a compatible ticket gate"],
              ["Bus", "Tap “use ticket” on the bus ticket screen when getting off and show the driver"],
              ["Groups", "One phone can show several tickets (swipe), or tickets can be shared to others' phones"],
              ["Refund", "Free, only if train, bus and coupons are all unused and the ticket is still valid"],
            ],
            note: (
              <>
                Last checked: {LAST_CHECKED} — <Src href={OFFICIAL}>nankai.co.jp ticket page</Src>.
              </>
            ),
          },
          ctas: [{ href: koyasanWorldHeritageTicket.url, label: "Book the Koyasan ticket on Klook →" }],
        },
      ]}
      sameDay={{
        heading: "Koyasan with a guide",
        intro: "If you'd rather not plan the trains and buses, these guided trips cover Koyasan and the Kumano side.",
        tours: [koyasanOkunoinDayTour, kumanoKoyaTwoDayTour, kumanoSanzanExpressTour],
      }}
      links={
        <p className={styles.bodyText}>
          Koyasan is one end of the pilgrimage in our{" "}
          <Link href="/guides/attractions/kumano-kodo-tour" style={linkStyle}>Kumano Kodo tour guide</Link>. For the Osaka days
          around it, see{" "}
          <Link href="/guides/attractions/things-to-do-osaka" style={linkStyle}>things to do in Osaka</Link>, the{" "}
          <Link href="/guides/attractions/osaka-3-day-itinerary" style={linkStyle}>Osaka 3 day itinerary</Link>{" "}
          and the{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" style={linkStyle}>Kansai 5 day itinerary</Link>. Covering
          several Kansai railways in a few days, the{" "}
          <Link href="/guides/transport/kansai-thru-pass" style={linkStyle}>Kansai Thru Pass guide</Link> has its
          successor, the KANSAI RAILWAY PASS LITE, which includes Nankai but no buses. Going on round the Kii Peninsula
          to Kumano and Ise, the{" "}
          <Link href="/guides/transport/ise-kumano-wakayama-area-pass" style={linkStyle}>Ise-Kumano-Wakayama Area Tourist Pass</Link>{" "}
          is JR&apos;s pass for that loop.
        </p>
      }
      faq={[
        {
          q: "How much is the Koyasan World Heritage Ticket?",
          a: `The digital ticket is ¥3,980 for adults (¥2,000 child) from Namba, Shin-Imamiya or Tengachaya, ¥4,880 from Kansai Airport, and ¥4,910 from Namba with an outbound Limited Express Koya seat. The paper version is ¥4,210 from Namba. Nankai, checked ${CHECKED}.`,
        },
        {
          q: "Does the Koyasan World Heritage Ticket include the cable car and the bus to Okunoin?",
          a: "Yes. The round trip runs to Koyasan Station, so the Gokurakubashi–Koyasan cable car is included, and two days of Nankai Rinkan buses on Koyasan cover Okunoin. Only the Tateri, Koya-Ryujin and Kyoto–Koyasan bus lines are excluded.",
        },
        {
          q: "Is the Koyasan World Heritage Ticket worth it?",
          a: "From Namba it pays off from the second bus ride: train and cable car ¥2,860 return plus ¥610 each way to Okunoin is ¥4,080, against ¥3,980 for the ticket, before the temple coupons. With one bus ride only, single tickets are ¥510 cheaper.",
        },
        {
          q: "Can I use the Koyasan ticket from Kyoto?",
          a: "Only for the Nankai part. Take JR to Shin-Imamiya and start the ticket there at the Namba price (¥3,980). The direct Kyoto–Koyasan highway bus, which ran from 10 April to 29 November 2026, is not included.",
        },
        {
          q: "Can I stay overnight at a temple with the ticket?",
          a: "Yes. Train, bus and coupons are valid for 2 consecutive days, so a night at a shukubo fits in; the buses work on both days. The Limited Express seat, if bought, is for the outbound trip only.",
        },
      ]}
      related={[
        { href: "/guides/attractions/kumano-kodo-tour", title: "Kumano Kodo Tour" },
        { href: "/guides/transport/ise-kumano-wakayama-area-pass", title: "Ise-Kumano-Wakayama Area Tourist Pass 2026: Price & Map" },
        { href: "/guides/attractions/things-to-do-osaka", title: "Things to Do in Osaka" },
        { href: "/guides/transport/osaka-transportation", title: "Getting Around Osaka" },
      ]}
      banner={{
        title: "Osaka to Mt. Koya on one ticket",
        desc: "Train and cable car there and back, two days of mountain buses and temple discounts.",
        label: "View the Koyasan ticket →",
      }}
    />
  );
}
