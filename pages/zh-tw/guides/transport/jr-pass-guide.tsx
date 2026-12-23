import JrPassGuideIntl, { type JrPassCopy, type JrPassHelpers } from "../../../../components/JrPassGuideIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * 繁體中文 edition of /guides/transport/jr-pass-guide (task jtk-20261220-TR03). Layout and every
 * figure: components/JrPassGuideIntl.tsx. This file holds the Traditional Chinese words only —
 * the English page's sections in order, no fact or first-hand claim added.
 *
 * Title: "JR Pass 全國版 划算嗎" (Taiwan / Hong Kong), with 購買, 兌換 and 劃位 in the body.
 */

const make = (h: JrPassHelpers): JrPassCopy => {
  const { yen, F, L, dates } = h;
  return {
    title: "JR Pass 全國版 划算嗎？2026 年 10 月新價格與購買兌換",
    h1: (
      <>
        JR Pass 全國版 划算嗎？2026 年 10 月 1 日新價格 <br />
        （7 天 ¥53,000）
      </>
    ),
    desc: "JR Pass 全國版 划算嗎？2026 年 10 月 1 日起 7 天 ¥53,000（原 ¥50,000）、14 天 ¥84,000、21 天 ¥105,000。綠色車廂、兒童價、購買與兌換方式一次看。",
    crumb: "JR Pass 全國版",
    eyebrow: (u) => `${u} 更新`,
    heroSubtitle:
      "2026 年 10 月 1 日調價後的 JAPAN RAIL PASS 全部價格：7 天、14 天、21 天，普通車廂與綠色車廂，成人與兒童，以及哪裡還能用舊價格購買。",
    badges: ["新舊價格對照", "成人與兒童", "是否划算的路線"],
    lead: (
      <>
        <strong>
          JR Pass 已於 2026 年 10 月 1 日調漲：向 JR 指定旅行社購買，7 天、14 天、21 天的普通車廂分別為 ¥53,000、¥84,000、¥105,000（兒童
          ¥27,000、¥42,000、¥53,000），綠色車廂為 ¥74,000、¥116,000、¥147,000（兒童 ¥37,000、¥58,000、¥74,000）。
        </strong>{" "}
        比原本的 ¥50,000、¥80,000、¥100,000（綠色車廂 ¥70,000、¥110,000、¥140,000）貴 ¥3,000 至 ¥7,000；而 JR 集團官網目前仍以舊價格「限期」販售所有
        周遊券，尚未公布結束日期。東京 → 京都 → 大阪 → 廣島 → 東京一圈，以 smartEX 的光號與櫻花號票價計算是 {yen(h.LOOP_HIROSHIMA)}，所以不論用哪個價格買，7
        天周遊券都不划算。價格取自 japanrailpass.net、JR 集團 2026 年 4 月 9 日新聞稿與 smart-ex.jp，{dates.today} 查核。
      </>
    ),
    leadCtas: ["只去關西？JR 關西地區鐵路周遊券 →", "在 Klook 看 JR Pass →", "周遊券不划算？東京 → 京都車票 →"],
    klookNote: "透過 Klook 連結購買，我們會獲得佣金，您不需多付費用。Klook 的價格會依日期與幣別變動，因此本頁不列出。",
    leadLinks: (
      <>
        {L("/guides/transport", "日本交通指南", { red: true })}把地區周遊券、地鐵、巴士與機場列車和 JR Pass 放在一起比較；想逐班列車看上面的計算，請參考
        {L("/guides/transport/kyoto-to-tokyo-shinkansen", "京都到東京新幹線", { red: true })}與
        {L("/guides/transport/tokyo-to-osaka-shinkansen", "東京到大阪新幹線", { red: true })}攻略。
      </>
    ),
    lastChecked: (d) => `最後查核：${d}。官方資料來源：`,
    sourceSep: "；",
    sourceEnd: "。",
    sourceLabels: {
      price: "JAPAN RAIL PASS 價格（JR 集團）",
      release: "JR 集團新聞稿，2026 年 4 月 9 日（PDF）",
      jnto: "JNTO：2026 年調價",
      eastPass: "JR EAST PASS",
      hokurikuArch: "北陸拱型鐵路周遊券",
      tokyoWide: "JR 東京廣域周遊券",
      kansaiWide: "關西廣域鐵路周遊券",
      kansaiArea: "WEST QR 關西地區鐵路周遊券",
      online: "線上購票",
      overseas: "海外旅行社購票",
      exchange: "領取與兌換地點",
      smartex: "smartEX 指定席票價表（JR 東海，PDF）",
      hokurikuOneway: "HOKURIKU One-way Ticket（JR 西日本）",
      special: "japanrailpass.net 希望號、瑞穗號車票",
    },
    answerLabel: "結論",

    price: {
      label: "價格",
      h2: "2026 年 JR Pass 全國版多少錢？",
      p1: (
        <>
          <strong>成人普通車廂 7 天 ¥53,000、14 天 ¥84,000、21 天 ¥105,000，這是向日本境外 JR 指定旅行社購買兌換券的價格。</strong>{" "}
          綠色車廂為 ¥74,000、¥116,000、¥147,000，6 至 11 歲兒童約半價。這是 2026 年 10 月 1 日調價後的價格，所有通路都收這個價格，因為價格由 JR 訂定，
          任何販售通路都不能打折。兩大售票平台的差別在於點數回饋與退款規定，比較請見{" "}
          {L("/guides/attractions/klook-vs-kkday-japan", "日本旅遊 Klook 與 KKday 比較", { red: true })}。
        </>
      ),
      p2: (
        <>
          還有第二個、更便宜的價格，JR 集團就公布在同一頁：在官網購買仍是普通車廂 <strong>¥50,000 / ¥80,000 / ¥100,000</strong>、綠色車廂 ¥70,000 /
          ¥110,000 / ¥140,000，也就是調價前的價格。兩張表都在 {dates.today} 查核。
        </>
      ),
      head: ["周遊券", "成人，旅行社（10 月 1 日起）", "兒童，旅行社", "成人，官網", "兒童，官網"],
      answer: "JR Pass 價格：7 天普通車廂成人向旅行社購買 ¥53,000（兒童 ¥27,000），在 JR 集團官網購買 ¥50,000。",
      rows: ["普通車廂，7 天", "普通車廂，14 天", "普通車廂，21 天", "綠色車廂，7 天", "綠色車廂，14 天", "綠色車廂，21 天"],
      note: "依 JR 集團定義，「兒童」為使用時 6 至 11 歲（付款日或開票日為 11 歲也適用）。旅行社價格以兌換券開立當天的銀行賣出匯率換算成當地貨幣收費；官網價格以日圓付款。",
    },
    trainPass: {
      h3: "日本的鐵路周遊券多少錢？",
      p: (
        <>
          <strong>全國版 JR Pass 7 天 ¥53,000（官網 ¥50,000）；地區 JR 周遊券 ¥2,700 至 ¥50,000</strong>，從 1 天的關西地區鐵路周遊券到 10 天的 JR
          EAST PASS 都有。地區周遊券在 2026 年 10 月 1 日沒有調價，因此和全國版的價差比以前更大。每張周遊券都有各自的攻略頁，附適用範圍地圖與是否划算的計算。
        </>
      ),
      head: ["周遊券（成人，普通車廂）", "價格", "天數", "適用地區"],
      answer: "日本全國：7 天 ¥53,000。單一地區：JR 東日本、北陸拱型、東京廣域與關西的周遊券都在 ¥35,000 以內。",
      rows: [
        { pass: "JAPAN RAIL PASS（全國版），普通車廂", price: "¥53,000（旅行社）/ ¥50,000（官網）", days: "7 天", where: "所有 JR 路線與大部分新幹線" },
        { pass: "JR EAST PASS", price: "¥35,000 / ¥50,000", days: "5 / 10 天", where: "東北、新潟、長野、關東" },
        { pass: "北陸拱型鐵路周遊券", price: "¥35,000", days: "7 天", where: "東京 → 金澤 → 京都、大阪" },
        { pass: "JR 東京廣域周遊券", price: "¥16,000", days: "3 天", where: "關東一日遊（日光、輕井澤、河口湖）" },
        { pass: "關西廣域鐵路周遊券", price: "¥12,000", days: "5 天", where: "關西加上新大阪–岡山新幹線" },
        { pass: "WEST QR 關西地區鐵路周遊券", price: "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700", days: "1 / 2 / 3 / 4 天", where: "京都、大阪、奈良、神戶、HARUKA" },
      ],
      note: "五種地區周遊券的 6 至 11 歲兒童皆為半價；JR Pass 的兒童價見上表。關西地區鐵路周遊券 1 天、2 天、4 天的價格是 JR 西日本公布、自 2025 年 12 月 19 日起適用的價格。",
      ctas: ["只去關西？JR 關西地區鐵路周遊券 →", "東京一日遊？JR 東京廣域周遊券 →", "在 Klook 看 JAPAN RAIL PASS →"],
      ctaNote: "Klook 依日期與幣別自訂全國版的價格，請把日圓總額和上表比較。透過 Klook 連結購買，我們會獲得佣金，您不需多付費用。",
      sameDayHeading: "搭配 JR Pass 一起準備",
      sameDayCards: [
        {
          kind: "飯店",
          label: "東京車站、丸之內周邊飯店",
          why: "東海道與東北新幹線都從東京車站發車，周遊券那一週的第一晚與最後一晚住這裡最方便。",
          ctaLabel: "在 Klook 查看飯店價格 →",
        },
        {
          kind: "地區周遊券",
          label: "JR 關西地區鐵路周遊券（WEST QR）",
          why: "如果這一週大多在京都、大阪、奈良，這張 JR 西日本周遊券可搭 HARUKA 與當地路線，價格只要全國版的一小部分。",
          ctaLabel: "在 Klook 看關西地區鐵路周遊券 →",
          guideLabel: "JR 關西地區鐵路周遊券攻略",
        },
        {
          kind: "eSIM",
          label: "Klook 日本 eSIM",
          why: "劃位、時刻表與 JR 誤點通知都在網路上；從機場開始就有行動數據，周遊券才用得順。",
          ctaLabel: "看 Klook eSIM →",
        },
      ],
    },
    wentUp: {
      h2: "JR Pass 漲價了嗎？",
      p: (
        <>
          <strong>
            是的。2026 年 10 月 1 日（以購買地當地時間為準）上漲 ¥3,000 至 ¥7,000，各種周遊券約漲 5% 至 6%：7 天普通車廂從 ¥50,000 漲到 ¥53,000。
          </strong>{" "}
          JR 集團於 2026 年 4 月 9 日公布，是 2023 年 10 月以來首次調價；同一份新聞稿也寫明，自家線上購票服務的價格「在限定期間內維持不變」。下表是完整的調價內容：
          各周遊券到 2026 年 9 月 30 日為止的價格、旅行社現在的價格，以及官網目前仍收取的價格。
        </>
      ),
      head: ["周遊券", "天數", "至 2026 年 9 月 30 日", "2026 年 10 月 1 日起（旅行社）", "官網目前價格"],
      answer: "7 天普通車廂在旅行社從 ¥50,000 漲到 ¥53,000；官網仍是 ¥50,000。",
      car: ["普通車廂", "綠色車廂"],
      days: ["7 天", "14 天", "21 天"],
      cell: (a, c) => `${a}（兒童 ${c}）`,
      note: (
        <>
          先列成人價，括號內為兒童（6 至 11 歲）價。最後兩欄是 JR 集團在 japanrailpass.net 公布的兩張價格表，{dates.price} 查核：一張是海外銷售處開立兌換券的價格，
          一張是線上購票的價格。「至 2026 年 9 月 30 日」一欄取自 JR 集團 2026 年 4 月 9 日新聞稿的「現行價格」欄，因為官方價格頁只會顯示當下的價格。新聞稿表示，
          線上價格維持不變的期間何時結束，會「一經決定立即公布」；截至 {dates.today} 尚未公布。價格頁唯一的附註是「價格可能變動」，屆時「以線上購票或兌換券開立當時標示的價格為準」。
        </>
      ),
      beforeH3: "2026 年 10 月 1 日前買的 JR Pass 怎麼辦？",
      beforeP: (
        <>
          <strong>維持您當初付的價格。</strong>JR 集團的價格頁寫明，價格變動時「以線上購票或兌換券開立當時標示的價格為準」，所以不會被要求補差價。但期限照樣計算：
          兌換券必須在開立日起三個月內兌換成周遊券，所以 2026 年 9 月 30 日開立的兌換券須在 2026 年 12 月 29 日前兌換，而且最早只能在開始使用日的一個月前兌換（JR 集團，
          {dates.today}）。
        </>
      ),
      oldH3: "現在還能用舊價格買 JR Pass 嗎？",
      oldP: (
        <>
          <strong>在 JR 集團官網可以，以 {dates.price} 的狀況為準。</strong>上表的線上價格欄就是調價前的價格，JR 集團沒有公布截止日期；2026 年 4 月 9 日的新聞稿寫明線上價格
          「在限定期間內維持不變」，結束時間決定後會公布。請把它當成限定期間的價格看待。適用的價格是您付款當天顯示的價格，官方頁面寫得很清楚，所以這不是可以先保留、
          之後再回來買的價格。向海外旅行社購買則已經沒有舊價格：這個通路在 10 月 1 日（以購買地當地時間為準）就已調價。
        </>
      ),
    },
    whereToBuy: {
      label: "購買通路",
      h2: "JR Pass 在哪裡購買最便宜？",
      p: (
        <>
          <strong>
            在 JR 集團官網 japanrailpass.net 購買最便宜，7 天普通車廂 ¥50,000：比海外的 JR 指定旅行社便宜 ¥3,000，21 天綠色車廂最多便宜 ¥7,000。
          </strong>{" "}
          Klook 等售票平台自訂價格，日本國內的車站只列為領取與兌換地點。兩個價格都是 JR 集團訂的，並列在同一頁。售票平台提供的是它自己的結帳流程：您熟悉的幣別與付款方式、
          出狀況時的客服，以及在 Klook 可把地區周遊券和新幹線座位一起結帳。對某些旅客這有價值，對另一些則完全沒有。如果對您沒有價值，就直接在官網購買。
        </>
      ),
      head: ["購買通路", "7 天普通車廂，成人", "購買方式"],
      answer: "最便宜：官網 ¥50,000。海外旅行社收 ¥53,000；日本的車站只列為領取與兌換地點。",
      rows: [
        {
          channel: "官網（japanrailpass.net → JAPAN RAIL PASS Reservation）",
          price: "¥50,000（10 月前的價格，未公布結束日期）",
          how: "以本人名義的信用卡用日圓付款，可替自己與最多 6 名同行者購買。抵達日本前可先線上劃位新幹線座位；周遊券在 JR 服務處或可讀取護照的售票機領取。",
        },
        {
          channel: "海外的 JR 指定銷售處或旅行社（JTB、日本旅行（Nippon Travel Agency）、KINTETSU INTERNATIONAL、東武 Top Tours、JAL、JALPAK）",
          price: "兌換券 ¥53,000",
          how: "以兌換券開立當天的銀行賣出匯率換算成當地貨幣收費。須在開立日起三個月內、開始使用日一個月前起，在日本兌換成周遊券。",
        },
        {
          channel: "線上售票平台（例如 Klook）",
          price: "平台自訂價格，依日期與幣別而定",
          how: "您付費買的是整體服務：熟悉的幣別、平台客服，以及可一併購買地區周遊券與新幹線座位；請先把日圓總額和官網的 ¥50,000 比較。",
        },
        {
          channel: "日本國內的 JR 車站",
          price: "未列為購買地點",
          how: "JR 集團只把車站列為領取與兌換地點。請在出發前購買。",
        },
      ],
      three: (
        <>
          價格表沒告訴您的三件事。官網的舊價格沒有公布截止日期，而且只適用於付款當天，所以無法先保留。周遊券持有者搭希望號所需的車票只在日本販售，從乘車一個月前開賣，
          每班列車的座位數有限。另外，如果行程都在同一個地區，通常地區周遊券比較便宜：京都、大阪、奈良用{" "}
          {L("/guides/attractions/kansai-area-pass", "JR 關西地區鐵路周遊券")}，河口湖、日光、輕井澤等關東一日遊用{" "}
          {L("/guides/transport/tokyo-wide-pass", "JR 東京廣域周遊券")}（¥16,000，連續 3 天），不搭東海道新幹線的東京 → 金澤 → 京都、大阪環線用{" "}
          {L("/guides/transport/hokuriku-arch-pass", "JR 北陸拱型鐵路周遊券")}（¥35,000，7 天），東北、新潟、長野則用{" "}
          {L("/guides/transport/jr-east-pass", "JR 東日本鐵路周遊券")}（連續 5 天 ¥35,000，10 天 ¥50,000）。
        </>
      ),
      ctas: ["在 Klook 查 JR Pass 價格 →", "或關西廣域鐵路周遊券 →", "JR 東京廣域周遊券 →", "北陸拱型鐵路周遊券 →"],
      ctaNote: "以上連結前往 Klook，購買後我們會獲得佣金，您不需多付費用。Klook 的價格依日期變動，所以本頁不列 Klook 價格，上面的數字全是 JR 集團的價格。",
    },
    worth: {
      label: "划算嗎？",
      h2: "漲價後 JR Pass 全國版還划算嗎？",
      p: (
        <>
          <strong>
            一般的第一次日本行並不划算：東京 → 京都 → 大阪 → 廣島 → 東京的單程票價合計 {yen(h.LOOP_HIROSHIMA)}，比 7 天周遊券 ¥53,000 便宜{" "}
            {yen(h.PASS_7 - h.LOOP_HIROSHIMA)}。
          </strong>{" "}
          一週內要有比這更多的長程移動才划算：東京 → 金澤 → 京都 → 廣島 → 東京環線（{yen(h.BIG_LOOP)}）超過官網價 ¥50,000 但不到 ¥53,000；從東京往返廣島與金澤各一趟（
          {yen(h.TWO_RETURNS)}）則兩個價格都超過。
        </>
      ),
      head: ["一週內的路線", "單程票價合計", "對比 ¥53,000（旅行社）", "對比 ¥50,000（官網）", "結論"],
      answer: `東京、京都、大阪、廣島單向走一圈：買單程車票（${yen(h.LOOP_HIROSHIMA)}）。7 天周遊券只有一週內有兩趟以上長程來回時才划算。`,
      trips: [
        "東京 → 京都 → 大阪 → 東京（黃金路線）",
        "東京 → 京都 → 大阪 → 廣島 → 東京",
        "東京 → 金澤 → 京都 → 東京",
        "東京 → 金澤 → 京都 → 廣島 → 東京",
        "一週內東京 ⇄ 廣島、東京 ⇄ 金澤各來回一趟",
      ],
      more: (n) => `比周遊券貴 ${n}`,
      less: (n) => `比周遊券便宜 ${n}`,
      onlineMore: (n) => `貴 ${n}`,
      onlineLess: (n) => `便宜 ${n}`,
      verdictBuy: "買周遊券",
      verdictOnlineOnly: (p, d) => `只有官網價 ${p} 時周遊券划算，差 ${d}`,
      verdictSingle: "買單程車票",
      faresNote: (
        <>
          成人 1 名、單程、平常期、普通車廂指定席。東京–京都 {yen(F.kyoto)}、東京–新大阪 {yen(F.osaka)}、東京–廣島 {yen(F.hiroshima)}、京都–廣島{" "}
          {yen(F.kyotoHiroshima)}、新大阪–廣島 {yen(F.osakaHiroshima)} 是只搭光號、回聲號或櫻花號的 smartEX 票價（票價表標示「2025 年 4 月 1 日現在」，{dates.today}{" "}
          查核）；smartEX 在旺季加 ¥200、最旺季加 ¥400，像東京–廣島這種從東海道線跨到山陽線的行程則加倍。金澤 → 京都 {yen(F.kanazawaKyoto)} 是 JR 西日本給訪日旅客的
          HOKURIKU One-way Ticket（北陸新幹線與經敦賀的雷鳥號），{dates.today} 查核；這兩種列車也都能用{" "}
          {L("/guides/transport/hokuriku-arch-pass", "北陸拱型鐵路周遊券")}搭乘。東京–金澤 {yen(F.kanazawa)} 是 JR 西日本的光輝號 e 票價，{dates.kanazawa} 為{" "}
          {L("/guides/transport/tokyo-to-kanazawa", "東京到金澤攻略")}查核；京都 → 大阪 {yen(F.kyotoOsaka)} 是 JR 西日本票價表的 JR 普通票價，{dates.kyotoOsaka}{" "}
          查核。{L("/guides/transport/tokyo-to-hiroshima-shinkansen", "東京到廣島新幹線攻略")}有這段的希望號票價。若是十天行程，
          {L("/guides/attractions/japan-10-day-itinerary", "日本 10 天行程")}把這些移動都算進去：東京、京都、大阪加上廣島與宮島一日遊，JR 票價合計 ¥40,630，金澤版本則是
          ¥23,380，兩者都不到 7 天周遊券的 ¥53,000。
        </>
      ),
      itineraries: (
        <>
          這張表只回答價格問題。這些移動在實際行程中如何逐日安排，請看{L("/guides/attractions/japan-10-day-itinerary", "日本 10 天行程")}、
          {L("/guides/attractions/japan-14-day-itinerary", "14 天行程")}與{L("/guides/attractions/japan-3-week-itinerary", "3 週行程")}，每份行程都寫明該路線買周遊券是否划算；
          只搭一次東京–大阪的話，{L("/guides/transport/tokyo-to-osaka-shinkansen", "東京到大阪新幹線攻略")}有所有票價與列車。14 天周遊券的門檻是 ¥84,000，21 天是 ¥105,000。
        </>
      ),
      regional: (
        <>
          如果算出來不划算，答案通常是地區周遊券，每張都有各自的是否划算攻略：京都、大阪、奈良用{" "}
          {L("/guides/attractions/kansai-area-pass", "JR 關西地區鐵路周遊券", { red: true })}，關東一日遊用{" "}
          {L("/guides/transport/tokyo-wide-pass", "JR 東京廣域周遊券", { red: true })}，東北、新潟、長野用{" "}
          {L("/guides/transport/jr-east-pass", "JR 東日本鐵路周遊券", { red: true })}。想用自己的行程試算，請用下方的{" "}
          {L("/guides/transport/jr-pass-guide#jr-pass-calculator", "JR Pass 計算機", { red: true })}。
        </>
      ),
      cta: "路線超過 ¥53,000？在 Klook 看 JR Pass →",
    },
    what: {
      label: "概要",
      h2: "JR Pass 是什麼？",
      paras: [
        "JR Pass（Japan Rail Pass）是以短期滯在身分入境日本的外國旅客才能購買的固定價格鐵路周遊券，可不限次數搭乘日本國有鐵路體系的 JR 集團所營運的列車、巴士與部分渡輪。",
        <>
          周遊券可搭乘大部分新幹線、所有 JR 普通與急行列車、JR 巴士路線，甚至廣島的宮島渡輪。實用的原則只有一個：<strong>出發前就買好</strong>。JR 集團列出兩種購買方式：
          自家官網與海外的 JR 指定旅行社；日本國內的車站只列為憑蓋有「短期滯在（Temporary Visitor）」章的護照領取或兌換周遊券的地點。
        </>,
        "JR Pass 於 1981 年推出，用來吸引外國旅客。至今仍是訪日旅客最熱門的旅遊商品之一，但經過 2023 年的調價與 2026 年 10 月 1 日的小幅調漲，能不能省錢完全取決於您的行程。",
      ],
    },
    calc: {
      label: "計算機",
      h2: "您的路線買 JR Pass 划算嗎？",
      p: (
        <>
          勾選實際會搭的 JR 長程區間、選擇周遊券天數，計算機會立刻把指定席單程車票合計與周遊券價格比較，不需註冊。來回都會搭的區間請標示為來回；地鐵、私鐵與市區巴士不要算進去：
          周遊券從不適用於這些交通工具，所以不能算進是否划算。最常讓旅客搞錯的私鐵是從大阪難波往奈良與伊勢的近鐵：不論是不是特急都不能用 JR Pass 搭乘，
          {L("/guides/transport/kintetsu-rail-pass#jr-pass", "近鐵電車周遊券")}攻略有和 JR 路線的比較。
        </>
      ),
      link: <>計算機在英文頁面上：{h.LE("/guides/transport/jr-pass-guide#jr-pass-calculator", "打開 JR Pass 計算機", { red: true })}</>,
    },
    nozomi: {
      label: "希望號",
      h2: "JR Pass 可以搭希望號嗎？",
      p: (
        <>
          <strong>
            必須另購希望號、瑞穗號專用車票：東京–京都或東京–新大阪 ¥4,960，東京–廣島 ¥6,500，每搭一次都要買。
          </strong>{" "}
          周遊券本身可搭在同一條路線上稍慢一點的光號、回聲號與櫻花號，所以大部分持有者直接搭這些列車。如果這一週都在京都以西，JR 西日本的 7 天{" "}
          {L("/guides/transport/sanyo-sanin-area-pass", "山陽＆山陰地區鐵路周遊券", { red: true })}（¥23,000）可搭新大阪–博多間的希望號與瑞穗號，不必另購車票。
        </>
      ),
      head: ["區間（單程）", "希望號、瑞穗號車票"],
      answer: "持周遊券搭希望號往返東京 ⇄ 京都要多付 ¥9,920；搭光號則不用多付。",
      sections: ["東京 – 京都", "東京 – 新大阪", "東京 – 廣島", "新大阪 – 博多（瑞穗號、希望號）", "東京 – 名古屋"],
      note: "綠色車廂、指定席與自由席價格相同。只賣給周遊券持有者，在日本的 JR 售票機與售票櫃檯從乘車日一個月前開賣；每班列車的座位數有限，所以列車還有空位時也可能售罄。乘車前退票手續費 ¥340（指定席或綠色車廂）或 ¥220（自由席），遺失車票不退款。",
    },
    verdict: {
      label: "結論",
      h2: "什麼時候該買、什麼時候不用買",
      buyLabel: "符合以下情況就買 JR Pass",
      buy: [
        "一週內要跑好幾段長程（例如東京–廣島–金澤）",
        "要搭火車到北海道、東北或九州等較遠的地區",
        "會經常走回頭路（搭新幹線來回的一日遊）",
        "希望隨時跳上周遊券可搭的列車，不必每次買票",
      ],
      skipLabel: "符合以下情況就不用買",
      skip: [
        "只待在東京，或只在關西（京都、大阪、奈良）",
        "只走一次經典黃金路線（東京–京都–大阪來回）",
        "整趟旅程只有一兩次城市間移動",
        "最長的一段搭飛機比較好（東京–札幌、東京–福岡）",
      ],
      ctas: [
        "符合購買條件？在 Klook 看 JR Pass →",
        "去東京以北？JR 東日本鐵路周遊券 →",
        "東京–金澤–大阪？北陸拱型鐵路周遊券 →",
        "只去關西？JR 關西地區鐵路周遊券 →",
        "隨時劃位用的日本 eSIM →",
      ],
      ctaNote: "透過 Klook 連結購買，我們會獲得佣金，您不需多付費用。Klook 價格依日期與幣別變動，所以本頁列出的價格都是 JR 各公司的價格。",
    },
    cheaper: {
      label: "不買周遊券的話",
      h2: "有什麼比 JR Pass 更便宜？",
      p: (
        <>
          <strong>一兩趟長程就買新幹線單程車票，行程集中在單一地區就買地區周遊券</strong>：東京周邊用{" "}
          {L("/guides/transport/tokyo-wide-pass", "JR 東京廣域周遊券", { red: true })}（¥16,000，3 天），京都與大阪用{" "}
          {L("/guides/attractions/kansai-area-pass", "JR 關西地區鐵路周遊券", { red: true })}，東京 → 金澤 → 大阪用北陸拱型鐵路周遊券（¥35,000，7 天），我們的{" "}
          {L("/guides/transport/hokuriku-arch-pass", "北陸拱型鐵路周遊券與 JR Pass 比較", { red: true })}算出它比官網的 JR Pass 便宜 ¥15,000；不去東京、在關西 ⇄ 金澤之間的一週則用{" "}
          {L("/guides/transport/kansai-hokuriku-area-pass", "關西&北陸地區鐵路周遊券", { red: true })}（¥19,000，7 天）。如果您的路線買周遊券不划算，有三種選擇，通常混搭最好：
        </>
      ),
      alternatives: [
        {
          name: "新幹線單程車票",
          bestFor: "包括黃金路線在內的一兩趟城市間移動",
          desc: `在車站售票機、售票櫃檯或 smartEX、eki-net 購買。東京–京都光號來回在 smartEX 是 ${yen(F.kyoto * 2)}（單程 ${yen(F.kyoto)}，指定席，平常期），差不多只有旅行社 7 天周遊券 ¥53,000 的一半；而且沒有周遊券時，一般車票就能搭希望號。`,
        },
        {
          name: "地區 JR 周遊券",
          bestFor: "集中在單一地區的行程",
          desc: "較便宜、限定地區的周遊券常常比全國版划算：關西廣域鐵路周遊券（京都、大阪、姬路、岡山）、JR 九州鐵路周遊券，以及北陸拱型鐵路周遊券（東京–金澤–大阪）。行程只在一個地區時，先查這些周遊券的價格。",
        },
        {
          name: "國內線航班",
          bestFor: "非常遠的距離",
          desc: "東京–札幌或東京–福岡，搭廉價航空（樂桃、捷星、ANA／JAL 優惠票）通常比火車便宜又快。越早購票，票價越低，也要把往返機場的時間算進去。",
        },
      ],
      single: (
        <>
          如果算出來買單程票比較好，{L("/guides/transport/shinkansen-guide", "新幹線車票購買方式", { red: true })}一步步比較 smartEX、車站與 Klook；
          {L("/guides/transport/how-to-book-shinkansen-tickets-online", "新幹線車票線上購票", { red: true })}整理了四個 JR 網站與兩個代理平台；不用 JR Pass、想在 JR 官網購票，請照著
          {L("/guides/transport/smartex-guide", "smartEX 教學", { red: true })}操作。想深入了解怎麼搭新幹線，請看{L("/guides/transport/shinkansen-guide", "新幹線攻略", { red: true })}和
          {L("/guides/transport/tokyo-to-kyoto", "東京到京都交通比較", { red: true })}；回程則看{L("/guides/transport/kyoto-to-tokyo-shinkansen", "京都到東京新幹線", { red: true })}
          攻略，裡面列出從京都出發時周遊券可搭哪些列車，以及希望號車票的價格。
        </>
      ),
      jrEast: (
        <>
          東京以北的行程，可用{L("/guides/transport/jr-east-pass", "JR 東日本鐵路周遊券", { red: true })}取代 JR Pass：自 2026 年 3 月 14 日起，一張連續 5 天 ¥35,000 或 10 天
          ¥50,000 的周遊券就能搭 JR 東日本所有路線，包括東北、秋田、山形、上越新幹線，以及到上越妙高為止的北陸新幹線。原本的東北地區與長野、新潟地區周遊券已於 2026 年 3 月 13
          日停售。它不能搭東海道新幹線，所以只有行程都在東日本時才比較便宜（JR 東日本，{dates.jrEast} 查核）。東京 → 仙台 → 新青森來回買單程指定席車票是 ¥40,780，所以 5
          天周遊券可省 ¥5,780，{L("/guides/transport/jr-east-pass", "JR 東日本鐵路周遊券划算試算", { red: true })}有逐段票價。只住東京、3
          天內安排一日遊的話，改買 ¥16,000 的{L("/guides/transport/tokyo-wide-pass", "JR東京廣域周遊券", { red: true })}：輕井澤來回 ¥11,860 加日光來回
          ¥8,280 合計 ¥20,140 就回本。
        </>
      ),
      gala: (
        <>
          冬天用 JR Pass 也能從東京去滑雪一日遊：上越新幹線從東京車站直達滑雪場內的季節性車站 GALA 湯澤站。
          {L("/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo", "從東京出發的 GALA 湯澤一日遊", { red: true })}攻略列出列車時間、2026-27 雪季日期，以及哪些較便宜的
          JR 東日本周遊券也能搭。
        </>
      ),
    },
    regional: {
      label: "地區周遊券",
      h2: "地區周遊券比 JR Pass 便宜嗎？",
      p: (
        <>
          <strong>如果行程都在同一個地區，幾乎都比較便宜，而且差很多。</strong>以下每個價格都是營運公司自己的價格，{dates.pass} 查核。JR 西日本的關西地區鐵路周遊券 4 天
          ¥6,700，大約是旅行社 7 天全國版普通車廂 ¥53,000 的八分之一；可搭山陽新幹線座位的 5 天關西廣域鐵路周遊券是 ¥12,000。2026 年 10 月調價的只有全國版，所以它和這三張的價差比
          9 月時更大。要問的從來不是「哪張比較便宜」，而是便宜的那張能不能到您要去的地方。在九州，{L("/guides/transport/jr-kyushu-rail-pass", "JR 九州鐵路周遊券", { red: true })}的
          {L("/guides/transport/jr-kyushu-rail-pass#northern-kyushu-pass", "北九州周遊券", { red: true })} 3 天 ¥15,000，全九州 3 天 ¥22,000，JR 九州在 2026 年沒有調整這些價格；
          5 天與 7 天的價格，以及和博多–鹿兒島中央、長崎票價比較是否划算，請看{L("/guides/transport/jr-kyushu-rail-pass", "JR 九州鐵路周遊券價格", { red: true })}表。
        </>
      ),
      head: ["周遊券", "價格（成人）", "天數", "適用範圍"],
      rows: [
        {
          pass: "JAPAN RAIL PASS，普通車廂",
          operator: "JR 集團",
          price: "2026 年 10 月 1 日起向海外旅行社購買兌換券 ¥53,000 / ¥84,000 / ¥105,000；在官網購買仍是 ¥50,000 / ¥80,000 / ¥100,000",
          length: "7 / 14 / 21 天",
          adds: "全國 JR、大部分新幹線（不含希望號、瑞穗號）、JR 巴士與宮島渡輪",
        },
        {
          pass: "WEST QR 關西地區鐵路周遊券",
          operator: "JR 西日本",
          price: "¥2,700 / ¥4,700 / ¥5,500 / ¥6,700",
          length: "連續 1 / 2 / 3 / 4 天",
          adds: "關西一帶 JR 西日本的普通、快速與新快速列車，加上 HARUKA 自由席不限次數及 HARUKA 指定席兩次。任何天數都不能搭新幹線",
        },
        {
          pass: "WEST QR 關西迷你周遊券",
          operator: "JR 西日本",
          price: "¥3,000（兒童 ¥1,500）",
          length: "連續 3 天",
          adds: "只限普通、快速與新快速列車。JR 西日本明示不能搭任何特急，包括 HARUKA",
        },
        {
          pass: "關西廣域鐵路周遊券",
          operator: "JR 西日本",
          price: "¥12,000（兒童 ¥6,000）",
          length: "連續 5 天",
          adds: "以上全部，再加上新大阪–岡山的山陽新幹線指定席，以及往城崎溫泉、白濱與高松的列車",
        },
      ],
      note: (
        <>
          JAPAN RAIL PASS 的價格取自 japanrailpass.net 上 JR 集團的價格表，{dates.price} 查核；三張 JR 西日本周遊券取自 westjr.co.jp，{dates.pass} 查核。請注意 JR Pass
          有兩個價格：7 天普通車廂線上購買比向海外旅行社取得兌換券便宜 ¥3,000。另一項要知道的變動：JR 西日本已於 2026 年 9 月 30 日停售舊的非 QR 版關西地區鐵路周遊券（¥2,800 至
          ¥7,000）；在那天之前買的周遊券在有效期間內仍可使用，現在販售的是上面的 WEST QR 版，每種天數都便宜 ¥100 至 ¥300。
        </>
      ),
      two: (
        <>
          表格看不出的兩件事。第一，關西迷你周遊券是三張中最便宜的，但不能搭 HARUKA，所以只有在您願意搭較慢的關空快速往返機場時，才比關西地區鐵路周遊券划算，我們的
          {L("/guides/attractions/kansai-area-pass", "JR 關西地區鐵路周遊券", { red: true })}攻略算過這筆帳；如果飯店在難波而不在 JR 沿線，
          {L("/guides/transport/haruka-vs-nankai-rapit", "HARUKA 與南海 Rapi:t 比較", { red: true })}說明了為什麼非 JR 的 Rapi:t 可能是更好的機場列車。東京這邊對應的，是 JR
          東日本給關東一日遊用的 3 天周遊券，請看{L("/guides/transport/tokyo-wide-pass", "JR 東京廣域周遊券攻略", { red: true })}。第二，旅客在城市裡真正需要的周遊券大多不是 JR
          的商品，所以任何 JR Pass 都不能用：{L("/guides/attractions/hakone-free-pass", "箱根周遊券", { red: true })}是小田急的，
          {L("/guides/attractions/osaka-attractions-pass", "大阪周遊卡", { red: true })}是地鐵加景點門票的周遊卡，{L("/guides/attractions/tokyo-subway-ticket", "東京地鐵券", { red: true })}
          則可搭 JR Pass 不能用的兩家地鐵公司路線。這些攻略各自列出營運公司的價格，所以這裡不再重複。
        </>
      ),
      ctas: ["在 Klook 看關西地區鐵路周遊券 →", "在 Klook 看關西迷你周遊券 →", "在 Klook 看關西廣域鐵路周遊券 →"],
      ctaNote: "以上三個連結前往 Klook，購買後我們會獲得佣金，您不需多付費用。上面的價格是 JR 各公司的價格而非 Klook 的，因為 Klook 的價格依日期變動。",
    },
    coverage: {
      label: "適用範圍",
      h2: "JR Pass 可以搭什麼？",
      coveredLabel: "可搭乘",
      covered: ["大部分新幹線（光號、櫻花號、回聲號；不含希望號、瑞穗號）", "全國所有 JR 普通與急行列車", "JR 巴士路線", "宮島渡輪（廣島）"],
      notLabel: "不可搭乘",
      not: ["希望號與瑞穗號新幹線（最快的車次）", "東京 Metro 與各城市地鐵", "電鐵（近鐵、阪急等）"],
      ic: (
        <>
          城市交通都不能用周遊券，所以地鐵、巴士與便利商店請搭配{" "}
          {L("/guides/transport/ic-cards-japan", "Suica 或 PASMO 等 IC 卡", { red: true })}。
        </>
      ),
    },
    howTo: {
      label: "步驟說明",
      h2: "JR Pass 購買、兌換與劃位方式",
      steps: [
        {
          title: "先決定購買通路：差價 ¥3,000",
          desc: `出發前就要決定：JR 集團的購買說明頁列出兩種購買方式，即自家官網與海外的 JR 指定旅行社，而日本國內的車站只列為領取與兌換地點。自 2026 年 10 月 1 日起，指定旅行社的 7 天普通車廂周遊券是 ¥53,000；JR 集團官網同一張周遊券仍是 ¥50,000（${dates.price} 查核）。這 ¥3,000 是 JR 集團公布的唯一省錢方式，所以除非您需要售票平台的結帳流程、幣別或客服，否則請直接在官網購買。`,
        },
        {
          title: "保留預約編號或兌換券",
          desc: "線上購買會拿到領取周遊券用的預約編號。向旅行社購買會拿到兌換券，它是憑證而非周遊券本身，必須在開立日起三個月內、最早在開始使用日一個月前兌換。兌換券遺失就不能換成周遊券。",
        },
        {
          title: "在 JR 服務處或可讀取護照的售票機領取周遊券",
          desc: "JR 集團列出的地點包括成田機場、羽田機場第 3 航廈、關西機場，以及從札幌到鹿兒島中央的主要車站。請帶著蓋有「短期滯在（Temporary Visitor）」章或貼紙的護照；走自動通關閘門入境時必須主動要求才會拿到。兌換券須到有人員服務的櫃檯兌換；線上預約也可在部分 JR 東日本與 JR 西日本車站可讀取護照的售票機領取。",
        },
        {
          title: "劃位並通過驗票閘門",
          desc: "周遊券可搭列車的劃位是免費的。若在官網購買，抵達日本前可先線上劃位；到了日本，則在指定席售票機或綠色窗口（JR 售票處）劃位。",
        },
      ],
      ctas: ["在 Klook 購買 JAPAN RAIL PASS →", "或改買 JR 關西地區鐵路周遊券 →"],
      ctaNote:
        "Klook 是以售票平台身分販售全國版，屬於上方表格的旅行社欄而非官網欄，所以點擊前請先決定要用哪個通路。本頁不列 Klook 的價格：Klook 價格依日期變動，所以本頁的價格都是 JR 各公司的價格。兩個連結購買後我們都會獲得佣金，您不需多付費用。",
    },
    esimLead: "決定好周遊券之後，把地圖和列車時刻放在手機裡。",
    tips: {
      label: "實用提醒",
      h2: "JR Pass 使用提醒",
      items: [
        {
          title: "記得劃位：免費",
          desc: "周遊券可搭的新幹線劃位已包含在 JR Pass 內。熱門路線請在官網（若在官網購買）、指定席售票機或綠色窗口（JR 售票處）劃位，確保有座位。",
        },
        {
          title: "搭光號，不搭希望號",
          desc: "沒有希望號、瑞穗號專用車票就不能搭這兩種列車。光號與櫻花號可用周遊券搭乘，行駛同一條線路，只是稍慢：京都到東京光號 2 小時 39 分，希望號 2 小時 11 分（JR 西日本時刻表，2026 年 11 月 11 日）。",
        },
        {
          title: "城市移動搭配 IC 卡",
          desc: "JR Pass 只能用在 JR 路線。在 Suica 或 PASMO 加值 ¥3,000 至 5,000，用來搭東京 Metro、大阪 Metro、巴士與在便利商店付款。",
        },
      ],
    },
    tripPrep: {
      label: "一起預訂",
      heading: "買了 JR Pass 還要預訂什麼？",
      intro: "周遊券只管火車，所以鐵路旅行的其他準備很明確：您需要新幹線停靠車站附近的住宿，也需要行動數據，因為所有劃位與誤點通知都在網頁上。",
      items: [
        {
          label: "東京車站、丸之內周邊飯店",
          why: "周遊券行程就是一連串新幹線出發，東海道線與東北線都從東京車站底下發車；住丸之內，移動日的早上只要搭電梯，不必拖著行李箱穿越市區。",
          ctaLabel: "在 Klook 查看飯店價格 →",
        },
        {
          label: "京都車站周邊飯店",
          why: "東海道線另一端也是同樣道理，100 號與 101 號觀光巴士從同一個站前廣場發車，往機場的 HARUKA 也從同一批月台出發。",
          ctaLabel: "在 Klook 看京都車站周邊飯店 →",
        },
        {
          label: "梅田、大阪車站周邊飯店",
          why: "大阪車站是 JR 的樞紐：環狀線、京都線、神戶線與直通夢咲線的列車都在這裡，搭周遊券可用的新幹線的新大阪則在御堂筋線兩站外。",
          ctaLabel: "在 Klook 看大阪車站周邊飯店 →",
        },
        {
          label: "Klook 日本 eSIM",
          why: "周遊券做不到的事都在網路上：為周遊券可搭的光號劃位、確認計畫搭的列車是不是希望號，以及颱風讓東海道線停駛時查看 JR 的誤點通知。",
          ctaLabel: "看 Klook eSIM →",
        },
      ],
    },
    morePasses: [
      <>
        JR 西日本的地區周遊券現在各有專頁：{L("/guides/transport/jr-west-all-area-pass", "JR 西日本全地區鐵路周遊券", { red: true })}（一週內去博多與金澤）、
        {L("/guides/transport/sanyo-sanin-area-pass", "山陽＆山陰地區鐵路周遊券", { red: true })}與{L("/guides/transport/kansai-wide-area-pass", "關西廣域鐵路周遊券", { red: true })}。
      </>,
      <>
        另有專頁的地區周遊券：{L("/guides/transport/okayama-hiroshima-yamaguchi-area-pass", "岡山、廣島、山口地區鐵路周遊券", { red: true })}、
        {L("/guides/transport/all-shikoku-rail-pass", "ALL SHIKOKU Rail Pass", { red: true })}（2026 年 12 月 1 日起新價格）、JR 東海的
        {L("/guides/transport/ise-kumano-wakayama-area-pass", "伊勢、熊野、和歌山地區周遊券", { red: true })}，以及
        {L("/guides/transport/mt-fuji-shizuoka-area-pass", "富士山、靜岡地區周遊券 Mini", { red: true })}。
      </>,
    ],
    faq: {
      label: "FAQ",
      heading: "常見問題",
      items: [
        {
          q: "2026 年 JR Pass 全國版多少錢？",
          a: `成人普通車廂 JR Pass 向海外 JR 指定旅行社購買，7 天 ¥53,000、14 天 ¥84,000、21 天 ¥105,000，這是 2026 年 10 月 1 日起的價格（原為 ¥50,000、¥80,000、¥100,000）；綠色車廂為 ¥74,000、¥116,000、¥147,000，6 至 11 歲兒童約半價。JR 集團官網仍以 ¥50,000、¥80,000、¥100,000（綠色車廂 ¥70,000、¥110,000、¥140,000）販售同樣的周遊券，且未公布結束日期。${dates.today} 於 japanrailpass.net 查核。`,
        },
        {
          q: "JR Pass 漲價了嗎？",
          a: `是的。2026 年 10 月 1 日（以購買地當地時間為準）上漲 ¥3,000 至 ¥7,000，約 5% 至 6%：7 天普通車廂從 ¥50,000 漲到 ¥53,000，14 天從 ¥80,000 漲到 ¥84,000，21 天從 ¥100,000 漲到 ¥105,000；綠色車廂從 ¥70,000 / ¥110,000 / ¥140,000 漲到 ¥74,000 / ¥116,000 / ¥147,000。調價適用於向海外旅行社購買的周遊券。JR 集團 2026 年 4 月 9 日的新聞稿表示，自家線上購票服務的價格「在限定期間內維持不變」，結束時間決定後會公布。${dates.today} 查核。`,
        },
        {
          q: "漲價後 JR Pass 全國版還划算嗎？",
          a: `一般的第一次日本行並不划算。東京 → 京都 → 大阪 → 廣島 → 東京以 smartEX 光號、櫻花號單程票價加上京都–大阪的 JR 普通票價計算是 ¥43,160，比 7 天周遊券的旅行社價 ¥53,000 和官網價 ¥50,000 都便宜。一週內從東京往返兩趟長程，例如廣島與金澤（¥66,220），周遊券才划算。票價於 smart-ex.jp 與 westjr.co.jp 查核，${dates.today}。`,
        },
        {
          q: "有什麼比 JR Pass 更便宜？",
          a: `一兩趟長程就買新幹線單程車票（東京–京都以 smartEX 光號價格單程 ¥13,650），行程都在一個地區就買地區 JR 周遊券：JR EAST PASS 5 天 ¥35,000、北陸拱型鐵路周遊券 7 天 ¥35,000、JR 東京廣域周遊券 3 天 ¥16,000、關西廣域鐵路周遊券 5 天 ¥12,000，WEST QR 關西地區鐵路周遊券 1 天 ¥2,700 起。價格於 jreast.co.jp 與 westjr.co.jp 查核，${dates.today}。`,
          links: [
            { en: "/guides/transport/jr-east-pass", label: "JR 東日本鐵路周遊券" },
            { en: "/guides/transport/hokuriku-arch-pass", label: "北陸拱型鐵路周遊券" },
            { en: "/guides/transport/tokyo-wide-pass", label: "JR 東京廣域周遊券" },
          ],
        },
        {
          q: "JR Pass 在哪裡購買最便宜？",
          a: `JR 集團官網 japanrailpass.net：7 天普通車廂 ¥50,000，向海外 JR 指定旅行社取得兌換券則是 ¥53,000，各種周遊券便宜 ¥3,000 至 ¥7,000。JR 集團沒有把日本的車站列為購買地點，只列為領取與兌換地點。Klook 等售票平台依日期與幣別自訂價格，請把日圓總額和 ¥50,000 比較。不論在哪裡買，都以付款當天顯示的價格為準。${dates.today} 查核。`,
          links: [
            { en: "/guides/transport/tokyo-wide-pass", label: "JR 東京廣域周遊券" },
            { en: "/guides/attractions/kansai-area-pass", label: "JR 關西地區鐵路周遊券" },
            { en: "/guides/transport/jr-east-pass", label: "JR 東日本鐵路周遊券" },
          ],
        },
      ],
    },
    related: [
      { en: "/guides/transport/jr-kyushu-rail-pass", title: "JR 九州鐵路周遊券 2026：全九州、北九州、南九州價格" },
      { en: "/guides/attractions/kyoto-day-trip-from-tokyo", title: "從東京出發的京都一日遊：列車、費用與行程（2026）" },
      { en: "/guides/transport/hokuriku-arch-pass", title: "JR 北陸拱型鐵路周遊券 2026：價格、範圍與是否划算" },
      { en: "/guides/attractions/japan-first-time-itinerary", title: "第一次去日本行程（2026）：9 天逐日安排" },
      { en: "/guides/transport/tokyo-to-osaka-shinkansen", title: "東京到大阪新幹線：時間、票價與 JR Pass" },
      { en: "/guides/transport/jr-east-pass", title: "JR 東日本鐵路周遊券 2026：新價格 ¥35,000、範圍與是否划算" },
      { en: "/guides/transport/hokkaido-rail-pass", title: "JR 北海道鐵路周遊券（2026）：價格與是否划算" },
      { en: "/guides/transport/tokyo-wide-pass", title: "JR東京廣域周遊券 2026：價格、劃位、3天回本行程" },
      { en: "/guides/transport/kyoto-to-tokyo-shinkansen", title: "京都到東京新幹線：時間、票價與 JR Pass" },
      { en: "/guides/transport/tokyo-to-nagoya-shinkansen", title: "東京到名古屋新幹線：時間、票價與 JR Pass" },
      { en: "/guides/transport/tokyo-to-hiroshima-shinkansen", title: "東京到廣島新幹線 2026：票價與時間" },
      { en: "/guides/transport/osaka-to-hiroshima-shinkansen", title: "大阪到廣島新幹線（2026）：時間與價格" },
      { en: "/guides/transport/tokyo-to-kanazawa", title: "東京到金澤（2026）：光輝號時刻、座位與周遊券是否划算" },
      { en: "/guides/attractions/takayama-shirakawago-tour", title: "白川鄉、高山一日遊 2026：3 個出發地與票價" },
      { en: "/guides/attractions/japan-10-day-itinerary", title: "日本 10 天行程 2026：東京、京都、大阪逐日安排" },
      { en: "/guides/attractions/kansai-area-pass", title: "JR 關西地區鐵路周遊券（2026）：價格、範圍與是否划算" },
      { en: "/guides/attractions/hakone-free-pass", title: "箱根周遊券價格 2026：新宿出發、2 天與 3 天比較" },
      { en: "/guides/attractions/japan-3-week-itinerary", title: "日本 3 週行程（2026）：21 天、JR Pass 與預訂" },
      { en: "/guides/attractions/japan-14-day-itinerary", title: "日本 14 天行程（2026）：兩週逐日安排" },
      { en: "/guides/attractions/kyoto-nara-day-tour-from-osaka", title: "大阪出發京都奈良一日遊（2026）：該訂哪個行程" },
      { en: "/guides/attractions/hakone-day-trip-from-tokyo", title: "從東京出發的箱根一日遊（2026）：時間表、費用與旅遊團" },
      { en: "/guides/transport/shinkansen-guide", title: "新幹線攻略 2026：車票、周遊券與第一次搭乘須知" },
      { en: "/guides/transport/tokyo-to-kyoto", title: "東京到京都交通（2026）：最便宜與最快的方式" },
      { en: "/guides/transport/ic-cards-japan", title: "日本交通卡 2026：Suica、PASMO 使用方式" },
      { en: "/guides/money/cash-vs-card-japan", title: "日本現金還是刷卡（2026）：哪裡能刷卡、哪裡需要日圓" },
      { en: "/guides/esim/best-esim-japan", title: "日本網卡推薦 2026：eSIM 比較" },
      { en: "/guides/transport", title: "所有日本交通攻略 →" },
    ],
    banner: {
      title: "您的路線買周遊券划算嗎？",
      desc: "如果一週內周遊券可搭的 JR 票價合計超過 ¥53,000，就查 7 天、14 天或 21 天周遊券的價格，普通車廂或綠色車廂都可，也一併比較地區周遊券。",
      cta: "查看 JR Pass 選項 →",
    },
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/zh-tw/guides/transport/jr-pass-guide") } });

export default function ZhTwJrPassGuidePage({ updated }: { updated: PageUpdated }) {
  return <JrPassGuideIntl locale="zh-tw" makeCopy={make} updated={updated} />;
}
