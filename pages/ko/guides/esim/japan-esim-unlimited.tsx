import Link from "next/link";
import EsimUnlimitedIntl, { linkStyle, type EsimUnlimitedCopy, type Figures } from "../../../../components/EsimUnlimitedIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Korean edition of /guides/esim/japan-esim-unlimited (task jtk-20261215-TR03). Same sections, tables,
 * FAQ and partner buttons as the English page, in the same order; every price is the English page's
 * (data/esim-prices.json) and every fair-use, hotspot and network term is its 5 Dec 2026 read. Nothing
 * added, no first-hand claims. Layout: components/EsimUnlimitedIntl.tsx.
 * Title term: 일본 eSIM 무제한 (추천) as Naver / Google Korea search it. Speed and data volume are kept
 * apart: "무제한" here means the data never stops, not that full speed never ends.
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const ko = (f: Figures): EsimUnlimitedCopy => ({
  title: "일본 eSIM 무제한 추천 2026: 하루 가격과 실제 속도 제한",
  h1Lead: "일본 eSIM 무제한 추천(2026):",
  h1Sub: "하루 가격과 실제 속도 제한",
  desc: `일본 eSIM 무제한 요금제는 하루 ${f.perDayRange}(Simbye 7일 ${f.simbyeUnl})이지만, 대부분 하루 1~3 GB를 넘기면 속도가 느려집니다. 속도 제한, 통신망, 핫스팟 규정을 비교했습니다.`,
  crumbs: { best: "일본 이심 추천", current: "일본 eSIM 무제한" },
  eyebrow: (u) => `가격 확인 ${f.prices}, 업데이트 ${u}`,
  heroSubtitle:
    "모바일 데이터 무제한 일본 eSIM의 7일, 15일, 30일 가격, 속도 제한이 적용되기 전까지 쓸 수 있는 고속 데이터 용량, 사용하는 통신망, 노트북에서도 테더링을 쓸 수 있는 요금제를 정리했습니다.",
  badges: ["매일 가격 확인", "공정사용정책(FUP) 비교", `약관 확인 ${f.terms}`],
  verdictLead: (
    <>
      <strong>무제한 데이터는 Simbye 무제한</strong>, 7일 {f.simbyeUnl}(하루 {f.simbyePerDay7}, 하루 2 GB까지 고속, 이후
      1 Mbps)입니다. 테더링 제한 없이 하루 3 GB가 필요하다면 Airalo 무제한, 7일 {f.airaloUnl}입니다.{" "}
      <strong>하루 고속 데이터가 가장 많은 요금제는 클룩 일본 eSIM, 장기 체류나 일본 전화번호가 필요하다면 Sakura Mobile</strong>
      입니다. Sakura Mobile의 au 무제한 여행용 eSIM은 휴대폰에서 직접 쓰는 데이터에 하루 제한이 없습니다(7일 {f.sakuraVerdict7}).
    </>
  ),
  answer: [
    <>
      <strong>일본 eSIM 무제한 요금제는 대부분 하루 고속 데이터 1~3 GB를 넘기면 속도가 느려집니다</strong>(각 업체 약관). eSIM Go는
      1 GB, Simbye는 2 GB, Airalo는 3 GB 이후 제한되며 Simbye와 Airalo는 다음 날까지 1 Mbps입니다. 클룩 eSIM은 하루 10 GB까지
      고속(이후 128 kbps)이고, 휴대폰에서 하루 제한이 없다고 밝힌 곳은 Sakura Mobile과 Japan Wireless(둘 다 au/KDDI)뿐입니다(약관{" "}
      {f.terms} 확인). <strong>짧은 여행이라면 대용량 고정 요금제가 같거나 더 쌀 수 있습니다</strong>. 7일 기준 가장 싼 무제한
      요금제는 {f.vs7.unlName} {f.vs7.unl}, 가장 싼 20 GB 요금제는 {f.vs7.fix20Label} {f.vs7.fix20}, 10 GB는 {f.vs7.fix10}입니다. 무제한 요금제는 7일, 15일 기준 하루 {f.perDayRange}입니다(정가, {f.prices} 확인).
    </>,
    <>
      하루 고속 데이터를 가장 많이 쓰려면 <strong>클룩 eSIM 무제한(하루 10 GB, SoftBank 5G)</strong>을, 가장 싸게 쓰려면{" "}
      <strong>Simbye 무제한 7일 {f.simbyeUnl}</strong>(15일 {f.unlimitedAt("simbye", 15)}, 30일 {f.unlimitedAt("simbye", 30)})을
      사세요. 둘 다 테더링을 쓸 수 있습니다. <strong>일본에서 무제한 데이터가 필요한 경우</strong>는 하루 약 1 GB 넘게 쓸 때뿐입니다.
      지도, 메신저, SNS는 1주일에 약 1~3 GB이므로 Simbye 10 GB 요금제 {f.simbye10}로 일반적인 여행은 충분합니다. 이 페이지는
      무제한 요금제만 비교합니다. 고정 용량 요금제를 포함한 모든 일본 eSIM 가격은{" "}
      <Link href="/ko/guides/esim/japan-esim-price-tracker" style={linkStyle}>일본 eSIM 가격 비교</Link>, 전체 순위는{" "}
      <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 이심 추천</Link>에 있고, 10일 여행이라면{" "}
      <Link href="/guides/esim/japan-esim-10-days" style={linkStyle}>일본 eSIM 10일(영어)</Link>에서 가장 싼 무제한 요금제와 10 GB
      요금제를 비교했습니다.{" "}
      <Link href="/guides/esim/simbye-japan-review" style={linkStyle}>Simbye 할인 코드</Link>와 요금제 조건은 Simbye 일본
      리뷰(영어)에 있습니다.
    </>,
  ],
  ctaSimbye7: `Simbye 무제한 보기 — 7일 ${f.simbyeUnl} →`,
  ctaSimbyePerDay: `Simbye 무제한 보기 — 하루 ${f.simbyePerDay7} →`,
  ctaSimbye: "Simbye 무제한 보기 →",
  ctaKlook: "클룩 eSIM 보기 →",
  bookingLead: "모바일 데이터가 끊기지 않기를 원한다면, 무제한 요금제:",
  altLinks: {
    or: "또는",
    airalo: "Airalo eSIM 보기 →",
    best: "상황별 일본 이심 추천",
    note: `제휴 링크입니다. 가격 확인 ${f.prices}.`,
  },
  simbyeOffer: {
    label: "Simbye 할인:",
    text: "코드 {code}을 입력하면 모든 eSIM 요금제가 {percent}% 할인됩니다. {plan} 요금제는 정가 {list}, 코드 적용 시 {price}입니다.",
    cta: "Simbye eSIM 보기 →",
  },
  src: {
    last: "최종 확인",
    detail: (what) => `(${what}, 가격 ${f.pricesIso}).`,
    official: "공식 페이지:",
    klook: "클룩 eSIM 상품 페이지",
    labels: ["Simbye", "Ubigi Japan Unlimited", "eSIM Go(Breeze)", "Airalo 공정사용정책", "Holafly Japan", "Sakura Mobile 여행용 eSIM", `Japan Wireless eSIM 요금제(${f.jwRead})`],
    end: ".",
  },
  truly: {
    label: "비교",
    h2: "일본에서 진짜 무제한 eSIM이 있나요?",
    intro: (
      <>
        대부분은 아닙니다. 모바일 데이터는 끊기지 않지만 하루 1 GB(eSIM Go), 2 GB(Simbye), 3 GB(Airalo), 10 GB(클룩 eSIM) 이후 속도가 제한됩니다. Sakura Mobile의 au(KDDI) 무제한 eSIM과 Japan Wireless 5G 무제한(역시 KDDI)은 휴대폰에서 직접 쓰는 데이터에 하루 속도
        제한이 없다고 밝히고, Holafly는 제한을 공개하지 않습니다. 그래서 아래 표에서는 하루 가격, 하루 고속 데이터 용량, 그 뒤의
        속도를 비교합니다.
      </>
    ),
    headers: ["요금제", "7일", "15일", "하루 가격(7일 / 15일)", "통신망", "하루 고속 데이터", "그 이후", "테더링", "구매"],
    pick: (
      <>
        추천: Simbye 무제한 — 7일 {f.simbyeUnl}(하루 {f.simbyePerDay7}) 또는 15일 {f.unlimitedAt("simbye", 15)}(하루{" "}
        {f.perDayAt("simbye", 15)}), 하루 2 GB까지 고속, 이후 1 Mbps, 테더링 가능. 하루 2 GB 넘게 쓴다면 클룩 eSIM은 10 GB까지
        고속입니다.
      </>
    ),
    rows: {
      simbye: { name: "Simbye 무제한 — 최저 가격", full: "하루 2 GB", after: "다음 24시간까지 1 Mbps", hotspot: "가능(2 GB에 포함)", network: f.network("simbye"), buyLabel: "Simbye 보기 →" },
      klook: { name: "클룩 eSIM 무제한 — 하루 고속 데이터 최다", full: "하루 10 GB", after: "다음 날까지 128 kbps", hotspot: "가능", network: "SoftBank 5G", buyLabel: "클룩 eSIM 보기 →", prices: ["클룩에서 날짜별 확인", "클룩에서 날짜별 확인"] },
      sakura: { name: "Sakura Mobile 무제한 — 하루 제한 없음", full: "하루 제한 없음(“high speed: unlimited”)", after: "공개된 제한 없음", hotspot: "요금제 기간에 따라 30 GB 이하(1일 요금제 2 GB)", network: "au(KDDI) 5G", buyLabel: "Sakura Mobile 보기 →" },
      ubigi: { name: "Ubigi Japan Unlimited", full: "요금제 전체 30 GB(15일), 60 GB(30일)", after: "남은 기간 2 Mbps", hotspot: "데이터 공유 가능", network: "KDDI / NTT Docomo / SoftBank", buyLabel: "Ubigi 사이트 →", prices: ["—", "가격 정보에 없음"] },
      holafly: { name: "Holafly", full: "하루 기준 공개 안 함", after: "공정사용정책으로 최대 1일 속도 제한 가능", hotspot: "구매한 이용 일수 1일당 1 GB(7일 요금제 7 GB)", network: f.network("holafly"), buyLabel: "링크 없음 — 대신 Airalo →" },
      airalo: { name: "Airalo 무제한", full: "하루 3 GB(개통 후 24시간 단위)", after: "24시간이 지나 초기화될 때까지 1 Mbps", hotspot: "가능, 기기 수 제한 없음, 3 GB에 포함", network: f.network("airalo"), buyLabel: "Airalo 보기 →" },
      esimgo: { name: "eSIM Go 무제한", full: "24시간당 1 GB", after: "다음 24시간까지 속도 제한(속도 미공개)", hotspot: "모든 요금제에서 가능", network: f.esimgoNetwork, buyLabel: "eSIM Go 보기 →" },
      japanwireless: {
        name: "Japan Wireless eSIM 5G 무제한 — 하루 제한 없음",
        full: "하루 제한 없음(“throttle-free in normal use”)",
        after: "사용량이 지나치게 많으면 일시적 속도 제한(공정사용정책)",
        hotspot: "하루 1 GB까지 고속(7일 7 GB), 이후 속도 제한",
        network: "au(KDDI) 5G",
        buyLabel: "Japan Wireless 보기 →",
        prices: [f.jw7Usd, f.jw15Usd],
        perDay: f.jwPerDay,
      },
    },
    sources: "각 업체 페이지의 공정사용정책, 테더링, 통신망 조건",
    jwCta: `하루 제한 없음: Japan Wireless 5G 무제한 — 7일 ${f.jw7Usd} →`,
    jwNote: (
      <>
        Japan Wireless 가격은 요금제 페이지에 표시된 미국 달러 가격으로 {f.jwRead}에 확인했습니다(사이트를 엔화로 설정하면 7일{" "}
        {f.jw7Yen}). 매일 확인하는 가격 정보에는 포함되어 있지 않습니다. 핫스팟은 하루 1 GB까지만 고속이므로 테더링으로 노트북을 연결한다면
        Airalo 요금제가 더 맞습니다. 자세한 내용은{" "}
        <Link href="/guides/esim/japan-wireless-esim-review" style={{ color: "var(--accent)" }}>Japan Wireless eSIM 리뷰(영어)</Link>
        에 있습니다.
      </>
    ),
    perDayNote: (
      <>
        하루 가격은 각 요금제의 미국 달러 정가를 일수로 나눈 값입니다. 표의 Sakura Mobile 요금은 미국 달러 가격 정보의 au 무제한
        요금제입니다. Ubigi는 일본 7일 무제한 요금제를 팔지 않고 매일 확인하는 가격 정보에도 없어 가격을 싣지 않았습니다. 각 업체
        페이지에서 확인한 Ubigi와 Saily의 7일, 8일 가격은{" "}
        <Link href="/ko/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)" }}>일본 eSIM 레딧 추천 정리</Link>
        에 있습니다.
      </>
    ),
    moreNote: (
      <>
        Maya Mobile, Nomad, Jetpac, aloSIM, Mobal 등 다른 업체의 무제한 요금제는{" "}
        <Link href="/ko/guides/esim/japan-esim-price-tracker" style={{ color: "var(--accent)" }}>일본 eSIM 가격 비교</Link> 페이지에서
        업체별 하루 가격과 함께 볼 수 있습니다.
      </>
    ),
    linksNote: (
      <>
        가격은 각 업체의 미국 달러 정가로, 매일 가격을 다시 확인해 {f.prices}에 확인했습니다. &ldquo;—&rdquo;는 그 기간의
        요금제를 팔지 않는다는 뜻입니다. 이 사이트에는 Holafly 링크가 없습니다. Holafly는{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 일본 리뷰(영어)</Link>에서 자세히 다루고, Sakura
        Mobile의 일본 현지 고객 지원과 음성 SIM은{" "}
        <Link href="/ko/guides/esim/sakura-mobile-review" style={linkStyle}>사쿠라 모바일 후기</Link>에 있습니다. 1개월이나 한 학기
        유학하는 학생은 무제한이 필요한 경우가 드물며, 필요한 용량별 가격은{" "}
        <Link href="/guides/esim/japan-esim-students" style={linkStyle}>유학생용 일본 eSIM(영어)</Link>에 있습니다. 고정 용량 요금제를
        포함한 전체 비교는 <Link href="/ko/guides/esim/best-esim-japan" style={linkStyle}>일본 이심 추천</Link>, 커뮤니티에서 흔한
        &ldquo;무제한 요금제를 사라&rdquo;는 조언이 맞는지는{" "}
        <Link href="/ko/guides/esim/best-esim-japan-reddit" style={linkStyle}>일본 eSIM 레딧 추천</Link>에서 확인했습니다. 고정
        용량으로 충분하다면{" "}
        <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>가장 싼 일본 eSIM(영어)</Link>에서 1 GB당 가격순으로 정리하고
        1 GB, 10 GB, 무제한 가격을 보여 주며,{" "}
        <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>일본 eSIM 데이터 요금제 가이드(영어)</Link>에서 여행 기간별로
        필요한 GB를 계산합니다. 모든 업체의 중앙값으로 본 무제한 하루 가격과 고정 요금제 1 GB당 가격은{" "}
        <Link href="/ko/guides/esim/japan-esim-price-tracker" style={linkStyle}>일본 eSIM 가격 비교</Link>에 있습니다. 여러 명이 한
        회선을 나눠 쓴다면 포켓 와이파이 대여가 대개 더 저렴합니다. 렌털 업체별 하루 데이터 한도는{" "}
        <Link href="/ko/guides/esim/best-pocket-wifi-japan" style={linkStyle}>일본 포켓와이파이 무제한</Link>에 정리했습니다.
      </>
    ),
    alsoKlookLabel: "클룩에서도:",
    alsoKlook:
      "클룩 일본 eSIM에는 상품 페이지 기준 하루 10 GB까지 고속, 이후 128 kbps인 무제한 요금제가 있습니다. 클룩 가격은 날짜에 따라 달라지므로 여기에는 싣지 않았습니다.",
  },
  price: {
    label: "가격과 공정사용정책",
    h2: "일본 무제한 eSIM은 하루에 얼마인가요?",
    paras: [
      <>
        7일, 15일 요금제 기준 하루 {f.perDayRange}입니다. Simbye, eSIM Go, Airalo, Holafly, Sakura Mobile의 일본 무제한 eSIM은 7일{" "}
        {f.range(7)}, 15일 {f.range(15)}, 30일 {f.range(30)}이고({f.prices} 확인), 클룩은 날짜별로 가격이 다릅니다. 1주일 이상 이용할 때 하루 가격이 가장 저렴한 곳은 Simbye입니다(7일 하루 {f.simbyePerDay7}, 15일 {f.perDayAt("simbye", 15)}, 30일{" "}
        {f.perDayAt("simbye", 30)}).
      </>,
      <>
        그 가격으로 실제로 쓸 수 있는 고속 데이터 양은 공정사용정책에 따라 달라집니다. 이 요금제들은 모바일 데이터가 끊기지는 않지만, 고속 데이터를 다 쓰면 대부분 속도가 제한됩니다. eSIM Go는 24시간당 1 GB, Simbye는 하루 2 GB, Airalo는 하루 3 GB 이후 느려지고, Simbye와 Airalo는 속도가 1 Mbps로 제한됩니다. Airalo의 하루는 자정이 아니라 eSIM을 개통한 시점부터 셉니다. 클룩 eSIM은 하루 10 GB까지 고속 후 128 kbps로 떨어지고,
        Ubigi는 요금제 전체에 30 GB(15일) 또는 60 GB(30일)를 준 뒤 2 Mbps가 됩니다.
      </>,
      <>
        Sakura Mobile의 au(KDDI) 무제한 eSIM은 하루 제한 없이 &ldquo;high speed: unlimited&rdquo;로 표시하고, Holafly는 기준을
        공개하지 않지만 일본 페이지에서 네트워크 트래픽 관리를 위해 공정사용정책으로 최대 1일까지 속도를 제한할 수 있다고
        밝힙니다(여행 기간별 가격은{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 일본 리뷰(영어)</Link>). 두 곳 모두 핫스팟에는 한도가
        있습니다. Airalo도 3 GB 규정과 별도로 혼잡 시간에는 현지 통신망이 트래픽을 관리할 수 있다고 밝힙니다. 1 Mbps에서도 지도,
        메신저, 웹페이지는 쓸 수 있지만 HD 동영상은 볼 수 없습니다.
      </>,
    ],
    hotspotH2: "일본 무제한 eSIM으로 테더링을 쓸 수 있나요?",
    hotspot: (
      <>
        여기 있는 모든 요금제에서 쓸 수 있지만 한도가 다릅니다. Airalo는 테더링이나 기기 수에 제한이 없지만 핫스팟 데이터도 하루
        3 GB에 포함하고, 클룩 eSIM, Simbye, eSIM Go, Ubigi는 테더링을 허용합니다. Holafly와 Japan Wireless는 요금제 하루당 고속 핫스팟 1 GB(7일 7 GB)까지이고,
        Sakura Mobile은 요금제 기간에 따라 핫스팟을 30 GB 이하로 제한합니다(1일 요금제 2 GB). 노트북으로 일한다면{" "}
        <Link href="/guides/esim/japan-esim-business" style={linkStyle}>
          일본 출장용 eSIM(영어)
        </Link>{" "}
        에서 1주일 업무 사용량을 하루 3~4 GB로 계산하고 일본 전화번호 문제도 다룹니다.
      </>
    ),
    vsH2: "무제한 eSIM과 하루 3 GB, 어느 쪽이 필요한가요?",
    vs: `하루 2 GB 미만이라면 Simbye 무제한(7일 ${f.simbyeUnl}, 하루 ${f.simbyePerDay7})으로 하루 종일 고속입니다. 2~3 GB라면 하루 3 GB 요금제가 맞습니다. Airalo 무제한(하루 3 GB까지 고속, 7일 ${f.airaloUnl}, 하루 ${f.airaloPerDay7})이 그중 하나이고, Sakura Mobile의 Docomo 하루 3 GB eSIM은 7일 ${f.sakura3Gb7}입니다. 하루 3 GB를 넘게 쓴다면 고속을 유지하는 요금제는 클룩 eSIM(하루 10 GB)과 하루 제한이 없는 Sakura Mobile au 요금제뿐입니다(가격 ${f.prices} 확인).`,
    networkH2: "일본 무제한 eSIM은 어느 통신망을 쓰나요?",
    network: `자체 통신망이 아니라 일본 통신사 망 중 하나 이상을 씁니다. 클룩 무제한 eSIM은 SoftBank 5G, Ubigi는 KDDI, NTT Docomo, SoftBank, Simbye는 ${f.network("simbye")}, eSIM Go는 ${f.esimgoNetwork}, Holafly는 ${f.network("holafly")}, Airalo는 ${f.network("airalo")}를 표시하고, Sakura Mobile 무제한 요금제는 au(KDDI) 5G, 하루 3 GB 요금제는 Docomo이며, Japan Wireless 5G 무제한도 KDDI입니다. Sakura Mobile의 별도 음성+데이터 eSIM을 제외하면 모두 데이터 전용이며 일본 전화번호가 없습니다.`,
    lastChecked: `최종 확인: ${f.termsIso}. 가격표 아래에 적은 각 업체 공식 페이지 기준입니다.`,
  },
  afterLimit: {
    h2: "하루 고속 데이터를 다 쓰면 어떻게 되나요?",
    intro: (
      <>
        데이터는 끊기지 않고 속도만 느려지며, 한도가 초기화되면 다시 고속이 됩니다. Simbye와 Airalo는 1 Mbps, 클룩 eSIM은 128 kbps,
        eSIM Go는 공개되지 않은 속도로 제한되고 각각 24시간 뒤 고속으로 돌아옵니다. 7일 요금제라면 하루 한도를 합쳐 고속 데이터는
        7 GB(eSIM Go), {f.vs7.simbyeFull}(Simbye), 21 GB(Airalo), 70 GB(클룩 eSIM)입니다.
      </>
    ),
    headers: ["요금제", "고속 데이터", "한도 이후", "7일 동안 고속 데이터", "그 속도로 되는 것(업체 표현)"],
    bottom:
      "결론: 하루 한도를 넘어도 1 Mbps(Simbye, Airalo)나 2 Mbps(Ubigi)에서 지도와 메신저는 쓸 수 있다고 각 업체가 밝힙니다. 클룩 eSIM의 128 kbps는 1 Mbps의 약 8분의 1입니다. 하루 2 GB 넘게 고속이 필요하다면 '무제한'이라는 말이 아니라 하루 고속 용량으로 고르세요.",
    noCap: "공개된 한도 없음",
    no7Day: "7일 요금제 없음",
    notStated: "표시 없음",
    works: {
      airalo: "메시지, 간단한 웹페이지, 지도, 저화질 영상 통화(Airalo)",
      ubigi: "메신저, 이메일, 지도, 가벼운 웹 검색(Ubigi)",
    },
    sources: "하루 고속 데이터 기준, 제한 속도, 각 업체가 밝힌 사용 가능 범위",
  },
  usage: {
    h3: "동영상, 영상 통화, 원격 근무는 하루에 얼마나 쓰나요?",
    intro:
      "넷플릭스 HD 2시간은 최대 6 GB로 클룩 eSIM의 10 GB를 빼면 모든 하루 한도를 넘고, 영상 통화 2시간은 약 1 GB로 Simbye의 2 GB 안에 들어갑니다. 넷플릭스와 Sakura Mobile이 공개한 수치입니다:",
    headers: ["용도", "공식 수치", "하루 2시간", "고속을 유지하는 무제한 요금제"],
    bottom: "결론: HD 스트리밍이나 원격 근무에는 클룩 eSIM의 하루 10 GB나 하루 제한이 없는 요금제가, SD 동영상과 영상 통화에는 Simbye의 2 GB가 맞습니다.",
    rows: [
      { use: "넷플릭스 HD", figure: "1시간 최대 3 GB(넷플릭스)", day: "최대 6 GB", fits: "클룩 eSIM(10 GB) 외에는 모든 하루 한도 초과. 또는 Sakura Mobile / Japan Wireless(하루 제한 없음)" },
      { use: "넷플릭스 SD(표준 화질)", figure: "1시간 최대 1 GB(넷플릭스)", day: "최대 2 GB", fits: "Simbye(하루 2 GB) 또는 Airalo(하루 3 GB)" },
      { use: "넷플릭스 일반 화질", figure: "1시간 최대 0.7 GB(넷플릭스)", day: "최대 1.4 GB", fits: "Simbye(하루 2 GB)" },
      { use: "영상 통화", figure: "1시간 약 480 MB(Sakura Mobile)", day: "약 1 GB", fits: "Simbye(하루 2 GB). eSIM Go의 1 GB는 아슬아슬" },
      { use: "원격 근무, 영상 통화, 유튜브(‘헤비 유저’)", figure: "하루 3 GB 이상(Sakura Mobile)", day: "3 GB 이상", fits: "클룩 eSIM(하루 10 GB) 또는 Sakura Mobile(하루 제한 없음)" },
      { use: "노트북 테더링", figure: "시간당 공식 수치 없음", day: "—", fits: "Airalo(테더링 제한 없음, 하루 3 GB 안에서) 또는 클룩 eSIM. Holafly와 Japan Wireless는 요금제 하루당 핫스팟 1 GB" },
    ],
    official: "공식 페이지:",
    labels: ["넷플릭스 고객센터(데이터 사용량)", "Sakura Mobile(일본 여행 데이터 용량)"],
    note: "요금제 열은 위 표의 업체별 하루 고속 용량을 적용한 것입니다.",
  },
  need: {
    label: "실제 데이터 사용량",
    h2: "일본에서 무제한 데이터가 필요한가요?",
    intro: (
      <>
        하루 약 1 GB 넘게 쓸 때만 필요합니다. 그보다 적다면 고정 용량 요금제가 더 싸고 속도도 느려지지 않습니다. 여행 기간별 용량은{" "}
        <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>일본 eSIM 데이터 요금제(영어)</Link> 가이드에서 계산하고, 이
        페이지는 무제한 요금제만 다룹니다.
      </>
    ),
    headers: ["하루 사용량", "주요 사용 용도", "무제한 필요?", "추천 요금제"],
    bottom: "결론: 하루 약 1 GB를 넘으면 무제한이 낫고, 대부분의 관광 여행은 그보다 적게 씁니다.",
    rows: [
      { dailyUse: "0.5 GB 미만", who: "지도, 열차, 메신저, 사진 몇 장", verdict: "필요 없음", buy: "5~10 GB 고정 요금제" },
      { dailyUse: "0.5~1 GB", who: "여기에 SNS와 매일 사진 업로드", verdict: "대개 불필요", buy: "10~20 GB 고정 요금제" },
      { dailyUse: "1~2 GB", who: "하루 1시간 HD 동영상이나 긴 영상 통화", verdict: "필요", buy: "Simbye 무제한(하루 2 GB까지 고속)" },
      { dailyUse: "2~3 GB", who: "노트북 핫스팟, 원격 근무", verdict: "필요", buy: "Airalo 무제한(하루 3 GB, 테더링 제한 없음)" },
      { dailyUse: "3 GB 초과", who: "휴대폰으로 몇 시간씩 스트리밍", verdict: "필요", buy: "클룩 eSIM(하루 10 GB까지 고속) 또는 Sakura Mobile(휴대폰에서 직접 쓰는 데이터는 하루 제한 없음)" },
    ],
    sources: "하루 고속 데이터 기준과 핫스팟 규정. 하루 사용량은 아래 활동별 표를 바탕으로 한 추정치",
    activityIntro: "자주 하는 활동의 하루, 1주일 사용량(대략):",
    activityHeaders: ["활동", "하루", "1주일"],
    activities: ["구글 지도 길 안내", "메신저(WhatsApp / LINE)", "SNS 둘러보기", "인스타그램 / 사진 업로드", "영상 통화(하루 30분)", "동영상 스트리밍(하루 1시간)"],
    after: (
      <>
        일반적인 관광객(지도 + 메신저 + SNS)은 <strong>1주일에 1~3 GB</strong>를 씁니다. Simbye 10 GB 요금제 {f.simbye10}로 대부분
        충분합니다. 무제한은 매일 동영상을 스트리밍하거나, 몇 시간씩 영상 통화를 하거나, 테더링으로 노트북을 연결해 일할 때만 의미가 있습니다.
      </>
    ),
  },
  picks: {
    label: "추천 순위",
    h2: "일본 무제한 eSIM 순위",
    bestFor: "추천 대상:",
    pros: "장점",
    cons: "단점",
    items: {
      simbye: {
        name: "Simbye 무제한",
        badge: "확인된 무제한 최저 가격",
        summary: `7일 이상 무제한 정가가 가장 쌉니다. 1주일 ${f.simbyeUnl}부터 30일 ${f.simbyeUnl30}까지이며(${f.prices} 확인), 하루 2 GB까지 고속, 이후 1 Mbps입니다. ${f.network("simbye")} 망을 쓰고 테더링을 쓸 수 있습니다. 하루 2 GB를 자주 넘기지 않는다면 1순위입니다.`,
        bestFor: "무제한을 찾는 대부분의 여행자: 모바일 데이터가 끊기지 않고, 하루 2 GB를 넘기는 날이 드문 경우",
        pros: ["7일 이상 무제한 정가 최저", "테더링 가능", "7일, 15일, 30일 요금제"],
        cons: ["하루 2 GB까지 고속, 이후 1 Mbps", "무제한 요금제는 충전 불가", "데이터 전용 — 일본 전화번호, 통화 없음"],
        cta: "Simbye 무제한 보기 →",
      },
      klook: {
        name: "클룩 eSIM 무제한",
        badge: "하루 고속 데이터 최다",
        summary: `클룩 자체 일본 eSIM은 1~30일 무제한 요금제를 팔며, 하루 10 GB까지 고속, 이후 다음 날까지 128 kbps이고 SoftBank 5G 망을 씁니다(클룩 상품 페이지, ${f.terms} 확인). 하루 고속 용량을 공개한 요금제 중 가장 많고, 테더링도 쓸 수 있습니다. 클룩은 날짜와 요금제 기간에 따라 가격을 정하므로 여기에는 싣지 않았습니다.`,
        bestFor: "동영상, 업로드, 핫스팟 등 하루 사용량이 많고, 입장권이나 교통편을 어차피 클룩에서 예매하는 경우",
        pros: ["하루 10 GB까지 고속", "테더링 가능", "1~30일 요금제, 클룩에서 한 번에 결제"],
        cons: ["하루 10 GB 이후 128 kbps", "날짜에 따라 가격이 다름", "데이터 전용 — 일본 전화번호 없음"],
        cta: "클룩 eSIM 보기 →",
      },
      airalo: {
        name: "Airalo 무제한",
        badge: "테더링 제한 없음",
        summary: `7일 ${f.airaloUnl}부터입니다(${f.prices} 확인). 하루 3 GB까지 고속, 이후 24시간이 지나 초기화될 때까지 1 Mbps이고, Airalo는 테더링과 기기 수에 제한이 없다고 밝힙니다. Simbye와 eSIM Go보다 비싸지만 앱과 실시간 채팅 지원이 있습니다.`,
        bestFor: "30일 이내 여행에서 테더링으로 노트북을 연결하고, 지원을 받을 수 있기를 원하는 경우",
        pros: ["하루 3 GB까지 고속", "테더링 제한 표시 없음", "24시간 실시간 채팅 앱"],
        cons: ["1주일 기준 Simbye, eSIM Go보다 비쌈", "하루 3 GB 이후 1 Mbps", "데이터 전용 — 통화, SMS 없음"],
        cta: "Airalo 무제한 보기 →",
      },
      esimgo: {
        name: "eSIM Go 무제한",
        badge: "1일 요금제부터 무제한",
        summary: `7일 ${f.esimgoUnl}부터입니다(${f.prices} 확인). 일본 페이지(${f.terms} 확인)에 따르면 무제한 요금제는 24시간당 1 GB까지 고속, 이후 다음 24시간까지 속도가 제한되며 KDDI와 NTT Docomo 망을 씁니다. 모든 요금제에서 테더링을 쓸 수 있고, Simbye에 없는 1일 무제한 요금제가 있습니다.`,
        bestFor: "1~5일 짧은 여행에서 모바일 데이터가 끊기지 않기를 원하고 하루 1 GB 미만을 쓰는 경우",
        pros: ["1일 요금제부터 무제한", "모든 요금제 테더링 가능", "이 표에서 7일 무제한 가격 2위"],
        cons: ["하루 고속 1 GB뿐", "가장 긴 무제한 요금제가 15일", "데이터 전용 — 일본 전화번호, 통화 없음"],
        cta: "eSIM Go 무제한 보기 →",
      },
      holafly: {
        name: "Holafly",
        badge: "하루 기준 없음",
        summary: `일본 무제한 eSIM으로 가장 잘 알려진 업체로, 휴대폰에서 직접 쓰는 데이터에 하루 기준을 공개하지 않지만(공정사용정책으로 최대 1일 속도 제한 가능) 핫스팟은 하루 1 GB로 제한됩니다. ${f.network("holafly")} 망을 쓰고 짧은 여행 ${f.holaflyFrom}부터 한 달 ${f.holafly30}까지입니다(${f.prices} 확인). Simbye와 eSIM Go보다 비싸고 이 사이트에서 구매 링크를 제공하지 않아 이 순위에 두었습니다.`,
        bestFor: "노트북 테더링 없이 휴대폰만으로 많이 쓰는 경우",
        pros: ["휴대폰에서 직접 쓰는 데이터는 하루 기준 없음", "1~30일 요금제", "출국 전 구매, QR 코드 즉시 발송"],
        cons: ["핫스팟은 구매한 하루당 1 GB", "Simbye, eSIM Go보다 비쌈", "데이터 전용 — 음성 통화 없음"],
        cta: "Airalo 무제한 보기 →",
        note: "Holafly는 이 사이트의 링크로 구매할 수 없어 Airalo를 대안으로 추천합니다.",
      },
      sakura: {
        name: "Sakura Mobile",
        badge: "일본 현지 고객 지원",
        summary: `Sakura Mobile의 무제한 여행용 eSIM은 au/KDDI 망으로 휴대폰에서 직접 쓰는 데이터에 하루 제한이 없고, 핫스팟은 요금제 기간에 따라 30 GB 이하이며, ${f.sakuraUnl}부터 ${f.sakuraUnl30}까지입니다(자사 페이지 기준 세금 포함 7일 ¥5,775, 30일 ¥14,575). 장기 체류를 위한 Docomo 하루 3 GB 요금제도 있습니다. 일본 회사로 영어 전화 지원이 있고, 현지 통화가 필요한 여행자를 위한 음성 옵션이 있는 실물 SIM 요금제도 있습니다.`,
        bestFor: "장기 체류 여행자, 일본 현지의 영어 지원이나 음성 통화 SIM이 필요한 사람",
        pros: ["일본 현지 영어 지원", "무제한(au/KDDI) 또는 하루 3 GB(Docomo) eSIM 요금제", "음성 통화 SIM 요금제", "3일~30일 이상 요금제"],
        cons: ["이 표에서 가장 비싼 무제한 요금제", "핫스팟 한도가 요금제 기간에 따라 다름", "초기 설정이 조금 더 걸림"],
        cta: "Sakura Mobile 무제한 보기 →",
      },
    },
  },
  compare: {
    label: "한눈에 비교",
    h2: "무제한 vs 대용량 고정 요금제: 전체 비교",
    headers: ["항목", "Holafly", "Simbye 무제한", "Sakura Mobile", "Airalo 10 GB"],
    rows: [
      { feature: "데이터 용량", holafly: "무제한", simbye: "무제한", sakura: "무제한 또는 하루 3 GB", airalo: "10 GB(고정 요금제)" },
      { feature: "속도 제한", holafly: "공정사용정책, 최대 1일. 핫스팟 하루 1 GB", simbye: "하루 2 GB까지 고속, 이후 1 Mbps", sakura: "하루 속도 제한 표시 없음. 핫스팟은 요금제별", airalo: "용량을 다 쓰면 데이터 중지" },
      { feature: "통신망", holafly: f.network("holafly"), simbye: f.network("simbye"), sakura: f.network("sakura"), airalo: f.network("airalo") },
      { feature: "음성 통화", holafly: "✗", simbye: "✗", sakura: "SIM 요금제만", airalo: "✗" },
      { feature: "최소 기간", holafly: "1일", simbye: "7일", sakura: "3일", airalo: "3일" },
      { feature: "최저 가격", holafly: f.holaflyFrom, simbye: f.simbyeUnl, sakura: f.sakuraUnl, airalo: f.airaloFrom },
      { feature: "영어 지원", holafly: "24시간 채팅", simbye: "채팅과 이메일", sakura: "이메일(일본)", airalo: "채팅 / 앱" },
    ],
    sources: "각 업체 페이지의 속도 제한, 통신망, 최소 기간 조건",
  },
  cost: {
    label: "비용 계산",
    h2: "무제한과 20 GB, 7일이라면 어느 쪽이 더 싼가요?",
    intro: `7일 기준 가장 싼 무제한 요금제는 ${f.vs7.unlName} ${f.vs7.unl}, 가장 싼 20 GB 요금제는 ${f.vs7.fix20Label} ${f.vs7.fix20}, 10 GB는 ${f.vs7.fix10}입니다. 무제한은 1주일 동안 고속 ${f.vs7.simbyeFull}(하루 2 GB) 후에도 끊기지 않고, 20 GB는 20 GB를 다 쓸 때까지 고속입니다. 30일이라면 가장 싼 무제한이 ${f.vs7.unl30}(${f.vs7.unl30Name}), 20 GB가 ${f.vs7.fix20_30}입니다. 3~30일 비교:`,
    headers: ["여행 기간", "가장 싼 무제한", "하루 가격", "여행 기간 내내 쓸 수 있는 가장 싼 10 GB 이상", "여행 기간 내내 쓸 수 있는 가장 싼 20 GB 이상"],
    bottom: "결론: 3~7일이라면 가장 싼 무제한 요금제가 10~20 GB 요금제와 비슷한 가격이고, 10일 이상이라면 하루 약 1 GB 미만을 쓰는 한 10~20 GB 요금제가 무제한보다 훨씬 쌉니다.",
    sources: "Simbye, eSIM Go, Airalo, Holafly, Sakura Mobile의 정가, 매일 확인",
    simbyeCta: "Simbye 보기 — 무제한 또는 10 GB →",
    ruleIntro: "무제한과 고정 용량 요금제 사이에서 고를 때 다음 기준을 참고하세요:",
    ruleHeaders: ["예상 사용량", "더 나은 선택", "이유"],
    rules: [
      { usage: "5 GB 이하", rec: "Simbye, eSIM Go 또는 Airalo", reason: "어떤 무제한 요금제보다 훨씬 저렴" },
      { usage: "5~10 GB", rec: `Simbye 10 GB(${f.usdAtLeast("simbye", 10)}), eSIM Go 10 GB(${f.usdAtLeast("esimgo", 10)}) 또는 Airalo 10 GB(${f.usdAtLeast("airalo", 10)})`, reason: "일반적인 관광객에게 가격 대비 데이터 용량이 가장 많음" },
      { usage: "10~15 GB", rec: `Simbye 20 GB(${f.usdAtLeast("simbye", 20)}) 또는 Simbye 무제한(7일 ${f.simbyeUnl})`, reason: "1주일보다 길면 대개 더 큰 고정 요금제가 더 저렴" },
      { usage: "15 GB 이상", rec: "하루 고속 데이터 기준으로 고른 무제한 요금제", reason: "하루 2~3 GB 고속이면 충분하고, 그 이상이라면 클룩 eSIM(하루 10 GB) 또는 휴대폰에서 직접 쓰는 데이터에 하루 제한을 두지 않는 Sakura Mobile" },
    ],
    ruleSources: "하루 고속 데이터 기준. 요금제 가격은 매일 확인하는 가격 정보",
    after: `10 GB가 선택 기준입니다. 그보다 적게 쓴다면 고정 요금제가 훨씬 저렴합니다. 그보다 많이 쓴다면 더 비싼 요금제를 사기 전에 더 큰 고정 요금제와 Simbye 무제한 ${f.simbyeUnl}를 비교하세요.`,
  },
  holafly: {
    label: "실제 무제한 이용 조건",
    h2: "Holafly는 일본에서 정말 무제한인가요?",
    paras: [
      <>
        휴대폰에서 직접 쓰는 데이터는 대체로 그렇습니다. 하루 기준을 공개하지 않지만, 일본 페이지에는 공정사용정책으로 최대 1일까지 속도를
        제한할 수 있다고 되어 있습니다. 핫스팟은 아닙니다. 테더링은 구매한 하루당 1 GB(7일 요금제 7 GB, Holafly 일본 페이지,
        2026년 11월 22일)로 제한되므로 노트북을 테더링으로 연결해 쓰기에는 맞지 않습니다({f.terms} 확인).
      </>,
      <>
        통신망 주의점: Holafly는 일본에서 Docomo가 아니라 {f.network("holafly")}를 표시합니다. 두 통신망 모두 도시, 관광지, 주요
        철도 노선에서 잘 연결되고, 지방에서는 Docomo의 통신망이 더 넓습니다. 도쿄, 교토, 오사카, 히로시마, 홋카이도 도시 같은 인기 관광지에서는
        실제 차이가 없습니다.
      </>,
      <>
        <strong>속도는 브랜드가 아니라 사용하는 통신망에 따라 달라집니다.</strong> Sakura Mobile 무제한 요금제는 au(KDDI) 5G 망을
        쓰고, Simbye와 eSIM Go는 그때 가장 신호가 강한 통신사에 연결됩니다.
      </>,
      <>
        휴대폰 사용량을 예측할 수 없고 테더링을 하지 않는다면 Holafly가 맞습니다. 이 사이트에는 Holafly 링크가 없어 대안으로 Airalo
        무제한을 안내합니다. 일반적인 관광에는 필요하지 않습니다. 하루 가격, 통신망, 클룩 eSIM / Simbye와의 비교는{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>Holafly 일본 리뷰(영어)</Link>에 있습니다.
      </>,
    ],
  },
  who: {
    label: "필요한 사람",
    h2: "일본 무제한 eSIM이 필요한 사람",
    items: [
      { title: "매일 동영상을 스트리밍하는 사람", desc: "매일 1시간 이상 넷플릭스나 유튜브를 보는 경우입니다. 넷플릭스는 HD를 1시간 최대 3 GB로 안내하므로 하루 2시간이면 최대 6 GB로, 클룩 eSIM의 10 GB를 빼면 모든 하루 한도를 넘습니다." },
      { title: "화상회의를 하는 원격 근무자", desc: "하루 몇 시간씩 Zoom이나 Teams 회의를 하는 경우입니다. Sakura Mobile은 영상 통화를 1시간 약 480 MB, 원격 근무를 하루 3 GB 이상으로 안내합니다." },
      { title: "매일 업로드하는 콘텐츠 크리에이터", desc: "매일 사진, 릴스, 동영상을 올리는 경우입니다. 다운로드만큼 업로드 속도도 중요하며, Docomo와 SoftBank LTE 모두 업로드 속도가 안정적입니다." },
    ],
  },
  extra: (
    <>
      대부분의 여행에는 무제한이 전혀 필요하지 않습니다. 2주는 대개 10 GB로 충분하며,{" "}
      <Link href="/guides/esim/japan-esim-2-weeks" style={linkStyle}>일본 eSIM 2주(영어)</Link>에서 14일에 필요한 GB를 계산합니다.
      가족 여행이라면 한 휴대폰의 핫스팟으로 아이들 기기까지 연결할 수 있습니다. 데이터 공유와 1인 1 eSIM 비교는{" "}
      <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>가족용 일본 eSIM(영어)</Link>에 있습니다.
    </>
  ),
  students: (
    <>
      여행이 아니라 유학으로 머문다면{" "}
      <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--red)", fontWeight: 600 }}>유학생용 일본 eSIM(1~3개월, 영어)</Link>{" "}
      가이드에서 월 단위 요금제와 무제한 요금제를 비교합니다.
    </>
  ),
  faq: {
    items: [
      {
        q: "일본에서 진짜 무제한 eSIM이 있나요?",
        a: `대부분의 요금제는 아닙니다. 모바일 데이터는 끊기지 않지만 고속 데이터를 다 쓰면 속도가 제한됩니다. eSIM Go는 24시간당 1 GB, Simbye는 하루 2 GB(이후 1 Mbps), Airalo는 하루 3 GB(1 Mbps), 클룩 eSIM은 하루 10 GB(128 kbps), Ubigi는 15일 30 GB 또는 30일 60 GB(2 Mbps) 이후 느려집니다. 휴대폰에서 하루 제한이 없다고 밝힌 것은 Sakura Mobile의 au(KDDI) 무제한 eSIM과 Japan Wireless 5G 무제한(KDDI, "throttle-free in normal use")이고, Holafly는 제한을 공개하지 않지만 공정사용정책으로 최대 1일 속도를 제한할 수 있다고 밝힙니다. 세 곳 모두 핫스팟 데이터에는 한도가 있습니다. ${f.terms}에 각 업체 공식 페이지에서 확인했습니다.`,
      },
      {
        q: "하루 고속 데이터를 다 쓰면 어떻게 되나요?",
        a: `한도가 초기화될 때까지 데이터는 느린 속도로 계속 쓸 수 있습니다. Simbye와 Airalo는 1 Mbps, 클룩 eSIM은 128 kbps, eSIM Go는 공개되지 않은 속도로 제한되고 24시간 뒤 고속으로 돌아옵니다(Airalo는 자정이 아니라 eSIM 개통 시점 기준). Ubigi는 요금제 전체 한도라 남은 기간 2 Mbps입니다. Airalo는 1 Mbps에서도 메시지, 간단한 웹페이지, 지도, 저화질 영상 통화가 된다고 밝힙니다(${f.terms} 확인).`,
      },
      {
        q: "무제한과 20 GB, 7일이라면 어느 쪽이 더 싼가요?",
        a: `7일 기준 가장 싼 무제한 요금제는 ${f.vs7.unlName} ${f.vs7.unl}, 가장 싼 20 GB 요금제는 ${f.vs7.fix20Label} ${f.vs7.fix20}, 10 GB는 ${f.vs7.fix10}입니다. Simbye 무제한은 하루 2 GB까지 고속(1주일 ${f.vs7.simbyeFull}), 이후 1 Mbps이고, 20 GB 요금제는 20 GB를 다 쓸 때까지 고속입니다. 30일이라면 가장 싼 무제한 ${f.vs7.unl30}, 20 GB ${f.vs7.fix20_30}입니다(정가 ${f.prices} 확인).`,
      },
      {
        q: "일본 무제한 eSIM으로 테더링을 쓸 수 있나요?",
        a: `네, 여기서 비교한 모든 요금제에서 쓸 수 있지만 한도가 다릅니다. Airalo는 테더링과 기기 수에 제한이 없다고 밝히지만 핫스팟 데이터도 하루 3 GB 고속 용량에 포함됩니다. 클룩 eSIM, Simbye, eSIM Go, Ubigi는 테더링을 허용하고, Holafly와 Japan Wireless는 요금제 하루당 고속 핫스팟 1 GB까지이며, Sakura Mobile은 요금제 기간에 따라 핫스팟을 30 GB 이하로 제한합니다. 노트북에는 클룩 eSIM(하루 10 GB)이나 Airalo가 더 안전한 선택입니다(${f.terms} 확인).`,
      },
      {
        q: "일본 무제한 eSIM은 어느 통신망을 쓰나요?",
        a: "일본 통신사 망을 쓰며, 업체마다 다릅니다. 클룩 무제한 eSIM은 SoftBank 5G, Sakura Mobile과 Japan Wireless는 au(KDDI) 5G, Holafly는 KDDI와 SoftBank, Airalo는 SoftBank, eSIM Go는 KDDI와 NTT Docomo이고, Simbye와 Ubigi는 KDDI, NTT Docomo, SoftBank를 표시합니다(Simbye는 Rakuten Mobile 추가). 모두 도쿄, 교토, 오사카와 주요 철도 노선에서 사용할 수 있고, 지방에서는 Docomo의 통신망이 가장 넓습니다.",
      },
    ],
  },
  related: [
    { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
    { href: "/guides/esim/holafly-japan-review", title: "Holafly 일본 eSIM 리뷰 2026: 하루 가격과 통신망(영어)" },
    { href: "/guides/esim/cheapest-esim-japan", title: "가장 싼 일본 eSIM 2026: 저가 추천(영어)" },
    { href: "/ko/guides/esim/sakura-mobile-review", title: "사쿠라 모바일 후기 2026: eSIM·SIM 카드 가격, 믿을 만할까?" },
  ],
  banner: {
    title: "일본 eSIM 전체 비교",
    desc: "Simbye, Holafly, Airalo, eSIM Go, Sakura Mobile의 가격, 속도, 기능을 전체 비교 가이드에서 확인하세요.",
    cta: "eSIM 전체 비교 보기 →",
  },
  productDesc: "일본 무제한 eSIM: 하루 2 GB까지 고속, 이후 1 Mbps, 7일, 15일, 30일 요금제.",
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/ko/guides/esim/japan-esim-unlimited") } });

export default function KoJapanEsimUnlimitedPage({ updated }: { updated: PageUpdated }) {
  return <EsimUnlimitedIntl locale="ko" makeCopy={ko} updated={updated} />;
}
