import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/Footer.module.css";
import {
  HTML_LANG,
  LOCALES,
  LOCALE_HOME,
  LOCALE_NAME,
  localeOf,
  monthLabel,
  switchTargetFor,
  type Locale,
} from "../lib/i18n";

/** A build Date as the "YYYY-MM-01" lib/i18n.ts's label helpers take. */
const isoMonth = (d: Date) => `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-01`;

// No repeats. Until 2026-10-09 the footer listed the five hubs and then three more columns of
// individual guides and retired landing pages, several of which pointed at the same
// destinations as the hub links above them. Category navigation belongs to the hubs; the hubs
// themselves list the articles.
//
// Destinations split out 2026-10-19 to match the header: the city hubs are now the second
// entry point into the site, and Things to Do leads the guide column.
type FooterCol = { title: string; links: { href: string; label: string }[] };

const cols: FooterCol[] = [
  {
    title: "Guides",
    links: [
      { href: "/guides/attractions", label: "Things to Do"     },
      { href: "/guides/transport",   label: "Getting Around"   },
      { href: "/guides/esim",        label: "eSIM & SIM Cards" },
      { href: "/guides/money",       label: "Money & Payment"  },
      { href: "/guides",             label: "All Guides"       },
    ],
  },
  {
    title: "Destinations",
    links: [
      { href: "/guides/attractions/things-to-do-tokyo", label: "Tokyo"     },
      { href: "/guides/attractions/things-to-do-kyoto", label: "Kyoto"     },
      { href: "/guides/attractions/things-to-do-osaka", label: "Osaka"     },
      { href: "/guides/attractions#daytrips",           label: "Day Trips" },
    ],
  },
  {
    title: "About this site",
    links: [
      { href: "/about",          label: "About"                },
      { href: "/disclaimer",     label: "Affiliate Disclaimer" },
      { href: "/privacy-policy", label: "Privacy Policy"       },
    ],
  },
];

// ── 繁體中文 footer (added 2026-10-20) ──────────────────────────────────────
//
// Same shape, Chinese labels, and the same rule as the header: a destination that
// has not been translated yet says so with「（英文）」instead of quietly handing a
// Chinese-reading visitor an English page. The policy pages are English-only.
const zhCols: FooterCol[] = [
  {
    title: "攻略",
    links: [
      { href: "/zh-tw/guides/attractions",                        label: "日本景點門票"      },
      { href: "/zh-tw/guides/transport/tokyo-airport-transfer",    label: "成田機場到東京交通" },
      { href: "/zh-tw/guides/esim/best-esim-japan",               label: "日本網卡推薦"      },
      { href: "/guides/money",                                    label: "付款與貨幣（英文）" },
      { href: "/guides",                                          label: "全部攻略（英文）"   },
    ],
  },
  {
    title: "熱門門票",
    links: [
      { href: "/zh-tw/guides/attractions/shibuya-sky-tickets",       label: "澀谷SKY 門票"         },
      { href: "/zh-tw/guides/attractions/teamlab-planets-tickets",     label: "teamLab Planets 門票" },
      { href: "/zh-tw/guides/attractions/tokyo-disney-tickets",      label: "東京迪士尼門票"        },
      { href: "/zh-tw/guides/attractions/usj-tickets-express-pass",  label: "日本環球影城門票"      },
      { href: "/zh-tw/guides/attractions/mt-fuji-day-tour-from-tokyo", label: "富士山一日遊"        },
    ],
  },
  {
    title: "關於本站",
    links: [
      { href: "/about",          label: "關於我們（英文）"   },
      { href: "/disclaimer",     label: "聯盟聲明（英文）"   },
      { href: "/privacy-policy", label: "隱私權政策（英文）" },
    ],
  },
];

// ── 简体中文 footer (added 2026-10-20) ──────────────────────────────────────
//
// Same shape again, in the Simplified readers' vocabulary: 流量卡 for mobile data,
// 支付 for payment, 一日游 for a day out. The policy pages are English-only.
const cnCols: FooterCol[] = [
  {
    title: "攻略",
    links: [
      { href: "/zh-cn/guides/attractions",                        label: "日本景点门票"      },
      { href: "/zh-cn/guides/transport/tokyo-airport-transfer",    label: "成田机场到东京交通" },
      { href: "/zh-cn/guides/esim/best-esim-japan",               label: "日本eSIM推荐"      },
      { href: "/guides/money",                                    label: "支付与货币（英文）" },
      { href: "/guides",                                          label: "全部攻略（英文）"   },
    ],
  },
  {
    title: "热门门票",
    links: [
      { href: "/zh-cn/guides/attractions/shibuya-sky-tickets",       label: "SHIBUYA SKY 门票"     },
      { href: "/zh-cn/guides/attractions/teamlab-planets-tickets",     label: "teamLab Planets 门票" },
      { href: "/zh-cn/guides/attractions/tokyo-disney-tickets",      label: "东京迪士尼门票"        },
      { href: "/zh-cn/guides/attractions/usj-tickets-express-pass",  label: "日本环球影城门票"      },
      { href: "/zh-cn/guides/attractions/mt-fuji-day-tour-from-tokyo", label: "富士山一日游"        },
    ],
  },
  {
    title: "关于本站",
    links: [
      { href: "/about",          label: "关于我们（英文）"   },
      { href: "/disclaimer",     label: "推广声明（英文）"   },
      { href: "/privacy-policy", label: "隐私政策（英文）" },
    ],
  },
];

