import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import {
  jrKansaiWideAreaPass,
  jrHarukaUrl,
  klookEsim,
  kinosakiCrabLunchDayTour,
  amanohashidateIneFullDayTour,
  himejiCastleKokoenGuidedTour,
  kobeBeefHarbourKitanoDayTour,
} from "../../../../lib/klook-links";
import { JRWEST_PASS_BASE } from "../../../../lib/jrwest-pass-facts";

// Simplified Chinese edition of /guides/transport/kansai-wide-area-pass, as of 2026-12-11 (task
// jtk-20261211-TR03). Same answer, stats, verdict, six sections with six tables, CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare,
// date and source is the English page's (JR West kansai_wide page re-read 7 Dec 2026; fares read
// 3 Dec 2026); nothing added and no first-hand claims. Pass, train and station names follow the zh-cn
// kansai-area-pass and amanohashidate-ine-day-trip editions.
// Title term: 关西广域铁路周游券 — JR West's own Simplified Chinese pass page (westjr.co.jp/
// travel-information/sc/tickets-passes/jrwest-rail-pass/kansai_wide/) and Pelago's zh listing
// "JR关西广域铁路周游券(5天)" (Singapore-based seller).
// Klook ad id: the spare list in data/klook-adids.json was empty on 11 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/kansai-wide-area-pass";
const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const FARES_CHECKED_ISO = "2026-12-03";
const OFFICIAL = `${JRWEST_PASS_BASE}kansai_wide/`;
const MAP = "https://www.westjr.co.jp/travel-information/en/assets/img/tickets-passes/jrwest-rail-pass/kansai_wide_map.jpg";
const RULES_BOOK = "https://www.jr-odekake.net/ticket/guide/ebook/pages/pageindices/index15.html";
const SMARTEX = "https://smart-ex.jp/en/product/plan/service/pdf/service_fares_reserved.pdf";
const KANSAI_AREA = "https://www.westjr.co.jp/global/en/ticket/westqr/kansaiarea/";
const HARUKA_ONE_WAY = "https://www.westjr.co.jp/global/en/ticket/westqr/haruka/";

