import Link from "next/link";
import EsimUnlimitedIntl, { linkStyle, type EsimUnlimitedCopy, type Figures } from "../../../../components/EsimUnlimitedIntl";
import { pageUpdated, type PageUpdated } from "../../../../lib/page-dates";

/*
 * Thai edition of /guides/esim/japan-esim-unlimited (task jtk-20261215-TR03). Same sections, tables, FAQ
 * and partner buttons as the English page, in the same order; every price is the English page's
 * (data/esim-prices.json) and every fair-use, hotspot and network term is its 5 Dec 2026 read. Nothing
 * added, no first-hand claims. Layout: components/EsimUnlimitedIntl.tsx.
 * Title term: eSIM ญี่ปุ่น ไม่จำกัด as Thailand searches it, with เน็ตไม่อั้น in the body. Speed and data
 * volume are kept apart: ไม่จำกัด here means the data never stops, not that full speed never ends.
 * Klook ad id: spare list empty on 14 Dec 2026, publishes on the ?aid=119070 fallback.
 */

const th = (f: Figures): EsimUnlimitedCopy => ({
  title: "eSIM ญี่ปุ่น ไม่จำกัด 2026: ราคาต่อวันและเกณฑ์ลดความเร็วจริง",
  h1Lead: "eSIM ญี่ปุ่น ไม่จำกัด (2026):",
  h1Sub: "ราคาต่อวันและเกณฑ์ลดความเร็วจริง",
  desc: `eSIM ญี่ปุ่นแบบไม่จำกัดราคาวันละ ${f.perDayRange} (Simbye 7 วัน ${f.simbyeUnl}) แต่ส่วนใหญ่ลดความเร็วหลังใช้ความเร็วสูงครบ 1–3 GB ต่อวัน เทียบเกณฑ์ลดความเร็ว เครือข่าย และกฎการแชร์เน็ต`,
  crumbs: { best: "eSIM ญี่ปุ่น", current: "eSIM ญี่ปุ่น ไม่จำกัด" },
  eyebrow: (u) => `ตรวจสอบราคาเมื่อ ${f.prices} อัปเดต ${u}`,
  heroSubtitle:
    "eSIM ญี่ปุ่นเน็ตไม่อั้นแต่ละเจ้าราคาเท่าไรสำหรับ 7, 15 และ 30 วัน ใช้ความเร็วสูงได้วันละเท่าไรก่อนถูกลดความเร็ว ใช้เครือข่ายไหน และแพ็กเกจไหนแชร์เน็ตให้โน้ตบุ๊กได้",
  badges: ["ตรวจสอบราคาทุกวัน", "เทียบเกณฑ์การใช้งานที่เป็นธรรม", `ตรวจสอบเงื่อนไขเมื่อ ${f.terms}`],
  verdictLead: (
    <>
      <strong>อินเทอร์เน็ตมือถือแบบไม่จำกัด: Simbye Unlimited</strong> 7 วัน {f.simbyeUnl} (วันละ {f.simbyePerDay7} ความเร็วสูงวันละ 2 GB
      จากนั้น 1 Mbps) ถ้าต้องการวันละ 3 GB และแชร์เน็ตได้ไม่จำกัด: Airalo Unlimited 7 วัน {f.airaloUnl}{" "}
      <strong>ความเร็วสูงต่อวันมากที่สุด: Klook eSIM ญี่ปุ่น ถ้าอยู่นานหรือต้องการเบอร์ญี่ปุ่น: Sakura Mobile</strong> ซึ่ง eSIM
      ท่องเที่ยวแบบไม่จำกัดบนเครือข่าย au ไม่มีเกณฑ์รายวันสำหรับการใช้บนมือถือ (7 วัน {f.sakuraVerdict7})
    </>
  ),
  answer: [
    <>
      <strong>eSIM ญี่ปุ่นเน็ตไม่อั้นราคาวันละ {f.perDayRange}</strong> สำหรับแพ็กเกจ 7 และ 15 วัน ตั้งแต่ Simbye 7 วัน {f.simbyeUnl} (วันละ{" "}
      {f.simbyePerDay7}) ถึง Sakura Mobile {f.unlimitedAt("sakura", 7)} (ราคาปกติ ตรวจสอบเมื่อ {f.prices}){" "}
      <strong>ส่วนใหญ่ลดความเร็วหลังใช้ความเร็วสูงครบ 1–3 GB ต่อวัน</strong>: eSIM Go หลัง 1 GB, Simbye หลัง 2 GB และ Airalo หลัง 3 GB
      โดยสองเจ้าหลังลดเหลือ 1 Mbps จนถึงวันถัดไป Klook eSIM ใช้ความเร็วสูงได้ถึงวันละ 10 GB (จากนั้น 128 kbps) ส่วนแพ็กเกจ au (KDDI)
      ของ Sakura Mobile ระบุว่าไม่มีเกณฑ์รายวันสำหรับการใช้บนมือถือ เช่นเดียวกับ Holafly ที่ไม่เปิดเผยเกณฑ์ แต่สงวนสิทธิ์ลดความเร็วตามนโยบายการใช้งานที่เป็นธรรม
      (ตรวจสอบเงื่อนไขเมื่อ {f.terms})
    </>,
    <>
      ถ้าต้องการความเร็วสูงต่อวันมากที่สุด ให้ซื้อ <strong>Klook eSIM Unlimited (วันละ 10 GB, SoftBank 5G)</strong> ถ้าต้องการราคาต่ำสุด
      ให้ซื้อ <strong>Simbye Unlimited 7 วัน {f.simbyeUnl}</strong> (15 วัน {f.unlimitedAt("simbye", 15)}, 30 วัน {f.unlimitedAt("simbye", 30)})
      ทั้งสองแบบแชร์เน็ตได้ <strong>คุณต้องใช้เน็ตไม่อั้นในญี่ปุ่น</strong> ก็ต่อเมื่อใช้มากกว่าประมาณวันละ 1 GB เท่านั้น แผนที่ แชต และโซเชียลมีเดียใช้ประมาณ
      1–3 GB ต่อสัปดาห์ แพ็กเกจ 10 GB ของ Simbye ราคา {f.simbye10} จึงพอสำหรับทริปทั่วไป คู่มือนี้เทียบเฉพาะแพ็กเกจไม่จำกัด ราคา eSIM
      ญี่ปุ่นทุกแบบรวมแพ็กเกจปริมาณคงที่อยู่ในคู่มือ{" "}
      <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>ราคา eSIM ในญี่ปุ่น (ภาษาอังกฤษ)</Link> อันดับรวมอยู่ใน{" "}
      <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>eSIM ญี่ปุ่น</Link> และสำหรับทริป 10 วัน คู่มือ{" "}
      <Link href="/guides/esim/japan-esim-10-days" style={linkStyle}>eSIM ญี่ปุ่น 10 วัน (ภาษาอังกฤษ)</Link> เทียบแพ็กเกจไม่จำกัดที่ถูกที่สุดกับแพ็กเกจ
      10 GB ส่วน <Link href="/guides/esim/simbye-japan-review" style={linkStyle}>โค้ดส่วนลด Simbye</Link> และเงื่อนไขแพ็กเกจอยู่ในรีวิว Simbye
      ญี่ปุ่น (ภาษาอังกฤษ)
    </>,
  ],
  ctaSimbye7: `ดู Simbye Unlimited — 7 วัน ${f.simbyeUnl} →`,
  ctaSimbyePerDay: `ดู Simbye Unlimited — วันละ ${f.simbyePerDay7} →`,
  ctaSimbye: "ดู Simbye Unlimited →",
  ctaKlook: "ดู Klook eSIM →",
  bookingLead: "ไม่อยากให้อินเทอร์เน็ตมือถือหยุด? แพ็กเกจไม่จำกัด:",
  altLinks: {
    or: "หรือ",
    airalo: "ดู Airalo eSIM →",
    best: "เลือก eSIM ญี่ปุ่นตามการใช้งาน",
    note: `ลิงก์พันธมิตร ตรวจสอบราคาเมื่อ ${f.prices}`,
  },
  simbyeOffer: {
    label: "ส่วนลด Simbye:",
    text: "ใส่โค้ด {code} ลด {percent}% ทุกแพ็กเกจ eSIM: {plan} ราคาปกติ {list} ใช้โค้ดแล้วเหลือ {price}",
    cta: "ดู Simbye eSIM →",
  },
  src: {
    last: "ตรวจสอบล่าสุด",
    detail: (what) => `(${what} ราคา ${f.pricesIso})`,
    official: "หน้าทางการ:",
    klook: "หน้า Klook eSIM",
    labels: ["Simbye", "Ubigi Japan Unlimited", "eSIM Go (Breeze)", "นโยบายการใช้งานที่เป็นธรรมของ Airalo", "Holafly Japan", "eSIM ท่องเที่ยวของ Sakura Mobile", `แพ็กเกจ eSIM ของ Japan Wireless (${f.jwRead})`],
    end: "",
  },
  truly: {
    label: "เปรียบเทียบ",
    h2: "มี eSIM ญี่ปุ่นที่ไม่จำกัดจริงๆ ไหม?",
    intro: (
      <>
        แพ็กเกจส่วนใหญ่ไม่ใช่: อินเทอร์เน็ตมือถือไม่หยุด แต่ความเร็วสูงจะหมดหลังใช้วันละ 1 GB (eSIM Go), 2 GB (Simbye), 3 GB (Airalo) หรือ
        10 GB (Klook eSIM) eSIM ไม่จำกัดของ Sakura Mobile บน au (KDDI) และ 5G Unlimited ของ Japan Wireless (KDDI เช่นกัน)
        ระบุว่าไม่มีเกณฑ์ความเร็วรายวันสำหรับการใช้บนมือถือ และ Holafly ไม่เปิดเผยเกณฑ์ ตัวเลขที่ต้องเทียบในตารางด้านล่างจึงเป็นราคาต่อวัน
        ปริมาณความเร็วสูงต่อวัน และความเร็วหลังจากนั้น
      </>
    ),
    headers: ["แพ็กเกจ", "7 วัน", "15 วัน", "ต่อวัน (7 / 15 วัน)", "เครือข่าย", "ความเร็วสูงต่อวัน", "หลังจากนั้น", "แชร์เน็ต", "ซื้อ"],
    pick: (
      <>
        เราแนะนำ: Simbye Unlimited — 7 วัน {f.simbyeUnl} (วันละ {f.simbyePerDay7}) หรือ 15 วัน {f.unlimitedAt("simbye", 15)} (วันละ{" "}
        {f.perDayAt("simbye", 15)}) ความเร็วสูงวันละ 2 GB จากนั้น 1 Mbps แชร์เน็ตได้ ถ้าใช้เกินวันละ 2 GB Klook eSIM ใช้ความเร็วสูงได้ถึง 10 GB
      </>
    ),
    rows: {
      simbye: { name: "Simbye Unlimited — ราคาต่ำสุด", full: "วันละ 2 GB", after: "1 Mbps จนครบ 24 ชม. ถัดไป", hotspot: "ได้ (นับรวมใน 2 GB)", network: f.network("simbye"), buyLabel: "ดู Simbye →" },
      klook: { name: "Klook eSIM Unlimited — ความเร็วสูงต่อวันมากที่สุด", full: "วันละ 10 GB", after: "128 kbps จนถึงวันถัดไป", hotspot: "ได้", network: "SoftBank 5G", buyLabel: "ดู Klook eSIM →", prices: ["ตามวันที่บน Klook", "ตามวันที่บน Klook"] },
      sakura: { name: "Sakura Mobile Unlimited — ไม่มีเกณฑ์รายวัน", full: "ไม่มีเกณฑ์รายวัน (“high speed: unlimited”)", after: "ไม่ได้เปิดเผย", hotspot: "จำกัดไม่เกิน 30 GB ตามระยะเวลาแพ็กเกจ (แพ็กเกจ 1 วัน 2 GB)", network: "au (KDDI) 5G", buyLabel: "ดู Sakura Mobile →" },
      ubigi: { name: "Ubigi Japan Unlimited", full: "ทั้งแพ็กเกจ 30 GB (15 วัน), 60 GB (30 วัน)", after: "2 Mbps ตลอดช่วงที่เหลือ", hotspot: "แชร์ข้อมูลได้", network: "KDDI / NTT Docomo / SoftBank", buyLabel: "เว็บไซต์ Ubigi →", prices: ["—", "ไม่อยู่ในข้อมูลราคาของเรา"] },
      holafly: { name: "Holafly", full: "ไม่เปิดเผยเกณฑ์รายวัน", after: "นโยบายการใช้งานที่เป็นธรรมอาจลดความเร็วได้ไม่เกิน 1 วัน", hotspot: "1 GB ต่อวันที่ซื้อ (แพ็กเกจ 7 วัน 7 GB)", network: f.network("holafly"), buyLabel: "ไม่มีลิงก์ — ดู Airalo แทน →" },
      airalo: { name: "Airalo Unlimited", full: "วันละ 3 GB (นับ 24 ชม. จากเวลาเปิดใช้งาน)", after: "1 Mbps จนรีเซ็ตครบ 24 ชม.", hotspot: "ได้ ไม่จำกัดจำนวนอุปกรณ์ นับรวมใน 3 GB", network: f.network("airalo"), buyLabel: "ดู Airalo →" },
      esimgo: { name: "eSIM Go Unlimited", full: "1 GB ต่อ 24 ชม.", after: "ลดความเร็ว (ไม่ระบุความเร็ว) จนครบ 24 ชม. ถัดไป", hotspot: "ได้ทุกแพ็กเกจ", network: f.esimgoNetwork, buyLabel: "ดู eSIM Go →" },
      japanwireless: {
        name: "Japan Wireless eSIM 5G Unlimited — ไม่มีเกณฑ์รายวัน",
        full: "ไม่มีเกณฑ์รายวัน (“no daily 3GB cutoff”)",
        after: "อาจจัดการความเร็วชั่วคราวเมื่อใช้หนักมาก (การใช้งานที่เป็นธรรม)",
        hotspot: "ความเร็วสูงวันละ 1 GB (7 วัน 7 GB) จากนั้นช้าลง",
        network: "au (KDDI) 5G",
        buyLabel: "ดู Japan Wireless →",
        prices: [f.jw7Usd, f.jw15Usd],
        perDay: f.jwPerDay,
      },
    },
    sources: "เงื่อนไขการใช้งานที่เป็นธรรม การแชร์เน็ต และเครือข่ายบนหน้าของแต่ละเจ้า",
    jwCta: `ไม่มีเกณฑ์รายวัน: Japan Wireless 5G Unlimited — 7 วัน ${f.jw7Usd} →`,
    jwNote: (
      <>
        ราคา Japan Wireless เป็นราคาดอลลาร์สหรัฐที่แสดงบนหน้าแพ็กเกจ ตรวจสอบข้อมูลเมื่อ {f.jwRead} (7 วัน {f.jw7Yen} เมื่อตั้งเว็บไซต์เป็นเงินเยน)
        และไม่อยู่ในข้อมูลราคาที่ตรวจสอบทุกวัน การแชร์เน็ตใช้ความเร็วสูงได้วันละ 1 GB เท่านั้น ถ้าจะแชร์เน็ตให้โน้ตบุ๊ก แพ็กเกจของ Airalo
        เหมาะกว่า ดูเพิ่มเติมใน{" "}
        <Link href="/guides/esim/japan-wireless-esim-review" style={{ color: "var(--accent)" }}>รีวิว Japan Wireless eSIM (ภาษาอังกฤษ)</Link>
      </>
    ),
    perDayNote: (
      <>
        ราคาต่อวันคำนวณจากราคาปกติเป็นดอลลาร์สหรัฐของแต่ละแพ็กเกจหารด้วยจำนวนวัน แถว Sakura Mobile คือแพ็กเกจไม่จำกัดบน au
        ในข้อมูลราคาดอลลาร์สหรัฐ Ubigi ไม่มีแพ็กเกจไม่จำกัด 7 วันสำหรับญี่ปุ่นและไม่อยู่ในข้อมูลราคาที่ตรวจสอบทุกวัน จึงไม่แสดงราคา
        ราคา 7 และ 8 วันของ Ubigi และ Saily ที่ตรวจสอบจากหน้าของแต่ละเจ้าอยู่ในคู่มือ{" "}
        <Link href="/guides/esim/best-esim-japan-reddit" style={{ color: "var(--accent)" }}>eSIM ญี่ปุ่นที่ Reddit แนะนำ (ภาษาอังกฤษ)</Link>
      </>
    ),
    moreNote: (
      <>
        แพ็กเกจไม่จำกัดจากเจ้าอื่นๆ เช่น Maya Mobile, Nomad, Jetpac, aloSIM และ Mobal อยู่ในคู่มือ{" "}
        <Link href="/guides/esim/japan-esim-price-tracker" style={{ color: "var(--accent)" }}>ราคา eSIM ในญี่ปุ่น (ภาษาอังกฤษ)</Link>{" "}
        พร้อมราคาต่อวันของแต่ละเจ้า
      </>
    ),
    linksNote: (
      <>
        ราคาเป็นราคาปกติเป็นดอลลาร์สหรัฐของแต่ละเจ้า ตรวจสอบข้อมูลเมื่อ {f.prices} โดยระบบที่ตรวจสอบราคาใหม่ทุกวัน &ldquo;—&rdquo;
        หมายถึงไม่มีแพ็กเกจระยะเวลานั้นจำหน่าย เว็บไซต์นี้ไม่มีลิงก์ Holafly รายละเอียดทั้งหมดอยู่ใน{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>รีวิว Holafly ญี่ปุ่น (ภาษาอังกฤษ)</Link> ส่วนฝ่ายบริการลูกค้าในญี่ปุ่นและซิมโทรได้ของ
        Sakura Mobile อยู่ใน <Link href="/th/guides/esim/sakura-mobile-review" style={linkStyle}>รีวิว Sakura Mobile</Link>{" "}
        นักเรียนที่ไปเรียนต่อหนึ่งเดือนหรือหนึ่งภาคเรียนแทบไม่ต้องใช้แบบไม่จำกัด ราคาของปริมาณที่ต้องใช้จริงอยู่ใน{" "}
        <Link href="/guides/esim/japan-esim-students" style={linkStyle}>eSIM ญี่ปุ่นสำหรับนักเรียน (ภาษาอังกฤษ)</Link> การเปรียบเทียบรวมแพ็กเกจปริมาณคงที่อยู่ใน{" "}
        <Link href="/th/guides/esim/best-esim-japan" style={linkStyle}>eSIM ญี่ปุ่น</Link> คำแนะนำในฟอรัมที่ว่า &ldquo;ซื้อแบบไม่จำกัดไปเลย&rdquo;
        ใช้ได้จริงไหม ตรวจสอบไว้ใน{" "}
        <Link href="/guides/esim/best-esim-japan-reddit" style={linkStyle}>eSIM ญี่ปุ่นที่ Reddit แนะนำ (ภาษาอังกฤษ)</Link> ถ้าแพ็กเกจปริมาณคงที่ก็พอ{" "}
        <Link href="/guides/esim/cheapest-esim-japan" style={linkStyle}>eSIM ญี่ปุ่นที่ถูกที่สุด (ภาษาอังกฤษ)</Link> เรียงตามราคาต่อ GB
        และแสดงราคาที่ 1 GB, 10 GB และไม่จำกัด ส่วน{" "}
        <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>คู่มือแพ็กเกจ eSIM ญี่ปุ่น (ภาษาอังกฤษ)</Link> คำนวณว่าต้องใช้กี่ GB
        ตามจำนวนวันเดินทาง ราคาต่อวันของแบบไม่จำกัดเทียบกับราคาต่อ GB ของแพ็กเกจปริมาณคงที่ โดยใช้ค่ามัธยฐานของทุกเจ้า อยู่ใน{" "}
        <Link href="/guides/esim/japan-esim-price-tracker" style={linkStyle}>ราคา eSIM ในญี่ปุ่น (ภาษาอังกฤษ)</Link> ถ้าใช้เน็ตร่วมกันหลายคน
        การเช่าเราเตอร์มักถูกกว่า ดู{" "}
        <Link href="/th/guides/esim/best-pocket-wifi-japan" style={linkStyle}>พ็อกเก็ตไวไฟญี่ปุ่นเน็ตไม่อั้น</Link> ซึ่งระบุเกณฑ์อินเทอร์เน็ตรายวันของแต่ละบริษัทให้เช่า
      </>
    ),
    alsoKlookLabel: "มีบน Klook ด้วย:",
    alsoKlook:
      "eSIM ญี่ปุ่นของ Klook เองมีแพ็กเกจไม่จำกัดที่ใช้ความเร็วสูงได้วันละ 10 GB จากนั้น 128 kbps ตามหน้ารายละเอียด ไม่แสดงราคาที่นี่เพราะราคาของ Klook เปลี่ยนตามวันที่",
  },
  price: {
    label: "ราคาและการใช้งานที่เป็นธรรม",
    h2: "eSIM ญี่ปุ่นแบบไม่จำกัดราคาวันละเท่าไร?",
    paras: [
      <>
        วันละ {f.perDayRange} สำหรับแพ็กเกจ 7 และ 15 วัน: eSIM ญี่ปุ่นแบบไม่จำกัดของ Simbye, eSIM Go, Airalo, Holafly และ Sakura Mobile
        ราคา 7 วัน {f.range(7)}, 15 วัน {f.range(15)} และ 30 วัน {f.range(30)} (ตรวจสอบเมื่อ {f.prices}) ส่วน Klook ตั้งราคาตามวันที่
        ราคาต่อวันถูกที่สุดเมื่ออยู่ตั้งแต่ 1 สัปดาห์ขึ้นไปคือ Simbye (7 วัน วันละ {f.simbyePerDay7}, 15 วัน {f.perDayAt("simbye", 15)}, 30 วัน{" "}
        {f.perDayAt("simbye", 30)})
      </>,
      <>
        สิ่งที่ได้จริงจากราคานั้นขึ้นอยู่กับเงื่อนไขการใช้งานที่เป็นธรรม อินเทอร์เน็ตมือถือในแพ็กเกจเหล่านี้ไม่หยุด แต่ความเร็วสูงมักจะหมด: eSIM Go
        ลดความเร็วหลัง 1 GB ต่อ 24 ชม. Simbye หลังวันละ 2 GB และ Airalo หลังวันละ 3 GB โดยสองเจ้าหลังลดเหลือ 1 Mbps และวันของ Airalo
        นับจากเวลาที่เปิดใช้งาน eSIM ไม่ใช่เที่ยงคืน Klook eSIM ใช้ความเร็วสูงได้ถึงวันละ 10 GB ก่อนลดเหลือ 128 kbps และ Ubigi ให้ 30 GB (15 วัน)
        หรือ 60 GB (30 วัน) สำหรับทั้งแพ็กเกจ จากนั้น 2 Mbps
      </>,
      <>
        eSIM ไม่จำกัดของ Sakura Mobile บน au (KDDI) ระบุว่า &ldquo;high speed: unlimited&rdquo; โดยไม่มีเกณฑ์รายวัน และ Holafly
        ไม่เปิดเผยเกณฑ์ แต่หน้าญี่ปุ่นระบุว่านโยบายการใช้งานที่เป็นธรรมอาจจำกัดความเร็วได้ไม่เกิน 1 วันเพื่อจัดการปริมาณการใช้เครือข่าย
        (ราคาตามระยะเวลาอยู่ใน{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>รีวิว Holafly ญี่ปุ่น (ภาษาอังกฤษ)</Link>) ทั้งสองเจ้าจำกัดการแชร์เน็ต
        Airalo ระบุด้วยว่าเครือข่ายในพื้นที่อาจจัดการปริมาณการใช้ในช่วงที่มีผู้ใช้มาก แยกจากกฎ 3 GB ที่ 1 Mbps ยังใช้แผนที่ แชต
        และเว็บไซต์ได้ แต่ดูวิดีโอ HD ไม่ได้
      </>,
    ],
    hotspotH2: "eSIM ญี่ปุ่นแบบไม่จำกัดแชร์เน็ตได้ไหม?",
    hotspot: (
      <>
        ได้ทุกแพ็กเกจในคู่มือนี้ แต่มีเกณฑ์ต่างกัน Airalo ไม่จำกัดการแชร์เน็ตหรือจำนวนอุปกรณ์ แต่นับข้อมูลที่แชร์รวมในวันละ 3 GB ส่วน Klook
        eSIM, Simbye, eSIM Go และ Ubigi แชร์เน็ตได้ Holafly แชร์ได้ 1 GB ต่อวันที่ซื้อ และ Sakura Mobile จำกัดการแชร์เน็ตไม่เกิน 30 GB
        ตามระยะเวลาแพ็กเกจ (แพ็กเกจ 1 วัน 2 GB) ถ้าใช้โน้ตบุ๊กทำงาน คู่มือ{" "}
        <Link href="/guides/esim/japan-esim-business" style={linkStyle}>
          eSIM สำหรับเดินทางไปทำงานที่ญี่ปุ่น (ภาษาอังกฤษ)
        </Link>{" "}
        คำนวณสัปดาห์ทำงานไว้ที่วันละ 3–4 GB และอธิบายเรื่องเบอร์ญี่ปุ่น
      </>
    ),
    vsH2: "eSIM ไม่จำกัดกับวันละ 3 GB ต้องใช้แบบไหน?",
    vs: `ถ้าใช้ไม่ถึงวันละ 2 GB Simbye Unlimited (7 วัน ${f.simbyeUnl} วันละ ${f.simbyePerDay7}) ก็ใช้ความเร็วสูงได้ทั้งวันอยู่แล้ว ถ้าใช้ 2–3 GB แพ็กเกจวันละ 3 GB เหมาะกว่า Airalo Unlimited เป็นหนึ่งในนั้น (ความเร็วสูงวันละ 3 GB, 7 วัน ${f.airaloUnl} วันละ ${f.airaloPerDay7}) และ eSIM วันละ 3 GB บน Docomo ของ Sakura Mobile ราคา 7 วัน ${f.sakura3Gb7} ถ้าใช้เกินวันละ 3 GB มีเพียง Klook eSIM (วันละ 10 GB) หรือแพ็กเกจ au ของ Sakura Mobile ที่ไม่มีเกณฑ์รายวันเท่านั้นที่ยังใช้ความเร็วสูงได้ (ตรวจสอบราคาเมื่อ ${f.prices})`,
    networkH2: "eSIM ญี่ปุ่นแบบไม่จำกัดใช้เครือข่ายไหน?",
    network: `ใช้เครือข่ายของผู้ให้บริการในญี่ปุ่นหนึ่งเครือข่ายขึ้นไป ไม่มีเครือข่ายของตัวเอง eSIM ไม่จำกัดของ Klook ใช้ SoftBank 5G, Ubigi ระบุ KDDI, NTT Docomo และ SoftBank, Simbye ระบุ ${f.network("simbye")}, eSIM Go ระบุ ${f.esimgoNetwork}, Holafly ระบุ ${f.network("holafly")}, Airalo ระบุ ${f.network("airalo")} และแพ็กเกจไม่จำกัดของ Sakura Mobile ใช้ au (KDDI) 5G ส่วนแพ็กเกจวันละ 3 GB ใช้ Docomo ทุกแพ็กเกจใช้ได้เฉพาะอินเทอร์เน็ตมือถือ ไม่มีเบอร์โทรญี่ปุ่น ยกเว้น eSIM Voice + Data ที่ขายแยกของ Sakura Mobile`,
    lastChecked: `ตรวจสอบล่าสุด: ${f.termsIso} จากหน้าทางการของแต่ละเจ้าที่ระบุไว้ใต้ตารางราคา`,
  },
  need: {
    label: "ความจริง",
    h2: "ต้องใช้เน็ตไม่อั้นในญี่ปุ่นไหม?",
    intro: (
      <>
        ต้องใช้เฉพาะเมื่อใช้มากกว่าประมาณวันละ 1 GB ถ้าน้อยกว่านั้น แพ็กเกจปริมาณคงที่ถูกกว่าและไม่ถูกลดความเร็ว คู่มือ{" "}
        <Link href="/guides/esim/japan-esim-data-plans" style={linkStyle}>แพ็กเกจ eSIM ญี่ปุ่น (ภาษาอังกฤษ)</Link> คำนวณปริมาณตามจำนวนวันเดินทาง
        ส่วนคู่มือนี้พูดถึงเฉพาะแพ็กเกจไม่จำกัด
      </>
    ),
    headers: ["การใช้ต่อวัน", "นักท่องเที่ยวทั่วไป", "ต้องใช้แบบไม่จำกัด?", "ควรซื้อ"],
    bottom: "สรุป: แบบไม่จำกัดคุ้มเมื่อใช้เกินประมาณวันละ 1 GB ทริปเที่ยวชมส่วนใหญ่ใช้น้อยกว่านั้น",
    rows: [
      { dailyUse: "ต่ำกว่า 0.5 GB", who: "แผนที่ รถไฟ แชต ถ่ายรูปไม่กี่รูป", verdict: "ไม่จำเป็น", buy: "แพ็กเกจปริมาณคงที่ 5–10 GB" },
      { dailyUse: "0.5–1 GB", who: "บวกโซเชียลมีเดียและอัปโหลดรูปทุกวัน", verdict: "มักไม่จำเป็น", buy: "แพ็กเกจปริมาณคงที่ 10–20 GB" },
      { dailyUse: "1–2 GB", who: "ดูวิดีโอ HD วันละ 1 ชม. หรือวิดีโอคอลนานๆ", verdict: "จำเป็น", buy: "Simbye Unlimited (ความเร็วสูงวันละ 2 GB)" },
      { dailyUse: "2–3 GB", who: "แชร์เน็ตให้โน้ตบุ๊ก ทำงานทางไกล", verdict: "จำเป็น", buy: "Airalo Unlimited (วันละ 3 GB แชร์เน็ตไม่จำกัด)" },
      { dailyUse: "เกิน 3 GB", who: "สตรีมวิดีโอบนมือถือหลายชั่วโมง", verdict: "จำเป็น", buy: "Klook eSIM (ความเร็วสูงวันละ 10 GB) หรือ Sakura Mobile (ไม่มีเกณฑ์รายวันสำหรับการใช้บนมือถือ)" },
    ],
    sources: "เกณฑ์ความเร็วสูงรายวันและกฎการแชร์เน็ต การใช้ต่อวันประมาณจากตารางกิจกรรมด้านล่าง",
    activityIntro: "ปริมาณที่กิจกรรมทั่วไปใช้ต่อวันและต่อสัปดาห์ (โดยประมาณ):",
    activityHeaders: ["กิจกรรม", "ต่อวัน", "ต่อสัปดาห์"],
    activities: ["นำทางด้วย Google Maps", "แชต (WhatsApp / LINE)", "เล่นโซเชียลมีเดีย", "Instagram / อัปโหลดรูป", "วิดีโอคอล (วันละ 30 นาที)", "สตรีมวิดีโอ (วันละ 1 ชม.)"],
    after: (
      <>
        นักท่องเที่ยวทั่วไป (แผนที่ + แชต + โซเชียลมีเดีย) ใช้ <strong>1–3 GB ต่อสัปดาห์</strong> แพ็กเกจ 10 GB ของ Simbye ราคา {f.simbye10}{" "}
        พอสำหรับคนส่วนใหญ่ แบบไม่จำกัดคุ้มเฉพาะเมื่อสตรีมวิดีโอทุกวัน วิดีโอคอลหลายชั่วโมง หรือทำงานโดยแชร์เน็ตให้โน้ตบุ๊ก
      </>
    ),
  },
  picks: {
    label: "แนะนำ",
    h2: "จัดอันดับ eSIM ญี่ปุ่นแบบไม่จำกัด",
    bestFor: "เหมาะกับ:",
    pros: "ข้อดี",
    cons: "ข้อเสีย",
    items: {
      simbye: {
        name: "Simbye Unlimited",
        badge: "ราคาไม่จำกัดต่ำสุดที่ยืนยันแล้ว",
        summary: `ราคาปกติแบบไม่จำกัดต่ำสุดเมื่ออยู่ตั้งแต่ 7 วันขึ้นไป: 1 สัปดาห์ ${f.simbyeUnl} ถึง 30 วัน ${f.simbyeUnl30} (ตรวจสอบเมื่อ ${f.prices}) ความเร็วสูงวันละ 2 GB จากนั้น 1 Mbps ใช้เครือข่าย ${f.network("simbye")} แชร์เน็ตได้ เป็นตัวเลือกแรกของเรา ยกเว้นคุณใช้เกินวันละ 2 GB เป็นประจำ`,
        bestFor: "คนส่วนใหญ่ที่หา eSIM ไม่จำกัด: อินเทอร์เน็ตไม่หยุด และไม่ค่อยใช้เกินวันละ 2 GB",
        pros: ["ราคาปกติแบบไม่จำกัดต่ำสุดเมื่อ 7 วันขึ้นไป", "แชร์เน็ตได้", "แพ็กเกจ 7, 15 และ 30 วัน"],
        cons: ["ความเร็วสูงวันละ 2 GB จากนั้น 1 Mbps", "แพ็กเกจไม่จำกัดเติมไม่ได้", "ใช้ได้เฉพาะอินเทอร์เน็ต — ไม่มีเบอร์ญี่ปุ่น โทรไม่ได้"],
        cta: "ดู Simbye Unlimited →",
      },
      klook: {
        name: "Klook eSIM Unlimited",
        badge: "ความเร็วสูงต่อวันมากที่สุด",
        summary: `eSIM ญี่ปุ่นของ Klook เองขายแพ็กเกจไม่จำกัด 1–30 วัน ความเร็วสูงวันละ 10 GB จากนั้น 128 kbps จนถึงวันถัดไป บน SoftBank 5G (หน้า Klook ตรวจสอบข้อมูลเมื่อ ${f.terms}) เป็นปริมาณความเร็วสูงต่อวันมากที่สุดในแพ็กเกจที่เปิดเผยเกณฑ์ และแชร์เน็ตได้ Klook ตั้งราคาตามวันที่และระยะเวลาแพ็กเกจ จึงไม่แสดงราคาที่นี่`,
        bestFor: "ใช้หนักทุกวัน ทั้งวิดีโอ อัปโหลด แชร์เน็ต และจองตั๋วหรือการเดินทางบน Klook อยู่แล้ว",
        pros: ["ความเร็วสูงวันละ 10 GB", "แชร์เน็ตได้", "แพ็กเกจ 1–30 วัน ชำระเงินครั้งเดียวบน Klook"],
        cons: ["128 kbps หลังครบวันละ 10 GB", "ราคาเปลี่ยนตามวันที่", "ใช้ได้เฉพาะอินเทอร์เน็ต — ไม่มีเบอร์ญี่ปุ่น"],
        cta: "ดู Klook eSIM →",
      },
      airalo: {
        name: "Airalo Unlimited",
        badge: "แชร์เน็ตไม่จำกัด",
        summary: `เริ่ม 7 วัน ${f.airaloUnl} (ตรวจสอบเมื่อ ${f.prices}) ความเร็วสูงวันละ 3 GB จากนั้น 1 Mbps จนรีเซ็ตครบ 24 ชม. และ Airalo ระบุว่าไม่จำกัดการแชร์เน็ตหรือจำนวนอุปกรณ์ แพงกว่า Simbye และ eSIM Go แต่มีแอปและแชตสด`,
        bestFor: "แชร์เน็ตให้โน้ตบุ๊กในทริปไม่เกิน 30 วัน และอยากมีฝ่ายบริการลูกค้าพร้อมช่วย",
        pros: ["ความเร็วสูงวันละ 3 GB", "ไม่ระบุเกณฑ์การแชร์เน็ต", "แอปพร้อมแชตสด 24 ชม."],
        cons: ["แพงกว่า Simbye และ eSIM Go ที่ 1 สัปดาห์", "1 Mbps หลังวันละ 3 GB", "ใช้ได้เฉพาะอินเทอร์เน็ต — โทรและส่ง SMS ไม่ได้"],
        cta: "ดู Airalo Unlimited →",
      },
      esimgo: {
        name: "eSIM Go Unlimited",
        badge: "ไม่จำกัดตั้งแต่ 1 วัน",
        summary: `เริ่ม 7 วัน ${f.esimgoUnl} (ตรวจสอบเมื่อ ${f.prices}) หน้าญี่ปุ่น (ตรวจสอบข้อมูลเมื่อ ${f.terms}) ระบุว่าแพ็กเกจไม่จำกัดใช้ความเร็วสูงได้ 1 GB ต่อ 24 ชม. จากนั้นลดความเร็วจนครบ 24 ชม. ถัดไป บน KDDI และ NTT Docomo แชร์เน็ตได้ทุกแพ็กเกจ และมีแพ็กเกจไม่จำกัดตั้งแต่ 1 วัน ซึ่ง Simbye ไม่มี`,
        bestFor: "ทริปสั้น 1–5 วันที่ไม่อยากให้อินเทอร์เน็ตหยุด และใช้ไม่ถึงวันละ 1 GB",
        pros: ["ไม่จำกัดตั้งแต่ 1 วัน", "แชร์เน็ตได้ทุกแพ็กเกจ", "ราคาไม่จำกัด 7 วันต่ำเป็นอันดับสองในคู่มือนี้"],
        cons: ["ความเร็วสูงวันละ 1 GB เท่านั้น", "แพ็กเกจไม่จำกัดที่ยาวที่สุดคือ 15 วัน", "ใช้ได้เฉพาะอินเทอร์เน็ต — ไม่มีเบอร์ญี่ปุ่น โทรไม่ได้"],
        cta: "ดู eSIM Go Unlimited →",
      },
      holafly: {
        name: "Holafly",
        badge: "ไม่มีเกณฑ์รายวัน",
        summary: `eSIM ไม่จำกัดสำหรับญี่ปุ่นที่รู้จักมากที่สุด ไม่เปิดเผยเกณฑ์รายวันสำหรับการใช้บนมือถือ (นโยบายการใช้งานที่เป็นธรรมอาจลดความเร็วได้ไม่เกิน 1 วัน) แต่การแชร์เน็ตจำกัดวันละ 1 GB ใช้ ${f.network("holafly")} ราคาตั้งแต่ ${f.holaflyFrom} สำหรับทริปสั้นถึง ${f.holafly30} สำหรับ 1 เดือน (ตรวจสอบเมื่อ ${f.prices}) อยู่อันดับนี้เพราะแพงกว่า Simbye และ eSIM Go และเว็บไซต์นี้ไม่มีลิงก์`,
        bestFor: "ใช้หนักบนมือถืออย่างเดียว ไม่แชร์เน็ตให้โน้ตบุ๊ก",
        pros: ["ไม่มีเกณฑ์รายวันสำหรับการใช้บนมือถือ", "แพ็กเกจ 1–30 วัน", "ซื้อก่อนเดินทาง ได้รับ QR ทันที"],
        cons: ["แชร์เน็ตได้ 1 GB ต่อวันที่ซื้อ", "แพงกว่า Simbye และ eSIM Go", "ใช้ได้เฉพาะอินเทอร์เน็ต — โทรไม่ได้"],
        cta: "ดู Airalo Unlimited →",
        note: "ซื้อ Holafly ผ่านลิงก์ของเราไม่ได้ จึงแนะนำ Airalo เป็นทางเลือกแทน",
      },
      sakura: {
        name: "Sakura Mobile",
        badge: "ฝ่ายบริการลูกค้าในญี่ปุ่น",
        summary: `eSIM ท่องเที่ยวแบบไม่จำกัดของ Sakura Mobile ใช้ au/KDDI ไม่มีเกณฑ์รายวันสำหรับการใช้บนมือถือ และจำกัดการแชร์เน็ตไม่เกิน 30 GB ตามระยะเวลาแพ็กเกจ ราคา ${f.sakuraUnl} ถึง ${f.sakuraUnl30} (หน้าของตัวเองระบุ 7 วัน ¥5,775 และ 30 วัน ¥14,575 รวมภาษี) และมีแพ็กเกจวันละ 3 GB บน Docomo สำหรับคนอยู่นาน เป็นตัวเลือกจากบริษัทในญี่ปุ่น มีฝ่ายบริการลูกค้าทางโทรศัพท์ภาษาอังกฤษ และมีซิมการ์ดแบบมีตัวเลือกโทรได้ สำหรับคนที่ต้องโทรในประเทศ`,
        bestFor: "คนที่อยู่นาน และคนที่ต้องการฝ่ายบริการลูกค้าภาษาอังกฤษในญี่ปุ่นหรือซิมโทรได้",
        pros: ["ฝ่ายบริการลูกค้าภาษาอังกฤษในญี่ปุ่น", "แพ็กเกจ eSIM ไม่จำกัด (au/KDDI) หรือวันละ 3 GB (Docomo)", "มีซิมแบบโทรได้", "แพ็กเกจ 3 วันถึง 30 วันขึ้นไป"],
        cons: ["แพ็กเกจไม่จำกัดที่แพงที่สุดในคู่มือนี้", "ปริมาณแชร์เน็ตขึ้นอยู่กับระยะเวลาแพ็กเกจ", "ตั้งค่าครั้งแรกนานกว่าเล็กน้อย"],
        cta: "ดู Sakura Mobile Unlimited →",
      },
    },
  },
  compare: {
    label: "เทียบกัน",
    h2: "แบบไม่จำกัดเทียบแพ็กเกจปริมาณคงที่ขนาดใหญ่: เปรียบเทียบทั้งหมด",
    headers: ["หัวข้อ", "Holafly", "Simbye Unlimited", "Sakura Mobile", "Airalo 10 GB"],
    rows: [
      { feature: "ปริมาณอินเทอร์เน็ต", holafly: "ไม่จำกัด", simbye: "ไม่จำกัด", sakura: "ไม่จำกัด หรือวันละ 3 GB", airalo: "10 GB (ปริมาณคงที่)" },
      { feature: "การลดความเร็ว", holafly: "นโยบายการใช้งานที่เป็นธรรม ไม่เกิน 1 วัน แชร์เน็ตวันละ 1 GB", simbye: "ความเร็วสูงวันละ 2 GB จากนั้น 1 Mbps", sakura: "ไม่ระบุเกณฑ์ความเร็วรายวัน แชร์เน็ตตามแพ็กเกจ", airalo: "หยุดเมื่อใช้ครบปริมาณ" },
      { feature: "เครือข่าย", holafly: f.network("holafly"), simbye: f.network("simbye"), sakura: f.network("sakura"), airalo: f.network("airalo") },
      { feature: "โทรออก", holafly: "✗", simbye: "✗", sakura: "เฉพาะแพ็กเกจซิมการ์ด", airalo: "✗" },
      { feature: "ระยะเวลาขั้นต่ำ", holafly: "1 วัน", simbye: "7 วัน", sakura: "3 วัน", airalo: "3 วัน" },
      { feature: "ราคาเริ่มต้น", holafly: f.holaflyFrom, simbye: f.simbyeUnl, sakura: f.sakuraUnl, airalo: f.airaloFrom },
      { feature: "บริการภาษาอังกฤษ", holafly: "แชต 24 ชม.", simbye: "แชตและอีเมล", sakura: "อีเมล (ญี่ปุ่น)", airalo: "แชต / แอป" },
    ],
    sources: "เงื่อนไขการลดความเร็ว เครือข่าย และระยะเวลาขั้นต่ำบนหน้าของแต่ละเจ้า",
  },
  cost: {
    label: "คำนวณค่าใช้จ่าย",
    h2: "ทริปของฉันซื้อแบบไม่จำกัดหรือแพ็กเกจปริมาณมากถูกกว่า?",
    intro:
      "ถ้าไป 1 สัปดาห์ แพ็กเกจไม่จำกัดที่ถูกที่สุดราคาใกล้กับแพ็กเกจปริมาณคงที่ 20 GB ถ้าไป 15 หรือ 30 วัน แพ็กเกจปริมาณคงที่ 10–20 GB ถูกกว่าแบบไม่จำกัดมาก ตราบใดที่ใช้ไม่ถึงประมาณวันละ 1 GB",
    headers: ["ระยะเวลาเดินทาง", "ไม่จำกัดที่ถูกที่สุด", "ต่อวัน", "10 GB ขึ้นไปที่ถูกที่สุดตลอดทริป", "20 GB ขึ้นไปที่ถูกที่สุดตลอดทริป"],
    bottom: "สรุป: ถ้าใช้ไม่ถึงประมาณวันละ 1 GB แพ็กเกจปริมาณคงที่ถูกกว่าทุกระยะเวลา ถ้าใช้มากกว่านั้น แบบไม่จำกัดคุ้มกว่า",
    sources: "ราคาปกติของ Simbye, eSIM Go, Airalo, Holafly และ Sakura Mobile ตรวจสอบใหม่ทุกวัน",
    simbyeCta: "ดู Simbye — ไม่จำกัดหรือ 10 GB →",
    ruleIntro: "ใช้หลักนี้ช่วยตัดสินใจระหว่างแบบไม่จำกัดกับแพ็กเกจปริมาณคงที่:",
    ruleHeaders: ["ปริมาณที่คาดว่าจะใช้", "ตัวเลือกที่ดีกว่า", "เหตุผล"],
    rules: [
      { usage: "ไม่เกิน 5 GB", rec: "Simbye, eSIM Go หรือ Airalo", reason: "ถูกกว่าแพ็กเกจไม่จำกัดทุกแบบมาก" },
      { usage: "5–10 GB", rec: `Simbye 10 GB (${f.usdAtLeast("simbye", 10)}), eSIM Go 10 GB (${f.usdAtLeast("esimgo", 10)}) หรือ Airalo 10 GB (${f.usdAtLeast("airalo", 10)})`, reason: "คุ้มค่าที่สุดต่อปริมาณสำหรับนักท่องเที่ยวทั่วไป" },
      { usage: "10–15 GB", rec: `Simbye 20 GB (${f.usdAtLeast("simbye", 20)}) หรือ Simbye Unlimited (7 วัน ${f.simbyeUnl})`, reason: "ถ้านานกว่า 1 สัปดาห์ แพ็กเกจปริมาณคงที่ขนาดใหญ่กว่ามักถูกกว่า" },
      { usage: "15 GB ขึ้นไป", rec: "แพ็กเกจไม่จำกัดที่เลือกตามเกณฑ์รายวัน", reason: "ความเร็วสูงวันละ 2–3 GB ก็พอ ถ้าเกินนั้น เลือก Klook eSIM (วันละ 10 GB) หรือ Sakura Mobile ที่ไม่เปิดเผยเกณฑ์รายวันสำหรับการใช้บนมือถือ" },
    ],
    ruleSources: "เกณฑ์รายวัน ราคาแพ็กเกจจากข้อมูลราคาที่ตรวจสอบทุกวัน",
    after: `10 GB คือเส้นแบ่ง ถ้าใช้น้อยกว่านั้น แพ็กเกจปริมาณคงที่ถูกกว่ามาก ถ้าใช้มากกว่านั้น ให้เทียบแพ็กเกจปริมาณคงที่ที่ใหญ่ขึ้นกับ Simbye Unlimited ${f.simbyeUnl} ก่อนจ่ายมากขึ้น`,
  },
  holafly: {
    label: "คำตอบตรงๆ",
    h2: "Holafly ไม่จำกัดจริงไหมในญี่ปุ่น?",
    paras: [
      <>
        สำหรับการใช้บนมือถือ ส่วนใหญ่ใช่: ไม่เปิดเผยเกณฑ์รายวัน แต่หน้าญี่ปุ่นระบุว่านโยบายการใช้งานที่เป็นธรรมอาจจำกัดความเร็วได้ไม่เกิน 1 วัน
        สำหรับการแชร์เน็ต ไม่ใช่: การแชร์เน็ตจำกัดที่ 1 GB ต่อวันที่ซื้อ (แพ็กเกจ 7 วัน 7 GB ตามหน้าญี่ปุ่นของ Holafly วันที่ 22 พฤศจิกายน 2026)
        จึงไม่เหมาะกับการใช้กับโน้ตบุ๊ก (ตรวจสอบเมื่อ {f.terms})
      </>,
      <>
        ข้อควรรู้เรื่องเครือข่าย: Holafly ระบุ {f.network("holafly")} ในญี่ปุ่น ไม่ใช่ Docomo ทั้งสองเครือข่ายใช้งานได้ดีในเมือง แหล่งท่องเที่ยว
        และเส้นทางรถไฟหลัก ส่วน Docomo ครอบคลุมพื้นที่ชนบทกว้างกว่า สำหรับแหล่งท่องเที่ยวยอดนิยม (โตเกียว เกียวโต โอซาก้า ฮิโรชิมะ
        และเมืองในฮอกไกโด) แทบไม่ต่างกันในทางปฏิบัติ
      </>,
      <>
        <strong>ความเร็วขึ้นอยู่กับเครือข่ายที่ใช้ ไม่ใช่แบรนด์</strong> แพ็กเกจไม่จำกัดของ Sakura Mobile ใช้ au (KDDI) 5G ส่วน Simbye และ eSIM Go
        เชื่อมต่อกับผู้ให้บริการที่สัญญาณแรงที่สุดในขณะนั้น
      </>,
      <>
        Holafly เหมาะกับคุณถ้าคาดการณ์ปริมาณการใช้มือถือไม่ได้และจะไม่แชร์เน็ต เว็บไซต์นี้ไม่มีลิงก์ Holafly จึงแนะนำ Airalo Unlimited
        เป็นทางเลือกแทน สำหรับการเที่ยวทั่วไปไม่จำเป็นต้องใช้ ราคาต่อวัน เครือข่าย และการเปรียบเทียบกับ Klook eSIM / Simbye อยู่ใน{" "}
        <Link href="/guides/esim/holafly-japan-review" style={linkStyle}>รีวิว Holafly ญี่ปุ่น (ภาษาอังกฤษ)</Link>
      </>,
    ],
  },
  who: {
    label: "ใครควรใช้",
    h2: "ใครควรซื้อ eSIM ญี่ปุ่นแบบไม่จำกัด",
    items: [
      { title: "คนที่สตรีมวิดีโอทุกวัน", desc: "ดู Netflix, YouTube หรือทีวีท้องถิ่นวันละ 1 ชั่วโมงขึ้นไป วิดีโอใช้ชั่วโมงละ 1.2 GB หนึ่งเดือนจึงต้องใช้ 36 GB ซึ่งเกินแพ็กเกจปริมาณคงที่ทุกแบบ" },
      { title: "คนทำงานทางไกลที่ประชุมวิดีโอ", desc: "ประชุม Zoom หรือ Teams วันละหลายชั่วโมง วิดีโอคอลวันละ 2 ชั่วโมงใช้ประมาณ 900 MB หรือ 27 GB ต่อเดือน" },
      { title: "ครีเอเตอร์ที่อัปโหลดทุกวัน", desc: "อัปโหลดรูป Reels หรือวิดีโอทุกวัน ความเร็วอัปโหลดสำคัญพอๆ กับดาวน์โหลด และ LTE ของทั้ง Docomo และ SoftBank อัปโหลดได้ดี" },
    ],
  },
  extra: (
    <>
      ทริปส่วนใหญ่ไม่จำเป็นต้องใช้แบบไม่จำกัดเลย สองสัปดาห์มักพอที่ 10 GB และคู่มือ{" "}
      <Link href="/guides/esim/japan-esim-2-weeks" style={linkStyle}>eSIM ญี่ปุ่น 2 สัปดาห์ (ภาษาอังกฤษ)</Link> คำนวณว่า 14 วันใช้กี่ GB
      ถ้าเดินทางเป็นครอบครัว มือถือเครื่องเดียวแชร์เน็ตให้อุปกรณ์ของเด็กๆ ได้ ดูการเทียบระหว่างแชร์อินเทอร์เน็ตกับ eSIM คนละตัวใน{" "}
      <Link href="/guides/esim/japan-esim-family-group" style={linkStyle}>eSIM ญี่ปุ่นสำหรับครอบครัว (ภาษาอังกฤษ)</Link>
    </>
  ),
  students: (
    <>
      ถ้าไปเรียนต่อ ไม่ใช่ไปเที่ยว คู่มือ{" "}
      <Link href="/guides/esim/japan-esim-students" style={{ color: "var(--red)", fontWeight: 600 }}>eSIM ญี่ปุ่นสำหรับนักเรียน (1–3 เดือน, ภาษาอังกฤษ)</Link>{" "}
      เทียบแพ็กเกจรายเดือนกับแพ็กเกจไม่จำกัด
    </>
  ),
  faq: {
    items: [
      {
        q: "มี eSIM ญี่ปุ่นที่ไม่จำกัดจริงๆ ไหม?",
        a: `แพ็กเกจส่วนใหญ่ไม่ใช่: อินเทอร์เน็ตมือถือไม่หยุด แต่ความเร็วสูงหมด eSIM Go ลดความเร็วหลัง 1 GB ต่อ 24 ชม. Simbye หลังวันละ 2 GB (จากนั้น 1 Mbps) Airalo หลังวันละ 3 GB (1 Mbps) Klook eSIM หลังวันละ 10 GB (128 kbps) และ Ubigi หลัง 30 GB สำหรับ 15 วัน หรือ 60 GB สำหรับ 30 วัน (2 Mbps) สำหรับการใช้บนมือถือ eSIM ไม่จำกัดบน au (KDDI) ของ Sakura Mobile เป็นแพ็กเกจที่ระบุว่า "high speed: unlimited" โดยไม่มีเกณฑ์รายวัน ส่วน Holafly ไม่เปิดเผยเกณฑ์แต่ระบุว่านโยบายการใช้งานที่เป็นธรรมอาจลดความเร็วได้ไม่เกิน 1 วัน และทั้งสองเจ้าจำกัดการแชร์เน็ต ตรวจสอบข้อมูลจากหน้าทางการของแต่ละเจ้าเมื่อ ${f.terms}`,
      },
      {
        q: "eSIM ญี่ปุ่นแบบไม่จำกัดราคาวันละเท่าไร?",
        a: `วันละ ${f.perDayRange} สำหรับแพ็กเกจ 7 และ 15 วัน: ${f.range(7)} สำหรับ 7 วัน และ ${f.range(15)} สำหรับ 15 วัน จาก Simbye, eSIM Go, Airalo, Holafly และ Sakura Mobile (ราคาปกติ ตรวจสอบเมื่อ ${f.prices}) แพ็กเกจ 7 วันที่ถูกที่สุดคือ ${f.cheapest7 ? `${f.cheapest7.name} ${f.cheapest7.price} (วันละ ${f.simbyePerDay7})` : "—"} และ Simbye ลดเหลือวันละ ${f.perDayAt("simbye", 15)} สำหรับ 15 วัน ส่วน Klook ตั้งราคา eSIM ไม่จำกัดตามวันที่ ถ้าใช้ไม่ถึงประมาณวันละ 1 GB แพ็กเกจปริมาณคงที่ 10 GB เช่นของ Simbye ราคา ${f.simbye10} ถูกกว่า`,
      },
      {
        q: "eSIM ไม่จำกัดกับวันละ 3 GB ต้องใช้แบบไหน?",
        a: `ถ้าใช้ไม่ถึงวันละ 2 GB Simbye Unlimited (7 วัน ${f.simbyeUnl} วันละ ${f.simbyePerDay7}) ก็ใช้ความเร็วสูงได้ทั้งวันอยู่แล้ว ถ้าใช้ 2–3 GB แพ็กเกจวันละ 3 GB เหมาะกว่า Airalo Unlimited เป็นหนึ่งในนั้น (ความเร็วสูงวันละ 3 GB, 7 วัน ${f.airaloUnl} วันละ ${f.airaloPerDay7}) และ eSIM วันละ 3 GB บน Docomo ของ Sakura Mobile ราคา 7 วัน ${f.sakura3Gb7} ถ้าใช้เกินวันละ 3 GB มีเพียง Klook eSIM (วันละ 10 GB) หรือแพ็กเกจ au ของ Sakura Mobile ที่ไม่มีเกณฑ์รายวันเท่านั้นที่ยังใช้ความเร็วสูงได้ (ตรวจสอบราคาเมื่อ ${f.prices})`,
      },
      {
        q: "eSIM ญี่ปุ่นแบบไม่จำกัดใช้เครือข่ายไหน?",
        a: "ใช้เครือข่ายของผู้ให้บริการในญี่ปุ่น ต่างกันตามเจ้า eSIM ไม่จำกัดของ Klook ใช้ SoftBank 5G, Sakura Mobile ใช้ au (KDDI) 5G, Holafly ใช้ KDDI และ SoftBank, Airalo ใช้ SoftBank, eSIM Go ใช้ KDDI และ NTT Docomo ส่วน Simbye และ Ubigi ระบุ KDDI, NTT Docomo และ SoftBank (Simbye เพิ่ม Rakuten Mobile) ทุกเจ้าใช้ได้ในโตเกียว เกียวโต โอซาก้า และเส้นทางรถไฟหลัก ส่วนพื้นที่ชนบท Docomo ครอบคลุมกว้างที่สุด",
      },
      {
        q: "eSIM ญี่ปุ่นแบบไม่จำกัดแชร์เน็ตได้ไหม?",
        a: `ได้ ทุกแพ็กเกจที่เปรียบเทียบในคู่มือนี้ แต่มีเกณฑ์ต่างกัน Airalo ระบุว่าไม่จำกัดการแชร์เน็ตหรือจำนวนอุปกรณ์ แต่ข้อมูลที่แชร์นับรวมในความเร็วสูงวันละ 3 GB ส่วน Klook eSIM, Simbye, eSIM Go และ Ubigi แชร์เน็ตได้ Holafly แชร์ได้ 1 GB ต่อวันที่ซื้อ และ Sakura Mobile จำกัดการแชร์เน็ตไม่เกิน 30 GB ตามระยะเวลาแพ็กเกจ สำหรับโน้ตบุ๊ก Klook eSIM (วันละ 10 GB) หรือ Airalo เป็นตัวเลือกที่ปลอดภัยกว่า (ตรวจสอบเมื่อ ${f.terms})`,
      },
    ],
  },
  related: [
    { href: "/th/guides/esim/best-esim-japan", title: "eSIM ญี่ปุ่น 2026: เทียบแพ็กเกจ และ eSIM ญี่ปุ่นของ Klook" },
    { href: "/guides/esim/holafly-japan-review", title: "รีวิว Holafly eSIM ญี่ปุ่น 2026: ราคาต่อวันและเครือข่าย (ภาษาอังกฤษ)" },
    { href: "/guides/esim/cheapest-esim-japan", title: "eSIM ญี่ปุ่นที่ถูกที่สุด 2026: ตัวเลือกประหยัด (ภาษาอังกฤษ)" },
    { href: "/th/guides/esim/sakura-mobile-review", title: "รีวิว Sakura Mobile 2026: ราคา eSIM และซิมการ์ดญี่ปุ่น เชื่อถือได้ไหม" },
  ],
  banner: {
    title: "เปรียบเทียบ eSIM ญี่ปุ่นทุกตัวเลือก",
    desc: "ดูการเปรียบเทียบราคา ความเร็ว และฟีเจอร์ของ Simbye, Holafly, Airalo, eSIM Go และ Sakura Mobile ในคู่มือเปรียบเทียบฉบับเต็ม",
    cta: "ดูการเปรียบเทียบ eSIM ทั้งหมด →",
  },
  productDesc: "eSIM ญี่ปุ่นแบบไม่จำกัด: ความเร็วสูงวันละ 2 GB จากนั้น 1 Mbps แพ็กเกจ 7, 15 และ 30 วัน",
});

export const getStaticProps = () => ({ props: { updated: pageUpdated("/th/guides/esim/japan-esim-unlimited") } });

export default function ThJapanEsimUnlimitedPage({ updated }: { updated: PageUpdated }) {
  return <EsimUnlimitedIntl locale="th" makeCopy={th} updated={updated} />;
}
