import Link from "next/link";
import EsimPriceTrackerIntl, { CSV, linkCls, type TrackerCopy, type TrackerFigures } from "../../../../components/EsimPriceTrackerIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Korean edition of /guides/esim/japan-esim-price-tracker (task jtk-20261216-TR03). Same sections,
 * tables, FAQ and buttons as the English page, in the same order; every price, date, GB and day
 * count is computed from data/esim-prices.json by components/EsimPriceTrackerIntl.tsx exactly as
 * the English page computes it. Nothing added, no first-hand claims.
 * Title term: 일본 eSIM 가격 비교 (Naver / Google Korea). Speed and data volume are written apart.
 * Klook ad id: spare list empty on 15 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = "(영어)";

const ko = (f: TrackerFigures): TrackerCopy => {
  const intro1 = `${f.rechecked} 기준 일본 eSIM 가격은 1주일 3~10 GB 요금제가 ${f.week3to10}, 1주일 무제한 요금제가 ${f.unl7}입니다.`;
  const intro2 = `용량 지정형 요금제의 1 GB당 가격은 ${f.perGbTop?.perGb ?? "—"}부터이고(${f.fixedCount}개 요금제의 중앙값 ${f.medianPerGb}), 무제한 모바일 데이터는 7일 요금제 기준 하루 ${f.unl7PerDay}입니다.`;
  const intro3 = `1주일 이상 쓸 수 있는 10 GB 요금제 중 가장 싼 것은 ${
    f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan}(${f.cheap10.price})` : "—"
  }입니다. 이 페이지는 ${f.providers}개 업체의 ${f.plans}개 요금제 가격을 각 업체 공식 사이트에서 확인해 싣습니다(Simbye, Sakura Mobile, Airalo, Holafly는 ${f.rechecked}, 나머지는 ${f.first}에 확인).`;
  const perDayAnswer = `일본 무제한 모바일 데이터는 7일 요금제 기준 하루 ${f.unl7PerDay}(중앙값 ${f.perDay7Med}), 30일 요금제 기준 하루 ${f.perDay30Low}부터(중앙값 ${f.perDay30Med})입니다. 10 GB 요금제를 1주일 여행에 쓰면 하루 ${f.cheap10?.perDay7 ?? "—"}입니다.`;
  const speedNote =
    "대부분의 무제한 요금제는 하루 고속 데이터를 모두 쓰면 속도가 제한됩니다. Sakura Mobile의 하루 3 GB 요금제는 3 GB 이후 200 Kbps로 떨어지고, 클룩 상품 페이지에는 무제한 요금제가 하루 10 GB까지 고속이라고 되어 있습니다.";
  const airportAnswer = `나리타와 하네다 공항의 AnyFone JAPAN 매장은 eSIM 요금제를 ${f.airport.esimFrom}부터, 20일 10 GB를 ${f.airport.gb10}(세금 포함)에 팝니다. 온라인으로 사면 ${
    f.cheap10 ? `${f.cheap10.provider} 10 GB 요금제가 ${f.cheap10.price}` : "더 저렴"
  }입니다. 하네다 3터미널에는 24시간 운영하는 eSIM GATE 자판기가 있고, Sakura Mobile은 미리 주문한 여행용 eSIM(${f.airport.sakuraEsimFrom}부터, 세금 포함)을 공항 수령 카운터에서 받을 수 있습니다.`;
  const unlimitedAnswer = f.breakEvenGb
    ? `1주일에 약 ${f.breakEvenGb} GB 넘게 쓸 때만 그렇습니다. 7일 무제한 요금제의 중앙값은 ${f.day7MedUnl}로, 10 GB 요금제의 1 GB당 중앙값 ${f.tenGbMedPerGb}로 ${f.breakEvenGb} GB를 사는 가격과 같습니다.`
    : `두 중앙값을 비교하세요. 7일 무제한 요금제 ${f.day7MedUnl}, 10 GB 요금제 ${f.tenGbMedPrice}입니다.`;
  const wifiAnswer = `1~2명이라면 그렇습니다. Sakura Mobile 무제한 포켓와이파이는 라우터 1대 7일 ${f.wifi7Yen}${f.wifi7Usd ? `(약 ${f.wifi7Usd})` : ""}(세금 포함)이고, 7일 무제한 eSIM은 중앙값 기준 1인 ${f.day7MedUnl}입니다. 3명이 나눠 쓰면 1인당 비용은 포켓와이파이가 더 저렴합니다`;
  const answerShort = `1 GB당 최저 가격: ${f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan}, 1 GB당 ${f.perGbTop.perGb}` : "—"}. 가장 싼 7일 무제한: ${
    f.unl7Top ? `${f.unl7Top.names.join(", ")} ${f.unl7Top.price}` : "—"
  }(${f.last} 확인).`;

  return {
    title: "일본 eSIM 가격 비교 2026: 1 GB당 가격과 하루 가격",
    desc: `일본 eSIM 가격 비교: 1주일 3~10 GB ${f.week3to10}, 1주일 무제한 ${f.unl7}, 1 GB당 ${f.perGbTop?.perGb ?? "—"}부터. ${f.providers}개 업체 ${f.plans}개 요금제를 하루 가격과 여행 기간별로 정리했습니다.`,
    datasetDesc: `${f.providers}개 업체의 일본 eSIM 요금제 ${f.plans}개의 가격. 각 업체 공식 일본 페이지에서 확인했으며, 요금제마다 데이터 용량, 사용 기간, 원래 통화 가격, 미국 달러 환산, 1 GB당 달러 가격, 통신망, 테더링, 전화번호, 확인 날짜, 출처 URL을 담았습니다.`,
    keywords: ["일본 eSIM 가격 비교", "일본 eSIM", "eSIM 가격", "1 GB당 가격", "여행용 eSIM"],
    crumbs: { best: "일본 이심 추천", current: "일본 eSIM 가격 비교" },
    eyebrow: `가격 확인 ${f.first}~${f.last}`,
    heroSubtitle: `일본 eSIM 가격 추적: ${f.providers}개 업체의 ${f.plans}개 요금제를 각 업체의 일본용 eSIM 페이지에서 확인했고, 모든 행에 확인 날짜와 링크를 달았습니다.`,
    badges: [`${f.providers}개 업체 가격 확인`, `${f.plans}개 요금제`, "CSV 무료 다운로드", "매일 또는 매월 다시 확인"],
    intro: [intro1, intro2, intro3],
    navPara: (
      <>
        이 페이지에서는 eSIM 가격을 비교합니다. 통신망, 무제한 요금제의 속도 제한, 전화번호, 테더링으로 업체를 고르려면{" "}
        <Link href="/ko/guides/esim/best-esim-japan" className={linkCls}>일본 이심 추천(요금제 7개, 가격과 통신망 비교)</Link>을, 데이터
        용량별로 가장 저렴한 요금제와 추천은{" "}
        <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>가장 싼 일본 eSIM{EN}</Link>을, 무제한 요금제의 속도 제한은{" "}
        <Link href="/ko/guides/esim/japan-esim-unlimited" className={linkCls}>일본 eSIM 무제한</Link> 비교를 보세요.
      </>
    ),
    trip: {
      label: "여행 기간별",
      h2: "일본 eSIM은 3일, 5일, 7일, 10일, 14일 여행에 각각 얼마인가요?",
      para: `1주일이라면 가장 싼 10 GB 요금제는 ${f.trip7Fixed ? `${f.trip7Fixed.price}(${f.trip7Fixed.provider})` : "—"}, 가장 싼 무제한 요금제는 ${
        f.trip7Unl ? `${f.trip7Unl.price}(${f.trip7Unl.provider})` : "—"
      }입니다. 2주라면 각각 ${f.trip14Fixed}, ${f.trip14Unl}입니다. 여행 기간 이상 쓸 수 있는 요금제를 그 여행에 맞는 요금제로 보므로, 기간이 긴 요금제 하나가 여러 여행 기간에서 가장 쌀 수 있습니다.`,
      headers: ["여행 기간", "10 GB 이상 최저 가격", "무제한 최저 가격", "Simbye(10 GB / 무제한)", "Sakura Mobile(하루 3 GB / 무제한, 세금 포함)", "클룩 eSIM"],
      answerLabel: "결론",
      answer: `1주일: 10 GB ${f.trip7Fixed?.price ?? "—"}, 무제한 ${f.trip7Unl?.price ?? "—"}. ${
        f.trip7Simbye ? `Simbye ${f.trip7Simbye.plan} 요금제(${f.trip7Simbye.price})는 ${f.trip7Simbye.days}일 이내의 모든 여행에 쓸 수 있습니다.` : ""
      }`,
      daysCell: (n) => `${n}일`,
      sakuraByDate: "Sakura 사이트에서 날짜를 고르면 표시",
      about: (a, b) => `약 ${a} / ${b}`,
      klookCell: "클룩에서 일수와 데이터를 고르면 가격 표시",
      note: `최종 확인: ${f.recheckedIso}(Simbye, Sakura Mobile, Airalo, Holafly. 최저 가격 열의 다른 업체는 ${f.firstIso}). 최저 가격 열은 여행 기간 이상 쓸 수 있는 10 GB 이상 용량 지정형 요금제와 모든 무제한 요금제의 할인 코드 적용 전 정가입니다. Sakura Mobile 가격은 공식 가격표 기준입니다(3일, 5일 가격은 날짜를 골라야 표시). 클룩 eSIM은 일수와 데이터를 골라야 가격이 나와 순위에 넣지 않았습니다.`,
      official: " 공식 페이지: ",
      sakuraEsim: "Sakura Mobile 여행용 eSIM",
      noteEnd: ". 다른 요금제의 출처는 아래 전체 표의 각 행에 링크했습니다.",
    },
    bookingLead: "여행 기간을 정했다면 출국 전에 eSIM을 설치해 두세요.",
    disclosure: {
      label: "제휴 링크 안내: ",
      text: "Simbye, Sakura Mobile, 클룩은 아래 버튼으로 구매하면 저희에게 수수료를 지급합니다. 수수료는 버튼 문구에만 영향을 주고 순서는 바꾸지 않습니다. 이 페이지의 모든 표는 가격순이며, 다른 업체에는 공식 사이트 링크를 달았습니다. “결론” 행은 가격 순위와 별도로 저희가 추천하는 요금제를 적은 것입니다.",
      link: "전체 고지 사항(영어) →",
    },
    matrix: {
      label: "여행 기간과 데이터 용량별",
      h2: "일본 eSIM은 데이터 용량별로 얼마인가요?",
      para: (
        <>
          1주일 3~10 GB는 {f.week3to10}, 1주일 무제한은 {f.unl7}입니다. 아래 표의 각 칸은 해당 이용 기간과 데이터 용량을 제공하는 요금제의 최저~최고
          가격입니다. 여행에 필요한 데이터 용량은{" "}
          <Link href="/guides/esim/japan-esim-data-plans" className={linkCls}>일본 eSIM 데이터 요금제 가이드{EN}</Link>에서 계산합니다.
        </>
      ),
      first: "여행 기간",
      days: ["3일", "5일", "7일", "10일", "14일(14~15일 요금제)", "30일"],
      sizes: ["1~3 GB", "5 GB", "10 GB", "20 GB 이상", "무제한"],
      answer: `7일: 3~10 GB ${f.week3to10}, 무제한 ${f.unl7}. 10일 무제한: ${f.unl10}. 1주일 이상 쓸 수 있는 가장 싼 10 GB: ${
        f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan}, ${f.cheap10.price}` : "—"
      }.`,
      plans: (n) => `요금제 ${n}개`,
      note: `최종 확인: ${f.lastIso}(Simbye, eSIM Go, Airalo, Holafly, Sakura Mobile은 매일 확인, 다른 업체는 ${f.firstIso}). 이용 기간이 정확히 일치하는 요금제만 포함했습니다. 14일 요금제를 파는 업체가 적어 14일 행에는 15일 요금제도 포함했습니다. 용량 지정형 요금제 열에서는 Sakura Mobile의 하루 3 GB 요금제를 뺐고, 무제한 열에는 하루 고속 데이터 이후의 속도와 관계없이 모든 무제한 요금제를 넣었습니다. 할인 코드 적용 전 정가입니다.`,
      official: " 공식 페이지: ",
    },
    unit: {
      label: "1 GB당, 하루당",
      h2: "일본 eSIM은 1 GB당 얼마인가요?",
      para: `전체 ${f.plans}개 요금제 중 1 GB당 가격이 가장 낮은 것은 ${
        f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan}(1 GB당 ${f.perGbTop.perGb})` : "—"
      }입니다. 아래 업체 중 1 GB당 가격이 가장 낮은 곳은 ${
        f.unitPerGbTop ? `${f.unitPerGbTop.name}입니다(${f.unitPerGbTop.perGb}, ${f.unitPerGbTop.plan})` : "—"
      }.${f.unitUnlDayTop ? ` 무제한 요금제의 하루 가격이 가장 낮은 곳은 ${f.unitUnlDayTop.name}입니다(${f.unitUnlDayTop.perDay}, ${f.unitUnlDayTop.plan}).` : ""}`,
      headers: ["업체", "1 GB당 최저 가격", "7일 무제한(하루 가격)", "무제한 하루 최저 가격", "가장 싼 요금제"],
      answer: `1 GB당 최저: ${f.unitPerGbTop ? `${f.unitPerGbTop.name}, ${f.unitPerGbTop.perGb}(${f.unitPerGbTop.plan})` : "—"}. 무제한 하루 최저: ${
        f.unitUnlDayTop ? `${f.unitUnlDayTop.name}, ${f.unitUnlDayTop.perDay}(${f.unitUnlDayTop.plan})` : "—"
      }.`,
      daily: "하루 용량 제한형 요금제라 1 GB당 가격 없음",
      unlimitedOnly: "무제한 요금제만 판매",
      klookName: "클룩 eSIM",
      klookSub: "일수와 데이터를 고르면 가격 표시",
      notShown: "요금제별 표시 없음",
      shownOnKlook: "클룩에서 확인",
      note: `최종 확인: ${f.lastIso}. 1 GB당 가격은 가격 ÷ GB, 하루 가격은 가격 ÷ 일수입니다. Sakura Mobile의 하루 3 GB 요금제는 전체 데이터 용량이 정해져 있지 않아 1 GB당 가격을 계산하지 않았습니다. 클룩 eSIM은 일수와 데이터를 골라야 가격이 나와 순위에 넣지 않았으며, 무제한 요금제는 하루 10 GB까지 고속입니다(상품 페이지 ${f.klookSpecsDate} 확인).`,
      official: " 공식 페이지: ",
      klookTail: ", 클룩 eSIM은 해당 행의 버튼에서 확인하세요",
      end: ".",
    },
    perDay: {
      label: "하루당",
      h2: "일본 eSIM은 하루에 얼마인가요?",
      para: `${perDayAnswer} 대부분의 무제한 요금제는 하루 고속 데이터를 모두 쓰면 속도가 제한됩니다. Sakura Mobile의 하루 3 GB 요금제는 3 GB를 모두 쓰면 다음 날까지 200 Kbps로 제한되고, 클룩 상품 페이지에는 무제한 요금제가 하루 10 GB까지 고속이라고 되어 있습니다.`,
      headers: ["무제한 요금제 기간", "하루 최저 가격", "하루 가격 중앙값", "요금제 수"],
      answer: `무제한: 7일 요금제는 하루 ${f.unl7PerDay}(중앙값 ${f.perDay7Med}), 30일 요금제는 하루 ${f.perDay30Low}부터입니다. 기간이 긴 요금제일수록 하루 가격이 낮습니다.`,
      rows: ["3일", "5일", "7일", "10일", "14~15일", "30일"],
      note: `최종 확인: ${f.recheckedIso}(다른 업체 ${f.firstIso}). 하루 가격은 요금제 가격 ÷ 일수입니다. 14일 요금제를 파는 업체가 적어 14~15일 행에는 두 기간을 모두 넣었습니다. Sakura Mobile의 하루 용량 이후 속도는 `,
      sakuraPage: "여행용 eSIM 페이지",
      noteEnd: " 기준이며, 다른 요금제는 아래 전체 표의 각 행에 출처를 링크했습니다.",
    },
    unlimited: {
      label: "무제한",
      h2: "일본에서 무제한 eSIM이 더 이득인가요?",
      body: (
        <>
          {unlimitedAnswer} 10 GB 요금제는 {f.tenGbLow}부터입니다. 7일 무제한 요금제는 {f.unl7}(중앙값 {f.day7MedUnl}, 하루{" "}
          {f.day7MedUnlPerDay})이며, Airalo는 공정 사용 정책을 적용하고 클룩 상품 페이지에는 무제한 요금제가 하루 10 GB까지 고속이라고 되어
          있습니다. 이 페이지에서는 모든 요금제의 가격을 정기적으로 확인합니다. 어느 무제한 요금제가 하루 몇 GB 이후 느려지는지, 핫스팟을 쓸 수 있는지는{" "}
          <Link href="/ko/guides/esim/japan-esim-unlimited" className={linkCls}>일본 eSIM 무제한</Link> 비교에 있고,{" "}
          <Link href="/guides/esim/japan-esim-10-days" className={linkCls}>일본 eSIM 10일{EN}</Link>과{" "}
          <Link href="/guides/esim/japan-esim-2-weeks" className={linkCls}>일본 eSIM 2주{EN}</Link>는 각 페이지에서 요금제를 하나씩
          비교합니다. Holafly는 무제한 요금제만 팔며, 핫스팟은 이용 기간 동안 하루 1 GB입니다. 여행 기간별 가격, 통신망, 제한은{" "}
          <Link href="/guides/esim/holafly-japan-review" className={linkCls}>Holafly 일본 리뷰{EN}</Link>에 있습니다.
        </>
      ),
    },
    monthly: {
      label: "한 달",
      h2: "일본에서는 한 달 eSIM이 더 저렴한가요?",
      body: (
        <>
          하루 가격은 더 저렴하지만, 총액으로는 그만큼 오래 머물 때만 이득입니다. 30일 무제한 요금제는 중앙값 {f.day30MedUnl}(하루{" "}
          {f.day30MedUnlPerDay})이고 7일은 {f.day7MedUnl}(하루 {f.day7MedUnlPerDay})이므로, 1~2주 여행이라면 여행 기간에 맞는 요금제가 더
          저렴합니다. 여기 있는 30일 요금제는 데이터 전용 여행 요금제입니다. 일본 전화번호가 필요한 장기 체류용 요금제는{" "}
          <Link href="/guides/esim/japan-sim-card-long-term-stay" className={linkCls}>장기 체류 SIM 가이드{EN}</Link>를 보세요. 어떤 7일
          요금제가 어떤 용도에 맞는지, 각 요금제가 왜 자주 추천되는지는{" "}
          <Link href="/ko/guides/esim/best-esim-japan-reddit" className={linkCls}>일본 eSIM 레딧 추천 정리</Link>에 있습니다.
        </>
      ),
    },
    wifi: {
      label: "다른 선택지",
      h2: "일본에서는 eSIM이 포켓와이파이보다 저렴한가요?",
      before: `${wifiAnswer}(`,
      sakuraWifi: "Sakura Mobile 포켓와이파이",
      after: (
        <>
          , {f.sakuraCheckedIso} 확인). 다른 렌털 업체의 하루 가격은{" "}
          <Link href="/ko/guides/esim/best-pocket-wifi-japan" className={linkCls}>일본 포켓와이파이</Link>에 있습니다.
        </>
      ),
    },
    airport: {
      label: "공항",
      h2: "일본 공항에서는 어디서 eSIM을 살 수 있고, 얼마인가요?",
      answer: airportAnswer,
      headers: ["장소", "상품", "가격(세금 포함)"],
      answerRow: `공항 매장에서 사는 eSIM은 ${f.airport.esimFrom}부터이고, 온라인으로 사는 10 GB는 ${
        f.cheap10 ? `${f.cheap10.price}(${f.cheap10.provider})` : "더 저렴"
      }입니다.`,
      anyfoneWhere: "AnyFone JAPAN 공항 매장(신치토세, 나리타, 하네다, 주부)",
      rows: [
        ["eSIM 또는 SIM: 무제한 4일, 또는 10일 3 GB", f.airport.esimFrom],
        ["eSIM 또는 SIM: 20일 10 GB", f.airport.gb10],
        ["eSIM 또는 SIM: 무제한 7일(핫스팟 6 GB)", f.airport.unl7],
      ],
      haneda: ["하네다 3터미널 2층 도착 로비", "eSIM GATE 자판기, 24시간 운영", "표시 없음"],
      sakura: ["Sakura Mobile 수령 카운터(사전 주문)", "여행용 eSIM / 여행용 SIM 카드", `${f.airport.sakuraEsimFrom}부터 / ${f.airport.sakuraSimFrom}부터`],
      note: `최종 확인: ${f.sakuraCheckedIso}(하네다 자판기 ${f.hanedaCheckedIso}).`,
      sources: " 출처: ",
      anyfoneList: "AnyFone JAPAN 가격표",
      sakuraEsim: "Sakura Mobile 여행용 eSIM",
      and: ", ",
      travelSim: "여행용 SIM",
      after: (
        <>
          . 나리타, 하네다, 간사이 공항의 터미널별 카운터, 자판기, 영업시간은{" "}
          <Link href="/ko/guides/esim/japan-airport-sim-cards" className={linkCls}>일본 공항 SIM 카드</Link>에 있습니다.
        </>
      ),
    },
    summary: {
      header: `요약 · 아래 데이터로 계산 · ${f.last}`,
      labels: ["1 GB당 최저 가격", "가장 싼 7일 무제한", "가장 싼 7일 용량 지정형 요금제", "1 GB당 가격 중앙값(모든 용량 지정형 요금제)"],
      perGb: f.perGbTop ? `${f.perGbTop.provider}: 1 GB당 ${f.perGbTop.perGb}(${f.perGbTop.plan}, ${f.perGbTop.price})` : "—",
      unl7: f.unl7Top ? `${f.unl7Top.names.join(", ")}: ${f.unl7Top.price}` : "—",
      fixed7: f.cheapest7Fixed ? `${f.cheapest7Fixed.provider} ${f.cheapest7Fixed.plan}: ${f.cheapest7Fixed.price}` : "—",
    },
    full: {
      label: "요금제별",
      h2: "여행 기간별 일본 eSIM 가격: 7일, 15일, 30일, 무제한",
      para: (
        <>
          여행 기간을 고른 뒤 원하는 열로 정렬하세요. 처음에는 가격순, 무제한 보기는 하루 가격순으로 표시됩니다. 무제한 요금제와 하루 용량제
          요금제는 총용량으로 비교할 수 없어 1 GB당 가격을 비워 두었습니다. 가격 외의 조건까지 보고 고르려면{" "}
          <Link href="/ko/guides/esim/best-esim-japan" className={linkCls}>일본 이심 추천</Link>에서 7일, 15일 가격과 함께 통신망,
          전화번호, 테더링을 비교하세요. eSIM을 처음 산다면 구매부터 개통까지 4단계를{" "}
          <Link href="/guides/esim/how-to-set-up-esim-japan" className={linkCls}>일본 eSIM 설정 방법{EN}</Link>에 정리했습니다.
        </>
      ),
      table: {
        views: { "7": "7일", "15": "15일", "30": "30일", unlimited: "무제한", all: "전체 요금제" },
        provider: "업체",
        data: "데이터",
        days: "일수",
        price: "가격(USD)",
        perDay: "하루당 USD",
        perGb: "1 GB당 USD",
        network: "통신망",
        checked: "확인 날짜",
        sortBy: (label) => `${label} 기준 정렬`,
        filter: "요금제 필터",
        unlimited: "무제한",
        perDayCap: (gb) => `하루 ${gb} GB`,
        onSite: (orig) => `사이트 표시 ${orig}`,
      },
      note: `각 행의 날짜는 가격을 확인한 공식 페이지로 연결됩니다. ${
        f.nonUsd.length ? `${f.nonUsd.join(", ")} 가격은 ${f.fxDate} 유럽중앙은행 기준 환율(1 USD = ${f.fxRates})로 미국 달러로 환산했고, 업체 사이트의 가격을 그 아래에 적었습니다. ` : ""
      }할인 코드 적용 전 정가입니다. 업체가 할인가로 표시한 가격은 메모에 적었습니다.`,
    },
    providers: {
      label: "업체별",
      h2: `확인한 일본 eSIM 업체 ${f.providersListed}곳 전체`,
      headers: ["업체", "요금제 수", "1 GB당 최저 USD", "7일 무제한", "가장 싼 요금제", "통신망", "테더링", "일본 전화번호", "확인 날짜"],
      noPrice: "요금제별 가격 기록 없음",
      official: "공식 사이트",
      note: (
        <>
          각 업체의 1 GB당 최저 가격순이며, 무제한 요금제만 파는 업체는 그 뒤에 7일 가격순으로 넣었습니다. 빈칸은 확인한 페이지에 그
          정보가 없다는 뜻이며, 추측해서 채우지 않았습니다. Airalo, Holafly, eSIM Go, Sakura Mobile, Simbye의 통신망, 테더링, 전화번호
          정보는 {f.factsAuto}(Simbye는 {f.factsSimbye})에 확인했고, 가격은 매일 다시 확인합니다.{" "}
          <Link href="/guides/esim/airalo-japan-review" className={linkCls}>Airalo 일본 eSIM{EN}</Link> 리뷰에서는 Airalo 요금제를 같은
          일수와 데이터의 클룩 eSIM, Simbye, Sakura Mobile과 나란히 놓고, Airalo 일본 페이지에 표시된 통신망도 정리했습니다.
        </>
      ),
    },
    method: {
      label: "방법",
      h2: "가격을 모은 방법",
      items: [
        "각 업체 자사 사이트에서 파는 일본 단독 요금제만 넣었습니다. 아시아 지역 요금제, 다른 브랜드를 재판매하는 마켓플레이스, Mobal의 월 단위 음성+데이터 요금제(정해진 일수가 아니라 월 단위 청구)는 뺐습니다. Maya Mobile은 일본 페이지에서 글로벌 무제한 요금제를 팔기 때문에 그 내용을 표기해 포함했습니다.",
        "Airalo, Holafly, eSIM Go, Sakura Mobile, Simbye는 하루 한 번 자동으로 확인하며, 확인 날짜는 마지막으로 정상 확인한 날입니다. 다른 업체는 직접 확인했고 매월 1일에 다시 확인합니다.",
        <>
          가격은 사이트에 표시된 통화의 정가입니다. 미국 달러 환산에는 {f.fxDate} 유럽중앙은행 기준 환율을 썼습니다(
          <a href={CSV.fxSource} target="_blank" rel="nofollow noopener noreferrer" className={linkCls}>
            출처
          </a>
          ).
        </>,
        "1 GB당 가격은 가격 ÷ GB를 센트 단위로 반올림한 값입니다. 속도 측정이나 사용 경험은 싣지 않았고, 공개된 가격과 조건만 다룹니다.",
      ],
    },
    dataSec: {
      label: "데이터",
      h2: "데이터 다운로드와 인용",
      para: (
        <>
          모든 요금제의 원래 가격과 통화, 미국 달러 환산 가격과 환율, 1 GB당 가격, 통신망, 테더링, 전화번호, 확인 날짜, 출처 URL을 담은 전체
          표를 무료 CSV 파일로 내려받을 수 있습니다:{" "}
          <a href={CSV.path} className={linkCls} download>
            japan-esim-prices.csv
          </a>
          ({f.plans}행).{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={linkCls}>
            CC BY 4.0
          </a>{" "}
          조건으로 이 페이지 링크를 달면 다시 쓸 수 있습니다.
        </>
      ),
      citeLabel: "이 데이터 인용하기",
      cite: `Japan Travel Kit, "일본 eSIM 가격 비교 2026: 1 GB당 가격과 하루 가격", https://www.japan-travel-kit.com/ko/guides/esim/japan-esim-price-tracker (가격 확인 ${f.first}~${f.last}).`,
      short: `요약: ${answerShort}`,
    },
    updates: {
      label: "업데이트",
      h2: "최종 확인과 업데이트 방침",
      lead: `최종 확인: ${f.last}.`,
      after: "확인 사이에 업체가 가격을 바꾸면 업체 사이트의 가격이 맞으며, 이 표는 최신 가격이 아닙니다. 어느 쪽인지 확인할 수 있도록 모든 행에 날짜와 링크를 달았습니다.",
      para2: (
        <>
          가격이 아니라 여행 유형별 추천은 <Link href="/ko/guides/esim/best-esim-japan" className={linkCls}>일본 이심 추천</Link>, 데이터
          용량별 최저 가격은 <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>가장 싼 일본 eSIM{EN}</Link>, 여행에 필요한
          데이터 용량은 <Link href="/guides/esim/japan-esim-data-plans" className={linkCls}>일본 eSIM 데이터 요금제 가이드{EN}</Link>, 공정
          사용 제한은 <Link href="/ko/guides/esim/japan-esim-unlimited" className={linkCls}>일본 eSIM 무제한</Link> 비교에 있습니다.
          커뮤니티의 조언을 이 가격과 비교하려면{" "}
          <Link href="/ko/guides/esim/best-esim-japan-reddit" className={linkCls}>일본 eSIM 레딧 추천</Link>을 보세요. 나리타, 하네다, 간사이
          공항에서 사는{" "}
          <Link href="/ko/guides/esim/japan-airport-sim-cards" className={linkCls}>일본 공항 SIM 카드</Link>와 비교한다면 그 가이드에
          터미널별 카운터, 자판기, 영업시간이 있습니다.
        </>
      ),
    },
    faq: [
      { q: "일본 eSIM은 얼마인가요?", a: `${intro1} ${intro2} ${intro3}` },
      { q: "일본 eSIM은 하루에 얼마인가요?", a: `${perDayAnswer} ${speedNote}` },
      {
        q: "일본에서 무제한 eSIM이 더 이득인가요?",
        a: `${unlimitedAnswer} 무제한 요금제는 7일 ${f.unl7Lo}부터입니다. Airalo는 공정 사용 정책을 적용하고, 클룩 상품 페이지에는 무제한 요금제가 하루 10 GB까지 고속이라고 되어 있습니다.`,
      },
      { q: "일본에서는 eSIM이 포켓와이파이보다 저렴한가요?", a: `${wifiAnswer}(sakuramobile.jp, ${f.sakuraCheckedIso}).` },
      { q: "일본 공항에서는 어디서 eSIM을 살 수 있고, 얼마인가요?", a: `${airportAnswer} 가격 확인 ${f.sakuraChecked}.` },
    ],
    buy: { simbye: "Simbye 보기 →", sakura: "Sakura Mobile 보기 →", klook: "클룩 eSIM 보기 →", official: "공식 사이트" },
    sep: " ",
    comma: ", ",
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/ko/guides/esim/japan-esim-price-tracker") } });

export default function KoJapanEsimPriceTrackerPage({ updated }: { updated: PageUpdated }) {
  return <EsimPriceTrackerIntl locale="ko" makeCopy={ko} updated={updated} />;
}
