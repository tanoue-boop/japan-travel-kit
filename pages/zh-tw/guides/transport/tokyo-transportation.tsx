import Link from "next/link";
import TokyoTransportationIntl, {
  CHECKED,
  SOURCES,
  Src,
  linkStyle,
  strongLink,
  type TokyoTransportationCopy,
} from "../../../../components/TokyoTransportationIntl";
import { TRAIL_BASE } from "../../../../components/IntlChrome";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { dateLabel } from "../../../../lib/i18n";

/*
 * Traditional Chinese edition of /guides/transport/tokyo-transportation (task jtk-20261215-TR02).
 * Same sections, tables, FAQ and Klook buttons as the English page, in the same order; every fare,
 * date and source is the English page's. Nothing added, no first-hand claims. Layout:
 * components/TokyoTransportationIntl.tsx.
 * Title term: 東京交通攻略 (Taiwan / Hong Kong results), with 地鐵 and 交通卡 after it.
 * Line names: 東京Metro (GO TOKYO zh-tw) with 東京地下鐵 at first mention, as the Traditional
 * tokyo-subway-ticket page writes it; 都營地下鐵; the pass is 東京地鐵券 as on that page.
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const LOCALE = "zh-tw" as const;
const ROUTE = "/zh-tw/guides/transport/tokyo-transportation";
const LAST = dateLabel(CHECKED.last, LOCALE);
const BUS = dateLabel(CHECKED.bus, LOCALE);
const JR = dateLabel(CHECKED.jr, LOCALE);

const copy: TokyoTransportationCopy = {
  locale: LOCALE,
  route: ROUTE,
  title: "東京交通攻略 2026：地鐵、JR、交通卡與東京地鐵券，每天交通費比較",
  h1: "東京交通攻略：地鐵、JR、交通卡（Suica）與東京地鐵券，每天花費比較",
  desc:
    "東京交通攻略：用 Suica 交通卡每天搭 4 次約 ¥620～¥840。地鐵 ¥178 起、JR ¥155 起，72 小時東京地鐵券每天 ¥667，計程車 ¥500 起。",
  trail: [...TRAIL_BASE["zh-tw"], { label: "東京交通攻略" }],
  eyebrow: (u) => `${u}更新`,
  heroSubtitle:
    "地鐵、JR、交通卡還是一日券：在東京不同類型的行程日該用哪一種，依單次車資與一天觀光的總花費比較。",
  badges: (u) => [`${u}更新`, "2026 年票價", "單次、每天、整趟行程"],
  quick: {
    label: "快速解答",
    answer: (
      <>
        用 Suica 或 PASMO 交通卡搭地鐵和 JR 在東京移動，以每天搭 4 次計算約 <strong>¥620～¥840</strong>：JR 單次{" "}
        <strong>¥155</strong> 起，東京Metro <strong>¥178</strong> 起。只有在以地鐵為主的日子，周遊券才比交通卡便宜：72 小時東京地鐵券（
        <strong>¥2,000</strong>）每天 ¥667，但不能搭 JR；都營巴士均一票價 <strong>¥210</strong>，計程車 <strong>¥500</strong> 起。
      </>
    ),
    stats: [
      ["付款方式", "Suica / PASMO"],
      ["最低票價（IC）", "JR ¥155、東京Metro ¥178"],
      ["每天搭 4 次", "約 ¥620～¥840"],
    ],
    cta: "在 Klook 查看 Suica 交通卡 →",
  },
  perDay: {
    label: "預算",
    h2: "東京交通費每天要多少？",
    intro: (
      <>
        用交通卡每天搭 4 次的一般行程約 ¥620～¥840，這樣的 3 天約 ¥1,860～¥2,520。以下金額是下一張表的單次票價相乘而來；只有以東京Metro
        和都營為主的日子，周遊券才比較便宜。
      </>
    ),
    table: {
      headers: ["您的行程", "每次付費（IC）", "較便宜的選擇"],
      rows: [
        ["推薦：一般觀光行程，每天搭 4 次", "約 ¥620～¥840", "每次付費；如果 4 次都是地鐵，選 72 小時東京地鐵券（每天 ¥667）"],
        ["移動較少的行程：每天 2 次", "約 ¥310～¥420", "每次付費"],
        ["移動較多的行程：每天 6 次", "約 ¥930～¥1,250", "如果都是東京Metro 或都營，選東京地鐵券"],
        ["每天 4 次，共 3 天", "約 ¥1,860～¥2,520", "如果都是東京Metro 或都營，選 72 小時東京地鐵券（¥2,000）"],
        ["以 JR（山手線）為主", "單次 ¥155～¥209", "Suica 或 PASMO；東京地鐵券不能搭 JR"],
      ],
    },
    note: (
      <>
        最近核實日期：{LAST}。東京地鐵券價格依據 <Src href={SOURCES.metroPasses}>tokyometro.jp</Src>。機場往返請看{" "}
        <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={strongLink}>
          成田機場到東京怎麼去最快、最便宜（Skyliner 41 分鐘 ¥2,580、京成本線 ¥1,060）
        </Link>
        ，比較從成田、羽田到東京的電車、巴士與計程車；
        <Link href="/guides/transport/tokyo-airport-limousine-bus" hrefLang="en" style={strongLink}>
          東京機場利木津巴士（英文）
        </Link>
        列出所有巴士票價與時刻；新幹線與 JR Pass 的全國票價在
        <Link href="/guides/transport" hrefLang="en" style={strongLink}>
          日本交通指南（英文）
        </Link>
        ；整趟旅程的費用請看
        <Link href="/guides/money/tokyo-trip-cost" hrefLang="en" style={strongLink}>
          東京旅遊費用（英文）
        </Link>
        。
      </>
    ),
  },
  fares: {
    label: "票價",
    h2: "東京搭一次電車要多少錢？",
    intro: (
      <>
        東京市中心大多數路段用交通卡 ¥155～¥209。票價依距離計算；自 2026 年 3 月 14 日起，山手線環內的 JR 路線也改用與 JR
        東日本其他幹線相同的票價表。
      </>
    ),
    table: {
      headers: ["營運公司", "距離", "成人 IC 票價", "成人車票"],
      rows: [
        ["市中心大多數路段（兩種路網皆同）", "約 10 公里以內", "¥155～¥209", "¥160～¥210"],
        ["JR 東日本（山手線、中央線、總武線）", "1～3 公里", "¥155", "¥160"],
        ["JR 東日本", "4～6 公里", "¥199", "¥200"],
        ["JR 東日本", "7～10 公里", "¥209", "¥210"],
        ["東京Metro", "1～6 公里", "¥178", "¥180"],
        ["東京Metro", "7～11 公里", "¥209", "¥210"],
        ["東京Metro", "12～19 公里", "¥252", "¥260"],
      ],
    },
    note: (
      <>
        最近核實日期：{LAST}（JR 東日本為 {JR}）。JR 東日本票價依據其<Src href={SOURCES.jrFares}>票價調整公告</Src>（2026 年 3 月
        14 日起實施）；東京Metro 票價依據 <Src href={SOURCES.metroFares}>tokyometro.jp</Src>。都營地下鐵另有自己的票價。
      </>
    ),
  },
  modes: {
    label: "交通方式",
    h2: "在東京移動最便宜的方式是什麼？",
    intro: (
      <>
        用一張交通卡搭地鐵和 JR 山手線：兩者加起來可以到達第一次來東京會去的所有地區，單次 ¥155～¥252。相鄰地區之間步行即可，不需車資，巴士
        ¥210，計程車 ¥500 起，只有在末班車之後或多人同行時才划算。
      </>
    ),
    table: {
      headers: ["交通方式", "適合情況", "成人票價"],
      rows: [
        ["推薦：地鐵＋JR 山手線", "幾乎所有觀光行程", "IC 卡單次 ¥155～¥252；搭 4 次約 ¥620～¥840"],
        ["JR 東日本電車（山手線、中央線、總武線）", "新宿、澀谷、原宿、東京、上野、秋葉原、池袋之間移動", "IC ¥155（1～3 公里）、¥199（4～6 公里）、¥209（7～10 公里）"],
        ["東京Metro／都營地下鐵", "淺草、銀座、六本木、表參道等山手線以外的地區", "東京Metro IC ¥178（1～6 公里）、¥209（7～11 公里）、¥252（12～19 公里）"],
        ["都營巴士", "電車路線到不了的短距離，想坐著移動時", "23 區內均一票價 ¥210（IC 或現金）"],
        ["計程車", "末班車之後、行李多、3～4 人共乘", "起跳 1.0 公里 ¥500，之後每 232 公尺 ¥100；22:00～05:00 加成 20%"],
        ["步行", "相鄰地區之間，例如澀谷到原宿（1.2 公里）", "免費"],
      ],
    },
    note: (
      <>
        最近核實日期：{LAST}。東京Metro 票價依據 <Src href={SOURCES.metroFares}>tokyometro.jp</Src>；都營巴士票價依據{" "}
        <Src href={SOURCES.toeiBusFares}>kotsu.metro.tokyo.jp</Src>（{BUS}核實）；計程車票價（23 區上限票價）依據
        <Src href={SOURCES.taxiFares}>東京計程車協會</Src>；JR 東日本票價依據其<Src href={SOURCES.jrFares}>票價調整公告</Src>（{JR}核實）。
      </>
    ),
    airport: (
      <>
        往返機場的交通需另外考量，票價也不同：
        <Link href="/zh-tw/guides/transport/tokyo-airport-transfer" style={strongLink}>
          成田機場到東京交通攻略
        </Link>
        比較成田、羽田到市區的電車、巴士與計程車；從成田該搭哪一班列車，請看
        <Link href="/zh-tw/guides/transport/skyliner-vs-nex" style={strongLink}>
          Skyliner 與成田特快 N&apos;EX 比較
        </Link>
        。
      </>
    ),
  },
  lines: {
    label: "路網概覽",
    h2: "在東京會搭到哪些路線？",
    intro: <>三個路網：JR 東日本、東京Metro 和都營地下鐵。一張交通卡三者都能用，所以路網不同只會影響票價。</>,
    cards: [
      ["JR 路線（Japan Railways）", "JR 東日本營運山手線和東京其他幾條主要路線。每次搭乘付費；IC 卡在所有 JR 路線都能用，東京沒有只限 JR 的一日券。"],
      ["東京Metro（東京地下鐵，9 條路線）", "涵蓋東京市中心的主要地鐵路網，共 9 條以顏色區分的路線。可到澀谷、新宿、秋葉原、銀座、六本木等大部分主要景點，可使用 IC 卡。"],
      ["都營地下鐵（4 條路線）", "由東京都政府營運，共淺草線、三田線、新宿線、大江戶線 4 條。不屬於東京Metro 路網，兩者之間轉乘須分開計費。"],
    ],
    after: (
      <>
        其實這些不必全部記住：IC 卡在所有營運公司都能用，Google 地圖會自動規劃路線。刷卡通過驗票閘門、照著地圖走、出站時再刷卡即可。在地下也需要行動數據才能看地圖：東京Metro
        和都營的所有路線在隧道內都有手機訊號，可用的方案請看
        <Link href="/guides/esim/japan-esim-tokyo" hrefLang="en" style={linkStyle}>
          東京 eSIM 指南（英文）
        </Link>
        ；台灣門號國際漫遊、日本 eSIM 與 Wi-Fi 分享器的 7 天費用比較，請看
        <Link href="/zh-tw/guides/esim/best-esim-japan" style={linkStyle}>
          日本 eSIM 推薦
        </Link>
        。
      </>
    ),
  },
  yamanote: {
    label: "必搭路線",
    h2: "為什麼山手線是最實用的路線？",
    paras: [
      <>山手線是環繞東京市中心的綠色 JR 環狀線，是對旅客最實用的一條路線，環狀路線串聯了幾乎所有主要景點。</>,
      <>
        山手線的主要車站有：<strong>新宿</strong>（購物、夜生活）、<strong>澀谷</strong>（十字路口、時尚）、<strong>原宿</strong>
        （竹下通、明治神宮）、<strong>惠比壽與大崎</strong>（較安靜的用餐區）、<strong>品川</strong>（新幹線轉乘）、
        <strong>東京</strong>（東京車站、皇居）、<strong>上野</strong>（博物館、動物園、鄰近淺草寺）、<strong>秋葉原</strong>
        （電器、動漫）和<strong>池袋</strong>（購物、太陽城）。
      </>,
      <>
        因為是環狀線，往哪個方向都能到，選到目的地站數較少的方向即可。白天每 2～4 分鐘一班，深夜每 5～10 分鐘一班。末班車大約在午夜前後；之後只能搭計程車或叫車服務。
      </>,
    ],
  },
  metro: {
    label: "地鐵",
    h2: "東京Metro 和都營地下鐵有什麼不同？",
    paras: [
      <>
        東京Metro 營運 9 條路線，涵蓋東京市中心與東部，包括銀座線（亞洲最早的地鐵）、日比谷線和千代田線。都營地下鐵另有 4
        條路線，其中大江戶線以環狀連接六本木、新宿和淺草。
      </>,
      <>
        對旅客來說實際的差別是：東京Metro 和都營是不同的公司，票價表也不同，較便宜的東京Metro 24 小時券不能搭都營路線。IC
        卡在兩者都會自動計算票價。
      </>,
    ],
  },
  bus: {
    label: "巴士",
    h2: "在東京什麼時候適合搭巴士？",
    para: (
      <>
        電車路線到不了的地方，或想沿途欣賞街景時：都營巴士在 23 區內任何地方成人均一票價 <strong>¥210</strong>，可用 IC
        卡或現金。從前門上車、上車時付款、從後門下車；司機只收硬幣和 ¥1,000 紙鈔，所以用 IC 卡較方便。巴士會遇到東京的道路壅塞，大部分觀光行程搭電車較快。
      </>
    ),
    note: (
      <>
        最近核實日期：{BUS}。票價依據東京都交通局的<Src href={SOURCES.toeiBusFares}>一般票價頁面</Src>；上下車與付款方式依據
        <Src href={SOURCES.toeiBusHowto}>都營巴士搭乘方式</Src>頁面。
      </>
    ),
  },
  taxi: {
    label: "計程車",
    h2: "東京計程車多少錢？什麼時候值得搭？",
    para: (
      <>
        東京計程車<strong>起跳 1.0 公里 ¥500</strong>，之後每 232 公尺加 ¥100，時速低於 10 公里時每 1 分 25 秒加
        ¥100；22:00 至 05:00 加成 20%。以上為 23 區、武藏野市和三鷹市的上限票價。末班車之後、行李很多，或 3～4
        人共乘一段短程、比 3～4 人各買電車票划算時，搭計程車比較合理。
      </>
    ),
    note: (
      <>
        最近核實日期：{LAST}。票價依據<Src href={SOURCES.taxiFares}>東京計程車協會票價表</Src>。
      </>
    ),
  },
  ic: {
    label: "交通卡",
    h2: "在東京移動一定要有交通卡嗎？",
    para: (
      <>
        不一定，但不必在每個車站計算票價：<strong>Suica</strong> 和 <strong>PASMO</strong> 在東京可互相通用，JR、地鐵和都營巴士都能用，而且
        IC 票價較便宜（JR 最短距離 ¥155，車票 ¥160）。該買哪一張、押金與退款、手機能否綁定，請看
        <Link href="/zh-tw/guides/transport/ic-cards-japan" style={linkStyle}>
          日本交通卡 Suica vs PASMO 攻略
        </Link>
        。感應式 Visa 或 Mastercard 也能通過東京Metro 和都營的驗票閘門，但不能通過 JR 東日本的閘門；各類場所是否能用感應付款，請看
        <Link href="/guides/money/contactless-payment-japan" hrefLang="en" style={linkStyle}>
          日本可以用感應式信用卡嗎（英文）
        </Link>
        。
      </>
    ),
    cta: "在 Klook 預先購買 Suica 交通卡 →",
  },
  routes: {
    label: "主要路段",
    h2: "東京主要路段要多久、多少錢？",
    intro: (
      <>以下每段用 IC 卡都不到 ¥260：山手線的 JR 短程 ¥155～¥199，搭銀座線橫越市區的淺草到澀谷 ¥252。</>
    ),
    table: {
      headers: ["出發", "抵達", "路線", "所需時間", "票價（IC）"],
      rows: [
        ["澀谷", "原宿", "JR 山手線", "2 分鐘", "¥155"],
        ["新宿", "澀谷", "JR 山手線", "5 分鐘", "¥199"],
        ["東京", "上野", "JR 山手線", "8 分鐘", "¥199"],
        ["淺草", "澀谷", "東京Metro 銀座線", "約 30 分鐘", "¥252"],
      ],
    },
    note: (
      <>
        各路段距離區間的成人 IC 票價；紙本車票貴 ¥1～¥8。時間為一般所需時間。最近核實日期：{LAST}；票價依據上方 JR 東日本與東京Metro
        的資料。
      </>
    ),
  },
  stay: {
    heading: "住在哪裡移動最方便",
    intro:
      "東京很大，飯店的位置決定您一天要花多少時間在電車上。基本原則是住在山手線車站附近，或離山手線一兩站的地方：環狀線上的車站不必轉乘就能到市內各地。最符合這個條件的是以下三個地區。",
    areas: [
      ["新宿", "山手線車站，也是中央線、小田急線、京王線的起點，東京西部大部分地方一趟車就到。"],
      ["東京車站／丸之內", "山手線車站，也是東海道新幹線和東北新幹線的起點；如果要從市區出發一日遊，這裡最方便。"],
      ["上野／淺草", "上野是山手線車站，銀座線從上野通到淺草，淺草寺和秋葉原都在幾站之內。"],
    ],
  },
  pass: {
    label: "一日券",
    h2: "在東京買一日券划算嗎？",
    para: (
      <>
        除非當天以地鐵為主，否則大多不划算。通常較划算的是<strong>72 小時東京地鐵券 ¥2,000</strong>（每天
        ¥667）：東京Metro 和都營地下鐵無限搭乘，但<strong>不能搭 JR</strong>，包括山手線。24 小時（¥1,000）和 48 小時（¥1,500）的周遊券每天要搭更多次才比較便宜；可搭
        23 區內 JR 的東京環遊乘車券（Tokyo Free Kippu，¥1,720）很少比 IC 卡便宜。每種周遊券要搭幾次才划算、在哪裡購票、QR
        碼車票怎麼用，請看
        <Link href="/zh-tw/guides/attractions/tokyo-subway-ticket" style={linkStyle}>
          東京地鐵券攻略
        </Link>
        。如果要去海邊一日遊，
        <Link href="/guides/attractions/enoshima-kamakura-pass" hrefLang="en" style={linkStyle}>
          江之島鎌倉周遊券（英文）
        </Link>
        （新宿出發 ¥1,640）是確實划算的一日券：包含小田急來回與往鎌倉、江之島的江之電無限搭乘。3 天內要去河口湖、日光或輕井澤兩趟以上，則看 ¥16,000 的
        <Link href="/zh-tw/guides/transport/tokyo-wide-pass" style={linkStyle}>
          JR東京廣域周遊券
        </Link>
        ；它不能搭東京Metro 和都營地下鐵，市區移動仍要用 IC 卡。
      </>
    ),
    note: (
      <>
        最近核實日期：{LAST}。成人價格。東京地鐵券依據 <Src href={SOURCES.metroPasses}>tokyometro.jp</Src>；東京環遊乘車券依據 JR
        東日本的<Src href={SOURCES.jrPasses}>2026 年價格表</Src>（{JR}核實）。
      </>
    ),
    cta: "在 Klook 購買東京地鐵券 →",
  },
  tips: {
    label: "實用提醒",
    h2: "如何避開尖峰時段與其他常見搭車錯誤？",
    items: [
      ["避開尖峰時段", "東京的電車在早上尖峰（07:30～09:00）和傍晚尖峰（17:30～19:30）非常擁擠。如果行程有彈性，09:30 以後再出飯店會舒服很多。"],
      ["女性專用車廂", "東京大多數路線在尖峰時段（通常是平日 07:30～09:30）會把一到兩節車廂設為女性專用，月台地面上有清楚標示。這段時間男性請搭其他車廂。"],
      ["保持安靜", "東京的電車很安靜。在車上講電話被視為不禮貌，需要通話請先下車到月台。在靠近車門的銀灰色博愛座附近，手機應設為靜音。"],
      ["用 Google 地圖規劃路線", "面對複雜的東京電車路網，Google 地圖是最可靠的導航工具。可顯示即時路線、轉乘、票價，甚至告訴您搭哪一節車廂最靠近出口。Apple 地圖和 Hyperdia 也很好用。"],
    ],
  },
  faq: {
    heading: "東京交通常見問題",
    items: [
      {
        q: "東京每天交通費要多少？",
        a: "用 IC 卡搭 4 次電車的一般行程約 ¥620～¥840，搭 6 次的忙碌行程約 ¥930～¥1,250。如果 3 天以上主要搭地鐵，72 小時東京地鐵券（¥2,000）每天約 ¥667，但不能搭 JR。",
      },
      {
        q: "在東京移動最便宜的方式是什麼？",
        a: "用 Suica 或 PASMO 交通卡搭地鐵和 JR 山手線，相鄰地區之間步行。IC 票價較便宜（JR 最短距離 ¥155，車票 ¥160），同一張卡可搭 JR 東日本、東京Metro、都營地下鐵和都營巴士；巴士均一票價 ¥210，計程車（¥500 起）只有在末班車之後或 3～4 人同行時才划算。",
      },
      {
        q: "東京搭一次電車要多少錢？",
        a: "市中心大多數路段用 IC 卡 ¥155～¥209。JR 東日本自 2026 年 3 月 14 日起 1～3 公里 ¥155、4～6 公里 ¥199、7～10 公里 ¥209（紙本車票 ¥160／¥200／¥210），東京Metro 1～6 公里 ¥178、7～11 公里 ¥209。票價依據 jreast.co.jp 與 tokyometro.jp。",
      },
      {
        q: "東京計程車多少錢？",
        a: "起跳 1.0 公里 ¥500，之後每 232 公尺 ¥100，時速低於 10 公里時每 1 分 25 秒加 ¥100。22:00 至 05:00 加成 20%。以上為東京計程車協會票價表中 23 區、武藏野市和三鷹市的上限票價。",
      },
      {
        q: "東京地鐵券划算嗎？",
        a: `如果大部分搭的是地鐵，通常 72 小時券比較划算：72 小時 ¥2,000，而東京Metro 用 IC 卡大多是單次 ¥178～¥209。不能搭 JR，所以常搭山手線的行程用 Suica 比較便宜。價格依據 tokyometro.jp，${LAST}核實；搭幾次才划算請看東京地鐵券攻略。`,
      },
    ],
  },
  related: [
    { href: "/zh-tw/guides/transport/jr-pass-guide", title: "JR Pass 價格 2026：10 月 1 日起新價格（7 日券 ¥53,000）" },
    { href: "/zh-tw/guides/transport/tokyo-wide-pass", title: "JR東京廣域周遊券 2026：價格、劃位、3天回本行程" },
    { href: "/guides/attractions/where-to-stay-in-tokyo", title: "東京住宿區域推薦（2026）：依路線與機場比較（英文）" },
    { href: "/guides/attractions/tokyo-5-day-itinerary", title: "東京 5 天行程（2026）：每日安排（英文）" },
    { href: "/guides/transport/tokyo-airport-limousine-bus", title: "東京機場利木津巴士：成田、羽田票價 2026（英文）" },
    { href: "/zh-tw/guides/attractions/tokyo-subway-ticket", title: "東京地鐵券 2026：24/48/72小時價格 ¥1,000起" },
    { href: "/zh-tw/guides/attractions/tokyo-skytree-tickets", title: "東京晴空塔門票（2026）：票價、350 公尺與 450 公尺觀景台怎麼選" },
    { href: "/guides/attractions/hakone-day-trip-from-tokyo", title: "東京出發箱根一日遊（2026）：時間表、費用與行程（英文）" },
    { href: "/zh-tw/guides/transport/ic-cards-japan", title: "日本交通卡 2026：西瓜卡 Suica、PASMO、ICOCA、TOICA 差別與推薦" },
    { href: "/zh-tw/guides/transport/tokyo-airport-transfer", title: "東京機場交通2026：成田機場到東京、羽田機場到東京車資與時間" },
    { href: "/zh-tw/guides/money/japan-travel-budget", title: "日本自由行預算一天多少？2026 日本旅遊費用・交通費整理" },
  ],
  banner: {
    title: "預先購買 Suica 交通卡",
    desc: "不必在東京車站排隊。出發前準備好 Suica，抵達後就能直接刷卡通過驗票閘門。",
    cta: "在 Klook 查看 Suica →",
  },
};

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function ZhTwTokyoTransportationPage({ updated }: { updated: PageUpdated }) {
  return <TokyoTransportationIntl copy={copy} updated={updated} />;
}
