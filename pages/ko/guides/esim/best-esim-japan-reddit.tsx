import EsimRedditIntl, { inlineLink, type RedditCopy, type RedditFigures, type SourceLinks } from "../../../../components/EsimRedditIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/**
 * Korean edition of /guides/esim/best-esim-japan-reddit (task jtk-20261220-TR02). Layout and
 * every figure: components/EsimRedditIntl.tsx. This file holds the Korean words only — the
 * English page's sections in order, no fact, quotation or first-hand claim added. Reddit is
 * summarised as the English page summarises it; no post is quoted.
 *
 * Title: "일본 eSIM 추천 후기" (Naver / Google Korea), with 레딧(Reddit) and 일본 eSIM 비교 in the
 * body and FAQ.
 */

const EN = "(영어)";

const make = (f: RedditFigures, s: SourceLinks): RedditCopy => {
  const g1 = f.oneGb.map((x) => `${x.name} ${x.price}`).join(", ");
  const og = (id: "simbye" | "airalo" | "holafly" | "esimgo") => {
    const o = f.oneGbAndUnlimited(id);
    const parts: string[] = [];
    if (o.gb) parts.push(`1 GB ${o.gb}`);
    if (o.unl) parts.push(`무제한 ${o.unl}(${o.unlDays})`);
    return parts.length ? parts.join(", ") : "아래 표 참고";
  };
  const simbyeName = f.simbyeCheapestWeek ? "Simbye — 추천" : "Simbye";
  /** "$10.00 (무제한 / 3일)" -> "무제한 / 3일 $10.00", so it can sit inside parentheses. */
  const unlPlain = (id: "airalo" | "holafly") => {
    const s = f.unlFrom(id);
    const m = s.match(/^(\S+) \((.+)\)$/);
    return m ? `${m[2]} ${m[1]}` : s;
  };
  return {
    title: "일본 eSIM 추천 후기 2026: 레딧(Reddit)에서 꼽는 8곳 가격 비교",
    h1: "일본 eSIM 추천 후기 2026: 레딧(Reddit)에서 꼽는 8곳 가격 비교",
    desc: `일본 eSIM 추천 후기를 레딧(Reddit)에서 자주 나오는 Airalo·Holafly·eSIM Go 기준으로 가격 확인. 1 GB는 ${g1}. 무제한 속도 제한도 비교.`,
    crumbs: { best: "일본 eSIM 추천", current: "레딧 추천 후기" },
    itemList: { name: "상황별 일본 eSIM 추천", description: "여행 유형별로 어떤 일본 eSIM을 사면 되는지 정리했습니다." },
    eyebrow: (u) => `업데이트 ${u}`,
    heroSubtitle: (
      <>
        레딧(Reddit)의 일본 eSIM 글에서 반복해서 거론되는 곳은 Airalo({og("airalo")}), Holafly({og("holafly")}, 무제한 전용),
        eSIM Go({og("esimgo")}) 세 곳입니다. 저희가 추천하는 Simbye는 {og("simbye")}입니다. 모두 각 업체의 정가이며, 확인일은{" "}
        {f.dates.prices}입니다.
      </>
    ),
    badges: (u) => [`업데이트 ${u}`, "조언을 현재 가격과 대조", "공식 가격 매일 확인"],
    intro: [
      <>
        레딧(r/JapanTravel, r/JapanTravelTips)에서 반복되는 조언을 기준으로 보면, 일본 eSIM은 데이터 사용량에 따라 선택이 달라집니다. 하루 1 GB
        미만이면{" "}
        <strong>Simbye</strong>
        {f.simbye7 ? ` ${f.simbye7.name} ${f.simbye7.price}` : ` ${f.from("simbye")}부터`}나 <strong>Saily</strong> 1 GB / 7일{" "}
        {f.saily.gb1d7} 같은 소용량 요금제를, 영상이나 테더링을 쓴다면 7일 무제한 요금제를 고르면 됩니다. 7일 무제한은{" "}
        {f.simbye7Unl ? `${f.simbye7Unl}(Simbye)` : "아래 표의 가격"}
        {f.airalo7Unl ? ` 또는 ${f.airalo7Unl}(Airalo)` : ""}부터입니다. 일본 전화번호가 필요하다면 <strong>Sakura Mobile</strong>의 Voice +
        Data eSIM이 전화번호를 제공합니다. 가격은 모두 각 업체의 7일 요금제 정가이며, 마지막 확인일은 {f.dates.r02}입니다.
      </>,
      <>
        <strong>Airalo</strong>는{" "}
        {f.airalo7 ? `${f.airalo7.name} ${f.airalo7.price}` : `${f.from("airalo")}부터`}이고 SoftBank 망을 사용합니다.{" "}
        <strong>클룩 eSIM</strong>은 SoftBank 5G 또는 IIJ(docomo) 망을 사용하며, 여행의 다른 예약을 이미 클룩에서 했다면 함께 결제하기
        편합니다. 1 GB 최저가 요금제 기준으로 7일·15일 비교표 상단의 모바일 데이터 전용 eSIM 세 곳은 {g1}입니다(각 업체 정가,{" "}
        {f.dates.prices} 확인).
      </>,
      <>
        현재 가격 기준으로 가장 저렴한 7일 무제한은{" "}
        <strong>
          {f.weekUnlimited ? `${f.weekUnlimited.provider} ${f.weekUnlimited.price}(${f.weekUnlimited.name})` : "아래 표에 있습니다"}
        </strong>
        이고, 용량과 관계없이 가장 저렴한 일본 eSIM은{" "}
        <strong>
          {f.siteCheapest ? `${f.siteCheapest.provider}의 ${f.siteCheapest.name} ${f.siteCheapest.price}` : "아래 표에 있습니다"}
        </strong>
        입니다. <strong>eSIM Go</strong>는 {f.from("esimgo")}, <strong>Airalo</strong>는 {f.from("airalo")}부터이며, 일본 전화번호가
        필요하다면 이 페이지에서 전화번호를 제공하는 곳은 <strong>Sakura Mobile</strong>뿐입니다. 가격은 모두 각 업체 공식 사이트에서
        확인했으며, 마지막 확인일은 {f.dates.prices}입니다.
      </>,
    ],
    klookCta: "클룩 eSIM 가격 보기 →",
    picks: {
      label: "레딧 추천, 직접 확인",
      h2: "레딧(Reddit)에서는 일본 eSIM으로 어디를 추천할까?",
      intro: (
        <>
          한 브랜드로 정해져 있지 않습니다. 자주 거론되는 곳은 아래 8곳이며, 하루 사용량에 따라 선택이 달라집니다.{" "}
          {f.simbyeCheapestWeek
            ? `가격을 확인한 곳 중 7일 요금제는 소용량과 무제한${f.simbye7Unl ? `(${f.simbye7Unl})` : ""} 모두 Simbye가 가장 저렴합니다.`
            : "가격을 확인한 곳 중 최저 요금은 Simbye가 가장 저렴합니다."}{" "}
          &lsquo;추천 이유&rsquo;와 &lsquo;주의할 점&rsquo;은 모두 각 업체 공식 사이트의 요금제 조건이며, 게시글을 인용한 것이 아닙니다.
        </>
      ),
      headers: ["업체", "추천 이유", "통신망", "7일 가격", "무제한·하루 한도", "주의할 점"],
      rows: {
        simbye: {
          name: simbyeName,
          why: "이 표에서 가장 저렴한 소용량 요금제와 가장 저렴한 7일 무제한",
          cap: "무제한: 하루 2 GB까지 고속, 이후 1 Mbps",
          watch: "모바일 데이터 전용, 일본 번호 없음",
        },
        klook: {
          name: "클룩 eSIM",
          why: "클룩의 입장권·패스·공항 이동과 한 번에 결제",
          network: "SoftBank 5G(일 단위 요금제) / IIJ(Docomo) 4G LTE(총용량 요금제)",
          cap: "무제한: 하루 10 GB까지 고속, 이후 128 kbps",
          watch: "가격이 날짜에 따라 바뀜, 모바일 데이터 전용",
        },
        japanwireless: {
          name: "Japan Wireless eSIM",
          why: "일본 현지 업체의 다국어 지원, 하루 한도 없는 5G 무제한",
          network: "KDDI(5G), IIJmio를 통한 NTT Docomo(4G)",
          price7: `${f.jw7Fixed ? `${f.jw7Fixed.price}(5G ${f.jw7Fixed.gb} GB)` : ""}${f.jw7 ? ` · 무제한 ${f.jw7}` : ""}`,
          cap: "5G 무제한: 하루 한도 없음(극단적인 사용은 공정 사용 관리), 핫스팟 하루 1 GB",
          watch: "7일 무제한은 Simbye나 Airalo보다 비쌈",
        },
        sakura: {
          name: "Sakura Mobile",
          why: "이 중 일본 전화번호를 제공하는 유일한 곳(Voice + Data eSIM)",
          cap: "au 망 무제한, 핫스팟은 7일 요금제당 6 GB",
          watch: "번호는 Voice + Data 요금제에만 있음, 7일 기준 가장 비쌈",
        },
        airalo: {
          name: "Airalo",
          why: "가장 잘 알려진 앱, 출국 전에 설치",
          cap: "무제한: 하루 3 GB까지 고속, 이후 1 Mbps",
          watch: "최저가는 아님, 모바일 데이터 전용",
        },
        ubigi: {
          name: "Ubigi",
          why: "세 통신망 중 하나로 NTT Docomo를 명시, 테더링 포함",
          network: "KDDI, NTT Docomo, SoftBank",
          price7: `${f.ubigi.gb10d7}(10 GB) · 무제한 ${f.ubigi.unl8}(8일)`,
          cap: "무제한: 하루 5 GB까지 고속, 이후 2 Mbps",
          watch: "7일 무제한이 없고 가장 짧은 것이 8일",
        },
        saily: {
          name: "Saily",
          why: "모든 요금제에서 데이터 공유 가능, 무제한은 하루 5 GB까지 고속",
          network: "KDDI, SoftBank",
          price7: `${f.saily.gb1d7}(1 GB) · 무제한 ${f.saily.unl7}`,
          cap: "무제한: 하루 5 GB까지 고속, 이후 최대 1 Mbps",
          watch: "모바일 데이터 전용, 전화번호 옵션은 미국 번호",
        },
        holafly: {
          name: "Holafly",
          why: "무제한 전용이라 남은 용량을 신경 쓸 필요가 없음",
          cap: "휴대폰 사용은 하루 한도 없음, 핫스팟 하루 1 GB",
          watch: "핫스팟 한도, 저희 링크로는 구매 불가",
        },
      },
      note: (
        <>
          마지막 확인: {f.dates.r02}. Saily와 Ubigi는 같은 날 {s.saily("saily.com/esim-japan")}과{" "}
          {s.ubigi("cellulardata.ubigi.com/esim-japan")}에서 확인했고, Simbye, Airalo, Sakura Mobile, Holafly는 매일 가격을 확인하는 각
          업체의 일본 페이지에서 확인했습니다({f.dates.prices}: {s.join(["simbye", "airalo", "sakura", "holafly"])}). Japan Wireless
          eSIM은 {s.jw("japan-wireless.com/esim/choosePlan")}({f.dates.jw}). Airalo와 Simbye의 무제한 속도 조건: {f.dates.speed}.
          클룩: 통신망과 한도는 상품 페이지 기준({f.dates.klook}), 클룩 가격은 날짜에 따라 바뀌어 표시하지 않습니다. 레딧 게시글은 자동으로
          읽을 수 없어 인용한 글이 없습니다.
        </>
      ),
      simbyeCta: `Simbye 일본 eSIM 보기${f.simbye7 ? `(${f.simbye7.price}부터)` : ""} →`,
      jwCta: "Japan Wireless eSIM 요금제 보기 →",
    },
    week: {
      label: "비교",
      h2: "7일·15일 일본 여행에는 어떤 eSIM이 좋을까?",
      intro: (
        <>
          {f.simbyeCheapestWeek
            ? "Simbye입니다. 다섯 곳 중 7일 요금제는 소용량과 무제한 모두 Simbye가 가장 저렴합니다."
            : "다섯 곳 중 최저 요금은 Simbye가 가장 저렴합니다."}{" "}
          일본 전화번호가 필요하다면 Sakura Mobile을, 여행의 다른 예약이 클룩에 있다면 클룩 eSIM을 고르세요.
        </>
      ),
      headers: ["eSIM", "통신망", "7일", "15일", "일본 번호", "테더링", "고르는 이유", "구매"],
      rows: {
        simbye: {
          label: f.simbyeCheapestWeek ? "추천: Simbye" : "Simbye",
          why: f.simbyeCheapestWeek ? "7일 가격이 소용량·무제한 모두 가장 저렴" : "최저 요금이 낮음, 모바일 데이터 전용",
          buy: "Simbye 보기 →",
          phone: "없음(모바일 데이터 전용)",
          tethering: "가능(모든 일본 요금제)",
        },
        airalo: { label: "Airalo", why: "앱으로 쉽게 설치, 최저가는 아님", buy: "Airalo 보기 →", phone: "없음(모바일 데이터 전용)", tethering: "가능(기기가 지원하는 경우)" },
        esimgo: {
          label: "eSIM Go(Breeze)",
          why: "최저 요금이 낮고 통신망에 docomo 포함",
          buy: "eSIM Go 보기 →",
          phone: "없음(모바일 데이터 전용)",
          tethering: "가능(추가 요금 없음)",
        },
        holafly: {
          label: "Holafly",
          why: "무제한 전용, 핫스팟은 하루 1 GB",
          buy: "대신 Airalo 무제한 보기 →",
          phone: "없음(모바일 데이터 전용)",
          tethering: "하루 1 GB까지",
        },
        sakura: {
          label: "Sakura Mobile",
          why: "대용량 요금제, 이 중 일본 번호 요금제가 있는 유일한 곳",
          buy: "Sakura Mobile 보기 →",
          phone: "Voice + Data 요금제만",
          tethering: "가능(요금제 기간별 한도)",
        },
      },
      klook: {
        name: "클룩 eSIM",
        network: "SoftBank 5G(일 단위 요금제) / IIJ(Docomo) 4G LTE(총용량 요금제)",
        phone: "없음(모바일 데이터 전용)",
        tethering: "가능",
        why: "클룩의 입장권·교통과 한 번에 결제",
        buy: "클룩 eSIM 보기 →",
        priceUnknown: "클룩에서 확인",
      },
      note: (
        <>
          마지막 확인: {f.dates.prices}. 가격은 각 업체 일본 페이지에서 정확히 7일 또는 15일인 용량제와 무제한 요금제 중 가장 저렴한
          것입니다: {s.shortlist} 번호와 테더링 조건도 같은 사이트 기준입니다({f.dates.spec}, Simbye는 {f.dates.simbyeSpec}). 클룩 eSIM:
          통신망, 테더링, 번호는 {s.klook("상품 페이지")} 기준({f.dates.klook}), 클룩 가격은 날짜에 따라 바뀌어 표시하지 않습니다.
        </>
      ),
      simbyeCta: `Simbye 일본 eSIM 보기(${f.from("simbye")}부터) →`,
    },
    bookingLead: "일본에 도착하자마자 인터넷 연결하기",
    truly: {
      label: "무제한, 자세히 보기",
      h2: "일본 eSIM 중 진짜 무제한은 어디일까?",
      intro: (
        <>
          Japan Wireless eSIM의 5G 무제한{f.jw7 ? `(7일 ${f.jw7})` : ""}과 Holafly는 휴대폰 사용에 하루 한도가 없다고 명시하지만, 둘 다
          핫스팟은 하루 1 GB로 제한됩니다. 이 밖의 무제한 요금제는 모두 하루 고속 데이터 한도를 다 쓰면 속도가 느려지며, 그 한도는 10 GB(클룩)와
          5 GB(Saily, Ubigi)부터 2 GB(Simbye)까지입니다.
        </>
      ),
      headers: ["무제한 요금제", "하루 고속 데이터", "이후 속도", "핫스팟", "7일"],
      rows: {
        japanwireless: { name: "Japan Wireless eSIM(5G 무제한)", daily: "하루 한도 없음, 극단적으로 많이 쓰는 경우에만 공정 사용 관리", after: "—", hotspot: "하루 1 GB 고속" },
        holafly: { name: "Holafly", daily: "하루 한도 명시 없음", after: "—", hotspot: "하루 1 GB" },
        sakura: { name: "Sakura Mobile(무제한, au)", daily: "하루 한도 명시 없음", after: "—", hotspot: "7일 요금제 전체에 6 GB" },
        klook: { name: "클룩 eSIM", daily: "하루 10 GB", after: "128 kbps", hotspot: "가능" },
        saily: { name: "Saily", daily: "하루 5 GB", after: "최대 1 Mbps", hotspot: "공유 가능" },
        ubigi: { name: "Ubigi", daily: "하루 5 GB", after: "2 Mbps", hotspot: "데이터 공유 가능", week: `${f.ubigi.unl8}(8일)` },
        airalo: { name: "Airalo", daily: "하루 3 GB", after: "1 Mbps", hotspot: "기기와 통신망이 지원하는 경우" },
        simbye: { name: "Simbye", daily: "하루 2 GB", after: "1 Mbps", hotspot: "가능" },
      },
      note: (
        <>
          마지막 확인: {f.dates.r02}(Saily, Ubigi), {f.dates.jw}(Japan Wireless), {f.dates.speed}(Airalo, Simbye 속도 조건),{" "}
          {f.dates.prices}(Holafly, Sakura Mobile, Airalo, Simbye 가격), 클룩 상품 페이지 {f.dates.klook}. 공식 페이지:{" "}
          {s.jw("Japan Wireless")}, {s.src("holafly")}, {s.src("sakura")}, {s.saily("Saily")}, {s.src("airalo")}, {s.src("simbye")}.
          Ubigi의 조건은 {s.ubigiRule("8일 무제한 요금제 페이지")}에 있습니다({f.dates.r02}). 기간별 모든 무제한 요금제는{" "}
          {inlineLink("/ko/guides/esim/japan-esim-unlimited", "일본 eSIM 무제한 추천")}에서 비교했습니다.
        </>
      ),
    },
    phone: {
      label: "전화번호",
      h2: "일본 전화번호가 필요할까?",
      body: (
        <>
          대부분은 필요 없습니다. 모바일 데이터 전용 eSIM으로 지도, 전철, 메신저, 앱 통화를 쓸 수 있고, 한국 번호는 다른 SIM에 그대로 둘 수
          있습니다. 위 8곳 중 일본 번호를 제공하는 곳은 Sakura Mobile뿐이며, Voice + Data eSIM에서 제공합니다. 식당, 병원, 집주인이
          전화나 문자로 연락해야 한다면 일본 번호가 필요합니다. Saily의 전화번호 옵션은 미국 번호이고, Japan Wireless eSIM은 통화는 앱으로만
          가능하고 SMS는 없다고 명시합니다. 자세한 내용과 가격:{" "}
          {inlineLink("/ko/guides/esim/sakura-mobile-review", "사쿠라 모바일 후기")}.
        </>
      ),
    },
    klookVsAiralo: {
      label: "1:1 비교",
      h2: "일본 eSIM, 클룩 eSIM과 Airalo 비교",
      body: (
        <>
          입장권, 패스, 공항 이동을 이미 클룩에서 예약했다면 클룩 eSIM을, 별도 앱을 원한다면 Airalo를 고르세요. Airalo는{" "}
          {f.airalo7 ? `${f.airalo7.name} ${f.airalo7.price}` : `${f.from("airalo")}부터인 요금제`}
          {f.airalo7Unl ? `, 7일 무제한 ${f.airalo7Unl}` : ""}을 SoftBank 망으로 제공하며, 무제한은 하루 3 GB 이후 1 Mbps로 느려집니다.
          클룩은 일 단위 요금제를 SoftBank 5G로, 총용량 요금제를 IIJ(docomo)로 제공하고, 무제한은 하루 10 GB 이후 128 kbps이며 가격은
          날짜에 따라 바뀝니다. 둘 다 모바일 데이터 전용입니다. Airalo 요금제 전체는{" "}
          {inlineLink("/ko/guides/esim/airalo-japan-review", "에어알로 일본 eSIM 후기")}를 보세요.
        </>
      ),
    },
    problems: {
      label: "흔한 문제",
      h2: "일본 eSIM에서 생기는 문제와 피하는 방법은?",
      intro: (
        <>
          대부분의 문제는 세 가지로 정리됩니다. 데이터 용량이 너무 작거나, 일정의 지역에서 통신망이 약하거나, 설치를 너무 늦게 하는
          경우입니다. 아래의 해결 방법은 모두 결제 전에 확인할 수 있는 요금제 조건입니다.
        </>
      ),
      headers: ["문제", "원인", "피하는 방법"],
      rows: [
        {
          problem: "여행 중에 데이터가 떨어짐",
          cause: `가장 작은 요금제는 용량이 작습니다. ${f.simbye7 ? `Simbye의 7일 최소 요금제는 ${f.simbye7.size}` : "최소 요금제는 1 GB부터"}${f.esimgo7 ? `, eSIM Go는 ${f.esimgo7.size}` : ""}입니다.`,
          fix: "지도, 전철, 메신저에는 하루 약 1 GB를 잡고 한 단계 큰 요금제를 사세요. 테더링이나 스트리밍을 한다면 무제한을 고르세요.",
        },
        {
          problem: "‘무제한’인데 느려짐",
          cause:
            "무제한 요금제에는 하루 고속 데이터 한도나 공정 사용 규정이 있습니다. 클룩은 하루 10 GB 이후 128 kbps, eSIM Go의 Unlimited Essential은 하루 한도 이후 감속, Airalo는 공정 사용 정책을 적용합니다.",
          fix: "‘무제한’이라는 말이 아니라 요금제 페이지의 하루 고속 데이터 수치를 확인하세요.",
        },
        {
          problem: "핫스팟 공유가 멈춤",
          cause:
            "Holafly는 공유 데이터를 하루 1 GB로 제한하고, Sakura Mobile 무제한 요금제는 여행 전체에 핫스팟 한도가 하나 있습니다(7일 6 GB, 15일 15 GB).",
          fix: "노트북이나 동행자와 나눠 쓴다면 모든 일본 요금제에 테더링을 명시한 업체를 고르세요. Simbye, 또는 추가 요금 없는 eSIM Go입니다.",
        },
        {
          problem: "도시 외 지역에서 신호가 약함",
          cause: "eSIM은 모두 docomo, au(KDDI), SoftBank 중 하나의 망을 빌려 씁니다. Airalo와 Holafly는 도시에서 가장 강한 SoftBank 중심입니다.",
          fix: "지방 일정이라면 docomo를 명시한 요금제를 고르세요. Simbye, eSIM Go, Sakura Mobile의 하루 3 GB 요금제, 클룩의 IIJ(docomo) 총용량 요금제입니다.",
        },
        {
          problem: "도착 후 설치가 안 됨",
          cause: "설치에는 인터넷 연결이 필요하고, SIM 잠금이 해제되지 않은 휴대폰은 프로필을 받지 않을 수 있습니다.",
          fix: "출국 전에 집의 와이파이로 설치하고 회선은 꺼 두었다가, 일본에 도착하면 데이터 로밍과 함께 켜세요.",
        },
      ],
      note: (
        <>
          마지막 확인: {f.dates.prices}(요금제 용량). 한도, 핫스팟, 통신망 조건은 {s.src("holafly")}, {s.src("sakura")},{" "}
          {s.src("esimgo")}, {s.src("simbye")}, {s.src("airalo")}({f.dates.spec}~{f.dates.simbyeSpec})와 클룩 상품 페이지(
          {f.dates.klook}) 기준입니다. 설정 방법:{" "}
          {inlineLink("/ko/guides/esim/how-to-set-up-esim-japan", "일본 eSIM 설정 방법")}.
        </>
      ),
    },
    readIt: {
      label: "직접 읽어 보기",
      h2: "레딧(Reddit) 글은 어디서 직접 읽을 수 있을까?",
      body: (
        <>
          일본 여행 서브레딧에서 인기순(top)으로 정렬해 보면 됩니다. 이 페이지는 댓글을 인용하지 않고 추천 수를 집계하지도 않습니다. 흔한 일본
          eSIM 조언을 현재 가격과 대조한 내용은 {inlineLink("#claim-check", "아래")}에 있습니다. 아래 검색 링크는 레딧에서 열립니다.
        </>
      ),
      searches: [
        "r/JapanTravelTips: eSIM 인기 글",
        "r/JapanTravel: eSIM 인기 글",
        "r/JapanTravel: 포켓 와이파이와 eSIM",
        "r/eSIM: 일본 관련 글",
      ],
    },
    drift: {
      label: "가격이 바뀌는 이유",
      h2: "예전 eSIM 조언의 가격이 틀릴 수 있는 이유",
      paras: [
        <>
          커뮤니티 조언은 요금제 가격이 바뀐 뒤에도 그대로 남아 있고, 오래된 댓글의 가격은 거의 수정되지 않습니다. 글에서 본 가격대로
          결정하기 전에 업체의 공식 페이지에서 확인하세요.
        </>,
        <>
          그래서 이 페이지는 업체 순위를 다시 매기지 않습니다. 순위는{" "}
          {inlineLink("/ko/guides/esim/best-esim-japan", "일본 eSIM 추천 비교")}에서 정리했습니다. 이 페이지는 흔한 일본 eSIM 조언 네
          가지를 매일 확인하는 최신 가격과 대조합니다. 조언이 여전히 맞으면 맞다고 쓰고, 가격이 바뀌었다면 그 차이를 보여 줍니다.
        </>,
      ],
    },
    asked: {
      label: "자주 묻는 질문",
      h2: "실제로 많이 검색하는 질문",
      items: [
        {
          q: "일본 eSIM은 어디가 가장 좋을까?",
          a: (
            <>
              저희 추천은 Simbye로, {f.from("simbye")}부터이며 모바일 데이터 전용입니다. eSIM Go는 {f.from("esimgo")}부터, Airalo는{" "}
              {f.from("airalo")}부터이고 Airalo는 SoftBank를 주 통신망으로 쓰며 자체 앱으로 설치합니다. 일본 전화번호가 필요하다면 이 중
              Sakura Mobile만 제공합니다. 이 페이지는 레딧의 조언을 정리한 것이며, 같은 조건(10 GB / 7일, 무제한 / 10일)의 일곱 요금제를
              통신망, 무제한 속도 제한, 테더링, 전화번호와 함께 나란히 비교한 내용은{" "}
              {inlineLink("/ko/guides/esim/best-esim-japan", "일본 eSIM 추천 2026: 가격·통신망 비교")}에 있습니다.
            </>
          ),
        },
        {
          q: "일본 여행에 eSIM이 필요할까?",
          a: (
            <>
              어떤 형태로든 모바일 데이터는 필요하고, 그중 eSIM이 가장 간편합니다. 일본의 공공 와이파이는 역과 체인점 밖에서는
              잘 잡히지 않고, 교통카드 충전, 식당 대기 앱, 전철 환승, Visit Japan Web 등 여행 중 할 일 대부분이 인터넷 연결을 전제로 합니다.
              포켓 와이파이나 실물 SIM도 쓸 수 있지만, eSIM은 출국 전에 설치하고 일본에 도착해서 켜면 됩니다.
            </>
          ),
        },
        {
          q: "일본에서 eSIM을 쓸 수 있을까?",
          a: (
            <>
              네. 일본의 세 통신사 docomo, SoftBank, KDDI(au) 모두 여행용 eSIM 회선을 제공하며, 이 페이지의 모든 업체가 그중 하나의 망을
              씁니다. 사용 가능 여부는 일본이 아니라 휴대전화에 달려 있습니다. 확인해야 할 두 가지는{" "}
              {inlineLink("/guides/esim/does-esim-work-in-japan", `일본에서 eSIM을 쓸 수 있을까${EN}`)}에서 확인하세요. 휴대폰이 eSIM을 지원하지
              않거나 일본 번호가 필요하다면{" "}
              {inlineLink("/guides/esim/japan-sim-card-vs-esim-2026", `일본 eSIM과 SIM 카드 비교${EN}`)}에서 실물 SIM과 월 단위 요금제
              가격을 정리했습니다.
            </>
          ),
        },
        {
          q: "Airalo와 Holafly 중 어디가 더 나을까?",
          a: (
            <>
              현재 가격으로는 대부분의 사람에게 Airalo입니다. Airalo는 {f.from("airalo")}부터 소용량 요금제를 제공하지만 Holafly는 무제한만
              제공하고, Airalo의 최저가 무제한 요금제({unlPlain("airalo")})가 Holafly({unlPlain("holafly")})보다 저렴합니다. Holafly의
              분명한 장점은 남은 데이터 용량을 확인할 필요가 없다는 점이지만, 핫스팟이 하루 1 GB로 제한되며 Airalo에는 이런 핫스팟 제한이
              없습니다. 자세한
              비교: {inlineLink("/guides/esim/airalo-vs-holafly-japan", `일본 Airalo vs Holafly${EN}`)}.
            </>
          ),
        },
        {
          q: "2주 일본 여행에는 데이터가 얼마나 필요할까?",
          a: (
            <>
              지도, 전철, 메신저, 가끔 보는 영상이라면 하루 약 1 GB, 2주에 약 14 GB로 예상하세요. 노트북 테더링이나 스트리밍을 한다면 두 배를
              잡으세요. 현재 가격으로 14일 동안 이만큼 쓸 수 있는 가장 저렴한 요금제는{" "}
              {f.trips[1].allowance
                ? `${f.trips[1].allowance.provider}의 ${f.trips[1].allowance.name} ${f.trips[1].allowance.price}`
                : "아래 표에 있습니다"}
              입니다.{" "}
              {inlineLink("/guides/esim/japan-esim-2-weeks", `2주 일본 eSIM 가이드${EN}`)}에서 같은 계산을 더 자세히 정리했습니다.
            </>
          ),
        },
      ],
    },
    networks: {
      label: "통신망",
      h2: "일본 eSIM은 어느 통신망이 좋을까? docomo, SoftBank, KDDI",
      intro: (
        <>
          도시 외 지역에 간다면 docomo가 유리하고, 도시에서는 세 통신사 모두 품질이 좋습니다. 일본에는 전국 단위 이동통신망이 세 곳 있고,
          여행용 eSIM은 자체 망이 없으며 모두 그중 한두 곳의 망을 빌려 씁니다. 그래서 &lsquo;어떤 eSIM을 고르느냐&rsquo;와 &lsquo;어떤
          통신망을 쓰느냐&rsquo;는 별개의 문제이며,
          가격이 크게 다른 두 eSIM이 같은 전철 안에서 똑같이 작동할 수 있습니다. 아래 내용은 모두 각 업체 공식 사이트에 나온 것으로,{" "}
          {f.dates.spec}에 확인했습니다.
        </>
      ),
      cards: [
        {
          carrier: "docomo",
          what: "도시 외 지역에서 통신 가능 범위가 가장 넓으므로, 지방 일정이라면 찾아야 할 통신망입니다.",
          who: [
            "eSIM Go / Breeze — breezesim.com의 일본 페이지가 지원 통신망으로 NTT docomo를 명시합니다.",
            "Sakura Mobile — 하루 3 GB 요금제가 docomo입니다.",
            "클룩 eSIM — 상품 페이지에 총용량 요금제는 IIJ(Docomo) 4G LTE라고 나와 있습니다.",
          ],
        },
        {
          carrier: "SoftBank",
          what: "도시와 주요 관광 동선에서 강하며, 저렴한 여행자용 eSIM 대부분이 이 망을 씁니다.",
          who: [
            `Airalo — airalo.com은 Moshi Moshi Japan 요금제의 주 통신망으로 Softbank를 표시하고, 이름을 공개하지 않은 통신망 두 곳도 함께 사용합니다(${f.dates.airaloNet} 확인).`,
            "Holafly — 일본 페이지에 KDDI / Softbank라고 나와 있습니다.",
            "클룩 eSIM — 상품 페이지에 일 단위 요금제는 SoftBank 5G라고 나와 있습니다.",
          ],
        },
        {
          carrier: "KDDI(au)",
          what: "세 번째 전국 통신망이며, Sakura Mobile이 무제한 요금제에 쓰는 망입니다.",
          who: ["Sakura Mobile — 무제한 eSIM을 au 5G로 안내합니다.", "Holafly — 일본 페이지 기준 KDDI / Softbank."],
        },
      ],
      footnote: (
        <>
          다만, 정말 외진 산간이나 작은 섬에서는 세 통신망 모두 신호가 약해집니다. docomo의 장점은 실제로 있지만, 통신 가능 범위가 조금
          넓은 정도이고, 커버리지 지도가 완전히 다른 수준은 아닙니다.
        </>
      ),
    },
    trips: {
      label: "여행 기간별",
      h2: "7일, 14일, 30일에는 어떤 eSIM 요금제를 사야 할까?",
      intro: (
        <>
          {f.trips[0].allowance
            ? `1주일이라면 ${f.trips[0].allowance.provider}의 ${f.trips[0].allowance.name} ${f.trips[0].allowance.price}이 가장 저렴한 요금제입니다. `
            : ""}
          실제 결제 금액은 어떤 요금제를 고르느냐로 정해집니다. 지도, 전철, 메신저, 가끔 보는 영상에는 <strong>하루 약 1 GB</strong>를 잡고, 스트리밍이나
          노트북 테더링을 한다면 두 배로 잡으세요. 오른쪽 두 열은 사이트 전체에서 각 여행 기간에 맞는 가장 저렴한 요금제로, 각 업체 공식
          사이트에서 {f.dates.prices}에 확인했습니다.
        </>
      ),
      headers: ["여행 기간", "어떤 여행인가", "필요 데이터", "가장 저렴한 요금제", "가장 저렴한 무제한"],
      rows: [
        { label: "7일", use: "1주일, 도시 한두 곳: 지도, 전철, 메신저, 사진 조금." },
        { label: "14일", use: "2주일, 여러 도시: 이 기간의 여행 일정이 가장 많습니다." },
        { label: "30일", use: "한 달 또는 장기 체류: 1 GB당 가격으로 고르거나 무제한을 보세요." },
      ],
      note: (
        <>
          마지막 확인: {f.dates.prices}, Simbye, Airalo, eSIM Go, Holafly, Sakura Mobile 대상(공식 페이지: {s.src("simbye", "simbye.com")},{" "}
          {s.src("airalo", "airalo.com")}, {s.src("esimgo", "breezesim.com")}, {s.src("holafly", "holafly.com")},{" "}
          {s.src("sakura", "sakuramobile.jp")}). &lsquo;필요 데이터&rsquo;는 하루 약 1 GB를 기준으로 한 대략적인 계산입니다.
        </>
      ),
      after: [
        <>
          표를 볼 때 두 가지를 기억하세요. 여행 기간보다 유효기간이 긴 요금제가 기간에 딱 맞는 요금제보다 저렴한 경우가 많습니다. 같은
          용량이라면 30일 요금제가 7일 요금제보다 싼 경우가 자주 있으니, 기간을 맞추기보다 가격으로 고르세요. 그리고 무제한은 실제 사용량이
          필요 데이터 열보다 훨씬 많을 때만 값어치를 합니다. 7일 여행에서 용량제와 무제한의 차이는 전철표 두어 장 값이므로, 테더링이나
          스트리밍을 할 때만 쓸 만한 금액입니다.
        </>,
        <>
          공항에서 사지 말고 출국 전에 구매하세요. 집의 와이파이로 프로필을 설치해 두고 꺼 두었다가 일본에 도착하면 켜면 됩니다. 설치 방법은{" "}
          {inlineLink("/ko/guides/esim/how-to-set-up-esim-japan", "eSIM 설정 단계별 가이드")}에, 14일 계산은{" "}
          {inlineLink("/guides/esim/japan-esim-2-weeks", `2주 가이드${EN}`)}에 더 자세히 있습니다.
        </>,
      ],
      klookBox: (
        <>
          <strong>구매처 하나 더:</strong> 클룩에서도 자체 일본 eSIM을 제공하며, 상품명은 &ldquo;eSIM Japan | Softbank 5G / IIJ (Docomo) 4G
          LTE&rdquo;입니다. 상품 페이지에는 500 MB~50 GB, 일 단위 요금제와 무제한 요금제(무제한: 하루 10 GB까지 고속, 이후 128 kbps)가 있고,
          SoftBank 5G(일 단위 요금제) / IIJ(Docomo) 4G LTE(총용량 요금제)를 쓰며, 테더링이 가능하고 전화번호는 없습니다. 위 표와 비슷한 데이터 용량의
          요금제를 제공합니다(상품 페이지 {f.dates.klook} 확인). 클룩 가격은 날짜에 따라 바뀌고 확인하지 않은 가격은 싣지 않기 때문에 가격은 적지
          않았습니다.
        </>
      ),
    },
    choose: {
      label: "고르는 방법",
      h2: "무제한 데이터, 전화번호, 테더링이 필요할까?",
      intro: (
        <>
          다음 세 가지를 확인하면 일본 eSIM을 거의 고를 수 있습니다. 표의 내용은 모두 각 업체 공식 사이트나 고객센터에 나온 것으로 {f.dates.spec}에
          확인했습니다. 업체별 차이는 요금제 조건에 있으므로 여기에는 가격을 넣지 않았습니다.
        </>
      ),
      headers: ["업체", "무제한 요금제", "테더링·핫스팟", "일본 전화번호"],
      rows: {
        airalo: { provider: "Airalo", unlimited: "있음, 3~30일", tethering: "기기와 통신망이 지원하는 경우 핫스팟 가능(Airalo 고객센터)", phone: "없음 — 모바일 데이터 전용" },
        holafly: { provider: "Holafly", unlimited: "무제한 전용", tethering: "하루 1 GB까지 공유 가능, 여행 전체 한도는 요금제 기간에 비례", phone: "없음 — 일본 페이지에 현지 전화번호가 없다고 명시" },
        esimgo: { provider: "eSIM Go(Breeze)", unlimited: "있음, 1~15일", tethering: "모든 일본 요금제에 테더링 명시, 추가 요금 없음", phone: "없음 — “SMS와 음성 통화는 포함되지 않으며 데이터 전용”" },
        sakura: { provider: "Sakura Mobile", unlimited: "있음, 3~30일", tethering: "요금제 기간에 따라 핫스팟 한도", phone: "Voice + Data eSIM만, 일본 번호와 국내 통화 포함" },
        simbye: { provider: "Simbye", unlimited: "있음, 7~30일", tethering: "가능(모든 일본 요금제)", phone: "없음 — 모바일 데이터 전용" },
        klook: { provider: "클룩 일본 eSIM", unlimited: "500 MB~50 GB, 일 단위 요금제와 무제한 요금제(무제한: 하루 10 GB까지 고속, 이후 128 kbps)", tethering: "가능", phone: "없음 — 모바일 데이터 전용" },
      },
      paras: [
        <>
          <strong>무제한인가, 용량제인가?</strong> 일반적인 여행에는 용량제가 더 저렴하며, &lsquo;무제한&rsquo; 요금제 중 사용량을 전혀
          제한하지 않는 것은 없습니다. Holafly는 핫스팟을 제한하고, eSIM Go의 Unlimited Essential은 하루 고속 데이터 한도를 다 쓰면 속도가 느려지며, Airalo는
          공정 사용 정책을 적용하고, Sakura Mobile은 요금제 기간에 따라 핫스팟을 제한합니다. 무제한은 속도 제한이 없어서가 아니라 남은
          데이터 용량을 신경 쓰지 않아도 되기 때문에 선택하는 것입니다.
        </>,
        <>
          <strong>전화번호가 필요한가?</strong> 일본 번호로 SMS를 받거나 전화를 받아야 할 때만 필요합니다. 식당 예약 확인이나 병원·집주인과의
          연락 같은 경우입니다. 이 페이지의 업체 중 일본 번호와 국내 통화가 포함된 Voice + Data eSIM을 제공하는 곳은 Sakura Mobile뿐이며,
          클룩을 포함한 나머지는 모두 모바일 데이터 전용이라 한국 번호는 다른 SIM에 그대로 둡니다.
        </>,
        <>
          <strong>테더링을 할 것인가?</strong> 노트북이나 동행자의 기기와 인터넷을 공유한다면 표시 가격보다 핫스팟 조건이 더 중요합니다. 먼저
          Holafly의 하루 1 GB 공유 한도를 확인하세요.
        </>,
        <>
          이 페이지는 흔한 조언을 가격과 대조합니다. 모든 무제한 요금제의 가격과 하루 한도는{" "}
          {inlineLink("/ko/guides/esim/japan-esim-unlimited", "일본 eSIM 무제한 추천")}, 용량별 최저가는{" "}
          {inlineLink("/guides/esim/cheapest-esim-japan", `일본에서 가장 싼 eSIM${EN}`)}, 여럿이 연결 하나를 나눠 쓴다면{" "}
          {inlineLink("/ko/guides/esim/best-pocket-wifi-japan", "일본 포켓와이파이 대여 비교")}를 보세요.
        </>,
      ],
    },
    device: {
      label: "결제 전에",
      h2: "휴대폰이 eSIM을 지원하는지, SIM 잠금이 해제되어 있는지 확인하기",
      intro: (
        <>
          조건은 두 가지이고 각각 1분이면 확인할 수 있으며, 둘 중 하나라도 맞지 않으면 이 페이지의 나머지 내용은 소용이 없습니다. 공항
          입국장에서가 아니라 결제 전에 확인하세요.
        </>
      ),
      steps: [
        {
          title: "휴대폰에 eSIM 기능이 있나?",
          desc: (
            <>
              아이폰은 설정 → 일반 → 정보 맨 아래에 <strong>EID</strong> 항목이 있으면 eSIM을 지원합니다. 아이폰 XS(2018년) 이후 모든
          모델이 해당되지만, 중국 본토에서 산 아이폰은 eSIM이 없습니다. 안드로이드는 &lsquo;휴대전화 정보&rsquo; 화면에서 같은 EID를 확인할
              수 있습니다.
            </>
          ),
        },
        {
          title: "SIM 잠금이 해제되어 있나?",
          desc: (
            <>
              통신사 SIM 잠금이 해제되지 않은 휴대폰은 두 번째 eSIM을 설치하지 못할 수 있으며, 이는 eSIM 업체가 아니라 가입한 통신사에 문의해야
              하는 문제입니다. 그러니 공항 입국장이 아니라 출국 전에 문의하세요. 미국에서 판매된 아이폰 14 이후 모델은 eSIM 전용이고 잠금
              해제 상태로 판매되므로 따로 할 일이 없습니다.
            </>
          ),
        },
      ],
      after: (
        <>
          두 가지 확인 방법을 화면과 함께 정리한 글:{" "}
          {inlineLink("/guides/esim/does-esim-work-in-japan", `일본에서 eSIM을 쓸 수 있을까${EN}`)}, 아이폰으로 여행한다면{" "}
          {inlineLink("/guides/esim/japan-esim-iphone", `아이폰용 가이드${EN}`)}도 보세요.
        </>
      ),
    },
    airalo: {
      label: "무난한 기본 선택",
      h2: "레딧(Reddit)에서 보는 Airalo, 일본에서 쓸 만할까?",
      paras: [
        <>
          사용하기 쉬운 기본 선택이지만, 최저가는 아닙니다. 정가 기준으로{" "}
          {f.airalo7 ? `Airalo ${f.airalo7.name}이 ${f.airalo7.price}` : ""}
          {f.simbye7 ? `으로 Simbye ${f.simbye7.name} ${f.simbye7.price}보다 비쌉니다` : ""}({f.dates.prices} 확인). 무제한 요금제는 하루
          3 GB 이후 1 Mbps로 느려집니다. 일본 요금제는 출국 전에 Airalo 앱으로 설치하고 도착 후 켜면 되며, 일본 페이지에 주 통신망으로 SoftBank가
          나와 있습니다. 최저 요금이 {f.fromLabel("airalo")}이라, 가장 저렴하지는 않아도 부담 없이 시작할 수 있습니다.
        </>,
        <>
          알아 둘 한계: Airalo는 모바일 데이터 전용으로 음성 통화와 일본 전화번호가 없습니다. 현지 번호가 필요하다면 Sakura Mobile의 Voice
          + Data eSIM이 번호를 제공합니다.{" "}
          {inlineLink("/ko/guides/esim/sakura-mobile-review", "사쿠라 모바일 후기")}를 보세요.
        </>,
      ],
      cta: "Airalo 일본 eSIM 보기 →",
    },
    holafly: {
      label: "무제한 데이터라면",
      h2: "무제한 데이터라면: Holafly",
      paras: [
        <>Holafly는 무제한 요금제만 제공한다는 점이 장점입니다. 가격이 정해져 있고, 바쁜 여행 중에 남은 용량을 볼 필요가 없습니다.</>,
        <>
          가격 변화: Holafly는 더 이상 일본 무제한 요금제 중 가장 저렴한 선택이 아닙니다. 가장 저렴한 무제한 요금제가{" "}
          {f.unlFrom("holafly")}으로, eSIM Go {f.unlFrom("esimgo")}, Airalo {f.unlFrom("airalo")}보다 비쌉니다. 노트북 테더링이나 동행자와
          공유할 계획이라면 하루 1 GB 핫스팟 한도도 확인하세요. Holafly가 쓰는 SoftBank 망은 도시 외 지역에서 Docomo보다 통신 가능 범위가 조금 좁습니다.
        </>,
      ],
      cta: "Airalo 무제한 eSIM 보기 →",
      note: (
        <>
          Holafly는 저희 링크로 구매할 수 없습니다. 대안으로 Airalo를 권합니다. 요금제 조건은{" "}
          {inlineLink("/guides/esim/holafly-japan-review", `Holafly 일본 리뷰${EN}`)}에 자세히 있습니다.
        </>
      ),
    },
    esimgo: {
      label: "저예산 선택",
      h2: "저예산 선택: eSIM Go",
      paras: [
        <>
          eSIM Go(소비자용 브랜드 Breeze)는 최저 요금이 {f.fromLabel("esimgo")}로 Airalo보다 저렴하고, breezesim.com의 일본 페이지에는 지원
          통신망으로 NTT docomo가 나와 있습니다({f.dates.spec} 확인). docomo는 도시 외 지역에서 통신 가능 범위가 가장 넓은 통신망입니다.
        </>,
        <>
          지도와 메신저가 주로 필요한 1~2주 여행이라면, 낮은 최저 요금과 docomo 망이라는 조합이 eSIM Go를 선택할 이유입니다. 일본 전화번호가
          필요하거나 한 달 이상 머문다면 Sakura Mobile을 보세요.
        </>,
      ],
      cta: "eSIM Go 일본 보기 →",
    },
    simbye: {
      label: "추천",
      h2: "왜 일본 eSIM으로 Simbye를 추천할까?",
      body: (
        <>
          가격을 비교한 결과입니다. 최저 요금이 {f.fromLabel("simbye")}로 eSIM Go의 {f.fromLabel("esimgo")}보다 저렴하고, 가격 정보에는{" "}
          {f.network("simbye")}이 이용 통신망으로 나와 있습니다. 모바일 데이터 전용이며 일본 번호는 없습니다.{" "}
          {inlineLink("/guides/esim/simbye-japan-review", `Simbye 자세히${EN} →`)}
        </>
      ),
      offer: {
        label: "Simbye 할인:",
        text: "코드 {code}을 입력하면 모든 eSIM 요금제가 {percent}% 할인됩니다. {plan} 요금제는 정가 {list}, 코드 적용 시 {price}입니다.",
        cta: "Simbye eSIM 보기 →",
      },
    },
    claims: {
      label: "조언 확인",
      h2: "흔한 조언 네 가지, 직접 확인",
      items: [
        {
          q: "조언: 출국 전에 Airalo를 사라. 지금도 기본 선택으로 맞을까?",
          a: `맞는 조언이지만 가격 면에서 한 가지 수정이 필요합니다. Airalo는 SoftBank를 주 통신망으로 쓰고 자체 iOS 앱으로 설치합니다. 다만 저렴한 선택은 아닙니다. Airalo는 ${f.from("airalo")}부터이고 eSIM Go는 ${f.from("esimgo")}, Simbye는 ${f.from("simbye")}부터입니다. 가격이 아니라 앱과 고객 지원을 보고 Airalo를 고르세요.`,
        },
        {
          q: "조언: 무제한이라면 Holafly. 지금 가격으로도 그럴까?",
          a: `가격만 보면 그렇지 않습니다. Holafly의 가장 저렴한 무제한 요금제는 ${f.unlFrom("holafly")}이고, Airalo는 ${f.unlFrom("airalo")}, eSIM Go는 ${f.unlFrom("esimgo")}입니다. 핫스팟도 하루 1 GB로 제한되므로 테더링을 한다면 중요합니다.`,
        },
        {
          q: "조언: 무제한은 진짜 무제한이다. 약관에는 뭐라고 되어 있을까?",
          a: "절대적인 상한은 없지만, 고속 데이터를 전혀 제한 없이 제공하는 업체는 없습니다. Holafly는 핫스팟을 하루 1 GB로 제한합니다. eSIM Go의 무제한은 \"Unlimited Essential\"로 하루 고속 데이터 한도를 다 쓰면 속도가 느려집니다. Airalo는 공정 사용 정책을 적용합니다. Sakura Mobile은 휴대폰 사용은 무제한이지만 요금제 기간에 따라 핫스팟을 제한합니다. ‘무제한’이라는 말이 아니라 가입하려는 요금제의 이용약관을 확인하세요.",
        },
        {
          q: "조언: 지방에 간다면 docomo. 통신망 선택이 중요할까?",
          a: "방향은 맞습니다. Docomo는 지방에서 통신 가능 범위가 가장 넓으며, eSIM Go와 Sakura Mobile 모두 docomo 망을 씁니다. Holafly는 SoftBank/KDDI, Airalo는 SoftBank를 주 통신망으로 쓰며(일본 페이지에 이름이 없는 망 두 곳 추가), 도시와 주요 관광 동선에서는 아주 좋습니다. 정말 외진 산간이나 작은 섬에서는 어느 업체를 고르든 신호가 약해집니다.",
        },
      ],
    },
    verdict: {
      label: "결론",
      h2: "결론",
      paras: [
        <>
          모바일 데이터만 필요한 일본 여행이라면 <strong>Simbye를 추천</strong>합니다. {f.from("simbye")}부터입니다.{" "}
          <strong>Airalo</strong>는 설치가 쉬운 무난한 기본 선택이지만, 최저가는 아닙니다.
        </>,
        <>
          다만 예외가 되는 경우와 한 가지 바로잡을 점이 있습니다. 예산이 빠듯하거나 여행이 짧다면 {f.from("esimgo")}부터인 eSIM Go가 저렴합니다.
          한 달 넘게 머물거나 일본 전화번호가 필요하다면 Sakura Mobile을 보세요. 그리고 &lsquo;무제한이라면 당연히 Holafly&rsquo;라는 조언을 봤다면,
          결정하기 전에 가격을 확인하세요. 지금은 Airalo와 eSIM Go의 무제한 요금제가 더 저렴합니다.
        </>,
        <>
          어느 곳을 고르든 <strong>출국 전에 사세요</strong>. eSIM은 집의 와이파이로 설치할 수 있지만, 공항 카운터는 줄을 서야 하고 영업
          시간이 항공편 시간과 맞아야 합니다.
        </>,
        <>
          입장권, 패스, 공항 이동 등 여행의 다른 예약을 이미 클룩에서 했다면, 같은 결제에서 eSIM도 사는 것이 도착하자마자 인터넷을 쓰는 가장
          간단한 방법입니다. 위 업체들과 비슷한 데이터 용량의 요금제를 제공하지만, 확인된 가격이 없어 순위에는 넣지 않았습니다.
        </>,
      ],
      airaloCta: "Airalo 일본 eSIM 보기 →",
    },
    compare: {
      label: "비교",
      h2: "다섯 곳 한눈에 비교",
      headers: ["업체", "최저 요금", "데이터", "통신망", "평가"],
      rows: {
        airalo: { price: `${f.from("airalo")}부터`, data: "1~20 GB, 무제한", verdict: "무난한 기본 선택, 최저가는 아님" },
        holafly: { price: `${f.from("holafly")}부터`, data: "무제한 전용", verdict: "더 이상 가장 저렴한 무제한이 아님" },
        esimgo: { price: `${f.from("esimgo")}부터`, data: "1~100 GB, 무제한", verdict: "Airalo, Holafly보다 저렴하게 시작" },
        sakura: { price: `${f.from("sakura")}부터`, data: "9~90 GB, 무제한", verdict: "장기 체류 또는 일본 번호" },
        simbye: { price: `${f.from("simbye")}부터`, data: "1~50 GB, 무제한", verdict: "추천, 이 비교에서 가장 저렴한 요금부터 시작" },
      },
      klook: {
        name: "클룩 일본 eSIM",
        data: "500 MB~50 GB, 일 단위 요금제와 무제한 요금제(무제한: 하루 10 GB까지 고속, 이후 128 kbps)",
        network: "SoftBank 5G(일 단위 요금제) / IIJ(Docomo) 4G LTE(총용량 요금제)",
        verdict: "순위 제외: 클룩 가격은 날짜에 따라 바뀝니다.",
        open: "보기 →",
        priceUnknown: "클룩에서 확인",
      },
      note: (
        <>
          가격은 각 업체의 가장 저렴한 요금제로, 공식 사이트에서 {f.dates.prices}에 확인했습니다. 클룩은 고르는 날짜와 요금제에 따라 가격이
          바뀌어 가격을 적지 않았고, 다른 업체와 순위를 매기지 않았습니다. 데이터 용량대와 통신망은 상품 페이지에 나온 내용으로{" "}
          {f.dates.klook}에 확인했습니다.
        </>
      ),
    },
    faq: {
      items: [
        {
          q: "레딧(Reddit)에서는 일본 eSIM으로 어디를 추천하나요?",
          a: `레딧에 공식 순위는 없습니다. 일본 eSIM 글에서 반복되는 조언은 적게 쓰면 소용량 요금제, 영상이나 테더링을 쓰면 무제한, 일본 번호가 필요할 때만 Sakura Mobile을 사라는 것입니다. 각 업체의 7일 정가(${f.dates.r02} 확인)로 비교하면 두 조건 모두 Simbye가 가장 저렴합니다. ${f.simbye7 ? `${f.simbye7.name} ${f.simbye7.price}` : `${f.from("simbye")}부터`}${f.simbye7Unl ? `, 7일 무제한 ${f.simbye7Unl}` : ""}입니다. Saily는 1 GB / 7일 ${f.saily.gb1d7}, Airalo는 ${f.airalo7 ? `${f.airalo7.name} ${f.airalo7.price}` : `${f.from("airalo")}부터`}${f.jw7 ? `, Japan Wireless eSIM은 5G 무제한 7일 ${f.jw7}` : ""}입니다.`,
        },
        {
          q: "일본 eSIM, 클룩 eSIM과 Airalo 중 어디가 좋나요?",
          a: `여행의 다른 예약이 이미 클룩에 있다면 클룩 eSIM, 별도 앱을 원한다면 Airalo입니다. 클룩은 일 단위 요금제를 SoftBank 5G로, 총용량 요금제를 IIJ(docomo)로 제공하며, 무제한은 하루 10 GB 이후 128 kbps입니다(상품 페이지 ${f.dates.klook} 확인). 가격은 날짜에 따라 바뀝니다. Airalo는 ${f.airalo7 ? `${f.airalo7.name} ${f.airalo7.price}` : `${f.from("airalo")}부터`}로 SoftBank 망을 쓰고, 무제한은 하루 3 GB 이후 1 Mbps로 느려집니다. 둘 다 모바일 데이터 전용입니다.`,
        },
        {
          q: "일본 eSIM은 어느 통신망이 가장 좋나요?",
          a: `도시 외 지역에 간다면 docomo입니다. 지방에서 통신 가능 범위가 가장 넓습니다. SoftBank와 au(KDDI)는 도시와 주요 관광 동선에서 강합니다. Simbye, eSIM Go, Sakura Mobile의 하루 3 GB 요금제, 클룩의 총용량 요금제가 docomo를 명시하고, Airalo는 SoftBank를 주 통신망으로, Holafly는 KDDI / SoftBank를 표시합니다(각 업체 공식 페이지, ${f.dates.spec}~${f.dates.airaloNet} 확인).`,
        },
        {
          q: "일본 eSIM 중 진짜 무제한은 어디인가요?",
          a: `Japan Wireless eSIM의 5G 무제한과 Holafly는 휴대폰 사용에 하루 한도가 없다고 명시하지만, 둘 다 핫스팟은 하루 1 GB로 제한됩니다. 나머지는 하루 고속 데이터 한도를 다 쓰면 속도가 느려집니다. 클룩은 10 GB, Saily와 Ubigi는 5 GB, Airalo는 3 GB, Simbye는 2 GB 이후입니다(각 업체 약관, ${f.dates.speed}~${f.dates.r02} 확인). 지도, 전철, 메신저에는 하루 약 1 GB면 되므로 대부분의 여행에는 무제한이 필요 없습니다.`,
        },
        {
          q: "일본 여행에 일본 전화번호가 필요한가요?",
          a: "대부분은 아니요. 모바일 데이터 전용 eSIM으로 지도, 전철, 메신저, 앱 통화를 쓸 수 있고, 한국 번호는 다른 SIM에 그대로 둡니다. 식당, 병원, 집주인이 전화나 문자로 연락해야 할 때만 일본 번호가 필요합니다. 이 페이지의 업체 중에서는 Sakura Mobile만 Voice + Data eSIM으로 번호를 제공합니다.",
        },
      ],
    },
    related: [
      { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
      { href: "/ko/guides/esim/japan-esim-unlimited", title: "일본 eSIM 무제한 추천 2026: 하루 가격과 실제 속도 제한" },
      { href: "/ko/guides/esim/japan-esim-price-tracker", title: "일본 eSIM 가격 비교 2026: 1 GB당 가격과 하루 가격" },
      { href: "/ko/guides/esim/airalo-japan-review", title: "에어알로(Airalo) 일본 eSIM 후기 2026: 요금·통신망·설정" },
      { href: "/guides/esim/cheapest-esim-japan", title: `일본에서 가장 싼 eSIM 2026: 저예산 추천${EN}` },
      { href: "/guides/esim/airalo-vs-holafly-japan", title: `일본에서 Airalo vs Holafly: 어느 eSIM이 더 나을까?${EN}` },
      { href: "/guides/esim/japan-esim-2-weeks", title: `일본 eSIM 2주: 데이터는 얼마나 필요할까?${EN}` },
      { href: "/ko/guides/esim/how-to-set-up-esim-japan", title: "일본 eSIM 설정 방법 2026: 구매, 설치, 개통 5단계" },
    ],
    banner: {
      title: "설치가 쉬운 기본 선택을 원한다면",
      desc: `Airalo는 출국 전에 자체 앱으로 설치할 수 있으며, 요금은 ${f.fromLabel("airalo")}부터입니다. 최저가는 아니며, Simbye는 ${f.from("simbye")}부터입니다.`,
      cta: "Airalo 일본 eSIM 보기 →",
    },
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/ko/guides/esim/best-esim-japan-reddit") } });

export default function KoBestEsimJapanRedditPage({ updated }: { updated: PageUpdated }) {
  return <EsimRedditIntl locale="ko" makeCopy={make} updated={updated} />;
}
