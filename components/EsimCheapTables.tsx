import { useComponentLocale } from "./componentLocale";
import EsimPriceCtas from "./EsimPriceCtas";
import { budgetLines, budgetSummary, cheapestPerGbPlans, BUDGET_USD, type BudgetKey } from "../lib/esim-tracker-cheap";
import { planName } from "../lib/esim-tracker-l10n";
import type { TrackerRow } from "../lib/esim-tracker-core";
import type { Locale } from "../lib/i18n";
import styles from "../styles/BestEsimJapan.module.css";
import tools from "../styles/Tools.module.css";

/**
 * "Cheapest per GB" and "US$10 or less" — two tables on /guides/esim/japan-esim-price-tracker
 * and its ko / zh-tw / zh-cn / th editions (task jtk-20261217-R03), with the Simbye / Klook eSIM /
 * Japan Wireless eSIM buttons directly under them. Every figure is computed from the page's own
 * rows by lib/esim-tracker-cheap.ts, so all five languages show the same plans and prices.
 */

const usd = (n: number | null | undefined) => (n === null || n === undefined ? "—" : `$${n.toFixed(2)}`);

type Named = { provider: string; plan: string; price: string };

type Copy = {
  answer: string;
  perGb: {
    label: string;
    h2: string;
    para: (top: Named & { perGb: string }, n: number) => string;
    headers: string[];
    answer: (top: Named & { perGb: string }) => string;
  };
  budget: {
    h2: string;
    para: (s: { maxGb: string; best: Named | null; maxUnlDays: string; plans: number; total: number }) => string;
    headers: string[];
    rows: Record<BudgetKey, string>;
    answer: (s: { maxGb: string; best: Named | null; maxUnlDays: string }) => string;
    count: (n: number) => string;
  };
  note: (last: string, first: string) => string;
  sources: string;
  comma: string;
  end: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    answer: "Answer",
    perGb: {
      label: "Cheapest",
      h2: "Which Japan eSIM is cheapest per GB?",
      para: (t, n) =>
        `${t.provider} ${t.plan} is the cheapest per GB at ${t.perGb} (${t.price} in total). The ${n} providers with the lowest price per GB are below, one plan each, so the list is not several sizes of one brand.`,
      headers: ["Provider and plan", "Price per GB", "Price", "Per day"],
      answer: (t) => `Lowest per GB: ${t.provider} ${t.plan}, ${t.perGb} per GB (${t.price}).`,
    },
    budget: {
      h2: "What does a Japan eSIM cost for US$10 or less?",
      para: (s) =>
        `US$10 or less buys up to ${s.maxGb} of fixed data${s.best ? ` (${s.best.provider} ${s.best.plan} at ${s.best.price})` : ""} or up to ${s.maxUnlDays} of unlimited data; ${s.plans} of the ${s.total} plans tracked cost US$10 or less.`,
      headers: ["Data", "Plans at US$10 or less", "Cheapest", "Longest validity"],
      rows: { unlimited: "Unlimited", "5": "5 GB", "3": "3 GB", "1-2": "1–2 GB" },
      answer: (s) => `Up to ${s.maxGb}${s.best ? ` (${s.best.provider} ${s.best.plan}, ${s.best.price})` : ""}, or ${s.maxUnlDays} unlimited.`,
      count: (n) => (n === 1 ? "1 plan" : `${n} plans`),
    },
    note: (last, first) =>
      `Last checked: ${last} (Simbye, eSIM Go, Airalo, Holafly and Sakura Mobile are read daily; the other providers on ${first}). List prices before any discount code, in USD as in the full table below; price per GB is price ÷ GB, price per day is price ÷ days. Official pages: `,
    sources: "",
    comma: ", ",
    end: ".",
  },
  "zh-tw": {
    answer: "結論",
    perGb: {
      label: "最便宜",
      h2: "日本 eSIM 每 GB 最便宜的是哪一家？",
      para: (t, n) =>
        `每 GB 最便宜的是 ${t.provider} ${t.plan}，每 GB ${t.perGb}（總價 ${t.price}）。下表是每 GB 價格最低的 ${n} 家業者，每家只列 1 個方案，避免同一品牌的不同流量重複出現。`,
      headers: ["業者與方案", "每 GB 價格", "價格", "每天"],
      answer: (t) => `每 GB 最低：${t.provider} ${t.plan}，每 GB ${t.perGb}（${t.price}）。`,
    },
    budget: {
      h2: "US$10 以下能買到哪些日本 eSIM？",
      para: (s) =>
        `US$10 以下最多可買到 ${s.maxGb} 固定流量${s.best ? `（${s.best.provider} ${s.best.plan}，${s.best.price}）` : ""}，或最多 ${s.maxUnlDays}的吃到飽；本頁 ${s.total} 個方案中有 ${s.plans} 個在 US$10 以下。`,
      headers: ["流量", "US$10 以下的方案數", "最便宜", "天數最長"],
      rows: { unlimited: "吃到飽", "5": "5 GB", "3": "3 GB", "1-2": "1–2 GB" },
      answer: (s) => `最多 ${s.maxGb}${s.best ? `（${s.best.provider} ${s.best.plan}，${s.best.price}）` : ""}，或吃到飽 ${s.maxUnlDays}。`,
      count: (n) => `${n} 個方案`,
    },
    note: (last, first) =>
      `最後確認：${last}（Simbye、eSIM Go、Airalo、Holafly、Sakura Mobile 每天確認；其他業者為 ${first}）。均為使用折扣碼前的定價，美元換算與下方完整表格相同；每 GB 價格＝價格 ÷ GB，每天價格＝價格 ÷ 天數。官方頁面：`,
    sources: "",
    comma: "、",
    end: "。",
  },
  "zh-cn": {
    answer: "结论",
    perGb: {
      label: "最便宜",
      h2: "日本 eSIM 每 GB 最便宜的是哪家？",
      para: (t, n) =>
        `每 GB 最便宜的是 ${t.provider} ${t.plan}，每 GB ${t.perGb}（总价 ${t.price}）。下表是每 GB 价格最低的 ${n} 家服务商，每家只列 1 个套餐，避免同一品牌的不同流量重复出现。`,
      headers: ["服务商与套餐", "每 GB 价格", "价格", "每天"],
      answer: (t) => `每 GB 最低：${t.provider} ${t.plan}，每 GB ${t.perGb}（${t.price}）。`,
    },
    budget: {
      h2: "US$10 以下能买到哪些日本 eSIM？",
      para: (s) =>
        `US$10 以下最多可买到 ${s.maxGb} 固定流量${s.best ? `（${s.best.provider} ${s.best.plan}，${s.best.price}）` : ""}，或最多 ${s.maxUnlDays}的无限流量；本页 ${s.total} 个套餐中有 ${s.plans} 个在 US$10 以下。`,
      headers: ["流量", "US$10 以下的套餐数", "最便宜", "天数最长"],
      rows: { unlimited: "无限流量", "5": "5 GB", "3": "3 GB", "1-2": "1–2 GB" },
      answer: (s) => `最多 ${s.maxGb}${s.best ? `（${s.best.provider} ${s.best.plan}，${s.best.price}）` : ""}，或无限流量 ${s.maxUnlDays}。`,
      count: (n) => `${n} 个套餐`,
    },
    note: (last, first) =>
      `最后核实：${last}（Simbye、eSIM Go、Airalo、Holafly、Sakura Mobile 每天核实；其他服务商为 ${first}）。均为使用优惠码前的标价，美元换算与下方完整表格相同；每 GB 价格＝价格 ÷ GB，每天价格＝价格 ÷ 天数。官方页面：`,
    sources: "",
    comma: "、",
    end: "。",
  },
  ko: {
    answer: "결론",
    perGb: {
      label: "최저가",
      h2: "일본 eSIM 1GB당 가장 저렴한 곳은 어디인가요?",
      para: (t, n) =>
        `1GB당 최저가는 ${t.provider} ${t.plan}, 1GB당 ${t.perGb}(총 ${t.price})입니다. 아래 표는 1GB당 가격이 가장 낮은 ${n}개 업체를 업체당 요금제 1개씩 정리했습니다.`,
      headers: ["업체·요금제", "1GB당 가격", "가격", "1일당"],
      answer: (t) => `1GB당 최저: ${t.provider} ${t.plan}, 1GB당 ${t.perGb}(${t.price}).`,
    },
    budget: {
      h2: "US$10 이하로 살 수 있는 일본 eSIM은?",
      para: (s) =>
        `US$10 이하로 용량 지정형은 최대 ${s.maxGb}${s.best ? `(${s.best.provider} ${s.best.plan}, ${s.best.price})` : ""}, 무제한은 최대 ${s.maxUnlDays}까지 살 수 있습니다. 이 페이지의 요금제 ${s.total}개 중 ${s.plans}개가 US$10 이하입니다.`,
      headers: ["데이터", "US$10 이하 요금제 수", "최저가", "가장 긴 기간"],
      rows: { unlimited: "무제한", "5": "5 GB", "3": "3 GB", "1-2": "1–2 GB" },
      answer: (s) => `최대 ${s.maxGb}${s.best ? `(${s.best.provider} ${s.best.plan}, ${s.best.price})` : ""}, 또는 무제한 ${s.maxUnlDays}.`,
      count: (n) => `${n}개`,
    },
    note: (last, first) =>
      `마지막 확인: ${last}(Simbye, eSIM Go, Airalo, Holafly, Sakura Mobile은 매일 확인, 그 외 업체는 ${first}). 할인 코드 적용 전 정가이며 달러 환산은 아래 전체 표와 같습니다. 1GB당 가격＝가격 ÷ GB, 1일당 가격＝가격 ÷ 일수. 공식 페이지: `,
    sources: "",
    comma: ", ",
    end: ".",
  },
  th: {
    answer: "สรุป",
    perGb: {
      label: "ถูกที่สุด",
      h2: "eSIM ญี่ปุ่นเจ้าไหนถูกที่สุดต่อ GB?",
      para: (t, n) =>
        `${t.provider} ${t.plan} ราคาต่อ GB ถูกที่สุดที่ ${t.perGb} (รวม ${t.price}) ตารางด้านล่างคือ ${n} ผู้ให้บริการที่ราคาต่อ GB ต่ำที่สุด เจ้าละ 1 แพ็กเกจ`,
      headers: ["ผู้ให้บริการและแพ็กเกจ", "ราคาต่อ GB", "ราคา", "ต่อวัน"],
      answer: (t) => `ต่อ GB ต่ำสุด: ${t.provider} ${t.plan} ${t.perGb} ต่อ GB (${t.price})`,
    },
    budget: {
      h2: "งบไม่เกิน US$10 ซื้อ eSIM ญี่ปุ่นแบบไหนได้บ้าง?",
      para: (s) =>
        `งบไม่เกิน US$10 ซื้อแพ็กเกจแบบจำกัดปริมาณได้สูงสุด ${s.maxGb}${s.best ? ` (${s.best.provider} ${s.best.plan} ${s.best.price})` : ""} หรือแบบไม่จำกัดได้สูงสุด ${s.maxUnlDays} จาก ${s.total} แพ็กเกจในหน้านี้ มี ${s.plans} แพ็กเกจที่ราคาไม่เกิน US$10`,
      headers: ["ดาต้า", "จำนวนแพ็กเกจไม่เกิน US$10", "ถูกที่สุด", "ใช้ได้นานที่สุด"],
      rows: { unlimited: "ไม่จำกัด", "5": "5 GB", "3": "3 GB", "1-2": "1–2 GB" },
      answer: (s) => `สูงสุด ${s.maxGb}${s.best ? ` (${s.best.provider} ${s.best.plan} ${s.best.price})` : ""} หรือไม่จำกัด ${s.maxUnlDays}`,
      count: (n) => `${n} แพ็กเกจ`,
    },
    note: (last, first) =>
      `ตรวจสอบล่าสุด: ${last} (Simbye, eSIM Go, Airalo, Holafly และ Sakura Mobile ตรวจทุกวัน ผู้ให้บริการอื่นตรวจเมื่อ ${first}) เป็นราคาปกติก่อนใช้โค้ดส่วนลด แปลงเป็น USD แบบเดียวกับตารางเต็มด้านล่าง ราคาต่อ GB = ราคา ÷ GB ราคาต่อวัน = ราคา ÷ จำนวนวัน หน้าทางการ: `,
    sources: "",
    comma: ", ",
    end: "",
  },
};

