import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useComponentLocale } from "./componentLocale";
import KlookLink from "./KlookLink";
import { ESIM_PLACEMENT, airaloTrackedUrl, pageTag } from "../lib/esim-placement";
import { esimPicksCopy } from "../lib/esim-picks-copy";
import { cheapestPlan, formatDate, formatUsd, getProvider, siteCheapest, type EsimPlan } from "../lib/esim-prices";
import { dateLabel, type Locale } from "../lib/i18n";
import { KLOOK_ESIM_FACTS } from "../lib/klook-esim-facts";
import { klookEsim } from "../lib/klook-links";
import { klookFor } from "../lib/klook-locale";
import { SIMBYE_DISCOUNT_CODE, SIMBYE_DISCOUNT_PERCENT, simbyeTrackedUrl } from "../lib/simbye";
import styles from "../styles/EsimCta.module.css";

/**
 * The site-wide eSIM call to action (task jtk-20261111-E01, 11 Nov 2026).
 *
 * Two blocks, one component file, every guide page:
 *   - <EsimCtaTop />    a small box straight after the page's answer, before the first H2;
 *   - <EsimCtaBottom /> the detailed "Before you fly" box near the end of the page.
 * The eSIM guides carry their own comparison, so they get the top box only.
 *
 * Order: Simbye, Klook eSIM, Airalo, Sakura Mobile. Each row says why it sits where it
 * does, using only facts already recorded on this site: prices and check dates from
 * data/esim-prices.json (refreshed daily), Klook's listing facts from
 * lib/klook-esim-facts.ts, and the provider clauses in lib/esim-picks-copy.ts. Where
 * Simbye is not the cheapest plan in the price file the "lowest price" wording drops out.
 *
 * Every link is an existing affiliate link: simbyeTrackedUrl and airaloTrackedUrl only add
 * the placement to the URL, Klook goes through KlookLink (the page's eSIM ad id where it
 * has one, otherwise the page's own), Sakura and SafetyWing are the links already in use.
 *
 * Measurement: each block carries data-placement (esim-top / esim-bottom) and
 * data-position (top / bottom). The click handler in pages/_app.tsx sends both with the
 * affiliate_click event, next to the partner it resolves from the link's host.
 */

const SAFETYWING_URL =
  "https://safetywing.com/nomad-insurance?referenceID=26614156&utm_source=26614156&utm_medium=Ambassador";
/** The day SafetyWing's terms quoted below were read (pages/guides/money/japan-ski-travel-insurance.tsx). */
const SAFETYWING_CHECKED = "2026-11-06";

type Copy = {
  topLabel: string;
  /** {price} {plan} {discounted} {code} {percent} */
  topLine: string;
  /** Shown after topLine when Simbye has the lowest plan in the price file. */
  topLowest: string;
  /** {networks} */
  networks: string;
  others: string;
  bottomHeading: string;
  bottomIntro: string;
  simbyeFrom: string;
  simbyeCode: string;
  lowest: string;
  hotspot: string;
  /** {price} {plan} */
  from: string;
  /** {simbye} is orderLowest or orderNetworks; {date} the last price check. */
  orderNote: string;
  orderLowest: string;
  orderNetworks: string;
  insuranceName: string;
  insuranceText: string;
  insuranceSki: string;
  insuranceCta: string;
  insuranceMore?: { href: string; label: string };
  note: string;
  /** {swdate} */
  swNote: string;
  days: string;
  /** After a bold label: ": " or a full-width colon. */
  sep: string;
  /** Optional clause shown instead of "<Klook need><sep>" before the Klook facts. */
  klookLead?: string;
  /** Optional subject shown instead of "<number need><sep>" before the Sakura number clause. */
  numberLead?: string;
  /** Optional replacement for the Sakura number clause when numberLead already names the number. */
  numberWhy?: string;
  /** Optional separator after the iPhone need, used instead of sep (no space follows it). */
  iphoneSep?: string;
};

