import Link from "next/link";
import EsimPriceTrackerIntl, { CSV, linkCls, type TrackerCopy, type TrackerFigures } from "../../../../components/EsimPriceTrackerIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Thai edition of /guides/esim/japan-esim-price-tracker (task jtk-20261216-TR03). Same sections, tables,
 * FAQ and buttons as the English page, in the same order; every price, date, GB and day count is
 * computed from data/esim-prices.json by components/EsimPriceTrackerIntl.tsx exactly as the English page
 * computes it. Nothing added, no first-hand claims.
 * Title term: eSIM ญี่ปุ่น เปรียบเทียบราคา (Thailand).
 * Klook ad id: spare list empty on 15 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const EN = " (ภาษาอังกฤษ)";

const th = (f: TrackerFigures): TrackerCopy => {
  const intro1 = `ณ ${f.rechecked} eSIM สำหรับญี่ปุ่นราคา ${f.week3to10} สำหรับ 1 สัปดาห์ที่มีอินเทอร์เน็ตมือถือ 3–10 GB และ ${f.unl7} สำหรับ 1 สัปดาห์แบบไม่จำกัด`;
  const intro2 = `แพ็กเกจแบบจำกัดปริมาณราคาต่อ GB เริ่มต้น ${f.perGbTop?.perGb ?? "—"} (ค่ามัธยฐาน ${f.medianPerGb} จาก ${f.fixedCount} แพ็กเกจ) ส่วนแบบไม่จำกัดคิดเป็นวันละ ${f.unl7PerDay} สำหรับแพ็กเกจ 7 วัน`;
  const intro3 = `แพ็กเกจ 10 GB ที่ถูกที่สุดซึ่งใช้ได้ตั้งแต่ 1 สัปดาห์ขึ้นไปคือ ${
    f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan} ราคา ${f.cheap10.price}` : "—"
  } หน้านี้รวบรวม ${f.plans} แพ็กเกจจากผู้ให้บริการ ${f.providers} ราย โดยตรวจสอบข้อมูลจากเว็บไซต์ทางการของแต่ละราย (Simbye, Sakura Mobile, Airalo และ Holafly ตรวจซ้ำเมื่อ ${f.rechecked} รายอื่นตรวจสอบเมื่อ ${f.first})`;
  const perDayAnswer = `อินเทอร์เน็ตมือถือแบบไม่จำกัดในญี่ปุ่นราคาวันละ ${f.unl7PerDay} สำหรับแพ็กเกจ 7 วัน (ค่ามัธยฐาน ${f.perDay7Med}) และเริ่มต้นวันละ ${f.perDay30Low} สำหรับแพ็กเกจ 30 วัน (ค่ามัธยฐาน ${f.perDay30Med}) ส่วนแพ็กเกจ 10 GB สำหรับทริป 1 สัปดาห์คิดเป็นวันละ ${f.cheap10?.perDay7 ?? "—"}`;
  const speedNote =
    "แพ็กเกจไม่จำกัดส่วนใหญ่จะลดความเร็วเมื่อใช้เน็ตความเร็วสูงครบโควตารายวัน: แพ็กเกจวันละ 3 GB ของ Sakura Mobile จะลดความเร็วเหลือ 200 Kbps หลังใช้ครบ 3 GB และหน้า Klook ระบุว่าแพ็กเกจไม่จำกัดใช้ความเร็วสูงได้ถึงวันละ 10 GB";
  const airportAnswer = `ที่สนามบินนาริตะและฮาเนดะ ร้าน AnyFone JAPAN ในสนามบินขายแพ็กเกจ eSIM เริ่มต้น ${f.airport.esimFrom} และ 10 GB 20 วันราคา ${f.airport.gb10} รวมภาษี ขณะที่ซื้อออนไลน์${
    f.cheap10 ? `แพ็กเกจ 10 GB ของ ${f.cheap10.provider} ราคา ${f.cheap10.price}` : "ถูกกว่า"
  } อาคารผู้โดยสาร 3 ของฮาเนดะมีตู้ขาย eSIM ของ eSIM GATE เปิด 24 ชั่วโมง และ Sakura Mobile ส่งมอบ Travel eSIM (เริ่มต้น ${f.airport.sakuraEsimFrom} รวมภาษี) ที่เคาน์เตอร์รับสินค้าในสนามบินหากสั่งซื้อไว้ล่วงหน้า`;
  const unlimitedAnswer = f.breakEvenGb
    ? `คุ้มเฉพาะเมื่อใช้เกินประมาณ ${f.breakEvenGb} GB ต่อสัปดาห์: แพ็กเกจไม่จำกัด 7 วันมีราคามัธยฐาน ${f.day7MedUnl} เท่ากับค่าเน็ต ${f.breakEvenGb} GB เมื่อคิดจากราคามัธยฐานต่อ GB ${f.tenGbMedPerGb} ของแพ็กเกจ 10 GB`
    : `เทียบค่ามัธยฐานแพ็กเกจไม่จำกัด 7 วัน ${f.day7MedUnl} กับค่ามัธยฐานแพ็กเกจ 10 GB ${f.tenGbMedPrice}`;
  const wifiAnswer = `ถูกกว่าสำหรับ 1–2 คน Pocket WiFi แบบไม่จำกัดของ Sakura Mobile ราคา ${f.wifi7Yen}${f.wifi7Usd ? ` (ประมาณ ${f.wifi7Usd})` : ""} ต่อเครื่องสำหรับ 7 วัน รวมภาษี เทียบกับ eSIM ไม่จำกัด 7 วันที่ค่ามัธยฐาน ${f.day7MedUnl} ต่อคน ถ้าหาร 3 คน Pocket WiFi จะถูกกว่าต่อคน`;
  const answerShort = `ราคาต่อ GB ต่ำสุด: ${f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan} ที่ ${f.perGbTop.perGb}/GB` : "—"} แพ็กเกจไม่จำกัด 7 วันที่ถูกที่สุด: ${
    f.unl7Top ? `${f.unl7Top.names.join(" และ ")} ราคา ${f.unl7Top.price}` : "—"
  } (ตรวจสอบเมื่อ ${f.last})`;

  return {
    title: "eSIM ญี่ปุ่น เปรียบเทียบราคา 2026: ราคาต่อ GB และต่อวัน",
    desc: `eSIM ญี่ปุ่น เปรียบเทียบราคา: 1 สัปดาห์ 3–10 GB ${f.week3to10}, 1 สัปดาห์ไม่จำกัด ${f.unl7}, เริ่มต้น ${f.perGbTop?.perGb ?? "—"}/GB รวม ${f.plans} แพ็กเกจจาก ${f.providers} ราย ราคาต่อวันและตามจำนวนวันเดินทาง`,
    datasetDesc: `ราคาแพ็กเกจ eSIM ญี่ปุ่น ${f.plans} แพ็กเกจจากผู้ให้บริการ ${f.providers} ราย ตรวจสอบข้อมูลจากหน้าญี่ปุ่นทางการของแต่ละราย พร้อมปริมาณเน็ต จำนวนวัน ราคาในสกุลเงินเดิม ราคาแปลงเป็น USD ราคา USD ต่อ GB เครือข่าย การแชร์เน็ต เบอร์โทร วันที่ตรวจสอบ และ URL แหล่งที่มาของทุกแพ็กเกจ`,
    keywords: ["eSIM ญี่ปุ่น เปรียบเทียบราคา", "eSIM ญี่ปุ่น", "ราคา eSIM", "ราคาต่อ GB", "อินเทอร์เน็ตมือถือญี่ปุ่น"],
    crumbs: { best: "eSIM ญี่ปุ่น", current: "eSIM ญี่ปุ่น เปรียบเทียบราคา" },
    eyebrow: `ตรวจสอบราคาเมื่อ ${f.first}–${f.last}`,
    heroSubtitle: `ตารางติดตามราคา eSIM ญี่ปุ่น: ${f.plans} แพ็กเกจจากผู้ให้บริการ ${f.providers} ราย แต่ละแถวตรวจสอบข้อมูลจากหน้าแพ็กเกจญี่ปุ่นบนเว็บไซต์ของผู้ให้บริการ พร้อมวันที่และลิงก์`,
    badges: [`ราคาจาก ${f.providers} ราย`, `${f.plans} แพ็กเกจ`, "ดาวน์โหลด CSV ฟรี", "ตรวจซ้ำทุกวันหรือทุกเดือน"],
    intro: [intro1, intro2, intro3],
    navPara: (
      <>
        หน้านี้รวบรวมราคา eSIM หากต้องการเลือกผู้ให้บริการจากเครือข่าย เกณฑ์ลดความเร็วของแพ็กเกจไม่จำกัด เบอร์โทร และการแชร์เน็ต ดูคู่มือ{" "}
        <Link href="/th/guides/esim/best-esim-japan" className={linkCls}>eSIM ญี่ปุ่น (เทียบ 7 แพ็กเกจตามราคาและเครือข่าย)</Link> แพ็กเกจที่ถูกที่สุดในแต่ละปริมาณเน็ตพร้อมคำแนะนำอยู่ในคู่มือ{" "}
        <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>eSIM ญี่ปุ่นที่ถูกที่สุด{EN}</Link> และเกณฑ์ลดความเร็วของแพ็กเกจไม่จำกัดอยู่ในคู่มือ{" "}
        <Link href="/th/guides/esim/japan-esim-unlimited" className={linkCls}>eSIM ญี่ปุ่น ไม่จำกัด</Link>
      </>
    ),
    trip: {
      label: "ตามจำนวนวัน",
      h2: "eSIM ญี่ปุ่น 3, 5, 7, 10 หรือ 14 วัน ราคาเท่าไร",
      para: `สำหรับ 1 สัปดาห์ แพ็กเกจ 10 GB ที่ถูกที่สุดคือ ${f.trip7Fixed ? `${f.trip7Fixed.price} (${f.trip7Fixed.provider})` : "—"} และแพ็กเกจไม่จำกัดที่ถูกที่สุดคือ ${
        f.trip7Unl ? `${f.trip7Unl.price} (${f.trip7Unl.provider})` : "—"
      } สำหรับ 2 สัปดาห์คือ ${f.trip14Fixed} และ ${f.trip14Unl} แพ็กเกจที่ใช้ได้นานเท่ากับหรือนานกว่าจำนวนวันเดินทางนับว่าใช้กับทริปนั้นได้ แพ็กเกจระยะยาวแพ็กเกจเดียวจึงอาจถูกที่สุดสำหรับทริปหลายระยะเวลา`,
      headers: ["ทริป", "10 GB ขึ้นไปที่ถูกที่สุด", "ไม่จำกัดที่ถูกที่สุด", "Simbye (10 GB / ไม่จำกัด)", "Sakura Mobile (วันละ 3 GB / ไม่จำกัด รวมภาษี)", "Klook eSIM"],
      answerLabel: "สรุป",
      answer: `1 สัปดาห์: 10 GB ${f.trip7Fixed?.price ?? "—"} ไม่จำกัด ${f.trip7Unl?.price ?? "—"} ${
        f.trip7Simbye ? `แพ็กเกจ ${f.trip7Simbye.plan} ของ Simbye ราคา ${f.trip7Simbye.price} ใช้ได้กับทุกทริปไม่เกิน ${f.trip7Simbye.days} วัน` : ""
      }`,
      daysCell: (n) => `${n} วัน`,
      sakuraByDate: "แสดงตามวันที่บนเว็บไซต์ Sakura",
      about: (a, b) => `ประมาณ ${a} / ${b}`,
      klookCell: "ราคาแสดงบน Klook หลังเลือกจำนวนวันและปริมาณเน็ต",
      note: `ตรวจสอบล่าสุด: ${f.recheckedIso} (Simbye, Sakura Mobile, Airalo และ Holafly ส่วนผู้ให้บริการอื่นในคอลัมน์ราคาถูกที่สุด ${f.firstIso}) คอลัมน์ราคาถูกที่สุดรวมแพ็กเกจแบบจำกัดปริมาณ 10 GB ขึ้นไปและแพ็กเกจไม่จำกัดทุกแพ็กเกจที่ใช้ได้อย่างน้อยเท่าจำนวนวันเดินทาง เป็นราคาปกติก่อนใช้โค้ดส่วนลด ราคา Sakura Mobile มาจากตารางราคาทางการ (ราคา 3 และ 5 วันแสดงหลังเลือกวันที่เท่านั้น) Klook eSIM แสดงราคาหลังเลือกจำนวนวันและปริมาณเน็ตเท่านั้น จึงไม่ได้จัดอันดับ`,
      official: " หน้าเว็บทางการ: ",
      sakuraEsim: "Sakura Mobile Travel eSIM",
      noteEnd: " ส่วนแพ็กเกจอื่นมีลิงก์แหล่งที่มาในตารางฉบับเต็มด้านล่าง",
    },
    bookingLead: "เลือกจำนวนวันได้แล้ว ตั้งค่า eSIM ให้เรียบร้อยก่อนเดินทาง",
    disclosure: {
      label: "ข้อมูลเกี่ยวกับลิงก์พันธมิตร: ",
      text: "Simbye, Sakura Mobile และ Klook จ่ายค่าตอบแทนให้เราเมื่อซื้อผ่านปุ่มด้านล่าง ค่าตอบแทนมีผลเฉพาะข้อความบนปุ่ม ไม่มีผลต่อการจัดอันดับราคา ทุกตารางในหน้านี้เรียงตามราคา และผู้ให้บริการอื่นมีลิงก์ไปยังเว็บไซต์ทางการ แถว “สรุป” คือแพ็กเกจที่เราแนะนำโดยรวม แยกจากอันดับราคา",
      link: "อ่านรายละเอียดเกี่ยวกับลิงก์พันธมิตรฉบับเต็ม (ภาษาอังกฤษ) →",
    },
    matrix: {
      label: "ตามจำนวนวันและปริมาณเน็ต",
      h2: "eSIM ญี่ปุ่นราคาเท่าไรตามปริมาณเน็ต",
      para: (
        <>
          1 สัปดาห์ 3–10 GB ราคา {f.week3to10} และ 1 สัปดาห์แบบไม่จำกัดราคา {f.unl7} แต่ละช่องด้านล่างคือราคาต่ำสุด–สูงสุดของแพ็กเกจที่มีจำนวนวันและปริมาณเน็ตตามที่ระบุ
          ทริปหนึ่งต้องใช้เน็ตเท่าไรดูได้ในคู่มือ{" "}
          <Link href="/guides/esim/japan-esim-data-plans" className={linkCls}>แพ็กเกจเน็ต eSIM ญี่ปุ่น{EN}</Link>
        </>
      ),
      first: "จำนวนวัน",
      days: ["3 วัน", "5 วัน", "7 วัน", "10 วัน", "14 วัน (แพ็กเกจ 14–15 วัน)", "30 วัน"],
      sizes: ["1–3 GB", "5 GB", "10 GB", "20 GB ขึ้นไป", "ไม่จำกัด"],
      answer: `7 วัน: 3–10 GB ${f.week3to10} ไม่จำกัด ${f.unl7} ไม่จำกัด 10 วัน: ${f.unl10} 10 GB ที่ถูกที่สุดซึ่งใช้ได้ตั้งแต่ 1 สัปดาห์: ${
        f.cheap10 ? `${f.cheap10.provider} ${f.cheap10.plan} ราคา ${f.cheap10.price}` : "—"
      }`,
      plans: (n) => `${n} แพ็กเกจ`,
      note: `ตรวจสอบล่าสุด: ${f.lastIso} (Simbye, eSIM Go, Airalo, Holafly และ Sakura Mobile ตรวจสอบทุกวัน ผู้ให้บริการอื่น ${f.firstIso}) นับเฉพาะแพ็กเกจที่มีจำนวนวันตรงกัน มีผู้ให้บริการไม่กี่รายที่ขายแพ็กเกจ 14 วัน แถวนี้จึงรวมแพ็กเกจ 15 วันด้วย คอลัมน์แพ็กเกจแบบจำกัดปริมาณไม่รวมแพ็กเกจวันละ 3 GB ของ Sakura Mobile ส่วนคอลัมน์ไม่จำกัดรวมแพ็กเกจไม่จำกัดทุกแพ็กเกจ ไม่ว่าความเร็วหลังครบโควตารายวันจะเป็นเท่าไร เป็นราคาปกติก่อนใช้โค้ดส่วนลด`,
      official: " หน้าเว็บทางการ: ",
    },
    unit: {
      label: "ต่อ GB และต่อวัน",
      h2: "eSIM ญี่ปุ่นราคาต่อ GB เท่าไร",
      para: `${f.perGbTop ? `${f.perGbTop.provider} ${f.perGbTop.plan} ที่ ${f.perGbTop.perGb} ต่อ GB` : "—"} ถูกที่สุดในทั้งหมด ${f.plans} แพ็กเกจ ในผู้ให้บริการด้านล่าง ${
        f.unitPerGbTop ? `${f.unitPerGbTop.name} ถูกที่สุดที่ ${f.unitPerGbTop.perGb} ต่อ GB (${f.unitPerGbTop.plan})` : "—"
      }${f.unitUnlDayTop ? ` และ ${f.unitUnlDayTop.name} มีราคาแพ็กเกจไม่จำกัดต่อวันต่ำที่สุด ${f.unitUnlDayTop.perDay} (${f.unitUnlDayTop.plan})` : ""}`,
      headers: ["ผู้ให้บริการ", "ราคาต่อ GB ต่ำสุด", "ไม่จำกัด 7 วัน (ต่อวัน)", "ไม่จำกัดต่อวันต่ำสุด", "แพ็กเกจที่ถูกที่สุด"],
      answer: `ต่อ GB ต่ำสุด: ${f.unitPerGbTop ? `${f.unitPerGbTop.name} ${f.unitPerGbTop.perGb} (${f.unitPerGbTop.plan})` : "—"} ไม่จำกัดต่อวันต่ำสุด: ${
        f.unitUnlDayTop ? `${f.unitUnlDayTop.name} ${f.unitUnlDayTop.perDay} (${f.unitUnlDayTop.plan})` : "—"
      }`,
      daily: "แพ็กเกจโควตารายวัน จึงไม่มีราคาต่อ GB",
      unlimitedOnly: "ขายเฉพาะแพ็กเกจไม่จำกัด",
      klookName: "Klook eSIM",
      klookSub: "แสดงราคาหลังเลือกจำนวนวันและปริมาณเน็ต",
      notShown: "ไม่แสดงแยกตามแพ็กเกจ",
      shownOnKlook: "ดูบน Klook",
      note: `ตรวจสอบล่าสุด: ${f.lastIso} ราคาต่อ GB คือราคา ÷ GB ราคาต่อวันคือราคา ÷ จำนวนวัน แพ็กเกจวันละ 3 GB ของ Sakura Mobile ไม่มีปริมาณเน็ตรวมที่แน่นอน จึงไม่คิดราคาต่อ GB Klook eSIM แสดงราคาหลังเลือกจำนวนวันและปริมาณเน็ตเท่านั้น จึงไม่ได้จัดอันดับ แพ็กเกจไม่จำกัดของ Klook ใช้ความเร็วสูงได้ถึงวันละ 10 GB (ตรวจสอบข้อมูลจากหน้า Klook เมื่อ ${f.klookSpecs})`,
      official: " หน้าเว็บทางการ: ",
      klookTail: " และ Klook eSIM ดูได้จากปุ่มในแถวนั้น",
      end: "",
    },
    perDay: {
      label: "ต่อวัน",
      h2: "eSIM ญี่ปุ่นราคาวันละเท่าไร",
      para: `${perDayAnswer} แพ็กเกจไม่จำกัดส่วนใหญ่จะลดความเร็วเมื่อใช้เน็ตความเร็วสูงครบโควตารายวัน: แพ็กเกจวันละ 3 GB ของ Sakura Mobile จะลดความเร็วเหลือ 200 Kbps หลังใช้ครบ 3 GB จนถึงวันถัดไป และหน้า Klook ระบุว่าแพ็กเกจไม่จำกัดใช้ความเร็วสูงได้ถึงวันละ 10 GB`,
      headers: ["ระยะเวลาแพ็กเกจไม่จำกัด", "ต่อวันต่ำสุด", "ค่ามัธยฐานต่อวัน", "จำนวนแพ็กเกจ"],
      answer: `ไม่จำกัด: วันละ ${f.unl7PerDay} สำหรับ 7 วัน (ค่ามัธยฐาน ${f.perDay7Med}) และเริ่มต้นวันละ ${f.perDay30Low} สำหรับ 30 วัน แพ็กเกจที่ใช้ได้นานกว่ามีราคาต่อวันถูกกว่า`,
      rows: ["3 วัน", "5 วัน", "7 วัน", "10 วัน", "14–15 วัน", "30 วัน"],
      note: `ตรวจสอบล่าสุด: ${f.recheckedIso} (ผู้ให้บริการอื่น ${f.firstIso}) ราคาต่อวันคือราคาแพ็กเกจ ÷ จำนวนวัน แถว 14–15 วันรวมทั้งสองระยะเพราะมีผู้ให้บริการไม่กี่รายที่ขาย 14 วัน ความเร็วของ Sakura Mobile หลังครบโควตารายวันตรวจสอบข้อมูลจาก `,
      sakuraPage: "หน้า Travel eSIM",
      noteEnd: " ส่วนแพ็กเกจอื่นมีลิงก์แหล่งที่มาในตารางฉบับเต็มด้านล่าง",
    },
    unlimited: {
      label: "ไม่จำกัด",
      h2: "eSIM ไม่จำกัดคุ้มไหมในญี่ปุ่น",
      body: (
        <>
          {unlimitedAnswer} เมื่อเทียบกัน แพ็กเกจ 10 GB เริ่มต้น {f.tenGbLow} แพ็กเกจไม่จำกัด 7 วันราคา {f.unl7} (ค่ามัธยฐาน {f.day7MedUnl} วันละ{" "}
          {f.day7MedUnlPerDay}) Airalo มีนโยบายการใช้งานอย่างเหมาะสม (FUP) และหน้า Klook ระบุว่าแพ็กเกจไม่จำกัดใช้ความเร็วสูงได้ถึงวันละ 10 GB
          หน้านี้ติดตามราคาของทุกแพ็กเกจ ส่วนแพ็กเกจไม่จำกัดใดลดความเร็วหลังใช้วันละกี่ GB และแชร์เน็ตได้หรือไม่ อยู่ในคู่มือ{" "}
          <Link href="/th/guides/esim/japan-esim-unlimited" className={linkCls}>eSIM ญี่ปุ่น ไม่จำกัด</Link> ส่วนแพ็กเกจสำหรับ{" "}
          <Link href="/guides/esim/japan-esim-10-days" className={linkCls}>eSIM ญี่ปุ่น 10 วัน{EN}</Link> และ{" "}
          <Link href="/guides/esim/japan-esim-2-weeks" className={linkCls}>eSIM ญี่ปุ่น 2 สัปดาห์{EN}</Link> เทียบทีละแพ็กเกจในคู่มือของแต่ละเรื่อง
          Holafly ขายเฉพาะแพ็กเกจไม่จำกัด และแชร์เน็ตได้วันละ 1 GB ตลอดจำนวนวันของแพ็กเกจ ราคาตามจำนวนวัน เครือข่าย และข้อจำกัดอยู่ในคู่มือ{" "}
          <Link href="/guides/esim/holafly-japan-review" className={linkCls}>รีวิว Holafly ญี่ปุ่น{EN}</Link>
        </>
      ),
    },
    monthly: {
      label: "รายเดือน",
      h2: "eSIM รายเดือนถูกกว่าสำหรับญี่ปุ่นไหม",
      body: (
        <>
          ราคาต่อวันถูกกว่า แต่ราคารวมจะคุ้มก็ต่อเมื่ออยู่ญี่ปุ่นนานพอ แพ็กเกจไม่จำกัด 30 วันมีราคามัธยฐาน {f.day30MedUnl} (วันละ {f.day30MedUnlPerDay})
          เทียบกับ {f.day7MedUnl} สำหรับ 7 วัน (วันละ {f.day7MedUnlPerDay}) ทริป 1–2 สัปดาห์จึงควรซื้อแพ็กเกจที่ตรงกับจำนวนวันของทริป แพ็กเกจ 30
          วันในหน้านี้เป็นแพ็กเกจท่องเที่ยวที่ใช้อินเทอร์เน็ตอย่างเดียว หากต้องการสัญญาที่มีเบอร์ญี่ปุ่นสำหรับพำนักระยะยาว ดูคู่มือ{" "}
          <Link href="/guides/esim/japan-sim-card-long-term-stay" className={linkCls}>ซิมการ์ดสำหรับพำนักระยะยาว{EN}</Link> แพ็กเกจ 7
          วันแบบไหนเหมาะกับการใช้งานแบบไหน และทำไมจึงถูกแนะนำบ่อย อยู่ในคู่มือ{" "}
          <Link href="/th/guides/esim/best-esim-japan-reddit" className={linkCls}>สรุป eSIM ญี่ปุ่นจาก Reddit</Link>
        </>
      ),
    },
    wifi: {
      label: "ทางเลือกอื่น",
      h2: "eSIM ถูกกว่า Pocket WiFi ในญี่ปุ่นไหม",
      before: `${wifiAnswer} (`,
      sakuraWifi: "Pocket WiFi ของ Sakura Mobile",
      after: (
        <>
          {" "}ตรวจสอบเมื่อ {f.sakuraCheckedIso}) ราคาเช่าต่อวันของบริษัทอื่นอยู่ในคู่มือ{" "}
          <Link href="/th/guides/esim/best-pocket-wifi-japan" className={linkCls}>Pocket WiFi ญี่ปุ่น</Link>
        </>
      ),
    },
    airport: {
      label: "สนามบิน",
      h2: "ซื้อ eSIM ที่สนามบินในญี่ปุ่นได้ที่ไหน และราคาเท่าไร",
      answer: airportAnswer,
      headers: ["สถานที่", "รายการ", "ราคา (รวมภาษี)"],
      answerRow: `eSIM ที่ซื้อจากร้านในสนามบินเริ่มต้น ${f.airport.esimFrom} ส่วน 10 GB ที่ซื้อออนไลน์ราคา ${
        f.cheap10 ? `${f.cheap10.price} (${f.cheap10.provider})` : "ถูกกว่า"
      }`,
      anyfoneWhere: "ร้าน AnyFone JAPAN ในสนามบิน (สนามบินนิวชิโตเสะ นาริตะ ฮาเนดะ และชูบุ)",
      rows: [
        ["eSIM หรือซิมการ์ด: ไม่จำกัด 4 วัน หรือ 3 GB 10 วัน", f.airport.esimFrom],
        ["eSIM หรือซิมการ์ด: 10 GB 20 วัน", f.airport.gb10],
        ["eSIM หรือซิมการ์ด: ไม่จำกัด 7 วัน (แชร์เน็ต 6 GB)", f.airport.unl7],
      ],
      haneda: ["อาคารผู้โดยสาร 3 ฮาเนดะ ชั้น 2 โถงผู้โดยสารขาเข้า", "ตู้ขาย eSIM ของ eSIM GATE เปิด 24 ชั่วโมง", "ไม่ได้ระบุ"],
      sakura: ["เคาน์เตอร์รับของ Sakura Mobile (สั่งล่วงหน้า)", "Travel eSIM / ซิมการ์ด Travel SIM", `เริ่มต้น ${f.airport.sakuraEsimFrom} / เริ่มต้น ${f.airport.sakuraSimFrom}`],
      note: `ตรวจสอบล่าสุด: ${f.sakuraCheckedIso} (ตู้จำหน่ายที่ฮาเนดะ ตรวจสอบเมื่อ ${f.hanedaCheckedIso})`,
      sources: " แหล่งที่มา: ",
      anyfoneList: "ตารางราคา AnyFone JAPAN",
      sakuraEsim: "Sakura Mobile Travel eSIM",
      and: " และ ",
      travelSim: "Travel SIM",
      after: (
        <>
          {" "}เคาน์เตอร์ ตู้ขาย และเวลาเปิดของแต่ละอาคารผู้โดยสารที่นาริตะ ฮาเนดะ และคันไซ อยู่ในคู่มือ{" "}
          <Link href="/th/guides/esim/japan-airport-sim-cards" className={linkCls}>ซิมการ์ดที่สนามบินญี่ปุ่น</Link>
        </>
      ),
    },
    summary: {
      header: `สรุป · คำนวณจากข้อมูลด้านล่าง · ${f.last}`,
      labels: ["ราคาต่อ GB ต่ำสุด", "ไม่จำกัด 7 วันที่ถูกที่สุด", "แพ็กเกจแบบจำกัดปริมาณ 7 วันที่ถูกที่สุด", "ค่ามัธยฐานราคาต่อ GB (แพ็กเกจแบบจำกัดปริมาณทั้งหมด)"],
      perGb: f.perGbTop ? `${f.perGbTop.provider}: ${f.perGbTop.perGb}/GB (${f.perGbTop.plan}, ${f.perGbTop.price})` : "—",
      unl7: f.unl7Top ? `${f.unl7Top.names.join(" และ ")}: ${f.unl7Top.price}` : "—",
      fixed7: f.cheapest7Fixed ? `${f.cheapest7Fixed.provider} ${f.cheapest7Fixed.plan}: ${f.cheapest7Fixed.price}` : "—",
    },
    full: {
      label: "ตามแพ็กเกจ",
      h2: "ราคา eSIM ญี่ปุ่นตามจำนวนวัน: 7, 15, 30 วัน และไม่จำกัด",
      para: (
        <>
          เลือกจำนวนวัน แล้วเรียงตามคอลัมน์ใดก็ได้ ตารางเริ่มเรียงตามราคา ส่วนตารางแพ็กเกจไม่จำกัดเริ่มเรียงตามราคาต่อวัน
          แพ็กเกจไม่จำกัดและแพ็กเกจโควตารายวันเว้นราคาต่อ GB ไว้ เพราะเทียบจากปริมาณรวมไม่ได้ หากต้องการตัดสินใจว่าจะซื้อแบบไหนนอกจากดูราคา คู่มือ{" "}
          <Link href="/th/guides/esim/best-esim-japan" className={linkCls}>eSIM ญี่ปุ่น</Link> เทียบเครือข่าย เบอร์โทร และการแชร์เน็ตควบคู่กับราคา 7 และ 15
          วัน ถ้าซื้อครั้งแรก 4 ขั้นตอนตั้งแต่ซื้อจนเปิดใช้งานอยู่ในคู่มือ{" "}
          <Link href="/guides/esim/how-to-set-up-esim-japan" className={linkCls}>วิธีใช้ eSIM ในญี่ปุ่น{EN}</Link>
        </>
      ),
      table: {
        views: { "7": "7 วัน", "15": "15 วัน", "30": "30 วัน", unlimited: "ไม่จำกัด", all: "ทุกแพ็กเกจ" },
        provider: "ผู้ให้บริการ",
        data: "ปริมาณเน็ต",
        days: "จำนวนวัน",
        price: "ราคา (USD)",
        perDay: "USD ต่อวัน",
        perGb: "USD ต่อ GB",
        network: "เครือข่าย",
        checked: "วันที่ตรวจสอบ",
        sortBy: (label) => `เรียงตาม${label}`,
        filter: "กรองแพ็กเกจ",
        unlimited: "ไม่จำกัด",
        perDayCap: (gb) => `วันละ ${gb} GB`,
        onSite: (orig) => `${orig} บนเว็บไซต์`,
      },
      note: `วันที่ในแต่ละแถวลิงก์ไปยังหน้าเว็บทางการที่ใช้ตรวจสอบราคา ${
        f.nonUsd.length ? `ราคา ${f.nonUsd.join(" และ ")} แปลงเป็น USD ด้วยอัตราอ้างอิงของธนาคารกลางยุโรปวันที่ ${f.fxDate} (1 USD = ${f.fxRates}) และแสดงราคาบนเว็บไซต์ผู้ให้บริการไว้ด้านล่าง ` : ""
      }เป็นราคาปกติก่อนใช้โค้ดส่วนลด หากผู้ให้บริการระบุว่าเป็นราคาลด จะมีหมายเหตุกำกับ`,
    },
    providers: {
      label: "ตามผู้ให้บริการ",
      h2: `ผู้ให้บริการ eSIM ญี่ปุ่นทั้ง ${f.providersListed} รายที่ตรวจสอบ`,
      headers: ["ผู้ให้บริการ", "แพ็กเกจ", "USD/GB ต่ำสุด", "ไม่จำกัด 7 วัน", "แพ็กเกจที่ถูกที่สุด", "เครือข่าย", "การแชร์เน็ต", "เบอร์ญี่ปุ่น", "วันที่ตรวจสอบ"],
      noPrice: "ไม่มีราคาแยกตามแพ็กเกจ",
      official: "เว็บไซต์ทางการ",
      note: (
        <>
          เรียงตามราคาต่อ GB ต่ำสุดของแต่ละราย ผู้ให้บริการที่ขายเฉพาะแพ็กเกจไม่จำกัดอยู่ถัดไปโดยเรียงตามราคา 7 วัน
          ช่องว่างหมายความว่าหน้าที่ตรวจสอบไม่ได้เผยแพร่ข้อมูลนั้น เราเว้นว่างไว้โดยไม่คาดเดา ข้อมูลเครือข่าย การแชร์เน็ต และเบอร์โทรของ Airalo, Holafly,
          eSIM Go, Sakura Mobile และ Simbye ตรวจสอบเมื่อ {f.factsAuto} (Simbye เมื่อ {f.factsSimbye}) ส่วนราคาตรวจสอบใหม่ทุกวัน คู่มือรีวิว{" "}
          <Link href="/guides/esim/airalo-japan-review" className={linkCls}>Airalo eSIM ญี่ปุ่น{EN}</Link> วางแพ็กเกจของ Airalo
          เทียบกับ Klook eSIM, Simbye และ Sakura Mobile ในจำนวนวันและปริมาณเน็ตเดียวกัน พร้อมเครือข่ายที่หน้าญี่ปุ่นของ Airalo ระบุ
        </>
      ),
    },
    method: {
      label: "วิธีการ",
      h2: "วิธีรวบรวมราคา",
      items: [
        "รวมเฉพาะแพ็กเกจญี่ปุ่นประเทศเดียวที่ขายบนเว็บไซต์ของผู้ให้บริการเอง ไม่รวมแพ็กเกจภูมิภาคเอเชีย ช่องทางซื้อที่ขายต่อแบรนด์อื่น และแพ็กเกจโทร + เน็ตรายเดือนของ Mobal (คิดค่าบริการรายเดือน ไม่ใช่จำนวนวันที่แน่นอน) หน้าญี่ปุ่นของ Maya Mobile ขายแพ็กเกจไม่จำกัดแบบทั่วโลก จึงรวมไว้พร้อมระบุกำกับ",
        "Airalo, Holafly, eSIM Go, Sakura Mobile และ Simbye ตรวจสอบอัตโนมัติวันละครั้ง วันที่ตรวจสอบคือวันที่ตรวจสอบสำเร็จครั้งล่าสุด ผู้ให้บริการอื่นตรวจสอบด้วยตนเองและตรวจซ้ำทุกวันที่ 1 ของเดือน",
        <>
          ราคาเป็นราคาปกติในสกุลเงินที่เว็บไซต์แสดง การแปลงเป็น USD ใช้อัตราอ้างอิงของธนาคารกลางยุโรปวันที่ {f.fxDate} (
          <a href={CSV.fxSource} target="_blank" rel="nofollow noopener noreferrer" className={linkCls}>
            แหล่งที่มา
          </a>
          )
        </>,
        "ราคาต่อ GB คือราคา ÷ GB ปัดเป็นเซนต์ ไม่มีการทดสอบความเร็วหรือประสบการณ์ใช้งาน มีเฉพาะราคาและเงื่อนไขที่เผยแพร่",
      ],
    },
    dataSec: {
      label: "ข้อมูล",
      h2: "ดาวน์โหลดและอ้างอิงข้อมูลนี้",
      para: (
        <>
          ตารางฉบับเต็ม ได้แก่ ทุกแพ็กเกจ ราคาและสกุลเงินเดิม ราคาแปลงเป็น USD และอัตราแลกเปลี่ยน ราคาต่อ GB เครือข่าย การแชร์เน็ต เบอร์โทร วันที่ตรวจสอบ
          และ URL แหล่งที่มา ดาวน์โหลดเป็น CSV ได้ฟรี:{" "}
          <a href={CSV.path} className={linkCls} download>
            japan-esim-prices.csv
          </a>{" "}
          ({f.plans} แถว) นำไปใช้ซ้ำได้ภายใต้{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className={linkCls}>
            CC BY 4.0
          </a>{" "}
          โดยลิงก์กลับมาที่หน้านี้
        </>
      ),
      citeLabel: "อ้างอิงข้อมูลนี้",
      cite: `Japan Travel Kit, "eSIM ญี่ปุ่น เปรียบเทียบราคา 2026: ราคาต่อ GB และต่อวัน", https://www.japan-travel-kit.com/th/guides/esim/japan-esim-price-tracker (ตรวจสอบราคาเมื่อ ${f.first}–${f.last})`,
      short: `ฉบับย่อ: ${answerShort}`,
    },
    updates: {
      label: "การอัปเดต",
      h2: "วันที่ตรวจสอบล่าสุดและนโยบายการอัปเดต",
      lead: `ตรวจสอบล่าสุด: ${f.last}`,
      after: "หากผู้ให้บริการเปลี่ยนราคาระหว่างรอบตรวจสอบ ให้ถือราคาบนเว็บไซต์ผู้ให้บริการเป็นหลัก ราคาในตารางนี้จะไม่ใช่ราคาล่าสุด ทุกแถวจึงมีวันที่และลิงก์ให้ตรวจดูได้",
      para2: (
        <>
          หากต้องการคำแนะนำตามรูปแบบทริปแทนการดูราคาอย่างเดียว อ่านคู่มือ <Link href="/th/guides/esim/best-esim-japan" className={linkCls}>eSIM ญี่ปุ่น</Link>{" "}
          ราคาต่ำสุดในแต่ละปริมาณเน็ตอยู่ในคู่มือ <Link href="/guides/esim/cheapest-esim-japan" className={linkCls}>eSIM ญี่ปุ่นที่ถูกที่สุด{EN}</Link>{" "}
          ทริปหนึ่งต้องใช้เน็ตเท่าไรอยู่ในคู่มือ{" "}
          <Link href="/guides/esim/japan-esim-data-plans" className={linkCls}>แพ็กเกจเน็ต eSIM ญี่ปุ่น{EN}</Link> และเกณฑ์การใช้งานที่เป็นธรรมอยู่ในคู่มือ{" "}
          <Link href="/th/guides/esim/japan-esim-unlimited" className={linkCls}>eSIM ญี่ปุ่น ไม่จำกัด</Link> หากต้องการเทียบคำแนะนำจากฟอรัมกับราคาเหล่านี้ ดูคู่มือ{" "}
          <Link href="/th/guides/esim/best-esim-japan-reddit" className={linkCls}>eSIM ญี่ปุ่นจาก Reddit</Link> หากกำลังเทียบราคาเหล่านี้กับ{" "}
          <Link href="/th/guides/esim/japan-airport-sim-cards" className={linkCls}>ซิมการ์ดที่สนามบินญี่ปุ่น</Link> ที่นาริตะ ฮาเนดะ หรือคันไซ
          คู่มือนั้นมีเคาน์เตอร์ ตู้ขาย และเวลาเปิดของแต่ละอาคารผู้โดยสาร
        </>
      ),
    },
    faq: [
      { q: "eSIM ญี่ปุ่นราคาเท่าไร", a: `${intro1} ${intro2} ${intro3}` },
      { q: "eSIM ญี่ปุ่นราคาวันละเท่าไร", a: `${perDayAnswer} ${speedNote}` },
      {
        q: "eSIM ไม่จำกัดคุ้มไหมในญี่ปุ่น",
        a: `${unlimitedAnswer} แพ็กเกจไม่จำกัด 7 วันเริ่มต้น ${f.unl7Lo} Airalo มีนโยบายการใช้งานอย่างเหมาะสม (FUP) และหน้า Klook ระบุว่าแพ็กเกจไม่จำกัดใช้ความเร็วสูงได้ถึงวันละ 10 GB`,
      },
      { q: "eSIM ถูกกว่า Pocket WiFi ในญี่ปุ่นไหม", a: `${wifiAnswer} (sakuramobile.jp ตรวจสอบเมื่อ ${f.sakuraCheckedIso})` },
      { q: "ซื้อ eSIM ที่สนามบินในญี่ปุ่นได้ที่ไหน และราคาเท่าไร", a: `${airportAnswer} ตรวจสอบราคาเมื่อ ${f.sakuraChecked}` },
    ],
    buy: { simbye: "ดู Simbye →", sakura: "ดู Sakura Mobile →", klook: "ดู Klook eSIM →", official: "เว็บไซต์ทางการ" },
    sep: " ",
    comma: ", ",
  };
};

export const getStaticProps = () => ({ props: { updated: pageUpdated("/th/guides/esim/japan-esim-price-tracker") } });

export default function ThJapanEsimPriceTrackerPage({ updated }: { updated: PageUpdated }) {
  return <EsimPriceTrackerIntl locale="th" makeCopy={th} updated={updated} />;
}
