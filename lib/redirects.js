// 301 redirects for the September 2026 restructure (96 articles → 37, now 64 after the
// October partial reverts below). Shared by next.config.js (redirects) and
// scripts/generate-sitemap.js (exclusions).
//
// 2026-10-09: eleven of those merges were reverted. GSC for 2026-09-09–10-06 showed the
// absorbed URLs were still ranking on search intents the merge target does not serve
// (device-specific setup, single-city transport passes, trip-length and audience queries),
// and the targets lost position after inheriting them. Those pages are live again, so their
// entries are gone from this map — do not re-add them without checking Search Console first.
//
// 2026-10-19: sixteen attractions guides restored for the same reason, one step worse. The
// September merge dropped them on "zero impressions in Google", but Bing is where this site's
// search traffic actually comes from and no Bing data was consulted before the deletion. Day
// trips, city round-ups and hands-on experiences are also the Klook 6.5% band, so each one was
// an earning entry point pointed at the hub. They are live again with Klook CTAs; the entries
// below are gone. Check both Search Console *and* Bing Webmaster Tools before re-adding any.
//
// 2026-10-28: japan-esim-android and japan-esim-business restored, on the same evidence as
// tokyo-airport-limousine-bus below. GSC for the 28 days to 2026-10-23 still showed 181
// impressions at an average position of 9.6 for the Android URL and 79 at 7.1 for the
// business one — ranking pages being 301'd away, not duplicates. Neither target served the
// intent: how-to-set-up-esim-japan is a device-agnostic walkthrough with no picks, and
// best-esim-japan prices a tourist week with nothing on hotspot allowances. Both are live
// again with their own answer, comparison table and FAQ. japan-esim-android-tablet now
// points at the Android page, which carries the tablet compatibility table, rather than at
// the generic setup guide.
//
// 2026-10-29: how-much-yen-to-bring-japan restored, same evidence again. GSC for the 28 days
// 2026-09-29 to 10-26 still showed 116 impressions and one click at an average position of
// 9.22 for the old URL — "how much yen to bring to japan" itself at 11, plus "do i need cash
// in japan", "is japan more cash or card" and "japan cash". currency-exchange-japan serves
// none of them: it ranks for where to change money and at what rate, and says nothing about
// how much to carry per day or which counters take nothing else. The restored page answers
// the amount — per-day floats, 3/7/14-day totals and a cash-only-situations table — and the
// exchange guide keeps the rates.
//
// 2026-11-01: japan-esim-10-days restored, same evidence again. GSC for the 28 days to
// 2026-11-01 still showed 101 impressions, one click and an average position of 10.68 for
// the old URL. japan-esim-data-plans does not serve that intent: it prices the whole
// catalogue by $/GB across six trip lengths at once, and a reader asking about ten days
// wants one number and one plan. The restored page answers the sizing (5/10/15 GB by
// travel style), the plans that cover ten days on validity as well as data, and the
// 10-versus-15-day validity trap; the data-plans page keeps the $/GB table and the finder.
//
// 2026-11-03: transport/skyliner-vs-nex restored, same evidence again. GSC for 10/24–30
// still showed 44 impressions at an average position of 7.89 for the old URL (107 at 8.56
// over 28 days), on "nex vs skyliner", "skyliner vs nex", "keisei skyliner vs nex" and
// "skyliner nex". tokyo-airport-transfer compares every option from both airports and
// cannot carry the exact "Skyliner vs N'EX" head-to-head in its title; the restored page
// answers that one question — which train, by destination — and the transfer guide keeps
// the all-options comparison.
//
// 2026-11-06 (jtk-20261106-A23): the eSIM cannibalisation review. Most of the URLs it named
// (best-unlimited-esim-japan, holafly-vs-esim-go-japan, does-holafly-work-in-japan,
// /wifi-pocket) were already 301s here: their Search Console rows are the old URLs fading
// out, not live pages competing. No live eSIM page was merged, because the ones that look
// alike answer different questions and have no query-by-page data against them, and every
// earlier merge without that data had to be reverted. docs/esim-keyword-map.md has the
// intent-to-page table. /sim-cards and esim-vs-sim-japan were repointed at the pages now
// serving their intent.
//
// 2026-11-06 (jtk-20261106-A24): the insurance review. japan-travel-insurance was already a
// 301 to best-travel-insurance-japan and stays one. safetywing-vs-heymondo-japan was not merged:
// GSC for the 28 days to 2026-10-18 shows it at an average position of 9.56 on 18 impressions,
// a head-to-head intent the best-of page cannot carry in its title. Its facts were corrected.
//
// 2026-11-13 (task-jtk-20261113-03): japan-travel-insurance restored after all. GSC for the 28
// days 10/14–11/10 still showed 332 impressions at 42.1 for the old URL against 1,642 at 43.1
// for best-travel-insurance-japan — both stuck on the same queries. The intents are now split:
// best-travel-insurance-japan answers "which policy" (compare, pick); the restored page answers
// "do I need it, is it mandatory, what does care cost and what must it cover" (requirements and
// cost). Do not re-add the 301 without query-by-page data showing they compete again.
//
// 2026-11-27 (task jtk-20261127-R01): the merge was reconsidered and not done. GSC 10/27–11/23
// had japan-travel-insurance at 328 impressions, 42.5, no clicks, and best-travel-insurance-japan
// at 2,064, 40.4 — the same picture as when the 301 was live (332 at 42.1 for the 301'd URL,
// 1,642 at 43.1 for the target), so the 301 had not consolidated anything either, and a third
// flip in three months would reset both URLs again. Instead the intents were made explicit:
// japan-travel-insurance keeps "Is It Required? What to Cover" (no "best"/"compare" in title or
// H1), and every link from the best page to it uses the anchor "do you need travel insurance for
// Japan". Revisit with query-by-page data for japan-travel-insurance after four more weeks.
//
// 2026-12-07 (task jtk-20261207-I01): GSC 11/07–12/04 showed japan-travel-insurance at 0 impressions.
// Still no 301 (200, self canonical, in the sitemap). Not merged: the best page's title and H1 had
// taken "Do You Need It" on 12/4, so that phrase moved back to japan-travel-insurance alone (title =
// H1 "Do You Need Travel Insurance for Japan? 2026 Rules & Cost") and the best page is now "Best
// Picks & Prices Compared". If it is still at 0 after four weeks, re-add the 301.
//
// 2026-11-14 (task-jtk-20261114-03): tipping-in-japan restored. GSC for the 28 days 10/14–11/10
// still showed 18 impressions at an average position of 10.4 for the old URL, a page-one-edge
// ranking being 301'd away. cash-vs-card-japan answers how to pay and cannot carry "do you tip
// in Japan" in its title; the restored page answers whether to tip, situation by situation, and
// what appears on the bill instead (service charge, otoshi, kokorozuke).
//
// 2026-11-15 (task-jtk-20261115-R02): Holafly consolidation. GSC 10/16–11/12 split about 480
// Holafly impressions across four URLs, none clicked: holafly-vs-esim-go-japan (old, 202 at 21.0),
// holafly-japan-review (144 at 57.5), does-holafly-work-in-japan (old, 90 at 40.9) and
// airalo-vs-holafly-japan (46 at 54.8). The old holafly-vs-esim-go-japan URL landed on review
// queries ("holafly reviews japan", "holafly's digital simcard for japan", "holafly unlimited
// data for japan"), so it now 301s to holafly-japan-review, as does-holafly-work-in-japan already
// did. airalo-vs-holafly-japan keeps only the "Airalo vs Holafly" comparison.
const removedGuides = {
  // eSIM (21)
  "/guides/esim/japan-esim-3-days": "/guides/esim/japan-esim-data-plans",
  "/guides/esim/japan-esim-5-days": "/guides/esim/japan-esim-data-plans",
  // japan-esim-7-days restored 2026-12-13 (task jtk-20261213-R01): GSC 11/13–12/10 still showed the old
  // URL at 15.6 with 148 impressions for "esim japan 7 days" queries. data-plans = sizing in general,
  // japan-esim-10-days = ten days, japan-esim-7-days = one week.
  "/guides/esim/japan-sim-short-vs-long-stay": "/guides/esim/japan-esim-data-plans",
  "/guides/esim/airalo-vs-esim-go-japan": "/guides/esim/airalo-vs-holafly-japan",
  // Repointed 2026-11-15 (R02): its landing queries are Holafly review / price / unlimited, not Airalo.
  "/guides/esim/holafly-vs-esim-go-japan": "/guides/esim/holafly-japan-review",
  "/guides/esim/sakura-mobile-vs-airalo-japan": "/guides/esim/airalo-vs-holafly-japan",
  "/guides/esim/sakura-mobile-vs-holafly-japan": "/guides/esim/airalo-vs-holafly-japan",
  "/guides/esim/best-unlimited-esim-japan": "/guides/esim/japan-esim-unlimited",
  "/guides/esim/does-airalo-work-in-japan": "/guides/esim/airalo-japan-review",
  "/guides/esim/does-holafly-work-in-japan": "/guides/esim/holafly-japan-review",
  "/guides/esim/japan-esim-ipad": "/guides/esim/how-to-set-up-esim-japan",
  "/guides/esim/japan-esim-android-tablet": "/guides/esim/japan-esim-android",
  "/guides/esim/japan-esim-not-working": "/guides/esim/how-to-set-up-esim-japan",
  "/guides/esim/japan-esim-with-phone-number": "/guides/esim/sakura-mobile-review",
  "/guides/esim/japan-esim-faq": "/guides/esim/best-esim-japan",
  "/guides/esim/japan-esim-vs-roaming": "/guides/esim/best-esim-japan",
  "/guides/esim/japan-esim-seniors": "/guides/esim/best-esim-japan",
  "/guides/esim/free-wifi-japan": "/guides/esim/cheapest-esim-japan",
  // Money (3, all since restored)
  // japan-travel-insurance restored 2026-11-13 (task-jtk-20261113-03): see the note at the top.
  // tipping-in-japan restored 2026-11-14 (task-jtk-20261114-03): see the note at the top.
  // Transport (4)
  // jr-pass-worth-it and jr-pass-guide both answered "is the JR Pass worth it" and competed
  // for it; merged into the guide 2026-10-09, which now carries the calculator and the
  // break-even math. This one is a genuine duplicate, not a September over-merge.
  "/guides/transport/jr-pass-worth-it": "/guides/transport/jr-pass-guide",
  // tokyo-airport-limousine-bus was removed in the September merge and restored on
  // 2026-10-22: Search Console still showed 39 impressions at an average position of 10.3
  // for the old URL over the previous 28 days, which is a ranking page being 301'd away
  // rather than a duplicate. The restored guide covers the bus only; tokyo-airport-transfer
  // keeps the all-options comparison. skyliner-vs-nex followed on 2026-11-03 (see top).
  // 2026-11-08: pointed at the dedicated Tokyo Subway Ticket guide instead of the general
  // transport page, so the old URL's 104 impressions (GSC 28 days, avg 18.9) consolidate on
  // the page that answers the same query.
  "/guides/transport/tokyo-subway-ticket": "/guides/attractions/tokyo-subway-ticket",
  "/guides/transport/hiroshima-transportation": "/guides/transport",
  "/guides/transport/fukuoka-transportation": "/guides/transport",
  // Attractions (1)
  // The other sixteen September merges here were reverted on 2026-10-19 — see the note at the
  // top of this file. This one stays: the page it named was replaced, not merged away, by
  // warner-bros-studio-tour-tokyo-tickets, which owns the topic on a cleaner slug.
  "/guides/attractions/warner-bros-studio-tour-tokyo": "/guides/attractions",
};

