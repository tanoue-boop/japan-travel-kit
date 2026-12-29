import Link from "next/link";
import tools from "../../../../styles/Tools.module.css";
import EsimDataPlansIntl, { EnLink, type DataPlansCopy, type Values } from "../../../../components/EsimDataPlansIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Korean edition of /guides/esim/japan-esim-data-plans (task jtk-20261225-TR02). Same sections, tables,
 * FAQ and partner buttons as the English page, in the same order; every price is the English page's
 * (data/esim-prices.json) and every term is its read (speed caps and start rules 29 Oct 2026, tethering and
 * phone-number clauses 22 Oct 2026, Simbye 5 Nov 2026, Klook listing 6 Nov 2026, usage figures and Sakura
 * Mobile monthly prices 9 Dec 2026). Nothing added, no first-hand claims. Layout: components/EsimDataPlansIntl.tsx.
 * Title terms: 일본 eSIM / 데이터 요금제 / 비교 (holafly ko, navitime ko, tripstore.kr on 24 Dec 2026).
 * Klook ad id: spare list empty on 24 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = "(영어)";

const ko = (v: Values): DataPlansCopy => ({
  title: "일본 eSIM 데이터 요금제 비교 2026: 1GB~무제한",
  h1: "일본 eSIM 데이터 요금제 비교 2026: 1GB~무제한, 어떤 요금제를 고를까",
  desc: "일본 eSIM 데이터 요금제 비교: 하루 약 1 GB, 1주일 7 GB, 2주 14 GB. 동영상, 테더링은 무제한 요금제.",
  crumbs: { best: "일본 이심 추천", current: "일본 eSIM 데이터 요금제 비교" },
  eyebrow: `가격 확인 ${v.checked}`,
  heroSubtitle:
    "3일, 7일, 14일 여행에 필요한 GB, 무제한 요금제가 필요한 경우, 데이터 전용과 일본 전화번호가 있는 요금제, 월 요금제 중 무엇을 살지 정리했습니다.",
  liveBadge: "매일 가격 확인",
  badges: ["1 GB부터 무제한까지", "데이터 전용, 전화번호, 월 요금제", "사용 방식별 요금제"],
  shortAnswer: {
    label: "핵심 답변",
    text: `하루 약 1 GB(3일 3 GB, 1주일 7 GB, 2주 14 GB)를 데이터 전용 요금제로 사고, 무제한은 동영상, 테더링, 원격 근무를 할 때만 고르세요. ${
      v.s10 ? `Simbye ${v.s10.name}는 ${v.s10.price}이고, 코드 ${v.code}를 쓰면 ${v.s10.discounted}입니다` : "Simbye가 여기서 비교한 업체 중 정가가 가장 낮습니다"
    }(${v.checked} 확인).`,
    simbyeCta: `Simbye eSIM 보기${v.simbyeFrom ? ` — ${v.simbyeFrom}부터` : ""} →`,
    or: "또는",
    klookCta: "클룩 eSIM 가격 보기 →",
    airaloCta: "Airalo eSIM 보기 →",
  },
  answer: [
    <>
      일본 eSIM 데이터 요금제는 <strong>하루 약 1 GB</strong>가 기준입니다. 3일 여행은 <strong>3 GB</strong>, 7일은{" "}
      <strong>7 GB</strong>, 14일은 <strong>14 GB</strong>이고, 동영상을 스트리밍하거나 노트북을 테더링으로 연결한다면{" "}
      <strong>무제한</strong> 요금제를 고르세요(Sakura Mobile 자체 가이드는 이런 사용량을 하루 3 GB 이상으로 봅니다).{" "}
      <strong>데이터 전용</strong> eSIM은 인터넷만 되고 일본 전화번호는 없습니다. <strong>전화번호가 있는</strong> eSIM(Sakura
      Mobile 음성+데이터)은 일본에서 대면 신분 확인을 거친 뒤 통화와 SMS를 쓸 수 있습니다. <strong>월 요금제</strong>는 거주자용
      계약으로 월 ¥2,728부터이고 개통 수수료 {v.activation}가 따로 듭니다. 한 달 이내 여행이라면 계약 없는 30일 여행용 요금제로
      충분합니다.
    </>,
    <>
      <strong>직접 계산하기 번거롭다면:</strong> 10일 이하 여행은 10 GB, 한 달은 30 GB 데이터 전용 요금제를 유효기간 30일로
      사세요. 하루 1 GB 기준으로 10일을 쓸 수 있는 가장 싼 요금제는 <strong>{v.tenPick}</strong>, 한 달은{" "}
      <strong>{v.monthPick}</strong>입니다({v.checked} 확인). 이 페이지는 요금제 종류와 용량을 고르는 곳이고, 오늘 각 요금제의
      가격은{" "}
      <Link href="/ko/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
        일본 eSIM 가격 비교
      </Link>
      , 용량별 최저 가격은 <EnLink href="/guides/esim/cheapest-esim-japan">가장 싼 일본 eSIM{EN}</EnLink> 순위에 있습니다.
    </>,
  ],
  alsoKlookLabel: "클룩에서도:",
  klookCta: "클룩 eSIM 가격 보기 →",
  klookWhy: {
    answer:
      "클룩은 500 MB부터 50 GB까지와 무제한 옵션이 있는 자체 일본 eSIM을 제공해 같은 용량 기준으로 고를 수 있습니다. 이번 여행의 입장권과 교통편을 이미 클룩 장바구니에 담았다면 한 번에 결제할 수 있습니다. 상품 페이지가 일수와 용량을 고르기 전 최저 요금만 보여 주고 요금제 이름이 없어 이 페이지 순위에는 넣지 않았습니다.",
    comparison:
      "클룩 자체 일본 eSIM은 이 비교표의 마지막 행이며 가격 외의 항목은 모두 채워져 있습니다. 하루 단위 요금제는 SoftBank 5G, 총용량 요금제는 IIJ(Docomo) 4G LTE를 쓰고, 테더링 가능, 데이터 전용, 500 MB부터 50 GB까지와 하루 10 GB까지 고속, 이후 128 kbps인 무제한 요금제가 있습니다. 현재 가격은 상품 페이지에서 확인하세요.",
    timing:
      "늦게 사나요? 클룩 일본 eSIM은 QR 코드 바우처로 발송되므로 다른 예약을 모두 마친 뒤 사서 출국장에서 스캔할 수 있습니다. 상품 페이지에 유효기간 시작 기준이 없으니 설치하기 전에 고른 요금제의 내용을 확인하세요.",
  },
  answerNote: `가격은 매일 다시 확인하는 작업이 ${v.checked}에 각 업체 사이트에서 확인했습니다. 공정사용정책 기준, 속도 제한, 유효기간 시작 기준은 ${v.specs}, 테더링과 전화번호 조건은 ${v.specsAt}에 확인했고, 클룩 행은 ${v.klookDate} 기준 상품 페이지 정보입니다. 클룩 가격은 날짜에 따라 달라지므로 상품 페이지에서 확인하세요.`,
  perDay: {
    label: "하루 사용량",
    h2: "일본에서 모바일 데이터는 얼마나 필요한가요?",
    lead: (
      <>
        <strong>하루 약 1 GB</strong>입니다. <strong>3일 3 GB</strong>, <strong>1주일 7 GB</strong>, <strong>2주 14 GB</strong>
        이며, 아래 표의 첫 행이 10일 여행 기준 답입니다.
      </>
    ),
    detail: (
      <>
        자세히 보면, 휴대폰으로 지도, 메신저, 사진 몇 장 업로드만 한다면 <strong>하루 0.5 GB</strong>, 영상 통화와 약간의
        스트리밍을 더하면 <strong>하루 1 GB</strong>, 열차에서 동영상을 조금 본다면 <strong>하루 1.5 GB</strong>입니다. 노트북
        테더링이나 원격 근무에는 하루 2~3 GB 또는 무제한이 필요하며 다음 표에 정리했습니다. 여행 일수를 곱한 뒤 한 단계 큰
        용량을 사세요.
      </>
    ),
    headers: ["여행 기간", "적게 — 하루 0.5 GB", "보통 — 하루 1 GB", "많이 — 하루 1.5 GB", "하루 1 GB로 쓸 수 있는 가장 싼 요금제"],
    answerRow: ["답: 10일", "5 GB", "10 GB — 추천", "15 GB"],
    note: (
      <>
        GB 열은 위의 하루 사용량을 곱한 계산이며 업체 수치가 아닙니다. 요금제 열은 하루 1 GB로 여행 기간 내내 쓸 수 있는 판매 중인
        가장 싼 요금제이며 {v.checked}에 확인한 가격 기준입니다. Holafly는 이 사이트에 구매 링크가 없어 제외했고, 하루 한도형
        요금제는 표시된 총량이 아니라 한도 × 여행 일수로 계산했습니다. 1주일 여행이라면{" "}
        <EnLink href="/guides/esim/japan-esim-7-days">일본 eSIM 7일{EN}</EnLink>에서 1주일 동안 쓸 수 있는 모든 요금제의 가격을
        비교합니다. 2주 여행이라면{" "}
        <EnLink href="/guides/esim/japan-esim-2-weeks">일본 eSIM 2주: 가장 싼 14일 요금제{EN} →</EnLink>
      </>
    ),
    last: "마지막 확인: ",
    source: "출처:",
    sourceSuffix: " 공식 가격 페이지",
    end: ".",
  },
  byUse: {
    label: "요금제 고르기",
    h2: "휴대폰 사용 방식에 맞는 일본 eSIM 데이터 요금제는?",
    lead: (
      <>
        <strong>유효기간 30일, 10~20 GB 데이터 전용 고정 요금제</strong>가 2주 이내 여행 대부분에 맞습니다. 동영상, 테더링, 원격
        근무로 하루 약 2 GB를 넘길 때만 <strong>무제한</strong>으로 바꾸세요.
      </>
    ),
    headers: ["데이터 사용 방식", "하루 GB", "7일", "14일", "살 요금제 종류"],
    answerPrefix: "답: ",
    rows: [
      { use: "지도, 메신저, SNS, 가끔 영상 통화", gb: "약 1 GB", week: "7 GB", fortnight: "14 GB", pick: "데이터 전용 고정 요금제, 10~20 GB / 30일" },
      { use: "지도와 메신저만", gb: "0.5 GB", week: "3.5 GB", fortnight: "7 GB", pick: "데이터 전용 고정 요금제, 5~10 GB" },
      {
        use: "동영상 — 하루 1~2시간 유튜브나 넷플릭스",
        gb: "1.5~3 GB(HD는 1시간 최대 3 GB)",
        week: "10~21 GB",
        fortnight: "20~42 GB",
        pick: "무제한 또는 20 GB 이상 고정 요금제. 동영상은 일반 화질로 설정",
      },
      { use: "노트북이나 다른 휴대폰에 테더링", gb: "2~3 GB 이상", week: "14~21 GB 이상", fortnight: "28~42 GB 이상", pick: "핫스팟을 허용하는 무제한 — 핫스팟 한도 확인" },
      {
        use: "원격 근무: 매일 화상 회의와 노트북 테더링",
        gb: "3 GB 이상",
        week: "21 GB 이상",
        fortnight: "42 GB 이상",
        pick: "무제한. 일본에서 몇 달 지낸다면 월 30 GB 이상 요금제",
      },
    ],
    note:
      "Sakura Mobile 자체 데이터 가이드는 하루 1~3 GB를 기준으로 잡고, 영상 통화를 1시간 약 480 MB, 유튜브를 약 500 MB, SNS를 약 360 MB로 안내합니다. 넷플릭스는 일반 화질을 1시간 최대 0.7 GB, HD를 최대 3 GB로 안내합니다. 하루 GB 열은 이 수치를 용도별 일반적인 하루에 적용한 것이고, 요금제 종류는 이 페이지의 추천입니다. 핫스팟 한도는 업체마다 다르며 아래 비교표에 있습니다.",
    sources: "출처:",
    labels: ["Sakura Mobile 데이터 가이드", "넷플릭스 고객센터"],
  },
  picks: {
    simbyeLead: "데이터 전용 고정 또는 무제한:",
    simbye: `Simbye — ${v.simbyeFixedRange} 요금제와 ${v.simbyeUnlimitedDays}일 무제한 요금제, 핫스팟 가능, 코드 ${v.code}로 ${v.percent}% 할인.`,
    simbyeCta: "Simbye 요금제 보기 →",
    klookLead: "클룩 예약과 한 번에 결제:",
    klook: "클룩 일본 eSIM — 500 MB부터 50 GB까지, 또는 하루 10 GB까지 고속인 무제한.",
    sakuraLead: "일본 전화번호나 월 요금제:",
    sakura: "Sakura Mobile — 음성+데이터 eSIM과 월 ¥2,728부터인 거주자용 월 요금제.",
    sakuraCta: "Sakura Mobile 보기 →",
  },
  enough: {
    label: "자주 묻는 질문",
    h2: "일본에서 하루 1GB면 충분한가요?",
    paras: [
      <>
        대부분의 관광객에게는 충분합니다. Sakura Mobile은 구글 지도 길 안내를 1시간 약 4 MB, 웹 검색을 약 60 MB, SNS를 1시간 약 360
        MB로 안내하므로 길 안내, 웹 검색, SNS를 각각 1시간씩 해도 0.5 GB가 안 됩니다.
      </>,
      <>
        다음 세 경우에는 부족합니다. 신칸센에서 동영상을 스트리밍할 때, 업무로 노트북을 테더링할 때, 매일 저녁 원본 해상도 사진과
        동영상을 업로드할 때입니다. 이 중 하나라도 해당되면 하루 2~3 GB나 무제한 요금제가 필요합니다. 영상 통화만으로도 1시간 약
        480 MB입니다. 하루 1 GB 요금제에 일본 전화번호나 핫스팟 허용량이 <em>포함되는 것은 아닙니다</em>. 이 두 가지는 아래에서
        따로 다룹니다.
      </>,
    ],
    headers: ["활동", "데이터 사용량", "출처"],
    answerRow: ["답: 일반적인 관광일", "1 GB 미만", "지도, 메신저, SNS 1시간"],
    rows: [
      { activity: "구글 지도 길 안내", perHour: "1시간 약 4 MB", source: "Sakura Mobile" },
      { activity: "웹 검색", perHour: "1시간 약 60 MB", source: "Sakura Mobile" },
      { activity: "SNS", perHour: "1시간 약 360 MB", source: "Sakura Mobile" },
      { activity: "영상 통화", perHour: "1시간 약 480 MB", source: "Sakura Mobile" },
      { activity: "유튜브", perHour: "1시간 약 500 MB", source: "Sakura Mobile" },
      { activity: "넷플릭스 일반 화질", perHour: "1시간 최대 0.7 GB", source: "넷플릭스" },
      { activity: "넷플릭스 HD", perHour: "1시간 최대 3 GB", source: "넷플릭스" },
    ],
    note:
      "Sakura Mobile과 넷플릭스가 공개한 1시간당 추정치이며 특정 단말기에서 측정한 값이 아닙니다. 실제 사용량은 동영상 화질과 사진을 모바일 데이터로 백업하는지에 따라 달라집니다.",
  },
  compare: {
    label: "비교",
    h2: "일본 eSIM 데이터 요금제 비교: 용량, 유효기간, 통신망, 제한",
    lead:
      "가격은 매일 다시 확인하는 가격 비교 페이지에 있습니다. 이 표에는 가격 정보에 없고, 두 요금제 가격이 같을 때 선택을 가르는 여섯 가지를 정리했습니다. 각 업체가 실제로 제공하는 데이터 용량, 유효기간, 사용하는 일본 통신사, 기준을 넘었을 때 어떻게 되는지, 테더링 가능 여부, 일본 전화번호 포함 여부입니다.",
    headers: ["업체", "제공 용량", "유효기간", "통신망", "속도 제한", "테더링", "일본 전화번호"],
    klookName: "클룩 일본 eSIM",
    noPrice: "가격 없음 — 아래 설명 참고",
    klookValidity: "확인한 상품 정보에 표시 없음",
    klookNetwork: "SoftBank 5G(하루 단위 요금제) / IIJ(Docomo) 4G LTE(총용량 요금제)",
    specs: {
      simbye: {
        data: "1~50 GB, 무제한",
        tethering: "가능, 모든 일본 요금제",
        phone: "없음 — 데이터 전용",
        speed: "무제한 요금제: Simbye 가격 정보 기준 “하루 2 GB까지 고속, 이후 1 Mbps로 무제한”. 고정 용량 요금제에는 속도 제한 표시가 없습니다.",
        starts: "“eSIM이 여행지에서 처음 연결될 때부터 요금제 기간이 시작됩니다.”",
        install: "가능 — 일본 페이지에서 출국 전 와이파이로 설치하라고 안내",
      },
      airalo: {
        data: "1~100 GB, 무제한",
        tethering: "가능, 추가 요금 없음",
        phone: "없음 — 데이터 전용",
        speed: "고정 용량 요금제는 다 쓸 때까지 고속입니다. 무제한은 하루 3 GB까지 고속, 이후 “그날 남은 시간 동안” 1 Mbps이고, 개통 시점부터 24시간마다 초기화됩니다.",
        starts: "“eSIM 패키지의 유효기간은 다음 중 하나가 일어날 때 시작됩니다: 지원 지역에서 지원 통신망에 연결할 때, 또는 eSIM을 설치할 때.” 어느 쪽인지는 패키지별 유효기간 정책에 있습니다.",
        install: "대부분의 패키지는 출국 전에 설치해도 됩니다 — 먼저 해당 패키지의 유효기간 정책을 확인",
      },
      esimgo: {
        data: "1~20 GB, 무제한",
        tethering: "가능, 단말기가 지원하는 경우",
        phone: "없음 — 데이터 전용",
        speed: "고정 용량 요금제는 속도 제한이 없습니다. Premium Unlimited는 5일 30 GB, 10일 60 GB, 15일 90 GB까지 고속이고, 이후 “속도가 느려지지만 720p 동영상 스트리밍에는 충분합니다”.",
        starts: "“요금제 유효기간은 구매 시점이 아니라 일본에서 처음 데이터를 쓸 때 시작됩니다.”",
        install: "“출국 전에 설치하세요.”",
      },
      sakura: {
        data: "9~90 GB, 무제한",
        tethering: "가능, 요금제 기간에 따라 허용량이 다름",
        phone: "음성+데이터 요금제만",
        speed: "하루 3 GB 요금제는 “하루 3 GB를 쓴 뒤 속도가 200 Kbps로 제한됩니다”. 무제한 요금제는 휴대폰에서 직접 쓰는 데이터가 무제한이며, 확인한 페이지에는 휴대폰 사용 기준이 공개되어 있지 않습니다.",
        starts: "무제한 데이터 전용: “일본에 도착하면 이용 기간이 시작됩니다”. 하루 3 GB 요금제: “eSIM을 설치하면 이용 기간이 시작됩니다”. 음성+데이터: 도착 후 대면 신분 확인을 마친 뒤.",
        install: "하루 3 GB 요금제는 도착 후 설치 — 출국 전에 설치하면 기간이 시작됩니다",
      },
      klook: {
        data: "500 MB~50 GB, 하루 단위 요금제와 무제한 요금제(무제한: 하루 10 GB까지 고속, 이후 128 kbps)",
        tethering: "가능",
        phone: "없음 — 데이터 전용",
        speed: "상품 페이지 기준 무제한 요금제는 하루 10 GB까지 고속, 이후 128 kbps입니다.",
        starts: "QR 코드 바우처로 제공(“eSIM Japan | Softbank 5G / IIJ (Docomo) 4G LTE”). 확인한 상품 정보에 시작 기준 표시 없음",
        install: "표시 없음 — 상품 페이지에서 확인",
      },
    },
    note: `용량, 유효기간, 통신망은 ${v.checked}에 확인한 매일 가격 정보 기준입니다. 속도 제한은 ${v.specs}에 확인한 각 업체의 공개 기준이고, 테더링과 전화번호 조건은 ${v.specsAt}에 같은 업체의 페이지와 고객센터에서 확인했습니다. 클룩 행에는 가격과 유효기간이 없습니다. 클룩 가격과 옵션은 날짜에 따라 달라지므로 ${v.klookDate} 기준 상품 페이지 정보만 적었습니다. Holafly는 가격 비교 페이지에는 있지만 이 표에는 없습니다. 이 사이트에 Holafly 링크가 없고, ${v.specs}에 약관을 다시 확인하지 않았기 때문입니다.`,
    bestLink: (
      <>
        사양보다 추천 결과가 필요하다면{" "}
        <Link href="/ko/guides/esim/best-esim-japan" className={tools.inlineLink}>
          일본 이심 추천 2026: 가격과 통신망 비교 →
        </Link>
      </>
    ),
  },
  finder: {
    label: "도구",
    h2: "여행 일정을 알려 주시면 요금제를 골라 드립니다",
    text: (
      <>
        여행 일수와 사용 방식을 입력하면 요금제를 골라 주는 도구는{" "}
        <EnLink href="/guides/esim/japan-esim-data-plans#plan-finder">영어판 요금제 찾기 도구{EN}</EnLink>에 있습니다.
      </>
    ),
    simbyeOffer: {
      label: "Simbye 할인:",
      text: "코드 {code}을 입력하면 모든 eSIM 요금제가 {percent}% 할인됩니다. {plan} 요금제는 정가 {list}, 코드 적용 시 {price}입니다.",
      cta: "Simbye eSIM 보기 →",
    },
  },
  allPlans: (
    <>
      <strong>오늘 각 요금제의 가격이 궁금하다면:</strong> 이 업체들과 9곳을 더한 모든 일본 eSIM 요금제를 7일, 15일, 30일로 나눠 1
      GB당 가격, 하루 가격과 함께{" "}
      <Link href="/ko/guides/esim/japan-esim-price-tracker" className={tools.inlineLink}>
        일본 eSIM 가격 비교
      </Link>
      에서 볼 수 있으며, 매일 각 업체 사이트에서 다시 확인합니다. 이 페이지는 용량을 정하고, 가격 비교 페이지는 가격을 보여
      줍니다.
    </>
  ),
  monthly: {
    label: "월 요금제",
    h2: "일본 eSIM 월 요금제가 있나요?",
    lead: (
      <>
        여행자에게 &ldquo;월 요금제&rdquo;는 <strong>30일 여행용 eSIM</strong>
        {v.simbyeMonth ? <>(예: Simbye {v.simbyeMonth})</> : null}이며, 계약 없이 한 번만 결제합니다. 실제 월 단위 계약은 Sakura
        Mobile의 거주자용 요금제로, 데이터 전용 5 GB <strong>월 ¥2,728</strong>부터, 일본 전화번호가 있는 음성+데이터는 ¥3,278부터이고
        개통 수수료 {v.activation}가 따로 듭니다.
      </>
    ),
    headers: ["요금제", "가격(세금 포함)", "추천 용도"],
    answerRow: [
      "답: 30일 이내 방문",
      "한 번 결제, 개통 수수료 없음 — 가격은 가격 비교 페이지에",
      `30일 데이터 전용 여행용 eSIM${v.simbyeMonth ? `(예: Simbye ${v.simbyeMonth})` : ""}`,
    ],
    rowPrefix: "Sakura Mobile 월 요금제 — ",
    rows: [
      { plan: "데이터 전용 5 GB", price: "월 ¥2,728", fit: "메신저와 가벼운 웹 검색(Sakura Mobile 자체 설명)" },
      { plan: "데이터 전용 15 GB", price: "월 ¥3,278", fit: "동영상 시청, 많은 사용량" },
      { plan: "데이터 전용 30 GB", price: "월 ¥3,828", fit: "HD 동영상, 테더링, 원격 근무" },
      { plan: "음성+데이터 5 GB(일본 전화번호)", price: "월 ¥3,278 + 통화료", fit: "장기 체류에 필요한 일본 전화번호" },
    ],
    note: (
      <>
        Sakura Mobile 월 요금제는 docomo 5G/4G 망을 쓰며 회선마다 개통 수수료 {v.activation}가 추가됩니다. &ldquo;추천 용도&rdquo; 열은
        Sakura Mobile 자체 설명입니다. 여행보다 오래 머문다면{" "}
        <EnLink href="/guides/esim/japan-sim-card-long-term-stay">일본 장기 체류용 SIM 카드{EN}</EnLink> 비교를 보세요.
      </>
    ),
    sourceLabel: "출처: Sakura Mobile 월 요금제 가격 페이지",
  },
  vs: {
    label: "클룩 또는 Simbye",
    h2: "클룩 eSIM vs Simbye, 어떤 요금제가 좋을까요?",
    lead: (
      <>
        구매 전에 가격을 확인하고 {v.percent}% 할인 코드를 쓰고 싶다면 <strong>Simbye</strong>, 입장권과 교통편을 이미 클룩 장바구니에
        담았다면 한 번에 결제할 수 있는 <strong>클룩 eSIM</strong>입니다. 둘 다 데이터 전용이고 테더링을 쓸 수 있으며, 무제한 규정과
        통신망이 다릅니다.
      </>
    ),
    rowLabels: ["추천 대상", "고정 용량", "무제한", "통신망", "테더링", "일본 전화번호", "가격"],
    pickSimbye: "10~20 GB 고정 요금제나 무제한을 가격을 확인하고 사고 싶은 경우",
    pickKlook: "입장권이나 교통편을 이미 클룩에서 예약하는 경우",
    simbyeUnlimited: `${v.simbyeUnlimitedDays}일. 하루 2 GB까지 고속, 이후 1 Mbps`,
    klookUnlimited: "하루 10 GB까지 고속, 이후 128 kbps",
    simbyePrice: `Simbye 페이지에 표시, 코드 ${v.code}로 ${v.percent}% 할인`,
    klookPrice: "날짜에 따라 달라짐 — 상품 페이지에 표시",
    note: (
      <>
        Simbye의 용량, 무제한 규정, 통신망은 {v.checked}에 확인한 가격 정보 기준이고, 테더링과 전화번호 조건은 {v.simbyeSpecs}에
        확인했습니다. 클룩 열은 {v.klookDate} 기준 상품 페이지 정보입니다. 마지막 확인: {v.checkedIso}. 출처:{" "}
        <a href="https://simbye.com/products/esim-japan" target="_blank" rel="sponsored nofollow noopener" className={tools.inlineLink}>
          Simbye 일본 eSIM 페이지
        </a>
        . Simbye에 대한 자세한 내용은{" "}
        <EnLink href="/guides/esim/simbye-japan-review">Simbye 일본 eSIM 리뷰{EN}</EnLink>에 있습니다.
      </>
    ),
  },
  unlimited: {
    label: "무제한",
    h2: "일본에서 무제한 데이터가 필요한가요?",
    paras: [
      <>
        <strong>하루 약 2 GB를 넘을 때만</strong> 필요합니다. 거의 매일 동영상을 보거나, 노트북을 테더링하거나, 원격 근무를 하는
        경우입니다. 그보다 적다면 10~20 GB 고정 요금제가 속도도 느려지지 않고 더 쌉니다. 게다가 일본의 &ldquo;무제한&rdquo; 요금제
        중 하루 종일 고속인 것은 없습니다.{" "}
        {v.unlAny
          ? `여기서 비교한 1주일 이상 요금제 중 가장 싼 무제한은 ${v.unlAny.provider} ${v.unlAny.name} ${v.unlAny.price}(${v.checked} 확인)이고,`
          : "무제한 요금제는 가격 비교 페이지에서 비교하세요."}{" "}
        하루 1 GB로 10일을 쓰는 {v.tenPick}는 {v.tenPickPrice}입니다.
      </>,
      <>
        모든 무제한 요금제는 기준을 공개하지만 그 기준은 서로 다릅니다. Airalo는 하루 3 GB까지 고속, 이후 24시간이 지나 초기화될
        때까지 1 Mbps입니다(어떤 Airalo 요금제가 어떤 여행에 맞는지는{" "}
        <Link href="/ko/guides/esim/airalo-japan-review" className={tools.inlineLink}>에어알로 일본 eSIM 후기</Link>). eSIM Go의 Premium Unlimited는 5일 30 GB,
        10일 60 GB, 15일 90 GB까지 고속이고 이후 속도가 느려집니다. Sakura Mobile 무제한 요금제는 휴대폰에서는 무제한이지만 핫스팟은
        요금제 기간에 따라 2~30 GB로 제한됩니다. 클룩 상품의 무제한 요금제는 하루 10 GB까지 고속, 이후 128 kbps입니다. 기준은{" "}
        {v.specs}, 클룩 수치는 {v.klookDate} 기준 상품 페이지 정보로 확인했습니다.
      </>,
      <>
        무제한이 필요한 경우는 노트북 테더링, 매일 하는 영상 통화, 일정을 미리 정할 수 없는 여행입니다. 요금제, 하루 가격, 공정사용정책
        한도, 통신망은{" "}
        <Link href="/ko/guides/esim/japan-esim-unlimited" className={tools.inlineLink}>
          일본 eSIM 무제한
        </Link>{" "}
        페이지에서 비교하며, 하루 한도를 넘은 뒤의 속도와 1주일 기준 무제한과 20 GB 중 어느 쪽이 더 싼지도 다룹니다. 하루 고속 한도가
        없는 요금제(KDDI 5G, 공정사용정책 조항만 있음)의 2~30일 전체 요금과 JTK10 적용 가격은{" "}
        <EnLink href="/guides/esim/japan-wireless-esim-review">Japan Wireless eSIM 요금제{EN}</EnLink>에 있습니다.
      </>,
    ],
  },
  timing: {
    label: "개통 시점",
    h2: "일본 eSIM은 언제 설치하고 개통해야 하나요?",
    lead: (
      <>
        <strong>출국 전에 설치하고 도착하면 개통하세요.</strong> 다만 업체가 어느 쪽을 기준으로 유효기간을 세는지 확인하세요. 도착이
        아니라 설치 시점부터 기간이 시작되는 업체가 있기 때문입니다. 3일 요금제에서 이를 잘못 알면 비행기 안에서 보낸 하루치 요금을
        내게 됩니다.
      </>
    ),
    headers: ["업체", "유효기간이 시작되는 시점", "설치 시점", "확인일"],
    note: (
      <>
        각 행은 업체 자체 안내를 {v.specs}에 확인한 것이고, 클룩 행은 {v.klookDate} 기준 상품 페이지 정보입니다. 아이폰에서는 설정 →
        셀룰러 → eSIM 추가에서 설치까지 약 2분이 걸립니다.{" "}
        <EnLink href="/guides/esim/japan-esim-iphone">아이폰 호환 기종과 설정 가이드{EN} →</EnLink> 안드로이드 메뉴는{" "}
        <Link href="/ko/guides/esim/how-to-set-up-esim-japan" className={tools.inlineLink}>일본 eSIM 설정 방법(단계별)</Link>을 보세요.
      </>
    ),
  },
  phone: {
    label: "전화번호",
    h2: "데이터 전용 eSIM과 전화번호가 있는 eSIM, 어느 쪽인가요?",
    paras: [
      <>
        거의 모든 여행자에게는 <strong>데이터 전용</strong>이 맞습니다. 메신저 앱과 앱 통화는 모바일 데이터로 쓸 수 있고, 이 페이지의
        일본 eSIM은 하나를 빼면 모두 데이터 전용입니다. Airalo, Simbye, eSIM Go, 클룩 상품에는 일본 전화번호, SMS, 음성 통화가
        없습니다.
      </>,
      <>
        일본 전화번호를 받을 수 있는 것은 Sakura Mobile의 별도 <strong>음성+데이터 eSIM</strong>뿐이며 조건이 있습니다. 일본에서 대면
        신분 확인을 마쳐야 이용 기간이 시작됩니다. 인증 코드를 받을 SMS만 필요하다면 더 저렴한 방법이 있습니다. 문자 수신용으로 국내
        SIM을 다른 슬롯에 켜 두고 나머지는 데이터 eSIM으로 쓰면 됩니다. 조건은 {v.specsAt}에 확인했습니다.
      </>,
    ],
  },
  topUp: {
    label: "데이터가 부족할 때",
    h2: "일본 eSIM은 데이터를 충전할 수 있나요?",
    paras: [
      <>
        대부분의 업체에서 가능합니다. Simbye 고정 요금제는 eSIM을 바꾸지 않고 충전할 수 있습니다. Airalo는 앱에서 추가 패키지를 사면
        충전되며 새 QR 코드가 필요 없습니다. eSIM Go(Breeze)는 웹사이트에서, Sakura Mobile은 고객 포털에서 데이터를 추가할 수
        있습니다. Holafly 요금제는 무제한이라 충전할 것이 없지만 기간은 정해져 있습니다.
      </>,
      <>
        실제로 주의할 점은 충전하려면 인터넷 연결이 필요하다는 것입니다. 산간 지역이나 작은 섬에 가기 전에 추가 데이터를 미리 사세요.
        용량이 빠듯할 것 같다면 작은 요금제에 충전하는 것보다 한 단계 큰 요금제가 거의 항상 1 GB당 더 쌉니다.
      </>,
    ],
  },
  more: [
    <>
      여러 명이 쓸 eSIM을 사나요?{" "}
      <EnLink href="/guides/esim/japan-esim-family-group" accent>가족용 일본 eSIM{EN}</EnLink>
      에서 휴대폰 4대와 핫스팟 1대 공유의 가격을 비교합니다. 이 페이지의 표에서 대부분 1위인 요금제는{" "}
      <EnLink href="/guides/esim/simbye-japan-review" accent>Simbye 일본 eSIM 리뷰{EN}</EnLink>
      에서 통신망, 테더링, 설정 방법을 다룹니다.
    </>,
    <>
      중국이나 한국도 가나요? →{" "}
      <EnLink href="/guides/esim/japan-china-esim" accent>일본·중국 eSIM{EN}</EnLink>
      에서 두 나라 요금을 VPN 없이 쓸 수 있는 중국 데이터와 함께 비교하고,{" "}
      <EnLink href="/guides/esim/japan-korea-esim" accent>일본·한국 eSIM{EN}</EnLink>
      에서 두 나라를 eSIM 하나로 쓰는 것과 나라별로 사는 것을 비교합니다.
    </>,
  ],
  faq: [
    {
      q: "일본에서 모바일 데이터는 얼마나 필요한가요?",
      a: `하루 약 1 GB입니다. 3일 여행은 3 GB, 1주일은 7 GB, 2주는 14 GB면 지도, 메신저, SNS, 가끔 하는 영상 통화에 충분합니다. 지도와 메신저만 쓴다면 그 절반 정도, 하루 1~2시간 동영상, 노트북 테더링, 매일 화상 회의를 한다면 하루 2~3 GB나 무제한 요금제가 필요합니다. Sakura Mobile 자체 가이드는 하루 1~3 GB를 기준으로 잡고 영상 통화를 1시간 약 480 MB로 안내하며, 넷플릭스는 HD를 1시간 최대 3 GB로 안내합니다(둘 다 ${v.usageIso} 확인).`,
    },
    {
      q: "일본에서 무제한 데이터가 필요한가요?",
      a: `동영상 스트리밍, 노트북 테더링, 원격 근무로 하루 약 2 GB를 넘길 때만 필요합니다. 그보다 적다면 10~20 GB 고정 요금제가 속도도 느려지지 않고 더 쌉니다. 일본의 "무제한" 요금제 중 하루 종일 고속인 것은 없습니다. Simbye는 하루 2 GB까지 고속 후 1 Mbps, Airalo는 하루 3 GB 후 24시간이 지나 초기화될 때까지 1 Mbps, 클룩 상품은 하루 10 GB 후 128 kbps입니다. 업체 약관은 ${v.specs}, 클룩 수치는 ${v.klookDate} 기준 상품 페이지 정보로 확인했습니다.`,
    },
    {
      q: "데이터 전용 eSIM과 전화번호가 있는 eSIM, 어느 쪽인가요?",
      a: `거의 모든 여행자에게는 데이터 전용입니다. Simbye, Airalo, eSIM Go, 클룩 상품은 데이터 전용으로 일본 전화번호, SMS, 음성 통화가 없으며, 메신저 앱과 앱 통화는 모바일 데이터로 쓸 수 있습니다. 일본 전화번호가 필요하다면 Sakura Mobile 음성+데이터 eSIM이며, 이용 기간이 시작되기 전에 일본에서 대면 신분 확인을 받아야 합니다. 조건은 ${v.specsAt}에 확인했습니다.`,
    },
    {
      q: "일본 eSIM 월 요금제가 있나요?",
      a: `여행자에게 "월 요금제"는 계약 없는 30일 여행용 eSIM${v.simbyeMonth ? `(예: Simbye ${v.simbyeMonth})` : ""}입니다. 실제 월 단위 계약은 Sakura Mobile의 거주자용 요금제로, 데이터 전용 5 GB 월 ¥2,728부터(30 GB ¥3,828), 일본 전화번호가 있는 음성+데이터는 ¥3,278부터이며 개통 수수료 ${v.activation}가 따로 듭니다(세금 포함, ${v.usageIso} 확인).`,
    },
    {
      q: "클룩 eSIM vs Simbye, 어떤 요금제가 좋을까요?",
      a: `구매 전에 가격을 확인하고 할인 코드(${v.code}, ${v.percent}% 할인)를 쓰고 싶다면 Simbye입니다. ${v.simbyeFixedRange} 고정 요금제와 ${v.simbyeUnlimitedDays}일 무제한 요금제(하루 2 GB까지 고속)를 제공합니다. 입장권과 교통편을 이미 클룩 장바구니에 담았다면 클룩 자체 일본 eSIM입니다. 500 MB부터 50 GB까지와 하루 10 GB까지 고속, 이후 128 kbps인 무제한 요금제가 있고, SoftBank 5G(하루 단위 요금제) 또는 IIJ(Docomo) 4G LTE(총용량 요금제)를 씁니다. 둘 다 데이터 전용이고 테더링을 쓸 수 있습니다.`,
    },
  ],
  related: [
    { href: "/guides/esim/japan-esim-10-days", title: "일본 eSIM 10일: 데이터는 얼마나 필요할까?(영어)" },
    { href: "/guides/esim/japan-esim-2-weeks", title: "일본 eSIM 2주 추천: 기간이 일찍 끝나지 않는 요금제(영어)" },
    { href: "/ko/guides/esim/best-esim-japan", title: "일본 이심 추천 2026: eSIM 7곳 비교·7일 가격" },
    { href: "/guides/esim/cheapest-esim-japan", title: "가장 싼 일본 eSIM 2026: 저가 추천(영어)" },
    { href: "/ko/guides/esim/japan-esim-unlimited", title: "일본 eSIM 무제한 추천 2026: 하루 가격과 실제 속도 제한" },
    { href: "/guides/esim/japan-esim-iphone", title: "아이폰용 일본 eSIM: 호환 기종과 설정 방법(영어)" },
    { href: "/ko/guides/esim/how-to-set-up-esim-japan", title: "일본 eSIM 설정 방법 2026: 구매, 설치, 개통 5단계" },
  ],
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/ko/guides/esim/japan-esim-data-plans") } });

export default function KoJapanEsimDataPlansPage({ updated }: { updated: PageUpdated }) {
  return <EsimDataPlansIntl locale="ko" makeCopy={ko} updated={updated} />;
}
