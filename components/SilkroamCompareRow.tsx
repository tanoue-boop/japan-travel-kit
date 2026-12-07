import type { TranslatedLocale } from "../lib/i18n";
import { dateLabel } from "../lib/i18n";
import { SILKROAM_PLANS, SILKROAM_URLS, usd } from "../lib/silkroam";
import styles from "../styles/BestEsimJapan.module.css";
import tools from "../styles/Tools.module.css";

/**
 * The SilkRoam row of the translated best-esim-japan "quick comparison" tables (task
 * jtk-20261207-A42b), with the "other countries / China without VPN" column the task asks
 * for. Every other row of those tables is a Japan-only eSIM, so they get `japanOnly`.
 *
 * Figures: the list prices in lib/silkroam.ts (SilkRoam store plan data, 8 Dec 2026,
 * before the reader discount). Network and "data only, hotspot allowed" are from the
 * Japan store page; the China routing is SilkRoam's own statement on its China page.
 */
export const SILKROAM_ROW_CHECKED_ISO = "2026-12-08";

type Copy = {
  col: string;
  japanOnly: string;
  bestFor: string;
  multi: string;
  cta: string;
  unranked: string;
  note: string;
  days: string;
};

const COPY: Record<TranslatedLocale, Copy> = {
  ko: {
    col: "다른 나라·중국(VPN 없이)",
    japanOnly: "일본 전용",
    bestFor: "일본에 이어 중국·한국 등 여러 나라 여행 — 중국에서 VPN 없이",
    multi:
      "같은 스토어에서 중국+홍콩+마카오, 한국, 일본+한국 eSIM 판매. 중국 요금제는 홍콩·싱가포르를 거쳐 나가므로 VPN 앱이 필요 없다고 SilkRoam이 밝힘(중국 50 GB / 30일·하루 3 GB 요금제 제외)",
    cta: "SilkRoam 보기 →",
    unranked: "순위 외",
    note:
      "SilkRoam 가격은 {date}에 silkroamesim.com 스토어 요금 데이터에서 읽은 정가(미국 달러, 할인 전)입니다. 이 사이트 링크로 구매하면 대상 요금제가 최대 10% 할인됩니다. 중국 경유 방식은 SilkRoam의 설명이며 직접 시험한 결과가 아닙니다.",
    days: "{n}일",
  },
  "zh-tw": {
    col: "其他國家／中國免 VPN",
    japanOnly: "僅日本",
    bestFor: "日本之後再去中國、韓國等多國——在中國免 VPN",
    multi:
      "同一商店另售中國＋香港＋澳門、韓國、日本＋韓國 eSIM；SilkRoam 表示中國方案經香港／新加坡出口，不需 VPN App（中國 50 GB／30 天與每日 3 GB 方案除外）",
    cta: "查看 SilkRoam →",
    unranked: "未排名",
    note:
      "SilkRoam 價格為 {date} 從 silkroamesim.com 商店方案資料讀取的定價（美元，折扣前）。透過本站連結購買，適用方案最高享 10% 折扣。中國的連線路徑是 SilkRoam 的說明，並非本站實測。",
    days: "{n} 天",
  },
  "zh-cn": {
    col: "其他国家／中国免 VPN",
    japanOnly: "仅日本",
    bestFor: "日本之后再去中国、韩国等多国——在中国免 VPN",
    multi:
      "同一商店另售中国＋香港＋澳门、韩国、日本＋韩国 eSIM；SilkRoam 表示中国套餐经香港／新加坡出口，不需要 VPN App（中国 50 GB／30 天与每天 3 GB 套餐除外）",
    cta: "查看 SilkRoam →",
    unranked: "未排名",
    note:
      "SilkRoam 价格为 {date} 从 silkroamesim.com 商店套餐数据读取的标价（美元，优惠前）。通过本站链接购买，适用套餐最高优惠 10%。中国的连接路径是 SilkRoam 的说明，并非本站实测。",
    days: "{n} 天",
  },
  th: {
    col: "ประเทศอื่น / จีนไม่ต้องใช้ VPN",
    japanOnly: "ญี่ปุ่นเท่านั้น",
    bestFor: "เที่ยวญี่ปุ่นต่อจีน เกาหลี หรือหลายประเทศ — ใช้ในจีนได้โดยไม่ต้องใช้ VPN",
    multi:
      "ร้านเดียวกันขาย eSIM จีน+ฮ่องกง+มาเก๊า เกาหลี และญี่ปุ่น+เกาหลี SilkRoam ระบุว่าแพ็กจีนออกเน็ตผ่านฮ่องกง/สิงคโปร์ จึงไม่ต้องใช้แอป VPN (ยกเว้นแพ็กจีน 50 GB / 30 วัน และวันละ 3 GB)",
    cta: "ดู SilkRoam →",
    unranked: "ไม่จัดอันดับ",
    note:
      "ราคา SilkRoam เป็นราคาปกติจากข้อมูลแพ็กในร้านของ silkroamesim.com อ่านเมื่อ {date} (ดอลลาร์สหรัฐ ก่อนส่วนลด) ซื้อผ่านลิงก์ของเว็บนี้ได้ส่วนลดสูงสุด 10% สำหรับแพ็กที่ร่วมรายการ เส้นทางเน็ตในจีนเป็นคำอธิบายของ SilkRoam ไม่ใช่ผลทดสอบของเรา",
    days: "{n} วัน",
  },
};

export function silkroamColumn(locale: TranslatedLocale): string {
  return COPY[locale].col;
}

export function SilkroamJapanOnlyCell({ locale }: { locale: TranslatedLocale }) {
  return <td className={tools.tdMuted}>{COPY[locale].japanOnly}</td>;
}

/** The row itself: provider, pick-it-for, from-price, cheapest plan, network, calls, physical SIM, rating, multi, button. */
export function SilkroamCompareRow({ locale }: { locale: TranslatedLocale }) {
  const c = COPY[locale];
  const cheapest = [...SILKROAM_PLANS.japan].sort((a, b) => a.usd - b.usd)[0];
  const plan = cheapest.name.replace(/(\d+) days$/, (_, n: string) => c.days.replace("{n}", n)).replace(" / ", locale.startsWith("zh") ? "／" : " / ");
  return (
    <tr>
      <td className={styles.tdProvider}>SilkRoam</td>
      <td className={styles.tdBestFor}>{c.bestFor}</td>
      <td className={styles.tdPrice}>{usd(cheapest.usd)}</td>
      <td className={styles.tdNetwork}>{plan}</td>
      <td className={styles.tdNetwork}>SoftBank / KDDI / Docomo / Rakuten</td>
      <td><span className={styles.no}>✗</span></td>
      <td className={tools.tdMuted}>—</td>
      <td className={tools.tdMuted}>{c.unranked}</td>
      <td style={{ fontSize: "0.82rem", color: "var(--text)", minWidth: "220px" }}>{c.multi}</td>
      <td>
        <a href={SILKROAM_URLS.japan} className={styles.tdLink} target="_blank" rel="sponsored nofollow noopener">
          {c.cta}
        </a>
      </td>
    </tr>
  );
}

export function SilkroamCompareNote({ locale }: { locale: TranslatedLocale }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.8rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
      {COPY[locale].note.replace("{date}", dateLabel(SILKROAM_ROW_CHECKED_ISO, locale))}
    </p>
  );
}
