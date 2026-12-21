import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import styles from "../../../../styles/BestEsimJapan.module.css";
import { seoTags } from "../../../../components/IntlSeo";
import {
  KLOOK_REL,
  Breadcrumb,
  Disclosure,
  FaqList,
  Related,
  TRAIL_BASE,
  breadcrumbJsonLd,
  faqJsonLd,
  type Crumb,
  type FaqItem,
} from "../../../../components/IntlChrome";
import KlookLink from "../../../../components/KlookLink";
import KlookDeals from "../../../../components/KlookDeals";
import KlookTourPicks from "../../../../components/KlookTourPicks";
import KlookTripPrep from "../../../../components/KlookTripPrep";
import KlookSameDayCards from "../../../../components/KlookSameDayCards";
import BookingEsimCard from "../../../../components/BookingEsimCard";
import { GygCompareButton } from "../../../../components/GygCompare";
import { gygSanrioPuroland } from "../../../../lib/gyg-links";
import {
  klookEsim,
  naritaLimousineBus,
  sanrioPurolandTicket,
  shibuyaFoodCultureWalkingTour,
  tokyoBaySunsetCruise,
  tokyoSightseeingBusTour,
  tokyoStayAreas,
  tokyoSubwayTicket,
  warnerBrosStudioTourTokyo,
  type KlookSameDayCard,
  type KlookTripPrepItem,
} from "../../../../lib/klook-links";
import { klookFor, withKlookLocale } from "../../../../lib/klook-locale";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";
import { articleJsonLd } from "../../../../lib/structured-data";
import { JSONLD_LANG, dateLabel, monthLabel } from "../../../../lib/i18n";
import { EsimCtaBottom, EsimCtaTop } from "../../../../components/EsimCta";

// Mirrors the English page (/guides/attractions/sanrio-puroland-tickets) section by section as of
// 2026-12-08 (task-jtk-20261207-TR01), the R06 version of 7 Dec 2026: same sections, tables, FAQ
// and Klook CTAs in the same order. Every figure, date and source is the English page's
// (puroland.jp, read 7 Dec 2026); nothing is added. Title term: 산리오 퓨로랜드 입장권 — the form
// MyRealTrip and WAUG list the ticket under, and how Korean guides (japan.travel/ko) write the park.

const LOCALE = "ko" as const;
const ROUTE = "/ko/guides/attractions/sanrio-puroland-tickets";
const GYG_SLUG = "sanrio-puroland-tickets";
const TITLE = "산리오 퓨로랜드 입장권 2026: 가격, 우선 입장, 온라인과 현장";
const H1 = "산리오 퓨로랜드 입장권 2026: 가격, 우선 입장권, 온라인 vs 현장 구매";
const DESC =
  "산리오 퓨로랜드 입장권 가격 2026: 현장 성인 ¥3,900~¥6,900(날짜별), 온라인은 ¥100 저렴. 우선 입장 PUROPASS ¥1,500, 필요한 시간과 가는 방법.";

const CHECKED_ISO = "2026-12-07";
const CHECKED = dateLabel(CHECKED_ISO, LOCALE);
const OPEN_TODAY = "9:00~18:00";

const TICKET_URL = klookFor(sanrioPurolandTicket.url, LOCALE);
const ESIM_URL = klookFor(klookEsim.url, LOCALE);
const SHINJUKU_HOTELS_URL = klookFor(tokyoStayAreas[0].url, LOCALE);

const linkStyle = { color: "var(--red)", fontWeight: 600 } as const;
const officialLink = { color: "var(--text)", fontWeight: 600 } as const;

