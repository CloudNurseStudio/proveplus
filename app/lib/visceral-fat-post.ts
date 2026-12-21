import type { BlogPost } from './blog-data';

const contentTh = `
  <section class="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-amber-50 p-5 sm:p-7 [&>h2]:mt-0 [&>p:last-child]:mb-0">
    <h2>บทนำ</h2>

    <p>เคยสงสัยไหมว่า ทำไมบางคนแขนขาเล็ก หน้าก็ไม่อ้วน แต่พุงยื่นแข็ง หรือบางคนน้ำหนักลดแล้ว แต่พุงยังอยู่ที่เดิม</p>

    <p>ไขมันในร่างกายมีหลายแบบ รูปร่างเพียงอย่างเดียวบอกไม่ได้ว่ามีไขมันชนิดใดมาก บทความนี้อธิบายไขมันสองแบบ วิธีคัดกรองเบื้องต้นด้วยสายวัด และวิธีดูแลสุขภาพที่ทำได้จริง</p>
  </section>

  <h2>ไขมันมี 2 แบบ ต่างกันอย่างไร?</h2>

  <ol>
    <li>ไขมันใต้ผิวหนัง (Subcutaneous fat) คือไขมันที่อยู่ใต้ผิวหนังทั่วตัว เช่น ต้นแขน ต้นขา สะโพก เป็นไขมันที่ “หยิกได้” และนิ่ม</li>
    <li>ไขมันช่องท้อง (Visceral fat) อยู่ลึกในช่องท้องรอบอวัยวะ เช่น ตับและลำไส้ จึงหยิบจับจากภายนอกโดยตรงไม่ได้ พุงที่ยื่นหรือแข็งอย่างเดียวใช้วินิจฉัยไม่ได้</li>
  </ol>

  <div class="not-prose my-6 overflow-hidden rounded-2xl border border-indigo-100">
    <table class="w-full table-fixed border-collapse break-words text-left text-sm leading-relaxed text-slate-700 sm:text-base">
      <thead class="bg-[#4456a6] text-white"><tr><th scope="col" class="px-3 py-3 sm:px-4">ลักษณะ</th><th scope="col" class="px-3 py-3 sm:px-4">ไขมันใต้ผิวหนัง</th><th scope="col" class="px-3 py-3 sm:px-4">ไขมันช่องท้อง</th></tr></thead>
      <tbody class="divide-y divide-indigo-100">
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">อยู่ที่ไหน</th><td class="px-3 py-3 sm:px-4">ใต้ผิวหนัง เช่น ต้นแขน ต้นขา สะโพก</td><td class="px-3 py-3 sm:px-4">ลึกในช่องท้อง รอบอวัยวะ</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">สัมผัสจากภายนอก</th><td class="px-3 py-3 sm:px-4">บางส่วนหยิบจับได้</td><td class="px-3 py-3 sm:px-4">คลำโดยตรงจากภายนอกไม่ได้</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">รูปร่าง</th><td class="px-3 py-3 sm:px-4">พบได้หลายบริเวณของร่างกาย</td><td class="px-3 py-3 sm:px-4">อาจพบได้แม้แขนขาเล็ก</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">ความเสี่ยงต่อสุขภาพ</th><td class="px-3 py-3 sm:px-4">ขึ้นกับปริมาณและตำแหน่ง</td><td class="px-3 py-3 sm:px-4">เมื่อมีมากสัมพันธ์กับความเสี่ยงทางเมตาบอลิซึม</td></tr>
      </tbody>
    </table>
  </div>

  <h2>ทำไมไขมันช่องท้องถึงน่ากังวลกว่า?</h2>

  <p>ไขมันช่องท้องมีบทบาทต่อกระบวนการอักเสบและเมตาบอลิซึม งานวิจัยเชื่อมโยงไขมันช่องท้องที่มากเกินไปกับความเสี่ยงของภาวะต่อไปนี้ <sup><a href="#magazine-ref-1">[1]</a></sup></p>

  <ul>
    <li>เบาหวานชนิดที่ 2</li>
    <li>โรคหัวใจและหลอดเลือด</li>
    <li>ไขมันพอกตับ</li>
    <li>ความดันโลหิตสูง</li>
  </ul>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">รู้หรือไม่? คนที่ดูผอมก็มีไขมันช่องท้องสูงได้ เรียกกันว่า “ผอมแต่พุง” (TOFI: Thin Outside, Fat Inside) น้ำหนักตัวจึงไม่ได้บอกทุกอย่าง</p>

  <h2>เช็กง่าย ๆ ด้วยสายวัดเส้นเดียว</h2>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">กรมอนามัยแนะนำให้ใช้รอบเอวไม่เกินส่วนสูงหาร 2 เป็นเกณฑ์คัดกรองเบื้องต้น ตัวเลขนี้ไม่ได้ใช้วัดปริมาณไขมันช่องท้องโดยตรง <sup><a href="#magazine-ref-8">[8]</a></sup></p>

  <p>ตัวอย่าง: สูง 160 ซม. รอบเอวไม่ควรเกิน 80 ซม.</p>

  <p>วิธีวัด: ยืนตรง หายใจออกตามปกติ วัดรอบเอวผ่านสะดือ ให้สายวัดแนบกับผิวแต่ไม่รัดแน่น</p>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/visceral-fat-vs-subcutaneous-fat/waist-measurement.webp" type="image/webp" />
      <img src="/images/blog/visceral-fat-vs-subcutaneous-fat/waist-measurement.jpg" alt="วิธีวัดรอบเอวผ่านระดับสะดือและเทียบกับส่วนสูง" width="1431" height="802" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>อะไรทำให้ไขมันช่องท้องเพิ่ม?</h2>

  <ul>
    <li>นั่งนาน ขยับร่างกายน้อย</li>
    <li>กินน้ำหวาน ขนมหวาน และแป้งขัดขาวบ่อย</li>
    <li>ดื่มแอลกอฮอล์ (ปาร์ตี้ปลายปีก็นับ!)</li>
    <li>เครียดสะสม</li>
    <li>นอนน้อย</li>
    <li>ความสัมพันธ์ระหว่างจุลินทรีย์ในลำไส้และไขมันช่องท้องยังอยู่ระหว่างการศึกษา</li>
  </ul>

  <h2>ข่าวดี: ไขมันช่องท้องตอบสนองต่อการปรับพฤติกรรมได้ดี</h2>

  <p>ไขมันช่องท้องเพิ่มง่ายก็จริง แต่งานวิจัยพบว่าเมื่อเริ่มออกกำลังกายสม่ำเสมอ ไขมันช่องท้องลดลงได้ แม้น้ำหนักบนตาชั่งจะยังเปลี่ยนไม่มาก <sup><a href="#magazine-ref-2">[2]</a></sup></p>

  <h3>5 วิธีดูแลไขมันช่องท้อง</h3>

  <ol>
    <li>ขยับให้ได้ 150 นาทีต่อสัปดาห์ เดินเร็ว ปั่นจักรยาน หรือว่ายน้ำ วันละ 30 นาที 5 วันต่อสัปดาห์ <sup><a href="#magazine-ref-3">[3]</a></sup></li>
    <li>ลดน้ำหวานและแป้งขัดขาว เปลี่ยนชานมไข่มุกเป็นชาไม่หวาน เปลี่ยนข้าวขาวเป็นข้าวกล้อง</li>
    <li>กินโปรตีนให้พอทุกมื้อ ช่วยให้อิ่มนาน และช่วยรักษากล้ามเนื้อ</li>
    <li>นอนให้ได้ 7–8 ชั่วโมง การนอนน้อยทำให้หิวบ่อยและอยากของหวาน</li>
    <li>ดูแลจุลินทรีย์ในลำไส้ กินผัก ผลไม้ และอาหารที่มีไฟเบอร์ให้หลากหลาย</li>
  </ol>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/visceral-fat-vs-subcutaneous-fat/scale-and-visceral-fat.webp" type="image/webp" />
      <img src="/images/blog/visceral-fat-vs-subcutaneous-fat/scale-and-visceral-fat.jpg" alt="น้ำหนักบนตาชั่งอาจเปลี่ยนเพียงเล็กน้อยแม้ไขมันช่องท้องลดลง" width="1431" height="802" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>ข้อควรรู้เกี่ยวกับยาฉีดกลุ่ม GLP-1</h2>

  <p>ช่วงนี้หลายคนพูดถึง “ปากกาลดน้ำหนัก” หรือยาฉีดกลุ่ม GLP-1 ที่ทำให้อิ่มเร็วและอยากอาหารน้อยลง ก่อนตัดสินใจ ควรรู้ 4 เรื่องนี้</p>

  <ol>
    <li>เป็นยาที่ใช้ตามข้อบ่งชี้ ข้อบ่งชี้ขึ้นอยู่กับผลิตภัณฑ์แต่ละชนิด แพทย์จะประเมินความเหมาะสมในการรักษาเบาหวานชนิดที่ 2 หรือดูแลน้ำหนักตามข้อบ่งชี้ที่อนุมัติ <sup><a href="#magazine-ref-4">[4]</a></sup></li>
    <li>ต้องมีใบสั่งแพทย์ ตั้งแต่ 15 กันยายน 2026 อย. จัดยากลุ่ม GLP-1 ชนิดฉีดเป็นยาควบคุมพิเศษ ร้านขายยาจ่ายได้ตามใบสั่งแพทย์และส่งมอบโดยเภสัชกร <sup><a href="#magazine-ref-4">[4]</a></sup></li>
    <li>มีผลข้างเคียง เช่น คลื่นไส้ อาเจียน ท้องเสีย หรือท้องผูก การใช้หรือปรับยาเองอาจเสี่ยงต่อผลข้างเคียงรุนแรง จึงควรให้แพทย์ติดตาม <sup><a href="#magazine-ref-4">[4]</a></sup></li>
    <li>น้ำหนักอาจกลับขึ้นหลังหยุดยา ในการศึกษาติดตาม STEP 1 ผู้เข้าร่วมที่หยุดเซมากลูไทด์มีน้ำหนักกลับขึ้นเฉลี่ยราวสองในสามของที่เคยลดได้ภายในหนึ่งปี ผลนี้มาจากยาชนิดหนึ่งและกลุ่มที่ศึกษา <sup><a href="#magazine-ref-5">[5]</a></sup></li>
  </ol>

  <p>หากกำลังพิจารณาใช้หรือหยุดยา ควรคุยกับแพทย์เพื่อประเมินประโยชน์ ความเสี่ยง และแผนดูแลระยะยาว</p>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">รู้หรือไม่? ลำไส้สร้างฮอร์โมน GLP-1 ตามธรรมชาติ งานวิจัยเชิงกลไกศึกษาว่ากรดไขมันสายสั้นจากการหมักไฟเบอร์มีส่วนกระตุ้นการหลั่ง GLP-1 ได้อย่างไร <sup><a href="#magazine-ref-6">[6]</a></sup> ข้อมูลนี้ไม่ได้แสดงว่า SLINEPRO เพิ่ม GLP-1 ในคน</p>

  <h2>ตัวช่วยใหม่: SLINEPRO</h2>

  <p>SLINEPRO จาก Prove+ เป็นผลิตภัณฑ์เสริมอาหารในรูปเม็ดจิ๋วกลิ่นส้ม ส่วนผสมที่ผู้ผลิตระบุมีดังต่อไปนี้</p>

  <ul>
    <li>GUARDSPO® BC198 + S38 ในการศึกษาในหนูที่ได้รับอาหารไขมันสูง กลุ่มที่ได้รับคู่สายพันธุ์มีไขมันช่องท้องต่ำกว่า 30% และไขมันในตับต่ำกว่า 32% เมื่อเทียบกับกลุ่มควบคุมที่ได้รับอาหารไขมันสูง <sup><a href="#magazine-ref-7">[7]</a></sup></li>
    <li>โปรตีนจากเมล็ดฟักทอง แหล่งโปรตีนจากพืชในสูตร</li>
    <li>สารสกัดชาเขียว</li>
    <li>ผงยีสต์ Lalmin® ที่มีวิตามินบี</li>
    <li>เม็ดจิ๋วกลิ่นส้ม ทานง่าย ไม่ต้องผสมน้ำ</li>
  </ul>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">หมายเหตุ: ผลของ BC198 + S38 เป็นงานวิจัยในสัตว์ทดลอง ไม่ใช่ผลการทดลองของผลิตภัณฑ์ SLINEPRO ในคนโดยตรง</p>

  <p>อ่านเพิ่มเติมในบทความ <a href="/blog/slinepro-probiotic-body-shape-launch/">เปิดตัว SLINEPRO และงานวิจัยเรื่อง BC198 + S38</a></p>

  <h2>คำถามที่พบบ่อย (FAQ)</h2>

  <div class="grid gap-3">
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">ซิทอัพทุกวัน ช่วยลดพุงได้ไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>ซิทอัพช่วยฝึกกล้ามเนื้อหน้าท้อง ส่วนการดูแลไขมันช่องท้องควรเน้นการขยับร่างกายสม่ำเสมอและพฤติกรรมการกินโดยรวม</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">ผอมแล้ว ต้องกังวลเรื่องไขมันช่องท้องไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>คนที่ดูผอมก็อาจมีไขมันช่องท้องมากได้ ลองใช้รอบเอวเทียบกับส่วนสูงหาร 2 เป็นเกณฑ์คัดกรองเบื้องต้น <sup><a href="#magazine-ref-8">[8]</a></sup></p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">SLINEPRO ใช้แทนปากกาลดน้ำหนักได้ไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>ไม่ได้ SLINEPRO เป็นผลิตภัณฑ์เสริมอาหาร ไม่ใช่ยา ใช้เป็นตัวช่วยดูแลรูปร่างในชีวิตประจำวันสำหรับคนทั่วไป ถ้าคุณกำลังใช้ปากกาลดน้ำหนักหรือยาอื่นตามแพทย์สั่ง ห้ามหยุดหรือปรับยาเอง และควรปรึกษาแพทย์ก่อนทานอาหารเสริมใด ๆ</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">ไขมันช่องท้องใช้เวลานานแค่ไหนถึงจะลด?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>ระยะเวลาแตกต่างกันในแต่ละคน ใช้การติดตามรอบเอวร่วมกับการปรับพฤติกรรม และปรึกษาผู้เชี่ยวชาญหากกังวลเรื่องความเสี่ยงสุขภาพ</p>
      </div>
    </details>
  </div>

  <h2>สรุป</h2>

  <p>ไขมันช่องท้องอยู่ลึกรอบอวัยวะและสัมพันธ์กับความเสี่ยงต่อสุขภาพเมื่อมีมากเกินไป การวัดรอบเอวเป็นจุดเริ่มต้นในการคัดกรอง จากนั้นค่อยปรับการกิน การเคลื่อนไหว และการพักผ่อนให้ทำได้ต่อเนื่อง</p>

  <blockquote class="border-[#6974ba]">“รูปร่างดี…มีตัวช่วย ด้วย SLINEPRO”</blockquote>

  <p>PROVE+ Proof in every dose, plus in every need</p>

  <p>พรูฟพลัส พรูฟแล้วว่าดี</p>

  <aside class="not-prose my-8 rounded-2xl bg-[#4456a6] p-6 text-center text-white sm:p-8">
    <h2 class="m-0 text-xl font-semibold sm:text-2xl">ช่องทางสั่งซื้อ SLINEPRO</h2>
    <div class="mt-4 flex flex-wrap justify-center gap-2.5">
      <a href="https://shopee.co.th/proveplusthailand" class="rounded-full border border-white/50 px-4 py-2 font-semibold hover:bg-white/10" target="_blank" rel="noopener noreferrer">Shopee</a>
      <a href="https://www.tiktok.com/@proveplus" class="rounded-full border border-white/50 px-4 py-2 font-semibold hover:bg-white/10" target="_blank" rel="noopener noreferrer">TikTok</a>
      <a href="https://www.lazada.co.th/shop/prove-th/" class="rounded-full border border-white/50 px-4 py-2 font-semibold hover:bg-white/10" target="_blank" rel="noopener noreferrer">Lazada</a>
      <span class="rounded-full border border-white/35 px-4 py-2">LINE MyShop: Prove+</span>
    </div>
  </aside>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md max-w-[560px]">
    <picture>
      <source srcset="/images/blog/visceral-fat-vs-subcutaneous-fat/slinepro-poster.webp" type="image/webp" />
      <img src="/images/blog/visceral-fat-vs-subcutaneous-fat/slinepro-poster.jpg" alt="โปสเตอร์ SLINEPRO โพรไบโอติกดูแลรูปร่างจาก Prove+" width="1152" height="1440" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <p class="rounded-xl bg-slate-50 px-4 py-3 text-sm"><em>ผลิตภัณฑ์เสริมอาหารไม่มีผลในการป้องกันหรือรักษาโรค ควรกินอาหารหลากหลาย ครบ 5 หมู่ ในสัดส่วนที่เหมาะสมเป็นประจำ</em></p>

  <section class="my-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
    <h2 class="!mt-0">อ่านต่อ</h2>
    <ul class="!mb-0">
      <li><a href="/blog/slinepro-probiotic-body-shape-launch/">เปิดตัว SLINEPRO และงานวิจัย BC198 + S38</a></li>
      <li><a href="/blog/yo-yo-effect-weight-regain/">รู้ทันโยโย่และวิธีรักษาน้ำหนัก</a></li>
    </ul>
  </section>

  <section class="mt-10 border-t border-indigo-100">
    <h2>อ้างอิง</h2>
    <ol class="text-sm">
      <li id="magazine-ref-1" class="scroll-mt-24"><a href="https://doi.org/10.1259/bjr/38447238" target="_blank" rel="noopener noreferrer">Shuster, A., Patlas, M., Pinthus, J.H., &amp; Mourtzakis, M. (2012). The clinical importance of visceral adiposity: a critical review of methods for visceral adipose tissue analysis. The British Journal of Radiology, 85(1009), 1–10.</a></li>
      <li id="magazine-ref-2" class="scroll-mt-24"><a href="https://doi.org/10.1371/journal.pone.0056415" target="_blank" rel="noopener noreferrer">Vissers, D., Hens, W., Taeymans, J., Baeyens, J.-P., Poortmans, J., &amp; Van Gaal, L. (2013). The effect of exercise on visceral adipose tissue in overweight adults: a systematic review and meta-analysis. PLoS ONE, 8(2), e56415.</a></li>
      <li id="magazine-ref-3" class="scroll-mt-24"><a href="https://www.who.int/publications/i/item/9789240015128" target="_blank" rel="noopener noreferrer">World Health Organization (2020). WHO guidelines on physical activity and sedentary behaviour.</a></li>
      <li id="magazine-ref-4" class="scroll-mt-24"><a href="https://www.fda.moph.go.th/news/1409/" target="_blank" rel="noopener noreferrer">สำนักงานคณะกรรมการอาหารและยา (2026). อย. ยกระดับยาฉีดกลุ่ม GLP-1 เป็นยาควบคุมพิเศษ ตามประกาศกระทรวงสาธารณสุข เรื่อง ยาควบคุมพิเศษ (ฉบับที่ 58) มีผล 15 กันยายน 2026 และคำเตือนการใช้ปากกาฉีดลดน้ำหนัก.</a></li>
      <li id="magazine-ref-5" class="scroll-mt-24"><a href="https://pubmed.ncbi.nlm.nih.gov/35441470/" target="_blank" rel="noopener noreferrer">Wilding, J.P.H., Batterham, R.L., Davies, M., et al. (2022). Weight regain and cardiometabolic effects after withdrawal of semaglutide: The STEP 1 trial extension. Diabetes, Obesity and Metabolism, 24(8), 1553–1564.</a></li>
      <li id="magazine-ref-6" class="scroll-mt-24"><a href="https://doi.org/10.2337/db11-1019" target="_blank" rel="noopener noreferrer">Tolhurst, G., Heffron, H., Lam, Y.S., et al. (2012). Short-chain fatty acids stimulate glucagon-like peptide-1 secretion via the G-protein-coupled receptor FFAR2. Diabetes, 61(2), 364–371.</a></li>
      <li id="magazine-ref-7" class="scroll-mt-24"><a href="https://doi.org/10.1080/19476337.2020.1843542" target="_blank" rel="noopener noreferrer">Hsieh, C.-E., You, F.-N., Dai, F.-J., Tung, Y.-C., et al. (2020). Bacillus coagulans BC198 and Lactobacillus paracasei S38 in combination reduce body fat accumulation and modulate gut microbiota. CyTA – Journal of Food, 18(1). doi:10.1080/19476337.2020.1843542</a></li>
      <li id="magazine-ref-8" class="scroll-mt-24"><a href="https://nutrition2.anamai.moph.go.th/web-upload/6x22caac0452648c8dd1f534819ba2f16c/202012/m_news/9419/194294/file_download/d519bb51dc24eafa093c1433abf2b136.pdf#page=24" target="_blank" rel="noopener noreferrer">กรมอนามัย สำนักโภชนาการ. แนวทางวัดเส้นรอบเอวและประเมินรอบเอวเทียบส่วนสูง.</a></li>
    </ol>
  </section>
`;