const PASS_URL = klookFor(jrKansaiWideAreaPass.url, LOCALE);
const HARUKA_URL = klookFor(jrHarukaUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const KINOSAKI_TOUR_URL = klookFor(kinosakiCrabLunchDayTour.url, LOCALE);
const AMANOHASHIDATE_TOUR_URL = klookFor(amanohashidateIneFullDayTour.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnKansaiWideAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="关西广域铁路周游券"
      title="JR 关西广域铁路周游券 2026：价格、路线图与是否划算"
      description="JR 关西广域铁路周游券 2026：5 天成人 ¥12,000、儿童 ¥6,000。从冈山到城崎温泉、白滨、高松的适用车站，以及什么行程才划算。"
      h1={<>JR 关西广域铁路周游券 2026：<br />价格、路线图与是否划算？</>}
      subtitle="一页看懂关西广域周游券：5 天多少钱、范围到哪里、哪些列车可以乘坐，以及能省下超过周游券两倍价格的行程。"
      badges={[`${CHECKED} 核实`, "¥12,000，5 天", "仅限外国游客"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            JR 关西广域铁路周游券<strong>成人 ¥12,000、儿童（6～11 岁）¥6,000</strong>，可<strong>连续使用 5 天</strong>（JR 西日本，{CHECKED} 核实）。范围包括京都、大阪、神户、奈良一带的 JR，还可<strong>乘山阳新干线前往冈山</strong>，并前往<strong>城崎温泉</strong>、<strong>天桥立</strong>、鸟取、<strong>白滨</strong>与<strong>高松</strong>。请在出发前在线购买：通过 Klook 等日本境外旅行社购买兑换券，或通过 JR-WEST ONLINE TRAIN RESERVATION 预订，抵达日本后凭护照在 JR 西日本车站领取周游券。
          </p>
          <p className={styles.bodyText}>
            新干线仅限新大阪–冈山的指定席（含希望号）；按 smartEX 价格往返一次就要 ¥12,520，比周游券还贵。东海道新干线（京都–新大阪）和冈山以西的新干线不在范围内，而且只有以“短期停留（Temporary Visitor）”身份入境的游客才能使用。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看关西广域铁路周游券 →" }}
      stats={[
        { label: "成人／儿童（6～11 岁）", value: "¥12,000／¥6,000" },
        { label: "有效期", value: "连续 5 天" },
        { label: "新干线", value: "新大阪 ⇔ 冈山，指定席（可乘希望号）" },
        { label: "最远可到", value: "冈山、高松、城崎、鸟取、白滨" },
      ]}
      verdict={
        <>
          <strong>结论：</strong>5 天里只要有一天要前往关西主要城市以外的地区进行长途旅行，例如乘新干线去冈山、乘 KONOTORI（东方白鹳号）去城崎温泉，或乘 KUROSHIO（黑潮号）去白滨，就买广域周游券。只在京都、大阪、奈良、神户之间移动的话，WEST QR 关西地区铁路周游券（1 天 ¥2,700 到 4 天 ¥6,700）才是合适的选择。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "2026 年关西广域铁路周游券多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              成人 ¥12,000、6～11 岁儿童 ¥6,000，连续 5 天，没有更短或更长的票种。年龄以兑换券签发日期或购票日为准；每位周游券持有人可带 2 名 1～5 岁幼儿免费乘车，但幼儿不得占用指定席。
            </p>
          ),
          table: {
            head: ["周游券", "成人（12 岁以上）", "儿童（6～11 岁）", "天数", "成人每天"],
            rows: [["关西广域铁路周游券", "¥12,000", "¥6,000", "连续 5 天", "¥2,400"]],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本，关西广域铁路周游券")}。Klook 按自己的价格销售周游券，请选择出行日期查看价格。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 购买关西广域铁路周游券 →" },
            { href: HARUKA_URL, label: "只需要机场列车？HARUKA 车票 →" },
          ],
        },
        {
          label: "选哪一张",
          title: "关西地区铁路周游券和关西广域铁路周游券：该买哪一张？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              每天都在京都、大阪、奈良、神户、姬路之间移动，就买关西地区铁路周游券；只要有一天要去冈山、城崎温泉、天桥立、白滨或高松，就买关西广域铁路周游券，因为关西地区铁路周游券不能乘新干线，特急列车也只能乘 HARUKA。
            </p>
          ),
          table: {
            head: ["", "价格（成人／儿童）", "天数", "范围", "新干线 新大阪–冈山", "HARUKA", "适合"],
            rows: [
              ["建议", "只在关西核心区域 → 关西地区铁路周游券", "—", "行程有冈山、城崎、天桥立、白滨或高松 → 广域周游券", "—", "—", "—"],
              ["关西广域铁路周游券", "¥12,000／¥6,000", "连续 5 天", "关西加上冈山、高松、城崎温泉、天桥立、鸟取、白滨", "可乘，指定席（含希望号）", "可乘，指定席；KUROSHIO、KONOTORI、SUPER HAKUTO 也可乘", "5 天中至少有一天前往关西主要城市以外的地区进行长途旅行"],
              ["WEST QR 关西地区铁路周游券", "¥2,700／¥1,350（1 天）到 ¥6,700／¥3,350（4 天）", "1、2、3 或 4 天", "京都、大阪、奈良、神户、姬路、和歌山", "不适用于新干线", "自由席不限次数，指定席 2 次；不能乘其他特急", "从关西机场出发、只在关西内移动的 1～4 天"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本，关西广域铁路周游券")}、
                {ext(KANSAI_AREA, "JR 西日本，WEST QR 关西地区铁路周游券")}。较短的周游券请看{" "}
                <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区铁路周游券</Link>完整攻略。去广岛与宫岛请看{" "}
                <Link href="/guides/transport/kansai-hiroshima-area-pass" hrefLang="en" style={linkStyle}>关西＆广岛地区铁路周游券（英文）</Link>；去松江与山阴海岸请看{" "}
                <Link href="/guides/transport/kansai-sanin-area-pass" hrefLang="en" style={linkStyle}>关西＆山阴地区铁路周游券（英文）</Link>。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 查看关西广域铁路周游券 →" },
            { href: HARUKA_URL, label: "在 Klook 查看 HARUKA 机场列车 →" },
          ],
        },
        {
          label: "路线图",
          title: "JR 关西广域铁路周游券的路线图范围到哪里？",
          stay22: "umeda",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              西到冈山、仓敷与高松，北到城崎温泉、天桥立与鸟取，南到白滨与新宫，东到米原与敦贺。下表按区域列出主要车站，所有线路都画在 JR 西日本的{" "}
              <a href={MAP} target="_blank" rel="noopener" style={linkStyle}>官方关西广域铁路周游券路线图</a>上。
            </p>
          ),
          table: {
            head: ["区域", "主要车站", "可乘坐的列车"],
            rows: [
              ["关西核心区域", "京都、大阪、新大阪、神户（三宫）、奈良、大津、姬路", "JR 新快速、快速与普通列车（“A Seat”需另付费）"],
              ["关西机场", "关西机场、天王寺、新大阪、京都", "特急 HARUKA，指定席"],
              ["西：冈山", "新大阪、新神户、姬路、冈山", "山阳新干线（含希望号 NOZOMI 与瑞穗号 MIZUHO），指定席"],
              ["西：仓敷与四国", "冈山、仓敷、宇野、高松", "JR 西日本与 JR 四国的快速、普通列车"],
              ["北：城崎", "大阪、福知山、丰冈、城崎温泉", "特急 KONOTORI（东方白鹳号），指定席"],
              ["北：天桥立", "福知山、西舞鹤、宫津、天桥立、丰冈", "京都丹后铁道（列在 JR 西日本的路线图上）"],
              ["北：鸟取", "上郡、智头、鸟取", "经智头急行的特急 SUPER HAKUTO（超级白兔号），指定席"],
              ["南：白滨", "天王寺、和歌山、白滨、新宫", "特急 KUROSHIO（黑潮号），指定席"],
              ["东", "米原、近江今津、敦贺、小滨", "JR 普通列车；西日本 JR 巴士普通线路 近江今津 ⇔ 小滨"],
              ["不适用", "京都 ⇔ 新大阪 ⇔ 东京；冈山 ⇔ 广岛 ⇔ 博多", "东海道新干线、冈山以西的山阳新干线、高速巴士"],
            ],
            note: (
              <>
                最近核实日期：{CHECKED_ISO}（周游券页面），路线图于 {FARES_CHECKED_ISO} 核实。JR 西日本列出的特急为“HARUKA、KUROSHIO、KONOTORI、SUPER HAKUTO 等”。乘坐全车指定席的列车前，请先预约座位（免费）。来源：{ext(OFFICIAL, "JR 西日本周游券页面")}、{ext(MAP, "JR 西日本周游券路线图")}。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "关西广域铁路周游券划算吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              只有 5 天中包含长途移动时才划算：仅城崎温泉往返一趟就刚好超过周游券价格；只去冈山和姬路一天则不够；两者都去的 5 天环线行程，按区间单独购票的总额是周游券的两倍以上。
            </p>
          ),
          table: {
            head: ["行程（成人，单程车票相加）", "按区间单独购票", "周游券 ¥12,000"],
            rows: [
              ["1. 大阪 → 城崎温泉 → 大阪，往返都乘 KONOTORI", "¥6,140 + ¥6,140 = ¥12,280", "周游券省 ¥280"],
              ["2. 新大阪 → 冈山（新干线）→ 姬路（新干线）→ 大阪（JR 新快速）", "¥6,260 + ¥3,930 + ¥1,460 = ¥11,650", "单独购票便宜 ¥350"],
              ["3. 5 天环线：关西机场 → 京都（HARUKA）→ 城崎温泉 → 大阪 → 姬路 → 冈山 → 新大阪", "¥2,700 + ¥5,370 + ¥6,140 + ¥1,460 + ¥3,930 + ¥6,260 = ¥25,860", "周游券省 ¥13,860"],
              ["使用的票价", "京都 → 城崎温泉 ¥2,640 + 特急附加费 ¥2,730；大阪 ⇔ 城崎温泉 ¥3,410 + ¥2,730；大阪 ⇔ 姬路 ¥1,460", "新干线按 smartEX 指定席价格（新大阪 ⇔ 冈山 ¥6,260、姬路 ⇔ 冈山 ¥3,930）；HARUKA 单程票 ¥2,700"],
            ],
            note: (
              <>
                最近核实日期：票价 {FARES_CHECKED_ISO}，周游券价格 {CHECKED_ISO}。按一般时期、普通车厢指定席计算；旺季的特急附加费高 ¥200–¥400。来源：{" "}
                {ext(RULES_BOOK, "JR 西日本《きっぷのルール》2026 年 12 月号票价表")}、
                {ext(SMARTEX, "smartEX 指定席价格（PDF）")}、{ext(HARUKA_ONE_WAY, "JR 西日本 HARUKA 单程票")}、
                {ext(OFFICIAL, "JR 西日本关西广域铁路周游券")}。
              </>
            ),
          },
          ctas: [
            { href: PASS_URL, label: "在 Klook 购买关西广域铁路周游券 →" },
            { href: KINOSAKI_TOUR_URL, label: "城崎温泉螃蟹午餐一日游 →" },
            { href: AMANOHASHIDATE_TOUR_URL, label: "天桥立与伊根一日游 →" },
            { href: ESIM_URL, label: "旅途中上网用的 Klook 日本 eSIM →" },
          ],
        },
        {
          label: "购买方式",
          title: "关西广域铁路周游券怎么买？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              出发前在线购买：Klook 等旅行社会发来兑换券，请在兑换券签发后 3 个月内，凭护照前往 JR 西日本车站兑换周游券。
            </p>
          ),
          table: {
            head: ["购票渠道", "拿到的票券", "之后"],
            rows: [
              ["Klook 或其他日本境外的旅行社", "兑换券（MCO 或 E-TICKET）", "签发后 3 个月内，在日本的 JR 西日本兑换地点出示护照兑换"],
              ["JR-WEST ONLINE TRAIN RESERVATION", "在 JR 西日本官网用信用卡付款的预订", "使用首日 1 个月前日本时间 10:00 开始预订。在售票机（芯片护照）或售票窗口领取"],
              ["日本国内的旅行社", "周游券", "最晚在使用首日 1 个月前销售"],
            ],
            note: <>最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本周游券页面“Purchasing a Rail Pass”")}。</>,
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 购买兑换券 →" }],
        },
        {
          label: "使用规定",
          title: "谁可以使用关西广域铁路周游券？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              以“短期停留（Temporary Visitor）”身份入境日本的外国护照持有人；日本国籍者即使住在海外也不能使用。
            </p>
          ),
          table: {
            head: ["规定", "JR 西日本的说明"],
            rows: [
              ["使用资格", "以“短期停留”（短期滞在）身份入境日本的外国护照持有人。日本国籍者不能使用，包括拥有海外永久居留权的人"],
              ["天数", "连续天数，从第一天 0:00 到最后一天 24:00（日本时间）"],
              ["预约座位", "免费，乘车前在售票机或售票窗口预约；从第 7 次预约起，仅可在 JR 售票窗口办理"],
              ["幼儿", "每位周游券持有人可带 2 名 1～5 岁幼儿免费乘车，但幼儿不得占用指定席"],
              ["退票", "仅限开始使用前办理，退票手续费为售价的 10%（最低 ¥220）。开始使用后不能退票"],
              ["变更", "兑换券换成周游券后，不能变更开始日期、天数和票种"],
            ],
            note: <>最近核实日期：{CHECKED_ISO}。来源：{ext(OFFICIAL, "JR 西日本关西广域铁路周游券")}。</>,
          },
        },
      ]}
      sameDay={{
        heading: "用周游券可以前往的一日游",
        intro: "广域周游券可从大阪和京都到达的地方，有导游带队的一日游。",
        tours: [
          withKlookLocale(kinosakiCrabLunchDayTour, LOCALE, {
            title: "大阪出发 城崎温泉与香住螃蟹午餐一日游",
            desc: "拼团旅游大巴一日游，含螃蟹套餐午餐与城崎温泉街自由活动时间；商品页注明导游用日语讲解并配合翻译设备，温泉泡汤费用另付",
          }),
          withKlookLocale(amanohashidateIneFullDayTour, LOCALE, {
            title: "京都出发天桥立与伊根舟屋一日游",
            desc: "拼团旅游大巴一日游，游览智恩寺、乘天桥立缆车，并在伊根舟屋一带自由活动；商品页标示 07:30～18:30，伊根游览船为加购项目",
          }),
          withKlookLocale(himejiCastleKokoenGuidedTour, LOCALE, {
            title: "姬路城与好古园 3.5 小时导览",
            desc: "从姬路出发，由导游带领参观姬路城与庭园，适合自己乘火车前往姬路的游客",
          }),
          withKlookLocale(kobeBeefHarbourKitanoDayTour, LOCALE, {
            title: "含神户牛肉餐的神户一日游：港口摩天轮、北野、有马温泉、六甲山",
            desc: "费用已含神户牛肉餐的神户环游行程，原本需要另外预约的用餐已经包含在内",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          广域周游券最适合的一日游各有攻略：
          <Link href="/guides/attractions/kinosaki-onsen-day-trip" hrefLang="en" style={linkStyle}>城崎温泉一日游（英文）</Link>、
          <Link href="/zh-cn/guides/attractions/amanohashidate-ine-day-trip" style={linkStyle}>天桥立与伊根一日游</Link>与
          <Link href="/guides/attractions/himeji-castle-day-trip" hrefLang="en" style={linkStyle}>姬路城一日游（英文）</Link>。较短的周游券请看{" "}
          <Link href="/zh-cn/guides/attractions/kansai-area-pass" style={linkStyle}>JR 关西地区铁路周游券</Link>攻略；可以用这张周游券完成的 5 天行程，请看{" "}
          <Link href="/guides/attractions/kansai-5-day-itinerary" hrefLang="en" style={linkStyle}>关西 5 天行程（英文）</Link>。如想凭一张周游券乘遍 JR 西日本，可选择{" "}
          <Link href="/guides/transport/jr-west-all-area-pass" hrefLang="en" style={linkStyle}>JR 西日本全地区铁路周游券（英文）</Link>。要继续环游四国的话，{" "}
          <Link href="/guides/transport/all-shikoku-rail-pass" hrefLang="en" style={linkStyle}>ALL SHIKOKU Rail Pass（英文）</Link>可乘 JR 四国和岛上的私铁；2026 年 12 月 1 日起售出的票为 3 日 ¥15,000、7 日 ¥23,000，含指定席。
          {" "}神户的<Link href="/guides/attractions/kobe-suma-seaworld-tickets" hrefLang="en" style={linkStyle}>神户须磨海洋世界（英文）</Link>成人按季节 ¥2,900–3,700，通常 10:00–18:00 开放。
          {" "}从姬路可以去<Link href="/guides/attractions/himeji-central-park-tickets" hrefLang="en" style={linkStyle}>姬路中央公园（英文）</Link>，有野生动物园和游乐设施，成人门票按日期 ¥4,200–4,600。
        </p>
      }
      faq={[
        {
          q: "关西广域铁路周游券多少钱？",
          a: `成人 ¥12,000、6～11 岁儿童 ¥6,000，连续 5 天。依据 JR 西日本周游券页面，${CHECKED} 核实。`,
        },
        {
          q: "关西广域铁路周游券划算吗？",
          a: "5 天中有长途移动就划算：从大阪往返城崎温泉按区间单独购票要 ¥12,280，新大阪–冈山新干线往返按 smartEX 价格是 ¥12,520，关西机场–京都–城崎温泉–大阪–姬路–冈山–新大阪的环线行程单独购票要 ¥25,860。只去京都、大阪和奈良的话，关西地区铁路周游券（¥2,700–¥6,700）更便宜。",
        },
        {
          q: "关西广域铁路周游券的路线图在哪里？",
          a: "在 JR 西日本的关西广域铁路周游券页面上；本页的车站表也按线路列出了相同的范围。范围西到冈山、仓敷与高松，北到城崎温泉、天桥立与鸟取，南到白滨与新宫，东到敦贺。",
        },
        {
          q: "关西广域铁路周游券可以乘新干线吗？",
          a: "只能乘新大阪与冈山之间的山阳新干线指定席，希望号和瑞穗号也包括在内。东海道新干线（新大阪到京都、东京）和冈山以西的山阳新干线不在范围内，所以去广岛需要关西＆广岛地区铁路周游券。",
        },
        {
          q: "关西广域铁路周游券可以乘关西机场的 HARUKA 吗？",
          a: "可以。HARUKA 的指定席列在适用的特急之中，所以乘机场列车的那天可以作为 5 天中的第一天。",
        },
      ]}
      related={[
        { href: "/zh-cn/guides/attractions/kansai-area-pass", title: "JR 关西地区铁路周游券" },
        { href: "/guides/transport/kansai-thru-pass", title: "关西周游卡（Kansai Thru Pass，已停售）与替代票券（英文）" },
        { href: "/guides/transport/kansai-hiroshima-area-pass", title: "JR 关西＆广岛地区铁路周游券（英文）" },
        { href: "/guides/transport/kansai-sanin-area-pass", title: "关西＆山阴地区铁路周游券 2026：价格、范围与购买方式（英文）" },
        { href: "/guides/attractions/kinosaki-onsen-day-trip", title: "城崎温泉一日游（英文）" },
      ]}
      banner={{
        title: "5 天走出关西核心区域",
        desc: "出发前先购买兑换券，抵达日本后凭护照到 JR 西日本车站兑换。",
        label: "查看关西广域铁路周游券 →",
      }}
    />
  );
}
