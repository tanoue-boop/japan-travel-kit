import type { ReactNode } from "react";
import Link from "next/link";
import KlookSameDayCards from "./KlookSameDayCards";
import { useComponentLocale } from "./componentLocale";
import {
  asahiyamaWinterBluePondTour,
  echigoYuzawaStationSkiRental,
  hakubaAirportShuttleBus,
  hakubaHapponeBusLiftRental,
  klookEsim,
  newChitoseSapporoSharedTransfer,
  nisekoLiftTicketGearDelivery,
  nisekoResortShuttleBus,
  nisekoSkiSnowboardRental,
  yuzawaNakazatoLiftRental,
  hakubaSkiSnowboardRental,
  nisekoHirafuLiftPassBusTour,
  rusutsuResortShuttleBus,
  japanWinterStayAreas,
  tokyoHotelAirportLuggageDelivery,
  type KlookSameDayCard,
} from "../lib/klook-links";
import { teineBusLiftTicket } from "../lib/klook-links-a35";
import { iwapparaSkiDayTripTokyo, sakuraYuzawaStationRental } from "../lib/klook-links-p1208";
import { klookFor } from "../lib/klook-locale";
import type { Locale } from "../lib/i18n";

/**
 * "Book for the same day" cards for the winter and ski pages (task jtk-20261116-04,
 * 16 Nov 2026), placed directly under each page's main CTA.
 *
 * Why: on 15 Nov three of the four bookings were Australian shinkansen tickets (2%),
 * one of them Tokyo → Echigo-Yuzawa — a ski trip that bought the train and not the
 * lift, the rental or the airport coach (6.5% and 5%). These cards put those next to
 * the button the ski reader has just looked at. Klook eSIM (20%) closes the winter
 * itinerary and Hokkaido sets.
 *
 * One component for all fifteen pages (three English, twelve translated) so the
 * five languages carry the same cards. Every fact on a card is from the Klook
 * listing, confirmed through the www.klook.com index (see lib/klook-links.ts). No
 * prices. Translated pages get the edition's own Klook locale path via klookFor().
 *
 * Task jtk-20261208-P01 (8 Dec 2026) added five sets for the ski and airport pages that
 * had no ski product under their main button — New Chitose to Sapporo, Sapporo to Niseko,
 * the Niseko lift pass, the Hakuba pages and GALA Yuzawa (whose block under the lift
 * ticket was the shinkansen and the TOKYO Wide Pass, the 2% band). Every card is a Klook
 * activity (shuttle, lift + rental, rental or ski day tour), not a rail ticket; the Niseko
 * shuttle booked at 5.00% on 7 Dec. The six new listings were live in the www.klook.com
 * search index on 8 Dec 2026.
 */
type Page = "winter" | "niseko" | "hokkaido7" | "chitose" | "nisekoTransfer" | "nisekoTransferTable" | "nisekoLift" | "nisekoLiftTable" | "hakuba" | "gala";
type Text = { kind: string; label: string; why: string; ctaLabel: string };
type Product = { url: string; text: Record<Locale, Text> };