const COPY: Record<Locale, Copy> = {
  en: {
    topLabel: "Mobile data for Japan",
    topLine: "Our first pick is Simbye: {plan} from {price}, or {discounted} with code {code} ({percent}% off).",
    topLowest: "That is the lowest plan price in our price data.",
    networks: "Networks Simbye lists for Japan: {networks}.",
    others: "Other options:",
    bottomHeading: "What to have ready before you fly: mobile data",
    bottomIntro:
      "Set up an eSIM by QR code at home and it connects when you land, so maps, tickets and train times work from the airport. Four options, in the order we suggest them, each with the reason.",
    simbyeFrom: "From {price} ({plan}).",
    simbyeCode: "{discounted} with code {code} ({percent}% off).",
    lowest: "Lowest plan price in our price data.",
    hotspot: "Hotspot allowed on every Japan plan.",
    from: "From {price} ({plan}).",
    orderNote:
      "Why this order: {simbye}; Klook eSIM sits in the same account as your Klook bookings; Airalo installs from its own app with live chat; Sakura Mobile is the one with a Japanese-number option. Prices from our daily price check, last run {date}.",
    orderLowest: "Simbye has the lowest plan price in our price data",
    orderNetworks: "Simbye lists all four Japanese networks",
    insuranceName: "Travel insurance",
    insuranceText:
      "SafetyWing Nomad Insurance is a subscription you can start before or during the trip, with no deductible on either plan.",
    insuranceSki: "It covers skiing and snowboarding on piste with a helmet, not off-piste.",
    insuranceCta: "Get a SafetyWing quote →",
    insuranceMore: { href: "/guides/money/best-travel-insurance-japan", label: "Compare insurers" },
    note: "Affiliate links: we may earn a commission at no extra cost to you. Check the plan and terms on the seller's page before you buy.",
    swNote: "SafetyWing terms read {swdate}.",
    days: "{n} days",
    sep: ": ",
  },
  ko: {
    topLabel: "일본 여행용 모바일 데이터",
    topLine: "가장 먼저 추천하는 상품은 Simbye입니다. {plan} {price}부터, 코드 {code}을 입력하면 {percent}% 할인된 {discounted}입니다.",
    topLowest: "저희가 확인한 요금제 중 가장 저렴한 상품입니다.",
    networks: "Simbye가 지원하는 일본 현지 통신망: {networks}.",
    others: "그 밖의 추천 상품:",
    bottomHeading: "출발 전 준비 사항: 모바일 데이터",
    bottomIntro:
      "출발 전에 QR 코드로 eSIM을 설치해 두면 도착하자마자 사용할 수 있습니다. 추천 순서대로 네 가지 상품과 추천 이유를 소개합니다.",
    simbyeFrom: "{price}부터 ({plan}).",
    simbyeCode: "코드 {code} 입력 시 {percent}% 할인: {discounted}.",
    lowest: "확인한 요금제 중 가장 저렴합니다.",
    hotspot: "일본용 요금제는 모두 테더링을 지원합니다.",
    from: "{price}부터 ({plan}).",
    orderNote:
      "이 순서로 추천하는 이유: {simbye}. 클룩 eSIM은 클룩에서 예약한 다른 상품과 동일한 계정으로 관리할 수 있습니다. Airalo는 전용 앱으로 eSIM을 설치할 수 있고 실시간 채팅 상담을 지원합니다. Sakura Mobile에서는 일본 전화번호가 제공되는 요금제를 선택할 수 있습니다. 가격 정보는 매일 확인한 요금을 바탕으로 작성했으며, 최종 확인일은 {date}입니다.",
    orderLowest: "Simbye는 저희가 확인한 요금제 중 가장 저렴합니다",
    orderNetworks: "Simbye는 일본 4개 통신사 회선을 모두 표시합니다",
    insuranceName: "여행자 보험",
    insuranceText: "SafetyWing Nomad Insurance는 출발 전은 물론 여행 중에도 가입할 수 있는 구독형 보험이며, 두 가지 보험 상품 모두 자기부담금이 없습니다.",
    insuranceSki: "헬멧을 착용하고 정규 슬로프에서 스키나 스노보드를 타다가 발생한 사고는 보장하며, 오프피스트(정규 슬로프 외 구역)에서 스키나 스노보드를 타다가 발생한 사고는 보장하지 않습니다.",
    insuranceCta: "SafetyWing 보험료 견적 확인하기 →",
    insuranceMore: { href: "/ko/guides/money/best-travel-insurance-japan", label: "여행자 보험 비교" },
    note: "제휴 링크입니다. 이용자에게 추가 비용은 발생하지 않으며, 저희는 제휴 수수료를 받을 수 있습니다. 구매 전에 각 판매처의 상품 페이지에서 요금제와 이용 조건을 확인하세요.",
    swNote: "SafetyWing 조건 확인일: {swdate}.",
    days: "{n}일",
    sep: ": ",
    klookLead: "클룩의 다른 여행 상품과 함께 결제할 수 있으며,",
    numberLead: "일본 전화번호는",
  },
  "zh-tw": {
    topLabel: "日本行動上網",
    topLine: "首選 Simbye：{plan} {price} 起，輸入折扣碼 {code} 可享 {percent}% 折扣，折扣後價格為 {discounted}。",
    topLowest: "這是我們查詢過的所有方案中最便宜的選擇。",
    networks: "Simbye 公布的日本電信網路：{networks}。",
    others: "其他選擇：",
    bottomHeading: "出發前的準備：日本行動上網",
    bottomIntro: "出發前掃描 QR Code 設定 eSIM，抵達後馬上就能上網。以下依推薦順序介紹四家 eSIM 業者及其特色。",
    simbyeFrom: "{price} 起（{plan}）。",
    simbyeCode: "輸入折扣碼 {code} 可享 {percent}% 折扣，折扣後價格為 {discounted}。",
    lowest: "在我們查詢的所有方案中，價格最低。",
    hotspot: "所有日本上網方案皆支援個人熱點分享。",
    from: "{price} 起（{plan}）。",
    orderNote:
      "排序依據：{simbye}；Klook eSIM 可與其他 Klook 訂單透過同一個帳號管理；Airalo 可透過官方 App 安裝，並提供線上客服；Sakura Mobile 提供含日本門號的方案。上述價格皆每日確認，最近一次確認日期為 {date}。",
    orderLowest: "在我們確認過的方案中，Simbye 的價格最低",
    orderNetworks: "Simbye 標示涵蓋日本四家電信線路",
    insuranceName: "旅遊保險",
    insuranceText: "SafetyWing Nomad Insurance 採訂閱制，無論是在出發前或旅途中，皆可投保，兩種方案都沒有自負額。",
    insuranceSki: "在正式開放的雪道上配戴安全帽進行雙板或單板滑雪，屬於保障範圍；在正式雪道以外的區域滑雪（off-piste）不在保障範圍內。",
    insuranceCta: "查看 SafetyWing 報價 →",
    insuranceMore: { href: "/zh-tw/guides/money/best-travel-insurance-japan", label: "比較保險公司" },
    note: "以上為聯盟行銷連結，我們可能因此獲得佣金，但您不需支付任何額外費用。購買前請至各業者的網站確認方案內容及相關條款。",
    swNote: "SafetyWing 條款確認日：{swdate}。",
    days: "{n} 天",
    sep: "：",
    iphoneSep: "，",
    numberLead: "如果需要日本門號，",
    numberWhy: "只有語音通話＋上網（Voice + Data）方案提供日本門號，且須在日本當地完成身分驗證。",
  },
  "zh-cn": {
    topLabel: "日本手机上网",
    topLine: "首选 Simbye：{plan} {price} 起，输入优惠码 {code} 可享 {percent}% 折扣，折后价为 {discounted}。",
    topLowest: "在我们已核实的套餐中，这款套餐价格最低。",
    networks: "Simbye 公布的日本合作运营商：{networks}。",
    others: "其他选择：",
    bottomHeading: "出发前准备：日本手机上网",
    bottomIntro: "出发前扫描二维码安装 eSIM，抵达日本后马上就能上网。以下按推荐顺序列出四个选择及理由。",
    simbyeFrom: "{price} 起（{plan}）。",
    simbyeCode: "输入优惠码 {code} 可享受 {percent}% 折扣：{discounted}。",
    lowest: "在已核实的套餐中价格最低。",
    hotspot: "所有日本套餐均支持热点共享。",
    from: "{price} 起（{plan}）。",
    orderNote:
      "推荐理由及排序依据：{simbye}；Klook eSIM 可以和其他 Klook 订单在同一个账户中管理；Airalo 可通过官方 App 安装，并提供在线客服服务；Sakura Mobile 提供包含日本手机号码的套餐。价格信息每日核实，最近一次核实日期为 {date}。",
    orderLowest: "在我们已核实的套餐中，Simbye 的价格最低",
    orderNetworks: "Simbye 标注覆盖日本四家运营商网络",
    insuranceName: "旅行保险",
    insuranceText: "SafetyWing Nomad Insurance 采用订阅模式，无论出发前还是旅途中，均可投保，两种保险方案均无免赔额。",
    insuranceSki: "佩戴头盔在正规雪道内进行双板或单板滑雪，均属于保障范围；雪道外滑雪（off-piste）不在保障范围内。",
    insuranceCta: "查询 SafetyWing 保费 →",
    insuranceMore: { href: "/zh-cn/guides/money/best-travel-insurance-japan", label: "比较保险服务商" },
    note: "以上部分链接为推广联盟链接，我们可能获得佣金，但你无需支付任何额外费用。购买前请在各服务商的页面确认套餐内容及相关条款。",
    swNote: "SafetyWing 保险条款核实日期：{swdate}。",
    days: "{n} 天",
    sep: "：",
  },
  th: {
    topLabel: "อินเทอร์เน็ตมือถือในญี่ปุ่น",
    topLine: "เราแนะนำ Simbye เป็นอันดับแรก: {plan} ราคาเริ่มต้น {price} กรอกรหัส {code} เพื่อรับส่วนลด {percent}% เหลือเพียง {discounted}",
    topLowest: "เป็นแพ็กเกจราคาถูกที่สุดในบรรดาแพ็กเกจที่เราตรวจสอบ",
    networks: "เครือข่ายในญี่ปุ่นที่ Simbye ระบุว่ารองรับ ได้แก่ {networks}",
    others: "ตัวเลือกอื่น:",
    bottomHeading: "สิ่งที่ต้องเตรียมก่อนออกเดินทาง: อินเทอร์เน็ตมือถือ",
    bottomIntro: "สแกน QR Code เพื่อติดตั้ง eSIM ก่อนออกเดินทาง แล้วเริ่มใช้งานได้ทันทีเมื่อเดินทางถึงญี่ปุ่น ต่อไปนี้คือ 4 ตัวเลือกที่เราแนะนำ เรียงตามลำดับ พร้อมเหตุผลประกอบ",
    klookLead: "สามารถซื้อและจัดการ eSIM ผ่านบัญชี Klook เดียวกับที่ใช้จองบริการอื่น ๆ ได้",
    simbyeFrom: "ราคาเริ่มต้น {price} ({plan})",
    simbyeCode: "กรอกรหัส {code} เพื่อรับส่วนลด {percent}% เหลือเพียง {discounted}",
    lowest: "แพ็กเกจราคาถูกที่สุดในบรรดาแพ็กเกจที่เราตรวจสอบ",
    hotspot: "แพ็กเกจ eSIM สำหรับญี่ปุ่นทุกแพ็กเกจรองรับการแชร์อินเทอร์เน็ต",
    from: "ราคาเริ่มต้น {price} ({plan})",
    orderNote:
      "เหตุผลที่เราจัดลำดับคำแนะนำเช่นนี้: {simbye} Klook eSIM สามารถจัดการผ่านบัญชี Klook เดียวกับที่ใช้จองบริการอื่น ๆ ได้ ส่วน Airalo รองรับการติดตั้ง eSIM ผ่านแอปและมีบริการช่วยเหลือผ่านแชต ขณะที่ Sakura Mobile มีแพ็กเกจที่มาพร้อมหมายเลขโทรศัพท์ญี่ปุ่นให้เลือก ราคาที่แสดงอ้างอิงจากข้อมูลที่เราตรวจสอบทุกวัน โดยอัปเดตล่าสุดเมื่อวันที่ {date}",
    orderLowest: "Simbye มีแพ็กเกจราคาถูกที่สุดในบรรดาแพ็กเกจที่เราตรวจสอบ",
    orderNetworks: "Simbye ระบุว่าใช้ได้กับเครือข่ายญี่ปุ่นทั้งสี่ราย",
    insuranceName: "ประกันการเดินทาง",
    insuranceText: "SafetyWing Nomad Insurance เป็นประกันภัยแบบสมัครสมาชิก เริ่มความคุ้มครองได้ทั้งก่อนออกเดินทางและระหว่างเดินทาง และแผนประกันทั้งสองแบบไม่มีค่าเสียหายส่วนแรก",
    insuranceSki: "คุ้มครองการเล่นสกีและสโนว์บอร์ดบนเส้นทางสกีที่กำหนด โดยผู้เล่นต้องสวมหมวกกันน็อก ไม่คุ้มครองการเล่นสกีหรือสโนว์บอร์ดนอกเส้นทางที่กำหนด (off-piste)",
    insuranceCta: "ดูราคาเบี้ยประกันของ SafetyWing →",
    insuranceMore: { href: "/th/guides/money/best-travel-insurance-japan", label: "เปรียบเทียบบริษัทประกันภัย" },
    note: "ลิงก์เหล่านี้เป็นลิงก์พันธมิตร เราอาจได้รับค่าคอมมิชชันโดยที่คุณไม่ต้องจ่ายเพิ่ม โปรดตรวจสอบแพ็กเกจและเงื่อนไขบนเว็บไซต์ของผู้ให้บริการก่อนซื้อ",
    swNote: "ตรวจสอบเงื่อนไข SafetyWing เมื่อ {swdate}",
    days: "{n} วัน",
    sep: ": ",
    iphoneSep: " ",
    numberWhy: "มีเฉพาะในแพ็กเกจ Voice + Data และต้องยืนยันตัวตนด้วยตนเองเมื่ออยู่ในญี่ปุ่น",
  },
};