// The original top-level landing pages, retired 2026-10-09. They predated /guides and had
// drifted into near-duplicates of a guide that covered the same ground better, so each now
// 301s to the guide that owns the topic. Revenue elements were moved first: /wifi-pocket's
// two Klook rental cards now live in pocket-wifi-vs-esim-japan (via lib/pocket-wifi.ts), and
// /sim-cards' voice and physical-SIM columns in best-esim-japan. Everything /money and
// /transportation sold was already present in the destination guides.
//
// 2026-10-19: /wifi-pocket repointed. It still drew ~300 impressions in 28 days at position
// 41 on "pocket wifi japan" and "best pocket wifi japan" variants, while its target
// pocket-wifi-vs-esim-japan managed 6 — a page answering "which of the two" cannot serve
// "which router do I rent". best-pocket-wifi-japan was written for that intent and now
// receives the redirect; the vs guide keeps its own comparison intent.
//
// 2026-11-06: /sim-cards repointed. Its queries ("japan sim card", "japan sim card for
// tourist") ask for a physical SIM, and japan-airport-sim-cards, restored the same day
// from a 301, answers that; best-esim-japan is about eSIMs.
const removedPages = {
  "/sim-cards": "/guides/esim/japan-airport-sim-cards",
  "/wifi-pocket": "/guides/esim/best-pocket-wifi-japan",
  "/money": "/guides/money",
  "/transportation": "/guides/transport",
};

/** Every 301 on the site, old URL -> new URL. */
const allRedirects = { ...removedGuides, ...removedPages };

module.exports = { removedGuides, removedPages, allRedirects };
