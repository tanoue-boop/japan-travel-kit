import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import ProductTicketGuide from "../../../../components/ProductTicketGuide";
import KlookLink from "../../../../components/KlookLink";
import Stay22Map from "../../../../components/Stay22Map";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { klookEsim, sapporoFuranoAreaPass, furanoBieiBluePondDayTour, furanoBieiIlluminationTour, asahiyamaZooWinterDayTour, otaruCanalCruiseSealCarving } from "../../../../lib/klook-links";
import { furanoHotelsUrl } from "../../../../lib/klook-links-hokkaido-winter-2";
import { JRH_PASS_URL } from "../../../../lib/jrhokkaido-pass-facts";

// Simplified Chinese edition of /guides/transport/sapporo-furano-area-pass, as of 2026-12-13 (task
// jtk-20261213-TR01). Same answer, stats, verdict, five sections with five tables, CTAs, same-day cards,
// links, five FAQ, related cards and banner as the English page, in the same order. Every price, fare, date
// and source is the English page's (JR Hokkaido rail-pass page 27 Nov 2026, winter re-read and regular-fare
// page 2 Dec 2026); nothing added and no first-hand claims.
// 15 Dec 2026 (task jtk-20261215-R01): re-synced with the English page (sections, tables, notes, CTAs, FAQ, links).
// Title term: 札幌-富良野区域铁路周游券 — JR Hokkaido's own Simplified Chinese pass page
// (jrhokkaido.co.jp/global/cn/ticket/railpass/index.html, node fetch 13 Dec 2026).
// Klook ad id: the spare list in data/klook-adids.json was empty on 13 Dec 2026, so the page publishes on
// the ?aid=119070 fallback.
const LOCALE = "zh-cn" as const;
const ROUTE = "/zh-cn/guides/transport/sapporo-furano-area-pass";
const CHECKED = dateLabel("2026-12-15", LOCALE);
const JRH_FARE_URL = "https://www.jrhokkaido.co.jp/global/english/ticket/regular/";
const JRH_FURANO_URL = "https://www.jrhokkaido.co.jp/global/english/travel/furanobiei/";
const JRH_MODEL_URL = "https://www.jrhokkaido.co.jp/global/english/travel/model/furano.html";
const JRH_COUNTERS_PDF = "https://www.jrhokkaido.co.jp/global/pdf/e-railpass-station.pdf";
const BUS_ASAHIKAWA_URL = "https://www.chuo-bus.co.jp/highway/?t=170&ope=list&o=1";
const BUS_FURANO_URL = "https://www.chuo-bus.co.jp/highway/?t=173&ope=list&o=1";

const PASS_URL = klookFor(sapporoFuranoAreaPass.url, LOCALE);
const TOUR_URL = klookFor(furanoBieiIlluminationTour.url, LOCALE);
const HOTELS_URL = klookFor(furanoHotelsUrl, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const ext = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noopener" style={{ color: "var(--text-muted)" }}>{label}</a>
);