export const ESIM_CTA_PLACEMENT = { top: "esim-top", bottom: "esim-bottom" } as const;

/** Ski, itinerary and activity pages, which also get the travel-insurance line. */
const INSURANCE_ROUTE = /(itinerary|ski|snow|niseko|hakuba|tour|day-trip|experience|kumano|cooking|kimono|ninja|onsen|hike|hiking|diving|winter|class|matcha|tea-ceremony)/;
const SKI_ROUTE = /(ski|niseko|hakuba|rusutsu|nozawa)/;

function useCtx() {
  const locale = useComponentLocale();
  const route = useRouter().pathname;
  const copy = COPY[locale];
  const dateOf = (iso: string | null | undefined) =>
    !iso ? "" : locale === "en" ? formatDate(iso) : dateLabel(iso.slice(0, 10), locale);
  const planName = (p: EsimPlan) => p.name.replace(/(\d+) days?/, (_, n) => copy.days.replace("{n}", n)).replace(" / ", locale === "zh-tw" ? "／" : " / ");
  return { locale, route, copy, dateOf, planName, tag: pageTag(route) };
}

/** zh-cn lists the networks with the ideographic comma (review #43); zh-tw also with ／ and 及 (Dec 30 T02). */
const networkList = (locale: Locale) => {
  const n = getProvider("simbye").network;
  if (locale === "zh-tw") {
    const parts = n.split(", ").map((s) => s.replace(/\//g, "／"));
    return parts.length > 1 ? `${parts.slice(0, -1).join("、")} 及 ${parts[parts.length - 1]}` : parts[0];
  }
  return locale === "zh-cn" ? n.replace(/, /g, "、") : n;
};

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k) => v[k] ?? m);