// ── 한국어 footer (added 2026-10-21) ────────────────────────────────────────
//
// The Korean edition is five pages, so the first column is those five and the rest
// of the site is reached through the English links, marked "(영어)" by the same rule
// as the Chinese footers above. The policy pages are English-only.
const koCols: FooterCol[] = [
  {
    title: "티켓 가이드",
    links: [
      { href: "/ko/guides/attractions/shibuya-sky-tickets",      label: "시부야 스카이 예약"   },
      { href: "/ko/guides/attractions/teamlab-planets-tickets",    label: "팀랩 플래닛 예약"     },
      { href: "/ko/guides/attractions/tokyo-disney-tickets",     label: "도쿄 디즈니랜드 티켓" },
      { href: "/ko/guides/attractions/usj-tickets-express-pass", label: "USJ 익스프레스 패스"  },
    ],
  },
  {
    title: "여행 준비",
    links: [
      { href: "/ko/guides/esim/best-esim-japan",          label: "일본 이심 추천"      },
      { href: "/ko/guides/transport/tokyo-airport-transfer", label: "공항 교통"     },
      { href: "/guides/money",                           label: "결제와 환전(영어)"   },
      { href: "/guides",                                 label: "전체 가이드(영어)"   },
    ],
  },
  {
    title: "사이트 정보",
    links: [
      { href: "/about",          label: "소개(영어)"         },
      { href: "/disclaimer",     label: "제휴 고지(영어)"    },
      { href: "/privacy-policy", label: "개인정보 정책(영어)" },
    ],
  },
];

// ── ไทย footer (added 2026-10-21) ──────────────────────────────────────────
//
// Same shape, same rule, with "(อังกฤษ)" as the marker.
const thCols: FooterCol[] = [
  {
    title: "ไกด์ตั๋ว",
    links: [
      { href: "/th/guides/attractions/shibuya-sky-tickets",      label: "ตั๋ว Shibuya Sky"       },
      { href: "/th/guides/attractions/teamlab-planets-tickets",    label: "ตั๋ว teamLab Planets"   },
      { href: "/th/guides/attractions/tokyo-disney-tickets",     label: "ตั๋วดิสนีย์แลนด์โตเกียว" },
      { href: "/th/guides/attractions/usj-tickets-express-pass", label: "Express Pass USJ"       },
    ],
  },
  {
    title: "เตรียมทริป",
    links: [
      { href: "/th/guides/esim/best-esim-japan",          label: "eSIM ญี่ปุ่น"            },
      { href: "/th/guides/transport/tokyo-airport-transfer", label: "รถไฟสนามบิน"   },
      { href: "/guides/money",                           label: "การจ่ายเงิน (อังกฤษ)"   },
      { href: "/guides",                                 label: "ไกด์ทั้งหมด (อังกฤษ)"   },
    ],
  },
  {
    title: "เกี่ยวกับเว็บไซต์",
    links: [
      { href: "/about",          label: "เกี่ยวกับเรา (อังกฤษ)"      },
      { href: "/disclaimer",     label: "การเปิดเผยพันธมิตร (อังกฤษ)" },
      { href: "/privacy-policy", label: "นโยบายความเป็นส่วนตัว (อังกฤษ)" },
    ],
  },
];

// Official social profiles (added 2026-11-09). Same list feeds Organization.sameAs in
// lib/structured-data.ts, so keep the two in step.
export const SOCIAL_LINKS = [
  { href: "https://x.com/jtk_japan", label: "X (@jtk_japan)", icon: "x" },
  { href: "https://www.pinterest.com/japantravelkitcom/", label: "Pinterest", icon: "pinterest" },
] as const;

function SocialIcon({ name }: { name: "x" | "pinterest" }) {
  if (name === "x") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
    </svg>
  );
}

