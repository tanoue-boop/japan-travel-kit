import { Fragment } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/BestEsimJapan.module.css";
import { SITE_URL } from "../lib/structured-data";
import { HOME_GROUP, LOCALE_PREFIX, translatedLocaleOf, type TranslatedLocale } from "../lib/i18n";

/**
 * The repeated furniture of a translated guide page: breadcrumb, affiliate
 * disclosure, FAQ accordion and the "keep reading" grid.
 *
 * The English pages each carry their own copy of this markup — eleven lines of
 * chevron SVG per breadcrumb, repeated 74 times. The translated editions start from
 * one component instead, because the three strings that differ between its pages
 * (the trail, the disclosure, the FAQ) are the only things that actually differ.
 * Same CSS module as the English pages, so every edition looks identical.
 *
 * Named ZhChrome until 2026-10-21, when 한국어 and ไทย joined the two Chinese
 * editions and the name stopped being true. Nothing about the mechanism changed.
 *
 * The handful of fixed words this file owns exist once per language in COPY below.
 * Which set renders is resolved from the route — the same way Header and Footer do
 * it — rather than passed down as a prop through all thirty pages: a page under
 * /zh-cn cannot then accidentally render 繁體 chrome around 简体 body text, and a
 * page under /th cannot render Korean.
 */

type Copy = {
  disclosureLabel: string;
  disclosureText: string;
  disclosureLink: string;
  faqHeading: string;
  relatedLabel: string;
  relatedTitle: string;
  relatedArrow: string;
  /**
   * Hidden text between crumbs. The visible separator is a chevron SVG, so copied or
   * extracted text ran the crumbs together ("日本景点门票道顿堀游船"). Set for every edition
   * since 2026-11-17 (task-jtk-20261117-04): search results were showing slug-like or
   * crumb-glued titles, and the glued trail is the first text on the page.
   */
  crumbSep: string;
  /** Hidden text after a section's eyebrow label, for the same reason. */
  labelSep: string;
};

const COPY: Record<TranslatedLocale, Copy> = {
  "zh-tw": {
    disclosureLabel: "聯盟行銷聲明：",
    disclosureText:
      "本頁部分連結為聯盟行銷連結。若您透過這些連結預訂，我們可能會獲得少許佣金，您無須因此支付額外費用。",
    disclosureLink: "完整聲明（英文）→",
    faqHeading: "常見問題",
    relatedLabel: "延伸閱讀",
    relatedTitle: "其他攻略",
    relatedArrow: "看攻略 →",
    crumbSep: " / ",
    labelSep: "：",
  },
  "zh-cn": {
    disclosureLabel: "推广链接声明：",
    disclosureText:
      "本页部分链接为推广联盟链接。如果你通过这些链接预订，我们可能获得少量推广佣金，你无需支付额外费用。",
    disclosureLink: "完整的推广合作声明（英文）→",
    faqHeading: "常见问题",
    relatedLabel: "延伸阅读",
    relatedTitle: "其他攻略",
    relatedArrow: "看攻略 →",
    crumbSep: " / ",
    labelSep: "：",
  },
  ko: {
    disclosureLabel: "제휴 링크 안내: ",
    disclosureText:
      "이 페이지의 일부 링크는 제휴 링크입니다. 이 링크로 예약하시면 저희가 소액의 수수료를 받을 수 있으며, 이용자에게 추가 비용은 발생하지 않습니다.",
    disclosureLink: "제휴 링크 관련 상세 안내(영어) →",
    faqHeading: "자주 묻는 질문",
    relatedLabel: "함께 읽기",
    relatedTitle: "다른 가이드",
    relatedArrow: "가이드 보기 →",
    crumbSep: " / ",
    labelSep: ": ",
  },
  th: {
    disclosureLabel: "คำชี้แจงเกี่ยวกับลิงก์พันธมิตร: ",
    disclosureText:
      "ลิงก์บางส่วนในหน้านี้เป็นลิงก์พันธมิตร หากคุณซื้อหรือจองผ่านลิงก์เหล่านี้ เราอาจได้รับค่าคอมมิชชันเล็กน้อย โดยไม่มีค่าใช้จ่ายเพิ่มเติมสำหรับคุณ",
    disclosureLink: "อ่านคำชี้แจงเกี่ยวกับลิงก์พันธมิตรฉบับเต็ม (ภาษาอังกฤษ) →",
    faqHeading: "คำถามที่พบบ่อย",
    relatedLabel: "อ่านเพิ่มเติม",
    relatedTitle: "คู่มือเที่ยวญี่ปุ่นเพิ่มเติม",
    relatedArrow: "อ่านคู่มือ →",
    crumbSep: " / ",
    labelSep: ": ",
  },
};

