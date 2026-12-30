import EsimSetupIntl, { type GuideLink, type SetupCopy, type SetupValues } from "../../../../components/EsimSetupIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Korean edition of /guides/esim/how-to-set-up-esim-japan (task jtk-20261230-TR02). The same checklist,
 * 5 steps, where-to-buy table, mistakes, device tables, fixes, FAQ and partner buttons as the English page, in
 * the same order; prices are the English page's (data/esim-prices.json) and its check dates (checklist and
 * where-to-buy 18 Dec 2026, airports 14 Dec 2026, steps 29 Nov 2026). Nothing added, no first-hand claims.
 * Layout: components/EsimSetupIntl.tsx.
 * Screen labels from Apple's and Google's Korean help pages (support.apple.com/ko-kr/118669, 118227, 109037,
 * 108037; Pixel help 10402530, 2926415, 9449293 in Korean), read 29 Dec 2026: 이동통신사 잠금 / SIM 제한 없음,
 * 셀룰러 요금제가 감지됨 / 계속 / 셀룰러 요금제 추가, 여행용 eSIM 켜기, 셀룰러 데이터 옵션 / 데이터 로밍, 이 회선 켜기,
 * 네트워크 및 인터넷 / SIM / SIM 추가 / eSIM 설정, 휴대전화 정보 / SIM 상태, 로밍, 모바일 데이터. Labels not on
 * those pages (Samsung menus, Use SIM, Cellular Data Network, Default Voice Line) keep the English in brackets.
 * Title terms: 일본 eSIM 설정 방법 / 개통 (kr.trip.com, japan-wireless kr, holafly ko on 29 Dec 2026).
 * Klook ad id: spare list empty on 29 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const ko = (v: SetupValues, G: GuideLink): SetupCopy => ({
  title: "일본 eSIM 설정 방법 2026: 구매, 설치, 개통 5단계",
  h1: "일본 eSIM 설정 방법(2026): 구매부터 설치, 개통까지 5단계",
  desc: "일본 eSIM 설정 방법 5단계: 출국 전에 온라인으로 구매하고 Wi-Fi에서 QR 코드로 설치(약 2분), 도착 후 데이터 로밍을 켭니다.",
  crumbs: { best: "일본 이심 추천", current: "일본 eSIM 설정 방법" },
  updated: (label) => `${label} 업데이트`,
  heroSubtitle: "출국 전에 구매하고, Wi-Fi에 연결한 상태에서 QR 코드로 설치한 뒤, 일본에 도착하면 회선과 데이터 로밍을 켭니다.",
  badges: ["아이폰과 안드로이드", "로밍·APN 문제 해결"],
  shortAnswer: {
    label: "핵심 답변",
    text: `일본 eSIM은 출국 전에 온라인으로 구매하고, 집에서 Wi-Fi에 연결한 상태로 QR 코드로 설치한 뒤(약 2분), 도착하면 회선을 켜고 그 회선의 데이터 로밍을 켜면 됩니다(약 30초). 휴대전화가 eSIM을 지원하고(iPhone XS 이후, Pixel 3a 이후) 이동통신사 잠금이 해제되어 있어야 합니다(Apple, Google, Simbye 설치 가이드, ${v.setupDate} 확인). 아직 구매하지 않았다면 ${
      v.s10 ? `Simbye ${v.s10.name} 요금제가 ${v.s10.price}, 코드 ${v.code} 입력 시 ${v.s10.withCode}입니다.` : "여기서 비교한 업체 중 Simbye의 정가가 가장 낮습니다."
    }`,
    simbyeCta: `Simbye eSIM${v.simbyeFrom ? ` ${v.simbyeFrom}부터` : ""} 보기 →`,
    or: "또는",
    klookCta: "클룩 eSIM 가격 보기 →",
    airaloCta: "에어알로 eSIM 보기 →",
    best: "목적별 일본 eSIM 추천",
    note: `제휴 링크입니다. 가격 ${v.checked} 확인.`,
  },
  intro: (
    <>
      <strong>
        일본 eSIM은 출국 전에 온라인으로 구매하고, 집에서 Wi-Fi에 연결해 QR 코드로 설치한 뒤(Simbye 설치 가이드 기준 약 2분), 도착하면
        그 회선의 데이터 로밍만 켜면 됩니다(약 30초).
      </strong>{" "}
      {v.weekRange
        ? `1주일 동안 쓸 3~10 GB 데이터 요금제는 약 ${v.weekRange}입니다. ${v.week3}부터 ${v.week10}까지이며, 가격은 ${v.checked}에 확인했습니다.`
        : v.from
          ? `일본 데이터 요금제는 ${v.from}부터입니다(가격 ${v.checked} 확인).`
          : ""}{" "}
      휴대전화는 eSIM 지원 모델(iPhone XS 이후, Pixel 3a 이후)이고 이동통신사 잠금이 해제되어 있어야 합니다. 아래 체크리스트와 5단계는
      아이폰과 안드로이드 모두 같습니다. 이미 일본에 도착한 경우에도 같은 방법으로 eSIM을 쓸 수 있습니다. 온라인으로 구매하고, Wi-Fi로 설치한 뒤,
      회선을 켜면 됩니다.
    </>
  ),
  last: "마지막 확인:",
  checklist: {
    label: "체크리스트",
    h2: "출국 전에 일본 eSIM은 어떻게 준비하나요?",
    lead: "구매 전에 두 가지(SIM 잠금 해제 여부와 eSIM 지원 여부)를 확인하고, 집에서 Wi-Fi로 eSIM을 설치한 뒤, 일본에 도착하면 회선과 데이터 로밍을 켭니다.",
    headers: ["확인 항목", "아이폰", "안드로이드(Google Pixel)", "시점"],
    rows: [
      {
        check: "핵심 답변",
        iphone: "eSIM을 지원하고 SIM 잠금이 해제된 아이폰 → 출국 전 집에서 Wi-Fi로 설치 → 도착 후 회선을 켜고 데이터 로밍 켜기",
        android: "EID가 있고 SIM 잠금이 해제된 휴대전화 → 출국 전 집에서 Wi-Fi로 설치 → 도착 후 eSIM을 켜고 로밍 켜기",
        when: "구매 전 확인 2가지, 출국 전 설치, 도착 당일 설정 2가지",
      },
      {
        check: "1. 이동통신사 잠금이 해제되어 있는지",
        iphone: "설정 → 일반 → 정보: '이동통신사 잠금' 옆에 'SIM 제한 없음' 표시",
        android: "국내 이동통신사에 SIM 잠금 해제 여부 확인",
        when: "구매 전",
      },
      {
        check: "2. eSIM을 지원하는지",
        iphone: "iPhone XS, XS Max, XR 및 이후 모델. 설정 → 일반 → 정보에 EID 번호가 표시됨",
        android: "설정 → 휴대전화 정보 → SIM 상태에 'EID'가 표시됨(Pixel)",
        when: "구매 전",
      },
      {
        check: "3. Wi-Fi가 있는 곳에서 설치",
        iphone: "Apple: eSIM을 활성화하려면 아이폰이 Wi-Fi 네트워크 또는 핫스팟에 연결되어 있어야 함",
        android: "Wi-Fi 연결 상태에서 설정 → 네트워크 및 인터넷 → SIM → SIM 추가",
        when: "출국 전 집에서",
      },
      {
        check: "4. 일본 회선의 데이터 로밍 켜기",
        iphone: "설정 → 셀룰러 → 일본 회선 → 셀룰러 데이터 옵션 → 데이터 로밍 켜기",
        android: "설정 → 네트워크 및 인터넷 → SIM → 일본 eSIM → 로밍 켜기",
        when: "도착 후",
      },
      {
        check: "5. 도착 당일 켜기",
        iphone: "알림이 표시되면 '여행용 eSIM 켜기'를 탭(iOS 26), 또는 설정 → 셀룰러 → 해당 회선 → '이 회선 켜기'",
        android: "설정 → 네트워크 및 인터넷 → SIM → 일본 eSIM → SIM 사용(Use SIM)",
        when: "도착 후",
      },
    ],
    sources: [
      "Apple: 해외 여행 중 eSIM 사용하기(영어)",
      "Apple: 아이폰에서 eSIM 설정하기(영어)",
      "Apple: EID 찾기(영어)",
      "Apple: 셀룰러 데이터 로밍 옵션(영어)",
      "Google: Pixel의 EID 찾기(영어)",
      "Google: 모바일 네트워크 설정(로밍)(영어)",
    ],
  },
  ctaLeads: ["체크리스트를 확인했다면 일본 eSIM 구매하기:", "출국 전에 온라인으로 구매하기:"],
  steps: {
    label: "5단계",
    h3: "아이폰·안드로이드 eSIM 설정 5단계",
    lead: "1~3단계는 출국 전 집에서, 4~5단계는 도착 후에 합니다. Apple은 eSIM을 활성화할 때 Wi-Fi 네트워크 또는 핫스팟 연결을 요구하므로, 설치는 공항 입국장이 아니라 출국 전 집에서 Wi-Fi에 연결해 하세요.",
    headers: ["단계", "아이폰", "안드로이드(Google Pixel)", "소요 시간"],
    rows: [
      {
        step: "핵심 답변",
        iphone: "출국 전에 온라인으로 구매 → Wi-Fi에 연결한 상태에서 QR 코드로 설치 → 일본에 도착하면 회선과 데이터 로밍 켜기",
        android: "같은 세 단계: 구매, Wi-Fi에 연결한 상태에서 설치, 도착 후 eSIM과 로밍 켜기",
        time: "집에서 약 2분, 도착 후 약 30초",
      },
      {
        step: "1. 휴대전화 확인 후 구매",
        iphone: "iPhone XS, XS Max, XR 및 이후 모델. 설정 → 일반 → 정보에서 '이동통신사 잠금' 옆에 'SIM 제한 없음' 표시. 일본 eSIM을 온라인으로 구매하면 QR 코드는 이메일이나 업체 앱으로 받습니다",
        android: "Pixel 3a 이후는 실물 SIM과 eSIM을 함께 쓸 수 있습니다. SIM 잠금 여부는 국내 이동통신사에 확인하세요. 일본 eSIM을 온라인으로 구매하면 QR 코드는 이메일이나 업체 앱으로 받습니다",
        time: "출국 전 아무 때나",
      },
      {
        step: "2. Wi-Fi에 연결한 상태에서 설치",
        iphone: "카메라 앱 → QR 코드 스캔 → '셀룰러 요금제가 감지됨' 탭 → '계속' → '셀룰러 요금제 추가'(iOS 17.4 이후는 업체 링크를 탭해도 됨)",
        android: "설정 → 네트워크 및 인터넷 → SIM → SIM 추가 → eSIM 설정 후 업체 안내를 따릅니다",
        time: "Wi-Fi에 연결한 상태에서 약 2분",
      },
      {
        step: "3. 회선 이름 설정 후 꺼 두기",
        iphone: "회선 이름을 '일본' 또는 '여행'으로 지정. 출국 전에 '서비스 없음'이 표시되는 것은 정상입니다. eSIM은 일본에서만 연결됩니다",
        android: "마찬가지로 도착할 때까지 새 eSIM을 꺼 둡니다",
        time: "—",
      },
      {
        step: "4. 도착 후 회선 켜기",
        iphone: "알림이 표시되면 '여행용 eSIM 켜기'를 탭하거나, 설정 → 셀룰러 → 일본 회선 → '이 회선 켜기'",
        android: "설정 → 네트워크 및 인터넷 → SIM → 일본 eSIM → SIM 사용(Use SIM) 켜기",
        time: "도착 후",
      },
      {
        step: "5. 데이터 로밍 켜기, 데이터 회선 지정",
        iphone: "일본 회선에서만 데이터 로밍을 켭니다. 설정 → 셀룰러 → 셀룰러 데이터 → 일본 회선",
        android: "일본 eSIM의 모바일 데이터와 로밍을 켜고, 모바일 데이터에서 일본 eSIM을 선택",
        time: "약 30초",
      },
    ],
    sources: [
      "Apple: 아이폰에서 eSIM 설정하기(영어)",
      "Apple: 해외 여행 중 eSIM 사용하기(영어)",
      "Google: Pixel에서 듀얼 SIM 사용하기(영어)",
      "Simbye: eSIM 설치(영어)",
    ],
    timesNote: "(소요 시간은 Simbye 기준).",
    more: (
      <>
        아이폰 화면별 안내는 {G("/guides/esim/japan-esim-iphone", "아이폰용 일본 eSIM")}(5단계와 연결이 안 될 때 확인할 항목)에, 갤럭시와 Pixel
        메뉴는 {G("/guides/esim/japan-esim-android", "안드로이드용 일본 eSIM")}에 정리했습니다.
      </>
    ),
  },
  buy: {
    label: "구매",
    h2: "일본 eSIM은 온라인에서 어떻게 구매하나요?",
    paras: [
      <>
        여행 일수와 모바일 데이터 용량(일수와 GB)으로 요금제를 고르고, 업체 사이트나 앱에서 결제하면 QR 코드를 이메일이나 앱으로 받습니다. 따로
        배송받는 실물은 없습니다. 2단계 설치를 집에서 할 수 있도록, 출국 며칠 전 집의 Wi-Fi를 쓸 수 있을 때 구매하세요.
      </>,
      <>
        먼저 두 가지를 확인하세요. 휴대전화가 eSIM 지원 모델이어야 하고(아이폰은 설정 → 일반 → 정보에 EID 번호가 표시됨), 이동통신사 잠금이
        해제되어 있어야 합니다(Apple과 Google 고객지원 페이지, {v.setupDate} 확인). 여행에 필요한 GB는 아래 일수별 표에, 모든 업체를 나란히
        비교한 내용은 {G("/guides/esim/best-esim-japan", "일본 이심 추천")} 비교에 있습니다.
      </>,
    ],
  },
  where: {
    label: "온라인, 공항, 매장",
    h2: "일본 eSIM은 어디서 살 수 있나요? 온라인, 공항, 매장 비교",
    lead: "출국 전에 온라인으로 구매하는 것을 추천합니다. 세 가지 중 원칙적으로 eSIM은 온라인에서 판매되며 영업시간과 관계없이 구매할 수 있습니다. 일본 공항은 주로 실물 SIM 카드와 포켓와이파이를 팔며(하네다 제3터미널에 24시간 eSIM 자판기 1대), 전자제품 매장의 여행자용 SIM은 실물 nanoSIM입니다.",
    headers: ["구매처", "제공 형태", "일본 전화번호", "가격", "영업시간"],
    rows: [
      {
        where: "출국 전 온라인(추천)",
        get: "eSIM: QR 코드를 이메일이나 업체 앱으로 받아 출국 전 집에서 Wi-Fi로 설치",
        number: `대부분 데이터 전용. Sakura Mobile의 음성 통화+데이터 eSIM은 일본 전화번호 포함(7일 ¥10,340, 세금 포함)`,
        price: `모바일 데이터 3~10 GB 1주일 ${v.weekRange ?? "—"}, 무제한 1주일 ${v.weekUnl}부터`,
        hours: "언제든지",
      },
      {
        where: "공항 카운터와 자판기",
        get: "주로 실물 SIM 카드와 포켓와이파이. 하네다 제3터미널에 24시간 eSIM 자판기(eSIM GATE)",
        number: "사전 예약한 경우만: Sakura Mobile 음성 통화+데이터, 카운터에서 신분증 확인",
        price: "AnyFone JAPAN SIM 7일 무제한 ¥7,150(세금 포함)",
        hours: "나리타: 33곳, 대부분의 카운터 07:00~21:00. 하네다: 10곳, SIM 자판기 05:00~24:00",
      },
      {
        where: "전자제품 매장(빅카메라, 코지마, 소프맵)",
        get: "Japan Travel SIM Unlimited for BIC SIM: au 통신망의 실물 nanoSIM, 10일·15일·31일",
        number: "없음: 데이터 전용, 음성 통화와 SMS 불가",
        price: "판매처별 가격 상이(오픈 프라이스): IIJ는 정가를 공개하지 않음",
        hours: "매장 영업시간. 휴대전화가 SIM 잠금 해제 상태이고 nanoSIM을 쓸 수 있어야 함",
      },
    ],
    checkedLine: `마지막 확인: ${v.whereDate}(온라인 가격 ${v.checked}, 공항 목록과 AnyFone ${v.airportDate})`,
    sources: [
      "Simbye: 일본 eSIM(영어)",
      "Sakura Mobile: 선불 eSIM(영어)",
      "나리타 공항: SIM·Wi-Fi 대여(영어)",
      "하네다 공항: 휴대전화 대여(영어)",
      "AnyFone JAPAN SIM(영어)",
      "IIJ: Japan Travel SIM Unlimited for BIC SIM(영어)",
    ],
  },
  landed: [
    <>eSIM 없이 도착했나요? 그래도 온라인으로 구매해 공항 Wi-Fi로 설치한 뒤, 위의 3단계부터 이어서 하면 됩니다.</>,
    <>
      터미널별 카운터와 영업시간은 {G("/guides/esim/japan-airport-sim-cards", "나리타 공항 유심, 하네다 공항 유심")}에 정리했습니다. 카운터 영업이 끝나는
      21:00 이후 나리타에 도착한다면 {G("/guides/esim/japan-airport-sim-cards#after-9pm", "나리타 공항 SIM 카드")} 항목에서 해당 시간에도 운영 중인 판매처를
      확인하세요. 휴대전화가 eSIM을 아예 지원하지 않는다면 실물 SIM 카드나 {G("/guides/esim/pocket-wifi-vs-esim-japan", "포켓와이파이")}를
      쓰면 됩니다.
    </>,
  ],
  mistakes: {
    label: "자주 하는 실수",
    h2: "일본 eSIM 신호는 잡히지만 인터넷에 연결되지 않는다면?",
    lead: "대부분 일본 eSIM 회선의 데이터 로밍이 꺼져 있기 때문입니다. Simbye의 아이폰 가이드는 데이터 로밍 설정을 여행자가 가장 자주 놓치는 단계로 꼽습니다. 아래의 나머지 다섯 가지 원인은 각각 설정 하나만 바꾸면 해결됩니다.",
    headers: ["실수", "해결 방법"],
    rows: [
      {
        mistake: "일본 eSIM 회선의 데이터 로밍이 꺼져 있음",
        fix: "그 회선에서만 데이터 로밍을 켭니다. 여행용 eSIM이 연결하는 일본 통신망은 휴대전화에서 로밍으로 인식됩니다. Simbye는 선불 요금제에서 이 설정을 켜도 추가 요금이 없다고 안내합니다",
      },
      {
        mistake: "일본 eSIM을 설치했지만 회선을 켜지 않음",
        fix: "아이폰: 설정 → 셀룰러 → 해당 회선 → '이 회선 켜기'. 안드로이드: SIM → 해당 eSIM → SIM 사용(Use SIM)",
      },
      {
        mistake: "모바일 데이터가 여전히 국내 SIM으로 연결됨",
        fix: "셀룰러 데이터(아이폰) 또는 모바일 데이터(안드로이드)에서 일본 회선을 선택하고, '셀룰러 데이터 전환 허용'을 끕니다",
      },
      {
        mistake: "국내 SIM의 데이터 로밍이 켜져 있음",
        fix: "국내 SIM 회선의 데이터 로밍을 끕니다. Apple은 국내 eSIM에서 여전히 로밍 요금이 부과될 수 있다고 안내합니다",
      },
      {
        mistake: "출국 전에 연결을 시험해 봄",
        fix: "eSIM은 일본에서만 연결되므로 출국 전에 '서비스 없음'이 표시되는 것이 정상입니다. 출국 전에 설치하고 도착 후에 켜세요",
      },
      {
        mistake: "모바일 데이터가 느리거나 연결되지 않음(APN)",
        fix: "대부분의 일본 eSIM은 APN을 자동으로 설정합니다. 그렇지 않으면 업체 설정 가이드의 APN을 입력하세요(Sakura Mobile: plus.4g)",
      },
    ],
    sources: ["Simbye: 아이폰에 eSIM 설치하기(영어)", "Simbye: eSIM 설치(영어)", "Apple: 해외 여행 중 eSIM 사용하기(영어)"],
    tail: "더 자세한 해결 방법은 이 페이지 아래에 있습니다.",
  },
  devices: {
    label: "호환 기기",
    h2: "eSIM을 지원하는 기기는?",
    lead: "eSIM은 2018~2019년 이후 출시된 대부분의 휴대전화와 셀룰러 태블릿에서 작동합니다. 요금제를 사기 전에 아래에서 모델을 확인하세요. 어떤 기기든 가장 빠른 확인 방법은 설정을 열어 'eSIM 추가'(안드로이드는 Add mobile plan) 항목이 있는지 보는 것입니다.",
    headers: ["모델", "eSIM 지원"],
    groups: [
      {
        label: "아이폰",
        rows: [
          { model: "iPhone XS / XR", esim: "✓(eSIM 1개)" },
          { model: "iPhone 11 시리즈", esim: "✓(eSIM 1개)" },
          { model: "iPhone 12 시리즈", esim: "✓(eSIM 1개)" },
          { model: "iPhone 13 시리즈", esim: "✓(eSIM 2개)" },
          { model: "iPhone 14 시리즈", esim: "✓(eSIM 2개)" },
          { model: "iPhone 15 시리즈", esim: "✓(eSIM 2개)" },
          { model: "iPhone 16 시리즈", esim: "✓(eSIM 2개)" },
        ],
        note: "Apple은 iPhone XS, XS Max, XR 및 이후 모델을 지원 모델로 안내합니다. 중국 본토에서는 iPhone 18 Pro, 18 Pro Max, iPhone Duo, iPhone 17e, iPhone Air만 eSIM을 지원합니다(Apple 지원, 2026년 11월 17일 확인). 미국에서 판매된 iPhone 14 이후 모델은 eSIM 전용입니다.",
      },
      {
        label: "안드로이드 휴대전화",
        rows: [
          { model: "삼성 갤럭시 S20 이후", esim: "✓" },
          { model: "Google Pixel 3 이후", esim: "✓" },
          { model: "Sony Xperia 10 III 이후", esim: "✓" },
          { model: "OnePlus 12 이후", esim: "✓" },
          { model: "Motorola Razr 시리즈", esim: "✓" },
        ],
        note: "이동통신사에서 구입한 휴대전화는 SIM 잠금이 설정되어 있을 수 있습니다. 출국 전에 SIM 잠금 해제 여부를 확인하세요.",
      },
      {
        label: "아이패드",
        rows: [
          { model: "iPad Pro(3세대 이후, 2018~)", esim: "✓ 지원" },
          { model: "iPad Air(3세대 이후, 2019~)", esim: "✓ 지원" },
          { model: "iPad mini(5세대 이후, 2019~)", esim: "✓ 지원" },
          { model: "iPad(7세대 이후, 2019~)", esim: "✓ 지원" },
          { model: "이전 iPad 모델(2019년 이전)", esim: "✗ 미지원" },
          { model: "Wi-Fi 전용 iPad(모든 모델)", esim: "✗ 미지원" },
        ],
        note: "아이패드는 Wi-Fi + Cellular 모델에서만 eSIM을 쓸 수 있습니다. 설정에 '셀룰러' 메뉴가 없다면 Wi-Fi 전용 모델입니다.",
      },
      {
        label: "안드로이드 태블릿",
        rows: [
          { model: "삼성 갤럭시 탭 S9 / S9+ / S9 Ultra", esim: "✓ 지원" },
          { model: "삼성 갤럭시 탭 S8 / S8+ / S8 Ultra", esim: "✓ 지원" },
          { model: "삼성 갤럭시 탭 S7 FE(5G 모델)", esim: "✓ 지원" },
          { model: "Google Pixel Tablet", esim: "✓ 지원" },
          { model: "Lenovo Tab P12 Pro", esim: "✓ 지원" },
          { model: "갤럭시 탭 S6 이전", esim: "✗ 미지원" },
        ],
        note: "삼성은 연결 → SIM 관리자(SIM manager), Pixel은 네트워크 및 인터넷 → SIM에서 eSIM 추가 항목을 찾으세요.",
      },
    ],
  },
  settings: {
    label: "아이폰과 안드로이드",
    h2: "아이폰과 안드로이드에서 eSIM 설정은 어디에 있나요?",
    paras: [
      <>
        아이폰은 <strong>설정 → 셀룰러</strong>, Google Pixel은 <strong>설정 → 네트워크 및 인터넷 → SIM</strong>, 삼성 갤럭시는{" "}
        <strong>설정 → 연결 → SIM 관리자(SIM manager)</strong>에 있고, 갤럭시의 데이터 로밍은 연결 → 모바일 네트워크(Mobile networks)에
        있습니다(Apple, Google, Simbye, {v.setupDate} 확인). 위의 5단계가 전체 과정입니다.
      </>,
      <>
        eSIM 2개를 쓸 수 있는 아이폰 모델과 여행 회선의 데이터 로밍 설정을 포함한 화면별 안내는{" "}
        {G("/guides/esim/japan-esim-iphone", "아이폰 일본 eSIM 설정 단계")}에 있습니다. 갤럭시와 Pixel 메뉴, eSIM을 지원하는 안드로이드
        휴대전화는 {G("/guides/esim/japan-esim-android", "안드로이드 일본 eSIM: 갤럭시와 Pixel 단계")}에 있습니다. 셀룰러 아이패드와 안드로이드
        태블릿도 같은 순서이며, 화면은 아래에 정리했습니다.
      </>,
    ],
  },
  ipad: {
    label: "아이패드",
    h2: "아이패드에서 eSIM은 어떻게 설정하나요?",
    lead: "과정은 아이폰과 거의 같습니다. 일본 eSIM을 설치한 아이패드 셀룰러 모델은 길 찾기와 번역에 쓰기 좋습니다. 화면이 커서 역 안내도를 보거나 메뉴판을 카메라로 번역하기 쉽고, 무료 Wi-Fi가 불안정한 신칸센 안에서도 LTE로 스트리밍할 수 있습니다.",
    steps: [
      {
        title: "설정 → 셀룰러로 이동",
        desc: "아이패드에서 설정 앱을 엽니다. 왼쪽 메뉴에 '셀룰러'가 있으면 eSIM을 지원하는 아이패드입니다. '셀룰러'가 없으면 Wi-Fi 전용 모델이라 eSIM을 쓸 수 없습니다.",
      },
      {
        title: "'eSIM 추가' 탭",
        desc: "'eSIM 추가'(이전 iPadOS에서는 '셀룰러 요금제 추가')를 선택합니다. QR 코드를 스캔하거나 정보를 직접 입력하라는 안내가 나옵니다.",
      },
      {
        title: "'QR 코드 사용' 탭",
        desc: "옵션에서 'QR 코드 사용'을 선택합니다. 아이패드 카메라가 실행되고 eSIM 업체의 QR 코드를 스캔할 수 있습니다.",
      },
      {
        title: "업체의 QR 코드 스캔",
        desc: "eSIM 업체의 앱, 이메일 또는 내려받은 PDF에서 QR 코드를 엽니다. 카메라가 코드를 읽을 수 있도록 아이패드를 대면 몇 초 안에 스캔됩니다.",
      },
      {
        title: "회선 이름을 '일본'으로 설정하고 도착 후 켜기",
        desc: "알아보기 쉽도록 새 eSIM에 '일본' 같은 이름을 붙입니다. 일본에 도착할 때까지 꺼 두었다가, 도착하면 켜고 셀룰러 데이터용 회선으로 선택합니다.",
      },
    ],
  },
  tablet: {
    label: "안드로이드 태블릿",
    h2: "안드로이드 태블릿에서 eSIM은 어떻게 설정하나요?",
    paras: [
      <>
        eSIM 프로필은 기기마다 따로 필요하므로, 태블릿에도 별도의 요금제가 필요합니다(또는 휴대전화의 핫스팟을 씁니다. 업체마다 핫스팟 허용 조건의
        표현이 다르며, {G("/guides/esim/japan-esim-business", "일본 출장용 eSIM", { plain: true })} 가이드에서 노트북 테더링 기준으로 비교했습니다).{" "}
        <strong>삼성 갤럭시 탭</strong>은 설정 → 연결 → SIM 관리자(SIM manager)에서 추가하고 QR 코드를 스캔한 뒤, 도착할 때까지 프로필을 꺼
        둡니다. <strong>Google Pixel Tablet</strong>은 설정 → 네트워크 및 인터넷 → SIM을 씁니다. 갤럭시와 Pixel 화면은 위에 링크한 안드로이드
        가이드에 있습니다.
      </>,
      <>
        이동통신사(T-Mobile, Verizon, EE 등)에서 구입한 태블릿은 SIM 잠금이 설정되어 있어 일본 eSIM을 쓰지 못할 수 있습니다. 제조사나 SIM 잠금 해제 제품을 파는
        판매점에서 직접 구입한 태블릿은 대부분 문제없이 작동합니다. 휴대전화도 같은 두 가지 조건으로 결정됩니다. 구매 전에 확인할 하드웨어와
        이동통신사 잠금은 {G("/guides/esim/does-esim-work-in-japan", "일본에서 eSIM을 쓸 수 있을까(통신망, 주파수, 휴대전화)")}를 참고하세요.
      </>,
    ],
  },
  dual: {
    label: "듀얼 SIM",
    h2: "국내 SIM과 일본 eSIM을 함께 쓸 수 있나요?",
    tips: [
      {
        title: "일본 모바일 데이터를 쓰면서 국내 번호로 전화 받기",
        desc: "설정 → 셀룰러에서 국내 SIM을 기본 음성 회선(Default Voice Line)으로, 일본 eSIM을 기본 데이터 회선(Default Data)으로 지정합니다. 전화는 국내 번호로 받고, 모바일 데이터는 모두 일본 eSIM으로 연결됩니다. 안드로이드는 설정 → 네트워크 및 인터넷 → SIM에서 일본 eSIM을 모바일 데이터용 기본 SIM으로 지정합니다.",
      },
      {
        title: "도착하면 모바일 데이터를 일본 eSIM으로 전환",
        desc: "도착하면 설정 → 셀룰러 → 셀룰러 데이터에서 일본 eSIM을 선택합니다. 모든 모바일 데이터가 현지 통신망으로 연결됩니다. 국내 SIM은 통화와 SMS용으로 켜져 있지만 모바일 데이터는 쓰지 않으므로 로밍 요금이 나오지 않습니다.",
      },
      {
        title: "국내 SIM의 데이터 로밍 끄기",
        desc: "만약을 위해 설정 → 셀룰러 → [국내 SIM]에서 '데이터 로밍'을 끕니다. 국내 SIM이 연결을 시도해 로밍 요금이 나오는 것을 막을 수 있습니다.",
      },
    ],
  },
  activate: {
    label: "개통 시점",
    h2: "일본 eSIM은 언제 켜야 하나요?",
    paras: [
      <>
        비행기가 착륙한 직후에 켜세요. 그 전에는 켜지 마세요. eSIM은 일본에서만 연결됩니다. 회선을 켜고, 그 회선의 데이터 로밍을 켠 뒤, 모바일
        데이터용으로 선택합니다. Simbye 가이드 기준 약 30초입니다. Simbye는 이 시점부터 사용 기간이 시작되므로, 도착할 때까지 회선을 꺼 두는 것이
        좋습니다.
      </>,
      <>
        국내 SIM으로 통화와 문자를 계속 받고 싶다면 일본 eSIM과 함께 켜 두세요. {"'셀룰러 데이터'"}의 기본값을 일본 eSIM으로 지정하면 모든 모바일 데이터는
        일본 eSIM으로 사용됩니다.
      </>,
    ],
  },
  trouble: {
    label: "문제 해결",
    h2: "eSIM이 연결되지 않으면 무엇부터 해야 하나요?",
    items: [
      { title: "스캔 후 'eSIM이 작동하지 않음'", desc: "휴대전화를 재시동하세요. 완전히 재시동하면 eSIM 프로필 등록 오류 등 설정 문제 대부분이 해결됩니다." },
      {
        title: "개통 후 '신호 없음'",
        desc: "APN 설정을 확인하세요. 설정 → 셀룰러 → 셀룰러 데이터 네트워크(Cellular Data Network)로 이동해 업체 설정 가이드의 APN 정보를 입력합니다.",
      },
      { title: "'QR 코드가 스캔되지 않음'", desc: "활성화 코드를 직접 입력하세요. 대부분의 업체는 QR 코드와 함께 텍스트 코드를 제공하므로 그것을 쓰면 됩니다." },
      {
        title: "'휴대전화가 잠겨 있다'는 표시",
        desc: "기기에 통신사 SIM 잠금이 설정되어 있습니다. 출국 전에 국내 이동통신사에 SIM 잠금 해제를 요청하세요. 보통 24~48시간이 걸립니다.",
      },
    ],
  },
  fixLabel: "단계별 해결 방법",
  fixes: [
    {
      title: "해결 1: eSIM이 개통되지 않았을 때",
      steps: [
        "eSIM 업체 앱(Airalo, eSIM Go, Holafly 등)을 엽니다",
        "앱에서 일본 요금제를 찾아 개통 상태를 확인합니다",
        "eSIM 프로필이 설치되었지만 활성화되지 않았다면 '활성화'를 탭합니다",
        "비행기 모드를 켰다가 끄면 통신망을 다시 검색합니다",
        "기기가 통신망에 연결될 때까지 30~60초 기다립니다",
      ],
    },
    {
      title: "해결 2: 데이터 회선이 잘못 선택되었을 때(아이폰)",
      steps: [
        "설정 → 셀룰러를 엽니다",
        "화면 위쪽의 '셀룰러 데이터'를 탭합니다",
        "목록에서 일본 eSIM 회선을 선택합니다",
        "'셀룰러 데이터 전환 허용'이 켜져 있는지 확인합니다",
        "홈 화면으로 돌아가 연결을 확인합니다",
      ],
    },
    {
      title: "해결 3: 데이터 회선이 잘못 선택되었을 때(안드로이드)",
      steps: [
        "설정 → 네트워크 및 인터넷 → SIM을 엽니다",
        "일본 eSIM을 모바일 데이터용 기본 SIM으로 선택합니다",
        "필요하면 그 SIM의 '모바일 데이터'를 켭니다",
        "모바일 데이터용 기본 SIM이 올바르게 지정되었는지 확인합니다",
        "변경이 적용되지 않으면 휴대전화를 재시동합니다",
      ],
    },
  ],
  apn: {
    label: "해결 4",
    h2: "해결 4: 일본 eSIM의 APN 설정은?",
    lead: "주요 일본 eSIM 업체는 대부분 설치 중에 APN을 자동으로 설정합니다. 하지만 모바일 데이터가 안 되고 다른 설정이 모두 맞다면 APN 설정을 직접 확인해 보세요. 업체별 설정은 다음과 같습니다.",
    headers: ["업체", "APN 설정"],
    providers: ["Airalo(SoftBank 기본)", "eSIM Go(Docomo)", "Holafly(SoftBank)", "Sakura Mobile"],
    auto: "자동 설정",
    iphone: (
      <>
        <strong>아이폰에서 APN 직접 설정:</strong> 설정 → 셀룰러 → 셀룰러 데이터 네트워크(Cellular Data Network) → APN으로 이동해 위 표의 APN
        값을 입력합니다. 업체가 따로 안내하지 않는 한 사용자 이름과 암호는 비워 둡니다.
      </>
    ),
    android: (
      <>
        <strong>안드로이드에서 APN 직접 설정:</strong> 설정 → 네트워크 및 인터넷 → SIM → [해당 eSIM] → 액세스포인트 네임(APN)으로 이동합니다. +
        아이콘을 탭해 새 APN을 추가하고 안내받은 값을 입력합니다.
      </>
    ),
  },
  locked: {
    label: "해결 5",
    h2: "해결 5: 휴대전화에 통신사 SIM 잠금이 설정되어 있다면?",
    lead: "eSIM을 제대로 설치하고 활성화했는데도 '서비스 없음'이나 'SIM이 지원되지 않음'이 표시된다면 기기에 통신사 SIM 잠금이 설정되어 있을 수 있습니다. 국내 이동통신사가 자사 SIM 카드만 쓰도록 휴대전화를 제한한 상태입니다.",
    steps: [
      {
        title: "휴대전화의 SIM 잠금 여부 확인",
        desc: "아이폰: 설정 → 일반 → 정보 → 이동통신사 잠금으로 이동합니다. 'SIM 제한 없음'이라고 표시되면 SIM 잠금 해제 상태입니다. 안드로이드: 다른 이동통신사의 SIM을 넣어 보고, 작동하면 SIM 잠금 해제 상태입니다.",
      },
      {
        title: "이동통신사에 SIM 잠금 해제 요청",
        desc: "출국 전에 국내 이동통신사에 문의하세요. 대부분의 이동통신사는 약정 기간이 끝난 휴대전화의 SIM 잠금을 해제해 줍니다. 처리에 영업일 기준 1~5일이 걸릴 수 있습니다.",
      },
      {
        title: "대안: 포켓와이파이 렌털",
        desc: (
          <>
            제때 SIM 잠금을 해제하지 못한다면, 공항이나 호텔에서 빌리는 {G("/guides/esim/pocket-wifi-vs-esim-japan", "포켓와이파이")}는 휴대전화의
            SIM 잠금 상태와 관계없이 쓸 수 있습니다.
          </>
        ),
      },
    ],
  },
  support: {
    label: "문의",
    h2: "그래도 안 되면 어디에 문의하나요?",
    lead: "위의 방법으로도 해결되지 않으면 업체에 문의하세요. 대부분의 문제는 eSIM 불량이 아니라 설정 문제이며, 고객 지원에서 프로필을 다시 발급하거나 연결에 실패한 요금제의 결제 금액을 환불해 줄 수 있습니다.",
    headers: ["업체", "고객 지원 채널"],
    channels: ["앱 내 24시간 실시간 채팅", "이메일 지원", "실시간 채팅", "영어 전화 상담"],
  },
  recommend: {
    label: "추천",
    h2: "어떤 eSIM을 사야 하나요?",
    lead: "eSIM 설치 방법을 확인했다면 이제 이용할 업체를 고를 차례입니다. 일본용 추천은 다음과 같습니다.",
    headers: ["추천 대상", "업체", "내용"],
    bestFor: ["종합 추천", "무제한 데이터", "가성비", "장기 체류"],
    // "$4.00 / 1 GB / 3일" -> "1 GB / 3일 요금제 $4.00부터" (same figures, Korean word order)
    from: (p) => {
      const m = p.match(/^(\S+) \/ (.+)$/) ?? p.match(/^(\S+) \((.+)\)$/);
      return m ? `${m[2]} 요금제 ${m[1]}부터` : `${p}부터`;
    },
    dealCta: "보기 →",
    reviewCta: "후기 보기 →",
    more: (
      <>
        무엇을 고를지 모르겠다면 {G("/guides/esim/best-esim-japan", "전체 비교 보기 →")} 여행 유형별 가격과 공항 구매·출국 전 구매 비교는{" "}
        {G("/guides/esim", "일본 eSIM 가이드")}에 있습니다.
      </>
    ),
  },
  more: (
    <>
      휴대전화가 eSIM을 지원하지 않는다면 {G("/guides/esim/japan-sim-card-vs-esim-2026", "일본 SIM 카드 vs eSIM")} 가이드에서 실물 SIM 카드를
      다룹니다. 여행이 길다면 설치 전에 사용 기간을 확인하세요. {G("/guides/esim/japan-esim-2-weeks", "일본 2주 여행용 eSIM")}에 14일 내내 쓸 수 있는
      요금제를 정리했습니다.
    </>
  ),
  faq: [
    {
      q: "일본 eSIM은 어떻게 준비하나요?",
      a: `출국 전에 일본 eSIM을 온라인으로 구매하고, 집에서 Wi-Fi에 연결해 QR 코드로 설치한 뒤, 도착하면 회선을 켜고 그 회선에서만 데이터 로밍을 켭니다. Simbye 설치 가이드 기준 설치는 약 2분, 켜는 데는 약 30초가 걸립니다${
        v.weekRange ? `. 1주일 동안 쓸 3~10 GB 데이터 요금제는 약 ${v.weekRange}입니다(가격 ${v.checked} 확인)` : ""
      }. 휴대전화가 eSIM을 지원하고(iPhone XS 이후, 실물 SIM과 eSIM을 함께 쓰려면 Pixel 3a 이후) 이동통신사 잠금이 해제되어 있어야 합니다(Apple, Google 도움말, ${v.checklistDate} 확인).`,
    },
    {
      q: "일본 eSIM은 출국 전, 공항, 매장 중 어디서 사야 하나요?",
      a: `출국 전에 온라인으로 사세요. 나리타(33곳)와 하네다(10곳)는 주로 실물 SIM 카드와 포켓와이파이를 팔고 카운터 영업시간이 있으며, 하네다 제3터미널에 24시간 eSIM 자판기가 1대 있습니다. 공항에서 파는 AnyFone JAPAN SIM은 7일 무제한 ¥7,150입니다(${v.airportDate} 확인). 빅카메라, 코지마, 소프맵은 IIJ의 Japan Travel SIM Unlimited를 파는데, 판매처별 가격이 다른(오픈 프라이스) 데이터 전용 실물 nanoSIM입니다(IIJ, ${v.whereDate} 확인). eSIM 없이 도착했다면 온라인으로 여행용 eSIM을 사서 공항 Wi-Fi로 설치할 수 있습니다.`,
    },
    {
      q: "일본 eSIM을 쓰려면 데이터 로밍을 켜야 하나요?",
      a: "네, 일본 eSIM 회선에서만 켭니다. 여행용 eSIM이 연결하는 일본 통신망은 휴대전화에서 로밍으로 인식되므로, 데이터 로밍이 꺼져 있으면 신호는 잡혀도 인터넷이 되지 않습니다. Simbye는 선불 요금제에서 이 설정을 켜도 추가 요금이 없다고 안내합니다. 국내 SIM의 데이터 로밍은 꺼 두세요. Apple은 국내 eSIM에서 여전히 로밍 요금이 부과될 수 있다고 안내합니다.",
    },
    {
      q: "일본 eSIM은 출국 전과 도착 후 중 언제 설치하나요?",
      a: "출국 전에 집에서 Wi-Fi로 설치하세요. Apple은 eSIM을 활성화할 때 Wi-Fi 네트워크 또는 핫스팟 연결을 요구합니다. 회선은 꺼 두었다가 도착하면 켜고 모바일 데이터 회선으로 지정합니다. 먼저 업체의 사용 기간 규정을 확인하세요. 일부 요금제는 일본 도착일이 아니라 eSIM 설치일부터 이용 기간이 시작됩니다.",
    },
    {
      q: "내 휴대전화로 일본 eSIM을 쓸 수 있나요?",
      a: `Apple은 iPhone XS, iPhone XS Max, iPhone XR 및 이후 모델을, Google은 Pixel 3a 이후 모델에서 실물 SIM과 eSIM을 함께 쓸 수 있다고 안내합니다(Pixel 7 이후는 이동통신사가 허용하면 eSIM 2개를 동시에 사용). 휴대전화는 이동통신사 잠금도 해제되어 있어야 합니다. 아이폰은 설정 → 일반 → 정보에서 '이동통신사 잠금' 옆에 'SIM 제한 없음'이 표시됩니다(${v.setupDate} 확인).`,
    },
  ],
  related: [
    { en: "/guides/esim/best-esim-japan", title: "" },
    { en: "/guides/esim/japan-esim-iphone", title: "아이폰용 일본 eSIM 추천(2026): 설정과 추천 업체" },
    { en: "/guides/esim/airalo-japan-review", title: "" },
    { en: "/guides/esim/pocket-wifi-vs-esim-japan", title: "일본 포켓와이파이 vs eSIM: 어느 쪽이 나을까?" },
    { en: "/guides/esim/best-esim-japan-reddit", title: "" },
  ],
  banner: {
    title: "일본 eSIM을 고를 준비가 되었나요?",
    desc: "Airalo, Holafly, eSIM Go, Sakura Mobile을 가격, 통신망, 기능으로 한 번에 비교했습니다.",
    cta: "eSIM 전체 비교 보기 →",
  },
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/ko/guides/esim/how-to-set-up-esim-japan") } });

export default function KoHowToSetUpEsimJapanPage({ updated }: { updated: PageUpdated }) {
  return <EsimSetupIntl locale="ko" makeCopy={ko} updated={updated} />;
}