const P: Record<string, Product> = {
  echigoRental: {
    url: echigoYuzawaStationSkiRental.url,
    text: {
      en: { kind: "Rental", label: echigoYuzawaStationSkiRental.title, ctaLabel: "Check the Yuzawa rental →", why: "About a minute's walk from Echigo-Yuzawa Station's west exit, with free shuttles to GALA Yuzawa and other resorts — the gear is sorted before you reach the lifts." },
      ko: { kind: "렌털", label: "에치고유자와 스키·스노보드 렌털(역 근처)", ctaLabel: "유자와 렌털 보기 →", why: "에치고유자와역 서쪽 출구에서 걸어서 약 1분이고 갈라 유자와 등 스키장으로 가는 무료 셔틀이 있어, 스키장에 도착하기 전에 장비를 준비할 수 있습니다." },
      "zh-tw": { kind: "裝備租借", label: "越後湯澤 滑雪・單板裝備租借（車站旁）", ctaLabel: "查看湯澤裝備租借 →", why: "距越後湯澤站西口步行約 1 分鐘，有免費接駁車前往 GALA 湯澤等雪場，到纜車前就先把裝備備妥。" },
      "zh-cn": { kind: "装备租赁", label: "越后汤泽双板及单板滑雪装备租赁（车站旁）", ctaLabel: "查看汤泽装备租赁 →", why: "距越后汤泽站西口步行约 1 分钟，有免费接驳车前往 GALA 汤泽等雪场，前往缆车站之前就能准备好雪具。" },
      th: { kind: "เช่าอุปกรณ์", label: "เช่าชุดสกีและสโนว์บอร์ดที่เอจิโกะยูซาวะ (ใกล้สถานี)", ctaLabel: "ดูร้านเช่าที่ยูซาวะ →", why: "เดินจากทางออกฝั่งตะวันตกของสถานีเอจิโกะยูซาวะราว 1 นาที มีรถรับส่งฟรีไป GALA Yuzawa และลานสกีอื่น จึงได้อุปกรณ์ก่อนถึงลิฟต์" },
    },
  },
  nakazatoSet: {
    url: yuzawaNakazatoLiftRental.url,
    text: {
      en: { kind: "Lift + rental", label: yuzawaNakazatoLiftRental.title, ctaLabel: "Check Nakazato lift + rental →", why: "A one-day lift ticket and a rental set in one booking at a Yuzawa resort — for a shinkansen ski day that does not have to be GALA." },
      ko: { kind: "리프트＋렌털", label: "유자와 나카자토 스노 리조트 1일 리프트권＋렌털", ctaLabel: "나카자토 리프트＋렌털 보기 →", why: "유자와 지역 스키장의 1일 리프트권과 렌털 세트를 한 번에 예약합니다. 꼭 갈라 유자와가 아니어도 괜찮은 여행자를 위한 신칸센 스키 당일치기 상품입니다." },
      "zh-tw": { kind: "纜車＋租借", label: "湯澤中里雪場 1 日纜車券＋裝備租借", ctaLabel: "查看中里纜車＋租借 →", why: "湯澤地區雪場的 1 日纜車券與裝備租借一次訂好，適合不一定要去 GALA 的新幹線滑雪一日遊。" },
      "zh-cn": { kind: "缆车票＋滑雪装备租赁", label: "汤泽中里雪场 1 日缆车券＋装备租赁", ctaLabel: "查看中里缆车票＋滑雪装备租赁 →", why: "汤泽地区雪场的 1 日缆车券与装备租赁一次订好，适合不一定要去 GALA 的新干线滑雪一日游。" },
      th: { kind: "ลิฟต์ + เช่าอุปกรณ์", label: "ตั๋วลิฟต์ 1 วัน + เช่าอุปกรณ์ Yuzawa Nakazato Snow Resort", ctaLabel: "ดูตั๋วลิฟต์ + เช่า Nakazato →", why: "ตั๋วลิฟต์ 1 วันและชุดเช่าในการจองเดียวที่ลานสกีย่านยูซาวะ สำหรับวันสกีด้วยชินคันเซ็นที่ไม่จำเป็นต้องเป็น GALA" },
    },
  },
  happoOne: {
    url: hakubaHapponeBusLiftRental.url,
    text: {
      en: { kind: "Bus + lift + rental", label: "Hakuba Happo-one: bus from Tokyo + lift + rental", ctaLabel: "Check the Happo-one package →", why: "The round-trip coach from Tokyo, Happo-one's lift ticket and a ski or snowboard set in one checkout." },
      ko: { kind: "버스＋리프트권＋장비 대여", label: "하쿠바 핫포오네: 도쿄 왕복 버스＋리프트권＋렌털", ctaLabel: "핫포오네 패키지 보기 →", why: "도쿄 왕복 버스, 핫포오네 리프트권, 스키 또는 스노보드 세트를 한 번에 결제합니다." },
      "zh-tw": { kind: "巴士＋纜車＋租借", label: "白馬八方尾根：東京來回巴士＋纜車券＋裝備租借", ctaLabel: "查看八方尾根套票 →", why: "東京來回巴士、八方尾根纜車券與雙板或單板裝備租借，可一次付款。" },
      "zh-cn": { kind: "巴士＋缆车票＋装备租赁", label: "白马八方尾根：东京往返巴士＋缆车券＋装备租赁", ctaLabel: "查看八方尾根套票 →", why: "东京往返巴士、八方尾根缆车票以及双板或单板滑雪装备租赁，可一次性预订。" },
      th: { kind: "แพ็กเกจรถบัสพร้อมบัตรลิฟต์สกีและอุปกรณ์เช่า", label: "Hakuba Happo-one: รถบัสไปกลับจากโตเกียว + บัตรลิฟต์สกี + เช่าอุปกรณ์", ctaLabel: "ดูแพ็กเกจ Happo-one →", why: "รถบัสไปกลับจากโตเกียว บัตรลิฟต์สกี Happo-one และอุปกรณ์สกีหรือสโนว์บอร์ด จองและชำระเงินได้ในครั้งเดียว" },
    },
  },
  nisekoShuttle: {
    url: nisekoResortShuttleBus.url,
    text: {
      en: { kind: "Airport transfer", label: "Niseko shuttle bus from New Chitose", ctaLabel: "Check the Niseko shuttle →", why: "A direct coach between New Chitose Airport and Niseko, with ski equipment and one piece of luggage per person in the booking." },
      ko: { kind: "공항 이동", label: "신치토세 공항–니세코 셔틀버스", ctaLabel: "니세코 셔틀 보기 →", why: "신치토세 공항과 니세코를 잇는 직행 버스로, 스키 장비와 1인 1개 짐이 예약에 포함됩니다." },
      "zh-tw": { kind: "機場接送", label: "新千歲機場–二世谷接駁巴士", ctaLabel: "查看二世谷接駁 →", why: "新千歲機場與二世谷之間的直達巴士，可載運滑雪裝備及每人 1 件行李。" },
      "zh-cn": { kind: "机场接送", label: "新千岁机场–二世谷接驳巴士", ctaLabel: "查看二世谷接驳 →", why: "新千岁机场与二世谷之间的直达巴士，可携带滑雪装备及每人 1 件行李。" },
      th: { kind: "รถรับส่งสนามบิน", label: "รถบัสรับส่งสนามบินนิวชิโตเสะ–นิเซโกะ", ctaLabel: "ดูรถรับส่งนิเซโกะ →", why: "รถบัสตรงระหว่างสนามบินนิวชิโตเสะกับนิเซโกะ รวมอุปกรณ์สกีและกระเป๋า 1 ใบต่อคนในการจอง" },
    },
  },
  hakubaShuttle: {
    url: hakubaAirportShuttleBus.url,
    text: {
      en: { kind: "Airport transfer", label: "Hakuba shuttle bus from Narita / Haneda", ctaLabel: "Check the Hakuba shuttle →", why: "A coach from Narita, Haneda or Tokyo to the main Hakuba resorts, with ski equipment and one piece of luggage per person included." },
      ko: { kind: "공항 이동", label: "나리타·하네다–하쿠바 셔틀버스", ctaLabel: "하쿠바 셔틀 보기 →", why: "나리타, 하네다 또는 도쿄에서 하쿠바 주요 스키장까지 가는 버스로, 스키 장비와 1인당 수하물 1개를 실을 수 있습니다." },
      "zh-tw": { kind: "機場接送", label: "成田／羽田機場～白馬接駁巴士", ctaLabel: "查看白馬接駁 →", why: "從成田、羽田或東京前往白馬主要雪場的巴士，可載運滑雪裝備及每人 1 件行李。" },
      "zh-cn": { kind: "机场接驳巴士", label: "成田机场／羽田机场至白马接驳巴士", ctaLabel: "查看白马接驳 →", why: "从成田、羽田或东京前往白马主要雪场的巴士，可携带滑雪装备及每人 1 件行李。" },
      th: { kind: "รถรับส่งสนามบิน", label: "รถบัสรับส่งนาริตะ/ฮาเนดะ–ฮาคุบะ", ctaLabel: "ดูรถรับส่งฮาคุบะ →", why: "รถบัสจากนาริตะ ฮาเนดะ หรือโตเกียวไปลานสกีหลักของฮาคุบะ รวมบริการขนส่งอุปกรณ์สกีและสัมภาระ 1 ชิ้นต่อคน" },
    },
  },
  nisekoSet: {
    url: nisekoLiftTicketGearDelivery.url,
    text: {
      en: { kind: "Lift + rental", label: nisekoLiftTicketGearDelivery.title, ctaLabel: "Check Niseko lift + rental →", why: "A Hirafu and Hanazono lift ticket with a ski or snowboard set; the shop brings the gear to your Niseko hotel after a call the day before." },
      ko: { kind: "리프트＋렌털", label: "니세코 리프트권＋장비 배달 렌털", ctaLabel: "니세코 리프트＋렌털 보기 →", why: "히라후·하나조노 공통 리프트권과 스키 또는 스노보드 세트입니다. 이용 전날 대여점에 전화하면 니세코 숙소로 장비를 배달해 줍니다." },
      "zh-tw": { kind: "纜車＋租借", label: "二世谷纜車券＋裝備送到住宿", ctaLabel: "查看二世谷纜車＋租借 →", why: "比羅夫與花園共通纜車券，加雙板或單板滑雪裝備；前一天打電話給店家，店家就會把裝備送到你在二世谷的住宿地點。" },
      "zh-cn": { kind: "缆车票＋滑雪装备租赁", label: "二世谷缆车券＋装备送到住处", ctaLabel: "查看二世谷缆车票＋滑雪装备租赁 →", why: "比罗夫与花园通用缆车票，加双板或单板滑雪装备；前一天给店家打电话，就会把装备送到你在二世谷的住处。" },
      th: { kind: "ลิฟต์ + เช่าอุปกรณ์", label: "ตั๋วลิฟต์นิเซโกะ + เช่าอุปกรณ์ส่งถึงที่พัก", ctaLabel: "ดูตั๋วลิฟต์ + เช่านิเซโกะ →", why: "บัตรลิฟต์ที่ใช้ได้ทั้ง Hirafu และ Hanazono พร้อมอุปกรณ์สกีหรือสโนว์บอร์ด โทรหาร้านล่วงหน้า 1 วัน แล้วร้านจะนำอุปกรณ์ไปส่งที่พักในนิเซโกะ" },
    },
  },
  nisekoRental: {
    url: nisekoSkiSnowboardRental.url,
    text: {
      en: { kind: "Rental", label: "Niseko ski & snowboard rental (Hirafu)", ctaLabel: "Check Niseko rental →", why: "Ski or snowboard, boots and outerwear reserved before you fly, collected in Hirafu at the foot of the lifts." },
      ko: { kind: "렌털", label: "니세코 스키·스노보드 렌털(히라후)", ctaLabel: "니세코 렌털 보기 →", why: "스키 또는 스노보드, 부츠, 스키복을 출국 전에 예약하고 히라후 리프트 탑승장 인근 대여점에서 수령합니다." },
      "zh-tw": { kind: "裝備租借", label: "二世谷滑雪・單板裝備租借（比羅夫）", ctaLabel: "查看二世谷租借 →", why: "出發前訂好雙板或單板、雪靴與雪衣，在纜車下方的比羅夫取件。" },
      "zh-cn": { kind: "装备租赁", label: "二世谷滑雪及单板装备租赁（比罗夫）", ctaLabel: "查看二世谷租赁 →", why: "滑雪板或单板、雪靴与雪服出发前订好，在比罗夫缆车站下方领取装备。" },
      th: { kind: "เช่าอุปกรณ์", label: "เช่าชุดสกีและสโนว์บอร์ดนิเซโกะ (ฮิราฟุ)", ctaLabel: "ดูร้านเช่านิเซโกะ →", why: "จองเช่าสกีหรือสโนว์บอร์ด รองเท้า และชุดกันหนาวก่อนบิน แล้วรับที่ฮิราฟุใกล้ลิฟต์" },
    },
  },
  asahiyama: {
    url: asahiyamaWinterBluePondTour.url,
    text: {
      en: { kind: "Winter tour", label: "Winter Asahiyama Zoo & Blue Pond light-up day trip", ctaLabel: "Check the Asahiyama winter tour →", why: "Zoo admission and the round-trip coach from Sapporo in the booking, ending at the lit Blue Pond after dark; lunch is at your own cost." },
      ko: { kind: "겨울 투어", label: "겨울 아사히야마 동물원·청의 호수 라이트업 당일 투어", ctaLabel: "아사히야마 겨울 투어 보기 →", why: "동물원 입장료와 삿포로 왕복 버스가 포함되고, 해가 진 뒤 라이트업된 청의 호수에서 마칩니다. 점심은 개인 부담입니다." },
      "zh-tw": { kind: "冬季行程", label: "冬季旭山動物園、白鬚瀑布、青池點燈一日遊", ctaLabel: "查看旭山冬季行程 →", why: "含動物園門票與札幌來回巴士，天黑後在點燈的青池結束；午餐自費。" },
      "zh-cn": { kind: "冬季行程", label: "冬季旭山动物园、白须瀑布与青池点灯一日游", ctaLabel: "查看旭山冬季行程 →", why: "含动物园门票与札幌往返巴士，天黑后在点灯的青池结束；午餐自理。" },
      th: { kind: "ทัวร์ฤดูหนาว", label: "ทัวร์ฤดูหนาวสวนสัตว์อาซาฮิยามะ น้ำตกชิราฮิเกะ และบ่อน้ำสีฟ้าประดับไฟ", ctaLabel: "ดูทัวร์อาซาฮิยามะฤดูหนาว →", why: "รวมค่าเข้าสวนสัตว์และรถบัสไปกลับจากซัปโปโร จบที่บ่อน้ำสีฟ้าประดับไฟหลังมืด ค่าอาหารกลางวันจ่ายเอง" },
    },
  },
  chitoseTransfer: {
    url: newChitoseSapporoSharedTransfer.url,
    text: {
      en: { kind: "Airport transfer", label: "New Chitose Airport shared transfer to Sapporo", ctaLabel: "Check the airport transfer →", why: "A shared transfer between New Chitose and Sapporo; the listing sets the pick-up 45 minutes after a domestic arrival and 90 after an international one." },
      ko: { kind: "공항 이동", label: "신치토세 공항 합승 송영(삿포로)", ctaLabel: "공항 송영 보기 →", why: "신치토세와 삿포로를 잇는 합승 송영입니다. 상품 페이지 기준 픽업은 국내선 도착 45분 후, 국제선 도착 90분 후입니다." },
      "zh-tw": { kind: "機場接送", label: "新千歲機場共乘接送（札幌）", ctaLabel: "查看機場接送 →", why: "新千歲機場與札幌之間的共乘接送；商品頁規定，接機時間為國內線班機抵達後 45 分鐘、國際線班機抵達後 90 分鐘。" },
      "zh-cn": { kind: "机场接送", label: "新千岁机场拼车接送（札幌）", ctaLabel: "查看机场接送 →", why: "新千岁机场与札幌之间的拼车接送；商品页规定接机时间为国内航班抵达后 45 分钟、国际航班抵达后 90 分钟。" },
      th: { kind: "รถรับส่งสนามบิน", label: "รถรับส่งแบบรวมสนามบินนิวชิโตเสะ (ซัปโปโร)", ctaLabel: "ดูรถรับส่งสนามบิน →", why: "รถรับส่งแบบรวมระหว่างนิวชิโตเสะกับซัปโปโร หน้าสินค้ากำหนดเวลารับ 45 นาทีหลังเที่ยวบินในประเทศถึง และ 90 นาทีหลังเที่ยวบินระหว่างประเทศถึง" },
    },
  },
  rusutsuShuttle: {
    url: rusutsuResortShuttleBus.url,
    text: {
      en: { kind: "Airport transfer", label: "Rusutsu shuttle bus from New Chitose", ctaLabel: "Check the Rusutsu shuttle →", why: "A direct coach between New Chitose Airport, Sapporo and Rusutsu, stopping at the Rusutsu Resort Hotel and The Westin Rusutsu, with ski equipment and one bag per person included." },
      ko: { kind: "공항 이동", label: "신치토세 공항–루스츠 셔틀버스", ctaLabel: "루스츠 셔틀 보기 →", why: "신치토세 공항·삿포로와 루스츠를 잇는 직행 버스로, 루스츠 리조트 호텔과 웨스틴 루스츠에서 타고 내리며 스키 장비와 1인당 수하물 1개를 실을 수 있습니다." },
      "zh-tw": { kind: "機場接送", label: "新千歲機場–留壽都接駁巴士", ctaLabel: "查看留壽都接駁 →", why: "新千歲機場、札幌與留壽都之間的直達巴士，停靠留壽都度假村飯店與留壽都威斯汀，可載運滑雪裝備及每人 1 件行李。" },
      "zh-cn": { kind: "机场接送", label: "新千岁机场–留寿都接驳巴士", ctaLabel: "查看留寿都接驳 →", why: "新千岁机场、札幌与留寿都之间的直达巴士，停靠留寿都度假村酒店与留寿都威斯汀，含滑雪装备与每人 1 件行李。" },
      th: { kind: "รถรับส่งสนามบิน", label: "รถบัสรับส่งนิวชิโตเสะ–รุสุทสึ", ctaLabel: "ดูรถรับส่งรุสุทสึ →", why: "รถบัสตรงระหว่างสนามบินนิวชิโตเสะ ซัปโปโร และรุสุทสึ จอดที่ Rusutsu Resort Hotel และ The Westin Rusutsu รวมอุปกรณ์สกีและกระเป๋า 1 ใบต่อคน" },
    },
  },
  teineBusLift: {
    url: teineBusLiftTicket.url,
    text: {
      en: { kind: "Ski day trip", label: "Sapporo Teine bus & lift ticket", ctaLabel: "Check the Teine ski day →", why: "The round-trip bus from Sapporo and a Sapporo Teine lift ticket in one booking — a ski day from the city on the first or last day of the trip." },
      ko: { kind: "스키 당일치기", label: "삿포로 테이네 왕복 버스＋리프트권", ctaLabel: "테이네 스키 당일치기 보기 →", why: "삿포로 왕복 버스와 삿포로 테이네 리프트권을 한 번에 예약합니다. 여행 첫날이나 마지막 날 시내에서 다녀오는 스키 하루입니다." },
      "zh-tw": { kind: "滑雪一日遊", label: "札幌手稻 來回巴士＋纜車券", ctaLabel: "查看手稻滑雪一日遊 →", why: "札幌來回巴士與札幌手稻纜車券一次訂好，適合在行程第一天或最後一天從市區出發滑雪一天。" },
      "zh-cn": { kind: "滑雪一日游", label: "札幌手稻 往返巴士＋缆车券", ctaLabel: "查看手稻滑雪一日游 →", why: "札幌往返巴士与札幌手稻缆车券一次订好，适合在行程第一天或最后一天从市区出发滑雪一天。" },
      th: { kind: "ทริปสกีวันเดียว", label: "รถบัสไปกลับ + ตั๋วลิฟต์ซัปโปโรเทเนะ", ctaLabel: "ดูทริปสกีเทเนะ →", why: "รถบัสไปกลับจากซัปโปโรและตั๋วลิฟต์ซัปโปโรเทเนะในการจองเดียว สำหรับวันเล่นสกีจากในเมืองในวันแรกหรือวันสุดท้ายของทริป" },
    },
  },
  nisekoLiftBus: {
    url: nisekoHirafuLiftPassBusTour.url,
    text: {
      en: { kind: "Ski day trip", label: "Niseko Grand Hirafu 6-hour lift pass + bus from Sapporo", ctaLabel: "Check the Niseko ski day →", why: "A 6-hour Grand Hirafu lift pass and the round-trip bus from central Sapporo in one booking, with ten pick-up points in the city and the return the same day." },
      ko: { kind: "스키 당일치기", label: "니세코 그랑 히라후 6시간 리프트권＋삿포로 왕복 버스", ctaLabel: "니세코 스키 당일치기 보기 →", why: "그랑 히라후 6시간 리프트권과 삿포로 시내 왕복 버스를 한 번에 예약합니다. 삿포로 시내 10곳에서 탑승할 수 있으며 당일에 돌아옵니다." },
      "zh-tw": { kind: "滑雪一日遊", label: "二世谷 Grand Hirafu 6 小時纜車券＋札幌來回巴士", ctaLabel: "查看二世谷滑雪一日遊 →", why: "Grand Hirafu 6 小時纜車券與札幌市區來回巴士一次訂好，市區有 10 個上車地點，當天返回。" },
      "zh-cn": { kind: "滑雪一日游", label: "二世谷 Grand Hirafu 6 小时缆车券＋札幌往返巴士", ctaLabel: "查看二世谷滑雪一日游 →", why: "Grand Hirafu 6 小时缆车券与札幌市区往返巴士一次订好，市区有 10 个上车地点，当天返回。" },
      th: { kind: "ทริปสกีวันเดียว", label: "ตั๋วลิฟต์ Grand Hirafu 6 ชั่วโมง + รถบัสจากซัปโปโร", ctaLabel: "ดูทริปสกีนิเซโกะ →", why: "ตั๋วลิฟต์ Grand Hirafu 6 ชั่วโมงและรถบัสไปกลับจากใจกลางซัปโปโรในการจองเดียว มีจุดขึ้นรถในเมือง 10 จุด และกลับในวันเดียวกัน" },
    },
  },
  hakubaRental: {
    url: hakubaSkiSnowboardRental.url,
    text: {
      en: { kind: "Rental", label: "Hakuba ski & snowboard rental, 1–7 days", ctaLabel: "Check Hakuba rental →", why: "Skis or a snowboard with boots, bindings and poles, rented for one to seven days in Hakuba, with pick-up and drop-off offered." },
      ko: { kind: "렌털", label: "하쿠바 스키·스노보드 렌털(1~7일)", ctaLabel: "하쿠바 렌털 보기 →", why: "스키 또는 스노보드와 부츠, 바인딩, 폴을 하쿠바에서 1~7일 빌리며, 픽업·반납 서비스가 있습니다." },
      "zh-tw": { kind: "裝備租借", label: "白馬雙板及單板雪具租借（1～7 天）", ctaLabel: "查看白馬裝備租借 →", why: "在白馬租雙板或單板、雪靴、固定器與雪杖 1～7 天，提供取送服務。" },
      "zh-cn": { kind: "装备租赁", label: "白马双板及单板滑雪装备租赁（1～7 天）", ctaLabel: "查看白马装备租赁 →", why: "可在白马租赁双板或单板、雪靴、固定器与雪杖，租期 1～7 天，提供装备取送服务。" },
      th: { kind: "เช่าอุปกรณ์", label: "เช่าอุปกรณ์สกีและสโนว์บอร์ดในฮาคุบะ 1–7 วัน", ctaLabel: "ดูร้านเช่าอุปกรณ์สกีในฮาคุบะ →", why: "เช่าสกีหรือสโนว์บอร์ดพร้อมรองเท้า อุปกรณ์ยึดรองเท้า (Bindings) และไม้โพลสกีในฮาคุบะ 1–7 วัน มีบริการรับและจัดส่งอุปกรณ์" },
    },
  },
  yuzawaRental: {
    url: sakuraYuzawaStationRental.url,
    text: {
      en: { kind: "Rental", label: "Echigo-Yuzawa ski & snowboard rental (by the station)", ctaLabel: "Check the Yuzawa rental →", why: "A shop at the west exit of Echigo-Yuzawa Station; some plans include pick-up and drop-off at the resorts, and multi-day plans are sold." },
      ko: { kind: "렌털", label: "에치고유자와 스키·스노보드 렌털(역 앞)", ctaLabel: "유자와 렌털 보기 →", why: "에치고유자와역 서쪽 출구의 대여점입니다. 일부 플랜은 스키장 픽업·반납이 포함되고 여러 날 플랜도 있습니다." },
      "zh-tw": { kind: "裝備租借", label: "越後湯澤 滑雪・單板裝備租借（車站前）", ctaLabel: "查看湯澤裝備租借 →", why: "位於越後湯澤站西口的租借店；部分方案含雪場接送，也有多日方案。" },
      "zh-cn": { kind: "装备租赁", label: "越后汤泽双板及单板装备租赁（车站前）", ctaLabel: "查看汤泽装备租赁 →", why: "位于越后汤泽站西口的租赁店；部分方案含雪场接送，也有多日方案。" },
      th: { kind: "เช่าอุปกรณ์", label: "เช่าชุดสกีและสโนว์บอร์ดเอจิโกะยูซาวะ (หน้าสถานี)", ctaLabel: "ดูร้านเช่าที่ยูซาวะ →", why: "ร้านที่ทางออกฝั่งตะวันตกของสถานีเอจิโกะยูซาวะ บางแพ็กเกจมีรับส่งที่ลานสกี และมีแพ็กเกจหลายวัน" },
    },
  },
  iwapparaDay: {
    url: iwapparaSkiDayTripTokyo.url,
    text: {
      en: { kind: "Ski day tour", label: "Yuzawa Iwappara ski day trip from Tokyo", ctaLabel: "Check the Tokyo ski day tour →", why: "Round-trip transport from Tokyo to Iwappara, in the same Yuzawa valley as GALA, with ski rental as an option — the coach alternative if the shinkansen seats are gone." },
      ko: { kind: "스키 당일 투어", label: "도쿄 출발 유자와 이왓파라 스키 당일치기", ctaLabel: "도쿄 출발 스키 투어 보기 →", why: "갈라와 같은 유자와 지역의 이왓파라까지 도쿄 왕복 교통이 포함되고 스키 렌털은 선택입니다. 신칸센 좌석이 없을 때의 버스 대안입니다." },
      "zh-tw": { kind: "滑雪一日遊", label: "東京出發 湯澤岩原滑雪一日遊", ctaLabel: "查看東京出發滑雪行程 →", why: "含東京來回交通，前往與 GALA 同在湯澤的岩原滑雪場，滑雪裝備租借可加購；新幹線座位訂不到時的巴士選擇。" },
      "zh-cn": { kind: "滑雪一日游", label: "东京出发 汤泽岩原滑雪一日游", ctaLabel: "查看东京出发滑雪行程 →", why: "含东京往返交通，前往与 GALA 同在汤泽的岩原滑雪场，滑雪装备租赁可加购；新干线座位订不到时的巴士选择。" },
      th: { kind: "ทัวร์สกีวันเดียว", label: "ทริปสกีอิวัปปาระ ยูซาวะ จากโตเกียว", ctaLabel: "ดูทัวร์สกีจากโตเกียว →", why: "รวมการเดินทางไปกลับจากโตเกียวไปอิวัปปาระ ในยูซาวะเช่นเดียวกับ GALA เช่าอุปกรณ์สกีได้เป็นตัวเลือก เป็นทางเลือกรถบัสเมื่อที่นั่งชินคันเซ็นเต็ม" },
    },
  },
  // jtk-20261211-R04: Klook's Niseko hotel search (p50340243, 6.5%), live in the www.klook.com index on 7 Dec 2026.
  nisekoHotels: {
    url: japanWinterStayAreas[7].url,
    text: {
      en: { kind: "Hotel", label: "Hotels in Niseko", ctaLabel: "Check Niseko hotels →", why: "Grand Hirafu, Hanazono and Niseko Village each have hotels at the lifts; the base you sleep at decides whether the cheaper Hirafu + Hanazono pass is enough." },
      ko: { kind: "호텔", label: "니세코 호텔", ctaLabel: "니세코 호텔 보기 →", why: "그랑 히라후, 하나조노, 니세코 빌리지마다 리프트 앞 호텔이 있습니다. 묵는 베이스에 따라 더 싼 히라후＋하나조노 리프트권으로 충분한지가 정해집니다." },
      "zh-tw": { kind: "飯店", label: "二世谷飯店", ctaLabel: "查看二世谷飯店 →", why: "比羅夫、花園與二世谷村都有纜車旁的飯店；住在哪一區，決定較便宜的比羅夫＋花園纜車券是否就夠用。" },
      "zh-cn": { kind: "酒店", label: "二世谷酒店", ctaLabel: "查看二世谷酒店 →", why: "比罗夫、花园与二世谷村都有缆车旁的酒店；住在哪一区，决定较便宜的比罗夫＋花园缆车票是否就够用。" },
      th: { kind: "โรงแรม", label: "โรงแรมในนิเซโกะ", ctaLabel: "ดูโรงแรมนิเซโกะ →", why: "Grand Hirafu, Hanazono และ Niseko Village ต่างมีโรงแรมติดลิฟต์ ฐานที่พักเป็นตัวตัดสินว่าบัตร Hirafu + Hanazono ที่ถูกกว่าเพียงพอหรือไม่" },
    },
  },
  // jtk-20261211-R07: the same 82391 listing (booked 7 Dec), worded for a reader leaving from Sapporo.
  nisekoShuttleSapporo: {
    url: nisekoResortShuttleBus.url,
    text: {
      en: { kind: "Shuttle", label: "Niseko shuttle bus (Sapporo / New Chitose)", ctaLabel: "Check the Niseko shuttle →", why: "A booked coach seat from Sapporo or New Chitose Airport to Niseko, with ski equipment and one piece of luggage per person in the booking." },
      ko: { kind: "셔틀", label: "니세코 셔틀버스(삿포로·신치토세)", ctaLabel: "니세코 셔틀 보기 →", why: "삿포로 또는 신치토세 공항에서 니세코까지 좌석을 예약하는 버스로, 스키 장비와 1인 1개 짐이 예약에 포함됩니다." },
      "zh-tw": { kind: "接駁巴士", label: "二世谷接駁巴士（札幌／新千歲）", ctaLabel: "查看二世谷接駁 →", why: "從札幌或新千歲機場到二世谷的預約制巴士，可載運滑雪裝備及每人 1 件行李。" },
      "zh-cn": { kind: "接驳巴士", label: "二世谷接驳巴士（札幌／新千岁）", ctaLabel: "查看二世谷接驳 →", why: "从札幌或新千岁机场到二世谷的预约制巴士，可携带滑雪装备及每人 1 件行李。" },
      th: { kind: "รถรับส่ง", label: "รถบัสรับส่งนิเซโกะ (ซัปโปโร/นิวชิโตเสะ)", ctaLabel: "ดูรถรับส่งนิเซโกะ →", why: "จองที่นั่งรถบัสจากซัปโปโรหรือสนามบินนิวชิโตเสะไปนิเซโกะ รวมอุปกรณ์สกีและกระเป๋า 1 ใบต่อคนในการจอง" },
    },
  },
  // jtk-20261211-R07: Klook's Tokyo hotel ⇔ Narita / Haneda delivery (27664, 5%) — for the Tokyo nights
  // either side of a Niseko trip; no Klook listing delivers to Hokkaido.
  tokyoLuggage: {
    url: tokyoHotelAirportLuggageDelivery.url,
    text: {
      en: { kind: "Luggage delivery", label: "Luggage delivery (Tokyo hotel ⇔ Narita / Haneda)", ctaLabel: "Check hotel ⇔ airport delivery →", why: "For Tokyo nights before or after Niseko: the city suitcase goes between the Tokyo hotel and Haneda or Narita, so the bus to Niseko carries only the ski bag. Limits are per bag — check a ski bag against the listing." },
      ko: { kind: "짐 배송", label: "짐 배송(도쿄 호텔 ⇔ 나리타·하네다)", ctaLabel: "호텔 ⇔ 공항 배송 보기 →", why: "니세코 앞뒤로 도쿄에 묵는다면 도시용 캐리어를 도쿄 호텔과 하네다·나리타 사이로 보내고, 니세코 버스에는 스키 가방만 싣습니다. 크기 제한은 가방별이니 스키 가방이 되는지 상품 페이지에서 확인하세요." },
      "zh-tw": { kind: "行李配送", label: "行李配送（東京飯店 ⇔ 成田／羽田）", ctaLabel: "查看飯店 ⇔ 機場配送 →", why: "二世谷前後若在東京過夜，城市用的行李箱可在東京飯店與羽田或成田之間配送，去二世谷的巴士只帶滑雪袋。尺寸限制按件計算，請先在商品頁確認滑雪袋是否適用。" },
      "zh-cn": { kind: "行李配送", label: "行李配送（东京酒店 ⇔ 成田／羽田）", ctaLabel: "查看酒店 ⇔ 机场配送 →", why: "二世谷前后若在东京过夜，城市用的行李箱可在东京酒店与羽田或成田之间配送，去二世谷的巴士只带滑雪袋。尺寸限制按件计算，请先在商品页确认滑雪袋是否适用。" },
      th: { kind: "ส่งกระเป๋า", label: "ส่งกระเป๋า (โรงแรมในโตเกียว ⇔ นาริตะ/ฮาเนดะ)", ctaLabel: "ดูบริการส่งกระเป๋าโรงแรม ⇔ สนามบิน →", why: "ถ้าพักโตเกียวก่อนหรือหลังนิเซโกะ ส่งกระเป๋าเดินทางระหว่างโรงแรมในโตเกียวกับฮาเนดะหรือนาริตะได้ รถบัสไปนิเซโกะจึงมีแค่กระเป๋าสกี ขนาดจำกัดต่อใบ ควรเช็กกระเป๋าสกีกับหน้าสินค้าก่อน" },
    },
  },
  esim: {
    url: klookEsim.url,
    text: {
      en: { kind: "eSIM", label: "Klook Japan eSIM", ctaLabel: "See eSIM options on Klook →", why: "Lift holds for wind, held trains and pick-up changes all reach your phone on the morning itself." },
      ko: { kind: "eSIM", label: "클룩 일본 eSIM", ctaLabel: "클룩 eSIM 보기 →", why: "강풍에 따른 리프트 운행 중지, 열차 지연, 픽업 변경 소식은 모두 당일 아침 휴대폰으로 옵니다." },
      "zh-tw": { kind: "eSIM", label: "Klook 日本 eSIM", ctaLabel: "查看 Klook eSIM →", why: "纜車因強風停駛、列車誤點與集合地點異動等通知，都是當天早上傳到手機上。" },
      "zh-cn": { kind: "eSIM", label: "Klook 日本 eSIM", ctaLabel: "查看 Klook eSIM →", why: "缆车因强风停运、列车延误或集合地点变更等通知，都会在当天早上发送到手机上。" },
      th: { kind: "eSIM", label: "Klook eSIM ญี่ปุ่น", ctaLabel: "ดู Klook eSIM →", why: "ประกาศลิฟต์หยุดให้บริการเพราะลมแรง รถไฟล่าช้า และการเปลี่ยนจุดนัดรับ ล้วนแจ้งผ่านมือถือในเช้าวันนั้น" },
    },
  },
};