const DAYS: Record<Locale, (n: number) => string> = {
  en: (n) => (n === 1 ? "1 day" : `${n} days`),
  "zh-tw": (n) => `${n} 天`,
  "zh-cn": (n) => `${n} 天`,
  ko: (n) => `${n}일`,
  th: (n) => `${n} วัน`,
};

export default function EsimCheapTables({ rows, lastIso, firstIso }: { rows: TrackerRow[]; lastIso: string; firstIso: string }) {
  const locale = useComponentLocale();
  const t = COPY[locale] ?? COPY.en;
  const plan = (r: TrackerRow) => (locale === "en" ? r.plan : planName(r.plan, locale));
  const named = (r: TrackerRow): Named => ({ provider: r.provider, plan: plan(r), price: usd(r.priceUsd) });

  const top = cheapestPerGbPlans(rows);
  const lines = budgetLines(rows);
  const s = budgetSummary(rows);
  if (!top.length) return null;
  const top1 = { ...named(top[0]), perGb: usd(top[0].perGbUsd) };
  const bs = {
    maxGb: s.maxGb !== null ? `${s.maxGb} GB` : "—",
    best: s.bestFixed ? named(s.bestFixed) : null,
    maxUnlDays: s.maxUnlDays !== null ? DAYS[locale](s.maxUnlDays) : "—",
  };

  const sourcesOf = (list: (TrackerRow | null)[]) =>
    Array.from(
      new Map(list.filter((r): r is TrackerRow => Boolean(r)).map((r) => [r.providerId, { name: r.provider, url: r.sourceUrl }])).values()
    );
  const Note = ({ list }: { list: (TrackerRow | null)[] }) => (
    <p className={styles.bodyText} style={{ marginTop: "1rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      {t.note(lastIso, firstIso)}
      {sourcesOf(list).map((p, i) => (
        <span key={p.name}>
          {i > 0 ? t.comma : ""}
          <a href={p.url} target="_blank" rel="nofollow noopener noreferrer" className={tools.inlineLink}>
            {p.name}
          </a>
        </span>
      ))}
      {t.end}
    </p>
  );
  const answerRow = { fontWeight: 700, background: "var(--paper)" } as const;
  const cell = (r: TrackerRow | null) =>
    r ? (
      <>
        {usd(r.priceUsd)}
        <span className={tools.tdNote}>{`${r.provider} ${plan(r)}`}</span>
      </>
    ) : (
      "—"
    );

  return (
    <>
      <section className={styles.comparisonSection} data-section="cheapest-per-gb">
        <span className={styles.sectionLabel}>{t.perGb.label}</span>
        <h2 className={styles.sectionTitle}>{t.perGb.h2}</h2>
        <p className={styles.bodyText}>{t.perGb.para(top1, top.length)}</p>
        <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {t.perGb.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={answerRow}>
                  <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{t.answer}</td>
                  <td colSpan={3} style={{ fontSize: "0.88rem" }}>{t.perGb.answer(top1)}</td>
                </tr>
                {top.map((r) => (
                  <tr key={`${r.providerId}-${r.plan}`}>
                    <td className={styles.tdProvider} style={{ fontWeight: 700 }}>
                      {r.provider}
                      <span className={tools.tdNote}>{plan(r)}</span>
                    </td>
                    <td className={styles.tdPrice}>{usd(r.perGbUsd)}</td>
                    <td className={styles.tdPrice}>{usd(r.priceUsd)}</td>
                    <td className={styles.tdPrice}>{usd(r.priceUsd / r.days)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <Note list={top} />
      </section>

      <section className={styles.comparisonSection} data-section="under-10-usd">
        <span className={styles.sectionLabel}>{`US$${BUDGET_USD}`}</span>
        <h2 className={styles.sectionTitle}>{t.budget.h2}</h2>
        <p className={styles.bodyText}>{t.budget.para({ ...bs, plans: s.plans, total: rows.length })}</p>
        <div className={styles.tableWrap} style={{ marginTop: "1rem" }}>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {t.budget.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr style={answerRow}>
                  <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{t.answer}</td>
                  <td colSpan={3} style={{ fontSize: "0.88rem" }}>{t.budget.answer(bs)}</td>
                </tr>
                {lines.map((l) => (
                  <tr key={l.key}>
                    <td className={styles.tdProvider} style={{ whiteSpace: "nowrap" }}>{t.budget.rows[l.key]}</td>
                    <td className={styles.tdNetwork}>{t.budget.count(l.count)}</td>
                    <td className={styles.tdPrice}>{cell(l.cheapest)}</td>
                    <td className={styles.tdPrice}>{cell(l.longest)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <Note list={lines.flatMap((l) => [l.cheapest, l.longest])} />
        <EsimPriceCtas />
      </section>
    </>
  );
}
