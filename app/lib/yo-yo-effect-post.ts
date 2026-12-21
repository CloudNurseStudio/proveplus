import type { BlogPost } from './blog-data';

const contentTh = `
  <section class="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-amber-50 p-5 sm:p-7 [&>h2]:mt-0 [&>p:last-child]:mb-0">
    <h2>บทนำ</h2>

    <p>ตั้งเป้าปีใหม่ว่าจะลดน้ำหนัก อดอาหารจนลดได้ 5 กิโล แต่ผ่านไปไม่กี่เดือน น้ำหนักกลับมาครบ บางคนกลับมามากกว่าเดิมด้วย</p>

    <p>น้ำหนักที่กลับขึ้นหลังลดอาจเกี่ยวข้องกับการเปลี่ยนแปลงหลายอย่างในร่างกาย เรียกว่า “โยโย่” (Yo-yo effect) การเข้าใจปัจจัยเหล่านี้ช่วยวางแผนดูแลน้ำหนักในระยะยาวได้</p>
  </section>

  <h2>ทำไมน้ำหนักถึงเด้งกลับ? 4 สาเหตุหลัก</h2>

  <h3>1. กล้ามเนื้อหายไปพร้อมไขมัน</h3>

  <p>การอดอาหารหนัก ๆ โดยเฉพาะเมื่อกินโปรตีนน้อยและไม่ออกกำลังกาย ทำให้ร่างกายเสียกล้ามเนื้อไปพร้อมกับไขมัน <sup><a href="#magazine-ref-1">[1]</a></sup> กล้ามเนื้อคือ “เตาเผาพลังงาน” ของร่างกาย เมื่อกล้ามเนื้อน้อยลง ร่างกายก็เผาผลาญได้น้อยลง</p>

  <h3>2. ระบบเผาผลาญช้าลง</h3>

  <p>หลังลดน้ำหนัก ร่างกายจะประหยัดพลังงานมากขึ้น ใช้พลังงานน้อยกว่าที่ควรเป็น งานวิจัยในผู้ที่ลดน้ำหนักได้มาก พบว่าการเผาผลาญที่ช้าลงนี้ยังอยู่ต่อได้นานหลายปี <sup><a href="#magazine-ref-2">[2]</a></sup></p>

  <h3>3. ฮอร์โมนหิวเพิ่ม ฮอร์โมนอิ่มลด</h3>

  <p>หลังลดน้ำหนัก ร่างกายสร้างฮอร์โมนที่ทำให้หิวมากขึ้น และฮอร์โมนที่ทำให้อิ่มน้อยลง ในงานวิจัยหนึ่ง ความเปลี่ยนแปลงนี้ยังอยู่แม้ผ่านไป 1 ปี <sup><a href="#magazine-ref-3">[3]</a></sup> นี่คือเหตุผลที่หลายคนรู้สึก “หิวตลอดเวลา” หลังไดเอท</p>

  <h3>4. จุลินทรีย์ในลำไส้ “จำ” น้ำหนักเดิม</h3>

  <p>งานวิจัยในหนูพบว่าการเปลี่ยนแปลงของจุลินทรีย์บางส่วนคงอยู่หลังลดน้ำหนัก และมีส่วนให้น้ำหนักกลับขึ้นเร็วเมื่อกลับไปกินอาหารที่ส่งเสริมให้เกิดภาวะอ้วน <sup><a href="#magazine-ref-4">[4]</a></sup> ยังสรุปจากผลนี้ไม่ได้ว่ากลไกเดียวกันเกิดขึ้นในคน</p>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/yo-yo-effect-weight-regain/why-weight-returns.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/why-weight-returns.jpg" alt="อินโฟกราฟิกปัจจัยสี่ข้อที่อาจทำให้น้ำหนักกลับขึ้น" width="1431" height="802" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>อยากลดไว อย่าลืมเรื่องความปลอดภัย</h2>

  <p>เมื่ออยากลดให้ทันใจ หลายคนจึงมองหาตัวช่วย ซึ่งเป็นเรื่องปกติ แต่บางครั้งก็เลือกจากคำว่า “ลดไว” จนลืมคิดถึงความปลอดภัย และลืมว่าถ้าพฤติกรรมยังเหมือนเดิม น้ำหนักก็มักกลับมาได้</p>

  <p>พฤติกรรมที่ทำได้ต่อเนื่องเป็นพื้นฐานของการรักษาน้ำหนัก หากมีโรคประจำตัวหรือใช้ยา ควรปรึกษาแพทย์ก่อนเลือกผลิตภัณฑ์เสริมอาหาร</p>

  <h2>เช็กตัวเอง: คุณกำลังติดวงจรโยโย่หรือไม่?</h2>

  <ul>
    <li>ลดน้ำหนักมาแล้วหลายรอบ แต่น้ำหนักกลับมาทุกครั้ง</li>
    <li>ลดได้เร็วมากในช่วงแรก (มากกว่า 1 กิโลต่อสัปดาห์)</li>
    <li>หลังไดเอท หิวบ่อยและอยากของหวานมากกว่าเดิม</li>
    <li>น้ำหนักเท่าเดิม แต่หุ่นดูย้วยกว่าเดิม</li>
    <li>รู้สึกเหนื่อยง่าย ไม่มีแรง ระหว่างลดน้ำหนัก</li>
  </ul>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">ลองใช้รายการนี้ทบทวนพฤติกรรมของตัวเอง หากมีอาการเหนื่อยหรือไม่มีแรงต่อเนื่อง ควรปรึกษาผู้เชี่ยวชาญด้านสุขภาพ</p>

  <h2>5 วิธีรักษาน้ำหนักให้อยู่ยาว ไม่เด้งกลับ</h2>

  <ol>
    <li>ค่อย ๆ ปรับพฤติกรรม หากการลดน้ำหนักเหมาะกับคุณ ควรเลือกเป้าหมายที่พอดีและทำได้ต่อเนื่อง พร้อมหลีกเลี่ยงการอดอาหารหนัก</li>
    <li>กินโปรตีนให้พอทุกมื้อ ไข่ ปลา อกไก่ เต้าหู้ หรือโปรตีนจากพืช ช่วยรักษากล้ามเนื้อและอิ่มนาน <sup><a href="#magazine-ref-1">[1]</a></sup></li>
    <li>ยกเวทหรือเล่นแรงต้าน 2–3 วันต่อสัปดาห์ ช่วยรักษากล้ามเนื้อ ซึ่งช่วยให้ระบบเผาผลาญไม่ตก <sup><a href="#magazine-ref-1">[1]</a></sup></li>
    <li>นอนให้พอ จัดการความเครียด นอนน้อยและเครียดทำให้ฮอร์โมนหิวพุ่ง</li>
    <li>ดูแลจุลินทรีย์ในลำไส้ในระยะยาว กินผัก ผลไม้ ธัญพืชไม่ขัดสี และอาหารที่มีไฟเบอร์ให้หลากหลาย</li>
  </ol>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/yo-yo-effect-weight-regain/five-habits.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/five-habits.jpg" alt="อินโฟกราฟิกพฤติกรรมห้าข้อสำหรับดูแลน้ำหนักระยะยาว" width="1430" height="806" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>รู้จักส่วนผสมของ SLINEPRO</h2>

  <p>SLINEPRO จาก Prove+ เป็นผลิตภัณฑ์เสริมอาหารที่มีคู่สายพันธุ์ BC198 + S38 ผงยีสต์ Lalmin® โปรตีนเมล็ดฟักทอง และสารสกัดชาเขียว ข้อมูลที่อ้างถึงยังไม่ยืนยันว่าผลิตภัณฑ์ป้องกันน้ำหนักกลับขึ้นในคน</p>

  <div class="not-prose my-6 overflow-hidden rounded-2xl border border-indigo-100">
    <table class="w-full table-fixed border-collapse break-words text-left text-sm leading-relaxed text-slate-700 sm:text-base">
      <thead class="bg-[#4456a6] text-white"><tr><th scope="col" class="px-3 py-3 sm:px-4">ส่วนผสม</th><th scope="col" class="px-3 py-3 sm:px-4">ข้อมูลจากต้นฉบับ</th></tr></thead>
      <tbody class="divide-y divide-indigo-100">
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">โปรตีนจากเมล็ดฟักทอง</th><td class="px-3 py-3 sm:px-4">แหล่งโปรตีนจากพืชในสูตร</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">ผงยีสต์ Lalmin®</th><td class="px-3 py-3 sm:px-4">มีวิตามินบีตามที่ระบุในสูตร</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">สารสกัดชาเขียว</th><td class="px-3 py-3 sm:px-4">สารสกัดจากใบชาเขียว</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">GUARDSPO® BC198 + S38</th><td class="px-3 py-3 sm:px-4">สายพันธุ์ที่มีข้อมูลจากการศึกษาในสัตว์ทดลอง</td></tr>
      </tbody>
    </table>
  </div>

  <p>ในงานวิจัยในหนูที่ได้รับอาหารไขมันสูง กลุ่ม BC198 + S38 มีไขมันช่องท้องต่ำกว่า 30% และน้ำหนักเพิ่มน้อยกว่า 24% เมื่อเทียบกับกลุ่มควบคุมที่ได้รับอาหารไขมันสูง งานวิจัยยังรายงานการเปลี่ยนแปลงของจุลินทรีย์ในกลุ่มทดลอง <sup><a href="#magazine-ref-5">[5]</a></sup></p>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">หมายเหตุ: ผลของ BC198 + S38 เป็นงานวิจัยในสัตว์ทดลอง ไม่ใช่ผลการทดลองของผลิตภัณฑ์ SLINEPRO ในคนโดยตรง</p>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/yo-yo-effect-weight-regain/slinepro-at-a-glance.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/slinepro-at-a-glance.jpg" alt="ภาพจากแบรนด์แสดงส่วนผสม SLINEPRO และกราฟผลการทดสอบสายพันธุ์ในหนู" width="1429" height="1007" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
    <figcaption class="bg-[#fff8f6] px-4 py-3 text-center text-sm leading-relaxed text-slate-700">กราฟจากเอกสารแบรนด์สรุปการศึกษาคู่สายพันธุ์ในหนูที่ได้รับอาหารไขมันสูง ไม่ใช่ผลการทดลอง SLINEPRO ในคน</figcaption>
  </figure>

  <h2>คำถามที่พบบ่อย (FAQ)</h2>

  <div class="grid gap-3">
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">ลดน้ำหนักได้แล้ว ต้องทาน SLINEPRO ต่อไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>ให้ความสำคัญกับพฤติกรรมที่ทำต่อเนื่องได้ก่อน ข้อมูลที่อ้างถึงยังไม่ยืนยันว่าการทาน SLINEPRO ต่อช่วยป้องกันน้ำหนักกลับขึ้น หากมีข้อสงสัยเรื่องการใช้ ให้ปรึกษาแพทย์หรือเภสัชกร</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">ยิ่งอดอาหารมาก ยิ่งลดเร็ว ดีไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>ไม่ดี การอดหนักทำให้เสียกล้ามเนื้อ ระบบเผาผลาญช้าลง และหิวมากขึ้น ซึ่งเป็นสูตรสำเร็จของโยโย่</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">เคยโยโย่มาหลายรอบ ยังลดได้อีกไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>ได้ เริ่มจากเปลี่ยนเป้าหมายจาก “ลดให้เร็ว” เป็น “ลดแล้วอยู่ได้นาน” และค่อย ๆ ปรับทีละข้อ</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">มีโรคประจำตัวหรือทานยาอยู่ ทาน SLINEPRO ได้ไหม?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>SLINEPRO เป็นผลิตภัณฑ์เสริมอาหาร ไม่ใช่ยา และไม่ได้ใช้แทนยา ถ้าคุณมีโรคประจำตัวหรือทานยาตามแพทย์สั่งอยู่ ควรปรึกษาแพทย์ก่อนทานอาหารเสริมใด ๆ</p>
      </div>
    </details>
  </div>

  <h2>สรุป</h2>

  <p>น้ำหนักที่กลับขึ้นมีปัจจัยหลายด้าน เช่น การเปลี่ยนแปลงของมวลกล้ามเนื้อ ความหิว และการใช้พลังงาน เริ่มจากเลือกพฤติกรรมที่ทำได้ระยะยาว เช่น กินอาหารหลากหลาย ขยับร่างกาย และนอนให้พอ</p>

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
      <source srcset="/images/blog/yo-yo-effect-weight-regain/slinepro-poster.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/slinepro-poster.jpg" alt="โปสเตอร์ผลิตภัณฑ์ SLINEPRO จาก Prove+" width="1152" height="1440" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <p class="rounded-xl bg-slate-50 px-4 py-3 text-sm"><em>ผลิตภัณฑ์เสริมอาหารไม่มีผลในการป้องกันหรือรักษาโรค ควรกินอาหารหลากหลาย ครบ 5 หมู่ ในสัดส่วนที่เหมาะสมเป็นประจำ</em></p>

  <section class="my-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
    <h2 class="!mt-0">อ่านต่อ</h2>
    <ul class="!mb-0">
      <li><a href="/blog/visceral-fat-vs-subcutaneous-fat/">รู้จักไขมันช่องท้องและวิธีวัดรอบเอว</a></li>
      <li><a href="/blog/slinepro-probiotic-body-shape-launch/">เปิดตัว SLINEPRO และงานวิจัย BC198 + S38</a></li>
    </ul>
  </section>

  <section class="mt-10 border-t border-indigo-100">
    <h2>อ้างอิง</h2>
    <ol class="text-sm">
      <li id="magazine-ref-1" class="scroll-mt-24"><a href="https://doi.org/10.3945/an.116.014506" target="_blank" rel="noopener noreferrer">Cava, E., Yeat, N.C., &amp; Mittendorfer, B. (2017). Preserving healthy muscle during weight loss. Advances in Nutrition, 8(3), 511–519.</a></li>
      <li id="magazine-ref-2" class="scroll-mt-24"><a href="https://doi.org/10.1002/oby.21538" target="_blank" rel="noopener noreferrer">Fothergill, E., Guo, J., Howard, L., et al. (2016). Persistent metabolic adaptation 6 years after “The Biggest Loser” competition. Obesity, 24(8), 1612–1619.</a></li>
      <li id="magazine-ref-3" class="scroll-mt-24"><a href="https://doi.org/10.1056/NEJMoa1105816" target="_blank" rel="noopener noreferrer">Sumithran, P., Prendergast, L.A., Delbridge, E., et al. (2011). Long-term persistence of hormonal adaptations to weight loss. New England Journal of Medicine, 365(17), 1597–1604.</a></li>
      <li id="magazine-ref-4" class="scroll-mt-24"><a href="https://pubmed.ncbi.nlm.nih.gov/27906159/" target="_blank" rel="noopener noreferrer">Thaiss, C.A., Itav, S., Rothschild, D., et al. (2016). Persistent microbiome alterations modulate the rate of post-dieting weight regain. Nature, 540, 544–551.</a></li>
      <li id="magazine-ref-5" class="scroll-mt-24"><a href="https://doi.org/10.1080/19476337.2020.1843542" target="_blank" rel="noopener noreferrer">Hsieh, C.-E., You, F.-N., Dai, F.-J., Tung, Y.-C., et al. (2020). Bacillus coagulans BC198 and Lactobacillus paracasei S38 in combination reduce body fat accumulation and modulate gut microbiota. CyTA – Journal of Food, 18(1). doi:10.1080/19476337.2020.1843542</a></li>
    </ol>
  </section>
`;