type Copy = {
  desc: string;
  /** Heading of the social row — "Follow" / 追蹤 / 关注 / 팔로우 / ติดตาม. */
  followLabel: string;
  rights: string;
  affiliate: string;
  homeHref: string;
  /** Heading of the language row — "Language" / 語言 / 언어 / ภาษา. */
  langLabel: string;
  cols: FooterCol[];
  /** How to render "Updated October 2026" for this language. */
  updatedLabel: (date: Date) => string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    desc: "Practical, unbiased travel info for foreign visitors to Japan. Prepared before you land.",
    followLabel: "Follow",
    rights: "All rights reserved.",
    affiliate: "This site contains affiliate links. We may earn a commission at no extra cost to you.",
    homeHref: "/",
    langLabel: "Language",
    cols,
    updatedLabel: (d) =>
      `Updated ${d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}`,
  },
  "zh-tw": {
    desc: "為外國旅客整理的日本旅遊實用資訊，出發前先看一遍。",
    followLabel: "追蹤我們",
    rights: "版權所有。",
    affiliate: "本站包含聯盟行銷連結。透過連結預訂，我們可能會獲得少許佣金，您無須因此支付額外費用。",
    homeHref: LOCALE_HOME["zh-tw"],
    langLabel: "語言",
    cols: zhCols,
    updatedLabel: (d) => `更新於 ${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月`,
  },
  "zh-cn": {
    desc: "为外国旅客整理的日本旅游实用信息，出发前先看一遍。",
    followLabel: "关注我们",
    rights: "版权所有。",
    affiliate: "本站包含推广联盟链接。如果你通过这些链接预订，我们可能获得少量推广佣金，你无需支付额外费用。",
    homeHref: LOCALE_HOME["zh-cn"],
    langLabel: "语言",
    cols: cnCols,
    updatedLabel: (d) => `更新于 ${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月`,
  },
  ko: {
    desc: "일본을 찾는 외국인 여행자를 위한 실용 정보. 여행 출발 전에 필요한 정보를 미리 확인해 보세요.",
    followLabel: "팔로우",
    rights: "All rights reserved.",
    affiliate: "이 사이트에는 제휴 링크가 포함됩니다. 링크로 예약하면 저희가 수수료를 받을 수 있으며, 이용자에게 추가 비용은 발생하지 않습니다.",
    homeHref: LOCALE_HOME.ko,
    langLabel: "언어",
    cols: koCols,
    updatedLabel: (d) => `${monthLabel(isoMonth(d), "ko")} 업데이트`,
  },
  th: {
    desc: "ข้อมูลเที่ยวญี่ปุ่นที่เป็นประโยชน์สำหรับนักท่องเที่ยวต่างชาติ เพื่อช่วยให้คุณเตรียมตัวก่อนออกเดินทาง",
    followLabel: "ติดตามเรา",
    rights: "All rights reserved.",
    affiliate: "เว็บไซต์นี้มีลิงก์พันธมิตร หากคุณจองผ่านลิงก์ เราอาจได้รับค่าตอบแทน โดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ",
    homeHref: LOCALE_HOME.th,
    langLabel: "ภาษา",
    cols: thCols,
    updatedLabel: (d) => `อัปเดตล่าสุด: ${monthLabel(isoMonth(d), "th")}`,
  },
};

// Set in next.config.js at build time; falls back to "now" for dev.
const buildDate = new Date(process.env.NEXT_PUBLIC_BUILD_DATE ?? Date.now());

export default function Footer() {
  const router = useRouter();
  const locale = localeOf(router.pathname);
  const copy = COPY[locale];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <Link href={copy.homeHref} className={styles.logoRow}>
              <span className={styles.logoText}>Japan Travel Kit</span>
            </Link>
            <p className={styles.desc}>{copy.desc}</p>
            <span className={styles.status}>{copy.updatedLabel(buildDate)}</span>
          </div>

          {copy.cols.map((col) => (
            <div key={col.title}>
              <p className={styles.colTitle}>{col.title}</p>
              <div className={styles.links}>
                {col.links.map((l) => (
                  <Link key={l.href} href={l.href} className={styles.link}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Language links in the footer too (2026-10-21): the header menu is the one
            most people will use, but the footer is where a reader who has scrolled a
            long article to the end already is, and where visitors look for this on
            every other multilingual site. Same destinations as the header switch. */}
        <div className={styles.langRow}>
          <p className={styles.langRowLabel}>{copy.langLabel}</p>
          <div className={styles.langLinks}>
            {LOCALES.map((target) => (
              <Link
                key={target}
                href={switchTargetFor(router.pathname, target)}
                hrefLang={HTML_LANG[target]}
                className={`${styles.langLink}${locale === target ? ` ${styles.langLinkCurrent}` : ""}`}
                aria-current={locale === target ? "true" : undefined}
              >
                {LOCALE_NAME[target]}
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.langRow}>
          <p className={styles.langRowLabel}>{copy.followLabel}</p>
          <div className={styles.langLinks}>
            {SOCIAL_LINKS.map((sl) => (
              <a
                key={sl.href}
                href={sl.href}
                target="_blank"
                rel="me noopener"
                className={styles.langLink}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
              >
                <SocialIcon name={sl.icon} />
                {sl.label}
              </a>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            &copy; {new Date().getFullYear()} Japan Travel Kit. {copy.rights}
          </p>
          <p className={styles.aff}>{copy.affiliate}</p>
        </div>
      </div>
    </footer>
  );
}