const contentEn = `
  <section class="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-amber-50 p-5 sm:p-7 [&>h2]:mt-0 [&>p:last-child]:mb-0">
    <h2>Introduction</h2>

    <p>Have you ever wondered why some people have slim arms and legs and a thin face, but a hard, round belly? Or why your weight goes down but your belly stays the same?</p>

    <p>The body stores fat in different places, and appearance alone does not tell you how much visceral fat you have. This article explains two types of fat, how to check your waist at home, and practical steps you can take.</p>
  </section>

  <h2>2 Kinds of Fat – What’s the Difference?</h2>

  <ol>
    <li>Subcutaneous fat sits just under the skin all over the body – upper arms, thighs, hips. It is soft and you can pinch it.</li>
    <li>Visceral fat sits deep in the abdomen around organs such as the liver and intestines. You cannot feel it directly through the skin. A protruding or firm belly does not diagnose it.</li>
  </ol>

  <div class="not-prose my-6 overflow-hidden rounded-2xl border border-indigo-100">
    <table class="w-full table-fixed border-collapse break-words text-left text-sm leading-relaxed text-slate-700 sm:text-base">
      <thead class="bg-[#4456a6] text-white"><tr><th scope="col" class="px-3 py-3 sm:px-4">Feature</th><th scope="col" class="px-3 py-3 sm:px-4">Subcutaneous fat</th><th scope="col" class="px-3 py-3 sm:px-4">Visceral fat</th></tr></thead>
      <tbody class="divide-y divide-indigo-100">
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">Location</th><td class="px-3 py-3 sm:px-4">Under the skin, including arms, thighs and hips</td><td class="px-3 py-3 sm:px-4">Deep in the abdomen, around organs</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">What you can feel</th><td class="px-3 py-3 sm:px-4">Some can be pinched</td><td class="px-3 py-3 sm:px-4">Cannot be felt directly from outside</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">Body shape</th><td class="px-3 py-3 sm:px-4">Found in different areas of the body</td><td class="px-3 py-3 sm:px-4">May be present even with slim arms and legs</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">Health risks</th><td class="px-3 py-3 sm:px-4">Depend on amount and location</td><td class="px-3 py-3 sm:px-4">Excess levels are linked to metabolic risk</td></tr>
      </tbody>
    </table>
  </div>

  <h2>Why Is Visceral Fat More Worrying?</h2>

  <p>Visceral fat plays a role in inflammation and metabolism. Research links excess visceral fat with a higher risk of the following conditions <sup><a href="#magazine-ref-1">[1]</a></sup>:</p>

  <ul>
    <li>Type 2 diabetes</li>
    <li>Heart disease</li>
    <li>Fatty liver</li>
    <li>High blood pressure</li>
  </ul>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">Did you know? People who look slim can still have a lot of visceral fat. This is called “TOFI” – Thin Outside, Fat Inside. Your weight doesn’t tell the whole story.</p>

  <h2>Check with One Tape Measure</h2>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">Thailand’s Department of Health recommends keeping waist circumference at or below half of height as a screening measure. The ratio does not directly measure visceral fat <sup><a href="#magazine-ref-8">[8]</a></sup>.</p>

  <p>Example: if you are 160 cm tall, your waist should be 80 cm or less.</p>

  <p>How to measure: stand straight, breathe out normally, and measure around your waist at the level of your belly button. The tape should touch your skin but not squeeze it.</p>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/visceral-fat-vs-subcutaneous-fat/waist-measurement.webp" type="image/webp" />
      <img src="/images/blog/visceral-fat-vs-subcutaneous-fat/waist-measurement.jpg" alt="How to measure your waist at the navel and compare it with your height" width="1431" height="802" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>What Makes Visceral Fat Grow?</h2>

  <ul>
    <li>Sitting for long hours and moving too little</li>
    <li>Sweet drinks, desserts and white flour or white rice</li>
    <li>Alcohol (year-end parties count!)</li>
    <li>Ongoing stress</li>
    <li>Not enough sleep</li>
    <li>The relationship between gut microbes and visceral fat is still being studied.</li>
  </ul>

  <h2>Good News: Visceral Fat Responds Well to Lifestyle Changes</h2>

  <p>Visceral fat builds up easily, but research shows that regular exercise can reduce it, even when the number on the scale barely moves <sup><a href="#magazine-ref-2">[2]</a></sup>.</p>

  <h3>5 Ways to Manage Visceral Fat</h3>

  <ol>
    <li>Move 150 minutes a week. Brisk walking, cycling or swimming – 30 minutes a day, 5 days a week <sup><a href="#magazine-ref-3">[3]</a></sup>.</li>
    <li>Cut sweet drinks and white carbs. Swap bubble milk tea for unsweetened tea, and white rice for brown rice.</li>
    <li>Eat enough protein at every meal. It keeps you full for longer and helps you keep your muscles.</li>
    <li>Sleep 7–8 hours. Too little sleep makes you hungrier and craving sweets.</li>
    <li>Care for your gut bacteria. Eat a variety of vegetables, fruit and other fibre-rich foods.</li>
  </ol>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/visceral-fat-vs-subcutaneous-fat/scale-and-visceral-fat.webp" type="image/webp" />
      <img src="/images/blog/visceral-fat-vs-subcutaneous-fat/scale-and-visceral-fat.jpg" alt="Visceral fat can decrease even when the number on the scale barely changes" width="1431" height="802" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>What to know about GLP-1 injections</h2>

  <p>Many people are talking about “weight-loss pens” – GLP-1 injections that make you feel full sooner and want less food. Before you decide, know these 4 things.</p>

  <ol>
    <li>These are prescription medicines with specific indications. Approved uses vary by product. A clinician assesses whether they are appropriate for type 2 diabetes or weight management <sup><a href="#magazine-ref-4">[4]</a></sup>.</li>
    <li>In Thailand, injectable GLP-1 medicines have been classified as specially controlled drugs since 15 September 2026. A pharmacy may dispense them on a prescription, and a pharmacist must hand them over <sup><a href="#magazine-ref-4">[4]</a></sup>.</li>
    <li>Side effects can include nausea, vomiting, diarrhoea and constipation. Starting or changing treatment on your own can increase the risk of serious side effects. A clinician should monitor treatment <sup><a href="#magazine-ref-4">[4]</a></sup>.</li>
    <li>Weight can return after stopping. In the STEP 1 extension, participants who stopped semaglutide regained about two-thirds of the weight they had lost, on average, within one year. This finding is specific to the drug and group studied <sup><a href="#magazine-ref-5">[5]</a></sup>.</li>
  </ol>

  <p>If you are considering starting or stopping treatment, discuss the benefits, risks and a long-term plan with your clinician.</p>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">Did you know? The gut releases the hormone GLP-1 naturally. Mechanistic research has studied how short-chain fatty acids formed during fibre fermentation can stimulate GLP-1 release <sup><a href="#magazine-ref-6">[6]</a></sup>. This does not show that SLINEPRO increases GLP-1 in people.</p>

  <h2>A New Helper: SLINEPRO</h2>

  <p>SLINEPRO by Prove+ is a dietary supplement in orange-flavoured granules. The manufacturer lists the following ingredients:</p>

  <ul>
    <li>GUARDSPO® BC198 + S38. In a study of rats fed a high-fat diet, the group receiving the pair had 30% less visceral fat and 32% less liver fat than the high-fat control group <sup><a href="#magazine-ref-7">[7]</a></sup>.</li>
    <li>Pumpkin seed protein, a plant-based protein ingredient</li>
    <li>Green tea extract</li>
    <li>Lalmin® yeast powder with B vitamins</li>
    <li>Tiny orange-flavoured granules – easy to take, no water needed</li>
  </ul>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">Note: The BC198 + S38 results come from an animal study, not from trials of SLINEPRO in people.</p>

  <p>Read more in <a href="/blog/slinepro-probiotic-body-shape-launch/">the SLINEPRO launch article and its BC198 + S38 research</a></p>

  <h2>Frequently Asked Questions</h2>

  <div class="grid gap-3">
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">Will daily sit-ups get rid of my belly?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>Sit-ups train abdominal muscles. Regular movement and eating habits are more useful areas to focus on for visceral fat.</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">I’m slim. Do I still need to worry about visceral fat?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>People who look slim can still have excess visceral fat. Comparing your waist with half your height is a screening step <sup><a href="#magazine-ref-8">[8]</a></sup>.</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">Can SLINEPRO replace a weight-loss pen?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>No. SLINEPRO is a dietary supplement, not a medicine. It is an everyday helper for people who want to take care of their body shape. If you are using a weight-loss pen or other medicine from your doctor, do not stop or change it on your own, and ask your doctor before taking any supplement.</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">How long does it take to reduce visceral fat?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>The timeline varies by person. Track waist size alongside sustained changes, and talk to a healthcare professional if you are concerned about your risk.</p>
      </div>
    </details>
  </div>

  <h2>Conclusion</h2>

  <p>Visceral fat sits deep around the organs and excess levels are linked to health risks. Measuring your waist is a starting point for screening, alongside changes in diet, movement and rest that you can keep up.</p>

  <p>PROVE+ – Proof in every dose, plus in every need</p>

  <aside class="not-prose my-8 rounded-2xl bg-[#4456a6] p-6 text-center text-white sm:p-8">
    <h2 class="m-0 text-xl font-semibold sm:text-2xl">Shop SLINEPRO</h2>
    <div class="mt-4 flex flex-wrap justify-center gap-2.5">
      <a href="https://shopee.co.th/proveplusthailand" class="rounded-full border border-white/50 px-4 py-2 font-semibold hover:bg-white/10" target="_blank" rel="noopener noreferrer">Shopee</a>
      <a href="https://www.tiktok.com/@proveplus" class="rounded-full border border-white/50 px-4 py-2 font-semibold hover:bg-white/10" target="_blank" rel="noopener noreferrer">TikTok</a>
      <a href="https://www.lazada.co.th/shop/prove-th/" class="rounded-full border border-white/50 px-4 py-2 font-semibold hover:bg-white/10" target="_blank" rel="noopener noreferrer">Lazada</a>
      <span class="rounded-full border border-white/35 px-4 py-2">LINE MyShop: Prove+</span>
    </div>
  </aside>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md max-w-[560px]">
    <picture>
      <source srcset="/images/blog/visceral-fat-vs-subcutaneous-fat/slinepro-poster.webp" type="image/webp" />
      <img src="/images/blog/visceral-fat-vs-subcutaneous-fat/slinepro-poster.jpg" alt="Prove+ SLINEPRO product poster" width="1152" height="1440" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <p class="rounded-xl bg-slate-50 px-4 py-3 text-sm"><em>This dietary supplement is not intended to diagnose, treat, cure or prevent any disease.</em></p>

  <section class="my-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
    <h2 class="!mt-0">Related articles</h2>
    <ul class="!mb-0">
      <li><a href="/blog/slinepro-probiotic-body-shape-launch/">Meet SLINEPRO and its BC198 + S38 research</a></li>
      <li><a href="/blog/yo-yo-effect-weight-regain/">Understand the yo-yo effect and maintain your weight</a></li>
    </ul>
  </section>

  <section class="mt-10 border-t border-indigo-100">
    <h2>References</h2>
    <ol class="text-sm">
      <li id="magazine-ref-1" class="scroll-mt-24"><a href="https://doi.org/10.1259/bjr/38447238" target="_blank" rel="noopener noreferrer">Shuster, A., Patlas, M., Pinthus, J.H., &amp; Mourtzakis, M. (2012). The clinical importance of visceral adiposity: a critical review of methods for visceral adipose tissue analysis. The British Journal of Radiology, 85(1009), 1–10.</a></li>
      <li id="magazine-ref-2" class="scroll-mt-24"><a href="https://doi.org/10.1371/journal.pone.0056415" target="_blank" rel="noopener noreferrer">Vissers, D., Hens, W., Taeymans, J., Baeyens, J.-P., Poortmans, J., &amp; Van Gaal, L. (2013). The effect of exercise on visceral adipose tissue in overweight adults: a systematic review and meta-analysis. PLoS ONE, 8(2), e56415.</a></li>
      <li id="magazine-ref-3" class="scroll-mt-24"><a href="https://www.who.int/publications/i/item/9789240015128" target="_blank" rel="noopener noreferrer">World Health Organization (2020). WHO guidelines on physical activity and sedentary behaviour.</a></li>
      <li id="magazine-ref-4" class="scroll-mt-24"><a href="https://www.fda.moph.go.th/news/1409/" target="_blank" rel="noopener noreferrer">Thai Food and Drug Administration (2026). GLP-1 injections reclassified as specially controlled drugs under Ministry of Public Health Notification on Specially Controlled Drugs (No. 58), effective 15 September 2026, and warnings on weight-loss pens.</a></li>
      <li id="magazine-ref-5" class="scroll-mt-24"><a href="https://pubmed.ncbi.nlm.nih.gov/35441470/" target="_blank" rel="noopener noreferrer">Wilding, J.P.H., Batterham, R.L., Davies, M., et al. (2022). Weight regain and cardiometabolic effects after withdrawal of semaglutide: The STEP 1 trial extension. Diabetes, Obesity and Metabolism, 24(8), 1553–1564.</a></li>
      <li id="magazine-ref-6" class="scroll-mt-24"><a href="https://doi.org/10.2337/db11-1019" target="_blank" rel="noopener noreferrer">Tolhurst, G., Heffron, H., Lam, Y.S., et al. (2012). Short-chain fatty acids stimulate glucagon-like peptide-1 secretion via the G-protein-coupled receptor FFAR2. Diabetes, 61(2), 364–371.</a></li>
      <li id="magazine-ref-7" class="scroll-mt-24"><a href="https://doi.org/10.1080/19476337.2020.1843542" target="_blank" rel="noopener noreferrer">Hsieh, C.-E., You, F.-N., Dai, F.-J., Tung, Y.-C., et al. (2020). Bacillus coagulans BC198 and Lactobacillus paracasei S38 in combination reduce body fat accumulation and modulate gut microbiota. CyTA – Journal of Food, 18(1). doi:10.1080/19476337.2020.1843542</a></li>
      <li id="magazine-ref-8" class="scroll-mt-24"><a href="https://nutrition2.anamai.moph.go.th/web-upload/6x22caac0452648c8dd1f534819ba2f16c/202012/m_news/9419/194294/file_download/d519bb51dc24eafa093c1433abf2b136.pdf#page=24" target="_blank" rel="noopener noreferrer">Thailand Department of Health, Bureau of Nutrition. How to measure waist circumference and compare it with height.</a></li>
    </ol>
  </section>
`;