const CARDS: Record<Page, string[]> = {
  winter: ["echigoRental", "nakazatoSet", "happoOne", "nisekoShuttle", "hakubaShuttle", "esim"],
  niseko: ["nisekoShuttle", "nisekoSet", "nisekoRental"],
  hokkaido7: ["asahiyama", "chitoseTransfer", "esim"],
  // jtk-20261208-04: under the "Going to Niseko / Furano / Rusutsu?" table — the 5% shuttle,
  // the 6.5% lift + rental and the 20% eSIM; Rusutsu kept, the Teine city day dropped.
  chitose: ["nisekoShuttle", "nisekoSet", "esim", "rusutsuShuttle"],
  nisekoTransfer: ["nisekoLiftBus", "nisekoRental"],
  // jtk-20261211-R07: directly under the Sapporo-to-Niseko comparison table — the shuttle that booked
  // on 7 Dec (5%), lift + rental (6.5%), Niseko hotels (6.5%), luggage delivery (5%) and eSIM (20%).
  nisekoTransferTable: ["nisekoShuttleSapporo", "nisekoSet", "nisekoHotels", "tokyoLuggage", "esim"],
  nisekoLift: ["nisekoShuttle", "nisekoRental", "nisekoLiftBus"],
  // jtk-20261211-R04: directly under the niseko-lift-ticket price table — lift + rental (6.5%), the
  // New Chitose / Sapporo shuttle that booked on 7 Dec (5%), Niseko hotels (6.5%) and eSIM (20%).
  nisekoLiftTable: ["nisekoSet", "nisekoShuttle", "nisekoHotels", "esim"],
  hakuba: ["hakubaShuttle", "happoOne", "hakubaRental"],
  gala: ["yuzawaRental", "iwapparaDay"],
};