const contentEn = `
  <section class="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-amber-50 p-5 sm:p-7 [&>h2]:mt-0 [&>p:last-child]:mb-0">
    <h2>Introduction</h2>

    <p>Your New Year goal is to lose weight. You cut your food hard and lose 5 kg. But a few months later, it’s all back – sometimes with extra.</p>

    <p>Weight regain after a diet, often called the yo-yo effect, can involve several changes in the body. Understanding these factors can help you plan for long-term weight management.</p>
  </section>

  <h2>Why Does the Weight Come Back? 4 Main Causes</h2>

  <h3>1. You lose muscle along with fat</h3>

  <p>Strict dieting – especially with little protein and no exercise – makes the body lose muscle along with fat <sup><a href="#magazine-ref-1">[1]</a></sup>. Muscle is your body’s “engine” for burning energy. Less muscle means you burn less.</p>

  <h3>2. Your metabolism slows down</h3>

  <p>After weight loss, the body saves energy and burns less than expected. A study of people who lost a lot of weight found that this slower metabolism can last for years <sup><a href="#magazine-ref-2">[2]</a></sup>.</p>

  <h3>3. Hunger hormones go up, fullness hormones go down</h3>

  <p>After weight loss, the body makes more of the hormones that make you hungry and less of the ones that make you feel full. In one study, these changes were still there after 1 year <sup><a href="#magazine-ref-3">[3]</a></sup>. This is why many people feel “hungry all the time” after a diet.</p>

  <h3>4. Your gut bacteria “remember” your old weight</h3>

  <p>A mouse study found that some changes in gut microbes persisted after weight loss and contributed to faster regain when the mice returned to an obesity-promoting diet <sup><a href="#magazine-ref-4">[4]</a></sup>. Whether the same process happens in people is still uncertain.</p>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/yo-yo-effect-weight-regain/why-weight-returns.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/why-weight-returns.jpg" alt="Four factors that can contribute to weight regain" width="1431" height="802" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>Want Fast Results? Don’t Forget Safety</h2>

  <p>When you want quick results, it’s natural to look for a helper. But sometimes we choose by the words “fast results” and forget about safety – and forget that if our habits stay the same, the weight often comes back.</p>

  <p>Daily habits you can keep are the foundation of weight maintenance. If you have a medical condition or take medication, ask a healthcare professional before choosing a supplement.</p>

  <h2>Quick Check: Are You Stuck in a Yo-Yo Cycle?</h2>

  <ul>
    <li>You’ve lost weight many times, but it always comes back</li>
    <li>You lose weight very fast at first (more than 1 kg a week)</li>
    <li>After dieting, you feel hungry more often and crave sweets</li>
    <li>Your weight is the same, but your body looks softer than before</li>
    <li>You feel tired and low on energy while dieting</li>
  </ul>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">Use these points to review your habits. If fatigue or low energy persists, speak with a healthcare professional.</p>

  <h2>5 Ways to Keep the Weight Off</h2>

  <ol>
    <li>Go slow and steady. If weight loss is appropriate for you, choose a gradual, sustainable goal and avoid severe restriction.</li>
    <li>Eat enough protein at every meal. Eggs, fish, chicken breast, tofu or plant protein help keep your muscles and keep you full <sup><a href="#magazine-ref-1">[1]</a></sup>.</li>
    <li>Do strength training 2–3 days a week. It helps keep your muscles, which keeps your metabolism from dropping <sup><a href="#magazine-ref-1">[1]</a></sup>.</li>
    <li>Sleep well and manage stress. Poor sleep and stress push your hunger hormones up.</li>
    <li>Look after your gut microbes. Include a variety of vegetables, fruit, whole grains and other fibre-rich foods.</li>
  </ol>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/yo-yo-effect-weight-regain/five-habits.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/five-habits.jpg" alt="Five habits for long-term weight management" width="1430" height="806" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <h2>What is in SLINEPRO?</h2>

  <p>SLINEPRO by Prove+ is a dietary supplement containing BC198 + S38, Lalmin® yeast powder, pumpkin seed protein and green tea extract. The research cited here does not establish that the finished product prevents weight regain in people.</p>

  <div class="not-prose my-6 overflow-hidden rounded-2xl border border-indigo-100">
    <table class="w-full table-fixed border-collapse break-words text-left text-sm leading-relaxed text-slate-700 sm:text-base">
      <thead class="bg-[#4456a6] text-white"><tr><th scope="col" class="px-3 py-3 sm:px-4">Ingredient</th><th scope="col" class="px-3 py-3 sm:px-4">What the source describes</th></tr></thead>
      <tbody class="divide-y divide-indigo-100">
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">Pumpkin seed protein</th><td class="px-3 py-3 sm:px-4">A plant-based protein ingredient</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">Lalmin® yeast powder</th><td class="px-3 py-3 sm:px-4">Yeast powder with B vitamins</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">Green tea extract</th><td class="px-3 py-3 sm:px-4">Extract made from green tea leaves</td></tr>
      <tr class="odd:bg-indigo-50/60"><th scope="row" class="px-3 py-3 font-medium sm:px-4">GUARDSPO® BC198 + S38</th><td class="px-3 py-3 sm:px-4">Probiotic strains studied in animals</td></tr>
      </tbody>
    </table>
  </div>

  <p>In a study of rats fed a high-fat diet, the BC198 + S38 group had 30% less visceral fat and gained 24% less weight than the high-fat control group. Researchers also observed changes in gut microbiota <sup><a href="#magazine-ref-5">[5]</a></sup>.</p>

  <p class="my-6 rounded-xl border-l-4 border-[#6974ba] bg-indigo-50 p-4 sm:p-5">Note: The BC198 + S38 results come from an animal study, not from trials of SLINEPRO in people.</p>

  <figure class="not-prose mx-auto my-8 overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-md">
    <picture>
      <source srcset="/images/blog/yo-yo-effect-weight-regain/slinepro-at-a-glance.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/slinepro-at-a-glance.jpg" alt="Brand infographic on SLINEPRO ingredients and the study of the strains in rats" width="1429" height="1007" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
    <figcaption class="bg-[#fff8f6] px-4 py-3 text-center text-sm leading-relaxed text-slate-700">The brand graphic summarises a study of the strains in rats fed a high-fat diet. It does not report a human trial of SLINEPRO.</figcaption>
  </figure>

  <h2>Frequently Asked Questions</h2>

  <div class="grid gap-3">
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">I’ve reached my goal. Should I keep taking SLINEPRO?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>Focus on habits you can keep. The research cited here does not establish that continuing SLINEPRO prevents weight regain. Ask a healthcare professional if you have questions about use.</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">Is cutting food harder better, because it’s faster?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>No. Cutting too hard makes you lose muscle, slows your metabolism and makes you hungrier – the perfect recipe for a yo-yo.</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">I’ve yo-yoed many times. Can I still lose weight?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>Yes. Change your goal from “lose it fast” to “lose it and keep it off”, and make one change at a time.</p>
      </div>
    </details>
    <details class="rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-3">
      <summary class="cursor-pointer font-semibold text-[#4456a6]">I have a medical condition or take medicine. Can I take SLINEPRO?</summary>
      <div class="[&>p:last-child]:mb-0">
        <p>SLINEPRO is a dietary supplement, not a medicine, and it does not replace medicine. If you have a medical condition or take medicine from your doctor, ask your doctor before taking any supplement.</p>
      </div>
    </details>
  </div>

  <h2>Conclusion</h2>

  <p>Weight regain can involve changes in muscle, appetite and energy use. Start with habits you can keep over time, including varied meals, regular movement and enough sleep.</p>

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
      <source srcset="/images/blog/yo-yo-effect-weight-regain/slinepro-poster.webp" type="image/webp" />
      <img src="/images/blog/yo-yo-effect-weight-regain/slinepro-poster.jpg" alt="Prove+ SLINEPRO product poster" width="1152" height="1440" loading="lazy" decoding="async" class="block h-auto w-full" />
    </picture>
  </figure>

  <p class="rounded-xl bg-slate-50 px-4 py-3 text-sm"><em>This dietary supplement is not intended to diagnose, treat, cure or prevent any disease.</em></p>

  <section class="my-8 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5 sm:p-6">
    <h2 class="!mt-0">Related articles</h2>
    <ul class="!mb-0">
      <li><a href="/blog/visceral-fat-vs-subcutaneous-fat/">Learn about visceral fat and measuring your waist</a></li>
      <li><a href="/blog/slinepro-probiotic-body-shape-launch/">Meet SLINEPRO and its BC198 + S38 research</a></li>
    </ul>
  </section>

  <section class="mt-10 border-t border-indigo-100">
    <h2>References</h2>
    <ol class="text-sm">
      <li id="magazine-ref-1" class="scroll-mt-24"><a href="https://doi.org/10.3945/an.116.014506" target="_blank" rel="noopener noreferrer">Cava, E., Yeat, N.C., &amp; Mittendorfer, B. (2017). Preserving healthy muscle during weight loss. Advances in Nutrition, 8(3), 511–519.</a></li>
      <li id="magazine-ref-2" class="scroll-mt-24"><a href="https://doi.org/10.1002/oby.21538" target="_blank" rel="noopener noreferrer">Fothergill, E., Guo, J., Howard, L., et al. (2016). Persistent metabolic adaptation 6 years after “The Biggest Loser” competition. Obesity, 24(8), 1612–1619.</a></li>
      <li id="magazine-ref-3" class="scroll-mt-24"><a href="https://doi.org/10.1056/NEJMoa1105816" target="_blank" rel="noopener noreferrer">Sumithran, P., Prendergast, L.A., Delbridge, E., et al. (2011). Long-term persistence of hormonal adaptations to weight loss. New England Journal of Medicine, 365(17), 1597–1604.</a></li>
      <li id="magazine-ref-4" class="scroll-mt-24"><a href="https://pubmed.ncbi.nlm.nih.gov/27906159/" target="_blank" rel="noopener noreferrer">Thaiss, C.A., Itav, S., Rothschild, D., et al. (2016). Persistent microbiome alterations modulate the rate of post-dieting weight regain. Nature, 540, 544–551.</a></li>
      <li id="magazine-ref-5" class="scroll-mt-24"><a href="https://doi.org/10.1080/19476337.2020.1843542" target="_blank" rel="noopener noreferrer">Hsieh, C.-E., You, F.-N., Dai, F.-J., Tung, Y.-C., et al. (2020). Bacillus coagulans BC198 and Lactobacillus paracasei S38 in combination reduce body fat accumulation and modulate gut microbiota. CyTA – Journal of Food, 18(1). doi:10.1080/19476337.2020.1843542</a></li>
    </ol>
  </section>
`;