/** The copy set for the page currently rendering. */
function useCopy(): Copy {
  return COPY[translatedLocaleOf(useRouter().pathname)];
}

function BreadSep() {
  return (
    <svg className={styles.breadSep} width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

export type Crumb = {
  /** Omitted on the last crumb, which is the current page. */
  href?: string;
  label: string;
};

/**
 * The trail every translated guide page starts from, per edition.
 *
 * In Chinese the first crumb is the Chinese ticket hub of the same script, not the
 * English home page — a reader who taps "back" from a 简体 article should stay in 简体.
 *
 * The Korean and Thai crumbs pointed at the English Things to Do hub until
 * 2026-10-21, labelled as English, because those editions had no page of their own to
 * go back to. They do now: /ko and /th are the editions' entry pages, which is what
 * the note here said would change this line.
 */
export const TRAIL_BASE: Record<TranslatedLocale, Crumb[]> = {
  "zh-tw": [{ href: `${LOCALE_PREFIX["zh-tw"]}/guides/attractions`, label: "日本景點門票" }],
  "zh-cn": [{ href: `${LOCALE_PREFIX["zh-cn"]}/guides/attractions`, label: "日本景点门票" }],
  ko: [{ href: LOCALE_PREFIX.ko, label: "일본 여행 준비 가이드" }],
  th: [{ href: LOCALE_PREFIX.th, label: "คู่มือเที่ยวญี่ปุ่น" }],
};

/**
 * 2026-12-23 (F01): the Chinese ticket hub is the right first crumb only for ticket
 * pages. On a transport, eSIM or money page it put "日本景點門票 / 東京到大阪夜行巴士"
 * in the search result, which reads as the wrong page. Those pages now start from the
 * edition's entry page (/zh-tw, /zh-cn — there is no Chinese transport / eSIM / money
 * hub to point at), under the name the entry page itself uses (HOME_GROUP).
 *
 * Resolved here from the route rather than in each page: 170-odd pages and shared
 * components spread TRAIL_BASE[...] into their trail, and a crumb that depends on the
 * category belongs next to the one place that renders it (Breadcrumb) and the one
 * that serialises it (breadcrumbJsonLd), so the two still cannot drift apart.
 */
const ZH_NON_TICKET_ROUTE = /^\/(zh-tw|zh-cn)\/guides\/(transport|esim|money)(\/|$)/;

const ZH_HOME_CRUMB: Record<"zh-tw" | "zh-cn", Crumb> = {
  "zh-tw": { href: HOME_GROUP.zhTw ?? LOCALE_PREFIX["zh-tw"], label: HOME_GROUP.zhLabel ?? "日本旅遊指南" },
  "zh-cn": { href: HOME_GROUP.zhCn ?? LOCALE_PREFIX["zh-cn"], label: HOME_GROUP.zhCnLabel ?? "日本旅游指南" },
};

export function resolveTrail(trail: Crumb[], route: string): Crumb[] {
  const m = ZH_NON_TICKET_ROUTE.exec(route);
  if (!m || trail.length === 0) return trail;
  const locale = m[1] as "zh-tw" | "zh-cn";
  if (trail[0].href !== TRAIL_BASE[locale][0].href) return trail;
  return [ZH_HOME_CRUMB[locale], ...trail.slice(1)];
}

export function Breadcrumb({ trail: pageTrail }: { trail: Crumb[] }) {
  const { crumbSep } = useCopy();
  const trail = resolveTrail(pageTrail, useRouter().pathname);
  return (
    <div className={styles.breadcrumb}>
      <div className={styles.breadcrumbInner}>
        {trail.map((crumb, i) => (
          // Fragment, not a wrapper element: breadcrumbInner lays its children out
          // directly, so an extra box between it and the links would break the row.
          <Fragment key={crumb.label}>
            {i > 0 && <BreadSep />}
            {i > 0 && crumbSep && <span className="sr-only">{crumbSep}</span>}
            {crumb.href ? (
              <Link href={crumb.href} className={styles.breadLink}>{crumb.label}</Link>
            ) : (
              <span className={styles.breadCurrent}>{crumb.label}</span>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/** BreadcrumbList JSON-LD for the same trail, so the two cannot drift apart. */
export function breadcrumbJsonLd(trail: Crumb[], currentRoute: string): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: resolveTrail(trail, currentRoute).map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: `${SITE_URL}${crumb.href ?? currentRoute}`,
    })),
  });
}

/**
 * The affiliate disclosure, in the page's language, with the same wording
 * obligation as the English one. It links to the English /disclaimer because that
 * page is not translated yet — and says so, rather than letting the link surprise
 * anyone.
 */
export function Disclosure() {
  const copy = useCopy();
  return (
    <div className={styles.disclosure}>
      <p className={styles.disclosureText}>
        <strong>{copy.disclosureLabel}</strong>
        {copy.disclosureText}{" "}
        <Link href="/disclaimer" style={{ color: "var(--text)", fontWeight: 600 }}>{copy.disclosureLink}</Link>
      </p>
    </div>
  );
}

export type FaqItem = { q: string; a: string };

export function FaqList({ items, heading }: { items: FaqItem[]; heading?: string }) {
  const copy = useCopy();
  return (
    <section className={styles.faqSection}>
      <span className={styles.sectionLabel}>FAQ{copy.labelSep && <span className="sr-only">{copy.labelSep}</span>}</span>
      <h2 className={styles.sectionTitle}>{heading ?? copy.faqHeading}</h2>
      <div className={styles.faqList}>
        {items.map((item, i) => (
          <details key={item.q} className={styles.faqItem}>
            <summary className={styles.faqSummary}>
              <span>{i + 1}. {item.q}</span>
              <svg className={styles.faqChevron} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className={styles.faqBody}>{item.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

/** FAQPage JSON-LD from the same items the accordion renders. */
export function faqJsonLd(items: FaqItem[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  });
}

export type RelatedItem = { href: string; title: string };

/**
 * "延伸閱讀" / "함께 읽기" / "อ่านเพิ่มเติม". Every href here points at another page of the
 * same edition — the pages of an edition cross-link only to each other, so a reader
 * never leaves their own language through a link that looks like it stays. Where an
 * edition has nothing of its own to link (the Korean and Thai sets are five pages),
 * an English destination is labelled as English in the title.
 */
export function Related({ items }: { items: RelatedItem[] }) {
  const copy = useCopy();
  return (
    <section className={styles.relatedSection}>
      <span className={styles.sectionLabel}>{copy.relatedLabel}{copy.labelSep && <span className="sr-only">{copy.labelSep}</span>}</span>
      <h2 className={styles.sectionTitle}>{copy.relatedTitle}</h2>
      <div className={styles.relatedGrid}>
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={styles.relatedCard}>
            <div className={styles.relatedIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z" />
                <path d="M13 6v2M13 11v2M13 16v2" />
              </svg>
            </div>
            <div className={styles.relatedMeta}>
              <p className={styles.relatedTitle}>{item.title}</p>
              <span className={styles.relatedArrow}>{copy.relatedArrow}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** The one place the Klook `rel` is written, so no page can forget "sponsored". */
export const KLOOK_REL = "sponsored nofollow noopener";