function OutLink({ href, className, children, klook }: { href: string; className?: string; children: ReactNode; klook?: boolean }) {
  if (klook)
    return (
      <KlookLink href={href} adPlacement={ESIM_PLACEMENT.bookingCard} className={className} target="_blank" rel="sponsored nofollow noopener">
        {children}
      </KlookLink>
    );
  return (
    <a href={href} className={className} target="_blank" rel="sponsored nofollow noopener">
      {children}
    </a>
  );
}

function links(placement: string, tag: string, locale: Locale) {
  return {
    simbye: simbyeTrackedUrl(placement, tag),
    klook: locale === "en" ? klookEsim.url : klookFor(klookEsim.url, locale),
    airalo: airaloTrackedUrl(placement, tag),
    sakura: getProvider("sakura").affiliateUrl,
  };
}

/** The small box after the answer, before the first H2. */
export function EsimCtaTop() {
  const { locale, copy, planName, tag } = useCtx();
  const plan = cheapestPlan("simbye");
  if (!plan?.discountedUsd) return null;
  const cta = esimPicksCopy[locale].cta;
  const href = links(ESIM_CTA_PLACEMENT.top, tag, locale);
  const lowest = siteCheapest()?.providerId === "simbye";
  return (
    <aside className={styles.top} data-placement={ESIM_CTA_PLACEMENT.top} data-position="top">
      <span className={styles.label}>{copy.topLabel}</span>
      <p className={styles.text}>
        {fill(copy.topLine, {
          plan: planName(plan),
          price: formatUsd(plan.priceUsd),
          discounted: formatUsd(plan.discountedUsd),
          code: SIMBYE_DISCOUNT_CODE,
          percent: String(SIMBYE_DISCOUNT_PERCENT),
        })}{" "}
        {lowest && `${copy.topLowest} `}
        {fill(copy.networks, { networks: networkList(locale) })}
      </p>
      <div className={styles.topRow}>
        <OutLink href={href.simbye} className={styles.buy}>
          {cta.simbye}
        </OutLink>
        <span className={styles.others}>
          {copy.others}{" "}
          <OutLink href={href.klook} klook>
            Klook eSIM
          </OutLink>
          {" · "}
          <OutLink href={href.airalo}>Airalo</OutLink>
          {" · "}
          <OutLink href={href.sakura}>Sakura Mobile</OutLink>
        </span>
      </div>
    </aside>
  );
}

