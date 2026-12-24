import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { snowMonkeySukiyakiTourTokyo, snowMonkeysZenkojiSakeNaganoTour } from "../../../../lib/klook-links-winter-honshu";
import { nozawaOnsenLiftTicket } from "../../../../lib/klook-links-a35";
import { shigaKogenLiftTicket, shigaKogenHotelsUrl } from "../../../../lib/klook-links-a43";
import { tripcomHotelListUrl } from "../../../../lib/tripcom-links";

// Mirrors the English page (/guides/attractions/shiga-kogen-lift-ticket) as of 2026-12-24 (task jtk-20261225-TR03):
// same answer, stats, verdict, four sections, two tables, same-day cards, links, five FAQ, related cards and banner,
// in the same order. Every figure is the English page's (window and online prices re-read 19 Dec 2026 on
// shigakogen-ski.or.jp; Nagaden winter express timetable read 8 Dec 2026). Title terms: 志贺高原 / 滑雪场 / 缆车票 /
// 价格 (princehotels zh-hans, ctrip, snowmonkeyresorts zh-hans); area names are the simplified forms of the official
// map's 烧额山, 一之濑, 奥志贺高原.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/attractions/shiga-kogen-lift-ticket";
const CHECKED = dateLabel("2026-12-19", LOCALE);
const OFFICIAL = "https://www.shigakogen-ski.or.jp/english/ticket/";
const ONLINE = "https://www.shigakogen-ski.or.jp/english/ticket/online.html";
const PURCHASE = "https://www.shigakogen-ski.or.jp/purchase/";
const ACCESS = "https://www.shigakogen-ski.or.jp/access/";
const BUS = "http://www.nagadenbus.co.jp/express/winter/shigakogen/";
const TRIPCOM = tripcomHotelListUrl("yamanouchi", "shiga-kogen-lift-ticket");
const TICKET_URL = klookFor(shigaKogenLiftTicket.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const kBtn = { target: "_blank", rel: "sponsored nofollow noopener" } as const;

export default function ZhCnShigaKogenLiftTicketPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Attractions", href: "/guides/attractions" }}
      crumb="志贺高原滑雪场缆车票"
      title="志贺高原滑雪场缆车票价格 2026-27：一日 ¥9,500、网上 ¥8,500"
      description="志贺高原滑雪场缆车票价格 2026-27：成人一日票售票处 ¥9,500、网上 ¥8,500，儿童 ¥4,000。一张票可用于全部 18 个滑雪场，雪季初期与春季 ¥7,500。"
      h1={<>志贺高原滑雪场缆车票价格 2026-27：<br />售票处 ¥9,500、网上 ¥8,500</>}
      subtitle="2026-27 雪季在志贺高原滑一天的售票处与网上价格、多日票与雪季初期价格、购票渠道，以及从长野出发的交通。"
      badges={[`${CHECKED} 确认`, "售票处 ¥9,500", "网上 ¥8,500", "18 个滑雪场"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            <strong>志贺高原（Shiga Kogen）一日缆车票成人在售票处为 ¥9,500，网上购票为 ¥8,500</strong>，便宜 ¥1,000。小学生及以下儿童 ¥4,000（网上 ¥3,500），13～18 岁学生 ¥6,500（¥6,000），60 岁以上 ¥8,000（¥7,500）；一张票可乘坐志贺高原全部 18 个滑雪场共 45 条吊椅与缆车。2026-27 雪季为 2026 年 12 月 5 日至 2027 年 5 月 5 日，缆车运行时间 8:30～16:30。
          </p>
          <p className={styles.bodyText}>
            网上缆车票通过 asoview!、WAmazing、官方 LINE 商店（CRAFT）和乐天旅游销售，购买后凭二维码在 SKIOSK 自助机或售票处领取票卡（key ticket）。12 月 5～18 日与 2027 年 4 月 1 日至 5 月 5 日，成人一日票在售票处和网上都是 ¥7,500。2～10 日票不必连续使用。信息来源：志贺高原索道协会，{CHECKED} 确认。
          </p>
        </>
      }
      main={{ href: TICKET_URL, label: "在 Klook 查看志贺高原缆车票 →" }}
      stats={[
        { label: "一日票，成人（售票处）", value: "¥9,500" },
        { label: "一日票，成人（网上）", value: "¥8,500" },
        { label: "一日票，儿童（售票处）", value: "¥4,000" },
        { label: "雪季初期／春季", value: "¥7,500" },
      ]}
      verdict={
        <>
          <strong>总结：</strong>网上购票每天省 ¥1,000，一张票可用于全部 18 个滑雪场。如果停留一周，5 日票（网上 ¥40,500、售票处 ¥45,500）可以分散在不连续的日子使用。
        </>
      }
      sections={[
        {
          label: "票价",
          title: "志贺高原缆车票多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              全区通用票网上购买比售票处每天便宜 ¥1,000。学生指持学生证的 13～18 岁；儿童指 12 岁及以下；60 岁以上需出示证件。每位付费成人可带 1 名学龄前儿童免费乘坐。票卡不收押金，可以保留下来，下次在网上充值使用。4 小时票只在售票处销售。
            </p>
          ),
          table: {
            head: ["票种", "成人", "学生", "儿童", "60 岁以上"],
            rows: [
              ["最便宜：一日票，网上", "¥8,500", "¥6,000", "¥3,500", "¥7,500"],
              ["2 日票，网上", "¥16,500", "¥11,500", "¥6,500", "¥14,500"],
              ["5 日票，网上", "¥40,500", "¥28,000", "¥15,500", "¥35,500"],
              ["一日票，售票处", "¥9,500", "¥6,500", "¥4,000", "¥8,000"],
              ["2 日票，售票处", "¥18,500", "¥12,500", "¥7,500", "¥15,500"],
              ["3 日票，售票处", "¥27,500", "¥18,500", "¥11,000", "¥23,000"],
              ["5 日票，售票处", "¥45,500", "¥30,500", "¥18,000", "¥38,000"],
              ["4 小时票，仅限售票处", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
              ["一日票，雪季初期／春季（售票处或网上）", "¥7,500", "¥5,500", "¥3,000", "¥7,000"],
            ],
            note: (
              <>
                最后确认：{CHECKED}。{" "}
                <a href={OFFICIAL} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>售票处价格</a>{"、"}
                <a href={ONLINE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>网上价格</a>{"、"}
                <a href={PURCHASE} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>网上购票渠道</a>。{" "}
                Klook 以自己的价格销售全区通用票。
              </>
            ),
          },
        },
        {
          label: "雪季",
          title: "志贺高原的滑雪季是什么时候？",
          body: (
            <p className={styles.bodyText}>
              2026-27 雪季为 2026 年 12 月 5 日至 2027 年 5 月 5 日。雪季初期价格适用于 12 月 5～18 日，春季价格适用于 4 月 1 日至 5 月 5 日，两者都只能连续使用。缆车运行时间 8:30～16:30，因天气和滑雪场而异。儿童滑雪日（12 月 20 日、1 月 17 日、2 月 21 日、3 月 21 日、4 月 18 日）儿童一日票免费。{" "}
              <a href={OFFICIAL} target="_blank" rel="noopener" style={linkStyle}>官方缆车票页面</a>。
            </p>
          ),
          ctas: [{ href: TICKET_URL, label: "在 Klook 预订志贺高原缆车票 →" }],
        },
        {
          label: "交通",
          title: "怎么去志贺高原？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              坐北陆新干线到长野，再从东口坐长电急行巴士直达滑雪场。这班巴士冬季每天运行，长野站东口是唯一的上车站。{" "}
              <a href={BUS} target="_blank" rel="noopener" style={linkStyle}>长电巴士时刻表</a>。
            </p>
          ),
          table: {
            head: ["出发地", "路线", "所需时间", "票价（成人）"],
            rows: [
              ["东京", "北陆新干线到长野", "1 小时 19 分钟", "请查 JR 东日本"],
              ["长野站（东口）", "长电急行巴士到志贺高原山の駅（Yamanoeki）", "约 1 小时 18 分钟（9:10 → 10:28）", "¥3,000"],
              ["长野站（东口）", "同一班巴士继续开往奥志贺高原酒店", "约 1 小时 50 分钟", "¥3,000"],
              ["长野站", "长野电铁到汤田中，再换乘路线巴士", "在汤田中换乘", "请查长电"],
            ],
            note: (
              <>
                冬季急行巴士时刻表（2026 年 12 月 5 日至 2027 年 4 月 5 日）：每天 9:10、10:30、11:15、13:10、13:20、14:30、17:05 发车，12 月 19 日起周六加开 8:15。2026 年 12 月 8 日确认。{" "}
                <a href={ACCESS} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>官方交通页面</a>。
              </>
            ),
          },
        },
        {
          label: "住宿",
          title: "去志贺高原住在哪里？",
          stay22: "shigaKogen",
          body: (
            <>
              <p className={styles.bodyText}>
                酒店位于山之内町的雪道旁，分布在一之濑、烧额山（王子酒店）、奥志贺高原和莲池一带。山下的汤田中和涩温泉离雪猴更近，但每天都要坐巴士上山。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={klookFor(shigaKogenHotelsUrl, LOCALE)} {...kBtn} className={styles.verdictBtn}>
                  在 Klook 查看志贺高原酒店 →
                </KlookLink>
                <a href={TRIPCOM} target="_blank" rel="sponsored nofollow noopener" data-partner="tripcom" className={styles.verdictBtn}>
                  在携程比较山之内町酒店 →
                </a>
              </div>
            </>
          ),
        },
      ]}
      sameDay={{
        heading: "同一趟行程：雪猴与野泽温泉",
        intro: "地狱谷的雪猴就在志贺高原下方的同一条路上，野泽温泉则是北边相邻的滑雪场。",
        tours: [
          withKlookLocale(snowMonkeysZenkojiSakeNaganoTour, LOCALE, {
            title: "长野雪猴、善光寺与清酒一日游",
            desc: "从长野站出发的导览团，适合持 JR 周游券坐新干线上来的游客：不用换私铁和巴士就能看雪猴、善光寺并参观清酒酒厂",
          }),
          withKlookLocale(snowMonkeySukiyakiTourTokyo, LOCALE, {
            title: "东京出发雪猴一日游（牛肉寿喜烧午餐）",
            desc: "从新宿出发的 12 小时巴士行程，含公苑门票和牛肉寿喜烧午餐。其中雪屋（kamakura）活动仅在约 1 月下旬到 2 月下旬开放",
          }),
          withKlookLocale(nozawaOnsenLiftTicket, LOCALE, {
            title: "野泽温泉滑雪场一日缆车票",
            desc: "长野县北部野泽温泉滑雪场的一日缆车票",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          安排一周行程请看<Link href="/guides/attractions/japan-ski-trip-itinerary" hrefLang="en" style={linkStyle}>日本滑雪行程（英文）</Link>和{" "}
          <Link href="/guides/attractions/nagano-2-day-itinerary" hrefLang="en" style={linkStyle}>长野两天行程（英文）</Link>。顺路看雪猴请看{" "}
          <Link href="/zh-cn/guides/attractions/jigokudani-snow-monkey-tour" style={linkStyle}>地狱谷野猿公苑一日游</Link>；相邻的滑雪场请看{" "}
          <Link href="/guides/attractions/nozawa-onsen-lift-ticket" hrefLang="en" style={linkStyle}>野泽温泉缆车票价格（英文）</Link>。出发前请看{" "}
          <Link href="/zh-cn/guides/money/japan-ski-travel-insurance" style={linkStyle}>日本滑雪旅游保险</Link>。
        </p>
      }
      faq={[
        {
          q: "2026-27 志贺高原缆车票多少钱？",
          a: `全区通用一日票成人在售票处 ¥9,500、网上 ¥8,500；儿童 ¥4,000（网上 ¥3,500），13～18 岁学生 ¥6,500（¥6,000），60 岁以上 ¥8,000（¥7,500）。${CHECKED} 确认。`,
        },
        {
          q: "志贺高原缆车票网上买更便宜吗？",
          a: "是的，成人每天便宜 ¥1,000（¥8,500，售票处为 ¥9,500），可通过 asoview!、WAmazing、官方 LINE 商店和乐天旅游购买，凭二维码在 SKIOSK 或售票处领取票卡。雪季初期票和春季票在售票处和网上价格相同。",
        },
        {
          q: "一张票能用于整个志贺高原吗？",
          a: "可以。全区通用票可乘坐志贺高原全部 18 个滑雪场共 45 条吊椅与缆车。",
        },
        {
          q: "多日票必须连续使用吗？",
          a: "不必。2～10 日票可在 2026-27 雪季内不连续使用。例外是雪季初期票和春季票，只能连续使用。",
        },
        {
          q: "从长野站怎么去志贺高原？",
          a: "从长野站东口坐长电急行巴士，约 1 小时 18 分钟到志贺高原山の駅，票价 ¥3,000；冬季从 2026 年 12 月 5 日至 2027 年 4 月 5 日每天运行。",
        },
      ]}
      related={[
        { href: "/guides/attractions/nozawa-onsen-lift-ticket", title: "野泽温泉缆车票价格（英文）" },
        { href: "/zh-cn/guides/attractions/jigokudani-snow-monkey-tour", title: "地狱谷野猿公苑一日游" },
        { href: "/zh-cn/guides/attractions/hakuba-iwatake-lift-ticket", title: "白马岩岳缆车票价格" },
        { href: "/guides/attractions/japan-ski-trip-itinerary", title: "日本滑雪行程（英文）" },
      ]}
      banner={{
        title: "畅滑志贺高原全部 18 个滑雪场",
        desc: "全区通用票，出发前提前预订。",
        label: "查看志贺高原缆车票 →",
      }}
    />
  );
}