export const visceralFatPost: BlogPost = {
  slug: "visceral-fat-vs-subcutaneous-fat",
  title: "Big Belly, Slim Arms? Meet Visceral Fat – the Fat Hiding Deeper Than You Think",
  title_th: "พุงยื่นแต่แขนขาเล็ก? รู้จัก “ไขมันช่องท้อง” ไขมันที่ซ่อนอยู่ลึกกว่าที่คิด",
  excerpt: "Learn how visceral fat differs from fat under the skin, how to measure your waist, and five ways to look after your health.",
  excerpt_th: "รู้จักความต่างของไขมันช่องท้องและไขมันใต้ผิวหนัง วิธีวัดรอบเอว และ 5 แนวทางดูแลสุขภาพที่เริ่มทำได้",
  content: contentEn,
  content_th: contentTh,
  date: "December 21, 2026",
  date_th: "21 ธันวาคม 2026",
  author: 'Prove+',
  image: '/images/blog/visceral-fat-vs-subcutaneous-fat/cover.webp',
  thumbnail: '/images/blog/visceral-fat-vs-subcutaneous-fat/thumbnail.webp',
  readTime: '9 min read',
  readTime_th: 'อ่าน 9 นาที',
  tags: ['Weight Management', 'SLINEPRO'],
  category: 'Weight Management',
};