/**
 * The detailed "Before you fly" box. `insurance` adds the SafetyWing line; left unset it
 * follows the route (itinerary, ski and activity pages).
 */
export function EsimCtaBottom({ insurance }: { insurance?: boolean }) {
  const { locale, route, copy, dateOf, planName, tag } = useCtx();
  const simbye = cheapestPlan("simbye");
  const airalo = cheapestPlan("airalo");
  const sakura = cheapestPlan("sakura");
  if (!simbye?.discountedUsd) return null;
  const picks = esimPicksCopy[locale];
  const href = links(ESIM_CTA_PLACEMENT.bottom, tag, locale);
  const lowest = siteCheapest()?.providerId === "simbye";
  const slug = route.split("/").pop() ?? "";
  const showInsurance = insurance ?? INSURANCE_ROUTE.test(slug);
  const ski = SKI_ROUTE.test(slug);
  const checked = dateOf(getProvider("simbye").fetchedAt);
  const fromLine = (p: EsimPlan | null) => (p ? fill(copy.from, { price: formatUsd(p.priceUsd), plan: planName(p) }) + " " : "");

  return (
    <section className={styles.bottom} data-placement={ESIM_CTA_PLACEMENT.bottom} data-position="bottom">
      <span className={styles.label}>{copy.topLabel}</span>
      <h2 className={styles.heading}>{copy.bottomHeading}</h2>
      <p className={styles.intro}>{copy.bottomIntro}</p>
      <ol className={styles.list}>
        <li className={styles.row}>
          <div>
            <p className={styles.name}>1. Simbye</p>
            <p className={styles.text}>
              {lowest && <strong>{copy.lowest} </strong>}
              {fill(copy.simbyeFrom, { price: formatUsd(simbye.priceUsd), plan: planName(simbye) })}{" "}
              {fill(copy.simbyeCode, {
                discounted: formatUsd(simbye.discountedUsd),
                code: SIMBYE_DISCOUNT_CODE,
                percent: String(SIMBYE_DISCOUNT_PERCENT),
              })}{" "}
              {fill(copy.networks, { networks: networkList(locale) })} {copy.hotspot}
            </p>
          </div>
          <OutLink href={href.simbye} className={styles.buy}>
            {picks.cta.simbye}
          </OutLink>
        </li>
        <li className={styles.row}>
          <div>
            <p className={styles.name}>2. Klook eSIM</p>
            <p className={styles.text}>
              {copy.klookLead ? (
                <strong>{copy.klookLead}</strong>
              ) : (
                <strong>{picks.rows.klook.need}{locale === "zh-tw" || locale === "zh-cn" ? "。" : copy.sep}</strong>
              )}{" "}
              {KLOOK_ESIM_FACTS[locale]}
            </p>
          </div>
          <OutLink href={href.klook} className={styles.buySecondary} klook>
            {picks.cta.klook}
          </OutLink>
        </li>
        <li className={styles.row}>
          <div>
            <p className={styles.name}>3. Airalo</p>
            <p className={styles.text}>
              {fromLine(airalo)}
              <strong>{picks.rows.iphone.need}{/다$/.test(picks.rows.iphone.need) ? ". " : copy.iphoneSep ?? copy.sep}</strong>{copy.iphoneSep ? "" : " "}{picks.rows.iphone.why}
            </p>
          </div>
          <OutLink href={href.airalo} className={styles.buySecondary}>
            {picks.cta.airalo}
          </OutLink>
        </li>
        <li className={styles.row}>
          <div>
            <p className={styles.name}>4. Sakura Mobile</p>
            <p className={styles.text}>
              {fromLine(sakura)}
              {locale === "th" ? (
                <>
                  <strong>{picks.rows.number.need}</strong>{copy.numberWhy ?? picks.rows.number.why}
                </>
              ) : copy.numberLead ? (
                <>
                  <strong>{copy.numberLead}</strong>{copy.numberWhy ? "" : " "}{copy.numberWhy ?? picks.rows.number.why}
                </>
              ) : (
                <>
                  <strong>{picks.rows.number.need}{copy.sep}</strong> {picks.rows.number.why}
                </>
              )}
            </p>
          </div>
          <OutLink href={href.sakura} className={styles.buySecondary}>
            {picks.cta.sakura}
          </OutLink>
        </li>
        {showInsurance && (
          <li className={styles.row}>
            <div>
              <p className={styles.name}>{copy.insuranceName}</p>
              <p className={styles.text}>
                {copy.insuranceText} {ski && copy.insuranceSki}{" "}
                {copy.insuranceMore && (
                  <Link href={copy.insuranceMore.href} className={styles.inline}>
                    {copy.insuranceMore.label} →
                  </Link>
                )}
              </p>
            </div>
            <a href={SAFETYWING_URL} className={styles.buySecondary} target="_blank" rel="sponsored nofollow noopener">
              {copy.insuranceCta}
            </a>
          </li>
        )}
      </ol>
      <p className={styles.note}>
        {fill(copy.orderNote, { date: checked, simbye: lowest ? copy.orderLowest : copy.orderNetworks })} {copy.note}
        {showInsurance && ` ${fill(copy.swNote, { swdate: dateOf(SAFETYWING_CHECKED) })}`}
      </p>
    </section>
  );
}
