import {
  jrKansaiAreaPass3276,
  jrKansaiWideAreaPass,
  kintetsuRailPass,
  klookEsim,
  kyotoNaraArashiyamaTour,
  osakaAmazingPass,
  osakaStayAreas,
  type KlookSameDayCard,
} from "./klook-links";
import { kansaiRailwayPass } from "./klook-links-p1202";

// ---------------------------------------------------------------------------
// /guides/transport/kansai-thru-pass, added 5 Dec 2026 (task-jtk-20261205-05).
//
// Every listing below was found in the www.klook.com search index on 5 Dec 2026 (Klook
// answers automated reads of /activity/ pages with 403):
//   1329   Kansai Railway Pass Lite (URL slug still "kansai-thru-pass-osaka") — kansaiRailwayPass
//   82312  Osaka Amazing Pass — osakaAmazingPass
//   15984  Kintetsu Rail Pass (1 Day / 2 Days / 5 Days / Plus) — kintetsuRailPass
//   3276   JR West Kansai Area Pass — jrKansaiAreaPass3276
//   3277   JR West Kansai WIDE Area Pass — jrKansaiWideAreaPass
// No new Klook URL. The page is not in data/klook-adids.json pages (spare is empty), so the
// links fall back to ?aid=119070. No Klook price appears on the page.
// ---------------------------------------------------------------------------

const esim = { label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", url: klookEsim.url };

/** Directly under the comparison table: one card per pass (5%), then the eSIM (20%). */
export const kansaiThruPassCards: KlookSameDayCard[] = [
  {
    label: "KANSAI RAILWAY PASS LITE (2 or 3 days)",
    kind: "Pass · Private railways",
    ctaLabel: "Check the Railway Pass LITE →",
    url: kansaiRailwayPass.url,
    why: "The Thru Pass's successor: Osaka Metro, Hankyu, Hanshin, Keihan, Kintetsu and Nankai on consecutive days. No JR, no Kyoto City Subway, no buses.",
  },
  {
    label: osakaAmazingPass.title,
    kind: "Pass · Osaka city",
    ctaLabel: "Check the Osaka Amazing Pass →",
    url: osakaAmazingPass.url,
    why: "Osaka-only days: the Metro, city buses and the private lines inside Osaka City, plus about 40 attractions.",
  },
  {
    label: kintetsuRailPass.title,
    kind: "Pass · Kintetsu",
    ctaLabel: "Check the Kintetsu Rail Pass →",
    url: kintetsuRailPass.url,
    why: "Namba to Nara Park and on to Kyoto, or five days out to Ise-Shima and Nagoya.",
  },
  {
    label: jrKansaiAreaPass3276.title,
    kind: "Pass · JR",
    ctaLabel: "Check the Kansai Area Pass →",
    url: jrKansaiAreaPass3276.url,
    why: "JR and the HARUKA from Kansai Airport to Kyoto — the one thing none of the private-railway passes cover.",
  },
  {
    label: jrKansaiWideAreaPass.title,
    kind: "Pass · JR, wide",
    ctaLabel: "Check the Kansai WIDE Area Pass →",
    url: jrKansaiWideAreaPass.url,
    why: "Five days with the shinkansen to Okayama, Kinosaki Onsen or Amanohashidate.",
  },
  { ...esim, kind: "Data", why: "Every pass on this page is a QR code on your phone, scanned at the gate." },
];

/** Lower on the page: a guided day (6.5%), a base in Namba (6.5%), the eSIM (20%). */
export const kansaiThruPassTripPrep: KlookSameDayCard[] = [
  {
    label: kyotoNaraArashiyamaTour.title,
    kind: "Day tour from Osaka",
    ctaLabel: "Check the Osaka departure →",
    url: kyotoNaraArashiyamaTour.url,
    why: "Arashiyama, Nara and Fushimi Inari in one booked day — no pass arithmetic at all.",
  },
  {
    label: "Hotels in Namba",
    kind: "Hotel",
    ctaLabel: "See Namba hotels →",
    url: osakaStayAreas[1].url,
    why: "Kintetsu to Nara, Nankai to the airport and the Midosuji Line all start at Namba.",
  },
  { ...esim, kind: "Data", why: "The LITE does not accept screenshots, so the QR on your phone needs data at every gate." },
];