const HEADING: Record<Page, Record<Locale, string>> = {
  winter: {
    en: "Ski or Snow Day? Book the Lift, Rental and Transfer With the Train",
    ko: "스키·설경 여행이라면 신칸센과 같은 날 예약해 둘 것",
    "zh-tw": "滑雪・賞雪行程：和新幹線同一天要先訂的東西",
    "zh-cn": "滑雪及赏雪行程：和新干线同一天要先订的东西",
    th: "ทริปสกีและหิมะ: สิ่งที่ควรจองสำหรับทริปเล่นสกีที่เดินทางด้วยชินคันเซ็น",
  },
  niseko: {
    en: "Airport Coach, Lift and Rental: What to Book for Your First Niseko Day",
    ko: "니세코 첫날을 위해 함께 예약할 것: 공항버스, 리프트권, 장비 대여",
    "zh-tw": "二世谷第一天要一起訂的：機場巴士、纜車與裝備",
    "zh-cn": "二世谷第一天要一起订的：机场巴士、缆车与装备",
    th: "วันแรกที่นิเซโกะ: รถบัสสนามบิน บัตรลิฟต์สกี และอุปกรณ์ที่ควรจองพร้อมกัน",
  },
  hokkaido7: {
    en: "Doing the Winter Version? Book the Asahiyama Day and the Airport Run Together",
    ko: "겨울 버전이라면 함께 예약할 것: 아사히야마 투어와 공항 송영",
    "zh-tw": "走冬季版本：旭山一日遊與機場接送一起訂",
    "zh-cn": "走冬季版本：旭山一日游与机场接送一起订",
    th: "ถ้าไปฤดูหนาว: จองทัวร์อาซาฮิยามะและรถรับส่งสนามบินไว้พร้อมกัน",
  },
  chitose: {
    en: "Skiing From New Chitose? The Niseko Coach, Lift + Rental and Data",
    ko: "신치토세에서 스키장으로: 니세코 직행 버스, 리프트＋렌털, 데이터",
    "zh-tw": "從新千歲去滑雪：二世谷直達巴士、纜車＋租借與上網",
    "zh-cn": "从新千岁去滑雪：二世谷直达巴士、缆车＋租赁与上网",
    th: "ไปเล่นสกีจากนิวชิโตเสะ: รถบัสตรงไปนิเซโกะ ลิฟต์ + เช่าอุปกรณ์ และเน็ตมือถือ",
  },
  nisekoTransfer: {
    en: "Skiing Niseko From Sapporo? The Day Pass With the Bus, and the Rental",
    ko: "삿포로에서 니세코 스키: 버스 포함 당일 리프트권과 장비 렌털",
    "zh-tw": "從札幌去二世谷滑雪：含巴士的一日纜車券與裝備租借",
    "zh-cn": "从札幌去二世谷滑雪：含巴士的一日缆车券与装备租赁",
    th: "เล่นสกีนิเซโกะจากซัปโปโร: ตั๋วลิฟต์พร้อมรถบัสและการเช่าอุปกรณ์",
  },
  nisekoTransferTable: {
    en: "Picked Your Bus? Book the Shuttle, Lift + Rental, Hotel and Data",
    ko: "버스를 정했다면: 셔틀, 리프트＋렌털, 호텔, 데이터",
    "zh-tw": "選好巴士後：接駁、纜車＋租借、飯店與上網",
    "zh-cn": "选好巴士后：接驳、缆车＋租赁、酒店与上网",
    th: "เลือกรถบัสแล้ว: จองรถรับส่ง ลิฟต์ + เช่าอุปกรณ์ โรงแรม และเน็ตมือถือ",
  },
  nisekoLift: {
    en: "With the Lift Pass: the Airport Coach, the Rental and the Sapporo Day Option",
    ko: "리프트권과 함께: 공항 버스, 장비 렌털, 삿포로 출발 당일 옵션",
    "zh-tw": "和纜車券一起：機場巴士、裝備租借與札幌出發一日方案",
    "zh-cn": "和缆车券一起：机场巴士、装备租赁与札幌出发一日方案",
    th: "พร้อมบัตรลิฟต์: รถบัสสนามบิน การเช่าอุปกรณ์ และทริปวันเดียวจากซัปโปโร",
  },
  nisekoLiftTable: {
    en: "Booking Niseko? Lift + Rental, the Airport Shuttle, a Hotel and Data",
    ko: "니세코 예약: 리프트＋렌털, 공항 셔틀, 호텔, 데이터",
    "zh-tw": "訂二世谷：纜車＋租借、機場接駁、飯店與上網",
    "zh-cn": "订二世谷：缆车＋租赁、机场接驳、酒店与上网",
    th: "จองนิเซโกะ: ลิฟต์ + เช่าอุปกรณ์ รถรับส่งสนามบิน โรงแรม และเน็ตมือถือ",
  },
  hakuba: {
    en: "Hakuba Ski Trip: the Airport Coach, Bus + Lift + Rental, and Gear",
    ko: "하쿠바 스키 여행: 공항 버스, 버스·리프트권·장비 대여 패키지, 스키 장비",
    "zh-tw": "白馬滑雪：機場巴士、巴士、纜車票與滑雪裝備租借",
    "zh-cn": "白马滑雪：机场巴士、巴士＋缆车票＋装备租赁",
    th: "ทริปสกีฮาคุบะ: รถบัสสนามบิน รถบัส + ลิฟต์ + เช่าอุปกรณ์ และชุดสกี",
  },
  gala: {
    en: "Skiing in Yuzawa: the Rental by the Station, or the Coach Day From Tokyo",
    ko: "유자와 스키: 역 앞 장비 렌털, 또는 도쿄 출발 버스 당일치기",
    "zh-tw": "湯澤滑雪：車站前的裝備租借，或東京出發巴士一日遊",
    "zh-cn": "汤泽滑雪：车站前的装备租赁，或东京出发巴士一日游",
    th: "เล่นสกีที่ยูซาวะ: เช่าอุปกรณ์หน้าสถานี หรือทัวร์รถบัสวันเดียวจากโตเกียว",
  },
};