export default function ZhCnSapporoFuranoAreaPassPage({ updated }: { updated: PageUpdated }) {
  return (
    <ProductTicketGuide
      locale={LOCALE}
      route={ROUTE}
      category={{ name: "Transport", href: "/guides/transport" }}
      crumb="札幌-富良野区域铁路周游券"
      title="札幌-富良野区域铁路周游券价格 ¥11,000：4 天，冬季是否划算？"
      description="JR 札幌-富良野区域铁路周游券价格：提前购买 4 天 ¥11,000（车站购买 ¥12,000），全年发售。经由旭川的札幌–富良野往返 ¥13,520。"
      h1={<>JR 札幌-富良野区域铁路周游券 2026 价格：<br />4 天 ¥11,000，冬季是否划算？</>}
      subtitle="在新千岁机场、札幌、小樽、旭川、美瑛、富良野之间乘坐 JR 北海道 4 天的周游券：价格、是否划算、兑换地点，以及不能乘坐的交通工具。"
      badges={[`${CHECKED} 确认`, "¥11,000，4 天", "外国护照持有人"]}
      updated={updated}
      answer={
        <>
          <p className={styles.bodyText}>
            札幌-富良野区域铁路周游券<strong>入境前购买为成人 ¥11,000</strong>（向日本以外的旅行社购买兑换券，或在 JR-EAST Train Reservation 网上购票），<strong>在 JR 北海道车站购买为 ¥12,000</strong>；6～11 岁儿童分别为 ¥5,500 和 ¥6,000。可<strong>连续使用 4 天</strong>，全年发售。以上是 JR 北海道官方价格（{CHECKED} 确认），其他网站上看到的 ¥10,000 等较低价格并不是现行价格。
          </p>
          <p className={styles.bodyText}>
            经由旭川的札幌–富良野往返按普通票价计算为 ¥13,520，因此只要安排一次富良野和美瑛一日游，购买周游券就更划算；再加上机场列车往返（单程 ¥1,230），可节省 <strong>¥4,980</strong>。兑换或购买只能在新千岁机场站、札幌站或旭川站办理，需出示护照。周游券只能乘坐 JR 列车，不能乘坐 JR 北海道巴士、札幌地铁和路面电车。
          </p>
        </>
      }
      main={{ href: PASS_URL, label: "在 Klook 查看札幌-富良野区域铁路周游券 →" }}
      stats={[
        { label: "成人，提前购买／车站购买", value: "¥11,000／¥12,000" },
        { label: "儿童（6～11 岁）", value: "¥5,500／¥6,000" },
        { label: "有效期", value: "连续 4 天" },
        { label: "划算条件", value: "札幌–富良野往返一趟（¥13,520）" },
      ]}
      verdict={
        <>
          <strong>重点：</strong>只要 4 天内有一趟富良野或美瑛往返就划算，因为这一趟的票价就比周游券贵。如果行程还要去函馆或北海道东部，请改看北海道铁路周游券；如果计划前往登别和小樽，可选择札幌-登别区域铁路周游券。
        </>
      }
      sections={[
        {
          label: "价格",
          title: "2026 年札幌-富良野区域铁路周游券多少钱？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>入境前购买成人 ¥11,000，车站购买 ¥12,000。</strong>较低的价格适用于向日本以外的旅行社（例如 Klook）购买兑换券，或在 JR-EAST Train Reservation 网上购票。冬季价格不变：JR 北海道全年发售这张周游券。
            </p>
          ),
          table: {
            head: ["购买方式", "成人", "儿童（6～11 岁）", "天数"],
            rows: [
              ["结论：入境前购买只需 ¥11,000", "¥11,000", "¥5,500", "连续 4 天"],
              ["入境前（日本以外的旅行社或 JR-EAST Train Reservation）", "¥11,000", "¥5,500", "连续 4 天"],
              ["新千岁机场站、札幌站或旭川站", "¥12,000", "¥6,000", "连续 4 天"],
            ],
            note: (
              <>
                最近确认：2026-12-15。{ext(JRH_PASS_URL, "JR 北海道铁路周游券")}。JR 北海道说明，在海外购买的兑换券价格可能随汇率变动。Klook 自行制定周游券的销售价格，请选择使用日期查看价格。
              </>
            ),
          },
        },
        {
          label: "是否划算",
          title: "去富良野和美瑛一日游，札幌-富良野区域铁路周游券划算吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>划算——坐 JR 去一天富良野和美瑛，票价就已超过周游券。</strong>冬季的路线是札幌 → 旭川 → 美瑛 → 富良野（经富良野线），JR 北海道给出的往返价格为 ¥13,520。只去旭川一天（旭山动物园）为 ¥10,880，比周游券便宜 ¥120，所以还需要再坐一趟机场列车才能回本。其他路线和巴士的比较请看<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野的火车与巴士（英文）</Link>。
            </p>
          ),
          table: {
            head: ["4 天内的行程（成人）", "普通票价", "使用周游券（提前购买 ¥11,000）"],
            rows: [
              ["结论：富良野和美瑛往返一趟即可划算", "¥13,520", "节省 ¥2,520"],
              ["富良野和美瑛往返 + 新千岁机场 ⇔ 札幌往返", "¥15,980", "节省 ¥4,980"],
              ["仅札幌 ⇔ 旭川往返（特急丁香号（Lilac）／神威号（Kamui））", "¥10,880", "多花 ¥120"],
              ["札幌 ⇔ 旭川往返 + 机场往返", "¥13,340", "节省 ¥2,340"],
              ["JR 北海道官方 4 天夏季行程：机场、富良野和美瑛、旭川、小樽", "¥29,270", "节省 ¥18,270"],
              ["使用的票价：机场 ⇔ 札幌 ¥1,230；札幌 ⇔ 小樽 ¥800；旭川 ⇔ 美瑛 ¥680；旭川 ⇔ 富良野 ¥1,380（单程）", "—", "全部包含"],
            ],
            note: (
              <>
                最近确认：2026-12-15。{ext(JRH_FURANO_URL, "JR 北海道，富良野和美瑛（经由旭川往返 ¥13,520）")}；{ext(JRH_FARE_URL, "JR 北海道，主要区间票价表")}；{ext(JRH_MODEL_URL, "JR 北海道，推荐 4 天路线（¥29,270）")}。机场票价为自由席票价；夏季行程使用富良野薰衣草特急（Furano Lavender Express）和指定席。
              </>
            ),
          },
          afterTable: (
            <>
              <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
                <KlookLink href={PASS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.verdictBtn}>
                  在 Klook 预订札幌-富良野区域铁路周游券 →
                </KlookLink>
                <KlookLink href={TOUR_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  或参加札幌出发的富良野和美瑛一日游 →
                </KlookLink>
              </div>
              <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
                住在沿线就不用一大早出发：住富良野方便去滑雪场和森林精灵露台（Ningle Terrace），住旭川方便去动物园和坐富良野线前往美瑛。
              </p>
              <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
                <KlookLink href={HOTELS_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  在 Klook 查看富良野酒店 →
                </KlookLink>
                <KlookLink href={ESIM_URL} target="_blank" rel="sponsored nofollow noopener" className={styles.pickCta}>
                  方便查询列车时刻和预订座位的日本 eSIM →
                </KlookLink>
              </div>
              <Stay22Map address="Asahikawa Station, Asahikawa, Japan" label="旭川站" locale={LOCALE} />
            </>
          ),
        },
        {
          label: "兑换",
          title: "札幌-富良野区域铁路周游券在哪里兑换？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>只能在新千岁机场站、札幌站或旭川站兑换。</strong>请带上每位旅客的护照（不接受护照复印件或在留卡），以及兑换券或 JR-EAST Train Reservation 的预订号码。机场和札幌站的护照读取售票机在窗口营业时间以外也能使用，但不受理纸质兑换券。
            </p>
          ),
          table: {
            head: ["地点", "营业时间", "可办理"],
            rows: [
              ["结论：只能在新千岁机场站、札幌站或旭川站", "—", "其他车站都不能兑换或购买这张周游券"],
              ["新千岁机场站 JR 服务中心（JR Information Desk）", "8:30–19:00", "凭兑换券换领、JR-EAST Train Reservation 领取、购买"],
              ["新千岁机场站 护照读取售票机（1 台，位于 JR 服务中心旁）", "7:00–22:00", "购买、JR-EAST Train Reservation 领取、2026 年 10 月 20 日起签发的日本旅行（Nippon Travel Agency）电子票"],
              ["札幌站 JR 服务中心（JR Information Desk）", "8:30–19:00", "凭兑换券换领、JR-EAST Train Reservation 领取、购买"],
              ["札幌站 护照读取售票机（西通道 2 台、东通道 1 台）", "5:30–23:50（JR-EAST 领取至 23:30）", "与机场的售票机相同"],
              ["旭川站 售票窗口", "9:30–17:30", "凭兑换券换领、购买"],
            ],
            note: (
              <>
                最近确认：2026-12-15。{ext(JRH_COUNTERS_PDF, "JR 北海道，周游券兑换／购买地点（PDF）")}；{ext(JRH_PASS_URL, "JR 北海道，购买方式")}。兑换券自签发起 3 个月内有效（电子兑换券为 90 天），券上姓名必须与护照完全一致。售票机不受理纸质兑换券和 JTRweb 电子票。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 预订兑换券 →" }],
        },
        {
          label: "适用范围",
          title: "能坐巴士、地铁和富良野薰衣草特急吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>富良野薰衣草特急运行时可以坐；巴士、地铁和路面电车不行。</strong>周游券只能乘坐 JR 列车。直达的薰衣草特急在 JR 北海道票价表上只在夏季运行，所以 12 月到 3 月要坐特急丁香号或神威号 到旭川，再换乘富良野线普通列车。
            </p>
          ),
          table: {
            head: ["交通工具", "周游券能否乘坐？"],
            rows: [
              ["结论：仅限范围内的 JR 列车", "特急、快速和普通列车；普通车厢指定席与自由席"],
              ["富良野薰衣草特急（Furano Lavender Express），札幌 ⇔ 富良野直达", "可以，运行时——仅限夏季"],
              ["特急丁香号／神威号，札幌 ⇔ 旭川（冬季路线）", "可以；全车均为指定席，请在上车前领取指定席车票"],
              ["富良野线普通列车，旭川 ⇔ 美瑛 ⇔ 富良野", "可以"],
              ["机场快速列车（Rapid Airport），新千岁机场 ⇔ 札幌 ⇔ 小樽", "可以"],
              ["JR 北海道巴士", "不可以（只有北海道铁路周游券可以乘坐部分 JR 北海道巴士）"],
              ["札幌地铁和路面电车", "不可以"],
              ["当地巴士，例如旭川站 ⇔ 旭山动物园", "不可以——需另付车费"],
              ["绿色车厢（Green Car）", "不可以——需另付特急费和绿色车厢费"],
              ["TOMAMU 站和 ROYCE' Town 站", "不在范围内——需补付差额"],
            ],
            note: (
              <>
                最近确认：2026-12-15。{ext(JRH_PASS_URL, "JR 北海道铁路周游券")}；{ext(JRH_FARE_URL, "JR 北海道票价表（薰衣草特急“仅限夏季”）")}；{ext(JRH_MODEL_URL, "JR 北海道推荐路线（不含当地巴士）")}。
              </>
            ),
          },
        },
        {
          label: "其他选择",
          title: "高速巴士比札幌-富良野区域铁路周游券便宜吗？",
          body: (
            <p className={styles.bodyText} style={{ marginBottom: "1.25rem" }}>
              <strong>只去一天富良野的话，巴士便宜；富良野加旭川的话，周游券便宜。</strong>中央巴士往返富良野为 ¥5,100，但加上往返旭川的巴士（往返 ¥4,700）和机场列车往返（¥2,460），合计 ¥12,260，比 ¥11,000 的周游券贵，而周游券还包含美瑛和小樽。两条巴士线路都不能用周游券乘坐。
            </p>
          ),
          table: {
            head: ["选择（成人）", "价格", "从札幌出发所需时间", "备注"],
            rows: [
              ["结论：坐 JR 两天以上选周游券；只去一天富良野选巴士", "周游券 ¥11,000 对比巴士往返 ¥5,100", "—", "周游券还包含机场列车"],
              ["札幌-富良野区域铁路周游券，4 天", "提前购买 ¥11,000／车站购买 ¥12,000", "JR 经由旭川，到富良野约 2 小时 45 分钟", "仅限 JR 列车"],
              ["中央巴士高速富良野号，札幌 ⇔ 富良野", "单程 ¥2,700／往返 ¥5,100", "3 小时（冬季时刻表，每天 6 班）", "下车时付款或使用 IC 卡；周游券不适用"],
              ["中央巴士高速旭川号，札幌 ⇔ 旭川", "单程 ¥2,500／往返 ¥4,700", "冬季约 2 小时 25 分钟（夏季 2 小时 05 分钟）", "周游券不适用"],
              ["JR 普通车票（途经旭川），札幌 ⇔ 富良野", "单程 ¥6,760／往返 ¥13,520", "约 2 小时 45 分钟", "—"],
              ["北海道铁路周游券，5 天", "提前购买 ¥22,000", "—", "JR 北海道全线及部分 JR 北海道巴士"],
            ],
            note: (
              <>
                最近确认：2026-12-15。{ext(BUS_FURANO_URL, "中央巴士，高速富良野号")}；{ext(BUS_ASAHIKAWA_URL, "中央巴士，高速旭川号")}；{ext(JRH_FURANO_URL, "JR 北海道，富良野和美瑛")}；{ext(JRH_PASS_URL, "JR 北海道铁路周游券")}。JR 北海道的英文票价页面和周游券页面上，这条线路没有 S-Kippu 优惠票。
              </>
            ),
          },
          ctas: [{ href: PASS_URL, label: "在 Klook 查看札幌-富良野区域铁路周游券 →" }],
        },
      ]}
      sameDay={{
        heading: "同一张周游券沿线可预订的行程",
        intro: "从札幌出发、前往周游券沿线富良野和美瑛、旭川、小樽的导游带领的行程。",
        tours: [
          withKlookLocale(furanoBieiBluePondDayTour, LOCALE, {
            title: "札幌出发富良野、美瑛青池、四季彩之丘一日游",
            desc: "包含白金青池和四季彩之丘花田的一日游，行程内含乘坐拖拉机和亲手制作薰衣草枕头的体验",
          }),
          withKlookLocale(asahiyamaZooWinterDayTour, LOCALE, {
            title: "札幌出发旭山动物园冬季一日游",
            desc: "冬季从札幌前往旭川的动物园和美瑛山丘的一日游，预订时可选择四季彩之丘的雪地摩托体验",
          }),
          withKlookLocale(otaruCanalCruiseSealCarving, LOCALE, {
            title: "小樽运河游船 + 印章雕刻体验",
            desc: "40 分钟运河游船搭配印章雕刻体验，可作为小樽下午行程中的室内活动",
          }),
        ],
      }}
      links={
        <p className={styles.bodyText}>
          <Link href="/guides/attractions/furano-biei-tour" hrefLang="en" style={linkStyle}>富良野和美瑛行程攻略（英文）</Link>比较了用这张周游券坐火车与参加巴士一日游；<Link href="/guides/transport/sapporo-to-furano" hrefLang="en" style={linkStyle}>札幌到富良野交通（英文）</Link>比较火车与周游券不能乘坐的 ¥2,700 高速巴士。<Link href="/guides/attractions/sapporo-3-day-itinerary" hrefLang="en" style={linkStyle}>札幌 3 天行程（英文）</Link>和<Link href="/zh-cn/guides/attractions/hokkaido-7-day-itinerary" style={linkStyle}>北海道 7 天行程</Link>说明 4 天周游券适合安排在哪几天；<Link href="/zh-cn/guides/attractions/asahiyama-zoo-day-trip-from-sapporo" style={linkStyle}>旭山动物园一日游</Link>和<Link href="/zh-cn/guides/attractions/otaru-day-trip-from-sapporo" style={linkStyle}>小樽一日游</Link>也在周游券范围内，<Link href="/zh-cn/guides/transport/new-chitose-airport-to-sapporo" style={linkStyle}>新千岁机场到札幌交通</Link>的机场列车（37 分钟，¥1,230）也一样。如果要去比旭川更远的地方，请看<Link href="/zh-cn/guides/transport/hokkaido-rail-pass" style={linkStyle}>北海道铁路周游券攻略</Link>。在富良野，<Link href="/zh-cn/guides/attractions/furano-lift-ticket" style={linkStyle}>富良野滑雪场</Link>2026 年 12 月 5 日至 2027 年 3 月 22 日的成人一日券为 ¥9,000。
        </p>
      }
      faq={[
        {
          q: "2026 年札幌-富良野区域铁路周游券多少钱？",
          a: `入境前购买为成人 ¥11,000、6～11 岁儿童 ¥5,500；在新千岁机场站、札幌站或旭川站购买为 ¥12,000 和 ¥6,000。可连续使用 4 天，全年发售。JR 北海道，${CHECKED} 确认。`,
        },
        {
          q: "去富良野和美瑛一日游，札幌-富良野区域铁路周游券划算吗？",
          a: "划算。JR 北海道列出经由旭川（途经美瑛）的札幌–富良野往返普通票价为 ¥13,520，比 ¥11,000 的周游券贵；加上机场列车往返可节省 ¥4,980。如果只坐高速巴士去一天富良野（往返 ¥5,100），巴士更便宜。",
        },
        {
          q: "札幌-富良野区域铁路周游券在哪里兑换？",
          a: "只能在新千岁机场站或札幌站（JR 服务中心 8:30–19:00，护照读取售票机 7:00–22:00 和 5:30–23:50），或旭川站（9:30–17:30）兑换。需要出示每位旅客的护照。",
        },
        {
          q: "札幌-富良野区域铁路周游券能坐巴士、地铁和薰衣草特急吗？",
          a: "富良野薰衣草特急运行时（仅限夏季）可以乘坐，范围内的 JR 列车也可以；但不能乘坐 JR 北海道巴士、当地巴士、札幌地铁和路面电车。冬季请坐特急丁香号或神威号 到旭川，再换乘富良野线普通列车。",
        },
        {
          q: "札幌-富良野区域铁路周游券可以预订座位吗？",
          a: "可以，包含普通车厢指定席。JR 北海道的特急全车均为指定席，请在上车前取得座位券；绿色车厢需另付费用。",
        },
      ]}
      related={[
        { href: "/guides/transport/sapporo-noboribetsu-area-pass", title: "JR 札幌-登别区域铁路周游券 2026：4 天 ¥10,000（英文）" },
        { href: "/zh-cn/guides/transport/hokkaido-rail-pass", title: "JR 北海道铁路周游券 2026：价格与是否划算" },
        { href: "/guides/attractions/furano-biei-tour", title: "富良野和美瑛行程（英文）" },
        { href: "/guides/transport/sapporo-to-furano", title: "札幌到富良野：巴士、JR 与冬季行程（2026-27）（英文）" },
      ]}
      banner={{
        title: "坐火车去富良野和美瑛",
        desc: "提前购买价格更低，再到机场或札幌站出示护照领取周游券。",
        label: "查看札幌-富良野区域铁路周游券 →",
      }}
    />
  );
}
