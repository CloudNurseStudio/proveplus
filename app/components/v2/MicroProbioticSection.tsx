'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLocale } from './LocaleProvider';
import { PRODUCTS } from './product/products';

const imgMix1 = "/images/microprobiotic-mix-1.webp";
const imgTopPlus = "/images/microprobiotic-image-45.webp";
const imgBottomPlus = "/images/microprobiotic-element-plus-030.webp";
export const MICRO_SECTION_ID = 'micro-probiotic-section';
export const MICRO_IMAGE_ANCHOR_ID = 'micro-probiotic-anchor';

export function MicroProbioticSection() {
  const { t } = useLocale();

  return (
    <section
      id={MICRO_SECTION_ID}
      className="relative w-full min-h-[600px] sm:min-h-[680px] px-4 sm:px-8 md:px-12 lg:px-20 py-12 sm:py-16 md:py-20 flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-7xl flex flex-col-reverse lg:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Left side - Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-2 sm:gap-3 text-center lg:text-left max-w-[500px]"
        >
          <h2 className="text-[clamp(2rem,6vw,3rem)] font-medium text-[#8197cd] leading-tight">
            {t.microProbiotic.line1}
          </h2>
          <h3 className="text-[clamp(2.5rem,7vw,3.5rem)] font-semibold text-[#4656a7] leading-tight">
            {t.microProbiotic.line2}
          </h3>
          <p className="text-[clamp(2rem,6vw,3rem)] font-medium text-[#8197cd] leading-tight">
            {t.microProbiotic.line3}
          </p>

          {/* Product cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-3 sm:gap-5 mt-4 sm:mt-6 justify-center lg:justify-start"
          >
            {PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={product.href}
                className="flex flex-col items-center rounded-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer hover:scale-105 transition-transform"
              >
                <div
                  className="p-2 rounded-t-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
                  style={{ backgroundColor: product.surface }}
                >
                  <div className="relative w-[84px] h-[84px] sm:w-[120px] sm:h-[120px]">
                    <Image
                      src={product.homeCardImage}
                      alt={t.productPage[product.id].name}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
                <div className="bg-[#f5f5f5] px-2 sm:px-6 py-3 rounded-b-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[100px] sm:w-[136px]">
                  <p className="text-[#4456a6] text-center font-semibold text-[14px] sm:text-[16px]">
                    {product.shortName}
                  </p>
                </div>
              </Link>
            ))}
          </motion.div>
        </motion.div>

        {/* Right side - Product artwork */}
        <motion.div
          id={MICRO_IMAGE_ANCHOR_ID}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative aspect-square w-full max-w-[400px] sm:max-w-[480px] lg:max-w-[545px]"
        >
          <div className="absolute inset-0 overflow-hidden rounded-full bg-[rgba(166,180,220,0.24)]">
            <Image
              src={imgMix1}
              alt="Prove+ SLINEPRO sachet and woman holding the product box"
              width={950}
              height={1194}
              sizes="(max-width: 639px) 69vw, (max-width: 1023px) 331px, 376px"
              className="absolute bottom-0 left-[55%] h-auto w-[69%] -translate-x-1/2"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, rotateZ: 0 }}
            whileInView={{ opacity: 1, rotateZ: 11.761 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pointer-events-none absolute left-[5%] top-[3%] aspect-square w-[12%]"
          >
            <Image src={imgTopPlus} alt="" fill sizes="66px" className="object-contain" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotateZ: 0 }}
            whileInView={{ opacity: 1, rotateZ: 351.693 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="pointer-events-none absolute -bottom-[3%] right-[5%] aspect-square w-[23%]"
          >
            <Image src={imgBottomPlus} alt="" fill sizes="126px" className="object-contain" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