function LastChecked({ sources }: { sources: { label: string; href: string }[] }) {
  return (
    <p className={styles.bodyText} style={{ marginTop: "0.75rem", fontSize: "0.82rem", color: "var(--text-muted)" }}>
      최종 확인: {CHECKED_ISO}. 공식 출처:{" "}
      {sources.map((s, i) => (
        <span key={s.href}>
          {i > 0 ? ", " : ""}
          <a href={s.href} target="_blank" rel="noopener" style={officialLink}>
            {s.label}
          </a>
        </span>
      ))}
      .
    </p>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className={styles.tableWrap}>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {head.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  <td key={c} className={c === 0 ? styles.tdProvider : undefined} style={{ fontSize: "0.88rem" }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const ticketTypeRows = [
  {
    ticket: "추천: 공식 e-Passport(온라인 1일 패스포트)",
    price: "성인 ¥3,800~¥6,800, 어린이·시니어 ¥2,700~¥5,700(현장보다 ¥100 저렴)",
    where: "Sanrio+ 계정으로 puroland.jp에서 구매. 입장 예약이 포함됩니다",
  },
  {
    ticket: "현장 구매 1일 패스포트(Day Passport)",
    price: "성인 ¥3,900~¥6,900, 어린이(3~17세)·시니어(65세 이상) ¥2,800~¥5,800, 3세 미만 무료",
    where: "매표소. 개장 30분 전부터 폐장 90분 전까지",
  },
  {
    ticket: "Afternoon Passport(오후 패스포트, 14:00부터 입장)",
    price: "성인 ¥2,800~¥4,600, 어린이·시니어 ¥2,500~¥4,300",
    where: "공식 e-Passport 또는 매표소",
  },
  {
    ticket: "예매 대행 사이트 입장권(클룩, KKday, 마이리얼트립)",
    price: "판매처별로 방문 날짜에 해당하는 요금이 결제 화면에 표시됩니다",
    where: "puroland.jp의 외국인 방문객 안내 페이지에 판매처로 안내되어 있습니다. 입장권 문의는 판매처에 하세요",
  },
  {
    ticket: "PUROPASS(우선 이용권) 우선 입장: 대기 줄에 서지 않고 먼저 입장할 수 있는 티켓",
    price: "1인 ¥1,500 또는 2인 ¥2,500, 성인과 어린이 요금 동일",
    where: "로손 티켓에서 사전 판매(회원 가입 필요). 입장권이 아닙니다",
  },
  {
    ticket: "퍼레이드 PUROPASS(지정석)",
    price: "맨 앞줄 ¥3,000, S석 ¥2,000, A석 또는 입석 ¥1,000",
    where: "로손 티켓에서 사전 판매. 수량 한정",
  },
  {
    ticket: "파크 안 PUROPASS(극장, 보트 어트랙션, 캐릭터 그리팅)",
    price: "당일 파크 안에 표시되는 요금",
    where: "방문 당일 퓨로랜드 안에서 판매",
  },
  {
    ticket: "VIP Tours(VIP 투어: 전용 가이드, 우선 이용 통로, 퍼레이드 좌석, 식사)",
    price: "3명까지 ¥400,000부터, 1명 추가마다 +¥120,000(최대 10명)",
    where: "puroland.jp/language/plan-vip/의 신청 양식. 하루 1팀, 최대 5시간",
  },
];

const priceRows = [
  {
    ticket: "추천: 현장 구매 성인 1일 패스포트",
    weekday: "¥3,900~¥5,600",
    weekend: "¥5,600~¥6,600",
    band: "¥3,900~¥6,900. 공식 e-Passport는 ¥100 저렴",
  },
  { ticket: "1일 패스포트: 성인(18~64세)", weekday: "¥3,900~¥5,600", weekend: "¥5,600~¥6,600", band: "¥3,900~¥6,900" },
  { ticket: "1일 패스포트: 어린이(3~17세) 또는 시니어(65세 이상)", weekday: "¥2,800~¥4,500", weekend: "¥4,500~¥5,500", band: "¥2,800~¥5,800" },
  { ticket: "Afternoon Passport(14:00부터 입장): 성인", weekday: "¥2,800~¥3,800", weekend: "¥3,800~¥4,400", band: "¥2,800~¥4,600" },
  { ticket: "Afternoon Passport: 어린이 또는 시니어", weekday: "¥2,500~¥3,500", weekend: "¥3,500~¥4,100", band: "¥2,500~¥4,300" },
  { ticket: "3세 미만", weekday: "무료", weekend: "무료", band: "무료" },
  { ticket: "PUROPASS 우선 입장(대기 시간을 줄이는 추가 이용권, 입장권 아님)", weekday: "¥1,500", weekend: "¥1,500", band: "2인 ¥2,500" },
];

const gateRows = [
  {
    way: "추천: 온라인으로 사는 공식 e-Passport",
    weekday: "¥3,800~¥5,500",
    weekend: "¥5,500~¥6,500",
    saving: "현장 요금보다 ¥100 저렴",
    reservation: "포함. 전날 23:59까지 취소 가능",
  },
  {
    way: "현장 매표소에서 당일 구매",
    weekday: "¥3,900~¥5,600",
    weekend: "¥5,600~¥6,600",
    saving: "캘린더 요금(어린이·시니어 ¥2,800~¥5,500)",
    reservation: "따로 예약. 당일 예약은 남은 자리가 있을 때만 가능",
  },
  {
    way: "현장 구매 + 공식 해외 방문객 쿠폰",
    weekday: "¥3,700~¥5,400",
    weekend: "¥5,400~¥6,400",
    saving: "현장 요금보다 ¥200 저렴. 쿠폰 1장당 최대 5명까지 이용 가능, 2027년 3월 31일까지 유효",
    reservation: "따로 예약. 매표소에서는 여전히 줄을 서야 합니다",
  },
  {
    way: "클룩 바우처(온라인 여행사)",
    weekday: "결제 화면에서 방문일 요금 표시",
    weekend: "결제 화면에서 방문일 요금 표시",
    saving: "클룩 자체 요금과 프로모션. 방문일의 e-Passport 요금과 비교하세요",
    reservation: "바우처 안내를 따르세요. 클룩의 취소 조건은 결제 전에 표시됩니다",
  },
];

const hoursRows = [
  {
    period: "요약",
    weekday: "9:00~10:00 개장, 17:00 또는 18:00 폐장",
    weekend: "1월까지 8:30~18:00, 2월부터 10:00~18:00",
  },
  {
    period: "2026년 12월 7일~27일",
    weekday: "9:00~18:00 또는 9:30~17:00(12월 11일, 25일은 8:30~18:00)",
    weekend: "8:30~18:00",
  },
  { period: "2026년 12월 28일~2027년 1월 5일", weekday: "매일 8:30~18:00", weekend: "8:30~18:00" },
  {
    period: "2027년 1월 8일~31일",
    weekday: "9:30~17:00(1월 18일(월), 25일(월)은 8:30~18:00)",
    weekend: "8:30~18:00(공휴일인 1월 11일(월) 포함)",
  },
  {
    period: "2027년 2월~3월",
    weekday: "10:00~17:00(2월 16일과 3월 25일부터는 매일 10:00~18:00)",
    weekend: "10:00~18:00(공휴일인 2월 11일, 2월 23일, 3월 22일 포함)",
  },
  {
    period: "휴무일",
    weekday: "12월 9일, 10일 · 1월 6일, 7일, 13일, 14일 · 2월 10일, 17일, 18일, 24일, 25일 · 3월 10일, 11일, 17일, 18일",
    weekend: "2027년 3월 31일까지 주말 휴무일 없음",
  },
  {
    period: "매표소",
    weekday: "개장 30분 전부터 폐장 90분 전까지",
    weekend: "평일과 같음",
  },
  {
    period: "권장 관람 시간",
    weekday: "퍼레이드 2회와 극장 공연 2편을 모두 보려면 하루 종일. Afternoon Passport는 14:00부터 입장",
    weekend: "평일과 같음. 주말에는 운영 시간이 길어 저녁 공연 횟수가 늘어납니다",
  },
  {
    period: "가는 방법",
    weekday: "다마센터역(게이오선, 오다큐선, 다마 모노레일)에서 도보 5분",
    weekend: "신주쿠에서 게이오선 특급으로 약 30분",
  },
];

const bookingRows = [
  {
    route: "공식 e-Passport: 가장 추천하는 방법",
    when: "방문일 전에 puroland.jp에서(Sanrio+ 계정). 당일 매표소 요금보다 ¥100 저렴",
    rule: "입장 예약이 포함된 유일한 패스포트입니다. 날짜 지정, 전날까지 취소 가능",
  },
  {
    route: "클룩 바우처 + 입장 예약",
    when: "출국 전에, 한국어 결제 화면과 해외 발급 카드로",
    rule: "클룩 자체 취소 조건이 결제 전에 표시됩니다. 입장 예약 방법은 바우처에서 확인하세요",
  },
  {
    route: "로손·패밀리마트 편의점 입장권",
    when: "일본 현지 매장 또는 일본어 웹사이트에서",
    rule: "날짜 지정, 취소 불가. 입장 예약은 따로 해야 합니다",
  },
  {
    route: "당일 매표소",
    when: "개장 30분 전부터 폐장 90분 전까지",
    rule: "입장 예약이 따로 필요합니다. 당일 예약분은 개장 무렵 추가되지만 남은 자리가 있을 때만 가능합니다",
  },
  {
    route: "PUROPASS 우선 이용권",
    when: "우선 입장과 퍼레이드 좌석은 사전 판매(로손 티켓, 회원 가입 필요), 극장과 놀이기구 이용권은 당일 파크 안에서 판매",
    rule: "수량 한정, 구매 후 환불 불가",
  },
];

const busyRows = [
  {
    signal: "요금 범위 상단에 가까운 날짜",
    meaning: "퓨로랜드는 예상 방문객 수에 따라 요금을 정하며, 방문객을 분산하기 위해 2026년 8월 1일에 요금 범위를 넓혔습니다",
    action: "출국 전에 패스포트와 입장 예약을 마치세요",
  },
  {
    signal: "¥3,900(성인 1일 패스포트)에 가까운 날짜",
    meaning: "파크가 그날 방문객이 적을 것으로 예상합니다",
    action: "가장 저렴한 날이고, 날짜를 조정할 수 있다면 가장 좋은 선택입니다",
  },
  {
    signal: "매표소가 붐비는 시간",
    meaning: "공식 해외 방문객 페이지는 기다려야 할 수 있다고 안내합니다",
    action: "매표소에서 줄을 서서 구매하기보다 전자 입장권을 미리 준비하세요",
  },
  {
    signal: "휴무일",
    meaning: "파크는 운영하지 않는 날이 있으며, 스케줄 페이지에 표시됩니다",
    action: "날짜를 정하기 전에 puroland.jp/schedule/을 확인하세요",
  },
];

const accessRows = [
  {
    from: "추천: 신주쿠에서 게이오선",
    route: "하시모토행 게이오선 특급으로 게이오 다마센터역 하차. 중앙 개찰구로 나와 왼쪽",
    time: "약 30분, 그 후 도보 5분",
    fare: "IC 카드 ¥356, 승차권 ¥360",
  },
  {
    from: "신주쿠에서 오다큐선",
    route: "오다큐선으로 오다큐 다마센터역 하차(신유리가오카에서 약 12분). 서쪽 개찰구로 나와 왼쪽",
    time: "역에서 도보 5분",
    fare: "정확한 운임은 오다큐 신주쿠역의 운임표에서 확인하세요",
  },
  {
    from: "다치카와",
    route: "다마 모노레일로 다마센터역",
    time: "약 23분, 그 후 도보 5분",
    fare: "—",
  },
  {
    from: "나리타 또는 하네다 공항",
    route: "공항 리무진 버스로 게이오 다마센터역",
    time: "약 90~140분",
    fare: "나리타에서 ¥1,700(어린이는 반액)",
  },
];

const dayPlanRows = [
  {
    slot: "추천: 약 4시간",
    plan: "퍼레이드 1회(25분), KAWAII KABUKI(40분), beyond words(25분)에 캐릭터 그리팅과 보트 어트랙션까지",
    ticket: "오전에는 1일 패스포트, 또는 14:00부터 Afternoon Passport",
  },
  {
    slot: "오전, 개장부터 13:00 무렵까지",
    plan: "KAWAII KABUKI 9:45 → 퍼레이드 11:00 → beyond words 12:15. 개장 시간에 캐릭터 그리팅용 디지털 번호표를 받으세요",
    ticket: "1일 패스포트",
  },
  {
    slot: "오후, 14:00부터 폐장까지(약 4시간)",
    plan: "퍼레이드 15:00 → KAWAII KABUKI 16:00 → beyond words 17:35, 18:00 폐장",
    ticket: "Afternoon Passport, 성인 ¥2,800부터",
  },
  {
    slot: "하루 종일(8~9시간)",
    plan: "퍼레이드 2회(11:00, 15:00), 극장 공연 2편, 캐릭터 그리팅, 보트 어트랙션, 숍",
    ticket: "1일 패스포트. 공연이나 놀이기구 시간을 정해 두려면 PUROPASS 추가",
  },
];

const whoFor = [
  {
    title: "1일 패스포트를 추천하는 경우",
    desc: "퍼레이드와 공연을 보고 싶을 때입니다. 퓨로랜드의 중심은 놀이기구가 아니라 퍼레이드와 공연입니다. 하루 종일 이용하는 성인 요금은 가장 저렴한 날 ¥3,900, 가장 붐비는 날 ¥6,900이며, ¥3,000 차이는 전적으로 방문 날짜에 따라 정해집니다.",
  },
  {
    title: "Afternoon Passport를 추천하는 경우",
    desc: "다른 일정 사이에 퓨로랜드를 넣거나, 하루 종일 관람하기 힘든 어린아이와 함께 방문할 때입니다. 14:00부터 입장하며 성인 ¥2,800부터로, 가장 저렴한 1일 패스포트보다 약 ¥1,000 저렴합니다.",
  },
  {
    title: "날짜를 옮기는 것이 좋은 경우",
    desc: "일정에 조금이라도 여유가 있을 때입니다. 퓨로랜드는 예상 방문객 수에 따라 요금을 정하고, 방문객 분산을 위해 2026년 8월 1일에 요금 단계를 늘렸습니다. 따라서 요금이 더 저렴한 날짜에 방문하는 것이 입장권 비용을 가장 많이 절약하는 방법입니다.",
  },
];

const steps = [
  {
    title: "방문일의 요금을 확인하세요",
    desc: `퓨로랜드는 단일 요금이 아니라 날짜별 요금을 캘린더에 공개합니다. 성인 1일 패스포트는 ¥3,900~¥6,900이고, 붐비는 시기에는 낮은 요금이 아예 없는 날도 있습니다. 구매 페이지로 이동하기 전에 요금 캘린더부터 확인하세요. ${CHECKED} 확인.`,
  },
  {
    title: "패스포트 구매: 공식 e-Passport 또는 클룩",
    desc: "파크는 매표소보다 저렴한 자체 e-Passport를 권장하며, 입장 예약이 포함된 유일한 패스포트입니다. Sanrio+ 계정이 필요하고 전날까지 취소할 수 있습니다. 클룩은 같은 입장권을 한국어 결제 화면과 전자 입장권으로 판매하므로, 일본 사이트에서 해외 발급 카드가 결제되지 않을 때 도움이 됩니다.",
  },
  {
    title: "공식 e-Passport가 아니라면 입장 예약을 등록하세요",
    desc: `가장 놓치기 쉬운 단계입니다. 공식 입장권 안내에 따르면 입장 예약이 없는 방문객은 입장할 수 없고 패스포트도 환불되지 않으며, 입장 예약만으로도 입장할 수 없습니다. ${CHECKED} 확인.`,
  },
  {
    title: "공연, 놀이기구, 퍼레이드 좌석이 중요할 때만 PUROPASS를 추가하세요",
    desc: "우선 입장은 ¥1,500, 퍼레이드 좌석은 ¥1,000~¥3,000입니다. 수량 한정이고 환불되지 않으므로 날짜를 확정한 뒤에 구매하세요.",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "2026년 산리오 퓨로랜드 입장권은 얼마인가요?",
    a: `현장 구매 1일 패스포트는 날짜에 따라 18~64세 성인 ¥3,900~¥6,900, 3~17세 어린이와 65세 이상 시니어 ¥2,800~¥5,800입니다. 2026년 12월 7일부터 2027년 2월 28일까지 성인 요금은 평일 ¥3,900~¥5,600, 주말과 공휴일 ¥5,600~¥6,600입니다. 14:00부터 입장하는 Afternoon Passport는 성인 ¥2,800~¥4,600입니다. 3세 미만은 무료입니다. ${CHECKED}에 puroland.jp에서 확인했습니다.`,
  },
  {
    q: "산리오 퓨로랜드 입장권은 온라인과 현장 중 어디서 사는 것이 좋나요?",
    a: `온라인 구매를 추천합니다. 공식 e-Passport는 현장 요금보다 ¥100 저렴하고, 입장에 필요한 입장 예약이 포함된 유일한 입장권입니다. 외국인 방문객은 매표소에서 공식 할인 쿠폰을 제시하고 ¥200 할인을 받을 수 있지만(5명까지, 2027년 3월 31일까지 유효), 매표소에 줄을 서야 하고 입장 예약도 따로 해야 합니다. ${CHECKED}에 puroland.jp에서 확인했습니다.`,
  },
  {
    q: "산리오 퓨로랜드 우선 입장권은 구매할 만할까요?",
    a: `주말과 공휴일이라면 대체로 그렇습니다. 공식 우선 입장권은 PUROPASS 우선 입장으로 1인 ¥1,500, 2인 ¥2,500이며 로손 티켓에서 사전 판매합니다. 극장, 놀이기구, 캐릭터 그리팅 이용권은 당일 파크 안에서 판매합니다. PUROPASS는 입장권이 아니므로 패스포트와 입장 예약이 따로 필요하고, 환불되지 않습니다. ${CHECKED}에 puroland.jp에서 확인했습니다.`,
  },
  {
    q: "산리오 퓨로랜드를 둘러보는 데 얼마나 걸리나요?",
    a: `약 4시간이면 퍼레이드 1회와 극장 공연 2편을 볼 수 있습니다. 2026년 12월 7일과 12일 기준 KAWAII KABUKI는 9:45, 퍼레이드는 11:00, beyond words는 12:15에 시작하고, 14:00 이후에는 퍼레이드 15:00, KAWAII KABUKI 16:00, beyond words 17:35로 같은 구성이 이어집니다. 두 차례의 퍼레이드를 모두 관람하려면 하루 종일 머무르세요. ${CHECKED}에 puroland.jp 스케줄에서 확인했습니다.`,
  },
  {
    q: "산리오 퓨로랜드 입장권은 미리 예매해야 하나요?",
    a: `사실상 사전 예매가 필요합니다. 입장하려면 패스포트와 함께 방문일의 입장 예약이 필요하고, 예약이 없으면 입장할 수 없습니다. 매표소는 개장 30분 전부터 폐장 90분 전까지 당일 패스포트를 판매하지만, 당일 입장 예약은 남은 자리가 있을 때만 가능합니다. ${CHECKED}에 puroland.jp에서 확인했습니다.`,
  },
];

const answerCards: KlookSameDayCard[] = [
  {
    kind: "호텔",
    label: "신주쿠 주변 호텔",
    ctaLabel: "클룩에서 신주쿠 호텔 확인 →",
    url: SHINJUKU_HOTELS_URL,
    why: "게이오 다마센터역으로 가는 게이오선 특급은 신주쿠에서 출발해 약 30분 걸리므로, 신주쿠에 숙소를 잡으면 8:30이나 9:30 개장에 맞춰 가까운 역에서 바로 출발할 수 있습니다.",
  },
  {
    kind: "eSIM",
    label: "클룩 일본 eSIM",
    ctaLabel: "클룩 eSIM 보기 →",
    url: ESIM_URL,
    why: "퓨로랜드에서는 공연 시간, 그리팅용 디지털 번호표, 당일 입장 예약을 모두 휴대폰으로 확인하므로, 호텔 Wi-Fi뿐 아니라 파크 안에서도 모바일 데이터가 필요합니다.",
  },
];

const compareCards: KlookSameDayCard[] = [
  answerCards[0],
  {
    kind: "지하철 패스",
    label: "도쿄 서브웨이 티켓(24·48·72시간)",
    ctaLabel: "서브웨이 티켓 확인 →",
    url: klookFor(tokyoSubwayTicket.url, LOCALE),
    why: "퓨로랜드에 가는 교통편에는 사용할 수 없지만(다마센터로 가는 게이오선과 오다큐선은 대상이 아닙니다), 퓨로랜드 방문 전후의 도쿄 시내 일정에서 도쿄 메트로와 도에이 지하철을 24·48·72시간 이용할 수 있습니다.",
  },
  answerCards[1],
];

const tripPrepItems: KlookTripPrepItem[] = [
  {
    label: "신주쿠 주변 호텔",
    ctaLabel: "클룩에서 신주쿠 호텔 확인 →",
    url: SHINJUKU_HOTELS_URL,
    why: "게이오선과 오다큐선 모두 신주쿠에서 출발해 다마센터까지 가므로, 신주쿠에 숙소를 잡으면 퓨로랜드행 열차를 숙소 근처 역에서 탈 수 있습니다.",
  },
  {
    label: "시부야 음식·문화 반나절 워킹 투어",
    ctaLabel: "음식 워킹 투어 확인 →",
    url: klookFor(shibuyaFoodCultureWalkingTour.url, LOCALE),
    why: "상품 페이지 기준 1일 패스포트로 퓨로랜드에서 3~5시간을 보내면 반나절 정도 여유가 생기므로, 도쿄 시내에서 가이드와 함께하는 반나절 투어를 넣을 수 있습니다.",
  },
  {
    label: "도쿄만 선셋 크루즈",
    ctaLabel: "도쿄만 선셋 크루즈 확인 →",
    url: klookFor(tokyoBaySunsetCruise.url, LOCALE),
    why: "레인보우 브리지와 도쿄 타워를 지나 불이 켜지는 시간에 맞춰 운항하는 저녁 크루즈로, 오전에 퓨로랜드를 방문한 날의 저녁 일정으로 적합합니다.",
  },
  {
    label: "나리타 공항 리무진 버스",
    ctaLabel: "리무진 버스 확인 →",
    url: klookFor(naritaLimousineBus.url, LOCALE),
    why: "큰 짐을 버스 짐칸에 싣고 도쿄 시내 정류장까지 가는 공항버스로, 파크에 가기 전 도착일에 이용할 수 있습니다. 예약 전에 숙소 근처 정류장이 있는지 확인하세요.",
  },
];

const tourPicks = [
  withKlookLocale(tokyoSightseeingBusTour, LOCALE, {
    title: "도쿄 관광버스 1일 투어",
    desc: "고쿄 정원, 아사쿠사, 도쿄 스카이트리를 도는, 다국어 오디오 가이드가 제공되는 투어입니다",
  }),
  withKlookLocale(warnerBrosStudioTourTokyo, LOCALE, {
    title: "워너 브라더스 스튜디오 투어 도쿄: 메이킹 오브 해리 포터",
    desc: "도시마엔의 스튜디오 투어로, 날짜와 입장 시간을 지정하는 입장권을 해외 발급 카드로 예매할 수 있습니다",
  }),
];

const trail: Crumb[] = [...TRAIL_BASE.ko, { label: "산리오 퓨로랜드 입장권" }];

export const getStaticProps = () => ({ props: { updated: pageUpdated(ROUTE) } });

export default function KoSanrioPurolandTicketsPage({ updated }: { updated: PageUpdated }) {
  const updatedLabel = monthLabel(updated.iso, LOCALE);

  return (
    <>
      <Head>
        {seoTags({ route: ROUTE, title: TITLE, desc: DESC })}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqItems) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: articleJsonLd({ route: ROUTE, headline: TITLE, description: DESC, updated, inLanguage: JSONLD_LANG.ko }),
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd(trail, ROUTE) }} />
      </Head>

      <Breadcrumb trail={trail} />

      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{updatedLabel} 업데이트</p>
          <h1 className={styles.heroTitle}>{H1}</h1>
          <p className={styles.heroSubtitle}>
            산리오 퓨로랜드(サンリオピューロランド)의 입장권 종류별 2026년 공식 요금, 우선 이용권 PUROPASS의 혜택,
            온라인과 현장 중 어디서 살지, 방문에 필요한 시간을 정리했습니다.
          </p>
          <div className={styles.heroBadges}>
            {[`${updatedLabel} 업데이트`, "공식 요금", "실내 테마파크"].map((t) => (
              <span key={t} className={styles.heroBadge}>
                <span className={styles.heroBadgeCheck}>✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.content}>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            2026년 산리오 퓨로랜드 입장권은 성인 1일 패스포트 ¥3,900~¥6,900, 어린이(3~17세)와 시니어(65세 이상)
            ¥2,800~¥5,800이며, 공식 요금 캘린더에 따라 방문 날짜별로 요금이 달라집니다. 온라인으로 사는 공식 e-Passport는 현장 요금보다
            ¥100 저렴하고 모든 방문객이 반드시 해야 하는 입장 예약이 포함되어 있습니다. 반면 당일 현장에서 입장권을 구매하면 입장 예약을
            별도로 해야 하며, 예약이 이미 마감되었을 수 있습니다. 대기 줄을 줄이는 우선 입장권은 패스포트에 추가로 사는
            PUROPASS 우선 입장(1인 ¥1,500)이고, 약 4시간이면 퍼레이드 1회와 극장 공연 2편을 볼 수 있습니다. 12월 7일(월)
            운영 시간은 {OPEN_TODAY}입니다. 공식 정보이며 {CHECKED}에 확인했습니다.
          </p>
        </section>

        <Disclosure />

        {/* A51 (21 Dec 2026): Klook year-end deal above the main button; hidden after its end date (data/klook-deals.json). */}
        <KlookDeals ids={["code-yearendjpatt5"]} locale="ko" />
        <div className={styles.pickCtaRow} style={{ marginTop: "0.5rem" }}>
          <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
            클룩에서 방문 날짜에 맞는 산리오 퓨로랜드 티켓 확인 →
          </KlookLink>
          <GygCompareButton slug={GYG_SLUG} listing={gygSanrioPuroland} />
        </div>

        <KlookSameDayCards heading="퓨로랜드 입장권을 예매할 때 숙소와 모바일 데이터도 함께 준비하세요" cards={answerCards} />

        <div className={styles.verdictBox}>
          <div className={styles.verdictHeader}>
            <span className={styles.verdictLabel}>결론부터</span>
          </div>
          <div className={styles.verdictBody}>
            <div className={styles.verdictGrid} style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>현장 구매 1일 패스포트(성인)</p>
                <p className={styles.verdictStatValue}>¥3,900~¥6,900</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>온라인 공식 e-Passport</p>
                <p className={styles.verdictStatValue}>현장보다 ¥100 저렴</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>별도로 필요한 것</p>
                <p className={styles.verdictStatValue}>입장 예약</p>
              </div>
              <div className={styles.verdictStat}>
                <p className={styles.verdictStatLabel}>신주쿠에서</p>
                <p className={styles.verdictStatValue}>약 30분(게이오선)</p>
              </div>
            </div>
            <p className={styles.verdictText}>
              <strong>요약:</strong> 요금은 판매처가 아니라 날짜에 따라 정해집니다. 퓨로랜드 요금 캘린더를 확인하고, 가능하다면 요금이
              더 저렴한 날짜에 방문하세요. 성인 1명당 최대 ¥3,000 차이가 납니다. 패스포트는 출발 전에 사고, 입장 예약이 포함된 공식
              e-Passport가 아니라면 같은 날짜로 입장 예약을 하세요. 예약이 없으면 입장할 수 없습니다. {CHECKED}에 puroland.jp에서
              확인했습니다.
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.verdictBtn} style={{ marginTop: "1rem" }}>
              클룩에서 산리오 퓨로랜드 티켓 확인 →
            </KlookLink>
          </div>
        </div>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>요금</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드 입장권은 얼마인가요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            현장 구매 기준 성인 1일 패스포트는 ¥3,900~¥6,900, 어린이·시니어 1일 패스포트는 ¥2,800~¥5,800이며 방문 날짜에 따라
            정해집니다. 우선 입장권 PUROPASS부터 VIP 투어까지 나머지는 모두 패스포트에 추가로 구매하는 상품입니다.
          </p>
          <Table
            head={["입장권 종류", "공식 요금 범위", "구매처"]}
            rows={ticketTypeRows.map((r) => [r.ticket, r.price, r.where])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 요금 캘린더", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 공식 e-Passport", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
              { label: "puroland.jp 해외 방문객 페이지(판매 파트너)", href: "https://www.puroland.jp/language/" },
              { label: "puroland.jp VIP Tours", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 방문 날짜에 맞는 산리오 퓨로랜드 티켓 확인 →
            </KlookLink>
          </div>
          <p className={styles.bodyText} style={{ margin: "1.5rem 0 1rem" }}>
            아래는 캘린더에 공개된 2026년 12월 7일~2027년 2월 28일의 당일 매표소 요금을 요일별로 정리한 것이며, 12월 28일~1월 5일은
            주말 요금으로 계산했습니다. 2027년 3월 요금은 아직 캘린더에 공개되지 않았습니다.
          </p>
          <Table
            head={["입장권(현장 요금)", "평일", "주말·공휴일", "2026년 8월 1일 이후 전체 요금 범위"]}
            rows={priceRows.map((r) => [r.ticket, r.weekday, r.weekend, r.band])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 요금 캘린더", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 패스포트 요금(2026년 8월 1일 개정)", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "puroland.jp 패스포트 목록", href: "https://www.puroland.jp/passport/list/" },
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            연간 패스포트는 18세 이상 ¥23,000(디지털) 또는 ¥25,000(카드), 어린이 ¥12,000 또는 ¥14,000이며, 이용할 수 없는 날짜가
            일부 있습니다. 20명 이상 단체는 단체 요금이 적용됩니다.
          </p>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>온라인 vs 현장</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드 입장권은 온라인과 현장 중 어디서 사야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            온라인이 ¥100 저렴합니다. 공식 e-Passport는 같은 날짜의 현장 요금보다 ¥100 저렴하고, 입장 예약이 포함된 유일한
            입장권입니다. 현장 요금에서 가장 크게 할인받는 방법은 ¥200 할인되는 공식 해외 방문객 쿠폰이지만, 매표소 줄을 서야
            하고 입장 예약도 직접 해야 합니다.
          </p>
          <Table
            head={["구매 방법", "성인, 평일", "성인, 주말·공휴일", "현장 요금과 비교", "입장 예약"]}
            rows={gateRows.map((r) => [r.way, r.weekday, r.weekend, r.saving, r.reservation])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 요금 캘린더(당일 매표소 요금)", href: "https://www.puroland.jp/ticket/" },
              { label: "puroland.jp 공식 e-Passport", href: "https://www.puroland.jp/passport/e-passport/" },
              { label: "puroland.jp 해외 방문객 쿠폰", href: "https://www.puroland.jp/language/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            2026년 12월 7일~2027년 2월 28일의 성인 1일 패스포트 요금 범위입니다. e-Passport는 Sanrio+ 계정이 필요하고, 쿠폰은
            매표소에서 1일 또는 오후 패스포트를 1회 구매할 때 쓸 수 있으며 다른 쿠폰과 함께 쓸 수 없습니다. 일본어 결제 페이지에서
            해외 발급 카드로 결제할 수 없다면 클룩 바우처를 이용하세요.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              방문일의 클룩 요금 비교하기 →
            </KlookLink>
          </div>
        </section>

        <KlookSameDayCards heading="퓨로랜드 패스포트와 함께 예약하면 좋은 상품" cards={compareCards} />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>운영 시간</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드 운영 시간은 어떻게 되나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            산리오 퓨로랜드는 날짜에 따라 8:30~10:00 사이에 개장하고 17:00 또는 18:00에 폐장합니다. 2027년 1월까지 주말과 공휴일은
            8:30~18:00이고, 2월부터는 10:00에 개장합니다. 일부 수요일과 목요일은 휴무이므로 구매 전에 날짜를 확인하세요.
          </p>
          <Table head={["기간", "평일", "주말·공휴일"]} rows={hoursRows.map((r) => [r.period, r.weekday, r.weekend])} />
          <LastChecked
            sources={[
              { label: "puroland.jp 스케줄과 캘린더", href: "https://www.puroland.jp/schedule/" },
              { label: "puroland.jp 입장권 안내", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "puroland.jp 교통 안내", href: "https://www.puroland.jp/access/" },
            ]}
          />
        </section>

        <EsimCtaTop />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>예매</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드 입장권은 미리 예매해야 하나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            입장 예약은 미리 해야 합니다. 방문 날짜에 맞춰 입장 예약을 하지 않으면 패스포트가 있어도 입장할 수 없습니다. 매표소에서 당일
            패스포트를 판매하지만 당일 예약은 남은 자리가 있을 때만 가능하므로 여행 전에 예매하세요. 공식 e-Passport를 구매하면
            입장권 구매와 입장 예약을 한 번에 마칠 수 있습니다.
          </p>
          <Table
            head={["예매 방법", "시기", "취소와 입장 규정"]}
            rows={bookingRows.map((r) => [r.route, r.when, r.rule])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 입장권 안내", href: "https://www.puroland.jp/ticket/guidance/" },
              { label: "puroland.jp 패스포트 목록", href: "https://www.puroland.jp/passport/list/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            <strong>추천:</strong> 일본어 결제 페이지에서 카드로 결제할 수 있다면 공식 e-Passport를, 결제되지 않거나 결제 전에 취소 조건을
            한국어로 확인하고 싶다면 클룩 바우처를 선택하세요. 어느 쪽을 선택하든 입장하려면 입장 예약이 필요합니다.
          </p>
          <div className={styles.pickCtaRow} style={{ marginTop: "1rem" }}>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.pickCta}>
              클룩에서 산리오 퓨로랜드 날짜 확인 →
            </KlookLink>
          </div>
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>우선 입장</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드 우선 입장권은 구매할 만할까요?</h2>
          <p className={styles.bodyText}>
            주말이나 공휴일이라면 대체로 그렇습니다. 퓨로랜드의 공식 우선 입장 상품은 PUROPASS입니다. 우선 입장은 1인
            ¥1,500(2인 ¥2,500)으로 일반 방문객보다 먼저 건물에 들어갈 수 있고, 극장과 놀이기구 이용권은 당일 파크 안에서
            판매합니다. 퓨로랜드는 예상 방문객 수에 따라 날짜별 요금을 책정하므로, 우선 입장권의 혜택을 크게 체감할 수 있는 날은 입장 요금이
            ¥5,600 이상인 날입니다. ¥3,900에 가까운 평일에는 효과가 훨씬 작습니다.
          </p>
          <p className={styles.bodyText}>
            결제 전에 알아 둘 점이 세 가지 있습니다. PUROPASS는 입장권이 아니므로 패스포트와 입장 예약이 따로 필요합니다. 사전
            판매 이용권은 회원 가입이 필요한 로손 티켓에서 수량 한정으로 판매하며, 지정된 시간이 지나면 이용할 수 없으며
            환불도 불가능합니다. 퍼레이드 좌석은 별도의 PUROPASS로 ¥1,000(A석 또는 입석)~¥3,000(맨 앞줄)입니다. 판매 대행사들도
            &quot;우선 입장&quot; 퓨로랜드 입장권을 판매하므로, 결제 전에 상품에 PUROPASS 우선 입장이 포함되는지 패스포트만인지,
            입장 예약이 포함되는지 확인하세요. 최상위 상품은 공식 해외 방문객 페이지에 새로 표시된 VIP Tours(VIP 투어)입니다.
            일본어 또는 영어 전용 가이드가 최대 5시간 동행하며 우선 이용 통로, 퍼레이드 지정석, 뷔페 식사가 포함되고, 3명까지
            ¥400,000부터, 하루 1팀, 신청제입니다. {CHECKED}에 puroland.jp에서 확인했습니다.
          </p>
          <LastChecked
            sources={[
              { label: "puroland.jp PUROPASS", href: "https://www.puroland.jp/puropass/" },
              { label: "puroland.jp VIP Tours", href: "https://www.puroland.jp/language/plan-vip/" },
            ]}
          />
        </section>

        <section className={styles.installSection}>
          <span className={styles.sectionLabel}>단계별</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드 입장권 예매 방법</h2>
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepCard}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div className={styles.stepBody}>
                  <p className={styles.stepTitle}>{step.title}</p>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>혼잡도</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드는 언제 가장 붐비나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            요금 캘린더를 보면 알 수 있습니다. 퓨로랜드는 예상 방문객 수에 따라 날짜별 요금을 정하므로, 요금 범위 상단의 날짜가
            파크가 가장 붐빌 것으로 예상하는 날입니다.
          </p>
          <Table head={["혼잡도 판단 기준", "의미", "대처 방법"]} rows={busyRows.map((r) => [r.signal, r.meaning, r.action])} />
          <LastChecked
            sources={[
              { label: "puroland.jp 요금 개정 안내", href: "https://www.puroland.jp/news/passport_information_2026/" },
              { label: "puroland.jp 해외 방문객 페이지", href: "https://www.puroland.jp/language/" },
              { label: "puroland.jp 스케줄", href: "https://www.puroland.jp/schedule/" },
            ]}
          />
        </section>

        <section className={styles.whoForSection}>
          <span className={styles.sectionLabel}>패스포트 선택</span>
          <h2 className={styles.sectionTitle}>1일 패스포트, 오후 패스포트, 아니면 다른 날짜?</h2>
          <div className={styles.whoForGrid}>
            {whoFor.map((item) => (
              <div key={item.title} className={styles.whoForCard}>
                <p className={styles.whoForTitle}>{item.title}</p>
                <p className={styles.whoForDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <BookingEsimCard lead="퓨로랜드 예매를 마쳤다면, 출국 전에 모바일 데이터도 준비하세요." />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>가는 방법</span>
          <h2 className={styles.sectionTitle}>신주쿠에서 산리오 퓨로랜드까지 어떻게 가나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            신주쿠에서 하시모토행 게이오선 특급을 타고 게이오 다마센터역에서 내리면 약 30분, IC 카드 ¥356이고, 파크까지 도보 약
            5분입니다. 오다큐선과 다마 모노레일도 다마센터역에 정차합니다.
          </p>
          <Table
            head={["출발지", "경로", "소요 시간", "운임(성인)"]}
            rows={accessRows.map((r) => [r.from, r.route, r.time, r.fare])}
          />
          <LastChecked
            sources={[
              { label: "puroland.jp 교통 안내", href: "https://www.puroland.jp/access/" },
              { label: "puroland.jp 해외 방문객 페이지", href: "https://www.puroland.jp/language/" },
              { label: "keio.co.jp 신주쿠역 운임표", href: "https://www.keio.co.jp/global/routes/stations/shinjuku/" },
            ]}
          />
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            두 철도 회사 모두 패스포트 세트 상품도 판매합니다. 게이오선과 이노카시라선 역에서 당일에만 판매하는 게이오 어뮤즈먼트
            패스포트는 1일 패스포트에 게이오선·이노카시라선 1일 승차권이 포함되어 있고 파크 매표소에서 교환하며, 오다큐는 오다큐선
            왕복 승차권이 포함된 EMot e-passport를 판매합니다. 어느 쪽이든 입장 예약이 따로 필요합니다.
          </p>
          <p className={styles.bodyText} style={{ marginTop: "1rem" }}>
            이 노선들은 모두 도쿄 메트로나 도에이 지하철이 아니므로,{" "}
            <Link href="/ko/guides/attractions/tokyo-subway-ticket" style={officialLink}>
              도쿄 서브웨이 티켓
            </Link>
            은 이 구간에 사용할 수 없습니다. 게이오선이나 오다큐선 운임은 IC 카드로 결제하세요. 어떤 카드를 쓰면 되는지는{" "}
            <Link href="/ko/guides/transport/tokyo-transportation" style={officialLink}>
              도쿄 교통 가이드
            </Link>
            에 정리했습니다.
          </p>
        </section>

        <KlookTripPrep
          label="함께 예약하면 좋은 상품"
          heading="퓨로랜드에 가는 날 함께 예약할 만한 것은?"
          intro="퓨로랜드는 다마센터에 있는 실내 테마파크로, 반나절이면 둘러볼 수 있으므로, 남은 것은 숙소 지역과 나머지 반나절 일정의 예약입니다."
          items={tripPrepItems}
        />

        <section className={styles.comparisonSection}>
          <span className={styles.sectionLabel}>권장 관람 시간</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드를 둘러보는 데 얼마나 걸리나요?</h2>
          <p className={styles.bodyText} style={{ marginBottom: "1rem" }}>
            약 4시간이면 퍼레이드 1회와 극장 공연 2편(KAWAII KABUKI와 beyond words)를 볼 수 있고, 퍼레이드를 두 번 모두 보려면
            하루 종일 머무르세요. 아래 시간은 2026년 12월 7일(월, 9:00~18:00 운영)과 12월 12일(토, 8:30~18:00)의 공식 스케줄이며
            두 날짜의 공연 시간은 동일합니다. 날짜에 따라 바뀌므로 방문일의 스케줄을 확인하세요.
          </p>
          <Table
            head={["방문 시간", "관람 가능한 공연 및 일정(2026년 12월 7일·12일 스케줄)", "입장권"]}
            rows={dayPlanRows.map((r) => [r.slot, r.plan, r.ticket])}
          />
          <LastChecked sources={[{ label: "puroland.jp 스케줄", href: "https://www.puroland.jp/schedule/" }]} />
        </section>

        <section className={styles.bodySection}>
          <span className={styles.sectionLabel}>성인</span>
          <h2 className={styles.sectionTitle}>산리오 퓨로랜드는 어른도 가볼 만한가요?</h2>
          <p className={styles.bodyText}>
            헬로키티를 비롯한 산리오 캐릭터를 좋아한다면 가볼 만합니다. 하루 일정은 스릴 있는 놀이기구가 아니라 극장 공연,
            퍼레이드, 캐릭터 그리팅이 중심이고, 모두 실내에서 즐길 수 있습니다. 18~64세 성인은 ¥3,900~¥6,900의 1일 패스포트 정가를
            내므로, 비용을 줄이려면 평일에 방문하거나 Afternoon Passport를 선택하세요.
          </p>
          <p className={styles.bodyText}>
            실내 시설이라 비 때문에 취소된 야외 일정을 대체하기에도 좋습니다. 여행에서 도쿄의 테마파크를 하루만 넣는다면{" "}
            <Link href="/guides/attractions/things-to-do-tokyo" hrefLang="en" style={officialLink}>
              도쿄에서 즐길 거리(영어)
            </Link>
            에서 디즈니와 미리 예매해야 하는 다른 명소를 비교했고,{" "}
            <Link href="/guides/attractions/tokyo-itinerary-with-kids" hrefLang="en" style={officialLink}>
              아이와 함께하는 도쿄 일정(영어)
            </Link>
            에서는 퓨로랜드에서 하루를 보내는 일정을 소개했습니다.
          </p>
        </section>

        <FaqList items={faqItems} heading="자주 묻는 질문" />

        <KlookTourPicks
          heading="퓨로랜드에 가는 날의 나머지 반나절"
          intro="상품 페이지 기준 퓨로랜드는 3~5시간이면 되므로 하루의 대부분이 남고, 두 상품 모두 패스포트와 같은 클룩 계정으로 예약할 수 있습니다. 사원보다 캐릭터 테마파크 중심의 여행이라면, 네리마의 해리 포터 스튜디오 투어가 도쿄에서 퓨로랜드와 함께 가기 가장 좋은 곳입니다."
          tours={tourPicks}
        />

        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도쿄 서쪽의 또 다른 테마파크:{" "}
            <Link href="/guides/attractions/yomiuriland-tickets" hrefLang="en" style={linkStyle}>
              요미우리랜드 입장권(영어)
            </Link>
            에서 1일 이용권(One-Day Pass)과 저녁 애프터 패스(After Pass)를 정리했습니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            산리오의 두 번째 테마파크인 오이타의{" "}
            <Link href="/guides/attractions/harmonyland-tickets" hrefLang="en" style={linkStyle}>
              산리오 하모니랜드(영어)
            </Link>
            는 1일 패스포트가 ¥3,600 또는 ¥4,200입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            무민 팬이라면 사이타마현 한노의{" "}
            <Link href="/guides/attractions/moominvalley-park-tickets" hrefLang="en" style={linkStyle}>
              무민밸리 파크(영어)
            </Link>
            가 사전 구매 1일 이용권 ¥3,900입니다.
          </p>
        </section>
        <section className={styles.bodySection}>
          <p className={styles.bodyText}>
            도라에몽 팬이라면{" "}
            <Link href="/guides/attractions/fujiko-f-fujio-museum-tickets" hrefLang="en" style={linkStyle}>
              후지코 F 후지오 뮤지엄(도라에몽 박물관)(영어)
            </Link>
            은 성인 ¥1,000이며, 입장 시간 지정 입장권을 미리 예매해야 합니다.
          </p>
        </section>

        <EsimCtaBottom />

        <Related
          items={[
            { href: "/guides/attractions/tokyo-itinerary-with-kids", title: "아이와 함께하는 도쿄 5일 일정(2026) (영어)" },
            { href: "/guides/attractions/ghibli-park-tickets", title: "지브리 파크 입장권(2026): 가격, 예매 시작일, 해외에서 사는 법 (영어)" },
            { href: "/guides/attractions/legoland-japan-tickets", title: "레고랜드 재팬 입장권(2026): 가격, 영업시간, 가볼 만할까 (영어)" },
            { href: "/ko/guides/attractions/tokyo-disney-tickets", title: "도쿄 디즈니랜드·디즈니씨 티켓 2026 가격·예약 방법" },
            { href: "/ko/guides/attractions/warner-bros-studio-tour-tokyo-tickets", title: "도쿄 해리포터 스튜디오 티켓 2026: 가격, 예매 방법, 패키지" },
            { href: "/ko/guides/attractions/fuji-q-highland-tickets", title: "후지큐 하이랜드 티켓 2026: 자유이용권 가격, 무료 입장" },
            { href: "/guides/attractions/tokyo-tower-tickets", title: "도쿄 타워 입장권(2026): 가격, 메인 덱과 톱 덱 (영어)" },
            { href: "/guides/attractions/things-to-do-tokyo", title: "도쿄에서 즐길 거리(2026): 사전 예매가 필요한 곳과 예약 없이 방문할 수 있는 곳 (영어)" },
            { href: "/ko/guides/attractions/tokyo-subway-ticket", title: "도쿄 서브웨이 티켓 2026: 24/48/72시간 가격 ¥1,000~" },
            { href: "/ko/guides/transport/tokyo-transportation", title: "도쿄 교통비 2026: 하루 얼마? 지하철 180엔~·패스 비교" },
          ]}
        />

        <div className={styles.ctaBanner}>
          <div className={styles.ctaBannerInner}>
            <h2 className={styles.ctaBannerTitle}>여행 전에 퓨로랜드 패스포트를 예매하세요</h2>
            <p className={styles.ctaBannerDesc}>
              클룩은 산리오 퓨로랜드 입장권을 한국어 결제 화면과 전자 입장권으로 판매하므로, 일본 관광지 사이트에서 카드 결제가
              되지 않았을 때 유용합니다. 같은 날짜의 입장 예약도 잊지 말고 등록하세요.
            </p>
            <KlookLink href={TICKET_URL} target="_blank" rel={KLOOK_REL} className={styles.ctaBannerBtn}>
              산리오 퓨로랜드 티켓 보기 →
            </KlookLink>
          </div>
        </div>
      </div>
    </>
  );
}