/** A link to an English-only guide, marked as English on the translated editions. */
function EnLink({ href, locale, children }: { href: string; locale: Locale; children: ReactNode }) {
  return locale === "en" ? <Link href={href}>{children}</Link> : <Link href={href} hrefLang="en">{children}</Link>;
}

function footnote(page: Page, locale: Locale): ReactNode {
  // The P01 sets sit on pages whose own body already links the related guides.
  if (page !== "winter" && page !== "niseko" && page !== "hokkaido7") return null;
  const nisekoHref = locale === "en" ? "/guides/attractions/niseko-ski-tours" : `/${locale}/guides/attractions/niseko-ski-tours`;
  const gala = "/guides/attractions/gala-yuzawa-ski-day-trip-from-tokyo";
  // Every edition of the winter tours guide exists since 10 Dec 2026 (TR03), so it links in-locale.
  const winterToursHref = locale === "en" ? "/guides/attractions/hokkaido-winter-tours" : `/${locale}/guides/attractions/hokkaido-winter-tours`;
  const sapporo3 = "/guides/attractions/sapporo-3-day-itinerary";
  if (page === "winter") {
    const copy: Record<Locale, [string, string, string, string, string]> = {
      en: ["Taking the Joetsu Shinkansen to Echigo-Yuzawa? Our ", "GALA Yuzawa day trip from Tokyo", " guide has the direct trains, the JR Pass rule and the lift prices, and the ", "Niseko ski tours", " guide covers the New Chitose side."],
      ko: ["조에쓰 신칸센으로 에치고유자와에 간다면 ", "도쿄 출발 갈라 유자와 당일치기 가이드(영어)", "에 직행 열차, JR 패스 규칙, 리프트 요금이 있고, 신치토세 쪽은 ", "니세코 스키 투어 가이드", "에 있습니다."],
      "zh-tw": ["搭上越新幹線去越後湯澤的話，", "東京出發 GALA 湯澤一日遊指南（英文）", "有直達列車、JR Pass 規則與纜車票價；新千歲這一側請看", "二世谷滑雪行程指南", "。"],
      "zh-cn": ["坐上越新干线去越后汤泽的话，", "东京出发 GALA 汤泽一日游指南（英文）", "有直达列车、JR Pass 规则与缆车票价；新千岁这一侧请看", "二世谷滑雪行程指南", "。"],
      th: ["ถ้านั่งชินคันเซ็นโจเอ็ตสึไปเอจิโกะยูซาวะ ", "คู่มือเที่ยว GALA Yuzawa แบบไปกลับจากโตเกียว (ภาษาอังกฤษ)", " มีรถไฟตรง กติกา JR Pass และราคาลิฟต์ ส่วนฝั่งนิวชิโตเสะดูได้ที่ ", "คู่มือทัวร์สกีนิเซโกะ", ""],
    };
    const [a, b, c, d, e] = copy[locale];
    return (
      <>
        {a}
        <EnLink href={gala} locale={locale}>{b}</EnLink>
        {c}
        <Link href={nisekoHref}>{d}</Link>
        {e}
      </>
    );
  }
  const copy: Record<Locale, [string, string, string]> =
    page === "niseko"
      ? {
          en: ["Staying in Sapporo rather than at the resort? Our ", "Hokkaido winter tours", " guide compares the day tours out of the city, Niseko among them."],
          ko: ["리조트가 아니라 삿포로에 묵는다면 ", "홋카이도 겨울 투어 가이드", "에서 니세코를 포함한 삿포로 출발 당일 투어를 비교합니다."],
          "zh-tw": ["如果住札幌而不是雪場，", "北海道冬季一日遊指南", "比較了從札幌出發、包含二世谷在內的一日遊。"],
          "zh-cn": ["如果住札幌而不是雪场，", "北海道冬季一日游指南", "比较了从札幌出发、包含二世谷在内的一日游。"],
          th: ["ถ้าพักที่ซัปโปโรแทนรีสอร์ต ", "คู่มือทัวร์ฮอกไกโด ฤดูหนาว", " เปรียบเทียบทัวร์ไปกลับจากซัปโปโร รวมถึงนิเซโกะ"],
        }
      : {
          en: ["Three nights in Sapporo rather than a week? Our ", "Sapporo 3-day itinerary", " fits Otaru and Asahiyama around one city base."],
          ko: ["일주일이 아니라 삿포로 3박이라면 ", "삿포로 3일 일정(영어)", "에서 도시 숙소 하나로 오타루와 아사히야마를 다녀오는 방법을 정리했습니다."],
          "zh-tw": ["如果只在札幌住三晚，而不是安排一週行程，", "札幌 3 日行程（英文）", "以市區一個住處安排小樽與旭山。"],
          "zh-cn": ["如果只在札幌住三晚而不是一周，", "札幌 3 日行程（英文）", "以市区一个住处安排小樽与旭山。"],
          th: ["ถ้าพักซัปโปโร 3 คืนแทนหนึ่งสัปดาห์ ", "แผนเที่ยวซัปโปโร 3 วัน (ภาษาอังกฤษ)", " จัดโอตารุและอาซาฮิยามะจากที่พักในเมืองแห่งเดียว"],
        };
  const [a, b, c] = copy[locale];
  return (
    <>
      {a}
      {page === "niseko" ? <Link href={winterToursHref}>{b}</Link> : <EnLink href={sapporo3} locale={locale}>{b}</EnLink>}
      {c}
    </>
  );
}

export default function WinterSkiSameDayCards({ page }: { page: Page }) {
  const locale = useComponentLocale();
  const cards: KlookSameDayCard[] = CARDS[page].map((key) => {
    const product = P[key];
    return {
      ...product.text[locale],
      url: locale === "en" ? product.url : klookFor(product.url, locale),
    };
  });
  return (
    <KlookSameDayCards
      heading={HEADING[page][locale]}
      cards={cards}
      adPlacement={page === "nisekoLiftTable" ? "lift-table" : page === "nisekoTransferTable" ? "transfer-table" : "ski-same-day"}
      footnote={footnote(page, locale)}
    />
  );
}