export const yoYoEffectPost: BlogPost = {
  slug: "yo-yo-effect-weight-regain",
  title: "Lost It, Then Gained It All Back? Beat the Yo-Yo Effect with 5 Simple Steps",
  title_th: "ลดน้ำหนักแล้วเด้งกลับทุกที! รู้ทัน “โยโย่” และ 5 วิธีรักษาน้ำหนักให้อยู่ยาว",
  excerpt: "Explore four factors that can contribute to weight regain after dieting and five habits to help you maintain your weight long term.",
  excerpt_th: "ทำความเข้าใจ 4 ปัจจัยที่อาจทำให้น้ำหนักกลับขึ้นหลังลด และ 5 วิธีสร้างพฤติกรรมที่ช่วยรักษาน้ำหนักระยะยาว",
  content: contentEn,
  content_th: contentTh,
  date: "December 21, 2026",
  date_th: "21 ธันวาคม 2026",
  author: 'Prove+',
  image: '/images/blog/yo-yo-effect-weight-regain/cover.webp',
  thumbnail: '/images/blog/yo-yo-effect-weight-regain/thumbnail.webp',
  readTime: '8 min read',
  readTime_th: 'อ่าน 8 นาที',
  tags: ['Weight Management', 'SLINEPRO'],
  category: 'Weight Management',
};
